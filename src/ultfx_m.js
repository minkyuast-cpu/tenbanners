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
  // 구경 창에서는 깃대 끝과 펄럭이는 천까지 들어오도록 발치에 고정한다.
  if (V.skillPreview) {
    var k=Math.max(.38,Math.min(1,(y-V.cam.y-3)/(p.big?92:76),
      (p.s>0 ? V.W/V.k+V.cam.x-x : x-V.cam.x)/(p.big?94:62)));
    g.save();g.translate(x,y);g.scale(k,k);g.translate(-x,-y);
  }
  var el = f * p.dur, up = out(el * 4), q = X.ease(u01((el - 0.12) / (p.big ? 0.75 : 0.45))), a = f < 0.78 ? 1 : (1 - f) / 0.22, H = (p.big ? 82 : 66) * up, L = (p.big ? 112 : 66) * q, h = p.big ? 40 : 32, n = 14, i, s = p.s, X0 = x - s * (p.big ? 26 : 12), T = y - H + 5;
  function yy(t) { return (V.calmN ? sin(t * 7) * 3 : sin(t * 7 - el * 8) * 5) * t - 5 * t; }
  function cloth(o) { g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(X0 + s * (1 + (L - o) * i / n), T + o + yy(i / n)); g.lineTo(X0 + s * L * 0.76, T + h * 0.5 + yy(0.85)); for (i = n; i >= 0; i--) g.lineTo(X0 + s * (1 + (L - o) * i / n), T + h - o + yy(i / n)); g.closePath(); g.fill(); }
  g.globalAlpha = a; g.fillStyle = JE.pole; g.fillRect(X0 - 1.4, T - 4, 2.8, H + 2); col(g, JE.gold, [X0 - 3.4, T - 4, X0, T - 15, X0 + 3.4, T - 4]);
  if (L > 3) { g.globalAlpha = a * 0.3; g.fillStyle = JE.gold; cloth(-4); g.globalAlpha = a * 0.96; cloth(0); g.fillStyle = JE.cream; cloth(3); g.fillStyle = JE.shade; for (i = 1; i < 6; i++) { var t = i / 6 + (V.calmN ? 0 : (el * 0.5 % 0.16)); if (t > 0.92) continue; poly(g, [X0 + s * L * t, T + 4 + yy(t), X0 + s * (L * t + 5), T + h * 0.5 + yy(t), X0 + s * L * t, T + h - 4 + yy(t), X0 + s * (L * t + 1.5), T + h * 0.5 + yy(t)]); } }
  if (V.skillPreview) g.restore();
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

