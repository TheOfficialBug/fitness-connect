# Fact-check changelog — 26 Dec 2026

An independent check of 51 numeric or time-sensitive claims across the README and the five research files. Each claim was compared with its cited source: the primary paper (abstract through Europe PMC, plus full text on PMC or the publisher where the number was not in the abstract) or the official page. Changes in the files are kept minimal: numbers corrected, wording softened, or URLs replaced. No section was rewritten.

## Summary

| Status | Count |
|---|---|
| Confirmed | 40 |
| Corrected | 5 |
| Softened | 4 |
| Unverified (flagged in file) | 1 |
| URL fixed | 1 |
| **Total checks** | **51** |

**Corrections that matter most**
1. **Oura Readiness bands (README §2.11):** the file said "<70 pay attention". Oura's support page gives 60–69 as "Fair" and <60 as "Pay attention". Fixed.
2. **HRV × ACWR claim (README §2.10):** the README stated as a general rule that high load ratios are "tolerated" when HRV stays normal. The source is a study of 6 CrossFit athletes. The wording is now softened and points to the 5,205-runner Garmin study, which found ACWR did not predict injury.
3. **Apple Health lab ordering (tests-biomarkers §6.2 + table):** Apple announced it on 9 Sept 2026 ($119, 50+ markers, Quest, US), but gave no launch date beyond "later this year" with the iOS 27 Health app. The files had listed it as an available "Yes". Now marked "Announced".
4. **Alcohol and HRV recovery (medicines §1):** the drops of 9/24/39 are percentage points of an HRV-derived recovery index, not relative % falls. Fixed.
5. **East Asian wrinkles "~10 years later" (skin §1):** the Korean review (Cho 2021) does say this, but bases it on one pilot Chinese-vs-European study. A caveat was added.
6. **Sleep regularity citation (health-aging §4):** the paper is Windred et al. **2023, eLife**, not "2024, Sleep". The numbers (HR 1.53, CVD 1.88, 1.42 after adjusting for duration) are all confirmed.
7. **Kantar "~3 products" (skin §3):** the figure leaves out cleanser and comes from BBC Science Focus's report of the survey. The Kantar original was not seen. Attribution added.

All of the high-priority 2025–2026 items held up: the 2026 ACC/AHA goals and PREVENT, Lp(a)HORIZON, the USPSTF leadership removal, NHS-Galleri, Oura $99 panels, WHOOP Advanced Labs and Specialized Panels, the WHOOP FDA closeout, and Oura cycle-aware Readiness.

## Log

