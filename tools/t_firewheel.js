// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'arc',hero:'choemuseon'});await L.closeAll(p);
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
      const foes=sim.live(enemy?'ally':'enemy');
      for(const u of foes)u.hp=u.mhp=5000;
      if(mode==='wet'){
        foes[0].st.wet={t:5,p:1};
        foes[1].fx={immune:{burn:true}};
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.wheel;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false;
      const drawnFx=new Set();
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            check(Array.isArray(e.ids)&&(mode==='empty'?e.ids.length===0:e.ids.length>0),'타격 대상 '+n);
            if(e.last){
              finish=true;
              check(track.times.length===(aw?9:3),'마지막 타격');
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        if(n&&mode!=='batch')check(Math.abs(track.times[n-1]-track.at-track.plan[n-1])<.01,'착탄 시각 '+n);
        check(track.n===n&&track.fin===finish,'박자 '+n);
        if(!cut&&n){
          check(track.hits.length===(mode==='empty'?0:5)&&track.times.length===n,'떨어진 칸 '+n);
          if(finish&&mode==='wet'){
            check(track.wet&&track.hits.filter(h=>h.more).map(h=>h.id).join()===foes[0].id,'물보라');
            check(track.hits.filter(h=>h.burn).length===4&&!track.hits.some(h=>h.burn&&h.id===foes[1].id),'화상 면역');
          }
        }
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
      if(mode==='empty')for(const u of foes)u.veil=true;
      for(let i=0;i<(mode==='batch'?23:445);i++){
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        const dt=mode==='batch'?.18:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.length||i%25===0)step(events);
      }
      check(actual===n*(mode==='empty'?0:5)+(mode==='wet'?1:0)&&drawnFx.size===1&&drawnFx.has('firewheel'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?9:3),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    const id='choemuseon';
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','wet','empty'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===12&&!report.errors&&report.same,'시전·중단·절약·물가·화상 면역·빈 땅·양쪽 계승과 열두 타격');
  {
    const id='choemuseon';
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [9,14,19,23,26,30]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===26)L.assert(data.lines[0].includes('3타')&&
        data.lines[1].includes('9타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
