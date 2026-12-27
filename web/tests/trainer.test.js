require('../engine.js'); require('../health.js'); require('../trainer.js');
const { E, TR } = globalThis, A = require('assert');
const T = '2026-12-26', ago = n => E.addDays(T, -n), L = s => s.load || 0;
const mk = (o = {}, n = 120) => { const d = {}; for (let i = 0; i < n; i++) { const k = ago(i); d[k] = { hrv: 60 + i % 4, rhr: 50 + i % 2, sleep: 7.5, resp: 14, bed: E.addDays(k, -1) + 'T23:00', wake: k + 'T07:00', source: 'garmin', ...(typeof o === 'function' ? o(i) : o) }; } return d; };
const ses = (n = 60) => { const a = []; for (let i = 1; i < n; i++) if (i % 7 !== 0) a.push({ id: 's' + i, date: ago(i), kind: 'done', sport: i % 3 ? 'ride' : 'run', min: 60, km: i % 3 ? null : 8, load: 60 }); return a; };
const plan = (i, o = {}) => ({ id: 'p' + i, date: E.addDays(T, i), kind: 'planned', sport: 'ride', title: 'Endurance', min: 60, load: 60, ...o });
const B = o => TR.build({ today: T, load: L, profile: {}, ...o });

{ // a steady athlete: good to train, figures add up
  const s = ses(), o = B({ days: mk(), sessions: [...s, plan(1), plan(3)] });
  A.equal(o.level, 'go'); A.equal(o.headline, 'Good to train as planned'); A(o.reasons.length >= 1);
  A.equal(o.week.n, s.filter(x => x.date > ago(7)).length); A.equal(o.month.n, s.filter(x => x.date >= ago(27)).length); A.equal(o.week.load, o.week.n * 60);
  A.equal(o.month.by.run.n + o.month.by.ride.n, o.month.n); A.equal(o.plan.length, 2); A.equal(o.planLoad, 120);
  A.equal(o.hrv.state, 'inside'); A.equal(o.rhr.state, 'inside'); A.equal(o.loads.length, 28); A.equal(o.hrv.pts.length, 28);
  A.equal(o.sources.health[0].name, 'garmin'); A.equal(o.sources.health[0].n, 28); A(o.fitness && o.fitness.fit > 0);
  A.equal(o.questions.length, 1); A(/Nothing stands out/.test(o.questions[0]));
  const h = TR.render(o); A(h.includes('Good to train as planned')); A(h.includes('Questions to ask the athlete')); A(h.includes('class="tr-band"')); A(!/<script|https?:/.test(TR.page(o)), 'page is self-contained');
}
{ // low HRV most nights: ease off, with a question about sleep and stress
  const o = B({ days: mk(i => i < 5 ? { hrv: 45 } : {}), sessions: ses() });
  A.equal(o.level, 'ease'); A(o.reasons.some(r => /HRV below usual on 5 of the last 5/.test(r.text))); A(o.questions.some(q => /sleep, stress/.test(q)));
  A.equal(o.reasons.filter(r => /HRV/.test(r.text)).length, 1, 'own rule and alert are not repeated');
  A.equal(o.hrv.state, 'below');
}
{ // ill yesterday: check in first, beats everything else
  const o = B({ days: mk(i => i === 1 ? { tag: 'ill', note: 'sore throat' } : i < 5 ? { hrv: 45 } : {}), sessions: ses() });
  A.equal(o.level, 'check'); A(/Marked ill/.test(o.reasons[0].text)); A(o.questions[0].includes('ill')); A(o.notes.some(n => n.note === 'sore throat'));
  A(!/diagnos/i.test(o.questions.join(' ')));
}
{ // a planned run past the step-up guard, and a planned big jump in load
  const s = ses(), o = B({ days: mk(), sessions: [...s, plan(2, { sport: 'run', km: 14, title: 'Long run' }), plan(4, { load: 800 })] });
  A.equal(o.guard.longest, 8); A.equal(o.guard.over.length, 1); A.equal(o.level, 'ease');
  A(o.reasons.some(r => r.k === 'guard')); A(o.reasons.some(r => r.k === 'planjump')); A(o.questions.some(q => /Shorten/.test(q)));
}
{ // short sleep and a load jump this week
  const s = ses(); for (let i = 0; i < 6; i++) s.push({ id: 'x' + i, date: ago(i), kind: 'done', sport: 'ride', min: 120, load: 150 });
  const o = B({ days: mk(i => i < 7 ? { sleep: 5.2 } : {}), sessions: s });
  A.equal(o.level, 'ease'); A(o.reasons.some(r => r.k === 'sleep')); A(o.reasons.some(r => r.k === 'jump')); A(o.questions.some(q => /under 6 h/.test(q)));
}
{ // empty log: says so, renders without throwing, never claims "good"
  const o = B({ days: {}, sessions: [] });
  A.equal(o.level, 'check'); A(o.reasons.some(r => r.k === 'thin')); A.equal(o.fitness, undefined); A.equal(o.hrv.state, null);
  const h = TR.render(o); A(h.includes('No readings')); A(/too little data/.test(o.questions[0])); A(h.includes('Nothing planned'));
}
{ // medicine change, drinks and feel are carried into notes and questions
  const o = B({ days: mk(i => i === 3 ? { med: true, drinks: 2, feel: 2 } : i < 6 && i % 2 ? { drinks: 1, feel: 2 } : {}), sessions: ses() });
  A(o.notes.some(n => n.tags.includes('medicine change'))); A(o.questions.some(q => /medicine change/.test(q))); A(o.questions.some(q => /Drinks were logged/.test(q)));
  A(o.hrv.med, 'baseline restarts at the medicine change');
}
{ // sparkline: gaps break the line, band shaded, no NaN
  const pts = [10, null, 12, 14].map((v, i) => ({ d: ago(3 - i), v })), s = TR.spark(pts, { lo: 9, hi: 13 }, 'x');
  A((s.match(/M/g) || []).length === 2); A(s.includes('tr-band')); A(!s.includes('NaN')); A(TR.spark([{ v: 1 }], null, 'x').includes('Not enough data'));
}
console.log('trainer tests passed');
