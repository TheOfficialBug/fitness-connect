/* Switchback sleep screen: one night in detail (stages and HRV on one clock), then nights side by side.
   app.js passes in its helpers (X). Calculations live in sleep.js (SL). */
(function (root) {
const SL = root.SL;
const css = document.createElement('style');
css.textContent = `.sl-head{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-end;justify-content:space-between}
.sl-strip{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;align-items:end}.sl-strip button{display:grid;align-content:end;justify-items:center;gap:4px;height:92px;padding:4px 0;border:0;border-radius:10px 10px 10px 3px;background:none;font-size:0.75rem;font-weight:500;color:var(--dim)}
.sl-strip i{display:block;width:62%;max-width:22px;border-radius:5px 5px 5px 2px;background:var(--sleep);opacity:.55}.sl-strip button[aria-pressed=true]{background:var(--soft);color:var(--ink)}.sl-strip button[aria-pressed=true] i{background:var(--ready);opacity:1}
.sl-step{display:flex;gap:6px;align-items:center}.sl-step button{min-width:44px;min-height:44px;justify-content:center}
.sl-row{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:4px 14px;align-items:center;width:100%;text-align:start;border:0;border-radius:14px 14px 14px 4px;padding:10px 12px;font-weight:400}.sl-row[aria-pressed=true]{background:var(--soft)}
.sl-bar{position:relative;height:14px;background:var(--soft);border-radius:7px}.sl-row[aria-pressed=true] .sl-bar{background:var(--bg)}.sl-bar i{position:absolute;inset:0 auto 0 0;border-radius:7px;background:var(--c)}.sl-bar b{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink)}
.sl-row .sl-t{font-variant-numeric:tabular-nums;font-weight:600;text-align:end}.sl-row small{grid-column:2/-1;color:var(--dim);font-size:0.8125rem}
.sl-cmp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px}.sl-vs{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;font-size:0.875rem;align-items:center}.sl-vs .sl-bar{grid-column:1/-1;margin-bottom:6px}
.sl-log td,.sl-log th{white-space:nowrap}.sl-log button{border:0;padding:0;min-height:36px;font-weight:600;text-decoration:underline;text-underline-offset:3px}.sl-log tr[data-on] td{background:var(--soft)}
@media(max-width:600px){.sl-strip{gap:2px}.sl-strip button{font-size:0.6875rem}.sl-hide{display:none}}`;
document.head.appendChild(css);

const clock = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const info = c => SL.STAGES.find(s => s.c === c);
const gap = (X, a, b) => { const d = Math.round((a - b) * 60); return Math.abs(d) < 10 ? 'about your usual' : `${X.hm(Math.abs(d) / 60).replace(/ min$/, ' minutes')} ${d > 0 ? 'over' : 'under'} your usual`; };

/* ---------- one night: hypnogram above, HRV below, one clock ---------- */
function nightTimeline(X, day, date, sel) { return (w, h) => {
  const { segs, readings } = SL.within(day), L = 46, usual = SL.usual(X.S.days, 'hrv', date), hasS = segs.length > 0, hasH = readings.length > 1;
  const from = Math.min(hasS ? segs[0].a : Infinity, hasH ? readings[0][0] : Infinity), to = Math.max(hasS ? segs[segs.length - 1].b : -Infinity, hasH ? readings[readings.length - 1][0] : -Infinity);
  const x = m => L + (w - L - 4) * (m - from) / (to - from || 1), rowH = 30, top = 4, sEnd = hasS ? top + rowH * 4 : 0, hTop = hasS ? sEnd + 34 : 22, hBot = h - 24;
  let g = '';
  const first = Math.ceil(from / 60) * 60, every = w < 520 ? 120 : 60;
  for (let m = first; m <= to; m += every) g += `<line x1="${x(m)}" x2="${x(m)}" y1="${top}" y2="${hBot}" stroke="var(--line)"/><text class="d" x="${x(m)}" y="${h - 4}" text-anchor="middle">${clock(m)}</text>`;
  if (hasS) {
    SL.STAGES.forEach((s, i) => { g += `<text class="d" x="0" y="${top + rowH * i + 20}">${s.name}</text>`; });
    let prev = null;
    for (const q of segs) { const i = SL.STAGES.findIndex(s => s.c === q.c); if (i < 0) { prev = null; continue; } const y = top + rowH * i + 6, on = !sel || sel === q.c;
      if (prev != null) g += `<line x1="${x(q.a)}" x2="${x(q.a)}" y1="${prev + 9}" y2="${y + 9}" stroke="var(--edge)" stroke-width="1" opacity="${sel ? .25 : .7}"/>`;
      g += `<rect x="${x(q.a).toFixed(1)}" y="${y}" width="${Math.max(2, x(q.b) - x(q.a)).toFixed(1)}" height="18" rx="4" fill="${info(q.c).color}" opacity="${on ? 1 : .18}"/>`; prev = y; }
  }
  if (hasH) {
    const v = readings.map(p => p[1]).concat(usual || []), lo = Math.floor((Math.min(...v) - 3) / 10) * 10, hi = Math.ceil((Math.max(...v) + 3) / 10) * 10, y = q => hBot - (hBot - hTop) * (q - lo) / (hi - lo || 1);
    if (sel) for (const q of segs) if (q.c === sel) g += `<rect x="${x(q.a).toFixed(1)}" y="${hTop}" width="${Math.max(2, x(q.b) - x(q.a)).toFixed(1)}" height="${hBot - hTop}" fill="${info(sel).color}" opacity=".16"/>`;
    for (const q of [lo, (lo + hi) / 2, hi]) g += `<line x1="${L}" x2="${w}" y1="${y(q)}" y2="${y(q)}" stroke="var(--line)"/><text class="d" x="0" y="${y(q) + 5}">${q}</text>`;
    g += `<text x="${L}" y="${hTop - 9}" style="font-weight:600">HRV, ms</text>`;
    if (usual) g += `<line x1="${L}" x2="${w}" y1="${y(usual)}" y2="${y(usual)}" stroke="var(--ink)" stroke-dasharray="5 5" opacity=".6"/><text class="d" x="${w}" y="${hTop - 9}" text-anchor="end">Dashed: your usual night, ${X.n0(usual)}</text>`;
    let d = '', last = null; for (const [m, q] of readings) { d += `${last == null || m - last > 15 ? 'M' : 'L'}${x(m).toFixed(1)} ${y(q).toFixed(1)}`; last = m; }
    g += `<path d="${d}" fill="none" stroke="var(--ready)" stroke-width="2" stroke-linejoin="round"/>`;
  }
  const marks = []; for (let m = from + 2; m <= to; m += 5) marks.push(m);
  return { svg: g, xs: marks.map(x), tip: i => { const m = marks[i], c = SL.stageAt(segs, m), r = readings.reduce((b, p) => Math.abs(p[0] - m) < Math.abs((b ? b[0] : 1e9) - m) ? p : b, null);
    return `${clock(m)}${c != null && info(c) ? '\n' + info(c).name : ''}${r && Math.abs(r[0] - m) <= 5 ? '\nHRV ' + X.n0(r[1]) + ' ms' : ''}`; } };
}; }

/* ---------- many nights: hours by stage above, HRV below ---------- */
function nightsChart(X, dates, on) { return (w, h) => {
  const L = 46, D = X.S.days, bw = (w - L) / dates.length, cx = i => L + bw * (i + .5), top = 20, mid = Math.round(h * .56), hTop = mid + 36, hBot = h - 24;
  const mx = Math.max(9, ...dates.map(d => (D[d] && D[d].sleep) || 0)) + .3, y = v => mid - (mid - top) * v / mx;
  let g = `<text x="${L}" y="12" style="font-weight:600">Hours asleep</text>`;
  for (const q of [0, 4, 8]) g += `<line x1="${L}" x2="${w}" y1="${y(q)}" y2="${y(q)}" stroke="var(--line)"/><text class="d" x="0" y="${y(q) + 5}">${q}h</text>`;
  g += `<line x1="${L}" x2="${w}" y1="${y(SL.NEED)}" y2="${y(SL.NEED)}" stroke="var(--ink)" stroke-dasharray="5 5" opacity=".55"/><text class="d" x="${w}" y="12" text-anchor="end">Dashed: ${SL.NEED} hours</text>`;
  const bar = Math.max(2, Math.min(26, bw * .68));
  dates.forEach((d, i) => { const v = D[d] || {}; if (!v.sleep) return; if (d === on) g += `<rect x="${cx(i) - bw / 2}" y="${top}" width="${bw}" height="${hBot - top}" fill="#fff" opacity=".09"/>`;
    const parts = ['deep', 'light', 'rem'].filter(k => v[k] > 0);
    if (!parts.length) g += `<rect x="${cx(i) - bar / 2}" y="${y(v.sleep)}" width="${bar}" height="${mid - y(v.sleep)}" rx="2" fill="var(--sleep)"/>`;
    let base = 0; for (const k of parts) { const s = SL.STAGES.find(s => s.k === k), a = y(base + v[k]), b = y(base); g += `<rect x="${cx(i) - bar / 2}" y="${a}" width="${bar}" height="${Math.max(1, b - a - 1)}" rx="1.5" fill="${s.color}"/>`; base += v[k]; } });
  const hv = dates.map(d => D[d] && D[d].hrv > 0 ? D[d].hrv : null), known = hv.filter(v => v != null);
  g += `<text x="${L}" y="${hTop - 10}" style="font-weight:600">HRV that night, ms</text>`;
  if (known.length) { const lo = Math.floor((Math.min(...known) - 3) / 10) * 10, hi = Math.ceil((Math.max(...known) + 3) / 10) * 10, yy = v => hBot - (hBot - hTop) * (v - lo) / (hi - lo || 1);
    for (const q of [lo, hi]) g += `<line x1="${L}" x2="${w}" y1="${yy(q)}" y2="${yy(q)}" stroke="var(--line)"/><text class="d" x="0" y="${yy(q) + 5}">${q}</text>`;
    let p = '', gapped = true; hv.forEach((v, i) => { if (v == null) { gapped = true; return; } p += `${gapped ? 'M' : 'L'}${cx(i).toFixed(1)} ${yy(v).toFixed(1)}`; gapped = false; });
    g += `<path d="${p}" fill="none" stroke="var(--ready)" stroke-width="2" opacity=".55"/>` + hv.map((v, i) => v == null ? '' : `<circle cx="${cx(i).toFixed(1)}" cy="${yy(v).toFixed(1)}" r="${dates[i] === on ? 6 : Math.min(3.5, bw / 2.4)}" fill="var(--ready)"/>`).join('');
  }
  g += `<text class="d" x="${L}" y="${h - 4}">${X.fd(dates[0])}</text><text class="d" x="${w}" y="${h - 4}" text-anchor="end">${X.fd(dates[dates.length - 1])}</text>`;
  return { svg: g, xs: dates.map((d, i) => cx(i)), tip: i => { const d = dates[i], v = D[d] || {}; return `Night to ${X.dow(d)} ${X.fd(d)}${v.sleep ? '\nAsleep ' + X.hm(v.sleep) : '\nNo sleep recorded'}${v.deep != null ? '\nDeep ' + X.hm(v.deep) + ', REM ' + X.hm(v.rem || 0) : ''}${v.hrv ? '\nHRV ' + X.n0(v.hrv) + ' ms' : ''}`; }, pick: i => X.choose(dates[i]) };
}; }

function headline(X, v, date) {
  const u = SL.usual(X.S.days, 'sleep', date), t = X.TODAY();
  return `${X.hm(v.sleep)} asleep${date === t ? ' last night' : ''}${u == null ? '' : ', ' + gap(X, v.sleep, u)}`;
}
function hrvLine(X, day, date) {
  const w = SL.within(day), u = SL.usual(X.S.days, 'hrv', date), a = [];
  if (day.hrv) a.push(`HRV averaged ${X.n0(day.hrv)} ms${u == null ? '' : `, against your usual ${X.n0(u)}`}.`);
  const st = [3, 2, 4].filter(c => w.stage[c] && w.stage[c].n >= 4);
  if (st.length > 1) { const s = st.sort((p, q) => w.stage[q].mean - w.stage[p].mean), hi = s[0], lo = s[s.length - 1], d = w.stage[hi].mean - w.stage[lo].mean;
    a.push(d < 3 ? 'It was much the same in every stage.' : `It ran ${X.n0(d)} ms higher in ${info(hi).name.replace('Light', 'light').replace('Deep', 'deep')} sleep than in ${info(lo).name.replace('Light', 'light').replace('Deep', 'deep')}.`); }
  if (w.halves && Math.abs(w.halves.second - w.halves.first) >= 3) a.push(`It was ${w.halves.second > w.halves.first ? 'higher in the second half of the night, which fits a body settling as it sleeps' : 'higher early and fell later in the night'}.`);
  return a.join(' ');
}

function oneNight(X, date, all) {
  const day = X.S.days[date], w = SL.within(day), sel = X.S.slStage || null, n = X.H.night(day, date), i = all.indexOf(date), recent = all.slice(-14), mx = Math.max(9, ...recent.map(d => X.S.days[d].sleep));
  const addBtn = X.S.mode === 'own' ? '<label class="sl-file">Add a Garmin sleep file (FIT)<input type="file" id="files" accept=".fit,.gz"></label><p id="impMsg" class="small" role="status"></p>' : '';
  const have = w.segs.length || w.readings.length > 1;
  const note = !have ? `<p class="dim">This night has totals only, so there’s no timeline to draw.</p>${addBtn}` : !w.segs.length ? `<p class="dim">HRV through the night is here. To see your stages on the same clock, add this night’s sleep file.</p>${addBtn}`
    : w.readings.length < 2 ? '<p class="dim">Stages are here. HRV through the night comes with a Garmin sync, when your watch records it.</p>' : '';
  return `<section id="night" style="padding-top:18px"><div class="wrap stackv">
  <div class="sl-head"><div><h1>${headline(X, day, date)}</h1><p class="dim" style="margin-top:8px">${X.dow(date)} ${X.fd(date)}${n ? `. In bed ${clock(n[0])} to ${clock(n[1])}` : ''}${day.score ? `. Garmin sleep score ${X.n0(day.score)}` : ''}</p></div>
  <div class="sl-step"><button data-a="slstep" data-n="-1" ${i > 0 ? '' : 'disabled'} aria-label="Night before">‹</button><button data-a="slstep" data-n="1" ${i < all.length - 1 ? '' : 'disabled'} aria-label="Night after">›</button></div></div>
  <div class="sl-strip" role="group" aria-label="Recent nights, taller means more sleep">${recent.map(d => `<button data-a="slnight" data-date="${d}" aria-pressed="${d === date}" aria-label="${X.dow(d)} ${X.fd(d)}, ${X.hm(X.S.days[d].sleep)} asleep"><i style="height:${Math.round(56 * X.S.days[d].sleep / mx)}px"></i>${X.parse(d).getDate()}</button>`).join('')}</div>
  <h2 style="margin-top:14px">${have ? 'Your night on one clock' : 'Your night'}</h2><p>${hrvLine(X, day, date)}</p>
  ${have ? X.chart(w.segs.length ? (w.readings.length > 1 ? 330 : 156) : 210, nightTimeline(X, day, date, sel), 'Sleep stages and heart rate variability through the night') : ''}${note}
  ${w.segs.length && w.readings.length > 1 ? '<p class="small dim">Touch the graph to read any moment. Your watch partly uses heart rhythm to guess stages, so some of this link is built in, and its stages agree with a sleep lab only about half to two thirds of the time.</p>' : ''}</div></section>`;
}

function breakdown(X, date) {
  const day = X.S.days[date], w = SL.within(day), sel = X.S.slStage || null, k = SL.week(X.S.days, date), inBed = ['deep', 'light', 'rem', 'awake'].reduce((a, q) => a + (day[q] || 0), 0);
  const rows = SL.STAGES.filter(s => day[s.k] != null).map(s => { const u = SL.usual(X.S.days, s.k, date), pc = inBed ? day[s.k] / inBed * 100 : 0, up = inBed && u != null ? Math.min(100, u / inBed * 100) : null, hv = w.stage[s.c];
    return `<button class="sl-row" data-a="slstage" data-c="${s.c}" aria-pressed="${sel === s.c}"><b>${s.name}</b><span class="sl-bar"><i style="width:${pc.toFixed(1)}%;--c:${s.color}"></i>${up == null ? '' : `<b style="left:${up.toFixed(1)}%"></b>`}</span><span class="sl-t">${X.hm(day[s.k])}</span><small>${Math.round(pc)}% of the night${u == null ? '' : `. You usually get ${X.hm(u)}`}${hv ? `. HRV ${X.n0(hv.mean)} ms here` : ''}</small></button>`; });
  const wk = k.n >= 3 ? `<h2>${k.under === 0 ? `All of your last ${k.n} nights reached ${SL.NEED} hours` : `${k.under} of your last ${k.n} nights ${k.under === 1 ? 'was' : 'were'} under ${SL.NEED} hours`}</h2><p>You averaged ${X.hm(k.mean)}${k.short >= .5 ? `, and fell ${X.hm(k.short).replace(/ min$/, ' minutes')} short of ${SL.NEED} hours across those nights` : ''}.</p><p class="small dim">Adults are advised to sleep ${SL.NEED} hours or more on a regular basis (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/" target="_blank" rel="noopener">American Academy of Sleep Medicine and Sleep Research Society, 2015</a>). Your own need may be higher.</p>` : '';
  return `<section><div class="wrap two"><div class="stackv"><h2>Stages</h2>${rows.length ? `<p class="small dim">The white tick is your usual. Tap a stage to light it up on the clock above.</p><div>${rows.join('')}</div>` : '<p class="dim">No stage totals for this night.</p>'}</div><div class="stackv">${wk}</div></div></section>`;
}

function across(X, date) {
  const span = X.S.slSpan || 30, t = X.TODAY(), dates = []; for (let i = span - 1; i >= 0; i--) dates.push(X.E.addDays(t, -i));
  const cmp = SL.compare(X.S.days, t, 90), clear = cmp.filter(c => c.clear);
  const cards = cmp.map(c => { if (c.need) return `<div class="panel"><h3>${c.label}</h3><p class="dim">Needs at least 10 nights on each side. You have ${c.n} nights with HRV.</p></div>`;
    const top = Math.max(c.hiHrv, c.loHrv), row = (name, v, cnt) => `<span>${name} <span class="dim">(${cnt})</span></span><b>${X.n0(v)} ms</b><span class="sl-bar"><i style="width:${(v / top * 100).toFixed(1)}%;--c:${c.clear ? 'var(--ready)' : 'var(--edge)'}"></i></span>`;
    const cut = c.unit === 'clock' ? clock(c.cut) : X.hm(c.cut);
    return `<div class="panel"><h3>${c.clear ? `${c.hi}: HRV ${X.n0(Math.abs(c.diff))} ms ${c.diff > 0 ? 'higher' : 'lower'}` : `${c.label}: no clear link`}</h3><div class="sl-vs">${row(c.hi, c.hiHrv, c.hiN + ' nights')}${row(c.lo, c.loHrv, c.loN + ' nights')}</div><p class="small dim">Split at ${cut}, your middle night.</p></div>`; }).join('');
  const lead = !cmp.some(c => !c.need) ? 'HRV and your nights, side by side' : clear.length ? `Your HRV runs ${clear[0].diff > 0 ? 'higher' : 'lower'} on ${clear[0].hi.toLowerCase()}` : 'Your HRV hasn’t clearly followed your sleep';
  return `<section id="slnights"><div class="wrap stackv"><h2>${lead}</h2>
  <div class="row"><div class="seg" role="group" aria-label="How many nights">${[14, 30, 90].map(v => `<button data-a="slspan" data-n="${v}" aria-pressed="${v === span}">${v} nights</button>`).join('')}</div></div>
  ${X.chart(360, nightsChart(X, dates, date), 'Hours asleep by stage, and HRV, for each night')}
  <div class="leg">${SL.STAGES.slice(1).map(s => `<span><i class="dot" style="--c:${s.color}"></i>${s.name}</span>`).join('')}<span><i class="dot" style="--c:var(--ready)"></i>HRV</span></div>
  <p class="small dim">Tap a night to open it above.</p>
  <div class="sl-cmp">${cards}</div>
  <p class="small dim">Last 90 nights from one device. A link is called clear only when shuffling your nights rarely produces a gap that large. It still shows what went together, not what caused what: illness, alcohol and hard training can move both.</p></div></section>`;
}

function timing(X) {
  const t = X.TODAY(), n = innerWidth < 600 ? 14 : 28, nights = Array.from({ length: n }, (_, i) => X.E.addDays(t, i - n + 1)).map(d => ({ d, n: X.H.night(X.S.days[d], d), v: X.S.days[d] })), reg = X.H.regularity(X.S.days, X.E.addDays(t, -29), t);
  if (!nights.some(x => x.n)) return '';
  return `<section id="timing"><div class="wrap stackv"><h2>${reg ? `Your sleep timing scores ${X.n0(reg.v)} out of 100` : 'When you sleep'}</h2><p class="dim">Each bar runs from bedtime to waking. Level bars mean a steady routine. Tap a night to open it.</p>${X.chart(250, X.nightChart(nights), 'Bed and wake times each night')}</div></section>`;
}

function log(X, date, all) {
  const list = [...all].reverse(), show = X.S.slAll ? list : list.slice(0, 14);
  const rows = show.map(d => { const v = X.S.days[d], n = X.H.night(v, d), c = q => v[q] == null ? '–' : X.hm(v[q]);
    return `<tr${d === date ? ' data-on' : ''}><td><button data-a="slnight" data-date="${d}">${X.dow(d)} ${X.fd(d)}</button></td><td class="sl-hide">${n ? `${clock(n[0])} to ${clock(n[1])}` : '–'}</td><td>${X.hm(v.sleep)}</td><td class="sl-hide">${c('awake')}</td><td>${c('deep')}</td><td>${c('rem')}</td><td>${v.hrv ? X.n0(v.hrv) : '–'}</td></tr>`; }).join('');
  return `<section id="sllog"><div class="wrap stackv"><h2>Every night</h2><div class="scroll"><table class="sl-log"><thead><tr><th>Night to</th><th class="sl-hide">In bed</th><th>Asleep</th><th class="sl-hide">Awake</th><th>Deep</th><th>REM</th><th>HRV</th></tr></thead><tbody>${rows}</tbody></table></div>${list.length > 14 ? `<div class="row"><button data-a="slmore">${X.S.slAll ? 'Show the last 14' : `Show all ${list.length} nights`}</button></div>` : ''}<div class="row"><button data-a="day" data-date="${X.TODAY()}">Enter or correct a morning</button></div></div></section>`;
}

function view(X) {
  const all = SL.nightDates(X.S.days, X.TODAY(), 400);
  if (!all.length) return `<section class="hero" style="padding-bottom:34px"><div class="wrap stackv"><h1>Your nights go here</h1><p>Connect Garmin, add a sleep file, or type in how long you slept.</p><div class="row"><button class="main" data-go="athlete">Connect Garmin</button><button data-a="day" data-date="${X.TODAY()}">Enter a night</button></div>${X.S.mode === 'own' ? '<label class="sl-file">Add a Garmin sleep file (FIT)<input type="file" id="files" accept=".fit,.gz"></label><p id="impMsg" class="small" role="status"></p>' : ''}</div></section>`;
  const date = X.S.night && all.includes(X.S.night) ? X.S.night : all[all.length - 1];
  return oneNight(X, date, all) + breakdown(X, date) + across(X, date) + timing(X) + log(X, date, all);
}

function actions(X) {
  const shown = () => { const all = SL.nightDates(X.S.days, X.TODAY(), 400); return { all, date: X.S.night && all.includes(X.S.night) ? X.S.night : all[all.length - 1] }; };
  const redraw = q => { X.render(); const el = q && document.querySelector(q); if (el) el.focus({ preventScroll: true }); };
  return {
    slnight: e => X.choose(e.dataset.date),
    slstep(e) { const { all, date } = shown(), d = all[all.indexOf(date) + +e.dataset.n]; if (!d) return; X.S.night = d; redraw(`[data-a=slstep][data-n="${e.dataset.n}"]:not([disabled])`); },
    slstage(e) { const c = +e.dataset.c; X.S.slStage = X.S.slStage === c ? null : c; redraw(`[data-a=slstage][data-c="${c}"]`); },
    slspan(e) { X.S.slSpan = +e.dataset.n; redraw(`[data-a=slspan][data-n="${e.dataset.n}"]`); },
    slmore() { X.S.slAll = !X.S.slAll; redraw('[data-a=slmore]'); }
  };
}

root.SLUI = { view, actions };
})(typeof window !== 'undefined' ? window : globalThis);
