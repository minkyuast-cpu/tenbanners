// 구름이 내려앉는 자리를 이번 시전에서 불러낸 분신과 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cle',hero:'sunwukong'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('sunwukong',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('cle',D.WI.sunwukong,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        // 적편은 괴물을 만드는 기본 틀 대신 연무장의 소환을 쓴다.
        sim.mk=D.arenaDuel(hero,hero,{seed:401}).sim.mk;
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].cloudStaff,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,actual=0;
      const clones=[];
      function draw(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        n+=hits.length;
        for(const e of hits){
          if(e.last)finished=true;
          check(e.ids.length===3,'적 수 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        for(const e of events)if(e.t==='spawn')clones.push(e.id);
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        check(a.clones.join()===clones.join(),'분신 '+n);
        if(hits.length||cut){
          if(!cut)check(a.hits.join()===hits[hits.length-1].ids.join(),'타격 '+n);
          check(draw()!==cut,'여의봉 '+n);
          if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 금테');
          if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
        }
      }
      step(start);
      for(let i=0;i<336;i++){
        if(mode==='cancel'&&n===1)hero.dead=true;
        const d=mode==='batch'?.18:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(cut&&i===36)check(!draw(),'중단 뒤 잔상');
        if(finished&&i===Math.ceil((aw?1.14:.664)*120)+45)check(draw(),'분신 구름');
        if(sim.t>2.7)break;
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:aw?72:8)&&actual===3*n,'횟수 '+n+' / '+actual);
      check(clones.length===(cut?0:aw?3:2),'구름 수 '+clones.length);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===80&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 여든 타격');
  await p.evaluate(()=>{DS.skillPair('sunwukong');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [6,8,10,14,16,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('sunwukong'+i);
    if(i===21)L.assert(data.lines[0].includes('8타')&&data.lines[0].includes('1칸')&&
      data.lines[1].includes('72타')&&data.lines[1].includes('2칸'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
