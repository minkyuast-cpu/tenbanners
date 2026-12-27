// 같은 공격력으로 한 대상에 직접 맞는 피해를 합쳐 비교한다. 빗나간 기술, 보호와 회복, 상태 피해는 빼고 센다.
'use strict';
const D=require('./load')(), assert=require('assert').strict;
const ids=Object.keys(D.SKILLS).filter(k=>D.SKILLS[k].ult && ![D.asura.sid,D.asura.trueSid].includes(k));
const rows=Array(15).fill('.'.repeat(19));
function damage(id,power,armor) {
  const k=D.SKILLS[id], gap=Math.max(1,k.rng && k.rng[0]||1);
  const ch={cls:'inf',id:1,L:100}; D.stdGear(ch,10);
  const a=Object.assign(D.cmdSpec(ch,true),{id:'c1',x:6,y:7,atk:power,mag:power,crit:0,ult:id,ultP:1,ultR:1,mp:999,mmp:999});
  const b=Object.assign(D.enemySpec('goblin',100,{x:6+gap,y:7}),{hp:1e7,mhp:1e7,def:armor,res:armor});
  const sim=new D.Sim({map:rows,units:[a,b],mode:'scn',seed:121,inv:{}});
  const [u,v]=sim.units;
  sim.combat=sim.hunt=true;sim.leader=sim.heroId=u.id;u.gauge=u.uc=100;v.busy=1e6;
  const target=k.tg==='enemy'?v:k.tg==='ally'?u:k.tg==='tile'||k.tg==='dir'?{x:v.x,y:v.y}:null;
  if(!sim.cast(u,id,target,true))return 0;
  for(let i=0;i<160;i++){ u.busy=v.busy=1e6;sim.tick(.05); }
  return sim.drain().filter(e=>e.t==='hit'&&e.by===u.id&&e.id===v.id&&!['burn','poison'].includes(e.type)).reduce((n,e)=>n+e.v,0);
}
for(const [p,d] of [[1600,80],[300,60]]){
  const samples=ids.map(id=>damage(id,p,d)).filter(Boolean).sort((a,b)=>a-b), n=samples.length;
  const median=(samples[(n-1)>>1]+samples[n>>1])/2;
  const normal=damage(D.asura.sid,p,d),rare=damage(D.asura.trueSid,p,d);
  assert(n>=840 && Math.abs(normal/median-1)<.04 && Math.abs(rare/median-1.5)<.04);
  console.log({p,d,total:ids.length,n,median,normal,rare,ratio:rare/median});
}
