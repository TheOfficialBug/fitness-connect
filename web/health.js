/* Switchback health: personal baselines, alerts and Body age. Pure calculations (window.H), tested in Node.
   Body age is Switchback's own open estimate. It is not WHOOP Age, Garmin fitness age or a clinical biological age.
   Method: published mortality hazard ratios -> years, using the rule that adult death risk doubles about every 8 years
   (years = 8 * log2(HR)). Overlapping inputs are scaled down by "keep", which is a judgement, not a published number. */
(function (root) {
const E = root.E, num = E.num, mean = E.mean;
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 : null; };
/* HRV and resting heart rate can't be zero or less. Watches send such values for a missed reading, so skip them. */
const read = (x, k) => { const v = num(x && x[k]); return v != null && v <= 0 && (k === 'hrv' || k === 'rhr') ? null : v; };
const vals = (days, k, from, to) => { const o = []; for (let d = from; d <= to; d = E.addDays(d, 1)) { const v = read(days[d], k); if (v != null) o.push(v); } return o; };
/* dir: 1 higher is better, -1 lower is better, 0 either way matters */
const METRICS = {
  hrv: ['HRV', 'ms', 1, 3, 0], rhr: ['Resting heart rate', 'bpm', -1, 1.5, 0], spo2: ['Blood oxygen', '%', 1, 1, 0], resp: ['Breathing rate', '/min', -1, .5, 1],
  sleep: ['Sleep', 'h', 1, .4, 1], vo2: ['VO₂ max', '', 1, .8, 1], stress: ['Stress', '', -1, 4, 0], battery: ['Body Battery peak', '', 1, 6, 0], steps: ['Steps', '', 1, 1200, 0]
};
/* Six weeks before the date. A new device or a changed medicine starts a new baseline, because both shift readings by
   themselves. HRV is compared on a log scale, which is how sports science handles its lopsided spread. */
function baseline(days, k, date) {
  const src = (days[date] || {}).source, a = [], log = k === 'hrv', f = log ? Math.log : x => x, g = log ? Math.exp : x => x; let from = E.addDays(date, -42), med = null;
  for (let d = from; d <= date; d = E.addDays(d, 1)) if (days[d] && days[d].med) med = d; if (med) from = med;
  for (let d = from; d < date; d = E.addDays(d, 1)) { const x = days[d], v = read(x, k); if (v != null && x.source === src) a.push(f(v)); }
  if (a.length < 14) return { n: a.length, med }; const m = median(a), sd = Math.max(log ? .06 : METRICS[k][3], 1.4826 * median(a.map(x => Math.abs(x - m))));
  return { n: a.length, m: g(m), lo: g(m - 1.5 * sd), hi: g(m + 1.5 * sd), z: v => (f(v) - m) / sd };
}
function reading(days, k, today) { // newest value from the last three days
  for (let i = 0; i < 3; i++) { const d = E.addDays(today, -i), v = read(days[d], k); if (v != null) { const b = baseline(days, k, d), z = b.m == null ? null : b.z(v); return { v, date: d, ...b, z, state: z == null ? 'learning' : Math.abs(z) <= 1.5 ? 'normal' : (z > 0) === (METRICS[k][2] > 0) ? 'better' : 'worse' }; } } return null;
}

/* ---------- sleep timing ---------- */
const mins = s => { const m = String(s || '').match(/^(\d{4}-\d\d-\d\d)[T ](\d\d):(\d\d)/); return m ? { d: m[1], t: +m[2] * 60 + +m[3] } : null; };
function night(day, date) { const b = mins(day && day.bed), w = mins(day && day.wake); if (!b || !w) return null; const s = E.diffDays(date, b.d) * 1440 + b.t, e = E.diffDays(date, w.d) * 1440 + w.t; return e > s && e - s < 1200 ? [s, e] : null; }
/* Chance of being in the same state (asleep or awake) at the same clock time on consecutive days, scaled so 100 is identical.
   Uses bed and wake times only, so it can't see waking in the night and reads a little higher than research versions. */
function regularity(days, from, to) {
  let same = 0, n = 0; for (let d = from; d < to; d = E.addDays(d, 1)) { const a = night(days[d], d), b = night(days[E.addDays(d, 1)], E.addDays(d, 1)); if (!a || !b) continue; for (let t = -360; t < 1080; t += 5) { if ((t >= a[0] && t < a[1]) === (t >= b[0] && t < b[1])) same++; n++; } }
  return n >= 288 * 6 ? { v: 200 * (same / n - .5), n: n / 288 } : null;
}

/* ---------- Body age ---------- */
const NORM = { m: [48, 42.4, 37.8, 32.6, 28.2, 24.4], f: [37.6, 30.2, 26.7, 23.4, 20, 18.3] };
const lerp = (x, pts) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return b[1] + (a[1] - b[1]) * (b[0] - x) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
const expected = (age, sex) => { const f = s => lerp(age, NORM[s].map((v, i) => [25 + i * 10, v])); return sex === 'm' || sex === 'f' ? f(sex) : (f('m') + f('f')) / 2; };
const L = Math.log, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), YEARS = 8 / Math.LN2;
const stepRisk = s => lerp(s, [[2000, 0], [4000, L(.64)], [7000, L(.53)], [10000, L(.52)]]), activeRisk = m => lerp(m, [[0, 0], [75, L(.8)], [225, L(.69)], [375, L(.63)], [600, L(.61)]]);
// fully adjusted hazard ratios by quintile (Windred 2024), placed at each quintile's middle
const regularRisk = v => lerp(v, [[65, 0], [75.1, L(.8)], [80.9, L(.75)], [85.2, L(.72)], [90, L(.7)]]);
const FACTORS = {
  vo2: { name: 'VO₂ max', unit: '', keep: 1, lim: [15, 80, .5], why: 'compared with the middle of your age group', risk: (v, a) => -L(1 / .89) * clamp((v - a.expected) / 3.5, -5, 5) },
  rhr: { name: 'Resting heart rate', unit: 'bpm', keep: .6, lim: [38, 100, 1], why: 'compared with 60 bpm', risk: v => L(1.09) * (clamp(v, 45, 100) - 60) / 10 },
  sleep: { name: 'Hours asleep', unit: 'h', keep: .8, lim: [4, 10, .1], why: 'compared with 7 to 8 hours', risk: v => v < 7 ? L(1.06) * (7 - v) : v > 8 ? L(1.13) * (v - 8) : 0 },
  regular: { name: 'Sleep timing', unit: '/100', keep: .8, lim: [40, 100, 1], why: 'compared with a regularity of 81', risk: v => regularRisk(v) - regularRisk(80.9) },
  steps: { name: 'Daily steps', unit: '', keep: .5, lim: [1000, 16000, 250], why: 'compared with 7,000 a day', risk: v => stepRisk(v) - stepRisk(7000) },
  active: { name: 'Active minutes a week', unit: 'min', keep: .6, lim: [0, 900, 10], why: 'compared with 225, hard minutes counting double', risk: v => activeRisk(v) - activeRisk(225) },
  strength: { name: 'Strength a week', unit: 'min', keep: .6, lim: [0, 180, 5], why: 'compared with 40 minutes', risk: v => L(1 / .83) * (1 - clamp(v, 0, 40) / 40) }
};
const yearsFor = (k, v, ctx) => FACTORS[k].risk(v, ctx) * FACTORS[k].keep * YEARS;
function inputs(days, sessions, today, span) {
  const from = E.addDays(today, 1 - span), o = {}, need = Math.min(14, span / 2);
  for (const k of ['rhr', 'sleep', 'steps']) { const a = vals(days, k, from, k === 'steps' ? E.addDays(today, -1) : today); if (a.length >= need) o[k] = mean(a); } // today's steps aren't finished
  const v = vals(days, 'vo2', from, today); if (v.length) o.vo2 = mean(v.slice(-30));
  const r = regularity(days, from, today); if (r) o.regular = clamp(r.v, 0, 100);
  const act = []; for (let d = from; d < today; d = E.addDays(d, 1)) { const x = days[d]; if (x && (num(x.mod) != null || num(x.vig) != null)) act.push((num(x.mod) || 0) + 2 * (num(x.vig) || 0)); }
  const S = sessions.filter(s => s.kind === 'done' && s.date >= from && s.date <= today), first = sessions.filter(s => s.kind === 'done').reduce((a, s) => s.date < a ? s.date : a, today), wk = Math.max(1, Math.min(span, E.diffDays(first, today) + 1) / 7);
  if (act.length >= need) o.active = mean(act) * 7; else if (S.length >= 4) o.active = S.filter(s => s.sport !== 'strength').reduce((a, s) => a + (+s.min || 0), 0) / wk;
  if (S.length >= 4) o.strength = S.filter(s => s.sport === 'strength').reduce((a, s) => a + (+s.min || 0), 0) / wk;
  return o;
}
function estimate(inp, age, sex) { const ctx = { expected: expected(age, sex) }, f = Object.keys(FACTORS).filter(k => inp[k] != null).map(k => ({ k, v: inp[k], years: yearsFor(k, inp[k], ctx) })), raw = f.reduce((a, x) => a + x.years, 0); return { factors: f, diff: clamp(raw, -15, 15), age: Math.max(18, age + clamp(raw, -15, 15)) }; }
function bodyAge(days, sessions, profile, today) {
  const y = num(profile.birthYear), age = y ? +today.slice(0, 4) + (+today.slice(5, 7) - .5) / 12 - y - .5 : null; if (!age) return { need: 'birth' }; if (age < 18.5) return { need: 'adult' };
  const long = inputs(days, sessions, today, 180), n = Object.keys(long).length, d = vals(days, 'rhr', E.addDays(today, -180), today).length; if (n < 4 || d < 21) return { need: 'data', have: d, inputs: n };
  const e = estimate(long, age, profile.sex), s = inputs(days, sessions, today, 30), both = Object.keys(s).filter(k => long[k] != null), pick = o => Object.fromEntries(both.map(k => [k, o[k]]));
  return { ...e, real: age, inputs: long, missing: Object.keys(FACTORS).filter(k => long[k] == null), expected: expected(age, profile.sex), heading: both.length >= 4 ? estimate(pick(s), age, profile.sex).diff - estimate(pick(long), age, profile.sex).diff : null };
}

