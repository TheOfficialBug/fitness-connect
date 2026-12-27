# Running Training & Performance — Evidence Reference for Agents (Part F)

Scope: running training and performance only (intensity distribution, thresholds, economy, Garmin running metrics, safe mileage build-up, race fueling/pacing/taper, ageing runners, heart-rate zones). Health metrics, VO2max norms, age-grading, longevity of running, HIIT vs zone 2 for health, ACWR and the Garmin injury cohort are covered in other files (`health-aging-metrics.md` §12, `what-helps-interventions.md` §1.1 and §7, `README.md` §2.9–2.11) and are only cross-referenced here.

Compiled 26 Dec 2026. Sources were read as abstracts or full text via Europe PMC / PMC; vendor pages were read directly.

---

## 0. Rules for the agent (read first)

1. **Garmin running numbers are model outputs, not measurements.** VO2max, lactate threshold, race predictions, Training Effect, Training Status, Readiness, Recovery Time, Endurance Score and Hill Score are all Firstbeat/Garmin model estimates. Only heart rate (chest strap), GPS pace/distance, cadence and (with a strap/pod) ground contact time are direct sensor readings. Say "estimate" when you quote them.
2. **Use the trust table in §4.** Many Garmin running metrics have no independent peer-reviewed validation. Treat those as trend indicators against the person's own history, never as absolute truth.
3. **Trends beat single values.** A metric changing for 2–4 weeks means more than one day's reading. Don't react to one low Training Readiness or one odd race prediction.
4. **Zones: measured beats formula.** If the person has a recent lab test, a field-test lactate-threshold HR, or a true observed max HR, use it. 220 − age can be off by 10–20 bpm for an individual (§8).
5. **Most of the training gain comes from consistency and volume at easy intensity.** Don't over-engineer intensity distribution for a recreational runner; the meta-analyses show small differences between models (§1).
6. **Injury: watch the single-session spike and sudden jumps**, not just the 10% weekly rule (§5). Pain that changes gait, bone pain at a point, or pain that worsens during a run → stop and suggest a clinician.
7. **No medical claims.** Chest pain, fainting, palpitations or unusual breathlessness during running are not training questions — see `heart-and-endurance-risks.md`.
8. **Evidence labels:** **Strong** = several RCTs/meta-analyses agree; **Moderate** = some RCTs or consistent cohorts; **Weak** = small/single studies, observational, or mechanistic only; **Contested** = credible studies disagree. Vendor white papers count as Weak unless independently replicated.
9. **Individual response varies a lot.** Group averages (e.g., "super shoes save 4%") hide large person-to-person spread. Encourage the person to test changes on themselves with repeatable sessions.
10. Never invent a number. If a metric's validation is unknown, say "no independent validation found".

---

## 1. Training intensity distribution (TID): polarized vs pyramidal vs threshold

**Definitions (three-zone model).** Zone 1 = below the first lactate/ventilatory threshold (LT1/VT1; easy, conversational). Zone 2 = between LT1 and LT2/VT2 ("threshold", "tempo", "sweet spot"). Zone 3 = above LT2/critical speed (intervals). Note this 3-zone "zone 2" is **not** the same as Garmin's 5-zone "Zone 2".
- **Polarized (POL):** most time in Z1 (~75–80%), little in Z2 (≤5–10%), ~15–20% in Z3.
- **Pyramidal (PYR):** most in Z1, less in Z2, least in Z3 (e.g., 75/20/5).
- **Threshold (THR):** large share in Z2.

### Key findings
- **Meta-analysis (Oliveira et al. 2024, Sports Med; 17 studies, n=437):** polarized gave a small edge in VO2peak (SMD 0.24, 95% CI 0.01–0.48), but only in interventions <12 weeks and in highly trained/national-level athletes (SMD 0.46). **No difference** for time-trial performance (SMD −0.01), time to exhaustion, or speed at the second threshold. Translation: for race results, no model clearly wins.
- **Earlier meta-analysis (Rosenblat et al. 2019, JSCR):** only 3–4 small RCTs (PEDro 4–5/10) in trained athletes; favoured polarized over threshold for time-trial, but the evidence base is thin.
- **What elites actually do (Casado et al. 2022, IJSPP systematic review, 10 studies):** highly trained/elite distance runners mostly train **pyramidally**, shifting toward **polarized near competition**; hard day–easy day pattern; marathoners more pyramidal, 1500 m runners more polarized.
- **What recreational marathoners actually do (Muniz-Pumares et al. 2025, Sports Med; 151,813 marathons by 119,452 runners, 16 weeks of pre-race data):** average volume 45 km/week; fastest runners (2:00–2:30) ran >3× the volume of slower runners. Time spent in Z2/Z3 was similar across levels — faster runners simply added **more Z1** running. Pyramidal TID was the most common pattern (>80% of the fastest group). Higher *proportions* of Z2/Z3 correlated with slower finish times.
- **RCTs in recreational runners:**
  - Muñoz et al. 2014 (n=30, 10 weeks, 10 km): polarized 77/3/20 improved 5.0% vs 3.6% for a between-threshold-heavy plan (46/35/19); not significant overall, significant only in a subset that adhered best.
  - Festa et al. 2019 (n=38, 8 weeks): polarized (77/3/20) vs "focused" (40/50/10) — **no differences** in any performance outcome; focused group trained ~5 h less in total.
  - Zinner et al. 2018 (n=42): high-intensity, low-intensity and polarized mesocycles all improved 5 km; more non-responders with high-intensity and polarized than with low-intensity.
  - Carnes & Mahoney 2019 (n=21): polarized running vs CrossFit Endurance — similar 5 km improvement (−6.2% vs −5.5%); polarized gave a bigger VO2max gain.
  - Filipas et al. 2022 (n=60 well-trained, 16 weeks, load-matched): **pyramidal → polarized** sequencing gave the largest gains (~1.5% in 5 km time, ~3% VO2peak) — matching what elites do.
  - Qin et al. 2025 (Sci Rep, n=120 recreational marathoners): reported polarized superior (−11.3 vs −8.7 min), with novices responding better to pyramidal. Unusually large effects and a machine-learning framing; treat as **Weak** until replicated.
- **Measurement matters (Bellinger et al. 2020):** the same 8 weeks of training in highly trained runners looked like ~80/5/15 by pace, ~80/17/3 by heart rate and ~40/32/28 by RPE. HR lags during short intervals, so HR-based TID under-counts Z3. A watch's "time in zone" depends on how it measures.

### The "Norwegian method" / double threshold — evidence vs hype
- **What it is:** high volume of easy running (elite: ~150–180 km/week) plus 2 "double-threshold" days a week (two threshold sessions in one day) and one faster session; threshold intervals are paced by **blood lactate targets** (~2–4.5 mmol/L; often ~2–3 in the morning, ~3–4 in the afternoon), checked every 1–3 reps so the athlete stays *below* the point where fatigue accumulates. Short recoveries (20 s–1.5 min). (Casado, Foster, Bakken & Tjelta 2023, IJERPH.)
- **Evidence:** the 2023 review — co-authored by the method's originator (Bakken) — states that support comes only from observational reports and case data, with no controlled trials at the time. The first small RCT appeared in 2026 (Tuğluk et al., Int J Sports Med; n=20 well-trained 1500–3000 m men, 4 weeks): double threshold at 2.0–2.5 and 3.5–4.0 mmol/L gave larger gains than habitual training (VO2peak 63.0→64.5 vs 63.0→63.5 ml/kg/min; speed at respiratory compensation +0.7 vs +0.2 km/h). Small, short, male, middle-distance only.
- **Hype check:** the method was built around elite middle-distance runners running 150+ km/week; it is the *control* (staying sub-threshold) that matters, not "doing more threshold". For a recreational runner on 3–5 runs a week, a once-weekly threshold session plus mostly easy running captures most of the idea. Without a lactate meter, use pace ~half-marathon to 15 km race pace or RPE ~6–7/10 ("comfortably hard, can speak a few words") as a proxy. Garmin has no lactate input.

### Practical summary for the agent
- Default for a recreational runner: **~75–85% easy (truly conversational), the rest split between threshold and intervals**, i.e. pyramidal, shifting a bit more polarized in the last 4–8 weeks before a race. Consistency and total easy volume matter more than which model.
- The most common recreational mistake is running easy days too hard (moderate "grey zone"). Muniz-Pumares' data support "add easy volume" as the biggest lever.

**Evidence labels:** Elites use pyramidal/polarized with high Z1 volume — **Strong (observational, consistent)**. Polarized beats other TIDs for performance — **Contested/Weak** (small VO2peak edge only; no TT edge). Norwegian double threshold for recreational runners — **Weak** (elite case reports + one small 2026 RCT). More easy volume ↔ faster marathon — **Moderate** (large observational dataset; confounded by talent and experience).

