# Nutrition and food habits: evidence for a wearable user

*Compiled December 2026. Reference material for one person's own understanding, not medical or dietetic advice.* The user wears a **Garmin** but wants guidance that works with any device.

> **Scope:** food and eating habits only. Topics already covered elsewhere appear here only as cross-references, not repeats:
> - `health-aging-metrics.md` §11: PREDIMED, JPHC Japanese diet score, Okinawa caveats, KoGES hansik, the UPF umbrella headline, protein for older adults, TRE (Liu 2022), alcohol and mortality.
> - `what-helps-interventions.md` §4: Morton protein meta-regression, ISSN protein, CALERIE, DASH-sodium, salt substitutes, fibre (Reynolds 2019), Hall 2019 UPF trial, alcohol and HRV, coffee and tea, intermittent fasting (BMJ 2025 NMA), hydration basics, late meals.
> - `medicines-supplements.md`: GLP-1 drugs (HR rise, lean-mass loss), creatine, nitrate, vitamin D, B12 and other supplements.
> - `skin-korea-japan.md` §6: diet and skin.

---

## 0. Rules for the agent (read first)

1. **Diet evidence is mostly observational.** Most food-group numbers come from cohort studies that use food-frequency questionnaires. People who eat "healthy" foods also tend to exercise more, smoke less and earn more (healthy-user bias), and recall errors are large. Treat a relative risk (RR) of 0.90–1.10 per serving as a hint, not a fact. Give more weight to RCTs on intermediate outcomes such as LDL, BP, weight and HbA1c, and to the few RCTs with hard outcomes (PREDIMED, salt substitution, WHI).
2. **Look at the whole pattern, not one food.** Substitution matters: "less red meat" helps only if the replacement is better (legumes, fish, nuts), not refined carbs. Phrase advice as swaps.
3. **Never use tracker calorie numbers as exact.** Wrist energy-expenditure errors of 20–40% or more are common (§5.1). Don't tell the user to "eat back" exactly what the watch says.
4. **Be weight-neutral and non-judgemental.** Don't moralise about food ("good/bad", "clean/junk"). Don't suggest extreme restriction, very-low-calorie diets, long fasts or cutting whole food groups without a medical reason. If logging shows very low intake, a fixation on rules, compensatory exercise, or a falling resting HR together with lost periods or stalled performance, mention gently that this may be **low energy availability** (§6.6) and suggest a sports dietitian or doctor. Don't diagnose eating disorders.
5. **Personalise only for things that are actually personal:** training load, body size, age, sex, menstrual cycle, medicines (GLP-1, metformin, SGLT2, insulin), kidney disease, pregnancy, food allergies, culture and budget. Glucose "personalisation" for healthy people is still weakly supported (§3).
6. **Respect the user's food culture.** Japanese and Korean patterns are strong models (§4), apart from salt. Don't push a Western "Mediterranean" template on someone who eats rice, kimchi and fish.
7. **Label every claim** with Strong / Moderate / Weak / Contested (key below). Say clearly when a claim comes only from marketing or social media.
8. **Refer to a clinician** for diabetes or prediabetes on medication, chronic kidney disease (protein, potassium), pregnancy, eating-disorder history, unexplained weight loss, or glucose readings far outside range.

**Evidence key**
- **Strong:** consistent RCTs on hard outcomes or validated intermediates, or large dose-response meta-analyses with consistent mechanistic and trial support.
- **Moderate:** consistent cohorts plus some trials, or RCTs on intermediate outcomes only.
- **Weak:** small, short or single trials, cross-sectional data, or inconsistent cohorts.
- **Contested:** credible experts disagree, or the evidence points in different directions.

---

## Food group evidence table (quick reference)

"Per serving" uses the serving size of the cited dose-response meta-analysis. RR < 1 means lower risk. Nearly all rows are cohort data, so these are **associations**.

| Food | Effect per serving (dose) | Outcome | Evidence |
|---|---|---|---|
| Whole grains | RR 0.92 per 30 g/day; RR 0.83 per 90 g/day (≈3 servings); benefit up to ~210–225 g/day | All-cause death; also CHD 0.81, CVD 0.78, cancer death 0.85 per 90 g | **Strong–Moderate** |
| Refined grains | No clear link overall; ≥350 g/day (~7 servings) HR 1.27 for death in PURE (21 countries) | All-cause death, major CVD | **Moderate** (harm only at high intake) |
| Vegetables | RR 0.96 per 100 g/day; non-linear, plateau near 300–400 g/day | All-cause death | **Moderate** |
| Fruit | RR 0.94 per 100 g/day; plateau near 200–300 g/day | All-cause death | **Moderate** |
| Fruit + vegetables combined | RR 0.90 per 200 g/day; lower risk up to **~800 g/day** (~10 portions) | All-cause death; CVD 0.92; stroke 0.84 | **Moderate–Strong** |
| Nuts | RR 0.76–0.78 per 28 g/day (a small handful); most benefit by ~15–20 g/day | All-cause death; CHD 0.71 | **Moderate** (plus PREDIMED nut arm) |
| Legumes (beans, lentils, soy) | HR 0.94 per 50 g/day | All-cause death; stroke (high vs low) 0.91 | **Moderate** (low–moderate certainty) |
| Fermented soy (natto, miso) | Highest vs lowest fifth HR 0.89–0.90 (Japan); total soy no link | All-cause death | **Weak–Moderate** (one large cohort) |
| Fish | RR 0.93 per 100 g/day | All-cause death | **Moderate** |
| Unprocessed red meat | RR 1.10 per 100 g/day (death); HR 1.10 per 100 g/day (type 2 diabetes); Burden-of-Proof rating only **weak** | Death, T2D, IHD, colorectal cancer | **Contested–Moderate** |
| Processed meat | RR 1.23 per 50 g/day (death); HR 1.15 per 50 g/day (T2D); colorectal cancer ~+18% per 50 g/day (IARC Group 1) | Death, T2D, colorectal cancer | **Strong–Moderate** |
| Poultry | HR 1.08 per 100 g/day for T2D (weaker, less consistent) | T2D | **Weak** |
| Dairy (total) | No clear link with death; yogurt and cheese slightly protective for IHD in EPIC | Death, IHD, T2D | **Moderate** (neutral) |
| Yogurt | IHD HR 0.93 per 100 g/day (weakened in sensitivity analysis); US FDA "qualified" (limited-evidence) claim for T2D at ≥2 cups/week | IHD, T2D | **Weak–Moderate** |
| Eggs | ~1 egg/day: no link with CVD (pooled RR 0.98) in most populations; higher risk in some US cohorts and in people with diabetes | CVD | **Moderate** (neutral at ≤1/day); **Contested** above that |
| Sugar-sweetened beverages | HR 1.08 per 355 mL (12 oz) can per day | All-cause and CVD death; T2D | **Strong** (high-quality cohort evidence plus RCTs on weight) |
| Artificially sweetened beverages | J-shaped: little change at 1/day, HR 1.08 at 2/day | Death | **Weak / Contested** (reverse causation likely) |
| Olive oil | >7 g/day (½ tbsp) vs rarely: HR 0.81; no difference vs other plant oils | All-cause and CVD death | **Moderate** (plus PREDIMED olive-oil arm) |
| Ultra-processed food (UPF) | +10% UPF share → higher risk across many outcomes; CVD death RR 1.50 (high vs low) | Death, CVD, T2D, mental health | **Moderate** (cohorts + 2 feeding RCTs on intake/weight) |
| Fermented foods (mixed) | 6 servings/day for 10 weeks raised gut microbiome diversity and lowered 19 inflammatory markers (n=36 RCT) | Microbiome, inflammation | **Weak** (small trial, no hard outcomes) |
| Trans fats (industrial) | Any intake raises LDL; ≥3% IHD risk increase even at low doses | IHD | **Strong** (banned or limited in many countries) |

**How big is the whole package?** Schwingshackl's model estimated that eating the "optimal" amount of all protective groups was linked with **~56% lower** all-cause mortality, and high intake of the risk-raising groups with **~2× higher** risk. These figures add up confounded associations, so treat them as an upper limit. The direction is consistent across later umbrella reviews.

---

## 1. Food groups and health outcomes

### 1.1 The big pooled analyses
- **Schwingshackl et al. 2017 (AJCN), 12 food groups, all-cause mortality.** Per daily serving: whole grains RR 0.92, vegetables 0.96, fruit 0.94, nuts 0.76, fish 0.93; red meat 1.10, processed meat 1.23. Vegetables, fruit, nuts and dairy had **non-linear** curves: most of the benefit comes from going from very low to moderate intake. Refined grains, eggs, dairy and legumes had no clear linear link in that analysis. **Moderate** (cohort evidence).
- **Umbrella review 2025 (Adv Nutr; 41 meta-analyses, >1 million people).** Same direction: nuts, whole grains, fruit, vegetables and fish are linked with lower mortality; legumes and white meat are protective in high vs low comparisons; red/processed meat and SSBs are harmful; dairy and refined grains are neutral; added sugar and eggs tend toward harm. Of the 41 meta-analyses, only 18 were rated high quality by AMSTAR-2, and **10 were critically low**. **Moderate.**
- **GBD 2017 diet (Lancet 2019, 195 countries).** About **11 million deaths** in 2017 were attributed to diet. The top three risks were **too much sodium** (~3 million deaths), **too few whole grains** (~3 million) and **too little fruit** (~2 million). This is a modelling exercise: estimates depend on assumed effect sizes and patchy intake data, and critics say it overstates certainty. Still, it shows what to prioritise: **adding** good foods matters at least as much as cutting bad ones. **Moderate** (models).

### 1.2 Whole vs refined grains
- **Aune et al. 2016 (BMJ, 45 studies):** each +90 g/day of whole grains (about 3 servings, e.g. 2 slices of wholegrain bread plus a bowl of oats) was linked with CHD RR 0.81, CVD 0.78, cancer death 0.85 and all-cause death 0.83. Benefit continued up to ~210–225 g/day. **Strong–Moderate**; supported by RCTs showing lower LDL and better glycaemia with oats and barley (beta-glucan).
- **PURE (BMJ 2021, 137,130 people in 21 countries, 9.5 years):** **≥350 g/day of refined grains** was linked with higher death (HR 1.27) and major CVD (1.33) risk, plus higher BP. Whole grains and **white rice were not significantly linked** with outcomes. **Moderate.** Relevance to East Asia: white rice in normal amounts with vegetables, fish and soy (washoku/hansik) does not look harmful for CVD. Very high white-rice intake has been linked with diabetes risk in some Asian cohorts, especially in sedentary people. **Contested at very high intakes.**

### 1.3 Fruit and vegetables
- **Aune et al. 2017 (Int J Epidemiol, 95 studies):** fruit plus vegetables, per 200 g/day: all-cause death RR 0.90, CVD 0.92, stroke 0.84, cancer 0.97. Benefits continued up to **800 g/day** (600 g for cancer). Apples/pears, citrus, green leafy and cruciferous vegetables and salads showed the clearest links. **Moderate–Strong.**
- The WHO minimum is **400 g/day** (5 × 80 g). Most adults eat less.
- **Juice is not equivalent:** 100% juice adds sugar without fibre; most guidelines count at most one glass. **Moderate.**

### 1.4 Nuts and legumes
- **Nuts (Aune 2016, BMC Med):** per 28 g/day, all-cause death RR 0.78 and CHD 0.71. Most of the benefit comes by ~15–20 g/day. Nuts are energy-dense, yet trials show **no weight gain** when they replace other foods. The PREDIMED nut arm (30 g/day mixed nuts) gave causal support for CVD (`health-aging-metrics.md` §11). **Moderate–Strong.**
- **Legumes (Adv Nutr 2023, 32 cohorts, 1.14 million people):** +50 g/day (about ⅓ cup cooked) was linked with **6% lower all-cause death**; high vs low intake was linked with lower stroke risk. No clear link with CVD or cancer death. Certainty low to moderate. RCTs show legumes lower LDL by ~0.2 mmol/L. **Moderate.**
- **Soy (Japan, JPHC, BMJ 2020, 92,915 adults, 14.8 years):** total soy had no link with mortality, but **fermented soy (natto, miso)** was linked with ~10% lower all-cause death in both sexes, and natto with lower CVD death. **Weak–Moderate.** Miso is salty, so the salt trade-off applies (§4.1).

### 1.5 Fish
- RR 0.93 per 100 g/day for all-cause death (Schwingshackl). In EPIC (409,885 people), fish was **not** significantly linked with IHD, but replacing 100 kcal/day of red/processed meat with fatty fish was linked with ~20% lower IHD risk. **Moderate.**
- Guidelines: about **2 servings/week**, one oily (salmon, mackerel, sardines, saury). Pregnant people should choose low-mercury fish. Fish-oil supplements are covered in `medicines-supplements.md`; whole fish has better observational support than capsules.

