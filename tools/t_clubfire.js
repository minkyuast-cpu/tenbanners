// 도깨비. 회복 두 번과 세 번의 부채, 보호막이 사라진 뒤의 발밑과 첫눈을 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'dokkaebi'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],samples=new Set(),counts={};
    let peak=0,ends=0;
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('dokkaebi',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mon',D.WI.dokkaebi,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const friends=sim.live(hero.side);
      friends.forEach(u=>{u.hp=mode==="fullHP"?1500:20;u.mhp=1500;});
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].clubFire,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let paths=0;
      const begin=g.beginPath;g.beginPath=function(){paths++;return begin.call(this);};
      let prevHeal=0,n=0,cut=false,finished=false,heals=0,grants=0;
      function draw(layer){
        paths=0;g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        }
        peak=Math.max(peak,paths);check(paths<40,'경로 수 '+paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        const hits=events.filter(e=>e.sk===key&&(e.t==='beat'||e.t==='ultPulse'));
        n+=hits.length;
        for(const e of hits){
          if(e.last)finished=true;
          const ids=friends.filter(u=>!u.dead).map(u=>u.id);
          check(e.ids.join()===ids.join(),'동료 '+n);
        }
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        const actual=events.filter(e=>e.t==='heal');
        if(hits.length){
          const series=actual.filter(e=>e.id===hero.id);
          for(const e of series){check(e.v>prevHeal,'점점 큰 회복');prevHeal=e.v;}
          const expected=mode==='fullHP'?[]:hits.flatMap(e=>e.ids);
          check(actual.map(e=>e.id).sort().join()===expected.sort().join(),'회복 '+n);
          const last=mode==='fullHP'?[]:hits[hits.length-1].ids;
          check(a.heals.join()===last.join(),'불씨 '+n);
        }
        grants+=events.filter(e=>e.t==='buff'&&e.s==='shd').length;
        check(a.shields.length===grants,'보호막 '+n);
        heals+=actual.length;
        check(events.every(e=>e.t!=='buff'||(e.s==='shd'&&e.p>0)),'보호막 수치');
        check(a.n===n&&a.fin===finished&&a.cut===cut,'회복 순서 '+n);
        if(hits.length||cut){
          check(draw(0)!==cut,'북과 부채 '+n);
          if(cut)check(!v.scenes.length,'중단 뒤 불씨');
        }
        if(hits.length&&mode==='full'&&!inherit){
          draw(0);samples.add(cv.toDataURL());
        }
      }
      step(start);
      check(n===1&&grants===3,'첫 회복과 보호막');
      check(a.shields.every(m=>m.b.t===(aw?12:10)),'보호막 시간');
      if(mode==='cancel')hero.dead=true;
      if(mode==='calm'){
        draw(0);const before=cv.toDataURL();v.gclk+=.17;draw(0);
        check(cv.toDataURL()===before,'움직임 줄이기');v.gclk-=.17;
      }
      if(mode==='fullHP'){
        const w=v.vu[friends[2].id];
        const visible=()=>g.getImageData(w.x*16+5,w.y*16+16,6,3).data.some(x=>x!==0);
        draw(0);check(visible(),'보호막 표시');
        delete w.u.buffs.shd;draw(0);check(!visible(),'깨진 보호막');
      }
      if(mode==='move'){
        friends[1].dead=true;
        const w=v.vu[friends[2].id];
        const x=w.x*16+8,y=w.y*16+15;
        const visible=()=>g.getImageData(x-4,y-2,8,4).data.some(x=>x!==0);
        draw(0);check(visible(),'옮기기 전');
        sim.moveTo(w.u,1,1);w.x=w.y=1;draw(0);check(!visible(),'옮긴 뒤');
      }
      for(let i=0;i<105;i++){
        const d=mode==='batch'&&!i?2.3:1/30;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(mode==='full'&&!inherit&&i%6===0&&v.skfx.some(f=>f.a===a)){
          const prev=sim.result;
          for(const result of ['win','lose']){
            sim.result=result;check(!draw(0),result+' 뒤 남은 그림 '+i);ends++;
          }
          sim.result=prev;
          draw(0);
        }
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:aw?3:2),'횟수 '+n);
      check(heals===(mode==='fullHP'?0:3+(n-1)*(mode==='move'?2:3)),'회복 합계');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      // 여운이 끝난 뒤에는 이번 시전에서 나눠 준 방패만 남고, 같은 수치로 바뀌어도 걷는다.
      if((mode==='full'||cut)&&!inherit){
        const w=v.vu[friends[2].id],b=w.u.buffs.shd;
        check(b&&b.p>0,'살아 있는 동료의 보호막 보존');
        function flakes(){
          g.clearRect(0,0,192,160);
          D.ultMotion.drawTraces(g,w,v,90,80,'','',0,1);
          return g.getImageData(0,0,192,160).data.filter(x=>x).length;
        }
        const whole=flakes();
        if(cut)check(whole>0,'시전자가 쓰러져도 동료가 받은 보호막은 표시');
        b.p*=.2;const worn=flakes();
        check(whole>worn&&worn>0,'흡수 뒤 작아진 눈송이');
        w.u.buffs.shd={...b};check(!flakes(),'바뀐 방패');
      }
      g.beginPath=begin;
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','move','batch','fullHP'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,10),peak,ends,counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===5&&report.ends>=40&&!report.errors&&report.same,'첫 불씨·회복·이동·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('dokkaebi');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,10,13,19,23,27]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('dokkaebi'+i);
    if(i===23)L.assert(data.lines[0].includes('2회')&&data.lines[1].includes('3회')&&data.lines.every(l=>l.includes('3명 보호막')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
