/* Switchback trainer view: a one-page summary a coach can read in 30 seconds (window.TR).
   build() is pure and tested in Node. render() and page() turn its result into HTML. Nothing here touches the network:
   the athlete opens, prints or downloads the page, and nothing is shared from here.
   It never diagnoses. Each figure carries how far to trust it, using the labels in docs/METHODS.md. */
(function (root) {
const E = root.E, H = root.H, num = E.num, mean = E.mean;
const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), DOW = 'Mon Tue Wed Thu Fri Sat Sun'.split(' ');
const SPORT = { ride: 'Ride', run: 'Run', swim: 'Swim', strength: 'Strength', other: 'Other' };
const TRUST = {
  sessions: ['Reliable', 'Counted from recorded and logged sessions'],
  load: ['Model', 'Load uses power, then pace, then heart rate, then effort. Hilly runs read low'],
  ready: ['Rough guide', 'Switchback’s own open formula. Read the direction, not the number'],
  hrv: ['Fairly reliable', 'Good for trends against the athlete’s own normal, not between people or devices'],
  rhr: ['Reliable', 'Overnight resting heart rate is close to an ECG'],
  sleep: ['Reliable', 'Time asleep is close to a sleep lab. Timing uses bed and wake times only'],
  guard: ['Moderate', 'One study of 5,205 runners linked single-run jumps over 10% with overuse injuries'],
  plan: ['Estimate', 'Loads are worked out from the planned workout'],
  notes: ['Self-reported', 'Typed in by the athlete']
};
const LEVELS = { check: 'Check in first', ease: 'Ease off this week', go: 'Good to train as planned' };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fd = s => { const d = E.parse(s); return d.getDate() + ' ' + MON[d.getMonth()]; }, dow = s => DOW[(E.parse(s).getDay() + 6) % 7];
const r1 = v => v == null ? null : Math.round(v * 10) / 10, pct = (a, b) => Math.round((a / b - 1) * 100);

function volume(sessions, from, to, load) {
  const S = sessions.filter(s => s.kind === 'done' && s.date >= from && s.date <= to), by = {};
  for (const s of S) { const k = SPORT[s.sport] ? s.sport : 'other', b = by[k] = by[k] || { n: 0, h: 0, load: 0 }; b.n++; b.h += (+s.min || 0) / 60; b.load += load(s); }
  return { n: S.length, h: S.reduce((a, s) => a + (+s.min || 0) / 60, 0), load: S.reduce((a, s) => a + load(s), 0), by };
}
/* One health signal over the window: daily values, its normal band from H.baseline, and the 7-day mean against it. */
function signal(days, k, from, today) {
  const pts = []; for (let d = from; d <= today; d = E.addDays(d, 1)) { const v = num(days[d] && days[d][k]); pts.push({ d, v: v != null && v > 0 ? v : null }); }
  const b = H.baseline(days, k, today), w7 = pts.slice(-7).map(p => p.v).filter(v => v != null), m7 = w7.length >= 3 ? mean(w7) : null;
  const band = b.m != null ? { lo: b.lo, hi: b.hi, m: b.m } : null, state = m7 == null || !band ? null : m7 < band.lo ? 'below' : m7 > band.hi ? 'above' : 'inside';
  return { k, pts, n: pts.filter(p => p.v != null).length, n7: w7.length, m7, band, state, baseN: b.n, med: b.med || null };
}

function build({ days = {}, sessions = [], profile = {}, today, load, usual = [], experiments = {} }) {
  load = load || (s => E.sessionLoad(s, profile).load);
  const ago = n => E.addDays(today, -n), from = ago(27), next = E.addDays(today, 7), out = { today, from, to: today, next };
  out.week = volume(sessions, ago(6), today, load); out.month = volume(sessions, from, today, load);
  out.loads = []; for (let d = from; d <= today; d = E.addDays(d, 1)) out.loads.push({ d, v: sessions.filter(s => s.kind === 'done' && s.date === d).reduce((a, s) => a + load(s), 0) });
  const prior = volume(sessions, ago(34), ago(7), load), usualWeek = prior.n >= 6 ? prior.load / 4 : null; out.usualWeek = usualWeek;

  // fitness, fatigue and freshness from the same model the app uses
  const fs = E.fitnessSeries(sessions, profile, today, 7), at = d => fs.find(x => x.date === d);
  if (out.month.n) { const n = at(today), w = at(ago(7)), m = at(ago(28)); out.fitness = { fit: n.fit, fat: n.fat, form: n.form, fit7: w ? w.fit : null, form7: w ? w.form : null, fit28: m ? m.fit : null, nextForm: (at(next) || {}).form }; }

  // readiness: daily score and which parts pulled it over the last week
  const rd = []; for (let d = ago(13); d <= today; d = E.addDays(d, 1)) { const s = H.dayScore(days, d); rd.push({ d, v: s.ready, parts: s.parts }); }
  const m = a => { const v = a.map(x => x.v).filter(x => x != null); return v.length >= 3 ? mean(v) : null; }, pulls = {};
  for (const x of rd.slice(-7)) for (const p of x.parts) (pulls[p.k] = pulls[p.k] || []).push(p.pull);
  out.ready = { pts: rd, now: rd[rd.length - 1].v, m7: m(rd.slice(-7)), prev7: m(rd.slice(0, 7)), parts: Object.entries(pulls).map(([k, a]) => ({ k, pull: mean(a) })).filter(p => Math.abs(p.pull) >= .5).sort((a, b) => Math.abs(b.pull) - Math.abs(a.pull)) };

  out.hrv = signal(days, 'hrv', from, today); out.rhr = signal(days, 'rhr', from, today); out.sleep = signal(days, 'sleep', from, today);
  out.hrvLow = [0, 1, 2, 3, 4].map(i => { const v = num((days[ago(i)] || {}).hrv), b = H.baseline(days, 'hrv', ago(i)); return v > 0 && b.m != null ? b.z(v) < -1 : null; }).filter(x => x != null);
  const sl7 = out.sleep.pts.slice(-7).map(p => p.v).filter(v => v != null);
  out.sleep.short = sl7.filter(v => v < 6).length; out.sleep.m28 = out.sleep.n >= 7 ? mean(out.sleep.pts.map(p => p.v).filter(v => v != null)) : null;
  out.sleep.reg = H.regularity(days, from, today);

  out.alerts = H.alerts(days, sessions, profile, today, load, usual);
  const g = H.runGuide(sessions, E.addDays(today, 1));
  out.plan = sessions.filter(s => s.kind === 'planned' && s.date > today && s.date <= next).sort((a, b) => a.date < b.date ? -1 : 1).map(s => {
    const km = s.sport === 'run' ? num(s.km) || E.runKm(s, profile) : null; return { date: s.date, title: s.title || SPORT[s.sport] || 'Session', sport: SPORT[s.sport] ? s.sport : 'other', min: +s.min || 0, load: load(s), km, over: !!(g && km && km > g.limit) };
  });
  out.planLoad = out.plan.reduce((a, s) => a + s.load, 0);
  out.guard = g && { longest: g.longest, limit: g.limit, over: out.plan.filter(p => p.over) };
  out.missed = sessions.filter(s => s.kind === 'planned' && s.date >= ago(6) && s.date < today).length;

  // notes and tags, newest first
  out.notes = []; for (let d = today; d >= from; d = E.addDays(d, -1)) { const x = days[d]; if (!x) continue; const t = [];
    if (x.tag && x.tag !== 'rest') t.push(x.tag === 'holiday' ? 'travel or holiday' : x.tag); if (x.med) t.push('medicine change'); if (num(x.drinks) > 0) t.push(x.drinks + (x.drinks == 1 ? ' drink' : ' drinks'));
    if (num(x.feel) != null) t.push('felt ' + x.feel + '/5'); const onlyFeel = t.length === 1 && num(x.feel) != null && !x.note; if ((t.length || x.note) && !(onlyFeel && x.feel >= 3)) out.notes.push({ d, tags: t, note: x.note ? String(x.note).slice(0, 200) : '' }); }
  const feel = [0, 1, 2, 3, 4, 5, 6].map(i => num((days[ago(i)] || {}).feel)).filter(v => v != null); out.feel7 = feel.length >= 2 ? mean(feel) : null;
  out.sickOn = [0, 1, 2].map(ago).find(d => days[d] && (days[d].tag === 'ill' || days[d].tag === 'injured')) || null;
  out.medOn = [...Array(14).keys()].map(ago).find(d => days[d] && days[d].med) || null;
  out.drinkDays = out.notes.filter(x => x.d > ago(7) && num((days[x.d] || {}).drinks) > 0).length;

  // sources and date range
  const src = {}; for (let d = from; d <= today; d = E.addDays(d, 1)) { const x = days[d]; if (x && ['hrv', 'rhr', 'sleep'].some(k => num(x[k]) != null)) { const s = x.source || 'Typed in'; src[s] = (src[s] || 0) + 1; } }
  const ss = sessions.filter(s => s.kind === 'done' && s.date >= from && s.date <= today), gar = ss.filter(s => s.garminId).length;
  out.sources = { health: Object.entries(src).map(([name, n]) => ({ name, n })), garmin: gar, other: ss.length - gar };

  // lifting and finished self-tests, when those parts of the app are loaded
  out.lifts = root.ST ? root.ST.summary(sessions, today).filter(l => l.main && l.recent) : [];
  out.trials = root.X ? Object.values(experiments).filter(x => x && Array.isArray(x.plan) && x.status !== 'stopped').map(x => { const r = root.X.analyse(x, days, today), h = root.X.HABITS[x.habit]; return r.finished && r.verdict !== 'early' && r.verdict !== 'thin' && h ? { habit: h.name, outcome: root.X.OUTCOMES[x.outcome][0], end: root.X.endOf(x), say: r.words[0] + (r.verdict === 'clear' ? (r.better ? ', for the better,' : ', for the worse,') : ''), n: r.n } : null; }).filter(Boolean).sort((a, b) => a.end < b.end ? 1 : -1).slice(0, 3) : [];
  Object.assign(out, verdict(out)); out.questions = questions(out);
  return out;
}

/* The top line. Each rule is listed with the figure that fired it, so a coach can check it. Check beats ease beats go. */
function verdict(o) {
  const R = [], add = (level, k, text) => R.push({ level, k, text }), title = t => o.alerts.some(a => a.title === t);
  if (o.sickOn) add('check', 'sick', `Marked ${(o.notes.find(n => n.d === o.sickOn) || { tags: ['ill'] }).tags[0]} on ${fd(o.sickOn)}.`);
  for (const a of o.alerts) if (a.level === 'high' || a.title === 'Several signals moved together') add('check', 'alert', a.title + '.');
  if (o.month.n < 3 && !o.hrv.band && !o.rhr.band) add('check', 'thin', 'Too little data to judge: fewer than 3 sessions in 28 days and no health baseline yet.');
  const low = o.hrvLow.filter(Boolean).length; if (o.hrvLow.length >= 4 && low >= 4) add('ease', 'hrv', `HRV below usual on ${low} of the last ${o.hrvLow.length} nights.`);
  if (o.rhr.state === 'above') add('ease', 'rhr', `Resting heart rate averaged ${r1(o.rhr.m7)} bpm this week, above the normal band (${r1(o.rhr.band.lo)}–${r1(o.rhr.band.hi)}).`);
  if (o.sleep.n7 >= 5 && o.sleep.m7 < 6) add('ease', 'sleep', `Sleep averaged ${r1(o.sleep.m7)} h over the last week.`);
  if (o.fitness && o.fitness.form < -30) add('ease', 'form', `Freshness is ${Math.round(o.fitness.form)}, below −30.`);
  if (o.ready.m7 != null && o.ready.m7 < 50) add('ease', 'ready', `Readiness averaged ${Math.round(o.ready.m7)} this week, where 70 is their normal.`);
  if (o.usualWeek > 60 && o.week.load > o.usualWeek * 1.5) add('ease', 'jump', `Last 7 days held ${pct(o.week.load, o.usualWeek)}% more load than a usual recent week.`);
  if (o.usualWeek > 60 && o.planLoad > o.usualWeek * 1.5) add('ease', 'planjump', `Next 7 days plan ${pct(o.planLoad, o.usualWeek)}% more load than a usual recent week.`);
  for (const p of o.guard ? o.guard.over : []) add('ease', 'guard', `Planned run on ${dow(p.date)} ${fd(p.date)} is about ${r1(p.km)} km, over the step-up guard of ${r1(o.guard.limit)} km.`);
  const own = { 'HRV has been low for days': 'hrv', 'Your HRV is low': 'hrv', 'Your resting heart rate is up': 'rhr', 'Short on sleep this week': 'sleep', 'Training jumped this week': 'jump' };
  for (const a of o.alerts) if (a.level === 'watch' && a.title !== 'VO₂ max has slipped' && a.title !== 'Several signals moved together' && !R.some(r => r.k === own[a.title])) add('ease', 'alert', a.title + '.');
  const level = R.some(r => r.level === 'check') ? 'check' : R.some(r => r.level === 'ease') ? 'ease' : 'go';
  if (level === 'go') {
    if (o.hrv.state === 'inside' || o.rhr.state === 'inside') add('go', 'ok', [o.hrv.state === 'inside' && 'HRV', o.rhr.state === 'inside' && 'resting heart rate'].filter(Boolean).join(' and ').replace(/^./, c => c.toUpperCase()) + ' inside their normal band this week.');
    if (o.fitness) add('go', 'ok', `Freshness is ${Math.round(o.fitness.form)}, inside the usual training range.`);
    if (o.sleep.m7 != null) add('go', 'ok', `Sleep averaged ${r1(o.sleep.m7)} h over the last week.`);
    if (!R.length) add('go', 'ok', 'No warning signs in the data.');
  }
  return { level, headline: LEVELS[level], reasons: R.filter(r => r.level === level) };
}

/* Questions to ask, each tied to what the data shows. They prompt a conversation and never name a condition. */
function questions(o) {
  const q = [], low = o.hrvLow.filter(Boolean).length;
  if (o.sickOn) q.push(`They marked themselves ${(o.notes.find(n => n.d === o.sickOn) || { tags: ['ill'] }).tags[0]} on ${fd(o.sickOn)}. Are the symptoms gone, and what feels okay to do?`);
  const sev = o.alerts.find(a => a.title === 'Several signals moved together'); if (sev) q.push(`${sev.text.split('. ')[0].replace(/^Your /, 'Their ').replace('your own', 'their own')}. How do they feel? Any sore throat, poor sleep, stress or drinks?`);
  if (low >= 3 && !sev) q.push(`HRV was low ${low} of the last ${o.hrvLow.length} nights. How have sleep, stress, alcohol and general health been?`);
  if (o.rhr.state === 'above') q.push('Resting heart rate is above their normal. Any heat, poor sleep, or feeling run down?');
  if (o.sleep.n7 >= 5 && (o.sleep.m7 < 6.5 || o.sleep.short >= 3)) q.push(`Sleep was under 6 h on ${o.sleep.short} of the last ${o.sleep.n7} nights. What’s getting in the way?`);
  else if (o.sleep.reg && o.sleep.reg.v < 70) q.push(`Sleep timing is irregular (${Math.round(o.sleep.reg.v)} out of 100). Are bed and wake times shifting with work or travel?`);
  if (o.usualWeek > 60 && o.week.load > o.usualWeek * 1.3) q.push(`Load was ${pct(o.week.load, o.usualWeek)}% above a usual week. Was that planned, and how do the legs feel?`);
  if (o.fitness && o.fitness.form < -25) q.push('Freshness is low. Do they feel tired going into sessions?');
  if (o.guard && o.guard.over.length) q.push(`A planned run steps up past ${r1(o.guard.limit)} km. Shorten it, or split the distance?`);
  if (o.missed) q.push(`${o.missed} planned ${o.missed === 1 ? 'session was' : 'sessions were'} not done this week. What got in the way?`);
  if (o.medOn) q.push(`A medicine change was noted on ${fd(o.medOn)}. Heart rate and HRV may shift for about two weeks, so is the change settled?`);
  if (o.drinkDays >= 3) q.push(`Drinks were logged on ${o.drinkDays} days this week. How do mornings after feel?`);
  if (o.feel7 != null && o.feel7 <= 2.5) q.push(`They rated how they felt ${r1(o.feel7)} out of 5 on average. What would make training feel better?`);
  if (o.notes.some(n => n.tags.includes('travel or holiday') && n.d >= E.addDays(o.today, -7))) q.push('They’ve been travelling. Any time-zone change or missed sleep?');
  if (!q.length && o.reasons.some(r => r.k === 'thin')) q.push('There’s too little data here. How has training gone lately, and could they log sessions or connect a device?');
  if (!q.length) q.push('Nothing stands out. How do they feel, and what’s coming up this week outside training?');
  return q.slice(0, 6);
}

/* ---------- HTML ---------- */
const f0 = v => v == null || !isFinite(v) ? '–' : Math.round(v).toLocaleString('en'), f1 = v => v == null || !isFinite(v) ? '–' : (+v).toFixed(1);
const hh = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0'); };
const tag = k => `<span class="tr-trust" title="${esc(TRUST[k][1])}">${esc(TRUST[k][0])}</span>`;
const sign = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + f0(Math.abs(v));
/* Sparkline: a line over 28 days with the normal band shaded. Gaps stay gaps. */
function spark(pts, band, label, bars) {
  const W = 280, Hh = 64, P = 4, vals = pts.map(p => p.v).filter(v => v != null);
  if (vals.length < 2 || (bars && !vals.some(v => v > 0))) return band === undefined ? '' : `<p class="tr-none">Not enough data</p>`;
  let lo = Math.min(...vals, band ? band.lo : Infinity), hi = Math.max(...vals, band ? band.hi : -Infinity); if (bars) lo = 0; if (hi - lo < 1e-9) { hi += 1; lo -= bars ? 0 : 1; }
  const x = i => P + i * (W - 2 * P) / (pts.length - 1), y = v => Hh - P - (v - lo) / (hi - lo) * (Hh - 2 * P);
  let s = `<svg class="tr-spark" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}">`;
  if (band) s += `<rect class="tr-band" x="0" width="${W}" y="${y(band.hi).toFixed(1)}" height="${Math.max(1, y(band.lo) - y(band.hi)).toFixed(1)}"/>`;
  s += `<line class="tr-wk" x1="${x(pts.length - 7.5).toFixed(1)}" x2="${x(pts.length - 7.5).toFixed(1)}" y1="0" y2="${Hh}"/>`;
  if (bars) { const bw = (W - 2 * P) / pts.length * .7; s += pts.map((p, i) => p.v ? `<rect class="tr-bar" x="${(x(i) - bw / 2).toFixed(1)}" width="${bw.toFixed(1)}" y="${y(p.v).toFixed(1)}" height="${(Hh - P - y(p.v)).toFixed(1)}"/>` : '').join(''); }
  else { let d = '', on = false; pts.forEach((p, i) => { if (p.v == null) { on = false; return; } d += (on ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1); on = true; }); s += `<path class="tr-line" d="${d}"/>`; const li = pts.map(p => p.v != null).lastIndexOf(true); s += `<circle class="tr-dot" cx="${x(li).toFixed(1)}" cy="${y(pts[li].v).toFixed(1)}" r="3"/>`; }
  return s + '</svg>';
}
function cell(name, sig, unit, trust, digits) {
  const f = digits ? f1 : f0, b = sig.band, st = { below: 'below normal', above: 'above normal', inside: 'inside normal' }[sig.state];
  return `<div class="tr-cell"><div class="tr-ch"><h3>${name}</h3>${tag(trust)}</div><p class="tr-fig">${sig.m7 == null ? '–' : f(sig.m7)}<small> ${unit} 7-day mean</small></p>${sig.n ? spark(sig.pts, b, name + ' over 28 days') : ''}
  <p class="tr-sub">${b ? `Normal ${f(b.lo)}–${f(b.hi)} ${unit}${st ? `, <b class="tr-${sig.state}">${st}</b>` : ''}` : sig.n ? `Learning their normal (${sig.baseN} of 14 days)` : 'No readings'}</p></div>`;
}
function render(o) {
  const lv = o.level, w = o.week, m = o.month, sports = Object.keys(SPORT).filter(k => m.by[k]), F = o.fitness, R = o.ready;
  const dateRange = `${fd(o.from)} – ${fd(o.to)} ${o.to.slice(0, 4)}`;
  const vol = (lbl, v) => `<div class="tr-vol"><h3>${lbl}</h3><p class="tr-fig">${f0(v.n)}<small> sessions</small></p><p class="tr-fig2">${hh(v.h)} <span>·</span> load ${f0(v.load)}</p></div>`;
  const PN = { hrv: 'HRV', rhr: 'resting heart rate', sleep: 'sleep', resp: 'breathing rate' };
  let h = `<article class="tr" aria-labelledby="trH">
<div class="tr-head"><div><p class="tr-kick">For your coach · private to the athlete</p><h1 id="trH" data-t="Training summary">Training summary</h1></div><p class="tr-range"><b>${dateRange}</b><span>Last 28 days, plan to ${fd(o.next)}</span></p></div>
<section class="tr-top tr-${lv}"><p class="tr-kick">This week</p><h2>${esc(o.headline)}</h2><ul>${o.reasons.map(r => `<li>${esc(r.text)}</li>`).join('')}</ul><p class="tr-how">Chosen by fixed rules from the data below, not by a person. See “How this is chosen” at the end.</p></section>
<section class="tr-grid tr-g1"><div class="tr-blk"><div class="tr-ch"><h2>Training</h2>${tag('sessions')}</div><div class="tr-vols">${vol('Last 7 days', w)}${vol('Last 28 days', m)}</div>
${sports.length ? `<table class="tr-tab"><thead><tr><th>Sport, 28 days</th><th>Sessions</th><th>Hours</th><th>Load</th></tr></thead><tbody>${sports.map(k => `<tr><td><i class="tr-sw" style="--c:var(--${k})"></i>${SPORT[k]}</td><td>${m.by[k].n}</td><td>${hh(m.by[k].h)}</td><td>${f0(m.by[k].load)}</td></tr>`).join('')}</tbody></table>` : '<p class="tr-none">No sessions in the last 28 days.</p>'}</div>
<div class="tr-blk"><div class="tr-ch"><h2>Fitness and freshness</h2>${tag('load')}</div>${F ? `<div class="tr-trio"><div><h3>Fitness</h3><p class="tr-fig">${f0(F.fit)}</p><p class="tr-sub">${F.fit7 != null ? sign(F.fit - F.fit7) + ' in 7 days' : ''}${F.fit28 != null ? ', ' + sign(F.fit - F.fit28) + ' in 28' : ''}</p></div><div><h3>Fatigue</h3><p class="tr-fig">${f0(F.fat)}</p><p class="tr-sub">7-day load average</p></div><div><h3>Freshness</h3><p class="tr-fig">${sign(F.form)}</p><p class="tr-sub">${F.nextForm != null ? sign(F.nextForm) + ' by ' + fd(o.next) + ' if the plan is done' : ''}</p></div></div>` : '<p class="tr-none">No sessions to model.</p>'}
<div class="tr-ch tr-gap"><h3>Readiness</h3>${tag('ready')}</div>${R.m7 != null ? `<p class="tr-fig2">${f0(R.m7)} this week${R.prev7 != null ? `, ${f0(R.prev7)} the week before` : ''} <span class="tr-dim">(70 is their normal)</span></p><p class="tr-sub">${R.parts.length ? R.parts.slice(0, 3).map(p => `${PN[p.k]} ${p.pull < 0 ? 'pulled it down' : 'lifted it'} ${f1(Math.abs(p.pull))}`).join(', ').replace(/^./, c => c.toUpperCase()) + ' points a day on average.' : 'No part moved it much.'}</p>` : '<p class="tr-none">Needs HRV and resting heart rate with a baseline.</p>'}</div></section>
<section class="tr-mult"><div class="tr-ch"><h2>Last 28 days against their own normal</h2><span class="tr-dim tr-key"><i class="tr-kb"></i>normal band <i class="tr-kw"></i>last 7 days to the right</span></div><div class="tr-cells">
<div class="tr-cell"><div class="tr-ch"><h3>Daily load</h3>${tag('load')}</div><p class="tr-fig">${f0(w.load)}<small> this week</small></p>${w.load || m.load ? spark(o.loads, null, 'Daily load over 28 days', true) : ''}<p class="tr-sub">${o.usualWeek ? `Usual recent week ${f0(o.usualWeek)}` : 'Not enough history for a usual week'}</p></div>
${cell('HRV', o.hrv, 'ms', 'hrv')}${cell('Resting HR', o.rhr, 'bpm', 'rhr')}${cell('Sleep', o.sleep, 'h', 'sleep', 1)}</div>
${o.sleep.n ? `<p class="tr-sub">Sleep: ${o.sleep.short} of the last ${o.sleep.n7} nights under 6 h${o.sleep.m28 != null ? `, ${f1(o.sleep.m28)} h average over 28 days` : ''}${o.sleep.reg ? `. Timing regularity ${f0(o.sleep.reg.v)} out of 100 (80 or more is steady)` : ''}.</p>` : ''}${o.hrv.med || o.rhr.med ? `<p class="tr-sub">Baselines restart after the medicine change on ${fd(o.hrv.med || o.rhr.med)}.</p>` : ''}</section>
<section class="tr-grid tr-g2"><div class="tr-blk"><div class="tr-ch"><h2>Next 7 days</h2>${tag('plan')}</div>${o.plan.length ? `<table class="tr-tab"><thead><tr><th>Day</th><th>Session</th><th>Time</th><th>Load</th></tr></thead><tbody>${o.plan.map(p => `<tr${p.over ? ' class="tr-over"' : ''}><td>${dow(p.date)} ${fd(p.date)}</td><td><i class="tr-sw" style="--c:var(--${p.sport})"></i>${esc(p.title)}${p.km ? ` <span class="tr-dim">${f1(p.km)} km</span>` : ''}${p.over ? ' <b>over guard</b>' : ''}</td><td>${p.min ? hh(p.min / 60) : '–'}</td><td>${f0(p.load)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="3">Total${o.usualWeek ? ` <span class="tr-dim">(usual week ${f0(o.usualWeek)})</span>` : ''}</td><td>${f0(o.planLoad)}</td></tr></tfoot></table>` : '<p class="tr-none">Nothing planned.</p>'}
<div class="tr-ch tr-gap"><h3>Long-run step-up guard</h3>${tag('guard')}</div><p class="tr-sub">${o.guard ? `Longest run in 30 days ${f1(o.guard.longest)} km, so keep the next under ${f1(o.guard.limit)} km.${o.guard.over.length ? ` <b class="tr-above">${o.guard.over.length} planned ${o.guard.over.length === 1 ? 'run goes' : 'runs go'} over.</b>` : ''}` : 'Fewer than 3 runs in 30 days, so there’s nothing to judge.'}</p></div>
<div class="tr-blk"><div class="tr-ch"><h2>Warning signs</h2></div>${o.alerts.length ? `<ul class="tr-al">${o.alerts.map(a => `<li class="tr-${a.level}"><b>${esc(a.title)}</b> ${esc(a.text)}</li>`).join('')}</ul>` : '<p class="tr-none">None from the app’s checks.</p>'}
<div class="tr-ch tr-gap"><h2>Notes and tags</h2>${tag('notes')}</div>${o.feel7 != null ? `<p class="tr-fig2">Felt ${f1(o.feel7)} out of 5 on average this week</p>` : ''}${o.notes.length ? `<ul class="tr-notes">${o.notes.slice(0, 10).map(n => `<li><b>${dow(n.d)} ${fd(n.d)}</b> ${esc(n.tags.join(', '))}${n.note ? `${n.tags.length ? '. ' : ''}<q>${esc(n.note)}</q>` : ''}</li>`).join('')}</ul>${o.notes.length > 10 ? `<p class="tr-sub">${o.notes.length - 10} older entries not shown.</p>` : ''}` : '<p class="tr-none">No notes or tags.</p>'}</div></section>
${o.lifts.length || o.trials.length ? `<section class="tr-grid tr-g3">${o.lifts.length ? `<div class="tr-blk"><div class="tr-ch"><h2>Main lifts</h2><span class="tr-trust">Estimate</span></div><table class="tr-tab"><thead><tr><th>Lift</th><th>One-rep max, 8 weeks</th><th>Of best</th><th>A year</th></tr></thead><tbody>${o.lifts.map(l => `<tr><td>${esc(l.ex)}</td><td>${f0(l.recent.v)} kg</td><td>${f0(l.ofBest * 100)}%</td><td>${l.trend.perYear == null ? '–' : sign(l.trend.perYear * 100) + '%'}</td></tr>`).join('')}</tbody></table></div>` : ''}${o.trials.length ? `<div class="tr-blk"><div class="tr-ch"><h2>Their own habit tests</h2><span class="tr-trust">One person</span></div><ul class="tr-notes">${o.trials.map(t => `<li><b>${esc(t.habit)}</b> ${esc(t.say)} in ${esc(t.outcome)}, ${t.n[0]} and ${t.n[1]} mornings, ended ${fd(t.end)}</li>`).join('')}</ul></div>` : ''}</section>` : ''}
<section class="tr-q"><h2>Questions to ask the athlete</h2><ol>${o.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ol></section>
<div class="tr-foot"><p><b>Data.</b> ${dateRange}. Health readings: ${o.sources.health.length ? o.sources.health.map(s => `${esc(s.name)} (${s.n} of 28 days)`).join(', ') : 'none'}. Sessions: ${o.sources.garmin ? `${o.sources.garmin} from Garmin, ` : ''}${o.sources.other} logged or imported. Made ${fd(o.today)} ${o.today.slice(0, 4)} by Switchback, on the athlete’s device.</p>
<p><b>How this is chosen.</b> “Check in first” if they marked illness or injury in the last 3 days, a serious alert fired, several signals moved together, or there’s too little data. Otherwise “Ease off this week” if any of these holds: HRV low 4 of 5 nights, resting heart rate above normal, under 6 h sleep, freshness below −30, readiness under 50, a week or plan 50% above a usual week, a planned run over the guard, or another warning alert. Otherwise “Good to train as planned”.</p>
<p><b>Limits.</b> Consumer wearables, judged against the athlete’s own normal. Trust labels show how far each reading goes. This is not medical advice and never a diagnosis.</p></div>
</article>`;
  return h;
}

/* Styles. On screen they follow the app (dark, Lexend, one tight corner). In print and in the downloaded page: white paper, black ink. */
const CSS = `.tr{--t-r:22px 22px 22px 5px;display:grid;gap:16px;max-width:1080px;margin:auto;padding:8px 16px 40px;font-variant-numeric:tabular-nums}
.tr section{padding:0;border:0}.tr h1{font-size:clamp(28px,4vw,40px);letter-spacing:-.02em}.tr h2{font-size:1.125rem;letter-spacing:-.005em}.tr h3{font-size:.8125rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--dim)}
.tr ul,.tr ol{margin:0;padding-inline-start:20px;display:grid;gap:4px}.tr p{max-width:none}
.tr-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:8px 24px;border-bottom:2px solid var(--ink);padding-bottom:10px}
.tr-kick{font-size:.8125rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dim)}.tr-range{display:grid;text-align:end;font-size:.9375rem}.tr-range span{color:var(--dim);font-size:.8125rem}
.tr-top{background:var(--panel);border-radius:var(--t-r);padding:20px 22px!important;display:grid;gap:8px;border-inline-start:8px solid var(--c)}.tr-top h2{font-size:clamp(26px,3.6vw,36px);letter-spacing:-.02em;color:var(--c)}.tr-top ul{font-size:1rem}
.tr-go{--c:var(--ready)}.tr-ease{--c:var(--run)}.tr-check{--c:var(--load)}.tr-how{font-size:.8125rem;color:var(--dim)}
.tr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.tr-blk,.tr-mult,.tr-q{background:var(--panel);border-radius:var(--t-r);padding:18px 20px!important;display:grid;gap:10px;align-content:start}
.tr-ch{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px}.tr-trust{font-size:.75rem;font-weight:500;color:var(--dim);border:1px solid var(--edge);border-radius:10px 10px 10px 3px;padding:1px 8px;white-space:nowrap}
.tr-fig{font-size:2rem;font-weight:700;line-height:1.1}.tr-fig small{font-size:.8125rem;font-weight:500;color:var(--dim)}.tr-fig2{font-size:1rem;font-weight:600}.tr-fig2 span,.tr-dim{color:var(--dim);font-weight:400}
.tr-sub,.tr-none{font-size:.875rem;color:var(--dim)}.tr-sub b{color:var(--ink)}.tr-vols,.tr-trio{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tr-trio{grid-template-columns:repeat(3,minmax(0,1fr))}.tr-vols>div,.tr-trio>div{border-top:2px solid var(--line);padding-top:8px}
.tr-tab{font-size:.875rem}.tr-tab th{font-size:.75rem;color:var(--dim);font-weight:600}.tr-tab th,.tr-tab td{padding:5px 8px 5px 0}.tr-tab tfoot td{font-weight:600;border-bottom:0}.tr-tab td:last-child,.tr-tab th:last-child{text-align:end;padding-inline-end:0}.tr-over td{color:var(--run)}
.tr-sw{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--c);margin-inline-end:7px}
.tr-cells{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 20px}.tr-cell{display:grid;gap:4px;align-content:start;border-top:2px solid var(--ink);padding-top:8px}.tr-cell .tr-fig{font-size:1.625rem}
.tr-spark{display:block;width:100%;height:64px}.tr-band{fill:var(--soft)}.tr-line{fill:none;stroke:var(--ready);stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}.tr-dot{fill:var(--ready)}.tr-bar{fill:var(--load)}.tr-wk{stroke:var(--edge);stroke-dasharray:2 3;vector-effect:non-scaling-stroke}
.tr-key{font-size:.8125rem;display:flex;align-items:center;gap:6px}.tr-kb,.tr-kw{display:inline-block;width:16px;height:10px;background:var(--soft)}.tr-kw{width:0;height:12px;border-left:1px dashed var(--edge);margin-inline-start:8px}
.tr-below,.tr-above{color:var(--run)!important}.tr-inside{color:var(--ready)!important}
.tr-al{list-style:none;padding:0!important;gap:8px!important;font-size:.875rem}.tr-al li{border-inline-start:3px solid var(--edge);padding-inline-start:10px;color:var(--dim)}.tr-al b{display:block;color:var(--ink)}.tr-al .tr-high{border-color:var(--load)}.tr-al .tr-watch{border-color:var(--run)}
.tr-notes{list-style:none;padding:0!important;font-size:.875rem}.tr-notes q{color:var(--dim)}.tr-q ol{font-size:1rem;gap:6px}
.tr-foot{display:grid;gap:6px;font-size:.8125rem;color:var(--dim);border-top:1px solid var(--line);padding-top:12px}.tr-foot b{color:var(--ink)}
.tr-gap{margin-top:14px}.trbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;max-width:1080px;margin:auto;padding:18px 16px 4px}.trbar p{font-size:.875rem;color:var(--dim)}
@media(max-width:820px){.tr-grid{grid-template-columns:minmax(0,1fr)}.tr-cells{grid-template-columns:repeat(2,minmax(0,1fr))}.tr-range{text-align:start}}
@media(max-width:480px){.tr-cells,.tr-vols{grid-template-columns:minmax(0,1fr)}.tr-trio .tr-fig{font-size:1.5rem}.tr-tab{font-size:.8125rem}}
@media print{
:root{--bg:#fff;--panel:#fff;--ink:#000;--dim:#3a3a3a;--line:#c8c8c8;--soft:#e4e4e4;--edge:#777;--ready:#000;--load:#000;--run:#000;--ride:#555;--swim:#999;--strength:#333;--other:#bbb}
@page{size:A4;margin:0}
.tr-blk .tr-tab td,.tr-blk .tr-tab th{padding-block:1px!important}.tr-blk .tr-notes{display:block;columns:2;column-gap:10px}.tr-cell .tr-sub{font-size:7.5pt}
html{color-scheme:light}html,body{background:#fff!important;color:#000!important;font-size:10.5pt;overflow:visible!important}
body>header,#nav,#note,footer,#toast,#tip,.sub,.trbar,dialog{display:none!important}main,.wrap{padding:0!important;max-width:none!important}
.tr-gap{margin-top:3px}.tr{padding:8mm 11mm;gap:6px;line-height:1.3;max-width:none;font-size:9.5pt;box-decoration-break:clone;-webkit-box-decoration-break:clone}.tr-blk,.tr-mult,.tr-q{gap:6px}.tr-tab th,.tr-tab td{padding-block:3px}.tr-trio .tr-fig,.tr-vols .tr-fig{font-size:14pt}.tr h1{font-size:20pt}.tr h2{font-size:11pt}.tr-top h2{font-size:16pt}.tr-top{gap:4px}
.tr-top,.tr-blk,.tr-mult,.tr-q{padding:0!important;border-radius:0;background:none}.tr-top{border-inline-start:5px solid #000;padding-inline-start:12px!important}.tr-top ul{font-size:10pt}
.tr-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px}.tr-cells{grid-template-columns:repeat(4,minmax(0,1fr))!important}.tr-vols{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.tr-fig{font-size:16pt}.tr-cell .tr-fig{font-size:14pt}.tr-spark{height:38px}.tr-sub,.tr-none,.tr-tab,.tr-al,.tr-notes{font-size:8.5pt}.tr-q ol{font-size:9.5pt}.tr-foot{font-size:7.5pt}
.tr-top,.tr-blk,.tr-mult,.tr-q,.tr-cell,tr,li{break-inside:avoid}.tr-q{break-before:auto}.tr-below,.tr-above,.tr-over td{font-weight:700}
}`;
const PAPER = `:root{color-scheme:light;--bg:#fff;--panel:#f3f4f6;--ink:#111317;--dim:#50565f;--line:#d9dce1;--soft:#e2e5ea;--edge:#8a9099;--ready:#0b6f8f;--load:#b8325a;--run:#a85a00;--ride:#2f6fca;--swim:#138a78;--strength:#7a4fc4;--other:#6b7179}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 Lexend,system-ui,-apple-system,"Segoe UI",sans-serif}h1,h2,h3{margin:0;line-height:1.1}p{margin:0}
table{border-collapse:collapse;width:100%}th,td{text-align:start;border-bottom:1px solid var(--line)}`;
/* A self-contained page for download: no scripts, no fonts fetched, no links out. */
const page = o => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Training summary ${esc(o.from)} to ${esc(o.to)}</title><style>${PAPER}\n${CSS}</style></head><body>${render(o)}</body></html>`;

root.TR = { build, verdict, questions, render, page, spark, CSS, TRUST, LEVELS };
})(typeof window === 'undefined' ? globalThis : window);
