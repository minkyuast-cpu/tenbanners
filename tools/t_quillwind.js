// 가속하는 여섯 타와 한꺼번에 쏟아지는 열두 타를 실제 싸움과 같은 사건에서 읽는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','fly');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0,paths=0,peak=0;
    const begin=g.beginPath.bind(g);
    g.beginPath=()=>{paths++;begin();};
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','strong','immune','fullGauge','cleanse','reset','up','down']){
        const id=D.wiUlt('earhart',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.earhart,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;
        }
        const vertical=mode==='up'||mode==='down';
        if(vertical){
          const y=mode==='up'?7:1;
          m.moveTo(u,4,y);
          foes.forEach((o,i)=>m.moveTo(o,4,y+(mode==='up'?-1:1)*(i+1)));
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].quills,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion,'깃털');
        check(a.plan.length===(big?12:6)&&a.plan.at(-1)===e.dur&&(vertical?Math.abs(Math.sin(a.r))>.99:a.s===(right?-1:1)),'방향과 박자 '+a.s);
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
        const first=render();check(first[0],'부채와 바람');
        // 길 전체에 남는 바람은 빼고 위아래로 펼친 날개의 무게중심을 잰다.
        if(mode==='full'||mode==='calm'){
          const start=v.gclk;
          function wing(t){
            v.gclk=a.at+a.span*t;
            draw(()=>D.skfx.KINDS.quillGale.draw(g,fx[0],t,v.time,v));
            const data=g.getImageData(0,0,v.W,v.H).data;
            let x=0,count=0,top=v.H,bottom=0;
            for(let j=3;j<data.length;j+=4){
              const y=Math.floor(j/4/v.W);
              if(data[j]<128||Math.abs(y-a.y)<25)continue;
              top=Math.min(top,y);bottom=Math.max(bottom,y);
              count++;x+=Math.floor(j/4)%v.W;
            }
            return {x:x/count,span:bottom-top};
          }
          const left=wing(.2),right=wing(.7);v.gclk=start;
          if(v.calmN)check(left.x===right.x,'멈춘 날개');
          else check(Math.min(left.span,right.span)>78&&(right.x-left.x)*a.s>a.len*.38,'날개의 폭과 전진 '+JSON.stringify([left,right]));
        }
        function endCheck(){
          const scene=v.scenes[0],saved=m.result;
          for(const result of ['win','lose']){
            m.result=result;
            check(!render().some(Boolean),'승패 뒤 남은 날개와 깃털 '+result);
            if(scene)check(!draw(()=>scene.draw(g,scene)),'종료 뒤 준비 자세');
            if(scene&&scene.motion)check(!draw(()=>scene.motion(g,scene,.35,v)),'종료 뒤 표식');
            for(const o of foes){
              const w=v.vu[o.id];
              if(w.seam)check(!draw(()=>M.dress(g,w.seam,w,v,88,72,true,'','',0,1)),'종료 뒤 남은 깃');
            }
          }
          m.result=saved;
        }
        endCheck();
        u.gauge=mode==='fullGauge'?100:0;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        const pulses=[],marks=[],delay=mode==='batch'?.96:0;
        for(let i=1;i<=54;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===6)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if(mode==='flee'&&i===4){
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
          if(mode==='full'&&i<=33){
            paths=0;
            for(const p of fx)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            const scene=v.scenes[0];
            if(scene)scene.draw(g,scene);
            if(scene&&a.end!=null&&scene.motion)scene.motion(g,scene,.35,v);
            peak=Math.max(peak,paths);
            check(paths<=40,'한 화면의 경로 '+paths);
            if(i===4||i===16||i===23)endCheck();
          }
          if(mode==='full'&&i===7)check(render().every(Boolean),'깃털이 나는 동안');
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            endCheck();
            const end=render();
            check(!!end[1]===(mode!=='empty'),'실제 명중한 곳만 가른다');
            check(a.refill===(mode==='fullGauge'?0:big?30:20),'게이지 회복 '+a.refill);
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam');
              check(!!seam===marks.includes(foe.id),'권한 없는 표식');
              if(seam){
                check(seam.a===a&&foe.st.mark.p===20&&foe.st.mark.t===8,'표식의 시간');
                check(draw(()=>M.dress(g,seam,w,v,88,72,true,'','',0,1)),'남은 깃');
              }
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              check(draw(finish),'돌아오는 깃');
              for(const id of marks)delete m.byId[id].st.mark;
              check(!draw(finish),'표식이 풀리면 돌아오는 깃도 사라진다');
            }
            if(mode==='reset')v.skReset();
          }
        }
        const cancel=mode==='cancel'||mode==='cut';
        check(a.cut===cancel&&pulses.length===(mode==='cancel'?0:cancel?a.plan.filter(t=>t<=.25).length:big?12:6),'타격 수 '+pulses.length);
        check(marks.length===(!big||cancel||['strong','immune','empty'].includes(mode)?0:mode==='flee'?4:5),'표식 수 '+marks.length);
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
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  const peak=report.pop();
  L.assert(peak>0&&peak<=40,'전용 그림의 최대 경로 '+peak);
  L.assert(report.join()==='72,0,true','깃털과 표식, 네 방향과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'earhart',[5,6,7,8,9,10,11,12,13,15,17,20],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('6타씩')&&labels[1].includes('12타씩')&&!labels[0].includes('표식')&&labels[1].includes('5명 표식'),'다섯 명에게 표식');
  });
};
