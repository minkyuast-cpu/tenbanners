// 유리 잎은 첫 박자에 이미 회피를 받은 손목에만 붙고, 각자 피한 횟수만큼 떨어진다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'galadriel'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    const modes=['full','inherit','calm','lite','auto','batch','cancel','max','expire','dead','veil','gone','replace','reset','win','pair','again'];
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const id=D.wiUlt('galadriel',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,why)=>{if(!ok)throw Error([key,enemy,mode,why].join(' '));};
      const s=D.skillSample('mon',D.WI.galadriel,key,true),m=s.sim,u=m.byId[m.heroId];
      if(enemy)m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.face=-1;});
      const team=m.live(u.side),ally=team[1],foe=m.units.find(o=>o.side!==u.side),uses=big?2:1;
      u.face=enemy?-1:1;ally.st.poison={p:1,t:5};
      if(mode==='max')team.forEach(o=>o.hp=o.mhp);
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:39,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>true;v.sfx=()=>{};v.lite=['auto','lite'].includes(mode);v.lowFx=mode==='auto';
      v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),w=v.vu[ally.id];
      if(mode==='again')start.push({t:'wiMark',id:ally.id,k:'dodge',ids:[ally.id]});
      v.handle(start);
      const c=v.skLast[u.id],a=c.dew,q=c.qid,wear=o=>M.worn(v,v.vu[o.id],'prism');
      const steps=v.skfx.filter(o=>o.a===a);
      check(c.id===id&&a.s===u.face&&a.big===big&&steps.length===uses&&D.SKFX[id].motion,'시전 준비');
      check(!a.end&&a.beats.length===1&&a.beats[0].at===v.gclk,'첫 회복');
      check(!wear(foe)&&!foe._wDg,'적 제외');
      check(a.beats[0].clean.includes(ally.id)===big&&!!ally.st.poison!==big,'정화');
      check(a.party.length===team.length-Number(mode==='again')&&!!wear(ally)===(mode!=='again'),'회피를 받은 아군');
      check(ally._wDg.n===uses&&ally._wDg.t===(big?18:15),'회피 횟수와 시간');
      const paint=fn=>{
        g.clearRect(0,0,176,144);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const d=g.getImageData(0,0,176,144).data;
        let sum=0;for(let i=3;i<d.length;i+=4)sum+=d[i]*(i%1709+1);
        return sum;
      };
      const flask=()=>paint(()=>D.skfx.KINDS.dewPhial.draw(g,steps[0],0,v.time,v));
      const gear=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'mon_6',pose,step,3));
      const first=flask();check(first,'병 들어 올리기');
      u.veil=true;check(!flask(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=65;i++){
        const dt=mode==='batch'&&i===1?1.7:.05;
        if(mode==='cancel'&&i===4)u.dead=true;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const events=m.drain();v.handle(events);v.skFrame(dt);
        if(i===2&&mode!=='batch')check((first===flask())===v.calmN,'동작 줄이기');
        if(a.cut)check(!flask()&&!a.end&&!v.ultDim&&!v.scenes.length&&!wear(u)&&wear(ally),'시전자가 쓰러진 뒤');
        if(events.some(e=>e.qid===q&&e.last)){
          check(a.end===a.beats.at(-1)&&a.end.at===v.gclk&&flask(),'마지막 박자');
          if(big&&mode==='full'){
            const p=v.scenes[0],t=p.t;
            const final=f=>paint(()=>{p.t=p.before+p.span*f;M.draw(v,g,1);p.t=t;});
            const mid=final(.58);check(mid&&mid!==final(.29),'물거울 접기');
            ally.veil=true;check(mid!==final(.58),'숨은 아군 제외');ally.veil=false;
            u.veil=true;check(!final(.29),'숨은 시전자 제외');u.veil=false;
          }
        }
      }
      check(a.cut===(mode==='cancel')&&a.beats.length===(a.cut?1:big?4:2),'두 번 또는 네 번 회복');
      if(mode==='full'){
        const times=M.beatTimes(c.S);
        check(a.beats.every((p,i)=>p.at>=times[i]-.001&&p.at<times[i]+.051),'회복 시각');
      }
      check(!v.skSeq[q]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'장면 마침');
      if(mode!=='again'){
        check(wear(ally),'가호 유지 시간');const r=wear(ally).a;
        check(r.guard===ally._wDg&&r.left===uses&&gear(),'장면 뒤 유리 잎 유지');
        if(['full','inherit','calm','lite','auto','pair'].includes(mode)){
          ally.face=foe.x<ally.x?-1:1;
          const idle=gear(),left=gear('',1),right=gear('',2);
          ally.busy=0;ally.gauge=100;m.attack(ally,foe);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;const push=gear('atk');w.lunge=null;
          check(new Set([idle,left,right,push]).size===(v.calmN?1:4),'서기와 걸음, 평타');
          v.handle([{t:'miss',id:ally.id,by:foe.id}]);
          check(!r.turn&&gear()===idle,'장비 회피 미소모');
          for(let j=0;j<uses;j++){
            m.hurt(ally,12,foe,{type:'phys'});
            if(mode==='pair'&&j<uses-1)continue;
            v.handle(m.drain());
            check(r.left===uses-j-1&&r.left===ally._wDg.n&&r.turn.id===foe.id,'잎 소모');
            check(!r.turn.back&&u._wDg.n===uses&&gear()!==idle,'반격 없음과 동료별 횟수');
          }
          m.t+=.32;v.time=m.t;v.skClock();check(!gear(),'마지막 회피 뒤');
        }
        if(mode==='dead')ally.dead=true;
        else if(mode==='veil')ally.veil=true;
        else if(mode==='gone')w.gone=true;
        else if(mode==='replace')ally._wDg={...ally._wDg};
        else if(mode==='expire')m.t=ally._wDg.t;
        else if(mode==='reset')v.skReset();
        else if(mode==='win')m.result='win';
        else delete ally._wDg;
        check(!gear(),'잎 해제');
        if(mode==='veil'){ally.veil=false;check(gear(),'다시 나타나기');}
      }
      count++;
    }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='68,0,true','별빛 병과 물거울, 한 겹과 두 겹, 계승과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'galadriel',[5,10,14,20,24]);
};
