// 명품 필살기 (s): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   우리 역사와 옛이야기의 열 사람, 저마다 그 이야기의 한 장면: 장영실 = 불화살 수레와 혼천의, 최무선 = 불꽃과 화포 배, 정평구 = 비거, 선덕여왕 = 첨성대와 별자리, 안용복 = 고깃배와 두 바위섬,
//   정약용 = 거중기와 성문, 이제마 = 약장과 네 사람, 허준 = 펼친 책과 스물다섯 권, 장금 = 차려지는 밥상, 심청 = 바다와 연꽃
//   회복 기술은 쓰는 순간에 채워진다: 큰 그림은 사람들 뒤쪽 위에 세워 숫자를 가리지 않는다.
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
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, r - w, max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, t0, cols, fn) { c.at(t0, function () { c.who(true, function (x, y, i) { c.at(i * 0.07, function () { c.burst(x, y - 0.3, cols, 5, { spd: 24, up: 36, life: 0.8, grav: -8, size: 2 }).ring(x, y + 0.2, 13, cols[0], { dur: 0.6, rise: 6 }); if (fn) fn(x, y, i); }); }, 6); }); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// ───────── 장영실 · 불화살 수레와 혼천의 ─────────
var JY = { wood: '#8a5c34', dark: '#4a2f1c', gold: '#ffd05a', brass: '#c8963c', fire: '#ff7a24', pale: '#fff3c8', red: '#d8382c', steel: '#e6ecf4', smoke: '#9a94a0', night: '#1c2748' };
function rocket(g, big, k) {      // 불화살 (+x 가 끝). k = 불꼬리의 떨림
  col(g, JY.fire, [-10, -3.4, -24 - 8 * k, 0, -10, 3.4]); col(g, JY.pale, [-10, -1.8, -17 - 5 * k, 0, -10, 1.8]); box(g, JY.dark, -11, -0.9, 28, 1.8); box(g, JY.red, -9, -3.2, big ? 16 : 11, 6.4); box(g, JY.gold, -5, -3.2, 2, 6.4); col(g, JY.steel, [15, -3.4, 25, 0, 15, 3.4]);
}
// 수레: 벌집 같은 나무틀이 뒤로 젖혀지고, 구멍마다 불을 뿜으며 솟구친다. 각성은 뒤에서 혼천의가 돈다
X.kind('jangy_cart', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.25) * 4)), i, j, z, b = el - p.fire, k = V.calmN ? 0.5 : hs(Math.floor(el * 16), 3);
  if (p.big) at(g, x, y - 58, 0, out(el * 4), function () { var w = V.calmN ? 0.6 : el * 1.6; g.globalAlpha = a * 0.35; ball(g, JY.night, 0, 0, 37); g.globalAlpha = a; for (i = 0; i < 4; i++) { g.save(); g.rotate(i * 0.8 + 0.3); g.fillStyle = JY.dark; ring(g, 0, 0, 38, max(4, 38 * Math.abs(sin(w + i * 0.9))) + 1, 4.4); g.fillStyle = i % 2 ? JY.brass : JY.gold; ring(g, 0, 0, 37, max(3, 37 * Math.abs(sin(w + i * 0.9))), 2.6); g.restore(); } ball(g, JY.gold, 0, 0, 6); ball(g, JY.pale, -1, -1, 3); g.fillStyle = JY.pale; for (i = 0; i < 6; i++) { z = w * 0.8 + i * PI / 3; star(g, cos(z) * 28, sin(z) * 28, 4); } });
  at(g, x - p.s * 20, y + 4, 0, [p.s * (p.big ? 1.15 : 1), p.big ? 1.15 : 1], function () { g.globalAlpha = a; col(g, JY.dark, [-26, 8, 4, -4, 8, 0, -22, 13]); at(g, 0, -8, -0.62 * out(el * 5) - (b > 0 ? 0.05 * k : 0), 1, function () { box(g, JY.dark, -18, -15, 34, 28); box(g, JY.wood, -16, -13, 30, 24); for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) { box(g, JY.dark, 9, -11 + i * 5.6, 5, 4); if (j === 0 && b < i * 0.06) box(g, JY.red, 13, -10.4 + i * 5.6, 8, 2.8); } for (i = 0; i < 3; i++) box(g, JY.brass, -12 + i * 8, -13, 2, 24); if (b > 0 && b < 0.5) for (i = 0; i < 4; i++) col(g, JY.fire, [15, -11 + i * 5.6, 26 + 10 * hs(i + Math.floor(el * 20), 5), -9 + i * 5.6, 15, -6.6 + i * 5.6]); }); at(g, 0, 6, 0, 1, function () { ball(g, JY.dark, 0, 0, 9.6); ball(g, JY.wood, 0, 0, 8); g.fillStyle = JY.dark; for (i = 0; i < 4; i++) { g.rotate(PI / 4); g.fillRect(-8, -0.9, 16, 1.8); } ball(g, JY.gold, 0, 0, 2.4); }); });
  for (i = 0; i < p.to.length; i++) { var T = p.to[i], u = u01((el - T[2] + p.fly) / p.fly); if (u <= 0 || u >= 1) continue; var x0 = x, y0 = y - 22, H = p.big ? 96 : 82, X1 = x0 + (T[0] - 0) * u, Y1 = y0 + (T[1] + 22) * u - sin(PI * u) * H, dx = T[0], dy = T[1] + 22 - cos(PI * u) * PI * H; for (j = 1; j < 5; j++) { var v = max(0, u - j * 0.05); g.globalAlpha = 0.4 - j * 0.08; ball(g, JY.smoke, x0 + T[0] * v, y0 + (T[1] + 22) * v - sin(PI * v) * H, (p.big ? 5 : 3) + j * 0.8); } g.globalAlpha = 1; at(g, X1, Y1, Math.atan2(dy, dx), T[3], function () { rocket(g, p.big, k); }); } g.globalAlpha = 1;
} });
// 떨어진 자리의 불꽃: 끝이 말린 불길 여럿
X.kind('jangy_burst', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i; at(g, x, y + 2, 0, [1, 0.9], function () { [[JY.red, 1.12], [JY.fire, 0.92], [JY.gold, 0.66], [JY.pale, 0.36]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 9; i++) { var z = -PI + i * PI / 9, R = p.r * C[1] * u * (0.75 + 0.4 * hs(i, p.sd)); if (i) g.quadraticCurveTo(cos(z - 0.25) * R * 0.45, sin(z - 0.25) * R * 0.5, cos(z) * R, sin(z) * R * 1.25); else g.moveTo(cos(z) * R, 0); } g.quadraticCurveTo(0, p.r * 0.4 * u, -p.r * C[1] * u * 0.7, 0); g.fill(); }); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('jangyeongsil', big, {
    cast: function (c) {
      open(c).dim(1.7).castPose(JY.gold).sfx('charge').light(c.ux, c.uy, 34, JY.gold, 0.5, 0.4); var tx = (c.cx - c.ux) * 16, ty = (c.cy - c.uy) * 16, i, T = [], O = [[-15, -9], [16, -4], [-6, 13], [0, 0]]; for (i = 0; i < 4; i++) { T.push([tx + O[i][0], ty + O[i][1], 0.9 + i * 0.15, big ? 1.5 : 1]); if (!big) { T.push([tx + O[i][0] + 13, ty + O[i][1] - 9, 0.9 + i * 0.15, 0.8]); T.push([tx + O[i][0] - 12, ty + O[i][1] + 7, 0.92 + i * 0.15, 0.8]); } }
      c.fx('jangy_cart', { x: c.ux, y: c.uy, s: tx < -1 ? -1 : 1, big: big, fire: 0.3, fly: 0.62, to: T, dur: 1.5 }); [0.3, 0.45, 0.6, 0.75].forEach(function (t) { c.at(t, function () { c.boom('fire').shake(big ? 0.16 : 0.1); }); }); c.at(0.62, function () { c.sfx('fallWhistle'); });
    },
    beat: function (c, i, last) { var O = [[-1, -0.6], [1, -0.3], [-0.4, 0.8], [0, 0]][i] || [0, 0], x = c.cx + O[0], y = c.cy + O[1], cols = [JY.fire, JY.gold, JY.red]; c.fx('jangy_burst', { x: x, y: y, r: (big ? 26 : 19) * (last ? 1.4 : 1), dur: last ? 0.7 : 0.45 }); chips(c, cols, 2); if (!last) { c.boom('boom').shake(0.2); return; } bang(c, big, 'boom', x, y, JY.gold, cols, -PI / 2, 2.6); c.fx('stain', { x: x, y: y + 0.3, r: big ? 34 : 28, c: '#241008', c2: JY.fire, dur: 2.2 }); c.fx('shock', { x: x, y: y + 0.2, r0: 6, r: big ? 54 : 42, w: 4, c: JY.gold, dust: JY.fire, dur: 0.45 }); if (big) c.wash(JY.night, 0.08, 0.7); }
  });
});

