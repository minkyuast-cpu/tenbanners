// 명품 필살기 (y): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 실루엣이 하나씩: 로빈 후드 = 떡갈나무 활과 갈라지는 화살, 오리히메 = 주황 방패와 여섯 꽃잎, 윈리 = 맞춰지는 강철 팔,
//   구미호 = 아홉 꼬리와 구슬, 프랑키 = 날아가는 쇠주먹, 버기 = 조각난 몸과 큰 폭탄, 브룩 = 바이올린 켜는 뼈와 오선
//   회복 기술의 큰 그림은 뒤쪽 위에 서고, 0.8초 뒤에는 옅어진다 (veil): 아군과 회복 숫자를 가리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function veil(el, dur) { return min(1, el * 8) * (1 - 0.62 * u01((el - 0.8) * 4)) * (1 - u01((el - dur + 0.3) * 3.4)); }      // 회복 그림: 0.8초 뒤에는 비켜난다
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, t0, cols, fn) { c.at(t0, function () { c.who(true, function (x, y, i) { c.at(i * 0.07, function () { c.burst(x, y - 0.3, cols, 5, { spd: 24, up: 36, life: 0.8, grav: -8, size: 2 }).ring(x, y + 0.2, 13, cols[0], { dur: 0.6, rise: 6 }); if (fn) fn(x, y, i); }); }, 6); }); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// ───────── 로빈 후드 · 떡갈나무와 갈라지는 화살 ─────────
both(function (big) {
  var B = big ? [0.52, 1.08] : [0.56];
  if (!U.combo('w_robinhood' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1.8], k: 1.03, desc: '최대 8칸. 화살을 꽂고, 그 화살을 가르는 화살을 또 쏜다. 적 하나에 모두 더해 450% (표식이면 1.4배), 갈라진 화살이 곁의 둘에게 70%. 둘레 3칸 아군의 게이지 +30.' } : { beats: B, w: [1], k: 1 })) return;
  reg('robinhood', big, {
    motion: big ? '첫 화살을 뒤에서 갈라 두 쪽 내기' : '',
    cast: function (c) { DS.solstice.bow(open(c), big); },
    chain: function (c, from, to) { DS.solstice.branch(c, from, to); },
    beat: function (c, i, last) { DS.solstice.bowBeat(c, i, last); },
    cancel: function (c) { DS.solstice.cancel(c); }
  });
});

// ───────── 오리히메 · 주황 방패와 여섯 꽃잎 ─────────
var OR = { orange: '#ff9a2e', gold: '#ffd05c', pale: '#fff4d2', deep: '#b8520e', blue: '#8fd8ff' };
function fairy(g, w, c1) {      // 머리핀에서 나온 작은 요정: 뾰족한 두 날개와 몸
  g.fillStyle = c1; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-8, s * 5 * w, -13, s * 11 * w); g.quadraticCurveTo(-3, s * 9 * w, 3, 0); g.fill(); }); g.fillStyle = OR.pale; lens(g, -6, 8, 2.6); g.fill(); ball(g, OR.pale, 6, 0, 2.6);
}
// 쌍천귀순: 두 요정이 타원을 그리면 옅은 주황 막이 덮이고, 흩어진 조각이 거꾸로 돌아와 맞춰진다. 각성은 여섯 요정과 꽃 모양 틀
X.kind('orihime_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / 0.45)), a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.4)), v = veil(el, p.dur), RX = p.big ? 76 : 62, RY = p.big ? 46 : 36, Y = y - 6, i, n = p.big ? 6 : 2, tm = V.calmN ? 0.4 : el; g.globalAlpha = v * 0.17 * q; ball(g, OR.orange, x, Y, RX * q, RY * q); g.globalAlpha = v * 0.13 * q; ball(g, OR.gold, x, Y - RY * 0.2, RX * 0.72 * q, RY * 0.6 * q); g.globalAlpha = a * 0.9; g.fillStyle = OR.orange; ring(g, x, Y, RX, RY, 2.4 * q); g.fillStyle = OR.pale; ring(g, x, Y, RX - 0.8, RY - 0.8, 0.9 * q);
  if (p.big) { var o = X.ease(u01((el - 0.25) / 0.5)); at(g, x, y - 52, tm * 0.35, o, function () { for (i = 0; i < 6; i++) at(g, 0, 0, i * PI / 3, 1, function () { lay(g, a * (0.35 + 0.6 * v), OR.orange, OR.orange, OR.pale, function (m) { g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(18, -12 * m, 36 + 3 * m, 0); g.quadraticCurveTo(18, 12 * m, 5, 0); g.fill(); }); g.fillStyle = OR.deep; lens(g, 10, 30, 0.8); g.fill(); }); g.globalAlpha = a; ball(g, OR.deep, 0, 0, 6.6); ball(g, OR.gold, 0, 0, 5); }); }
  for (i = 0; i < (p.lean ? 8 : 16); i++) { var z = i * 2.4, b = 1 - X.ease(u01((el - 0.3 - 0.02 * i) / 0.6)), R = 0.3 + 0.6 * hs(i, 3) + 0.8 * b; g.globalAlpha = v * u01(el * 5) * (0.35 + 0.65 * b); at(g, x + cos(z - b * 2.2) * RX * R, Y + sin(z - b * 2.2) * RY * R - 16 * b, b * 7 + i, 1, function () { col(g, i % 3 ? OR.gold : OR.pale, [-4, 2, 0, -4.4, 4, 2.6]); }); }
  for (i = 0; i < n; i++) { z = i / n * PI * 2 + (p.big ? 0 : PI) + tm * (p.big ? 2.2 : 3) + q * PI; at(g, x + cos(z) * RX, Y + sin(z) * RY, Math.atan2(cos(z) * RY, -sin(z) * RX), 1, function () { g.globalAlpha = a; g.fillStyle = OR.gold; g.globalAlpha = a * 0.5; lens(g, -34, 2, 3); g.fill(); g.globalAlpha = a; fairy(g, V.calmN ? 0.8 : 0.55 + 0.45 * Math.abs(sin(el * 14 + i)), i % 2 ? OR.blue : OR.gold); }); } g.globalAlpha = 1;
} });
// 되돌림: 아군 둘레에서 바늘이 거꾸로 돈다
X.kind('orihime_back', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.12, 0.35), i, z = -PI / 2 - (V.calmN ? 0.6 : f * 9); at(g, x, y - 3, 0, 0.7 + 0.3 * out(f * 4), function () { g.globalAlpha = a * 0.8; g.fillStyle = OR.orange; ring(g, 0, 0, 14, 14, 1.5); for (i = 0; i < 12; i++) at(g, 0, 0, i * PI / 6, 1, function () { box(g, OR.gold, 10, -0.6, i % 3 ? 2 : 3.4, 1.2); }); g.globalAlpha = a * 0.35; g.fillStyle = OR.gold; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 12, z, z + 1.7); g.fill(); g.globalAlpha = a; at(g, 0, 0, z, 1, function () { box(g, OR.pale, 0, -0.9, 11, 1.8); }); at(g, 0, 0, z * 0.4, 1, function () { box(g, OR.pale, 0, -1.1, 7, 2.2); }); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('hippocrates', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(OR.orange).pose('rise', 0.4, 3).sfx('chant').light(c.ux, c.uy, 44, OR.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('orihime_dome', { x: x, y: y, big: big, lean: c.lite, dur: big ? 1.85 : 1.6 }); c.sfx('ward'); [0.3, 0.45, 0.6].forEach(function (t) { c.at(t, function () { c.sfx('runeTick'); }); }); c.at(0.7, function () { c.boom('heal').light(x, y, 44, OR.gold, 0.6, 0.4); if (big) c.sfx('shield').ring(x, y, 62, OR.orange, { dur: 0.6, w: 2 }); }); gift(c, 0.65, [OR.gold, OR.orange, OR.pale], function (ax, ay) { c.fx('orihime_back', { x: ax, y: ay, dur: 0.85 }); }); }
  });
});