/* ---------- long runs ----------
   One run more than 10 % longer than the longest of the past 30 days went with more overuse injuries (Frandsen 2025). */
function runGuide(sessions, date, planned) {
  const from = E.addDays(date, -30), r = sessions.filter(s => s.sport === 'run' && (s.kind === 'done' || planned) && s.date >= from && s.date < date).map(s => num(s.km) || (planned && E.runKm(s, planned))).filter(k => k >= .5);
  if (r.length < 3) return null; const longest = Math.max(...r); return { longest, limit: longest * 1.1 };
}
/* ---------- alerts ---------- */
function alerts(days, sessions, profile, today, load, usual = []) { // usual: signals cycle.js found normal for this part of the cycle
  const out = [], add = (level, title, text) => out.push({ level, title, text }), R = {}; for (const k in METRICS) R[k] = reading(days, k, today);
  const ago = n => E.addDays(today, -n), f1 = v => (+v).toFixed(1);
  const sick = [['hrv', -1, 'HRV is low'], ['rhr', 1, 'resting heart rate is up'], ['resp', 1, 'breathing is faster'], ['spo2', -1, 'blood oxygen is down']].filter(([k, d]) => !usual.includes(k) && R[k] && R[k].z != null && R[k].z * d > 1.5 && R[k].date >= ago(1));
  if (sick.length >= 2) add(sick.length > 2 ? 'high' : 'watch', 'Several signals moved together', 'Your ' + sick.map(s => s[2]).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', all against your own normal. ' + (num((days[ago(1)] || {}).drinks) > 0 ? 'You logged drinks yesterday, which often does this and can linger. If you feel unwell, treat it as more than that.' : 'This can come before an illness, and also after alcohol, a hot room, travel or hard training.') + ' Go easy today.');
  else for (const [k, d, t] of sick) if (Math.abs(R[k].z) > 2.5) add('watch', 'Your ' + t, `${f1(R[k].v)} ${METRICS[k][1]} against a usual ${f1(R[k].m)}. One reading alone often settles by the next day.`);
  const low = [0, 1, 2, 3, 4].map(i => { const v = read(days[ago(i)], 'hrv'), b = baseline(days, 'hrv', ago(i)); return v != null && b.m != null ? b.z(v) < -1 : null; }).filter(x => x != null);
  if (!usual.includes('hrv') && low.length >= 4 && low.filter(Boolean).length >= 4) add('watch', 'HRV has been low for days', 'At least four of your last five nights sat below your usual range. Look at sleep, stress and training load together.');
  const ox = vals(days, 'spo2', ago(6), today); if (ox.filter(v => v < 90).length >= 2) add('high', 'Low overnight oxygen on several nights', 'At least two nights this week averaged under 90%. A loose watch and altitude both cause this, and wrist sensors aren’t medical devices. If it keeps happening, or you feel breathless, talk to a clinician.');
  if (R.rhr && R.rhr.v >= 100) add('high', 'Resting heart rate is over 100', 'If you’re at rest and this continues, contact a clinician. Get urgent help for chest pain, fainting or trouble breathing.');
  const sl = vals(days, 'sleep', ago(6), today); if (sl.length >= 5 && mean(sl) < 6) add('watch', 'Short on sleep this week', `You’ve averaged ${f1(mean(sl))} hours. An earlier night will do more for you than another hard session.`);
  const L7 = sessions.filter(s => s.kind === 'done' && s.date > ago(7) && s.date <= today).reduce((a, s) => a + load(s), 0), L28 = sessions.filter(s => s.kind === 'done' && s.date > ago(35) && s.date <= ago(7)), old = L28.reduce((a, s) => a + load(s), 0) / 4; if (L28.length >= 6 && old > 60 && L7 > old * 1.5) add('info', 'Training jumped this week', `Your last seven days hold ${Math.round((L7 / old - 1) * 100)}% more load than your usual recent week. Expect to feel it. For injuries, one much longer run matters more than a big week.`);
  const run = [ago(1), today].flatMap(d => sessions.filter(s => s.kind === 'done' && s.sport === 'run' && s.date === d && num(s.km)).map(s => ({ km: num(s.km), g: runGuide(sessions, d) }))).filter(r => r.g && r.km > r.g.limit).sort((a, b) => b.km / b.g.longest - a.km / a.g.longest)[0];
  if (run) add('watch', 'That run was a big step up', `At ${f1(run.km)} km it was ${Math.round((run.km / run.g.longest - 1) * 100)}% longer than your longest in the 30 days before. Among 5,205 runners, steps of more than 10% went with more overuse injuries. Keep the next few short and easy.`);
  if (baseline(days, 'rhr', today).med && baseline(days, 'rhr', today).m == null) add('info', 'Learning your new normal', 'You noted a medicine change. Many medicines shift heart rate and HRV by themselves, so earlier days no longer count. This takes about two weeks.');
  const va = vals(days, 'vo2', ago(9), today), vb = vals(days, 'vo2', ago(60), ago(30)); if (va.length && vb.length >= 3 && mean(va) < mean(vb) - 2) add('watch', 'VO₂ max has slipped', `Down ${f1(mean(vb) - mean(va))} over about a month. Watches estimate this, so heat, hills and time off can all pull it down.`);
  const last = Object.keys(days).filter(d => d <= today && ['hrv', 'rhr', 'sleep', 'steps'].some(k => num(days[d][k]) != null)).sort().pop(); if (last && E.diffDays(last, today) >= 2) add('info', 'No fresh health data', `The newest reading is from ${E.diffDays(last, today)} days ago, so alerts may be out of date.`);
  return out.sort((a, b) => ['high', 'watch', 'info'].indexOf(a.level) - ['high', 'watch', 'info'].indexOf(b.level));
}
/* ---------- one day at a glance ----------
   Ready: 70 is your normal. HRV 40 %, resting heart rate 30 %, sleep 20 %, breathing 10 %, each as distance from your own baseline. */
