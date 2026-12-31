// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'arc',hero:'choemuseon'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    let stops=0,tails=0,spreads=0;
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
        sim.moveTo(hero,9,hero.y);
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
      check(track.s===(enemy?-1:1),'발사 방향');
      let n=0,cut=false,actual=0,drawn=0,finish=false;
      const drawnFx=new Set(),scene=v.scenes.find(o=>o.qid===cast.qid);
      function paint(front){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track||front&&f.L!==1)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function visible(){return g.getImageData(0,0,192,160).data.some(a=>a!==0);}
      function tail(){
        g.clearRect(0,0,192,160);g.save();
        scene.motion(g,scene,.47,v);g.restore();return visible();
      }
      function stopped(){
        const prev=sim.result;
        for(const r of ['win','lose']){
          sim.result=r;paint();
          if(scene)scene.draw(g,scene,D.stellar.brush);
          check(!visible()&&(!scene||!scene.motion||!tail()),'승패 뒤 잔상 '+r+' '+n);
          stops++;
        }
        sim.result=prev;
      }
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
        check(track.blows.length===(mode==='empty'?0:n)&&track.blows.every((b,i)=>b.i===i&&b.at===track.times[i]),'착탄과 폭발 '+n);
        paint();
        if(cut||drawn<n){
          const show=visible();
          check(show!==cut,'그림 '+n);
          if(show){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
          }
        }
        if(!cut&&(events.length||!n||finish&&v.gclk-track.mark<.72))stopped();
        if(cut)check(!v.scenes.length&&!v.ultDim&&!v.vu[hero.id].cast,'중단 뒤 끝동작');
      }
      step(start);
      if(mode==='empty')for(const u of foes)u.veil=true;
      for(let i=0;i<(mode==='batch'?23:445);i++){
        if(mode==='early'&&i===12||mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        const dt=mode==='batch'?.18:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.length||i%25===0)step(events);
        if(finish&&mode!=='batch'&&Math.abs(v.gclk-track.mark-.125)<.001){
          // 두 칸 반경에서 바깥의 불꽃과 가운데 불덩이가 함께 보여야 한다.
          paint(true);
          const patch=g.getImageData(track.x*16-24,track.y*16-24,64,64).data;
          let core=0,edge=0;
          for(let j=0;j<4096;j++){
            const r=Math.hypot(j%64-32,Math.floor(j/64)-32);
            if(patch[4*j]>180&&patch[4*j+3]>95){
              if(r<15)core++;
              if(r>25)edge++;
            }
          }
          check(mode==='empty'?core+edge===0:core>200&&edge>35,'폭발 범위 '+core+' '+edge);
          spreads++;
          if(scene&&scene.motion){
            check(tail()===(mode!=='empty'),'포격 뒤 물결');tails++;
          }
        }
      }
      check(actual===n*(mode==='empty'?0:5)+(mode==='wet'?1:0)&&drawnFx.size===2&&drawnFx.has('firewheel')&&drawnFx.has('choemuseon_blast'),'타격과 전용 그림');
      check(cut===(mode==='early'||mode==='cancel')&&finish!==cut,'마지막');
      check(n===(mode==='early'?0:cut?1:aw?9:3),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(cut)check(!v.ultDim&&!v.skq.length&&!v.vu[hero.id].cast,'중단 뒤 준비 자세와 발사');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    const id='choemuseon';
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','early','cancel','wet','empty'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])for(const mode of ['full','lite','calm','cancel'])run(id,aw,mode,enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,stops,tails,spreads,over:D.skfx.stat.over,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===12&&report.stops>200&&report.tails>=4&&report.spreads>=20&&!report.over&&!report.errors&&report.same,'시전·중단·절약·물가·화상 면역·빈 땅·양쪽 계승과 열두 타격');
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
