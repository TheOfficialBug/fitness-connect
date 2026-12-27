# Mind & Brain — Mental Health, Cognition and the Brain: Evidence Reference for Agents (Part D)

*Compiled Dec 2026 for one person's own understanding. Reference material, **not medical advice**. Companion files: `README.md` (wearable metrics), `health-aging-metrics.md` (HRV, sleep, stress physiology, steps), `medicines-supplements.md` (drugs, caffeine, alcohol details), `what-helps-interventions.md`, `tests-biomarkers.md`. This file does not repeat those; it covers mental health, cognition, dementia prevention, sleep–brain links, stress scores, mood prediction and healthy tracker use.*

Evidence labels: **Strong** (several consistent meta-analyses of RCTs or large consistent cohorts plus mechanism), **Moderate** (RCTs with limitations, or consistent cohorts), **Weak** (small/early/observational only), **Contested** (credible experts disagree or data conflict).

---

## 0. Rules for the agent (read first)

1. **Not a clinician.** Use this file to explain and to suggest; never diagnose depression, anxiety, bipolar disorder, ADHD, sleep apnea or dementia from wearable data. Say "this pattern is worth raising with a doctor" rather than naming a condition.
2. **Crisis wording (keep it short, warm, not preachy).** If the user says they feel hopeless, can't go on, are thinking of harming themselves, or describes a crisis, stop the data talk. Acknowledge what they said, encourage them to reach a person now, and give a resource: in the US, call or text **988** (Suicide & Crisis Lifeline) or chat at 988lifeline.org; elsewhere, local emergency services or a local crisis line (findahelpline.com lists them by country). If there is immediate danger, emergency services (911 in the US). Then stay supportive; don't lecture or repeat the list every message.
3. **Ordinary low mood or stress is not a crisis.** For "I've felt flat for a few weeks", suggest talking to a GP/doctor or therapist (especially if it lasts ≥2 weeks, affects work/relationships, or sleep/appetite change), alongside the lifestyle levers below. Don't escalate to crisis language unless the person signals risk.
4. **Exercise is a real treatment, not a replacement on command.** Evidence puts exercise roughly on a par with therapy for mild–moderate depression (§1), but never advise stopping or changing antidepressants or other psychiatric medication; that is a decision with the prescriber (stopping suddenly can cause withdrawal and relapse).
5. **Wearable "stress" = physiological arousal, not emotion** (§4). Never tell a user they are "stressed" or "anxious" because a score says so; ask how they feel. Caffeine, heat, digestion, illness, alcohol and posture all raise the score.
6. **No mood or mental-illness prediction from data.** Research on predicting depressive or bipolar episodes from wearables is promising but not validated for individuals (§5). At most say "your sleep and activity have shifted a lot from your normal — how are you feeling?"
7. **Avoid nocebo and orthosomnia** (§6). Lead with how the person feels, not with the score. Don't present a bad sleep score as a verdict ("you'll perform badly today"); studies show that being told you slept badly can itself worsen mood and cognition. Suggest score breaks if tracking makes them anxious.
8. **Cognition and dementia: talk about risk reduction, not prevention guarantees.** About 45% of dementia is linked to 14 modifiable risk factors at population level (§2). That does not mean an individual can avoid 45% of their risk. Memory worries go to a doctor; hearing loss is one of the most actionable items.
9. **Snoring + daytime sleepiness + high BP or witnessed pauses in breathing → suggest a sleep apnea assessment** (§3). Wearable SpO2/breathing alerts screen; they don't diagnose.
10. **Cite the label.** When stating a claim, give its evidence label from this file. Contested claims (glymphatic clearance, "brain training") must be framed as contested.

---
## 1. Exercise for depression and anxiety

