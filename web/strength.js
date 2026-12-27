/* Switchback strength: logged sets -> estimated one-rep max (1RM) -> a trend over months and years. Pure calculations (window.ST), tested in Node.
   Estimate: Epley, 1RM = kg x (1 + reps / 30). A single rep counts as its own weight. Sets of more than 10 reps are kept in the log
   but not used for estimates, because rep-based predictions lose accuracy past about 10 reps (Mayhew et al. 2008).
   Trend: the best estimate in each week, then a Theil-Sen slope on the log of those bests, so a few odd weeks can't swing it.
   Power: not estimated. The sit-to-stand power formula needs body mass, height and chair height, and the profile has none of them,
   so the 30-second chair stand is trended as a count only. See docs/METHODS.md. */
(function (root) {
const E = root.E;
const LIFTS = ['Back squat', 'Deadlift', 'Bench press', 'Overhead press', 'Front squat', 'Romanian deadlift', 'Trap bar deadlift', 'Barbell row', 'Pull-up', 'Hip thrust', 'Leg press', 'Split squat', 'Dumbbell press', 'Push-up'];
const MAIN = ['Back squat', 'Deadlift', 'Bench press', 'Overhead press'];
const MAX_REPS = 10, MAX_KG = 500;
const key = ex => String(ex || '').trim().replace(/\s+/g, ' ').toLowerCase();
/* Find the usual spelling for an exercise name, so "back squat " and "Back Squat" land on the same line. */
const nameOf = ex => { const k = key(ex); return LIFTS.find(l => key(l) === k) || String(ex || '').trim().replace(/\s+/g, ' '); };
/* A set the app can trust, or null. Weight in kg (0 allowed for bodyweight moves), whole reps from 1 to 100. */
function cleanSet(x) {
  if (!x || typeof x !== 'object') return null; const ex = nameOf(x.ex), kg = Number(x.kg), reps = Number(x.reps);
  if (!ex || ex.length > 40 || !isFinite(kg) || kg < 0 || kg > MAX_KG || !Number.isInteger(reps) || reps < 1 || reps > 100) return null;
  const o = { ex, kg: Math.round(kg * 100) / 100, reps }; const rir = Number(x.rir); if (x.rir != null && x.rir !== '' && Number.isInteger(rir) && rir >= 0 && rir <= 10) o.rir = rir; return o;
}
/* Epley. null when it can't be estimated: no weight, or more than 10 reps. */
function e1rm(kg, reps) { kg = Number(kg); reps = Number(reps); if (!(kg > 0) || !Number.isInteger(reps) || reps < 1 || reps > MAX_REPS) return null; return reps === 1 ? kg : kg * (1 + reps / 30); }
const sets = s => (s && s.kind !== 'planned' && Array.isArray(s.sets) ? s.sets.map(cleanSet).filter(Boolean) : []);
/* Best estimate per exercise per week (weeks start Monday). Returns { name: [{ week, date, v, kg, reps }] } oldest first. */
function weekly(sessions, today) {
  const by = {}; for (const s of sessions || []) { if (!s || !/^\d{4}-\d\d-\d\d$/.test(s.date || '') || (today && s.date > today)) continue; for (const x of sets(s)) { const v = e1rm(x.kg, x.reps); if (v == null) continue; const wk = E.monday(s.date), m = by[x.ex] || (by[x.ex] = {}); if (!m[wk] || v > m[wk].v) m[wk] = { week: wk, date: s.date, v, kg: x.kg, reps: x.reps }; } }
  const o = {}; for (const ex in by) o[ex] = Object.values(by[ex]).sort((a, b) => a.week < b.week ? -1 : 1); return o;
}
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 : null; };
/* Theil-Sen: the median of all pairwise slopes. Robust to up to about 29% odd points. */
function theilSen(xs, ys) {
  const sl = []; for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) if (xs[j] !== xs[i]) sl.push((ys[j] - ys[i]) / (xs[j] - xs[i]));
  if (!sl.length) return null; const b = median(sl), a = median(xs.map((x, i) => ys[i] - b * x)); return { a, b };
}
/* Change per year from weekly bests. Needs at least 6 weeks spread over at least 90 days, else it says what's missing. */
function trend(points, minWeeks = 6, minDays = 90) {
  const p = (points || []).filter(x => x && x.v > 0 && /^\d{4}-\d\d-\d\d$/.test(x.week || x.date || '')); if (p.length < minWeeks) return { need: 'weeks', n: p.length };
  const d0 = p[0].week || p[0].date, xs = p.map(x => E.diffDays(d0, x.week || x.date)), span = xs[xs.length - 1] - xs[0]; if (span < minDays) return { need: 'span', n: p.length, span };
  const f = theilSen(xs, p.map(x => Math.log(x.v))); if (!f) return { need: 'span', n: p.length, span };
  return { n: p.length, span, perYear: Math.exp(f.b * 365.25) - 1, at: d => Math.exp(f.a + f.b * E.diffDays(d0, d)) };
}
/* One line per exercise: best ever, best of the last 8 weeks, that as a share of the best, and the yearly change. */
function summary(sessions, today) {
  const w = weekly(sessions, today), o = [];
  for (const ex in w) { const p = w[ex], best = p.reduce((a, x) => x.v > a.v ? x : a, p[0]), from = E.addDays(today, -56), rec = p.filter(x => x.date >= from), recent = rec.length ? rec.reduce((a, x) => x.v > a.v ? x : a, rec[0]) : null;
    o.push({ ex, main: MAIN.includes(ex), points: p, best, recent, ofBest: recent ? recent.v / best.v : null, trend: trend(p), first: p[0].date, last: p[p.length - 1].date }); }
  return o.sort((a, b) => (b.main - a.main) || (MAIN.indexOf(a.ex) - MAIN.indexOf(b.ex)) || b.points.length - a.points.length);
}
/* Typical yearly strength change by age, from research/aging-science-healthspan.md section 2.3 (Mitchell et al. 2012).
   Only the rate near age 75 is published there, so younger ages get words, not a number. */
function typical(age, sex) {
  if (age == null || !isFinite(age)) return { say: 'Strength usually holds into midlife, then drifts down a little each year. Training slows that at any age.' };
  if (age < 50) return { say: 'At your age strength usually holds steady, and training can still raise it year on year.' };
  if (age < 70) return { say: 'From around 50, strength tends to slip a little each year, and power (strength done fast) slips sooner. Lifting slows both.' };
  const r = sex === 'm' ? [3, 4] : sex === 'f' ? [2.5, 3] : [2.5, 4]; return { lo: r[0], hi: r[1], say: `Around 75, people who don't train typically lose ${r[0]} to ${r[1]}% of their strength a year. Lifting can hold that off.` };
}
/* 30-second chair stand results over time, from the daily log (days[date].chair). */
function chairs(days) { return Object.keys(days || {}).sort().map(d => ({ date: d, v: Number(days[d] && days[d].chair) })).filter(x => Number.isInteger(x.v) && x.v >= 0 && x.v <= 60); }
const plateKg = v => Math.round(v * 2) / 2;
root.ST = { LIFTS, MAIN, MAX_REPS, key, nameOf, cleanSet, e1rm, sets, weekly, theilSen, trend, summary, typical, chairs, plateKg, power: null };
})(typeof window !== 'undefined' ? window : globalThis);
