//! Readiness: 70 is the person's normal. HRV 40 %, resting heart rate 30 %, sleep 20 %, breathing 10 %.

use crate::baseline::{Signal, baseline};
use crate::model::{History, Tag};
use chrono::NaiveDate;
use schemars::JsonSchema;
use serde::Serialize;

const WEIGHTS: [(Signal, f64); 4] =
    [(Signal::Hrv, 0.4), (Signal::RestingHr, 0.3), (Signal::Sleep, 0.2), (Signal::Respiration, 0.1)];
const NORMAL: f64 = 70.0;
const POINTS_PER_SD: f64 = 13.0;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum Advice {
    Rest,
    EaseOff,
    Steady,
    Push,
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct Influence {
    pub signal: Signal,
    pub value: f64,
    pub usual: f64,
    /// Points added to or taken from the score
    pub points: f64,
}

#[derive(Debug, Clone, PartialEq, Serialize, JsonSchema)]
pub struct Readiness {
    /// 0 to 100, or null until two signals have a 14-day baseline
    pub score: Option<u8>,
    pub advice: Option<Advice>,
    pub influences: Vec<Influence>,
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct LoadRange {
    pub low: f64,
    pub high: f64,
}

pub fn readiness(days: &History, date: NaiveDate) -> Readiness {
    let empty = Readiness { score: None, advice: None, influences: vec![] };
    let Some(day) = days.get(&date) else { return empty };
    let parts: Vec<_> = WEIGHTS
        .into_iter()
        .filter_map(|(signal, weight)| {
            let (value, base) = (signal.of(day)?, baseline(days, signal, date)?);
            let z = ((value - base.usual) / base.spread * signal.direction()).clamp(-3.0, 3.0);
            Some((signal, weight, value, base.usual, z))
        })
        .collect();
    let total: f64 = parts.iter().map(|p| p.1).sum();
    let score = (parts.len() >= 2).then(|| {
        let z = parts.iter().map(|p| p.1 * p.4).sum::<f64>() / total;
        (NORMAL + POINTS_PER_SD * z).clamp(4.0, 99.0).round() as u8
    });
    let advice = match (day.tag, score) {
        (Some(Tag::Ill | Tag::Injured), _) => Some(Advice::Rest),
        (_, None) => None,
        (_, Some(..45)) => Some(Advice::EaseOff),
        (_, Some(45..62)) => Some(Advice::Steady),
        _ => Some(Advice::Push),
    };
    let influences = parts
        .iter()
        .map(|&(signal, w, value, usual, z)| Influence { signal, value, usual, points: POINTS_PER_SD * w * z / total })
        .collect();
    Readiness { score, advice, influences }
}

/// The load that suits today, scaled to current fitness.
pub fn suitable_load(advice: Option<Advice>, fitness: f64) -> LoadRange {
    let (low, high) = match advice {
        Some(Advice::Rest) => (0.0, 0.2),
        Some(Advice::EaseOff) => (0.0, 0.6),
        Some(Advice::Steady) => (0.4, 1.0),
        Some(Advice::Push) => (0.7, 1.5),
        None => (0.4, 1.2),
    };
    let f = fitness.max(20.0);
    LoadRange { low: (f * low).round(), high: (f * high).round().max(5.0) }
}
