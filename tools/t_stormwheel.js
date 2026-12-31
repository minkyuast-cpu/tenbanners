// 실제 연쇄 순서에서 아군에게 샌 번개를 빼고, 돌아가는 망치의 출발점을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'fly',hero:'thor'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    function run(big,mode,right){
      const id=D.wiUlt('thor',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const s=D.skillSample('fly',D.WI.thor,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      const check=(ok,msg)=>{if(!ok)throw Error([key,mode,right,msg].join(' '));};
      if(mode==='long')for(const x of [8,9])m.add(D.enemySpec('goblin',50,{x,y:3}));
      const foes=m.live('enemy'),ally=m.live('ally')[1];
      if(mode==='wet'){
        m.moveTo(ally,5,4);foes[0].st.wet={t:5};
      }
      if(mode==='one')foes.slice(1).forEach(o=>{m.unplace(o);o.dead=true;});
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||mode==='lite';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'시전');
      const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const c=v.skSeq[q],a=c.storm;
      check(a.big===big&&!a.route.length&&!a.wet.length&&D.SKFX[id].motion,'발동 전');
      function draw(){
        g.clearRect(0,0,v.W,v.H);
        for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)!==a.cut,'중단 뒤 그림');
      }
      draw();
      // 첫 타와 마지막 튕김에서 하늘부터 이어진 번개와 망치의 금테를 따로 센다.
      function strike(b){
        const sky=g.getImageData(b.x-10,0,20,4).data;
        let bolt=0,metal=0;
        for(let j=0;j<sky.length;j+=4)if(sky[j+2]>190&&sky[j+3]>50)bolt++;
        check(bolt>=3,'위에서 내려오는 번개 '+bolt);
        if(v.calmN)return;
        const head=g.getImageData(b.x-22,b.y-31,44,43).data;
        for(let j=0;j<head.length;j+=4)if(head[j]>210&&head[j+1]>130&&head[j+2]<105&&head[j+3]>160)metal++;
        check(metal>12,'망치 머리 '+metal);
      }
      let beats=0,land=0;
      for(let i=1;i<=48;i++){
        if(mode==='cancel'&&i===1)u.dead=true;
        if(mode==='move'&&i===1){m.moveTo(foes[0],9,1);v.vu[foes[0].id].x=9;v.vu[foes[0].id].y=1;}
        m.t=i/20;m.seqTick(.05);const events=m.drain();
        v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
        const beat=events.find(e=>e.qid===q&&e.t==='beat');
        if(beat){
          beats++;
          const chain=events.filter(e=>e.t==='chain'&&e.id===u.id);
          const enemies=chain.filter(e=>m.byId[e.b].side!==u.side);
          const expected=beat.ids.concat(enemies.map(e=>e.b));
          check(a.route.map(t=>t.id).join()===expected.join(),'경로 '+a.route.map(t=>t.id)+' / '+expected);
          check(a.route.length===(mode==='one'?1:mode==='move'?1:mode==='long'&&big?7:5),'적 수 '+a.route.length);
          check(a.wet.length===chain.length-enemies.length&&a.wet.length===(mode==='wet'?1:0),'젖은 적 '+a.wet.length);
          if(mode==='move')check(a.route[0].x===152&&a.route[0].y===24,'이동한 적');
          if(mode==='wet')check(a.wet[0][1].id===ally.id,'아군');
          draw();strike(a.route[0]);
          check(a.back>a.land&&a.land>=a.hold&&a.hold>=.1,'첫 박자 정지와 회수');
          if(v.calmN)check(!v.shake&&!v.stop&&!v.skfx.some(p=>p.k==='crack'),'동작 줄이기');
        }
        check(a.cut===(mode==='cancel'),'중단');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast&&!a.mark,'중단 뒤 자세');
        if(i===2||a.mark&&m.t-a.mark<a.back+.19)draw();
        if(a.mark&&a.route.length>1&&!v.calmN&&!land&&v.gclk-a.mark>=a.land){
          strike(a.route[a.route.length-1]);land++;
        }
      }
      check(land===+(a.route.length>1&&!v.calmN),'마지막 낙뢰');
      check(beats===(mode==='cancel'?0:1)&&!v.skSeq[q]&&!v.skfx.some(p=>p.a===a),'마무리');
      count++;
    }
    for(const big of [false,true])for(const mode of ['full','auto','lite','calm','cancel','one','wet','long','move','inherit'])
      for(const right of [false,true])run(big,mode,right);
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='40,0,true','연쇄, 물 위의 아군, 중단, 계승과 저장 '+report);
  await page.evaluate(()=>{DS.skillPair('thor');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,7,9,11,12,13,15,16,17,19,22]){
    const fit=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return box.scrollWidth<=box.clientWidth+1;
    },mark-last);
    last=mark;L.assert(fit,'화면 너비 '+mark);
    await shot('wheel-'+mark);
  }
};
