// 세 적을 따라 꺾는 길, 한 적만 지나는 직선, 시전 취소를 전투 사건과 그림 양쪽에서 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cav',hero:'ondal'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),frames=new Set(),counts={};
    cv.width=192;cv.height=160;
    function run(big,mode,enemy,inherit){
      const base=D.wiUlt('ondal',big),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('cav',D.WI.ondal,key,true),m=sample.sim,u=m.byId[m.heroId];
      if(enemy)m.units.forEach(z=>z.side=z.side==='ally'?'enemy':'ally');
      function check(ok,label){if(!ok)throw Error([key,mode,enemy,label].join(' '));}
      const v=new D.View(cv);
      v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(z=>v.vu[z.id]=v.mkVu(z,true));m.drain();v.skClock();
      check(sample.cast(),'시전');
      const start=m.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].bridle;
      function draw(visible){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a){
          check(f.k==='bridle','전용 그림');
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        check(g.getImageData(0,0,192,160).data.some(z=>z!==0)===visible,'표시');
        if(visible&&mode==='full'&&!inherit)frames.add(cv.toDataURL());
      }
      draw(true);
      let hits=0,beats=0,cut=false;
      if(mode==='cancel')u.dead=true;
      const dt=mode==='batch'?.18:1/60;
      for(let i=0;i<2/dt;i++){
        m.t+=dt;v.time+=dt;m.seqTick(dt);
        const events=m.drain();v.skClock();v.handle(events);v.skFrame(dt);
        for(const e of events){
          if(e.t==='hit'&&e.by===u.id)hits++;
          if(e.t==='beat'&&e.sk===key){
            beats++;
            check(e.last&&a.mark===v.gclk,'타격 시계');
            check(a.pts.length===e.tiles.length+1&&e.tiles.every(([x,y],j)=>
              a.pts[j+1].x===(x-a.x)*16&&a.pts[j+1].y===(y-a.y)*16),'돌진한 길');
            check(a.hits.length===e.ids.length&&e.ids.every((id,j)=>
              a.hits[j].x===(v.vu[id].x-a.x)*16&&a.hits[j].y===(v.vu[id].y-a.y)*16),'맞은 자리');
            draw(true);
          }
          if(e.t==='seqEnd'&&e.cancel){cut=true;draw(false);check(!v.scenes.length,'중단 뒤 끝동작');}
        }
        check(a.cancel===cut&&a.fin===!!beats,'때리기 전과 뒤');
      }
      check(cut===(mode==='cancel')&&beats===(cut?0:1)&&hits===(cut?0:enemy?1:3),'명중 수 '+hits);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a),'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const big of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel'])run(big,mode,false,false);
      for(const enemy of [false,true])run(big,'full',enemy,true);
    }
    return {counts,frames:frames.size,err:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(result.frames===4&&result.same&&!result.err,'기본과 각성의 준비와 명중, 저장 유지');
  await p.evaluate(()=>{DS.skillPair('ondal');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  for(const i of [5,8,10,14,16]){
    const data=await p.evaluate(n=>{
      const r=document.querySelector('.sg-pair'),step=r.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...r.querySelectorAll('small')].map(z=>z.innerText),
        ok:r.scrollWidth<=r.clientWidth+1&&r.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i===5?5:i===8?3:i===14?4:2);
    L.assert(data.ok,'온달 두 기술 '+i);await shot('ondal'+i);
    if(i===16)L.assert(data.lines.length>=2&&data.lines.slice(0,2).every(z=>z.includes('3명 명중')),'도감에서 꺾어 치기');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
