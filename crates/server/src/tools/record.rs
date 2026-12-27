use super::{Answer, Context, Failure, Switchback, answer, principal, sensible, writer};
use chrono::NaiveDate;
use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router};
use serde::{Deserialize, Serialize};
use switchback_domain::{DayRecord, Invalid, Profile, Session};
use switchback_storage::NewSession;
use uuid::Uuid;

const MAX_BATCH: usize = 200;

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Days {
    /// 1 to 200 days. Fields left out keep their saved value
    days: Vec<DayEntry>,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
struct DayEntry {
    date: NaiveDate,
    readings: DayRecord,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Sessions {
    /// 1 to 200 sessions
    sessions: Vec<SessionEntry>,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
struct SessionEntry {
    /// The activity's id in the app it came from, such as "garmin:123". Saving the same one again updates it
    external_id: Option<String>,
    session: Session,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct ById {
    /// From list_sessions
    id: Uuid,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Erase {
    /// Must be exactly "erase everything"
    confirm: String,
}

#[derive(Serialize)]
struct Saved {
    saved: usize,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    ids: Vec<Uuid>,
}

fn batch<T>(items: &[T]) -> Result<(), Failure> {
    if (1..=MAX_BATCH).contains(&items.len()) {
        Ok(())
    } else {
        Err(Failure::Caller(format!("Send between 1 and {MAX_BATCH} at a time")))
    }
}

fn at(date: NaiveDate) -> impl Fn(Invalid) -> Failure {
    move |e| Failure::Caller(format!("{date}: {e}"))
}

#[tool_router(router = record_tools, vis = "pub(super)")]
impl Switchback {
    /// The person's thresholds, birth year, sex and time zone. Values may be typical defaults they never set.
    #[tool(annotations(title = "Get profile", read_only_hint = true, open_world_hint = false))]
    async fn get_profile(&self, context: Context) -> Answer {
        answer(async { Ok(self.repo.profile(&principal(&context)?.user).await?) }.await)
    }

    /// Replaces the profile. Call get_profile first and send every field back with the changes.
    #[tool(annotations(
        title = "Save profile",
        read_only_hint = false,
        destructive_hint = true,
        idempotent_hint = true,
        open_world_hint = false
    ))]
    async fn save_profile(&self, Parameters(profile): Parameters<Profile>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                profile.validate()?;
                if profile.timezone.parse::<chrono_tz::Tz>().is_err() {
                    return Err(Failure::Caller("timezone should look like America/Chicago".into()));
                }
                self.repo.save_profile(&user, &profile).await?;
                Ok(profile)
            }
            .await,
        )
    }

    /// Saves health readings such as HRV, sleep and resting heart rate for one or more days.
    #[tool(annotations(
        title = "Record days",
        read_only_hint = false,
        destructive_hint = false,
        idempotent_hint = true,
        open_world_hint = false
    ))]
    async fn record_days(&self, Parameters(q): Parameters<Days>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                batch(&q.days)?;
                for d in &q.days {
                    sensible(d.date)?;
                    d.readings.validate().map_err(at(d.date))?;
                }
                let days: Vec<_> = q.days.into_iter().map(|d| (d.date, d.readings)).collect();
                self.repo.merge_days(&user, &days).await?;
                Ok(Saved { saved: days.len(), ids: vec![] })
            }
            .await,
        )
    }

    /// Saves done or planned training sessions. Give external_id for synced activities so repeats don't duplicate.
    #[tool(annotations(
        title = "Save sessions",
        read_only_hint = false,
        destructive_hint = false,
        open_world_hint = false
    ))]
    async fn save_sessions(&self, Parameters(q): Parameters<Sessions>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                batch(&q.sessions)?;
                for s in &q.sessions {
                    sensible(s.session.date)?;
                    s.session.validate().map_err(at(s.session.date))?;
                    if s.external_id.as_ref().is_some_and(|id| id.is_empty() || id.len() > 200 || id.contains('\0')) {
                        return Err(Failure::Caller("external_id must be 1 to 200 characters".into()));
                    }
                }
                let new: Vec<_> = q
                    .sessions
                    .into_iter()
                    .map(|s| NewSession { external_id: s.external_id, session: s.session })
                    .collect();
                let ids = self.repo.save_sessions(&user, &new).await?;
                Ok(Saved { saved: ids.len(), ids })
            }
            .await,
        )
    }

    /// Deletes one session for good. Confirm with the person first.
    #[tool(annotations(
        title = "Delete a session",
        read_only_hint = false,
        destructive_hint = true,
        idempotent_hint = true,
        open_world_hint = false
    ))]
    async fn delete_session(&self, Parameters(q): Parameters<ById>, context: Context) -> Answer {
        answer(
            async {
                if self.repo.delete_session(&writer(&context)?, q.id).await? {
                    Ok("Deleted")
                } else {
                    Err(Failure::Caller("There's no session with that id".into()))
                }
            }
            .await,
        )
    }

    /// Erases everything Switchback holds about the person. It can't be undone. Only when they clearly ask for it.
    #[tool(annotations(
        title = "Erase all data",
        read_only_hint = false,
        destructive_hint = true,
        idempotent_hint = true,
        open_world_hint = false
    ))]
    async fn erase_my_data(&self, Parameters(q): Parameters<Erase>, context: Context) -> Answer {
        answer(
            async {
                let user = writer(&context)?;
                if q.confirm != "erase everything" {
                    return Err(Failure::Caller(
                        "Set confirm to \"erase everything\" once the person has agreed".into(),
                    ));
                }
                self.forget_devices(&user).await?;
                self.repo.erase(&user).await?;
                Ok("Everything was erased")
            }
            .await,
        )
    }
}
