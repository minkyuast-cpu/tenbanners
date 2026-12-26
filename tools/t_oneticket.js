// 따끄쎄이버 — 5.32.0 「모집권은 한 가지」 검사: 새 판은 모집권 0장 · 옛 저장의 위인 모집권과 전설 영웅 모집권은 모집권으로 합쳐진다 · 영웅관에는 모집권 줄이 하나 · 보내고 뽑기도 모집권
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김한장' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; });
  // ① 새 판: 모집권 0장, 다른 표는 없다
  let c = await ev(() => { const s = DS.G.save, f = DS.newSave('새판', 'inf'); return { tk: s.tickets, wtk: 'wtk' in s, ltk: 'ltk' in s, f: f.tickets, fw: 'wtk' in f, label: DS.ticketLabel(s) }; });
  A(c.tk === 0 && !c.wtk && !c.ltk && c.f === 0 && !c.fw && c.label === '', 'a new game starts without tickets (' + c.label + ')');
  await ev(() => { DS.G.save.tickets = 12; });
  // ② 영웅관: 모집권 줄 하나. 열 번 모집은 모집권 10장
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(700);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), t = o.innerText.replace(/\s+/g, ' '); return { rows: o.querySelectorAll('.gacha .gtk').length, t, ten: o.querySelector('[data-pull10]').innerText.replace(/\s+/g, ' '), one: o.querySelector('[data-pull="1"]').innerText.replace(/\s+/g, ' '), special: !!o.querySelector('[data-pull="wi"], [data-pull="leg"]'), pill: (o.querySelector('.tkpill') || {}).innerText || '', wide: o.scrollWidth > o.clientWidth + 1 }; });
  A(c.rows === 1 && !c.special && !/위인 모집권|전설 영웅 모집권/.test(c.t) && /영웅 모집권/.test(c.t) && /모집권 12/.test(c.pill.replace(/\s+/g, ' ')) && !c.wide, 'the hall shows one ticket row and no special ticket buttons');
  A(/^열 번 모집 모집권 10장$/.test(c.ten) && /모집권 12장 → 11장/.test(c.one), 'both buttons spend the same ticket: 「' + c.one + '」, 「' + c.ten + '」');
  await shot('one_hall');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ③ 옛 저장: 위인 모집권 3장 + 전설 영웅 모집권 2장 + 모집권 1장 → 모집권 6장
  c = await ev(() => { const t = JSON.parse(JSON.stringify(DS.G.save)); t.tickets = 1; t.wtk = 3; t.ltk = 2; const r = DS.Save.read(JSON.stringify(t)); const u = JSON.parse(JSON.stringify(DS.G.save)); u.tickets = 4; u.wtk = 'x'; u.ltk = -5; const r2 = DS.Save.read(JSON.stringify(u)); const again = DS.Save.read(JSON.stringify(r)); return { tk: r.tickets, w: 'wtk' in r, l: 'ltk' in r, junk: r2.tickets, jw: 'wtk' in r2 || 'ltk' in r2, again: again.tickets }; });
  A(c.tk === 6 && !c.w && !c.l && c.again === 6, 'an old save with three hero tickets and two legend tickets becomes six tickets, once');
  A(c.junk === 4 && !c.jw, 'broken values in the old fields are dropped without adding anything');
  // ④ 보내고 뽑기: 누구를 보내든 다섯에 모집권 한 장
  c = await ev(() => { const wi = n => Array.from({ length: n }, () => ({ wi: 'mihawk' })), pl = n => Array.from({ length: n }, () => ({})); return { a: DS.swapReward(wi(5)), b: DS.swapReward(pl(5)), m: DS.swapReward(wi(3).concat(pl(7))), odd: DS.swapReward(wi(4)) }; });
  A(c.a.tk === 1 && c.a.wtk === 0 && c.b.tk === 1 && c.m.tk === 2 && c.m.wtk === 0 && c.odd === null, 'send five, get one ticket, whoever they are');
  // ⑤ 패러디 영웅이 오는 장(예전 위인 모집권의 몫)은 모집권으로 이어진다
  c = await ev(() => { const s = DS.G.save; s.pwi = 2; s.opt.cine = 'off'; DS.ui.closeAll(); DS.openShop('merc'); return { tk0: s.tickets }; }); await L.sleep(500);
  for (let i = 0; i < 3; i++) {      // 새 가문이 열리는 장면이 단추를 가리므로 단추를 직접 누르고 장면은 넘긴다
    await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov.mercs, #app .ov')).filter(x => x.querySelector('[data-pull="1"]')).pop(); o.querySelector('[data-pull="1"]').click(); }); await L.sleep(700);
    for (let k = 0; k < 4; k++) { await ev(() => { if (DS.wiCutEnd) DS.wiCutEnd(); if (DS.cineSkip) DS.cineSkip(); document.querySelectorAll('.pullov [data-close]').forEach(b => b.click()); }); await L.sleep(350); }
  }
  c = await ev(() => { const s = DS.G.save, h = s.wi.h.slice(-3).map(x => x.id); return { h, par: h.slice(0, 2).every(id => DS.WI_PARODY_IDS.indexOf(id) >= 0), pwi: 'pwi' in s, tk: s.tickets, n: s.mercs.filter(m => m.wi).length }; });
  A(c.par && !c.pwi && c.tk === 9 && c.h.length === 3 && c.n >= new Set(c.h).size,      // 같은 위인이 또 오면 사람은 늘지 않는다
    'the next two ticket pulls bring parody heroes (' + c.h.slice(0, 2).join(', ') + ') and then the mark is gone; three tickets spent');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑥ 가방에는 모집권 한 줄뿐
  c = await ev(() => { DS.ui.closeAll(); if (DS.ui.openMenu) DS.ui.openMenu('bag'); else if (DS.openMenu) DS.openMenu('bag'); const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  A(!/위인 모집권|전설 영웅 모집권/.test(c), 'the bag lists no special tickets');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑦ 좁은 화면 (320)
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(700);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), g = o.querySelector('.gacha').getBoundingClientRect(); return { fit: g.right <= innerWidth + 0.5 && document.documentElement.scrollWidth <= innerWidth + 1 && [...o.querySelectorAll('.gacha .btn')].every(b => b.getBoundingClientRect().right <= innerWidth + 0.5) }; });
  A(c.fit, 'at 320 wide the hall fits');
  await shot('one_hall_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_oneticket');
};