### 1.6 Red and processed meat (the honest version)
- **Processed meat** (bacon, ham, sausages, salami, hot dogs): IARC classifies it as **Group 1 carcinogenic** for colorectal cancer, about +18% risk per 50 g/day. This describes how certain the evidence is, not how strong the effect is: lifetime absolute risk rises by roughly 1 percentage point at typical Western intakes. **Strong** for colorectal cancer.
- **InterConnect (Lancet Diabetes Endocrinol 2024, 1.97 million adults, 31 cohorts, 20 countries, ~107,000 cases):** type 2 diabetes HR **1.15 per 50 g/day processed meat**, **1.10 per 100 g/day unprocessed red meat** and **1.08 per 100 g/day poultry**, adjusted for BMI. **Moderate.**
- **Burden of Proof studies (IHME, Nat Med 2022 and 2025):** unprocessed red meat got a **weak (2-star)** rating for colorectal cancer, breast cancer, T2D and IHD, with **no link to stroke**. The risk-minimising intake ranged widely (0–200 g/day). Processed meat at small amounts (0.6–57 g/day) was linked with **≥11% higher T2D** and **≥7% higher colorectal cancer** risk, also rated 2-star. **Contested for unprocessed red meat; Moderate for processed meat.**
- **NutriRECS 2019 (Ann Intern Med)** controversially advised adults to keep eating their current amount of meat, arguing the certainty was low. This reflects GRADE's strict rules for cohort data and was not shown to be safe. Most guideline bodies (WCRF: ≤350–500 g cooked red meat/week, very little processed meat) did not change their advice. **Contested.**
- **Practical takeaway:** the strongest signal is for processed meat. For unprocessed red meat, the benefit depends on what replaces it (EPIC: swapping to fish, yogurt, cheese or eggs → ~20% lower IHD; Harvard cohorts: swapping to nuts and legumes is linked with lower risk).

### 1.7 Dairy and eggs
- **Dairy:** neutral for mortality in umbrella reviews. In EPIC, yogurt (HR 0.93 per 100 g/day) and cheese (0.92 per 30 g/day) were weakly protective for IHD, but the yogurt link disappeared in sensitivity analyses. Milk was neutral. In March 2024 the US FDA allowed a **qualified** health claim that eating ≥2 cups (3 servings) of yogurt per week "may" lower T2D risk, while calling the evidence **limited**. Full-fat vs low-fat dairy: cohorts show little difference for CVD (dairy fat seems less harmful than its saturated-fat content predicts, a "food matrix" effect). The new US guidelines now allow full-fat dairy (§9). **Moderate (neutral); Contested (full-fat vs low-fat).**
- **Eggs:** Drouin-Chartier et al. (BMJ 2020, 3 US cohorts, 215,618 people, 32 years): ≥1 egg/day was not linked with CVD (HR 0.93), and a meta-analysis of 1.72 million people found RR 0.98 per egg/day. Asian cohorts even show lower risk. Some US cohorts and people with diabetes show higher risk, and eggs often come with bacon and other processed meat. **Moderate** for ≤1/day being neutral. People with high LDL who respond strongly to dietary cholesterol may benefit from fewer.

### 1.8 Sugar-sweetened and artificially sweetened drinks
- **SSB (Adv Nutr 2021, 15 studies):** each 355 mL serving/day → all-cause death HR 1.08 and CVD death 1.08 (high-quality evidence by NutriGrade). Burden of Proof 2025 rated SSBs as ≥8% higher T2D risk (2-star). RCTs in children and adults show weight gain with SSBs vs non-caloric drinks. **Strong.**
- **Artificial sweeteners:** observational J-curve (HR 1.08 at 2/day), likely partly **reverse causation** (people with obesity or diabetes switch to diet drinks). WHO (2023) advises against non-sugar sweeteners for weight control, a "conditional" recommendation based on low-certainty evidence. Switching from SSB to diet drinks or water helps weight in RCTs. **Contested.** The 2025 US guidelines say **no** amount of added sugar or non-nutritive sweetener is recommended (§9). Erythritol has been linked to platelet effects in mechanistic and small studies (Witkowski, Nat Med 2023), but this is unconfirmed. **Weak.**

### 1.9 Olive oil and other fats
- **Olive oil (JACC 2022, NHS + HPFS, 92,383 people, 28 years):** >7 g/day vs never: all-cause death HR 0.81, CVD 0.81, cancer 0.83, neurodegenerative 0.71. Replacing 10 g/day of butter, margarine, mayonnaise or dairy fat with olive oil was linked with 8–34% lower risk. **No difference compared with other vegetable oils combined.** PREDIMED gives RCT support for extra-virgin olive oil within a Mediterranean diet. **Moderate.** Seed oils are discussed in §2.3.

### 1.10 Fermented foods
- **Wastyk et al. 2021 (Cell, Stanford, n=18 per arm, 17 weeks):** a diet high in fermented foods (yogurt, kefir, kimchi, sauerkraut, kombucha, building up to ~6 servings/day) steadily **increased gut-microbiome diversity** and **lowered inflammatory markers** (IL-6 and 18 others). A high-fibre diet did not raise diversity within that time. **Weak** (very small; no clinical outcomes) but often cited.
- Kimchi: most "anti-obesity" evidence is from cells, animals or small Korean trials. **Weak.** The salt content matters more for BP (§4.1).
- Probiotic yogurt vs ordinary yogurt for glucose control: no difference in a meta-analysis of 9 RCTs. **Weak/negative.**

### 1.11 Ultra-processed foods (beyond what is in the other files)
- **New since §11/§4.6:** **UPDATE trial (Dicken et al., Nat Med 2025; 55 UK adults, crossover, 8 weeks each):** both diets followed the UK Eatwell Guide (so the UPF diet was "healthy" UPF: wholegrain cereals, ready meals, yogurts). Weight change was −2.06% on minimally processed food vs −1.05% on UPF, about **1 percentage point more loss on minimally processed food**. The effect was modest. Some cardiometabolic markers (LDL) improved more on the UPF diet. **Moderate.**
- **Lancet Series (Nov 2025, Monteiro et al.):** three papers argue that UPF-based diets are displacing traditional diets worldwide and driving chronic disease, citing >100 studies. The series calls for marketing and labelling policy. Critics (including some nutrition scientists) say NOVA groups foods by industrial process, not nutrients; that cohort UPF effects shrink after adjusting for diet quality; and that some UPFs (wholegrain bread, plain yogurt, canned beans, tofu) are fine. **Contested in mechanism and definition; Moderate that high UPF diets drive overeating.**
- **Practical takeaway:** "more meals built from minimally processed ingredients" is a robust message. "Every UPF is toxic" is not.

