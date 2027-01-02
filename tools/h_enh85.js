// 8.9.86 부서지지 않는 장비의 +20 뒤: 성공 30 · 그대로 30 · 대실패 40 (한 단계 내려감) · 끝 +30
'use strict';
const D=require('./load')(),A=require('node:assert/strict'),g=id=>D.gear(id),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const mk=(id,n)=>{const s=D.newSave('시험','inf');s.gold=1e9;s.items.prot=3;s.gear={[id]:n||1};return s;},roll=(s,ref,x)=>D.enhance(s,ref,()=>x);
for(const b of ['sword.oath','sword.asura',D.asura.trueId?'sword.'+String(D.asura.trueId).replace(/^sword\./,''):'sword.oath']){
  A.ok(g(b)&&g(b).nobrk,b);A.equal(D.enhMax(g(b)),30);for(let n=1;n<=30;n++){const x=g(b+'+'+n);A.ok(x&&x.enh===n,b+n);A.ok(D.enhTier(n)<=4&&D.enhStep(n)<=10);if(n>20)A.ok(x.amp>g(b+'+'+(n-1)).amp);}
  A.equal(g(b+'+31'),null);A.equal(D.enhRate(g(b+'+30')),0);A.equal(D.enhCost(g(b+'+30')),0);
  for(let n=0;n<20;n++)A.equal(D.enhBig(g(b+(n?'+'+n:''))),0);for(let n=20;n<30;n++){A.equal(D.enhBig(g(b+'+'+n)),40);A.equal(D.enhRate(g(b+'+'+n)),30);}
  // 경계: 0.2999 성공 · 0.30 ~ 0.5999 그대로 · 0.60 ~ 대실패
  let s=mk(b+'+20'),r=roll(s,{id:b+'+20'},.2999);A.ok(r.ok&&s.gear[b+'+21']===1&&!own(s.gear,b+'+20'));
  for(const x of [.30,.5,.5999]){s=mk(b+'+20');const g0=s.gold;r=roll(s,{id:b+'+20',prot:false},x);A.ok(!r.ok&&r.kept&&!r.big&&s.gear[b+'+20']===1);A.equal(g0-s.gold,r.cost);A.equal(r.cost,D.enhCost(g(b+'+20')));}
  for(const x of [.60,.999]){s=mk(b+'+25',2);s.lock={[b+'+25']:1};r=roll(s,{id:b+'+25'},x);A.ok(!r.ok&&r.kept&&r.big&&r.to.enh===24);A.equal(s.gear[b+'+25'],1);A.equal(s.gear[b+'+24'],1);A.ok(s.lock[b+'+25']);}
  // 마지막 하나가 내려가면 잠금도 따라간다 · +20 의 대실패는 +19 · +19 는 예전 확률
  s=mk(b+'+20');s.lock={[b+'+20']:1};r=roll(s,{id:b+'+20'},.99);A.equal(s.gear[b+'+19'],1);A.ok(s.lock[b+'+19']&&!s.lock[b+'+20']);r=roll(s,{id:b+'+19'},.99);A.ok(r.kept&&!r.big&&s.gear[b+'+19']===1);A.equal(D.enhRate(g(b+'+19')),10);
  // 입고 있는 것도 그 자리에서
  s=mk('sword.A');const h=s.chars[s.hero];h.w=b+'+22';r=roll(s,{ch:s.hero,sl:'w'},.9);A.ok(r.big);A.equal(h.w,b+'+21');r=roll(s,{ch:s.hero,sl:'w'},0);A.equal(h.w,b+'+22');
  // 저장하고 불러와도 그대로
  s=mk(b+'+29');s.chars[s.hero].w=b+'+30';const q=D.fixSave(JSON.parse(JSON.stringify(s)));A.equal(q.gear[b+'+29'],1);A.equal(q.chars[q.hero].w,b+'+30');A.ok(D.charStats(q.chars[q.hero]).atk>0);
  s=mk(b+'+30');A.equal(roll(s,{id:b+'+30'},0),null);
}
// 보통 장비 · 복주머니는 그대로
A.equal(D.enhMax(g('sword.A')),20);A.equal(g('sword.A+21'),null);A.equal(D.enhRate(g('sword.A+20')),0);A.equal(D.enhBig(g('sword.A+19')),0);A.equal(D.enhRate(g('sword.A+19')),10);{const s=mk('sword.A+19'),r=roll(s,{id:'sword.A+19'},.99);A.ok(!r.ok&&!r.kept&&!Object.keys(s.gear).length);}
// 가호(+3%p): +19 까지는 더하고 +20 부터는 30 을 넘지 않는다
{const v0=D.lgVal;D.lgVal=(s,k)=>k==='enh'?3:v0(s,k);try{A.equal(D.enhRate(g('sword.oath+10')),13);A.equal(D.enhRate(g('sword.oath+19')),13);A.equal(D.enhRate(g('sword.oath+20')),30);A.equal(D.enhRate(g('sword.A+10')),48);const s=mk('sword.oath+20'),r=roll(s,{id:'sword.oath+20'},.31);A.ok(!r.ok&&r.rate===30);const t=mk('sword.oath+10');A.ok(roll(t,{id:'sword.oath+10'},.12).ok);}finally{D.lgVal=v0;}A.equal(D.ENH.rateN.length,31);A.equal(D.ENH.rateN[21],30);}
// 난수를 실제로 굴린 몫과 평균 횟수
{let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,c=[0,0,0];for(let i=0;i<20000;i++){const s={gold:1e9,items:{},gear:{'sword.oath+22':1},chars:{}},r=D.enhance(s,{id:'sword.oath+22'},R);c[r.ok?0:r.big?2:1]++;}A.ok(Math.abs(c[0]-6000)<250&&Math.abs(c[1]-6000)<250&&Math.abs(c[2]-8000)<250,c.join());
let t=0;for(let k=0;k<600;k++){let id='sword.oath+20';while(id!=='sword.oath+25'){const s={gold:1e9,items:{},gear:{[id]:1},chars:{}};D.enhance(s,{id},R);id=Object.keys(s.gear)[0];t++;}}t/=600;A.ok(t>130&&t<260,'평균 '+t);console.log('PASS 강화 +20 뒤: 성공 '+c[0]/200+'% · 그대로 '+c[1]/200+'% · 대실패 '+c[2]/200+'% · +20 → +25 평균 '+Math.round(t)+'번');}
