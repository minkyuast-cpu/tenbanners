// 첫 회복과 최대 체력 상승, 두 번째와 여섯 번째 박자, 방어 붕대의 수명을 따로 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'shoko'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','mirror','inherit','lite','auto','calm','batch','cancel','far','larger','same','health','dead','zero','repeat','remove','replace','expire','reset','gone','veil','win','duel','live'];
    const views=[new D.View(cv),new D.View(cv)];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('shoko',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let s,m,u,foe,cast;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'mon',ult:id,wiShow:'shoko',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,null,!inherit);
      }else{
        s=D.skillSample('mon',D.WI.shoko,key,true);m=s.sim;u=m.byId[m.heroId];foe=m.live('enemy')[right?4:0];cast=s.cast;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{
            if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';
            o.face=-o.face;o.x=10-o.x;m.place(o);
          });
        }
      }
      const team=m.live(u.side),ally=duel?u:team[1],side=right?-1:1;
      u.face=side;
      if(mode==='far')m.moveTo(ally,1,1);
      if(mode==='larger')ally.buffs.def={p:100,t:15};
      if(mode==='repeat')team.forEach(o=>{o.hp=o.mhp;o._wMhp=big?12:8;});
      if(mode==='health')team.forEach(o=>o.hp=o.mhp);
      else ally.st.poison={p:1,t:3};
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:20,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(cast(),'시전');
      const ev=m.drain();
      if(big&&mode==='same'){
        ally.buffs.def={...ally.buffs.def};
        ev.push({t:'buff',id:ally.id,s:'def',p:ally.buffs.def.p});
      }
      v.handle(ev);
      const c=v.skLast[u.id],q=c.qid,a=c.suture,steps=v.skfx.filter(o=>o.a===a);
      const w=v.vu[ally.id],actor=v.vu[u.id],wear=o=>M.worn(v,v.vu[o.id],'plate');
      check(c.id===id&&a.big===big&&a.s===side&&steps.length===2&&D.SKFX[id].motion,'준비');
      check(a.pulses.length===1&&!a.end&&a.pulses[0].at===v.gclk,'시전과 동시에 첫 회복');
      check(a.pulses[0].clean.join()===(mode==='health'?'':ally.id)&&!ally.st.poison,'첫 정화');
      const wrapped=big&&!['larger','same'].includes(mode);
      check(!wear(foe)&&team.every(o=>!!wear(o)===(big&&(wrapped||o!==ally))),'방어가 오른 아군에게만');
      check(a.party.length===(big?team.length-(wrapped?0:1):0),'붕대 수');
      if(big)check(wear(u).buff===u.buffs.def&&wear(u).buff.t===12&&wear(u).buff.p===15,'방어 강화 시간과 힘');
      if(mode==='repeat')check(!a.pulses[0].heal.length,'최대 체력이 이미 오른 아군');
      if(mode==='health')check(a.pulses[0].heal.length===team.length,'최대 체력만 오른 아군');
      if(mode==='full'){
        check(team.every(o=>o._wMhp===(big?12:8)),'최대 체력 상승');
        check(ev.filter(e=>e.t==='heal'&&e.id===ally.id).length===2&&a.pulses[0].heal.filter(k=>k===ally.id).length===1,'겹친 회복 합치기');
      }
      const beats=[];
      function read(events){
        for(const e of events){
          if(e.qid===q&&['beat','ultPulse'].includes(e.t)){
            check(e.ids&&e.ids.includes(u.id)&&!e.ids.includes(foe.id),'회복 대상 신호');
            beats.push({heal:[],clean:[]});
          }
          const b=beats.at(-1);
          if(e.t==='heal'&&e.v>0&&!e.drain&&!b.heal.includes(e.id))b.heal.push(e.id);
          if(e.t==='cleanse')b.clean.push(e.id);
        }
        check(JSON.stringify(beats)===JSON.stringify(a.pulses.map(({heal,clean})=>({heal,clean}))),'실제 회복과 정화');
      }
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const gear=(step=0,pose='')=>paint(()=>{if(wear(ally))M.dress(g,w.plate,w,v,88,78,true,'mon_6',pose,step,2);});
      read(ev);const initial=frame();check(initial,'진료 가방');
      u.veil=true;check(!frame(),'숨은 시전자');u.veil=false;
      const dt=mode==='batch'?2.28:.05;
      for(let i=1;i<=(mode==='batch'?22:72);i++){
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);read(events);
        if(i===2&&mode!=='batch')check((frame()===initial)===v.calmN,'준비 동작과 움직임 줄이기');
        if(events.some(e=>e.qid===q&&e.t==='ultPulse'))check(a.pulses.at(-1).at===v.gclk&&frame(),'맥박');
        if(a.cut)check(!a.end&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!wear(u)&&!frame(),'중단');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.pulses.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 회복');
          if(big&&mode==='full'){
            const p=v.scenes[0],old=p.t;
            const finish=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,0);M.draw(v,g,1);p.t=old;});
            const peak=finish(.63);check(peak&&peak!==finish(.25),'가위와 잘려 나간 붕대');
            ally.veil=true;check(finish(.63)!==peak,'숨은 동료 제외');ally.veil=false;
            u.veil=true;check(!finish(.25),'숨은 시전자');u.veil=false;
            for(const flag of ['lowFx','lite','calmN']){
              v[flag]=true;check(!finish(.38),'여운 줄이기');v[flag]=false;
            }
          }
        }
      }
      check(a.cut===(mode==='cancel')&&beats.length===(a.cut?1:big?6:2),'회복 횟수');
      if(mode==='full'){
        const times=big?[0,.432,.864,1.296,1.728,2.16]:[0,1];
        check(a.pulses.every((b,i)=>b.at>=times[i]-.001&&b.at<times[i]+.051),'회복 시각');
      }
      if(big&&mode==='batch')check(a.pulses.slice(1).every(b=>b.at===a.end.at),'한 묶음 안의 회복');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(wrapped){
        const r=wear(ally),b=ally.buffs.def;check(r&&r.a===a&&r.buff===b&&gear(),'방어가 계속되는 동안 붕대 유지');
        // 평타로 몸 전체가 방향을 바꾸면 붕대만의 흔들림을 비교할 수 없다.
        if(foe.x!==ally.x)ally.face=foe.x>ally.x?1:-1;
        w.t=1;const idle=gear();w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
        if(['full','mirror','calm','auto','lite','duel','live'].includes(mode)){
          ally.busy=0;ally.gauge=100;m.attack(ally,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const swing=gear(0,'atk');w.lunge=null;
          foe.busy=0;foe.gauge=100;m.attack(foe,ally);v.handle(m.drain());
          check(w.hit,'피격');w.hit.t=.5;const hit=gear(0,'hit');w.hit=null;
          check(new Set([idle,walk,back,swing,hit]).size===(v.calmN?1:5),'걷기와 평타, 피격');
        }
        if(mode==='dead')ally.dead=true;
        else if(mode==='zero')b.p=0;
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')ally.buffs.def={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='veil')ally.veil=true;
        else if(mode==='win')m.result='win';
        else delete ally.buffs.def;
        check(!gear(),'해제');
        if(mode==='veil'){ally.veil=false;check(gear(),'다시 나타나기');}
      }else check(!gear(),'기본 또는 다른 강화');
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,true','두 번과 여섯 번의 회복, 방어와 중단, 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'shoko',[5,9,13,15,19,23,27,29,31,33,35,37],(mark,labels)=>{
    if(mark===5)L.assert(labels[0]==='3명 회복'&&labels[1]==='3명 회복 · 3명 방어 강화','첫 회복과 각성 방어');
    if(mark===27)L.assert(labels[0]==='3명 회복 · 2회'&&labels[1]==='3명 회복 · 6회 · 3명 방어 강화','두 번과 여섯 번');
  });
};
