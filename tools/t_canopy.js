// 첫 회복부터 막아 주는지, 치유와 정화가 실제로 된 곳만 비추는지, 지붕을 접고도 방패가 남는지 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'sue'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','lite','auto','calm','batch','cancel','far','larger','same','health','block','replace','expire','reset','gone','veil','win','duel','live'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('sue',big),inherit=['inherit','live'].includes(mode),key=inherit?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=new D.View(cv);
      let s,m,u,foe,cast;
      if(duel){
        const spec=D.arenaSpec(D.G.save,'h');
        Object.assign(spec,{cls:'mon',ult:id,wiShow:'sue',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:inherit});
        m=d.sim;u=right?d.B:d.A;foe=right?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(inherit)u.skills=[key];
        cast=()=>m.cast(u,key,null,!inherit);
      }else{
        s=D.skillSample('mon',D.WI.sue,key,true);m=s.sim;u=m.byId[m.heroId];foe=m.live('enemy')[right?4:0];cast=s.cast;
        if(right)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=o.side==='ally'?1:-1;});
      }
      const team=m.live(u.side),ally=duel?u:team[1],side=right?-1:1;
      u.face=side;
      if(mode==='far')m.moveTo(ally,1,1);
      if(mode==='larger')ally.buffs.shd={p:1e6,t:3};
      if(mode==='health')team.forEach(o=>o.hp=o.mhp);
      else ally.st.poison={p:1,t:3};
      v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:20,pois:[],decor:[]});
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(cast(),'시전');
      const ev=m.drain();
      if(mode==='same'){
        ally.buffs.shd={...ally.buffs.shd};
        ev.push({t:'buff',id:ally.id,s:'shd',p:Math.round(ally.buffs.shd.mx)});
      }
      v.handle(ev);
      const c=v.skLast[u.id],q=c.qid,a=c.canopy,steps=v.skfx.filter(o=>o.a===a);
      const w=v.vu[ally.id],actor=v.vu[u.id],wear=o=>M.worn(v,v.vu[o.id],'vow');
      check(c.id===id&&a.big===big&&a.s===side&&steps.length===2&&D.SKFX[id].motion,'준비');
      check(a.pulses.length===1&&!a.end&&a.pulses[0].at===v.gclk,'시전과 동시에 첫 회복');
      check(a.pulses[0].clean.join()===(mode==='health'?'':ally.id)&&!ally.st.poison,'정화');
      check(team.every(o=>!!wear(o)===(mode!=='same'||o!==ally))&&!wear(foe),'실제로 받은 사람');
      check(wear(u).shd===u.buffs.shd&&wear(u).shd.t===(big?14:12),'보호막 시간');
      if(mode==='larger')check(w.vow.full===1e6,'큰 보호막');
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
      const gear=()=>paint(()=>{if(wear(ally))M.dress(g,w.vow,w,v,88,78,true,'mon_6','',0,2);});
      read(ev);const initial=frame();check(initial,'첫 유리');
      const dt=mode==='batch'?1.68:.05;
      for(let i=1;i<=(mode==='batch'?18:64);i++){
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);read(events);
        if(mode==='calm'&&i===2)check(frame()===initial,'동작 줄이기');
        if(a.cut)check(!a.end&&!v.ultDim&&!actor.cast&&!v.scenes.length&&!wear(u)&&!frame(),'중단');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.pulses.at(-1)&&a.end.at===v.gclk&&frame(),'마지막 회복');
          if(big&&mode==='full'){
            const p=v.scenes[0],finish=()=>p.motion(g,p,.38,v);
            const picture=paint(finish);check(picture,'유리 조각 돌려받기');
            ally.veil=true;check(paint(finish)!==picture,'숨은 사람 제외');ally.veil=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&pulses.length===(a.cut?1:big?4:2),'회복 횟수');
      check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 끝');
      if(mode!=='same'){
        const r=w.vow,b=r.shd;check(b===ally.buffs.shd&&r.a===a&&gear(),'받은 방패 유지');
        w.t=1;const idle=gear();w.t=.5;const walk=gear();w.t=1;
        if(['full','calm','auto','lite'].includes(mode)){
          ally.busy=0;ally.gauge=100;m.attack(ally,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const swing=gear();w.lunge=null;
          check(new Set([idle,walk,swing]).size===(v.calmN?1:3),'걷기와 평타');
        }
        if(mode==='block'){
          const hp=ally.hp;m.hurt(ally,Math.ceil(b.p*.69),null);v.handle(m.drain());
          check(r.block===v.gclk&&ally.hp===hp&&b.p<r.full*.4&&gear()!==idle,'가로막기');
          const block=gear();v.gclk+=.4;check(gear()!==block&&gear()!==idle,'금 간 모서리');
          m.hurt(ally,b.p,null);v.handle(m.drain());
        }else if(mode==='reset')v.skReset();
        else if(mode==='replace')ally.buffs.shd={...b};
        else if(mode==='expire')b.t=0;
        else if(mode==='gone')w.gone=true;
        else if(mode==='veil')ally.veil=true;
        else if(mode==='win')m.result='win';
        else delete ally.buffs.shd;
        check(!gear(),'해제');
        if(mode==='veil'){ally.veil=false;check(gear(),'다시 나타나기');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','유리 방패와 네 번의 회복, 전당과 양쪽, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'sue',[5,7,9,10,12,14,16,19,21,24,27,32],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(s=>s.includes('2명 회복 · 3명 보호막')),'첫 박자에 이미 보호막');
    if(mark===24)L.assert(labels[0].includes('2명 회복 · 2회 · 3명 보호막')&&labels[1].includes('2명 회복 · 4회 · 3명 보호막'),'두 번과 네 번');
  });
};
