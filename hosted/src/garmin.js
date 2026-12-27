/* Reads the owner's own Garmin Connect data with their Personal API key. Read only. */
const HOST = 'https://personal.connectapi.garmin.com';
const LIMIT = 45; // Cloudflare's free plan allows 50 outside requests a call
export class Problem extends Error {} // a message that is safe to show: never holds the key or token

const DAY = 864e5;
export const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
export const addDays = (s, n) => new Date(Date.parse(s + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
export const span = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / DAY) + 1;
const hours = s => s == null ? null : Math.round(s / 36) / 100;
const num = v => typeof v === 'number' && isFinite(v) ? v : null;
/* Local clock time as YYYY-MM-DDTHH:MM, from text or from milliseconds that hold local time. */
export const stamp = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(v) ? v.slice(0, 16).replace(' ', 'T') : typeof v === 'number' && v > 1e12 && v < 4e12 ? new Date(v).toISOString().slice(0, 16) : null;
/* Garmin's answers are lists, sometimes wrapped in an object. Names only the shape when it is neither, never values. */
export function list(v, what) {
  if (v == null) return []; if (Array.isArray(v)) return v.filter(x => x && typeof x === 'object');
  if (typeof v === 'object') { const inner = Object.values(v).find(Array.isArray); if (inner) return inner.filter(x => x && typeof x === 'object'); if ('calendarDate' in v || 'dailySleepDTO' in v) return [v]; }
  throw new Problem(`${what}: Garmin sent ${Array.isArray(v) ? 'a list' : typeof v}${v && typeof v === 'object' ? ' with ' + Object.keys(v).slice(0, 12).join(', ') : ''}, which isn’t handled yet.`);
}
const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null));

let saved = { key: null, value: null, exp: 0 };

export class Garmin {
  constructor(env) { this.key = String(env.GARMIN_KEY || '').trim(); this.host = env.GARMIN_HOST || HOST; this.used = 0; }

