// 착탄 위치와 밀림, 젖음과 둔화의 서로 다른 수명, 회전한 전장의 물기를 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mag',hero:'mera'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','empty','move','batch','dry','fast','boss','cleanse','end','replace']){
        const id=D.wiUlt('mera',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.mera,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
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
        const a=v.skSeq[q].tide,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.beats.length&&fx.length===2&&D.SKFX[id].motion,'물창과 바닥');
        check(a.fall+a.times[0]===start.find(h=>h.t==='mark').dur&&a.s===(right?-1:1),'방향과 박자 '+a.s);
        function draw(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          return sum;
        }
        check(draw(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,0,0,v)))>0,'시전 첫 화면');
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='dry'||mode==='fast')foes.forEach(o=>o.fx={immune:{[mode==='dry'?'wet':'slow']:true}});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        const hits=[],wet=[],slow=[],delay=mode==='batch'?1.45:0;
        let first;
        for(let i=1;i<=66;i++){
          if(mode==='cancel'&&i===2||mode==='cut'&&i===15)u.dead=true;
          if(mode==='move'&&i===2)m.moveTo(u,1,2);
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))hits.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')hits.at(-1).push(ev.id);
            if(ev.t==='status'&&ev.s==='wet')wet.push(ev.id);
            if(ev.t==='status'&&ev.s==='slow')slow.push(ev.id);
          }
          check(JSON.stringify(hits)===JSON.stringify(a.beats.map(b=>b.hits.map(h=>h.id))),'타격 '+i);
          if(i<=2||events.some(ev=>ev.qid===q)){
            const pixels=draw(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
            check(!!pixels===!a.cut,'중단과 착탄 '+i);
            if(i===1)first=pixels;
            if(i===2&&mode==='calm')check(pixels===first,'움직임 줄이기');
          }
        }
        const cancel=mode==='cancel'||mode==='cut',live=!cancel&&mode!=='empty';
        check(a.cut===cancel&&hits.length===(cancel?(mode==='cut'?(big?2:1):0):big?7:3),'타격 수 '+hits.length);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        check(wet.length===(live&&mode!=='dry'?5:0)&&slow.length===(live&&big&&mode!=='fast'?5:0),'상태 수 '+wet.length+','+slow.length);
        for(const [j,f] of foes.entries()){
          const w=v.vu[f.id],r=M.worn(v,w,'spray'),ice=M.worn(v,w,'snare'),half=mode==='boss'?.5:1;
          check(!!r===wet.includes(f.id)&&!!ice===slow.includes(f.id),'남은 물기');
          if(ice)check(f.st.slow.t===8*half&&ice.a===a,'둔화 시간');
          if(!r)continue;
          check(f.st.wet.t===(big?14:10)*half&&r.a===a,'젖음 시간');
          const paint=step=>draw(()=>M.drawTraces(g,w,v,88,72,'','',step,1));
          check(paint(0)>0,'표시');
          if(mode==='full')check(paint(0)!==paint(1),'발걸음');
          if(ice){delete f.st.slow;check(paint(0)&&!w.snare&&w.spray===r,'둔화만 해제');}
          f.veil=true;check(!paint(0)&&w.traces,'숨기');f.veil=false;
          if(mode==='cleanse')delete f.st.wet;
          else if(mode==='end')continue;
          else if(mode==='replace')f.st.wet={...f.st.wet};
          else if(j%2)f.dead=true;
          else f.st.wet.t=0;
          check(!paint(0)&&!w.traces,'끝난 흔적 제거');
        }
        if(mode==='end'){
          m.result='win';
          for(const f of foes){
            const w=v.vu[f.id];
            check(!draw(()=>M.drawTraces(g,w,v,88,72,'','',0,1))&&!w.traces,'전투 종료');
          }
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','세 번 깨지는 물과 일곱 물창, 걸음과 상태, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'mera',[5,7,8,9,10,12,14,16,18,19,20,21,23,26,30,42],(mark,labels)=>{
    if(mark===23)L.assert(labels[0].includes('3타씩')&&labels[1].includes('7타씩')&&labels[1].includes('2칸 밀침'),'물창과 밀침');
  });
};