// ───────── 존 스노우 · 흰 늑대와 긴 밤 ─────────
var JO = { ink: '#0a1222', deep: '#24406b', ice: '#8fd0ff', pale: '#eaf7ff', fur: '#f6f9ff', shade: '#a9bcd6', eye: '#ff4a3c', cold: '#49b8ff' };
var WOLF = [-30, -3, -46, -9, -60, -4, -50, -17, -32, -16, -12, -18, 8, -20, 16, -28, 18, -38, 24, -31, 29, -37, 32, -28, 43, -22, 52, -18, 51, -13, 40, -12, 33, -10, 28, -3, 40, 4, 50, 5, 49, 9, 34, 9, 18, 1, 2, 1, -12, -2, -20, 3, -30, 11, -44, 17, -47, 13, -36, 6];
// 흰 늑대가 둘레를 달려 돌고, 그 뒤로 눈보라가 띠를 이룬다
X.kind('jonsnow_wolf', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.12, 0.25), z = 2.6 + p.s * el * 8.5, i, ho = V.calmN ? 0 : sin(el * 22); g.save(); g.translate(x, y + 2); g.scale(1, 0.62); [[JO.ice, 0.35, 14], [JO.pale, 0.6, 5]].forEach(function (C) { g.globalAlpha = a * C[1]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 24; i++) { var t = i / 24, A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r + C[2] * sin(PI * t)), sin(A) * (p.r + C[2] * sin(PI * t))); } for (i = 24; i >= 0; i--) { t = i / 24; A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r - C[2] * sin(PI * t) * 0.8), sin(A) * (p.r - C[2] * sin(PI * t) * 0.8)); } g.closePath(); g.fill(); }); g.restore();
  var d = -sin(z) * p.s, S = d < 0 ? -1 : 1; at(g, x + cos(z) * p.r, y - 2 + sin(z) * p.r * 0.62, 0.1 * ho, [S * 0.86 * (0.55 + 0.45 * Math.abs(d)), 0.86 * (1 + 0.05 * ho)], function () { g.globalAlpha = a; g.fillStyle = JO.shade; at(g, 0, 0, 0, [1.07, 1.1], function () { poly(g, WOLF); }); poly(g, [-26, -4, -14, 0, -10, 10, -2, 15, -8, 17, -18, 11]); poly(g, [16, -4, 30, -2, 26, 9, 32, 15, 24, 15, 18, 8]); g.fillStyle = JO.fur; poly(g, WOLF); col(g, JO.shade, [-28, -8, 0, -9, 20, -6, 6, -3, -16, -4]); poly(g, [40, -13, 51, -13, 40, -11]); col(g, JO.eye, [33, -24, 39, -22, 35, -20.5]); g.fillStyle = JO.ink; g.fillRect(49, -18.5, 3.4, 2.6); }); g.globalAlpha = 1;
} });
// 얼음 가시: 둘레에서 안을 향해 기울어 솟는다. 각성은 뒤에 큰 얼음벽이 선다
X.kind('jonsnow_ice', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, n = p.lean ? 8 : 12, o = []; for (i = 0; i < n; i++) o.push([i / n * PI * 2 + 0.2, i]); o.sort(function (A, B) { return sin(A[0]) - sin(B[0]); });
  o.forEach(function (O) { var z = O[0], u = out((el - 0.05 * hs(O[1], 2)) * 9), h = (24 + 18 * hs(O[1], 5)) * u, w = 5 + 3 * hs(O[1], 7); at(g, x + cos(z) * p.r, y + 7 + sin(z) * p.r * 0.62, cos(z) * 0.45, 1, function () { g.globalAlpha = a; col(g, JO.cold, [-w, 2, -w * 0.5, -h * 0.6, 0, -h, w * 0.6, -h * 0.55, w, 2]); col(g, JO.pale, [-w * 0.8, 1, -w * 0.4, -h * 0.58, 0, -h * 0.95, 0, 1]); col(g, JO.ice, [w * 0.9, 2, w * 1.9, -h * 0.4, w * 1.8, 2]); }); }); g.globalAlpha = 1;
} });
// 긴 밤: 얼음벽 앞 어둠 속에 푸른 눈이 늘어서고, 한 칼에 모두 부서진다
X.kind('jonsnow_night', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), b = max(0, el - p.hit), a = min(1, el * 8) * (1 - u01((b - 0.2) * 2.4)), i, j, W0 = 74;
  g.globalAlpha = a * 0.55; g.save(); g.translate(x, y - 14); g.scale(1, up * 0.8); g.fillStyle = JO.deep; g.beginPath(); g.moveTo(-W0, 0); for (i = 0; i <= 12; i++) g.lineTo(-W0 + i * W0 / 6, -50 - 12 * hs(i, 3)); g.lineTo(W0, 0); g.closePath(); g.fill(); for (i = 0; i < 12; i++) { col(g, i % 3 ? JO.cold : JO.ice, [-W0 + i * W0 / 6 + 1, 0, -W0 + i * W0 / 6 + 1.5, -48 - 12 * hs(i, 3), -W0 + i * W0 / 6 + 5, -44 - 12 * hs(i, 3), -W0 + i * W0 / 6 + 7, 0]); } g.restore();
  for (i = 0; i < 14; i++) { var z = i / 14 * PI * 2 + 0.2, R = 50 + 9 * hs(i, 4), X0 = x + cos(z) * R * (1 + b * 1.6), Y0 = y - 2 + sin(z) * R * 0.6 + b * b * 90 - b * 20 * hs(i, 9), u = u01((el - hs(i, 6) * 0.25) * 6); if (b > 0) { at(g, X0, Y0, b * 9 * (hs(i, 2) - 0.5), 1, function () { g.globalAlpha = a; for (j = 0; j < 3; j++) col(g, [JO.ice, JO.pale, JO.deep][j], [j * 5 - 7, -6 - j * 3, j * 5 - 1, -1, j * 5 - 6, 6]); }); continue; }
    g.globalAlpha = a * u; col(g, JO.ink, [X0 - 8, Y0 + 13, X0 - 8, Y0 - 1, X0 - 5, Y0 - 9, X0, Y0 - 11, X0 + 5, Y0 - 9, X0 + 8, Y0 - 1, X0 + 8, Y0 + 13, X0 + 3, Y0 + 9, X0 - 3, Y0 + 13]); g.fillStyle = JO.cold; g.fillRect(X0 - 4.4, Y0 - 6, 3.4, 2.4); g.fillRect(X0 + 1, Y0 - 6, 3.4, 2.4); g.fillStyle = W; g.fillRect(X0 - 3.4, Y0 - 5.4, 1.4, 1.2); g.fillRect(X0 + 2, Y0 - 5.4, 1.4, 1.2); } g.globalAlpha = 1;
} });
both(function (big) {
  reg('jonsnow', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.3).castPose(JO.ice).sfx('swoosh').light(c.ux, c.uy, 44, JO.ice, 0.5, 0.6); if (big) c.fx('jonsnow_night', { x: c.ux, y: c.uy, hit: 0.6, dur: 1.25 }); else c.fx('jonsnow_wolf', { x: c.ux, y: c.uy, s: c.s, r: 42, dur: 0.95 }); },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [JO.pale, JO.ice, JO.cold];
      if (!last) { chips(c, cols); c.sfx(big ? 'dark' : 'wolfHowl').shake(0.12).spray(x, y - 1.5, cols, 14, c.s > 0 ? 0.3 : PI - 0.3, 0.6, { spd: 100, up: 0, life: 0.9, grav: 20, size: 2, spread: 60 }); c.at(0.26, function () { c.pose('sink', 0.22, 6).sfx('charge'); }); return; }
      c.fx('jonsnow_ice', { x: x, y: y, r: big ? 36 : 32, lean: c.lite, dur: big ? 0.9 : 0.85 }); if (big) c.fx('uf_slit', { x: x, y: y, lx: x, ly: y, jx: 0, jy: -5, a: -0.14 * c.s, len: 150, w: 5, core: W, c: JO.cold, dur: 0.55 });
      bang(c, big, 'junghyukGlass', x, y, JO.pale, cols, -PI / 2, 3); if (big) c.wash(JO.deep, 0.1, 0.9); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 44, w: 4, c: JO.ice, dust: JO.pale, dur: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: big ? 38 : 32, c: JO.deep, c2: JO.ice, dur: 2 });
    } });
});
X.sound && X.sound('wolfHowl', function (tone, noise) { tone(330, 620, 0.22, 'triangle', 0.12); tone(620, 540, 0.4, 'triangle', 0.12, 0.2); noise(0.6, 0.08, 1100, 0.7, 0, 'bandpass'); }, 1.4);

