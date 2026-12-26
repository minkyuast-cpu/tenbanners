// 8.3.1 땅 미리 굽기 (view.js DS.mapWarm): 출전 창을 읽는 동안 구운 땅을 그대로 쓴다. 저장을 건드리지 않고, 닫으면 놓고, 다른 땅에는 쓰지 않는다
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '시험' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; for (let i = 1; i <= 6; i++) DS.applyClear(s, DS.scn(i)); DS.persons(s).forEach(p => { p.who.L = 60; }); DS.pSync(s); DS.rebuildParty(); s.opt.hunt = false; }); await L.closeAll(page); await L.sleep(600);
  const hash = () => ev(() => { const c = DS.G.view.maps[0], d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 2166136261 >>> 0; for (let i = 0; i < d.length; i++) h = Math.imul(h ^ d[i], 16777619) >>> 0; return c.width + ':' + h.toString(16); });
  const clean = async () => { await ev(() => { DS.G.pause = true; DS.ui.closeAll(); }); await L.closeAll(page); };
  // 저장을 건드리지 않는다
  A(await ev(() => { const s = DS.G.save, a = JSON.stringify(s); for (let i = 1; i <= 32; i++) DS.mapWarm(DS.scn(i), s); DS.mapWarmOff(); return JSON.stringify(s) === a; }), '서른두 싸움터를 미리 구워도 저장은 그대로다');
  await ev(() => { for (let i = 7; i <= 23; i++) DS.G.save.cleared[i] = 1; });
  for (const n of [3, 7, 23]) {
    await clean(); await ev(n => { DS.mapWarmOff(); DS.startScenario(DS.scn(n)); }, n); await L.sleep(300); const plain = await hash(); await clean();
    await ev(n => { DS.mapWarmHit = 0; DS.openGate(DS.scn(n), ''); }, n);
    await page.waitForFunction(() => DS.mapWarmHas(), null, { timeout: 30000 });
    const ms = await ev(() => { const t = performance.now(); document.getElementById('goScn').click(); return Math.round(performance.now() - t); });
    await page.waitForFunction(n => DS.G.scn && DS.G.scn.id === n && DS.mapWarmHit === 1, n, { timeout: 30000 }); await L.sleep(300);
    A(await hash() === plain, n + '화: 미리 구운 땅이 새로 구운 땅과 화소까지 같다 (누름 ' + ms + 'ms)'); A(await ev(() => !DS.mapWarmHas()), '쓴 뒤에는 쥐고 있지 않는다');
  }
  await clean(); await ev(() => { DS.openGate(DS.scn(5), ''); }); await page.waitForFunction(() => DS.mapWarmHas(), null, { timeout: 30000 });
  await ev(() => { DS.mapWarmHit = 0; DS.startScenario(DS.scn(4)); }); A(await ev(() => DS.mapWarmHit === 0 && !DS.mapWarmHas()), '다른 싸움터에는 쓰지 않는다');
  await clean(); await ev(() => { DS.openGate(DS.scn(5), ''); }); await page.waitForFunction(() => DS.mapWarmHas(), null, { timeout: 30000 }); await ev(() => DS.ui.closeAll()); await L.sleep(3200); A(await ev(() => !DS.mapWarmHas()), '창을 닫으면 놓는다');
  // 처음 하는 화: 입장 뒤 이야기가 나오는 동안에도 쥐고 있는다
  await clean(); await ev(() => { delete DS.G.save.cleared[9]; DS.mapWarmHit = 0; DS.openGate(DS.scn(9), ''); }); await page.waitForFunction(() => DS.mapWarmHas(), null, { timeout: 30000 });
  await ev(() => document.getElementById('goScn').click()); await L.sleep(3600); A(await ev(() => !!document.querySelector('.ov.story') && DS.mapWarmHas()), '이야기가 나오는 동안에도 쥐고 있는다');
  for (let i = 0; i < 40 && !(await ev(() => DS.G.scn && DS.G.scn.id === 9)); i++) { await L.skipStory(page, 5); await L.sleep(200); }
  A(await ev(() => DS.G.scn && DS.G.scn.id === 9 && DS.mapWarmHit === 1), '이야기가 끝나면 그 땅을 쓴다');
};
