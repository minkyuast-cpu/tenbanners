// 일곱 작전이 같은 공격 기회에 다른 적을 겨누는지, 직접 내린 지시는 그대로인지 확인한다.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
function scene(key) {
  const units=['arc','inf','mag'].map((cls,i)=>{
    const c={id:i+1,L:21,cls};D.stdGear(c,3);
    return {...D.cmdSpec(c,i===1),x:6+i,y:6,name:['주몽','성돌','별'][i],auto:true,skills:[]};
  });
  for(const [x,y] of [[6,4],[3,6],[6,9]])units.push({...D.enemySpec('goblin',21,{x,y}),hp:6000,mhp:8000});
  const s=new D.Sim({map:Array(14).fill('.'.repeat(15)),units,seed:99,inv:{},mode:'scn'});
  const [u,h,b]=s.cmds(),[x,y,z]=s.live('enemy');
  s.heroId=h.id;s.t=10;s.combat=true;
  for(const v of [x,y,z])v.aggro=true;
  u.gauge=100;u.busy=0;u.rng=[2,4];u.ult=null;
  if(key)D.tacApply(s,key);
  s.drain();return {s,u,h,b,x,y,z};
}
function fire({s,u},run) {
  s.drain();
  const gauge=u.gauge,cost=s.atkCost(u);
  if(run) s.runOrder(u);else s.aiCmd(u);
  const ev=s.drain(),atk=ev.filter(e=>e.t==='atk');
  A.equal(atk.length,1);A.equal(u.gauge,gauge-cost);
  A.ok(!ev.some(e=>e.t==='move'));return atk[0].tid;
}
function arrange(key) {
  const a=scene(key),{s,u,h,b,y,z}=a;
  if(key==='vanguard'){s.hurt(y,5,h);s.hurt(z,6,b);}
  if(key==='wall')s.hurt(h,15,y);
  if(key==='allout')y.mag=10000;
  if(key==='swift'){y.hp=800;z.mhp=100000;}
  if(key==='focus'){y.casting={};z.skills=['e_heal'];}
  if(key==='burst'){y.role='boss';z.mhp=100000;}
  if(key==='kin'){b.role='merc';b.owner=h.id;s.hurt(y,5,b);s.hurt(z,5,h);}
  return a;
}
A.deepEqual(Object.keys(D.TAC_AIM).sort(),D.TAC_T.slice().sort());
for(const key of D.TAC_T){
  const a=arrange(key);
  A.equal(fire(a),a.y.id,key);
  A.equal(a.s.tacAim.shots,1);
  const m=arrange(key);m.s.setOrder(m.u.id,{t:'attack',tid:m.x.id});
  A.equal(fire(m,true),m.x.id);A.equal(m.s.tacAim.shots,0);
  const plain=arrange(key);delete plain.s.tacAim;
  A.notEqual(fire(plain),plain.y.id,'카드 판단이 없을 때 '+key);
}
for(const key of ['',...D.TAC_B]){
  const a=scene(key);a.y.hp=800;A.equal(fire(a),a.x.id);A.ok(!a.s.tacAim);
}
for(const change of [a=>a.u.auto=false,a=>a.u.rsv='bolt',a=>a.u.rsvU=true,
  a=>a.u.holdT=11,a=>a.u.evadeAim=a.x.id,a=>a.s.rear={until:11},
  a=>a.s.duet={open:{end:10}},a=>{a.u.hate=a.x.id;a.u.hateT=11;},
  a=>a.y.dead=true,a=>a.y.veil=true,a=>a.y.aggro=false,a=>a.y.gone=true,
  a=>a.s.moveTo(a.y,5,6),a=>a.s.moveTo(a.y,1,6)]){
  const a=arrange('swift');change(a);
  A.equal(D.tacTarget(a.s,a.u,a.x,[a.x,a.y]),a.x,String(change));
}
{
  const a=arrange('wall'),{s,u,h,x,y}=a;
  u.gauge=0;s.aiCmd(u);A.equal(s.tacAim.shots,0);
  u.gauge=100;u.busy=0;A.equal(fire(a),y.id);
  A.equal(D.tacTarget(s,u,x,[x,y]),x,'응사 한 번');
  s.hurt(h,11,y);s.t+=4.1;A.equal(D.tacTarget(s,u,x,[x,y]),x,'시간이 지난 뒤');
  s.hurt(h,11,y,{type:'burn'});A.equal(D.tacTarget(s,u,x,[x,y]),x);
}
{
  const a=arrange('focus');a.y.casting=null;A.equal(fire(a),a.z.id);
  const b=arrange('burst');b.y.role='mob';A.equal(fire(b),b.z.id);
}
{
  const {s,u,h,x,y}=arrange('swift');
  u.role='merc';u.owner=h.id;h.stance='side';
  s.aiMerc(u);A.equal(s.ev.find(e=>e.t==='atk').tid,x.id,'곁에 태세의 주인에게서 세 칸');
  A.ok(D.fpDist(h,y)>3);
}
// load.js는 화면 파일 game.js를 읽지 않는다. 실제 전투 손실 판정은 화면 시험에서도 확인한다.
D.battleLoss=g=>!!(g.lost.length||g.sim.units.some(v=>v.side==="ally"&&v.role==="cmd"&&v.dead));
const seen=new Set();
for(const cls of ['inf','arc','mag','cav','fly','mar','cle','mon','sha','pike']) {
  const a=arrange('wall'),{s,h,u}=a;
  h.cls=cls;fire(a);s.result='win';
  const sv=D.newSave('한가람','arc');
  function meal(n,loss){
    const p=D.mealOrder(sv,D.scn(n),'wall'),out={};p.id=u.id;
    D.mealWin({save:sv,sim:s,stats:{supper:p},lost:loss?[1]:[]},out);
    return out.supper;
  }
  A.ok(!meal(1,true));A.ok(!sv.firstMeal);
  const m=meal(1);A.equal(m.from,h.name);A.ok(m.reply.includes(u.name));seen.add(m.reply);
  A.match(meal(13).reply,/씨는/);
  A.equal(D.Save.read(JSON.stringify(sv)).firstMeal.k,'wall');
}
A.equal(seen.size,10);
console.log('PASS 일곱 작전, 직접 명령, 내기, 사거리, 응사, 열 병과의 돌솥밥');
