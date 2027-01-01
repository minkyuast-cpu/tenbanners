// 실제 전설 표·착용·계승·머리 없는 전투에서 일반 검과 별도 보존 및 여섯 박자 대조.
'use strict';
const A=require('assert').strict, D=require('./load')(),R=D.asura;
const normal=R.id,secret=R.trueId,base=R.sid,sid=R.trueSid;
const a=D.SKILLS[base],b=D.SKILLS[sid];
A.equal(secret,'sword.trueasura'); A.equal(sid,'asura_true');
A.equal(R.info(null,true).name,'真아수라파천검'); A.equal(b.name,'真아수라파천무');
A.equal(R.info(null).name,'아수라파천검'); A.equal(a.name,'아수라파천무');
A.equal(R.info(null,true).stats,R.info(null).stats);
for(const k of ['mp','tick','cd','tg','area','beats']) A.deepEqual(a[k],b[k]);      // 8.9.26: 제 둘레 원 11칸 (rng 대신 area)
A.deepEqual(a.eff.map(e=>e.t==='dmg'?{...e,afterDef:1.5}:e),b.eff);
const s=D.newSave('시연','inf'), c=s.chars[s.hero];
A(!R.has(s,true));A(!R.has(s));A(!Object.keys(D.UNIQ.sword).includes('trueasura'));
A(!D.legDex(s).some(x=>x.id===secret));
const all=D.newSave('시연','cav');
D.legDex(all).forEach(x=>all.gear[x.id]=1);
A.equal(D.legNext(all),null); A(!D.bladesLegPool(all).includes(secret));
A(R.grant(s,true));A(R.has(s,true));A(!R.has(s));A(!R.grant(s,true));
A.equal(s.gear[secret],1);A.equal(s.lock[secret],1);
A(!D.bladesLegPool(s).includes(secret));
A.equal(D.legDex(s).filter(x=>x.kind==='raid').length,1);
A(!R.grant(s));A(!R.has(s));
A.equal(D.legDex(s).filter(x=>x.kind==='raid').length,1);
s.gear['sword.oath']=2;
A(!D.recastPlan(s,[secret,'sword.oath','sword.oath'],[secret]));
function check(ch,yes,no) {
  const u=D.cmdSpec(ch,true);
  A.equal(u.ult,yes);A(!u.skills.includes(yes));A(!u.skills.includes(no));
}

A(D.equip(s,c,secret));check(c,sid,base);
s.gold=1e8;
for(let k=1;k<=11;k++) A(D.enhance(s,{ch:c.id,sl:'w'},()=>0).ok);
A(D.enhance(s,{ch:c.id,sl:'w'},()=>.999).kept);
D.egPeace(s);
const saved=D.Save.read(JSON.stringify(s)),hero=saved.chars[saved.hero];
A.equal(hero.w,secret+'+11');check(hero,sid,base);
A(!R.grant(saved,true));A(!R.grant(saved));
A(D.gear(hero.w).bound && D.gear(hero.w).nobrk);
D.unequip(saved,hero,'w');A(!D.cmdSpec(hero,true).skills.includes(sid));
delete saved.lootGot;A(!R.grant(saved,true));
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){
  const unit=D.newSave('시연',cls),ch=unit.chars[unit.hero];
  const other=D.newSave('일반',cls);
  A(R.grant(other));A(!R.grant(other,true));A(!R.has(other,true));A(!D.legDex(other).some(x=>x.id===secret));
  A(D.equip(other,other.chars[other.hero],normal));check(other.chars[other.hero],base,sid);
  A(R.grant(unit,true));A(D.equip(unit,ch,secret));check(ch,sid,base);
  A.deepEqual(D.gearAt(D.gear(secret+'+11'),55,cls),D.gearAt(D.gear(normal+'+11'),55,cls));
}
function strike(key,def) {
  const demo=D.skillSample('inf',null,key),m=demo.sim;
  for(const v of m.live('enemy')){v.hp=v.mhp=500000;v.def=def;}
  A(demo.cast());
  for(let i=0;i<125;i++)m.update(.03);
  const events=m.drain(),hits=events.filter(e=>e.t==='hit');
  // 8.9.26: 둘레 원 11칸의 적 모두를 여섯 번 친다. 적마다 같은 순서로 견준다.
  const foes=new Set(hits.map(e=>e.id)).size;
  A(foes>=2);A.equal(hits.length,6*foes);
  A(events.filter(e=>e.t==='gauge'&&e.v===-25).length===foes);
  return hits.map(h=>h.v);
}
for(const def of [0,20,160,1000]){
  const plain=strike(base,def),enhanced=strike(sid,def);
  console.log(def,plain,enhanced);
  A.deepEqual(enhanced,plain.map(x=>Math.round(x*1.5)));
}
console.log('PASS 한 자루만 지급, 칼무덤·제물 제외, 10병과, 강화·계승, 방어 적용 후 여섯 타 피해와 게이지');