  async http(method, path, auth, accept) {
    for (let attempt = 0; ; attempt++) {
      if (this.used >= LIMIT) throw new Problem('That is too much for one request. Ask for fewer days.');
      this.used++;
      let r; try { r = await fetch(this.host + path, { method, headers: { Accept: accept, Authorization: auth }, redirect: 'manual', signal: AbortSignal.timeout(30000) }); } catch { r = null; }
      if (r && r.ok) return r;
      if (r) await r.body?.cancel();
      if (attempt < 2 && (!r || [429, 500, 502, 503, 504].includes(r.status))) { await new Promise(f => setTimeout(f, 1000 * 2 ** attempt)); continue; }
      if (!r) throw new Problem('Couldn’t reach Garmin. Try again in a few minutes.');
      throw new Problem({ 401: 'Garmin refused the key. It may have expired: create a new one and update GARMIN_KEY in Cloudflare.', 403: 'Garmin says this key can’t read that.', 429: 'Garmin is limiting requests. Wait a while and try again.' }[r.status] || `Garmin answered with error ${r.status}.`);
    }
  }
  async token() {
    if (!this.key || this.key === 'paste-your-garmin-key') throw new Problem('No Garmin key is saved. Add GARMIN_KEY under Settings, Variables and Secrets in Cloudflare.');
    if (saved.key === this.key && saved.exp - Date.now() > 3e5) return saved.value;
    const value = (await (await this.http('POST', '/personalapitoken-service/personal-api/personal-api-key/token', 'ApiKey ' + this.key, '*/*')).text()).trim();
    let exp = Date.now() + 36e5; try { exp = JSON.parse(atob(value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000 || exp; } catch { /* keep an hour */ }
    saved = { key: this.key, value, exp }; return value;
  }
  async get(path, params) {
    const r = await this.http('GET', path + (params ? '?' + new URLSearchParams(params) : ''), 'Bearer ' + await this.token(), 'application/json');
    const t = await r.text(); if (!t.trim()) return null;
    try { return JSON.parse(t); } catch { throw new Problem('Garmin’s answer wasn’t in the expected form.'); }
  }

  /* what: which readings to fetch. Returns { days, problems }. */
  async days(from, to, what = ['sleep', 'hrv', 'daily', 'vo2']) {
    const days = {}, problems = new Set(), put = (d, v) => { if (typeof d === 'string') Object.assign(days[d.slice(0, 10)] ||= {}, clean(v)); };
    const part = async (name, fn) => { try { await fn(); } catch (e) { if (!(e instanceof Problem)) problems.add(`${name}: Garmin’s answer wasn’t in the expected form (${String(e && e.message || e).slice(0, 80)}).`); else if (/key|reach|too much/.test(e.message) && !/can’t read/.test(e.message)) throw e; else problems.add(`${name}: ${e.message}`); } };
    const read = {
      sleep: ['Sleep', async (a, b) => { for (const x of list(await this.get('/sleep-service/sleep/dailySleepSummariesByDate', { startDate: a, endDate: b }), 'Sleep')) { const n = x.dailySleepDTO || x; put(n.calendarDate, { sleep: hours(num(n.sleepTimeSeconds)), deep: hours(num(n.deepSleepSeconds)), rem: hours(num(n.remSleepSeconds)), light: hours(num(n.lightSleepSeconds)), awake: hours(num(n.awakeSleepSeconds)), bed: stamp(n.sleepStartTimestampLocal), wake: stamp(n.sleepEndTimestampLocal), spo2: num(n.averageSpO2Value ?? x.wellnessSpO2SleepSummaryDTO?.averageSPO2), spo2low: num(n.lowestSpO2Value ?? x.wellnessSpO2SleepSummaryDTO?.lowestSPO2), resp: num(n.averageRespirationValue), score: num(n.sleepScores?.overall?.value) }); } }],
      hrv: ['HRV', async (a, b) => { for (const x of (await this.get(`/hrv-service/hrv/daily/${a}/${b}`))?.hrvSummaries || []) put(x.calendarDate, { hrv: x.lastNightAvg }); }],
      daily: ['Daily summary', async (a, b) => { for (const x of (await this.get('/usersummary-service/v2/dailysummaries', { startDate: a, endDate: b }))?.data || []) put(x.calendarDate, { rhr: x.heartRate?.restingValue, steps: x.movement?.steps?.value, mod: x.intensityMinutes?.moderate, vig: x.intensityMinutes?.vigorous, stress: x.stress?.avgLevel >= 0 ? x.stress.avgLevel : null, battery: x.bodyBattery?.maxValue }); }],
      vo2: ['VO2 max', async (a, b) => { for (const x of await this.get(`/metrics-service/metrics/maxmet/daily/${a}/${b}`) || []) { const v = [x.generic, x.cycling].find(q => q?.calendarDate); if (v) put(v.calendarDate, { vo2: v.vo2MaxPreciseValue || v.vo2MaxValue }); } }]
    };
    for (let a = from; a <= to; a = addDays(a, 28)) { const b = addDays(a, 27) < to ? addDays(a, 27) : to; await Promise.all(what.map(k => part(read[k][0], () => read[k][1](a, b)))); }
    return { days, problems: [...problems] };
  }
  /* HRV through one night, in minutes from that day's midnight. The evening before is negative. */
  async night(date) {
    const out = [], midnight = Date.parse(date + 'T00:00:00Z');
    for (const x of (await this.get('/hrv-service/hrv/' + date))?.hrvReadings || []) { const t = Date.parse(String(x.readingTimeLocal || '').slice(0, 19) + 'Z'); if (x.hrvValue > 0 && isFinite(t)) out.push([Math.round((t - midnight) / 6e4), x.hrvValue]); }
    return out;
  }
  async activities(from, to) {
    const out = [];
    for (let start = 0; start < 600; start += 20) { const page = await this.get('/activitylist-service/activities/search/activities', { start, limit: 20, startDate: from, endDate: to }) || []; out.push(...page.map(activity).filter(s => s.date && s.min > 0)); if (page.length < 20) break; }
    return out;
  }
  async recording(id) {
    const r = await this.http('GET', '/download-service/files/activity/' + id, 'Bearer ' + await this.token(), '*/*');
    return unzipFit(new Uint8Array(await r.arrayBuffer()));
  }
}

const CURVE = [5, 30, 60, 120, 300, 600, 1200, 1800, 3600, 7200];
const sport = k => { k = String(k || '').toLowerCase(); return /run/.test(k) ? 'run' : /cycl|bik|ride/.test(k) ? 'ride' : /swim/.test(k) ? 'swim' : /strength/.test(k) ? 'strength' : 'other'; };
export function activity(a) {
  const kind = sport(a.activityType?.typeKey), s = { garminId: a.activityId, date: (a.startTimeLocal || '').slice(0, 10), kind: 'done', sport: kind, title: a.activityName || 'Activity', min: Math.round((a.movingDuration || a.duration || 0) / 0.6) / 100, hr: a.averageHR, hrMax: a.maxHR, km: a.distance ? Math.round(a.distance) / 1000 : null, up: a.elevationGain, vo2: a.vO2MaxValue, startedAt: a.startTimeGMT };
  if (kind === 'ride') { const c = clean(Object.fromEntries(CURVE.map(d => [d, a['maxAvgPower_' + d] ? Math.round(a['maxAvgPower_' + d]) : null]))); Object.assign(s, { watts: a.avgPower, wp: a.normPower, curve: Object.keys(c).length ? c : null }); } // running power isn't comparable with a cycling threshold
  return clean(s);
}

/* Garmin sends the recording inside a zip. Finds the first .fit entry and unpacks it. */
export async function unzipFit(b) {
  const bad = new Problem('Garmin has no FIT recording for this activity.'), v = new DataView(b.buffer, b.byteOffset, b.byteLength); let e = b.length - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw bad;
  let o = v.getUint32(e + 16, true);
  for (let n = v.getUint16(e + 10, true); n > 0; n--) {
    if (o + 46 > b.length || v.getUint32(o, true) !== 0x02014b50) throw bad;
    const method = v.getUint16(o + 10, true), size = v.getUint32(o + 20, true), full = v.getUint32(o + 24, true), len = v.getUint16(o + 28, true), at = v.getUint32(o + 42, true), name = new TextDecoder().decode(b.subarray(o + 46, o + 46 + len));
    if (/\.fit$/i.test(name)) {
      if (full > 3e7 || at + 30 > b.length) throw bad;
      const d = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = b.subarray(d, d + size);
      return method === 0 ? raw : new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    }
    o += 46 + len + v.getUint16(o + 30, true) + v.getUint16(o + 32, true);
  }
  throw bad;
}
