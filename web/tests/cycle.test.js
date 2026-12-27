require('../engine.js');require('../health.js');require('../cycle.js');const {E,H,Cycle:C}=globalThis,A=require('assert');
const T='2026-12-26',P={cycle:true},ago=n=>E.addDays(T,-n);
// periods of five days starting the given number of days ago
const log=(...a)=>{const d={};for(const s of a)for(let i=0;i<5&&s-i>=0;i++)d[ago(s-i)]={flow:i<2?'medium':'light'};return d};
// off by default, and off is off
A.equal(C.summary(log(10,38),{},T),null);A.equal(C.summary(log(10,38),{cycle:'yes'},T),null);A.deepEqual(C.expected(log(10,38),{},T),[]);
// starts: a missed day doesn't split a period, spotting never starts one, future days are ignored
let d=log(10,38);delete d[ago(8)];A.deepEqual(C.starts(d,T).starts,[ago(38),ago(10)]);
d[ago(24)]={flow:'spot'};d[ago(3)]={flow:'light'};d[E.addDays(T,1)]={flow:'heavy'};A.deepEqual(C.starts(d,T).starts,[ago(38),ago(10)]);
A.equal(C.summary({},P,T).day,null);A.equal(C.summary({[T]:{flow:'light'}},P,T).day,1);
// too few cycles: day only
let s=C.summary(log(10,38,66),P,T);A.equal(s.day,11);A.equal(s.n,2);A.equal(s.next,null);A.equal(s.median,null);
// three cycles of 28, 30 and 26
s=C.summary(log(10,38,68,94),P,T);A.equal(s.median,28);A.deepEqual(s.range,[26,30]);A.deepEqual(s.next,[E.addDays(ago(10),26),E.addDays(ago(10),30)]);A.equal(s.late,false);
// identical cycles still give a range
s=C.summary(log(10,38,66,94),P,T);A.equal(E.diffDays(...s.next),4);
s=C.summary(log(40,68,96,124),P,T);A.equal(s.late,true);
// hormones or another life stage: no day, estimate or gap note
for(const k of ['hormonal','paused']){s=C.summary(log(10,38,66,94),{...P,cycleStatus:k},T);A.equal(s.next,null);A.equal(s.day,null);A.equal(C.summary(log(200),{...P,cycleStatus:k},T).gap,null)}
// 90 days counts from the last period day
A.equal(C.summary(log(93),P,T).gap,null);s=C.summary(log(94,122,150,178),P,T);A.equal(s.gap,90);A.equal(s.next,null);
// history starts again after a long gap
A.equal(C.summary(log(10,120,148,176,204),P,T).n,0);
// luteal pattern: 28-day cycles, second half with a higher heart rate and lower HRV; today is cycle day 22
const wave=(n,extra={})=>{const o={};for(let i=0;i<n;i++){const c=(((21-i)%28)+28)%28,l=c>=19;o[ago(i)]={rhr:(l?57:51)+i%2,hrv:(l?50:62)+i%3,resp:14,spo2:96,...(c<5?{flow:'light'}:{})}}Object.assign(o[T],extra);return o};
const al=(q,p)=>H.alerts(q,[],{},T,()=>0,C.expected(q,p,T)).map(x=>x.title),SICK='Several signals moved together';
d=wave(100);A(al(d,{}).includes(SICK),'without cycle support it alerts');A.deepEqual(C.expected(d,P,T).sort(),['hrv','rhr']);A(!al(d,P).includes(SICK));
A(C.samePhase(d,P,'rhr',T).cycles>=2);A.equal(C.samePhase(wave(40),P,'rhr',T),null,'one earlier cycle is not enough');A(al(wave(48),P).includes(SICK));
// a rise beyond the usual for that part of the cycle still alerts
A(al(wave(100,{rhr:66,hrv:35}),P).includes(SICK));
A.deepEqual(C.expected(wave(100,{tag:'ill'}),P,T),[]);A.deepEqual(C.expected(d,{...P,cycleStatus:'hormonal'},T),[]);
// other device, or a recent medicine change: no same-phase comparison
A.equal(C.samePhase(wave(100,{source:'x'}),P,'rhr',T),null);d=wave(100);d[ago(20)].med=true;A.equal(C.samePhase(d,P,'rhr',T),null);
// temperature uses the same comparison
d=wave(100);for(let i=0;i<100;i++)d[ago(i)].temp=(((21-i)%28)+28)%28>=14?.3:0;A.equal(C.samePhase(d,P,'temp',T).normal,true);d[T].temp=1.2;A.equal(C.samePhase(d,P,'temp',T).normal,false);
console.log('cycle ok');
