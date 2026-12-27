//! Body age: Switchback's own open estimate, for motivation. It is not a clinical biological age.
//!
//! Published mortality hazard ratios become years using the rule that adult death risk doubles about
//! every eight years: `years = 8 × log2(HR)`. Inputs overlap, so each is scaled by `keep`, which is
//! our judgement and not a published number. Sources are listed in `docs/METHODS.md`.

use crate::baseline::{Signal, values};
use crate::mean;
use crate::model::{History, Kind, Profile, Session, Sex, Sport};
use crate::sleep::regularity;
use chrono::{Datelike, Days, NaiveDate};
use schemars::JsonSchema;
use serde::Serialize;

const LONG_DAYS: u64 = 180;
const RECENT_DAYS: u64 = 30;
const MAX_YEARS: f64 = 15.0;
const MIN_FACTORS: usize = 4;
const MIN_HR_DAYS: usize = 21;
/// Typical error of a watch's VO₂ max for one person, ml/kg/min.
const VO2_ERROR: f64 = 4.0;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum Factor {
    Vo2Max,
    RestingHr,
    SleepHours,
    SleepRegularity,
    DailySteps,
    WeeklyActiveMinutes,
    WeeklyStrengthMinutes,
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct Contribution {
    pub factor: Factor,
    pub value: f64,
    /// Below zero is younger
    pub years: f64,
}

#[derive(Debug, Clone, PartialEq, Serialize, JsonSchema)]
pub struct BodyAge {
    pub body_age: f64,
    pub actual_age: f64,
    pub contributions: Vec<Contribution>,
    /// Years either way that a watch's usual VO₂ max error alone could add. Null without VO₂ max
    pub give_or_take: Option<f64>,
    /// Where the last 30 days would move it, in years. Below zero is younger
    pub heading: Option<f64>,
}

#[derive(Debug, Clone, PartialEq, Eq, thiserror::Error)]
pub enum Unavailable {
    #[error("Body age needs a birth year in the profile.")]
    BirthYear,
    #[error("Body age is only for adults.")]
    Adult,
    #[error(
        "Body age needs 21 days of resting heart rate and four kinds of data. There are {days} days and {factors} kinds so far."
    )]
    MoreData { days: usize, factors: usize },
}

/// Straight line between points, flat outside them.
fn interpolate(x: f64, points: &[(f64, f64)]) -> f64 {
    points.windows(2).find(|w| x <= w[1].0).map_or(points[points.len() - 1].1, |w| {
        let ((x0, y0), (x1, y1)) = (w[0], w[1]);
        if x <= x0 { y0 } else { y1 + (y0 - y1) * (x1 - x) / (x1 - x0) }
    })
}

/// Middle VO₂ max for the person's age and sex.
fn expected_vo2(age: f64, sex: Option<Sex>) -> f64 {
    let at = |v: [f64; 6]| {
        let points: Vec<_> = v.iter().enumerate().map(|(i, v)| (25.0 + i as f64 * 10.0, *v)).collect();
        interpolate(age, &points)
    };
    let (male, female) = (at([48.0, 42.4, 37.8, 32.6, 28.2, 24.4]), at([37.6, 30.2, 26.7, 23.4, 20.0, 18.3]));
    match sex {
        Some(Sex::Male) => male,
        Some(Sex::Female) => female,
        None => (male + female) / 2.0,
    }
}

fn step_risk(steps: f64) -> f64 {
    interpolate(steps, &[(2000.0, 0.0), (4000.0, 0.64_f64.ln()), (7000.0, 0.53_f64.ln()), (10000.0, 0.52_f64.ln())])
}

/// Fully adjusted hazard ratios by quintile, placed at each quintile's middle.
fn regularity_risk(index: f64) -> f64 {
    interpolate(
        index,
        &[(65.0, 0.0), (75.1, 0.80_f64.ln()), (80.9, 0.75_f64.ln()), (85.2, 0.72_f64.ln()), (90.0, 0.70_f64.ln())],
    )
}

fn active_risk(minutes: f64) -> f64 {
    interpolate(
        minutes,
        &[(0.0, 0.0), (75.0, 0.8_f64.ln()), (225.0, 0.69_f64.ln()), (375.0, 0.63_f64.ln()), (600.0, 0.61_f64.ln())],
    )
}

/// Log hazard against a healthy reference, and how much of it to keep.
fn risk(factor: Factor, v: f64, expected_vo2: f64) -> (f64, f64) {
    match factor {
        Factor::Vo2Max => (0.89_f64.ln() * ((v - expected_vo2) / 3.5).clamp(-5.0, 5.0), 1.0),
        Factor::RestingHr => (1.09_f64.ln() * (v.clamp(45.0, 100.0) - 60.0) / 10.0, 0.6),
        Factor::SleepHours if v < 7.0 => (1.06_f64.ln() * (7.0 - v), 0.8),
        Factor::SleepHours => (1.13_f64.ln() * (v - 8.0).max(0.0), 0.8),
        Factor::SleepRegularity => (regularity_risk(v) - regularity_risk(80.9), 0.8),
        Factor::DailySteps => (step_risk(v) - step_risk(7000.0), 0.5),
        Factor::WeeklyActiveMinutes => (active_risk(v) - active_risk(225.0), 0.6),
        Factor::WeeklyStrengthMinutes => ((1.0 / 0.83_f64).ln() * (1.0 - v.clamp(0.0, 40.0) / 40.0), 0.6),
    }
}

