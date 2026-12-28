// 명품 필살기 (ac): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이름난 이들의 얼굴과 몸은 그리지 않는다. 물건과 그림자와 장면으로 알아보게 한다: 도깨비 = 첫눈을 부르는 북과 불꽃 부채, 해원맥 = 명부와 붉은 패, 덕춘 = 모은 두 손과 연등,
//   고니 = 화투 한 장, 하니 = 운동화와 결승선, 기영이 = rubberstep.js, 링크 = 멈춘 시계와 모래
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
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, t0, cols, fn) { c.at(t0, function () { c.who(true, function (x, y, i) { c.at(i * 0.07, function () { c.burst(x, y - 0.3, cols, 5, { spd: 24, up: 36, life: 0.8, grav: -8, size: 2 }).ring(x, y + 0.2, 13, cols[0], { dur: 0.6, rise: 6 }); if (fn) fn(x, y, i); }); }, 6); }); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

     // 달리는 길 (칸, 쓴 이가 원점)


// ───────── 도깨비 · 회복이 커질 때마다 북을 치고 부채를 편다 ─────────
both(function (big) {
  reg('dokkaebi', big, {
    motion: big ? '부채를 펴서 도깨비불 날리기' : '방망이로 북을 쳐 첫눈 부르기',
    cast: function (c) { open(c); DS.clubFire.start(c, big); },
    pulse: function (c) { DS.clubFire.tap(c, false); },
    beat: function (c, i, last) { DS.clubFire.tap(c, last); },
    cancel: function (c) { DS.clubFire.cancel(c); }
  });
});

// ───────── 해원맥 · 명부와 붉은 패, 저승 칼바람 ─────────
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.28] : [0.52, 0.92];
  U.combo('w_haewonmaek' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.17, desc: '6칸 안의 적 하나를 검은 칼바람에 가둬 세 번 베고, 크게 한 번 더 벤다. 모두 더해 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } : { beats: B, w: [1, 1.8], k: 1.03, desc: '명부에 이름이 오른 6칸 안의 적 하나를 붉은 패로 묶고 벤다. 모두 더해 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 데려갈 사람은 꼭 데려간다.' });
});

