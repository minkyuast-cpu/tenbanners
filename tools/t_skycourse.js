// 비행과 발걸음이 서로 다른 순서로 걸리고 풀릴 때 별과 발밑 표시를 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'peterpan'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let runs=0,paths=0,peak=0,comet,hull,sail;
    const M=D.ultMotion,begin=g.beginPath.bind(g),image=g.drawImage.bind(g);
    g.beginPath=()=>{paths++;begin();};
    // 꼬리 양 끝을 한꺼번에 찍어 놓아도 통과하지 않도록 실제 별의 자리를 잰다.
    g.drawImage=function(cv,x,y,w,h){
      if(w===36&&h===36)comet=g.getTransform();
      if(w===38&&h===9)hull=g.getTransform();
      if(w===14&&h===12)sail=g.getTransform();
      image(cv,x,y,w,h);
    };
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','batch','group','strong','remove','edge']){
        const base=D.wiUlt('peterpan',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('fly',D.WI.peterpan,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const buddy=m.live('ally')[1];
        if(mode==='group')for(let i=1;i<=3;i++)m.add({...buddy,id:'sky'+i,x:i,y:1});
        if(mode==='edge')m.moveTo(u,1,1);
        if(mode==='strong')buddy.buffs.quick={p:80,t:9};
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=-o.face;});
        v.setScene(m,{rows:s.rows,theme:'grass',seed:32,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),skill=start.find(e=>e.t==='skill'&&e.sk===key),q=skill.qid;
        v.handle(start);
        const a=v.skSeq[q].course,p=v.skfx.find(o=>o.a===a);
        check(a.big===big&&p&&a.s===(right?-1:1)&&D.SKFX[base].motion,'방향');
        check(skill.dur===(big?.35:.18)&&a.end==null,'다음 박자');
        let lifted=[],fast=[];const route=[],ship=[];
        function compare(ev){
          for(const e of ev){
            if(e.t==='wiMark'&&e.k==='aloft'){
              check(e.dur===(big?14:10)&&e.id===u.id,'비행 시간');
              lifted.push(...e.ids);
            }
            if(e.t==='buff'&&e.s==='quick'){
              check(e.p===(big?30:20)&&m.byId[e.id].buffs.quick.t===(big?14:10),'행동 소모');
              fast.push(e.id);
            }
          }
          check(a.stars.map(b=>b.id).join()===lifted.join()&&a.speed.map(b=>b.id).join()===fast.join(),'실제 동료');
          for(const w of Object.values(v.vu)){
            check(!!M.worn(v,w,'borrowed')===(!w.u.dead&&lifted.includes(w.u.id)),'받은 날개 '+w.u.id);
            check(!!M.worn(v,w,'pace')===(!w.u.dead&&fast.includes(w.u.id)),'받은 가루 '+w.u.id);
          }
          check(a.stars.every(b=>b.until===m.byId[b.id]._wAir)&&a.speed.every(b=>b.b===m.byId[b.id].buffs.quick),'남은 시간');
        }
        compare(start);
        const nAir=mode==='group'&&big?5:3,nFast=mode==='strong'?2:mode==='group'?6:3;
        check(lifted.length===(big?0:nAir)&&fast.length===(big?nFast:0),'첫 박자 '+lifted+' '+fast);
        function draw(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          return g.getImageData(0,0,v.W,v.H).data.some(c=>c);
        }
        const render=()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        for(let i=1;i<=65;i++){
          if(i===1&&mode==='cancel')u.dead=true;
          const dt=mode==='batch'&&i===1?.52:.04;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          check(a.cut===(mode==='cancel'),'중단');
          if(a.cut)check(!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast,'중단 후');
          if(i===3||ev.length)check(draw(render)===!a.cut,'그림 '+i);
          if(!a.cut&&v.gclk<=skill.dur+(big?1.92:1.24)&&mode!=='batch'&&mode!=='remove'){
            paths=0;comet=hull=sail=null;render();
            check(!!hull===(big&&a.lift!=null&&(v.calmN||v.gclk-a.lift>.88)),'각성 비행 뒤에 돛단배');
            if(hull)ship.push({x:hull.e*a.s,y:hull.f,h:Math.hypot(sail.c,sail.d)/Math.hypot(hull.a,hull.b)});
            const radius=comet&&17*Math.hypot(comet.a,comet.b);
            check(comet&&Math.min(comet.e,v.W-comet.e,comet.f,v.H-comet.f)>=radius,'별 끝까지 화면 안에 있음');
            route.push({x:comet.e*a.s,y:comet.f});
            const scene=v.scenes[0];
            if(scene&&scene.motion)scene.motion(g,scene,.4,v);
            peak=Math.max(peak,paths);
            check(paths<=40,'경로 수 '+paths);
          }
          if(!ev.length)continue;
          compare(ev);
          if(!ev.some(e=>e.t==='beat'&&e.qid===q))continue;
          check(a.end===v.gclk&&lifted.length===nAir&&fast.length===nFast,'둘째 박자');
          check(big?a.fast===0&&a.lift===a.end:a.lift===0&&a.fast===a.end,'두 효과 순서');
          for(const result of ['win','lose']){
            m.result=result;
            check(!draw(render),'종료 뒤 하늘');
            if(v.scenes[0]&&big)check(!draw(()=>v.scenes[0].motion(g,v.scenes[0],.42,v)),'종료 뒤 날개');
          }
          m.result=null;
          if(mode==='remove'){
            const scene=v.scenes[0],finish=()=>scene.motion(g,scene,.42,v);
            if(big)check(draw(finish),'별자리 마무리');
            m.units.forEach(w=>{w._wAir=0;delete w.buffs.quick;});
            if(big)check(!draw(finish),'비행 종료');
            draw(render);
            check(!g.getImageData(0,49,v.W,90).data.some(c=>c),'발밑 표시 종료');
          }
        }
        check(!v.skSeq[q]&&!v.skfx.includes(p)&&!v.scenes.length,'모두 걷힘');
        check((a.end==null)===a.cut,'마지막 시각');
        if(ship.length){
          const first=ship[0],last=ship.at(-1);
          if(v.calmN)check(ship.every(o=>o.x===first.x&&o.y===first.y&&o.h===first.h),'고정된 배');
          else check(last.x>first.x+30&&last.y<first.y&&last.h>first.h*2,'돛을 펼치고 날아가는 배');
        }
        if(route.length){
          const distance=route.at(-1).x-route[0].x;
          const turn=route.some((p,i)=>i&&p.x<route[i-1].x-.1);
          if(v.calmN)check(route.every(p=>p.x===route[0].x&&p.y===route[0].y),'고정된 별');
          else check(distance>117&&turn===big,'긴 비행과 각성 회전 '+distance+' '+turn);
        }
        const w=v.vu[buddy.id];
        function area(slot,pose){
          const r=M.worn(v,w,slot);if(!r)return 0;
          g.clearRect(0,0,v.W,v.H);M.dress(g,r,w,v,80,60,slot==='pace',null,pose,0,3);
          const data=g.getImageData(0,0,v.W,v.H).data;
          let count=0;for(let j=3;j<data.length;j+=4)if(data[j])count++;
          return count;
        }
        if(mode==='cancel'||mode==='remove'){
          check(!!area('borrowed')===(a.cut&&!big)&&!!area('pace')===(a.cut&&big),'먼저 받은 효과만 남는다');
        }else{
          w.t=1;
          const idle=area('pace'),atk=area('pace','atk');
          check(mode==='strong'?!idle&&!atk:idle&&(v.calmN?atk===idle:atk>idle),'다음 공격의 별가루 '+idle+' '+atk);
          const wing=area('borrowed');
          check(wing>0,'남은 날개');
          buddy.veil=true;check(!area('borrowed')&&!area('pace'),'숨었을 때');buddy.veil=false;
          buddy.buffs.quick={...buddy.buffs.quick};
          check(!area('pace')&&area('borrowed')===wing,'같은 속도 교체');
          buddy._wAir+=1;
          check(!area('borrowed'),'다른 비행으로 교체');
          m.result=right?'lose':'win';
          const caster=v.vu[u.id];
          check(!M.worn(v,caster,'borrowed')&&!M.worn(v,caster,'pace'),'승패 직후');
        }
        runs++;
      }
    return [runs,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(report.slice(0,3).join()==='44,0,true','비행과 발걸음, 절약, 계승, 중단, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'peterpan',[5,6,8,10,12,16],(mark,labels)=>{
    if(mark===5)L.assert(labels[0].includes('3명 10초 비행')&&labels[1].includes('강화 먼저')&&!labels[1].includes('초 비행'),'처음부터 비행');
    if(mark===10)L.assert(labels[1].includes('3명 14초 비행'),'각성 뒤 비행');
  });
};
