// 다 빈치. 첫 여진부터 끝까지 실제로 터지는 시각과 화상, 보호막을 구별한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'fly',hero:'davinci'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('davinci',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('fly',D.WI.davinci,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='left')sim.moveTo(hero,9,4);
      if(mode==='up')sim.moveTo(hero,6,7);
      if(mode==='down')sim.moveTo(hero,6,1);
      if(mode==='immune')foes[1].fx={immune:{burn:true}};
      if(mode==='shield')foes[1].buffs.shd={p:99999,t:10};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].wingMill,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(kind){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a&&(!kind||kind===f.k))D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      // 전체 화면으로 재면 표적선이나 다른 타격이 날개와 폭발의 크기로 잡힌다.
      function extent(kind){
        draw(kind);
        const rgba=g.getImageData(0,0,192,160).data;
        let left=192,right=-1,area=0;
        for(let i=3;i<rgba.length;i+=4)if(rgba[i]>80){
          const x=(i>>2)%192;
          left=Math.min(left,x);right=Math.max(right,x);area++;
        }
        return {width:right-left+1,x:(right+left)/2,area};
      }
      draw();check(pixels(0)&&!a.hits.length&&!a.fin&&!a.shields.length,'시전');
      if(mode==='left')check(a.s===-1&&a.ox>a.x,'왼쪽');
      if(mode==='up'||mode==='down')check(Math.sign(a.dir)===(mode==='up'?-1:1),'세로');
      check(a.plan.length===(aw?15:4)&&a.plan.every(z=>z.hit>z.from&&Number.isFinite(z.ox+z.oy)),'낙하');
      let n=0,hits=0,ended=false;
      const target=[a.x,a.y],measure=!inherit&&['full','auto','lite','calm'].includes(mode);
      let wing,pass,finish,quiet;
      for(let i=0;i<236;i++){
        const dt=mode==='batch'&&!i?2.08:1/60;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(mode==='calm'&&!a.fin&&events.some(e=>e.t==='beat'||e.t==='ultPulse')){
          draw('dav_plan');
          const still=cv.toDataURL();
          if(quiet)check(still===quiet,'움직임을 줄일 때 연기가 뛰지 않음');
          quiet=still;
        }
        if(measure&&i===18){
          wing=extent('dav_fly');
          check(wing.width>=(aw?110:88)&&wing.area>600,'펼친 날개 '+JSON.stringify(wing));
        }
        // 각성은 더 오래 날아간다. 각자 마지막 폭격을 앞둔 때에 견준다.
        if(measure&&!pass&&v.gclk-a.at>=a.end*.83){
          pass=extent('dav_fly');
          const moved=pass.x-wing.x;
          check(mode==='calm'?moved===0:moved>=24,'날틀 이동 '+moved);
        }
        if(measure&&a.fin&&!finish&&v.gclk-a.mark>=.21){
          finish=extent('dav_plan');
          check(finish.area>=(aw?3900:2800),'마지막 폭발 '+JSON.stringify(finish));
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;draw();check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
        }
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!steps.length)continue;
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.hits.reduce((n,t)=>n+t.marks.length,0)===hits,'피해 '+n+' / '+hits);
        check(a.hits.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.fin===(n===(aw?15:8)),'마지막 폭격');
        check(a.x===target[0]&&a.y===target[1],'지점 고정');
        const shields=events.filter(e=>e.t==='buff'&&e.s==='shd');
        const fire=events.filter(e=>e.t==='status'&&e.s==='burn');
        check(a.shields.length===shields.length&&a.shields.every(m=>shields.some(e=>e.id===m.id)),'보호막');
        check(a.fire.length===fire.length&&a.fire.every(m=>fire.some(e=>e.id===m.id)),'화상');
        if(mode==='immune')check(!a.fire.some(m=>m.id===foes[1].id),'화상 면역');
        if(mode==='move'&&n===4)sim.moveTo(hero,3,7);
        if(mode==='move'&&a.fin)check(a.shields.length===1&&a.shields[0].id===hero.id,'이동 뒤의 보호막');
        if(mode==='full'&&!inherit){
          if(a.fin)check(a.shields.length===(aw?3:1)&&a.fire.length===5,'끝난 뒤 효과');
          const drop=a.plan.find(z=>z.n===n-1);
          if(drop)check(Math.abs(sim.t-drop.hit)<.017,'낙하와 폭발');
          samples.add(cv.toDataURL());
        }
        if(mode==='cancel')hero.dead=true;
      }
      if(measure)check(wing&&pass&&finish,'비행과 마무리');
      check(n===(mode==='cancel'?1:aw?15:8)&&a.cut===(mode==='cancel')&&ended===a.cut,'타수와 중단');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','immune','shield','left','up','down'])run(aw,mode,false,false);
      if(aw)run(aw,'move',false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===23&&!report.errors&&report.same,'폭격·화상·보호막·방향·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('davinci');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,8,11,15,19,23,25,28]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('davinci'+i);
    if(i===25)L.assert(data.lines[0].includes('8타씩 · 1명 보호막')&&data.lines[1].includes('15타씩 · 3명 보호막'),'타수와 보호막');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
