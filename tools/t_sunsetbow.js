// 겨눈 칸은 그대로, 여진마다 다시 맞는 사람. 시전 도중 이탈·중단과 전당의 반대편도 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'arc',hero:'nol'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=192;cv.height=160;
    const save=JSON.stringify(D.G.save),bad=[],frames=new Set(),timing={};
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('nol',aw),key=inherit?D.ascUltSk(base):base;
      const s=D.skillSample('arc',D.WI.nol,key,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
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
      const x=mode==='edge'?1:enemy?4:6,y=mode==='edge'?1:4;
      u.busy=0;
      if(!m.cast(u,key,{x,y},true))throw Error('시전 '+key);
      const first=m.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].dusk;
      function check(ok,why){if(!ok)bad.push([key,mode,enemy,why].join('/'));}
      function draw(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx.filter(f=>f.a===a)){
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓');
        check(g.getImageData(0,0,192,160).data.some(p=>p)!==cut,'그림 '+n);
        if(mode==='full'&&!inherit)frames.add(cv.toDataURL());
      }
      let n=0,hits=0,done=false,cut=false,moved=false;
      const dt=mode==='fast'?.2:1/120,times=[];
      check(a.big===aw&&a.n===0&&a.fall===.5&&a.sign===(enemy||mode==='edge'?-1:1),'첫 시전');
      draw();
      for(let i=0;i<3.1/dt;i++){
        if(mode==='cancel'&&(aw?n===1:i===24))u.dead=true;
        if(mode==='leave'&&!moved&&(aw?n===1:i===24)){
          moved=true;
          m.moveTo(foes[0],9,4);m.moveTo(u,3,5);
          for(const w of [u,foes[0]])v.vu[w.id]=v.mkVu(w,true);
        }
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const batch=m.drain(),prev=n;
        v.skClock();v.handle(batch);
        for(const e of batch){
          if(e.t==='hit'&&e.by===u.id)hits++;
          if(e.qid!==cast.qid)continue;
          if(e.t==='beat'||e.t==='ultPulse'){
            n++;done=!!e.last;times.push(Math.round(m.t*1000));
            check(e.ids.length===(mode==='edge'?0:moved?4:5),'맞은 수 '+n);
            check(a.hits.length===e.ids.length&&a.hits.every((pt,j)=>{
              const w=v.vu[e.ids[j]];return pt[0]===(w.x-x)*16&&pt[1]===(w.y-y)*16;
            }),'불티 '+n);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
        }
        check(a.x===x&&a.y===y,'겨눈 자리');
        check(n===a.n&&done===a.fin&&cut===a.cancel,'박자 '+n);
        if(n!==prev||i===41&&!cut||batch.some(e=>e.cancel))draw();
        if(aw&&done&&i===299){
          const wing=v.skfx.find(f=>f.a===a&&f.k==='nol_wing');
          g.clearRect(0,0,192,160);
          D.skfx.KINDS.nol_wing.draw(g,wing,wing.t/wing.dur,v.time,v,wing.x*16+8,wing.y*16+8);
          check(g.getImageData(0,0,192,160).data.some(p=>p)===(mode==='auto'),'자동 절약 불새');
        }
        if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
        v.skFrame(dt);
      }
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a),'여운');
      check(cut===(mode==='cancel')&&done!==cut&&n===(cut?+aw:aw?3:1),'타격 '+n);
      check(hits===(mode==='edge'?0:n*5-(moved?aw?2:1:0)),'피해 '+hits);
      if(!cut&&mode!=='fast'){
        check(times.join()===(aw?'500,1075,1650':'500'),'낙하 '+times);timing[key]=times;
      }
    }
    for(const aw of [false,true]){
      for(const mode of ['full','calm','lite','auto','cancel','fast','leave','edge'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),frames:frames.size,timing,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.frames===8&&!result.errors&&result.same,'첫 화살과 여진, 중단, 빠른 전투, 절약, 양쪽 계승');
  await page.evaluate(()=>{DS.skillPair('nol');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,12,18,24]){
    const rows=await page.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      if(el.scrollWidth>el.clientWidth+1||DS.skfx.stat.err)throw Error('두 기술 나란히');
      return [...el.querySelectorAll('small')].map(x=>x.textContent);
    },i-prev);
    prev=i;await shot('nol'+i);
    if(i===24)L.assert(rows[0].includes('5명 화상')&&rows[1].includes('3타씩')&&rows[1].includes('5명 표식'),'봉화와 수평선');
  }
};
