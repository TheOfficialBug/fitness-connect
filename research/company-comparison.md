# Wearable company comparison — one table

*Checked: December 2026.* Merged from the "Gaps" tables in `health-aging-metrics.md` (§16a), `medicines-supplements.md` (§6a), `tests-biomarkers.md` (§8.1) and `what-helps-interventions.md` (§8a). Similar rows were merged. Each cell comes from official company pages or 2025–26 reviews (sources below and in each file).

**Key:** **Yes** = offered · **Partial** = limited, model-only, region-only or paid · **No** = not offered · **None found** = searched official docs/reviews and found nothing (not proven absent) · **?** = not verified.
Google = Fitbit / Pixel Watch / Google Health app (the Fitbit app was renamed Google Health in May 2026). Features change often and many are tied to specific models, regions or subscriptions, so check in the app before relying on a cell.

## Consolidated table

| Feature | WHOOP | Garmin | Apple | Oura | Samsung | Google | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| **1. Data accuracy & transparency** | | | | | | | | |
| Shows error/uncertainty ranges on estimates | Partial (BP as ranges) | ? | None found (Readiness has no range) | ? | ? | ? | ? | ? |
| Publishes how composite scores are weighted | Partial (inputs only; Healthspan method paper) | Partial (Firstbeat docs; no weights) | Partial (inputs only) | Partial (inputs only) | Partial (inputs only) | Partial (inputs only) | Partial (HR weighs most, breathing least) | Partial (inputs only) |
| HRV metric type | RMSSD | RMSSD | **SDNN** (not comparable) | RMSSD | ? | RMSSD | RMSSD | ? |
| Asian BMI cut-offs (≥23 / ≥27.5) | ? | ? | ? | ? | ? | ? | ? | ? |
| **2. Recovery & baselines** | | | | | | | | |
| Daily readiness/recovery score | Yes (Recovery) | Yes (Training Readiness, Body Battery) | Partial (Readiness 0–10, Series 12/Ultra 4 only, Sept 2026) | Yes | Yes (Energy Score) | Yes | Yes (Nightly Recharge) | Yes (HybridCharge, May 2026) |
| HRV judged against personal baseline | Yes | Yes (HRV Status) | Partial (Vitals; Recovery HRV on S12/Ultra 4) | Yes | Yes (Vitals, June 2026) | Yes | Yes (28-day) | Yes |
| Illness-style alerts (temp/RHR/breathing outliers) | Partial (Health Monitor) | Partial (Health Status, still labelled beta) | Partial (Vitals) | **Yes** (Symptom Radar) | Partial (Vitals) | Partial (skin-temp) | ? | ? |
| Behaviour-impact analysis (alcohol, caffeine, late meals) | **Yes** (Journal) | Partial (Lifestyle Logging; now on watch) | No | Partial (tags) | ? | ? | ? | Partial (LifeLoad) |
| Multi-day (2–3 day) alcohol/illness carry-over | ? | ? | No | ? | ? | ? | ? | ? |
| Heat/altitude adjustment of fitness metrics | ? | **Yes** (acclimation) | ? | ? | ? | ? | ? | ? |
| **3. Training load & fitness** | | | | | | | | |
| VO2max estimate / guided fitness test | Yes | **Yes** (+ lactate-threshold test) | Yes | Yes (auto VO2max in Labs, Oct 2026) | Yes | Yes | Yes (Fitness Test) | Yes |
| Strength training counted in load (not just HR) | **Yes** (muscular load) | Partial (HR/EPOC-based; scores lifting low) | Partial (effort rating) | Partial (HR-based) | ? | Partial (HR-based) | Partial (RPE load) | Partial (RPE × HR) |
| Weekly activity target matching WHO 150/75 (vigorous counts double) | ? | **Yes** (Intensity Minutes) | Partial (30 min/day ring) | ? | ? | **Yes** (Active Zone Minutes) | ? | ? |
| Short- vs long-term load ratio (ACWR-style) | ? | Yes (Load Ratio) | Yes (7 vs 28 days) | Partial (Cardio Effort) | Partial (Daily Cardio Load) | Yes | Yes (7 vs 28 days) | ? |
| Single-run spike warning (>10% over longest run in 30 days) | None found | None found | None found | ? | ? | ? | ? | ? |
| Guided function tests (strength, balance, chair stand) | ? | None found | **Yes** (Movement assessments, Dec 2026) | ? | ? | ? | ? | ? |
| Fitness/biological-age score | **Yes** (WHOOP Age) | Yes (Fitness Age) | **Yes** (Health Age, Dec 2026) | Partial (Cardiovascular Age) | None found | ? | ? | ? |
| "Exercise snack" (VILPA) bout count | None found | None found | None found | None found | None found | None found | None found | None found |
| **4. Sleep** | | | | | | | | |
| Sleep regularity/consistency metric | Yes | **Yes** (newer models only) | Partial (bedtime in Sleep Score) | Yes | Yes (Sleep Balance) | Partial (Premium) | Partial (SleepWise) | ? |
| Structured insomnia (CBT-I) programme | ? | None found | None found | Partial (partner beta, 2024) | Partial (sleep coaching) | Partial (AI coach tips) | ? | ? |
| Daylight/light-exposure metric | ? | Partial (solar models only) | **Yes** (Time in Daylight) | **Yes** (Ring 4+, Dec 2026) | ? | ? | ? | ? |
| **5. Women's health** | | | | | | | | |
| Readiness adjusted for menstrual cycle | Partial (insights only) | **No** | None found | **Yes** (Feb 2025) | None found | None found | None found | ? |
| Handles hormonal contraception in cycle features | Partial (predictions off) | ? | Partial (ovulation estimates off) | **Yes** (20+ methods, May 2026) | None found | Partial (warning only) | ? | ? |
| **6. Medications & labs** | | | | | | | | |
| Dedicated medication log with reminders | No | **No** | **Yes** | No | **Yes** | No | ? | ? |
| Medication/supplement tags with impact analysis | **Yes** | Partial | No | **Yes** | ? | ? | ? | ? |
| Drug-interaction warnings | No | No | Partial (US) | No | **Yes** | No | No | ? |
| Adjusts estimates for heart-rate-lowering drugs (beta-blockers) | ? | ? | Partial (VO2max only) | ? | ? | ? | ? | ? |
| Manual max-HR / HR-zone override | Yes | **Yes** (most flexible) | Partial | Partial (max HR) | ? | ? | Partial | ? |
| "New baseline" window after starting a medicine | No | No | No | No | No | No | No | No |
| Warns fever reducers can mask illness alerts | No | No | No | No | No | No | No | No |
| Order blood tests in the app | **Yes** (US) | No | **Yes** (US, Dec 2026) | **Yes** (US) | None found | None found | None found | None found |
| Import outside lab results | **Yes** | No | **Yes** (US/UK/CA) | ? | Partial (US records) | **Yes** (US records) | ? | ? |
| Lab results feed insights/coaching | **Yes** | No | Partial (Health Age) | **Yes** | ? | Yes (preview) | ? | ? |
| Clinician reviews results | **Yes** | No | None found | **Yes** | ? | ? | ? | ? |
| Age/sex screening reminders (colonoscopy, mammogram, etc.) | No | None found | None found | None found | No | None found | ? | ? |
| Training-aware lab timing (hard exercise raises CK, creatinine, etc.) | None found | No (no labs) | ? | ? | ? | ? | ? | ? |
| Guideline risk scores from labs + BP (PREVENT/SCORE2) | ? | No (no labs) | ? | ? | ? | ? | ? | ? |
| Lab-test confounder notes (creatine, biotin) | No | No | No | No | No | No | No | No |
| **7. Heart & BP** | | | | | | | | |
| Blood pressure | Yes (cuffless, cuff calibration) | Partial (sells Index BPM cuff; no cuffless) | Partial (hypertension alerts, no numbers) | No | Yes (cuffless, recalibrate every 28 days, some regions) | Partial (monthly cuffless trends, Sept 2026) | No | Partial (cuffless, Balance 2, some countries) |
| On-demand ECG | Yes (MG) | Yes (some models) | Yes | No | Yes | Yes | Partial (fitness only) | ? |
| **8. Coaching & behaviour** | | | | | | | | |
| Nutrition logging with protein targets | No (none found) | **Yes** (paid Connect+) | None found (third-party apps) | Partial (meal ratings) | Partial (macros, US meal scan) | **Yes** (protein ~1.2–1.4 g/kg) | ? | Partial (free; no targets) |
| Caffeine timing linked to sleep | Partial | Partial | No | Partial | ? | ? | ? | ? |
| Real-time breathing biofeedback | Partial | **No** (fixed pace) | ? | ? | ? | ? | **Yes** (Serene) | ? |
| Published outcome validation of breathing feature | None found | None found | None found | None found | None found | None found | None found | None found |
| Social-connection prompts | None found | None found | None found | None found | None found | None found | None found | None found |
| **9. Data access/export** | | | | | | | | |
| Third-party data access (API/SDK) | Yes | **Yes** (developer program) | Partial (on-device HealthKit) | Yes | Partial (on-device SDK) | Yes | Yes | Partial |

