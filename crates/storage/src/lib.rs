//! Persistence behind one small trait. Every call takes a [`UserId`], so there is no way to
//! write a query that forgets whose data it is.

mod memory;
mod postgres;

pub use memory::Memory;
pub use postgres::Postgres;

use async_trait::async_trait;
use chrono::{Duration, NaiveDate};
use serde::Serialize;
use switchback_domain::{DayRecord, History, Profile, Session};
use uuid::Uuid;

/// The signed-in person, taken from a verified token.
#[derive(Debug, Clone, PartialEq, Eq, Hash, PartialOrd, Ord)]
pub struct UserId(String);

impl UserId {
    pub fn new(subject: impl Into<String>) -> Option<Self> {
        let subject = subject.into();
        (!subject.is_empty() && subject.len() <= 255).then_some(Self(subject))
    }

    pub fn as_str(&self) -> &str {
        &self.0
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct StoredSession {
    pub id: Uuid,
    #[serde(flatten)]
    pub session: Session,
}

/// A session to save. The same `external_id` twice updates one session, so syncing is repeatable.
#[derive(Debug, Clone)]
pub struct NewSession {
    pub external_id: Option<String>,
    pub session: Session,
}

#[derive(Debug, thiserror::Error)]
pub enum StorageError {
    #[error("database error")]
    Database(#[from] sqlx::Error),
    #[error("migration error")]
    Migration(#[from] sqlx::migrate::MigrateError),
    #[error("stored data could not be read")]
    Corrupt(#[from] serde_json::Error),
}

pub type Result<T> = std::result::Result<T, StorageError>;

#[async_trait]
pub trait Repository: Send + Sync + 'static {
    async fn ready(&self) -> Result<()>;
    async fn profile(&self, user: &UserId) -> Result<Profile>;
    async fn save_profile(&self, user: &UserId, profile: &Profile) -> Result<()>;
    async fn days(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<History>;
    /// Merges the given fields into each day. Fields left out keep their value.
    async fn merge_days(&self, user: &UserId, days: &[(NaiveDate, DayRecord)]) -> Result<()>;
    /// Oldest first.
    async fn sessions(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<Vec<StoredSession>>;
    async fn save_sessions(&self, user: &UserId, sessions: &[NewSession]) -> Result<Vec<Uuid>>;
    async fn delete_session(&self, user: &UserId, id: Uuid) -> Result<bool>;
    async fn device_account(&self, user: &UserId) -> Result<Option<Uuid>>;
    /// Saves the account unless one is already held, and returns the one kept.
    async fn save_device_account(&self, user: &UserId, account: Uuid) -> Result<Uuid>;
    /// Returns the account if its last sync is older than `age`, and marks it synced. Only one of many
    /// simultaneous callers gets it.
    async fn claim_sync(&self, user: &UserId, age: Duration) -> Result<Option<Uuid>>;
    /// Erases everything held about this person.
    async fn erase(&self, user: &UserId) -> Result<()>;
}
