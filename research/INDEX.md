# Health & Fitness Research — Index

*Compiled December 2026 for one person's own understanding (Garmin user). Reference material, not medical advice.*
*Every file opens with "Rules for the agent" and ends with a "Gaps: what current companies are missing" section. Claims carry evidence labels (Strong / Moderate / Weak / Contested) and source links.*
*Three independent fact-check rounds (156 claims checked) are logged in `CHANGELOG.md`.*

---

## 1. Files

Topics are kept separate on purpose. Skin is isolated in its own file.

| File | What it covers |
|---|---|
| `README.md` | **Start here for tracker data.** How wearables measure HR, HRV, sleep, VO2max, calories, strain and recovery; accuracy vs lab tests; how to read trends against your own baseline |
| `health-aging-metrics.md` | HRV, VO2max, blood pressure, sleep, stress, altitude/elevation, steps, heart rate, biological age, perceived age, food patterns, running pace norms, BMI (incl. Asian cut-offs) |
| `what-helps-interventions.md` | Top 15 interventions ranked by evidence × effect size: exercise types, recovery, stress, nutrition, sleep (CBT-I), habits, overtraining |
| `running-performance.md` | Training intensity models, thresholds, running economy, **a trust table for every Garmin running metric**, safe mileage building, race fueling/taper, masters running, HR-zone setup |
| `nutrition-food-habits.md` | Food-group evidence table, macronutrients, seed oils, glucose/CGMs, Japanese/Korean/Mediterranean diets, watch calories vs reality, fueling by training load, guidelines |
| `medicines-supplements.md` | How 28 drugs/substances change tracker readings; 15 supplements with evidence; hype list; "longevity drugs"; drug–exercise interactions |
| `tests-biomarkers.md` | Age-by-age screening table; 18 blood tests with guideline ranges; how hard exercise distorts labs; heart tests (CAC); fitness tests that predict survival; consumer tests |
| `heart-and-endurance-risks.md` | Is there too much exercise; atrial fibrillation in endurance athletes; athlete's heart; sudden cardiac events; heart-rate warning signs; heat, hyponatremia; emergency signs |
| `women-health.md` | Menstrual cycle and readings, cycle features' accuracy, menopause and HRT, pregnancy, RED-S, iron, bone, pelvic floor, PCOS |
| `mind-and-brain.md` | Exercise for depression/anxiety, dementia prevention, sleep and the brain, stress-score validity, mood prediction, tracker anxiety |
| `aging-science-healthspan.md` | Muscle/strength/power loss, bones and joints, falls, senses, healthspan vs lifespan, longevity hype vs evidence, "aging well by decade" table |
| `skin-korea-japan.md` | **Skin only.** Korean and Japanese skin research (23 native-language sources), sun protection, routines, actives, pollution, vitamin D trade-off |
| `company-comparison.md` | **One merged table** comparing WHOOP, Garmin, Apple, Oura, Samsung, Google, Polar, Amazfit across ~50 features; where Garmin is ahead/behind |
| `CHANGELOG.md` | Every fact-check: what was confirmed, corrected, softened or left unverified |

---

## 2. Top 25 findings across all research

**Reading your tracker**
1. **Trend beats the single number.** Overnight HRV naturally varies ~3–13% night to night. Judge it with a 7-day average against your own baseline, never against other people or other devices. (`README`)
2. **Trust ladder:** resting HR and sleep duration are reliable. HRV is moderate. Sleep stages agree with a sleep lab only ~50–61% of the time. **Calories are the weakest**: off ~20–40% per workout, and even the best band was ~27% off. (`README`, `nutrition`)
3. **Most Garmin composite scores have never been independently validated** (Training Readiness, Training Status, Recovery Time, Endurance Score). Garmin's threshold heart rate is usable (±~10 bpm); its threshold *pace* was off 12–26%. The race predictor ran ~5–6% fast in the only independent test. (`running`)
4. **Garmin's stress score showed almost no agreement with how stressed people felt** (781 students, 3 months). It measures body arousal, not mood. (`mind-and-brain`)
5. **Telling people they slept badly makes them feel and perform worse**, whatever they actually slept. Don't let a score set your mood. (`mind-and-brain`)
6. **Alcohol is the biggest everyday distortion in overnight data.** Even low doses raise sleeping HR and lower HRV, and effects can last 1–3 days. No amount was protective in a 107-cohort analysis. (`medicines`, `interventions`)

