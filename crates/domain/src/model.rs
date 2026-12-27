use chrono::{NaiveDate, NaiveDateTime};
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

/// A person's days, in date order.
pub type History = BTreeMap<NaiveDate, DayRecord>;

/// A value the person can fix. The message is safe to show.
#[derive(Debug, Clone, PartialEq, Eq, thiserror::Error)]
#[error("{0}")]
pub struct Invalid(pub String);

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum Sport {
    Ride,
    Run,
    Swim,
    Strength,
    Other,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum Kind {
    Done,
    Planned,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum Tag {
    Rest,
    Ill,
    Injured,
    Holiday,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "lowercase")]
pub enum Sex {
    Female,
    Male,
}

/// One day's readings. Every field is optional, because devices differ.
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(default, deny_unknown_fields)]
pub struct DayRecord {
    /// Where the readings came from, such as "garmin" or "apple:sdnn". Each source gets its own baseline
    #[serde(skip_serializing_if = "Option::is_none")]
    pub source: Option<String>,
    /// Overnight heart rate variability (RMSSD), ms
    #[serde(skip_serializing_if = "Option::is_none")]
    pub hrv: Option<f64>,
    /// Resting heart rate, bpm
    #[serde(skip_serializing_if = "Option::is_none")]
    pub resting_hr: Option<f64>,
    /// Hours asleep
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sleep_hours: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub deep_hours: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub rem_hours: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub light_hours: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub awake_hours: Option<f64>,
    /// Local bedtime, such as 2026-01-30T22:50:00
    #[serde(skip_serializing_if = "Option::is_none")]
    pub bedtime: Option<NaiveDateTime>,
    /// Local wake time
    #[serde(skip_serializing_if = "Option::is_none")]
    pub wake_time: Option<NaiveDateTime>,
    /// Device sleep score, 0 to 100
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sleep_score: Option<f64>,
    /// Average overnight blood oxygen, %
    #[serde(skip_serializing_if = "Option::is_none")]
    pub spo2: Option<f64>,
    /// Breaths a minute while asleep
    #[serde(skip_serializing_if = "Option::is_none")]
    pub respiration: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub vo2_max: Option<f64>,
    /// Device stress score, 0 to 100
    #[serde(skip_serializing_if = "Option::is_none")]
    pub stress: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub steps: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub moderate_minutes: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub vigorous_minutes: Option<f64>,
    /// How the person felt, 1 (drained) to 5 (great)
    #[serde(skip_serializing_if = "Option::is_none")]
    pub feel: Option<f64>,
    /// Alcoholic drinks that evening. 0 is worth recording too
    #[serde(skip_serializing_if = "Option::is_none")]
    pub drinks: Option<f64>,
    /// True on a day a medicine was started, stopped or changed. Baselines start again from here
    #[serde(skip_serializing_if = "Option::is_none")]
    pub medicine_change: Option<bool>,
    /// One-leg stand, seconds, eyes open, up to 60
    #[serde(skip_serializing_if = "Option::is_none")]
    pub balance_seconds: Option<f64>,
    /// Full stands from a chair in 30 seconds, arms crossed
    #[serde(skip_serializing_if = "Option::is_none")]
    pub chair_stands: Option<f64>,
    /// Best hand grip, kg
    #[serde(skip_serializing_if = "Option::is_none")]
    pub grip_kg: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub tag: Option<Tag>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub note: Option<String>,
}

impl DayRecord {
    pub fn validate(&self) -> Result<(), Invalid> {
        in_range("hrv", self.hrv, 1.0, 400.0)?;
        in_range("resting_hr", self.resting_hr, 20.0, 220.0)?;
        in_range("sleep_score", self.sleep_score, 0.0, 100.0)?;
        in_range("spo2", self.spo2, 50.0, 100.0)?;
        in_range("respiration", self.respiration, 3.0, 60.0)?;
        in_range("vo2_max", self.vo2_max, 5.0, 100.0)?;
        in_range("stress", self.stress, 0.0, 100.0)?;
        in_range("steps", self.steps, 0.0, 200_000.0)?;
        in_range("feel", self.feel, 1.0, 5.0)?;
        in_range("drinks", self.drinks, 0.0, 50.0)?;
        in_range("balance_seconds", self.balance_seconds, 0.0, 60.0)?;
        in_range("chair_stands", self.chair_stands, 0.0, 60.0)?;
        in_range("grip_kg", self.grip_kg, 1.0, 120.0)?;
        for (name, value) in [
            ("sleep_hours", self.sleep_hours),
            ("deep_hours", self.deep_hours),
            ("rem_hours", self.rem_hours),
            ("light_hours", self.light_hours),
            ("awake_hours", self.awake_hours),
        ] {
            in_range(name, value, 0.0, 24.0)?;
        }
        in_range("moderate_minutes", self.moderate_minutes, 0.0, 1440.0)?;
        in_range("vigorous_minutes", self.vigorous_minutes, 0.0, 1440.0)?;
        short("source", self.source.as_deref(), 60)?;
        short("note", self.note.as_deref(), 1000)
    }
}

