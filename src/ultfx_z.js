// 명품 필살기 (z): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   웬즈데이 · 타마요 · 하이터 · 리커버리 걸 · 이에이리 쇼코 · 맨티스 · 덴데 · 이설화 · 민병구 · 팅커벨. 회복은 사람마다 다른 장면으로, 아군과 회복 숫자를 덮지 않게 옅게 · 0.8초 안에 비킨다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
// 매끈한 닫힌 곡선: 점들 사이를 굽은 선으로 잇는다 (네모난 꺾임을 피한다)
function cv(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }
// 세 단계 명암: 어두운 바탕 · 가운데 · 밝은 속을 크기를 줄여 겹친다
function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }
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

// ───────── 웬즈데이 아담스 · 손의 장난 / 네버모어 ─────────
//   보통: 손목만 있는 하얀 손이 다섯 손가락으로 땅을 달려 적마다 올라타 묶고, 둘째 박자에 무표정한 초록빛 독 방울이 흩뿌려진다. 각성: 까마귀 떼가 검은 그림자로 적들 위를 맴돈다
var WD = { hand: ['#8a8478', '#e8e2d6', '#fffaf0'], cuff: '#2a2a30', poison: '#6ad84a', poisonD: '#1a4a1a', crow: '#0c0a10', crowL: '#3a3048' };
function hand(g, run, a) {      // 다섯 손가락으로 달리는 손 (앞이 +x)
  g.globalAlpha = a; g.strokeStyle = WD.hand[0]; g.lineCap = 'round';
  for (var i = 0; i < 5; i++) { var bx = -3 + i * 2.6, ph = run + i * 1.3, kx = bx + 3 + sin(ph) * 2, ky = 3 - abs(cos(ph)) * 3; g.lineWidth = i ? 2.2 : 2.6; g.beginPath(); g.moveTo(bx, -1); g.quadraticCurveTo(bx + 2, -5, kx, ky); g.stroke(); }
  g.lineCap = 'butt'; g.fillStyle = WD.hand[1]; cv(g, [[-6, -2], [-3, -6], [8, -6], [10, -2], [6, 1], [-4, 1]]); g.fill(); g.fillStyle = WD.hand[2]; cv(g, [[-3, -5], [6, -5], [5, -3], [-2, -3]]); g.fill();
  g.fillStyle = WD.cuff; cv(g, [[-9, -5], [-5, -6], [-5, 1], [-9, 0]]); g.fill();
}
X.kind('wd_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 맞은 이에게 달려가 올라타는 손
  var t = follow(V, p), q = out(u01(f / 0.55)), a = f < 0.8 ? 1 : (1 - f) / 0.2, bx = x + (t[0] - x) * q, by = y + 2 + (t[1] - y) * q - (q >= 1 ? 14 : 0), run = V.calmN ? 0 : f * 40;
  frame(g, bx, by, 0, function () { g.scale((t[0] < x ? -1 : 1) * 1.5, 1.5); hand(g, q < 1 ? run : 0, a); });
  if (q >= 1) { g.globalAlpha = a * 0.8; g.strokeStyle = WD.cuff; g.lineWidth = 1.4; g.beginPath(); g.ellipse(t[0], t[1] - 6, 8, 3, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('wd_crows', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적들 위를 맴도는 까마귀 떼
  var n = p.lean ? 5 : 9, a = f < 0.75 ? 1 : (1 - f) / 0.25, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + f * 5 * (i % 2 ? 1 : -1), r = 30 + hs(i, 3) * 20, bx = x + cos(t) * r, by = y - 30 + sin(t) * r * 0.3 - hs(i, 5) * 10, fl = V.calmN ? 0.5 : sin(f * 50 + i * 2);
    frame(g, bx, by, 0, function () { g.scale(cos(t + PI / 2) < 0 ? -1.4 : 1.4, 1.4); g.globalAlpha = a; g.fillStyle = WD.crow; cv(g, [[8, -1], [3, -3], [-4, -2], [-10, 1], [-4, 2], [4, 2]]); g.fill();
      g.fillStyle = WD.crowL; cv(g, [[2, -2], [-3, -12 * fl], [-11, -9 * fl], [-4, -1]]); g.fill(); g.fillStyle = WD.crow; cv(g, [[3, -2], [0, -14 * fl], [-8, -12 * fl], [-2, -1]]); g.fill(); dot(g, 6, -1.6, 0.7, '#c8a8ff', a); }); }
  g.globalAlpha = 1;
} });
function wednesday(sid, big) {
  ult(sid, big, 'wednesday', { col: WD.poison, pose: 'back', snd: 'dark',
    beat: function (c, i, last) {
      if (!last) { (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) c.fx('wd_hand', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], dur: 1 }); }); c.sfx('step'); if (big) c.fx('wd_crows', { x: c.cx, y: c.cy, lean: c.lite, dur: 1.4 }); return; }
      c.hits(function (x, y) { c.burst(x, y - 0.6, [WD.poison, WD.poisonD, '#d8ffc8'], 6, { spd: 30, up: 30, grav: 120, life: 0.6, size: 2.2 }); }, 8); c.sfx('poison').shake(0.16).light(c.cx, c.cy, 50, WD.poison, 0.5, 0.4);
    } });
}
wednesday('w_wednesday', false); wednesday('w_wednesday_x', true);

