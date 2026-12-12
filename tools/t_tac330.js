// 3.3.0 「작전 카드」: 입장 창의 석 장 · 고르기 / 내려놓기 · 싸움에 걸리는 배율 · 내기 보상 · 들어갈 때마다 바뀌는 석 장
//   H=844 OUT=<폴더> node tools/shot.js tools/t_tac330.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } });
    DS.pSync(s); s.opt.cine = 'full'; s.gold = 1000; s.items = s.items || {}; s.items.herb = 3; s.items.mana = 2;
  });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1500); await L.closeAll(page); await sleep(600);

  // ── ① 표 · 석 장 고르기 ──
  let c = await ev(() => { var s = DS.G.save, C = DS.TAC, ks = Object.keys(C), o = { n: ks.length, t: DS.TAC_T.length, b: DS.TAC_B.length, txt: ks.map(function (k) { return C[k].n + ' ' + C[k].up + ' ' + C[k].dn; }).join(' / '), offers: [], same: true, kinds: true, distinct: true, pit: DS.tacOffer(s, DS.pit(1)).length };
    for (var id = 1; id <= 30; id++) { var sc = DS.scn(id), a = DS.tacOffer(s, sc, 0), b = DS.tacOffer(s, sc, 0); o.offers.push(a.join('+')); if (a.join() !== b.join()) o.same = false; if (a.length !== 3 || C[a[0]].k !== 't' || C[a[1]].k !== 't' || C[a[2]].k !== 'b') o.kinds = false; if (a[0] === a[1]) o.distinct = false; }
    var d = 0; for (var n = 0; n < 12; n++) if (DS.tacOffer(s, DS.scn(14), n).join() !== DS.tacOffer(s, DS.scn(14), n + 1).join()) d++; o.changes = d;
    o.uniq = Object.keys(o.offers.reduce(function (m, x) { m[x] = 1; return m; }, {})).length; return o; });
  A(c.n === 12 && c.t === 7 && c.b === 5 && !bad(c.txt), 'twelve cards: seven tactics, five wagers, clean text');
  A(c.same && c.kinds && c.distinct && c.pit === 0, 'every scenario offers two different tactics and one wager, the same three each time you look (none in the pit)');
  A(c.changes >= 8 && c.uniq >= 12, 'the three change after each attempt (' + c.changes + ' of 12) and differ between scenarios (' + c.uniq + ' sets over 30)');

  // ── ② 엔진: 배율 ──
  c = await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel], o = {}, keep = { tac: sim.tac, add: sim.add, inv: sim.inv, hero: sim.heroId };
    sim.heroId = me.id; var S = DS.SKILLS[(me.skills || []).filter(function (k) { var x = DS.SKILLS[k]; return x && x.tick && !x.ult && !x.item; })[0]];
    o.base = [sim.bf(me, 'atk'), sim.bf(me, 'def'), sim.skCd(me, S), sim.ultUp(me)];
    DS.tacApply(sim, 'vanguard'); o.van = [+sim.bf(me, 'atk').toFixed(3), sim.tac.a.heroTake];
    var hp0 = me.hp = me.mhp; sim.hurt(me, 100, null, {}); o.take = hp0 - me.hp; me.hp = me.mhp;
    DS.tacApply(sim, 'wall'); o.wall = [+sim.bf(me, 'atk').toFixed(3), +sim.bf(me, 'def').toFixed(3)];
    DS.tacApply(sim, 'focus'); o.focus = [sim.skCd(me, S), +sim.ultUp(me).toFixed(3)];
    DS.tacApply(sim, 'burst'); o.burst = [sim.skCd(me, S), +sim.ultUp(me).toFixed(3)];
    DS.tacApply(sim, 'swift'); o.swift = [sim.tk(me, 'spd'), +sim.bf(me, 'def').toFixed(3)];
    DS.tacApply(sim, 'allout'); o.allout = [+sim.bf(me, 'atk').toFixed(3), Object.keys(sim.inv).length]; sim.inv = keep.inv;
    var foe = { side: 'enemy', role: 'mob', atk: 10, def: 1, res: 1, spd: 10, hp: 100, x: me.x + 3, y: me.y, skills: [], name: '시험', sprite: 'slime' };
    DS.tacApply(sim, 'b_all'); var f = sim.add(foe); o.bet = f ? [f.mhp, +sim.bf(f, 'atk').toFixed(3), +sim.bf(me, 'atk').toFixed(3)] : null; if (f) { sim.unplace(f); f.dead = true; sim.units.splice(sim.units.indexOf(f), 1); delete sim.byId[f.id]; }
    sim.tac = keep.tac; sim.add = keep.add; sim.heroId = keep.hero; delete sim.tacKey; o.after = sim.bf(me, 'atk'); return o; });
  A(c.base[0] === 1 && c.van[0] === 1.4 && c.take >= 120 && c.take <= 130, '선봉: the lord hits 40% harder and takes 25% more (100 → ' + c.take + ')');
  A(c.wall[0] === 0.85 && c.wall[1] === 1.35 && c.swift[0] === 1.2 && c.swift[1] === 0.8 && c.allout[0] === 1.2 && c.allout[1] === 0, '철벽 · 속전속결 · 배수진 change attack, defence, speed and lock the bag ' + JSON.stringify([c.wall, c.swift, c.allout]));
  A(Math.abs(c.focus[0] - c.base[2] * 0.65) < 0.11 && c.focus[1] === 0.5 && Math.abs(c.burst[0] - c.base[2] * 1.4) < 0.11 && c.burst[1] === 2, '한 호흡 · 필살의 날 trade reuse time against the ultimate gauge ' + JSON.stringify([c.base[2], c.focus, c.burst]));
  A(c.bet && c.bet[0] === 120 && c.bet[1] === 1.2 && c.bet[2] === 1 && c.after === 1, 'a wager makes foes that arrive later stronger too (hp 100 → ' + (c.bet && c.bet[0]) + ', attack ×' + (c.bet && c.bet[1]) + '), ours stay the same');

  // ── ③ 입장 창 ──
  await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(14)); }); await sleep(900);
  c = await ev(() => { var o = document.querySelector('.ov .sb.gate'), g = o.querySelector('.tacg'), cs = [].slice.call(g.querySelectorAll('.tacc')), r = g.getBoundingClientRect(), sb = o.getBoundingClientRect();
    return { n: cs.length, kinds: cs.map(function (b) { return b.classList.contains('b') ? 'b' : 't'; }).join(''), keys: cs.map(function (b) { return b.dataset.tac; }), want: DS.tacOffer(DS.G.save, DS.scn(14)), on: g.querySelectorAll('.tacc.on').length, txt: g.innerText,
      minW: Math.min.apply(null, cs.map(function (b) { return b.getBoundingClientRect().width; })), minH: Math.min.apply(null, cs.map(function (b) { return b.getBoundingClientRect().height; })), over: cs.some(function (b) { return b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1; }), inW: r.left >= sb.left - 1 && r.right <= sb.right + 1, sw: document.documentElement.scrollWidth, vw: innerWidth, sel: g.querySelector('.tacsel').textContent,
      small: [].slice.call(g.querySelectorAll('.up, .dn, small, .tacsel')).map(function (e) { return parseFloat(getComputedStyle(e).fontSize); }).sort(function (a, b) { return a - b; })[0] }; });
  await shot('gate_cards');
  A(c.n === 3 && c.kinds === 'ttb' && c.keys.join() === c.want.join() && c.on === 0 && /안 골라도 된다/.test(c.txt) && !bad(c.txt), 'the gate shows three cards (two tactics, one wager), none picked: ' + c.keys.join());
  A(c.minW >= 96 && c.minH >= 90 && !c.over && c.inW && c.sw <= c.vw && c.small >= 12, 'cards are easy to press and read (' + Math.round(c.minW) + '×' + Math.round(c.minH) + ', smallest text ' + c.small + 'px), nothing clipped');
  const keys = c.keys, betKey = keys[2];
  await page.click('.ov .tacc[data-tac="' + keys[0] + '"]'); await sleep(250);
  c = await ev(() => ({ on: [].map.call(document.querySelectorAll('.ov .tacc.on'), function (b) { return b.dataset.tac; }), sel: document.querySelector('.ov .tacsel').textContent, pk: DS.tacPicked(DS.scn(14)) }));
  A(c.on.length === 1 && c.on[0] === keys[0] && c.pk === keys[0] && /들고 들어간다/.test(c.sel), 'a tap picks a card: ' + c.sel);
  await page.click('.ov .tacc[data-tac="' + keys[0] + '"]'); await sleep(250);
  c = await ev(() => ({ on: document.querySelectorAll('.ov .tacc.on').length, pk: DS.tacPicked(DS.scn(14)) }));
  A(c.on === 0 && c.pk === '', 'tapping it again puts it down');
  await page.click('.ov .tacc[data-tac="' + keys[1] + '"]'); await sleep(200); await page.click('.ov .tacc[data-tac="' + betKey + '"]'); await sleep(250);
  c = await ev(() => ({ on: [].map.call(document.querySelectorAll('.ov .tacc.on'), function (b) { return b.dataset.tac; }) }));
  await shot('gate_picked');
  A(c.on.length === 1 && c.on[0] === betKey, 'only one card at a time (the wager replaces the tactic)');

  // ── ④ 들어간다: 싸움에 걸리고, 첫머리에 카드가 뜬다 ──
  const gold0 = await ev(() => DS.G.save.gold), n0 = await ev(() => (DS.G.save.tac && DS.G.save.tac.n[14]) || 0);
  await ev(() => { DS.tacForce = 1; }); await page.click('#goScn'); await sleep(700); await L.skipStory(page); await sleep(900);
  c = await ev((k) => { var sim = DS.G.sim, el = document.getElementById('tacin'), C = DS.TAC[k]; return { key: sim.tacKey, cur: DS.tacCur(), tac: JSON.stringify(sim.tac), zs: document.getElementById('zSub').textContent, cut: el ? el.innerText.replace(/\n/g, ' ') : '', n: (DS.G.save.tac && DS.G.save.tac.n[14]) || 0, noitem: document.getElementById('s-game').classList.contains('tac-noitem'), wantNo: !!C.noitem, inv: Object.keys(sim.inv).length, pe: el ? getComputedStyle(el).pointerEvents : '' }; }, betKey);
  await shot('cutin');
  A(c.key === betKey && c.cur === betKey && c.n === n0 && new RegExp('내기 ').test(c.zs), 'the wager rides into the battle (' + c.zs + ', ' + c.tac + ')');
  A(/내기/.test(c.cut) && c.pe === 'none' && c.noitem === c.wantNo && (c.wantNo ? c.inv === 0 : c.inv > 0), 'the card shows at the start without blocking taps: ' + c.cut);
  await sleep(2600);
  A(await ev(() => !document.getElementById('tacin')), 'the card leaves by itself');
  // 이긴다 (적을 모두 쓰러뜨린다)
  for (let i = 0; i < 120 && !(await ev(() => DS.G.sim && DS.G.sim.result)); i++) { await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 3, me, {}); }); }); await sleep(350); }
  A(await ev(() => DS.G.sim.result === 'win'), 'the battle is won');
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov .result.res2 .tacres'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
  c = await ev((k) => { var r = document.querySelector('.ov .result.res2 .tacres'), s = DS.G.save; return { t: r ? r.innerText.replace(/\n/g, ' ') : '', gold: s.gold, want: DS.tacBonus(DS.scn(14), k, true), bw: s.tac.bw, last: DS.tacLast, n: s.tac.n[14], mark: document.getElementById('s-game').classList.contains('tac-noitem') || document.getElementById('s-game').classList.contains('r2-noitem') }; }, betKey);
  await shot('result');
  A(/내기/.test(c.t) && /내기에서 이겼다/.test(c.t) && c.want > 0 && new RegExp('\\+' + c.want.toLocaleString('en-US') + '골드').test(c.t) && c.bw === 1 && !bad(c.t), 'the result window pays the wager: ' + c.t);
  A(c.n === n0 + 1, 'the three cards turn over once the battle is decided, not on entry (' + n0 + ' → ' + c.n + ')');
  A(!c.mark, 'the no-bag mark is gone by the time the result shows');
  A(c.gold - gold0 >= c.want, 'gold went up by at least the wager bonus (+' + (c.gold - gold0) + ', bonus ' + c.want + ')');

  // ── ⑤ 다시 들어가려 하면 석 장이 바뀌어 있고, 고른 것은 남지 않는다 ──
  await L.closeAll(page); await sleep(1500); await L.closeAll(page); await sleep(500);
  c = await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(14)); var g = document.querySelector('.ov .tacg'); return { keys: [].map.call(g.querySelectorAll('.tacc'), function (b) { return b.dataset.tac; }), on: g.querySelectorAll('.on').length, noitem: document.getElementById('s-game').classList.contains('tac-noitem'), cur: DS.tacCur() }; });
  A(c.keys.length === 3 && c.on === 0 && !c.noitem && c.cur === '', 'next time nothing is picked and the battle mark is gone: ' + c.keys.join());
  // 카드 없이 들어가면 평소대로
  await page.click('#goScn'); await sleep(700); await L.skipStory(page); await sleep(700);
  c = await ev(() => ({ tac: DS.G.sim.tac || null, key: DS.G.sim.tacKey || '', zs: document.getElementById('zSub').textContent, cut: !!document.getElementById('tacin') }));
  A(!c.tac && !c.key && !/작전|내기/.test(c.zs) && !c.cut, 'without a card the battle is the usual one (' + c.zs + ')');
  c = await ev(() => DS.G.save.tac.n[14]);
  A(c === n0 + 1, 'walking in does not turn the cards over (a retreat brings the same three back): ' + c);

  // ── ⑥ 가로 화면 ──
  await ev(() => { DS.G.sim.units.forEach(function (u) { if (u.side === 'ally') u.hp = u.mhp; }); DS.G.pause = true; });
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(500);
  c = await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(15)); var o = document.querySelector('.ov .sb.gate'), cs = [].slice.call(o.querySelectorAll('.tacc')); return { n: cs.length, over: cs.some(function (b) { return b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1; }), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await sleep(700); await shot('gate_land');
  A(c.n === 3 && !c.over && c.sw <= c.vw, 'landscape: the three cards fit');
  await page.setViewportSize({ width: 390, height: 844 });
  console.log('PASS');
};
