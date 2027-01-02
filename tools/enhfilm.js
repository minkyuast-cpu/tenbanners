'use strict';
// 강화 빛을 시각을 정해 한 장에 늘어놓는다. 줄 = 강화 수, 칸 = 가만히 넷 · 때리기 여섯(오른쪽·왼쪽·위·아래 차례로 바뀐다) · 걷기 둘.
//   CLS=inf GEAR=sword.asura NS=20,21,25,30 OUT=... node tools/shot.js tools/enhfilm.js
module.exports = async (page, shot, L) => {
  const CL = process.env.CLS || 'inf', GE = process.env.GEAR || 'sword.asura', NS = (process.env.NS || '20,21,25,30').split(',').map(Number), LITE = process.env.LITE || '';
  await L.newGame(page, { cls: CL }); await L.skipStory(page); await L.closeAll(page);
  await page.evaluate(([NS, GE, LITE]) => {
    const V = DS.G.view, u = DS.G.sim.byId['c' + DS.G.save.hero], v = V.vu[u.id], K = 9, C = 72, o = document.createElement('canvas'), g0 = o.getContext('2d'); DS.G.pause = true;
    o.width = 12 * C * 3; o.height = NS.length * C * 3; g0.fillStyle = '#4c7048'; g0.fillRect(0, 0, o.width, o.height);
    const draw = (r, c, t, x, y) => { V.time = t; v.x = x; v.y = y; v.t = 1; g0.save(); g0.beginPath(); g0.rect(c * C * 3, r * C * 3, C * 3, C * 3); g0.clip(); g0.translate((c + 0.5) * C * 3, (r + 0.56) * C * 3); g0.scale(5, 5); g0.translate(-(x * 16 + 8), -(y * 16 + 8)); g0.imageSmoothingEnabled = true; V.drawUnit(g0, v); g0.restore(); };
    const off = document.createElement('canvas').getContext('2d'), quiet = (t, x, y) => { V.time = t; v.x = x; v.y = y; v.t = 1; V.drawUnit(off, v); };
    if (LITE === 'calm') V.calmN = 1; if (LITE === 'lite') { const f = DS.fxLite; DS.fxLite = () => true; }
    NS.forEach((n, r) => {
      const id = GE + (n ? '+' + n : ''); u.enh = n; DS.G.save.chars[DS.G.save.hero].w = id; v.bob = 0; v.alpha = 1; v.lunge = null; u.face = 1; v.wgh = null; v.esw = null; let t = 100 * (r + 1) * 2.6;
      const per = n >= 30 ? 1.4 : n >= 25 ? 1.8 : 2.2; t = Math.ceil(t / per) * per;
      [0.15, 0.3, 0.45, 1].forEach((d, i) => draw(r, i, t + d, 9, 6));
      const D = [[1, 0], [-1, 0], [0, -1], [0, 1]]; t += 20;
      [[0, .05], [0, .12], [0, .26], [1, .12], [2, .12], [3, .12]].forEach((q, i) => { const d = D[q[0]]; u.face = d[0] < 0 ? -1 : 1; if (n > 20) v.esw = { t: t, a: Math.atan2(d[1], d[0]), s: 1, x: 9 + d[0], y: 6 + d[1] }; v.lunge = { dx: d[0], dy: d[1], t: q[1] / 0.22 }; draw(r, 4 + i, t + q[1], 9, 6); t += 2; });
      v.lunge = null; v.esw = null; u.face = 1; [[1, 0], [0, 1]].forEach((d, j) => { t += 3; v.wgh = null; for (let i = 0; i < 6; i++) quiet(t + i * 0.05, 9 + d[0] * i * 0.28, 4 + d[1] * i * 0.28); draw(r, 10 + j, t + 0.3, 9 + d[0] * 1.68, 4 + d[1] * 1.68); });
    });
    const b = document.createElement('div'); b.id = 'film'; b.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#000'; o.style.width = '100%'; b.appendChild(o); document.body.appendChild(b); window.__film = o.toDataURL('image/png');
  }, [NS, GE, LITE]);
  require('fs').writeFileSync(process.env.OUT + '/film_' + CL + LITE + '.png', Buffer.from((await page.evaluate(() => window.__film)).split(',')[1], 'base64'));
};