// ───────── 타마요 · 꽃향기 처방 / 오래 지은 약 ─────────
//   보통: 발치의 작은 향로에서 분홍 연기가 굽이쳐 올라, 아군마다 빛깔이 다른 꽃잎 하나씩으로 흘러가 내려앉는다. 각성: 머리 위에 붉은 동백 한 송이가 옅게 피었다가 꽃잎이 흩어져 아군에게 간다
var TM = { burner: ['#3a2a24', '#7a5a44', '#c89a6a'], smoke: '#f4b8d0', flow: ['#ff7aa8', '#ffd06a', '#7ad8ff', '#b88aff'], cam: ['#6a0a1a', '#c81a3a', '#ff8aa8'] };
X.kind('tm_burner', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 발치의 향로와 굽이쳐 오르는 분홍 연기
  var a = f < 0.7 ? 1 : (1 - f) / 0.3, k = V.calmN ? 0 : f * 8, i, bx = x + p.s * 9;
  tone3(g, a, TM.burner, function (s) { g.beginPath(); g.ellipse(bx, y - 2, 5 * s, 3.4 * s, 0, 0, TAU); }); g.fillStyle = TM.burner[1]; g.fillRect(bx - 4, y - 1, 1.4, 3); g.fillRect(bx + 2.6, y - 1, 1.4, 3);
  g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.6 - i * 0.15); g.strokeStyle = TM.smoke; g.lineWidth = 3 - i * 0.6; g.beginPath(); g.moveTo(bx, y - 5);
    for (var j = 1; j <= 8; j++) { var q = j / 8 * out(f * 2); g.lineTo(bx + sin(q * 6 + k + i * 2) * 6 * q, y - 5 - q * 34); } g.stroke(); } g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('tm_petal', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 연기를 타고 흘러가 아군에게 내려앉는 꽃잎 하나
  var t = follow(V, p), q = out(u01(f / 0.6)), a = f < 0.6 ? 1 : (1 - f) / 0.4, sx = p.ox, sy = p.oy - 34, mx = (sx + t[0]) / 2, my = Math.min(sy, t[1]) - 22, bx = (1 - q) * (1 - q) * sx + 2 * q * (1 - q) * mx + q * q * t[0], by = (1 - q) * (1 - q) * sy + 2 * q * (1 - q) * my + q * q * (t[1] - 20);
  frame(g, bx, by, f * 6 + p.c4, function () { g.globalAlpha = a; g.scale(1.6, 1.6); g.fillStyle = TM.flow[p.c4 % 4]; petal(g, 9, 4); g.fill(); g.fillStyle = '#ffffff'; g.globalAlpha = a * 0.6; petal(g, 5, 1.6); g.fill(); });
  g.globalAlpha = 1;
} });
X.kind('tm_camellia', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위에 옅게 피는 붉은 동백
  var up = out(f * 3), a = (f < 0.5 ? 1 : (1 - f) / 0.5) * 0.7, i;
  frame(g, x, y - 34, f * 0.6, function () { g.scale(up, up); for (i = 0; i < 5; i++) frame(g, 0, 0, i * TAU / 5, function () { tone3(g, a, TM.cam, function (s) { petal(g, 14 * s, 8 * s); }); }); dot(g, 0, 0, 3.6, '#ffe06a', a); });
  g.globalAlpha = 1;
} });
function tamayo(sid, big) {
  ult(sid, big, 'tamayo', { col: TM.smoke, pose: 'rise', snd: 'heal',
    beat: function (c) {
      var s = c.dx < -0.01 ? -1 : 1, ox = c.ux * 16 + 8 + s * 9, oy = c.uy * 16 + 4; c.fx('tm_burner', { x: c.ux, y: c.uy, s: s, dur: 1.2 }); c.sfx('heal'); if (big) c.fx('tm_camellia', { x: c.ux, y: c.uy, dur: 0.9 });
      (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('tm_petal', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, c4: j, dur: 0.9 }); });
    } });
}
tamayo('w_tamayo', false); tamayo('w_tamayo_x', true);