// ───────── 최무선 · 불꽃과 화포 배 ─────────
var CM = { iron: '#3c4254', dark: '#1a1c26', wood: '#7a4f2e', wood2: '#4e301c', sail: '#ece0c4', shade: '#b8a884', fire: '#ff6a2a', gold: '#ffd04e', pale: '#fff4cc', red: '#d22f2a', green: '#5fd08a', blue: '#6fb4ff', smoke: '#8c8a94' };
// 화통: 세 개의 굵은 쇠통이 줄지어 불덩이를 쏘아 올린다
X.kind('choem_tubes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.25) * 4)), i, j; if (p.big) at(g, x - p.s * 4, y - 14 + (V.calmN ? 0 : sin(el * 4) * 1.4), 0, [p.s * out(el * 5), out(el * 5)], function () { g.globalAlpha = a; [[-15, 58, 30], [15, 50, 25]].forEach(function (M) { box(g, CM.wood2, M[0] - 1.4, -M[1] - 8, 2.8, M[1]); g.fillStyle = CM.shade; g.beginPath(); g.moveTo(M[0] - 3, -M[1] - 3); g.quadraticCurveTo(M[0] + M[2] + 5, -M[1] + 14, M[0] - 3, -14); g.closePath(); g.fill(); g.fillStyle = CM.sail; g.beginPath(); g.moveTo(M[0] - 3, -M[1] - 3); g.quadraticCurveTo(M[0] + M[2], -M[1] + 14, M[0] - 3, -16); g.closePath(); g.fill(); for (i = 1; i < 5; i++) { box(g, CM.wood, M[0] - 4, -M[1] + i * (M[1] - 12) / 5, M[2] * 0.62, 1.4); } col(g, CM.red, [M[0], -M[1] - 8, M[0] - 13, -M[1] - 12, M[0], -M[1] - 16]); }); col(g, CM.wood2, [-46, -16, 40, -14, 50, -22, 44, 6, 32, 14, -30, 14, -44, 2]); col(g, CM.wood, [-44, -13, 40, -11, 47, -18, 42, -2, -42, -2]); box(g, CM.wood2, -40, 2, 76, 1.6); for (i = 0; i < 4; i++) { ball(g, CM.dark, -24 + i * 17, 6, 4); } g.fillStyle = '#4d9ed0'; g.beginPath(); g.moveTo(-54, 15); for (i = 0; i < 6; i++) g.quadraticCurveTo(-45 + i * 18, 7, -36 + i * 18, 15); g.lineTo(-54, 19); g.fill(); });
  else for (i = 0; i < 3; i++) at(g, x - p.s * (18 - i * 3), y + 2 + (i - 1) * 23, 0, [p.s, 1], function () { var b = el - p.go[i] + 0.5, kk = b > 0 ? 6 * (1 - u01(b * 4)) : 0; g.globalAlpha = a * out(el * 6 - i * 0.4); col(g, CM.wood2, [-12, 10, -4, -2, 4, 0, 6, 10]); at(g, -kk, 0, -0.6, 0.86, function () { box(g, CM.dark, -9, -7, 32, 14); box(g, '#5d6580', -8, -5.6, 30, 11); box(g, '#8f9ab8', -8, -4.4, 30, 3); for (j = 0; j < 3; j++) box(g, CM.dark, -3 + j * 8, -8, 3, 16); box(g, CM.dark, 21, -8.4, 5, 16.8); if (b > 0 && b < 0.18) { col(g, CM.fire, [26, -7, 48, 0, 26, 7, 36, 0]); col(g, CM.pale, [26, -4, 38, 0, 26, 4]); } }); });
  for (i = 0; i < 3; i++) { var u = u01((el - p.go[i] + 0.5) / 0.5), T = p.to[i], y0 = p.big ? -10 : -20, x0 = p.big ? p.s * (-20 + i * 17) : -p.s * 4; if (u <= 0 || u >= 1) continue; for (j = 5; j >= 0; j--) { var v = max(0, u - j * 0.045), X1 = x + x0 + (T[0] - x0) * v, Y1 = y + y0 + (T[1] - y0) * v - sin(PI * v) * (p.big ? 40 : 66); g.globalAlpha = j ? 0.5 - j * 0.08 : 1; ball(g, j ? (j > 2 ? CM.smoke : CM.fire) : CM.dark, X1, Y1, (p.big ? 7 : 5.4) * (j ? 1 - j * 0.1 : 1)); if (!j) { g.fillStyle = CM.pale; star(g, X1, Y1, 9); } } if (u < 0.3 && p.big) { g.globalAlpha = 1 - u * 3; col(g, CM.fire, [x + x0, y - 14, x + x0 + p.s * 24, y - 8, x + x0, y - 3]); } } g.globalAlpha = 1;
} });
// 불꽃놀이처럼 피는 폭발: 가운데 둥근 불, 둘레로 휘어 떨어지는 가지. 빛깔이 저마다 다르다
X.kind('choem_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 2.6), a = 1 - u01((f - 0.45) * 1.8), i, n = p.lean ? 9 : 14; at(g, x, y - 8, 0, 1, function () { for (i = 0; i < n; i++) { var z = i / n * PI * 2 + hs(i, 2) * 0.2, R = p.r * u * (0.8 + 0.3 * hs(i, p.sd)), dy = 16 * f * f; g.globalAlpha = a; [[p.c1, 3], [CM.pale, 1.2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(cos(z) * R * 0.25, sin(z) * R * 0.25); g.quadraticCurveTo(cos(z - 0.08) * R * 0.7, sin(z - 0.08) * R * 0.7 - C[1], cos(z) * R, sin(z) * R * 0.85 + dy); g.quadraticCurveTo(cos(z + 0.08) * R * 0.7, sin(z + 0.08) * R * 0.7 + C[1], cos(z) * R * 0.25, sin(z) * R * 0.25); g.fill(); }); ball(g, p.c1, cos(z) * R, sin(z) * R * 0.85 + dy, 2.6 * (1 - f * 0.6)); } g.globalAlpha = a * (1 - f); ball(g, CM.fire, 0, 2, p.r * 0.5 * u); ball(g, CM.gold, 0, 2, p.r * 0.36 * u); ball(g, CM.pale, 0, 2, p.r * 0.2 * u); }); g.globalAlpha = 1; } });
both(function (big) {
  var O = [[-1, -0.5], [1, 0.2], [0, 0]], CL = [CM.green, CM.blue, CM.gold];
  reg('choemuseon', big, {
    cast: function (c) { open(c).dim(1.6).castPose(CM.fire).sfx('charge').light(c.ux, c.uy, 34, CM.fire, 0.5, 0.4); var tx = (c.cx - c.ux) * 16, ty = (c.cy - c.uy) * 16; c.fx('choem_tubes', { x: c.ux, y: c.uy, s: tx < -1 ? -1 : 1, big: big, go: [0.8, 1.0, 1.2], to: O.map(function (q) { return [tx + q[0] * 16, ty + q[1] * 16]; }), dur: 1.55 }); [0.3, 0.5, 0.7].forEach(function (t) { c.at(t, function () { c.boom('boom').shake(0.18); }); }); },
    beat: function (c, i, last) { var x = c.cx + O[i % 3][0], y = c.cy + O[i % 3][1], cols = [CL[i % 3], CM.fire, CM.pale]; c.fx('choem_bloom', { x: x, y: y, r: (big ? 46 : 36) * (last ? 1.25 : 1), c1: CL[i % 3], lean: c.lite, dur: last ? 0.95 : 0.7 }); chips(c, cols, 3); if (!last) { c.boom('boom').shake(0.24).light(x, y, 40, CL[i % 3], 0.6, 0.25); return; } bang(c, big, 'boom', x, y, CM.gold, cols, -PI / 2, 3); c.fx('stain', { x: x, y: y + 0.3, r: big ? 36 : 30, c: '#1f0f0a', c2: CM.fire, dur: 2.2 }); if (big) { c.wash(CM.fire, 0.08, 0.7); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: 58, w: 5, c: CM.gold, dust: CM.smoke, dur: 0.5 }); } }
  });
});

