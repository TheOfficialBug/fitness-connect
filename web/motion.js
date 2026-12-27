/* Motion: headlines that rise, cards that tilt, a liquid button, a snapping rail and drifting dust.
   Adapted to plain JavaScript from Scrolltide Components, https://github.com/scrolltide/components-skill
   The dock effect in the navigation, the light sweep and the border beam are adapted from Magic UI,
   https://github.com/magicuidesign/magicui. The gliding pill, the 3D number and everything else are Switchback's own.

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
const HOUSE = [170, 20], SNAPPY = [320, 32];

/* One animated number, stepped in fixed slices so it behaves the same at any frame rate. */
class Spring {
  constructor(v, [k, c] = HOUSE, precision = .01) { Object.assign(this, { value: v, target: v, velocity: 0, k, c, precision }); }
  step(dt) {
    if (calm.matches) { this.jump(); return false; }
    for (let left = dt; left > 1e-9; left -= 1 / 240) { const h = Math.min(1 / 240, left); this.velocity += (-this.k * (this.value - this.target) - this.c * this.velocity) * h; this.value += this.velocity * h; }
    if (Math.abs(this.velocity) < this.precision && Math.abs(this.target - this.value) < this.precision) { this.jump(); return false; }
    return true;
  }
  jump(to = this.target) { this.value = this.target = to; this.velocity = 0; }
}
const stepAll = (list, dt) => list.map(s => s.step(dt)).some(Boolean);

/* A frame loop that runs only on screen, sleeps when tick returns false, and ends when its element is removed. */
function loop(el, tick) {
  let raf = 0, last = -1, time = 0, seen = false, awake = true, over = false;
  const frame = now => { raf = 0; const dt = last < 0 ? 0 : Math.min(1 / 20, Math.max(0, (now - last) / 1000)); last = now; time += dt; if (!el.isConnected) return stop(); if (tick(dt, time) === false) { awake = false; last = -1; } else go(); };
  const go = () => { if (!raf && !over && seen && awake && !document.hidden) raf = requestAnimationFrame(frame); }, halt = () => { cancelAnimationFrame(raf); raf = 0; last = -1; };
  const io = new IntersectionObserver(e => { if (!el.isConnected) return stop(); seen = e[e.length - 1].isIntersecting; seen ? go() : halt(); }, { rootMargin: '64px' }), vis = () => document.hidden ? halt() : go();
  const stop = () => { over = true; halt(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  io.observe(el); document.addEventListener('visibilitychange', vis); return { wake() { awake = true; go(); }, stop };
}

/* ---------- headlines: one readable copy, and letters that rise ---------- */
function rise(el, text, still) {
  if (el.dataset.t === text) return; el.dataset.t = text; el.replaceChildren(); if (still || calm.matches) { el.textContent = text; return; }
  const read = document.createElement('span'), show = document.createElement('span'); read.className = 'rt-read'; read.textContent = text; show.setAttribute('aria-hidden', 'true'); let i = 0; const step = Math.min(22, 700 / Math.max(1, text.length));
  text.split(/(\s+)/).forEach(w => { if (/^\s*$/.test(w)) return show.append(w && ' '); const b = document.createElement('span'); b.className = 'rt-word'; for (const g of Array.from(w)) { const c = document.createElement('span'); c.className = 'rt-char'; c.textContent = g; c.style.animationDelay = i++ * step + 'ms'; b.append(c); } show.append(b); });
  el.append(read, show);
}

/* ---------- cards that lean towards the mouse ---------- */
const tilts = new WeakMap();
function tiltOf(el) {
  if (tilts.has(el)) return tilts.get(el);
  const s = { rx: new Spring(0), ry: new Spring(0), glow: new Spring(0, HOUSE, .002), gx: 50, gy: 50 };
  s.loop = loop(el, dt => { const on = stepAll([s.rx, s.ry, s.glow], dt); el.style.transform = on || s.glow.value ? `perspective(900px) rotateX(${s.rx.value.toFixed(2)}deg) rotateY(${s.ry.value.toFixed(2)}deg)` : ''; el.style.setProperty('--glow', s.glow.value.toFixed(3)); el.style.setProperty('--gx', s.gx.toFixed(1) + '%'); el.style.setProperty('--gy', s.gy.toFixed(1) + '%'); return on; });
  el.addEventListener('pointerleave', () => { s.rx.target = s.ry.target = s.glow.target = 0; s.loop.wake(); }); tilts.set(el, s); return s;
}
document.addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.tilt'); if (!el || e.pointerType !== 'mouse' || !hover.matches || calm.matches) return; const s = tiltOf(el), r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, max = e.buttons ? 0 : 3.5;
  s.ry.target = (x - .5) * 2 * max; s.rx.target = (.5 - y) * 2 * max; s.gx = x * 100; s.gy = y * 100; s.glow.target = 1; s.loop.wake();
}, { passive: true });

