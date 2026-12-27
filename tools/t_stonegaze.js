// 빛 한 줄과 일곱 발의 화살. 한 화면에 여러 타가 와도 마지막에만 발이 묶이고 금이 간다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'medusa'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','miss','boss','immune','batch']){
        const id=D.wiUlt('medusa',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('sha',D.WI.medusa,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{mark:1}});
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].gaze;
        check(a.big===big&&a.wind===(big?.346:.12)&&a.len===(big?112:96)&&!a.shots.length&&D.SKFX[id].motion,'시전 직후');
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        const visible=()=>g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        function draw(){
          for(const p of v.skfx)if(p.a===a){
            g.clearRect(0,0,v.W,v.H);
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
            check(visible()===(!a.cut&&(p.k==='gazeLight'||a.held.length>0)),p.k+' '+m.t);
          }
        }
        draw();
        let shots=0,hits=0,held=[],marks=[],finished=false;
        const dt=mode==='batch'?.18:.05;
        for(let i=1;i*dt<2.26;i++){
          if(mode==='cancel'&&i===3)u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          shots+=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse')).length;
          hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          held.push(...events.filter(e=>e.t==='wiHold'&&e.by===u.id).map(e=>e.id));
          marks.push(...events.filter(e=>e.t==='status'&&e.s==='mark').map(e=>e.id));
          if(events.some(e=>e.qid===q&&e.t==='beat')){
            finished=true;check(a.end===v.gclk,'돌이 된 순간');
            for(const h of a.held)check(h.end===m.t+(big?4:3)*(mode==='boss'?.5:1),'묶인 시간');
          }
          check(a.shots.length===shots&&a.shots.reduce((n,b)=>n+b.hits.length,0)===hits,'연타 '+i);
          check(a.held.map(h=>h.id).join()===held.join()&&a.marks.map(h=>h.id).join()===marks.join(),'묶기와 표식');
          check(finished||(!held.length&&!marks.length),'마지막 한 발 전');
          check(a.cut===(mode==='cancel'&&i>=3),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤 자세');
          if(i===1||i===3||finished&&m.t-a.end<.26)draw();
          if(big&&mode==='full'&&finished&&m.t-a.end>.3&&m.t-a.end<.35){
            const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(visible(),'각성 마무리');
            foes.forEach(o=>o.st.mark=null);g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(!visible(),'풀린 표식');
          }
        }
        const n=mode==='miss'?0:5;
        check(shots===(mode==='cancel'?big?2:0:big?7:1)&&hits===n*shots,'타격 수 '+shots+' '+hits);
        check(held.length===(a.cut?0:n)&&marks.length===(mode==='immune'?0:held.length),'효과 수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='40,0,true','일곱 발, 석화, 면역, 계승, 중단과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('medusa');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,7,8,10,12,15,19]){
    const q=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 너비 '+mark);
    if(mark===12)L.assert(q.labels[0].includes('5명 명중')&&q.labels[1].includes('7타씩')&&q.labels.every(x=>x.includes('5명 표식')),'기본과 각성');
    await shot('stone-'+mark);
  }
};
