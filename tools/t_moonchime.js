// 첫 회복에 걸린 둔화와 방어는 나머지 회복이 취소되어도 받은 이에게 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),before=JSON.stringify(D.G.save);
    const modes=['full','inherit','batch','lite','calm','out','move','cut','strong','immune','override','healthy','replace','expire','win','dead','reset'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      const id=D.wiUlt('mantis',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const sample=D.skillSample('mon',D.WI.mantis,key,true),m=sample.sim,u=m.byId[m.heroId];
      const team=m.live('ally'),pal=team[1],foe=m.live('enemy')[0];
      if(face<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      team.forEach(o=>o.face=face);
      if(mode==='healthy')team.forEach(o=>o.hp=o.mhp);
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='strong')pal.buffs.def={p:50,t:9};
      if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='out';v.sfx=()=>{};v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],drain=[],gift=()=>M.worn(v,v.vu[pal.id],'plate'),slow=()=>M.worn(v,v.vu[foe.id],'snare');
      function read(){
        const ev=m.drain();
        for(const e of [...ev]){
          if(['beat','ultPulse'].includes(e.t)){
            check(Array.isArray(e.ids)&&e.ids.length===(taps.length&&mode==='move'?0:5),'박자의 대상');taps.push({at:v.gclk,heal:[]});
          }
          if(e.t==='heal'&&e.v>0&&!e.drain)taps.at(-1).heal.push({id:e.id,n:e.v});
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)drain.push({id:e.id,n:-e.v});
          if(mode==='override'&&((e.t==='buff'&&e.id===pal.id)||(e.t==='status'&&e.id===foe.id)))ev.push({...e});
        }
        v.handle(ev);
      }
      m.drain();v.skClock();check(sample.cast(),'시전');read();
      const c=v.skLast[u.id],a=c.motionState,ward=big&&!['strong','override'].includes(mode);
      const caught=!['immune','override'].includes(mode);
      check(c.id===id&&a.big===big&&a.s===face&&D.SKFX[id].motion,'기본과 각성');
      check(a.beats.length===1&&!!gift()===ward&&!!slow()===caught,'첫 박자부터 표시');
      if(ward)check(gift().buff===pal.buffs.def&&gift().buff.p===25&&gift().buff.t===12,'방어');
      if(caught)check(foe.st.slow.t===(big?12:10)&&slow().full===foe.st.slow.t,'둔화');
      check(JSON.stringify(a.drain)===JSON.stringify(drain)&&pal.gauge===(big?75:55)&&foe.gauge===(big?0:15),'행동 게이지');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복원');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pixels.length;i++)sum+=pixels[i]*(i%4093+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=frame(),dt=mode==='batch'?1.6:.05;
      check(!!first===(mode!=='out'),'첫 종');
      for(let i=1;i<=(dt>1?12:62);i++){
        if(i===5&&mode==='cut')u.dead=true;
        if(i===5&&mode==='move')m.moveTo(u,1,1);
        v.time=m.t=i*dt;m.seqTick(dt);v.skClock();read();v.skFrame(dt);
        if(i===2&&first)check((frame()===first)===v.calmN&&(!v.calmN||!v.shake),'동작 줄이기');
        if(i===6&&a.cut)check(!frame()&&!a.end&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast,'중단');
        if(i===33&&big&&mode==='full'){
          const p=v.scenes[0],old=p.t;
          const end=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
          const full=end(.36);check(full&&full!==end(.68),'각성 잎 방패');
          pal.veil=true;check(full!==end(.36),'숨은 아군');pal.veil=false;
        }
      }
      const cut=mode==='cut'||mode==='move'&&big;
      check(a.cut===cut&&taps.length===(cut?1:big?4:2)&&a.beats.length===taps.length,'회복 횟수');
      const times=big?[0,.489333,.978667,1.468]:[0,1];
      taps.forEach((b,i)=>{
        check(b.at===a.beats[i].at&&b.at>=times[i]-.001&&b.at<times[i]+dt+.001,'회복 시각');
        check(JSON.stringify(b.heal)===JSON.stringify(a.beats[i].heal),'실제 회복량');
        if(mode==='healthy')check(!b.heal.length,'완쾌');
      });
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'연출 종료');
      check(!!gift()===ward&&!!slow()===caught,'시전이 끝나도 받은 효과 유지');
      for(const o of [foe,pal]){
        const w=v.vu[o.id],trace=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
        const idle=trace(),active=o===foe?caught:ward;
        check(!!idle===active,'남은 효과만 그림');
        if(!active)continue;
        w.t=.5;const left=trace('',1),right=trace('',2);w.t=1;
        check(new Set([idle,left,right]).size===(v.calmN?1:3),'양 발');
        w.lunge={t:.5};check((trace('atk')===idle)===v.calmN,'공격');w.lunge=null;
        w.hit={t:.2};check((trace('hit')===idle)===v.calmN,'피격');w.hit=null;
        o.veil=true;check(!trace(),'은신');o.veil=false;check(trace()===idle,'다시 등장');
      }
      if(mode==='expire'){m.tick(12.1);check(!pal.buffs.def&&!foe.st.slow,'시간 만료');}
      else if(mode==='replace'){if(big)pal.buffs.def={...pal.buffs.def};foe.st.slow={...foe.st.slow};}
      else if(mode==='reset')v.skReset();
      else if(mode==='win')m.result='win';
      else if(mode==='dead')foe.dead=pal.dead=true;
      else{delete pal.buffs.def;delete foe.st.slow;}
      check(!gift()&&!slow(),'효과 회수');count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='68,0,true','꽃 풍경, 둔화, 방어 강화와 저장 '+report);
  await require('./skill-replay')(page,shot,L,'mantis',[6,11,17,22,29],(t,labels)=>{
    if(t===29)L.assert(labels[0].includes('2회')&&labels[1].includes('4회')&&labels.every(s=>s.includes('5명 둔화')),'회복 박자와 둔화된 적');
  });
};
