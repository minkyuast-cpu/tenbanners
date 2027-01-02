// 새 장면이 너무 늦게 서는 기술 찾기: 시전 뒤 큰 조각이 마지막으로 새로 걸린 때를 잰다.
//   [SHARD=1/3] [ABS=3] PAGE=… OUT=… node tools/shot.js tools/sk2late.js
//   2.2초 넘게 가는 큰 조각이 시전 뒤 ABS(3)초를 넘어 처음 걸리면 적는다. 짧은 싸움에서는 끝을 못 본다 (8.9.70: 스모커의 군함이 7.25초에 나왔다).
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page, { cls: 'inf', name: '늦은 장면' }); await L.closeAll(page);
  const E = process.env, sh = (E.SHARD || '1/1').split('/').map(Number), ABS = +E.ABS || 3;
  const ids = (await page.evaluate(() => Object.keys(DS.sk2.HERO))).filter((x, i) => i % sh[1] === sh[0] - 1), all = [];
  for (let i = 0; i < ids.length; i += 15) all.push(...await page.evaluate(([part]) => {
    DS.G.quiet = true; const out = [];
    for (const id of part) for (const aw of [0, 1]) {
      const sid = 'w_' + id + (aw ? '_x' : ''), w = DS.WI[id]; if (!w || !DS.SKILLS[sid]) continue;
      const r = DS.skillSample(w.cls, w, sid, !!aw), cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:300px'; document.body.appendChild(cv);
      const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {}; v.W = 390; v.H = 300;
      let fired = false, t0 = 0; const seen = new Set(), born = [];
      for (let t = 0; t < 9; t += 0.05) {
        r.sim.update(0.05); if (!fired && r.sim.t >= 0.3) { fired = true; r.cast(); t0 = r.sim.t; }
        const ev = r.sim.drain();
        v.frame(0.025, ev);
        for (const p of v.skfx || []) if (!seen.has(p)) { seen.add(p); if (p.dur >= 2.2 && p.k) born.push([r.sim.t - t0, p.k, p.dur]); }
      }
      cv.remove(); born.sort((a, b) => b[0] - a[0]); out.push({ sid, last: born[0] ? +born[0][0].toFixed(2) : 0, k: born[0] && born[0][1], n: born.length });
    }
    return out;
  }, [ids.slice(i, i + 15)]));
  const bad = all.filter(a => a.last > ABS).sort((a, b) => b.last - a.last);
  console.log('sk2late ' + all.length + '개 · 늦은 장면 ' + bad.length); bad.forEach(b => console.log('  ' + b.sid + ' 시전 뒤 ' + b.last + '초 (' + b.k + ')'));
  require('fs').writeFileSync(E.OUT + '/late' + sh[0] + '.json', JSON.stringify(all));
};
