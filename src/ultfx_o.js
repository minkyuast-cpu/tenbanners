// 명품 필살기 (o): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 그 사람의 이야기 한 장면: 나폴레옹 = 줄지은 대포와 안개 속의 해, 알렉산드로스 = 매듭과 긴 창의 숲, 곽재우 = 여럿으로 보이는 붉은 옷, 강감찬 = 터지는 둑, 온달 = 달리는 말과 산성,
//   뮬란 = 무너지는 눈산, 키르아 = 무거운 요요와 튀는 발자국, 켄파치 = 해골 기운과 큰 도끼칼, 마이트 가이 = 날아 차기와 붉은 용, 그리버스 = 네 자루
//   기병의 전법(riding.js)은 치는 칸이 달라진다: 길은 c.tiles 를 따라 그리고, 돌진하는 기술의 엔진 값은 건드리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function horse(g, C, k) {      // 달리는 말의 옆모습 (+x). C = [몸, 갈기]. k = 다리의 흔들림(-1~1)
  function leg(x, y, r, a) { at(g, x, y, r, 1, function () { poly(g, a); }); } g.fillStyle = C[0]; leg(14, -8, k * 0.5, [-3, -3, 14, 5, 25, 11, 30, 18, 23, 16, 11, 10, -3, 5]); leg(-18, -9, -k * 0.5, [-4, -3, -14, 11, -26, 17, -30, 22, -22, 22, -9, 15, 6, 5]); leg(10, -7, -k * 0.6, [-4, -2, 9, 8, 3, 19, -2, 19, 3, 9, -5, 4]); leg(-12, -7, k * 0.6, [-4, -2, 4, 11, -5, 19, 1, 21, 10, 11, 6, 1]);
  poly(g, [-27, -11, -19, -18, -4, -15, 10, -17, 17, -24, 22, -34, 26, -40, 28, -35, 37, -29, 41, -24, 37, -20, 29, -22, 25, -14, 22, -6, 12, -3, -6, -4, -16, -2, -25, -3]); g.fillStyle = C[1]; poly(g, [22, -36, 13, -35, 4, -26, 8, -25, 0, -18, 12, -18, 20, -26]); poly(g, [-25, -14, -38, -20, -50, -11, -41, -12, -46, -3, -26, -7]);
}
function rider(g, C) { col(g, C[0], [-7, -13, -10, -26, -5, -36, 5, -36, 9, -27, 8, -13]); ball(g, C[1], 1, -41, 5); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var t = c.tiles && c.tiles[0], x = t ? t[0] - c.ux : 0, y = t ? t[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function way(c) { var P = [[0, 0]], T = c.tiles || [], i, L; for (i = 0; i < T.length; i++) { L = P[P.length - 1]; var x = T[i][0] - c.o[0], y = T[i][1] - c.o[1]; if (Math.abs(x - L[0]) + Math.abs(y - L[1]) > 1.6) break; P.push([x, y]); } if (P.length < 3) P = [[0, 0], [cos(c.a0) * 2, sin(c.a0) * 2], [cos(c.a0) * 3, sin(c.a0) * 3]]; return P; }      // 달리는 길 (칸, 쓴 이가 원점)
function along(P, q) { var d = q * (P.length - 1), i = min(P.length - 2, Math.floor(d)), u = d - i, A = P[i], B = P[i + 1]; return [(A[0] + (B[0] - A[0]) * u) * 16, (A[1] + (B[1] - A[1]) * u) * 16, Math.atan2(B[1] - A[1], B[0] - A[0])]; }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// ───────── 나폴레옹 · 대포와 안개 속의 해 ─────────
var NA = { ink: '#1c2030', bronze: '#b98a3c', gold: '#ffd76a', wood: '#5d4030', fire: '#ff8a2a', pale: '#fff4cf', smoke: '#8e8b94', fog: '#dfe3ea', sun: '#ffb347' };
function cannon(g, kick, wheel) {      // 대포의 옆모습 (+x 로 쏜다)
  at(g, -kick, 0, -0.34, 1, function () { g.fillStyle = NA.ink; poly(g, [-15, -7, 24, -5.4, 24, -7, 29, -7, 29, 5, 24, 5, 24, 3.6, -15, 6, -19, 3, -22, -0.5, -19, -4]); g.fillStyle = NA.bronze; poly(g, [-13, -5, 24, -3.8, 24, 1, -13, 2.4]); g.fillRect(-14, -6, 3, 11); g.fillRect(4, -5.5, 2.4, 10); }); col(g, NA.wood, [-30 - kick, 13, -4 - kick, -2, 3 - kick, 3, -26 - kick, 16]);
  at(g, -kick, 7, wheel, 1, function () { ball(g, NA.ink, 0, 0, 11); ball(g, NA.bronze, 0, 0, 9.2); ball(g, NA.ink, 0, 0, 7.4); g.fillStyle = NA.bronze; for (var i = 0; i < 4; i++) { g.rotate(PI / 4); g.fillRect(-8, -0.8, 16, 1.6); } ball(g, NA.gold, 0, 0, 2.4); });
}
// 대포가 나와 서고, p.fire 에 불을 뿜고, 쇠공이 높이 떠서 p.hit 에 떨어진다 (T = 떨어질 자리)
X.kind('napoleon_guns', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = 1 - u01((el - p.hit - 0.1) * 4), z = p.big ? 1.7 : 0.82, i, j; p.g.forEach(function (G, i) { var t = p.fire + i * 0.07, b = el - t, X0 = x + G[0], Y0 = y + G[1], q = out(el * 6 - i * 0.4); at(g, X0 - p.s * 30 * (1 - q), Y0, 0, [p.s * z, z], function () { g.globalAlpha = a * q; cannon(g, b > 0 ? 9 * (1 - u01(b * 3)) * u01(b * 20) : 0, -3 * (1 - q)); });
    if (b > 0) { var mx = X0 + p.s * 28 * z, my = Y0 - 11 * z; g.globalAlpha = 1 - u01(b * 5); if (b < 0.2) at(g, mx, my, p.s > 0 ? -0.34 : PI + 0.34, z, function () { col(g, NA.fire, [0, -4, 14, -10, 12, -4, 27, 0, 12, 4, 14, 10, 0, 4]); col(g, NA.pale, [0, -2, 16, 0, 0, 2]); }); for (j = 0; j < 4; j++) { g.globalAlpha = 0.5 * (1 - u01(b * 1.8)); ball(g, NA.smoke, mx + p.s * (4 + j * 6 * z * out(b * 3)), my - 3 - 9 * b - j * 2, (4 + 6 * out(b * 3)) * (0.7 + 0.3 * z)); }
      var u = u01(b / (p.hit - t + i * 0.02)), T = p.to[i], r = p.big ? 11 : 4.6; if (u < 1) { g.globalAlpha = 1; for (j = 3; j >= 0; j--) { var v = max(0, u - j * 0.035), bx = mx + (x + T[0] - mx) * v, by = my + (y + T[1] - my) * v - sin(PI * v) * p.h; g.globalAlpha = j ? 0.35 - j * 0.08 : 1; ball(g, j ? NA.smoke : NA.ink, bx, by, r * (j ? 0.9 - j * 0.12 : 1)); if (!j) ball(g, NA.fire, bx - r * 0.3, by - r * 0.35, r * 0.34); } } } }); g.globalAlpha = 1;
} });
// 아우스터리츠의 해: 안개 띠가 갈라지고, 그 뒤에서 납작한 해가 떠오른다
X.kind('napoleon_sun', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el * 2.4), a = X.env(f, 0.08, 0.35), i, R = 23, Y = 2; g.save(); g.translate(x, y); g.scale(p.sz, p.sz); x = 0; g.save(); g.beginPath(); g.rect(x - 90, Y - 100, 180, 100); g.clip(); var cy = Y + 22 - 34 * u; g.globalAlpha = a * 0.55; g.fillStyle = NA.gold; for (i = 0; i < 11; i++) { var z = PI + (i + 0.5) * PI / 11; poly(g, [x + cos(z - 0.05) * R, cy + sin(z - 0.05) * R, x + cos(z) * (R + (i % 2 ? 22 : 38) * u), cy + sin(z) * (R + (i % 2 ? 22 : 38) * u), x + cos(z + 0.05) * R, cy + sin(z + 0.05) * R]); } g.globalAlpha = a * 0.95; ball(g, NA.fire, x, cy, R + 2); ball(g, NA.sun, x, cy, R); ball(g, NA.pale, x, cy, R * 0.72); g.restore();
  for (i = 0; i < 6; i++) { var s = i % 2 ? 1 : -1; g.globalAlpha = a * 0.6; g.fillStyle = NA.fog; g.save(); g.translate(x + s * (12 + 44 * u + 8 * hs(i, 3)), Y - 5 + (i >> 1) * 6); lens(g, -34, 34, 5.5); g.fill(); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
// 포탄이 박힌 자리: 불꽃이 낮게 옆으로 퍼지고, 흙먼지가 양쪽으로 밀려나며, 흙덩이가 튄다
X.kind('napoleon_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el * 4.5), a = 1 - u01((el - 0.3) * 2.2), i, n = p.lean ? 7 : 12; g.save(); g.translate(x, y + 5);
  for (i = 0; i < n; i++) { var s = i % 2 ? 1 : -1, m = (i >> 1) / (n / 2), X0 = s * (10 + 56 * m * out(el * 2.6)); g.globalAlpha = 0.62 * (1 - u01((el - 0.35 - m * 0.2) * 1.9)); ball(g, i % 3 ? '#a08a6c' : '#6e5a44', X0, -4 - 7 * hs(i, 3) * u, (12 + 6 * hs(i, 5)) * u, (8 + 4 * hs(i, 7)) * u); }
  [[NA.fire, 1, 1], [NA.gold, 0.74, 0.72], [NA.pale, 0.42, 0.42]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-68 * C[1] * u, 3); for (i = 0; i <= 10; i++) { var z = i / 5 - 1, h = (11 + 13 * (1 - z * z) + 9 * hs(i, p.sd)) * C[2] * u; g.quadraticCurveTo((z - 0.1) * 60 * C[1] * u, -h * 0.35, (z * 1.12 + z * Math.abs(z) * 0.2) * 58 * C[1] * u, -h); } g.quadraticCurveTo(56 * C[1] * u, -2, 68 * C[1] * u, 3); g.quadraticCurveTo(0, 10 * C[1], -68 * C[1] * u, 3); g.fill(); });
  for (i = 0; i < n + 3; i++) { var w = (hs(i, 2) - 0.5) * 2, v = 60 + 70 * hs(i, 4), r = 2.4 + 3.4 * hs(i, 6); at(g, w * v * 0.95 * el * 1.5, -v * 1.5 * el + 190 * el * el - 4, el * 9 * w, 1, function () { g.globalAlpha = 1 - u01((el - 0.55) * 3); col(g, i % 3 ? '#4c3826' : '#7a5d3e', [-r, r * 0.4, -r * 0.6, -r * 0.8, r * 0.5, -r, r, r * 0.2, r * 0.2, r]); }); } g.restore(); g.globalAlpha = 1;
} });
both(function (big) {
  reg('napoleon', big, {
    cast: function (c) {
      open(c).dim(1.3).castPose(NA.gold).sfx('gandalHorn'); var tx = (c.cx - c.ux) * 16, ty = (c.cy - c.uy) * 16, s = tx < -1 ? -1 : 1; c.fx('napoleon_guns', { x: c.ux, y: c.uy, s: s, big: big, hit: 0.8, fire: big ? 0.34 : 0.2, h: big ? 74 : 56, g: big ? [[-s * 12, -8]] : [[-s * 16, -20], [-s * 22, 2], [-s * 16, 24]], to: big ? [[tx, ty]] : [[tx - 14, ty - 8], [tx + 15, ty - 2], [tx, ty + 13]], dur: 1.1 });
      (big ? [0.34] : [0.2, 0.27, 0.34]).forEach(function (t) { c.at(t, function () { c.boom('quakeHit').shake(big ? 0.3 : 0.14).light(c.ux, c.uy, 36, NA.fire, 0.6, 0.2); }); }); c.at(0.56, function () { c.sfx('fallWhistle'); });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, cols = [NA.fire, NA.gold, NA.ink, NA.smoke]; bang(c, big, 'meteorHit', x, y, NA.gold, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 6, r: big ? 60 : 46, w: 5, c: NA.gold, dust: NA.smoke, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 34 : 26, n: 8, c: NA.fire, dur: 2 }); chips(c, cols);
      if (big) { c.fx('napoleon_boom', { x: x, y: y, lean: c.lite, dur: 0.95 }); c.wash(NA.fire, 0.09, 0.7); } c.at(big ? 0.42 : 0.12, function () { c.fx('napoleon_sun', { x: x, y: y - (big ? 0.9 : 0.6), sz: big ? 1.5 : 1, dur: big ? 1.35 : 1.25 }); });
    } });
});

