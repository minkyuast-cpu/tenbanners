// 돌아올 길. 미리 본 길을 지도·선두 병과마다 직접 걷고, 도중에 길이 막히거나 적이 오면 멈추는지 본다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
function start(s,id) {
  const sc=D.scn(id), b=D.buildScenario(sc,1,s.chars[s.hero].cls);
  const sim=new D.Sim({...b,mode:'scn',seed:37});
  const u=sim.add({...D.partySpecs(s)[0],x:b.start[0][0],y:b.start[0][1],auto:false,gauge:100});
  sim.leader=u.id;
  D.lampStart(sim,s,sc,b);
  return {sim,u,plan:()=>D.lampPlan(sim,u)};
}
const order=p=>({t:'move',x:p.x,y:p.y,path:p.path.slice(),lamp:p.target});
let paths=0, near=0;
for (const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']) {
  const s=D.newSave('한가람',cls);
  for(let id=1;id<=32;id++){
    const {sim:m,u,plan}=start(s,id);
    const p=plan();
    if(id===32){ A.ok(!p&&!m.lamps);continue; }
    A.equal(m.lamps.posts.length,id<=2||id===17?3:5);
    A.equal(m.lamps.lit,0);
    const enemies=m.live('enemy'), sees=()=>enemies.some(e=>D.fpTile(u.x,u.y,e)<=m.noticeRange(e));
    if(!p){ A.ok(sees(),cls+'/'+id);near++;continue; }
    paths++;
    const pos=()=>u.y*m.w+u.x;
    A.deepEqual(plan().path,p.path); A.equal(pos(),p.start); A.ok(!u.order&&!m.hunt);
    const o=order(p); m.setOrder(u.id,o);
    for(const j of p.path){
      A.equal(sees(),false); A.ok(m.adj(u,j)); u.gauge=100;
      const cost=m.stepCost(u,j);
      A.ok(m.runOrder(u)); A.equal(pos(),j); A.equal(u.gauge,100-cost);
    }
    A.ok(sees()); A.ok(!m.runOrder(u)); A.ok(!u.order&&!u.auto&&!m.hunt&&!u.holdT);
    A.equal(plan(),null);
    enemies.forEach(e=>m.aiEnemy(e));
    A.deepEqual(enemies.filter(e=>e.aggro).map(e=>e.id),p.ids,'금빛 표시와 실제로 달려온 적 '+cls+'/'+id);
  }
}
const s=D.newSave('한가람','arc');
{
  const {sim:m,u,plan}=start(s,1), p=plan();
  const a=m.add({...D.partySpecs(s)[0],id:'mate',x:p.x,y:p.y});
  A.equal(plan(),null,'아군이 먼저 눈에 띄면 적 차례를 기다린다');
  m.setOrder(u.id,order(p)); m.runOrder(u); A.ok(!u.order);
  A.ok(!m.hunt&&!a.dead);
}
{
  const {sim:m,plan}=start(s,17);
  const before=plan(); m.hushT=m.t+20;
  A.ok(plan().path.length>before.path.length,'연막이 남았을 때의 거리');
}
for(const fail of ['hunt','leader','block','danger','aggro','target','order','hold','combat']){
  const {sim:m,u,plan}=start(s,17), p=plan(), j=p.path[0];
  A.equal(p.label,'습격 맞기'); A.ok(p.path.length>1);
  m.setOrder(u.id,order(p));
  const event={
    hunt:()=>m.hunt=true, leader:()=>m.leader='other', block:()=>{m.block=[];m.block[j]=1;},
    danger:()=>m.dz.ally[j]=1, aggro:()=>m.byId[p.target].aggro=true, target:()=>m.byId[p.target].dead=true,
    order:()=>m.setOrder(u.id,{t:'move',x:u.x,y:u.y+1}), hold:()=>m.setOrder(u.id,{t:'hold'}), combat:()=>m.combat=true
  };
  event[fail](); A.equal(plan(),null);
  if(fail==='order'||fail==='hold'){ A.ok(!u.order.lamp); continue; }
  m.runOrder(u); A.ok(!u.order); A.equal(u.y*m.w+u.x,p.start); A.equal(u.gauge,100);
}
{
  const {sim:m}=start(s,4);
  const kill=k=>{ m.units.filter(e=>e.grp===k).forEach(e=>e.dead=true); D.lampRead(m); };
  kill('g2'); A.deepEqual(m.lamps.posts.map(p=>p.lit),[false,false,true,false,false]);
  kill('boss'); A.equal(m.lamps.lit,1); kill('g0'); A.equal(m.lamps.lit,2);
  const {sim:w}=start(s,17); w.live('enemy').forEach(e=>e.dead=true); D.lampRead(w); A.equal(w.lamps.lit,1);
}
// 옛 저장과 두 갈래 모두 같은 수의 대사. 예전 선택은 로드한 뒤에도 첫 불과 답에 이어져야 한다.
for(const id of [3,13,24]){
  const paths=['','a','b'].map(k=>{
    const s=D.newSave('한가람','arc');
    if(k) A.ok(D.chSet(s,id,k,D.scn(id)));
    const sv=JSON.parse(JSON.stringify(s));
    D.G={save:sv};
    const sc=D.scn(id+1),{sim:m,u}=start(sv,id+1),r=m.lamps;
    A.equal(r.theme,k?id+k:'');
    return [sc.intro.length,sc.outro.length,JSON.stringify(sc.intro),JSON.stringify(sc.outro),D.lampSay(r,u,false),D.lampSay(r,u,true)];
  });
  // 줄 수는 갈래마다 같고, 다음 화의 글(도입이나 맺음)과 초소의 두 마디는 갈래마다 다르다
  for(const i of [0,1]) A.equal(new Set(paths.map(p=>p[i])).size,1,id+' #'+i);
  A.equal(new Set(paths.map(p=>p[2]+p[3])).size,3,id+' 글');
  for(const i of [4,5]) A.equal(new Set(paths.map(p=>p[i])).size,3,id+' #'+i);
}
console.log('PASS',paths,'paths',near,'already in range, 9 interruptions, 3 choice pairs');
for(const id of [1,2,3,4,14,15,16,25]){
  const sv=D.newSave('해솔','arc'),{sim,u}=start(sv,id),r=sim.lamps,said=[D.lampSay(r,u,false),D.lampSay(r,u,true)];
  said.forEach(t=>A.ok(t&&[...t].length<=16,id+' '+t));
  r.gen=true;A.ok(!said.includes(D.lampSay(r,u,false))&&!said.includes(D.lampSay(r,u,true)),id+' 다음 세대');
}
console.log('PASS 여덟 화의 첫 불과 대답, 다음 세대 분리');