// ───────── 정평구 · 비거 ─────────
var JP = { wood: '#8a6238', dark: '#4b3320', cloth: '#f3e8cc', shade: '#c7b48c', red: '#d2483a', blue: '#4f86c8', stone: '#8c8a86', stone2: '#5a5854', sky: '#bfe3ff', gold: '#ffd66a', warm: '#ffb648' };
// 비거: 대나무 뼈대에 무명을 댄 새 모양의 나는 수레. 그림자를 끌며 길 위를 지나가고, 때마다 돌을 떨군다
X.kind('jeongp_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.go), D = -26 + (p.len + 56) * q, h = 40 + 14 * sin(PI * min(1, q * 1.1)) + (V.calmN ? 0 : sin(el * 9) * 1.6), X0 = x + cos(p.a) * D, Y0 = y + sin(p.a) * D, a = min(1, el * 6) * (1 - u01((q - 0.86) * 7)), s = cos(p.a) < -0.1 ? -1 : 1, fl = V.calmN ? 1 : 0.86 + 0.14 * sin(el * 11), z = p.big ? 1.25 : 1.05, i, vr = Math.abs(sin(p.a)) > 0.7;
  p.drop.forEach(function (P, i) { var b = el - P[1] + 0.26, u = u01(b / 0.26); if (b < 0 || u >= 1) return; var d = P[0]; g.globalAlpha = 1; at(g, x + cos(p.a) * d, y + sin(p.a) * d - 44 * (1 - u * u), b * 9, 1, function () { col(g, JP.stone2, [-8, 2, -5, -7, 3, -8, 8, -2, 6, 6, -3, 8]); col(g, JP.stone, [-6, 1, -4, -6, 2, -6.6, 5, -2, 0, 2]); }); });
  g.globalAlpha = a * 0.28; ball(g, '#0a0c14', X0, Y0 + 6, 30 * z, 7 * z); at(g, X0, Y0 - h, 0, [s * z, z], function () { g.globalAlpha = a;
    [-1, 1].forEach(function (w) { at(g, 0, w < 0 ? -5 : 1, 0, [1, w * fl], function () { var F = w < 0 ? [JP.shade, JP.shade] : [JP.cloth, JP.cloth]; g.fillStyle = JP.dark; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(10, 22, -12, 41); g.lineTo(-24, 38); g.lineTo(-20, 29); g.lineTo(-29, 27); g.lineTo(-22, 17); g.lineTo(-30, 12); g.lineTo(-14, 0); g.closePath(); g.fill(); g.fillStyle = F[0]; g.beginPath(); g.moveTo(12, 1); g.quadraticCurveTo(8, 21, -12, 38); g.lineTo(-20, 36); g.lineTo(-17, 27); g.lineTo(-25, 25.4); g.lineTo(-18, 16); g.lineTo(-25, 12); g.lineTo(-12, 1); g.closePath(); g.fill(); g.fillStyle = JP.wood; for (i = 0; i < 4; i++) at(g, 9 - i * 6, 1, 1.75 + i * 0.12, 1, function () { g.fillRect(0, -0.8, 36 - i * 5, 1.6); }); box(g, w < 0 ? JP.blue : JP.red, -8, 5, 14, 3); }); });
    col(g, JP.dark, [-24, -6, 20, -7, 32, -2, 20, 5, -24, 4]); col(g, JP.wood, [-22, -4.4, 19, -5, 28, -1.6, 19, 1, -22, 1]); col(g, JP.dark, [-22, -2, -40, -13, -44, -9, -36, -1, -44, 8, -39, 11, -22, 1]); col(g, JP.cloth, [-24, -2, -39, -11, -36, -1, -39, 8, -24, 0]); col(g, JP.gold, [28, -5, 38, -1, 28, 2]); ball(g, JP.dark, 26, -3, 1.6); ball(g, '#e4b088', 2, -10, 4); col(g, JP.dark, [-3, -12, 2, -17, 7, -12]); }); g.globalAlpha = 1;
} });
// 진주성: 뒤편에 성벽과 누각, 그 위로 떠오르는 등불
X.kind('jeongp_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 3.4), a = X.env(f, 0.08, 0.22), i, Y = y - 15; g.save(); g.beginPath(); g.rect(x - 90, Y - 90, 180, 90); g.clip(); g.translate(x, Y + 40 * (1 - up)); g.globalAlpha = a * 0.96; box(g, JP.stone2, -62, -20, 124, 22); for (i = 0; i < 9; i++) { box(g, JP.stone2, -62 + i * 14.3, -27, 9.6, 8); box(g, JP.stone, -61 + i * 14.3, -26, 7.6, 6); } for (i = 0; i < 18; i++) box(g, JP.stone, -60 + (i % 9) * 13.6 + (i > 8 ? 4 : 0), -17 + (i > 8 ? 9 : 0), 11, 6.6); box(g, JP.dark, -22, -40, 44, 14); for (i = 0; i < 5; i++) box(g, JP.red, -20 + i * 9.6, -40, 2.6, 14); g.fillStyle = JP.dark; g.beginPath(); g.moveTo(-36, -38); g.quadraticCurveTo(-20, -44, -14, -56); g.lineTo(14, -56); g.quadraticCurveTo(20, -44, 36, -38); g.quadraticCurveTo(0, -43, -36, -38); g.fill(); box(g, JP.blue, -15, -58, 30, 3); g.restore();
  for (i = 0; i < 7; i++) { var u = u01(el * 0.8 - i * 0.07); if (!u) continue; var X1 = x - 60 + i * 20 + (V.calmN ? 0 : sin(el * 3 + i) * 3), Y1 = Y - 12 - 56 * u - 12 * hs(i, 3); g.globalAlpha = a * min(1, u * 5) * 0.4; ball(g, JP.warm, X1, Y1, 9); g.globalAlpha = a * min(1, u * 5); col(g, JP.red, [X1 - 4, Y1 - 5, X1 + 4, Y1 - 5, X1 + 5.4, Y1 + 3, X1 + 3, Y1 + 6, X1 - 3, Y1 + 6, X1 - 5.4, Y1 + 3]); box(g, JP.gold, X1 - 2.6, Y1 - 3, 5.2, 7); } g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.42, 0.56, 0.7, 0.84, 1.16] : [0.42, 0.58, 0.78], l0 = B.length - 1, N = [1.3, 2.6, 3.9, 5.2, 6.2];
  if (!U.combo('w_jeongpyeonggu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 1, 2.4], k: 1.17, desc: '성 위로 비거를 띄워 직선 7칸에 돌을 네 번 떨어뜨리고, 마지막에 큰 바위를 떨군다. 모두 더해 230%. 둘레 3칸 아군에게 보호막(공격의 110%), 게이지 +30.' } : { beats: B, w: [1, 1, 1.3], k: 1.12, desc: '비거를 타고 직선 6칸 위를 날며 돌을 세 번 떨어뜨린다. 모두 더해 180%. 둘레 2칸 아군에게 보호막(공격의 80%)을 씌우고 게이지 +20.' })) return;
  reg('jeongpyeonggu', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(JP.gold).sfx('swoosh').light(c.ux, c.uy, 34, JP.sky, 0.4, 0.4); if (big) c.fx('jeongp_wall', { x: c.ux, y: c.uy, dur: 1.75 }); c.fx('jeongp_fly', { x: c.ux, y: c.uy, a: c.a0, len: (big ? 7 : 6) * 16, big: big, go: B[l0] + 0.36, drop: B.map(function (t, i) { return [(big ? N[i] : [1.6, 3.5, 5.4][i]) * 16, t]; }), dur: B[l0] + 0.4 }); c.at(0.3, function () { c.sfx('wind'); }); },
    beat: function (c, i, last) { var q = on(c, big ? N[i] : [1.6, 3.5, 5.4][i]), cols = [JP.stone, JP.stone2, JP.shade]; c.burst(q[0], q[1] + 0.2, cols, 8, { spd: 66, up: 80, life: 0.55, grav: 190, size: 3 }).ring(q[0], q[1] + 0.2, 20, JP.shade, { dur: 0.3 }); c.fx('crack', { x: q[0], y: q[1] + 0.3, r: last ? 24 : 15, n: 6, c: JP.gold, dur: 1.6 }); chips(c, cols, 2); if (!last) { c.boom('slam').shake(0.2); return; } bang(c, big, 'slam', q[0], q[1], JP.gold, cols, -PI / 2, 2.6); c.fx('shock', { x: q[0], y: q[1] + 0.2, r0: 5, r: big ? 48 : 34, w: 4, c: JP.shade, dust: JP.stone, dur: 0.45 }); gift(c, 0.12, [JP.gold, JP.sky, W]); c.sfx('shield'); }
  });
});