// ───────── 알렉산드로스 · 매듭과 긴 창의 숲 ─────────
var AL = { rope: '#c79a5a', rope2: '#7c5a30', gold: '#ffd25a', pale: '#fff8dc', steel: '#eaf0fa', ink: '#2a1c12', purple: '#7a3aa8', horse: '#1d1a26' };
// 고르디우스 매듭: 굵은 밧줄이 겹겹이 엮여 적을 감싸고, 한 칼에 둘로 갈라져 풀려 나간다
X.kind('alex_knot', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = X.ease(u01(el / 0.32)), b = max(0, el - p.cut), a = 1 - u01((b - 0.22) * 3), k, i, tg = 1 + 0.1 * (1 - q) * 6; at(g, t[0], t[1] - 4, 0, 1, function () { [-1, 1].forEach(function (h) { if (b <= 0 && h > 0) return; g.save(); if (b > 0) { g.rotate(-0.5); g.beginPath(); g.rect(-90, h < 0 ? -90 : 0, 180, 90); g.clip(); g.translate(h * b * 24, h * b * 46); g.rotate(0.5 + h * b * 1.3); }
      for (k = 0; k < 2; k++) { var P = [], n = Math.floor(60 * q) + 2; for (i = 0; i <= n; i++) { var z = i / 60 * PI * 2 + k * 1.5, r = (21 + 11 * cos(z * 3 + k)) * tg; P.push([cos(z * 2 + k * 2.1) * r, sin(z * 2 + k * 2.1) * r * 0.86]); } g.globalAlpha = a; g.fillStyle = AL.rope2; band(g, P, function () { return 3.7; }); g.fillStyle = AL.rope; band(g, P, function () { return 2.4; }); g.fillStyle = AL.rope2; for (i = 2; i < n; i += 3) at(g, P[i][0], P[i][1], Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) + 0.8, 1, function () { g.fillRect(-2.6, -0.5, 5.2, 1); }); } g.restore(); }); }); g.globalAlpha = 1;
} });
// 긴 창 여덟 자루가 나란히 내질러진다
X.kind('alex_pikes', { L: 1, draw: function (g, p, f, time, V, x, y) { var n = 7, i, q = f < 0.4 ? out(f * 3.4) : 1 - (f - 0.4) * 0.7, a = f < 0.55 ? 1 : (1 - f) / 0.45; frame(g, x, y - 4, p.a, function () { for (i = 0; i < n; i++) { var s = (i - 3) * 8.5, d = p.len * q - Math.abs(i - 3) * 7 + (i % 2 ? 5 : 0); g.globalAlpha = a; g.fillStyle = AL.ink; g.fillRect(d - 92, s - 1.8, 86, 3.6); g.fillStyle = AL.rope; g.fillRect(d - 92, s - 1, 86, 2); g.fillStyle = AL.gold; g.fillRect(d - 9, s - 2.6, 4, 5.2); col(g, AL.steel, [d - 5, s - 3.4, d + 13, s, d - 5, s + 3.4]); } }); g.globalAlpha = 1; } });
// 부케팔로스: 앞발을 들었다가 뛰어들며 긴 창으로 꿰뚫는다
X.kind('alex_horse', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = Math.pow(u01((el - p.hit + 0.16) / 0.16), 2), a = min(1, el * 7) * (1 - u01((el - p.hit - 0.28) * 3.4)), d = -52 + 34 * q, k = V.calmN ? 0 : sin(el * 20) * (q ? 1 : 0.4); at(g, t[0] + p.s * d, t[1] - 2, p.s * (-0.62 * (1 - q)), [p.s * 1.35, 1.35], function () { g.globalAlpha = a * 0.6; at(g, 0, -1.4, 0, 1.07, function () { horse(g, [AL.gold, AL.gold], k); rider(g, [AL.gold, AL.gold]); }); g.globalAlpha = a; horse(g, [AL.horse, '#3a3348'], k); col(g, AL.purple, [-5, -34, -30, -30 + k * 3, -36, -14, -22, -18, -10, -12, 4, -20]); rider(g, [AL.gold, '#d8a070']); col(g, AL.gold, [-5, -43, -2, -48, 5, -47, 7, -42]); col(g, W, [-2, -47, -9, -54, 1, -54, 7, -48]);
    g.fillStyle = AL.rope; g.fillRect(-26, -27, 78, 2.4); col(g, AL.steel, [51, -30, 72, -26, 51, -22]); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.36, 0.54, 0.72, 1.3] : [0.34, 0.86], l0 = B.length - 1;
  if (!U.combo('w_alexander' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.1, desc: '5칸 안의 적에게 달려들어 긴 창으로 세 번 찌르고, 말과 함께 뛰어들어 꿰뚫는다. 모두 더해 430%, 방어 −40% (14초), 게이지를 크게 깎는다. 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' }
    : { beats: B, w: [1, 2.8], k: 1.05, desc: '5칸 안의 적에게 달려들어 굵은 매듭으로 조인 뒤, 매듭째 한 칼에 벤다. 모두 더해 340%, 방어를 30% 깎는다 (12초). 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' })) return;
  reg('alexander', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.45).castPose(AL.gold).sfx('leap').light(c.ux, c.uy, 34, AL.gold, 0.5, 0.4); var t = tgt(c); if (!c.calm) c.ghost(-cos(c.a0) * 0.8, -sin(c.a0) * 0.8, AL.gold, 0.4, 0.5); if (!big) c.fx('alex_knot', { x: c.cx, y: c.cy, tid: t.id, lx: c.cx, ly: c.cy, cut: B[1], dur: B[1] + 0.6 }); else c.at(0.86, function () { c.sfx('charge'); c.fx('alex_horse', { x: c.cx, y: c.cy, tid: t.id, lx: c.cx, ly: c.cy, s: c.s, hit: 0.44, dur: 1.1 }); }); },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0, cols = [AL.gold, AL.pale, big ? AL.steel : AL.rope]; if (!last) { chips(c, cols, 6); c.sfx(big ? 'slash' : 'guard').shake(0.18); if (big) c.fx('alex_pikes', { x: t.x - cos(a) * 3.4, y: t.y - sin(a) * 3.4, a: a, len: 68, dur: 0.3 }); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)); c.fx('uf_slit', { x: t.x, y: t.y, lx: t.x, ly: t.y, jx: 0, jy: -4, a: big ? a : -0.5, len: big ? 130 : 104, w: 4.6, core: AL.pale, c: AL.gold, dur: 0.5 }); bang(c, big, big ? 'quakeHit' : 'yoruCut', t.x, t.y, AL.pale, cols, big ? a : -PI / 2, big ? 0.9 : 3); if (big) { c.wash(AL.purple, 0.08, 0.8).streak(8, a, AL.gold, 0.4, 0.25); c.fx('shock', { x: t.x, y: t.y + 0.2, r0: 6, r: 48, w: 4, c: AL.gold, dust: AL.rope, dur: 0.5 }); } c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 28 : 20, n: 7, c: AL.gold, dur: 1.8 });
    } });
});