fn years(factor: Factor, value: f64, expected_vo2: f64) -> f64 {
    let (log_hazard, keep) = risk(factor, value, expected_vo2);
    log_hazard * keep * 8.0 / std::f64::consts::LN_2
}

fn inputs(days: &History, sessions: &[Session], today: NaiveDate, span: u64) -> Vec<(Factor, f64)> {
    let (from, yesterday) = (today - Days::new(span - 1), today - Days::new(1));
    let need = (span as usize / 2).min(14);
    let average = |signal, to| Some(values(days, signal, from, to)).filter(|v| v.len() >= need).and_then(|v| mean(&v));
    let vo2 = values(days, Signal::Vo2Max, from, today);

    let active: Vec<f64> = days
        .range(from..today)
        .filter(|(_, d)| d.moderate_minutes.is_some() || d.vigorous_minutes.is_some())
        .map(|(_, d)| d.moderate_minutes.unwrap_or(0.0) + 2.0 * d.vigorous_minutes.unwrap_or(0.0))
        .collect();
    let done = || sessions.iter().filter(|s| s.kind == Kind::Done);
    let recent: Vec<_> = done().filter(|s| s.date >= from && s.date <= today).collect();
    let first = done().map(|s| s.date).min().unwrap_or(today).min(today);
    let weeks = (((today - first).num_days() + 1).min(span as i64) as f64 / 7.0).max(1.0);
    let weekly = |strength: bool| {
        (recent.len() >= 4).then(|| {
            recent.iter().filter(|s| (s.sport == Sport::Strength) == strength).filter_map(|s| s.minutes).sum::<f64>()
                / weeks
        })
    };
    let active = if active.len() >= need { mean(&active).map(|m| m * 7.0) } else { weekly(false) };

    [
        (Factor::Vo2Max, mean(&vo2[vo2.len().saturating_sub(30)..])),
        (Factor::RestingHr, average(Signal::RestingHr, today)),
        (Factor::SleepHours, average(Signal::Sleep, today)),
        (Factor::SleepRegularity, regularity(days, from, today).map(|v| v.clamp(0.0, 100.0))),
        (Factor::DailySteps, average(Signal::Steps, yesterday)), // today isn't finished
        (Factor::WeeklyActiveMinutes, active),
        (Factor::WeeklyStrengthMinutes, weekly(true)),
    ]
    .into_iter()
    .filter_map(|(f, v)| v.map(|v| (f, v)))
    .collect()
}

pub fn body_age(
    days: &History,
    sessions: &[Session],
    profile: &Profile,
    today: NaiveDate,
) -> Result<BodyAge, Unavailable> {
    let born = f64::from(profile.birth_year.ok_or(Unavailable::BirthYear)?);
    // Only the year is known, so assume a mid-year birthday.
    let actual_age = f64::from(today.year()) + (f64::from(today.month()) - 0.5) / 12.0 - born - 0.5;
    if actual_age < 18.5 {
        return Err(Unavailable::Adult);
    }
    let long = inputs(days, sessions, today, LONG_DAYS);
    let hr_days = values(days, Signal::RestingHr, today - Days::new(LONG_DAYS), today).len();
    if long.len() < MIN_FACTORS || hr_days < MIN_HR_DAYS {
        return Err(Unavailable::MoreData { days: hr_days, factors: long.len() });
    }
    let expected = expected_vo2(actual_age, profile.sex);
    let shift =
        |i: &[(Factor, f64)]| i.iter().map(|(f, v)| years(*f, *v, expected)).sum::<f64>().clamp(-MAX_YEARS, MAX_YEARS);

    let recent = inputs(days, sessions, today, RECENT_DAYS);
    let shared = |a: &[(Factor, f64)], b: &[(Factor, f64)]| -> Vec<_> {
        a.iter().filter(|(f, _)| b.iter().any(|(g, _)| g == f)).copied().collect()
    };
    let (recent, usual) = (shared(&recent, &long), shared(&long, &recent));

    Ok(BodyAge {
        body_age: (actual_age + shift(&long)).max(18.0),
        actual_age,
        give_or_take: long
            .iter()
            .any(|(f, _)| *f == Factor::Vo2Max)
            .then(|| VO2_ERROR / 3.5 * (1.0 / 0.89_f64).log2() * 8.0),
        contributions: long
            .iter()
            .map(|&(factor, value)| Contribution { factor, value, years: years(factor, value, expected) })
            .collect(),
        heading: (recent.len() >= MIN_FACTORS).then(|| shift(&recent) - shift(&usual)),
    })
}