// ───────── 선덕여왕 · 첨성대와 별자리 ─────────
var SD = { stone: '#b9b2a4', dark: '#6d6860', light: '#e2dccb', night: '#141b3c', blue: '#5c79d8', star: '#fff6c8', gold: '#ffdc72', sky: '#bcd0ff' };
var DIP = [[-46, -10], [-29, -17], [-13, -13], [2, -3], [7, 13], [30, 17], [33, 0]];
// 첨성대: 스물일곱 단의 돌이 아래부터 쌓인다. 창에서 빛이 나와 하늘의 별과 이어진다. 각성은 밤하늘이 펼쳐지고 국자별이 별빛을 따른다
X.kind('seond_tower', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.2), n = 13, i, Y = y - 13, w0; if (p.big) { var o = out(el * 2.2); g.globalAlpha = a * 0.62; g.fillStyle = SD.night; g.beginPath(); g.ellipse(x, Y - 45, 84 * o, 43 * o, 0, 0, 7); g.fill(); g.globalAlpha = a * 0.5; g.fillStyle = SD.blue; ring(g, x, Y - 45, 84 * o, 43 * o, 1.6); ring(g, x, Y - 45, 62 * o, 31 * o, 0.9); for (i = 0; i < 26; i++) { var z = i * 2.4 + (V.calmN ? 0 : el * 0.12), R = Math.sqrt((i + 1) / 27); g.globalAlpha = a * (0.5 + 0.5 * hs(i, 3)); g.fillStyle = SD.star; g.fillRect(x + cos(z) * R * 78 * o, Y - 45 + sin(z) * R * 39 * o, 1.6, 1.6); } }
  for (i = 0; i < n; i++) { var u = out(el * 7 - i * 0.3); if (u <= 0) continue; var v = i / n, w = 17 - 9.4 * Math.pow(v, 0.75) + (i === 0 ? 3 : 0), y0 = Y - i * 3.7 - 26 * (1 - u); g.globalAlpha = a * u; box(g, SD.dark, x - w - 1, y0 - 4.8, w * 2 + 2, 5.4); box(g, SD.stone, x - w, y0 - 4, w * 2, 3.4); box(g, SD.light, x - w, y0 - 4, w * 0.9, 1.2); for (var j = 0; j < 3; j++) box(g, SD.dark, x - w + w * (0.4 + j * 0.6) + (i % 2 ? 3 : 0), y0 - 4, 0.8, 3.4); } var tp = Y - n * 3.7; if (el > 0.5) { g.globalAlpha = a; box(g, SD.dark, x - 10, tp - 4.6, 20, 5); box(g, SD.stone, x - 9, tp - 3.8, 18, 3.2); box(g, SD.dark, x - 4, Y - 33, 8, 9); box(g, SD.gold, x - 3, Y - 32, 6, 7); }
  var b = el - 0.55; if (b > 0) { var D = p.big ? DIP : [[-34, -8], [-14, -20], [12, -14], [34, -22]], oy = tp - (p.big ? 18 : 7), q = u01(b * 1.8) * (D.length - 1); g.strokeStyle = SD.sky; g.lineWidth = 1.1; g.globalAlpha = a * 0.85; g.beginPath(); for (i = 0; i < D.length; i++) { if (i > q + 1) break; var t = min(1, q - i + 1), A = D[max(0, i - 1)]; g.lineTo(x + A[0] + (D[i][0] - A[0]) * t, oy + A[1] + (D[i][1] - A[1]) * t); } if (p.big && q >= 6) g.lineTo(x + 2, oy - 3); g.stroke(); g.fillStyle = SD.star; for (i = 0; i < D.length && i <= q; i++) star(g, x + D[i][0], oy + D[i][1], 6.4 + (V.calmN ? 0 : 1.6 * sin(el * 9 + i * 2))); g.globalAlpha = a * 0.3 * min(1, b * 4); col(g, SD.gold, [x - 3, Y - 30, x + 3, Y - 30, x + 17, oy, x - 17, oy]); } g.globalAlpha = 1;
} });
// 별 한 알이 긴 꼬리를 끌고 아군에게 내려와 머리 위에서 맴돈다
X.kind('seond_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f * 2.6), a = 1 - u01((f - 0.72) * 3.6), X0 = p.sx * 16 + 8, Y0 = p.sy * 16, X1 = X0 + (x - X0) * X.ease(u), Y1 = Y0 + (y - 14 - Y0) * u * u; if (u < 1) { frame(g, X1, Y1, Math.atan2(y - 14 - Y0, x - X0), function () { lay(g, 0.9, SD.sky, SD.sky, SD.star, function (m) { lens(g, -34 * u - 4, 5, 2.6 * m); g.fill(); }); }); } else { g.globalAlpha = a * 0.8; g.fillStyle = SD.sky; ring(g, x, y - 14, 10, 3.4, 1.2); X1 = x + cos(f * 14) * 9; Y1 = y - 14 + sin(f * 14) * 3; } g.globalAlpha = a; g.fillStyle = SD.star; star(g, X1, Y1, 7); g.globalAlpha = 1; } });
both(function (big) {
  reg('seondeok', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(SD.gold).pose('rise', 0.6, 4).sfx('runeTick').light(c.ux, c.uy - 1, 44, SD.sky, 0.45, 0.7); },
    beat: function (c) { var x = c.ux, y = c.uy, cols = [SD.star, SD.sky, SD.gold]; c.fx('seond_tower', { x: x, y: y, big: big, dur: big ? 2 : 1.65 }); [0.1, 0.24, 0.38].forEach(function (t) { c.at(t, function () { c.sfx('guard'); }); }); c.at(0.55, function () { c.sfx('starFall'); if (big) c.wash(SD.night, 0.1, 1.1); }); c.at(0.85, function () { c.boom('holy').light(x, y - 3, 44, SD.star, 0.7, 0.5); c.who(true, function (ax, ay, i) { c.at(i * 0.08, function () { c.fx('seond_star', { x: ax, y: ay, sx: x + (i % 2 ? 1.4 : -1.4), sy: y - 5.2, dur: 1.05 }); }); }, 6); }); gift(c, 1.25, cols); }
  });
});

// ───────── 안용복 · 고깃배와 두 바위섬 ─────────
var AY = { deep: '#0f3d5e', blue: '#2b87bf', sky: '#8fdcf0', foam: '#f4fdff', wood: '#8d6239', dark: '#4a301c', cloth: '#efe6d0', skin: '#dba078', rock: '#6f675f', rock2: '#474139', moss: '#5f8f55' };
function boat(g, sw) {      // 노 젓는 고깃배 (+x)
  col(g, AY.dark, [-31, -9, 22, -8, 36, -17, 30, 4, 20, 9, -22, 9, -30, 2]); col(g, AY.wood, [-29, -6, 22, -5, 32, -12, 28, 0, -28, 0]); box(g, AY.dark, -4, -44, 2.6, 38); g.fillStyle = AY.cloth; g.beginPath(); g.moveTo(0, -43); g.quadraticCurveTo(25, -30, 1, -12); g.fill(); box(g, AY.wood, 0, -33, 11, 1.3); box(g, AY.wood, 0, -23, 12, 1.3); col(g, AY.cloth, [-19, -7, -21, -20, -12, -21, -9, -7]); ball(g, AY.skin, -15, -25, 4.4); col(g, '#d8c9a0', [-24, -27, -15, -34, -6, -27]); at(g, -13, -16, 0.9 + sw * 0.35, 1, function () { box(g, AY.dark, -6, -1.2, 40, 2.4); col(g, AY.wood, [30, -3.4, 44, -3, 44, 3, 30, 3.4]); });
}
// 큰 물결을 타고 배가 길을 달린다. 각성은 길 끝에 두 바위섬이 솟고, 더 큰 물결이 섬 앞에서 부서진다
X.kind('anyong_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.16) * 3.4)), D = p.len * q, i, n = 8, w = V.calmN ? 0 : el * 8, H = p.big ? 38 : 30, s = cos(p.a) < -0.1 ? -1 : 1, X0 = x + cos(p.a) * D, Y0 = y + sin(p.a) * D;
  frame(g, x, y + 2, p.a, function () { g.globalAlpha = a * 0.5; g.fillStyle = AY.blue; g.beginPath(); g.moveTo(4, -8); g.quadraticCurveTo(D * 0.5, -H * 0.8, D, -H * 0.62); g.lineTo(D, H * 0.62); g.quadraticCurveTo(D * 0.5, H * 0.8, 4, 8); g.fill(); g.globalAlpha = a * 0.85; for (i = 0; i < 6; i++) { g.save(); g.translate(D * (0.15 + 0.13 * i), (i % 2 ? 1 : -1) * (5 + 3 * i) * 0.8); g.fillStyle = i % 2 ? AY.foam : AY.sky; lens(g, -13, 13, 1.5); g.fill(); g.restore(); } });
  at(g, X0, Y0 + 8, 0, [s, 1], function () { [[AY.foam, 1.08], [AY.sky, 0.98], [AY.blue, 0.86], [AY.deep, 0.56]].forEach(function (C) { var h = H * C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-46, 4); g.quadraticCurveTo(-26, -h * 0.35, -12, -h * 0.72); g.quadraticCurveTo(2, -h * 1.22, 24, -h * 0.94); g.quadraticCurveTo(35, -h * 0.72, 30, -h * 0.4 + 2 * sin(w)); g.quadraticCurveTo(21, -h * 0.72, 13, -h * 0.5); g.quadraticCurveTo(12, -h * 0.1, 34, 4); g.closePath(); g.fill(); }); g.fillStyle = AY.foam; for (i = 0; i < 6; i++) ball(g, AY.foam, 24 + 6 * hs(i, 3) + 3 * sin(w + i), -H * (0.92 - i * 0.09), 3.2 - i * 0.25); at(g, -8, -H * 0.86 - 4, -0.26 + 0.07 * sin(w * 0.8), 0.92, function () { boat(g, V.calmN ? 0 : sin(el * 13)); }); }); g.globalAlpha = 1;
} });
X.kind('anyong_isle', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 2.6), a = 1 - u01((el - p.dur + 0.35) * 3), i, w = V.calmN ? 0 : el * 5, b = u01((el - p.hit) * 3); g.save(); g.beginPath(); g.rect(x - 90, y - 110, 180, 118); g.clip(); at(g, x, y + 6 + 70 * (1 - up), 0, 1, function () { g.globalAlpha = a; [[-24, 1, 60], [24, 0.8, 48]].forEach(function (R) { var h = R[2], z = R[1]; col(g, AY.rock2, [R[0] - 25 * z, 2, R[0] - 19 * z, -h * 0.45, R[0] - 11 * z, -h * 0.62, R[0] - 5 * z, -h, R[0] + 4 * z, -h * 0.86, R[0] + 10 * z, -h * 0.55, R[0] + 18 * z, -h * 0.4, R[0] + 24 * z, 2]); col(g, AY.rock, [R[0] - 21 * z, 0, R[0] - 16 * z, -h * 0.42, R[0] - 9 * z, -h * 0.58, R[0] - 5 * z, -h * 0.94, R[0] - 1 * z, -h * 0.5, R[0] - 5 * z, -h * 0.2, R[0] - 3 * z, 0]); col(g, AY.moss, [R[0] - 10 * z, -h * 0.66, R[0] - 5 * z, -h, R[0] + 4 * z, -h * 0.86, R[0] + 1 * z, -h * 0.76, R[0] - 4 * z, -h * 0.8]); }); }); g.fillStyle = AY.foam; g.beginPath(); g.moveTo(x - 58, y + 9); for (i = 0; i < 8; i++) g.quadraticCurveTo(x - 51 + i * 14.5, y - 3 - 26 * sin(PI * b) * hs(i, 4) + 2 * sin(w + i), x - 43.5 + i * 14.5, y + 5); g.lineTo(x + 58, y + 9); g.fill(); g.restore();
  g.strokeStyle = W; g.lineWidth = 1.6; g.globalAlpha = a; for (i = 0; i < 4; i++) { var X1 = x - 44 + i * 28 + 10 * sin(w * 0.35 + i), Y1 = y - 66 - 14 * hs(i, 3), k = 4 + 2 * sin(w * 1.8 + i); g.beginPath(); g.moveTo(X1 - 8, Y1 - k); g.quadraticCurveTo(X1 - 3, Y1 - k - 1, X1, Y1); g.quadraticCurveTo(X1 + 3, Y1 - k - 1, X1 + 8, Y1 - k); g.stroke(); } g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.4, 0.56, 0.72, 1.3] : [0.36, 0.52, 0.8], l0 = B.length - 1;
  if (!U.combo('w_anyongbok' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.12, desc: '두 바위섬 앞에서 직선 6칸을 물결로 세 번 쓸고, 배를 탄 큰 파도로 한 번 더 덮친다. 모두 더해 240%, 3칸 밀어내고 젖게 하며 게이지를 깎는다.' } : { beats: B, w: [1, 1, 1.5], k: 1.1, desc: '「여기는 우리 바다다!」 큰 물결에 배를 태워 직선 5칸을 세 번 쓸어 간다. 모두 더해 180%, 2칸 밀어내고 젖게 한다.' })) return;
  reg('anyongbok', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(AY.sky).sfx('water').light(c.ux, c.uy, 36, AY.sky, 0.5, 0.5); var L = (big ? 6 : 5) * 16; if (big) { var e = on(c, 6.6); c.fx('anyong_isle', { x: e[0], y: e[1] - 0.8, hit: 1.3, dur: 2 }); [0.24, 0.4, 0.56].forEach(function (t, i) { c.at(t, function () { c.fx('anyong_low', { x: c.o[0], y: c.o[1], a: c.a0, len: L, dur: 0.5 }); }); }); c.at(0.9, function () { c.sfx('water'); c.fx('anyong_wave', { x: c.o[0], y: c.o[1], a: c.a0, len: L, big: 1, go: 0.46, dur: 0.98 }); }); } else c.at(0.2, function () { c.fx('anyong_wave', { x: c.o[0], y: c.o[1], a: c.a0, len: L, go: 0.6, dur: 1.1 }); }); },
    beat: function (c, i, last) { var a = c.a0, e = on(c, big ? 5.4 : 4.6), m = on(c, 2.8), cols = [AY.foam, AY.sky, AY.blue]; chips(c, cols, 3); if (!last) { c.sfx('water').shake(0.16); return; } bang(c, big, 'quakeHit', e[0], e[1], AY.foam, cols, -PI / 2, 2.6); c.sfx('water'); if (big) c.wash(AY.deep, 0.1, 0.8); c.fx('stain', { x: m[0], y: m[1] + 0.3, r: big ? 40 : 32, c: AY.deep, c2: AY.blue, dur: 1.8 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: big ? 56 : 40, w: 5, c: AY.foam, dust: AY.sky, dur: 0.5 }); }
  });
});
X.kind('anyong_low', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = X.ease(f), a = 1 - u01((f - 0.6) * 2.5), D = 12 + p.len * q; frame(g, x, y, p.a, function () { [[AY.foam, 26, 0], [AY.blue, 23, -4], [AY.deep, 17, -9]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(D - 16 + C[2], -C[1]); g.quadraticCurveTo(D + 16 + C[2], 0, D - 16 + C[2], C[1]); g.quadraticCurveTo(D - 2 + C[2], 0, D - 16 + C[2], -C[1]); g.fill(); }); }); g.globalAlpha = 1; } });

