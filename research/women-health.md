# Women's Health & Fitness — Evidence Reference for Agents (Part D)

*Compiled 26 Dec 2026. Companion to `README.md` and the other files in `research/`. Those files already cover general HRV/RHR/temperature interpretation, iron tests (tests-biomarkers.md §3.6), iron supplements (medicines-supplements.md §2.10), how hormonal contraception changes readings (medicines-supplements.md §1) and HRT and skin (skin-korea-japan.md). This file adds women-specific physiology, guidelines and device features, and points back to those files where they overlap.*

---

## 0. Rules for the agent (read first)

1. **Reference material, not medical advice.** Report evidence and guidelines. Never suggest starting, stopping or dosing hormones (contraception, HRT, testosterone, fertility drugs), iron or any prescription drug. For those, say "discuss with a clinician" (GP, gynaecologist, menopause specialist, sports-medicine doctor).
2. **Ask about hormonal status before reading the data.** Natural cycle, which hormonal contraception (combined pill / ring / patch, progestin-only pill, implant, injection, hormonal IUD, copper IUD), pregnant, postpartum or breastfeeding, peri- or post-menopausal, HRT. Each changes what "normal" looks like for temperature, RHR and HRV.
3. **Compare like with like.** In a natural cycle, compare a day with the *same phase* of earlier cycles, not with last week. A late-luteal fall in HRV and rise in RHR is expected physiology and not poor recovery.
4. **Never treat a wearable cycle prediction as contraception** unless it is a regulated product used exactly as labelled (Natural Cycles with a supported device). Retrospective ovulation estimates (Apple, Oura's standard view, Garmin, WHOOP) are *not* contraception.
5. **Red flags: say plainly "see a clinician".** Periods stop for ≥3 months (not pregnant, not on a method that stops bleeding); new irregular cycles in an athlete; a bone stress injury; very heavy bleeding (soaking a pad or tampon every 1–2 h, clots); bleeding after menopause; in pregnancy, any ACOG warning sign (vaginal bleeding, fluid leak, chest pain, calf pain or swelling, regular painful contractions, dizziness, headache, muscle weakness affecting balance, shortness of breath before exertion); RHR that stays well above baseline after the first trimester with symptoms.
6. **Group averages hide big individual differences.** Cycle-phase effects on performance are trivial on average but can matter for one person (symptoms, heavy bleeding, migraine). Use the person's own logged data.
7. **Women are under-represented in the research behind most algorithms (§7).** Say so when a norm, zone or score comes from male-dominated data.
8. **Evidence labels:** **Strong** = consistent meta-analyses/RCTs or major guidelines; **Moderate** = several good observational studies or smaller RCTs; **Weak** = single studies, small samples, manufacturer data; **Contested** = good studies disagree.

---

## 1. The menstrual cycle: HR, HRV, temperature, breathing, sleep and performance

**Basics.** A typical cycle is 21–35 days (median ~27–28 d in large wearable data sets). Follicular phase: day 1 of bleeding to ovulation, oestrogen rising. Luteal phase: ovulation to next period, progesterone high, then both hormones fall in the last few days. Progesterone raises core temperature and breathing drive and is the hormone most tied to the HRV drop.

### 1.1 Key findings with numbers

| Signal | What happens | Size | Evidence |
|---|---|---|---|
| **Resting / sleeping HR** | Lowest early in cycle (≈day 5), highest late luteal (≈day 26) | Wrist PPG during sleep: +2.1 bpm fertile window vs menses; +3.8 bpm mid-luteal vs menses (91 women, 274 LH-confirmed cycles). WHOOP data (11,590 women, 45,811 cycles): RHR amplitude ≈2.7 bpm in natural cycles vs ≈0.3 bpm on the pill. Chest-ECG study: late luteal +4.7 bpm vs follicular (20 women). | **Strong** (direction); size varies by person |
| **HRV (RMSSD, HF)** | Higher in follicular, lower in luteal, lowest just before menses | Meta-analysis (37 studies, 1,004 women): follicular→luteal d = −0.39; follicular→premenstrual d ≈ −1.3. WHOOP: RMSSD amplitude ≈4.7 ms natural vs ≈−0.5 ms on pill. 2026 living review of wearable HRV (16 studies): **3–9%** difference in time-domain HRV across the cycle. Progesterone, not oestradiol, predicts the within-person drop. | **Strong** |
| **Skin / wrist / finger temperature** | Biphasic: rises after ovulation, falls at menses | Wrist sensors: sustained 3-day rise in 82% of 437 cycles; early-luteal ≈+0.33 °C vs fertile window; 86% of shifts on or after ovulation day. Wrist temperature tracks hormones less tightly than oral basal body temperature (more noise). | **Strong** (pattern); **Moderate** (wrist precision) |
| **Respiratory rate** | Slightly higher in luteal phase (progesterone stimulates breathing) | Small (fractions of a breath/min in wearable data); bigger swings in women with longer cycles | **Moderate** |
| **Sleep** | Subjective quality worse in the ~3 premenstrual days and early menses; objective sleep mostly stable. Luteal phase: more stage-2 sleep and spindles, slightly less REM, blunted temperature rhythm. Athletes: shorter sleep and lower efficiency on night 1–2 of menses, mainly in those with symptoms. | Small on average; larger with PMS/PMDD, cramps | **Moderate** |
| **Sleep → cycle** | Short or irregular sleep linked to irregular cycles | Stanford/WHOOP (2,596 women, 42,759 cycles, 1.2 M days): <~7.3 h sleep and 6-vs-8 h night-to-night swings associated with more cycle irregularity; a 10% fall in weekly sleep raised RHR ≈1.2% in either phase. | **Moderate** (observational) |
| **Age, BMI, contraception** | Cycle-related swings in RHR/HRV shrink with age, higher BMI and hormonal contraception | WHOOP: age negatively associated with amplitude (p < 0.001); pill users nearly flat | **Moderate** |

**What this means for readiness scores.** A generic "recovery" score that does not know the phase will mark many late-luteal days as "poor recovery" when they are normal physiology. Only Oura is verified to adjust readiness for the cycle (see §9 table). Practical rule: compare HRV/RHR to the same cycle day in earlier cycles, or compare follicular-to-follicular.

**Premenstrual disorders.** Two 2026 wearable studies (Huawei tracker, 193 women; textile ECG, 20 women) found HRV falls before menses in everyone, but lower HRV tracks worse symptoms only in women with PMS/PMDD. Promising, not yet diagnostic. **Weak–Moderate.**

### 1.2 Performance and cycle-phase-based training

| Finding | Numbers | Evidence |
|---|---|---|
| Performance across phases (McNulty et al. 2020 meta-analysis, 78 studies) | Early follicular (menses) **trivially** lower: ES −0.06 (95% CrI −0.16 to 0.04); largest pairwise effect early vs late follicular −0.14. Evidence quality "low" in 42% of studies. Authors: no general guidelines possible; individualise. | **Strong** that average effect is trivial |
| Strength across phases | Umbrella review (Colenso-Semple 2023): premature to say hormones change acute strength or long-term gains. A 2024 meta-analysis (22 studies, 433 women) reported small–medium strength advantages in late follicular/ovulation, but with 3–7 studies per comparison and poor phase verification. | **Contested** (most rigorous work: no effect) |
| Muscle protein synthesis | Rigorous 2025 study (12 women, hormone-verified, isotopes + biopsies): no phase effect on MPS or breakdown | **Moderate** |
| Phase-based resistance training (more training in follicular phase) | Kissow 2022 review: a few small trials suggest follicular-heavy training may help strength/mass; not confirmed. 2025 RCT (49 endurance-trained women) of follicular- vs luteal-based sprint intervals: VO2max improved only in the follicular group. | **Weak / Contested** |
| Substrate use, vascular function, hypertrophy | Systems review (2023): differences between phases are subtle; no compelling effect on performance or hypertrophy | **Moderate** |

**Bottom line for the agent:** do not prescribe training by phase as a rule. Do adjust for *symptoms* (cramps, heavy bleeding, migraine, poor sleep) the person logs, and look for personal patterns across ≥3 cycles.

### 1.3 Hormonal contraception (HC)

| Finding | Numbers | Evidence |
|---|---|---|
| Performance on the combined pill vs natural cycles (Elliott-Sale 2020 meta-analysis, 42 studies, 590 women) | Possibly slightly lower on average, but effect most likely trivial; performance steady across pill-taking vs pill-free days; 83% of studies moderate-to-very-low quality. No general advice for or against. | **Strong** (trivial effect) |
| HRV and RHR | HC users show a flatter, lower HRV pattern (living review 2026; WHOOP amplitude near zero on the pill) | **Moderate** |
| Temperature | Combined methods suppress ovulation, so there is no post-ovulation temperature rise. Temperature-based ovulation estimates are invalid. Withdrawal-week bleeding is not a true period. | **Strong** (mechanism) |
| Hormonal IUD (levonorgestrel) and progestin-only pills | Many users still ovulate, so some cycle signal may remain; patterns are irregular and studies few | **Weak** |
| Other effects | Combined pill raises CRP and SHBG and lowers free testosterone. Effect on training adaptations is unclear. | **Moderate** for blood markers, **Weak** for adaptation |

See medicines-supplements.md §1 for the reading-change table.

**Sources §1**
- McNulty KL et al. 2020, *Sports Med* — cycle phase & performance meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/
- Elliott-Sale KJ et al. 2020, *Sports Med* — oral contraceptives & performance meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC7497464/
- Schmalenberger KM et al. 2019, *J Clin Med* — HRV across the cycle meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC6912442/
- Schmalenberger KM et al. 2020, *J Clin Med* — progesterone drives HRV change: https://pmc.ncbi.nlm.nih.gov/articles/PMC7141121/
- Living systematic review 2026, *Sports Med* — wearable HRV across cycle, HC, life stages: https://pmc.ncbi.nlm.nih.gov/articles/PMC13198475/
- Shilaih M et al. 2017, *Sci Rep* — sleeping pulse rate across cycle: https://pmc.ncbi.nlm.nih.gov/articles/PMC5431053/
- Shilaih M et al. 2018, *Biosci Rep* — wrist skin temperature & ovulation: https://pmc.ncbi.nlm.nih.gov/articles/PMC6265623/
- Wrist skin temperature vs hormones 2024, *npj Women's Health*: https://pmc.ncbi.nlm.nih.gov/articles/PMC11452339/
- Jasinski SR et al. 2024, *npj Digit Med* — WHOOP "cardiovascular amplitude": https://pmc.ncbi.nlm.nih.gov/articles/PMC11666598/
- Gonzalez A, O'Day J et al. 2026, *npj Digit Med* — 2,596 women, sleep & cycle: https://pmc.ncbi.nlm.nih.gov/articles/PMC13482339/ ; Stanford summary: https://news.stanford.edu/stories/2026/09/menstrual-cycle-biometric-signals-wearable-device-sleep
- Nocturnal HRV & premenstrual symptoms 2026, *Front Digit Health*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13789949/ ; Huawei HRV & PMDs 2026, *Arch Womens Ment Health*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13342218/
- Baker FC & Lee KA 2018 / 2022, *Sleep Med Clin* — menstrual cycle effects on sleep: https://pubmed.ncbi.nlm.nih.gov/30098748/ ; https://pubmed.ncbi.nlm.nih.gov/35659080/
- Athletes' sleep during menses 2020, *J Clin Sleep Med*: https://pmc.ncbi.nlm.nih.gov/articles/PMC7953999/
- Colenso-Semple LM et al. 2023, *Front Sports Act Living* — umbrella review: https://pmc.ncbi.nlm.nih.gov/articles/PMC10076834/
- Strength-by-phase meta-analysis 2024, *Sports*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10818650/
- MPS across phases 2025, *J Physiol*: https://pmc.ncbi.nlm.nih.gov/articles/PMC11870050/
- Kissow J et al. 2022, *Sports Med* — phase-based resistance training: https://pubmed.ncbi.nlm.nih.gov/35471634/
- Phase-based sprint interval RCT 2025, *Mol Cell Proteomics*: https://pmc.ncbi.nlm.nih.gov/articles/PMC12538072/
- Systems-physiology review of cycle & OCs 2023, *J Appl Physiol*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10979803/

---

## 2. Wearable cycle, ovulation and contraception features: how accurate?

### 2.1 How they work
All current devices use the same physiology from §1: the post-ovulation rise in overnight skin/finger temperature (≈0.2–0.5 °C), often combined with sleeping HR, HRV and respiratory rate, plus the period dates you log. Two very different product types exist:
- **Wellness cycle tracking** (Apple, Oura, Garmin, WHOOP, Samsung, Google/Fitbit, Polar via Clue, Amazfit/Zepp): predicts periods and fertile windows, and some estimate ovulation *after* it happens. Not regulated as contraception; each company says not to use it for birth control.
- **Regulated digital contraception:** **Natural Cycles** (NC°) is the only FDA-cleared birth-control app. It decides each day whether a day is fertile ("red") or not ("green") and can take temperature from an oral thermometer or from supported wearables.

### 2.2 Accuracy evidence

| Product / method | What was tested | Result | Evidence |
|---|---|---|---|
| **Oura** physiology-based ovulation detection (Thigpen et al. 2025, *JMIR*) | 1,155 ovulatory cycles, ~964–1,007 users; reference = day after last positive home LH test | Detected ovulation in **96.4%** of cycles; mean absolute error **1.26 days** vs **3.44 days** for calendar counting; calendar error rose to 6.6 days in irregular cycles, Oura's did not. All authors are Oura employees; LH tests self-reported. | **Moderate** (large, but manufacturer-run, not independent) |
| **Apple Watch** retrospective ovulation estimate (Series 8+/Ultra) | Apple's support page | Needs ≈2 cycles of nightly wear and period logs; turns off if a "cycle factor" (e.g., hormonal contraception, pregnancy) is logged. Apple publishes **no accuracy figure** there and says estimates do not guarantee ovulation occurred and are not for birth control. | **Weak** (no public validation found in 2026 search) |
| Wrist-worn medical bracelet (Ava-type) (*Sensors* 2023) | 61 women, 205 cycles + 6,081 real-world cycles | Mean error 0.31 days; 75% of fertile days identified within ±2 days (retrospective), 74% prospectively | **Moderate** |
| Wrist skin temperature in general (Shilaih 2018) | 136 women, 437 cycles, LH-confirmed | Sustained rise detected in 82% of cycles; most shifts on/after ovulation, so temperature *confirms* rather than *predicts* ovulation | **Moderate** |
| Calendar-only apps vs temperature apps vs Natural Cycles (NC-authored, 2026, 543,167 cycles with LH tests) | Fertile days wrongly labelled "safe" | Calendar apps: **67%** of cycles had ≥1 at-risk day, modelled pregnancy risk **22%** (65% with irregular cycles; abstract does not state the time frame); BBT-supported apps: 41%, ≈9%; NC: 3% of cycles | **Moderate** (company-authored; direction consistent with physiology) |
| **Natural Cycles** effectiveness | US cohort 2021 (5,879 women); Canadian cohort 2024 (8,798 women); wearable vs thermometer 2026 (195,027 women) | Typical use ≈**93%** effective (13-cycle pregnancy ≈5–7%); perfect use ≈**98%**. Canada: typical-use Pearl Index 4.3, perfect-use 1.7. With wearables: typical-use 13-cycle pregnancy **4.7% vs 7.3%** with an oral thermometer unadjusted, but **no difference after adjusting** for demographics; users kept using it longer. All by NC staff. | **Moderate** (real-world, large, company-run). For comparison, the pill is ≈93% typical use. |

### 2.3 Regulatory status (verified Dec 2026)
- **Natural Cycles:** FDA De Novo 2018 (app); 510(k) for **Oura** integration **2021**; **Apple Watch** 2023; a 2024 clearance with a change-control plan used for later hardware (NC° Band); 2025 clearance for over-the-counter and prescription use; July 2026 clearance for a new machine-learning algorithm. **Garmin** integration launched 31 Mar 2026 (fēnix 8, Forerunner 570/970, Venu 4, Venu X1), using overnight skin temperature. **Samsung** Galaxy Watch5+ temperature-based cycle tracking was built with Natural Cycles technology (2023), but Samsung's own feature is wellness, not contraception.
- **Oura's own** Fertile Window / Cycle Insights: wellness, not FDA-cleared. (Oura's birth-control path is via the NC app.)
- **Apple, Garmin, WHOOP, Google, Polar, Amazfit** own cycle features: wellness only.

