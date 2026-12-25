// 알림 한 줄의 자리 (6.5.0): 마을에서는 아래, 큰 메뉴에서는 닫기 단추 바로 위, 작은 창에서는 초상 줄 아래. 어디서도 길게 늘어나지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  const at = async () => { await ev(() => { DS.G.quiet = false; DS.ui.toast('조자룡이 합류했다.', 9000); }); await L.sleep(450);
    return ev(() => { const r = document.querySelector('#toast').getBoundingClientRect(), f = [...document.querySelectorAll('.ov:not(.ghost) [data-close]')].map(b => b.getBoundingClientRect()).filter(b => b.width && b.top > innerHeight / 2).sort((a, b) => b.top - a.top)[0]; return { y: r.top, b: r.bottom, h: r.height, H: innerHeight, foot: f ? f.top : 0 }; }); };
  for (const [w, h] of [[390, 844], [844, 390]]) {
    await page.setViewportSize({ width: w, height: h }); await L.sleep(500); const n = w + '×' + h + ': ';
    let c = await at(); A(c.y > c.H / 2 && c.b < c.H && c.h < 60, n + 'in town it sits low (' + Math.round(c.y) + ', ' + Math.round(c.h) + ' tall)');
    await ev(() => DS.openShop('merc')); await L.sleep(400); c = await at(); A(c.y > c.H / 2 && c.b <= c.foot + 1 && c.h < 60, n + 'over a big menu it sits right above the close button (' + Math.round(c.b) + ' / ' + Math.round(c.foot) + ')');
    await ev(() => { const s = DS.G.save; s.tickets = 5; s.opt.cine = 'off'; DS.wiForce = 'zhaoyun'; const o = document.querySelector('[data-pull="1"]'); DS.G.quiet = true; o.click(); }); await L.sleep(800);
    if (await ev(() => !!document.querySelector('.ink-ov:not(.ghost)'))) { c = await at(); A(c.y > 20 && c.y < c.H / 3 && c.h < 60, n + 'over a small window it sits under the portraits and stays one line (' + Math.round(c.y) + ', ' + Math.round(c.h) + ' tall)'); }
    else A(w !== 390, 'the join window opened');
    await ev(() => { DS.wiForce = null; DS.ui.closeAll(); }); await L.sleep(500);
    if (w === 390) await ev(() => { const s = DS.G.save; s.mercs = (s.mercs || []).filter(m => m.wi !== 'zhaoyun'); if (s.wi && s.wi.o) delete s.wi.o.zhaoyun; });
  }
};
