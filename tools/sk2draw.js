// 새 필살기(sk2)의 그림 조각 가운데 버려지거나 한 번도 그려지지 않는 것을 센다. 합격 불합격이 아니라 목록을 보이는 도구다
//   K=1..6 (docs/sk2/roster-<K>.json) 이나 ID=jinwoo,naruto  OUT=<폴더> PAGE=../dist/test.html W=390 H=844 node tools/shot.js tools/sk2draw.js
//   「버려짐」 c.fx 가 null 을 돌려줌. 까닭 셋: 「화면 밖」(먼 칸이면 정상) · 「좌표 의심」(칸이 아닌 화면 좌표를 넘긴 듯) · 「예산」(보이는 자리인데 한 기술의 조각 수나 바닥 자국의 상한을 넘었다)
//   「안 그려짐」 만들었는데 draw 가 한 번도 불리지 않음 · 「겹」 옵션이나 종류의 L 이 0 · 1 이 아님 (2 는 카메라를 따르지 않고 화면에 붙는다. 화면 전체를 덮는 것이면 정상 · 틀의 공용 조각 streak 은 원래 2 라 뺀다)
'use strict';
const path = require('path');
module.exports = async (page, shot, L) => {
  const E = process.env, ids = E.ID ? E.ID.split(',') : require(path.join(__dirname, '../docs/sk2/roster-' + (E.K || 1) + '.json')).map(x => x.id);
  await L.newGame(page, { cls: 'inf', name: '시험' }); await L.closeAll(page);
  await page.evaluate(() => {
    const X = DS.skfx, T = window.__sk2draw = { drawn: {} }; DS.G.quiet = true;
    for (const k in X.KINDS) { const d = X.KINDS[k].draw; if (typeof d === 'function') X.KINDS[k].draw = function () { T.drawn[k] = 1; return d.apply(this, arguments); }; }
  });
  let n = 0, bad = 0;
  for (const id of ids) {
    const rows = await page.evaluate(id => {
      if (!DS.sk2.HERO[id]) return null;
      const X = DS.skfx, T = window.__sk2draw, w = DS.WI[id], out = {};
      for (const aw of [false, true]) for (const enemy of [false, true]) {
        const sid = DS.wiUlt(id, aw), s = DS.skillSample(w.cls, w, sid, true), sim = s.sim, me = sim.byId[sim.heroId], F = DS.SKFX[sid], made = {}, side = enemy ? '적편' : '아군편';
        const add = (k, what) => { const q = (aw ? '각성 ' : '기본 ') + k + ' ' + what; (out[q] || (out[q] = {}))[side] = 1; };
        if (enemy) sim.units.forEach(o => { o.side = o.side === 'ally' ? 'enemy' : 'ally'; });
        const v = new DS.View(document.createElement('canvas')); v.setScene(sim, { rows: s.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.sfx = () => {}; v.W = 390; v.H = 560; v.k = v.k0 = v.kb = 2.4;
        const wrap = c => {
          if (c.__w) return; c.__w = 1; const f = c.fx;
          c.fx = function (k, o) {
            const p = f.apply(this, arguments); o = o || {}; made[k] = made[k] || (p ? 1 : 0);
            if (!p) add(k, '버려짐 (' + (Math.abs(o.x) > 60 || Math.abs(o.y) > 60 ? '좌표 의심 ' + Math.round(o.x) + ',' + Math.round(o.y) : o.x == null ? '자리 없음' : (v.onScreen(o.x, o.y) ? '예산 ' : '화면 밖 ') + Math.round(o.x - me.x) + ',' + Math.round(o.y - me.y) + '칸') + ')');
            else if (p.L !== 0 && p.L !== 1 && k !== 'streak') add(k, '겹 L=' + p.L);
            return p;
          };
        };
        const own = {}; ['cast', 'beat', 'zoneTick', 'chain'].forEach(h => { if (typeof F[h] === 'function') { own[h] = F[h]; F[h] = function (c) { wrap(c); return own[h].apply(this, arguments); }; } });
        T.drawn = {}; let fired = false;
        try { for (let t = 0; t < 9; t += 0.04) { sim.update(0.04); if (!fired && sim.t >= 0.4) { fired = true; s.cast(); } v.cam.x = me.x * 16 + 8 - 81; v.cam.y = me.y * 16 + 8 - 116; v.frame(0.04, sim.drain()); } }
        catch (e) { add('(오류)', String(e).slice(0, 120)); }
        for (const h in own) F[h] = own[h];
        for (const k in made) if (made[k] && X.KINDS[k] && !T.drawn[k]) add(k, '안 그려짐');
      }
      return Object.keys(out).map(q => q + ' [' + Object.keys(out[q]).join(' · ') + ']');
    }, id);
    if (!rows) continue; n++; if (rows.length) { bad++; console.log(id + ': ' + rows.join(' | ')); }
  }
  console.log('sk2draw ' + n + '명 가운데 ' + bad + '명에 볼 것이 있다');
};
