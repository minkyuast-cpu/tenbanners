// node tools/h_mountains.js · 공개 기록을 쓰지 않고 11단 들판에서 한 바퀴를 돌아본다.
'use strict';
const A=require('node:assert/strict'),D=require('./load')(),X=D.tenPeaks;
const z=D.buildZone('starfall'),s=D.newSave('솔바람','inf'),entry=D.zoneEntry(z);
A.equal(z.name,'십만대산');
A.equal(z.spawns.length,72);
A.deepEqual([...D.ZONES.starfall.mobs].sort(),Object.keys(X.ranks).sort());
const sim=new D.Sim({map:z.rows,mode:'zone',seed:42,spawns:z.spawns.map(g=>D.packOf(g,1)),
  mk:(type,o)=>D.fieldSpec(type,o.L,{...o,zone:z.id,save:s})});
const me=sim.add({...D.partySpecs(s)[0],x:entry.x,y:entry.y});
me._invT=me.skipT=Infinity; sim.leader=me.id;
D.fieldEnter(sim,z,s);
const enemies=sim.units.filter(u=>u.maGuard),lords=enemies.filter(u=>u.maLord),b=sim.sky.u;
A.equal(enemies.length,292); A.equal(lords.length,10);
for (const k of ['name','sprite','maLord','grp']) A.equal(new Set(lords.map(u=>u[k])).size,10);
A.equal(new Set(lords.map(u=>u.skills[0])).size,10);
for(const u of lords){
  const l=X.lords[u.maLord-1]; A.equal(u.type,l.type); A.equal(u.name,l.name);
  A(D.SPR[u.sprite].rows.every(r=>r.length===16));
}
const cells=new Set(),todo=[entry];
for(const {x,y} of todo){
  const idx=y*z.w+x;
  if(!sim.pass('foot',x,y)||cells.has(idx)) continue;
  cells.add(idx); todo.push({x:x+1,y},{x:x-1,y},{x,y:y+1},{x,y:y-1});
}
for(const p of z.spawns.concat(z.pois)) A(cells.has(p.y*z.w+p.x),JSON.stringify(p));
const missed=[];
for(let y=0;y<z.h;y++)for(let x=0;x<z.w;x++)if(sim.pass('foot',x,y)&&!cells.has(y*z.w+x))missed.push([x,y]);
A.deepEqual(missed,[],'지난 저장에서 고립되는 칸');
const seen=new Set(),moved=new Set();
for(let n=0;n<6200;n++){
  const x=b.x,y=b.y,way=sim.sky.way;
  sim.tick(.05); sim.drain();
  A(!sim.sky.engaged && !b.dead && !me.dead && sim.fits(b,b.x,b.y));
  A(Math.abs(b.x-x)+Math.abs(b.y-y)<=1);
  if (n%10===0) for(const u of enemies) if(u.home.x!==u.x||u.home.y!==u.y)moved.add(u.id);
  if (way===sim.sky.way) continue;
  A.deepEqual([x,y],X.road[way],'길목을 건너뛰지 않는다');
  seen.add(way);
  if(seen.size===X.road.length) break;
}
A.equal(seen.size,X.road.length);
A(lords.every(u=>moved.has(u.id)));A(moved.size>enemies.length*.96);
console.log('PASS 발로 닿는 칸',cells.size,'순찰',moved.size,'천마',seen.size,'지점',sim.t.toFixed(1),'초');
const first=lords[0],guard=enemies.find(u=>u!==first&&u.grp===first.grp);
sim.hurt(first,first.mhp*3,me,{});
A(first.dead && sim.fld.lords[first.maLord]);A.equal(guard.st.slow.t,4);
A(!enemies.some(u=>u.grp!==first.grp&&u.st.slow)); A(!b.st.slow && !me.st.slow);
for(let i=0;i<82;i++)sim.tick(.05);
A(!guard.st.slow);
for(const u of lords.slice(1)) sim.hurt(u,u.mhp*3,me,{});
A.equal(Object.keys(sim.fld.lords).length,10);
const g=sim.groups.find(g=>g.id===first.grp);
for(const u of enemies.filter(u=>u.grp===g.id&&!u.dead))sim.hurt(u,u.mhp*3,me,{});
sim.spawnGroup(g);
const again=sim.units.filter(u=>u.maLord===first.maLord&&!u.dead);
A.equal(again.length,1); sim.hurt(again[0],again[0].mhp*3,me,{});
A.equal(Object.keys(sim.fld.lords).length,10);
A(!D.fieldSpec('shade',110,{zone:'beyond',grp:'g27',gi:0}).maGuard);
A(!D.fieldSpec('shade',110,{zone:'starfall',grp:'g27'}).maLord);
console.log('PASS 열 마존, 같은 무리 둔화와 만료, 재등장 중복 제외, 이웃 들판과 소환 제외');