// ───────── 척준경 · 꺾이는 창의 숲 ─────────
var CK = { ink: '#15161f', iron: '#5d6478', steel: '#e4e9f2', red: '#c22a2a', gold: '#e8b64c', wood: '#7a5a38', pale: '#fff3d8' };
// 사방에서 겨눈 창이 한 바퀴 칼에 모두 부러져 튄다
X.kind('cheok_spears', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.lean ? 8 : 11, i, q = out(el * 7), b = max(0, el - p.cut), a = 1 - u01((b - 0.3) * 3), c = X.ease(u01(b * 6)), R = 38, x = t[0], y = t[1];
  for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.2, r0 = R - 14 + 30 * (1 - q); at(g, x + cos(z) * r0, y + sin(z) * r0 * 0.7, z, 1, function () { g.globalAlpha = a * q; g.fillStyle = CK.wood; g.fillRect(14 + 60 * b, -1.2 - 24 * b, 34, 2.4); g.save(); if (b > 0) { g.translate(-4 + 20 * b, 34 * b * (i % 2 ? 1 : -1)); g.rotate(b * 14 * (i % 2 ? 1 : -1)); } g.fillStyle = CK.wood; g.fillRect(4, -1.2, 11, 2.4); g.fillStyle = CK.red; g.fillRect(4, -2.4, 3, 4.8); col(g, CK.steel, [5, -2.6, -7, 0, 5, 2.6]); g.restore(); }); }
  if (c > 0) { g.save(); g.translate(x, y); g.scale(p.s, 0.7); lay(g, a, CK.steel, c < 1 ? W : CK.steel, CK.ink, function (m) { g.beginPath(); for (i = 0; i <= 30; i++) { z = -2.4 + i / 30 * 6.4 * c; g.lineTo(cos(z) * (R + 4 * m), sin(z) * (R + 4 * m)); } for (i = 30; i >= 0; i--) { z = -2.4 + i / 30 * 6.4 * c; var k = R - 9 * m * sin(PI * Math.pow(i / 30, 1.5)); g.lineTo(cos(z) * k, sin(z) * k); } g.closePath(); g.fill(); }); g.restore(); } g.globalAlpha = 1;
} });
// 고려의 전신: 투구 쓴 장수의 큰 몸이 솟아 두 칼을 엇갈려 내리친다
X.kind('cheok_god', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, up = out(el * 4), q = X.ease(u01((el - p.hit + 0.1) / 0.14)), a = min(1, el * 6) * (1 - u01((el - p.hit - 0.26) * 3.2)), s;
  at(g, t[0], t[1] - 12, 0, [0.78, 0.78 * up], function () { [[CK.gold, 1.05, 0.5], [CK.ink, 1, 0.94]].forEach(function (C) { g.save(); g.translate(0, -34); g.scale(C[1], C[1]); g.translate(0, 34); g.globalAlpha = a * C[2]; g.fillStyle = C[0]; poly(g, [-13, -54, -30, -52, -44, -38, -40, -26, -28, -30, -24, 2, 24, 2, 28, -30, 40, -26, 44, -38, 30, -52, 13, -54]); g.restore(); }); g.globalAlpha = a;
    [-1, 1].forEach(function (d) { col(g, CK.iron, [d * 14, -51, d * 30, -49, d * 42, -38, d * 38, -29, d * 26, -36]); col(g, CK.gold, [d * 27, -45, d * 40, -36, d * 38, -33, d * 26, -41]); }); g.fillStyle = CK.iron; for (s = 0; s < 4; s++) g.fillRect(-20, -34 + s * 9, 40, 6); g.fillStyle = CK.red; g.fillRect(-21, -10, 42, 4);
    g.fillStyle = CK.ink; g.beginPath(); g.ellipse(0, -62, 11, 12, 0, 0, 7); g.fill(); col(g, CK.iron, [-17, -56, -14, -68, -8, -76, 0, -80, 8, -76, 14, -68, 17, -56, 11, -64, -11, -64]); g.fillStyle = CK.gold; g.fillRect(-14, -67, 28, 3); poly(g, [-2, -79, 0, -94, 2, -79]); col(g, CK.red, [0, -94, 9, -91, 14, -83, 6, -86, 1, -84]); col(g, CK.pale, [-8, -62, -2, -59.5, -7, -58.6]); col(g, CK.pale, [8, -62, 2, -59.5, 7, -58.6]); });
  [-1, 1].forEach(function (d) { var A = -PI / 2 + d * (0.55 - q * 0.1) + d * q * -2.7 * 0.62, B = -PI / 2 + d * 0.55; at(g, t[0] + d * (30 - 22 * q), t[1] - 36 + 18 * q, 0, 1, function () { if (q > 0 && f < 0.95) { g.globalAlpha = a * 0.22; g.fillStyle = CK.pale; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 54, B, A, d > 0); g.closePath(); g.fill(); } g.rotate(A); sword(g, a, 52, 4, [CK.gold, CK.gold, CK.steel, CK.iron, CK.red]); }); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('cheokjungyeong', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(CK.red).sfx('leap'); if (!c.calm) c.ghost(-cos(c.a0) * 0.8, -sin(c.a0) * 0.8, CK.red, 0.4, 0.5); },
    beat: function (c) {
      var t = tgt(c), cols = [CK.steel, CK.gold, CK.wood], o = { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, s: c.s, cut: 0.26, lean: c.lite, dur: 0.95 }; chips(c, cols); c.sfx('slash').shake(0.2).stop(0.05); c.fx('cheok_spears', o);
      c.at(0.26, function () { c.sfx('soroCut').shake(0.28).light(t.x, t.y, 38, CK.pale, 0.6, 0.25).burst(t.x, t.y - 0.3, [CK.wood, CK.steel, CK.red], 14, { spd: 95, up: 60, life: 0.6, grav: 180, size: 3 }); if (!c.calm) c.pose('spin', 0.22, 3); });
      if (big) { c.at(0.5, function () { c.sfx('charge'); c.fx('cheok_god', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, hit: 0.56, dur: 1.15 }); }); c.at(1.06, function () { bang(c, true, 'yoruCut', t.x, t.y, CK.pale, [CK.gold, CK.red, CK.steel], -PI / 2, 3); c.wash(CK.ink, 0.1, 0.8); [-1, 1].forEach(function (d) { c.fx('uf_slit', { x: t.x, y: t.y, lx: t.x, ly: t.y, jx: 0, jy: -2, a: d * 0.62, len: 104, w: 4.4, core: CK.ink, c: CK.gold, dur: 0.5 }); }); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 34, n: 9, c: CK.gold, dur: 2 }); }); }
      else c.fx('stain', { x: t.x, y: t.y + 0.3, r: 22, c: CK.ink, c2: CK.red, dur: 1.6 });
    } });
});

