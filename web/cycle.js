/* Switchback cycle: optional period log. Pure calculations (window.Cycle), tested in Node.
   Off unless profile.cycle is true. Reads days[date].flow and never writes anything.
   Not for contraception or for planning a pregnancy: it only counts days between logged periods.
   The day limits below are our own choices unless docs/METHODS.md names a source. */
(function (root) {
const E = root.E, H = root.H, num = E.num;
const FLOW = { spot: 'Spotting', light: 'Light', medium: 'Medium', heavy: 'Heavy' };
/* '' counts days and estimates. The others keep the log but switch off estimates, phase comparison and the gap note,
   because bleeding on hormones isn't a natural cycle and the other life stages can pause periods for normal reasons. */
const STATUS = { '': 'Natural cycles', hormonal: 'Using hormonal contraception', paused: 'Pregnant, after a birth, breastfeeding, or around or after menopause' };
const MIN_CYCLES = 3, KEEP = 6, GAP = 90, MIN_LEN = 15, BREAK = 3, WIDE = 2;
const on = p => !!(p && p.cycle === true), natural = p => on(p) && !p.cycleStatus;
const bled = d => !!d && (d.flow === 'light' || d.flow === 'medium' || d.flow === 'heavy'); // spotting alone never starts a period

/* A start is a logged period day more than BREAK days after the last one, and at least MIN_LEN days after the last start.
   So a day someone forgot to log doesn't split one period into two. */
function starts(days, today) {
  const out = []; let last = null;
  for (const d of Object.keys(days).filter(d => d <= today && bled(days[d])).sort()) { if (!last || (E.diffDays(last, d) > BREAK && E.diffDays(out[out.length - 1], d) >= MIN_LEN)) out.push(d); last = d; }
  return { starts: out, last };
}
/* Completed cycles, newest last. A gap of GAP days or more starts the history again. */
function cycles(st) { let o = []; for (let i = 1; i < st.length; i++) { const len = E.diffDays(st[i - 1], st[i]); if (len >= GAP) o = []; else o.push({ start: st[i - 1], len }); } return o; }

function summary(days, profile, today) {
  if (!on(profile)) return null;
  const { starts: st, last } = starts(days, today), start = st[st.length - 1] || null, status = profile.cycleStatus || '';
  const o = { status, start, day: null, n: 0, median: null, range: null, next: null, late: false, gap: null };
  if (!start || status) return o;
  const since = E.diffDays(last, today); if (since >= GAP) return { ...o, gap: since };
  const c = cycles(st).slice(-KEEP), len = c.map(x => x.len); o.day = E.diffDays(start, today) + 1; o.n = c.length;
  if (c.length < MIN_CYCLES) return o;
  o.median = H.median(len); o.range = [Math.min(...len), Math.max(...len)];
  // always at least WIDE days either side of the median, so very even cycles still give a range and never one date
  o.next = [E.addDays(start, Math.min(o.range[0], Math.floor(o.median) - WIDE)), E.addDays(start, Math.max(o.range[1], Math.ceil(o.median) + WIDE))];
  o.late = today > o.next[1]; return o;
}

/* Compares a reading with the same cycle day, give or take two, in earlier cycles. Same device only, only since the last
   medicine change, and leaving out days marked ill or injured. Needs two earlier cycles with two values each. */
const FLOOR = { hrv: .06, rhr: H.METRICS.rhr[3], resp: H.METRICS.resp[3], temp: .15 }, BAD = { hrv: -1, rhr: 1, resp: 1, temp: 1 };
function samePhase(days, profile, k, date) {
  const x = days[date], v = num(x && x[k]); if (!natural(profile) || v == null || !(k in FLOOR)) return null;
  const { starts: st, last } = starts(days, date); if (!st.length || E.diffDays(last, date) >= GAP) return null;
  const day = E.diffDays(st[st.length - 1], date), f = k === 'hrv' ? Math.log : q => q, g = k === 'hrv' ? Math.exp : q => q, a = []; let used = 0;
  const med = Object.keys(days).filter(d => d <= date && days[d] && days[d].med).sort().pop();
  for (const c of cycles(st).slice(-KEEP)) {
    const own = []; for (let i = Math.max(0, day - 2); i <= day + 2 && i < c.len; i++) { const d = E.addDays(c.start, i), q = days[d], w = num(q && q[k]); if (w != null && q.source === x.source && q.tag !== 'ill' && q.tag !== 'injured' && !(med && d < med)) own.push(f(w)); }
    if (own.length >= 2) { used++; a.push(...own); }
  }
  if (used < 2) return null;
  const m = H.median(a), sd = Math.max(FLOOR[k], 1.4826 * H.median(a.map(q => Math.abs(q - m)))), z = (f(v) - m) / sd;
  return { v, usual: g(m), z, cycles: used, normal: z * BAD[k] <= 1.5 };
}
/* Signals that look off against the last six weeks but are usual for this part of the cycle. Alerts leave these out.
   Nothing is left out on a day marked ill, and oxygen is never left out. */
function expected(days, profile, today) {
  if (!natural(profile) || (days[today] || {}).tag === 'ill') return [];
  return ['hrv', 'rhr', 'resp'].filter(k => { const r = H.reading(days, k, today); if (!r || r.z == null || r.z * BAD[k] <= 1) return false; const s = samePhase(days, profile, k, r.date); return !!s && s.normal; });
}
root.Cycle = { FLOW, STATUS, GAP, MIN_CYCLES, on, starts, cycles, summary, samePhase, expected };
})(typeof window === 'undefined' ? globalThis : window);
