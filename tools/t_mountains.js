// 십만대산 산문과 열 마존. 새 저장에서 11단을 꾸려 지도와 실제 순찰을 확인한다.
'use strict';
module.exports=async function(p,shot,L) {
  await L.newGame(p,{name:'솔바람',cls:'inf',plain:true}); await L.closeAll(p);
  await p.evaluate(()=>{
    const D=DS,G=D.G,s=G.save,h=s.chars[s.hero];G.quiet=true;
    h.L=h.ps.L=110; h.ps.tz=h.ps.fz=1;h.ps.tk=D.ascKey(['inf','cav','mag']);
    D.stdGear(h,11); h.a+='+15';h.w+='+15';D.pSync(s);D.ultRevealed(s);
    D.rebuildParty();D.enterZone('starfall','beyond');G.pause=false;
  });
  await p.waitForFunction(()=>DS.G.sim.sky.u.y<=23);
  const info=await p.evaluate(()=>{
    const G=DS.G,v=G.view,s=G.sim,us=s.units.filter(u=>u.maLord);
    G.pause=true;
    return [G.zone.name,us.length,new Set(us.map(u=>DS.unitSprite(u)[0])).size,
      us.filter(u=>u.x!==u.home.x||u.y!==u.home.y).length,
      v.maps[0]===v.maps[1] && v.maps[0]._peaks.length>10,s.sky.u.y];
  });
  L.assert(info[0]==='십만대산' && info[1]===10 && info[2]===10 && info[3]>0 && info[4] && info[5]<28,'산문과 등불, 열 마존과 천마 순찰 '+info);
  await L.sleep(400); await shot('gate');
  async function focus(x,y) {
    await p.evaluate(([x,y])=>{
      const v=DS.G.view,f=v.vu[v.focus];v.pan.x=(x-f.x)*16;v.pan.y=(y-f.y)*16;v.snap=true;
    },[x,y]);
    await L.sleep(380);
  }
  await focus(42,37); await shot('hall');
  await focus(16,49); await shot('west');
  await focus(58,25); await shot('pass');
  await p.setViewportSize({width:320,height:680});
  await L.sleep(380);await shot('narrow');
  await p.evaluate(()=>{DS.miniTick(); document.querySelector('#mini').click();});
  await p.waitForSelector('[data-scout-walk]');await L.sleep(500);
  const lord=p.locator('[data-scout]').filter({hasText:'월영마존'}).first();
  L.assert(await p.locator('[data-scout]').filter({hasText:'마존'}).count()===10,'지도에서 열 마존 모두 정찰');
  await lord.click();await L.sleep(400);
  const tip=await p.locator('.scout55').innerText();
  L.assert(tip.includes('0/10')&&tip.includes('그림자')&&tip.includes('4초'),'입산 기록과 무공별 공략');
  await shot('scout');
  await p.click('[data-scout-walk]');
  L.assert(await p.evaluate(()=>{
    const G=DS.G,u=G.sim.units.find(v=>v.maLord===1);
    return G.goal && G.goal.scout===u.grp && G.goal.x===u.x && G.goal.y===u.y;
  }),'무리의 본래 자리에서 움직인 마존에게 길 안내');
};
