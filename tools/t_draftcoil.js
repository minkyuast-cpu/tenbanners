// 실제 연타 수와 끌어당긴 자리, 표식이 풀리는 때를 화면에서 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','mar');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','move','batch','strong','immune','cleanse','reset','blocked','lost','halt','boss','up','down','far','close']){
        const id=D.wiUlt('hook',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.hook,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        const foe=foes[0];
        m.moveTo(foes[3],9,2);
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;
        }
        const vertical=mode==='up'||mode==='down';
        if(vertical){
          const y=mode==='up'?7:1;
          m.moveTo(u,4,y);
          m.moveTo(foe,4,4);
        }
        if(mode==='far'){
          m.moveTo(u,right?9:1,4);
          m.moveTo(foe,u.x+(right?-1:1)*(big?6:5),4);
        }
        if(mode==='close')m.moveTo(foe,right?7:5,4);
        if(mode==='blocked'||mode==='halt')m.moveTo(foes[3],right?7:5,4);
        if(mode==='boss')foe.role='boss';
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const startX=foe.x,startY=foe.y;
        if(mode==='halt')v.vu[foe.id].x+=.37;
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].coil,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion,'연기 뱀');
        check(a.plan.length===(big?6:4)&&a.plan.at(-1)===e.dur&&a.tid===foe.id&&(vertical||a.s===(right?-1:1)),'겨눔과 박자');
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
        const first=render();check(first.every(Boolean),'겨눔');
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        const pulses=[],marks=[],delay=mode==='batch'?1.67:0;
        let moved=false;
        for(let i=1;i<=65;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&a.grip!=null)u.dead=true;
          if(mode==='lost'&&a.grip!=null)foe.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='knock'&&ev.pull){
              const w=v.vu[ev.id];
              moved=startX!==ev.x||startY!==ev.y;
              w.x=ev.x;w.y=ev.y;
            }
            if(ev.t==='status'&&ev.s==='mark'&&mode!=='strong')marks.push(ev.id);
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.taps.map(b=>b.hits)),'피해 '+i);
          check(marks.join()===(a.mark||''),'표식');
          check(moved===!!a.from,'이동');
          if(events.length&&a.taps.length&&!a.cut)check(render().every(Boolean),'명중 그림 '+i);
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
            check(!render().some(Boolean),'중단하면 그림도 멈춘다');
          }
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            check(moved===(!['blocked','halt','boss'].includes(mode)),'당김');
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam');
              check(!!seam===marks.includes(foe.id),'권한 없는 표식');
              if(seam){
                check(seam.a===a&&foe.st.mark.p===(big?25:20)&&foe.st.mark.t===(big?12:10)*(mode==='boss'?.5:1),'표식의 시간');
                check(draw(()=>M.dress(g,seam,w,v,88,72,true,'','',0,1)),'송곳니');
              }
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              check(draw(finish),'남은 연기');
              for(const id of marks)delete m.byId[id].st.mark;
              check(!draw(finish),'표식이 풀리면 남은 연기도 사라진다');
            }
            if(mode==='reset')v.skReset();
          }
        }
        const early=mode==='cut'||mode==='lost',cancel=mode==='cancel'||early||mode==='move'&&big;
        check(a.cut===cancel&&pulses.length===(early?(big?3:2):cancel?0:big?6:4),'타격 수 '+pulses.length);
        check(marks.length===(cancel||['strong','immune'].includes(mode)?0:1),'표식 수 '+marks.length);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        for(const id of marks){
          const w=v.vu[id];
          if(mode!=='reset'&&(mode!=='cleanse'||!big)){
            check(!!M.worn(v,w,'seam'),'남은 표식');
            if(right)w.u.st.mark.t=0;
            else w.u.st.mark={...w.u.st.mark};
          }
          check(!M.worn(v,w,'seam'),'교체와 만료');
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='84,0,true','연기 뱀과 표식, 네 방향과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'hook',[5,6,7,8,9,10,11,13,16,19,21,24,27],(mark,labels)=>{
    if(mark===27)L.assert(labels[0].includes('4연타')&&labels[1].includes('6연타')&&labels.every(s=>s.includes('1명 끌어당김')),'한 명을 끌어당긴다');
  });
};
