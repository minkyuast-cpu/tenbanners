// 명품 필살기 (p): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   제갈량 · 을지문덕 · 전우치 · 마리 퀴리 · 아이작 뉴턴 · 요다 · 우영우 · 헤르미온느 · 진 그레이 · 사루만. 사람마다 한 장면을 따로 그린다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 곧은 빛줄기: 옅은 번짐 · 밝은 테 · 흰 심지의 세 겹 (앞이 +x)
function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 제갈량 · 동남풍 / 적벽의 불바람 ─────────
//   보통: 커다란 흰 깃털 부채를 크게 한 번 부치자, 굽이치는 바람 덩이들이 줄을 따라 굴러가며 불이 붙고 맨 앞에 불의 벽이 선다. 각성: 줄 위에 돛을 단 배들이 떠올라 불타는 적벽
var ZG = { w: '#ffffff', grey: '#c8ccd4', wood: '#7a5a3a', red: '#e83a1a', org: '#ffa02a', yel: '#ffe680', hull: '#3a2618', sail: '#d8c8a0' };
X.kind('zg_fan', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 깃털 아홉 장의 부채: 들었다가 크게 부친다
  var sw = -0.9 + out(u01((f * p.dur - p.t0) / 0.2)) * 1.6, a = f < 0.8 ? 1 : (1 - f) / 0.2, k = p.kk, i;
  frame(g, x + p.s * 6, y - 10, p.s * sw, function () { g.scale(p.s * k, k); g.globalAlpha = a; g.fillStyle = ZG.wood; g.fillRect(-1.2, 0, 2.4, 12);
    for (i = 0; i < 9; i++) frame(g, 0, 0, (i - 4) * 0.17, function () { g.fillStyle = i % 2 ? ZG.grey : ZG.w; petal(g, 26, 5); g.fill(); g.strokeStyle = '#8a8e98'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); g.stroke(); }); });
  g.globalAlpha = 1;
} });
X.kind('zg_wind', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 구르는 바람 덩이 → 불이 붙는다 · 맨 앞의 불 벽
  var el = f * p.dur, n = p.lean ? 4 : 6, sw = V.calmN ? 0 : sin(time * 26), i;
  frame(g, x, y - 6, p.a, function () { if (p.s < 0) g.scale(1, -1);
    for (i = 0; i < n; i++) { var q = u01(el / p.go - i * 0.12), d = q * p.len, b = u01(q * 2 - 0.5), a = q > 0 && q < 1 ? 1 : 0, r = 7 + i % 3 * 2; if (!a) continue;
      g.globalAlpha = (1 - b) * 0.9; g.strokeStyle = ZG.w; g.lineWidth = 2; g.beginPath(); g.arc(d, (i % 3 - 1) * 7, r, el * 12, el * 12 + 4.2); g.stroke();
      if (b) frame(g, d, (i % 3 - 1) * 7 + 4, -p.a * p.s, function () { tongue(g, 16 * b, 5, ZG.red, 1, sw * 2); tongue(g, 9 * b, 3, ZG.yel, 1, 0); }); }
    var w = out(u01((el - p.go * 0.6) / 0.25)) * (1 - u01((el - p.dur + 0.3) / 0.3)); if (w) for (i = 0; i < 6; i++) frame(g, p.len * Math.min(1, el / p.go) + (i % 2) * 4, (i - 2.5) * 3, -p.a * p.s, function () { tongue(g, 26 * w * (0.8 + hs(i, 4) * 0.4), 5, i % 2 ? ZG.org : ZG.red, 1, sw * 3); });
  }); g.globalAlpha = 1;
} });
X.kind('zg_ship', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돛 단 배가 떠오르고 불탄다
  var up = out(f * 4), a = f < 0.75 ? 1 : (1 - f) / 0.25, b = u01((f - 0.15) / 0.3), sw = V.calmN ? 0 : sin(time * 22 + p.sd);
  frame(g, x, y + 4 - up * 4, 0, function () { g.scale(p.s, 1); g.globalAlpha = a; g.fillStyle = ZG.hull; pg(g, [[-18, -6], [18, -6], [13, 2], [-14, 2]]); g.fill(); g.fillStyle = ZG.wood; g.fillRect(-1, -30, 2, 24);
    g.fillStyle = ZG.sail; g.fillRect(-11, -28, 10, 18); g.fillRect(2, -24, 9, 14); g.strokeStyle = ZG.wood; g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < 4; i++) { g.moveTo(-11, -26 + i * 5); g.lineTo(-1, -26 + i * 5); } g.stroke();
    for (i = 0; i < 4; i++) frame(g, -12 + i * 8, -6 - (i % 2) * 14, 0, function () { tongue(g, 18 * b, 5, ZG.red, a, sw * 3); tongue(g, 10 * b, 3, ZG.yel, a, 0); }); });
  g.globalAlpha = 1;
} });
function zhugeliang(sid, big) {
  ult(sid, big, 'zhugeliang', { col: ZG.w, pose: 'back', snd: 'wind',
    combo: { beats: big ? [0.45, 0.6, 0.75, 0.9, 1.25] : [0.4, 0.55, 0.7, 0.95], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.6], k: 1.36, push: big ? [4] : [3] },
    cast: function (c, B, L) {
      var len = c.tiles.length * 16; c.fx('zg_fan', { x: c.ux, y: c.uy, s: c.s, kk: big ? 1.4 : 1.1, t0: 0.12, dur: B[0] + 0.3 });
      c.at(0.3, function () { c.sfx('wind').streak(4, c.ang, ZG.w, 0.5, 0.3); c.fx('zg_wind', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: len, go: B[L] - 0.4, lean: c.lite, dur: B[L] + 0.1 }); });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [ZG.yel, ZG.org, ZG.red], last ? 5 : 3, { spd: 50, up: 30, life: 0.45 }); }, 8);
      if (big && i < 3) { var n = c.tiles.length, t = c.tiles[Math.min(n - 1, 1 + i * 2)]; if (t) c.fx('zg_ship', { x: t[0], y: t[1], s: c.dx < -0.01 ? -1 : 1, sd: i, dur: 1.5 - i * 0.15 }); }
      c.sfx(last ? 'fireRoar' : 'fire').shake(last ? (big ? 0.42 : 0.3) : 0.1); if (last) c.stop(0.06).light(c.cx, c.cy, 70, ZG.org, 0.8, 0.5);
    } });
}
zhugeliang('w_zhugeliang', false); zhugeliang('w_zhugeliang_x', true);

