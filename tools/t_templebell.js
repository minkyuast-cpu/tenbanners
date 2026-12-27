// 서산대사. 세 칸 밖, 두 칸 밖, 중간에 떠난 사람의 회복과 두 가호를 따로 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'cle',hero:'seosan'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('seosan',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('cle',D.WI.seosan,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),friends=sim.live('ally').filter(u=>u!==hero),guest=friends[0];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='strong')for(const k of ['def','ctr'])guest.buffs[k]={p:999,t:10};
      if(mode==='edge')sim.moveTo(guest,2,4);
      if(mode==='outside')sim.moveTo(guest,1,4);
      if(mode==='fullHP')for(const u of friends)u.hp=u.mhp;
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].bell,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,moved=false,actual=0;
      const got={heals:[],def:[],ctr:[]};
      function draw(){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,88,72);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last)finished=true;
            if(mode!=='batch')check(Math.abs(sim.t-(e.last?(aw?.44:.23):0))<.009,'강화 시각 '+sim.t);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='ctr'&&e.id===hero.id)actual++;
          if(e.t==='heal'&&e.v>0&&!e.drain)got.heals.push(e.id);
          if(e.t==='buff'&&got[e.s])got[e.s].push(e.id);
        }
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        for(const key of ['def','ctr','heals']){
          check(a[key].map(w=>w.id).join()===got[key].join(),'강화 명단 '+key);
          if(mode==='strong'&&key!=='heals')check(!got[key].includes(guest.id),'강한 강화 유지 '+key);
        }
        check(draw()!==cut,'풍경과 산문 '+n);
        if(cut)check(!v.scenes.length&&!v.ultDim,'중단 뒤 잔상');
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(!finished){
          check(!got[aw?'def':'ctr'].length,'다음 강화 미리 표시');
          check(!!got.heals.length===(aw&&mode!=='fullHP'),'첫 회복');
        }
        if(moved&&finished)check(!got[aw?'def':'ctr'].includes(guest.id),'진 밖으로 이동');
      }
      step(first);
      check(n===1&&got[aw?'ctr':'def'].length===(['strong','edge','outside'].includes(mode)?2:3),'첫 판정');
      if(mode==='full'){
        const sign=enemy?-1:1;
        check(a.sign===sign,'방향');
        const pixels=g.getImageData(enemy?0:125,17,48,100).data;
        check(pixels.filter(v=>v!==0).length>300,'빈 쪽으로 이동');
      }
      let elapsed=0;
      for(let i=0;i<336;i++){
        if(mode==='cancel')hero.dead=true;
        if(mode==='move'&&!moved){
          moved=true;sim.moveTo(guest,1,1);v.vu[guest.id].x=1;v.vu[guest.id].y=1;
        }
        const d=mode==='batch'&&!i?1.3:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        if(mode==='counter'&&(i===6||i===72))sim.hurt(hero,10,foes[0],{type:'phys'});
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.length)step(events);
        if(mode==='counter'&&(i===6||i===72)){
          check(actual===(i===6?0:1)+Number(aw),'되치기 시각 '+i);
          if(actual){
            const w=v.vu[hero.id],old=w.lunge,withPoint=cv.toDataURL();
            w.lunge=null;draw();w.lunge=old;
            check(withPoint!==cv.toDataURL(),'되치기 매듭');
          }
        }
        if(cut&&i===80)check(!draw(),'중단 뒤 잔상');
        if(aw&&['auto','lite','calm'].includes(mode)&&i===132){
          draw();
          // 문 안의 분홍 연등은 절약 중에도 위로 뜨고, 동작 줄이기에서는 그대로 둔다.
          const lit=g.getImageData(140,48,24,17).data;
          let petals=0;
          for(let j=0;j<lit.length;j+=4)if(lit[j]>235&&lit[j+1]<170&&lit[j+2]>140)petals++;
          check((petals>0)===(mode!=='calm'),'작은 연등');
        }
        if(mode==='full'&&i===94){
          draw();const active=cv.toDataURL();delete guest.buffs.def;
          draw();check(active!==cv.toDataURL(),'사라진 방어');
          g.clearRect(0,0,192,160);
          D.ultMotion.draw(v,g,0);
          check(g.getImageData(0,0,192,160).data.some(v=>v!==0)===aw,'연등 마무리');
        }
        elapsed+=v.gdt;
        if(elapsed>2.55)break;
      }
      if(!cut){
        const healed=mode!=='fullHP'&&mode!=='outside'&&(aw||!['edge','move'].includes(mode));
        check(got.heals.includes(guest.id)===healed,'회복 거리');
        if(mode==='edge'||mode==='outside')check(!got.def.includes(guest.id)&&!got.ctr.includes(guest.id),'가호 거리');
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','strong','counter','move','edge','outside','fullHP'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&report.same,'풍경과 산문·강화 순서·거리·되치기·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('seosan');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,7,9,11,14,17]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('seosan'+i);
    if(i===5)L.assert(data.lines[0]==='3명 방어 강화'&&data.lines[1]==='2명 회복','도감 첫 박자');
    if(i===17)L.assert(data.lines.every(x=>x==='2명 회복 · 3명 방어 강화'),'도감 두 번째 박자');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
