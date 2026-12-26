//! Device brands, behind one trait. Switchback talks to a [`DeviceHub`]; the hub talks to the brands.
//!
//! The one implementation here uses a self-hosted Open Wearables server (MIT licensed), which holds
//! the brand sign-ins and normalises their data. To support something else, implement this trait.

mod open_wearables;

pub use open_wearables::OpenWearables;

use async_trait::async_trait;
use chrono::{DateTime, NaiveDate, Utc};
use serde::Serialize;
use switchback_domain::{DayRecord, Session};
use uuid::Uuid;

/// A person's account on the hub. It carries no name or email.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct HubAccount(pub Uuid);

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Device {
    /// Pass this to connect
    pub id: String,
    pub name: String,
    pub connected: bool,
    /// False for phone-based sources, which need the hub's phone app instead of a web sign-in
    pub connects_by_link: bool,
    pub last_synced: Option<DateTime<Utc>>,
}

#[derive(Debug, Clone, Default, PartialEq)]
pub struct Batch {
    pub days: Vec<(NaiveDate, DayRecord)>,
    /// With the activity's id, so repeats update instead of duplicating
    pub sessions: Vec<(String, Session)>,
}

#[derive(Debug, thiserror::Error)]
pub enum DeviceError {
    #[error("That device isn't available here. Use list_devices to see which are.")]
    Unknown,
    #[error("The device service can't be reached right now. Try again in a few minutes.")]
    Unavailable(#[source] Option<reqwest::Error>),
}

#[async_trait]
pub trait DeviceHub: Send + Sync + 'static {
    async fn create_account(&self) -> Result<HubAccount, DeviceError>;
    async fn delete_account(&self, account: HubAccount) -> Result<(), DeviceError>;
    async fn devices(&self, account: Option<HubAccount>) -> Result<Vec<Device>, DeviceError>;
    /// A link where the person signs in with the brand itself.
    async fn connect_link(&self, account: HubAccount, device: &str) -> Result<String, DeviceError>;
    async fn disconnect(&self, account: HubAccount, device: &str) -> Result<(), DeviceError>;
    async fn fetch(&self, account: HubAccount, from: NaiveDate, to: NaiveDate) -> Result<Batch, DeviceError>;
}
