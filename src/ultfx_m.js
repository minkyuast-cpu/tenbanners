// 명품 필살기 (m): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 그 사람의 이야기 한 장면: 잔 다르크 = 펼쳐지는 깃발, 아서 = 누운 큰 칼과 원탁, 계백 = 등을 맞댄 결사대, 유비 = 세 무기와 초가집, 카이사르 = 강 건너기와 군단,
//   존 스노우 = 흰 늑대와 긴 밤의 눈, 척준경 = 꺾이는 창의 숲, 이그리트 = 마주 솟는 칼의 길, 원더우먼 = 올가미와 두 팔찌, 김리 = 구르는 도끼
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function sword(g, a, L, w, C) {      // 자루가 원점, 끝이 +x 인 칼. C = [번짐, 테, 날, 골, 자루]
  lay(g, a, C[0], C[1], C[2], function (m) { poly(g, [4, -w * m, L * 0.86, -w * 0.8 * m, L + 3 * m, 0, L * 0.86, w * 0.8 * m, 4, w * m]); });
  g.fillStyle = C[3]; g.fillRect(8, -0.7, L * 0.7, 1.4); g.fillStyle = C[4]; poly(g, [3, -w * 3, 7, -w * 2.6, 6, 0, 7, w * 2.6, 3, w * 3, 1, 0]); g.fillRect(-w * 2.6, -w * 0.4, w * 2.8, w * 0.8);
}
function man(g, body, metal, spear) {      // 창을 겨눈 병사의 그림자 (+x 를 본다)
  col(g, body, [-7, 11, -6, -3, -3, -8, 4, -8, 7, -2, 5, 3, 8, 11, 3, 11, 0, 4, -3, 11]); g.beginPath(); g.arc(1, -12, 4.2, 0, 7); g.fill(); col(g, metal, [-4, -13, -2, -18, 1, -22, 4, -18, 6, -13]); if (spear) { g.fillRect(-9, -3.4, spear, 1.5); poly(g, [spear - 10, -5.6, spear - 1, -2.6, spear - 10, 0.2]); }
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, fn) { c.who(true, function (x, y, i) { c.at(0.35 + i * 0.07, function () { fn(x, y, i); }); }, 6); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// ───────── 잔 다르크 · 깃발 ─────────
var JE = { pole: '#8a6a3c', gold: '#ffd668', cream: '#fff8e6', shade: '#d9c9a4', blue: '#8fb6ff' };
// 커다란 깃발: 장대가 솟고, 말렸던 천이 바람에 풀린다. 각성은 천이 화면을 가로질러 흐른다
X.kind('jeanne_flag', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), q = X.ease(u01((el - 0.12) / (p.big ? 0.75 : 0.45))), a = f < 0.78 ? 1 : (1 - f) / 0.22, H = (p.big ? 82 : 66) * up, L = (p.big ? 112 : 66) * q, h = p.big ? 40 : 32, n = 14, i, s = p.s, X0 = x - s * (p.big ? 26 : 12), T = y - H + 5;
  function yy(t) { return (V.calmN ? sin(t * 7) * 3 : sin(t * 7 - el * 8) * 5) * t - 5 * t; }
  function cloth(o) { g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(X0 + s * (1 + (L - o) * i / n), T + o + yy(i / n)); g.lineTo(X0 + s * L * 0.76, T + h * 0.5 + yy(0.85)); for (i = n; i >= 0; i--) g.lineTo(X0 + s * (1 + (L - o) * i / n), T + h - o + yy(i / n)); g.closePath(); g.fill(); }
  g.globalAlpha = a; g.fillStyle = JE.pole; g.fillRect(X0 - 1.4, T - 4, 2.8, H + 2); col(g, JE.gold, [X0 - 3.4, T - 4, X0, T - 15, X0 + 3.4, T - 4]);
  if (L > 3) { g.globalAlpha = a * 0.3; g.fillStyle = JE.gold; cloth(-4); g.globalAlpha = a * 0.96; cloth(0); g.fillStyle = JE.cream; cloth(3); g.fillStyle = JE.shade; for (i = 1; i < 6; i++) { var t = i / 6 + (V.calmN ? 0 : (el * 0.5 % 0.16)); if (t > 0.92) continue; poly(g, [X0 + s * L * t, T + 4 + yy(t), X0 + s * (L * t + 5), T + h * 0.5 + yy(t), X0 + s * L * t, T + h - 4 + yy(t), X0 + s * (L * t + 1.5), T + h * 0.5 + yy(t)]); } }
  g.globalAlpha = 1;
} });
// 아군 머리 위의 작은 빛 깃발
X.kind('jeanne_mini', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = X.env(f, 0.1, 0.3), Y = y - 8 - 16 * u, w = sin(f * 14) * 1.5; g.globalAlpha = a; g.fillStyle = JE.gold; g.fillRect(x - 5, Y - 9, 1.3, 17); poly(g, [x - 4, Y - 9, x + 9, Y - 8 + w, x + 5, Y - 4.5 + w, x + 9, Y - 1 + w, x - 4, Y - 1]); col(g, JE.cream, [x - 4, Y - 7.8, x + 6, Y - 7 + w, x + 3, Y - 4.5 + w, x + 6, Y - 2 + w, x - 4, Y - 2.2]); g.globalAlpha = 1; } });
both(function (big) {
  reg('jeanne', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(JE.gold).pose('rise', 0.5, 4).sfx('gandalHorn').light(c.ux, c.uy - 1, 44, JE.gold, 0.6, 0.6); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [JE.gold, JE.cream, JE.blue];
      c.fx('jeanne_flag', { x: x, y: y, s: c.s, big: big, dur: big ? 1.75 : 1.25 }); c.sfx('swoosh').shake(0.12); c.fx('crack', { x: x - c.s * 0.8, y: y + 0.3, r: 16, n: 6, c: JE.gold, dur: 1.6 });
      c.at(0.3, function () { c.sfx('swoosh').spray(x, y - 3, cols, big ? 22 : 12, c.s > 0 ? 0 : PI, 0.7, { spd: 90, up: 8, life: 0.9, grav: 26, size: 2 }); });
      c.who(false, function (ex, ey) { c.fx('zap', { x0: x, y0: y - 1, x1: ex, y1: ey, c: JE.gold, dur: 0.01 }); }, 0);
      gift(c, function (ax, ay, i) { c.fx('jeanne_mini', { x: ax, y: ay, dur: 0.95 }); if (!i) c.sfx('buff'); });
      if (big) { c.wash(JE.gold, 0.08, 0.9); c.at(0.55, function () { c.boom('shield').shake(0.2).flash(JE.cream, 0.08); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: 62, w: 4, c: JE.gold, dust: JE.cream, dur: 0.6 }); }); }
    } });
});

