// 박힌 화살은 시전자와 따로 움직인다. 실제로 묶인 시간, 쌓인 피해, 해제 순간을 둘 다 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,X=D.skfx,save=D.G.save=D.newSave('한울','arc'),before=JSON.stringify(save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','lite','low','calm','shield','boss','cancel','lost','batch','off','dead','replace','reset','over','empty','up','veer'];
    let count=0;
    for(const big of [false,true])for(const enemy of [false,true])for(const mode of modes){
      const base=D.wiUlt('link',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,enemy,mode,msg].join(' '));};
      const scene=D.skillSample('arc',D.WI.link,key,true),m=scene.sim,u=m.byId[m.heroId],o=m.live('enemy')[0];
      if(enemy){
        m.units.forEach(z=>m.unplace(z));
        m.units.forEach(z=>{z.x=m.w-1-z.x;z.side=z.side==='ally'?'enemy':'ally';m.place(z);});
      }
      if(mode==='up')m.moveTo(o,u.x,1);
      if(mode==='shield')o.buffs.shd={p:1e6,t:10};
      if(mode==='boss')o.role='boss';
      if(!v.map)v.setScene(m,{rows:scene.rows,theme:'grass',seed:18,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));
      m.drain();v.skClock();check(scene.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.clockshaft,w=v.vu[o.id],bow=v.skfx.find(p=>p.k==='clockBow');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복원');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<px.length;i+=4)sum+=(px[i]+px[i+1]+px[i+3])*(i%2011);
        return sum;
      }
      const draw=p=>p?pixels(()=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)):0;
      const first=draw(bow);
      check(!!first===(mode!=='off')&&a.target===o.id&&a.big===big&&a.dur===(big?.42:.06)&&D.SKFX[base].motion,'활과 시간');
      u.veil=true;check(!draw(bow),'숨은 시전자');u.veil=false;
      o.veil=true;check(!draw(bow),'숨은 표적');o.veil=false;
      if(mode==='cancel')u.dead=true;
      if(mode==='lost')o.dead=true;
      let hits=0,holds=0;
      for(let i=0;i<15&&!a.cut&&!a.lock;i++){
        const dt=mode==='batch'?.85:.05;m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        hits+=ev.filter(e=>e.t==='hit'&&e.id===o.id&&e.by===u.id).length;
        holds+=ev.filter(e=>e.t==='wiHold'&&e.id===o.id&&e.by===u.id).length;
        v.handle(ev);v.skFrame(dt);
        if(a.end==null&&v.calmN)check(draw(bow)===first,'동작 줄이기');
        if(mode==='veer'&&a.fired&&!a.end){
          const aimed=draw(bow);w.y--;const shifted=draw(bow);
          check(shifted&&aimed!==shifted,'이동한 적을 조준');
          v.vu[u.id].x--;check(draw(bow)===shifted,'발사 위치');v.vu[u.id].x++;w.y++;
        }
      }
      check(a.cut===(mode==='cancel'||mode==='lost')&&!v.skSeq[c.qid],'종료');
      count++;
      if(a.cut){
        check(!a.lock&&!c.clockArt&&!draw(bow)&&!v.ultDim&&!v.scenes.length&&!v.vu[u.id].skp,'중단');
        continue;
      }
      const s=o._wSt,latch=c.clockArt,paint=()=>draw(latch);
      check(a.lock===s&&holds===1&&!!a.hit===!!hits&&a.until===o._wHoldT,'멈춤과 명중');
      check(Math.abs(a.span-(big?4:3)*(mode==='boss'?.5:1))<1e-6&&s.k===(big?.5:.3),'실제 시간');
      if(mode==='off'){check(!latch,'화면 밖');continue;}
      check(paint()&&!v.skfx.some(p=>p.k==='wi_bind'||p.k==='wi2_lock'),'시계 한 개');
      if(mode==='full'&&big){
        const p=v.scenes[0],end=t=>pixels(()=>p.motion(g,p,t,v));
        check(end(.3)&&end(.3)!==end(.7),'각성에서 걸쇠가 닫힌다');
        o.veil=true;check(!end(.41),'숨은 표적');o.veil=false;
      }
      const held=paint();u.veil=true;check(held===paint(),'주인이 떠나도 유지');u.veil=false;
      o.veil=true;check(!paint(),'숨은 적');o.veil=false;
      w.x--;check(held!==paint(),'밀린 적을 따라간다');w.x++;
      w.t=.5;const walk=paint();w.t=1;
      w.lunge={dx:1,dy:0,t:.5};const attack=paint();w.lunge=null;
      w.hit={dx:0,dy:1,k:4,t:.5};const hit=paint();w.hit=null;
      check(new Set([held,walk,attack,hit]).size===(v.calmN?1:4),'걸음과 공격, 피격');
      if(mode==='dead'){o.dead=true;check(!paint(),'죽음');continue;}
      if(mode==='replace'){o._wSt={...s};check(!paint(),'새로 묶기');continue;}
      if(mode==='reset'){v.skReset();check(!v.skfx.length&&!v.scenes.length,'새 전장');continue;}
      if(mode==='over'){m.result='win';check(!paint(),'전투 종료');continue;}
      const empty=mode==='empty';
      delete o.buffs.shd;
      if(!empty){
        const old=paint();m.hurt(o,40,u,{type:'phys'});
        check(s.acc>0&&old!==paint()&&m.drain().some(e=>e.t==='wiSt'),'쌓인 피해');
      }
      m.units.forEach(z=>z.busy=1e6);
      let release=0,burst=false;
      for(let i=0;i<105;i++){
        m.tick(.05);const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.05);
        const e=ev.find(e=>e.t==='wiStEnd'&&e.id===o.id);
        if(e){release++;check(e.v===Math.round(s.acc*(1+s.k)),'추가 피해');}
        if(o._wSt===s&&s.t-m.t<.1)check(paint(),'풀리기 전');
        if(!o._wSt&&m.t-s.t<.4&&paint())burst=true;
      }
      check(!o._wSt&&release===+!empty&&burst!==v.calmN&&!paint(),'해제와 여운');
      check(!v.skfx.some(p=>p.a===a)&&!v.skq.length&&!v.scenes.length&&c.sn<=c.B.shapes&&c.pn<=c.B.parts,'예산과 정리');
    }
    return [count,X.stat.err,X.stat.over,before===JSON.stringify(save)];
  });
  L.assert(report.join()==='72,0,0,true','시간 화살과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'link',[5,6,8,10,13,17,25,36,50]);
};
