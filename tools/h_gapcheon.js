// node tools/h_gapcheon.js — 같은 칸을 직접 걸을 때와 건넘 표지를 누를 때의 비용과 기록.
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
function start(cls,id,extras={}){
  const sv=D.newSave('한가람',cls),sc=D.scn(id);
  const b=D.buildScenario(sc,1,cls),m=new D.Sim({...b,mode:'scn',seed:37});
  const u=m.add({...D.partySpecs(sv)[0],x:b.start[0][0],y:b.start[0][1],auto:false,gauge:100});
  m.leader=u.id;D.gapStart(m,{...sc,...extras});
  return {m,u,sv,way:bridge=>m.gap.bands[0].ways.filter(w=>w.bridge===bridge).map(w=>D.gapPlan(m,u,w)).find(Boolean)};
}
for(let id=1;id<=32;id++)A.equal(!!start('inf',id).m.gap,id===4||id===8||id===30);
for(const x of [{pit:true},{gen:2},{stand:true}])A.ok(!start('inf',4,x).m.gap);
let n=0;
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){
  for(const id of [4,8])for(const bridge of [true,false]){
    const {m,u,sv,way}=start(cls,id),o=way(bridge);
    A.ok(o,cls+'/'+id+'/'+bridge);A.ok(!u.order&&!m.hunt);
    const manual=start(cls,id);
    m.setOrder(u.id,o);
    for(const j of o.path.slice()){
      A.ok(m.adj(u,j));u.gauge=manual.u.gauge=100;
      const cost=m.stepCost(u,j);
      A.ok(m.runOrder(u));A.ok(manual.m.step(manual.u,j));
      A.equal(u.gauge,100-cost);A.equal(u.gauge,manual.u.gauge);
      A.equal(u.y*m.w+u.x,j);
    }
    A.equal(m.runOrder(u),false);A.equal(u.order,null);
    const name=id===4?(bridge?'arch':'river'):'';
    A.equal(m.gap.found,name);A.equal(manual.m.gap.found,name);
    D.gapWin(m,sv,{first:true});A.ok(!sv.gapcheon&&!sv.redBoat);
    m.result='win';D.gapWin(m,sv,{first:false});A.ok(!sv.gapcheon&&!sv.redBoat);
    D.gapWin(m,sv,{first:true});n++;
    if(id===8){
      A.ok(!sv.gapcheon);
      const path=bridge?'tow':'cut';
      A.equal(m.gap.rescue,path);A.equal(manual.m.gap.rescue,path);
      const copy=D.Save.read(JSON.stringify({...sv,gapcheon:{k:D.cycKey(sv),way:'river'}}));
      A.equal(D.dockRescue(copy),path);A.equal(copy.gapcheon.way,'river');
      D.G={save:copy};
      A.equal(D.scn(8).outro[1].parcel,path+'Boat');
      A.match(D.scn(9).intro[0],bridge?/약을 발라/:/그물코/);
      copy.cleared[8]=1;
      const detail=D.storyTrail(copy,8).found;
      A.match(detail,bridge?/다리에서/:/여울에서/);
      A.equal(D.storyTrail(copy,9).before,detail);
      A.ok(detail.length<=62);
      for(const old of [{...copy,runs:{n:1}},{...copy,eg:{gen:2}},{...copy,redBoat:null}]){
        D.G.save=old;A.equal(D.dockRescue(old),'');
        A.equal(D.scn(8).outro[1].parcel,'lastBoat');
        A.doesNotMatch(D.scn(9).intro[0],/그물코|약을 발라/);
        A.notEqual(D.storyTrail(old,8).found,detail);
      }
      D.G=null;
      continue;
    }
    const read=D.Save.read(JSON.stringify(sv));A.deepEqual(read.gapcheon,{k:D.cycKey(read),way:name});
    D.G={save:read};
    const text=(id,key)=>D.scn(id)[key].map(l=>l.t||l).join(' ');
    A.match(text(4,'outro'),bridge?/눈금/:/발바닥/);
    A.match(text(14,'intro'),bridge?/발꿈치/:/발가락/);
    A.match(text(28,'outro'),bridge?/발꿈치/:/지난여름/);
    for(const old of [{...read,runs:{n:1}},{...read,eg:{gen:2}}]){
      D.G.save=old;A.doesNotMatch(text(4,'outro'),/눈금|발바닥/);
    }
    D.G=null;
  }
}
for(const cond of ['target','here','leader','leash','block','hazard','cancel']){
  const {m,u,way}=start('inf',4),o=way(true),j=o.path[0];
  m.setOrder(u.id,o);
  if(cond==='target')m.dz.ally[j]=1;
  if(cond==='here')m.dz.ally[u.y*m.w+u.x]=1;
  if(cond==='leader')m.leader=null;
  if(cond==='leash')u.leash={x:u.x,y:u.y,r:1};
  if(cond==='hazard')m.hz.push({side:'enemy',x:j%m.w,y:Math.floor(j/m.w),t:1});
  if(cond==='block'){m.block=m.block||{};m.block[j]=1;}
  if(cond==='cancel')m.setOrder(u.id,null);else A.equal(m.runOrder(u),false,cond);
  A.equal(u.order,null);A.ok(!m.gap.found&&!m.hunt);
}
// 여울 한가운데서 두 칸 밀려난 뒤에도 원래 여울을 밟는다. 새 위험은 되짚기보다 우선한다.
for(const hazard of [false,true]){
  const {m,u}=start('inf',4);
  const w=m.gap.bands[0].ways.find(w=>w.x===10),o=D.gapPlan(m,u,w);
  m.setOrder(u.id,o);
  while(u.y>26 && u.order){u.gauge=100;A.ok(m.runOrder(u));}
  A.equal(u.y,26);
  m.occ[u.y*m.w+u.x]=null;u.y+=2;m.occ[u.y*m.w+u.x]=u;
  const j=27*m.w+10;
  if(hazard)m.dz.ally[j]=1;
  u.gauge=100;const cost=m.stepCost(u,j);
  A.equal(m.runOrder(u),!hazard);
  if(hazard){A.ok(!u.order&&!m.gap.found);continue;}
  A.equal(u.y,27);A.equal(u.x,10);A.equal(u.gauge,100-cost);
  while(o.path.length){u.gauge=100;A.ok(m.runOrder(u));}
  A.equal(m.gap.found,'river');
}
const sv=D.newSave('한가람','inf');
for(const x of [null,{},'arch',[],{k:'g1r0',way:'unknown'},{k:'abc',way:'river'}]){
  const read=D.Save.read(JSON.stringify({...sv,gapcheon:x}));A.ok(!read.gapcheon);
}
for(const x of [null,{},'tow',[],{k:'g1r0',way:'river'},{k:'abc',way:'cut'}]){
  A.ok(!D.Save.read(JSON.stringify({...sv,redBoat:x})).redBoat);
}
{
  const {m,u,sv,way}=start('inf',8),o=way(false);
  m.setOrder(u.id,o);
  u.gauge=100;A.ok(m.runOrder(u));m.setOrder(u.id,null);
  m.result='win';D.gapWin(m,sv,{first:true});A.ok(!sv.redBoat);
  m.gap.rescue='cut';m.result='lose';D.gapWin(m,sv,{first:true});A.ok(!sv.redBoat);
  m.result='win';D.gapWin(m,sv,{first:true});
  m.gap.rescue='tow';D.gapWin(m,sv,{first:false});A.equal(D.dockRescue(sv),'cut');
}
A.equal(D.scn(8).name,'대청호 부두');
A.equal(D.ZONES.haemil.name,'전민동');A.equal(D.scn(4).name,'엑스포다리');
console.log('PASS',n,'건널목 · 비용 · 중단 7가지 · 이전 저장 · 4, 8, 9, 14, 28화 두 갈래');
