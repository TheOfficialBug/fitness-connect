require('../engine.js');require('../strength.js');const {E,ST}=globalThis,A=require('assert'),near=(a,b,t,m)=>A(Math.abs(a-b)<=t,m+': '+a+' vs '+b);
const T='2026-12-26';
// Epley, single reps count as the weight, nothing past 10 reps
near(ST.e1rm(100,5),100*(1+5/30),1e-9,'epley 5');A.equal(ST.e1rm(80,1),80);near(ST.e1rm(60,10),80,1e-9,'epley 10');
A.equal(ST.e1rm(60,11),null);A.equal(ST.e1rm(0,5),null);A.equal(ST.e1rm(-5,5),null);A.equal(ST.e1rm(50,2.5),null);A.equal(ST.e1rm('x',5),null);
// junk sets are dropped, names are tidied
A.deepEqual(ST.cleanSet({ex:' back  SQUAT ',kg:'70',reps:5}),{ex:'Back squat',kg:70,reps:5});
for(const b of [null,'x',{},{ex:'',kg:50,reps:5},{ex:'Squat',kg:NaN,reps:5},{ex:'Squat',kg:900,reps:5},{ex:'Squat',kg:50,reps:0},{ex:'Squat',kg:50,reps:3.5},{ex:'a'.repeat(41),kg:50,reps:5},{ex:'Squat',kg:Infinity,reps:5}])A.equal(ST.cleanSet(b),null,JSON.stringify(b));
A.equal(ST.cleanSet({ex:'Push-up',kg:0,reps:20}).kg,0);A.equal(ST.cleanSet({ex:'Squat',kg:50,reps:5,rir:2}).rir,2);A.equal(ST.cleanSet({ex:'Squat',kg:50,reps:5,rir:-1}).rir,undefined);
// weekly bests: the best estimate per Monday week, planned sessions and future dates ignored
const S=[{date:'2026-12-21',kind:'done',sets:[{ex:'Deadlift',kg:100,reps:5},{ex:'Deadlift',kg:110,reps:3},{ex:'Deadlift',kg:60,reps:15}]},{date:'2026-12-24',kind:'done',sets:[{ex:'deadlift',kg:105,reps:4}]},{date:'2026-12-25',kind:'planned',sets:[{ex:'Deadlift',kg:200,reps:5}]},{date:'2026-12-30',kind:'done',sets:[{ex:'Deadlift',kg:200,reps:5}]},{date:'bad',sets:[{ex:'Deadlift',kg:200,reps:5}]},{date:'2026-12-14',kind:'done',sets:'nope'}];
const w=ST.weekly(S,T);A.equal(Object.keys(w).length,1);A.equal(w.Deadlift.length,1);near(w.Deadlift[0].v,110*1.1,1e-9,'best of week');A.equal(w.Deadlift[0].week,'2026-12-21');
// trend: exact growth comes back exactly, and two wild weeks don't move it
const grow=(r,n=52)=>Array.from({length:n},(_,i)=>{const d=E.addDays('2025-12-29',i*7);return{week:d,date:d,v:100*Math.pow(1+r,i*7/365.25)}});
near(ST.trend(grow(.05)).perYear,.05,1e-9,'5% a year');near(ST.trend(grow(-.03)).perYear,-.03,1e-9,'-3% a year');
const odd=grow(.04);odd[10].v*=1.6;odd[30].v*=.4;near(ST.trend(odd).perYear,.04,.003,'robust');
A.equal(ST.trend(grow(.05,5)).need,'weeks');A.equal(ST.trend(grow(.05,8).map((x,i)=>({...x,week:E.addDays('2026-01-05',i)}))).need,'span');A.equal(ST.trend([]).need,'weeks');
near(ST.trend(grow(.05)).at('2025-12-29'),100,1e-6,'fit line');
// summary: main lifts first, share of best
const ses=[];for(let i=0;i<40;i++){ses.push({date:E.addDays('2026-03-02',i*7),kind:'done',sport:'strength',sets:[{ex:'Bench press',kg:40+i*.25,reps:5},{ex:'Curl',kg:10,reps:8},{ex:'Back squat',kg:i===20?120:70,reps:5}]})}
const sm=ST.summary(ses,T);A.deepEqual(sm.map(x=>x.ex),['Back squat','Bench press','Curl']);near(sm[0].best.v,120*(1+5/30),1e-9,'best');A(sm[0].ofBest<.6);A(sm[1].trend.perYear>.1&&sm[1].trend.perYear<.5);A(Math.abs(sm[0].trend.perYear)<1e-9);
A.equal(ST.summary([],T).length,0);
// age context and the chair stand
A.equal(ST.typical(80,'m').lo,3);A.equal(ST.typical(76,'f').hi,3);A.equal(ST.typical(42,'f').lo,undefined);A(ST.typical(null).say);
A.deepEqual(ST.chairs({'2026-01-01':{chair:14},'2025-06-01':{chair:12},'2026-02-01':{hrv:50},'2026-03-01':{chair:-3},'2026-04-01':{chair:'x'}}).map(x=>x.v),[12,14]);
A.equal(ST.power,null);
console.log('strength ok');
