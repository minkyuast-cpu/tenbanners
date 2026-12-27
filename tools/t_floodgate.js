// 강감찬. 움직일 때 기본 물살은 이어지고 각성 수문은 멈춘다. 젖음과 밀린 거리, 게이지 감소도 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'gangkamchan'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('gangkamchan',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('cav',D.WI.gangkamchan,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='left')sim.moveTo(hero,9,4);
      if(mode==='up')sim.moveTo(hero,4,7);
      if(mode==='down')sim.moveTo(hero,4,1);
      if(mode==='block'){
        const others=sim.live(hero.side).filter(u=>u!==hero);
        sim.moveTo(others[0],9,4);sim.moveTo(others[1],10,4);
      }
      if(mode==='river')sim.kind[hero.y*sim.w+hero.x+1]='water';
      if(mode==='boss')foes[4].role='boss';
      if(mode==='immune')foes[1].fx={immune:{wet:true}};
      if(mode==='empty')foes.forEach(u=>u.gauge=0);
      const positions=foes.map(u=>[u.x,u.y]);
      if(mode==='shield')foes[1].buffs.shd={p:99999,t:10};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].floodgate,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.taps.length&&!a.fin&&!a.push.length&&!a.wet.length&&!a.loss.length,'시전');
      if(mode==='left')check(a.dx===-1&&a.dy===0,'왼쪽');
      if(mode==='up'||mode==='down')check(a.dy===(mode==='up'?-1:1)&&a.dx===0,'세로');
      if(mode==='river')check(a.river,'물가');
      let n=0,hits=0,ended=false,wet=[];
      const cut=mode==='cancel'||aw&&mode==='move';
      for(let i=0;i<212;i++){
        const dt=mode==='batch'&&!i?1.74:1/60;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;draw();check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
        }
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!steps.length)continue;
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.taps.reduce((n,t)=>n+t.hits.length,0)===hits,'피해 '+n+' / '+hits);
        check(a.taps.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.fin===(n===(aw?6:2)),'둑 터짐');
        const loss=events.filter(e=>e.t==='gauge'&&e.v<0&&e.by===hero.id);
        wet.push(...events.filter(e=>e.t==='status'&&e.s==='wet').map(e=>e.id));
        const moved=foes.filter((u,j)=>u.x!==positions[j][0]||u.y!==positions[j][1]);
        check(a.loss.length===loss.length&&a.loss.every(m=>loss.some(e=>e.id===m.id&&m.n===-e.v)),'게이지');
        check(a.wet.length===wet.length&&a.wet.every(m=>wet.includes(m.id)),'젖음');
        check(a.push.length===moved.length&&a.push.every(m=>moved.some(u=>u.id===m.id)),'실제 밀림');
        if(mode==='block'||mode==='boss')check(!a.push.length,'막힌 물길');
        if(mode==='empty')check(!a.loss.length,'빈 게이지');
        if(mode==='immune')check(!a.wet.some(m=>m.id===foes[1].id),'면역');
        if(mode==='move'&&n===1)sim.moveTo(hero,3,6);
        if(mode==='move')check(a.y===72,'처음 물길');
        if(mode==='full'&&!inherit){
          if(a.fin)check(a.push.length===1&&a.wet.length===5&&a.loss.length===(aw?5:0),'밀기와 젖음');
          samples.add(cv.toDataURL());
        }
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(cut?1:aw?6:2)&&a.cut===cut&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','move','river','boss','block','empty','immune','shield','left','up','down'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===8&&!report.errors&&report.same,'물길·젖음·게이지·방향·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('gangkamchan');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,9,12,14,16,20,22,27]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('gangkamchan'+i);
    if(i===14)L.assert(data.lines.every(x=>x.includes('5명 젖음')),'물에 젖은 수');
    if(i===22)L.assert(data.lines[0].includes('2타씩 · 1칸 밀침')&&data.lines[1].includes('6타씩 · 1칸 밀침'),'타수와 밀림');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