| File | Claim (short) | Status | Note | Source checked |
|---|---|---|---|---|
| README.md | Sleep-stage agreement Apple 53 / Garmin 50 / Polar 51 / Oura 61 / WHOOP 60% | Confirmed | Miller 2022 Sensors, n=53, one PSG night; multi-state agreement matches exactly | https://pubmed.ncbi.nlm.nih.gov/36016077/ |
| README.md | Oura stage sensitivity 76–80%, Apple 50–86% | Confirmed | Robbins 2024 Sensors, n=35 | https://pubmed.ncbi.nlm.nih.gov/39460013/ |
| README.md | Nocturnal HRV: Oura Gen3 CCC 0.97 / MAPE 7.2%, WHOOP 0.94 / 8.2%, Garmin 0.87 / 10.5%, Polar 0.82 / 16.3% | Confirmed | Dial 2025 Physiol Rep; 13 adults, 536 nights | https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097 |
| README.md | Calories: best device ~27% off, worst ~93% | Confirmed | Stanford press release; paper: 60 people, 7 devices, none below 20% EE error | https://med.stanford.edu/news/all-news/2017/05/fitness-trackers-accurately-measure-heart-rate-but-not-calories-burned.html ; PMC5491979 |
| README.md | VO2max meta-analysis: resting-based bias +2.17, LoA −13 to +17 | Confirmed | Molina-Garcia 2022, 14 studies | https://link.springer.com/10.1007/s40279-021-01639-y |
| README.md | Apple Watch VO2max underestimates ~6 ml/kg/min, MAPE ~13% | Confirmed | n=30; −6.07 ml/kg/min; MAPE 13.31% | https://pubmed.ncbi.nlm.nih.gov/40373042/ |
| README.md | WHOOP BP: FDA warning letter July 2025, closed June 2026 after changes | Confirmed | FDA closeout letter dated 17 Jun 2026 says WHOOP changed BPI and its labelling; MassDevice piece alone did not describe changes | https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/whoop-inc-709755-06172026 |
| README.md | Oura Readiness bands ≥85 / 70–84 / <70 | Corrected | Oura: 85–100 Optimal, 70–84 Good, 60–69 Fair, 0–59 Pay attention. Dec 2026 contributor regrouping confirmed | https://support.ouraring.com/hc/en-us/articles/360057791533 |
| README.md | High ACWR "tolerated" when 7-day HRV normal/high | Softened | Source is 6 CrossFit athletes over 16 weeks; reframed as hypothesis with link to Garmin-runner study | https://pmc.ncbi.nlm.nih.gov/articles/PMC5721172/ |
| health-aging-metrics.md | Lowest-quartile RMSSD → ~56% higher mortality (HR 1.56) | Confirmed | Jarczok 2022; 32 studies + 2 IPD, 38,008 people | PubMed 36243195 (Europe PMC abstract) |
| health-aging-metrics.md | Jarczok source link (bvsalud.org) | URL fixed | Old link returned HTTP 403; replaced with PubMed | https://pubmed.ncbi.nlm.nih.gov/36243195/ |
| health-aging-metrics.md | Sleep regularity: SRI 41 → HR 1.53; CVD 1.88; 1.42 after duration adj.; n=88,975 | Corrected | Numbers confirmed (1.42 is in Appendix 3); citation fixed from "Windred 2024, Sleep" to "Windred 2023, eLife" | https://pmc.ncbi.nlm.nih.gov/articles/PMC10666928/ |
| health-aging-metrics.md | Apple hypertension alerts ~41% sensitivity (≈59% missed), ~92% specificity | Confirmed | Apple validation paper: 41.2% / 92.3%; 1,863 analysed; stage 2 sensitivity 53.7% | https://www.apple.com/nz/health/pdf/Hypertension_Notifications_Validation_Paper_September_2025.pdf |
| health-aging-metrics.md | Steps: −40% at ~5,800, −45% at ~7,800, −53% at ~10,900 | Confirmed | Paluch 2022; 15 cohorts, 47,471 adults; HR 0.60 / 0.55 / 0.47 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978 |
| health-aging-metrics.md | HRmax ≈ 208 − 0.7 × age (351 studies, 18,712 + lab 514) | Confirmed | Tanaka 2001 JACC | PubMed 11153730 |
| health-aging-metrics.md | RHR <70 → >85: ~1.9× IHD death, 1.5× all-cause | Confirmed | Nauman 2011 JAMA; n=29,325; AHR 1.9 (1.0–3.6) IHD, 1.5 (1.2–1.9) all-cause (full-text PDF) | https://www.ntnu.edu/documents/139226/8932977/JAMA-2011-Nauman-2579-87.pdf |
| health-aging-metrics.md | Oura cycle-aware Readiness (Feb 2025) | Confirmed | TechRadar 27 Feb 2025 | https://www.techradar.com/health-fitness/oura-ring-unveils-big-readiness-score-upgrade-that-accounts-for-menstrual-cycles |
| medicines-supplements.md | Caffeine: TST −45 min; coffee ≥8.8 h, pre-workout ≥13.2 h before bed | Confirmed | Gardiner 2023 SMR; 24 studies (pubmed.gov link redirects correctly) | PubMed 36870101 |
| medicines-supplements.md | SELECT: n=17,604, MACE 6.5 vs 8.0% (HR 0.80), death HR 0.81, AE stop 16.6 vs 8.2% | Confirmed | ACC trial summary | https://www.acc.org/latest-in-cardiology/clinical-trials/2023/11/09/15/04/select |
| medicines-supplements.md | MASTERS: 109 randomised / 94 analysed; lean mass +1.95 vs +0.41%; thigh +3.90 vs +0.45% | Confirmed | Walton 2019 Aging Cell, full text | https://pmc.ncbi.nlm.nih.gov/articles/PMC6826125/ |
| medicines-supplements.md | Alcohol → recovery "fell by 9%, 24%, 39%" | Corrected | These are percentage-unit drops in an HRV-derived recovery index. HR/RMSSD numbers and n (4,098; 12,411 days) confirmed | https://pmc.ncbi.nlm.nih.gov/articles/PMC5878366 |
| medicines-supplements.md | Collagen: 23 RCTs, n=1,474; no benefit in non-industry and high-quality trials | Confirmed | Myung & Park 2025 Am J Med | PubMed 40324552 |
| medicines-supplements.md | Collagen umbrella review: 16 meta-analyses, 113 RCTs, n=7,983 | Confirmed | Aesthet Surg J Open Forum 2026 | PMC12968778 |
| medicines-supplements.md | USPSTF Dec 2024 draft: Grade D vitamin D for fractures and falls, postmenopausal women and men ≥60; kidney stones | Confirmed | Draft dated 17 Dec 2024, still a draft; stones RR 1.11 | https://uspstf.ahrq.gov/uspstf/draft-recommendation/vitamin-d-calcium-combined-supplementation-primary-prevention-falls-fractures-communitydwelling-adults |
| tests-biomarkers.md | 2026 ACC/AHA: PREVENT replaces PCE (30–79); LDL <100 / non-HDL <130 (3–<10%), <70 / <100 (≥10%), <55 / <85 very-high-risk ASCVD | Confirmed | Published 13 Mar 2026 | UIC DIG summary; https://professional.heart.org/en/science-news/2026-guideline-on-the-management-of-dyslipidemia/top-things-to-know |
| tests-biomarkers.md | Low-risk row: statin if 30-y risk ≥10% | Unverified | No summary checked states the 30-year cut-off; flagged in the file. LDL ≥160 trigger is supported | AHA Top Things; Labcorp summary |
| tests-biomarkers.md | ACC press-release link | Confirmed | Loads, but intermittently redirected to maintenance.acc.org; AHA newsroom mirror added | https://newsroom.heart.org/news/accaha-issue-updated-guideline-for-managing-lipids-cholesterol |
| tests-biomarkers.md | ApoB ≥120 risk enhancer; TG ≥150 fasting / ≥175 non-fasting; hs-CRP ≥2; testing every 5 y from 19; recheck 4–12 wk | Confirmed | UIC DIG summary of 2026 guideline | https://dig.pharmacy.uic.edu/faqs/2026-2/may-2026-faqs/what-are-key-updates-from-the-2026-acc-aha-aacvpr-abc-acpm-ada-ags-apha-aspc-nla-pcna-guideline-on-dyslipidemia-management/ |
| tests-biomarkers.md | Lp(a) once in all adults; ≥50 mg/dL ≈1.4×, ≥100 ≈2×; PCSK9 for ASCVD + Lp(a) ≥50 | Confirmed | UIC DIG summary | same as above |
| tests-biomarkers.md | Lp(a)HORIZON: pelacarsen −78%, n=8,323, CVD + Lp(a) ≥70 mg/dL, no MACE reduction (Nov 2026) | Confirmed | AHA newsroom 7 Nov 2026; no HR given on page | https://newsroom.heart.org/news/lp-a-horizon-trial-lp-a-fell-by-78-but-cardiovascular-outcomes-unexpectedly-neutral |
| tests-biomarkers.md | USPSTF: meetings postponed; chair and vice-chair removed May 2026 | Confirmed | AJMC 20 May 2026: top two leaders (Wong, Davis) dismissed effective 11 May; last three meetings postponed indefinitely. A&B list page still loads | https://www.ajmc.com/view/hhs-secretary-rfk-jr-dismisses-uspstf-leadership-signaling-overhaul-of-preventive-care-mandates |
| tests-biomarkers.md | NHS-Galleri: 142,942 aged 50–79; missed primary endpoint; ~14% fewer stage IV; no mortality data | Confirmed | ASCO Post, 2 Jun 2026 | https://ascopost.com/articles/2026/06-june/annual-galleri-screening-reduced-stage-iv-cancer-diagnoses-but-missed-primary-endpoint-in-first-randomized-mced-trial/ |
| tests-biomarkers.md | Apple Health labs $119, 50+ markers, Quest, US, iOS 27, Sept 2026 ("Yes") | Softened | Announced 9 Sept 2026, rollout "later this year". Labs not tied to a specific iOS version on the page. Changed to "Announced" | https://apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/ |
| tests-biomarkers.md | Oura Health Panels $99, 50 markers, Quest, Oct 2025 | Confirmed | FemTech Insider 1 Oct 2025 | https://femtechinsider.com/oura-launches-in-app-blood-testing-integration-with-health-panels-feature/ |
| tests-biomarkers.md | WHOOP Advanced Labs from $199, Quest, clinician review, free outside-lab upload | Confirmed | Wareable 30 Sept 2025 | https://www.wareable.com/wearable-tech/whoops-advanced-labs-blood-test-integration-service-launch-united-states |
| tests-biomarkers.md | WHOOP Specialized Panels $299, 75–89 markers, Apr 2026 | Confirmed | Business Wire. Blocks curl but loads in a browser | https://www.businesswire.com/news/home/20260416833481/en/ |
| what-helps-interventions.md | Garmin runners: 5,205, 588,071 sessions, single-run spike HRR 1.64 / 1.52 / 2.28; ACWR not associated | Confirmed | Frandsen 2025 BJSM, 18-month cohort; negative dose-response for ACWR | https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110/ |
| what-helps-interventions.md | Alcohol: 107 cohorts, 4.8 M people, 425,564 deaths; no benefit at low intake; risk from 25 g/d women, 45 g/d men | Confirmed | Zhao 2023 JAMA Netw Open; women 25–<45 g RR 1.21, men 45–<65 g RR 1.15 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10066463/ |
| what-helps-interventions.md | Light: n≈88,900, night light top 10% HR 1.21–1.34; day light HR 0.66–0.83; 8 y | Confirmed | Windred 2024 PNAS (n=88,905) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11513964/ |
| what-helps-interventions.md | Caffeine 107 mg ≥8.8 h, pre-workout ~13 h | Confirmed | Same meta-analysis as medicines file | https://doi.org/10.1016/j.smrv.2023.101764 |
| what-helps-interventions.md | 400 mg 6 h before bed cut sleep >1 h objectively | Confirmed | Drake 2013; n=12 (small); objective TST −1.1 to 1.2 h; self-report −41 min | https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807/ |
| what-helps-interventions.md | 2025 crossover RCT: 100 mg ≤4 h fine; 400 mg within 12 h harmful | Confirmed | Gardiner 2025 Sleep; 23 young men | https://pmc.ncbi.nlm.nih.gov/articles/PMC11985402/ |
| what-helps-interventions.md | VILPA: 25,241 non-exercisers, ~3 bouts/day → −38–40% all-cause/cancer, −48–49% CVD | Confirmed | Stamatakis 2022 Nat Med; 4.4 min/day → 26–30% / 32–34% | PMC9800274 |
| what-helps-interventions.md | Activity dose: 661,137 adults; HR 0.80 / 0.69 / 0.63 | Confirmed | Arem 2015 JAMA Intern Med | PMC4451435 |
| skin-korea-japan.md | East Asians wrinkle ~10 years later than white Europeans | Softened | Cho 2021 JKMA does say this, citing one pilot Chinese-vs-European study (Nouveau-Richard 2005). Caveat added | https://s-space.snu.ac.kr/bitstream/10371/179887/1/2021%20JKMA%20%ed%94%bc%eb%b6%80%eb%85%b8%ed%99%94.pdf |
| skin-korea-japan.md | Japanese vs Caucasian: 155 women 20–69; sagging 3.47 vs 2.50 in 50s | Confirmed | 85 Cincinnati + 70 Tokyo | https://library.scconline.org/is-cacheable/Comparison-Age-Related-Changes-Wrinkling.pdf |
| skin-korea-japan.md | Daily sunscreen → 24% less skin aging; 903 adults, 4.5 y; beta-carotene no effect | Confirmed | Hughes 2013 Ann Intern Med RCT; relative odds 0.76 | PubMed 23732711 |
| skin-korea-japan.md | Kantar 2021: 1,500 Korean women, ~3 morning products | Softened | BBC Science Focus reports it, excluding cleanser. Primary Kantar report not seen; attribution added | https://www.sciencefocus.com/science/korean-skincare-truth |
| skin-korea-japan.md | Tretinoin 0.02–0.1%; 7 RCTs, 739 people; effect from ~1–4 months, lasting to 24 | Corrected | n=739 confirmed; strengths used were 0.025–0.1%, fixed | https://pmc.ncbi.nlm.nih.gov/articles/PMC9112391 |
| skin-korea-japan.md | Nagata: 716 Japanese women; vegetables → fewer wrinkles; "vitamin C/E pills unrelated"; fat → elasticity <2% | Corrected | The study measured dietary vitamin C/E (FFQ), not pills; supplements were not studied | https://www.cambridge.org/core/product/56684BEDBFE3C4A13F20629EB4BF2507/core-reader |
| skin-korea-japan.md | Soy isoflavone RCT: 26 women, 40 mg/day, 12 weeks | Confirmed | Izumi 2007 | PubMed 17484381 |


