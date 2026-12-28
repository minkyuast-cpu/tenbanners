// 첫 박자의 현칼과 게이지, 기본의 늦은 정화와 각성의 네 차례 회복을 실제 사건에 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'brook'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','mirror','inherit','lite','auto','calm','batch','cancel','far','larger','same','health','dead','zero','noGauge','remove','replace','expire','reset','gone','veil','win','duel','live'];
    const views=[new D.View(cv),new D.View(cv)];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('brook',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let s,m,u,foe,cast;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'mon',ult:id,wiShow:'brook',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,null,!inherit);
      }else{
        s=D.skillSample('mon',D.WI.brook,key,true);m=s.sim;u=m.byId[m.heroId];foe=m.live('enemy')[right?4:0];cast=s.cast;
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
      if(mode==='larger')ally.buffs.atk={p:100,t:15};
      if(mode==='noGauge')team.forEach(o=>o.gauge=100);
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
      if(mode==='same'){
        ally.buffs.atk={...ally.buffs.atk};
        ev.push({t:'buff',id:ally.id,s:'atk',p:ally.buffs.atk.p});
      }
      v.handle(ev);
      const c=v.skLast[u.id],q=c.qid,a=c.fiddle,steps=v.skfx.filter(o=>o.a===a);
      const w=v.vu[ally.id],actor=v.vu[u.id],wear=o=>M.worn(v,v.vu[o.id],'rally');
      check(c.id===id&&a.big===big&&a.s===side&&steps.length===2&&D.SKFX[id].motion,'준비');
      check(a.strokes.length===1&&!a.end&&a.strokes[0].at===v.gclk,'첫 활을 그을 때 강화');
      const blades=!['same','larger'].includes(mode),cleansed=big&&mode!=='health';
      check(a.strokes[0].clean.join()===(cleansed?ally.id:'')&&!!ally.st.poison===(!big&&mode!=='health'),'정화');
      check(!wear(foe)&&team.every(o=>!!wear(o)===(blades||o!==ally)),'공격이 오른 아군에게만');
      check(wear(u).buff===u.buffs.atk&&wear(u).buff.t===(big?14:12)&&wear(u).buff.p===(big?25:20),'공격 강화 시간과 힘');
      if(mode==='noGauge')check(!a.strokes[0].gauge.length,'이미 찬 게이지');
      if(mode==='health')check(!a.strokes[0].heal.length,'이미 찬 체력');
      check(a.party.length===team.length-(blades?0:1),'강화된 아군 수');
      const beats=[];
      function read(events){
        for(const e of events){
          if(e.qid===q&&['beat','ultPulse'].includes(e.t))beats.push({heal:[],gauge:[],clean:[]});
          if(e.t==='heal'&&e.v>0&&!e.drain)beats.at(-1).heal.push(e.id);
          if(e.t==='cleanse')beats.at(-1).clean.push(e.id);
          if(e.t==='gauge'&&e.v>0&&e.by===u.id)beats.at(-1).gauge.push(e.id);
        }
        check(JSON.stringify(beats)===JSON.stringify(a.strokes.map(({heal,gauge,clean})=>({heal,gauge,clean}))),'치유와 게이지');
      }
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1997+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of steps)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const gear=(step=0,pose='')=>paint(()=>{if(wear(ally))M.dress(g,w.rally,w,v,88,78,true,'mon_6',pose,step,2);});
      read(ev);const initial=frame();check(initial,'시작 동작');
      u.veil=true;check(!frame(),'숨은 시전자');u.veil=false;
      const dt=mode==='batch'?2.02:.05;
      for(let i=1;i<=(mode==='batch'?22:72);i++){
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);read(events);
        if(i===2&&mode!=='batch')check((frame()===initial)===v.calmN,'준비 동작과 움직임 줄이기');
        if(events.some(e=>e.qid===q&&e.t==='ultPulse'))check(a.strokes.at(-1).at===v.gclk&&frame(),'회복 박자');
        if(a.cut)check(!a.end&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!wear(u)&&!frame(),'중단');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.strokes.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 활');
          if(!big&&mode!=='health')check(!ally.st.poison&&a.end.clean.includes(ally.id),'늦은 정화');
          if(big&&mode==='full'){
            const p=v.scenes[0],old=p.t;
            const finish=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,0);M.draw(v,g,1);p.t=old;});
            const peak=finish(.38);check(peak&&peak!==finish(.71),'현칼에 내려앉는 불꽃');
            ally.veil=true;check(finish(.38)!==peak,'숨은 동료 제외');ally.veil=false;
            u.veil=true;check(!finish(.38),'숨은 시전자');u.veil=false;
            for(const flag of ['lowFx','lite','calmN']){
              v[flag]=true;check(!finish(.38),'여운 줄이기');v[flag]=false;
            }
          }
        }
      }
      check(a.cut===(mode==='cancel')&&beats.length===(a.cut?1:big?4:2),'활 긋는 횟수');
      if(!a.cut&&mode==='full'){
        const expected=big?[0,1.58/3,1.58*2/3,1.58]:[0,.26];
        check(a.strokes.every((b,i)=>b.at>=expected[i]-.001&&b.at<expected[i]+.051),'활을 긋는 시각');
      }
      if(big&&mode==='batch')check(a.strokes.slice(1).every(b=>b.at===a.end.at),'한 묶음 안의 회복');
      if(!big)check(!a.strokes.some(b=>b.heal.length),'기본은 치유하지 않는다');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(blades){
        const r=wear(ally),b=ally.buffs.atk;check(r&&r.a===a&&r.buff===b&&gear(),'현칼 유지');
        w.t=1;const idle=gear(),hit=gear(0,'hit');w.t=.5;const walk=gear(1),back=gear(2);w.t=1;
        if(['full','mirror','calm','auto','lite','duel','live'].includes(mode)){
          ally.busy=0;ally.gauge=100;m.attack(ally,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const swing=gear();w.lunge=null;
          check((new Set([idle,walk,back]).size===(v.calmN?1:3))&&(hit===idle)===v.calmN&&(swing===gear())===v.calmN,'걷기와 피격, 평타');
        }
        if(mode==='dead')ally.dead=true;
        else if(mode==='zero')b.p=0;
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')ally.buffs.atk={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='veil')ally.veil=true;
        else if(mode==='win')m.result='win';
        else delete ally.buffs.atk;
        check(!gear(),'해제');
        if(mode==='veil'){ally.veil=false;check(gear(),'다시 나타나기');}
      }else check(!gear(),'다른 강화');
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,true','정화와 네 차례 회복, 강화와 중단, 전당, 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('brook');});
  await page.waitForFunction(()=>[...document.querySelectorAll('.sg-pair small')].some(o=>o.innerText.includes('2회')));
  await shot('running');await L.closeAll(page);
  await require('./skill-replay')(page,shot,L,'brook',[5,6,8,10,12,15,17,19,21,24,26,28,30,34],(mark,labels)=>{
    if(mark===5)L.assert(labels[0]==='3명 공격 강화'&&labels[1]==='2명 회복 · 3명 공격 강화','첫 박자에 이미 공격 강화');
    if(mark===24)L.assert(labels[0]==='3명 공격 강화'&&labels[1]==='2명 회복 · 4회 · 3명 공격 강화','네 번 회복');
  });
};
