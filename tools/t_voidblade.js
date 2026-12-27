// 무사시. 각 칼의 시점과 표식, 추격과 반격이 실제로 일어난 경우만 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'musashi'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('musashi',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.musashi,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='left')sim.moveTo(hero,6,4);
      if(mode==='up')sim.moveTo(hero,5,6);
      if(mode==='down')sim.moveTo(hero,5,3);
      if(mode==='chase'){foes[0].hp=1;sim.moveTo(foes[1],4,3);}
      if(mode==='immune')foes[0].fx={immune:{mark:true}};
      if(mode==='shield')foes[0].buffs.shd={p:99999,t:10};
      if(mode==='strong')hero.buffs.ctr={p:140,t:20};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].voidBlade,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.cuts.length&&!a.fin&&!a.counter&&!a.seal,'시전');
      if(mode==='left')check(a.s===-1&&a.x>a.tx,'왼쪽');
      if(mode==='up'||mode==='down')check((mode==='up'?a.y>a.ty:a.y<a.ty)&&a.x===a.tx,'세로');
      if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
      let n=0,hits=0,ended=false;
      const cut=mode==='cancel'||mode==='chase'&&!aw;
      for(let i=0;i<160;i++){
        const dt=mode==='batch'&&!i?.5:1/60;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;draw();check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
        }
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!steps.length)continue;
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.cuts.filter(m=>m.hit).length===hits,'피해 '+n+' / '+hits);
        check(a.cuts.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.cuts.every((m,j)=>m.id===foes[mode==='chase'&&j?1:0].id),'추격');
        check(a.fin===(n===2),'두 번째 칼');
        const tag=events.find(e=>e.t==='status'&&e.s==='mark');
        const counter=events.find(e=>e.t==='buff'&&e.id===hero.id&&e.s==='ctr');
        check(!!tag===!!a.seal&&(!tag||a.seal.id===tag.id),'표식');
        check(!!counter===!!a.counter,'반격');
        if(mode==='immune')check(!a.seal,'면역');
        if(mode==='strong')check(!a.counter,'기존 반격');
        if(mode==='slide'&&n===1){
          sim.moveTo(foes[0],4,3);v.vu[foes[0].id]=v.mkVu(foes[0],true);
        }
        if(mode==='slide'&&n===2)check(a.cuts[0].x!==a.cuts[1].x&&a.cuts[1].y===56,'이동');
        if(mode==='full'&&!inherit){
          if(a.fin)check(a.seal&&a.seal.b.p===(aw?30:25)&&!!a.counter===aw,'표식과 반격');
          samples.add(cv.toDataURL());
        }
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(cut?1:2)&&a.cut===cut&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','slide','chase','strong','immune','shield','left','up','down'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===6&&!report.errors&&report.same,'쌍검·표식·반격·방향·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('musashi');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,14,16,19]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('musashi'+i);
    if(i===9)L.assert(data.lines.every(x=>x.includes('2연타 · 1명 표식')),'타수와 표식');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