### 2.4 Things that break temperature-based cycle features
- Combined hormonal contraception (no ovulation, so no shift); progestin-only methods (irregular).
- Fever/illness, alcohol, late meals, hot or cold bedroom, poor fit, travel/jet lag, shift work, irregular sleep (Apple asks for ≥4 h sleep on ≥5 nights).
- Anovulatory cycles: common in adolescents, perimenopause, PCOS, breastfeeding, low energy availability (§5). No shift appears, so a missing ovulation estimate can itself be informative.
- Antipyretics (paracetamol/NSAIDs) blunt temperature (medicines-supplements.md §1).

### 2.5 What this means for the agent
- Retrospective ovulation estimates are good enough to learn your pattern and to confirm luteal-phase length. Luteal phase shorter than ~10 days or repeated "no ovulation detected" is worth logging and showing a clinician if you're trying to conceive or have symptoms.
- Only a regulated app used as labelled counts as contraception. Its typical-use effectiveness is similar to the pill, but lower than IUDs/implants (>99%).

**Sources §2**
- Thigpen N et al. 2025, *JMIR* — Oura ovulation detection: https://jmir.org/2025/1/e60667 ; Oura blog: https://ouraring.com/blog/oura-ovulation-detection-algorithm-validation-study/
- Apple support — retrospective ovulation estimates: https://support.apple.com/120357
- Apple Women's Health Study update 2023: https://www.apple.com/newsroom/2023/03/findings-from-apple-womens-health-study-advance-science-around-menstrual-cycles/
- Wrist-worn device & ovulation 2023, *Sensors*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10747116/
- Fertile-window misclassification in period apps 2026, *Eur J Contracept Reprod Health Care*: https://doi.org/10.1080/13625187.2026.2669220
- Natural Cycles with wearable vs thermometer 2026, *Eur J Contracept Reprod Health Care*: https://doi.org/10.1080/13625187.2026.2671267
- Natural Cycles US cohort 2021, *J Womens Health*: https://pubmed.ncbi.nlm.nih.gov/33370220/ ; Canadian cohort 2024 (preprint): https://doi.org/10.1101/2024.09.13.24313618
- Natural Cycles FDA history and 2026 algorithm clearance: https://www.contemporaryobgyn.net/view/natural-cycles-receives-fda-clearance-for-ai-powered-fertility-algorithm
- Garmin + Natural Cycles (31 Mar 2026): https://www.prnewswire.com/news-releases/natural-cycles-integration-unlocks-fda-cleared-birth-control-app-for-users-with-select-garmin-smartwatches-302728969.html
- Samsung cycle tracking support: https://www.samsung.com/us/support/answer/ANS10004563/ ; Samsung + Natural Cycles 2023: https://news.samsung.com/us/samsung-natural-cycles-partner-advanced-temperature-based-cycle-tracking-galaxy-watch5-series
- Polar + Clue: https://www.polar.com/us-en/bonus-packs/clue
- Google + Flo Health partnership (Oct 2026): https://blog.google/products-and-platforms/products/google-health/commitment-womens-health-flo-health-partnership/

