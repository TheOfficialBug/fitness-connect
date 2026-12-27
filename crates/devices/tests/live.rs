//! Runs the client against a real Open Wearables hub. Skipped unless OW_LIVE_URL, OW_LIVE_KEY and OW_LIVE_USER
//! (a hub user holding the hub's own synthetic seed data) are set, so it never runs in normal test runs.
#![allow(clippy::unwrap_used)]

use chrono::NaiveDate;
use switchback_devices::{DeviceHub, HubAccount, OpenWearables};

#[tokio::test]
#[ignore = "needs a running Open Wearables hub"]
async fn syncs_from_a_real_hub() {
    let (Ok(url), Ok(key), Ok(user)) =
        (std::env::var("OW_LIVE_URL"), std::env::var("OW_LIVE_KEY"), std::env::var("OW_LIVE_USER"))
    else {
        return;
    };
    let hub = OpenWearables::new(&url, key).unwrap();
    let account = HubAccount(user.parse().unwrap());
    let from = NaiveDate::from_ymd_opt(2024, 11, 1).unwrap();
    let to = NaiveDate::from_ymd_opt(2025, 1, 31).unwrap();
    let batch = hub.fetch(account, from, to).await.unwrap();
    println!("days {} sessions {}", batch.days.len(), batch.sessions.len());
    for (date, day) in batch.days.iter().take(40) {
        println!(
            "{date} src={:?} hrv={:?} rhr={:?} sleep={:?} steps={:?} bed={:?}",
            day.source, day.hrv, day.resting_hr, day.sleep_hours, day.steps, day.bedtime
        );
    }
    for (id, s) in &batch.sessions {
        println!("{id} {} {:?} {} {:?} {:?}", s.title, s.sport, s.date, s.minutes, s.average_hr);
    }
    assert!(!batch.days.is_empty() && !batch.sessions.is_empty());
    assert!(batch.days.iter().any(|(_, d)| d.hrv.is_some() && d.resting_hr.is_some()));

    let devices = hub.devices(Some(account)).await.unwrap();
    assert!(devices.iter().any(|d| d.connected), "the seeded connections show as linked");
    let made = hub.create_account().await.unwrap();
    hub.delete_account(made).await.unwrap();
    hub.delete_account(made).await.unwrap(); // already gone is fine
}
