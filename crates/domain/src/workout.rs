//! Workout shorthand: `15min 50>75% warm up`, `4x (8min 95-100%, 3min 55%)`, `1km 105%`, `20min z2`.

use crate::model::{Invalid, Profile, Sport};
use schemars::JsonSchema;
use serde::Serialize;

#[derive(Debug, Clone, PartialEq, Serialize, JsonSchema)]
pub struct Step {
    pub seconds: f64,
    pub km: f64,
    /// Target as % of threshold. For a ramp, where it starts
    pub from: f64,
    pub to: f64,
    pub ramp: bool,
    pub label: String,
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, JsonSchema)]
pub struct Summary {
    pub minutes: f64,
    /// Fraction of threshold
    pub intensity: f64,
    pub load: f64,
}

/// Far beyond any real workout. Without it a short text could unfold into over 100,000 steps.
const MAX_STEPS: usize = 1000;

/// Parses the shorthand and expands repeats.
pub fn parse(text: &str) -> Result<Vec<Step>, Invalid> {
    let mut out = Vec::new();
    for line in text.split(['\n', ';']).map(str::trim).filter(|l| !l.is_empty()) {
        match repeat(line) {
            Some((count, body)) => {
                if !(1..=99).contains(&count) {
                    return Err(Invalid("Repeats run from 1 to 99".into()));
                }
                let body = body.trim();
                let inner = body.strip_prefix('(').and_then(|b| b.rsplit_once(')')).map_or(body, |(b, _)| b);
                let set = inner
                    .split([',', '/', '+'])
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .map(step)
                    .collect::<Result<Vec<_>, _>>()?;
                if out.len() + set.len() * count as usize > MAX_STEPS {
                    return Err(too_many());
                }
                for _ in 0..count {
                    out.extend_from_slice(&set);
                }
            }
            None if out.len() >= MAX_STEPS => return Err(too_many()),
            None => out.push(step(line)?),
        }
    }
    Ok(out)
}

fn too_many() -> Invalid {
    Invalid(format!("A workout can have up to {MAX_STEPS} steps"))
}

/// `4x (…)` gives (4, "(…)").
fn repeat(line: &str) -> Option<(u32, &str)> {
    let (digits, rest) = split_digits(line, false)?;
    let rest = rest.trim_start().strip_prefix(['x', 'X', '×'])?;
    Some((digits.parse().ok()?, rest))
}

fn split_digits(s: &str, decimal: bool) -> Option<(&str, &str)> {
    let end = s.find(|c: char| !(c.is_ascii_digit() || (decimal && c == '.'))).unwrap_or(s.len());
    (end > 0).then(|| s.split_at(end))
}

fn step(raw: &str) -> Result<Step, Invalid> {
    let (mut rest, mut seconds, mut km, mut found) = (raw.trim(), 0.0, 0.0, false);
    while let Some((amount, unit, after)) = length(rest) {
        match unit {
            Unit::Hours => seconds += amount * 3600.0,
            Unit::Minutes => seconds += amount * 60.0,
            Unit::Seconds => seconds += amount,
            Unit::Km => km += amount,
        }
        (rest, found) = (after.trim_start(), true);
    }
    if !found {
        return Err(Invalid(format!("“{raw}” needs a length first, such as 10min, 30s or 1km")));
    }
    if seconds + km <= 0.0 || seconds > 86_400.0 || km > 500.0 {
        return Err(Invalid(format!("“{raw}” has a length that can't be used")));
    }
    let (from, to, ramp, label) = target(rest).unwrap_or((60.0, 60.0, false, rest));
    if from.max(to) > 400.0 || from.min(to) < 10.0 {
        return Err(Invalid(format!("“{raw}” has a target outside 10–400%")));
    }
    Ok(Step { seconds, km, from, to, ramp, label: label.trim().to_owned() })
}

enum Unit {
    Hours,
    Minutes,
    Seconds,
    Km,
}