---

## 3. Perimenopause and menopause

**Definitions.** Perimenopause: cycles become irregular (STRAW+10 stages), often from the early-to-mid 40s, lasting ~4–8 years. Menopause: 12 months after the final menstrual period (FMP); median age ≈51. Postmenopause follows.

### 3.1 What shows up in wearable data

| Signal | What to expect | Evidence |
|---|---|---|
| **Cycle length** | Early perimenopause: cycle-to-cycle length differs by ≥7 days; late: gaps of ≥60 days. Logged period data alone can flag this. | **Strong** (STRAW+10 staging) |
| **Temperature / ovulation estimates** | More cycles without a temperature shift (anovulation); erratic night-time temperature spikes with hot flashes. Cycle-prediction features become unreliable. | **Moderate** |
| **Hot flashes (vasomotor symptoms, VMS)** | Hot flashes cause a quick rise in skin conductance and skin temperature plus a short HR rise. Research algorithms using wrist skin conductance + PPG + temperature + motion reached >90% sensitivity at ~96% specificity (lab, 27 flashes, 3 women); a 2026 free-living real-time system is in preprint. **No mainstream watch/ring measures skin conductance overnight for this purpose; none offers validated hot-flash detection.** | **Weak** (small studies) |
| **Sleep** | Self-reported sleep disturbance is more common in peri- and post-menopause than premenopause (meta-analysis of 24 studies, 63,542 women; effect small but significant; varies by ethnicity). Night sweats fragment sleep (more wake after sleep onset). | **Moderate** |
| **HRV / RHR** | HRV tends to decline after menopause beyond what age alone explains (2026 living review of wearable HRV); hot flashes are linked to lower vagal activity. Cycle-related HRV/RHR swings flatten. | **Moderate** (direction), **Weak** (size) |
| **VO2max / fitness** | VO2max falls with age in both sexes (see health-aging-metrics.md §2). Early postmenopause had higher fitness and lower arterial stiffness than late postmenopause in a 2026 cross-sectional study (125 women). Whether menopause itself *speeds up* VO2max decline is not well established. In the CARDIA cohort (2026), fitter women reported fewer severe hot flashes. | **Weak–Moderate** |

### 3.2 Bone and muscle: why strength and impact training matter most here

| Finding | Numbers | Evidence |
|---|---|---|
| Bone loss speeds up around the final period (SWAN, 862 women) | Loss starts ~1 year before the FMP and is fastest from 1 year before to 2 years after. Over 10 years: lumbar spine −10.6% (7.4% in the transmenopause), femoral neck −9.1%. Higher BMI and African-American heritage → slower loss; Japanese and Chinese heritage → faster loss. | **Strong** |
| Activity during the transition (SWAN 2023, 875 women) | Increasing leisure-time activity from early to late perimenopause was linked to slower femoral-neck BMD loss | **Moderate** (observational) |
| **LIFTMOR RCT** (101 postmenopausal women with low bone mass, mean age 65) | 8 months, twice weekly, supervised high-intensity resistance (≥85% 1RM: deadlift, squat, overhead press) + jumping-chin-ups/drop landings vs low-intensity home program: lumbar spine BMD **+2.9% vs −1.2%**, femoral neck **+0.3% vs −1.9%**, better function, +0.2 cm height vs −0.2 cm. One minor adverse event. Supervised, progressive. | **Moderate** (one good RCT, replicated in men: LIFTMOR-M) |
| Exercise types and BMD (network meta-analysis 2025, 55 RCTs, 3,453 older postmenopausal women) | Multicomponent training improved femoral neck BMD (MD +0.02 g/cm²); combined and mind-body programs ranked high at other sites. Effects are small but meaningful because the untreated trend is loss. | **Moderate** |
| Exercise + calcium/vitamin D vs supplements alone (2025 meta-analysis, 13 RCTs) | Lumbar spine SMD +0.31; femoral neck SMD +0.47 | **Moderate** |
| Muscle | Lean mass and strength fall with oestrogen loss and age; resistance training is the main lever (see what-helps-interventions.md). Protein ≥1.0–1.2 g/kg/day is commonly advised for older adults. | **Moderate** |

### 3.3 Hormone therapy (HRT / MHT): where guidance stands (Dec 2026)
*Evidence summary only. Whether to use HRT is a decision for the person and their clinician.*

