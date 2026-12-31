// 무사시. 각 칼의 시점과 표식, 추격과 반격이 실제로 일어난 경우만 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'musashi'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},samples=new Set();
    cv.width=192;cv.height=160;
    const begin=g.beginPath.bind(g),paint=g.drawImage.bind(g),moons=[],brushes=[];
    let paths=0,peak=0,stopped=0,counters=0;
    g.beginPath=function(){paths++;begin();};
    // 바닥에 찍은 큰 원판과 붓자국만 센다. 발밑의 되치기 자세는 따로 그린다.
    g.drawImage=function(img,x,y,w,h){
      if(w===h&&w>=70)moons.push(g.getTransform());
      if(w>=80&&w>h*2)brushes.push(g.getTransform());
      paint(img,x,y,w,h);
    };
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('musashi',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.musashi,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy');
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='left')sim.moveTo(hero,6,4);
      if(mode==='up')sim.moveTo(hero,5,6);
      if(mode==='down')sim.moveTo(hero,5,3);
      if(mode==='chase'){foes[0].hp=1;sim.moveTo(foes[1],4,3);}
      if(mode==='immune')foes[0].fx={immune:{mark:true}};
      if(mode==='shield')foes[0].buffs.shd={p:99999,t:10};
      if(mode==='strong')hero.buffs.ctr={p:140,t:20};
      if(mode==='marked')foes[0].st.mark={p:45,t:20,by:'other'};
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=118;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].voidBlade,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      const actor=v.vu[hero.id];
      function draw(){
        paths=moons.length=brushes.length=0;
        g.clearRect(0,0,cv.width,cv.height);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
      }
      function costume(w,slot){
        const r=M.worn(v,w,slot);
        if(r){
          if(!slot)M.dress(g,r,w,v,80,67,false,null,'',0,2);
          M.dress(g,r,w,v,80,67,true,null,'',0,2);
        }
        return r;
      }
      function all(){
        for(const f of v.skfx)if(f.k==='stellar')D.skfx.KINDS.stellar.draw(g,f,f.t/f.dur,v.time,v,a.tx,a.ty);
        for(const p of v.scenes)if(p.voidBlade===a)M.solo.musashi.scene(g,p);
        M.draw(v,g,0);M.draw(v,g,1);
        costume(actor);
        if(a.seal)costume(v.vu[a.seal.id],'seam');
        peak=Math.max(peak,paths);check(paths<=40,'그림 경로 '+paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'장비 그림 상태');
      }
      function finish(){
        const prior=sim.result;
        for(const result of ['win','lose']){
          sim.result=result;draw();M.draw(v,g,0);M.draw(v,g,1);
          check(!pixels(0),'승패 뒤 칼과 먹 '+result);
          stopped++;
        }
        sim.result=prior;
      }
      function pixels(x){return g.getImageData(x,0,192-x,160).data.some(a=>a!==0);}
      draw();check(pixels(0)&&!a.cuts.length&&!a.fin&&!a.counter&&!a.seal,'시전');
      finish();draw();
      if(mode==='left')check(a.s===-1&&a.x>a.tx,'왼쪽');
      if(mode==='up'||mode==='down')check((mode==='up'?a.y>a.ty:a.y<a.ty)&&a.x===a.tx,'세로');
      if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
      let n=0,hits=0,ended=false,checked=false;
      const cut=mode==='cancel'||mode==='chase'&&!aw||mode==='early';
      if(mode==='early')hero.dead=true;
      for(let i=0;i<160;i++){
        const dt=mode==='batch'&&!i?.5:1/60;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        draw();
        if(events.some(e=>e.t==='seqEnd'&&e.cancel)){
          ended=true;check(a.cut&&!pixels(0)&&!v.scenes.length,'중단');
          check(!actor.cast&&!actor.skp&&!actor.lunge&&!v.ultDim,'중단 뒤 자세와 어둠');
        }
        if(!cut&&a.fin&&!checked&&v.gclk-a.mark>=.28){
          checked=true;
          if(aw){
            if(mode==='shield')check(moons.length===1&&!brushes.length,'막힌 칼에 달이 갈라지지 않음');
            else{
              const [u,z]=moons;
              check(moons.length===2&&Math.hypot(u.e-z.e,u.f-z.f)>16,'달 두 조각');
            }
          }else if(mode!=='shield')check(!moons.length&&brushes.length===2&&brushes[0].b*brushes[1].b<0,'엇갈린 두 획');
          finish();draw();
        }
        all();
        const steps=events.filter(e=>(e.t==='beat'||e.t==='ultPulse')&&e.sk===key);
        if(!steps.length)continue;
        n+=steps.length;draw();
        hits+=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.v>0).length;
        check(a.cuts.filter(m=>m.hit).length===hits,'피해 '+n+' / '+hits);
        check(a.cuts.length===n&&a.mark===v.gclk&&pixels(0),'타격 시각 '+n);
        check(a.cuts.every((m,j)=>m.id===foes[mode==='chase'&&j?1:0].id),'추격');
        check(a.fin===(n===2),'두 번째 칼');
        const tag=events.find(e=>e.t==='status'&&e.s==='mark');
        const counter=events.find(e=>e.t==='buff'&&e.id===hero.id&&e.s==='ctr');
        check((!!tag&&mode!=='marked')===!!a.seal&&(!a.seal||a.seal.id===tag.id),'표식');
        if(a.seal)check(M.worn(v,v.vu[a.seal.id],'seam')?.a===a,'낙관 주인');
        if(mode==='marked')check(!v.vu[foes[0].id].seam,'더 강한 표식 유지');
        check(!!counter===!!a.counter,'반격');
        if(mode==='immune')check(!a.seal,'면역');
        if(mode==='strong')check(!a.counter,'기존 반격');
        if(mode==='slide'&&n===1){
          sim.moveTo(foes[0],4,3);v.vu[foes[0].id]=v.mkVu(foes[0],true);
        }
        if(mode==='slide'&&n===2)check(a.cuts[0].x!==a.cuts[1].x&&a.cuts[1].y===56,'이동');
        if(mode==='full'&&!inherit){
          if(a.fin)check(a.seal&&a.seal.b.p===(aw?30:25)&&!!a.counter===aw,'표식과 반격');
          samples.add(cv.toDataURL());
        }
        if(mode==='cancel')hero.dead=true;
        finish();
      }
      check(n===(mode==='early'?0:cut?1:2)&&a.cut===cut&&ended===a.cut,'타수와 중단');
      check(checked===!cut,'결정타 뒤 확인');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      if(a.counter){
        const r=M.worn(v,actor);
        check(r?.buff===hero.buffs.ctr&&r?.buff===a.counter,'남은 되치기');
        if(mode==='full'||mode==='calm'){
          const w=v.vu[foes[0].id];
          function guard(){
            g.clearRect(0,0,192,160);costume(actor);check(pixels(0),'반격 준비');return cv.toDataURL();
          }
          const ready=guard();
          sim.hurt(hero,1,foes[0],{type:'phys'});v.handle(sim.drain());
          check(!r.riposte&&guard()===ready,'떨어진 적에게 반격하지 않음');
          sim.moveTo(foes[0],hero.x+(enemy?-1:1),hero.y);w.x=foes[0].x;w.y=foes[0].y;
          sim.hurt(hero,1,foes[0],{type:'phys'});
          const reply=sim.drain();v.handle(reply);
          check(reply.some(e=>e.t==='ctr'&&e.id===hero.id&&e.tid===foes[0].id&&!e.g)&&r.riposte?.at===v.gclk,'붙은 적에게 반격');
          check(r.riposte.dx===(enemy?-1:1)&&!r.riposte.dy,'되치기 방향');
          check((guard()===ready)===v.calmN,'실제 되치기에만 칼을 뻗음');
          counters++;
        }
      }
      if(a.seal){
        const w=v.vu[a.seal.id],b=w.u.st;
        if(mode==='full'){b.mark={...b.mark};if(a.counter)hero.buffs.ctr={...a.counter};}
        else if(mode==='slide'){b.mark.t=0;if(a.counter)a.counter.t=0;}
        else if(mode==='lite'){delete b.mark;delete hero.buffs.ctr;}
        else sim.result=mode==='left'?'lose':'win';
        check(!M.worn(v,w,'seam')&&!M.worn(v,actor),'표식과 반격 해제');
      }
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','batch','cancel','early','marked','slide','chase','strong','immune','shield','left','up','down'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),modes,frames:samples.size,peak,stopped,counters,over:D.skfx.stat.over,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===6&&!report.errors&&!report.over&&report.peak>0&&report.stopped&&report.counters&&report.same,'쌍검·표식·반격·방향·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('musashi');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,14,16,19]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('musashi'+i);
    if(i===9)L.assert(data.lines.every(x=>x.includes('2연타 · 1명 표식')),'타수와 표식');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
