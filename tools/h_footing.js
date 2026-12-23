// 적을 짚은 첫 평타와 같은 부대의 보통 공격. 지형, 장비, 판정, 명령 취소를 함께 본다.
'use strict';
const A=require('node:assert/strict'),D=require('./load')();
function stage(cls,slot,team,tiles={}){
  const save=D.newSave('다솜',cls), c=save.chars[save.hero];
  if(slot)c[D.gear(slot).slot]=slot;
  const spec=D.partySpecs(save)[0],map=Array.from({length:15},(_,y)=>Array.from({length:15},(_,x)=>tiles[x+','+y]||'.').join(''));
  const s=new D.Sim({map,mode:'scn',seed:193});
  const u=s.add({...spec,x:5,y:9,auto:false,gauge:100});
  s.leader=u.id;s.combat=true;u.busy=0;
  const friend=team && s.add({...spec,id:'friend',x:5,y:7,hero:false,fx:null});
  function foe(id,x,y,w=1,h=1){
    return s.add({...spec,fx:null,id,role:'mon',side:'enemy',x,y,fw:w,fh:h,hp:20000,mhp:20000,hero:false});
  }
  function pick(v,manual=true){
    const o={t:'attack',tid:v.id};if(manual)o.footing=true;
    s.setOrder(u.id,o);
  }
  function doOne(){
    u.gauge=100;u.busy=0;s.runOrder(u);s.t+=.3;
    return [u.x,u.y,Math.round((100-u.gauge)*10)/10];
  }
  return {s,u,friend,foe,pick,doOne};
}
function read(s,u,v){
  const snapshot=()=>JSON.stringify([u.order,u.gauge,u.x,u.y,u.hp,s.t,s.ev,s.stamp,s.dz,s.occ.map(v=>v&&v.id)]);
  const before=snapshot(),r=s.rand; s.rand=()=>{throw Error('미리 보기에서 주사위');};
  const p=D.footPlan(s,u,v);A.deepEqual(D.footPlan(s,u,v),p);A.equal(snapshot(),before);s.rand=r;
  return p;
}
for(const gear of ['bow.pierce','bow.scale','bow.A'])for(const manual of [false,true]){
  const {s,u,foe,pick,doOne}=stage('arc',gear);
  const v=foe('front',7,6),b=foe('back',8,6);
  pick(v,manual);const p=read(s,u,v), bend=manual&&gear!=='bow.A';
  A.equal(!!p,gear!=='bow.A');if(p)A.equal(p.other,b.id);
  A.deepEqual(doOne(),bend?[5,8,12]:[6,9,12]);A.equal(b.hp,b.mhp);
  A.equal(doOne()[2],40);
  const hits=s.ev.filter(e=>e.t==='hit');
  A.equal(hits.length,bend?2:1);
  if(bend){
    A.equal(hits[0].foot.k,'pierce');A.equal(hits[0].foot.extra,hits[1].v);
    A.equal(hits[1].v,Math.max(1,Math.round(hits[0].v*u.fx.pierce)));
    A.deepEqual(hits[1].through,{x:v.x,y:v.y});
  }
  doOne();A.equal(s.ev.filter(e=>e.foot).length,bend?1:0);
}
for(const [gear,t] of [['heavy.bargan','cover'],['heavy.wall','lone'],['lance.dawn','banner']]){
  const {s,u,foe,friend,pick,doOne}=stage('inf',gear,true),v=foe('front',6,8);
  pick(v);const p=read(s,u,v);A.equal(p.k,t);A.equal(p.other,t==='lone'?undefined:friend.id);
  A.deepEqual(doOne(),t==='lone'?[6,9,12]:[5,8,12]);
  doOne();A.equal(s.ev.find(e=>e.foot).foot.k,t);
  if(t==='lone')A.ok(s.alone(u));
  if(t==='cover'){
    s.rand=()=>0.5;const near=s.calc(v,friend,7);s.moveTo(u,6,9);
    const far=s.calc(v,friend,7);A.ok(Math.abs(near-.88*far)<=1);
    A.ok(s.ev.some(e=>e.t==='gearfx'&&e.k==='cover'&&e.tid===friend.id));
  }
}
for(const manual of [false,true]){
  const {s,u,foe,pick,doOne}=stage('arc','bow.A',false,{'6,9':'h'}),v=foe('front',7,5);
  pick(v,manual);A.equal(read(s,u,v).k,'hill');
  if(manual)A.deepEqual(doOne(),[6,9,19.2]);
  else {A.deepEqual(doOne(),[5,8,12]);A.deepEqual(doOne(),[6,8,12]);}
  A.equal(doOne()[2],40); A.equal(s.reach(u),manual?5:4);
}
for(const cls of ['mar','inf']){
  const {s,u,foe,pick,doOne}=stage(cls,null,false,{'5,8':'~'}),v=foe('front',6,8);
  pick(v); A.equal(!!read(s,u,v),cls==='mar');
  A.deepEqual(doOne(),cls==='mar'?[5,8,8.4]:[6,9,12]);
}
for(const why of ['움직임','옆으로','벽','붉은 칸','불길','사슬','숨김','가로막음','게이지','결투','원정','쓰러짐','자동','비싼 칸','회피']){
  const {s,u,foe,pick,doOne}=stage('arc','bow.pierce',false,why==='비싼 칸'?{'5,8':'f'}:{});
  const v=foe('front',7,6),b=foe('back',8,6),j=8*s.w+5;
  pick(v);if(why!=='비싼 칸')A.equal(read(s,u,v).k,'pierce');
  if(why==='움직임')s.moveTo(b,9,4);
  if(why==='옆으로')s.setOrder(u.id,{t:'move',x:6,y:9});
  if(why==='벽'){s.block=[];s.block[j]=1;}
  if(why==='붉은 칸')s.dz.ally[j]=1;
  if(why==='불길')s.hz.push({x:5,y:8,t:1,side:'enemy'});
  if(why==='사슬')u.leash={x:5,y:9,r:1};
  if(why==='숨김')b.veil=true;
  if(why==='가로막음')foe('wall',5,8);
  if(why==='결투')s.mode='arena';
  if(why==='원정')s.expRound=1;
  if(why==='쓰러짐')b.dead=true;
  if(why==='자동')pick(v,false);
  if(why==='게이지'){u.gauge=0;s.runOrder(u);A.equal(u.gauge,0);A.equal(u.y,9);continue;}
  if(why==='회피'){v.fx={eva:1};s.rand=()=>0;doOne();doOne();A.equal(s.ev.some(e=>e.foot),false);continue;}
  if(!['옆으로','자동'].includes(why))A.equal(read(s,u,v),null,why);
  doOne();A.notEqual(u.y,8,why);A.ok(!s.ev.some(e=>e.foot));
}
// 큰 적의 네 모서리, 비스듬한 사격, 아군을 사이에 둔 두 번째 칸까지. 변경 전과 같은 칸을 맞혀야 한다.
let n=0;
for(const width of [1,2,3])for(let x=1;x<13;x++)for(let y=1;y<13;y++)for(const gap of [1,2,3]){
  const {s,u,foe}=stage('arc','bow.pierce'),v=foe('front',6,6,width,width);
  if(!D.fpTile(x,y,v))continue;
  const edge=D.fpNear(v,x,y),a=edge.x-x,b=edge.y-y;
  const dx=Math.abs(a)>=Math.abs(b)?Math.sign(a):0,dy=dx?0:Math.sign(b);
  const bx=edge.x+dx*gap,by=edge.y+dy*gap;
  if(!D.fpTile(bx,by,v)||s.occ[by*s.w+bx])continue;
  const w=foe('back',bx,by);
  A.equal(s.pierceAt(u,x,y,edge,v)?.unit,gap<=2?w:undefined);n++;
}
console.log('PASS',n,'각도, 활 두 종류, 고지와 여울, 엄호와 홀로서기, 깃발, 취소와 원래 명령');
