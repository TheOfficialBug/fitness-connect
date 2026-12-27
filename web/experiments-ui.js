/* Switchback "Try it on yourself": screens for personal experiments. Calculations live in experiments.js (X).
   app.js hands over its state and helpers as window.SB; trials are saved in the 'experiments' collection. */
(function () {
const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), DOW = 'Mon Tue Wed Thu Fri Sat Sun'.split(' ');
const fd = s => { const d = E.parse(s); return d.getDate() + ' ' + MON[d.getMonth()]; }, dow = s => DOW[(E.parse(s).getDay() + 6) % 7];
const TODAY = () => E.iso(new Date()), sb = () => window.SB, S = () => sb().S, list = () => Object.values(S().experiments || {});
const running = () => list().find(x => x.status === 'running' && TODAY() <= X.endOf(x));
const finished = () => list().filter(x => x.status === 'done' || (x.status === 'running' && TODAY() > X.endOf(x))).sort((a, b) => a.start < b.start ? 1 : -1);
const fmt = (k, v) => v == null ? '–' : k === 'sleep' ? v.toFixed(1) : k === 'feel' ? v.toFixed(1) : Math.round(v) + '';
const unit = k => X.OUTCOMES[k][1] && X.OUTCOMES[k][1] !== '/5' ? ' ' + X.OUTCOMES[k][1] : X.OUTCOMES[k][1];
const cap = t => t.charAt(0).toUpperCase() + t.slice(1), low = k => k === 'hrv' ? 'HRV' : X.OUTCOMES[k][0].toLowerCase();
const ICON = { cup: 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5ZM16 10h2a2 2 0 0 1 0 4h-2M9 3v3M12 3v3', glass: 'M7 3h10l-1 8a4 4 0 0 1-8 0ZM12 15v6M8 21h8M4 4l16 16', moon: 'M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11Z', wave: 'M2 12c3-6 5-6 8 0s5 6 8 0 3-4 4-2', walk: 'M13 4a1.5 1.5 0 1 0 0 .1M10 21l2-6 3 3v3M12 15l-1-5 4 1 2 3M11 10l-3 2v3', phone: 'M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM11 18h2M3 3l18 18', plate: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8a4 4 0 1 0 0 8M12 8a4 4 0 0 1 0 8' };
const icon = k => `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg>`;

document.head.insertAdjacentHTML('beforeend', `<style>
.xhead{flex-wrap:nowrap!important}.xcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.xcard{display:grid;gap:6px;align-content:start;text-align:start;background:var(--panel);border:1.5px solid transparent;border-radius:22px 22px 22px 6px;padding:16px;font-weight:400;min-height:132px;transition:border-color .2s,translate .2s}
.xcard:hover:not(:disabled){border-color:var(--edge);translate:0 -2px}.xcard[aria-pressed=true]{border-color:var(--ready)}.xcard svg{color:var(--ready)}.xcard b{font-weight:600;line-height:1.25}.xcard span{color:var(--dim);font-size:.875rem;line-height:1.35}
.xcal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;max-width:560px}.xcal div{display:grid;justify-items:center;gap:1px;padding:5px 2px;border-radius:12px 12px 12px 4px;font-size:.75rem;color:var(--dim);border:1.5px solid var(--soft)}
.xcal b{font-size:.9375rem;color:var(--ink);font-weight:600}.xcal .do{background:color-mix(in srgb,var(--ready) 22%,var(--bg));border-color:color-mix(in srgb,var(--ready) 55%,var(--bg))}.xcal .wo{opacity:.55;border-style:dashed}.xcal .now{outline:2px solid var(--ink);outline-offset:1px}.xcal .pad{visibility:hidden}
.xcal i{font-style:normal;font-size:.75rem;line-height:1;height:12px}.xcal .ok i{color:var(--ready)}.xcal .miss i{color:var(--load)}
.xleg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:.875rem;color:var(--dim)}.xleg span{display:flex;gap:6px;align-items:center}.xleg i{width:14px;height:14px;border-radius:5px 5px 5px 2px;border:1.5px solid var(--soft)}.xleg .do{background:color-mix(in srgb,var(--ready) 22%,var(--bg));border-color:color-mix(in srgb,var(--ready) 55%,var(--bg))}
.xline{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:10px 12px;background:var(--soft);border-radius:16px 16px 16px 4px;font-size:.9375rem}.xline .seg{background:var(--bg)}.xline .seg button{min-height:36px;padding:4px 14px}
.xtag{font-size:.8125rem;font-weight:600;padding:2px 10px;border-radius:12px;background:var(--bg);color:var(--sleep)}.xtag.do{background:var(--ready);color:var(--on)}
.xverdict{font-size:clamp(1.625rem,3vw,2.125rem);font-weight:700;line-height:1.1}.xverdict.clear{color:var(--ready)}.xverdict.none{color:var(--sleep)}
.xfound{border-inline-start:3px solid var(--edge);padding-inline-start:12px;font-size:.9375rem}.xfound small{display:block;color:var(--dim)}
.xstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px 20px}.xstats b{display:block;font-size:1.375rem;font-variant-numeric:tabular-nums}.xstats span{font-size:.875rem;color:var(--dim)}
.xlive{display:grid;grid-template-columns:minmax(0,560px) minmax(0,1fr);gap:16px 32px;align-items:start}@media(max-width:820px){.xlive{grid-template-columns:minmax(0,1fr)}}
.xres details summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:500}.xres ul{margin:0;padding-inline-start:20px;display:grid;gap:6px;max-width:66ch}
</style>`);

/* ---------- pieces ---------- */
function calendar(x, today) {
  const pad = (E.parse(x.start).getDay() + 6) % 7, log = x.log || {}; let o = Array.from({ length: pad }, () => '<div class="pad"></div>').join('');
  for (let i = 0; i < x.days; i++) { const d = X.dateOf(x, i), did = log[d], ok = did == null ? null : !!did === !!x.plan[i], wo = X.isWashout(x, i);
    o += `<div class="${x.plan[i] ? 'do' : ''}${wo ? ' wo' : ''}${d === today ? ' now' : ''}${ok === true ? ' ok' : ok === false ? ' miss' : ''}" title="${dow(d)} ${fd(d)}: ${x.plan[i] ? 'do it' : 'normal'}${wo ? ', doesn’t count (just switched)' : ''}">${dow(d).slice(0, 2)}<b>${E.parse(d).getDate()}</b><i>${ok === true ? '✓' : ok === false ? '✗' : d < today ? '·' : ''}</i></div>`; }
  return `<div class="xcal" role="img" aria-label="${x.plan.filter(Boolean).length} do-it days out of ${x.days}">${o}</div><div class="xleg"><span><i class="do"></i>Do it</span><span><i></i>Normal day</span>${x.washout ? '<span><i style="border-style:dashed"></i>Just switched, doesn’t count</span>' : ''}<span>✓ followed the plan</span></div>`;
}
function ask(x, d, compact) {
  const q = X.todayFor(x, d), h = X.HABITS[x.habit]; if (!q) return '';
  return `<div class="xline" data-xline="${esc(x.id)}"><span class="xtag ${q.doIt ? 'do' : ''}">${q.doIt ? 'Do it' : 'Normal day'}</span><span>${compact ? '<b style="font-weight:600">' + esc(h.name) + '.</b> ' : ''}${esc(cap(q.doIt ? h.short : h.normal))}.</span><span class="push row" style="gap:8px"><span class="dim small">Did you do it today?</span><span class="seg" role="group" aria-label="Did you do it today?"><button data-xa="log" data-id="${esc(x.id)}" data-d="${d}" data-n="1" aria-pressed="${q.logged === 1}">Yes</button><button data-xa="log" data-id="${esc(x.id)}" data-d="${d}" data-n="0" aria-pressed="${q.logged === 0}">No</button></span></span></div>`;
}
function dots(x, r) { return (w, h) => {
  const k = x.outcome, rows = r.rows.filter(q => q.v != null), v = rows.map(q => q.v), lo0 = Math.min(...v), hi0 = Math.max(...v), pad = Math.max((hi0 - lo0) * .12, k === 'sleep' ? .2 : 1), lo = lo0 - pad, hi = hi0 + pad;
  const L = Math.min(96, w * .24), X0 = L + 8, X1 = w - 14, sx = q => X0 + (X1 - X0) * (q - lo) / (hi - lo), Y = { 1: 46, 0: 112 }, xs = [], ys = [];
  let g = `<line x1="${X0}" x2="${X1}" y1="${h - 26}" y2="${h - 26}" stroke="var(--line)"/>`;
  for (let i = 0; i <= 3; i++) { const t = lo + (hi - lo) * (i + .5) / 4, tx = sx(t); g += `<line x1="${tx}" x2="${tx}" y1="18" y2="${h - 26}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="${tx}" y="${h - 6}" text-anchor="middle" class="d" style="font-size:12px">${fmt(k, t)}${i === 3 ? unit(k) : ''}</text>`; }
  for (const c of [1, 0]) { const col = c ? 'var(--ready)' : 'var(--sleep)', y = Y[c]; g += `<text x="0" y="${y + 5}" style="font-size:13px;font-weight:600">${c ? 'Do it' : 'Normal'}</text>`;
    const taken = []; rows.filter(q => q.doIt === !!c).forEach(q => { const cx = sx(q.v), lv = [0, -10, 10, -20, 20].find(o => !taken.some(t => t[1] === o && Math.abs(t[0] - cx) < 12)) ?? 0, cy = y + lv; taken.push([cx, lv]); xs.push(cx); ys.push(cy); g += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="6" fill="${col}" fill-opacity=".38" stroke="${col}" stroke-width="1.5"/>`; q.cx = 1; });
    const m = r.means[c ? 0 : 1], mx = sx(m); g += `<line x1="${mx}" x2="${mx}" y1="${y - 22}" y2="${y + 22}" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/><text x="${Math.min(X1 - 30, Math.max(X0 + 30, mx))}" y="${y - 28}" text-anchor="middle" style="font-size:12px;font-weight:600;fill:${col}">avg ${fmt(k, m)}</text>`; }
  const order = [...rows.filter(q => q.doIt), ...rows.filter(q => !q.doIt)];
  return { svg: g, xs, ys, tip: i => { const q = order[i]; return q && `${dow(q.d)} ${fd(q.d)}, ${q.doIt ? 'do it' : 'normal'}\nNext morning: ${fmt(k, q.v)}${unit(k)}${q.ok === false ? '\nDidn’t follow the plan' : ''}`; } };
}; }
function results(x) {
  const r = X.analyse(x, S().days), h = X.HABITS[x.habit], o = X.OUTCOMES[x.outcome], k = x.outcome, [t, p] = r.words;
  const head = `<div class="row"><span style="color:var(--ready)">${icon(h.icon)}</span><h3>${esc(h.name)}</h3><span class="push dim small">${fd(x.start)} to ${fd(X.endOf(x))}, ${low(k)}</span></div>`;
  if (!r.means) return `<div class="panel xres">${head}<p class="xverdict none">${t}</p><p class="dim">Not enough mornings with a reading on both kinds of day.</p>${foot(x)}</div>`;
  const d = r.pct != null ? (r.pct > 0 ? '+' : '') + Math.round(r.pct) + '%' : (r.diff > 0 ? '+' : '') + fmt(k, r.diff) + unit(k);
  return `<div class="panel xres">${head}<div><p class="xverdict ${r.verdict}">${t}</p><p style="margin-top:6px">${p}</p></div>
  ${sb().chart(160, dots(x, r), `Each morning as a dot. Do-it days average ${fmt(k, r.means[0])}, normal days ${fmt(k, r.means[1])}.`)}
  <div class="xstats"><div><b>${d}</b><span>do it vs normal</span></div><div><b>${r.n[0]} + ${r.n[1]}</b><span>mornings counted</span></div><div><b>${r.p < .001 ? '<0.001' : r.p.toFixed(2)}</b><span>chance of a gap this big by luck</span></div><div><b>${r.adherence == null ? '–' : Math.round(r.adherence * 100) + '%'}</b><span>days you followed the plan</span></div></div>
  ${r.excluded || r.missing ? `<p class="dim small">${r.excluded ? `${r.excluded} day${r.excluded > 1 ? 's' : ''} left out (just switched, ill, travel, a medicine change or a new device). ` : ''}${r.missing ? `${r.missing} morning${r.missing > 1 ? 's' : ''} had no reading.` : ''}</p>` : ''}${r.device ? '<p class="err small">Your device changed during the trial. Readings after the change were left out.</p>' : ''}
  ${found(h)}${foot(x)}</div>`;
}
const found = h => `<p class="xfound">What studies found: ${esc(h.found)}<small>Evidence: ${esc(h.grade)}.</small></p>`;
const foot = x => `<details><summary>Why one trial can still mislead</summary><ul>${X.CAVEATS.map(c => `<li>${c}</li>`).join('')}<li>A “clear change” means the gap is unlikely to be luck at the 5% level. Run several trials and about 1 in 20 will look clear by chance.</li></ul></details><div class="row"><button data-xa="again" data-id="${esc(x.id)}">Run it again</button><button class="link" data-xa="del" data-id="${esc(x.id)}">Delete</button></div>`;
function live(x) {
  const t = TODAY(), h = X.HABITS[x.habit], i = E.diffDays(x.start, t), r = X.analyse(x, S().days, t), left = x.days - i - 1;
  return `<div class="panel"><div class="row xhead"><span style="color:var(--ready)">${icon(h.icon)}</span><div style="flex:1"><h3>${esc(h.name)}</h3><p class="dim small">${i < 0 ? `Starts ${fd(x.start)}, ${x.days} days` : `Day ${i + 1} of ${x.days}`}. Measuring ${low(x.outcome)} the next morning.</p></div></div>
  ${ask(x, t)}<div class="xlive"><div class="stackv" style="gap:10px">${calendar(x, t)}</div><div class="stackv" style="gap:10px"><p class="dim small">${i < 0 ? 'Your first day is tomorrow. Today’s screen will say what to do each day. ' : `So far ${r.n[0]} do-it and ${r.n[1]} normal mornings${r.adherence != null ? `, plan followed on ${Math.round(r.adherence * 100)}% of days you answered` : ''}. `}The answer comes ${left ? `in ${left} day${left > 1 ? 's' : ''}` : 'tomorrow'}. Peeking early fools people, so results wait until the end.</p>${found(h)}
  <div class="row"><button class="link" data-xa="stop" data-id="${esc(x.id)}">Stop this trial</button></div></div></div></div>`;
}
function setup(k) {
  const h = X.HABITS[k], c = S().xDraft || (S().xDraft = { habit: k, outcome: h.outcome, days: 21, washout: !!h.washout, seed: (Date.now() % 1e6) + 1 }), x = X.design({ ...c, start: E.addDays(TODAY(), 1) });
  const seg = (f, o) => `<span class="seg" role="group" style="flex-wrap:wrap">${o.map(([v, l]) => `<button data-xa="set" data-f="${f}" data-v="${v}" aria-pressed="${String(c[f]) === String(v)}">${l}</button>`).join('')}</span>`;
  return `<div class="panel" id="xsetup"><div class="row"><span style="color:var(--ready)">${icon(h.icon)}</span><h3>${esc(h.name)}</h3></div>${found(h)}
  <p>On do-it days: ${esc(h.short)}. On normal days: ${esc(h.normal)}. Switchback picks the days at random, in small balanced groups, so a busy week can’t land on one side.</p>
  <div class="stackv" style="gap:8px"><span class="small dim">What to measure, the next morning</span>${seg('outcome', Object.entries(X.OUTCOMES).map(([v, o]) => [v, o[0]]))}</div>
  <div class="stackv" style="gap:8px"><span class="small dim">How long</span>${seg('days', [[14, '2 weeks'], [21, '3 weeks'], [28, '4 weeks']].filter(([v]) => !c.washout || v >= X.LIMITS.minWashoutDays))}</div>
  <label class="tick"><input type="checkbox" data-xa="wash" ${c.washout ? 'checked' : ''}> Skip the day after a switch, for habits that linger</label>
  ${calendar(x, null)}<p class="dim small">Keep the same watch or ring throughout. Days you mark ill, injured or holiday, or a medicine change, are left out.</p>
  <div class="row"><button class="main" data-xa="start">Start tomorrow</button><button data-xa="cancel">Not now</button></div></div>`;
}

/* ---------- what app.js calls ---------- */
function section() {
  const r = running(), f = finished(), pick = S().xPick;
  return `<section id="tryit"><div class="wrap stackv"><div><h2>Try it on yourself</h2><p class="dim" style="margin-top:6px">Test one habit on your own numbers. Switchback picks which days you do it, then tells you honestly whether anything changed.</p></div>
  ${r ? live(r) : ''}${pick ? setup(pick) : ''}
  ${r ? '' : `<div class="xcards" role="group" aria-label="Pick a habit to test">${Object.entries(X.HABITS).map(([k, h]) => `<button class="xcard" data-xa="pick" data-k="${k}" aria-pressed="${pick === k}">${icon(h.icon)}<b>${esc(h.name)}</b><span>Measures ${low(h.outcome)}. ${esc(h.grade.split(',')[0])} evidence.</span></button>`).join('')}</div>`}
  ${f.length ? `<h3 style="margin-top:10px">Your results</h3>${f.map(results).join('')}` : ''}</div></section>`;
}
function todayLine(d) { const r = running(); return r && d === TODAY() ? ask(r, d, true) : ''; }

/* ---------- actions ---------- */
const put = x => sb().save('experiments', x.id, x), redraw = () => { sb().render(); };
const A = {
  pick(e) { const k = e.dataset.k; S().xPick = S().xPick === k ? null : k; S().xDraft = null; redraw(); if (S().xPick) setTimeout(() => $('#xsetup') && $('#xsetup').scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); },
  set(e) { const c = S().xDraft, f = e.dataset.f; c[f] = f === 'days' ? +e.dataset.v : e.dataset.v; redraw(); },
  wash(e) { const c = S().xDraft; c.washout = e.checked; if (c.washout) c.days = Math.max(c.days, X.LIMITS.minWashoutDays); redraw(); }, cancel() { S().xPick = null; S().xDraft = null; redraw(); },
  start() { if (running()) return sb().toast('One trial at a time. Stop the current one first.'); const c = S().xDraft, start = E.addDays(TODAY(), 1), x = X.design({ ...c, start }), id = 'x-' + start + '-' + Math.random().toString(36).slice(2, 7); put({ ...x, id, status: 'running', log: {}, created: TODAY() }); S().xPick = null; S().xDraft = null; redraw(); sb().toast('Your trial starts tomorrow. Today’s screen will say what to do.'); },
  log(e) { const x = S().experiments[e.dataset.id], d = e.dataset.d, n = +e.dataset.n, log = { ...(x.log || {}) }; if (log[d] === n) delete log[d]; else log[d] = n; put({ ...x, log }); const l = document.querySelectorAll(`[data-xline="${CSS.escape(x.id)}"]`); if (S().view === 'today') l.forEach(q => q.outerHTML = todayLine(d)); else redraw(); },
  stop(e) { const x = S().experiments[e.dataset.id]; put({ ...x, status: 'stopped' }); redraw(); sb().toast('Trial stopped', () => { put(x); redraw(); }); },
  again(e) { if (running()) return sb().toast('One trial at a time. Stop the current one first.'); const x = S().experiments[e.dataset.id]; S().xPick = x.habit; S().xDraft = { habit: x.habit, outcome: x.outcome, days: x.days, washout: x.washout, seed: (Date.now() % 1e6) + 2 }; redraw(); setTimeout(() => $('#xsetup') && $('#xsetup').scrollIntoView({ block: 'center', behavior: 'smooth' }), 30); },
  del(e) { const x = S().experiments[e.dataset.id]; sb().save('experiments', x.id, null); redraw(); sb().toast('Deleted', () => { put(x); redraw(); }); }
};
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-xa]'); if (a && A[a.dataset.xa] && a.type !== 'checkbox') A[a.dataset.xa](a); });
document.addEventListener('change', e => { const a = e.target.closest && e.target.closest('[data-xa=wash]'); if (a) A.wash(a); });
window.XUI = { section, todayLine };
})();