/* ---------- a liquid main button: one shared canvas, lent to whichever button is touched ---------- */
const FRAG = `#version 300 es
precision highp float; uniform vec2 size, at; uniform float over, press; out vec4 color;
float pill(vec2 p, vec2 h) { float r = h.y; vec2 q = abs(p) - (h - r); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), c = size * .5, h = (c - size.y * .2) * vec2(1. + .02 * press, 1. - .07 * press), drop = at * size;
  float d = smin(pill(px - c, h), length(px - drop) - size.y * .15 * over, size.y * .22), fill = 1. - smoothstep(-1., 1., d), rim = 1. - smoothstep(0., 2.5, abs(d + 1.5));
  vec3 k = mix(vec3(.42, .878, 1.), vec3(1.), rim * .55 * over); k += .1 * over * (1. - smoothstep(0., size.y * 1.4, length(px - drop))); color = vec4(k * fill, fill);
}`, VERT = `#version 300 es
void main() { gl_Position = vec4(vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1)) - 1., 0., 1.); }`;
let goo = null;
function gooey() {
  if (goo !== null) return goo; const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return goo = false;
  cv.className = 'goo-gl'; cv.setAttribute('aria-hidden', 'true'); let U = null;
  const build = () => { const p = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return U = null; gl.useProgram(p); U = n => gl.getUniformLocation(p, n); };
  build(); if (!U) return goo = false; const s = { x: new Spring(.5, HOUSE, .0005), y: new Spring(.5, HOUSE, .0005), over: new Spring(0, HOUSE, .002), press: new Spring(0, SNAPPY, .002) }; let host = null, raf = 0, last = -1;
  const drop = () => { cancelAnimationFrame(raf); raf = 0; last = -1; if (host) host.classList.remove('goo'); cv.remove(); host = null; };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); U = null; drop(); }); cv.addEventListener('webglcontextrestored', build);
  const frame = now => { raf = 0; if (!host || !host.isConnected || !U) return drop(); const dt = last < 0 ? 0 : Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; const on = stepAll([s.x, s.y, s.over, s.press], dt); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U('size'), cv.width, cv.height); gl.uniform2f(U('at'), s.x.value, s.y.value); gl.uniform1f(U('over'), s.over.value); gl.uniform1f(U('press'), s.press.value); gl.drawArrays(gl.TRIANGLES, 0, 3); if (on) raf = requestAnimationFrame(frame); else { last = -1; if (!s.over.target && !s.press.target) drop(); } };
  return goo = { s, on(b) { if (host !== b || cv.parentNode !== b) { drop(); if (!U) return false; host = b; const w = b.offsetWidth, h = b.offsetHeight, m = h / 3, q = Math.min(2, devicePixelRatio || 1); cv.style.cssText = `inset:auto;left:${-m - b.clientLeft}px;top:${-m - b.clientTop}px;width:${w + 2 * m}px;height:${h + 2 * m}px`; cv.width = Math.round((w + 2 * m) * q); cv.height = Math.round((h + 2 * m) * q); b.prepend(cv); b.classList.add('goo'); s.over.jump(0); s.press.jump(0); } return true; }, wake() { if (!raf) raf = requestAnimationFrame(frame); }, get host() { return host; }, cv };
}
const mainB = e => { const b = e.target.closest && e.target.closest('button.main'); return b && !b.disabled && !calm.matches ? b : null; };
const gooTo = (e, press) => { const b = mainB(e), g = b && gooey(); if (!g || !g.on(b)) return; const r = g.cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (!g.s.over.target) { g.s.x.jump(x); g.s.y.jump(y); } g.s.x.target = x; g.s.y.target = y; g.s.over.target = e.pointerType === 'mouse' ? 1 : .6; if (press) g.s.press.target = 1; g.wake(); };
const gooOff = all => { if (!goo || !goo.host) return; goo.s.press.target = 0; if (all) goo.s.over.target = 0; goo.wake(); };
document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && mainB(e)) gooTo(e); else if (goo && goo.host && goo.s.over.target && !(e.target.closest && e.target.closest('.goo'))) gooOff(true); }, { passive: true });
document.addEventListener('pointerdown', e => gooTo(e, true), { passive: true }); addEventListener('pointerup', e => gooOff(e.pointerType !== 'mouse'), { passive: true }); addEventListener('pointercancel', () => gooOff(true), { passive: true });

