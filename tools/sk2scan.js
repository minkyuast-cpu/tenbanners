// sk2 의 모든 영웅 · 두 기술을 실제 화면으로 한 번씩 돌려, 그리다 터지는 것을 찾는다 (다른 영웅의 조각을 빌려 쓰다 깨진 것을 잡는다).
//   [ID=a,b] [SECS=3] PAGE=<…/dist/test.html> OUT=<폴더> DSF=1 W=390 H=844 node tools/shot.js tools/sk2scan.js
//   한 영웅에 0.2초쯤. 390명이면 서너 분. 터진 기술과 첫 오류, 조각 오류 수(skfx.stat.err)가 늘어난 기술을 적는다
'use strict';
module.exports = async (page, shot, L, env) => {
  await L.newGame(page, { cls: 'inf', name: '훑기' }); await L.closeAll(page);
  const E = process.env, only = E.ID ? E.ID.split(',') : null, secs = +E.SECS || 3;
  const ids = await page.evaluate(() => Object.keys(DS.sk2.HERO));
  const list = only ? ids.filter(i => only.includes(i)) : ids, bad = [];
  for (let i = 0; i < list.length; i += 20) {
    const part = list.slice(i, i + 20);
    const r = await page.evaluate(([part, secs]) => {
      const out = []; DS.G.quiet = true;
      for (const id of part) for (const aw of [0, 1]) {
        const sid = 'w_' + id + (aw ? '_x' : ''), w = DS.WI[id]; if (!w || !DS.SKILLS[sid]) continue;
        let cv = null;
        try {
          const r = DS.skillSample(w.cls, w, sid, !!aw); cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:300px'; document.body.appendChild(cv);
          const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {}; v.W = 390; v.H = 300;
          const e0 = DS.skfx.stat ? DS.skfx.stat.err || 0 : 0; let fired = false;
          for (let t = 0; t < secs; t += 0.05) { r.sim.update(0.05); if (!fired && r.sim.t >= 0.3) { fired = true; r.cast(); } v.frame(0.025, r.sim.drain()); }
          const e1 = DS.skfx.stat ? DS.skfx.stat.err || 0 : 0; if (e1 > e0) out.push(sid + ' 조각 오류 ' + (e1 - e0));
        } catch (x) { out.push(sid + ' ' + String(x && x.stack || x).split('\n').slice(0, 2).join(' @ ').slice(0, 220)); }
        if (cv) cv.remove();
      }
      return out;
    }, [part, secs]);
    bad.push(...r);
  }
  console.log('sk2scan ' + list.length + '명 · 터진 기술 ' + bad.length); bad.forEach(b => console.log('  ' + b));
  if (bad.length) process.exitCode = 1;
};
