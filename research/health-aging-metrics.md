# Health, Fitness & Aging Metrics — Evidence Reference for Agents (Part A)

> **Purpose:** Companion to `README.md` (which covers wearable accuracy and how to read HRV / RHR / sleep / strain / recovery day to day). This file adds **population norms, age trends, what improves each metric, and links to longevity, biological age and "looking young."**
> **Compiled:** December 2026 from meta-analyses, RCTs, large cohorts, clinical guidelines, and (labelled) manufacturer pages.
> **Scope:** Wellness and training context. **Not medical advice.**

---

## 0. Rules for the agent (read first)

1. **Not medical advice.** Never diagnose. Persistent unexplained changes, high blood pressure readings, chest symptoms, fainting, or very abnormal values → suggest a clinician.
2. **Own baseline and trend first, population norms second.** Population tables below are context ("where do I sit?"), not targets. Most metrics vary 2–5× between healthy people of the same age.
3. **Association ≠ causation.** Most longevity numbers come from observational cohorts. Fit, active, well-slept people differ in many ways. Say "linked with," not "causes," unless an RCT supports it.
4. **Use evidence labels** in every answer:
   - **Strong** — consistent meta-analyses of RCTs and/or many large cohorts; guideline-endorsed.
   - **Moderate** — good cohorts or a few RCTs; direction is clear, size uncertain.
   - **Weak** — small studies, cross-sectional data, mechanistic or animal work only.
   - **Contested** — credible studies disagree, or strong claims outrun the data.
5. **Device estimates ≠ lab measures.** VO2max, BP, body fat, "biological age" from a wearable or smart scale are estimates (see README §1 trust ladder). Report ranges, not false precision.
6. **Relative risk numbers are not personal predictions.** "HR 0.87 per MET" describes groups. Translate gently: "people with higher fitness tended to live longer."
7. **Avoid fuelling anxiety or appearance obsession.** Frame improvements as achievable habits. Don't shame body size or looks.

---

## 1. Heart Rate Variability (HRV)

**How measured:** Wearables report mostly **RMSSD** (ms) from overnight PPG (see README §2.2). Clinical studies use ECG over 10 s, 5 min or 24 h; these numbers are **not interchangeable** with each other or with WHOOP/Oura night-time values (night values run higher than short daytime resting ECGs).

### Key findings
- **Strong age decline.** In the Lifelines cohort (84,772 healthy Dutch adults, 10-s ECG), median RMSSD fell from ~48–52 ms at age 20–24 to ~24–27 ms at 50–54 and ~15–18 ms at 70+. The fall levels off after ~60.
- **Sex:** women aged 20–45 have ~5 ms higher median RMSSD than men; the gap narrows in midlife and disappears after 60.
- **Spread is huge.** Within one age group, the healthy middle 50% can span 2×. WHOOP's member charts (manufacturer data): men at 25 ≈ 50–100 ms; men at 45 ≈ 35–60 ms; women at 25 ≈ 45–90 ms; women at 45 ≈ 30–55 ms (middle 50%). Overall member average ≈ 65 ms (men) / 62 ms (women).
- **WHOOP research cohort** (5,436 US members, 2020): mean nightly RMSSD ≈ 94 ms (age 18–25), 74 ms (25–40), 54 ms (40–55), 51 ms (55–80).
- **Mortality:** Meta-analysis (Jarczok et al. 2022; 32 studies + 2 datasets, 38,008 people, healthy and patient groups): **lowest-quartile 5-min RMSSD → ~56% higher mortality risk** (HR 1.56, 95% CI 1.32–1.85) vs the other three quartiles. The link held across ages, sexes and continents.
- **Training raises resting HRV.** Meta-analysis of 16 RCTs (623 healthy adults, ≥4 weeks training): RMSSD SMD **+0.84**, SDNN +0.58, HF power +0.89 vs controls. Effects appeared regardless of programme length; HF gains were larger in people ≥40.

### Healthy ranges / norms

| Age | Lifelines median RMSSD, women / men (10-s ECG) | WHOOP middle-50% (overnight, manufacturer) |
|---|---|---|
| 20–24 | 52 / 48 ms | ~45–100 ms (age 25) |
| 35–39 | 38 / 33 ms | — |
| 45 | ~30 / ~27 ms (interpolated) | women ~30–55, men ~35–60 ms |
| 50–54 | 27 / 24 ms | — |
| 60–64 | 21 / 19 ms | — |
| 70–74 | 18 / 16 ms | — |

> Agent: use these only to say "typical / below typical for your age." Day-to-day decisions use the personal baseline method in README §4.

### What moves it (ranked by evidence)
1. **Regular aerobic / mixed exercise** — Strong (RCT meta-analysis, SMD ~0.8 for RMSSD).
2. **Losing excess weight / improving fitness** — Moderate.
3. **Sleep quantity and regularity, avoiding alcohol close to bed** — Moderate (wearable and lab data; alcohol lowers same-night HRV dose-dependently).
4. **Slow-paced breathing (~6 breaths/min), HRV biofeedback** — Moderate for short-term rises; long-term resting effect smaller.
5. **Acute illness, heat, dehydration, overreaching, late heavy meals** — lower it temporarily (Moderate).
6. **Age** — unavoidable decline; fit older adults still sit well above sedentary peers.

### Links to other metrics
- Moves opposite to RHR (README §3). Higher VO2max → higher HRV. Chronic stress and poor sleep → lower HRV. Low HRV is linked to higher BP and metabolic syndrome.

**Evidence strength:** Age/sex norms — **Strong**. HRV predicts mortality — **Strong (association)**. Raising HRV *causes* longer life — **not shown (Weak)**.

**Sources**
- Lifelines reference values (Tegegne et al., Eur J Prev Cardiol 2020, n=84,772): https://pmc.ncbi.nlm.nih.gov/articles/PMC7734556
- Jarczok et al. 2022, HRV and mortality meta-analysis (Neurosci Biobehav Rev): https://pubmed.ncbi.nlm.nih.gov/36243195/ (doi 10.1016/j.neubiorev.2022.104907)
- Exercise and HRV, meta-analysis of 16 RCTs (2024): https://pmc.ncbi.nlm.nih.gov/articles/PMC11250637/
- WHOOP "Normal HRV range by age and gender" (manufacturer): https://www.whoop.com/thelocker/normal-hrv-range-age-gender
- Capodilupo & Miller 2021, WHOOP members during COVID distancing (PLoS ONE): https://pmc.ncbi.nlm.nih.gov/articles/PMC8360583

---

## 2. VO2max (cardiorespiratory fitness)

**How measured:** Gold standard is a lab cardiopulmonary exercise test (CPX) with gas analysis. Wearables estimate it from HR-vs-pace/power data (error ±~6 ml/kg/min; README §2.9). 1 MET = 3.5 ml/kg/min.

### Key findings
- **Mortality, dose-response:** Kodama et al. 2009 (JAMA, 33 cohorts, ~103,000 people): **each +1 MET (3.5 ml/kg/min) → ~13% lower all-cause mortality** (RR 0.87) and 15% fewer CVD events. People under ~7.9 METs (~28 ml/kg/min) had clearly higher risk.
- **No upper ceiling seen:** in 122,007 treadmill-tested patients, "elite" fitness had the lowest mortality (README §5).
- **Age decline:** FRIEND registry (2022 update, 22,379 healthy-adult tests) shows median treadmill VO2max falling ~4 ml/kg/min per decade (~13.5%/decade). Sedentary adults lose roughly ~10%/decade after 25–30.
- **Training slows the decline:** masters runners who keep up volume lose ~5–6.5% per decade; those who cut volume >20% lose ~15–46% per decade (narrative review, small samples). Stopping training drops VO2max up to ~20% in 12 weeks; much returns within weeks of restarting.
- **Trainable at every age:** healthy 18–45-year-olds gained **~5 ml/kg/min** from either HIIT or endurance training (Milanović 2015, 28 trials, 723 people). HIIT beat continuous training by ~1.2 ml/kg/min, more so in less-fit people. Older adults also improve meaningfully (meta-analyses of endurance training in older adults report average gains in the order of ~15% / ~3–4 ml/kg/min; Moderate).
- **Norwegian 4×4:** Helgerud 2007 (40 young men, 8 weeks, matched work): 4 × 4 min at 90–95% HRmax with 3-min active recovery raised VO2max ~8% and 15/15 intervals ~6%; easy long runs and threshold runs improved significantly less.
- **Generation 100 RCT** (1,567 Norwegians aged 70–77, 5 years, 2×/week): no overall mortality difference vs an already-active control group. The 4×4 HIIT arm had the lowest death rate (3.0% vs 4.7% control; HR 0.63, **not statistically significant**). No exercise group lost VO2peak over 5 years, despite an expected age decline of ≥3.5 ml/kg/min.
- **Zone 2 debate:** a 2025 review (Storoschuk et al., Sports Medicine) concluded that evidence does **not** show Zone 2 is the best intensity for mitochondrial or fat-oxidation adaptations; for people with limited time, higher intensities give more benefit. Zone 2 remains a sensible base for higher-volume athletes and for recovery — **Contested** as a "longevity-optimal" zone.

### Norms — FRIEND registry, measured treadmill VO2max (ml/kg/min), healthy US adults (2015 standards; 2022 update is 1.5–4.6 lower)

| Age | Men 25th / 50th / 75th | Women 25th / 50th / 75th |
|---|---|---|
| 20–29 | 40.1 / 48.0 / 55.2 | 30.5 / 37.6 / 44.7 |
| 30–39 | 35.9 / 42.4 / 49.2 | 25.3 / 30.2 / 36.1 |
| 40–49 | 31.9 / 37.8 / 45.0 | 22.1 / 26.7 / 32.4 |
| 50–59 | 27.1 / 32.6 / 39.7 | 19.9 / 23.4 / 27.6 |
| 60–69 | 23.7 / 28.2 / 34.5 | 17.2 / 20.0 / 23.8 |
| 70–79 | 20.4 / 24.4 / 30.4 | 15.6 / 18.3 / 20.8 |

Rule of thumb for the agent: moving from the bottom quartile to above median for one's age is where the largest risk reduction appears in cohorts.