// ───────── 정약용 · 거중기와 성문 ─────────
var JO = { wood: '#94683c', dark: '#4f3420', rope: '#e2cfa0', stone: '#a8a297', stone2: '#5e5a54', light: '#d6d0c2', brass: '#d9a441', red: '#b8382c', green: '#3f7d62', tile: '#39424f', tile2: '#56616f', gold: '#ffd76a' };
function rock(g, z) { col(g, JO.stone2, [-17 * z, 4 * z, -14 * z, -9 * z, -4 * z, -14 * z, 9 * z, -13 * z, 17 * z, -4 * z, 15 * z, 9 * z, 3 * z, 14 * z, -11 * z, 12 * z]); col(g, JO.stone, [-14 * z, 2 * z, -11 * z, -8 * z, -3 * z, -12 * z, 8 * z, -11 * z, 13 * z, -4 * z, 4 * z, 1 * z, -3 * z, 9 * z]); col(g, JO.light, [-10 * z, -7 * z, -3 * z, -11 * z, 6 * z, -10 * z, -2 * z, -6 * z]); }
function roof(g, w, h) { [[JO.tile, 0], [JO.tile2, 2.6]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-w + o * 1.6, 1 - o * 0.4); g.quadraticCurveTo(-w * 0.62, -h * 0.34, -w * 0.5, -h + o); g.lineTo(w * 0.5, -h + o); g.quadraticCurveTo(w * 0.62, -h * 0.34, w - o * 1.6, 1 - o * 0.4); g.quadraticCurveTo(0, -h * 0.3 - o, -w + o * 1.6, 1 - o * 0.4); g.fill(); }); g.fillStyle = JO.tile; for (var i = -3; i <= 3; i++) g.fillRect(i * w * 0.15 - 0.6, -h + 3, 1.2, h * 0.62); box(g, JO.light, -w * 0.52, -h - 2, w * 1.04, 3); }
// 거중기: 네 다리 틀에 도르래 여덟. 줄이 감기며 큰 바위가 들리고, 0.9초에 놓는다. 각성은 성문의 돌 몸통을 들어 놓고 지붕이 차례로 얹힌다
X.kind('jeongy_crane', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 5), a = up * (1 - u01((el - p.hit - (p.big ? 0.12 : 0.3)) * 4)), i, lift = X.ease(u01((el - 0.12) / 0.56)), dr = u01((el - p.hit + 0.13) / 0.13), H = 82, sw = V.calmN ? 0 : sin(el * 7) * 1.4 * (1 - dr), by = y + 6 - 46 * lift * (1 - dr * dr) , zz = p.big ? 1.2 : 1; at(g, x, y + 10, 0, [zz, zz * up], function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { col(g, JO.dark, [s * 22, -H, s * 28, -H, s * 46, 2, s * 39, 2]); col(g, JO.wood, [s * 23, -H, s * 26, -H, s * 43, 1, s * 40.4, 1]); col(g, JO.dark, [s * 20, -H, s * 23, -H, s * 30, -6, s * 26, -6]); box(g, JO.dark, s > 0 ? 28 : -34, -40, 6, 3.4); at(g, s * 37, -20, (V.calmN ? 0 : s * el * 9 * (lift < 1 ? 1 : 0)), 1, function () { ball(g, JO.dark, 0, 0, 7); ball(g, JO.wood, 0, 0, 5.4); g.fillStyle = JO.dark; for (i = 0; i < 3; i++) { g.rotate(PI / 3); g.fillRect(-9, -0.9, 18, 1.8); } }); }); box(g, JO.dark, -33, -H - 6, 66, 9); box(g, JO.wood, -31, -H - 4.6, 62, 5); });
  var tp = y + 10 - (H - 4) * zz * up, hk = min(y - 8, by - 24 * zz); g.globalAlpha = a; g.strokeStyle = JO.rope; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 4; i++) { var X0 = x + (i - 1.5) * 10 * zz; g.moveTo(X0, tp + 4); g.lineTo(X0 + sw, hk); } g.stroke(); for (i = 0; i < 4; i++) { X0 = x + (i - 1.5) * 10 * zz; [tp + 5, hk].forEach(function (Y, j) { ball(g, JO.dark, X0 + (j ? sw : 0), Y, 4.4); ball(g, JO.brass, X0 + (j ? sw : 0), Y, 3); ball(g, JO.dark, X0 + (j ? sw : 0), Y, 0.9); }); } box(g, JO.dark, x + sw - 21 * zz, hk + 3, 42 * zz, 3.4);
  if (!p.big) { g.globalAlpha = up * (1 - u01((el - p.hit - 0.35) * 5)); if (dr < 1) { g.fillStyle = JO.rope; poly(g, [x + sw - 17, hk + 5, x + sw - 15, hk + 5, x + sw - 9, by - 12, x + sw - 11, by - 12]); poly(g, [x + sw + 17, hk + 5, x + sw + 15, hk + 5, x + sw + 9, by - 12, x + sw + 11, by - 12]); } at(g, x + sw, by, 0, 1, function () { rock(g, 1.25); }); return void (g.globalAlpha = 1); }
  var e2 = 1 - u01((el - p.dur + 0.3) * 3.4), W0 = 33; at(g, x + sw * (1 - dr), by + 8, 0, 1, function () { g.globalAlpha = up * e2; box(g, JO.stone2, -W0, -31, W0 * 2, 33); for (i = 0; i < 12; i++) box(g, JO.stone, -W0 + 1.5 + (i % 4) * 16.2, -29.6 + (i >> 2) * 10.4, 14.6, 8.8); g.fillStyle = JO.dark; g.beginPath(); g.moveTo(-10, 2); g.lineTo(-10, -12); g.arc(0, -12, 10, PI, 0); g.lineTo(10, 2); g.fill(); box(g, JO.brass, -0.7, -20, 1.4, 22); });
  [[1.08, 27, 9, 41, 16, -31], [1.24, 21, 8, 32, 15, -56]].forEach(function (R) { var b = u01((el - R[0]) / 0.13); if (b <= 0) return; at(g, x, y + 14 + R[5] - 46 * (1 - b * b), 0, 1, function () { g.globalAlpha = b * e2; box(g, JO.dark, -R[1], -R[2], R[1] * 2, R[2] + 1); for (i = 0; i < 5; i++) box(g, i % 2 ? JO.green : JO.red, -R[1] + 1 + i * (R[1] * 2 - 5) / 4, -R[2], 3, R[2]); g.translate(0, -R[2]); roof(g, R[3], R[4]); }); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('jeongyakyong', big, {
    cast: function (c) { open(c).dim(big ? 1.8 : 1.4).castPose(JO.gold).sfx('charge').light(c.ux, c.uy, 32, JO.gold, 0.4, 0.4); c.fx('jeongy_crane', { x: c.cx, y: c.cy, big: big, hit: 0.9, dur: big ? 1.8 : 1.5 }); [0.18, 0.34, 0.5].forEach(function (t) { c.at(t, function () { c.sfx('guard'); }); }); c.at(0.74, function () { c.sfx('fallWhistle'); }); },
    beat: function (c) { var x = c.cx, y = c.cy, cols = [JO.stone, JO.stone2, JO.light]; bang(c, big, 'slam', x, y, JO.gold, cols, -PI / 2, 2.8); chips(c, cols); c.fx('shock', { x: x, y: y + 0.4, r0: 8, r: big ? 58 : 44, w: 5, c: JO.light, dust: JO.stone, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.4, r: big ? 34 : 28, n: 9, c: JO.gold, dur: 2 }); if (big) [0.31, 0.47].forEach(function (t) { c.at(t, function () { c.boom('slam').shake(0.24).ring(x, y - 1, 34, JO.gold, { dur: 0.3 }).burst(x, y - 1.6, cols, 7, { spd: 60, up: 20, life: 0.5, grav: 160, size: 2 }); }); }); }
  });
});