// ───────── 윈리 · 맞춰지는 강철 팔 ─────────
var WY = { steel: '#d5dce8', mid: '#97a3b8', dark: '#4d566a', ink: '#262b38', brass: '#e0a640', red: '#d8443a', warm: '#ffe3a0', spark: '#fff6cc' };
function gear(g, r, n, c1, c2) { var i; g.fillStyle = c1; g.beginPath(); for (i = 0; i < n; i++) { var z = i / n * PI * 2, h = PI / n; g.lineTo(cos(z - h * 0.75) * r * 0.82, sin(z - h * 0.75) * r * 0.82); g.lineTo(cos(z - h * 0.45) * r, sin(z - h * 0.45) * r); g.lineTo(cos(z + h * 0.45) * r, sin(z + h * 0.45) * r); g.lineTo(cos(z + h * 0.75) * r * 0.82, sin(z + h * 0.75) * r * 0.82); } g.closePath(); g.fill(); ball(g, c2, 0, 0, r * 0.62); ball(g, c1, 0, 0, r * 0.46); ball(g, WY.ink, 0, 0, r * 0.17); }
function wrench(g) { box(g, WY.ink, -5, -5, 58, 10); box(g, WY.mid, -4, -3.8, 56, 7.6); box(g, WY.steel, -4, -3.4, 56, 2.6); at(g, 58, 0, 0, 1, function () { [[WY.ink, 1.4], [WY.steel, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-8 - o, -8 - o); g.lineTo(3, -14 - o); g.lineTo(15 + o, -11); g.lineTo(12, -5 + o); g.lineTo(3, -5 + o); g.lineTo(3, 5 - o); g.lineTo(12, 5 - o); g.lineTo(15 + o, 11); g.lineTo(3, 14 + o); g.lineTo(-8 - o, 8 + o); g.closePath(); g.fill(); }); }); ball(g, WY.ink, -7, 0, 7); ball(g, WY.mid, -7, 0, 5.4); ball(g, WY.ink, -7, 0, 2.4); }
// 어깨판, 위팔, 팔꿈치, 아래팔, 손이 날아와 하나씩 맞물리고, 큰 렌치가 조인다. 각성은 뒤에서 톱니 셋이 맞물려 돈다
X.kind('winry_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), tm = V.calmN ? 0.3 : el, i, sz = p.big ? 1.12 : 0.95, Y = y - 36; if (p.big) [[-44, -30, 25, 12, 1], [-3, -43, 20, 10, -1.25], [40, -31, 26, 12, 0.98]].forEach(function (G) { at(g, x + G[0], Y + G[1] + 8, tm * 2 * G[4], out(el * 5), function () { g.globalAlpha = a * 0.75; gear(g, G[2], G[3], WY.brass, WY.dark); }); });
  function part(i, dx, dy, fn) { var q = u01((el - 0.04 - i * 0.1) / 0.2), h = 1 - q * q; g.save(); g.translate(dx * h, dy * h); g.globalAlpha = a * min(1, q * 3); fn(); g.restore(); } at(g, x, Y, -0.13, sz, function () {
    part(2, 0, -50, function () { col(g, WY.ink, [-19, -9, 10, -8, 10, 8, -19, 9]); col(g, WY.mid, [-18, -7.6, 9, -6.6, 9, 6.6, -18, 7.6]); col(g, WY.steel, [-18, -7.6, 9, -6.6, 9, -2, -18, -2]); box(g, WY.ink, -9, -8, 1.4, 16); }); part(1, -60, 10, function () { ball(g, WY.ink, -31, 0, 18, 17); ball(g, WY.mid, -31, 0, 16.4, 15.4); g.fillStyle = WY.steel; g.beginPath(); g.ellipse(-32, -3, 13, 10, 0, PI, 0); g.fill(); [[-41, 5], [-31, 9], [-21, 5]].forEach(function (b) { ball(g, WY.brass, b[0], b[1], 2); }); });
    part(4, 50, 26, function () { [[WY.ink, 1.4], [WY.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(19 - o, -9 - o); g.lineTo(42, -11 - o); g.lineTo(50 + o, -7); g.lineTo(50 + o, 7); g.lineTo(42, 11 + o); g.lineTo(19 - o, 9 + o); g.closePath(); g.fill(); }); col(g, WY.steel, [20, -7.6, 42, -9.4, 48, -6, 20, -2]); box(g, WY.red, 30, -10, 3, 20); }); part(3, 10, 44, function () { ball(g, WY.ink, 14, 0, 10.4); ball(g, WY.brass, 14, 0, 9); at(g, 14, 0, tm * 5, 1, function () { gear(g, 7.4, 8, WY.dark, WY.steel); }); });
    part(5, 60, -20, function () { box(g, WY.ink, 50, -8, 13, 16); box(g, WY.mid, 51, -7, 12, 14); for (i = 0; i < 4; i++) { var c = V.calmN ? 0 : 1.6 * sin(el * 9 + i * 0.7); box(g, WY.ink, 62, -8 + i * 4.2, 14 + c - (i === 3 ? 3 : 0), 3.8); box(g, WY.steel, 62, -7.3 + i * 4.2, 13 + c - (i === 3 ? 3 : 0), 2.4); } at(g, 55, 7, 0.9, 1, function () { box(g, WY.ink, 0, -2.4, 12, 4.8); box(g, WY.steel, 0, -1.6, 11, 3.2); }); }); });
  var w = el - 0.58; if (w > -0.12) at(g, x + 12 * sz, Y, -0.4 - 1.3 * out(max(0, w) * 3.4) * 0.9 + 1.4, sz * 0.92, function () { g.globalAlpha = a * u01((w + 0.12) * 7); g.translate(-58, 0); g.rotate(0); wrench(g); }); if (w > 0 && w < 0.5) { g.globalAlpha = a * (1 - w * 2); g.fillStyle = WY.spark; for (i = 0; i < 7; i++) at(g, x + 12 * sz, Y, i * 0.9 + 0.3, 1, function () { lens(g, 9, 14 + 26 * out(w * 4), 1.7); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('winry_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = u01(f * 2.4), a = 1 - u01((f - 0.65) * 2.9), Y = y - 15 - 16 * (1 - q); g.globalAlpha = a; at(g, x, Y, V.calmN ? 0 : q * 7, 1, function () { g.fillStyle = WY.ink; g.beginPath(); for (var i = 0; i < 6; i++) g.lineTo(cos(i * PI / 3) * 7.6, sin(i * PI / 3) * 7.6); g.closePath(); g.fill(); g.fillStyle = WY.brass; g.beginPath(); for (i = 0; i < 6; i++) g.lineTo(cos(i * PI / 3) * 6.2, sin(i * PI / 3) * 6.2); g.closePath(); g.fill(); ball(g, WY.ink, 0, 0, 2.6); }); if (q >= 1) { g.fillStyle = WY.spark; star(g, x, Y, 11 * (1 - u01((f - 0.42) * 3))); } g.globalAlpha = 1; } });
both(function (big) {
  reg('schweitzer', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(WY.brass).sfx('ready').light(c.ux, c.uy - 1, 42, WY.warm, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('winry_arm', { x: x, y: y, big: big, dur: big ? 1.8 : 1.6 }); [0.24, 0.34, 0.44, 0.54].forEach(function (t) { c.at(t, function () { c.sfx('guard').shake(0.06); }); }); c.at(0.6, function () { c.boom('shieldUp').shake(0.14).light(x, y - 2, 40, WY.spark, 0.6, 0.25).spray(x + 0.7, y - 2.4, [WY.spark, WY.brass], 10, -PI / 2, 2, { spd: 90, up: 30, life: 0.5, grav: 150, size: 2 }); }); c.at(0.78, function () { c.boom('heal'); }); gift(c, 0.66, [WY.brass, WY.warm, WY.steel], function (ax, ay) { c.fx('winry_bolt', { x: ax, y: ay, dur: 0.85 }); }); }
  });
});

// ───────── 구미호 · 아홉 꼬리와 구슬 ─────────
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 0.96, 1.5] : [0.42, 0.62, 0.82, 1.2];
  if (!U.combo('w_gumiho' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 1, 3], k: 1.15, desc: '아홉 꼬리를 펴고 구슬로 둘레 2칸 적의 기운을 네 번 빨아들인 뒤, 가득 찬 구슬을 터뜨린다. 모두 더해 220%, 준 피해의 45%만큼 채운다. 공격 −35%, 둔화 (12초), 게이지를 깎는다.' } : { beats: B, w: [1, 1, 1, 2], k: 1.15, desc: '여우 구슬로 둘레 2칸 적의 기운을 세 번 빨고, 구슬을 터뜨린다. 모두 더해 170%, 준 피해의 35%만큼 내 체력을 채운다. 홀린 적은 공격 −25%, 둔화 (10초).' })) return;
  reg('gumiho', big, {
    motion: big ? '여우가 구슬을 물고 돌아오기' : '',
    cast: function (c) { DS.solstice.fox(open(c), big); },
    beat: function (c, i, last) { DS.solstice.foxBeat(c, i, last); },
    cancel: function (c) { DS.solstice.cancel(c); }
  });
});

