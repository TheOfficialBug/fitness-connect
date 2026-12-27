use super::{Answer, Context, Failure, Switchback, answer, local_today, principal, sensible};
use chrono::{Days, NaiveDate};
use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router};
use serde::{Deserialize, Serialize};
use switchback_domain::{
    Sport,
    load::{FitnessPoint, advance, fitness_series, session_load},
    runs::{RunGuide, run_guide},
    workout::{self, Step, Summary},
};
use switchback_storage::StoredSession;

const MAX_LISTED: usize = 200;

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Period {
    /// First day, YYYY-MM-DD. Default 28 days ago
    from: Option<NaiveDate>,
    /// Last day, YYYY-MM-DD. Default 14 days ahead, so plans are included
    to: Option<NaiveDate>,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct LoadRequest {
    /// How many days back, 7 to 365. Default 42
    days: Option<u64>,
    /// How many days of planned training to project, 0 to 60. Default 14
    ahead: Option<u64>,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct WhatIf {
    /// Training load to try for today. An hour at threshold is 100
    load: f64,
}

#[derive(Debug, Deserialize, schemars::JsonSchema)]
pub(crate) struct Draft {
    sport: Sport,
    /// One step per line, % of threshold: "15min 50>75% warm up", "4x (8min 96-102%, 4min 55%)", "1km 105%", "20min z2"
    steps: String,
}

#[derive(Serialize)]
struct Listed {
    #[serde(flatten)]
    stored: StoredSession,
    training_load: f64,
}

#[derive(Serialize)]
struct Listing {
    sessions: Vec<Listed>,
    /// True when only the newest 200 are shown
    shortened: bool,
}

#[derive(Serialize)]
struct Training {
    today: NaiveDate,
    /// Fitness is a 42-day average of load, fatigue a 7-day one, freshness yesterday's gap
    days: Vec<FitnessPoint>,
    /// How far the next run can go before it is a risky step up. Null until there are three recent runs
    next_run: Option<RunGuide>,
}

#[derive(Serialize)]
struct Tomorrow {
    load_tried: f64,
    fitness: f64,
    fatigue: f64,
    freshness: f64,
}

#[derive(Serialize)]
struct Preview {
    #[serde(flatten)]
    summary: Summary,
    steps: Vec<Step>,
}

#[tool_router(router = training_tools, vis = "pub(super)")]
impl Switchback {
    /// Sessions done and planned in a date range, oldest first, each with its id and training load.
    #[tool(annotations(title = "List sessions", read_only_hint = true, open_world_hint = false))]
    async fn list_sessions(&self, Parameters(q): Parameters<Period>, context: Context) -> Answer {
        answer(
            async {
                let user = principal(&context)?.user;
                let profile = self.repo.profile(&user).await?;
                let today = local_today(&profile);
                let (from, to) = (q.from.unwrap_or(today - Days::new(28)), q.to.unwrap_or(today + Days::new(14)));
                sensible(from)?;
                sensible(to)?;
                if from > to {
                    return Err(Failure::Caller("from must be on or before to".into()));
                }
                let mut found = self.repo.sessions(&user, from, to).await?;
                let extra = found.len().saturating_sub(MAX_LISTED);
                let sessions = found
                    .drain(extra..)
                    .map(|stored| Listed { training_load: session_load(&stored.session, &profile).round(), stored })
                    .collect();
                Ok(Listing { sessions, shortened: extra > 0 })
            }
            .await,
        )
    }

    /// Daily load, fitness, fatigue and freshness, projected forward from planned sessions, and how far the next run
    /// can safely go.
    #[tool(annotations(title = "Get training load", read_only_hint = true, open_world_hint = false))]
    async fn get_training_load(&self, Parameters(q): Parameters<LoadRequest>, context: Context) -> Answer {
        answer(
            async {
                let ahead = q.ahead.unwrap_or(14).min(60);
                let s = self.snapshot(&principal(&context)?.user, None, ahead).await?;
                let from = s.today - Days::new(q.days.unwrap_or(42).clamp(7, 365) - 1);
                let days = fitness_series(&s.sessions, &s.profile, s.today, ahead)
                    .into_iter()
                    .filter(|p| p.date >= from)
                    .collect();
                // Runs already done today count towards the next one.
                Ok(Training { today: s.today, days, next_run: run_guide(&s.sessions, s.today + Days::new(1)) })
            }
            .await,
        )
    }

    /// What tomorrow morning would look like after a given load today. Saves nothing.
    #[tool(annotations(title = "Try a load", read_only_hint = true, open_world_hint = false))]
    async fn simulate_load(&self, Parameters(q): Parameters<WhatIf>, context: Context) -> Answer {
        answer(
            async {
                if !(0.0..=2000.0).contains(&q.load) {
                    return Err(Failure::Caller("load must be between 0 and 2000".into()));
                }
                let s = self.snapshot(&principal(&context)?.user, None, 0).await?;
                let before = fitness_series(&s.sessions, &s.profile, s.today, 0);
                let (fitness, fatigue) = match before.as_slice() {
                    [.., yesterday, _] => (yesterday.fitness, yesterday.fatigue),
                    _ => (s.profile.starting_fitness, s.profile.starting_fitness),
                };
                let (fitness, fatigue) = advance(fitness, fatigue, q.load);
                Ok(Tomorrow { load_tried: q.load, fitness, fatigue, freshness: fitness - fatigue })
            }
            .await,
        )
    }

    /// Checks workout shorthand and returns its length, intensity, load and steps. Use before saving a planned session.
    #[tool(annotations(title = "Preview a workout", read_only_hint = true, open_world_hint = false))]
    async fn preview_workout(&self, Parameters(q): Parameters<Draft>, context: Context) -> Answer {
        answer(
            async {
                if q.steps.len() > 4000 {
                    return Err(Failure::Caller("steps must be under 4000 characters".into()));
                }
                let profile = self.repo.profile(&principal(&context)?.user).await?;
                let steps = workout::parse(&q.steps)?;
                Ok(Preview { summary: workout::summarise(&steps, q.sport, &profile), steps })
            }
            .await,
        )
    }
}
