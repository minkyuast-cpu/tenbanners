// 7.3.1 같은 명령 아래 예약 발동, 움직이는 적, 사거리, 지원, 실패와 되돌림을 전투기로 검사한다.
'use strict';
const A=require('node:assert/strict'),D=require('./load')();
function field(cls='mag',mode='scn'){
  const spec=D.partySpecs(D.newSave('하늘',cls))[0];
  const s=new D.Sim({map:Array(15).fill('.'.repeat(15)),mode,seed:7301});
  const u=s.add({...spec,x:7,y:7,gauge:100,auto:true,fx:null});
  s.leader=u.id;s.combat=true;u.mp=u.mmp=100;
  function put(x,y,side='enemy',size=1){
    const v=s.add({...spec,id:'v'+s.units.length,x,y,fw:size,fh:size,side,role:side==='ally'?'merc':'mon',
      hp:5000,mhp:5000,hero:false,fx:null});
    v.aggro=true;
    return v;
  }
  function mark(v,sk,signal=true){
    s.setOrder(u.id,{t:'attack',signal,tid:v.id,footing:mode==='scn'});
    if(sk)s.reserve(u.id,sk);
  }
  function turn(){
    u.gauge=100;u.busy=0;s.drain();s.think(u);s.seqFlush();return s.drain();
  }
  function once(sk){
    const o=u.order,mp=u.mp,events=turn();
    A.deepEqual(events.filter(e=>e.t==='rsvCast').map(e=>e.sk),[sk]);
    A.equal(u.mp,mp-D.skMpU(u,D.SKILLS[sk]));A.equal(u.rsv,null);A.equal(u.order,o);
    return events;
  }
  return {s,u,put,mark,turn,once};
}
for(const mode of ['scn','zone']){
  const {s,u,put,mark,turn,once}=field('mag',mode),v=put(9,7),b=put(10,6),c=put(5,7);
  mark(v,'mag_ember');u.cd.mag_ember=1;
  A(turn().some(e=>e.t==='atk'&&e.tid===v.id));A.equal(u.rsv,'mag_ember');
  u.cd.mag_ember=0;
  const pos=()=>JSON.stringify([s.occ.map(a=>a?.id),u.order,u.mp,u.gauge,u.rsv,s.ev]);
  const rand=s.rand, before=pos();s.rand=()=>A.fail('그림이 난수를 썼다');
  const plan=s.signalPlan(u,D.SKILLS.mag_ember,v);
  A.deepEqual(plan.ids.sort(),[v.id,b.id]);A.equal(pos(),before);s.rand=rand;
  s.moveTo(v,5,8);
  const cast=once('mag_ember').find(e=>e.t==='skill');
  A.deepEqual(s.victims(u,D.SKILLS.mag_ember,cast.tiles).map(m=>m.id).sort(),[v.id,c.id]);
  A(turn().some(e=>e.t==='atk'&&e.tid===v.id));
}
{
  const {s,u,put,mark,turn,once}=field('arc'),a=put(8,7),b=put(9,9,'enemy',2);
  mark(a,'arc_mark');
  A(!turn().some(e=>e.t==='rsvCast'));A.equal(u.rsv,'arc_mark'); // 너무 가까운 적 대신 옆놈을 쏘지 않는다
  mark(b);s.moveTo(b,12,7);b.veil=true;A(!s.signalPlan(u,D.SKILLS.arc_mark,b));b.veil=false;
  s.moveTo(b,13,7);A(!s.signalPlan(u,D.SKILLS.arc_mark,b));
  s.moveTo(b,1,7);A(once('arc_mark').some(e=>e.t==='hit'&&e.id===b.id));
}
{
  const {s,u,put,mark,once}=field('pike'),a=put(8,7),b=put(10,7),c=put(7,8);
  mark(c,'pike_skewer');
  const plan=()=>s.signalPlan(u,D.SKILLS.pike_skewer,s.byId[u.order.tid]);
  A.deepEqual(plan().ids,[c.id]);s.moveTo(c,8,8);A.equal(plan(),null);
  mark(b);A.deepEqual(plan().ids,[a.id,b.id]);
  A.deepEqual(once('pike_skewer').filter(e=>e.t==='hit').map(e=>e.id),[a.id,b.id]);
}
{
  const {s,u,put,mark,once}=field('mon'),a=put(9,7),ally=put(6,6,'ally');
  ally.hp=1;mark(a,'heal');once('heal');A(ally.hp>1);A.equal(a.hp,a.mhp);
  mark(a,'fly_gale');A.equal(s.signalPlan(u,D.SKILLS.fly_gale,a),null);
  s.moveTo(a,8,8);A(once('fly_gale').some(e=>e.t==='hit'&&e.id===a.id));
}
{
  const {s,u,put,mark,turn,once}=field(),v=put(9,7),b=put(5,7);
  mark(v,'mag_ember',false);
  function wait(){A(!turn().some(e=>e.t==='rsvCast'));A.equal(u.rsv,'mag_ember');}
  wait();mark(v);u.auto=false;wait();u.auto=true;u.mp=0;wait();u.mp=100;
  u.fx={seal:true};wait();u.fx=null;v._invT=5;wait();v._invT=0;
  s.setOrder(u.id,{t:'move',x:7,y:8});wait();
  mark(v);s.remove(v);A(turn().some(e=>e.t==='rsvCast'));A(!u.order);A.equal(u.rsv,null);
  A(b.hp<b.mhp);
}
{
  const {s,u,put,mark,turn}=field(),v=put(9,7),b=put(5,7),c=put(4,7),d=put(5,8);
  u.ult='w_sejong';u.uc=100;s.reserveUlt(u.id,true);mark(v);
  A(!turn().some(e=>e.t==='ult'));A.equal(u.uc,100);A(u.rsvU);
  mark(b);const events=turn();A(events.some(e=>e.t==='rsvCast'&&e.sk===u.ult));
  A.equal(events.filter(e=>e.t==='ult').length,1);A(u.uc<100&&!u.rsvU); // 타격으로 다음 게이지가 조금 찬다
}
console.log('PASS 직접 짚은 적, 이동, 꿰뚫기, 표식, 지원, 필살기, 명령 우선순위');