// ───────── 곽재우 · 여럿으로 보이는 붉은 옷 ─────────
var GJ = { red: '#e0283a', deep: '#7a0f1e', hot: '#ff6a4a', ink: '#1a1218', steel: '#f2ece4', gold: '#ffcf6a' };
function hong(g, sw) {      // 붉은 옷의 장수: 갓, 너른 소매, 비껴 든 칼 (+x 를 본다)
  col(g, GJ.red, [-6, -20, 6, -20, 9, -10, 11, 12, 3, 9, -4, 13, -13, 9, -9, -8]); col(g, GJ.red, [3, -19, 20, -13, 21, -3, 12, -8, 4, -10]); col(g, GJ.deep, [-5, -19, -18, -8, -20, 3, -12, -4, -4, -9]); g.fillStyle = GJ.gold; g.fillRect(-7, -7, 15, 2); ball(g, '#e8b48c', 1, -24, 4.6); col(g, GJ.ink, [-12, -26, -4, -28.4, -3.4, -36, 5, -36, 5.6, -28.4, 14, -26, 1, -24.6]); at(g, 20, -8, sw, 1, function () { col(g, GJ.steel, [0, -1.4, 26, -4, 31, -2, 25, 0.8, 0, 1.4]); g.fillStyle = GJ.gold; g.fillRect(-1.4, -3, 2.6, 6); });
}
// 분신들: 둘레 곳곳에 번갈아 나타나 베고 사라진다. 각성은 모두가 가운데로 모여든다
X.kind('gwakjaeu_many', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = p.n, i, o = []; for (i = 0; i < n; i++) o.push(i); o.sort(function (A, B) { return sin(A / n * PI * 2) - sin(B / n * PI * 2); });
  o.forEach(function (i) { var t = el - i * p.gap * (i % 2 ? 1 : 0.8), z = i / n * PI * 2 + 0.3, u = out(t * 7), m = p.in ? X.ease(u01((el - p.in) * 5)) : 0, a = u * (p.in ? 1 - u01((el - p.in - 0.2) * 6) : 1 - u01((t - 0.42) * 4)), R = p.r * (0.6 + 0.4 * u) * (1 - 0.8 * m), s = cos(z) < 0 ? -1 : 1; if (t <= 0 || a <= 0) return; at(g, x + cos(z) * R, y + 4 + sin(z) * R * 0.66, 0, [s * p.z, p.z], function () { g.globalAlpha = a * 0.3; g.fillStyle = GJ.hot; g.translate(-7 * s * (1 - u), 0); poly(g, [-34, -12, 6, -22, 10, 8, -30, 6]); g.globalAlpha = a; hong(g, -1.2 + 2 * u01(t * 6 - 0.6)); }); if (t < 0.3) at(g, x + cos(z) * (R + 14), y - 6 + sin(z) * R * 0.66, s > 0 ? 0 : PI, 1, function () { g.globalAlpha = a * (1 - u01((t - 0.16) * 7)); g.fillStyle = GJ.steel; g.beginPath(); g.arc(-6, 0, 24, -1.2, 0.9); g.quadraticCurveTo(12, -2, 2, -22); g.fill(); }); }); g.globalAlpha = 1;
} });
// 하늘에서 내려온 붉은 옷: 두 소매를 벌린 큰 옷자락이 펄럭이며 내려와 둘레를 감싼다
X.kind('gwakjaeu_robe', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / 0.4)), a = min(1, el * 7) * (1 - u01((el - 0.62) * 4)), w = V.calmN ? 0 : sin(el * 10) * 3, i; at(g, x, y - 26 - 46 * (1 - q), 0, 1 + 0.12 * u01((el - 0.6) * 4), function () { [[GJ.gold, 1.05], [GJ.red, 1]].forEach(function (C) { g.save(); g.scale(C[1], C[1]); g.globalAlpha = a * 0.92; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-9, -30); g.lineTo(-40, -30 - w); g.quadraticCurveTo(-62, -26, -66, -10 + w); g.lineTo(-60, 12 - w); g.lineTo(-52, 2); g.lineTo(-42, 9 + w); g.lineTo(-34, -6); g.lineTo(-20, -8); g.lineTo(-30, 34); g.lineTo(-18, 27 + w); g.lineTo(-8, 37); g.lineTo(0, 28); g.lineTo(9, 37 - w); g.lineTo(18, 27); g.lineTo(30, 34); g.lineTo(20, -8); g.lineTo(34, -6); g.lineTo(42, 9 - w); g.lineTo(52, 2); g.lineTo(60, 12 + w); g.lineTo(66, -10 - w); g.quadraticCurveTo(62, -26, 40, -30 + w); g.lineTo(9, -30); g.lineTo(0, -20); g.closePath(); g.fill(); g.restore(); }); g.fillStyle = GJ.deep; for (i = -1; i < 2; i += 2) { poly(g, [i * 10, -29, i * 2, -14, i * 5, -14]); poly(g, [i * 22, -26, i * 56, -16, i * 50, -2]); poly(g, [i * 12, 0, i * 20, 26, i * 13, 24]); } col(g, GJ.steel, [-9, -30, 0, -18, 9, -30, 12, -30, 1, 6, -2, 6, -12, -30]); g.fillStyle = GJ.gold; g.fillRect(-20, -5, 40, 4); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('gwakjaeu', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.1).castPose(GJ.red).sfx('swoosh').light(c.ux, c.uy, 40, GJ.red, 0.5, 0.5); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [GJ.red, GJ.hot, GJ.steel], i; chips(c, cols); c.sfx('slash').shake(0.18).stop(0.04); if (big) { c.fx('gwakjaeu_robe', { x: x, y: y, dur: 0.9 }); c.wash(GJ.deep, 0.09, 1); }
      c.at(big ? 0.5 : 0.02, function () { c.fx('gwakjaeu_many', { x: x, y: y, r: big ? 48 : 38, n: big ? 8 : 6, gap: big ? 0.035 : 0.08, z: big ? 0.85 : 0.78, in: big ? 0.52 : 0, dur: big ? 0.95 : 1.1 }); }); for (i = 0; i < 4; i++) (function (i) { c.at((big ? 0.55 : 0.1) + i * 0.1, function () { c.sfx(i % 2 ? 'soroCut' : 'slash').shake(0.12); }); })(i);
      if (big) c.at(1.1, function () { bang(c, true, 'yoruCut', x, y, GJ.hot, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: 56, w: 5, c: GJ.red, dust: GJ.deep, dur: 0.5 }); c.hits(function (hx, hy, k) { c.fx('uf_slit', { x: hx, y: hy, lx: hx, ly: hy, jx: 0, jy: -3, a: 0.7 - k * 0.9, len: 46, w: 3, core: GJ.steel, c: GJ.red, dur: 0.35 }); }, 4); });
    } });
});

// ───────── 강감찬 · 터지는 둑 ─────────
var GK = { deep: '#123f63', blue: '#2f86c4', sky: '#8fd6f2', foam: '#f2fcff', wood: '#8a5f38', wood2: '#573820', hide: '#a98a62' };
function wall(g, h, th, k, sd, a) {      // 앞으로 말리는 물마루 (+x 로 나아가는 단면을 위에서 본 모습: 너비 h, 두께 th)
  var i, n = 9; [[GK.foam, 1.14, 0], [GK.blue, 1, -3], [GK.deep, 0.62, -9]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-th + C[2], -h * 0.8); for (i = 0; i <= n; i++) { var t = i / n * 2 - 1; g.quadraticCurveTo(th * 0.6 * (1 - t * t) * C[1] + C[2] + 9 * hs(i + k, sd), h * (t - 0.11), th * 0.45 * (1 - t * t) + C[2], h * t * C[1]); } g.lineTo(-th + C[2], h * 0.8); g.quadraticCurveTo(-th * 0.4, 0, -th + C[2], -h * 0.8); g.fill(); });
}
// 쇠가죽으로 이은 통나무 둑: 물이 새다가 터지고, 통나무가 물에 실려 구른다
X.kind('gang_dam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, b = max(0, el - p.hit), a = min(1, el * 12) * (1 - u01((b - 0.4) * 3)), q = X.ease(u01(b / 0.42)), k = V.calmN ? 0 : Math.floor(el * 14), i, h = p.big ? 30 : 24, L = p.len; frame(g, x, y - 2, p.a, function () {
    if (b > 0) { g.globalAlpha = a * 0.55; g.fillStyle = GK.blue; g.beginPath(); g.moveTo(8, -9); g.quadraticCurveTo(L * q * 0.4, -h * 0.9, L * q, -h * 0.8); g.lineTo(L * q, h * 0.8); g.quadraticCurveTo(L * q * 0.4, h * 0.9, 8, 9); g.fill(); for (i = 0; i < 8; i++) { g.save(); g.translate(14 + (L * q - 20) * hs(i, 5), (hs(i, 7) - 0.5) * h * 1.3); g.globalAlpha = a * 0.8; g.fillStyle = i % 2 ? GK.foam : GK.sky; lens(g, -11, 11, 1.4); g.fill(); g.restore(); } g.save(); g.translate(L * q, 0); wall(g, h, 24, k, p.sd, a); g.restore(); }
    else for (i = 0; i < 3; i++) { var u = u01(el * 5 - i * 0.2); g.globalAlpha = a * 0.9; g.fillStyle = i % 2 ? GK.foam : GK.sky; g.save(); g.translate(14, (i - 1) * 11); lens(g, 0, L * 0.72 * u, 3); g.fill(); g.restore(); }
    for (i = 0; i < 7; i++) { var s = (i - 3) * (h * 0.32), d = 12 + (b > 0 ? L * q * (0.55 + 0.4 * hs(i, 3)) : (V.calmN ? 0 : sin(el * 60 + i) * 0.7)), r = PI / 2 + (b > 0 ? b * 9 * (hs(i, 4) - 0.5) * 2 : 0); at(g, d, s, r, 1, function () { g.globalAlpha = a; g.fillStyle = GK.wood2; g.fillRect(-h * 0.24, -4, h * 0.48, 8); g.fillStyle = GK.wood; g.fillRect(-h * 0.24, -3, h * 0.48, 4); g.fillStyle = GK.hide; g.fillRect(-1.6, -4.4, 3.2, 8.8); }); } }); g.globalAlpha = 1;
} });
// 귀주의 물길: 길 양쪽에서 산만 한 물마루가 서서 가운데로 무너져 덮친다
X.kind('gang_jaws', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), q = Math.pow(u01((el - p.hit + 0.18) / 0.2), 1.6), a = min(1, el * 8) * (1 - u01((el - p.hit - 0.25) * 3)), i, n = 8, k = V.calmN ? 0 : el * 7; frame(g, x, y - 2, p.a, function () { [-1, 1].forEach(function (s) { var B = 52 - 30 * q, H = (34 + 6 * up) * up; [[GK.foam, 1, 0], [GK.sky, 0.86, 2], [GK.blue, 0.74, 4], [GK.deep, 0.42, 8]].forEach(function (C) { g.globalAlpha = a * 0.95; g.fillStyle = C[0]; g.beginPath(); g.moveTo(6, s * (B + 10)); for (i = 0; i < n; i++) { var X1 = 8 + p.len * (i + 1) / n, w = H * C[1] * (0.8 + 0.25 * sin(i * 1.9 + k)); g.quadraticCurveTo(X1 - p.len / n * 0.2, s * (B + 6 - w * 1.25), X1, s * (B + 4 - w * 0.55)); } g.lineTo(14 + p.len, s * (B + 10)); g.closePath(); g.fill(); }); }); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('gangkamchan', big, {
    cast: function (c) { open(c).dim(1.5).castPose(GK.sky).sfx('charge').light(c.ux, c.uy, 36, GK.sky, 0.5, 0.5); var L = big ? 108 : 92; if (big) c.fx('gang_jaws', { x: c.ux, y: c.uy, a: c.a0, len: L, hit: 0.7, dur: 1.35 }); else c.fx('gang_dam', { x: c.ux, y: c.uy, a: c.a0, len: L, hit: 0.62, dur: 1.4 }); },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 3.2), cols = [GK.foam, GK.sky, GK.blue]; chips(c, cols, big ? 4 : 5); if (!last) { c.sfx('swoosh').shake(0.14); c.at(0.3, function () { c.sfx('charge').shake(0.16); }); return; }
      bang(c, big, 'quakeHit', m[0], m[1], GK.foam, cols, -PI / 2, 2.8); c.sfx('swoosh'); if (big) c.wash(GK.deep, 0.1, 0.9); c.fx('stain', { x: m[0], y: m[1] + 0.3, r: big ? 40 : 32, c: GK.deep, c2: GK.blue, dur: 2 }); c.fx('emit', { x: m[0], y: m[1], rate: 16, n: 2, dur: 0.5, cols: cols, o: { spd: 40, up: 80, life: 0.6, grav: 190, size: 2 }, sp: 40 }); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: big ? 104 : 88, w: 2, c: GK.blue, c2: GK.foam, grow: 0.2, dur: 2 });
    } });
});

