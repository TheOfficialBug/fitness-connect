/* @ds-bundle: {"format":4,"namespace":"Switchback","components":[{"name":"Corona"},{"name":"Trail"},{"name":"Insight"},{"name":"SignalField"},{"name":"DayStrip"},{"name":"Panel"},{"name":"PullBar"},{"name":"Alert"},{"name":"Button"},{"name":"Choice"},{"name":"Slider"},{"name":"Sky"},{"name":"Month"},{"name":"Navigation"},{"name":"Glass"},{"name":"RollingNumber"}]} */
/* Switchback corona: body age as an eclipse. Each habit is a ribbon of light around the dark centre.
   Ice blue and smooth takes years off, rose and rippling adds them, silver is neutral. Bigger effect, wider ribbon.
   const c = Corona(canvas, { habits: [{ k, years }], calm, onTap }); c.set(habits); c.focus(k); c.flare(); */
window.Corona = (canvas, { habits, calm, onTap }) => {
  const g = canvas.getContext('2d'), TAU = Math.PI * 2, LINES = 9, STEPS = 120;
  const ICE = [86, 216, 255], ROSE = [255, 78, 128], CALM = [178, 188, 208], mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const S = habits.map((h, i) => ({ k: h.k, i, goal: h.years, y: 0, glow: 1, dir: i % 2 ? -1 : 1, lobes: 2 + i % 3, phase: i * 2.1 }));
  let w = 0, R = 0, born = performance.now(), last = born, picked = null, flare = 1, live = false, px = 0, press = 0, pressTo = 0, down = null;
  const turn = d => Math.atan2(Math.sin(d), Math.cos(d));
  // distance of a ribbon's line j (-1..1) from the centre, at angle a
  const reach = (s, a, j, t) => { const old = Math.max(0, Math.min(1, s.y / 1.2)), size = Math.min(1, Math.abs(s.y) / 3.5), sway = .035 + size * .05;
    let r = .82 + s.i * .028 + Math.sin(a * s.lobes + s.phase + t * .32 * s.dir) * sway + Math.sin(a * (s.lobes + 3) - t * .21 * s.dir + s.phase * 2) * sway * .4;
    r += j * (.012 + size * .05) * (1 + .7 * Math.sin(a * 2 + t * .45 + s.phase)); r += old * Math.sin(a * 17 + t * 2.6 + j * 2) * .016;
    return r + press * .13 * Math.exp(-(turn(a - px) ** 2) / .1) + flare * .05 * Math.sin(a * 5 + t * 3 + s.i); };
  const tint = s => s.y < 0 ? mix(CALM, ICE, Math.min(1, -s.y / .6)) : mix(CALM, ROSE, Math.min(1, s.y / .6));
  function trace(s, j, t, open) { g.beginPath(); for (let n = 0; n <= STEPS; n++) { const a = n / STEPS * TAU, r = R * reach(s, a, j, t) * open; g[n ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.stroke(); }
  function draw(now) {
    const t = calm ? 4 : now / 1000, age = calm ? 9 : (now - born) / 1000; g.setTransform(canvas.width / w, 0, 0, canvas.width / w, canvas.width / 2, canvas.width / 2); g.clearRect(-w, -w, w * 2, w * 2);
    const net = S.reduce((a, s) => a + s.y, 0), aura = tint({ y: net / 2 }).map(Math.round), breathe = 1 + Math.sin(t * 1.1) * .04 + flare * .12, halo = g.createRadialGradient(0, 0, R * .55, 0, 0, w / 2 * Math.min(1, breathe));
    halo.addColorStop(0, `rgba(${aura},.42)`); halo.addColorStop(.45, `rgba(${aura},.13)`); halo.addColorStop(1, `rgba(${aura},0)`); g.fillStyle = halo; g.fillRect(-w / 2, -w / 2, w, w);
    g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
    for (const s of S) { const q = Math.max(0, Math.min(1, (age - s.i * .13) / 1.3)), open = q ? 1 - (1 - q) ** 4 : 0; if (!open) continue; const c = tint(s).map(Math.round), b = s.glow * (1 + flare * .5); g.strokeStyle = `rgba(${c},${.055 * b})`; g.lineWidth = R * .11; trace(s, 0, t, open); g.lineWidth = R * .045; trace(s, 0, t, open);
      for (let l = 0; l < LINES; l++) { const j = l / (LINES - 1) * 2 - 1; g.strokeStyle = `rgba(${c},${(.62 - Math.abs(j) * .4) * b})`; g.lineWidth = l === LINES >> 1 ? 2 : 1.1; trace(s, j, t, open); } }
    // the bead of sunlight that circles an eclipse
    const a = t * .28 - 1.1, x = Math.cos(a) * R * .74, y = Math.sin(a) * R * .74, z = R * (.34 + flare * .3), bead = g.createRadialGradient(x, y, 0, x, y, z); bead.addColorStop(0, 'rgba(255,255,255,1)'); bead.addColorStop(.16, 'rgba(205,244,255,.6)'); bead.addColorStop(1, 'rgba(110,215,255,0)'); g.fillStyle = bead; g.beginPath(); g.arc(x, y, z, 0, TAU); g.fill();
    g.globalCompositeOperation = 'source-over'; const dark = g.createRadialGradient(0, 0, 0, 0, 0, R * .735); dark.addColorStop(0, '#0b0c0e'); dark.addColorStop(.93, '#0b0c0e'); dark.addColorStop(1, 'rgba(11,12,14,.0)'); g.fillStyle = dark; g.beginPath(); g.arc(0, 0, R * .735, 0, TAU); g.fill();
  }
  function frame(now) {
    if (!canvas.isConnected) { live = false; watch.disconnect(); return; }
    const dt = Math.min(50, now - last), ease = k => calm ? 1 : 1 - Math.exp(-dt / k); last = now; flare = calm ? 0 : flare * Math.exp(-dt / 700); press += (pressTo - press) * ease(140);
    for (const s of S) { s.y += (s.goal - s.y) * ease(450); s.glow += ((picked ? s.k === picked ? 1.7 : .28 : 1) - s.glow) * ease(260); }
    draw(now); if (calm) live = false; else requestAnimationFrame(frame);
  }
  const go = () => { if (!live) { live = true; last = performance.now(); requestAnimationFrame(frame); } };
  const watch = new ResizeObserver(() => { w = canvas.clientWidth; if (!w) return; R = w * .39; canvas.width = canvas.height = Math.round(w * Math.min(2, devicePixelRatio || 1)); go(); }); watch.observe(canvas);
  const polar = e => { const b = canvas.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2; return [Math.atan2(y, x), Math.hypot(x, y) / R]; };
  canvas.addEventListener('pointermove', e => { const [a, r] = polar(e); px = a; pressTo = r > .5 && r < 1.35 ? 1 : 0; });
  for (const n of ['pointerleave', 'pointercancel']) canvas.addEventListener(n, () => pressTo = 0);
  canvas.addEventListener('pointerdown', e => { [px] = polar(e); down = [e.clientX, e.clientY]; pressTo = 1; });
  canvas.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') pressTo = 0; if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 12) return; const [a, r] = polar(e), t = performance.now() / 1000; flare = 1; go(); if (r < .7 || r > 1.35) return onTap(null); const p = press; press = 0; const f = flare; flare = 0; const near = S.reduce((m, s) => { const d = Math.abs(reach(s, a, 0, t) - r + p * .13); return !m || d < m.d ? { d, k: s.k } : m; }, null); press = p; flare = f; onTap(near.k); });
  return { set(list) { for (const h of list) { const s = S.find(s => s.k === h.k); if (s) s.goal = h.years; } go(); }, focus(k) { picked = k; go(); }, flare() { flare = 1; go(); }, replay() { born = performance.now(); flare = 1; go(); } };
};

/* Trail: one day as three legs. values: { sleep, ready, load } from 0 to 100, or null */
window.Switchback = {
  corona: window.Corona,
  trail(el, values) {
    const legs = [['sleep', 'Sleep', 'M44 268L352 214', -9.95, 48, 246, 'silver'], ['ready', 'Ready', 'M352 176L72 122', 10.9, 86, 103, 'ice'], ['load', 'Load', 'M72 84L300 44', -9.95, 74, 62, 'rose']];
    el.innerHTML = '<svg class="sb-trail" viewBox="0 0 400 300" role="img">' + '<path d="M352 214Q386 200 352 176M72 122Q36 104 72 84" stroke="var(--edge)" stroke-width="4" stroke-dasharray="1 9"/><path d="M306 40V8L330 16 306 24" style="fill:var(--ice)" stroke="var(--ink)" stroke-width="2.5"/>' + legs.map(([k, n, d, a, x, y, c]) => { const v = values[k]; return `<path class="bed" d="${d}"/>${v ? `<path class="fill" d="${d}" pathLength="100" stroke="var(--${c})" stroke-dasharray="100 200" stroke-dashoffset="${100 - Math.min(100, v)}"/>` : ''}<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})">${n} <tspan>${v == null ? '–' : Math.round(v)}</tspan></text>`; }).join('') + '</svg>';
    el.firstChild.setAttribute('aria-label', legs.map(([k, n]) => n + ' ' + (values[k] ?? 'no data')).join(', '));
  },
  say(el, text) { el.replaceChildren(...text.split(' ').flatMap((w, i) => { const s = document.createElement('span'); s.textContent = w; s.style.animationDelay = i * 45 + 'ms'; return [s, ' ']; })); }
};

/* Sky, Month, Navigation and Rolling number. Copied from the app (web/app.js and web/motion.js).
   Spring and loop are adapted from Scrolltide Components, https://github.com/scrolltide/components-skill
   The dock effect in the navigation and the light sweep on the number are adapted from Magic UI,
   https://github.com/magicuidesign/magicui. The rest is Switchback's own.

MIT License

Copyright (c) 2026 Scrolltide
Copyright (c) Magic UI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
{
const calm = matchMedia('(prefers-reduced-motion:reduce)'), hover = matchMedia('(hover:hover) and (pointer:fine)');
class Spring {
  constructor(v, [k, c] = [170, 20], precision = .01) { Object.assign(this, { value: v, target: v, velocity: 0, k, c, precision }); }
  step(dt) {
    if (calm.matches) { this.jump(); return false; }
    for (let left = dt; left > 1e-9; left -= 1 / 240) { const h = Math.min(1 / 240, left); this.velocity += (-this.k * (this.value - this.target) - this.c * this.velocity) * h; this.value += this.velocity * h; }
    if (Math.abs(this.velocity) < this.precision && Math.abs(this.target - this.value) < this.precision) { this.jump(); return false; }
    return true;
  }
  jump(to = this.target) { this.value = this.target = to; this.velocity = 0; }
}
const stepAll = (list, dt) => list.map(s => s.step(dt)).some(Boolean);
/* a frame loop that runs only on screen, sleeps when tick returns false, and ends when its element is removed */
function loop(el, tick) {
  let raf = 0, last = -1, seen = false, awake = true, over = false;
  const frame = now => { raf = 0; const dt = last < 0 ? 0 : Math.min(1 / 20, Math.max(0, (now - last) / 1000)); last = now; if (!el.isConnected) return stop(); if (tick(dt) === false) { awake = false; last = -1; } else go(); };
  const go = () => { if (!raf && !over && seen && awake && !document.hidden) raf = requestAnimationFrame(frame); }, halt = () => { cancelAnimationFrame(raf); raf = 0; last = -1; };
  const io = new IntersectionObserver(e => { if (!el.isConnected) return stop(); seen = e[e.length - 1].isIntersecting; seen ? go() : halt(); }, { rootMargin: '64px' }), vis = () => document.hidden ? halt() : go();
  const stop = () => { over = true; halt(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  io.observe(el); document.addEventListener('visibilitychange', vis); return { wake() { awake = true; go(); } };
}
const parse = d => new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)), iso = q => `${q.getFullYear()}-${String(q.getMonth() + 1).padStart(2, '0')}-${String(q.getDate()).padStart(2, '0')}`, addDays = (d, n) => { const q = parse(d); q.setDate(q.getDate() + n); return iso(q); };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), sportOf = s => ['ride', 'run', 'swim', 'strength'].includes(s) ? s : 'ride';
const clock = m => { m = (Math.round(m) % 1440 + 1440) % 1440; return new Date(2000, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
/* 0 new, .25 first quarter, .5 full, .75 last quarter (Meeus, Astronomical Algorithms). Good to within an hour or two. */
const moonAge = (d, hour = 12) => { const q = parse(d); q.setHours(hour, 0, 0, 0); const n = q.getTime() / 864e5 - 10957.5, r = Math.PI / 180, D = 297.8502 + 12.19074912 * n, M = (357.5291 + .98560028 * n) * r, A = (134.9634 + 13.06499295 * n) * r, x = (D + 6.289 * Math.sin(A) - 2.1 * Math.sin(M) + 1.274 * Math.sin(2 * D * r - A) + .658 * Math.sin(2 * D * r) + .214 * Math.sin(2 * A) + .11 * Math.sin(D * r)) / 360; return x - Math.floor(x); };
const moonName = p => ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'][Math.round(p * 8) % 8];
const quarter = d => { const a = moonAge(d, 0), b = moonAge(d, 24); return b < a ? 0 : [.25, .5, .75].find(q => a < q && b >= q) ?? null; };
const moonPath = (p, r) => { const k = Math.cos(2 * Math.PI * p), wax = p < .5; return `M0 ${-r}A${r} ${r} 0 0 ${wax ? 1 : 0} 0 ${r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === wax ? 0 : 1} 0 ${-r}Z`; };

/* Sky: times are minutes after midnight. day(date) gives { from, wake, bed, sessions }: from is the bedtime before this
   morning (below 0 if before midnight) and bed is tonight's (over 1440 if after midnight). */
let skies = 0;
function sky(el, { date, minute = 780, day }) {
  const id = 'sbSky' + skies++, now = {}; let at = { d: date, m: minute }, F = null, raf = 0, drag = null, w0 = 0;
  el.classList.add('sb-sky'); el.innerHTML = '<svg aria-hidden="true"></svg><div><b></b><span></span></div>'; el.tabIndex = 0;
  for (const [k, v] of [['role', 'slider'], ['aria-valuemin', 0], ['aria-valuemax', 1439]]) el.setAttribute(k, v); if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Time of day');
  const svg = el.firstChild, [time, note] = el.lastChild.children;
  const alt = m => m >= F.wake && m <= F.bed ? Math.sin(Math.PI * (m - F.wake) / (F.bed - F.wake)) : m > F.bed ? -Math.sin(Math.PI * Math.min(1, (m - F.bed) / 480)) : m < F.from ? -.05 : -Math.sin(Math.PI * (m - F.from) / (F.wake - F.from));
  const mix = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k), rgb = c => `rgb(${c.map(Math.round)})`, unit = v => Math.max(0, Math.min(1, v));
  function draw() {
    const { d, m } = at; if (now.d !== d) { F = { sessions: [], ...day(d) }; now.d = d; } const w = el.clientWidth; if (!w) return; w0 = w;
    const h = 250, hz = 164, X = v => v / 1440 * w, a = alt(m), up = a > 0, y = v => hz + 14 - 128 * Math.abs(alt(v)), k1 = unit((a + .22) / .3), k2 = unit((a - .24) / .5), top = mix(mix([9, 11, 17], [40, 32, 58], k1), [16, 58, 80], k2), low = mix(mix([20, 27, 43], [240, 128, 122], k1), [104, 192, 220], k2), night = 1 - unit((a + .1) / .3), p = moonAge(d), x = X(m), Y = y(m);
    let g = `<defs><linearGradient id="${id}g" x2="0" y2="1"><stop stop-color="${rgb(top)}"/><stop offset="1" stop-color="${rgb(low)}"/></linearGradient><radialGradient id="${id}s"><stop stop-color="${up ? '#fff6dd' : '#cfe0ff'}" stop-opacity="${up ? .85 : .34}"/><stop offset="1" stop-color="${up ? '#ffd9a0' : '#9fc0ff'}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${hz + 40}" fill="url(#${id}g)"/>`;
    if (night > .02) for (let i = 0; i < 46; i++) g += `<circle cx="${(i * .7548777 % 1) * w}" cy="${(i * .5698403 % 1) * (hz - 20) + 6}" r="${i % 5 ? .9 : 1.6}" fill="#fff" opacity="${(night * (.35 + (i * 7 % 10) / 16)).toFixed(2)}"/>`;
    const pts = []; for (let v = 0; v <= 1440; v += 12) if (v >= F.wake && v <= F.bed) pts.push(v); g += `<path d="${pts.map((v, i) => (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + y(v).toFixed(1)).join('')}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    g += `<circle cx="${x}" cy="${Y}" r="${up ? 78 : 58}" fill="url(#${id}s)"/>` + (up ? `<circle cx="${x}" cy="${Y}" r="19" fill="#fff3d6"/>` : `<g transform="translate(${x} ${Y}) rotate(-18)"><circle r="18" fill="#38425a"/><path d="${moonPath(p, 18)}" fill="#f1f5ff"/></g>`);
    g += `<path d="M0 ${h}V${hz + 6}L${w * .1} ${hz - 13}L${w * .17} ${hz + 1}L${w * .3} ${hz - 24}L${w * .41} ${hz + 3}L${w * .52} ${hz - 9}L${w * .66} ${hz - 30}L${w * .79} ${hz + 2}L${w * .88} ${hz - 12}L${w} ${hz + 5}V${h}Z" fill="#15181c"/><path d="M0 ${h}V${hz + 24}L${w * .2} ${hz + 8}L${w * .38} ${hz + 22}L${w * .58} ${hz + 6}L${w * .8} ${hz + 23}L${w} ${hz + 12}V${h}Z" fill="#101215"/>`;
    for (const q of F.sessions) g += `<g transform="translate(${X(q.start)} ${y(q.start)})"><path d="M-9 7L0 -8L9 7Z" fill="var(--${sportOf(q.sport)})" stroke="#0e0f11" stroke-width="2"/></g>`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.innerHTML = g;
    const on = F.sessions.find(q => m >= q.start && m <= q.start + q.min); time.textContent = clock(m); note.textContent = on ? `${on.title}, ${on.min} min` : m < F.wake && m >= F.from || m > F.bed ? `Asleep. ${moonName(p)}` : m >= F.wake && m < F.wake + 45 ? `You woke at ${clock(F.wake)}` : F.bed - m < 90 ? 'Winding down' : 'Awake';
    el.setAttribute('aria-valuenow', Math.round(m)); el.setAttribute('aria-valuetext', time.textContent + ', ' + note.textContent);
  }
  let goalNow = at; const settle = () => { cancelAnimationFrame(raf); at = { ...goalNow }; }, put = m => { at = goalNow = { d: goalNow.d, m: Math.max(0, Math.min(1439, m)) }; draw(); };
  /* moving to another day plays the sunset, that night's moon and the next sunrise on the way */
  function go(d, goal = 780) {
    cancelAnimationFrame(raf); const was = at; goalNow = { d, m: goal }; if (calm.matches || was.d === d) { at = { ...goalNow }; return draw(); }
    const fwd = d > was.d, span = fwd ? 1440 - was.m + goal : was.m + 1440 - goal, t0 = performance.now();
    const f = n => { if (!el.isConnected) return; const q = unit((n - t0) / 1500), e = q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2, v = fwd ? was.m + span * e : was.m - span * e, over = fwd ? v >= 1440 : v < 0; at = q === 1 ? { ...goalNow } : { d: over ? d : was.d, m: over ? v + (fwd ? -1440 : 1440) : v }; draw(); if (q < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
  }
  const mAt = e => { const r = el.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 1440; };
  el.addEventListener('pointerdown', e => { if (e.button) return; settle(); const x = mAt(e), near = Math.abs(x - at.m) < 90; drag = { id: e.pointerId, off: near ? at.m - x : 0 }; el.setPointerCapture(e.pointerId); put(x + drag.off); });
  el.addEventListener('pointermove', e => { if (drag && drag.id === e.pointerId) put(mAt(e) + drag.off); });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => drag = null);
  el.addEventListener('keydown', e => { const n = { ArrowUp: 15, ArrowRight: 15, ArrowDown: -15, ArrowLeft: -15, PageUp: 60, PageDown: -60, Home: -1440, End: 1440 }[e.key]; if (!n) return; e.preventDefault(); settle(); put(at.m + n); });
  new ResizeObserver(() => el.clientWidth !== w0 && draw()).observe(el); draw(); return { go };
}

/* Month: every week a ridge, every day a peak. days: { date: { done, plan, sport, tag } } */
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function month(el, { month: mo, today, days = {}, span, onPick }) {
  let a = span ? span[0] : today || mo + '-01', b = span ? span[1] : a, drag = null; const H = 96, base = 88, say = d => parse(d).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  el.classList.add('sb-month'); el.setAttribute('role', 'grid');
  const paint = () => { const s = a < b ? a : b, z = a < b ? b : a; for (const q of el.querySelectorAll('[data-day]')) { const d = q.dataset.day, on = d >= s && d <= z; q.classList.toggle('in', on); q.classList.toggle('a', d === s); q.classList.toggle('b', d === z); q.setAttribute('aria-selected', on); q.tabIndex = d === b ? 0 : -1; } for (const q of el.querySelectorAll('[data-peak]')) q.classList.toggle('in', q.dataset.peak >= s && q.dataset.peak <= z); if (!el.querySelector('[tabindex="0"]')) el.querySelector('[data-day]').tabIndex = 0; };
  function draw(fresh) {
    const first = mo + '-01', from = addDays(first, -((parse(first).getDay() + 6) % 7)), end = new Date(+mo.slice(0, 4), +mo.slice(5), 0), n = Math.ceil(((parse(first).getDay() + 6) % 7 + end.getDate()) / 7), f = d => ({ done: 0, plan: 0, ...days[d] });
    const all = Array.from({ length: n * 7 }, (_, i) => addDays(from, i)), mx = Math.max(110, ...all.map(d => f(d).done + f(d).plan)); el.setAttribute('aria-label', parse(first).toLocaleDateString([], { month: 'long', year: 'numeric' }));
    el.innerHTML = `<div class="dow" aria-hidden="true">${DOW.map(d => `<span>${d}</span>`).join('')}</div>` + Array.from({ length: n }, (_, w) => {
      const D = all.slice(w * 7, w * 7 + 7), art = D.map((d, i) => ({ d, f: f(d), x: i * 100 + 50 })).filter(p => p.f.done + p.f.plan > 0).sort((p, q) => q.f.done + q.f.plan - p.f.done - p.f.plan).map(({ d, f, x }) => { const v = f.done || f.plan, y = base - 52 * Math.min(1, v / mx), W = 62 + 34 * v / mx, cap = Math.min(15, (base - y) * .36), k = W / (base - y), dim = d.slice(0, 7) !== mo ? ' opacity=".3"' : '', c = `var(--${sportOf(f.sport)})`;
        return f.done ? `<g data-peak="${d}"${dim}><path class="peak" d="M${x - W} ${base}L${x} ${y}L${x + W} ${base}Z"/><path d="M${x} ${y}L${x + cap * k} ${y + cap}L${x + cap * k * .5} ${y + cap * .68}L${x + cap * k * .1} ${y + cap * 1.02}L${x - cap * k * .42} ${y + cap * .62}L${x - cap * k} ${y + cap}Z" fill="${c}"/></g>` : `<path${dim} d="M${x - W} ${base}L${x} ${y}L${x + W} ${base}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/>`; }).join('');
      return `<div class="week" role="row"><svg viewBox="0 0 700 ${H}" preserveAspectRatio="none" aria-hidden="true"${fresh ? ` class="grow" style="animation-delay:${w * 55}ms"` : ''}>${art}<path d="M0 ${base}H700" stroke="var(--line)" vector-effect="non-scaling-stroke"/></svg>${D.map(d => { const v = f(d), q = quarter(d); return `<button type="button" role="gridcell" data-day="${d}" class="${d === today ? 'now ' : ''}${d.slice(0, 7) === mo ? '' : 'out'}" aria-label="${esc(say(d))}${v.done ? `, ${Math.round(v.done)} load done` : ''}${v.plan ? `, ${Math.round(v.plan)} planned` : ''}${v.tag ? ', ' + esc(v.tag) : ''}${q != null ? ', ' + moonName(q).toLowerCase() : ''}"><b>${parse(d).getDate()}</b>${v.tag ? `<small>${esc(v.tag)}</small>` : ''}${q != null ? `<svg class="moon" viewBox="-6 -6 12 12" aria-hidden="true"><circle r="5" fill="#38425a"/><path d="${moonPath(q, 5)}" fill="#dfe7f7"/></svg>` : ''}</button>`; }).join('')}</div>`; }).join(''); paint();
  }
  const pick = (from, to, focus) => { a = from; b = to; if (b.slice(0, 7) !== mo) { mo = b.slice(0, 7); draw(true); } else paint(); if (focus) { const q = el.querySelector(`[data-day="${b}"]`); q && q.focus({ preventScroll: true }); } onPick && onPick(a < b ? a : b, a < b ? b : a); };
  const dayAt = e => { const q = document.elementFromPoint(e.clientX, e.clientY), d = q && q.closest('[data-day]'); return d && el.contains(d) ? d.dataset.day : null; };
  el.addEventListener('pointerdown', e => { const q = e.target.closest('[data-day]'); if (!q || e.button) return; drag = { id: e.pointerId, a: q.dataset.day, b: q.dataset.day }; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; const d = dayAt(e); if (d && d !== drag.b) { drag.b = d; drag.moved = true; a = drag.a; b = d; paint(); } });
  el.addEventListener('pointerup', e => { if (!drag || drag.id !== e.pointerId) return; const q = drag; drag = null; if (q.moved) onPick && onPick(a < b ? a : b, a < b ? b : a); else pick(q.a, q.a, true); });
  el.addEventListener('pointercancel', () => drag = null); el.addEventListener('click', e => { const q = e.target.closest('[data-day]'); if (q && !e.detail) pick(q.dataset.day, q.dataset.day, true); });
  el.addEventListener('keydown', e => { const q = e.target.closest('[data-day]'); if (!q) return; const d = q.dataset.day, n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], pg = { PageUp: -1, PageDown: 1 }[e.key]; if (n) { e.preventDefault(); const to = addDays(d, n); pick(e.shiftKey ? a : to, to, true); } else if (pg) { e.preventDefault(); const to = iso(new Date(+d.slice(0, 4), +d.slice(5, 7) - 1 + pg, 1)); pick(to, to, true); } });
  draw(true); return { show(m) { mo = m; draw(true); }, pick };
}

