// 4.2.0 「별 모으기」 · 「마지막 일격」: 별의 규칙(저장 · 보상 한 번만) · 지도 탭 · 결과 창 · 마지막 일격 연출 · 공지
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /위력|—|–|대장(?!간|장이)|undefined|NaN|\[object/.test(t);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () { s.gold = 5000; for (var id = 1; id <= 9; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } }); DS.pSync(s); });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1200);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(200); }

  // ── ① 규칙 (저장 사본으로) ──
  let c = await ev(() => {
    var K = DS.STARS, o = {};
    var sv = { cleared: { 1: 1, 2: 1, 3: 1, 999: 1 }, stars: { 2: 3, 3: 9, 4: -2, x: 1, 5: 'a' }, starPaid: -4, gold: 0, tickets: 0 };
    o.max = DS.starsMax(); o.tot0 = DS.starsTotal(sv); o.of = [DS.starsOf(sv, 1), DS.starsOf(sv, 2), DS.starsOf(sv, 3), DS.starsOf(sv, 4), DS.starsOf(sv, 999)].join();
    o.pure = JSON.stringify(sv.stars) === JSON.stringify({ 2: 3, 3: 9, 4: -2, x: 1, 5: 'a' }) && sv.starPaid === -4;      // 읽기는 저장을 바꾸지 않는다
    DS.starsFix(sv); o.fixed = JSON.stringify(sv.stars) + ' ' + sv.starPaid;
    var r = DS.starPut(sv, 1, 2); o.r1 = r.prev + '>' + r.now + ' t' + r.total + ' got' + r.got.length;
    r = DS.starPut(sv, 1, 1); o.low = r.prev + '>' + r.now + ' t' + r.total;      // 낮은 별은 덮지 않는다
    o.pit = DS.starPut(sv, 999, 3) === null && DS.starPut(sv, 1, 0) === null;
    // 보상: 문턱에 닿을 때 한 번만
    var s2 = { cleared: {}, gold: 0, tickets: 0 }, got = [];
    for (var id = 1; id <= 30; id++) { var q = DS.starPut(s2, id, 3); q.got.forEach(function (g) { got.push(g.n); }); }
    o.got = got.join(); o.gold = s2.gold; o.tk = s2.tickets; o.paid = s2.starPaid; o.total = DS.starsTotal(s2);
    var wantG = 0, wantT = 0; K.steps.forEach(function (g) { wantG += g.gold; wantT += g.tk; }); o.wantG = wantG; o.wantT = wantT;
    var again = 0; for (id = 1; id <= 30; id++) again += DS.starPut(s2, id, 3).got.length; o.again = again; o.gold2 = s2.gold;
    o.next = DS.starsNext(s2); o.steps = K.steps.map(function (g) { return g.n; }).join();
    // 옛 저장: 깬 판이 많으면 첫 결과 창에서 지난 문턱을 한꺼번에 받는다
    var s3 = { cleared: {}, gold: 0, tickets: 0 }; for (id = 1; id <= 25; id++) s3.cleared[id] = 1;
    o.old0 = DS.starsTotal(s3); var q3 = DS.starPut(s3, 1, 1); o.old = q3.got.map(function (g) { return g.n; }).join() + ' t' + q3.total + ' paid' + s3.starPaid;
    return o;
  });
  A(c.max === 90 && c.steps === '10,20,30,45,60,75,90', 'thirty scenarios, ninety stars, seven reward steps (' + c.max + ' / ' + c.steps + ')');
  A(c.tot0 === 7 && c.of === '1,3,3,0,0' && c.pure, 'reading is clamped, counts cleared scenarios as one star, ignores unknown ids, and never writes (' + c.tot0 + ' / ' + c.of + ')');
  A(c.fixed === '{"1":1,"2":3,"3":3} 0', 'the fix cleans a broken save (' + c.fixed + ')');
  A(c.r1 === '1>2 t8 got0' && c.low === '2>2 t8' && c.pit, 'a better result is kept, a worse one does not lower it, pit and zero are refused (' + c.r1 + ' / ' + c.low + ')');
  A(c.got === c.steps && c.gold === c.wantG && c.tk === c.wantT && c.paid === 7 && c.total === 90 && c.again === 0 && c.gold2 === c.gold && c.next === null, 'each step pays once, at the moment it is reached (' + c.got + ', gold ' + c.gold + ', tickets ' + c.tk + ')');
  A(c.old0 === 25 && c.old === '10,20 t25 paid2', 'an old save with 25 cleared scenarios gets the passed steps at its next result (' + c.old + ')');

  // ── ② 지도 탭: 머리 줄 · 끝낸 판의 별 · 여는 것만으로 저장이 바뀌지 않는다 ──
  const before = await ev(() => JSON.stringify([DS.G.save.stars, DS.G.save.starPaid, DS.G.save.gold, DS.G.save.tickets]));
  await ev(() => { DS.openMenu('map'); }); await sleep(800);
  c = await ev(() => { var o = document.querySelector('#app .ov.menu'), ms = o.querySelector('.mstars'), tags = o.querySelectorAll('.mt.stars'), on = o.querySelectorAll('.mt.stars .stm:not(.off)').length, cs = ms ? getComputedStyle(ms.querySelector('.stm')) : null;
    var h = o.querySelector('.hint.sm, .pw.sm'), hd = h ? getComputedStyle(h).display : '';
    return { t: ms ? ms.innerText.replace(/\s+/g, ' ') : '', tags: tags.length, on: on, lab: tags[0] ? tags[0].getAttribute('aria-label') : '', w: (function () { var sb = o.querySelector('.sb'); return !sb || sb.scrollWidth <= sb.clientWidth + 1; })(), starW: cs ? cs.display : '', hd: hd }; });
  A(/모은 별 9 \/ 90/.test(c.t) && /10개에 모집권 1장, 3,000골드/.test(c.t) && !bad(c.t), 'the map tab shows the total and the next reward (' + c.t + ')');
  A(c.tags === 9 && c.on === 9 && c.lab === '별 1개' && c.w, 'every finished scenario shows its stars (' + c.tags + ' rows, ' + c.on + ' lit, ' + c.lab + ', fits ' + c.w + ')');
  A(c.hd !== 'inline-grid', 'the star mark class does not leak onto other small elements (' + c.hd + ')');
  A((await ev(() => JSON.stringify([DS.G.save.stars, DS.G.save.starPaid, DS.G.save.gold, DS.G.save.tickets]))) === before, 'opening the map tab writes no stars, pays nothing (' + before + ')');
  await ev(() => { var h = document.querySelector('#hjdone'); if (h) h.scrollIntoView(); }); await sleep(300); await shot('map');
  await ev(() => { DS.ui.closeAll(); });

  // ── ③ 마지막 일격: 시험(quiet)에서는 없다 · 켜면 느려지고 다가가고, 띠와 결과 창이 그만큼 늦는다 ──
  await ev(() => { DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(10)); }); await sleep(1500); await L.skipStory(page); await sleep(1500);
  c = await ev(() => ({ off: DS.finisher(DS.G.scn), K: JSON.stringify(DS.FINISH) }));
  A(c.off === 0, 'under quiet mode the finisher stays off');
  c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel] || sim.cmds()[0]; g.quiet = false; DS.finishForce = 1; DS.finishN = 0; window.__t0 = performance.now();
    sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 9, me, {}); }); return 1; });
  await sleep(160);
  c = await ev(() => { var v = DS.G.view, el = document.getElementById('finfx'), r = el && el.getBoundingClientRect(), cr = v.cv.getBoundingClientRect(), fr = el && el.querySelector('.fr'), rr = fr && fr.getBoundingClientRect();
    return { n: DS.finishN, last: DS.finishLast, finT: v.finT, k: v.finK, cheer: v.cheer != null && v.cheer > v.time, el: !!el, bars: el ? el.querySelectorAll('.fb').length : 0, inside: !!r && r.left >= cr.left - 1 && r.right <= cr.right + 1 && r.top >= cr.top - 1 && r.bottom <= cr.bottom + 1, hasRing: !!fr, cut: !!(DS.cutinInfo && DS.cutinInfo().on), ring: !!rr && rr.left > cr.left - 40 && rr.right < cr.right + 40, pe: el ? getComputedStyle(el).pointerEvents : '', win: DS.G.sim.result }; });
  await shot('finish');
  A(c.win === 'win' && c.n === 1 && c.last && c.last.zoom, 'the last blow fires once and zooms (' + JSON.stringify(c.last) + ')');
  A(c.finT > 0 && c.finT <= 0.72 && c.k > 0 && c.k < 1 && c.cheer, 'the world slows for a moment and the cheer is set (' + c.finT.toFixed(2) + ' × ' + c.k + ')');
  A(c.el && c.bars === 2 && c.inside && (c.hasRing ? c.ring : !!c.cut) && c.pe === 'none', 'bars and ring sit inside the map window and do not take taps (4.3.0: no ring only while the boss cut-in is up; cut-in ' + c.cut + ', ring ' + c.hasRing + ')');
  // 결과 창이 뜰 때까지
  for (let i = 0; i < 60 && !(await ev(() => !!document.querySelector('.ov .result.res2 .strl'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
  c = await ev(() => { var b = document.querySelector('.ov .result.res2'), sl = b.querySelector('.strl'), sg = b.querySelectorAll('.strg'), s = DS.G.save, raw = ''; try { for (var i = 0; i < localStorage.length; i++) { var v = localStorage.getItem(localStorage.key(i)); if (v && v.indexOf('"starPaid"') >= 0) raw = v; } } catch (x) {}
    return { fx: !!document.getElementById('finfx'), st: b.querySelectorAll('.rstars .st:not(.off)').length, sl: sl.innerText.replace(/\s+/g, ' '), nw: !!sl.querySelector('em'), sg: [].map.call(sg, function (p) { return p.innerText.replace(/\s+/g, ' '); }), of10: DS.starsOf(s, 10), total: DS.starsTotal(s), paid: s.starPaid, tk: s.tickets, saved: /"starPaid":1/.test(raw), fit: sl.scrollWidth <= b.clientWidth, finT: DS.G.view.finT }; });
  await sleep(1600); await shot('result');
  const vis = await ev(() => { var g = document.querySelector('.ov .result.res2 .strg'), cs = getComputedStyle(g), r = g.getBoundingClientRect(); return { op: +cs.opacity, h: Math.round(r.height), w: Math.round(r.width) }; });
  A(vis.op === 1 && vis.h >= 24 && vis.w > 150, 'the reward line is visible once it has popped in (' + JSON.stringify(vis) + ')');
  A(!c.fx && !(c.finT > 0), 'the effect is gone by the time the result shows');
  A(c.st === 3 && c.of10 === 3 && c.total === 12 && /아무도 잃지 않았다/.test(c.sl) && /모은 별 12 \/ 90/.test(c.sl) && !c.nw && c.fit && !bad(c.sl), 'the result window keeps the three stars and says why (' + c.sl + ')');
  A(c.sg.length === 1 && /별 10개를 모았다/.test(c.sg[0]) && /모집권 1장, 3,000골드/.test(c.sg[0]) && c.paid === 1 && c.saved && !bad(c.sg[0]), 'reaching ten stars pays on the spot and is saved (' + c.sg.join(' / ') + ')');

  // ── ④ 다시 싸워 덜 좋은 결과: 별은 그대로, 보상은 다시 주지 않는다 ──
  c = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)), g0 = s.gold, r = DS.starPut(s, 10, 1); return { now: r.now, got: r.got.length, dg: s.gold - g0, total: r.total }; });
  A(c.now === 3 && c.got === 0 && c.dg === 0 && c.total === 12, 'a worse replay changes nothing (' + JSON.stringify(c) + ')');

  // ── ④-b 이미 닿은 선물: 지도 탭의 「선물 받기」 · 다음 세대의 장도 센다 · 대가 끊겨도 별은 남는다 ──
  await L.closeAll(page); await ev(() => { DS.ui.closeAll(); }); await sleep(300);
  await L.edit(page, function () { for (var id = 1; id <= 24; id++) if (!s.cleared[id]) DS.applyClear(s, DS.scn(id)); });
  c = await ev(() => {
    var s = DS.G.save, K = DS.STARS, o = { total: DS.starsTotal(s), paid0: s.starPaid || 0, g0: s.gold, t0: s.tickets, wantG: 0, wantT: 0 };
    for (var i = o.paid0; i < K.steps.length && o.total >= K.steps[i].n; i++) { o.wantG += K.steps[i].gold; o.wantT += K.steps[i].tk; }
    var a = JSON.parse(JSON.stringify(s)); delete a.stars; delete a.starPaid; o.a0 = DS.starsTotal(a); DS.lapseRestart(a); o.a1 = DS.starsTotal(a);      // 아직 별을 적지 않은 옛 저장
    var b = JSON.parse(JSON.stringify(s)), keep = DS.G.save, gl = DS.G.lost, gq = DS.G.lineageQ; DS.G.save = b; DS.G.lost = []; DS.G.lineageQ = [];
    var sc = DS.egScn(2, 2, b), out = {}; o.gen = !!(sc && sc.gen); o.genBefore = DS.starsOf(b, 2); DS.starsAtWin(sc, out); o.genAfter = DS.starsOf(b, 2); o.genGate = /gstars/.test(DS.starsGate(b, sc));
    DS.G.save = keep; DS.G.lost = gl; DS.G.lineageQ = gq;
    return o;
  });
  A(c.total >= 20 && c.wantG > 0, 'the save has reached a step it was never paid for (' + JSON.stringify(c) + ')');
  A(c.a0 > 0 && c.a1 === c.a0, 'stars survive a restart of the line, even on a save that never wrote them (' + c.a0 + ' → ' + c.a1 + ')');
  A(c.gen && c.genBefore < 3 && c.genAfter === 3 && c.genGate, 'a win in a later-generation chapter counts for the same scenario (' + c.genBefore + ' → ' + c.genAfter + ')');
  for (let i = 0; i < 8; i++) { await ev(() => { if (document.querySelector('.cine') && DS.cineSkip) DS.cineSkip(); }); await sleep(250); }      // 모집권 연출이 지나가게
  await ev(() => { DS.ui.closeAll(); DS.openMenu('map'); }); await sleep(800);
  let d = await ev(() => { var ms = document.querySelector('.ov.menu .mstars'), b = ms && ms.querySelector('[data-starclaim]'), r = b && b.getBoundingClientRect(); return { t: ms ? ms.innerText.replace(/\s+/g, ' ') : '', btn: !!b, h: r ? Math.round(r.height) : 0, in: !!r && r.right <= innerWidth && r.left >= 0 }; });
  A(d.btn && /선물 받기/.test(d.t) && d.h >= 28 && d.in && !bad(d.t), 'the map tab offers the gift that is already due (' + JSON.stringify(d) + ')');
  await shot('claim');
  await page.click('.ov.menu [data-starclaim]'); await sleep(500);
  d = await ev(() => { var s = DS.G.save, ms = document.querySelector('.ov.menu .mstars'); return { gold: s.gold, tk: s.tickets, paid: s.starPaid, btn: !!(ms && ms.querySelector('[data-starclaim]')), t: ms ? ms.innerText.replace(/\s+/g, ' ') : '', toast: (document.querySelector('#toast') || {}).textContent || '', disk: (localStorage.getItem(DS.Save.KEY) || '').indexOf('"starPaid":' + s.starPaid) >= 0 }; });
  A(d.gold - c.g0 === c.wantG && d.tk - c.t0 === c.wantT && !d.btn && d.disk, 'pressing it pays exactly the steps reached, once, and saves (' + JSON.stringify(d) + ')');
  A(/선물/.test(d.toast) && !bad(d.toast), 'and says what was received (' + d.toast + ')');
  await ev(() => { DS.ui.closeAll(); }); await sleep(300);

  // ── ⑤ 공지 ──
  c = await ev(() => { var n = DS.NOTES.filter(function (x) { return x.ver === '4.2.0'; })[0]; return { ver: DS.VERSION, n: n ? JSON.stringify(n) : '', tags: n ? n.items.map(function (i) { return i[0]; }).join() : '' }; });
  A(/^[4-9]\.\d+\.\d+$/.test(c.ver) && c.n && !bad(c.n) && c.tags.split(',').every(function (t) { return ['새로', '변경', '고침', '선물', '안내', '확인'].indexOf(t) >= 0; }), 'the 4.2.0 note is there and clean (' + c.tags + ')');
  console.log('PASS');
};
