// 떡이 닿은 적, 느려진 발, 방어가 오른 아군을 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'katakuri'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','batch','stronger','same','cancel','cut','absorb','walk','lost','dispel','remote','dead','reset','result','replace','expire']){
        const id=D.wiUlt('katakuri',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('pike',D.WI.katakuri,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        const friends=m.live('ally'),pal=friends.find(o=>o!==u),foe=foes[0];
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='stronger')pal.buffs.def={p:105,t:16};
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=224;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].dough,w=v.vu[u.id],steps=v.skfx.filter(o=>o.a===a),n=big?9:6;
        const trace=o=>M.worn(v,v.vu[o.id],o.side===u.side?'plate':'snare');
        check(a.big===big&&!a.beats.length&&steps.length===2&&D.SKFX[id].motion&&!trace(u),'시전 직후');
        check(a.times.length===n&&e.dur===(big?2.57:1.456),'길이');
        function picture(fn,visible){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===visible,'그림 '+m.t);
          return cv.toDataURL();
        }
        const frame=()=>picture(()=>{
          for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        },!a.cut);
        const first=frame(),hits=[],granted=new Set(),slow=new Set();let beats=0;
        for(let i=1;i<=83;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===19)u.dead=true;
          if((mode==='walk'||mode==='remote')&&i===17){
            const o=mode==='walk'?foe:pal,b=v.vu[o.id];m.moveTo(o,1,1);b.x=b.tx=o.x;b.y=b.ty=o.y;
          }
          const dt=i===1&&mode==='batch'?2.67:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='same'&&ev.some(e=>e.t==='buff'&&e.s==='def')){
            pal.buffs.def={p:pal.buffs.def.p,t:6};
            ev.push({t:'atk',id:pal.id,tx:u.x+1,ty:u.y},{t:'buff',id:pal.id,s:'def',p:pal.buffs.def.p});
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse')){
              const time=a.times[beats++];check(time<=m.t+1e-6&&m.t-time<dt+1e-6,'박자 '+beats);
            }
            if(e.t==='hit'&&e.by===u.id&&e.type!=='reflect'&&e.v>0)hits.push(e.id);
            if(e.t==='status'&&e.s==='slow')slow.add(e.id);
            if(e.t==='buff'&&e.s==='def'&&!(e.id===pal.id&&mode==='same'))granted.add(e.id);
          }
          check(a.beats.length===beats&&a.beats.flatMap(b=>b.hits.map(o=>o.id)).join()===hits.join(),'실제 명중');
          for(const o of friends){
            const r=trace(o);
            check(!!r===granted.has(o.id),'방어 강화 '+o.id);
            if(r)check(r.buff===o.buffs.def&&r.buff.p===(big?30:20)&&r.buff.t===(big?14:12),'방어 수치');
          }
          for(const o of foes){
            const r=trace(o);check(!!r===slow.has(o.id),'느려진 발 '+o.id);
            if(r)check(o.st.slow.t===(big?10:8),'둔화 시간');
          }
          if(a.cut)check(!v.ultDim&&!v.scenes.length&&!w.cast&&a.end==null,'중단 뒤');
          if(i===1||ev.some(e=>e.qid===q)){
            const pic=frame();
            if(i===1&&v.calmN)check(pic===first,'움직임 줄이기');
          }
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk,'마지막 시각');
            if(mode==='full'&&big){const p=v.scenes[0];picture(()=>p.motion(g,p,.35,v),true);}
          }
        }
        const cut=mode==='cut'||mode==='cancel';
        check(a.cut===cut&&(cut?beats<n:beats===n),'타수');
        if(mode==='full')check(hits.length===5*n&&granted.size===3&&slow.size===5,'다섯 명');
        if(mode==='absorb')check(!hits.length,'흡수');
        if(mode==='walk')check(!trace(foe),'피한 발');
        if(mode==='remote')check(!trace(pal),'멀어진 동료');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'정리');
        if(trace(pal)&&trace(foe)){
          const b=v.vu[pal.id],draw=(o,step,pose='')=>picture(()=>M.drawTraces(g,v.vu[o.id],v,88,72,'',pose,step,3),true);
          const idle=draw(pal,0);
          for(const o of [pal,foe]){
            check((draw(o,1)===draw(o,2))===v.calmN,'걸음');
            o.veil=true;check(!trace(o),'숨음');o.veil=false;check(trace(o),'복귀');
          }
          v.handle([{t:'atk',id:pal.id,tx:pal.x,ty:pal.y-1}]);b.lunge.t=.48;
          check((draw(pal,0)===idle)===v.calmN&&draw(pal,0,'hit')!==idle,'평타와 방어');
          if(mode==='dispel'){delete pal.buffs.def;delete foe.st.slow;}
          else if(mode==='dead'){pal.dead=true;foe.dead=true;}
          else if(mode==='lost'){b.gone=true;v.vu[foe.id].gone=true;}
          else if(mode==='result')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='expire'){pal.buffs.def.t=0;foe.st.slow.t=0;}
          else{pal.buffs.def={...pal.buffs.def};foe.st.slow={...foe.st.slow};}
          check(!trace(pal)&&!trace(foe),'떡 풀기');
          if(mode!=='result'&&mode!=='reset')check(trace(u),'다른 이의 떡');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','떡의 모양, 방어와 둔화, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'katakuri',[5,9,11,15,19,23,27,31,38],(mark,labels)=>{
    if(mark===38)L.assert(labels[0].includes('6타씩')&&labels[1].includes('9타씩'),'타수');
  });
};
