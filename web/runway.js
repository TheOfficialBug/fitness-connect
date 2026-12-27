/* Switchback fitness runway: where your VO2 max is heading, and which everyday tasks it keeps within easy reach.
   Pure calculations (window.RW), tested in Node. See docs/METHODS.md, "Fitness runway".
   - Shape of the decline: Jackson et al. 2009 (Aerobics Center Longitudinal Study), Table 3, lifestyle-adjusted
     change per decade in METs for the 40s to 70s, placed at each decade's middle. Under 45 uses the 40s rate. The 80s
     carry the same step up again, which is our own extension.
   - Task costs: 2024 Adult Compendium of Physical Activities (METs, codes kept below).
   - Comfortable means at or under 63 % of VO2 reserve (top of moderate), possible means at or under 90 %
     (top of vigorous), from the ACSM classification in Garber et al. 2011.
   - Independence line: 18 ml/kg/min for men and 15 for women (Shephard 2009).
   - Training gain: about +5 ml/kg/min in training studies of adults aged 18 to 45 (Milanovic 2015). */
(function (root) {
const TASKS = [
  { k: 'flat', name: 'Carry shopping on the flat', met: 3.5, code: '05054' },
  { k: 'hill', name: 'Walk up a steep hill', met: 5.0, code: '17032' },
  { k: 'stairs', name: 'Carry shopping upstairs', met: 5.3, code: '05056' },
  { k: 'hike', name: 'Hike cross-country', met: 6.0, code: '17080' },
  { k: 'bike', name: 'Cycle at a moderate pace', met: 7.0, code: '01016' },
  { k: 'pack', name: 'Hike with a daypack', met: 7.8, code: '17012' }
];
const COMFY = .63, HARD = .9, END = 90, STEP = .25, TRAIN_MAX = 6;
const DEC = { m: [-.30, -.73, -1.16, -1.59], f: [-.29, -.59, -.89, -1.18] }, PAI = { f: 1.22, m: 1.48 }; // PAI 4 vs none, METs (Jackson 2009)
/* the VO2 max a task needs before it sits at a given share of your reserve */
const need = (met, share) => 3.5 + (met * 3.5 - 3.5) / share;
const independence = sex => sex === 'm' ? 18 : sex === 'f' ? 15 : 16.5;
/* ml/kg/min per year at an age. Never a gain from ageing alone. */
const rate = (age, d) => { const x = (age - 45) / 10; if (x <= 0) return d[0]; const i = Math.min(2, Math.floor(x)); return d[i] + (d[i + 1] - d[i]) * (x - i); };
const slope = (age, sex) => (sex === 'm' || sex === 'f' ? rate(age, DEC[sex]) : (rate(age, DEC.m) + rate(age, DEC.f)) / 2) * .35;
const ease = (t, span) => t >= span ? 1 : t <= 0 ? 0 : 1 - (1 - t / span) ** 2;
/* one path from now to END. shift: change in ml/kg/min reached after `over` years. */
function path(v0, age, sex, shift = 0, over = .5) {
  const p = []; let base = v0;
  for (let a = age, t = 0; a <= END + 1e-9; a += STEP, t += STEP) { if (t) base += slope(a - STEP / 2, sex) * STEP; p.push({ age: +a.toFixed(2), v: Math.max(5, base + shift * ease(t, over)) }); }
  return p;
}
/* when a path is at or above a level: from (null if never) and to (null if still above at END) */
const span = (p, level) => { const i = p.findIndex(x => x.v >= level); if (i < 0) return { from: null, to: null }; const r = below(p.slice(i), level); return { from: p[i].age, to: r }; };
/* first age at which a path drops below a level, or null if it never does before END */
const below = (p, level) => { if (p[0].v < level) return p[0].age; for (let i = 1; i < p.length; i++) if (p[i].v < level) { const a = p[i - 1], b = p[i]; return +(a.age + (b.age - a.age) * (a.v - level) / (a.v - b.v)).toFixed(1); } return null; };
/* active: minutes a week, hard ones counted double. How much of the 'stopped' drop applies to you. */
function plan({ vo2, age, sex, active = 150, gain = 0, margin = 0 }) {
  if (!(vo2 > 5) || !(age >= 18) || age >= END) return null;
  const g = Math.max(0, Math.min(TRAIN_MAX, +gain || 0)), drop = -Math.min(1, Math.max(0, active) / 300) * (PAI[sex] ?? (PAI.f + PAI.m) / 2) * 3.5;
  const P = { same: path(vo2, age, sex), stop: path(vo2, age, sex, drop, 1), train: path(vo2, age, sex, g, .5) }, ind = independence(sex);
  const tasks = TASKS.map(t => { const c = need(t.met, COMFY), h = need(t.met, HARD); return { ...t, comfy: c, hard: h, now: vo2 >= c ? 'easy' : vo2 >= h ? 'hard' : 'out', span: { same: span(P.same, c), stop: span(P.stop, c), train: span(P.train, c) } }; });
  return { v0: vo2, age, sex, gain: g, drop, margin, paths: P, tasks, ind, indUntil: { same: below(P.same, ind), stop: below(P.stop, ind), train: below(P.train, ind) }, end: END };
}
/* the hardest task that is comfortable now, with how long it stays that way */
const headline = r => { const ok = r.tasks.filter(t => t.now === 'easy'); return ok.length ? ok[ok.length - 1] : null; };
root.RW = { TASKS, COMFY, HARD, END, TRAIN_MAX, need, slope, path, below, span, plan, headline, independence };
})(typeof window === 'undefined' ? globalThis : window);
