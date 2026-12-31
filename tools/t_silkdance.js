// 선녀의 공격·회복·비행은 서로 다른 무리에게 닿는다. 같은 화면에 온 막타와 중단도 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'seonnyeo'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=192;cv.height=160;
    const save=JSON.stringify(D.G.save),bad=[],frames=new Set(),counts={};let stopped=0;
    function run(aw,mode){
      const base=D.wiUlt('seonnyeo',aw),key=mode==='enemy'||mode==='inherit'||mode==='inheritCut'?D.ascUltSk(base):base;
      const sample=D.skillSample('fly',D.WI.seonnyeo,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(mode==='enemy')sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');
      if(mode==='fullHP')sim.units.forEach(u=>u.hp=u.mhp);
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].silk;
      function check(ok,why){if(!ok)bad.push([key,mode,why]);}
      const cancel=mode==='cancel'||mode==='inheritCut';
      let n=0,cut=false,hits=0,final=false,tail=false;
      function paint(secondary){
        g.clearRect(0,0,192,160);
        if(secondary)D.ultMotion.draw(v,g,0);
        else for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        const data=g.getImageData(0,0,192,160).data;
        for(let i=3;i<data.length;i+=4)if(data[i])return true;
        return false;
      }
      const heals=[],air=[];
      for(let j=0;j<150;j++){
        if(cancel&&n===(aw?2:0)&&!cut)hero.dead=true;
        const dt=mode==='batch'&&j===0?.77:1/60;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        const last=n;
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;if(e.last)final=true;
            check(e.ids.length===a.hits.length,'타격 대상');
          }
          if(e.t==='heal'&&e.v>0)heals.push(e.id);
          if(e.t==='wiMark'&&e.k==='aloft')air.push(...e.ids);
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)hits++;
        }
        check(a.n===n&&a.fin===final&&a.cancel===cut,'박자 '+n);
        check(a.heals.join()===heals.join()&&a.air.join()===air.join(),'동료');
        if(last!==n||cut&&j<22||j%8===0){
          const visible=paint(false);
          if(last!==n||cut)check(visible!==cut,'중단 또는 명중 '+n);
          if(mode==='full'&&last!==n)frames.add(cv.toDataURL());
          const blossom=paint(true);
          if(blossom)tail=true;
          if(!final||!aw||v.calmN||v.lite)check(!blossom,'때 이른 끝동작');
          if(visible||blossom){
            const prev=sim.result;
            for(const r of ['win','lose']){
              sim.result=r;
              check(!paint(false)&&!paint(true),'종료 후 남은 그림 '+r+' '+n);
              stopped++;
            }
            sim.result=prev;
          }
        }
        if(cut)check(!v.scenes.length&&!v.vu[hero.id].skp&&!v.vu[hero.id].cast&&!v.ultDim,'중단 뒤 자세');
      }
      check(tail===(aw&&!cut&&!v.lite&&!v.calmN),'끝동작');
      check(cut===cancel&&final!==cut&&n===(cut?(aw?2:0):aw?4:1),'마지막');
      check((hits>0)===(n>0)&&a.times.length===n,'실제 타격');
      if(!cut)check((mode==='fullHP'?heals.length===0:heals.length>0)&&(aw?air.length===3:air.length===0),'회복과 비행');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a),'여운 종료');
      if(!cut)counts[key]=n;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','cancel','inherit','inheritCut','enemy','batch','fullHP'])run(aw,mode);
    return {bad:bad.slice(0,12),counts,stopped,over:D.skfx.stat.over,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===5&&report.stopped>100&&!report.over&&!report.errors&&report.same,'선녀의 다섯 타격과 회복·비행·중단·계승');
  await page.evaluate(()=>{DS.skillPair('seonnyeo');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [6,9,13,17,30]){
    const data=await page.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('silk'+i);
    if(i===30)L.assert(data.lines[0].includes('회복')&&data.lines[1].includes('비행'),'도감과 판정');
  }
};
