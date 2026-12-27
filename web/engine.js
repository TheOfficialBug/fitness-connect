/* Switchback engine: pure calculations, no page access. Runs in the browser (window.E) and in Node (tests).
   Models used, all from published sports science:
   - weighted power: 30 s rolling mean, 4th-power average
   - load: hours x intensity^2 x 100, where intensity is relative to the athlete's own threshold
   - fitness / fatigue: exponentially weighted averages of daily load (Banister-style impulse response)
   - critical power: linear work-time fit; W' balance: differential reconstitution model
   - race prediction: Riegel's endurance formula */
(function (root) {
const DAY = 864e5;
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
const monday = s => addDays(s, -((parse(s).getDay() + 6) % 7));
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const num = v => (v === '' || v == null || !isFinite(v)) ? null : +v;

const DEFAULTS = { ftp: 220, cp: null, wprime: 18000, lthr: 168, maxhr: 188, resthr: 52, pace: 285, swimPace: 110, startFitness: 0, ctlDays: 42, atlDays: 7 };
const prof = p => { const o = { ...DEFAULTS }; for (const k in p || {}) if (p[k] !== null && p[k] !== '' && p[k] !== undefined) o[k] = p[k]; o.cp = o.cp || o.ftp; return o; };

/* ---------- workout shorthand ----------
   One step per line (or separated by ;). Examples:
     15min 50>75% warm up        ramp from 50 to 75 % of threshold
     4x (8min 95-100%, 3min 55%) repeat
     1km 105%   30s 150%   20min z2 */
const ZONES = { z1: [45, 55], z2: [56, 75], z3: [76, 90], z4: [91, 105], z5: [106, 120], z6: [121, 150] };
function parseStep(raw) {
  let s = raw.trim(); if (!s) return null;
  let sec = 0, km = 0, hit = false, m;
  const re = /^(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|min|m|'|seconds?|secs?|sec|s|"|km|k)(?![a-z])\s*/i;
  while ((m = s.match(re))) {
    const n = +m[1], u = m[2].toLowerCase(); hit = true;
    if (u[0] === 'h') sec += n * 3600; else if (u === 'km' || u === 'k') km += n;
    else if (u[0] === 'm' || u === "'") sec += n * 60; else sec += n;
    s = s.slice(m[0].length);
  }
  if (!hit) throw new Error('“' + raw.trim() + '” needs a length first, such as 10min, 30s or 1km');
  if (!(sec > 0 || km > 0) || sec > 86400 || km > 500) throw new Error('“' + raw.trim() + '” has a length that can’t be used');
  let lo = 60, hi = 60, ramp = false;
  if ((m = s.match(/^@?\s*(z[1-6])\b\s*/i))) { [lo, hi] = ZONES[m[1].toLowerCase()]; s = s.slice(m[0].length); }
  else if ((m = s.match(/^@?\s*(\d+)\s*%?\s*(-|–|>|to)\s*(\d+)\s*%\s*/i))) { lo = +m[1]; hi = +m[3]; ramp = m[2] === '>' || m[2].toLowerCase() === 'to'; if (!ramp && lo > hi) [lo, hi] = [hi, lo]; s = s.slice(m[0].length); }
  else if ((m = s.match(/^@?\s*(\d+)\s*%\s*/))) { lo = hi = +m[1]; s = s.slice(m[0].length); }
  if (Math.max(lo, hi) > 400 || Math.min(lo, hi) < 10) throw new Error('“' + raw.trim() + '” has a target outside 10–400%');
  return { sec, km, lo, hi, ramp, label: s.trim() };
}
function parseWorkout(text) {
  const out = [];
  for (const line of String(text || '').split(/[\n;]+/)) {
    const t = line.trim(); if (!t) continue;
    const m = t.match(/^(\d+)\s*[x×]\s*(.+)$/i);
    if (m) {
      const n = +m[1]; if (n < 1 || n > 99) throw new Error('Repeats run from 1 to 99');
      let body = m[2].trim(), label = ''; const b = body.match(/^\((.*)\)\s*(.*)$/); if (b) { body = b[1]; label = b[2]; }
      out.push({ repeat: n, label, steps: body.split(/\s*(?:,|\/|\+)\s*/).map(parseStep).filter(Boolean) });
    } else out.push(parseStep(t));
  }
  return out;
}
const flatten = steps => steps.flatMap(s => s.repeat ? Array.from({ length: s.repeat }, () => s.steps).flat() : [s]);
function stepSec(s, sport, p) {
  if (!s.km) return s.sec;
  const i = (s.lo + s.hi) / 200, base = sport === 'swim' ? p.swimPace * 10 : sport === 'ride' ? 3600 / 34 : p.pace;
  return s.sec + s.km * base / Math.max(.4, i);
}
function workoutStats(steps, sport, profile) {
  const p = prof(profile); let T = 0, S4 = 0;
  for (const s of flatten(steps)) {
    const d = stepSec(s, sport, p); T += d;
    if (s.ramp) { for (let k = 0; k < 10; k++) S4 += d / 10 * ((s.lo + (s.hi - s.lo) * (k + .5) / 10) / 100) ** 4; }
    else S4 += d * ((s.lo + s.hi) / 200) ** 4;
  }
  const int = T ? (S4 / T) ** .25 : 0;
  return { sec: T, min: T / 60, intensity: int, load: T / 3600 * int * int * 100 };
}
function target(s, sport, profile) {
  const p = prof(profile), f = v => sport === 'ride' ? Math.round(p.ftp * v / 100) : sport === 'run' ? fmtPace(p.pace * 100 / v) : sport === 'swim' ? fmtPace(p.swimPace * 100 / v) : v + '%';
  const unit = sport === 'ride' ? ' W' : sport === 'run' ? ' /km' : sport === 'swim' ? ' /100 m' : ' effort';
  return s.lo === s.hi ? f(s.lo) + unit : f(s.lo) + (s.ramp ? ' to ' : '–') + f(s.hi) + unit;
}
/* Make a session easier: trim repeats and cap the targets */
const showStep = s => { const t = []; let q = Math.round(s.sec); if (s.km) t.push(+(s.km).toFixed(2) + 'km'); if (q >= 60) { t.push(Math.floor(q / 60) + 'min'); q %= 60; } if (q) t.push(q + 's'); return t.join(' ') + ' ' + (s.lo === s.hi ? s.lo + '%' : s.lo + (s.ramp ? '>' : '-') + s.hi + '%') + (s.label ? ' ' + s.label : ''); };
const showAll = st => st.map(s => s.repeat ? s.repeat + 'x (' + s.steps.map(showStep).join(', ') + ')' + (s.label ? ' ' + s.label : '') : showStep(s)).join('\n');
/* Same workout, k times as long. Intensity stays, so load changes in step with length. */
function stretch(text, k) {
  const f = s => s.repeat ? { ...s, steps: s.steps.map(f) } : { ...s, km: s.km ? s.km * k : s.km, sec: s.sec ? Math.max(15, Math.round(s.sec * k / 15) * 15) : s.sec };
  return showAll(parseWorkout(text).map(f));
}
/* About how far a run goes: what was entered, or its steps at your threshold pace. */
function runKm(s, profile) {
  if (num(s.km)) return num(s.km); if (!s.steps) return null; const p = prof(profile);
  try { return flatten(parseWorkout(s.steps)).reduce((a, q) => a + (q.km || 0) + q.sec / (p.pace / Math.max(.4, (q.lo + q.hi) / 200)), 0); } catch (e) { return null; }
}
function soften(text, k) {
  const cap = v => v > 75 ? Math.max(75, Math.round(v * (1 - (1 - k) / 3))) : v;
  const e = s => ({ ...s, lo: cap(s.lo), hi: cap(s.hi), sec: s.sec > 1500 ? Math.round(s.sec * k / 60) * 60 : s.sec });
  return showAll(parseWorkout(text).map(s => s.repeat ? { ...s, repeat: Math.max(1, Math.round(s.repeat * k)), steps: s.steps.map(e) } : e(s)));
}

/* ---------- load ---------- */
function sessionLoad(s, profile) {
  const p = prof(profile);
  if (num(s.load) != null) return { load: +s.load, from: 'entered' };
  if (s.kind === 'planned' && s.steps) { try { return { load: workoutStats(parseWorkout(s.steps), s.sport, p).load, from: 'steps' }; } catch (e) { } }
  const h = (num(s.min) || 0) / 60; let i = null, from = 'effort';
  const w = num(s.wp) || num(s.watts);
  if (s.sport === 'ride' && w) { i = w / p.ftp; from = 'power'; }
  else if (s.sport === 'run' && num(s.km) && h) { i = p.pace / (h * 3600 / s.km); from = 'pace'; }
  else if (s.sport === 'swim' && num(s.km) && h) { i = p.swimPace / (h * 3600 / (s.km * 10)); from = 'pace'; }
  else if (num(s.hr) && s.hr > p.resthr) { i = (s.hr - p.resthr) / (p.lthr - p.resthr); from = 'heart rate'; }
  if (i == null || !isFinite(i)) i = .45 + .06 * (num(s.rpe) || 4);
  return { load: h * Math.min(i, 1.6) ** 2 * 100, from };
}

/* ---------- fitness, fatigue, freshness ---------- */
function fitnessSeries(sessions, profile, today, ahead = 21) {
  const p = prof(profile), by = {}; let first = today, last = addDays(today, ahead);
  for (const s of sessions) {
    if (!s.date) continue;
    if (s.kind === 'planned' && s.date < today) continue;              // missed plans add nothing
    if (s.date > last) continue;
    by[s.date] = (by[s.date] || 0) + sessionLoad(s, p).load; if (s.date < first) first = s.date;
  }
  let c = +p.startFitness || 0, a = c; const out = [], kc = 1 - Math.exp(-1 / p.ctlDays), ka = 1 - Math.exp(-1 / p.atlDays);
  for (let d = first; d <= last; d = addDays(d, 1)) {
    const l = by[d] || 0, form = c - a; c += (l - c) * kc; a += (l - a) * ka;
    out.push({ date: d, load: l, fit: c, fat: a, form, future: d > today });
  }
  return out;
}

/* ---------- recovery: today against your own normal ---------- */
function readiness(days, today, form) {
  const get = (k, from, to) => { const o = []; for (let d = from; d <= to; d = addDays(d, 1)) { const v = num(days[d] && days[d][k]); if (v != null) o.push(v); } return o; };
  const defs = [['hrv', 'HRV', 1, 'ms'], ['rhr', 'Resting HR', -1, 'bpm'], ['sleep', 'Sleep', 1, 'h']], signals = [];
  for (const [k, name, dir, unit] of defs) {
    const now = num(days[today] && days[today][k]), base = get(k, addDays(today, -42), addDays(today, -1));
    if (now == null) { signals.push({ k, name, unit, now: null, n: base.length }); continue; }
    if (base.length < 7) { signals.push({ k, name, unit, now, n: base.length }); continue; }
    const m = mean(base), floor = { hrv: 3, rhr: 1.5, sleep: .4 }[k], sd = Math.max(floor, Math.sqrt(mean(base.map(x => (x - m) ** 2))));
    signals.push({ k, name, unit, now, n: base.length, mean: m, sd, z: (now - m) / sd * dir });
  }
  const z = signals.filter(s => s.z != null), low = z.filter(s => s.z < -1).length, tag = days[today] && days[today].tag;
  let level = 'unknown';
  if (tag === 'ill' || tag === 'injured') level = 'stop';
  else if (z.length) level = (low >= 2 || z.some(s => s.z < -2)) ? 'easy' : low === 1 || (form != null && form < -30) ? 'trim' : 'go';
  else if (form != null && form < -30) level = 'trim';
  return { level, signals, low, rated: z.length };
}

/* ---------- activity streams ---------- */
const DUR = [5, 15, 30, 60, 120, 180, 300, 480, 600, 720, 1200, 1800, 3600, 7200];
function resample(pts) { // pts: [{t (s), hr, w, alt, dist (m), v (m/s)}] -> 1 Hz arrays, pauses over 10 s removed
  pts = pts.filter(p => isFinite(p.t)).sort((a, b) => a.t - b.t);
  const o = { hr: [], w: [], alt: [], dist: [], v: [] }; if (pts.length < 2) return o;
  const has = k => pts.some(p => p[k] != null), H = { hr: has('hr'), w: has('w'), alt: has('alt'), dist: has('dist'), v: has('v') };
  let prev = { ...pts[0] }; for (const k in H) if (H[k] && prev[k] == null) prev[k] = (pts.find(p => p[k] != null) || {})[k];
  if (H.dist && pts[0].dist == null) prev.dist = 0;
  for (let i = 1; i < pts.length; i++) {
    const c = { ...pts[i] }; for (const k in H) if (H[k] && c[k] == null) c[k] = k === 'w' ? 0 : prev[k];
    const dt = Math.round(c.t - prev.t); if (dt <= 0) continue;
    const n = dt > 10 ? 1 : dt;
    for (let j = 1; j <= n; j++) for (const k in H) if (H[k]) o[k].push(prev[k] + (c[k] - prev[k]) * j / n);
    if (o.hr.length > 90000 || o.dist.length > 90000) break;
    prev = c;
  }
  if (!H.v && H.dist) { const d = o.dist; o.v = d.map((_, i) => { const a = Math.max(0, i - 5), b = Math.min(d.length - 1, i + 5); return b > a ? (d[b] - d[a]) / (b - a) : 0; }); }
  return o;
}
const rolling = (a, n) => { const o = []; let s = 0; for (let i = 0; i < a.length; i++) { s += a[i]; if (i >= n) s -= a[i - n]; if (i >= n - 1) o.push(s / n); } return o; };
const weighted = w => { const r = rolling(w, 30); return r.length ? mean(r.map(x => x ** 4)) ** .25 : null; };
function best(a, n) { let s = 0, b = null; for (let i = 0; i < a.length; i++) { s += a[i]; if (i >= n) s -= a[i - n]; if (i >= n - 1) { const v = s / n; if (b == null || v > b) b = v; } } return b; }
function fastest(dist, m) { let j = 0, b = null; for (let i = 0; i < dist.length; i++) { while (j < i && dist[i] - dist[j + 1] >= m) j++; if (dist[i] - dist[j] >= m) { const t = (i - j) * m / (dist[i] - dist[j]); if (b == null || t < b) b = t; } } return b; }
function wbal(w, profile) { const p = prof(profile), W = p.wprime; let b = W; return w.map(x => { b = x > p.cp ? b - (x - p.cp) : b + (p.cp - x) * (W - b) / W; return b; }); }
function inZones(a, edges) { const z = Array(edges.length + 1).fill(0); for (const v of a) { let i = 0; while (i < edges.length && v >= edges[i]) i++; z[i]++; } return z; }
const PEDGE = [.55, .75, .9, 1.05, 1.2], HEDGE = [.81, .89, .94, 1.0, 1.03];
function analyse(st, sport, profile) {
  const p = prof(profile), n = Math.max(st.hr.length, st.w.length, st.dist.length, st.v.length, st.alt.length), r = { min: n / 60 };
  if (st.dist.length) r.km = (st.dist[n - 1] - st.dist[0]) / 1000;
  if (st.hr.length) { r.hr = mean(st.hr); r.hrMax = st.hr.reduce((a, b) => Math.max(a, b), 0); r.hrZones = inZones(st.hr, HEDGE.map(e => e * p.lthr)); }
  if (st.w.length) {
    r.watts = mean(st.w); r.wp = weighted(st.w) || r.watts; r.kj = st.w.reduce((a, b) => a + b, 0) / 1000; r.pZones = inZones(st.w, PEDGE.map(e => e * p.ftp));
    r.curve = {}; for (const d of DUR) if (st.w.length >= d) r.curve[d] = Math.round(best(st.w, d));
    r.wbalMin = wbal(st.w, p).reduce((a, b) => Math.min(a, b), p.wprime);
  }
  if (st.alt.length) { let ref = st.alt[0], up = 0; for (const a of rolling(st.alt, Math.min(15, st.alt.length))) { if (a - ref > 2) { up += a - ref; ref = a; } else if (a < ref) ref = a; } r.up = up; }
  if (sport !== 'ride' && st.dist.length) { r.bests = {}; for (const m of [400, 1000, 5000, 10000, 21097.5, 42195]) { const t = fastest(st.dist, m); if (t) r.bests[m] = Math.round(t); } }
  const out = st.w.length ? st.w : st.v;                                 // drift: output per heartbeat, first half vs second
  if (st.hr.length && out.length && n >= 1200) {
    const from = Math.min(600, Math.floor(n / 6)), mid = Math.floor((from + n) / 2), e = (a, b) => { const o = out.slice(a, b); return (st.w.length ? weighted(o) : mean(o)) / mean(st.hr.slice(a, b)); };
    const a = e(from, mid), b = e(mid, n); if (a > 0) r.drift = (a - b) / a * 100;
  }
  if (st.dist.length) { r.splits = []; let a = 0; for (let i = 0; i < n; i++) if (st.dist[i] - st.dist[a] >= (sport === 'ride' ? 5000 : 1000) || i === n - 1) { const km = (st.dist[i] - st.dist[a]) / 1000; if (km > .05) r.splits.push({ km, sec: i - a, hr: st.hr.length ? mean(st.hr.slice(a, i + 1)) : null, w: st.w.length ? mean(st.w.slice(a, i + 1)) : null }); a = i; } r.splits = r.splits.slice(0, 120); }
  return r;
}
function thin(st, max = 600) { const n = Math.max(...Object.values(st).map(a => a.length)), k = Math.max(1, Math.ceil(n / max)), o = { step: k }; for (const c in st) if (st[c].length) { o[c] = []; for (let i = 0; i < n; i += k) o[c].push(+mean(st[c].slice(i, i + k)).toFixed(c === 'v' ? 2 : c === 'w' || c === 'hr' ? 0 : 1)); } return o; }

/* ---------- personal models ---------- */
function bestCurve(sessions, from, to) { const c = {}; for (const s of sessions) if (s.kind === 'done' && s.curve && s.date >= from && s.date <= to) for (const d in s.curve) if (!c[d] || s.curve[d] > c[d].w) c[d] = { w: s.curve[d], date: s.date }; return c; }
function fitCP(curve) { // work = CP*t + W' over 3-20 min bests
  const pts = [180, 300, 480, 600, 720, 1200].filter(d => curve[d]).map(d => [d, curve[d].w * d]); if (pts.length < 3) return null;
  const mx = mean(pts.map(p => p[0])), my = mean(pts.map(p => p[1])); let a = 0, b = 0, t = 0; for (const [x, y] of pts) { a += (x - mx) * (y - my); b += (x - mx) ** 2; t += (y - my) ** 2; }
  const cp = a / b, w = my - cp * mx, res = pts.reduce((q, [x, y]) => q + (y - cp * x - w) ** 2, 0);
  return cp > 50 && w > 2000 && w < 50000 ? { cp, wprime: w, r2: 1 - res / t, n: pts.length } : null;
}
const riegel = (t, d, D) => t * (D / d) ** 1.06;
function predict(sessions, from) { let b = null; for (const s of sessions) if (s.kind === 'done' && s.sport === 'run' && s.date >= from) { const list = Object.entries(s.bests || {}).map(([m, t]) => [+m, t]); if (!list.length && num(s.km) >= 3 && num(s.min) && +s.rpe >= 8) list.push([s.km * 1000, s.min * 60]); for (const [m, t] of list) if (m >= 1000) { const x = riegel(t, m, 10000); if (!b || x < b.x) b = { x, m, t, date: s.date }; } } return b && { from: b, times: [5000, 10000, 21097.5, 42195].map(D => ({ m: D, sec: riegel(b.t, b.m, D) })) }; }

/* ---------- plan builder ---------- */
const BANK = {
  easy: m => m + 'min 60-70% easy',
  long: m => Math.round(m * .8) + 'min 62-72% steady\n' + Math.round(m * .2) + 'min 74-80% finish strong',
  sweet: n => '15min 50>75% warm up\n' + n + 'x (10min 88-93%, 4min 55%)\n10min 60>45% cool down',
  thresh: n => '15min 50>75% warm up\n' + n + 'x (8min 96-102%, 4min 55%)\n10min 60>45% cool down',
  vo2: n => '15min 50>80% warm up\n' + n + 'x (3min 112-118%, 3min 50%)\n10min 60>45% cool down',
  runVo2: n => '15min 60>78% warm up\n' + n + 'x (3min 104-108%, 2min 55%)\n10min 65>55% cool down',
  sharp: () => '15min 50>75% warm up\n5x (1min 110%, 2min 50%)\n15min 60% cool down'
};
function buildPlan({ start, race, sport, hours, days, longDay, name }, profile) {
  const total = diffDays(start, race); if (!(total >= 14)) throw new Error('Pick a goal date at least two weeks away'); if (total > 210) throw new Error('Pick a goal date within 30 weeks');
  if (!days.length) throw new Error('Pick at least one training day'); if (!(hours >= 1 && hours <= 30)) throw new Error('Weekly hours run from 1 to 30');
  const w0 = monday(start), weeks = Math.floor(diffDays(w0, race) / 7) + 1, out = []; if (!days.includes(longDay)) longDay = days[days.length - 1];
  for (let w = 0; w < weeks; w++) {
    const left = weeks - 1 - w, build = Math.max(1, weeks - 2);
    let phase = left === 0 ? 'Race week' : left === 1 ? 'Taper' : w < build * .45 ? 'Base' : 'Build', f = left === 0 ? .4 : left === 1 ? .65 : .8 + .3 * w / build;
    if (left > 1 && w % 4 === 3) { phase = 'Recovery'; f = .62; }
    let mins = hours * 60 * f; const plan = {}, hardN = phase === 'Recovery' || left === 0 ? 1 : days.length >= 4 ? 2 : days.length >= 2 ? 1 : 0;
    const others = days.filter(d => d !== longDay), hard = [];
    for (const d of [...others].sort((a, b) => gap(b, longDay) - gap(a, longDay) || a - b)) if (hard.length < hardN && hard.every(h => gap(h, d) >= 2) && gap(d, longDay) >= 2) hard.push(d);
    hard.forEach((d, i) => {
      const n = Math.min(6, 3 + Math.floor(w / 4)); let k, t;
      if (left === 0 || phase === 'Recovery') { k = 'Sharpener'; t = BANK.sharp(); }
      else if (i === 0 && (phase === 'Build' || phase === 'Taper')) { k = 'VO₂ repeats'; t = (sport === 'run' ? BANK.runVo2 : BANK.vo2)(phase === 'Taper' ? 4 : Math.min(7, n + 1)); }
      else if (phase === 'Build') { k = 'Threshold'; t = BANK.thresh(Math.min(5, n)); } else { k = 'Sweet spot'; t = BANK.sweet(Math.min(4, n - 1)); }
      let tm = workoutStats(parseWorkout(t), sport, profile).min; if (tm > mins * .5 && hours < 5) { t = soften(t, .6); tm = workoutStats(parseWorkout(t), sport, profile).min; }
      plan[d] = { title: k, steps: t }; mins -= tm;
    });
    const easy = others.filter(d => !hard.includes(d)), r5 = v => Math.max(20, Math.round(v / 5) * 5), cap = sport === 'run' ? 170 : 300;
    const long = Math.min(cap, easy.length ? Math.max(mins * .5, mins / (easy.length + 1)) : mins);
    if (mins > 20) plan[longDay] = { title: left === 0 ? 'Easy' : 'Long ' + ({ ride: 'ride', run: 'run', swim: 'swim' }[sport] || 'session'), steps: left === 0 ? BANK.easy(r5(long)) : BANK.long(r5(long)) };
    easy.forEach(d => { const m = (mins - long) / easy.length; if (m >= 15) plan[d] = { title: 'Easy', steps: BANK.easy(r5(Math.min(m, 120))) }; });
    for (const d in plan) { const date = addDays(w0, w * 7 + +d); if (date >= start && date < addDays(race, -1)) out.push({ date, sport, kind: 'planned', phase, ...plan[d], min: Math.round(workoutStats(parseWorkout(plan[d].steps), sport, profile).min) }); }
  }
  out.push({ date: race, sport, kind: 'planned', phase: 'Race', title: name || 'Race day', min: 90, rpe: 9, steps: '' });
  return out.sort((a, b) => a.date < b.date ? -1 : 1);
}
const gap = (a, b) => { const g = Math.abs(a - b); return Math.min(g, 7 - g); };

/* ---------- file import ---------- */
function parseFit(buf) {
  const v = new DataView(buf); if (buf.byteLength < 14 || v.getUint32(8, false) !== 0x2e464954) throw new Error('That isn’t a valid FIT file');
  let o = v.getUint8(0); const end = Math.min(buf.byteLength, o + v.getUint32(4, true)), defs = {}, pts = [], levels = []; let sport = null, last = 0;
  const SP = { 1: 'run', 2: 'ride', 5: 'swim', 10: 'strength', 4: 'strength', 11: 'run', 17: 'run' };
  while (o < end) {
    const h = v.getUint8(o++); let id, ts = null;
    if (h & 0x80) { id = (h >> 5) & 3; const off = h & 31; ts = (last & ~31) + off; if (off < (last & 31)) ts += 32; last = ts; }
    else {
      id = h & 15;
      if (h & 0x40) {
        const le = v.getUint8(o + 1) === 0, g = v.getUint16(o + 2, le), n = v.getUint8(o + 4); o += 5; const f = [];
        for (let i = 0; i < n; i++, o += 3) f.push([v.getUint8(o), v.getUint8(o + 1)]);
        let dev = 0; if (h & 0x20) { const k = v.getUint8(o++); for (let i = 0; i < k; i++, o += 3) dev += v.getUint8(o + 1); }
        defs[id] = { le, g, f, dev }; continue;
      }
    }
    const d = defs[id]; if (!d) throw new Error('This FIT file is damaged'); const r = {};
    for (const [k, sz] of d.f) { if (o + sz > buf.byteLength) { o = end; break; } if (sz === 1) { const x = v.getUint8(o); if (x !== 255) r[k] = x; } else if (sz === 2) { const x = v.getUint16(o, d.le); if (x !== 65535) r[k] = x; } else if (sz === 4) { const x = v.getUint32(o, d.le); if (x !== 4294967295) r[k] = x; } o += sz; }
    o += d.dev; if (r[253]) last = r[253];
    if (d.g === 20) { const t = r[253] || ts || last, sp = r[73] ?? r[6], al = r[78] ?? r[2]; pts.push({ t, hr: r[3], w: r[7], dist: r[5] == null ? null : r[5] / 100, v: sp == null ? null : sp / 1000, alt: al == null ? null : al / 5 - 500 }); }
    else if (d.g === 275 && r[0] != null) levels.push([new Date(((r[253] || ts || last) + 631065600) * 1000), r[0]]); // sleep_level
    else if (d.g === 18 && r[5] != null) sport = SP[r[5]] || sport;
  }
  if (pts.length < 2 && levels.length > 1) return { sleep: levels };
  if (pts.length < 2) throw new Error('That file has no recorded points'); return { pts, sport, start: new Date((pts[0].t + 631065600) * 1000) };
}
function parseXml(text) {
  const x = new DOMParser().parseFromString(text, 'text/xml'); if (x.querySelector('parsererror')) throw new Error('That file isn’t readable XML');
  const kids = (e, n) => e.getElementsByTagNameNS('*', n), val = (e, n) => { const k = kids(e, n)[0]; return k ? num(k.textContent.trim()) : null; }, pts = []; let sport = null;
  const tcx = [...kids(x, 'Trackpoint')], gpx = tcx.length ? [] : [...kids(x, 'trkpt')];
  for (const p of tcx) { const t = kids(p, 'Time')[0]; if (!t) continue; const h = kids(p, 'HeartRateBpm')[0]; pts.push({ t: Date.parse(t.textContent) / 1000, hr: h ? val(h, 'Value') : null, w: val(p, 'Watts'), alt: val(p, 'AltitudeMeters'), dist: val(p, 'DistanceMeters'), v: val(p, 'Speed') }); }
  let D = 0, q = null; const R = Math.PI / 180;
  for (const p of gpx) { const t = kids(p, 'time')[0]; if (!t) continue; const la = +p.getAttribute('lat'), lo = +p.getAttribute('lon'); if (q) { const a = Math.sin((la - q[0]) * R / 2) ** 2 + Math.cos(la * R) * Math.cos(q[0] * R) * Math.sin((lo - q[1]) * R / 2) ** 2; D += 12742000 * Math.asin(Math.sqrt(a)); } q = [la, lo]; pts.push({ t: Date.parse(t.textContent) / 1000, hr: val(p, 'hr'), w: val(p, 'power') ?? val(p, 'PowerInWatts'), alt: val(p, 'ele'), dist: D }); }
  if (pts.length < 2) throw new Error('That file has no timed points');
  const a = kids(x, 'Activity')[0], ty = ((a && a.getAttribute('Sport')) || (kids(x, 'type')[0] || {}).textContent || '').toLowerCase(); sport = /run|9/.test(ty) ? 'run' : /bik|cycl|ride|1/.test(ty) ? 'ride' : /swim/.test(ty) ? 'swim' : null;
  if (!sport) sport = pts.some(p => p.w) ? 'ride' : D / Math.max(1, pts[pts.length - 1].t - pts[0].t) > 5 ? 'ride' : 'run';
  return { pts, sport, start: new Date(pts[0].t * 1000) };
}
/* ---------- Zwift-style workout file ---------- */
function toZwo(title, steps, profile) {
  const x = s => String(s).replace(/[<>&"']/g, c => '&#' + c.charCodeAt(0) + ';'), p = prof(profile);
  return '<?xml version="1.0"?>\n<workout_file>\n<name>' + x(title) + '</name>\n<sportType>bike</sportType>\n<workout>\n' + flatten(steps).map(s => { const d = Math.round(stepSec(s, 'ride', p)); return s.ramp ? `<Ramp Duration="${d}" PowerLow="${s.lo / 100}" PowerHigh="${s.hi / 100}"/>` : `<SteadyState Duration="${d}" Power="${((s.lo + s.hi) / 200).toFixed(3)}"/>`; }).join('\n') + '\n</workout>\n</workout_file>\n';
}
function fmtPace(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + pad(s % 60); }
const fmtTime = s => { s = Math.round(s); const h = Math.floor(s / 3600); return h ? h + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60) : fmtPace(s); };
const fmtMin = m => { m = Math.round(m); return m >= 60 ? Math.floor(m / 60) + 'h' + (m % 60 ? ' ' + pad(m % 60) : '') : m + ' min'; };

root.E = { iso, parse, addDays, diffDays, monday, mean, num, prof, DEFAULTS, parseWorkout, flatten, stepSec, workoutStats, target, runKm, stretch, soften, sessionLoad, fitnessSeries, readiness, DUR, resample, weighted, best, fastest, wbal, analyse, thin, bestCurve, fitCP, predict, riegel, buildPlan, parseFit, parseXml, toZwo, fmtPace, fmtTime, fmtMin };
})(typeof window === 'undefined' ? globalThis : window);
