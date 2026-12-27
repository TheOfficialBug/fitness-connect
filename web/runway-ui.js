/* Switchback fitness runway: the screen. Maths lives in runway.js. window.RunwayUI.mount(element, input) */
(function (root) {
const RW = root.RW, keep = { age: null, way: 'same', gain: 4 };
const WAYS = [['same', 'Keep going'], ['train', 'Train more'], ['stop', 'Stop training']];
const LABEL = { easy: 'Comfortable', hard: 'Hard going', out: 'Out of reach' };
const at = (p, age) => { if (age <= p[0].age) return p[0].v; for (let i = 1; i < p.length; i++) if (age <= p[i].age) { const a = p[i - 1], b = p[i]; return a.v + (b.v - a.v) * (age - a.age) / (b.age - a.age); } return p[p.length - 1].v; };
const state = (v, t) => v >= t.comfy ? 'easy' : v >= t.hard ? 'hard' : 'out';
/* the plain sentence for one task on one path */
function when(t, way, now) {
  const s = t.span[way];
  if (s.from === null) return 'Not comfortable on this path';
  if (s.from > now + .6) return s.to === null ? `Comfortable from about ${Math.round(s.from)}` : `Comfortable from about ${Math.round(s.from)} to ${Math.round(s.to)}`;
  return s.to === null ? 'Comfortable past 90' : `Comfortable until about ${Math.floor(s.to)}`;
}
function mount(el, input) {
  if (!el) return;
  const first = RW.plan({ ...input, gain: keep.gain });
  if (!first) { el.innerHTML = '<h2>Your fitness runway</h2><p class="dim">It needs a VO₂ max reading and your birth year. Most running and cycling watches estimate VO₂ max after a few outdoor sessions.</p>'; return; }
  const now = Math.round(first.age);
  keep.age = Math.min(RW.END, Math.max(now, keep.age ?? Math.min(RW.END, now + 20)));
  el.innerHTML = `<h2>Your fitness runway</h2><p class="dim rw-lead">Fitness falls with age. Where it starts and what you do decide how long everyday things stay easy. Drag along the line to visit your future.</p>
  <div class="rw-ways" role="group" aria-label="What you do from now">${WAYS.map(([k, n]) => `<button data-way="${k}" aria-pressed="${k === keep.way}">${n}</button>`).join('')}</div>
  <label class="rw-gain">Extra fitness from training <output></output><input type="range" min="1" max="${RW.TRAIN_MAX}" step="1" value="${keep.gain}" aria-label="Extra VO₂ max from training"></label>
  <div class="rw-chart" tabindex="0" role="slider" aria-label="Age to look at" aria-valuemin="${now}" aria-valuemax="${RW.END}"><svg aria-hidden="true"></svg></div>
  <p class="rw-at" aria-live="polite"></p><ul class="rw-tasks"></ul>
  <p class="small dim">This is an average path, not a prediction about you. The shape comes from one study of 20,000 mostly healthy US adults, task costs are averages, and a watch’s VO₂ max is often about 4 off, shown as the shaded band. Training gains come from studies of adults aged 18 to 45, so older people may gain less. Muscle, balance and illness matter too.</p>`;
  const box = el.querySelector('.rw-chart'), svg = box.firstChild, gain = el.querySelector('.rw-gain');
  let plan = first, W = 0; const H = 300, L = 34, R = 10, T = 14, B = 26;
  const X = a => L + (a - now) / (RW.END - now) * (W - L - R);
  let top = 50, bottom = 10; const Y = v => T + (top - v) / (top - bottom) * (H - T - B);
  const line = p => p.filter((_, i) => i % 4 === 0 || i === p.length - 1).map((q, i) => (i ? 'L' : 'M') + X(q.age).toFixed(1) + ' ' + Y(q.v).toFixed(1)).join('');
  function draw() {
    if (!W) return;
    const all = [...plan.paths.same, ...plan.paths.stop, ...plan.paths.train].map(q => q.v);
    top = Math.max(...all) + 5; bottom = Math.max(0, Math.min(plan.ind - 4, Math.min(...all) - 3));
    const p = plan.paths[keep.way], m = 4, band = line(p.map(q => ({ age: q.age, v: q.v + m }))) + line(p.map(q => ({ age: q.age, v: q.v - m })).reverse()).replace('M', 'L') + 'Z';
    let g = `<path d="${band}" fill="var(--ready)" opacity=".09"/>`;
    for (let a = Math.ceil(now / 10) * 10; a <= RW.END; a += 10) if (X(a) < W - R - 14) g += `<line x1="${X(a)}" x2="${X(a)}" y1="${T}" y2="${H - B}" stroke="var(--line)"/><text class="d" x="${X(a)}" y="${H - 8}" text-anchor="middle">${a}</text>`;
    // the everyday tasks as level lines, spaced so their names never sit on top of each other
    let last = -99; for (const t of [...plan.tasks].sort((a, b) => b.comfy - a.comfy)) { const y = Y(t.comfy); if (t.comfy > top || t.comfy < bottom) continue; g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--edge)" stroke-dasharray="2 6" opacity=".7"/>`; if (y - last > 15) { g += `<text class="d rw-t" x="${W - R}" y="${y - 4}" text-anchor="end">${t.name}</text>`; last = y; } }
    const yi = Y(plan.ind); g += `<line x1="${L}" x2="${W - R}" y1="${yi}" y2="${yi}" stroke="var(--load)" stroke-width="1.5"/><text class="rw-t" x="${L + 4}" y="${yi - 5}" style="fill:var(--load)">Living independently</text>`;
    for (const [k] of WAYS) if (k !== keep.way) g += `<path d="${line(plan.paths[k])}" fill="none" stroke="var(--dim)" stroke-width="1.5" stroke-dasharray="${k === 'stop' ? '3 5' : '8 5'}" opacity=".55"/>`;
    g += `<path d="${line(p)}" fill="none" stroke="var(--ready)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const x = X(keep.age), v = at(p, keep.age);
    g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${H - B}" stroke="#fff" stroke-width="1.5"/><circle cx="${x}" cy="${Y(v)}" r="16" fill="var(--ready)" opacity=".22"/><circle cx="${x}" cy="${Y(v)}" r="8" fill="#fff" stroke="var(--ready)" stroke-width="3"/>`;
    for (const q of [top - 5, bottom + 3]) g += `<text class="d" x="0" y="${Y(q) + 5}">${Math.round(q)}</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
  }
  function words() {
    const p = plan.paths[keep.way], v = at(p, keep.age), age = Math.round(keep.age);
    const easy = plan.tasks.filter(t => state(v, t) === 'easy').length;
    el.querySelector('.rw-at').innerHTML = `At <b>${age}</b> your VO₂ max would be about <b>${Math.round(v)}</b>, and <b>${easy} of ${plan.tasks.length}</b> of these stay comfortable.${v < plan.ind ? ' <span class="rw-warn">That is below the level usually needed to live independently.</span>' : ''}`;
    el.querySelector('.rw-tasks').innerHTML = plan.tasks.map(t => { const s = state(v, t); return `<li class="rw-${s}"><i aria-hidden="true"></i><span><b>${t.name}</b><small>${when(t, keep.way, now)}</small></span><em>${LABEL[s]}</em></li>`; }).join('');
    box.setAttribute('aria-valuenow', age); box.setAttribute('aria-valuetext', `Age ${age}, VO₂ max about ${Math.round(v)}, ${easy} of ${plan.tasks.length} tasks comfortable`);
    gain.hidden = keep.way !== 'train'; gain.querySelector('output').textContent = `+${keep.gain}`;
  }
  const all = () => { words(); draw(); };
  const go = a => { keep.age = Math.min(RW.END, Math.max(now, a)); all(); };
  el.querySelector('.rw-ways').addEventListener('click', e => { const b = e.target.closest('[data-way]'); if (!b) return; keep.way = b.dataset.way; el.querySelectorAll('[data-way]').forEach(x => x.setAttribute('aria-pressed', x === b)); all(); });
  gain.querySelector('input').addEventListener('input', e => { keep.gain = +e.target.value; plan = RW.plan({ ...input, gain: keep.gain }); all(); });
  const fromX = e => { const r = box.getBoundingClientRect(); go(now + (e.clientX - r.left - L) / (r.width - L - R) * (RW.END - now)); };
  let held = false;
  box.addEventListener('pointerdown', e => { if (e.button) return; held = true; box.setPointerCapture(e.pointerId); fromX(e); });
  box.addEventListener('pointermove', e => { if (held) fromX(e); });
  for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => held = false);
  box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); go(Math.round(keep.age) + d); } if (e.key === 'Home') { e.preventDefault(); go(now); } if (e.key === 'End') { e.preventDefault(); go(RW.END); } });
  const ro = new ResizeObserver(() => { if (!box.isConnected) return ro.disconnect(); const w = box.clientWidth; if (w && w !== W) { W = w; draw(); } }); ro.observe(box);
  W = box.clientWidth; all();
}
root.RunwayUI = { mount };
})(window);
