// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'haesol'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const sea=id==='haesol',base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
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
      const c=v.skSeq[cast.qid],track=c.voyage;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false;
      const drawnFx=new Set();
      const over=D.skfx.stat.over,probe=sea&&document.createElement('canvas').getContext('2d',{willReadFrequently:true});
      let breaker=false,calmFrame='',still=false;
      // 색과 글자를 빼고도 양쪽의 별, 낙하 직후의 접점, 튀어 오른 뒤 비운 칸을 확인한다.
      function silhouette(dx,dy,w,h){
        const a=g.getImageData(track.x*16+8+dx,track.y*16+8+dy,w,h).data;
        let size=0;
        for(let i=3;i<a.length;i+=4)if(a[i]>180)size++;
        return size;
      }
      let landings=0,clear=false;
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last)finish=true;
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        check(track.cancel===cut,'중단');
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          check(f.L===(sea?0:1),'물살과 별의 높이');
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        if(sea&&!cut){
          // 등대 불빛이나 키가 닿지 않는 쪽까지 마지막 물살이 나아가야 한다.
          if(finish&&!breaker&&v.gclk-track.mark>=.13&&mode!=='calm'){
            const x=track.x*16+8-track.side*67,y=track.y*16+12;
            const seaEdge=g.getImageData(x-5,y-13,11,26).data;
            check(seaEdge.some((a,i)=>i%4===3&&a>140),'바깥 물마루');
            breaker=true;
          }
          if(mode==='calm'&&n===1){
            if(!calmFrame)calmFrame=cv.toDataURL();
            else if(!still&&v.gclk-track.mark>.04){
              check(cv.toDataURL()===calmFrame,'움직임 줄이기');
              still=true;
            }
          }
          if(n&&drawn<n){
            const end=sim.result;sim.result='win';
            for(const f of v.skfx)if(f.a===track){
              probe.clearRect(0,0,192,150);
              D.skfx.KINDS[f.k].draw(probe,f,f.t/f.dur,v.time,v,94,80);
              check(!probe.getImageData(0,0,192,150).data.some(x=>x),'종료 뒤 남은 물살');
            }
            sim.result=end;
          }
        }
        if(!sea&&!cut){
          if(events===start&&!aw){
            for(const k of [-1,1])check(silhouette(k<0?-88:14,-56,74,46)>165,'두 별의 윤곽 '+k);
            check(!silhouette(-6,-9,12,12),'낙하 전');
          }
          if(mode!=='calm'&&drawn<n&&(!aw||finish)){
            check(silhouette(-6,-8,12,11)>90,'착지 '+n);
            landings++;
          }
          if(aw&&n===6&&v.gclk-track.at>.4&&v.gclk-track.at<.45)
            check(silhouette(track.sign>0?-78:8,-58,70,54)>460,'별고래');
          if(finish&&v.gclk-track.mark>.28&&!clear){
            check(!silhouette(-6,-9,12,12),'반동 뒤 적이 가려짐');
            clear=true;
          }
        }
        if(cut||drawn<n){
          const data=g.getImageData(0,0,192,160).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
      }
      step(start);
      for(let i=0;i<295;i++){
        if(mode==='cancel'&&n===1&&!cut){
          if(sea&&!aw)sim.moveTo(hero,hero.x,hero.y+2);
          else hero.dead=true;
        }
        sim.t+=1/120;v.time+=1/120;sim.seqTick(1/120);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(1/120);
        step(events);
      }
      check(actual>0&&drawnFx.size===1&&drawnFx.has('seaStars'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:sea?aw?12:4:aw?7:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(sea&&!cut)check(mode==='calm'?still:breaker,'물살 확인');
      check(D.skfx.stat.over===over,'연출 예산');
      if(!sea&&!cut)check(clear&&(mode==='calm'||landings===(aw?1:2)),'낙하와 여운');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['haesol','byeol'].filter(i=>!(D.sk2&&D.sk2.HERO[i])))for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  const live=await p.evaluate(()=>['haesol','byeol'].filter(i=>!(DS.sk2&&DS.sk2.HERO[i])));      // 새로 설계한 위인(sk2)은 h_sk2 가 본다
  const frames=(live.includes('haesol')?16:0)+(live.includes('byeol')?9:0);
  L.assert(!report.bad.length&&report.frames===frames&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 '+frames+'개 박자');
  for(const id of live){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [6,11,15,20,30]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===30)L.assert(data.lines[0].includes(id==='haesol'?'4타':'2타')&&
        data.lines[1].includes(id==='haesol'?'12타':'7타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
