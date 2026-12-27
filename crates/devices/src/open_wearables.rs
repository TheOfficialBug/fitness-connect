use crate::{Batch, Device, DeviceError, DeviceHub, HubAccount};
use async_trait::async_trait;
use chrono::{DateTime, Duration, FixedOffset, NaiveDate, NaiveDateTime, Utc};
use reqwest::{Method, RequestBuilder, StatusCode, redirect::Policy};
use serde::{Deserialize, de::DeserializeOwned};
use std::collections::BTreeMap;
use switchback_domain::{DayRecord, Kind, Session, Sport};
use url::Url;
use uuid::Uuid;

/// Strava bars its API data from AI models and similar apps, and no longer supports go-between platforms
/// such as a device hub, so it is never offered or imported.
const EXCLUDED: [&str; 1] = ["strava"];
const PAGE: usize = 100;
/// Stops a faulty cursor from looping forever.
const MAX_PAGES: usize = 50;

pub struct OpenWearables {
    base: Url,
    key: String,
    http: reqwest::Client,
}

#[derive(Deserialize)]
struct Page<T> {
    data: Vec<T>,
    pagination: Cursor,
}

#[derive(Deserialize)]
struct Cursor {
    next_cursor: Option<String>,
    has_more: bool,
}

#[derive(Deserialize)]
struct Source {
    provider: String,
}

#[derive(Deserialize)]
struct Id {
    id: Uuid,
}

#[derive(Deserialize)]
struct Provider {
    provider: String,
    name: String,
    has_cloud_api: bool,
    #[serde(default = "yes")]
    credentials_configured: bool,
}

fn yes() -> bool {
    true
}

#[derive(Deserialize)]
struct Connection {
    provider: String,
    status: String,
    last_synced_at: Option<DateTime<Utc>>,
}

#[derive(Deserialize)]
struct Link {
    authorization_url: String,
}

#[derive(Deserialize)]
struct Sleep {
    date: NaiveDate,
    source: Source,
    start_time: Option<DateTime<Utc>>,
    end_time: Option<DateTime<Utc>>,
    zone_offset: Option<String>,
    duration_minutes: Option<f64>,
    stages: Option<Stages>,
    avg_hrv_sdnn_ms: Option<f64>,
    avg_hrv_rmssd_ms: Option<f64>,
    avg_respiratory_rate: Option<f64>,
    avg_spo2_percent: Option<f64>,
}

#[derive(Deserialize)]
struct Stages {
    awake_minutes: Option<f64>,
    light_minutes: Option<f64>,
    deep_minutes: Option<f64>,
    rem_minutes: Option<f64>,
}

#[derive(Deserialize)]
struct Recovery {
    date: NaiveDate,
    source: Source,
    resting_heart_rate_bpm: Option<f64>,
    avg_hrv_sdnn_ms: Option<f64>,
    avg_hrv_rmssd_ms: Option<f64>,
    avg_spo2_percent: Option<f64>,
}

#[derive(Deserialize)]
struct Activity {
    date: NaiveDate,
    source: Source,
    steps: Option<f64>,
    intensity_minutes: Option<Intensity>,
}

#[derive(Deserialize)]
struct Intensity {
    moderate: Option<f64>,
    vigorous: Option<f64>,
}

#[derive(Deserialize)]
struct Workout {
    id: Uuid,
    #[serde(rename = "type")]
    kind: String,
    name: Option<String>,
    start_time: DateTime<Utc>,
    end_time: DateTime<Utc>,
    zone_offset: Option<String>,
    source: Source,
    duration_seconds: Option<f64>,
    moving_time_seconds: Option<f64>,
    distance_meters: Option<f64>,
    avg_heart_rate_bpm: Option<f64>,
}

