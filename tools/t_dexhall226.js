// 2.26.0 시험: 도감소 — 도감 다섯 개(몬스터 · 전설 · 위인 · 삼합 · 숙적)를 한곳에서 탭으로 본다
//   부대 탭의 단추 · 마을 일의 줄로 연다 · 어디서 열든 도감 창 맨 위에 같은 탭 줄 · 탭을 누르면 그 도감으로 바뀐다 (창은 늘 하나)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_dexhall226.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await L.newGame(page, { cls: 'inf', name: '김도감' });
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.cineQ = []; s.news = []; });
  const state = () => ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov.dxh:not(.ghost)')), top = o[o.length - 1], nav = top && top.querySelector('.dxtab');
    var tabs = nav ? [].slice.call(nav.querySelectorAll('[data-dxt]')) : [], on = nav && nav.querySelector('.dxt.on');
    var r = nav ? nav.getBoundingClientRect() : null, last = tabs.length ? tabs[tabs.length - 1].getBoundingClientRect() : null;
    return { n: o.length, key: top ? top.dxKey : '', on: on ? on.dataset.dxt : '', tabs: tabs.map(function (b) { return b.dataset.dxt + ':' + b.textContent; }), title: top ? ((top.querySelector('.sh h3, .wixh b') || {}).textContent || '') : '',
      fit: !!(r && last && r.left >= 0 && r.right <= innerWidth + 0.5 && last.right <= r.right + 0.5), sw: document.documentElement.scrollWidth, vw: innerWidth, h: r ? Math.round(r.height) : 0 };
  });
  // ── 부대 탭의 단추 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(500);
  let c = await ev(() => { var b = document.querySelector('#app .ov [data-dxhall]'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
  A(/도감소/.test(c), 'the party tab has a 도감소 button 「' + c + '」');
  await page.click('#app .ov [data-dxhall]'); await sleep(500);
  c = await state();
  await shot('mon');
  A(c.n === 1 && c.key === 'mon' && c.on === 'mon' && c.tabs.length === 5 && /몬스터/.test(c.title), 'the button opens the 도감소 on the monster tab with five tabs ' + JSON.stringify(c));
  A(/^mon:몬스터\d+\/\d+$/.test(c.tabs[0]) && /^leg:전설\d+\/\d+$/.test(c.tabs[1]) && /^wi:위인\d+\/\d+$/.test(c.tabs[2]) && /^trio:삼합\d+\/\d+$/.test(c.tabs[3]) && /^nem:숙적(없음|\d+명)$/.test(c.tabs[4]), 'each tab shows its name and a count ' + JSON.stringify(c.tabs));
  A(c.fit && c.sw <= c.vw, 'the tab row fits inside 390px, no sideways page scroll ' + JSON.stringify(c));
  // ── 탭을 차례로 ──
  const want = { leg: /전설/, wi: /위인/, trio: /삼합/, nem: /숙적/, mon: /몬스터/ };
  for (const k of ['leg', 'wi', 'trio', 'nem', 'mon']) {
    await page.click('#app .ov.dxh .dxtab [data-dxt="' + k + '"]'); await sleep(450);
    c = await state();
    if (k !== 'mon') await shot(k);
    A(c.n === 1 && c.key === k && c.on === k && want[k].test(c.title) && c.fit, 'the ' + k + ' tab swaps in that dex, still one window with the tab row ' + JSON.stringify(c));
  }
  // 같은 탭을 다시 눌러도 그대로
  await page.click('#app .ov.dxh .dxtab [data-dxt="mon"]'); await sleep(300);
  c = await state(); A(c.n === 1 && c.key === 'mon', 'tapping the open tab keeps it ' + JSON.stringify(c));
  // 위인 탭: 카드를 눌러 자세히 → 탭 줄은 그대로 → 목록으로
  await page.click('#app .ov.dxh .dxtab [data-dxt="wi"]'); await sleep(450);
  await ev(() => { var b = document.querySelector('#app .ov.dxh [data-wiid]'); if (b) b.click(); }); await sleep(350);
  c = await ev(() => { var o = document.querySelector('#app .ov.dxh:not(.ghost)'); return { det: !!(o && o.querySelector('[data-wiback]')), nav: !!(o && o.querySelector('.dxtab .dxt.on[data-dxt="wi"]')) }; });
  A(c.det && c.nav, 'a 위인 card opens its page and the tab row stays ' + JSON.stringify(c));
  await shot('wi_detail');
  // 닫기
  await ev(() => { var b = document.querySelector('#app .ov.dxh:not(.ghost) [data-close]'); if (b) b.click(); }); await sleep(400);
  c = await state(); A(c.n === 0, 'closing leaves no dex window ' + JSON.stringify(c));
  // ── 마을 일의 줄 ──
  await ev(() => { DS.ui.closeAll(); DS.openTownWork(); }); await sleep(450);
  c = await ev(() => { var b = document.querySelector('#app .ov [data-tw="dxh"]'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
  A(/도감소/.test(c), 'town work lists the 도감소 「' + c + '」');
  await page.click('#app .ov [data-tw="dxh"]'); await sleep(450);
  c = await state(); A(c.n === 1 && c.key === 'wi' && c.tabs.length === 5, 'the town row opens the 도감소 (last tab seen) ' + JSON.stringify(c));
  // ── 옛 문으로 열어도 같은 탭 줄 (가방의 전설 도감 · 설정의 몬스터 도감 · 삼합 창) ──
  for (const [fn, k] of [['openDex', 'leg'], ['dexOpen', 'mon'], ['trioDex', 'trio'], ['nemOpen', 'nem'], ['wiDexOpen', 'wi']]) {
    await ev((fn) => { DS.ui.closeAll(); DS[fn](); }, fn); await sleep(350);
    c = await state(); A(c.n === 1 && c.on === k && c.tabs.length === 5, fn + ' opens with the tab row on ' + k + ' ' + JSON.stringify(c));
  }
  await ev(() => DS.ui.closeAll());
  A(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
};
