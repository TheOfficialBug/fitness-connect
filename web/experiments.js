/* Switchback personal experiments (n-of-1 trials). Pure calculations (window.X), tested in Node.
   Design: days are randomised into "do it" and "normal" in balanced blocks from a seed, so the schedule can be rebuilt.
   Analysis: difference in means between the two kinds of day (log scale for HRV), with a randomisation test that
   re-shuffles labels the same way the schedule was made (within blocks). Exact when small, else 5,000 seeded shuffles.
   The "what studies found" lines quote research/what-helps-interventions.md, with the evidence grade that file gives. */
(function (root) {
const E = root.E;
/* ---------- seeded random numbers (mulberry32) ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;

/* ---------- what you can test ---------- */
const HABITS = {
  caffeine: { name: 'No caffeine after noon', short: 'no caffeine after noon', icon: 'cup', outcome: 'sleep', normal: 'have caffeine as you usually do',
    found: 'In 24 studies, caffeine cut sleep by about 45 minutes. A coffee at least 8.8 hours before bed avoided that.', grade: 'Moderate', src: 'what-helps-interventions.md §5.4' },
  alcohol: { name: 'An alcohol-free evening', short: 'no alcohol this evening', icon: 'glass', outcome: 'hrv', washout: true, normal: 'drink as you usually would, not more',
    found: 'In about 4,000 Finnish workers, even 1 or 2 drinks lowered overnight HRV and raised sleeping heart rate.', grade: 'Strong, for this short-term effect', src: 'what-helps-interventions.md §4.7' },
  bedtime: { name: 'Lights out by 22:30', short: 'lights out by 22:30', icon: 'moon', outcome: 'readiness', normal: 'go to bed when you usually do',
    found: 'Regular sleep timing goes with lower death rates, whatever the length of sleep. Trials of timing alone are lacking.', grade: 'Moderate in observation, weak as a tested change', src: 'what-helps-interventions.md §5.2' },
  breathing: { name: 'Five minutes of slow breathing', short: '5 minutes of slow breathing before bed', icon: 'wave', outcome: 'hrv', normal: 'skip the breathing',
    found: 'Across 223 studies, breathing about 6 times a minute raised HRV during and just after a session. Whether overnight HRV changes is less sure.', grade: 'Strong right after, moderate for lasting change', src: 'what-helps-interventions.md §3.1' },
  walk: { name: 'A 10-minute walk after dinner', short: 'a 10-minute walk after dinner', icon: 'walk', outcome: 'sleep', normal: 'no walk after dinner',
    found: 'Studies measured blood sugar, not sleep: short walks after meals lowered the rise after eating. Its effect on sleep is untested, so yours is a real question.', grade: 'Moderate, for blood sugar', src: 'what-helps-interventions.md §1.6' },
  screens: { name: 'No screens in bed', short: 'no screens in bed', icon: 'phone', outcome: 'sleep', normal: 'use your phone in bed as usual',
    found: 'Nothing tests this directly. In about 88,900 people, brighter nights went with higher death rates, so a dark bedroom is the usual advice.', grade: 'Moderate, observational, and only about light', src: 'what-helps-interventions.md §5.3' },
  dinner: { name: 'Dinner done 3 hours before bed', short: 'finish dinner 3 hours before bed', icon: 'plate', outcome: 'rhr', normal: 'eat when you usually do',
    found: 'Large or late meals within 2 to 3 hours of bed can raise sleeping heart rate and lower HRV.', grade: 'Weak to moderate', src: 'what-helps-interventions.md §4' }
};
/* dir: 1 higher is better, -1 lower is better */
const OUTCOMES = { hrv: ['HRV', 'ms', 1], rhr: ['Resting heart rate', 'bpm', -1], sleep: ['Sleep', 'h', 1], regularity: ['Bedtime drift', 'min', -1], readiness: ['Readiness', '', 1], feel: ['How you feel', '/5', 1] };
const LIMITS = { minDays: 14, minWashoutDays: 21, maxDays: 28, minPerArm: 6, alpha: .05, maybe: .2, adherence: .8, shuffles: 5000, exactMax: 20000 };
const SKIP_TAGS = ['ill', 'injured', 'holiday', 'travel'];

/* ---------- design ---------- */
/* Blocks of `block` periods (2 or 4), half "do", half "normal", each block shuffled. With washout, a period is two days
   of the same kind and the first day after a switch does not count, since the habit may still be acting. */
function design({ habit, outcome, start, days = 20, block = 4, seed = 1, washout } = {}) {
  if (!HABITS[habit]) throw new Error('unknown habit'); outcome = outcome || HABITS[habit].outcome; if (!OUTCOMES[outcome]) throw new Error('unknown outcome');
  block = block === 2 ? 2 : 4; washout = washout == null ? !!HABITS[habit].washout : !!washout;
  days = Math.max(washout ? LIMITS.minWashoutDays : LIMITS.minDays, Math.min(LIMITS.maxDays, Math.round(days)));
  // A washout costs a day at each switch, so draw again until both kinds of day keep enough counted days.
  let best = null; for (let t = 0; t < 200; t++) { const x = draw(days, block, seed + t * 1009, washout), n = counted(x); if (!best || n > best.n) best = { x, n }; if (!washout || n >= LIMITS.minPerArm + 1) break; }
  return { habit, outcome, start, days, block, seed: best.x.seed, washout, plan: best.x.plan, blocks: best.x.blocks };
}
const counted = x => Math.min(...[0, 1].map(k => x.plan.filter((v, i) => v === k && !isWashout(x, i)).length));
function draw(days, block, seed, washout) {
  const r = rng(seed), per = washout ? 2 : 1, plan = [], blocks = []; let b = 0;
  while (plan.length < days) { const half = Array(block / 2).fill(1), lab = shuffle([...half, ...half.map(() => 0)], r); for (const x of lab) for (let k = 0; k < per; k++) { plan.push(x); blocks.push(b); } b++; }
  plan.length = blocks.length = days;
  return { seed, washout, plan, blocks };
}
const dateOf = (x, i) => E.addDays(x.start, i), indexOf = (x, d) => E.diffDays(x.start, d), endOf = x => E.addDays(x.start, x.days - 1);
const todayFor = (x, d) => { const i = indexOf(x, d); return i >= 0 && i < x.days ? { i, doIt: !!x.plan[i], washout: isWashout(x, i), logged: (x.log || {})[d] } : null; };
const isWashout = (x, i) => !!x.washout && i > 0 && x.plan[i] !== x.plan[i - 1];

/* ---------- reading the outcome: from the next morning ---------- */
const hm = s => { const m = String(s || '').match(/[T ](\d\d):(\d\d)/); return m ? +m[1] * 60 + +m[2] : null; };
function value(days, k, d) {
  const n = E.addDays(d, 1), x = days[n] || {};
  if (k === 'readiness') return root.H ? root.H.dayScore(days, n).ready : null;
  if (k === 'regularity') { const t = hm(x.bed); return t == null ? null : t < 720 ? t + 1440 : t; } // minutes after midnight of the evening, drift is taken later
  const v = E.num(x[k]); return v == null || (v <= 0 && (k === 'hrv' || k === 'rhr')) ? null : v;
}
const skipped = (days, d) => [d, E.addDays(d, 1)].some(q => { const x = days[q] || {}; return x.med || SKIP_TAGS.includes(x.tag); });

/* ---------- analysis ---------- */
function analyse(x, days, today) {
  const end = today ? (today < endOf(x) ? E.addDays(today, -1) : endOf(x)) : endOf(x), rows = [], log = x.log || {}; let src = null, device = false;
  for (let i = 0; i < x.days; i++) {
    const d = dateOf(x, i); if (d > end) break; const did = log[d], row = { d, i, doIt: !!x.plan[i], did, block: x.blocks[i] };
    row.ok = did == null ? null : !!did === row.doIt;
    if (isWashout(x, i)) row.skip = 'washout'; else if (skipped(days, d)) row.skip = 'tagged';
    else { const s = (days[E.addDays(d, 1)] || {}).source; if (src == null && s) src = s; if (s && src && s !== src) { row.skip = 'device'; device = true; } else row.v = value(days, x.outcome, d); if (row.v == null && !row.skip) row.skip = 'no reading'; }
    rows.push(row);
  }
  if (x.outcome === 'regularity') { const t = rows.filter(r => r.v != null).map(r => r.v).sort((a, b) => a - b), med = t.length ? t[t.length >> 1] : 0; rows.forEach(r => { if (r.v != null) { r.bed = r.v; r.v = Math.abs(r.v - med); } }); }
  const log1 = x.outcome === 'hrv', f = log1 ? Math.log : v => v, use = rows.filter(r => r.v != null), A = use.filter(r => r.doIt), B = use.filter(r => !r.doIt);
  const answered = rows.filter(r => r.ok != null), adherence = answered.length ? answered.filter(r => r.ok).length / answered.length : null;
  const out = { rows, n: [A.length, B.length], adherence, answered: answered.length, elapsed: rows.length, log: log1, device, finished: !today || today > endOf(x), excluded: rows.filter(r => r.skip && r.skip !== 'no reading').length, missing: rows.filter(r => r.skip === 'no reading').length };
  if (!A.length || !B.length) { const v = out.finished ? 'thin' : 'early'; return { ...out, verdict: v, words: verdictWords(v) }; }
  const mA = mean(A.map(r => f(r.v))), mB = mean(B.map(r => f(r.v))), diff = mA - mB;
  const p = permutation(use.map(r => f(r.v)), use.map(r => r.doIt ? 1 : 0), use.map(r => r.block), x.seed, x.washout ? use.map(r => r.i >> 1) : null);
  const means = log1 ? [Math.exp(mA), Math.exp(mB)] : [mA, mB], pct = log1 ? (Math.exp(diff) - 1) * 100 : null, dir = OUTCOMES[x.outcome][2], better = diff * dir > 0;
  const v = verdict(out.n, p.p, adherence, out.finished);
  return { ...out, means, diff: log1 ? means[0] - means[1] : diff, pct, p: p.p, exact: p.exact, perms: p.count, better, verdict: v, words: verdictWords(v, better) };
}
/* Two-sided randomisation test on the difference in means. Labels are re-dealt within each block, keeping each block's
   count of "do" days, which is how the schedule itself was drawn. `units` names the days that were dealt together (the
   two-day periods of a washout trial): they keep one label between them. */
function permutation(vals, lab, blocks, seed = 1, units) {
  const stat = l => { let a = 0, na = 0, b = 0, nb = 0; for (let i = 0; i < vals.length; i++) if (l[i]) { a += vals[i]; na++; } else { b += vals[i]; nb++; } return na && nb ? a / na - b / nb : 0; };
  const obs = Math.abs(stat(lab)), eps = 1e-12, U = {}; vals.forEach((_, i) => { const u = units ? units[i] : i; (U[u] = U[u] || []).push(i); });
  const groups = {}; for (const u of Object.values(U)) (groups[blocks[u[0]]] = groups[blocks[u[0]]] || []).push(u);
  const G = Object.values(groups).map(ix => ({ ix, lab: ix.map(u => lab[u[0]]), k: ix.reduce((s, u) => s + lab[u[0]], 0) })).filter(g => g.k > 0 && g.k < g.ix.length);
  const deal = (l, u, v) => u.forEach(i => l[i] = v);
  const choose = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return Math.round(c); };
  const total = G.reduce((s, g) => s * choose(g.ix.length, g.k), 1);
  if (total <= LIMITS.exactMax) { // every possible schedule
    const l = lab.slice(), combos = g => { const o = []; const rec = (s, pick) => { if (pick.length === g.k) return o.push(pick.slice()); for (let i = s; i < g.ix.length; i++) { pick.push(g.ix[i]); rec(i + 1, pick); pick.pop(); } }; rec(0, []); return o; };
    const C = G.map(combos); let hit = 0, count = 0;
    const walk = j => { if (j === G.length) { count++; if (Math.abs(stat(l)) >= obs - eps) hit++; return; } for (const c of C[j]) { G[j].ix.forEach(u => deal(l, u, 0)); c.forEach(u => deal(l, u, 1)); walk(j + 1); } };
    walk(0); return { p: hit / count, exact: true, count };
  }
  const r = rng(seed * 7919 + 13), l = lab.slice(); let hit = 0;
  for (let s = 0; s < LIMITS.shuffles; s++) { for (const g of G) { const sh = shuffle(g.lab.slice(), r); g.ix.forEach((u, k) => deal(l, u, sh[k])); } if (Math.abs(stat(l)) >= obs - eps) hit++; }
  return { p: (hit + 1) / (LIMITS.shuffles + 1), exact: false, count: LIMITS.shuffles };
}
function verdict(n, p, adherence, finished) {
  const enough = Math.min(...n) >= LIMITS.minPerArm;
  if (!enough) return finished ? 'thin' : 'early';
  if (p < LIMITS.alpha && (adherence == null || adherence >= LIMITS.adherence)) return 'clear';
  if (p < LIMITS.maybe || (p < LIMITS.alpha && adherence < LIMITS.adherence)) return 'maybe';
  return finished ? 'none' : 'early';
}
function verdictWords(v, better) {
  return { early: ['Too early to tell', 'Keep going. Each kind of day needs at least ' + LIMITS.minPerArm + ' mornings.'],
    clear: ['Clear change', better ? 'Your numbers were better on “do it” days, more than chance would explain.' : 'Your numbers were worse on “do it” days, more than chance would explain.'],
    thin: ['Not enough mornings', 'The trial ended with fewer than ' + LIMITS.minPerArm + ' counted mornings on one side, so it can’t say either way.'],
    maybe: ['Maybe, run it longer', 'There’s a hint of a difference, but not enough days to be sure. Another two weeks would tell you more.'],
    none: ['No clear change', 'The two kinds of day looked alike. If there is an effect, it’s smaller than your normal day-to-day swing.'] }[v];
}
const CAVEATS = ['One trial can still mislead: a stressful week or a cold can land on one kind of day by chance.', 'Keep the same watch or ring for the whole trial. A new device shifts readings by itself, so days after a switch are left out.', 'Days marked ill, injured or holiday, and days a medicine changed, don’t count.'];

/* ---------- a finished and a running trial, for the made-up athlete ---------- */
function sampleTrials(days, today) {
  const a = design({ habit: 'alcohol', start: E.addDays(today, -40), days: 24, seed: 7 }), b = design({ habit: 'walk', start: E.addDays(today, -9), days: 20, block: 2, seed: 11 });
  const r = rng(99), logA = {}, logB = {};
  for (let i = 0; i < a.days; i++) { const d = dateOf(a, i), n = E.addDays(d, 1), x = days[n], did = r() < .92 ? a.plan[i] : 1 - a.plan[i]; logA[d] = did; const y = days[d]; if (y) y.drinks = did ? 0 : 2; if (x && x.hrv) { x.hrv = Math.round(x.hrv + (did ? 4 : -3) + (r() - .5) * 2); x.rhr = Math.round(x.rhr + (did ? -1 : 1)); } }
  for (let i = 0; i < 9; i++) { const d = dateOf(b, i), n = E.addDays(d, 1), x = days[n]; if (i !== 4) logB[d] = b.plan[i]; if (x && x.sleep && b.plan[i]) x.sleep = +(x.sleep + .15 + r() * .2).toFixed(2); }
  return [{ ...a, id: 'x-alcohol', status: 'done', log: logA, created: a.start }, { ...b, id: 'x-walk', status: 'running', log: logB, created: b.start }];
}
root.X = { rng, HABITS, OUTCOMES, LIMITS, SKIP_TAGS, CAVEATS, design, dateOf, endOf, todayFor, isWashout, value, analyse, permutation, verdict, sampleTrials };
})(typeof window !== 'undefined' ? window : globalThis);
