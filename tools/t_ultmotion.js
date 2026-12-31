// 같은 사용 사건으로 손짓과 후속 동작을 따로 재생한다. 기본기, 미완료, 취소에서는 후속 그림이 없어야 한다.
'use strict';
module.exports=async function(p,shot,L){
  await L.newGame(p,{cls:'inf',hero:'seongdol'});await L.closeAll(p);
  const progress=require('../docs/ultimate-progress.json');
  L.assert(new Set(progress.map(w=>w.id)).size===progress.length,'개별 작업 중복 없음');
  const result=await p.evaluate(({inherit,progress})=>{
    const D=DS,M=D.ultMotion,A=D.direction,sk2=D.sk2?D.sk2.HERO:{},heroes=Object.values(D.WI).filter(w=>!sk2[w.id]),save=JSON.stringify(D.G.save),err=D.skfx.stat.err;
    const cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=192;cv.height=160;v.onScreen=()=>true;v.sfx=()=>{};
    const bad=[],draws=new Set(),pictures=new Set(),counts={};let shown=0,seq=0,solo=0;
    function paint(p,f){
      const t=p.t;p.t=p.before+p.span*f;
      g.clearRect(0,0,192,160);
      M.draw(v,g,0);M.draw(v,g,1);p.t=t;
      if(!g.getTransform().isIdentity||g.globalAlpha!==1)throw Error('state '+p.sk);
      const pixels=g.getImageData(0,0,192,160).data;let sum=0;
      for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
      return sum;
    }
    for(const w of heroes){
      let basic;
      for(const aw of [false,true]){
        const base=D.wiUlt(w.id,aw),key=inherit?D.ascUltSk(base):base,sample=D.skillSample(w.cls,w,key,true),sim=sample.sim;
        if(!v.map)v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
        v.sim=sim;v.skReset();v.time=0;v.spd=1;v.lite=v.calmN=v.lowFx=false;v.fxK=1;v.vu={};
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));
        sim.drain();v.skClock();if(!sample.cast())throw Error('cast '+key);
        const start=sim.drain();v.handle(start);
        const s=v.scenes[0];
        if(!s||!s.hands||!M.hand(v,v.vu[s.caster])){bad.push(key+' hands');continue;}
        if(!aw){
          basic=s.hands.join();
          if(s.motion||s.first||paint(s,.6))bad.push(key+' early');
          continue;
        }
        if(!s.motion||s.hands.join()===basic||s.first>=s.dur||!Number.isFinite(s.span+s.before)) {
          bad.push(key+' data');continue;
        }
        draws.add(s.motion);counts[s.kind]=(counts[s.kind]||0)+1;
        if(s.qid){
          seq++;
          if(paint(s,.47))bad.push(key+' before hit');
          for(let i=0;i<Math.ceil(s.stop/.04)+5&&!s.landed;i++){
            sim.t+=.04;v.time+=.04;sim.seqTick(.04);v.skClock();v.handle(sim.drain());v.skFrame(.04);
          }
          if(!s.landed)bad.push(key+' no last beat');
        }
        A.draw(v,g,0);A.draw(v,g,1);
        if(paint(s,-.05)||paint(s,1.05))bad.push(key+' times');
        const frames=[.28,.51,.72].map(f=>paint(s,f));
        if(new Set(frames.filter(Boolean)).size<2)bad.push(key+' invisible '+frames.join());
        else shown++;
        if(M.solo[w.id]){
          solo++;pictures.add(frames.join());
          if(!D.SKFX[base].motion||D.SKFX[base].motion!==D.awakeMotion(D.SKILLS[base]))bad.push(key+' dex');
        }
        for(const flag of ['calmN','lowFx','lite']){v[flag]=true;if(paint(s,.51))bad.push(key+' '+flag);v[flag]=false;}
        // 같은 순간에 판이 끝나 그림 시계가 멎어도 마지막 자세와 가호가 남지 않는다.
        for(const result of ['win','lose']){
          const stopped={scenes:v.scenes.slice(),blessings:v.blessings.slice(),sim:{result},vu:v.vu};
          A.tick(stopped,0);
          if(stopped.scenes.length||stopped.blessings.length)bad.push(key+' '+result+' afterimage');
        }
        if(w.id==='bitna'){
          v.skillPreview=true;v.lowFx=v.lite=true;
          A.tick(v,0);
          if(!paint(s,.7))bad.push(key+' interrupted preview');
          v.fxK=.55;
          A.tick(v,0);
          if(v.scenes.length||paint(s,.7))bad.push(key+' manual lite');
          v.skillPreview=false;v.lowFx=v.lite=false;v.fxK=1;
        }
        s.struck=false;A.tick(v,s.dur+.04);if(v.scenes.length)bad.push(key+' expired');
        if(s.qid){
          v.skReset();A.read(v,start);A.read(v,[{t:'seqEnd',id:s.caster,qid:s.qid,sk:key,cancel:true}]);
          if(v.scenes.length)bad.push(key+' canceled');
        }
      }
    }
    for(const w of progress){
      if(!D.WI[w.id]||D.WI[w.id].cls!==w.cls||!M.solo[w.id]||!D.NOTES.some(n=>n.ver===w.version))
        bad.push(w.id+' 기록과 기술 불일치');
    }
    return {bad:bad.slice(0,15),sk2:Object.keys(sk2).length,n:heroes.length,shown,seq,counts,solo,draws:draws.size,pictures:pictures.size,
      errors:D.skfx.stat.err-err,stable:save===JSON.stringify(D.G.save)};
  },{inherit:process.env.INHERITED==='1',progress});
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.n===result.shown&&result.n+result.sk2>=390&&result.n>0&&result.seq>0,'기본과 각성, 마지막 타격, 중단, 가벼운 효과');
  L.assert(result.solo>=Math.max(16,progress.length-result.sk2)&&result.pictures===result.solo&&Object.keys(result.counts).length===10&&result.draws>=36,'열 가지 동작과 위인별로 서로 다른 연출');
  L.assert(!result.errors&&result.stable,'그림 오류와 저장 변경 없음');
};
