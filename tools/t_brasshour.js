// 여우를 부르는 손과 눈, 물리는 순간의 게이지 감소와 실제로 느려진 동안에만 도는 바늘.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('한울','arc'),before=JSON.stringify(save);
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','arena','batch','still','lite','low','off','cut','lost','block','empty','immune','boss',
      'resist','strong','later','move','veil','dead','caster','replace','clean','recast','expire','win','reset','kill','live','partial','sealed'
    ]){
      const base=D.wiUlt('aki',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('arc',D.WI.aki,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'aki',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side>0?d.A:d.B;foes=[side>0?d.B:d.A];
        m.moveTo(u,side>0?4:8,4);m.moveTo(foes[0],6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foe=foes[0];
      foe.gauge=mode==='empty'?0:100;foe.mhp=foe.hp=1e5;
      if(mode==='block')foe.buffs.shd={p:1e6,t:5};
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='boss')foe.role='boss';
      if(mode==='resist')foe.fx={stRes:.5};
      if(mode==='strong')foe.st.slow={p:1,t:13,acc:0,by:'prior'};
      if(mode==='kill')foe.hp=1;
      if(mode==='partial')foe.gauge=14;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live')u.skills=[key];
      check(m.cast(u,key,foe,mode!=='live'),'시전');
      if(mode==='sealed')m.pass=()=>false;
      if(mode!=='batch')v.handle(m.drain());
      const hook=o=>M.worn(v,v.vu[o.id],'snare'),w=v.vu[foe.id];
      const hits=[],plan=big?[.31,.62,.667,.713,.76,.83,.9,1.44]:[.43];
      let c,a,fx,loss=0,jump;
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      function open(){
        c=v.skLast[u.id];a=c.brass;fx=v.skfx.filter(p=>p.a===a);
        check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo.aki,'등록');
        check(a.plan.length===plan.length&&plan.every((h,i)=>Math.abs(h-a.plan[i])<.001)&&fx.length===(mode==='off'?0:2),'타격 간격과 그림 수 '+a.plan);
        return paint();
      }
      const start=mode==='batch'?0:open();
      if(mode!=='batch')check(!!start===(mode!=='off'),'첫 준비');
      if(mode==='move'){m.moveTo(foe,u.x,u.y+2);m.emit({t:'move',id:foe.id,x:foe.x,y:foe.y,dur:.22});}
      for(let i=1;i<=58;i++){
        if(i===1&&mode==='cut')u.dead=true;
        if(i===(big?10:1)&&mode==='lost')foes.forEach(o=>o.dead=true);
        const dt=i===1&&mode==='batch'?1.52:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))ev.push({t:'status',s:'slow',id:foe.id});
        for(const e of ev){
          if((e.t==='beat'||e.t==='ultPulse')&&mode!=='batch'&&mode!=='kill')check(Math.abs(m.t-plan[hits.length])<.0501||mode==='block','박자 '+e.i);
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push([e.id,e.v]);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='blink'&&e.id===u.id)jump=[e.x,e.y];
        }
        v.handle(ev);v.skFrame(v.gdt);if(!c)open();
        if(!a.end)check(!foes.some(hook)&&!M.worn(v,c.v),'물기 전에는 둔화 없음');
        if(i===1&&start&&!a.cut&&!foe.dead)check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat'&&e.last)){
          check(paint()&&paint()!==start,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          foe.veil=true;check(!paint(),'대상 은신');foe.veil=false;
          if(big){
            const p=v.scenes[0],landing=t=>pixels(()=>p.motion(g,p,t,v));
            check(landing(.23)&&landing(.23)!==landing(.7),'이동한 곳에서 바늘과 모래시계를 거두기');
            for(const k of ['calmN','lite','lowFx']){
              v[k]=true;
              check(!pixels(()=>{p.t=p.before+.23*p.span;M.draw(v,g,1);}),k+' 끝동작 생략');
              v[k]=false;
            }
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'연출 회수');
      check(JSON.stringify(a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit]))===JSON.stringify(hits),'일곱 칼과 마지막 물기의 대상과 피해');
      if(mode==='kill'){
        check(hits.length===1&&!hook(foe)&&!M.worn(v,c.v)&&(!big||a.cut),'쓰러진 적');continue;
      }
      if(mode==='cut'||mode==='lost'){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(hook),'중단');
        check(hits.length===(big&&mode==='lost'?1:0),'첫 타 전후 중단');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length&&a.end.loss===loss,'마지막 물기');
      check(!!a.jump===!!jump&&(!jump||a.jump.x===jump[0]*16+8&&a.jump.y===jump[1]*16+6),'이동한 위치');
      if(mode==='full')check(!!jump===big&&loss===(big?70:50)&&hits.length===plan.length,'게이지와 마지막 발');
      if(mode==='empty')check(!loss,'빈 게이지');
      if(mode==='block')check(!hits.length&&a.taps.every(b=>b.guard),'방패');
      if(mode==='sealed')check(!a.jump,'이동할 칸 없음');
      if(mode==='partial')check(loss===14,'일부 게이지');
      if(mode==='boss')check(loss===(big?35:25),'우두머리 게이지');
      if(['immune','strong','later'].includes(mode)){check(!hook(foe)&&!M.worn(v,c.v),'다른 상태');continue;}
      const r=hook(foe);
      check(r&&r.a===a&&r.full===foe.st.slow.t&&r.full===(big?10:8)*(['boss','resist'].includes(mode)?.5:1),'둔화 시간');
      const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,87,71,'','',step,3));
      w.lunge=w.hit=w.cast=null;w.t=.5;foe.face=u.x<foe.x?-1:1;
      const idle=trace();check(idle,'발목의 추');
      const dress=(step=0,pose='')=>pixels(()=>{
        const h=M.worn(v,c.v);
        if(h)for(const front of [false,true])M.dress(g,h,c.v,v,87,71,front,'',pose,step,3);
      });
      check(dress(),'손의 시곗바늘');
      if(['full','still','lite','low','inherit','arena'].includes(mode)){
        const frames=[idle,trace(1),trace(2)];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());check(w.lunge,'평타');w.lunge.t=.5;
        frames.push(trace());w.lunge=null;
        m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.3;frames.push(trace());w.hit=null;
        check(new Set(frames).size===(v.calmN?1:5),'걸음, 공격과 피격 '+frames.join());
        const h=c.v;h.lunge=h.hit=null;
        const arm=[dress(),dress(1),dress(2)];
        u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());check(h.lunge,'평타');h.lunge.t=.5;
        arm.push(dress(0,'atk'));h.lunge=null;
        m.hurt(u,3,foe,{type:'phys'});v.handle(m.drain());h.hit.t=.3;arm.push(dress(0,'hit'));h.hit=null;
        check(new Set(arm).size===(v.calmN?1:5),'손목의 바늘');
      }
      if(mode==='veil'){foe.veil=true;check(!trace(),'숨기');foe.veil=false;check(trace()===idle,'다시 보임');}
      if(mode==='caster'){u.dead=true;check(!dress()&&trace()===idle,'시전 뒤에 남은 둔화');}
      if(mode==='replace')foe.st.slow={...foe.st.slow};
      else if(mode==='recast')m.addStatus(foe,'slow',15,0,'other');
      else if(mode==='clean')foe.st={};
      else if(mode==='dead')foe.dead=true;
      else if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=225;j++){
          m.tick(.05);m.drain();
          check(!!hook(foe)===!!foe.st.slow,'실제 만료 시점 '+j);
        }
      }else delete foe.st.slow;
      check(!hook(foe)&&!trace()&&!dress(),'해제');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='124,0,0,true','여우와 시곗바늘, 게이지와 둔화 '+report);
  await require('./skill-replay')(page,shot,L,'aki',[5,7,9,11,13,15,18,20,22,24,28],(mark,labels)=>{
    if(mark===28)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1]==='8연타 · 1명 둔화','한 번에 물기와 여덟 번 베어 물기 '+labels);
  });
};