// ───────── 이제마 · 약장과 네 사람 ─────────
var LJ = { wood: '#8b5a34', dark: '#452a18', light: '#b98352', brass: '#e2b14c', four: ['#ff6a52', '#ffce4a', '#6fd08a', '#6aaeff'], pale: '#fff8e4', ink: '#2a2230' };
// 약장: 칸칸의 서랍 가운데 넷이 열려 네 빛깔이 새어 나온다
X.kind('leej_chest', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.07, 0.2), up = out(el * 4), i, j, Y; g.save(); g.translate(x, y - 14); g.scale(p.sz, p.sz); x = 0; Y = 0; g.globalAlpha = a; at(g, x, Y, 0, [1, up], function () { box(g, LJ.dark, -45, -56, 90, 58); box(g, LJ.wood, -43, -54, 86, 53); box(g, LJ.dark, -49, -60, 98, 5); box(g, LJ.light, -48, -59.4, 96, 1.6); for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) { var X0 = -41 + i * 13.9, Y0 = -52 + j * 12.9; box(g, LJ.dark, X0, Y0, 12.6, 11.4); box(g, LJ.light, X0 + 1, Y0 + 1, 10.6, 8.6); box(g, LJ.wood, X0 + 1, Y0 + 6.4, 10.6, 3.2); ball(g, LJ.brass, X0 + 6.3, Y0 + 6, 1.7); } });
  [[1, 0], [4, 1], [0, 2], [3, 3]].forEach(function (D, i) { var b = out((el - 0.35 - i * 0.14) * 6); if (b <= 0) return; var X0 = x - 41 + D[0] * 13.9, Y0 = Y - 52 + D[1] * 12.9, c = LJ.four[i], w = V.calmN ? 0 : sin(el * 7 + i) * 3; g.globalAlpha = a * 0.5 * b; col(g, c, [X0 + 1, Y0 + 3, X0 + 11.6, Y0 + 3, X0 + 19 + w, Y0 - 34 * b, X0 - 6 + w, Y0 - 34 * b]); g.globalAlpha = a; box(g, LJ.dark, X0 - 1.4, Y0 + 4 * b, 15.4, 12); box(g, c, X0 - 0.2, Y0 + 1 + 4 * b, 13, 4); box(g, LJ.light, X0 - 0.2, Y0 + 5 + 4 * b, 13, 9.8); ball(g, LJ.brass, X0 + 6.3, Y0 + 10 + 4 * b, 2); at(g, X0 + 6.3, Y0 - 2 - 9 * b, 0, b, function () { g.fillStyle = c; for (j = 0; j < 5; j++) at(g, 0, 0, -PI / 2 + (j - 2) * 0.62, 1, function () { lens(g, 0, 13, 4); g.fill(); }); }); }); g.restore(); g.globalAlpha = 1;
} });
// 네 사람: 어깨 넓은 이, 배 두둑한 이, 가슴 큰 이, 엉덩이 넓은 이. 약장 뒤에 옅은 빛으로만 선다
var LJB = [[14, 8, 7], [10, 15, 10], [12, 11, 7], [8, 9, 14]];      // [어깨, 배, 엉덩이]의 반 너비
function body(g, B) {      // 머리와 상투, 벌린 두 팔, 두 다리를 한 획으로 (겹쳐도 얼룩지지 않는다)
  var s = B[0], b = B[1], h = B[2], i; g.beginPath(); g.ellipse(0, -47, 5.4, 6.2, 0, 0, 7); g.moveTo(2.4, -55); g.ellipse(0, -55, 2.4, 2.6, 0, 0, 7); g.moveTo(-3, -42); g.lineTo(3, -42); g.lineTo(s, -38); g.quadraticCurveTo(b * 0.9, -31, b, -24); g.quadraticCurveTo(b, -17, h, -12); g.lineTo(h * 0.9, 6); g.lineTo(2, 6); g.lineTo(1, -8); g.lineTo(-1, -8); g.lineTo(-2, 6); g.lineTo(-h * 0.9, 6); g.lineTo(-h, -12); g.quadraticCurveTo(-b, -17, -b, -24); g.quadraticCurveTo(-b * 0.9, -31, -s, -38); g.closePath();
  g.moveTo(s - 3, -38.6); g.lineTo(s + 2, -37); g.lineTo(s + 11, -20); g.lineTo(s + 7, -17.6); g.closePath(); g.moveTo(3 - s, -38.6); g.lineTo(-s - 7, -17.6); g.lineTo(-s - 11, -20); g.lineTo(-s - 2, -37); g.closePath(); g.fill();
}
X.kind('leej_four', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.25), i; for (i = 0; i < 4; i++) { var b = out((el - 0.1 - i * 0.1) * 3), n = [-50, 50, -76, 76][i]; if (b > 0) at(g, x + n, y - (i > 1 ? 34 : 14), 0, [1.05, 1.05 * b], function () { g.fillStyle = LJ.four[i]; g.globalAlpha = a * 0.17; at(g, 0, -22, 0, 1.13, function () { g.translate(0, 22); body(g, LJB[i]); }); g.globalAlpha = a * 0.42; body(g, LJB[i]); g.globalAlpha = a * 0.85; g.fillStyle = LJ.pale; star(g, 0, [-36, -24, -31, -11][i], 6 + (V.calmN ? 0 : 1.5 * sin(el * 8 + i))); }); } g.globalAlpha = 1;
} });
// 약 김 한 줄기: 서랍에서 흘러나와 휘어 내려가 아군의 몸을 두 바퀴 감고 스민다
X.kind('leej_steam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f * 1.7), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, n = 34, P = [], sx = p.sx * 16 + 8, sy = p.sy * 16; for (i = 0; i <= n; i++) { var t = max(0, q - 0.6 + 0.6 * i / n), X1, Y1; if (t < 0.5) { var u = t * 2; X1 = sx + (x + 10 - sx) * u; Y1 = sy + (y - 14 - sy) * u * u - 16 * sin(PI * u) + 3 * sin(u * 9); } else { u = (t - 0.5) * 2; X1 = x + cos(u * 12.4) * (10 - 3 * u); Y1 = y - 14 + 19 * u + sin(u * 12.4) * 3.2; } P.push([X1, Y1]); } [[p.c1, 1.7, 0.3], [p.c1, 1, 0.85], [LJ.pale, 0.35, 0.9]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; ribbon(g, P, 3.2 * C[1]); }); g.globalAlpha = 1;
} });
function ribbon(g, P, w) { var n = P.length - 1, i, L = []; g.beginPath(); for (i = 0; i <= n; i++) { var A = P[max(0, i - 1)], B = P[min(n, i + 1)], d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1, q = w * sin(PI * (0.04 + 0.92 * i / n)); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill(); }
both(function (big) {
  reg('leejema', big, {
    cast: function (c) { open(c).dim(big ? 1.8 : 1.5).castPose(LJ.brass).sfx('chant').light(c.ux, c.uy - 1, 42, LJ.brass, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; if (big) c.fx('leej_four', { x: x, y: y, dur: 1.9 }); c.fx('leej_chest', { x: x, y: y - (big ? 0.4 : 0), sz: big ? 0.74 : 1, dur: big ? 1.8 : 1.65 }); [0, 1, 2, 3].forEach(function (i) { c.at((big ? 0.25 : 0.35) + i * 0.15, function () { c.sfx(big ? 'buff' : 'guard').light(x + (i - 1.5) * 1.6, y - 2, 30, LJ.four[i], 0.5, 0.3); }); }); c.at(1, function () { c.boom('heal'); }); if (big) c.at(0.6, function () { c.who(true, function (ax, ay, i) { c.at(i * 0.09, function () { var k = LJ.four[i % 4], D = [[-1.6, -3], [1.1, -3.1], [-2.2, -2.2], [0.3, -1.5]][i % 4]; c.fx('leej_steam', { x: ax, y: ay, sx: x + D[0], sy: y - 0.5 + D[1], c1: k, dur: 1.05 }); c.at(0.5, function () { c.burst(ax, ay - 0.3, [k, LJ.pale], 6, { spd: 26, up: 36, life: 0.8, grav: -8, size: 2 }).ring(ax, ay + 0.2, 14, k, { dur: 0.6, rise: 6 }); }); }); }, 8); }); else c.at(1, function () { c.who(true, function (ax, ay, i) { c.at(i * 0.07, function () { var k = LJ.four[i % 4]; c.fx('orb', { x: x + (i % 4 - 1.5) * 1.8, y: y - 3, x1: ax, y1: ay - 0.4, h: 14, head: 'star', s: 6, c: k, tr: 1, dur: 0.34 }); c.at(0.34, function () { c.burst(ax, ay - 0.3, [k, LJ.pale], 6, { spd: 26, up: 36, life: 0.8, grav: -8, size: 2 }).ring(ax, ay + 0.2, 14, k, { dur: 0.6, rise: 6 }); }); }); }, 6); }); }
  });
});

// ───────── 허준 · 펼친 책과 스물다섯 권 ─────────
var HJ = { cover: '#2f5d8a', cover2: '#1c3a58', page: '#fbf3dc', shade: '#d8c8a0', ink: '#3a3028', red: '#d8443a', green: '#5ec48a', gold: '#ffd86a', skin: '#e9c9a0' };
// 커다란 책이 펼쳐지고, 책장 위에 사람의 몸 그림이 떠오른다. 침 자리마다 빛이 켜진다
X.kind('heoj_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.2), o = out(el * 3), i, Y = y - 15, H = 58; at(g, x, Y, 0, [0.25 + 0.75 * o, o], function () { g.globalAlpha = a; g.fillStyle = HJ.cover2; g.beginPath(); g.moveTo(0, 4); g.lineTo(-54, 1); g.lineTo(-54, -H - 3); g.lineTo(0, -H); g.lineTo(54, -H - 3); g.lineTo(54, 1); g.closePath(); g.fill(); [-1, 1].forEach(function (s) { [[HJ.shade, 0], [HJ.page, 2]].forEach(function (C) { var d = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, 1 - d); g.quadraticCurveTo(s * 26, -7 - d, s * (51 - d), -1 - d); g.lineTo(s * (51 - d), -H + d * 0.3); g.quadraticCurveTo(s * 26, -H - 7, 0, -H + 1); g.closePath(); g.fill(); }); }); g.globalAlpha = a * 0.75; for (i = 0; i < 6; i++) { box(g, HJ.ink, 45 - i * 6.6, -H + 4 + (i % 3) * 3, 1.5, H - 16 - (i % 2) * 9); } box(g, HJ.red, 8, -20, 6, 8);
    g.globalAlpha = a * u01(el * 3 - 0.5); ball(g, HJ.ink, -26, -48, 6.4, 7.2); ball(g, HJ.skin, -26, -48, 5, 5.8); [[HJ.ink, 1.3], [HJ.skin, 0]].forEach(function (C) { var d = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-29 - d, -42); g.quadraticCurveTo(-41 - d, -40, -40 - d, -24); g.lineTo(-37 + d, -24); g.lineTo(-35 + d, -32); g.quadraticCurveTo(-37 - d, -15, -33 - d, -8 + d); g.lineTo(-19 + d, -8 + d); g.quadraticCurveTo(-15 + d, -15, -17 - d, -32); g.lineTo(-15 - d, -24); g.lineTo(-12 + d, -24); g.quadraticCurveTo(-11 + d, -40, -23 + d, -42); g.closePath(); g.fill(); }); g.fillStyle = HJ.red; box(g, HJ.red, -26.6, -40, 1.2, 28); ball(g, HJ.red, -26, -33, 3.4); ball(g, HJ.green, -26, -23, 4, 3); ball(g, HJ.gold, -26, -15, 3, 2.4); });
  [[-26, -52], [-37, -34], [-15, -34], [-26, -38], [-31, -20], [-21, -20], [-26, -12]].forEach(function (P, i) { var b = u01((el - 0.5 - i * 0.08) * 6); if (!b) return; var X1 = x + P[0], Y1 = Y + P[1], h = 26 * (1 - b); g.globalAlpha = a; g.fillStyle = '#e8eef8'; g.fillRect(X1 - 0.6, Y1 - 13 - h, 1.2, 13); ball(g, HJ.gold, X1, Y1 - 14 - h, 1.8); if (b >= 1) { g.fillStyle = HJ.gold; star(g, X1, Y1, 5 + (V.calmN ? 0 : 1.5 * sin(el * 10 + i))); } }); g.globalAlpha = 1;
} });
function vol(g, c) { box(g, HJ.cover2, -9, -13, 18, 26); box(g, c ? '#6d4b8a' : HJ.cover, -8, -12, 16, 24); box(g, HJ.page, 3, -9, 3.6, 12); box(g, HJ.gold, -6.6, -12, 1.2, 24); for (var i = 0; i < 4; i++) box(g, HJ.page, -8, -9 + i * 6, 3, 0.9); }
// 스물다섯 권이 소용돌이로 날아올라 다섯 겹의 벽으로 꽂히고, 한꺼번에 책장을 흩날린다
X.kind('heoj_vols', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = 1 - u01((el - p.dur + 0.3) * 3.4), i; for (i = 0; i < 25; i++) { var t = el - i * 0.022, q = X.ease(u01(t / 0.62)), z = i * 0.7 + (V.calmN ? 1 : t * 7), r = 64 * (1 - q * 0.4), X0 = x + cos(z) * r, Y0 = y - 6 + sin(z) * r * 0.5 - 24 * q, X1 = x + (i % 5 - 2) * 20, Y1 = y - 24 - ((i / 5) | 0) * 15 + Math.abs(i % 5 - 2) * 3; if (t <= 0) continue; at(g, X0 + (X1 - X0) * q * q, Y0 + (Y1 - Y0) * q * q, (1 - q) * sin(z) * 0.9, [0.95, 0.95 * 0.62], function () { g.globalAlpha = a * min(1, t * 8); vol(g, i % 7 === 3); }); }
  var b = el - 0.98; if (b > 0) for (i = 0; i < 14; i++) { z = -PI + (i + 0.5) / 14 * PI; var R = 26 + 74 * out(b * 1.3), wv = V.calmN ? 0 : sin(el * 8 + i) * 4; at(g, x + cos(z) * R, y - 40 + sin(z) * R * 0.62 + 34 * b * b + wv, z * 0.6 + b * 2 * (i % 2 ? 1 : -1), [1, 0.55 + 0.45 * Math.abs(cos(el * 5 + i))], function () { g.globalAlpha = a * (1 - u01((b - 0.45) * 2.4)); box(g, HJ.shade, -7, -9, 14, 18); box(g, HJ.page, -6, -8, 12, 16); for (var j = 0; j < 3; j++) box(g, HJ.ink, 3 - j * 4, -6, 1, 11 - j * 2); }); } g.globalAlpha = 1;
} });
both(function (big) {
  reg('heojun', big, {
    cast: function (c) { open(c).dim(big ? 1.8 : 1.5).castPose(HJ.green).sfx('chant').light(c.ux, c.uy - 1, 42, HJ.gold, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy, cols = [HJ.green, HJ.gold, HJ.page]; c.fx(big ? 'heoj_vols' : 'heoj_book', { x: x, y: y, dur: big ? 1.85 : 1.65 }); c.sfx('flip'); (big ? [0.15, 0.3, 0.45, 0.6, 0.75] : [0.5, 0.66, 0.82, 0.98]).forEach(function (t) { c.at(t, function () { c.sfx(big ? 'flip' : 'runeTick'); }); }); c.at(1, function () { c.boom('heal').light(x, y - 2, 44, HJ.gold, 0.65, 0.4); if (big) c.wash(HJ.gold, 0.07, 0.7).sfx('shield'); }); gift(c, 1.02, cols, function (ax, ay) { c.fx('heoj_pin', { x: ax, y: ay, dur: 0.7 }); }); }
  });
});
// 머리 위에 꽂히는 침 하나와 번지는 초록 물결
X.kind('heoj_pin', { L: 1, draw: function (g, p, f, time, V, x, y) { var b = u01(f * 5), a = 1 - u01((f - 0.6) * 2.5), Y = y - 10 - 22 * (1 - b); g.globalAlpha = a; box(g, '#e8eef8', x - 0.6, Y - 12, 1.2, 12); ball(g, HJ.gold, x, Y - 13, 2); if (b >= 1) { g.fillStyle = HJ.green; g.globalAlpha = a * 0.8; ring(g, x, y - 10, 4 + 16 * out(f * 1.6), 2 + 6 * out(f * 1.6), 1.6); } g.globalAlpha = 1; } });

// ───────── 장금 · 차려지는 밥상 ─────────
var JG = { wood: '#7e3f26', dark: '#42201a', light: '#b4623a', bowl: '#f6f3ea', bowl2: '#c3bda9', rice: '#ffffff', brass: '#e6b752', gold: '#ffd877', pale: '#fff7dd', food: ['#e8503a', '#6fb04a', '#f2b632', '#a8622e', '#f0e2c0', '#d86a8a', '#3f8a5a', '#f08a34'] };
function dish(g, i, z) { ball(g, JG.bowl2, 0, 1.6, 8.6 * z, 4.6 * z); ball(g, JG.bowl, 0, 0, 8.6 * z, 4.4 * z); ball(g, JG.food[i % 8], 0, -0.7 * z, 6.4 * z, 3.1 * z); ball(g, JG.food[(i * 3 + 2) % 8], -1.6 * z, -1.4 * z, 2.6 * z, 1.3 * z); ball(g, JG.food[(i * 5 + 4) % 8], 2.4 * z, -0.8 * z, 2 * z, 1 * z); }
function steam(g, x, y, h, el, i, a) { var w = sin(el * 3 + i) * 3; g.globalAlpha = a; g.fillStyle = JG.pale; g.beginPath(); g.moveTo(x - 1.4, y); g.bezierCurveTo(x - 8 + w, y - h * 0.35, x + 8 + w, y - h * 0.6, x + w, y - h); g.bezierCurveTo(x + 11 + w, y - h * 0.6, x - 4 + w, y - h * 0.3, x + 1.4, y); g.fill(); }
// 둥근 상이 놓이고 그릇이 하나씩 내려앉는다. 각성은 가운데 신선로가 끓고, 위에서 아홉 칸 찬합이 꽃처럼 열린다
X.kind('jangg_table', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.05, 0.2), u = out(el * 5), i, Y = y - 33, RX = p.big ? 60 : 47, RY = p.big ? 21 : 17, n = p.big ? 11 : 7, tm = V.calmN ? 0.5 : el; g.globalAlpha = a; at(g, x, Y - 20 * (1 - u), 0, u, function () { [-1, 1].forEach(function (s) { col(g, JG.dark, [s * RX * 0.66, 6, s * RX * 0.8, 4, s * RX * 0.7, 18, s * RX * 0.78, 25, s * RX * 0.62, 25, s * RX * 0.56, 16]); }); ball(g, JG.dark, 0, 4, RX + 2, RY + 2); ball(g, JG.wood, 0, 0, RX + 1, RY + 1); ball(g, JG.light, 0, -0.6, RX - 3, RY - 2); ball(g, JG.wood, 0, 0, RX - 5, RY - 3.4); });
  var o = []; for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.3; o.push([cos(z) * RX * 0.72, sin(z) * RY * 0.68, i]); } o.push([0, 0, n]); o.sort(function (A, B) { return A[1] - B[1]; }); o.forEach(function (D) { var b = u01((el - 0.22 - D[2] * (p.big ? 0.055 : 0.08)) * 7), X0 = x + D[0], Y0 = Y + D[1] - 2 - 34 * (1 - b * b); if (!b) return; if (D[2] === n) { g.globalAlpha = a * min(1, b * 2); if (p.big) at(g, X0, Y0, 0, 1, function () { ball(g, JG.dark, 0, 1, 15, 7); ball(g, JG.brass, 0, -1, 14, 6.6); for (i = 0; i < 8; i++) { var z = i / 8 * PI * 2; ball(g, JG.food[i], cos(z) * 9.4, -2 + sin(z) * 4, 3.6, 2.1); } box(g, JG.brass, -4, -14, 8, 13); ball(g, JG.dark, 0, -14, 4, 1.7); col(g, '#ff7a2a', [-3, -14, -1, -23 - 3 * sin(tm * 14), 1, -18, 3, -14]); }); else at(g, X0, Y0, 0, 1, function () { ball(g, JG.dark, 0, 2.4, 10.6, 5.4); ball(g, JG.brass, 0, 0, 10.4, 5.4); g.fillStyle = JG.rice; g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(0, -14, 8, 0); g.quadraticCurveTo(0, 4.4, -8, 0); g.fill(); }); } else at(g, X0, Y0, 0, 1, function () { g.globalAlpha = a * min(1, b * 2); dish(g, D[2], p.big ? 0.9 : 0.95); }); });
  if (el > 0.7) for (i = 0; i < 4; i++) steam(g, x - 30 + i * 20, Y - 6 - (i % 3) * 3, 34 + 9 * (i % 2), tm, i * 1.7, a * 0.55 * u01((el - 0.7) * 3));
  if (p.big) { var q = out((el - 0.85) * 2.6); if (q > 0) at(g, x, Y - 48, (1 - q) * 0.9, [q, 0.62 * q], function () { g.globalAlpha = a; [[JG.dark, 35], [JG.brass, 33], [JG.dark, 31]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 8; i++) g.lineTo(cos(i * PI / 4 + PI / 8) * C[1], sin(i * PI / 4 + PI / 8) * C[1]); g.closePath(); g.fill(); }); for (i = 0; i < 8; i++) { var z0 = i * PI / 4 + PI / 8 + 0.05, z1 = z0 + PI / 4 - 0.1; col(g, JG.food[i], [cos(z0) * 13, sin(z0) * 13, cos(z0) * 29.5, sin(z0) * 29.5, cos(z1) * 29.5, sin(z1) * 29.5, cos(z1) * 13, sin(z1) * 13]); g.globalAlpha = a * 0.4; col(g, W, [cos(z0) * 24, sin(z0) * 24, cos(z0) * 28, sin(z0) * 28, cos(z1) * 28, sin(z1) * 28, cos(z1) * 24, sin(z1) * 24]); g.globalAlpha = a; } ball(g, JG.pale, 0, 0, 11.4); g.fillStyle = JG.food[5]; for (i = 0; i < 5; i++) at(g, 0, 0, i * PI * 0.4, 1, function () { lens(g, 0, 8, 2.8); g.fill(); }); }); } g.globalAlpha = 1;
} });
X.kind('jangg_bowl', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 5), a = X.env(f, 0.08, 0.3), Y = y - 15 - 5 * u; g.globalAlpha = a; ball(g, JG.dark, x, Y + 2, 8.4 * u, 4.4 * u); ball(g, JG.brass, x, Y, 8.2 * u, 4.2 * u); ball(g, JG.food[p.n % 8], x, Y - 0.6, 6 * u, 2.8 * u); steam(g, x, Y - 2, 17 * u, V.calmN ? 0.5 : f * 3, p.n, a * 0.7); g.globalAlpha = 1; } });
both(function (big) {
  reg('janggeum', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(JG.gold).sfx('ready').light(c.ux, c.uy - 1, 42, JG.gold, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('jangg_table', { x: x, y: y, big: big, dur: big ? 1.95 : 1.65 }); c.sfx('guard'); [0.3, 0.42, 0.54, 0.66, 0.78].forEach(function (t) { c.at(t, function () { c.sfx('coinTick'); }); }); if (big) c.at(0.88, function () { c.sfx('win').light(x, y - 4, 44, JG.gold, 0.6, 0.4).spray(x, y - 4, [JG.gold, JG.pale], 10, -PI / 2, 3, { spd: 70, up: 10, life: 0.8, grav: 30, size: 2 }); }); c.at(1, function () { c.boom('heal'); }); gift(c, 1, [JG.gold, JG.pale, JG.food[0]], function (ax, ay, i) { c.fx('jangg_bowl', { x: ax, y: ay, n: i * 3, dur: 0.85 }); }); }
  });
});

