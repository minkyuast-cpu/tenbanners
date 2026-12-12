// 3.4.0 「연계」: 서로 다른 가주의 기술이 같은 적에게 이어 맞으면 더 아프다 · 뜨는 글 · 셋째 연계의 띠 · 「연계 기회」 빛 · 결과 창
//   H=844 OUT=<폴더> node tools/shot.js tools/t_combo340.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } });
    DS.pSync(s); s.opt.cine = 'full';
  });
  await ev(() => { DS.G.quiet = true; DS.comboForce = 1; DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(1500);

  // ── ① 규칙 ──
  let c = await ev(() => { var g = DS.G, sim = g.sim, SK = DS.SKILLS, B = DS.BAL.combo, o = { B: JSON.stringify(B) }; g.pause = true;
    var cm = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.dead; }), mc = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'merc' && !u.dead; })[0];
    var foe = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; })[0], foe2 = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; })[1];
    var S = SK[(cm[0].skills || []).filter(function (k) { var x = SK[k]; return x && x.tick && !x.ult && !x.item; })[0]], I = SK.i_firepot;
    o.cm = cm.length; delete foe.cmb; delete foe2.cmb; sim.cmbN = 0; sim.cmbTop = 0; var evs = [], e0 = sim.emit; sim.emit = function (e) { if (e && e.t === 'combo') evs.push(e.n); return e0.call(this, e); };
    o.a1 = sim.combo(cm[0], foe, S); o.a1b = sim.combo(cm[0], foe, S);            // 첫 사람: 덤 없음, 거듭 쳐도 그대로
    o.b = sim.combo(cm[1], foe, S); o.bb = sim.combo(cm[1], foe, S);              // 둘째 사람: +20%, 제 덤은 이어 받는다
    delete foe2.cmb; sim.combo(cm[0], foe2, S); sim.combo(cm[1], foe2, S); o.alt = sim.combo(cm[0], foe2, S); o.alt2 = sim.combo(cm[1], foe2, S); o.altN = foe2.cmb.n; delete foe2.cmb;      // 4.2.0: 둘이 번갈아 쳐도 둘째 단계
    o.c = sim.combo(cm[2], foe, S);                                                // 셋째: +40%
    o.d = sim.combo(cm[1], foe, S);                                                // 넷째도 +40% (더 오르지 않는다)
    o.n = foe.cmb.n; o.evs = evs.join(); o.cnt = sim.cmbN; o.top = sim.cmbTop;
    o.merc = mc ? sim.combo(mc, foe2, S) : 1; o.mercSt = !!foe2.cmb;               // 가문원은 잇지 않는다
    o.item = I ? sim.combo(cm[0], foe2, I) : 1; o.itemSt = !!foe2.cmb;             // 아이템 기술도
    o.foe = sim.combo(foe, cm[0], S);                                              // 적도
    sim.combo(cm[0], foe2, S); var t0 = sim.t; sim.t += B.win + 0.2; o.late = sim.combo(cm[1], foe2, S); o.lateN = foe2.cmb.n; sim.t = t0;   // 창이 닫힌 뒤: 처음부터
    var keep = DS.BAL.combo; DS.BAL.combo = null; delete foe2.cmb; o.off = sim.combo(cm[0], foe2, S); o.offSt = !!foe2.cmb; DS.BAL.combo = keep;
    sim.emit = e0; delete foe.cmb; delete foe2.cmb; sim.cmbN = 0; sim.cmbTop = 0; return o; });
  A(c.cm >= 3 && c.a1 === 1 && c.a1b === 1 && c.b === 1.2 && c.bb === 1.2 && c.c === 1.4 && c.d === 1.4 && c.n === 3, 'different lords chain on one foe: ×1, ×1.2, ×1.4 (and it stops at three) ' + JSON.stringify([c.a1, c.b, c.c, c.d]));
  A(c.alt === 1.2 && c.alt2 === 1.2 && c.altN === 2, 'two lords taking turns stay at the second step (' + c.alt + ' ' + c.alt2 + ' n ' + c.altN + ')');
  A(c.evs === '2,2,3,3' && c.cnt === 4 && c.top === 3, 'each link is announced (' + c.evs + ') and counted');
  A(c.merc === 1 && !c.mercSt && c.item === 1 && !c.itemSt && c.foe === 1, 'household members, item skills and enemies do not chain');
  A(c.late === 1 && c.lateN === 1 && c.off === 1 && !c.offSt, 'after three seconds the chain starts over; with the rule off nothing happens');

  // ── ② 진짜 기술로: 둘째 가주의 기술이 더 아프다 ──
  c = await ev(() => { var g = DS.G, sim = g.sim, SK = DS.SKILLS; var cm = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.dead; });
    var foe = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead && u.role !== 'boss'; })[0]; foe.mhp = foe.hp = 9e6; foe.def = foe.res = 0; delete foe.cmb;
    var pickSk = function (u) { return (u.skills || []).filter(function (k) { var x = SK[k]; return x && !x.ult && !x.item && x.tg === 'enemy' && x.eff && x.eff[0].t === 'dmg' && !x.eff[0].flat; })[0]; };
    var a = cm.filter(pickSk)[0], b = cm.filter(function (u) { return u !== a && pickSk(u); })[0]; if (!a || !b) return { skip: 1 };
    var hit = function (u) { var id = pickSk(u); u.mp = u.mmp = 999; u.cd = {}; u.busy = 0; u.gauge = 100; var got = 0, mul = 0, h0 = sim.hurt, c0 = sim.combo, r0 = sim.rand; sim.rand = function () { return 0.5; };
      sim.hurt = function (v, d, src) { if (src === u && v === foe && !got) got = d; return h0.apply(this, arguments); }; sim.combo = function (x, v) { var m = c0.apply(this, arguments); if (x === u && v === foe && !mul) mul = m; return m; };
      sim.cast(u, id, foe, true); for (var i = 0; i < 60 && !got; i++) sim.tick(0.05); sim.hurt = h0; sim.combo = c0; sim.rand = r0; return { d: got, m: mul }; };
    delete foe.cmb; var solo = hit(b); sim.t += 4; delete foe.cmb; hit(a); var link = hit(b);
    return { solo: solo.d, link: link.d, m0: solo.m, m1: link.m, r: +(link.d / Math.max(1, solo.d)).toFixed(2), last: DS.comboLast && DS.comboLast.n }; });
  if (!c.skip) A(c.m0 === 1 && c.m1 >= 1.2 && c.r >= 1.12 && c.r <= 1.5 && c.last >= 2, 'a real skill that follows another lord hits about 20% harder (' + c.solo + ' → ' + c.link + ', ×' + c.r + ')');

  // ── ③ 화면: 뜨는 글 · 띠 · 연계 기회 ──
  await ev(() => { DS.G.pause = false; }); await sleep(200);
  c = await ev(() => { var g = DS.G, sim = g.sim, V = g.view, cm = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.dead; }), foe = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; })[0];
    var S = DS.SKILLS[(cm[0].skills || []).filter(function (k) { var x = DS.SKILLS[k]; return x && x.tick && !x.ult && !x.item; })[0]]; delete foe.cmb; V.floats.length = 0;
    sim.combo(cm[0], foe, S); sim.combo(cm[1], foe, S); var f2 = V.floats.map(function (f) { return f.text; }).join('|'); sim.combo(cm[2], foe, S);
    var el = document.getElementById('cmbin'), r = el && el.getBoundingClientRect();
    return { f2: f2, f3: V.floats.map(function (f) { return f.text; }).join('|'), strip: el ? el.innerText.replace(/\n/g, ' ') : '', pe: el ? getComputedStyle(el).pointerEvents : '', top: r ? Math.round(r.top) : 0, hud: Math.round(document.getElementById('top').getBoundingClientRect().bottom), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await sleep(250); await shot('combo3');
  A(c.f2 === '연계 2' && /연계 3!/.test(c.f3), 'the foe shows 「연계 2」, then 「연계 3!」');
  A(/연계 3/.test(c.strip) && c.pe === 'none' && c.top >= c.hud - 2 && c.sw <= c.vw && !bad(c.strip), 'the third link sweeps a strip under the HUD without blocking taps: ' + c.strip);
  c = await ev(async () => { var g = DS.G, sim = g.sim, cm = sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.dead; }), me = sim.byId[g.sel], other = cm.filter(function (u) { return u !== me; })[0], foe = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; })[0];
    var S = DS.SKILLS[(other.skills || []).filter(function (k) { var x = DS.SKILLS[k]; return x && x.tick && !x.ult && !x.item; })[0]]; sim.combat = true; g.pause = true; me.cd = {}; me.mp = me.mmp;
    delete foe.cmb; sim.units.forEach(function (u) { if (u.side === 'enemy') delete u.cmb; }); await new Promise(function (r) { setTimeout(r, 400); }); var off = document.querySelector('#acts .arow.sk').classList.contains('cmbok');
    sim.combo(other, foe, S); await new Promise(function (r) { setTimeout(r, 450); }); var row = document.querySelector('#acts .arow.sk'), tag = document.getElementById('cmbtag'), tr = tag && tag.getBoundingClientRect();
    var o = { off: off, on: row.classList.contains('cmbok'), tag: tag && !tag.hidden ? tag.textContent : '', fs: tag ? parseFloat(getComputedStyle(tag).fontSize) : 0, inView: tr ? tr.left >= 0 && tr.right <= innerWidth && tr.top >= 0 : false };
    delete foe.cmb; sim.combo(me, foe, S); await new Promise(function (r) { setTimeout(r, 450); }); o.mine = document.querySelector('#acts .arow.sk').classList.contains('cmbok'); delete foe.cmb; return o; });
  await shot('chance');
  A(!c.off && c.on && c.tag === '연계 기회' && c.fs >= 12 && c.inView && !c.mine, 'when another lord has just hit, my skill row glows with 「연계 기회」 (not for my own hit)');

  // ── ④ 결과 창에 연계 수 ──
  await ev(() => { var sim = DS.G.sim; DS.G.pause = false; sim.cmbN = 4; sim.cmbTop = 3; });
  for (let i = 0; i < 120 && !(await ev(() => DS.G.sim && DS.G.sim.result)); i++) { await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 3, me, {}); }); }); await sleep(350); }
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov .result.res2 .kv'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
  c = await ev(() => { var k = document.querySelector('.ov .result.res2 .kv'); return { t: k ? k.innerText.replace(/\n/g, ' ') : '' }; });
  await shot('result');
  A(/연계 4번/.test(c.t) && /3연계까지/.test(c.t) && !bad(c.t), 'the result window counts the links: ' + c.t);
  console.log('PASS');
};