**Training**
7. **Injury comes from single long-run spikes, not weekly ratios.** A run more than 10% longer than your longest in the past 30 days raised injury rate 1.5–2.3× (5,205 Garmin runners). The acute:chronic load ratio didn't predict injury, and the 10% weekly rule showed no benefit in its trial. No brand warns about spikes. (`running`, `interventions`)
8. **Heart-rate zones from age formulas can be 10–20 bpm wrong.** 208 − 0.7 × age beats 220 − age, but measured max HR or lactate-threshold HR is better. (`running`, `health-aging`)
9. **Intensity is the main lever for VO2max** (HIIT ≈ +5.5 ml/kg/min). "Zone 2 is optimal" is **not** supported by a 2025 review. Training model choice (polarized vs pyramidal) matters little. (`interventions`, `running`)
10. **Strength training is underrated by trackers.** 30–60 min/week is linked to 10–20% lower mortality, and strength programmes cut sports injuries by about two-thirds. Garmin's load metric scores lifting low. (`interventions`)
11. **Each +1 MET of fitness ≈ 13% lower mortality, with no upper limit** in large cohorts (750,000 veterans). The real limit of very high endurance volume is **atrial fibrillation**, mostly in men. (`health-aging`, `heart`)
12. **Recreational running doesn't cause knee or hip arthritis:** 3.5% in recreational runners vs 10.2% in sedentary people. (`aging-science`)

**Health and longevity**
13. **Sleep regularity predicts mortality about as strongly as duration** (least regular sleepers: 53% higher, UK Biobank). Newer Garmins now show Sleep Consistency. (`health-aging`)
14. **Simple function tests predict survival:** grip strength, sit-to-stand, a 10-second one-leg stand, and gait speed (each +0.1 m/s ≈ 12% lower mortality). (`tests`, `aging-science`)
15. **Strength and power fade 2–5× faster than muscle size**, and power fades fastest. After 50, lift fast as well as heavy. It's never too late: frail 90-year-olds gained 174% in strength. (`aging-science`)
16. **Exercise works about as well as therapy for depression** (Cochrane 2026). Walking/jogging, yoga and strength did best. (`mind-and-brain`)
17. **About 45% of dementia is linked to 14 modifiable factors.** Hearing loss and high LDL top the list. (`mind-and-brain`)
18. **Lifestyle can lower blood pressure substantially:** DASH + low sodium about −11.5 mmHg in hypertension; isometric exercise (e.g., wall sits) about −8/−4 mmHg. Cuffless BP and Apple's alert (misses ~59% of undiagnosed cases) are not substitutes for a cuff. (`interventions`, `health-aging`)

**Food, medicines, tests**
19. **Food evidence is mostly observational but consistent:** nuts, whole grains, fruit/veg, legumes and fish are linked with lower mortality; processed meat and sugary drinks with higher. Low-carb vs low-fat makes little difference to weight. (`nutrition`)
20. **Protein above ~1.6 g/kg/day adds no further muscle gain;** older adults need ≥1.0–1.2 g/kg. (`interventions`, `nutrition`)
21. **"Eat back your exercise calories" fails:** watch calories are inaccurate and the body compensates for ~28% of extra activity energy. (`nutrition`)
22. **Creatine is the best-supported supplement.** Vitamin D, omega-3 and multivitamins don't prevent heart disease, cancer or death in people who aren't deficient. NMN/NAD+ and senolytics have no human outcome evidence. (`medicines`, `aging-science`)
23. **Hard training makes blood tests look abnormal** (CK, liver enzymes, troponin, creatinine) for days to a week or more. Avoid hard training ~48 h before routine bloods. (`tests`)
24. **Lp(a) should be tested once in every adult** (2024–2026 guidelines). The 2026 US cholesterol guideline brought back LDL targets. (`tests`)

