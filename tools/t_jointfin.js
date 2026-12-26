// 8.6.0 이름난 인연의 합동 마무리 열둘 (jointult.js DS.jointFin): 모두 그려지고, 이름이 뜨고, 오류가 없다. AT=0.2,0.45,0.8 로 찍는 때를 고른다
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), AT = (process.env.AT || '0.5').split(',').map(Number);
  await L.newGame(page, { cls: 'pike', hero: 'guanyu' }); await L.closeAll(page);
  await ev(() => { const D = DS, s = D.G.save; for (let i = 1; i <= 6; i++) D.applyClear(s, D.scn(i)); D.persons(s).forEach(p => { p.who.L = 60; }); D.pSync(s); D.rebuildParty(); s.cleared[7] = 1; s.opt.hunt = false; D.startScenario(D.scn(7)); D.G.pause = true; });
  await L.sleep(1600); await L.closeAll(page);
  const ks = await ev(() => Object.keys(DS.jointFin)); A(ks.length === 12 && await ev(() => DS.WI_BOND.every(b => DS.jointFin[b.k] && DS.JOINT.FIN[b.k])), '숨은 인연 열둘 모두에 마무리가 있다');
  const u = await ev(() => { const m = DS.G.sim, c = m.cmds()[0], e = m.live('enemy')[0]; m.live('enemy').forEach((v, i) => { v.busy = 999; if (i < 3) { m.moveTo(v, c.x - 1 + i, c.y - 4); } }); DS.G.view.snap = true; m.units.forEach(a => { DS.G.view.vu[a.id] = DS.G.view.mkVu(a, true); }); return [c.x, c.y - 4]; });
  for (const k of ks) for (const t of AT) {
    await ev(([k, t, u]) => { const V = DS.G.view; V.skfx = V.skfx.filter(o => o.k !== 'joint_fall'); V.floats = []; V.handle1({ t: 'jointHit', a: 'c1', b: 'c1', k, x: u[0], y: u[1], ids: [] }, DS.G.sim); const p = V.skfx.find(o => o.k === 'joint_fall'); p.t = t; window.__p = p; window.__hold = setInterval(() => { p.t = t; }, 4); }, [k, t, u]);
    await L.sleep(90); if (process.env.ALL || k === 'peach' || k === 'ice') await shot(k + '_' + t); A(await ev(k => { clearInterval(window.__hold); return window.__p.fin === k; }, k), k + ' ' + t);
  }
  A(await ev(() => !DS.skfx.stat.err), '그림 오류 없음');
};