- **Menopause Society (formerly NAMS) 2022 position statement:** HRT is the most effective treatment for hot flashes and genitourinary symptoms and prevents bone loss and fracture. For women **under 60 or within 10 years of menopause** without contraindications, benefit-risk is favourable for bothersome hot flashes and bone-loss prevention. Risks depend on type, dose, duration, route (transdermal estrogen has lower clot risk than oral), timing and progestogen use. Treatment is individualised and reviewed periodically. **Strong** (guideline).
- **NICE NG23 (major update Nov 2024; last amended Apr 2026 on unscheduled bleeding while on HRT):** similar; adds that CBT is an option for hot flashes and mood/sleep symptoms, and gives absolute-risk tables for breast cancer, clots, stroke and dementia. **Strong** (guideline).
- **FDA boxed-warning change:** announced 10 Nov 2025; FDA asked 29 companies to update labels. **12 Feb 2026:** first 6 products relabelled (systemic combined, estrogen-alone, progestogen for women with a uterus, and vaginal estrogen), removing boxed-warning statements on cardiovascular disease, breast cancer and probable dementia. **30 Oct 2026:** 3 estradiol patches added (9 products in total so far). The rest are still being updated. The FDA cited randomised data showing lower all-cause mortality and fractures when HRT starts within 10 years of menopause (generally before 60).
- **Reactions:** The European Menopause and Andropause Society (EMAS) welcomed the change but warned against swinging to over-prescribing. It said HRT is *not* for preventing heart disease or dementia in women without symptoms, and not as "anti-ageing". Their phrase: "appropriate prescribing, not maximal prescribing." Other clinicians urge extra care when starting after 60–65. **Contested** (how far to extend use beyond symptom relief).
- **Non-hormonal prescription options for hot flashes:** fezolinetant (FDA 2023; liver-test monitoring warning added 2024) and elinzanetant (FDA approved 24 Oct 2025), both neurokinin-receptor blockers. **Strong** (RCTs) for reducing frequency vs placebo.
- **Exercise for hot flashes:** meta-analysis of 21 RCTs (2,884 women): small improvement in severity (SMD 0.25, very-low-certainty evidence) that disappeared when high-risk-of-bias trials were removed; no effect on frequency. Exercise helps sleep, mood, bone, muscle and heart, but is not a proven hot-flash treatment. **Weak**.

### 3.4 What this means for the agent
- When a woman in her 40s shows rising cycle-length variability, more nights with temperature spikes, worse sleep and falling HRV, perimenopause is a likely explanation. Suggest logging symptoms (e.g., the Menopause Impact Scale in Oura or Garmin symptom logging) and discussing with a clinician. Do not label it "overtraining".
- Recovery scores built on HRV will look worse through this transition. Compare with a new rolling baseline.
- Prioritise heavy, progressive resistance and impact training (if cleared by a clinician when bone density is low), plus protein and calcium/vitamin D from food.

**Sources §3**
- STRAW+10 staging (Harlow et al. 2012): https://pmc.ncbi.nlm.nih.gov/articles/PMC3340903/
- Hot-flash multi-sensor classification 2021 (IEEE EMBC): https://pubmed.ncbi.nlm.nih.gov/34891695/ ; free-living hot-flash detection preprint 2026: https://doi.org/10.21203/rs.3.rs-9974484/v1
- Menopause and sleep disturbance meta-analysis 2014, *Menopause*: https://pubmed.ncbi.nlm.nih.gov/24800878/
- Wearable HRV living review 2026: https://pmc.ncbi.nlm.nih.gov/articles/PMC13198475/
- CARDIA fitness & hot flashes 2026, *Menopause*: https://doi.org/10.1097/gme.0000000000002850 ; postmenopausal stage, arterial stiffness & fitness 2026, *Physiol Rep*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13140205/
- Greendale GA et al. 2012, *JBMR* — SWAN BMD loss around the FMP: https://pmc.ncbi.nlm.nih.gov/articles/PMC3378821/
- SWAN physical activity & BMD 2023, *Lancet Reg Health Am*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10060105/
- Watson SL et al. 2018, *JBMR* — LIFTMOR RCT: https://pubmed.ncbi.nlm.nih.gov/28975661/ ; LIFTMOR-M 2020: https://pubmed.ncbi.nlm.nih.gov/32176813/
- Exercise & BMD network meta-analysis 2025, *Front Physiol*: https://pmc.ncbi.nlm.nih.gov/articles/PMC12507884/ ; exercise + Ca/vit D meta-analysis 2025, *Nutrients*: https://pmc.ncbi.nlm.nih.gov/articles/PMC12735737/
- Exercise & vasomotor symptoms meta-analysis 2022, *Climacteric*: https://pubmed.ncbi.nlm.nih.gov/35904028/
- The Menopause Society 2022 HT position statement: https://pubmed.ncbi.nlm.nih.gov/35797481/
- NICE NG23 Menopause (updated Nov 2024, amended 15 Apr 2026): https://www.nice.org.uk/guidance/ng23
- FDA, label changes approved 12 Feb 2026: https://www.fda.gov/news-events/press-announcements/fda-approves-labeling-changes-menopausal-hormone-therapy-products ; HHS fact sheet Nov 2025: https://www.hhs.gov/press-room/fact-sheet-fda-initiates-removal-of-black-box-warnings-from-menopausal-hormone-replacement-therapy-products.html ; 3 more products 30 Oct 2026: https://www.contemporaryobgyn.net/view/fda-removes-boxed-warnings-from-3-more-menopausal-hormone-therapy-products
- EMAS statement on the FDA decision: https://emas-online.org/emas-statement-on-the-fda-decision-to-remove-black-box-warnings-from-menopausal-hormone-therapy-mht/emas-news
- Elinzanetant FDA approval (24 Oct 2025): https://www.ajmc.com/view/fda-approves-elinzanetant-a-hormone-free-option-for-hot-flashes-in-menopause
- Oura Menopause Insights / hormonal birth control (May 2026): https://www.fonearena.com/blog/481589/oura-adds-hormonal-birth-control-support-and-menopause-insights.html ; Garmin peri/menopause symptom logging: https://www.garmin.com/en-US/blog/general/track-your-perimenopause-and-menopause-symptoms/

---

## 4. Pregnancy and postpartum

### 4.1 Exercise guidance

| Guideline / study | Key points | Evidence |
|---|---|---|
| **ACOG Committee Opinion 804 (2020)** | Without obstetric or medical contraindications, physical activity in pregnancy is safe and desirable. Women who did vigorous exercise before pregnancy can generally continue with some adjustments. Observational benefits: less gestational diabetes, fewer caesarean and instrumental births, faster postpartum recovery; activity also helps prevent postpartum depression. Target ≈150 min/week moderate activity. Use perceived exertion or the "talk test" rather than fixed HR zones, because HR responses change in pregnancy. Avoid contact/collision sports, activities with high fall risk, scuba diving, skydiving and "hot" yoga/pilates (overheating); unacclimatised exercise above ~6,000 ft needs care. Stop and seek care for warning signs: vaginal bleeding, regular painful contractions, fluid leakage, shortness of breath before exertion, dizziness, headache, chest pain, muscle weakness affecting balance, calf pain or swelling. Postpartum: resume gradually as soon as medically safe. | **Strong** (guideline) |
| **2019 Canadian guideline (SOGC/CSEP, *BJSM*)** | ≥150 min/week moderate activity over ≥3 days; mix aerobic and resistance; daily pelvic-floor training; benefits moderate and no harms identified for those without contraindications. | **Strong** |
| **Davenport 2018 meta-analysis** (106 studies, 273,182 women) | Exercise-only interventions cut the odds of gestational diabetes (OR 0.62), gestational hypertension (OR 0.61) and pre-eclampsia (OR 0.59). About 600 MET-min/week (~140 min brisk walking) gave ≥25% lower odds. | **Strong** |
| **Return to running postnatally** (Goom, Donnelly & Brockwell 2019; adopted in NHS leaflets) | Not before ~12 weeks postpartum, after a graded programme. Pre-run checks: walk 30 min, single-leg balance 10 s, single-leg squats ×10, jog on the spot 1 min, hops ×10 per leg, forward bounds ×10, all without symptoms; strength checks such as 20 single-leg calf raises, sit-to-stands, side-lying abductions, bridges. Red flags needing a pelvic-health physio: urinary or faecal leakage, vaginal heaviness/bulge, pelvic or low-back pain, a bulging abdominal gap. Consider sleep, breastfeeding, energy intake and caesarean healing. | **Moderate** (expert consensus; little trial data) |

