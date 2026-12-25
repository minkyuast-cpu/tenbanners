// 평타(hitfx.js) 시험: 모든 도구 · 맞는 자리 · 작은 그림이 오류 없이 그려지고 제때 사라진다 · 표가 없는 사람과 몬스터도 제 모양이 있다 ·
// 싸움의 셈과 난수는 그대로다 (평타를 켜고 끄고, 화면 없이) · 스무 명이 한꺼번에 칠 때의 비용.
//   W=390 H=844 DSF=2 OUT=<폴더> PAGE=<dist>/test.html node tools/shot.js tools/t_hitfx.js
//   CLS=inf 면 그 병과의 표가 39명 다 찼는지도 본다. HASH=1 이면 싸움 기록의 지문을 찍는다 (고치기 전 판과 견줄 때)
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  await ev(() => {
    window.HT = {};
    HT.cmd = function (cls, gear, L) { var c = { id: 77, cls: cls, L: L || 55 }; DS.stdGear(c, DS.tierOfL(c.L)); if (gear) c.w = gear; var u = DS.cmdSpec(c, false); delete u.ch; u.gearW = c.w; return u; };
    HT.stage = function (units) {
      var rows = [], y, sim, V = DS.G.view; for (y = 0; y < 11; y++) rows.push('...............'); DS.G.pause = true; DS.G.quiet = true; DS.Audio.set({ sfx: false, bgm: false });
      units.forEach(function (u, i) { u.id = 'u' + i; }); sim = new DS.Sim({ map: rows, units: units, seed: 5, inv: {}, mode: 'scn' }); sim.units.forEach(function (u) { u.busy = 1e9; }); DS.G.sim = sim; V.setScene(sim, { rows: rows, theme: 'meadow', seed: 5 }); V.trans = null; V.focus = 'u0'; V.sel = null; sim.ev.length = 0; HT.fr(0.02); V.snap = true; HT.fr(0.02); return sim; };
    HT.fr = function (dt, evs) { var V = DS.G.view; V.rLast = performance.now() - dt * 1000; V.ema = 0.01; if (!HT.low) V.lowFx = false; V.frame(dt, evs || []); };
    HT.atk = function (a, b, o) { o = o || {}; var E = [{ t: 'atk', id: a.id, tid: b.id, kind: a.atkKind, tx: b.x, ty: b.y }]; E.push(o.miss ? { t: 'miss', id: b.id, by: a.id } : { t: 'hit', id: b.id, by: a.id, v: 12, crit: !!o.crit, type: 'phys' }); return E; };
  });
  if (process.env.HASH) { console.log('HASH ' + await ev(fight, '')); return; }
  // ── 표와 도구 ──
  const c0 = await ev(() => { var X = DS.HITFX; return { bad: X.check(), k: Object.keys(X.K).length, al: Object.keys(X.ALIAS).length, m: Object.keys(X.M).length, g: Object.keys(X.G).length, t: Object.keys(X.T).length, snd: Object.keys(X.SND).filter(function (n) { return DS.Audio.has && !DS.Audio.has('hf_' + n); }) }; });
  A(!c0.bad.length, '표에 어긴 것이 없다 ' + c0.bad.slice(0, 8).join(' / '));
  A(c0.k + c0.al >= 25 && c0.m >= 10, '도구 ' + c0.k + ' + ' + c0.al + ' · 맞는 자리 ' + c0.m + ' · 작은 그림 ' + c0.g + ' · 표 ' + c0.t);
  A(!c0.snd.length, '소리가 모두 있다 ' + c0.snd.join());
  const d0 = await ev(() => {
    var X = DS.HITFX, V = DS.G.view, out = { err: '', left: 0, n: 0, still: [] }, mode, k, i;
    var u = HT.cmd('inf'), e = [[1, 0], [-1, 0], [0, 1], [0, -1], [3, 1]].map(function (p) { var q = DS.enemySpec('goblin', 30, { x: 7 + p[0], y: 5 + p[1] }); q.hp = q.mhp = 99999; return q; }); u.x = 7; u.y = 5; u.hp = u.mhp = 99999;
    var sim = HT.stage([u].concat(e)), a = sim.byId.u0, names = Object.keys(X.K).concat(Object.keys(X.ALIAS)), C = document.createElement('canvas').getContext('2d'); C.canvas.width = C.canvas.height = 160;
    delete a.cls; a.type = '_t'; X.nerr = 0;
    ['', 'calm', 'lite'].forEach(function (m) {
      DS.gfxOpt = Object.assign(DS.gfxOpt || {}, { calm: m === 'calm' }); DS.G.save.opt.fxq = m === 'lite' ? 'lite' : undefined;
      names.concat(Object.keys(X.M)).forEach(function (n) {
        var key = '_t' + m + n; X.BAS[key] = { c: ['#ff8844', '#442266', '#ffffff'], hits: [n], hit: X.M[n] ? n : [] }; a.type = key;
        for (i = 1; i < 6; i++) { V.vu.u0.hfD = null; V.vu.u0.lunge = null; HT.fr(0.016, HT.atk(a, sim.byId['u' + i], { crit: i === 2 })); if (V.hfx && V.hfx.length) out.n++; HT.fr(0.05); HT.fr(0.07); }
        for (i = 0; i < 9; i++) HT.fr(0.05); if (V.hfx && V.hfx.length) { out.left++; if (!out.w) out.w = m + n + JSON.stringify(V.hfx.map(function (p) { return [p.k, p.t, p.dur]; })).slice(0, 200) + V.stop + ' ' + V.slowF + ' ' + V.finT; }
        if (!m && X.K[n]) {      // 한가운데에서 무엇이든 그린다
          C.clearRect(0, 0, 160, 160); C.save(); C.translate(80, 80); C.scale(3, 3); X.K[n].draw(C, { c0: '#ff0000', c1: '#880000', c2: '#ffffff', L: 24, t: 0.08, a: 0, up: 1, flip: 1, uy: 1, sd: 3.5, la: 0, e: null }, 0.45, X.K[n].o); C.restore(); var px = C.getImageData(0, 0, 160, 160).data, c = 0; for (k = 3; k < px.length; k += 4) if (px[k] > 60) c++; if (c < 60) out.still.push(n + ':' + c); }
      });
    });
    DS.gfxOpt.calm = false; delete DS.G.save.opt.fxq; Object.keys(X.BAS).forEach(function (k) { if (k.slice(0, 2) === '_t') delete X.BAS[k]; }); out.err = X.nerr ? X.lastErr : ''; return out;
  });
  A(!d0.err, '모든 도구가 네 방향과 먼 칸, 세 설정에서 오류 없이 그려진다 ' + d0.err); A(d0.n > 500, '정말로 그렸다 ' + d0.n); A(!d0.left, '반 초 뒤에는 남은 조각이 없다 ' + d0.left + (d0.w || '')); A(!d0.still.length, '한가운데 장면이 비지 않는다 ' + d0.still.join(' '));
  // ── 모두에게 제 모양 ──
  const w0 = await ev(() => {
    var X = DS.HITFX, bad = [], keys = {}, cl = Object.keys(DS.CLS_GEAR).slice(0, 10);
    DS.WI_LIST.forEach(function (w) { [0, 1].forEach(function (a) { var u = HT.cmd(w.cls); u.wiShow = w.id; u.wiShowA = a; var D = X.of(u); if (!D || !D.steps.length || !D.steps[0].p.length) bad.push(w.id); var v = HT.cmd(w.cls); v.ult = 'w_' + w.id + (a ? '_x' : ''); if (X.of(v) !== D) bad.push(w.id + ' 필살기로 못 알아봄'); }); });
    Object.keys(DS.CLASSES).forEach(function (c) { ['sword', 'lance', 'bow', 'wand', 'staff', 'fist'].forEach(function (g) { ['A', 'B'].forEach(function (l) { try { var C = DS.CLASSES[c], D = X.of({ cls: c, gearW: g + '.' + l, atkKind: C.atk, side: 'ally' }); if (!D || !D.steps[0].p.length) bad.push(c + g + l); if (cl.indexOf(c) >= 0) keys[c + JSON.stringify(D.steps.map(function (s) { return s.p.map(function (p) { return p.k + JSON.stringify(p.o); }); }))] = 1; } catch (x) { bad.push(c + g + l + x); } }); }); });
    Object.keys(DS.ENEMIES).forEach(function (t) { if (!X.of(DS.enemySpec(t, 20, {}))) bad.push(t); }); Object.keys(DS.BOSSES).forEach(function (t) { if (!X.of(DS.enemySpec(DS.BOSSES[t].like, 40, { boss: t }))) bad.push(t); }); Object.keys(DS.MERCS).forEach(function (t) { if (!X.of({ type: t, side: 'ally', atkKind: DS.MERCS[t].atk })) bad.push(t); });
    return { bad: bad, kinds: Object.keys(keys).length };
  });
  A(!w0.bad.length, '위인 · 병과 · 용병 · 몬스터 · 보스 모두 제 모양이 있다 ' + w0.bad.slice(0, 8).join(' ')); A(w0.kinds > 60, '표가 없는 병과 × 무기의 모양 ' + w0.kinds);
  const miss = await ev(() => { var o = {}; Object.keys(DS.CLS_GEAR).slice(0, 10).forEach(function (c) { o[c] = DS.HITFX.missing(c); }); return o; });
  console.log('표가 아직 없는 사람: ' + Object.keys(miss).map(c => c + ' ' + miss[c].length).join(' · ')); if (process.env.CLS) A(!miss[process.env.CLS].length, process.env.CLS + ' 39명의 표: 없는 이 ' + miss[process.env.CLS].join(' '));
  // ── 차례 · 빗나감 · 치명타 · 날아가는 것의 때 ──
  const s0 = await ev(() => {
    var V = DS.G.view, u = HT.cmd('inf'), w = HT.cmd('mag'), b = DS.enemySpec('goblin', 30, { x: 8, y: 5 }); u.x = 7; u.y = 5; u.wiShow = 'musashi'; w.x = 6; w.y = 7; w.wiShow = 'elssa'; b.hp = b.mhp = 99999;
    var sim = HT.stage([u, w, b]), a = sim.byId.u0, m = sim.byId.u1, t = sim.byId.u2, r = {}, i; HT.fr(0.001, HT.atk(a, t)); r.n1 = V.vu.u0.hfN; r.marks = V.hfx.filter(function (p) { return p.mark; }).length; for (i = 0; i < 12; i++) HT.fr(0.05);
    HT.fr(0.001, HT.atk(a, t, { miss: 1 })); r.n2 = V.vu.u0.hfN; r.missMarks = V.hfx.filter(function (p) { return p.mark; }).length; for (i = 0; i < 12; i++) HT.fr(0.05); HT.fr(0.001, HT.atk(a, t, { crit: 1 })); r.n3 = V.vu.u0.hfN; r.crit = V.hfx[0].s; for (i = 0; i < 12; i++) HT.fr(0.05);
    HT.fr(0.001, HT.atk(m, t)); r.fly = V.projs.some(function (p) { return p.hf; }); for (i = 0; i < 80; i++) HT.fr(0.05); HT.fr(0.001, HT.atk(a, t)); r.again = V.vu.u0.hfN; DS.HITFX.off = true; for (i = 0; i < 12; i++) HT.fr(0.05); HT.fr(0.001, HT.atk(a, t)); r.off = [V.hfx.length, V.shapes.length]; DS.HITFX.off = false; return r;
  });
  A(s0.n1 === 0 && s0.n2 === 1 && s0.n3 === 2 && s0.again === 0, '1타 2타 막타가 차례로, 쉬면 처음부터 ' + JSON.stringify(s0)); A(s0.marks > 0 && s0.missMarks === 0, '빗나가면 맞은 자리가 없다'); A(s0.crit > 1.1, '치명타는 크다'); A(s0.fly, '날아가는 것은 닿는 때를 남긴다'); A(s0.off[0] === 0 && s0.off[1] > 0, '끄면 옛 모양으로');
  // ── 셈은 그대로 ──
  const f = [await ev(fight, 'none'), await ev(fight, 'off'), await ev(fight, 'on')];
  A(f[0] === f[1] && f[1] === f[2], '같은 씨앗의 싸움: 화면 없이 = 평타 끄고 = 평타 켜고 ' + f.join(' | '));
  // ── 비용: 스무 명이 한꺼번에 (열 병과 둘씩 서로 치고, 0.45초마다 모두 친다) ──
  const costOf = () => ev(() => {
    var V = DS.G.view, ids = ['musashi', 'zenitsu', 'toni', 'jinbe', 'guanyu', 'riza', 'luffy', 'dokja', 'elssa', 'doflamingo'], U = [], i, X = DS.HITFX, tot = 0, hd = V.hfDraw;
    for (i = 0; i < 20; i++) { var w = DS.WI[ids[i % 10]], u = HT.cmd(w.cls); u.wiShow = w.id; u.arSide = 1; u.x = 3 + (i % 10); u.y = i < 10 ? 5 : 6; u.side = i < 10 ? 'ally' : 'enemy'; u.hp = u.mhp = 99999; U.push(u); }
    var sim = HT.stage(U); V.hfDraw = function () { var t = performance.now(), r = hd.apply(this, arguments); tot += performance.now() - t; return r; };
    // 27프레임(0.45초)이 한 바퀴: 바퀴마다 켜고 끄며 번갈아 재고, 같은 순번의 프레임끼리 가장 짧은 값을 견준다 (다른 일로 바쁜 기기에서도 흔들리지 않게)
    var P = 27, off = [], on = [], c, n, j, evs, t, d, A0; for (n = 0; n < P; n++) off[n] = on[n] = 1e9; V.hfx = null;
    for (c = 0; c < 42; c++) { X.off = c % 2 === 1; A0 = X.off ? off : on; V.stop = 0; for (n = 0; n < P; n++) { evs = []; if (!n) for (j = 0; j < 20; j++) evs = evs.concat(HT.atk(sim.byId['u' + j], sim.byId['u' + ((j + 10) % 20)], { crit: j % 9 === 4 })); t = performance.now(); HT.fr(0.0167, evs); V.g.getImageData(0, 0, 1, 1); d = performance.now() - t; if (c > 1 && d < A0[n]) A0[n] = d; } }
    X.off = false; V.hfDraw = hd; function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
    return { off: mean(off), on: mean(on), worst: Math.max.apply(null, on.map(function (v, k) { return v - off[k]; })), js: tot / (21 * P), peak: X.stat.peak };
  });
  let cost = await costOf(); for (let i = 0; i < 2 && cost.on - cost.off >= 1; i++) cost = await costOf();      // 다른 일로 바쁜 기기에서는 두 번 더 재어 본다
  console.log('COST 스무 명이 0.45초마다 함께 칠 때 프레임(ms): 예전 ' + cost.off.toFixed(2) + ' → 지금 ' + cost.on.toFixed(2) + ' (더 든 것 ' + (cost.on - cost.off).toFixed(2) + ' · 가장 바쁜 프레임 +' + cost.worst.toFixed(2) + ') · 그리기 명령만 ' + cost.js.toFixed(3) + ' · 조각 ' + cost.peak);
  A(cost.on - cost.off < 1, '예전보다 한 프레임 1ms 넘게 느려지지 않는다 ' + (cost.on - cost.off).toFixed(2));
  A(cost.js < 1, '평타를 그리는 몫이 한 프레임 1ms 아래'); A(cost.peak <= 110, '조각의 수가 넘치지 않는다 ' + cost.peak);
  await ev(() => { var s = DS.G.sim, E = []; for (var j = 0; j < 20; j++) E = E.concat(HT.atk(s.byId['u' + j], s.byId['u' + ((j + 10) % 20)])); HT.fr(0.016, E); HT.fr(0.03); HT.fr(0.03); var V = DS.G.view; V.frame = function () {}; }); await shot('melee'); await ev(() => { delete DS.G.view.frame; });
  A((await ev(() => DS.HITFX.nerr || 0)) === 0, '그리다 난 오류가 없다');
  // 같은 씨앗으로 싸움 셋: 기록 전체의 지문
  function fight(mode) {
    var out = [], q, X = DS.HITFX; if (X) X.off = mode === 'off';
    for (q = 0; q < 3; q++) {
      var U = [], i, rows = [], y, cs = ['inf', 'arc', 'mag', 'cle', 'pike', 'sha'], ms = ['goblin', 'wolf', 'gobArcher', 'darkMage', 'orc', 'skeleton', 'imp', 'golem']; for (y = 0; y < 11; y++) rows.push('...............');
      cs.forEach(function (c, j) { var h = { id: 60 + j, cls: c, L: 25 }; DS.stdGear(h, DS.tierOfL(25)); var u = DS.cmdSpec(h, false); delete u.ch; u.id = 'a' + j; u.x = 3 + (j % 2); u.y = 2 + j; u.auto = true; U.push(u); });
      for (i = 0; i < 10; i++) { var e = DS.enemySpec(ms[(i + q) % 8], 24, { x: 10 + (i % 2), y: 1 + (i >> 1) * 2 % 9 }); e.id = 'e' + i; e.aggro = true; U.push(e); }
      var sim = new DS.Sim({ map: rows, units: U, seed: 77 + q, inv: {}, mode: 'scn', objective: 'all' }), V = DS.G.view, h = 5381, n = 0, s, j, evs; sim.combat = true; sim.hunt = true;
      if (mode === 'on' || mode === 'off') { DS.G.pause = true; DS.G.sim = sim; V.setScene(sim, { rows: rows, theme: 'meadow', seed: 5 }); V.trans = null; }
      sim.ev = sim.ev.filter(function (e) { return e.t !== 'spawn'; });      // 화면을 세우면 처음 선 사람의 사건이 빠진다: 셋 다 같게
      for (i = 0; i < 700 && !sim.result; i++) { sim.acc = 0; sim.tick(0.05); evs = sim.drain(); s = JSON.stringify(evs); n += evs.length; for (j = 0; j < s.length; j++) h = (h * 33 ^ s.charCodeAt(j)) | 0; if (mode === 'on' || mode === 'off') V.frame(0.05, evs); }
      out.push([sim.result || '-', i, n, h].join(':'));
    }
    if (X) X.off = false; return out.join(' ');
  }
};
