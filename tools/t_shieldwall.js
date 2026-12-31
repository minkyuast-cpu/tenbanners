// 방패와 되치기가 서로 다른 때에 걸린다. 두 번째 판정은 그때 진 안에 남아 있는 아군을 따른다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'pike',hero:'leonidas'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    const M=D.ultMotion,begin=g.beginPath.bind(g),image=g.drawImage.bind(g);
    let paths=0,peak=0,cliffs,arrows;
    const shields=[],spears=[];
    g.beginPath=function(){paths++;begin();};
    g.drawImage=function(img,x,y,w,h){
      if(w===30&&h===30)shields.push(g.getTransform());
      if(w===12&&h===54)spears.push(g.getTransform());
      if(w>=300)cliffs++;
      if(w===27&&h===10)arrows++;
      image(img,x,y,w,h);
    };
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('leonidas',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('pike',D.WI.leonidas,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),friends=sim.live('ally').filter(u=>u!==hero),guest=friends[0];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      if(mode==='strong')for(const k of ['atk','def','ctr'])guest.buffs[k]={p:999,t:10};
      if(mode==='move')sim.moveTo(foes[0],8,5);
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].shieldWall,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,finished=false,moved=false,actual=0;
      const got={atk:[],def:[],ctr:[]},called=[];
      function draw(all){
        paths=cliffs=arrows=shields.length=spears.length=0;
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,88,72);
        if(all)M.draw(v,g,0);
        peak=Math.max(paths,peak);
        check(paths<=40,'주 화면 경로 '+paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(e.last)finished=true;
            if(mode!=='batch')check(Math.abs(sim.t-(e.last?(aw?.28:.17):0))<.009,'강화 시각 '+sim.t);
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(e.t==='ctr'&&e.id===hero.id)actual++;
          if(e.t==='taunt'&&e.id===hero.id&&!e.g)called.push(...e.ids);
          if(e.t==='buff'&&got[e.s])got[e.s].push(e.id);
        }
        check(a.n===n&&a.fin===finished&&a.cancel===cut,'순서 '+n);
        check(a.foes.join()===called.join(),'도발 명단');
        for(const key of ['def','ctr','atk']){
          check(a[key].map(w=>w.id).join()===got[key].join(),'강화 명단 '+key);
          if(mode==='strong')check(!got[key].includes(guest.id),'강한 강화 유지 '+key);
        }
        check(draw()!==cut,'방패와 창 '+n);
        if(cut)check(!v.scenes.length&&!v.ultDim&&!v.vu[hero.id].skp&&!v.vu[hero.id].cast,'중단 뒤 잔상');
        else{
          check(shields.length===(got.def.length?(aw?7:5):0),'방패 순서');
          check(!!spears.length===!!got.ctr.length,'창 순서');
          check(cliffs===(aw?0:2),'협곡 양쪽 절벽');
        }
        if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        if(!finished){
          check(!got[aw?'def':'ctr'].length,'다음 강화 미리 표시');
          check(!!called.length===!aw,'첫 도발');
        }
        if(moved&&finished)check(!got[aw?'def':'ctr'].includes(guest.id),'진 밖으로 이동');
      }
      step(first);
      check(n===1&&got[aw?'ctr':'def'].length===(mode==='strong'?2:3),'첫 판정');
      check(got.atk.length===(aw?got.ctr.length:0),'공격 강화');
      let elapsed=0,front;
      function gear(w,slot,pose){
        const r=M.worn(v,w,slot);
        g.clearRect(0,0,192,160);
        if(r)M.dress(g,r,w,v,96,80,true,null,pose,0,2);
        const data=g.getImageData(0,0,192,160).data;
        let n=0;for(let i=3;i<data.length;i+=4)if(data[i])n++;
        return n;
      }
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
            check(withPoint!==cv.toDataURL(),'되치기 창끝');
          }
        }
        if(cut&&i===80)check(!draw(true),'중단 뒤 잔상');
        if(!cut&&mode!=='batch'&&[11,84,139,177].includes(i)){
          check(draw(true),'방진 유지 '+i);
          if(i===84||i===139){
            const right=(enemy?-1:1),x=Math.max(...shields.map(t=>(t.e-88)*right));
            if(i===84){
              check(arrows>0===!v.calmN,'화살 비');
              check(shields.some(t=>(t.e-88)*right<0)===aw,'양쪽 방진');
              front=x;
            }else check(v.calmN?front===x:x>front+4,'한 걸음 전진 '+front+' '+x);
          }
          for(const result of ['win','lose']){
            sim.result=result;check(!draw(true),result+' 뒤 잔상 '+i);
          }
          sim.result=null;
        }
        elapsed+=v.gdt;
        if(elapsed>2.55)break;
      }
      check(cut===(mode==='cancel')&&finished!==cut,'마지막');
      check(n===(cut?1:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      const w=v.vu[hero.id];
      if(!cut){
        const hold=gear(w,'plate'),block=gear(w,'plate','hit');
        check(hold>0&&(v.calmN?block===hold:block>hold),'방패를 들어 막기');
        check(!!gear(w,'rally')===aw,'각성 망토');
        check(!gear(w,'attire'),'되치기 대기');
        if(mode==='counter'){
          sim.hurt(hero,10,foes[0],{type:'phys'});
          const ev=sim.drain();v.handle(ev);
          check(ev.some(e=>e.t==='ctr'&&e.id===hero.id)&&gear(w,'attire')>0,'방진 이후 반격');
          check(w.attire.riposte.dx===v.vu[foes[0].id].x-w.x,'반격 상대');
        }
        hero.buffs.ctr={...hero.buffs.ctr};
        check(!M.worn(v,w)&&gear(w,'plate')===hold,'동일 강화 교체');
        hero.buffs.def.t=0;
        check(!gear(w,'plate'),'방어 만료');
        sim.result=enemy?'lose':'win';
        check(!gear(w,'rally')&&!gear(v.vu[friends[1].id],'plate'),'승패 뒤 강화');
      }
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','strong','counter','move'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),peak,over:D.skfx.stat.over,counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&!report.over&&report.same,'방패와 되치기·중단·절약·이동과 강화 대상');
  await p.evaluate(()=>{DS.skillPair('leonidas');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,6,8,10,13,16]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('leonidas'+i);
    if(i===16)L.assert(data.lines[0].includes('3명 방어 강화')&&data.lines[1].includes('3명 공격 강화'),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
