// 비늘칼과 각성 장비, 끊어진 물길에 남는 젖음, 실제 타격과 기력 감소를 본다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mar',hero:'kisame'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true});
    const v=new D.View(cv);let count=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','early','late','batch','strong','shield','boss','reset','dead','end','empty','same','replace','move','recast','mirror','zero','immune','dodge','left','up']){
        const id=D.wiUlt('kisame',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
        const s=D.skillSample('mar',D.WI.kisame,key,true),m=s.sim,u=m.byId[m.heroId];
        const foes=m.live('enemy'),ally=m.live('ally'),friend=ally.find(o=>o!==u);
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        u.face=enemy?-1:1;
        if(mode==='mirror'){m.vs=true;u.face*=-1;}
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong')friend.buffs.atk={p:97,t:42};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:5});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='zero')foes.forEach(o=>o.gauge=0);
        if(mode==='immune')foes.forEach(o=>o.fx={immune:{wet:1}});
        if(mode==='left')foes.forEach((o,i)=>m.moveTo(o,i<2?2-i:8,i<2?4:i));
        if(mode==='up')foes.forEach((o,i)=>m.moveTo(o,i<3?3:8,i<3?3-i:i));
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        const target=mode==='left'?{x:u.x-1,y:u.y}:mode==='up'?{x:u.x,y:u.y-1}:null;
        check(target?m.cast(u,key,target,true):s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],q=c.qid,a=c.fin,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        check(a.big===big&&a.times.length===(big?8:4)&&!w.attire&&fx.length===2&&D.SKFX[id].motion,'시전 직후');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render();check(first,'시전 그림');
        u.veil=true;check(!render(),'은신 중인 시전자');u.veil=false;
        const gift=o=>M.worn(v,v.vu[o.id],'rally'),wet=o=>M.worn(v,v.vu[o.id],'spray');
        let taps=0;
        for(let i=1;i<=80;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===21)u.dead=true;
          if(mode==='move'&&i===21)m.moveTo(u,3,2);
          if(mode==='dodge'&&i===21)m.moveTo(foes[0],4,2);
          const dt=i===1&&mode==='batch'?2.2:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain(),beats=ev.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          if(mode==='same'&&big&&beats.some(h=>h.last))ev.push({...ev.find(h=>h.t==='buff'&&h.id===u.id&&h.s==='atk')});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&v.calmN)check(render()===first,'움직임 줄이기');
          if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!gift(u)&&!render(),'중단');
          if(!beats.length)continue;
          const actual=a.beats.slice(taps);taps+=beats.length;
          check(taps===a.beats.length&&actual.every(b=>b.at===v.gclk),'박자 수와 시각');
          const hits=ev.filter(h=>h.t==='hit'&&h.type==='magic'&&h.by===u.id&&h.v>0).map(h=>h.id);
          check(actual.flatMap(b=>b.hits.map(z=>z.id)).join()===hits.join(),'실제 명중');
          check(render(),'타격 그림');
          for(const o of foes){
            check(!!wet(o)===!!o.st.wet,'맞은 쪽의 젖음 '+o.id);
            if(o.st.wet)check(o.st.wet.t===(big?14:12)*(mode==='boss'?.5:1),'젖은 시간');
          }
          if(!beats.some(h=>h.last)){check(!a.end&&!ally.some(gift),'강화 전');continue;}
          const drain=ev.filter(h=>h.t==='gauge'&&h.by===u.id&&h.v<0);
          check(a.end===actual.at(-1)&&a.end.drain.length===drain.length&&drain.every((h,j)=>{
            const b=a.end.drain[j];return b.id===h.id&&b.lost===-h.v;
          }),'기력 감소');
          if(mode==='empty'||mode==='shield')check(!hits.length,'빈 자리와 방패');
          if(mode==='zero')check(!drain.length,'빈 기력');
          if(mode==='immune')check(!foes.some(wet),'젖음 면역');
          if(mode==='dodge')check(wet(foes[0])&&!hits.includes(foes[0].id),'물길을 벗어난 적');
          if(mode==='left')check(a.s===-1&&hits.length,'왼쪽');
          if(mode==='up')check(a.dy<0&&hits.length,'위쪽');
          if(mode==='full'){
            check(hits.length===5&&drain.length===5&&drain.every(e=>e.v===(big?-50:-40)),'다섯 명 기력 감소');
            if(big){
              const p=v.scenes[0];check(pixels(()=>p.motion(g,p,.42,v)),'금빛 비늘');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.42,v)),'숨었을 때');u.veil=false;
            }
          }
          for(const o of ally){
            const r=gift(o),got=ev.filter(h=>h.t==='buff'&&h.s==='atk'&&h.id===o.id).length===1;
            check(!!r===got&&a.allies.includes(o.id)===got,'장비 주인 '+o.id);
            if(r)check(r.buff===o.buffs.atk&&r.buff.p===20&&r.buff.t===12,'공격 강화');
          }
        }
        const stop=['early','late','move'].includes(mode);
        check(a.cut===stop&&(stop?taps<a.times.length:taps===a.times.length&&a.waves.length===2),'중단과 타수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        const o=foes[0],z=v.vu[o.id];
        if(mode==='late'||mode==='move')check(wet(o)&&!gift(u)&&a.waves.length===1,'중단 뒤 젖음만 남음');
        if(wet(o)){
          const paint=step=>pixels(()=>M.drawTraces(g,z,v,88,72,'mar_6','',step,1));
          check(paint(1)&&(paint(1)===paint(2))===v.calmN,'떨어지는 물방울');
          o.veil=true;check(!wet(o),'물방울 숨기');o.veil=false;check(wet(o),'다시 나타남');
          if(mode==='replace')o.st.wet={...o.st.wet};
          else if(mode==='full')o.st.wet.t=0;
          else delete o.st.wet;
          check(!wet(o),'젖음 해제');
        }
        if(gift(u)){
          const paint=(step=0,pose='')=>pixels(()=>M.drawTraces(g,w,v,88,72,'mar_6',pose,step,1));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'비늘칼');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'걸음');w.t=1;
          const face=u.face;u.face*=-1;check(paint()!==idle,'좌우 뒤집기');u.face=face;
          u.gauge=100;u.busy=0;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const attack=paint(0,'atk');w.lunge=null;
          check((attack===paint(0,'atk'))===v.calmN,'내지르기');
          m.hurt(u,10,foes[0],{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
          w.hit.t=.5;const hit=paint(0,'hit');w.hit=null;
          check((hit===paint(0,'hit'))===v.calmN,'움츠리기');
          u.veil=true;check(!gift(u),'숨기');u.veil=false;check(gift(u),'다시 보이기');
          if(mode==='dead')u.dead=true;
          else if(mode==='reset')v.skReset();
          else if(mode==='end')m.result='win';
          else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
          else if(mode==='full')u.buffs.atk.t=0;
          else if(mode==='recast'){
            u.gauge=u.uc=100;u.cd={};u.busy=0;check(s.cast(),'다시 시전');v.handle(m.drain());
            check(gift(u).a===a,'새 강화 전');
            m.t+=2;m.seqTick(2);v.skClock();v.handle(m.drain());
            check(gift(u).a!==a,'새 강화');count++;continue;
          }else delete u.buffs.atk;
          check(!gift(u)&&!w.rally,'해제');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='100,0,true','비늘칼과 젖음, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kisame',[6,9,12,14,16,18,20,22,24,26,28,31,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('4타씩 · 5명 젖음')&&labels[1].includes('8타씩 · 3명 공격 강화'),'젖음과 강화');
  });
};