## Round 3 fact-check (Dec 2026)

**Summary:** 51 claims checked across women-health.md (14), heart-and-endurance-risks.md (13), mind-and-brain.md (12), company-comparison.md (5) and skin-korea-japan.md §11 (7). **Confirmed 48 · Corrected 2 · Softened 1 · Unverified 0.** Corrections: ACOG pregnancy warning-sign list was incomplete (women-health.md §0 rule 5); rhododendrol ">80% improved" was wrongly tied to the Nov 2020 recovery count (skin §11); Seoul PM study wrinkle result softened (skin §11). Minor source quirks are noted below but did not need edits. Earlier log entries were not changed.

| File | Claim | Status | Note | Source checked |
|---|---|---|---|---|
| women-health.md | FDA HRT boxed-warning change announced 10 Nov 2025 | Confirmed | HHS fact sheet dated 10 Nov 2025; endometrial-cancer box stays for systemic estrogen-alone | https://www.hhs.gov/press-room/fact-sheet-fda-initiates-removal-of-black-box-warnings-from-menopausal-hormone-replacement-therapy-products.html |
| women-health.md | 29 companies; 12 Feb 2026 first 6 products relabelled (4 categories); CVD, breast cancer, probable dementia statements removed; mortality/fracture benefit if started <10 y / before 60 | Confirmed | FDA press release dated 12 Feb 2026 | https://www.fda.gov/news-events/press-announcements/fda-approves-labeling-changes-menopausal-hormone-therapy-products |
| women-health.md | 30 Oct 2026: 3 estradiol patches added, 9 products total | Confirmed | Products from 2 applicants, brands not named | https://www.contemporaryobgyn.net/view/fda-removes-boxed-warnings-from-3-more-menopausal-hormone-therapy-products |
| women-health.md | Elinzanetant FDA approved 24 Oct 2025 | Confirmed | AJMC article and cited Bayer release both dated 24 Oct 2025 | https://www.ajmc.com/view/fda-approves-elinzanetant-a-hormone-free-option-for-hot-flashes-in-menopause |
| women-health.md | Natural Cycles + Garmin 31 Mar 2026 (fēnix 8, FR 570/970, Venu 4, Venu X1), overnight skin temperature | Confirmed | PR Newswire release, 31 Mar 2026 | https://www.prnewswire.com/news-releases/natural-cycles-integration-unlocks-fda-cleared-birth-control-app-for-users-with-select-garmin-smartwatches-302728969.html |
| women-health.md | NC FDA history (De Novo 2018, Oura 2021, Apple 2023, PCCP 2024, OTC/Rx 2025) and July 2026 algorithm clearance | Confirmed | Article and release dated 27 Jul 2026; sixth clearance | https://www.contemporaryobgyn.net/view/natural-cycles-receives-fda-clearance-for-ai-powered-fertility-algorithm |
| women-health.md | PCOS renamed PMOS (polyendocrine metabolic ovarian syndrome), Lancet consensus May 2026, sole term from 2028 guideline | Confirmed | Hum Reprod commentary (Oct 2026) describes the May 2026 Lancet statement; the Lancet paper itself not opened | https://pmc.ncbi.nlm.nih.gov/articles/PMC13835778/ |
| women-health.md | Oura ovulation: 1,155 cycles, 96.4% detected, MAE 1.26 vs 3.44 d; calendar 6.6 d in irregular cycles; Oura employees | Confirmed | Paper gives both 964 and 1,007 participants (file shows the range); irregular-cycle calendar MAE 6.63 d | https://www.jmir.org/2025/1/e60667 ; PMID 39889300 |
| women-health.md | WHOOP 11,590 participants, 45,811 cycles; RHR amplitude ≈2.7 vs ≈0.3 bpm on the pill | Confirmed | WHOOP Strap 3.0/4.0. Paper text says 2.73 bpm but its Table 4 says 2.3 bpm (internal inconsistency); pill 0.28 bpm | https://pmc.ncbi.nlm.nih.gov/articles/PMC11666598/ |
| women-health.md | Oura pregnancy: 10,318 pregnancies, HR +10 bpm peaking ≈week 32 | Confirmed | JMIR mHealth 2025, retrospective; includes 4,955 losses <20 wk | PMID 40996267 |
| women-health.md | LIFTMOR: 101 women, mean 65 y, 8 mo; LS BMD +2.9% vs −1.2%, FN +0.3% vs −1.9%, height +0.2 vs −0.2 cm; one minor adverse event | Confirmed | Abstract says ">85% 1RM"; file says "≥85%" (trivial) | PMID 28975661 |
| women-health.md | "Invisible Sportswomen": 5,261 papers, 12.5 M participants, 34% female, 6% female-only, 31% male-only, 63% mixed, 2014–2020 | Confirmed | 6 journals | https://researchportal.northumbria.ac.uk/en/publications/invisible-sportswomen-the-sex-data-gap-in-sport-and-exercise-scie/ |
| women-health.md | Elliott-Sale 2020: 42 studies, 590 women; 83% moderate-to-very-low quality | Confirmed | Sports Med 2020 | PMID 32666247 |
| women-health.md | ACOG pregnancy warning signs (rule 5) | Corrected | ACOG page would not load. Secondary summary of CO 804 lists also headache and muscle weakness affecting balance, and "calf pain or swelling"; "fainting" not on the list. Added the missing signs | https://lamaze.org/Giving-Birth-with-Confidence/GBWC-Post/exercise-during-pregnancy-postpartum-advice-from-experts-at-acog ; CO 804 = PMID 32217980 (2020) |
| heart-and-endurance-risks.md | Copenhagen joggers: 1,098 vs 3,950; HR 0.22 / 0.66 / 1.97 (0.48–8.14) | Confirmed | Abstract. Strenuous group ≈40 people per Live Science; "2 deaths" not checked in a primary source | PMID 25660917 ; https://www.livescience.com/49667-jogging-lifespan.html |
| heart-and-endurance-risks.md | Arem 2015: 661,137, 6 cohorts; 31% (1–2×), 39% (3–5×), no harm at ≥10× | Confirmed | ≥10× HR 0.69 | PMID 25844730 |
| heart-and-endurance-risks.md | Kokkinos 2022: ~750,000 veterans 30–95, median 10.2 y; HR 0.86 per MET; lowest risk ≈14 METs; no excess at extreme fitness | Confirmed | 750,302; per-MET HR from TCTMD summary | PMID 35926933 ; https://www.tctmd.com/news/cardiorespiratory-fitness-key-longevity-regardless-age-sex-and-race |
| heart-and-endurance-risks.md | Lee 2022 Circulation: 116,221, 30 y, 47,596 deaths; HR 0.81 / CV 0.69; extra 2–4% / 3–13% | Confirmed | | PMID 35876019 |
| heart-and-endurance-risks.md | AF in athletes OR 2.46 (1.73–3.51); higher in mixed sport and <55 y | Confirmed | Newman 2021 BJSM meta-analysis | PMID 34253538 |
| heart-and-endurance-risks.md | Apple Heart Study: 419,297, 0.52% notified, 34% AF on patch, PPV 0.84 | Confirmed | Patch applied ~13 days later | PMID 31722151 |
| heart-and-endurance-risks.md | Fitbit Heart Study: 455,699, 1% (4% ≥65), 32% AF on patch, PPV 98.2% | Confirmed | 32.2% | PMID 36148649 |
| heart-and-endurance-risks.md | Garmin ECG classifies AF only at 50–120 bpm | Confirmed | 100–120 bpm: AF or inconclusive only | https://the5krunner.com/garmin-features/health/ecg/ |
| heart-and-endurance-risks.md | US marathons 2010–23: 29.3 M finishers, 176 arrests, 0.54/100k; deaths 0.20 vs 0.39; CFR 34% vs 71%; men 1.12, women 0.19; CAD leading cause | Confirmed | Kim 2025 JAMA | PMID 40159341 |
| heart-and-endurance-risks.md | Oregon: 839 SCAs aged 35–65, 51% warning symptoms, 19% called 911, survival 32% vs 6% | Confirmed | Marijon 2016 Ann Intern Med | PMID 26720493 |
| heart-and-endurance-risks.md | Boston 2002: 488 tested, 13% hyponatraemia, 0.6% critical; weight gain OR 4.2, >4 h OR 7.4 | Confirmed | Almond 2005 NEJM | PMID 15829535 |
| heart-and-endurance-risks.md | Big Ten: 1,597 athletes with CMR, 2.3% myocarditis, most asymptomatic | Confirmed | 37 cases, 28 subclinical | https://pmc.ncbi.nlm.nih.gov/articles/PMC8160916/ |
| heart-and-endurance-risks.md | Schultz 2013: 12 studies, 46,314, ~15 y; moderate-intensity HRE HR 1.36; +4% per 10 mmHg; peak HR 1.49 (0.90–2.46) | Confirmed | | PMID 23382486 |
| mind-and-brain.md | Noetel 2024 BMJ: 218 RCTs, 14,170; walking/jogging −0.62, yoga −0.55, strength −0.49, mixed aerobic −0.43, tai chi −0.42, dance −0.96, CBT −0.55, SSRI −0.26, exercise+SSRI −0.55, aerobic+psychotherapy −0.54; vigorous −0.74 vs light −0.58 | Confirmed | Results section gives walking/jogging −0.63 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/ |
| mind-and-brain.md | Cochrane Clegg Jan 2026: 73 RCTs, ≥4,985; SMD −0.67 (low), −0.46 best 7 trials; vs therapy 0.03 (10 trials, moderate); vs drugs −0.11 (5 trials, 330, low); long-term −0.53 (9 trials) | Confirmed | Long-term evidence rated very low certainty; news dated 8 Jan 2026 | PMID 41500513 ; https://www.cochrane.org/news/exercise-treat-depression-yields-similar-results-therapy-and-antidepressants |
| mind-and-brain.md | Cochrane: 13–36 light-to-moderate sessions linked to more improvement | Confirmed | Cochrane news page | same as above |
| mind-and-brain.md | MOTAR: 141, partly randomised; remission 43% running vs 45% SSRI; adherence ~52% vs ~82% | Confirmed | Abstract 43.3% vs 44.8%. Adherence = 50/96 attended >22 sessions vs 37/45 still on drug (different measures) | PMID 36828150 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13871609/ |
| mind-and-brain.md | US POINTER: 2,111, 60–79, 2 y, 89% retention; 0.243 vs 0.213 SD/y, difference 0.029 | Confirmed | | PMID 40720610 |
| mind-and-brain.md | Lancet Commission 2024: 14 factors, ~45%; all 14 PAFs in table | Confirmed | Total 45.3% in accepted manuscript; per-factor PAFs match the Lancet infographic | https://discovery.ucl.ac.uk/id/eprint/10196488/1/Livingston_Lancet%20Commission%20accepted%20version.pdf ; https://dipin.iupui.edu/doc/lancet-infographic.pdf |
| mind-and-brain.md | WARN-D: 781 students, Garmin Vivosmart 4, 3 mo, ≤352 surveys; stress association ≈0.03 | Confirmed | Standardised estimate 0.026 (95% CI 0.019–0.033) | PMID 40742761 ; https://eiko-fried.com/wp-content/uploads/EBSCO-FullText-11_21_2025-1.pdf |
| mind-and-brain.md | Draganich & Erdal 2014: 164 students; "16% vs 29% REM"; own rating did not predict scores | Confirmed | Exact figures 16.2% vs 28.7%; effect on PASAT and COWAT, not Digit Span or SDMT | PMID 24417326 |
| mind-and-brain.md | Lim 2024: 168 patients, ~267 days wearable data; AUC 0.80 / 0.98 / 0.95; phase delay → depression, advance → mania | Confirmed | npj Digit Med | PMID 39557997 |
| mind-and-brain.md | Halabi 2026: 178 people, ~540 days; AUC 0.91 vs 0.93; 43 symptomatic | Confirmed | | PMID 43050704 |
| mind-and-brain.md | Apple sleep apnea: sensitivity 66.3%, specificity 98.5% (K240929) | Confirmed | Decision 13 Sept 2024; 1,499 subjects | https://fda.innolitics.com/device/K240929 |
| mind-and-brain.md | Daviet 2022: 36,678 UK Biobank; lower brain volume at 1–2 units/day | Confirmed | Nat Commun | PMID 35246521 |
| company-comparison.md | Apple Readiness 0–10, Series 12 / Ultra 4, Sept 2026 | Confirmed | Apple support page and Sept 2026 newsroom | https://support.apple.com/en-ie/128112 |
| company-comparison.md | Apple Health Age (Dec 2026) | Confirmed | Longevity tab; Health app available 14 Dec 2026 | https://apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available |
| company-comparison.md | Apple labs: $119, 50+ markers, US, Dec 2026 | Confirmed | ~2,000 Quest sites | same as above |
| company-comparison.md | Apple Movement assessments (strength/balance), Dec 2026 | Confirmed | 12 assessment types | same as above |
| company-comparison.md | Garmin Sleep Consistency and Sleep Alignment new on Venu 4 (Sept 2025), extended Feb 2026 | Confirmed | Feb 2026 update added fēnix 8, FR 570/970, Venu X1 (Alignment) | https://www.dcrainmaker.com/2025/09/garmin-venu-4-hands-on-everything.html ; https://the5krunner.com/garmin-features/sleep/sleep-alignment/ |
| skin-korea-japan.md §11 | KDCA: ~8.4 M adults, 13.6 y, PM2.5 +19% / PM10 +27% new psoriasis per 10 µg/m³; flares +3% / +1%; J Dermatol; June 2026 | Confirmed | KDCA page dated 24 Jun 2026 omits follow-up and journal; Korea Times gives both | https://www.kdca.go.kr/bbs/kdca/42/311532/artclView.do ; https://www.koreatimes.co.kr/southkorea/health/20260624/fine-dust-is-damaging-our-skin-new-study-finds |
| skin-korea-japan.md §11 | KDCA: 68,000 with existing psoriasis | Confirmed | Korea Times | same as above |
| skin-korea-japan.md §11 | Oh 2021: 25 women, 36.7 y; TEWL 10.2 vs 6.0; redness 4.3 vs 3.4; no melanin change; "wrinkles not significantly different" | Softened | Wrinkle index 8.93 vs 8.24 with no significance test reported; reworded | https://pmc.ncbi.nlm.nih.gov/articles/PMC8137329 |
| skin-korea-japan.md §11 | KNHANES 2010–11: 14,456 aged ≥10; <20 ng/mL in 65.9% men / 77.7% women; women worse at every age; younger worse | Confirmed | Peak in the 20s (men 78.8%, women 88.3%) | https://koreascience.kr/article/JAKO201304962315423.page?lang=ko ; https://synapse.koreamed.org/articles/1081320 |
| skin-korea-japan.md §11 | Tokyo: 98% below 30 ng/mL, ~5,500 adults, younger lower | Confirmed | Secondary source (SoraNews24); cut-off not stated there | https://soranews24.com/2023/06/09/study-of-blood-tests-in-tokyo-finds-98-as-having-vitamin-d-deficiencies/ |
| skin-korea-japan.md §11 | Rhododendrol: 19,606 of ~800,000 users (2.4%), 2%, recall July 2013 | Confirmed | J Dermatol 2021 review | https://pmc.ncbi.nlm.nih.gov/articles/PMC8359339 |
| skin-korea-japan.md §11 | "by Nov 2020, 11,919 recovered (>80% improved)" | Corrected | 11,919/19,606 ≈61% fully or almost fully recovered by 30 Nov 2020; the >80% healed or improved figure is from an earlier survey ~18 months after recall | same as above |

