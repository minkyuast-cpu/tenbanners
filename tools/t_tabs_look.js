// 탭 손질 살펴보기: 한창 진행한 저장으로 메뉴 탭마다 세로(390×844) · 가로(844×390) 화면을 찍는다
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_tabs_look.js
//   가로 밀림이 없는지 · 탭 막대가 보이는지 · 글에 NaN/undefined 가 없는지도 본다
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await L.closeAll(page);
  await ev(() => { var a = 7; Math.random = function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; DS.G.quiet = true; DS.G.save.opt.cine = 'off'; });
  await L.edit(page, function () {
    s.gold = 123456; s.tickets = 3; s.ltk = 1; s.cineQ = []; s.news = [];
    for (var id = 1; id <= 9; id++) DS.applyClear(s, DS.scn(id));
    DS.houseOpenN(s, 6);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 34; b.exp = 0; } });
    ['guanyu', 'seondeok', 'peterpan'].forEach(function (w) { try { DS.recruitHero(s, null, { wi: w }); } catch (x) {} });
    for (var i = 0; i < 5; i++) { try { DS.recruitHero(s, Math.random); } catch (x) {} }
    ['herb', 'mana', 'endo', 'camp', 'smoke', 'drum', 'hush', 'flag', 'salve'].forEach(function (k, j) { if (DS.ITEMS[k]) s.items[k] = 2 + j; });
    var sv = s, n = 0; for (var j = 0; j < 40 && n < 14; j++) { var g = DS.rollGear({ L: 34, save: sv, zone: 'dawn', grade: j % 7 === 0 ? 5 : j % 3 === 0 ? 4 : 1 }, Math.random); if (g) { s.gear[g] = (s.gear[g] || 0) + 1; n++; } }
    DS.mercTidy(s); DS.pSync(s);
    ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; });
  });
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(900); await L.closeAll(page);
  const tabs = ['party', 'people', 'bag', 'map', 'online', 'help', 'opt'];
  const look = async (tag) => {
    for (const t of tabs) {
      await ev((t) => { DS.ui.closeAll(); DS.openMenu(t); }, t); await sleep(500);
      const m = await ev(() => { var o = document.querySelector('.ov.menu'), sb = o && o.querySelector('.sb'); return { ok: !!o, sw: document.documentElement.scrollWidth, vw: innerWidth, sbw: sb ? sb.scrollWidth - sb.clientWidth : -1, bad: /undefined|NaN|\[object/.test(o ? o.innerText : ''), off: [].filter.call(document.querySelectorAll('body, body *'), function (e) { return e.scrollTop > 0 && !e.closest('.sb'); }).map(function (e) { return (e.id || e.className || e.tagName) + ':' + e.scrollTop; }).join(' ') }; });
      A(m.ok && m.sw <= m.vw && m.sbw <= 1 && !m.bad && !m.off, tag + ' ' + t + ' opens without sideways scroll ' + JSON.stringify(m));
      await shot(tag + '_' + t);
      if (t === 'party' || t === 'people' || t === 'bag' || t === 'opt') {      // 몸판을 한 화면씩 내리며 찍는다
        for (let k = 1; k < 8; k++) {
          const more = await ev(() => { var sb = document.querySelector('.ov.menu .sb'), y0 = sb.scrollTop; sb.scrollTop = y0 + sb.clientHeight - 90; return sb.scrollTop > y0 + 4; });
          if (!more) break; await sleep(200); await shot(tag + '_' + t + '_' + k);
        }
      }
    }
  };
  await look('p');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(600);
  await look('l');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
};