/// One training session, done or planned.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(deny_unknown_fields)]
pub struct Session {
    pub date: NaiveDate,
    pub title: String,
    pub sport: Sport,
    pub kind: Kind,
    /// Length in minutes. May be left out when `steps` is given
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub minutes: Option<f64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub distance_km: Option<f64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub average_hr: Option<f64>,
    /// Weighted (30 s smoothed) power in watts, rides only
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub weighted_power: Option<f64>,
    /// How hard it felt, 1 to 10
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub effort: Option<f64>,
    /// Training load, only if already known. An hour at threshold is 100
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub load: Option<f64>,
    /// Workout steps, one per line, in % of threshold: "15min 50>75%", "4x (8min 100%, 4min 55%)"
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub steps: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub notes: Option<String>,
}

impl Session {
    pub fn validate(&self) -> Result<(), Invalid> {
        if self.title.trim().is_empty() {
            return Err(Invalid("title can't be empty".into()));
        }
        if self.minutes.is_none() && self.steps.is_none() {
            return Err(Invalid("give either minutes or steps".into()));
        }
        in_range("minutes", self.minutes, 1.0, 2880.0)?;
        in_range("distance_km", self.distance_km, 0.0, 2000.0)?;
        in_range("average_hr", self.average_hr, 30.0, 240.0)?;
        in_range("weighted_power", self.weighted_power, 0.0, 2500.0)?;
        in_range("effort", self.effort, 1.0, 10.0)?;
        in_range("load", self.load, 0.0, 2000.0)?;
        short("title", Some(&self.title), 120)?;
        short("steps", self.steps.as_deref(), 4000)?;
        short("notes", self.notes.as_deref(), 2000)?;
        if let Some(steps) = &self.steps {
            crate::workout::parse(steps)?;
        }
        Ok(())
    }
}

/// The athlete's own thresholds. Defaults are typical values, not measurements.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(default, deny_unknown_fields)]
pub struct Profile {
    /// Threshold cycling power, W
    pub threshold_power: f64,
    pub threshold_hr: f64,
    pub resting_hr: f64,
    /// Threshold run pace, seconds per km
    pub run_pace: f64,
    /// Threshold swim pace, seconds per 100 m
    pub swim_pace: f64,
    /// Fitness before the first recorded session
    pub starting_fitness: f64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub birth_year: Option<i32>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sex: Option<Sex>,
    /// IANA time zone, such as America/Chicago. Decides what "today" means
    pub timezone: String,
}

impl Default for Profile {
    fn default() -> Self {
        Self {
            threshold_power: 220.0,
            threshold_hr: 168.0,
            resting_hr: 52.0,
            run_pace: 285.0,
            swim_pace: 110.0,
            starting_fitness: 0.0,
            birth_year: None,
            sex: None,
            timezone: "UTC".into(),
        }
    }
}

impl Profile {
    pub fn validate(&self) -> Result<(), Invalid> {
        in_range("threshold_power", Some(self.threshold_power), 40.0, 600.0)?;
        in_range("threshold_hr", Some(self.threshold_hr), 80.0, 220.0)?;
        in_range("resting_hr", Some(self.resting_hr), 25.0, 110.0)?;
        in_range("run_pace", Some(self.run_pace), 120.0, 900.0)?;
        in_range("swim_pace", Some(self.swim_pace), 45.0, 400.0)?;
        in_range("starting_fitness", Some(self.starting_fitness), 0.0, 200.0)?;
        in_range("birth_year", self.birth_year.map(f64::from), 1900.0, 2100.0)?;
        if self.resting_hr >= self.threshold_hr {
            return Err(Invalid("resting_hr must be below threshold_hr".into()));
        }
        Ok(())
    }
}

fn in_range(name: &str, value: Option<f64>, low: f64, high: f64) -> Result<(), Invalid> {
    match value {
        Some(v) if !(low..=high).contains(&v) => Err(Invalid(format!("{name} must be between {low} and {high}"))),
        _ => Ok(()),
    }
}

fn short(name: &str, value: Option<&str>, limit: usize) -> Result<(), Invalid> {
    match value {
        Some(v) if v.chars().count() > limit => Err(Invalid(format!("{name} must be under {limit} characters"))),
        // Postgres can't store it, so one would fail the whole batch.
        Some(v) if v.contains('\0') => Err(Invalid(format!("{name} has a character that can't be saved"))),
        _ => Ok(()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn text_the_database_cannot_hold_is_refused() {
        let day = |note: &str| DayRecord { note: Some(note.into()), ..DayRecord::default() }.validate();
        assert!(day("slept well").is_ok());
        assert!(day("slept\0well").is_err());
    }
}
