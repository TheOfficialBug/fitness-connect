use crate::{NewSession, Repository, Result, StoredSession, UserId};
use async_trait::async_trait;
use chrono::{DateTime, Duration, NaiveDate, Utc};
use std::collections::HashMap;
use switchback_domain::{DayRecord, History, Profile};
use tokio::sync::RwLock;
use uuid::Uuid;

/// Keeps everything in memory. For tests and trying things out: a restart clears it.
#[derive(Default)]
pub struct Memory(RwLock<HashMap<UserId, Person>>);

#[derive(Default)]
struct Person {
    profile: Profile,
    days: History,
    sessions: Vec<(Option<String>, StoredSession)>,
    device: Option<(Uuid, Option<DateTime<Utc>>)>,
}

#[async_trait]
impl Repository for Memory {
    async fn ready(&self) -> Result<()> {
        Ok(())
    }

    async fn profile(&self, user: &UserId) -> Result<Profile> {
        Ok(self.0.read().await.get(user).map(|p| p.profile.clone()).unwrap_or_default())
    }

    async fn save_profile(&self, user: &UserId, profile: &Profile) -> Result<()> {
        self.0.write().await.entry(user.clone()).or_default().profile = profile.clone();
        Ok(())
    }

    async fn days(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<History> {
        let people = self.0.read().await;
        let Some(person) = people.get(user).filter(|_| from <= to) else { return Ok(History::new()) };
        Ok(person.days.range(from..=to).map(|(d, r)| (*d, r.clone())).collect())
    }

    async fn merge_days(&self, user: &UserId, days: &[(NaiveDate, DayRecord)]) -> Result<()> {
        let mut people = self.0.write().await;
        let person = people.entry(user.clone()).or_default();
        for (date, record) in days {
            let slot = person.days.entry(*date).or_default();
            let mut merged = serde_json::to_value(&*slot)?;
            if let (Some(old), serde_json::Value::Object(new)) = (merged.as_object_mut(), serde_json::to_value(record)?)
            {
                old.extend(new);
            }
            *slot = serde_json::from_value(merged)?;
        }
        Ok(())
    }

    async fn sessions(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<Vec<StoredSession>> {
        let people = self.0.read().await;
        let mut found: Vec<_> = people
            .get(user)
            .into_iter()
            .flat_map(|p| &p.sessions)
            .filter(|(_, s)| (from..=to).contains(&s.session.date))
            .map(|(_, s)| s.clone())
            .collect();
        found.sort_by_key(|s| (s.session.date, s.id));
        Ok(found)
    }

    async fn save_sessions(&self, user: &UserId, sessions: &[NewSession]) -> Result<Vec<Uuid>> {
        let mut people = self.0.write().await;
        let held = &mut people.entry(user.clone()).or_default().sessions;
        Ok(sessions
            .iter()
            .map(|new| {
                let known = held.iter_mut().find(|(e, _)| e.is_some() && *e == new.external_id);
                if let Some((_, stored)) = known {
                    stored.session = new.session.clone();
                    return stored.id;
                }
                let id = Uuid::new_v4();
                held.push((new.external_id.clone(), StoredSession { id, session: new.session.clone() }));
                id
            })
            .collect())
    }

    async fn delete_session(&self, user: &UserId, id: Uuid) -> Result<bool> {
        let mut people = self.0.write().await;
        let Some(person) = people.get_mut(user) else { return Ok(false) };
        let before = person.sessions.len();
        person.sessions.retain(|(_, s)| s.id != id);
        Ok(person.sessions.len() < before)
    }

    async fn device_account(&self, user: &UserId) -> Result<Option<Uuid>> {
        Ok(self.0.read().await.get(user).and_then(|p| p.device).map(|d| d.0))
    }

    async fn save_device_account(&self, user: &UserId, account: Uuid) -> Result<Uuid> {
        Ok(self.0.write().await.entry(user.clone()).or_default().device.get_or_insert((account, None)).0)
    }

    async fn claim_sync(&self, user: &UserId, age: Duration) -> Result<Option<Uuid>> {
        let (mut people, now) = (self.0.write().await, Utc::now());
        let device = people.get_mut(user).and_then(|p| p.device.as_mut());
        Ok(device.filter(|d| d.1.is_none_or(|t| t < now - age)).map(|d| {
            d.1 = Some(now);
            d.0
        }))
    }

    async fn erase(&self, user: &UserId) -> Result<()> {
        self.0.write().await.remove(user);
        Ok(())
    }
}
