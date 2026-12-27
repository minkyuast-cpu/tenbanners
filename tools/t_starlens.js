// 첫 박자부터 회복·정화·남은 회피를 분리한다. 실제로 적의 공격을 받은 뒤 금빛 별이 줄어야 한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'seondeok'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},frames=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('seondeok',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mon',D.WI.seondeok,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      const friends=sim.live(hero.side),target=friends[1],attacker=sim.live(enemy?'ally':'enemy')[0];
      friends.forEach(u=>{u.mhp=4000;u.hp=mode==='fullHP'?4000:20;});
      target.buffs.atk={p:-10,t:5};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].lens,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false;
      function paint(layer){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        D.ultMotion.draw(v,g,layer);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        n+=hits.length;
        if(hits.some(e=>e.last))finished=true;
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        check(a.n===n&&a.cancel===cut&&a.fin===finished,'회복 순서 '+n);
        if(hits.length){
          const healed=events.filter(e=>e.t==='heal'&&e.v>0&&!e.drain).map(e=>e.id);
          check(healed.length===(mode==='fullHP'?0:3*hits.length),'회복 수');
          check(a.heals.join()===healed.slice(-3).join(),'회복 대상');
          check(a.clears.join()===(aw?target.id:''),'실제 정화');
          check(a.guards.length===3&&a.guards.every(b=>b.guard===sim.byId[b.id]._wDg),'회피 대상');
          if(mode!=='batch')check(Math.abs(a.mark-a.at-(n-1)*(aw?1.87/4:1))<.01,'회복 시각');
          check(paint(0),'별자리 '+n);
          if(mode==='full'&&!inherit)frames.add(cv.toDataURL());
        }
        if(cut)check(!paint(0)&&!paint(1)&&!v.scenes.length,'중단 뒤 별');
      }
      step(start);
      check(n===1&&target._wDg.n===(aw?2:1)&&target._wDg.t-sim.t===(aw?18:15),'첫 회복과 회피');
      if(mode==='cancel')hero.dead=true;
      for(let i=0;i<408;i++){
        const dt=mode==='batch'?.73:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.length)step(events);
        if(i%30===0){paint(0);paint(1);}
        if(mode==='guard'&&i===104){
          const w=v.vu[target.id],x=w.x*16+8,y=w.y*16+16;
          const marked=()=>{paint(1);return g.getImageData(x-7,y-3,14,7).data.some(x=>x!==0);};
          check(marked(),'회피 표시');
          for(let j=0;j<(aw?2:1);j++){
            sim.hurt(target,3,attacker,{type:'phys'});
            check(sim.drain().some(e=>e.t==='miss'&&e.id===target.id),'회피');
            check(marked()===(aw&&j===0),'남은 별 '+j);
          }
        }
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:aw?5:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','guard','fullHP','batch','cancel'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),modes,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===7&&!report.errors&&report.same,'회복·정화·회피·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('seondeok');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [6,11,16,20,25,30]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err;
    },i-prev);
    prev=i;L.assert(data,'첨성대와 금관 '+i);await shot('seondeok'+i);
  }
  await p.locator('.sg-pair [data-close]').tap();
};
