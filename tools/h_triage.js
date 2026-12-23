// 본편 지원 명령. 수동으로 동일한 적을 짚은 결과와 한 박자씩 견주고 도중 변화도 확인한다.
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
function field(id='mon_smite'){
  const s=new D.Sim({map:Array(12).fill('.'.repeat(18)),seed:11321,mode:'scn'});
  const u=s.add({...D.partySpecs(D.newSave('하늘','mon'))[0],x:5,y:5,skills:[id],mp:100,mmp:100,mag:60,auto:false});
  const p=s.add({...D.partySpecs(D.newSave('아침','cav'))[0],id:'left',x:4,y:5,hp:30,mhp:200});
  const t=s.add({...D.partySpecs(D.newSave('별','arc'))[0],id:'right',x:7,y:5,hp:130,mhp:200});
  function foe(x,y,tags) {
    const f=s.add({...D.fieldSpec('orc',18,{x,y,zone:'stone',save:D.newSave('별','mag')}),x,y,hp:2000,mhp:2000,tags});
    f.aggro=true;return f;
  }
  const m=foe(5,4,['undead']),n=foe(4,6,[]);
  n.st.poison={p:1,t:5};u.gauge=100;s.leader=u.id;
  D.duetStart(s,{id:7});s.drain();s.t=3;
  function plan(){return D.triagePlan(s,u,id);}
  function give(byFace) {
    const q=plan();const o={t:'skill',id,tid:q.tid};
    if(byFace){o.triage=true;o.aid=q.aid;}
    s.setOrder(u.id,o);D.duetCall(s,u,o);
  }
  return {s,u,p,t,m,n,plan,give};
}
function replay(id,byFace){
  const {s,u,p,t,m,n,plan,give}=field(id);
  const aim=plan();
  A.equal(aim.aid,p.id);A.equal(aim.tid,(id==='sha_drain'?n:m).id);
  A.equal(s.ev.length,0);A.equal(u._mtT,undefined);
  give(byFace);s.runOrder(u);
  for(let i=0;i<10;i++){s.t+=.05;s.seqTick(.05);}
  A.equal(s.duet.best.b,p.id);
  A.equal(s.duet.best.k,{mon_smite:'lamp',sha_drain:'thread',cle_combo:'pulse'}[id]);
  return [s.drain(),u.mp,u.gauge,u.cd,p.hp,p.buffs,t.hp,m.hp,n.hp,s.rand()];
}
for(const id of ['mon_smite','sha_drain','cle_combo']) A.deepEqual(replay(id,true),replay(id,false));
for (const change of ['gone','veil','calm','dead','far','full','switch','leader','zone','none','out']) {
  const {s,u,p,t,m,give}=field();give(true);
  if(change==='gone')m.gone=true;
  if(change==='veil')m.veil=true;
  if(change==='calm')m.aggro=false;
  if(change==='dead')m.dead=true;
  if(change==='far')s.moveTo(m,15,4);
  if(change==='full')p.hp=p.mhp;
  if(change==='switch')t.hp=1;
  if(change==='leader')s.leader=t.id;
  if(change==='zone')s.mode='zone';
  if(change==='none')delete s.duet;
  if(change==='out')s.moveTo(p,1,1);
  s.runOrder(u);
  A.equal(u.order,null,change);A.equal(u.mp,100);A.equal(u.x,5);A.equal(u.y,5);A.equal(s.sq.length,0);
}
{
  const {s,u,p,t,n,m,plan,give}=field();
  s.hurt(p,2,n,{type:'phys'});A.equal(plan().tid,n.id);
  s.t+=7;A.equal(plan().tid,m.id);
  give(true);s.runOrder(u);s.hurt(t,125,m,{type:'phys'});s.seqFlush();
  A.equal(s.duet.best.b,t.id);A.equal(p.buffs.shd,undefined);A.ok(t.buffs.shd);
}
for (const miss of ['shield','dead','auto']) {
  const {s,u,p,m,give}=field();
  if(miss==='shield')p.buffs.shd={p:900,t:8};
  if(miss==='auto')s.cast(u,'mon_smite',m);
  else {give(true);s.runOrder(u);}
  if(miss==='dead')m.dead=true;
  s.seqFlush();A.ok(!s.duet.best);
}
console.log('PASS 지원 세 기술과 원래 공격 일치, 취소 11종, 실제 수혜자, 자동 전투');
