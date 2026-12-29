// 붙잡은 한 사람과 공격을 낮춘 여러 사람의 표시를 따로 추적한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const views=[new D.View(cv),new D.View(cv)],save=D.G.save=D.newSave('봄','sha'),before=JSON.stringify(save);
    const modes=['basic','mirror','inherit','duel','live','boss','shield','batch','cut','walk','down','late','retie',
      'later','omit','mixed','lite','calm','off','step','gone','dead','reset','replace','expire','result'];
    let count=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('palpatine',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const duel=mode==='duel'||mode==='live',v=views[+duel],off=mode==='off',calm=mode==='calm';
      const sample=D.skillSample('sha',D.WI.palpatine,key,true);
      let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:27,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{if(mode!=='mirror')o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const f=foes[0];f.hp=f.mhp=1e6;f.face=-side;
      if(mode==='boss')f.role='boss';
      if(mode==='shield')f.buffs.shd={p:1e6,t:10};
      if(mode==='step')m.moveTo(foes[4],1,1);
      if(mode==='down')m.moveTo(f,u.x,u.y+3);
      Object.assign(u,{face:side,busy:0,cd:{},gauge:100,uc:100,mp:999,mmp:999});
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:sample.rows,theme:'grass',seed:21,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>!off;v.sfx=()=>{};v.liveDuel=mode==='live';v.lowFx=false;
      v.lite=mode==='lite';v.calmN=calm;v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      check(m.cast(u,key,f,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.arcJaw,w=v.vu[f.id],actor=v.vu[u.id];
      const paint=fn=>{
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;let sum=0;
        for(let j=0;j<px.length;j++)sum+=px[j]*(j%1291+1);
        return sum;
      };
      const art=kind=>paint(()=>v.skfx.forEach(p=>{if(p.a===a&&p.k===kind)D.skfx.KINDS[kind].draw(g,p,p.t/p.dur,v.time,v);}));
      const gear=(step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'','',step,2));
      const lock=()=>art('arcLock'),fork=()=>art('arcFork'),wear=o=>M.worn(v,v.vu[o.id],'smudge');
      const first=fork(),beats=big?18:9;
      check(c.id===id&&a.big===big&&a.target===f.id&&a.times.length===beats&&a.times.at(-1)===(big?2.45:1.903),'기술과 시각');
      check(!!first!==off&&!lock()&&!gear()&&!a.beats.length,'준비');
      f.veil=true;check(!fork(),'표적 은신');f.veil=false;
      const hits=[],loss=[];let hold;
      for(let j=1;j<80;j++){
        if(mode==='cut'&&j===1||mode==='walk'&&j===21)m.moveTo(u,u.x,u.y-1);
        if(mode==='late'&&j===21)u.dead=true;
        const dt=mode==='batch'&&j===1?2.5:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||(e.t!=='buff'&&e.t!=='wiHold'));
        for(const h of ev){
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')hits.push(h.id);
          if(h.t==='buff'&&h.s==='atk'&&(mode!=='later'||h.id!==f.id))loss.push(h.id);
          if(h.t==='wiHold'&&h.by===u.id)hold=h;
        }
        const bound=ev.some(e=>e.t==='wiHold');
        if(bound&&mode==='retie'){f._wHoldT+=1;ev.push({t:'wiHold',id:f.id,by:foes[1].id,dur:3});}
        if(bound&&mode==='later'){f.buffs.atk={...f.buffs.atk};ev.push({t:'buff',id:f.id,s:'atk',p:f.buffs.atk.p});}
        if(bound&&mode==='mixed')ev.push({t:'atk',id:u.id},{t:'wiHold',id:foes[1].id,by:u.id,dur:1});
        v.handle(ev);v.skFrame(dt);
        if(j===1&&!off&&!a.cut&&!a.end)check((fork()===first)===calm,'준비와 동작 줄이기');
        if(!ev.length)continue;
        check(a.beats.filter(b=>b.hit).map(b=>b.hit).join()===hits.join(),'실제 명중');
        if(!a.first)check(!lock()&&!gear(),'묶기 전');
        if(a.cut)check(!fork()&&!v.scenes.length&&!v.ultDim&&!actor.cast&&!actor.skp,'집중 중단');
        if(bound){
          check(hold.id===f.id&&hold.dur===(big?2:1.6)*(mode==='boss'?.5:1),'한 명만 구속');
          check(a.weakened.join()===loss.join()&&foes.every(o=>!!wear(o)===loss.includes(o.id)),'실제 약화');
          check(!wear(u)&&a.pins.length===(mode==='retie'?0:1),'나중 구속');
          if(!off&&mode!=='retie'){
            const start=lock(),now=m.t,until=f._wHoldT;
            check(start&&!v.skfx.some(p=>p.k==='wi_bind'),'올가미 중복 없음');
            w.x+=1;check(lock()!==start,'구속 따라가기');w.x-=1;
            f.veil=true;check(!lock()&&!gear(),'은신');f.veil=false;
            m.t=until;check(!lock()&&!!gear()===(mode!=='later'),'발만 풀림');m.t=now;
            f._wHoldT+=1;check(!lock(),'다시 묶임');f._wHoldT=until;
          }
        }
        if(j===21&&a.cut&&hold)check(lock()&&gear(),'집중 중단 뒤 구속과 약화 유지');
        if(a.end&&mode==='basic'){
          const end=fork(),now=v.gclk;v.gclk+=.27;check(fork()&&fork()!==end,'마지막 방전');v.gclk=now;
          if(big){
            const p=v.scenes[0],tail=t=>paint(()=>p.motion(g,p,t,v)),fan=tail(.35);
            check(fan&&tail(.72)!==fan,'각성 불씨');v.lowFx=true;check(!tail(.35),'자동 절약');
            v.lite=v.skillPreview=true;check(tail(.35)===fan,'구경의 각성');v.lowFx=v.lite=v.skillPreview=false;
          }
        }
      }
      const cut=['cut','walk','late'].includes(mode);
      check(a.cut===cut&&!!a.end!==cut&&a.beats.length===(cut?mode==='cut'?0:big?7:4:beats),'실제 타수와 취소');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'여운 종료');
      if(mode==='shield')check(!hits.length&&hold&&wear(f),'피해만 막음');
      if(mode==='step')check(!wear(foes[4])&&loss.length===4,'범위 밖');
      if(wear(f)){
        const b=f.buffs.atk;
        check(b.p===Math.round((big?-35:-25)/(mode==='boss'?2:1))&&b.t===(big?12:10),'약화 세기와 시간');
        w.hit=w.lunge=null;w.t=1;
        if(mode==='step'){
          f.gauge=100;f.busy=0;check(m.step(f,(f.y-1)*m.w+f.x),'한 걸음');v.handle(m.drain());check(!w.t&&gear(),'이동 유지');
        }
        if(['basic','calm','lite'].includes(mode)){
          const idle=gear();w.t=.5;const left=gear(1),right=gear(2);w.t=1;
          f.gauge=100;f.busy=0;m.attack(f,u);v.handle(m.drain());check(w.lunge,'평타');w.lunge.t=.5;
          const attack=gear();w.lunge=null;m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());
          check(w.hit,'피격');w.hit.t=.5;
          check(new Set([idle,left,right,attack,gear()]).size===(calm?1:5),'걸음과 평타와 피격');
        }
        if(mode==='reset')v.skReset();
        else if(mode==='result')m.result='win';
        else if(mode==='gone')w.gone=true;
        else if(mode==='dead')f.dead=true;
        else if(mode==='replace')f.buffs.atk={...b};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let i=0;i<243;i++){m.tick(.05);m.drain();check(!!wear(f)===!!f.buffs.atk,'약화 만료 '+i);}
        }else delete f.buffs.atk;
        check(!gear(),'손목의 추 거두기');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='104,0,0,true','손끝과 발목과 손목, 양쪽 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'palpatine',[5,8,12,14,18,24,30,34],(m,labels)=>{
    if(m===12)L.assert(labels[0].includes('5명 공격 약화')&&!labels[1].includes('5명 공격 약화'),'기본 먼저');
    if(m===14)L.assert(labels.every(t=>t.includes('5명 공격 약화')),'각성까지');
    if(m===30)L.assert(labels[0].includes('9연타')&&labels[1].includes('18연타'),'끝 방전');
  });
};
