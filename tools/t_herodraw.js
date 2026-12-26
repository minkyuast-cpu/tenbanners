// 7.8.0 영웅 교환(다섯에 한 명)과 한 명씩 넘겨 보는 모집 결과
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김교환', plain: true }); await L.closeAll(page);
  // 막사: 보통 위인 여덟, 각성 하나, 잠근 사람 하나, 찜 하나
  const ids = await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat(DS.GIFT_MAIL.map(g => g.id)); delete s.pmail; s.tickets = 0; s.gold = 777; s.opt.cine = 'full';
    const mk = (w, o) => { const m = DS.addMerc(s, DS.heroType(w.cls), 5, 0); m.o = 0; m.sb = 1; m.wi = w.id; m.n = w.n; m.nc = w.cls; Object.assign(m, o || {}); return m.id; };
    const L0 = DS.WI_LIST.filter(w => w.cls === 'inf').slice(0, 12), r = { plain: L0.slice(0, 8).map(w => mk(w)), aw: mk(L0[8], { wa: 1 }), lk: mk(L0[9], { lk: 1 }), wish: mk(L0[10]) }; DS.wiWishToggle(s, L0[10].id); DS.mercTidy(s); return r; });
  let c = await ev(ids => { const s = DS.G.save, sp = DS.heroSpare(s).map(m => m.id); return { n: sp.length, bad: [ids.aw, ids.lk, ids.wish].filter(i => sp.includes(i)), four: DS.heroSwap(s, ids.plain.slice(0, 4)), lk: DS.heroSwap(s, ids.plain.slice(0, 4).concat(ids.lk)), twice: DS.heroSwap(s, [1, 1, 1, 1, 1].map(() => ids.plain[0])), bar: DS.barracks(s).length, tk: s.tickets }; }, ids);
  A(c.n >= 5 && !c.bad.length && c.bar === 11 && !c.tk, '자동은 잠금, 각성, 찜을 남긴다 ' + JSON.stringify(c));
  A(c.four === null && c.lk === null && c.twice === null, '넷, 잠근 사람, 같은 사람 다섯 번은 안 된다');
  // 영웅관에서 연다
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(600);
  await ev(() => document.querySelector('[data-heroswap]').scrollIntoView({ block: 'center' })); await shot('entry');
  await page.click('[data-heroswap]'); await L.sleep(500);
  const look = () => ev(() => { const p = document.querySelector('.rc.hx'), b = p.querySelector('footer .gold'), r = p.getBoundingClientRect(); return { t: b.innerText.replace(/\s+/g, ' '), off: b.disabled, on: p.querySelectorAll('.hx-row.picked').length, slots: p.querySelectorAll('.hx-tray i.on').length, fit: r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && p.scrollWidth <= p.clientWidth + 1, small: [...p.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height < 40).map(x => x.innerText), all: p.innerText }; });
  c = await look(); A(c.on === 5 && c.slots === 5 && !c.off && c.t === '5명 보내고 1명 뽑기' && c.fit && !c.small.length && !/undefined|위력|—|–/.test(c.all), '다섯이 저절로 골라져 있다: ' + c.t + ' ' + c.small); await shot('pick');
  await page.click('.hx-row.picked'); c = await look(); A(c.on === 4 && c.off && /1명 더 고르면/.test(c.t), '하나를 풀면 기다린다: ' + c.t);
  await page.click('[data-hxauto="5"]'); await page.click('[data-hxask]'); await L.sleep(320);
  c = await ev(() => document.querySelector('.hx').innerText); A(/이 5명이 떠나고 돌아오지 않아요/.test(c), '한 번 더 묻는다'); await shot('ask');
  const b0 = await ev(() => ({ bar: DS.barracks(DS.G.save).length, m: DS.G.save.mercs.length, gold: DS.G.save.gold, heat: DS.recruitHeat(DS.G.save) }));
  await ev(() => { DS.G.quiet = false; });
  await page.click('[data-hxgo]'); await L.sleep(900); await shot('melt');
  c = await ev(() => { const s = DS.G.save, t = DS.Save.read(DS.Save.raw()); return { m: s.mercs.length, tk: s.tickets, saved: t.mercs.length, stk: t.tickets, gold: s.gold, heat: DS.recruitHeat(s) }; });
  A(c.m <= b0.m - 4 && c.m >= b0.m - 5 && c.tk <= 1 && c.saved === c.m && c.stk === c.tk && c.gold === b0.gold && c.heat === b0.heat, '다섯이 가고 하나가 온다. 골드도 모집 값도 그대로이고 바로 저장된다 ' + JSON.stringify([b0, c]));
  await page.waitForFunction(() => document.querySelector('.hdw-card.open'), null, { timeout: 6000 }); await L.sleep(500); await shot('swap_one');
  c = await ev(() => ({ n: document.querySelector('.hdw header b').textContent, next: document.querySelector('[data-hdwnext]').textContent })); A(c.n === '1 / 1' && c.next === '결과 모아 보기', '한 명 교환도 같은 화면에서 열린다');
  await page.click('[data-hdwnext]'); await L.sleep(500); await page.click('.tenov [data-close]'); await L.sleep(500);
  A(await ev(() => !document.querySelector('.hx,.hdw,.tenov')), '확인을 누르면 영웅관으로 돌아온다');
  // 열 번 모집: 한 명씩
  await ev(() => { DS.G.save.tickets = 10; DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(500);
  await page.click('[data-pull10]'); await L.sleep(250); await shot('back');
  const seen = [], t0 = Date.now(); let kinds = [];
  for (let i = 0; i < 10; i++) {
    await page.waitForFunction(() => document.querySelector('.hdw-card.open'), null, { timeout: 5000 }); await L.sleep(420);
    c = await ev(() => { const f = document.querySelector('.hdw-front'), g = document.querySelector('.hdw-stage'), r = document.querySelector('.hdw footer').getBoundingClientRect(); return { n: document.querySelector('.hdw header b').textContent, h: f.querySelector('h2').textContent, cut: f.scrollWidth > f.clientWidth + 1 || g.scrollWidth > g.clientWidth + 1, foot: r.bottom <= innerHeight + 1, over: g.scrollHeight - g.clientHeight, t: f.innerText, tag: f.querySelector('.hdw-tag').textContent }; });
    A(c.n === (i + 1) + ' / 10' && c.h && !c.cut && c.foot && c.over <= 1 && !/undefined|—|–/.test(c.t), c.n + ' ' + c.h + ' (' + c.tag + ')' + (c.cut || c.over > 1 ? JSON.stringify(c) : '')); seen.push(c.h); if (i === 0 || i === 9) await shot('walk' + i);
    if (i === 4) { await page.click('[data-hdwprev]'); await L.sleep(250); A(await ev(h => document.querySelector('.hdw-front h2').textContent === h && !!document.querySelector('.hdw-card.open'), seen[3]), '이전으로 돌아가면 이미 열린 사람이 보인다'); await L.sleep(200); await page.click('[data-hdwnext]'); await L.sleep(300); }
    if (i === 6) { await page.mouse.move(300, 400); await page.mouse.down(); await page.mouse.move(120, 405, { steps: 4 }); await page.mouse.up(); } else if (i === 7) await page.mouse.click(195, 300); else await page.click('[data-hdwnext]');
    await L.sleep(60);
  }
  await L.sleep(500); c = await ev(() => ({ rows: document.querySelectorAll('.tenov .tenrow').length, hw: !!document.querySelector('.hdw') })); A(c.rows === 10 && !c.hw, '마지막 뒤에는 열 사람을 한 장으로 모아 본다'); await shot('sheet');
  await page.click('.tenov [data-close]'); await L.sleep(400);
  // 한눈에 보기 · 움직임 줄이기 · 좁은 화면
  await page.setViewportSize({ width: 320, height: 568 });
  await ev(() => { const s = DS.G.save; s.gold = 0; s.tickets = 10; s.mercs.filter(m => !m.h && !m.o && !m.lk).slice(0, 12).forEach(m => DS.loseMerc(s, m.id)); DS.gfxOpt = Object.assign({}, DS.gfxOpt, { calm: true }); s.opt.calm = 1; DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(500);
  await page.click('[data-pull10]'); await L.sleep(500);
  c = await ev(() => { const f = document.querySelector('.hdw-front'), h = document.querySelector('.hdw'); return { open: !!document.querySelector('.hdw-card.open'), fit: h.scrollWidth <= h.clientWidth + 1 && f.scrollWidth <= f.clientWidth + 1 && document.querySelector('.hdw footer').getBoundingClientRect().bottom <= innerHeight + 1 }; });
  A(c.fit, '320 폭에서도 넘치지 않는다 ' + JSON.stringify(c)); await L.sleep(700); await shot('narrow');
  await page.click('[data-hdwall]'); await L.sleep(500); A(await ev(() => document.querySelectorAll('.tenov .tenrow').length === 10), '한눈에 보기는 바로 열 줄로 간다');
  // 강화 보호 부적은 어디서도 골드로 살 수 없다
  await page.setViewportSize({ width: 390, height: 844 });
  await ev(() => { const s = DS.G.save; s.gold = 9999999; s.items.prot = 3; s.visited = Object.assign({}, s.visited, { gaon: 1, dodam: 1 }); DS.ui.closeAll(); DS.openShop('forge'); const h = [...document.querySelectorAll('#app .ov h4')].pop(); if (h) h.scrollIntoView({ block: 'center' }); }); await L.sleep(500); await shot('smith');
  c = await ev(() => ({ smith: document.querySelector('#app .ov:not(.ghost)').innerText, sell: !!document.querySelector('[data-prot],[data-it="prot"]'), buy: typeof DS.buyProt })); A(!c.sell && c.buy === 'undefined' && !/undefined/.test(c.smith), '대장간은 부적을 팔지 않는다');
  await ev(() => { DS.ui.closeAll(); DS.openShop('item'); }); await L.sleep(400); A(await ev(() => !document.querySelector('[data-prot],[data-it="prot"]')), '잡화점도 팔지 않는다');
};
