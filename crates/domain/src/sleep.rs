use crate::model::{DayRecord, History};
use chrono::{Days, NaiveDate};

/// Bed and wake as minutes from midnight at the start of `date`.
fn night(day: &DayRecord, date: NaiveDate) -> Option<(i64, i64)> {
    let midnight = date.and_hms_opt(0, 0, 0)?;
    let minutes = |t: chrono::NaiveDateTime| (t - midnight).num_seconds().div_euclid(60);
    let (bed, wake) = (minutes(day.bedtime?), minutes(day.wake_time?));
    (wake > bed && wake - bed < 1200).then_some((bed, wake))
}

/// How alike sleep timing is from one day to the next. 100 is identical, 0 is random.
/// Uses bed and wake times only, so it reads a little higher than versions that see waking in the night.
pub fn regularity(days: &History, from: NaiveDate, to: NaiveDate) -> Option<f64> {
    const SLOTS: u32 = 288;
    let (mut same, mut pairs) = (0_u32, 0_u32);
    for date in from.iter_days().take_while(|d| *d < to) {
        let next = date + Days::new(1);
        let (Some(a), Some(b)) =
            (days.get(&date).and_then(|d| night(d, date)), days.get(&next).and_then(|d| night(d, next)))
        else {
            continue;
        };
        let asleep = |n: (i64, i64), t: i64| t >= n.0 && t < n.1;
        same += (0..i64::from(SLOTS)).map(|i| i * 5 - 360).filter(|t| asleep(a, *t) == asleep(b, *t)).count() as u32;
        pairs += 1;
    }
    (pairs >= 6).then(|| 200.0 * (f64::from(same) / f64::from(pairs * SLOTS) - 0.5))
}
