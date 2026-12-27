require('../engine.js'); require('../health.js'); require('../experiments.js'); const { E, X } = globalThis, A = require('assert');
const T = '2026-12-01';
{ // balance and reproducibility
  for (const block of [2, 4]) for (const seed of [1, 2, 3, 99]) { const x = X.design({ habit: 'caffeine', start: T, days: 20, block, seed }); A.equal(x.plan.length, 20);
    const byB = {}; x.plan.forEach((v, i) => (byB[x.blocks[i]] = byB[x.blocks[i]] || []).push(v)); for (const b of Object.values(byB)) if (b.length === block) A.equal(b.reduce((s, v) => s + v, 0), block / 2, 'each full block is half and half');
    A.equal(x.plan.reduce((s, v) => s + v, 0), 10); }
  A.deepEqual(X.design({ habit: 'walk', start: T, seed: 5 }).plan, X.design({ habit: 'walk', start: T, seed: 5 }).plan, 'same seed, same schedule');
  A.notDeepEqual(X.design({ habit: 'walk', start: T, seed: 5, days: 28 }).plan, X.design({ habit: 'walk', start: T, seed: 6, days: 28 }).plan);
  A.equal(X.design({ habit: 'walk', start: T, days: 3 }).days, 14); A.equal(X.design({ habit: 'walk', start: T, days: 90 }).days, 28); A.throws(() => X.design({ habit: 'nope' }));
  const w = X.design({ habit: 'alcohol', start: T, days: 24, seed: 3 }); A(w.washout); for (let i = 0; i < 24; i += 2) A.equal(w.plan[i], w.plan[i + 1], 'washout works in two-day periods');
  A(X.isWashout(w, w.plan.findIndex((v, i) => i && v !== w.plan[i - 1])));
}
{ // permutation test on known data
  const exact = X.permutation([1, 2, 3, 4], [1, 1, 0, 0], [0, 0, 0, 0]); A(exact.exact); A.equal(exact.count, 6); A(Math.abs(exact.p - 2 / 6) < 1e-9, 'only the two most extreme splits of six reach it');
  const pairs = X.permutation([5, 1, 5, 1, 5, 1], [1, 0, 1, 0, 1, 0], [0, 0, 1, 1, 2, 2]); A.equal(pairs.count, 8); A(Math.abs(pairs.p - 2 / 8) < 1e-9, 'pairs: 2^3 schedules');
  const v = [], l = [], b = []; for (let i = 0; i < 40; i++) { l.push(i % 2); b.push(i >> 2); v.push(10 + (i % 2) * 3 + ((i * 7) % 5) / 5); }
  const big = X.permutation(v, l, b, 4); A(!big.exact); A(big.p < .01); A.equal(X.permutation(v, l, b, 4).p, big.p, 'seeded shuffles repeat');
  const flat = X.permutation(v.map(() => 1), l, b, 4); A(flat.p > .99, 'no difference, p near 1');
}
{ // analysis, next-morning reading, adherence, exclusions, verdicts
  const mk = (eff, miss = 0) => { const x = X.design({ habit: 'breathing', start: T, days: 24, seed: 8, block: 4 }), days = {}, log = {};
    for (let i = 0; i < 25; i++) { const d = E.addDays(T, i); days[d] = { hrv: 60 + ((i * 13) % 7) - 3, source: 'garmin' }; }
    for (let i = 0; i < 24; i++) { const d = E.addDays(T, i); log[d] = i < miss ? 1 - x.plan[i] : x.plan[i]; if (x.plan[i]) days[E.addDays(d, 1)].hrv += eff; }
    return { x: { ...x, log }, days }; };
  const big = mk(12), r = X.analyse(big.x, big.days); A.equal(r.verdict, 'clear'); A(r.better); A(r.pct > 10 && r.pct < 30, 'log scale percent ' + r.pct); A.equal(r.adherence, 1); A.equal(r.n[0] + r.n[1], 24);
  const none = mk(0), q = X.analyse(none.x, none.days); A.equal(q.verdict, 'none'); A(q.p > .2);
  const sloppy = mk(12, 8), s = X.analyse(sloppy.x, sloppy.days); A(Math.abs(s.adherence - 16 / 24) < 1e-9); A.equal(s.verdict, 'maybe', 'clear effect but low adherence is only a maybe');
  const ill = mk(12); for (let i = 0; i < 6; i++) ill.days[E.addDays(T, i)].tag = 'ill'; ill.days[E.addDays(T, 10)].med = true; const t = X.analyse(ill.x, ill.days); A(t.excluded >= 7); A.equal(t.n[0] + t.n[1], 24 - t.excluded);
  const dev = mk(12); for (let i = 15; i < 25; i++) dev.days[E.addDays(T, i)].source = 'oura'; const u = X.analyse(dev.x, dev.days); A(u.device); A(u.rows.filter(z => z.skip === 'device').length >= 9);
  const early = X.analyse(big.x, big.days, E.addDays(T, 5)); A.equal(early.verdict, 'early'); A(!early.finished);
  A.equal(X.verdict([5, 12], .001, 1, true), 'thin', 'too few days in one arm'); A.equal(X.verdict([5, 12], .001, 1, false), 'early'); A.equal(X.verdict([8, 8], .1, 1, true), 'maybe'); A.equal(X.verdict([8, 8], .5, 1, true), 'none'); A.equal(X.verdict([8, 8], .01, .9, true), 'clear');
  const wd = X.design({ habit: 'alcohol', start: T, days: 24, seed: 3 }), wr = X.analyse({ ...wd, log: {} }, big.days); A(wr.rows.some(z => z.skip === 'washout')); A.equal(wr.adherence, null);
  A.equal(X.value({ [E.addDays(T, 1)]: { sleep: 7.2 } }, 'sleep', T), 7.2, 'reads the next morning');
  A.equal(X.todayFor(big.x, E.addDays(T, 3)).doIt, !!big.x.plan[3]); A.equal(X.todayFor(big.x, E.addDays(T, 40)), null);
}
{ // the made-up athlete has one finished and one running trial
  const days = {}, t = '2026-12-27'; for (let i = 0; i < 60; i++) days[E.addDays(t, -i)] = { hrv: 60 + (i % 5), rhr: 50, sleep: 7 + (i % 3) / 10 };
  const [a, b] = X.sampleTrials(days, t); A.equal(a.status, 'done'); A.equal(b.status, 'running'); A(X.analyse(a, days).finished); A(!X.analyse(b, days, t).finished);
}
{ // washout trials: whole periods are re-dealt, and every schedule can reach a result
  const p = X.permutation([1, 2, 3, 4], [1, 1, 0, 0], [0, 0, 0, 0], 1, [0, 0, 1, 1]); A.equal(p.count, 2, 'two periods, two schedules'); A.equal(p.p, 1);
  for (const days of [14, 21, 28]) for (let seed = 1; seed <= 300; seed++) { const x = X.design({ habit: 'alcohol', start: T, days, seed }); A(x.days >= 21);
    for (const k of [0, 1]) A(x.plan.filter((v, i) => v === k && !X.isWashout(x, i)).length >= 6, `enough counted days at ${days}, seed ${seed}`); }
}
console.log('experiments ok');
