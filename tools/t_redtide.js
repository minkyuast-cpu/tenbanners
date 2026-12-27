// 베기를 마친 뒤에만 회피가 붙는다. 매듭은 남은 횟수를, 되치는 칼은 실제 공격자를 따른다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'gwakjaeu'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('gwakjaeu',aw),key=inherit?D.ascUltSk(base):base;
      const sm=D.skillSample('cav',D.WI.gwakjaeu,key,true),sim=sm.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),near=foes[0],far=foes[3],total=aw?3:1,uses=aw?4:3;
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sm.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sm.cast())throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].tide,w=v.vu[hero.id],prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0,moved=false,marked=0;
      function draw(kind){
        g.clearRect(0,0,192,160);
        if(kind==='knot'){
          if(w.redTide&&D.redTide.active(v,w))D.redTide.draw(g,v,w);
        }else for(const f of v.skfx)if(f.k==='gwakjaeu_'+kind)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function tick(d){
        sim.t+=d;v.time+=d;sim.seqTick(d);v.skClock();
        const events=sim.drain();v.handle(events);v.skFrame(d);
        if(w.redTide&&!D.redTide.active(v,w))w.redTide=null;
        return events;
      }
      check(a.face===(enemy?-1:1),'방향');
      for(let i=0;i<110&&!cut&&!finished;i++){
        if(mode==='early'||mode==='cancel'&&n===1)hero.dead=true;
        if(mode==='move'&&!moved&&n===(aw?1:0)){
          moved=true;sim.moveTo(near,8,1);v.vu[near.id].x=8;v.vu[near.id].y=1;
        }
        const events=tick(mode==='batch'&&!i?1:1/120);
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        for(const e of hits){
          n++;
          if(e.last)finished=true;
          if(mode!=='batch')check(Math.abs(sim.t-(aw?.598*n/3:.05))<.009,'베는 시각 '+n);
          check(e.ids.length===(moved?2:3),'적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        marked+=events.filter(e=>e.t==='wiMark'&&e.k==='dodge'&&e.id===hero.id).length;
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        if(hits.length||cut){
          if(!cut)check(a.hits.map(h=>h.id).join()===hits[hits.length-1].ids.join(),'맞은 사람 '+n);
          check(draw('silk')!==cut,'옷자락 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 여운');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
          if(!finished)check(!a.guard&&!w.redTide&&!marked&&!draw('knot'),'미리 걸린 회피');
          if(moved)check(!a.hits.some(h=>h.id===near.id),'범위를 벗어난 적');
        }
      }
      check(cut===(mode==='cancel'||mode==='early')&&finished!==cut,'마지막');
      check(n===(cut?(mode==='early'?0:1):total)&&actual===3*n-(moved?aw?2:1:0),'횟수 '+n+' / '+actual);
      if(!cut){
        const b=a.guard,k=w.redTide;
        check(marked===1&&b===hero._wDg&&b===k.guard&&b.n===uses&&b.ctr===(aw?1:.8),'회피');
        check(Math.abs(b.t-sim.t-(aw?14:12))<.001&&draw('knot'),'지속 시간');
        if(mode==='full'){
          for(let i=0;i<20;i++)tick(.2);
          check(!v.skfx.length&&k===w.redTide&&draw('knot'),'베기가 끝나면 회피 상태만 남는다');
        }
        if(mode==='counter'){
          const miss={t:'miss',id:hero.id,by:near.id};
          // 일반 빗나감 뒤에 우연히 같은 적을 때려도 회피가 줄지 않으면 반격이 아니다.
          v.handle([miss,{t:'hit',id:near.id,by:hero.id,v:10}]);
          check(!k.turn&&k.left===uses,'무관한 타격');
          sim.moveTo(far,9,1);v.vu[far.id].x=9;v.vu[far.id].y=1;
          sim.hurt(hero,10,far,{type:'phys'});sim.hurt(foes[1],10,hero,{type:'phys'});
          tick(.03);
          check(k.turn&&!k.turn.back&&k.left===uses-1&&draw('knot'),'먼 공격과 다른 적');
          for(let j=1;j<uses;j++){
            sim.hurt(hero,10,near,{type:'phys'});
            const events=tick(.08);
            check(events.some(e=>e.t==='miss')&&events.some(e=>e.t==='hit'&&e.by===hero.id&&e.id===near.id),'되치기 피해');
            check(k.turn.back&&k.turn.at===v.gclk&&k.left===uses-1-j&&draw('knot'),'남은 매듭 '+j);
          }
          const old=k.turn;
          sim.hurt(hero,10,near,{type:'phys'});const last=tick(.06);
          check(!last.some(e=>e.t==='miss')&&k.turn===old,'다 쓴 뒤');
          tick(.24);tick(.23);check(!draw('knot')&&!w.redTide,'매듭 해제');
        }
        if(mode==='mix'){
          sim.emit({t:'miss',id:hero.id,by:near.id});
          sim.hurt(hero,10,near,{type:'phys'});tick(.08);
          check(!k.turn&&k.left===uses-1,'일반 빗나감과 함께');
          sim.hurt(hero,10,near,{type:'phys'});sim.hurt(hero,10,foes[1],{type:'phys'});tick(.08);
          check(!k.turn&&k.left===uses-3,'여러 회피를 한꺼번에');
        }
        if(mode==='replace'){
          hero._wDg={...b};tick(.02);check(!draw('knot')&&!w.redTide,'새 회피에 남은 옛 매듭');
        }
      }
      for(let i=0;i<70;i++)tick(.24);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length&&!draw('knot')&&!w.redTide,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','early','batch','move','counter','mix','replace'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    run(true,'cancel',false,false);
    return {bad:bad.slice(0,12),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&report.same,'베기·이동·중단·절약·회피와 되치기');
  await p.evaluate(()=>{DS.skillPair('gwakjaeu');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,13,15,18]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('gwakjaeu'+i);
    if(i===11)L.assert(data.lines[0].includes('3명 명중')&&data.lines[1].includes('3타씩'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