const PARTS = { hrv: .4, rhr: .3, sleep: .2, resp: .1 };
function dayScore(days, d) {
  const x = days[d] || {}, parts = []; let s = 0, w = 0;
  for (const k in PARTS) { const v = read(x, k), b = v == null ? {} : baseline(days, k, d); if (b.m == null) continue; const z = clamp(b.z(v) * METRICS[k][2], -3, 3); parts.push({ k, v, usual: b.m, pull: 13 * PARTS[k] * z }); s += PARTS[k] * z; w += PARTS[k]; }
  const ready = parts.length >= 2 ? Math.round(clamp(70 + 13 * s / w, 4, 99)) : null, ill = x.tag === 'ill' || x.tag === 'injured';
  return { ready, parts: parts.map(q => ({ ...q, pull: q.pull / w })), ill, sleep: num(x.score) != null ? Math.round(x.score) : num(x.sleep) != null ? Math.round(clamp(x.sleep / 8 * 100, 0, 100)) : null, mood: ill ? 'stop' : ready == null ? null : ready < 45 ? 'ease' : ready < 62 ? 'steady' : 'push' };
}
const room = (mood, fit) => { const f = Math.max(20, fit), [lo, hi] = { stop: [0, .2], ease: [0, .6], steady: [.4, 1], push: [.7, 1.5] }[mood] || [.4, 1.2]; return { lo: Math.round(f * lo), hi: Math.max(5, Math.round(f * hi)) }; };
/* ---------- patterns: does one habit go with a different reading? ----------
   Splits up to 120 days at the middle value of the habit and compares the two averages. "clear" needs 12 days a side
   and a gap of at least 2.5 standard errors. It shows what goes together, never what causes what. */