// ───────── 프랑키 · 콜라와 날아가는 쇠주먹 ─────────
var FR = { steel: '#c4d0e2', mid: '#8292ae', dark: '#39435a', ink: '#1a1f2c', skin: '#f0b48a', red: '#e23a34', cola: '#5a2416', glass: '#bfe6e0', cream: '#fff2cf', gold: '#ffc63c', blue: '#39a7f0', hot: '#ff8a2a' };
function bottle(g, v) {      // 콜라병. v = 남은 만큼
  [[FR.ink, 1.2], [FR.glass, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-3 - o, -20); g.lineTo(3 + o, -20); g.lineTo(3 + o, -11); g.quadraticCurveTo(8 + o, -5, 6 + o, 2); g.quadraticCurveTo(8 + o, 8, 7 + o, 17 + o); g.lineTo(-7 - o, 17 + o); g.quadraticCurveTo(-8 - o, 8, -6 - o, 2); g.quadraticCurveTo(-8 - o, -5, -3 - o, -11); g.closePath(); g.fill(); }); g.save(); g.beginPath(); g.rect(-9, 16 - 27 * v, 18, 27 * v + 1); g.clip(); g.fillStyle = FR.cola; g.beginPath(); g.moveTo(-2, -11); g.lineTo(2, -11); g.quadraticCurveTo(7, -5, 5, 2); g.quadraticCurveTo(7, 8, 6, 16); g.lineTo(-6, 16); g.quadraticCurveTo(-7, 8, -5, 2); g.quadraticCurveTo(-7, -5, -2, -11); g.fill(); g.restore(); box(g, FR.red, -6.4, 3, 12.8, 6); box(g, FR.cream, -6.4, 5.4, 12.8, 1.2); box(g, FR.red, -3.6, -23, 7.2, 4); box(g, W, -4.4, 10, 1.4, 5);
}
function ironfist(g) {      // 쇠주먹 (+x)
  [[FR.ink, 1.8], [FR.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-34 - o, -12 - o); g.lineTo(-7, -14 - o); g.lineTo(-7, 14 + o); g.lineTo(-34 - o, 12 + o); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-8 - o, -17 - o); g.lineTo(12, -18 - o); g.quadraticCurveTo(21 + o, -17 - o, 21 + o, -8); g.lineTo(21 + o, 9); g.quadraticCurveTo(20 + o, 18 + o, 11, 18 + o); g.lineTo(-8 - o, 17 + o); g.closePath(); g.fill(); }); box(g, FR.steel, -33, -10.6, 26, 6); box(g, FR.steel, -6, -15, 17, 5); box(g, FR.dark, -14, -14, 3.4, 28); [-30, -23].forEach(function (d) { ball(g, FR.gold, d, 7, 1.8); }); for (var i = 0; i < 4; i++) { box(g, FR.ink, 8, -17 + i * 8.6, 14, 8.2); box(g, FR.steel, 9, -16 + i * 8.6, 12, 6.2); box(g, W, 17, -15 + i * 8.6, 2.6, 3); } at(g, 0, 7, -0.2, 1, function () { box(g, FR.ink, -5, -4, 17, 9); box(g, FR.steel, -4, -3, 15, 6.6); });
}
// 병이 빙글 돌아 한 번에 비워지고, 거품이 솟는다
X.kind('franky_cola', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = X.env(f, 0.08, 0.2), i, n = p.n; for (i = 0; i < n; i++) { var t = el - i * 0.05, q = out(t * 6), v = 1 - u01((t - 0.1) / 0.22), X0 = x + (i - (n - 1) / 2) * 21, Y0 = y - 34 - 7 * (n > 1 && i === 1 ? 1 : 0) + 16 * (1 - q); if (t <= 0) continue; at(g, X0, Y0, V.calmN ? 0.5 * p.s : p.s * (2.5 * u01((t - 0.02) * 6)), 0.95 * q, function () { g.globalAlpha = a; bottle(g, v); }); if (v < 1) for (var j = 0; j < 5; j++) { var u = (t * 2.2 + hs(j + i * 5, 3)) % 1; g.globalAlpha = a * (1 - u) * 0.9; ball(g, j % 2 ? FR.cream : FR.glass, X0 + (hs(j, 7) - 0.5) * 22, Y0 + 22 - 40 * u, 2.6 * (1 - 0.4 * u)); } } g.globalAlpha = 1; } });
// 사슬을 끌고 날아가는 주먹. 각성은 사람보다 큰 주먹에 불꼬리 셋
X.kind('franky_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, t = U.follow(V, p), q = Math.pow(u01(el / p.go), 1.5), b = max(0, el - p.go), dx = t[0] - x, dy = t[1] - 4 - (y - 5), L = Math.sqrt(dx * dx + dy * dy) || 1, A = Math.atan2(dy, dx), bk = X.ease(u01((b - 0.26) / 0.2)), D = L * q * (1 - 0.8 * bk) + 4, a = min(1, el * 12) * (1 - u01((b - 0.34) * 6)), i, sz = p.big ? 1.6 : 0.95, k = V.calmN ? 0 : Math.floor(el * 18); frame(g, x, y - 5, A, function () { g.globalAlpha = a; var m = max(1, Math.floor((D - 20 * sz) / 8)); for (i = 0; i < m; i++) { at(g, 4 + i * 8, sin(i * 1.4 + el * 20) * 1.4 * (1 - q), 0, 1, function () { g.fillStyle = FR.ink; ring(g, 0, 0, 6, i % 2 ? 2.4 : 4.4, 3); g.fillStyle = FR.steel; ring(g, 0, 0, 5.2, i % 2 ? 1.8 : 3.6, 1.5); }); } if (!b || b < 0.1) for (i = 0; i < (p.big ? 3 : 1); i++) { var s = p.big ? (i - 1) * 14 : 0, h = (p.big ? 46 : 28) * (0.75 + 0.4 * hs(i + k, 3)); [[FR.red, 1], [FR.hot, 0.74], [FR.cream, 0.42]].forEach(function (C) { g.fillStyle = C[0]; g.globalAlpha = a * 0.92; poly(g, [D - 30 * sz, s - 8 * C[1], D - 30 * sz - h * C[1], s, D - 30 * sz, s + 8 * C[1]]); }); } g.globalAlpha = a; g.translate(D, V.calmN ? 0 : sin(b * 70) * 2 * (1 - u01(b * 4))); g.scale(sz, sz); ironfist(g); }); g.globalAlpha = 1;
} });
X.kind('franky_hit', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i, n = 11; [[FR.blue, 1.1], [FR.gold, 0.9], [W, 0.52]].forEach(function (C, j) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { var z = i / n * PI + j * 0.1, R = p.r * C[1] * u * (i % 2 ? 0.52 : 0.82 + 0.34 * hs(i, p.sd)); g.lineTo(x + cos(z) * R, y - 5 + sin(z) * R * 0.88); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('popeye', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.2).castPose(FR.red).sfx('press').light(c.ux, c.uy, 34, FR.cream, 0.45, 0.4); c.fx('franky_cola', { x: c.ux, y: c.uy, s: c.s, n: big ? 3 : 1, dur: 0.62 }); },
    beat: function (c, i, last) { var q = tgt(c), a = c.a0, cols = [FR.gold, FR.steel, FR.blue]; if (!last) { c.sfx('heal').ring(c.ux, c.uy, 24, FR.red, { dur: 0.4, rise: 8 }).burst(c.ux, c.uy - 0.4, [FR.cream, FR.cola, FR.glass], 10, { spd: 40, up: 60, life: 0.5, size: 2 }); c.pose('back', 0.42, big ? 8 : 6); c.at(big ? 0.28 : 0.32, function () { var g0 = tgt(c); c.boom('fire').shake(0.2); c.fx('franky_fist', { x: c.o[0], y: c.o[1], tid: g0.id, lx: c.cx, ly: c.cy, big: big, go: big ? 0.22 : 0.18, dur: 0.75 }); }); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)); c.fx('franky_hit', { x: q.x, y: q.y, r: big ? 54 : 34, dur: big ? 0.65 : 0.5 }); chips(c, cols, 6); bang(c, big, 'punch', q.x, q.y, FR.gold, cols, a, 1.1); c.sfx(big ? 'slam' : 'crit'); if (big) { c.streak(8, a, FR.gold, 0.4, 0.25); c.fx('shock', { x: q.x, y: q.y + 0.2, r0: 6, r: 50, w: 5, c: FR.steel, dust: FR.gold, dur: 0.45 }); } c.fx('crack', { x: q.x, y: q.y + 0.3, r: big ? 28 : 18, n: 7, c: FR.gold, dur: 1.8 }); }
  });
});

