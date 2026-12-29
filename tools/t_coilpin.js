// 옐레나. 화면의 침마다 맞은 적과 깎인 게이지를 대조하고, 두 번째 침이 다른 적을 쫓아가는 경우도 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('한울','arc'),before=JSON.stringify(save);
    let runs=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','inherit','arena','batch','still','lite','low','off','cut','lost','block','empty','immune','boss',
      'resist','strong','later','move','veil','dead','caster','replace','clean','recast','expire','win','reset','chase'
    ]){
      const base=D.wiUlt('yelena',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('arc',D.WI.yelena,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'yelena',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6});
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
      if(mode==='chase')foe.hp=1;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      check(m.cast(u,key,foe,true),'시전');
      if(mode!=='batch')v.handle(m.drain());
      const hook=o=>M.worn(v,v.vu[o.id],'snare'),w=v.vu[foe.id];
      const hits=[],plan=big?[.193,.386]:[.07];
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
        c=v.skLast[u.id];a=c.pin;fx=v.skfx.filter(p=>p.a===a);
        check(c.id===base&&a.big===big&&D.SKFX[base].motion&&M.solo.yelena,'등록');
        check(D.WI_VFX.doom_yelena.cast===D.SKFX[base].cast&&X.KINDS[D.WI_DOOM_FX.kinds.yelena],'발사 장치');
        check(a.plan.join()===plan.join()&&fx.length===(mode==='off'?0:1),'타격 간격과 그림 수');
        check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'1.648,2.472':'3.2'),'피해 배율');
        return paint();
      }
      const start=mode==='batch'?0:open();
      if(mode!=='batch')check(!!start===(mode!=='off'),'첫 준비');
      if(mode==='move'){m.moveTo(foe,u.x,u.y+2);m.emit({t:'move',id:foe.id,x:foe.x,y:foe.y,dur:.22});}
      for(let i=1;i<=40;i++){
        if(i===1&&mode==='cut')u.dead=true;
        if(i===(big?5:1)&&mode==='lost')foes.forEach(o=>o.dead=true);
        const dt=i===1&&mode==='batch'?.44:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(mode==='later'&&ev.some(h=>h.t==='beat'&&h.last))ev.push({t:'status',s:'slow',id:foe.id});
        for(const e of ev){
          if(e.t==='beat'&&mode!=='batch')check(Math.abs(m.t-plan[e.i])<.05001,'박자 '+e.i);
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.push([e.id,e.v]);
          if(e.t==='gauge'&&e.by===u.id&&e.v<0)loss-=e.v;
          if(e.t==='blink'&&e.id===u.id)jump=[e.x,e.y];
        }
        v.handle(ev);v.skFrame(v.gdt);if(!c)open();
        if(!a.end)check(!foes.some(hook),'마지막 발 전에 둔화 없음');
        if(mode==='chase'&&big&&a.taps.length===1)check(a.target&&a.target!==foe.id&&paint(),'추격 조준');
        if(i===1&&start&&!a.cut)check((paint()===start)===v.calmN,'동작 줄이기');
        if(mode==='full'&&ev.some(e=>e.t==='beat'&&e.last)){
          check(paint(),'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          foe.veil=true;check(!paint(),'대상 은신');foe.veil=false;
          if(big){
            const p=v.scenes[0],landing=t=>pixels(()=>p.motion(g,p,t,v));
            check(landing(.23)&&landing(.23)!==landing(.7),'이동한 곳에서 전깃줄 거두기');
          }
        }
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'연출 회수');
      check(JSON.stringify(a.taps.filter(b=>b.hit).map(b=>[b.id,b.hit]))===JSON.stringify(hits),'도착한 침의 대상과 피해');
      if(mode==='cut'||mode==='lost'){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!foes.some(hook),'중단');
        check(hits.length===(big&&mode==='lost'?1:0),'첫 타 전후 중단');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===plan.length&&a.end.loss===loss,'마지막 침');
      check(!!a.jump===!!jump&&(!jump||a.jump.x===jump[0]*16+8&&a.jump.y===jump[1]*16+13),'이동한 위치');
      if(mode==='full')check(!!jump===big&&loss===(big?70:50)&&hits.length===plan.length,'게이지와 마지막 발');
      if(mode==='empty')check(!loss,'빈 게이지');
      if(mode==='block')check(!hits.length&&a.taps.every(b=>b.guard),'방패');
      if(mode==='chase'){
        check(!hook(foe)&&(!big||a.end.id!==foe.id&&hook(m.byId[a.end.id])),'쓰러진 적과 두 번째 적');continue;
      }
      if(['immune','strong','later'].includes(mode)){check(!hook(foe),'다른 상태');continue;}
      const r=hook(foe);
      check(r&&r.a===a&&r.full===foe.st.slow.t&&r.full===(big?10:8)*(['boss','resist'].includes(mode)?.5:1),'둔화 시간');
      const trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,87,71,'','',step,3));
      w.lunge=w.hit=w.cast=null;w.t=.5;foe.face=u.x<foe.x?-1:1;
      const idle=trace();check(idle,'발목의 침');
      if(['full','still','lite','low','inherit','arena'].includes(mode)){
        const frames=[idle,trace(1),trace(2)];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());check(w.lunge,'평타');w.lunge.t=.5;
        frames.push(trace());w.lunge=null;
        m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());w.hit.t=.3;frames.push(trace());w.hit=null;
        check(new Set(frames).size===(v.calmN?1:5),'걸음, 공격과 피격 '+frames.join());
      }
      if(mode==='veil'){foe.veil=true;check(!trace(),'숨기');foe.veil=false;check(trace()===idle,'다시 보임');}
      if(mode==='caster'){u.dead=true;check(trace()===idle,'시전 뒤에 남은 둔화');}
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
      check(!hook(foe)&&!trace(),'해제');
    }
    return [runs,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(report.join()==='112,0,0,true','쇠뇌와 전기 침의 추격, 게이지와 둔화 '+report);
  await require('./skill-replay')(page,shot,L,'yelena',[5,6,7,8,9,10,11,13,15,18],(mark,labels)=>{
    if(mark===18)L.assert(labels[0]==='1명 명중 · 1명 둔화'&&labels[1]==='2연타 · 1명 둔화','속공 한 번과 추격 두 번');
  });
};