/* Navigation: a pill that stretches as it travels, and can be dragged. tabs: [{ k, name, icon, href }], icon is a 24px path */
function nav(root, { tabs, current, onGo }) {
  root.classList.add('sb-nav'); root.innerHTML = '<i aria-hidden="true"></i>' + tabs.map(t => `<a href="${esc(t.href || '#' + t.k)}" data-k="${esc(t.k)}" draggable="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${esc(t.icon)}"/></svg><span>${esc(t.name)}</span></a>`).join('');
  const pill = root.firstChild, links = [...root.querySelectorAll('a')], L = new Spring(0, [260, 27], .05), R = new Spring(0, [260, 27], .05), icons = links.map(() => new Spring(1, [190, 18], .002)), y = { t: 0, h: 0 }; let d = null, on = null;
  const paint = () => { pill.style.transform = `translate(${L.value.toFixed(2)}px,${y.t}px)`; pill.style.width = Math.max(24, R.value - L.value).toFixed(2) + 'px'; pill.style.height = y.h + 'px'; links.forEach((a, i) => a.firstChild.style.scale = icons[i].value.toFixed(3)); };
  const l = loop(root, dt => { const m = stepAll([L, R, ...icons], dt); paint(); return m || !!d; }), near = x => links.reduce((b, a) => Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - x) ? a : b);
  const to = (a, jump) => { on = a; links.forEach(q => { q.classList.toggle('lit', q === a); q === a ? q.setAttribute('aria-current', 'page') : q.removeAttribute('aria-current'); }); pill.hidden = !a; if (!a) return; const right = a.offsetLeft > L.target; [L.k, L.c] = right ? [150, 22] : [330, 31]; [R.k, R.c] = right ? [330, 31] : [150, 22]; L.target = a.offsetLeft; R.target = a.offsetLeft + a.offsetWidth; y.t = a.offsetTop; y.h = a.offsetHeight; if (jump || calm.matches) { L.jump(); R.jump(); paint(); } l.wake(); };
  const set = (k, jump) => to(links.find(q => q.dataset.k === k) || null, jump);
  new ResizeObserver(() => on && to(on, true)).observe(root); document.fonts && document.fonts.ready.then(() => on && to(on, true));
  root.addEventListener('dragstart', e => e.preventDefault());
  root.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; if (onGo) e.preventDefault(); to(a); onGo && onGo(a.dataset.k); });
  root.addEventListener('pointermove', e => {
    const x = e.clientX - root.getBoundingClientRect().left;
    if (d && d.id === e.pointerId) { if (!d.moved) { if (Math.abs(e.clientX - d.x) < 9) return; d.moved = true; root.setPointerCapture(e.pointerId); root.classList.add('held'); } const w = d.w * 1.06, c = Math.max(w / 2, Math.min(root.clientWidth - w / 2, x)); L.value = L.target = c - w / 2; R.value = R.target = c + w / 2; const a = near(c); if (a !== d.over) { d.over = a; links.forEach(q => q.classList.toggle('lit', q === a)); navigator.vibrate && e.pointerType !== 'mouse' && navigator.vibrate(8); } return l.wake(); }
    if (e.pointerType === 'mouse' && hover.matches && !calm.matches) { links.forEach((a, i) => { const g = Math.abs(x - a.offsetLeft - a.offsetWidth / 2); icons[i].target = 1 + .34 * Math.max(0, 1 - g / 120); }); l.wake(); }
  });
  root.addEventListener('pointerleave', () => { icons.forEach(s => s.target = 1); l.wake(); });
  root.addEventListener('pointerdown', e => { if (!e.button && e.target.closest('a')) d = { id: e.pointerId, x: e.clientX, w: on ? on.offsetWidth : 60, over: on }; });
  const up = e => { if (!d || d.id !== e.pointerId) return; const was = d; d = null; root.classList.remove('held'); if (!was.moved) return; if (e.type === 'pointerup' && was.over && was.over !== on) was.over.click(); else to(on); const eat = c => { c.preventDefault(); c.stopPropagation(); }; root.addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => root.removeEventListener('click', eat, { capture: true })); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up); set(current, true); return { set };
}

