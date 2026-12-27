require('../engine.js');const E=globalThis.E,A=require('assert');
const near=(a,b,t,m)=>A(Math.abs(a-b)<=t,`${m}: ${a} vs ${b}`),P={ftp:250,wprime:20000};
// one hour at threshold = 100 load
near(E.workoutStats(E.parseWorkout('60min 100%'),'ride',P).load,100,.01,'hour');
near(E.sessionLoad({sport:'ride',min:60,wp:250,kind:'done'},P).load,100,.01,'power');
near(E.sessionLoad({sport:'run',min:47.5,km:10,kind:'done'},P).load,79.17,.1,'pace');
const w=E.parseWorkout('10min 50>75% warm up\n4x (8min 95-100%, 3min 55%)\n1km 105%; 5min z2');A.equal(E.flatten(w).length,11);A.equal(w[1].repeat,4);
near(E.workoutStats(w.slice(0,2),'ride',P).min,54,.001,'min');
for(const b of['hello','0min 50%','5min 900%','100x (1min 50%)'])A.throws(()=>E.parseWorkout(b),b);
// constant load converges
const ss=[];for(let i=0;i<400;i++)ss.push({date:E.addDays('2025-01-01',i),kind:'done',sport:'ride',load:80});const f=E.fitnessSeries(ss,P,E.addDays('2025-01-01',399),0).at(-1);near(f.fit,80,.1,'ctl');near(f.fat,80,.01,'atl');
// DST safe
A.equal(E.addDays('2026-03-07',2),'2026-03-09');A.equal(E.monday('2026-12-26'),'2026-12-21');A.equal(E.diffDays('2026-03-01','2026-04-01'),31);
// CP recovered from ideal curve
const c={};for(const d of E.DUR)c[d]={w:240+18000/d};const k=E.fitCP(c);near(k.cp,240,.01,'cp');near(k.wprime,18000,1,'w');
// W' : 100 s at CP+100 spends 10 kJ
near(E.wbal(Array(100).fill(350),P)[99],10000,.01,'wbal');
near(E.weighted(Array(600).fill(200)),200,.001,'wp');near(E.riegel(1200,5000,10000)/60,41.7,.1,'riegel');
// analyse
const pts=[];for(let t=0;t<=3600;t++)pts.push({t,hr:t<2100?140:147,w:200,dist:t*3,alt:100});pts.push({t:4000,hr:147,w:200,dist:10800,alt:100});
const st=E.resample(pts),r=E.analyse(st,'run',P);near(r.km,10.8,.02,'km');near(r.min,60,.1,'pause dropped');near(r.drift,4.76,.2,'drift');near(r.bests[5000],1667,2,'5k');near(r.curve[300],200,0,'curve');
// FIT round trip
function fit(){const b=[];const u=(v,n)=>{for(let i=0;i<n;i++)b.push(Math.floor(v/2**(8*i))&255)};
 b.push(0x40,0,0);u(20,2);b.push(5,253,4,0x86,3,1,2,7,2,0x84,5,4,0x86,2,2,0x84);
 for(let i=0;i<120;i++){b.push(0);u(1000000000+i,4);u(i==5?255:150,1);u(210,2);u(i*800,4);u((300+500)*5,2)}
 b.push(0x41,0,0);u(18,2);b.push(1,5,1,0);b.push(1,2);
 const h=[14,16,0,0,b.length&255,b.length>>8,0,0,46,70,73,84,0,0];return new Uint8Array([...h,...b,0,0]).buffer}
const F=E.parseFit(fit());A.equal(F.pts.length,120);A.equal(F.sport,'ride');A.equal(F.pts[5].hr,undefined);const q=E.analyse(E.resample(F.pts),'ride',P);near(q.wp,210,.01,'fit wp');near(q.km,.95,.01,'fit km');near(q.hr,150,.01,'hr gap');near(F.pts[3].alt,300,0,'alt');A.throws(()=>E.parseFit(new ArrayBuffer(50)));
// plan
for(const [h,d] of [[3,[1,3,5]],[8,[1,3,4,5,6]],[12,[0,1,2,3,4,5,6]],[5,[6]]]){const p=E.buildPlan({start:'2026-12-27',race:'2027-04-18',sport:'ride',hours:h,days:d,longDay:6,name:'Fondo'},P);const W={};p.forEach(s=>{const m=E.monday(s.date);W[m]=(W[m]||0)+s.min/60});console.log(h,'h:',Object.values(W).map(x=>x.toFixed(1)).join(' '));A(new Set(p.map(s=>s.date)).size===p.length)}
console.log(E.soften('15min 50>75% warm up\n5x (3min 115%, 3min 50%)',.6));
const days={};for(let i=1;i<30;i++)days[E.addDays('2026-12-26',-i)]={hrv:60+i%3*4,rhr:50+i%2};days['2026-12-26']={hrv:45,rhr:56};A.equal(E.readiness(days,'2026-12-26',0).level,'easy');A.equal(E.readiness({},'2026-12-26',0).level,'unknown');
// stretching a workout changes its length and load together, and keeps its intensity
for (const k of [.5, 1.3]) { const t = '10min 60%\n4x (8min 100%, 4min 55%) main', a = E.workoutStats(E.parseWorkout(t), 'ride', {}), b = E.workoutStats(E.parseWorkout(E.stretch(t, k)), 'ride', {}); if (Math.abs(b.load / a.load - k) > .02 || Math.abs(b.intensity - a.intensity) > .005) throw new Error('stretch ' + k); }
console.log('all pass');
