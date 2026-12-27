# Switchback methods and sources

The source of truth for every calculation. Change a formula and this file in the same pull request.

## How to read this

Every number Switchback shows comes from a formula on this page. Each formula carries a grade, so published evidence is never confused with our own choices.

| Grade | Meaning |
| --- | --- |
| Strong | Large pooled studies agree on the size of the effect |
| Moderate | Peer-reviewed support, with known limits |
| Convention | Widely used in training practice, with weaker proof of the exact constants |
| Ours | A judgement we made. It can be challenged and changed |

The results are estimates for motivation and training. They don’t diagnose anything, and the studies describe groups, not one person’s future.

The app (JavaScript) and the server (Rust) compute the shared formulas separately. An automatic test compares them on 24 made-up athletes and fails if they differ by more than one millionth.

## Data and units

Each day holds up to one value per signal. Values outside the accepted range are refused, so a sensor fault can’t skew a baseline.

| Signal | Unit | Accepted | Smallest spread that counts |
| --- | --- | --- | --- |
| HRV, overnight | ms | 1 to 400 | 3 |
| Resting heart rate | bpm | 20 to 220 | 1.5 |
| Sleep | hours | 0 to 24 | 0.4 |
| Blood oxygen, overnight average | % | 50 to 100 | 1 |
| Breathing rate, asleep | breaths a minute | 3 to 60 | 0.5 |
| VO₂ max | ml/kg/min | 5 to 100 | 0.8 |
| Stress | device score | 0 to 100 | 4 |
| Steps | a day | 0 to 200,000 | 1,200 |

The smallest spread is ours. It stops a very steady person being flagged for noise.

**Devices are never mixed.** Apple reports HRV as SDNN, while many wearables report RMSSD, and the two can’t be compared. Each day records its source, and a baseline uses only days from the same source. Changing device therefore starts a new 14-day learning period.

## Training load, fitness and freshness

One hour at your threshold equals a load of 100. *Grade: Convention.*

```math
\text{load} = \text{hours} \times I^{2} \times 100
```

