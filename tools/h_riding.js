// 기병 전법의 기본과 각성, 모양이 안 맞는 때, 결투, 자동 겨눔과 실제 칸 차지를 검사한다.
// 추가로 node tools/h_riding.js <BOTSNAP/cav_1_12.json> 은 같은 부대의 전법 전후를 견준다.
'use strict';
const assert=require('node:assert/strict'), D=require('./load.js')();
const list=D.WI_LIST.filter(w=>D.SKILLS['w_'+w.id].ride);
const kinds=new Set();
let tried=0;
function occupied(sim) {
  for (const u of sim.units) if(!u.dead) assert.equal(sim.occ[u.y*sim.w+u.x]?.id,u.id);
  for (let i=0;i<sim.occ.length;i++) {
    const v=sim.occ[i];
    if (v && !D.fpBig(v)) assert.equal(i,v.y*sim.w+v.x);
  }
}
function probe(w,aw,mode) {
  const sid=D.wiUlt(w.id,aw), S=D.SKILLS[sid], kind=S.ride;
  const demo=D.skillSample('cav',w,sid,mode!=='line'), sim=demo.sim;
  const [u,a]=sim.units, x=u.x, y=u.y, ax=a.x, ay=a.y;
  const start=sim.units.map(v=>v.hp);
  sim.drain();
  if (mode==='arena') u.arena=1;
  if (mode==='danger') sim.dz.ally[y*sim.w+x]=1;
  if (mode==='hold') a.order={t:'hold'};
  if (mode==='healthy') a.hp=a.mhp;
  if (mode==='blocked') {
    const pass=sim.pass; sim.pass=function(mt,tx,ty){return tx===x+1 && ty===y?false:pass.apply(this,arguments);};
  }
  const plan={}, tiles=sim.areaTiles(u,S,x+1,y,plan), order=D.rideTarget(sim,u,S);
  const active=mode==='form' || mode==='auto';
  assert.equal(plan.kind,active?kind:undefined,mode+' '+sid);
  if (active) assert.equal(order.kind,kind);
  assert.equal(new Set(tiles.map(t=>String(t))).size,tiles.length);
  assert(tiles.length<=S.len && tiles.every(t=>sim.inb(t[0],t[1])));
  assert.equal(sim.drain().length,0);
  assert(mode==='auto'?sim.aiUlt(u,sim.foes(u)):sim.cast(u,sid,{x:x+1,y}));
  const ev=sim.drain();
  if (S.beats && S.beats[0]>0) {
    assert.equal(ev.some(e=>e.t==='ride'),false);
    assert.deepEqual([u.x,u.y],[x,y]);
    sim.seqTick(S.beats[S.beats.length-1]);
    ev.push(...sim.drain());
    assert.equal(ev.filter(e=>e.t==='beat').length,S.beats.length);
    assert.equal(ev.filter(e=>e.t==='ride').length,active?1:0);
  }
  const hit=ev.filter(e=>e.t==='skill');
  assert.equal(hit.length,1); assert.deepEqual(hit[0].tiles,tiles);
  assert.equal(ev.find(e=>e.t==='ride')?.kind,plan.kind);
  assert.equal(u.ultN,1); assert(u.uc<100); occupied(sim);
  if (!active) {
    assert(tiles.every(t=>t[1]===y)); assert.deepEqual([a.x,a.y],[ax,ay]);
  } else {
    assert(sim.units.slice(3,start.length).every((v,i)=>v.hp<start[i+3]),sid+' foes');      // 기술이 부른 소환수(sk2)는 뒤에 붙으니 처음 있던 적만 본다
    if (kind==='save') assert.deepEqual([a.x,a.y,u.x,u.y],[x,y,ax,ay]);
    if (kind==='bait') assert(u.x<x && sim.units.slice(3).some(v=>(v.hate===u.id || (sim.byId[v.hate]||{}).owner===u.id) && v.hateT>sim.t), sid+' bait');      // 눈길은 나나 내 가짜(sk2 의 소환수)가 끈다
    if (kind==='net') assert.deepEqual([u.x,u.y],[x,y]);
    if (kind==='split') assert(sim.units.slice(3).some(v=>Math.abs(v.y-y)>=2) && u.y===y);
    if (kind==='turn') assert(u.y!==y && tiles.some(t=>t[1]!==y));
  }
  tried++;
}
for (const w of list) for(const aw of [false,true]) {
  const kind=D.SKILLS[D.wiUlt(w.id,aw)].ride;
  kinds.add(kind);
  for (const mode of ['form','auto','line','arena','blocked']) probe(w,aw,mode);
  if (kind==='save') for(const mode of ['danger','hold','healthy']) probe(w,aw,mode);
}
assert.equal(kinds.size,5);
assert(list.length>=13);
console.log('PASS',list.length,'명',tried,'회');
if (process.argv[2]) {
  const raw=require('fs').readFileSync(process.argv[2],'utf8'), sc=D.scn(12);
  const random=Math.random;
  function battle(sid,seed,enabled) {
    const s=JSON.parse(raw), sk=D.SKILLS[sid], tag=sk.ride;
    if(!enabled) delete sk.ride;
    let state=seed;
    Math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
    try {
      const specs=D.partySpecs(s), field=D.buildScenario(sc,specs.length,'cav');
      const spots=D.formation(specs,field.start);
      const sim=new D.Sim({map:field.map,units:field.units,mk:field.mk,objective:field.objective,waves:field.waves,seed,inv:s.items,mode:'scn'});
      sim.heroId='c'+s.hero; sim.leader=sim.heroId; sim.hunt=true;
      specs.forEach((v,i)=>{
        v.x=spots[i][0]; v.y=spots[i][1]; v.auto=true;
        if(v.id===sim.heroId){v.ult=sid;v.ultP=1;v.uc=100;}
        sim.add(v);
      });
      let used=0,changed=0;
      for(let i=0;i<2400&&!sim.result;i++){
        sim.update(.1);
        for(const e of sim.drain()) if(e.id===sim.heroId){
          if(e.t==='ult') used++;
          if(e.t==='ride') changed++;
        }
      }
      assert(sim.result);
      return [+('win'===sim.result),sim.units.filter(u=>u.side==='ally'&&u.dead).length,used,changed,Math.round(sim.t*10)];
    } finally { Math.random=random;sk.ride=tag; }
  }
  const base=[0,0,0,0,0], next=base.slice(); let count=0;
  for(const w of list) for(const aw of [false,true]) for(const seed of [1,2,3,4]) {
    const sid=D.wiUlt(w.id,aw), a=battle(sid,seed,false), b=battle(sid,seed,true);
    if(!b[3]) assert.deepEqual(a,b);
    a.forEach((v,i)=>{base[i]+=v;next[i]+=b[i];}); count++;
  }
  console.log('전투, 승리, 아군 쓰러짐, 필살기, 전법, 시간 합(0.1초)',count,base,next);
}
