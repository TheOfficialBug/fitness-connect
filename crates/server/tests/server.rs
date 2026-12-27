//! Drives the real HTTP service with real signed tokens from a pretend sign-in provider.
#![allow(clippy::unwrap_used)]

use axum::{Json, Router, routing::get};
use chrono::NaiveDate;
use jsonwebtoken::{Algorithm, EncodingKey, Header, encode, jwk::Jwk};
use serde_json::{Value, json};
use std::{
    net::SocketAddr,
    sync::{Arc, LazyLock, Mutex},
    time::{SystemTime, UNIX_EPOCH},
};
use switchback_devices::{Batch, Device, DeviceError, DeviceHub, HubAccount};
use switchback_domain::DayRecord;
use switchback_server::{
    config::{AuthMode, Config},
    http,
};
use switchback_storage::{Memory, Postgres, Repository};
use tokio::net::TcpListener;

/// A fresh key each run, so no private key is ever kept in the repository.
static KEY: LazyLock<Vec<u8>> = LazyLock::new(|| {
    use p256::pkcs8::{EncodePrivateKey, LineEnding};
    let seed: Vec<u8> = [uuid::Uuid::new_v4(), uuid::Uuid::new_v4()].iter().flat_map(|u| *u.as_bytes()).collect();
    p256::SecretKey::from_slice(&seed).unwrap().to_pkcs8_pem(LineEnding::LF).unwrap().as_bytes().to_vec()
});
const ISSUER: &str = "https://sign-in.test/";

struct Server {
    url: String,
    http: reqwest::Client,
    hub: Arc<FakeHub>,
}

#[derive(Default)]
struct FakeHub {
    deleted: Mutex<Vec<HubAccount>>,
    fetches: Mutex<Vec<(NaiveDate, NaiveDate)>>,
    down: Mutex<bool>,
    slow: Mutex<bool>,
}

#[async_trait::async_trait]
impl DeviceHub for FakeHub {
    async fn create_account(&self) -> Result<HubAccount, DeviceError> {
        Ok(HubAccount(uuid::Uuid::new_v4()))
    }
    async fn delete_account(&self, account: HubAccount) -> Result<(), DeviceError> {
        self.deleted.lock().unwrap().push(account);
        Ok(())
    }
    async fn devices(&self, account: Option<HubAccount>) -> Result<Vec<Device>, DeviceError> {
        Ok(vec![Device {
            id: "oura".into(),
            name: "Oura".into(),
            connected: account.is_some(),
            connects_by_link: true,
            last_synced: None,
        }])
    }
    async fn connect_link(&self, _: HubAccount, device: &str) -> Result<String, DeviceError> {
        if device == "oura" { Ok("https://brand.test/sign-in".into()) } else { Err(DeviceError::Unknown) }
    }
    async fn disconnect(&self, _: HubAccount, _: &str) -> Result<(), DeviceError> {
        Ok(())
    }
    async fn fetch(&self, _: HubAccount, from: NaiveDate, to: NaiveDate) -> Result<Batch, DeviceError> {
        self.fetches.lock().unwrap().push((from, to));
        if *self.slow.lock().unwrap() {
            std::future::pending::<()>().await;
        }
        if *self.down.lock().unwrap() {
            return Err(DeviceError::Unavailable(None));
        }
        let ride = serde_json::from_value(
            json!({ "date": to, "title": "Ride", "sport": "ride", "kind": "done", "minutes": 45 }),
        )
        .unwrap();
        Ok(Batch {
            days: vec![(to, DayRecord { hrv: Some(55.0), source: Some("oura:rmssd".into()), ..DayRecord::default() })],
            sessions: vec![("hub:1".into(), ride)],
        })
    }
}

async fn listen(app: Router) -> SocketAddr {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    address
}

