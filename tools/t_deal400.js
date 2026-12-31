// 4.0.0 「어스름의 거래」: 갱도 세 층마다 카드 석 장 · 쌓이는 힘 · 적도 세진다 · 층 골드 덤 · 결과 창
//   H=844 OUT=<폴더> node tools/shot.js tools/t_deal400.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 70; b.exp = 0; } });
    DS.pSync(s); s.opt.cine = 'full';
  });
  // ── ① 규칙 ──
  let c = await ev(() => { var D = DS.DEAL, o = {}; var m = DS.dealMul(['blade', 'blade', 'hand', 'lord']);
    o.a = JSON.stringify(m.a); o.atk = +m.a.atk.toFixed(4); o.cd = m.a.cd; o.hero = m.a.heroAtk; o.eatk = +m.e.atk.toFixed(4); o.ehp = +m.e.hp.toFixed(4); o.n = m.n;
    o.want = [+(1.15 * 1.15).toFixed(4), +Math.pow(D.e.atk, 4).toFixed(4), +Math.pow(D.e.hp, 4).toFixed(4)];
    var run = { deals: ['blade', 'blade', 'blade', 'hide'] }, of = DS.dealOffer(run, function () { return 0; }); o.of = of.join(); o.noMax = of.indexOf('blade') < 0 && of.length === 3 && of[0] !== of[1] && of[1] !== of[2];
    var all = []; Object.keys(D.up).forEach(function (k) { all.push(k, k, k); }); o.none = DS.dealOffer({ deals: all }).length;
    o.gold = DS.dealGold(DS.pit(10), 3); o.g0 = DS.dealGold(DS.pit(10), 0); o.base = DS.scnGold(DS.pit(10)); o.txt = Object.keys(D.up).map(function (k) { return D.up[k].n + ' ' + D.up[k].t; }).join(' / '); return o; });
  A(c.n === 4 && c.atk === c.want[0] && c.cd === 0.8 && c.hero === 1.3 && c.eatk === c.want[1] && c.ehp === c.want[2], 'cards stack by multiplying, and each card raises the enemy too: ' + c.a + ' / enemy ×' + c.eatk + ' ×' + c.ehp);
  A(c.noMax && c.none === 0, 'three different cards are offered, never one already held three times (' + c.of + ')');
  A(c.g0 === 0 && c.gold === Math.round(c.base * 0.3) && !bad(c.txt), 'each held card adds 10% of the floor gold (' + c.base + ' → +' + c.gold + ')');

  // ── ② 갱도: 세 층째에 창이 뜬다 ──
  await ev(() => { DS.G.quiet = true; DS.dealForce = 1; DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.pitRunStart(1); }); await sleep(1200);
  const clear = async () => { for (let i = 0; i < 60; i++) { const st = await ev(() => { var g = DS.G, sim = g.sim; if (!sim || !g.scn || !g.scn.pit) return 'no'; if (g.pitRun.rest || document.querySelector('.ov.dealov')) return 'rest'; var me = sim.byId[g.sel]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 3, me, {}); }); return 'hit'; }); if (st === 'rest') return; await sleep(250); } };
  const floor = async (n) => { for (let i = 0; i < 60; i++) { if (await ev((n) => DS.G.scn && DS.G.scn.pit === n && !DS.G.pitRun.rest, n)) return true; await sleep(200); } return false; };
  await clear(); await sleep(500);
  c = await ev(() => ({ f: DS.G.scn.pit, ov: !!document.querySelector('.ov.dealov'), n: DS.G.pitRun.cleared }));
  A(!c.ov, 'no cards after the first floor');
  A(await floor(2), 'floor 2'); await clear(); await sleep(400);
  A(await floor(3), 'floor 3');
  await ev(() => { DS.G.quiet = false; DS.G.pitRun.best0 = 2; }); await clear(); await sleep(700);
  c = await ev(() => { var e = document.getElementById('pitnew'), r = e && e.getBoundingClientRect(); return { t: e ? e.innerText.replace(/\s+/g, ' ') : '', rec: DS.pitRecLast, pe: e ? getComputedStyle(e).pointerEvents : '', top: r ? Math.round(r.top) : 0, hud: Math.round(document.getElementById('top').getBoundingClientRect().bottom) }; });
  await shot('record');
  A(c.rec === 3 && /새 기록 3층/.test(c.t) && c.pe === 'none' && c.top >= c.hud - 2, 'passing the old best floor sweeps a 「새 기록」 strip once: ' + c.t);
  await sleep(1600);
  c = await ev(() => { var o = document.querySelector('.ov.dealov'), cs = o ? [].slice.call(o.querySelectorAll('.dealc')) : [], skip = o && o.querySelector('[data-dealskip]'), R = function (e) { var r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
    return { ov: !!o, n: cs.length, txt: o ? o.innerText.replace(/\n+/g, ' / ') : '', direct: !o.querySelector('[data-dealgo]') && cs.every(b => !b.disabled), rc: cs.map(R), fs: cs.map(function (b) { return Math.min.apply(null, [].map.call(b.querySelectorAll('b, span span, small'), function (e) { return parseFloat(getComputedStyle(e).fontSize); })); }), skip: skip ? R(skip) : null, sw: document.documentElement.scrollWidth, vw: innerWidth, vh: innerHeight, rest: DS.G.pitRun.rest, f: DS.G.scn.pit }; });
  await shot('offer');
  A(c.ov && c.n === 3 && c.direct && /어스름의 거래/.test(c.txt) && /적도 조금 세진다/.test(c.txt) && !bad(c.txt), 'after the third floor three cards appear: ' + c.txt.slice(0, 200));
  A(c.rc.every(function (r) { return r[0] >= 0 && r[2] <= c.vw && r[3] <= c.vh && r[2] - r[0] >= 88; }) && c.fs.every(function (f) { return f >= 12; }) && c.skip[3] <= c.vh && c.skip[3] - c.skip[1] >= 44 && c.sw <= c.vw, 'cards and the button fit the screen and are big enough ' + JSON.stringify(c.rc));
  await sleep(1500);
  c = await ev(() => ({ f: DS.G.scn.pit, rest: DS.G.pitRun.rest, ov: !!document.querySelector('.ov.dealov') }));
  A(c.f === 3 && c.rest && c.ov, 'the next floor waits while the cards are open');
  // 한 번 누르면 바로 받고, 닫히는 중에 다시 눌러도 더 받을 수 없다.
  const key = await ev(() => {
    const o = document.querySelector('.ov.dealov'), cards = o.querySelectorAll('.dealc');
    cards[1].addEventListener('click', () => setTimeout(() => {
      cards[0].click(); cards[2].click(); o.querySelector('[data-dealskip]').click();
    }, 0), {once:true});
    return cards[1].dataset.deal;
  });
  await page.click('.ov.dealov .dealc:nth-child(2)');
  await sleep(1500);
  c = await ev((key) => { var run = DS.G.pitRun, chip = document.getElementById('dealchip'); return { ov: !!document.querySelector('.ov.dealov'), deals: run.deals.join(), ok: run.deals.length === 1 && run.deals[0] === key, chip: chip && !chip.hidden ? chip.textContent : '' }; }, key);
  A(!c.ov && c.ok, 'the card is taken and the window closes (' + c.deals + ')');
  // 다음 층: 카드가 걸려 있다
  await ev(() => { DS.G.quiet = true; });
  A(await floor(4), 'floor 4 starts after the pick');
  c = await ev((key) => { var g = DS.G, sim = g.sim, D = DS.DEAL, up = D.up[key], st = Object.keys(up.a)[0], foe = sim.units.filter(function (u) { return u.side === 'enemy'; })[0], chip = document.getElementById('dealchip'), cr = chip && chip.getBoundingClientRect();
    return { a: sim.tac && sim.tac.a[st], want: up.a[st], e: sim.tac && sim.tac.e.atk, we: D.e.atk, hpUp: !!foe._dealHp, n: sim.dealN, chip: chip && !chip.hidden ? chip.textContent : '', inView: cr ? cr.right <= innerWidth && cr.top > 0 : false, g0: g.save.gold }; }, key);
  await shot('floor4');
  A(c.a === c.want && c.e === c.we && c.hpUp && c.n === 1, 'on the next floor the card is in force and the enemy is stronger');
  A(/거래\s*1/.test(c.chip) && c.inView, 'a small chip shows how many cards are held: ' + c.chip);
  // 층 골드 덤
  const g0 = await ev(() => DS.G.save.gold);
  await clear(); await sleep(300);
  c = await ev(() => ({ dg: DS.G.pitRun.dealGold || 0, want: DS.dealGold(DS.pit(4), 1), ov: !!document.querySelector('.ov.dealov') }));
  A(c.dg === c.want && c.dg > 0 && !c.ov, 'clearing a floor with one card pays the extra floor gold (+' + c.dg + ')');
  // 모은 것 보기
  A(await floor(5), 'floor 5');
  await ev(() => { DS.G.pause = true; DS.dealTake('blade'); DS.dealTake('blade'); DS.dealList(); }); await sleep(500);
  c = await ev(() => { var o = document.querySelector('.ov.dealov .deal-list'); return { t: o ? o.innerText.replace(/\n+/g, ' / ') : '', li: o ? o.querySelectorAll('.deal-sum li').length : 0 }; });
  await shot('list');
  A(c.li >= 1 && /모은 거래 3장/.test(c.t) && /[23]겹/.test(c.t) && /층 골드 \+30%/.test(c.t) && !bad(c.t), 'the chip opens the list: ' + c.t.slice(0, 220));
  await ev(() => { DS.ui.closeAll(); });
  // 직접 건너뛴 선택은 이번 제안에만 적용한다.
  c = await ev(() => {
    const g=DS.G, run=g.pitRun, n=run.deals.length;
    g.quiet=true; run.cleared=6; run.rest=true; DS.dealForce=true;
    try {
      DS.pitDealWin(run,g.scn);
      const o=DS.dealOpen;
      o.querySelector('[data-dealskip]').click();
      o.querySelector('.dealc').click();
      return !DS.dealOpen && !run.dealOff && run.deals.length===n;
    } finally { DS.dealForce=false; }
  });
  A(c, 'skipping one offer keeps the next one available');
  // 손대지 않으면 저절로 지나가고, 그 갱도에서는 더 묻지 않는다 (자동으로 돌리는 판이 멈추지 않게)
  c = await ev(async () => { var g = DS.G, run = g.pitRun, D = DS.DEAL, w0 = D.wait, o = {}; D.wait = 2; g.quiet = false; run.cleared = 6; run.rest = true; var n0 = run.deals.length;
    DS.pitDealWin(run, g.scn); await new Promise(function (r) { setTimeout(r, 1500); }); var ov = document.querySelector('.ov.dealov'); o.open = !!ov; o.skip = ov ? ov.querySelector('[data-dealskip]').textContent : '';
    await new Promise(function (r) { setTimeout(r, 2600); }); o.gone = !document.querySelector('.ov.dealov'); o.off = run.dealOff; o.same = run.deals.length === n0;
    run.cleared = 9; DS.pitDealWin(run, g.scn); await new Promise(function (r) { setTimeout(r, 1300); }); o.again = !!document.querySelector('.ov.dealov'); D.wait = w0; g.quiet = true; run.rest = false; run.cleared = 4; return o; });
  A(c.open && /안 받고 내려간다 \(\d+\)/.test(c.skip) && c.gone && c.off === 1 && c.same && !c.again, 'left alone, the cards pass by themselves and are not offered again in that run ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); DS.G.pause = false; });
  // 끝: 결과 창
  await ev(() => { DS.pitEnd('quit'); });
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov .result.pitres .kv'))); i++) await sleep(250);
  await sleep(400);
  c = await ev(() => { var k = document.querySelector('.ov .result.pitres .kv'), chip = document.getElementById('dealchip'); return { t: k ? k.innerText.replace(/\n+/g, ' ') : '', chip: chip ? chip.hidden : true }; });
  await shot('result');
  A(/어스름의 거래 3장/.test(c.t) && /골드 \+/.test(c.t) && !bad(c.t), 'the run result counts the cards: ' + c.t);
  // 새 판은 빈손으로
  await ev(() => { DS.ui.closeAll(); }); await sleep(1500);
  c = await ev(async () => { var g = DS.G; for (var i = 0; i < 20 && g.scn; i++) await new Promise(function (r) { setTimeout(r, 200); }); DS.ui.closeAll(); var ok = DS.pitRunStart(1); await new Promise(function (r) { setTimeout(r, 800); }); var chip = document.getElementById('dealchip'); return { ok: ok, deals: (g.pitRun.deals || []).length, tac: !!(g.sim && g.sim.tac), chip: chip ? chip.hidden : true }; });
  A(c.ok && c.deals === 0 && !c.tac && c.chip, 'a new run starts with no cards');
  console.log('PASS');
};
