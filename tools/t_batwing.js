// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'sha',hero:'dracula'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.mhp=200000;hero.hp=100;
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.flock;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,heals=0,expected=0,drawn=0,finish=false;
      const drawnFx=new Set();
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            check(Array.isArray(e.ids)&&e.ids.length>0,'타격 대상 '+n);
            expected+=e.ids.length;
            const wave=track.waves[n-1];
            check(wave&&wave.hits.map(h=>h.tid).join()===e.ids.join(),'박쥐 대상 '+n);
            if(e.last){
              finish=true;
              check(track.waves.length===(aw?9:6),'마지막 흡수');
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='heal'&&e.id===hero.id)heals++;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.waves.length===n&&track.fin===finish,'박자 '+n);
        if(!cut&&n)check(track.lit===n,'달의 보석 '+n);
        check(track.cancel===cut,'중단');
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        if(cut||drawn<n){
          const data=g.getImageData(0,0,192,160).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
      }
      step(start);
      for(let i=0;i<(mode==='batch'?19:400);i++){
        if(mode==='leave'&&n===1)sim.byId[track.waves[0].hits[0].tid].dead=true;
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        const dt=mode==='batch'?.18:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        step(events);
      }
      check(actual===expected&&heals===actual,'명중과 회복 '+[actual,expected,heals]);
      check(actual>0&&drawnFx.size===2&&drawnFx.has('batwing')&&drawnFx.has('batbite'),'타격과 전용 그림');
      if(mode==='leave')check(track.waves[1].hits.length===track.waves[0].hits.length-1,'쓰러진 적');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?9:6),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['dracula'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','leave'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===15&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 열다섯 타격');
  for(const id of ['dracula']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [5,10,17,24,29]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===24)L.assert(data.lines[0].includes('6타')&&
        data.lines[1].includes('9타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
