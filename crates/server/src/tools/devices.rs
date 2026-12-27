use super::{Answer, Context, Failure, Switchback, answer, local_today, principal, writer};
use chrono::{Days, Duration, NaiveDate};
use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use switchback_devices::{Device, DeviceError, DeviceHub, HubAccount};
use switchback_storage::{NewSession, UserId};

/// Reading an answer refreshes device data at most this often.
const FRESH_FOR: Duration = Duration::minutes(30);
/// Past this, answer from saved data. It must stay well under the 30 seconds a request may take.
const REFRESH_WAIT: std::time::Duration = std::time::Duration::from_secs(8);
const REFRESH_DAYS: u64 = 14;
const BATCH: usize = 200;

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct ByDevice {
    /// The id from list_devices, such as "oura"
    device: String,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct SyncRequest {
    /// How many days back, 1 to 180. Default 30. Use 180 right after connecting a device
    days: Option<u64>,
}

#[derive(Serialize)]
struct Devices {
    devices: Vec<Device>,
}

#[derive(Serialize)]
struct ConnectLink {
    /// Give this to the person to open themselves
    link: String,
    next: &'static str,
}

#[derive(Serialize)]
struct Synced {
    from: NaiveDate,
    to: NaiveDate,
    days: usize,
    sessions: usize,
}

impl From<DeviceError> for Failure {
    fn from(e: DeviceError) -> Self {
        if let DeviceError::Unavailable(cause) = &e {
            tracing::error!(?cause, "device hub failed");
        }
        Self::Caller(e.to_string())
    }
}

impl Switchback {
    fn hub(&self) -> Result<&Arc<dyn DeviceHub>, Failure> {
        self.hub.as_ref().ok_or_else(|| {
            Failure::Caller(
                "This server isn't set up for devices. Readings can still be saved with record_days.".into(),
            )
        })
    }

    async fn account(&self, user: &UserId) -> Result<Option<HubAccount>, Failure> {
        Ok(self.repo.device_account(user).await?.map(HubAccount))
    }

    async fn import(
        &self,
        user: &UserId,
        account: HubAccount,
        from: NaiveDate,
        to: NaiveDate,
    ) -> Result<Synced, Failure> {
        let batch = self.hub()?.fetch(account, from, to).await?;
        let synced = Synced { from, to, days: batch.days.len(), sessions: batch.sessions.len() };
        for days in batch.days.chunks(BATCH) {
            self.repo.merge_days(user, days).await?;
        }
        let sessions: Vec<_> =
            batch.sessions.into_iter().map(|(id, session)| NewSession { external_id: Some(id), session }).collect();
        for sessions in sessions.chunks(BATCH) {
            self.repo.save_sessions(user, sessions).await?;
        }
        Ok(synced)
    }

    /// Brings in recent device data before answering, if it's due. A failure never blocks the answer.
    pub(super) async fn refresh(&self, user: &UserId, today: NaiveDate) {
        if self.hub.is_none() {
            return;
        }
        let due = match self.repo.claim_sync(user, FRESH_FOR).await {
            Ok(due) => due.map(HubAccount),
            Err(error) => return tracing::error!(?error, "couldn't check device sync"),
        };
        let Some(account) = due else { return };
        let import = self.import(user, account, today - Days::new(REFRESH_DAYS), today);
        if !matches!(tokio::time::timeout(REFRESH_WAIT, import).await, Ok(Ok(_))) {
            tracing::warn!("device refresh failed, answering from saved data");
        }
    }

    /// Removes the person from the hub, for when they erase everything.
    pub(super) async fn forget_devices(&self, user: &UserId) -> Result<(), Failure> {
        if let Some(account) = self.account(user).await? {
            match &self.hub {
                Some(hub) => hub.delete_account(account).await?,
                // Devices were turned off here. That must not stop someone erasing what this server holds.
                None => tracing::warn!(account = %account.0, "no device hub is set up, so its account wasn't deleted"),
            }
        }
        Ok(())
    }
}

#[tool_router(router = device_tools, vis = "pub(super)")]
impl Switchback {
    /// The watch, ring and app brands this server can connect, and which ones the person has linked.
    #[tool(annotations(title = "List devices", read_only_hint = true, open_world_hint = true))]
    async fn list_devices(&self, context: Context) -> Answer {
        answer(
            async {
                let account = self.account(&principal(&context)?.user).await?;
                Ok(Devices { devices: self.hub()?.devices(account).await? })
            }
            .await,
        )
    }

    /// Makes a link where the person signs in with their device brand. Show them the link to open themselves: it
    /// links their account, so never open it for them. Afterwards call sync_devices with days 180.
    #[tool(annotations(
        title = "Connect a device",
        read_only_hint = false,
        destructive_hint = false,
        open_world_hint = true
    ))]
    async fn connect_device(&self, Parameters(q): Parameters<ByDevice>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                let hub = self.hub()?;
                let account = match self.account(&user).await? {
                    Some(account) => account,
                    None => {
                        let made = hub.create_account().await?;
                        let kept = HubAccount(self.repo.save_device_account(&user, made.0).await?);
                        if kept != made {
                            hub.delete_account(made).await?; // two requests raced, and the other one won
                        }
                        kept
                    }
                };
                let link = hub.connect_link(account, &q.device).await?;
                Ok(ConnectLink {
                    link,
                    next: "After signing in, history can take a few minutes to arrive. Then sync 180 days.",
                })
            }
            .await,
        )
    }

    /// Brings in sleep, recovery, activity and workouts from every connected device. Recent days also refresh on their own.
    #[tool(annotations(
        title = "Sync devices",
        read_only_hint = false,
        destructive_hint = false,
        idempotent_hint = true,
        open_world_hint = true
    ))]
    async fn sync_devices(&self, Parameters(q): Parameters<SyncRequest>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                self.hub()?;
                let account = self
                    .account(&user)
                    .await?
                    .ok_or_else(|| Failure::Caller("No device is connected yet. Use connect_device first.".into()))?;
                let today = local_today(&self.repo.profile(&user).await?);
                self.import(&user, account, today - Days::new(q.days.unwrap_or(30).clamp(1, 180) - 1), today).await
            }
            .await,
        )
    }

    /// Unlinks one device brand. Data already brought in stays. Confirm with the person first.
    #[tool(annotations(
        title = "Disconnect a device",
        read_only_hint = false,
        destructive_hint = true,
        idempotent_hint = true,
        open_world_hint = true
    ))]
    async fn disconnect_device(&self, Parameters(q): Parameters<ByDevice>, context: Context) -> Answer {
        answer(
            async {
                let account = self.account(&writer(&context)?).await?.ok_or(DeviceError::Unknown)?;
                self.hub()?.disconnect(account, &q.device).await?;
                Ok("Disconnected")
            }
            .await,
        )
    }
}
