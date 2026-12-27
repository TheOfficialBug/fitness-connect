//! Switchback's calculations: load, fitness, readiness, alerts and body age.
//! Everything here is a pure function of its arguments, so it is easy to test and safe to share.

pub mod alerts;
pub mod baseline;
pub mod body_age;
pub mod load;
pub mod model;
pub mod readiness;
pub mod runs;
pub mod sleep;
pub mod workout;

pub use model::{DayRecord, History, Invalid, Kind, Profile, Session, Sex, Sport, Tag};

pub(crate) fn mean(values: &[f64]) -> Option<f64> {
    (!values.is_empty()).then(|| values.iter().sum::<f64>() / values.len() as f64)
}
