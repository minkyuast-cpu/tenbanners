// 2.30.0 「화면 재편」: 대장간 · 영웅관 · 칼무덤 · 마을 일. 할 일이 먼저 보이고, 긴 풀이는 「?」나 접힌 줄 뒤에 있다.
//   H=844 OUT=<폴더> node tools/shot.js tools/t_ux230.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    s.gold = 250000; for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 7); DS.mercTidy(s);
    s.tickets = 7; delete s.wtk; s.items.prot = 0; DS.pSync(s); s.opt.cine = 'off';
  });
  const top = () => ev(() => { var os = [].slice.call(document.querySelectorAll('#app .ov')); return !!os.length; });
  const open = async (fn) => { await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); }); await page.evaluate(fn); await sleep(450); };
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  // ── 대장간 ──
  await open(() => DS.openShop('forge'));
  let c = await ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), row = o.querySelector('.row.grow'), sc = o.querySelector('.sheet') || o;
    return { rule: !!o.querySelector('.fgrule'), q: !!o.querySelector('[data-fghelp]'), gist: (o.querySelector('.fggist') || {}).innerText || '', rowTop: row ? row.getBoundingClientRect().top : 9999, rows: o.querySelectorAll('.row.grow').length,
      st: [].map.call(o.querySelectorAll('.fgst'), function (e) { return e.innerText.replace(/\s+/g, ' '); }), btn: !!o.querySelector('[data-enh-ch]'), txt: o.innerText, sw: document.documentElement.scrollWidth };
  });
  A(!c.rule && c.q && /한 단계마다 공격·마공 \+6%/.test(c.gist), 'forge: the rules table is behind 「?」; one short line stays 「' + c.gist.replace(/\s+/g, ' ') + '」');
  A(c.rows >= 3 && c.btn && c.rowTop < 420, 'forge: the first gear row is on the first screen (top ' + Math.round(c.rowTop) + ')');
  A(c.st.length >= 3 && /\+0 → \+1/.test(c.st[0]) && /실패하면 부서져요/.test(c.st[0]), 'forge: each row shows now → next and what failing does 「' + c.st[0] + '」');
  A(c.sw <= 390 && !bad(c.txt), 'forge: fits 390 px, clean text');
  await shot('forge');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-fghelp]').click(); }); await sleep(300);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { rule: !!o.querySelector('.fgrule .rtab'), on: o.querySelector('[data-fghelp]').getAttribute('aria-expanded'), txt: o.querySelector('.fgrule').innerText }; });
  A(c.rule && c.on === 'true' && /단계별 기본 성공 확률/.test(c.txt) && /장비는 싸움에서 얻거나 근린공원에서 뽑는다/.test(c.txt), 'forge: 「?」 opens the rules and the rate table');
  await shot('forge_help');
  await L.edit(page, function () { s.items.prot = 2; });
  await open(() => DS.openShop('armor'));
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { rule: !!o.querySelector('.fgrule'), gist: o.querySelector('.fggist').innerText, prot: (o.querySelector('.fgprot') || {}).innerText || '', st: (o.querySelector('.fgst') || {}).innerText || '', cur: o.querySelector('[data-fsl][aria-current]').dataset.fsl }; });
  A(!c.rule && c.cur === 'a' && /방어·마방/.test(c.gist) && /보호 부적\s*2/.test(c.prot) && /부적 쓰면 남아요/.test(c.st), 'forge: opening again folds the help; armour tab line; charm count 「' + c.prot.replace(/\s+/g, ' ') + '」 and row tag 「' + c.st.replace(/\s+/g, ' ') + '」');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-enh-ch]').click(); }); await sleep(500);
  A(await ev(() => document.querySelectorAll('#app .ov').length >= 2), 'forge: the row button still opens the enhance window');
  // ── 영웅관 ──
  await open(() => DS.openShop('merc'));
  c = await ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-pull="1"]'), g = o.querySelector('.gacha'), r = b.getBoundingClientRect(), gr = g.getBoundingClientRect();
    return { first: o.querySelector('[data-pull]') === b, top: r.top, w: r.width / gr.width, bt: b.innerText.replace(/\s+/g, ' '), shut: !!o.querySelector('.hshut'), fold: (o.querySelector('[data-pfold="ghouse"]') || {}).innerText || '', price: !!o.querySelector('.gprice'), why: /값은 어떻게 정해지나 ▸/.test(o.innerText), txt: o.innerText, sw: document.documentElement.scrollWidth };
  });
  A(c.first && c.top < 520 && c.w > 0.4 && /한 번 모집/.test(c.bt) && /7장 → 6장/.test(c.bt), 'hall: the recruit button is first and takes half the row beside 「열 번 모집」 (5.31.0) (top ' + Math.round(c.top) + ', ' + Math.round(c.w * 100) + '%) 「' + c.bt + '」');
  A(!c.shut && /가문 자리/.test(c.fold) && /막사 \d+\/\d+/.test(c.fold) && !c.price && c.why, 'hall: house seats are folded behind one line 「' + c.fold.replace(/\s+/g, ' ') + '」; with tickets the gold price is one small line');
  A(c.sw <= 390 && !bad(c.txt), 'hall: fits 390 px, clean text');
  await shot('hall');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-pfold="ghouse"]').click(); }); await sleep(300);
  A(await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return !!o.querySelector('.hshut, .hroom'); }), 'hall: the fold opens the house list');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-pfold="ghouse"]').click(); });
  await L.edit(page, function () { s.tickets = 0; });      // 5.32.0: 모집권은 한 가지 (위인 · 전설 영웅 모집권의 줄은 없다)
  await open(() => DS.openShop('merc'));
  c = await ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), q = function (k) { var b = o.querySelector('[data-pull="' + k + '"]'); return b ? { t: b.innerText.replace(/\s+/g, ' '), in: !!b.closest('.gtk'), w: b.getBoundingClientRect().width } : null; };
    return { m: q('1'), l: q('leg'), w: q('wi'), price: (o.querySelector('.gprice') || {}).innerText || '', sw: document.documentElement.scrollWidth, pm: o.querySelector('.gprice').compareDocumentPosition(o.querySelector('[data-pull="1"]')) & 4 };
  });
  A(/골드로 모집/.test(c.m.t) && /지금/.test(c.price) && /다음/.test(c.price) && c.pm, 'hall: without tickets the price sits right above the gold button 「' + c.price.replace(/\s+/g, ' ') + '」');
  A(!c.l && !c.w && c.sw <= 390, 'hall: there are no special ticket rows any more (5.32.0)');
  await shot('hall_gold');
  // ── 칼무덤 ──
  await open(() => DS.openShop('blades'));
  c = await ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-bpull="1"]'), od = o.querySelector('[data-pfold="bldodds"]'), lk = o.querySelector('.bldlink'), lr = lk.getBoundingClientRect();
    return { top: b.getBoundingClientRect().top, board: !!o.querySelector('.bldboard'), od: od ? od.innerText.replace(/\s+/g, ' ') : '', lkH: lr.height, lkTop: lr.top, vh: innerHeight, sw: document.documentElement.scrollWidth, txt: o.innerText };
  });
  A(c.top < 620 && !c.board && /일반 37%/.test(c.od) && /유니크 30%/.test(c.od) && /전설 25%/.test(c.od) && /부적 8%/.test(c.od), 'blades: draw buttons on the first screen (top ' + Math.round(c.top) + '); the four rates stay on one line 「' + c.od + '」');
  A(c.lkH <= 64 && c.lkTop < c.vh && c.sw <= 390 && !bad(c.txt), 'blades: the 전설 도감 link is one row on the first screen (h ' + Math.round(c.lkH) + ')');
  await shot('blades');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-pfold="bldodds"]').click(); }); await sleep(300);
  A(await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return !!o.querySelector('.bldboard .bldline') && o.querySelector('[data-pfold="bldodds"]').getAttribute('aria-expanded') === 'true'; }), 'blades: a tap opens the full rate board');
  await shot('blades_odds');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-pfold="bldodds"]').click(); });
  // ── 마을 일 ──
  await L.edit(page, function () { s.tickets = 1; });      // 5.32.0: 딱지는 모집권 한 가지를 센다
  await open(() => DS.openTownWork());
  c = await ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), ts = [].slice.call(o.querySelectorAll('.twgrid [data-tw]')), r = ts.map(function (b) { return b.getBoundingClientRect(); }), sh = o.querySelector('.sheet') || o;
    var sc = [].slice.call(o.querySelectorAll('*')).filter(function (e) { return e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY); });
    return { n: ts.length, keys: ts.map(function (b) { return b.dataset.tw; }).join(), two: r.length > 1 && Math.abs(r[0].top - r[1].top) < 2 && r[1].left > r[0].right - 1, grids: o.querySelectorAll('.twgrid').length, bd: (o.querySelector('[data-tw="merc"] .twbd') || {}).innerText || '', hot: o.querySelector('[data-tw="merc"]').classList.contains('hot'), noBd: !o.querySelector('[data-tw="forge"] .twbd'),
      last: Math.max.apply(null, r.map(function (x) { return x.bottom; })), vh: innerHeight, scroll: sc.length, sw: document.documentElement.scrollWidth, txt: o.innerText, clip: ts.filter(function (b) { var n = b.querySelector('.tx b'); return n.scrollWidth > n.clientWidth + 1; }).length };
  });
  A(c.n >= 8 && c.grids === 2 && c.two && /^forge,merc,item,church/.test(c.keys), 'town work: ' + c.n + ' tiles in two columns, shops first (' + c.keys + ')');
  A(c.bd === '모집권 1' && c.hot && c.noBd, 'town work: a tag marks where something waits 「' + c.bd + '」');
  A(c.last < c.vh && c.clip === 0 && c.sw <= 390 && !bad(c.txt), 'town work: every tile fits on one screen (last bottom ' + Math.round(c.last) + ' / ' + c.vh + '), no clipped names');
  await shot('town');
  await ev(() => { [].slice.call(document.querySelectorAll('#app .ov')).pop().querySelector('[data-tw="church"]').click(); }); await sleep(500);
  A(await ev(() => /성당/.test(([].slice.call(document.querySelectorAll('#app .ov header h3')).pop() || {}).textContent || '')), 'town work: a tile opens its window');
  console.log('PASS');
};
