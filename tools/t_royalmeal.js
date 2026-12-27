// 장금. 한 박자에 체력과 최대 체력이 함께 늘어도 밥그릇은 하나다. 방어와 정화는 따로 본다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mon',hero:'janggeum'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('janggeum',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('mon',D.WI.janggeum,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const allies=sim.live('ally'),guest=allies[1],other=allies[2];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      if(mode==='strong')guest.buffs.def={p:999,t:12};
      if(mode==='outside')sim.moveTo(guest,1,1);
      if(mode==='dirty'){
        guest.st.burn={p:5,t:2};hero.buffs.atk={p:-8,t:3};
      }
      if(mode==='healthy')for(const u of allies){
        u.hp=u.mhp;u._wMhp=12;u.buffs.def={p:999,t:12};
      }
      if(mode==='threshold'){
        guest.mhp=other.mhp=5000;guest.hp=1750;other.hp=1751;guest._wMhp=other._wMhp=12;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].meal,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false;
      const healed={},guard=[],clear=[],pulses=aw?[0,.4675,.935,1.4025,1.87]:[0,.5];
      function draw(layer){
        g.clearRect(0,0,192,160);
        if(layer===2)D.ultMotion.draw(v,g,0);
        else for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last)finished=true;
            if(mode!=='batch')check(Math.abs(sim.t-pulses[n-1])<.009,'회복 시각 '+sim.t);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='heal'&&e.v>0&&!e.drain){
            if(healed[e.id]?.n!==n)healed[e.id]={n,hp:0};
            healed[e.id].hp+=e.v;
          }
          if(e.t==='buff'&&e.s==='def')guard.push(e.id);
          if(e.t==='cleanse')clear.push(e.id);
        }
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'박자 '+n);
        check(Object.keys(a.served).length===new Set([...Object.keys(healed),...clear,...guard]).size,'받은 동료');
        for(const u of allies){
          const b=a.served[u.id],h=healed[u.id];
          if(h)check(b&&b.n===h.n&&b.hp===h.hp,'한 그릇의 양 '+u.id);
          check(!!b?.guard===guard.includes(u.id),'방어 '+u.id);
          check((b?.clean!=null)===clear.includes(u.id),'정화 '+u.id);
        }
        check(draw(0)!==cut,'밥상 '+n);
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(cut)check(!draw(1)&&!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
        if(mode==='healthy')check(!draw(1)&&!Object.keys(healed).length,'가득 찬 체력');
        if(mode==='strong')check(!guard.includes(guest.id),'강한 방어 유지');
      }
      step(first);
      check(n===1&&a.loc.s===(enemy?-1:1),'첫 박자와 방향');
      check(guard.length===(aw&&mode!=='healthy'?mode==='strong'?2:3:0),'방어 받은 수');
      check(clear.length===(mode==='dirty'?2:0),'정화 받은 수');
      if(mode!=='healthy')check(draw(1)&&!!healed[guest.id],'밥그릇');
      if(mode==='threshold')check((healed[guest.id].hp>healed[other.id].hp)===aw,'35% 우선');
      for(let i=0;i<472;i++){
        if(mode==='cancel')hero.dead=true;
        if(mode==='move'&&!i){
          draw(1);const before=cv.toDataURL();
          sim.moveTo(guest,1,1);v.vu[guest.id].x=1;v.vu[guest.id].y=1;
          draw(1);check(cv.toDataURL()!==before,'이동한 동료');
        }
        const dt=mode==='batch'&&!i?2:1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const evs=sim.drain();v.skClock();v.handle(evs);v.skFrame(dt);
        if(evs.length)step(evs);
        if(cut&&i===80)check(!draw(0)&&!draw(1)&&!draw(2),'중단 뒤 잔상');
        if(mode==='calm'&&i===5){
          draw(0);const frozen=cv.toDataURL();v.gclk+=.09;
          draw(0);check(frozen===cv.toDataURL(),'동작 줄이기');v.gclk-=.09;
        }
        if(mode==='full'&&i===145&&aw){
          draw(1);const before=cv.toDataURL();
          delete guest.buffs.def;draw(1);
          check(before!==cv.toDataURL(),'방어 해제');
        }
        if(mode==='full'&&i===307)check(draw(2)===aw,'후식 홍시');
      }
      check(cut===(mode==='cancel')&&finished!==cut&&n===(cut?1:pulses.length),'마지막 박자');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','strong','healthy','threshold','dirty','move','outside'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===7&&!report.errors&&report.same,'두 술·다섯 칸·회복·정화·방어·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('janggeum');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,8,12,15,20,25,30,38]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('janggeum'+i);
    if(i===5)L.assert(data.lines[0]==='3명 회복'&&data.lines[1]==='3명 회복 · 3명 방어 강화','도감 첫 박자');
    if(i===25)L.assert(data.lines[0]==='3명 회복 · 2회'&&data.lines[1]==='3명 회복 · 5회 · 3명 방어 강화','도감 최대 체력과 회복 합산');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
