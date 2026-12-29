// 명품 필살기 (y): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 실루엣이 하나씩: 로빈 후드 = 떡갈나무 활과 갈라지는 화살, 오리히메 = 주황 방패와 여섯 꽃잎, 윈리 = 맞춰지는 강철 팔,
//   구미호 = 아홉 꼬리와 구슬, 버기 = 칼날과 큰 폭탄
//   회복 기술의 큰 그림은 뒤쪽 위에 서고, 0.8초 뒤에는 옅어진다 (veil): 아군과 회복 숫자를 가리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens;
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function veil(el, dur) { return min(1, el * 8) * (1 - 0.62 * u01((el - 0.8) * 4)) * (1 - u01((el - dur + 0.3) * 3.4)); }      // 회복 그림: 0.8초 뒤에는 비켜난다
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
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

// 버기의 폭탄과 폭죽은 festivalfuse.js에서 그린다.

// 바이올린 그림은 bridgebow.js에 있다.
X.sound && X.sound('brookFiddle', function (tone) { [[392, 0], [494, 0.11], [587, 0.22], [784, 0.33], [659, 0.5], [587, 0.62]].forEach(function (n) { tone(n[0], n[0] * 1.005, 0.17, 'sawtooth', 0.055, n[1]); tone(n[0] * 2, n[0] * 2.01, 0.13, 'triangle', 0.03, n[1]); }); }, 1.4);
})();
