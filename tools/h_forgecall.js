// node tools/h_forgecall.js. 강화 뒤에만, 지금도 같은 사람이 맞을 때만 딱 한 점을 건넨다.
'use strict';
const assert = require('node:assert/strict');
const D = require('./load')(), id='lance.A+3', g=D.gear(id);
function prepare() {
  const s=D.newSave('우리','arc');
  D.houseOpenN(s,9); D.mercTidy(s); D.pSync(s); s.gear[id]=1;
  return s;
}
function hand(s,n) { return D.forgeHands(s,g).find(x=>x.c.id===n); }
{
  const s=prepare(), c=s.chars[3], a=hand(s,3), old=c.w;
  assert.ok(a && hand(s,1) && !hand(s,2));
  assert.equal(D.forgeHands(s,D.gear('lance.A+2')).length,0);
  assert.ok(!D.forgeGive(prepare(),a));
  c.w=null; assert.ok(!D.forgeGive(s,a)); c.w=old;
  s.lock=s.lock||{}; s.lock[old]=1; assert.ok(!D.forgeGive(s,a)); delete s.lock[old];
  const copy=s.party.slice(); s.party=[1,2]; assert.ok(!D.forgeGive(s,a)); s.party=copy;
  s.gh=s.gh||{}; s.gh[id]={hl:{hc:1}}; assert.ok(!D.forgeGive(s,a)); delete s.gh[id];
  s.gh[old]={hl:{hc:3}}; assert.ok(!D.forgeGive(s,a)); delete s.gh[old];
  s.gear[id]=0; assert.ok(!D.forgeGive(s,a));
  s.gear[id]=2; assert.ok(D.forgeGive(s,a)); assert.ok(!D.forgeGive(s,a));
  assert.equal(c.w,id); assert.equal(s.gear[id],1); assert.equal(s.gear[old],1);
  assert.equal(D.Save.read(JSON.stringify(s)).chars[3].w,id);
}
{
  const s=prepare(), c=s.chars[1];
  for (const cat of ['sword','lance','fist','bow','wand','staff','gi','heavy','light','robe']) {
    const gear=D.gear(cat+'.A+3'), k=D.temper(gear,false).key;
    c.w=c.a=null; c[gear.slot]=gear.id;
    const u={ch:1,id:'c1',fx:{[k]:1}}, sim={cmds:()=>[u]};
    D.forgeStart(sim,s,{id:1,pit:1}); assert.ok(!sim.forgeBook);
    D.forgeStart(sim,s,{id:1});
    for (const e of [{t:'hit',id:u.id,k},{t:'gearfx',id:'other',k},{t:'gearfx',id:u.id,k:'cover'}]) D.forgeEvent(sim,e);
    assert.ok(!sim.forgeBest);
    for (let j=0;j<3;j++) D.forgeEvent(sim,{t:'gearfx',id:u.id,k});
    assert.equal(sim.forgeBest.n,3); assert.equal(sim.forgeBest.g.id,gear.id);
  }
}
{
  const s=prepare();
  s.chars[1].w=s.chars[3].w=id;
  const v={id:'v',x:5,y:3,side:'enemy',fw:2,fh:2}, u={id:'c1',ch:1,x:7,y:4,fx:{firstHit:0.08}};
  const w={...u,ch:3,id:'c3'}, sim={byId:{c1:u,c3:w},cmds:()=>[u,w],reach:()=>1};
  D.forgeStart(sim,s,{id:1});
  assert.ok(D.forgeTip(sim,u.id,v)); u._fh={v:1};
  D.forgeEvent(sim,{t:'gearfx',id:u.id,k:'firstHit',tid:'v'});
  D.forgeEvent(sim,{t:'gearfx',id:w.id,k:'firstHit',tid:'x'});
  assert.ok(!sim.forgeBest.after);
  D.forgeEvent(sim,{t:'gearfx',id:w.id,k:'firstHit',tid:'v'});
  assert.equal(sim.forgeBest.before,D.charName(s.chars[1]));
  assert.equal(sim.forgeBook.c1.firstHit.after,D.charName(s.chars[3]));
  assert.ok(!D.forgeTip(sim,u.id,v) && D.forgeTip(sim,w.id,v));
  u._fh=null; assert.ok(D.forgeTip(sim,u.id,v));
  u.x++; assert.ok(!D.forgeTip(sim,u.id,v)); u.x--;
  v.treasure=true; assert.ok(!D.forgeTip(sim,u.id,v));
  v.aggro=true; assert.ok(D.forgeTip(sim,u.id,v));
  v.dead=true; assert.ok(!D.forgeTip(sim,u.id,v));
}
const rnd=Math.random;
function seed(n) { return ()=>((n=(n*1664525+1013904223)>>>0)/4294967296); }
Math.random=seed(19);
const base=JSON.stringify(prepare());
function fight(n,watch) {
  Math.random=seed(3456);
  const s=JSON.parse(base), sc=D.scn(1);
  if (watch) assert.ok(D.forgeGive(s,hand(s,n)));
  else assert.ok(D.equip(s,s.chars[n],id));
  const specs=D.partySpecs(s), b=D.buildScenario(sc,specs.length,'arc');
  const sim=new D.Sim({map:b.map,units:b.units,mk:b.mk,objective:b.objective,waves:b.waves,seed:101,inv:s.items,mode:'scn'});
  sim.heroId='c1'; sim.leader='c'+n; sim.hunt=true;
  const spots=D.formation(specs,b.start);
  specs.forEach((u,i)=>{u.x=spots[i][0];u.y=spots[i][1];u.auto=true;sim.add(u);});
  if (watch) D.forgeStart(sim,s,sc);
  const trace=[],targets=[];
  for (let i=0;i<4500 && !sim.result;i++) {
    sim.update(0.1);
    const ev=sim.drain();
    if (watch) ev.forEach(e=>D.forgeEvent(sim,e));
    ev.forEach(e=>{if (e.t==='gearfx' && e.k==='firstHit') targets.push(e.tid);});
    trace.push(JSON.stringify(ev));
  }
  assert.equal(sim.result,'win');
  if (watch) {
    assert.ok(sim.forgeBest.fresh); assert.equal(sim.forgeBest.n,targets.length);
    console.log(sim.forgeBest.cls,targets.join(','),trace.length);
  }
  return trace;
}
try { for (const n of [1,3]) assert.deepEqual(fight(n,true),fight(n,false)); }
finally { Math.random=rnd; }
console.log('PASS 장비 10종, 보관과 잠금, 유품, 교체, 표식, 1화 두 갈래 전투 일치');