### 4.2 What wearables show in pregnancy

| Signal | Typical pattern | Evidence |
|---|---|---|
| Night-time HR (Oura, 10,318 pregnancies, 2025) | Rises steadily to ≈**+10 bpm** above pre-pregnancy, peaks ≈week 32, then falls after birth | **Moderate** (large observational) |
| HRV | Falls by >15 ms, mirroring HR | **Moderate** |
| Temperature | ≈**+0.3 °C** by week 9 (the post-ovulation rise does not fall back), then gradually declines toward birth | **Moderate** |
| Respiratory rate | Peaks ≈week 9 then declines | **Moderate** |
| Sleep | 1st trimester: ~+30 min in bed, ~+15 min sleep, ~+15 min awake; 3rd trimester: less sleep, more wake | **Moderate** |
| Steps | ≈2,000 fewer by week 8; >2,500 fewer near birth | **Moderate** |
| Pregnancy loss | Deviations in time in bed, sleep, temperature, breathing rate and HR appeared ~2 weeks before loss in group data. **Not a diagnostic or early-warning tool for one person.** | **Weak** for individual use |

**What this means for the agent:**
- In pregnancy, RHR up and HRV down are expected; readiness/recovery scores built for non-pregnant users will read "low" for months. Don't call this poor recovery or overtraining. Use effort, symptoms and the talk test.
- Temperature-based cycle features and BP estimates (e.g., WHOOP Blood Pressure Insights says it is not for pregnant users; README §2.12) do not apply.
- Any ACOG warning sign → contact a maternity provider. High BP with headache or visual change could be pre-eclampsia; a wearable cannot rule this out.
- Postpartum: HR and HRV usually return toward baseline over weeks; broken sleep with a newborn dominates every score. Periods may not return while breastfeeding.

**Sources §4**
- ACOG Committee Opinion 804 (2020), *Obstet Gynecol*: https://pubmed.ncbi.nlm.nih.gov/32217980/ ; full text: https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period
- Mottola MF et al. 2019 Canadian guideline, *BJSM*: https://pubmed.ncbi.nlm.nih.gov/30337460/
- Davenport MH et al. 2018, *BJSM* — exercise & GDM/hypertension/pre-eclampsia: https://pubmed.ncbi.nlm.nih.gov/30337463/
- Oura pregnancy trajectories 2025, *JMIR mHealth uHealth*: https://pmc.ncbi.nlm.nih.gov/articles/PMC12603580/ ; Oura sleep across trimesters 2026: https://pmc.ncbi.nlm.nih.gov/articles/PMC13864835/
- Goom T, Donnelly G, Brockwell E 2019 — Returning to running postnatal guideline: https://athleticsni.org/download/files/Returning_to_running_postnatal_guideline_for_medical_health_and_fitness_professionals_managing_this_population.05.pdf ; BJSM infographic 2020: https://pubmed.ncbi.nlm.nih.gov/32376675/ ; NHS (RUH Bath) leaflet: https://www.ruh.nhs.uk/patients/patient_information/PHY047_Return_to_running.pdf
- Garmin pregnancy tracking: https://www.garmin.com/en-US/blog/general/pregnancy-tracking/

---

## 5. RED-S / REDs and low energy availability (LEA)

**Definition.** Low energy availability = too little energy left for body functions after exercise. Energy availability (EA) = (energy intake − exercise energy expenditure) ÷ kg fat-free mass (FFM). Long-term "problematic" LEA causes **Relative Energy Deficiency in Sport (REDs)**: hormonal, bone, metabolic, immune, cardiovascular, mental-health and performance effects in women *and* men. The older "Female Athlete Triad" (energy, menstrual function, bone) is the female subset.

### 5.1 Key findings

| Finding | Numbers | Evidence |
|---|---|---|
| **IOC 2023 consensus** (Mountjoy et al., *BJSM*) | Updated models; new **REDs Clinical Assessment Tool v2 (CAT2)** with a green/yellow/orange/red traffic light. LEA can be short and adaptable or long and problematic. Low *carbohydrate* availability adds risk. Mental health and LEA are linked both ways. | **Strong** (consensus) |
| EA thresholds | ≈45 kcal/kg FFM/day ≈ adequate; 30–45 reduced; **≤30 associated with health effects**. The 30 figure comes from short lab studies of sedentary women and is a guide, not a diagnostic cut-off. Men may show effects at ≈9–25. The **2025 Female Athlete Triad Coalition update** moves away from a single EA threshold. | **Moderate** |
| CAT2 severe primary indicators | Primary amenorrhoea (no periods by 15 with other puberty signs, or by 14 without); functional hypothalamic amenorrhoea ≥**12** consecutive missed cycles; clinically low testosterone (men) | **Strong** (consensus tool) |
| CAT2 primary indicators | Functional amenorrhoea **3–11** missed cycles; low T3 (lowest quartile or below); **≥1 high-risk bone stress injury** (femoral neck, hip, sacrum, pelvis) or **≥2 low-risk BSIs** in 2 years, or ≥6 months lost to BSI; BMD Z-score **< −1** or falling; eating-disorder scores (EDE-Q global >2.30 women) or diagnosis; low testosterone (men) | **Strong** (consensus tool) |
| CAT2 secondary indicators | Oligomenorrhoea (cycles >35 days, ≤8 periods/yr); one low-risk BSI; raised total/LDL cholesterol; clinically diagnosed depression/anxiety | **Strong** (consensus tool) |
| CAT2 "potential" indicators (not scored) | **Lack of ovulation**; low resting metabolic rate; falling iron/haemoglobin; urinary incontinence; sleep disturbance; mood changes; extreme bradycardia (**HR <40** adults, <50 adolescents); BP <90/60; symptomatic orthostatic hypotension | **Weak–Moderate** |
| Serious medical indicators (immediate attention) | HR ≤30 adults (≤45 adolescents), BP ≤90/45, orthostatic drop >20/10 mmHg, ECG abnormalities, electrolyte problems, BMI ≤75% of median | **Strong** (consensus) |
| CAT2 validity (2024, 213 elite athletes) | 55% green, 36% yellow, 5% orange, 4% red. Worse categories had more amenorrhoea, BSIs, lower T3/testosterone/BMD and a higher risk of later BSI. | **Moderate** |
| Swedish national-team athletes (2026, n=43) | 53% classified with REDs (74% of them female), mostly mild | **Weak** (small) |
| Hormonal contraception **masks** menstrual signs | CAT2 says not to score menstrual and sex-hormone indicators in athletes on hormonal contraception. Withdrawal bleeds do not prove adequate energy. 2025 Triad update: restoring periods alone isn't enough; ovulation and normal hormones return only after several normal-length cycles. | **Strong** |
| Screening questionnaires | LEAF-Q (women) and LEAM-Q (men) are widely used; useful for screening, not diagnosis | **Moderate** |

