// 모든 셋째 후보, 영웅과 다른 대표, 낡은 저장에서 각 필살기와 주인이 그대로 이어지는지 검사한다.
'use strict';
const assert=require('node:assert/strict'), D=require('./load')();
const base=D.newSave('별','arc');
D.houseOpenN(base,9); D.mercTidy(base);
D.persons(base).forEach(p=>{p.who.L=100;p.who.fz=1;}); D.pSync(base);
const byClass=Object.fromEntries(D.ascCands(base).map(c=>[c.cls,c.key]));
const raw=JSON.stringify(base);
let n=0,dirs=0;
for(const key of D.ASC_ORD){
  const A=D.ASC[key], S=D.SKILLS[A.sk], s=JSON.parse(raw);
  for(const last of A.cs){
    const pair=A.cs.filter(c=>c!==last);
    assert.equal(D.thirdPath(pair,last),A);
    assert.equal(D.thirdPath(pair,pair[0]),null);
    assert.equal(pair.length,2);
  }
  const shape=D.thirdShape(S);
  assert.ok(shape && !/undefined|NaN/.test(shape),key+' '+shape);
  const keys=A.cs.map(c=>byClass[c]), rep=keys.includes('h')?'h':keys[1];
  const w=D.ascend(s,keys,{rep});
  assert.equal(w.tk,key);
  const i=D.lastAsc.rep, h=s.chars[i], u={tk:key,id:'c'+i,side:'ally',role:'cmd'};
  if (S.tg==='dir'){
    assert.ok(D.thirdDir(u,S)); assert.ok(!D.thirdDir({...u,arena:true},S)); dirs++;
  }
  const skills=D.ascSkills(h), names=w.as3.slice(), ids=w.asU.slice();
  // 7.4.0부터 앞의 네 칸 뒤에 대표가 10단 때 갖고 있던 기술도 이어진다.
  const core=[A.sk,...ids.map(D.ascUltSk)];
  assert.equal(core.length,4);
  assert.deepEqual(skills.slice(0,4),core);
  const inherited=D.charSkills(base.chars[i]).filter(id=>!core.includes(id));
  assert.deepEqual(skills.slice(4),inherited,key+' 대표의 10단 기술');
  assert.equal(new Set(skills).size,skills.length);
  function check(save){
    const c=save.chars[i], shot=D.ascSkills(c);
    assert.deepEqual(c.asU,ids);
    assert.deepEqual(shot,skills);
    assert.equal(D.thirdFriend(save,u,shot[1]),null);
    for(const j of [1,2]){
      const f=D.thirdFriend(save,u,shot[j+1]);
      assert.equal(f?.name,names[j],key+' '+j);
      assert.equal(f.cls,A.cs.filter(c=>byClass[c]!==rep)[j-1]);
    }
  }
  check(s); check(D.Save.read(JSON.stringify(s)));
  w.asU=h.asU=ids.map(id=>D.skAlias(id));
  const repaired=D.Save.read(JSON.stringify(s));
  check(repaired);
  repaired.chars[i].asU=[ids[0],ids[1],ids[1]];
  assert.equal(D.thirdFriend(repaired,u,skills[2]),null);
  repaired.chars[i].asU=ids; delete repaired.lin;
  assert.equal(D.thirdFriend(repaired,u,skills[2]),null);
  n++;
}
assert.equal(n,120);
for(const id of Object.keys(D.ULT_UP)){
  const up=D.ultUp(id,100);
  assert.deepEqual(D.ascUFix([id]),[up]);
  assert.deepEqual(D.ascUFix([up]),[up]);
}
assert.equal(D.ascUFix(['__proto__','none',null]),null);
console.log('PASS',n,'짝',dirs,'방향 기술',Object.keys(D.ULT_UP).length,'필살기');
