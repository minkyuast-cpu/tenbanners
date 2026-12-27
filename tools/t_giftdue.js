// 8.7.1 기한이 있는 모두의 우편: 하던 판 · 새 판 모두에게 한 번, 기한이 지나면 받지 않은 편지도 사라진다. 시계를 바꿔 끼워 본다
'use strict';
module.exports = async (page, shot, L) => {
  const ev = (f, a) => page.evaluate(f, a), A = L.assert; await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  const c = await ev(() => { const id = 'war1227', g = DS.GIFT_MAIL.find(x => x.id === id), now0 = Date.now, at = t => { Date.now = () => t; }, s0 = DS.G.save, mk = o => Object.assign(JSON.parse(JSON.stringify(s0)), { gotMail: [], pmail: undefined }, o), has = s => (s.pmail || []).some(m => m.id === id), out = {};
    try { at(g.until - 60000); let s = mk({ ver: '8.7.0' }); DS.giftMail(s); out.run = has(s); const s1 = mk({ ver: '5.0.0', founder: '아무개' }); DS.giftMail(s1); out.old = has(s1); const n = mk({ ver: undefined }); DS.giftFresh(n); out.fresh = has(n); const keep = JSON.parse(JSON.stringify(s));
      let b = +s.gold || 0; DS.giftTake(s, id); out.plus = s.gold - b; DS.giftMail(s); out.again = has(s);
      at(g.until + 1000); b = +keep.gold || 0; DS.giftTake(keep, id); out.late = keep.gold - b; out.lateGone = !has(keep); const k2 = mk({ pmail: [{ id }] }); out.prune = DS.giftPrune(k2) && !k2.pmail; const s2 = mk({ ver: '8.7.0' }); DS.giftMail(s2); const n2 = mk({ ver: undefined }); DS.giftFresh(n2); out.lateNew = has(s2) || has(n2); } finally { Date.now = now0; }
    out.kst = new Date(g.until + 9 * 3600000).toISOString().slice(0, 16); return out; });
  console.log('G', JSON.stringify(c)); A(c.run && c.old && c.fresh && c.plus === 1000000 && !c.again, '하던 판과 새 판 모두에게 한 번'); A(c.late === 0 && c.lateGone && c.prune && !c.lateNew && c.kst === '2026-12-27T20:30', '저녁 8시 30분이 지나면 사라진다');
  await ev(() => { const g = DS.GIFT_MAIL.find(x => x.id === 'war1227'), s = DS.G.save; g.until = Date.now() + 9000; s.gotMail = DS.GIFT_MAIL.filter(x => x.id !== 'war1227').map(x => x.id); delete s.pmail; DS.giftMail(s); DS.G.quiet = false; DS.showGiftMail(null); }); await L.sleep(800); await shot('war');
  await ev(() => DS.ui.closeAll()); await page.waitForFunction(() => !DS.G.save.pmail && !document.getElementById('giftBtn'), null, { timeout: 20000 }); A(true, '켜 둔 사이에 기한이 지나면 우편 단추도 걷힌다');
};