// ───────── 아서 왕 · 누운 큰 칼과 원탁 ─────────
var AR = { gold: '#ffd24f', pale: '#fffce6', blue: '#5f8dff', deep: '#28407f', wood: '#7b5230', dark: '#4a2f1b' }, ARC = [AR.gold, AR.gold, AR.pale, AR.blue, AR.deep];
// 빛의 큰 칼이 길을 따라 쑥 뻗는다. p.sw 이면 뻗은 채로 위에서 내려긋는다
X.kind('arthur_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 4), a = f < 0.55 ? 1 : (1 - f) / 0.45, r = p.sw ? p.sw * (1 - X.ease(u01(f * 3.4))) : 0; at(g, x, y - 5, p.a + r, [1, 1], function () { if (r) { g.globalAlpha = 0.35 * a; g.fillStyle = AR.gold; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, p.len, 0, p.sw - r, p.sw < 0); g.fill(); } g.translate(9 + (p.sw ? 0 : (q - 1) * p.len * 0.5), 0); sword(g, a, p.len * (p.sw ? 1 : 0.4 + 0.6 * q), p.w, ARC); }); g.globalAlpha = 1;
} });
// 원탁: 둥근 상 둘레에 열두 자루. p.go 에 칼들이 길로 날아간다
X.kind('arthur_table', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el * 6), a = 1 - u01((el - 0.5) * 3), i, q = X.ease(u01((el - p.go) / 0.34)); g.save(); g.translate(x, y + 3); g.scale(1, 0.62); g.globalAlpha = a * 0.55; [[AR.dark, 40], [AR.gold, 37], [AR.wood, 35], [AR.gold, 14], [AR.dark, 12]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, C[1] * u, 0, 7); g.fill(); }); g.restore();
  for (i = 0; i < 12; i++) { var z = i / 12 * PI * 2, X0 = cos(z) * 38 * u, Y0 = 3 + sin(z) * 24 * u - 8 * u, d = p.len * (0.45 + 0.6 * hs(i, 3)), X1 = cos(p.a) * d - sin(p.a) * (i - 5.5) * 3.4, Y1 = sin(p.a) * d + cos(p.a) * (i - 5.5) * 3.4, r = z + PI, dr = Math.atan2(sin(p.a - r), cos(p.a - r)); at(g, x + X0 + (X1 - X0) * q, y + Y0 + (Y1 - Y0) * q, r + dr * u01(q * 3), 1, function () { sword(g, (1 - u01((el - p.go - 0.28) * 6)) * u, 20, 1.7, ARC); }); } g.globalAlpha = 1;
} });
both(function (big) {
  reg('arthur', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.2).castPose(AR.gold).sfx('leap').light(c.ux, c.uy, 42, AR.gold, 0.65, 0.5); if (big) c.fx('arthur_table', { x: c.ux, y: c.uy, a: c.a0, len: 96, go: 0.12, dur: 0.85 }); else c.pose('back', 0.18, 6); },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, big ? 3.4 : 2.8), cols = [AR.gold, AR.pale, AR.blue], w = -c.s * 1.5; if (!c.calm) c.lunge(cos(a), sin(a));
      if (!last) { if (!big) c.fx('arthur_blade', { x: c.o[0], y: c.o[1], a: a, len: 78, w: 6, dur: 0.42 }); c.sfx(big ? 'slash' : 'soroCut').shake(0.16); chips(c, cols); c.at(0.2, function () { c.pose('back', 0.2, 7); }); return; }
      c.fx('arthur_blade', { x: c.o[0], y: c.o[1], a: a, sw: big ? 0 : w, len: big ? 98 : 84, w: big ? 11 : 8, dur: big ? 0.85 : 0.7 }); bang(c, big, 'yoruCut', m[0], m[1], AR.pale, cols, a, 1.2);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: big ? 96 : 76, w: 2.3, c: AR.gold, c2: AR.pale, grow: 0.12, dur: 2.2 }); if (big) c.wash(AR.deep, 0.08, 0.8).streak(8, a, AR.gold, 0.4, 0.25);
      c.at(0.25, function () { c.ring(c.o[0], c.o[1], big ? 50 : 34, AR.blue, { dur: 0.5, rise: 6 }).sfx('shield'); });
    } });
});

