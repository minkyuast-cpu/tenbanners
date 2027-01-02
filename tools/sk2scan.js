// sk2 의 모든 영웅 · 두 기술을 실제 화면으로 한 번씩 돌려, 그리다 터지는 것을 찾는다 (다른 영웅의 조각을 빌려 쓰다 깨진 것을 잡는다).
//   [ID=a,b] [SHARD=1/3] [SECS=3] PAGE=<…/dist/test.html> OUT=<폴더> DSF=1 W=390 H=844 node tools/shot.js tools/sk2scan.js
//   8.9.67: 시전 뒤 7.7초까지 돌린다 (그전에는 2.7초라 뒤늦게 서는 큰 장면을 그려 보지 못했다). 3초 뒤로는 성큼성큼. 사건을 받다 난 오류도 세고(DS.DEBUG), MODE=lite · calm 으로 줄인 그림도 본다.
//   터진 기술과 첫 오류, 조각 오류 수(skfx.stat.err)가 늘어난 기술을 적는다.
//   기술이 부른 효과음 가운데 없는 이름도 적는다 (오류 없이 소리만 안 난다: 조건식이나 boom( ) 안에 숨은 것도 잡힌다)
'use strict';
module.exports = async (page, shot, L, env) => {
  await L.newGame(page, { cls: 'inf', name: '훑기' }); await L.closeAll(page);
  const E = process.env, only = E.ID ? E.ID.split(',') : null, secs = +E.SECS || 8, mode = E.MODE || '';
  const ids = await page.evaluate(() => Object.keys(DS.sk2.HERO));
  const sh = (E.SHARD || '1/1').split('/').map(Number);      // SHARD=2/3 : 셋으로 나눈 둘째 몫
  const list = (only ? ids.filter(i => only.includes(i)) : ids).filter((x, i) => i % sh[1] === sh[0] - 1), bad = [], mute = [];
  for (let i = 0; i < list.length; i += 20) {
    const part = list.slice(i, i + 20);
    const r = await page.evaluate(([part, secs, mode]) => {
      const out = [], mute = {}; DS.G.quiet = true; DS.DEBUG = true; let cur = '';
      if (DS.Audio && DS.Audio.sk && !DS.Audio.sk._scan) { const sk0 = DS.Audio.sk; DS.Audio.sk = function (n) { if (typeof n === 'string' && !DS.Audio.has(n)) (window._scanMute || (window._scanMute = {}))[window._scanCur + ' ' + n] = 1; }; DS.Audio.sk._scan = 1; }      // c.boom( ) 은 이 길로 소리를 낸다
      for (const id of part) for (const aw of [0, 1]) {
        const sid = 'w_' + id + (aw ? '_x' : ''), w = DS.WI[id]; if (!w || !DS.SKILLS[sid]) continue;
        let cv = null; window._scanCur = sid;
        try {
          const r = DS.skillSample(w.cls, w, sid, !!aw); cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:300px'; document.body.appendChild(cv);
          const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = n => { if (typeof n === 'string' && DS.Audio && DS.Audio.has && !DS.Audio.has(n)) mute[sid + ' ' + n] = 1; }; v.W = 390; v.H = 300; DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = /calm/.test(mode); if (/lite/.test(mode)) v.lite = true;
          const e0 = DS.skfx.stat ? DS.skfx.stat.err || 0 : 0; let fired = false;
          for (let t = 0, d; t < secs; t += d) { d = t < 3 ? 0.05 : 0.15; for (let k = d; k > 0.001; k -= 0.05) r.sim.update(0.05); if (!fired && r.sim.t >= 0.3) { fired = true; r.cast(); } v.frame(0.025, r.sim.drain()); }
          const e1 = DS.skfx.stat ? DS.skfx.stat.err || 0 : 0; if (e1 > e0) out.push(sid + ' 조각 오류 ' + (e1 - e0));
        } catch (x) { out.push(sid + ' ' + String(x && x.stack || x).split('\n').slice(0, 2).join(' @ ').slice(0, 220)); }
        if (cv) cv.remove();
      }
      const m2 = Object.keys(window._scanMute || {}); window._scanMute = {};
      return { out, mute: Object.keys(mute).concat(m2) };
    }, [part, secs, mode]);
    bad.push(...r.out); mute.push(...r.mute);
  }
  console.log('sk2scan ' + list.length + '명 · 터진 기술 ' + bad.length); bad.forEach(b => console.log('  ' + b));
  console.log('없는 효과음 이름 ' + mute.length + (mute.length ? ' (소리만 안 난다): ' + mute.join(' · ') : ''));
  if (bad.length) process.exitCode = 1;
};