// ───────── 을지문덕 · 살수대첩 / 살수의 물길 ─────────
//   보통: 겨눈 자리 너머에 모래주머니 둑이 쌓이고 그 뒤로 물이 차오르며 적이 끌려 들어온다. 1초 뒤 둑이 터져 둑 너비만 한 물마루 셋이 겹쳐 화면을 가로질러 쓸고 가고, 통나무와 주머니가 실려 간다. 각성: 더 높은 둑과 더 큰 물마루
var EU = { bag: '#a88a5a', bagD: '#6a5434', w1: '#2a6ac8', w2: '#5aa8f0', foam: '#eaf6ff' };
X.kind('eu_dam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둑: 쌓이고 → 물이 차오르고 → 주머니가 튀며 터진다
  var el = f * p.dur, up = out(el / 0.3), br = u01((el - p.tb) / 0.4), n = p.m ? 7 : 5, H = p.m ? 4 : 3, i, j;
  frame(g, x + p.dx * 26, y + p.dy * 12 - 4, 0, function () {
    g.globalAlpha = (1 - br) * 0.85; g.fillStyle = EU.w1; g.fillRect(-n * 5, -H * 6 * up - 6 * u01(el / p.tb), n * 10, 8);
    for (j = 0; j < H; j++) for (i = 0; i < n - (j % 2); i++) { var bx = -n * 5 + 5 + i * 10 + (j % 2) * 5 + br * (i - n / 2) * 18, by = -j * 6 * up - br * 20 + br * br * 50;
      g.globalAlpha = 1 - br; g.fillStyle = EU.bagD; g.beginPath(); g.ellipse(bx, by, 5.2, 3.4, br * i, 0, TAU); g.fill(); g.fillStyle = EU.bag; g.beginPath(); g.ellipse(bx, by - 0.8, 4.4, 2.4, br * i, 0, TAU); g.fill(); } });
  g.globalAlpha = 1;
} });
X.kind('eu_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둑 너비만 한 물마루 셋이 겹쳐 화면을 가로질러 쓸고 간다 · 통나무와 주머니가 실려 간다
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, sw = V.calmN ? 0 : sin(time * 10) * 2, j, i;
  for (j = 2; j >= 0; j--) { var q = u01(f * 1.25 - j * 0.1), d = 70 - q * 160, H = p.h * (1 - j * 0.18) * sin(Math.min(1, q * 1.6) * PI * 0.5 + (q > 0.6 ? (q - 0.6) : 0)), W = p.w * (1 - j * 0.1); if (q <= 0 || H < 2) continue;
    frame(g, x + p.sx * d, y - 6 + (j - 1) * 9, 0, function () { g.scale(-p.sx, 1); g.globalAlpha = a;
      g.fillStyle = EU.w1; pg(g, [[-W, 6], [-W * 0.5, -H * 0.45], [-W * 0.1, -H * 0.92], [W * 0.15, -H], [W * 0.45, -H * 0.9], [W * 0.7, -H * 0.72], [W * 0.62, -H * 0.5], [W * 0.5, -H * 0.62], [W * 0.36, -H * 0.58], [W * 0.38, -H * 0.3], [W * 0.5, -H * 0.1], [W * 0.75, 6]]); g.fill();
      g.fillStyle = EU.w2; pg(g, [[-W * 0.8, 4], [-W * 0.4, -H * 0.4], [-W * 0.05, -H * 0.8], [W * 0.2, -H * 0.86], [W * 0.1, -H * 0.6], [W * 0.18, -H * 0.25], [W * 0.3, 4]]); g.fill();
      g.strokeStyle = EU.foam; g.lineWidth = 3.4; g.beginPath(); g.moveTo(-W * 0.1, -H * 0.92); g.quadraticCurveTo(W * 0.4, -H * 1.02 + sw, W * 0.7, -H * 0.72); g.quadraticCurveTo(W * 0.66, -H * 0.5, W * 0.5, -H * 0.62); g.stroke();
      for (i = 0; i < 6; i++) dot(g, W * 0.66 - i * W * 0.12, -H * (0.76 + (i % 2) * 0.12) + sw, 2.8, EU.foam, a);
      if (j < 2) for (i = 0; i < 2; i++) frame(g, -W * (0.25 + i * 0.35), -H * (0.7 - i * 0.2) + sw, (q * 6 + i + j) * (i ? -1 : 1), function () { if ((i + j) % 2) { g.fillStyle = EU.bagD; g.beginPath(); g.ellipse(0, 0, 6, 4, 0, 0, TAU); g.fill(); g.fillStyle = EU.bag; g.beginPath(); g.ellipse(0, -1, 5, 2.8, 0, 0, TAU); g.fill(); }
        else { g.fillStyle = '#6a4a2a'; g.fillRect(-11, -3, 22, 6); g.fillStyle = '#a8804a'; g.beginPath(); g.ellipse(11, 0, 2.4, 3, 0, 0, TAU); g.fill(); } }); }); }
  g.globalAlpha = 1;
} });
function euljimundeok(sid, big) {
  ult(sid, big, 'euljimundeok', { col: EU.w2, pose: 'back', snd: 'water',
    beat: function (c, i, last, T, B, L) {
      var x = c.cx, y = c.cy, sx = c.dx < -0.01 ? -1 : 1;
      if (!last) { c.fx('eu_dam', { x: x, y: y, dx: c.dx, dy: c.dy, m: big ? 1 : 0, tb: B[L] - B[0], dur: B[L] + 0.5 }); c.fx('emit', { x: x, y: y, rate: 14, n: 1, dur: 0.9, cols: ['#c8b890', '#e8dcc0'], o: { spd: -50, up: 4, life: 0.5, size: 1.6 } }); c.sfx('water'); return; }
      c.fx('eu_wave', { x: x, y: y + 0.3, sx: sx, h: big ? 50 : 42, w: big ? 66 : 56, dur: 1.2 });
      c.boom('boom').shake(big ? 0.42 : 0.3).stop(0.06).light(x, y, 60, EU.w2, 0.75, 0.5); c.burst(x, y - 0.4, [EU.foam, EU.w2], big ? 20 : 14, { spd: 80, up: 50, grav: 120, life: 0.6 });
      c.fx('stain', { x: x, y: y + 0.3, r: 34, c: EU.w1, dur: 1 });
    } });
}
euljimundeok('w_euljimundeok', false); euljimundeok('w_euljimundeok_x', true);

