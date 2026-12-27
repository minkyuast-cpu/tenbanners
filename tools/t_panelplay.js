// 창을 한 겹씩 올린 채 실제 프레임으로 이동·시간·체력을 보고, 결과는 기다리지 않고 판정을 일으킨다.
'use strict';
module.exports = async function (p, shot, L) {
  const A = L.assert, ev = f => p.evaluate(f), wait = f => p.waitForFunction(f, null, {timeout:12000});
  const tap = async sel => { await p.locator(sel).first().tap({timeout:6000}); await L.sleep(320); };
  const snap = () => ev(() => {
    const g=DS.G, m=g.sim.byId[g.sel];
    return {t:g.sim.t, age:DS.calNow(g.save).t, x:m.x, y:m.y, hp:m.hp, hold:g.hold, pause:g.pause};
  });
  const compare = async (run, msg) => {
    const a=await snap(); await L.sleep(600); const b=await snap();
    A(run ? b.t>a.t && b.age>a.age : b.t===a.t && b.age===a.age, msg+' '+a.t.toFixed(2)+' → '+b.t.toFixed(2));
  };
  await L.newGame(p,{cls:'inf'}); await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.enterZone('haemil');}); await L.sleep(550); await L.closeAll(p);
  await ev(()=>{
    const g=DS.G, m=g.sim.byId[g.sel], dest=g.zone.pois.find(q=>q.t==='shop' && q.kind==='item');
    g.pendPoi=dest; g.sim.setOrder(m.id,{t:'move',x:dest.x,y:dest.y}); DS.openMenu('map');
  });
  await wait(()=>DS.G.goal && DS.G.goal.waitPanel);
  A(await ev(()=>document.querySelectorAll('.ov:not(.ghost)').length===1 && !!document.querySelector('.ov.menu:not(.ghost)')),'이동 후 지도를 덮지 않음');
  await p.locator('.ov.menu .nav-exit').tap();
  await wait(()=>document.querySelector('.ov:not(.ghost) [data-park]'));
  A(await ev(()=>document.querySelector('.ov:not(.ghost) h3').textContent.includes('잡화점') && !DS.G.goal&&!DS.G.pendPoi),'지도 닫고 잡화점 열기');
  await L.closeAll(p);
  await ev(()=>{
    const g=DS.G; g.quiet=true; g.save.opt.cine='off'; g.save.opt.hunt=true;
    g.save.seen.tele=1; g.save.gear['sword.A']=1;
    DS.startScenario(DS.scn(1)); DS.openMenu('map');
  });
  await wait(()=>DS.G.sim.t>.25);
  await compare(true,'시작 띠가 나오기 전에 지도를 열어도 전투 시작');
  await tap('[data-tab="bag"]');
  await compare(true,'가방 뒤로 자동 전투');
  await wait(()=>DS.G.sim.combat);
  await shot('bag');
  A(await ev(()=>{
    const o=document.querySelector('.ov.menu'), b=o.querySelector('.field-clock'), r=b.getBoundingClientRect();
    const sh=o.querySelector('.sheet').getBoundingClientRect();
    return r.top>=0 && r.bottom<=sh.top && r.left>=0 && r.right<=innerWidth && /체력.*멈춤/.test(b.textContent);
  }), '메뉴를 가리지 않는 체력과 멈춤 단추');
  await tap('.field-clock'); A((await snap()).pause,'직접 멈춤'); await compare(false,'멈춤 유지');
  await tap('.ov.menu .nav-exit'); A((await snap()).hold===0,'가방 닫기'); await compare(false,'닫아도 멈춤 유지');
  await tap('#bMenu'); await tap('[data-tab="bag"]'); await tap('.field-clock');
  A(!(await snap()).pause,'메뉴에서 전투 재개');
  await tap('[data-loot-open="sword.A"] .tx');
  A((await snap()).hold===2,'가방과 장비 상세'); await compare(true,'두 창 아래 전투');
  await ev(()=>{ DS.ui.story(['잠깐만.','여기서 기다려.']); });
  await compare(false,'이야기와 겹치면 대기');
  await L.skipStory(p); await compare(true,'이야기만 닫으면 원래 속도로 재개');
  await ev(()=>{ DS.ui.overlay('<button data-close>확인</button>','modal center'); });
  await compare(false,'확인 필요'); await ev(()=>document.querySelector('.ov.modal:not(.gear-detail):not(.ghost)').close());
  await compare(true,'장비 상세로 복귀');
  await ev(()=>DS.G.sim.win());
  await wait(()=>DS.G.ending && !!DS.G.save.cleared[1]);
  A(await ev(()=>!document.querySelector('.ov.menu:not(.ghost),.ov.gear-detail:not(.ghost)')), '승리하면 보고 있던 상세와 메뉴를 정리');
  A(await L.settle(p,25000),'결과를 보고 들판으로 복귀');
  await ev(()=>{DS.G.quiet=true; DS.startScenario(DS.pit(1)); DS.openMenu('bag');});
  await wait(()=>DS.G.sim.t>0); await ev(()=>DS.G.sim.win());
  await wait(()=>DS.G.scn && DS.G.scn.pit===2 && DS.G.sim.t>0);
  await compare(true,'가방을 연 채 다음 층'); await shot('pit');
  await ev(()=>{const s=DS.G.sim; s.cmds().forEach(u=>s.kill(u,null));});
  await wait(()=>DS.G.pitRun && DS.G.pitRun.fin);
  A(await ev(()=>!document.querySelector('.ov.menu:not(.ghost)')), '전멸하면 메뉴를 닫고 갱도 결과로');
};
