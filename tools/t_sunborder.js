// 광개토대왕. 말발굽과 삼족오의 발, 막힌 국경과 실제로 물러난 적을 구별한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'gwanggaeto'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('gwanggaeto',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('cav',D.WI.gwanggaeto,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='boss')foes[1].role='boss';
      if(mode==='cap'||mode==='empty')sim.live(hero.side).forEach(u=>u.gauge=mode==='cap'?100:0);
      if(mode==='shield')foes[1].buffs.shd={p:99999,t:10};
      const origin=foes.map(u=>[u.x,u.y]);
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].sunBorder,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.taps.length&&!a.fin&&!a.gifts.length,'시전');
      let n=0,hits=0,ended=false;
      for(let i=0;i<180;i++){
        const dt=mode==='batch'&&!i?1.05:1/60;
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
        check(a.fin===(n===(aw?15:6)),'성문');
        const gauges=events.filter(e=>e.t==='gauge'&&e.by===hero.id&&e.v>0);
        check(a.gifts.length===gauges.length&&a.gifts.every(id=>gauges.some(e=>e.id===id)),'게이지');
        if(mode==='cap')check(a.gifts.length===0,'이미 찬 게이지');
        // 도감은 비용을 빼지 않으므로 자신은 이미 가득 차 있다.
        if(a.fin&&mode==='full'&&!inherit)check(a.gifts.length===2&&!a.gifts.includes(hero.id),'동료 두 명의 게이지');
        if(a.fin&&mode==='empty')check(a.gifts.length===3&&gauges.every(e=>e.v===(aw?45:30)),'세 명의 게이지');
        const moved=foes.filter((u,j)=>u.x!==origin[j][0]||u.y!==origin[j][1]);
        check(a.push.length===moved.length,'실제 밀림 '+a.push.length+' / '+moved.length);
        if(a.fin)check(moved.length===(mode==='boss'?3:4),'저항과 막힘');
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(mode==='cancel'?1:aw?15:6)&&a.cut===(mode==='cancel')&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','cap','empty','boss','shield'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===21&&!report.errors&&report.same,'편자·삼족오·밀치기·게이지·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('gwanggaeto');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,8,12,14,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('gwanggaeto'+i);
    if(i===14)L.assert(data.lines[0].includes('6타씩 · 4명 1칸 밀침')&&data.lines[1].includes('15타씩 · 4명 2칸 밀침'),'타수와 밀린 거리');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
