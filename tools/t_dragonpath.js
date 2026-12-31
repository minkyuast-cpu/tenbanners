// 조자룡. 적중 위치와 돌진이 멎는 칸을 구별하고 줄 밖에서 도발된 적도 찾는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'pike',hero:'zhaoyun'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    // 창의 궤적과 백마의 몸통을 따로 잰다. 줄이 짧아지거나 각성 기마 장면이 빠지면 잡는다.
    function mount(){
      const px=g.getImageData(0,0,192,160).data;
      let x=0,y=0,n=0;
      for(let i=0;i<px.length;i+=4){
        if(px[i]===248&&px[i+1]===248&&px[i+2]===244&&px[i+3]===255){x+=i/4%192;y+=Math.floor(i/768);n++;}
      }
      return {x:x/(n||1),y:y/(n||1),n};
    }
    const sizes={};
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('zhaoyun',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('pike',D.WI.zhaoyun,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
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
      if(mode==='near')sim.moveTo(foes[4],3,5);
      if(mode==='strong')hero.buffs.def={p:99,t:10};
      if(mode==='shield')foes[1].buffs.shd={p:99999,t:10};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].dragonPath,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.taps.length&&!a.fin&&!a.def&&!a.dash&&!a.call.length,'시전');
      if(mode==='left')check(a.dx===-1&&a.dy===0,'왼쪽');
      if(mode==='up'||mode==='down')check(a.dy===(mode==='up'?-1:1)&&a.dx===0,'세로');
      let n=0,hits=0,ended=false,startHorse;
      for(let i=0;i<168;i++){
        const dt=mode==='batch'&&!i?1.08:1/60;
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
        check(a.fin===(n===(aw?12:6)),'끝 찌르기');
        const armor=events.find(e=>e.t==='buff'&&e.id===hero.id&&e.s==='def');
        const taunt=events.find(e=>e.t==='taunt'&&e.id===hero.id);
        const leap=events.find(e=>e.t==='leap'&&e.id===hero.id&&e.dash);
        check(!!armor===!!a.def&&(!a.def||a.def.p===armor.p),'방어 강화');
        check(JSON.stringify(taunt?taunt.ids:[])===JSON.stringify(a.call),'도발');
        check(!!leap===!!a.dash&&(!leap||a.x+a.dash*a.dx===leap.x*16+8&&a.y+a.dash*a.dy===leap.y*16+8),'도착 칸');
        if(!inherit&&['full','lite','auto','calm','left','up','down'].includes(mode)){
          const horse=mount();
          if(!aw||n<4)check(!horse.n,'백마가 없는 박자 '+n);
          if(aw&&n===5)startHorse=horse;
          if(aw&&a.fin){
            check(startHorse.n>80&&horse.n>80,'백마가 보이는 구간');
            const distance=(horse.x-startHorse.x)*a.dx+(horse.y-startHorse.y)*a.dy;
            check(mode==='calm'?distance===0:distance>(a.dy?10:25),'백마의 돌파 거리 '+distance);
            sizes[mode]=horse.n;
          }
          if(!aw&&n===3&&mode==='full'){
            const px=g.getImageData(a.x,a.y+11,96,44).data;
            let area=0;
            for(let j=3;j<px.length;j+=4)if(px[j]>120)area++;
            check(area>1300,'첫 돌파의 창날과 바람 '+area);
          }
        }
        if(mode==='strong')check(!a.def,'이미 높은 방어');
        if(mode==='near'&&a.fin)check(a.call.includes(foes[4].id)&&a.call.length===(aw?4:3),'줄 밖의 도발');
        if(mode==='block')check(!a.dash,'막힌 돌진');
        if(mode==='full'&&!inherit){
          if(a.fin)check(a.dash>0&&a.def&&a.def.p===(aw?60:40)&&a.call.length===(aw?3:2),'도발과 방어');
          samples.add(cv.toDataURL());
        }
        if(mode==='cancel')hero.dead=true;
      }
      check(n===(mode==='cancel'?1:aw?12:6)&&a.cut===(mode==='cancel')&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','near','block','strong','shield','left','up','down'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    if(['lite','auto','calm'].some(k=>!(sizes[k]<sizes.full)))bad.push('절약 모드의 백마 크기');
    return {bad:bad.slice(0,12),modes,sizes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===18&&!report.errors&&report.same,'돌진·도발·방어·방향·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('zhaoyun');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,12,13,15,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('zhaoyun'+i);
    if(i===13)L.assert(data.lines[0].includes('6타씩 · 1명 방어 강화')&&data.lines[1].includes('12타씩 · 1명 방어 강화'),'타수와 방어 강화');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
