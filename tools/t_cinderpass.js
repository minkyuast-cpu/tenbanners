// 불을 옮겨 붙인 곳, 방어가 내려간 시전자, 길에 남은 불은 서로 다른 때에 사라진다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const mode of [
      'first','inherit','move','cancel','break','empty','blocked','immune','batch',
      'lite','low','still','off','switch','replace','drop','death','result','reset'
    ]){
      const base=D.wiUlt('daenerys',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const sample=D.skillSample('fly',D.WI.daenerys,key,true),m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      const check=(ok,s)=>{if(!ok)throw Error([key,mode,s].join(' '));};
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,1,i+1));
      if(mode==='blocked')foes.forEach(o=>o.buffs.shd={p:1e6,t:3});
      if(mode==='immune')foes.forEach(o=>o.fx={...o.fx,immune:{burn:1}});
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:15,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;v.spd=v.k=1;
      v.W=cv.width=208;v.H=cv.height=174;v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.calmN=mode==='still';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(sample.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.furnace,fx=v.skfx.filter(e=>e.a===a),plan=M.beatTimes(c.S);
      const paints=draw=>{
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=px[i]*(i%1031+1);
        return sum;
      };
      const ink=parts=>paints(()=>{for(const p of parts)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const opening=ink(fx);check(!!opening===(mode!=='off')&&a.big===big,'첫 장면');
      const hits=[],burns=[];
      for(let i=1;i<=50;i++){
        if(i===2&&mode==='cancel'||i===20&&mode==='break')u.dead=true;
        if(i===3&&mode==='move')m.moveTo(u,u.x-1,u.y);
        const dt=i===1&&mode==='batch'?2:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid){
            if(mode!=='batch')check(Math.abs(m.t-plan[hits.length])<.051,'시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.type==='magic'&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='burn')burns.push(e.id);
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===4&&!a.cut&&mode!=='batch'&&mode!=='off')check((ink(fx)===opening)===v.calmN,'날개짓');
        if(ev.some(e=>e.last)&&mode!=='off')check(ink(fx),'마지막 불길');
      }
      n++;
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.join()===hits[i].join()),'맞은 사람');
      const actor=v.vu[u.id],floor=v.skfx.filter(p=>p.k==='ashLane');
      if(['cancel','move','break'].includes(mode)){
        check(a.cut&&!a.end&&!ink(fx)&&!floor.length&&!actor.splinter,'중단');
        if(mode==='break')check(burns.length&&M.worn(v,v.vu[burns[0]],'cinder'),'중단 전 화상');
        continue;
      }
      check(a.end&&hits.length===(big?6:4)&&!ink(fx),'타수와 끝동작');
      if(['empty','blocked'].includes(mode))check(!hits.flat().length,'막힘');
      if(mode==='immune')check(!burns.length,'화상 면역');
      check(floor.length===1&&floor[0].row.length===m.hz.length&&m.hz.length===(big?6:5),'불탄 칸');
      if(mode==='off'){check(!ink(floor),'화면 밖');continue;}
      check(ink(floor)&&M.worn(v,actor,'splinter')&&u.buffs.def.p===(big?-25:-35),'불과 방어 약화');
      for(const id of burns)check(M.worn(v,v.vu[id],'cinder'),'화상');
      if(!burns.length)continue;
      const w=v.vu[burns[0]];
      const draw=(o,step)=>paints(()=>M.drawTraces(g,o,v,32,52,'','',step,1));
      check(draw(actor,1)&&draw(w,1),'두 불씨의 모양');
      if(mode==='first')check(draw(actor,1)!==draw(actor,2)&&draw(w,1)!==draw(w,2),'걸음');
      if(mode==='switch')for(const h of m.hz)h.t0++;
      if(mode==='drop')m.hz.length=0;
      if(mode==='replace')for(const h of m.hz)h.by='other';
      if(mode==='result')m.result='win';
      if(mode==='death'){u.dead=true;w.u.dead=true;check(ink(floor),'주인 없이 남은 불');}
      if(mode==='reset')v.skReset();
      if(['switch','drop','replace','result'].includes(mode))check(!ink(floor),'지워진 불길');
      if(['death','result','reset'].includes(mode))check(!M.worn(v,w,'cinder')&&!M.worn(v,actor,'splinter'),'닫기');
      if(mode==='first'){
        w.u.st.burn.t=0;check(!M.worn(v,w,'cinder')&&M.worn(v,actor,'splinter'),'화상 만료');
        u.buffs.def={...u.buffs.def};check(!M.worn(v,actor,'splinter'),'갑옷 교체');
        m.hazTick(big?6:5);check(!ink(floor),'불길 만료');
      }
    }
    return [n,X.stat.err,X.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='38,0,0,true','불길과 비늘, 화상, 중단, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'daenerys',[5,8,11,13,16,18,20,23,26,32],(mark,labels)=>{
    if(mark===32)L.assert(labels[0].includes('4타씩')&&labels[1].includes('6타씩'),'기본 네 타와 각성 여섯 타');
  });
};
