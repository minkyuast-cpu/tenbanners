// 발동시킨 기술의 실제 사건을 화면에 건다. 시전과 마지막 박자에 두 번 겹쳐 나오지 않는지 확인.
'use strict';
module.exports=async(p,shot,L)=>{
 const ev=(f,a)=>p.evaluate(f,a), A=L.assert;
 await p.waitForSelector('#btnNew');
 const report=await ev(()=>{
  const D=DS,X=D.skfx,bad=[],forms={},cv=document.createElement('canvas');
  const init=JSON.stringify([D.G.save,localStorage]),errors=X.stat.err;
  cv.width=352;cv.height=288;
  const v=new D.View(cv),cache=new Map(),g=cv.getContext('2d');
  v.onScreen=()=>true;v.sfx=()=>{};
  function check(w,up,cancel=false,formation=true){
   const sid=D.wiUlt(w.id,up),s=D.SKILLS[sid],r=D.skillSample(w.cls,w,sid,formation),m=r.sim;
   if(!v.map)v.setScene(m,{rows:r.rows,theme:'grass',seed:61,pois:[],decor:[]});
   v.skReset();v.sim=m;v.vu={};v.parts=[];v.rings=[];v.shapes=[];v.lights=[];
   m.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));
   m.drain();v.skClock();
   if (!r.cast()) {bad.push(sid+' cast');return;}
   const seen=new Set(), u=m.byId[m.heroId];
   let last=false,ride;
   for(let i=0;i<=90;i++){
    if(i===1 && cancel)u.dead=true;
    if(i){m.t+=1/30;m.seqTick(1/30);}
    v.skClock();
    for(const e of m.drain()){
     if(e.t==='skill' && e.sk===sid){v.skSkill(e,v.vu[e.id],u);if(!e.qid)last=true;}
     if(e.t==='ride'){ride=e;v.handle1(e,m);}
     if(e.t==='beat'||e.t==='mark'||e.t==='seqEnd'){v.skEv(e);if(e.last)last=true;}
    }
    v.skFrame(1/30);
    for(const fx of v.skfx.filter(o=>o.k==='aw_motion')){
     seen.add(fx);
     if(cancel && i>0)bad.push(sid+' cancel');
     if(!last && fx.t>fx.wind+.001)bad.push(sid+' early');
     if(!cache.has(fx.form))cache.set(fx.form,fx);
    }
   }
   if(cancel)return;
   if(D.SKFX[sid].own){if(ride)forms['ride_'+ride.kind]=forms['ride_'+ride.kind]||1;if(seen.size||(!last&&!D.SKILLS[sid].sk2))bad.push(sid+' own '+[seen.size,last]);return;}      // sk2 의 긴 박자(3초 넘는 것)는 이 시험의 시간 안에 끝나지 않는다. 공용 마무리가 얹히지 않는지만 본다
   //      // 7.4.0 명품 필살기는 공용 마무리를 얹지 않는다
   if(seen.size!==+up || !!D.awakeMotion(s)!==up || !last || v.skfx.some(o=>o.k==='aw_motion'))bad.push(sid+' '+[seen.size,last]);
   if(up && seen.size){
    const fx=[...seen][0],k=fx.form;
    if(ride && (k!=='ride_'+ride.kind || (ride.kind==='save' && (fx.x!==ride.from[0]||fx.y!==ride.from[1]))))bad.push(sid+' route');
    if(!ride && fx.route)bad.push(sid+' line');
    if(formation)forms[k]=(forms[k]||0)+1;
   }
  }
  for (const w of D.WI_LIST) {check(w,false);check(w,true);}
  for(const w of D.WI_LIST)if(D.SKILLS[D.wiUlt(w.id,true)].ride)check(w,true,false,false);
  check(D.WI.nol,true,true); check(D.WI.musashi,true,true);
  let most=0,count=0;
  // 도트 소품은 작은 캔버스에 한 번 그려 재사용한다. 합성할 때의 그리기와 선도 같은 예산에 넣는다.
  const fill=g.fillRect,blit=g.drawImage,stroke=g.stroke;
  g.drawImage=function(...a){if(!a.slice(1).every(Number.isFinite))throw Error('소품 좌표 오류');blit.apply(this,a);count++;};
  g.stroke=function(...a){stroke.apply(this,a);count++;};
  g.fillRect=function(...a){
   if(!a.every(Number.isFinite))throw Error('좌표 오류');
   fill.apply(this,a);count++;
  };
  for(const [k,fx] of cache){
   for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2])for(const mode of [0,1,2]){
    const o={...fx,angle,sign:Math.cos(angle)<-.01?-1:1,light:mode===1,still:mode===2};
    let first;
    for(let i=1;i<24;i++){
     count=0;o.t=o.dur*i/24;
     if(o.still)g.clearRect(0,0,352,288);
     X.KINDS.aw_motion.draw(g,o,i/24,o.t,v,88,74);
     most=Math.max(count,most);
     if((!count && i===12)||g.globalAlpha!==1)bad.push(k+' alpha');
     if(o.still && i===3) first=cv.toDataURL();
     if(o.still && i===16 && cv.toDataURL()!==first)bad.push(k+' motion');
    }
   }
  }
  v.map=null;g.fillRect=fill;g.drawImage=blit;g.stroke=stroke;
  return {bad:bad.slice(0,14),forms,own:D.WI_LIST.reduce((n,w)=>n+[false,true].filter(up=>D.SKFX[D.wiUlt(w.id,up)]?.own).length,0),n:D.WI_LIST.length,err:X.stat.err-errors,same:init===JSON.stringify([D.G.save,localStorage]),most};
 });
 console.log(JSON.stringify(report));
 A(report.n>=390 && report.err===0 && !report.bad.length && report.same,'위인 전체의 기본과 각성, 중단, 저장 보존');
 A(['save','net','turn','split','bait'].every(k=>report.forms['ride_'+k]),'다섯 전법에 맞는 끝동작');
 A(report.own===780 && report.most<=100,'390명 모두 기본과 각성에 제 필살기가 있고, 공용 끝동작이 섞이지 않는다 '+report.own);      // 8.0.0
};
