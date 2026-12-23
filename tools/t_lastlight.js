// 같은 자리에서 가까운 적과 먼 적을 각각 한 번씩 누른다. 대화 상대가 바뀌는 경우까지.
'use strict';
module.exports = async function (p,shot,L) {
  const aid=process.env.DUET_AID==='1';
  const A=L.assert, ev=(f,a)=>p.evaluate(f,a), wait=L.sleep;
  const tap=async sel=>{
    const el=p.locator(sel).first(), opt={timeout:9000};
    if(await ev(()=>navigator.maxTouchPoints)) await el.tap(opt); else await el.click(opt);
    await wait(340);
  };
  await L.newGame(p,{cls:'mag',hero:'sejong'}); await L.closeAll(p);
  const members=await ev(()=>{
    const g=DS.G,s=g.save;
    for (const wi of ['jumong','heojun']) DS.recruitHero(s,null,{wi});
    DS.wiSync(s); DS.rebuildParty(); s.opt.hunt=false; s.opt.cine='off'; s.cleared[1]=1;
    DS.startScenario(DS.scn(1)); g.pause=true;
    return g.sim.cmds().map(u=>DS.wiOf(DS.bearer(s,s.chars[u.ch],1)));
  });
  A(members.join()==='sejong,jumong,heojun','출전 셋 '+members);
  await wait(1600); await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.sim,[a,b,c]=s.cmds();
    s.live('enemy').forEach((v,i)=>{ v.aggro=i<=1; v.veil=!v.aggro; if(i<=1){v.hp=v.mhp=10000; v.st={};} });
    const [v,w]=s.foes(b),units=[a,b,c,v,w],loc=[[0,0],[-1,0],[-1,1],[1,0],[3,0]];
    for(let y=5;y<s.h-4;y++) for(let x=3;x<s.w-4;x++) {
      if(loc.every(([i,j])=>s.pass('foot',x+i,y+j)&&!s.at(x+i,y+j))) {
        units.forEach((u,k)=>s.moveTo(u,x+loc[k][0],y+loc[k][1]));
        s.units.forEach(u=>g.view.vu[u.id]=g.view.mkVu(u,true));
        g.view.snap=true; a.auto=false; b.auto=true; b.skills=[]; s.t=1;
        DS.renderActs(); DS.reelFrame(s,s.drain()); return;
      }
    }
    throw Error('자리가 없다');
  });
  await wait(560);
  await ev(()=>{DS.G.save.opt.cine='full';});
  for(const pick of aid ? [1] : [0,1]) {
    const xy=await ev(i=>{
      const g=DS.G,s=g.sim,[a,b]=s.cmds(),v=s.foes(b)[i];
      for(const u of [a,b]) { u.gauge=100; u.order=null; u.busy=0; u.casting=null; u.cd={}; }
      const rect=g.view.cv.getBoundingClientRect(),q=g.view.screenOf(v.x,v.y);
      return [Math.round(rect.left+q.x),Math.round(rect.top+q.y)];
    },pick);
    if(await ev(()=>navigator.maxTouchPoints)) await p.touchscreen.tap(...xy); else await p.mouse.click(...xy);
    await wait(250);
    const report=await ev(([i,heal])=>{
      const g=DS.G,s=g.sim,[a,b]=s.cmds(),foes=s.foes(b),v=foes[i],old=s.pickTarget(b,foes);
      if(!a.order || a.order.tid!==v.id) return ['명령',a.order,v.id,g.sel,s.t];
      s.t+=2.5; s.runOrder(a); DS.reelFrame(s,s.drain());
      if (!s.duet.open) return ['신호',s.duet.call,a.order,a.gauge,DS.fpDist(a,v)];
      if(heal) {
        const c=s.cmds()[2],hp=a.hp=Math.floor(a.mhp*0.25);
        c.skills=['heal']; c.gauge=100; c.mp=c.mmp=60; c.auto=true; c.cd={};
        s.t+=0.6; s.aiCmd(c); const events=s.drain(); DS.reelFrame(s,events);
        const m=s.duet.best;
        return [a.hp>hp,c.gauge===100-s.skCost(c,DS.SKILLS.heal),m&&m.a===c.id,m&&m.b===a.id,
          events.some(e=>e.t==='heal'&&e.id===a.id),m&&m.k];
      }
      const mp=b.mp,x=b.x,y=b.y,charge=s.atkCost(b);
      s.t+=0.6; s.aiCmd(b); const events=s.drain(); DS.reelFrame(s,events);
      const swings=events.filter(e=>e.t==='atk'&&e.id===b.id);
      const m=s.duet.flash;
      return [s.duet.best.id===v.id && old.id===foes[0].id,swings.length===1,swings[0]&&swings[0].tid===v.id,
        b.gauge===100-charge && mp===b.mp && x===b.x && y===b.y, m&&m.k==='call',s.duet.best.k];
    },[pick,aid]);
    A(report.slice(0,5).every(v=>v===true)&&report[5]===(aid?'aid':'call'),'선택 '+pick+' '+JSON.stringify(report));
    await wait(250);
  }
  await ev(()=>{
    const g=DS.G,s=g.sim;
    s.t+=0.4; DS.reelFrame(s,s.drain());
    g.stats.supper=DS.mealOrder(g.save,g.scn,'allout');
    s.t+=3; s.win();
  });
  await p.waitForSelector('.res26 [data-reel]',{timeout:15000}); await ev(()=>DS.xbSkip()); await wait(820);
  const result=await ev(()=>{
    const b=document.querySelector('.res26 [data-reel]'),g=DS.G;
    return [b.innerText,b.querySelectorAll('canvas').length,b.scrollWidth<=b.clientWidth+1 && b.scrollHeight<=b.clientHeight+1 && b.clientHeight>=95,g.save.duetStory,g.sim.duet.best.k];
  });
  A(result[1]===2 && result[2] && result[3].key===(aid?'medicine':'bowking') && result[0].includes(aid?'탕약':'흰 깃'),'표지 '+JSON.stringify(result));
  A(await ev(()=>{
    const btn=document.querySelector('.duet-cut'), dish=btn.parentNode.querySelector('.supper');
    return dish && btn.getBoundingClientRect().bottom<=dish.getBoundingClientRect().top &&
      dish.getBoundingClientRect().bottom<=dish.nextElementSibling.getBoundingClientRect().top;
  }),'표지, 식탁과 보상은 서로 가리지 않는다');
  await shot('together');
  const save=()=>ev(()=>JSON.stringify([DS.G.save.duetStory,DS.G.save.gold,DS.G.sim.t,DS.G.sim.result]));
  const before=await save();
  await tap('.res26 [data-reel]');
  await wait(1000);
  A(await ev(heal=>{
    const scene=document.querySelector('.reel .rl-chapters');
    return scene && (heal ? scene.innerText.includes('놓지 않은 손') && /허준\s+›\s+세종대왕/.test(scene.innerText) : scene.innerText.includes('내 등은 네가') && /세종대왕 \d+\s+›\s+주몽 \d+/.test(scene.innerText)) &&
      scene.scrollWidth<=scene.clientWidth+1 && document.querySelector('.reel .sheet').scrollWidth<=innerWidth+1;
  },aid),'필름의 두 사람');
  await shot('replay'); await tap('.reel [data-close]');
  A(before===await save(),'다시 본 장면에는 보상을 더하지 않는다');
  A(await ev(heal=>{
    const g=DS.G,s=DS.Save.load(),sc=DS.scn(2);
    if(!s || !s.duetStory || !DS.duetGate(s,sc).includes(heal?'세 술':'흰 깃')) return false;
    const ch=s.chars[heal?s.duetStory.a:s.duetStory.b],who=DS.bearer(s,ch,1);
    who.id++; if(DS.duetGate(s,sc)) return false;
    who.id--; s.duetStory.i=999;
    return !DS.Save.read(JSON.stringify(s)).duetStory && !!g.save.duetStory;
  },aid),'저장 복원과 주인 교체, 낡은 대화 번호');
  await L.closeAll(p); await ev(()=>DS.openGate(DS.scn(2))); await wait(520);
  await p.locator('.duet-walk').scrollIntoViewIfNeeded({timeout:5000}); await wait(240);
  A(await ev(heal=>{ const d=document.querySelector('.duet-walk');return d.innerText.includes(heal?'세 술':'앞에 나갔') && d.scrollWidth<=d.clientWidth+1; },aid),'다음 출전 대화');
  await shot('answer');
};