// ───────── 버기 · 조각난 몸과 큰 폭탄 ─────────
var BG = { red: '#e8303a', dark: '#7a1020', white: '#fbf6ea', blue: '#3b8fe0', sky: '#8ed8ff', gold: '#ffcf3a', skin: '#f4cba0', ink: '#20182a', green: '#4fc46a', orange: '#ff8a2a', steel: '#e8eef8' }, BGC = ['#e8303a', '#ffcf3a', '#4fc46a', '#3b8fe0', '#fbf6ea'];
var BGP = [      // 날아다니는 조각: 머리, 두 손, 몸통, 두 신
  function (g) { [-1, 1].forEach(function (s) { ball(g, BG.blue, s * 14, -1, 7.4, 6); ball(g, BG.sky, s * 15, -2.4, 4.4, 3); }); ball(g, BG.ink, 0, 0, 12.6, 12); ball(g, BG.skin, 0, 0, 11.4, 10.8); col(g, BG.blue, [-7.6, -8, -4, -8, -5.4, 5]); col(g, BG.blue, [7.6, -8, 4, -8, 5.4, 5]); ball(g, BG.ink, -4.6, -2, 1.7, 2.4); ball(g, BG.ink, 4.6, -2, 1.7, 2.4); g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-7, 3); g.quadraticCurveTo(0, 7, 7, 3); g.quadraticCurveTo(0, 14, -7, 3); g.fill(); box(g, W, -4.4, 4.7, 8.8, 1.6); ball(g, BG.dark, 0, 1, 5); ball(g, BG.red, 0, 0.8, 4.2); ball(g, W, -1.4, -0.6, 1.1); g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-18, -8); g.quadraticCurveTo(-10, -22, 0, -20); g.quadraticCurveTo(10, -22, 18, -8); g.quadraticCurveTo(0, -13, -18, -8); g.fill(); g.fillStyle = BG.orange; g.beginPath(); g.moveTo(-16, -9.6); g.quadraticCurveTo(-9, -20, 0, -18.4); g.quadraticCurveTo(9, -20, 16, -9.6); g.quadraticCurveTo(0, -14, -16, -9.6); g.fill(); },
  function (g) { for (var i = 0; i < 3; i++) at(g, 5, (i - 1) * 4, (i - 1) * 0.28, 1, function () { col(g, BG.ink, [3, -2.4, 20, -1.8, 25, 0, 20, 2.4, 3, 2.4]); col(g, BG.steel, [4, -1.4, 20, -0.9, 23, 0, 20, 1.2, 4, 1.4]); }); ball(g, BG.ink, 0, 0, 7.6); ball(g, BG.white, 0, 0, 6.4); box(g, BG.red, -9, -5, 4, 10); },
  function (g) { col(g, BG.ink, [-13, -13, 13, -13, 11, 13, -11, 13]); col(g, BG.white, [-11.6, -11.8, 11.6, -11.8, 9.8, 11.8, -9.8, 11.8]); for (var i = 0; i < 3; i++) box(g, BG.red, -11, -9 + i * 7.4, 22, 3.6); col(g, BG.gold, [-15, -14, -6, -14, -11, 14, -16, 12]); col(g, BG.gold, [15, -14, 6, -14, 11, 14, 16, 12]); },
  function (g) { g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-8, -6); g.lineTo(1, -6); g.quadraticCurveTo(5, 0, 15, 0); g.quadraticCurveTo(20, 8, 12, 8); g.lineTo(-8, 8); g.fill(); g.fillStyle = BG.green; g.beginPath(); g.moveTo(-6.6, -4.6); g.lineTo(0, -4.6); g.quadraticCurveTo(4, 1.4, 14, 1.4); g.quadraticCurveTo(16, 5, 12, 5); g.lineTo(-6.6, 5); g.fill(); ball(g, BG.gold, 16, 1, 2.4); }];
