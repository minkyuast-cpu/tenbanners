// 120조합 × 4단계. 조준 중에는 전투에 손대지 않고 원래 세 기술이 모두 끝나야 표적을 다시 본다.
'use strict';
const D=require('./load')(),A=require('node:assert/strict');
const ring='arc+fly+pike',wall='arc+inf+pike';
function ready(key,l,xy=[[9,6],[10,6],[5,3]]) {
  const us=key.split('+').map((cls,i)=>{
    const c={cls,L:l,id:i+1};D.stdGear(c,D.tierOfL(l));
    return {...D.cmdSpec(c,!i,null),x:4+i,y:6,auto:false};
  });
  for(const [x,y] of xy)us.push({...D.enemySpec('goblin',l,{x,y}),hp:1e7,mhp:1e7});
  const s=new D.Sim({map:Array(14).fill('.'.repeat(20)),units:us,seed:99,inv:{},mode:'scn'});
  s.live("enemy").forEach(v=>v.aggro=true);D.trioArm(s);D.duetStart(s,{id:13});s.combat=true;s.tri.g=100;s.drain();
  return s;
}
function finish(s,o){
  // 밀치거나 당기면 끝난 자리가 달라진다. 효과가 들어가기 전의 적을 남긴다.
  const emit=s.emit;let victims;
  s.emit=function(e){
    if(e.t==='trioFinPre')victims=this.trioVict(e.tiles,this.tri.e.fin,this.tri.st,e).map(v=>v.id);
    return emit.call(this,e);
  };
  A.equal(s.trioFire(o),true);A.equal(s.tri.g,0);
  for(let i=0;i<300&&s.tri.run;i++)s.trioStep(.05);
  A.equal(s.tri.run,null);
  const ev=s.drain(),pre=ev.find(e=>e.t==='trioFinPre'),beats=ev.filter(e=>e.t==='trioBeat');
  A.equal(ev.filter(e=>e.t==='trioPhase').length,3);
  A.equal(ev.filter(e=>e.t==='trio').length,1);A.ok(pre&&beats.length);
  return {pre,beats,victims};
}
const sizes={foe:0,pick:0,other:0};
for(const k of D.trioKeys())for(const [i,l] of [15,45,75,95].entries()){
  const s=ready(k,l),f=s.tri.e.fin,m=D.trioScope(s);
  A.equal(s.tri.st,i+1);
  const foe=s.trioFoes()[2],t={x:foe.x,y:foe.y},before=JSON.stringify(s);
  const q=D.trioSight(s,t);
  A.equal(JSON.stringify(s),before);
  sizes[m||'other']++;
  if(!m){A.equal(q,null);continue;}
  A.ok(q&&q.hits.includes(foe),k);
  A.deepEqual(q.order,m==='pick'?t:{focus:foe.id});
  const {pre,beats,victims}=finish(s,q.order);
  A.deepEqual(pre.tiles,s.trioTiles(f,i+1,pre.x,pre.y,s.byId[pre.by]));
  if(m==='pick')A.deepEqual([pre.x,pre.y],[t.x,t.y]);
  else {A.ok(victims.includes(foe.id),k);A.ok(beats.some(e=>e.ids.includes(foe.id)),k+' 박자');}
}
A.deepEqual(sizes,{foe:284,pick:24,other:172});
// 하나 남은 적을 원래 고리 중심에 두면 처음 세 기술은 맞아도 끝수는 빗나갔다.
let count=0;
for(const k of D.trioKeys().filter(k=>D.TRIO[k].fin.at==='foe'&&D.TRIO[k].fin.area==='ring')){
  for(const l of [15,45,75,95]){
    const s=ready(k,l,[[9,6]]),v=s.trioFoes()[0],f=s.tri.e.fin;
    A.equal(s.trioVict(s.trioTiles(f,s.tri.st,v.x,v.y),f,s.tri.st,v).length,0);
    const {beats}=finish(s,null);
    A.ok(beats.some(e=>!e.pre&&e.ids.includes(v.id)),k+' '+l);
    count++;
  }
}
A.equal(count,20);
for(const k of [wall,ring]){
  for(const why of ['dead','veil','gone','aggro','_invT','far']){
    const s=ready(k,45),v=s.trioFoes()[2],q=D.trioSight(s,v);
    if(why==='far')s.moveTo(v,18,12);
    else v[why]=why==='aggro'?false:why==='_invT'?30:true;
    A.equal(s.trioFire(q.order),'aim');A.equal(s.tri.g,100);A.equal(s.tri.n,0);
  }
  const s=ready(k,45),v=s.trioFoes()[2],q=D.trioSight(s,v);
  A.equal(s.trioFire(q.order),true);v.dead=true;
  for(let i=0;i<300&&s.tri.run;i++)s.trioStep(.05);
  const events=s.drain();A.ok(events.some(e=>e.t==='trioBeat'&&e.ids.length&&!e.ids.includes(v.id)));
  const moved=ready(k,45),f=moved.trioFoes()[2];A.equal(moved.trioFire({focus:f.id}),true);
  moved.moveTo(f,6,1);
  for(let i=0;i<300&&moved.tri.run;i++)moved.trioStep(.05);
  A.ok(moved.drain().some(e=>e.t==='trioBeat'&&e.ids.includes(f.id)));
}
{
  const sc=ready('arc+fly+mag',45),[a,b]=sc.trioFoes();
  b.aggro=false;A.ok(D.trioSight(sc,a).hits.includes(b));b.veil=true;A.ok(!D.trioSight(sc,a).hits.includes(b));
  const s=ready(wall,45);const v=s.trioFoes()[2];v.fw=v.fh=2;
  A.equal(D.trioSight(s,{x:v.x+1,y:v.y+1}).mark,v);
  A.equal(D.trioSight(s,{x:-1,y:0}),null);
  s.tri.g=99;A.equal(D.trioSight(s,v),null);s.tri.g=100;
  for(const mode of ['zone','town','stand','pit']){
    s.mode=mode;A.equal(D.trioScope(s),'');A.equal(D.trioSight(s,v),null);
  }
  s.mode='scn';delete s.duet;A.equal(D.trioScope(s),'');
}
console.log('PASS 120 trios × 4 stages, 20 lone targets, 12 interruptions, retarget, movement and boss footprint');
