require('../runway.js');const {RW}=globalThis,A=require('assert'),near=(a,b,t,m)=>A(Math.abs(a-b)<=t,m+': '+a+' vs '+b);
// Jackson 2009 Table 3, METs a decade at each decade's middle
near(RW.slope(55,'m'),-.73*.35,1e-9,'men 50s');near(RW.slope(75,'f'),-1.18*.35,1e-9,'women 70s');near(RW.slope(25,'m'),-.30*.35,1e-9,'young');near(RW.slope(85,'m'),(-1.59-.43)*.35,1e-9,'80s extended');near(RW.slope(60,'m'),(-.73-1.16)/2*.35,1e-9,'between');
// the model's decade change matches the paper's table (men 70s about -1.59 METs a decade)
const p=RW.path(30,70,'m');near((p.find(x=>x.age===80).v-30)/3.5,-1.59,.15,'men 70s decade');
// comfortable at 63 % of reserve: hiking at 6 METs needs about 31.3
near(RW.need(6,.63),3.5+17.5/.63,1e-9,'need');A(RW.need(6,.9)<RW.need(6,.63));
const r=RW.plan({vo2:35,age:50,sex:'m',active:300});A(r.tasks.find(t=>t.k==='hike').now==='easy');A(r.tasks.find(t=>t.k==='pack').now!=='easy');
const h=r.tasks.find(t=>t.k==='hike');A(h.span.same.to>50&&h.span.same.to<90,'hike crossing '+h.span.same.to);A(h.span.stop.to<h.span.same.to,'stopping brings it forward');
const t=RW.plan({vo2:35,age:50,sex:'m',active:300,gain:5});A(t.tasks.find(x=>x.k==='hike').span.train.to>h.span.same.to,'training pushes it back');A(t.indUntil.same===null||t.indUntil.same>80);
A.equal(RW.plan({vo2:35,age:50,sex:'m',gain:99}).gain,RW.TRAIN_MAX);A.equal(RW.plan({vo2:0,age:50}),null);A.equal(RW.plan({vo2:30,age:12}),null);A.equal(RW.plan({vo2:30,age:95}),null);
A.equal(RW.below([{age:50,v:20},{age:51,v:18}],19),50.5);A.equal(RW.below([{age:50,v:20}],25),50);A.equal(RW.below([{age:50,v:20}],10),null);
A.equal(RW.headline(r).k,'hike');const bk=t.tasks.find(x=>x.k==='bike');A.equal(bk.now,'hard');A(bk.span.same.from===null&&bk.span.train.from>50&&bk.span.train.to>bk.span.train.from,'training brings cycling within reach');A.equal(RW.plan({vo2:12,age:70,sex:'f'}).tasks.every(x=>x.now!=='easy'),true);
console.log('runway pass');
