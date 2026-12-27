// 뛰어오른 뒤의 한 방과 네 불씨, 마지막 폭발, 화상과 후퇴를 각각 전투 기록에 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'icarus'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','auto','calm','cancel','lost','immune','clear','burst','move']){
        const base=D.wiUlt('icarus',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample('fly',D.WI.icarus,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();const hp=u.hp;check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);
        const a=v.skSeq[q].wax,target=m.sq.find(o=>o.id===q).tgt;
        if(mode==='immune')target.fx={immune:{burn:true}};
        check(a.big===big&&a.wind===(big?.84:.22)&&!a.steps&&!a.mark&&a.tid===target.id,'발동 전');
        check(a.sign===(right?-1:1)&&a.plan.length===(big?4:0)&&D.SKFX[base].motion,'방향과 박자');
        check(u.hp===hp-Math.round(u.mhp*.15),'체력 소모');
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          const p=v.skfx.find(o=>o.a===a);
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        }
        check(draw(),'시전 그림');
        const hits=[],cancel=mode==='cancel'||mode==='lost';
        let burn=false,landed=false,cleared=false;
        for(let i=1;i<=48;i++){
          if(i===4&&cancel)(mode==='lost'?target:u).dead=true;
          if(i===4&&mode==='move'){
            m.moveTo(target,6,2);v.vu[target.id].y=2;
          }
          const dt=mode==='burst'?.25:.05;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          for(const e of events){
            if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push(e.id);
            if(e.t==='status'&&e.id===target.id&&e.s==='burn')burn=true;
            if(e.t==='beat'&&e.last&&e.qid===q){
              landed=true;check(a.mark===v.gclk&&a.end&&a.end.at===v.gclk,'마지막 폭발');
              const back=events.find(o=>o.t==='leap'&&o.back&&o.id===u.id);
              check(!!back===!!a.back&&(!back||a.back.join()===[back.x*16+8,back.y*16+8].join()),'후퇴한 칸');
              if(mode==='move')check(a.end.y===40,'옮겨 간 자리');
            }
          }
          check(a.hits.map(h=>h.id).join()===hits.join()&&!!a.burn===burn&&!!a.end===landed,'판정과 화상 '+i);
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.end,'중단 뒤 자세');
          if(i===1||i===4&&cancel||landed&&v.gclk-a.mark<.26)check(draw()===!a.cut,'시전과 중단 '+i);
          if(mode==='clear'&&a.burn&&!cleared&&v.gclk-a.mark>.65){
            check(draw(),'남은 불길');
            delete target.st.burn;cleared=true;
            check(!draw(),'화상 해제');
          }
        }
        check(a.cut===cancel&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
        check(a.steps===hits.length&&hits.length===(cancel?(big?1:0):big?5:1),'타격 횟수');
        check(burn===(big&&!cancel&&mode!=='immune')&&cleared===(big&&mode==='clear'),'화상 면역과 해제');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='44,0,true','불씨 넷과 마지막 폭발, 후퇴, 화상, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('icarus');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,8,10,12,14,16,19]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===19)L.assert(q.labels[1].includes('5연타')&&q.labels[1].includes('화상'),'다섯 타격과 화상');
    await shot('wax-'+mark);
  }
};
