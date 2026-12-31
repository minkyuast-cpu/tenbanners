// 큰 적과 은신한 적이 섞인 100개 배치에서 모든 합법적인 사격을 실제 전투 판정과 대조한다.
// 같은 배치에서는 같은 조준이 나오고 전투 상태와 난수는 바뀌지 않아야 한다.
'use strict';
const DS=require('./load.js')(), assert=require('node:assert/strict');
let seed=24816;
function rand(n) {
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  return seed%n;
}
function field() {
  const sim=Object.assign(Object.create(DS.Sim.prototype),{units:[],occ:[],w:19,h:17});
  sim.rand=()=>assert.fail('조준이 전투 난수를 소비했다');
  const u={id:'me',x:rand(sim.w),y:rand(sim.h),side:'ally',auto:false};
  sim.units.push(u);sim.place(u);
  for(let i=0;i<14;i++){
    const size=i<2?2:1;
    const v={id:'e'+i,role:i===0?'boss':'mon',side:'enemy',aggro:true,veil:i===3,
      st:i%4?{}:{mark:{t:8,p:20}},fw:size,fh:size};
    let ok=false;
    while(!ok){
      v.x=rand(sim.w-size+1);v.y=rand(sim.h-size+1);ok=true;
      for(let x=v.x;x<v.x+size;x++)for(let y=v.y;y<v.y+size;y++)if(sim.at(x,y))ok=false;
    }
    sim.units.push(v);sim.place(v);
  }
  if(rand(2))u.order={t:'attack',tid:sim.units[1+rand(14)].id};
  return sim;
}
function hits(sim,u,S,x,y) {
  return sim.victims(u,S,sim.areaTiles(u,S,x,y)).map(v=>v.id);
}
function choices(sim,u,S) {
  if(S.tg==='enemy')return sim.live('enemy').filter(v=>!v.veil && DS.fpDist(v,u)>=S.rng[0] &&
    DS.fpDist(v,u)<=S.rng[1]).map(v=>[v.id]);
  const tiles=S.tg==='dir'?[[u.x+1,u.y],[u.x-1,u.y],[u.x,u.y+1],[u.x,u.y-1]]:
    sim.diamond(u.x,u.y,S.rng[1]).filter(([x,y])=>DS.fpTile(x,y,u)>=S.rng[0]);
  return tiles.map(([x,y])=>hits(sim,u,S,x,y));
}
const skills=Object.entries(DS.SKILLS).filter(([,s])=>DS.bowTip(s));
assert(skills.length>=40,'사격 기술 '+skills.length);      // 6.1 이후 추가된 사격까지 같은 100개 배치에서 모두 대조한다. sk2 로 필살기가 바뀌며 수가 움직인다 (처음 54)
let trials=0,aimed=0;
for(let i=0;i<100;i++){
  const sim=field(),u=sim.units[0],picked=u.order?.tid,state=JSON.stringify(sim.units);
  for(const [id,s] of skills){
    const p=DS.bowPlan(sim,u,s),t=p.target;
    const possible=choices(sim,u,s),asked=possible.filter(ids=>ids.includes(picked));
    if(asked.length){assert(p.ids.includes(picked),id);aimed++;}
    const n=Math.max(0,...(asked.length?asked:possible).map(ids=>ids.length));
    assert.equal(p.ids.length,n,id);
    if(n>0){
      assert.deepEqual(p.ids,t.tid?[t.tid]:hits(sim,u,s,t.x,t.y),id);
      if(s.tg==='tile')assert(DS.fpTile(t.x,t.y,u)>=s.rng[0]&&DS.fpTile(t.x,t.y,u)<=s.rng[1]);
    }
    assert.deepEqual(p,DS.bowPlan(sim,u,s));
    trials++;
  }
  assert.equal(JSON.stringify(sim.units),state);
}
// 쉬는 무리를 따라가지 않는다. 직접 지정했을 때만 싸움에 끼지 않은 표적을 우선한다.
const sim=field(),u=sim.units[0],s=DS.SKILLS.u_oneshot;
sim.units=[u,{id:'sleep',x:3,y:3,side:'enemy',role:'boss'},{id:'awake',x:4,y:3,side:'enemy',aggro:true}];
u.x=1;u.y=3;u.order=null;
assert.equal(DS.bowPlan(sim,u,s).target.tid,'awake');
u.order={t:'attack',tid:'sleep'};
assert.equal(DS.bowPlan(sim,u,s).target.tid,'sleep');
sim.units[1].veil=true;
assert.equal(DS.bowPlan(sim,u,s).target.tid,'awake');
sim.units[2].x=16;
assert.equal(DS.bowPlan(sim,u,s).label,'접근');
u.auto=true;
assert(!DS.bowPlan(sim,u,s).target);
console.log('PASS',skills.length,'skills,',trials,'comparisons,',aimed,'directly aimed at a legal target');
