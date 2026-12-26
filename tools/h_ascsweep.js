// 전장 전체를 치던 19개 조합의 공통 경계와 퇴장, 결투의 자동 시전.
'use strict';
const assert = require('node:assert/strict'), D = require('./load')();
const rows = Object.values(D.ASC).filter(a => a.role[2] === 'mon');
assert.equal(rows.length,19);
assert.ok(!Object.values(D.SKILLS).some(s => s.ult && s.area === 'all' && s.eff.some(e => e.t === 'dmg')));
function battle(a,mode) {
  const sim = new D.Sim({mode, seed:11, map:Array(23).fill('.'.repeat(23))});
  function add(id,x,y,side='enemy'){
    return sim.add({id,side,role:side==='ally'?'cmd':'mob',x,y,cls:'inf',L:101,tier:11,hp:100000,mp:500,
      atk:200,mag:200,def:35,res:35,spd:8,mv:4,mt:'foot',rng:[1,1],crit:0});
  }
  const c=add('caster',11,11,'ally'); c.ult=a.ul; c.uc=c.gauge=100; c.busy=0; c.tk=a.key;
  return {sim,c,add};
}
for(const a of rows){
  const U=D.SKILLS[a.ul];
  assert.equal(D.thirdShape(U),'내 둘레 4칸');
  assert.ok(U.desc.includes('4칸') && !U.desc.includes('모든 적'));
  for(const mode of ['scn','zone']){
    const {sim,c,add}=battle(a,mode);
    const edge=add('edge',15,11), diagonal=add('diagonal',13,13), out=add('out',14,13), far=add('far',1,4), ally=add('ally',10,11,'ally');
    const ids=D.ascSweep(sim,c,U).ids;
    assert.deepEqual(ids.sort(),['diagonal','edge']);
    sim.drain(); assert.ok(sim.cast(c,a.ul,null));
    for(let i=0;i<40;i++){sim.t+=.05;sim.seqTick(.05);}
    const events=sim.drain(), beats=events.filter(e=>e.t==='beat' && e.sk===a.ul);
    assert.equal(beats.length,5);
    assert.ok(beats[0].ids.includes('edge') && beats[0].ids.includes('diagonal'));
    for(const b of beats)assert.ok(!b.ids.some(x=>['far','out','ally'].includes(x)));
    assert.ok(edge.hp<edge.mhp && diagonal.hp<diagonal.mhp);
    for(const v of [far,ally])assert.equal(v.hp,v.mhp);
    // 벼락 경매의 별도 연쇄는 주위에 옮겨 붙는다. 먼 적에게 본타가 새는 것과 구별한다.
    if(a.ul==='uz_cavmonsha'){
      assert.deepEqual(events.filter(e=>e.t==='chain').map(e=>e.b),['out']);
      assert.ok(out.hp<out.mhp && out.hp>edge.hp);
    }else assert.equal(out.hp,out.mhp);
    if(a.ul==='uz_infmagmon'){
      assert.equal(edge.hate,c.id);assert.equal(edge.buffs.def.p,-25);
      assert.ok(!out.hate && !out.buffs.def);
    }
  }
  const {sim,c,add}=battle(a,'scn'), target=add('other',16,11);
  assert.equal(D.arenaUltTry(sim,c,target),false);
  assert.equal(sim.cast(c,a.ul,null),false);
  assert.equal(c.gauge,100);assert.equal(c.uc,100);
  sim.moveTo(target,15,11);
  assert.ok(D.arenaUltTry(sim,c,target));
}
{
  const {sim,c,add}=battle(D.ASC['inf+mag+mon'],'scn'), v=add('walk',15,11);
  sim.drain(); assert.ok(sim.cast(c,c.ult,null));
  sim.t+=.1;sim.seqTick(.1);sim.moveTo(v,16,11);
  for(let i=0;i<35;i++){sim.t+=.05;sim.seqTick(.05);}
  assert.deepEqual(sim.drain().filter(e=>e.t==='beat').map(e=>e.ids.length),[1,0,0,0,0]);
  assert.ok(!v.hate && !v.buffs.def);
}
console.log('PASS 공격 필살기 19개 · 시나리오와 들판 · 4칸 경계 · 자동 시전과 도중 이탈');