// ───────── 온달 · 달리는 말과 산성 ─────────
var ON = { coat: '#6e4a2c', mane: '#2a1b12', robe: '#4f8a5a', skin: '#e0a878', gold: '#ffd05c', pale: '#fff6d8', dust: '#c8ad80', stone: '#a7a296', dark: '#5f5a52', wood: '#8a5a34' };
// 나무칼: 감은 손잡이, 둥근 코등이, 나뭇결 진 넓은 날 (자루가 원점, 끝이 +x)
function woodsword(g) { col(g, ON.mane, [7, -4.6, 40, -5.6, 50, 0, 40, 4.6, 7, 4]); col(g, ON.wood, [8, -3.4, 39, -4.3, 47, 0, 39, 3.4, 8, 2.8]); col(g, ON.dust, [8, -3.4, 39, -4.3, 44, -1.8, 8, -1.2]); g.fillStyle = ON.mane; for (var i = 0; i < 4; i++) g.fillRect(12 + i * 8, (i % 2 ? 1 : 0), 6, 0.8); g.fillRect(-9, -2.4, 15, 4.8); ball(g, ON.mane, 6, 0, 2.6, 6); ball(g, ON.gold, 6, 0, 1.6, 4.8); g.fillStyle = ON.gold; for (i = 0; i < 3; i++) g.fillRect(-7 + i * 4, -2.4, 1.6, 4.8); }
// 위로 달릴 때는 뒷모습(up = 1), 아래로 달릴 때는 앞모습
function rideV(g, up, k, C) { var i, b = C || [ON.coat, ON.mane, ON.robe, ON.skin, ON.wood]; [-1, 1].forEach(function (d) { var L = d * k; g.fillStyle = b[0]; poly(g, [d * 4, -2, d * 13, -4, d * 13.6, 9 + 6 * L, d * 11, 19 + 6 * L, d * 6, 19 + 6 * L, d * 6.4, 8]); g.fillStyle = b[1]; g.fillRect(d * 8.4 - 3.4, 18 + 6 * L, 6.8, 4); });
  if (up) { ball(g, b[0], 0, -32, 5, 9); poly(g, [-5, -36, -7, -45, -1.6, -40, 1.6, -40, 7, -45, 5, -36]); } ball(g, b[0], 0, -8, 15.6, 14); if (up) { g.fillStyle = b[1]; g.beginPath(); g.moveTo(-3.6, -14); g.quadraticCurveTo(-8 + 3 * k, 2, -3 + 5 * k, 17); g.quadraticCurveTo(1 + 5 * k, 12, 3 + 5 * k, 17); g.quadraticCurveTo(8 + 3 * k, 2, 3.6, -14); g.fill(); }
  g.fillStyle = b[2]; poly(g, [-9, -19, -8, -38, -4, -42, 4, -42, 8, -38, 9, -19]); poly(g, [-9, -20, -16, -8, -12, -2, -7, -12]); poly(g, [9, -20, 16, -8, 12, -2, 7, -12]); ball(g, b[3], 0, -47, 5.6); ball(g, b[1], 0, up ? -47.6 : -50.6, 5.8, up ? 5.8 : 3.4); ball(g, b[1], 0, -55, 2.7); if (!up && !C) { ball(g, ON.mane, -2, -46.4, 0.9); ball(g, ON.mane, 2, -46.4, 0.9); }
  if (!up) { g.fillStyle = b[1]; poly(g, [-7, -24, 0, -33, 7, -24, 5, -8, -5, -8]); g.fillStyle = b[0]; poly(g, [-6, -25, -8, -34, -3, -29, 3, -29, 8, -34, 6, -25, 4.6, -5, 3, 0, -3, 0, -4.6, -5]); if (!C) { ball(g, ON.pale, 0, -18, 1.8, 5); ball(g, ON.mane, -4, -19, 1.2, 1.7); ball(g, ON.mane, 4, -19, 1.2, 1.7); ball(g, ON.mane, -1.6, -2.4, 0.8); ball(g, ON.mane, 1.6, -2.4, 0.8); } }
}
// 평강이 길러 준 말: 달리는 길을 그대로 따라 달린다 (꺾이면 함께 꺾인다). 지나간 길에는 흙먼지 뭉치와 발굽 자국만 남는다
X.kind('ondal_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.go - 0.18) * 4)), i, k = V.calmN ? 0.4 : sin(el * 24), H = along(p.P, q), vt = Math.abs(cos(H[2])) < 0.4, up = sin(H[2]) < 0; for (i = 0; i < 12; i++) { var t = i / 12; if (t >= q) break; var A = along(p.P, t), b = u01((q - t) * 1.5 + max(0, el - p.go) * 1.6), n = i % 2 ? 1 : -1, dx = -sin(A[2]) * n * (5 + 9 * b), dy = cos(A[2]) * n * (5 + 7 * b); g.globalAlpha = a * 0.7; ball(g, ON.mane, x + A[0] - sin(A[2]) * n * 5, y + 11 + A[1] + cos(A[2]) * n * 4, 2.6, 1.7); g.globalAlpha = a * 0.62 * (1 - b); ball(g, ON.dust, x + A[0] + dx, y + 8 + A[1] + dy - 9 * b, 5 + 9 * b, 4 + 6 * b); }
  var s = cos(H[2]) < -0.1 || (vt && p.s < 0) ? -1 : 1, z = p.big ? 1.05 : 0.92, sw = u01((q - 0.45) * 2.2); at(g, x + H[0], y - (vt ? 2 : 6) + H[1] - Math.abs(k) * 3, vt ? 0.03 * k : 0.06 * k, [s * z, z], function () { if (vt) { g.globalAlpha = a * 0.5; at(g, 0, 1, 0, 1.08, function () { rideV(g, up, k, [ON.gold, ON.gold, ON.gold, ON.gold]); }); g.globalAlpha = a; if (up) at(g, 14, -14, -PI / 2 - 0.9 + 1.3 * sw, 1, function () { woodsword(g); }); rideV(g, up, k); if (!up) at(g, 14, -14, -PI / 2 + 0.5 + 1.5 * sw, 1, function () { woodsword(g); }); return; }
    g.globalAlpha = a * 0.55; at(g, 0, -1, 0, 1.07, function () { horse(g, [ON.gold, ON.gold], k); rider(g, [ON.gold, ON.gold]); }); g.globalAlpha = a; horse(g, [ON.coat, ON.mane], k); rider(g, [ON.robe, ON.skin]); g.fillStyle = ON.mane; g.beginPath(); g.arc(1, -42.4, 5.4, PI, 6.3); g.fill(); ball(g, ON.mane, -1, -49, 2.6); at(g, 10, -27, -1.15 + 1.5 * sw, 1, function () { woodsword(g); }); }); g.globalAlpha = 1;
} });
// 아차산의 성벽: 길이 어느 쪽이든 늘 가로로 넓은 돌담으로 선다. 들이받힌 데부터 무너져 옆으로 번진다 (옆으로 달릴 때는 적을 가리지 않게 길 끝 너머에)
X.kind('ondal_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 6), a = min(1, el * 9) * (1 - u01((el - p.hit - 0.62) * 3.4)), i, j, sd0 = Math.abs(cos(p.a)) > 0.7, R = sd0 ? 3 : 5, ix = sd0 ? -cos(p.a) * 39 : 0; g.save(); g.translate(x, y + 8);
  for (j = 0; j < 4; j++) for (i = -R; i <= R; i++) { if (j === 3 && (i + R) % 2) continue; var id = j * 11 + i + R, X0 = i * 13 + (j === 1 ? 5 : 0), Y0 = -j * 9.6 * up, b = max(0, el - p.hit - Math.abs(X0 - ix) * 0.0042 - (3 - j) * 0.012), v = 26 + 46 * hs(id, 3), sd = X0 - ix ? (X0 < ix ? -1 : 1) : (hs(id, 5) < 0.5 ? -1 : 1); at(g, X0 + (sd * v * 0.7 * hs(id, 6) + cos(p.a) * v * 1.3) * b, Y0 + sin(p.a) * v * 0.8 * b - 78 * b * (0.35 + hs(id, 7)) + 200 * b * b, b * 9 * (hs(id, 9) - 0.5), 1, function () { g.globalAlpha = a; g.fillStyle = ON.dark; g.fillRect(-7, -5.4, 14, 10.8); g.fillStyle = ON.stone; g.fillRect(-6, -4.5, 11.6, 8); g.globalAlpha = a * 0.5; g.fillStyle = ON.pale; g.fillRect(-6, -4.5, 11.6, 1.6); }); }
  var d = el - p.hit; if (d > 0) for (i = 0; i < 7; i++) { g.globalAlpha = 0.5 * (1 - u01((d - 0.1) * 2)); ball(g, ON.dust, ix + (i - 3) * 19 * out(d * 3), -4 - 8 * hs(i, 3), 15 * out(d * 5), 9 * out(d * 5)); } g.restore(); g.globalAlpha = 1;
} });
both(function (big) {
  reg('ondal', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.1).castPose(ON.gold).sfx('leap').light(c.ux, c.uy, 34, ON.gold, 0.5, 0.4); },
    beat: function (c) {
      var P = way(c), n = P.length - 1, e = [c.o[0] + P[n][0], c.o[1] + P[n][1]], a = Math.atan2(P[n][1] - P[n - 1][1], P[n][0] - P[n - 1][0]), go = big ? 0.5 : 0.42, cols = [ON.gold, ON.dust, ON.pale]; function wall() { c.fx('ondal_wall', { x: e[0] + cos(a) * 3.3, y: e[1] + sin(a) * 1.1, a: a, hit: go, dur: go + 0.9 }); } if (big && sin(a) <= 0.5) wall(); c.fx('ondal_ride', { x: c.o[0], y: c.o[1], P: P, s: c.s, big: big, go: go, dur: go + 0.45 }); chips(c, cols); c.sfx('quakeHit').shake(0.18);
      [0.12, 0.24, 0.36].forEach(function (t) { c.at(t, function () { c.sfx('quakeHit').shake(0.12); }); }); if (big && sin(a) > 0.5) wall();
      c.at(go, function () { bang(c, big, big ? 'meteorHit' : 'quakeHit', e[0], e[1], ON.pale, big ? [ON.stone, ON.dark, ON.gold] : cols, a, 1); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: big ? 56 : 38, w: 4, c: ON.gold, dust: ON.dust, dur: 0.5 }); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: big ? 30 : 20, n: 7, c: ON.gold, dur: 1.8 }); if (!big) c.fx('uf_slit', { x: e[0], y: e[1], lx: e[0], ly: e[1], jx: 0, jy: -4, a: a + 0.9 * c.s, len: 66, w: 4.4, core: ON.pale, c: ON.gold, dur: 0.45 }); });
    } });
});