### What moves it (ranked)
1. **Structured aerobic training, 3×/week, ≥8 weeks** — Strong (~+5 ml/kg/min in untrained adults).
2. **Adding high-intensity intervals (e.g., 4×4 at 85–95% HRmax, 1–2×/week)** — Strong for VO2max gains; slightly better than continuous training.
3. **Total weekly volume (consistency over years)** — Moderate; biggest factor in how fast it falls with age.
4. **Weight loss** — raises ml/kg/min arithmetically (same absolute VO2, less body mass).
5. **Altitude, heat, illness, detraining** — lower measured values (see §6).

### Links
Higher VO2max ↔ lower RHR, higher HRV, faster HR recovery, faster running pace (§12), lower BP, lower biological-age estimates (§9).

**Evidence strength:** VO2max → mortality association — **Strong**. Training improves VO2max — **Strong**. Best method (HIIT vs Zone 2) for longevity — **Contested**. Wearable VO2max accuracy — **Low–Moderate**.

**Sources**
- FRIEND 2015 reference standards (Kaminsky et al., Mayo Clin Proc): https://pmc.ncbi.nlm.nih.gov/articles/PMC4919021
- FRIEND 2022 update abstract (22,379 tests): https://scholarlywork.ochsner.org/display/c10559033
- Kodama et al. 2009 JAMA meta-analysis: https://read.qxmd.com/read/19454641/cardiorespiratory-fitness-as-a-quantitative-predictor-of-all-cause-mortality-and-cardiovascular-events-in-healthy-men-and-women-a-meta-analysis
- Milanović et al. 2015, HIT vs endurance meta-analysis: https://link.springer.com/10.1007/s40279-015-0365-0
- Helgerud et al. 2007, 4×4 intervals: https://coachsci.sdsu.edu/csa/vol131/helgerud.htm (PubMed 17414804)
- Generation 100 RCT (BMJ 2020): https://pmc.ncbi.nlm.nih.gov/articles/PMC7539760
- Masters athletes and VO2max decline (review, 2022): https://pmc.ncbi.nlm.nih.gov/articles/PMC9517884/
- Zone 2 critical review (Storoschuk et al. 2025): https://pubmed.ncbi.nlm.nih.gov/40560504/
- Huang et al. 2005, endurance training in older adults (meta-analysis): https://www.scilit.net/publications/1618c5fdea5f5c9da34ce2d92222bdc1

---

## 3. Blood Pressure (BP)

**How measured:** Validated upper-arm cuff (office, home, or 24-h ambulatory) is the reference. Home readings: seated, back supported, arm at heart level, after 5 min rest, 2 readings 1 min apart, morning and evening for ~a week. **Cuffless wearables** (WHOOP BP Insights, Samsung, optical "pulse-wave" methods) estimate BP from PPG pulse shape/timing and need periodic cuff calibration.

### Key findings
- **Cuffless accuracy is not yet clinical grade.** The European Society of Hypertension (2023 statement) says cuff validation protocols are inadequate for cuffless devices, and ESH guidelines do **not** recommend them for diagnosis or management. Key problems: needs per-person cuff calibration, drift after calibration, poor tracking of real BP changes. The **2025 AHA/ACC guideline** says to avoid cuffless devices (including smartwatches) for accurate measurement until precision improves.
- **Screening-style alerts:** Apple's hypertension notification (FDA-cleared Sept 2025) does not report BP numbers. Apple's own validation implies **~41% sensitivity** (≈59% of people with undiagnosed hypertension get no alert) and **~92% specificity** (≈8% false alerts). "No alert" ≠ "normal BP."
- **Age trend:** systolic BP rises through life — about **0.5–1.5 mmHg per year in midlife**, steepest around 50–55 — and flattens or falls in late old age (after ~65–77). Diastolic typically peaks around 50–60 then drifts down, so isolated systolic hypertension and widening pulse pressure dominate in older adults (arterial stiffening).
- **Exercise lowers resting BP** (Edwards et al. 2023 BJSM; 270 RCTs, 15,827 people): aerobic −4.5/−2.5 mmHg; dynamic resistance −4.6/−3.0; combined −6.0/−2.5; HIIT −4.1/−2.5; **isometric −8.2/−4.0** (wall squat ranked top for systolic; running ranked top for diastolic).
- **Sodium** (Huang et al. 2020 BMJ; 133 trials, 12,197 people): average cut of 130 mmol/day (~3 g sodium, ~7.5 g salt) → −4.3/−2.1 mmHg; each 50 mmol/day less → ~−1.1 mmHg systolic (more in trials lasting longer, in older people, and in non-white populations).
- **Alcohol** (Roerecke et al. 2017 Lancet Public Health; 36 trials): little BP change from cutting back if already ≤2 drinks/day; people drinking ≥6/day who halved intake saw about −5.5/−4.0 mmHg.
- **Sleep:** meta-analysis of 16 cohorts (>1 million people): sleeping <7 h → 7% higher risk of developing hypertension; <5 h → 11% higher. Long sleep not clearly linked.

### Categories (2025 AHA/ACC, adults, cuff readings)

| Category | Systolic | | Diastolic |
|---|---|---|---|
| Normal | <120 | and | <80 |
| Elevated | 120–129 | and | <80 |
| Stage 1 hypertension | 130–139 | or | 80–89 |
| Stage 2 hypertension | ≥140 | or | ≥90 |

(ESH/European and many Asian guidelines still use ≥140/90 as the hypertension threshold; the agent should name the framework.)

### What moves it (ranked)
1. **Antihypertensive medication** where indicated (clinical decision — out of agent scope). 
2. **Weight loss** if overweight — Strong (roughly ~1 mmHg per kg lost in classic meta-analyses).
3. **DASH-style diet + lower sodium + higher potassium** — Strong (several mmHg each; additive).
4. **Exercise, incl. isometric holds (wall sit, handgrip ~3–4×/week)** — Strong (−4 to −8 mmHg systolic).
5. **Reducing heavy drinking** — Strong in heavy drinkers; small in light drinkers.
6. **Sleep ≥7 h, treating sleep apnoea** — Moderate.
7. **Stress management / meditation** — Weak–Moderate (small effects, low-quality trials).

### Links
BP ↔ arterial stiffness/aging; higher with higher BMI/waist (§13), low fitness (§2), short sleep (§4), chronic stress (§5). Lower HRV is linked to higher BP.

**Evidence strength:** Lifestyle effects — **Strong**. Cuffless wearable BP numbers — **Weak (not validated for clinical use)**. Wearable hypertension alerts — **Moderate specificity, low sensitivity**.

**Agent guidance:** treat any wearable BP estimate as a nudge to measure with a validated cuff. Never reassure on the basis of a cuffless number. Repeated home cuff readings ≥130/80 → suggest discussing with a clinician; ≥180/120 with symptoms → urgent care.

