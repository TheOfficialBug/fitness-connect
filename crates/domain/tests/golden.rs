//! The app and this crate must agree. `golden.json` holds the app engine's answers.
#![allow(clippy::unwrap_used)]

use chrono::NaiveDate;
use serde::Deserialize;
use switchback_domain::{
    History, Profile, Session,
    alerts::alerts,
    baseline::{Signal, reading},
    body_age::body_age,
    load::{fitness_series, session_load},
    readiness::{Advice, readiness, suitable_load},
    sleep::regularity,
    workout,
};

#[derive(Deserialize)]
struct Case {
    today: NaiveDate,
    days: History,
    sessions: Vec<Session>,
    profile: Profile,
    expected: Expected,
}

#[derive(Deserialize)]
struct Expected {
    loads: Vec<f64>,
    fitness: f64,
    fatigue: f64,
    freshness: f64,
    readiness: Option<u8>,
    advice: Option<String>,
    range: (f64, f64),
    regularity: Option<f64>,
    body_age: Option<f64>,
    heading: Option<f64>,
    years: Option<f64>,
    deviations: Vec<Option<f64>>,
    alerts: Vec<String>,
}

fn same(a: Option<f64>, b: Option<f64>, what: &str) {
    let close = match (a, b) {
        (Some(a), Some(b)) => (a - b).abs() < 1e-6,
        (a, b) => a == b,
    };
    assert!(close, "{what}: {a:?} vs {b:?}");
}

#[test]
fn matches_the_app() {
    let cases: Vec<Case> = serde_json::from_str(include_str!("golden.json")).unwrap();
    for (i, c) in cases.iter().enumerate() {
        let (e, at) = (&c.expected, |s: &str| format!("case {i} {s}"));
        for (s, want) in c.sessions.iter().zip(&e.loads) {
            same(Some(session_load(s, &c.profile)), Some(*want), &at("load"));
        }
        let last = *fitness_series(&c.sessions, &c.profile, c.today, 10).last().unwrap();
        same(Some(last.fitness), Some(e.fitness), &at("fitness"));
        same(Some(last.fatigue), Some(e.fatigue), &at("fatigue"));
        same(Some(last.freshness), Some(e.freshness), &at("freshness"));

        let r = readiness(&c.days, c.today);
        assert_eq!(r.score, e.readiness, "{}", at("readiness"));
        let advice = serde_json::to_value(r.advice).unwrap();
        assert_eq!(advice.as_str(), e.advice.as_deref(), "{}", at("advice"));
        let range = suitable_load(r.advice, 40.0);
        assert_eq!((range.low, range.high), e.range, "{}", at("range"));

        same(regularity(&c.days, c.today - chrono::Days::new(29), c.today), e.regularity, &at("regularity"));
        for (signal, want) in Signal::ALL.into_iter().zip(&e.deviations) {
            same(reading(&c.days, signal, c.today).and_then(|r| r.deviation), *want, &at(&format!("{signal:?}")));
        }
        let b = body_age(&c.days, &c.sessions, &c.profile, c.today).ok();
        same(b.as_ref().map(|b| b.body_age), e.body_age, &at("body age"));
        same(b.as_ref().and_then(|b| b.heading), e.heading, &at("heading"));
        same(b.map(|b| b.contributions.iter().map(|c| c.years).sum()), e.years, &at("years"));
        let titles: Vec<_> = alerts(&c.days, &c.sessions, &c.profile, c.today).into_iter().map(|a| a.title).collect();
        assert_eq!(titles, e.alerts, "{}", at("alerts"));
    }
}

#[test]
fn an_hour_at_threshold_is_100() {
    let steps = workout::parse("60min 100%").unwrap();
    let s = workout::summarise(&steps, switchback_domain::Sport::Ride, &Profile::default());
    assert!((s.load - 100.0).abs() < 1e-9 && (s.minutes - 60.0).abs() < 1e-9);
}

#[test]
fn shorthand_covers_ramps_ranges_zones_and_labels() {
    let s = workout::parse("1h 30min 50>75% warm up\n2x (30s 150%, 4min 55%)\n5min z4 hold").unwrap();
    assert_eq!(s.len(), 6);
    assert_eq!(
        (s[0].seconds, s[0].from, s[0].to, s[0].ramp, s[0].label.as_str()),
        (5400.0, 50.0, 75.0, true, "warm up")
    );
    assert_eq!((s[5].from, s[5].to, s[5].label.as_str()), (91.0, 105.0, "hold"));
}

#[test]
fn bad_shorthand_explains_itself() {
    for bad in ["hello", "0min 50%", "5min 900%", "100x (1min 50%)", "2x (5min 100%, 3", "é 5min"] {
        assert!(workout::parse(bad).is_err(), "{bad}");
    }
}

#[test]
fn ill_means_rest() {
    let mut days = History::new();
    let d = NaiveDate::from_ymd_opt(2026, 1, 1).unwrap();
    days.entry(d).or_default().tag = Some(switchback_domain::Tag::Ill);
    assert_eq!(readiness(&days, d).advice, Some(Advice::Rest));
}
