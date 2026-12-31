// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'sha',hero:'muyeong'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=196;
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(document.createElement('canvas'));
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.shadow;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false,closed=false;
      const drawnFx=new Set();
      function paint(){
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          // 도감 위로 뻗는 바늘귀와 손목까지 한 장 안에서 검사한다.
          g.translate(0,56);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,8,8);
          g.translate(0,-56);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            check(e.ids&&e.ids.length===1&&track.tid===e.ids[0],'표적 '+n);
            if(e.last)finish=true;
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id&&e.id===track.tid)actual++;
        }
        check(track.marks.length===n&&track.n===n&&track.fin===finish,'박자 '+n);
        check(track.cancel===cut,'중단');
        paint();
        if(cut||drawn<n){
          const data=g.getImageData(0,0,cv.width,cv.height).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            const x=Math.round(track.lx*16+8),y=Math.round(track.ly*16+60);
            function ink(dx,dy,w,h){
              const px=g.getImageData(x+dx,y+dy,w,h).data;
              let count=0;
              for(let i=3;i<px.length;i+=4)if(px[i]>128)count++;
              return count;
            }
            if(mode!=='fast'&&n===4){
              // 두 바늘귀가 넓게 벌어지고 손의 그림자는 해 가운데를 가린다.
              if(aw)check(ink(-24,-60,48,30)>1200&&ink(-30,-25,60,16)>360,'해와 손가락');
              else check(ink(-50,-48,20,25)>30&&ink(30,-48,20,25)>30,'벌어진 바늘');
            }
            // 연타를 그린 바로 그 시각에 전투가 끝난 경우에도 잔상은 없어야 한다.
            const result=sim.result;sim.result='win';paint();
            check(!g.getImageData(0,0,cv.width,cv.height).data.some(v=>v),'종료 뒤 그림 '+n);
            sim.result=result;
            drawn=n;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
        if(!closed&&finish&&mode==='full'&&v.gclk-track.mark>.13){
          closed=true;
          const x=Math.round(track.lx*16+8),y=Math.round(track.ly*16+60);
          const upper=g.getImageData(x-48,y-44,96,16).data;
          let left=96,right=0;
          for(let i=3;i<upper.length;i+=4)if(upper[i]>128){
            left=Math.min(left,(i>>2)%96);right=Math.max(right,(i>>2)%96);
          }
          const span=right-left;
          check(aw?span>52:span>=19&&span<46,'마지막 손과 조인 바늘 '+span);
        }
      }
      step(start);
      const dt=mode==='fast'?.2:1/120;
      for(let i=0;i<2.5/dt;i++){
        if(mode==='full'&&n===1&&!v.vu[hero.id].hit){
          v.handle([{t:'hit',by:track.tid,id:hero.id,v:1,type:'magic'}]);
          check(v.vu[hero.id].hit&&v.vu[hero.id].flash>0,'시전 중 피격');
        }
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        step(events);
      }
      if(mode==='full')check(closed,'매듭 누락');
      check(actual===n&&drawnFx.size===1&&drawnFx.has('inkshadow'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?13:8),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut){
        check(String(track.groups)===(aw?'4,4,4,1':'2,2,2,2'),'마디 '+track.groups);
        counts[key]=n;
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['muyeong'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','fast','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===21&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 21개 타격');
  for(const id of ['muyeong']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [6,10,12,15,20,24,30]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===30)L.assert(data.lines[0].includes('8연타')&&
        data.lines[1].includes('13연타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
