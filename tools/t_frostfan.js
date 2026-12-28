// 첫 타 뒤 멀리 도망간 적은 시한 폭발만 맞는다. 채널링은 매번 다시 겨눈다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'douma'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let runs=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','cancel','move','flee','empty','batch','veil']){
        const id=D.wiUlt('douma',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('sha',D.WI.douma,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=right?-1:1;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:56,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].frost,p=v.skfx.find(o=>o.a===a);
        check(a.big===big&&a.wind===(big?1.642:1.076)&&p&&D.SKFX[id].motion,'부채와 얼음꽃');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===on,'그림 '+m.t);
        }
        const render=()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        const escaped=foes[0],w=v.vu[escaped.id];
        draw(render,true);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        const beats=[],delay=mode==='batch'?.84:0;
        for(let i=1;i<=66;i++){
          if(i===8){
            if(mode==='cancel')u.dead=true;
            if(mode==='move')m.moveTo(u,1,3);
            if(mode==='flee'||mode==='veil'){
              m.moveTo(escaped,9,7);w.x=escaped.x;w.y=escaped.y;
              if(mode==='veil')escaped.veil=true;
            }
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))beats.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.type!=='reflect'&&e.v>0)beats[beats.length-1].push(e.id);
          }
          check(JSON.stringify(beats)===JSON.stringify(a.beats.map(b=>b.hits.map(h=>h.id))),'실제 타격 '+m.t);
          check(a.cut===((mode==='cancel'||big&&mode==='move')&&i>=8),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length&&a.end==null,'중단 뒤');
          if(i===8||ev.some(e=>e.qid===q))draw(render,!a.cut);
          if(i===8&&!big&&(mode==='flee'||mode==='veil')){
            check(a.tags.includes(escaped.id),'시한 표적');
            check(g.getImageData(145,119,14,14).data.some(x=>x)===(mode==='flee'),'움직이는 얼음');
          }
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk,'마지막 박자');
            if(big&&(mode==='full'||mode==='empty')){
              const scene=v.scenes[0];draw(()=>scene.motion(g,scene,.48,v),mode==='full');
            }
          }
        }
        check(beats.length===(a.cut?1:big?6:2)&&beats[0].length===(mode==='empty'?0:5),'박자 수와 첫 타');
        if(mode==='flee'||mode==='veil')check(beats[1].includes(escaped.id)===(!big&&mode==='flee'),'떠난 적');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.includes(p),'마무리');
        runs++;
      }
    return [runs,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,0,true','시한과 채널링, 중단, 계승, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'douma',[6,9,13,16,19,22,25],(mark,labels)=>{
    if(mark===22)L.assert(labels[0].includes('2타씩')&&labels[1].includes('6타씩'),'두 번과 여섯 번');
  });
};