### 5.2 What may show up in wearable data (none is diagnostic)
- **Periods stop or cycles lengthen** (>35 days) in someone not pregnant and not on a bleeding-suppressing method: the most important signal. Cycle-tracking apps already have this data.
- **No post-ovulation temperature rise for several cycles** (anovulation) in a naturally cycling woman: a CAT2 "potential" indicator. Temperature-sensing wearables can see this. *No company was found that flags it as an energy-deficiency warning.*
- **Falling resting HR and lower night-time temperature** with stable or falling performance: low T3 slows metabolism. Easy to misread as "getting fitter". **Weak** evidence for using this alone.
- **Rising training load with flat or falling weight logs, poor sleep, low mood, frequent illness, stalled performance:** pattern fits LEA but also overtraining, iron deficiency or thyroid disease.
- **Bone stress injury** history: ask about it. Women runners with menstrual dysfunction have a higher BSI risk.
- **Calorie burn** shown by wearables is ±20–30% off at the individual level (README §2.8), so wearable-based EA calculations are rough at best.

### 5.3 What this means for the agent
- Treat missed periods in an active woman as a health signal, not a convenience. Suggest a sports-medicine doctor or GP visit (and a sports dietitian). Don't recommend calorie targets or weight loss in this context.
- Avoid praising very low RHR or weight loss in someone with missing periods.
- Be careful with language about weight and body shape. Eating disorders are common in this group.

**Sources §5**
- Mountjoy M et al. 2023, *BJSM* — IOC REDs consensus: https://pubmed.ncbi.nlm.nih.gov/37752011/ ; full text: https://bjsm.bmj.com/content/57/17/1073
- REDs CAT2 tool (BJSM/IOC; copy hosted by a clinician): https://theclimbingdoctor.com/wp-content/uploads/2025/08/REDs-CAT-2.pdf
- CAT2 in 200+ elite athletes 2024, *BJSM*: https://pubmed.ncbi.nlm.nih.gov/39164063/
- IOC REDs prevention review 2023: https://pubmed.ncbi.nlm.nih.gov/37752004/ ; mental health & REDs 2023: https://pubmed.ncbi.nlm.nih.gov/37752005/
- 2025 Female Athlete Triad Coalition update, Part 1: https://pmc.ncbi.nlm.nih.gov/articles/PMC12982264/ ; Part 2 (screening, treatment, return to play): https://pmc.ncbi.nlm.nih.gov/articles/PMC12982345/
- Swedish national-team REDs 2026, *Front Sports Act Living*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13506786/
- Rethinking energy availability 2026, *Nutrients* (LEAF-Q/LEAM-Q): https://pmc.ncbi.nlm.nih.gov/articles/PMC12899827/

---

## 6. Iron, bone, pelvic floor and PCOS in active women

### 6.1 Iron deficiency
*(Test thresholds: tests-biomarkers.md §3.6. Supplement evidence: medicines-supplements.md §2.10.)*

| Finding | Numbers | Evidence |
|---|---|---|
| Heavy menstrual bleeding (HMB) is common in exercising women (Bruinvels 2016) | HMB reported by 54% (online, n=789), 36% of London Marathon runners (n=1,073), 37% of elite athletes; 32% reported past anaemia, 50% had taken iron, only 22% had seen a doctor | **Moderate** (survey) |
| Active women screening study (2024, 1,042 women) | 10.6% anaemic on finger-prick Hb; ~49% of those followed up had iron deficiency; strong link between HMB and iron deficiency/anaemia | **Moderate** |
| Adolescent girls worldwide (2026 meta-analysis) | Pooled iron-deficiency anaemia ≈20% | **Moderate** |
| Why athletes lose iron | Menstrual loss, foot-strike haemolysis, sweat and GI losses; exercise raises hepcidin for ~3–6 h, reducing absorption (see tests-biomarkers.md) | **Strong** |
| Effect on wearables | Iron deficiency with or without anaemia raises exercise HR at a given pace, lowers VO2max estimates and worsens recovery. Wearables cannot detect it. | **Moderate** |

**Agent rule:** fatigue + rising HR at the same pace + heavy periods → suggest a ferritin/full blood count test with a clinician. A simple HMB question ("Do you change pad/tampon every 1–2 h, pass clots larger than a coin, or bleed >7 days?") is a useful screen.

### 6.2 Bone health
- Peak bone mass is built by the late 20s. Low energy availability and missing periods in the teens and 20s can permanently lower it (§5). **Strong.**
- Bone loss speeds up 1 year before to 2 years after the final period (§3.2). **Strong.**
- Bone responds to high, fast, varied loads (jumping, heavy lifting), not to cycling or swimming alone. LIFTMOR showed supervised heavy lifting + impact is safe and effective even with low bone mass. **Moderate.**
- DXA screening: women ≥65, or younger postmenopausal women with risk factors (USPSTF 2025; see tests-biomarkers.md). Athletes with REDs indicators: DXA per IOC CAT2. **Strong.**

### 6.3 Pelvic floor
| Finding | Numbers | Evidence |
|---|---|---|
| Urinary incontinence (UI) in women athletes (2026 umbrella review + meta-analysis, 32 studies, 4,649 women 18–45) | Very common with large variation between groups. Sport type and impact level did **not** explain the variation; **each extra training hour/week raised the odds ~6%**. | **Moderate** |
| Performing artists/artistic athletes (2026 meta-analysis, 19 studies) | UI 52%; trampolinists 87% | **Moderate** |
| Pelvic floor muscle training (PFMT) (Cochrane 2018, 31 trials, 1,817 women) | PFMT cures or improves stress and all other UI types; recommended first-line. | **Strong** |
| Pregnancy & postpartum | Canadian 2019 guideline supports daily PFMT in pregnancy; return-to-running guides screen for leakage, heaviness and pain (§4). | **Moderate–Strong** |

Wearables don't track pelvic floor health. A symptom log (leaking during runs/jumps) would let an agent spot patterns with training volume.

### 6.4 PCOS (being renamed PMOS)
- **Name:** in May 2026 a global consensus process (published in *The Lancet*) renamed polycystic ovary syndrome **polyendocrine metabolic ovarian syndrome (PMOS)**, to reflect its metabolic and hormonal effects beyond the ovary. The name is being phased in through the 2028 international guideline update, and some clinicians question the benefit. **Contested** (naming only).
- **Prevalence & features:** ~10–13% of reproductive-age women; irregular or absent ovulation, high androgens and/or polycystic ovaries on ultrasound; higher risk of insulin resistance, type 2 diabetes, sleep apnoea, depression and anxiety. In the Apple Women's Health Study (≈50,000), 12% reported a PCOS diagnosis, with >4× risk of endometrial hyperplasia. **Strong.**
- **2023 International Evidence-based PCOS Guideline** (254 recommendations): lifestyle (diet, exercise, behaviour) is first-line for everyone with PCOS. Activity advice follows general guidelines: 150–300 min/week moderate or 75–150 min vigorous activity plus muscle-strengthening on 2 non-consecutive days; more (≈250 min moderate) for weight loss and to prevent regain; limit sitting. No single diet is better than others. **Strong** (guideline; underlying evidence often low quality).
- **Exercise meta-analysis** (Patten 2020, 19 studies, 777 women): vigorous exercise raised VO2peak ≈**24%**, lowered insulin resistance (HOMA-IR) ≈**36%** and waist ≈4%. Intensity mattered more than amount; ≥**120 min/week vigorous** was suggested. **Moderate.**
- **Wearable implications:** cycles are often long or irregular, so period predictions and temperature-based ovulation estimates are less reliable. Sleep apnoea screening (snoring, SpO2 dips, daytime sleepiness) is worth raising with a clinician (Baker & Lee 2022).

**Sources §6**
- Bruinvels G et al. 2016, *PLoS One* — HMB in athletes: https://pmc.ncbi.nlm.nih.gov/articles/PMC4763330/
- Menorrhagia, iron deficiency & anaemia in active women 2024, *J Sci Med Sport*: https://pubmed.ncbi.nlm.nih.gov/38749874/
- Adolescent iron deficiency meta-analysis 2026, *Front Med*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13808948/
- UI in women athletes umbrella review 2026, *Sports Med*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13499830/ ; pelvic floor symptoms in artistic athletes 2026, *JOSPT*: https://doi.org/10.2519/jospt.2025.13452
- Dumoulin C et al. Cochrane PFMT review (abridged 2019): https://pmc.ncbi.nlm.nih.gov/articles/PMC6428911/
- Teede HJ et al. 2023 International PCOS Guideline recommendations, *JCEM*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10505534/
- Patten RK et al. 2020, *Front Physiol* — exercise in PCOS meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC7358428/
- PCOS → PMOS rename commentary 2026, *Hum Reprod*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13835778/ ; critique 2026, *Acta Obstet Gynecol Scand*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13717314/
- Apple Women's Health Study update 2023: https://www.apple.com/newsroom/2023/03/findings-from-apple-womens-health-study-advance-science-around-menstrual-cycles/

