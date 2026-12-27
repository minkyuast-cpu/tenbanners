// 정평구. 한 발마다 실제 맞은 자리와 마지막에 보호를 받은 사람을 읽는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'fly',hero:'jeongpyeonggu'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('jeongpyeonggu',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('fly',D.WI.jeongpyeonggu,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),start=[hero.x,hero.y];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const guest=sim.live(hero.side)[1];
      if(mode==='miss')foes[0].fx={shed:1};
      if(mode==='edge')sim.moveTo(guest,1,3);
      if(mode==='capped')guest.gauge=100;
      if(mode==='broken')sim.rand=()=>.1;
      if(mode==='sound')sim.rand=()=>.87;
      const turn=['west','north','south'].includes(mode);
      if(turn)sim.moveTo(foes[0],hero.x-(mode==='west'?1:0),hero.y+(mode==='north'?-1:mode==='south'?1:0));
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!(turn?sim.cast(hero,key,foes[0],true):sample.cast()))throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].kite,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0,moved=false,miss=0;
      const total=aw?15:6;
      check(a.plan.length===total&&a.len===16*(turn?(mode==='west'?3:4):(aw?7:6)),'비행 거리');
      check(turn?(mode==='north'?a.dy===-1:mode==='west'?a.dx===-1:a.dy===1):a.dx===1,'방향');
      if(mode==='broken'||mode==='sound')check(a.broken===(mode==='broken'),'비거 고장');
      function draw(layer){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        for(const e of hits){
          n++;
          if(e.last)finished=true;
          if(mode!=='batch')check(Math.abs(sim.t-a.plan[n-1])<.009,'돌 시각 '+n);
          check(e.ids.length===(mode==='empty'?0:turn?1:moved?4:5),'적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        miss+=events.filter(e=>e.t==='miss'&&e.by===hero.id).length;
        check(a.n===n&&a.times.length===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        if(hits.length||cut){
          const part=events.slice(events.indexOf(hits[hits.length-1])+1);
          const real=part.filter(e=>e.t==='hit'&&e.by===hero.id).map(e=>e.id);
          if(!cut)check(a.hits.map(w=>w.id).join()===real.join(),'실제 명중 '+n);
          check(draw(0)!==cut,'비거 '+n);
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
          check(draw(1)===(!cut&&(real.length>0||finished)),'돌 조각과 보호 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 비거');
          if(moved)check(a.x===start[0]*16+8&&a.y===start[1]*16+8&&!a.hits.some(w=>w.id===foes[0].id),'떠난 자리');
          const wards=events.filter(e=>e.t==='buff'&&e.s==='shd').map(e=>e.id);
          const gains=events.filter(e=>e.t==='gauge'&&e.v>0);
          check(a.wards.map(w=>w.id).join()===wards.join(),'보호받은 사람');
          check(Object.keys(a.gauge).length===gains.length&&gains.every(e=>e.v===a.gauge[e.id]),'실제 게이지 증가');
          if(!finished)check(!wards.length&&!gains.length,'보호막 시각');
          else{
            if(mode==='edge')check(wards.includes(guest.id)===aw,'세 칸 보호');
            if(mode==='capped')check(wards.includes(guest.id)&&!a.gauge[guest.id],'가득 찬 게이지');
            if(mode==='full')check(wards.length===3&&gains.length===2,'세 명 보호와 두 명 충전');
          }
        }
      }
      step(first);
      if(mode==='empty')for(const u of foes)u.veil=true;
      let elapsed=0;
      for(let i=0;i<440;i++){
        if(mode==='cancel'&&n===1||mode==='early')hero.dead=true;
        if(mode==='move'&&!moved&&n===3){
          moved=true;sim.moveTo(foes[0],8,1);
          sim.moveTo(hero,1,1);
        }
        const d=mode==='batch'&&!i?2.2:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(cut&&i===110)check(!draw(0)&&!draw(1),'중단 뒤 잔상');
        if(mode==='full'&&i===172){
          g.clearRect(0,0,192,160);D.ultMotion.draw(v,g,0);
          check(g.getImageData(0,0,192,160).data.some(x=>x!==0)===aw,'진주성 등불');
          draw(1);const before=cv.toDataURL();delete guest.buffs.shd;draw(1);
          check(before!==cv.toDataURL(),'사라진 보호막');
        }
        elapsed+=v.gdt;
        if(elapsed>3.45)break;
      }
      if(mode==='miss')check(miss===1,'첫 돌 빗나감');
      check(cut===(mode==='cancel'||mode==='early')&&finished!==cut,'마지막');
      check(n===(cut?(mode==='early'?0:1):total)&&actual+miss===n*(mode==='empty'?0:turn?1:5)-(moved?total-3:0),'횟수 '+n+' / '+actual);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','move','north','west','south','edge','early','capped','empty','miss','broken','sound'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===21&&!report.errors&&report.same,'비거 21타·중단·방향·절약·보호막·고장과 양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('jeongpyeonggu');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [6,8,11,13,15,18,21,24]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('jeongpyeonggu'+i);
    if(i===24)L.assert(data.lines[0].includes('6타씩')&&data.lines[1].includes('15타씩')&&
      data.lines.every(line=>line.includes('3명 보호막')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