// ───────── 하이터 · 여신의 축복 / 착한 척의 끝 ─────────
//   보통: 술잔을 땅에 내려놓고 두 손을 모으면, 등 뒤로 두 팔을 벌린 여신의 옅은 모습이 스쳐 지나고 금빛 깃털이 아군 위로 한 장씩 내려앉는다. 각성: 여신의 날개까지 보이고, 아군 발밑에 금빛 테가 잠깐 돈다
var HT = { cup: ['#5a3a1a', '#c89a4a', '#ffe8a0'], wine: '#8a1a3a', god: '#fff6d8', godE: '#e8c870', feather: ['#c8a040', '#ffe8a0', '#ffffff'] };
X.kind('ht_cup', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려놓은 술잔
  var a = f < 0.8 ? 1 : (1 - f) / 0.2, bx = x + p.s * 10;
  tone3(g, a, HT.cup, function (s) { g.beginPath(); g.moveTo(bx - 4 * s, y - 10); g.quadraticCurveTo(bx, y - 2 - 2 * s, bx + 4 * s, y - 10); g.closePath(); }); g.fillStyle = HT.cup[1]; g.fillRect(bx - 0.6, y - 5, 1.2, 4); g.fillRect(bx - 3, y - 1, 6, 1.4);
  g.fillStyle = HT.wine; g.beginPath(); g.ellipse(bx, y - 9.6, 3.4, 0.9, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
} });
X.kind('ht_goddess', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤로 스쳐 가는 여신의 옅은 모습: 두 팔을 벌린 긴 옷자락 (각성은 날개)
  var up = out(f * 3), a = (f < 0.35 ? f / 0.35 : 1 - (f - 0.35) / 0.65) * 0.42;
  frame(g, x, y - 4 - up * 10, 0, function () { g.scale(2.1, 2.1); g.globalAlpha = a;
    if (p.m) { g.fillStyle = HT.godE; for (var s = -1; s <= 1; s += 2) cv(g, [[0, -26], [s * 18, -40], [s * 34, -36], [s * 30, -24], [s * 22, -18], [s * 6, -20]]), g.fill(); }
    g.fillStyle = HT.god; cv(g, [[0, -42], [5, -38], [4, -32], [16, -30], [26, -36], [24, -30], [8, -24], [12, 0], [-12, 0], [-8, -24], [-24, -30], [-26, -36], [-16, -30], [-4, -32], [-5, -38]]); g.fill();
    g.strokeStyle = HT.godE; g.lineWidth = 0.8; g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('ht_feather', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 흔들리며 내려앉는 금빛 깃털
  var t = follow(V, p), q = out(u01(f / 0.6)), a = f < 0.6 ? 1 : (1 - f) / 0.4, sw = V.calmN ? 0 : sin(f * 12 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 44 + q * 18, sw * 0.08 - 0.5, function () { g.scale(1.5, 1.5); tone3(g, a, HT.feather, function (s) { petal(g, 13 * s, 3.2 * s); }); g.strokeStyle = HT.feather[0]; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, 2); g.lineTo(0, -12); g.stroke(); });
  if (p.m && q >= 1) { g.globalAlpha = a * 0.6; g.strokeStyle = HT.godE; g.lineWidth = 1.2; g.beginPath(); g.ellipse(t[0], t[1] + 4, 9, 3, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
function heiter(sid, big) {
  ult(sid, big, 'heiter', { col: HT.godE, pose: 'sink', snd: 'holy',
    beat: function (c) {
      var s = c.dx < -0.01 ? -1 : 1; c.fx('ht_cup', { x: c.ux, y: c.uy, s: s, dur: 1.4 }); c.fx('ht_goddess', { x: c.ux, y: c.uy, m: big ? 1 : 0, dur: 0.85 }); c.sfx('heal').light(c.ux, c.uy - 2, 60, HT.god, 0.6, 0.8);
      (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.at(j * 0.04, function () { c.fx('ht_feather', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, m: big ? 1 : 0, dur: 0.8 }); }); });
    } });
}
heiter('w_heiter', false); heiter('w_heiter_x', true);

// ───────── 리커버리 걸 · 할머니 뽀뽀 / 보건실은 열려 있다 ─────────
//   보통: 가장 다친 아군의 볼 위로 커다란 분홍 입술 자국이 쪽 찍히고 작은 하트가 튀어 오르며, 다른 아군에게는 포장된 사탕이 하나씩 날아간다. 각성: 입술 자국이 두 번 찍히고 하트가 더 많다
var RG = { lip: ['#a8144a', '#ff4a8a', '#ffb8d4'], heart: '#ff6aa0', candy: ['#ff8ac8', '#7ad8ff', '#ffd06a', '#9aff9a'] };
function lips(g, a) { tone3(g, a, RG.lip, function (s) { g.beginPath(); g.moveTo(-10 * s, 0); g.quadraticCurveTo(-6 * s, -6 * s, -2 * s, -4 * s); g.quadraticCurveTo(0, -2.4 * s, 2 * s, -4 * s); g.quadraticCurveTo(6 * s, -6 * s, 10 * s, 0); g.quadraticCurveTo(0, 8 * s, -10 * s, 0); }); g.strokeStyle = RG.lip[0]; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(0, 2, 9, 0); g.stroke(); }
function heart(g, s) { g.beginPath(); g.moveTo(0, 2 * s); g.bezierCurveTo(-5 * s, -2 * s, -3 * s, -6 * s, 0, -3 * s); g.bezierCurveTo(3 * s, -6 * s, 5 * s, -2 * s, 0, 2 * s); g.fill(); }
X.kind('rg_kiss', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쪽: 커다란 입술 자국과 튀어 오르는 하트
  var t = follow(V, p), pop = f < 0.15 ? out(f / 0.15) * 1.3 : 1.3 - u01((f - 0.15) / 0.15) * 0.3, a = f < 0.65 ? 1 : (1 - f) / 0.35, i;
  frame(g, t[0] + 4, t[1] - 18, -0.2, function () { g.scale(pop * 1.3, pop * 1.3); lips(g, a); });
  for (i = 0; i < (p.m ? 6 : 4); i++) { var q = u01(f * 1.6 - i * 0.08), th = -PI / 2 + (i - 2) * 0.5; g.globalAlpha = a * (1 - q); g.fillStyle = RG.heart; frame(g, t[0] + cos(th) * q * 22, t[1] - 22 + sin(th) * q * 20, 0, function () { heart(g, 1.1); }); }
  g.globalAlpha = 1;
} });
X.kind('rg_candy', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가 닿는 포장 사탕
  var t = follow(V, p), q = out(u01(f / 0.5)), a = f < 0.6 ? 1 : (1 - f) / 0.4, bx = x + (t[0] - x) * q, by = y - 12 + (t[1] - 14 - y + 12) * q - sin(q * PI) * 20;
  frame(g, bx, by, f * 12, function () { g.globalAlpha = a; g.fillStyle = RG.candy[p.c4 % 4]; cv(g, [[-9, -3], [-5, 0], [-9, 3]]); g.fill(); cv(g, [[9, -3], [5, 0], [9, 3]]); g.fill(); g.beginPath(); g.arc(0, 0, 4, 0, TAU); g.fill(); dot(g, -1.3, -1.3, 1.2, '#ffffff', a); });
  g.globalAlpha = 1;
} });
function recoverygirl(sid, big) {
  ult(sid, big, 'recoverygirl', { col: RG.heart, pose: 'hop', snd: 'heal',
    beat: function (c) {
      var ids = (c.ids || []).slice(0, c.lite ? 4 : 8), lo = null, lv = 2; c.sfx('heal');
      ids.forEach(function (id) { var u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null, r = u ? u.hp / u.mhp : 1; if (lo == null || r < lv) { lo = id; lv = r; } });
      ids.forEach(function (id, j) { var q = c.pos(id); if (!q) return; if (id === lo) { c.fx('rg_kiss', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], m: big ? 1 : 0, dur: 0.85 }); if (big) c.at(0.25, function () { c.fx('rg_kiss', { x: q[0], y: q[1], tid: id, lx: q[0] + 0.3, ly: q[1], dur: 0.6 }); }); } else c.fx('rg_candy', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], c4: j, dur: 0.8 }); });
    } });
}
recoverygirl('w_recoverygirl', false); recoverygirl('w_recoverygirl_x', true);

