// 전기 침 한 번과 두 코일의 네 박자. 실제로 느려진 적, 줄어든 게이지, 아군이 받은 양을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'widow'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','miss','boss','immune','cap','empty','batch']){
        const id=D.wiUlt('widow',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('cle',D.WI.widow,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy'),friends=m.live('ally');
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:1}});
        if(mode==='empty')m.units.forEach(o=>o.gauge=0);
        if(mode==='cap')friends.forEach(o=>o.gauge=100);
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:right?43:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].coil;
        check(a.big===big&&a.wind===(big?.684:.14)&&!a.shots.length&&D.SKFX[id].motion,'시전 직후');
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,1,i+1));
        const visible=()=>g.getImageData(0,0,v.W,v.H).data.some(x=>x);
        function draw(){
          g.clearRect(0,0,v.W,v.H);
          for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(visible()===!a.cut,'전기 침 '+m.t);
        }
        draw();
        let shots=0,hits=0,slow=[],loss=[],gifts=[],finished=false;
        const dt=mode==='batch'?.26:.05;
        for(let i=1;i*dt<2.5;i++){
          if(mode==='cancel'&&i===3)u.dead=true;
          m.t=i*dt;m.seqTick(dt);const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          const beats=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          shots+=beats.length;hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          slow.push(...events.filter(e=>e.t==='status'&&e.s==='slow').map(e=>e.id));
          for(const e of events)if(e.t==='gauge'&&e.by===u.id)(e.v>0?gifts:loss).push({id:e.id,n:Math.abs(e.v)});
          if(beats.some(e=>e.t==='beat')){
            finished=true;check(a.end===v.gclk,'마지막 방전');
            if(mode==='full'&&big){
              const p=v.scenes[0];g.clearRect(0,0,v.W,v.H);
              p.motion(g,p,.5,v);check(visible(),'동료에게 전기 보내기');
              friends.forEach(o=>o.veil=true);g.clearRect(0,0,v.W,v.H);
              p.motion(g,p,.5,v);check(!visible(),'숨은 동료');friends.forEach(o=>o.veil=false);
            }
          }
          check(a.shots.length===shots&&a.shots.reduce((n,b)=>n+b.hits.length,0)===hits,'타격 '+i);
          check(a.slow.map(h=>h.id).join()===slow.join(),'둔화');
          check(JSON.stringify([a.loss,a.gifts])===JSON.stringify([loss,gifts]),'게이지');
          check(finished||(!slow.length&&!loss.length&&!gifts.length),'마지막 방전 전');
          check(a.cut===(mode==='cancel'&&i>=3),'중단');
          if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤 자세');
          if(beats.length||i===3||finished&&m.t-a.end<.23)draw();
        }
        const n=mode==='miss'?0:foes.length;
        check(shots===(a.cut?big?1:0:big?4:1)&&hits===n*shots,'타격 수 '+shots+' '+hits);
        check(slow.length===(a.cut||mode==='immune'?0:n),'둔화 수');
        check(loss.length===(a.cut||mode==='empty'?0:n)&&loss.every(h=>h.n===(big?40:30)/(mode==='boss'?2:1)),'적 게이지');
        if(mode!=='inherit')check(gifts.length===(!big||a.cut||mode==='cap'?0:mode==='empty'?3:2)&&gifts.every(h=>h.n===20),'아군 게이지 '+gifts.length);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='48,0,true','전기 침, 둔화, 게이지, 계승, 중단과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'widow',[5,6,8,10,12,15,19],(mark,labels)=>{
    if(mark===12)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('4타씩')&&labels.every(x=>x.includes('5명 둔화')),'기본과 각성');
  });
};
