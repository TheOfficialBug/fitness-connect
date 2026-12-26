use crate::{NewSession, Repository, Result, StoredSession, UserId};
use async_trait::async_trait;
use chrono::{Duration, NaiveDate, Utc};
use sqlx::{PgPool, postgres::PgPoolOptions, types::Json};
use switchback_domain::{DayRecord, History, Profile, Session};
use uuid::Uuid;

#[derive(Clone)]
pub struct Postgres {
    pool: PgPool,
}

impl Postgres {
    /// Connects and applies any new migrations. Safe to run from many instances at once.
    pub async fn connect(url: &str, max_connections: u32) -> Result<Self> {
        let pool = PgPoolOptions::new()
            .max_connections(max_connections)
            .acquire_timeout(std::time::Duration::from_secs(5))
            .connect(url)
            .await?;
        sqlx::migrate!("./migrations").run(&pool).await?;
        Ok(Self { pool })
    }
}

#[async_trait]
impl Repository for Postgres {
    async fn ready(&self) -> Result<()> {
        sqlx::query("select 1").execute(&self.pool).await?;
        Ok(())
    }

    async fn profile(&self, user: &UserId) -> Result<Profile> {
        let row: Option<(Json<Profile>,)> = sqlx::query_as("select data from profiles where user_id = $1")
            .bind(user.as_str())
            .fetch_optional(&self.pool)
            .await?;
        Ok(row.map(|r| r.0.0).unwrap_or_default())
    }

    async fn save_profile(&self, user: &UserId, profile: &Profile) -> Result<()> {
        sqlx::query(
            "insert into profiles (user_id, data) values ($1, $2)
             on conflict (user_id) do update set data = excluded.data, updated_at = now()",
        )
        .bind(user.as_str())
        .bind(Json(profile))
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    async fn days(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<History> {
        let rows: Vec<(NaiveDate, Json<DayRecord>)> =
            sqlx::query_as("select date, data from days where user_id = $1 and date between $2 and $3")
                .bind(user.as_str())
                .bind(from)
                .bind(to)
                .fetch_all(&self.pool)
                .await?;
        Ok(rows.into_iter().map(|(d, r)| (d, r.0)).collect())
    }

    async fn merge_days(&self, user: &UserId, days: &[(NaiveDate, DayRecord)]) -> Result<()> {
        let mut tx = self.pool.begin().await?;
        for (date, record) in days {
            sqlx::query(
                "insert into days (user_id, date, data) values ($1, $2, $3)
                 on conflict (user_id, date) do update set data = days.data || excluded.data, updated_at = now()",
            )
            .bind(user.as_str())
            .bind(date)
            .bind(Json(record))
            .execute(&mut *tx)
            .await?;
        }
        tx.commit().await?;
        Ok(())
    }

    async fn sessions(&self, user: &UserId, from: NaiveDate, to: NaiveDate) -> Result<Vec<StoredSession>> {
        let rows: Vec<(Uuid, Json<Session>)> = sqlx::query_as(
            "select id, data from sessions where user_id = $1 and date between $2 and $3 order by date, id",
        )
        .bind(user.as_str())
        .bind(from)
        .bind(to)
        .fetch_all(&self.pool)
        .await?;
        Ok(rows.into_iter().map(|(id, s)| StoredSession { id, session: s.0 }).collect())
    }

    async fn save_sessions(&self, user: &UserId, sessions: &[NewSession]) -> Result<Vec<Uuid>> {
        let mut tx = self.pool.begin().await?;
        let mut ids = Vec::with_capacity(sessions.len());
        for new in sessions {
            let (id,): (Uuid,) = sqlx::query_as(
                "insert into sessions (user_id, id, date, external_id, data) values ($1, $2, $3, $4, $5)
                 on conflict (user_id, external_id)
                 do update set data = excluded.data, date = excluded.date, updated_at = now()
                 returning id",
            )
            .bind(user.as_str())
            .bind(Uuid::new_v4())
            .bind(new.session.date)
            .bind(&new.external_id)
            .bind(Json(&new.session))
            .fetch_one(&mut *tx)
            .await?;
            ids.push(id);
        }
        tx.commit().await?;
        Ok(ids)
    }

    async fn delete_session(&self, user: &UserId, id: Uuid) -> Result<bool> {
        let done = sqlx::query("delete from sessions where user_id = $1 and id = $2")
            .bind(user.as_str())
            .bind(id)
            .execute(&self.pool)
            .await?;
        Ok(done.rows_affected() > 0)
    }

    async fn device_account(&self, user: &UserId) -> Result<Option<Uuid>> {
        let row: Option<(Uuid,)> = sqlx::query_as("select account from device_accounts where user_id = $1")
            .bind(user.as_str())
            .fetch_optional(&self.pool)
            .await?;
        Ok(row.map(|r| r.0))
    }

    async fn save_device_account(&self, user: &UserId, account: Uuid) -> Result<Uuid> {
        let (kept,): (Uuid,) = sqlx::query_as(
            "insert into device_accounts (user_id, account) values ($1, $2)
             on conflict (user_id) do update set account = device_accounts.account returning account",
        )
        .bind(user.as_str())
        .bind(account)
        .fetch_one(&self.pool)
        .await?;
        Ok(kept)
    }

    async fn claim_sync(&self, user: &UserId, age: Duration) -> Result<Option<Uuid>> {
        let row: Option<(Uuid,)> = sqlx::query_as(
            "update device_accounts set synced_at = now()
             where user_id = $1 and (synced_at is null or synced_at < $2) returning account",
        )
        .bind(user.as_str())
        .bind(Utc::now() - age)
        .fetch_optional(&self.pool)
        .await?;
        Ok(row.map(|r| r.0))
    }

    async fn erase(&self, user: &UserId) -> Result<()> {
        let mut tx = self.pool.begin().await?;
        for statement in [
            "delete from sessions where user_id = $1",
            "delete from days where user_id = $1",
            "delete from device_accounts where user_id = $1",
            "delete from profiles where user_id = $1",
        ] {
            sqlx::query(statement).bind(user.as_str()).execute(&mut *tx).await?;
        }
        tx.commit().await?;
        Ok(())
    }
}