// ───────── 전우치 · 부적 비 / 전우치전 ─────────
//   보통: 노란 부적들이 팔랑팔랑 쏟아져 땅에 붙고, 0.8초 뒤 하나하나 붉게 터진다. 끝나면 전우치는 구름을 타고 옮긴다. 각성: 커다란 부적 한 장이 함께 내려와 마지막에 크게 터진다
var JW = { pap: '#f4d860', papD: '#c8a830', ink: '#c8201c', cloud: '#f4f4f8', cloudD: '#b8bccc' };
function card(g, k, a) { g.globalAlpha = a; g.fillStyle = JW.papD; g.fillRect(-3.4 * k, -6 * k, 6.8 * k, 12 * k); g.fillStyle = JW.pap; g.fillRect(-3 * k, -5.6 * k, 6 * k, 11.2 * k); g.strokeStyle = JW.ink; g.lineWidth = 0.9 * k; g.beginPath(); g.moveTo(0, -4.6 * k); g.lineTo(-1.6 * k, -2 * k); g.lineTo(1.6 * k, 0); g.lineTo(-1.6 * k, 2 * k); g.lineTo(0, 4.4 * k); g.moveTo(-2 * k, -4 * k); g.lineTo(2 * k, -4 * k); g.stroke(); }
X.kind('jw_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 팔랑이며 내려와 땅에 붙는 부적 → p.tb 에 터진다
  var el = f * p.dur, n = p.lean ? 8 : 14, i;
  for (i = 0; i < n; i++) { var t0 = hs(i, 2) * 0.35, q = u01((el - t0) / 0.4), t = hs(i, 3) * TAU, d = p.r * Math.sqrt(hs(i, 5)), bx = x + cos(t) * d + sin(el * 6 + i) * 5 * (1 - q), by = y + sin(t) * d * 0.45 - 60 * (1 - q), bo = u01((el - p.tb - hs(i, 7) * 0.12) / 0.15);
    if (q <= 0) continue; if (bo) { dot(g, bx, by - 3, 8 * bo, JW.ink, (1 - bo) * 0.8); dot(g, bx, by - 3, 4 * bo, JW.pap, 1 - bo); continue; }
    frame(g, bx, by - 3, q < 1 ? sin(el * 9 + i) * 0.8 : (hs(i, 8) - 0.5) * 0.6, function () { if (q >= 1) g.scale(1, 0.5); card(g, 1.2, 1); }); }
  if (p.m) { var q2 = out(u01(el / 0.6)), bo2 = u01((el - p.tb) / 0.35); if (!bo2) frame(g, x, y - 34 * (1 - q2) - 26, V.calmN ? 0 : sin(el * 3) * 0.15, function () { card(g, 4, q2); }); else { dot(g, x, y - 20, 44 * out(bo2), JW.ink, (1 - bo2) * 0.9); dot(g, x, y - 20, 28 * out(bo2), JW.pap, 1 - bo2); dot(g, x, y - 20, 12 * out(bo2), W, 1 - bo2); } }
  g.globalAlpha = 1;
} });
X.kind('jw_cloud', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 발밑에 피어나는 구름
  var q = out(f * 3), a = f < 0.6 ? 1 : (1 - f) / 0.4, t = follow(V, p), i; x = t[0]; y = t[1] + 4;
  for (i = 0; i < 5; i++) { var cx = x + (i - 2) * 7 * q, cy = y + 2 - abs(i - 2) * -1.5 - f * 10; oval(g, cx, cy + 1.5, 7 * q, 4 * q, JW.cloudD, a); oval(g, cx, cy, 6.4 * q, 3.8 * q, JW.cloud, a); }
  g.globalAlpha = 1;
} });
function jeonwoochi(sid, big) {
  ult(sid, big, 'jeonwoochi', { col: JW.pap, pose: 'shake', snd: 'chant',
    beat: function (c, i, last, T, B, L) {
      var x = c.cx, y = c.cy;
      if (!last) { c.fx('jw_rain', { x: x, y: y + 0.2, r: 34, m: big ? 1 : 0, tb: B[L] - B[0], lean: c.lite, dur: B[L] + 0.4 }); c.sfx('flip'); return; }
      c.boom('boom').shake(big ? 0.4 : 0.26).stop(0.05).light(x, y, 60, JW.ink, 0.7, 0.45); if (big) c.flash(JW.pap, 0.08);
      c.burst(x, y - 0.4, [JW.pap, JW.ink, '#ffffff'], big ? 18 : 12, { spd: 70, up: 30, life: 0.5 }); c.fx('jw_cloud', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, dur: 1 });
    } });
}
jeonwoochi('w_jeonwoochi', false); jeonwoochi('w_jeonwoochi_x', true);

// ───────── 마리 퀴리 · 라듐 / 폴로늄 ─────────
//   보통: 겨눈 자리 위에서 빛나는 유리 플라스크가 깨지며, 푸르스름한 초록 빛이 터지고 원자 궤도 셋이 돌며 번진다. 각성: 더 큰 원자와 사방으로 뻗는 빛살
var CU = { glow: '#7af0c8', core: '#e8fff4', deep: '#1a8a6a', glass: '#dff4ff' };
X.kind('cu_flask', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥근 플라스크: 빛을 담고 떠 있다가 깨진다
  var br = u01((f * p.dur - 0.22) / 0.3), cy = y - 34, i;
  if (br < 1) frame(g, x, cy, 0, function () { g.scale(1.6, 1.6); g.globalAlpha = 1 - br; oval(g, 0, 0, 9, 9, CU.glow, 1 - br); g.strokeStyle = CU.glass; g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, 10, -PI * 0.35, PI * 1.35); g.lineTo(-3, -20); g.lineTo(3, -20); g.closePath(); g.stroke(); oval(g, -3, -3, 2.5, 3.5, CU.core, 1 - br); });
  if (br > 0) for (i = 0; i < 8; i++) { var t = i * TAU / 8 + 0.3, d = br * 26; frame(g, x + cos(t) * d, cy + sin(t) * d + br * br * 20, t + br * 4, function () { g.globalAlpha = 1 - br; g.fillStyle = CU.glass; pg(g, [[-3, -1], [3, -2], [0, 3]]); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('cu_atom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빛나는 원자: 가운데 빛 · 도는 궤도와 전자 · (각성) 빛살
  var R = p.r * out(f * 3), a = f < 0.55 ? 1 : (1 - f) / 0.45, k = V.calmN ? 0.5 : time * 5, cy = y - 14, i;
  if (p.m) { g.globalAlpha = a * 0.5; g.fillStyle = CU.glow; g.beginPath(); for (i = 0; i < 16; i++) { var t = i * TAU / 16 + 0.1, r = i % 2 ? R * 0.4 : R * 1.9; g.lineTo(x + cos(t) * r, cy + sin(t) * r * 0.7); } g.fill(); }
  dot(g, x, cy, R * 0.45, CU.glow, a * 0.5); dot(g, x, cy, R * 0.22, CU.core, a);
  for (i = 0; i < 3; i++) { var r0 = i * PI / 3; g.globalAlpha = a; g.strokeStyle = CU.glow; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, cy, R, R * 0.34, r0, 0, TAU); g.stroke();
    var e = k + i * 2.1, ex = cos(e) * R, ey = sin(e) * R * 0.34; dot(g, x + ex * cos(r0) - ey * sin(r0), cy + ex * sin(r0) + ey * cos(r0), 2.6, CU.core, a); }
  g.globalAlpha = 1;
} });
function curie(sid, big) {
  ult(sid, big, 'curie', { col: CU.glow, pose: 'rise', snd: 'magic',
    beat: function (c) {
      var x = c.cx, y = c.cy; c.fx('cu_flask', { x: x, y: y, dur: 0.6 });
      c.at(0.16, function () { c.fx('cu_atom', { x: x, y: y, r: big ? 30 : 22, m: big ? 1 : 0, dur: big ? 1.1 : 0.9 }); c.boom('poison').shake(big ? 0.34 : 0.22).light(x, y - 1, big ? 70 : 54, CU.glow, 0.85, 0.6); if (big) c.flash(CU.core, 0.08);
        c.burst(x, y - 0.8, [CU.core, CU.glow, CU.deep], big ? 18 : 12, { spd: 60, up: 20, life: 0.6 }); c.fx('stain', { x: x, y: y + 0.3, r: 30, c: CU.deep, dur: 0.9 }); });
    } });
}
curie('w_curie', false); curie('w_curie_x', true);

