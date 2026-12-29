// 최대 체력이 실제로 오른 첫 박자만 관절을 남긴다. 적 회복, 재시전, 더 센 정비와 중단을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'schweitzer'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','calm','lite','auto','batch','cancel','max','repeat','strong','upgrade','dead','veil','gone','replace','reset','win'];
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const id=D.wiUlt('schweitzer',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,why)=>{if(!ok)throw Error([key,enemy,mode,why].join(' '));};
      const s=D.skillSample('mon',D.WI.schweitzer,key,true),m=s.sim,u=m.byId[m.heroId];
      if(enemy)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=-1;});
      const side=enemy?-1:1,power=big?10:6,team=m.live(u.side),ally=team[1],foe=m.units.find(o=>o.side!==u.side);
      u.face=side;foe.hp=Math.ceil(foe.mhp/3);ally.st.poison={p:1,t:5};
      const was=mode==='repeat'?power:mode==='strong'?12:mode==='upgrade'?6:0;
      if(mode==='max')team.forEach(o=>o.hp=o.mhp);
      if(was)ally._wMhp=was;
      const old=ally.mhp,up=power>was;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:39,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';
      v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain();v.handle(start);
      const c=v.skLast[u.id],a=c.linkage,q=c.qid,w=v.vu[ally.id];
      const wear=o=>M.worn(v,v.vu[o.id],'linkage');
      const steps=v.skfx.filter(o=>o.a===a);
      check(c.id===id&&a.s===side&&a.big===big&&steps.length===2&&D.SKFX[id].motion,'시전 준비');
      check(!a.end&&a.pulses.length===1&&a.pulses[0].at===v.gclk,'첫 회복');
      check(a.pulses[0].foe.includes(foe.id)&&!wear(foe)&&!foe._wMhp,'적 회복에는 관절 없음');
      check(a.pulses[0].clean.includes(ally.id)===big&&!!ally.st.poison!==big,'정화');
      check(a.pulses[0].heal.filter(id=>id===ally.id).length===1,'첫 회복 겹침');
      check(ally._wMhp===Math.max(power,was)&&up===(ally.mhp>old),'체력 증가');
      check(!!wear(ally)===up&&a.party.includes(ally.id)===up&&a.party.length===team.length-Number(!up),'새로 정비한 아군');
      check(start.some(e=>e.id===ally.id&&e.t==='heal'&&e.wMhp===power)===up,'최대 체력 사건');
      const paint=fn=>{
        g.clearRect(0,0,176,144);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const d=g.getImageData(0,0,176,144).data;
        let sum=0;for(let i=3;i<d.length;i+=4)sum+=d[i]*(i%1709+1);
        return sum;
      };
      const arm=()=>paint(()=>D.skfx.KINDS.repairArm.draw(g,steps[0],0,v.time,v));
      const gear=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'mon_6',pose,step,3));
      const first=arm();check(first,'조립 시작');
      u.veil=true;check(!arm(),'숨은 시전자');u.veil=false;
      const dt=mode==='batch'?1.7:.05;
      for(let i=1;i<=65;i++){
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t=i*dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);
        if(i===2&&mode!=='batch')check((first===arm())===v.calmN,'동작 줄이기');
        if(a.cut)check(!arm()&&!a.end&&!v.ultDim&&!v.scenes.length&&!wear(u)&&wear(ally),'시전자가 쓰러진 뒤');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.pulses.at(-1)&&a.end.at===v.gclk&&arm(),'마지막 박자');
          if(big&&mode==='full'){
            const p=v.scenes[0],t=p.t;
            const final=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,1);p.t=t;});
            const mid=final(.58);check(mid&&mid!==final(.29),'나사 나누기');
            ally.veil=true;check(mid!==final(.58),'숨은 아군 제외');ally.veil=false;
            u.veil=true;check(!final(.29),'숨은 시전자 제외');u.veil=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&a.pulses.length===(a.cut?1:big?3:2),'두 번 또는 세 번 회복');
      if(mode==='full'){
        const times=big?[0,.645,1.29]:[0,.5];
        check(a.pulses.every((p,i)=>p.at>=times[i]-.001&&p.at<times[i]+.051),'회복 시각');
      }
      check(!v.skSeq[q]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'장면 마침');
      if(up){
        check(wear(ally)&&gear(),'장면 뒤 관절 유지');
        if(['full','inherit','calm','lite','auto'].includes(mode)){
          ally.face=foe.x<ally.x?-1:1;
          const idle=gear(),left=gear('',1),right=gear('',2);
          ally.busy=0;ally.gauge=100;m.attack(ally,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const push=gear('atk');w.lunge=null;
          foe.busy=0;foe.gauge=100;m.attack(foe,ally);v.handle(m.drain());
          check(w.hit,'피격');w.hit.t=.5;const lock=gear('hit');w.hit=null;
          check(new Set([idle,left,right,push,lock]).size===(v.calmN?1:5),'서기와 걸음, 공격과 피격');
        }
        if(mode==='dead')ally.dead=true;
        else if(mode==='veil')ally.veil=true;
        else if(mode==='gone')w.gone=true;
        else if(mode==='replace')ally._wMhp=12;
        else if(mode==='reset')v.skReset();
        else if(mode==='win')m.result='win';
        else delete ally._wMhp;
        check(!gear(),'관절 해제');
        if(mode==='veil'){ally.veil=false;check(gear(),'다시 나타나기');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='68,0,true','기계 팔다리 정비와 재시전, 계승과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'schweitzer',[7,11,17,22,28]);
};
