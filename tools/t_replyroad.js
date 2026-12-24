'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(fn,a)=>p.evaluate(fn,a),wait=L.sleep,A=L.assert;
  // 같은 전투에서 두 표지 중 하나만 누른다. WAY=river면 오른쪽 여울.
  const bridge=process.env.WAY!=='river', way=bridge?'tow':'cut';
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save; s.opt.hunt=false;s.opt.cine='off';g.quiet=true;DS.enterZone('haemil');
    for(let i=1;i<=7;i++)DS.applyClear(s,DS.scn(i));
    s.chs={k:DS.cycKey(s),3:'a'};s.chars[s.hero].ps.L=49;DS.pSync(s);DS.rebuildParty();DS.ui.closeAll();
    DS.openGate(DS.scn(8));
  });
  await wait(480);await shot('gate');await p.locator('#goScn').tap();await wait(600);
  console.log('intro',await ev(()=>[DS.VERSION,DS.scn(8).name,document.querySelector('.drama .line').textContent]));await shot('intro');
  // 첫 표지를 비교할 때만 시계를 멈춘다. 느린 기기에서 캡처 중 적이 이동하면 같은 칸을 비교할 수 없다.
  await ev(()=>{
    const Orig=DS.Sim;
    DS.Sim=new Proxy(Orig,{construct(S,args){
      DS.Sim=Orig;
      const m=new S({...args[0],seed:37}),update=m.update;
      m.update=function(dt){if(this.t<1)update.call(this,dt);};
      m.resumeWalk=()=>{m.update=update;};
      return m;
    }});
  });
  await L.skipStory(p);
  await p.waitForFunction(()=>DS.G.sim.t>=1 && DS.G.sim.gap?.marks?.list.length>0,null,{timeout:24000});await wait(350);
  const target=await ev(bridge=>{
    const g=DS.G,s=g.sim,w=s.gap.marks.list.find(x=>x.bridge===bridge && x.x===(bridge?4:10));
    const r=g.view.cv.getBoundingClientRect(),pt=g.view.screenOf(w.x,w.signY||w.y),x=pt.x+r.left,y=pt.y+r.top;
    const hit=document.elementFromPoint(x,y);
    return {x,y,top:hit?.tagName,clear:hit===g.view.cv,steps:DS.gapPlan(s,s.byId[g.sel],w).path.length,t:s.t};
  },bridge);
  console.log('target',JSON.stringify(target));await shot('ready');
  A(target.clear,'건너기 표지'); await p.touchscreen.tap(target.x,target.y);
  await p.waitForFunction(()=>DS.G.sim.byId[DS.G.sel].order?.gap||DS.G.sim.gap.rescue,null,{timeout:7000});
  await shot('walk');
  await ev(()=>{const m=DS.G.sim;m.resumeWalk();const orig=m.update;
    m.update=function(){for(let i=0;i<12&&!this.result;i++)orig.call(this,1/30);};});
  await p.waitForFunction(()=>DS.G.sim.gap.rescue,null,{timeout:58000});
  console.log('across',await ev(()=>[DS.G.sim.gap.rescue,DS.G.sim.t]));await shot('across');
  await ev(()=>{DS.G.sim.hunt=DS.G.save.opt.hunt=true;});
  await p.waitForFunction(()=>DS.G.sim.result,null,{timeout:65000});
  A(await ev(()=>DS.G.sim.result==='win'),'전투 승리');await p.waitForSelector('.drama',{timeout:30000});await wait(520);
  const current=()=>ev(()=>{
    const o=document.querySelector('.drama'),line=o.querySelector('.line'),box=line.getBoundingClientRect();
    return {cut:o.querySelector('.dr-view').dataset.cut,t:line.textContent,
      safe:box.top>o.querySelector('.skip').getBoundingClientRect().bottom&&box.bottom<o.querySelector('.dr-meter').getBoundingClientRect().top&&box.left>=0&&box.right<=innerWidth+1};
  });
  const tap=async s=>{await p.locator(s).first().tap({timeout:8000});await wait(460);};
  await shot('win');await tap('.drama .line');
  const seen=await current();console.log(seen);await shot('rescue');
  A(seen.safe&&seen.cut==='bakery/'+way+'Boat'&&seen.t.includes(bridge?'줄 당겨':'그물 끊어'),'첫 건넘에 맞는 그림과 말');
  const result=await ev(()=>{
    const s=DS.G.save,x=DS.Save.read(JSON.stringify(s));
    return [DS.dockRescue(x),DS.storyTrail(x,8).found,DS.storyTrail(x,9).before,DS.scn(9).intro[0]];
  });
  console.log('결과',result);
  A(result[0]===way&&result[1]===result[2]&&result[1].includes(bridge?'줄을':'그물을'),'저장과 지도');
  A(result[3].includes(bridge?'약을 발라':'그물코'),'추동에서 이어진다');
  await tap('.drama .back');await tap('.drama .line');
  A((await current()).cut===seen.cut,'되감기');
  await L.skipStory(p);await wait(900);
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.redBoat,s.gapcheon,s.cleared,s.gold,s.chs,s.party,s.gear,s.tickets]);});
  const before=await state();
  await ev(()=>{DS.ui.closeAll();DS.G.quiet=true;DS.storybook();});await wait(500);
  await tap('[data-recall="8"]');await tap('.drama .line');
  const replay=await current();
  A(replay.t===seen.t&&replay.cut===seen.cut&&replay.safe&&await state()===before,'다시 보기와 진행 보존');
  await shot('again');
};
