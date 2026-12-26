// 8.1.0 도전 결투의 재미 셋: 싸움터 뽑기, 필살 대결(바늘 누르기), 한마디. 가로 폭 390과 작은 화면, 움직임 줄이기에서도
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', hero: 'musashi' }); await L.closeAll(page);
  await page.evaluate(() => { DS.DUELPICK.on = false; });      // 8.4.0 비책은 t_duelpick.js 가 본다
  const open = async seed => {
    await ev(seed => {
      const D = DS, s = D.G.save, H = D.HALL_API || {}; D.recruitHero(s, null, { wi: 'jumong' }); D.wiSync(s);
      D.persons(s).forEach(p => { p.who.L = 60; }); D.pSync(s);
      const R = D.arenaRoster(s), me = R[0], foe = R.find(e => e.key !== me.key), sp = k => { const u = D.arenaSpec(s, k); return u; };
      const a = Object.assign({}, me, { key: 'x:a', spec: Object.assign(sp(me.key), { arKey: 'x:a', ult: 'w_musashi', ultP: 1, ultR: 1 }) }), b = Object.assign({}, foe, { key: 'x:b', spec: Object.assign(sp(foe.key), { arKey: 'x:b', ult: 'w_jumong', ultP: 1, ultR: 1 }) });
      window.__ov = D.arenaHallDuel({ a, b, seed, note: '시험', onDone: () => ({ win: true, off: false }), line: () => '시험', back: '돌아가기' });
    }, seed);
  };
  await open(3); await page.waitForFunction(() => document.querySelector('.df-reel.on'), null, { timeout: 6000 });
  const it = await ev(() => { const r = document.querySelector('.df-reel'); return r && { n: r.querySelector('b').textContent, d: r.querySelector('em').textContent, on: r.classList.contains('on') }; }); await shot('intro');
  A(it && it.on && it.d.length > 5, '싸움터가 뽑힌다 ' + JSON.stringify(it));
  await L.sleep(1800); await shot('field');
  // 필살기를 곧바로 쏘게 한다
  const fire = async who => { await ev(who => { const D = DS.arenaState().D, u = who === 'me' ? D.A : D.B, o = who === 'me' ? D.B : D.A; D.cl.at = 0; D.cl.pass = null; D.cl.n[u.id] = 0; o.uc = 0; u.uc = 100; u.gauge = 100; u.mp = u.mmp; }, who); await page.waitForFunction(() => { const D = DS.arenaState().D; return D.clash && !D.rps && document.querySelector('.df-cl .df-bar'); }, null, { timeout: 30000 }); };
  A(await ev(() => !!(DS.arenaState && DS.arenaState().D)), '판이 열렸다');
  await fire('foe'); await L.sleep(250); await shot('def');
  const box = await ev(() => { const c = document.querySelector('.df-cl'), b = c.querySelector('.df-btn').getBoundingClientRect(); return { def: c.classList.contains('def'), h: b.height, w: document.documentElement.scrollWidth - innerWidth, t0: DS.arenaState().D.sim.t }; });
  // 금빛 위에 올 때 누른다
  await ev(() => new Promise(r => { const c = document.querySelector('.df-cl'), z = c._z; (function f() { const t = (performance.now() - c._t0) / 1000; if (t > 0.2 && DS.duelGrade(DS.duelNeedle(t), z) === 2) { c.click(); r(); } else requestAnimationFrame(f); })(); }));
  const hit = await ev(() => { const c = document.querySelector('.df-cl'); return { g: c && c._hit, D: DS.arenaState().D.clash && DS.arenaState().D.clash.pick.arA }; });
  A(box.def && box.h >= 44 && box.w <= 0 && hit.g === 2, '받아쳐라: 금빛에 맞추면 완벽 ' + JSON.stringify([box, hit])); await shot('hit');
  await page.waitForFunction(() => document.querySelector('.df-cl.res'), null, { timeout: 5000 }); await L.sleep(300); await shot('res');
  await page.waitForFunction(() => !document.querySelector('.df-cl'), null, { timeout: 8000 }); await L.sleep(500); await shot('after');
  // 첫 필살 대결 직후에는 가위바위보와 다음 필살 대결 모두 쉬어야 한다.
  await page.waitForFunction(() => { const D = DS.arenaState().D; return D.wt >= D.promptAt && !D.rps; }, null, { timeout: 30000 });
  await fire('me'); await L.sleep(300); await shot('atk'); A(await ev(() => document.querySelector('.df-cl').classList.contains('atk')), '힘껏: 내가 쏠 때');
  await page.waitForFunction(() => !document.querySelector('.df-cl'), null, { timeout: 9000 }); A(true, '누르지 않아도 싸움은 이어진다');
  for (let i = 0; i < 40 && await ev(() => !!document.querySelector('.ar-rps')); i++) await L.sleep(300);
  await page.tap('.df-sb'); await L.sleep(200); await shot('say'); const n = await ev(() => [...document.querySelectorAll('.df-sl button')].map(b => [b.textContent, Math.round(b.getBoundingClientRect().height)]));
  A(n.length === 6 && n.every(x => x[1] >= 44), '한마디 여섯 ' + JSON.stringify(n)); await page.tap('.df-sl button[data-i="1"]'); await L.sleep(350); await shot('bark');
  A(await ev(() => document.querySelector('.df-sl').hidden), '고르면 접힌다');
  A(await ev(() => !DS.skfx.stat.err), '오류 없음');
};
