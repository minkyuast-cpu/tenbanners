// sk2 필살기 영상, 방향과 화면 설정을 바꿔 찍기 (tools/sk2film.js 를 본떴다: 쓰는 법과 나오는 파일은 같다)
//   오른쪽을 겨눈 표본으로만 보면 왼쪽 · 위 · 아래를 겨눌 때 뒤집히거나 엉뚱한 쪽으로 나가는 그림을 놓친다. 「움직임 줄이기」와 「가볍게」를 켠 화면도 여기서 본다.
//   DIR=L|U|D|R (겨누는 쪽. 쓰는 이를 기준으로 부대 자리를 옮기고 겨눔도 그쪽으로 다시 잡는다. 기본 R) CALM=1 (움직임 줄이기) LITE=1 (효과 가볍게)
//   ID=ran,luke [AW=0|1|both] [SECS=8] [EVERY=4] [ZOOM=2.6] [VH=620] OUT=<폴더> PAGE=../dist/test.html DSF=1 W=390 H=844 node tools/shot.js tools/sk2dirfilm.js
//   SIDE=U|D|L|R (표본의 적을 쓰는 이의 그쪽에만 모아 세운다. 제 둘레를 치는 기술(tg self)은 부대를 통째로 돌려도 적이 사방에 서서 가려지지 않는다: 이걸로 그림이 맞은 적 쪽으로 나가는지 본다. DIR 과 함께 쓰지 않는다)
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const E = process.env; await L.newGame(page, { cls: 'inf', name: '연출' }); await L.closeAll(page);
  if (E.PRE) await page.evaluate(fs.readFileSync(E.PRE, 'utf8'));
    await page.evaluate(([DIR, CALM, LITE]) => { window.__CX = DIR === 'L' ? -4 : DIR === 'R' ? 4 : 0;
    if (CALM) { DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = true; } if (LITE) DS.fxLite = function () { return true; };
    if (DIR === 'R') return; var s0 = DS.skillSample;
    DS.skillSample = function (cls, hero, sid, tactics) { var r = s0(cls, hero, sid, tactics), sim = r.sim, sk = DS.SKILLS[sid], me = sim.units.filter(function (u) { return u.id === 'test0'; })[0], ox = me.x, oy = me.y;
      var P = sim.units.map(function (u) { var dx = u.x - ox, dy = u.y - oy; return DIR === 'L' ? [u, 10 - u.x, u.y] : DIR === 'D' ? [u, 5 + dy, Math.min(7, 2 + dx)] : [u, 5 - dy, Math.max(1, 6 - dx)]; });
      sim.units.forEach(function (u) { sim.unplace(u); }); P.forEach(function (q) { q[0].x = q[1]; q[0].y = q[2]; if (DIR === 'L') q[0].face = -(q[0].face || 1); sim.place(q[0]); });
      var en = sim.units.filter(function (u) { return u.side === 'enemy'; })[0], al = sim.units.filter(function (u) { return u.id === 'test1'; })[0];
      var tg = sk.tg === 'enemy' ? en : sk.tg === 'ally' ? al : (sk.tg === 'dir' || sk.tg === 'tile') ? { x: en.x, y: en.y } : null;
      r.cast = function () { me.busy = 0; var ok = sim.cast(me, sid, tg, true); me.busy = 1e6; return ok; }; return r; };
  }, [E.DIR || 'R', E.CALM === '1', E.LITE === '1']);
  if (E.SIDE) await page.evaluate((SIDE) => { window.__CX = SIDE === 'L' ? -3 : SIDE === 'R' ? 3 : 0; var s1 = DS.skillSample;
    DS.skillSample = function (cls, hero, sid, tactics) { var r = s1(cls, hero, sid, tactics), sim = r.sim, me = sim.units.filter(function (u) { return u.id === 'test0'; })[0];
      var f = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }[SIDE], q = [f[1], f[0]], O = [[1, 0], [1, 1], [1, -1], [2, 0], [2, 1]], en = sim.units.filter(function (u) { return u.side === 'enemy'; });
      if (SIDE === 'U' || SIDE === 'D') { sim.unplace(me); me.y = SIDE === 'U' ? 5 : 3; sim.place(me); }      // 세로로는 자리가 좁아 쓰는 이를 한 칸 물린다
      en.forEach(function (u) { sim.unplace(u); }); en.forEach(function (u, i) { var o = O[i % O.length]; u.x = me.x + f[0] * o[0] + q[0] * o[1]; u.y = me.y + f[1] * o[0] + q[1] * o[1]; sim.place(u); });
      return r; };
  }, E.SIDE);
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  for (const id of (E.ID || 'jinwoo').split(',')) for (const aw of E.AW === '0' ? [false] : E.AW === 'both' ? [false, true] : [true]) {
    const sid = 'w_' + id + (aw ? '_x' : '');
    const shots = await page.evaluate(([id, sid, secs, zoom, theme, every, vh]) => {
      const w = DS.WI[id], r = DS.skillSample(w.cls, w, sid, true), cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:' + vh + 'px;z-index:99999'; document.body.appendChild(cv);
      DS.G.quiet = true; DS.DEBUG = true; const v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme, seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {};
      v.W = 390; v.H = vh; v.rLast = performance.now() - 25; v.k0 = v.kb = v.k = zoom; const me = r.sim.units.find(u => u.side === 'ally' && u.role === 'cmd') || r.sim.units[0]; const out = []; let fired = false, i = 0, idle = 0, idn = 0, ms = 0, mn = 0, mx = 0;
      const cx = (me.x + (window.__CX == null ? 4 : window.__CX)) * 16, cy = me.y * 16 + 4;
      for (let t = 0; t < secs; t += 0.025, i++) { r.sim.update(0.025); if (!fired && r.sim.t >= 0.4) { fired = true; r.cast(); } v.rLast = performance.now() - 25; v.k0 = v.kb = v.k = zoom; v.cam.x = cx - 195 / zoom; v.cam.y = cy - (vh > 300 ? vh * 0.53 : 128) / zoom; const ev = r.sim.drain(), q0 = performance.now(); v.frame(0.025, ev); const dq = performance.now() - q0; if (t < 0.36) { idle += dq; idn++; } else if (t > 0.45) { ms += dq; mn++; if (dq > mx) mx = dq; } if (i % every === 0) out.push(cv.toDataURL('image/png')); }
      cv.remove(); return { out, cost: [idle / Math.max(1, idn), ms / Math.max(1, mn), mx], low: !!v.lowFx };
    }, [id, sid, +E.SECS || 8, +E.ZOOM || 2.6, E.THEME || 'grass', +E.EVERY || 4, +E.VH || 240]);
    const frames = shots.out;
    frames.forEach((u, i) => fs.writeFileSync(path.join(env.OUT, 'f_' + sid + '_' + String(i).padStart(3, '0') + '.png'), Buffer.from(u.split(',')[1], 'base64')));
    console.log(sid + ' ' + frames.length + ' frames · 그리기 평소 ' + shots.cost[0].toFixed(1) + 'ms, 기술 중 평균 ' + shots.cost[1].toFixed(1) + 'ms, 가장 긴 장 ' + shots.cost[2].toFixed(1) + 'ms' + (shots.low ? ' · 느린 기기로 바뀜!' : ''));
  }
  if (errs.length) { console.log('ERR ' + errs.slice(0, 3).join(' | ')); process.exitCode = 1; }
};