// ───────── 이그리트 · 임금 앞의 칼 ─────────
var IG = { ink: '#0d0a14', red: '#e0243c', deep: '#5a0c1e', violet: '#7c5cff', steel: '#ffd9de', gold: '#e0a24a' }, IGC = [IG.red, IG.red, IG.ink, IG.red, IG.deep];
// 바친 칼: 두 손으로 세워 든 큰 칼이 떨다가, 길 위로 쓰러지듯 내리긋는다
X.kind('igris_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01((el - p.up) / 0.14), 1.6), a = min(1, el * 7) * (1 - u01((el - p.up - 0.34) * 4)), S = -PI / 2, D = Math.atan2(sin(p.a - S), cos(p.a - S)), A = S + D * q, L = p.len * out(el * 5), k = V.calmN ? 0 : Math.floor(el * 14), i; if (Math.abs(D) > 3) D = 3;
  g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.45; g.fillStyle = IG.deep; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.5, A, S, D > 0); g.closePath(); g.fill(); g.globalAlpha = a; g.fillStyle = IG.red; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.95, A, S, D > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.globalAlpha = a * 0.75; g.fillStyle = IG.deep; for (i = 0; i < 5; i++) { var z = L * (0.25 + i * 0.15), h = 9 + 8 * hs(i + k, 3), s = D > 0 ? -1 : 1; poly(g, [z - 5, s * p.w * 0.8, z + 5, s * p.w * 0.8, z - 7, s * (p.w + h)]); } sword(g, a, L, p.w, IGC); g.restore(); g.globalAlpha = 1;
} });
// 칼의 길: 양쪽에서 큰 칼이 짝지어 솟아 길 위에서 엇갈린다
X.kind('igris_arch', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, i, a = 1 - u01((el - p.fin) * 4), n = 4, o = []; for (i = 0; i < n * 2; i++) o.push(i); function P(i) { var d = 18 + (i >> 1) * p.len / n, s = (i % 2 ? 1 : -1) * 21; return [cos(p.a) * d - sin(p.a) * s, sin(p.a) * d + cos(p.a) * s]; } o.sort(function (A, B) { return P(A)[1] - P(B)[1]; });
  o.forEach(function (i) { var u = out((el - p.t0[min(2, i >> 1)] - (i > 5 ? 0.05 : 0)) * 8), Q = P(i), s = i % 2 ? 1 : -1, H = 46; if (u <= 0) return; g.save(); g.beginPath(); g.rect(x + Q[0] - 60, y - 160, 120, 168 + Q[1]); g.clip(); at(g, x + Q[0], y + 8 + Q[1] + (1 - u) * H, -PI / 2 - s * 0.42 * (Math.abs(sin(p.a)) > 0.7 ? -1 : cos(p.a) < 0 ? -1 : 1) * (Math.abs(cos(p.a)) > 0.7 ? 0.75 : 1), 1, function () { sword(g, a, H, 4, IGC); }); g.restore(); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.4] : [0.55, 0.98], l0 = B.length - 1;
  if (!U.combo('w_igris' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.21, desc: '직선 5칸 양쪽에서 큰 칼이 짝지어 솟으며 세 번 베고, 임금에게 바친 칼로 그 길을 내리긋는다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [2.4, 1], k: 1.08, desc: '바쳐 든 큰 칼을 내리그어 직선 5칸을 베고, 갈라진 땅이 한 번 더 터진다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  reg('igris', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.45).castPose(IG.red).pose('sink', 0.4, 5).sfx('charge').light(c.ux, c.uy, 38, IG.red, 0.5, 0.5); if (big) { c.fx('igris_arch', { x: c.ux, y: c.uy, a: c.a0, len: 82, t0: [0.36, 0.52, 0.68], fin: B[3] + 0.18, dur: B[3] + 0.45 }); c.at(0.92, function () { c.fx('igris_blade', { x: c.o[0], y: c.o[1], a: c.a0, len: 100, w: 9, up: 0.38, dur: 1 }); c.pose('rise', 0.4, 5).sfx('charge'); }); } else c.fx('igris_blade', { x: c.ux, y: c.uy, a: c.a0, len: 84, w: 7, up: 0.44, dur: 1 }); },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.8), cols = [IG.red, IG.steel, IG.violet];
      if (big && !last) { var q = on(c, 1.4 + i * 1.4); c.sfx('slash').shake(0.18).burst(q[0], q[1], cols, 6, { spd: 60, up: 60, life: 0.5, grav: 120, size: 2 }); chips(c, cols, 2); return; }
      if (!big && last) { c.fx('emit', { x: m[0], y: m[1], rate: 16, n: 2, dur: 0.25, cols: cols, o: { spd: 36, up: 90, life: 0.6, grav: 120, size: 2 }, sp: 34 }); c.fx('igris_rift', { x: c.o[0], y: c.o[1], a: a, len: 82, dur: 0.6 }); c.boom('quakeHit').shake(0.26); }
      else { if (!c.calm) c.lunge(cos(a), sin(a)); bang(c, big, 'yoruCut', m[0], m[1], IG.steel, cols, a, 1.2); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 84, w: 2.6, c: IG.red, c2: IG.steel, grow: 0.12, dur: 2.2 }); if (big) { c.wash(IG.deep, 0.1, 0.9); c.fx('igris_rift', { x: c.o[0], y: c.o[1], a: a, len: 92, dur: 0.7 }); } }
      if (last) c.at(0.28, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, IG.violet, { dur: 0.55, rise: 6 }).sfx('shield'); });
    } });
});
// 갈라진 금에서 솟는 붉은 가시
X.kind('igris_rift', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, n = 9; for (i = 0; i < n; i++) { var u = out(f * 6 - i * 0.22), d = 14 + p.len * i / n, h = (14 + 16 * hs(i, p.sd)) * u * (1 - u01((f - 0.5) * 2)), s = (i % 2 ? 1 : -1) * 4; if (h <= 0) continue; at(g, x + cos(p.a) * d - sin(p.a) * s, y + 7 + sin(p.a) * d + cos(p.a) * s, (hs(i, 4) - 0.5) * 0.7, 1, function () { g.globalAlpha = 1 - u01((f - 0.6) * 2.5); col(g, IG.red, [-5, 1, 0, -h, 5, 1]); col(g, IG.ink, [-2.6, 1, 0, -h * 0.7, 2.6, 1]); }); } g.globalAlpha = 1; } });