**Sources**
- 2025 AHA/ACC High Blood Pressure Guideline — Top things to know: https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline%5Ctop-things-to-know
- ESH statement on cuffless BP devices (Stergiou et al. 2023, J Hypertens): https://researchers.mq.edu.au/en/publications/cuffless-blood-pressure-measuring-devices-review-and-statement-by/ (PubMed 37303198)
- Apple hypertension notification validation paper (manufacturer, Sept 2025): https://www.apple.com/nz/health/pdf/Hypertension_Notifications_Validation_Paper_September_2025.pdf ; University of Utah/JAMA analysis of what alerts mean: https://healthcare.utah.edu/newsroom/news/2026/02/new-study-reveals-gaps-smartwatchs-ability-detect-undiagnosed-high-blood
- Edwards et al. 2023, exercise and resting BP network meta-analysis (BJSM): https://bjsm.bmj.com/content/bjsports/57/20/1317.full.pdf ; summary: https://blogs.bmj.com/bjsm/?p=10795
- Huang et al. 2020, sodium dose-response (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/7190039/
- Roerecke et al. 2017, alcohol reduction and BP (Lancet Public Health): https://doaj.org/article/12d61116856c4bbe872a978d045e1ded
- Sleep duration and incident hypertension, meta-analysis of cohorts (2024): https://pmc.ncbi.nlm.nih.gov/articles/PMC11249221/
- SBP trajectories across life (Wills et al., multiple UK cohorts): https://pmc.ncbi.nlm.nih.gov/articles/PMC3114857

---

## 4. Sleep (duration, regularity, aging, appearance)

**How measured:** Wearables are reliable for sleep/wake timing, total sleep time and regularity; weak on stages (README §2.4). Research cohorts use self-report (older studies) or wrist accelerometers (UK Biobank). **Sleep Regularity Index (SRI, 0–100):** probability of being in the same state (asleep/awake) at the same clock time 24 h apart — computable from any tracker's sleep/wake data.

### Key findings
- **Duration vs mortality is U-shaped.** Cappuccio et al. 2010 (16 studies, 1.38 million people): short sleep (usually ≤5–6 h) → RR **1.12**; long sleep (usually ≥9 h) → RR **1.30**. Long sleep is likely partly a *marker* of existing illness (reverse causation), so "sleep less" is not the lesson.
- **Regularity may matter as much or more than duration.** UK Biobank, 88,975 people with 7-day wrist accelerometry, ~7 years follow-up: median SRI = 60. Least regular (5th percentile, SRI 41) → **53% higher all-cause mortality** (HR 1.53), CVD mortality HR 1.88; most regular (SRI 75) → HR 0.90. Still HR 1.42 after adjusting for duration. **Strong association, observational.**
- **Sleep and biological aging:** Health and Retirement Study (n=2,783): sleeping <6 h → GrimAge epigenetic age **+1.45 years**; insomnia → +0.70 years (cross-sectional, Moderate).
- **Sleep and blood pressure:** <7 h → 7% higher risk of new hypertension (§3).
- **Sleep and looks (experimental):**
  - Axelsson et al. 2010 BMJ (23 adults, 31 h awake after a short night): photos rated **less healthy (−6%), more tired (+19%), slightly less attractive (−4%)** by 65 untrained raters.
  - Sundelin et al. 2017 (25 adults, 2 nights of restricted sleep; 122 raters): rated less attractive, less healthy, sleepier; raters were less willing to socialise with them. Trustworthiness unchanged.
  - Skin aging (Oyetakin-White et al. 2015, 60 women aged 30–49): poor sleepers had higher intrinsic aging scores (SCINEXA 4.4 vs 2.2), slower barrier recovery and slower sunburn recovery. **Industry-funded (Estée Lauder), small, cross-sectional — Weak.**

### Healthy ranges / norms
| Group | Recommendation | Source |
|---|---|---|
| Adults 18–60 | **≥7 h/night** regularly | AASM/SRS consensus 2015 |
| Adults 18–64 | 7–9 h | National Sleep Foundation |
| Adults 65+ | 7–8 h | National Sleep Foundation |
| Regularity | SRI ≥ ~70 is in the top ~quarter of UK Biobank; aim for consistent bed/wake times (±30–60 min, including weekends) | Windred 2023 (derived) |

### What moves it (ranked)
1. **Consistent wake time (7 days/week) and morning light** — Strong for circadian alignment; regularity is directly measurable by the tracker.
2. **CBT-I for insomnia** — Strong (first-line treatment; better than sleeping pills long-term).
3. **Regular exercise** — Moderate–Strong for sleep quality; avoid very hard sessions right before bed if they disturb sleep.
4. **Limiting alcohol and late caffeine** — Strong for sleep architecture and next-night HRV.
5. **Cool, dark, quiet room; evening screen/light reduction** — Moderate.
6. **Treat suspected sleep apnoea** (snoring, gasping, daytime sleepiness, high BMI, morning headaches) — Strong; refer to clinician.

### Links
Short/irregular sleep → lower HRV, higher RHR next day, higher BP risk, worse glucose control, higher appetite, older-looking faces in rating studies, faster epigenetic aging (associations). Orthosomnia risk if scores are chased (README §6).

**Evidence strength:** Duration and regularity → mortality — **Strong (association)**. Acute sleep loss → looks tired/less healthy to others — **Moderate (small RCT-style experiments)**. Poor sleep → long-term skin aging — **Weak**.

**Sources**
- Cappuccio et al. 2010, sleep duration and mortality meta-analysis (Sleep): https://pmc.ncbi.nlm.nih.gov/articles/PMC2864873/
- Windred et al. 2023, sleep regularity and mortality, UK Biobank (eLife): https://pmc.ncbi.nlm.nih.gov/articles/PMC10666928/
- Carroll et al., short sleep/insomnia and epigenetic age (HRS): https://pmc.ncbi.nlm.nih.gov/articles/PMC9765820/
- Axelsson et al. 2010 BMJ, sleep deprivation and facial appearance: https://pmc.ncbi.nlm.nih.gov/articles/PMC3001961
- Sundelin et al. 2017, restricted sleep and social appeal (R Soc Open Sci): https://doaj.org/article/98e2dc7b6a6d46e39e01920966529f86
- Oyetakin-White et al. 2015, poor sleep and skin aging (Clin Exp Dermatol, PubMed 25266053); press summary: https://www.eurekalert.org/news-releases/845848
- AASM/SRS adult sleep duration consensus: https://www.aasm.org/resources/pdf/adultsleepdurationconsensus.pdf

---

## 5. Stress (measures and biological aging)

**How measured:**
- **Wearable "stress" scores** (Garmin Stress / Body Battery, WHOOP Stress Monitor, Fitbit/Google EDA, Samsung): mostly derived from **HR and HRV while still** (sympathetic vs parasympathetic balance); some add skin conductance (EDA) or temperature. They detect *physiological arousal*, which also rises with caffeine, digestion, heat, illness, being upright, and post-exercise recovery — not just psychological stress.
- **Cortisol:** saliva (daily rhythm; the cortisol awakening response), blood, or hair (≈ average over months). Single readings are noisy.
- **Questionnaires:** Perceived Stress Scale (PSS-10), cumulative adversity inventories.
- **Note on devices:** Apple Health exports HRV as **SDNN**, not RMSSD — not comparable with WHOOP/Oura/Garmin values.

### Key findings
- **Wearable stress scores track self-reported stress only loosely.** In a 60-person study of the Garmin Vivosmart 4 (HRV-based score), the score had only marginal value for predicting self-reported stress; plain heart rate did better. Treat stress scores as *arousal* indicators, not mood readings.
- **Chronic stress and telomeres:** Epel et al. 2004 (PNAS; 58 mothers, 39 caring for a chronically ill child): highest- vs lowest-stress quartile had shorter leukocyte telomeres (~550 bp) and ~48% lower telomerase activity — estimated as **~9–17 years of extra cell aging**. Small, cross-sectional, landmark study — **Moderate/Weak** for size of effect.
- **Stress and epigenetic clocks:** Harvanek et al. 2021 (444 healthy adults 18–50): higher cumulative stress → older GrimAge; **good emotion regulation removed the association** (moderation). Cross-sectional.
- Chronic stress links to aging through poorer sleep, higher BP, insulin resistance (HOMA predicted GrimAge acceleration in the same study), inflammation and behaviours (smoking, drinking, inactivity).
- **Stress and looks:** see §10 — in twin studies, depression/antidepressant use and divorce were linked to looking older.

### Norms
- No population norm for proprietary wearable stress scores; use the **personal baseline**. PSS-10 population mean ≈ 13 (higher = more stress; ≥27 high).

### What moves it (ranked)
1. **Regular exercise** — Strong for lowering resting stress physiology (higher HRV, lower RHR) and for mood/anxiety.
2. **Sleep sufficiency/regularity** — Strong (bidirectional with stress).
3. **Psychological interventions (CBT, mindfulness-based stress reduction)** — Moderate for perceived stress; Weak–Moderate for biomarkers (cortisol, telomerase, clocks; small trials).
4. **Slow breathing / HRV biofeedback** — Moderate for acute arousal reduction (visible in the wearable in real time).
5. **Social connection** — Moderate (cohort evidence: loneliness/isolation → higher mortality).

### Links
Stress ↓ HRV, ↑ RHR, ↑ BP, worsens sleep; associated with faster epigenetic aging and older-looking appearance (indirect).

**Evidence strength:** Chronic stress → faster biological aging — **Moderate (consistent associations, little causal proof)**. Wearable stress scores = psychological stress — **Weak**.

**Sources**
- Epel et al. 2004, life stress and telomere shortening (PNAS): https://pmc.ncbi.nlm.nih.gov/articles/PMC534658
- Harvanek et al. 2021, stress, resilience and GrimAge (Transl Psychiatry): https://pmc.ncbi.nlm.nih.gov/articles/PMC8627511
- Garmin stress score vs self-report (Univ. of Haifa study): https://cris.haifa.ac.il/en/publications/assessing-stress-level-scores-against-wearables-driven-physiologi/

---

## 6. "Elevations" — altitude, hills, and elevated readings

### 6a. Altitude effects on wearable readings
**Key findings**
- **Large wearable dataset (Terra, industry analysis, 14,040 users, 50,572 altitude nights, median ~1,560 m)** vs each person's lowland baseline:
  - First night: HRV −3 to −8 ms (larger with height), RHR +1 to +3.4 bpm, sleeping minimum HR +1.5 to +4.8 bpm, SpO2 −1.2 to −5.6 percentage points.
  - By day 5: HRV had recovered about half its drop; SpO2 stayed below baseline; RHR stayed slightly raised.
  - Effect bands: <1,500 m small; 2,000–2,500 m HRV ≈ −7 ms; >2,500 m HRV ≈ −8 ms, SpO2 ≈ −5.6 points.
- **Research trek (89 soldiers, ECG):** sleeping at 3,619 / 4,600 / 5,140 m → resting HR 65 → 67 → 74 → 77 bpm; SpO2 97.8% → 91.9% → 82.7% → 80.1%; RMSSD fell below sea level only above ~4,600 m. Acute mountain sickness in 11–22%.
- Expect **higher respiratory rate**, more fragmented sleep, lower Recovery/Readiness scores and lower watch VO2max estimates at altitude — this is physiology, not lost fitness. Hard-session pace drops; HR at a given pace rises.

**Agent guidance:** when the user travels above ~1,500 m, annotate the baseline. Don't flag "poor recovery" in the first 3–5 days unless symptoms (headache, nausea, breathlessness at rest) — those warrant attention. Wearable SpO2 at altitude is low-trust (README §2.7).

### 6b. Elevation gain and hill running
- **Energy cost by gradient** (Minetti et al. 2002, treadmill, elite mountain runners): level 3.4 J/kg/m; **+10% ≈ 5.8 (×1.7)**; +20% ≈ 8.9 (×2.6); +45% ≈ 18.9. Downhill cost is lowest around −10 to −20% (≈1.7–1.9 J/kg/m).
- **Grade-adjusted pace (GAP):** Strava's updated model (manufacturer engineering blog, ~6 million runs with HR) finds similar uphill penalties to Minetti but a much smaller downhill benefit: best around −9% grade, at most ~10% faster than flat at equal HR. Use GAP or HR, not raw pace, to judge hilly runs.
- **Hill training:** 6 weeks of uphill intervals in 20 trained runners improved running economy ~2.4% (best at the highest intensity) and 5-km time ~2% (Barnes et al. 2013). Downhill running adds eccentric muscle load → more soreness and next-day HRV/recovery dips.
- Daily step-based "floors climbed" counts are barometer-based and roughly reliable for trends only.

### 6c. Sustained elevated readings as warning signs
| Pattern (vs personal baseline) | Possible meaning | Evidence |
|---|---|---|
| RHR +≥5 bpm for ≥2–3 nights, + temperature deviation ≥ ~+0.5 °C, + respiratory rate up | Early infection/illness, overreaching, alcohol, heat | Moderate (COVID wearable studies; README §3) |
| RHR rising over months/years | Falling fitness, weight gain, stress, illness | Strong (cohort) |
| Persistently high RHR >90–100 at rest, or very low SpO2, or irregular-rhythm alerts | Needs clinical assessment | Guideline/common clinical practice |

- **Long-term RHR change and risk** (Nauman et al. 2011 JAMA, HUNT; 29,325 healthy Norwegians, RHR measured ~10 years apart, 12-year follow-up): those whose RHR rose from <70 to >85 bpm had **~1.9× ischaemic heart disease death** and **1.5× all-cause mortality** vs those staying <70.

**Evidence strength:** Altitude acutely changes HR/HRV/SpO2 — **Strong**. Exact wearable effect sizes — **Moderate (industry data)**. GAP models — **Moderate**. Rising RHR over years → risk — **Strong (association)**.

**Sources**
- Terra Research, altitude and wearable metrics (industry analysis, 2026): https://tryterra.co/research/how-does-altitude-affect-recovery
- High-altitude acclimatisation and ultra-short HRV, 89 soldiers (2022): https://pmc.ncbi.nlm.nih.gov/articles/PMC8995742/
- Minetti et al. 2002, energy cost at extreme slopes (J Appl Physiol): https://iris.unibs.it/retrieve/ddc633e4-3c03-4e2e-e053-3705fe0a4c80/Minetti%20JAP%202002.pdf
- Strava engineering, improved GAP model (manufacturer): https://medium.com/strava-engineering/an-improved-gap-model-8b07ae8886c3
- Barnes et al. 2013, uphill interval training: https://read.qxmd.com/read/23538293/effects-of-different-uphill-interval-training-programs-on-running-economy-and-performance
- Nauman et al. 2011, temporal changes in RHR and mortality (JAMA): https://www.ntnu.edu/documents/139226/8932977/JAMA-2011-Nauman-2579-87.pdf

---

## 7. Steps (volume, cadence, age thresholds)

**How measured:** Accelerometer step counting. Wrist devices are generally accurate for steps at normal walking speeds in lab tests, but in free living tend to miscount (e.g., arm movement without steps, pushing a pram/trolley, very slow walking) — treat daily totals as ±~10–20%, trends as reliable. **Cadence** (steps/min) is a good intensity proxy: **~100 steps/min ≈ moderate intensity** in adults; ~130 ≈ vigorous.

### Key findings
- **Paluch et al. 2022 (Lancet Public Health; 15 cohorts, 47,471 adults, 3,013 deaths):** vs lowest quartile (~3,500 steps/day), mortality was 40% lower at ~5,800, 45% lower at ~7,800 and 53% lower at ~10,900 steps/day.
  - **Plateau: ~6,000–8,000 steps/day for age ≥60; ~8,000–10,000 for <60.**
  - Peak 30-min cadence was protective even after adjusting for total steps (HR 0.67), but overall intensity evidence beyond volume was **inconsistent**.
- **Ding et al. 2025 (Lancet Public Health; 57 studies):** 7,000 vs 2,000 steps/day → **~47% lower mortality** and ~38% lower dementia risk; benefits beyond 7,000 are modest for most outcomes (diabetes kept improving to ~12,000).
- **Dementia (UK Biobank, 78,430 adults 40–79, wrist accelerometer):** risk lowest at ~9,800 steps/day (HR 0.49); half the benefit by ~3,800 steps/day. Purposeful steps (≥40/min) and a **peak 30-min cadence of ~112 steps/min** were linked to the lowest risk (HR 0.38).
- "10,000 steps" came from a 1960s Japanese pedometer marketing name (manpo-kei), not from research; the data now support lower, age-specific targets.

### Norms / targets
| Group | Where most benefit is reached | Notes |
|---|---|---|
| Adults <60 | ~8,000–10,000 steps/day | Paluch 2022 |
| Adults ≥60 | ~6,000–8,000 steps/day | Paluch 2022 |
| Any adult starting low | +1,000–2,000/day gives the steepest gains | dose-response is steepest at the low end |
| Intensity | Include a brisk ≥30-min bout at ~100–110+ steps/min | Cadence studies |

### What moves it / why it matters
- Walking more and briskly is among the most accessible longevity behaviours. Steps don't capture cycling, swimming or strength training — combine with HR-zone minutes (WHO: 150–300 min moderate or 75–150 min vigorous per week + 2 strength days).

### Links
Steps ↔ lower RHR, better sleep, lower BMI/waist, higher VO2max (modest). WHOOP Age uses steps as an input (README §2.12).

**Evidence strength:** Steps → lower mortality (dose-response with plateau) — **Strong (association, consistent across cohorts)**. Cadence adds beyond volume — **Moderate/Contested**.

**Sources**
- Paluch et al. 2022, 15 cohorts (Lancet Public Health): https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978
- Ding et al. 2025, steps and health outcomes meta-analysis (Lancet Public Health, PubMed 40713949); university summary: https://www.sydney.edu.au/news-opinion/news/2025/07/24/rethink-the-10000-a-day-step-goal-study-suggests.html
- del Pozo Cruz et al. 2022, steps, cadence and dementia (JAMA Neurology): https://pmc.ncbi.nlm.nih.gov/articles/PMC9449869

---

## 8. Heart Rate (resting HR, HR recovery, max HR)

### Key findings
- **Resting HR (RHR) and mortality** (Zhang et al. 2016 CMAJ; 46 cohorts, 1.25 million people): each **+10 bpm → 9% higher all-cause mortality** (RR 1.09) and 8% higher CVD mortality. RHR >80 vs lowest category → RR 1.45. Risk rose roughly linearly from ~45 bpm upward. Note: even 60–80 bpm ("normal" clinically) carried slightly higher risk than lower rates.
- **Rising RHR over time matters** (HUNT, §6c): from <70 to >85 bpm over a decade → ~1.5× all-cause mortality.
- **Individual RHR is very personal and stable.** Scripps/Fitbit study (92,457 adults, 32 million days): people's usual RHR differed by up to ~70 bpm, and <10% of that difference was explained by age, sex, BMI or sleep. Within a person it was stable for 2 years. Population RHR peaks in early January and is lowest in late July (seasonal).
- **Heart-rate recovery (HRR):**
  - Cole et al. 1999 NEJM (2,428 adults referred for exercise testing): a fall of **≤12 bpm in the first minute** after peak exercise (with walking cool-down) → about **2× adjusted mortality risk**, ~4× unadjusted.
  - Cole et al. 2000 (5,234 healthy adults, 12-yr follow-up): drop of ≤42 bpm at 2 minutes → adjusted RR **1.55** for death.
  - HRR improves with fitness and is a good **trend** marker from a wearable if the user repeats the same workout and cool-down protocol.
- **Max HR formulas:** Tanaka et al. 2001 (meta-analysis of 351 studies, 18,712 people + lab study of 514): **HRmax ≈ 208 − 0.7 × age**. The individual SD is **~10 bpm** (so ~95% of people fall within ±20 bpm of any formula). **220 − age** matches Tanaka around 40 but **underestimates older adults** (by ~10 bpm at 70). Sex and activity level did not change the relationship. Lifelong exercise does **not** prevent the age decline in HRmax.

### Norms
| Metric | Typical / healthy | Notes |
|---|---|---|
| RHR (clinical) | 60–100 bpm "normal"; 40–60 common in trained people | Cohort risk lowest in the 50s–60s; >80 linked to higher risk |
| HRR at 1 min (upright cool-down) | >12 bpm normal; fit people often 20–40+ | ≤12 abnormal (Cole 1999) |
| HRR at 2 min | >42 bpm | Cole 2000 |
| HRmax | 208 − 0.7 × age (± ~10 bpm SD) | Best replaced by a measured max (hard race/field test) |

### What moves it (ranked)
1. **Aerobic training** — Strong (lowers RHR by several bpm, raises HRR).
2. **Weight loss, alcohol reduction, sleep, hydration, cooler environment** — Moderate.
3. **Acute rises** from illness, alcohol, heat, stress, overreaching, altitude, luteal phase (README §3).
4. **Medications** (beta-blockers lower HR; stimulants/decongestants raise it) — note as confounder.

### Agent guidance
- Use the user's **measured max HR** (highest reliable HR seen in hard efforts over ~6–12 months, after removing spikes) to set zones rather than an age formula. WHOOP/Garmin let users edit max HR — wrong max HR inflates or deflates Strain/zone time.
- Don't call an RHR "bad" by population cut-offs alone; a stable 75 bpm may be that person's normal, but a sustained rise from their own baseline is meaningful.

**Evidence strength:** RHR → mortality — **Strong (association)**. HRR → mortality — **Strong (clinical exercise-test cohorts)**. Tanaka formula better than 220−age — **Strong**, but individual error is large.

**Sources**
- Zhang et al. 2016, RHR and mortality meta-analysis (CMAJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC4754196
- Quer et al. 2020, RHR variability in 92,457 wearable users (PLoS ONE): https://pmc.ncbi.nlm.nih.gov/articles/PMC7001906 ; summary: https://www.scripps.edu/news-and-events/press-room/2020/20200205-srti-rhr.html
- Cole et al. 1999, HR recovery and mortality (NEJM): https://pubmed.ncbi.nlm.nih.gov/10536127/
- Cole et al. 2000, HRR in healthy adults (Ann Intern Med), AAFP summary: https://www.aafp.org/afp/2000/1001/p1646.html
- Tanaka, Monahan & Seals 2001, age-predicted HRmax (JACC): https://webs.um.es/jlyuste/documts/tanaka.pdf
- Nauman et al. 2011 (see §6): https://www.ntnu.edu/documents/139226/8932977/JAMA-2011-Nauman-2579-87.pdf

---

## 9. Age factors and biological age

### Types of "biological age"
| Measure | What it is | Predicts | Notes |
|---|---|---|---|
| **Horvath clock (2013)** | DNA methylation at ~350 sites, many tissues | Chronological age very well (median error ~3–4 yrs) | 1st-generation; weak at predicting health outcomes |
| **PhenoAge — blood-test version (Levine 2018)** | Age + 9 routine blood markers (albumin, creatinine, glucose, CRP, lymphocyte %, MCV, RDW, alkaline phosphatase, WBC) | Mortality: **HR 1.09 per year** of phenotypic age above chronological (NHANES, 11,432 adults) | Cheap; can be computed from a standard blood panel |
| **GrimAge (2019)** | Methylation surrogates of plasma proteins + smoking pack-years | Mortality, disease; usually the best-performing clock for outcomes in head-to-head comparisons (e.g., Irish TILDA cohort) | Heavily driven by smoking |
| **DunedinPACE (2022)** | Methylation "speedometer" trained on 20-year decline in 19 organ-system markers in the Dunedin cohort | Pace of aging: 1.0 = one biological year per calendar year | Measures rate, not age |
| **Wearable scores (WHOOP Age/Pace of Aging, others)** | Behaviour/fitness metrics mapped to published mortality hazard ratios | Not yet validated against deaths | See below |

### Key findings
- **Clock noise is real:** technical replicates of the same blood sample can differ by **up to ~9 years** on popular clocks; principal-component (PC) versions cut this to ~1.5 years (Higgins-Chen et al. 2022, Nature Aging). Consumer epigenetic tests should be read with this uncertainty — one test is not a reliable personal measure; changes of a few "years" may be noise.
- **Behaviours linked to younger measured age:**
  - **Smoking** is the dominant driver of GrimAge acceleration (CARDIA, 744 adults); moving six lifestyle factors from good to poor (25th→75th percentile) was associated with ~3.6–5.2 years older GrimAge.
  - **Diet quality, education** (fewer years = older), and **alcohol** (U-shaped) also contributed.
  - **Physical activity:** meta-analysis (44 studies, 145,465 people) — more activity linked to younger GrimAge (β −0.09 per SD) and Horvath age; mostly cross-sectional. Fitness (VO2max, grip strength) tends to show stronger links than self-reported activity.
  - **Sleep:** short sleep/insomnia ~+0.7 to +1.5 years GrimAge (§4). **Chronic stress:** older GrimAge, buffered by emotion regulation (§5).
- **Only a few randomised trials:** CALERIE (220 healthy adults, 2 years, achieved ~12% calorie restriction) slowed **DunedinPACE by ~2–3%** (d ≈ −0.25 to −0.29) but did **not** change PhenoAge or GrimAge. Other small trials (diet + lifestyle packages, vitamin D, omega-3 in DO-HEALTH) report small clock changes — **Weak/Contested**, mostly small samples.

### WHOOP Age / Pace of Aging (manufacturer white paper, 2025)
- Inputs: sleep duration, sleep consistency, daily steps, HR-zone time (Z1–3 and Z4–5), strength-training time, VO2max, resting HR, lean body mass %.
- Method: each metric's published mortality hazard ratio is converted to "years" using the ~10%/year rise in death risk with age (years ≈ 10 × ln HR), then summed after adjusting for overlap between metrics. The reference is a *health-optimised* profile, so most people score older than their age.
- Pace of Aging: −1.0× to 3.0×, projected from the last 30 days.
- **Validation:** only cross-sectional — WHOOP Age delta was −4.6 years in members rating their health "excellent" vs +4.2 in "poor"; higher with chronic conditions. **No outcome (mortality) validation yet.** Nutrition, mental health and social factors are not included.
- **Agent stance:** treat WHOOP Age as a motivational summary of known risk factors, not a biomarker. Movement in it mostly reflects changes in VO2max estimate, RHR, sleep and activity — explain via those inputs.

### What slows measured aging (ranked by evidence)
1. **Not smoking / quitting** — Strong (largest single effect on GrimAge and on mortality).
2. **High cardiorespiratory fitness and regular activity, incl. strength** — Strong for mortality; Moderate for clocks.
3. **Healthy dietary pattern, healthy weight** — Moderate.
4. **Sufficient regular sleep** — Moderate (association).
5. **Moderate/no alcohol** — Moderate.
6. **Stress management / social connection** — Weak–Moderate.
7. **Calorie restriction** — slows DunedinPACE modestly in one RCT; not recommended without supervision.
8. **Supplements and "longevity" drugs** (NMN, resveratrol, metformin, rapamycin in healthy people) — **Weak/Contested** for humans.

**Evidence strength:** Clocks predict mortality (GrimAge, PhenoAge, DunedinPACE) — **Strong (association)**. Clocks as personal tracking tools — **Weak–Moderate (noise)**. Wearable biological-age scores — **Weak (unvalidated against outcomes)**.

**Sources**
- Levine et al. 2018, PhenoAge (Aging): https://pmc.ncbi.nlm.nih.gov/articles/6312200
- McCrory et al. 2021, GrimAge outperforms other clocks (TILDA): https://pubmed.ncbi.nlm.nih.gov/33211845/
- Higgins-Chen et al. 2022, clock reliability / PC clocks (Nature Aging): https://www.nature.com/articles/s43587-022-00248-2
- Waziry et al. 2023, CALERIE and DunedinPACE (Nature Aging): https://pmc.ncbi.nlm.nih.gov/articles/PMC10148951
- Kim et al. 2022, six lifestyle exposures and epigenetic aging (CARDIA): https://pmc.ncbi.nlm.nih.gov/articles/PMC9264709
- Physical activity and DNA-methylation clocks meta-analysis (2024): https://www.iser.essex.ac.uk/research/publications/publication-589038
- Systematic review of phenotypic and epigenetic clocks (2024): https://pubmed.ncbi.nlm.nih.gov/39215995/
- WHOOP Healthspan page (manufacturer): https://www.whoop.com/thelocker/Healthspan-Data-Meets-Longevity ; WHOOP 2025 Healthspan white paper (manufacturer PDF, third-party host): https://bengreenfieldlife.com/wp-content/uploads/2025/09/WHOOP_2025_White_Paper_Healthspan.pdf.pdf

---

## 10. Looking young — perceived age as a health marker

**How measured:** Panels of raters guess age from standardised facial photos; "perceived age" minus real age = how old someone looks.
> Skincare products, sunscreen trials, retinoids, collagen and Korean/Japanese routines are covered **only** in `skin-korea-japan.md`. This section covers perceived age as a *health/lifestyle* signal.

### Key findings
- **Perceived age predicts survival.** Danish twins ≥70 (Christensen et al. 2009 BMJ; 1,826 twins, ~7-yr follow-up): each extra year a person *looked* older → **8% higher mortality** (HR 1.08), adjusted for age and sex (1.03 after adjusting for other biomarkers). In non-identical twin pairs, the older-looking twin was more likely to die first. Looking older also correlated with shorter telomeres (r ≈ −0.2), lower strength and lower cognitive scores.
- **Lifestyle factors linked to looking older (identical twins, Guyuron et al. 2009; 186 pairs):**
  - **Smoking:** each extra ~10 years → ~2–2.5 years older-looking.
  - **Sun exposure / outdoor sports** → older.
  - **BMI:** under 40, the heavier twin looked older; over 40, the heavier twin looked younger (facial fullness hides volume loss — an *appearance* effect, not a health benefit).
  - Divorce (~1.7–2 years older) and antidepressant use (proxy for depression) → older; alcohol avoidance → younger.
- **Older Danish twins (Rexbye et al. 2006):** outdoor work (sun), smoking (≈20/day for 20 years ≈ +1 year), **low BMI**, low social class (≈3.5–4 years) and being unmarried → older-looking.
- **Blood sugar:** Leiden Longevity Study (602 people): each +1 mmol/L fasting glucose → looked **~0.4 years older** (non-diabetics, adjusted for smoking and sun damage); people with diabetes looked ~1.5 years older. Proposed mechanism: sugar-derived glycation (AGEs) stiffening collagen. Cross-sectional.
- **Sleep:** acute sleep loss makes faces look less healthy and more tired (§4).

### What moves it (lifestyle only, ranked)
1. **Not smoking** — Strong (consistent dose-response in twins).
2. **Limiting sun exposure** — Strong (details in skin file).
3. **Healthy, stable weight and normal blood glucose** — Moderate.
4. **Sleep sufficiency, mental health, social connection** — Moderate/Weak.

### Links
Looking older ↔ higher mortality, shorter telomeres, lower strength/cognition — overlaps strongly with biological-age drivers (§9).

**Evidence strength:** Perceived age as a mortality marker — **Moderate–Strong**. Lifestyle drivers — **Moderate–Strong (observational)**.

**Sources**
- Christensen et al. 2009, perceived age as biomarker (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC2792675
- Guyuron et al. 2009, identical twins and facial aging: https://Www.Gwern.net/doc/longevity/2009-guyuron.pdf ; ASPS summary: https://www.plasticsurgery.org/news/press-releases/divorce-antidepressants-or-weight-gainloss-can-add-years-to-your-face
- Rexbye et al. 2006, environmental factors and facial ageing (Age Ageing): https://www.Gwern.net/doc/longevity/2006-rexbye.pdf
- Noordam et al. 2013, glucose and perceived age: https://pmc.ncbi.nlm.nih.gov/articles/PMC3543736

---

## 11. Food habits and longevity

**How measured:** Diet research relies mostly on food-frequency questionnaires (FFQs) in cohorts (recall error, healthy-user bias) plus a smaller number of RCTs on hard outcomes. Wearables don't measure diet; calorie burn estimates are low-trust (README §2.8), so energy-balance maths from a tracker is unreliable.
> Diet *and skin* (sugar/AGEs, antioxidants, collagen, omega-3 for skin) is covered only in `skin-korea-japan.md`.

### Key findings
- **Mediterranean diet — best RCT evidence.** PREDIMED (7,447 Spanish adults at high CVD risk): Mediterranean diet + extra-virgin olive oil or + nuts → **~30% fewer major CVD events** vs a low-fat control. The 2013 paper was retracted and republished in 2018 after randomisation problems at some sites (1,588 people); reanalysis gave essentially the same result. **Strong-Moderate.**
- **Japanese diet pattern.** JPHC cohort (79,594 Japanese adults, ~15 yrs): highest vs lowest adherence to Japan's food guide → **15% lower all-cause mortality** (HR 0.85); each +10 points → 7% lower. **Moderate (observational).**
- **Okinawa caveats.** Okinawa ranked first in Japanese longevity until the 1990s, but men fell to 26th by 2000 ("26 shock") and by 2020 Okinawan men aged 50–89 had **higher** mortality than the Japanese average. Linked to westernised diet, obesity, less activity, more alcohol. Demographers also say extreme-age claims are not fully validated (post-war family registers were rebuilt). Lesson: the *traditional* low-calorie, plant-heavy, sweet-potato/vegetable/soy diet plus activity seemed protective, and losing it erased the advantage. **Moderate/Contested.**
- **Korean traditional diet (hansik).** KoGES (58,701 Korean adults ≥40): higher traditional-diet scores linked to lower odds of metabolic syndrome (cross-sectional). Strengths: vegetables, fermented foods, legumes, fish; weakness: **high sodium** (kimchi, soups, sauces), which matters for BP (§3) and is linked to stomach cancer risk in East Asian cohorts. **Weak–Moderate.**
- **Ultra-processed food (UPF).** BMJ 2024 umbrella review (45 pooled analyses, ~9.9 million people): higher UPF intake linked to **CVD death (RR 1.50)**, type 2 diabetes (RR 1.12 per dose step), anxiety/common mental disorders (OR ~1.5), all-cause mortality (RR 1.21). Mostly low-quality (observational) evidence, but consistent. A small NIH inpatient RCT (Hall 2019, 20 people) showed people ate ~500 kcal/day more on a UPF diet. **Moderate.**
- **Protein and aging.** ESPEN expert group: healthy older adults need **≥1.0–1.2 g/kg/day** (1.2–1.5 if ill), alongside resistance and aerobic exercise — above the 0.8 g/kg adult RDA. In resistance training (Morton 2018, 49 RCTs, 1,863 people), protein supplements added modest strength (+2.5 kg 1RM) and lean mass (+0.3 kg); **benefit plateaued around ~1.6 g/kg/day** (CI 1.0–2.2) and was smaller with age. **Strong.**
- **Time-restricted eating (TRE).** 12-month RCT (Liu et al. 2022 NEJM, 139 adults with obesity): TRE + calorie restriction −8.0 kg vs calorie restriction alone −6.3 kg — **no significant difference**. TRE works mainly by helping people eat less; no proven longevity effect in humans. **Moderate (for "no added benefit").**
- **Alcohol:** No level improves health in recent analyses that correct for "sick quitter" bias; it clearly worsens sleep, HRV and next-day recovery (README §3). **Strong for wearable effects; Contested for light-drinking mortality.**

### Practical targets (from guidelines and the evidence above)
| Habit | Target |
|---|---|
| Overall pattern | Mediterranean / traditional Japanese-style: vegetables, fruit, legumes/soy, whole grains, fish, nuts, olive oil |
| UPF | Minimise; build meals from minimally processed foods |
| Protein | ~1.0–1.2 g/kg/day for adults over ~50; up to ~1.6 g/kg/day when strength training; spread over meals |
| Sodium | <2 g sodium (~5 g salt)/day (WHO); watch soups, sauces, kimchi, instant noodles |
| Timing | Avoid large meals and alcohol within ~2–3 h of bed (sleep/HRV) |

### Links
Diet → weight/waist (§13), BP (§3), glucose (perceived age §10), sleep and next-day HRV (late meals/alcohol), biological-age clocks (§9).

**Evidence strength:** Mediterranean diet for CVD — **Strong**. Japanese/Korean patterns — **Moderate/Weak**. UPF harm — **Moderate**. Protein for older adults — **Strong**. TRE beyond calorie restriction — **Weak**.

**Sources**
- PREDIMED retraction and republication (Harvard Nutrition Source): https://nutritionsource.hsph.harvard.edu/predimed-retraction-republication/
- Kurotani et al. 2016, Japanese diet quality and mortality (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC4804125
- Poulain & Herm 2024, exceptional longevity in Okinawa: https://www.tlu.ee/sites/default/files/Instituudid/%C3%9CTI/EDK/PDF%20failid/2024%20Poulain%20Herm%20Exceptional%20Longevity%20in%20Okinawa.pdf
- Korean traditional diet and metabolic syndrome (KoGES, 2022): https://frontiersin.org/articles/10.3389/fnut.2022.1051637/full
- Lane et al. 2024, ultra-processed food umbrella review (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC10899807
- ESPEN protein recommendations for older adults (Deutz et al. 2014): https://pubmed.ncbi.nlm.nih.gov/24814383/
- Morton et al. 2018, protein supplementation meta-analysis (BJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/
- Liu et al. 2022, calorie restriction ± time-restricted eating (NEJM): https://pubmed.ncbi.nlm.nih.gov/35443107/

---

## 12. Running pace (norms, age-grading, longevity, wearable estimates)

**How measured:** GPS (plus accelerometer/footpod) distance ÷ time. Race-time predictions come from (a) a recent race result via formulas (Riegel: T2 = T1 × (D2/D1)^1.06) or (b) watch VO2max estimates (Garmin/Firstbeat, Apple, Coros). **Age-grading** expresses a time as a % of the world-standard performance for that age and sex (WMA/USATF tables), so different ages can be compared.

### Key findings
- **Running and longevity:**
  - Lee et al. 2014 JACC (55,137 adults, ~15 yrs): runners had **30% lower all-cause** and **45% lower CVD mortality**; non-runners lived ~3 years less. Benefits appeared even at **<51 min/week, <6 mph (slower than ~10 min/mile, 6:13 min/km), 1–2×/week**. Persistent runners did best.
  - Pedišić et al. 2020 BJSM (14 studies, 232,149 people): any running → **27% lower all-cause**, 30% lower CVD, 23% lower cancer mortality. **No clear extra benefit from more volume or faster pace.**
  - Interpretation: the big step is from none to some. High volumes aren't needed for longevity (they are for performance).
- **Pace norms:** RunRepeat (~35 million US-heavy race results) median 5 km: men ~31:28, women ~37:28, all ~34:37 — recreational participants, so medians are slow and say little about health.
- **Age-grading (USATF 2025 standards), time for a "good" 70% age grade in 5 km:** men 18:19 (age 30) → 20:52 (50) → 24:54 (70); women 19:56 (30) → 23:07 (50) → 29:52 (70). Age-graded % lets older runners track performance fairly: ~60% "local class", 70% "regional", 80% "national", 90% "world class".
- **Wearable distance/pace accuracy** (8 GPS watches, 2020): error 3–6% overall; ~1–4% on a track, ~4–9% in cities/forest, usually **under-measuring** distance → pace reads slower. Use footpods/track mode or known routes for pace-critical sessions.
- **Race prediction:** the Riegel formula works up to the half marathon but **predicts marathons too fast** — ≥10 min too optimistic for about half of recreational runners (Vickers & Vertosick 2016, n≈2,300); adding weekly mileage improved accuracy. Watch race predictors inherit VO2max-estimate error (README §2.9) and assume marathon-specific training; treat them as optimistic for marathons unless weekly volume is high.

### Pace/HR zone training (summary)
- Common structure: ~75–80% of running at easy, conversational effort (below first ventilatory/lactate threshold, often ~60–75% HRmax), with ~15–20% at threshold or interval intensity ("polarised" or "pyramidal" distribution) — this pattern is what elite endurance athletes typically use; it's a practical default for amateurs.
- Set zones from **tested thresholds or measured max HR**, not 220−age (§8). Use pace zones on flat ground, HR or grade-adjusted pace on hills (§6b), and expect HR drift in heat.

### What improves pace
1. Consistent weekly volume (strongest predictor of marathon outcome) — Strong.
2. Intervals/threshold work (VO2max, lactate threshold) — Strong (§2).
3. Uphill intervals for economy (~2–3%) — Moderate (§6b).
4. Strength/plyometric training for running economy — Moderate.
5. Weight loss if overweight — Moderate.

**Evidence strength:** Running → lower mortality — **Strong (association, consistent)**. "More is better" for longevity — **not supported**. Watch race predictions — **Moderate for ≤half marathon, Weak for marathon**.

**Sources**
- Lee et al. 2014, leisure-time running and mortality (JACC): https://pmc.ncbi.nlm.nih.gov/articles/PMC4131752
- Pedišić et al. 2020, running participation and mortality meta-analysis (BJSM): https://bjsm.bmj.com/content/54/15/898.full
- 5 km medians and USATF age-grade standards (the5krunner, citing RunRepeat & USATF MLDR 2025): https://the5krunner.com/2026/12/07/5k-time-rank-age-sex/
- Gilgen-Ammann et al. 2020, GPS sport watch distance accuracy (JMIR mHealth): https://pmc.ncbi.nlm.nih.gov/articles/PMC7381051
- Vickers & Vertosick 2016, race times in recreational runners: https://pmc.ncbi.nlm.nih.gov/articles/PMC5000509

---

## 13. BMI, body composition and waist

**How measured:** BMI = weight (kg) ÷ height (m)². It ignores fat vs muscle, fat location, sex, age and ethnicity. **Waist-to-height ratio (WHtR)** = waist ÷ height (same units), waist measured midway between lowest rib and hip bone. **Body fat %** via DXA (reference), or consumer bioimpedance (BIA) smart scales/watches (low trust).

### Key findings
- **BMI–mortality J/U-curve.** Global BMI Mortality Collaboration 2016 (Lancet; 239 studies, 10.6 million people; main analysis in never-smokers without disease): lowest mortality at **BMI ~20–25**; each +5 units above 25 → **31% higher mortality** (HR 1.31; East Asia 1.39). BMI 18.5–20 → HR 1.13; <18.5 → HR 1.51. The harm of excess BMI is **larger in younger adults** (HR 1.52 at 35–49 vs 1.21 at 70–89) and the lowest-risk BMI **shifts up with age** (~22 at 35–49 → ~24 at 70–89).
- **Asian-specific cut-offs.** WHO expert consultation 2004: many Asian populations have high diabetes/CVD risk below BMI 25; observed risk thresholds ran 22–25. WHO kept the international categories but added **public-health action points at 23, 27.5, 32.5, 37.5**. Common practice (WHO Western Pacific / Asia-Pacific): **overweight ≥23, obese ≥25**. Japan (JASSO) and Korea (KSSO) define obesity as **BMI ≥25**. UK NICE also uses lower thresholds for South Asian, Chinese, other Asian, Middle Eastern, Black African and African-Caribbean backgrounds.
- **Waist-to-height ratio** (NICE 2022/NG246): keep **waist < half your height (WHtR < 0.5)**; measure alongside BMI in adults with BMI <35. WHtR captures central (visceral) fat that BMI misses and generally predicts cardiometabolic risk as well as or better than BMI across ethnic groups. Commonly used bands: 0.4–0.49 healthy, 0.5–0.59 increased risk, ≥0.6 high risk.
- **Smart scales:** weight is accurate (median error ~0–0.3 kg), but body fat vs DXA was **underestimated by ~2–4 kg on average, with wide individual errors** in a 2021 study of three consumer scales (Withings Body Cardio included). Hydration, recent exercise, meals and time of day change BIA readings. Use same-time-of-day trends only.
- **Muscle matters with age:** low muscle mass/strength (sarcopenia) raises frailty and mortality independent of BMI; grip strength and lean mass are part of WHOOP Age (§9). An older adult with "normal" BMI can have high fat and low muscle ("normal-weight obesity").

### Reference table
| Measure | Healthy / target | Notes |
|---|---|---|
| BMI (WHO international) | 18.5–24.9 | Overweight 25–29.9, obese ≥30 |
| BMI (Asian action points) | 18.5–22.9 | Increased risk ≥23, high risk ≥27.5; Japan/Korea: obese ≥25 |
| BMI by age (lowest mortality) | ~22 (35–49 yrs) → ~24 (70–89 yrs) | Mild overweight in very old age is less harmful |
| Waist-to-height ratio | <0.5 | ≥0.5 increased, ≥0.6 high (NICE uses 0.5 and 0.6 bands) |
| Body fat % | No universal cut-off; DXA-based ranges vary by age/sex | Consumer BIA: trend only |

### What moves it (ranked)
1. **Sustained calorie deficit through diet quality** (less UPF, more protein/fibre) — Strong for weight.
2. **Resistance training + adequate protein** — Strong for keeping/gaining lean mass during weight loss and aging.
3. **Aerobic exercise** — Moderate for weight alone, Strong for visceral fat and health independent of weight.
4. **Sleep sufficiency** — Moderate (short sleep raises appetite and weight-gain risk).
5. **GLP-1 medications** — Strong (clinical, beyond agent scope).

### Links
Higher BMI/waist → higher BP (§3), lower HRV and higher RHR, lower VO2max per kg (§2), more sleep apnoea (§4); younger appearance at older ages but higher disease risk (§10).

**Evidence strength:** BMI J-curve — **Strong**. Asian lower cut-offs — **Strong (WHO, national guidelines)**. WHtR <0.5 — **Strong (guideline)**. Consumer body-fat % — **Weak**.

**Sources**
- Global BMI Mortality Collaboration 2016 (Lancet): https://pmc.ncbi.nlm.nih.gov/articles/PMC4995441
- WHO Expert Consultation 2004, BMI for Asian populations (Lancet): https://www.qxmd.com/r/14726171
- NICE waist-to-height ratio recommendation: https://nice.org.uk/news/articles/keep-the-size-of-your-waist-to-less-than-half-of-your-height-nice--recommends ; NICE NG246: https://www.nice.org.uk/guidance/NG246/chapter/identifying-and-assessing-overweight-obesity-and-central-adiposity
- Frija-Masson et al. 2021, smart scale accuracy vs DXA (JMIR mHealth): https://pmc.ncbi.nlm.nih.gov/articles/PMC8122302/

---

## 14. Cross-topic relationships

| If this changes… | Expect these to move | Direction / size (evidence) |
|---|---|---|
| ↑ Aerobic fitness (VO2max) | RHR ↓, HRV ↑, HR recovery ↑, BP ↓, running pace ↑, biological-age scores ↓ | +1 MET ≈ −13% mortality (Strong) |
| ↑ Regular exercise (any) | Resting HRV ↑ (SMD ~0.8), BP −4 to −8 mmHg, sleep quality ↑, mood ↑ | Strong (RCTs) |
| Short (<6–7 h) or irregular sleep | Next-day HRV ↓, RHR ↑; hypertension risk +7–11%; GrimAge +0.7–1.5 yrs; look tired/less healthy | Strong–Moderate |
| Chronic stress | HRV ↓, RHR ↑, sleep ↓, BP ↑; telomeres/epigenetic age older | Moderate |
| Alcohol | Same-night HRV ↓, RHR ↑, sleep ↓ for 1–3 days; BP ↑ in heavy drinkers | Strong (wearable + trials) |
| Altitude >1,500 m | HRV ↓, RHR ↑, SpO2 ↓, resp. rate ↑, watch VO2max ↓ for ~3–5+ days | Strong (direction) |
| Heat / dehydration | HR at a given pace ↑, HRV ↓, VO2max estimate ↓ | Moderate |
| Illness onset | RHR ↑, temp ↑, resp. rate ↑, HRV ↓ (often before symptoms) | Moderate |
| ↑ Steps (to ~7–10k) | Mortality ↓ (plateau by age), weight/waist ↓ modestly | Strong (association) |
| ↑ Waist / BMI above ~25 (≥23 Asian) | BP ↑, RHR ↑, HRV ↓, VO2max per kg ↓, sleep apnoea ↑ | Strong |
| Smoking | Biggest driver of older GrimAge and older-looking face | Strong |
| High fasting glucose | Looks older (~0.4 yr per mmol/L), faster aging | Moderate |
| Ultra-processed diet | Weight ↑, CVD death ↑, mental-health outcomes worse | Moderate |
| Age ↑ | HRV ↓ (levels off ~60), VO2max ↓ ~10%/decade (5% if training kept up), HRmax ↓ ~0.7 bpm/yr, systolic BP ↑ | Strong |
| Menstrual luteal phase | Temp ↑, RHR ↑, HRV ↓ (not poor recovery) | Strong (README §3) |

---

## 15. Open questions and evidence gaps

1. **Causality for wearable metrics.** HRV, RHR, steps, sleep regularity all predict mortality, but few RCTs show that *changing the metric* (rather than the behaviour) extends life.
2. **Wearable-specific norms.** Most norms are from ECG or lab tests (Lifelines, FRIEND). Large, published, device-specific age/sex percentiles for overnight PPG HRV are mostly manufacturer data.
3. **Biological-age scores** (WHOOP Age, Oura Cardiovascular Age, Garmin Fitness Age) lack published validation against hard outcomes; consumer epigenetic tests have technical noise of several years.
4. **Cuffless BP** is not clinically validated for tracking change; hypertension alerts miss most cases.
5. **Zone 2 vs high intensity for longevity** — no long RCTs with hard outcomes; Generation 100 hinted at HIIT but was underpowered.
6. **Okinawa/Blue-zone claims** — age validation and secular decline make them weak evidence for specific diets.
7. **Asian and female under-representation** in many wearable validation and VO2max norm datasets (FRIEND is US, mostly white; WHOOP cohorts mostly US).
8. **Perceived-age research** is dominated by Danish/Dutch older adults; generalisation to younger and Asian populations is uncertain.
9. **Alcohol at light doses** — mortality effect contested; wearable effect clear.

---

## 16. Gaps: what current companies are missing

### 16a. Feature comparison (verified where possible, Dec 2026)
Legend: **Yes** / **Partial** / **No** / **Unknown** (= not verified from official docs or 2025–26 reviews; check in-app).

| Feature / gap | WHOOP | Garmin | Apple | Oura | Samsung Galaxy Watch | Google Fitbit / Pixel Watch | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| Shows error/uncertainty ranges on estimates (VO2max, sleep stages, calories) | Partial (BP shown as ranges) | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown |
| Publishes how composite scores are weighted | Partial (Healthspan method paper; Recovery weights not public) | Partial (Firstbeat docs; weights not public) | Partial (Readiness, Sept 2026, Series 12/Ultra 4: activity, vitals, sleep listed; weights not public) | Partial (lists contributors, not weights) | Partial (Energy Score: sleep, stress, activity listed; weights not public) | Partial (Readiness: sleep, HRV, RHR listed; weights not public) | Partial (Nightly Recharge: HR has most influence, breathing least; no numeric weights) | Partial (HybridCharge, May 2026: inputs listed; weighting not disclosed) |
| Readiness/recovery adjusted for menstrual cycle | Partial (cycle insights; not shown to adjust score) | No (Training Readiness doesn't use cycle data; Natural Cycles integration is separate) | None found (Readiness, Sept 2026, lists activity/vitals/sleep only; cycle tracking + temp-based ovulation estimates) | **Yes** (Feb 2025) | None found (Energy Score/cycle docs don't link them) | None found (readiness docs don't mention cycle) | None found (Nightly Recharge docs don't mention cycle) | Unknown |
| HRV judged vs personal baseline | Yes | Yes (HRV Status) | Partial (Vitals outliers; Recovery HRV vs baseline on Series 12/Ultra 4, Sept 2026) | Yes (HRV Balance) | Yes (Vitals: overnight HRV vs 7-night baseline, June 2026) | Yes (readiness) | Yes (Nightly Recharge) | Yes (readiness) |
| HRV metric type | RMSSD | RMSSD | **SDNN** (not comparable) | RMSSD | Unknown | RMSSD | RMSSD | Unknown |
| Illness-style alerts (temp/RHR/resp outliers) | Partial (Health Monitor) | Partial (Health Status: 5 overnight metrics vs baseline, labelled beta; History view added mid-2026; not framed as illness alert) | Partial (Vitals outliers) | Yes (Symptom Radar) | Partial (Vitals flags shifts in 5 overnight metrics, June 2026; not framed as illness) | Partial (skin-temp out-of-range) | Unknown | Unknown |
| Behaviour-impact analysis (e.g., alcohol) | Yes (Journal → Recovery, mainly next day) | Partial (Lifestyle Logging, weeks of data) | No | Partial (tags) | Unknown | Unknown | Unknown | Partial (LifeLoad factors adjust HybridCharge, May 2026; no per-behaviour impact report found) |
| Multi-day (2–3 day) alcohol/illness carry-over modelled | Unknown | Unknown | No | Unknown | Unknown | Unknown | Unknown | Unknown |
| Altitude/heat adjustment of fitness metrics | Unknown | **Yes** (heat & altitude acclimation) | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown |
| VO2max estimate | Yes | Yes (run/ride, ~5–8% error) | Yes (Cardio Fitness) | Yes (Cardio Capacity walk test; automatic VO2max from GPS walks/runs in Oura Labs, Oct 2026) | Yes (from runs) | Yes (Cardio Fitness score) | Yes (fitness/running tests) | Yes |
| Sleep regularity/consistency metric | Yes | Yes (Sleep Consistency + Sleep Alignment: Venu 4 Sept 2025, Fenix 8/FR 570/970 Feb 2026; newer models only) | Partial (bedtime in Sleep Score) | Yes (Sleep Regularity Readiness contributor, past 2 weeks) | Yes (Sleep Balance includes regularity, Oct 2026; plus Bedtime Guidance) | Partial (sleep consistency via Premium Coach, May 2026) | Partial (SleepWise compares sleep timing with internal rhythm; no regularity score) | Unknown |
| Cuffless BP | Yes (MG; cuff calibration; estimates) | No (sells a cuff) | Partial (hypertension alerts only, no numbers) | No | Yes (calibrate with cuff every 28 days; region-limited) | Partial (monthly BP *trends*, Pixel Watch 3–5, Sept 2026; no cuff; wellness only, not a prescreener) | No | Partial (Balance 2: on-demand estimate, cuff calibration ~monthly, select countries) |
| On-demand ECG | Yes (MG) | Yes (select models) | Yes | No | Yes | Yes | Partial (Elixir ECG for fitness tests, not medical) | Unknown |
| Biological-age score | Yes (WHOOP Age, Pace of Aging) | Yes (Fitness Age) | Yes (Health Age in Longevity tab, iOS 27.3, Dec 2026; uses VO2max, RHR, sleep, HRV + optional labs) | Partial (Cardiovascular Age) | None found (AGEs Index is a glycation marker, not an age score) | Unknown | Unknown | Unknown |
| Ethnicity-specific (Asian) BMI cut-offs | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown |
| Third-party data access (API/SDK) | Yes (developer API) | Yes (Connect developer program) | Partial (HealthKit, on-device only) | Yes (API v2) | Partial (Health Data SDK, on-device) | Yes (Web API; moving to Google Health) | Yes (AccessLink) | Partial (syncs to Apple Health/Google; limited) |

**Table sources:** WHOOP 2025 launches (manufacturer): https://www.whoop.com/thelocker/everything-whoop-launched-in-2025 · WHOOP Healthspan white paper: https://bengreenfieldlife.com/wp-content/uploads/2025/09/WHOOP_2025_White_Paper_Healthspan.pdf.pdf · Garmin Health Status & Lifestyle Logging (DC Rainmaker, Sept 2025): https://www.dcrainmaker.com/2025/09/lifestyle-logging-journaling-health-status-vs-whoop-everything.html · Garmin heat/altitude acclimation (manual): https://www8.garmin.com/manuals/webhelp/GUID-0221611A-992D-495E-8DED-1DD448F7A066/EN-US/GUID-70386BCC-5682-4C5C-9A87-C32AF9B6473B.html · Garmin VO2max method/accuracy (the5krunner, Dec 2026): https://the5krunner.com/2026/12/13/garmin-vo2-max-accuracy/ · Apple watchOS 26 (MacRumors): https://www.macrumors.com/guide/watchos-26-new-features/ ; Apple watchOS 26 support: https://support.apple.com/123002 · Oura cycle-aware Readiness (TechRadar, Feb 2025): https://www.techradar.com/health-fitness/oura-ring-unveils-big-readiness-score-upgrade-that-accounts-for-menstrual-cycles · Oura Cardiovascular Age & Cardio Capacity: https://www.mobihealthnews.com/news/oura-smart-ring-company-extends-heart-health-capabilities · Samsung Galaxy Watch8 health features: https://www.samsung.com/uk/support/mobile-devices/health-features-on-the-galaxy-watch8-and-watch8-classic/ ; Samsung BP calibration: https://www.samsung.com/us/support/answer/ANS10010530/ · Google Pixel Watch 4: https://blog.google/products/pixel/pixel-watch-4/ · Polar Grit X2 Pro (TechRadar): https://www.techradar.com/health-fitness/fitness-trackers/polar-grit-x2-pro-review · Amazfit Balance 2 (Wareable): https://www.wareable.com/smartwatches/amazfit-balance-2-review-tipping-the-scales
· Oura Symptom Radar: https://www.wareable.com/wearable-tech/oura-symptom-radar-launch · WHOOP Health Monitor (manufacturer): https://www.whoop.com/ae/en/thelocker/health-monitor-feature/ · Garmin Fitness Age (manual): https://www8.garmin.com/manuals/webhelp/forerunner945/EN-US/GUID-A52C695F-A924-4421-B2F9-49C8BDEF65AE.html · Apple Vitals app: https://support.apple.com/120142
· *Re-check, Dec 2026:* Garmin Training Readiness vs cycle (the5krunner, May 2026): https://the5krunner.com/2026/05/21/cycle-synced-running-garmin/ · Garmin Sleep Consistency/Alignment: https://the5krunner.com/garmin-features/sleep/sleep-alignment/ ; Venu 4 (Wareable): https://www.wareable.com/garmin/garmin-venu-4-official-announcement-new-features-price-design · Garmin Health Status (T3, Nov 2025): https://www.t3.com/active/fitness-trackers/garmin-health-status-rollout ; Health Status History (the5krunner Q2 2026): https://the5krunner.com/2026/06/02/garmin-q2-2026-feature-update/ · Apple Readiness: https://support.apple.com/en-ie/128112 ; Apple Sept 2026 newsroom: https://apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/ ; Apple Health app now available (Dec 2026): https://apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available · Oura Sleep Regularity: https://ouraring.com/blog/sleep-consistency/ ; Oura automatic VO2max: https://the5krunner.com/2026/10/20/quick-read-oura-adds-cardio-effort-and-automatic-vo2-max/ · Samsung Health June 2026 (Vitals, AGEs): https://news.samsung.com/us/samsung-health-app-evolves-with-ai-powered-proactive-intelligence-to-help-users-stay-ahead-of-their-health/ ; Samsung Vitals support: https://www.samsung.com/us/support/answer/ANS10013280/ ; Samsung Sleep Balance (9to5Google, Oct 2026): https://9to5google.com/2026/10/14/samsung-rolling-out-major-health-update-with-sleep-running-coach-meal-scanning/ · Google readiness: https://support.google.com/googlehealth/answer/14236710?hl=en ; Google Health app (May 2026): https://blog.google/products-and-platforms/products/google-health/google-health-app/ ; Health Guardian BP trends: https://blog.google/products-and-platforms/products/google-health/health-guardian-features-live/ · Polar Nightly Recharge: https://support.polar.com/uk-en/nightly-recharge-recovery-measurement ; Polar SleepWise: https://support.polar.com/en/polar-sleepwise · Amazfit HybridCharge (the5krunner, May 2026): https://the5krunner.com/2026/05/25/amazfit-hybridcharge-garmin-whoop/ ; Amazfit Balance 2 BP: https://gadgetsandwearables.com/2025/07/24/amazfit-balance-2-blood-pressure/
*Notes:* API row and HRV-type row are from developer documentation/common knowledge and were not re-verified in this pass for Samsung/Amazfit (marked accordingly). Apple Health exports HRV as SDNN. Features change often — recheck before relying on a cell.

### 16b. Ranked gap list

**Critical**
1. **Estimates shown as exact numbers, with no uncertainty.** VO2max (±5–15%), body fat (−2 to −4 kg bias), calories (27–93% error), cuffless BP and sleep stages are displayed as precise values. *Why:* users act on false precision (README §1; §2, §13; Frija-Masson 2021; ESH 2023). *Idea:* show a range/confidence band and a "trust level" label next to every estimate.
2. **Cuffless BP and "no alert" can falsely reassure.** Apple's alerts miss ~59% of undiagnosed hypertension; ESH and 2025 AHA/ACC advise against cuffless devices for accurate measurement. *Why:* hypertension is common and silent (§3). *Idea:* always pair BP features with a prompt to take validated cuff readings; never phrase "no alert" as "normal".
3. **Population norms ignore ethnicity — e.g., Asian BMI cut-offs.** No vendor was verified to apply WHO Asia-Pacific/JASSO/KSSO thresholds (≥23 overweight, ≥25 obese); WHOOP Age uses lean mass but not ethnicity-specific risk. *Why:* Asian adults carry diabetes/CVD risk at lower BMI (WHO 2004; NICE NG246). *Idea:* ask ethnicity optionally and apply matching BMI/waist thresholds plus waist-to-height ratio (<0.5).
4. **No outcome validation for "biological age" scores.** WHOOP Age is validated only cross-sectionally against self-rated health; Garmin Fitness Age and Oura Cardiovascular Age have no published mortality validation. *Why:* users may over-trust "years younger" claims (§9). *Idea:* label as "risk-factor summary, not a measured age", show which input drove the change.

**Important**
5. **Menstrual-cycle adjustment is rare.** Only Oura verified to adjust its readiness score (2025). *Why:* luteal-phase temp/RHR rise and HRV drop look like poor recovery (README §3). *Idea:* cycle-phase-aware baselines for recovery, temperature and HRV in every app.
6. **Sleep regularity is under-used.** SRI predicted mortality independent of duration (HR 1.53 lowest vs median; §4), yet most apps headline duration/stages. *Idea:* show a Sleep Regularity Index from existing sleep/wake data; weight it in sleep scores.
7. **Multi-day carry-over of alcohol, illness and travel isn't modelled.** Effects last 1–3+ days (README §3; §6a altitude HRV only half-recovered by day 5). *Idea:* tag events and show a 3–5-day expected-effect window; annotate baseline instead of penalising.
8. **Altitude and heat context.** Garmin adjusts for heat/altitude; others were not verified. *Why:* altitude drops HRV, SpO2 and VO2max estimates for days (§6). *Idea:* auto-detect elevation/temperature from GPS/weather and suppress false "poor recovery" or "fitness loss" messages.
9. **Max HR from 220 − age.** Individual SD ~10 bpm; 220−age underestimates older adults (§8). *Idea:* detect measured max HR from hard efforts and prompt the user to confirm.
10. **Device HRV not comparable (SDNN vs RMSSD; device MAPE 6–16%).** *Why:* switching devices breaks baselines (README §2.2). *Idea:* label the HRV method and reset/annotate baselines on device change; offer cross-device conversion caveats.
11. **Steps targets fixed at 10,000.** Benefit plateaus ~6–8k (≥60) and ~8–10k (<60) (§7). *Idea:* age-adjusted step goals plus a brisk-cadence (~100+ steps/min) minutes target.

**Nice-to-have**
12. **Long-term RHR/VO2max trend alerts over years** (rising RHR <70→>85 ≈ 1.5× mortality; §6c). *Idea:* annual "trend report" comparing this year with last.
13. **Wearable stress scores presented as mood.** They track arousal, weakly linked to perceived stress (§5). *Idea:* rename to "body arousal/strain"; let users tag context.
14. **Race predictors over-optimistic for marathon** (Riegel ≥10 min too fast for ~half; §12). *Idea:* add weekly-mileage correction and show a time range.
15. **Diet is invisible** to most wearables, though diet quality and UPF are major longevity factors (§11). *Idea:* lightweight diet-quality check-ins (e.g., UPF servings, protein g/kg) rather than calorie counting from inaccurate burn estimates.
