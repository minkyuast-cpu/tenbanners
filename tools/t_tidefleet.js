// 학익진 두 번과 열두 척의 네 무리. 젖는 때와 공격이 오르는 때는 마지막 포탄에서만 읽는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'yisunsin'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('yisunsin',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mar',D.WI.yisunsin,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),friends=sim.live('ally'),start=[hero.x,hero.y];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const turn=mode==='north'||mode==='west';
      if(turn)sim.moveTo(foes[0],hero.x-(mode==='west'?1:0),hero.y-(mode==='north'?1:0));
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!(turn?sim.cast(hero,key,foes[0],true):sample.cast()))throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].fleet,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0,moved=false,wet=0;
      const buffs=[],total=aw?12:2;
      check(a.plan.length===total&&a.len===16*(turn?(mode==='north'?4:3):(aw?7:6)),'물길');
      check(turn?(mode==='north'?a.dy===-1:a.dx===-1):a.dx===1,'방향');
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
          if(mode!=='batch')check(Math.abs(sim.t-a.plan[n-1])<.009,'포격 시각 '+n);
          check(e.ids.length===(turn?1:moved?4:5),'적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        for(const e of events){
          if(e.t==='buff'&&e.s==='atk'&&e.p>0)buffs.push(e.id);
          if(e.t==='status'&&e.s==='wet')wet++;
        }
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        check(a.flags.join()===buffs.join(),'올라간 깃발');
        if(hits.length||cut){
          if(!cut)check(a.hits.map(w=>w.id).join()===hits[hits.length-1].ids.join(),'맞은 사람 '+n);
          check(draw()!==cut,'함대 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 물살');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
          if(!finished)check(!buffs.length,'공격 강화 전 깃발');
          check(wet===(n>=total/2?(turn?1:5):0),'젖음 '+n);
          if(moved)check(a.x===start[0]&&a.y===start[1]&&!a.hits.some(w=>w.id===foes[0].id),'떠난 자리');
        }
      }
      step(first);
      let elapsed=0;
      for(let i=0;i<360;i++){
        if(mode==='cancel'&&n===1)hero.dead=true;
        if(mode==='move'&&!moved&&n===total/2){
          moved=true;sim.moveTo(foes[0],8,1);
          if(!aw)sim.moveTo(hero,1,1);
          else friends[1].dead=true;
        }
        const d=mode==='batch'&&!i?1.5:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(cut&&i===110)check(!draw(),'중단 뒤 잔상');
        elapsed+=v.gdt;
        if(elapsed>2.75)break;
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:total)&&actual===n*(turn?1:5)-(moved?total/2:0),'횟수 '+n+' / '+actual);
      check(buffs.length===(cut||!aw?0:moved?2:3),'강화 '+buffs.length);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','move','north','west'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===14&&!report.errors&&report.same,'포격·중단·절약·방향과 깃발');
  await p.evaluate(()=>{DS.skillPair('yisunsin');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,11,13,17,19,23]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('yisunsin'+i);
    if(i===23)L.assert(data.lines[0].includes('2타씩')&&data.lines[1].includes('12타씩')&&
      data.lines[1].includes('3명 공격 강화'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
