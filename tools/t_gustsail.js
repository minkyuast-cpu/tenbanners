// 바람결의 실제 타격을 창끝과 대조한다. 중간에 쓰러지면 풀도 돛도 즉시 걷힌다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'baram'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},images=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('baram',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('pike',D.WI.baram,key,true),m=sample.sim,u=m.byId[m.heroId];
      if(enemy)m.units.forEach(w=>w.side=w.side==='ally'?'enemy':'ally');
      const v=new D.View(cv);
      v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(w=>v.vu[w.id]=v.mkVu(w,true));m.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const first=m.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].gust;
      function check(ok,why){if(!ok)bad.push([key,mode,enemy,why].join('/'));}
      check(a.big===aw&&a.len===80&&a.n===0,'다섯 칸');
      let n=0,hit=0,done=false,cut=false;
      const dt=mode==='fast'?.12:1/60;
      for(let i=0;i<2.3/dt;i++){
        if(mode==='cancel'&&n===1&&!cut)u.dead=true;
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const events=m.drain(),prev=n;
        v.skClock();v.handle(events);v.skFrame(dt);
        for(const e of events){
          if(e.t==='hit'&&e.by===u.id)hit++;
          if(e.qid!==cast.qid)continue;
          if(e.t==='beat'||e.t==='ultPulse'){
            n++;done=!!e.last;
            check(e.ids&&e.ids.length===5&&a.hits.length===5,'명중 '+n);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
        }
        check(n===a.n&&done===a.fin&&cut===a.cancel,'박자 '+n);
        if(n===prev&&!events.some(e=>e.cancel))continue;
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx.filter(f=>f.a===a)){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,16*f.x+8,16*f.y+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓');
        check(g.getImageData(0,0,192,160).data.some(a=>a)!==cut,'중단 그림 '+n);
        if(mode==='full'&&!inherit)images.add(cv.toDataURL());
        if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
      }
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a),'여운');
      check(cut===(mode==='cancel')&&done!==cut&&n===(cut?1:aw?9:6)&&hit===n*5,'타격 '+hit);
      if(!cut)counts[key]=n;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','calm','lite','auto','cancel','fast'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,images:images.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.images===15&&!result.errors&&result.same,'여섯 타와 아홉 타, 중단, 빠른 전투, 절약, 양쪽 계승');
  await page.evaluate(()=>{DS.skillPair('baram');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [8,14,17]){
    const rows=await page.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      if(el.scrollWidth>el.clientWidth+1||DS.skfx.stat.err)throw Error('두 기술 나란히');
      return [...el.querySelectorAll('small')].map(x=>x.textContent);
    },i-prev);
    prev=i;await shot('baram'+i);
    if(i===17)L.assert(rows[0].includes('6타')&&rows[1].includes('9타')&&rows[1].includes('1칸'),'도감과 밀침');
  }
};
