// 따끄쎄이버 — 4.4.0 「입체 그림」 검사: 3D 로 렌더한 그림이 들어 있고, 고급 차림에서만 쓰이며, 예전 그림 느낌에서는 한 점도 끼지 않는다.
//   H=844 OUT=qa_out/bl440 node tools/shot.js tools/t_bl440.js
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  // ① 그림은 CSS 변수로 한 번씩 들어 있고, 모두 읽힌다
  let c = await ev(async () => {
    const names = (DS.BLN || []).map(n => n.replace(/_/g, '-'));
    const bad = names.filter(n => !/^data:image\/webp;base64,/.test(DS.blUrl(n)));
    await new Promise(r => { if (DS.blWhen(names, r)) r(); });
    const unread = names.filter(n => !DS.blImg(n));
    const html = document.documentElement.outerHTML.length;
    return { n: names.length, bad, unread, html, has: ['quilt', 'weave', 'jewel-tl', 'sc-moon', 'sc-castle', 'sc-cloud', 'ic-coin', 'ic-star', 'ic-star-off', 'ic-herb', 'ic-mana', 'ic-stamina'].filter(n => !DS.blHas(n)) };
  });
  A(c.n >= 20 && !c.bad.length && !c.unread.length && !c.has.length, 'rendered images are embedded once as CSS variables and all decode (' + c.n + ' images, missing: ' + JSON.stringify(c.bad.concat(c.unread, c.has)) + ')');
  A(c.html < 17e6, 'the page stays well under the size limit (' + Math.round(c.html / 1e5) / 10 + ' MB of text)');      // 7.8.0: 아티팩트 판(16MB)을 버리고 웹 판만 낸다. 휴대폰이 받는 크기는 압축해 6.7MB
  // ② 첫 화면: 고급 차림이면 3D 달 · 성 · 구름으로 굽는다. 예전 그림이면 예전 그림
  await L.sleep(900);
  c = await ev(() => { const h = document.querySelector('#s-title'), s = h && h._tsc && h._tsc.scene(); return { lux: !!DS.LUX, bl: s && s.bl3, moonR: s && s.moon[2], u: s && s.u }; });
  A(c.lux && c.bl && c.bl.moon && c.bl.castle && c.bl.cloud, 'the title night scene uses the rendered moon, castle and cloud (' + JSON.stringify(c) + ')');
  await shot('title');
  c = await ev(async () => { DS.setLux(false); DS.titleRedraw(); await new Promise(r => setTimeout(r, 700)); const h = document.querySelector('#s-title'), s = h && h._tsc && h._tsc.scene(); const r = { lux: !!DS.LUX, bl: s && s.bl3 }; DS.setLux(true); DS.titleRedraw(); await new Promise(r2 => setTimeout(r2, 500)); return r; });
  A(!c.lux && c.bl && !c.bl.moon && !c.bl.castle && !c.bl.cloud, 'with the old look the title scene is drawn the old way (' + JSON.stringify(c) + ')');
  // ③ 아이콘: 고급 차림에서는 선 그림을 숨기고 렌더를 깐다. 예전 그림에서는 선 그림 그대로. 메뉴 탭 · 윗줄 단추는 늘 선 그림
  await L.newGame(page, { cls: 'mag', name: '연기' });
  await ev(() => { DS.G.save.opt.cine = 'off'; });
  await L.sleep(500);
  const look = () => ev(() => {
    const q = (sel) => { const e = document.querySelector(sel); if (!e) return null; const cs = getComputedStyle(e), k = e.firstElementChild; return { bg: /^url\(/.test(cs.backgroundImage), line: k ? getComputedStyle(k).visibility !== 'hidden' : null, w: Math.round(e.getBoundingClientRect().width) }; };
    return { coin: q('#top svg.ic-coin, #s-game svg.ic-coin'), menu: q('#bMenu svg.ic'), map: q('#bMap svg.ic'), slot: q('#bot svg.ic-mana, #bot svg.ic-herb') };
  });
  c = await look();
  A(c.coin && c.coin.bg && c.coin.line === false && c.coin.w >= 12, 'the gold coin in the HUD is the rendered coin, its line drawing hidden (' + JSON.stringify(c.coin) + ')');
  A(c.menu && !c.menu.bg && c.menu.line && c.map && !c.map.bg && c.map.line, 'the top menu and map buttons keep their line icons (' + JSON.stringify([c.menu, c.map]) + ')');
  A(!c.slot || (c.slot.bg && c.slot.line === false), 'the item buttons show rendered herbs and potions (' + JSON.stringify(c.slot) + ')');
  await shot('town');
  await ev(() => DS.setLux(false)); await L.sleep(200);
  c = await look();
  A(c.coin && !c.coin.bg && c.coin.line, 'with the old look the coin is the line icon again (' + JSON.stringify(c.coin) + ')');
  await ev(() => DS.setLux(true)); await L.sleep(200);
  // ④ 창: 누빔 가죽 · 모서리 보석 · 짜임, 메뉴 탭은 선 그림
  //    5.14.0 부터 부대 메뉴는 글이 잘 보이게 무늬 없는 바탕을 쓴다. 누빔 가죽은 가게 창에서 본다
  await ev(() => DS.openShop('item')); await L.sleep(400);
  const lea = await ev(() => { const sh = document.querySelector('.ov:not(.ghost) .sheet'), cs = sh && getComputedStyle(sh), af = sh && getComputedStyle(sh, '::after'); const o = sh && sh.closest('.ov'); return { quilt: !!cs && /image\/webp/.test(cs.backgroundImage), street: !!o && !!o.dataset.street && /gradient/.test(cs.backgroundImage), jewel: !!af && /image\/webp/.test(af.backgroundImage) }; });
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  await ev(() => DS.openMenu('bag')); await L.sleep(400);
  c = await ev(() => {
    const sh = document.querySelector('.ov .sheet'), cs = sh && getComputedStyle(sh), af = sh && getComputedStyle(sh, '::after');
    const tabs = Array.from(document.querySelectorAll('.mtabs svg.ic')).map(e => ({ bg: /^url\(/.test(getComputedStyle(e).backgroundImage), line: e.firstElementChild ? getComputedStyle(e.firstElementChild).visibility !== 'hidden' : null }));
    const root = getComputedStyle(document.documentElement);
    return { quilt: !!cs && /image\/webp/.test(cs.backgroundImage), jewel: !!af && /image\/webp/.test(af.backgroundImage), tabs: tabs.length, tabBad: tabs.filter(t => t.bg || !t.line).length, weave: /--bl-weave/.test(root.getPropertyValue('--x-weave')) || /image\/webp/.test(root.getPropertyValue('--x-weave')) };
  });
  // 5.48.0 부터 잡화점 · 대장간 · 근린공원 창은 누빔 가죽 대신 그 가게의 거리 바탕을 쓴다 (모서리 보석은 그대로)
  A((lea.quilt || lea.street) && lea.jewel && c.jewel, 'shop windows wear their own backdrop (the street of that shop since 5.48.0), and every window keeps its corner jewels (' + JSON.stringify(lea) + ' ' + JSON.stringify(c) + ')');
  A(c.tabs >= 5 && c.tabBad === 0, 'every menu tab keeps its line icon (' + c.tabs + ' tabs, ' + c.tabBad + ' changed)');
  await shot('bag');
  await ev(() => DS.setLux(false)); await L.sleep(200);
  c = await ev(() => { const sh = document.querySelector('.ov .sheet'), cs = sh && getComputedStyle(sh); return { webp: !!cs && /image\/webp/.test(cs.backgroundImage) }; });
  A(!c.webp, 'with the old look the window has no rendered texture');
  await ev(() => { DS.setLux(true); DS.ui.closeAll(); }); await L.sleep(200);
  // ⑤ 소모품 그림: 가게와 가방의 칸도 같은 렌더를 쓴다 (고급 차림)
  await ev(() => DS.openShop('item')); await L.sleep(500);
  c = await ev(() => { const e = Array.from(document.querySelectorAll('.ov .gi, .ov .ico')).map(x => getComputedStyle(x).backgroundImage); return { n: e.length, webp: e.filter(b => /image\/webp/.test(b)).length }; });
  A(c.n >= 3 && c.webp >= 3, 'shop rows show rendered item icons (' + JSON.stringify(c) + ')');
  await shot('shop');
  await ev(() => DS.ui.closeAll());
  // ⑥ 결과 창의 별: 받은 별은 금 별, 못 받은 별은 검은 쇠 별
  await ev(() => { const d = document.createElement('div'); d.id = 'blT'; d.innerHTML = '<div class="result r26"><span class="rstars">' + [0, 1, 2].map(i => '<i class="st' + (i < 2 ? '' : ' off') + '" style="--i:' + i + '">' + DS.icon('star', 30) + '</i>').join('') + '</span></div>'; document.querySelector('#app').appendChild(d); });
  await L.sleep(900);
  c = await ev(() => { const s = Array.from(document.querySelectorAll('#blT .st svg')).map(e => getComputedStyle(e).backgroundImage); const r = { on: s[0].slice(0, 40), off: s[2].slice(0, 40), same: s[0] === s[2] }; document.querySelector('#blT').remove(); return r; });
  A(/image\/webp/.test(c.on) && /image\/webp/.test(c.off) && !c.same, 'result stars are rendered: gold for earned, dark for missed (' + JSON.stringify([c.on.slice(0, 30), c.off.slice(0, 30), c.same]) + ')');
  // ⑦ 4.5.0: 고급 차림의 숫자 글꼴은 본문 글꼴, 예전 그림은 픽셀 글꼴 · 지도 위 글자도 같다 · 장비 아이콘은 렌더
  c = await ev(() => {
    const f = () => getComputedStyle(document.documentElement).getPropertyValue('--f-num');
    const lux = { num: f(), cv: DS.cvFont(12) }; DS.setLux(false); const old = { num: f(), cv: DS.cvFont(12) }; DS.setLux(true);
    return { lux, old };
  });
  A(/TB Body B/.test(c.lux.num) && !/Pixel/.test(c.lux.num) && /TB Body B/.test(c.lux.cv) && !/Pixel/.test(c.lux.cv), '4.5.0: with the premium look numbers and map labels use the body font (' + JSON.stringify(c.lux) + ')');
  A(/Pixel/.test(c.old.num) && /Pixel/.test(c.old.cv), '4.5.0: with the old look they keep the pixel font (' + JSON.stringify(c.old) + ')');
  c = await ev(() => {
    const out = { n: 0, webp: 0, uniq: 0, miss: [] }, d = document.createElement('div'); d.id = 'blG'; document.querySelector('#app').appendChild(d);
    const ids = []; Object.keys(DS.GEAR_CAT).forEach(c => { for (let e = 0; e <= 20; e += 2) ids.push(c + '.A' + (e ? '+' + e : '')); const U = (DS.UNIQ || {})[c]; (Array.isArray(U) ? U.map(x => (x && (x.line || x.id)) || x) : Object.keys(U || {})).forEach(l => ids.push(String(l).indexOf('.') > 0 ? String(l) : c + '.' + l)); });
    const seen = {};
    ids.forEach(id => { let g = null; try { g = DS.gear(id); } catch (x) { g = null; } if (!g) return; const k = g.cat + '|' + (g.uniq ? g.line : g.mat || 1); if (seen[k]) return; seen[k] = 1; if (g.uniq) out.uniq++; d.innerHTML = DS.iconHtml('gear', id, { size: 56 }); const e = d.firstElementChild; out.n++; if (/image\/webp/.test(getComputedStyle(e).backgroundImage)) out.webp++; else if (out.miss.length < 6) out.miss.push(id); });
    d.remove(); return out;
  });
  A(c.n >= 40 && c.uniq >= 20 && c.webp === c.n - c.uniq, '4.5.0: every plain gear icon is a render and every legend keeps its own art (' + JSON.stringify(c) + ')');
  console.log('bl440 done');
};