/* ---------- a rail of cards: follow the finger, keep the flick, settle on a card ---------- */
function rail(root) {
  const view = root.querySelector('.rail-view'), track = view.firstElementChild, cards = [...track.children], [prev, next] = root.querySelectorAll('.rail-nav button'), count = root.querySelector('.rail-nav span'), x = new Spring(0, HOUSE, .05); let step = 0, end = 0, at = 0, d = null, past = [];
  const l = loop(root, dt => { const on = d && d.moved ? true : x.step(dt); track.style.transform = `translate3d(${x.value.toFixed(2)}px,0,0)`; return on; });
  const stopAt = i => -Math.min(i * step, end), lastStop = () => { let i = 0; while (i < cards.length - 1 && i * step < end - 1) i++; return i; };
  const show = () => { const m = lastStop(); prev.disabled = !at; next.disabled = at >= m; count.textContent = m ? `${at + 1} of ${m + 1}` : ''; root.querySelector('.rail-nav').hidden = !m; };
  const go = (i, v = 0) => { at = Math.max(0, Math.min(lastStop(), i)); x.target = stopAt(at); x.velocity = v; show(); l.wake(); };
  const size = () => { const gap = parseFloat(getComputedStyle(track).columnGap) || 0; step = cards[0].offsetWidth + gap; end = Math.max(0, cards.length * step - gap - view.clientWidth + 2 * parseFloat(getComputedStyle(view).paddingLeft)); at = Math.min(at, lastStop()); x.jump(stopAt(at)); show(); l.wake(); };
  new ResizeObserver(size).observe(view); size(); prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
  track.addEventListener('pointerdown', e => { if (e.button || e.target.closest('input')) return; d = { id: e.pointerId, x: e.clientX, from: x.value }; past = [[performance.now(), e.clientX]]; });
  track.addEventListener('pointermove', e => { if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x; if (!d.moved) { if (Math.abs(dx) < 7) return; d.moved = true; track.setPointerCapture(e.pointerId); } let v = d.from + dx; if (v > 0) v *= .35; else if (v < -end) v = -end + (v + end) * .35; x.value = v; x.velocity = 0; const t = performance.now(); past.push([t, e.clientX]); while (past.length > 2 && t - past[0][0] > 100) past.shift(); l.wake(); });
  const up = e => { if (!d || d.id !== e.pointerId) return; const was = d; d = null; if (!was.moved) return; const a = past[0], b = past[past.length - 1], v = performance.now() - b[0] > 60 || b[0] === a[0] ? 0 : (b[1] - a[1]) / (b[0] - a[0]) * 1000; go(Math.round(-(x.value + v * .18) / step), v); const eat = c => { c.stopPropagation(); c.preventDefault(); }; track.addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => track.removeEventListener('click', eat, { capture: true })); };
  track.addEventListener('pointerup', up); track.addEventListener('pointercancel', up);
  view.addEventListener('keydown', e => { const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: cards.length }[e.key]; if (to == null) return; e.preventDefault(); e.stopPropagation(); go(to); });
  view.addEventListener('focusin', e => { const i = cards.findIndex(c => c.contains(e.target)); if (i >= 0) { view.scrollLeft = 0; go(i); } });
}

