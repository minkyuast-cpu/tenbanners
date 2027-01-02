// 8.9.86 화면: 부서지지 않는 장비를 +20 에서 강화한다 (성공 · 그대로 · 대실패 셋). W=390 H=844 · W=320 H=568
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf' }); await L.skipStory(page);
  await L.edit(page, function () { s.gold = 1e9; s.items.prot = 3; s.gear = { 'sword.oath+20': 1, 'sword.A+5': 1 }; s.chars[s.hero].w = 'sword.asura+24'; s.opt.cine = 'off'; }); await L.closeAll(page);
  const fit = () => ev(() => { const o = document.querySelector('.ov.enhov'); return { t: o.textContent.replace(/\s+/g, ' '), out: [...o.querySelectorAll('.odds > div, .odds small, .fr, .fr2, .enhnext')].filter(x => x.offsetParent && (x.getBoundingClientRect().right > innerWidth + 1 || x.scrollWidth > x.clientWidth + 2)).map(x => x.className + ':' + x.textContent.slice(0, 20)), over: document.documentElement.scrollWidth > innerWidth + 1 }; });
  await ev(() => { DS.forgeOpen({ id: 'sword.oath+20' }); }); await sleep(450); await shot('묻기');
  let c = await fit(); A(/30%성공\+21/.test(c.t.replace(/ /g, '')) && /30%실패/.test(c.t.replace(/ /g, '')) && /40%대실패\+19가/.test(c.t.replace(/ /g, '')) && !c.out.length && !c.over && !(await ev(() => !!document.querySelector('#protEnh'))), '세 결과가 한눈에: ' + JSON.stringify(c).slice(0, 400));
  const go = async (sel, x) => { await ev(a => { window.__r = Math.random; const v = a[1]; DS.__roll = v; const e0 = DS.enhance; DS.enhance = function (s, r) { DS.enhance = e0; return e0.call(DS, s, r, () => v); }; document.querySelector(a[0]).click(); }, [sel, x]); await sleep(2900); };
  await go('#yesEnh', 0.99); await sleep(300); await shot('대실패'); c = await fit();
  A(/대실패, 한 단계 내려갔다/.test(c.t) && /\+20 → \+19/.test(c.t) && !c.out.length && await ev(() => DS.G.save.gear['sword.oath+19'] === 1 && !DS.G.save.gear['sword.oath+20']), '대실패: ' + JSON.stringify(c).slice(0, 300));
  await ev(() => document.querySelector('.ov.enhov [data-close]').click()); await sleep(350);
  await ev(() => { DS.forgeOpen({ ch: DS.G.save.hero, sl: 'w' }); }); await sleep(450); await go('#yesEnh', 0.5); await shot('그대로'); c = await fit();
  A(/실패, 그대로다/.test(c.t) && /대실패 40%/.test(c.t) && await ev(() => DS.G.save.chars[DS.G.save.hero].w === 'sword.asura+24') && !c.out.length, '그대로: ' + JSON.stringify(c).slice(0, 260));
  await sleep(700); await go('#againEnh', 0.01); await shot('성공'); c = await fit();
  A(/\+25 성공/.test(c.t) && await ev(() => DS.G.save.chars[DS.G.save.hero].w === 'sword.asura+25') && !c.out.length, '성공: ' + JSON.stringify(c).slice(0, 260));
  await ev(() => DS.ui.closeAll()); await sleep(300); await ev(() => DS.openShop('forge')); await sleep(600); await shot('대장간'); await ev(() => document.querySelector('[data-fghelp]').click()); await sleep(400); await shot('풀이');
  c = await ev(() => ({ t: document.querySelector('.fgrule').textContent, row: [...document.querySelectorAll('.fgst')].map(x => x.textContent).join(' / '), over: document.documentElement.scrollWidth > innerWidth + 1 })); A(/\+30까지/.test(c.t) && /대실패 40%/.test(c.t) && /대실패하면 \+24/.test(c.row) && !c.over, '대장간: ' + c.row);
};