---

## 7. Women are under-represented in sports-science research — and in the data behind wearable algorithms

### 7.1 Key findings

| Audit | Numbers | Evidence |
|---|---|---|
| **"Invisible Sportswomen"** (Cowley et al. 2021; 6 major journals, 2014–2020) | 5,261 papers, 12.5 M participants: **34% female**; **6% of studies female-only** vs **31% male-only**; 63% mixed | **Strong** (large audit) |
| Costello-method audit a decade later (*Am J Sports Med* 2025; MSSE, BJSM, AJSM 2021–2023) | 1,441 studies: 44% female participants (up from 39%); **7.2% female-only vs 18.6% male-only**; only **5.6%** accounted for menstrual status and **~1%** met silver/gold methods | **Strong** |
| Performance supplements (Smith et al. 2022, *Nutrients*; 1,826 studies) | **23%** of participants women; 0–8% of studies women-only; 0–2% designed to compare sexes; only ~0.5% used best-practice menstrual-status methods | **Strong** |
| Midlife women (BJSM editorial 2024) | Peri/postmenopausal women are an even smaller fraction of the already small female-only pool; no reliable figure | **Weak** (no number) |
| Consumer wearable PPG validation (2026 scoping review, 186 studies) | Sex was reported in 96% of studies, but median representation of people >65, with obesity, or with darker skin (Fitzpatrick V–VI) was **0%** per study. Women-specific states (pregnancy, menopause, cycle phase) are rarely considered. | **Moderate** |
| Max heart rate (St James Women Take Heart, 5,437 women) | Women's peak HR ≈ **206 − 0.88 × age**; the male-derived 220 − age **overestimates** women's max HR, which shifts HR zones | **Strong** |

### 7.2 What this means for wearable algorithms and for the agent
1. **Norms and zones may be male-derived.** HR zones from "220 − age", training-load and recovery models, calorie equations and many VO2max estimators were built and validated on mostly male samples. For women, prefer a measured max HR or lactate threshold, or the Gulati formula, over 220 − age. **Moderate.**
2. **"Recovery" models treat cyclical change as noise or stress.** A natural late-luteal HRV dip of 3–9% and RHR rise of 2–5 bpm (§1) can push a generic score from "green" to "yellow" with no change in real readiness. Only Oura states it adjusts readiness for the cycle; WHOOP adjusts coaching, not the score. **Moderate.**
3. **Life stages are missing from training data.** Pregnancy (+10 bpm night HR, §4), perimenopause (erratic temperature, worse sleep, §3) and hormonal contraception (flattened rhythms, §1.3) all break assumptions built on young, mostly male, naturally cycling or unspecified users.
4. **Group averages mask individual responses** (McNulty 2020, Elliott-Sale 2020). This is a strong argument for *personal* baselines by phase, which wearables are well placed to build.
5. **Agent rule:** when quoting a norm, zone or score to a woman, say whether it was validated in women; if not known, say so.

**Sources §7**
- Cowley ES et al. 2021, *Women Sport Phys Act J* — "Invisible Sportswomen": https://researchportal.northumbria.ac.uk/en/publications/invisible-sportswomen-the-sex-data-gap-in-sport-and-exercise-scie/
- "Where are all the female participants … a decade later" 2025, *Am J Sports Med*: https://pubmed.ncbi.nlm.nih.gov/39780766/
- Smith ES et al. 2022, *Nutrients* — supplement-research audit: https://pmc.ncbi.nlm.nih.gov/articles/PMC8912470/
- Invisibility of midlife women in sport science, *BJSM* 2024 editorial: https://researchportal.northumbria.ac.uk/en/publications/invisibility-of-female-participants-in-midlife-and-beyond-in-spor/
- Representation in consumer-wearable PPG validation 2026, *JMIR mHealth uHealth*: https://pmc.ncbi.nlm.nih.gov/articles/PMC13524368/
- Gulati M et al. 2010, *Circulation* — women's peak HR formula: https://pubmed.ncbi.nlm.nih.gov/20585008/

---

## 8. Where the evidence is thin (for the agent's caveats)
- **Phase-based training:** the best trials are small (n≈12–50), often cover one cycle, and many don't verify phase with hormones. Average effects are trivial; individual effects are unmeasured.
- **Accuracy of consumer ovulation estimates:** Oura's large study is manufacturer-run with self-reported LH tests. Apple publishes no accuracy figure. Garmin, WHOOP, Samsung, Google and Amazfit: no independent validation of their own cycle features was found.
- **Natural Cycles effectiveness:** large real-world cohorts, but almost all are by company staff; no head-to-head RCT vs other methods.
- **Hot-flash detection:** lab studies with a handful of women; free-living work is preprint only. No consumer device is validated.
- **Wearables in perimenopause/menopause:** few longitudinal studies of HRV, temperature and sleep through the transition with hormone confirmation.
- **Pregnancy:** large Oura data describe averages; nothing yet shows wearables improve outcomes or detect pre-eclampsia, preterm labour or loss reliably in individuals.
- **REDs in wearable data:** no study validates wearable signals (RHR, temperature, anovulation) as an LEA screen. Energy-availability maths using wearable calorie estimates is unreliable.
- **Hormonal contraception:** effects differ by type (pill generation, progestin-only, implant, hormonal IUD); most studies lump them together. Training-adaptation data are sparse.
- **PCOS/PMOS:** exercise trials are short (6–26 weeks) and small; the 2023 guideline notes mostly low-quality evidence.
- **HRT after the 2025–26 label changes:** the change is about warnings; it does not add new trial data. Debate continues on use beyond symptom relief and on starting after 60.
- **Midlife and older women, women with darker skin, and women with obesity** are close to absent in wearable validation studies.

---

## 9. Gaps: what current companies are missing

### 9.1 Feature comparison (verified Dec 2026 from official pages or 2025–26 coverage; **Unknown** = not verified, not necessarily absent)

