// 모바일 터치. 3화까지의 진행과 맹주 레벨만 마련하고 실제 전투로 건넌다.
// WAY=river 는 오른쪽 여울. 기본은 엑스포다리. 스테이지를 바꿔 가며 두 길을 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
  const way=process.env.WAY==='river'?'river':'arch';
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>{
    const g=DS.G,s=g.save;
    s.opt.hunt=false;s.opt.cine='off';g.quiet=true;DS.enterZone('haemil');
    for(let i=1;i<=3;i++)DS.applyClear(s,DS.scn(i));
    s.chs={k:DS.cycKey(s),3:'a'};s.chars[s.hero].ps.L=42;DS.pSync(s);DS.rebuildParty();
    DS.ui.closeAll();DS.openTownWork();
  });
  await wait(470);
  A(await ev(()=>{const e=document.querySelector('.dj-town');return e?.innerText.includes('전민동')&&!!e.querySelector('svg');}),'전민동에서 시작');
  await shot('town');await L.closeAll(p);
  await ev(()=>DS.openGate(DS.scn(4)));await wait(550);
  A(await p.locator('.dj-way').count()===1,'입구에 건넘 안내 한 줄');
  await shot('gate');await p.locator('#goScn').tap();await wait(760);
  A(await p.locator('.ov.drama').count()===1,'도입이 열린다');
  await shot('story');
  // 밀치기와 회피뿐 아니라 유닛의 첫 대기 시간도 같은 씨앗으로 재현한다.
  await ev(()=>{
    const Original=DS.Sim;
    DS.Sim=new Proxy(Original,{construct(S,args){
      DS.Sim=Original;
      return new S({...args[0],seed:37});
    }});
  });
  await L.skipStory(p);
  await p.waitForFunction(()=>DS.G.sim.gap?.marks?.list.length>0,null,{timeout:18000});await wait(600);
  const target=await ev(way=>{
    const g=DS.G,s=g.sim,w=s.gap.marks.list.find(x=>x.bridge===(way==='arch')&&x.x>=6);
    if(s.seed0!==37)throw Error('전투 재현 씨앗');
    const r=g.view.cv.getBoundingClientRect(),pt=g.view.screenOf(w.x,w.signY||w.y),x=pt.x+r.left,y=pt.y+r.top;
    const hit=document.elementFromPoint(x,y);
    return {x,y,top:hit?.tagName,clear:hit===g.view.cv&&(g.view.W<=g.view.H||pt.y-8*g.view.k>=g.view.inset.top-1),
      approach:(w.signY||w.y)-w.y,steps:DS.gapPlan(s,s.byId[g.sel],w).path.length};
  },way);
  console.log('target',JSON.stringify(target));await shot('ready');
  A(target.clear&&target.steps===(way==='arch'?9:13),'방향표는 초상화에 가리지 않고 원래 길과 걸음 수를 지킨다');
  await p.touchscreen.tap(target.x,target.y);
  await p.waitForFunction(()=>DS.G.sim.byId[DS.G.sel].order?.gap||DS.G.sim.gap.found,null,{timeout:4500});
  await shot('walk');
  // 같은 틱을 더 자주 돌리되 이동, 사냥, 처치와 승리 판정은 게임에 맡긴다.
  await ev(()=>{const m=DS.G.sim,orig=m.update;m.update=function(dt){
    for(let i=0;i<24&&!this.result;i++)orig.call(this,dt);
  };});
  await p.waitForFunction(()=>DS.G.sim.gap.found,null,{timeout:30000});
  const crossed=await ev(()=>{const m=DS.G.sim;return [m.gap.found,m.hunt,m.t];});
  A(crossed[0]===way&&!crossed[1],'한 번 눌러 건넘 '+JSON.stringify(crossed));await shot('cross');
  await ev(()=>{DS.G.sim.hunt=DS.G.save.opt.hunt=true;});
  await p.waitForFunction(()=>DS.G.save.cleared[4],null,{timeout:60000});
  await wait(850);await shot('win');
  A(await ev(()=>{const s=DS.Save.read(JSON.stringify(DS.G.save));return !!s.cleared[4]&&!s.gapcheon;}),'첫 승리를 저장하고, 건넌 길은 전투 안에서 끝난다');
};