// ───────── 뮬란 · 무너지는 눈산 ─────────
var MU = { snow: '#f7fbff', shade: '#b9d0ea', deep: '#6f93bd', rock: '#4a5a74', fire: '#ff7a2e', gold: '#ffd45e', red: '#d8303a', pink: '#ffd3e2', rose: '#f08cb4' };
// 등 뒤의 눈산: 불화살이 봉우리에 꽂히고, 눈 이불이 주저앉는다
X.kind('mulan_peak', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 7), b = u01((el - p.hit) * 2.6), a = min(1, el * 10) * (1 - u01((el - 0.62) * 3)), X0 = x - cos(p.a) * 26, Y0 = y - 6 - sin(p.a) * 20, H = 64 * up; g.globalAlpha = a; col(g, MU.rock, [X0 - 50, Y0, X0 - 26, Y0 - H * 0.52, X0 - 17, Y0 - H * 0.46, X0, Y0 - H, X0 + 15, Y0 - H * 0.56, X0 + 24, Y0 - H * 0.6, X0 + 50, Y0]); col(g, MU.deep, [X0, Y0 - H, X0 + 15, Y0 - H * 0.56, X0 + 24, Y0 - H * 0.6, X0 + 50, Y0, X0 + 8, Y0]);
  g.globalAlpha = a * (1 - b); var d = b * 30; g.save(); g.beginPath(); g.moveTo(X0 - 50, Y0 + 4); g.lineTo(X0, Y0 - H - 6); g.lineTo(X0 + 50, Y0 + 4); g.clip(); col(g, MU.snow, [X0 - 34, Y0 - H * 0.3 + d, X0 - 26, Y0 - H * 0.56 + d, X0 - 17, Y0 - H * 0.5 + d, X0, Y0 - H - 4 + d, X0 + 15, Y0 - H * 0.6 + d, X0 + 24, Y0 - H * 0.64 + d, X0 + 34, Y0 - H * 0.36 + d, X0 + 24, Y0 - H * 0.26 + d, X0 + 14, Y0 - H * 0.4 + d, X0 + 4, Y0 - H * 0.22 + d, X0 - 8, Y0 - H * 0.42 + d, X0 - 20, Y0 - H * 0.2 + d]); g.restore();
  var u = u01(el / p.hit), ax = x + (X0 - x) * u, ay = y - 8 + (Y0 - H * 0.8 - y + 8) * u - 12 * sin(PI * u); if (el < p.hit + 0.16) { g.globalAlpha = 1; at(g, ax, ay, Math.atan2(Y0 - H * 0.8 - y, X0 - x), 1, function () { g.fillStyle = MU.red; g.fillRect(-20, -0.9, 20, 1.8); col(g, MU.fire, [-4, -5, 9, 0, -4, 5, -16, 0]); col(g, MU.gold, [-2, -2.6, 6, 0, -2, 2.6, -8, 0]); }); if (u >= 1) { ball(g, MU.fire, ax, ay, 13); ball(g, MU.gold, ax, ay, 8); } } g.globalAlpha = 1;
} });
// 눈사태: 뭉게뭉게 앞으로 구르는 눈의 머리. 각성은 그 속에서 눈으로 빚은 말 셋이 달려 나온다
X.kind('mulan_snow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.12) * 3.2)), D = p.len * q, i, j, k = V.calmN ? 0 : el * 7, w = p.big ? 31 : 27, B = []; frame(g, x, y, p.a, function () { g.globalAlpha = a * 0.6; g.fillStyle = MU.shade; g.beginPath(); g.moveTo(2, -10); g.quadraticCurveTo(D * 0.5, -w * 1.1, D, -w * 0.9); g.lineTo(D, w * 0.9); g.quadraticCurveTo(D * 0.5, w * 1.1, 2, 10); g.fill(); });
  for (j = 0; j < 3; j++) for (i = 0; i < 7; i++) { var s = (i - 3) / 3 * w * (1 - j * 0.12), d = D - j * 12 - Math.abs(i - 3) * 2.6 + 3 * sin(k + i * 2 + j); if (d < 4) continue; B.push([x + cos(p.a) * d - sin(p.a) * s, y - 4 + sin(p.a) * d + cos(p.a) * s - 5 * Math.abs(sin(k * 0.8 + i + j * 2)), 9.5 + 3.5 * hs(i + j * 7, p.sd)]); } B.sort(function (A, C) { return A[1] - C[1]; }); g.globalAlpha = a; [[MU.deep, 1.5, 3], [MU.shade, 0, 1.2], [MU.snow, -2, -1.8]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); B.forEach(function (b) { g.moveTo(b[0] + b[2], b[1]); g.arc(b[0], b[1] + C[2], max(2, b[2] + C[1]), 0, 7); }); g.fill(); });
  if (p.big) for (i = 0; i < 3; i++) { d = D + 8 + (i === 1 ? 12 : 0); s = (i - 1) * 21; var S = cos(p.a) < -0.1 ? -1 : 1; at(g, x + cos(p.a) * d - sin(p.a) * s, y - 5 + sin(p.a) * d + cos(p.a) * s, 0, [S * 0.72, 0.72], function () { g.globalAlpha = a; at(g, 0, 0, 0, 1.08, function () { horse(g, [MU.deep, MU.deep], sin(k * 3 + i)); }); horse(g, [MU.snow, MU.shade], sin(k * 3 + i)); g.fillStyle = MU.deep; g.fillRect(31, -30, 2.4, 2); }); } g.globalAlpha = 1;
} });
// 목란꽃: 흰 꽃잎이 두 겹으로 벌어진다
X.kind('mulan_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, j, a = X.env(f, 0.06, 0.35); at(g, x, y - 4, 0, [1, 0.78], function () { for (j = 0; j < 2; j++) for (i = 0; i < 6; i++) { var u = out(f * 4 - j * 0.3 - i * 0.05); if (u <= 0) continue; at(g, 0, 0, i * PI / 3 + j * PI / 6, 1, function () { var L = (j ? 26 : 42) * u, w = (j ? 11 : 15) * u; [[MU.rose, 1.08], [MU.pink, 1], [MU.snow, 0.84]].forEach(function (C) { g.globalAlpha = a * 0.96; g.fillStyle = C[0]; g.beginPath(); g.moveTo(1, 0); g.bezierCurveTo(L * 0.2, -w * 1.3 * C[1], L * 0.85, -w * 1.2 * C[1], L * C[1], 0); g.bezierCurveTo(L * 0.85, w * 1.2 * C[1], L * 0.2, w * 1.3 * C[1], 1, 0); g.fill(); }); }); } g.globalAlpha = a; ball(g, MU.gold, 0, 0, 6 * out(f * 5)); ball(g, MU.red, 0, 0, 3 * out(f * 5)); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('mulan', big, {
    cast: function (c) { open(c).dim(1.4).castPose(MU.red).pose('back', 0.14, 4).sfx('swoosh').light(c.ux, c.uy, 34, MU.fire, 0.5, 0.3); c.fx('mulan_peak', { x: c.ux, y: c.uy, a: c.a0, hit: 0.15, dur: 1 }); c.at(0.24, function () { c.fx('mulan_snow', { x: c.o[0], y: c.o[1], a: c.a0, len: big ? 112 : 96, big: big, go: 0.56, dur: 1.05 }); c.sfx('quakeHit').shake(0.2); }); },
    beat: function (c, i, last) {
      var a = c.a0, e = on(c, big ? 6 : 5), m = on(c, 3.4), cols = [MU.snow, MU.shade, MU.pink]; chips(c, last ? cols : [MU.fire, MU.gold, MU.snow]); if (!last) { c.boom('fire').shake(0.14); return; }
      bang(c, big, 'quakeHit', e[0], e[1], MU.snow, cols, a, 1.4); c.sfx('swoosh'); c.fx('stain', { x: m[0], y: m[1] + 0.3, r: big ? 40 : 34, c: MU.deep, c2: MU.snow, dur: 2 }); c.fx('emit', { x: m[0], y: m[1], rate: 14, n: 2, dur: 0.5, cols: cols, o: { spd: 34, up: 40, life: 0.9, grav: 30, size: 2 }, sp: 44 });
      if (big) c.at(0.16, function () { c.fx('mulan_bloom', { x: m[0], y: m[1], dur: 1.15 }); c.sfx('buff').spray(m[0], m[1], [MU.pink, MU.snow, MU.rose], 14, -PI / 2, 3, { spd: 60, up: 40, life: 1, grav: 26, size: 2 }); });
    } });
});

