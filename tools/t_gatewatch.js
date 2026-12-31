// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'seongdol'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),over=D.skfx.stat.over,bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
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
      const c=v.skSeq[cast.qid],track=c.watch;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false,locked=false;
      const X=track.x*16+8,Y=track.y*16+8;
      function filled(dx,dy,w,h){
        const data=g.getImageData(X+dx,Y+dy,w,h).data;
        let count=0;
        for(let i=3;i<data.length;i+=4)if(data[i]>128)count++;
        return count/(w*h);
      }
      function paint(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
      }
      const drawnFx=new Set();
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last){
              finish=true;
              const granted=events.filter(x=>x.t==='buff'&&x.s==='shd').map(x=>x.id).sort();
              check(granted.length>0&&String(track.wards.slice().sort())===String(granted),'보호막 '+granted+' / '+track.wards);
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        check(track.cancel===cut,'중단');
        paint();
        const age=v.gclk-track.mark;
        if(!cut&&(!n&&age>.14&&age<.15||n>drawn||finish&&!locked&&age>.19)){
          if(!aw&&!n)check(filled(-23,-41,46,17)<.05,'열린 돌문');
          if(!aw&&n===1)check(filled(6,-41,28,17)>.85&&filled(-34,-41,28,17)<.12,'한 짝 닫기');
          if(aw&&n===5)check(filled(-12,34,24,8)===0,'발구름 전 앞쪽 여백');
          if(finish&&age>.19){
            locked=true;
            check(aw?filled(-38,33,76,7)>.83:filled(-42,-42,84,25)>.9,'성벽과 빗장');
            const base=cv.toDataURL(),who=v.vu[track.wards[0]].u,shd=who.buffs.shd;
            who.buffs.shd={...shd};paint();
            check(cv.toDataURL()!==base,'다른 보호막이면 방패 해제');
            who.buffs.shd=shd;
            const hitter=sim.units.find(u=>u.side!==hero.side&&!u.dead),hp=who.hp;
            sim.hurt(who,shd.p,hitter,{type:'phys'});v.handle(sim.drain());paint();
            check(!who.buffs.shd&&who.hp===hp&&cv.toDataURL()!==base,'피격으로 깨진 방패');
            if(aw&&mode==='full'){
              g.clearRect(0,0,192,160);D.ultMotion.draw(v,g,1);
              check(filled(45,-13,26,31)>.05&&filled(-71,-13,26,31)>.05,'성벽 양쪽의 깃발');
            }
          }
          const result=sim.result;
          sim.result='win';paint();
          D.ultMotion.draw(v,g,1);
          for(const scene of v.scenes)scene.draw(g,scene);
          check(!g.getImageData(0,0,192,160).data.some(a=>a),'종료 뒤 그림 '+n);
          sim.result=result;paint();
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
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
          hero.dead=true;
        }
        sim.t+=1/120;v.time+=1/120;sim.seqTick(1/120);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(1/120);
        step(events);
      }
      check(actual>0&&drawnFx.size===1&&drawnFx.has('gatewatch'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut&&locked===finish,'마지막');
      check(n===(cut?1:aw?6:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['seongdol'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,over:D.skfx.stat.over-over,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===8&&!report.over&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 8개 박자');
  for(const id of ['seongdol']){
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
      if(i===30)L.assert(data.lines[0].includes('2타')&&
        data.lines[1].includes('6타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
