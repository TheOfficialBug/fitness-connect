//! Each signal is judged against the person's own recent normal, never a population average.

use crate::model::{DayRecord, History};
use chrono::{Days, NaiveDate};
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

const WINDOW_DAYS: u64 = 42;
const MIN_DAYS: usize = 14;
/// Turns a median absolute deviation into a standard deviation.
const MAD_TO_SD: f64 = 1.4826;
const NORMAL_WIDTH: f64 = 1.5;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum Signal {
    Hrv,
    RestingHr,
    Sleep,
    Spo2,
    Respiration,
    Vo2Max,
    Stress,
    Steps,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum State {
    /// Fewer than 14 earlier days
    Learning,
    Normal,
    BetterThanUsual,
    WorthALook,
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Baseline {
    pub usual: f64,
    centre: f64,
    spread: f64,
    log: bool,
}

impl Baseline {
    /// Distance from usual, in the person's own standard deviations.
    pub fn deviation(&self, value: f64) -> f64 {
        ((if self.log { value.ln() } else { value }) - self.centre) / self.spread
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct Reading {
    pub signal: Signal,
    pub unit: &'static str,
    pub date: NaiveDate,
    pub value: f64,
    pub usual: Option<f64>,
    /// Distance from usual, in the person's own standard deviations
    pub deviation: Option<f64>,
    pub state: State,
}

impl Signal {
    pub const ALL: [Self; 8] = [
        Self::Hrv,
        Self::RestingHr,
        Self::Sleep,
        Self::Spo2,
        Self::Respiration,
        Self::Vo2Max,
        Self::Stress,
        Self::Steps,
    ];

    pub fn of(self, day: &DayRecord) -> Option<f64> {
        match self {
            Self::Hrv => day.hrv,
            Self::RestingHr => day.resting_hr,
            Self::Sleep => day.sleep_hours,
            Self::Spo2 => day.spo2,
            Self::Respiration => day.respiration,
            Self::Vo2Max => day.vo2_max,
            Self::Stress => day.stress,
            Self::Steps => day.steps,
        }
    }

    pub fn unit(self) -> &'static str {
        match self {
            Self::Hrv => "ms",
            Self::RestingHr => "bpm",
            Self::Sleep => "hours",
            Self::Spo2 => "%",
            Self::Respiration => "breaths/min",
            Self::Vo2Max => "ml/kg/min",
            Self::Stress => "score",
            Self::Steps => "steps",
        }
    }

    /// 1 when higher is better, -1 when lower is better.
    pub fn direction(self) -> f64 {
        match self {
            Self::RestingHr | Self::Respiration | Self::Stress => -1.0,
            _ => 1.0,
        }
    }

    /// HRV is compared on a log scale, which is how sports science handles its lopsided spread.
    fn is_log(self) -> bool {
        self == Self::Hrv
    }

    /// The smallest spread worth reacting to, so a very steady person isn't flagged for noise.
    fn min_spread(self) -> f64 {
        match self {
            Self::Hrv => 0.06, // on the log scale, about 6 %
            Self::RestingHr => 1.5,
            Self::Sleep => 0.4,
            Self::Spo2 => 1.0,
            Self::Respiration => 0.5,
            Self::Vo2Max => 0.8,
            Self::Stress => 4.0,
            Self::Steps => 1200.0,
        }
    }
}

pub fn values(days: &History, signal: Signal, from: NaiveDate, to: NaiveDate) -> Vec<f64> {
    if from > to {
        return Vec::new();
    }
    days.range(from..=to).filter_map(|(_, d)| signal.of(d)).collect()
}

fn median(mut v: Vec<f64>) -> Option<f64> {
    v.sort_by(f64::total_cmp);
    let mid = v.len() / 2;
    match v.len() {
        0 => None,
        n if n % 2 == 1 => Some(v[mid]),
        _ => Some((v[mid - 1] + v[mid]) / 2.0),
    }
}

/// The last day a medicine changed in the six weeks up to and including `date`.
pub fn medicine_changed(days: &History, date: NaiveDate) -> Option<NaiveDate> {
    days.range(date - Days::new(WINDOW_DAYS)..=date)
        .rev()
        .find(|(_, d)| d.medicine_change == Some(true))
        .map(|(day, _)| *day)
}

/// The person's normal over the six weeks before `date`, or `None` until there are 14 days.
pub fn baseline(days: &History, signal: Signal, date: NaiveDate) -> Option<Baseline> {
    // Brands measure differently and medicines shift readings, so either one starts a new baseline.
    let source = days.get(&date).and_then(|d| d.source.as_deref());
    let from = medicine_changed(days, date).unwrap_or(date - Days::new(WINDOW_DAYS));
    let v: Vec<f64> = days
        .range(from..date)
        .filter(|(_, d)| d.source.as_deref() == source)
        .filter_map(|(_, d)| signal.of(d))
        .map(|x| if signal.is_log() { x.ln() } else { x })
        .collect();
    if v.len() < MIN_DAYS {
        return None;
    }
    let centre = median(v.clone())?;
    let mad = median(v.into_iter().map(|x| (x - centre).abs()).collect())?;
    let usual = if signal.is_log() { centre.exp() } else { centre };
    Some(Baseline { usual, centre, spread: (MAD_TO_SD * mad).max(signal.min_spread()), log: signal.is_log() })
}

/// The newest reading from the last three days.
pub fn reading(days: &History, signal: Signal, today: NaiveDate) -> Option<Reading> {
    let (date, value) = (0..3).find_map(|i| {
        let d = today - Days::new(i);
        days.get(&d).and_then(|r| signal.of(r)).map(|v| (d, v))
    })?;
    let base = baseline(days, signal, date);
    let deviation = base.map(|b| b.deviation(value));
    let state = match deviation {
        None => State::Learning,
        Some(z) if z.abs() <= NORMAL_WIDTH => State::Normal,
        Some(z) if z * signal.direction() > 0.0 => State::BetterThanUsual,
        Some(_) => State::WorthALook,
    };
    Some(Reading { signal, unit: signal.unit(), date, value, usual: base.map(|b| b.usual), deviation, state })
}
