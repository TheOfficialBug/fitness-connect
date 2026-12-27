require('../engine.js');require('../health.js');const {E,H}=globalThis,A=require('assert'),near=(a,b,t,m)=>A(Math.abs(a-b)<=t,m+': '+a+' vs '+b);
const T='2026-12-26',mk=(o={},n=200)=>{const d={};for(let i=0;i<n;i++){const k=E.addDays(T,-i);d[k]={hrv:60+i%4,rhr:60+i%2,sleep:7.5,steps:7000,spo2:96,resp:14,vo2:H.expected(41.4,'m'),mod:75/7*3,vig:0,bed:E.addDays(k,-1)+'T23:00',wake:k+'T07:00',...(typeof o==='function'?o(i):o)}}return d};
// doubling risk = 8 years
near(H.yearsFor('rhr',70,{}),Math.log2(1.09)*8*.6,1e-9,'rhr');near(H.yearsFor('steps',2000,{}),-Math.log2(.53)*8*.5,1e-9,'steps');A.equal(H.yearsFor('sleep',7.5,{}),0);near(H.yearsFor('vo2',41.3,{expected:37.8}),Math.log2(.89)*8,1e-9,'1 MET');
near(H.regularity(mk(),E.addDays(T,-29),T).v,100,1e-9,'regular');const alt=mk(i=>i%2?{}:{bed:E.addDays(T,-i)+'T01:00',wake:E.addDays(T,-i)+'T09:00'});near(H.regularity(alt,E.addDays(T,-29),T).v,200*(1-4/24-.5),.01,'2h shift');
const P={birthYear:1985,sex:'m'},ses=[];for(let i=0;i<180;i+=7)ses.push({date:E.addDays(T,-i),kind:'done',sport:'strength',min:40});
const b=H.bodyAge(mk(),ses,P,T);console.log('typical adult',b.age.toFixed(1),'real',b.real.toFixed(1),b.factors.map(f=>f.k+' '+f.years.toFixed(2)).join(', '));A(Math.abs(b.factors.find(f=>f.k==='vo2').years)<.05);
A.equal(H.bodyAge(mk(),ses,{},T).need,'birth');A.equal(H.bodyAge(mk(),ses,{birthYear:2012},T).need,'adult');A.equal(H.bodyAge(mk({},10),ses,P,T).need,'data');
const bad=H.bodyAge(mk({rhr:85,sleep:5,steps:2500,vo2:25,mod:0}),[],P,T);console.log('unhealthy',bad.age.toFixed(1));A(bad.diff>5&&bad.diff<=15);
const L=s=>s.load||0,al=d=>H.alerts(d,[],P,T,L).map(x=>x.title);A.deepEqual(al(mk()),[]);
A.deepEqual(al(mk(i=>i?{}:{hrv:35,rhr:75,resp:18})),['Several signals moved together']);A(al(mk(i=>i<3?{spo2:88}:{})).includes('Low overnight oxygen on several nights'));A(al(mk(i=>i<5?{hrv:50}:{})).includes('HRV has been low for days'));A(al(mk({sleep:5.2})).includes('Short on sleep this week'));
const st=mk();for(let i=0;i<4;i++)delete st[E.addDays(T,-i)];A.deepEqual(al(st),['No fresh health data']);A.deepEqual(al({}),[]);A.equal(H.reading(mk({},5),'hrv',T).state,'learning');
{ // patterns: finds a real gap, stays quiet without one, and asks for more when data is thin
  const days = {}, loads = {}; for (let i = 0; i < 60; i++) { const d = E.addDays(T, -i); loads[d] = i % 2 ? 90 : 10; } for (let i = 0; i < 58; i++) { const d = E.addDays(T, -i); days[d] = { hrv: (loads[E.addDays(d, -1)] > 50 ? 55 : 65) + i % 3, rhr: 50 + i % 3 }; }
  const a = H.pattern(days, loads, 'load', 'hrv', T), b = H.pattern(days, loads, 'load', 'rhr', T); A(a.clear && Math.abs(a.hi - a.lo + 10) < 1); A(!b.clear); A(H.pattern({}, {}, 'load', 'hrv', T).need); A.equal(H.pattern(days, loads, 'sleep', 'sleep', T), null);
}
{ // long runs, medicine changes and HRV on a log scale
  const run = (i, km) => ({ date: E.addDays(T, -i), kind: 'done', sport: 'run', km }), base = [run(3, 8), run(9, 10), run(20, 9), run(45, 30)], L0 = () => 0;
  A.equal(H.runGuide(base, T).longest, 10); A.equal(H.runGuide(base.slice(0, 2), T), null);
  A(H.alerts({}, [...base, run(0, 12)], {}, T, L0).some(a => a.title === 'That run was a big step up')); A(!H.alerts({}, [...base, run(0, 11)], {}, T, L0).length);
  const d = mk(); d[E.addDays(T, -5)].med = true; A.equal(H.dayScore(d, T).ready, null); A(H.alerts(d, [], {}, T, L0).some(a => a.title === 'Learning your new normal')); delete d[E.addDays(T, -5)].med; d[E.addDays(T, -20)].med = true; A(H.dayScore(d, T).ready > 0);
  const b = H.baseline(mk(), 'hrv', T); A(Math.abs(b.z(b.m)) < 1e-9 && Math.abs(b.z(b.hi) - 1.5) < 1e-9 && Math.abs(b.hi / b.m - b.m / b.lo) < 1e-9);
}
{ // a missed reading of 0 or -1 is ignored: no NaN, and the same normal range as a blank
  const T = '2026-03-10', mk = bad => { const o = {}; for (let i = 0; i < 40; i++) o[E.addDays(T, -i)] = { hrv: 60 + i % 5, rhr: 50 + i % 4, sleep: 7 + i % 3 / 3 }; if (bad !== undefined) for (const i of [1, 4, 9]) o[E.addDays(T, -i)] = { ...o[E.addDays(T, -i)], hrv: bad, rhr: bad }; return o; };
  const none = H.dayScore(mk(null), T).ready, m = H.baseline(mk(null), 'hrv', T).m; A(Number.isFinite(none));
  for (const bad of [0, -1, -10, '']) { A.equal(H.dayScore(mk(bad), T).ready, none); A.equal(H.baseline(mk(bad), 'hrv', T).m, m); const r = H.reading(mk(bad), 'hrv', E.addDays(T, -1)); A(r.v > 0 && Number.isFinite(r.z)); }
}
console.log('health pass');
