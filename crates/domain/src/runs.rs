//! Long runs. One run more than 10 % longer than the longest of the past 30 days went with more overuse injuries in
//! 5,205 runners (Frandsen 2025), while weekly and acute-to-chronic ratios did not.

use crate::model::{Kind, Session, Sport};
use chrono::{Days, NaiveDate};
use schemars::JsonSchema;
use serde::Serialize;

const LOOK_BACK_DAYS: u64 = 30;
const MIN_RUNS: usize = 3;
const STEP: f64 = 1.1;

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct RunGuide {
    /// Longest run in the 30 days before the date
    pub longest_km: f64,
    /// Runs beyond this went with more overuse injuries
    pub stay_under_km: f64,
}

/// `None` until there are three runs with a distance to compare with.
pub fn run_guide(sessions: &[Session], date: NaiveDate) -> Option<RunGuide> {
    let from = date - Days::new(LOOK_BACK_DAYS);
    let runs: Vec<f64> = sessions
        .iter()
        .filter(|s| s.sport == Sport::Run && s.kind == Kind::Done && s.date >= from && s.date < date)
        .filter_map(|s| s.distance_km.filter(|km| *km >= 0.5))
        .collect();
    let longest_km = runs.iter().copied().reduce(f64::max).filter(|_| runs.len() >= MIN_RUNS)?;
    Some(RunGuide { longest_km, stay_under_km: longest_km * STEP })
}
