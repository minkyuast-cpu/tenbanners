// 따끄쎄이버 — 5.3.0 「갱도의 위인과 11단」 검사: 굴의 넷째 층마다 위인이 서고 (깊을수록 여럿), 제 필살기를 쓰고, 우리 가방은 건드리지 않는다 · 30층부터 적이 11단
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김위인' });
  await ev(() => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; DS.houseOpenN(s, 3, 4); DS.charList(s).forEach(c => { c.L = 100; }); (s.mercs || []).forEach(m => { m.L = 70; }); DS.pSync(s); s.items.herb = 5; s.pitBest = 30; });
  let c = await ev(() => { const n = f => DS.pitWiN(f), a = DS.pitWi(29, 7), b = DS.pitWi(29, 7), d = DS.pitWi(29, 8), all = new Set(); for (let sd = 1; sd < 200; sd++) DS.pitWi(69, sd).forEach(x => all.add(x));
    return { n: [4, 8, 9, 10, 14, 29, 49, 69, 74, 99].map(n), same: a.join() === b.join(), diff: a.join() !== d.join(), two: a.length === 2 && a[0] !== a[1], kinds: all.size, total: DS.WI_LIST.length, lv: [29, 30, 32, 35, 60].map(f => DS.pitL(f)), tier: [29, 30, 35].map(f => DS.tierOfL(DS.pitL(f))), rule: DS.PIT_RULES.length, ruleT: /위인/.test(DS.PIT_RULES.join(' ')) }; });
  A(c.n.join() === '0,0,1,0,1,2,3,4,4,4' && c.same && c.diff && c.two && c.kinds > 60, 'great figures stand on the fourth floor of each cave from floor 9: one, then two from 29, three from 49, four from 69 (' + c.kinds + ' of ' + c.total + ' seen); who comes is fixed by the seed');
  A(c.lv.join() === '99,101,105,110,110' && c.tier.join() === '10,11,11' && c.rule === 5 && c.ruleT, 'pit enemies go past level 100: floor 30 is 11단, floor 35 on is 11단 Lv10 (' + c.lv.join(' ') + ')');
  // 29층에 실제로 들어간다: 위인 둘이 서 있고, 정예 표시가 붙는다
  await ev(() => { DS.ui.closeAll(); DS.enterZone('stone'); }); await L.sleep(900);
  // 누가 서는지는 씨앗과 명단 크기로 정해져, 위인이 늘 때마다 바뀐다. 필살기를 쓰는지 보는 이 층은 늘 쓰는 둘로 고정한다
  //   (방패·치료 계열과 몇몇은 이 빈 싸움터에서는 쓸 조건이 안 맞아 쓰지 않는다. 그것은 이 검사가 보려는 것이 아니다)
  await ev(() => { const pw0 = DS.pitWi; DS.pitWi = function (f, sd) { return f === 29 ? ['naruto', 'brook'] : pw0.apply(this, arguments); }; DS.ui.closeAll(); DS.pitRunStart(29); DS.G.pause = true; DS.pitWi = pw0; }); await L.sleep(1800);      // 멈춰 둔다: 기다리는 동안 싸움이 제멋대로 흘러가면 판마다 결과가 달라진다
  c = await ev(() => { const sim = DS.G.sim, s = DS.G.scn, ws = sim.units.filter(u => u.wiFoe); return { f: s.pit, wi: (s.wi || []).length, n: ws.length, names: ws.map(u => u.name), look: ws.every(u => DS.WI[u.wiFoe] && u.wiShow === u.wiFoe && u.ult === 'w_' + u.wiFoe && u.pitElite), L: ws.map(u => u.L), hp: ws.map(u => u.hp), boss: sim.units.filter(u => u.role === 'boss').length, side: ws.every(u => u.side === 'enemy'), cmds: sim.cmds().some(u => u.wiFoe) }; });
  A(c.f === 29 && c.wi === 2 && c.n === 2 && c.look && c.side && !c.cmds && c.boss >= 1, 'floor 29: two great figures are on the field as enemies with their own looks and ultimates (' + c.names.join(', ') + ')');
  // 싸움을 붙인다: 필살기를 쓰고, 우리 약초는 줄지 않는다 (우리 편이 쓰지 않는 한)
  c = await ev(async () => { const G = DS.G, sim = G.sim, ws = sim.units.filter(u => u.wiFoe); let ults = 0, said = 0, err = '', ours = 0, theirs = 0; const h0 = sim.inv.herb;
    // 우리 가주는 숨이 넘어가면 제 약초를 먹는다. 누가 먹었는지 세어, 위인이 먹은 것이 없는지를 본다.
    const use0 = sim.useItem; sim.useItem = function (u, key) { const r = use0.apply(this, arguments); if (r && key === 'herb') { if (u.wiFoe || u.side !== 'ally') theirs++; else ours++; } return r; };
    sim.units.forEach(u => { if (u.side === 'ally') { u.mhp = u.hp = 9e6; u.auto = false; } }); ws.forEach(u => { u.aggro = true; u.uc = 100; }); sim.combat = true; G.pause = true;
    const lead = sim.cmds()[0]; ws.forEach((u, i) => { const p = sim.freeNear(lead.x + 1 + i, lead.y, u.mt, 4); if (p) sim.moveTo(u, p.x, p.y); });
    try { for (let t = 0; t < 600; t++) { sim.tick(0.05); sim.drain().forEach(e => { if (e.t === 'ult' && ws.some(u => u.id === e.id)) ults++; if (e.t === 'say' && ws.some(u => u.id === e.id)) said++; }); if (t % 150 === 149) ws.forEach(u => { u.uc = 100; }); } } catch (e) { err = String(e && e.stack || e).slice(0, 200); }
    const herb = sim.inv.herb; const g0 = G.save.gold, w = ws.filter(u => !u.dead)[0] || ws[0];      // 싸우다 먼저 쓰러진 위인은 보상을 이미 냈다. 살아 있는 쪽으로 본다 let reward = null; sim.units.forEach(u => { if (u.side === 'ally') u.auto = true; });
    sim.hurt(w, 9e9, lead, {}); sim.drain().forEach(e => { if (e.t === 'reward') reward = e; });
    delete sim.useItem; return { ults, said, err, herb0: h0, herb, ours, theirs, dead: w.dead, reward, summ: sim.units.filter(u => u.role === 'summon' && u.side === 'enemy').length }; });
  A(!c.err && c.ults >= 1 && c.said >= 1 && c.theirs === 0 && c.herb0 - c.herb === c.ours, 'they speak (' + c.said + '), use their ultimates (' + c.ults + ' times) and never touch our herbs (' + c.herb0 + ' > ' + c.herb + ', ours ate ' + c.ours + ', theirs ' + c.theirs + ')' + (c.err ? ' ERR ' + c.err : ''));
  A(c.dead && c.reward && c.reward.gold > 0 && c.reward.exp > 0, 'beating one pays exp and gold (' + (c.reward ? c.reward.exp + ' exp, ' + c.reward.gold + ' gold' : '') + ')');
  await L.sleep(600); await shot('wi_floor');
  await ev(() => DS.pitEnd('quit')); await L.sleep(900);
  console.log('wi530 done');
};
