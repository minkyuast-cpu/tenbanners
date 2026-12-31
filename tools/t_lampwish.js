// 양탄자 첫 타, 두 번의 중간 타격과 마지막에 실제 뽑힌 소원. 중단한 때는 등잔도 사라진다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'fly',hero:'aladdin'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},symbols=new Set(),frames=new Set();
    cv.width=192;cv.height=160;
    let paths=0,peak=0,checks=0,gifts=0;
    const path=g.beginPath.bind(g);
    g.beginPath=()=>{paths++;path();};
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('aladdin',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('fly',D.WI.aladdin,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].lamp,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,ks=[];
      function paint(){
        paths=0;g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        for(const layer of [0,1])D.ultMotion.draw(v,g,layer);
        peak=Math.max(peak,paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1&&!g.imageSmoothingEnabled,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      g.imageSmoothingEnabled=false;
      if(mode==='cancel'&&!aw)hero.dead=true;
      if(mode==='hit')sim.rand=()=>.99;
      for(let i=0;i<310;i++){
        const dt=mode==='batch'?.21:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        const taps=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        n+=taps.length;
        for(const e of events){
          if(e.t==='beat'&&e.last)finished=true;
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='wiWish'){ks=e.ks;check(finished,'마지막 타격 전 소원');}
        }
        check(a.ks.join()===ks.join()&&a.n===n&&a.cancel===cut&&a.fin===finished,'소원·타격 순서 '+n);
        if(taps.length){
          const hit=taps[taps.length-1];
          check(a.hits.length===hit.ids.length&&hit.ids.length>0,'명중 '+n);
          if(mode!=='batch')check(Math.abs(a.last-n*(aw?.598/3:.12))<.01,'시간 '+n);
          if(mode==='cancel'&&aw&&n===1)hero.dead=true;
        }
        if(taps.length||cut||i%12===0){
          const visible=paint();
          if(cut)check(!visible&&!v.scenes.length&&!v.ultDim,'중단 뒤 그림');
          if(taps.length&&mode==='full'&&!inherit)frames.add(cv.toDataURL());
          if(visible&&mode==='full'){
            const result=sim.result;
            for(const end of ['win','lose']){
              sim.result=end;
              check(!paint(),'승패가 난 뒤 그림 '+i);checks++;
            }
            sim.result=result;
          }
          if(taps.length)check(visible,'접촉 '+n);
        }
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?+aw:aw?3:1),'횟수 '+n);
      check(ks.length===(cut?0:aw?2:1)&&new Set(ks).size===ks.length,'소원 수');
      if(!cut){
        check(hero.buffs.def.p===-30,'방어 감소');
        ks.forEach(k=>symbols.add(k));
        for(const r of a.gifts){
          const u=sim.byId[r.id];
          check(ks[r.i]===r.k&&(r.k==='hit')===(hero.side!==u.side),'소원 실타래 '+r.id);
        }
        const M=D.ultMotion;
        for(const w of Object.values(v.vu)){
          const on=ks.includes('atk')&&w.u.side===hero.side&&w.u.buffs.atk?.p===25;
          const r=M.worn(v,w,'rally');
          check(!!r===on,'공격 소원 대상 '+w.u.id);
          check(a.gifts.some(b=>b.id===w.u.id&&b.k==='atk')===on,'금실 '+w.u.id);
          if(!r)continue;
          gifts++;
          function band(pose){
            g.clearRect(0,0,192,160);M.dress(g,r,w,v,80,80,true,'',pose,0,2);
            return cv.toDataURL();
          }
          check((band('idle')===band('atk'))===!!v.calmN,'수술의 움직임');
          w.u.buffs.atk={...w.u.buffs.atk};
          check(!M.worn(v,w,'rally'),'다른 공격 강화로 바뀐 뒤 수술');
        }
      }
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','hit','batch','cancel'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),peak,checks,gifts,modes,frames:frames.size,wishes:[...symbols],errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.peak<40&&report.checks>0&&report.gifts>0&&report.frames===4&&report.wishes.length===3&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 소원');
  await p.evaluate(()=>{DS.skillPair('aladdin');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,8,10,12,15,18]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err;
    },i-prev);
    prev=i;L.assert(data,'양탄자 나란히 보기 '+i);await shot('aladdin'+i);
  }
  await p.locator('.sg-pair [data-close]').tap();
};