// ───────── 계백 · 등을 맞댄 결사대 ─────────
var GY = { ink: '#2b1012', red: '#c8302c', ember: '#ff8a3c', steel: '#e9dccb', pale: '#fff0d0', dust: '#a8764a' };
// 둘러선 병사들이 창을 내지르고, 하나씩 불티가 되어 사라진다 (p.stay = 땅에 꽂힌 창만 남는다)
X.kind('gyebaek_men', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = p.lean ? 8 : 12, i, o = []; for (i = 0; i < n; i++) o.push([i / n * PI * 2 + 0.26, i]); o.sort(function (A, B) { return sin(A[0]) - sin(B[0]); });
  o.forEach(function (O) { var z = O[0], st = out(el * 5), th = sin(PI * u01((el - 0.12) * 4)) * 9, gone = u01((el - 0.42 - hs(O[1], 4) * 0.4) * 4), R = p.r * (0.55 + 0.45 * st) + th, X0 = x + cos(z) * R, Y0 = y + 2 + sin(z) * R * 0.66, s = cos(z) < 0 ? -1 : 1, a = 1 - u01((el - p.dur + 0.25) * 4);
    if (gone < 1) at(g, X0, Y0 - gone * 6, sin(z) * 0.5 * s, [s * 1.05, 1.05], function () { g.globalAlpha = st * (1 - gone); man(g, GY.ink, GY.red, 32); g.fillStyle = GY.red; g.fillRect(-5, -4, 10, 2); });
    if (p.stay && gone > 0) at(g, X0, Y0 + 9, (hs(O[1], 7) - 0.5) * 0.8, 1, function () { g.globalAlpha = a * gone; g.fillStyle = GY.ink; g.fillRect(-0.9, -34, 1.8, 34); col(g, GY.steel, [-2.6, -33, 0, -42, 2.6, -33]); if (O[1] % 2) col(g, GY.red, [1, -31, 14, -28, 9, -24, 13, -19, 1, -21]); }); });
  g.globalAlpha = 1;
} });
// 한 바퀴 큰 칼: 붉은 먹처럼 굵다가 끝에서 갈라지는 고리
X.kind('gyebaek_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f * 2.6)), a = f < 0.5 ? 1 : (1 - f) * 2, n = 40, m = Math.floor(n * q), i; if (m < 2) return; g.save(); g.translate(x, y - 1); g.scale(p.s, 0.66); g.rotate(-2.6);
  lay(g, a, GY.ember, GY.red, GY.ink, function (w) { g.beginPath(); for (i = 0; i <= m; i++) { var z = i / n * 6.6, r = p.r + 5 * w * sin(PI * i / m) + hs(i, 3) * 1.6; g.lineTo(cos(z) * r, sin(z) * r); } for (i = m; i >= 0; i--) { z = i / n * 6.6; r = p.r - p.w * w * sin(PI * Math.pow(i / m, 1.4)) - hs(i, 8) * 1.6; g.lineTo(cos(z) * r, sin(z) * r); } g.closePath(); g.fill(); });
  g.rotate(m / n * 6.6); g.globalAlpha = a; g.fillStyle = GY.pale; lens(g, 8, p.r + 12, 2.2); if (q < 1) g.fill(); g.restore(); g.globalAlpha = 1;
} });
both(function (big) {
  reg('gyebaek', big, {
    cast: function (c) { open(c).dim(big ? 1.7 : 1.2).castPose(GY.red).sfx('charge'); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [GY.red, GY.ember, GY.pale];
      c.fx('gyebaek_men', { x: x, y: y, r: big ? 40 : 32, stay: big, lean: c.lite, dur: big ? 1.75 : 1.05 }); c.sfx('slash').shake(0.2).stop(0.05); chips(c, cols); if (!c.calm) c.pose('spin', 0.3, 3); c.at(0.18, function () { c.sfx('slash').shake(0.14); });
      c.at(0.45, function () { c.fx('emit', { x: x, y: y, rate: 14, n: 2, dur: 0.5, cols: cols, o: { spd: 34, up: 50, life: 0.7, grav: -20, size: 2 }, sp: 34 }); });
      if (big) c.at(0.72, function () { c.pose('sink', 0.32, 6).sfx('charge').light(x, y, 40, GY.red, 0.6, 0.35); });
      c.at(big ? 1.02 : 0.36, function () { c.fx('gyebaek_ring', { x: x, y: y, s: c.s, r: big ? 50 : 34, w: big ? 19 : 11, dur: big ? 0.8 : 0.62 }); if (big) { bang(c, true, 'yoruCut', x, y, GY.ember, cols, -PI / 2, 3); c.wash(GY.ink, 0.1, 0.9); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: 60, w: 5, c: GY.ember, dust: GY.dust, dur: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: 34, c: GY.ink, c2: GY.red, dur: 2 }); } else c.sfx('soroCut').shake(0.24).light(x, y, 38, GY.ember, 0.6, 0.25); });
    } });
});

