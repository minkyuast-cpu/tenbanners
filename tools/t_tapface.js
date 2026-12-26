// 7.8.2 사람 창과 가문 창의 얼굴을 누르면 바로 기술 구경
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김누름' }); await L.closeAll(page);
  const look = () => ev(() => { const r = document.querySelector('.skill-room'); return r ? { sk: r.dataset.skill, n: document.querySelectorAll('.skill-room').length } : null; });
  const head = () => ev(() => { const o = [...document.querySelectorAll('#app .ov:not(.ghost)')].pop(), b = o.querySelector('.ph2 [data-wisk]'), r = b && b.getBoundingClientRect(), k = b && b.querySelector('.pwk').getBoundingClientRect(), id = o.querySelector('.pid').getBoundingClientRect(); return b ? { id: b.dataset.wisk, aw: b.dataset.aw, w: r.width, h: r.height, hit: k.right <= r.right + 1 && k.bottom <= r.bottom + 1 && k.height >= 14 && id.left >= r.right, fit: o.querySelector('.ph2').getBoundingClientRect().right <= innerWidth } : null; });
  const close = async () => { await page.click('[data-sr="close"]'); await L.sleep(400); };
  const wi = await ev(() => DS.G.save.chars[DS.G.save.hero].ps.wi);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.charSheetOpen(DS.G.save.hero); }); await L.sleep(500);
  let h = await head(); A(h && h.id === wi && h.aw === '0' && h.w >= 60 && h.h >= 60 && h.hit && h.fit, '가문 창의 얼굴이 단추다 ' + JSON.stringify(h)); await shot('house');
  await page.click('.ph2 [data-wisk]'); await L.sleep(700); let k = await look(); A(k && k.sk === 'w_' + wi && k.n === 1, '누르면 바로 그 사람의 기술: ' + JSON.stringify(k)); await shot('room');
  await close(); A(await ev(() => !document.querySelector('.skill-room') && !!document.querySelector('.ph2 [data-wisk]')), '닫으면 보던 창으로 돌아온다');
  await ev(() => { const s = DS.G.save, p = s.chars[s.hero].ps; p.wa = 1; p.ul = 'w_' + p.wi + '_x'; DS.pSync(s); DS.ui.closeAll(); DS.heroInfo(); }); await L.sleep(500);
  h = await head(); A(h && h.aw === '1', '맹주 창도'); await page.click('.ph2 [data-wisk]'); await L.sleep(700); k = await look(); A(k.sk === 'w_' + wi + '_x', '각성한 사람은 각성한 기술부터: ' + k.sk); await close();
  await ev(() => { const s = DS.G.save, p = s.chars[s.hero].ps; delete p.wi; delete p.wa; DS.ui.closeAll(); DS.heroInfo(); }); await L.sleep(400); A(await head() === null && await ev(() => !!document.querySelector('.ph2 div.ppor')), '위인이 아니면 그대로 그림');
};