async fn start(per_minute: u32) -> Server {
    let mut key = Jwk::from_encoding_key(&EncodingKey::from_ec_pem(&KEY).unwrap(), Algorithm::ES256).unwrap();
    key.common.key_id = Some("k1".into());
    let keys = json!({ "keys": [key] });
    let provider = listen(Router::new().route("/jwks", get(move || async move { Json(keys) }))).await;

    let repo: Arc<dyn Repository> = match std::env::var("TEST_DATABASE_URL") {
        Ok(url) => Arc::new(Postgres::connect(&url, 4).await.unwrap()),
        Err(_) => Arc::new(Memory::default()),
    };
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let bind = listener.local_addr().unwrap();
    let url = format!("http://{bind}");
    let config = Config {
        bind,
        public_url: url.clone(),
        database_url: None,
        database_connections: 4,
        auth: AuthMode::OAuth {
            issuer: ISSUER.into(),
            jwks_url: format!("http://{provider}/jwks"),
            audience: format!("{url}/mcp"),
        },
        requests_per_minute: per_minute,
        hub: None,
    };
    let hub = Arc::new(FakeHub::default());
    let app = http::router(&config, repo, Some(hub.clone())).unwrap();
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    Server { url, http: reqwest::Client::new(), hub }
}

impl Server {
    fn token(&self, user: &str, scope: &str, change: Value) -> String {
        let now = SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_secs();
        let mut claims =
            json!({ "iss": ISSUER, "aud": format!("{}/mcp", self.url), "sub": user, "scope": scope, "exp": now + 600 });
        claims.as_object_mut().unwrap().extend(change.as_object().unwrap().clone());
        let header = Header { kid: Some("k1".into()), ..Header::new(Algorithm::ES256) };
        encode(&header, &claims, &EncodingKey::from_ec_pem(&KEY).unwrap()).unwrap()
    }

    async fn rpc(&self, token: &str, method: &str, params: Value) -> reqwest::Response {
        self.http
            .post(format!("{}/mcp", self.url))
            .bearer_auth(token)
            .header("accept", "application/json, text/event-stream")
            .header("mcp-protocol-version", "2025-06-18")
            .json(&json!({ "jsonrpc": "2.0", "id": 1, "method": method, "params": params }))
            .send()
            .await
            .unwrap()
    }

    /// Calls a tool and returns (failed, answer).
    async fn call(&self, token: &str, tool: &str, arguments: Value) -> (bool, Value) {
        let body: Value =
            self.rpc(token, "tools/call", json!({ "name": tool, "arguments": arguments })).await.json().await.unwrap();
        let result = body.get("result").unwrap_or_else(|| panic!("{tool}: {body}"));
        let failed = result["isError"].as_bool().unwrap_or(false);
        (failed, if failed { result["content"][0]["text"].clone() } else { result["structuredContent"].clone() })
    }
}

fn person(name: &str) -> String {
    format!("{name}-{}", uuid::Uuid::new_v4())
}

const BOTH: &str = "switchback:read switchback:write";

#[tokio::test]
async fn only_good_tokens_get_in() {
    let s = start(1000).await;
    let init =
        json!({ "protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": { "name": "t", "version": "1" } });
    let status = async |t: &str| s.rpc(t, "initialize", init.clone()).await.status().as_u16();

    assert_eq!(status(&s.token("a", BOTH, json!({}))).await, 200);
    assert_eq!(status("nonsense").await, 401);
    assert_eq!(status(&s.token("a", BOTH, json!({ "exp": 1 }))).await, 401);
    assert_eq!(status(&s.token("a", BOTH, json!({ "aud": "https://other.test" }))).await, 401);
    assert_eq!(status(&s.token("a", BOTH, json!({ "iss": "https://evil.test/" }))).await, 401);
    assert_eq!(status(&s.token("a", "openid", json!({}))).await, 403);
    // a token "signed" with a shared secret must never pass
    let forged = encode(
        &Header { kid: Some("k1".into()), ..Header::new(Algorithm::HS256) },
        &json!({ "sub": "a", "exp": 9_999_999_999_u64 }),
        &EncodingKey::from_secret(&KEY).unwrap(),
    )
    .unwrap();
    assert_eq!(status(&forged).await, 401);

    let bare = s.http.post(format!("{}/mcp", s.url)).send().await.unwrap();
    assert_eq!(bare.status(), 401);
    assert_eq!(bare.headers()["cache-control"], "no-store");
    assert_eq!(bare.headers()["x-content-type-options"], "nosniff");
    let challenge = bare.headers()["www-authenticate"].to_str().unwrap();
    assert!(challenge.contains("/.well-known/oauth-protected-resource/mcp"), "{challenge}");
    let about: Value = s
        .http
        .get(format!("{}/.well-known/oauth-protected-resource/mcp", s.url))
        .send()
        .await
        .unwrap()
        .json()
        .await
        .unwrap();
    assert_eq!(about["authorization_servers"][0], ISSUER);
    assert_eq!(s.http.get(format!("{}/health/ready", s.url)).send().await.unwrap().status(), 200);
}

