// 4.2.0 규칙 고침: 내기의 골드는 이긴 자리에서 · 두 번째 길의 뒤틀림과 겹치는 카드는 안 나온다
//   · 마나초의 남은 대기 시간은 싸움터가 바뀌어도 이어진다 · 갱도 안에서 새로 고치면 들어갈 때의 체력으로
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } });
    DS.pSync(s); s.gold = 1000; s.items = s.items || {}; s.items.herb = 3; s.items.mana = 5;
  });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1200);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(200); }

  // ── ① 석 장: 두 번째 길의 「빈 가방」 판에는 가방을 못 쓰는 카드가, 「잠든 필살기」 판에는 필살 게이지 카드가 없다 ──
  let c = await ev(() => {
    var s = DS.G.save, C = DS.TAC, base = DS.scn(14), out = { ni: [], nu: [], plain: {}, three: true };
    for (var n = 0; n < 60; n++) {
      var a = DS.tacOffer(s, Object.assign(Object.create(base), { r2: { tw: 'noitem', p: 1 } }), n), b = DS.tacOffer(s, Object.assign(Object.create(base), { r2: { tw: 'noult', p: 1 } }), n), p = DS.tacOffer(s, base, n);
      a.forEach(function (k) { if (C[k].noitem) out.ni.push(n + ':' + k); }); b.forEach(function (k) { if (C[k].a && C[k].a.ult) out.nu.push(n + ':' + k); });
      p.forEach(function (k) { out.plain[k] = 1; });
      [a, b, p].forEach(function (o) { if (o.length !== 3 || o[0] === o[1] || C[o[0]].k !== 't' || C[o[1]].k !== 't' || C[o[2]].k !== 'b') out.three = false; });
    }
    out.plainHas = !!(out.plain.allout && out.plain.b_bare && out.plain.focus && out.plain.burst);
    return out;
  });
  A(c.three, 'every offer is still two different tactics and one wager');
  A(c.ni.length === 0, 'an empty-bag road never offers a no-bag card (' + c.ni.slice(0, 4).join() + ')');
  A(c.nu.length === 0, 'a sleeping-ultimate road never offers an ultimate-gauge card (' + c.nu.slice(0, 4).join() + ')');
  A(c.plainHas, 'ordinary battles still offer those cards');

  // ── ② 내기: 이긴 그 자리에서 골드를 받고 저장된다 (결과 창을 보기 전) ──
  const offer = await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(14)); return DS.tacOffer(DS.G.save, DS.scn(14)); }); await sleep(500);
  const bet = offer[2];
  await page.click('.ov .tacc[data-tac="' + bet + '"]'); await sleep(250);
  const g0 = await ev(() => DS.G.save.gold);
  await page.click('#goScn'); await sleep(700); await L.skipStory(page); await sleep(900);
  c = await ev(() => ({ cur: DS.tacCur(), n: DS.G.save.tac.n[14] || 0, bw: DS.G.save.tac.bw }));
  A(c.cur === bet && c.n === 0 && c.bw === 0, 'the wager is on and the cards have not turned over yet (' + JSON.stringify(c) + ')');
  // 마나초를 하나 쓴다 (③ 에서 남은 시간을 본다)
  await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel] || sim.cmds()[0]; me.mp = 0; me.gauge = 100; window.__used = sim.useItem(me, 'mana'); window.__left = (sim.manaT || 0) - sim.t; });
  c = await ev(() => ({ used: window.__used, left: window.__left }));
  const noBag = await ev((k) => !!DS.TAC[k].noitem, bet);
  if (!noBag) A(c.used && c.left > 50, 'a mana herb starts the party lock (' + JSON.stringify(c) + ')');
  for (let i = 0; i < 120 && !(await ev(() => DS.G.sim && DS.G.sim.result)); i++) { await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 3, me, {}); }); }); await sleep(120); }
  await sleep(250);
  c = await ev((k) => { var s = DS.G.save, raw = null; try { for (var i = 0; i < localStorage.length; i++) { var v = localStorage.getItem(localStorage.key(i)); if (v && v.indexOf('"tac"') >= 0) raw = v; } } catch (x) {} var m = raw && raw.match(/"bw":(\d+)/);
    return { win: DS.G.sim.result === 'win', res: !!document.querySelector('.ov .result.res2'), bw: s.tac.bw, n: s.tac.n[14], gold: s.gold, want: DS.tacBonus(DS.scn(14), k, true), savedBw: m ? +m[1] : -1 }; }, bet);
  A(c.win && !c.res, 'the battle is won and the result window is not up yet');
  A(c.bw === 1 && c.n === 1 && c.gold - g0 >= c.want && c.want > 0, 'the wager is already paid and counted at the moment of victory (+' + (c.gold - g0) + ', bonus ' + c.want + ')');
  A(c.savedBw === 1, 'and the save on disk has it (' + c.savedBw + ')');
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov .result.res2 .tacres'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
  const g1 = await ev(() => ({ gold: DS.G.save.gold, bw: DS.G.save.tac.bw, line: (document.querySelector('.ov .result.res2 .tacres') || {}).innerText || '' }));
  A(/내기에서 이겼다/.test(g1.line) && g1.bw === 1, 'the result window shows the line and does not pay twice (' + g1.line.replace(/\n/g, ' ') + ', bw ' + g1.bw + ')');
  await shot('result');

  // ── ③ 마나초의 남은 대기 시간은 지역이 바뀌어도 이어진다 ──
  await L.closeAll(page); await sleep(1500); await L.closeAll(page); await sleep(500);
  c = await ev(() => { DS.ui.closeAll(); var sim = DS.G.sim; sim.manaT = sim.t + 40; sim.endoT = sim.t + 9; var old = sim; DS.enterZone('dawn'); var n = DS.G.sim; return { same: n === old, mana: (n.manaT || 0) - n.t, endo: (n.endoT || 0) - n.t }; }); await sleep(900);
  A(!c.same && c.mana > 38 && c.mana <= 40.5 && c.endo > 7 && c.endo <= 9.5, 'the herb locks carry over to the next field (' + JSON.stringify(c) + ')');
  c = await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel] || sim.cmds()[0]; me.mp = 0; me.gauge = 100; var n0 = sim.inv.mana; var ok = sim.useItem(me, 'mana'); return { ok: ok, n0: n0, n1: sim.inv.mana }; });
  A(!c.ok && c.n0 === c.n1, 'so a second herb is still refused there (' + JSON.stringify(c) + ')');
  for (let i = 0; i < 4; i++) { await L.closeAll(page); await sleep(200); }

  // ── ④ 갱도: 들어갈 때의 체력 · 마나가 저장에 적히고, 불러올 때 그것으로 돌아간다 ──
  c = await ev(() => {
    var s = DS.G.save; DS.charList(s).forEach(function (c) { c.hp = 0.2; c.mp = 0.1; });
    var ok = DS.pitRunStart(1); return { ok: ok, pv: s.pitVit ? JSON.stringify(s.pitVit) : '' };
  }); await sleep(1200);
  A(c.ok && /\[0\.2,0\.1\]/.test(c.pv), 'entering the pit writes the entry health and mana into the save (' + c.pv.slice(0, 80) + ')');
  c = await ev(() => {
    var s = DS.G.save; DS.charList(s).forEach(function (c) { c.hp = 1; c.mp = 1; });      // 갱도 안에서 숨을 돌려 다 나았다
    var copy = JSON.parse(JSON.stringify(s)), f = DS.fixSave(copy);
    return { vit: DS.charList(f).map(function (c) { return c.hp + '/' + c.mp; }).join(' '), gone: f.pitVit == null, live: DS.charList(s).map(function (c) { return c.hp + '/' + c.mp; }).join(' ') };
  });
  A(/^0\.2\/0\.1( |$)/.test(c.vit) && c.vit.split(' ').every(function (v) { return /\/0\.1$/.test(v); }) && c.gone, 'loading a save made inside the pit goes back to the entry values (' + c.vit + ')');
  A(/^(1\/1 ?)+$/.test(c.live), 'the running game itself is not touched (' + c.live + ')');
  console.log('PASS');
};
