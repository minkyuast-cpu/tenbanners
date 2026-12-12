// 4.0.0: 4판 맞이 (다섯 장면) · 맞이 선물 · 연속 처치
//   H=844 OUT=<폴더> node tools/shot.js tools/t_v400.js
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
  // ── ① 연속 처치 ──
  await ev(() => { DS.G.quiet = true; DS.streakForce = 1; DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(1500);
  let c = await ev(async () => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel], o = {}; g.pause = true; await new Promise(function (r) { setTimeout(r, 400); });
    var foes = function () { return sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead && u.role !== 'boss'; }); }, k = function () { var f = foes()[0]; sim.hurt(f, f.mhp * 5, me, {}); }, el = function () { return document.getElementById('streak'); };
    o.n0 = foes().length; sim.t += 6; if (el()) el().hidden = true; k(); k(); o.two = !!(el() && !el().hidden); k();
    var e = el(), r = e && e.getBoundingClientRect(); o.three = e && !e.hidden ? e.innerText.replace(/\s+/g, ' ') : ''; o.cls3 = e ? e.className : ''; o.inView = r ? r.right <= innerWidth && r.left >= 0 && r.top > 0 : false; o.pe = e ? getComputedStyle(e).pointerEvents : '';
    k(); k(); o.five = e.innerText.replace(/\s+/g, ' '); o.cls5 = e.className; o.one = document.querySelectorAll('#streak').length; o.now = DS.streakNow();
    sim.t += 5; k(); o.after = DS.streakNow(); return o; });
  await shot('streak');
  A(c.n0 >= 6 && !c.two && /^3 연속 처치$/.test(c.three) && /t1/.test(c.cls3) && c.inView && c.pe === 'none', 'the third kill in a row shows 「' + c.three + '」 at the side, without blocking taps ' + JSON.stringify([c.n0, c.two, c.cls3, c.inView, c.pe]));
  A(/^5 연속 처치$/.test(c.five) && /t2/.test(c.cls5) && c.one === 1 && c.now.n === 5 && c.now.top === 5, 'the number climbs in one place and changes colour at five');
  A(c.after.n === 1 && c.after.top === 5, 'after a pause the count starts over; the best is kept');
  await ev(() => { DS.G.pause = false; });
  for (let i = 0; i < 120 && !(await ev(() => DS.G.sim && DS.G.sim.result)); i++) { await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 3, me, {}); }); }); await sleep(350); }
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov .result.res2 .kv'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
  c = await ev(() => { var k = document.querySelector('.ov .result.res2 .kv'); return { t: k ? k.innerText.replace(/\n/g, ' ') : '' }; });
  A(/가장 긴 연속 처치 \d+/.test(c.t) && !bad(c.t), 'the result window shows the longest run: ' + c.t);

  // ── ② 4판 맞이 ──
  await ev(() => { var g = DS.G; DS.ui.closeAll(); if (g.scn && DS.quitScenario) { try { DS.quitScenario(); } catch (x) {} } });
  await ev(() => { DS.G.scn = null; DS.G.ending = null; DS.enterZone('haemil'); }); await sleep(1200); await L.closeAll(page);
  c = await ev(() => { var s = DS.G.save; return { pm: (s.pmail || []).map(function (m) { return m.id + ':' + (m.tk || 0) + ':' + (m.ltk || 0); }).join(), gift: JSON.stringify((DS.GIFT_MAIL || []).filter(function (g) { return g.id === 'v4open'; }).map(function (g) { return [g.tk, g.ltk, g.all]; })) }; });
  A(/v4open:40:4/.test(c.pm) && c.gift === '[[40,4,1]]', 'the 4판 gift mail is waiting: 40 tickets and 4 legend tickets');
  await ev(() => { var s = DS.G.save; DS.G.quiet = false; DS.ui.persist(); DS.Save.setMeta({ seenVer: '3.4.0', w3: 1, w4: 0, w4p: 0 }); DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; DS.titleIntroReset(); DS.titleShow(); });
  await sleep(3300);
  c = await ev(() => { var b = document.querySelector('#btnCont'), n = b.querySelector('.tc-new'); return { nw: n ? n.textContent : '', ov: !!document.querySelector('.ov') }; });
  A(c.nw === '4판 맞이' && !c.ov, 'on a device that last saw 3.4.0 the continue card says 「4판 맞이」');
  await page.click('#btnCont'); await sleep(1300);
  const fit = () => ev(() => { var w = document.querySelector('.ov .w4'), s = w.querySelector('.w4-s[data-s="' + w.dataset.at + '"]'), r = s.getBoundingClientRect(); return { at: +w.dataset.at, t: s.innerText.replace(/\s+/g, ' '), in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, vis: [].filter.call(w.querySelectorAll('.w4-s'), function (x) { return getComputedStyle(x).display !== 'none'; }).length, fs: Math.min.apply(null, [].map.call(s.querySelectorAll('h2, p, span, b, small'), function (e) { return parseFloat(getComputedStyle(e).fontSize); })), run: !!DS.G.running, sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  c = await fit(); await shot('w4_1');
  A(c.at === 0 && c.vis === 1 && c.in && !c.run && /4 판/.test(c.t) && /네 번째 판이 열렸다/.test(c.t) && /시험 맹주님/.test(c.t) && c.sw <= c.vw && !bad(c.t), 'scene 1: the big 4 lands: 「' + c.t + '」');
  const want = [null, /작전 카드.*석 장 가운데 한 장/, /연계.*이어 맞히면 더 아프다/, /어스름의 거래.*갱도 세 층마다/];
  for (let i = 1; i <= 3; i++) {
    await page.mouse.click(195, 420); await sleep(1700);
    c = await fit(); await shot('w4_' + (i + 1));
    A(c.at === i && c.vis === 1 && c.in && c.fs >= 12 && want[i].test(c.t) && !c.run && !bad(c.t), 'scene ' + (i + 1) + ': 「' + c.t + '」');
  }
  await sleep(1500);
  c = await ev(() => { var w = document.querySelector('.ov .w4'); return { at: +w.dataset.at, auto: DS.w4At() }; });
  A(c.at === 4, 'the scenes move on by themselves (now at the last one)');
  await sleep(1200);
  c = await ev(() => { var w = document.querySelector('.ov .w4'), s = w.querySelector('.w4-s[data-s="4"]'), b = w.querySelector('[data-w4go="1"]').getBoundingClientRect(), r = s.getBoundingClientRect(); return { t: s.innerText.replace(/\s+/g, ' '), li: s.querySelectorAll('.w4-new li').length, btnIn: b.bottom <= innerHeight && b.height >= 44, in: r.top >= 0 && r.bottom <= innerHeight, fs: Math.min.apply(null, [].map.call(s.querySelectorAll('h2, p, span, b, small, button'), function (e) { return parseFloat(getComputedStyle(e).fontSize); })), meta: DS.Save.meta(), run: !!DS.G.running }; });
  await shot('w4_5');
  A(c.li === 4 && c.btnIn && c.in && c.fs >= 12 && !c.run && c.meta.w4 === 1, 'the last scene fits the screen: four new things and the button');
  A(/작전 카드/.test(c.t) && /연계/.test(c.t) && /어스름의 거래/.test(c.t) && /연속 처치/.test(c.t) && /모집권 40장/.test(c.t) && /전설 영웅 모집권 4장/.test(c.t) && /깃발을 든다/.test(c.t) && !bad(c.t), 'last scene text: 「' + c.t.slice(0, 160) + '」');
  await page.click('[data-w4go="1"]'); await sleep(1500);
  c = await ev(() => ({ run: !!DS.G.running, w4: !!document.querySelector('.w4'), meta: DS.Save.meta(), ver: DS.VERSION }));
  A(c.run && !c.w4 && c.meta.seenVer === c.ver && c.meta.w4 === 1, '「깃발을 든다」 goes on into the game');
  // 다시 첫 화면: 맞이는 한 번뿐
  await L.closeAll(page);
  await ev(() => { DS.ui.persist(); DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; DS.titleIntroReset(); DS.titleShow(); }); await sleep(3000);
  c = await ev(() => ({ nw: !!document.querySelector('#btnCont .tc-new') }));
  A(!c.nw, 'the welcome plays once per device');
  // 연출을 줄인 설정: 마지막 장면만
  c = await ev(async () => { document.documentElement.classList.add('calm'); var s = DS.ui.load(); s.opt.fx = 'low'; var o = DS.welcome4(s, function () {}); await new Promise(function (r) { setTimeout(r, 300); }); var w = o.querySelector('.w4'), calm = DS.ui.calm(); var r = { at: +w.dataset.at, calm: calm }; o.close(); document.documentElement.classList.remove('calm'); return r; });
  A(!c.calm || c.at === 4, 'with effects reduced only the last scene shows ' + JSON.stringify(c));
  console.log('PASS');
};