// ───────── 유비 · 세 무기와 초가집 ─────────
var LI = { pink: '#ff9fc0', rose: '#e5628f', pale: '#fff0f4', bark: '#5a3a2a', green: '#4f9c62', steel: '#e8eef6', gold: '#ffd873', straw: '#c9a058', straw2: '#8f6a34', wall: '#e9dcc0', warm: '#ffe9a8', snow: '#f4f8ff' };
function petals(g, x, y, el, n, w, h, cl) { for (var i = 0; i < n; i++) { var t = (el * 0.55 + hs(i, 3)) % 1; at(g, x + (hs(i, 5) - 0.5) * w + sin(t * 6 + i) * 7, y - h + t * h * 1.1, t * 5 + i, 1, function () { g.fillStyle = i % 3 ? cl : LI.pale; lens(g, -2.8, 2.8, 2.4); g.fill(); }); } }
// 복숭아꽃 아래의 맹세: 세 자루가 머리 위에서 한 점에 모인다 (긴 칼, 뱀 창, 쌍칼)
X.kind('liubei_oath', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.2), T = out(el * 3), i, q; g.globalAlpha = a;
  at(g, x, y - 17, 0, [T, T], function () { col(g, LI.bark, [-5, 4, -4, -22, -20, -42, -16, -44, -2, -31, 2, -50, 6, -50, 5, -30, 20, -42, 23, -39, 6, -20, 6, 4]); [[LI.rose, 1.1, 1.5], [LI.pink, 1, 0], [LI.pale, 0.5, -3]].forEach(function (C) { g.fillStyle = C[0]; g.globalAlpha = a * 0.92; g.beginPath(); [[-28, -46, 14], [-14, -60, 15], [5, -68, 15], [22, -58, 15], [32, -43, 12], [-2, -48, 12]].forEach(function (B) { g.moveTo(B[0] + B[2], B[1]); g.arc(B[0], B[1] + C[2], B[2] * C[1], 0, 7); }); g.fill(); }); });
  for (i = 0; i < 3; i++) { q = X.ease(u01((el - 0.16 - i * 0.12) * 5)); if (q <= 0) continue; var r = [-PI * 0.7, -PI * 0.5, -PI * 0.3][i], L = i === 1 ? 4 : 50; at(g, x + [38, 0, -38][i] * (2 - q), y + [8, -24, 8][i] + 26 * (1 - q), r, 1, function () { g.globalAlpha = a * q; g.fillStyle = [LI.bark, LI.gold, LI.bark][i]; g.fillRect(0, -1.1, L, 2.2); g.fillStyle = LI.gold; g.fillRect(L - 2, -2.6, 3, 5.2);
      if (i === 0) { g.fillStyle = LI.green; g.beginPath(); g.moveTo(L, -2); g.quadraticCurveTo(L + 13, -12, L + 24, -3); g.quadraticCurveTo(L + 12, 4, L, 2.4); g.fill(); g.fillStyle = LI.steel; g.beginPath(); g.moveTo(L + 1, -2); g.quadraticCurveTo(L + 13, -9, L + 24, -3); g.quadraticCurveTo(L + 12, -1, L + 1, 0); g.fill(); }
      else if (i === 1) { [-3.4, 3.4].forEach(function (d) { at(g, L, d, d * 0.03, 1, function () { sword(g, a * q, 24, 2, [LI.gold, LI.gold, LI.steel, LI.green, LI.gold]); }); }); }
      else col(g, LI.steel, [L, -2.4, L + 5, 1, L + 10, -4, L + 15, 1, L + 24, -5, L + 25, 5, L + 15, 5.6, L + 10, 1.4, L + 5, 5.6, L, 2.4]); }); }
  if (el > 0.55) { q = u01((el - 0.55) * 3); at(g, x, y - 44, 0, 1, function () { g.globalAlpha = a * (1 - q); g.fillStyle = LI.gold; for (i = 0; i < 8; i++) { g.rotate(PI / 4); lens(g, 6 + 10 * q, 14 + 26 * q, 1.8); g.fill(); } }); }
  g.globalAlpha = a * 0.95; petals(g, x, y + 10, V.calmN ? 0.4 : el, p.lean ? 8 : 16, 120, 84, LI.pink); g.globalAlpha = 1;
} });
// 세 번 찾아간 초가집: 눈 내리는 문 앞에서 세 번 두드리면 문이 열리고, 따뜻한 빛과 함께 봄이 온다
X.kind('liubei_hut', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.07, 0.18), o = X.ease(u01((el - p.go) * 3)), kn = 0, i, z = 0.86 + 0.05 * o; p.kn.forEach(function (t) { kn = max(kn, 1 - Math.abs(el - t - 0.03) * 14); });
  if (o > 0) { g.globalAlpha = a * 0.34 * o; g.fillStyle = LI.warm; for (i = 0; i < 7; i++) { var A = PI / 2 + (i - 3) * 0.3; poly(g, [x, y - 26, x + cos(A - 0.09) * 100 * o, y - 26 + sin(A - 0.09) * 74 * o, x + cos(A + 0.09) * 100 * o, y - 26 + sin(A + 0.09) * 74 * o]); } }
  at(g, x + (V.calmN ? 0 : kn * 1.2), y - 13, 0, z, function () { g.globalAlpha = a; g.fillStyle = LI.bark; g.fillRect(-35, -31, 70, 33); g.fillStyle = LI.wall; g.fillRect(-33, -30, 66, 31); g.fillStyle = LI.bark; [-33, -13, 11, 31].forEach(function (d) { g.fillRect(d, -30, 2.4, 31); }); g.fillStyle = o > 0 ? LI.warm : '#3c2c22'; g.fillRect(-10.6, -27, 21.6, 28); g.fillStyle = W; if (o > 0) g.fillRect(-10.6 * o, -27, 21.4 * o, 28);
    [-1, 1].forEach(function (s) { g.save(); g.translate(s * 11, 0); g.scale(1 - o * 0.85, 1); g.fillStyle = LI.straw2; g.fillRect(s > 0 ? -11 : 0, -27, 11, 28); g.fillStyle = LI.pale; for (i = 0; i < 6; i++) g.fillRect((s > 0 ? -9.6 : 1.6) + (i % 2) * 4.3, -25 + (i >> 1) * 8.4, 3.6, 7); g.restore(); });
    [[LI.straw2, 0], [LI.straw, -3]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(-47, -25 + C[1]); g.quadraticCurveTo(-34, -52 + C[1], -18, -58 + C[1]); g.lineTo(18, -58 + C[1]); g.quadraticCurveTo(34, -52 + C[1], 47, -25 + C[1]); for (i = 9; i >= 0; i--) g.lineTo(-47 + i * 9.4 + 4.7, (i % 2 ? -28 : -22) + C[1]); g.closePath(); g.fill(); });
    g.globalAlpha = a * (1 - o); g.fillStyle = LI.snow; g.beginPath(); g.moveTo(-40, -38); g.quadraticCurveTo(-32, -55, -18, -62.5); g.lineTo(18, -62.5); g.quadraticCurveTo(32, -55, 40, -38); g.quadraticCurveTo(28, -44, 20, -46); g.quadraticCurveTo(0, -41, -20, -47); g.quadraticCurveTo(-30, -42, -40, -38); g.fill(); });
  g.globalAlpha = a * (o < 0.5 ? 0.9 : 1); petals(g, x, y + 14, V.calmN ? 0.4 : el, p.lean ? 9 : 18, 130, 92, o < 0.4 ? LI.snow : LI.pink); g.globalAlpha = 1;
} });
X.sound && X.sound('liubeiKnock', function (tone, noise) { tone(210, 120, 0.09, 'triangle', 0.24); noise(0.04, 0.16, 900, 0.8, 0, 'lowpass'); }, 1.5);
both(function (big) {
  var KN = [0.16, 0.42, 0.68];
  reg('liubei', big, {
    cast: function (c) { open(c).dim(big ? 1.7 : 1.3).castPose(LI.pink).sfx('chant').light(c.ux, c.uy - 1, 40, LI.pink, 0.45, 0.6); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [LI.pink, LI.pale, LI.gold], g0 = big ? 0.92 : 0.5;
      if (big) { c.fx('liubei_hut', { x: x, y: y, go: g0, kn: KN, lean: c.lite, dur: 1.8 }); KN.forEach(function (t) { c.at(t, function () { c.sfx('liubeiKnock').shake(0.08); }); }); }
      else { c.fx('liubei_oath', { x: x, y: y, lean: c.lite, dur: 1.55 }); [0.2, 0.32, 0.44].forEach(function (t) { c.at(t, function () { c.sfx('guard'); }); }); }
      c.at(g0, function () { c.boom('heal').light(x, y - 1, 44, big ? LI.warm : LI.gold, 0.7, 0.5).ring(x, y + 0.2, big ? 62 : 44, LI.pink, { dur: 0.7, w: 2 }).burst(x, y - (big ? 1.2 : 2.6), cols, big ? 18 : 12, { spd: 60, up: 26, life: 0.9, grav: 24, size: 2 }); if (big) c.flash(LI.warm, 0.08); c.who(true, function (ax, ay, i) { c.at(i * 0.06, function () { c.burst(ax, ay - 0.3, [LI.pink, LI.pale], 5, { spd: 24, up: 34, life: 0.8, grav: -8, size: 2 }).ring(ax, ay + 0.2, 13, LI.pink, { dur: 0.6, rise: 6 }); }); }, 6); });
    } });
});