// ───────── 덕춘 · 모은 두 손과 연등 ─────────
var DC = { pale: '#fffaf0', gold: '#ffd98a', skin: '#ffe6cc', shade: '#e6b893', pink: '#ffa9c4', rose: '#e0688e', blue: '#a8d4ff', leaf: '#5aa878', warm: '#ffb75a', night: '#23305c', sleeve: '#4a5272' };
// 모은 두 손: 빛으로 된 큰 손바닥이 마주 닿으면, 손끝에서 둥근 빛의 겹이 번진다
X.kind('duk_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), q = X.ease(u01(el / 0.26)), i, tm = V.calmN ? 0.3 : el, Y = y - 20; for (i = 0; i < 3; i++) { var b = u01((el - 0.24 - i * 0.12) * 2); if (b) { g.globalAlpha = a * (1 - b) * 0.8; g.fillStyle = i % 2 ? DC.blue : DC.gold; ring(g, x, Y - 26, 18 + 66 * b, 18 + 50 * b, 2.4); } } g.globalAlpha = a * 0.22 * q; ball(g, DC.gold, x, Y - 26, 42, 40); for (i = 0; i < 12; i++) at(g, x, Y - 28, i * PI / 6 + tm * 0.25, 1, function () { g.globalAlpha = a * 0.55 * q; g.fillStyle = DC.gold; lens(g, 34, 46 + 5 * (i % 2), 1.8); g.fill(); });
  [-1, 1].forEach(function (s) { at(g, x + s * 27 * (1 - q), Y, s * 0.34 * (1 - q), [s, 1], function () { g.globalAlpha = a; [[DC.shade, 1.3], [DC.skin, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(0.2, 2); g.lineTo(0.2, -56 - o); g.quadraticCurveTo(5 + o, -57 - o, 6 + o, -48); g.quadraticCurveTo(10 + o, -47, 10 + o, -38); g.quadraticCurveTo(14 + o, -30, 13 + o, -14); g.lineTo(11 + o, 2); g.closePath(); g.fill(); }); box(g, DC.shade, 5.4, -47, 1, 22); box(g, DC.shade, 9.4, -37, 0.9, 15); g.fillStyle = DC.shade; g.beginPath(); g.moveTo(1, -10); g.quadraticCurveTo(9, -16, 8, -30); g.quadraticCurveTo(5, -31, 4, -27); g.quadraticCurveTo(4, -18, 1, -15); g.fill(); col(g, DC.sleeve, [0, 0, 13, -3, 21, 12, 0, 13]); box(g, DC.pale, 0, -1.4, 13.4, 3); }); }); g.globalAlpha = 1;
} });
function lotus(g, r, lit) { [[DC.rose, 1.1], [DC.pink, 0.95]].forEach(function (C) { for (var i = -2; i <= 2; i++) at(g, 0, r * 0.3, i * 0.52, 1, function () { g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 0.6 * C[1], -r * 0.4, -r * 0.34, -r * 1.2 * C[1], 0, -r * 1.4 * C[1]); g.bezierCurveTo(r * 0.34, -r * 1.2 * C[1], r * 0.6 * C[1], -r * 0.4, 0, 0); g.fill(); }); }); g.fillStyle = DC.leaf; g.beginPath(); g.moveTo(-r * 1.05, r * 0.14); g.quadraticCurveTo(0, r * 0.95, r * 1.05, r * 0.14); g.quadraticCurveTo(0, r * 0.5, -r * 1.05, r * 0.14); g.fill(); if (lit) { ball(g, DC.warm, 0, -r * 0.42, r * 0.36, r * 0.5); ball(g, DC.pale, 0, -r * 0.34, r * 0.18, r * 0.3); } }
// 연등의 강: 등 여럿이 굽이쳐 흘러오고, 가운데의 큰 연등이 열리며 금빛 꽃 도장을 찍는다
X.kind('duk_river', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, tm = V.calmN ? 0.5 : el, P = [], q = out(el * 3); function pt(t) { return [x - 98 + 196 * t, y - 36 + 11 * sin(t * 7 + 0.6)]; } for (i = 0; i <= 26 * q; i++) P.push(pt(i / 26)); g.globalAlpha = a * 0.75; g.fillStyle = DC.night; band(g, P, function (v) { return 13 * Math.pow(sin(PI * v), 0.6); }); g.globalAlpha = a * 0.6; g.fillStyle = DC.blue; band(g, P, function (v) { return 1.2 + 0.6 * sin(v * 30 - tm * 8); }); for (i = 0; i < 7; i++) { var t = (i / 7 + tm * 0.13) % 1; if (t > q) continue; var A = pt(t); g.globalAlpha = a * 0.3; ball(g, DC.warm, A[0], A[1] - 4, 14); g.globalAlpha = a; at(g, A[0], A[1] - 2, 0.1 * sin(tm * 4 + i), 1, function () { lotus(g, 7.4, 1); }); } var o = out((el - 0.2) * 3.4); if (o > 0) { g.globalAlpha = a * 0.26; ball(g, DC.gold, x, y - 52, 40 * o); g.globalAlpha = a; at(g, x, y - 46 - 4 * o, 0, o, function () { lotus(g, 24, 1); }); } var b = out((el - 0.55) * 3); if (b > 0) at(g, x, y + 5, tm * 0.35, [b, b], function () { g.scale(1, 1); for (i = 0; i < 8; i++) at(g, 0, 0, i * PI / 4, 1, function () { g.globalAlpha = a2 * 0.5; g.strokeStyle = DC.gold; g.lineWidth = 1.6; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(32, -15, 54, 0); g.quadraticCurveTo(32, 15, 14, 0); g.stroke(); }); }); g.globalAlpha = 1;
} });
X.kind('duk_lamp', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.12, 0.35), u = out(f * 4); g.globalAlpha = a * 0.24; ball(g, DC.blue, x, y - 3, 17 * u, 18 * u); g.fillStyle = DC.pale; g.globalAlpha = a * 0.8; ring(g, x, y - 3, 17 * u, 18 * u, 1.3); g.globalAlpha = a; at(g, x, y - 22 - 6 * f, 0, u, function () { lotus(g, 6.2, 1); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('dukchun', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(DC.gold).sfx('chant').light(c.ux, c.uy - 1, 42, DC.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx(big ? 'duk_river' : 'duk_hands', { x: x, y: y, dur: big ? 1.9 : 1.6 }); c.at(big ? 0.55 : 0.26, function () { c.boom('holy').light(x, y - 2, 44, DC.gold, 0.6, 0.4); }); if (big) c.wash(DC.night, 0.08, 1.1); c.at(0.66, function () { c.boom('shield').sfx('heal'); }); gift(c, 0.56, [DC.gold, DC.pink, DC.pale], function (ax, ay) { c.fx('duk_lamp', { x: ax, y: ay, dur: 1 }); }); }
  });
});