// ───────── 아이작 뉴턴 · 만유인력 / 프린키피아 ─────────
//   보통: 땅에 소용돌이치는 끌림의 줄이 한가운데로 감겨 들고, 하늘에서 커다란 빨간 사과가 떨어져 쿵 하고 박힌다. 각성: 둘레를 도는 별의 궤도 둘, 더 큰 사과
var NW = { red: '#d8282a', dark: '#8a1214', hi: '#ff8a7a', stem: '#6a4422', leaf: '#4aa83a', line: '#c8b8ff' };
X.kind('nw_pull', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 한가운데로 감겨 드는 끌림의 줄 · (각성) 별의 궤도
  var a = env(f, 0.15, 0.3) * 0.8, k = V.calmN ? 0 : time * 3, i, j;
  g.strokeStyle = NW.line; g.lineWidth = 1.3;
  for (i = 0; i < 5; i++) { g.globalAlpha = a; g.beginPath(); for (j = 0; j <= 10; j++) { var q = j / 10, t = i * TAU / 5 + q * 3 + k, r = p.r * (1 - q) ; g.lineTo(x + cos(t) * r, y + sin(t) * r * 0.45); } g.stroke(); }
  if (p.m) for (i = 0; i < 2; i++) { var R = p.r * (1.1 + i * 0.35), t2 = k * (i ? -0.8 : 1.2); g.globalAlpha = a * 0.7; g.beginPath(); g.ellipse(x, y - 10, R, R * 0.3, i ? 0.25 : -0.2, 0, TAU); g.stroke(); dot(g, x + cos(t2) * R, y - 10 + sin(t2) * R * 0.3, 3, i ? '#f4d060' : '#8ac8ff', a); }
  g.globalAlpha = 1;
} });
X.kind('nw_apple', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어지는 사과 → 박혀 찌그러졌다가 흩어진다
  var el = f * p.dur, q = u01(el / p.tb), h = (1 - q * q) * 110, sq = u01((el - p.tb) / 0.12), a = 1 - u01((el - p.tb - 0.25) / 0.3), R = p.r;
  frame(g, x, y - R * 0.9 * (1 - sq * 0.3) - h, (1 - q) * 0.6, function () { g.scale(1 + sq * 0.25, 1 - sq * 0.3); g.globalAlpha = a;
    g.fillStyle = NW.dark; g.beginPath(); g.arc(-R * 0.42, 0, R * 0.72, 0, TAU); g.arc(R * 0.42, 0, R * 0.72, 0, TAU); g.fill(); g.fillStyle = NW.red; g.beginPath(); g.arc(-R * 0.4, -R * 0.05, R * 0.64, 0, TAU); g.arc(R * 0.4, -R * 0.05, R * 0.64, 0, TAU); g.fill();
    oval(g, -R * 0.5, -R * 0.3, R * 0.18, R * 0.28, NW.hi, a); g.fillStyle = NW.stem; g.fillRect(-1.2, -R * 1.05, 2.4, R * 0.45); g.fillStyle = NW.leaf; g.globalAlpha = a; petalH(g, R); });
  g.globalAlpha = 1;
} });
function petalH(g, R) { g.beginPath(); g.moveTo(1, -R * 0.8); g.quadraticCurveTo(R * 0.5, -R * 1.25, R * 0.75, -R * 0.95); g.quadraticCurveTo(R * 0.4, -R * 0.7, 1, -R * 0.8); g.fill(); }
function newton(sid, big) {
  ult(sid, big, 'newton', { col: NW.line, pose: 'rise', snd: 'magic',
    beat: function (c, i, last, T, B, L) {
      var x = c.cx, y = c.cy;
      if (!last) { c.fx('nw_pull', { x: x, y: y + 0.2, r: big ? 46 : 36, m: big ? 1 : 0, dur: B[L] + 0.3 }); c.fx('nw_apple', { x: x, y: y, r: big ? 20 : 15, tb: B[L] - B[0], dur: B[L] + 0.6 }); c.sfx('fallWhistle'); return; }
      c.boom('meteorHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.05).light(x, y, 60, NW.hi, 0.7, 0.4);
      c.fx('crack', { x: x, y: y + 0.3, r: big ? 40 : 30, c: '#5a4a3a', dur: 1.2 }); c.fx('shock', { x: x, y: y, r: big ? 50 : 38, c: '#c8b090', c2: '#ffffff', w: 3, dur: 0.45 });
      c.burst(x, y - 0.3, ['#c8b090', NW.red, NW.leaf], big ? 16 : 10, { spd: 70, up: 50, grav: 160, life: 0.6 });
    } });
}
newton('w_newton', false); newton('w_newton_x', true);
// ───────── 요다 · 포스 / 포스와 함께하길 ─────────
//   보통: 손을 들자 둘레의 바위들이 떠올라 잠깐 멈췄다가 사방으로 날아가고, 몸 둘레에 옅은 초록 결이 돌아 날아오는 것을 튕겨 낸다. 각성: 더 크고 많은 바위와 늪물 방울까지 떠오른다
var YD = { rock: '#7a7468', rockL: '#a8a294', rockD: '#3e3a34', g: '#9af07a', w: '#e8ffe0', mud: '#6a8a5a' };
function rock(g, s) { g.fillStyle = YD.rockD; pg(g, [[-s, s * 0.5], [-s * 1.05, -s * 0.3], [-s * 0.4, -s], [s * 0.6, -s * 0.85], [s, -s * 0.1], [s * 0.7, s * 0.6]]); g.fill(); g.fillStyle = YD.rock; pg(g, [[-s * 0.8, s * 0.3], [-s * 0.85, -s * 0.3], [-s * 0.3, -s * 0.8], [s * 0.5, -s * 0.65], [s * 0.75, 0], [s * 0.4, s * 0.35]]); g.fill(); g.fillStyle = YD.rockL; pg(g, [[-s * 0.6, -s * 0.35], [-s * 0.2, -s * 0.7], [s * 0.3, -s * 0.55], [-s * 0.1, -s * 0.35]]); g.fill(); }
X.kind('yd_lift', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오르고 → 멈추고 → 바깥으로 날아간다
  var el = f * p.dur, up = out(el / 0.22), go = u01((el - 0.32) / 0.4), n = p.lean ? 5 : (p.m ? 10 : 7), i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.3, R = p.r * (0.55 + hs(i, 3) * 0.3) * (1 + go * 2.4), s = (p.m ? 8 : 6.5) + hs(i, 5) * 3, h = (18 + hs(i, 7) * 14) * up * (1 - go * 0.5) + (V.calmN ? 0 : sin(el * 6 + i) * 1.5);
    var rx = x + cos(t) * R, ry = y + sin(t) * R * 0.45; g.globalAlpha = 0.3 * (1 - go); oval(g, rx, ry + 2, s, s * 0.35, '#000000', 0.25 * (1 - go));
    frame(g, rx, ry - h, hs(i, 9) * 3 + go * 6, function () { g.globalAlpha = 1 - u01((go - 0.6) / 0.4); rock(g, s); });
    if (p.m && i % 2) dot(g, x + cos(t + 0.5) * R * 0.7, y + sin(t + 0.5) * R * 0.3 - h * 1.2, 2, YD.mud, 1 - go); }
  g.globalAlpha = 1;
} });
X.kind('yd_ward', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸 둘레를 도는 옅은 초록 결
  var a = env(f, 0.1, 0.5) * 0.6, k = V.calmN ? 0 : time * 2.5, i;
  g.strokeStyle = YD.g; g.lineWidth = 1.5;
  for (i = 0; i < 6; i++) { var t = i * TAU / 6 + k; g.globalAlpha = a * (sin(t) > 0 ? 1 : 0.45); g.beginPath(); g.ellipse(x, y - 8, 14, 12, 0, t, t + 0.7); g.stroke(); }
  g.globalAlpha = 1;
} });
function yoda(sid, big) {
  ult(sid, big, 'yoda', { col: YD.g, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var x = c.ux, y = c.uy; c.fx('yd_lift', { x: x, y: y + 0.2, r: 30, m: big ? 1 : 0, lean: c.lite, dur: 1 }); c.fx('yd_ward', { x: x, y: y, dur: 1 });
      c.sfx('wind').light(x, y - 1, 50, YD.g, 0.6, 0.6);
      c.at(0.32, function () { c.boom('slam').shake(big ? 0.36 : 0.24).stop(0.05); c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [YD.rockL, YD.rock, YD.g], 5, { spd: 60, up: 30, grav: 120, life: 0.5 }); }, 8); });
    } });
}
yoda('w_yoda', false); yoda('w_yoda_x', true);

