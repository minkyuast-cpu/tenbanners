// 8.2.0 합동 필살기 (jointult.js): 띠가 뜨고, 누르면 이어 쓰고, 컷인과 한 방이 나온다. 도원결의 셋으로
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'pike', hero: 'guanyu' }); await L.closeAll(page);
  const names = await ev(() => {
    const D = DS, s = D.G.save; ['liubei', 'zhangfei'].forEach(wi => D.recruitHero(s, null, { wi })); D.wiSync(s);
    for (let i = 1; i <= 6; i++) D.applyClear(s, D.scn(i));
    D.persons(s).forEach(p => { p.who.L = 60; }); D.pSync(s); D.rebuildParty(); s.cleared[7] = 1; s.opt.cine = 'full'; s.opt.hunt = false; s.opt.speed = 1; D.jointForce = D.cutinForce = true;
    D.startScenario(D.scn(7)); D.G.pause = true; return D.wbList(s).map(b => b.k);
  });
  await L.sleep(1500); await L.closeAll(page);
  A(names.indexOf('peach') >= 0, '세 형제의 인연이 맺어졌다 ' + names);
  const c = await ev(() => { const G = DS.G, m = G.sim, us = m.cmds(); G.pause = true; m.combat = true; m.live('enemy').forEach((a, i) => { a.busy = 60; a.hp = a.mhp = 1e6; if (i < 3) { a.aggro = true; } }); const e = m.live('enemy')[0]; us.forEach((u, i) => { m.moveTo(u, Math.max(1, Math.min(m.w - 2, e.x - 1 + i)), Math.min(m.h - 2, e.y + 2)); u.auto = false; u.order = null; u.busy = 0; u.gauge = 100; u.uc = 0; }); G.view.snap = true; m.units.forEach(a => G.view.vu[a.id] = G.view.mkVu(a, true)); DS.select(us[0].id); return us.map(u => [u.id, u.name, !!u._wb, u.ult, u._wb && u._wb.k.join()]); });
  A(c.length >= 2 && c.every(x => x[2] && x[3]), '함께 나선 형제들 ' + JSON.stringify(c));
  await L.sleep(300);
  await ev(() => { const G = DS.G, m = G.sim, u = m.cmds()[0], e = m.live('enemy')[0], S = DS.SKILLS[u.ult]; u.uc = 100; u.gauge = 100; u.busy = 0; m.cast(u, u.ult, S.tg === 'self' || S.tg === 'multi' ? null : S.tg === 'dir' ? { x: u.x, y: u.y - 1 } : e); m.cmds()[1].uc = 60; G.pause = false; });
  await page.waitForSelector('#jointbar', { timeout: 5000 }); await L.sleep(250); await shot('bar_wait');
  const b1 = await ev(() => { const e = document.getElementById('jointbar'), r = e.getBoundingClientRect(); return { t: e.innerText.replace(/\s+/g, ' '), h: r.height, l: r.left, r: innerWidth - r.right, full: e.classList.contains('full') }; });
  A(/합동 기회/.test(b1.t) && b1.h >= 44 && b1.l >= 0 && b1.r >= 0, '기회의 띠 ' + JSON.stringify(b1));
  await ev(() => { const m = DS.G.sim; m.cmds()[1].uc = 100; m.cmds()[1].gauge = 100; m.cmds()[1].busy = 0; m.cmds()[1].order = null; }); await page.waitForSelector('#jointbar.full', { timeout: 5000 }); await shot('bar_full');
  await page.tap('#jointbar');
  await page.waitForFunction(() => DS.G.sim.jointN === 1, null, { timeout: 8000 }); await L.sleep(180); await shot('cutin');
  const ci = await ev(() => DS.cutinInfo()); A(ci && ci.k === 'joint' && ci.text.length > 3, '두 사람의 컷인 ' + JSON.stringify(ci));
  await page.waitForFunction(() => (DS.G.view.skfx || []).some(o => o.k === 'joint_fall'), null, { timeout: 8000 }); await ev(() => { DS.G.pause = true; const p = DS.G.view.skfx.find(o => o.k === 'joint_fall'); window.__f = p; p.dur = 3; p.t = 0.45; }); await L.sleep(60); await shot('fall1'); await ev(() => { window.__f.t = 1.2; }); await L.sleep(60); await shot('fall2'); await ev(() => { DS.G.pause = false; });
  A(await ev(() => !document.getElementById('jointbar')), '쓰고 나면 띠가 걷힌다'); A(await ev(() => !DS.skfx.stat.err), '그림 오류 없음');
};
