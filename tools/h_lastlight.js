// 같은 전장을 세워 직접 지시와 자동 공격, 회복, 이어지는 대화를 대조한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
const sv=D.newSave('가람','mag'),sc=D.scn(1);
D.wiStart(sv,'mag',null,'sejong');
for(const wi of ['jumong','heojun']) D.recruitHero(sv,null,{wi});
D.wiSync(sv);
const specs=D.partySpecs(sv), map=D.buildScenario(sc,specs.length,'mag');
const s=new D.Sim({map:map.map,units:map.units,mk:map.mk,objective:map.objective,waves:map.waves,seed:2801,inv:sv.items,mode:'scn'});
const spot=D.formation(specs,map.start);
specs.forEach((u,i)=>{u.x=spot[i][0];u.y=spot[i][1];u.auto=true;s.add(u);});
const [a,b,c]=s.cmds(), [v,w,f]=s.live('enemy');
s.live('enemy').forEach((u,i)=>{ u.aggro=i<3; u.veil=i>=3; });
const pos=[[1,0],[0,0],[0,1],[4,0],[1,-1],[1,-2]];
outer:for(let y=4;y<s.h-4;y++) for(let x=2;x<s.w-5;x++) {
  if(pos.every(([i,j])=>s.pass('foot',x+i,y+j)&&!s.at(x+i,y+j))) {
    [a,b,c,v,w,f].forEach((u,k)=>s.moveTo(u,x+pos[k][0],y+pos[k][1]));
    break outer;
  }
}
A.equal(D.fpDist(b,v),4);
const g={save:sv,sim:s,scn:sc};
D.battleLoss=g=>!!g.lost;
D.ui={esc:String};
function begin() {
  D.duetStart(s,sc);
  for(const u of [a,b,c,v,w,f]) {
    u.hp=u.mhp=2000; u.gauge=100; u.mp=u.mmp=120; u.order=null; u.st={}; u.cd={}; u.busy=0;
  }
  s.t+=4; s.drain();
}
function call() {
  begin();
  a.order={t:'attack',tid:v.id}; D.duetCall(s,a,a.order);
  A.equal(D.duetTarget(s,b,w),w);
  s.runOrder(a); A.equal(s.duet.open.id,v.id); s.t+=0.3;
}
for(const o of [{mode:'zone'}, {mode:'scn',expRound:1},{mode:'arena'}]) {
  D.duetStart(o,sc); A.equal(o.duet,undefined);
}
D.duetStart(s,{pit:1}); A.ok(!s.duet);
call(); A.equal(D.duetTarget(s,b,w),v);
for(const [key,value] of Object.entries({auto:false,holdT:s.t+1,order:{t:'move'},rsv:'aimed',rsvU:true,casting:{},evadeAim:w.id})) {
  const old=b[key]; b[key]=value; A.equal(D.duetTarget(s,b,w),w,key); b[key]=old;
}
const tile=b.y*s.w+b.x; s.dz.ally[tile]=1; A.equal(D.duetTarget(s,b,w),w); s.dz.ally[tile]=0;
A.equal(D.duetTarget(s,c,w),w,'닿지 않는 동료는 쫓아가지 않는다');
A.equal(D.duetTarget(s,b,w,D.SKILLS.heal),w);
A.equal(D.duetTarget(s,b,w,D.SKILLS.aimed),v);
const old={x:w.x,y:w.y};
A.equal(D.duetTarget(s,b,old,D.SKILLS.mag_ember),old,'두 명을 맞히는 기술을 한 명에게 돌리지 않는다');
v.veil=true; A.equal(D.duetTarget(s,b,w),w); v.veil=false;
s.t+=4; A.equal(D.duetTarget(s,b,w),w,'만료');
call(); D.duetCall(s,a,{t:'skill',id:'mag_ember',x:v.x,y:v.y});
A.ok(!s.duet.call && !s.duet.open,'빈 땅');
call(); b.skills=['aimed'];
const charge=s.skCost(b,D.SKILLS.aimed),mp=D.skMpU(b,D.SKILLS.aimed);
s.aiCmd(b);
A.equal(b.gauge,100-charge); A.equal(b.mp,120-mp);
A.equal(s.duet.best.k,'call'); A.equal(s.duet.best.id,v.id);
for(let i=0;i<4;i++) {
  if(i) { call(); s.attack(b,v); }
  D.duetWin(g);
  A.equal(sv.duetStory.i,i%3);
  A.ok(D.duetGate(sv,D.scn(2)).includes('주몽'));
}
const prev=sv.duetStory;
sv.duetStory={...prev,g:prev.g+1}; A.equal(D.duetGate(sv,sc),'');
sv.duetStory={...prev,key:'__proto__'}; D.duetClean(sv); A.equal(sv.duetStory,undefined);
sv.duetStory=prev;
begin(); s.hurt(v,14,a,{}); b.hp=420; s.hurt(v,28,b,{});
A.equal(s.duet.best.k,'tight');
g.lost=true; D.duetWin(g); A.ok(!s.duet.feature&&!sv.duetStory);
g.lost=false;
begin(); s.heal(a,20,false,c); s.heal(a,20,false,a); A.ok(!s.duet.best);
a.hp=430; s.cast(c,'heal',a);
A.equal(s.duet.best.k,'aid'); A.ok(a.hp>430);
A.equal(s.duet.best.a,c.id); A.equal(s.duet.best.b,a.id);
D.duetWin(g); A.equal(sv.duetStory.key,'medicine');
A.ok(D.duetGate(sv,sc).includes('허준'));
g.lineageQ=[{t:'death'}];begin();s.hurt(v,40,a,{});s.hurt(v,20,b,{});D.duetWin(g);
A.ok(!s.duet.feature && !sv.duetStory);
console.log('PASS 기본 공격, 조준 사격 비용, 범위, 예약, 위험, 위기, 회복, 부고, 세 번의 후일담');
