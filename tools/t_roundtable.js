// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'arthur'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    let paths=0,peak=0,guards=0;
    const begin=g.beginPath.bind(g),M=D.ultMotion;
    g.beginPath=()=>{paths++;begin();};
    function run(id,aw,mode,enemy,inherit){
      const base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(mode==='strong')sim.byId.test1.buffs.def={p:75,t:20};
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
      const c=v.skSeq[cast.qid],track=c.table;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false;
      const drawnFx=new Set();
      function paint(){
        paths=0;g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        peak=Math.max(paths,peak);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            check(Array.isArray(e.ids)&&e.ids.length>0,'타격 대상 '+n);
            if(e.last){
              finish=true;
              check(track.times.length===(aw?12:4),'왕의 검');
            }
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='hit'&&e.by===hero.id)actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        if(!cut&&n)check(track.hits.length>0&&track.times.length===n,'빗나간 칼끝 '+n);
        check(track.cancel===cut,'중단');
        paint();
        if(finish&&drawn<n){
          const ids=events.filter(e=>e.t==='buff'&&e.s==='def').map(e=>e.id);
          check(track.party.join()===ids.join()&&ids.length>0,'방어 명단 '+track.party+'/'+ids);
          if(mode==='strong')check(!v.vu.test1.plate,'더 큰 방어');
          for(const id of track.party){
            const w=v.vu[id],r=M.worn(v,w,'plate');
            check(r&&r.a===track&&r.buff===w.u.buffs.def,'방어와 방패 '+id);
            guards++;
          }
          if(mode==='full'){
            // 마지막 표적 너머까지 칼날 중심이 끊기지 않는지 본다.
            const x=track.x*16+8,y=track.y*16+5;
            const row=g.getImageData(x+12,y,track.len-6,1).data;
            check(row.every((a,i)=>i%4!==3||a>100),'칼날이 닿는 거리');
            for(const result of ['win','lose']){
              sim.result=result;paint();
              check(!g.getImageData(0,0,192,160).data.some(Boolean),'종료 뒤 칼날 '+result);
            }
            sim.result=null;paint();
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
      for(let i=0;i<(mode==='batch'?17:290);i++){
        if(mode==='cancel'&&n===1&&!cut){
          hero.dead=true;
        }
        const dt=mode==='batch'?.18:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        step(events);
      }
      check(actual>0&&drawnFx.size===1&&drawnFx.has('roundtable'),'타격과 전용 그림');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:aw?12:4),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut){
        counts[key]=n;
        const w=v.vu[track.party.find(id=>id!==hero.id)];
        function guard(pose){
          g.clearRect(0,0,192,160);
          const r=M.worn(v,w,'plate');
          if(r)M.dress(g,r,w,v,90,80,true,null,pose,0,2);
          return g.getImageData(66,56,48,48).data.filter(Boolean).length;
        }
        const wait=guard(),hit=guard('hit');
        check(wait>0&&(v.calmN?wait===hit:hit>wait),'피격 방패');
        w.u.veil=true;check(!guard(),'숨은 동료');w.u.veil=false;
        if(mode==='lite')w.u.buffs.def.t=0;
        else if(mode==='full')sim.result=enemy?'lose':'win';
        else w.u.buffs.def={...w.u.buffs.def};
        check(!guard()&&!w.plate,'방어 종료');
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['arthur'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','strong'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,peak,guards,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.peak<40&&report.guards>0&&report.frames===16&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 열여섯 타격');
  for(const id of ['arthur']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [6,9,13,17,20]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===20)L.assert(data.lines[0].includes('4타')&&
        data.lines[1].includes('12타'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
