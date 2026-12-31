// 필살기와 계승기에서 실제로 들어간 타수, 피해 합계, 명령과 위치에 따른 차이.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
// 필살기 대개편(sk2)으로 새로 설계한 위인은 박자를 제 손으로 적는다. 여기서는 옛 박자 틀만 보므로 고치기 전의 기술로 되돌려 잰다
if(D.sk2)for(const k in D.sk2.WAS){const S=D.SKILLS[D.wiUlt(k.replace(/_x$/,''),/_x$/.test(k))];for(const i in S)delete S[i];Object.assign(S,JSON.parse(JSON.stringify(D.sk2.WAS[k])));}
function fight(id,aw=true,opts={}) {
  const w=D.WI[id], base=D.wiUlt(id,aw), key=opts.inherit?D.ascUltSk(base):base;
  const s=D.SKILLS[key], t=s.tempo, sample=D.skillSample(w.cls,w,key,true);
  const sim=sample.sim, u=sim.byId[sim.heroId], foes=sim.units.filter(v=>v.side==='enemy'), events=[];
  A.ok(t && t.name,key);
  if(t.pieces) {
    A.ok(t.pieces.every(n=>n>=1),key);
    A.ok(s.beats.every((time,i)=>time>=0 && time<=2.6 && (!i||time>s.beats[i-1])), key);
  }
  if(!opts.std) {
    for(const v of sim.units){v.mhp=999999;v.hp=500000;}
    // 한 박자와 나눈 박자만 견준다. 장비와 2단 추가타는 따로 시험한다.
    u.atk=u.mag=1100;u.fx={};delete u.wiSt;
  }
  if(t.buff)sim.addStatus(u,"slow",3,0,null);
  if(opts.setup)opts.setup(sim,u,foes);
  sim.drain();
  if(opts.whole)delete s.tempo;
  try {A.ok(sample.cast(),key);} finally {s.tempo=t;}
  function collect() { for(const e of sim.drain()) events.push({...e,at:sim.t}); }
  collect();
  for(let i=1;i<=400 && sim.sq.length;i++){
    sim.t+=.01;
    if(opts.step)opts.step(i,sim,u,foes);
    sim.seqTick(.01);collect();
  }
  A.equal(sim.sq.length,0,key);
  const hits=events.filter(e=>e.t==='hit' && e.by===u.id);
  const heals=events.filter(e=>e.t==='heal' && e.id===u.id);
  const sum=hits.reduce((n,e)=>n+e.v,0);
  return {u,foes,key,t,sum,hits,events,heals};
}
const kinds=new Set();
let n=0;
for(const w of Object.values(D.WI)) for(const aw of [false,true]) {
  const a=fight(w.id,aw), b=fight(w.id,aw,{whole:true}), x=fight(w.id,aw,{inherit:true});
  kinds.add(a.t.kind);
  if(aw)A.notEqual(a.t.kind,'k',a.key);
  A.equal(a.sum,b.sum,a.key+' 정지한 적에게 같은 총량');
  A.equal(a.u.uc,b.u.uc,a.key+' 필살 충전');
  A.equal(a.hits.length,x.hits.length,a.key+' 계승 타수');
  A.deepEqual(a.t,x.t,a.key);
  A.equal(a.events.filter(e=>e.t==='skill').length,1,a.key);
  A.equal(a.events.filter(e=>e.t==='beat').length,b.events.filter(e=>e.t==='beat').length,a.key);
  if(a.t.heal) A.equal(new Set(a.heals.map(e=>e.at)).size,a.t.count,a.key+' 치유');
  if(a.t.buff) A.ok(a.events.some(e=>e.at===0 && ['buff','cleanse','gauge','wiMark','taunt','aura'].includes(e.t)),a.key);
  n++;
}
A.equal(n,780);A.ok(kinds.size>=16);
for(const [id,aw,count] of [['luffy',false,20],['luffy',true,100],['saita',true,1],['junghyuk',true,13]]) {
  const a=fight(id,aw,{std:true});
  A.equal(a.hits.length,count,a.key);
  if(count>=5) {
    A.equal(a.hits.at(-1).sum,a.sum,a.key);
    A.equal(a.hits.at(-1).strikes,count,a.key);
    A.ok(new Set(a.hits.map(e=>e.at)).size>=Math.min(count,75),a.key);
  }
  if(id==='saita') A.ok(Math.abs(a.hits[0].at-1.15)<.001);
  if(id==='junghyuk') A.ok(a.hits.at(-1).v>a.sum/2);
}
const move=(i,s,u)=>{if(i===115)s.setOrder(u.id,{t:'move',x:u.x-1,y:u.y});};
const full=fight('toni'), cut=fight('toni',true,{step:move});
A.equal(full.hits.length,50); A.equal(cut.hits.length,15);
A.ok(cut.sum<full.sum && cut.events.some(e=>e.t==='seqEnd'&&e.cancel));
A.equal(fight('toni',true,{inherit:true,step:move}).hits.length,15);
A.equal(fight('toni',true,{step:(i,s,u)=>{if(i===115)s.moveTo(u,1,1);}}).hits.length,15);
A.equal(fight('heojun',true,{step:move}).heals.length,1);      // sk2: 허준은 한 번 고치고 나머지는 약탕관(소환수)의 김이 맡는다 (src/sk2_5a.js)
const dodge=(i,s,u,foes)=>{if(i===96)s.moveTo(foes[0],1,1);};
function targetHits(a){return a.hits.filter(e=>e.id===a.foes[0].id).length;}
A.ok(targetHits(fight('toni',true,{step:dodge}))<10,'범위를 벗어나면 피한다');
A.equal(targetHits(fight('curie',true,{step:dodge})),9,'첫 적을 따라가는 폭발');
const weak=(s,u,foes)=>{foes[0].hp=1;};
const chase=fight('greenarrow',true,{setup:weak});
A.equal(targetHits(chase),1);
A.equal(chase.hits.filter(e=>e.strikes).length,20);
A.ok(chase.hits[1].id!==chase.foes[0].id);
A.equal(fight('luffy',true,{setup:weak}).hits.length,1);
// 한 타의 1/4을 반올림해 백 번 더하지 않는다. 보호막과 합동기, 반사는 공격 전체로 견준다.
for(const setup of [
  (sim,u)=>{sim._jh={by:u.id,t:3};},
  (sim,u,foes)=>{foes[0].fx={reflect:.25};},
  (sim,u,foes)=>{foes[0].buffs.shd={p:2100,t:8};},
  (sim,u,foes)=>{foes[0].buffs.shd={p:20000,t:8};}
]) {
  const many=fight('luffy',true,{setup}),whole=fight('luffy',true,{setup,whole:true});
  A.deepEqual([many.sum,many.u.hp],[whole.sum,whole.u.hp]);
  A.ok(Math.abs(many.u.uc-whole.u.uc)<1e-10);
}
for(const id of ['achilles','polnareff']) {
  const duel=fight(id);
  A.equal(duel.hits.length,6);
  A.equal(new Set(duel.hits.map(e=>e.at)).size,6);
}
const pulse=fight('dende',false),urgent=fight('dende',false,{setup:(s,u)=>u.hp=300000});
A.ok(urgent.heals[0].v>pulse.heals[0].v);
A.equal(urgent.heals.reduce((n,e)=>n+e.v,0),pulse.heals.reduce((n,e)=>n+e.v,0));
console.log('PASS',n,'기본·각성 및 계승기, 충전, 처치, 추격, 이탈, 치유, 채널링');