// ───────── 원더우먼 · 올가미와 두 팔찌 ─────────
var WD = { gold: '#ffcf3f', pale: '#fffbd6', deep: '#a8651a', skin: '#e2a57c', skin2: '#b87450', steel: '#e6edf8', gray: '#8a97b2', red: '#d6303c' };
// 올가미: 꼬인 밧줄이 물결치며 뻗고, 적마다 고리가 조인다 (p.pull 에 당긴다)
X.kind('wonder_lasso', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), pl = u01((el - p.pull) * 7), a = 1 - u01((el - p.pull - 0.22) * 4), n = 40, i, L = p.len * q, w = (V.calmN ? 0 : el * 13), amp = 9 * (1 - pl); frame(g, x, y - 4, p.a, function () {
    function Y(t) { return sin(t * 9 - w) * amp * sin(PI * min(1, t * 1.2)) * (1 - 0.4 * q); } [[WD.gold, 5.5, 0.3], [WD.deep, 2.9, 1], [WD.gold, 1.9, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(8 + L * i / n, Y(i / n)); g.stroke(); }); g.fillStyle = WD.pale; for (i = 1; i < 16; i++) at(g, 8 + L * i / 16, Y(i / 16), 0.8, 1, function () { g.fillRect(-1.6, -0.5, 3.2, 1); });
    if (q < 1) { g.lineWidth = 2.6; g.strokeStyle = WD.gold; g.globalAlpha = a; g.beginPath(); g.ellipse(8 + L + 13, 0, 14, 10, sin(w) * 0.3, 0, 7); g.stroke(); } });
  p.at.forEach(function (Q, j) { var u = u01((el - Q[2]) * 7); if (u <= 0) return; var r = 17 - 8 * out(u) - 2 * pl; for (i = 0; i < 3; i++) { [[WD.deep, 2.6], [WD.gold, 1.7]].forEach(function (C) { g.globalAlpha = a; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(Q[0] * 16 + 8, Q[1] * 16 + 1 + i * 4.2, r, r * 0.42, 0, 0, 7); g.stroke(); }); } }); g.globalAlpha = 1;
} });
// 두 팔찌: 커다란 두 팔이 엇갈려 부딪친다
X.kind('wonder_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01(el / p.hit), 3), bk = out((el - p.hit) * 6) * 3, a = min(1, el * 9) * (1 - u01((el - p.hit - 0.32) * 4)), z = p.z; [-1, 1].forEach(function (s) { at(g, x + s * (46 * (1 - q) + bk) * z, y - 16 + 12 * (1 - q), s * -0.72, [s * z, z], function () { [[WD.skin2, 1.5], [WD.skin, 0]].forEach(function (C) { var o = C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(38, 9 + o); g.quadraticCurveTo(20, 13 + o, 0, 7 + o); g.lineTo(-22, 5 + o); g.lineTo(-22, -5 - o); g.lineTo(0, -7 - o); g.quadraticCurveTo(20, -12 - o, 38, -8 - o); g.closePath(); g.fill(); g.beginPath(); g.ellipse(-28, 0, 9 + o, 8.4 + o, 0, 0, 7); g.fill(); }); g.fillStyle = WD.skin2; for (var i = 0; i < 3; i++) g.fillRect(-35, -4 + i * 3.8, 8, 1.1);
    col(g, WD.gray, [-19, -8, 8, -11, 8, 11, -19, 8]); col(g, WD.steel, [-17, -7, 6, -9.6, 6, 2, -17, 1]); col(g, WD.gold, [-20, -8.6, -16, -9, -16, 9, -20, 8.6]); col(g, WD.gold, [5, -11.4, 9, -12, 9, 12, 5, 11.4]); }); });
  var b = el - p.hit; if (b > 0) at(g, x, y - 16, 0, 1, function () { var u = out(b * 5); g.globalAlpha = 1 - u01(b * 3); g.fillStyle = W; for (var i = 0; i < 8; i++) { g.rotate(PI / 4); lens(g, 4, (i % 2 ? 26 : 44) * u * z, 3.4 * (1 - u * 0.5)); g.fill(); } }); g.globalAlpha = 1;
} });
// 앞으로 퍼지는 부채꼴 물결: 겹겹의 활
X.kind('wonder_wave', { L: 1, draw: function (g, p, f, time, V, x, y) { frame(g, x, y - 5, p.a, function () { for (var i = 0; i < p.n; i++) { var q = u01(f * 1.6 - i * 0.13), r = 14 + p.len * X.ease(q), h = p.h * (0.5 + 0.5 * q); if (q <= 0 || q >= 1) continue; lay(g, (1 - q * q) * (i ? 0.7 : 1), WD.gold, i % 2 ? WD.steel : WD.gold, WD.pale, function (m) { g.beginPath(); g.arc(0, 0, r + 3 * m, -h, h); g.arc(-7 * m, 0, r + 2, h * 0.97, -h * 0.97, true); g.closePath(); g.fill(); }); } }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.5, 0.64, 0.78, 1.42] : [0.34, 0.52, 0.94], l0 = B.length - 1;
  if (!U.combo('w_wonder' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '두 팔찌를 부딪쳐 퍼지는 물결로 직선 5칸을 세 번 치고, 더 크게 부딪쳐 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1.8], k: 1.17, desc: '빛나는 올가미를 던져 직선 5칸을 후려치고, 묶어서 조인 뒤 힘껏 당긴다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 팔찌로 막아 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  reg('wonder', big, {
    cast: function (c) {
      open(c).dim(B[l0] + 0.45).castPose(WD.gold).light(c.ux, c.uy, 38, WD.gold, 0.5, 0.5); if (big) { c.pose('rise', 0.4, 3).sfx('charge'); c.fx('wonder_arms', { x: c.ux, y: c.uy, z: 0.62, hit: 0.46, dur: 0.95 }); c.at(1.0, function () { c.pose('sink', 0.38, 5).sfx('charge').ring(c.o[0], c.o[1], 44, WD.gold, { inv: 1, dur: 0.36 }); c.fx('wonder_arms', { x: c.o[0], y: c.o[1], z: 1.05, hit: 0.4, dur: 0.95 }); }); }
      else { var T = []; c.pose('spin', 0.2, 2).sfx('swoosh'); c.who(false, function (x, y) { T.push([x, y, 0.46 + T.length * 0.04]); }, 5); c.at(0.14, function () { T.forEach(function (t) { t[2] -= 0.14; }); c.fx('wonder_lasso', { x: c.o[0], y: c.o[1], a: c.a0, len: 80, go: 0.26, pull: 0.76, at: T, dur: 1.2 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.8), cols = [WD.gold, WD.pale, big ? WD.steel : WD.deep];
      if (big && (!i || last)) { c.fx('wonder_wave', { x: c.o[0], y: c.o[1], a: a, len: last ? 100 : 78, h: last ? 0.8 : 0.6, n: last ? 5 : 4, dur: last ? 0.75 : 0.55 }); c.sfx('stibuClang'); }
      if (!last) { c.sfx(big ? 'quakeHit' : 'slash').shake(0.18); chips(c, cols, 3); return; }
      if (!big && !c.calm) c.pose('back', 0.26, 8); bang(c, big, big ? 'stibuClang' : 'soroCut', big ? c.o[0] : m[0], big ? c.o[1] : m[1], WD.pale, cols, big ? a : a + PI, big ? 0.9 : 1.2); if (big) { c.sfx('quakeHit').streak(8, a, WD.gold, 0.4, 0.25); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 86, w: 2, c: WD.gold, c2: WD.pale, grow: 0.15, dur: 2 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, WD.steel, { dur: 0.55, rise: 6 }).sfx('shield'); });
    } });
});

// ───────── 김리 · 구르는 도끼 ─────────
var GM = { ink: '#1a1714', iron: '#7e8798', steel: '#eef2f8', gold: '#e9b04a', wood: '#6f4626', fire: '#ff8a3a', stone: '#8d857a', dark: '#544c44' };
function axe(g, L) {      // 양날 도끼: 자루 끝이 원점, 머리가 +x 끝
  g.fillStyle = GM.ink; g.fillRect(-2, -2.6, L + 6, 5.2); g.fillStyle = GM.wood; g.fillRect(-1, -1.6, L + 4, 3.2); [-1, 1].forEach(function (s) { [[GM.ink, 1.5], [GM.iron, 0]].forEach(function (C) { var o = C[1], h = L * 0.68; g.fillStyle = C[0]; g.beginPath(); g.moveTo(L - 4 - o, 0); g.quadraticCurveTo(L - 3 - o, s * h * 0.56, L - h * 0.82 - o * 1.4, s * (h * 0.62)); g.quadraticCurveTo(L - h * 0.42, s * (h * 1.12 + o), L, s * (h * 1.1 + o)); g.quadraticCurveTo(L + h * 0.42, s * (h * 1.12 + o), L + h * 0.82 + o * 1.4, s * (h * 0.62)); g.quadraticCurveTo(L + 3 + o, s * h * 0.56, L + 4 + o, 0); g.closePath(); g.fill(); }); var h = L * 0.68; g.fillStyle = GM.steel; g.beginPath(); g.moveTo(L - h * 0.82, s * h * 0.62); g.quadraticCurveTo(L - h * 0.42, s * h * 1.12, L, s * h * 1.1); g.quadraticCurveTo(L + h * 0.42, s * h * 1.12, L + h * 0.82, s * h * 0.62); g.quadraticCurveTo(L, s * h * 1.05, L - h * 0.82, s * h * 0.62); g.fill(); }); g.fillStyle = GM.gold; g.fillRect(L - 5, -4, 10, 8); g.fillStyle = GM.ink; g.fillRect(L - 1.5, -1.5, 3, 3);
}
// 수레바퀴처럼 구르는 도끼: 땅을 찍으며 나아간다. p.arc 이면 높이 던져져 떨어진다
X.kind('gimli_roll', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.go), a = min(1, el * 9) * (1 - u01((el - p.go - 0.06) * 6)), d = 6 + p.len * (p.arc ? q : X.ease(q)), h = p.arc ? sin(PI * q) * p.arc : 5 + Math.abs(sin(q * PI * 3)) * 5, rot = p.s * (V.calmN ? q * 4 : el * 17), i; at(g, x + cos(p.a) * d, y - h + sin(p.a) * d, 0, 1, function () { for (i = 0; i < 2; i++) { var b = rot + i * PI; g.globalAlpha = a * 0.4; g.fillStyle = i ? GM.fire : GM.steel; g.beginPath(); g.arc(0, 0, p.r * 1.3, b, b - p.s * 1.7, p.s > 0); g.arc(0, 0, p.r * 0.7, b - p.s * 1.5, b, p.s < 0); g.closePath(); g.fill(); } g.globalAlpha = a; g.rotate(rot); g.translate(-p.r * 0.3, 0); axe(g, p.r * 1.25); }); g.globalAlpha = 1;
} });
// 내리찍은 큰 도끼: 머리가 땅에 박히고 길이 쩍 갈라지며 돌기둥이 양쪽으로 솟는다
X.kind('gimli_split', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01(el / p.hit), 2.4), b = max(0, el - p.hit), a = min(1, el * 9) * (1 - u01((b - 0.42) * 3)), i, s = cos(p.a) < -0.1 ? -1 : 1, X1 = x + cos(p.a) * p.len * 0.55, Y1 = y + sin(p.a) * p.len * 0.55;
  if (b > 0) { var o = []; for (i = 0; i < 12; i++) { var d = 10 + p.len * (i >> 1) / 5.4, w = (i % 2 ? 1 : -1) * (15 + 5 * hs(i, 3)); o.push([x + cos(p.a) * d - sin(p.a) * w, y + 8 + sin(p.a) * d + cos(p.a) * w, i]); } frame(g, x, y + 5, p.a, function () { g.globalAlpha = a; [[GM.fire, 1.35], [GM.ink, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(8, 0); for (i = 1; i < 9; i++) g.lineTo(8 + p.len * i / 9, -(5 + 4 * hs(i, 6)) * C[1] * out(b * 7)); g.lineTo(14 + p.len, 0); for (i = 8; i > 0; i--) g.lineTo(8 + p.len * i / 9, (5 + 4 * hs(i, 9)) * C[1] * out(b * 7)); g.closePath(); g.fill(); }); });
    o.sort(function (A, B) { return A[1] - B[1]; }); o.forEach(function (O) { var u = out((b - (O[2] >> 1) * 0.02) * 8), H = (15 + 16 * hs(O[2], 5)) * u; g.globalAlpha = a; g.fillStyle = GM.dark; g.fillRect(O[0] - 5, O[1] - H, 10, H); g.fillStyle = GM.stone; g.fillRect(O[0] - 4, O[1] - H, 5, H); g.fillRect(O[0] - 6.5, O[1] - H - 3, 13, 3.4); g.fillStyle = GM.gold; g.fillRect(O[0] - 2, O[1] - H * 0.7, 3, 3); }); }
  at(g, X1 - s * 30 * (1 - q), Y1 + 2 - 74 * (1 - q), 0, [s, 1], function () { g.rotate(-1.9 + 2.75 * q); g.translate(-36, 0); g.globalAlpha = a; axe(g, 40); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.66, 0.84, 1.0, 1.62] : [0.36, 0.52, 0.68, 1.06], l0 = B.length - 1;
  if (!U.combo('w_gimli' + (big ? '_x' : ''), big ? { beats: B, w: [1.6, 1, 1, 3.6], k: 1.08, desc: '높이 던져져 직선 4칸에 떨어지며 도끼로 세 번 찍고, 땅이 갈라지도록 크게 내리찍는다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '도끼를 굴려 직선 4칸을 세 번 찍고, 달려들어 한 번 더 찍는다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' })) return;
  reg('gimli', big, {
    cast: function (c) {
      open(c).dim(B[l0] + 0.45).castPose(GM.gold).light(c.ux, c.uy, 34, GM.gold, 0.5, 0.4); var o = c.o, a = c.a0;
      if (big) { c.pose('hop', 0.62, 26).sfx('leap'); c.at(0.06, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 19, len: 44, arc: 62, go: 0.6, dur: 0.76 }); }); c.at(0.8, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 19, len: 62, go: 0.24, dur: 0.4 }); }); c.at(1.22, function () { c.pose('hop', 0.42, 18).sfx('charge'); c.fx('gimli_split', { x: o[0], y: o[1], a: a, len: 74, hit: 0.4, dur: 1.2 }); }); }
      else { c.pose('back', 0.28, 5).sfx('swoosh'); c.at(0.22, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 21, len: 62, go: 0.5, dur: 0.66 }); }); c.at(0.8, function () { c.pose('back', 0.24, 7); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, q = on(c, big ? [2.6, 1.6, 3.6][i] || 3 : 1.4 + i), m = on(c, 2.6), cols = [GM.steel, GM.gold, GM.stone];
      if (!last) { c.sfx('quakeHit').shake(big && !i ? 0.3 : 0.18).burst(q[0], q[1] + 0.3, [GM.stone, GM.dark, GM.gold], 8, { spd: 66, up: 74, life: 0.5, grav: 190, size: 3 }); if (!i || !big) c.fx('crack', { x: q[0], y: q[1] + 0.3, r: 15, n: 5, c: GM.fire, dur: 1.5 }); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), GM.gold, 0.4, 0.5); if (!big) { c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 62, w: 3, c: GM.fire, c2: GM.gold, grow: 0.12, dur: 2 }); c.fx('gimli_chop', { x: m[0], y: m[1], s: c.s, dur: 0.6 }); }
      bang(c, big, 'quakeHit', m[0], m[1], GM.gold, [GM.stone, GM.steel, GM.gold, GM.fire], -PI / 2, 2.6); c.fx('shock', { x: m[0], y: m[1] + 0.2, r0: 6, r: big ? 58 : 40, w: 5, c: GM.gold, dust: GM.stone, dur: 0.5 });
    } });
});
X.kind('gimli_chop', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = Math.pow(u01(f * 5), 2), a = 1 - u01((f - 0.55) * 2.3); at(g, x - p.s * 16, y + 4, 0, [p.s, 1], function () { var A = -2.2 + 2.3 * q; g.globalAlpha = a * 0.5; g.fillStyle = GM.steel; g.beginPath(); g.arc(0, 0, 52, -2.2, A); g.arc(0, 0, 28, A, -2.2, true); g.closePath(); g.fill(); g.rotate(A); g.globalAlpha = a; axe(g, 38); }); g.globalAlpha = 1; } });
})();
