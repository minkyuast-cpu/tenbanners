// 김유신. 솟는 바위와 마지막 칼날, 공격 강화를 실제 전투 기록과 맞춘다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('kimyusin',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.kimyusin,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='dash')sim.moveTo(foes[aw?4:3],7,2);
      if(mode==='strong')sim.live(hero.side).find(u=>u!==hero).buffs.atk={p:80,t:30};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].sillaBlade,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.beats.length&&!a.fin&&!a.gifts.length,'시전');
      let n=0,hits=0,ended=false;
      for(let i=0;i<100;i++){
        const dt=mode==='batch'&&!i?1.6:1/30;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;draw();check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
        }
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!steps.length)continue;
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.hits.flat().length===hits&&a.hits.length===n,'피해 '+n+' / '+hits);
        check(a.beats.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.fin===(n===(aw?7:3)),'마지막 칼날');
        check(a.gifts.length===(a.fin?(mode==='strong'?2:3):0),'공격 강화 '+a.gifts.length);
        check(!!a.dash===(a.fin&&mode==='dash'),'돌진');
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(mode==='cancel'?1:aw?7:3)&&a.cut===(mode==='cancel')&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','strong','dash'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===10&&!report.errors&&report.same,'봉우리·칼날·돌진·강화·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('kimyusin');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,10,13,19,22,26]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('kimyusin'+i);
    if(i===22)L.assert(data.lines[0].includes('3타씩')&&data.lines[1].includes('7타씩')&&data.lines.every(x=>x.includes('3명 공격 강화')),'타수와 공격 강화');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
