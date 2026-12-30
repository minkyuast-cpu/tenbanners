// 첫 튕김과 두 번째 튕김에서 실제로 맞은 적, 깎인 게이지, 남은 표식을 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),views=[new D.View(cv),new D.View(cv)];
    const save=D.G.save=D.newSave('한울','sha'),before=JSON.stringify(save);
    const modes=['full','inherit','arena','live','calm','low','lite','auto','preview','off','early','late','batch',
      'move','leave','empty','zero','half','shield','boss','resist','strong','immune','omit','clean','same',
      'swap','reapply','veil','dead','owner','win','reset','expire'];
    if(['wi_guest_tanosu','tanosu_hand','tanosu_ring','tanosu_ash'].some(k=>X.KINDS[k]))throw Error('옛 그림');
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('tanosu',big),inherit=mode==='inherit'||mode==='live',key=inherit?D.ascUltSk(id):id;
      const duel=mode==='arena'||mode==='live',v=views[+duel],plan=big?[.505,1.01]:[.44];
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      let m,u,foes,rows;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'tanosu',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:71,hall:true,hpk:6,live:inherit});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];rows=D.ARENA.map;
        m.moveTo(u,side<0?7:5,4);m.moveTo(foes[0],6,4);
      }else{
        const sample=D.skillSample('sha',D.WI.tanosu,key,true);
        m=sample.sim;u=m.byId[m.heroId];foes=m.live('enemy');rows=sample.rows;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const f=foes[0];
      for(const o of foes){
        o.gauge=mode==='zero'?0:mode==='half'?19:100;o.hp=o.mhp=100000;
        if(mode==='strong')o.st.mark={t:14,p:35,by:'strong'};
        if(mode==='shield')o.buffs.shd={t:9,p:100000,mx:100000};
        if(mode==='boss')o.role='boss';
        if(mode==='immune')o.fx={immune:{mark:true}};
        if(mode==='resist')o.fx={stRes:.25};
      }
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      v.W=cv.width=224;v.H=cv.height=166;v.k=v.spd=1;v.cam={x:0,y:0};v.sfx=()=>{};v.onScreen=()=>mode!=='off';
      v.skillPreview=mode==='preview';v.liveDuel=mode==='live';v.calmN=mode==='calm';
      v.lowFx=mode==='low'||mode==='auto'||v.skillPreview;v.lite=mode==='lite'||mode==='auto'||v.skillPreview;
      v.fxK=mode==='lite'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.face=side;u.busy=0;u.gauge=u.uc=100;u.mmp=u.mp=999;u.cd={};
      if(inherit)u.skills=[key];
      check(m.cast(u,key,null,!inherit),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a),w=v.vu[f.id],origin=a.y;
      const mark=o=>M.worn(v,v.vu[o.id],'seam'),gear=()=>M.worn(v,c.v);
      check(c.id===id&&a===c.snapscale&&a.big===big&&D.SKFX[id].motion&&M.solo.tanosu,'등록');
      check(a.times.join()===plan.join()&&c.S.tempo.count===plan.length,'시간과 타수');
      check(c.S.eff.map(o=>o.m||o.v||o.p).join()===(big?'1.154,1.732,-55,20':'2,-40'),'효과');
      check(fx.length===(mode==='off'?0:2),'그림 수');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const data=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<data.length;i+=4)sum+=data[i]*(i%1597+1);
        return sum;
      }
      const paint=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const start=paint(),hits=[],loss=[];
      check(!!start===(mode!=='off'),'첫 장면');
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i<4?i+1:8,1));
      const cut=mode==='early'||mode==='late';
      for(let j=1;j<=62;j++){
        if(j===1&&mode==='early'||j===(big?14:6)&&mode==='late')u.dead=true;
        if(j===(big?14:6)&&mode==='move')m.moveTo(u,u.x,1);
        if(j===(big?14:6)&&mode==='leave')m.moveTo(f,1,1);
        const dt=j===1&&mode==='batch'?1.2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of ev){
          if(e.qid===c.qid&&e.t==='beat'){
            check(m.t>=plan[hits.length]-.001&&m.t<plan[hits.length]+dt+.001,'실제 박자');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss.push([e.id,-e.v]);
        }
        if(ev.some(e=>e.last)&&big){
          if(mode==='clean')for(const o of foes){delete o.st.mark;ev.push({t:'cleanse',id:o.id});}
          if(mode==='same')for(const o of foes)ev.push({t:'status',id:o.id,s:'mark'});
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end||!big)check(!foes.some(mark)&&!gear(),'표식 없는 동안 장식 없음');
        if(j===2&&start&&!a.cut&&mode!=='batch')check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat')){
          check(paint()&&paint()!==start&&a.taps.length===hits.length,'보석');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          if(a.end&&big){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.66),'저울 눈금이 떨어짐');
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'그림 회수');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'실제 명중');
      check(loss.join()===a.loss.map(h=>[h.id,h.n]).join(),'기운 감소');
      if(cut){
        u.dead=false;
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!paint(),'중단');
        check(hits.length===(mode==='late'&&big?1:0),'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length,'마지막 박자');
      if(mode==='full')check(hits.every(h=>h.length===5)&&a.loss.length===5,'다섯 명');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length),'막힌 타격');
      if(mode==='zero'||mode==='empty')check(!a.loss.length,'빈 게이지');
      if(mode==='half')check(a.loss.length===5&&a.loss.every(h=>h.n===19),'남은 만큼');
      if(mode==='move')check(a.y===(big?origin:22)&&!!mark(f)===big,'이동과 여진');
      if(mode==='leave')check(!mark(f)&&hits.flat().filter(id=>id===f.id).length===+big,'벗어난 표적');
      const active=big&&!['empty','strong','immune','clean','omit','same'].includes(mode);
      check(!!gear()===active&&foes.some(mark)===active,'실제로 남은 표식과 손목');
      if(!active)continue;
      for(const o of foes){
        const r=mark(o);
        if(mode==='leave'&&o===f)continue;
        check(r&&r.a===a&&r.full===o.st.mark.t&&o.st.mark.p===20,'지속 시간');
        if(!duel)check(r.full===(mode==='boss'?4:mode==='resist'?6:8),'저항과 절반');
      }
      if(['full','inherit','arena','live','lite','low','auto','preview','calm'].includes(mode)){
        w.lunge=w.hit=c.v.lunge=null;
        const foot=(step=0)=>pixels(()=>M.drawTraces(g,w,v,97,88,'','',step,3));
        const hand=pose=>pixels(()=>M.dress(g,gear(),c.v,v,93,74,true,'',pose,0,3));
        const rest=hand(''),frames=[foot(),foot(1),foot(2)];
        u.busy=0;u.gauge=100;m.attack(u,f);v.handle(m.drain());check(c.v.lunge,'후속 평타');c.v.lunge.t=.5;
        check(rest&&hand('atk')&&(rest===hand('atk'))===v.calmN,'손목과 궤적');
        m.hurt(f,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;frames.push(foot());
        w.hit=null;f.busy=0;f.gauge=100;m.attack(f,u);v.handle(m.drain());check(w.lunge,'표적 공격');w.lunge.t=.5;frames.push(foot());
        check(frames.every(Boolean)&&new Set(frames).size===(v.calmN?1:5),'발걸음과 공격');
      }
      if(mode==='veil'){f.veil=true;check(!mark(f),'은신');f.veil=false;check(mark(f),'다시 등장');}
      if(mode==='owner'){u.dead=true;check(!gear()&&mark(f),'남아 있는 표식');}
      if(mode==='reset')v.skReset();
      else if(mode==='win')m.result='win';
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=0;j<170;j++){
          m.tick(.05);m.drain();
          check(!!gear()===!!f.st.mark&&!!mark(f)===!!f.st.mark,'실제 만료 시점 '+j);
        }
      }else for(const o of foes){
        if(mode==='swap')o.st.mark={...o.st.mark};
        else if(mode==='reapply')m.addStatus(o,'mark',12,50,'other');
        else if(mode==='dead')o.dead=true;
        else delete o.st.mark;
        check(!mark(o)&&!!gear()===(!u.dead&&foes.some(mark)),'하나씩 해제');
      }
      check(!foes.some(mark)&&!gear(),'모두 해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result[0]===result[1]&&result.slice(2).join()==='0,0,true','한 번과 두 번, 기운과 표식 '+result);
  await require('./skill-replay')(page,shot,L,'tanosu',[5,7,9,10,13,15,18,23,29],(step,labels)=>{
    if(step===29)L.assert(labels.join()==='5명 명중,5명 · 2타씩 · 5명 표식','두 기술의 판정 '+labels);
  });
};
