// 꽃가루를 맞은 적과 게이지가 오른 아군, 순간이동한 칸을 전투가 보낸 사건과 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'tinker'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','empty','move','batch','strong','immune','fullGauge','cleanse','reset','up','down','locked','swap','boss']){
        const id=D.wiUlt('tinker',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.tinker,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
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
        const a=v.skSeq[q].pollen,fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&!a.taps.length&&fx.length===2&&D.SKFX[id].motion,'꽃가루');
        check(a.plan.length===(big?9:3)&&a.plan.at(-1)===e.dur&&a.s===(right?-1:1)&&a.tiles.length===4,'방향과 박자 '+a.s);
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
        const first=render();check(first.every(Boolean),'시계와 꽃줄기');
        check(draw(()=>D.skfx.KINDS.wi_scr_tinker.draw(g,{up:big,dx:a.s,lean:v.lite,still:v.calmN},.5,.42,null,88,70)),'소품');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='locked')m.pass=()=>false;
        if(mode==='fullGauge')m.units.forEach(o=>o.gauge=100);
        if(mode!=='fullGauge')u.gauge=0;
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:41,by:'other'});
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:true}});
        const pulses=[],marks=[],gifts=[],delay=mode==='batch'?1.16:0;
        let jump;
        const picked=o=>a.tiles.some(t=>t[0]===o.x&&t[1]===o.y);
        for(let i=1;i<=61;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===10)u.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if((mode==='flee'||mode==='swap')&&i===10){
            const o=foes.find(picked),r=foes.find(f=>!picked(f)),x=o.x,y=o.y;
            m.moveTo(o,9,1);v.vu[o.id].x=o.x;v.vu[o.id].y=o.y;
            if(mode==='swap'){m.moveTo(r,x,y);v.vu[r.id].x=x;v.vu[r.id].y=y;}
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const ev of events){
            if(ev.qid===q&&(ev.t==='beat'||ev.t==='ultPulse'))pulses.push([]);
            if(ev.t==='hit'&&ev.by===u.id&&ev.v>0&&ev.type!=='reflect')pulses.at(-1).push(ev.id);
            if(ev.t==='blink'&&ev.id===u.id)jump=[ev.x*16+8,ev.y*16+7];
            if(ev.t==='gauge'&&ev.v>0&&ev.by===u.id)gifts.push({id:ev.id,n:ev.v});
            if(ev.t==='status'&&ev.s==='mark'&&mode!=='strong')marks.push(ev.id);
          }
          check(JSON.stringify(pulses)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'피해 '+i);
          check(JSON.stringify(a.gifts)===JSON.stringify(gifts),'게이지');
          check(JSON.stringify(a.jump&&[a.jump.x,a.jump.y])===JSON.stringify(jump),'순간이동');
          check(marks.join()===a.marks.join(),'표식');
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
            check(!render().some(Boolean),'중단하면 그림도 멈춘다');
          }
          if(mode==='full'&&i===7)check(render().every(Boolean),'꽃가루가 나는 동안');
          if(events.some(ev=>ev.qid===q&&ev.last)){
            check(a.end===v.gclk,'끝 박자');
            const end=render();
            check(end.every(Boolean),'마지막 꽃');
            check(!!jump===(big&&mode!=='locked'),'자리를 옮긴다');
            check(mode==='fullGauge'?!gifts.length:gifts.some(g=>g.id===u.id&&g.n===(big?30:20)),'내 게이지');
            for(const foe of foes){
              const w=v.vu[foe.id],seam=M.worn(v,w,'seam');
              check(!!seam===marks.includes(foe.id),'권한 없는 표식');
              if(seam){
                check(seam.a===a&&foe.st.mark.p===(big?30:25)&&foe.st.mark.t===(big?12:10)*(mode==='boss'?.5:1),'표식의 시간');
                check(draw(()=>M.dress(g,seam,w,v,88,72,true,'','',0,1)),'남은 씨앗');
              }
            }
            if(mode==='cleanse'&&big){
              const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
              check(draw(finish),'표식 잎');
              for(const id of marks)delete m.byId[id].st.mark;
              check(!draw(finish),'표식이 풀리면 표식 잎도 사라진다');
            }
            if(mode==='reset')v.skReset();
          }
        }
        const cancel=mode==='cancel'||mode==='cut';
        check(a.cut===cancel&&pulses.length===(mode==='cancel'?0:cancel?a.plan.filter(t=>t<=.45).length:big?9:3),'타격 수 '+pulses.length);
        check(marks.length===(cancel||['strong','immune','empty'].includes(mode)?0:mode==='flee'?3:4),'표식 수 '+marks.length);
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
  L.assert(report.join()==='84,0,true','꽃가루와 표식, 네 방향과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'tinker',[5,6,7,8,9,10,11,12,13,15,17,20],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('3타씩')&&labels[1].includes('9타씩')&&labels.every(l=>l.includes('4명 표식')),'네 명에게 표식');
  });
};
