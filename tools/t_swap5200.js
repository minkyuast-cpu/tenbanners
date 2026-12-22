// 따끄쎄이버 — 5.20.0 「보내고 뽑기」 검사: 막사의 다섯을 보내면 영웅 모집권 한 장 · 다섯이 모두 위인이면 위인 모집권 · 다섯씩이 아니면 못 한다 · 잠근 사람은 못 고른다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김보냄' }); await L.closeAll(page);
  // ① 셈: 다섯에 한 장, 다섯이 모두 위인이면 위인 모집권
  let c = await ev(() => { const f = (n, w) => { const l = []; for (let i = 0; i < n; i++) l.push(i < w ? { wi: 'x' } : {}); return DS.swapReward(l); };
    return { n: DS.SWAP.n, bad: [f(0, 0), f(4, 0), f(6, 6), f(9, 5), DS.swapReward(null)], a: f(5, 0), b: f(5, 5), d: f(5, 4), e: f(10, 5), g: f(10, 7), h: f(10, 10), i: f(15, 11) }; });
  const J = JSON.stringify;
  A(c.n === 5 && c.bad.every(x => x === null) && J(c.a) === J({ wtk: 0, tk: 1 }) && J(c.b) === J({ wtk: 1, tk: 0 }) && J(c.d) === J({ wtk: 0, tk: 1 }), 'five people make one ticket; only five 위인 make a 위인 ticket; other counts make nothing');
  A(J(c.e) === J({ wtk: 1, tk: 1 }) && J(c.g) === J({ wtk: 1, tk: 1 }) && J(c.h) === J({ wtk: 2, tk: 0 }) && J(c.i) === J({ wtk: 2, tk: 1 }), 'larger picks: ' + J(c.e) + ' ' + J(c.g) + ' ' + J(c.h) + ' ' + J(c.i));
  // ② 막사를 채운다: 보통 사람 일곱, 위인 다섯, 잠근 사람 하나
  const ids = await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat(DS.GIFT_MAIL.map(g => g.id)); delete s.pmail; s.tickets = 0; s.wtk = 0;
    const mk = (g, wi, lk) => { const m = DS.addMerc(s, 'm_sword', g, 0); m.o = 0; m.sb = 1; if (wi) m.wi = wi; if (lk) m.lk = 1; return m.id; };
    const wis = DS.WI_LIST.filter(w => w.cls === 'inf').slice(0, 5).map(w => w.id);
    const o = { plain: [1, 1, 1, 2, 2, 3, 3].map(g => mk(g)), wi: wis.map(w => mk(5, w)), lk: mk(1, null, 1) }; DS.mercTidy(s); return o; });
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await L.sleep(600);
  await page.click('[data-bsel]'); await L.sleep(300);
  const foot = () => ev(() => { const b = document.querySelector('[data-bswap]'), go = document.querySelector('.bselgo'), r = go.getBoundingClientRect(); return { t: b.innerText.replace(/\s+/g, ' ').trim(), off: b.disabled, fit: [...go.querySelectorAll('button')].every(x => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().right <= innerWidth + 0.5) && r.right <= innerWidth + 0.5, hint: (document.querySelector('.bswh') || {}).textContent || '', small: [...go.querySelectorAll('button, small')].some(x => parseFloat(getComputedStyle(x).fontSize) < 12) }; });
  c = await foot();
  A(c.off && /보내고 뽑기 0 \/ 5명/.test(c.t) && /5명을 보내면 영웅 모집권 한 장/.test(c.hint) && c.fit && !c.small, 'the picker explains the exchange and the button waits (' + c.t + ')');
  const pick = async l => { for (const id of l) { await page.click('[data-bpick="' + id + '"]'); await L.sleep(120); } };
  await pick(ids.plain.slice(0, 4)); c = await foot();
  A(c.off && /4 \/ 5명/.test(c.t), 'four picked: still waiting (' + c.t + ')');
  A(await ev(id => { const r = document.querySelector('.bpick .brow.no'); return !document.querySelector('[data-bpick="' + id + '"]') && !!r; }, ids.lk), 'a locked person cannot be picked');
  await pick(ids.plain.slice(4, 5)); c = await foot();
  A(!c.off && c.t === '5명 보내고 1번 뽑기' && c.fit, 'five picked: 「' + c.t + '」');
  await shot('swap_pick');
  const st0 = await ev(() => ({ bar: DS.barracks(DS.G.save).length, tk: DS.G.save.tickets || 0, wtk: DS.G.save.wtk || 0 }));
  await page.click('[data-bswap]'); await L.sleep(400);
  c = await ev(() => { const o = document.querySelectorAll('.ov'), q = o[o.length - 1]; return { t: q.innerText.replace(/\s+/g, ' '), n: q.querySelectorAll('.mlist li').length }; });
  A(/5명을 보내고 새로 뽑을까\?/.test(c.t) && /받는 것: 영웅 모집권 1장/.test(c.t) && /돌아오지 않는다/.test(c.t) && c.n === 5 && !/[—–]|위력|undefined/.test(c.t), 'one confirmation names the five and the ticket');
  await shot('swap_confirm');
  // 실제로 쓴 저장을 다시 읽는다. 떠난 사람이 있으면 그 순간부터 모집권도 함께 있어야 한다.
  await ev(() => {
    const store = DS.Save.store;
    window.swapSaves = [];
    DS.Save.store = function () {
      const ok = store.apply(this, arguments), t = DS.Save.read(DS.Save.raw());
      if (t) window.swapSaves.push([DS.barracks(t).length, t.tickets || 0, t.wtk || 0]);
      return ok;
    };
    window.endSwapWatch = () => { DS.Save.store = store; return window.swapSaves; };
  });
  await page.click('#yesSwap'); await L.sleep(500);
  c = await ev(() => ({ bar: DS.barracks(DS.G.save).length, tk: DS.G.save.tickets || 0, wtk: DS.G.save.wtk || 0, toast: (document.querySelector('#toast') || {}).textContent || '', picking: !!document.querySelector('.bpick') }));
  A(c.bar === st0.bar - 5 && c.tk === st0.tk + 1 && c.wtk === st0.wtk && /5명을 보냈다\. 영웅 모집권 1장을 받았다/.test(c.toast) && !c.picking, 'five left the barracks and one hero ticket came (' + c.toast + ')');
  // ③ 위인 다섯: 위인 모집권
  await page.click('[data-bsel]'); await L.sleep(300);
  // 위인 넷에 일반 한 명을 섞으면, 위인 모집권으로 착각하지 않게 고르는 곳과 확인 창에서 모두 알린다.
  await pick(ids.wi.slice(0, 4).concat(ids.plain[5])); c = await foot();
  A(/영웅 모집권 1장/.test(c.hint) && /위인 4명/.test(c.hint) && /위인 모집권은 받지 못해요/.test(c.hint), '혼합 교환의 실제 모집권을 먼저 알린다');
  await page.click('[data-bswap]'); await L.sleep(400);
  A(await ev(() => /위인 4명/.test(document.querySelector('.mswapbox [role="alert"]').textContent)), '확인 창에서 위인 손실을 한 번 더 알린다');
  await shot('mixed');
  await page.click('.mswapbox [data-close]'); await L.sleep(400);
  await pick([ids.plain[5], ids.wi[4]]); c = await foot();
  A(/위인 모집권 1장/.test(c.hint) && !/못해요/.test(c.hint), '위인 다섯을 고르면 모집권 안내가 즉시 바뀐다');
  A(!c.off && c.t === '5명 보내고 1번 뽑기', 'five 위인 picked');
  await page.click('[data-bswap]'); await L.sleep(400);
  c = await ev(() => { const o = document.querySelectorAll('.ov'), q = o[o.length - 1]; return q.innerText.replace(/\s+/g, ' '); });
  A(/받는 것: 위인 모집권 1장/.test(c) && !/영웅 모집권/.test(c), 'five 위인 are worth a 위인 ticket');
  await page.click('#yesSwap'); await L.sleep(500);
  c = await ev(() => ({ bar: DS.barracks(DS.G.save).length, tk: DS.G.save.tickets || 0, wtk: DS.G.save.wtk || 0, wi: DS.G.save.mercs.filter(m => m.wi).length }));
  A(c.bar === st0.bar - 10 && c.tk === st0.tk + 1 && c.wtk === st0.wtk + 1 && c.wi === 0, 'the five 위인 left and one 위인 ticket came');
  const saved = (await ev(() => window.endSwapWatch())).filter(x => x[0] < st0.bar);
  A(saved.some(x => x[0] === st0.bar - 5) && saved.some(x => x[0] === st0.bar - 10) &&
    saved.every(([n,t,w]) => t === st0.tk + 1 && w === st0.wtk + (n === st0.bar - 10 ? 1 : 0)), '교환 직후 모든 저장에 모집권이 함께 있다');
  // ④ 취소하면 아무 일도 없다 · 전투 중에는 못 한다
  await ev(() => { const s = DS.G.save; for (let i = 0; i < 4; i++) { const m = DS.addMerc(s, 'm_sword', 1, 0); m.o = 0; m.sb = 1; } DS.mercTidy(s); DS.ui.closeAll(); DS.openMenu('party'); }); await L.sleep(500);
  await page.click('[data-bsel]'); await L.sleep(300);
  const five = await ev(lk => DS.barracks(DS.G.save).filter(m => !m.lk && m.id !== lk).slice(0, 5).map(m => m.id), ids.lk);
  await pick(five); await page.click('[data-bswap]'); await L.sleep(400);
  await ev(() => { const o = document.querySelectorAll('.ov'), q = o[o.length - 1]; q.querySelector('[data-close]').click(); }); await L.sleep(300);
  c = await ev(() => ({ bar: DS.barracks(DS.G.save).length, tk: DS.G.save.tickets || 0 }));
  A(c.tk === st0.tk + 1 && c.bar === st0.bar - 10 + 4, 'cancelling changes nothing');
  // ⑤ 좁은 화면 (320)
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(500);
  c = await foot();
  A(c.fit && !c.small && !c.off, 'at 320 wide the three buttons fit (' + c.t + ')');
  await shot('swap_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_swap5200');
};
