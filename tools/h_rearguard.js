// 두 번째 길의 후방 경계. 시간·비용·발판·지시·목격자를 따로 확인한다.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
function ambush(){
  const foe=D.enemySpec('goblin',12,{x:5,y:8,grp:'r2r'});
  const m=new D.Sim({map:Array(11).fill('...........'),waves:[{t:20,units:[foe],r2:'rear',n:2}],seed:55,mode:'scn'});
  const base={role:'cmd',side:'ally',x:5,y:2,mt:'foot',hp:100,mp:100,spd:10,mv:1,rng:[1,1],cls:'inf',name:'빛나'};
  const u=m.add({...base,id:'c1'}),a=m.add({...base,id:'c2',name:'별이',cls:'arc',rng:[1,3],atkKind:'arrow',x:6});
  m.r2={p:1};D.rearStart(m);
  A.equal(D.rearRead(m),null);
  m.t=14;A.equal(D.rearRead(m).soon,6);A.ok(D.rearCall(m,false));A.ok(!D.rearCall(m,false));
  A.ok(D.rearCall(m,true));A.ok(!m.rear.queued);A.ok(D.rearCall(m,false));
  m.moveTo(u,5,3);m.t=20;m.nextWave();
  const v=m.foes(u)[0];A.equal(D.rearRead(m).range,5);A.equal(m.rear.line.c1.y,3);
  return {m,u,a,v};
}
{
  const {m,u,a,v}=ambush();
  const c=m.stepCost(u,4*m.w+5), start=u.gauge;
  A.ok(c>0);A.ok(D.rearStep(m,u,v,[v]));A.equal(u.gauge,start-c);A.equal(u.y,4);
  D.rearStep(m,u,v,[v]);A.equal(u.y,5);
  D.rearStep(m,u,v,[v]);A.equal(u.y,5);A.equal(m.rear.line.c1.steps,2);
  m.moveTo(a,6,4);m.rear.line.c2.y=4;
  D.rearStep(m,a,v,[v]);A.equal(a.y,4);
  m.kind[5*m.w+6]='hill';
  D.rearStep(m,a,v,[v]);A.equal(a.y,5);A.equal(m.reach(a),4);
  A.equal(D.rearStep(m,a,v,[v]),false);
  D.rearHit(m,u,v,{v:0});D.rearHit(m,a,v,{v:7,type:'reflect'});A.ok(!m.rear.first);
  D.rearHit(m,u,v,{v:12});D.rearHit(m,a,v,{v:9});A.equal(m.rear.first.id,'c1');A.equal(m.rear.second.id,'c2');
  A.ok(D.rearCall(m,true));A.equal(D.rearStep(m,u,v,[v]),false);
  A.ok(D.rearCall(m,false));m.t=41;A.equal(D.rearStep(m,u,v,[v]),false);
  v.dead=true;A.equal(D.rearRead(m),null);
}
for(const flag of [{auto:false},{rsv:'bash'},{rsvU:true},{order:{t:'move'}},{dead:true},{casting:1},{holdT:25},{leash:{r:1}},{evadeAim:'u1'}]){
  const {m,u,v}=ambush();Object.assign(u,flag);
  A.equal(D.rearStep(m,u,v,[v]),false);A.equal(u.y,3);
}
for(const bad of ['red','lava','trap','wall','empty']){
  const {m,u,v}=ambush(),k=4*m.w+5;
  if(bad==='red')m.dz.ally[k]=1;
  if(bad==='lava')m.kind[k]='lava';
  if(bad==='trap')m.hz.push({side:'enemy',x:5,y:4,t:3});
  if(bad==='wall')m.cst.forEach(row=>{row[k]=0;});
  if(bad==='empty')u.gauge=0;
  const g=u.gauge;D.rearStep(m,u,v,[v]);A.equal(u.y,3);A.equal(u.gauge,g);
}
{
  const {m,u,v}=ambush();const o={t:'attack',tid:v.id};m.setOrder(u.id,o);
  A.equal(m.rear.line.c1,undefined);A.equal(u.order,o);A.ok(m.rear.line.c2);
  m.result='win';A.equal(D.rearRead(m),null);A.ok(!D.rearCall(m,false));
}
const s=D.newSave('해밀','inf');s.eg={gen:2,on:1,c:{}};s.r2={g:2,c:{}};
for(let i=1;i<=32;i++)s.cleared[i]=1;
let active=0;
for(const id of D.R2.order){
  for(const g of [1,2]){
    const sc=g===1?D.scn(id):D.egScn(id,2,s),b=D.buildScenario(sc,3,'inf');
    const m=new D.Sim({map:b.map,units:b.units,waves:b.waves,mode:'scn',seed:19});
    const before=JSON.stringify(s);
    D.r2Arm(m,s,sc);
    A.equal(!!m.rear,g===2 && id!==17 && id!==32);
    if(m.rear)active++;
    A.equal(before,JSON.stringify(s));
  }
}
A.equal(active,30);
console.log('PASS 30 ambushes, 34 exclusions, 9 orders, 5 blocked steps, hill, costs, witnesses, cancel and expiry');
