// 한 예고를 함께 비킬 때 명령, 비용, 경로를 살핀다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict'), G={},vm=require('node:vm');
const d=Object.assign({},D,{G,ui:{},View:function(){}});
d.View.prototype.handle1=function(){};
vm.runInNewContext(require('node:fs').readFileSync(require.resolve('../src/sidestep.js'),'utf8'),{DS:d,document:{}});
const spec=d.partySpecs(d.newSave('한가람','arc'))[0], N=13;
function field(cls='arc'){
  const s=G.sim=new d.Sim({map:Array(N).fill('.'.repeat(N)),mode:'scn',seed:71});
  function hero(id,x,c){
    const {rng,mt,mv}=d.CLASSES[c];
    return s.add({...spec,id,x,y:6,cls:c,rng,mt,mv,auto:false,gauge:100,busy:0});
  }
  const u=hero('a',6,cls),v=hero('b',5,'inf'),w=hero('c',7,'mag');
  const b=s.add({...spec,id:'foe',x:6,y:2,role:'boss',side:'enemy',rng:[1,1],hp:2000,mhp:2000});
  G.sel=s.leader=u.id;s.combat=b.aggro=true;s.duet={sc:15};
  s.cast(b,'b_meteor',u,true);s.reDanger();
  return {s,u,v,w,b,plan:()=>d.sideGroup(s,u)};
}
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){
  const {s,u,plan}=field(cls), snap=()=>JSON.stringify([s.units,s.ev,s.t,s.dz,s.duet,s.tele],(k,v)=>k==='u'?v?.id:v);
  const before=snap(),rand=s.rand;s.rand=()=>A.fail('미리 보기 난수');
  const {moves,cast}=plan();
  A.equal(moves.length,3);A.equal(moves[0].u,u);A.equal(cast,s.tele[0]);
  A.equal(String(plan().moves.map(p=>p.path)),String(moves.map(p=>p.path)));
  A.equal(before,snap());s.rand=rand;
  const cells=new Set();
  for(const p of moves){
    for(const j of p.path){A.ok(!cells.has(j));cells.add(j);}
    A.ok(!s.dz.ally[p.y*N+p.x]);
    G.sel=p.u.id;
    const solo=d.sidePlan(s,p.u);
    A.deepEqual([p.cost,p.risk,p.path.length],[solo.cost,solo.risk,solo.path.length]);
  }
  for(const p of moves)s.setOrder(p.u.id,{t:'move',evade:true,path:p.path.slice(),x:p.x,y:p.y});
  for(let i=0;i<4;i++)for(const p of moves)if(i<p.path.length){
    p.u.busy=0;s.think(p.u);
    A.equal(p.u.y*N+p.u.x,p.path[i],cls);
    if(i===p.path.length-1)A.ok(Math.abs(p.u.gauge-(100-p.cost))<1e-8,cls);
  }
}
{
  const {s,u,v,w,plan}=field();
  s.unplace(w);w.x=3;w.y=5;s.place(w);
  const line=()=>{const p=plan().moves.find(m=>m.u===v);return [p.x,p.y,p.cost];};
  v.fx={};A.deepEqual(line(),[5,4,24]);v.fx={cover:.15};A.deepEqual(line(),[4,5,24]);
  u.leash={x:u.x,y:u.y,r:2};A.equal(plan(),null);A.equal(d.sidePlan(s,u),null);
}
for(const lock of [{order:{t:'attack'}},{order:{t:'skill'}},{order:{t:'move'}},{rsv:{}},{rsvU:true},
    {casting:{}},{veil:true},{dead:true},{evadeAim:'foe'},{holdT:5},{leash:{x:5,y:6,r:1}}]){
  const {v,w,plan}=field();
  Object.assign(v,lock);A.equal(plan().moves.map(p=>p.u.id).join(),'a,c');
  Object.assign(w,lock);A.equal(plan(),null);
}
{
  const {s,u,v,w,plan}=field();
  s.watch={pick:{id:v.id}};s.rear={line:{[w.id]:true}};A.equal(plan(),null);
  delete s.watch;delete s.rear;
  for(const [k,t] of [['expRound',{}],['mode','zone'],['duet',null],['result','win']]){
    const prev=s[k];s[k]=t;A.equal(plan(),null);s[k]=prev;
  }
  u.order={t:'move'};A.equal(plan(),null);u.order=null;
  const cast=s.tele[0];
  cast.t=0;A.equal(plan(),null);cast.t=1;
  // 같은 위험 지도여도 서로 다른 공격이면 같이 움직이지 않는다.
  cast.tiles=[[u.x,u.y]];s.tele.push({...cast,tiles:[[v.x,v.y],[w.x,w.y]]});A.equal(plan(),null);
}
{
  const {s,u,plan}=field();
  s.kind.fill('lava');A.equal(plan(),null);
  s.kind.fill('plain');s.block=new Uint8Array(N*N);s.block.fill(1);A.equal(plan(),null);
  A.equal(d.sidePlan(s,u),null);
}
// 둘 다 걸을 수 있지만 한 줄로만 나갈 수 있으면 혼자 비키기만 남는다.
{
  const {s,u,w,plan}=field();
  w.rsvU=true;s.block=new Uint8Array(N*N);s.block.fill(1);
  for(const [x,y] of [[5,5],[6,5],[6,4],[6,3]])s.block[y*N+x]=0;
  A.ok(d.sidePlan(s,u));A.equal(plan(),null);
  G.sel='b';A.ok(d.sidePlan(s,s.byId.b));
}
// 전투 결과가 나기 전에 성공을 알리지 않는다. 예고 취소와 도중에 달라진 명령도 제외한다.
for(const why of ['cancel','late','new','overlap','all']){
  const {s,u,w,plan}=field(), {moves,cast}=plan(), view=G.view=new d.View();
  let heard=0;
  d.bark=(a,kind,force,line)=>{A.equal(a,u);A.ok(line);heard++;};
  view.vu={};view.sideCall={cast:cast.id,moves};
  for(const p of moves){
    if(why==='late' && p.u===w)continue;
    p.u.order=p.order={t:'move'};
    p.u.x=p.x;p.u.y=p.y;
    view.handle1({t:'move',id:p.u.id,x:p.x,y:p.y},s);
  }
  if(why==='new')w.order={t:'attack'};
  if(why==='overlap')s.dz.ally[w.y*N+w.x]=1;
  A.equal(heard,0);
  view.handle1({t:'castEnd',tid:cast.id,cancel:why==='cancel'},s);
  A.equal(view.sideCall,null);A.equal(heard,why==='all'?1:0);A.equal(!!view.stepRing,why==='all');
}
console.log('PASS 본편 함께 비키기, 열 병과의 실제 걸음과 비용, 갑옷, 위험, 사슬과 명령 보존');
