// 8.3.0 숙적 난입 (nemraid.js): 싸움 한가운데로 뛰어드는 컷인 · 띠 · 체력 막대의 남은 시간 · 복수 장면 · 달아남
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'pike', hero: 'guanyu' }); await L.closeAll(page);
  const start = async () => { await ev(() => {
    const D = DS, s = D.G.save; if (!s.__k) { s.__k = 1; for (let i = 1; i <= 6; i++) D.applyClear(s, D.scn(i)); s.cleared[7] = 1; }
    D.persons(s).forEach(p => { p.who.L = 40; }); D.pSync(s); D.rebuildParty(); s.opt.cine = 'full'; s.opt.hunt = false; D.cutinForce = true;
    ['combat', 'tele', 'mdead', 'idle', 'autoTip', 'rest', 'stance', 'shade', 'trio'].forEach(k => { s.seen[k] = 1; });
    s.nem = { n: 1, live: [{ id: 1, type: 'orc', nm: '웃는 오크', L: 24, z: s.zone, z0: s.zone, y: 1, tm: 0, yg: 1, gy: 0, gw: 0, w: 1, tr: 'rage', at: 0, n: 0, fc: '#5fb0ff', v: [{ pid: 0, n: '이하늘', k: 'head', seat: 1, y: 1, at: '계족산' }] }], past: [], bg: [] };
    D.startScenario(D.scn(7)); D.G.pause = true; });
    await L.sleep(1500); await L.closeAll(page);
    await ev(() => { const m = DS.G.sim; m.live('enemy').forEach(a => { a.busy = 999; }); m.cmds().forEach(u => { u.auto = false; u.order = null; u.hp = u.mhp = 1e6; u.uc = 10; }); m.combat = true; DS.nemRaidForce(m); DS.G.pause = false; });
    await page.waitForFunction(() => DS.G.sim.raid, null, { timeout: 6000 }); };
  await start(); await L.sleep(260); await shot('cutin');
  const c = await ev(() => DS.cutinInfo()); A(c && c.on && /숙적 난입/.test(c.text) && /이하늘의 원수/.test(c.text), '난입 컷인 ' + JSON.stringify(c && c.text));
  await page.waitForSelector('#nmban.on', { timeout: 5000 }); await L.sleep(500); await shot('ban');
  const h = await ev(() => { const b = document.getElementById('boss'), r = b.getBoundingClientRect(); return { hid: b.hidden, t: b.innerText.replace(/\s+/g, ' '), l: r.left, r: innerWidth - r.right }; });
  A(!h.hid && /오크/.test(h.t) && /오크 \d+초/.test(h.t) && h.l >= 0 && h.r >= 0, '위 막대에 이름과 남은 시간 ' + JSON.stringify(h));
  await L.sleep(1900); await shot('fight');
  await ev(() => { const m = DS.G.sim, u = m.raid.u; u.survX = false; u.surv = true; u._invT = 0; m.kill(u, m.byId[m.leader]); });
  await page.waitForSelector('.nmsc', { timeout: 9000 }); await L.sleep(700); await shot('revenge');
  A(await ev(() => DS.G.sim.cmds().every(u => !u.ult || u.uc >= 100)), '원수를 갚으면 필살기가 가득 찬다'); A(await ev(() => DS.G.save.nem.live.length === 0 && DS.G.save.nem.past.length === 1), '숙적 목록에서 갚은 줄로');
  await ev(() => DS.nemSceneSkip()); await L.sleep(500);
  await ev(() => { DS.G.pause = true; DS.ui.closeAll(); }); await start(); await ev(() => { const m = DS.G.sim; m.raid.t0 = m.t - DS.NEMRAID.stay + 2; }); await L.sleep(700);
  await page.waitForFunction(() => DS.G.sim.raid.off, null, { timeout: 9000 }); await L.sleep(500); await shot('away');
  A(await ev(() => DS.G.save.nem.live.length === 1 && !DS.G.sim.result && DS.G.sim.raid.esc.every(q => q.dead)), '무리와 함께 달아나고 목록에 남는다');
};
