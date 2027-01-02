'use strict';
// +21 부터의 잔상: 단계가 나뉘고, 때리면 잔상이 남았다 사라지고, 걸으면 자리가 남고, 움직임 줄이기에서는 쉰다
module.exports = async (page, shot, L) => {
  const A = L.assert;
  await L.newGame(page, { cls: 'inf' }); await L.skipStory(page); await L.closeAll(page);
  const r = await page.evaluate(() => {
    const V = DS.G.view, sim = DS.G.sim, u = sim.byId['c' + DS.G.save.hero], v = V.vu[u.id], o = {}, c = document.createElement('canvas'); c.width = 600; c.height = 600; const g = c.getContext('2d'); DS.G.pause = true;
    o.step = [19, 20, 21, 24, 25, 29, 30].map(DS.enhStep).join(); o.cls = [21, 25, 30].map(DS.enhClass).join('|'); o.col = new Set([20, 21, 25, 30].map(DS.enhColor)).size;
    const ink = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 600, 600); g.setTransform(6, 0, 0, 6, 300 - (v.x * 16 + 8) * 6, 300 - (v.y * 16 + 8) * 6); V.drawUnit(g, v); const d = g.getImageData(0, 0, 600, 600).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 120) n++; return n; };
    v.t = 1; v.alpha = 1; V.time = 50; u.enh = 20; o.i20 = ink(); u.enh = 21; o.i21 = ink(); u.enh = 25; o.i25 = ink(); u.enh = 30; o.i30 = ink();
    V.handle1({ t: 'atk', id: u.id, tx: u.x - 1, ty: u.y, kind: 'slash' }, sim); o.sw = v.esw && Math.abs(Math.abs(v.esw.a) - Math.PI) < 0.01; V.time += 0.15; ink(); V.time += 1; ink(); o.gone = !v.esw; v.lunge = null;
    u.enh = 20; V.handle1({ t: 'atk', id: u.id, tx: u.x + 1, ty: u.y, kind: 'slash' }, sim); o.sw20 = !v.esw; v.lunge = null; u.enh = 30;
    for (let i = 0; i < 8; i++) { V.time += 0.05; v.x += 0.2; ink(); } o.tr = v.wgh.length; V.calmN = 1; v.wgh = null; v.x += 0.2; V.time += 0.1; ink(); o.calm = !v.wgh; V.calmN = 0;
    const t0 = performance.now(); for (let i = 0; i < 200; i++) { V.time += 0.016; V.drawUnit(g, v); } o.ms30 = (performance.now() - t0) / 200; u.enh = 20; const t1 = performance.now(); for (let i = 0; i < 200; i++) { V.time += 0.016; V.drawUnit(g, v); } o.ms20 = (performance.now() - t1) / 200; return o; });
  A(r.step === '9,10,11,11,12,12,13' && r.col === 4 && /ex11.*ex12.*ex13/.test(r.cls), 'three new looks: +21, +25, +30 ' + r.step);
  A(r.i21 > r.i20 * 1.01 && r.i25 > r.i21 * 1.02 && r.i30 > r.i25 * 1.02, 'each look is bigger than the one before ' + [r.i20, r.i21, r.i25, r.i30]);
  A(r.sw && r.gone && r.sw20, 'a swing leaves an afterimage towards the target and it fades; +20 is as before');
  A(r.tr >= 5 && r.calm, 'walking leaves weapon ghosts; reduced motion rests them');
  A(r.ms30 < r.ms20 + 3, 'drawing stays cheap: ' + r.ms20.toFixed(2) + ' ms at +20, ' + r.ms30.toFixed(2) + ' ms at +30');
};
