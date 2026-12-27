process.env.TZ='UTC';
require('../engine.js');require('../health.js');require('../sleep.js');const {E,H,SL}=globalThis,A=require('assert'),near=(a,b,t,m)=>A(Math.abs(a-b)<=t,m+': '+a+' vs '+b);
const T='2026-12-27';
// segments and stages
const day={stages:{s:[[-60,2],[0,3],[60,4],[90,1],[100,2]],e:160},hrvn:[[-55,50],[-30,50],[10,70],[40,70],[70,40],[110,50],[150,50]]};
A.deepEqual(SL.segments(day).map(q=>q.b-q.a),[60,60,30,10,60]);A.equal(SL.stageAt(SL.segments(day),-1),2);A.equal(SL.stageAt(SL.segments(day),160),null);
const w=SL.within(day);A.equal(w.stage[3].mean,70);A.equal(w.stage[4].mean,40);A.equal(w.stage[2].n,4);A.equal(w.halves,null,'too few readings for halves');
A.deepEqual(SL.segments({}),[]);A.equal(SL.cleanStages({s:[[0,9]],e:10}),null);A.deepEqual(SL.cleanHrv([[0,-1],[1,0],[2,60],['x',5]]),[[2,60]]);
// a sleep file's records become a day: 23:00 to 06:10, per-minute records merged
const recs=[];let m=Date.UTC(2026,11,26,23,0);for(const [c,len] of [[1,10],[2,60],[3,90],[2,60],[4,45],[1,5],[2,120],[4,40]])for(let i=0;i<len;i++,m+=6e4)recs.push([new Date(m),c]);
const n=SL.fromLevels(recs);A.equal(n.date,T);A.equal(n.fields.bed,'2026-12-26T23:00');A.equal(n.fields.wake,'2026-12-27T06:10');A.equal(n.fields.stages.s.length,8);A.equal(n.fields.stages.s[0][0],-60);
A.equal(n.fields.deep,1.5);A.equal(n.fields.awake,.25);near(n.fields.sleep,415/60,.01,'asleep');A.equal(SL.fromLevels([]),null);
// the same through the FIT reader
const f=new DataView(new ArrayBuffer(14+12+recs.length*6+2)),b=new Uint8Array(f.buffer);f.setUint8(0,14);f.setUint32(4,b.length-16,true);b.set([46,70,73,84],8);let o=14;
b.set([0x40,0,0],o);f.setUint16(o+3,275,true);b.set([2,253,4,134,0,1,0],o+5);o+=12;for(const [d,c] of recs){f.setUint8(o,0);f.setUint32(o+1,d/1000-631065600,true);f.setUint8(o+5,c);o+=6;}
const p=E.parseFit(f.buffer);A.equal(p.sleep.length,recs.length);A.deepEqual(SL.fromLevels(p.sleep),n);
// usual and the week against seven hours
const days={};for(let i=0;i<120;i++){const d=E.addDays(T,-i),long=i%2===0;days[d]={sleep:long?8:6.5,hrv:(long?70:60)+i%3,awake:.3,bed:E.addDays(d,-1)+'T'+(i%5<3?'23:00':'23:30'),wake:d+'T07:00'};}
near(SL.usual(days,'sleep',T),7.25,1e-9,'usual');A.equal(SL.usual({},'sleep',T),null);const k=SL.week(days,T);A.equal(k.n,7);A.equal(k.under,3);near(k.short,1.5,1e-9,'short');
// across nights: a real gap is called clear, noise is not
const c=SL.compare(days,T),by=Object.fromEntries(c.map(x=>[x.k,x]));A(by.sleep.clear&&by.sleep.diff>8,'longer nights');A(!by.bed.clear,'bed time is noise');A(by.awake.need,'all the same: nothing to split');
A(SL.compare({},T).every(x=>x.need));
A(SL.chance([1,2,3,4,5,6,7,8],4,0)>.99);
// made-up night agrees with its day totals
const s={bed:'2026-12-26T23:00',wake:'2026-12-27T07:00',sleep:7.5,deep:1.4,rem:1.7,light:4.4,awake:.5,hrv:62},x=SL.sampleNight(s,T,7),t=SL.totals(SL.segments(x));
near(t[3]/60,1.4,.1,'deep');near(t[4]/60,1.7,.1,'rem');near(t[1]/60,.5,.1,'awake');near(x.hrvn.reduce((a,q)=>a+q[1],0)/x.hrvn.length,62,.6,'hrv mean');A(x.hrvn.length>80);
console.log('sleep ok');