impl OpenWearables {
    pub fn new(base: &str, key: String) -> Result<Self, String> {
        let base = Url::parse(&format!("{}/api/v1/", base.trim_end_matches('/'))).map_err(|e| e.to_string())?;
        let http = reqwest::Client::builder()
            .timeout(std::time::Duration::from_secs(20))
            .redirect(same_server())
            .build()
            .map_err(|e| e.to_string())?;
        Ok(Self { base, key, http })
    }

    /// Each part is escaped, so an id can't reach another address.
    fn request(&self, method: Method, path: &[&str]) -> RequestBuilder {
        let mut url = self.base.clone();
        if let Ok(mut parts) = url.path_segments_mut() {
            parts.pop_if_empty().extend(path);
        }
        self.http.request(method, url).header("X-Open-Wearables-API-Key", &self.key)
    }

    async fn send(request: RequestBuilder) -> Result<reqwest::Response, DeviceError> {
        let response = request.send().await.map_err(|e| DeviceError::Unavailable(Some(e.without_url())))?;
        match response.status() {
            s if s.is_success() => Ok(response),
            StatusCode::NOT_FOUND | StatusCode::BAD_REQUEST | StatusCode::UNPROCESSABLE_ENTITY => {
                Err(DeviceError::Unknown)
            }
            _ => Err(DeviceError::Unavailable(response.error_for_status().err().map(reqwest::Error::without_url))),
        }
    }

    async fn json<T: DeserializeOwned>(request: RequestBuilder) -> Result<T, DeviceError> {
        Self::send(request).await?.json().await.map_err(|e| DeviceError::Unavailable(Some(e.without_url())))
    }

    async fn all<T: DeserializeOwned>(
        &self,
        account: HubAccount,
        what: [&str; 2],
        from: NaiveDate,
        to: NaiveDate,
    ) -> Result<Vec<T>, DeviceError> {
        let (id, mut out, mut cursor) = (account.0.to_string(), Vec::new(), None::<String>);
        for _ in 0..MAX_PAGES {
            let mut query =
                vec![("start_date", from.to_string()), ("end_date", to.to_string()), ("limit", PAGE.to_string())];
            query.extend(cursor.take().map(|c| ("cursor", c)));
            let page: Page<T> =
                Self::json(self.request(Method::GET, &["users", &id, what[0], what[1]]).query(&query)).await?;
            out.extend(page.data);
            match page.pagination {
                Cursor { has_more: true, next_cursor: Some(next) } => cursor = Some(next),
                _ => return Ok(out),
            }
        }
        tracing::warn!(kind = what[1], "stopped after the page limit");
        Ok(out)
    }
}

/// The key goes along with a redirect, so only follow one that stays on the hub.
fn same_server() -> Policy {
    Policy::custom(|next| match next.previous() {
        [first, rest @ ..] if rest.len() < 3 && first.origin() == next.url().origin() => next.follow(),
        _ => next.stop(),
    })
}

/// Ids come from the caller. An empty or dotted one would drop out of the path and reach a different address.
fn plain(device: &str) -> bool {
    (1..=60).contains(&device.len()) && device.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-')
}

fn allowed(provider: &str) -> bool {
    !EXCLUDED.contains(&provider)
}

/// Local clock time, from an offset such as "+02:00".
fn local(time: DateTime<Utc>, offset: Option<&str>) -> NaiveDateTime {
    let zone =
        offset.and_then(|o| o.parse::<FixedOffset>().ok()).unwrap_or(FixedOffset::east_opt(0).expect("zero is valid"));
    time.with_timezone(&zone).naive_local()
}

fn sport(kind: &str) -> Sport {
    match kind {
        "running" | "trail_running" | "treadmill" => Sport::Run,
        "cycling" | "mountain_biking" | "indoor_cycling" | "cyclocross" => Sport::Ride,
        "swimming" | "pool_swimming" | "open_water_swimming" => Sport::Swim,
        "strength_training" => Sport::Strength,
        _ => Sport::Other,
    }
}

