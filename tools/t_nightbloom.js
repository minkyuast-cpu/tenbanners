// 온유. 시전 순간부터 회복 사건과 꽃을 맞춰 보고, 아군이 도중에 사라지거나 걸음을 옮겨도 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'onyu'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],samples=new Set(),counts={};
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('onyu',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mon',D.WI.onyu,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const friends=sim.live(hero.side);
      friends.forEach(u=>{u.hp=20;u.mhp=1500;});
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].garden,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,shields=0,heals=0,wing=false;
      function draw(layer){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        n+=hits.length;
        for(const e of hits){
          if(e.last)finished=true;
          const ids=friends.filter(u=>!u.dead).map(u=>u.id);
          check(e.ids.join()===ids.join()&&a.ids.join()===ids.join(),'동료 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        const actual=events.filter(e=>e.t==='heal');
        check(actual.map(e=>e.id).join()===hits.flatMap(e=>e.ids).join(),'회복 '+n);
        heals+=actual.length;
        shields+=events.filter(e=>e.t==='buff'&&e.s==='shd').length;
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'회복 순서 '+n);
        if(hits.length||cut){
          check(draw(0)!==cut&&draw(1)!==cut,'꽃과 그림자 '+n);
          if(cut)check(!v.scenes.length,'중단 뒤 나비');
        }
        if(hits.length&&mode==='full'&&!inherit){
          draw(0);samples.add(cv.toDataURL());
        }
      }
      step(start);
      check(n===1&&shields===(aw?3:0),'첫 회복과 보호막');
      if(mode==='cancel')hero.dead=true;
      if(mode==='move'){
        friends[1].dead=true;
        const w=v.vu[friends[2].id];
        const x=w.x*16+8,y=w.y*16+15;
        const visible=()=>g.getImageData(x-4,y-2,8,4).data.some(x=>x!==0);
        draw(1);check(visible(),'옮기기 전');
        sim.moveTo(w.u,1,1);w.x=w.y=1;draw(1);check(!visible(),'옮긴 뒤');
      }
      for(let i=0;i<105;i++){
        const d=mode==='batch'&&!i?2.3:1/30;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        const fallback=v.skfx.find(f=>f.a===a&&f.k==='lilyWing');
        if(fallback){
          check(aw&&finished&&!cut,'마지막 회복 뒤 나비');
          if(!wing&&fallback.t>.42){
            g.clearRect(0,0,192,160);
            D.skfx.KINDS.lilyWing.draw(g,fallback,fallback.t/fallback.dur,v.time,v);
            check(g.getImageData(0,0,192,160).data.some(x=>x!==0)===(mode==='auto'),'자동 절약 나비');
            wing=true;
          }
        }
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:aw?6:3)&&shields===(aw?3:0),'횟수 '+n);
      check(wing===(aw&&!cut),'나비 시각');
      check(heals===3+(n-1)*(mode==='move'?2:3),'회복 합계');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','move','batch'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,10),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===9&&!report.errors&&report.same,'첫 꽃·회복·이동·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('onyu');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [8,16,23,30,34]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('onyu'+i);
    if(i===30)L.assert(data.lines[0].includes('3회')&&data.lines[1].includes('6회')&&data.lines[1].includes('보호막'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
