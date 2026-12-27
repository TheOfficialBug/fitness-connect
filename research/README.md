# Fitness Tracker Data — Interpretation Reference for Agents

> **Purpose:** Give an AI agent a grounded, evidence-based reference for reading and reasoning about consumer wearable data (WHOOP, Oura, Garmin, Apple Watch, Fitbit, Polar, etc.).
> **Compiled:** December 2026, from peer-reviewed validation studies, meta-analyses, manufacturer documentation, and user forums. Sources are listed at the end.
> **Scope:** Wellness and training interpretation only. This is **not** medical guidance.

---

## 0. Rules for the agent (read first)

1. **Compare against the user's own baseline, not other people.** HRV, RHR, Strain and Recovery are individual. Never rank a user against population numbers unless asked, and say so when you do.
2. **Use trends, not single days.** Use 7-day rolling averages and judge changes against the user's normal day-to-day variation (see §4).
3. **Weight each metric by how much it can be trusted** (see §1 trust ladder). Don't make strong claims from low-trust metrics such as calories, sleep stages or VO2max estimates.
4. **Look for agreement between metrics.** A signal is stronger when independent metrics move together (e.g., HRV down + RHR up + temperature up).
5. **Composite scores (Recovery, Readiness, Body Battery, Strain, WHOOP Age) are proprietary blends.** Explain them using their inputs; don't treat them as ground truth.
6. **Consider confounders before concluding:** alcohol, illness, menstrual cycle phase, travel or time zones, late meals, heat, a new device or firmware, poor fit or wearing position.
7. **Not medical.** Don't diagnose. For persistent unexplained changes (e.g., RHR well above baseline for several days with a temperature rise, low SpO2, irregular-rhythm alerts), suggest the user see a clinician.
8. **Avoid feeding anxiety.** Fixating on scores can make sleep worse ("orthosomnia"). Frame insights as practical and non-alarmist, and don't push perfect scores.

---

## 1. Trust ladder (how far to rely on each metric)

| Trust | Metric | Notes |
|---|---|---|
| **High** | Heart rate at rest / steady state | Most wrist devices are within ~5% of ECG at rest |
| **High** | Overnight resting heart rate | Strong agreement with ECG (e.g., WHOOP ~3% MAPE) |
| **High** | Sleep timing and total sleep duration | All major devices valid for sleep/wake timing and duration |
| **Moderate** | Overnight HRV (RMSSD) | Good for trends. Device accuracy varies (see §2.2) |
| **Moderate** | Respiratory rate, skin-temperature deviation | Useful as deviation from the user's own baseline |
| **Moderate** | HR during exercise | Worse during fast intensity changes and rhythmic arm motion |
| **Low–Moderate** | Sleep stages (deep/REM/light) | Multi-stage agreement with lab sleep studies only ~50–65% |
| **Low–Moderate** | VO2max estimate | Error ±~6 ml/kg/min common; biased at fitness extremes |
| **Low–Moderate** | SpO2 | Varies widely by device; lots of missing data on some |
| **Low** | Calories / energy expenditure | Best devices off ~27%, worst ~93% |
| **Proprietary** | Recovery, Readiness, Strain, Body Battery, WHOOP Age, BP Insights | Useful for direction; weightings not published |

---

## 2. Metric reference

### 2.1 How the data is produced (three layers)
1. **Raw sensors:** optical green-light heart sensor (PPG), accelerometer, and on newer devices skin temperature and SpO2. WHOOP samples HR + accelerometer at 52 Hz, 24/7.
2. **Derived metrics:** HR, RHR, HRV, respiratory rate, sleep stages, temperature deviation.
3. **Composite scores:** Recovery / Readiness, Strain / Load, Sleep score, longevity scores.
The further a value is from layer 1, the more it should be read as a **trend** rather than a precise number.

### 2.2 Heart Rate Variability (HRV)
- **Definition:** variation in time between consecutive heartbeats. Most wearables report **RMSSD** (ms), a time-domain index mainly reflecting parasympathetic ("rest and digest") activity.
- **Higher than the user's own baseline** generally means good recovery and autonomic balance. **Lower** can mean accumulated load, poor sleep, alcohol, illness or stress.
- **WHOOP method:** HRV is calculated in overlapping 5-minute windows (stepping forward every 30 s) across sleep, with wake periods removed. Windows in likely slow-wave sleep and later in the night are weighted more. (Older WHOOP method: last 5 minutes of the final slow-wave sleep period.)
- **Oura HRV Balance:** compares the 14-day HRV average (recent days weighted more) with the ~3-month average.
- **Device accuracy vs ECG (2025, 536 nights):**
  - Oura Gen 4: CCC 0.99, MAPE ~6.0%
  - Oura Gen 3: CCC 0.97, MAPE ~7.2%
  - WHOOP 4.0: CCC 0.94, MAPE ~8.2%
  - Garmin Fenix 6: CCC 0.87, MAPE ~10.5%
  - Polar Grit X Pro: CCC 0.82, MAPE ~16.3%
