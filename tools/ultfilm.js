// 필살기 영상: 실제 위인의 모습으로 필살기를 걸고 1/25초마다 한 장씩 남긴다 (그림은 OUT/f_<기술>_000.png … → ffmpeg 이나 PIL 로 GIF)
//   ID=mihawk AW=1 [SECS=3.4] [ZOOM=2.6] [THEME=grass] OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/ultfilm.js
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const E = process.env; await L.newGame(page, { cls: 'inf', name: '연출' }); await L.closeAll(page);
  for (const id of (E.ID || 'mihawk').split(',')) {
    const sid = 'w_' + id + (E.AW === '0' ? '' : '_x');
    const frames = await page.evaluate(([id, sid, secs, zoom, theme]) => {
      const w = DS.WI[id], r = DS.skillSample(w.cls, w, sid, true), cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:240px;z-index:99999'; document.body.appendChild(cv);
      DS.G.quiet = true; const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme, seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {};
      v.W = 390; v.H = 240; v.k0 = v.kb = v.k = zoom; const me = r.sim.units.find(u => u.side === 'ally' && u.role === 'cmd') || r.sim.units[0]; const out = []; let fired = false;
      const cx = (me.x + 4) * 16, cy = me.y * 16 + 4;
      for (let t = 0; t < secs; t += 0.04) { r.sim.update(0.04); if (!fired && r.sim.t >= 0.4) { fired = true; r.cast(); } v.k0 = v.kb = v.k = zoom; v.cam.x = cx - 195 / zoom; v.cam.y = cy - 128 / zoom; v.frame(0.04, r.sim.drain()); out.push(cv.toDataURL('image/png')); }
      cv.remove(); return out;
    }, [id, sid, +E.SECS || 3.4, +E.ZOOM || 2.6, E.THEME || 'grass']);
    frames.forEach((u, i) => fs.writeFileSync(path.join(env.OUT, 'f_' + sid + '_' + String(i).padStart(3, '0') + '.png'), Buffer.from(u.split(',')[1], 'base64')));
    console.log(sid + ' ' + frames.length + ' frames');
  }
};
