//! Training load, and the fitness and fatigue that build from it.

use crate::model::{Kind, Profile, Session, Sport};
use crate::workout;
use chrono::{Days, NaiveDate};
use schemars::JsonSchema;
use serde::Serialize;
use std::collections::HashMap;

const FITNESS_DAYS: f64 = 42.0;
const FATIGUE_DAYS: f64 = 7.0;

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct FitnessPoint {
    pub date: NaiveDate,
    pub load: f64,
    /// 42-day average load
    pub fitness: f64,
    /// 7-day average load
    pub fatigue: f64,
    /// Yesterday's fitness minus fatigue
    pub freshness: f64,
}

/// Hours × intensity² × 100, so an hour at threshold is 100.
/// Uses the best evidence available: given load, steps, power, pace, heart rate, then effort.
pub fn session_load(s: &Session, p: &Profile) -> f64 {
    if let Some(load) = s.load {
        return load;
    }
    let planned = s
        .steps
        .as_deref()
        .filter(|_| s.kind == Kind::Planned || s.minutes.is_none())
        .and_then(|t| workout::parse(t).ok())
        .filter(|steps| !steps.is_empty());
    if let Some(steps) = planned {
        return workout::summarise(&steps, s.sport, p).load;
    }
    let hours = s.minutes.unwrap_or(0.0) / 60.0;
    let km = s.distance_km.filter(|km| *km > 0.0 && hours > 0.0);
    let intensity = match (s.sport, s.weighted_power.filter(|w| *w > 0.0), km) {
        (Sport::Ride, Some(w), _) => Some(w / p.threshold_power),
        (Sport::Run, _, Some(km)) => Some(p.run_pace * km / (hours * 3600.0)),
        (Sport::Swim, _, Some(km)) => Some(p.swim_pace * km * 10.0 / (hours * 3600.0)),
        _ => {
            s.average_hr.filter(|hr| *hr > p.resting_hr).map(|hr| (hr - p.resting_hr) / (p.threshold_hr - p.resting_hr))
        }
    }
    .unwrap_or_else(|| 0.45 + 0.06 * s.effort.unwrap_or(4.0));
    hours * intensity.min(1.6).powi(2) * 100.0
}

/// One point a day from the first session to `today + ahead`. Missed plans add nothing.
pub fn fitness_series(sessions: &[Session], p: &Profile, today: NaiveDate, ahead: u64) -> Vec<FitnessPoint> {
    let last = today + Days::new(ahead);
    let mut by_day: HashMap<NaiveDate, f64> = HashMap::new();
    let mut first = today;
    for s in sessions {
        if s.date > last || (s.kind == Kind::Planned && s.date < today) {
            continue;
        }
        *by_day.entry(s.date).or_default() += session_load(s, p);
        first = first.min(s.date);
    }
    let (mut fitness, mut fatigue) = (p.starting_fitness, p.starting_fitness);
    first
        .iter_days()
        .take_while(|d| *d <= last)
        .map(|date| {
            let load = by_day.get(&date).copied().unwrap_or(0.0);
            let freshness = fitness - fatigue;
            (fitness, fatigue) = advance(fitness, fatigue, load);
            FitnessPoint { date, load, fitness, fatigue, freshness }
        })
        .collect()
}

/// Fitness and fatigue after one more day with this load.
pub fn advance(fitness: f64, fatigue: f64, load: f64) -> (f64, f64) {
    let step = |now: f64, days: f64| now + (load - now) * (1.0 - (-1.0 / days).exp());
    (step(fitness, FITNESS_DAYS), step(fatigue, FATIGUE_DAYS))
}