#[tokio::test]
async fn a_person_can_log_and_ask() {
    let s = start(1000).await;
    let t = s.token(&person("ann"), BOTH, json!({}));
    let listed: Value = s.rpc(&t, "tools/list", json!({})).await.json().await.unwrap();
    let mut names: Vec<_> =
        listed["result"]["tools"].as_array().unwrap().iter().map(|t| t["name"].as_str().unwrap()).collect();
    names.sort_unstable();
    assert_eq!(
        names,
        [
            "connect_device",
            "delete_session",
            "disconnect_device",
            "erase_my_data",
            "get_body_age",
            "get_day",
            "get_profile",
            "get_signal_trend",
            "get_training_load",
            "list_devices",
            "list_sessions",
            "look_up_evidence",
            "preview_workout",
            "record_days",
            "save_profile",
            "save_sessions",
            "simulate_load",
            "sync_devices"
        ]
    );

    let (_, mut profile) = s.call(&t, "get_profile", json!({})).await;
    profile["birth_year"] = json!(1984);
    profile["timezone"] = json!("America/Chicago");
    assert!(!s.call(&t, "save_profile", profile.clone()).await.0);
    profile["timezone"] = json!("Mars/Base");
    assert!(s.call(&t, "save_profile", profile).await.0);

    let (_, day) = s.call(&t, "get_day", json!({})).await;
    assert!(day["readiness"]["score"].is_null());
    let today: chrono::NaiveDate = day["date"].as_str().unwrap().parse().unwrap();
    let days: Vec<_> = (0..60).map(|i| {
        let bad = i == 0;
        json!({ "date": today - chrono::Days::new(i), "readings": { "hrv": if bad { 35 } else { 60 + i % 5 }, "resting_hr": if bad { 64 } else { 50 + i % 2 },
            "sleep_hours": 7.4, "steps": 9000, "vo2_max": 45, "respiration": 14 } })
    }).collect();
    assert_eq!(s.call(&t, "record_days", json!({ "days": days })).await.1["saved"], 60);
    let (_, day) = s.call(&t, "get_day", json!({})).await;
    assert_eq!(day["readiness"]["advice"], "ease_off");
    assert_eq!(day["alerts"][0]["title"], "Several signals moved together");
    assert_eq!(
        s.call(&t, "get_signal_trend", json!({ "signal": "hrv", "days": 14 })).await.1["days"]
            .as_array()
            .unwrap()
            .len(),
        14
    );
    assert!(s.call(&t, "get_body_age", json!({})).await.1["body_age"].as_f64().unwrap() < 42.0);

    let (_, found) = s.call(&t, "look_up_evidence", json!({ "query": "long run injury" })).await;
    assert_eq!(found["findings"][0]["topic"], "Long-run jumps and injury");
    assert!(!s.call(&t, "look_up_evidence", json!({})).await.1["topics"].as_array().unwrap().is_empty());
    let runs: Vec<_> = [(3, 8.0), (9, 10.0), (20, 9.0)].map(|(ago, km)| json!({ "session": { "date": today - chrono::Days::new(ago), "title": "Run", "sport": "run", "kind": "done", "minutes": 50, "distance_km": km } })).into();
    let (_, saved) = s.call(&t, "save_sessions", json!({ "sessions": runs })).await;
    let guide = &s.call(&t, "get_training_load", json!({})).await.1["next_run"];
    assert_eq!(guide["longest_km"], 10.0);
    for id in saved["ids"].as_array().unwrap() {
        assert!(!s.call(&t, "delete_session", json!({ "id": id })).await.0);
    }

    let ride = json!({ "sessions": [{ "external_id": "garmin:1", "session": { "date": today, "title": "Ride", "sport": "ride", "kind": "done", "minutes": 60, "weighted_power": 220 } }] });
    let (_, first) = s.call(&t, "save_sessions", ride.clone()).await;
    let (_, again) = s.call(&t, "save_sessions", ride).await;
    assert_eq!(first["ids"], again["ids"]);
    let (_, list) = s.call(&t, "list_sessions", json!({})).await;
    assert_eq!(
        (list["sessions"].as_array().unwrap().len(), list["sessions"][0]["training_load"].as_f64()),
        (1, Some(100.0))
    );
    let (_, load) = s.call(&t, "get_training_load", json!({ "days": 7, "ahead": 0 })).await;
    let (_, tried) = s.call(&t, "simulate_load", json!({ "load": 100 })).await;
    let last = load["days"].as_array().unwrap().last().unwrap();
    assert!((last["fitness"].as_f64().unwrap() - tried["fitness"].as_f64().unwrap()).abs() < 1e-9);
    assert_eq!(
        s.call(&t, "preview_workout", json!({ "sport": "ride", "steps": "2x (30min 100%)" })).await.1["load"],
        100.0
    );

    let (failed, why) =
        s.call(&t, "record_days", json!({ "days": [{ "date": today, "readings": { "spo2": 400 } }] })).await;
    assert!(failed && why.as_str().unwrap().contains("spo2 must be between"), "{why}");
    assert!(s.call(&t, "preview_workout", json!({ "sport": "ride", "steps": "hello" })).await.0);
    assert!(s.call(&t, "get_day", json!({ "date": "0001-01-01" })).await.0);
    for far in ["0001-01-01", "+200000-01-01"] {
        assert!(s.call(&t, "record_days", json!({ "days": [{ "date": far, "readings": {} }] })).await.0);
        let session = json!({ "date": far, "title": "Run", "sport": "run", "kind": "done", "minutes": 30 });
        assert!(s.call(&t, "save_sessions", json!({ "sessions": [{ "session": session }] })).await.0);
    }
    assert!(s.call(&t, "list_sessions", json!({ "from": "0001-01-01" })).await.0);
}

