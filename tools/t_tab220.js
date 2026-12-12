// 2.20 탭 손질 시험 (390×844 · 가로 844×390)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_tab220.js
//   ① 탭 위의 작은 수 (인물 · 가방) ② 다른 탭을 보고 돌아오면 내려 본 자리 그대로 ③ 가방: 소모품 묶음 · 붙는 건너뛰기 칩 · 칩을 누르면 그 머리가 칩 바로 아래
//   ④ 인물: 정렬 줄이 탭 막대 바로 아래에 붙는다 ⑤ 부대: 요약 · 바로 가기 단추가 막사 위 · 막사 정렬 칩 ⑥ 설정: 묶음 머리 · 건너뛰기 칩 · 켬/끔은 모두 스위치
//   ⑦ 가로 화면: 몸판이 넉넉하다 · 가로 밀림 없음 · 글에 위력 / 긴 줄표 / undefined 없음
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await L.closeAll(page);
  await ev(() => { DS.G.quiet = true; DS.G.save.opt.cine = 'off'; });
  await L.edit(page, function () {
    s.gold = 50000; s.tickets = 2; s.cineQ = []; s.news = [];
    for (var id = 1; id <= 6; id++) DS.applyClear(s, DS.scn(id));
    DS.houseOpenN(s, 5);
    for (var i = 0; i < 6; i++) { try { DS.recruitHero(s, Math.random); } catch (x) {} }
    ['herb', 'camp', 'flag', 'salve', 'mg_bell'].forEach(function (k) { if (DS.ITEMS[k]) s.items[k] = 1; });
    var n = 0; for (var j = 0; j < 30 && n < 10; j++) { var g = DS.rollGear({ L: 20, save: s, zone: 'dawn', grade: j % 3 ? 1 : 4 }, Math.random); if (g) { s.gear[g] = (s.gear[g] || 0) + 1; n++; } }
    DS.mercTidy(s);
    for (var k = 0; k < 30 && DS.barracks(s).length < 3; k++) { try { DS.recruitHero(s, Math.random); } catch (x) {} DS.mercTidy(s); }      // 막사 정렬 칩은 막사에 셋 넘게 있어야 뜬다 — 뽑기 운에 맡기지 않는다
    DS.pSync(s);
    ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; });
  });
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(900); await L.closeAll(page);
  const BAD = /위력|—|undefined|NaN|\[object/;
  const open = async (t) => { await ev((t) => { DS.ui.closeAll(); DS.openMenu(t); }, t); await sleep(450); };
  const tabTo = async (t) => { await ev((t) => document.querySelector('.ov.menu [data-tab="' + t + '"]').click(), t); await sleep(350); };
  const geo = (sel) => ev((sel) => { var e = document.querySelector(sel); if (!e) return null; var r = e.getBoundingClientRect(); return { top: Math.round(r.top), bot: Math.round(r.bottom), h: Math.round(r.height) }; }, sel);

  // ① 탭 위의 작은 수
  await open('party');
  let c = await ev(() => { var s = DS.G.save, q = function (t) { var b = document.querySelector('.ov.menu [data-tab="' + t + '"] .tcnt'); return b ? +b.textContent : 0; }; return { people: q('people'), bag: q('bag'), wantP: 1 + s.mercs.length, wantB: Object.keys(s.gear).filter(function (k) { return s.gear[k] > 0 && DS.gear(k); }).length, label: document.querySelector('.ov.menu [data-tab="people"]').getAttribute('aria-label') }; });
  A(c.people === c.wantP && c.bag === c.wantB && /인물 \d+/.test(c.label), 'tabs carry small counts: 인물 ' + c.people + ', 가방 ' + c.bag + ' (' + c.label + ')');
  // ⑤ 부대: 요약 · 바로 가기가 막사 위 · 막사 정렬
  c = await ev(() => { var sb = document.querySelector('.ov.menu .sb'), k = [].slice.call(sb.children), i = function (sel) { var e = sb.querySelector(sel); return e ? k.indexOf(e.closest('.sb > *')) : -1; }; return { st: i('.pstat'), lk: i('.plinks'), bar: i('#hjbar'), sort: [].map.call(sb.querySelectorAll('[data-bsort]'), function (b) { return b.dataset.bsort + (b.getAttribute('aria-current') ? '*' : ''); }).join() }; });
  A(c.st >= 0 && c.lk > c.st && c.bar > c.lk, 'party: the power summary and quick links sit above the barracks ' + JSON.stringify(c));
  A(c.sort === 'g*,p,x', 'party: barracks sort chips 등급순 / 전투력순 / 레벨순 ' + c.sort);
  await ev(() => document.querySelector('.ov.menu [data-bsort="x"]').click()); await sleep(250);
  c = await ev(() => { var ids = [].map.call(document.querySelectorAll('.ov.menu .bar2 .brow[data-info]'), function (r) { return +r.dataset.info; }), s = DS.G.save, L = ids.map(function (id) { return DS.pL(s.mercs.filter(function (m) { return m.id === id; })[0]); }); return { L: L, on: (document.querySelector('[data-bsort][aria-current]') || {}).dataset.bsort }; });
  A(c.on === 'x' && c.L.every((v, i) => !i || c.L[i - 1] >= v), 'party: 레벨순 sorts the barracks by level ' + c.L.join(','));
  await ev(() => document.querySelector('.ov.menu [data-bsort="g"]').click()); await sleep(200);
  c = await ev(() => [].map.call(document.querySelectorAll('.ov.menu .bar2 .bbt .btn'), function (b) { return Math.round(b.getBoundingClientRect().height); }));
  A(c.length && c.every(h => h >= 40), 'party: barracks buttons are at least 40px tall (' + c.slice(0, 4).join(',') + ')');
  await shot('party');
  // ② 내려 본 자리를 기억한다
  await ev(() => { var sb = document.querySelector('.ov.menu .sb'); sb.scrollTop = 600; }); await sleep(100);
  const y0 = await ev(() => document.querySelector('.ov.menu .sb').scrollTop);
  await tabTo('people'); A(await ev(() => document.querySelector('.ov.menu .sb').scrollTop) === 0, 'a tab seen for the first time starts at the top');
  await tabTo('party'); const y1 = await ev(() => document.querySelector('.ov.menu .sb').scrollTop);
  A(y0 > 300 && Math.abs(y1 - y0) <= 2, 'coming back to 부대 keeps where it was scrolled (' + y0 + ' → ' + y1 + ')');
  // ④ 인물: 정렬 줄이 붙는다
  await tabTo('people'); await ev(() => { var sb = document.querySelector('.ov.menu .sb'); sb.scrollTop = sb.scrollHeight; }); await sleep(200);
  let tb = await geo('.ov.menu .mtabs'), ph = await geo('.ov.menu .pph');
  A(tb && ph && Math.abs(ph.top - tb.bot) <= 3, 'people: the sort header sticks right under the tab bar (' + tb.bot + ' / ' + ph.top + ')');
  await shot('people_sticky');
  // ③ 가방
  await tabTo('bag');
  c = await ev(() => { var sb = document.querySelector('.ov.menu .sb'); return { h: [].map.call(sb.querySelectorAll(':scope > h4'), function (h) { return h.textContent; }), chips: [].map.call(sb.querySelectorAll('.hjump.stk [data-hj]'), function (b) { return b.dataset.hj; }).join(), t: sb.innerText }; });
  A(c.h.join('|') === '회복|들판 물건|장착 물건|모집권과 기타' && c.chips === 'b0,b1,b2' && !BAD.test(c.t), 'bag: items are grouped ' + c.h.join(' / ') + '; jump chips ' + c.chips);
  await ev(() => document.querySelector('.ov.menu [data-hj="b2"]').click()); await sleep(250);
  tb = await geo('.ov.menu .mtabs'); let jn = await geo('.ov.menu .hjump.stk'), hd = await geo('#hjb2');
  A(Math.abs(jn.top - tb.bot) <= 3 && hd.top >= jn.bot - 1 && hd.top <= jn.bot + 16, 'bag: the jump row sticks under the tabs and 「장비」 lands just below it ' + JSON.stringify({ tabs: tb.bot, jump: [jn.top, jn.bot], head: hd.top }));
  await shot('bag_gear');
  await ev(() => document.querySelector('.ov.menu [data-hj="b1"]').click()); await sleep(250);
  jn = await geo('.ov.menu .hjump.stk'); hd = await geo('#hjb1');
  A(hd.top >= jn.bot - 1 && hd.top <= jn.bot + 16, 'bag: 「모집권」 lands just below the jump row (' + jn.bot + ' / ' + hd.top + ')');
  // ⑥ 설정
  await tabTo('opt');
  c = await ev(() => { var sb = document.querySelector('.ov.menu .sb'), sw = [].filter.call(sb.querySelectorAll('.row .btn.small[data-opt]'), function (b) { return /^(켬|끔)/.test(b.textContent); }), plain = sw.filter(function (b) { return getComputedStyle(b, '::after').content === 'none'; }); return { h: [].map.call(sb.querySelectorAll('h4.ogh'), function (h) { return h.textContent; }).join('|'), chips: sb.querySelectorAll('.ojump [data-hj]').length, sw: sw.length, plain: plain.map(function (b) { return b.dataset.opt; }).join(), t: sb.innerText }; });
  A(/^소리\|조작\|화면과 연출\|(들판\|)?소식과 기록$/.test(c.h) && c.chips >= 4 && !BAD.test(c.t.replace(/Kil Hyung-jin[^\n]*/, '')), 'settings: grouped ' + c.h + ', ' + c.chips + ' jump chips');
  A(c.sw >= 8 && !c.plain, 'settings: every on/off button is the same switch (' + c.sw + ' switches' + (c.plain ? ', plain: ' + c.plain : '') + ')');
  await ev(() => document.querySelector('.ov.menu [data-hj="o3"]').click()); await sleep(250);
  jn = await geo('.ov.menu .hjump.stk'); hd = await geo('#hjo3');
  A(hd.top >= jn.bot - 1 && hd.top <= jn.bot + 16, 'settings: 「화면」 chip jumps to its block (' + jn.bot + ' / ' + hd.top + ')');
  await shot('opt');
  // ⑦ 가로 화면
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(600);
  for (const t of ['party', 'people', 'bag', 'opt']) {
    await open(t);
    c = await ev(() => { var o = document.querySelector('.ov.menu'), sb = o.querySelector('.sb'), nv = o.querySelector('.mtabs'), r = sb.getBoundingClientRect(); return { view: Math.round(r.height - nv.offsetHeight), sw: document.documentElement.scrollWidth, vw: innerWidth, sbw: sb.scrollWidth - sb.clientWidth, tabH: nv.querySelector('button').offsetHeight }; });
    A(c.view >= 200 && c.sw <= c.vw && c.sbw <= 1 && c.tabH >= 38, 'landscape ' + t + ': ' + c.view + 'px of list under the tabs, tabs ' + c.tabH + 'px, no sideways scroll');
    await shot('land_' + t);
  }
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  for (const t of ['party', 'people', 'bag', 'map', 'online', 'help', 'opt']) {
    await open(t);
    c = await ev(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, sbw: (function (sb) { return sb.scrollWidth - sb.clientWidth; })(document.querySelector('.ov.menu .sb')) }));
    A(c.sw <= c.vw && c.sbw <= 1, 'portrait ' + t + ': no sideways scroll at 390');
  }
};
