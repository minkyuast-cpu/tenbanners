// 5.70.0 붉은 달의 늑대: 나타나기 앞에 싸울지 물러날지 고르고, 지금 부대로 미리 싸워 본 난이도를 보인다 (주인 요청)
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); }, ask = '.ov.moonaskov:not(.ghost)';
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  const party = async lv => { await L.edit(page, function () { if (!s.party[1]) DS.houseOpenN(s, 2, 3); }); await ev(lv => { const s = DS.G.save; Object.values(s.chars).forEach(c => { if (c && c.ps) c.ps.L = lv; }); s.mercs.forEach(m => m.L = lv); DS.pSync(s); DS.rebuildParty && DS.rebuildParty(); }, lv); };
  const field = async () => { await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.G.save.time = 3 * 180 + 14; delete DS.G.save.moon; DS.enterZone('dawn'); }); await L.sleep(900); await ev(() => { DS.ui.closeAll(); DS.moonAskForce = true; DS.G.quiet = false; DS.G.sim.units.forEach(u => { if (u.side === 'enemy') u.calmT = 1e9; }); }); };
  const call = async () => { await ev(() => { const s = DS.G.save; for (let i = 0; i < 12; i++) { const h = DS.moonKill(s); if (h && h.wolf) { DS.moonShow(h); break; } } }); await page.waitForSelector(ask, { timeout: 6000 }); };
  const st = () => ev(() => { const o = document.querySelector('.ov.moonaskov:not(.ghost)'), s = DS.G.save; return { ask: !!o, k: o ? +o.querySelector('.ma-rate').dataset.k || 0 : 0, t: o ? o.innerText.replace(/\s+/g, ' ') : '', wolf: DS.G.sim.units.filter(u => u.moonWolf && !u.dead).length, w: s.moon && s.moon.w, t0: DS.G.sim.t }; });
  // ① 미리 싸워 보기: 저장도 싸움터도 건드리지 않고, 부대가 다르면 답이 다르다
  const rate = () => ev(() => { const s = DS.G.save, a = JSON.stringify(s), n = DS.G.sim.units.length, rs = [0, 1, 2, 3, 4].map(i => DS.moonTry(s, 'dawn', DS.G.sim.units, i * 7919)), r = DS.moonRate(rs); return { r, same: a === JSON.stringify(s) && n === DS.G.sim.units.length }; });
  await party(5); await field(); let c = await rate(); const easy = c.r;
  A(c.same && c.r.win === 5 && c.r.k <= 2, 'a fresh party practises in secret and wins every time: 「' + c.r.name + '」');
  await ev(() => DS.G.sim.units.forEach(u => { if (u.side === 'ally') u.hp = Math.max(1, Math.round(u.mhp * 0.04)); })); c = await rate();
  A(c.r.k > easy.k, 'the same party nearly out of health is told so: 「' + easy.name + '」 → 「' + c.r.name + '」');
  c = await ev(() => { const R = (w, d) => ({ win: w, dead: d }); return [[R(1, 0), R(1, 0)], [R(1, 0), R(1, 1)], [R(1, 2), R(1, 1)], [R(1, 1), R(0, 3)], [R(0, 3), R(0, 3)], []].map(x => (DS.moonRate(x) || { k: 0 }).k); });
  A(c.join() === '1,2,3,4,5,0', 'five steps from 쉬움 to 매우 위험');
  // 다친 가문원은 다친 그 사람만 다친 채로 연습한다 (한때 이름표가 어긋나 모두가 마지막 사람의 체력으로 싸웠다)
  c = await ev(() => { const s = JSON.parse(JSON.stringify(DS.G.save)); for (const wi of ['kimyusin', 'gyebaek', 'jeanne', 'musashi']) DS.recruitHero(s, Math.random, { wi }); s.mercs.slice(-3).forEach(m => { delete m.h; delete m.sb; m.o = s.hero; m.kn = 1; });
    const sp = DS.partySpecs(s), ms = sp.filter(u => u.role === 'merc'), cm = sp.filter(u => u.role === 'cmd'), live = f => cm.concat(ms).map((u, i) => ({ side: 'ally', role: u.role, ch: u.ch, mid: u.mid, mhp: 100, hp: f(u, i), mp: 9 }));
    const all = DS.moonTry(s, 'dawn', live(() => 100), 1).hp0, one = DS.moonTry(s, 'dawn', live(u => u === ms[0] ? 1 : 100), 1).hp0, last = DS.moonTry(s, 'dawn', live(u => u === ms[ms.length - 1] ? 1 : 100), 1).hp0;
    return { n: ms.length, a: all - one, b: all - last, x: ms[0].mhp, y: ms[ms.length - 1].mhp }; });
  A(c.n >= 2 && Math.abs(c.a - c.x * .99) < 3 && Math.abs(c.b - c.y * .99) < 3, 'one hurt member practises hurt, the others do not ' + JSON.stringify(c));
  // ② 창: 싸움터가 멈추고 늑대는 아직 없다. 난이도가 뜬다
  await party(30); await field(); await call(); let a = await st(); await L.sleep(700); let b = await st();
  A(a.ask && !a.wolf && !a.w && Math.abs(b.t0 - a.t0) < 0.05 && /달 먹는 늑대/.test(a.t) && /퇴각한다/.test(a.t) && /싸운다/.test(a.t), 'the wolf waits: a card asks first and the field stands still');
  await page.waitForFunction(() => +document.querySelector('.ov.moonaskov:not(.ghost) .ma-rate').dataset.k > 0, null, { timeout: 9000 }); b = await st();
  A(b.k >= 1 && /미리 5번 싸워 보니/.test(b.t), 'the difficulty shows: 「' + b.t.slice(0, 120) + '」'); await shot('ask');
  for (const [w, h] of [[320, 640], [844, 390], [390, 844]]) { await page.setViewportSize({ width: w, height: h }); await L.sleep(300); const f = await ev(() => { const r = document.querySelector('.ov.moonaskov:not(.ghost) .sheet').getBoundingClientRect(), bs = [...document.querySelectorAll('.ov.moonaskov:not(.ghost) [data-ma]')].map(x => x.getBoundingClientRect()); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && bs.every(x => x.bottom <= innerHeight && x.height >= 44); }); A(f, 'the card and both buttons fit at ' + w + '×' + h); if (w !== 390) await shot('ask' + w); }
  // ③ 퇴각: 늑대가 오지 않고, 이번 달에는 다시 묻지 않는다
  await page.click(ask + ' [data-ma="run"]'); await L.sleep(500); a = await st();
  A(!a.ask && !a.wolf && a.w === 1, 'retreat: no wolf this moon');
  await ev(() => { const h = DS.moonKill(DS.G.save); if (h) DS.moonShow(h); }); await L.sleep(700); a = await st(); A(!a.ask && !a.wolf, 'and it is not asked again until the next red moon');
  a = await ev(() => { const s = JSON.parse(JSON.stringify(DS.G.save)); s.time = 8 * 180 + 14; let w = false; for (let i = 0; i < 12; i++) { const h = DS.moonKill(s); w = w || (h && h.wolf); } return w; }); A(a, 'the next red moon brings it back');
  // ④ 싸운다: 늑대가 나타난다
  await field(); await call(); await L.sleep(450); await page.click(ask + ' [data-ma="fight"]'); await L.sleep(500); a = await st();
  A(!a.ask && a.wolf === 1 && a.w === 1, 'fight: the wolf appears');
  // ⑤ 창이 채 재기 전에 골라도 된다 · 조용한 판에서는 예전처럼 바로 온다
  await field(); await call(); await L.sleep(380); await page.click(ask + ' [data-ma="run"]'); await L.sleep(900); a = await st(); A(!a.ask && !a.wolf, 'choosing before the numbers are ready is fine');
  await field(); await ev(() => { DS.moonAskForce = false; DS.G.quiet = true; for (let i = 0; i < 12; i++) { const h = DS.moonKill(DS.G.save); if (h && h.wolf) { DS.moonShow(h); break; } } }); await L.sleep(700); a = await st(); A(!a.ask && a.wolf === 1, 'a quiet test run skips the question');
  console.log('PASS t_moonask');
};
