// 따끄쎄이버 — 5.34.0 「긴 던전」 검사: 시나리오의 싸움터는 세로 36칸 · 초소 무리 다섯(1 · 2번은 셋) · 출발에서 보스까지 길이 이어진다 · 탁 트인 곳은 가로막는 줄로 방이 나뉜다 · 갱도와 마지막 싸움은 예전 그대로
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김길다' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; s.opt.cine = 'off'; });
  // ① 스물아홉 판: 13 × 36, 초소 무리, 길, 출발 자리
  let c = await ev(() => { const BL = { M: 1, w: 1, '#': 1, H: 1, p: 1, F: 1, v: 1 }, bad = [], rows = []; let ens = 0;
    for (let id = 1; id <= 29; id++) { const s = DS.scn(id), b = DS.buildScenario(s, 3, 'inf'), m = b.map, W = m[0].length, H = m.length, boss = b.units.filter(u => u.obj || u.role === 'boss')[0];
      const grp = {}; b.units.forEach(u => { grp[u.grp] = (grp[u.grp] || 0) + 1; }); const posts = Object.keys(grp).filter(k => /^g\d/.test(k)).length; ens += b.units.length;
      const st = b.start[0], seen = new Set([st.join()]), q = [st]; let ok = !boss;
      while (q.length && !ok) { const p = q.shift(); if (Math.abs(p[0] - boss.x) + Math.abs(p[1] - boss.y) <= 1) { ok = true; break; } [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { const nx = p[0] + d[0], ny = p[1] + d[1], k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(k) || BL[m[ny][nx]]) return; seen.add(k); q.push([nx, ny]); }); }
      const want = boss ? (id <= 2 ? 3 : 5) : 0;
      if (W !== 13 || H !== 36 || b.h !== 36 || !m.every(r => r.length === 13)) bad.push(id + ' size ' + W + 'x' + H);
      if (posts !== want) bad.push(id + ' posts ' + posts);
      if (!ok) bad.push(id + ' no way to the boss');
      if (b.start.some(p => p[1] < 32 || p[1] > 35 || BL[m[p[1]][p[0]]])) bad.push(id + ' start');
      if (boss && (boss.y > 4)) bad.push(id + ' boss at ' + boss.y);
      if (b.units.some(u => u.x < 0 || u.x >= W || u.y < 0 || u.y >= H)) bad.push(id + ' unit off the map');
      const py = (b.posts || []).map(p => p[1]); if (boss && py.some((y, i) => i && py[i - 1] - y < 3)) bad.push(id + ' posts too close ' + py.join());
      rows.push(id + ':' + py.join('/')); }
    return { bad, ens, sample: rows.slice(0, 6).join(' '), cfg: DS.SCN_LONG }; });
  A(!c.bad.length && c.cfg.h === 36 && c.cfg.posts === 5, 'scenarios 1 to 29 are 13 by 36 with five guard groups (three in the first two), a way to the boss and a clear start (' + c.sample + ') ' + c.bad.slice(0, 4).join('; '));
  // ② 예전 그대로인 곳: 갱도의 굴과 마지막 싸움은 20칸. 길이를 20 으로 돌리면 예전 초소 줄 (봇 비교용)
  c = await ev(() => { const p = DS.buildScenario(DS.pit(7), 3, 'inf'), f = DS.buildScenario(DS.scn(30), 3, 'inf'), h0 = DS.SCN_LONG.h; DS.SCN_LONG.h = 20; const o = DS.buildScenario(DS.scn(5), 3, 'inf'); DS.SCN_LONG.h = h0;
    return { pit: p.map.length, pitH: p.h, fin: f.map.length, finY: Math.max.apply(null, f.units.map(u => u.y)), old: o.map.length, oldPosts: o.posts.map(q => q[1]).join(), oldStart: o.start[0].join(), oldN: o.units.length, now: DS.buildScenario(DS.scn(5), 3, 'inf').units.length }; });
  A(c.pit === 20 && c.pitH === 20 && c.fin === 20 && c.finY < 20, 'the pit caves and the last battle keep their 20 rows');
  A(c.old === 20 && c.oldPosts === '13,9,7' && c.oldStart === '6,17' && c.now > c.oldN, 'set back to 20 the old layout returns (three groups at rows 13, 9, 7); the long map has more foes (' + c.oldN + ' → ' + c.now + ')');
  // ③ 방을 나누는 줄: 탁 트인 들판(5번)은 두 줄이 가로막고 길목만 열려 있다. 제 벽이 있는 전당(7번)은 벽이 더 있다
  c = await ev(() => { const BL = { M: 1, w: 1, '#': 1, H: 1, p: 1, F: 1, v: 1 }, b = DS.buildScenario(DS.scn(5), 3, 'inf'), walls = b.map.map((r, y) => ({ y, n: r.split('').filter(ch => BL[ch]).length })).filter(r => r.n >= 8), h = DS.buildScenario(DS.scn(7), 3, 'inf'), hw = h.map.filter((r, y) => y > 4 && y < 32 && /#{4,}/.test(r.slice(1, 12))).length;
    return { rows: walls.map(r => r.y + ':' + (13 - r.n)).join(' '), n: walls.length, gap: walls.every(r => 13 - r.n >= 3 && 13 - r.n <= 5), py: b.posts.map(p => p[1]), hw }; });
  A(c.n === 2 && c.gap && c.hw >= 4, 'the open field has two dividing rows with a gap of three to five tiles (' + c.rows + '); the hall has ' + c.hw + ' inner walls');
  // ④ 뒤에서 오는 무리(두 번째 길)는 맨 아래 줄에서 온다
  c = await ev(() => { const s = Object.assign({}, DS.scn(9)); s.r2 = { k: 1, rear: 1, tw: 'hero', p: 0 }; const b = DS.buildScenario(s, 3, 'inf'); const w = (b.waves || []).filter(x => x.r2); return { ys: w.map(x => x.units.map(u => u.y).join()).join('|'), h: b.h }; });
  A(c.h === 36 && c.ys && c.ys.split(/[|,]/).every(y => +y >= 34), 'foes that come from behind start on the bottom rows (' + c.ys + ')');
  // ⑤ 게임에서: 아래 끝에서 출발하고 보스는 맨 위에 있다. 화면은 우리 편을 따라간다
  await ev(() => { DS.startScenario(DS.scn(5)); }); await L.sleep(2500);
  await ev(() => { DS.ui.closeAll(); if (DS.cineSkip) DS.cineSkip(); }); await L.sleep(1500);
  c = await ev(() => { const G = DS.G, sim = G.sim, al = sim.units.filter(u => u.side === 'ally' && !u.dead), boss = sim.units.filter(u => u.side === 'enemy' && (u.obj || u.role === 'boss'))[0], me = sim.byId[G.sel] || al[0], V = G.view;
    return { h: sim.h, ay: Math.min.apply(null, al.map(u => u.y)), by: boss.y, on: V.onScreen ? !!V.onScreen(me.x, me.y) : null, bossOn: V.onScreen ? !!V.onScreen(boss.x, boss.y) : null, foes: sim.units.filter(u => u.side === 'enemy').length, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
  A(c.h === 36 && c.ay >= 28 && c.by <= 3 && c.foes >= 18 && !c.wide, 'in the game the party starts at the bottom (row ' + c.ay + ') and the boss waits at the top (row ' + c.by + '), ' + c.foes + ' foes');
  A(c.on !== false && c.bossOn !== true, 'the screen follows the party; the boss is still out of sight');
  await shot('long_start');
  await ev(() => { const G = DS.G; if (G.sim) { G.quiet = true; } DS.ui.closeAll(); });
  console.log('PASS t_long');
};