/// Keeps a value only if it is believable, so one bad reading can't block a whole sync.
fn keep(day: DayRecord) -> Option<DayRecord> {
    day.validate().is_ok().then_some(day)
}

fn hrv(rmssd: Option<f64>, sdnn: Option<f64>) -> (Option<f64>, Option<&'static str>) {
    match (rmssd, sdnn) {
        (Some(v), _) => (Some(v), Some("rmssd")),
        (None, Some(v)) => (Some(v), Some("sdnn")),
        _ => (None, None),
    }
}

/// Where the night's readings came from, including which kind of HRV. Baselines never cross sources.
fn origin(provider: &str, kind: Option<&str>) -> String {
    kind.map_or_else(|| provider.to_owned(), |k| format!("{provider}:{k}"))
}

fn assemble(sleep: Vec<Sleep>, recovery: Vec<Recovery>, activity: Vec<Activity>, workouts: Vec<Workout>) -> Batch {
    let mut days: BTreeMap<NaiveDate, DayRecord> = BTreeMap::new();
    let hours = |minutes: Option<f64>| minutes.map(|m| m / 60.0);

    for s in sleep.into_iter().filter(|s| allowed(&s.source.provider)) {
        let (value, kind) = hrv(s.avg_hrv_rmssd_ms, s.avg_hrv_sdnn_ms);
        let stages = s.stages.as_ref();
        days.insert(
            s.date,
            DayRecord {
                source: Some(origin(&s.source.provider, kind)),
                hrv: value,
                sleep_hours: hours(s.duration_minutes),
                deep_hours: hours(stages.and_then(|x| x.deep_minutes)),
                rem_hours: hours(stages.and_then(|x| x.rem_minutes)),
                light_hours: hours(stages.and_then(|x| x.light_minutes)),
                awake_hours: hours(stages.and_then(|x| x.awake_minutes)),
                bedtime: s.start_time.map(|t| local(t, s.zone_offset.as_deref())),
                wake_time: s.end_time.map(|t| local(t, s.zone_offset.as_deref())),
                respiration: s.avg_respiratory_rate,
                spo2: s.avg_spo2_percent,
                ..DayRecord::default()
            },
        );
    }
    for r in recovery.into_iter().filter(|r| allowed(&r.source.provider)) {
        let (value, kind) = hrv(r.avg_hrv_rmssd_ms, r.avg_hrv_sdnn_ms);
        let day = days.entry(r.date).or_default();
        if day.hrv.is_none() && value.is_some() {
            (day.hrv, day.source) = (value, Some(origin(&r.source.provider, kind)));
        }
        day.source.get_or_insert_with(|| origin(&r.source.provider, None));
        day.resting_hr = r.resting_heart_rate_bpm;
        day.spo2 = day.spo2.or(r.avg_spo2_percent);
    }
    for a in activity.into_iter().filter(|a| allowed(&a.source.provider)) {
        let day = days.entry(a.date).or_default();
        // The hub reports 0 steps, not nothing, for a day it has no step data for.
        day.steps = a.steps.filter(|&s| s > 0.0);
        day.moderate_minutes = a.intensity_minutes.as_ref().and_then(|i| i.moderate);
        day.vigorous_minutes = a.intensity_minutes.as_ref().and_then(|i| i.vigorous);
    }

    let mut kept: Vec<(DateTime<Utc>, DateTime<Utc>)> = Vec::new();
    let mut sessions = Vec::new();
    for w in workouts.into_iter().filter(|w| allowed(&w.source.provider)) {
        // The same workout often arrives from two brands. Keep the first of any pair that mostly overlaps.
        let length = w.end_time - w.start_time;
        let repeat = kept.iter().any(|(s, e)| {
            let shared = w.end_time.min(*e) - w.start_time.max(*s);
            shared > Duration::zero() && shared * 2 > length.min(*e - *s)
        });
        let seconds = w.moving_time_seconds.or(w.duration_seconds).unwrap_or(length.num_seconds() as f64);
        let session = Session {
            date: local(w.start_time, w.zone_offset.as_deref()).date(),
            title: w
                .name
                .filter(|n| !n.trim().is_empty())
                .unwrap_or_else(|| w.kind.replace('_', " "))
                .chars()
                .take(120)
                .collect(),
            sport: sport(&w.kind),
            kind: Kind::Done,
            minutes: Some(seconds / 60.0),
            distance_km: w.distance_meters.map(|m| m / 1000.0),
            average_hr: w.avg_heart_rate_bpm,
            weighted_power: None, // the hub reports plain average power, which isn't the same thing
            effort: None,
            load: None,
            steps: None,
            notes: None,
        };
        if !repeat && session.validate().is_ok() {
            kept.push((w.start_time, w.end_time));
            sessions.push((format!("hub:{}", w.id), session));
        }
    }
    Batch { days: days.into_iter().filter_map(|(d, r)| keep(r).map(|r| (d, r))).collect(), sessions }
}

