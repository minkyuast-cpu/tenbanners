// 말이 닿은 자리와 창이 벤 자리는 다르다. 구출, 직선 돌파, 도중 이탈, 계승을 전투 사건과 맞춘다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'dalma'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set(),lands={},leaps={};
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('dalma',aw),key=inherit?D.ascUltSk(base):base;
      const rescue=!inherit&&mode!=='rush',s=D.skillSample('cav',D.WI.dalma,key,rescue);
      const sim=s.sim,hero=sim.byId[sim.heroId],foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>sim.unplace(u));
        sim.units.forEach(u=>{u.side=u.side==='ally'?'enemy':'ally';u.x=10-u.x;sim.place(u);});
        hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:-4};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!(enemy?sim.cast(hero,key,{x:hero.x-1,y:hero.y},true):s.cast()))throw Error('시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const track=v.skSeq[cast.qid].moon;
      function check(ok,why){if(!ok)bad.push([key,mode,enemy,why].join('/'));}
      let n=0,cut=false,count=0,hits=0,finish=false,guide=false;
      const path=[],curve=g.bezierCurveTo;
      // 기수의 몸통을 그린 좌표를 잰다. 달과 칼빛이 커져도 말의 이동 거리에는 들어가지 않는다.
      function horse(...args){
        const m=this.getTransform();path.push([m.e,m.f]);curve.apply(this,args);
      }
      function paint(f){D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);}
      const dt=mode==='rush'?.2:1/30;
      for(let i=0;i<Math.ceil(2.6/dt);i++){
        if(mode==='cancel'&&n===1&&!cut)hero.dead=true;
        if(mode==='leave'&&n===1&&foes[0].y===4)sim.moveTo(foes[0],foes[0].x,5);
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const batch=sim.drain();v.skClock();v.handle(batch);
        let changed=false;
        for(const e of batch){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;changed=true;count+=e.ids.length;
            const edge=v.skfx.find(f=>f.k==='moonEdge'&&f.a===track&&f.n===n);
            check(edge&&edge.hits.length===e.ids.length&&e.ids.every((id,j)=>{
              const w=v.vu[id],pt=edge.hits[j];return pt[0]===(w.x-track.x)*16&&pt[1]===(w.y-track.y)*16;
            }),'칼날 '+n);
            if(mode==='leave')check(e.ids.length===(n===1?3:2),'빠져나간 적');
            if(e.last)finish=true;
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)hits++;
        }
        check(track.n===n&&track.fin===finish&&track.cancel===cut,'박자 '+n);
        if(finish){
          const dx=(hero.x-track.x)*16;
          check(track.land[0]===dx&&track.land[1]===0,'착지');
          check(dx===(rescue?32:enemy?-96:96),'이동 '+dx);
          lands[rescue?'구출':enemy?'왼쪽':'오른쪽']=dx/16;
        }else check(!track.land,'끝나기 전 이동');
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track||f.k==='moonGuide')continue;
          if(f.k==='moonRider')g.bezierCurveTo=horse;
          paint(f);g.bezierCurveTo=curve;
        }
        if(cut||changed){
          const visible=g.getImageData(0,0,192,160).data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        }
        if(changed){
          const w=v.vu[hero.id],rider=v.skfx.find(f=>f.a===track&&f.k==='moonRider');
          function pose(){g.clearRect(0,0,192,160);paint(rider);return cv.toDataURL();}
          const original=pose(),old=w.hit;w.hit={t:.5};
          if(rider.t>0)check((pose()!==original)===!v.calmN,'피격 자세');
          w.hit=old;
          const result=sim.result;sim.result='win';g.clearRect(0,0,192,160);
          v.skfx.filter(f=>f.a===track).forEach(paint);
          check(!g.getImageData(0,0,192,160).data.some(a=>a!==0),'전투 종료');sim.result=result;
        }
        const fx=v.skfx.find(f=>f.k==='moonGuide'&&f.a===track);
        if(fx&&fx.t>.4&&fx.t<.8){
          g.clearRect(0,0,192,160);
          D.skfx.KINDS.moonGuide.draw(g,fx,fx.t/fx.dur,v.time,v,fx.x*16+8,fx.y*16+8);
          guide=g.getImageData(0,0,192,160).data.some(a=>a!==0);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        if(cut)check(!v.scenes.length&&!v.vu[hero.id].cast,'중단 뒤 끝동작');
        v.skFrame(dt);
      }
      if(v.calmN)check(!path.length,'정지한 달');
      if(mode==='full'||mode==='lite'){
        const span=i=>Math.round(Math.max(...path.map(p=>p[i]))-Math.min(...path.map(p=>p[i])));
        const dx=span(0),dy=span(1);
        if(!inherit)leaps[mode+(aw?'보름':'반달')]=[dx,dy];
        check(dx>=(inherit?80:42)&&dy>=(aw?16:9),'도약 '+[dx,dy]);
      }
      check(guide===(aw&&mode==='auto'),'자동 절약 등불');
      check(hits===count&&hits>0&&n===(cut?1:aw?5:2),'판정 '+[n,hits,count]);
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','rush','leave'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),lands,leaps,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===7&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 7개 박자');
  await p.evaluate(()=>{DS.skillPair('dalma');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [8,10,14,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('dalma'+i);
    if(i===21)L.assert(data.lines[0].includes('2타')&&data.lines[1].includes('5타'),'도감과 판정');
  }
};
