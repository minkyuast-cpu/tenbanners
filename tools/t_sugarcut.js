// 영희의 여섯 발과 달고나를 쪼개는 아홉 번째 타격. 둔화와 표식을 서로 다른 순간에 걷는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'arc',hero:'youngi'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','batch','stronger','immune','cancel','cut','absorb','escape','lost','dispel','hide','dead','reset','result','replace','expire']){
        const id=D.wiUlt('youngi',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('arc',D.WI.youngi,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
        const n=big?9:6;
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='stronger')f.st.mark={p:45,t:14,by:'other'};
        if(mode==='immune')f.fx={immune:{slow:true,mark:true}};
        if(mode==='absorb')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;
        for(const field of ['parts','rings','shapes','floats','lights','lines','projs'])v[field]=[];
        v.W=cv.width=224;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:enemy?32:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].sugar,w=v.vu[f.id],layers=v.skfx.filter(o=>o.a===a);
        const worn=(o,slot)=>!!M.worn(v,v.vu[o.id],slot);
        check(a.big===big&&!a.taps.length&&a.times.length===n&&layers.length===2&&D.SKFX[id].motion,'시전 직후');
        check(a.s===(enemy?1:-1),'화면 안쪽');
        function picture(fn,visible){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(c=>c)===visible,'그림 '+m.t);
          return cv.toDataURL();
        }
        function frame(){
          return picture(()=>{for(const p of layers)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);},!a.cut);
        }
        const first=frame(),hits=[],slow=new Set(),mark=new Set();let beats=0;
        for(let i=1;i<=81;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===10)u.dead=true;
          if(mode==='escape'&&i===10){m.moveTo(f,1,1);w.x=w.tx=1;w.y=w.ty=1;}
          const dt=i===1&&mode==='batch'?1.55:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const h of ev){
            if(h.qid===q&&(h.t==='beat'||h.t==='ultPulse')){
              const time=a.times[beats++];check(time<=m.t+1e-6&&m.t-time<dt+1e-6,'박자 '+beats);
            }
            if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.push(h.id);
            if(h.t==='status'&&h.s==='slow')slow.add(h.id);
            if(h.t==='status'&&h.s==='mark'&&m.byId[h.id].st.mark.p===20)mark.add(h.id);
          }
          check(a.taps.length===beats&&a.taps.reduce((sum,b)=>sum+b.hits.length,0)===hits.length,'실제 명중');
          for(const o of foes){
            check(worn(o,'snare')===slow.has(o.id),'둔화');
            check(worn(o,'seam')===mark.has(o.id),'표식');
          }
          if(i===1||ev.some(h=>h.qid===q)){
            const pic=frame();
            if(i===1&&v.calmN)check(pic===first,'움직임 줄이기');
          }
          if(a.cut)check(!v.ultDim&&!v.scenes.length&&!v.vu[u.id].cast&&a.end==null,'중단 뒤');
          if(ev.some(h=>h.qid===q&&h.last)){
            check(a.end===v.gclk,'마지막 시각');
            if(mode==='full'&&big){const p=v.scenes[0];picture(()=>p.motion(g,p,.35,v),true);}
          }
        }
        const cut=mode==='cut'||mode==='cancel';
        check(a.cut===cut&&(cut?beats<n:beats===n),'타수');
        if(mode==='full')check(hits.length===5*n&&slow.size===5&&mark.size===(big?5:0),'다섯 명');
        if(mode==='absorb')check(!hits.length,'흡수');
        if(mode==='escape'||mode==='immune')check(!worn(f,'snare')&&!worn(f,'seam'),'피한 적');
        if(mode==='stronger')check(!worn(f,'seam')&&f.st.mark.p===45,'센 표식 보존');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'정리');
        if(!cut&&worn(f,'snare')){
          const draw=(step,pose='')=>picture(()=>M.drawTraces(g,w,v,88,72,'',pose,step,3),true);
          check((draw(1)===draw(2))===v.calmN,'걸음');
          if(worn(f,'seam'))check(draw(0)!==draw(0,'hit'),'표식 반응');
          if(mode==='hide'){f.veil=true;check(!worn(f,'snare'),'은신');f.veil=false;check(worn(f,'snare'),'드러남');}
          if(mode==='dispel'){delete f.st.slow;delete f.st.mark;}
          else if(mode==='dead')f.dead=true;
          else if(mode==='lost')w.gone=true;
          else if(mode==='result')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='expire'){
            check(f.st.slow.t===(big?9:7),'둔화 시간');
            if(big){
              check(f.st.mark.t===8,'표식 시간');f.st.mark.t=0;
              check(!worn(f,'seam')&&worn(f,'snare'),'먼저 걷히는 표식');
            }
            f.st.slow.t=0;
          }else{f.st.slow={...f.st.slow};if(big)f.st.mark={...f.st.mark};}
          check(!worn(f,'snare')&&!worn(f,'seam'),'해제');
          if(mode!=='result'&&mode!=='reset')check(worn(foes[1],'snare'),'다른 적 보존');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='80,0,true','꽃가지와 설탕, 둔화와 표식, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'youngi',[5,8,10,13,16,19,21,26,38],(mark,labels)=>{
    if(mark===38)L.assert(labels[0].includes('6타씩')&&labels[1].includes('9타씩'),'타수');
  });
};
