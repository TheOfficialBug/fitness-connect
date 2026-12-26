use super::{Answer, Context, OnDate, Snapshot, Switchback, answer, principal};
use chrono::{Days, NaiveDate};
use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router};
use serde::{Deserialize, Serialize};
use switchback_domain::{
    DayRecord,
    alerts::{Alert, alerts},
    baseline::{Reading, Signal, reading},
    body_age::{BodyAge, body_age},
    load::fitness_series,
    readiness::{LoadRange, Readiness, readiness, suitable_load},
    sleep::regularity,
};

#[derive(Serialize)]
struct Day {
    date: NaiveDate,
    readiness: Readiness,
    /// Training load that suits the day
    suitable_load: LoadRange,
    /// Sleep timing over 30 days, 100 is identical every night
    sleep_regularity: Option<f64>,
    signals: Vec<Reading>,
    alerts: Vec<Alert>,
    record: Option<DayRecord>,
}

#[derive(Serialize)]
struct Trend {
    signal: Signal,
    unit: &'static str,
    latest: Option<Reading>,
    days: Vec<Point>,
}

#[derive(Serialize)]
struct Point {
    date: NaiveDate,
    value: f64,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct TrendRequest {
    signal: Signal,
    /// How many days back, 7 to 180. Default 42
    days: Option<u64>,
}

impl Snapshot {
    /// Fitness going into the day, before its own training counts.
    fn fitness_before(&self) -> f64 {
        let series = fitness_series(&self.sessions, &self.profile, self.date, 0);
        match series.as_slice() {
            [.., before, _] => before.fitness,
            [only] => only.fitness,
            [] => self.profile.starting_fitness,
        }
    }
}

#[tool_router(router = body_tools, vis = "pub(super)")]
impl Switchback {
    /// How the person is on one day: readiness (70 is their normal) and what moved it, the training load that suits
    /// them, every signal against their own usual, sleep regularity, and alerts. Start here for "how am I doing?".
    #[tool(annotations(title = "Get a day", read_only_hint = true, open_world_hint = false))]
    async fn get_day(&self, Parameters(q): Parameters<OnDate>, context: Context) -> Answer {
        answer(
            async {
                let s = self.snapshot(&principal(&context)?.user, q.date, 0).await?;
                let ready = readiness(&s.days, s.date);
                Ok(Day {
                    date: s.date,
                    suitable_load: suitable_load(ready.advice, s.fitness_before()),
                    readiness: ready,
                    sleep_regularity: regularity(&s.days, s.date - Days::new(29), s.date),
                    signals: Signal::ALL.into_iter().filter_map(|x| reading(&s.days, x, s.date)).collect(),
                    alerts: alerts(&s.days, &s.sessions, &s.profile, s.date),
                    record: s.days.get(&s.date).cloned(),
                })
            }
            .await,
        )
    }

    /// Daily values for one signal, with the latest reading against the person's usual. For charts and "is it changing?".
    #[tool(annotations(title = "Get a signal's trend", read_only_hint = true, open_world_hint = false))]
    async fn get_signal_trend(&self, Parameters(q): Parameters<TrendRequest>, context: Context) -> Answer {
        answer(
            async {
                let s = self.snapshot(&principal(&context)?.user, None, 0).await?;
                let from = s.date - Days::new(q.days.unwrap_or(42).clamp(7, 180) - 1);
                let days = s
                    .days
                    .range(from..)
                    .filter_map(|(date, d)| q.signal.of(d).map(|value| Point { date: *date, value }))
                    .collect();
                Ok(Trend { signal: q.signal, unit: q.signal.unit(), latest: reading(&s.days, q.signal, s.date), days })
            }
            .await,
        )
    }

    /// Body age: an open, motivational estimate from published studies, with the years each habit adds or removes and
    /// where the last 30 days are heading. It is not a medical measure and won't match other apps.
    #[tool(annotations(title = "Get body age", read_only_hint = true, open_world_hint = false))]
    async fn get_body_age(&self, context: Context) -> Answer {
        answer(
            async {
                let s = self.snapshot(&principal(&context)?.user, None, 0).await?;
                let result: BodyAge = body_age(&s.days, &s.sessions, &s.profile, s.date)
                    .map_err(|e| super::Failure::Caller(e.to_string()))?;
                Ok(result)
            }
            .await,
        )
    }
}