fn length(s: &str) -> Option<(f64, Unit, &str)> {
    let (digits, rest) = split_digits(s, true)?;
    let rest = rest.trim_start();
    let end = rest.find(|c: char| !c.is_ascii_alphabetic()).unwrap_or(rest.len());
    let (word, after) = rest.split_at(end);
    let unit = match word.to_ascii_lowercase().as_str() {
        "h" | "hr" | "hrs" | "hour" | "hours" => Unit::Hours,
        "m" | "min" | "mins" | "minute" | "minutes" => Unit::Minutes,
        "s" | "sec" | "secs" | "second" | "seconds" => Unit::Seconds,
        "k" | "km" => Unit::Km,
        _ => return None,
    };
    Some((digits.parse().ok()?, unit, after))
}

fn target(s: &str) -> Option<(f64, f64, bool, &str)> {
    let s = s.strip_prefix('@').unwrap_or(s).trim_start();
    if let Some(zone) = s.strip_prefix(['z', 'Z']) {
        let (from, to) = match zone.chars().next()? {
            '1' => (45.0, 55.0),
            '2' => (56.0, 75.0),
            '3' => (76.0, 90.0),
            '4' => (91.0, 105.0),
            '5' => (106.0, 120.0),
            '6' => (121.0, 150.0),
            _ => return None,
        };
        return Some((from, to, false, &zone[1..]));
    }
    let (first, rest) = split_digits(s, false)?;
    let first: f64 = first.parse().ok()?;
    let (percent, rest) = match rest.trim_start().strip_prefix('%') {
        Some(r) => (true, r),
        None => (false, rest),
    };
    let tail = rest.trim_start();
    let joined = tail
        .strip_prefix('>')
        .or_else(|| tail.strip_prefix("to "))
        .map(|r| (true, r))
        .or_else(|| tail.strip_prefix(['-', '–']).map(|r| (false, r)));
    if let Some((ramp, r)) = joined
        && let Some((second, r)) = split_digits(r.trim_start(), false)
        && let Some(label) = r.trim_start().strip_prefix('%')
    {
        let second: f64 = second.parse().ok()?;
        let (from, to) = if ramp { (first, second) } else { (first.min(second), first.max(second)) };
        return Some((from, to, ramp, label));
    }
    percent.then_some((first, first, false, rest))
}

impl Step {
    fn duration(&self, sport: Sport, p: &Profile) -> f64 {
        let per_km = match sport {
            Sport::Swim => p.swim_pace * 10.0,
            Sport::Ride => 3600.0 / 34.0,
            _ => p.run_pace,
        };
        self.seconds + self.km * per_km / ((self.from + self.to) / 200.0).max(0.4)
    }

    /// Mean fourth power of intensity, which weights hard work the way the body feels it.
    fn fourth_power(&self) -> f64 {
        if !self.ramp {
            return ((self.from + self.to) / 200.0).powi(4);
        }
        (0..10)
            .map(|k| ((self.from + (self.to - self.from) * (f64::from(k) + 0.5) / 10.0) / 100.0).powi(4))
            .sum::<f64>()
            / 10.0
    }
}

pub fn summarise(steps: &[Step], sport: Sport, profile: &Profile) -> Summary {
    let (total, weighted) = steps.iter().fold((0.0, 0.0), |(t, w), s| {
        let d = s.duration(sport, profile);
        (t + d, w + d * s.fourth_power())
    });
    let intensity = if total > 0.0 { (weighted / total).powf(0.25) } else { 0.0 };
    Summary { minutes: total / 60.0, intensity, load: total / 3600.0 * intensity.powi(2) * 100.0 }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_short_text_cannot_unfold_without_end() {
        assert_eq!(parse("99x (1min 100%, 1min 50%)").map(|s| s.len()), Ok(198));
        assert!(parse(&format!("99x ({})", "1s,".repeat(1300))).is_err());
        assert!(parse(&"99x 1s\n".repeat(11)).is_err());
        assert!(parse(&"1s\n".repeat(1001)).is_err());
    }
}
