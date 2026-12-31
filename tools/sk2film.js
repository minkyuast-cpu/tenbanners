// sk2 필살기 영상: 소환수와 남는 것까지 보도록 길게 찍고, 몇 장마다 한 장만 남긴다 (OUT/f_<기술>_000.png …)
//   ID=jinwoo,naruto [AW=0|1|both] [SECS=8] [EVERY=5] [ZOOM=2.6] [THEME=grass] [PRE=<쪽 안에서 먼저 돌릴 js 파일>] OUT=<폴더> PAGE=<…/dist/test.html> DSF=1 W=390 H=844 node tools/shot.js tools/sk2film.js
//   한 장으로 모으기: python3 tools/sk2sheet.py <OUT> <기술 id> [칸 수]
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const E = process.env; await L.newGame(page, { cls: 'inf', name: '연출' }); await L.closeAll(page);
  if (E.PRE) await page.evaluate(fs.readFileSync(E.PRE, 'utf8'));
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  for (const id of (E.ID || 'jinwoo').split(',')) for (const aw of E.AW === '0' ? [false] : E.AW === 'both' ? [false, true] : [true]) {
    const sid = 'w_' + id + (aw ? '_x' : '');
    const frames = await page.evaluate(([id, sid, secs, zoom, theme, every]) => {
      const w = DS.WI[id], r = DS.skillSample(w.cls, w, sid, true), cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:240px;z-index:99999'; document.body.appendChild(cv);
      DS.G.quiet = true; DS.DEBUG = true; const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme, seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {};
      v.W = 390; v.H = 240; v.k0 = v.kb = v.k = zoom; const me = r.sim.units.find(u => u.side === 'ally' && u.role === 'cmd') || r.sim.units[0]; const out = []; let fired = false, i = 0;
      const cx = (me.x + 4) * 16, cy = me.y * 16 + 4;
      for (let t = 0; t < secs; t += 0.04, i++) { r.sim.update(0.04); if (!fired && r.sim.t >= 0.4) { fired = true; r.cast(); } v.k0 = v.kb = v.k = zoom; v.cam.x = cx - 195 / zoom; v.cam.y = cy - 128 / zoom; v.frame(0.04, r.sim.drain()); if (i % every === 0) out.push(cv.toDataURL('image/png')); }
      cv.remove(); return out;
    }, [id, sid, +E.SECS || 8, +E.ZOOM || 2.6, E.THEME || 'grass', +E.EVERY || 5]);
    frames.forEach((u, i) => fs.writeFileSync(path.join(env.OUT, 'f_' + sid + '_' + String(i).padStart(3, '0') + '.png'), Buffer.from(u.split(',')[1], 'base64')));
    console.log(sid + ' ' + frames.length + ' frames');
  }
  if (errs.length) { console.log('ERR ' + errs.slice(0, 3).join(' | ')); process.exitCode = 1; }
};