This is the usual training stress score written more simply, first set out by Andrew Coggan. A [2025 review](https://arxiv.org/pdf/2503.14841) notes that it remains largely untested against measurements of the body, so compare it only with your own past.

*I* is intensity relative to your own threshold. The first available source wins:

1. A load you typed in
2. Planned steps, using the fourth-power average of their targets
3. Rides: weighted power ÷ threshold power
4. Runs and swims: threshold pace ÷ actual pace
5. Heart rate: (average − resting) ÷ (threshold − resting)
6. Effort from 1 to 10: 0.45 + 0.06 × effort (ours)

Intensity is capped at 1.6. Run pace isn’t adjusted for hills, so hilly runs read low.

Fitness and fatigue are running averages of daily load, following the fitness and fatigue model of [Banister and colleagues](https://arxiv.org/pdf/2503.14841).

```math
\begin{aligned}
F_t &= F_{t-1} + (\text{load}_t - F_{t-1})\,(1 - e^{-1/42}) \\
A_t &= A_{t-1} + (\text{load}_t - A_{t-1})\,(1 - e^{-1/7}) \\
\text{freshness}_t &= F_{t-1} - A_{t-1}
\end{aligned}
```

The 42 and 7 day constants are convention. Coggan chose them as [nominal values from the research](https://www.trainingpeaks.com/learn/articles/the-science-of-the-performance-manager/). Studies that fitted them to real athletes found [35 to 51 days for fitness and 8 to 13 for fatigue](https://arxiv.org/pdf/2503.14841), so 7 days sits just below that range and may show you as fresh a little early. Reviews find the original model [fits past data better than it predicts the future](https://pmc.ncbi.nlm.nih.gov/articles/pmid/16608765), so read these as trends in load and not as a measure of physical fitness.

**Load jumps.** The app flags a week more than 1.5 times your usual recent week. It makes no claim about injury, because the workload ratio often used for that [has been strongly criticised](https://opus.lib.uts.edu.au/citation/handle/10453/141898) and its authors advise against using it to prevent injury.

## Power, drift and race estimates

**Weighted power.** Smooth power over 30 seconds, average its fourth power, then take the fourth root. *Grade: Convention.* The 30 seconds allows for the body’s [delayed response to a change in power](https://arxiv.org/pdf/2503.14841). The fourth power makes hard efforts count for more, because strain rises faster than power.

**Critical power and W′.** Critical power is the highest effort you can hold without steadily fading. W′ is the fixed amount of work you can do above it. Both come from a straight line through your best 3 to 20 minute efforts of the last six weeks. *Grade: Moderate.*

```math
\text{work}(t) = CP \cdot t + W'
```

It needs at least three efforts, and reads low if none were all-out.

**W′ balance** drains above critical power and refills below it, using the updated [2015 form of Skiba’s model](https://arxiv.org/pdf/2108.04510). *Grade: Moderate.*

```math
W'_{t} = \begin{cases} W'_{t-1} - (P_t - CP) & P_t > CP \\ W'_{t-1} + (CP - P_t)\,\dfrac{W' - W'_{t-1}}{W'} & P_t \le CP \end{cases}
```

A 2025 study found that current recovery equations [failed to predict exhaustion](https://link.springer.com/10.1007/s00421-025-05912-0) in interval tests. Treat a low balance as “hard”, not as a precise limit.

**Heart rate drift** compares output per heartbeat in the first and second halves, after the warm-up. *Grade: Moderate.* Among more than 80,000 marathon runners, [less drift went with better performance](https://pmc.ncbi.nlm.nih.gov/articles/9388405). The 5% line used in the app is convention.

**Race estimates** use Riegel’s formula. *Grade: Moderate up to a half marathon.*

```math
T_2 = T_1 \left( \frac{D_2}{D_1} \right)^{1.06}
```

In recreational runners it was well calibrated up to a half marathon, but gave marathon times [at least 10 minutes too fast for half of them](https://link.springer.com/article/10.1186/s13102-016-0052-y). The app therefore shows a marathon as “this time or slower”.

## Baselines, readiness and alerts

You are only ever compared with yourself. Your normal is the median of the 42 days before, once there are 14 of them.

```math
\text{spread} = \max\left(1.4826 \times \text{MAD},\ \text{smallest spread}\right) \qquad z = \frac{\text{today} - \text{median}}{\text{spread}}
```

MAD is the median distance from the median, which one odd night barely moves. HRV is compared on a log scale, which is [standard practice in sports science](https://pmc.ncbi.nlm.nih.gov/articles/PMC3936188) because its high values spread further than its low ones.

**A new normal.** Baselines start again when the data source changes, because brands measure differently. They also start again on a day marked as a medicine change, because many medicines shift heart rate and HRV by themselves. Readiness then returns after 14 days. A reading is off your normal beyond 1.5 spreads. *Grade: Moderate for comparing with your own baseline, ours for the exact limits.*

**Readiness** starts at 70, your normal. *Grade: Ours, built on moderate evidence.*

```math
\text{readiness} = 70 + 13 \times \frac{\sum w_i z_i}{\sum w_i}
```

| Signal | Weight | Better when |
| --- | --- | --- |
| HRV | 40% | Higher |
| Resting heart rate | 30% | Lower |
| Sleep | 20% | Higher |
| Breathing rate | 10% | Lower |

Each *z* is limited to 3 either way, and two signals are needed. Below 45 means ease off, 45 to 61 steady, 62 and above push. A [meta-analysis of HRV-guided training](https://pubmed.ncbi.nlm.nih.gov/34489178/) supports adjusting sessions to the body’s signals. No study has tested these exact weights.

**Alerts**

| Alert | Rule | Support |
| --- | --- | --- |
| Several signals moved together | Two or more of HRV, resting heart rate, breathing and oxygen worse by over 1.5 spreads | Illness shifts these from personal baselines ([Mishra 2020](https://www.nature.com/articles/s41551-020-00640-6), [TemPredict 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8891385)) |
| HRV low for days | Four of the last five nights more than one spread low | Several nights are steadier than one |
| Low overnight oxygen | Two nights in seven averaging under 90% | Ours, and cautious. Wrist sensors aren’t medical devices |
| Resting heart rate over 100 | Newest reading | Ours. Points to a clinician |
| Short on sleep | Seven-day average under 6 hours | Sleep evidence below |
| VO₂ max slipped | Down more than 2 over about a month | Ours |
| A big step up in one run | Over 10% longer than the longest run of the 30 days before, with at least three to compare | [5,205 runners](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110/), 1.5 to 2.3 times the rate of overuse injury |
| Training jumped this week | Seven days over 1.5 times the recent weekly average | A sign of tiredness only. In the same runners, weekly jumps did not go with more injuries |
| Learning your new normal | A medicine change in the last six weeks, and fewer than 14 days since | See above |

In the TemPredict study the detector was 82% sensitive but only 63% specific in the 73 people it was built on, so false alarms are normal. It also used skin temperature, which our alerts don’t. An alert says what changed and lists common causes. It never names an illness. If drinks were logged the evening before, it says so, because [alcohol raises sleeping heart rate and lowers HRV](https://pmc.ncbi.nlm.nih.gov/articles/PMC5878366) with each drink.

## Sleep screen

One night is drawn as stages above and heart rate variability (HRV) below, on one clock. Nights side by side show hours by stage above and that night's HRV below. The two measures keep separate scales.

**Where the detail comes from.** Garmin's Personal API gives HRV readings through the night, which the helper reads for the last 30 nights. It gives stage totals but no stage timeline. The timeline comes from the sleep file (`sleep_level` messages in FIT) that you add yourself. The reader is tested on a file written with Garmin's FIT library, not yet on a file from a real watch.

| Number | How it is worked out |
|---|---|
| Your usual | The middle value of the 28 nights before, needing at least 7 |
| Under 7 hours | Nights below 7 hours in the last 7 days. 7 is the adult recommendation of the [American Academy of Sleep Medicine and Sleep Research Society](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) |
| HRV by stage | Mean of the readings that fall inside each stage that night |
| Longer or shorter nights, later or earlier bedtimes, more or less time awake | The last 90 nights from one device, split at the middle value, with at least 10 on each side |
| "Clear" | A permutation test (4,000 shuffles) gives p below 0.05 / 3, and the gap is at least 1 ms. These limits are ours |

**Limits.** Watches partly use heart rhythm to estimate stages, so a link between HRV and stages is partly built in. Stage estimates are rough (see "How far to trust each reading"). Comparisons show what went together, not what caused what. Deep and REM hours are left out of the comparisons for the first reason.

## Sleep regularity

Regularity is the chance of being in the same state, asleep or awake, at the same clock time on two days in a row. *Grade: Strong for the idea, moderate for our version.*

```math
SRI = 200 \left( \frac{\text{matching 5-minute slots}}{\text{all slots compared}} - 0.5 \right)
```

Identical days score 100 and random ones score 0. It needs six pairs of nights.

The published index uses wrist movement and sees waking in the night. Ours has only bedtime and wake time, so **it reads a little higher than the research version**, which makes body age slightly kinder on this input.

## Body age

Body age turns each habit’s published link with death risk into years, then adds them to your real age. *Grade: Moderate inputs, combined in our own way.*

Adult death risk doubles [about every eight years](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4180452/), so a hazard ratio (HR) converts directly:

```math
\text{body age} = \text{age} + \sum_i 8 \log_2(HR_i) \times k_i
```

| Input | Compared with | Risk used | k | Source |
| --- | --- | --- | --- | --- |
| VO₂ max | Middle of your age and sex | HR 0.89 per 3.5 ml/kg/min, up to 5 steps | 1 | [Lang 2024](https://pubmed.ncbi.nlm.nih.gov/38599681/), [Kaminsky 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4919021) |
| Resting heart rate | 60 bpm | 1.09 per 10 bpm, from 45 to 100 | 0.6 | [Zhang 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196) |
| Sleep hours | 7 to 8 hours | 1.06 per hour under 7, 1.13 per hour over 8 | 0.8 | [Yin 2017](https://pubmed.ncbi.nlm.nih.gov/28889101/) |
| Sleep regularity | 80.9 | 1, 0.80, 0.75, 0.72, 0.70 by fifth of the population | 0.8 | [Windred 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501) |
| Daily steps | 7,000 | 1 at 2,000, 0.64 at 4,000, 0.53 at 7,000, 0.52 at 10,000 and above | 0.5 | [Lancet Public Health 2025](https://pubmed.ncbi.nlm.nih.gov/40713949/) |
| Active minutes a week | 225, hard minutes count double | 1 at 0, 0.80 at 75, 0.69 at 225, 0.63 at 375, 0.61 at 600 | 0.6 | [Arem 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4451435) |
| Strength a week | 40 minutes | 17% lower risk at 40 minutes, none beyond | 0.6 | [Momma 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691) |

Values between points follow a straight line. The total is limited to 15 years either way.

**What is our judgement**

- **k.** Fitness, steps, heart rate and activity overlap. Counting each in full would count the same benefit several times, so we scale them down. No study gives these values.
- **Sleep from 7 to 8 hours is neutral.** The source finds the lowest risk near 7.
- **Almost nothing extra above 7,000 steps.** The source finds 7,000 and 10,000 nearly identical for this outcome.
- **Resting heart rate below 45 counts as 45.** That is the lowest value the source studied.
- **Quintile middles.** The regularity study reports groups, and we place each result at the middle of its group.

**Worked example, age 40**

| Input | Value | Years |
| --- | --- | --- |
| VO₂ max | 3.5 above the middle | −1.3 |
| Resting heart rate | 50 bpm | −0.6 |
| Sleep | 6 hours | +0.5 |
| Regularity | 75.1 | +0.6 |
| Steps | 4,000 | +1.1 |
| Active minutes | 75 | +1.0 |
| Strength | None | +1.3 |
| **Body age** |  | **42.6** |

**Limits**

- It needs 21 days of resting heart rate and four inputs, and is for adults only.
- It averages 180 days. The heading compares your last 30 days with that average.
- The strength evidence is rated very low certainty by its own authors.
- The regularity study followed mostly older, white UK adults.
- A watch estimates VO₂ max, and that estimate is the largest single input.
- A watch’s VO₂ max is often about 4 off for one person. That alone moves body age by about 1.5 years either way, and the app says so.
- Nobody has tested this combined score against real outcomes. [CosinorAge](https://pmc.ncbi.nlm.nih.gov/articles/PMC11150246), an openly published measure, has been: each extra year went with 8 to 12% higher death risk. It needs minute-by-minute movement, which we don’t collect yet.
- It isn’t WHOOP Age or Garmin fitness age, and it won’t match them.

## Fitness runway

Where your VO₂ max is heading, and which everyday things it keeps comfortable. Web app only. It is an average path, **not a prediction about one person**.

**Decline.** The change per decade is taken from the lifestyle-adjusted model in [Jackson 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC3379873) (20,318 adults, repeated treadmill tests, 1 MET = 3.5 ml/kg/min):

| Decade | Women, METs | Men, METs |
| --- | --- | --- |
| 40s | −0.29 | −0.30 |
| 50s | −0.59 | −0.73 |
| 60s | −0.89 | −1.16 |
| 70s | −1.18 | −1.59 |

Rates are placed at each decade's middle and joined by straight lines. **Ours:** under 45 uses the 40s rate, and the 80s add the same step again.

**Tasks.** Costs in METs come from the [2024 Compendium of Physical Activities](https://pacompendium.com) (codes 05054, 17032, 05056, 17080, 01016, 17012). They are averages for adults aged 19 to 59, so real costs in older people differ.

**Comfortable or hard going.** A task is *comfortable* if it needs at most 63% of your VO₂ reserve (the top of moderate) and *hard going* up to 90% (the top of vigorous), using the [ACSM classification](https://pmc.ncbi.nlm.nih.gov/articles/PMC6481524/table/CD012700-tbl-0003):

```math
\text{VO}_2\text{max needed} = 3.5 + \frac{3.5 \times \text{MET} - 3.5}{\text{share}}
```

**Independence line.** 18 ml/kg/min for men, 15 for women, 16.5 if not said ([Shephard 2009](https://bjsm.bmj.com/content/bjsports/43/5/342.full.pdf), a review).

**Stopping training.** Takes away up to the gap between the most and least active groups in Jackson (1.48 METs men, 1.22 women), scaled by your active minutes out of 300 a week, over one year. **Ours:** that scaling.

**Training more.** You choose 1 to 6 ml/kg/min, reached within six months. Studies of adults aged 18 to 45 found about 5 ([Milanović 2015](https://link.springer.com/article/10.1007/s40279-015-0365-0)); older people may gain less.

**Uncertainty.** The shaded band is ±4 ml/kg/min, the typical miss of a watch estimate. Real paths differ with illness, weight, muscle and genes.

## Patterns and planning

**Patterns** compare one reading, such as HRV, with one habit, such as the load the day before. Up to 120 days are split at the middle value of the habit, and the two averages are compared. *Grade: Ours.*

- Each half needs at least 12 days, and only days from the same data source are used.
- A pattern is called clear when the gap is at least 2.5 times its standard error.
- Up to 19 pairs are checked, so chance alone will sometimes look like a pattern.
- It shows what goes together. It can’t show what causes what.

**Next two weeks** uses the same fitness and fatigue formulas as the rest of the app. Changing a day’s load makes the workout longer or shorter and keeps its intensity. *Grade: Ours.*

**How you feel** is stored and used in patterns. It doesn’t change the readiness score.

## Cycle log

Optional, off by default, and in the web app only. The Rust server and its MCP tools don’t calculate any of this. **Don’t use it for contraception or to plan a pregnancy.** It counts days between logged periods and doesn’t estimate ovulation or fertile days.

**Period starts.** A light, medium or heavy day starts a period if it comes more than 3 days after the last period day and at least 15 days after the last start. Spotting never starts one. *Grade: Ours.*

**Cycle day and length.**

```math
\text{cycle day} = \text{today} - \text{last start} + 1 \qquad \text{length}_i = \text{start}_{i+1} - \text{start}_i
```

**Next period** needs three full cycles, and uses up to the last six. It is always a range. *Grade: Ours.*

```math
\left[\ \text{start} + \min(\text{shortest},\ \text{median} - 2),\quad \text{start} + \max(\text{longest},\ \text{median} + 2)\ \right]
```

There is no estimate with hormonal contraception, pregnancy, breastfeeding or around menopause. A gap of 90 days or more starts the history again. Counting days is a rough method: in [one study by Oura’s own staff](https://jmir.org/2025/1/e60667), calendar counting placed ovulation 3.4 days off on average, and 6.6 in irregular cycles.

**Same point in the cycle.** After ovulation, resting heart rate usually rises and HRV falls. Across 11,590 women the resting heart rate swing was [about 2.7 bpm in natural cycles and 0.3 on the pill](https://pmc.ncbi.nlm.nih.gov/articles/PMC11666598/). A [meta-analysis of 37 studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC6912442/) found the same direction for HRV. *Grade: Strong for the direction, ours for the limits.* So a reading is also compared with the same cycle day, give or take two, in earlier cycles:

```math
z_{\text{phase}} = \frac{\text{today} - \text{median}_{\text{same days}}}{\max(1.4826 \times \text{MAD},\ \text{smallest spread})}
```

This needs two earlier cycles with at least two values each, from the same device and since the last medicine change. If HRV, resting heart rate or breathing is no more than 1.5 spreads worse than usual for that point, it doesn’t count towards the illness-style alerts. Oxygen always counts, and so does everything on a day marked ill. A real illness that looks like a usual late-cycle reading can be missed. Readiness isn’t adjusted. The calculation accepts temperature too, but the app doesn’t collect it yet.

**Long gap.** After 90 days without a logged period day, the app suggests talking to a clinician. Under-fuelling for training (REDs) is one possible reason, and missed periods are one of its signs in the [IOC consensus](https://pubmed.ncbi.nlm.nih.gov/37752011/). The note is off for the statuses above. It is a prompt, not a screening test.

**Training.** Cycle phase never changes the plan. A [meta-analysis of 78 studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/) found a trivial average effect on performance and advised against general rules, and an [umbrella review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10076834/) called it premature to claim effects on strength.

The figures here come from the project’s own research file, `research/women-health.md`, and weren’t checked again against the articles.

## How far to trust each reading

The app shows this beside every signal, because most apps show estimates as if they were exact.

| Reading | Label | Why |
| --- | --- | --- |
| Resting heart rate, time asleep | Reliable | [Close to an ECG](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097) and [to a sleep lab](https://pubmed.ncbi.nlm.nih.gov/36016077/). Sleep stages match only about 50 to 61% of the time |
| HRV, breathing rate | Fairly reliable | Good for trends. Average HRV error ran from about 6 to 16% by brand |
| VO₂ max | Fairly reliable | [Often 3 to 5 points off](https://link.springer.com/10.1007/s40279-021-01639-y) for one person |
| Steps | Fairly reliable | Good for trends, less so for one day |
| Blood oxygen | Rough guide | Varies widely between devices |
| Stress and Body Battery | Rough guide | [Barely matched how stressed 781 students felt](https://doi.org/10.1037/abn0001013), and the formulas aren’t published |

## Trainer view

A one-page summary for a coach, built by `web/trainer.js` from the same numbers as the rest of the app. It stays on the athlete’s device: they open it, print it or download it as a page with no scripts and no links out. Grade: Ours.

When there is data for them, the page also shows the main lifts (the estimates from the strength section) and up to three finished habit trials with their verdicts.

The top line is picked by fixed rules, and the page lists the ones that fired:

| Top line | When |
| --- | --- |
| Check in first | Marked ill or injured in the last 3 days, a serious alert, several signals moved together, or too little data (fewer than 3 sessions in 28 days and no health baseline) |
| Ease off this week | Any of: HRV below usual on 4 of the last 5 nights, resting heart rate 7-day mean above the normal band, under 6 h sleep a night over a week, freshness below −30, readiness averaging under 50, the last week or the next week’s plan 50% above a usual recent week, a planned run over the long-run guard, or another warning alert |
| Good to train as planned | None of the above |

The normal band is the baseline band from [Baselines, readiness and alerts](#baselines-readiness-and-alerts). “A usual recent week” is the load of days 8 to 35 divided by four, and needs 6 sessions. The questions for the coach come from the same checks, and ask; they never name a condition.

Limits: the cut-offs are judgements, not validated thresholds. The 50% jump uses the contested acute-to-chronic idea only as a flag. Missing data can hide a problem, so the page shows its date range and sources, and every figure carries its trust label.

## Strength and balance tests

| Test | How it’s read | Source |
| --- | --- | --- |
| One-leg stand, 10 seconds | Reached or not | [1,702 people aged 51 to 75](https://bjsm.bmj.com/content/early/2022/05/15/bjsports-2021-105360) |
| Chair stands in 30 seconds | Below-average scores by age and sex, from 60 | [CDC STEADI](https://www.nj.gov/humanservices/doas/forms/STEADI-Assessment-30Sec-508.pdf) |
| Grip strength | Under 27 kg for men or 16 kg for women counts as low | [European consensus](https://pubmed.ncbi.nlm.nih.gov/30312372/) |

These are shown on their own and don’t change body age.

## Strength over the years

Log sets (exercise, kg, reps) on a strength session and the Fitness tab trends them. Code: `web/strength.js`, tests: `web/tests/strength.test.js`.

- **Estimated one-rep max (1RM).** Epley: 1RM = kg × (1 + reps / 30). A single rep counts as its own weight. Sets of more than 10 reps are kept but not used, because rep-based estimates get less accurate past about 10 reps ([Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)). The Epley form is as given in [Macarilla 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9465738).
- **Weekly best.** The highest estimate per exercise in each Monday-to-Sunday week.
- **Yearly change.** A Theil–Sen line (the median of all pairwise slopes) through the log of the weekly bests, turned into percent a year: exp(slope × 365.25) − 1. It needs at least 6 weeks spread over at least 90 days. The median keeps a few odd weeks from swinging it.
- **Relative to your best.** The best estimate of the last 8 weeks as a share of the best ever.
- **Age context.** Near age 75, people lose about 3–4% of strength a year (men) and 2.5–3% (women), two to five times faster than muscle mass ([Mitchell 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3429036/)). Leg power fell about 3.5% a year against 1–2% for strength in 65 to 89 year olds ([Skelton 1994](https://pubmed.ncbi.nlm.nih.gov/7825481/)), and power predicts daily function better than strength ([Reid and Fielding 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3245773/)). Training raises strength at any age ([Peterson 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2892859/)). Below 70 the app uses words, not a number, because these sources give no rate for younger ages.
- **Power: not estimated.** Sit-to-stand power formulas need body mass, leg length and chair height. The profile holds none of them, and no such formula is in the research notes, so the 30-second chair stand is shown as a count only.

## Devices

Switchback connects to one device hub, and the hub connects to the brands. The hub is [Open Wearables](https://github.com/the-momentum/open-wearables), an MIT-licensed project you run yourself.

| Route | Brands | What it needs |
| --- | --- | --- |
| Sign in by link | Garmin, WHOOP, Oura, Polar, Suunto, Withings, Ultrahuman, Fitbit through Google Health | Whoever runs the server registers an app with each brand |
| Phone app | Apple Health, Samsung Health, Health Connect | The hub’s phone app |
| Files | Any watch that exports FIT, TCX or GPX | Nothing. Read inside the web app |
| By hand or by assistant | Anything | Nothing. Values are typed or sent through the MCP tools |

- **Garmin** needs business approval before other people can connect. A [personal key](https://developer.garmin.com/gc-developer-program/overview) covers only its owner.
- **Google Health**, which [replaced the Fitbit API](https://developers.google.com/health/about), requires a privacy and security review.
- **Strava is left out on purpose.** It [bars its API data from AI models and similar apps](https://communityhub.strava.com/developers-api-7/api-agreement-update-how-data-appears-on-3rd-party-apps-7636). Since June 2026 it also [no longer supports go-between platforms](https://www.techrepublic.com/de/article/news-strava-api-scraping-crackdown/), which a device hub may count as. Whether a single AI question is allowed has no public answer. Strava offers its own MCP server for personal use.

The hub receives no name or email from Switchback, only a random account number. When two brands report the same workout, the first is kept if they overlap by more than half.

## Personal experiments

"Try it on yourself", on the Body screen, runs a small randomised trial on one person (an n-of-1 trial). Code: `web/experiments.js` (calculations, tested in `web/tests/experiments.test.js`) and `web/experiments-ui.js` (screens).

**Design.** You pick one habit and one outcome: HRV, resting heart rate, sleep hours, bedtime drift (minutes from your typical bedtime during the trial), readiness or how you feel. A trial runs 14 to 28 days. Days are dealt into "do it" and "normal" in blocks of 2 or 4, each block half and half, shuffled by a seeded random number generator (mulberry32), so the same seed always gives the same schedule. This follows the usual n-of-1 pattern of randomising the order within a pair or block ([CENT 2015](https://www.bmj.com/content/350/bmj.h1793), box 1 and item 8a). Habits whose effect may linger to the next day (alcohol) get a washout: each period is two days of the same kind, and the first day after a switch is followed but not counted. Such a trial runs at least 21 days, and the schedule is redrawn until each kind of day keeps at least 7 counted days. The habit happens in the day or evening, so the outcome is read from the next morning's record.

**What is left out.** Days marked ill, injured, holiday or travel, and days a medicine changed, on either the habit day or the next morning. Readings from a different device than the first one in the trial are also dropped, because a new device shifts readings by itself (see *Baselines*).

**Test.** The effect is the difference in means between the two kinds of day, on a log scale for HRV (shown as a percent change, with geometric means), as elsewhere in Switchback. The p-value comes from a two-sided randomisation test: labels are re-dealt inside each block, keeping each block's number of "do it" days, as the schedule itself was drawn. In a washout trial whole two-day periods are re-dealt, not single days. If there are 20,000 or fewer possible schedules every one is checked (exact); otherwise 5,000 seeded shuffles give p = (hits + 1) / 5,001. Analysis is by the assigned schedule, not by what you did, so the randomisation stays intact. Adherence (days you followed the plan, of days you answered) is shown next to the result.

**Verdict.**

| Verdict | Rule |
| --- | --- |
| Too early to tell | Fewer than 6 counted mornings on either side, trial still running |
| Clear change | At least 6 per side, p < 0.05 and adherence at least 80% (or not recorded) |
| Maybe, run it longer | p < 0.2, or p < 0.05 with adherence under 80% |
| Not enough mornings | The trial ended with fewer than 6 per side |
| No clear change | At least 6 per side and p ≥ 0.2 at the end |

Results stay hidden until the trial ends, because looking every day and stopping when it looks good inflates false alarms.

**Limits.** These thresholds are Switchback's own choices, not published standards. One person's mornings are not independent of each other ([CENT 2015](https://www.bmj.com/content/350/bmj.h1793), item 12c): a cold, a hard training block or a stressful week can still fall mostly on one kind of day, and with 6 to 14 days per side only fairly large effects show up. CENT advises against reporting a p-value alone; Switchback shows the difference, both means and every day's dot, but no confidence interval yet. Nobody is blinded, so expectation can move "how you feel" and bedtime. At p < 0.05, about 1 in 20 trials of a habit that does nothing will still look clear. The "what studies found" line on each card quotes `research/what-helps-interventions.md` (§1.6, §3.1, §4, §4.7, §5.2, §5.3, §5.4) with the evidence grade given there; for screens in bed and walks after dinner, no study in those files measured the outcome Switchback offers, and the card says so.

## References

“Read” means the figures were checked on the article’s own page. “Abstract” means they were checked against its abstract or a search extract.

| Source | Used for | Checked |
| --- | --- | --- |
| [Kaminsky 2015, Mayo Clinic Proceedings](https://pmc.ncbi.nlm.nih.gov/articles/PMC4919021) | VO₂ max by age and sex | Read |
| [Windred 2024, SLEEP](https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501) | Sleep regularity | Read |
| [Momma 2022, British Journal of Sports Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691) | Strength | Read |
| [Lang 2024, British Journal of Sports Medicine](https://pubmed.ncbi.nlm.nih.gov/38599681/) | VO₂ max and risk | Abstract |
| [Zhang 2016, CMAJ](https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196) | Resting heart rate | Read |
| [Yin 2017, Journal of the American Heart Association](https://pubmed.ncbi.nlm.nih.gov/28889101/) | Sleep hours | Abstract |
| [Lancet Public Health 2025](https://pubmed.ncbi.nlm.nih.gov/40713949/) | Steps | Abstract. A correction from August 2025 is still to be read |
| [Arem 2015, JAMA Internal Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC4451435) | Active minutes | Read |
| [Gompertz law applied to life expectancy](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4180452/) | Eight-year doubling | Abstract |
| [Mishra 2020, Nature Biomedical Engineering](https://www.nature.com/articles/s41551-020-00640-6) | Alerts | Abstract |
| [TemPredict 2022, Scientific Reports](https://pmc.ncbi.nlm.nih.gov/articles/PMC8891385) | Alerts | Read |
| [HRV-guided training meta-analysis](https://pubmed.ncbi.nlm.nih.gov/34489178/) | Readiness | Abstract |
| [Impellizzeri 2020](https://opus.lib.uts.edu.au/citation/handle/10453/141898) | Workload ratio limits | Abstract |
| [Vickers and Vertosick 2016](https://link.springer.com/article/10.1186/s13102-016-0052-y) | Race estimate limits | Abstract |
| [Smyth 2022, Sports Medicine](https://pmc.ncbi.nlm.nih.gov/articles/9388405) | Heart rate drift | Abstract |
| [Skiba 2012](https://pubmed.ncbi.nlm.nih.gov/22382171/) and its [2015 update](https://arxiv.org/pdf/2108.04510) | W′ balance | Abstract |
| [Kontro 2025](https://arxiv.org/pdf/2503.14841) | Load formula, 30-second smoothing, measured time constants | Read |
| [Coggan, The Science of the Performance Manager](https://www.trainingpeaks.com/learn/articles/the-science-of-the-performance-manager/) | 42 and 7 day constants | Read |
| [Frandsen 2025, British Journal of Sports Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110/) | Long-run steps, weekly jumps | Read |
| [Araújo 2022, British Journal of Sports Medicine](https://bjsm.bmj.com/content/early/2022/05/15/bjsports-2021-105360) | One-leg stand | Abstract |
| [Pietilä 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5878366), [Dial 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097), [Miller 2022](https://pubmed.ncbi.nlm.nih.gov/36016077/), [Siepe 2025](https://doi.org/10.1037/abn0001013), [Buchheit 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3936188), [European grip consensus](https://pubmed.ncbi.nlm.nih.gov/30312372/), CDC STEADI | Alcohol, device accuracy, stress scores, log HRV, home tests | From the project’s own research file, which records its fact-checks |
| [Mayhew 2008, Journal of Strength and Conditioning Research](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf) | 10-rep limit for 1RM estimates | Read |
| [Macarilla 2022, Journal of Human Kinetics](https://pmc.ncbi.nlm.nih.gov/articles/PMC9465738) | Epley formula | Read |
| [Mitchell 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3429036/), [Skelton 1994](https://pubmed.ncbi.nlm.nih.gov/7825481/), [Reid and Fielding 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3245773/), [Peterson 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2892859/) | Strength and power with age | From research/aging-science-healthspan.md §2.3 to 2.4, not re-read |

| [Shamseer 2015, CENT explanation and elaboration, BMJ](https://www.bmj.com/content/350/bmj.h1793) | Personal experiments: block randomisation, washout, reporting | Read |
| [CosinorAge 2024, npj Digital Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC11150246) | Limits of body age | Read |
