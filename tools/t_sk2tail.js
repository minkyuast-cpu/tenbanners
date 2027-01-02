// 여럿의 필살기가 겹칠 때 오래된 끝 장면을 걷는 규칙 (src/skfx.js 의 TAIL): 혼자면 그대로 · 셋째부터 걷기 · 규칙과 맞물린 그림은 남기기 · 멈춤 · 배속 · 줄인 화면
'use strict';
module.exports = async (page, shot, L) => {
  const bad = [], A = (ok, m) => { console.log((ok ? 'ok   ' : 'FAIL ') + m); if (!ok) bad.push(m); };
  await L.newGame(page, { cls: 'inf', name: '겹침' }); await L.closeAll(page);
  const r = await page.evaluate(() => {
    DS.G.quiet = true; DS.Audio.sk = () => {}; const X = DS.skfx, out = {}, e0 = X.stat.err;
    const IDS = ['naruto', 'mumen', 'polnareff', 'megumi', 'caesar', 'shoko', 'frieza', 'jjangi'].filter(i => DS.sk2.HERO[i] && DS.WI[i]);
    const play = (n, o) => { o = o || {}; const rows = ['FFFFFFFFFFF'].concat(Array(14).fill('F.........F'), ['FFFFFFFFFFF']), sim = new DS.Sim({ map: rows, seed: 176, inv: {}, mode: 'scn', objective: 'all' }), U = [];
      IDS.forEach((id, i) => { const w = DS.WI[id], k = i % 4, ch = { id: 8000 + i, cls: w.cls, L: 75 }; DS.stdGear(ch, DS.tierOfL(75)); const u = DS.cmdSpec(ch, false); delete u.ch; Object.assign(u, { id: 'c' + i, x: i > 3 ? [6, 7, 6, 8][k] : [4, 3, 4, 2][k], y: [5, 7, 9, 8][k], skills: [], auto: false, wiShow: id, wiShowA: true }); if (i > 3) u.side = 'enemy'; const z = sim.add(u); z.hp = z.mhp *= 12; U.push(z); });
      sim.heroId = sim.leader = U[0].id; sim.combat = true; U.forEach(u => { u.busy = 1e6; u.mp = u.mmp = 999; });
      const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:620px'; document.body.appendChild(cv); const v = new DS.View(cv); v.setScene(sim, { rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.sfx = () => {}; v.W = 390; v.H = 620; if (o.lite) v.lite = true; if (o.calm) v.calmN = 1;
      const s0 = X.stat.tail || 0, dt = o.dt || 0.05, L = { raw: 0, groups: 0, fade: [], early: 0, wrong: 0, wash: 0, paused: null }, born = new Map(); let i = 0;
      for (let t = 0; t < (o.T || 11); t += dt) { sim.update(dt); if (i < n && t >= 0.3 + i * 0.25) { const u = U[(i >> 1) + (i % 2 ? 4 : 0)], sid = DS.wiUlt(u.wiShow, true), S = DS.SKILLS[sid], f = U.filter(z => z.side !== u.side)[0], al = U.find(z => z.side === u.side && z !== u); u.ult = sid; u.ultP = u.ultR = 1; u.gauge = u.uc = 100; u.busy = 0; sim.cast(u, sid, S.tg === 'enemy' ? f : S.tg === 'ally' ? al : S.tg === 'dir' ? { x: u.x + 1, y: u.y } : S.tg === 'tile' ? { x: f.x, y: f.y } : null, true); u.busy = 1e6; i++; }
        v.frame(dt, sim.drain()); L.sh = Math.max(L.sh || 0, v._skSh || 0); L.shEnd = v._skSh || 0;
        const g = new Set(); v.skfx.forEach(p => { if (p._o != null) { if (!born.has(p)) born.set(p, v.gclk); if (!p._c || !p._c.over) L.early++; if (p.end || p.dur > 7 || p._c && p._c.zoned) L.wrong++; } else if (p._c && p.t >= 0 && p.dur >= 2.2 && p._c.over && v.gclk - p._c.doneT > X.TAIL.hold + 0.1 && !p._c.gone) g.add(p._c); }); L.groups = Math.max(L.groups, g.size);
        born.forEach((t1, p) => { if (!v.skfx.includes(p)) { L.fade.push(+(v.gclk - t1).toFixed(2)); born.delete(p); } });
        if (o.pause && !L.paused && born.size) { const q = [...born.keys()][0], a = q._o; for (let k = 0; k < 10; k++) v.frame(0.05, []); L.paused = [a, q._o]; } }
      L.tail = (X.stat.tail || 0) - s0; L.wash = v.skWash ? 1 : 0; L.dim = v.ultDim && v.ultDim.t >= v.ultDim.dur ? 1 : 0; cv.remove(); return L; };
    out.one = play(1); out.two = play(2); out.all = play(8); out.pause = play(8, { pause: 1 }); out.fast = play(8, { dt: 0.1 }); out.lite = play(8, { lite: 1 }); out.calm = play(8, { calm: 1 });
    out.cap = X.CAP.fx; out.err = X.stat.err - e0; out.last = X.lastErr; return out; });
  A(r.one.tail === 0 && r.two.tail === 0, '하나나 둘이 쓰면 아무것도 걷지 않는다');
  A(!r.one.sh && !r.two.sh, '하나나 둘이면 사람 자리의 그늘도 없다'); A(r.all.sh === 1 && !r.all.shEnd, '셋 이상이면 그늘이 들고, 다 걷히면 사라진다 ' + r.all.sh + ' → ' + r.all.shEnd);
  for (const k of ['all', 'fast', 'lite', 'calm']) { const q = r[k]; A(q.tail > 0 && q.groups <= 2, k + ': 걷은 시전 ' + q.tail + ' · 마친 뒤 함께 떠 있는 것 많아야 ' + q.groups); A(!q.early && !q.wrong, k + ': 때리는 중인 것과 남는 자리, 끝 처리가 있는 것은 걷지 않는다'); A(q.fade.length && Math.max(...q.fade) <= 0.61, k + ': 0.4초 안팎에 걷힌다 (가장 긴 ' + Math.max(...q.fade) + ')'); A(!q.wash && !q.dim, k + ': 화면 빛깔이 남지 않는다'); }
  A(r.pause.paused && r.pause.paused[0] === r.pause.paused[1], '멈추면 걷기도 멈춘다 ' + JSON.stringify(r.pause.paused));
  A(r.cap === 80 && !r.err, '오류 없음 ' + r.err + ' ' + (r.last || ''));
  if (bad.length) throw new Error(bad.join(' / '));
};