/* Rolling number: each digit rolls the short way to its new place. Call again with new text to roll. */
function number(el, text) {
  text = String(text); el.classList.add('sb-number'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', text); if (calm.matches) { el.textContent = text; el._d = null; return; }
  let D = el._d; const shape = text.replace(/\d/g, '0'), digits = [...text.replace(/\D/g, '')];
  if (!D || D.shape !== shape || !D.box.isConnected) {
    const old = D && D.box.isConnected ? D.S.map(s => s.value) : null, box = document.createElement('span'); box.className = 'drums'; box.setAttribute('aria-hidden', 'true'); D = el._d = { shape, box, S: [], rx: new Spring(0, [120, 16]), ry: new Spring(0, [120, 16]) };
    const wheels = []; for (const ch of text) { const s = document.createElement('span'); if (/\d/.test(ch)) { s.className = 'drum'; const w = document.createElement('span'); w.className = 'wheel'; for (let i = 0; i < 10; i++) { const f = document.createElement('span'); f.className = 'face'; f.style.transform = `rotateX(${-36 * i}deg) translateZ(1.539em)`; f.innerHTML = `<i>${i}</i><i>${i}</i>`; w.append(f); } s.append(w); wheels.push(w); D.S.push(new Spring(0, [95 - 14 * D.S.length, 15], .002)); } else { s.className = 'still'; s.innerHTML = `<i>${esc(ch)}</i>`; } box.append(s); }
    digits.forEach((c, i) => D.S[i].jump(old && old.length === wheels.length ? old[i] : +c - 7 - 3 * i)); el.replaceChildren(box);
    D.loop = loop(box, dt => { const on = stepAll([...D.S, D.rx, D.ry], dt); wheels.forEach((w, i) => w.style.transform = `translateZ(-1.539em) rotateX(${(36 * D.S[i].value).toFixed(2)}deg)`); box.style.transform = `rotateX(${D.rx.value.toFixed(2)}deg) rotateY(${D.ry.value.toFixed(2)}deg)`; return on; });
    if (!el._lean) { el._lean = true; el.addEventListener('pointermove', e => { const q = el._d; if (!q || e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); q.ry.target = ((e.clientX - r.left) / r.width - .5) * 44; q.rx.target = (.5 - (e.clientY - r.top) / r.height) * 34; q.loop.wake(); }); el.addEventListener('pointerleave', () => { const q = el._d; if (q) { q.rx.target = q.ry.target = 0; q.loop.wake(); } }); }
  }
  let moved = false; digits.forEach((c, i) => { const s = D.S[i], now = Math.round(s.target), diff = ((+c - now) % 10 + 15) % 10 - 5; if (diff) moved = true; s.target = now + diff; }); D.loop.wake();
  if (moved) { D.box.classList.remove('sweep'); void D.box.offsetWidth; D.box.classList.add('sweep'); }
}
Object.assign(window.Switchback, { sky, month, nav, number });
}
