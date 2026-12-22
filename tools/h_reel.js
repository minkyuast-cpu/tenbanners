// 필름을 붙인 쪽과 떼어 둔 쪽에 같은 부대를 놓고 매 걸음의 사건과 끝 상태를 비교한다.
// 화면 없는 도구에서는 필름이 기본으로 꺼지므로, 여기서만 빈 화면을 붙여 실제 파일을 읽는다.
'use strict';
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const D = require('./load.js')(), R = Object.assign({}, D, { G:{}, ui:{esc:String}, DEBUG:true });
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/reel.js'), 'utf8'), { DS:R });
const random = Math.random;
function seed(n) { let a=n; return () => ((a=(1664525*a+1013904223)>>>0)/4294967296); }
function fight(sc, sv, on) {
  const s=JSON.parse(sv);
  Math.random=seed(728+sc.id);
  const specs=D.partySpecs(s), b=D.buildScenario(sc,specs.length,s.chars[s.hero].cls);
  const sim=new D.Sim({map:b.map,units:b.units,mk:b.mk,objective:b.objective,waves:b.waves,seed:9713+sc.id,inv:s.items,mode:'scn'});
  sim.heroId='c'+s.hero; sim.leader=sim.heroId; sim.hunt=true;
  const spots=D.formation(specs,b.start);
  specs.forEach((u,i)=>{u.x=spots[i][0];u.y=spots[i][1];u.auto=true;sim.add(u);});
  if(on) { R.G.save=s; R.reelStart(sim,sc); }
  const trace=[];
  for(let i=0;i<4500 && !sim.result;i++) {
    sim.update(0.1);
    const ev=sim.drain();
    if(on) R.reelFrame(sim,ev);
    if(ev.length) trace.push([i,JSON.stringify(ev)]);
  }
  assert.ok(sim.result,'끝나지 않은 판 '+sc.id);
  if(on) {
    R.reelFinish({querySelector:()=>null},sim,sim.result==='lose');
    assert.match(R.reelLink(s),/data-reel/,'필름 없음 '+sc.id);
  }
  return {trace,result:sim.result,time:sim.t,units:sim.units.map(u=>[u.id,u.x,u.y,u.hp,u.mp,u.dead]),inv:sim.inv,rng:sim.rand()};
}
let n=0,events=0;
try {
  for(const sc of D.SCENARIOS) {
    Math.random=seed(716+sc.id);
    const s=D.newSave('김하늘','arc');
    D.houseOpenN(s,3); D.mercTidy(s); D.pSync(s);
    D.persons(s).forEach(p=>{p.who.L=Math.min(100,sc.L+4);if(p.who.L>70)p.who.fz=1;});
    D.pSync(s);
    const sv=JSON.stringify(s), a=fight(sc,sv,false), b=fight(sc,sv,true);
    assert.deepEqual(a,b,'필름을 켠 뒤 달라진 판 '+sc.id);
    events+=a.trace.length; n++;
    console.log(sc.id,a.result,a.time.toFixed(1),a.trace.length);
  }
} finally { Math.random=random; }
console.log('PASS',n,'판, 사건이 있던',events,'걸음');