// ───────── 키르아 · 무거운 요요와 튀는 발자국 ─────────
var KL = { ink: '#141c30', steel: '#c9d6ea', gray: '#6d7c99', volt: '#8fe6ff', blue: '#3f9bff', pale: '#f2fdff', violet: '#8c7bff' };
function jag(x0, y0, x1, y1, n, j, sd) { var P = [], i, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1; for (i = 0; i <= n; i++) { var o = i && i < n ? (hs(i, sd) - 0.5) * j * (i % 2 ? 2 : -2) : 0; P.push([x0 + dx * i / n - dy / L * o, y0 + dy * i / n + dx / L * o]); } return P; }
function volt(g, a, P, w) { [[KL.blue, 2.3, 0.35], [KL.volt, 1, 1], [KL.pale, 0.42, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return w * C[1] * (1 - 0.55 * v); }); }); }
// 쇳덩이 요요 둘: 전기 줄에 매달려 양옆에서 휘돌아 와 맞부딪친다
X.kind('killua_yoyo', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = X.ease(u01(el / p.hit)), b = max(0, el - p.hit), a = min(1, el * 14) * (1 - u01((b - 0.32) * 4)), k = V.calmN ? 0 : Math.floor(el * 18), hx = p.hx * 16 + 8, hy = p.hy * 16 + 2; [-1, 1].forEach(function (s) { var z = p.a + s * (2.5 * (1 - q) + 0.18 + 1.3 * out(b * 2)), R = 46 * (1 - q) + 13 + 32 * out(b * 2.4), X0 = t[0] - cos(z + PI) * R * 0.2 + sin(p.a) * -s * R, Y0 = t[1] - 3 + cos(p.a) * s * R * 0.9 - 26 * sin(PI * q) * 0.6; volt(g, a, jag(X0, Y0, hx, hy, 8, 5, k + s + 3), 1.7); at(g, X0, Y0, V.calmN ? 0 : el * 22 * s, 1, function () { g.globalAlpha = a; ball(g, KL.volt, 0, 0, 12.6); ball(g, KL.ink, 0, 0, 11); ball(g, KL.gray, 0, 0, 9); ball(g, KL.steel, -1, -1, 6.4); ball(g, KL.ink, 0, 0, 2.6); g.fillStyle = KL.pale; g.fillRect(-7.6, -1, 4, 2); g.fillRect(4, -1, 4, 2); }); }); g.globalAlpha = 1;
} });
// 찌릿한 우리: 적을 세로로 가두는 번개 줄
X.kind('killua_cage', { L: 1, draw: function (g, p, f, time, V) { var t = U.follow(V, p), a = X.env(f, 0.08, 0.3) * 0.85, k = V.calmN ? 0 : Math.floor(f * p.dur * 9), i; for (i = 0; i < 5; i++) { var z = i / 5 * PI * 2 + 0.3, X0 = t[0] + cos(z) * 12, Y0 = t[1] + 7 + sin(z) * 5; volt(g, a * (sin(z) > 0 ? 1 : 0.55), jag(X0, Y0, t[0] + cos(z) * 7, Y0 - 26, 5, 4, k + i * 3), 1.2); } g.globalAlpha = 1; } });
// 질풍신뢰: 적 둘레의 점에서 점으로 튀는 발자국. 지나간 줄이 번개 그물로 남는다
X.kind('killua_hops', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.n, i, q = el / p.gap, fin = max(0, el - n * p.gap), a = 1 - u01((fin - 0.1) * 5), k = V.calmN ? 0 : Math.floor(el * 14); function pt(i) { var z = i * 2.4 + 0.5, R = (36 + 14 * hs(i, 4)) * (1 - 0.75 * X.ease(u01(fin * 9))); return [t[0] + cos(z) * R, t[1] - 4 + sin(z) * R * 0.72]; }
  for (i = 0; i < n && i < q; i++) { var A = pt(i), B = pt(i + 1), u = u01(q - i); volt(g, a * (0.45 + 0.55 * u01(1.4 - (q - i) * 0.12)), jag(A[0], A[1], A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 6, 6, i * 5 + k), 2.6); g.globalAlpha = a; g.fillStyle = KL.pale; at(g, A[0], A[1], i, 1, function () { lens(g, -7, 7, 2); g.fill(); g.rotate(PI / 2); lens(g, -7, 7, 2); g.fill(); }); } g.globalAlpha = 1;
} });
// 번개 손톱: 다섯 갈래가 위에서 한 점으로 내리꽂힌다
X.kind('killua_claw', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 7), a = f < 0.4 ? 1 : (1 - f) / 0.6, i, k = V.calmN ? 0 : Math.floor(f * p.dur * 14); for (i = 0; i < 5; i++) { var s = i - 2, X0 = x + s * 21, Y0 = y - 78 + Math.abs(s) * 9; volt(g, a, jag(X0, Y0, X0 + (x + s * 5 - X0) * u, Y0 + (y + 4 - Y0) * u, 7, 8, i * 7 + k), 5.4 - Math.abs(s) * 0.7); } for (i = 0; i < 7; i++) { var z = i / 7 * PI * 2 + 0.2; volt(g, a, jag(x, y + 3, x + cos(z) * 44 * u, y + 3 + sin(z) * 27 * u, 6, 7, i * 3 + k + 9), 2.4); } g.globalAlpha = 1; } });
both(function (big) {
  reg('hannibal', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(KL.volt).sfx('sasukeBirds').light(c.ux, c.uy, 38, KL.volt, 0.6, 0.35); },
    beat: function (c) {
      var t = tgt(c), o = c.o, cols = [KL.volt, KL.pale, KL.blue], q = { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y }; function F(k, w) { for (var i in q) if (w[i] == null) w[i] = q[i]; return c.fx(k, w); } chips(c, cols, 6); c.sfx('slash').shake(0.2).stop(0.05);
      if (!big) { F('killua_yoyo', { hx: o[0], hy: o[1], a: c.a0, hit: 0.24, dur: 0.85 }); c.at(0.24, function () { bang(c, false, 'stibuClang', t.x, t.y, KL.pale, cols, -PI / 2, 3); c.sfx('sasukeBirds'); F('killua_cage', { dur: 1.1 }); c.ring(t.x, t.y, 30, KL.volt, { dur: 0.35, w: 2 }); }); return; }
      F('killua_hops', { n: 10, gap: 0.062, dur: 1 }); for (var i = 0; i < 5; i++) c.at(i * 0.12, function () { c.sfx('soroCut').shake(0.12); }); c.at(0.86, function () { F('killua_claw', { dur: 0.75 }); bang(c, true, 'sasukeBirds', t.x, t.y, KL.pale, cols, -PI / 2, 3); c.sfx('quakeHit').wash(KL.ink, 0.1, 0.8); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 32, n: 9, c: KL.volt, dur: 2 }); }); c.at(1.15, function () { F('killua_cage', { dur: 1 }); });
    } });
});

