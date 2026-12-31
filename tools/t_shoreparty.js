// 상륙한 사람과 방어를 새로 받은 사람은 다를 수 있다. 물가, 빈자리, 더 강한 방어까지 대조한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mar',hero:'wanggeon'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    // 한 번 구운 돛·뱃전·닻은 화면에 찍은 좌표에서만 잰다. 각성 뒷동작까지 더해 그리는 경로를 센다.
    const M=D.ultMotion,begin=g.beginPath.bind(g),paint=g.drawImage.bind(g);
    let paths=0,peak=0,prow,plank,flags=0,checked=0;
    g.beginPath=function(){paths++;begin();};
    g.drawImage=function(img,x,y,w,h){
      if(w===82&&h===51)prow=g.getTransform();
      if(w===18&&h===27)plank=g.getTransform();
      if(w===25&&h===27)flags++;
      paint(img,x,y,w,h);
    };
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('wanggeon',aw),key=inherit?D.ascUltSk(base):base;
      const sm=D.skillSample('mar',D.WI.wanggeon,key,true),sim=sm.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),friends=sim.live('ally').filter(w=>w!==hero);
      const dest=mode==='edge'?[0,4]:mode==='slope'?[2,1]:[6,4],turn=dest[0]!==6;
      if(turn)sim.moveTo(foes[0],...dest);
      if(mode==='wet'){
        sim.kind[hero.y*sim.w+hero.x-2]='water';
        for(let i=0;i<3;i++)sim.add({...D.standHeroSpec('inf',1),id:'escort'+i,side:'ally',x:1,y:i+2});
      }
      if(mode==='strong'){
        hero.buffs.def={p:99,t:20};friends[0].buffs.def={p:99,t:20};
      }
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      foes[0].gauge=17;foes[2].gauge=0;
      const v=new D.View(cv);
      v.setScene(sim,{rows:sm.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!(turn?sim.cast(hero,key,{x:dest[0],y:dest[1]},true):sm.cast()))throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].shore,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(kind){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a&&f.k==='wanggeon_'+kind)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      function frame(){
        paths=flags=0;prow=plank=null;
        for(const f of v.skfx)if(f.a===a)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        M.draw(v,g,0);M.draw(v,g,1);
        peak=Math.max(peak,paths);
        check(paths<=40,'닻과 배 경로 수 '+paths);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'끝동작 그림 상태');
      }
      function ended(){
        for(const result of ['win','lose']){
          sim.result=result;
          check(!draw('guard')&&!draw('harbor'),'승패 뒤 잔상 '+result);
          frame();check(!paths&&!prow,'승패 뒤 닻 '+result);checked++;
        }
        sim.result=null;
      }
      check(a.x===hero.x&&a.y===hero.y&&a.tx===dest[0]&&a.ty===dest[1],'겨눈 칸 '+a.tx+','+a.ty);
      check(!draw('guard')&&!a.flags.length&&!a.moves.length&&draw('harbor'),'상륙 전');
      if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
      frame();
      const before=prow;
      check(before&&plank&&plank.d>0,'돛과 닫힌 널판');
      ended();
      if(mode==='cancel')hero.dead=true;
      if(mode==='blocked')sim.block=new Array(sim.w*sim.h).fill(1);
      if(mode==='move'){
        sim.moveTo(foes[0],8,1);sim.moveTo(friends[0],9,7);
        for(const u of [foes[0],friends[0]])v.vu[u.id]=v.mkVu(u,true);
      }
      const start=Object.fromEntries(sim.units.map(u=>[u.id,[u.x,u.y]]));
      let n=0,actual=0,cut=false,elapsed=0;
      for(let i=0;i<320;i++){
        const d=mode==='batch'&&!i?1.1:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();
        // 같은 프레임에 방어가 똑같은 수치로 다시 걸리면 뒤의 것만 유효하다.
        if(mode==='replaced'&&events.some(e=>e.t==='beat')){
          hero.buffs.def={...hero.buffs.def};
          events.push({t:'buff',s:'def',id:hero.id,p:hero.buffs.def.p});
        }
        v.skClock();v.handle(events);v.skFrame(d);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        if(cut)check(!v.scenes.length&&!v.ultDim&&a.cancel,'중단 뒤 여운');
        frame();
        if(cut)check(!prow&&!paths&&!v.vu[hero.id].skp&&!v.vu[hero.id].cast,'중단 뒤 자세와 닻');
        const hit=events.find(e=>e.t==='beat'&&e.sk===key);
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        if(hit){
          n++;
          check(prow&&prow.a>.8&&flags===(aw?3:0),'뱃머리 규모와 세 깃발');
          if(!turn&&prow)check(v.calmN?prow.e===before.e:prow.e>before.e+26&&prow.a>1.5*before.a,'상륙선 돌진');
          ended();
          if(mode!=='batch')check(Math.abs(sim.t-(aw?.42:.14))<.009,'상륙 시각 '+sim.t);
          const jumps=events.filter(e=>e.t==='leap');
          const buffs=events.filter(e=>e.t==='buff'&&e.s==='def'&&(mode!=='replaced'||e.id!==hero.id));
          if(mode==='replaced')check(!v.vu[hero.id].plate,'같은 묶음에서 바뀐 방어');
          const mark=events.find(e=>e.t==='wiMark'&&e.k==='gather');
          const allies=mode==='wet'?(aw?4:3):mode==='blocked'?0:mode==='move'?1:aw?2:1;
          check(mark&&mark.ids.length===1+allies,'함께 내린 수 '+(mark&&mark.ids.length));
          check(a.moves.map(e=>e.id).join()===jumps.map(e=>e.id).join(),'상륙정 명단');
          for(const e of jumps){
            const m=a.moves.find(z=>z.id===e.id),s=start[e.id];
            check(m&&m.x===s[0]&&m.y===s[1]&&m.tx===e.x&&m.ty===e.y,'물길 '+e.id);
          }
          check(a.flags.map(e=>e.id).join()===buffs.map(e=>e.id).join(),'방어 명단');
          for(const b of a.flags)check(b.b===sim.byId[b.id].buffs.def&&b.p===(aw?40:30)&&b.b.t===(aw?14:12),'방어 값');
          for(const b of a.flags){
            const r=M.worn(v,v.vu[b.id],'plate');
            check(r&&r.a===a&&r.buff===b.b,'방어와 방패 연결 '+b.id);
          }
          if(mode==='strong')check(!a.flags.some(e=>e.id===hero.id||e.id===friends[0].id),'더 강한 방어 유지');
          if(mode==='blocked')check(!a.moves.length&&a.flags.length===1,'빈칸이 없는 상륙');
          if(mode==='move')check(!a.moves.some(e=>e.id===friends[0].id),'멀어진 동료');
          check(a.hits.map(e=>e.id).join()===hit.ids.join(),'적 명단');
          for(const h of a.hits){
            const loss=events.find(e=>e.t==='gauge'&&e.by===hero.id&&e.id===h.id);
            check(h.loss===(loss?-loss.v:0),'게이지 감소 '+h.id);
          }
          check(draw('guard')===!!buffs.length&&draw('harbor'),'상륙 그림');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        }
        if(a.fin&&i===76&&mode!=='batch'){
          check(plank&&plank.d<0&&Math.abs(plank.e-25*plank.c-(a.tx*16+8))<1,'겨눈 칸으로 내린 널판');
          ended();
        }
        if(i===90&&cut)check(!draw('guard')&&!draw('harbor'),'중단 뒤 배');
        elapsed+=v.gdt;if(elapsed>2.45)break;
      }
      check(cut===(mode==='cancel')&&a.fin!==cut&&a.n===n&&n===(cut?0:1),'마지막');
      check(actual===(cut?0:turn||mode==='move'?1:2),'실제 타수 '+actual);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      if(!cut&&a.flags.length){
        const b=a.flags[0],w=v.vu[b.id];
        function area(pose){
          g.clearRect(0,0,192,160);
          const r=M.worn(v,w,'plate');
          if(r)M.dress(g,r,w,v,90,80,true,null,pose,0,2);
          const data=g.getImageData(0,0,192,160).data;
          let count=0;for(let i=3;i<data.length;i+=4)if(data[i])count++;
          return count;
        }
        const rest=area(),hit=area('hit');
        check(rest>0&&(v.calmN?hit===rest:hit>rest),'맞을 때 방패 '+rest+' '+hit);
        w.u.veil=1;check(!area(),'숨었을 때 방패');w.u.veil=0;
        check(area()===rest,'다시 보이는 방패');
        if(mode==='lite')b.b.t=0;
        else if(mode==='full')sim.result=enemy?'lose':'win';
        else w.u.buffs.def={...b.b};
        check(!area()&&!w.plate,'방어가 끝난 뒤 방패');
      }
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','move','strong','replaced','wet','blocked','edge','slope'])run(aw,mode,false,false);
      for(const enemy of [false,true])for(const mode of ['full','lite','calm','cancel'])run(aw,mode,enemy,true);
    }
    return {bad:bad.slice(0,12),counts,frames:samples.size,peak,checked,errors:D.skfx.stat.err,over:D.skfx.stat.over,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&report.checked>0&&!report.over&&!report.errors&&report.same,'상륙·이동·중단·절약·방어와 게이지');
  await p.evaluate(()=>{DS.skillPair('wanggeon');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,6,8,9,11,14,17,20]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('wanggeon'+i);
    if(i===14)L.assert(data.lines[0].includes('2명 방어 강화')&&data.lines[1].includes('3명 방어 강화')&&
      data.lines.every(x=>x.includes('2명 명중')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