X.kind('buggy_parts', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 12) * (1 - u01((el - p.go - 0.2) * 5)), s = p.s, back = X.ease(u01((el - p.go) / 0.2)), i, S = [[2, 0, 0, 0.9], [3, -7, 14, 0.9], [3, -7, -14, 0.9], [1, 14, 19, 1], [1, 14, -19, 1], [0, 8, 0, 1.15]]; for (i = 0; i < (p.lean ? 8 : 18); i++) { var u = i / 18, D = p.len * X.ease(u01(el / p.go)) * u, z = i * 2.4; g.globalAlpha = a * 0.85; at(g, x + cos(p.a) * D - sin(p.a) * 18 * sin(z), y - 6 + sin(p.a) * D + cos(p.a) * 18 * sin(z) + 14 * el * u, z + el * 7, 1, function () { box(g, BGC[i % 5], -2.6, -1.4, 5.2, 2.8); }); }
  S.forEach(function (Q, i) { var t = u01((el - 0.02 * i) / p.go), q = X.ease(t), w = sin(PI * t), D = p.len * q + Q[1], sd = Q[2] * (0.5 + 1.1 * w) * (1 - back * 0.6), r = i === 5 ? 0.12 * sin(el * 16) : (V.calmN ? 0 : (i % 2 ? 1 : -1) * el * 15 * (1 - back)); at(g, x + cos(p.a) * D - sin(p.a) * sd, y - 7 + sin(p.a) * D + cos(p.a) * sd - 7 * w * (i === 5 ? 1.4 : hs(i, 3)), r, [(s || 1) * Q[3], Q[3]], function () { g.globalAlpha = a; BGP[Q[0]](g); }); }); g.globalAlpha = 1;
} });
// 특제 폭탄: 붉은 줄무늬 큰 공이 통통 튀며 굴러가, 심지가 다 타면 터진다
X.kind('buggy_bomb', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.go), a = min(1, el * 12), D = p.len * q, h = Math.abs(sin(q * PI * 2.5)) * 22 * (1 - q * 0.6), r = 17, i, X0 = x + cos(p.a) * D, Y0 = y - 12 + sin(p.a) * D - h; g.globalAlpha = 0.3; ball(g, '#0a0a14', X0, y + 8 + sin(p.a) * D, 17, 5); at(g, X0, Y0, V.calmN ? 0 : p.s * q * 9, 1, function () { g.globalAlpha = a; ball(g, BG.ink, 0, 0, r + 1.6); ball(g, BG.white, 0, 0, r); g.fillStyle = BG.red; for (i = 0; i < 3; i++) { g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.fillRect(-r, -13 + i * 10.4, r * 2, 5.4); g.restore(); } box(g, BG.ink, -4, -r - 5, 8, 6); g.strokeStyle = BG.gold; g.lineWidth = 1.8; g.beginPath(); g.moveTo(0, -r - 5); g.quadraticCurveTo(8, -r - 13 + 5 * q, 11 - 8 * q, -r - 9); g.stroke(); g.fillStyle = BG.gold; star(g, 11 - 8 * q, -r - 9, 8 + 3 * hs(Math.floor(el * 20), 3)); }); g.globalAlpha = 0.35; ball(g, W, X0 - 5, Y0 - 6, 5, 4); g.globalAlpha = 1; } });
X.kind('buggy_boom', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 3), a = 1 - u01((f - 0.45) * 1.8), i, el = f * p.dur; at(g, x, y - 6, 0, [1, 0.88], function () { [[BG.dark, 1.08], [BG.red, 0.98], [BG.gold, 0.7], [BG.white, 0.4]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 9; i++) { var z = i / 9 * PI * 2 + 0.2, R = p.r * C[1] * u; g.moveTo(0, 0); g.arc(cos(z) * R * 0.62, sin(z) * R * 0.62, R * 0.36, 0, 7); } g.arc(0, 0, p.r * C[1] * u * 0.7, 0, 7); g.fill(); }); }); for (i = 0; i < (p.lean ? 12 : 26); i++) { var z = i * 2.4; var v = 60 + 90 * hs(i, 3); g.globalAlpha = 1 - u01((f - 0.6) * 2.5); at(g, x + cos(z) * v * out(f * 1.8) * 0.8, y - 8 + sin(z) * v * out(f * 1.8) * 0.6 - 16 * f + 46 * f * f, el * 9 + i, [1, V.calmN ? 1 : cos(el * 14 + i)], function () { g.fillStyle = BGC[i % 5]; if (i % 4) g.fillRect(-3, -2, 6, 4); else star(g, 0, 0, 7); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('buggy', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(BG.red).sfx('leap').light(c.ux, c.uy, 34, BG.red, 0.5, 0.4); },
    beat: function (c) { var a = c.a0, T = c.tiles || [], m = 2, L, e, go = big ? 0.42 : 0.5, cols = [BG.red, BG.gold, BG.blue]; T.forEach(function (q) { m = max(m, (q[0] - c.o[0]) * cos(a) + (q[1] - c.o[1]) * sin(a)); }); L = m * 16; e = on(c, m - 0.4); chips(c, cols); c.sfx('whirl').shake(0.18).stop(0.04); c.fx('buggy_parts', { x: c.o[0], y: c.o[1], a: a, s: c.s, len: L, lean: c.lite, go: go, dur: go + 0.42 }); [0.12, 0.24, 0.36].forEach(function (t) { c.at(t, function () { c.sfx('slash').shake(0.1); }); });
      if (!big) { c.at(go, function () { bang(c, false, 'slash', e[0], e[1], BG.gold, cols, a, 1.4); c.sfx('taunt').spray(e[0], e[1] - 0.6, BGC, 14, -PI / 2, 1.6, { spd: 80, up: 40, life: 0.9, grav: 70, size: 3 }); }); return; }
      c.at(0.5, function () { c.sfx('taunt'); c.fx('buggy_bomb', { x: c.o[0], y: c.o[1], a: a, s: c.s, len: L * 0.7, go: 0.56, dur: 0.56 }); }); c.at(1.06, function () { var q = on(c, m * 0.7); bang(c, true, 'boom', q[0], q[1], BG.gold, cols, -PI / 2, 3); c.fx('buggy_boom', { x: q[0], y: q[1], r: 52, lean: c.lite, dur: 0.95 }); c.wash(BG.red, 0.08, 0.7); c.fx('stain', { x: q[0], y: q[1] + 0.3, r: 34, c: '#1f0f0a', c2: BG.orange, dur: 2 }); }); }
  });
});

