// 3.0.0 「한눈에」: 삼합 · 갱도 · 주간 도전 · 지도 · 현황 · 가방 · 장비 자세히. 할 일이 먼저, 긴 풀이는 「?」나 접힌 줄 뒤. 작은 글씨·작은 단추도 키웠다.
//   H=844 OUT=<폴더> node tools/shot.js tools/t_ux300.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    s.gold = 250000; for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 7); DS.mercTidy(s);
    DS.charList(s).forEach(function (c, i) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = [78, 70, 64, 55, 47, 38, 30, 22, 15, 9][i] || 20; b.exp = 0; } });
    var gs = Object.keys(DS.GEAR || {}).slice(0, 40); gs.forEach(function (g, i) { if (i % 2 === 0) s.gear[g] = 1 + (i % 3); });
    for (var k = 0; k < 6; k++) DS.recruitHero(s);
    s.tickets = 7; DS.mercTidy(s); DS.pSync(s); s.opt.cine = 'off';
  });
  const open = async (fn) => { await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); if (DS.ui.FOLD) { DS.ui.FOLD.maphelp = 0; DS.ui.FOLD.wkrule = 0; DS.ui.FOLD.trnext = 0; } }); await page.evaluate(fn); await sleep(500); };
  const tap = async (q) => { await ev((q) => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o && o.querySelector(q); if (b) b.click(); }, q); await sleep(350); };
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  const sw = () => ev(() => document.documentElement.scrollWidth);
  let c;
  // ── 삼합 ──
  await open(() => DS.trioOpen());
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov.trio')).pop(); if (!o) return null; var q = o.querySelector('[data-trhelp]'), r = q.getBoundingClientRect(); return { faces: o.querySelectorAll('.tr3hd .tr3f').length, seq: o.querySelectorAll('.tr3seq > li').length, help: !!o.querySelector('.tr3help'), nx: !!o.querySelector('.tr3nx'), qw: r.width, qh: r.height, seqTop: o.querySelector('.tr3seq').getBoundingClientRect().top, txt: o.innerText }; });
  A(c && c.faces === 3 && c.seq === 4 && !c.help && !c.nx && c.seqTop < 620, 'trio: three faces, four-step order on the first screen (top ' + (c && Math.round(c.seqTop)) + '), help and next stage closed');
  A(c.qw >= 36 && c.qh >= 36 && !bad(c.txt) && (await sw()) <= 390, 'trio: 「?」 is ' + c.qw + '×' + c.qh + ', clean text, fits 390 px');
  await shot('trio');
  await tap('[data-trhelp]'); await tap('[data-pfold="trnext"]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov.trio')).pop(), R = o.getBoundingClientRect().right; return { help: (o.querySelector('.tr3help') || {}).innerText || '', nx: o.querySelectorAll('.tr3nx li').length, wide: [].filter.call(o.querySelectorAll('.tr3nx li, .tr3fin li'), function (x) { return x.getBoundingClientRect().right > R + 0.5 || x.scrollWidth > x.clientWidth + 1; }).length }; });
  A(/눌러야/.test(c.help) && c.nx >= 1 && !c.wide, 'trio: 「?」 shows how to use it, the fold shows the next stage, every line wraps inside the window ' + JSON.stringify({ nx: c.nx, wide: c.wide }));
  await shot('trio_open');
  // ── 갱도 ──
  await open(() => DS.openPit());
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), ru = o.querySelector('.pitrule'), q = o.querySelector('[data-pithelp]'); return { q: !!q, hid: ru && ru.hidden, h: ru ? ru.getBoundingClientRect().height : -1, n: ru ? ru.querySelectorAll('li').length : 0 }; });
  A(c.q && c.hid && c.h === 0 && c.n === 5, 'pit: the five rules (5.1.0) are hidden until 「?」 ' + JSON.stringify(c));
  await tap('[data-pithelp]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), ru = o.querySelector('.pitrule'), q = o.querySelector('[data-pithelp]'); return { hid: ru.hidden, h: ru.getBoundingClientRect().height, ex: q.getAttribute('aria-expanded'), on: q.classList.contains('on') }; });
  A(!c.hid && c.h > 40 && c.ex === 'true' && c.on && (await sw()) <= 390, 'pit: 「?」 opens the rules ' + JSON.stringify(c));
  await shot('pit_help');
  // ── 주간 도전 ──
  await open(() => DS.wkOpen());
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), f = o.querySelector('[data-pfold="wkrule"]'); return { f: !!f, ex: f && f.getAttribute('aria-expanded'), ru: !!o.querySelector('ul.wkrule'), t: f ? f.innerText.replace(/\s+/g, ' ') : '', txt: o.innerText }; });
  A(c.f && c.ex === 'false' && !c.ru && /겨루는 법/.test(c.t) && !bad(c.txt), 'weekly: rules are folded 「' + c.t + '」');
  await tap('[data-pfold="wkrule"]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { n: o.querySelectorAll('ul.wkrule li').length, ex: o.querySelector('[data-pfold="wkrule"]').getAttribute('aria-expanded') }; });
  A(c.n >= 3 && c.ex === 'true' && (await sw()) <= 390, 'weekly: the fold opens ' + c.n + ' rules');
  await shot('weekly_rules');
  // ── 지도 ──
  await open(() => DS.openMenu('map'));
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), q = o.querySelector('.maplg [data-pfold="maphelp"]'); return { q: !!q, help: !!o.querySelector('.maphelp'), lg: o.querySelectorAll('.maplg > span').length }; });
  A(c.q && !c.help && c.lg >= 3, 'map: legend stays, the long hint is behind 「?」 ' + JSON.stringify(c));
  await tap('.maplg [data-pfold="maphelp"]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), h = o.querySelector('.maphelp'); return { t: h ? h.innerText : '' }; });
  A(/권장 단/.test(c.t) && !bad(c.t) && (await sw()) <= 390, 'map: 「?」 shows the hint');
  await shot('map_help');
  await ev(() => { if (DS.ui.FOLD) DS.ui.FOLD.maphelp = 0; });
  // ── 현황 (들어가기 전) ──
  await open(() => DS.openMenu('online'));
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), w = o.querySelector('.onl-off.v3'); if (!w) return null; var b = w.querySelector('a.onl-go, button'), p = w.querySelector('.onl-no'); return { b: !!b, bt: b ? b.getBoundingClientRect().top : 9999, pt: p ? p.getBoundingClientRect().top : 0, sk: !!o.querySelector('.onl-sk, .onl-demo'), txt: w.innerText }; });
  if (c) { A(c.b && c.bt < c.pt && c.bt < 520 && !c.sk && !bad(c.txt), 'online (signed out): the button comes before the small print (top ' + Math.round(c.bt) + ')'); await shot('online_off'); }
  else console.log('skip  online tab is signed in here');
  // ── 가방 · 장비 ──
  await open(() => { DS.openMenu('bag'); var b = [].slice.call(document.querySelectorAll('.ov button')).filter(function (x) { return /^장비/.test(x.textContent.trim()); })[0]; if (b) b.click(); });
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-loot-bulk]'); return { b: !!b, ex: b && b.getAttribute('aria-expanded'), chips: o.querySelectorAll('[data-loot-pg], [data-loot-px]').length, l3: !!o.querySelector('.lt3'), rows: o.querySelectorAll('.lrow').length }; });
  A(c.b && c.ex === 'false' && !c.chips && !c.l3 && c.rows >= 3, 'bag: bulk-sell chips are behind 「한꺼번에 팔기」, ' + c.rows + ' gear rows');
  await tap('[data-loot-bulk]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { ex: o.querySelector('[data-loot-bulk]').getAttribute('aria-expanded'), chips: o.querySelectorAll('[data-loot-pg], [data-loot-px]').length }; });
  A(c.ex === 'true' && c.chips >= 2 && (await sw()) <= 390, 'bag: the button opens ' + c.chips + ' chips');
  await shot('bag_bulk');
  await tap('[data-loot-bulk]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { chips: o.querySelectorAll('[data-loot-pg], [data-loot-px]').length, on: o.querySelectorAll('.lrow.on').length }; });
  A(!c.chips && !c.on, 'bag: closing it clears the picks');
  await tap('[data-loot-open]');
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), d = o.querySelector('.result.ldet') || o, h = d.querySelector('.lcmph'), lo = d.querySelector('.llore'), cm = d.querySelector('.lcmp'); return { h: h ? h.innerText.replace(/\s+/g, ' ') : '', sc: !!d.querySelector('.lscale'), lore: !!lo, after: lo && cm ? lo.getBoundingClientRect().top >= cm.getBoundingClientRect().top : true, txt: d.innerText }; });
  A(/누가 입을까/.test(c.h) && !c.sc && c.after && !bad(c.txt) && (await sw()) <= 390, 'gear detail: 「' + c.h + '」 first, no long scale paragraph, the story sits below');
  await shot('gear_detail');
  // ── 인물: 가문 이름은 잘라 쓰지 않는다 ──
  await open(() => DS.openMenu('people'));
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), ps = [].slice.call(o.querySelectorAll('.row.ppl.pgrid .pl')); return { n: ps.length, cut: ps.filter(function (p) { var h = p.querySelector('.phn'); if (!h) return false; var r = p.getBoundingClientRect(), hr = h.getBoundingClientRect(); return hr.top < r.bottom - 2 && (h.scrollWidth > h.clientWidth + 1 || hr.right > r.right + 1); }).length, tall: ps.filter(function (p) { return p.getBoundingClientRect().height > 19; }).length, chip: [].map.call(o.querySelectorAll('nav.phs > button'), function (b) { return b.getBoundingClientRect().height; }) }; });
  A(c.n >= 8 && !c.cut && !c.tall && Math.min.apply(null, c.chip) >= 36, 'people: no house name is cut mid-word in ' + c.n + ' rows, one line each, house chips are ' + Math.min.apply(null, c.chip) + 'px tall');
  await shot('people');
  // ── 위쪽 얼굴 칸: 글씨는 10px 위로 ──
  await ev(() => { DS.ui.closeAll(); }); await sleep(300);
  c = await ev(() => { var fs = function (q) { return [].map.call(document.querySelectorAll(q), function (e) { return parseFloat(getComputedStyle(e).fontSize); }); }; return { lv: fs('#s-game .chip > em.lv'), ag: fs('#s-game .chip .agc') }; });
  A(c.lv.length && Math.min.apply(null, c.lv.concat(c.ag)) >= 10, 'top bar: tier, level and age are at least 10px ' + JSON.stringify(c));
  // ── 화면마다: 10px보다 작은 글씨가 없다 ──
  const tiny = () => ev(() => { var os = [].slice.call(document.querySelectorAll('#app .ov')), root = os.length ? os[os.length - 1] : document.querySelector('#app'), out = []; [].forEach.call(root.querySelectorAll('*'), function (e) { var r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return; var own = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim().length > 0; }); if (!own) return; var f = parseFloat(getComputedStyle(e).fontSize); if (f > 0 && f < 10) out.push(e.tagName + '.' + e.className + ' ' + f); }); return out.slice(0, 5); });
  const scr = [['party', () => DS.openMenu('party')], ['people', () => DS.openMenu('people')], ['gate', () => DS.openGate(DS.scn(14), null)], ['wed', () => DS.openWed()], ['hero', () => DS.charSheetOpen(DS.G.save.hero)], ['church', () => DS.openShop('church')]];
  for (const s2 of scr) { await open(s2[1]); c = await tiny(); A(!c.length, s2[0] + ': no text under 10px ' + JSON.stringify(c)); }
  console.log('PASS');
};
