// 시전과 낙차를 더한 때, 둔화와 표식이 따로 풀리는 때를 실제 전투와 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'gangrim'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','strong','immune','noMark','spent','cleanse']){
        const id=D.wiUlt('gangrim',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.gangrim,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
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
        const a=v.skSeq[q].cord,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===(big?3:2)&&D.SKFX[id].motion,'대문과 밧줄');
        check(a.first===start.find(h=>h.t==='mark').dur&&a.span===e.dur&&a.s===(right?-1:1),'방향과 박자');
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          if(on!=null)check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v),on)).join();
        }
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
        if(mode==='noMark')foes.forEach(o=>o.fx={immune:{mark:true}});
        if(mode==='spent')foes.forEach(o=>o.gauge=0);
        const hits=[],loss=[],slow=[],marks=[],delay=mode==='batch'?1.45:0;
        let still;
        for(let i=1;i<=53;i++){
          if(mode==='cancel'&&i===2||mode==='cut'&&i===13)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if(mode==='flee'&&i===13)m.moveTo(foes[0],1,1);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))hits.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')hits.at(-1).push(ev.id);
            if(ev.t==='status'&&ev.s==='mark'&&mode!=='strong')marks.push(ev.id);
            if(ev.t==='status'&&ev.s==='slow')slow.push(ev.id);
            if(ev.t==='gauge'&&ev.by===u.id&&ev.v<0)loss.push([ev.id,-ev.v]);
          }
          check(JSON.stringify(hits)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(loss.join()===a.taps.flatMap(b=>b.loss.map(h=>[h.id,h.n])).join(),'게이지');
          check(marks.join()===a.marks.join()&&slow.join()===a.slow.join(),'표식과 둔화');
          if(a.cut)check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
          if(i<=2||events.some(ev=>ev.qid===q)){
            const picture=render(a.cut?false:mode==='empty'&&events.length?null:true);
            if(i===1)still=picture;
            if(i===2&&mode==='calm')check(picture===still,'움직임 줄이기');
          }
          if(i===15&&big&&mode==='full'){
            check(!a.end&&!a.slow.length&&!a.marks.length,'문을 닫기 전');
            const gate=fx.find(p=>p.k==='netherGate');
            draw(()=>D.skfx.KINDS[gate.k].draw(g,gate,gate.t/gate.dur,v.time,v),true);
          }
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam'),snare=M.worn(v,w,'snare');
              check(!!snare===slow.includes(foe.id)&&!!seam===marks.includes(foe.id),'담당 표식');
              if(snare)check(snare.a===a&&foe.st.slow.t===(big?12:9),'묶인 시간');
              if(seam)check(seam.a===a&&foe.st.mark.p===20&&foe.st.mark.t===8,'표식의 시간');
              for(const r of [snare,seam])if(r)draw(()=>M.dress(g,r,w,v,88,72,true,'','',1,1),true);
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              draw(finish,true);
              for(const id of marks){
                delete m.byId[id].st.mark;
                check(!!M.worn(v,v.vu[id],'snare'),'표식이 먼저 풀림');
              }
              draw(finish,false);
            }
          }
        }
        const cancel=mode==='cancel'||big&&mode==='cut',n=cancel||mode==='empty'?0:big&&mode==='flee'?4:5;
        check(a.cut===cancel&&hits.length===(mode==='cancel'?0:big&&!cancel?2:1),'타격 수 '+hits.length);
        check(slow.length===(mode==='immune'?0:n)&&marks.length===(big&&!['strong','noMark'].includes(mode)?n:0),'인원 '+slow.length+' '+marks.length);
        check(loss.length===(mode==='spent'?0:n)&&loss.every(h=>h[1]===(big?45:30)),'게이지 감소');
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        for(const [j,id] of slow.entries()){
          const w=v.vu[id];check(!!M.worn(v,w,'snare'),'남은 매듭');
          if(j%2)w.u.st.slow.t=0;
          else w.u.st.slow={...w.u.st.slow};
          check(!M.worn(v,w,'snare'),'교체와 만료');
        }
        for(const id of marks){
          const w=v.vu[id];
          if(mode!=='cleanse'){
            check(!!M.worn(v,w,'seam'),'매듭만 풀림');
            w.u.st.mark.p=30;
          }
          check(!M.worn(v,w,'seam'),'더 센 표식');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','당기고 묶는 때, 표식, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'gangrim',[5,7,8,9,10,11,13,15,17,18,19,20,21,23,25,29,34],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('5명 둔화')&&labels[1].includes('2타씩')&&labels[1].includes('5명 표식'),'다섯 명에게 둔화와 표식');
  });
};
