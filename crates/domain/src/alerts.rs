//! Plain-language flags. They describe changes and never name an illness.

use crate::baseline::{Reading, Signal, baseline, reading, values};
use crate::load::session_load;
use crate::mean;
use crate::model::{History, Kind, Profile, Session};
use chrono::{Days, NaiveDate};
use schemars::JsonSchema;
use serde::Serialize;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize, JsonSchema)]
#[serde(rename_all = "snake_case")]
pub enum Level {
    Important,
    Watch,
    Note,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, JsonSchema)]
pub struct Alert {
    pub level: Level,
    pub title: String,
    pub detail: String,
}

fn alert(level: Level, title: &str, detail: impl Into<String>) -> Alert {
    Alert { level, title: title.into(), detail: detail.into() }
}

pub fn alerts(days: &History, sessions: &[Session], profile: &Profile, today: NaiveDate) -> Vec<Alert> {
    let mut out: Vec<Alert> = [
        moved_together(days, today),
        low_hrv_run(days, today),
        low_oxygen(days, today),
        high_resting_hr(days, today),
        short_sleep(days, today),
        load_jump(sessions, profile, today),
        vo2_drop(days, today),
        stale(days, today),
    ]
    .into_iter()
    .flatten()
    .collect();
    out.sort_by_key(|a| a.level);
    out
}

fn moved_together(days: &History, today: NaiveDate) -> Option<Alert> {
    let watched = [
        (Signal::Hrv, "HRV is low"),
        (Signal::RestingHr, "resting heart rate is up"),
        (Signal::Respiration, "breathing is faster"),
        (Signal::Spo2, "blood oxygen is down"),
    ];
    let off: Vec<(Reading, f64, &str)> = watched
        .into_iter()
        .filter_map(|(signal, text)| {
            let r = reading(days, signal, today)?;
            let bad = -r.deviation? * signal.direction();
            (bad > 1.5 && r.date >= today - Days::new(1)).then_some((r, bad, text))
        })
        .collect();
    if off.len() >= 2 {
        let list = off.iter().map(|o| o.2).collect::<Vec<_>>().join(", ");
        let level = if off.len() > 2 { Level::Important } else { Level::Watch };
        return Some(alert(
            level,
            "Several signals moved together",
            format!(
                "Against your own normal: {list}. This can come before an illness, and also after alcohol, a hot room, travel or hard training. Go easy today."
            ),
        ));
    }
    let (r, _, text) = off.into_iter().find(|o| o.1 > 2.5)?;
    Some(alert(
        Level::Watch,
        &format!("Your {text}"),
        format!(
            "{:.1} {} against a usual {:.1}. One reading alone often settles by the next day.",
            r.value, r.unit, r.usual?
        ),
    ))
}

fn low_hrv_run(days: &History, today: NaiveDate) -> Option<Alert> {
    let low = (0..5)
        .filter(|i| {
            let d = today - Days::new(*i);
            let value = days.get(&d).and_then(|r| r.hrv);
            value.zip(baseline(days, Signal::Hrv, d)).is_some_and(|(v, b)| v < b.usual - b.spread)
        })
        .count();
    (low >= 4).then(|| alert(Level::Watch, "HRV has been low for days",
        "At least four of your last five nights sat below your usual range. Look at sleep, stress and training load together."))
}

fn low_oxygen(days: &History, today: NaiveDate) -> Option<Alert> {
    let nights = values(days, Signal::Spo2, today - Days::new(6), today).into_iter().filter(|v| *v < 90.0).count();
    (nights >= 2).then(|| alert(Level::Important, "Low overnight oxygen on several nights",
        "At least two nights this week averaged under 90%. A loose watch and altitude both cause this, and wrist sensors aren't medical devices. If it keeps happening, or you feel breathless, talk to a clinician."))
}

fn high_resting_hr(days: &History, today: NaiveDate) -> Option<Alert> {
    (reading(days, Signal::RestingHr, today)?.value >= 100.0).then(|| alert(Level::Important, "Resting heart rate is over 100",
        "If you're at rest and this continues, contact a clinician. Get urgent help for chest pain, fainting or trouble breathing."))
}

fn short_sleep(days: &History, today: NaiveDate) -> Option<Alert> {
    let week = values(days, Signal::Sleep, today - Days::new(6), today);
    let average = mean(&week).filter(|m| week.len() >= 5 && *m < 6.0)?;
    Some(alert(
        Level::Watch,
        "Short on sleep this week",
        format!("You've averaged {average:.1} hours. An earlier night will do more for you than another hard session."),
    ))
}

fn load_jump(sessions: &[Session], profile: &Profile, today: NaiveDate) -> Option<Alert> {
    let loads = |after: NaiveDate, to: NaiveDate| -> Vec<f64> {
        sessions
            .iter()
            .filter(|s| s.kind == Kind::Done && s.date > after && s.date <= to)
            .map(|s| session_load(s, profile))
            .collect()
    };
    let week_ago = today - Days::new(7);
    let week: f64 = loads(week_ago, today).iter().sum();
    let month = loads(today - Days::new(35), week_ago);
    let usual = month.iter().sum::<f64>() / 4.0;
    (month.len() >= 6 && usual > 60.0 && week > usual * 1.5).then(|| {
        alert(
            Level::Watch,
            "Training jumped this week",
            format!(
                "Your last seven days hold {:.0}% more load than your usual recent week.",
                (week / usual - 1.0) * 100.0
            ),
        )
    })
}

fn vo2_drop(days: &History, today: NaiveDate) -> Option<Alert> {
    let now = mean(&values(days, Signal::Vo2Max, today - Days::new(9), today))?;
    let before = values(days, Signal::Vo2Max, today - Days::new(60), today - Days::new(30));
    let drop = mean(&before).filter(|_| before.len() >= 3)? - now;
    (drop > 2.0).then(|| alert(Level::Watch, "VO₂ max has slipped", format!(
        "Down {drop:.1} over about a month. Watches estimate this, so heat, hills and time off can all pull it down."
    )))
}

fn stale(days: &History, today: NaiveDate) -> Option<Alert> {
    let (last, _) = days
        .range(..=today)
        .rev()
        .find(|(_, d)| d.hrv.is_some() || d.resting_hr.is_some() || d.sleep_hours.is_some() || d.steps.is_some())?;
    let age = (today - *last).num_days();
    (age >= 2).then(|| {
        alert(
            Level::Note,
            "No fresh health data",
            format!("The newest reading is from {age} days ago, so alerts may be out of date."),
        )
    })
}
