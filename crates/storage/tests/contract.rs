//! Both stores must behave the same. The Postgres half runs when TEST_DATABASE_URL is set.
#![allow(clippy::unwrap_used)]

use chrono::NaiveDate;
use switchback_domain::{DayRecord, Kind, Profile, Session, Sport};
use switchback_storage::{Memory, NewSession, Postgres, Repository, UserId};
use uuid::Uuid;

fn day(d: u32) -> NaiveDate {
    NaiveDate::from_ymd_opt(2026, 3, d).unwrap()
}

fn ride(d: u32, minutes: f64) -> Session {
    Session {
        date: day(d),
        title: "Ride".into(),
        sport: Sport::Ride,
        kind: Kind::Done,
        minutes: Some(minutes),
        distance_km: None,
        average_hr: None,
        weighted_power: None,
        effort: None,
        load: None,
        steps: None,
        notes: None,
    }
}

async fn contract(repo: &dyn Repository) {
    let (ann, bob) = (
        UserId::new(format!("ann-{}", Uuid::new_v4())).unwrap(),
        UserId::new(format!("bob-{}", Uuid::new_v4())).unwrap(),
    );
    repo.ready().await.unwrap();

    assert_eq!(repo.profile(&ann).await.unwrap(), Profile::default());
    let profile = Profile { threshold_power: 260.0, ..Profile::default() };
    repo.save_profile(&ann, &profile).await.unwrap();
    assert_eq!(repo.profile(&ann).await.unwrap(), profile);

    // a second write keeps fields it doesn't mention
    let hrv = DayRecord { hrv: Some(60.0), ..DayRecord::default() };
    let hr = DayRecord { resting_hr: Some(50.0), ..DayRecord::default() };
    repo.merge_days(&ann, &[(day(1), hrv)]).await.unwrap();
    repo.merge_days(&ann, &[(day(1), hr.clone()), (day(9), hr)]).await.unwrap();
    let days = repo.days(&ann, day(1), day(5)).await.unwrap();
    assert_eq!(days.len(), 1);
    assert_eq!((days[&day(1)].hrv, days[&day(1)].resting_hr), (Some(60.0), Some(50.0)));

    // syncing the same activity twice updates it
    let new = |external: Option<&str>, s| NewSession { external_id: external.map(Into::into), session: s };
    let first = repo
        .save_sessions(&ann, &[new(Some("g1"), ride(3, 60.0)), new(None, ride(2, 30.0)), new(None, ride(2, 30.0))])
        .await
        .unwrap();
    let again = repo.save_sessions(&ann, &[new(Some("g1"), ride(4, 75.0))]).await.unwrap();
    assert_eq!(first[0], again[0]);
    let held = repo.sessions(&ann, day(1), day(31)).await.unwrap();
    assert_eq!(held.iter().map(|s| s.session.minutes.unwrap()).collect::<Vec<_>>(), [30.0, 30.0, 75.0]);

    // people can't see or touch each other's data
    assert!(repo.days(&bob, day(1), day(31)).await.unwrap().is_empty());
    assert!(repo.sessions(&bob, day(1), day(31)).await.unwrap().is_empty());
    assert!(!repo.delete_session(&bob, first[0]).await.unwrap());
    assert!(repo.delete_session(&ann, first[0]).await.unwrap());

    // one hub account each, and only one caller at a time may sync
    let (one, two) = (Uuid::new_v4(), Uuid::new_v4());
    assert_eq!(repo.device_account(&ann).await.unwrap(), None);
    assert_eq!(repo.save_device_account(&ann, one).await.unwrap(), one);
    assert_eq!(repo.save_device_account(&ann, two).await.unwrap(), one);
    let hour = chrono::Duration::hours(1);
    assert_eq!(repo.claim_sync(&ann, hour).await.unwrap(), Some(one));
    assert_eq!(repo.claim_sync(&ann, hour).await.unwrap(), None);
    assert_eq!(repo.claim_sync(&bob, hour).await.unwrap(), None);

    repo.erase(&ann).await.unwrap();
    assert!(repo.days(&ann, day(1), day(31)).await.unwrap().is_empty());
    assert_eq!(repo.profile(&ann).await.unwrap(), Profile::default());
    assert_eq!(repo.device_account(&ann).await.unwrap(), None);
}

#[tokio::test]
async fn memory() {
    contract(&Memory::default()).await;
}

#[tokio::test]
async fn postgres() {
    let Ok(url) = std::env::var("TEST_DATABASE_URL") else {
        eprintln!("skipped: TEST_DATABASE_URL is not set");
        return;
    };
    contract(&Postgres::connect(&url, 4).await.unwrap()).await;
}