// ───────── 우영우 · 고래가 지나간다 / 대왕고래의 판결 ─────────
//   보통: 겨눈 자리의 땅이 물결치고 그 밑으로 그림자가 지나가다, 큰 고래가 물을 가르며 솟아올라 몸을 휘어 넘어간 뒤 첨벙 떨어진다. 각성: 더 큰 대왕고래, 물을 뿜는 숨구멍
var YW = { top: '#2a4a8a', side: '#3a68b0', belly: '#c8dcf0', line: '#8aa8d0', foam: '#eef8ff', sea: '#4a8ad8' };
function whale(g, L) {      // 옆모습 고래 (앞이 +x): 큰 머리 · 가늘어지는 몸 · 꼬리 지느러미 · 배의 주름
  var h = L * 0.2; g.fillStyle = YW.top; pg(g, [[L * 0.5, -h * 0.2], [L * 0.35, -h], [0, -h * 1.05], [-L * 0.3, -h * 0.6], [-L * 0.45, -h * 0.15], [-L * 0.45, h * 0.15], [-L * 0.3, h * 0.5], [0, h * 0.9], [L * 0.4, h * 0.7]]); g.fill();
  g.fillStyle = YW.belly; pg(g, [[L * 0.48, h * 0.05], [L * 0.38, h * 0.62], [0, h * 0.85], [-L * 0.28, h * 0.45], [0, h * 0.35]]); g.fill();
  g.strokeStyle = YW.line; g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < 4; i++) { g.moveTo(L * 0.4, h * (0.2 + i * 0.12)); g.lineTo(L * 0.05, h * (0.4 + i * 0.1)); } g.stroke();
  g.fillStyle = YW.top; pg(g, [[-L * 0.42, 0], [-L * 0.62, -h * 0.9], [-L * 0.55, 0], [-L * 0.62, h * 0.9]]); g.fill(); pg(g, [[L * 0.12, h * 0.6], [-L * 0.02, h * 1.4], [L * 0.04, h * 0.6]]); g.fill();
  dot(g, L * 0.3, -h * 0.05, 1.6, '#0a1430', 1);
}
X.kind('yw_sea', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 물결치는 땅과 그 밑을 지나는 그림자
  var a = env(f, 0.2, 0.3), k = V.calmN ? 0 : time * 3, i;
  oval(g, x - p.s * 20 * (1 - f) , y, 26, 7, '#0a1a3a', a * 0.35);
  g.strokeStyle = YW.foam; g.lineWidth = 1.2; for (i = 0; i < 3; i++) { var r = p.r * (0.4 + ((k * 0.3 + i / 3) % 1) * 0.8); g.globalAlpha = a * 0.7; g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('yw_whale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 솟아 휘어 넘어가는 고래 · 첨벙
  var q = u01(f / 0.75), h = sin(q * PI) * p.h, a = f < 0.8 ? 1 : (1 - f) / 0.2, L = p.ln, i, sp = u01((f - 0.7) / 0.3);
  if (q < 1) frame(g, x + p.s * (q - 0.5) * L * 0.8, y - h - 4, p.s * (-1.1 + q * 2.2) * 0.8, function () { g.scale(p.s, 1); g.globalAlpha = a; whale(g, L); });
  if (p.m && q > 0.15 && q < 0.6) for (i = 0; i < 6; i++) dot(g, x + p.s * (q - 0.5) * L * 0.8 + (i - 2.5) * 2, y - h - L * 0.25 - i * 4, 2.2, YW.foam, a);
  for (i = 0; i < 9; i++) { var t = PI + i * PI / 8, s = (i % 2 ? 0.7 : 1) * (q < 0.25 ? out(q * 4) : sp); if (s > 0) frame(g, x + cos(t) * 20, y + 2, (i - 4) * 0.25, function () { tongue(g, 16 * s, 3.5, YW.foam, (1 - sp * 0.9) * (q < 0.25 ? 1 : 1), 0); }); }
  g.globalAlpha = 1;
} });
function youngu(sid, big) {
  ult(sid, big, 'youngu', { col: YW.sea, pose: 'rise', snd: 'water',
    mark: function (c, e) { c.fx('yw_sea', { x: c.cx, y: c.cy + 0.2, r: 34, s: c.dx < -0.01 ? -1 : 1, dur: e.dur + 1 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.fx('yw_whale', { x: x, y: y + 0.2, s: c.dx < -0.01 ? -1 : 1, ln: big ? 84 : 62, h: big ? 44 : 34, m: big ? 1 : 0, dur: big ? 1.4 : 1.2 });
      c.boom('water').shake(big ? 0.36 : 0.24).stop(0.05).light(x, y, 60, YW.sea, 0.7, 0.5); c.burst(x, y - 0.4, [YW.foam, YW.sea], big ? 18 : 12, { spd: 60, up: 70, grav: 160, life: 0.7 });
      c.at(big ? 1.0 : 0.85, function () { c.sfx('water').shake(0.2); c.burst(x, y - 0.2, [YW.foam, YW.sea], 10, { spd: 60, up: 50, grav: 160, life: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: 30, c: YW.top, dur: 0.8 }); });
    } });
}
youngu('w_youngu', false); youngu('w_youngu_x', true);

// ───────── 헤르미온느 · 윙가르디움 레비오사 / 페트리피쿠스 토탈루스 ─────────
//   보통: 겨눈 자리 위로 흰 깃털 하나가 살랑 떠오르고 돌들이 금빛 반짝임을 끌며 떠올랐다가, 박자에 한꺼번에 떨어져 부서진다. 각성: 지팡이 끝에 은빛 나선이 크게 감긴 뒤 줄기가 닿고, 그 자리부터 땅이 회색 돌로 물들며 적들 발밑까지 번진다. 돌결이 또렷해진 뒤 한순간 멈추고, 금 사이로 은빛이 새며 돌바닥째 크게 들려 깨진다
var HM = { w: '#ffffff', gold: '#ffe08a', silver: '#dfe6f4', stone: '#8a8e96', stoneL: '#b8bcc4', stoneD: '#4a4e56' };
X.kind('hm_float', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오르는 깃털과 돌 → p.tb 에 떨어진다
  var el = f * p.dur, up = out(el / p.tb), dn = u01((el - p.tb) / 0.12), a = 1 - u01((el - p.tb - 0.1) / 0.25), sw = V.calmN ? 0 : sin(el * 5), i;
  for (i = 0; i < (p.lean ? 4 : 6); i++) { var t = i * TAU / 6 + 0.4, d = p.r * (0.3 + hs(i, 4) * 0.6), rx = x + cos(t) * d, ry = y + sin(t) * d * 0.45, h = (16 + hs(i, 6) * 10) * up * (1 - dn);
    g.globalAlpha = a * 0.7 * (1 - dn); g.strokeStyle = HM.gold; g.lineWidth = 1; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx, ry - h + 4); g.stroke();
    frame(g, rx, ry - h, sw * 0.3 + i, function () { g.globalAlpha = a; g.fillStyle = HM.stoneD; g.beginPath(); g.ellipse(0, 0, 7, 5.5, 0, 0, TAU); g.fill(); g.fillStyle = HM.stoneL; g.beginPath(); g.ellipse(-1.5, -1.5, 4.5, 3, 0, 0, TAU); g.fill(); }); }
  if (!dn) frame(g, x + sw * 6, y - 8 - 26 * up, sw * 0.5 - 0.4, function () { g.globalAlpha = 1; g.fillStyle = HM.w; g.scale(1.4, 1.4); petal(g, 26, 5); g.fill(); g.strokeStyle = HM.silver; g.lineWidth = 0.8; g.stroke(); g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -24); g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('hm_floor', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅이 회색 돌로 물들며 번진다 → 돌결이 또렷해지고 한순간 멈춘다 → 금 사이로 은빛이 샌다
  var el = f * p.dur, R = p.r * out(u01(el / 0.3)), gr = u01((el - 0.12) / 0.2), i;
  g.globalAlpha = 0.9; g.fillStyle = HM.stoneD; g.beginPath(); g.ellipse(x, y, R * 1.04, R * 0.47, 0, 0, TAU); g.fill(); g.fillStyle = HM.stone; g.beginPath(); g.ellipse(x, y, R, R * 0.45, 0, 0, TAU); g.fill();
  g.globalAlpha = 0.5; g.fillStyle = HM.stoneL; g.beginPath(); g.ellipse(x - R * 0.2, y - R * 0.08, R * 0.55, R * 0.2, 0, 0, TAU); g.fill();
  g.globalAlpha = gr; g.strokeStyle = HM.stoneD; g.lineWidth = 1.6; g.beginPath();
  for (i = 0; i < 7; i++) { var t = i * TAU / 7 + 0.3, r0 = R * 0.2, r1 = R * (0.7 + hs(i, 3) * 0.25); g.moveTo(x + cos(t) * r0, y + sin(t) * r0 * 0.45); g.quadraticCurveTo(x + cos(t + 0.3) * r1 * 0.6, y + sin(t + 0.3) * r1 * 0.27, x + cos(t + 0.15) * r1, y + sin(t + 0.15) * r1 * 0.45); } g.stroke();
  g.globalAlpha = 1;
} });
X.kind('hm_crack', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌바닥의 금 사이로 새는 은빛
  var R = p.r, cr = out(u01(f / 0.6)), i;
  if (cr) { for (var w = 0; w < 2; w++) { g.globalAlpha = cr * (w ? 1 : 0.5); g.strokeStyle = w ? HM.w : HM.silver; g.lineWidth = w ? 2 : 7; g.beginPath();
    for (i = 0; i < 7; i++) { var t2 = i * TAU / 7, j; g.moveTo(x, y); for (j = 1; j <= 3; j++) { var rr = R * cr * j / 3, tw = t2 + (j % 2 ? 0.12 : -0.1); g.lineTo(x + cos(tw) * rr, y + sin(tw) * rr * 0.45); } } g.stroke(); } }
  g.globalAlpha = 1;
} });
X.kind('hm_slab', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌바닥째 크게 들려 두꺼운 돌 조각으로 깨진다 (윗면 · 옆면 · 은빛 테)
  var up = out(u01(f / 0.3)), dn = u01((f - 0.3) / 0.7), a = 1 - dn * dn, n = p.lean ? 5 : 8, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.2, d = p.r * (0.35 + hs(i, 2) * 0.4) * (1 + dn * 0.5), s = p.r * (0.22 + hs(i, 5) * 0.1), h = up * (16 + hs(i, 4) * 12) - dn * dn * 34;
    frame(g, x + cos(t) * d, y + sin(t) * d * 0.45 - h, (hs(i, 6) - 0.5) * 0.8 * (up + dn * 2), function () { var P = [[-s, -s * 0.2], [-s * 0.3, -s * 0.45], [s * 0.8, -s * 0.35], [s, s * 0.1], [s * 0.2, s * 0.4], [-s * 0.7, s * 0.3]];
      g.globalAlpha = a; g.fillStyle = HM.stoneD; g.save(); g.translate(0, 5); pg(g, P); g.fill(); g.restore(); g.fillStyle = HM.stone; pg(g, P); g.fill(); g.strokeStyle = HM.w; g.lineWidth = 1.2; g.globalAlpha = a * 0.9; g.stroke();
      g.globalAlpha = a * 0.6; g.fillStyle = HM.stoneL; pg(g, [[-s * 0.6, -s * 0.15], [-s * 0.2, -s * 0.32], [s * 0.4, -s * 0.25], [0, -s * 0.05]]); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('hm_spiral', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지팡이 끝에서 크게 감기는 은빛 나선
  var q = out(f * 2), a = f < 0.7 ? 1 : (1 - f) / 0.3, k = V.calmN ? 0 : f * 9, j, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 1 : 0.4); g.strokeStyle = w ? HM.w : HM.silver; g.lineWidth = w ? 1.6 : 5; g.beginPath();
    for (j = 0; j <= 40 * q; j++) { var u = j / 40, t = u * 4 * PI + k, r = 3 + u * 28; g.lineTo(x + p.s * 8 + cos(t) * r, y - 16 + sin(t) * r * 0.75); } g.stroke(); }
  g.globalAlpha = 1;
} });
function hermione(sid, big) {
  ult(sid, big, 'hermione', { col: big ? HM.silver : HM.gold, pose: 'lunge', snd: 'magic',
    mark: function (c, e) {
      if (big) { c.fx('hm_spiral', { x: c.ux, y: c.uy, s: c.s, dur: e.dur + 0.2 }); c.at(e.dur * 0.6, function () { c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.cx, y1: c.cy, w: 3, c: HM.silver, c2: HM.w, dur: e.dur * 0.4 + 0.1 }); }); }
      else c.fx('hm_float', { x: c.cx, y: c.cy + 0.2, r: 30, tb: e.dur, lean: c.lite, dur: e.dur + 0.4 });
      c.fx('emit', { x: c.cx, y: c.cy, rate: 16, n: 1, dur: e.dur, cols: [HM.gold, HM.w], o: { spd: 14, up: 30, grav: -10, life: 0.6, size: 1.4 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'iceBreak' : 'slam').shake(big ? 0.3 : 0.26).stop(0.05).light(x, y, 54, big ? HM.silver : HM.gold, 0.7, 0.45);
      if (big) { c.fx('hm_floor', { x: x, y: y + 0.2, r: 50, dur: 0.78 }); c.at(0.48, function () { c.fx('hm_crack', { x: x, y: y + 0.2, r: 50, dur: 0.3 }); }); c.at(0.75, function () { c.fx('hm_slab', { x: x, y: y + 0.2, r: 50, lean: c.lite, dur: 0.8 }); c.sfx('quakeHit').shake(0.36).flash(HM.w, 0.07).light(x, y, 64, HM.silver, 0.8, 0.4); }); }
      else { c.fx('crack', { x: x, y: y + 0.3, r: 30, c: HM.stoneD, dur: 1 }); c.burst(x, y - 0.2, [HM.stoneL, HM.stone, HM.gold], 12, { spd: 60, up: 40, grav: 140, life: 0.5 }); }
    } });
}
hermione('w_hermione', false); hermione('w_hermione_x', true);