**Skin** (`skin-korea-japan`)
25. **East Asian skin's edge is mostly genetics plus strong sun avoidance**, not 10-step routines (Korean women actually use ~3 products). Daily sunscreen (24% less skin aging in an RCT) and tretinoin are the proven options. The trade-off is widespread vitamin D deficiency in Korea and Japan.

---

## 3. Biggest gaps companies are missing

Cells come from `company-comparison.md` (checked Dec 2026). Key: Yes / Partial / No / NF (searched, none found) / ? (not verified).

| Gap (Critical first) | WHOOP | Garmin | Apple | Oura | Samsung | Google | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| **Critical** | | | | | | | | |
| Shows error ranges on estimates (calories, VO2max, sleep stages) | Partial | ? | NF | ? | ? | ? | ? | ? |
| Single-run spike injury warning | NF | NF | NF | ? | ? | ? | ? | ? |
| Resets baseline when a medication starts/stops | No | No | No | No | No | No | No | No |
| Readiness adjusted for menstrual cycle | Partial | **No** | NF | **Yes** | NF | NF | NF | ? |
| Under-fuelling (RED-S) warning from missed cycles + load | NF | NF | NF | NF | NF | NF | NF | NF |
| Strength/power tracked over months (not just HR load) | Partial | Partial | Partial | Partial | ? | Partial | Partial | Partial |
| Fall-risk / mobility score or guided function tests | ? | NF | **Yes** | ? | ? | ? | ? | ? |
| Exertional red-flag symptom check ("stop and call") | NF | NF | NF | NF | NF | NF | NF | NF |
| **Important** | | | | | | | | |
| Lab ordering / import / lab-aware coaching | Yes | **No** | Yes (US) | Yes (US) | Partial | Partial | NF | NF |
| Medication log | No | **No** | Yes | No | Yes | No | ? | ? |
| Structured insomnia (CBT-I) programme | ? | NF | NF | Partial | Partial | Partial | ? | ? |
| Multi-day alcohol/illness carry-over modelled | ? | ? | No | ? | ? | ? | ? | ? |
| Asian BMI cut-offs | ? | ? | ? | ? | ? | ? | ? | ? |
| Real-time breathing biofeedback | Partial | **No** | ? | ? | ? | ? | Yes | ? |
| Carb/protein targets tied to today's training load | NF | NF | NF | NF | NF | NF | Partial | NF |
| Passive AF screening usable at low athlete heart rates (most tools need ≥50 bpm) | ? | **No** (ECG on demand only) | Partial | ? | ? | Partial | ? | ? |
| Screening reminders by age/sex | No | NF | NF | NF | No | NF | ? | ? |

**Where Garmin is ahead:** the most flexible HR-zone settings; the only brand verified to adjust for heat and altitude; WHO-aligned Intensity Minutes; a validated BP cuff instead of cuffless estimates; Sleep Consistency/Alignment on newer models; an open developer API with no core subscription.

**Ideas you could incorporate yourself** (detail in each file's Gaps section):
- Your own baseline bands with error margins.
- A long-run spike check.
- Medication and alcohol annotations that pause baseline comparisons.
- Measured-HR zones instead of formula zones.
- Simple monthly function tests (grip, sit-to-stand, one-leg stand, gait speed).
- Training-aware timing for blood tests.

---

## 4. Where evidence is thinnest

- Most wearable composite scores (no independent validation).
- Biological-age scores (not validated against actual deaths).
- Stress scores vs cortisol (no studies).
- Longevity drugs in healthy people (no hard-outcome trials).
- Personalised glucose nutrition in healthy people.
- Phase-based menstrual training.
- Women, older adults and darker skin in device validation.
- Native-language Korean/Japanese routine trials.
- Each file's last sections list its own gaps.