#[async_trait]
impl DeviceHub for OpenWearables {
    async fn create_account(&self) -> Result<HubAccount, DeviceError> {
        // Nothing that identifies the person is sent.
        let made: Id = Self::json(self.request(Method::POST, &["users"]).json(&BTreeMap::<&str, &str>::new())).await?;
        Ok(HubAccount(made.id))
    }

    async fn delete_account(&self, account: HubAccount) -> Result<(), DeviceError> {
        match Self::send(self.request(Method::DELETE, &["users", &account.0.to_string()])).await {
            Ok(_) | Err(DeviceError::Unknown) => Ok(()), // already gone is fine
            Err(e) => Err(e),
        }
    }

    async fn devices(&self, account: Option<HubAccount>) -> Result<Vec<Device>, DeviceError> {
        let offered: Vec<Provider> =
            Self::json(self.request(Method::GET, &["oauth", "providers"]).query(&[("enabled_only", "true")])).await?;
        let linked: Vec<Connection> = match account {
            Some(a) => Self::json(self.request(Method::GET, &["users", &a.0.to_string(), "connections"])).await?,
            None => vec![],
        };
        Ok(offered
            .into_iter()
            .filter(|p| allowed(&p.provider) && p.credentials_configured)
            .map(|p| {
                let link = linked.iter().find(|c| c.provider == p.provider && c.status == "active");
                Device {
                    connected: link.is_some(),
                    last_synced: link.and_then(|c| c.last_synced_at),
                    connects_by_link: p.has_cloud_api,
                    id: p.provider,
                    name: p.name,
                }
            })
            .collect())
    }

    async fn connect_link(&self, account: HubAccount, device: &str) -> Result<String, DeviceError> {
        if !allowed(device) || !plain(device) {
            return Err(DeviceError::Unknown);
        }
        let link: Link =
            Self::json(self.request(Method::GET, &["oauth", device, "authorize"]).query(&[("user_id", account.0)]))
                .await?;
        // Only ever hand someone a secure link.
        if link.authorization_url.starts_with("https://") {
            Ok(link.authorization_url)
        } else {
            Err(DeviceError::Unavailable(None))
        }
    }

    async fn disconnect(&self, account: HubAccount, device: &str) -> Result<(), DeviceError> {
        if !plain(device) {
            return Err(DeviceError::Unknown);
        }
        Self::send(self.request(Method::DELETE, &["users", &account.0.to_string(), "connections", device]))
            .await
            .map(drop)
    }

    async fn fetch(&self, account: HubAccount, from: NaiveDate, to: NaiveDate) -> Result<Batch, DeviceError> {
        Ok(assemble(
            self.all(account, ["summaries", "sleep"], from, to).await?,
            self.all(account, ["summaries", "recovery"], from, to).await?,
            self.all(account, ["summaries", "activity"], from, to).await?,
            self.all(account, ["events", "workouts"], from, to).await?,
        ))
    }
}
