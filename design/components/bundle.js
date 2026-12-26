/* @ds-bundle: {"format":4,"namespace":"Switchback","components":[{"name":"Corona"},{"name":"Trail"},{"name":"Insight"},{"name":"SignalField"},{"name":"DayStrip"},{"name":"Panel"},{"name":"PullBar"},{"name":"Alert"},{"name":"Button"},{"name":"Choice"},{"name":"Slider"}]} */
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