#[tokio::test]
async fn people_are_kept_apart_and_readers_cannot_write() {
    let s = start(1000).await;
    let (ann, bob) = (person("ann"), person("bob"));
    let (a, b) = (s.token(&ann, BOTH, json!({})), s.token(&bob, BOTH, json!({})));
    let run = json!({ "sessions": [{ "session": { "date": "2026-02-01", "title": "Run", "sport": "run", "kind": "done", "minutes": 30 } }] });
    let id = s.call(&a, "save_sessions", run.clone()).await.1["ids"][0].clone();
    let range = json!({ "from": "2026-01-01", "to": "2026-03-01" });
    assert!(s.call(&b, "list_sessions", range.clone()).await.1["sessions"].as_array().unwrap().is_empty());
    assert!(s.call(&b, "delete_session", json!({ "id": id })).await.0);

    let reader = s.token(&ann, "switchback:read", json!({}));
    assert!(!s.call(&reader, "list_sessions", range.clone()).await.0);
    assert!(s.call(&reader, "save_sessions", run).await.0);
    assert!(s.call(&reader, "erase_my_data", json!({ "confirm": "erase everything" })).await.0);

    assert!(s.call(&a, "erase_my_data", json!({ "confirm": "yes" })).await.0);
    assert!(!s.call(&a, "erase_my_data", json!({ "confirm": "erase everything" })).await.0);
    assert!(s.call(&a, "list_sessions", range).await.1["sessions"].as_array().unwrap().is_empty());
}

