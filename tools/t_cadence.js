// 실제 발동한 마지막 한 조각만 따로 그린다. 이름은 달라도 같은 장면이 나오는 일을 잡는다.
'use strict';
module.exports=async(p,shot,L)=>{
 const A=L.assert;
 await p.waitForSelector('#btnNew');
 const report=await p.evaluate(()=>{
  const D=DS,X=D.skfx,cv=document.createElement('canvas'),g=cv.getContext('2d'),v=new D.View(cv);
  const titles=new Set(),pairs=new Set(),frames=new Map(),dupes=[],total={},signals={},before=JSON.stringify(D.G.save);let own=0;
  cv.width=176;cv.height=144;v.onScreen=()=>true;v.sfx=()=>{};
  for(const w of D.WI_LIST){
   const id=w.id,sid=D.wiUlt(id,true),sk=D.SKILLS[sid],r=D.skillSample(w.cls,w,sid,true),m=r.sim;
   if(!v.map)v.setScene(m,{rows:r.rows,theme:'grass',seed:61,pois:[],decor:[]});
   v.skReset();v.sim=m;v.vu={};v.parts=[];v.rings=[];v.shapes=[];v.lights=[];
   m.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));
   m.drain();v.skClock();
   if(!r.cast())throw Error('시전 '+id);
   let fx;
   for(let i=0;i<=100;i++){
    if(i){m.t+=1/30;m.seqTick(1/30);}
    v.skClock();
    for(const e of m.drain()){
     if(e.t==='skill' && e.sk===sid)v.skSkill(e,v.vu[e.id],m.byId[e.id]);
     if(e.t==='ride'||e.t==='mend')v.handle1(e,m);
     if(e.t==='beat'||e.t==='mark'||e.t==='seqEnd')v.skEv(e);
    }
    v.skFrame(1/30);
    const a=v.skfx.find(o=>o.k==='aw_motion');
    if(!a || a.t<0)continue;
    fx=a;break;
   }
   if(D.SKFX[sid].own){if(fx)throw Error('명품에 겹친 끝동작 '+id);own++;total[w.cls]=(total[w.cls]||0)+1;continue;}      // 7.4.0 명품 필살기(ultfx.js)는 제 마무리를 쓴다
   if(!fx)throw Error('끝동작 '+id);
   const t=D.awakeMotion(sk), key=fx.move?fx.move.path+'/'+fx.move.prop:fx.form;
   if(!t || titles.has(t) || pairs.has(key))throw Error('중복 '+id+' '+t+' '+key);
   titles.add(t);pairs.add(key);total[w.cls]=(total[w.cls]||0)+1;
   if(['heojun','janggeum','nightingale','narae','honggildong'].includes(id))signals[id]=fx.lit||fx.links.length;
   const strip=[.22,.5,.72].map(f=>{
    const part={...fx,t:f*fx.dur};
    g.clearRect(0,0,176,144);
    X.KINDS.aw_motion.draw(g,part,f,part.t,v,fx.x*16+8,fx.y*16+8);
    if(g.globalAlpha!==1)throw Error('투명도 '+id);
    return cv.toDataURL();
   }).join('/');
   if(frames.has(strip))dupes.push([id,frames.get(strip)]);
   frames.set(strip,id);
  }
  v.map=null;
  return {total,own,n:frames.size,count:titles.size,dupes,signals,same:before===JSON.stringify(D.G.save),err:X.stat.err};
 });
 console.log(JSON.stringify(report));
 A(!report.err && report.same && report.count+report.own>=390 && report.count===report.n && !report.dupes.length,'위인마다 다른 세 장면과 도감 설명');
 A(Object.keys(report.total).length===10 && Object.values(report.total).every(n=>n>=39),'열 병과 모두 확인');
 const a=report.signals;
 const sig=(id,v)=>a[id]===undefined||String(a[id])===v;      // 명품 필살기로 바뀐 사람은 제 마무리를 쓴다
 A(sig('heojun','2') && sig('janggeum','2') && sig('nightingale','4,3') && sig('narae','4') && sig('honggildong','5'),'실제로 기술이 닿은 자리');
};
