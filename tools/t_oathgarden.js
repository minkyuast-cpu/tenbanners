// 유비. 첫 회복 두 몫은 한 송이로, 방어만 받은 사람은 금빛 테만 남아야 한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'liubei'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],samples=new Set(),counts={};
    let paths=0,peak=0;
    const startPath=g.beginPath.bind(g),M=D.ultMotion;
    g.beginPath=()=>{paths++;startPath();};
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('liubei',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.liubei,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const friends=sim.live(hero.side);
      friends.forEach(u=>{u.hp=mode==="fullHP"?1500:20;u.mhp=1500;});
      if(mode==='solo'){sim.moveTo(friends[1],1,1);sim.moveTo(friends[2],1,7);}
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      cv.width=192;cv.height=160;
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const a=v.skSeq[cast.qid].oathGarden,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,heals=0,grants=0;
      function draw(layer){
        paths=0;
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        }
        peak=Math.max(paths,peak);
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
          const expected=mode==='fullHP'?[]:hits.flatMap(e=>e.ids);
          if(n===1&&mode!=='fullHP')expected.push(...hits[0].ids);
          check(actual.map(e=>e.id).sort().join()===expected.sort().join(),'회복 '+n);
          const last=mode==='fullHP'?[]:hits[hits.length-1].ids;
          check(a.heals.join()===last.join(),'꽃 '+n);
        }
        grants+=events.filter(e=>e.t==='buff'&&e.s==='def').length;
        check(a.guards.length===grants,'방어 '+n);
        heals+=actual.length;
        check(events.every(e=>e.t!=='buff'||(e.s==='def'&&e.p===(aw?25:15))),'방어 수치');
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'회복 순서 '+n);
        if(hits.length||cut){
          check(draw(0)!==cut,'깃발과 꽃 '+n);
          if(cut)check(!v.scenes.length,'중단 뒤 꽃');
          if(!cut){
            hero.veil=true;check(!draw(0),'숨은 시전자');hero.veil=false;
          }
          // 결과 직후 시계가 멈춰도 문과 꽃이 남으면 안 된다.
          if(!cut)for(const r of ['win','lose']){
            sim.result=r;check(!draw(0),'승패 뒤 남은 그림');sim.result=null;
          }
        }
        if(hits.length&&mode==='full'&&!inherit){
          draw(0);samples.add(cv.toDataURL());
        }
      }
      step(start);
      check(n===1&&grants===3,'첫 회복과 방어');
      check(a.half===(mode==='solo'),'홀로 설 때만 반쯤 펼친 깃발');
      // 같은 세기의 다른 방어로 덮이거나 사라졌을 때 깃자락을 거둔다.
      const ally=friends[1],w=v.vu[ally.id],wear=()=>M.worn(v,w,'plate');
      check(wear()?.buff===ally.buffs.def&&wear()?.a===a,'실제 방어');
      const paint=(pose,step=0)=>{
        g.clearRect(0,0,192,160);
        M.dress(g,wear(),w,v,56,70,true,'',pose,step,3);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'소매 그림 복구');
        return cv.toDataURL();
      };
      const rest=paint('');
      check((rest===paint('hit'))===v.calmN,'방어 자세');
      check((rest===paint('atk'))===v.calmN,'공격 자세');
      check((rest===paint('',1))===v.calmN,'발걸음');
      ally.veil=true;check(!wear(),'은신');ally.veil=false;check(!!wear(),'은신 해제');
      if(mode==='fullHP')ally.buffs.def={...ally.buffs.def};
      if(mode==='lite')ally.buffs.def.t=0;
      if(mode==='auto')delete ally.buffs.def;
      if(['fullHP','lite','auto'].includes(mode))check(!wear(),'교체·만료·해제');
      if(mode==='cancel')hero.dead=true;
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
        if(mode==='full'&&!inherit&&v.skfx.some(f=>f.a===a))draw(0);
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      if(mode==='full'||cut){
        check(!!wear(),'이미 받은 방어');
        sim.result='win';check(!wear(),'종료 뒤 방어');sim.result=null;
      }
      if(mode==='move')check(!wear(),'사망 뒤 방어');
      check(n===(cut?1:aw?3:2),'횟수 '+n);
      check(heals===(mode==='fullHP'?0:6+(n-1)*(mode==='move'?2:3)),'회복 합계');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','move','batch','fullHP','solo'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {peak,bad:bad.slice(0,10),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(report.peak>0&&report.peak<=40&&!report.bad.length&&report.frames===5&&!report.errors&&report.same,'첫 꽃·회복·이동·중단·절약·양쪽 계승·방어 교체·깃폭');
  await p.evaluate(()=>{DS.skillPair('liubei');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,10,13,19,23]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('liubei'+i);
    if(i===23)L.assert(data.lines[0].includes('3회')&&data.lines[1].includes('4회')&&data.lines.every(l=>l.includes('3명 방어 강화')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
};
