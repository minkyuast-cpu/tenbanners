// 계백. 두 칸에는 한 번, 세 칸 밖에는 두 번. 같은 박자의 두 칼과 보호막, 공격 강화, 취소를 각각 본다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'inf',hero:'gyebaek'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},frames=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('gyebaek',aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample('inf',D.WI.gyebaek,key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      const team=sim.live('ally'),foes=sim.live('enemy'),target=foes[0];
      if(enemy){sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;}
      if(mode!=='near'){
        sim.moveTo(team[1],3,3);sim.moveTo(team[2],3,5);
      }
      for(const u of foes)u.hp=u.mhp=50000;
      if(mode==='strong')hero.buffs.atk={p:88,t:12};
      if(mode==='fatal')target.hp=1;
      if(mode==='shield')target.buffs.shd={p:9999,t:5};
      if(mode==='inv')target._invT=2;
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].stand,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(layer){
        g.clearRect(0,0,192,160);
        if(layer===2)D.ultMotion.draw(v,g,0);
        else for(const f of v.skfx)if(f.a===a&&f.L===layer)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      check(!a.fin&&!a.back&&draw(0)&&!draw(1)&&!draw(2),'칼집');
      check(a.s===(enemy?-1:1),'방향');
      if(mode==='full'&&!inherit){draw(0);frames.add(cv.toDataURL());}
      if(mode==='leave')sim.moveTo(target,8,3);
      if(mode==='cancel')hero.dead=true;
      let seen=0;
      for(let i=0;i<325;i++){
        const dt=1/120;
        sim.t+=dt;v.time+=dt;sim.seqTick(dt);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(dt);
        const beat=events.find(e=>e.t==='beat'&&e.sk===key);
        if(beat){
          seen++;
          check(a.fin&&!a.cancel&&Math.abs(sim.t-(aw?.62:.09))<.009,'베는 시각');
          const more=events.find(e=>e.t==='wiMore'&&e.k==='alone');
          check(a.back===(more?.n||0)&&!!more===(mode!=='near'),'되베기');
          check(!!a.atk===(mode!=='strong')&&(!a.atk||a.atk.p===(aw?35:25)&&a.atk.t===(aw?14:12)),'공격 강화');
          for(const u of foes){
            const mark=a.marks[u.id],hits=events.filter(e=>e.t==='hit'&&e.by===hero.id&&e.id===u.id);
            const blocked=events.filter(e=>e.t==='shd'&&e.id===u.id).reduce((n,e)=>n+e.v,0);
            check((mark?.n||0)===hits.length&&(mark?.blocked||0)===blocked,'피해와 막은 양 '+u.id);
          }
          const t=a.marks[target.id];
          if(mode==='leave'||mode==='inv')check(!t,'벗어남 또는 무적');
          else if(mode==='shield')check(!t.n&&t.blocked>0,'보호막');
          else check(t.n===(mode==='near'||mode==='fatal'?1:2),'실제 횟수');
          check(draw(0)&&draw(1)&&!draw(2),'적중 표시');
          if(mode==='full'&&!inherit){draw(0);frames.add(cv.toDataURL());}
          if(mode==='calm'){
            draw(0);const still=cv.toDataURL();v.gclk+=.1;draw(0);
            check(still===cv.toDataURL(),'동작 줄이기');v.gclk-=.1;
          }
        }
        if(mode==='cancel'&&!i)check(a.cancel&&!draw(0)&&!draw(1)&&!v.ultDim&&!v.vu[hero.id].cast&&!v.scenes.length,'취소');
        if(mode==='full'&&Math.abs(sim.t-a.wind-.51)<.004){
          check(draw(1),'공격 가호');delete hero.buffs.atk;check(!draw(1),'가호 해제');
        }
        if(i===172)check(draw(2)===(aw&&mode!=='cancel'&&!v.lite&&!v.calmN),'여운');
      }
      check(seen===(mode==='cancel'?0:1),'박자 수');
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'장면 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','near','strong','fatal','shield','inv','leave'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),counts,frames:frames.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&report.same,'계백의 칼집·되베기·공격·중단·절약·양쪽 계승');
  await p.evaluate(()=>{DS.skillPair('gyebaek');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [5,6,9,12,15,19,26]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('gyebaek'+i);
    if(i===6)L.assert(data.lines[0]==='3명 명중 · 1명 공격 강화'&&!data.lines[1].includes('명중'),'속공과 모으기');
    if(i===12)L.assert(data.lines.every(x=>x==='3명 명중 · 1명 공격 강화'),'근처 아군이 있을 때 한 번');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
