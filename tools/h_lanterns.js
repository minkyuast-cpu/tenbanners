// 발자국을 따라. node tools/h_lanterns.js
'use strict';
const D = require('./load')(), A = require('node:assert/strict');
function field(map, cls, x, y) {
  const s = new D.Sim({map,mode:'zone'});
  const u = s.add({id:'lead',x,y,hp:100,role:'cmd',side:'ally',mt:D.CLASSES[cls].mt,
    rng:[1,cls==='arc'?3:1],atkKind:cls==='arc'?'arrow':'blade'});
  s.leader = u.id; s.hunt = true;
  const sv = {zone:'dawn',bty:{list:[
    {id:1,k:'hunt',z:'dawn',t:'wolf'}, {id:2,k:'elite',z:'dawn',t:'wolf',g:7}, {id:3,k:'sweep',z:'dawn',t:'wolf'}
  ]}};
  function choose(id) { D.warrantSync(s,sv,id?{zone:'dawn',id}:null); }
  function add(id,x,y,extra) { return s.add({id,x,y,hp:50,role:'mob',side:'enemy',type:'wolf',mt:'foot',...extra}); }
  return {s,u,sv,choose,add,pick:()=>s.huntPick(u)};
}
{
  const {s,u,sv,choose,add,pick}=field(Array(7).fill('.'.repeat(23)),'inf',1,3);
  const old=JSON.stringify(sv);
  add('near',1,1,{type:'slime'}); add('crew',10,4,{grp:7}); const wolf=add('wolf',7,3);
  const elite=add('chief',18,4,{grp:7,elite:2});
  add('other',16,5,{elite:8}); add('clone',2,1,{summoned:true}); add('boss',2,0,{role:'boss'});
  A.equal(pick().tid,'near');
  u.trail=pick(); u.order={t:'move',x:1,y:6};
  choose(1); A.equal(u.trail,null); A.equal(u.order.t,'move');
  u.order=null; u.trail=pick(); A.equal(u.trail.tid,'wolf'); A.equal(u.trail.warrant,1);
  choose(1); A.equal(u.trail.tid,'wolf');
  wolf.skipT=3; A.equal(pick().tid,'crew'); wolf.skipT=0;
  choose(2); A.equal(u.trail,null); A.equal(pick().tid,'chief');
  elite.calmT=7; A.equal(pick().tid,'crew'); elite.calmT=0;
  elite.dead=true; A.equal(pick().tid,'crew'); elite.dead=false;
  choose(3); A.equal(s.warrant,null); A.equal(pick().tid,'near');
  choose(2); s.hunt=false; A.equal(pick().tid,'near'); s.hunt=true;
  s.mode='scn'; choose(2); A.equal(s.warrant,null); s.mode='zone';
  choose(2); choose(null); A.equal(pick().tid,'near'); A.equal(JSON.stringify(sv),old);
  sv.zone='elsewhere'; choose(1); A.equal(s.warrant,null);
}
{
  // 4칸 안으로 파고들던 지름길 대신 빈 길을 쓴다. 위험 칸이 길을 끊지는 않는다.
  const {s,u,choose,add,pick}=field(Array(15).fill('.'.repeat(23)),'inf',1,7);
  const by=add('slime',10,6,{type:'slime'}); add('wolf',20,7);
  choose(1); const a=pick(); A.equal(a.tid,'wolf');
  A(a.path.every(j=>D.fpTile(j%s.w,Math.floor(j/s.w),by)>s.noticeRange(by)));
  A(a.path.length>18); A.equal(s.huntPick(u,true).path.length,18);
  s.hushT=10; A(pick().path.length<a.path.length);
  s.pl={save:{opt:{hr:true}}}; u.hp=1; s.aiCmd(u);
  A(s.pl.resting); A.equal(u.trail,null); A.equal(u.x,1);
  u.hp=100; s.fleeT=50; s.aiCmd(u); A.equal(u.trail,null);
}
for (const cls of ['cav','mar','fly']) {
  const {choose,add,pick}=field(Array(6).fill('......www.....'),cls,1,3);
  add('slime',2,1,{type:'slime'}); add('wolf',11,3); choose(1);
  A.equal(pick().tid,cls==='cav'?'slime':'wolf');
}
{
  const {s,u,choose,add,pick}=field(['.....h....'],'arc',0,0);
  add('wolf',9,0); choose(1);
  const route=pick(); A.equal(route.path.at(-1),5); A.equal(s.reachAt(u,5,0),4);
}
{
  const {choose,add,pick}=field(['.'.repeat(96),'.'.repeat(96)],'inf',0,0);
  for (let i=6;i<85;i+=6) add('slime'+i,i,1,{type:'slime'});
  add('wolf',90,0); choose(1); A.equal(pick().tid,'wolf');
}
console.log('PASS 수배 전환·정예·출몰·우회·연막·휴식·물길·언덕·좁은 길');
