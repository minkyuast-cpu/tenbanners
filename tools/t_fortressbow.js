// 성벽에서 날아간 한 발은 살아 있는 목표를 따라간다. 표식과 공격 약화, 함께 받은 방어는 사건마다 따진다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'arc',hero:'yangmanchun'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(aw,mode,enemy,inherit){
      const base=D.wiUlt('yangmanchun',aw),key=inherit?D.ascUltSk(base):base;
      const sm=D.skillSample('arc',D.WI.yangmanchun,key,true),sim=sm.sim,hero=sim.byId[sim.heroId];
      const foes=sim.live('enemy'),friends=sim.live('ally').filter(w=>w!==hero);
      const target=foes[0],stop=aw?.98:.41;
      if(mode==='immune')target.fx={immune:{mark:true}};
      if(mode==='boss')target.role='boss';
      if(mode==='dodge'){sim._wOn=1;target._wDg={n:1,t:8,ctr:0};}
      if(mode==='strong')friends[0].buffs.def={p:99,t:20};
      if(mode==='west')sim.moveTo(target,0,4);
      if(mode==='north')sim.moveTo(target,3,1);
      if(mode==='near')sim.moveTo(target,4,4);
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      target.gauge=mode==='empty'?0:75;
      const v=new D.View(cv);
      v.setScene(sim,{rows:sm.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      hero.busy=0;
      if(!sm.cast())throw Error('첫 시전 '+key);
      const first=sim.drain(),cast=first.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(first);
      const a=v.skSeq[cast.qid].fort,prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      function draw(kind){
        g.clearRect(0,0,192,160);
        for(const f of v.skfx)if(f.a===a&&f.k==='ansi_'+kind)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v);
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        return g.getImageData(0,0,192,160).data.some(x=>x!==0);
      }
      check(a.tid===target.id&&a.stop===stop,'조준과 시각');
      const cancel=mode==='cancel'||mode==='lost';
      let n=0,actual=0,cut=false,elapsed=0,moved=false,seen=false;
      for(let i=0;i<360;i++){
        if(!moved&&sim.t>=stop*.54){
          moved=true;
          if(mode==='move'){
            for(const [u,x,y] of [[target,9,1],[friends[1],7,7]]){
              sim.moveTo(u,x,y);v.vu[u.id]=v.mkVu(u,true);
            }
          }
          if(mode==='cancel')hero.dead=true;
          if(mode==='lost')target.dead=true;
        }
        const d=mode==='batch'&&!i?1.2:1/120;
        sim.t+=d;v.time+=d;sim.seqTick(d);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(d);
        if(events.some(e=>e.t==='seqEnd'&&e.cancel))cut=true;
        if(cut&&!seen){
          check(!v.scenes.length&&!v.ultDim&&a.cancel&&!draw('bow')&&!draw('sign'),'중단 뒤 화살');
          seen=true;
        }
        const hit=events.find(e=>e.t==='beat'&&e.sk===key);
        actual+=events.filter(e=>e.t==='hit'&&e.by===hero.id).length;
        if(!cut&&!hit&&!a.fin&&i===25){
          check(!a.flags.length&&!a.loss&&!a.struck&&!a.marked&&!draw('sign')&&draw('bow'),'시위에 걸린 화살');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        }
        if(hit){
          n++;
          if(mode!=='batch')check(Math.abs(sim.t-stop)<.009,'명중 시각 '+sim.t);
          check(a.n===1&&a.fin&&a.tid===target.id&&a.tx===target.x&&a.ty===target.y,'움직인 적');
          const buffs=events.filter(e=>e.t==='buff'&&e.s==='def');
          check(a.flags.map(e=>e.id).join()===buffs.map(e=>e.id).join(),'방어 대상');
          check(a.flags.length===(aw?(mode==='strong'||mode==='move'?2:3):0),'성가퀴 수 '+a.flags.length);
          for(const b of a.flags)check(b.b===sim.byId[b.id].buffs.def&&b.b.p===20&&b.b.t===12,'방어값');
          check(a.marked===(mode!=='immune')&&a.marked===events.some(e=>e.t==='status'&&e.s==='mark'),'표식');
          const weak=events.find(e=>e.t==='buff'&&e.s==='atk'&&e.id===target.id);
          const loss=events.find(e=>e.t==='gauge'&&e.by===hero.id&&e.id===target.id);
          check(a.weaken===-weak.p&&a.loss===(loss?-loss.v:0),'공격과 게이지 감소');
          check(a.loss===(mode==='empty'?0:(aw?50:40)/(mode==='boss'?2:1)),'게이지 수치');
          check(a.struck===(mode!=='dodge')&&draw('sign')&&draw('bow'),'화살 한 발');
          if(mode==='full'&&!inherit)samples.add(cv.toDataURL());
        }
        elapsed+=v.gdt;if(elapsed>2.61)break;
      }
      check(cut===cancel&&a.fin!==cut&&a.n===n&&n===(cut?0:1),'마지막');
      check(actual===(cut||mode==='dodge'?0:1),'실제 타수 '+actual);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===a)&&!v.scenes.length,'여운 종료');
      counts[mode]=(counts[mode]||0)+1;
    }
    for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel','batch','move','strong','west','north','near','immune','boss','empty','lost','dodge'])run(aw,mode,false,false);
      for(const enemy of [false,true])run(aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,12),counts,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===4&&!report.errors&&report.same,'조준·이동·중단·절약·표식과 방어');
  await p.evaluate(()=>{DS.skillPair('yangmanchun');document.querySelector('.sg-pair [data-hold]').click();});
  await L.sleep(360);
  let prev=0;
  for(const i of [7,8,9,12,14,15,16,18,21]){
    const data=await p.evaluate(n=>{
      const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
      for(let j=0;j<n;j++)step.click();
      return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
        ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
    },i-prev);
    prev=i;L.assert(data.ok,'세로 구도 '+i);await shot('yangmanchun'+i);
    if(i===16)L.assert(data.lines.every(x=>x.includes('1명 명중')&&x.includes('1명 표식')),'도감과 판정');
  }
  await p.locator('.sg-pair [data-close]').tap();
};