### Section 1 sources
- Schwingshackl et al. 2017, food groups and all-cause mortality (AJCN): https://pubmed.ncbi.nlm.nih.gov/28446499/
- Umbrella review of food groups and all-cause mortality 2025 (Adv Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC11931306/
- GBD 2017 Diet Collaborators, Lancet 2019: https://pmc.ncbi.nlm.nih.gov/articles/PMC6899507/
- Aune et al. 2016, whole grains (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC4908315/
- Swaminathan et al. 2021, PURE cereal grains (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC7856570/
- Aune et al. 2017, fruit and vegetables (IJE): https://pmc.ncbi.nlm.nih.gov/articles/PMC5837313/
- Aune et al. 2016, nuts (BMC Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC5137221/
- Legume dose-response meta-analysis 2023 (Adv Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC10103007/
- Katagiri et al. 2020, soy and fermented soy, JPHC (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC7190045/
- Key et al. 2019, EPIC meat, fish, dairy, eggs and IHD (Circulation): https://pmc.ncbi.nlm.nih.gov/articles/PMC6629175/
- InterConnect 2024, meat and type 2 diabetes (Lancet Diabetes Endocrinol): https://pubmed.ncbi.nlm.nih.gov/39174161/
- Burden of Proof, unprocessed red meat (Nat Med 2022): https://pmc.ncbi.nlm.nih.gov/articles/PMC9556326/
- Burden of Proof, processed meat, SSBs and trans fats (Nat Med 2025): https://pubmed.ncbi.nlm.nih.gov/40588677/
- IARC Q&A on red and processed meat (WHO): https://www.iarc.who.int/wp-content/uploads/2018/07/Monographs-QA_Vol114.pdf
- Drouin-Chartier et al. 2020, eggs and CVD (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC7190072/
- SSB/ASB and mortality dose-response 2021 (Adv Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC8009739/
- Guasch-Ferré et al. 2022, olive oil and mortality (JACC): https://pmc.ncbi.nlm.nih.gov/articles/PMC8851878/
- Wastyk et al. 2021, fermented food vs fibre diet (Cell): https://pmc.ncbi.nlm.nih.gov/articles/PMC9020749/
- Probiotic yogurt and glycaemia meta-analysis 2019 (Nutrients): https://pmc.ncbi.nlm.nih.gov/articles/PMC6471569/
- FDA qualified health claim for yogurt and T2D (2024): https://www.fda.gov/food/hfp-constituent-updates/fda-announces-qualified-health-claim-yogurt-and-reduced-risk-type-2-diabetes
- Dicken et al. 2025, UPDATE trial (Nat Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC12532614/
- Monteiro et al. 2025, Lancet UPF Series paper 1: https://pubmed.ncbi.nlm.nih.gov/41270766/
- Lane et al. 2024, UPF umbrella review (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC10899807/

---
## 2. Macronutrients

### 2.1 Protein: amount, quality, plant vs animal
*Amount targets (0.8 g/kg RDA; ~1.0–1.2 g/kg after 50; ~1.6 g/kg plateau for muscle with lifting; ISSN 1.4–2.0 g/kg) are in `what-helps-interventions.md` §4.1. This section covers only **source and quality**.*

- **Plant vs animal protein and mortality (Naghshi et al., BMJ 2020; 31 cohorts, 715,128 people, 113,039 deaths):** total protein was linked with slightly lower all-cause death (0.94) and CVD death (0.88). **Plant protein** was linked with lower all-cause and CVD death, at **~5% lower all-cause death per extra 3% of energy from plant protein**. Animal protein as a whole was neutral. Plant-protein eaters differ in many ways (confounding). **Moderate.**
- **Quality scores:** protein quality is scored with **DIAAS** (FAO 2013) or the older PDCAAS. Animal proteins, soy and potato protein score high. Most single plant proteins are low in one essential amino acid (lysine in grains, methionine in legumes) and are less digestible. Combining sources over a day ("rice + beans", "rice + tofu") closes the gap. Rice-and-soy meals in East Asian diets already do this.
- **Does plant protein build muscle as well?** In **Monteyne et al. (J Nutr 2023)**, young adults lifting 5×/week for 10 weeks on ~2 g/kg/day protein from either a vegan (mycoprotein-rich) or omnivorous diet gained the **same** muscle (fibre size, MRI volume, strength). Hevia-Larraín et al. (Sports Med 2021, 1.6 g/kg) found the same for soy-based vegans vs omnivores. The caveat is that the protein total must be adequate. At low doses (~20 g) a single plant-protein meal stimulates less muscle protein synthesis than whey; larger portions make up for it. **Moderate** (small RCTs, young adults; less data for older adults, who need more leucine per meal).
- **Practical takeaway:** hitting the daily protein target matters more than the source for muscle. For long-term health, shifting some protein toward legumes, soy, fish and nuts has the better observational record. A 4 oz (113 g) sirloin has ~33 g protein and ~5 g saturated fat; 1 cup cooked lentils has ~18 g protein, ~15 g fibre and almost no saturated fat (Harvard Nutrition Source example).

### 2.2 Saturated fat: what replaces it is what matters
- **Cochrane review (Hooper et al. 2020; 15 RCTs, 56,675 people, ≥2 years):** reducing saturated fat lowered **combined cardiovascular events by 17%** (RR 0.83, moderate-quality evidence). The more serum cholesterol fell, the bigger the benefit. In primary prevention, **56 people** would need to cut saturated fat for ~4 years to prevent one event. There was **no clear effect on all-cause death (RR 0.96) or CVD death (0.95)**. Replacing with PUFA or with carbohydrate both looked useful; there was too little data on MUFA or protein. No harms were found. **Moderate.**
- **The replacement nutrient matters (cohorts):** replacing saturated fat with PUFA, MUFA from plants, or whole-grain carbohydrate is linked with lower CHD risk. Replacing it with refined starch or sugar is not. **Moderate.**
- **Food matrix:** saturated fat from dairy (especially cheese and yogurt) is less clearly harmful than from processed meat or butter. **Contested.**
- **Guidelines in 2026:** WHO, the 2025–2030 US guidelines, AHA, Japan and Korea all keep saturated fat **<10% of energy** (AHA <6% for people with high LDL; Japan's DRI target is ≤7% for adults). The new US pyramid shows butter, beef tallow and full-fat dairy alongside the unchanged 10% cap. Harvard and others flag this as a mixed message (§9). **Contested messaging; Strong underlying LDL evidence.**
- **LDL is the measurable link.** If a user changes fat intake, a lipid panel after ~6–8 weeks shows their personal response (`tests-biomarkers.md`). Some lean, very active people on ketogenic diets show very large LDL rises (≥200 mg/dL, the "lean mass hyper-responder" pattern, case series). **Weak** evidence on what it means for long-term risk; flag it for a clinician.

### 2.3 Seed oils (soybean, canola/rapeseed, sunflower, corn): what the evidence actually shows
The claims spread on social media and in some 2025 US policy statements are that seed oils are "inflammatory", "toxic" and behind chronic disease. The evidence:
- **Inflammation:** a systematic review of 15 RCTs in healthy people (Johnson & Fritsche 2012) found that adding linoleic acid (LA, the main omega-6 in seed oils) did **not** raise inflammatory markers (CRP, IL-6, TNF-α and others). A 2026 RCT (90 adults at CVD risk, cottonseed oil at 10–30% of energy for 4 weeks) found no rise in IL-6 or TNF-α, and lower CRP at the highest dose. **Moderate.**
- **Biomarker cohorts (Marklund et al., Circulation 2019; 30 cohorts, 13 countries, 68,659 people):** higher blood or tissue LA (an objective marker of intake) was linked with **lower** total CVD (HR 0.93), CVD death (0.78) and ischaemic stroke (0.88). Arachidonic acid was neutral. **Moderate–Strong** (objective exposure, avoids recall error).
- **RCTs on hard outcomes (Cochrane, Hooper 2018; 19 RCTs, 6,461 people):** raising omega-6 had little or no effect on all-cause death (RR 1.00) or CVD events (0.97). It may slightly lower heart attacks (0.88, low quality) and lowers total cholesterol (−0.33 mmol/L, high quality). **Moderate:** neutral to slightly beneficial, no harm signal.
- **Where the sceptics' evidence comes from:** recovered data from two 1960s–70s trials. The **Minnesota Coronary Experiment** (9,423 institutionalised people; corn oil and corn-oil margarine vs saturated fat) lowered cholesterol but did not lower death, and deaths were higher in people over 65. The **Sydney Diet Heart Study** (safflower oil with margarine) also found more deaths. Limits: very short exposure for many participants, high dropout in Minnesota, and **margarines of that era contained industrial trans fat**, which confounds the results. These trials deserve attention but don't outweigh later data. **Contested.**
- **Real issues worth knowing:**
  - Repeated deep-frying at high heat oxidises PUFA oils and creates aldehydes. Fried-food intake is linked with worse outcomes, but this reflects the fried food (often UPF) more than the oil itself.
  - Many seed oils are eaten as part of ultra-processed foods, so "seed oils are bad" partly reflects "UPFs are bad".
  - The omega-6:omega-3 ratio idea is weak. Raising omega-3 (fish) helps more than cutting omega-6.
- **Head-to-head with olive oil:** extra-virgin olive oil has the best RCT support (PREDIMED). In US cohorts, replacing butter or margarine with olive oil **or** other plant oils gave similar benefit (§1.9). Canola and soybean oil supply ALA (plant omega-3). **Moderate.**
- **Bottom line for the agent:** **Contested in public debate, but the weight of evidence is neutral-to-favourable** for liquid plant oils that replace butter, lard or tallow. Don't tell users to fear seed oils. A fair message is: "cook mostly with olive or canola oil; eat fewer deep-fried and ultra-processed foods."

### 2.4 Carbohydrates: low-carb vs low-fat, and quality
- **DIETFITS (Gardner et al., JAMA 2018; 609 adults with BMI 28–40, 12 months):** "healthy low-fat" vs "healthy low-carb" (both stressed whole foods and vegetables, with no calorie targets): **−5.3 kg vs −6.0 kg, no significant difference**. Neither a 3-gene "diet genotype" nor insulin secretion predicted who did better. Individual results ranged from about −30 kg to +10 kg in **both** groups. **Strong:** for weight, diet *quality* and adherence matter more than the carb:fat split.
- **Meta-analysis of 25 RCTs in obesity (Diabetes Obes Metab 2022):** low-carb diets gave ~2.6 kg more loss at 3–8 months, **no difference at 10–30 months**. Triglycerides fell and HDL rose more, with no long-term difference in LDL or BP. **Strong.**
- **LDL on carb restriction (8 RCTs, n=1,633):** no clinically meaningful average LDL difference vs low-fat. Very-low-carb (<50 g/day) diets improved TG and HDL more. **Individual LDL responses vary widely** (see §2.2). **Moderate.**
- **Long-term cohort signal:** mortality follows a U-shape, with both very low (<40% energy) and very high (>70%) carbohydrate intake linked with higher death. Low-carb diets that swap carbs for **animal** fat and protein are linked with higher mortality; those based on **plants** with lower mortality (Seidelmann, Lancet Public Health 2018, ARIC + meta-analysis). **Moderate (observational).**
- **For athletes,** carbohydrate amount should follow training load (§6), not general weight-loss trends.

### 2.5 Fibre: targets and how to get there
*Benefits per Reynolds 2019 are in `what-helps-interventions.md` §4.5 (lowest risk at 25–29 g/day; more is probably better).*

| Body | Target |
|---|---|
| WHO (2023 carbohydrate guideline) | ≥25 g/day naturally occurring fibre (adults) |
| US DGA | 14 g per 1,000 kcal (~28 g on 2,000 kcal) |
| Japan DRI 2025 | Goal ≥20–22 g/day for men, ≥18 g/day for women (aged 18–64); actual intake ~18 g |
| Korea KDRI 2020 | AI ~25–30 g/day (men 30, women 20–25, by age) |
| UK SACN | 30 g/day |

- Ways to add ~10 g/day: 1 cup cooked lentils (~15 g); ½ cup oats (~4 g); an apple or pear with skin (~4–5 g); 2 tbsp chia (~8 g). Raise intake gradually over 2–4 weeks, with fluids.
- Before a hard race or long run, a **low-fibre** meal reduces GI problems (§6.4). This is a short-term performance tactic, not a long-term diet.
- **Evidence:** fibre targets **Strong**; fibre supplements vs food fibre: food is better studied (**Moderate**); psyllium lowers LDL (FDA-approved claim; **Strong**).

### Section 2 sources
- Naghshi et al. 2020, protein sources and mortality (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC7374797/
- Monteyne et al. 2023, vegan vs omnivorous high-protein diets (J Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC10308267/
- Hevia-Larraín et al. 2021, plant-based diet and muscle (Sports Med): https://pubmed.ncbi.nlm.nih.gov/33599941/
- FAO 2013, Dietary protein quality evaluation (DIAAS): https://www.fao.org/ag/humannutrition/35978-02317b979a686a57aa4593304ffc17f06.pdf
- Hooper et al. 2020, reducing saturated fat (Cochrane): https://pmc.ncbi.nlm.nih.gov/articles/PMC8092457/
- Harvard Nutrition Source on DGA 2025–2030: https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030/
- Norwitz et al. 2024, lean-mass hyper-responder case (Metabolites): https://pmc.ncbi.nlm.nih.gov/articles/PMC10818743/
- Johnson & Fritsche 2012, linoleic acid and inflammation (J Acad Nutr Diet): https://pubmed.ncbi.nlm.nih.gov/22889633/
- Cottonseed oil dose-response RCT 2026 (J Am Nutr Assoc): https://pubmed.ncbi.nlm.nih.gov/43071847/
- Marklund et al. 2019, omega-6 biomarkers and CVD (Circulation): https://pmc.ncbi.nlm.nih.gov/articles/PMC6582360/
- Hooper et al. 2018, omega-6 fats for CVD (Cochrane): https://pmc.ncbi.nlm.nih.gov/articles/PMC6516799/
- Ramsden et al. 2016, Minnesota Coronary Experiment recovered data (BMJ): https://www.bmj.com/content/353/bmj.i1246
- Gardner et al. 2018, DIETFITS (JAMA): https://pmc.ncbi.nlm.nih.gov/articles/PMC5839290/
- Low-carb diets in obesity, meta-analysis of 25 RCTs (Diabetes Obes Metab 2022): https://pmc.ncbi.nlm.nih.gov/articles/PMC9546386/
- Carbohydrate restriction and LDL meta-analysis (Nutr Rev 2019): https://pubmed.ncbi.nlm.nih.gov/30544168/
- Seidelmann et al. 2018, carbohydrate intake and mortality (Lancet Public Health): https://pubmed.ncbi.nlm.nih.gov/30122560/
- WHO 2023, carbohydrate intake guideline: https://www.who.int/publications/i/item/9789240073593
- Japan Dietary Reference Intakes 2025 (MHLW): https://www.mhlw.go.jp/content/10904750/001316460.pdf

---
## 3. Glycaemic response: personalised nutrition, CGMs and meal "hacks"

*What a normal CGM trace looks like in healthy people (Framingham 2025: ~3 h/day above 140 mg/dL is normal), CGM accuracy and the ADA stance are in `tests-biomarkers.md` §6.3. Post-meal walking trials are in `what-helps-interventions.md` §1.6. This section covers personalisation and diet tactics.*

### 3.1 People respond differently to the same meal: PREDICT and Weizmann
- **Zeevi et al. 2015 (Cell, Weizmann; 800 Israeli adults, 46,898 meals):** glucose responses to identical meals varied widely between people. A machine-learning model using the microbiome and clinical data predicted responses better than carbohydrate counting. In a 26-person trial, algorithm-designed diets lowered post-meal glucose. **Moderate** (prediction); **Weak** (clinical benefit).
- **PREDICT 1 (Berry et al., Nat Med 2020; 1,002 UK twins and unrelated adults, plus a 100-person US validation):** between-person variation in responses to identical meals was **103% for triglycerides, 68% for glucose and 59% for insulin** (coefficient of variation). For glucose, **meal composition explained more (15.4%) than the gut microbiome (6.0%)**. Genes explained 9.5% of glucose responses; identical twins often responded differently. A model predicted glucose responses with r = 0.77. **Moderate.** The finding most often lost in marketing is that **what is on the plate still matters more than who eats it.**
- **Personalised diet RCTs:**
  - **ZOE METHOD (Bermingham et al., Nat Med 2024; 347 US adults, 18 weeks):** an app-based personalised programme (CGM, triglycerides, microbiome, food scores) vs standard USDA advice: **triglycerides fell slightly more** (−0.13 mmol/L), with no difference in LDL (a primary outcome). Weight, waist, HbA1c and diet quality improved slightly more, especially in highly adherent users. BP, glucose and insulin did not differ. ZOE funded and ran the trial. **Moderate**, with a modest effect.
  - **Weizmann prediabetes RCT (Ben-Yacov et al., Diabetes Care 2021; n=225, 6 months):** an algorithm-based "postprandial-targeting" diet vs Mediterranean diet. Time above 140 mg/dL fell **−1.3 vs −0.3 h/day** and HbA1c **−0.16% vs −0.08%**; both differences lasted to 12 months. The PPT diet was also lower in carbohydrate, which may explain much of the effect. **Moderate** (prediabetes only).
- **Takeaway for the agent:** personalised glycaemic advice gives **small** extra benefits over a good standard diet, mainly in people with prediabetes or poor metabolic health. For healthy, active people, no RCT shows better long-term outcomes. **Weak** for healthy users.

### 3.2 Limits of CGM-based food ranking in healthy people
- **Same meal, same person, different days (Hengist et al., AJCN 2025; Hall lab, NIH):** 30 inpatients without diabetes ate **identical meals ~1 week apart** (1,189 responses). The two responses to the same meal correlated only **r ≈ 0.45**, with **low reliability** (ICC 0.17–0.28). Variation between duplicate meals was **as large as between different meals**. So ranking foods from one test meal in a healthy person is mostly noise. **Moderate–Strong** for the limitation.
- **Two sensors worn together disagree (Howard et al., AJCN 2020):** with a Dexcom and a Libre worn at the same time by 16 adults (760 meals), meal rankings agreed only moderately (Kendall τ ≈ 0.43). Picking the "best" meals by one sensor gave **~50% less benefit** as measured by the other. **Moderate.**
- **What CGM feedback does in RCTs:** a 2024 meta-analysis (25 RCTs, 2,996 people, mostly with type 2 diabetes) found HbA1c −0.28% and time-in-range +7.4%. For adults **without** diabetes, a 2026 systematic review (12 studies) found CGM may support some diet changes (e.g., −15 g carbs/day in one trial) when combined with education, but standalone benefit is **not established**. Evidence on anxiety and harms is insufficient. **Weak** for healthy users.
- **Do glucose "spikes" in healthy people cause harm?** Higher post-load glucose on an **OGTT** (especially the 1-hour value) predicts diabetes and CVD in cohorts. But **no study shows that flattening normal meal-time CGM peaks in healthy people improves outcomes.** The influencer claim that every spike ages you or causes cravings is not supported. **Weak/Contested.**
- **Practical takeaway:** if the user tries an over-the-counter CGM (Dexcom Stelo, Abbott Lingo; FDA-cleared OTC 2024), test each meal **at least twice**, compare **patterns** (large rice bowl alone vs rice with vegetables and protein), not single peaks, and look at the 2-hour area rather than the peak. Stop if it causes food anxiety.

### 3.3 Meal tactics that reliably blunt glucose (mostly studied in people with diabetes or prediabetes)
| Tactic | Key finding | Population | Evidence |
|---|---|---|---|
| **Food order: vegetables and protein first, carbs last** | Shukla 2015 (Diabetes Care; 11 adults with T2D, crossover): eating protein and vegetables 15 min before bread/juice lowered glucose by **~29–37% at 30–60 min** and incremental AUC by **~73%**, and lowered insulin. Imai (Japan) found lower excursions in T2D **and** normal glucose tolerance, with improved HbA1c over 2.5 years in a T2D clinic cohort. A Japanese diabetes-education staple (*tabe-jun*, "eating order"; "vegetables first"). | T2D, prediabetes; smaller effect in healthy people | **Moderate** (small crossover trials) |
| **Vinegar with a meal** (~1–2 tbsp, diluted) | Meta-analysis (Shishehbor 2017, 11 trials): lowered post-meal glucose AUC (SMD −0.60) and insulin AUC (−1.30). Effect is larger with high-GI meals and in insulin resistance. Likely mechanism: slower stomach emptying. Undiluted vinegar can harm tooth enamel and the oesophagus. | Mixed, mostly small trials | **Weak–Moderate** |
| **Walking after meals** | 10 min after each meal beat one 30-min walk (−12% iAUC; −22% after dinner) in T2D; 2–5 min light walks every 20–30 min beat standing. | T2D, overweight | **Moderate** (see `what-helps-interventions.md` §1.6) |
| **Add fibre, protein or fat to carbs** | Mixed meals lower the glycaemic index of the carb. Whole grains vs refined lower post-meal glucose in RCTs. | General | **Strong** (mechanism); **Moderate** (outcomes) |
| **Cooled then reheated rice/potato (resistant starch)** | Small trials show modestly lower glucose response (~10–30%). | Small samples | **Weak** |
| **Earlier, larger breakfast vs late dinner** | Glucose tolerance is worse in the evening; late dinners raise overnight glucose in lab studies. | Lab crossover trials | **Moderate** (acute); **Weak** (long-term) |
| **"Anti-spike" supplements** (berberine, apple-cider-vinegar gummies) | Berberine lowers glucose in T2D trials but interacts with medicines; ACV gummies contain little acetic acid. | — | **Weak** (see `medicines-supplements.md`) |

### 3.4 Glycaemic index (GI) vs load (GL)
- GI ranks carbohydrate foods by blood-glucose rise vs glucose (= 100). **Glycaemic load** = GI × grams of carbohydrate ÷ 100, so it accounts for portion size. In **PURE** (Jenkins et al., NEJM 2021; 137,851 people on 5 continents, 9.5 years), the highest vs lowest GI fifth was linked with more major CVD events or death: **HR 1.21** without prior CVD and **1.51** with prior CVD. Earlier Western meta-analyses link high GI/GL with ~10–25% higher T2D risk. **Moderate.**
- Individual GI values vary ±20–30% between people and preparations, so single-food GI tables are rough. Whole-pattern choices (whole grains, legumes, intact fruit) matter more.
- **East Asian note:** white rice is high-GI. Japanese and Korean meals usually pair it with vegetables, soy, fish and soup (lowering meal GL), and the eating order (side dishes and soup first) may help (Imai). Brown or mixed-grain rice (Korean *japgok-bap*, Japanese *genmai/zakkoku-mai*) lowers GL. **Weak–Moderate.**

### Section 3 sources
- Zeevi et al. 2015, personalised nutrition by prediction of glycaemic responses (Cell): https://pubmed.ncbi.nlm.nih.gov/26590418/
- Berry et al. 2020, PREDICT 1 (Nat Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC8265154/
- Bermingham et al. 2024, ZOE METHOD RCT (Nat Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC11271409/
- Ben-Yacov et al. 2021, PPT diet vs Mediterranean in prediabetes (Diabetes Care): https://pubmed.ncbi.nlm.nih.gov/34301736/
- Hengist et al. 2025, duplicate-meal CGM variability (AJCN): https://pmc.ncbi.nlm.nih.gov/articles/PMC11747189/
- Howard et al. 2020, simultaneous CGMs give discordant meal rankings (AJCN): https://pmc.ncbi.nlm.nih.gov/articles/PMC7528568/
- Shah et al. 2019, CGM profiles in healthy people (JCEM): https://pmc.ncbi.nlm.nih.gov/articles/PMC7296129/
- CGM as a behaviour-change tool, meta-analysis of 25 RCTs (IJBNPA 2024): https://pmc.ncbi.nlm.nih.gov/articles/PMC11668089/
- CGM in adults without diabetes, systematic review (Medicina 2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13609687/
- Shukla et al. 2015, food order (Diabetes Care): https://pmc.ncbi.nlm.nih.gov/articles/PMC4876745/
- Imai et al. 2014, vegetables before carbohydrates (J Clin Biochem Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC3882489/
- Shishehbor et al. 2017, vinegar meta-analysis (Diabetes Res Clin Pract): https://pubmed.ncbi.nlm.nih.gov/28292654/
- Reynolds et al. 2016, walking after meals (Diabetologia): https://pubmed.ncbi.nlm.nih.gov/27747394/
- Buffey et al. 2022, interrupting sitting (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC9325803/
- Jenkins et al. 2021, glycaemic index and CVD in PURE (NEJM): https://pubmed.ncbi.nlm.nih.gov/33626252/
- FDA clears first OTC CGM (Dexcom Stelo, March 2024): https://www.fda.gov/news-events/press-announcements/fda-clears-first-over-counter-continuous-glucose-monitor

---
## 4. Eating patterns

*Already covered: PREDIMED, JPHC Japanese food-guide score (HR 0.85), Okinawa's decline, KoGES hansik and metabolic syndrome (`health-aging-metrics.md` §11); DASH (`what-helps-interventions.md` §4.4). Below is new material.*

### 4.1 Japanese traditional diet (washoku, 和食)
- **What it is:** *ichijū sansai* ("one soup, three dishes"): rice, miso soup, a main dish (fish or soy) and two vegetable or seaweed side dishes, with pickles and green tea. Small portions. UNESCO listed washoku as Intangible Cultural Heritage in 2013.
- **JPHC Japanese Diet Index (J Nutr 2025; 93,049 adults, 18.9 years, 23,338 deaths):** high adherence to the traditional 13-item index (rice, miso, seaweed, pickles, vegetables, seafood, green tea, fruit, soy, mushrooms; less beef and pork) was linked with lower all-cause and CVD death in both sexes. A **modernised version with less salty food plus coffee and dairy** showed an equal or **stronger** link in men. So the protective core is the plant, soy, fish and tea pattern, **not** the salt. **Moderate.**
- **"1975-type Japanese diet":** Tohoku University mouse studies and small human RCTs (e.g., 28 days in 20–29-year-olds, n≈21) report lower BMI, LDL and HbA1c and gut-microbiome shifts vs a modern Japanese diet. The 1975 diet had more fish, soy, seaweed, vegetables and fruit, more variety, and less meat and fat. **Weak** (tiny human trials).
- **The salt problem:** average intake is **9.8 g salt/day** (2023 National Health and Nutrition Survey). The **2025 Japanese DRI targets are <7.5 g for men and <6.5 g for women** (<6 g with hypertension); WHO says <5 g. Main sources: soy sauce, miso, pickles, salted fish, instant noodles. Japanese guidance: *gen-en* (減塩) lower-salt soy sauce and miso, using dashi, citrus and vinegar for flavour, and leaving noodle broth unfinished. High salt intake is linked with stroke and stomach cancer (with *H. pylori*) in East Asian cohorts. **Strong** that salt reduction lowers BP.
- **National tools:** the **Japanese Food Guide Spinning Top** (MHLW/MAFF 2005: grains → vegetables → fish/meat/soy → milk and fruit, with exercise as the spin) and the **Dietary Guidelines for Japanese** (2000, revised 2016).

### 4.2 Korean traditional diet (hansik, 한식)
- **What it is:** *bap* (rice, often mixed grains, *japgok-bap*), *guk/jjigae* (soup or stew), and several *banchan* (vegetable side dishes: namul, kimchi, fermented soy, fish). Plant-heavy, with fermented foods and sesame/perilla oil.
- **Controlled-feeding RCT (Schroeder et al., J Acad Nutr Diet 2015; 31 overweight non-Asian US adults with high LDL, 3 × 4-week crossover, weight stable):** a Korean diet lowered total and LDL cholesterol as much as a diet following US guidelines; the typical American diet did not. **Weak–Moderate** (small).
- **Kimchi (meta-analysis, Nutr Rev 2025; 5 trials with 205 people + 4 cohorts with 42,455 people):** fasting glucose −1.9 mg/dL in trials, with small or inconsistent effects on other markers. In the KoGES HEXA cohort, moderate cabbage-kimchi intake (2–3 servings/day) was linked with better lipid changes. Some Korean cohorts show a **J-shaped** link with obesity: moderate intake neutral or protective, very high intake (with rice and salt) not. **Weak.**
- **Sodium:** Koreans averaged **3,136 mg sodium/day in 2023** (~8 g salt), about **1.6× WHO's** <2,000 mg. **More than half** comes from noodles and dumplings, kimchi, soups and stews, stir-fries and hot pots. Korea's sodium DRI uses a "chronic disease risk reduction" level of **2,300 mg/day**. Korea's national salt-reduction campaign helped cut average intake from ~4,800 mg (4,789 mg in 2011 per the cited report; the 2010 figure itself is unverified) to ~3,100 mg. **Strong** for BP benefit from further reduction.
- **Korea's 2021 national dietary guidelines (MOHW, MAFRA, MFDS)** in brief: eat a balance of vegetables, fruit, whole grains, meat/fish/eggs/legumes and dairy; eat food that is less salty, less sweet and less greasy; drink enough water (not sugary drinks); eat breakfast; avoid overeating and stay active; limit alcohol; prepare and eat with others and practise hygiene; choose local and seasonal food and eat sustainably.
- **Practical swaps for a Korean food lover:** keep kimchi and banchan, but leave most of the soup broth, use less salt in stews, choose mixed-grain rice, and add fish or tofu protein. Low-sodium kimchi products are now sold; check the label.

### 4.3 Mediterranean diet beyond PREDIMED
- **CORDIOPREV (Lancet 2022; 1,002 patients with heart disease, Córdoba, 7 years):** Mediterranean diet with extra-virgin olive oil vs a low-fat diet → **~25–28% fewer major CV events** (HR 0.72–0.75). The effect was strongest in men (82% of the sample). This is a second RCT on hard outcomes, now in **secondary** prevention. **Strong** (single centre).
- **Lyon Diet Heart Study (1990s, after heart attack):** a Mediterranean-style diet rich in ALA cut recurrence by ~50–70% (small, older trial). **Moderate.**
- **Women's Health Study (JAMA Netw Open 2024; 25,315 US women, ~25 years):** high adherence was linked with **23% lower all-cause death**. Inflammation, insulin resistance and BMI biomarkers explained much of the link. **Moderate.**
- **Practical takeaway:** it is the **package** (olive oil, vegetables, legumes, nuts, fish, whole grains, little processed meat or sweets) that matters, not red wine. The alcohol component is no longer recommended (see alcohol, `what-helps-interventions.md` §4.7).

### 4.4 Nordic diet
- **What it is:** whole-grain rye, oats and barley; berries; cabbage family and root vegetables; legumes; fatty fish; rapeseed (canola) oil; low-fat dairy; game.
- **GRADE meta-analysis (Eur J Nutr 2025; 32 cohorts + 15 RCTs):** high adherence was linked with **22% lower all-cause death** (RR 0.78), lower CVD and cancer death, and 12% lower T2D risk. RCTs (SYSDIET, NORDIET and others) showed improved glucose, insulin, lipids and BP. Cohort certainty was low to very low. **Moderate.**
- **Why it matters:** it shows a healthy pattern built on **rapeseed oil** (a seed oil) and local foods, not olive oil. It counters the claim that only Mediterranean foods work and the seed-oil scare (§2.3).

### 4.5 Plant-based, vegetarian, vegan, flexitarian
- **Quality matters more than the label (Satija et al., JACC 2017; 209,298 US adults):** a **healthful** plant-based index (whole grains, fruit, vegetables, nuts, legumes, oils, tea/coffee) was linked with **25% lower CHD** (HR 0.75). An **unhealthful** plant index (juice, sugary drinks, refined grains, fries, sweets) was linked with **32% higher** CHD. **Moderate.**
- **EPIC-Oxford (BMJ 2019; 48,188 UK adults, 18 years):** vegetarians had **22% lower IHD** (≈10 fewer cases per 1,000 over 10 years) but **20% higher total stroke**, mainly haemorrhagic. Possible reasons include very low LDL, low B12 and low essential amino acids. Pescatarians: −13% IHD. **Moderate.** Bone fracture risk was also higher in vegans in this cohort, so calcium, vitamin D and protein need attention.
- **Stanford twin RCT (Landry et al., JAMA Netw Open 2023; 22 pairs of identical twins, 8 weeks):** a healthy vegan vs a healthy omnivore diet: LDL **−13.9 mg/dL** more on vegan, plus lower fasting insulin and **−1.9 kg** more weight loss (vegans also ate fewer calories). **Moderate** (small, short).
- **Nutrients to plan on a vegan diet:** B12 (always supplement or use fortified foods), vitamin D, iodine, calcium, iron, zinc, omega-3 (algal), and enough protein (§2.1). See `medicines-supplements.md` for B12.
- **Flexitarian / Planetary Health Diet (EAT-Lancet):** mostly plant-based with modest fish, poultry, eggs and dairy and little red meat (~14 g/day). The **2025 EAT-Lancet Commission update** estimated that adopting it could prevent about **15 million deaths a year** (modelled). In UK Biobank, the top vs bottom quartile of adherence was linked with **17% lower all-cause death** (HR 0.83) and 25% lower CKD. Critics note very low red-meat limits may make iron, B12 and zinc harder to get for some groups (women of reproductive age, children, older adults) and cost more in some countries. **Moderate** (cohorts and models).

### 4.6 Blue Zones: inspiring, but the data have problems
- **The claim:** five regions (Okinawa, Sardinia, Ikaria, Nicoya, Loma Linda) have unusually many centenarians thanks to plant-based diets, movement, purpose and community. The idea has become a large commercial brand (books, a Netflix series, certified "Blue Zones" cities and products).
- **Criticisms:**
  - **Saul Newman (UCL/Oxford; preprint 2019, updated 2024; Ig Nobel Prize in Demography 2024):** supercentenarian records are predicted by **missing birth certificates**, poverty, low literacy and **shorter** average life expectancy. US supercentenarian records fell **69–82%** after states introduced birth registration. Only **18%** of "validated" supercentenarians had a birth certificate. Birthdates cluster on days divisible by 5. Newman argues that **clerical error and pension fraud** explain many extreme-age records, including in Sardinia, Okinawa and Ikaria. Not yet peer-reviewed in final form. **Contested.**
  - **Okinawa:** post-war family registers (*koseki*) were rebuilt after records were destroyed in 1945, and Okinawan longevity has collapsed since the 1990s (`health-aging-metrics.md` §11). Japan found **230,000+ "centenarians"** on registers in 2010 who were dead or missing.
  - **Defenders:** demographers Poulain and Pes say Sardinian ages were validated individually against parish and civil records, and that Newman's region-level analysis doesn't disprove individual cases. **Loma Linda** (Adventist Health Study-2, ~96,000 people) has modern records and shows vegetarian Adventists living longer (HR ~0.88 vs non-vegetarians, Orlich 2013), although that is a selected, non-smoking, religious group.
- **Agent stance:** the lifestyle advice (mostly plants, legumes, daily movement, social ties, little processed food, moderate portions such as *hara hachi bu*, eating until 80% full) agrees with stronger evidence elsewhere. **Don't cite Blue Zone centenarian counts as proof.** **Contested** (data); **Moderate** (the advice itself, supported independently).

### 4.7 Pattern comparison (for the agent)
| Pattern | Best evidence | Hard-outcome RCT? | Watch-outs | Evidence |
|---|---|---|---|---|
| Mediterranean | PREDIMED, CORDIOPREV, Lyon | **Yes** (2–3) | Calories from oil and nuts; drop the wine | **Strong** |
| DASH | BP RCTs (−5 to −11 mmHg) | BP only | — | **Strong** (BP) |
| Japanese (washoku) | JPHC cohorts (JDI, food guide) | No | **Salt** (9.8 g/day) | **Moderate** |
| Korean (hansik) | KoGES cohorts, small feeding RCT | No | **Salt** (~8 g/day), large rice portions | **Weak–Moderate** |
| Nordic | Cohorts + 15 marker RCTs | No | — | **Moderate** |
| Healthful plant-based / vegetarian | Large cohorts, twin RCT (LDL) | No | B12, iodine, protein, stroke signal (EPIC-Oxford) | **Moderate** |
| Planetary Health / flexitarian | Cohorts, models | No | Iron/zinc for some groups | **Moderate** |
| Low-carb / keto | Weight and TG RCTs ≤2 years | No | LDL rise in some; athletic performance at high intensity | **Moderate** (weight short term); **Weak** (long-term) |
| Blue Zones | Ecological, contested records | No | Data quality | **Contested** |

### Section 4 sources
- JPHC 2025, Japanese Diet Index and mortality (J Nutr): https://pubmed.ncbi.nlm.nih.gov/40939879/
- 1975 Japanese diet RCT, gut microbiota (J Nutr Biochem 2019): https://pubmed.ncbi.nlm.nih.gov/30502656/
- 1975-type Japanese diet review (Nutr Health 2026): https://pubmed.ncbi.nlm.nih.gov/42706622/
- MAFF summary of 2023 salt intake and 2025 DRI targets: https://www.maff.go.jp/j/syokuiku/minna_navi/topics/topics5_04.html
- Salt intake in Japan, past to future (Hypertens Res 2022): https://pubmed.ncbi.nlm.nih.gov/35296804/
- Schroeder et al. 2015, Korean diet feeding RCT (J Acad Nutr Diet): https://pubmed.ncbi.nlm.nih.gov/26115560/
- Kimchi meta-analysis 2025 (Nutr Rev): https://pubmed.ncbi.nlm.nih.gov/39545368/
- Kimchi and serum lipids, KoGES HEXA (Eur J Nutr 2024): https://pubmed.ncbi.nlm.nih.gov/38771355/
- Korea sodium intake 2023 (Asia Economy, July 2025): https://view.asiae.co.kr/en/article/2025070111183282279
- Korean sodium DRI (Nutr Res Pract / KoreaScience 2022): https://koreascience.kr/article/JAKO202215059731249.page
- Korea 2021 national dietary guidelines (Asia Economy): https://view.asiae.co.kr/en/article/2021041411201982794
- Delgado-Lista et al. 2022, CORDIOPREV (Lancet): https://pubmed.ncbi.nlm.nih.gov/35525255/
- Ahmad et al. 2024, Mediterranean diet and mortality in women (JAMA Netw Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC11143458/
- Nordic diet GRADE meta-analysis 2025 (Eur J Nutr): https://pubmed.ncbi.nlm.nih.gov/41094311/
- Satija et al. 2017, plant-based diet indices and CHD (JACC): https://pmc.ncbi.nlm.nih.gov/articles/PMC5555375/
- Tong et al. 2019, EPIC-Oxford IHD and stroke (BMJ): https://pmc.ncbi.nlm.nih.gov/articles/PMC6724406/
- Landry et al. 2023, vegan vs omnivore twins RCT (JAMA Netw Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC10690456/
- Planetary health diet and CKD/mortality, UK Biobank + NHANES (CJASN 2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13268390/
- EAT-Lancet Commission 2025 ("up to ~15 million premature deaths per year"): https://eatforum.org/update/eat-lancet-commission-warns-food-systems-breach-planetary-limits/
- Newman 2019/2024, supercentenarian records and fraud (bioRxiv preprint): https://www.biorxiv.org/content/10.1101/704080
- Orlich et al. 2013, vegetarian diets and mortality, Adventist Health Study-2 (JAMA Intern Med): https://pubmed.ncbi.nlm.nih.gov/23836264/

---
## 5. Energy balance, weight and wearables

*README §2.8 says calorie numbers are "Low trust". This section quantifies that and explains what it means for eating.*

### 5.1 How wrong are wearable calories?
| Study | Devices | Main finding |
|---|---|---|
| Shcherbina et al. 2017 (J Pers Med; 60 adults, lab calorimetry) | Apple Watch, Fitbit Surge, Samsung Gear S2 and 4 others | **No device had energy-expenditure (EE) error below 20%.** Median errors ranged from ~27% (best, Apple) to ~93% (worst). Error was higher when walking, in men, at higher BMI and with darker skin. |
| O'Driscoll et al. 2020 (BJSM meta-analysis; 60 studies) | Wrist and arm monitors | Accuracy varied widely by activity, with very high heterogeneity (I² > 75%). Adding HR to accelerometry reduced error. |
| Fuller et al. 2020 (JMIR mHealth systematic review; 158 publications, 9 brands) | Fitbit, Apple, Garmin, Samsung, Polar and others | Steps and HR fairly accurate in the lab; "**for energy expenditure, no brand was accurate**". |
| Apple Watch 6 vs Polar A370 (J Sci Med Sport 2023) | Apple, Polar | Mean absolute error 10–50%. Apple tended to **over**estimate (by up to +53%); Polar tended to **under**estimate. |
| Garmin Vivoactive 4 (preprint 2026; 18 adults, treadmill) | Garmin | EE MAPE **~19%**, above the 10% acceptability threshold. |
| Four smartwatches, endurance + resistance (Sensors 2026; 62 men) | Apple, Galaxy, Fitbit, Garmin | HR good; **EE limited for all**, with systematic **under**estimation during endurance exercise and poor agreement during weights. |

- **Summary for the agent:** a realistic error band for a single workout is about **±20–40%**, and for a full day's "total calories" about **±10–25%**. Direction varies by device, sport and person. Strength training, cycling without a power meter, HIIT and walking with poles are the least accurate. Running with good HR and an accurate weight entry is the most accurate. **Strong** (that error is large); **Weak** (that error is predictable for an individual).
- **Inputs matter:** weight, height, age, sex, max HR and (on Garmin) lactate threshold and VO2max feed the estimate. An out-of-date weight (e.g., after GLP-1 weight loss) biases calories. Power meters (cycling) give the best exercise kJ, since mechanical kJ is roughly equal to the kcal burned for typical cycling efficiency.

### 5.2 Why "eat back your exercise calories" often fails
1. **Measurement error:** a 600 kcal "burn" could really be 400–750 kcal.
2. **Gross vs net:** many apps report **gross** calories for a workout (including the resting energy you'd have burned anyway). Eating all of it back double-counts ~60–100 kcal/hour.
3. **Energy compensation:** across 1,754 people measured with doubly labelled water (Careau et al., Curr Biol 2021), on average **~28% of extra activity energy is offset** by lower basal expenditure, so only ~72% of extra burn shows up in the day's total. Compensation was larger in people with more body fat. The **constrained energy** model (Pontzer et al., Curr Biol 2016; 332 adults) found total energy expenditure rises with activity at low-to-moderate levels, then **plateaus** at high levels. **Moderate** (mechanism still debated).
4. **Appetite compensation:** in **E-MECHANIC** (AJCN 2019; 171 adults with overweight, 24 weeks supervised exercise), people burning ~8 or ~20 kcal/kg/week through exercise **ate ~90–125 kcal/day more** (measured by doubly labelled water), cancelling 1.5–2.7 kg of expected weight loss. Those who compensated more reported more appetite and believed exercise "earned" food. **Strong.**
- **Practical approach (weight-neutral):**
  - For **weight loss** goals: eat back ~25–50% of tracked exercise calories at most, and adjust using a **2–4-week weight trend** (smart scale or weekly average), not the watch.
  - For **performance/endurance** training: under-eating is the bigger risk (§6.6). Fuel the session (§6) and use body weight, energy, sleep, HRV and performance trends to check intake.
  - The most reliable "expenditure" number is **back-calculated**: average intake vs weight change over ~3–4 weeks (the method used by MacroFactor and similar apps). **Moderate.**

### 5.3 Weight change maths and metabolic adaptation
- **The "3,500 kcal per pound" rule overstates loss.** Hall et al. (Lancet 2011) modelled that a permanent 10 kcal/day change shifts body weight by about 0.45 kg (1 lb) **eventually**, with half the change by ~1 year and most by ~3 years. The NIH Body Weight Planner uses this model. **Strong** (validated model).
- **Metabolic adaptation is real but usually small once weight is stable.** In 171 women after ~12 kg loss (Martins et al., AJCN 2020), RMR was ~**54 kcal/day** lower than predicted right after the diet. It was **not significant** at 1 and 2 years once weight had stabilised, and did not predict regain. **Moderate.**
- **Extreme cases:** *Biggest Loser* contestants (n=14; ~58 kg lost in 30 weeks with extreme exercise) still had RMR ~**500 kcal/day** below prediction 6 years later. Rapid, extreme loss is not typical. **Weak** (tiny, extreme).
- **What really drives regain:** increased appetite (higher ghrelin, lower leptin) and drifting back to old habits are bigger factors than a slower metabolism. Maintenance needs a sustainable pattern plus activity. **Moderate.**

### 5.4 Satiety levers that work without strict counting
| Lever | Evidence | Strength |
|---|---|---|
| **Higher protein** (15% → 30% of energy) | Weigle 2005 (n=19): spontaneous intake **−441 kcal/day**, −4.9 kg over 12 weeks | **Moderate** (small trial, consistent with meta-analyses) |
| **Fewer ultra-processed foods** | Hall 2019: +~500 kcal/day on UPF; UPDATE 2025: −1% more weight on minimally processed food (§1.11) | **Moderate** |
| **Lower energy density** (water- and fibre-rich food, soups, vegetables) | Rolls lab trials: lower energy-density meals reduce intake by ~10–20% without more hunger | **Moderate** |
| **Eating more slowly / mindful eating** | Japanese cohorts: fast eaters have higher obesity and metabolic syndrome risk (observational); RCTs show modest reductions in intake | **Weak–Moderate** |
| **Fibre and whole foods** | Reynolds 2019 (weight −0.37 kg in RCTs) | **Moderate** |
| ***Hara hachi bu*** (eat until 80% full) | Cultural practice (Okinawa); a few observational studies | **Weak** |

### 5.5 GLP-1 era: what changes for nutrition
*Drug effects on wearables (RHR +2–7 bpm, lean-mass loss 26–40% of weight lost) are in `medicines-supplements.md` §4.3.*
- **Joint advisory (ACLM, ASN, OMA, The Obesity Society; AJCN/Obesity Pillars 2025):** GLP-1s cause **5–18% weight loss** in trials (less in real-world use). Key nutrition problems: GI side effects, **nutrient shortfalls** from much lower intake, **muscle and bone loss**, poor long-term adherence and **regain after stopping**. Priorities: screen for disordered eating; get enough protein spread over meals; take in fibre and fluids; prevent micronutrient deficiencies; **do resistance training**; and get dietitian support. **Moderate** (expert consensus based on trial data).
- **What this means for a tracker app:**
  - Calorie and BMR estimates must use the **current** weight. Frequent weight updates matter.
  - Low appetite can lead to **under-eating protein** without the user noticing, so per-meal protein prompts help more than calorie targets.
  - Resting HR rises because of the drug, not lost fitness.
  - After stopping the drug, appetite returns. Planning maintenance habits ahead of time matters.
- **Evidence:** **Strong** for weight effects; **Moderate–Weak** for which nutrition strategy preserves muscle best (few RCTs).

### Section 5 sources
- Shcherbina et al. 2017, wrist-worn HR and EE accuracy (J Pers Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC5491979/
- O'Driscoll et al. 2020, EE meta-analysis (BJSM): https://pubmed.ncbi.nlm.nih.gov/30194221/
- Fuller et al. 2020, wearable validity systematic review (JMIR mHealth uHealth): https://pmc.ncbi.nlm.nih.gov/articles/PMC7509623/
- Apple Watch 6 vs Polar A370 EE validity (J Sci Med Sport 2023): https://pubmed.ncbi.nlm.nih.gov/37517888/
- Garmin Vivoactive 4 accuracy (Preprints 2026): https://www.preprints.org/manuscript/202601.0233/v1
- Smartwatch HR and EE in endurance and resistance exercise (Sensors 2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13120158/
- Careau et al. 2021, energy compensation and adiposity (Curr Biol): https://pmc.ncbi.nlm.nih.gov/articles/PMC8551017/
- Pontzer et al. 2016, constrained total energy expenditure (Curr Biol): https://pmc.ncbi.nlm.nih.gov/articles/PMC4803033/
- Martin et al. 2019, E-MECHANIC (AJCN): https://pmc.ncbi.nlm.nih.gov/articles/PMC6735935/
- Hall et al. 2011, energy imbalance and body weight (Lancet): https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/
- NIH Body Weight Planner: https://www.niddk.nih.gov/bwp
- Martins et al. 2020, metabolic adaptation and weight maintenance (AJCN): https://pmc.ncbi.nlm.nih.gov/articles/PMC7458773/
- Fothergill et al. 2016, Biggest Loser follow-up (Obesity): https://pmc.ncbi.nlm.nih.gov/articles/PMC4989512/
- Weigle et al. 2005, high-protein diet and spontaneous intake (AJCN): https://pubmed.ncbi.nlm.nih.gov/16002798/
- Mozaffarian et al. 2025, nutritional priorities for GLP-1 therapy (Obesity Pillars): https://pmc.ncbi.nlm.nih.gov/articles/PMC12264624/

---
## 6. Fuelling for training

*Protein amounts (ISSN 1.4–2.0 g/kg; ~0.25–0.4 g/kg per meal; 100 g dose study) are in `what-helps-interventions.md` §4.1. Creatine, nitrate and caffeine supplements are in `medicines-supplements.md`. RED-S, overtraining and the wearable red flags are in `what-helps-interventions.md` §7.2. This section turns those into a **daily fuelling plan tied to training load.***

### 6.1 Daily carbohydrate by training load (ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada 2016; IOC)
| Training day | Typical example | Carbohydrate (g per kg body weight per day) |
|---|---|---|
| Light | Low intensity or skill work, rest days | **3–5** |
| Moderate | ~1 h/day moderate exercise | **5–7** |
| High | Endurance training 1–3 h/day, moderate–high intensity | **6–10** |
| Very high | Extreme commitment, >4–5 h/day (e.g., stage racing, ultra training) | **8–12** |

- Example: a 70 kg runner doing a 60-min steady run needs ~350–490 g carbohydrate that day; on a rest day ~210–350 g.
- **"Fuel for the work required"** (periodisation): more carbohydrate on hard or long days, less on easy or rest days. Garmin, WHOOP, Polar and others already measure daily training load, so this table could be applied **automatically** (see Gaps). **Strong** (consensus based on many performance RCTs).
- **Train-low** (doing some easy sessions with low glycogen) raises some training-adaptation markers, but performance gains are small and inconsistent (Sports Med 2022 review). It is for experienced athletes, not a default. **Weak–Moderate.** Low carbohydrate availability is now recognised as part of REDs (IOC 2023).

### 6.2 Before, during and after exercise
| Timing | Guideline | Evidence |
|---|---|---|
| **1–4 h before** | 1–4 g/kg carbohydrate; familiar, lower-fibre and lower-fat food before hard or long sessions | **Strong** |
| **Carb-loading** (events >90 min) | 10–12 g/kg/day for 36–48 h before | **Strong** |
| **During: <45 min** | Not needed | **Strong** |
| **During: 45–75 min** | Small amounts or mouth-rinse | **Moderate** |
| **During: 1–2.5 h** | **30–60 g/h** | **Strong** |
| **During: >2.5 h** | **Up to 90 g/h** using glucose + fructose ("multiple transportable carbs"). Elite practice is now 90–120 g/h. A 2022 trial (11 trained cyclists, 3 h) found 120 g/h raised exogenous carbohydrate oxidation over 90 g/h, but **performance benefit is not yet proven**; GI problems rise unless the gut is "trained". | **Strong** (≤90); **Weak** (120) |
| **After (if next session <8 h away)** | 1.0–1.2 g/kg/h carbohydrate for the first ~4 h, plus ~0.3 g/kg protein | **Strong** |
| **After (normal day)** | A normal mixed meal with 20–40 g protein within a few hours. The "anabolic window" is wide, so meal timing matters less than daily totals. | **Moderate** |
| **Protein distribution** | ~0.4 g/kg × 4 meals (including ~30–40 g of slower protein, e.g., casein or dairy, before bed) maximises daily muscle protein synthesis in trained people | **Moderate** |
| **Caffeine** | 3–6 mg/kg ~60 min before improves endurance and many other kinds of performance. Even ~2 mg/kg may work. Higher doses cause side effects and **hurt sleep** if taken late. | **Strong** (performance) |

### 6.3 Hydration and sodium
- **Before:** ~5–7 mL/kg about 4 h before exercise. If urine is dark, another 3–5 mL/kg 2 h before. (ACSM 2007.)
- **During:** drink to limit loss to **<2% of body weight**. Typical sweat rates are 0.5–2 L/h; **heavy salty sweaters lose 1–2+ g sodium/hour**. Sports drinks with ~460–690 mg sodium per litre are typical. Long events in heat: about 300–600 mg sodium per hour (individualise). **Moderate–Strong.**
- **Don't over-drink:** **exercise-associated hyponatraemia** (low blood sodium from drinking more than you sweat, usually water) has caused deaths in marathons and ultras. The 2015 consensus says to **drink to thirst** for most events and **not gain weight during a race**. Symptoms are headache, nausea, confusion and swelling, and they are an emergency. **Strong.**
- **After:** replace **~1.25–1.5 L of fluid per kg of weight lost**, with sodium (food or drink).
- **Measure your sweat rate** (for an agent to suggest): weigh nude before and after a 60-min run without bathroom breaks. Sweat rate (L/h) ≈ weight lost (kg) + fluid drunk (L). Repeat in different temperatures. Garmin's "estimated sweat loss" is a **model**, not a measurement. **Moderate.**
- **Wearable signals:** dehydration and heat raise HR at a given pace (**cardiac drift**). A Garmin "heat acclimation" status, rising drift and dark urine together point to under-hydration.

### 6.4 Gut comfort around training
- Before hard sessions and races, choose low-fibre, low-fat, low-FODMAP meals. "Gut training" (practising race nutrition in training) reduces symptoms and improves carbohydrate absorption in small trials. **Moderate.**
- Avoid NSAIDs (ibuprofen) during long events (gut and kidney risk). **Moderate.**

### 6.5 Energy availability: the number behind RED-S
- **Energy availability (EA) = (energy intake − exercise energy expenditure) ÷ fat-free mass (kg)**. About 45 kcal/kg FFM/day is "optimal" for most adults. **Below ~30 kcal/kg FFM/day** is the classic low-EA threshold in women (for men, possibly lower, ~15–25). The IOC 2023 consensus says thresholds are individual, and short or problematic low EA can harm health even without weight loss. **Moderate.**
- **The wearable problem:** EA needs intake and exercise energy, both of which wearables measure poorly (§5.1, §8.3). So **EA should never be calculated to the calorie from watch data**. Use it as a rough screen and look at trends and symptoms instead.

### 6.6 Signs of under-fuelling (for an agent to notice gently)
| Domain | Signs | Wearable or app signal |
|---|---|---|
| Performance | Stalled or falling performance despite training; can't hit interval targets; heavy legs | Training Status "Unproductive", VO2max estimate falling, lower power or pace at the same HR |
| Recovery | Poor sleep, waking hungry at night, persistent soreness | Sleep score, overnight HRV trend, Body Battery |
| Hormones (women) | Missed, irregular or stopped periods (>3 months is a red flag); being on hormonal contraception hides this | Cycle tracking |
| Hormones (men) | Low libido, fewer morning erections | — (ask only if the user raises it) |
| Bone | Stress fractures, bone pain | Injury log |
| Metabolism | Feeling cold, unusually low resting HR together with fatigue (not fitness) | RHR trend + skin temperature trend |
| Mood and eating | Irritability, food preoccupation, anxiety about missed workouts, rigid food rules | Logging patterns: very low intake days, compensatory sessions |
| Illness | Frequent colds | Illness log, respiration and temperature deviations |

**Agent rule:** combine at least 2–3 signs over weeks. Phrase it as "your training load is high and intake looks low compared with it; fuelling more on hard days may help performance". Suggest a sports dietitian or doctor if there are red flags (missed periods, bone injuries, rapid weight loss, signs of disordered eating). Never praise weight loss in an athlete with these signs.

### Section 6 sources
- Thomas, Erdman & Burke 2016, ACSM/AND/DC joint position on nutrition and athletic performance (MSSE): https://pubmed.ncbi.nlm.nih.gov/26891166/
- Kerksick et al. 2017, ISSN nutrient timing (JISSN): https://pmc.ncbi.nlm.nih.gov/articles/PMC5596471/
- Guest et al. 2021, ISSN caffeine position (JISSN): https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221/
- Podlogar et al. 2022, 120 vs 90 g/h carbohydrate (Eur J Appl Physiol): https://pmc.ncbi.nlm.nih.gov/articles/PMC9560939/
- Burke et al. 2022, new horizons in carbohydrate research (Sports Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC9734239/
- ACSM 2007, exercise and fluid replacement position stand: https://pubmed.ncbi.nlm.nih.gov/17277604/
- Hew-Butler et al. 2015, exercise-associated hyponatraemia consensus (Clin J Sport Med): https://pubmed.ncbi.nlm.nih.gov/26102444/
- Mountjoy et al. 2023, IOC REDs consensus (BJSM): https://pubmed.ncbi.nlm.nih.gov/37752011/
- Trommelen et al. 2023, 100 g protein dose (Cell Rep Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC10772463/

---
## 7. Eating for sleep and recovery

*Already covered elsewhere (cross-reference only): caffeine cut-off ≥8–9 h before bed (`what-helps-interventions.md` §5.4); alcohol's dose-dependent HRV/RHR effects (§4.7 there); late heavy meals (§4.11 there); magnesium, melatonin and glycine supplements (`medicines-supplements.md`).*

### 7.1 Overall diet quality and sleep
- **St-Onge et al. 2016 (J Clin Sleep Med; 26 adults, inpatient):** on a free-eating day, **more fibre predicted more deep (slow-wave) sleep**. More saturated fat predicted less deep sleep, and more sugar or refined carbs predicted more arousals. After a controlled, balanced diet, people fell asleep faster (~17 min vs ~29 min after free eating). **Weak–Moderate** (small, correlational within a trial).
- Observational studies link Mediterranean-style and high-plant diets with fewer insomnia symptoms, and high-UPF, high-sugar diets with worse sleep. Causality likely runs **both ways**: short sleep raises appetite and intake by ~250–400 kcal/day in sleep-restriction trials. **Moderate** (sleep → eating); **Weak** (diet → sleep).

### 7.2 Meal timing and composition before bed
| Practice | Evidence | Strength |
|---|---|---|
| Finish large meals ~2–3 h before bed | Lower sleeping HR, better HRV in wearable data; fewer reflux symptoms | **Moderate** (see `what-helps-interventions.md` §4.11) |
| High-GI carb meal ~4 h before bed | Afaghi 2007 (12 healthy men): jasmine rice (GI 109) 4 h before bed halved sleep-onset time vs low-GI rice (9 vs 17.5 min); the same meal 1 h before bed helped less. No other sleep stages changed. | **Weak** |
| Pre-sleep protein (~30–40 g casein or dairy) for people who lift | Raises overnight muscle protein synthesis; one 12-week trial showed greater strength gains. Doesn't seem to harm sleep. | **Moderate** (muscle); **Weak** (sleep) |
| Large fluid intake late | Night-time waking to urinate | Common sense; **Weak** evidence |
| Spicy or high-fat food late | Reflux and higher core temperature → worse sleep in some people | **Weak** |

### 7.3 Specific foods
| Food | Best evidence | What to tell the user | Strength |
|---|---|---|---|
| **Kiwifruit** (2 kiwis 1 h before bed) | Lin et al. 2011 (Taiwan; 24 adults with sleep problems, **no control group**, 4 weeks): sleep onset −35%, wake after sleep onset −29%, total sleep +13% (actigraphy), PSQI −42%. A 2025 trial in 36 children with obesity combined kiwi with soccer, so the effects can't be separated. | Cheap, harmless and worth a try, but the evidence is weak (uncontrolled). | **Weak** |
| **Tart cherry juice (Montmorency)** for sleep | Systematic review 2025 (7 trials): 3 showed better sleep duration, efficiency or onset; 3 showed higher melatonin. Doses and populations were very mixed. Juice contains sugar (~25–30 g per serving). | Possibly a small benefit; not first-line. | **Weak** |
| **Tart cherry** for exercise recovery | Meta-analysis 2026 (Sports Med Open; 19 trials in athletes): faster recovery of maximal strength over 24–96 h and lower CRP. **No significant effect on soreness or CK.** High heterogeneity; results depend on single studies. | May help when sessions are close together (e.g., tournaments). Polyphenols might blunt adaptation in long training blocks (theoretical, by analogy with vitamin C/E). | **Weak–Moderate** |
| **Warm milk / tryptophan foods** | Tryptophan load studies are mixed. The bedtime routine itself may help. | Fine as a ritual. | **Weak** |
| **Fatty fish** | Oslo trial (95 men, salmon 3×/week in winter): better sleep onset and daytime functioning, possibly via vitamin D and omega-3. | Reasonable as part of a healthy diet. | **Weak** |
| **Chamomile / herbal tea** | Small RCTs; modest effect on sleep quality in older adults; no effect on insomnia severity in meta-analyses. | Harmless ritual (caffeine-free). | **Weak** |
| **Green tea / matcha / energy drinks late** | Contain caffeine; matcha can have 60–70 mg per serving. L-theanine evidence is weak. | Count them in the caffeine cut-off. | **Moderate** (caffeine) |

### 7.4 Recovery nutrition beyond protein and carbs
- **Polyphenol-rich whole foods** (berries, cherries, cocoa) may slightly reduce muscle-damage markers. **High-dose antioxidant pills** (vitamins C and E) can **blunt** training adaptations (`medicines-supplements.md`). Food sources are fine. **Moderate.**
- **Collagen / gelatin plus vitamin C ~1 h before loading** (for tendon and ligament health): small mechanistic trials (Shaw 2017, n=8) showed raised collagen synthesis markers. No injury-prevention RCTs. **Weak.**
- **Omega-3** for soreness: small effects in some trials. **Weak.**
- **Wearable feedback loop:** the agent can tag nights (late meal, alcohol, big dinner, kiwi, tart cherry) and compare **overnight RHR/HRV and sleep score against the user's own 30-day baseline**, but only after ≥5–10 tagged nights per condition, and should remember that day-to-day noise is large.

### Section 7 sources
- St-Onge et al. 2016, fibre, saturated fat and sleep (J Clin Sleep Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC4702189/
- Afaghi et al. 2007, high-GI meals and sleep onset (AJCN): https://pubmed.ncbi.nlm.nih.gov/17284739/
- Lin et al. 2011, kiwifruit and sleep (Asia Pac J Clin Nutr): https://pubmed.ncbi.nlm.nih.gov/21669584/
- Kiwifruit + soccer in children, 2025 (Nutr Health): https://pubmed.ncbi.nlm.nih.gov/39801291/
- Tart cherry and sleep systematic review 2025 (Food Sci Nutr): https://pmc.ncbi.nlm.nih.gov/articles/PMC12438961/
- Tart cherry juice and recovery meta-analysis 2026 (Sports Med Open): https://pmc.ncbi.nlm.nih.gov/articles/PMC13057130/
- Snijders et al. 2015, pre-sleep protein and strength gains (J Nutr): https://pubmed.ncbi.nlm.nih.gov/25926415/
- Hansen et al. 2014, fatty fish and sleep (J Clin Sleep Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC4013386/
- Shaw et al. 2017, vitamin C-enriched gelatin and collagen synthesis (AJCN): https://pmc.ncbi.nlm.nih.gov/articles/PMC5183725/

---
## 8. Practical tools

### 8.1 Plate methods (no counting needed)
| Tool | Layout | Notes | Evidence |
|---|---|---|---|
| **Harvard Healthy Eating Plate** | ½ vegetables and fruit (mostly vegetables, potatoes don't count), ¼ whole grains, ¼ healthy protein; plant oils; water, tea or coffee | Stricter on quality than MyPlate (limits milk to 1–2/day, red meat and processed meat) | Built on the cohort evidence in §1 (**Moderate**) |
| **USDA MyPlate** (2011) and the **2025 "real food" pyramid** | MyPlate: ¼ each vegetables, fruit, grains, protein, plus dairy. The 2026 inverted pyramid gives more space to protein, dairy and fats (§9) | Simple; the new graphic is criticised as inconsistent with its own text | **Contested** (new graphic) |
| **Diabetes plate method** (ADA) | ½ non-starchy vegetables, ¼ protein, ¼ carbohydrate food; water | In RCTs, as effective as carb counting for HbA1c in many type 2 diabetes patients, and easier | **Moderate** |
| **Japan Food Guide Spinning Top** (食事バランスガイド) | Servings per day (SV): grains 5–7, vegetables 5–6, fish/meat/eggs/soy 3–5, milk 2, fruit 2; exercise turns the top | Higher adherence linked with lower mortality in JPHC (HR 0.85) | **Moderate** |
| **Korea Food Balance Wheel** (식사구성안) | A bicycle wheel: grains, meat/fish/eggs/legumes, vegetables, fruit, milk; water in the centre; exercise drives the wheel | Based on KDRI | Guideline (no outcome trial) |
| **Hand-portion method** (palm protein, fist vegetables, cupped hand carbs, thumb fats) | Coaching tool (e.g., Precision Nutrition) | About as accurate as app logging for energy in one small comparison | **Weak** |

**Recommendation for the agent:** for most users, a **plate template plus 2–3 targets** (protein per meal, vegetables at 2 meals, a carb portion scaled to the day's training load) beats exact calorie tracking for long-term adherence and has less risk of obsession. **Moderate.**

### 8.2 Food quality scores and labels
- **Nutri-Score** (France 2017; used in Belgium, Germany, Spain, the Netherlands, Luxembourg and Switzerland; algorithm updated 2023–24 to penalise sugar and salt more and favour whole grains and olive oil):
  - **Algorithm validity:** in EPIC, people whose diets were made of worse-scoring foods had slightly more cancer (HR 1.07, 471,495 adults, PLoS Med 2018) and higher all-cause mortality (HR ~1.07, ~500,000 adults, BMJ 2020). **Moderate** (the score tracks risk).
  - **Real-world effect on behaviour:** a 2025 systematic review (Nutrition) found mostly lab or online experiments with **small or no effects** on what people buy, and no effect on nutrition literacy. Changes were limited to slightly less saturated fat and sodium in shopping baskets, and C/D/E labels barely changed purchases. **Weak–Moderate.**
  - **Controversy:** Italy and others oppose it (it gives olive oil, cheese and cured ham middling grades). It doesn't consider processing (a diet soda can score well) and per-100 g scores ignore portion size. **Contested.**
- **Yuka, NOVA-based apps, Samsung "Diet Score", Oura "processing level":** handy nudges, but scores are proprietary or based only on processing, with **no outcome validation**. **Weak.**
- **Diet-quality indices used in research** (HEI-2020, AHEI, Mediterranean score, JDI, KHEI) are validated against outcomes. An agent could calculate a simplified **weekly** diet-quality score from logged food groups. That is more meaningful than daily calories. **Moderate.**

### 8.3 How accurate is nutrition tracking?
| Method | Typical error | Source |
|---|---|---|
| Self-report, 24-h recall | Energy **under**-reported by **12–14% (men), 16–20% (women)** vs doubly labelled water; protein ~11–15% | OPEN study (Subar 2003, AJE; n=484) |
| Food-frequency questionnaire | Energy under-reported by **31–38%** | OPEN study |
| Under-reporting pattern | Bigger with higher BMI and for snacks, drinks, alcohol, oils and "unhealthy" foods (social desirability) | Many doubly-labelled-water studies |
| Manual app logging (16 apps; Western, Asian and recommended diets) | Energy **over**estimated ~1,040 kJ (~250 kcal) for a Western diet and **under**estimated ~1,520 kJ (~360 kcal) for an **Asian diet**: databases cover Asian dishes poorly | Nutrients 2024 (Australia) |
| AI photo recognition (7 apps) | Food **identification** up to 92–97% (best apps), but **automatic energy estimates were inaccurate**, especially for mixed dishes and culturally diverse foods | Nutrients 2024 |
| Multimodal LLMs from photos | Promising; adding a nutrition database (RAG) cut error by ~63% in one framework, but **estimates vary when the same meal is re-photographed or the model is re-run** | Commun Med 2025; JMIR Diabetes 2026 |
| Crowd-sourced database entries | Coding errors in ~12% of foods and missing micronutrients in ~32% before cleaning (Taiwan app study) | Nutrition 2023 |
| Hidden calories | Cooking oil, sauces, dressings and drinks are commonly missed; 1 tbsp oil ≈ 120 kcal | — |

**What this means:** even careful logging is about ±10–20% for energy. Photo and AI logging is ±20–40% per meal, worst for mixed East Asian dishes (stews, banchan, bibimbap, curry rice, noodle soups). **Protein and food-group logging is more robust than calorie logging.** Pair a meal photo with a quick portion confirmation and an explicit oil/sauce prompt. Use 2–3 weeks of logs plus weight trend (§5.2) to calibrate, not single days. **Moderate.**

### 8.4 Habit tools with evidence
- **Self-monitoring** (logging food or weight) is one of the most consistent predictors of weight-loss success in behavioural programmes, but how often matters more than precision. Weekly to daily weighing with a trend line works well for many people; it **can increase distress in people prone to eating disorders**, so offer opt-out and non-weight goals. **Moderate.**
- **Implementation intentions** ("if it's 3 pm, I eat fruit and nuts") and changing the environment (keeping fruit visible, not stocking SSBs) give small-to-moderate effects in trials. **Moderate.**
- **Cooking at home** is linked with better diet quality (cohorts). **Weak–Moderate.**

### Section 8 sources
- Harvard Healthy Eating Plate: https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/
- ADA Diabetes Plate: https://diabetes.org/food-nutrition/creating-your-plate
- Japan Food Guide Spinning Top (MAFF): https://www.maff.go.jp/j/balance_guide/
- Deschasaux et al. 2018, FSAm-NPS (Nutri-Score) and cancer in EPIC (PLoS Med): https://pmc.ncbi.nlm.nih.gov/articles/PMC6143197/
- Deschasaux et al. 2020, Nutri-Score foods and mortality in EPIC (BMJ): https://www.bmj.com/content/370/bmj.m3173
- Muzzioli et al. 2025, Nutri-Score effectiveness systematic review (Nutrition): https://pubmed.ncbi.nlm.nih.gov/40712552/
- Subar et al. 2003, OPEN study of dietary misreporting (AJE): https://pubmed.ncbi.nlm.nih.gov/12835280/
- Manual and AI food logging apps, comparative validity (Nutrients 2024): https://pmc.ncbi.nlm.nih.gov/articles/PMC11314244/
- DietAI24, multimodal LLM nutrient estimation (Commun Med 2025): https://pmc.ncbi.nlm.nih.gov/articles/PMC12589391/
- LLM nutrient estimation variability from meal images (JMIR Diabetes 2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13544413/
- Image-assisted app error sources, Taiwan (Nutrition 2023): https://pubmed.ncbi.nlm.nih.gov/37776838/

---

## 9. National and international guidelines at a glance (checked December 2026)

| Item | WHO | USA: DGA 2025–2030 (released 7 Jan 2026) | Japan: DRI 2025 + food guide | Korea: KDRI 2020 + 2021 guidelines |
|---|---|---|---|---|
| Overall message | Whole foods; fruit + veg ≥400 g/day | "Eat real food"; first DGA to name **highly processed foods**; new inverted pyramid with protein, dairy and healthy fats prominent | Balanced *shushoku-shusai-fukusai* (staple, main and side dishes) | Balanced food groups; less salty, sweet and greasy |
| Salt / sodium | <5 g salt (<2 g sodium) | <2,300 mg sodium | **<7.5 g salt (men), <6.5 g (women)**; <6 g with hypertension | Chronic-disease-reduction level **2,300 mg sodium** |
| Free/added sugar | <10% of energy, ideally <5% | **No amount recommended**; ≤10 g added sugar per meal; none for children <10 | No numeric DRI for sugar | <10% of energy from added sugar (guideline) |
| Saturated fat | <10% | **<10%** (unchanged; mixed message with butter/tallow in graphic) | **≤7%** of energy (adults) | 7% recommended |
| Protein | — | **1.2–1.6 g/kg/day** (up from 0.8 RDA baseline) | Goal 13–20% of energy (higher for older adults) | RNI by age; ~0.91 g/kg |
| Fibre | ≥25 g | ~14 g/1,000 kcal | ≥18–22 g (by age and sex) | AI ~20–30 g |
| Dairy | — | 3 servings/day, full-fat allowed | Milk group in food guide | Milk/dairy daily |
| Alcohol | No safe level | "Consume less" (no numeric limit) | — | Limit; avoid |
| Sweeteners | Advise against for weight control (conditional, 2023) | Not recommended | — | — |

**For the agent:** the shared core of all guidelines (more vegetables, fruit, legumes, whole grains, fish and nuts; less salt, sugar drinks, processed meat and highly processed food) is **Strong**. Areas where guidelines disagree (full-fat dairy, red meat amount, butter vs plant oils, how much protein for the general public) are **Contested**: present both sides.

**Sources:** Harvard Nutrition Source on DGA 2025–2030: https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030/ · USDA announcement: https://www.fna.usda.gov/newsroom/usda-0003.26 · AJMC summary: https://www.ajmc.com/view/usda-and-hhs-update-dietary-guidelines-to-encourage-real-food-less-sugar · WHO healthy diet fact sheet: https://www.who.int/news-room/fact-sheets/detail/healthy-diet · WHO non-sugar sweeteners guideline (2023): https://www.who.int/publications/i/item/9789240073616 · MAFF/MHLW salt and DRI 2025: https://www.maff.go.jp/j/syokuiku/minna_navi/topics/topics5_04.html · Japan DRI 2025 fibre table (Japan Health Foundation): https://www.tyojyu.or.jp/net/kenkou-tyoju/eiyouso/shokumotsu-seni.html · Korean sodium DRI: https://koreascience.kr/article/JAKO202215059731249.page

---
## 10. Gaps: what current companies are missing (nutrition side)

### 10.1 Comparison table (checked December 2026)
**Key:** **Yes** = offered natively · **Partial** = limited, paid, region-only or via a partner · **No** = not offered · **None found** = searched official pages and 2025–26 reviews and found nothing (not proven absent) · **Unknown** = not verified.
Google = Fitbit / Pixel Watch / Google Health app. Features change fast; many are US-only or need a subscription.

| Feature | WHOOP | Garmin | Apple | Oura | Samsung | Google | Polar | Amazfit |
|---|---|---|---|---|---|---|---|---|
| Native food logging | **No** (members request it; third-party apps) | **Yes** (Connect+ paid, Jan 2026: database, barcode, on-watch favourites) | **No** (Health stores nutrition from third-party apps; Health redesign Dec 2026 adds a Nutrition analysis area but no logger found) | **Partial** (Meals: photo log; **no calories** by design; US first) | **Yes** (food log; Scan Meal beta, US) | **Yes** (Fitbit nutrition log) | **None found** | **Yes** (Zepp Food Log, free) |
| AI photo meal logging | No | **Yes** (Connect+) | No | **Yes** | **Partial** (beta, US) | None found | No | **Yes** (free) |
| Calorie / macro targets | No | **Yes** (from height, weight, activity and **average active calories**) | No | No (protein, fibre, carbs, sugar, processing shown; no targets found) | Partial (macros from scans) | **Partial** (protein ~1.2–1.4 g/kg per company comparison file) | No | No targets found |
| Food-quality score (not just calories) | No | None found | No | **Partial** (processing level) | **Yes** (Diet Score, 7 dimensions, Oct 2026) | None found | No | No |
| **Daily carb/fuel targets that scale with training load** | No | **Partial** (targets use average active calories, not the day's planned load) | No | No | No | No | No | No |
| **In-workout fuelling reminders** | No | **Partial** (custom time/distance "Eat" alerts; Edge smart eat/drink alerts) | Partial (generic time alerts only) | No | None found | None found | **Yes** (FuelWise: smart carb reminders from duration and intensity; drink reminders) | Unknown |
| Hydration / sweat-loss estimate | No | **Yes** (hydration widget; post-workout **estimated** sweat loss) | Partial (water logged via apps) | No | Partial (water log) | Partial (water log) | Partial (drink reminders) | Unknown |
| CGM / glucose integration | **Partial** (Abbott Lingo dashboard, rolling out US Dec 2026; own optical glucose sensor: July 2026 patent application only) | Partial (Dexcom via Connect IQ widget/data field; not in Garmin's own analytics) | Partial (shows CGM glucose from Dexcom/Libre apps; no meal-response analysis found) | **Yes** (Dexcom Stelo, US; Time Above Range; Advisor) | None found | **Partial** (CGM via Health Connect, Public Preview; ask coach about food/workout effects) | None found | None found |
| Meal ↔ sleep/HRV analysis | **Yes** (Journal: late meal and alcohol vs recovery) | **Partial** (Lifestyle Logging; Active Intelligence e.g. late eating vs sleep, Connect+) | No | Partial (tags; glucose vs sleep) | Unknown | Partial (coach Q&A) | No | Partial |
| Under-fuelling / low energy availability warning | No | No | No | No | No | No | No | No |
| Culturally appropriate (East Asian) food database quality | n/a | Unknown ("regional foods" claimed) | n/a | Unknown | Likely better for Korean foods (Korean company), **unverified** | Unknown | n/a | Unknown |
| GLP-1 nutrition mode (protein per meal, lean mass) | No | No | No | No | No | No | No | No |
| Shows uncertainty on calorie burn / intake | No | No | No | n/a (no calories) | No | No | No | No |

### 10.2 Gaps ranked

**Critical**
1. **Fuelling is not linked to training load.** Every major platform measures daily training load (Garmin Acute Load, WHOOP Strain, Polar Cardio Load, Google Cardio Load), and sports-nutrition guidelines (§6.1) say carbohydrate should scale from 3–5 to 8–12 g/kg/day with that load. Nobody connects the two. Garmin's targets use average activity, not today's or tomorrow's planned session. *Idea:* daily carb and protein ranges from yesterday's load, today's planned workout (Garmin Coach or calendar) and body weight, shown as plate portions rather than grams. **Why it matters:** under-fuelling hurts performance, adaptation and bone health in both sexes.
2. **No low-energy-availability (RED-S) screen.** Platforms have most of the pieces: training load, RHR and HRV trends, cycle tracking, skin temperature, sleep, performance trends (VO2max, Training Status) and now food logs. None combine them into a gentle "you might be under-fuelling" check. *Idea:* a multi-signal flag (§6.6) with a referral prompt, never a calorie-cutting suggestion.
3. **Calorie numbers have no error bars, and "eat back your calories" is encouraged.** Watch energy expenditure is off by 20–40%+ per workout (§5.1), apps often show gross calories, and ~28% of activity energy is compensated (§5.2). *Idea:* show calories as a range, use net exercise calories, and estimate real expenditure from **intake + weight trend** over 2–4 weeks (adaptive TDEE), clearly separating it from the watch's estimate.

**Important**
4. **Food quality is barely scored.** Only Samsung (Diet Score) and Oura (processing level) go beyond calories and macros. *Idea:* a weekly diet-quality score from food groups (whole grains, vegetables and fruit grams, legumes/nuts, fish, processed meat, SSBs, UPF share) mapped to the dose-response table at the top of this file.
5. **Glucose data without honest interpretation.** CGM integrations (Oura, WHOOP, Google preview) show spikes but don't explain that **the same meal gives a very different curve on different days** (r ≈ 0.45, §3.2), that sensors disagree, or that ~3 h/day above 140 mg/dL is normal in healthy people. *Idea:* require repeated meals before ranking foods, show 2-h area rather than peak, and add a "this is normal" baseline. Add a food-order or post-meal-walk experiment mode, where the effect is real.
6. **East Asian food and salt are poorly handled.** App databases under-estimate Asian diets by ~360 kcal/day (§8.3). No platform tracks **sodium** against Japanese or Korean targets, even though salt is the main weakness of otherwise excellent diets (9.8 g/day in Japan; ~8 g in Korea). *Idea:* region-specific food databases (bibimbap, jjigae, miso soup, ramen broth "drank/left" toggle) and a weekly sodium estimate tied to home BP cuff readings.
7. **GLP-1 users are not served.** Millions now take GLP-1 drugs, and the 2025 joint advisory stresses protein, fibre, fluids, micronutrients and resistance training. No wearable offers a mode with per-meal protein prompts, low-intake warnings, strength-session nudges and frequent weight updates for calorie accuracy (cross-ref `medicines-supplements.md` gap 11).

**Nice-to-have**
8. **In-workout fuelling beyond simple timers.** Polar FuelWise is the only native "smart" carb reminder found. Garmin and Coros offer timers. *Idea:* carbs/hour from duration and intensity (30–60 g/h for 1–2.5 h; up to 90 g/h beyond), logging gels on the watch, and a post-session summary ("you took 40 g/h; target was 60–90").
9. **Measured sweat rate.** Garmin estimates sweat loss but doesn't guide a **nude-weight sweat test** (§6.3). *Idea:* a guided test with scale integration, stored per temperature band, feeding drink and sodium suggestions and a hyponatraemia warning for over-drinking.
10. **Bedtime food experiments.** Users could tag kiwi, tart cherry, late meals or high-GI dinners and see their own RHR/HRV/sleep effect with enough nights (≥5–10 per condition) and uncertainty shown. This turns weak population evidence (§7) into a personal n-of-1 test.
11. **Weight-neutral options.** Ability to hide calories and weight, and focus on food groups, protein and fuelling, for users at risk of disordered eating. Oura's no-calorie Meals design is a step in this direction.

**What companies already do well (keep):** Garmin's on-watch food favourites and nutrition–performance dashboard; WHOOP's Journal linking meals and alcohol to recovery; Oura's calorie-free meal feedback (protein, fibre, processing); Samsung's Diet Score; Polar FuelWise; Amazfit's free photo logging.

### Section 10 sources
- Garmin Connect+ nutrition (Garmin blog, Jan 2026): https://www.garmin.com/en-NZ/blog/stay-on-top-of-nutrition-goals-in-garmin-connect/
- Garmin on-watch nutrition logging (Notebookcheck, Jan 2026): https://www.notebookcheck.net/Garmin-Fenix-8-and-similar-devices-now-support-nutrition-tracking.1196609.0.html
- Garmin Edge smart eat/drink alerts manual: https://www8.garmin.com/manuals/webhelp/edge1030/EN-GB/GUID-E5AEF3C5-2139-42FF-8E5E-069D09D1D80D.html
- Fuel reminders on Garmin, Apple, Coros, Polar (Tom's Guide): https://www.tomsguide.com/wellness/smartwatches/your-running-watch-can-remind-you-when-to-take-energy-gels-during-long-workouts-heres-how-to-do-it-with-garmin-apple-coros-and-polar
- Polar FuelWise: https://www.polar.com/us-en/smart-coaching/fuelwise
- WHOOP + Abbott Lingo (the5krunner, Dec 2026): https://the5krunner.com/2026/12/18/quick-read-whoop-abbott-lingo/
- WHOOP community request for native nutrition tracking: https://www.community.whoop.com/t/product-suggestion-native-ai-nutrition-tracking-inside-whoop/14901
- Oura Meals and Dexcom Stelo glucose (Wareable): https://www.wareable.com/health-and-wellbeing/oura-glucose-dexcom-stelo-meals-metabolic-health-features-announcement
- Samsung Health Scan Meal and Diet Score (9to5Google, Oct 2026): https://9to5google.com/2026/10/14/samsung-rolling-out-major-health-update-with-sleep-running-coach-meal-scanning/
- Google/Fitbit coach CGM via Health Connect (Google blog 2026): https://blog.google/products-and-platforms/devices/fitbit/fitbit-personal-health-coach-updates-2026/
- Google Health nutrition help page: https://support.google.com/googlehealth/answer/14237210?hl=en
- Apple redesigned Health app (Apple Newsroom, Dec 2026): https://apple.com/newsroom/2026/12/the-redesigned-apple-health-app-is-now-available
- Amazfit Food Log: https://us.amazfit.com/blogs/blog/how-to-use-the-amazfit-food-log
- Company feature baseline: `company-comparison.md` (this folder)

---

## 11. Where the evidence is thin (for the agent's honesty)
1. **Almost all food-group numbers are observational** (FFQs, healthy-user bias). Only a handful of diet RCTs have hard outcomes (PREDIMED, CORDIOPREV, Lyon, salt substitution).
2. **Unprocessed red meat:** weak and inconsistent (Burden of Proof 2-star); processed meat is clearer.
3. **Seed oils:** the old recovered trials conflict with modern biomarker cohorts; no new long-term RCT exists.
4. **CGM-guided eating in healthy people:** no outcome trials; poor same-meal reproducibility.
5. **Personalised nutrition:** RCT benefits are small and funded by the companies selling it (ZOE, DayTwo).
6. **Japanese and Korean diet evidence** is cohort-based; feeding RCTs are tiny (n ≈ 20–30). Kimchi benefits come mostly from lab and small studies.
7. **Blue Zones** longevity records are disputed.
8. **Sleep foods** (kiwi, tart cherry, milk, chamomile): tiny or uncontrolled trials.
9. **Wearable calorie accuracy for strength training, Asian users and women** is understudied. Most validation studies use young Western men on treadmills.
10. **AI photo logging** accuracy for mixed East Asian dishes is poorly validated.
11. **120 g/h carbohydrate**: raises oxidation, but no performance benefit is proven yet.
12. **GLP-1 nutrition strategies** that preserve muscle best: expert consensus, few RCTs.
