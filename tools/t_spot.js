// 2.12.1 시험: 큰 기술 연출 — 삼합기 · 필살기 · 큰 보스의 비기를 쓰면 1배속으로 늦추고, 멀리 보고 있으면 그쪽으로 다가간다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_spot.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '연출' });
  await L.edit(page, function () {
    ['pike', 'arc'].forEach(function (c) { if (!DS.hasClass(s, c)) DS.houseOpen(s, c); });
    DS.mercTidy(s); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 95; b.exp = 0; } }); if (DS.pSync) DS.pSync(s);
    DS.sortieSet(s, DS.charList(s).filter(function (c) { return c.cls === 'pike' || c.cls === 'arc'; }).map(function (c) { return c.id; }));
    s.opt.cine = 'full'; s.opt.speed = 2; s.opt.zoom = 'far'; ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; });
  });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.startScenario(DS.scn(13)); });
  await sleep(700); await L.skipStory(page, 5); await sleep(2400);
  await ev(() => { var sim = DS.G.sim; sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) sim.rouse(u); }); if (sim.tri) sim.tri.g = 100; DS.G.view.resize(); });
  let w = '';
  for (let i = 0; i < 80; i++) { w = await ev(() => DS.G.sim.trioWhy()); if (!w) break; await sleep(150); }
  A(!w, 'the 삼합기 is ready (' + w + ')');
  const k0 = await ev(() => ({ k: DS.G.view.k, k0: DS.G.view.k0, kb: DS.G.view.kb, spd: DS.G.view.spd }));
  A(k0.spd === 2 && k0.k0 < k0.kb, 'playing at 2x, zoomed out (scale ' + k0.k0.toFixed(2) + ' < near ' + k0.kb.toFixed(2) + ')');
  // 엔진이 몇 배로 도는지: 실제 1초 동안 sim.t 가 얼마나 흐르는지
  const rate = async () => ev(async () => { var a = DS.G.sim.t, t0 = performance.now(); await new Promise(r => setTimeout(r, 700)); return (DS.G.sim.t - a) / ((performance.now() - t0) / 1000); });
  const r0 = await rate();
  const rb = await ev(() => { var b = document.getElementById('trioBtn').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
  await page.mouse.click(rb[0], rb[1]);
  await ev(() => { if (DS.trioUI.aim) { var sim = DS.G.sim, c = sim.trioCluster(sim.trioUnits()[0]); DS.trioUI.tap({ x: c.x, y: c.y }); } });
  await sleep(500);
  let m = await ev(() => { var V = DS.G.view; return { on: V.spotOn(), hold: V.spot && V.spot.hold, spd: V.spd, run: !!DS.G.sim.tri.run }; });
  const r1 = await rate();
  m.k = await ev(() => DS.G.view.k / DS.G.view.k0);
  await shot('trio_zoom');
  A(m.on && m.hold && m.run && m.spd === 1, 'the 삼합기 holds a spotlight and the view runs at 1x ' + JSON.stringify(m));
  A(r1 < r0 * 0.7 && r1 < 1.3, 'the engine slows to 1x while it plays (game seconds per real second ' + r0.toFixed(2) + ' → ' + r1.toFixed(2) + ')');
  A(m.k > 1.1, 'zoomed in from the far view (x' + m.k.toFixed(2) + ')');
  for (let i = 0; i < 120; i++) { if (await ev(() => !DS.G.sim.tri.run)) break; await sleep(150); }
  await sleep(1300);
  m = await ev(() => ({ on: DS.G.view.spotOn(), z: DS.G.view.k / DS.G.view.k0, spd: DS.G.view.spd }));
  A(!m.on && Math.abs(m.z - 1) < 0.02 && m.spd === 2, 'afterwards the view eases back and 2x returns ' + JSON.stringify(m));
  // 필살기: 맹주가 쓰면 다가가고 1배속 · 잇달아 쓰면 4초에 한 번만
  m = await ev(async () => { var sim = DS.G.sim, u = sim.units.filter(function (x) { return x.role === 'cmd' && x.side === 'ally' && x.ult && !x.dead; })[0]; if (!u || !u.ult) return { none: 1 };
    DS.G.spotT = 0; DS.G.ultCutT = 0; sim.emit({ t: 'ult', id: u.id, sk: u.ult }); await new Promise(r => setTimeout(r, 450));
    var V = DS.G.view, a = { on: V.spotOn(), id: V.spot && V.spot.id === u.id, spd: V.spd, z: V.k / V.k0, kb: V.k / V.kb };
    DS.G.ultCutT = 0; var t0 = DS.G.spotT; sim.emit({ t: 'ult', id: u.id, sk: u.ult }); await new Promise(r => setTimeout(r, 100)); a.again = DS.G.spotT !== t0; return a; });
  await shot('ult_zoom');
  A(!m.none && m.on && m.id && m.spd === 1 && m.z > 1.02 && m.kb > 0.97 && !m.again, 'a 필살기 zooms toward the caster (to about the near view: on the long 36-row maps of 5.34.0 the base view is as wide as in the fields, and the zoom is capped at 1.6 times that) at 1x, and not again within 4 s ' + JSON.stringify(m));
  await sleep(2000);
  // 움직임 줄이기: 줌 없이 늦춤만 · 연출 끔: 아무것도
  m = await ev(async () => { var V = DS.G.view, sim = DS.G.sim, u = sim.units.filter(function (x) { return x.side === 'ally' && x.role === 'cmd' && x.ult && !x.dead; })[0]; DS.gfxOpt = DS.gfxOpt || {}; var c0 = DS.gfxOpt.calm; DS.gfxOpt.calm = true; DS.G.spotT = 0; DS.G.ultCutT = 0;
    sim.emit({ t: 'ult', id: u.id, sk: u.ult }); await new Promise(r => setTimeout(r, 450)); var a = { on: V.spotOn(), z: V.k / V.k0 }; DS.gfxOpt.calm = c0;
    await new Promise(r => setTimeout(r, 1800)); DS.G.save.opt.cine = 'off'; DS.G.spotT = 0; DS.G.ultCutT = 0; sim.emit({ t: 'ult', id: u.id, sk: u.ult }); await new Promise(r => setTimeout(r, 300)); a.off = V.spotOn(); DS.G.save.opt.cine = 'full'; return a; });
  A(m.on && Math.abs(m.z - 1) < 0.01 && !m.off, 'reduced motion: slows without zooming; cinematics off: nothing ' + JSON.stringify(m));
};