// ───────── 이에이리 쇼코 · 반전술식 / 밤샘 진료 ─────────
//   보통: 두 손에 푸른 기운이 모이고, 아군마다 검은 상처 금이 벌어졌다가 흰 실땀이 한 땀씩 꿰매며 닫히고 빛으로 바랜다. 각성: 머리 위에 초승달이 뜨고, 꿰매는 땀이 더 많다
var SK2 = { hand: ['#7a8a9a', '#d8e4ee', '#ffffff'], glow: '#8ad8ff', scar: '#1a1424', stitch: '#ffffff', moon: ['#8a8a6a', '#e8e4b8', '#fffbe0'] };
X.kind('sk_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 모은 두 손과 푸른 기운
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, pul = V.calmN ? 0 : sin(f * 20) * 1.5;
  dot(g, x + p.s * 8, y - 12, 9 + pul, SK2.glow, a * 0.25); frame(g, x + p.s * 8, y - 12, 0, function () { for (var s = -1; s <= 1; s += 2) tone3(g, a, SK2.hand, function (k) { cv(g, [[s * 1, -6 * k], [s * 5 * k, -4 * k], [s * 5 * k, 3 * k], [s * 1, 5 * k]]); }); });
  if (p.m) frame(g, x - p.s * 6, y - 40, 0, function () { tone3(g, a * 0.85, SK2.moon, function (k) { g.beginPath(); g.arc(0, 0, 8 * k, -1.2, 1.9); g.arc(3 * k, -1 * k, 7 * k, 1.7, -1.0, true); g.closePath(); }); });
  g.globalAlpha = 1;
} });
X.kind('sk_stitch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군의 상처 금이 벌어졌다가 흰 실땀으로 꿰매져 닫힌다
  var t = follow(V, p), op = 1 - u01((f - 0.15) / 0.45), n = p.m ? 6 : 4, a = f < 0.7 ? 1 : (1 - f) / 0.3, cx = t[0], cy = t[1] - 10, i;
  frame(g, cx, cy, -0.6, function () { g.globalAlpha = a * 0.85; g.fillStyle = SK2.scar; cv(g, [[-10, 0], [0, -3 * op], [10, 0], [0, 3 * op]]); g.fill();
    g.strokeStyle = SK2.stitch; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < n; i++) { if (u01((f - 0.15) / 0.45) * n < i) break; var sx = -8 + i * 16 / (n - 1); g.moveTo(sx - 2, -3); g.lineTo(sx + 2, 3); } g.stroke();
    if (op <= 0) { g.globalAlpha = a * 0.7; g.fillStyle = SK2.glow; cv(g, [[-12, 0], [0, -4], [12, 0], [0, 4]]); g.fill(); } });
  g.globalAlpha = 1;
} });
function shoko(sid, big) {
  ult(sid, big, 'shoko', { col: SK2.glow, pose: 'sink', snd: 'heal',
    beat: function (c) {
      var s = c.dx < -0.01 ? -1 : 1; c.fx('sk_hands', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.2 }); c.sfx('heal').light(c.ux, c.uy - 1, 40, SK2.glow, 0.5, 0.8);
      (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.at(0.05 * j, function () { c.fx('sk_stitch', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], m: big ? 1 : 0, dur: 0.8 }); }); });
    } });
}
shoko('w_shoko', false); shoko('w_shoko_x', true);
// ───────── 맨티스 · 잠들어 / 다 같이 꾹 ─────────
//   보통: 머리 위의 두 더듬이 끝이 빛나고, 손을 뻗은 쪽으로 연둣빛 잔물결이 번진다. 적 위에는 졸린 나선이 돌고, 둘레 아군에게는 작은 잎이 살며시 내려앉는다. 각성: 물결이 두 번 번지고 나선이 더 크다
var MT = { ant: '#2a3a2a', tip: ['#5aa84a', '#b8ff8a', '#f4ffe0'], wave: '#c8ff9a', sleep: '#c8b8ff', leaf: ['#3a8a3a', '#8ad86a', '#e0ffc8'] };
X.kind('mt_ant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위의 두 더듬이와 빛나는 끝
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, sw = V.calmN ? 0 : sin(f * 14) * 2;
  for (var s = -1; s <= 1; s += 2) { var ex = x + s * 7 + sw * s, ey = y - 34; g.globalAlpha = a; g.strokeStyle = MT.ant; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x + s * 2, y - 22); g.quadraticCurveTo(x + s * 2, y - 32, ex, ey); g.stroke();
    tone3(g, a, MT.tip, function (k) { g.beginPath(); g.arc(ex, ey, 3.2 * k, 0, TAU); }); dot(g, ex, ey, 7, MT.tip[1], a * 0.25); }
  g.globalAlpha = 1;
} });
X.kind('mt_wave', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 손 뻗은 쪽으로 번지는 연둣빛 잔물결
  var i; g.strokeStyle = MT.wave; g.lineWidth = 1.6;
  for (i = 0; i < 3; i++) { var q = u01(f * 1.4 - i * 0.15), r = p.r * q; if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * 0.7; g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mt_zz', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 적 위에 도는 졸린 나선
  var t = follow(V, p), a = f < 0.7 ? 1 : (1 - f) / 0.3, k = V.calmN ? 0 : f * 6, j;
  g.globalAlpha = a; g.strokeStyle = MT.sleep; g.lineWidth = 1.6; g.beginPath(); for (j = 0; j <= 20; j++) { var u = j / 20, th = u * 3 * PI + k, r = 1 + u * 7 * p.sz; g.lineTo(t[0] + cos(th) * r, t[1] - 24 - u * 4 + sin(th) * r * 0.6); } g.stroke(); g.globalAlpha = 1;
} });
X.kind('mt_leaf', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 살며시 내려앉는 잎
  var t = follow(V, p), q = out(u01(f / 0.6)), a = f < 0.55 ? 1 : (1 - f) / 0.45, sw = V.calmN ? 0 : sin(f * 10 + p.c4) * 5;
  frame(g, t[0] + sw, t[1] - 36 + q * 18, sw * 0.1 + 0.6, function () { g.scale(1.4, 1.4); tone3(g, a, MT.leaf, function (k) { petal(g, 10 * k, 4 * k); }); });
  g.globalAlpha = 1;
} });
function mantis(sid, big) {
  ult(sid, big, 'mantis', { col: MT.wave, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var me = c.u && c.u.side; c.fx('mt_ant', { x: c.ux, y: c.uy, dur: 1.1 }); c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, r: big ? 60 : 46, dur: 0.9 }); if (big) c.at(0.25, function () { c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, r: 60, dur: 0.8 }); }); c.sfx('heal');
      (c.ids || []).slice(0, 10).forEach(function (id, j) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (!q) return;
        if (u && u.side !== me) c.fx('mt_zz', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sz: big ? 1.4 : 1, dur: 1 }); else c.fx('mt_leaf', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 0.8 }); });
    } });
}
mantis('w_mantis', false); mantis('w_mantis_x', true);

