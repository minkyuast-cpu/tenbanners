// node tools/h_relaykit.js
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
function base(){
  const s=D.newSave('김유신','inf');
  for(const cls of ['fly','mon','arc'])D.houseOpen(s,cls,null,3);
  D.mercTidy(s);D.pSync(s);D.sortieSet(s,[2,3]);D.gearRefSave(s);
  const c=s.chars;
  c[1].w='sword.sun';c[1].a='heavy.elder';c[2].w='lance.moon';c[2].a='light.A';
  c[3].a='light.young';c[4].w='bow.A';c[4].a='light.A';
  s.gear={'lance.moon':2,'bow.A':3};s.lock={};
  return s;
}
const plan=(s,b=2)=>D.relayPlan(s,4,b);
const team=s=>D.charList(s).map(c=>[c.id,c.w,c.a]);
const wealth=s=>JSON.stringify([s.gold,s.tickets,s.gear,s.items,s.lock]);
function field(s){
  const m=new D.Sim({map:Array(9).fill('.........'),mode:'scn',seed:49});
  const us=D.partySpecs(s).filter(u=>u.role==='cmd').map((u,i)=>m.add({...u,x:1+i,y:4}));
  D.relayStart(m,s,{id:4});
  return [m,us.filter(u=>u.fx?.pair&&m.paired(u)).map(u=>u.ch)];
}
for(const armor of [false,true]){
  const s=base(),b=armor?3:2,sl=armor?'a':'w',c=s.chars;
  if(armor)c[1].w='sword.A';
  const original=JSON.stringify(s), bag=wealth(s), all=team(s), p=plan(s,b), item=c[b][sl];
  A.equal(original,JSON.stringify(s));A.match(p.plain,/풀림/);A.match(p.offer.why,/유지/);
  A.equal(p.offer.sl,sl);A.equal(p.offer.mate,1);
  A.ok(D.relayWear(s,p.offer));D.sortieSet(s,[4,b===2?3:2]);
  A.equal(wealth(s),bag);A.equal(c[4][sl],item);A.equal(s.gh[item].h.length,2);
  A.notEqual(s.gh[item].h[0].p,s.gh[item].h[1].p);
  const read=D.Save.read(JSON.stringify(s));
  A.deepEqual(team(read),team(s));A.deepEqual(read.gear,s.gear);
  A.deepEqual(read.gh[item].h,s.gh[item].h);
  A.ok(!D.relayWear(s,p.offer));
  const [m,paired]=field(s);
  A.deepEqual(paired.sort(),[1,4]);A.equal(m.relayKit.gear,item);
  const event={t:'gearfx',k:'pair',id:'c4'};
  D.relayEvent(m,{...event,id:'c1'});A.ok(!m.relayLight);
  D.relayEvent(m,event);A.equal(m.relayLight.armor,armor);
  const light=m.relayLight;D.relayEvent(m,event);A.equal(m.relayLight,light);
  A.ok(!field(s)[0].relayKit);
  const back=D.relayPlan(s,b,4).offer;
  A.ok(D.relayWear(s,back));A.deepEqual(team(s),all);A.equal(wealth(s),bag);
}
for(const change of [
  s=>s.lock['lance.moon']=1,s=>s.lock['bow.A']=1,
  s=>s.gh={'lance.moon':{h:[],hl:{n:'다래',hc:2}}},s=>s.gh={'bow.A':{h:[],hl:{n:'해나',hc:4}}},
  s=>s.chars[2].w='sword.sun',s=>s.chars[4].w='staff.A',s=>s.chars[4].w=null,
  s=>s.chars[4].vac=true,s=>s.chars[2].down=true,s=>s.chars[3].down=true,
  s=>s.chars[1].w='sword.A',s=>D.sortieSet(s,[4,3]),s=>s.chars[4].L++,
  s=>s.mercs=s.mercs.map(m=>({...m})),s=>s.chars[4].a='heavy.A']){
  const s=base(),p=plan(s).offer;change(s);const old=JSON.stringify(s);
  A.equal(D.relayWear(s,p),false);A.equal(JSON.stringify(s),old);
}
{
  const s=base(),equip=D.equip;
  // 다른 동료의 레벨이 아직 동기화되기 전이라도 실패한 교환에는 아무것도 남지 않는다.
  s.chars[3].L++;s.chars[3].exp=555;
  const p=plan(s).offer;
  const before=JSON.stringify(s);
  D.equip=(d,c,id)=>c.id===2?false:equip(d,c,id);
  try{A.equal(D.relayWear(s,p),false);A.equal(JSON.stringify(s),before);}finally{D.equip=equip;}
  A.ok(!plan(s,3).offer.mate,'무기 짝이 우선');
  A.match(plan(s,3).offer.why,/게이지/);
  s.chars[1].w='sword.A';s.chars[2].w='lance.A+3';
  A.match(plan(s).offer.why,/첫 공격/);
  s.chars[4].w='lance.A+6';A.ok(!plan(s).offer);
}
let count=0;
for(const leader of ['inf','mag','mar','arc']){
  const s=D.newSave('다래',leader);D.houseOpenN(s,9);D.mercTidy(s);D.pSync(s);
  const others=D.sortieCands(s);
  for(const a of others)for(const b of others)if(a!==b){
    const t=others.find(x=>x!==a&&x!==b);
    D.sortieSet(s,[b.id,t.id]);
    const before=JSON.stringify(s);
    A.equal(D.relayPlan(s,a.id,b.id).offer,null);
    A.equal(before,JSON.stringify(s));count++;
  }
}
console.log('PASS',count,'plain swaps, weapon and armor pairs, history, rollback, stale taps, save round trips');