const CAUSES = { load: (days, l, d) => l[E.addDays(d, -1)] || 0, bed: (days, l, d) => { const n = night(days[d], d); return n && n[0]; }, sleep: (days, l, d) => num((days[d] || {}).sleep), steps: (days, l, d) => num((days[E.addDays(d, -1)] || {}).steps), drinks: (days, l, d) => num((days[E.addDays(d, -1)] || {}).drinks) };
function pattern(days, loads, x, y, today) {
  if (x === y) return null; const p = [], first = Object.keys(loads).sort()[0], src = (days[today] || {}).source;
  for (let i = 119; i >= 0; i--) { const d = E.addDays(today, -i), v = days[d], b = num(v && v[y]), a = v && CAUSES[x](days, loads, d); if (b == null || a == null || v.source !== src || (x === 'load' && !(first < d))) continue; p.push({ d, x: a, y: b }); }
  const cut = median(p.map(q => q.x)), lo = p.filter(q => q.x <= cut), hi = p.filter(q => q.x > cut); if (lo.length < 12 || hi.length < 12) return { n: p.length, need: true };
  const s = g => { const a = g.map(q => q.y), m = mean(a); return { m, n: a.length, v: a.reduce((t, q) => t + (q - m) ** 2, 0) / (a.length - 1) }; }, a = s(lo), b = s(hi), se = Math.sqrt(a.v / a.n + b.v / b.n), t = se ? (b.m - a.m) / se : 0;
  return { pts: p, cut, lo: a.m, hi: b.m, n: p.length, t, clear: Math.abs(t) >= 2.5 };
}
root.H = { runGuide, VO2_MARGIN: 4 / 3.5 * L(1 / .89) * YEARS, pattern, CAUSES, dayScore, room,  METRICS, FACTORS, median, vals, baseline, reading, night, regularity, expected, yearsFor, inputs, estimate, bodyAge, alerts };
})(typeof window === 'undefined' ? globalThis : window);
