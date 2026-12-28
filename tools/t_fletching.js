// 활의 두 번과 붙박이 촉의 여섯 번을 실제 싸움과 같은 사건에서 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','strong','immune','lost','cleanse','reset']){
        const id=D.wiUlt('klintu',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('arc',D.WI.klintu,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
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
        const a=v.skSeq[q].fletch,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===3&&D.SKFX[id].motion,'활');
        check(a.plan.length===(big?6:2)&&a.plan.at(-1)===e.dur&&a.s===(right?-1:1),'방향과 박자 '+a.s);
        function draw(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          return sum;
        }
        function render(){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        }
        const first=render();check(first[0]&&first[1],'활과 발밑');
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        const pulses=[],marks=[],delay=mode==='batch'?.96:0;
        for(let i=1;i<=54;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===13)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if(mode==='flee'&&i===13){
            const o=foes[0];m.moveTo(o,9,1);v.vu[o.id].x=o.x;v.vu[o.id].y=o.y;
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='status'&&ev.s==='mark'&&mode!=='strong')marks.push(ev.id);
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(marks.join()===a.marks.join(),'표식');
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
            check(!render().some(Boolean),'중단하면 그림도 멈춘다');
          }
          if(mode==='full'&&i===7)check(render().every(Boolean),'화살이 나는 동안');
          if(mode==='lost'&&big&&i===13){
            const w=v.vu[foes[0].id],visible=render()[2];
            w.u.veil=true;const hidden=render()[2];
            w.u.veil=false;w.u.dead=true;
            check(visible!==hidden&&render()[2]===hidden,'쓰러지거나 숨으면 붙은 촉도 숨긴다');
            w.u.dead=false;
          }
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            const end=render();
            check(!!end[2]===(mode!=='empty'),'명중한 곳에서만 터진다');
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam');
              check(!!seam===marks.includes(foe.id),'권한 없는 표식');
              if(seam){
                check(seam.a===a&&foe.st.mark.p===(big?25:20)&&foe.st.mark.t===(big?10:8),'표식의 시간');
                check(draw(()=>M.dress(g,seam,w,v,88,72,true,'','',0,1)),'남은 깃');
              }
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              check(draw(finish),'불씨');
              for(const id of marks)delete m.byId[id].st.mark;
              check(!draw(finish),'표식이 풀리면 불씨도 사라진다');
            }
            if(mode==='reset')v.skReset();
          }
        }
        const cancel=mode==='cancel'||mode==='cut';
        check(a.cut===cancel&&pulses.length===(mode==='cancel'?0:cancel?(big?3:1):big?6:2),'타격 수 '+pulses.length);
        check(marks.length===(cancel||['strong','immune','empty'].includes(mode)?0:mode==='flee'&&!big?4:5),'표식 수 '+marks.length);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        for(const [j,id] of marks.entries()){
          const w=v.vu[id];
          if(mode!=='reset'&&(mode!=='cleanse'||!big)){
            check(!!M.worn(v,w,'seam'),'남은 표식');
            if(j)w.u.st.mark.t=0;
            else w.u.st.mark={...w.u.st.mark};
          }
          check(!M.worn(v,w,'seam'),'교체와 만료');
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','시위와 촉, 표식, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'klintu',[6,8,10,13,15,17,19,20,21,23,26],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('2타씩')&&labels[1].includes('6타씩')&&labels.every(t=>t.includes('5명 표식')),'다섯 명에게 표식');
  });
};