#[tokio::test]
async fn devices_connect_sync_and_are_forgotten() {
    let s = start(1000).await;
    let name = person("dee");
    let t = s.token(&name, BOTH, json!({}));
    assert_eq!(s.call(&t, "list_devices", json!({})).await.1["devices"][0]["connected"], false);
    assert!(s.call(&t, "sync_devices", json!({})).await.0, "nothing is connected yet");
    assert!(
        s.call(&s.token(&name, "switchback:read", json!({})), "connect_device", json!({ "device": "oura" })).await.0
    );
    assert_eq!(s.call(&t, "connect_device", json!({ "device": "oura" })).await.1["link"], "https://brand.test/sign-in");
    assert!(s.call(&t, "connect_device", json!({ "device": "toaster" })).await.0);
    assert_eq!(s.call(&t, "list_devices", json!({})).await.1["devices"][0]["connected"], true);

    // asking about today brings in new data once, not on every question
    let (_, day) = s.call(&t, "get_day", json!({})).await;
    assert_eq!(day["record"]["hrv"], 55.0);
    s.call(&t, "get_day", json!({})).await;
    assert_eq!(s.hub.fetches.lock().unwrap().len(), 1);

    assert_eq!(s.call(&t, "sync_devices", json!({ "days": 180 })).await.1["sessions"], 1);
    let (from, to) = *s.hub.fetches.lock().unwrap().last().unwrap();
    assert_eq!((to - from).num_days(), 179);
    assert_eq!(
        s.call(&t, "list_sessions", json!({})).await.1["sessions"].as_array().unwrap().len(),
        1,
        "a repeat sync adds no copies"
    );

    // a broken hub never stops an answer
    *s.hub.down.lock().unwrap() = true;
    assert!(s.call(&t, "sync_devices", json!({})).await.0);
    assert!(!s.call(&t, "get_day", json!({})).await.0);

    assert!(!s.call(&t, "erase_my_data", json!({ "confirm": "erase everything" })).await.0);
    assert_eq!(s.hub.deleted.lock().unwrap().len(), 1);
}

#[tokio::test]
async fn one_busy_person_is_slowed_without_slowing_others() {
    let s = start(3).await;
    let (a, b) = (s.token(&person("a"), BOTH, json!({})), s.token(&person("b"), BOTH, json!({})));
    for _ in 0..3 {
        assert_eq!(s.rpc(&a, "tools/list", json!({})).await.status(), 200);
    }
    assert_eq!(s.rpc(&a, "tools/list", json!({})).await.status(), 429);
    assert_eq!(s.rpc(&b, "tools/list", json!({})).await.status(), 200);
}

#[tokio::test]
async fn a_stuck_hub_does_not_hold_up_an_answer() {
    let s = start(1000).await;
    let t = s.token(&person("eve"), BOTH, json!({}));
    s.call(&t, "connect_device", json!({ "device": "oura" })).await;
    *s.hub.slow.lock().unwrap() = true;
    let asked = std::time::Instant::now();
    assert!(!s.call(&t, "get_day", json!({})).await.0);
    assert!(asked.elapsed().as_secs() < 20);
}

/// A server on this computer with one fixed token and no device hub.
#[tokio::test]
async fn erasing_works_after_devices_are_turned_off() {
    let repo = Arc::new(Memory::default());
    let user = switchback_storage::UserId::new("local").unwrap();
    repo.save_device_account(&user, uuid::Uuid::new_v4()).await.unwrap();
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let bind = listener.local_addr().unwrap();
    let url = format!("http://{bind}");
    let config = Config {
        bind,
        public_url: url.clone(),
        database_url: None,
        database_connections: 1,
        auth: AuthMode::Local { token: "only-for-this-test".into() },
        requests_per_minute: 100,
        hub: None,
    };
    let app = http::router(&config, repo.clone(), None).unwrap();
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    let s = Server { url, http: reqwest::Client::new(), hub: Arc::default() };
    assert!(!s.call("only-for-this-test", "erase_my_data", json!({ "confirm": "erase everything" })).await.0);
    assert_eq!(repo.device_account(&user).await.unwrap(), None);
}

#[tokio::test]
async fn a_sign_in_outage_is_asked_about_once() {
    use switchback_server::auth::{Denied, Verifier};
    let tries = Arc::new(Mutex::new(0));
    let count = tries.clone();
    let provider = listen(Router::new().fallback(move || async move {
        *count.lock().unwrap() += 1;
        axum::http::StatusCode::BAD_GATEWAY
    }))
    .await;
    let mode = AuthMode::OAuth {
        issuer: ISSUER.into(),
        jwks_url: format!("http://{provider}/jwks"),
        audience: "https://us.test/mcp".into(),
    };
    let verifier = Verifier::new(mode).unwrap();
    let header = Header { kid: Some("made-up".into()), ..Header::new(Algorithm::ES256) };
    let token = encode(&header, &json!({ "sub": "a" }), &EncodingKey::from_ec_pem(&KEY).unwrap()).unwrap();
    for _ in 0..5 {
        assert_eq!(verifier.verify(&token).await.unwrap_err(), Denied::Unavailable);
    }
    assert_eq!(*tries.lock().unwrap(), 1);
}
