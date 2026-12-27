// 두 번씩 닿는 세 물결과 네 물결. 마지막 밀림은 벽과 큰 적, 남은 게이지까지 본다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'anyongbok'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('anyongbok',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mar',D.WI.anyongbok,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),start=[hero.x,hero.y];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      foes.forEach((u,i)=>u.gauge=i<4?80:0);
      if(mode==='boss')foes[0].role='boss';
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
      const a=v.skSeq[cast.qid].wake,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0,moved=false,wet=0;
      const total=aw?8:6;
      check(a.plan.length===total&&a.len===16*(turn?(mode==='west'?3:4):(aw?6:5)),'물길');
      check(turn?(mode==='north'?a.dy===-1:mode==='west'?a.dx===-1:a.dy===1):a.dx===1,'방향');
      function draw(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        for(const e of hits){
          n++;
          if(e.last)finished=true;
          if(mode!=='batch')check(Math.abs(sim.t-a.plan[n-1])<.009,'물결 시각 '+n);
          check(e.ids.length===(turn?1:moved?4:5),'적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        wet+=events.filter(e=>e.t==='status'&&e.s==='wet').length;
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        if(hits.length||cut){
          if(!cut)check(a.hits.map(w=>w.id).join()===hits[hits.length-1].ids.join(),'맞은 사람 '+n);
          check(draw()!==cut,'물결 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 물살');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
          if(moved)check(a.x===start[0]&&a.y===start[1]&&!a.hits.some(w=>w.id===foes[0].id),'떠난 자리');
          if(!finished)check(!wet&&!a.hits.some(h=>h.wet||h.loss||h.dx||h.dy),'마지막 전에 밀림');
          else{
            check(wet===(turn?1:moved?4:5),'젖음 '+wet);
            for(const h of a.hits){
              const w=v.vu[h.id],push=events.find(e=>e.t==='knock'&&e.id===h.id);
              const loss=events.find(e=>e.t==='gauge'&&e.id===h.id);
              check(h.wet&&h.loss===(loss?-loss.v:0),'젖음과 게이지 '+h.id);
              check(h.dx===(push?push.x-w.fx:0)&&h.dy===(push?push.y-w.fy:0),'밀린 거리 '+h.id);
            }
            if(mode==='boss')check(a.hits[0].loss===(aw?20:0)&&!a.hits[0].dx,'큰 적 저항');
            if(mode==='full'){
              check(a.hits.filter(h=>h.dx||h.dy).length===1&&a.hits[4].dx===1,'뒤에서 막힌 적');
              check(a.hits[4].loss===0&&a.hits[1].loss===(aw?40:0),'게이지가 비었을 때');
            }
          }
        }
      }
      step(first);
      let elapsed=0;
      for(let i=0;i<440;i++){
        if(mode==='cancel'&&n===1||mode==='early')hero.dead=true;
        if(mode==='move'&&!moved&&n===total/2){
          moved=true;sim.moveTo(foes[0],8,1);
          sim.moveTo(hero,1,1);
        }
        const d=mode==='batch'&&!i?2.2:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(cut&&i===110)check(!draw(),'중단 뒤 잔상');
        elapsed+=v.gdt;
        if(elapsed>3.45)break;
      }
      check(cut===(mode==='cancel'||mode==='early')&&finished!==cut,'마지막');
      check(n===(cut?(mode==='early'?0:1):total)&&actual===n*(turn?1:5)-(moved?total/2:0),'횟수 '+n+' / '+actual);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','move','north','west','south','boss','early'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===14&&!report.errors&&report.same,'물결·중단·절약·방향과 밀림');
  await p.evaluate(()=>{DS.skillPair('anyongbok');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,11,14,19,22,24,27,30]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('anyongbok'+i);
    if(i===24)L.assert(data.lines[0].includes('6타씩')&&data.lines[1].includes('8타씩')&&
      data.lines.every(line=>line.includes('1칸 밀침')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