### Key findings
- **Noetel et al. 2024, BMJ (network meta-analysis; 218 RCTs, 14,170 people with depression).** Compared with active controls, effect sizes (Hedges g; bigger negative = more improvement): **walking/jogging −0.62**, **yoga −0.55**, **strength training −0.49**, mixed aerobic −0.43, tai chi/qigong −0.42; dance −0.96 (only 5 trials). For comparison: **CBT −0.55**, **SSRIs alone −0.26**, exercise + SSRI −0.55, aerobic exercise + psychotherapy −0.54. **More intense was better:** vigorous (running, intervals) g −0.74 vs light (walking, hatha yoga) −0.58 — but both helped. Strength training and yoga had **lower dropout** than controls (odds ratios ~0.55). **Caveat:** confidence was *low* for walking/jogging and *very low* for every other type; few trials blinded anyone; only one trial met all Cochrane low-risk criteria; funded trials reported larger effects; publication bias was present (but did not erase the effect). Results by sex/age are study-level only (strength training looked better in women and younger adults; yoga in men and older adults).
- **Cochrane review update, Clegg et al. Jan 2026 (73 RCTs, ≥4,985 adults with depression).** Exercise vs no treatment/control: **SMD −0.67** (low certainty) — shrinks to **−0.46** in the 7 best-conducted trials. **Exercise vs psychological therapy: no difference** (SMD 0.03; 10 trials; *moderate* certainty). **Exercise vs antidepressants: little or no difference** (SMD −0.11; 5 trials, 330 people; *low* certainty). Long-term effect is uncertain (9 trials; SMD −0.53, CI crosses zero). Light-to-moderate intensity and **13–36 sessions** were linked to more improvement; mixed and resistance programmes looked at least as good as aerobic alone. All trials were judged high risk of performance bias (participants can't be blinded to exercising). Yoga/qigong were excluded.
- **Singh et al. 2023, BJSM (umbrella review: 97 reviews, 1,039 RCTs, ~128,000 people).** Median effect vs usual care: **depression SMD −0.43, anxiety −0.42**, psychological distress −0.60. Higher intensity better for depression (low −0.22, moderate −0.56, high −0.70); interventions ≤12 weeks did better than longer ones (likely adherence/measurement artefacts). The widely quoted "1.5× more effective than medication or counselling" headline is a **cross-study comparison** against typical drug/therapy effect sizes (~0.22–0.37), not head-to-head; 77 of 97 reviews were rated "critically low" quality (AMSTAR-2).
- **Munro et al. 2026, BJSM (meta-meta-analysis; 81 meta-analyses, 1,079 studies, 79,551 people, excluding people with chronic physical illness).** Exercise reduced **depression SMD −0.61** and **anxiety SMD −0.47**; aerobic exercise had the largest effects; biggest depression benefits in **18–30-year-olds and postnatal women**; **group and supervised** exercise did better. For anxiety, shorter and *lower-intensity* programmes were most strongly associated with benefit.
- **Resistance training (O'Sullivan et al. 2026, JAMA Netw Open; 80 RCTs, 6,123 people):** small-to-moderate antidepressant effect (Δ 0.32) that held even against *active* comparisons (aerobic, relaxation, education), i.e., not just "doing something".
- **Head-to-head with antidepressants (MOTAR, Verhoeven et al. 2023, J Affect Disord; Netherlands; 141 adults with depression/anxiety, most chose their arm):** 16-week remission **43% running therapy vs 45% SSRI** (no difference). Running group improved weight, waist, BP, HR and HRV; antidepressant group had small worsening in some metabolic measures. But adherence to group running (2–3×/week) was much lower (~52% vs ~82% on medication), and the design was only partly randomised.
- **Prevention (Pearce et al. 2022, JAMA Psychiatry; 15 cohorts, 191,130 adults):** curved dose-response — the steepest benefit is at low volumes. Activity equal to **~2.5 h/week brisk walking → ~25% lower depression risk**; half that → ~18% lower. Above that, little extra. Observational; reverse causation (people becoming depressed move less) likely inflates estimates.
- **Antidepressant benchmark (Cipriani et al. 2018, Lancet; 522 trials, ~116,000 people):** all 21 antidepressants beat placebo for acute major depression (response odds ratios ~1.4–2.1; average SMD ~0.3) — modest but real, and drug trials are double-blind whereas exercise trials can't be.

### Guidelines
- **NICE NG222 (UK, 2022):** lists **group exercise** (practitioner-led, depression-specific, typically >1 session/week for ~10 weeks, ~8 people) among first-line options for less severe depression, alongside guided self-help, CBT and behavioural activation.
- **APA (US) depression guideline (2019)** and most national guidelines treat exercise as an adjunct/option; the 2024–2026 evidence pushes toward treating it as a core option for mild–moderate depression.

### Best types and doses (practical synthesis)
| Goal | What the evidence favours | Label |
|---|---|---|
| Depression, mild–moderate | Walking/jogging, strength training or yoga, **~3×/week, 30–60 min, for ≥8–12 weeks**; moderate-to-vigorous if tolerated; supervised/group helps adherence | **Moderate** (effect consistent; certainty low because unblinded) |
| Depression with medication | Exercise **adds** to SSRIs/therapy (combined g ≈ −0.55) | Moderate |
| Anxiety | Any exercise; mind-body (yoga, tai chi) and shorter/lower-intensity programmes associated with benefit; aerobic largest in one meta-meta-analysis | **Moderate** (fewer trials than depression) |
| Prevention of depression | Any increase from inactivity; ~2.5 h/week brisk walking captures most benefit | **Moderate** (cohort) |
| Severe depression, psychosis, bipolar | Exercise as adjunct only; specialist care first | Weak for exercise alone |

### Caveats (say these when relevant)
- **Blinding is impossible**, so expectancy effects inflate effects; best-quality trials show smaller effects (Cochrane −0.46 vs −0.67).
- **Adherence is the real limiter**: depression saps motivation; dropout in exercise trials ~20–50%. Group/supervised formats and choosing an enjoyable mode matter more than the "optimal" type.
- **Long-term effects** after programmes end are poorly studied.
- **Comparisons with drugs are mostly indirect.** The handful of head-to-head trials are small.
- Over-exercise, RED-S, and compulsive exercise can coexist with eating disorders — don't push volume in that context.

**Evidence label:** Exercise reduces depressive symptoms — **Strong** (direction; many meta-analyses agree). Exercise ≈ therapy for mild–moderate depression — **Moderate**. Exercise ≈ or > antidepressants — **Weak/Contested** (few small head-to-head trials). Anxiety — **Moderate**.

### Sources
- Noetel et al. 2024, BMJ, exercise for depression NMA: https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/
- Clegg et al. 2026, Cochrane "Exercise for depression" (CD004366.pub7): https://doi.org/10.1002/14651858.CD004366.pub7 ; summary: https://www.cochrane.org/news/exercise-treat-depression-yields-similar-results-therapy-and-antidepressants
- Singh et al. 2023, BJSM umbrella review: https://pmc.ncbi.nlm.nih.gov/articles/PMC10579187/
- Munro et al. 2026, BJSM meta-meta-analysis: https://doi.org/10.1136/bjsports-2025-110301 (PubMed 41667154)
- O'Sullivan et al. 2026, resistance training for depression (JAMA Netw Open): https://doi.org/10.1001/jamanetworkopen.2026.44254
- MOTAR (running vs antidepressants), Verhoeven et al. 2023, J Affect Disord: https://doi.org/10.1016/j.jad.2023.02.064 ; 2026 review summarising it: https://pmc.ncbi.nlm.nih.gov/articles/PMC13871609/
- Pearce et al. 2022, activity and depression risk (JAMA Psychiatry): https://pmc.ncbi.nlm.nih.gov/articles/PMC9008579/
- Cipriani et al. 2018, 21 antidepressants NMA (Lancet): https://doi.org/10.1016/S0140-6736(17)32802-7
- NICE NG222 Depression in adults: https://www.nice.org.uk/guidance/ng222/chapter/Recommendations
- APA Clinical Practice Guideline for Depression (2019): https://www.apa.org/depression-guideline

---
## 2. Cognition and dementia prevention

### 2a. Exercise and cognition
- **Singh et al. 2025, BJSM (umbrella: 133 reviews, 2,724 RCTs, 258,279 people, all ages).** Exercise improved **general cognition (SMD 0.42), memory (0.26), executive function (0.24)**. Larger effects in children/adolescents and in people with ADHD (executive function); low–moderate intensity and short programmes (1–3 months) and **exergames** had the largest effects. Results held after excluding low-quality reviews.
- **Counterpoint — Ciria et al. 2023, Nature Human Behaviour (24 meta-analyses of RCTs in *healthy* people).** Pooled benefit d = 0.22 → **0.13** after accounting for active controls and baseline differences → **0.05 (not significant)** after correcting for publication bias. Primary RCTs were underpowered and meta-analyses selectively included studies. Their conclusion: be cautious claiming that exercise sharpens cognition in healthy people.
- **How to reconcile:** benefits are clearer in older adults, people with cognitive impairment, children, and ADHD; in healthy young/middle-aged adults the short-term cognitive boost from a training programme is small and possibly near zero. Long-term dementia *risk* is a separate question (below), supported mainly by cohorts.
- **Type:** aerobic, resistance, tai chi and multicomponent programmes all show benefit in older adults in meta-analyses; no type is clearly superior. Resistance training is useful because it also supports mobility and glucose control.
- **Acute effects:** a single bout of moderate exercise gives a small, short-lived improvement in attention/executive function (minutes to ~2 h) — **Moderate**.

**Evidence label:** Exercise improves cognition in older adults/impaired groups — **Moderate**. In healthy adults — **Contested**.

### 2b. Lancet Commission 2024: 14 modifiable risk factors (~45%)
Livingston et al. 2024 (Lancet standing Commission) estimate that **~45% of dementia worldwide is attributable to 14 modifiable risk factors** (up from 40% / 12 factors in 2020). Two new factors: **high LDL cholesterol in midlife** and **untreated vision loss in later life**.

| Life stage | Risk factor | Population attributable fraction |
|---|---|---|
| Early life | Less education | 5% |
| Midlife | **Hearing loss** | **7%** |
| Midlife | **High LDL cholesterol** (new) | **7%** |
| Midlife | Depression | 3% |
| Midlife | Traumatic brain injury | 3% |
| Midlife | Physical inactivity | 2% |
| Midlife | Diabetes | 2% |
| Midlife | Smoking | 2% |
| Midlife | Hypertension | 2% |
| Midlife | Obesity | 1% |
| Midlife | Excessive alcohol (>21 UK units/week) | 1% |
| Late life | **Social isolation** | **5%** |
| Late life | Air pollution | 3% |
| Late life | **Untreated vision loss** (new) | 2% |

Key recommendations from the report (paraphrased): hearing aids for hearing loss and reduced noise exposure; detect and treat high LDL from midlife; aim for systolic BP ≤130 mm Hg from about age 40; screening and treatment for vision loss; stay cognitively, physically and socially active; avoid smoking and limit alcohol; protect the head in contact sports/cycling; reduce air pollution exposure; treat depression; prevent obesity/diabetes.

**Caveats:** PAFs assume the associations are causal and independent (they overlap, so the Commission adjusts for communality); they apply to populations, not individuals; most inputs are observational; reverse causation (pre-clinical dementia causing inactivity, isolation, depression, weight loss) inflates some factors measured close to diagnosis. **Label:** risk factors are real — **Strong (association)**; the exact "45% preventable" — **Moderate/Contested** as a causal claim.

### 2c. Multidomain lifestyle trials
- **FINGER (Finland; Ngandu et al. 2015, Lancet; 1,260 people aged 60–77 at elevated risk; 2 years):** diet + exercise + cognitive training + vascular risk management vs general health advice. Global cognition (Neuropsychological Test Battery) improved slightly more with the intervention (between-group difference ~0.02 SD/year; executive function and processing speed improved more; memory not significantly). First large RCT to show a multidomain benefit. Not powered for dementia incidence. **Moderate.**
- **US POINTER (Baker et al. 2025, JAMA; 2,111 sedentary adults aged 60–79 at risk; 2 years; 89% retention):** **both** structured (coached, ~38 team meetings, aerobic + resistance + stretching, MIND diet, online cognitive training [BrainHQ], social engagement, health monitoring) and self-guided arms improved. Global cognition rose 0.243 SD/year (structured) vs 0.213 SD/year (self-guided): **difference 0.029 SD/year** — statistically significant but small; similar in APOE ε4 carriers and non-carriers; larger in people with lower baseline cognition. Clinical meaningfulness and effects on dementia diagnosis are not yet known (follow-up ongoing). **Moderate** (benefit vs less-structured lifestyle change is small; there was no no-intervention group, and practice effects contribute to both arms' improvement).
- Other multidomain trials (MAPT in France, preDIVA in the Netherlands) were **null** on primary outcomes; the World Wide FINGERS network is replicating FINGER in 40+ countries.
- **No lifestyle trial has yet shown a reduction in diagnosed dementia** as its primary outcome.

### 2d. Other trial/quasi-experimental evidence worth knowing
- **Blood pressure — SPRINT MIND (2019, JAMA; 9,361 adults):** intensive systolic target <120 vs <140 mm Hg reduced **mild cognitive impairment (~19% lower)**; probable dementia was 17% lower but not statistically significant (trial stopped early). **Moderate** — BP is the most trial-backed vascular lever.
- **Cognitive speed training — ACTIVE (Coe et al. 2026; 2,021 participants linked to Medicare over 20 years):** speed-of-processing training **with booster sessions** was associated with **25% lower risk of diagnosed dementia** (HR 0.75); without boosters, no effect; memory and reasoning training had no effect. Secondary analysis of claims data — **Weak–Moderate**. General "brain games" do not have this evidence (the 2014 Stanford consensus statement criticised commercial brain-training claims; the US FTC fined Lumosity in 2016).
- **Shingles vaccine — Eyting et al. 2025, Nature (Wales natural experiment by date of birth):** live zoster vaccine reduced new dementia diagnoses over 7 years by **3.5 percentage points (~20% relative)**; stronger in women; replicated in England/Wales death certificate data. Not a lifestyle factor but a striking causal-style finding. **Moderate** (quasi-experimental; live vaccine since replaced by recombinant Shingrix — similar effects suggested in observational data).

### 2e. Steps and dementia risk
Covered in `health-aging-metrics.md` §7: UK Biobank (del Pozo Cruz 2022, JAMA Neurology; 78,430 adults) — lowest dementia risk at **~9,800 steps/day** (~50% lower), with half the benefit by ~3,800 steps/day; brisk cadence (≥112 steps/min for 30 min) added benefit. Ding et al. 2025 (Lancet Public Health): 7,000 vs 2,000 steps/day ≈ **38% lower dementia risk**. Observational; prodromal dementia reduces walking years before diagnosis, so reverse causation is a real concern. **Moderate (association)**.

### 2f. Hearing and vision
- **Hearing (7% PAF — the single largest modifiable factor alongside LDL).** **ACHIEVE trial (Lin et al. 2023, Lancet; 977 adults aged 70–84 with untreated hearing loss):** hearing aids + audiology counselling did **not** slow 3-year cognitive decline overall vs health education. In the higher-risk subgroup (older, more risk factors, from the ARIC cohort; n=238) decline was **~48% slower** — a prespecified but secondary finding. Observational meta-analyses link hearing-aid use to ~19% lower risk of long-term cognitive decline. **Label:** hearing loss → dementia risk **Strong (association)**; hearing aids prevent decline — **Moderate/Contested** (benefit likely concentrated in higher-risk people).
- **Vision.** Cataract extraction was associated with **~29% lower dementia risk** (Lee et al. 2022, JAMA Intern Med; ACT cohort, 3,038 people; HR ~0.71), while glaucoma surgery (which doesn't restore vision) was not — supporting a vision-specific effect. Observational. **Moderate (association)**.
- **Practical:** a hearing test from midlife (sooner if you struggle in noisy rooms or turn the TV up), use hearing protection at loud events, wear prescribed glasses and get eye checks. Apple Watch/iPhone already measure environmental and headphone noise (and AirPods Pro 2 offer a hearing test and hearing-aid mode) — see the gaps table (§8).

### Sources
- Singh et al. 2025, exercise and cognition umbrella (BJSM): https://pmc.ncbi.nlm.nih.gov/articles/PMC12229068/
- Ciria et al. 2023, umbrella review of exercise-cognition RCTs (Nat Hum Behav): https://doi.org/10.1038/s41562-023-01554-4
- Livingston et al. 2024, Lancet Commission on dementia: https://doi.org/10.1016/S0140-6736(24)01296-0 ; accepted manuscript (UCL): https://discovery.ucl.ac.uk/id/eprint/10196488/1/Livingston_Lancet%20Commission%20accepted%20version.pdf ; summary with % values (Cambridge): https://www.cph.cam.ac.uk/news/preventing-dementia-new-risks-identified-cholesterol-and-vision-loss
- Ngandu et al. 2015, FINGER (Lancet): https://doi.org/10.1016/S0140-6736(15)60461-5
- Baker et al. 2025, US POINTER (JAMA): https://pmc.ncbi.nlm.nih.gov/articles/PMC12305445/
- SPRINT MIND 2019 (JAMA): https://doi.org/10.1001/jama.2018.21442
- Coe et al. 2026, ACTIVE 20-year dementia (Alzheimer's & Dementia TRCI): https://pmc.ncbi.nlm.nih.gov/articles/PMC12884427/
- Eyting et al. 2025, zoster vaccine and dementia (Nature): https://pmc.ncbi.nlm.nih.gov/articles/PMC12058522/
- del Pozo Cruz et al. 2022, steps and dementia (JAMA Neurology): https://pmc.ncbi.nlm.nih.gov/articles/PMC9449869
- Lin et al. 2023, ACHIEVE (Lancet): https://pmc.ncbi.nlm.nih.gov/articles/PMC10529382/
- Lee et al. 2022, cataract extraction and dementia (JAMA Intern Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC8649913/

---
## 3. Sleep and the brain

### 3a. Glymphatic ("brain-washing during sleep") hypothesis — status: **Contested**
- **Origin:** Xie et al. 2013 (Science, mice) reported the interstitial space expands ~60% during sleep and amyloid-β is cleared about twice as fast as in wakefulness, via cerebrospinal fluid flowing along perivascular channels (the "glymphatic system", Nedergaard lab).
- **Challenge:** Miao et al. 2024 (Nature Neuroscience; Franks/Wisden lab, mice) measured fluorescent tracer movement directly and found brain **clearance was reduced, not increased, during sleep and anaesthesia**, and fluid movement was independent of sleep state. Methods (tracer injection, imaging approach) are disputed by both sides.
- **Human data (2025–26), mostly supportive but indirect:**
  - Lyckenvik et al. 2025 (Fluids Barriers CNS; 12 healthy adults, randomised crossover, lumbar CSF sampling): **CSF amyloid-β and tau were lower after sleep** than after a night of total sleep deprivation; neurofilament light and GFAP unchanged — the authors argue against simple bulk clearance.
  - Dagum et al. 2026 (Nature Communications; 39 adults, randomised crossover): normal sleep raised **morning plasma** amyloid-β and tau (i.e., more moved out of the brain to blood) vs sleep deprivation; measured with an investigational device made by the authors' company (conflict of interest; needs independent replication).
  - Shokri-Kojori et al. 2018 (PNAS): one night without sleep raised brain amyloid PET signal ~5% in the hippocampus/thalamus (20 people).
  - MRI proxies (e.g., DTI-ALPS index) correlate with sleep quality and memory in older adults, but the ALPS index's validity as a "glymphatic" measure is itself debated.
- **How to phrase it:** "Sleep loss acutely raises Alzheimer-related proteins in the brain/CSF in small human studies; whether this is due to a specific sleep-driven 'glymphatic' cleaning system is still debated." Don't claim deep sleep "flushes toxins" as settled fact, and don't present wearable deep-sleep minutes as a measure of brain cleaning (wearables misclassify deep sleep often; see README §2.4).

### 3b. Sleep duration, insomnia and dementia/mental health
- **Whitehall II (Sabia et al. 2021, Nature Communications; 7,959 UK civil servants; 25-year follow-up; 521 dementia cases):** sleeping **≤6 h at age 50 (HR 1.22) and 60 (HR 1.37)** vs 7 h was linked with higher dementia risk; **persistently short sleep at 50, 60 and 70 → ~30% higher risk**, independent of sociodemographic, cardiometabolic and mental-health factors. Partly verified with accelerometers in a subsample. Because exposure was measured ~25 years before diagnosis, reverse causation is less likely than in older-age studies. **Moderate (association).**
- **Long sleep (>9 h)** in older age is also associated with dementia, but this is largely a prodromal sign (early disease increases sleep), so **don't advise sleeping less** on that basis.
- The **Lancet Commission 2024 did not list sleep** among the 14 risk factors, judging the evidence too vulnerable to reverse causation — a useful caveat. **Label for "short sleep causes dementia": Contested.**
- **Insomnia and depression:** insomnia roughly **doubles the risk of later depression** (Baglioni et al. 2011, J Affect Disord meta-analysis of 21 cohorts; OR ~2.1). **CBT-I** is the first-line treatment for chronic insomnia (American College of Physicians 2016; AASM 2021), and digital CBT-I improves depressive symptoms too (e.g., OASIS trial, Freeman et al. 2017 Lancet Psychiatry; 3,755 students). **Strong** for CBT-I improving insomnia; **Moderate** for knock-on mood benefits.
- **Single bad night:** one night of total sleep deprivation measurably worsens attention, emotional regulation (amygdala reactivity up ~60% in Yoo et al. 2007, Current Biology; small fMRI study) and next-day anxiety. **Strong** for acute cognitive effects.

### 3c. Obstructive sleep apnea (OSA)
- **Common and under-diagnosed:** estimated ~936 million adults aged 30–69 worldwide have OSA (≥5 events/h) and ~425 million moderate–severe (Benjafield et al. 2019, Lancet Respir Med); most are undiagnosed.
- **Dementia link:** Guay-Gagnon et al. 2022 (J Sleep Res; 11 cohorts, 1.33 million people): OSA → **any neurocognitive disorder HR 1.43, Alzheimer's 1.28, Parkinson's 1.54**; no significant link with vascular dementia. OSA patients have higher blood amyloid and tau in a 2023 meta-analysis (18 studies). **Moderate (association).**
- **Does treating it protect the brain?** Observational Medicare data link CPAP adherence to lower odds of Alzheimer's/dementia diagnosis; RCTs of CPAP on cognition are short and mostly **null or small** (benefits mainly in sleepiness, mood and BP). **Weak–Moderate** for cognitive protection; **Strong** for treating symptomatic OSA anyway (sleepiness, road-accident risk, BP).
- **Wearable screening:** Apple (Sept 2024, FDA-authorised "sleep apnea notifications" from the accelerometer's breathing disturbances) and Samsung (Feb 2024 FDA De Novo, Galaxy Watch) offer apnea screening; WHOOP, Oura, Garmin and others report SpO2 variation or breathing disturbances as *wellness* data. Apple's FDA submission (510(k) K240929) reported **66.3% sensitivity and 98.5% specificity** for moderate–severe OSA (≈1 in 3 cases missed). **"No alert" ≠ no apnea.**
- **Red flags to suggest a sleep study:** loud habitual snoring, witnessed pauses or gasping, unrefreshing sleep/daytime sleepiness, morning headaches, resistant hypertension, frequent overnight SpO2 dips on a wearable.

### Sources
- Xie et al. 2013, Sleep drives metabolite clearance (Science): https://doi.org/10.1126/science.1241224
- Miao et al. 2024, Brain clearance reduced during sleep (Nat Neurosci): https://pmc.ncbi.nlm.nih.gov/articles/PMC11156584/
- Lyckenvik et al. 2025, sleep and CSF Aβ/tau (Fluids Barriers CNS): https://pmc.ncbi.nlm.nih.gov/articles/PMC12366049/
- Dagum et al. 2026, glymphatic clearance to plasma in humans (Nat Commun): https://pmc.ncbi.nlm.nih.gov/articles/PMC12847902
- Shokri-Kojori et al. 2018, sleep deprivation and amyloid PET (PNAS): https://doi.org/10.1073/pnas.1721694115
- Sabia et al. 2021, sleep duration and dementia (Nat Commun): https://pmc.ncbi.nlm.nih.gov/articles/PMC8058039/
- Baglioni et al. 2011, insomnia predicts depression (J Affect Disord): https://doi.org/10.1016/j.jad.2011.01.011
- Qaseem et al. 2016, ACP guideline on chronic insomnia (CBT-I first line): https://doi.org/10.7326/M15-2175
- Freeman et al. 2017, OASIS digital CBT-I trial (Lancet Psychiatry): https://doi.org/10.1016/S2215-0366(17)30328-0
- Yoo et al. 2007, sleep loss and amygdala reactivity (Curr Biol): https://doi.org/10.1016/j.cub.2007.08.007
- Benjafield et al. 2019, global OSA prevalence (Lancet Respir Med): https://doi.org/10.1016/S2213-2600(19)30198-5
- Guay-Gagnon et al. 2022, sleep apnea and dementia (J Sleep Res): https://doi.org/10.1111/jsr.13589
- Yeo et al. 2023, OSA and AD biomarkers (Sleep Med Rev): https://doi.org/10.1016/j.smrv.2023.101790
- Apple sleep apnea notification validation (Apple, 2024): https://www.apple.com/health/pdf/sleep-apnea/Sleep_Apnea_Notifications_on_Apple_Watch_September_2024.pdf ; FDA 510(k) K240929 summary: https://fda.innolitics.com/device/K240929

---
## 4. Stress, burnout and wearable "stress scores"

*(Basic physiology of stress, telomeres and epigenetic aging is in `health-aging-metrics.md` §5 — not repeated here.)*

### 4a. What the scores actually measure
| Brand | Score | Inputs (per company docs) | When measured |
|---|---|---|---|
| Garmin | Stress level 0–100 (0–25 rest, 26–50 low, 51–75 medium, 76–100 high); feeds Body Battery | HR + HRV (Firstbeat-derived; weighting unpublished) | Only when still; activity periods excluded |
| WHOOP | Stress Monitor 0–3 | HR and HRV vs your 14-day HRV baseline and typical RHR | Continuous; built-in breathwork (physiological sigh, cyclic hyperventilation) |
| Oura | Daytime Stress; Resilience; **Cumulative Stress** (Oct 2025: past month, sleep continuity, heart stress-response, sleep micro-motions, temperature regulation, activity impact) | HR, HRV, motion, skin temperature | Daytime, at rest; Cumulative updated weekly |
| Google Fitbit / Pixel Watch | Daily **Resilience** rating (Optimal/Balanced/Low; formerly Stress Management Score); Body Response notifications ("doesn't measure overall perceived stress", per Google) | HR/HRV, sleep, skin temp, **continuous electrodermal activity (cEDA, skin sweat)** on Sense 2 and Pixel Watch 2 or later | Daily score + on-wrist alerts vs a personal baseline built over ~1 month |
| Samsung Galaxy Watch | Stress | HRV (PPG) | Periodic/at rest |
| Amazfit (Zepp) | Stress | HRV | Periodic/at rest |
| Polar | No daytime stress score; Nightly Recharge "ANS charge" (overnight HR, HRV, breathing) | — | Overnight |
| Apple | **No stress score**; State of Mind logging (watchOS 11+) and PHQ-9/GAD-7 questionnaires in Health app | Self-report | User-initiated |

All HRV-based stress scores estimate **sympathetic vs parasympathetic balance (physiological arousal)**. Caffeine, nicotine, alcohol (next day), heat, dehydration, illness, digestion of a big meal, standing, recent exercise and excitement all raise them — positive excitement and anxiety look the same.

### 4b. Validity
- **Against self-reported stress — weak.** WARN-D study (Siepe et al. 2025, J Psychopathology & Clinical Science; **781 students, Garmin Vivosmart 4, 3 months, up to 352 surveys each**): wearable and self-reported **sleep agreed well**; tiredness weakly; **stress measures did not overlap for most individuals** (standardised association ≈0.03 — near zero). Earlier, a 60-person Garmin study found plain HR predicted self-reported stress better than the stress score (see `health-aging-metrics.md` §5). A 2026 critical review (Alves Ferreira et al., Healthcare) concludes consumer stress scores lack independent validation against psychological stress, and WHOOP/Oura scores are described only in manufacturer terms.
- **Against cortisol — essentially untested for consumer scores.** No independent study was found validating any consumer wearable stress score against salivary or hair cortisol. Even in the lab, the two stress systems dissociate: in a review of 49 Trier Social Stress Test studies, cortisol responses correlated significantly with felt stress in only **~25%** of studies (Campbell & Ehlert 2012). HRV (autonomic, seconds–minutes) and cortisol (HPA axis, 20–40 min lag, strong daily rhythm) measure different things.
- **Lab detection works; real life is harder.** HRV reliably drops under acute lab stressors (Kim et al. 2018 meta-review of 37 studies: lower high-frequency HRV = less parasympathetic activity). Research-grade chest-strap models detect lab stress with ~89% recall, but field accuracy falls to ~72% (Hovsepian et al. 2015, cStress). Wrist PPG is noisier during movement.
- **Burnout:** Pandya et al. 2026 (PLOS One; 823 US healthcare workers, Oura ring, 2020): more emotional exhaustion was associated with lower overnight RMSSD, but depersonalisation was associated with *higher* RMSSD — small, inconsistent effects. HRV is not a burnout test. **Weak.**
- **Within-person use is more valid than between-person.** A sustained fall in your own overnight HRV plus rising RHR across a stressful period is meaningful (README §3); a single high daytime stress reading is not.

### 4c. What helps (brief)
- **Slow-paced breathing / HRV biofeedback (~6 breaths/min):** Goessl et al. 2017 (Psychological Medicine; 24 studies, 484 people) — **large reduction in self-reported stress and anxiety (g ≈ 0.83 vs control)**; small trials, mostly unblinded. Wearables can deliver this well (Garmin, Apple Mindfulness/Breathe, Fitbit Relax, Polar Serene). **Moderate.**
- **Exercise** (§1), **sleep** (§3), **psychological therapy (CBT, mindfulness-based stress reduction)** — Moderate–Strong for perceived stress.
- **Burnout** is primarily a workplace problem (WHO ICD-11 defines it as an occupational phenomenon); organisational changes (workload, control) have more evidence than individual resilience apps.

**Evidence label:** HRV changes with acute stress — **Strong**. Consumer stress score = psychological stress — **Weak**. Stress score ≈ cortisol — **No evidence**. HRV biofeedback lowers self-reported stress/anxiety — **Moderate**.

### Sources
- Siepe et al. 2025, WARN-D passive sensing vs EMA (J Psychopathol Clin Sci): https://doi.org/10.1037/abn0001013
- Alves Ferreira et al. 2026, stress inference in consumer wearables review (Healthcare): https://pmc.ncbi.nlm.nih.gov/articles/PMC13802165/
- Campbell & Ehlert 2012, emotional vs physiological stress responses (Psychoneuroendocrinology): https://doi.org/10.1016/j.psyneuen.2011.12.010
- Kim et al. 2018, Stress and HRV meta-analysis/review (Psychiatry Investig): https://pmc.ncbi.nlm.nih.gov/articles/PMC5900369/
- Hovsepian et al. 2015, cStress model (UbiComp): https://doi.org/10.1145/2750858.2807526
- Pandya et al. 2026, healthcare-worker burnout and HRV (PLOS One): https://pmc.ncbi.nlm.nih.gov/articles/PMC13806043/
- Goessl et al. 2017, HRV biofeedback for stress/anxiety (Psychol Med): https://doi.org/10.1017/S0033291717001003
- WHO, burnout as an occupational phenomenon (ICD-11): https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases
- Garmin "Heart Rate Variability and Stress Level" (Venu manual): https://www8.garmin.com/manuals/webhelp/venu/EN-US/GUID-9282196F-D969-404D-B678-F48A13D8D0CB.html ; Garmin stress method & WARN-D commentary (the5krunner, Dec 2026): https://the5krunner.com/2026/12/22/garmin-stress-level-study/ ; WHOOP Stress Monitor launch (manufacturer, 2023): https://www.whoop.com/thelocker/whoop-launches-new-stress-monitor-feature-first-wearable-to-measure-daily-stress-levels-and-implement-stress-reduction-interventions-in-real-time/ ; Oura Daytime Stress: https://ouraring.com/blog/daytime-stress/ ; Fitbit Body Response (Google, cEDA + HR/HRV + skin temp; trained on a lab social-stress test, no accuracy figures published): https://blog.google/products/fitbit/how-we-trained-fitbits-body-response-feature-to-detect-stress/ ; Apple State of Mind: https://support.apple.com/guide/iphone/log-your-state-of-mind-iph3a4d2a0b3/ios

---
## 5. Mood tracking with wearables: can data predict depression or bipolar shifts?

### Key findings
- **Group-level signals are real but small.**
  - **HRV:** unmedicated adults with major depression have lower resting HRV than controls — Koch et al. 2019 (Psychological Medicine; 21 studies, 2,250 patients): **RMSSD g ≈ −0.46**, HF-HRV −0.32. Overlap between groups is large, so HRV cannot identify depression in an individual. Several antidepressants (tricyclics, some SNRIs) lower HRV themselves (see `medicines-supplements.md` §1).
  - **Temperature:** TemPredict (Mason et al. 2024, Sci Reports; >20,000 Oura users, ~7 months) — **higher waking body temperature** was associated with more depressive symptoms; lower day–night temperature amplitude trended the same way (not significant).
  - **Sleep and activity:** irregular and short/long sleep, later and more variable timing, and fewer steps are consistently associated with depressive symptoms (RADAR-MDD, a multi-country Fitbit cohort of people with recurrent depression; Fitbit/All of Us analyses). In RADAR-MDD cognitive testing (2026; 502 people), more steps related to better self-rated cognition both between and within people, but within-person effects were tiny.
- **Detection models look impressive on paper.** Liu et al. 2026 (JMIR Mental Health; 16 studies, 1,189 patients): pooled **sensitivity 0.89, specificity 0.93, AUC 0.96** for detecting depression from wearable data with AI. Abd-Alrazaq et al. 2023 (npj Digital Medicine; 54 studies): best-case accuracy 0.89 but *lowest* reported accuracy 0.70 — the authors judged it "not ready for clinical practice". Reasons for caution: small samples, case–control designs (very ill vs healthy people are easy to separate), reuse of a few public datasets, internal validation only, and inflated results from overlapping training/test data.
- **Bipolar disorder — the most promising use case.**
  - Lim et al. 2024 (npj Digital Medicine, Korea; 168 patients with mood disorders, ~267 days of wearable data): using only sleep–wake data plus each person's mood-episode history, next-day prediction **AUC 0.80 for depressive, 0.98 for manic, 0.95 for hypomanic episodes**. **Circadian phase shifts** were the strongest predictor: **delays preceded depression; advances preceded mania**.
  - Halabi et al. 2026 (JMIR mHealth; 178 people with bipolar disorder followed ~540 days): passive activity/sleep data detected hypomanic symptom periods about as well as daily self-report (AUC 0.91 vs 0.93), with **sleep features carrying most of the signal**; analysis rests on only 43 people who had a symptomatic interval.
  - A 2026 systematic review of machine learning in bipolar disorder (40 studies) found relapse-prediction AUCs ranging from **0.45 to 0.98** — performance is cohort- and device-specific and rarely externally validated.
  - Clinical wisdom that predates wearables still holds: **sudden sleep reduction without tiredness is a classic early warning sign of (hypo)mania**; personalised "relapse signature" plans used in psychiatry already include sleep.
- **Interventions using the signal:** a Korean AI-guided circadian-rhythm stabilisation app has early RCT evidence for reducing mood-episode recurrence (reported in a 2026 review; needs replication). No consumer wearable offers validated mood-episode prediction.
- **Self-report vs passive data:** in WARN-D (781 students, §4) passive sleep matched self-report well, stress did not. Mood itself still needs **self-report** — which is why mood logging + passive data is the practical combination.

### What the agent can reasonably do
1. Track the user's **own** sleep timing, sleep duration, sleep regularity, steps and overnight HRV/RHR against their baseline.
2. If several shift together for ≥1–2 weeks (e.g., bedtime drifting later by >1 h, steps down >30%, sleep much longer or much shorter), **ask how they are feeling** and mention it non-diagnostically. If they report low mood, suggest a doctor/therapist; offer evidence-based levers (§1, §3).
3. For a user who says they have bipolar disorder: sharp **sleep reduction or phase advance** is worth flagging to them and (with their consent) their care team — never as a diagnosis.
4. Encourage a simple daily mood rating (1–5 or the PHQ-2) if they want to learn patterns — with the §6 caveat that tracking can backfire for some.

**Evidence label:** Wearable features associate with depression at group level — **Moderate**. Accurate individual depression detection — **Weak** (inflated by study design). Bipolar episode prediction from sleep/circadian data — **Weak–Moderate, promising** (good internal validation; little external). Consumer product ready for mood prediction — **No**.

### Sources
- Koch et al. 2019, HRV in major depression meta-analysis (Psychol Med): https://doi.org/10.1017/S0033291719001351
- Mason et al. 2024, body temperature and depression, TemPredict (Sci Rep): https://pmc.ncbi.nlm.nih.gov/articles/PMC10844227/
- Ross-Adelman et al. 2026, RADAR-MDD sleep/steps/screens and cognition (Neurosci Appl): https://pmc.ncbi.nlm.nih.gov/articles/PMC12936773/
- Liu et al. 2026, wearable AI for depression detection meta-analysis (JMIR Ment Health): https://pmc.ncbi.nlm.nih.gov/articles/PMC12974932/
- Abd-Alrazaq et al. 2023, wearable AI for depression (npj Digit Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC10163239/
- Lim et al. 2024, predicting mood episodes from sleep/circadian features (npj Digit Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11574068/
- Halabi et al. 2026, passive monitoring of hypomania (JMIR mHealth uHealth): https://pmc.ncbi.nlm.nih.gov/articles/PMC13781474/
- Tay et al. 2026, ML in bipolar disorder outcomes review (Brain Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC13114975/
- Park & Lee 2026, circadian rhythm and digital chronotherapy in bipolar disorder (Psychiatry Investig): https://pmc.ncbi.nlm.nih.gov/articles/PMC13882313/

---
## 6. Digital wellbeing: does self-tracking help or harm?

### Benefits (why trackers are worth having)
- **Activity:** Ferguson et al. 2022 (Lancet Digital Health; umbrella of 39 reviews, ~164,000 people): activity trackers increased activity by roughly **1,800 steps/day (~40 min more walking/day)** and reduced weight ~1 kg; benefits sustained. Effects on quality of life and other psychosocial outcomes were small and often not significant. **Strong** for activity.
- **Awareness and behaviour change** (alcohol, late meals, sleep timing) — users frequently report it (README §6); trial evidence is thinner. **Moderate.**

### Harms and how big they are
- **Nocebo of a bad score — experimental evidence.**
  - **Draganich & Erdal 2014** (J Exp Psychol: Learning, Memory & Cognition; 164 students): people *randomly told* their sleep was poor ("16% REM") scored worse on attention/verbal-fluency tests than those told it was good ("29% REM") — and their *own* rating of how they slept did not predict performance. ("Placebo sleep".)
  - **Gavriloff et al. 2018** (J Sleep Res; 63 people with insomnia; sham actigraphy feedback): those given **negative feedback** reported less alert thinking (d = 0.79) and more sleepiness/fatigue (d = 0.55) by evening; positive feedback improved mood and alertness through the morning. Objective vigilance did not differ — the effect is on how people feel and appraise their day.
  - **Stress mindset (Crum et al. 2013, JPSP):** believing stress is enhancing vs debilitating changes cortisol reactivity and behaviour. Framing a high stress reading as "your body is mobilising" is more helpful than "you are stressed".
  - **Label: Moderate** (small but replicated experiments; consistent with the broader placebo/nocebo literature).
- **Orthosomnia** (Baron et al. 2017, J Clin Sleep Med, case series): perfectionistic pursuit of ideal tracker sleep that worsens insomnia, with patients trusting tracker data over lab sleep studies. **Prevalence:** Jahrami et al. 2024 (Brain Sciences; 523 adults, 36% used sleep trackers): **3% (conservative) to 14% (lenient)** of the whole sample met algorithm criteria. Cross-sectional, one country. **Weak–Moderate.**
- **Health anxiety and healthcare use:** Rosman et al. 2024 (J Am Heart Assoc; 172 people with atrial fibrillation): wearable users showed more symptom preoccupation and treatment worry, **~20% felt anxious and always contacted their doctor after irregular-rhythm alerts**, and used more AF-specific tests and procedures. Observational. **Weak–Moderate.**
- **Disordered eating and exercise compulsion:** Moody et al. 2025 (Eur Eat Disord Rev; 27 studies): fitness/diet tracker use is consistently *associated* with disordered eating, dietary restraint and excessive exercise in cross-sectional studies, but **experiments did not show trackers cause it**. Calorie counting and "closing rings" streaks are the riskiest features for vulnerable people. **Weak (causal).**
- **Measurement reactivity of mood logging:** frequent self-report surveys appear to change behaviour/mood little in most studies (e.g., a 6-month twice-daily EMA trial found no systematic reactivity, Hatwan et al. 2026). For people prone to rumination, daily mood rating may still feel burdensome. **Weak.**

### Healthy ways to use trackers (agent defaults)
1. **Feel first, then look.** Ask "how do you feel?" before showing scores; if feeling and score disagree, trust the feeling for the day's decisions (sleep stages and stress scores are the least accurate metrics — README §1).
2. **Trends over single days.** Use 7-day and 30-day averages vs personal baseline; don't react to one bad night.
3. **Explain uncertainty.** Say multi-stage sleep agreement with lab sleep studies is only ~50–65% (README §1–2.4), so a "bad" night on the app may not have been bad.
4. **Neutral, actionable language.** "Your HRV is below your usual range — a lighter day may feel better" beats "Recovery: 23% — poor".
5. **Offer score-free modes.** Suggest hiding sleep score/stress widgets or checking weekly if the user reports worry, checking compulsively, or sleep anxiety. For insomnia, CBT-I sometimes recommends stopping sleep tracking temporarily.
6. **Watch for red flags** of unhealthy use: distress when unable to wear the device, exercising when injured/ill to protect streaks, rigid calorie restriction, skipping social life to protect scores. Gently name the pattern; suggest professional support if it looks like an eating disorder or health anxiety.
7. **Don't gamify rest days or illness.** Avoid streak pressure; celebrate consistency over perfection.

### Sources
- Ferguson et al. 2022, activity trackers umbrella review (Lancet Digit Health): https://doi.org/10.1016/S2589-7500(22)00111-X
- Draganich & Erdal 2014, placebo sleep and cognition (J Exp Psychol LMC): https://doi.org/10.1037/a0035546
- Gavriloff et al. 2018, sham sleep feedback in insomnia (J Sleep Res): https://doi.org/10.1111/jsr.12726
- Crum et al. 2013, stress mindset (J Pers Soc Psychol): https://doi.org/10.1037/a0031201
- Baron et al. 2017, orthosomnia (J Clin Sleep Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/
- Jahrami et al. 2024, orthosomnia prevalence (Brain Sci): https://pmc.ncbi.nlm.nih.gov/articles/PMC11592250/
- Rosman et al. 2024, wearables and wellbeing in AF (J Am Heart Assoc): https://pmc.ncbi.nlm.nih.gov/articles/PMC11964026/
- Moody et al. 2025, trackers and disordered eating review (Eur Eat Disord Rev): https://pmc.ncbi.nlm.nih.gov/articles/PMC12547374/
- Hatwan et al. 2026, EMA assessment reactivity (Psychol Addict Behav): https://pmc.ncbi.nlm.nih.gov/articles/PMC13712167/

---
## 7. Alcohol, cannabis and caffeine — mental-health and brain effects (brief)

*Effects on wearable readings (HRV, RHR, sleep), doses and timing are in `medicines-supplements.md` §1–2.6 and `health-aging-metrics.md` §11. This section covers mood, anxiety, psychosis and brain only.*

| Substance | Key mental-health/brain findings | Label |
|---|---|---|
| **Alcohol** | **Depression:** alcohol use disorder roughly **doubles** the risk of major depression and vice versa (Boden & Fergusson 2011, Addiction; review of cohorts, pooled OR ~2). **Brain:** UK Biobank (Daviet et al. 2022, Nat Commun; 36,678 adults) — lower grey/white-matter volume already at **1–2 units/day**, worse with more (observational). **Dementia:** >21 UK units/week is one of the Lancet Commission's 14 risk factors (1% PAF); claimed protection from light drinking is **Contested** (sick-quitter and selection bias). **Anxiety:** next-day rebound anxiety ("hangxiety") and fragmented sleep worsen mood; alcohol is involved in a large share of suicides (acute intoxication raises risk). | Strong (heavy use); Moderate (light-use brain effects) |
| **Cannabis** | **Psychosis:** EU-GEI (Di Forti et al. 2019, Lancet Psychiatry; 901 first-episode patients vs 1,237 controls): daily use **OR 3.2**, daily **high-potency** use **OR 4.8**; ~12% of first-episode psychosis across sites (30% London, 50% Amsterdam) attributable to high-potency cannabis. **Adolescent use → young-adult depression OR 1.37, suicidal ideation 1.50, suicide attempt 3.46** (Gobbi et al. 2019, JAMA Psychiatry; 11 cohorts, ~23,000 people; anxiety not significant). **As treatment:** cannabinoids have **very-low-quality evidence** for depression, anxiety, PTSD (Black et al. 2019, Lancet Psychiatry; 83 studies). Withdrawal disrupts sleep and mood for 1–2 weeks. | Strong (psychosis association, dose-response); Moderate (depression); Weak (as treatment) |
| **Caffeine** | **Depression:** higher coffee intake associated with **~24% lower depression risk** (Grosso et al. 2016; 12 studies, 346,913 people; J-shaped, peak ~400 mL/day) — observational. **Anxiety/panic:** doses **>400 mg induce panic attacks in ~50% of people with panic disorder**; a 2025 RCT found **150 mg** did not raise subjective anxiety in panic disorder but raised arousal (skin conductance) and avoidance in everyone (Hoppe et al. 2025, J Psychopharmacol). **Sleep → mood:** late caffeine cuts sleep (~45 min, see medicines file), which indirectly worsens mood. **Wearables:** caffeine raises "stress" scores (§4) — log it before interpreting. | Moderate (depression association); Strong (high-dose anxiety in panic disorder) |

**Agent rules for this section:** don't moralise; give facts and links to the specific numbers. For anyone with psychosis history, bipolar disorder, or a family history of psychosis, cannabis (especially high-THC) is a notable risk worth saying plainly. Alcohol used to cope with stress or sleep is worth gently flagging (it worsens both). For panic/anxiety, suggest checking caffeine dose and timing.

### Sources
- Boden & Fergusson 2011, alcohol and depression (Addiction): https://doi.org/10.1111/j.1360-0443.2010.03351.x
- Daviet et al. 2022, alcohol and brain volume, UK Biobank (Nat Commun): https://pmc.ncbi.nlm.nih.gov/articles/PMC8897479/
- Di Forti et al. 2019, EU-GEI cannabis and psychosis (Lancet Psychiatry): https://pmc.ncbi.nlm.nih.gov/articles/PMC7646282/
- Gobbi et al. 2019, adolescent cannabis and depression/suicidality (JAMA Psychiatry): https://pmc.ncbi.nlm.nih.gov/articles/PMC6450286/
- Black et al. 2019, cannabinoids for mental disorders (Lancet Psychiatry): https://doi.org/10.1016/S2215-0366(19)30401-8
- Grosso et al. 2016, coffee/caffeine and depression (Mol Nutr Food Res): https://doi.org/10.1002/mnfr.201500620
- Hoppe et al. 2025, 150 mg caffeine in panic disorder RCT (J Psychopharmacol): https://pmc.ncbi.nlm.nih.gov/articles/PMC12287556/

---
## 8. Gaps: what current companies are missing

### 8a. Mind & brain feature comparison (verified where possible, Dec 2026)
Legend: **Yes** / **Partial** / **No** / **None found** (searched official docs and 2025–26 reviews, nothing found) / **Unknown** (not checked/unclear). Features change often — recheck before relying on a cell.

| Feature | WHOOP | Garmin | Apple | Oura | Samsung | Google (Fitbit / Pixel Watch) | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| Mood logging | Partial (Journal; AI "My Memory" has a Mood category, May 2026) | Partial (custom Lifestyle Logging behaviours only; no built-in mood log found) | **Yes** (State of Mind, watchOS 11+/iOS 18+) | Partial (tags such as calm, anxiety, overwhelmed on stress periods) | **Yes** (mood check-ins with emotions + Mindful Note journal, One UI 9.5 beta, Nov 2026) | **Yes** (Log mood; reflect after Body Response alerts) | None found | None found (emotion-sensing band only a reported concept, Dec 2025) |
| Validated mental-health questionnaires (PHQ-9/GAD-7) | None found | None found | **Yes** (Health app; info only, not diagnosis) | None found | None found | None found | None found | None found |
| Crisis / help resources surfaced in-app | Unknown | Unknown | Partial ("local mental health resources" after assessments) | Unknown | Unknown | Unknown | Unknown | Unknown |
| Daytime "stress" score | Yes (0–3) | Yes (0–100) | No | Yes (Daytime + Cumulative Stress) | Yes | Yes (Resilience; Body Response) | Partial (overnight ANS charge only) | Yes |
| Stress score independently validated vs self-report or cortisol | None found | **Tested — weak** (WARN-D, 781 students: near-zero agreement with self-report) | n/a | None found | None found | None found (Body Response trained on lab stress test; no accuracy published) | n/a | None found |
| Electrodermal (sweat) sensor for arousal | No | No | No | No | No | **Yes** (cEDA: Sense 2, Pixel Watch 2+) | No | Unknown |
| Breathing / HRV biofeedback sessions | Yes | Yes | Yes (Mindfulness) | Yes | Yes | Yes (Relax) | Yes (Serene) | Unknown |
| Cognitive testing or brain-health tracking | None found | None found | None found | None found | Partial (Brain Health announced CES 2026, beta later in select markets; UCSF Neuroscape study 2026; not released) | None found | None found | None found |
| Sleep apnea screening (regulator-cleared) | No (SpO2 only) | Partial (Breathing Variations, wellness only) | **Yes** (FDA, Sept 2024; ~66% sensitivity) | Partial (breathing regularity, wellness) | **Yes** (FDA De Novo, Feb 2024; Galaxy Ring added) | Unknown | Unknown | Unknown |
| Hearing health (noise exposure / hearing test) | No | No | **Yes** (Noise app; AirPods Pro hearing test & hearing-aid mode) | No | Unknown | Unknown | No | Unknown |
| Alert when sleep timing / activity drift together (possible mood-episode signal) | None found | None found | None found | None found | None found | None found | None found | None found |
| Exercise "dose" framed for mood (e.g., 12-week mood programme) | None found | None found | None found | None found | None found | None found | None found | None found |

**Table sources:** WHOOP 2026 features: https://www.whoop.com/us/en/thelocker/2026-whats-new/ · WHOOP Stress Monitor: https://www.whoop.com/thelocker/whoop-launches-new-stress-monitor-feature-first-wearable-to-measure-daily-stress-levels-and-implement-stress-reduction-interventions-in-real-time/ · Garmin Lifestyle Logging (TechRadar): https://www.techradar.com/health-fitness/lifestyle-logging-is-garmin-connects-latest-useful-tool-rolling-out-to-all-users-heres-how-to-set-it-up-and-use-it · Garmin Breathing Variations (manual): https://www8.garmin.com/manuals/webhelp/GUID-C001C335-A8EC-4A41-AB0E-BAC434259F92/EN-US/GUID-636632DF-E3E8-4C15-936A-CFB7EA2B5C39.html · Apple Mental Health Assessments: https://support.apple.com/en-us/105070 · Apple State of Mind: https://support.apple.com/guide/iphone/log-your-state-of-mind-iph3a4d2a0b3/ios · Apple sleep apnea notifications: https://support.apple.com/en-us/120031 · Apple Hearing Health: https://www.apple.com/airpods-pro/hearing-health/ · Oura stress tags (Dec 2026): https://ouraring.com/blog/how-oura-members-manage-stress-tags/ · Oura Cumulative Stress (TechCrunch, Oct 2025): https://techcrunch.com/2025/10/20/oura-launches-redesigned-app-and-cumulative-stress-feature/ · Oura Health Radar: https://support.ouraring.com/en-us/articles/52627030482707-Health-Radar · Samsung Mindful Note (SamMobile, Nov 2026): https://www.sammobile.com/news/samsung-health-mindful-note-feature-one-ui-9-5-how-it-works/ · Samsung Brain Health (Android Authority, CES 2026): https://www.androidauthority.com/samsung-wearables-dementia-warning-3629267 · Samsung–Neuroscape study (July 2026): https://samsungmobilepress.com/articles/neuroscape-samsung-cognitive-study-partnership · Samsung sleep apnea FDA: https://news.samsung.com/us/samsung-sleep-apnea-feature-galaxy-watch-first-its-kind-authorized-us-fda · Google mood logging / Resilience / Body Response: https://support.google.com/fitbit/answer/14237928 · Amazfit emotion concept (Gadgets & Wearables, Dec 2025): https://gadgetsandwearables.com/2025/12/31/amazfit-emotion-tracking/ · Garmin stress validity (WARN-D): https://doi.org/10.1037/abn0001013

### 8b. Ranked gap list

**Critical**
1. **"Stress" scores are sold as emotional stress but measure arousal, with almost no independent validation.** The only large independent test (781 students, Garmin) found near-zero agreement with self-reported stress; no consumer score has been validated against cortisol; excitement, caffeine and digestion look the same as anxiety (§4). *Why it matters:* mislabelled stress can create worry (nocebo) or false reassurance. *Idea:* call it "body arousal/load", always ask for context ("coffee? exercise? excited?"), and publish validation.
2. **No safety pathway for mental-health risk.** Apart from Apple's questionnaires pointing to local resources, no brand was found to surface crisis resources when users log very low mood or answer risk questions. *Why:* mood logging is spreading (Samsung, Google, WHOOP, Apple) and some users will log crisis-level mood. *Idea:* a simple, non-alarming escalation (988 in the US; local lines elsewhere) when logs or questionnaires indicate risk (§0 rule 2).
3. **Scores designed in a way that invites nocebo and orthosomnia.** Experiments show telling people they slept badly worsens their alertness and mood regardless of how they actually slept (Draganich & Erdal 2014; Gavriloff 2018); 3–14% of a general sample met orthosomnia criteria (§6). *Idea:* "feel-first" morning check-in before scores, uncertainty labels on sleep stages, optional score-free mode, neutral wording.

**Important**
4. **Mood and physiology are logged side by side but not linked over time.** Research shows sleep-timing delays precede depressive episodes and phase advances precede mania (Lim 2024, AUC 0.80–0.98 in patients) and that sleep features carry most of the signal (§5). No brand flags a sustained, multi-signal behaviour drift (later bedtimes + fewer steps + more irregular sleep for ≥1–2 weeks) with a gentle "how are you doing?" *Idea:* personal drift detection + check-in, never a diagnosis; opt-in "relapse signature" for people with known mood disorders.
5. **No exercise-as-treatment framing for mood.** Exercise is about as effective as therapy for mild–moderate depression (Cochrane 2026) and adds to medication (§1), yet trackers frame exercise only for fitness. *Idea:* a 10–12-week mood programme (3×/week walking/jogging, strength or yoga), group/social options, and mood tracked as the outcome.
6. **Brain-health risk factors aren't brought together.** The Lancet Commission's 14 factors (≈45%) include several a tracker ecosystem already touches — activity, BP, hearing, vision, sleep apnea, social isolation, depression, alcohol (§2). Only Samsung has announced a brain-health product (not released); none shows a "brain-health risk" dashboard. *Idea:* a checklist view: BP ≤130 systolic, LDL checked, hearing test done, eye test done, activity/steps, sleep apnea screen, social contact, alcohol.
7. **Hearing — the biggest single modifiable dementia factor (7%) — is ignored by most brands.** Only Apple tracks noise exposure and offers a hearing test. *Idea:* noise-exposure alerts and reminders to test hearing from midlife.
8. **Sleep apnea screening is missing on Garmin, WHOOP and Oura** (wellness breathing metrics only); OSA is common, under-diagnosed and linked to dementia (HR ~1.4) and depression (§3). Even cleared features miss about a third of cases; "no alert" is not reassurance.
9. **Validated mental-health questionnaires** (PHQ-9, GAD-7, PSS) exist only on Apple. A periodic, optional check-in would give mood data that's actually interpretable.

**Nice-to-have**
10. **Cognitive tracking** (processing speed / reaction time over years). ACTIVE suggests speed training with boosters may lower dementia diagnosis (HR 0.75, 20 years); Samsung is researching it. Low priority until validated.
11. **Social connection** (late-life isolation = 5% of dementia; loneliness linked to depression): optional logging of social time/activity, group workouts.
12. **Daylight exposure** (Apple tracks it; others mostly don't) — morning light supports circadian stability, relevant to mood and sleep timing.
13. **Substance context for mental health:** caffeine timing and dose linked to anxiety/stress readings; alcohol linked to next-day mood (beyond HRV/sleep effects already shown by WHOOP/Garmin).
14. **Disordered-eating safeguards** (opt-out of calorie/weight targets, streak-free modes, screening prompt when restriction or compulsive exercise patterns appear) — associations exist, causality unproven (§6).

---

*Reference material compiled Dec 2026; not medical advice. For anyone in distress: in the US call or text 988; elsewhere see findahelpline.com or local emergency services.*
