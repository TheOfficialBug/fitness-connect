# Heart & Endurance Risks — Evidence Reference for Agents (Part E)

> **Purpose:** Companion to `README.md` and the other files in `research/`. This file covers only **the heart and the limits of exercise**: whether "too much" endurance exercise exists, atrial fibrillation (AF) in athletes and how wearables detect it, athlete's heart vs disease, sudden cardiac arrest in sport, heart-rate signals worth noticing in wearable data, exercising when ill / after COVID or myocarditis, heat illness, hyponatraemia, and the blood-pressure response to exercise.
> **Does not repeat:** VO2max norms (`health-aging-metrics.md` §2), CAC scoring basics and lab troponin artefacts (`tests-biomarkers.md`), drug–exercise interactions (`medicines-supplements.md` §5), exercise dose for longevity in general (`what-helps-interventions.md`).
> **Compiled:** December 2026 from guidelines (ESC 2020 sports cardiology, ESC 2024 AF, AHA/ACC statements, ACSM consensus statements), meta-analyses, large cohorts and official manufacturer pages.
> **Scope:** Reference material for one person's own understanding. **Not medical advice.**

---

## 0. Rules for the agent (read first)

1. **Emergency first.** If the user describes any of the following, tell them to **call emergency services now** (do not interpret wearable data first):
   - chest pain, pressure or tightness, especially during or right after exercise, or spreading to arm/jaw/back;
   - fainting or near-fainting **during** exercise (fainting during effort is far more worrying than fainting after stopping);
   - a collapse of someone else during sport → call emergency services, start CPR, send someone for an AED (§4);
   - confusion, staggering, or hot dry/flushed skin during exercise in heat (possible heat stroke → cool immediately, §6);
   - confusion, vomiting, severe headache or seizure after a long race in which they drank a lot (possible hyponatraemia, §6);
   - a racing heartbeat (e.g. >150 at rest) with breathlessness, dizziness or chest discomfort.
2. **See a doctor soon (days, not months)** for: a new irregular-rhythm/AF notification, palpitations that start and stop suddenly, unusual breathlessness for the effort, a clear unexplained drop in performance with a rising resting HR, exercise-related light-headedness, a family history of sudden death under ~50, or chest symptoms that have already settled.
3. **Never reassure away symptoms because the data look normal.** A normal watch ECG or a good HRV does not rule out heart disease. Wearables cannot detect blocked arteries, most cardiomyopathies or long-QT reliably.
4. **Never diagnose.** Say "this pattern can be seen with X; a clinician can check with Y."
5. **Use evidence labels:** **Strong** (guidelines + meta-analyses/large cohorts agree), **Moderate** (good cohorts or a few trials), **Weak** (small/cross-sectional/mechanistic), **Contested** (credible studies disagree).
6. **Absolute risk beats relative risk.** Exercise-related sudden cardiac arrest is rare (roughly 0.5–1 per 100,000 marathon starters). Doubling a tiny risk is still a tiny risk; the inactive person carries more total risk than the runner.
7. **Don't feed anxiety.** For most people, the evidence says the benefits of exercise far outweigh the risks, including at high volumes. Raise the limits only when the user's data or symptoms make them relevant.
8. **Athletes are different.** Low resting HR (40s, even 30s at night), large hearts and some ECG changes are normal adaptations in trained endurance athletes; interpret against the person's own training history and baseline (§3, §5).

---

## 1. Is there "too much" exercise? (U-shape vs no ceiling)

### Key findings

