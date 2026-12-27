// 나이팅게일. 집중 치료는 첫 회복과 한 박자다. 각성 중 이동하면 남은 불을 모두 걷는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'nightingale'});await L.closeAll(p);
  const result=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},frames=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('nightingale',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mon',D.WI.nightingale,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const allies=sim.live('ally'),guest=allies[1],other=allies[2];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      guest.mhp=5000;guest.hp=300;
      if(mode==='strong')guest.buffs.quick={p:45,t:12};
      if(mode==='range')sim.moveTo(guest,1,1);
      if(mode==='dirty'){guest.st.burn={p:5,t:2};other.buffs.atk={p:-8,t:3};}
      if(mode==='healthy')for(const u of allies){u.hp=u.mhp;u.buffs.quick={p:45,t:12};}
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].watch,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      const times=aw?[0,.3284,.6568,.9852,1.3136,1.642]:[0,.645,1.29];
      let n=0,cut=false,fin=false,focus;
      const healed={},quick=[],clear=[];
      function draw(layer){
        g.clearRect(0,0,192,160);
        if(layer===2)D.ultMotion.draw(v,g,0);
        else for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function read(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;if(e.last)fin=true;
            if(mode!=='batch')check(Math.abs(sim.t-times[n-1])<.009,'치유 시각 '+sim.t);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='mend')focus=e.tid;
          if(e.t==='heal'&&e.v>0&&!e.drain){
            if(healed[e.id]?.n!==n)healed[e.id]={n,hp:0};
            healed[e.id].hp+=e.v;
          }
          if(e.t==='buff'&&e.s==='quick')quick.push(e.id);
          if(e.t==='cleanse')clear.push(e.id);
        }
        check(a.n===n&&a.fin===fin&&a.cancel===cut&&a.focus===focus,'회복 '+n);
        for(const u of allies){
          const b=a.lit[u.id],h=healed[u.id];
          check(h?b&&b.n===h.n&&b.hp===h.hp:!b?.hp,'실제 회복량 '+u.id);
          check(!!b?.quick===quick.includes(u.id),'행동 소모 '+u.id);
          check((b?.clean!=null)===clear.includes(u.id),'정화 '+u.id);
        }
        check(draw(0)!==cut,'등잔 '+n);
        if(mode==='full'&&!inherit)frames.add(cv.toDataURL());
        if(cut)check(!draw(1)&&!v.scenes.length&&!v.ultDim&&!v.vu[hero.id].cast,'중단');
        if(mode==='healthy')check(!draw(1)&&!Object.keys(a.lit).length,'회복 없음');
      }
      read(first);
      check(n===1&&a.loc.s===(enemy?-1:1),'첫 박자와 방향');
      check(quick.length===(mode==='healthy'?0:mode==='strong'?2:3),'가호 수');
      check(clear.length===(aw&&mode==='dirty'?2:0),'정화 수');
      if(mode!=='healthy'){
        check(focus===(mode==='range'&&!aw?other:guest).id,'집중 치료 범위');
        check(draw(1)&&!!healed[guest.id],'동료의 불꽃');
      }
      for(let i=0;i<400;i++){
        if(mode==='cancel'&&i===10)hero.dead=true;
        if(mode==='walk'&&i===10)sim.moveTo(hero,5,2);
        if(mode==='follow'&&!i){
          draw(1);const before=cv.toDataURL();
          v.vu[guest.id].x=1;v.vu[guest.id].y=1;
          draw(1);check(cv.toDataURL()!==before,'이동한 동료');
        }
        const dt=mode==='batch'&&!i?2:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        if(events.length)read(events);
        if(mode==='calm'&&i===5){
          draw(0);const frozen=cv.toDataURL();v.gclk+=.09;
          draw(0);check(frozen===cv.toDataURL(),'동작 줄이기');v.gclk-=.09;
        }
        if(mode==='full'&&i===149){
          draw(1);const before=cv.toDataURL();
          const b=guest.buffs.quick;delete guest.buffs.quick;draw(1);
          check(before!==cv.toDataURL(),'행동 소모 가호 해제');guest.buffs.quick=b;
        }
        if(i===281)check(draw(2)===(aw&&!cut&&!v.lite&&!v.calmN&&mode!=='batch'),'초승달');
      }
      check(cut===(mode==='cancel'||aw&&mode==='walk')&&fin!==cut&&n===(cut?1:times.length),'종료');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'남은 그림');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','walk','batch','strong','healthy','range','dirty','follow'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),counts,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(result));
  L.assert(!result.bad.length&&result.frames===9&&!result.errors&&result.same,'세 번과 여섯 번·집중 치료·정화·행동·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('nightingale');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,11,18,21,26,34]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('nightingale'+i);
    if(i===5)L.assert(data.lines.every(x=>x==='2명 회복'),'첫 회복');
    if(i===26)L.assert(data.lines[0]==='2명 회복 · 3회'&&data.lines[1]==='2명 회복 · 6회','도감 치유 횟수');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