// ───────── 브룩 · 바이올린 켜는 뼈 ─────────
var BR = { bone: '#f6f0de', shade: '#c6bca2', ink: '#17141f', coat: '#33264e', coat2: '#58407f', gold: '#ffcf5a', violin: '#b5622e', violin2: '#6e3216', soul: '#7dffd8', pale: '#eafff8', pink: '#ff8fc8', blue: '#7ab8ff' };
function bones(g, bw) {      // 더벅머리와 높은 모자의 뼈 악사. bw = 활의 움직임(-1~1)
  var i; col(g, BR.ink, [-13, -32, 13, -32, 18, 12, 10, 7, 4, 14, -4, 14, -10, 7, -18, 12]); col(g, BR.coat, [-11.6, -31, 11.6, -31, 16, 9, 10, 5, 3, 12, -3, 12, -10, 5, -16, 9]); col(g, BR.coat2, [-11, -31, -4, -31, -8, 4, -15, 7]); for (i = 0; i < 3; i++) { box(g, BR.bone, -5, -27 + i * 5, 10, 2); } box(g, BR.bone, -1, -28, 2, 17); ball(g, BR.gold, 0, -31, 4, 2.6);
  ball(g, BR.ink, 0, -47, 19, 14); ball(g, BR.ink, -11, -44, 9, 10); ball(g, BR.ink, 11, -44, 9, 10); box(g, BR.ink, -9.4, -73, 18.8, 16); box(g, BR.coat2, -8.4, -72, 16.8, 13); box(g, BR.gold, -8.6, -62, 17.2, 2.6); ball(g, BR.ink, 0, -58, 14.6, 3); ball(g, BR.bone, 0, -43, 8, 8.6); col(g, BR.bone, [-5.4, -38, 5.4, -38, 4.2, -31.6, -4.2, -31.6]); ball(g, BR.ink, -3.2, -43.6, 2.5, 3); ball(g, BR.ink, 3.4, -43.6, 2.5, 3); col(g, BR.ink, [0, -40.4, -1.3, -38, 1.4, -38]); for (i = 0; i < 4; i++) box(g, BR.ink, -3.6 + i * 2.2, -36, 0.8, 3.4);
  at(g, 8, -29, 0.24, 1, function () { ball(g, BR.violin2, 5, 0, 7.4, 6); ball(g, BR.violin2, 15, 0, 6, 5); ball(g, BR.violin, 5, 0, 6.2, 4.9); ball(g, BR.violin, 15, 0, 4.9, 3.9); box(g, BR.ink, 18, -1.4, 17, 2.8); box(g, BR.gold, 2, -0.5, 30, 1); ball(g, BR.ink, 36, 0, 2.6); g.lineCap = 'round'; g.strokeStyle = BR.bone; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-1, 9); g.lineTo(15, 14); g.lineTo(29, 3); g.stroke(); at(g, 10 + bw * 6, -2, -1.15, 1, function () { box(g, BR.violin2, -22, -1, 46, 2); box(g, BR.bone, -20, 1.4, 42, 0.9); }); g.strokeStyle = BR.bone; g.beginPath(); g.moveTo(-18, 3); g.lineTo(-12, 17); g.lineTo(2 + bw * 5, 19); g.stroke(); g.lineCap = 'butt'; });
}
function note(g, i) { ball(g, g.fillStyle, -2.6, 5, 3.4, 2.6); g.fillRect(-0.4, -8, 1.7, 13); if (i % 2) { ball(g, g.fillStyle, 6.4, 3, 3.4, 2.6); g.fillRect(8.6, -10, 1.7, 13); poly(g, [-0.4, -8, 10.3, -10.4, 10.3, -6.4, -0.4, -4]); } else poly(g, [1, -8, 7, -3, 5.6, 2, 5, -2, 1, -4]); }
// 뼈 악사가 켜면 오선 다섯 줄이 물결로 흘러 사람들을 감싸고, 음표가 그 위를 탄다. 각성은 두 줄기 조명과 푸른 넋불
X.kind('brook_play', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.4)), tm = V.calmN ? 0.3 : el, i, j, Y = y - 19, u = out(el * 4), q = X.ease(u01((el - 0.1) / 0.6)), N = 30; if (p.big) [-1, 1].forEach(function (s) { var sw = 0.12 * sin(tm * 2.2 + s); g.globalAlpha = a * 0.2; g.fillStyle = s < 0 ? BR.pink : BR.blue; poly(g, [x + s * 78, Y - 92, x + s * 70, Y - 96, x - s * (30 + 60 * sw), y + 20, x + s * (22 - 60 * sw), y + 26]); g.globalAlpha = a; at(g, x + s * 75, Y - 95, s * 0.6, 1, function () { box(g, BR.ink, -7, -8, 14, 13); box(g, BR.gold, -6, 4, 12, 2.4); }); });
  function S(t, k) { var z = t * 1.9 * PI + 0.7, R = 0.35 + 0.65 * t; return [x + p.s * (cos(z) * (p.big ? 88 : 72) * R + 6), y - 8 + sin(z) * (p.big ? 46 : 36) * R - 22 * (1 - t) + (k - 2) * 3.2 + 3 * sin(t * 14 - tm * 6)]; } for (j = 0; j < 5; j++) { var P = []; for (i = 0; i <= N * q; i++) P.push(S(i / N, j)); g.globalAlpha = a2 * 0.75; g.fillStyle = p.big ? BR.soul : BR.gold; band(g, P, function (v) { return 0.8 * (0.4 + 0.6 * v); }); } for (i = 0; i < (p.big ? 9 : 7); i++) { var t = (i / 9 + tm * 0.16) % 1; if (t > q || t < 0.06) continue; var Q = S(t, i % 5); g.globalAlpha = a2 * min(1, t * 6) * min(1, (1 - t) * 8); at(g, Q[0], Q[1] - 4, 0.2 * sin(tm * 7 + i), 1.05, function () { g.save(); g.translate(1, 1.2); g.fillStyle = BR.ink; note(g, i); g.restore(); g.fillStyle = [BR.gold, BR.pink, BR.blue][i % 3]; note(g, i); }); }
  if (p.big) for (i = 0; i < 6; i++) { var z = i / 6 * PI * 2 + tm * 1.3, X0 = x + cos(z) * 46, Y0 = Y - 40 + sin(z) * 20; at(g, X0, Y0, 0.2 * sin(tm * 6 + i), 0.9, function () { [[BR.soul, 1.25, 0.35], [BR.soul, 1, 0.85], [BR.pale, 0.5, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.save(); g.scale(C[1], C[1]); g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(-9, 4, -5, -4); g.quadraticCurveTo(-3, -11, 3, -17); g.quadraticCurveTo(3, -9, 6, -5); g.quadraticCurveTo(9, 4, 0, 8); g.fill(); g.restore(); }); }); }
  at(g, x, Y + 10 * (1 - u) + (V.calmN ? 0 : 1.6 * sin(tm * 8)), V.calmN ? 0 : 0.05 * sin(tm * 4), [p.s * (p.big ? 1.12 : 0.95) * u, (p.big ? 1.12 : 0.95) * u], function () { g.globalAlpha = a; bones(g, V.calmN ? 0 : sin(el * 9)); }); g.globalAlpha = 1;
} });
X.kind('brook_note', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.1, 0.35), u = out(f * 3); for (var i = 0; i < 3; i++) { var z = f * 6 + i * 2.1; at(g, x + cos(z) * 12, y - 4 - 15 * u + sin(z) * 4 - i * 2, 0.2 * sin(f * 12 + i), 0.72 * u, function () { g.globalAlpha = a; g.save(); g.translate(1, 1.2); g.fillStyle = BR.ink; note(g, i); g.restore(); g.fillStyle = [BR.gold, BR.pink, BR.blue][i]; note(g, i); }); } g.globalAlpha = 1; } });
X.sound && X.sound('brookFiddle', function (tone) { [[392, 0], [494, 0.11], [587, 0.22], [784, 0.33], [659, 0.5], [587, 0.62]].forEach(function (n) { tone(n[0], n[0] * 1.005, 0.17, 'sawtooth', 0.055, n[1]); tone(n[0] * 2, n[0] * 2.01, 0.13, 'triangle', 0.03, n[1]); }); }, 1.4);
both(function (big) {
  reg('brook', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(BR.gold).light(c.ux, c.uy - 1, 42, big ? BR.soul : BR.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.sfx('brookFiddle'); c.fx('brook_play', { x: x, y: y, s: c.s, big: big, dur: big ? 1.9 : 1.65 }); if (big) { c.wash(BR.coat, 0.1, 1.2); c.at(0.72, function () { c.boom('buff').light(x, y - 2, 44, BR.soul, 0.6, 0.4).ring(x, y, 62, BR.soul, { dur: 0.6, w: 2 }); }); } gift(c, 0.62, big ? [BR.soul, BR.pale, BR.gold] : [BR.gold, BR.pink, BR.pale], function (ax, ay) { c.fx('brook_note', { x: ax, y: ay, dur: 0.95 }); }); }
  });
});
})();
