// 첫 깃과 여진, 점사 다섯 번, 실제 착지한 자리로 돌아오는 답장을 한 판의 사건으로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'narae'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=192;cv.height=160;
    const bad=[],frames=new Set(),counts={},save=JSON.stringify(D.G.save);
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('narae',aw),key=inherit?D.ascUltSk(base):base;
      const s=D.skillSample('fly',D.WI.narae,key,true),m=s.sim,u=m.byId[m.heroId];
      if(enemy){
        m.units.forEach(w=>m.unplace(w));
        m.units.forEach(w=>{w.side=w.side==='ally'?'enemy':'ally';w.x=10-w.x;m.place(w);});
        u.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(w=>v.vu[w.id]=v.mkVu(w,true));m.drain();v.skClock();
      if(!s.cast())throw Error('시전 '+key);
      const first=m.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].post;
      function check(ok,why){if(!ok)bad.push([key,mode,enemy,why].join('/'));}
      check(a.big===aw&&a.n===0&&!a.land,'준비');
      let n=0,hit=0,total=0,done=false,cut=false,move=false,reply=false;
      const dt=mode==='fast'?.2:1/30;
      for(let i=0;i<2.6/dt;i++){
        if(mode==='cancel'&&n===1&&!cut)u.dead=true;
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const batch=m.drain(),prev=n;
        v.skClock();v.handle(batch);
        for(const e of batch){
          if(e.t==='hit'&&e.by===u.id)hit++;
          if(e.t==='blink'&&e.id===u.id){
            check(done&&a.land[0]===16*e.x+8&&a.land[1]===16*e.y+8,'착지');
            move=true;
          }
          if(e.qid!==cast.qid)continue;
          if(e.t==='beat'||e.t==='ultPulse'){
            n++;done=!!e.last;total+=e.ids.length;
            const f=v.skfx.find(z=>z.a===a&&z.k==='narae_strike'&&z.n===n);
            check(e.ids.length===(mode==='leave'&&n>1?3:4),'표적 '+n);
            check(f&&f.hits.length===e.ids.length&&f.hits.every((h,j)=>{
              const w=v.vu[e.ids[j]];return h.tid===e.ids[j]&&h.lx===w.x&&h.ly===w.y;
            }),'깃촉 '+n);
            if(mode==='leave'&&n===1)m.moveTo(m.byId[e.ids[0]],1,1);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
        }
        check(n===a.n&&done===a.fin&&!!a.land===done&&cut===a.cancel,'판정 '+n);
        v.skFrame(dt);
        g.clearRect(0,0,192,160);
        for(const f of v.skfx.filter(z=>z.a===a)){
          if(f.k==='narae_reply')continue;
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,16*f.x+8,16*f.y+8);
        }
        if(n!==prev||cut){
          check(g.getImageData(0,0,192,160).data.some(b=>b)!==cut,'중단 그림 '+n);
          if(mode==='full'&&!inherit)frames.add(cv.toDataURL());
        }
        if(done&&m.t-a.end>.45&&m.t-a.end<.7){
          g.clearRect(0,0,192,160);
          for(const f of v.skfx.filter(z=>z.a===a&&z.k==='narae_reply'))
            D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,16*f.x+8,16*f.y+8);
          D.ultMotion.draw(v,g,1);
          reply=g.getImageData(0,0,192,160).data.some(b=>b);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓');
        if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
      }
      check(reply===(aw&&!cut&&mode!=='calm'&&mode!=='lite'),'답장');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a),'여운');
      check(cut===(mode==='cancel')&&done!==cut&&move===done&&n===(cut?1:aw?5:2)&&hit===total,'타격 '+hit);
      if(mode==='full')counts[key]=hit;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','calm','lite','auto','cancel','fast','leave'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.frames===7&&!result.errors&&result.same,'두 타와 다섯 타, 빠른 전투, 중단, 절약, 양쪽 계승');
  await page.evaluate(()=>{DS.skillPair('narae');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,12,17,20]){
    const rows=await page.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      if(el.scrollWidth>el.clientWidth+1||DS.skfx.stat.err)throw Error('두 기술 나란히');
      return [...el.querySelectorAll('small')].map(x=>x.textContent);
    },i-prev);
    prev=i;await shot('narae'+i);
    if(i===17)L.assert(rows[0].includes('2타')&&rows[1].includes('5타'),'도감과 판정');
  }
};