## Where Garmin is behind
1. **Labs:** no in-app blood tests, lab import or lab-aware coaching. WHOOP, Apple, Oura and Google all have some of this. Lab data would have to come through a third-party hub.
2. **Women's health:** Training Readiness does **not** use cycle data (Oura's does), and no contraception handling was found.
3. **Medications:** no medication log (Apple and Samsung have one) and no drug-interaction checks (Samsung does).
4. **Strength training:** load is based on heart rate and EPOC, so lifting scores low. WHOOP counts sets × reps × weight.
5. **Behaviour impact:** Lifestyle Logging needs weeks of data. WHOOP's Journal gives clearer per-behaviour results.
6. **Illness alerts:** Health Status still carries a beta label and isn't framed as an illness warning (compare Oura's Symptom Radar).
7. **Breathing:** fixed-pace breathwork with stats only afterwards. Polar's Serene gives real-time feedback.
8. **Light, function tests and insomnia:** daylight tracking only on solar models (light hitting the watch). No guided strength or balance tests (Apple has them since Dec 2026). No CBT-I programme.
9. **Model lock-in:** many new features (Sleep Alignment/Consistency, Health Status) are limited to 2024–26 models. Nutrition and some coaching need paid Connect+.

## Where Garmin is ahead
1. **HR-zone control:** max HR, resting HR and lactate-threshold HR, with zones by %Max, %HRR or %LTHR, set per sport. This is the most flexible option found, and it matters on beta-blockers.
2. **Validated BP:** sells a cuff (Index BPM), not cuffless estimates.
3. **Heat and altitude acclimation** adjusts fitness metrics. Garmin was the only brand verified to do this.
4. **WHO-aligned Intensity Minutes** (150/75, vigorous counts double). Only Google matches this.
5. **Training science depth:** Load Ratio (ACWR), Training Status, a guided lactate-threshold test, Fitness Age and RMSSD-based HRV Status. One caution: ACWR spikes did **not** predict injury in a large Garmin-runner study (see `what-helps-interventions.md` §8b).
6. **Sleep timing:** Sleep Consistency plus circadian Sleep Alignment on newer models (Venu 4, Fenix 8, Forerunner 570/970 and others).
7. **Open data:** official developer program/API, and the core app has no subscription.

