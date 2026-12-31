// 빛 한 줄과 일곱 발의 화살. 한 화면에 여러 타가 와도 마지막에만 발이 묶이고 금이 간다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'sha',hero:'medusa'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,paths=0,peak=0,ends=0;
    const begin=g.beginPath.bind(g),M=D.ultMotion;
    g.beginPath=()=>{paths++;begin();};
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','miss','boss','immune','batch','strong','cleanse','switch']){
        const id=D.wiUlt('medusa',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('sha',D.WI.medusa,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='strong')foes.forEach(o=>o.st.mark={t:20,p:55,by:'other'});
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
        const pixels=()=>new Uint32Array(g.getImageData(0,0,v.W,v.H).data.buffer);
        const visible=()=>pixels().some(x=>x);
        const fx=v.skfx.filter(p=>p.a===a),stone=fx.find(p=>p.k==='gazeStone');
        check(fx.length===2&&stone,'두 그림');
        function paint(p){
          g.clearRect(0,0,v.W,v.H);
          D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        }
        function draw(){
          paths=0;
          for(const p of fx){
            paint(p);
            check(visible()===(!a.cut&&(p.k==='gazeLight'||a.held.length>0)),p.k+' '+m.t);
          }
          peak=Math.max(peak,paths);
          check(paths<40,'경로 수 '+paths);
        }
        function ended(fn){
          const old=m.result;
          for(const r of ['win','lose']){
            m.result=r;
            g.clearRect(0,0,v.W,v.H);fn();
            check(!visible(),r+' 뒤 남은 점 '+m.t);ends++;
          }
          m.result=old;
        }
        function height(w){
          const x=w.x*16+8,y=w.y*16+15;
          for(let h=42;h>0;h--)if(g.getImageData(x-4,y-h,8,1).data.some(c=>c))return h;
          return 0;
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
          marks.push(...events.filter(e=>e.t==='status'&&e.s==='mark'&&mode!=='strong').map(e=>e.id));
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
          const age=v.gclk-a.end,at=t=>Math.abs(age-t)<.001;
          if(i===1||i===3||at(.2)||at(.55)||at(.95))for(const p of fx)ended(()=>paint(p));
          if((mode==='full'||mode==='lite'||mode==='auto')&&at(.15)){
            paint(stone);
            const sorted=a.held.slice().sort((l,r)=>l.lag-r.lag);
            const near=height(v.vu[sorted[0].id]),far=height(v.vu[sorted.at(-1).id]);
            check(near>24&&far<near/2,'가까운 돌부터 솟기 '+near+' '+far);
          }
          if(mode==='immune'&&at(.35)){
            paint(stone);check(visible(),'표식 면역과 석화');
            for(const h of a.held){
              const w=v.vu[h.id],x=w.x*16+1,y=w.y*16+15;
              const span=k=>new Uint32Array(g.getImageData(x,y-k,14,1).data.buffer).filter(Boolean).length;
              const cap=span(big?30:25);
              check(cap>5&&span(big?21:17)>cap&&span(2)>cap,'석상의 어깨와 기단');
            }
            foes.forEach(o=>o._wHoldT+=1);
            paint(stone);check(!visible(),'다른 기술로 묶임');
          }
          if(mode==='strong'&&at(.35))check(foes.every(o=>!v.vu[o.id].seam&&o.st.mark.p===55),'더 센 표식 보존');
          if((mode==='cleanse'||mode==='switch')&&at(.35)){
            foes.forEach(o=>o._wHoldT=0);
            paint(stone);check(visible(),'표식만 남은 적');
            foes.forEach(o=>o.veil=true);paint(stone);check(!visible(),'숨은 적');
            foes.forEach(o=>o.veil=false);
            paint(stone);check(visible(),'다시 나타난 적');
          }
          if((mode==='cleanse'||mode==='switch')&&at(1)){
            const w=v.vu[foes[0].id],r=M.worn(v,w,'seam');
            check(r&&r.a===a,'남은 금');
            const trace=()=>M.dress(g,r,w,v,88,72,true,'','',0,1);
            g.clearRect(0,0,v.W,v.H);w.hit=null;trace();
            const still=pixels().filter(x=>x).length;
            g.clearRect(0,0,v.W,v.H);w.hit={t:.5};trace();
            check(still>0&&pixels().filter(x=>x).length>still,'피격 때 금이 벌어짐');
            ended(trace);
            for(const o of foes){
              if(mode==='cleanse')o.st.mark=null;
              else o.st.mark.p+=1;
              check(!M.worn(v,v.vu[o.id],'seam'),'표식 해제와 교체');
            }
            paint(stone);check(!visible(),'풀린 금');
          }
          if(big&&mode==='full'&&at(.35)){
            const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(visible(),'각성 마무리');ended(()=>p.motion(g,p,.5,v));
            foes.forEach(o=>o.st.mark=null);g.clearRect(0,0,v.W,v.H);
            p.motion(g,p,.5,v);check(!visible(),'풀린 표식');
          }
        }
        const n=mode==='miss'?0:5;
        check(shots===(mode==='cancel'?big?2:0:big?7:1)&&hits===n*shots,'타격 수 '+shots+' '+hits);
        check(held.length===(a.cut?0:n)&&marks.length===(mode==='immune'||mode==='strong'?0:held.length),'효과 수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save),ends,peak];
  });
  L.assert(report.slice(0,3).join()==='52,0,true'&&report[3]>=500&&report[4]<40,'일곱 발, 석화, 면역, 계승, 중단과 저장 '+report);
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
