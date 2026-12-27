/* Switchback sleep: the night's timeline, HRV beside it, and what tends to go with what. Pure calculations (window.SL).
   A day record can carry two extra things, both in minutes from that day's midnight (the evening before is negative):
     stages: { s: [[startMinute, code], ...], e: endMinute }   codes follow Garmin's FIT file
     hrvn:   [[minute, ms], ...]                               HRV readings through the night */
(function (root) {
const E = root.E, num = E.num;
/* top to bottom, the way a hypnogram is drawn. Stage colors follow WHOOP's sleep screen, at the owner's request. */
const STAGES = [{ c: 1, k: 'awake', name: 'Awake', color: '#c7c9cb' }, { c: 4, k: 'rem', name: 'REM', color: '#a75ae6' }, { c: 2, k: 'light', name: 'Light', color: '#a1a0e9' }, { c: 3, k: 'deep', name: 'Deep', color: '#f293f6' }];
const NEED = 7; // hours; adults, AASM and Sleep Research Society consensus (Watson 2015)
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 : null; };
const mean = a => a.length ? a.reduce((p, x) => p + x, 0) / a.length : null;
const okMin = m => Number.isFinite(m) && m > -1440 && m < 2160;

function cleanStages(x) {
  if (!x || !Array.isArray(x.s) || !okMin(x.e)) return null;
  const s = x.s.filter(p => Array.isArray(p) && okMin(p[0]) && [0, 1, 2, 3, 4].includes(p[1]) && p[0] < x.e).map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0]).slice(0, 600);
  return s.length ? { s, e: x.e } : null;
}
const cleanHrv = x => Array.isArray(x) ? x.filter(p => Array.isArray(p) && okMin(p[0]) && p[1] > 0 && p[1] < 400).map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0]).slice(0, 400) : [];
function segments(day) {
  const x = cleanStages(day && day.stages); if (!x) return [];
  return x.s.map((p, i) => ({ a: p[0], b: i + 1 < x.s.length ? x.s[i + 1][0] : x.e, c: p[1] })).filter(q => q.b > q.a);
}
const stageAt = (segs, m) => { const q = segs.find(q => m >= q.a && m < q.b); return q ? q.c : null; };
const totals = segs => { const o = { 1: 0, 2: 0, 3: 0, 4: 0 }; for (const q of segs) if (q.c in o) o[q.c] += q.b - q.a; return o; };

/* HRV inside one night: per stage, and first half against second half. */
function within(day) {
  const segs = segments(day), r = cleanHrv(day && day.hrvn), by = {};
  for (const [m, v] of r) { const c = stageAt(segs, m); if (c) (by[c] = by[c] || []).push(v); }
  const stage = {}; for (const c in by) stage[c] = { n: by[c].length, mean: mean(by[c]) };
  let halves = null; if (r.length >= 12) { const mid = (r[0][0] + r[r.length - 1][0]) / 2; halves = { first: mean(r.filter(p => p[0] <= mid).map(p => p[1])), second: mean(r.filter(p => p[0] > mid).map(p => p[1])) }; }
  return { segs, readings: r, stage, halves };
}

/* Timeline records from a sleep file ([Date, code], local time) -> the day they belong to and the day fields they give. */
function fromLevels(recs) {
  const a = recs.filter(x => x && x[0] instanceof Date && isFinite(x[0]) && [0, 1, 2, 3, 4].includes(x[1])).sort((p, q) => p[0] - q[0]);
  if (a.length < 2) return null;
  const gaps = a.slice(1).map((x, i) => (x[0] - a[i][0]) / 6e4).filter(g => g > 0), tail = Math.max(1, Math.min(30, Math.round(median(gaps) || 1)));
  const end = new Date(+a[a.length - 1][0] + tail * 6e4), date = E.iso(end), midnight = new Date(end); midnight.setHours(0, 0, 0, 0);
  const min = d => Math.round((d - midnight) / 6e4);
  const s = []; for (const [d, c] of a) if (!s.length || s[s.length - 1][1] !== c) s.push([min(d), c]);
  const stages = cleanStages({ s, e: min(end) }); if (!stages || stages.e - stages.s[0][0] > 1200) return null;
  const segs = segments({ stages }), t = totals(segs), h = m => +(m / 60).toFixed(2), clock = m => { const d = new Date(+midnight + m * 6e4), p = n => String(n).padStart(2, '0'); return `${E.iso(d)}T${p(d.getHours())}:${p(d.getMinutes())}`; };
  return { date, fields: { stages, sleep: h(t[2] + t[3] + t[4]), deep: h(t[3]), light: h(t[2]), rem: h(t[4]), awake: h(t[1]), bed: clock(segs[0].a), wake: clock(stages.e) } };
}