- **Natural day-to-day variation:** log-transformed RMSSD (lnRMSSD) normally varies **~3–13%** (coefficient of variation). A single-night change inside this band is likely noise.
- **Exercise:** HRV naturally drops during hard exercise. What matters is how well it rebounds afterward.

### 2.3 Resting Heart Rate (RHR)
- Lowest or average overnight heart rate. Lower (relative to the user's baseline) usually means better recovery or fitness.
- **RHR usually moves opposite to HRV.** When it moves the same way as HRV, interpret carefully (see §3).
- Oura: a lowest heart rate reached in the first half of the night, followed by 6+ hours of sleep, boosts Readiness.

### 2.4 Sleep
- **Reliable:** sleep onset, wake time, total sleep time, consistency.
- **Unreliable:** stage minutes. Multi-stage agreement with a lab sleep study: Apple 53%, Garmin 50%, Polar 51%, Oura 61%, WHOOP 60%. Oura stage sensitivity is ~76–80%; Apple's ranges ~50–86%.
- Agent guidance: base advice on duration, regularity and timing. Mention stages only as rough estimates.

### 2.5 Respiratory rate
- Very stable night to night within a person, so **a deviation from baseline is meaningful** (illness, altitude, alcohol, heavy training).
- WHOOP added it to Recovery because it predicted next-day performance beyond what HRV, RHR and sleep already captured.

### 2.6 Skin temperature
- Reported as a **deviation** from the user's nighttime baseline, not an absolute body temperature.
- Rises with illness. In women it follows the menstrual cycle (higher in the luteal phase, slight dip around ovulation).

### 2.7 SpO2
- Lab results are mixed: some smartwatches meet FDA/ISO accuracy (error <3%) in controlled hypoxia; others vary widely and often fail to record a reading.
- Treat nightly SpO2 as a rough trend. Don't use it to screen for sleep apnea or respiratory disease; refer to a clinician.

### 2.8 Calories / energy expenditure
- The least accurate metric. In the Stanford study of 7 devices, none was accurate: the best was off ~27%, the worst ~93%. Heart rate on the same devices was mostly within 5%.
- Error is affected by body fat percentage and possibly skin tone.
- Agent guidance: don't build nutrition plans on tracker calories without a large margin of error. Use them for comparing day to day, not as an exact total.

### 2.9 VO2max (cardio fitness estimate)
- **Method (Garmin/Firstbeat):** picks the most reliable stretches of each workout and models VO2max from the heart rate–speed relationship.
- **Meta-analysis (14 studies):** estimates from resting data overestimate (bias +2.17 ml/kg/min, limits −13 to +17). Estimates from exercise data are more accurate.
- **Apple Watch (2025):** underestimated by ~6 ml/kg/min on average, MAPE ~13%. Tends to overestimate low-fitness users and underestimate high-fitness users.
- Agent guidance: the trend over months is meaningful; the absolute value is ±~10–15%.

### 2.10 Strain / Training Load
- **WHOOP Strain (0–21):** based on Borg's perceived-exertion scale. Built from time in HR zones (cardiovascular load) plus muscular load (logged strength work). **Logarithmic:** harder to add Strain as it gets higher (e.g., a marathon → ~20.4, a second marathon the same day → ~20.6). Workout Strains don't simply add up to Day Strain.
  - Light 0–9 | Moderate 10–13 | High 14–17 | All out 18–21
  - Personalised to the user's own HR metrics; can't be compared between people. A score of 21 often means wrong HR zones or bad HR data.
- **Garmin Acute Load:** weighted sum of EPOC (excess post-exercise oxygen consumption) over the last several days.
- **Garmin Load Ratio (acute ÷ chronic):** <0.8 low | 0.8–1.4 optimal | ≥2.0 very high. Needs ~2 weeks of data.
- Load is more useful read together with HRV: in one small study (6 CrossFit athletes, 16 weeks), overuse problems rose mainly when a high acute:chronic ratio coincided with a low 7-day HRV average. Treat as a hypothesis; a 2025 study of 5,205 Garmin runners found ACWR itself did not predict injury (see research/what-helps-interventions.md §7).

### 2.11 Recovery / Readiness (composites)
- **WHOOP Recovery (0–100%, green/yellow/red):** inputs are HRV, RHR, sleep performance and respiratory rate. Weighting isn't public. Member average ≈ 58%.
- **Oura Readiness (0–100):** 85–100 optimal, 70–84 good, 60–69 fair, <60 pay attention. Since the December 2026 update the contributors are grouped as:
  - Recovery: HRV Balance, RHR, Time in Recovery State
  - Sleep: Total Sleep, Restorative Sleep, Time Awake, Sleep Fragmentation
  - Body Balance: Body Temperature, Respiratory Rate, Nighttime Breathing
  - (Previous Day Activity, Activity Balance and Sleep Balance were removed as contributors.)
- **Garmin Body Battery:** an energy estimate from HRV/stress and activity. Users report it can miss alcohol effects that WHOOP Recovery catches.
- Agent guidance: when a score seems wrong to the user, break it down into its inputs and show which one moved.

### 2.12 Longevity and cardiac features (WHOOP 5.0 / MG)
- **WHOOP Age / Pace of Aging (Healthspan):** uses 9 biometrics (e.g., sleep duration and consistency, time in HR zones, RHR, steps, lean body mass) and needs ~6 months of data. Blood pressure isn't an input.
- **Blood Pressure Insights:** an estimate, not a cuff measurement. The FDA issued a warning letter in July 2025 and closed it in June 2026 after WHOOP changed the feature. Not for users who are pregnant or on BP medication. Treat it as wellness context only.
- **ECG (MG):** on-demand AFib screening; not for users with pacemakers or other known arrhythmias.

---

## 3. Relationship patterns (interpretation table)

| Pattern | Likely meaning | Agent action |
|---|---|---|
| HRV ↓, RHR ↑ | Stress, insufficient recovery, alcohol, early illness | Suggest lighter day; check journal and confounders |
| HRV ↓, RHR ↓ (well-trained athlete) | Possible "parasympathetic saturation": good adaptation or an effective taper | Don't treat as a red flag on its own; check performance and feel |
| HRV ↑, RHR ↓ | Good recovery / adaptation | Fine for hard training if planned |
| RHR ↑ + skin temp ↑ + resp. rate ↑ (several days) | Possible infection or illness before symptoms | Advise rest; suggest a clinician if symptomatic or persistent |
| Temp and RHR rise in a ~monthly cycle (female user) | Luteal phase of the menstrual cycle, not poor recovery | Adjust expectations; compare with the same phase in past cycles |
| HRV becoming more erratic + 7-day average falling | Sliding toward non-functional overreaching | Recommend reducing load |
| High acute:chronic load + stable HRV | Load is being tolerated | OK to continue with monitoring |
| High acute:chronic load + falling HRV | Higher risk of overreaching or injury | Recommend deload |

**Known effect sizes:**
- **Alcohol:** WHOOP members average ~8% lower Recovery after logging any alcohol. Users report HRV down >10% and RHR up ~3 bpm after even small amounts. Effects can last 1–3 days (up to 4 in one athlete dataset). These are WHOOP's own figures, not independent studies.
- **Illness detection:** smartwatch RHR spikes caught ~63% of COVID-19 cases before symptoms in real time (Stanford). An Oura algorithm flagged COVID ~2.75 days before testing (82% sensitivity, 63% specificity → many false alarms).
- **Menstrual cycle:** temperature and nighttime HR rise in the luteal phase. RMSSD tends to be lower, especially late luteal in younger women. Sleep stages don't change significantly.

---

## 4. Analysis method (recommended pipeline)

Based on Australian Institute of Sport (AIS) HRV guidelines, Plews et al., and Buchheit (2014):

1. **Transform:** `lnRMSSD = ln(RMSSD)`. This evens out how large errors are at different HRV levels.
2. **Smooth:** 7-day rolling mean of lnRMSSD (and of RHR).
3. **Baseline:** rolling 30–60-day mean and SD of daily lnRMSSD.
4. **Normal band (smallest worthwhile change, SWC):** baseline mean ± 0.5 × SD (a common convention). Flag when the 7-day mean is outside the band.
5. **Variability:** 7-day coefficient of variation `CV = SD / mean` of lnRMSSD. A rising CV with a falling mean = warning sign.
6. **Agreement:** cross-check RHR, respiratory rate and temperature deviation before concluding.
7. **Context:** match against training load (acute:chronic), journal entries (alcohol, illness, travel), and cycle phase.
8. **Device change:** reset or annotate the baseline when the user changes device or firmware; accuracy differs between devices.

```python
# minimal sketch
import numpy as np, pandas as pd
df["ln_rmssd"] = np.log(df["hrv_rmssd"])
df["ln7"] = df["ln_rmssd"].rolling(7, min_periods=5).mean()
base = df["ln_rmssd"].rolling(60, min_periods=30)
df["base_mean"], df["base_sd"] = base.mean(), base.std()
df["swc_low"]  = df["base_mean"] - 0.5 * df["base_sd"]
df["swc_high"] = df["base_mean"] + 0.5 * df["base_sd"]
df["cv7"] = df["ln_rmssd"].rolling(7).std() / df["ln_rmssd"].rolling(7).mean()
df["flag_low"] = df["ln7"] < df["swc_low"]
```

---

## 5. What the evidence says about outcomes

- **HRV-guided training vs a fixed plan:** improves HRV itself (SMD ≈ 0.50); any edge for fitness or performance is small (performance SMD ≈ 0.20, not significant). One meta-analysis found no significant benefit; another found a small VO2max benefit (ES ≈ 0.40). Interpretation: worth using, but don't oversell it.
- **Cardiorespiratory fitness:** in 122,007 adults, higher fitness was linked to lower all-cause mortality with no upper limit of benefit (elite vs low HR ≈ 0.20). VO2max trends are worth tracking even though watch estimates are imprecise.
- **Steps:** mortality risk kept falling up to ~6,000–8,000 steps/day (age ≥60) and ~8,000–10,000 (age <60).

---

## 6. User perceptions and pitfalls (from forums)

- Long-term users value **trends over months or years** more than daily scores.
- Common complaints: scores that don't make sense (e.g., more sleep → lower Recovery), low Recovery during deload weeks, "all stick, no carrot" framing, subscription cost, an opaque algorithm.
- Strength: alcohol and illness signals are seen as reliable and motivating.
- **Orthosomnia:** an obsessive pursuit of a perfect sleep score that worsens sleep (e.g., staying in bed longer to improve the numbers, skipping social events). Agent should encourage a healthy relationship with the data and suggest breaks if the user seems stressed by scores.

---

## 7. Default response template for the agent

When the user asks "why is my score X?" or "what should I do today?":
1. State the headline score and **which inputs moved** relative to the 7-day average and baseline.
2. Name the most likely explanation(s), checking confounders in §0.6.
3. Give confidence based on the trust ladder in §1.
4. Give one practical recommendation (train / modify / rest / sleep earlier).
5. If anything is persistent and unexplained or health-related, suggest a clinician without being alarmist.

---

## 8. Sources

**Validation and accuracy**
- Dial et al. 2025, *Physiological Reports* — Nocturnal RHR and HRV in 5 wearables vs ECG: https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097
- Stone et al. 2021, *Frontiers in Sports and Active Living* — Accuracy of commercial HR/HRV technologies: https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2021.585870/full
- Bellenger et al. 2021, *Sensors* — WHOOP PPG HR/HRV vs ECG: https://pmc.ncbi.nlm.nih.gov/articles/PMC8160717
- WHOOP day-to-day variability (Olympic athletes): https://pmc.ncbi.nlm.nih.gov/articles/PMC9505647
- Cao et al. 2022, *JMIR* — Oura HR/HRV vs ECG: https://www.jmir.org/2022/1/e27487/
- Miller et al. 2022, *Sensors* — Six wearables for sleep, HR, HRV: https://pubmed.ncbi.nlm.nih.gov/36016077/
- Robbins et al. 2024, *Sensors* — Oura, Fitbit, Apple vs PSG: https://pubmed.ncbi.nlm.nih.gov/39460013/
- Six wrist sleep trackers vs PSG, *Sleep Advances* 2025: https://academic.oup.com/sleepadvances/article/6/2/zpaf021/8090472
- Shcherbina et al. 2017, *J Pers Med* — HR and energy expenditure accuracy: https://pmc.ncbi.nlm.nih.gov/articles/PMC5491979
- Bent et al. 2020, *npj Digital Medicine* — Sources of optical HR inaccuracy: https://pubmed.ncbi.nlm.nih.gov/32047863/
- Garmin PPG across skin types, *Frontiers in Digital Health* 2025: https://www.frontiersin.org/articles/10.3389/fdgth.2025.1553565/full
- Molina-Garcia et al. 2022, *Sports Medicine* — VO2max wearables meta-analysis: https://link.springer.com/10.1007/s40279-021-01639-y
- Apple Watch VO2max, *PLoS One* 2025: https://pubmed.ncbi.nlm.nih.gov/40373042/
- Apple Watch Series 7 VO2max, *JMIR* 2024: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11325102/
- Smartwatch SpO2 accuracy: https://pmc.ncbi.nlm.nih.gov/articles/PMC10337940 ; https://mdpi.com/1424-8220/25/5/1286

**Physiology, training, outcomes**
- AIS HRV Best Practice Guidelines: https://www.ais.gov.au/__data/assets/pdf_file/0013/1130260/HRV-BPG_FINAL.pdf
- Plews et al. 2012 — HRV in elite triathletes: https://pubmed.ncbi.nlm.nih.gov/22367011/
- Buchheit 2014 — Monitoring training status with HR measures: https://pmc.ncbi.nlm.nih.gov/articles/PMC3936188
- HRV and ACWR injury study: https://pmc.ncbi.nlm.nih.gov/articles/PMC5721172/
- Manresa-Rocamora et al. 2021 — HRV-guided training meta-analysis: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8507742/
- Granero-Gallegos et al. 2020 — HRV-based training and VO2max: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7663087/
- Düking et al. 2021 — HRV-guided endurance training meta-analysis: https://pubmed.ncbi.nlm.nih.gov/34489178/
- Mandsager et al. 2018, *JAMA Netw Open* — Fitness and mortality: https://pmc.ncbi.nlm.nih.gov/articles/PMC6324439
- Paluch et al. 2022, *Lancet Public Health* — Steps and mortality: https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978
- Mishra et al. 2020, *Nature Biomedical Engineering* — Smartwatch COVID detection: https://www.nature.com/articles/s41551-020-00640-6
- Mason et al. 2022, *Sci Rep* — TemPredict (Oura) COVID detection: https://pmc.ncbi.nlm.nih.gov/articles/PMC8891385
- Alzueta et al. 2022 — Menstrual cycle with Oura: https://pmc.ncbi.nlm.nih.gov/articles/PMC9005074
- Goodale et al. 2019, *JMIR* — Wearables and menstrual physiology: https://www.jmir.org/2019/4/e13404/
- Orthosomnia prevalence 2024: https://pmc.ncbi.nlm.nih.gov/articles/PMC11592250/
- Sleep Foundation — Orthosomnia: https://www.sleepfoundation.org/sleep-tracking/orthosomnia

**Manufacturer documentation**
- WHOOP Recovery 101: https://www.whoop.com/us/en/thelocker/how-does-whoop-recovery-work-101/
- WHOOP Strain 101: https://www.whoop.com/au/en/thelocker/how-does-whoop-strain-work-101
- WHOOP Podcast 84 (Recovery algorithm update): https://www.whoop.com/us/en/thelocker/podcast-84-recovery-update/
- WHOOP Podcast 29 (HRV): https://www.whoop.com/us/en/the-locker/podcast-29-heart-rate-variability-hrv/
- WHOOP HRV windowing (community staff reply): https://www.community.whoop.com/t/hrv-extreme-spikes/6472
- WHOOP Research FAQ (sampling, sleep staging): https://www.sensorlab.arizona.edu/sites/default/files/2023-05/WHOOP%20Unite%20Research%20FAQs_0.pdf
- WHOOP alcohol data: https://www.whoop.com/au/en/thelocker/alcohol-affects-body-hrv-sleep
- WHOOP 5.0 / MG features: https://www.whoop.com/us/en/thelocker/podcast-322-whoop-5-0-and-mg-everything-you-need-to-know/
- FDA warning letter to WHOOP (July 2025): https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/whoop-inc-709755-07142025
- FDA closeout coverage (June 2026): https://www.massdevice.com/fda-closes-warning-letter-whoop-blood-pressure/
- Oura Readiness Contributors: https://support.ouraring.com/hc/en-us/articles/360057791533
- Garmin Acute Load / Load Ratio: https://www8.garmin.com/manuals-apac/webhelp/forerunner970/EN-SG/GUID-5EC24965-C82C-4FEA-8647-313C08B6F7C7-6714.html

**User perception**
- WHOOP Community, TrainerRoad and Slowtwitch forum threads; Wareable long-term WHOOP review: https://www.wareable.com/wearable-tech/why-im-falling-out-of-love-with-whoop-and-the-two-things-it-needs-to-change