// ───────── 진 그레이 · 마음의 손 / 불새의 날개 ─────────
//   보통: 커다란 분홍빛 손이 내려와 적을 움켜쥐고 들어 올렸다가 내리친다. 각성: 화면을 덮는 두 날개의 불새가 적 위에 떠서, 가운데 사람의 그림자가 두 팔을 벌린 채 날개로 위에서 아래로 감싸며 내리꽂힌다. 불이 터져 둘레로 옮겨 붙는다
var JG = { pink: '#ff7ac8', pinkL: '#ffd0ec', deep: '#a8287a', fire: '#ff6a1a', gold: '#ffc23a', yel: '#fff0a0' };
X.kind('jg_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려와 → 쥐고 → 들어 올렸다가 → 내리치는 손
  var el = f * p.dur, dn = out(u01(el / 0.25)), gr = u01((el - 0.25) / 0.15), lift = out(u01((el - 0.4) / 0.35)) * (1 - u01((el - p.tb + 0.06) / 0.06)), a = 1 - u01((el - p.tb - 0.1) / 0.25), hy = y - 50 + dn * 34 - lift * 18, i;
  frame(g, x, hy, 0, function () { g.scale(1.3, 1.3); g.lineWidth = 1.2; g.strokeStyle = JG.pinkL;
    function sh(P) { g.globalAlpha = a * 0.8; g.fillStyle = JG.pink; pg(g, P); g.fill(); g.globalAlpha = a; g.stroke(); }
    sh([[-8, -40], [8, -40], [10, -22], [-10, -22]]); sh([[-13, -24], [13, -24], [14, -4], [9, 1], [-9, 1], [-14, -4]]);
    for (i = 0; i < 4; i++) { var fx = -9 + i * 6, L = [14, 18, 17, 13][i], c = gr * (fx < 0 ? 1 : -1) * 3; sh([[fx - 2.6, -1], [fx + 2.6, -1], [fx + 2.4 + c, L * (1 - gr * 0.3)], [fx - 2.4 + c * 1.6, L * (1 - gr * 0.3)]]); }
    sh([[12, -18], [20, -8 + gr * 2], [17 - gr * 6, 4], [11, -6]]); });
  if (gr) { g.globalAlpha = a * 0.6; g.strokeStyle = JG.pink; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 6 - lift * 18, 10, 13, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('jg_bird', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 덮는 두 날개의 불새: 위에서 날개를 들고 → 아래로 감싸며 내리꽂힌다 · 가운데에 두 팔을 벌린 사람의 그림자
  var el = f * p.dur, up = out(u01(el / 0.25)), dv = u01((el - p.tb + 0.3) / 0.3), e = dv * dv, a = 1 - u01((el - p.tb) / 0.15), sw = V.calmN ? 0 : sin(time * 24), k = 1.7 * up * (1 - e * 0.25), wr = -0.45 + e * 1.3 + (V.calmN ? 0 : sin(el * 8) * 0.06);
  frame(g, x, y - 34 + e * 26, 0, function () { g.scale(k, k); g.globalAlpha = a;
    for (var s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(wr); g.fillStyle = JG.fire; pg(g, [[3, -6], [18, -24], [40, -36], [62, -34], [52, -24], [64, -16], [48, -12], [56, -2], [36, -2], [40, 8], [20, 4], [6, 6]]); g.fill();
      g.fillStyle = JG.gold; pg(g, [[5, -5], [20, -20], [40, -28], [32, -18], [44, -12], [28, -6], [14, 0]]); g.fill(); g.fillStyle = JG.yel; pg(g, [[7, -4], [20, -14], [30, -18], [22, -8]]); g.fill(); g.restore(); }
    for (var i = -1; i <= 1; i++) frame(g, i * 4, 8, PI + i * 0.3, function () { tongue(g, 30, 5, JG.fire, a, sw * 3); tongue(g, 16, 3, JG.yel, a, 0); });
    g.fillStyle = '#3a0a0a'; g.beginPath(); g.arc(0, -16, 3.6, 0, TAU); g.fill(); pg(g, [[-3, -12], [3, -12], [4, 2], [2, 10], [-2, 10], [-4, 2]]); g.fill();
    pg(g, [[-3, -11], [-16, -16 + e * 8], [-17, -14 + e * 8], [-3, -8]]); g.fill(); pg(g, [[3, -11], [16, -16 + e * 8], [17, -14 + e * 8], [3, -8]]); g.fill(); });
  g.globalAlpha = 1;
} });
function jeangrey(sid, big) {
  ult(sid, big, 'jeangrey', { col: big ? JG.fire : JG.pink, pose: 'rise', snd: big ? 'fireRoar' : 'magic',
    mark: function (c, e) { if (big) { c.fx('jg_bird', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.2 }); c.wash(JG.fire, 0.08, e.dur + 0.4); } else c.fx('jg_hand', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.4 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'fireRoar' : 'slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.06).light(x, y, 64, big ? JG.gold : JG.pink, 0.85, 0.5);
      c.fx('shock', { x: x, y: y, r: big ? 52 : 38, c: big ? JG.fire : JG.pink, c2: big ? JG.yel : JG.pinkL, w: 3, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: 26, c: '#4a2a3a', dur: 1.2 });
      c.burst(x, y - 0.4, big ? [JG.yel, JG.gold, JG.fire] : [JG.pinkL, JG.pink, JG.deep], big ? 22 : 14, { spd: 80, up: 40, life: 0.6 }); if (big) c.flash(JG.gold, 0.1);
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: JG.fire, c2: JG.yel, dur: 0.3 }); c.burst(b[0], b[1] - 0.3, [JG.yel, JG.fire], 6, { spd: 40, up: 20, life: 0.4 }); } });
}
jeangrey('w_jeangrey', false); jeangrey('w_jeangrey_x', true);