// 패의 피해 배분. 날아가는 그림은 moondeal.js에서 그린다.
both(function (big) {
  var B = big ? [0.36, 0.52, 0.68, 1.42] : [0.34, 0.56, 0.9];
  U.combo('w_goni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.15, desc: '직선 6칸에 패를 세 번 뿌리고, 마지막 한 장을 뒤집어 크게 날린다. 모두 더해 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } : { beats: B, w: [1, 1, 1.8], k: 1.12, desc: '화투를 곧게 세 번 날려 직선 6칸에 모두 더해 270%. 두 칸 밀어낸다. 손이 눈보다 빠르다.' });
});

// 아귀는 밑장을 잡는 그림을 bottomdeal.js에서 따로 그린다.
both(function (big) {
  var B = big ? [0.5, 0.74, 1.3] : [0.46, 0.7, 1.12];
  if (!U.combo('w_agwi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 3], k: 1.04, desc: '밑에서 빠지는 패를 노려보다 큰 손으로 덮친다. 5칸 안의 적 하나에게 모두 더해 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 2], k: 1.04, desc: '판 너머로 지켜본다. 5칸 안의 적 하나에게 싸늘한 눈길을 세 번 보내 모두 더해 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 가슴에 찬 바람이 분다.' })) return;
});

// ───────── 링크 · 멈춘 시계와 모래 ─────────
var LK = { gold: '#ffd76a', deep: '#8a6420', blue: '#6fe0ff', blue2: '#1f7fb8', pale: '#f0fdff', ink: '#13283a', green: '#58c070', sand: '#ffe39a', glass: '#c8f4ff', wood: '#7a4e28' };
// 푸른 화살이 꽂히면 빛의 고리가 적을 가두고, 커다란 시계의 바늘이 돌다 딱 멎는다. 멈춘 동안 작은 시계가 남은 때를 센다
X.kind('link_clock', { L: 1, draw: function (g, p, f, time, V) {
  var F = U.follow(V, p), el = f * p.dur, sz = p.big ? 33 : 36, q = out(el * 6), st = p.stop, hold = max(0, el - st), sm = X.ease(u01((hold - 0.4) / 0.3)), R = sz * (1 - 0.68 * sm), a = min(1, el * 10) * (1 - u01((el - p.dur + 0.2) * 5)) * (1 - 0.25 * sm), i, spin = V.calmN ? 0 : (el < st ? el * 17 : st * 17), X0 = F[0], Y0 = F[1] - 6 - 20 * sm; at(g, X0, Y0, 0, q, function () { g.globalAlpha = a * 0.3; ball(g, LK.blue2, 0, 0, R); g.globalAlpha = a; g.fillStyle = LK.ink; ring(g, 0, 0, R + 1.6, R + 1.6, 5.6 * (1 - 0.4 * sm)); g.fillStyle = LK.gold; ring(g, 0, 0, R, R, 3 * (1 - 0.4 * sm)); for (i = 0; i < 12; i++) at(g, 0, 0, i * PI / 6, 1, function () { box(g, i % 3 ? LK.blue : LK.pale, R * 0.72, -R * (i % 3 ? 0.02 : 0.04), R * 0.13, R * (i % 3 ? 0.04 : 0.08)); }); if (sm > 0) { var left = 1 - u01((el - st - 0.5) / (p.dur - st - 0.7)); g.globalAlpha = a * 0.6; g.fillStyle = LK.blue; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R * 0.8, -PI / 2, -PI / 2 + PI * 2 * left); g.closePath(); g.fill(); g.globalAlpha = a; } [[spin, 0.66, 0.05], [spin / 6 + 1, 0.44, 0.075]].forEach(function (Hd) { at(g, 0, 0, -PI / 2 + Hd[0], 1, function () { [[LK.ink, 1.9], [LK.pale, 1]].forEach(function (C) { g.fillStyle = C[0]; poly(g, [-R * 0.1, -R * Hd[2] * C[1], R * Hd[1], -R * Hd[2] * 0.4 * C[1], R * (Hd[1] + 0.08), 0, R * Hd[1], R * Hd[2] * 0.4 * C[1], -R * 0.1, R * Hd[2] * C[1]]); }); }); }); ball(g, LK.ink, 0, 0, R * 0.09); ball(g, LK.gold, 0, 0, R * 0.055); });
  if (hold > 0) { [-0.62, 0.62].forEach(function (r, j) { at(g, F[0], F[1] - 2, r, [1, 1], function () { var L = 30 * out(hold * 8); for (i = -4; i <= 4; i++) { if (Math.abs(i) * 7 > L) continue; g.globalAlpha = a * (0.75 - 0.25 * sm); g.fillStyle = LK.deep; ring(g, i * 7, 0, 4.6, i % 2 ? 1.9 : 3.2, 2); g.fillStyle = LK.gold; ring(g, i * 7, 0, 4, i % 2 ? 1.4 : 2.6, 1.2); } }); }); if (hold < 0.4) { g.globalAlpha = 1 - hold * 2.5; g.fillStyle = LK.pale; ring(g, F[0], F[1] - 6, sz + 60 * hold, sz + 60 * hold, 2.4); } } g.globalAlpha = 1;
} });
X.kind('link_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), q = u01(el / p.go), X1 = F[0], Y1 = F[1] - 5, D = Math.sqrt((X1 - x) * (X1 - x) + (Y1 - y + 5) * (Y1 - y + 5)) || 1, a = 1 - u01((el - p.dur + 0.2) * 5); frame(g, x, y - 5, Math.atan2(Y1 - y + 5, X1 - x), function () { var d = D * q; g.globalAlpha = a * 0.35 * (1 - u01((el - p.go) * 5)); g.fillStyle = LK.blue; lens(g, max(0, d - 110), d, p.w * 2.2); g.fill(); g.globalAlpha = a; g.fillStyle = LK.blue; lens(g, max(0, d - 84), d, p.w); g.fill(); g.fillStyle = LK.pale; lens(g, max(0, d - 64), d, p.w * 0.42); g.fill(); for (var i = 0; i < 3; i++) { g.globalAlpha = a * (0.9 - i * 0.25); g.fillStyle = LK.gold; at(g, d - 12 - i * 17, 0, 0, 1, function () { ring(g, 0, 0, 3 + i, 8 + i * 2.4, 1.3); }); } g.globalAlpha = a; col(g, LK.ink, [d - 9, -6.4, d + 9, 0, d - 9, 6.4, d - 4, 0]); col(g, LK.pale, [d - 7, -4.6, d + 6, 0, d - 7, 4.6, d - 3, 0]); col(g, LK.green, [d - 46, -5, d - 34, -4, d - 28, 0, d - 34, 4, d - 46, 5, d - 40, 0]); }); g.globalAlpha = 1; } });
// 큰 모래시계: 뒤집히며 모래가 쏟아지다가, 화살이 꿰뚫는 순간 모래알까지 그 자리에 멎는다
X.kind('link_glass', { L: 1, draw: function (g, p, f, time, V) { var F = U.follow(V, p), el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.26) * 4)), t = min(el, p.stop), q = u01(t / p.stop), i, r = PI * X.ease(u01(el / 0.2)); at(g, F[0], F[1] - 40, r + PI, 0.98, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { box(g, LK.ink, -25, s * 39 - 4, 50, 8); box(g, LK.wood, -23.6, s * 39 - 2.8, 47.2, 5.6); box(g, LK.gold, -23.6, s * 39 - 2.8, 47.2, 1.4); }); [-21, 19].forEach(function (d) { box(g, LK.wood, d, -36, 2.6, 72); }); g.globalAlpha = a * 0.45; g.fillStyle = LK.glass; g.beginPath(); g.moveTo(-16, -35); g.lineTo(16, -35); g.bezierCurveTo(17, -14, 3, -8, 2.4, 0); g.bezierCurveTo(3, 8, 17, 14, 16, 35); g.lineTo(-16, 35); g.bezierCurveTo(-17, 14, -3, 8, -2.4, 0); g.bezierCurveTo(-3, -8, -17, -14, -16, -35); g.fill(); g.globalAlpha = a; g.fillStyle = LK.sand; var h = 24 * (1 - 0.6 * q); g.beginPath(); g.moveTo(-13 * (0.5 + h / 48), -h); g.quadraticCurveTo(0, -h + 5, 13 * (0.5 + h / 48), -h); g.quadraticCurveTo(10, -10, 1.6, -1); g.lineTo(-1.6, -1); g.quadraticCurveTo(-10, -10, -13 * (0.5 + h / 48), -h); g.fill(); g.beginPath(); g.moveTo(-14.6, 34); g.quadraticCurveTo(0, 33 - 40 * q, 14.6, 34); g.fill(); for (i = 0; i < 9; i++) { var v = (hs(i, 3) + t * 2.6) % 1; ball(g, LK.sand, (hs(i, 5) - 0.5) * 2.4, 1 + 30 * v, 1.2); } g.globalAlpha = a * 0.7; g.fillStyle = W; g.beginPath(); g.moveTo(-11, -30); g.quadraticCurveTo(-12, -16, -5, -9); g.quadraticCurveTo(-9, -17, -8, -30); g.fill(); if (el > p.stop) { var b = el - p.stop; g.fillStyle = LK.blue; g.globalAlpha = a * (0.45 + 0.4 * (1 - u01(b * 3))); ring(g, 0, 0, 30 + 5 * out(b * 4), 46 + 5 * out(b * 4), 2); g.globalAlpha = a; for (i = 0; i < 10; i++) { var z = i * 2.4; g.fillStyle = i % 2 ? LK.sand : LK.pale; star(g, cos(z) * (26 + 10 * hs(i, 7)), sin(z) * (34 + 10 * hs(i, 8)), 4.4); } } }); g.globalAlpha = 1; } });
both(function (big) {
  reg('link', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.1).castPose(LK.blue).pose('back', 0.2, 5).sfx('arrow').light(c.ux, c.uy, 38, LK.blue, 0.5, 0.4); },
    beat: function (c) { var q = tgt(c), S0 = big ? 0.5 : 0.14, D0 = big ? 4 : 3, cols = [LK.blue, LK.pale, LK.gold]; function o(w) { w.x = w.x == null ? q.x : w.x; w.y = w.y == null ? q.y : w.y; w.tid = q.id; w.lx = q.x; w.ly = q.y; w.big = big; return w; } chips(c, cols, 6); c.sfx('runeTick').shake(0.14); if (big) c.fx('link_glass', o({ stop: S0, dur: 1.35 })); c.at(S0 - 0.14, function () { c.sfx('arrow'); c.fx('link_arrow', o({ x: c.o[0], y: c.o[1], w: big ? 7 : 5, go: 0.13, dur: 0.6 })); if (!c.calm) c.lunge(cos(c.a0), sin(c.a0)); }); c.at(big ? S0 - 0.04 : 0, function () { c.fx('link_clock', o({ stop: big ? 0.16 : S0 + 0.12, dur: D0 - (big ? S0 : 0) })); }); [0, 0.1, 0.2, 0.3].forEach(function (t) { if (t < S0) c.at(t, function () { c.sfx('runeTick'); }); }); c.at(S0, function () { bang(c, big, 'freeze', q.x, q.y, LK.blue, cols, -PI / 2, 3); if (big) c.wash(LK.blue2, 0.09, 0.8); c.at(0.1, function () { c.sfx('press'); }); }); c.at(1.15, function () { c.sfx('runeTick'); }); }
  });
});
})();