| Study | Who | Finding | Notes |
|---|---|---|---|
| **Copenhagen City Heart Study** (Schnohr 2015, JACC) | 1,098 healthy joggers vs 3,950 healthy non-joggers (sedentary subgroup used as reference), followed from 2001 | Light joggers HR **0.22** (0.10–0.47); moderate HR 0.66 (0.32–1.38); **strenuous HR 1.97 (0.48–8.14)** vs sedentary. Best: 1–2.4 h/week, ≤3 times/week, slow/average pace. Authors described a U-shape. | The "strenuous" group was tiny (about 40 people, with only 2 deaths; that's why the CI runs 0.48–8.14). This study gives almost no information about high volume. |
| **Aerobics Center Longitudinal Study** (Lee 2014, JACC) | 55,137 adults, 15-y follow-up | Runners: **30% lower all-cause, 45% lower CV mortality**, ~3 years longer life expectancy. Benefits similar across all quintiles of running time, distance and speed; even <51 min/week or 5–10 min/day helped. | Suggests a **plateau**, not harm: most benefit is at low doses. |
| **NCI pooled cohorts** (Arem 2015, JAMA Intern Med) | ~661,000 adults, 6 cohorts | 1–2× guideline minimum → ~31% lower mortality; 3–5× → ~39% lower (plateau); **≥10× → no extra benefit, but no extra risk.** | Self-reported activity. |
| **Cleveland Clinic treadmill cohort** (Mandsager 2018, JAMA Netw Open) | 122,007 patients with measured treadmill fitness, median 8.4 y | Mortality fell steadily with fitness; **elite (≥97.7th percentile) vs high: HR 0.77**; low vs elite HR **5.04**. No upper limit of benefit found. | Fitness (capacity), not exercise volume. Referred patients, not athletes. |
| **US Veterans** (Kokkinos 2022, JACC) | ~750,000 veterans aged 30–95, median 10.2 y | Each +1 MET → ~14% lower mortality (HR 0.86); **no increased risk at extreme fitness**; lowest risk around 14 METs. | Few women. Measured fitness. |
| **Lee 2022, Circulation** (Nurses' Health Study + Health Professionals Follow-up) | ~116,000 adults, 30 y, 47,596 deaths | Meeting the vigorous guideline (75–149 min/wk) vs none: all-cause **HR 0.81**, CV HR 0.69. Going to 2–4× the minimum added only **2–4% (vigorous) / 3–13% (moderate)** lower mortality vs guideline-meeters. Above ~300 min/wk vigorous or ~600 min/wk moderate: **no clear further benefit and no harm.** | Activity re-measured up to 15 times over decades — the best long-term exposure data available. |
| **Tour de France riders** (Marijon 2013, Eur Heart J) | 786 French Tour participants 1947–2012 | **41% lower mortality** than French men (SMR 0.59), including lower CV death (SMR 0.67). | Healthy-athlete selection; doping era not separable. |

### Interpretation for the agent
- **Mortality: no credible ceiling.** Large cohorts consistently show a **reverse-J / plateau** curve: steep benefit from inactive → modest activity, flattening above ~3–5× guidelines, with no rise in mortality at the top. The Copenhagen U-shape came from a very small strenuous group and is not reproduced by larger data. **Evidence: Strong** for benefit plateau; **Contested → leaning no** for harm at the top end.
- **But specific heart conditions do rise at very high lifelong volumes** in some groups: **AF** (§2), **coronary calcium/plaque** (§3, mostly calcified, and without the expected excess mortality), and **myocardial fibrosis** (§3). These are the real "limits" questions, not all-cause death.
- **Fitness vs volume:** studies of measured fitness (Mandsager, Kokkinos) cannot test harm from training *volume*: very fit people with high volumes and very fit people with modest volumes are mixed together.
- **Practical frame:** the dose with most of the benefit is ~150–300 min/week moderate or 75–150 min vigorous; more is fine for those who enjoy it and feel well, provided warning symptoms (§0, §4) are taken seriously.

**Evidence label:** Plateau of benefit — **Strong**. Excess mortality at extreme volumes — **Contested (larger data say no)**. Excess AF/CAC in lifelong endurance men — **Moderate** (§2–3).

### Sources
- Schnohr 2015, Copenhagen joggers: https://doi.org/10.1016/j.jacc.2014.11.023 (ACC summary: https://www.acc.org/latest-in-cardiology/articles/2015/02/02/16/31/study-shows-leisure-jogging-associated-with-lowest-mortality-risk)
- Lee 2014, running and mortality: https://pmc.ncbi.nlm.nih.gov/articles/PMC4131752/
- Arem 2015, pooled cohorts: https://pmc.ncbi.nlm.nih.gov/articles/PMC4451435/ ; NCI release: https://www.cancer.gov/news-events/press-releases/2015/peak-longevity-physical-activity
- Mandsager 2018: https://pmc.ncbi.nlm.nih.gov/articles/PMC6324439/
- Kokkinos 2022 (TCTMD summary): https://www.tctmd.com/news/cardiorespiratory-fitness-key-longevity-regardless-age-sex-and-race
- Lee DH 2022, Circulation: https://doi.org/10.1161/CIRCULATIONAHA.121.058162
- Marijon 2013, Tour de France: https://doi.org/10.1093/eurheartj/eht347

---
## 2. Atrial fibrillation (AF) in endurance athletes — and how wearables detect it

### 2a. Risk by volume and sex

| Study | Who | Finding |
|---|---|---|
| **Newman 2021 meta-analysis** (Br J Sports Med) | Athletes vs non-athlete controls, studies 1990–2020 | Athletes: **OR 2.46** (1.73–3.51) for AF. Higher in **mixed sports** than pure endurance and in **athletes <55 y**. |
| **Vasaloppet, Andersen 2013** (Eur Heart J) | 52,755 cross-country skiers (90 km race) | ≥5 completed races vs 1: AF **HR 1.29**, bradyarrhythmias HR 2.10; fastest finishers: any arrhythmia HR 1.30. **No link with ventricular arrhythmias/cardiac arrest.** |
| **Vasaloppet, Svedberg 2019** (Circulation) | 208,654 skiers vs 527,448 non-skiers | **Women skiers: AF HR 0.55** (lower); **men: HR 0.98** (same as non-skiers), but highest in men with most races/fastest times. All skiers: **stroke HR 0.64**; skiers who developed AF had lower stroke and death than non-skiers with AF. |
| **Calvo 2016** (Europace, case-control, 115 lone-AF patients) | Lifetime hours of high-intensity endurance training | **≥2,000 lifetime hours → OR 3.88** vs sedentary; **<2,000 h → OR 0.38 (protective)** — a U-shape. Tall stature, waist size and sleep apnoea were also risk factors. |
| **Mohanty 2016 meta-analysis** (22 studies, 656,750 people) | By sex and intensity | Sedentary → higher AF in both sexes. **Women: vigorous exercise 28% lower AF**. **Men: vigorous exercise OR 3.30** (higher). |
| **UK Biobank, Elliott 2020** (Eur Heart J) | 402,406 adults, self-report | Activity linked to **lower** AF (women HR 0.85 at 1,500 vs 0 MET-min/wk; men 0.90) and lower ventricular arrhythmias. |
| **Former world-class rowers, 2025** (Eur Heart J) | 121 rowers aged 45–80 vs UK Biobank controls | AF in **21.5% vs 3.2%** (prevalence ratio 6.8); incident AF HR 2.8; **stroke 3.3% vs 1.1%**. Not explained by cardiomyopathy genes; a high AF polygenic score added risk. |
| **2026 review on women** (Eur J Appl Physiol) | Narrative synthesis | J-shaped curve in both sexes; women appear to tolerate higher volumes (estimated up to ~10–12 h/week of moderate-vigorous endurance training) before AF risk rises; elite women may still be at higher risk. |

**Interpretation**
- **Moderate amounts of exercise lower AF risk; very high lifelong endurance volumes raise it, mainly in men.** The rough threshold signals are ≥2,000 lifetime hours of intense endurance training (case-control) or many years of high-volume racing. **Evidence: Moderate** (consistent direction; mostly observational; volume poorly measured).
- **Women: risk usually lower with endurance exercise;** the very top elite end is less clear. **Evidence: Moderate** for "lower or neutral"; **Weak** for elite women.
- **Mechanisms (Moderate/Weak):** atrial enlargement, high vagal tone, atrial fibrosis/inflammation, plus non-exercise co-factors common in older male athletes (tall stature, alcohol, sleep apnoea, hypertension, genetics).
- **Stroke:** athletes with AF probably have lower stroke risk than inactive people with AF (Vasaloppet), but the rower cohort shows stroke still happens. Anticoagulation decisions follow the same risk scores as everyone else (CHA₂DS₂-VA in ESC 2024).
- **Treatment notes for athletes (guideline-level, for context only):** ESC 2020 sports cardiology notes that a few months of reduced training can be tried, rate-control drugs (beta-blockers) are often poorly tolerated by athletes, and catheter ablation is a reasonable first-line option for athletes who want to keep competing. Decide with a cardiologist.

### 2b. How wearables detect AF

Two technologies:
1. **Passive PPG irregular-rhythm notifications** (optical sensor checks pulse regularity in the background, usually when still/asleep).
2. **On-demand single-lead ECG** (30 s; finger on crown/bezel/clasp). The ESC 2024 AF guideline accepts a **≥30 s single-lead ECG reviewed by a physician** as enough to diagnose AF — a watch *notification* alone is not.

| Study | Size | Key numbers |
|---|---|---|
| **Apple Heart Study** (Perez 2019, NEJM) | 419,297 people, median 117 days | **0.52%** got an irregular-pulse notification (3.1% of ≥65s). Of those who wore an ECG patch (applied ~13 days later), **34% had AF** on the patch. When a notification occurred *while* the patch was on, **PPV 0.84** for concurrent AF. |
| **Fitbit Heart Study** (Lubitz 2022, Circulation) | 455,699 people, median ~122 days | **1%** got a detection (4% of ≥65s). **32% had AF** on a 1-week patch; a detection during patch wear had **PPV 98.2%** for concurrent AF. |
| **Fitbit follow-up** (2025, Circ Arrhythm Electrophysiol) | 1,057 notified people | 57% had another detection within 3 months. Diagnostic yield for AF after a notification: one 10-s ECG **7.6%**; twice-daily 30-s ECGs for a week 19%; 24-h Holter 17%; **1-week patch 32%; 2-week 47%; 4-week 61%.** |
| **Garmin ECG app** (FDA 510(k) K221774; Garmin data, not peer-reviewed) | ~590 subjects | Of classifiable recordings: AF sensitivity ~99.5%, sinus specificity ~100%; **~11.5% inconclusive.** Cannot classify AF **below 50 or above 120 bpm.** On-demand only; **no passive AF scanning** on Garmin. |
| **WHOOP Heart Screener** (5.0/MG) | Manufacturer | 30-s ECG via clasp; Normal/AF/Low/High/Inconclusive; flags HR <50 or >100 as outside range. WHOOP's launch page also lists irregular heart rhythm notifications. |

**Key implications**
- **Most notifications are not false alarms in the simple sense:** in both big studies, when the watch fired again while an ECG patch was on, the patient was almost always in AF. The low "34%/32%" reflects **paroxysmal AF** (comes and goes) plus a short or late follow-up — a negative 1-week patch does **not** exclude AF. **Evidence: Strong.**
- **A single negative 30-s watch ECG after a notification catches only ~8%** of eventual AF diagnoses. Repeat ECGs when symptoms occur, or ask for a longer monitor (2–4 weeks). **Evidence: Moderate (one large study).**
- **Athlete-specific pitfalls (Moderate/Weak):**
  - Many watch ECG apps **cannot classify AF when HR is <50 bpm** (Garmin 50–120 bpm, WHOOP flags <50, Apple ECG also requires ≥50 bpm) → fit athletes at rest often get "inconclusive/low HR". Record after a few minutes of light movement or while sitting up (HR 50–100).
  - **Ectopic beats (PACs/PVCs), sinus arrhythmia and second-degree heart block at night** are common in trained people and can trigger PPG irregular-rhythm algorithms.
  - PPG notifications are validated in people **≥22 years without known AF**; not designed for those already diagnosed (Apple's "AFib History" is the exception — it estimates burden in diagnosed users).
- **Screening benefit is unproven:** detecting more AF with wearables has not yet been shown to prevent strokes (trials ongoing). **Evidence: Contested/unknown.**

### 2c. What to do with an AF/irregular-rhythm alert (reference flow)

1. **Symptoms now?** Chest pain, fainting, severe breathlessness, very fast HR with dizziness, or stroke signs (face droop, arm weakness, speech trouble) → **emergency services.**
2. **No symptoms:** take a watch ECG (if available) at rest with HR 50–100; save/export the PDF. Repeat when you feel palpitations.
3. **Book a GP/cardiology visit within days to a couple of weeks.** Bring the ECG PDFs and the notification history. Expect: 12-lead ECG, possibly a 1–4-week patch monitor, echocardiogram, thyroid tests, BP check, sleep-apnoea questions.
4. **Until reviewed:** it's reasonable to avoid very hard/long sessions and alcohol binges (common AF trigger); don't stop or start medicines on your own.
5. **If AF is confirmed:** stroke-risk scoring decides blood thinners — fitness doesn't exempt you.

**Evidence label for the flow:** Guideline-based (ESC 2024 AF) — **Strong** for "confirm with ECG; assess stroke risk"; the timeline details are pragmatic.

### Sources
- Newman 2021 meta-analysis: https://doi.org/10.1136/bjsports-2021-103994
- Andersen 2013, Vasaloppet: https://doi.org/10.1093/eurheartj/eht188
- Svedberg 2019, Vasaloppet sex differences: https://doi.org/10.1161/CIRCULATIONAHA.118.039461
- Calvo 2016, lifetime hours: https://pmc.ncbi.nlm.nih.gov/articles/PMC4739323/
- Mohanty 2016 meta-analysis: https://doi.org/10.1111/jce.13023
- Elliott 2020, UK Biobank: https://doi.org/10.1093/eurheartj/ehz897
- Former rowers 2025: https://pmc.ncbi.nlm.nih.gov/articles/PMC12702572/
- AF in women endurance athletes, 2026 review: https://pmc.ncbi.nlm.nih.gov/articles/PMC13751558/
- Apple Heart Study: https://pmc.ncbi.nlm.nih.gov/articles/PMC8112605/
- Fitbit Heart Study: https://pmc.ncbi.nlm.nih.gov/articles/PMC9640290/ ; recurrence/diagnostic yield 2025: https://pmc.ncbi.nlm.nih.gov/articles/PMC12263307/
- Garmin ECG app summary (FDA K221774 numbers): https://the5krunner.com/garmin-features/health/ecg/ ; Garmin blog: https://www.garmin.com/en-SG/blog/garmin-ecg-app-helps-discover-afib-condition/
- WHOOP Heart Screener: https://www.whoop.com/us/en/thelocker/heart-screener ; WHOOP 5.0/MG launch: https://www.whoop.com/us/en/press-center/whoop-unveils-5.0-MG/
- 2024 ESC AF guideline: https://doi.org/10.1093/eurheartj/ehae176
- 2020 ESC sports cardiology guideline (Pelliccia et al.): https://doi.org/10.1093/eurheartj/ehaa605

---
## 3. Athlete's heart vs cardiomyopathy; coronary calcium, fibrosis and troponin in masters athletes

### 3a. Athlete's heart vs disease

**Normal adaptations in trained endurance athletes** (ESC 2020; International ECG criteria): larger LV and RV cavities, mildly thicker walls, larger atria, resting sinus bradycardia (≥30 bpm), sinus arrhythmia, first-degree AV block, Mobitz I (Wenckebach) block at night, early repolarisation, isolated QRS-voltage criteria for LVH.

**Grey zone vs disease (key numbers)**
- **Pelliccia 1991 (NEJM, 947 elite athletes):** only **1.7%** had LV wall ≥13 mm (almost all rowers/canoeists/cyclists), always with an enlarged cavity; maximum seen 16 mm. **A wall >16 mm with a small/normal cavity suggests hypertrophic cardiomyopathy (HCM).** **Evidence: Strong** (classic, widely replicated).
- **Ethnicity (Basavarajaiah 2008, JACC):** **18% of Black male athletes vs 4% of white** had wall >12 mm; 3% of Black athletes ≥15 mm. Applying white-athlete cut-offs risks false HCM diagnoses in Black athletes. **Evidence: Strong.**
- **Women** rarely exceed 11–12 mm; thicker walls in a female athlete deserve investigation. **Evidence: Moderate.**
- **Features that point to disease, not adaptation** (ESC 2020): T-wave inversion beyond V1–V4 in non-Black athletes or in lateral/inferior leads, pathological Q waves, ST depression, LBBB, ventricular arrhythmias increasing with effort, small LV cavity with thick walls, abnormal diastolic function, patchy mid-wall LGE on MRI, low peak VO2 for the training level, and **no regression after 6–12 weeks of detraining.**
- **What wearables can and can't do:** a watch cannot tell athlete's heart from cardiomyopathy. A single-lead watch ECG cannot show the 12-lead patterns above. **Evidence: Strong.**

### 3b. Coronary artery calcium (CAC) and plaque in masters endurance athletes

| Study | Who | Finding |
|---|---|---|
| **MARC (Aengevaeren 2017, Circulation)** | 284 men aged ~55, lifelong exercise history | >2,000 MET-min/wk vs <1,000: CAC present **68% vs 43%** (adj. OR 3.2), plaque **77% vs 56%**. Very vigorous (≥9 MET) exercise linked to CAC. But the most active had **more calcified (more stable) plaques and fewer mixed plaques**. |
| **Merghani 2017 (Circulation)** | 152 low-risk masters athletes (median 13 marathons) vs 92 controls | Most athletes (60%) and controls (63%) had CAC = 0. Male athletes: **plaque 44% vs 22%**; only male athletes had CAC ≥300 (11%) or ≥50% stenosis (7.5%). Athletes' plaques were mostly calcified (73%); controls' mostly mixed. Years of training predicted high CAC. **14% of male athletes had LGE (scar) on MRI; none of the controls.** |
| **Cooper Center (DeFina 2019, JAMA Cardiol)** | 21,758 men, ~10 y follow-up | ≥3,000 MET-min/wk → slightly more likely to have CAC ≥100 (RR 1.11), **but no higher mortality**; among men with CAC ≥100, the most active had numerically lower mortality than the least active. |
| **Cooper Center CAC progression (2024, JAMA Cardiol)** | 8,771 men and women, ~7.8 y between scans | **Activity volume was not linked to faster CAC progression** (0.0% per 500 MET-min/wk). |

**Interpretation:** lifelong high-volume endurance men show **more CAC and plaque, but mostly calcified, and no excess mortality in follow-up so far**. CAC is still a real finding: a runner with a high score gets the **same risk-factor management (LDL, BP)** as anyone. Statins raise CAC density (calcify plaque) — another reason scores in athletes are hard to read. **Evidence: Moderate** for "more CAC in lifelong endurance men"; **Moderate** for "not linked to worse survival"; **Weak** for "athlete plaque is benign" (outcome data limited). For CAC basics, see `tests-biomarkers.md`.

### 3c. Myocardial fibrosis (scar on cardiac MRI)
- **Merghani 2017:** LGE in **14%** of male masters athletes vs 0% of controls (about half with a pattern suggesting previous silent infarction).
- **Breuckmann 2009 (Radiology):** LGE in **12% of 102 male marathon runners (50–72 y) vs 4% of controls**.
- **Pattern matters:** small **RV insertion-point** LGE is common and considered benign; **subepicardial/mid-wall LV patchy LGE** (often after myocarditis) is linked to ventricular arrhythmias and sudden death in athletes. A 2025 review reported malignant arrhythmias in ~22% of athletes with that pattern (referred populations — likely overestimates).
- **Evidence:** existence of excess LGE in lifelong male endurance athletes — **Moderate**; prognosis — **Weak/Contested**.

### 3d. Exercise-induced troponin
- High-sensitivity troponin rises above the "heart attack" cut-off in a majority of marathon/ultra finishers and usually normalises in 24–72 h (detail in `tests-biomarkers.md` §3.0). Usually regarded as benign.
- **But (Aengevaeren 2019, Circulation; 725 older walkers, 30–55 km):** the 9% whose post-walk troponin I rose above the 99th percentile had **27% vs 7%** death/major CV events over ~3.6 y (**adj. HR 2.48**). Large rises may flag underlying disease rather than be harmless. **Evidence: Moderate (one cohort, older walkers).**
- **Practical:** troponin after a race is not automatically benign — **chest pain + raised troponin = emergency work-up**, regardless of the race.

### Sources
- ESC 2020 sports cardiology guideline: https://doi.org/10.1093/eurheartj/ehaa605
- International criteria for ECG interpretation in athletes (Sharma/Drezner 2017): https://doi.org/10.1016/j.jacc.2017.01.015
- Pelliccia 1991: https://doi.org/10.1056/NEJM199101313240504
- Basavarajaiah 2008: https://doi.org/10.1016/j.jacc.2007.12.061
- Aengevaeren 2017 (MARC): https://doi.org/10.1161/CIRCULATIONAHA.117.027834
- Merghani 2017: https://doi.org/10.1161/CIRCULATIONAHA.116.026964
- DeFina 2019: https://pmc.ncbi.nlm.nih.gov/articles/PMC6439619/
- CAC progression 2024: https://pmc.ncbi.nlm.nih.gov/articles/PMC11097096/
- Breuckmann 2009 (marathon LGE): https://doi.org/10.1148/radiol.2511081118
- Fibrosis in athletes review 2025: https://pmc.ncbi.nlm.nih.gov/articles/PMC12650245/
- Aengevaeren 2019 troponin: https://doi.org/10.1161/CIRCULATIONAHA.119.041627

---
## 4. Sudden cardiac arrest/death (SCA/SCD) in sport

### 4a. How common is it?

| Setting | Numbers | Source |
|---|---|---|
| **US marathons & half-marathons 2010–2023** | 29.3 million finishers, 176 cardiac arrests → **0.54 per 100,000** (unchanged from 2000–09). **Deaths fell to 0.20 per 100,000** (from 0.39); case-fatality **34% vs 71%** before. Men 1.12 vs women 0.19 per 100,000; marathon 1.04 vs half 0.47. Leading known cause: **coronary artery disease** (not HCM, as in the 2000s). Faster CPR and a shockable initial rhythm predicted survival. | Kim 2025, JAMA |
| **France, general population 10–75 y** | Sports-related sudden death **4.6 per million per year** (sensitivity analyses 5–17); **>90% in recreational sport**, mean age 46, **95% men**; 93% witnessed but **bystander CPR in only 31%**; survival 15.7%. CPR (OR 3.7) and early defibrillation (OR 3.7) strongest survival predictors. | Marijon 2011, Circulation |
| **US NCAA college athletes 2002–2022** | 143 SCDs; **1 in 63,682 athlete-years**, falling over time (IRR 0.71 per 5 y). Black athletes 1 in 26,704; **Division I male basketball 1 in 8,188** (>1 in 2,000 over a 4-year career). Causes where known: **autopsy-negative sudden unexplained death 19.5%**, idiopathic LVH/possible cardiomyopathy 16.9%, HCM 12.7%. | Petek 2023/24, Circulation |
| **Competitive athletes, sex differences (meta-analysis, 16 studies)** | Males **1.42** vs females **0.32 per 100,000 athlete-years** (IRR ~5.5). HCM the top cause in men (45%), coronary artery anomalies in women (33%). | Sports Med 2025 |
| **Catalonia, sports-related sudden death autopsies 2019–21** | 156 cases, 98.7% male, mean age 56, 40% cycling; **coronary artery disease the leading cause**; no myocarditis cases after COVID. | Med Sci Sports Exerc 2025 |

**Causes by age (summary — Strong):**
- **≥35 years:** coronary artery disease dominates (plaque rupture triggered by exertion).
- **<35 years:** inherited/structural conditions — HCM, arrhythmogenic cardiomyopathy, coronary artery anomalies, myocarditis, channelopathies (long QT, Brugada, CPVT), Wolff-Parkinson-White, plus a large share of **autopsy-negative (likely electrical) deaths**; commotio cordis (blow to the chest) in contact sports.

### 4b. Warning symptoms (do not train through these)
- **Half of people have warning signs.** In 839 sudden cardiac arrests at ages 35–65 (Oregon), **51% had symptoms in the preceding 4 weeks** (mainly chest pain and breathlessness), usually recurring in the last 24 h. Only 19% called emergency services; **survival was 32% if they called vs 6% if they didn't.** (Marijon 2016, Ann Intern Med.) **Evidence: Moderate.**
- Red flags in sport (ESC/AHA consensus): **exertional chest pain or pressure; fainting during exercise; palpitations with dizziness; disproportionate breathlessness or a sudden, unexplained drop in performance; seizure-like episode during exercise; family history of sudden death <50 or inherited heart disease.**
- In the marathon data, several arrests happen in the **final part of the race** — don't "push through" chest symptoms to the finish.

### 4c. Pre-participation screening: ECG or not?

| Position | Detail | Evidence |
|---|---|---|
| **Italy (mandatory ECG since 1982)** | Veneto: athlete SCD fell **89%** (3.6 → 0.4 per 100,000 person-years, 1979–2004) while unscreened non-athletes didn't change (Corrado 2006, JAMA). | Moderate (before/after, one region) |
| **Israel (mandatory ECG since 1997)** | No measurable fall in athlete sudden death after screening was introduced (Steinvil 2011, JACC). | Moderate |
| **US Minnesota vs Veneto** | Similar low SCD rates with or without ECG screening (Maron 2009). | Weak–Moderate |
| **English adolescent footballers (Malhotra 2018, NEJM)** | 11,168 players screened with ECG + echo; 0.38% had conditions linked to SCD. Of 8 later cardiac deaths, **6 had normal screening** (mostly cardiomyopathies that developed later). | Moderate |
| **ESC 2020 / European practice** | Supports ECG-inclusive screening of competitive athletes, read with the **International Criteria** (which cut false positives to a few %). | Guideline |
| **AHA/ACC (2014–15)** | 14-element history + physical; **no mandatory mass ECG** (cost, false positives, staffing); ECG acceptable in local programmes with expert reading. | Guideline |

**Bottom line:** screening finds some at-risk people but misses many (normal tests, later-developing disease, coronary disease in older athletes). **Evidence: Contested.** For a recreational masters athlete, the more useful steps are risk-factor control, CAC/risk assessment where appropriate (`tests-biomarkers.md`), and **acting on symptoms**.

### 4d. CPR and AEDs — the intervention that saves the most lives
- **Bystander CPR and early defibrillation each roughly triple-to-quadruple survival** in sports arrests (France: OR ~3.7 each). **Evidence: Strong.**
- **US high schools with AED programmes:** of 36 on-site arrests, 94% got bystander CPR, 83% a shock, **64% survived** (Drezner 2009). **Evidence: Moderate.**
- **Practical steps (AHA/ERC):** check response and breathing → call emergency services, put phone on speaker → **hard, fast chest compressions (100–120/min, ~5–6 cm deep)** → send someone for the **AED** and follow its voice prompts. A collapsed athlete with gasping (agonal) breaths or brief seizure-like jerks is **in cardiac arrest** — start CPR.
- **Wearable angle:** some devices detect falls/collapse or loss of pulse and can call for help (Google Pixel Watch Loss of Pulse Detection, FDA-cleared 2025 in the US; Apple fall detection; Garmin incident detection during activities). None replaces bystander CPR.

### Sources
- Kim 2025, JAMA race arrests: https://pmc.ncbi.nlm.nih.gov/articles/PMC11955904/
- Kim 2012, NEJM race arrests (2000–2010): https://doi.org/10.1056/NEJMoa1106468
- Marijon 2011, France: https://doi.org/10.1161/CIRCULATIONAHA.110.008979
- Petek 2023/24, NCAA 20-year study: https://pubmed.ncbi.nlm.nih.gov/37955565/ ; ACC summary: https://www.acc.org/latest-in-cardiology/journal-scans/2023/11/20/17/41/sudden-cardiac-death-in
- Sex differences meta-analysis 2025: https://pmc.ncbi.nlm.nih.gov/articles/PMC11985649/
- Catalonia sports deaths 2025: https://doi.org/10.1249/MSS.0000000000003637
- Warning symptoms before SCA (2016): https://pmc.ncbi.nlm.nih.gov/articles/PMC5624713/
- Corrado 2006, Italy screening: https://doi.org/10.1001/jama.296.13.1593
- Steinvil 2011, Israel: https://doi.org/10.1016/j.jacc.2010.10.037
- Maron 2010 US vs Italy comparison: https://doi.org/10.1016/j.amjcard.2009.09.021
- Malhotra 2018, English footballers: https://doi.org/10.1056/NEJMoa1714719
- Drezner 2009, school AEDs: https://doi.org/10.1161/CIRCULATIONAHA.109.855890
- AHA CPR guidance: https://cpr.heart.org/en/resources/cpr-facts-and-stats
- Google Loss of Pulse Detection: https://blog.google/feed/pixel-watch-3-loss-of-pulse-detection-fda/

---
## 5. Heart-rate signals worth noticing in wearable data

> Resting HR norms, HR recovery and max HR are in `health-aging-metrics.md` §8 and README §2.3. This section is about **warning patterns**.

### 5a. Pattern table

| Pattern in the data | Common benign causes | When it deserves attention | Evidence |
|---|---|---|---|
| **Overnight/resting HR up ≥5–10 bpm vs own 2–4-week baseline**, often with HRV down, temperature or respiratory rate up | Alcohol, late heavy meal, heat, poor sleep, hard training in the last 1–2 days, travel/altitude, luteal phase, stress, new medication | **Illness:** Fitbit data from 200,000 users tracked state-level flu trends from raised RHR + longer sleep (Radin 2020). In 32 COVID cases, **81% had changes in HR, steps or sleep**, and a real-time alarm on extreme RHR rises would have caught **63% before symptoms** (Mishra 2020). Persistent rise >1–2 weeks without explanation, or with breathlessness, chest pain, palpitations or weight loss → see a doctor (thyroid, anaemia, infection, heart). | Moderate |
| **HR unusually high for an easy pace/power** (e.g. +10–15 bpm on a familiar route) | Heat/humidity, dehydration, poor sleep, caffeine, glycogen depletion, altitude, early illness, accumulated fatigue, **optical sensor error** (cadence lock, loose strap, cold skin) | Cross-check with a chest strap. If repeated over several sessions with fatigue → treat as possible illness/overreaching, go easy. If with chest pain, unusual breathlessness, dizziness → stop and seek care. | Moderate |
| **Cardiac (cardiovascular) drift:** HR creeps up at constant pace/power during long efforts | Normal: rising core temperature, sweat loss → lower stroke volume → HR compensates. In trained cyclists (Montain & Coyle 1992), HR rise scaled almost perfectly with % body-mass lost (r = 0.99); fluid replacement blunted it. | Large drift in cool conditions on an easy session suggests dehydration, heat strain, under-fuelling or low aerobic base. "Aerobic decoupling" <5% (pace:HR) is a coaching heuristic for good aerobic durability — not validated clinically. | Strong (physiology) / Weak (heuristic thresholds) |
| **Sudden jump** in HR during exercise (e.g. 140 → 200+ in seconds), staying high, then **abrupt drop** | Optical sensor artefact (very common) | If confirmed by chest strap or felt as pounding/racing with dizziness → possible **SVT or other arrhythmia**. Stop, record a watch ECG if available, see a doctor. Any collapse → emergency. | Moderate |
| **HR won't rise** normally with effort | Beta-blockers, extreme fatigue, sensor error | New inability to raise HR + breathlessness/fatigue → check for heart-block or sinus-node problems (more common in older lifelong athletes). | Weak–Moderate |
| **Irregular rhythm notification** | Ectopic beats, sinus arrhythmia, motion | See §2c flow. | Strong |
| **High-HR alert at rest** (>100–120 bpm while inactive ≥10 min) | Caffeine, dehydration, fever, anxiety, alcohol hangover, recent exercise not detected | Recurrent or with symptoms; or sudden-onset fast HR (150–250) that starts/stops like a switch → doctor; with chest pain/fainting → emergency. | Moderate |
| **Low-HR alert** (<40 bpm) | **Normal in fit endurance athletes**, especially asleep | See 5b. | Strong |

### 5b. Very low resting HR in athletes — when it's normal

- **International athlete-ECG criteria:** sinus bradycardia **≥30 bpm** at rest, sinus arrhythmia, first-degree AV block, and **Mobitz I (Wenckebach) block** are normal training adaptations in athletes. Overnight values in the high 30s are common in well-trained endurance athletes. **Evidence: Strong.**
- **Not normal / get checked:** HR <30 bpm while awake, pauses ≥3 s while awake, Mobitz II or complete heart block, **or any low HR with symptoms** (dizziness, fainting, unusual fatigue, breathlessness, exercise intolerance). Also: a **new** slow HR without a training explanation, or slow HR that doesn't speed up appropriately with exercise. **Evidence: Strong (guideline-based).**
- **Older lifelong athletes:** bradyarrhythmias rise with racing volume (Vasaloppet: ≥5 races HR 2.10 for bradyarrhythmia) and some veteran athletes need pacemakers. A watch showing slowly falling RHR over years in a non-training older adult is different from a young athlete in heavy training. **Evidence: Moderate.**
- **Device notes:** Apple's low-HR alert can be set to 40 or 50 bpm after ≥10 min inactivity; Garmin lets the user set the low threshold. Fit athletes may need to lower thresholds or turn off low alerts to avoid alert fatigue — but keep symptoms as the guide.

### Sources
- Radin 2020 (Fitbit influenza): https://pmc.ncbi.nlm.nih.gov/articles/PMC8048388/
- Mishra 2020 (pre-symptomatic COVID): https://pmc.ncbi.nlm.nih.gov/articles/PMC9020268/
- Montain & Coyle 1992 (dehydration and drift): https://doi.org/10.1152/jappl.1992.73.4.1340
- International ECG criteria for athletes: https://doi.org/10.1016/j.jacc.2017.01.015
- Andersen 2013 (bradyarrhythmias): https://doi.org/10.1093/eurheartj/eht188
- Apple Watch heart notifications: https://support.apple.com/guide/watch/apde39f5426c/watchos
- Garmin abnormal HR alert: https://www8.garmin.com/manuals/webhelp/forerunner945/EN-US/GUID-A1C8190D-D4D6-4EE4-9B31-87AE009433AA.html

---

## 6. Exercising when sick, after COVID/myocarditis, heat illness and hyponatraemia

### 6a. The "neck check"
- **Above-the-neck symptoms only** (runny nose, congestion, sneezing, mild sore throat), **no fever** → light-to-moderate exercise is usually fine; cut intensity and duration.
- **Below-the-neck or systemic symptoms** (fever, chills, body aches, chest congestion, cough, GI upset, marked fatigue) → **no training.**
- **Why fever matters for the heart:** viral myocarditis is a recognised cause of sudden death in young athletes (8 NCAA SCDs in 2002–22 were attributed to myocarditis). ESC 2020 advises **no intensive exercise during fever or systemic viral illness**.
- **Wearable use:** a raised overnight RHR/temperature with low HRV is a reasonable "take an easy day and look for symptoms" flag. It is not a diagnosis.
- **Evidence:** the neck check is **expert opinion (Weak)**; "no exercise with fever/systemic illness" is **guideline consensus (Moderate)**.

### 6b. After COVID-19
- **Big Ten registry (2021):** of 1,597 college athletes with COVID who got cardiac MRI, **2.3% had myocarditis** (most without symptoms). **ORCCA (2021, 3,018 athletes):** cardiac involvement in **0.7%** when MRI was used only where clinically indicated; adverse events were very rare.
- **ACC 2022 Expert Consensus Decision Pathway (return to play):** no routine cardiac testing is needed for people who recover from mild/moderate COVID **without cardiopulmonary symptoms**. Testing (ECG, troponin, echocardiogram ± MRI) is recommended for **chest pain, breathlessness, palpitations or fainting** — especially when they appear as training resumes. Return gradually after symptoms resolve.
- **Evidence: Strong** (large registries + guideline).

### 6c. After myocarditis (any cause)
- ESC 2020 and AHA/ACC eligibility guidance: **no competitive sport or intensive exercise for 3–6 months**, then return only if the heart's function and biomarkers have normalised and there are no significant arrhythmias on Holter/exercise testing; persistent scar (LGE) warrants individual assessment.
- **Evidence: Moderate** (expert consensus based on observational data).

### 6d. Heat illness (ACSM 2023 expert consensus)
- **Exertional heat stroke = central nervous system dysfunction (confusion, odd behaviour, collapse, seizures, coma) + rectal temperature usually >40 °C.** A medical emergency. Temperature alone doesn't define it; skin may still be sweaty.
- **"Cool first, transport second":** start cooling **on site within minutes** — whole-body **cold-water immersion** is the preferred method (cooling rates >0.15 °C/min desirable); stop around 38–38.5 °C; call emergency services. Only rectal temperature is valid in the field (ear, forehead, oral, armpit readings are not).
- **Heat exhaustion:** inability to keep up exercise because of heat strain/dehydration, core temperature usually <40 °C, **no major CNS dysfunction**; rest, shade, cool, fluids; usually back in 1–2 days.
- **Return after heat stroke:** no exercise for **≥7 days** after release, medical review, then graded return over weeks with heat acclimatisation (full competition typically 2–4 weeks after tolerating sport-specific heat).
- **Risk factors:** unusually hot day for the season, lack of acclimatisation, poor fitness, high BMI, dehydration, **recent illness/fever, diarrhoea**, sleep loss, and **medications** (diuretics, anticholinergics, beta-blockers, antihistamines, antidepressants, stimulants), plus self-imposed pressure to finish.
- **Wearable angle:** heat-acclimation tracking (Garmin) and HR drift help with training load in heat, but **no wearable measures core temperature reliably**; symptoms and behaviour change are the alarms.
- **Evidence: Strong** (consensus + extensive field experience; cold-water immersion survival data from military/race medicine).

### 6e. Exercise-associated hyponatraemia (low blood sodium)
- **Boston Marathon 2002 (Almond 2005, NEJM):** of 488 runners tested at the finish, **13% had hyponatraemia** (Na ≤135) and **0.6% critical** (≤120). Main predictors: **weight gain during the race (OR 4.2)**, **finishing time >4 h (OR 7.4 vs <3:30)**, and BMI extremes; also >3 L fluid and drinking at every mile.
- **Mechanism:** drinking more than you sweat and urinate (often with non-osmotic ADH release). Sports drinks don't prevent it if total volume is excessive.
- **Prevention (2015 International Consensus):** **drink to thirst**; don't follow fixed high-volume drinking schedules; weighing before/after long sessions can show over-drinking (weight gain = too much).
- **Danger signs:** headache, nausea/vomiting, bloating, confusion, seizures after a long event — especially if the person drank a lot and gained weight. **Do not give large volumes of plain water**; this is an emergency (hypertonic saline in medical care).
- **Medication links:** SSRIs, thiazide diuretics and NSAIDs raise risk (see `medicines-supplements.md` §5).
- **Evidence: Strong.**

### Sources
- Mayo Clinic, exercising with a cold: https://www.mayoclinic.org/healthy-lifestyle/fitness/expert-answers/exercise/faq-20058494
- Big Ten COVID registry (Daniels 2021): https://pmc.ncbi.nlm.nih.gov/articles/PMC8160916/
- ORCCA (Moulson 2021): https://pmc.ncbi.nlm.nih.gov/articles/PMC8300154/
- ACC 2022 COVID return-to-play pathway: https://pmc.ncbi.nlm.nih.gov/articles/PMC8926109/
- ESC 2020 sports cardiology (myocarditis, fever): https://doi.org/10.1093/eurheartj/ehaa605
- ACSM 2023 exertional heat illness consensus (Roberts et al.): https://pubmed.ncbi.nlm.nih.gov/37036463/ ; NATA 2015 position statement: https://pmc.ncbi.nlm.nih.gov/articles/PMC4639891/
- Garmin heat acclimation: https://www8.garmin.com/manuals/webhelp/forerunner945/EN-US/GUID-70386BCC-5682-4C5C-9A87-C32AF9B6473B.html
- Almond 2005, Boston Marathon hyponatraemia: https://doi.org/10.1056/NEJMoa043901
- Hew-Butler 2015 hyponatraemia consensus: https://doi.org/10.1097/JSM.0000000000000221

---

## 7. Blood-pressure response to exercise

### Key findings
- **Normal:** systolic BP rises ~8–12 mmHg per MET of effort; diastolic stays flat or falls slightly.
- **Exaggerated/hypertensive response to exercise (EBPR/HRE):** no single agreed definition. Commonly used: **peak systolic ≥210 mmHg (men) / ≥190 mmHg (women)** (Framingham-derived), or **≥220 mmHg** in some athlete guidance; diastolic rise >10 mmHg or >90 mmHg. Many experts now favour BP at a **fixed moderate workload** (e.g. systolic ≥175 mmHg at ~5–7 METs or ~60% capacity) because peak BP partly reflects fitness.
- **Prognosis (Schultz 2013 meta-analysis, 12 studies, 46,314 people, ~15 y):** a hypertensive response **at moderate intensity → 36% more CV events and death** (HR 1.36), independent of resting BP; **each +10 mmHg systolic at moderate intensity → +4%**. **Peak-exercise BP was not significantly predictive** (HR 1.49, CI 0.90–2.46).
- **Future hypertension:** in 239 men with high-normal BP, the top quartile of exercise BP response had ~2.3× the risk of developing hypertension over 5 years (JACC 2000).
- **Masked hypertension:** meta-analysis (9 studies) — people with masked hypertension (normal clinic BP, high out-of-office BP) were **3.3× more likely to show EBPR**. An exaggerated exercise response in an athlete with "normal" clinic BP → do **home or 24-h ambulatory BP monitoring**.
- **Red flag in the opposite direction:** a **fall in systolic BP during incremental exercise** (exercise hypotension) suggests severe coronary disease, HCM with obstruction or LV dysfunction — a stop-test finding needing cardiology review.
- **Still not in mainstream hypertension guidelines** as a diagnosis (2026 review), because definitions and actions are not standardised.

**Evidence labels:** EBPR at moderate workload predicts events/hypertension — **Moderate**. Peak-BP cut-offs — **Contested**. Exercise hypotension as a red flag — **Strong**.

### Wearable relevance
- **No consumer wearable measures BP during exercise.** Cuffless wrist BP features (Samsung, WHOOP BP Insights, Huawei Watch D cuff) are calibrated at rest and unvalidated during movement. Apple's FDA-cleared **Hypertension Notifications** (2025) flag likely chronic hypertension from 30 days of PPG data at rest — they don't give values or exercise response.
- The practical path for a user: **validated upper-arm cuff at home** (morning/evening, 7 days), and if resting BP is borderline or there's a family history, ask about an **exercise stress test with BP** or 24-h ambulatory monitoring.

### Sources
- Schultz 2013 meta-analysis: https://doi.org/10.1093/ajh/hps053
- Exaggerated BP response and future hypertension (JACC 2000): https://doi.org/10.1016/S0735-1097(00)00903-7
- Masked hypertension and EBPR meta-analysis (2023): https://pmc.ncbi.nlm.nih.gov/articles/PMC10047162/
- EBPR review, evidence vs guidelines (2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13747883/
- Apple Hypertension Notifications validation paper: https://www.apple.com/nz/health/pdf/Hypertension_Notifications_Validation_Paper_September_2025.pdf

---
## 8. Quick reference: see a doctor vs emergency

| Emergency now (call emergency services) | See a doctor soon (days–2 weeks) | Usually fine to monitor |
|---|---|---|
| Chest pain/pressure during or after exercise | New irregular-rhythm/AF notification (no symptoms) | Overnight low HR 35–45 in a trained athlete without symptoms |
| Fainting **during** exercise | Palpitations that start/stop suddenly | One-off RHR rise after alcohol, late meal, hard session |
| Someone collapses → CPR + AED | Unexplained breathlessness or performance drop with rising RHR | Gradual HR drift on a hot long run |
| Confusion/collapse in heat (heat stroke) | Light-headedness with exercise; HR not rising with effort | Isolated "inconclusive" watch ECG at low HR |
| Confusion, vomiting, seizure after a long race with heavy drinking (hyponatraemia) | Family history of sudden death <50 or inherited heart disease | Above-the-neck cold without fever (easy exercise only) |
| Stroke signs (face droop, arm weakness, speech) | Chest pain, palpitations or breathlessness when returning to training after COVID/flu | |
| Very fast HR (>150 at rest) with dizziness, chest pain or breathlessness | Home BP repeatedly ≥130/80, or a high BP response on an exercise test | |

---

## 9. Gaps: what current companies are missing

### 9a. Feature comparison (verified from official docs, FDA/launch pages or 2025–26 reviews where stated; "Unknown" = not confirmed)

| Feature | WHOOP | Garmin | Apple | Oura | Samsung | Google (Fitbit/Pixel) | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| **Passive AF / irregular-rhythm notifications (PPG)** | Yes (listed with Heart Screener, 5.0/MG) | **No** (on-demand ECG only) | Yes (FDA-cleared) | No (patent only, 2026) | Yes (FDA-cleared 2023) | Yes (FDA-cleared) | No | Partial (PPG AF detection in a 2025 meta-analysis; models/clearance unclear) |
| **On-demand single-lead ECG with AF classification** | Yes (MG; Heart Screener) | Yes (ECG app, Elevate Gen 5 models, selected countries) | Yes | No | Yes | Yes (Pixel Watch, some Fitbits) | Partial (wrist ECG for HRV/recovery; **not** medical, no AF) | Unknown (some older models) |
| **ECG can classify AF at HR <50 bpm** (relevant to athletes) | No (<50 flagged as low) | No (50–120 bpm only) | No (Unknown for newest versions; historically ≥50) | — | Unknown | Unknown | — | Unknown |
| **AF burden for people already diagnosed** | No | No | Yes (AFib History) | No | Unknown | No | No | Unknown |
| **High/low HR threshold alerts** | Partial (Health Monitor flags out-of-baseline metrics) | Yes (user-set high/low) | Yes (high and 40/50 low after 10 min inactive) | No (not documented) | Yes | Yes | Unknown (none found) | Partial (high-HR-at-rest alert in Zepp manual) |
| **Illness / baseline-deviation flag** (RHR, temp, HRV, resp) | Yes (Health Monitor) | Partial (Health Status on newer watches; no illness label) | Yes (Vitals app) | Yes (Symptom Radar) | Unknown | Partial | No | Unknown |
| **Return-to-training guidance after illness/COVID/myocarditis** (symptom gate) | No | No | No | Partial (Rest Mode pauses goals) | No | No | No | No |
| **Exertional red-flag symptom prompts** (chest pain, fainting → stop/call) | No | No | No | No | No | No | No | No |
| **Collapse / loss-of-pulse detection** | No | Partial (incident detection during activities) | Partial (fall detection; not cardiac) | No | Partial (fall detection) | Yes (Loss of Pulse Detection, Pixel Watch 3+, US FDA-cleared 2025) | No | Unknown |
| **Native cardiac drift / aerobic decoupling metric** | No | No (third-party apps only) | No | No | No | No | No | Unknown |
| **Heat acclimation / heat-strain tracking** | No | Yes (heat acclimation %) | No | No | No | No | No | Unknown |
| **Sweat-loss estimate / over-drinking (hyponatraemia) warning** | No | Partial (sweat-loss estimate; no over-drinking warning) | No | No | No | No | No | No |
| **Resting BP / hypertension feature** | Partial (BP Insights, cuff-calibrated estimates) | Partial (separate Index BPM cuff) | Partial (Hypertension Notifications, no values) | No | Partial (cuff-calibrated; not in US) | No | No | Unknown |
| **Exercise BP response** | No | No | No | No | No | No | No | No |
| **Lifetime endurance dose (cumulative vigorous hours/years) with heart-risk context** | No | Partial (lifetime totals exist, no context) | No | No | No | No | No | No |

**Sources for the table:** WHOOP Heart Screener https://www.whoop.com/us/en/thelocker/heart-screener and launch https://www.whoop.com/us/en/press-center/whoop-unveils-5.0-MG/ ; WHOOP Health Monitor https://whoop.com/thelocker/health-monitor-feature ; Garmin ECG (FDA K221774 summary) https://the5krunner.com/garmin-features/health/ecg/ ; Garmin abnormal HR alert and heat acclimation manuals (links in §5, §6) ; Apple heart notifications https://support.apple.com/guide/watch/apde39f5426c/watchos and hypertension validation paper (§7) ; Oura AF patent report https://gadgetsandwearables.com/2026/03/17/oura-afib/ and Symptom Radar https://ouraring.com/blog/symptom-radar/ ; Samsung IHRN https://news.samsung.com/us/fda-cleared-irregular-heart-rhythm-notification-for-galaxy-watch ; Google Loss of Pulse https://blog.google/feed/pixel-watch-3-loss-of-pulse-detection-fda/ ; Polar wrist ECG https://www.polar.com/za/explore/heart/ecg ; Amazfit AF meta-analysis coverage https://the5krunner.com/2025/11/09/amazfit-beats-garmin-ecg-afib-accuracy/ and Zepp manual https://manual-cdn.zepp.com/uploads/doc/20210204/161240977222.pdf .
**Caveat:** feature availability varies by model, region and subscription; check the current spec of the exact device.

### 9b. Ranked gaps

**Critical**
1. **No symptom-first "red flag" layer.** Half of people who arrest have warning symptoms in the prior month, and calling for help raised survival from 6% to 32% (§4b). No tracker asks "any chest pain, fainting, unusual breathlessness?" or offers a one-tap *stop workout → call emergency → share location* flow. Wearables lean on numbers, but the most important signals are symptoms.
2. **Rhythm tools fail athletes.** ECG apps can't classify AF below 50 bpm (Garmin, WHOOP, likely others), so fit users at rest get "inconclusive". PPG notifications aren't tuned for athletes' frequent ectopic beats or night-time Wenckebach. **Garmin — the user's device — has no passive AF screening at all.** Athletes are the group with raised AF risk (§2a).
3. **No "what next" after an AF alert.** A single 30-s watch ECG after a notification catches only ~8% of AF that a 2–4-week monitor finds (§2b). Vendors don't guide repeat ECGs during symptoms, exporting PDFs, or asking for a longer monitor, and don't mention stroke-risk scoring.
4. **Heat stroke and hyponatraemia aren't covered.** No device measures core temperature; none warns about over-drinking even though Garmin already estimates sweat loss (fluid intake > sweat loss is the main hyponatraemia risk, §6e). Heat-illness symptom prompts and "cool first" guidance are absent.

**Important**
5. **No lifetime endurance-dose context.** Lifelong intense endurance volume (e.g. ≥2,000 h; many years of racing), male sex and age modify AF, CAC and bradycardia risk (§2–3). Devices store lifetime totals but never connect them to heart context (calm, not alarmist).
6. **No illness → training rules.** Baseline-deviation flags exist (WHOOP, Oura, Apple), but none applies the neck check, a fever lockout, or a symptom gate when returning after COVID/myocarditis (chest pain/palpitations on return → see a doctor, §6b–c).
7. **Cardiac drift isn't a first-class metric.** HR drift vs pace/power is a cheap, well-understood physiology signal (dehydration, heat, fitness, early illness) but only third-party tools compute it.
8. **Bradycardia alerts are not athlete-aware.** Low-HR alerts can't tell a fit 45-bpm runner from a newly slow, symptomatic older adult; nothing flags a *new* fall in HR without training, or HR that won't rise with effort (§5b).
9. **Exercise BP is invisible.** Exaggerated BP at moderate effort predicts events and masked hypertension (§7), and exercise hypotension is a red flag, but no wearable measures BP during exercise. A realistic step: prompt users with exaggerated responses on a test or borderline home BP to do home/ambulatory monitoring.

**Nice-to-have**
10. **Collapse/loss-of-pulse detection beyond Google**, plus CPR coaching and nearby AED information for bystanders.
11. **Sex-specific context** (AF risk curve differs for women; SCD causes differ — coronary anomalies vs HCM).
12. **Lab-timing context after races** (troponin rises; large rises not always benign) — links to `tests-biomarkers.md`.

---

## 10. Where the evidence is thin (caveats for the agent)
- **Upper limit of exercise:** high-volume groups are small; activity is self-reported; healthy-athlete selection biases elite-athlete studies. The Copenhagen strenuous group had ~40 people.
- **AF dose thresholds** (e.g. 2,000 h) come from small case-control studies with recall bias; women and non-white athletes are under-studied.
- **CAC and fibrosis in athletes:** no large outcome studies tell us whether athlete plaque or LGE is prognostically benign.
- **Wearable AF detection in athletes:** essentially no validation of PPG notifications or watch ECGs in athletes with very low HR.
- **Garmin ECG accuracy** relies on FDA submission data; no peer-reviewed independent validation found.
- **Screening:** no randomised trial of ECG screening; observational data conflict (Italy vs Israel/US).
- **Exaggerated BP response:** no standard definition; uncertain what to do about it beyond managing resting BP.
- **Neck check** is expert opinion, not trial-based.
- **Cardiac drift/decoupling thresholds** used by coaches (<5%) are not clinically validated.