**Sources**
- Oliveira, Boppre & Fonseca 2024, polarized vs other TID meta-analysis (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11329428
- Rosenblat, Perrotta & Vicenzino 2019, polarized vs threshold meta-analysis (JSCR): https://pubmed.ncbi.nlm.nih.gov/29863593/
- Casado et al. 2022, training of elite distance runners, systematic review (IJSPP): https://pubmed.ncbi.nlm.nih.gov/35418513/
- Muniz-Pumares et al. 2025, TID of 119,452 marathon runners (Sports Med): https://pubmed.ncbi.nlm.nih.gov/39616560/
- Muñoz et al. 2014, polarized training in recreational 10 km runners (IJSPP): https://pubmed.ncbi.nlm.nih.gov/23752040/
- Festa et al. 2019, TID in recreational runners (Front Sports Act Living): https://pmc.ncbi.nlm.nih.gov/articles/PMC7739641
- Zinner, Schäfer Olstad & Sperlich 2018, mesocycles with different TID (MSSE): https://pubmed.ncbi.nlm.nih.gov/29509644/
- Carnes & Mahoney 2019, polarized vs CrossFit Endurance (IJSPP): https://pubmed.ncbi.nlm.nih.gov/29952662/
- Filipas et al. 2022, pyramidal vs polarized periodization, 16 weeks (Scand J Med Sci Sports): https://pmc.ncbi.nlm.nih.gov/articles/PMC9299127
- Qin, Lee & Kim 2025, pyramidal vs polarized in recreational marathoners (Sci Rep): https://pmc.ncbi.nlm.nih.gov/articles/PMC12644540
- Bellinger, Arnold & Minahan 2020, TID depends on quantification method (IJSPP): https://pubmed.ncbi.nlm.nih.gov/31188692/
- Casado, Foster, Bakken & Tjelta 2023, lactate-guided threshold training review (IJERPH): https://pmc.ncbi.nlm.nih.gov/articles/PMC10000870/
- Tuğluk, Shahidi & Nobari 2026, double-threshold RCT (Int J Sports Med): https://pubmed.ncbi.nlm.nih.gov/43217924/

---
## 2. Thresholds: lactate threshold, critical speed/power, ventilatory thresholds

### Concepts (plain language)
- **LT1 / VT1 / "aerobic threshold":** first rise of blood lactate above baseline (≈ first ventilatory threshold). Upper limit of truly easy running. Roughly marathon-ish pace for trained runners, slower for beginners.
- **LT2 / VT2 / respiratory compensation point / MLSS / critical speed (CS):** the boundary between "heavy" (sustainable, lactate stable) and "severe" (lactate and VO2 drift up until exhaustion) intensity. Roughly 1-hour race pace in trained runners (~10 km to half-marathon pace). Garmin's "lactate threshold" targets this second threshold.
- **Critical speed (CS) and D′:** from the speed–duration relationship of ≥3 all-out efforts (≈2–15 min). CS is the asymptote; D′ is the finite distance you can run above CS (the "battery").

### Key findings
- **No single "threshold" method is the gold standard.** Jamnick et al. 2020 (Sports Med) reviewed dozens of lactate-threshold definitions and concluded that fixed % of VO2max or % HRmax do a poor job of putting different people in the same intensity domain; submaximal anchors (VT/LT, MLSS, CP/CS) are better but disagree with each other. Fixed 2 and 4 mmol/L points are crude.
- **Critical speed vs MLSS:** in well-trained runners CS was ~1.2 km/h faster than classic MLSS (16.4 vs 15.2 km/h) and better marked where VO2 stopped being stable (Nixon et al. 2021, Eur J Appl Physiol, n=10). A 2026 study showed an individualised MLSS method gives the same speed as CS (bias −0.02 km/h; Ozkaya et al., n=8). A 2026 Sports Med scoping review (124 studies) found CS valid as the maximal metabolic steady state but no consensus on the best protocol.
- **CS from ordinary training data:** in >25,000 recreational marathoners, CS estimated from the fastest 400 m, 800 m and 5 km efforts in training predicted marathon time with ~8% error; runners raced the marathon at ~85% of CS on average (93% for 2:30 runners, 79% for 6-hour runners). Those who ran the first half at >94% of CS were much more likely to slow by >25% in the second half (Smyth & Muniz-Pumares 2020, MSSE). Useful pacing ceiling.
- **Critical power model status:** a 2026 critique-of-the-critiques by the main CP researchers (Black, Burnley, Skiba, Poole, Vanhatalo, Jones) argues the model is physiologically sound but is often misread — CP/CS is **not** a pace you can hold indefinitely (typically ~30–60 min).

### How Garmin estimates lactate threshold
- Garmin defines LT as the intensity where lactate starts to accumulate and reports it as HR, pace (and power on some models). Three routes: manual entry, **auto-detection** during steady hard runs, or a **guided test**. Garmin's manuals state the guided test needs a **paired chest HR strap**, and the watch also uses the user profile and VO2max estimate. Garmin's own text says experienced runners' LT is ~90% HRmax, between 10 km and half-marathon pace, and that average runners are often well below that.
- The algorithm is Firstbeat's (HR, pace and HR-variability/respiration-derived features); the exact model is proprietary.

### Accuracy of watch lactate threshold (independent studies)
- **Heiber et al. 2024 (Open Access J Sports Med, n=26, Fenix 7 + strap vs graded blood-lactate field test):** HR at LT was close (−1.7%, not significant), but **pace at LT was ~12% slower** than the field test (11.9 vs 13.3 km/h). Authors: adequate for recreational runners, not precise enough for elites.
- **Lu et al. 2025 (Front Physiol, 100 recreational runners; Garmin FR265 n=23, Coros Pace 3 n=17, Huawei GT Runner n=100, vs lab modified-Dmax):** **LT HR** errors ~9–11 bpm (Garmin MAE 11.4 bpm, MAPE 7.2%) with weak-to-moderate correlation; **LT pace was overestimated** by all devices (Garmin MAE 2.2 km/h, ~26%). The Garmin guided test succeeded on the first attempt only 65% of the time (Coros 47%).
- **Systematic review (Železnik Mežan 2025, Front Sports Act Living, 13 studies, mostly Garmin/Firstbeat):** VO2max estimates acceptable in 7 studies; LT estimates valid in only 3. Usefulness for elite endurance athletes questionable.
- **Bottom line:** Garmin's **LT heart rate** is a reasonable starting point (±~10 bpm); **LT pace** can be off by 10–25% in either direction depending on study, terrain, heat and the lab method used. Note the two studies disagree on direction for pace — likely different reference methods (field lactate vs Dmax) and conditions. Cross-check with a 30-minute time trial or race data.

### Practical, cheaper alternatives
- **30-min solo time-trial (Friel-style):** average HR over the last 20 min ≈ LTHR; average pace ≈ threshold pace. Widely used by coaches; validation is limited (Weak), but it is transparent and repeatable.
- **Critical speed from 2–3 time trials** (e.g., 3 min and 12 min, or best 800 m / 5 km from training): CS = (D2 − D1)/(T2 − T1). Moderate evidence for validity as the heavy/severe boundary.
- **Talk test and RPE (Bok, Rakovac & Foster 2022, Sports Med review):** both are valid markers of *both* thresholds. Can speak comfortably = below VT1; speech "equivocal" (can talk but not comfortably) or Borg RPE ~10–11 (6–20 scale) ≈ **VT1**; can't talk comfortably / RPE ~13–15 ≈ **respiratory compensation (VT2)**. A cardiac-rehab systematic review (Vieira et al. 2022, 10 studies) found the last stage where talking is comfortable matches VT1 for workload, VO2 and HR.
- **DFA-α1 (HRV during exercise):** α1 ≈ 0.75 has been proposed as an HRV marker of VT1 using a chest strap (apps such as Runalyze or HRV Logger compute it). Studies in recreational runners show moderate agreement and frequent bias (e.g., Lu et al. 2026, Int J Sports Med, n=19: HRV thresholds often underestimated LT HR indoors). **Weak/Contested** — needs chest-strap RR data; wrist PPG is not good enough.

**Evidence labels:** CS ≈ maximal metabolic steady state — **Moderate–Strong**. Talk test/RPE as threshold markers — **Moderate**. Garmin LT HR — **Moderate** (±~10 bpm). Garmin LT pace — **Weak** (large, inconsistent error). DFA-α1 for VT1 — **Weak/Contested**.

**Sources**
- Jamnick et al. 2020, critique of methods to determine exercise intensity (Sports Med): https://pubmed.ncbi.nlm.nih.gov/32729096/
- Nixon, Kranen, Vanhatalo & Jones 2021, CS vs MLSS in runners (Eur J Appl Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC8505327
- Ozkaya et al. 2026, individualised MLSS equals CS (IJSPP): https://pubmed.ncbi.nlm.nih.gov/43020047/
- Anderson et al. 2026, CS and D′ in running, scoping review (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC13388421
- Smyth & Muniz-Pumares 2020, CS from raw training data in marathoners (MSSE): https://pmc.ncbi.nlm.nih.gov/articles/PMC7664951
- Black et al. 2026, ten criticisms of the CP model revisited (Int J Sports Med): https://pubmed.ncbi.nlm.nih.gov/42520830/
- Garmin manual, Lactate Threshold (MARQ Adventurer Gen 2): https://www8.garmin.com/manuals-apac/webhelp/marqadventurergen2/EN-SG/GUID-A7F4F61C-83DF-4F96-B560-D7ABBABA279B-8776.html
- Garmin manual, guided LT test (Fenix 6 series): https://www8.garmin.com/manuals/webhelp/fenix66s6xpro/EN-US/GUID-1B0C9B93-01CD-4A0C-A30F-B815C0347159.html
- Heiber et al. 2024, Fenix 7 vs blood-lactate field test (OAJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC11090120
- Lu et al. 2025, smartwatch LT HR and pace vs lab (Front Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC12309276
- Železnik Mežan 2025, wearables for VO2max and LT, systematic review: https://pmc.ncbi.nlm.nih.gov/articles/PMC12748164
- Bok, Rakovac & Foster 2022, talk test, Feeling Scale and RPE (Sports Med): https://pubmed.ncbi.nlm.nih.gov/35507232/
- Vieira et al. 2022, talk test systematic review (Rev Cardiovasc Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11266803
- Lu et al. 2026, HRV-derived thresholds vs LT in runners (Int J Sports Med): https://pubmed.ncbi.nlm.nih.gov/41082914/

---
## 3. Running economy (RE): what improves it

**What it is:** the oxygen (or energy) cost of running at a given submaximal speed. Two runners with the same VO2max and threshold can differ by 20–30% in economy. Small RE changes translate almost one-to-one into performance: adding 100 g per shoe raised metabolic cost ~1.1% and slowed 3,000 m time ~0.8% (Hoogkamer et al. 2016, MSSE, n=18).

### 3a. Strength and plyometric training
- **Llanos-Lagos et al. 2024 (Sports Med; 31 studies, 652 runners, 6–24 weeks):** vs running-only controls, **heavy load (≥80% 1RM)** improved RE (small, ES −0.27, moderate certainty), with bigger gains at faster speeds and in higher-VO2max runners; **combined methods** (heavy + plyometric etc.) moderate effect (ES −0.43, low certainty); **plyometrics** no overall effect but a small effect at slower speeds (≤12 km/h, ES −0.31); submaximal-load and isometric training not significant.
- **Eihara et al. 2022 (Sports Med Open; 22 studies):** heavy resistance beat plyometric for RE (g −0.32 vs −0.13) and time-trial (small vs trivial); loads ≥90% 1RM and programmes of 10–14 weeks gave the biggest effects.
- **Balsalobre-Fernández et al. 2016 (JSCR; 5 studies, 93 highly trained runners, VO2max >60):** 2–3 sessions/week of strength + jumps + short sprints for 8–12 weeks improved RE (large effect in that small sample).
- **Performance (Llanos-Lagos 2024 companion meta-analysis, Sports Med):** strength training improves time-trial performance and its determinants; certainty very low to moderate.
- **Practical dose:** 2 sessions/week, 2–4 lower-body exercises (squat, deadlift/hip hinge, calf raises, step-ups), heavy (3–6 reps) once technique is established, plus a small dose of jumps/hops; 10+ weeks. Expect ~2–5% RE improvement, not more. Strength work does not make runners "bulky" or slower when total load is managed.

### 3b. Cadence (step rate)
- **Economy:** most experienced runners self-select a step rate close to their most economical one. Outdoors, preferred cadence was ~165 vs HR-optimal ~171 steps/min (de Ruiter et al. 2020, n=21) — a small gap, and optimum varies with height and speed. There is **no universal "180 spm" target**; that number came from observing elite racers at race pace.
- **Loading/injury (see §5):** +5–10% step rate reduces knee (and at +10%, hip) energy absorption, braking and vertical bounce (Heiderscheit et al. 2011, MSSE, n=45).

### 3c. Advanced footwear technology ("super shoes": PEBA-type foam + carbon plate + rocker)
- **Original finding:** Nike Vaporfly prototype lowered energy cost by ~4% on average vs top racing shoes in all 18 high-calibre runners at 14–18 km/h (Hoogkamer et al. 2018, Sports Med).
- **Meta-analysis (Xiao et al. 2026, Int J Sports Med; 17 randomised crossover trials, n=281):** reduced VO2 (g −0.44) and energy cost (g −0.35), and improved time-trial performance (g −0.23). Benefits tend to be larger at higher speeds.
- **Expert statement (Van Hooren et al. 2026, Eur J Sport Sci):** typical metabolic savings ~2–4%, performance gains ~1–3%; mechanisms are foam energy return + compliance + plate stiffness + rocker acting together. Possible extra benefit of less muscle damage/soreness; injury effects not well known.
- **Slower runners:**
  - Joubert, Dominy & Burns 2023 (IJSPP, n=16): Vaporfly Next% 2 saved **1.4% at 12 km/h (5:00/km)** and a non-significant **0.9% at 10 km/h (6:00/km)** — smaller than at elite speeds.
  - Bolliger et al. 2026 (Sports Med Open, n=14 moderately trained, 7.5–12 km/h, repeated on 3 days): AFT lowered O2 cost by ~5.4 ml/kg/km vs a traditional trainer, **independent of speed**, with slightly lower perceived effort.
  - Wang et al. 2026 (Scand J Med Sci Sports, n=30 recreational, 10.8–12.6 km/h): Vaporfly 3 lowered VO2 by ~1.7–1.9 ml/kg/min and HR by ~5 bpm vs a PEBA trainer without plate and a TPU trainer.
  - Net: recreational runners probably get a real but **smaller and more variable** benefit (~1–4%) than elites. Individual responses vary widely; some runners get almost nothing.
- **Caution:** there are case reports of navicular and other bone stress injuries in plated shoes; the injury question is open (Weak evidence either way). Sensible to reserve them for races and key sessions and introduce gradually.

### 3d. Body mass
- Adding external load equal to 5% of body weight cut 12-minute run distance by ~89 m and lowered weight-relative VO2max by ~2.4 ml/kg/min without changing absolute fitness (Cureton et al. 1978). Shoe mass: ~1% per 100 g per shoe (Hoogkamer 2016).
- Losing **excess fat** therefore improves pace roughly in proportion. In lean runners, chasing weight increases the risk of low energy availability (RED-S), bone stress injury and illness — see `what-helps-interventions.md` §7.2. **Moderate** (mechanistic + experimental load studies).

### 3e. Other RE levers (brief)
- **More running over years** (volume and experience) is associated with better economy; hill/uphill training and strides improve neuromuscular economy (Moderate; also `health-aging-metrics.md` §6b).
- **Heavy, rigid, highly-cushioned trainers** vs light racers: ~1% per 100 g extra.
- **Form cues other than cadence** (e.g., forcing forefoot strike) do not improve RE on average and may worsen it short-term (Weak–Moderate).

**Evidence labels:** Heavy strength training improves RE — **Strong (small effect)**. Plyometrics alone — **Moderate (small, speed-dependent)**. Super shoes improve RE at ≥13 km/h — **Strong**; at slower recreational speeds — **Moderate (smaller, variable)**. "180 spm" as a universal target — **not supported**. Body-mass/shoe-mass effects — **Moderate–Strong**.

**Sources**
- Hoogkamer et al. 2016, shoe mass and 3,000 m performance (MSSE): https://pubmed.ncbi.nlm.nih.gov/27327023/
- Llanos-Lagos et al. 2024, strength methods and RE at different speeds (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11052887
- Llanos-Lagos et al. 2024, strength methods and performance (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194
- Eihara et al. 2022, heavy resistance vs plyometric for RE (Sports Med Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC9653533
- Balsalobre-Fernández et al. 2016, strength training and RE in highly trained runners (JSCR): https://pubmed.ncbi.nlm.nih.gov/26694507/
- de Ruiter, van Daal & van Dieën 2020, individual optimal step frequency outdoors (Eur J Sport Sci): https://pubmed.ncbi.nlm.nih.gov/31284825/
- Heiderscheit et al. 2011, step rate manipulation and joint mechanics (MSSE): https://pmc.ncbi.nlm.nih.gov/articles/PMC3022995
- Hoogkamer et al. 2018, energetic cost in marathon racing shoes (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC5856879
- Xiao et al. 2026, AFT meta-analysis (Int J Sports Med): https://pubmed.ncbi.nlm.nih.gov/40527489/
- Van Hooren et al. 2026, AFT expert statement (Eur J Sport Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC13657801
- Joubert, Dominy & Burns 2023, super shoes at slower speeds (IJSPP): https://pubmed.ncbi.nlm.nih.gov/36626911/
- Bolliger, Spengler & Beltrami 2026, AFT at 7.5–12 km/h (Sports Med Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC12913831
- Wang et al. 2026, AFT economy and biomechanics in recreational runners (Scand J Med Sci Sports): https://pubmed.ncbi.nlm.nih.gov/41954032/
- Cureton et al. 1978, added weight and running performance (Med Sci Sports): https://pubmed.ncbi.nlm.nih.gov/723510/

---
## 4. Garmin running metrics: what each means and how valid it is

**Big picture.** Almost all of Garmin's physiological running metrics come from Firstbeat Analytics (owned by Garmin since 2020). They start from heart rate (+ beat-to-beat intervals), speed/GPS, the user profile (age, sex, weight, max HR) and training history. The models are proprietary; Garmin's manuals describe inputs and categories but not formulas or error ranges. Independent validation exists mainly for **VO2max**, **lactate threshold**, **running dynamics** and **overnight HRV**; composite scores (Training Readiness, Training Status, Recovery Time, Endurance Score, Hill Score, Running Tolerance, Running Economy) have **no independent peer-reviewed validation found** (searched Europe PMC, Dec 2026).

### 4a. Metric-by-metric notes
- **VO2max (running):** from the HR–speed relation during outdoor GPS runs reaching ≥70% HRmax for ≥10 min; heat- and altitude-adjusted. Independent data: Fenix 6 MAPE ~7% vs lab (Carrier et al. 2025, n=19); Forerunner 245 underestimated by ~4–5 ml/kg/min overall, MAPE ~3–4% in moderately trained but ~10% (−6.3 ml/kg/min) in highly trained athletes (Engel et al. 2026, n=35); Forerunner 265 overestimated by ~2.6–2.9 ml/kg/min but MAPE <10% (Howard et al. 2026, n=20). Good for trends; ±3–5 ml/kg/min for an individual. More in `README.md` §2.9.
- **Race Predictor:** converts VO2max to 5K/10K/HM/marathon times and (since a Sept 2024 update, per the5krunner) blends in training history and recent fast runs; formula unpublished. **First independent test (Howard et al. 2026, FR265, n=20 half-marathoners):** predicted half-marathon 130.0 vs actual 137.6 min — **~5–6% too fast** on average, though MAPE stayed <10%. The marathon prediction is likely worse because it cannot see long-run history, fueling or pacing (see `health-aging-metrics.md` §12: Riegel predicts ≥10 min too fast for ~half of recreational marathoners). *Supplementary context (the5krunner, Dec 2026):* a ~5% VO2max error alone ≈ ±90 s at 5K for a 30-min runner and ±10 min for a 3:20 marathoner.
- **Lactate threshold (HR, pace, power):** see §2 — HR ±~10 bpm; pace 12–26% off in two studies, direction inconsistent.
- **Training Effect (Aerobic / Anaerobic, 0–5):** aerobic TE from HR-derived EPOC (estimated excess post-exercise oxygen consumption) relative to fitness; anaerobic TE from repeated high-intensity bursts (10–120 s) using HR and speed/power. 0–0.9 no benefit … 3.0–3.9 "impacts fitness" … 5.0 "overreaching". Based on Firstbeat white papers; **no independent validation found**. Useful as a session label (did this run do what I intended?), not as a fitness measure.
- **Acute Load / Load Ratio / Load Focus:** acute load = weighted sum of EPOC over recent days; chronic = long-term load; **load ratio** (acute ÷ chronic) shown as low <0.8, optimal 0.8–1.4, high 1.5–1.9, very high ≥2.0. Load Focus splits 4-week load into low-aerobic / high-aerobic / anaerobic with targets. The ratio is a form of ACWR, whose injury-prediction value is **contested** (statistical coupling, poor prediction in individuals — see `what-helps-interventions.md` §7.3).
- **Training Status:** combines VO2max trend + acute load + HRV status + load focus into labels (Productive, Maintaining, Recovery, Peaking, Overreaching, Unproductive, Strained, Detraining). Needs ~2 weeks of activities with VO2max readings. Common user complaint: "Unproductive" when VO2max dips from heat, poor HR readings or trail running — check the VO2max input before trusting the label. **No independent validation.**
- **Training Readiness (1–100):** combines last night's Sleep Score, Recovery Time, HRV Status, Acute Load, 3-night sleep history and 3-day stress history; updates through the day. Bands: Poor 1–24, Low 25–49, Moderate 50–74, High 75–94, Prime 95–100. Weightings unpublished. Does not use menstrual-cycle data (see `women-health.md`). **No independent validation.** Its HRV input is the weakest link (below).
- **HRV Status:** overnight wrist RMSSD; 7-day average compared to a personal baseline built from 3 weeks of sleep data → Balanced / Unbalanced / Low / Poor. Independent validation (Dial et al. 2025, 536 nights vs ECG): Garmin Fenix 6 nightly HRV had **poor agreement** (CCC 0.87, MAPE ~10.5%) vs Oura Gen 4 (CCC 0.99, MAPE ~6%) and WHOOP 4.0 (CCC 0.94, ~8%). Short-recording validation of the newer Elevate v4 sensor (FR955) found HR excellent but RMSSD limits of agreement roughly −43% to +52% (Casanova-Lizón et al. 2026). Use the 7-day trend, never a single night. HRV-guided training in general gives at best a small edge over fixed plans (Manresa-Rocamora et al. 2021 meta-analysis: VO2max SMD 0.20, performance SMD 0.20, both non-significant; fewer negative responders).
- **Recovery Time (hours, max 4 days):** set after each activity from EPOC/intensity relative to fitness; counts down and is adjusted through the day by sleep, stress and activity. **No independent validation.** Users report it is conservative after long easy runs and does not distinguish muscular damage (e.g., downhill running) from metabolic fatigue. Treat as a rough guide; muscle soreness and session quality are better guides for eccentric damage.
- **Endurance Score:** VO2max as the starting point plus training history in a 2–3-month window and the last 2 weeks, with extra weight on the longest sessions; all HR-recorded sports count. Age- and sex-specific bands from Garmin's Human Performance Lab (e.g., per the5krunner, men 21–39 "Superior" ≥8,100). **No independent validation**; it mostly rewards volume and consistency.
- **Hill Score (1–100):** current uphill capacity from training history + 2-month VO2max, using uphill segments ≥2% grade; split into hill endurance and hill strength. **No independent validation.**
- **Running Power (W):** native wrist-based since ~2022 (earlier as a Connect IQ app with a chest strap). Garmin's power includes a wind/incline model; different brands' watts are **not interchangeable**. In a 5-device comparison, Stryd was most repeatable (CV ≤4.3%) and best related to VO2 (r ≥0.91); Garmin's (app-based) power and Polar's related to VO2 but had low repeatability (Cerezuela-Espejo et al. 2021). On trails, Garmin and Stryd were each internally consistent but disagreed with each other, especially uphill (Berzosa et al. 2024). Even Stryd power does not track changes in metabolic cost caused by altered running style (Baumgartner et al. 2021). **Use pace on flat ground and HR or power on hills; don't compare watts across brands.**
- **Running Dynamics (with HRM-Pro/HRM 600/Running Dynamics Pod; some metrics from the wrist on newer models):** cadence, stride length, ground contact time (GCT), GCT balance, vertical oscillation (VO), vertical ratio. Validation: HRM-Pro vs OptoGait/video in 50 recreational runners at 9 and 12 km/h — excellent reliability and no significant difference from video at 12 km/h; VO read higher than video (Cabrera-Linares et al. 2025). Another study found Garmin HRM-Pro and RD Pod **overestimate VO** vs video while correlating reasonably (r ≥0.51) (Smith et al. 2022). Cadence is accurate from the wrist. **No prospective evidence that GCT, VO or balance values predict injury or performance in individuals.** Useful mainly for (a) cadence retraining and (b) spotting asymmetry changes after injury.
- **Running Economy (ml/kg/km), Step Speed Loss, Running Tolerance (2025+ models, e.g., Forerunner 970, Fenix 8):** Running Economy is estimated from HR, pace, running dynamics, profile and history and requires the HRM 600 strap; Step Speed Loss estimates braking at each foot strike (HRM 600); Running Tolerance converts each run into "impact load" (relative to 1 km of easy flat running, adjusted for hills and pace) and sets a recommended weekly distance that adapts to history — no strap needed. **No independent validation found** for any of the three (the5krunner reports a PubMed search on 8 Nov 2026 found none). Running Tolerance is conceptually the closest thing in Garmin to an injury-load guard (see §5); its logic is not published.

### 4b. Garmin metric trust table

| Metric | What it estimates | How | Validation | Trust level | How to use it |
|---|---|---|---|---|---|
| Heart rate (chest strap) | HR | ECG-type electrodes | Gold-standard-like | High | Basis for zones, drift, LT tests |
| Heart rate (wrist) | HR | Optical PPG | Good at rest/steady; worse in intervals, cold, tattoos | Moderate | Fine for easy runs; strap for intervals/tests |
| GPS distance/pace | Speed | GNSS (+ accelerometer) | 3–6% error; worse in cities/forest (`health-aging-metrics.md` §12) | Moderate–High | Use track mode/footpod for precise sessions |
| Cadence | Steps/min | Wrist or strap accelerometer | Accurate | High | Cadence retraining (§5) |
| GCT, VO, stride, vertical ratio | Running form | HRM-Pro/HRM 600/RD Pod IMU | Reliable; VO biased high; ok vs video at 12 km/h | Moderate | Personal trends and asymmetry, not injury prediction |
| VO2max | Aerobic fitness | HR–speed relation, Firstbeat | MAPE ~3–10%; worse in highly trained | Moderate | Monthly trend; ±3–5 ml/kg/min |
| Race Predictor | Race times | VO2max + history | One study: HM ~5–6% too fast | Low–Moderate | Starting range for 5K–HM; add buffer for marathon |
| Lactate threshold HR | LT2 HR | Guided test/auto-detect, strap | ±~10 bpm | Moderate | Set zones, then confirm with 30-min TT |
| Lactate threshold pace | LT2 pace | As above | 12–26% error, direction inconsistent | Low | Cross-check with races/TT |
| Running Power | Mechanical work rate | Accelerometer + model (+ wind) | Garmin less repeatable than Stryd; brands differ | Low–Moderate | Hills/trails pacing on the same device only |
| Training Effect (aerobic/anaerobic) | Session stimulus | EPOC from HR | Vendor only | Low–Moderate | Label sessions; check easy days stay easy |
| Acute load / Load ratio | Recent load vs usual | EPOC sums | ACWR concept contested | Low–Moderate | Flag big jumps (>1.5) alongside §5 rules |
| Training Status | Fitness direction | VO2max trend + load + HRV | None | Low | Read the inputs, not just the label |
| Training Readiness | Readiness to train hard | Sleep, HRV, recovery, load, stress | None | Low–Moderate | One input among RPE, soreness, life stress |
| HRV Status | Autonomic recovery trend | Overnight RMSSD vs 3-week baseline | Fenix 6: poor agreement vs ECG (MAPE ~10%) | Moderate (trend) / Low (single night) | 7-day trend only |
| Recovery Time | Hours until next hard session | EPOC + daily adjustments | None | Low | Rough guide; ignore after easy long runs if fresh |
| Endurance Score | Overall endurance capacity | VO2max + 2-wk and 2–3-mo load | None | Low | Motivation/volume trend |
| Hill Score | Uphill capacity | Uphill segments + VO2max | None | Low | Trend for trail runners |
| Running Economy (FR970 etc.) | O2 cost per km | HR, pace, HRM 600 dynamics | None | Low (unknown) | Same-strap, same-route trend only |
| Running Tolerance | Safe weekly distance | Impact load vs history | None | Unknown | Sensible guard; don't treat as validated |

**Evidence labels:** VO2max estimate — **Moderate**. Running dynamics (with strap) — **Moderate**. Garmin wrist running power — **Weak**. All composite readiness/status/score metrics — **Weak (vendor only)**.

**Sources**
- Garmin manual (Forerunner 965), Training Status: https://www8.garmin.com/manuals-apac/webhelp/forerunner965/EN-SG/GUID-8224236E-D732-45DA-BE5B-620E9F0D370F-3127.html
- Garmin manual (Forerunner 965), Recovery Time, heat/altitude, Training Effect: https://www8.garmin.com/manuals-apac/webhelp/forerunner965/EN-SG/GUID-4535C8CD-357C-4673-8EBB-F1BCBE878158-2712.html
- Garmin manual (Forerunner 970), Acute Load and Load Ratio: https://www8.garmin.com/manuals-apac/webhelp/forerunner970/EN-SG/GUID-5EC24965-C82C-4FEA-8647-313C08B6F7C7-6714.html
- Garmin manual (Instinct 3), Training Readiness: https://www8.garmin.com/manuals-apac/webhelp/instinct3/EN-SG/GUID-A7F967FA-88DA-4657-BB54-4647CBCECFA7-4748.html
- Garmin manual (Venu 3), HRV Status: https://www8.garmin.com/manuals-apac/webhelp/venu33s/EN-SG/GUID-16D80A47-53F1-44B2-8C97-98DBB188E5AF-4096.html
- Garmin manual (Fenix 7), Hill Score: https://www8.garmin.com/manuals/webhelp/GUID-C001C335-A8EC-4A41-AB0E-BAC434259F92/EN-US/GUID-A805A45B-D4A6-468B-A2E4-77325B876F52.html
- Garmin manual (Descent Mk3), Endurance Score: https://www8.garmin.com/manuals/webhelp/GUID-9183E86B-2399-4CFC-AB50-EAFC6D6ED326/EN-US/GUID-F350EB82-EEF3-4F97-8427-DC278D8F89FB.html
- Garmin manual (MARQ Adventurer Gen 2), Predicted Race Times: https://www8.garmin.com/manuals/webhelp/GUID-626B0002-B026-4032-B7A5-7321047B8300/EN-US/GUID-31B2458A-859A-4A34-AB83-224E4A29387A.html
- Garmin blog (Italian), Running Economy and Running Tolerance: https://www.garmin.com/it-IT/blog/running/running-economy-running-tolerance/
- *Supplementary (blog):* the5krunner, Running Economy: https://the5krunner.com/2025/05/19/garmin-running-economy-all-you-need-to-know/ ; Race Predictor: https://the5krunner.com/2026/12/12/garmin-race-predictor-marathon ; Endurance Score: https://the5krunner.com/garmin-features/performance/endurance-score/
- Carrier, Marten Chaves & Navalta 2025, Fenix 6 VO2max and SpO2 (Sensors): https://pmc.ncbi.nlm.nih.gov/articles/PMC11723475
- Engel et al. 2026, Forerunner 245 VO2max in trained athletes (Eur J Appl Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC12881131
- Howard et al. 2026, Forerunner 265 VO2max and half-marathon prediction (J Med Eng Technol): https://pubmed.ncbi.nlm.nih.gov/42822520/
- Dial et al. 2025, nocturnal RHR and HRV in five wearables vs ECG (Physiol Rep): https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097
- Casanova-Lizón et al. 2026, Garmin Elevate v4 HR/HRV (Sensors): https://pmc.ncbi.nlm.nih.gov/articles/PMC13709044
- Manresa-Rocamora et al. 2021, HRV-guided training meta-analysis (IJERPH): https://pmc.ncbi.nlm.nih.gov/articles/PMC8507742
- Cerezuela-Espejo et al. 2021, five running power technologies (Eur J Sport Sci): https://pubmed.ncbi.nlm.nih.gov/32212955/
- Berzosa et al. 2024, Stryd vs Garmin on trails (Sensors): https://pmc.ncbi.nlm.nih.gov/articles/PMC11175203
- Baumgartner et al. 2021, limits of foot-worn power sensors (Sensors): https://pmc.ncbi.nlm.nih.gov/articles/PMC8348641
- Cabrera-Linares et al. 2025, Garmin HRM-Pro spatiotemporal validation (Sensors): https://pmc.ncbi.nlm.nih.gov/articles/PMC12431186
- Smith et al. 2022, wearable vertical oscillation validity (PLoS One): https://pmc.ncbi.nlm.nih.gov/articles/PMC9671438

---
## 5. Building mileage safely

### 5a. How common are running injuries?
- **Per hour of running (Videbæk et al. 2015, Sports Med meta-analysis, 13 studies):** novices ~**17.8 injuries per 1,000 h**; recreational runners ~**7.7 per 1,000 h**; range 2.5 (track athletes) to 33 (novices). Novices are roughly twice as likely to get hurt per hour run.
- **Per runner (Kakouris et al. 2021, J Sport Health Sci systematic review):** average injury incidence ~40% and prevalence ~45% across studies (wide spread; definitions differ). Most injured sites: knee, lower leg, ankle/foot.
- **Most common specific injuries (incidence):** Achilles tendinopathy (~10%), medial tibial stress syndrome / "shin splints" (~9%), patellofemoral pain (~6%), plantar fasciitis (~6%), ankle sprain (~6%). By prevalence, patellofemoral pain leads (~17%), then shin splints, plantar fasciitis, iliotibial band syndrome and Achilles. In ultra-runners: ankle, knee, lower leg.
- **Risk factors (umbrella review, Correia et al. 2024):** previous injury, training errors (volume/intensity changes), health/lifestyle and some biomechanical factors are linked to injury, but the underlying reviews are low quality. **BMI (Naderi et al. 2026, 35 cohorts):** each +1 kg/m² ≈ 5% higher injury hazard; higher BMI ↔ patellofemoral pain; **lower** BMI ↔ stress fractures (bone-health/energy-availability signal).

### 5b. The 10% rule — what the evidence says
- **RCT (Buist et al. 2008, GRONORUN, n=532 novices):** a graded 13-week plan built on the 10% rule did **not** reduce injuries vs a standard 8-week plan (20.8% vs 20.3%).
- **Cohort (Nielsen et al. 2014, JOSPT, n=874 novices with GPS watches):** no overall difference between <10%, 10–30% and >30% weekly progression, but runners who increased weekly distance **>30% over 2 weeks** had more "distance-related" injuries (patellofemoral pain, ITBS, shin splints, etc.; HR 1.59, borderline significance).
- **Interpretation:** 10% per week is a reasonable conservative habit, not a proven threshold. Weekly-total rules miss what happens **within** the week.

### 5c. The single-run spike (the Garmin cohort)
- **Frandsen et al. 2025, BJSM (Garmin-recorded data; 5,205 runners, 588,071 sessions, 18 months; 35% got an overuse injury):** when **one run was >10% longer than the longest run in the previous 30 days**, injury rate rose: small spike (>10–30%) HRR 1.64; moderate (>30–100%) HRR 1.52; large (>100%) HRR 2.28. **Week-to-week ratio showed no relationship**, and the acute:chronic workload ratio showed an inverse (counter-intuitive) pattern.
- **Practical rule:** keep each run ≤ ~10% longer than the longest run of the past month; build long runs gradually; be careful with "one-off" long races or group runs. (Also summarised in `what-helps-interventions.md` §7.)
- **Watch gap:** Garmin's load ratio and Running Tolerance work on weekly loads; none of the major platforms (verified below, §9) explicitly warns about a single-session spike vs the 30-day longest run.

### 5d. Cadence increase for injury
- **Biomechanics:** +5–10% step rate lowers knee energy absorption, braking and vertical excursion; +10% also lowers hip adduction moments (Heiderscheit et al. 2011). Meta-analysis (Anderson et al. 2022, Sports Med Open, 37 studies): increasing step rate gives **strong** evidence of reduced knee flexion, **moderate** evidence of shorter step, less hip adduction and lower knee extensor moment, **limited** evidence of lower patellofemoral joint stress and braking; but it **feels harder**, more awkward, and may slightly raise energy cost at first.
- **Clinical:** in runners with patellofemoral pain, +10% step rate with a metronome/watch improved pain and function at 4 weeks and 3 months (Bramah et al. 2019, case series n=12; umbrella review Petri et al. 2026: most consistent short-term benefit is with cadence and "soft landing" cues). **Prevention** evidence is weaker.
- **Bone stress:** in collegiate cross-country runners, each +1 step/min was associated with ~5% lower bone-stress-injury risk (Kliethermes et al. 2021, BJSM, n=54); high-school runners with ≤164–166 steps/min had ~6× higher odds of shin injury than those ≥174–178 (Luedke et al. 2016).
- **How to apply:** only for runners with a relevant problem (anterior knee pain, shin/bone stress history, heavy heel-striking overstride): raise cadence by 5–10% from the person's own baseline at the same pace (Garmin cadence alerts or metronome), over 4–8 weeks. No universal target.

### 5e. Footwear and injury
- **Pronation-based selection is weakly supported.** In 927 novices all given neutral shoes, moderate pronators had **no higher** injury risk than neutral feet over 1 year (actually fewer injuries per 1,000 km) (Nielsen et al. 2014, BJSM). Impact forces and pronation are not reliable injury predictors (Nigg et al. 2015, BJSM review, proposing the "comfort filter").
- **But:** one blinded RCT (Malisoux et al. 2016, BJSM, n=372) found motion-control shoes lowered injury risk overall (HR 0.55), mainly in pronated feet (HR 0.34). So the label is **Contested**, not "proven useless".
- **Cushioning:** in an RCT of 848 recreational runners, a softer version of the same shoe had lower injury risk than a harder one (hard vs soft HR 1.52; Malisoux et al. 2021); in a secondary analysis, runners who **perceived** more cushioning and liked their shoes more had 50–75% lower injury risk (Malisoux et al. 2025).
- **Practical:** choose a shoe that feels comfortable on a test run ("comfort filter"); change shoe types gradually; reserve super shoes for races/key sessions at first (§3c).

### 5f. Running surfaces
- No good prospective trials link surface (asphalt vs trail vs track vs treadmill) to injury risk. Softer/uneven surfaces change mechanics and raise energy cost (e.g., grass raised energy cost and HR vs track in trained runners; Alda-Blanco et al. 2024). Common coaching advice to vary surfaces and avoid sudden switches (e.g., to steep downhill trails or a cambered road) is reasonable but **Weak** evidence.

### 5g. Other things that prevent injuries (brief; see `what-helps-interventions.md` §7.4)
- Strength training reduces sports injuries broadly (Strong in sport overall, Moderate for running specifically). Adequate energy intake protects bone. Sleep <7 h is associated with more injuries in athletes (observational).

**Evidence labels:** Novices injure ~2× more per hour — **Strong**. 10% weekly rule prevents injury — **not supported** by the one RCT (**Weak**). Single-run spike >10% above the 30-day longest run increases risk — **Moderate** (one large cohort; observational). Cadence +5–10% reduces joint loading — **Strong** (biomechanics); reduces pain in patellofemoral pain — **Moderate**; prevents injuries — **Weak**. Pronation-based shoe selection — **Contested**. Surfaces — **Weak**.

**Sources**
- Videbæk et al. 2015, injuries per 1,000 h by runner type (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC4473093
- Kakouris, Yener & Fong 2021, running injuries by pathology (J Sport Health Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC8500811
- Correia et al. 2024, risk factors umbrella review (J Sport Health Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC11336318
- Naderi et al. 2026, BMI and running injuries meta-analysis (PLoS One): https://pmc.ncbi.nlm.nih.gov/articles/PMC13862237
- Buist et al. 2008, GRONORUN 10% rule RCT (Am J Sports Med): https://pubmed.ncbi.nlm.nih.gov/17940147/
- Nielsen et al. 2014, weekly distance progression and injury (JOSPT): https://pubmed.ncbi.nlm.nih.gov/25155475/
- Frandsen et al. 2025, single-session spikes, Garmin cohort (BJSM): https://pubmed.ncbi.nlm.nih.gov/40623829/
- Heiderscheit et al. 2011, step rate and joint mechanics (MSSE): https://pmc.ncbi.nlm.nih.gov/articles/PMC3022995
- Anderson et al. 2022, step rate meta-analysis (Sports Med Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC9441414
- Bramah et al. 2019, +10% step rate in patellofemoral pain (Am J Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC6883353
- Petri et al. 2026, gait retraining umbrella review (Sports Med Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC13269574
- Kliethermes et al. 2021, step rate and bone stress injury (BJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC8336536
- Luedke et al. 2016, step rate and shin injury in high-school runners (MSSE): https://pubmed.ncbi.nlm.nih.gov/26818150/
- Nielsen et al. 2014, foot pronation and injury in neutral shoes (BJSM): https://pubmed.ncbi.nlm.nih.gov/23766439/
- Nigg et al. 2015, running shoe myths and comfort filter (BJSM): https://pubmed.ncbi.nlm.nih.gov/26221015/
- Malisoux et al. 2016, motion control vs standard shoes RCT (BJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC4853529
- Malisoux et al. 2021, shoe cushioning RCT forces (Eur J Sport Sci): https://pubmed.ncbi.nlm.nih.gov/32781913/
- Malisoux et al. 2025, perceived cushioning and injury (Eur J Sport Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC12541242
- Alda-Blanco et al. 2024, surface and energy cost (Sports): https://pmc.ncbi.nlm.nih.gov/articles/PMC11679710

---
## 6. Marathon and half-marathon: fueling, caffeine, heat, taper, pacing, "the wall"

### 6a. Carbohydrate before and during the race
- **Position stand (ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada, Thomas et al. 2016):** for events >90 min, carbohydrate loading of ~10–12 g/kg/day for 36–48 h; during exercise ~30–60 g/h for 1–2.5 h and **up to ~90 g/h for events >2.5–3 h**, using mixed sugars (glucose/maltodextrin + fructose, "multiple transportable carbohydrates") to absorb more.
- **Meta-analysis (Ramos-Campo et al. 2024, 136 studies):** carbohydrate during endurance exercise reliably improves performance; effects are larger in longer events and in less-trained people; in that analysis, dose and form did not clearly change the size of the benefit.
- **Above 90 g/h:** 120 g/h (maltodextrin:fructose 1:0.8) better preserved critical power after 3 h of cycling than 60 g/h (Norte et al. 2026, n=16). Claims of a metabolic advantage of 120 g/h in elite marathoners have been challenged on methodological grounds (Podlogar & Rowlands 2026). For most recreational marathoners **60–90 g/h** is the evidence-based target; 90–120 g/h is an elite/ultra experiment that requires gut training. **Moderate**.
- **Gut training (Martinez et al. 2023, Sports Med systematic review, 8 studies):** ~2 weeks of repeatedly taking carbohydrate during training cut gut discomfort by ~47% and carbohydrate malabsorption by 45–54% in some studies; results inconsistent across others. In elite athletes, 2 weeks of very-high-carb diet + gut training had only minor effects (King et al. 2022). Practise race fueling in long runs anyway — it's cheap and lowers the chance of race-day GI trouble. **Moderate–Weak**.
- **Heat raises carbohydrate use:** hot conditions and dehydration both increase carbohydrate oxidation and glycogen use (Mougin et al. 2025, Sports Med meta-analysis, 51 studies) — fuel earlier on hot days.

### 6b. Caffeine
- **ISSN position stand (Guest et al. 2021):** **3–6 mg/kg** consistently improves endurance performance (moderate-to-large, most consistent of all exercise types), usually taken ~60 min before; minimal effective dose may be ~2 mg/kg; **~9 mg/kg** gives more side-effects without extra benefit. Responses vary between people; habitual intake does not reliably abolish the effect. Late-day caffeine harms sleep (see `what-helps-interventions.md` §5.4). **Strong**.

### 6c. Heat
- **Impact:** marathon times slow progressively as WBGT (heat index used in sport) rises from 5–10 °C to 20–25 °C; top men were 1.7% off course records at 5–10 °C vs 4.5% at 20–25 °C, and **slower runners lose proportionally more** (Ely et al. 2007, MSSE, 7 marathons, decades of data). Recreational runners' finish times varied ~11% with race-day temperature conditions (Inoue et al. 2026).
- **Heat acclimation (Racinais et al. 2015, consensus, BJSM/Sports Med):** the single most effective strategy; **repeated exercise-heat exposures over 1–2 weeks** (adaptations such as lower HR, earlier/greater sweating, plasma volume expansion start within days; most within ~2 weeks). Start races hydrated; pre-cooling and cooling during the event help. Heat illness and hyponatraemia are in `heart-and-endurance-risks.md` §6.
- **Garmin:** shows heat-acclimation status (from temperature >22 °C with phone weather data, GPS activities only) and adjusts VO2max for heat/altitude (§4).

### 6d. Taper
- **Meta-analysis (Bosquet et al. 2007, MSSE, 27 studies):** best results with a **~2-week taper**, **volume cut by ~41–60%** (progressive/exponential), **intensity kept** and **frequency kept** (overall performance effect size ~0.59–0.72).
- **Recreational marathoners (Smyth & Lawlor 2021, >158,000 runners):** **strict** (progressive) tapers beat relaxed ones; a strict 3-week taper was associated with a median **5.5-min (2.6%) faster** finish vs a minimal taper; women benefited more than men. Observational.
- **Practical:** 2–3 weeks; reduce volume progressively (e.g., ~20–25%, ~40%, ~60% of peak); keep a few short race-pace or faster efforts; don't add new training. **Strong (principles)**.

### 6e. Pacing and "the wall"
- **The wall (hitting the wall = sudden late-race slowdown, usually after ~30 km, mostly from glycogen depletion):** in >4 million race records, **28% of men vs 17% of women** hit the wall (Smyth 2021, PLoS One). In 873,334 Berlin finishers, ≥20% second-half slowdown occurred in ~18% of men vs ~10% of women (adjusted OR 3.9) (Seffrin et al. 2026, Sci Rep).
- **Starting too fast is the main controllable cause:** runners who ran the first half at >94% of their training-derived critical speed were much more likely to slow by >25% (Smyth & Muniz-Pumares 2020; §2). Faster runners pace more evenly; slower runners and men show bigger positive splits (Ristanović et al. 2026 narrative review).
- **Even or slightly negative splits:** most marathon world records were run at near-even pace; for recreational runners, aim for even effort (even pace on flat courses; adjust for hills/wind), first half no faster than goal pace, and fuel from early on. Positive splitting by a few percent is normal; >10% indicates over-ambitious pacing, under-fueling or heat. **Moderate (observational, consistent)**.
- **Marathon pace benchmarks:** recreational marathoners ran at ~85% of critical speed on average (93% for 2:30 runners, 79% for 6-hour runners) (Smyth & Muniz-Pumares 2020). Use realistic predictions (§4 Race Predictor; Riegel in `health-aging-metrics.md` §12).

**Evidence labels:** Carbohydrate during races >1–2 h improves performance — **Strong**. 60–90 g/h with mixed sugars — **Strong (position stands)**; >90 g/h — **Contested**. Gut training — **Moderate–Weak**. Caffeine 3–6 mg/kg — **Strong**. Heat slows marathons, slower runners more — **Strong**. Heat acclimation 1–2 weeks — **Strong**. 2-week taper with ~40–60% volume cut — **Strong**; 3-week strict taper for recreational marathoners — **Moderate (observational)**. Even pacing reduces wall risk — **Moderate**.

**Sources**
- Thomas, Erdman & Burke 2016, ACSM/AND/DC position on nutrition and athletic performance (MSSE): https://pubmed.ncbi.nlm.nih.gov/26891166/
- Ramos-Campo et al. 2024, carbohydrate feeding meta-analysis (Crit Rev Food Sci Nutr): https://pubmed.ncbi.nlm.nih.gov/37449467/
- Norte et al. 2026, 0/60/120 g/h carbohydrate and critical power (Scand J Med Sci Sports): https://pmc.ncbi.nlm.nih.gov/articles/PMC13282445
- Podlogar & Rowlands 2026, critique of 120 g/h claims in elite marathoners (J Appl Physiol): https://pubmed.ncbi.nlm.nih.gov/42284230/
- Martinez et al. 2023, gut-training systematic review (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC10185635
- King et al. 2022, high-carb diet and gut training in elite athletes (Nutrients): https://pmc.ncbi.nlm.nih.gov/articles/PMC9105618
- Mougin et al. 2025, heat/dehydration and carbohydrate use meta-analysis (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC12559103
- Guest et al. 2021, ISSN position stand on caffeine: https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221
- Ely et al. 2007, weather and marathon performance (MSSE): https://pubmed.ncbi.nlm.nih.gov/17473775/
- Inoue et al. 2026, temperature and recreational marathon times (Physiol Rep): https://pmc.ncbi.nlm.nih.gov/articles/PMC13554990
- Racinais et al. 2015, consensus on training and competing in the heat (BJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC4602249
- Bosquet et al. 2007, tapering meta-analysis (MSSE): https://pubmed.ncbi.nlm.nih.gov/17762369/
- Smyth & Lawlor 2021, tapers in 158,000 recreational marathoners (Front Sports Act Living): https://pmc.ncbi.nlm.nih.gov/articles/PMC8506252
- Smyth 2021, how recreational marathoners hit the wall (PLoS One): https://pmc.ncbi.nlm.nih.gov/articles/PMC8133477
- Seffrin et al. 2026, sex differences in hitting the wall, Berlin Marathon (Sci Rep): https://pmc.ncbi.nlm.nih.gov/articles/PMC13328548
- Ristanović et al. 2026, pacing profiles review (Medicina): https://pmc.ncbi.nlm.nih.gov/articles/PMC13515297
- Smyth & Muniz-Pumares 2020, critical speed and marathon pacing (MSSE): https://pmc.ncbi.nlm.nih.gov/articles/PMC7664951

---
## 7. Age and running (masters runners)

### Key findings
- **Shape of the decline (Tanaka & Seals 2008, J Physiol review):** peak endurance performance holds until ~35, declines modestly until ~50–60, then declines progressively faster. Main driver: **falling VO2max** (lower max HR, stroke volume and O2 extraction); lactate threshold falls partly as a consequence; **running economy does not worsen with age** in trained runners. Much of the decline is driven by doing less training volume and intensity, not only by biology.
- **Real-world longitudinal data (Lepers, Burfoot & Stapley 2021, 40 runners who broke 3 h in five consecutive decades):** marathon speed fell only ~**0.67% per year (~7% per decade)** up to ~60 years with consistent training (PB 2:23 at ~29 years; slowest decade ~26 min slower). This is a best-case "keep training" benchmark.
- **Masters are improving faster than younger runners** in participation and performance; running declines more with age than cycling; sex differences stay fairly stable across ages; maintaining training stimulus is the single most important way to slow decline (Lepers & Stapley 2016).
- **Recovery:**
  - After a 55-km trail race, masters (~46 y) and younger (~31 y) runners had similar muscle damage, but masters recovered strength and efficiency more slowly (Easthope et al. 2010).
  - After 60 min of downhill running, middle-aged (~44 y) and young men recovered at similar rates over 48 h (Markus et al. 2022); after HIIT, well-trained ~47-year-olds recovered like ~25-year-olds (Hottenrott et al. 2022).
  - Narrative review (Borges et al. 2016): an age effect on recovery may exist but is smaller than assumed; inactivity explains much of what looks like ageing. **Contested/Weak** — mostly small studies, mostly men.
- **Use age-grading** to compare performances across ages (tables and benchmarks in `health-aging-metrics.md` §12).

### How to train after 40 / 50 / 60 (evidence-informed defaults)
1. **Keep some intensity.** The steepest losses come from dropping fast running; keep 1–2 quality sessions/week (threshold, intervals, strides, hills) — supports VO2max, the main thing that declines. **Moderate**.
2. **Lift heavy, twice a week.** Heavy strength training improves running economy (§3) and counters age-related loss of muscle power, tendon stiffness and bone. **Strong** for strength/muscle; **Moderate** for running performance in masters specifically.
3. **Allow more spacing between hard days if needed.** Use 48–72 h between hard sessions (e.g., 2 hard days in a 9–10-day cycle instead of 7 if recovery lags). Judge by session quality, soreness and morning HRV/RHR trends, not Garmin Recovery Time alone. **Weak–Moderate**.
4. **Protect against injury:** more tendon/calf work (Achilles and calf injuries rise with age), progress long runs per §5c, and consider cadence and surface variety. **Weak–Moderate**.
5. **Protein and energy:** older athletes need more protein per meal to stimulate muscle building (see `what-helps-interventions.md` §4.1). **Strong** (muscle protein synthesis).
6. **Max HR falls with age**, so HR zones must be re-checked (§8). Trained masters can have max HR well above formula predictions.
7. **Heart screening:** sudden-onset breathlessness, chest pain, palpitations or AF alerts are not training issues — see `heart-and-endurance-risks.md`.

**Evidence labels:** Plateau to ~35, modest decline to 50–60, steeper after — **Strong (consistent cross-sectional + longitudinal)**. ~0.5–1%/year slowing with consistent training up to 60 — **Moderate**. Masters recover more slowly — **Contested** (small studies disagree). Keep intensity + strength training to slow decline — **Moderate**.

**Sources**
- Tanaka & Seals 2008, endurance performance in masters athletes (J Physiol): https://pubmed.ncbi.nlm.nih.gov/17717011/
- Lepers & Stapley 2016, master athletes extending endurance limits (Front Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC5149541
- Lepers, Burfoot & Stapley 2021, sub-3-h marathoners over five decades (Front Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC7959843
- Easthope et al. 2010, trail race recovery in young vs master runners (Eur J Appl Physiol): https://pubmed.ncbi.nlm.nih.gov/20703499/
- Markus et al. 2022, recovery after downhill running, young vs middle-aged (Front Physiol): https://pubmed.ncbi.nlm.nih.gov/35774290/
- Hottenrott et al. 2022, HIIT recovery in younger vs older athletes (Sports): https://pmc.ncbi.nlm.nih.gov/articles/PMC8822894
- Borges et al. 2016, performance and recovery kinetics in masters athletes (J Aging Phys Act): https://pubmed.ncbi.nlm.nih.gov/25880787/

---
## 8. Heart-rate zone setup

### 8a. Max HR: formulas vs testing
- **220 − age** has no solid scientific origin and large individual error; better population formulas exist but all have wide individual error.
  - **Tanaka et al. 2001 (JACC; meta-analysis of 351 studies, 18,712 people + lab validation in 514):** HRmax ≈ **208 − 0.7 × age**; same for men and women and across activity levels. 220 − age **underestimates** max HR in older adults (at 60: 220−age = 160 vs Tanaka 166).
  - **Gellish et al. 2007 (longitudinal, 908 tests over 25 years):** HRmax ≈ **207 − 0.7 × age**.
  - **Individual error:** in 230 adults, mean biases were small (−3 to +6 bpm) but limits of agreement were **~±18–24 bpm** for every equation (Martin et al. 2025). In 4,043 runners with lab tests, formulas had RMSE ~9–10 bpm (Kasiak et al. 2023). Self-reported field HRmax of 4,375 endurance athletes was ~5–6 bpm **higher** than Fox (220−age)/Tanaka predictions, with limits of agreement about −19 to +9 bpm (Ausland, Kelemen & Seiler 2026). Shookster et al. 2020: wide limits of agreement for all 9 common equations.
  - **Women:** the Gulati formula (206 − 0.88 × age) exists but performed poorly in a general sample (Shookster 2020); a measured value is best (also `women-health.md`).
- **Field test (for healthy people without cardiac symptoms or risk factors that need clearance):** after a thorough warm-up, 2–3 hard 2–3-minute uphill efforts with the last one all-out, or the final 400–800 m of a 5 km race, with a **chest strap**. Highest reliable value seen = working max HR. Garmin can auto-detect max HR during activities. Wrist sensors can lock onto cadence and spike falsely, so check the HR trace.

### 8b. Zone systems
- **% of max HR (Garmin default table):** Z1 50–60%, Z2 60–70%, Z3 70–80%, Z4 80–90%, Z5 90–100%. Simple, but if max HR is a formula guess, every zone inherits that error.
- **% heart-rate reserve (Karvonen):** target HR = resting HR + % × (max HR − resting HR). Accounts for a low resting HR; used by ACSM for exercise prescription. Still depends on max HR.
- **% of lactate-threshold HR (LTHR):** anchors zones to a physiological landmark (from a 30-min TT or Garmin's LT test, §2). Usually the best choice for runners who can do a threshold test; doesn't need max HR.
- **Where thresholds fall in trained runners (Esteve-Lanao et al. 2026, 1,411 runners with gas-exchange tests):** VT1 at **~85% of peak HR** (SD ±4.6%) and VT2 at **~94%** (±2.5%); speeds at VT1/VT2 were ~74% and ~88% of the speed at VO2peak. Male beginners had different relative values from elite men; women's values were more stable across levels.
  - **Implication:** for a trained runner, Garmin's "Zone 2" (60–70% HRmax) sits well **below** the first threshold — the physiologists' "easy/Zone 1" spans roughly Garmin Z1–Z3 and part of Z4. Confusing the 5-zone "Zone 2" with the 3-zone "Zone 1 (below VT1)" is a frequent source of "zone 2 training" mix-ups online. For untrained people, VT1 can be at a lower % of max.
- **Why formula zones can be badly off:** a 15 bpm error in max HR moves every %HRmax boundary by ~10–14 bpm — enough to label a threshold run "Zone 3" or an easy jog "Zone 4". Fixed %HRmax also doesn't place different people in the same physiological domain (Jamnick et al. 2020, §2).

### 8c. Cardiac (cardiovascular) drift
- **What:** during steady prolonged exercise, HR creeps up and stroke volume falls even at constant pace, mainly with heat, dehydration and duration; started ~10–20 min in (Coyle & González-Alonso 2001). In 35 °C heat, high-fit women's HR rose ~15 bpm over 45 min at the same workload and their VO2max fell 16% (Stone et al. 2025) — drift reflects real loss of capacity, not just a "number".
- **Practical consequences:**
  - On hot or long runs, holding a fixed HR forces pace to slow — that's appropriate for easy runs. For races, pace by effort/pace, not HR.
  - **Aerobic decoupling** (change in pace-to-HR ratio from first to second half of a steady run) is used by coaches as an endurance marker; a common rule-of-thumb is <5% for a well-conditioned steady run (vendor convention; one ML study in cyclists linked drift/decoupling improvements to training response — Barsumyan et al. 2025). **Weak** as a validated metric but useful as a personal trend on comparable routes and weather.
  - Garmin does not show drift/decoupling natively for runs; third-party analysis tools compute it.

### 8d. Practical setup checklist for the agent
1. Get a real max HR (race/field test or lab) or an LTHR (30-min TT / Garmin guided test with strap). If neither: use 208 − 0.7 × age as a starting point and say it may be off by ±10–20 bpm.
2. Prefer **LTHR-based** or **HRR-based** zones; re-check yearly (max HR falls ~0.7 bpm/year) and after big fitness changes.
3. Cross-check easy-run zones with the **talk test** (§2): if the person can't speak in full sentences, it's not easy regardless of the zone label.
4. Expect drift in heat; don't chase HR targets in hot races.

**Evidence labels:** Formula max HR has ±10–20 bpm individual error — **Strong**. 208 − 0.7 × age better than 220 − age in older adults — **Strong**. Threshold-anchored zones better reflect physiology than %HRmax — **Moderate–Strong**. Cardiac drift with heat/duration — **Strong**. Decoupling as fitness metric — **Weak**.

**Sources**
- Tanaka, Monahan & Seals 2001, age-predicted maximal HR revisited (JACC): https://pubmed.ncbi.nlm.nih.gov/11153730/
- Gellish et al. 2007, longitudinal age–HRmax model (MSSE): https://pubmed.ncbi.nlm.nih.gov/17468581/
- Martin et al. 2025, HRmax equation accuracy across fitness levels (PLoS One): https://pmc.ncbi.nlm.nih.gov/articles/PMC12574831
- Kasiak et al. 2023, HRmax models in 4,043 runners and 1,026 cyclists (J Clin Med): https://pubmed.ncbi.nlm.nih.gov/37109218/
- Ausland, Kelemen & Seiler 2026, field vs lab HRmax in 4,375 endurance athletes (Front Sports Act Living): https://pmc.ncbi.nlm.nih.gov/articles/PMC13136085
- Shookster et al. 2020, accuracy of HRmax equations (Int J Exerc Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC7523886
- Esteve-Lanao et al. 2026, HR and speed at ventilatory thresholds in 1,411 runners (Sports): https://pmc.ncbi.nlm.nih.gov/articles/PMC12845794
- Garmin manual (Fenix 7), Setting Your Heart Rate Zones: https://www8.garmin.com/manuals-apac/webhelp/fenix7series/EN-SG/GUID-00BAAF63-A747-4EC1-BAE0-94795CF53B76-2794.html
- Garmin manual (Fenix 6 Pro), About Heart Rate Zones (zone table): https://www8.garmin.com/manuals-apac/webhelp/fenix6proseries/EN-SG/GUID-6B9EB233-9B22-4233-8CD4-699A3CA85A61-2123.html
- Coyle & González-Alonso 2001, cardiovascular drift (Exerc Sport Sci Rev): https://pubmed.ncbi.nlm.nih.gov/11337829/
- Stone et al. 2025, heat production, drift and VO2max in women (MSSE): https://pubmed.ncbi.nlm.nih.gov/39160757/
- Barsumyan et al. 2025, drift and decoupling to quantify training response (Front Artif Intell): https://pmc.ncbi.nlm.nih.gov/articles/PMC12271085

---
## 9. Gaps: what current companies are missing (running performance)

### 9a. Feature comparison (checked Dec 2026)

**Key:** **Yes** = offered · **Partial** = limited, model-only, accessory-only or paid · **No** = not offered · **None found** = searched official docs/2025–26 reviews and found nothing (not proven absent) · **Unknown** = not verified in this pass. Features are often tied to specific models or subscriptions; check the device before relying on a cell. See `company-comparison.md` for the wider health-feature table (Oura, Amazfit and others).

| Feature | Garmin | Coros | Polar | Apple | WHOOP | Suunto | Samsung | Google (Pixel/Fitbit) |
|---|---|---|---|---|---|---|---|---|
| Lactate-threshold (HR/pace) estimate | Yes (guided test with strap; auto-detect) | Yes (Running Fitness Test → threshold pace and HR) | Unknown (thresholds used by features; auto-estimate not confirmed) | None found | No (no running metrics) | Partial (ZoneSense HRV-based aerobic/anaerobic zones; chest strap) | Unknown | None found |
| Wrist running power (no pod) | Yes | Yes (all watches, outdoor modes) | Yes | Yes | No | Partial (confirmed on 9 Peak Pro; others unverified) | Unknown | None found |
| Race-time predictor | Yes (VO2max + history) | Yes (EvoLab) | Yes (Running Index → race estimates in Flow) | None found | No | None found (Race 2 review) | Unknown | None found |
| Running dynamics (GCT, vertical oscillation, stride) | Yes (HRM-Pro/HRM 600/pod; some wrist) | Partial (POD accessory) | Unknown | Yes (wrist) | No | None found (Race 2 review) | Yes (asymmetry, contact/flight time, regularity, stiffness, vertical) | Yes (Pixel Watch 3–5; Premium) |
| Short- vs long-term load (fatigue/ACWR-style) | Yes (Load Ratio) | Yes (Load Impact vs Base Fitness, Fatigue) | Yes (Training Load Pro, 7 vs 28 days) | Yes (training load 7 vs 28 days) | Unknown (Strain is daily) | Yes (TSS/CTL/ATL/TSB) | Partial (cardio load) | Yes (Cardio Load) |
| In-run fueling reminders | Partial (time/distance "eat" alerts) | Partial (time-based nutrition alerts) | **Yes** (FuelWise smart carbs by intensity) | Partial (generic time alerts) | None found | Unknown | Unknown | Unknown |
| Heat/altitude acclimation adjusts fitness metrics | **Yes** | None found (EvoLab page) | Unknown | Unknown | Unknown | None found (ZoneSense FAQ: heat effects need more research) | Unknown | Unknown |
| Weekly running-load / impact guard | Yes (Running Tolerance, 2025+ models) | Partial (recommended 7-day load range) | Unknown | Unknown | No | Unknown | Unknown | Unknown |
| **Single-run spike warning** (run >10% longer than longest in past 30 days) | None found | Unknown | Unknown | None found | None found | Unknown | Unknown | Unknown |
| Critical speed / D′ from training data | None found | None found | None found | Unknown | No | None found | Unknown | Unknown |
| Cardiac drift / aerobic decoupling shown | None found | Unknown | Unknown | Unknown | No | Unknown | Unknown | Unknown |
| Uncertainty range shown on race prediction / threshold | None found | Unknown | Unknown | Unknown | No | Unknown | Unknown | Unknown |
| Independent peer-reviewed validation of its LT estimate | Yes (2 studies, mixed) | Partial (1 study, n=17) | Unknown | n/a | n/a | None found | Unknown | n/a |

**Table sources:** Garmin manuals and blog (see §2, §4, §8 source lists) · Garmin Running Tolerance (Garmin blog, IT): https://www.garmin.com/it-IT/blog/running/running-economy-running-tolerance/ · Coros EvoLab: https://coros.com/evolab · Coros Running Fitness Test: https://coros.com/stories/coros-metrics/running-fitness-test · Coros wrist power: https://support.coros.com/hc/en-us/articles/360048461372-Training-with-Running-Power-on-COROS-Watch · Polar Vantage V3 features: https://www.polar.com/us-en/vantage/v3/explore · Polar FuelWise: https://support.polar.com/en/fuelwise · Polar Running Index: https://support.polar.com/e_manuals/vantage-v3/polar-vantage-v3-user-manual-english/running-index.htm · Polar Training Load Pro: https://support.polar.com/uk-en/training-load-pro · Apple running metrics: https://support.apple.com/guide/watch/apd73a43493f/watchos · Fueling alerts across brands (Tom's Guide, 20 Mar 2026): https://www.tomsguide.com/wellness/smartwatches/your-running-watch-can-remind-you-when-to-take-energy-gels-during-long-workouts-heres-how-to-do-it-with-garmin-apple-coros-and-polar · WHOOP for running (trackervs, Apr 2026): https://trackervs.com/review/whoop-for-running/ · Suunto Race 2 review (DC Rainmaker, Aug 2025 — *supplementary*): https://www.dcrainmaker.com/2025/08/suunto-race-2-in-depth-review-finally-accurate.html · Suunto ZoneSense FAQ: https://www.suunto.com/sports/News-Articles-container-page/zonesense-faq/ · Suunto wrist power: https://www.suunto.com/sports/News-Articles-container-page/run-with-power/ · Samsung advanced running metrics (Android Authority, Sept 2024): https://www.androidauthority.com/samsung-advanced-running-metrics-3479928 · Samsung Running Analysis/Coach (Samsung Newsroom, Apr 2026): https://news.samsung.com/uk/world-health-day-2026-how-jacob-kiplimos-galaxy-watch-turns-data-into-world-record-performance · Google running form metrics: https://support.google.com/googlehealth/answer/15400594?hl=en · Google Cardio Load: https://support.google.com/googlehealth/answer/15402655?hl=en · Load-ratio cells for Apple/Polar/Google also in `company-comparison.md`.

### 9b. Ranked gaps

**Critical**
1. **No single-session spike guard.** The strongest new injury signal in recreational runners — a run >10% longer than the longest run of the past 30 days (HRR 1.5–2.3; Frandsen 2025, Garmin data) — is not surfaced by any brand checked, while weekly ratios (which showed no or inverse association in that study) are. *Idea:* warn before/after any planned or completed run that exceeds the 30-day longest run by >10%, and cap long-run progression in plans.
2. **Estimates shown as exact numbers with no error bars.** Garmin LT pace was 12–26% off in two independent studies; half-marathon prediction ran ~5–6% fast; VO2max ±3–5 ml/kg/min; nightly HRV MAPE ~10%. No brand checked shows a range or confidence. *Idea:* show ranges ("1:52–2:02"), flag low-confidence days (wrist HR during intervals, heat, trail), and add a weekly-volume correction to marathon predictions.
3. **Zone defaults that mislead.** Default %HRmax zones from age formulas can be 10–20 bpm off, and the 5-zone "Zone 2" is far below the physiological first threshold in trained runners (VT1 ≈ 85% HRmax). *Idea:* prompt for a max-HR or LTHR test, explain 3-zone vs 5-zone, and cross-check easy runs with the talk test/RPE.

**Important**
4. **No critical speed from everyday data.** CS can be estimated from best 400 m / 800 m / 5 km efforts in training and predicts marathon time (~8% error) plus a pacing ceiling (first half >94% CS → high risk of big slowdown). Not offered natively by any brand checked (Stryd does CP for power users).
5. **Race fueling is mostly a timer.** Only Polar models carbohydrate need by intensity. None checked builds a race-day plan to 60–90 g/h with heat adjustment, links it to gut-training long runs, or warns when pacing is above sustainable CS.
6. **Cardiac drift/decoupling not shown.** A simple, physiologically meaningful endurance and heat-strain marker on easy and long runs; available in third-party tools only.
7. **Intensity distribution reported in the wrong frame.** Watches report time in 5 HR zones; research uses 3 threshold-anchored zones, and HR-based counts under-count interval time vs pace-based counts (Bellinger 2020). *Idea:* show weekly easy/threshold/hard split by pace **and** HR.
8. **Composite scores lack validation and published weights.** Training Readiness, Training Status, Recovery Time, Endurance/Hill Score, Running Economy and Running Tolerance have no independent peer-reviewed validation found.
9. **Taper and masters guidance.** No brand checked plans a progressive 2–3-week taper by default for user-built plans, or adjusts recovery spacing and strength prompts for age.

**Nice-to-have**
10. Personal n-of-1 tests (super shoes vs trainers, caffeine dose) using repeatable HR-at-pace sessions.
11. Cadence-retraining programme (+5–10% over weeks) for runners logging knee/shin pain.
12. Strength-training prompts tied to running economy evidence (heavy, 2×/week).
13. Shoe tracking linked to type (plated shoes phased in for races/key sessions).

---

## 10. Where the evidence is thin (caveats for the agent)
- **Garmin composite metrics** (Readiness, Status, Recovery Time, Endurance/Hill Score, Running Economy, Running Tolerance, Training Effect): no independent validation found; vendor white papers only.
- **Garmin LT pace and race predictor:** only 1–2 small studies each (n=20–26 for Garmin); results disagree on direction for LT pace; no study of the marathon prediction vs actual marathons.
- **Norwegian/double-threshold:** elite case data plus one small 4-week RCT in 20 trained men; nothing in recreational runners.
- **Polarized vs pyramidal:** short, small trials; performance differences null on meta-analysis; one large RCT (Qin 2025) has unusually large effects.
- **Super shoes at slow speeds and for injury:** a handful of small crossover studies; injury effects unknown.
- **Injury prevention:** the single-run spike finding is one (large) observational cohort; cadence evidence for *prevention* is weak; surfaces have no good trials; shoe-pronation evidence is contested (one RCT favoured motion-control shoes for pronators).
- **Masters recovery:** small, mostly male samples with conflicting results.
- **Women:** most running-performance, threshold and device-validation studies are male-dominated (e.g., the Garmin cohort was 22% female; the double-threshold RCT and sub-3 longitudinal cohort were almost all men).
- **Fueling above 90 g/h, gut training, aerobic decoupling, DFA-α1/ZoneSense:** limited or contested.