/* ---------- dust that parts around the pointer ---------- */
function dust(cv) {
  const box = cv.parentElement; let c = null, w = 0, h = 0, n = 0, px = -1e4, py = -1e4, P = null;
  const l = loop(cv, (dt, time) => { if (!c) return true; const still = calm.matches; let fast = 0; c.clearRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const o = i * 7, sway = still ? 0 : 6; let ax = (P[o + 4] + Math.sin(time * .6 + P[o + 5] * .02) * sway - P[o]) * 14, ay = (P[o + 5] + Math.cos(time * .5 + P[o + 4] * .02) * sway - P[o + 1]) * 14; const dx = P[o] - px, dy = P[o + 1] - py, q = dx * dx + dy * dy; if (q < 8100 && q > .01) { const r = Math.sqrt(q), f = (1 - r / 90) * 2400 / r; ax += dx * f; ay += dy * f; } const k = Math.exp(-6 * dt); P[o + 2] = (P[o + 2] + ax * dt) * k; P[o + 3] = (P[o + 3] + ay * dt) * k; P[o] += P[o + 2] * dt; P[o + 1] += P[o + 3] * dt; fast = Math.max(fast, Math.abs(P[o + 2]) + Math.abs(P[o + 3])); c.fillRect(P[o], P[o + 1], P[o + 6], P[o + 6]); }
    return !still || fast > .5; });
  const seed = () => { const q = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.max(1, w * q); cv.height = Math.max(1, h * q); c = cv.getContext('2d'); c.setTransform(q, 0, 0, q, 0, 0); c.fillStyle = '#9fb0c4'; n = Math.min(400, Math.round(w * h / 1e4 * 7)); P = new Float32Array(n * 7); for (let i = 0; i < n; i++) { const o = i * 7; P[o] = P[o + 4] = Math.random() * w; P[o + 1] = P[o + 5] = Math.random() * h; P[o + 6] = Math.random() < .85 ? 1.2 : 2.2; } l.wake(); };
  new ResizeObserver(seed).observe(cv); box.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; l.wake(); }); box.addEventListener('pointerleave', () => { px = py = -1e4; l.wake(); });
}

