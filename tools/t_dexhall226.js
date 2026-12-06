// 2.26.0 시험: 도감소 — 창 하나에서 도감 다섯 개(몬스터 · 전설 · 위인 · 삼합 · 숙적)를 탭으로 본다
//   탭을 바꾸면 창은 그대로, 속만 바뀐다 · 어디서 열든 도감소의 그 탭 · 부대 탭 바로 가기 칸은 크기가 고르다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_dexhall226.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await L.newGame(page, { cls: 'inf', name: '김도감' });
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.cineQ = []; s.news = []; s.dex = s.dex || {}; s.dex.slime = 3; });
  const mark = { mon: '.dexg', leg: '[data-dex]', wi: '[data-wiid]', trio: '.trxl', nem: '.nmhd' };
  const state = () => ev((mark) => {
    var all = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')), hs = all.filter(function (o) { return o.classList.contains('dxhall'); }), o = hs[0];
    var nav = o && o.querySelector('.sheet > .dxtab'), tabs = nav ? [].slice.call(nav.querySelectorAll('[data-dxt]')) : [], on = nav && nav.querySelector('.dxt.on'), pane = o && o.querySelector('.sb > .dxpane');
    var r = nav ? nav.getBoundingClientRect() : null, wd = tabs.map(function (b) { return Math.round(b.getBoundingClientRect().width); });
    if (o && !o.dxId) o.dxId = Math.random();
    return { n: hs.length, ovs: all.length, id: o ? o.dxId : 0, top: all[all.length - 1] === o, key: o ? o.dxKey : '', on: on ? on.dataset.dxt : '', title: o ? (o.querySelector('.sh h3') || {}).textContent : '',
      tabs: tabs.map(function (b) { return b.dataset.dxt + ':' + b.textContent; }), pane: pane ? pane.className : '', has: !!(pane && o.dxKey && pane.querySelector(mark[o.dxKey])),
      txt: pane ? pane.innerText.slice(0, 40).replace(/\s+/g, ' ') : '', even: wd.length ? Math.max.apply(null, wd) - Math.min.apply(null, wd) <= 1 : false,
      fit: !!(r && r.left >= 0 && r.right <= innerWidth + 0.5), sw: document.documentElement.scrollWidth, vw: innerWidth, sh: o ? Math.round(o.querySelector('.sheet').getBoundingClientRect().height) : 0 };
  }, mark);
  // ── 부대 탭: 바로 가기 칸은 크기가 고르고 넘치지 않는다 · 도감소 단추 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(600);
  let c = await ev(() => {
    var bs = [].slice.call(document.querySelectorAll('#app .ov .plinks > .plk')), rows = {};
    bs.forEach(function (b) { var r = b.getBoundingClientRect(), k = Math.round(r.top); (rows[k] = rows[k] || []).push(Math.round(r.width) + 'x' + Math.round(r.height)); });
    var w = bs.map(function (b) { return Math.round(b.getBoundingClientRect().width); }), h = bs.map(function (b) { return Math.round(b.getBoundingClientRect().height); });
    var cols = getComputedStyle(document.querySelector('#app .ov .plinks')).gridTemplateColumns.split(' ').length;
    return { n: bs.length, cols: cols, rows: rows, w: Math.max.apply(null, w) - Math.min.apply(null, w), h: Math.max.apply(null, h) - Math.min.apply(null, h), over: bs.some(function (b) { return b.scrollWidth > b.clientWidth + 1; }), dx: !!document.querySelector('#app .ov .plinks [data-dxhall]') };
  });
  await ev(() => { var p = document.querySelector('#app .ov .plinks'); if (p) p.scrollIntoView({ block: 'center' }); }); await sleep(200);
  await shot('links');
  A(c.dx && c.w <= 1 && c.h <= 1 && !c.over && c.cols >= 2 && c.cols <= 4, 'the party quick links are one even grid (same width and height, nothing cut off) with a 도감소 button ' + JSON.stringify(c));
  for (const n of [5, 6, 7, 8]) {
    const k = await ev((n) => { var p = document.querySelector('#app .ov .plinks'), b = p.querySelector('.plk'); var x = p.cloneNode(false); x.style.visibility = 'hidden'; for (var i = 0; i < n; i++) x.appendChild(b.cloneNode(true)); p.parentNode.appendChild(x); var c = getComputedStyle(x).gridTemplateColumns.split(' ').length; x.remove(); return c; }, n);
    A(k === { 5: 3, 6: 3, 7: 4, 8: 4 }[n], n + ' quick links lay out in ' + k + ' columns (no lonely leftovers on a too-wide row)');
  }
  await page.click('#app .ov [data-dxhall]'); await sleep(500);
  c = await state();
  await shot('mon');
  A(c.n === 1 && c.top && c.title === '도감소' && c.key === 'mon' && c.on === 'mon' && c.has && c.tabs.length === 5, 'the button opens one 도감소 window on the monster tab, the monster dex inside ' + JSON.stringify(c));
  A(/^mon:몬스터\d+\/\d+$/.test(c.tabs[0]) && /^leg:전설\d+\/\d+$/.test(c.tabs[1]) && /^wi:위인\d+\/\d+$/.test(c.tabs[2]) && /^trio:삼합\d+\/\d+$/.test(c.tabs[3]) && /^nem:숙적(없음|\d+명)$/.test(c.tabs[4]), 'each tab shows its name and a count ' + JSON.stringify(c.tabs));
  A(c.fit && c.even && c.sw <= c.vw, 'five even tabs fit inside 390px ' + JSON.stringify(c));
  const id0 = c.id, sh0 = c.sh, ovs0 = c.ovs;
  // ── 탭을 차례로: 창은 그대로 (같은 창 · 같은 높이 · 창 수도 그대로), 속만 바뀐다 ──
  for (const k of ['leg', 'wi', 'trio', 'nem', 'mon']) {
    await page.click('#app .ov.dxhall .dxtab [data-dxt="' + k + '"]'); await sleep(250);
    c = await state();
    if (k !== 'mon') await shot(k);
    A(c.n === 1 && c.id === id0 && c.ovs === ovs0 && c.key === k && c.on === k && c.has && Math.abs(c.sh - sh0) <= 1 && c.title === '도감소', 'the ' + k + ' tab swaps only the inside (same window, same height) ' + JSON.stringify(c));
  }
  // 몬스터 칸을 눌러 자세히 (도감의 제 손잡이가 그대로 일한다)
  await page.click('#app .ov.dxhall .dexc.on'); await sleep(250);
  c = await ev(() => { var s = document.querySelector('#app .ov.dxhall .dexsel'); return s ? s.className + ' ' + s.innerText.slice(0, 20) : ''; });
  A(/dexsel on/.test(c), 'tapping a monster shows its line inside the 도감소 「' + c + '」');
  // 몬스터 도감 속 숙적 줄 → 숙적 탭으로 (새 창 없이)
  await ev(() => { var b = document.querySelector('#app .ov.dxhall [data-nmopen]'); if (b) b.click(); }); await sleep(300);
  c = await state(); A(c.n === 1 && c.id === id0 && c.key === 'nem' && c.has, 'the 숙적 line inside the monster dex switches to the 숙적 tab in the same window ' + JSON.stringify(c));
  // 전설 칸을 눌러 자세히
  await page.click('#app .ov.dxhall .dxtab [data-dxt="leg"]'); await sleep(250);
  await page.click('#app .ov.dxhall [data-dex]'); await sleep(250);
  c = await ev(() => { var s = document.querySelector('#app .ov.dxhall .dexsel'); return s ? s.className : ''; });
  A(/dexsel (on|no)/.test(c), 'tapping a legend shows where it comes from ' + c);
  // 위인: 카드 → 자세히 → 목록 (닫기 단추는 창 아래 하나뿐)
  await page.click('#app .ov.dxhall .dxtab [data-dxt="wi"]'); await sleep(250);
  c = await ev(() => { var o = document.querySelector('#app .ov.dxhall'); return [].filter.call(o.querySelectorAll('[data-close]'), function (b) { return b.offsetParent; }).length; });
  A(c === 1, 'the 위인 tab has only the window\'s own close button (' + c + ')');
  await page.click('#app .ov.dxhall [data-wiid]'); await sleep(300);
  c = await ev(() => { var o = document.querySelector('#app .ov.dxhall'); return { det: !!o.querySelector('[data-wiback]'), tab: !!o.querySelector('.dxt.on[data-dxt="wi"]'), top: Math.round(o.querySelector('.sb').scrollTop) }; });
  await shot('wi_detail');
  A(c.det && c.tab && c.top === 0, 'a 위인 card opens its page inside the 도감소, from the top ' + JSON.stringify(c));
  await page.click('#app .ov.dxhall [data-wiback]'); await sleep(250);
  c = await state(); A(c.key === 'wi' && c.has, 'back to the 위인 list ' + JSON.stringify(c));
  // 닫기
  await page.click('#app .ov.dxhall .sfoot [data-close]'); await sleep(400);
  c = await state(); A(c.n === 0, 'closing leaves no 도감소 window ' + JSON.stringify(c));
  // ── 마을 일의 줄 ──
  await ev(() => { DS.ui.closeAll(); DS.openTownWork(); }); await sleep(450);
  c = await ev(() => { var b = document.querySelector('#app .ov [data-tw="dxh"]'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
  A(/도감소/.test(c), 'town work lists the 도감소 「' + c + '」');
  await page.click('#app .ov [data-tw="dxh"]'); await sleep(450);
  c = await state(); A(c.n === 1 && c.top && c.key === 'wi' && c.has, 'the town row opens the 도감소 on the last tab seen ' + JSON.stringify(c));
  // ── 옛 문으로 열어도 도감소의 그 탭 (가방의 전설 도감 · 설정의 몬스터 도감 · 삼합 창 · 영웅관의 위인 도감) ──
  for (const [fn, k] of [['openDex', 'leg'], ['dexOpen', 'mon'], ['trioDex', 'trio'], ['nemOpen', 'nem'], ['wiDexOpen', 'wi']]) {
    await ev((fn) => { DS.ui.closeAll(); var o = DS[fn](); window.__dxr = !!(o && o.classList && o.classList.contains('dxhall')); }, fn); await sleep(350);
    c = await state(); const r = await ev(() => window.__dxr);
    A(c.n === 1 && c.key === k && c.has && r, fn + ' opens the 도감소 on ' + k + ' ' + JSON.stringify(c));
  }
  // 이미 열려 있으면 탭만 바꾼다 (창이 겹치지 않는다)
  await ev(() => { DS.openDex(); }); await sleep(300);
  c = await state(); A(c.n === 1 && c.key === 'leg', 'opening another dex while the 도감소 is open just switches the tab ' + JSON.stringify(c));
  // 위인 하나를 바로 (영웅관에서 위인 이름을 누를 때)
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(DS.WI_LIST[0].id); }); await sleep(350);
  c = await ev(() => !!document.querySelector('#app .ov.dxhall [data-wiback]')); A(c, 'opening one 위인 by id lands on that 위인\'s page');
  await ev(() => DS.ui.closeAll());
  A(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
};