// ───────── 자라키 켄파치 · 해골 기운과 큰 도끼칼 ─────────
var KE = { gold: '#ffd93b', hot: '#fff7c0', deep: '#a8700e', ink: '#17130f', steel: '#d9dde4', gray: '#7e8590', wrap: '#d8c9a8', red: '#c0202c' };
// 해골 모양의 노란 기운이 입을 벌리고 길을 달린다
X.kind('kenpachi_skull', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.go - 0.14) * 4)), k = V.calmN ? 0 : Math.floor(el * 14), i, H = along(p.P, q), s = cos(H[2]) < -0.1 ? -1 : 1, z = 1.05, jw = 2 + 6 * sin(PI * min(1, q * 1.3)), X0 = x + H[0], Y0 = y - 12 + H[1]; g.fillStyle = KE.gold;
  frame(g, X0, Y0, H[2], function () { U.sweep(g, -min(70, 20 + 90 * q), -4, 2, 23, KE.gold, KE.deep, a * 0.75, k, p.sd); }); at(g, X0, Y0, 0, [s * z, z], function () { [[KE.deep, 1.1], [KE.gold, 1]].forEach(function (C) { g.globalAlpha = a * (C[1] > 1 ? 0.7 : 0.9); g.fillStyle = C[0]; g.save(); g.scale(C[1], C[1]); g.beginPath(); for (i = 0; i <= 22; i++) { var w = i / 22 * PI * 2, R = i % 2 ? 25 : 31 + 12 * hs(i % 22 + k, 3) * (sin(w) < 0.2 ? 1 : 0.4); g.lineTo(2 + cos(w) * R - (i % 2 ? 0 : 5), sin(w) * R); } g.closePath(); g.fill(); g.restore(); });
    g.globalAlpha = a; g.fillStyle = KE.ink; at(g, 1, 6 + jw, 0, 1, function () { g.beginPath(); g.moveTo(-11, 4); g.lineTo(17, 4); g.quadraticCurveTo(16, 18, 5, 18); g.quadraticCurveTo(-9, 17, -11, 4); g.fill(); g.fillStyle = KE.hot; g.beginPath(); g.moveTo(-8.6, 7); g.lineTo(15, 7); g.quadraticCurveTo(13, 15.6, 4, 15.6); g.quadraticCurveTo(-7, 15, -8.6, 7); g.fill(); }); [[KE.ink, 1.6], [KE.hot, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.ellipse(1, -8, 19 + o, 16.5 + o, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-13 - o, 0); g.lineTo(-9 - o, 11 + o); g.lineTo(16 + o, 11 + o); g.lineTo(18 + o, 0); g.closePath(); g.fill(); });
    ball(g, KE.ink, -4, -3, 6, 6.6); ball(g, KE.ink, 11.6, -3, 5, 6); poly(g, [4.6, 2, 7.4, 2, 9, 7, 3.4, 7]); ball(g, KE.red, -3, -2.4, 2); ball(g, KE.red, 12.4, -2.4, 1.8); g.fillStyle = KE.ink; for (i = 0; i < 6; i++) { g.fillRect(-7 + i * 4.2, 8, 1.2, 3.4); g.fillRect(-6 + i * 4, 13 + jw, 1.2, 3); } g.fillStyle = KE.deep; g.globalAlpha = a * 0.6; poly(g, [-15, -4, -11, -1, -8, 10, -12, 6]); }); g.globalAlpha = 1;
} });
function chop(g, L, w, C, notch) { var i, P = [4, -w * 0.3]; for (i = 0; i <= 8; i++) P.push(12 + (L - 20) * i / 8, -w * (i % 2 ? notch : 1)); P.push(L, -w * 0.5, L + 2, w * 0.5, L * 0.9, w * 0.74, 14, w * 0.55, 4, w * 0.3); g.fillStyle = C; poly(g, P); }
// 이 빠진 칼로 긋는 굵은 한 줄 · 노자라시: 사람보다 큰 도끼칼이 넘어온다
X.kind('kenpachi_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = p.up ? Math.pow(u01((el - p.up) / 0.13), 1.6) : 1, a = min(1, el * 9) * (1 - u01((el - p.up - 0.32) * 3.4)), S = -PI / 2 - p.s * 0.5, D = Math.atan2(sin(p.a - S), cos(p.a - S)), A = S + D * q, L = p.len, fl = D > 0 ? -1 : 1; g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.5; g.fillStyle = KE.gold; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.45, A, S, D > 0); g.closePath(); g.fill(); g.globalAlpha = a * 0.9; g.fillStyle = KE.hot; g.beginPath(); g.arc(0, 0, L + 1, S, A, D < 0); g.arc(0, 0, L * 0.92, A, S, D > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.scale(1, -fl); g.globalAlpha = a * 0.35; at(g, 0, 0, 0, [1.05, 1.25], function () { chop(g, L, p.w, KE.gold, 0.9); }); g.globalAlpha = a; at(g, 0, 0, 0, [1.02, 1.1], function () { chop(g, L, p.w, KE.ink, 0.86); }); chop(g, L, p.w, KE.gray, 0.86); g.save(); g.beginPath(); g.rect(0, -p.w * 1.3, L + 8, p.w * 1.1); g.clip(); chop(g, L, p.w, KE.steel, 0.86); g.restore(); g.fillStyle = KE.wrap; g.fillRect(-20, -3.2, 26, 6.4); g.fillStyle = KE.ink; for (var i = 0; i < 4; i++) g.fillRect(-17 + i * 6, -3.2, 1.6, 6.4); g.restore(); g.globalAlpha = 1;
} });
X.kind('kenpachi_gush', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, n = 10, k = V.calmN ? 0 : Math.floor(f * p.dur * 12); for (i = 0; i < n; i++) { var u = out(f * 6 - i * 0.14) * (1 - u01((f - 0.45) * 1.9)), d = 14 + p.len * i / n, h = (20 + 22 * hs(i + k, p.sd)) * u; if (h <= 0) continue; at(g, x + cos(p.a) * d, y + 6 + sin(p.a) * d, 0, 1, function () { g.globalAlpha = 0.95 * (1 - u01((f - 0.6) * 2.5)); col(g, KE.deep, [-8, 1, -5, -h * 0.5, 0, -h, 4, -h * 0.55, 8, 1]); col(g, KE.gold, [-6, 1, -3.4, -h * 0.4, 0, -h * 0.86, 3, -h * 0.45, 6, 1]); col(g, KE.hot, [-2.6, 1, 0, -h * 0.5, 2.6, 1]); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('donquixote', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(KE.gold).sfx('charge').light(c.ux, c.uy, 42, KE.gold, 0.6, 0.4); },
    beat: function (c) {
      var P = way(c), n = P.length - 1, L = Math.sqrt(P[n][0] * P[n][0] + P[n][1] * P[n][1]), a = c.a0, o = c.o, e = [o[0] + P[n][0], o[1] + P[n][1]], m = [o[0] + P[n][0] / 2, o[1] + P[n][1] / 2], cols = [KE.gold, KE.hot, KE.deep]; chips(c, cols); c.sfx('fireRoar').shake(0.2).stop(0.05); c.fx('kenpachi_skull', { x: o[0], y: o[1], P: P, go: 0.42, dur: 0.8 }); if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), KE.gold, 0.4, 0.5);
      if (!big) { c.at(0.3, function () { bang(c, false, 'yoruCut', m[0], m[1], KE.hot, cols, a, 1); c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -3, a: a, len: L * 16 + 40, w: 6.4, core: KE.ink, c: KE.gold, dur: 0.55 }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16, w: 3, c: KE.gold, c2: KE.hot, grow: 0.15, dur: 2 }); }); return; }
      c.at(0.56, function () { c.fx('kenpachi_cut', { x: o[0], y: o[1], a: a, s: c.s, len: min(124, L * 16 + 6), w: 15, up: 0.44, dur: 1.1 }); c.sfx('charge'); }); c.at(1.12, function () { bang(c, true, 'yoruCut', m[0], m[1], KE.hot, cols, -PI / 2, 2.6); c.sfx('quakeHit').wash(KE.deep, 0.1, 0.8); c.fx('kenpachi_gush', { x: o[0], y: o[1], a: a, len: L * 16, dur: 0.75 }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16, w: 3.6, c: KE.gold, c2: KE.hot, grow: 0.1, dur: 2.2 }); });
    } });
});

