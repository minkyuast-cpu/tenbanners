// 1대에는 없고 새 장의 끝에서 딱 한 번. 창을 닫기 직전과 직후에 저장을 옮겨 본다.
'use strict';
const D=require('./load')(),A=require('node:assert/strict'),W=D.genWheel;
const init=D.newSave('소나기','arc');
D.SCENARIOS.forEach(x=>{init.cleared[x.id]=1;});
A.equal(W.last(init),null);
const old=JSON.stringify(init),read=s=>D.Save.read(JSON.stringify(s));
const seen=new Set(), dist=new Map(), paid={3:0,5:0,10:0,20:0};
A.equal(W.odds,'3만 30% · 5만 30% · 10만 20% · 20만 20%');
// 이전 열 칸은 지난 기록을 불러와도 금액과 잭팟 여부가 바뀌지 않는다.
[20,3,5,3,10,5,3,10,3,5].forEach((unit,slot)=>{
  const u=JSON.parse(old);u.ver='8.7.23';u.eg.gen=2;u.eg.on=1;
  const r={g:2,slot};if(unit===20)r.jackAt=Date.now();
  u.eg.roll=[r];u.gold+=unit*20000;
  const copy=read(u),last=W.last(copy);
  A.equal(copy.gold,u.gold);A.equal(last.slot,slot);A.equal(W.amount(2,slot),unit*20000);
  A.equal(!!last.jackAt,unit===20);A.equal(W.caption(last).includes('잭팟'),unit===20);
  A.equal(D.egClose(copy),null);A.equal(copy.gold,u.gold);
});
for(let seed=1;seed<=100000;seed++){
  const s={gold:0,eg:{seed,roll:[]}},r={g:2};
  W.reward(s,r);dist.set(r.slot,(dist.get(r.slot)||0)+1);A.equal(s.gold,W.amount(2,r.slot));
  const unit=s.gold/20000;paid[unit]++;A.equal(!!r.jackAt,unit===20);
  if(seen.has(r.slot))continue;
  seen.add(r.slot);
  const u=JSON.parse(old);u.eg.seed=seed;
  A.equal(D.egClose(u),null);
  A.ok(D.egStart(u));A.equal(D.egStart(u),null);
  u.eg.pass.f='call';
  const again=read(u),base=u.gold,prize=D.egClose(u);
  A.equal(prize.slot,r.slot);A.equal(u.gold,base+s.gold);A.equal(!!prize.jackAt,s.gold===400000);
  A.equal(D.egClose(again).slot,prize.slot);A.equal(again.gold,u.gold);
  const copy=read(u);
  A.equal(D.egClose(copy),null);A.equal(W.last(copy).slot,prize.slot);A.equal(copy.gold,u.gold);
  copy.eg.pass={f:'call',g:2};D.egClose(copy);A.equal(copy.gold,u.gold);
}
A.equal(seen.size,10);A.deepEqual(Array.from(dist.values(),n=>Math.round(n/1000)),[10,10,10,10,10,10,10,10,10,10]);
A.deepEqual([...seen].map(i=>W.amount(2,i)/20000).sort((a,b)=>a-b),[3,3,3,5,5,5,10,10,20,20]);
A.deepEqual(Object.values(paid).map(n=>Math.round(n/1000)),[30,30,20,20]);
const s=JSON.parse(old);
for(let g=2;g<6;g++){
  const initial=s.gold;s.eg.on=0;A.ok(D.egStart(s));D.egRunAuto(s);
  const p=W.last(s);A.equal(p.g,g);A.equal(s.gold,initial+W.amount(g,p.slot));
}
const prev=s.gold;
for(const bad of [null,'3',-1,12,[],{},0.4]){
  s.eg.roll=[{g:s.eg.gen,slot:bad,jackAt:Date.now()}];D.egFix(s);
  A.equal(W.last(s),null);A.equal(s.gold,prev);A.ok(!s.eg.roll[0].jackAt);
}
console.log('PASS 세대 전환, 중복, 재개, 네 차례 계승, 10만 회',paid);
