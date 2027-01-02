// 예산이 차서 조용히 버려지는 조각 찾기: c.fx 가 null 을 돌려준 것 가운데 오래 가는 (2초 넘는) 큰 조각을 적는다
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page, { cls: 'inf', name: '버려진 조각' }); await L.closeAll(page);
  const E = process.env, sh = (E.SHARD || '1/1').split('/').map(Number), only = E.ID ? E.ID.split(',') : null;
  const ids = (await page.evaluate(() => Object.keys(DS.sk2.HERO))).filter(x => !only || only.includes(x)).filter((x, i) => i % sh[1] === sh[0] - 1), all = [];
  for (let i = 0; i < ids.length; i += 20) all.push(...await page.evaluate(([part]) => {
    DS.G.quiet = true; const out = []; let drop = null, cur = 0;
    for (const id of part) for (const aw of [0, 1]) {
      const sid = 'w_' + id + (aw ? '_x' : ''), w = DS.WI[id]; if (!w || !DS.SKILLS[sid]) continue;
      const r = DS.skillSample(w.cls, w, sid, !!aw), cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:844px'; document.body.appendChild(cv);
      const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {}; v.W = 390; v.H = 844; drop = {};
      const draw = v.frame; let fired = false, t0 = 0, P = null;
      for (let t = 0; t < 8; t += 0.05) {
        r.sim.update(0.05); if (!fired && r.sim.t >= 0.3) { fired = true; r.cast(); t0 = r.sim.t; } cur = r.sim.t - t0;
        const ev = r.sim.drain();
        if (!P) { const q = v.skq; const look = it => { if (it && it.c && !P) { P = Object.getPrototypeOf(it.c); } }; (q || []).forEach(look); if (P && !P._drop) { const f = P.fx; P._drop = 1; P.fx = function (k, o) { const r0 = f.call(this, k, o); if (!r0 && window._drop) { const key = k + ' sn' + this.sn + '/' + this.B.shapes + ' 화면 ' + this.V.skfx.length; if (!o || !o.dur || o.dur >= 2) window._drop[k] = { at: +window._cur.toFixed(2), sn: this.sn, max: this.B.shapes, on: this.V.skfx.length, scr: o && o.x != null ? this.V.onScreen(o.x, o.y) : null }; } return r0; }; } }
        window._drop = drop; window._cur = cur; v.frame(0.025, ev);
      }
      cv.remove(); if (Object.keys(drop).length) out.push({ sid, drop });
    }
    return out;
  }, [ids.slice(i, i + 20)]));
  console.log('sk2drop ' + ids.length + '명 · 버려진 큰 조각이 있는 기술 ' + all.length); all.forEach(a => console.log('  ' + a.sid + ' ' + Object.entries(a.drop).map(([k, d]) => k + ' (' + d.at + '초, 쓴 수 ' + d.sn + '/' + d.max + ', 화면 ' + d.on + ', 보임 ' + d.scr + ')').join(' · ')));
};
