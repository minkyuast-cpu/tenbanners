// 8.4.0 비책 싸움의 화면: 카드 셋, 고르기, 공개, 겹쳐서 사라짐, 싸움 중의 이름표. PORT=320 이면 좁은 화면
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', hero: 'musashi' }); await L.closeAll(page);
  await ev(() => { const D = DS, s = D.G.save; D.recruitHero(s, null, { wi: 'jumong' }); D.wiSync(s); D.persons(s).forEach(p => { p.who.L = 60; }); D.pSync(s); });
  const open = async seed => { await ev(seed => { const D = DS, s = D.G.save, R = D.arenaRoster(s), me = R[0], foe = R.find(e => e.key !== me.key), sp = k => D.arenaSpec(s, k);
    const a = Object.assign({}, me, { key: 'x:a', spec: Object.assign(sp(me.key), { arKey: 'x:a' }) }), b = Object.assign({}, foe, { key: 'x:b', spec: Object.assign(sp(foe.key), { arKey: 'x:b' }) });
    D.arenaHallDuel({ a, b, seed, note: '시험', onDone: () => ({ win: true, off: false }), line: () => '시험', back: '돌아가기' }); }, seed); await page.waitForSelector('.dp-l button', { timeout: 9000 }); await L.sleep(450); };
  await open(3); await shot('cards');
  const c = await ev(() => { const B = [...document.querySelectorAll('.dp-l button')], sg = document.querySelector('.ar-stage').getBoundingClientRect(); return { n: B.length, t: B.map(b => b.innerText.replace(/\s+/g, ' ')), h: Math.min(...B.map(b => b.getBoundingClientRect().height)), w: Math.min(...B.map(b => b.getBoundingClientRect().width)), cut: B.some(b => b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1), inn: B.every(b => { const r = b.getBoundingClientRect(); return r.left >= sg.left && r.right <= sg.right && r.top >= sg.top && r.bottom <= sg.bottom; }), t0: DS.arenaState().D.sim.t }; });
  A(c.n === 3 && c.h >= 100 && c.w >= 84 && !c.cut && c.inn && c.t0 === 0, '비책 셋 ' + JSON.stringify(c));
  await ev(() => { DS.arenaState().D.pk.pick.arB = 2; }); await page.tap('.dp-l button[data-i="0"]'); await page.waitForSelector('.dp-v', { timeout: 5000 }); await L.sleep(400); await shot('open');
  A(await ev(() => !document.querySelector('.dp-r.x') && document.querySelectorAll('.dp-r').length === 2), '다르면 공개'); await page.waitForSelector('.dp-tags', { timeout: 6000 }); await L.sleep(900); await shot('fight');
  A(await ev(() => document.querySelectorAll('.dp-tags>span:not(.no)').length === 2 && DS.arenaState().D.sim.t > 0), '싸우는 동안 이름표 둘');
  await ev(() => DS.arenaClose()); await L.sleep(300); await open(4); await ev(() => { DS.arenaState().D.pk.pick.arB = 1; }); await page.tap('.dp-l button[data-i="1"]'); await page.waitForSelector('.dp-r.x', { timeout: 5000 }); await L.sleep(400); await shot('same');
  await page.waitForFunction(() => DS.arenaState().D.pk.over, null, { timeout: 6000 }); A(await ev(() => !DS.arenaState().D.pk.on.arA), '같으면 둘 다 사라진다');
  await ev(() => DS.arenaClose()); await L.sleep(300); await open(5); await page.waitForFunction(() => DS.arenaState().D.pk.over, null, { timeout: 15000 }); A(true, '고르지 않아도 싸움은 시작된다'); A(await ev(() => !DS.skfx.stat.err), '오류 없음');
};
