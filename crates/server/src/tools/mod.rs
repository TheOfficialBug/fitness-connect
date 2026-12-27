//! The MCP tools. Each one loads what it needs, calls the domain crate, and returns plain JSON.

mod body;
mod devices;
mod evidence;
mod record;
mod training;

use crate::auth::Principal;
use axum::http::request::Parts;
use chrono::{Datelike, Days, NaiveDate, Utc};
use rmcp::{
    ErrorData, RoleServer, ServerHandler,
    handler::server::router::tool::ToolRouter,
    model::{CallToolResult, ContentBlock, Implementation, ServerCapabilities, ServerConfig},
    schemars, tool_handler,
};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use switchback_devices::DeviceHub;
use switchback_domain::{History, Invalid, Profile, Session};
use switchback_storage::{Repository, StorageError, UserId};

/// Enough history for a 42-day average to settle.
const TRAINING_DAYS: u64 = 400;
/// Body age looks back 180 days, and each baseline 42 more.
const HEALTH_DAYS: u64 = 230;

type Context = rmcp::service::RequestContext<RoleServer>;
type Answer = Result<CallToolResult, ErrorData>;

#[derive(Clone)]
pub struct Switchback {
    repo: Arc<dyn Repository>,
    hub: Option<Arc<dyn DeviceHub>>,
    tool_router: ToolRouter<Self>,
}

impl Switchback {
    pub fn new(repo: Arc<dyn Repository>, hub: Option<Arc<dyn DeviceHub>>) -> Self {
        Self {
            repo,
            hub,
            tool_router: Self::body_tools()
                + Self::device_tools()
                + Self::evidence_tools()
                + Self::training_tools()
                + Self::record_tools(),
        }
    }
}

#[tool_handler(router = self.tool_router)]
impl ServerHandler for Switchback {
    fn get_info(&self) -> ServerConfig {
        ServerConfig::new(ServerCapabilities::builder().enable_tools().build())
            .with_server_info(Implementation::new("switchback", env!("CARGO_PKG_VERSION")))
            .with_instructions(
                "Switchback holds the signed-in person's training and health log. Start with get_day for how they are \
                 today. Judge readings against their own usual values, never a population average, and say when data is \
                 thin. Use list_devices and connect_device to link a watch, ring or app. Confirm before saving, changing or deleting anything. Body age and readiness are motivational \
                 estimates: don't diagnose, and point worrying symptoms to a clinician. Before explaining why something \
                 matters, use look_up_evidence and share its link. Trust a week's trend over one night. Chest pain, \
                 fainting or sudden breathlessness means emergency care, whatever the numbers say. Don't plan food \
                 from watch calories, and don't push perfect scores.",
            )
    }
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct OnDate {
    /// YYYY-MM-DD. Leave out for today in the person's time zone
    date: Option<NaiveDate>,
}

/// Something went wrong, sorted by who can fix it.
enum Failure {
    /// The caller can fix this, so the message goes back to them
    Caller(String),
    /// Ours. Logged here, and only a general message goes out
    Internal(StorageError),
}

impl From<Invalid> for Failure {
    fn from(e: Invalid) -> Self {
        Self::Caller(e.0)
    }
}

impl From<StorageError> for Failure {
    fn from(e: StorageError) -> Self {
        Self::Internal(e)
    }
}

fn answer<T: Serialize>(result: Result<T, Failure>) -> Answer {
    match result {
        Ok(value) => serde_json::to_value(value).map(CallToolResult::structured).map_err(|error| {
            tracing::error!(%error, "couldn't write an answer");
            ErrorData::internal_error("Something went wrong. Try again.", None)
        }),
        Err(Failure::Caller(message)) => Ok(CallToolResult::error(vec![ContentBlock::text(message)])),
        Err(Failure::Internal(error)) => {
            tracing::error!(?error, "storage failed");
            Err(ErrorData::internal_error("Something went wrong. Try again.", None))
        }
    }
}

/// The person the HTTP layer already verified.
fn principal(context: &Context) -> Result<Principal, Failure> {
    context
        .extensions
        .get::<Parts>()
        .and_then(|p| p.extensions.get::<Principal>())
        .cloned()
        .ok_or_else(|| Failure::Caller("Sign in to use Switchback.".into()))
}

fn writer(context: &Context) -> Result<UserId, Failure> {
    let p = principal(context)?;
    if p.can_write {
        Ok(p.user)
    } else {
        Err(Failure::Caller("This connection can only read. Reconnect and allow changes.".into()))
    }
}

/// Dates the database and the date sums can always hold.
fn sensible(date: NaiveDate) -> Result<(), Failure> {
    if (1900..=2200).contains(&date.year()) {
        Ok(())
    } else {
        Err(Failure::Caller("dates must be between the years 1900 and 2200".into()))
    }
}

fn local_today(profile: &Profile) -> NaiveDate {
    let zone: chrono_tz::Tz = profile.timezone.parse().unwrap_or(chrono_tz::UTC);
    Utc::now().with_timezone(&zone).date_naive()
}

/// Everything needed to answer a question about one date.
struct Snapshot {
    date: NaiveDate,
    today: NaiveDate,
    profile: Profile,
    days: History,
    sessions: Vec<Session>,
}

impl Switchback {
    async fn snapshot(&self, user: &UserId, date: Option<NaiveDate>, ahead: u64) -> Result<Snapshot, Failure> {
        let profile = self.repo.profile(user).await?;
        let today = local_today(&profile);
        let date = date.unwrap_or(today);
        if (date - today).num_days().abs() > 3650 {
            return Err(Failure::Caller("date must be within ten years of today".into()));
        }
        if date == today {
            self.refresh(user, today).await;
        }
        let (days, sessions) = tokio::try_join!(
            self.repo.days(user, date - Days::new(HEALTH_DAYS), date),
            self.repo.sessions(user, date - Days::new(TRAINING_DAYS), date + Days::new(ahead)),
        )?;
        let sessions = sessions.into_iter().map(|s| s.session).collect();
        Ok(Snapshot { date, today, profile, days, sessions })
    }
}
