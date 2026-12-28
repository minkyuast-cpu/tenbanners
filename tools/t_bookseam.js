// 공격 강화는 첫 장부터 시작한다. 두 번과 다섯 번의 회복, 시전 중단, 칼의 수명을 양쪽에서 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'dokja'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','mirror','inherit','lite','auto','calm','batch','cancel','far','larger','same','health','dead','zero','noGauge','remove','replace','expire','reset','gone','veil','win','duel','live'];
    const views=[new D.View(cv),new D.View(cv)];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('dokja',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let s,m,u,foe,cast;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'mon',ult:id,wiShow:'dokja',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,null,!inherit);
      }else{
        s=D.skillSample('mon',D.WI.dokja,key,true);m=s.sim;u=m.byId[m.heroId];foe=m.live('enemy')[right?4:0];cast=s.cast;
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
      const c=v.skLast[u.id],q=c.qid,a=c.book,steps=v.skfx.filter(o=>o.a===a);
      const w=v.vu[ally.id],actor=v.vu[u.id],wear=o=>M.worn(v,v.vu[o.id],'rally');
      check(c.id===id&&a.big===big&&a.s===side&&steps.length===2&&D.SKFX[id].motion,'준비');
      check(a.pulses.length===1&&!a.end&&a.pulses[0].at===v.gclk,'시전과 동시에 첫 회복');
      const blades=!['same','larger'].includes(mode),cleansed=big&&mode!=='health';
      check(a.pulses[0].clean.join()===(cleansed?ally.id:'')&&!!ally.st.poison===(!big&&mode!=='health'),'정화');
      check(!wear(foe)&&team.every(o=>!!wear(o)===(blades||o!==ally)),'공격이 오른 아군에게만');
      check(wear(u).buff===u.buffs.atk&&wear(u).buff.t===(big?12:10)&&wear(u).buff.p===(big?20:15),'공격 강화 시간과 힘');
      if(mode==='noGauge')check(!a.pulses[0].quick.length,'이미 찬 게이지');
      if(mode==='health')check(!a.pulses[0].heal.length,'이미 찬 체력');
      const pulses=[];
      function read(events){
        for(const e of events){
          if(e.qid===q&&['beat','ultPulse'].includes(e.t))pulses.push({heal:[],quick:[]});
          if(e.t==='heal'&&e.v>0&&!e.drain)pulses.at(-1).heal.push(e.id);
          if(e.t==='gauge'&&e.v>0&&e.by===u.id)pulses.at(-1).quick.push(e.id);
        }
        check(JSON.stringify(pulses)===JSON.stringify(a.pulses.map(({heal,quick})=>({heal,quick}))),'치유와 게이지');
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
      read(ev);const initial=frame();check(initial,'첫 장');
      const dt=mode==='batch'?2.02:.05;
      for(let i=1;i<=(mode==='batch'?22:72);i++){
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);read(events);
        if(mode==='calm'&&i===2)check(frame()===initial,'동작 줄이기');
        if(a.cut)check(!a.end&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!wear(u)&&!frame(),'중단');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.pulses.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 회복');
          if(big&&mode==='full'){
            const p=v.scenes[0],old=p.t;
            const finish=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,0);M.draw(v,g,1);p.t=old;});
            const peak=finish(.38);check(peak&&peak!==finish(.71),'나눠 주는 책');
            ally.veil=true;check(finish(.38)!==peak,'숨은 동료 제외');ally.veil=false;
            u.veil=true;check(!finish(.38),'숨은 시전자');u.veil=false;
            for(const flag of ['lowFx','lite','calmN']){
              v[flag]=true;check(!finish(.38),'여운 줄이기');v[flag]=false;
            }
          }
        }
      }
      check(a.cut===(mode==='cancel')&&pulses.length===(a.cut?1:big?5:2),'회복 횟수');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(blades){
        const r=wear(ally),b=ally.buffs.atk;check(r&&r.a===a&&r.buff===b&&gear(),'책갈피 칼 유지');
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
  L.assert(report.join()==='96,0,true','두 장과 다섯 장의 회복, 강화와 중단, 전당, 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('dokja');});
  await page.waitForFunction(()=>[...document.querySelectorAll('.sg-pair small')].some(o=>o.innerText.includes('3회')));
  await shot('running');await L.closeAll(page);
  await require('./skill-replay')(page,shot,L,'dokja',[5,7,10,12,15,17,19,21,24,26,28,30,34,38],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(s=>s.includes('2명 회복 · 3명 공격 강화')),'첫 박자에 이미 공격 강화');
    if(mark===24)L.assert(labels[0].includes('2명 회복 · 2회 · 3명 공격 강화')&&labels[1].includes('2명 회복 · 5회 · 3명 공격 강화'),'두 번과 다섯 번');
  });
};
