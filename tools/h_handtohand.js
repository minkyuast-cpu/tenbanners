// 같은 전투에서 동료의 초상과 기술, 적을 직접 누른 결과와 연계 단추 한 번을 대조한다.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const spec=D.partySpecs(D.newSave('바다','arc'))[0], save=D.newSave('하늘','mag');
const jobs={inf:['inf_bash',1],cav:['cav_hunt',3],fly:['fly_dive',3],mar:['mar_hook',3],
 pike:['pike_pin',2],arc:['arc_retreat',3],cle:['cle_combo',1],mon:['mon_smite',2],
 mag:['mag_ember',3],sha:['sha_drain',2]};
function field(cls='fly',manual=true){
 const s=new D.Sim({map:Array(15).fill('.'.repeat(15)),seed:725,mode:'scn'}), [id,d]=jobs[cls];
 const hero=(id,x,y,cls,skills)=>s.add({...spec,id,x,y,cls,mt:D.CLASSES[cls].mt,skills,auto:false,mp:100,mmp:100,gauge:100});
 const a=hero('a',4,7,'arc',['arc_mark']), b=hero('b',7,7+d,cls,[id]);
 const v=s.add({...D.fieldSpec('orc',18,{x:7,y:7,zone:'stone',save}),hp:3000,mhp:3000});
 v.aggro=true;s.combat=true;s.t=1;D.duetStart(s,{id:14});
 const o={t:'skill',id:'arc_mark',tid:v.id};
 s.setOrder(a.id,o);if(manual)D.duetCall(s,a,o);
 A.equal(D.linkOptions(s).length,0);
 function beats(){for(let i=0;i<15;i++){s.t+=.05;s.seqTick(.05);}}
 s.runOrder(a);beats();s.drain();b.busy=0;
 return {s,a,b,v,id,beats,offer:s.duet.link,plan:D.linkOptions(s)[0]};
}
function replay(cls,quick){
 const {s,b,v,id,beats,offer,plan}=field(cls);
 if(quick){
   A.equal(plan?.id,id,cls); A.equal(D.linkSend(s,offer,plan),true);
   A.equal(D.linkSend(s,offer,plan),false);
 }else{
   const p=D.windSkill(b,D.SKILLS[id])&&D.windPlan(s,b,D.SKILLS[id],v);
   const o=p?{t:'skill',id,x:p.x,y:p.y,wind:v.id}:{t:'skill',id,tid:v.id};
   s.setOrder(b.id,o);D.duetCall(s,b,o);
 }
 A.equal(s.runOrder(b),true);beats();
 A.equal(v.cmb.n,2);A.equal(s.cmbN,1);
 A.equal(s.duet.reply?.sk,quick?id:undefined);
 return [s.drain(),v.hp,v.x,v.y,b.x,b.y,b.gauge,b.mp,b.cd,v.st,s.rand()];
}
for(const cls in jobs)A.deepEqual(replay(cls,true),replay(cls,false),cls);
const changes=[
 ({b})=>b.rsv='fly_dive',({b})=>b.rsvU=true,({b})=>b.holdT=18,({b})=>b.evadeAim={},
 ({b})=>b.fx={seal:1},({b})=>b.casting={},({b})=>b.mp=0,({b})=>b.skills=[],({b})=>b.cd.fly_dive=1,
 ({b})=>b.dead=true,({s,b})=>s.dz.ally[b.y*s.w+b.x]=1,({s,b})=>s.watch={pick:{id:b.id}},
 ({s,b})=>s.rear={line:{[b.id]:1}},({a})=>a.dead=true,({s})=>s.mode='zone',({s})=>s.t+=3.01,
 ({v})=>v._invT=12,({v})=>v.veil=true,({v})=>v.dead=true,({v})=>v.gone=true,({v})=>v.aggro=false,
 ({v})=>v.cmb={...v.cmb},({s,v})=>s.moveTo(v,1,1),({s})=>s.tri={run:{}},({s})=>s.result='win'
];
for(const f of changes){
 for(const after of [false,true]){
   const c=field(),{s,b,v,offer,plan}=c;
   if(after)A.ok(D.linkSend(s,offer,plan));
   f(c);const old=[b.x,b.y,b.mp,b.gauge,v.hp];
   if(after)A.equal(s.runOrder(b),false,String(f));
   else A.equal(D.linkSend(s,offer,plan),false,String(f));
   A.equal(b.order,null);A.deepEqual([b.x,b.y,b.mp,b.gauge,v.hp],old);
 }
}
{
 const {s,b,offer,plan}=field();b.order={t:'hold'};
 A.equal(D.linkSend(s,offer,plan),false);A.equal(b.order.t,'hold');
}
{
 const {s,v,b}=field('mag');
 b.skills=['mag_ember','mag_bolt','mag_frost'];v.st.burn={t:5};
 A.equal(D.linkOptions(s)[0].id,'mag_frost');
 v.st.slow={t:5};delete v.st.burn;A.equal(D.linkOptions(s)[0].id,'mag_bolt');
 const f=s.add({...D.fieldSpec('orc',15,{x:8,y:7,zone:'stone',save}),id:'sleep'});f.aggro=false;
 A.notEqual(D.linkOptions(s)[0]?.id,'mag_bolt');
}
{
 const {s,v}=field('mar');v.role='boss';
 A.equal(D.linkOptions(s)[0].text,'둔화');
}
A.equal(field('arc',false).plan,undefined);
console.log('PASS 열 병과의 명령과 비용 일치, 발동 전후 취소',changes.length,'종, 예약과 잠든 무리 보호');