/* ---------- navigation: a pill that stretches as it travels, and can be dragged ---------- */
let glide = null;
function nav(root, tabs, current) {
  if (!glide) {
    root.innerHTML = '<i class="pill" aria-hidden="true"></i>' + tabs.map(([k, t, d]) => `<a href="#${k}" data-k="${k}" draggable="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${t}</span></a>`).join('');
    const pill = root.firstChild, links = [...root.querySelectorAll('a')], L = new Spring(0, [260, 27], .05), R = new Spring(0, [260, 27], .05), icons = links.map(() => new Spring(1, [190, 18], .002)), y = { t: 0, h: 0 }; let d = null, on = null;
    const paint = () => { pill.style.transform = `translate(${L.value.toFixed(2)}px,${y.t}px)`; pill.style.width = Math.max(24, R.value - L.value).toFixed(2) + 'px'; pill.style.height = y.h + 'px'; links.forEach((a, i) => a.firstChild.style.scale = icons[i].value.toFixed(3)); };
    const l = loop(root, dt => { const m = stepAll([L, R, ...icons], dt); paint(); return m || !!d; }), near = x => links.reduce((b, a) => Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - x) ? a : b);
    const to = (a, jump) => { on = a; links.forEach(q => q.classList.toggle('lit', q === a)); pill.hidden = !a; if (!a) return; const right = a.offsetLeft > L.target; [L.k, L.c] = right ? [150, 22] : [330, 31]; [R.k, R.c] = right ? [330, 31] : [150, 22]; L.target = a.offsetLeft; R.target = a.offsetLeft + a.offsetWidth; y.t = a.offsetTop; y.h = a.offsetHeight; if (jump || calm.matches) { L.jump(); R.jump(); paint(); } l.wake(); };
    new ResizeObserver(() => on && to(on, true)).observe(root); document.fonts && document.fonts.ready.then(() => on && to(on, true));
    root.addEventListener('dragstart', e => e.preventDefault());
    root.addEventListener('pointermove', e => {
      const x = e.clientX - root.getBoundingClientRect().left;
      if (d && d.id === e.pointerId) { if (!d.moved) { if (Math.abs(e.clientX - d.x) < 9) return; d.moved = true; root.setPointerCapture(e.pointerId); root.classList.add('held'); } const w = d.w * 1.06, c = Math.max(w / 2, Math.min(root.clientWidth - w / 2, x)); L.value = L.target = c - w / 2; R.value = R.target = c + w / 2; const a = near(c); if (a !== d.over) { d.over = a; links.forEach(q => q.classList.toggle('lit', q === a)); navigator.vibrate && e.pointerType !== 'mouse' && navigator.vibrate(8); } return l.wake(); }
      if (e.pointerType === 'mouse' && hover.matches && !calm.matches) { links.forEach((a, i) => { const g = Math.abs(x - a.offsetLeft - a.offsetWidth / 2); icons[i].target = 1 + .34 * Math.max(0, 1 - g / 120); }); l.wake(); }
    });
    root.addEventListener('pointerleave', () => { icons.forEach(s => s.target = 1); l.wake(); });
    root.addEventListener('pointerdown', e => { if (!e.button && e.target.closest('a')) d = { id: e.pointerId, x: e.clientX, w: on ? on.offsetWidth : 60, over: on }; });
    const up = e => { if (!d || d.id !== e.pointerId) return; const was = d; d = null; root.classList.remove('held'); if (!was.moved) return; const eat = c => { c.preventDefault(); c.stopPropagation(); }; root.addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => root.removeEventListener('click', eat, { capture: true })); const a = e.type === 'pointerup' ? was.over : on; if (a && a !== on) location.hash = a.dataset.k; else to(on); };
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up); glide = { links, to, get held() { return d && d.moved; } };
  }
  const a = glide.links.find(q => q.dataset.k === current) || null, first = !root.dataset.at; if (root.dataset.at === (current || '-')) return; root.dataset.at = current || '-';
  glide.links.forEach(q => q.toggleAttribute('aria-current', q === a)); if (a) a.setAttribute('aria-current', 'page'); if (!glide.held) glide.to(a, first);
}
/* a new screen slides in from the side you're heading to */
function slide(el, dir) { if (!calm.matches && el.animate) el.animate([{ opacity: 0, translate: `${dir * 34}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' }); }

/* ---------- a number on 3D drums: each digit rolls the short way to its new place ---------- */
function drums(el, text) {
  el.dataset.t = text; el.setAttribute('role', 'img'); el.setAttribute('aria-label', text); if (calm.matches) { el.textContent = text; el._d = null; return; }
  let D = el._d; const shape = text.replace(/\d/g, '0');
  if (!D || D.shape !== shape || !D.box.isConnected) {
    const old = D && D.box.isConnected ? D.S.map(s => s.value) : null, box = document.createElement('span'); box.className = 'drums'; box.setAttribute('aria-hidden', 'true'); D = el._d = { shape, box, S: [], rx: new Spring(0, [120, 16]), ry: new Spring(0, [120, 16]) };
    const wheels = []; for (const ch of text) { const s = document.createElement('span'); if (/\d/.test(ch)) { s.className = 'drum'; const w = document.createElement('span'); w.className = 'wheel'; for (let i = 0; i < 10; i++) { const f = document.createElement('span'); f.className = 'face'; f.style.transform = `rotateX(${-36 * i}deg) translateZ(1.539em)`; f.innerHTML = `<i>${i}</i><i>${i}</i>`; w.append(f); } s.append(w); wheels.push(w); D.S.push(new Spring(0, [95 - 14 * D.S.length, 15], .002)); } else { s.className = 'still'; s.innerHTML = `<i>${ch}</i>`; } box.append(s); }
    [...text.replace(/\D/g, '')].forEach((c, i) => D.S[i].jump(old && old.length === wheels.length ? old[i] : +c - 7 - 3 * i)); el.replaceChildren(box);
    D.loop = loop(box, dt => { const on = stepAll([...D.S, D.rx, D.ry], dt); wheels.forEach((w, i) => w.style.transform = `translateZ(-1.539em) rotateX(${(36 * D.S[i].value).toFixed(2)}deg)`); box.style.transform = `rotateX(${D.rx.value.toFixed(2)}deg) rotateY(${D.ry.value.toFixed(2)}deg)`; return on; });
    const area = el.closest('.orb') || el; if (!area._lean) { area._lean = true; area.addEventListener('pointermove', e => { const q = el._d; if (!q || e.pointerType !== 'mouse') return; const r = area.getBoundingClientRect(); q.ry.target = ((e.clientX - r.left) / r.width - .5) * 44; q.rx.target = (.5 - (e.clientY - r.top) / r.height) * 34; q.loop.wake(); }); area.addEventListener('pointerleave', () => { const q = el._d; if (q) { q.rx.target = q.ry.target = 0; q.loop.wake(); } }); }
  }
  let moved = false; [...text.replace(/\D/g, '')].forEach((c, i) => { const s = D.S[i], now = Math.round(s.target), diff = ((+c - now) % 10 + 15) % 10 - 5; if (diff) moved = true; s.target = now + diff; }); D.loop.wake();
  if (moved) { D.box.classList.remove('sweep'); void D.box.offsetWidth; D.box.classList.add('sweep'); }
}

/* Starts anything new on the page. Safe to call after every redraw. */
const seen = new WeakSet(), each = (q, f) => document.querySelectorAll(q).forEach(el => { if (!seen.has(el)) { seen.add(el); f(el); } });
window.Motion = { rise, nav, slide, drums, mount() { each('.rail', rail); each('canvas.dust', dust); } };
}