// ───────── 마이트 가이 · 날아 차기와 붉은 용 ─────────
var MG = { green: '#3fae4a', deep: '#1c5a2c', hair: '#15161c', skin: '#e8b088', orange: '#ff9a3a', white: '#ffffff', red: '#e8202c', dark: '#6a0812', hot: '#ff8a6a', pale: '#ffe9dc' };
function kick(g, C) {      // 날아 차는 몸 (+x 로 발을 뻗는다)
  col(g, C[0], [-22, -13, -8, -14, 6, -8, 30, -5, 31, 1, 8, 1, -2, 3, 6, 9, -4, 15, -15, 6, -22, -3]); col(g, C[1], [14, -7.4, 29, -5.8, 30, 1, 14, 1]); col(g, C[2], [28, -7.6, 38, -10, 40, -7, 36, 3, 29, 2]); col(g, C[0], [-20, -12, -36, -2, -39, -6, -26, -17]); ball(g, C[2], -38, -3.6, 3); ball(g, C[2], -21, -18, 6.4); col(g, C[3], [-28.5, -15, -28, -25, -18, -26, -13.4, -20, -20, -20, -24, -12]);
}
X.kind('gai_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 14) * (1 - u01((el - p.go - 0.16) * 5)), i, T = [], H = along(p.P, q), s = cos(H[2]) < -0.1 ? -1 : 1, up = Math.abs(sin(H[2])) > 0.7; for (i = 0; i <= 18; i++) { var A = along(p.P, max(0, q - 0.85 + 0.85 * i / 18)); T.push([x + A[0], y - 6 + A[1] - 10 * sin(PI * min(1, q))]); } g.globalAlpha = a * 0.35; g.fillStyle = MG.green; band(g, T, function (v) { return 2 + 21 * v; }); g.globalAlpha = a * 0.9; band(g, T, function (v) { return 1 + 13 * v; }); g.fillStyle = MG.pale; band(g, T, function (v) { return 0.5 + 5 * v; });
  at(g, x + H[0] - (up ? 0 : s * 8), y - 6 + H[1] - 10 * sin(PI * min(1, q)), up ? H[2] : 0, [up ? 1.25 : s * 1.25, 1.25], function () { g.globalAlpha = a; at(g, 0, -0.6, 0, 1.08, function () { kick(g, [MG.white, MG.white, MG.white, MG.white]); }); kick(g, [MG.green, MG.orange, MG.skin, MG.hair]); }); g.globalAlpha = 1;
} });
// 밤 가이: 온몸의 김이 붉은 용이 된다. 휘어 달리다가 길 끝에서 하늘로 솟구친다
X.kind('gai_dragon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.12) * 3.2)), n = 46, i, P = [], G = p.P.length - 1, E = along(p.P, 1), k = V.calmN ? 0 : el * 9; function pt(t) { if (t < 0.55) { var A = along(p.P, t / 0.55); return [x + A[0] - sin(A[2]) * 13 * sin(t * 13 - k * 0.2) * min(1, t * 6), y - 6 + A[1] + cos(A[2]) * 13 * sin(t * 13 - k * 0.2) * min(1, t * 6)]; } var u = (t - 0.55) / 0.45, z = u * 4.4; return [x + E[0] + p.s * 24 * sin(z) * (1 - u * 0.25), y - 6 + E[1] - 92 * u + 9 * (1 - cos(z))]; }
  for (i = 0; i <= n; i++) P.push(pt(max(0, q - 0.62 + 0.62 * i / n))); [[MG.hot, 1.5, 0.3], [MG.pale, 1.14, 1], [MG.red, 1, 1], [MG.dark, 0.5, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return (0.8 + 9.2 * Math.pow(v, 0.7)) * C[1]; }); }); g.fillStyle = MG.red; g.globalAlpha = a; for (i = 6; i < n; i += 4) { var A = P[i], B = P[i - 1], r = Math.atan2(A[1] - B[1], A[0] - B[0]), h = 6 + 9 * i / n; at(g, A[0], A[1], r, [1, p.s], function () { poly(g, [-5, -h * 0.55, -9, -h * 1.5, 5, -h * 0.55]); }); }
  var H = P[n], K = P[n - 2], R = Math.atan2(H[1] - K[1], H[0] - K[0]); at(g, H[0], H[1], R, [1.25, 1.25 * (cos(R) < -0.05 || (Math.abs(cos(R)) < 0.05 && p.s < 0) ? -1 : 1)], function () { function skull(o) { g.beginPath(); g.moveTo(-14, 9 + o); g.quadraticCurveTo(-15 - o, -10 - o, -2, -11 - o); g.quadraticCurveTo(8, -13 - o, 13, -7 - o); g.lineTo(28 + o, -6 - o); g.quadraticCurveTo(33 + o, -1, 27 + o, 2); g.lineTo(9, 2); g.lineTo(6, 6); g.lineTo(22 + o, 13); g.quadraticCurveTo(14, 18 + o, 2, 14 + o); g.quadraticCurveTo(-7, 14 + o, -14, 9 + o); g.fill(); } g.fillStyle = MG.pale; skull(1.8); [[-4, -9, -17, -17, -33, -17, -10, -3], [3, -10, -7, -21, -22, -26, 8, -10], [-9, 9, -22, 15, -4, 13]].forEach(function (h) { poly(g, h); }); g.fillStyle = MG.red; skull(0); g.fillStyle = MG.dark; poly(g, [8, 2.6, 27, 2.6, 21, 11.6, 5, 6.4]); g.fillStyle = W; poly(g, [23, 2, 27, 2, 25, 7.4]); poly(g, [15, 2, 18, 2, 16.4, 6]); poly(g, [18, 11.4, 20.6, 12.2, 20.6, 7]); poly(g, [3, -8.4, 13, -5, 5, -3.4]); g.fillStyle = MG.dark; g.fillRect(7, -6.6, 2, 2.2); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('maitogai', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1).castPose(big ? MG.red : MG.green).sfx(big ? 'charge' : 'leap').light(c.ux, c.uy, 40, big ? MG.red : MG.green, 0.6, 0.4); },
    beat: function (c) {
      var P = way(c), n = P.length - 1, e = [c.o[0] + P[n][0], c.o[1] + P[n][1]], cols = big ? [MG.red, MG.hot, MG.pale] : [MG.green, MG.orange, MG.pale], T = big ? 0.86 : 0.3; chips(c, cols); c.sfx('swoosh').shake(0.2).stop(0.05); if (!c.calm) c.ghost(-cos(c.a0) * 0.5, -sin(c.a0) * 0.5, big ? MG.red : MG.green, 0.4, 0.5);
      if (big) { c.fx('gai_dragon', { x: c.o[0], y: c.o[1], P: P, s: c.s, go: 0.95, dur: 1.5 }); c.sfx('ichigoRoar').wash(MG.dark, 0.09, 1); c.at(0.42, function () { c.sfx('quakeHit').shake(0.32).light(e[0], e[1], 44, MG.hot, 0.7, 0.3).spray(e[0], e[1], cols, 14, -PI / 2, 0.7, { spd: 90, up: 80, life: 0.8, size: 2 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: 46, w: 5, c: MG.red, dust: MG.hot, dur: 0.5 }); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 32, n: 9, c: MG.red, dur: 2.2 }); }); c.at(T, function () { c.boom('fireRoar').shake(0.4).stop(0.08).flash(MG.pale, 0.08).ring(e[0], e[1] - 4.4, 50, MG.hot, { dur: 0.5, w: 3 }).spray(e[0], e[1] - 4.6, cols, 16, PI / 2, 3, { spd: 95, up: 10, life: 0.9, grav: 60, size: 2 }); }); return; }
      c.fx('gai_kick', { x: c.o[0], y: c.o[1], P: P, go: 0.3, dur: 0.72 }); c.at(T, function () { bang(c, false, 'quakeHit', e[0], e[1], MG.pale, cols, c.a0, 1.3); c.fx('gai_star', { x: e[0], y: e[1], r: 34, dur: 0.45 }); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 20, n: 6, c: MG.green, dur: 1.6 }); });
    } });
});
X.kind('gai_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i; [[MG.deep, 1.15], [MG.orange, 1], [MG.white, 0.6]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 18; i++) { var z = i / 9 * PI + 0.2, R = p.r * C[1] * u * (i % 2 ? 0.45 : 0.85 + 0.35 * hs(i, 3)); g.lineTo(x + cos(z) * R, y - 5 + sin(z) * R * 0.86); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });

// ───────── 그리버스 · 네 자루 ─────────
var GR = { bone: '#e6e0d0', shade: '#9a9484', ink: '#16171c', iron: '#4e535e', blue: '#4aa8ff', green: '#52f07a', eye: '#ffd23a' }, GRC = [GR.blue, GR.green, GR.green, GR.blue];
function rod(g, a, L, c) { [[c, 5.6, 0.3], [c, 3, 0.95], [W, 1.4, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(5, -C[1]); g.lineTo(L - 2, -C[1]); g.quadraticCurveTo(L + C[1], 0, L - 2, C[1]); g.lineTo(5, C[1]); g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = GR.iron; g.fillRect(-4, -2, 9, 4); }
// 두 짝의 칼이 서로 거꾸로 도는 바퀴
X.kind('grievous_wheel', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.08, 0.25), u = out(el * 6), i; [0, 1].forEach(function (h) { var s = h ? 1 : -1; g.save(); g.translate(x + s * p.gap, y - 4); g.scale(1, 0.86); for (i = 0; i < 2; i++) { var z = s * (V.calmN ? el * 3 : el * 15) + i * PI + h * 0.8, c = GRC[h * 2 + i], L = p.r * u; g.globalAlpha = a * 0.34; g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, L, z, z - s * 1.5, s > 0); g.closePath(); g.fill(); g.globalAlpha = a * 0.7; g.beginPath(); g.arc(0, 0, L + 1, z, z - s * 1.7, s > 0); g.arc(0, 0, L * 0.88, z - s * 1.4, z, s < 0); g.closePath(); g.fill(); g.save(); g.rotate(z); rod(g, a, L, c); g.restore(); } g.restore(); }); g.globalAlpha = 1;
} });
// 큰 그림자: 뼈 가면, 구부정한 몸, 넷으로 갈라진 팔. 네 칼을 따로 돌리다 한꺼번에 내리꽂는다
X.kind('grievous_body', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), q = Math.pow(u01((el - p.hit + 0.12) / 0.13), 1.6), a = min(1, el * 7) * (1 - u01((el - p.hit - 0.26) * 3.4)), i; at(g, x, y - 12, 0, [0.95, 0.95 * up], function () { g.globalAlpha = a * 0.94; col(g, GR.ink, [-12, -58, -34, -50, -44, -26, -52, 12, -34, 2, -26, 14, -14, -2, 14, -2, 26, 14, 34, 2, 52, 12, 44, -26, 34, -50, 12, -58]); col(g, GR.iron, [-9, -50, 9, -50, 13, -34, 5, -4, -5, -4, -13, -34]); g.fillStyle = GR.bone; for (i = 0; i < 4; i++) { poly(g, [-2, -46 + i * 9, -15 + i * 2.4, -49 + i * 9, -13 + i * 2.4, -43 + i * 9, -2, -41 + i * 9]); poly(g, [2, -46 + i * 9, 15 - i * 2.4, -49 + i * 9, 13 - i * 2.4, -43 + i * 9, 2, -41 + i * 9]); } });
  for (i = 0; i < 4; i++) { var s = i < 2 ? -1 : 1, lo = i % 2, sx = x + s * 14, sy = y - (lo ? 42 : 58) * up, hx = x + s * ((lo ? 40 : 34) - 14 * q), hy = y + (lo ? -34 : -74) * up + (lo ? 22 : 48) * q, z0 = s > 0 ? 0 : PI, spin = V.calmN ? el * 2 : el * 13, z = q > 0 ? PI / 2 + s * (lo ? 0.75 : 0.3) * -1 : z0 + s * spin * (lo ? -1 : 1), L = 34 + 6 * q; g.lineCap = 'round'; [[GR.ink, 7], [GR.bone, 4.4]].forEach(function (C) { g.globalAlpha = a; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); g.lineTo(x + s * (lo ? 40 : 38), (sy + hy) / 2 - (lo ? 6 : 14)); g.lineTo(hx, hy); g.stroke(); }); g.lineCap = 'butt'; if (!q) { g.globalAlpha = a * 0.3; g.fillStyle = GRC[i]; g.beginPath(); g.moveTo(hx, hy); g.arc(hx, hy, L, z, z - s * (lo ? -1 : 1) * 1.8, s * (lo ? -1 : 1) > 0); g.closePath(); g.fill(); } at(g, hx, hy, z, 1, function () { rod(g, a, L, GRC[i]); }); }
  at(g, x, y - 12 - 64 * up + 6 * q, 0, 1.05, function () { g.globalAlpha = a; col(g, GR.ink, [-14, -10, 0, -16, 14, -10, 12, 8, 6, 15, -6, 15, -12, 8]); col(g, GR.bone, [-10, -13, 0, -18, 10, -13, 11, -2, 7, 5, 5, 14, -5, 14, -7, 5, -11, -2]); g.fillStyle = GR.ink; poly(g, [-9, -5, -2, -2, -3, 2, -9, 0]); poly(g, [9, -5, 2, -2, 3, 2, 9, 0]); for (var j = 0; j < 4; j++) g.fillRect(-3.6 + j * 2.2, 6, 1, 7); g.fillRect(-0.6, -17, 1.2, 9); ball(g, GR.eye, -5, -1.4, 1.5); ball(g, GR.eye, 5, -1.4, 1.5); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('grievous', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(GR.blue).sfx('lukeHum').light(c.ux, c.uy, 40, GR.green, 0.55, 0.5); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [GR.blue, GR.green, W], i; chips(c, cols); c.sfx('slash').shake(0.18).stop(0.04); if (big) c.fx('grievous_body', { x: x, y: y, hit: 0.9, dur: 1.5 }); else c.fx('grievous_wheel', { x: x, y: y, r: 33, gap: 13, dur: 0.95 }); for (i = 1; i < 5; i++) (function (i) { c.at(i * 0.15, function () { c.sfx(i % 2 ? 'lukeHum' : 'soroCut').shake(0.1); }); })(i); if (big) c.wash(GR.ink, 0.1, 1.1);
      c.at(big ? 0.9 : 0.62, function () { bang(c, big, big ? 'quakeHit' : 'soroCut', x, y, W, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 56 : 40, w: 4, c: GR.green, dust: GR.blue, dur: 0.5 }); [0.5, 2.2, 0.9, 2.6].slice(0, big ? 3 : 2).forEach(function (z, k) { c.fx('uf_scar', { x: x - cos(z) * 1.6, y: y + 0.4 - sin(z) * 1.6 * 0.8, a: z, len: 50, w: 1.7, c: k % 2 ? GR.green : GR.blue, c2: W, grow: 0.08, dur: 1.8 }); }); });
    } });
});
})();