// ───────── 심청 · 바다와 연꽃 ─────────
// 치맛자락은 물결에, 두 팔과 댕기는 떠오르는 높이에 맞춘다.
function girl(g,w,rise){
  var ink='#21172e',skin='#ffcf9c',red='#bf2145',gold='#fabc57',silk='#fffcf1';
  g.fillStyle='#bc4866';g.beginPath();g.moveTo(-4,-19);
  g.quadraticCurveTo(-15,-4,-14-w,12);g.quadraticCurveTo(-w,18,14-w,12);
  g.quadraticCurveTo(14,-4,4,-19);g.fill();
  col(g,'#fec2c0',[-4,-18,-12-w,11,-3-w,14,8-w,12,5,-16]);
  col(g,silk,[-2,-18,-7-w,11,-1-w,13,3-w,11,2,-18]);
  col(g,'#e68188',[4,-16,4-w,10,8-w,8]);
  for(var s=-1;s<=1;s+=2){
    var hand=-15-12*rise+s*w*.73;
    ball(g,skin,s*18,hand,2);
    col(g,'#caa6bd',[s*4,-27,s*18,hand-2,s*16,hand+4,s*8,hand+4,s*4,-17]);
    col(g,silk,[s*4,-28,s*18,hand-2,s*16,hand+2,s*8,hand+2,s*4,-19]);
    col(g,red,[s*16,hand-3,s*18,hand-2,s*16,hand+3,s*14,hand+2]);
  }
  col(g,silk,[-6,-28,6,-28,6,-17,-6,-17]);
  col(g,'#1f6174',[-4,-28,0,-24,4,-28,6,-27,1,-22,-2,-22,-6,-27]);
  col(g,red,[-6,-18,6,-18,6,-16,-6,-16]);
  col(g,red,[0,-22,4,-24,3,-20,5-w,-11,2-w,-9]);
  ball(g,gold,1,-22,1.4);
  ball(g,ink,0,-34,6.7);ball(g,skin,.4,-33,4.9);
  col(g,ink,[-6,-34,-3,-39,3,-39,6,-33,1,-36,-2,-34]);
  box(g,ink,-2.7,-33,1.9,1);box(g,ink,1.4,-33,1.9,1);
  for(var i=0;i<6;i++)ball(g,ink,-5-i*(.76+rise)-w*i/6,-33+i*3.3,2.4-i*.13);
  var x=-9-w-5*rise;
  col(g,red,[x-2,-18,x+2,-18,x+1,-11,x-4,-8]);
  ball(g,red,-5,-37,2.6);ball(g,gold,-5,-37,1.3);
}
both(function (big) {
  reg('simcheong', big, {
    motion: big ? '네 번 피어나는 연꽃' : '',
    cast: function (c) { open(c); DS.tales.start(c, big, c.s, girl); },
    pulse: function (c) { DS.tales.tide(c, false); },
    beat: function (c, i, last) { DS.tales.tide(c, last); },
    cancel: function (c) { DS.tales.cancel(c); }
  });
});
})();