/* The person's own usual: the middle of the 28 nights before this one. */
function usual(days, k, date, span = 28) {
  const a = []; for (let i = 1; i <= span; i++) { const v = num((days[E.addDays(date, -i)] || {})[k]); if (v != null && v > 0) a.push(v); }
  return a.length >= 7 ? median(a) : null;
}
const nightDates = (days, to, count) => Object.keys(days).filter(d => d <= to && num(days[d].sleep) > 0).sort().slice(-count);
/* Hours under 7, over the last seven days that have a night. */
function week(days, to) {
  const a = []; for (let i = 0; i < 7; i++) { const v = num((days[E.addDays(to, -i)] || {}).sleep); if (v > 0) a.push(v); }
  return { n: a.length, mean: mean(a), under: a.filter(v => v < NEED).length, short: a.reduce((p, v) => p + Math.max(0, NEED - v), 0) };
}

/* ---------- across nights: does HRV differ? ---------- */
const bedMin = (day, date) => { const n = root.H.night(day, date); return n ? n[0] : null; };
const FACTORS = [
  { k: 'sleep', label: 'How long you slept', hi: 'Longer nights', lo: 'Shorter nights', get: d => num(d.sleep), unit: 'h' },
  { k: 'bed', label: 'When you went to bed', hi: 'Later bedtimes', lo: 'Earlier bedtimes', get: bedMin, unit: 'clock' },
  { k: 'awake', label: 'Time awake in the night', hi: 'More broken nights', lo: 'Calmer nights', get: d => num(d.awake), unit: 'h' }
];
/* How often shuffled nights differ at least as much: a plain permutation test with a fixed seed. */
function chance(vals, nHi, gap, runs = 4000) {
  let q = 41; const R = () => (q = q * 16807 % 2147483647) / 2147483647, a = [...vals]; let hit = 0;
  for (let r = 0; r < runs; r++) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (Math.abs(mean(a.slice(0, nHi)) - mean(a.slice(nHi))) >= gap - 1e-9) hit++;
  }
  return (hit + 1) / (runs + 1);
}
/* Splits the nights at the middle value of each factor. Three looks at once, so "clear" asks for p < 0.017 (0.05 / 3). */
function compare(days, to, span = 90) {
  const dates = []; for (let i = span - 1; i >= 0; i--) dates.push(E.addDays(to, -i));
  const src = [...dates].reverse().map(d => days[d]).find(x => x && num(x.hrv) > 0), source = src && src.source;
  return FACTORS.map(f => {
    const a = []; for (const d of dates) { const x = days[d]; if (!x || !(num(x.hrv) > 0) || x.source !== source) continue; const v = f.get(x, d); if (v != null) a.push([v, num(x.hrv)]); }
    const cut = median(a.map(p => p[0])), hi = a.filter(p => p[0] > cut).map(p => p[1]), lo = a.filter(p => p[0] <= cut).map(p => p[1]);
    if (hi.length < 10 || lo.length < 10) return { ...f, n: a.length, need: true };
    const diff = mean(hi) - mean(lo), p = chance([...hi, ...lo], hi.length, Math.abs(diff));
    return { ...f, n: a.length, cut, hiN: hi.length, loN: lo.length, hiHrv: mean(hi), loHrv: mean(lo), diff, p, clear: p < .05 / FACTORS.length && Math.abs(diff) >= 1 };
  });
}

/* ---------- a made-up night for the sample athlete ---------- */
function sampleNight(day, date, seed) {
  let q = seed % 2147483646 + 1; const R = () => (q = q * 16807 % 2147483647) / 2147483647, n = root.H.night(day, date); if (!n) return {};
  const deep = day.deep * 60, rem = day.rem * 60, awake = day.awake * 60, light = day.light * 60, cyc = 5;
  const share = (total, w) => w.map(x => total * x / w.reduce((a, b) => a + b, 0));
  const D = share(deep, [5, 3.2, 1.6, .2, 0]), Rm = share(rem, [.8, 1.6, 2.4, 2.8, 2.4]), L = share(light, [1, 1, 1.1, 1.1, .8]), W = share(awake, [.3, .15, .25, .2, .1]);
  const list = []; for (let i = 0; i < cyc; i++) list.push([2, L[i] * .55], [3, D[i]], [2, L[i] * .45], [4, Rm[i]], [1, W[i]]);
  const s = []; let t = n[0];
  for (const [c, len] of list) { if (len < 1) continue; if (!s.length || s[s.length - 1][1] !== c) s.push([Math.round(t), c]); t += len; }
  const stages = { s, e: Math.round(t) }, segs = segments({ stages }), raw = [], off = { 1: -9, 2: 0, 3: 5, 4: -5 };
  for (let m = stages.s[0][0] + 5; m < stages.e; m += 5) raw.push([m, (off[stageAt(segs, m)] || 0) + 9 * ((m - n[0]) / (t - n[0]) - .5) + (R() - .5) * 11]);
  const shift = day.hrv - mean(raw.map(p => p[1]));
  return { stages, hrvn: raw.map(p => [p[0], Math.max(8, Math.round(p[1] + shift))]) };
}

root.SL = { STAGES, NEED, segments, stageAt, totals, within, fromLevels, usual, nightDates, week, compare, chance, cleanStages, cleanHrv, sampleNight, FACTORS };
})(typeof window !== 'undefined' ? window : globalThis);