### Garmin features confirmed current (Dec 2026)
- Health Status: five overnight metrics vs baseline, wide rollout Nov 2025, still labelled beta. Health Status History added Q2 2026.
- Lifestyle Logging: on the watch since Q1 2026.
- Sleep Coach, Sleep Consistency and Sleep Alignment: on Venu 4 from Sept 2025, extended in Feb 2026.
- Garmin Fitness Coach (Q1 2026). Run Coach low-volume and run-walk plans that adapt to recovery (Q3 2026, Connect+).
- Nutrition logging (Connect+, Jan 2026). Mobility activity (Q2 2026). Fall detection (Q3 2026).
- Natural Cycles integration on skin-temperature models.
- Cirqa screenless band (2026).
- Q2 2026 "Recovery Mode" is a firmware rescue tool, **not** an illness or recovery feature.

## Sources (main ones; full lists are under each file's table)
- Garmin: Q1 2026 update https://the5krunner.com/2026/02/24/garmin-q1-2026-feature-update/ · Q2 2026 https://the5krunner.com/2026/06/02/garmin-q2-2026-feature-update/ · Q3 2026 https://the5krunner.com/2026/09/01/garmin-q3-2026-feature-update/ · Health Status (T3, Nov 2025) https://www.t3.com/active/fitness-trackers/garmin-health-status-rollout · Sleep Alignment https://the5krunner.com/garmin-features/sleep/sleep-alignment/ · Readiness vs cycle https://the5krunner.com/2026/05/21/cycle-synced-running-garmin/ · Lifestyle Logging & Health Status (DC Rainmaker) https://www.dcrainmaker.com/2025/09/lifestyle-logging-journaling-health-status-vs-whoop-everything.html · Breathwork https://www.garmin.com/en-GB/blog/fitness/mindful-breathing-with-garmin/ · Solar intensity https://www.garmin.com/de-DE/blog/mehr-sonne-im-alltag-3-unterschaetzte-funktionen-deiner-smartwatch/ · Cirqa vs WHOOP (Wareable) https://www.wareable.com/health-tech/garmin-cirqa-vs-whoop · Heat/altitude acclimation (manual) https://www8.garmin.com/manuals/webhelp/GUID-0221611A-992D-495E-8DED-1DD448F7A066/EN-US/GUID-70386BCC-5682-4C5C-9A87-C32AF9B6473B.html
- WHOOP: 2025 launches https://www.whoop.com/thelocker/everything-whoop-launched-in-2025 · Hormonal insights https://www.whoop.com/us/en/thelocker/womens-hormonal-insights/ · Advanced Labs https://www.whoop.com/thelocker/whoop-advanced-labs · Journal https://whoop.com/thelocker/the-whoop-journal · Muscular load https://www.whoop.com/ca/en/thelocker/how-whoop-measures-muscular-load/
- Apple: Readiness https://support.apple.com/en-ie/128112 · Sept 2026 newsroom https://apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/ · Health app available (14 Dec 2026) https://apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available · iOS 27 Health guide (MacRumors) https://macrumors.com/guide/ios-27-health-app-new-features · Close Your Rings https://apple.com/uk/watch/close-your-rings
- Oura: Sleep Regularity https://ouraring.com/blog/sleep-consistency/ · Cardio Effort & auto VO2max https://the5krunner.com/2026/10/20/quick-read-oura-adds-cardio-effort-and-automatic-vo2-max/ · Light Exposure https://the5krunner.com/2026/12/15/quick-read-oura-light-exposure/ · HR zones https://support.ouraring.com/hc/en-us/articles/6321008135699 · Cycle-aware Readiness https://www.techradar.com/health-fitness/oura-ring-unveils-big-readiness-score-upgrade-that-accounts-for-menstrual-cycles
- Samsung: June 2026 update https://news.samsung.com/us/samsung-health-app-evolves-with-ai-powered-proactive-intelligence-to-help-users-stay-ahead-of-their-health/ · Vitals https://www.samsung.com/us/support/answer/ANS10013280/ · Oct 2026 update (9to5Google) https://9to5google.com/2026/10/14/samsung-rolling-out-major-health-update-with-sleep-running-coach-meal-scanning/ · Watch8 features https://www.samsung.com/uk/support/mobile-devices/health-features-on-the-galaxy-watch8-and-watch8-classic/
- Google: Readiness https://support.google.com/googlehealth/answer/14236710?hl=en · Cardio Load https://support.google.com/googlehealth/answer/15402655?hl=en · Active Zone Minutes https://support.google.com/googlehealth/answer/14236509?hl=en · Nutrition https://support.google.com/googlehealth/answer/14237210?hl=en · Cycle tracking https://support.google.com/googlehealth/answer/14237115?hl=en · Health Guardian https://blog.google/products-and-platforms/products/google-health/health-guardian-features-live/ · Google Health app https://blog.google/products-and-platforms/products/google-health/google-health-app/
- Polar: Training Load Pro https://support.polar.com/uk-en/training-load-pro · Nightly Recharge https://support.polar.com/uk-en/nightly-recharge-recovery-measurement · SleepWise https://support.polar.com/en/polar-sleepwise · Serene https://www.polar.com/us-en/smart-coaching/serene
- Amazfit: HybridCharge https://the5krunner.com/2026/05/25/amazfit-hybridcharge-garmin-whoop/ · Balance 2 BP https://gadgetsandwearables.com/2025/07/24/amazfit-balance-2-blood-pressure/ · Food Log https://us.amazfit.com/blogs/blog/how-to-use-the-amazfit-food-log

*Not medical advice. Paraphrased from the sources above.*
