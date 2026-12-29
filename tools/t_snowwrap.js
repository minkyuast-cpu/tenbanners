// 시전이 끊긴 뒤에도 이미 입은 목도리는 방어가 남은 동안만 따라간다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('한울','mon'),before=JSON.stringify(save);
    const views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','batch','calm','lite','low','off','cancel','top','healthy','filled',
      'clean','strong','same','dispel','replace','expiry','reset','over','gone','dead','lost'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      const id=D.wiUlt('olaf',big),key=mode==='inherit'||mode==='live'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const duel=mode==='arena'||mode==='live',v=views[+duel];
      let m,u,cast,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'olaf',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:17,hall:true,live:mode==='live'});
        m=d.sim;u=face>0?d.A:d.B;rows=D.ARENA.map;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(key!==id)u.skills=[key];
        cast=()=>m.cast(u,key,null,key===id);
      }else{
        const s=D.skillSample('mon',D.WI.olaf,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(face<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side),pal=duel?u:team[1],foe=m.live(face>0?'enemy':'ally')[0];
      team.forEach(o=>o.face=face);
      if(mode==='strong')pal.buffs.def={p:70,t:21};
      if(mode==='healthy')team.forEach(o=>o.hp=o.mhp);
      if(mode==='filled')team.forEach(o=>o.gauge=100);
      if(mode==='top')m.moveTo(u,face>0?1:9,1);
      if(mode!=='clean')pal.st.poison={p:1,t:3};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:26});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='low';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],issued=[],gear=o=>M.worn(v,v.vu[o.id],'plate');
      function read(){
        const ev=m.drain();
        for(const e of [...ev]){
          if(['ultPulse','beat'].includes(e.t)){
            check(e.ids&&e.ids.length,'대상');
            taps.push({at:v.gclk,heal:[],clean:[],gauge:[]});
          }
          if(e.t==='heal'&&e.v>0&&!e.drain)taps.at(-1).heal.push({id:e.id,n:e.v});
          if(e.t==='cleanse')taps.at(-1).clean.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)taps.at(-1).gauge.push(e.id);
          if(e.t==='buff'&&e.s==='def'&&e.p>0){
            if(mode!=='same'||e.id!==pal.id)issued.push(e.id);
            else{pal.buffs.def={...pal.buffs.def};ev.push({...e});}
          }
        }
        v.handle(ev);
      }
      m.drain();v.skClock();check(cast(),'시전');read();
      const c=v.skLast[u.id],a=c.snow,w=v.vu[pal.id];
      check(c.id===id&&a.big===big&&a.s===face&&D.SKFX[id].motion,'기본과 각성');
      check(taps.length===1&&taps[0].clean.join()===(!big||mode==='clean'?'':pal.id),'첫 정화');
      check(issued.join()===a.party.join()&&gear(u)&&!gear(foe),'방어를 받은 동료');
      check(gear(u).buff===u.buffs.def&&gear(u).buff.t===(big?12:10)&&gear(u).buff.p===(big?25:20),'강화 수치');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pixels.length;i++)sum+=pixels[i]*(i%4093+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=frame(),dt=mode==='batch'?2:.05;
      check(!!first===(mode!=='off'),'시작');
      for(let i=1;i<=80;i++){
        if(i===4&&mode==='cancel')u.dead=true;
        if(i===7&&mode==='lost')pal.dead=true;
        v.time=m.t=i*dt;m.seqTick(dt);v.skClock();read();v.skFrame(dt);
        check(JSON.stringify(taps)===JSON.stringify(a.beats),'치유 정화 게이지');
        if(i===2&&first)check((frame()===first)===v.calmN&&(!v.calmN||!v.shake),'동작 줄이기');
        if(a.cut)check(!frame()&&!a.end&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&gear(pal),'중단 뒤 방어 유지');
        if(mode==='lost'&&pal.dead)check(!gear(pal),'도중 전사');
        if(mode==='full'&&i===(big?40:28)){
          check(frame()&&frame()!==first,'눈송이');
          if(big){
            const p=v.scenes[0],shower=t=>paint(()=>p.motion(g,p,t,v)),q=shower(.37);
            check(q&&q!==shower(.68),'끝동작');
            pal.veil=true;check(shower(.37)!==q,'숨은 아군');pal.veil=false;
            u.dead=true;check(!shower(.37)&&!frame()&&gear(pal),'이미 받은 방어');u.dead=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&taps.length===(a.cut?1:big?5:3),'박자');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
      check(c.sn<=c.B.shapes&&c.pn<=c.B.parts,'예산');
      if(mode==='healthy')check(taps.every(b=>!b.heal.length)&&team.every(gear),'건강한 동료');
      if(mode==='filled')check(taps.every(b=>!b.gauge.length),'가득 찬 게이지');
      if(mode==='full')check(taps[0].gauge.length&&taps.slice(1).every(b=>!b.gauge.length&&!b.clean.length),'첫 회복에만');
      const guard=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'pike_6',pose,step,2));
      const idle=guard();
      if(['lost','strong','same'].includes(mode))check(!idle,'강화가 빠진 동료');
      else{
        const r=gear(pal);check(idle&&r.buff===pal.buffs.def&&r.a===a,'남은 방어');
        w.t=.5;const left=guard('',1),right=guard('',2);w.t=1;
        pal.busy=0;pal.gauge=100;m.attack(pal,foe);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;const atk=guard('atk');w.lunge=null;
        m.hurt(pal,1,foe);v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;const hit=guard('hit');w.hit=null;
        check(new Set([idle,left,right,atk,hit]).size===(v.calmN?1:5),'걷기 공격 피격');
        pal.veil=true;check(!guard(),'숨기');pal.veil=false;check(guard(),'다시 보임');
        if(mode==='replace')pal.buffs.def={...pal.buffs.def};
        else if(mode==='expiry'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<245;j++){m.tick(.05);m.drain();check(!!gear(pal)===!!pal.buffs.def,'만료 시각');}
        }else if(mode==='reset')v.skReset();
        else if(mode==='over')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')pal.dead=true;
        else delete pal.buffs.def;
        check(!guard(),'해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='96,0,true','눈구름과 목도리 양쪽, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'olaf',[6,10,15,19,22,26,30],(mark,labels)=>{
    if(mark===6)L.assert(labels.every(s=>s==='2명 회복 · 3명 방어 강화'),'첫 회복과 목도리');
    if(mark===26)L.assert(labels[0].includes('3회')&&labels[1].includes('5회'),'세 번과 다섯 번의 회복');
  });
};