// ───────── 사루만 · 달콤한 목소리 / 오르상크의 불 ─────────
//   보통: 사루만의 입가에서 굽은 목소리 물결이 겹겹이 겨눈 자리로 흘러가고, 그 자리 땅에 보랏빛 소용돌이가 감겼다가 조여든다. 각성: 겨눈 자리 뒤로 네 뿔 달린 검은 탑이 화면 높이만큼 솟고, 꼭대기에서 내려온 번개가 땅을 때려 갈라진 틈으로 불기둥이 솟는다
var SR = { vio: '#b48ae8', pale: '#ece0ff', deep: '#3a2a5a', tower: '#14141c', towerL: '#3a3a48', fire: '#ff5a1a', yel: '#ffd06a' };
X.kind('sr_voice', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입가에서 흘러가는 굽은 목소리 물결
  var a = env(f, 0.1, 0.3), n = 5, i, D = p.len;
  frame(g, x, y - 12, p.a, function () { if (p.s < 0) g.scale(1, -1); g.lineWidth = 2.4;
    for (i = 0; i < n; i++) { var q = (f * 2 + i / n) % 1, d = q * D, r = 6 + q * 16; g.strokeStyle = i % 2 ? SR.vio : SR.pale; g.globalAlpha = a * (1 - q * 0.6); g.beginPath(); g.arc(d, 0, r, -0.7, 0.7); g.stroke(); } });
  g.globalAlpha = 1;
} });
X.kind('sr_swirl', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅의 보랏빛 소용돌이 → 조여든다
  var el = f * p.dur, a = env(f, 0.15, 0.3), tg = u01((el - p.tb) / 0.2), R = p.r * (1 - tg * 0.6), k = V.calmN ? 0 : time * (3 + tg * 8), i, j;
  g.strokeStyle = SR.vio; g.lineWidth = 3;
  for (i = 0; i < 4; i++) { g.globalAlpha = a; g.beginPath(); for (j = 0; j <= 14; j++) { var q = j / 14, t = i * TAU / 3 + q * 4.5 + k, r = R * q; g.lineTo(x + cos(t) * r, y + sin(t) * r * 0.45); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('sr_fire', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갈라진 틈으로 솟는 불기둥
  var h = sin(u01(f * 1.3) * PI), sw = V.calmN ? 0 : sin(time * 26), i;
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var t = i * TAU / 7 + 0.2, d = 8 + hs(i, 3) * 24; frame(g, x + cos(t) * d, y + sin(t) * d * 0.45, 0, function () { var H = (34 + hs(i, 5) * 22) * h; tongue(g, H, 7, '#8a1a08', 0.9, sw * 4); tongue(g, H * 0.85, 5.5, SR.fire, 1, sw * 3); tongue(g, H * 0.5, 3, SR.yel, 1, 0); }); }
  g.globalAlpha = 1;
} });
X.kind('sr_tower', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 오르상크: 화면 높이만큼 솟는 검은 탑과 꼭대기의 네 뿔 → 가라앉는다
  var el = f * p.dur, up = out(u01(el / 0.3)) * (1 - u01((el - p.tb - 0.55) / 0.35)), H = 84 * up, ty = y - 10, bx = x;
  if (H < 2) return; g.globalAlpha = 0.95; g.fillStyle = SR.tower; pg(g, [[bx - 16, ty], [bx - 11, ty - H], [bx + 11, ty - H], [bx + 16, ty]]); g.fill();
  g.fillStyle = SR.towerL; pg(g, [[bx - 12, ty], [bx - 8, ty - H], [bx - 4, ty - H], [bx - 6, ty]]); g.fill();
  [[-10, -18], [-4, -24], [4, -24], [10, -18]].forEach(function (h) { g.fillStyle = SR.tower; pg(g, [[bx + h[0] - 3.5, ty - H + 2], [bx + h[0] * 1.3, ty - H + h[1]], [bx + h[0] + 3.5, ty - H + 2]]); g.fill(); });
  for (var i = 0; i < 4; i++) g.fillRect(bx - 1, ty - H * (0.25 + i * 0.18), 2, 4), dot(g, bx, ty - H * (0.25 + i * 0.18) + 2, 1.4, SR.fire, 0.9);
  g.globalAlpha = 1;
} });
X.kind('sr_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 탑 꼭대기에서 땅으로 내리꽂히는 번개
  var a = f < 0.4 ? 1 : (1 - f) / 0.6, k = V.calmN ? 0 : Math.floor(f * 16), x0 = p.tx, y0 = p.ty, w, j;
  for (w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? '#ffffff' : SR.vio; g.lineWidth = w ? 1.6 : 5; g.beginPath(); g.moveTo(x0, y0);
    for (j = 1; j <= 7; j++) { var q = j / 7; g.lineTo(x0 + (x - x0) * q + (j < 7 ? (hs(j + k * 5, 3) - 0.5) * 16 : 0), y0 + (y - y0) * q); } g.stroke(); }
  g.globalAlpha = 1;
} });
function saruman(sid, big) {
  ult(sid, big, 'saruman', { col: SR.vio, pose: 'shake', snd: 'dark',
    mark: function (c, e) {
      c.fx('sr_voice', { x: c.ux, y: c.uy, a: Math.atan2(c.cy - c.uy, c.cx - c.ux), s: c.cx < c.ux - 0.01 ? -1 : 1, len: dist(c.ux, c.uy, c.cx, c.cy) * 16, dur: e.dur + 0.2 });
      c.fx('sr_swirl', { x: c.cx, y: c.cy + 0.2, r: 30, tb: e.dur, dur: e.dur + 0.6 }); if (big) c.fx('sr_tower', { x: c.cx, y: c.cy - 1.2, tb: e.dur, dur: e.dur + 0.95 });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'boom' : 'curse').shake(big ? 0.4 : 0.22).stop(big ? 0.07 : 0.04).light(x, y, 56, big ? SR.fire : SR.vio, 0.75, 0.5);
      if (big) { c.fx('sr_bolt', { x: x, y: y, tx: x * 16 + 8, ty: (y - 1.2) * 16 + 4 - 10 - 84, dur: 0.35 }); c.fx('crack', { x: x, y: y + 0.3, r: 40, c: '#2a1a10', dur: 1.3 }); c.at(0.08, function () { c.fx('sr_fire', { x: x, y: y + 0.3, lean: c.lite, dur: 0.9 }); }); c.flash(SR.yel, 0.08); for (var i = 0; i < (c.lite ? 3 : 6); i++) { var t = i * TAU / 6; c.burst(x + cos(t) * 1.2, y + sin(t) * 0.6, [SR.yel, SR.fire, '#3a1a0a'], 4, { spd: 30, up: 90, grav: 120, life: 0.6 }); } }
      else c.burst(x, y - 0.3, [SR.pale, SR.vio], 12, { spd: 50, up: 20, life: 0.5 }).fx('shock', { x: x, y: y, r: 36, c: SR.vio, c2: SR.pale, w: 2, dur: 0.45 });
    } });
}
saruman('w_saruman', false); saruman('w_saruman_x', true);
})();
