/* Switchback strength screens: the quick set logger and the "Strength over the years" panel on Fitness.
   app.js passes in its helpers (X) so this file needs no globals of its own. Calculations live in strength.js (ST). */
(function (root) {
const ST = root.ST;
const css = document.createElement('style');
css.textContent = `.stgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px}.stbig{font-size:34px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}
.stsets{list-style:none;margin:0;padding:0;display:grid;gap:6px}.stsets li{display:flex;align-items:center;gap:10px;background:var(--soft);border-radius:14px 14px 14px 4px;padding:6px 6px 6px 14px;font-variant-numeric:tabular-nums}.stsets li span{flex:1;min-width:0}
.stsets button{width:36px;min-height:36px;padding:0;justify-content:center;border-radius:12px}.stchips{display:flex;flex-wrap:wrap;gap:6px}.stchips button{min-height:36px;padding:4px 12px;border-radius:18px;font-size:0.875rem;background:var(--soft)}
.stchips button[aria-pressed=true]{background:var(--strength);color:var(--on)}.stup{color:var(--strength)}`;
document.head.appendChild(css);

const pct = v => (v > 0 ? '+' : '') + (Math.abs(v) < .1 ? (v * 100).toFixed(1) : Math.round(v * 100)) + '%';
const ageOf = X => X.S.profile.birthYear ? +X.TODAY().slice(0, 4) - X.S.profile.birthYear : null;
const say = t => !t || t.need ? null : t.perYear > .01 ? `Up ${pct(t.perYear).slice(1)} a year` : t.perYear < -.01 ? `Down ${pct(t.perYear).slice(1)} a year` : 'Holding steady';

function liftChart(X, r) { return (w, h) => {
  const p = r.points, t = r.trend, d0 = p[0].week, d1 = X.TODAY(), span = Math.max(28, X.E.diffDays(d0, d1)), xs = d => 6 + (w - 12) * X.E.diffDays(d0, d) / span;
  const v = p.map(q => q.v), lo = Math.min(...v) * .94, hi = Math.max(...v) * 1.02, y = q => 8 + (h - 34) * (hi - q) / (hi - lo || 1);
  let g = `<line x1="0" x2="${w}" y1="${y(r.best.v)}" y2="${y(r.best.v)}" stroke="var(--soft)" stroke-dasharray="4 4"/>`;
  if (t && !t.need) g += `<path d="M${xs(d0).toFixed(1)} ${y(t.at(d0)).toFixed(1)}L${xs(p[p.length - 1].week).toFixed(1)} ${y(t.at(p[p.length - 1].week)).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
  g += p.map(q => `<circle cx="${xs(q.week).toFixed(1)}" cy="${y(q.v).toFixed(1)}" r="3.5" fill="var(--strength)"/>`).join('');
  g += `<text class="d" x="0" y="${h - 4}">${X.fd(d0)} ${d0.slice(2, 4) !== d1.slice(2, 4) ? '’' + d0.slice(2, 4) : ''}</text><text class="d" x="${w}" y="${h - 4}" text-anchor="end">Now</text>`;
  return { svg: g, xs: p.map(q => xs(q.week)), tip: i => `Week of ${X.fd(p[i].week)}\nAbout ${X.n0(p[i].v)} kg for one rep\nFrom ${X.n1(p[i].kg).replace(/\.0$/, '')} kg × ${p[i].reps}` };
}; }

function panel(X) {
  const t = X.TODAY(), all = X.all(), sm = ST.summary(all, t), age = ageOf(X), ty = ST.typical(age, X.S.profile.sex), ch = ST.chairs(X.S.days);
  const mains = sm.filter(r => r.main), show = [...mains, ...sm.filter(r => !r.main && r.points.length >= 6)].slice(0, Math.max(4, mains.length)), timed = show.filter(r => r.trend && !r.trend.need), withT = timed.filter(r => r.main);
  const btn = '<div class="row"><button class="main" data-a="lift">Log a strength session</button></div>';
  if (!show.length) return `<section id="strength"><div class="wrap stackv"><h2>Strength over the years</h2><p>Log your lifts and this tracks your strength month by month. Strength fades faster than muscle with age, and no watch measures it, so it’s worth a minute after each session.</p>${btn}</div></section>`;
  const avg = withT.length ? withT.reduce((a, r) => a + r.trend.perYear, 0) / withT.length : null;
  const lead = avg == null && timed.length ? 'Each card shows how that lift is changing. An overall figure needs six weeks of squat, deadlift, bench or overhead press over three months.' : avg == null ? 'Each dot is your best estimated one-rep max in a week. A yearly change appears after six weeks of lifts spread over three months.' : avg > .01 ? `Across your main lifts you’re getting stronger, about ${pct(avg).slice(1)} a year.` : avg < -.01 ? `Across your main lifts you’re about ${pct(avg).slice(1)} weaker a year. Heavier sets, done regularly, usually turn this round.` : 'Your main lifts are holding steady.';
  const cards = show.map(r => { const s = say(r.trend), of = r.ofBest; return `<div class="panel tilt"><h3>${X.esc(r.ex)}</h3><div class="row"><span class="stbig">${X.n0((r.recent || r.best).v)}<span style="font-size:18px;font-weight:500"> kg</span></span><span class="small">estimated one-rep max<br><span class="dim">${r.recent ? 'last 8 weeks' : 'last logged ' + X.fd(r.last)}, best ${X.n0(r.best.v)}</span></span></div>
    <p>${s ? `<b class="${r.trend.perYear > .01 ? 'stup' : ''}">${s}</b>` : '<span class="dim">Yearly change shows after 6 weeks over 3 months.</span>'}${of != null ? ` · ${of >= .995 ? 'at your best' : Math.round(of * 100) + '% of your best'}` : ''}</p>${X.chart(150, liftChart(X, r), `${r.ex}: weekly best estimated one-rep max`)}</div>`; }).join('');
  const cl = ch.length ? `<p>Chair stands: ${ch.length > 1 ? `${ch[ch.length - 1].v} in 30 seconds on ${X.fd(ch[ch.length - 1].date)}, ${ch[0].v} on ${X.fd(ch[0].date)} ${ch[0].date.slice(0, 4)}.` : `${ch[0].v} in 30 seconds on ${X.fd(ch[0].date)}.`} It tracks leg strength and endurance together.</p>` : '';
  return `<section id="strength"><div class="wrap stackv"><h2>Strength over the years</h2><p>${lead}</p><div class="stgrid">${cards}</div>
  <div class="two"><div class="stackv"><p>${ty.say}</p><p class="small dim">Strength fades faster than muscle size, and power, strength done quickly, fades fastest. Both say more about staying independent later on than cardio numbers do. So after 50, add a few lifts done with fast intent: up quickly, down with control.</p></div>
  <div class="stackv">${cl}<p class="small dim">Estimates use the Epley formula from your heaviest sets. Sets over ${ST.MAX_REPS} reps are kept but not used, because the estimate gets unreliable. Power isn’t estimated yet: it needs your weight and height, which Switchback doesn’t ask for.</p>${btn}</div></div></div></section>`;
}

/* The quick logger. Enter adds a set and keeps the values, so a repeat set is one keypress. */
function logger(X, id) {
  const s = id && X.S.sessions[id], t = X.TODAY(), list = (s && Array.isArray(s.sets) ? s.sets.map(ST.cleanSet).filter(Boolean) : []);
  const used = [...new Set(X.all().filter(q => Array.isArray(q.sets)).sort((a, b) => a.date < b.date ? 1 : -1).flatMap(q => q.sets.map(x => ST.cleanSet(x)).filter(Boolean).map(x => x.ex)))];
  const picks = [...new Set([...used, ...ST.MAIN])].slice(0, 6), names = [...new Set([...used, ...ST.LIFTS])];
  const last = list[list.length - 1] || {}, start = last.ex || picks[0];
  X.open(`<form id="stF" autocomplete="off"><h2 id="dlgT">${s ? 'Sets for ' + X.esc(s.title) : 'Log strength'}</h2>
  <div class="stchips" role="group" aria-label="Common lifts">${picks.map(n => `<button type="button" data-ex="${X.esc(n)}" aria-pressed="${n === start}">${X.esc(n)}</button>`).join('')}</div>
  <div class="fields"><label>Exercise<input id="st_ex" type="text" list="stL" maxlength="40" required value="${X.esc(start)}"></label><label>Weight, kg<input id="st_kg" type="number" inputmode="decimal" min="0" max="500" step="any" required value="${last.kg ?? ''}"></label><label>Reps<input id="st_reps" type="number" inputmode="numeric" min="1" max="100" step="1" required value="${last.reps ?? ''}"></label></div>
  <datalist id="stL">${names.map(n => `<option value="${X.esc(n)}">`).join('')}</datalist>
  <div class="row"><button type="submit" id="stAdd">Add set</button><span class="small dim">Enter adds a set and keeps the numbers.</span></div>
  <p id="stE" class="small" role="alert" style="margin:0;color:var(--red)"></p><ol class="stsets" id="stList" aria-live="polite"></ol>
  ${s ? '' : `<div class="fields"><label>Date<input id="st_date" type="date" max="${t}" value="${t}"></label><label>Minutes<input id="st_min" type="number" inputmode="numeric" min="1" max="600" step="1" value="45"></label></div>`}
  <div class="row"><button type="button" class="main" id="stSave">Save session</button><button type="button" data-a="close">Cancel</button></div></form>`);
  const $ = q => document.getElementById(q), err = m => { $('stE').textContent = m || ''; };
  const draw = () => { $('stList').innerHTML = list.map((x, i) => { const e = ST.e1rm(x.kg, x.reps); return `<li><span><b>${X.esc(x.ex)}</b> ${X.n1(x.kg).replace(/\.0$/, '')} kg × ${x.reps}${e && x.reps > 1 ? `<br><span class="dim small">about ${X.n0(e)} kg for one rep</span>` : ''}</span><button type="button" data-rm="${i}" aria-label="Remove set ${i + 1}">✕</button></li>`; }).join(''); };
  draw(); (last.kg != null ? $('st_kg') : $('st_kg')).focus();
  $('stF').querySelector('.stchips').onclick = e => { const b = e.target.closest('[data-ex]'); if (!b) return; $('st_ex').value = b.dataset.ex; $$chips(b.dataset.ex); $('st_kg').focus(); };
  const $$chips = n => $('stF').querySelectorAll('[data-ex]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ex === n));
  $('st_ex').oninput = () => $$chips(ST.nameOf($('st_ex').value));
  $('stList').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { list.splice(+b.dataset.rm, 1); draw(); $('st_kg').focus(); } };
  $('stF').onsubmit = e => { e.preventDefault(); const x = ST.cleanSet({ ex: $('st_ex').value, kg: $('st_kg').value === '' ? NaN : +$('st_kg').value, reps: +$('st_reps').value });
    if (!x) return err(!$('st_ex').value.trim() ? 'Name the exercise' : !($('st_kg').value !== '' && +$('st_kg').value >= 0 && +$('st_kg').value <= 500) ? 'Weight should be 0 to 500 kg' : 'Reps should be a whole number from 1 to 100');
    if (list.length >= 80) return err('That’s a lot of sets. Save this session and start another.'); err(); list.push(x); draw(); $('st_kg').select(); };
  $('stSave').onclick = () => { if (!list.length) return err('Add at least one set first'); let o;
    if (s) o = X.put({ ...s, sets: list }); else { const d = $('st_date').value, m = +$('st_min').value; if (!/^\d{4}-\d\d-\d\d$/.test(d) || d > t) return err('Choose today or an earlier day'); if (!(m > 0 && m <= 600)) return err('Enter how many minutes'); const had = X.all().find(q => q.kind === 'done' && q.sport === 'strength' && q.date === d); o = X.put(had ? { ...had, sets: [...(had.sets || []), ...list] } : { date: d, kind: 'done', sport: 'strength', title: 'Strength', min: Math.round(m), rpe: 6, sets: list }); }
    X.close(); X.render(); X.toast(`Saved ${list.length} ${list.length === 1 ? 'set' : 'sets'}`); return o; };
}

/* A year of made-up lifting for the sample athlete: twice a week, slow progress, a lighter week every fourth, a few missed sessions. */
function sample(t, add, E) {
  let q = 23; const R = () => (q = q * 16807 % 2147483647) / 2147483647, w0 = E.addDays(E.monday(t), -7 * 52);
  const base = { 'Back squat': [68, .1], 'Deadlift': [88, .09], 'Bench press': [42, .06], 'Overhead press': [29, .04], 'Romanian deadlift': [62, .08] };
  const day = [['Back squat', 'Bench press', 'Romanian deadlift'], ['Deadlift', 'Overhead press', 'Back squat']];
  for (let w = 0; w < 52; w++) for (const [j, off] of [[0, 0], [1, 4]]) { const d = E.addDays(w0, w * 7 + off); if (d >= t || R() < .12) continue; const light = w % 4 === 3, sets = [], n = light ? 2 : 3;
    day[j].forEach((ex, k) => { const [b, g] = base[ex], e = b * (1 + g * w / 52) * (.97 + R() * .05) * (light ? .97 : 1), reps = k === 2 ? 8 : 5, kg = ST.plateKg(e / (1 + reps / 30) * (k === 2 && j === 1 ? .9 : 1)); for (let i = 0; i < n; i++) sets.push({ ex, kg, reps }); });
    if (R() < .5) sets.push({ ex: 'Push-up', kg: 0, reps: 12 + Math.floor(R() * 6) });
    add({ date: d, kind: 'done', sport: 'strength', title: j ? 'Strength B' : 'Strength A', min: 45 + Math.round(R() * 10), rpe: light ? 4 : 6, sets }); }
}
root.STUI = { panel, logger, sample };
})(window);
