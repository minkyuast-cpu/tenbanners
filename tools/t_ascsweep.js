// 11단 전투에서 필살기 단추의 예고와 실제 타격, 발동 전 이탈을 함께 확인한다.
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page, { cls: 'inf', hero: 'jeanne' });
  await L.closeAll(page);
  await page.evaluate(() => {
    const D=DS, g=D.G, s=g.save;
    g.quiet=true; s.opt.hunt=false; s.opt.cine='off';
    D.houseOpenN(s, 9); D.mercTidy(s);
    D.persons(s).forEach(p=>{ p.who.L=100; p.who.fz=1; }); D.pSync(s);
    const cs=D.ascCands(s);
    if (!D.ascend(s,['inf','mag','mon'].map(k=>cs.find(x=>x.cls===k).key))) throw Error('천기대현자');
    D.mercTidy(s); D.pSync(s); D.rebuildParty(); D.startScenario(D.scn(1)); g.pause=true;
  });
  await L.sleep(1600); await L.closeAll(page);
  await page.evaluate(()=>{
    const g=DS.G,s=g.sim,u=DS.ultU();
    if (!u || u.ult!=='uz_infmagmon') throw Error('천기의 해답');
    for (let y=4;y<s.h-4;y++) for(let x=2;x<s.w-5;x++){
      if ([[0,0],[4,0],[5,0],[1,0],[2,2],[4,1]].every(([a,b])=>s.pass('foot',x+a,y+b)&&!s.at(x+a,y+b))) {
        s.moveTo(u,x,y); return;
      }
    }
    throw Error('자리');
  });
  const set=async points=>{
    await page.evaluate(points=>{
      const g=DS.G, s=g.sim, u=DS.ultU();
      s.live('enemy').forEach((v,i)=>{
        v.aggro=i<points.length; v.veil=!v.aggro;
        if(v.aggro){ s.moveTo(v,u.x+points[i][0],u.y+points[i][1]); v.hp=v.mhp=1000000; v.st={}; }
      });
      u.order=null; u.busy=0; u.auto=false; u.uc=u.gauge=100; u.cd={};
      s.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));
      g.view.snap=true; g.view.tgt=null; DS.renderActs();
    },points);
    await L.sleep(480);
  };
  const sel='#acts .act.ult';
  const tap=async()=>{ const b=page.locator(sel); if(await page.evaluate(()=>navigator.maxTouchPoints>0)) await b.tap(); else await b.click(); };
  const preview=()=>page.evaluate(()=>{
    const ids=DS.G.sim.live('enemy').map(v=>v.id);
    return [(DS.G.view.bow||[]).map(i=>ids.indexOf(i)).sort().join(','), document.querySelector('#acts .act.ult .ulab').textContent];
  });
  await set([[5,0]]);
  L.assert((await preview())[1]==='4칸 안','멀면 범위 표시');
  await tap();
  L.assert(await page.evaluate(()=>!DS.ultU().order && DS.ultU().uc===100),'빈 곳에 쓰지 않는다');
  await set([[4,0]]);
  await tap();
  L.assert(await page.evaluate(()=>{
    const s=DS.G.sim,u=DS.ultU();
    if(!u.order)return false;
    s.moveTo(s.live('enemy')[0],u.x+5,u.y); s.runOrder(u);
    return !u.order && u.uc===100 && u.gauge===100;
  }),'명령 뒤 이탈하면 충전과 행동력 유지');
  await set([[1,0],[4,0],[2,2],[4,1]]);
  const q=await preview();
  L.assert(q[0]==='0,1,2' && q[1]==='3명','바로 옆·직선 4칸·대각 4칸만 표시 '+JSON.stringify(q));
  await shot('range');
  await tap();
  const r=await page.evaluate(()=>{
    const s=DS.G.sim,u=DS.ultU(),foes=s.live('enemy'),n=s.ev.length;
    s.runOrder(u); s.seqFlush();
    return {beats:s.ev.slice(n).filter(e=>e.t==='beat' && e.sk===u.ult).map(e=>e.ids.length),
      damage:foes.slice(0,4).map(v=>v.mhp-v.hp),taunt:foes.slice(0,4).map(v=>v.hate===u.id),uc:u.uc};
  });
  L.assert(r.beats.join()==='3,3,3,3,3' && r.damage.slice(0,3).every(n=>n>0) && !r.damage[3] &&
    r.taunt.join()==='true,true,true,false' && r.uc<100,'다섯 박자와 도발 '+JSON.stringify(r));
};