// ───────── 카이사르 · 강 건너기와 군단 ─────────
var CA = { red: '#b8202a', dark: '#5a0e18', gold: '#ffd05a', pale: '#fff2cc', water: '#3f8fd0', foam: '#e8f8ff', deep: '#1c4c80', steel: '#dfe5ee' };
// 길을 가로막은 강이 갈라져, 양쪽으로 물벽이 선다. 그 사이로 붉은 망토가 지나간다
X.kind('caesar_river', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.65 ? 1 : (1 - f) / 0.35, q = out(el * 4.5), k = V.calmN ? 0 : el, L = p.len, i, n = 9; frame(g, x, y, p.a, function () {
    [-1, 1].forEach(function (s) { var x0 = 14, x1 = L, e = 10 + 7 * out(el * 3), far = 62; function edge(xx, d) { return xx + sin(d * 0.16 + xx - k * 5) * 3; }
      g.globalAlpha = a * 0.62; g.fillStyle = CA.water; g.beginPath(); for (i = 0; i <= 6; i++) { var d = e + (far - e) * i / 6; g.lineTo(edge(x0, d), s * d); } for (i = 6; i >= 0; i--) { d = e + (far - e) * i / 6; g.lineTo(edge(x1, d), s * d); } g.closePath(); g.fill();
      for (i = 0; i < 8; i++) { d = e + 6 + ((hs(i, 3) + (s > 0 ? k : 1 - k % 1) * 0.9) % 1) * (far - e - 14); g.save(); g.translate(x0 + 8 + (x1 - x0 - 16) * hs(i, 6), s * d); g.rotate(PI / 2); g.globalAlpha = a * 0.7; g.fillStyle = i % 2 ? CA.foam : CA.deep; lens(g, -8, 8, 1.6); g.fill(); g.restore(); }
      [[CA.foam, 1], [CA.water, 0.62], [CA.deep, 0.3]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(x0 - 5, s * (e + 1)); for (i = 0; i < n; i++) { var u = (i + 1) / n, X1 = x0 + (x1 - x0) * u, h2 = (10 + 9 * hs(i, p.sd) + 3 * sin(k * 12 + i * 2)) * u01(q * 2 - u) * C[1]; g.quadraticCurveTo(X1 - 9, s * (e + h2 * 1.5), X1, s * (e + h2 * 0.45)); } g.lineTo(x1 + 5, s * e); g.quadraticCurveTo((x0 + x1) / 2, s * (e - 5), x0 - 5, s * (e + 1)); g.fill(); }); });
    var h = L * q, cl = min(h + 4, 46) * (1 - u01(el * 1.6 - 0.5)); g.globalAlpha = a; [[CA.dark, 1.25], [CA.red, 0.9]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(h + 12, 0); for (i = 0; i <= 8; i++) g.lineTo(h + 10 - cl * i / 8, (-3 - 5 * i / 8) * C[1] + sin(i * 1.3 - k * 18) * 2.4 * i / 8); for (i = 8; i >= 0; i--) g.lineTo(h + 10 - cl * i / 8 - (i % 2 ? 5 : 0), (3 + 6 * i / 8) * C[1] + sin(i * 1.3 - k * 18) * 2.4 * i / 8); g.closePath(); g.fill(); }); }); g.globalAlpha = 1;
} });
// 발맞춘 군단: 큰 네모 방패가 벽을 이루고 창을 세워 밀고 나간다
X.kind('caesar_legion', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 8) * (1 - u01((el - p.go - 0.12) * 3.5)), d = 6 + p.len * q, i, r, vert = Math.abs(sin(p.a)) > 0.7, st = V.calmN ? 0 : Math.abs(sin(el * 16)) * 2;
  for (r = 2; r >= 0; r--) for (i = -1; i <= 1; i++) { var D = d - r * 21, S = i * 22; if (D < 2) continue; var X0 = x + cos(p.a) * D - sin(p.a) * S, Y0 = y - 4 + sin(p.a) * D + cos(p.a) * S - (r % 2 ? st : 2 - st), s = cos(p.a) < -0.1 ? -1 : 1; g.globalAlpha = a * (1 - r * 0.12); at(g, X0, Y0, 0, [s, 1], function () { g.fillStyle = CA.dark; g.fillRect(-9, -9, 9, 17); g.beginPath(); g.arc(-3, -14, 5, 0, 7); g.fill(); col(g, CA.gold, [-9, -13, -8, -19, -2, -21, 3, -18, 4, -13]); g.fillStyle = CA.red; g.beginPath(); g.arc(-2, -20, 6, PI, 6.3); g.fill(); g.fillStyle = CA.steel; if (!r) { g.fillRect(-4, -5, 30, 1.6); poly(g, [24, -7.4, 35, -4.2, 24, -1]); } else { g.fillRect(-10, -36, 1.5, 32); poly(g, [-12, -35, -9.2, -44, -6.6, -35]); }
      var w = vert ? 14 : 9; g.fillStyle = CA.gold; g.fillRect(-2, -12, w + 2, 24); g.fillStyle = CA.red; g.fillRect(-0.8, -10.8, w - 0.4, 21.6); g.fillStyle = CA.gold; g.fillRect(-0.8, -1, w - 0.4, 2); g.beginPath(); g.arc(w * 0.42, 0, 3, 0, 7); g.fill(); }); } g.globalAlpha = 1;
} });
// 월계관: 잎이 양쪽에서 차례로 돋아 둥글게 닫힌다
X.kind('caesar_laurel', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.05, 0.3), i, u; for (i = 0; i < 18; i++) { u = out(f * 6 - (i >> 1) * 0.32); if (u <= 0) continue; var s = i % 2 ? 1 : -1, z = PI / 2 + s * (0.22 + (i >> 1) * 0.3); at(g, x + cos(z) * p.r, y - 6 + sin(z) * p.r * 0.86, z + s * 0.95, u, function () { g.globalAlpha = a; g.fillStyle = CA.dark; g.beginPath(); lens(g, -3, 16, 7); g.fill(); g.fillStyle = CA.gold; lens(g, -2, 14.5, 5.4); g.fill(); g.fillStyle = CA.pale; lens(g, 1, 12, 1.2); g.fill(); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('caesar', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.1).castPose(CA.red).sfx('gandalHorn').light(c.ux, c.uy, 36, CA.gold, 0.5, 0.4); },
    beat: function (c) {
      var a = c.a0, e = on(c, big ? 5.4 : 4.4), m = on(c, 2.8), cols = big ? [CA.red, CA.gold, CA.steel] : [CA.foam, CA.water, CA.red]; chips(c, cols); if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), CA.red, 0.4, 0.5);
      if (!big) { c.fx('caesar_river', { x: c.o[0], y: c.o[1], a: a, len: 78, dur: 1.05 }); bang(c, false, 'quakeHit', m[0], m[1], CA.foam, cols, -PI / 2, 2.4); c.sfx('swoosh'); c.fx('stain', { x: m[0], y: m[1] + 0.3, r: 32, c: CA.deep, c2: CA.water, dur: 1.6 }); c.at(0.3, function () { c.fx('emit', { x: m[0], y: m[1], rate: 12, n: 2, dur: 0.4, cols: [CA.foam, CA.water], o: { spd: 30, up: 60, life: 0.5, grav: 170, size: 2 }, sp: 30 }); }); return; }
      c.fx('caesar_legion', { x: c.o[0], y: c.o[1], a: a, len: 92, go: 0.55, dur: 1 }); c.sfx('quakeHit').shake(0.22); [0.14, 0.3, 0.46].forEach(function (t) { c.at(t, function () { c.sfx('quakeHit').shake(0.18); }); }); c.streak(8, a, CA.gold, 0.4, 0.25);
      c.at(0.72, function () { c.fx('caesar_laurel', { x: e[0], y: e[1], r: 34, dur: 1.15 }); bang(c, true, 'gandalHorn', e[0], e[1], CA.gold, [CA.gold, CA.pale, CA.red], -PI / 2, 3); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 8, r: 50, w: 4, c: CA.gold, dust: CA.red, dur: 0.5 }); });
    } });
});
})();