## Round 4 fact-check (Dec 2026)

**Summary:** 54 claims checked across running-performance.md (16), nutrition-food-habits.md (20) and aging-science-healthspan.md (18). **Confirmed 49 · Corrected 1 · Softened 3 · URL fixed 1 · Unverified 0** (one sub-detail, Korea's 2010 sodium figure, is flagged "unverified" in the file). Sources were the abstracts (Europe PMC REST), PMC full text, the WHO GHO API and official or news pages. Earlier log entries were not changed.

Corrections that matter most:
1. **Hearing loss and falls (aging §5.1):** Lin & Ferrucci 2012 studied adults aged **40–69**, not older adults. The 1.4× per 10 dB is the unadjusted odds ratio; adjusted models gave 1.4–1.6×. Adjusting for vestibular function did **not** weaken the link, so "likely via balance" was softened to a proposed pathway.
2. **Korea sodium history (nutrition §4):** the cited report gives **4,789 mg in 2011**, not a 2010 figure. Reworded, with the 2010 value marked unverified.
3. **WHOOP glucose (nutrition table):** WHOOP has a **July 2026 patent application** for an optical glucose sensor, not a patent. Reworded.
4. **EAT-Lancet 15 million deaths:** the figure is correct ("up to ~15 million premature deaths per year"), but the cited commissioners page does not contain it. The URL was replaced with EAT's 2025 report announcement.
5. **Skelton 1994 power loss (aging §3 table):** "~3.5%/yr" comes from a cross-sectional study of 100 people, not one that followed people over time. Labelled as such.

All of the high-priority running items held up exactly: Frandsen HRRs, GRONORUN 20.8 vs 20.3%, Howard 129.97 vs 137.55 min, Heiber −11.96% pace, Lu MAPE 25.78%, Esteve-Lanao 85.1/93.5%, Bosquet 41–60%, Smyth 28 vs 17%, Tuğluk 2026 RCT, Oliveira 2024.

| File | Claim | Status | Note | Source checked |
|---|---|---|---|---|
| running-performance.md | Frandsen 2025: 5,205 runners, 588,071 sessions, 18 mo, 35% injured; HRR 1.64 / 1.52 / 2.28; week-to-week null; ACWR inverse | Confirmed | 1,820 injured; mean age 45.8; 22% female | PMID 40623829 |
| running-performance.md | GRONORUN: 532 novices, 13-wk 10%-rule plan vs 8-wk, 20.8% vs 20.3% | Confirmed | RCT, P = .90 | PMID 17940147 |
| running-performance.md | Howard 2026 FR265, n=20: HM predicted 130.0 vs actual 137.6 min; MAPE <10% | Confirmed | 129.97 vs 137.55 min; VO2max overestimated ~2.6–2.9 | PMID 42822520 |
| running-performance.md | Heiber 2024 Fenix 7, n=26: LT HR −1.7% (ns), LT pace ~12% slower (11.9 vs 13.3 km/h) | Confirmed | −11.96%, d = −1.19 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11090120 |
| running-performance.md | Lu 2025: Garmin n=23, LT HR MAE 11.4 bpm / MAPE 7.2%; LT pace MAE 2.2 km/h, ~26%; first-attempt success 65% (Coros 47%) | Confirmed | Garmin 25.78%; 65.22% and 47.06% | https://pmc.ncbi.nlm.nih.gov/articles/PMC12309276 |
| running-performance.md | Esteve-Lanao 2026: 1,411 runners; VT1 ~85% (±4.6), VT2 ~94% (±2.5) of HR peak; speed 74%/88% | Confirmed | 85.1% and 93.5%; 819 men, 592 women | https://pmc.ncbi.nlm.nih.gov/articles/PMC12845794 |
| running-performance.md | Hoogkamer 2018: Vaporfly prototype ~4% lower energy cost, all 18 runners, 14–18 km/h | Confirmed | 4.16% and 4.01% vs two shoes | https://pmc.ncbi.nlm.nih.gov/articles/PMC5856879 |
| running-performance.md | Van Hooren 2026 expert statement: savings ~2–4%, performance ~1–3% | Confirmed | Injury risk "equivocal" | https://pmc.ncbi.nlm.nih.gov/articles/PMC13657801 |
| running-performance.md | Bosquet 2007: 27 studies; ~2-wk taper, volume −41–60%, intensity and frequency kept; ES 0.59–0.72 | Confirmed | Abstract says "exponentially" decreased | PMID 17762369 |
| running-performance.md | Smyth 2021: >4 M records; 28% men vs 17% women hit the wall | Confirmed | Sex comparison N = 1,928,813; OR 1.43 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8133477 |
| running-performance.md | Seffrin 2026: 873,334 Berlin finishers; ≥20% slowdown ~18% vs ~10%; adj OR 3.9 | Confirmed | 17.63% vs 9.66%; adj OR 3.88 | https://pmc.ncbi.nlm.nih.gov/articles/PMC13328548 |
| running-performance.md | Tuğluk 2026 RCT: n=20 men, 4 wk, 2.0–2.5 / 3.5–4.0 mmol/L; VO2peak 63.0→64.5 vs 63.0→63.5; RCP speed +0.7 vs +0.2 km/h | Confirmed | 10 per group | PMID 43217924 |
| running-performance.md | Oliveira 2024 TID meta-analysis: 17 studies, n=437; VO2peak SMD 0.24 (0.01–0.48); highly trained 0.46; TT −0.01 | Confirmed | <12 wk subgroup SMD 0.40 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11329428 |
| running-performance.md | Muniz-Pumares 2025: 151,813 marathons, 119,452 runners; 45 km/wk; fastest >3× volume; pyramidal >80% of fastest | Confirmed | | PMID 39616560 |
| running-performance.md | Videbæk 2015: 13 studies; novices 17.8 vs recreational 7.7 injuries/1,000 h; range 2.5–33 | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC4473093 |
| running-performance.md | Dial 2025: 536 nights; HRV CCC Garmin 0.87 (MAPE 10.5%), Oura Gen 4 0.99 (~6%), WHOOP 0.94 (~8%) | Confirmed | 13 adults only | https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097 |
| nutrition-food-habits.md | Schwingshackl 2017 per-serving RRs (whole grains 0.92, veg 0.96, fruit 0.94, nuts 0.76, fish 0.93, red meat 1.10, processed 1.23); non-linear for veg, fruit, nuts and dairy | Confirmed | | PMID 28446499 |
| nutrition-food-habits.md | Schwingshackl "optimal" intake ~56% lower mortality; risk foods ~2× | Confirmed | | PMID 28446499 |
| nutrition-food-habits.md | DIETFITS: 609, BMI 28–40, 12 mo; −5.3 (low-fat) vs −6.0 kg (low-carb); no genotype or insulin interaction | Confirmed | Difference 0.7 kg (−0.2 to 1.6) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5839290/ |
| nutrition-food-habits.md | Careau 2021: 1,754 DLW; 28% compensation, 72% shows up; larger with more body fat | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC8551017/ |
| nutrition-food-habits.md | Hall 2019: ~+500 kcal/day on UPF | Confirmed | 508 ± 106 kcal/day; n=20 inpatients | PMID 31105044 |
| nutrition-food-habits.md | UPDATE (Dicken 2025): 55 adults, crossover, 8 wk each; −2.06% vs −1.05% | Confirmed | Difference −1.01 pp, P = 0.024; ITT n=50 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12532614/ |
| nutrition-food-habits.md | DGA 2025–2030 released 7 Jan 2026; SFA <10% unchanged; butter/tallow/full-fat dairy in graphic; protein 1.2–1.6 g/kg; no added sugar recommended, ≤10 g per meal, none <10 y; "highly processed"; alcohol "consume less" | Confirmed | USDA release dated 7 Jan 2026 | https://www.fna.usda.gov/newsroom/usda-0003.26 ; https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030/ |
| nutrition-food-habits.md | JPHC JDI (J Nutr 2025): 93,049, 18.9 y, 23,338 deaths; modernised low-salt + coffee/dairy index stronger in men | Confirmed | Ages 45–74 | PMID 40939879 |
| nutrition-food-habits.md | Korea 3,136 mg sodium 2023, ~1.6× WHO; >half from noodles, kimchi, soups, stir-fries, hot pots | Confirmed | | https://view.asiae.co.kr/en/article/2025070111183282279 |
| nutrition-food-habits.md | Korea sodium ~4,800 mg in KNHANES 2010 (memory-sourced) | Softened | Cited report gives 4,789 mg for 2011; 2010 figure flagged unverified in file | same as above |
| nutrition-food-habits.md | CORDIOPREV: 1,002 CHD patients, 7 y; HR 0.72–0.75; stronger in men (82%) | Confirmed | Men HR 0.669; no difference in 175 women | PMID 35525255 |
| nutrition-food-habits.md | Cochrane Hooper 2020: 15 RCTs, 56,675; CV events −17% (RR 0.83, moderate); NNT 56 primary prevention | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC8092457/ |
| nutrition-food-habits.md | Hengist 2025 (NIH): 30 inpatients, 1,189 duplicate-meal responses; r ≈ 0.45; ICC 0.17–0.28 | Confirmed | Abbott r 0.46, Dexcom 0.45 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11747189/ |
| nutrition-food-habits.md | ZOE METHOD 2024: 347 adults, 18 wk; TG −0.13 mmol/L; LDL ns; BP, glucose and insulin no difference | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC11271409/ |
| nutrition-food-habits.md | Garmin Connect+ nutrition logging, Jan 2026: database, barcode, AI photo, on-watch favourites | Confirmed | Blog dated 6 Jan 2026 | https://www.garmin.com/en-NZ/blog/stay-on-top-of-nutrition-goals-in-garmin-connect/ |
| nutrition-food-habits.md | WHOOP–Abbott Lingo dashboard rolling out in the US, Dec 2026; "own optical sensor patent" | Softened | Article dated 18 Dec 2026, confirmed; WHOOP's is a July 2026 patent **application**; reworded | https://the5krunner.com/2026/12/18/quick-read-whoop-abbott-lingo/ |
| nutrition-food-habits.md | Vivoactive 4 preprint: 18 adults, treadmill, EE MAPE ~19% | Confirmed | 19.1 ± 15.0%; 12 M / 6 F | https://www.preprints.org/manuscript/202601.0233/v1 |
| nutrition-food-habits.md | Biggest Loser (memory-sourced): n=14, ~58 kg in 30 wk, RMR ~500 kcal/day below prediction at 6 y | Confirmed | Metabolic adaptation −499 ± 207 kcal/day | https://pmc.ncbi.nlm.nih.gov/articles/PMC4989512/ |
| nutrition-food-habits.md | EAT-Lancet 2025: ~15 M deaths/yr prevented (memory-sourced) | URL fixed | Figure confirmed ("up to ~15 million premature deaths"); the cited commissioners page lacks it, so the URL was replaced | https://eatforum.org/update/eat-lancet-commission-warns-food-systems-breach-planetary-limits/ |
| nutrition-food-habits.md | EPIC-Oxford (memory-sourced): 48,188, 18 y; vegetarians IHD −22%, stroke +20% (mostly haemorrhagic); pescatarians −13%; 10 fewer per 1,000 over 10 y | Confirmed | HR 0.78 and 1.20 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6724406/ |
| aging-science-healthspan.md | Skelton 1994: power ~3.5%/yr vs strength 1–2%/yr "fell" | Softened | Cross-sectional comparison (n=100), not longitudinal; labelled | PMID 7825481 |
| aging-science-healthspan.md | Fiatarone 1990: 10 residents aged 90 ± 1, 8 wk; strength +174%, thigh area +9%, tandem gait +48% | Confirmed | 174% is in the 9 completers | PMID 2342214 |
| aging-science-healthspan.md | Alentorn-Geli 2017: 25 studies, 125,810; OA 3.5% recreational / 10.2% sedentary / 13.3% competitive | Confirmed | 17 studies meta-analysed | PMID 28504066 |
| aging-science-healthspan.md | Cochrane 2021 chronic LBP: 249 trials; pain ~15 points (moderate); function ~7 | Confirmed | MD −15.2 and −6.8 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/ |
| aging-science-healthspan.md | WalkBack: 701 adults; HR 0.72; median 208 vs 112 days; cost-effective | Confirmed | Six physio sessions over 6 months | PMID 38908392 |
| aging-science-healthspan.md | Cochrane 2019 falls: 23%; balance/functional key; multicomponent ~34%; tai chi ~19% | Confirmed | Checked in the abridged BJSM version (RaR 0.77 / 0.76 / 0.66 / 0.81) | PMID 31792067 |
| aging-science-healthspan.md | Sherrington 2017: 88 trials; balance + >3 h/wk → 39% vs 21% average | Confirmed | 19,478 participants | PMID 27707740 |
| aging-science-healthspan.md | World Falls Guidelines 2022 (flagged as from memory): 96 experts, 39 countries; opportunistic case-finding; ≥3 sessions/wk for ≥12 wk | Confirmed | Full text: "three times or more weekly … at least 12 weeks" | https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/ |
| aging-science-healthspan.md | Studenski 2011: 9 cohorts, 34,485; HR 0.88 per 0.1 m/s; 10-y survival at 75: 19–87% men, 35–91% women | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC3080184/ |
| aging-science-healthspan.md | Choi 2024: hearing loss HR 1.40; regular hearing-aid users HR 0.76 (24% lower); occasional 0.93; ~13% regular use | Confirmed | 12.7% regular use; NHANES 1999–2012, n=9,885 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11501007/ |
| aging-science-healthspan.md | Lin & Ferrucci 2012: ~1.4× odds of falls per 10 dB, "likely via balance" | Corrected | Ages 40–69 (n=2,017), research letter; 1.4 is unadjusted, 1.4–1.6 adjusted; adjusting for vestibular function did not attenuate, so the mechanism was softened | https://pmc.ncbi.nlm.nih.gov/articles/PMC3518403/ |
| aging-science-healthspan.md | Garmany 2024: 183 states; gap 9.6 y; women +2.4 y; US 12.4 y | Confirmed | | https://pmc.ncbi.nlm.nih.gov/articles/PMC11635540/ |
| aging-science-healthspan.md | WHO HALE 2021: Japan 72.6 (71.3/74.0), Korea 72.2 (70.3/73.9), USA 63.2; Japan LE 84.3 | Confirmed | WHO GHO API WHOSIS_000002 / 000001 | https://ghoapi.azureedge.net/api/WHOSIS_000002 |
| aging-science-healthspan.md | Japan MHLW HALE 2022: men 72.57, women 75.45 | Confirmed | Cabinet Office white paper 2025 | https://www8.cao.go.jp/kourei/whitepaper/w-2025/html/zenbun/s1_2_2.html |
| aging-science-healthspan.md | Argentieri 2025 (UK Biobank ~490k): exposome +17 pp vs PRS <2 pp mortality variation | Confirmed | n = 492,567 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11922759/ |
| aging-science-healthspan.md | Shenhar, Science 2026: intrinsic lifespan heritability ~50% | Confirmed | Title "about 50%"; abstract "above 50%" | PMID 41610249 |
| aging-science-healthspan.md | UBX0101 failed Phase 2 primary endpoint in knee OA, Aug 2020 | Confirmed | 17 Aug 2020; WOMAC-A at 12 weeks | https://www.biospace.com/article/unity-bio-s-pain-drug-flunks-phase-ii-arthritis-trial/ |