// ───────── 덴데 · 두 손의 빛 / 신전의 빛 ─────────
//   보통: 내민 두 초록 손바닥 사이에 따뜻한 빛 덩이가 모였다가, 땅을 타고 낮게 흘러가는 금빛 물결이 되어 아군마다 발밑으로 스민다. 각성: 물결이 둘로 갈라져 두 번 흐르고, 손의 빛이 더 크다
var DE = { hand: ['#2a6a2a', '#5ab84a', '#a8f08a'], warm: ['#e89a2a', '#ffd06a', '#fff6d0'], flow: '#ffe08a' };
X.kind('de_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내민 두 손바닥과 그 사이의 빛 덩이
  var up = out(f * 4), a = f < 0.6 ? 1 : (1 - f) / 0.4, cx = x + p.s * 12, cy = y - 12, R = 6 * up * p.sz;
  for (var s = -1; s <= 1; s += 2) frame(g, cx, cy + s * 6, 0, function () { g.scale(p.s, s); tone3(g, a, DE.hand, function (k) { cv(g, [[-6 * k, 0], [-2 * k, -4 * k], [5 * k, -5 * k], [7 * k, -2 * k], [3 * k, 1 * k]]); }); });
  dot(g, cx + p.s * 4, cy, R * 2, DE.warm[1], a * 0.3); tone3(g, a, DE.warm, function (k) { g.beginPath(); g.arc(cx + p.s * 4, cy, R * k, 0, TAU); }); g.globalAlpha = 1;
} });
X.kind('de_flow', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅을 타고 낮게 흘러가 아군 발밑으로 스미는 금빛 물결
  var t = follow(V, p), q = out(u01(f / 0.5)), a = f < 0.55 ? 0.85 : (1 - f) / 0.45 * 0.85, sx = p.ox, sy = p.oy, j, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 1 : 0.4); g.strokeStyle = w ? DE.warm[2] : DE.flow; g.lineWidth = w ? 1.4 : 5; g.lineCap = 'round'; g.beginPath();
    for (j = 0; j <= 12; j++) { var u = j / 12 * q; g.lineTo(sx + (t[0] - sx) * u + sin(u * 9 + f * 10 + p.c4) * 3, sy + (t[1] + 4 - sy) * u); } g.stroke(); }
  if (q >= 1) { g.globalAlpha = a; g.strokeStyle = DE.flow; g.lineWidth = 1.4; g.beginPath(); g.ellipse(t[0], t[1] + 4, 8 * (1 + (f - 0.5)), 3, 0, 0, TAU); g.stroke(); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function dende(sid, big) {
  ult(sid, big, 'dende', { col: DE.warm[1], pose: 'sink', snd: 'heal',
    beat: function (c) {
      var s = c.dx < -0.01 ? -1 : 1, ox = c.ux * 16 + 8 + s * 14, oy = c.uy * 16 + 8; c.fx('de_hands', { x: c.ux, y: c.uy, s: s, sz: big ? 1.5 : 1.1, dur: 1 }); c.sfx('heal').light(c.ux, c.uy, 46, DE.warm[1], 0.55, 0.7);
      (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (!q) return; c.at(0.12, function () { c.fx('de_flow', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, c4: j, dur: 0.85 }); }); if (big) c.at(0.32, function () { c.fx('de_flow', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, c4: j + 3, dur: 0.7 }); }); });
    } });
}
dende('w_dende', false); dende('w_dende_x', true);

