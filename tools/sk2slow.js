// 필살기를 처음 쓸 때 화면이 멈칫하는 영웅 찾기: 모든 영웅 · 두 기술을 한 번씩 돌려 한 장을 그리는 시간을 잰다.
//   다른 검사와 함께 돌리면 몇 배로 부푼다. 꼭 혼자 돌린다 (그래서 나눠 돌리는 것도 둘까지).
//   [ID=a,b] [SHARD=1/2] [TOP=40] [MS=45] [PASS=1 처음만] [DT=0.1 성글게] PAGE=<…/dist/test.html> OUT=<폴더> DSF=1 W=390 H=844 node tools/shot.js tools/sk2slow.js
//   적는 것: 처음 쓸 때 가장 긴 장 · 두 번째 쓸 때 가장 긴 장(그림을 이미 구운 뒤) · 기술 중 평균. 처음만 길면 굽는 시간이고, 둘 다 길면 그리는 것이 무겁다.
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page, { cls: 'inf', name: '빠르기' }); await L.closeAll(page);
  const E = process.env, only = E.ID ? E.ID.split(',') : null, sh = (E.SHARD || '1/1').split('/').map(Number), R = [];
  const ids = (await page.evaluate(() => Object.keys(DS.sk2.HERO))).filter(i => !only || only.includes(i)).filter((x, i) => i % sh[1] === sh[0] - 1);
  for (let i = 0; i < ids.length; i += 15) R.push(...await page.evaluate(([part, np, dt]) => {
    const out = []; DS.G.quiet = true; DS.Audio.sk = () => {};
    for (const id of part) for (const aw of [0, 1]) {
      const sid = 'w_' + id + (aw ? '_x' : ''), w = DS.WI[id]; if (!w || !DS.SKILLS[sid]) continue;
      const r = []; let sum = 0, n = 0;
      for (let pass = 0; pass < np; pass++) try {
        const s = DS.skillSample(w.cls, w, sid, !!aw), cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:620px'; document.body.appendChild(cv);
        const v = new DS.View(cv); v.setScene(s.sim, { rows: s.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {}; v.W = 390; v.H = 620;
        const px = v.ctx || v.g || cv.getContext('2d'); let max = 0, f = false; for (let k = 0; k < 6; k++) { v.frame(0.03, []); px.getImageData(0, 0, 1, 1); }
        for (let t = 0; t < 4.5; t += dt) { s.sim.update(dt); if (!f && s.sim.t >= 0.3) { f = true; s.cast(); } const a = performance.now(); v.frame(0.03, s.sim.drain()); px.getImageData(0, 0, 1, 1); if (f) { const d = performance.now() - a;      // 모아 둔 그리기를 장마다 끝낸다 (안 그러면 몇십 장의 몫이 한 장에 몰려 500ms 로 찍힌다)
          if (d > max) max = d; if (pass) { sum += d; n++; } } }
        r.push(max); cv.remove();
      } catch (e) { r.push(-1); }
      out.push([sid, r[0], r[1], n ? sum / n : 0]);
    }
    return out;
  }, [ids.slice(i, i + 15), +E.PASS || 2, +E.DT || 0.06]));
  const lim = +E.MS || 45, top = +E.TOP || 40, S = R.slice().sort((a, b) => b[1] - a[1]), med = R.map(x => x[1]).sort((a, b) => a - b)[R.length >> 1];
  console.log('sk2slow ' + R.length + '개 기술 · 처음 가장 긴 장의 가운데값 ' + med.toFixed(0) + 'ms · ' + lim + 'ms 넘는 것 ' + R.filter(x => x[1] > lim).length + ' · 두 번째에도 넘는 것 ' + R.filter(x => x[2] > lim).length);
  S.slice(0, top).filter(x => x[1] > lim).forEach(x => console.log('  ' + x[0] + ' 처음 ' + x[1].toFixed(0) + ' · 두 번째 ' + (x[2] == null ? '-' : x[2].toFixed(0)) + ' · 평균 ' + x[3].toFixed(1)));
};
