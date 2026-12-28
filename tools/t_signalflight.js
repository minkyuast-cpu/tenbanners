// 신호탄의 실제 두 번과 여섯 번을 읽는다. 병사 수와 표식은 미리 그리지 않고 전투 사건에 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','strong','immune','lost','cleanse']){
        const id=D.wiUlt('odysseus',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('arc',D.WI.odysseus,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].signal,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion,'신호탄');
        check(a.plan.length===(big?6:2)&&a.plan.at(-1)===e.dur&&a.s===(right?-1:1),'방향과 박자 '+a.s);
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          if(on!=null)check(pixels.some(c=>c)===on,'그림 '+m.t);
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on));
        }
        render(true);
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        const pulses=[],crew=[],marks=[],delay=mode==='batch'?.55:0;
        for(let i=1;i<=50;i++){
          if(mode==='cancel'&&i===2||mode==='cut'&&i===13)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if(mode==='flee'&&i===13)m.moveTo(foes[0],9,1);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='status'&&ev.s==='mark'&&mode!=='strong')marks.push(ev.id);
            if(ev.t==='wiSummonAt'&&ev.id===u.id){
              check(pulses.length===(big?3:1)&&a.call===v.gclk&&ev.x*16+8===a.x&&ev.y*16+8===a.y,'합류');
              crew.push(...ev.ids);
            }
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(marks.join()===a.marks.map(h=>h.id).join()&&crew.join()===a.crew.join(),'표식과 병사');
          if(a.cut)check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(i<=2||events.some(ev=>ev.qid===q))render(!a.cut);
          if(mode==='lost'&&i===13){
            const first=v.vu[crew[0]],visible=render(true)[1];
            first.u.veil=true;const hidden=render(true)[1];
            first.u.veil=false;first.u.dead=true;
            check(visible!==hidden&&render(true)[1]===hidden,'쓰러진 병사와 숨은 병사');
          }
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam');
              check(!!seam===marks.includes(foe.id),'권한 없는 표식');
              if(seam){
                check(seam.a===a&&foe.st.mark.p===(big?25:20)&&foe.st.mark.t===(big?12:10),'표식의 시간');
                draw(()=>M.dress(g,seam,w,v,88,72,true,'','',0,1),true);
              }
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              draw(finish,true);
              for(const id of marks)delete m.byId[id].st.mark;
              draw(finish,false);
            }
          }
        }
        const cancel=mode==='cancel'||mode==='cut';
        check(a.cut===cancel&&pulses.length===(mode==='cancel'?0:cancel?(big?4:1):big?6:2),'타격 수 '+pulses.length);
        check(crew.length===(mode==='cancel'?0:big?4:3),'병사 '+crew.length);
        check(marks.length===(cancel||['strong','immune','empty'].includes(mode)?0:mode==='flee'?1:2),'표식 수 '+marks.length);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        for(const [j,id] of marks.entries()){
          const w=v.vu[id];
          if(mode!=='cleanse'||!big){
            check(!!M.worn(v,w,'seam'),'남은 표식');
            if(j)w.u.st.mark.t=0;
            else w.u.st.mark={...w.u.st.mark};
          }
          check(!M.worn(v,w,'seam'),'교체와 만료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='60,0,true','신호탄과 칼, 표식, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'odysseus',[5,6,7,8,9,10,11,12,13,14,15,16,18,21,25,30],(mark,labels)=>{
    if(mark===15)L.assert(labels[0].includes('2타씩')&&labels[1].includes('6타씩')&&labels.every(t=>t.includes('2명 표식')),'두 명에게 표식');
  });
};