// ───────── 이설화 · 해독제 한 병 / 독을 아는 의사 ─────────
//   보통: 손에 든 약병의 마개가 퐁 튀어 오르고, 초록 약물이 병 입에서 방울방울 솟아 아군마다 포물선을 그리며 날아가 톡 떨어진다. 각성: 그 전에 아군 몸에서 보랏빛 독 연기가 빠져나와 병 속으로 빨려 든다
var SH2 = { glass: ['#5a7a8a', '#c8e8f0', '#ffffff'], cork: '#a87a4a', med: ['#1a8a4a', '#5ae88a', '#d8ffe0'], poison: '#9a5ad8' };
X.kind('sh_bottle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손에 든 약병과 퐁 튀는 마개
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, bx = x + p.s * 9, by = y - 12, pop = u01(f / 0.3);
  frame(g, bx, by, p.s * 0.3, function () { g.scale(1.3, 1.3); tone3(g, a, SH2.glass, function (k) { cv(g, [[-4 * k, 6 * k], [4 * k, 6 * k], [5 * k, 0], [2 * k, -3 * k], [2 * k, -7 * k], [-2 * k, -7 * k], [-2 * k, -3 * k], [-5 * k, 0]]); });
    g.globalAlpha = a; g.fillStyle = SH2.med[1]; cv(g, [[-3.6, 5], [3.6, 5], [4, 1], [-4, 1]]); g.fill();
    frame(g, 0, -8 - pop * 14, pop * 5, function () { g.fillStyle = SH2.cork; cv(g, [[-2, -2], [2, -2], [1.6, 2], [-1.6, 2]]); g.fill(); }); });
  g.globalAlpha = 1;
} });
X.kind('sh_drop', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 병 입에서 솟아 포물선으로 날아가 아군에게 떨어지는 약 방울
  var t = follow(V, p), q = u01(f / 0.6), a = f < 0.65 ? 1 : (1 - f) / 0.35, sx = p.ox, sy = p.oy, bx = sx + (t[0] - sx) * q, by = sy + (t[1] - 14 - sy) * q - sin(q * PI) * 28;
  if (q < 1) frame(g, bx, by, 0, function () { g.scale(1.3, 1.3); tone3(g, a, SH2.med, function (k) { g.beginPath(); g.moveTo(0, -4 * k); g.quadraticCurveTo(3.4 * k, 0, 0, 3 * k); g.quadraticCurveTo(-3.4 * k, 0, 0, -4 * k); }); });
  else { var r = u01((f - 0.6) / 0.25); g.globalAlpha = a; g.strokeStyle = SH2.med[1]; g.lineWidth = 1.4; g.beginPath(); g.ellipse(t[0], t[1] - 10, 4 + r * 8, (4 + r * 8) * 0.4, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('sh_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 몸에서 빠져나와 병 속으로 빨려 드는 보랏빛 독 연기
  var t = follow(V, p), q = out(f), a = (1 - f) * 0.8, j; g.globalAlpha = a; g.strokeStyle = SH2.poison; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
  for (j = 0; j <= 10; j++) { var u = j / 10, v = Math.min(1, u * 0.5 + q * 0.7); g.lineTo(t[0] + (p.ox - t[0]) * v + sin(u * 8 + f * 10) * 4, t[1] - 12 + (p.oy - t[1] + 12) * v); } g.stroke(); g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function seolhwa(sid, big) {
  ult(sid, big, 'seolhwa', { col: SH2.med[1], pose: 'rise', snd: 'heal',
    beat: function (c) {
      var s = c.dx < -0.01 ? -1 : 1, ox = c.ux * 16 + 8 + s * 9, oy = c.uy * 16 + 4 - 22, ids = (c.ids || []).slice(0, c.lite ? 4 : 8), D = big ? 0.35 : 0.12;
      c.fx('sh_bottle', { x: c.ux, y: c.uy, s: s, dur: D + 1 }); c.sfx('flip');
      ids.forEach(function (id, j) { var q = c.pos(id); if (!q) return; if (big) c.fx('sh_smoke', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, dur: 0.4 }); c.at(D + j * 0.04, function () { c.fx('sh_drop', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy - 6, dur: 0.8 }); }); });
      c.at(D, function () { c.sfx('heal'); });
    } });
}
seolhwa('w_seolhwa', false); seolhwa('w_seolhwa_x', true);

// ───────── 민병구 · 치유의 빛 / 공격대는 내가 지킨다 ─────────
//   보통: 공격대 한가운데에서 두 팔을 펴면, 그에게서 아군마다 가는 초록 빛줄이 그물처럼 이어지고, 줄 끝의 아군 머리 위로 십자 빛이 하나씩 떠오른다. 각성: 아군마다 육각 무늬의 옅은 방패가 잠깐 비친다
var BG = { line: '#7aff9a', lineL: '#e0ffe8', plus: ['#1a8a3a', '#5ae87a', '#e8ffe8'], hex: '#9ad8ff' };
X.kind('bg_net', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 그에게서 아군마다 이어지는 빛줄 그물 · 줄 끝의 십자 빛 · (각성) 육각 방패
  var q = out(u01(f / 0.3)), a = f < 0.55 ? 1 : (1 - f) / 0.45, T = p.T, i, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 0.9 : 0.35); g.strokeStyle = w ? BG.lineL : BG.line; g.lineWidth = w ? 1 : 3.4; g.beginPath();
    for (i = 0; i < T.length; i++) { var u = V.vu && V.vu[T[i][2]], tx = u ? u.x * 16 + 8 : T[i][0] * 16 + 8, ty = (u ? u.y * 16 + 4 : T[i][1] * 16 + 4) - 8; g.moveTo(x, y - 10); g.lineTo(x + (tx - x) * q, y - 10 + (ty - y + 10) * q);
      if (i) { var v = V.vu && V.vu[T[i - 1][2]], px = v ? v.x * 16 + 8 : T[i - 1][0] * 16 + 8, py = (v ? v.y * 16 + 4 : T[i - 1][1] * 16 + 4) - 8; if (q >= 1) { g.moveTo(px, py); g.lineTo(tx, ty); } } } g.stroke(); }
  if (q >= 1) for (i = 0; i < T.length; i++) { var uu = V.vu && V.vu[T[i][2]], cx = uu ? uu.x * 16 + 8 : T[i][0] * 16 + 8, cy = (uu ? uu.y * 16 + 4 : T[i][1] * 16 + 4) - 26 - u01((f - 0.3) / 0.5) * 8;
    frame(g, cx, cy, 0, function () { g.scale(1.5, 1.5); tone3(g, a, BG.plus, function (k) { cv(g, [[-1.6 * k, -6 * k], [1.6 * k, -6 * k], [1.6 * k, -1.6 * k], [6 * k, -1.6 * k], [6 * k, 1.6 * k], [1.6 * k, 1.6 * k], [1.6 * k, 6 * k], [-1.6 * k, 6 * k], [-1.6 * k, 1.6 * k], [-6 * k, 1.6 * k], [-6 * k, -1.6 * k], [-1.6 * k, -1.6 * k]]); }); });
    if (p.m) { g.globalAlpha = a * 0.5; g.strokeStyle = BG.hex; g.lineWidth = 1.2; g.beginPath(); for (w = 0; w <= 6; w++) g.lineTo(cx + cos(w * PI / 3) * 11, cy + 20 + sin(w * PI / 3) * 11); g.stroke(); } }
  g.globalAlpha = 1;
} });
function byunggu(sid, big) {
  ult(sid, big, 'byunggu', { col: BG.line, pose: 'rise', snd: 'heal',
    beat: function (c) {
      var T = []; (c.ids || []).slice(0, c.lite ? 5 : 9).forEach(function (id) { var q = c.pos(id); if (q) T.push([q[0], q[1], id]); });
      c.sfx('heal').light(c.ux, c.uy - 1, 50, BG.line, 0.55, 0.7); if (T.length) c.fx('bg_net', { x: c.ux, y: c.uy, T: T, m: big ? 1 : 0, dur: 0.9 });
    } });
}
byunggu('w_byunggu', false); byunggu('w_byunggu_x', true);