| Feature | WHOOP | Garmin | Apple | Oura | Samsung | Google (Fitbit/Pixel) | Polar | Amazfit (Zepp) |
|---|---|---|---|---|---|---|---|---|
| Period logging & period prediction | Yes | Yes | Yes | Yes | Yes | Yes | Partial (via Clue app bonus, not native) | Yes |
| Uses skin/finger temperature for cycle phases or ovulation | Yes (one of several inputs; "not an ovulation detector") | Partial (only through Natural Cycles; Garmin's own cycle page does not mention temperature) | Yes (retrospective ovulation, Series 8+/Ultra) | Yes (Fertile Window, validated by Oura study) | Yes (Watch5+/Galaxy Ring) | Unknown (support page describes log-based predictions only) | Partial (temperature trends via Clue) | Unknown |
| Works with FDA-cleared contraception (Natural Cycles) | Yes (listed by NC) | Yes (since 31 Mar 2026; select models) | Yes (cleared 2023) | Yes (cleared 2021) | Unknown (2023 tech partnership for Samsung's own feature) | Unknown | Unknown | Unknown |
| Recovery/readiness score adjusted for cycle phase | Partial (coaching, Strain/Sleep advice vary by phase; Recovery score not stated to adjust) | No (Training Readiness does not use cycle data) | Unknown (no cycle-aware readiness found) | Yes (Feb 2025, Cycle Insights users) | Unknown (users requesting it on Samsung forum) | Unknown | Unknown | Unknown |
| Phase-based training/nutrition guidance | Yes (Menstrual Cycle Coaching, 2026) | Partial (educational phase info) | Unknown | Partial (educational insights) | Unknown | Partial (Premium coach, cycle-aware) | Unknown | Partial (Wild.AI assets acquired Sep 2025; rollout started US) |
| Hormonal-contraception mode | Yes (tracking without ovulation predictions) | Unknown | Partial (logging "contraceptive" cycle factor turns off deviation detection/ovulation estimates) | Yes (May 2026: 20+ methods, hormone vs hormone-free days) | Unknown | Partial (predictions continue with a warning) | Unknown | Unknown |
| Cycle-irregularity alerts | Partial (shows irregularities, 2026) | Unknown | Yes (irregular, infrequent, prolonged, persistent spotting; perimenopause note ≥40) | Unknown | Unknown | Partial (shows variability trends) | Unknown | Unknown |
| Pregnancy mode | Partial (journal tag, community; no metric changes stated) | Yes (pregnancy tracking) | Yes (gestational age; adjust high-HR alert, turn off cardio-fitness alerts, walking-steadiness, mental-health prompts) | Yes (Pregnancy Insights, Aug 2025) | Partial (log pregnancy and due date) | No (advises turning predictions off) | Unknown | Unknown |
| Perimenopause/menopause support | Partial (journal toggles) | Partial (symptom logging since 2019) | Partial (stage tracking + symptom logging) | Yes (Perimenopause Check-in 2025; Menopause Impact Scale May 2026) | Unknown | Partial (coach & Flo partnership announced Oct 2026) | Unknown | Unknown |
| Sensor-based hot-flash detection | Unknown | No (logging only) | Unknown | No (questionnaire-based) | Unknown | Unknown | Unknown | Unknown |
| Women's hormone blood tests linked to app | Yes (women's panel, Mar 2026: AMH, progesterone, prolactin, thyroid, etc.) | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown |
| REDs / low-energy-availability warning (missed periods or anovulation + high training load) | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown |

*No official page from any company described a REDs/LEA warning, sensor-based hot-flash detection, iron-deficiency prompts, or pelvic-floor tracking.*

**Table sources:** WHOOP cycle coaching (27 Jan 2026): https://whoop.com/thelocker/whoop-feature-menstrual-cycle-coaching · WHOOP life-stage features: https://www.whoop.com/thelocker/whoop-features-support-reproductive-health-through-all-life-stages/ · WHOOP women's blood panel: https://techcrunch.com/2026/03/10/whoop-launches-a-new-blood-test-focused-on-womens-health/ · Natural Cycles device list: https://naturalcycles.com/devices · Garmin cycle tracking: https://connect.garmin.com/features/menstrual-cycle-tracking/ · Garmin menopause logging: https://www.garmin.com/en-US/blog/general/track-your-perimenopause-and-menopause-symptoms/ · Garmin pregnancy: https://www.garmin.com/en-US/blog/general/pregnancy-tracking/ · Garmin + NC: https://www.prnewswire.com/news-releases/natural-cycles-integration-unlocks-fda-cleared-birth-control-app-for-users-with-select-garmin-smartwatches-302728969.html · Garmin Training Readiness (health-aging-metrics.md §16a) · Apple Cycle Tracking: https://support.apple.com/120356 · Apple ovulation estimates: https://support.apple.com/120357 · Apple pregnancy: https://support.apple.com/en-ie/120075 · Oura readiness & cycle (26 Feb 2025): https://ouraring.com/blog/readiness-score-cycle-consideration/ · Oura pregnancy/perimenopause (12 Aug 2025): https://www.engadget.com/wearables/oura-rolls-out-new-features-for-pregnancy-and-perimenopause-130000405.html · Oura birth control & Menopause Insights (May 2026): https://www.fonearena.com/blog/481589/oura-adds-hormonal-birth-control-support-and-menopause-insights.html · Samsung cycle tracking: https://www.samsung.com/us/support/answer/ANS10004563/ · Samsung forum request: https://us.community.samsung.com/t5/Galaxy-Watch/Feature-Request-Add-women-s-cycles-to-be-considered-in-energy/m-p/3162384 · Google cycle tracking: https://support.google.com/googlehealth/answer/14237115 · Google + Flo (12 Oct 2026): https://blog.google/products-and-platforms/products/google-health/commitment-womens-health-flo-health-partnership/ · Polar + Clue: https://www.polar.com/us-en/bonus-packs/clue · Amazfit cycle update: https://us.amazfit.com/blogs/product-update/active-max-october-update-hyrox-insights-smarter-cycle-tracking-and-more-connected-workouts · Zepp/Wild.AI (4 Sep 2025): https://www.zepp.com/press-release/zepp-health-acquires-core-assets-of-wild-ai-to-expand-support-for-female-athletes-across-life-stages

### 9.2 Ranked gaps

**Critical**
1. **No REDs / low-energy-availability early warning.** Devices already hold the key inputs: missed or lengthening cycles, absent post-ovulation temperature rise (a CAT2 "potential indicator"), falling RHR/temperature, rising training load and logged injuries. No company combines them into a "see a sports-medicine clinician" prompt. Missed periods in an athlete are a recognised bone- and health-risk signal (IOC 2023; Triad Coalition 2025). *Why critical:* bone loss in the teens and 20s can be permanent, and some wearables reward very low RHR and weight loss.
2. **Recovery/readiness scores mostly ignore the menstrual cycle and life stage.** Only Oura states its readiness score adjusts for cycle phase. Garmin's Training Readiness does not. A 3–9% HRV dip and 2–5 bpm RHR rise late in the cycle, a ~10 bpm pregnancy rise, or perimenopausal sleep disruption are read as "poor recovery". *Fix:* phase-matched personal baselines, plus pregnancy/postpartum/perimenopause/contraception modes that change the baseline, not just the labels.
3. **Contraception confusion.** Most apps show "fertile windows" that look like contraception guidance. Calendar-style predictions mislabel fertile days as safe in about two-thirds of cycles (NC-authored analysis). *Fix:* clear, repeated labelling, and pointing to regulated options when a user signals they want to avoid pregnancy.

**Important**
4. **No validated hot-flash detection or perimenopause physiology tracking.** Oura and Garmin use questionnaires or logs. Night-time temperature spikes, HR jumps and wake bouts could be combined with symptoms, and a perimenopause flag (rising cycle variability after 40) could prompt a clinician visit. Apple does send a perimenopause-related note to users ≥40 with irregular cycles; that's a good model.
5. **Strength/bone guidance for midlife women.** The biggest controllable risk around menopause is bone and muscle loss (SWAN: ~10% spine BMD over 10 years; LIFTMOR: heavy lifting + impact reverses some). Wearables count steps and cardio, but none tracks bone-loading exercise or progressive strength as a goal.
6. **Male-derived defaults.** HR zones from 220 − age overestimate women's max HR (Gulati: 206 − 0.88 × age). Algorithms rarely state whether validation included women, older women or pregnancy.
7. **Iron deficiency prompts.** Heavy periods are reported by ~1 in 3 to 1 in 2 exercising women. A simple heavy-bleeding question plus a "rising HR at the same pace, more fatigue" pattern could prompt a ferritin test. No company does this.
8. **Pregnancy metrics are only partly adapted.** Apple lets users adjust high-HR alerts; Oura and Garmin have pregnancy modes. None clearly turns off or re-bases recovery scores, and none links to ACOG warning signs.

**Nice-to-have**
9. **Pelvic-floor symptom tracking** linked to running volume (UI odds rise ~6% per weekly training hour) and postpartum return-to-run checklists.
10. **PCOS/PMOS-aware cycle features** (long cycles, anovulation expected; sleep-apnoea prompt).
11. **Contraception-type-specific baselines** (combined pill vs progestin-only vs hormonal IUD vs implant), and showing pill-free-week patterns. Oura (May 2026) is closest.
12. **Exporting phase-labelled data** so users and clinicians can compare like-for-like across cycles. Whether each platform includes cycle phase in exports or third-party APIs was not checked here (Unknown).
