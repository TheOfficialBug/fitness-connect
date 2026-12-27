//! Runs the client against recorded-shape answers. Each fixture was checked against the hub's published OpenAPI schema.
#![allow(clippy::unwrap_used)]

use axum::{
    Router,
    extract::{Query, Request},
    http::StatusCode,
    middleware::{self, Next},
    response::IntoResponse,
    routing::{delete, get, post},
};
use chrono::NaiveDate;
use std::collections::HashMap;
use switchback_devices::{DeviceError, DeviceHub, HubAccount, OpenWearables};
use switchback_domain::Sport;
use uuid::Uuid;

macro_rules! fixture {
    ($name:literal) => {
        || async { ([("content-type", "application/json")], include_str!(concat!("fixtures/", $name, ".json"))) }
    };
}

async fn hub(key: &'static str) -> OpenWearables {
    let guard = middleware::from_fn(move |request: Request, next: Next| async move {
        match request.headers().get("x-open-wearables-api-key") {
            Some(k) if k == "key" => next.run(request).await,
            _ => StatusCode::UNAUTHORIZED.into_response(),
        }
    });
    let sleep = |Query(q): Query<HashMap<String, String>>| async move {
        assert_eq!((q["start_date"].as_str(), q["end_date"].as_str()), ("2026-03-01", "2026-03-05"));
        let body = if q.contains_key("cursor") {
            include_str!("fixtures/sleep_2.json")
        } else {
            include_str!("fixtures/sleep_1.json")
        };
        ([("content-type", "application/json")], body)
    };
    let user = "/api/v1/users/{id}";
    let app = Router::new()
        .route("/api/v1/users", post(fixture!("user")))
        .route(user, delete(|| async { StatusCode::NOT_FOUND }))
        .route(&format!("{user}/connections"), get(fixture!("connections")).delete(|| async { StatusCode::NO_CONTENT }))
        .route(&format!("{user}/connections/oura"), delete(|| async { StatusCode::NO_CONTENT }))
        .route(&format!("{user}/summaries/sleep"), get(sleep))
        .route(&format!("{user}/summaries/recovery"), get(fixture!("recovery")))
        .route(&format!("{user}/summaries/activity"), get(fixture!("activity")))
        .route(&format!("{user}/events/workouts"), get(fixture!("workouts")))
        .route("/api/v1/oauth/providers", get(fixture!("providers")))
        .route("/api/v1/oauth/oura/authorize", get(fixture!("authorize")))
        .route(
            "/api/v1/oauth/garmin/authorize",
            get(|| async {
                ([("content-type", "application/json")], r#"{"authorization_url":"http://plain.test","state":"x"}"#)
            }),
        )
        .layer(guard);
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    OpenWearables::new(&format!("http://{address}/"), key.into()).unwrap()
}

fn day(d: u32) -> NaiveDate {
    NaiveDate::from_ymd_opt(2026, 3, d).unwrap()
}

#[tokio::test]
async fn brings_every_brand_into_one_shape() {
    let hub = hub("key").await;
    let account = hub.create_account().await.unwrap();
    let batch = hub.fetch(account, day(1), day(5)).await.unwrap();
    let days: HashMap<_, _> = batch.days.into_iter().collect();

    let first = &days[&day(1)];
    assert_eq!((first.hrv, first.source.as_deref()), (Some(61.5), Some("oura:rmssd")));
    assert_eq!(
        (first.sleep_hours, first.resting_hr, first.steps, first.vigorous_minutes),
        (Some(7.5), Some(49.0), Some(8200.0), Some(14.0))
    );
    assert_eq!(first.bedtime.unwrap().to_string(), "2026-02-28 22:40:00"); // local time
    assert_eq!(days[&day(3)].source.as_deref(), Some("apple:sdnn")); // a different kind of HRV is labelled
    assert_eq!((days[&day(5)].hrv, days[&day(5)].source.as_deref()), (Some(70.0), Some("whoop:rmssd")));
    assert!(!days.contains_key(&day(2)), "Strava must never come in");
    assert!(!days.contains_key(&day(4)), "an impossible reading is dropped");

    let got: Vec<_> = batch.sessions.iter().map(|(_, s)| (s.title.as_str(), s.sport, s.date)).collect();
    assert_eq!(got, [("Hill run", Sport::Run, day(2)), ("pool swimming", Sport::Swim, day(3))]); // the copy from a second brand and Strava are gone
    assert!(batch.sessions[0].0.starts_with("hub:"));
}

/// Answers recorded from a real Open Wearables 0.9.0 hub holding its own synthetic seed data, ids replaced.
#[tokio::test]
async fn reads_answers_recorded_from_a_real_hub() {
    macro_rules! real {
        ($name:literal) => {
            || async {
                ([("content-type", "application/json")], include_str!(concat!("fixtures/real/", $name, ".json")))
            }
        };
    }
    let user = "/api/v1/users/{id}";
    let app = Router::new()
        .route(&format!("{user}/connections"), get(real!("connections")))
        .route(&format!("{user}/summaries/sleep"), get(real!("sleep")))
        .route(&format!("{user}/summaries/recovery"), get(real!("recovery")))
        .route(&format!("{user}/summaries/activity"), get(real!("activity")))
        .route(&format!("{user}/events/workouts"), get(real!("workouts")))
        .route("/api/v1/oauth/providers", get(real!("providers")));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    let hub = OpenWearables::new(&format!("http://{address}"), "key".into()).unwrap();
    let account = HubAccount(Uuid::from_u128(1));
    let date = |d| NaiveDate::from_ymd_opt(2024, 12, d).unwrap();

    let batch = hub.fetch(account, date(1), date(31)).await.unwrap();
    let days: HashMap<_, _> = batch.days.into_iter().collect();
    let tenth = &days[&date(10)];
    // WHOOP's sleep carries no HRV, so it comes from WHOOP's recovery, labelled as RMSSD.
    assert_eq!((tenth.hrv, tenth.source.as_deref(), tenth.resting_hr), (Some(32.6), Some("whoop:rmssd"), Some(50.0)));
    assert_eq!((tenth.deep_hours, tenth.awake_hours), (Some(86.0 / 60.0), Some(26.0 / 60.0)));
    assert_eq!(tenth.bedtime.unwrap().to_string(), "2024-12-09 22:45:57.736012");
    assert_eq!(days[&date(9)].source.as_deref(), Some("apple:sdnn"));
    assert_eq!(tenth.steps, None, "the hub's 0 for a day without step data is not a reading");
    assert_eq!((days[&date(30)].source.as_deref(), days[&date(30)].hrv), (Some("unknown"), None));

    let got: Vec<_> = batch.sessions.iter().map(|(_, s)| (s.sport, s.date, s.minutes, s.average_hr)).collect();
    assert_eq!(
        got,
        [
            (Sport::Ride, date(18), Some(97.0), Some(141.0)),
            (Sport::Swim, date(18), Some(56.0), Some(138.0)),
            (Sport::Swim, date(17), Some(115.0), Some(132.0)),
            (Sport::Run, date(17), Some(96.0), Some(126.0)),
        ]
    );

    let devices = hub.devices(Some(account)).await.unwrap();
    let linked: Vec<_> = devices.iter().filter(|d| d.connected).map(|d| d.id.as_str()).collect();
    assert_eq!(linked, ["apple", "whoop"]);
    assert!(devices.iter().all(|d| d.id != "strava"));
}

#[tokio::test]
async fn lists_and_links_devices() {
    let hub = hub("key").await;
    let account = HubAccount(Uuid::from_u128(9));
    let devices = hub.devices(Some(account)).await.unwrap();
    assert_eq!(
        devices.iter().map(|d| (d.id.as_str(), d.connected, d.connects_by_link)).collect::<Vec<_>>(),
        [("garmin", false, true), ("oura", true, true), ("apple", false, false)]
    );
    assert!(hub.connect_link(account, "oura").await.unwrap().starts_with("https://"));
    assert!(matches!(hub.connect_link(account, "strava").await, Err(DeviceError::Unknown)));
    assert!(matches!(hub.connect_link(account, "nothing").await, Err(DeviceError::Unknown)));
    assert!(matches!(hub.connect_link(account, "../users").await, Err(DeviceError::Unknown)));
    assert!(hub.connect_link(account, "garmin").await.is_err(), "only secure links are passed on");
    for odd in ["", ".", "..", "a/b"] {
        assert!(matches!(hub.disconnect(account, odd).await, Err(DeviceError::Unknown)), "{odd:?}");
    }
    hub.disconnect(account, "oura").await.unwrap();
    hub.delete_account(account).await.unwrap(); // already gone is fine
}

#[tokio::test]
async fn a_failing_hub_says_so_without_leaking() {
    let error = hub("wrong").await.devices(None).await.unwrap_err();
    assert!(matches!(error, DeviceError::Unavailable(_)));
    assert!(!format!("{error} {error:?}").contains("127.0.0.1"), "{error:?}");
}

#[tokio::test]
async fn the_key_never_follows_a_redirect_elsewhere() {
    use std::sync::{Arc, Mutex};
    async fn serve(app: Router) -> String {
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let address = listener.local_addr().unwrap();
        tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        format!("http://{address}")
    }
    let user = include_str!("fixtures/user.json");
    let seen = Arc::new(Mutex::new(0));
    let count = seen.clone();
    let elsewhere = serve(Router::new().fallback(move || async move {
        *count.lock().unwrap() += 1;
        ([("content-type", "application/json")], user)
    }))
    .await;
    let away = serve(
        Router::new().fallback(move || async move { (StatusCode::TEMPORARY_REDIRECT, [("location", elsewhere)]) }),
    )
    .await;
    assert!(OpenWearables::new(&away, "key".into()).unwrap().create_account().await.is_err());
    assert_eq!(*seen.lock().unwrap(), 0);

    // a hub that only tidies its own address still works
    let tidy = Router::new()
        .route("/api/v1/users", post(|| async { (StatusCode::TEMPORARY_REDIRECT, [("location", "/api/v1/users/")]) }))
        .route("/api/v1/users/", post(move || async move { ([("content-type", "application/json")], user) }));
    assert!(OpenWearables::new(&serve(tidy).await, "key".into()).unwrap().create_account().await.is_ok());
}