// ───────── 팅커벨 · 요정 가루 / 믿으면 난다 ─────────
//   보통: 날개 달린 작은 요정이 적들 사이를 구불구불 누비며 금빛 가루 꼬리를 남기고, 지나간 적마다 반짝이며 맞는다. 각성: 가루가 소용돌이로 피어올라 하늘로 흩어지고 요정은 자리를 옮긴다
var TK = { glow: '#fff0a0', dust: ['#ffd04a', '#fff6c0', '#ffffff'], wing: '#c8f0ff', body: '#7ad86a' };
X.kind('tk_fairy', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적들 사이를 누비는 요정과 금빛 가루 꼬리
  var P = p.P, N = P.length - 1, q = u01(f / 0.85) * N, i = Math.min(N - 1, Math.floor(q)), z = q - i, a = f < 0.88 ? 1 : (1 - f) / 0.12, fl = V.calmN ? 0.6 : sin(f * 90);
  function at(u) { var j = Math.min(N - 1, Math.floor(u)), w = u - j; return [P[j][0] + (P[j + 1][0] - P[j][0]) * w, P[j][1] + (P[j + 1][1] - P[j][1]) * w - sin(w * PI) * 10]; }
  var h = at(q), k;
  g.globalAlpha = a; g.fillStyle = TK.dust[0]; g.beginPath(); for (k = 1; k < 14; k++) { var b = at(max(0, q - k * 0.08)); g.moveTo(b[0] + 3, b[1]); g.arc(b[0] + sin(k * 3) * 3, b[1] + cos(k * 2) * 3, 3.2 - k * 0.18, 0, TAU); } g.fill();
  dot(g, h[0], h[1], 14, TK.glow, a * 0.35); frame(g, h[0], h[1], 0, function () { g.scale(1.8, 1.8); g.globalAlpha = a; g.fillStyle = TK.wing; cv(g, [[0, -1], [-5, -7 - fl * 2], [-8, -3], [-1, 1]]); g.fill(); cv(g, [[0, -1], [5, -7 - fl * 2], [8, -3], [1, 1]]); g.fill();
    g.fillStyle = TK.body; cv(g, [[-1.4, -2], [1.4, -2], [1, 4], [-1, 4]]); g.fill(); dot(g, 0, -3.4, 1.6, '#ffe0c0', a); dot(g, 0, -4.6, 1.4, TK.glow, a); });
  g.globalAlpha = 1;
} });
X.kind('tk_spiral', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소용돌이로 피어올라 하늘로 흩어지는 가루
  var a = 1 - f, n = p.lean ? 14 : 26, i; g.globalAlpha = a; g.fillStyle = TK.dust[1]; g.beginPath();
  for (i = 0; i < n; i++) { var u = u01(f * 1.3 - i / n * 0.3), th = u * 9 + i, r = 6 + u * 18; g.moveTo(x + cos(th) * r + 1.6, y - 8 - u * 50 + sin(th) * r * 0.3); g.arc(x + cos(th) * r, y - 8 - u * 50 + sin(th) * r * 0.3, 1.6, 0, TAU); } g.fill(); g.globalAlpha = 1;
} });
function tinker(sid, big) {
  ult(sid, big, 'tinker', { col: TK.glow, pose: 'rise', snd: 'star',
    combo: { beats: [0.35, 0.6, 0.85], w: [1, 1, 1.3], k: big ? 1.17 : 1.2 },
    cast: function (c, B, L) {
      var P = [[c.ux * 16 + 8, c.uy * 16 - 6]], T = c.tiles || []; T.slice(0, 4).forEach(function (t, j) { P.push([t[0] * 16 + 8 + (j % 2 ? 6 : -6), t[1] * 16 - 2 + (j % 2 ? -8 : 4)]); }); if (P.length < 2) P.push([c.cx * 16 + 8, c.cy * 16]);
      P.push([P[P.length - 1][0] + 14, P[P.length - 1][1] - 16]); c.fx('tk_fairy', { x: c.ux, y: c.uy, P: P, dur: B[L] + 0.25 });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, TK.dust, last ? 6 : 3, { spd: 40, up: 30, grav: 40, life: 0.5, size: 1.6 }); }, 8); c.sfx(last ? 'starFall' : 'star').shake(last ? 0.2 : 0.08);
      if (last && big) c.fx('tk_spiral', { x: c.ux, y: c.uy, lean: c.lite, dur: 1 });
    } });
}
tinker('w_tinker', false); tinker('w_tinker_x', true);
})();
