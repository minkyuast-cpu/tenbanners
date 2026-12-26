// 따끄쎄이버 — 새 적의 그림 · 화가 다: 꺼진 세계의 잔상 · 긴 몸  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 9: skeleton skelArcher skelGuard ghost banshee mummy boneCaller mistFake sandMage · 갈아입는 옷 3: echo_darkPriest echo_soldier echo_darkKnight
//   보스 6: basil ilva · 큰 몸 king(1×2) · 긴 몸 bonewyrm glacia ignar(4×2)
//   들판 3: fb_coast fb_end fb_starfall
//   화마다 갈아입는 옷은 stem.js 의 표 하나에 모았다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;

// ───────── 이 무리가 함께 쓰는 손 ─────────
var EC = { a: '#9db6be', A: '#718d9a', D: '#455f6d', h: '#bed1d4', f: '#e6eeea', v: '#13242c', cy: '#7ff6ec', pk: '#ff86cd', t: '#c0657c', y: '#cdbd8e' };
function xf(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r || 0); if (s && s !== 1) g.scale(s, s); fn(g); g.restore(); }
// 끊긴 몸: 같은 몸을 비스듬한 금 둘에서 잘라 토막마다 옆으로 민다. C = [[y, 기울기], …] · D = [[dx, dy, 돌림], …] 토막 수는 금의 수 + 1. 잘린 자리에는 청록과 분홍의 가는 빛이 남는다
function slabs(g, C, D, fn, gap) {
  gap = gap == null ? 1.1 : gap;
  function ly(c, x) { return c[0] + c[1] * (x - 32); }
  for (var i = 0; i <= C.length; i++) {
    var t = i ? C[i - 1] : null, b = i < C.length ? C[i] : null, d = D[i] || [0, 0], my = ((t ? t[0] : 4) + (b ? b[0] : 60)) / 2;
    g.save(); g.translate(d[0], d[1] || 0); if (d[2]) { g.translate(32, my); g.rotate(d[2]); g.translate(-32, -my); }
    g.beginPath(); g.moveTo(-60, t ? ly(t, -60) + gap / 2 : -60); g.lineTo(130, t ? ly(t, 130) + gap / 2 : -60); g.lineTo(130, b ? ly(b, 130) - gap / 2 : 130); g.lineTo(-60, b ? ly(b, -60) - gap / 2 : 130); g.closePath(); g.clip();
    g.save(); fn(g, i); g.restore(); g.globalCompositeOperation = 'source-atop';
    if (t) { line(g, [-60, ly(t, -60) + gap / 2 + 0.5, 130, ly(t, 130) + gap / 2 + 0.5], EC.cy, 1.3); }
    if (b) { line(g, [-60, ly(b, -60) - gap / 2 - 0.4, 130, ly(b, 130) - gap / 2 - 0.4], EC.pk, 1); }
    g.restore();
  }
}
var CUT = [[27, 0.07], [46.5, -0.05]];
var SLIP = { '': [[1.2, 0], [-3.4, 0], [2.2, 0]], 1: [[-2, 0], [-3.8, 0], [2.4, 0]], 2: [[2.6, 0], [-2, 0], [1.4, 0]], atk: [[6, 0], [1, 0], [-3.4, 0]], hit: [[-7, 0], [3.6, 0], [-0.6, 0]], cast: [[-3, -1.6], [3.2, -0.6], [-1.6, 0]], die: [[10, 28, 1.05], [-5, 9.4, -0.2], [2, 0]] };
function slip(pose, step) { return SLIP[pose || step || ''] || SLIP['']; }
// 흩어지는 점: 네모난 조각 (몸을 덮는 빛 층에서만)
function bits(g, L, a) { L.forEach(function (b, i) { g.fillStyle = css(rgb([EC.cy, EC.pk, EC.f][(b[3] == null ? i : b[3]) % 3]), a == null ? 0.9 : a); g.fillRect(b[0], b[1], b[2], b[2]); }); }
function echoLite(g, pose) {
  if (pose === 'die') { halo(g, 32, 34, 24, EC.cy, 0.28); bits(g, [[14, 40, 3.4], [20, 33, 2.8], [25, 41, 2.2], [30, 27, 3.6], [36, 36, 3], [41, 24, 2.6], [45, 34, 3.4], [27, 17, 2.4], [35, 13, 2], [21, 21, 1.8], [49, 18, 2], [31, 6, 1.6], [42, 9, 1.4]]); return; }
  var k = pose === 'hit' ? 1.35 : 1; bits(g, [[6, 44, 2 * k], [9.4, 47.6, 1.5 * k], [3.6, 48.6, 1.2 * k], [54, 26, 1.9 * k], [57.6, 29, 1.3 * k], [55, 49, 1.7 * k], [58.6, 46, 1.1 * k]]);
  if (pose === 'cast') halo(g, 34, 36, 26, EC.cy, 0.34);
}
function echoGlow(g) { halo(g, 32, 36, 27, EC.cy, 0.24); }
// 끊긴 이 하나를 올리는 틀: fn(g, pose, step) 는 온전한 몸을 그린다
var RAW = N.echoRaw = {}, FACE = N.echoFace = { k: '' };      // stemart.js 가 빌려 쓴다: 잘리지 않은 온전한 몸 · 얼굴 ('' 빈 얼굴 · 'black' 까만 눈 · 'sleep' 감은 눈)
function echo(n, o) {
  RAW[n] = o;
  add(n, { g: 'echo', glow: function (g, p) { echoGlow(g, p); if (o.glow) o.glow(g, p); }, lite: function (g, p) { echoLite(g, p); if (o.lite) o.lite(g, p); },
    draw: function (g, pose, step) {
      g.translate(32, 60); g.scale(o.s || 0.95, o.s || 0.95); g.translate(-32, -61); var die = pose === 'die', p = die ? 'hit' : pose;
      if (o.pre) o.pre(g, pose, step);
      slabs(g, o.cut || CUT, (die && o.dieD) || (o.slip && o.slip[pose || step || '']) || slip(pose, step), function (g) { o.draw(g, p, die ? 0 : step, die); });
      if (o.post) o.post(g, pose, step);
    } });
}
function legs(g, step, c, boot, o) { o = o || {}; [[o.x0 || 25.8, step === 1 ? 2 : 0], [o.x1 || 37, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.6, 48, 7.2, 11.6 - L[1], 2.4); }, i ? c : sh1(m(c)), { sd: 1.4, hl: 0.7 }); part(g, el(L[0] + 1.2, 59.6 - L[1], 4.8, 2.3), boot || EC.D, { sd: 0.7, hl: 0.7 }); }); }
// 빈 얼굴: 눈도 입도 없는 매끈한 얼굴
function noFace(g, o) { o = o || {}; part(g, function (g) { g.moveTo(18.6, 24); g.quadraticCurveTo(18.6, 11, 32, 11); g.quadraticCurveTo(45.6, 11, 45.4, 25); g.quadraticCurveTo(45, 34, 38.4, 36.6); g.quadraticCurveTo(32, 38.4, 26, 36.4); g.quadraticCurveTo(18.6, 33, 18.6, 24); g.closePath(); }, o.c || EC.f, { sd: 4, hl: 1.2 }); part(g, el(20.4, 27.4, 2.8, 3.4, -0.1), o.c || EC.f, { sd: 1, hl: 0.4 }); faceOn(g); }
function faceOn(g) {      // 겉옷 (stem.js) 이 얼굴을 고를 때만
  if (FACE.k === 'black') { [[28, 26.4], [38.6, 26]].forEach(function (e) { g.fillStyle = '#0c0a14'; g.beginPath(); E(g, e[0], e[1], 3.1, 4.4); g.fill(); }); curve(g, 30.4, 33.4, 33.2, 32.2, 36, 33.2, '#4a3c48', 1.1); }
  else if (FACE.k === 'sleep') { curve(g, 24.6, 26, 28, 29, 31.2, 26, '#2a2430', 1.4); curve(g, 35.4, 25.8, 38.8, 28.8, 42, 25.8, '#2a2430', 1.4); part(g, circ(33.6, 32.4, 1.7), '#7a4a55', { sd: 0, hl: 0, ln: 0.6 }); part(g, circ(42.6, 32.6, 3.2), '#dff4ff', { sd: 0.6, hl: 0.8, ln: 0.6 }); }
}
N.echoKit = { EC: EC, legs: legs, noFace: noFace, arm: function () { return arm.apply(null, arguments); }, xf: xf };
function arm(g, x0, y0, h, c, r, hand) { part(g, cap(x0, y0, h[0], h[1], r || 2.6), c, { sd: 1.1, hl: 0.8 }); part(g, circ(h[0], h[1], (r || 2.6) + 0.1), hand || EC.f, { sd: 0.8, hl: 0.6 }); }

// ───────── 졸개: 끊긴 아홉 ─────────
// 끊긴 병사: 옛 벙거지를 쓴 병사. 같은 칼질을 되풀이해서 칼이 부챗살처럼 겹쳐 보인다
function saber(g, thin) { part(g, cap(0, 5, 0, -0.6, 1.3), EC.D, { sd: 0.5 }); part(g, function (g) { g.moveTo(-1.9, -2); g.quadraticCurveTo(-2.6, -15, 2.4, -26.4); g.quadraticCurveTo(3.2, -14, 2, -2); g.closePath(); }, '#dfe9ea', { sd: 1.4, hl: 0.8 }); part(g, function (g) { RR(g, -4.4, -2.6, 8.8, 2.4, 1); }, EC.y, { sd: 0.6 }); }
function saberA(pose) { return pose === 'atk' ? 1.05 : pose === 'cast' ? -0.2 : pose === 'hit' ? -0.55 : 0.5; }
echo('echo_skeleton', {
  draw: function (g, pose, step) {
    legs(g, step, EC.A);
    upper(g, pose, function () {
      arm(g, 23, 41, pose === 'cast' ? [15, 34] : [17.4, 47.6], sh1(m(EC.a)));
      part(g, function (g) { g.moveTo(22, 37); g.quadraticCurveTo(31, 34, 40.4, 37); g.quadraticCurveTo(44.6, 46, 46, 55.4); g.quadraticCurveTo(39, 57.4, 31.4, 55.6); g.quadraticCurveTo(24, 57.6, 16.6, 55.6); g.quadraticCurveTo(18.4, 45, 22, 37); g.closePath(); }, EC.a, { sd: 3.4, hl: 1.1 });
      part(g, function (g) { poly(g, [24.4, 36.4, 38.6, 36.4, 41, 53.4, 32, 52, 22.4, 53.6]); }, '#58798a', { sd: 2, hl: 0.8 });      // 검은 더그레
      line(g, [31.4, 37, 31.4, 52], css(sh2(m(EC.D))), 0.9); part(g, function (g) { RR(g, 20.6, 45, 22, 3.6, 1.4); }, EC.t, { sd: 0.9 }); part(g, function (g) { poly(g, [28, 48, 31, 48, 30.6, 56.6, 27, 55.8]); }, EC.t, { sd: 0.8 });
      noFace(g);
      line(g, [21.6, 20, 23.6, 30, 28.6, 36], css(m(EC.D)), 0.9);      // 갓끈
      part(g, function (g) { g.moveTo(17, 18.6); g.quadraticCurveTo(17.6, 5.4, 31.6, 5); g.quadraticCurveTo(45.4, 5.4, 46.4, 18); g.closePath(); }, EC.A, { sd: 3, hl: 1.1, gl: function (g) { E(g, 24.4, 10.4, 3, 1.3, -0.6); } });
      part(g, function (g) { E(g, 31.8, 18.4, 21.4, 4.6, -0.05); }, EC.D, { sd: 1.4, hl: 1 }); curve(g, 17.6, 15.4, 32, 18.6, 46, 14.8, css(m(EC.t)), 2);
      part(g, function (g) { g.moveTo(30.6, 5.4); g.quadraticCurveTo(26, 0, 18, 3.6); g.quadraticCurveTo(13.4, 6.4, 11, 14); g.quadraticCurveTo(16.4, 11.6, 18.6, 8.4); g.quadraticCurveTo(24, 6, 30, 8.6); g.closePath(); }, EC.t, { sd: 1.4, hl: 0.7 });      // 바랜 붉은 상모
      var h = handAt(pose); xf(g, h[0], h[1], saberA(pose), 1, saber); arm(g, 41, 40.4, h, EC.a); part(g, el(41, 39.6, 4.6, 3.8, 0.2), EC.h, { sd: 1.4, hl: 0.8 });
    });
  },
  glow: function (g, pose) { if (pose === 'die') return; var h = handAt(pose), a = saberA(pose); [[0.42, 0.85, 0.8], [0.86, 0.6, 0.74], [1.34, 0.4, 0.68]].forEach(function (q, i) { xf(g, h[0], h[1], a + q[0], q[2], function (g) { g.fillStyle = css(rgb(i % 2 ? EC.pk : EC.cy), q[1]); g.beginPath(); g.moveTo(-2.4, -4); g.quadraticCurveTo(-3, -16, 2.4, -28); g.quadraticCurveTo(4, -14, 2.4, -4); g.closePath(); g.fill(); }); }); }
});
wear('skeleton', { sprite: 'echo_skeleton', old: 'skeleton' });

// 끊긴 활잡이: 활과 몸은 있는데 시위를 당기는 팔이 옆에 따로 떠 있다
echo('echo_skelArcher', { s: 0.94,
  slip: { '': [[1.6, 0], [-1, 0], [2.6, 0]], 1: [[-1, 0], [-1.4, 0], [2.6, 0]], 2: [[2.6, 0], [0, 0], [1, 0]] },
  draw: function (g, pose, step) {
    legs(g, step, EC.A);
    upper(g, pose, function () {
      part(g, function (g) { g.moveTo(24, 37); g.quadraticCurveTo(31, 34.6, 38.6, 37); g.quadraticCurveTo(42, 46, 43, 55); g.lineTo(32, 53); g.lineTo(20, 55.6); g.quadraticCurveTo(21, 45, 24, 37); g.closePath(); }, EC.h, { sd: 3.2, hl: 1 });
      part(g, function (g) { poly(g, [24, 37.4, 28, 36, 40.6, 49.6, 38, 52]); }, EC.D, { sd: 1, hl: 0.5 }); part(g, function (g) { RR(g, 21, 47, 21.4, 3.2, 1.4); }, EC.A, { sd: 0.8 });
      noFace(g);
      part(g, function (g) { g.moveTo(17.4, 27); g.quadraticCurveTo(15.6, 8.6, 32, 8.4); g.quadraticCurveTo(46.6, 8.6, 46.4, 20.4); g.quadraticCurveTo(38, 14.6, 28, 17.6); g.quadraticCurveTo(22.4, 20, 21.6, 28.6); g.closePath(); }, EC.D, { sd: 2, hl: 1 });
      part(g, el(28.6, 6, 4.2, 4.8, -0.3), EC.D, { sd: 1.4, hl: 1 }); line(g, [25.6, 9.4, 32, 8.2], css(m(EC.t)), 1.8);
      part(g, function (g) { g.moveTo(17.2, 20.4); g.quadraticCurveTo(31, 12.6, 46.4, 17.6); g.lineTo(46.2, 21.4); g.quadraticCurveTo(31, 16.4, 17.4, 24.4); g.closePath(); }, EC.t, { sd: 0.9, hl: 0.7 });
      part(g, function (g) { g.moveTo(18, 21.4); g.quadraticCurveTo(10, 18, 3.6, 23); g.quadraticCurveTo(8.6, 23.6, 7.4, 29); g.quadraticCurveTo(13, 24, 18.4, 24.6); g.closePath(); }, EC.t, { sd: 1.2, hl: 0.6 });
    });
  },
  post: function (g, pose, step) {
    if (pose === 'die') { xf(g, 13, 57.4, 1.72, 0.8, function (g) { bowP(g, null); }); return; }
    var sh = pose === 'atk', k = step === 1 ? -1 : step === 2 ? 1 : 0, bx = pose === 'hit' ? 42 : 46.4, by = 38 + k * 0.4, hx = sh ? 5.6 : pose === 'hit' ? 17 : pose === 'cast' ? 13.6 : 16.6, hy = sh ? 33 : 38 + k * 1.4;
    xf(g, bx, by, pose === 'hit' ? -0.2 : pose === 'cast' ? -0.12 : 0, 1, function (g) { bowP(g, sh || pose === 'hit' ? null : [hx + 2 - bx, hy - by]); });
    arm(g, 40, 41, [bx + 3.4, by], EC.h, 2.6);
    // 떨어져 나간 팔: 팔꿈치에서 잘려 혼자 시위를 당긴다
    g.save(); part(g, cap(hx - 9.6, hy + 7, hx, hy, 3.2), EC.h, { sd: 1.2, hl: 0.9 }); part(g, function (g) { E(g, hx - 10.8, hy + 7.9, 1.7, 3.5, 0.6); }, EC.pk, { sd: 0, hl: 0 }); part(g, circ(hx, hy, 3.3), EC.f, { sd: 1, hl: 0.8 }); g.restore();
  }
});
function bowP(g, str) {      // 활을 쥔 자리가 (3,0). 시위를 당긴 자리 str
  var x = str ? str[0] : -5, y = str ? str[1] : 0;
  part(g, function (g) { g.moveTo(-6.4, -26); g.quadraticCurveTo(-1, -24, 1, -18); g.quadraticCurveTo(9, -8, 5.4, 0); g.quadraticCurveTo(9, 8, 1, 18); g.quadraticCurveTo(-1, 24, -6.4, 26); g.quadraticCurveTo(-3, 21, -2.4, 17); g.quadraticCurveTo(4.6, 8, 1.6, 0); g.quadraticCurveTo(4.6, -8, -2.4, -17); g.quadraticCurveTo(-3, -21, -6.4, -26); g.closePath(); }, '#b98f6a', { sd: 1.4, hl: 1 });
  line(g, [-5, -24.6, x, y, -5, 24.6], css(m('#f4fbf8')), 1);
  if (str) { line(g, [x, y, 14, -0.4], css(ink(m(EC.D))), 2.6); line(g, [x, y, 14, -0.4], css(m(EC.f)), 1.3); part(g, function (g) { poly(g, [12, -3.4, 18, -0.5, 12, 2.6]); }, EC.cy, { sd: 0.6, hl: 0.4 }); }
}
wear('skelArcher', { sprite: 'echo_skelArcher', old: 'skelArcher' });

// 끊긴 방패: 방패만 또렷하다. 뒤의 사람은 테두리만 남았고, 방패 위에 얹은 손가락 넷만 아직 있다
function guardMan(g, pose, step) {
  var k = pose === 'hit' ? -4 : pose === 'atk' ? 3 : 0, a = pose === 'cast' ? 0.75 : 0.55; g.save(); g.translate(k, step ? 1 : 0); g.lineJoin = 'round';
  [[2.4, 0, EC.cy], [-2.4, 0, EC.pk], [0, 0, null]].forEach(function (q) { g.save(); g.translate(q[0], q[1]); g.beginPath(); g.moveTo(9, 58); g.quadraticCurveTo(8, 40, 17, 35); g.quadraticCurveTo(7, 24, 12.6, 13); g.quadraticCurveTo(21, 1, 34, 5); g.quadraticCurveTo(45, 9, 43, 22); g.quadraticCurveTo(42, 32, 36, 35); g.lineTo(46, 42); g.lineTo(48, 58); g.closePath(); if (q[2]) { g.lineWidth = 1.2; g.strokeStyle = css(rgb(q[2]), a); g.stroke(); } else { g.fillStyle = css(rgb(EC.f), a * 0.62); g.fill(); g.lineWidth = 1; g.strokeStyle = css(rgb('#ffffff'), a); g.stroke(); } g.restore(); });
  curve(g, 10, 17, 26, 10, 44, 17, css(rgb('#ffffff'), a), 1.2); g.restore();
}
function doorShield(g) {
  part(g, function (g) { g.moveTo(17, 25); g.quadraticCurveTo(18, 14, 36, 13.6); g.quadraticCurveTo(54, 14, 55, 25); g.lineTo(54, 50); g.quadraticCurveTo(47, 58, 36, 60.4); g.quadraticCurveTo(25, 58, 18, 50); g.closePath(); }, '#d9e4e2', { sd: 3, hl: 1.4 });
  part(g, function (g) { g.moveTo(21, 26.4); g.quadraticCurveTo(22, 18, 36, 17.6); g.quadraticCurveTo(50, 18, 51, 26.4); g.lineTo(50.2, 48.4); g.quadraticCurveTo(44, 54.4, 36, 56.2); g.quadraticCurveTo(28, 54.4, 21.8, 48.4); g.closePath(); }, '#2f7480', { sd: 4, hl: 1.2 });
  [[28.6, 19, 28.6, 53.6], [43.4, 19, 43.4, 53.6]].forEach(function (l) { line(g, l, css(sh2(m('#2f7480'))), 1.1); });
  part(g, function (g) { RR(g, 18.4, 26, 35.2, 4, 1); }, '#a9bcc0', { sd: 1, hl: 0.8 }); part(g, function (g) { RR(g, 18.8, 45, 34.4, 4, 1); }, '#a9bcc0', { sd: 1, hl: 0.8 });
  part(g, circ(36, 37.6, 8.4), '#d9e4e2', { sd: 2, hl: 1.2 }); part(g, circ(36, 37.6, 5), EC.t, { sd: 1.6, hl: 1, gl: function (g) { E(g, 34.4, 35.6, 1.5, 0.9, -0.5); } });
  [[21.4, 28], [50.6, 28], [21.8, 47], [50.2, 47], [29, 28], [43, 28], [29, 47], [43, 47]].forEach(function (p) { dot(g, p[0], p[1], 0.95, css(m(EC.D))); });
}
echo('echo_skelGuard', { s: 0.95, cut: [[33, 0.16]],
  slip: { '': [[1.4, 0], [-2, 0]], 1: [[0.4, -1.2], [-2.4, 0]], 2: [[2.4, 0], [-1, -1.2]], atk: [[6, -1], [2, 0]], hit: [[-6, 1], [-1, 0]], cast: [[-2.4, -1.4], [2, 0]], die: [[4, 24, 0.5], [-6, 2, -0.16]] },
  glow: function (g, pose) { if (pose !== 'die') { g.save(); g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -61); guardMan(g, pose, 0); g.restore(); } },
  draw: function (g, pose) { xf(g, 36, 40, pose === 'atk' ? 0.1 : pose === 'hit' ? -0.12 : 0, 1, function (g) { g.translate(-36, -40); doorShield(g); }); },
  post: function (g, pose) { if (pose === 'die') return; var d = pose === 'atk' ? 6 : pose === 'hit' ? -6 : pose === 'cast' ? -2 : 1; [23.4, 27.2, 31, 34.6].forEach(function (x, i) { part(g, cap(x + d, 13.4 - i * 0.5, x + d + 0.5, 18.4 - i * 0.5, 1.7), EC.f, { sd: 0.8, hl: 0.6 }); }); }
});
wear('skelGuard', { sprite: 'echo_skelGuard', old: 'skelGuard' });

// 끊긴 손님: 우산을 쓴 사람의 윤곽만 남았다. 몸속은 뚫려 저쪽의 밤이 비치고, 비는 그 속에만 내린다
function guestP(g) { g.moveTo(25.4, 37.4); g.quadraticCurveTo(18.4, 34, 18.8, 27); g.quadraticCurveTo(20.6, 18.6, 29.4, 18.4); g.quadraticCurveTo(38.8, 18.8, 39.6, 27); g.quadraticCurveTo(40, 34, 33.6, 37.4); g.quadraticCurveTo(41, 39, 42.4, 45); g.lineTo(43.4, 54); g.lineTo(15, 54); g.lineTo(16.4, 45); g.quadraticCurveTo(17.6, 39, 25.4, 37.4); g.closePath(); }
echo('echo_ghost', { s: 0.93, cut: [[21.4, 0.04], [43, -0.06]],
  slip: { '': [[0.6, 0], [-1.8, 0], [2.6, 0]], 1: [[1.6, 0], [-2.6, 0], [1, -1]], 2: [[-0.6, 0], [0, 0], [3.4, -1]], atk: [[5, 1], [2, 0], [-3.6, 0]], hit: [[-6, -1], [2.6, 0], [-1, 0]], cast: [[-1, -2.4], [2.4, -0.6], [-2.4, 0]], die: [[4, 33, 0.16], [3, 15, 0.6], [0, 2]] },
  draw: function (g, pose) {
    upper(g, pose, function () {
      part(g, el(23.6, 58, 5, 2.6), EC.f, { sd: 0.9 }); part(g, el(35.6, 58, 5, 2.6), EC.f, { sd: 0.9 });
      part(g, guestP, '#2d6474', { sd: 3, hl: 0, ln: 0 });      // 몸속은 비 오는 밤으로 뚫렸다
      g.beginPath(); guestP(g); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = css(m(EC.f)); g.stroke();
      line(g, [24.6, 39.4, 29.4, 44.4, 34.4, 39.2], css(m(EC.f)), 1.7); line(g, [29.4, 45, 29.4, 53], css(m(EC.f)), 1.3);      // 외투 깃
      line(g, [42, 12, 43, 46], css(m(EC.D)), 2.4); curve(g, 43, 46, 43.6, 51, 39.4, 49.6, css(m(EC.D)), 2.4);
      part(g, function (g) { g.moveTo(6, 21); g.quadraticCurveTo(12, 3.6, 34, 3.2); g.quadraticCurveTo(55, 4.4, 59.4, 21.6); g.quadraticCurveTo(54.4, 17.4, 48.6, 21); g.quadraticCurveTo(41, 16.6, 33.6, 21); g.quadraticCurveTo(26, 16.6, 19, 20.8); g.quadraticCurveTo(12, 17, 6, 21); g.closePath(); }, '#4f7f90', { sd: 4, hl: 1.4 });
      [[19, 20.4, 22, 8, 33.4, 3.6], [33.6, 20.6, 35, 10, 33.6, 3.6], [48.6, 20.6, 46, 8, 34, 3.6]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(sh2(m('#4f7f90'))), 1); }); part(g, cap(33.8, 3.4, 34, 1.4, 0.9), EC.t, { sd: 0.3 });
      part(g, cap(38, 42.6, 42.4, 39, 2.5), EC.a, { sd: 0.9 }); part(g, circ(42.6, 38.6, 2.8), EC.f, { sd: 0.9, hl: 0.6 });
    });
  },
  lite: function (g, pose) { if (pose === 'die') return; g.save(); g.beginPath(); g.rect(0, 22.4, 64, 42); g.clip(); g.beginPath(); g.translate(0.6, 0); guestP(g); g.fillStyle = css(rgb('#7ff6ec'), pose === 'cast' ? 0.3 : 0.1); g.fill(); g.clip(); [[22, 24], [27, 30], [32, 23], [36, 31], [24, 38], [30, 41], [35, 44], [20, 47], [26, 48], [39, 47], [33, 49]].forEach(function (p) { line(g, [p[0], p[1], p[0] - 0.8, p[1] + 4], css(rgb('#dffcff'), 0.95), 1); }); g.restore(); }
});
wear('ghost', { sprite: 'echo_ghost', old: 'ghost' });

// 끊긴 노래: 입만 또렷한 가수. 소리 줄 셋이 토막 나서 날아간다
echo('echo_banshee', { s: 0.94, cut: [[20, 0.06], [44, -0.05]],
  slip: { atk: [[4, 0], [2, 0], [-3, 0]], '': [[2, 0], [-2, 0], [2, 0]] },
  draw: function (g, pose, step, die) {
    var w = step === 1 ? 2 : step === 2 ? -2 : 0, back = pose === 'cast' || pose === 'atk';
    upper(g, pose, function () {
      part(g, function (g) { g.moveTo(26, 6); g.quadraticCurveTo(6, 8, 8, 28); g.quadraticCurveTo(9, 40, 3.6 + w, 49); g.quadraticCurveTo(9, 48.6, 11.6, 46); g.quadraticCurveTo(10, 53, 6 + w, 57.6); g.quadraticCurveTo(15, 56, 18, 49); g.quadraticCurveTo(20, 54, 17, 59); g.quadraticCurveTo(27, 54, 26, 40); g.lineTo(34, 14); g.closePath(); }, '#5a7c98', { sd: 3, hl: 1.2 });      // 뒤로 흐르는 긴 머리
      part(g, function (g) { g.moveTo(22.6, 37); g.quadraticCurveTo(29, 34, 34.6, 37); g.quadraticCurveTo(36.4, 43, 34.6, 47); g.quadraticCurveTo(37.6, 53, 45, 57 + w * 0.4); g.quadraticCurveTo(38, 60.8, 30, 59.4); g.quadraticCurveTo(21, 61.4, 14, 58 - w * 0.4); g.quadraticCurveTo(21, 53, 22.6, 47); g.quadraticCurveTo(20.6, 42, 22.6, 37); g.closePath(); }, EC.t, { sd: 3, hl: 1.1 });
      curve(g, 26, 47, 25, 54, 20.6, 58.6, css(sh2(m(EC.t))), 1); curve(g, 31.4, 47, 33, 54, 36.4, 58.6, css(sh2(m(EC.t))), 1);
      g.save(); g.translate(-2.6, 0); noFace(g); g.restore();
      part(g, function (g) { g.moveTo(15.6, 27); g.quadraticCurveTo(13, 6.4, 31, 6); g.quadraticCurveTo(45, 6.4, 44, 21); g.quadraticCurveTo(42, 14.6, 34, 13); g.quadraticCurveTo(24, 14, 21.6, 20); g.quadraticCurveTo(21, 26, 22, 33); g.quadraticCurveTo(17, 33, 15.6, 27); g.closePath(); }, '#7396ae', { sd: 2.2, hl: 1.2 });
      var o = back ? 1.25 : pose === 'hit' ? 0.7 : 1;      // 크게 벌린 입: 이 몸에서 유일하게 색이 산 곳
      xf(g, 34.6, 30, 0.04, o, function (g) {
        part(g, function (g) { g.moveTo(-8.6, -3.4); g.quadraticCurveTo(-5, -7.4, -1.4, -5.6); g.quadraticCurveTo(0, -4.8, 1.4, -5.6); g.quadraticCurveTo(5, -7.4, 8, -3.4); g.quadraticCurveTo(7.4, 7.6, 0, 8); g.quadraticCurveTo(-7.8, 7.6, -8.6, -3.4); g.closePath(); }, '#ff4f80', { sd: 1.4, hl: 1 });
        g.save(); g.beginPath(); g.moveTo(-6.2, -2.8); g.quadraticCurveTo(0, -4.6, 5.8, -2.8); g.quadraticCurveTo(5, 5.4, 0, 5.6); g.quadraticCurveTo(-5.4, 5.4, -6.2, -2.8); g.closePath(); g.fillStyle = '#330b1f'; g.fill(); g.clip(); part(g, function (g) { RR(g, -5, -5, 9.6, 4, 1); }, '#ffffff', { sd: 0.6, hl: 0, ln: 0.5 }); part(g, el(0.4, 5.4, 4, 2.6), '#ff9db8', { sd: 0.6, hl: 0.4, ln: 0.5 }); g.restore();
      });
      part(g, cap(24.6, 40.6, back ? 14 : 28.6, back ? 34 : 45, 2.2), EC.f, { sd: 0.9 }); part(g, cap(33.6, 40.4, back ? 41 : 33, back ? 41 : 45.4, 2.2), EC.f, { sd: 0.9 });
    });
  },
  post: function (g, pose) {
    if (pose === 'die') return; var o = pose === 'atk' || pose === 'cast' ? 1.12 : pose === 'hit' ? 0.7 : 1, dx = pose === 'atk' ? 1.6 : 0;
    [[46, 21, 51, 16.6, 0], [54, 13.4, 59.6, 11.4, 2.4], [47.6, 28.6, 53, 28.6, -1.6], [55.4, 31, 61, 30, 1.6], [46, 36, 51, 40, 0], [54.4, 45, 59.6, 47.6, -2.4]].forEach(function (l, i) { if (o < 1 && i % 2) return; line(g, [l[0] + dx, 28 + (l[1] - 28) * o, l[2] + dx, 28 + (l[3] - 28) * o], css(m(i % 2 ? '#a9f3ee' : '#ffd3e6')), 2.5); });
  }
});
wear('banshee', { sprite: 'echo_banshee', old: 'banshee' });

// 끊긴 왕릉지기: 붕대가 아니라 글자 지워진 필름을 감았다. 등에는 감던 필름통
function film(g, P, w, o) {      // P 를 지나는 필름 띠: 가장자리의 구멍과 빈 칸
  o = o || {}; var c = m(o.c || '#3f2c33'), i, L = 0, seg = [];
  function st(col, lw) { g.beginPath(); g.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.lineWidth = lw; g.lineCap = 'butt'; g.lineJoin = 'round'; g.strokeStyle = css(col); g.stroke(); }
  st(ink(c), w + 1.8); st(c, w);
  for (i = 0; i < P.length - 2; i += 2) { var dx = P[i + 2] - P[i], dy = P[i + 3] - P[i + 1], d = Math.sqrt(dx * dx + dy * dy); seg.push([P[i], P[i + 1], dx / d, dy / d, L, d]); L += d; }
  function at2(t) { for (var j = 0; j < seg.length; j++) if (t <= seg[j][4] + seg[j][5] || j === seg.length - 1) { var s = seg[j], q = t - s[4]; return [s[0] + s[2] * q, s[1] + s[3] * q, Math.atan2(s[3], s[2])]; } }
  for (var t = 1.6; t < L - 0.6; t += 2.9) { var p = at2(t); xf(g, p[0], p[1], p[2], 1, function (g) { g.fillStyle = css(m('#dff5f2')); g.fillRect(-0.7, -w * 0.42, 1.4, w * 0.17); g.fillRect(-0.7, w * 0.25, 1.4, w * 0.17); }); }
  for (t = 3.4; t < L - 2; t += 6.4) { p = at2(t); xf(g, p[0], p[1], p[2], 1, function (g) { g.fillStyle = css(m(o.f || '#d8b877')); g.fillRect(-2.3, -w * 0.18, 4.6, w * 0.36); }); }
}
function arc(cx, cy, rx, ry, a0, a1, n) { var L = []; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; L.push(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); } return L; }
function reel(g, x, y, r) { part(g, circ(x, y, r), EC.h, { sd: 2, hl: 1.2 }); for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + 0.3; part(g, circ(x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56, r * 0.23), EC.v, { sd: 0, hl: 0, ln: 0.7 }); } part(g, circ(x, y, r * 0.16), EC.t, { sd: 0.5 }); }
echo('echo_mummy', { s: 0.95, cut: [[31, 0.05], [48, -0.06]],
  draw: function (g, pose, step, die) {
    legs(g, step, EC.a, EC.A);
    [[20.6, step === 1 ? 2 : 0], [32, step === 2 ? 2 : 0]].forEach(function (q) { film(g, [q[0] + 1, 54 - q[1], q[0] + 10, 55.6 - q[1]], 4.6); });
    upper(g, pose, function () {
      reel(g, 14, 25, 11.4);
      part(g, function (g) { blob(g, [17, 44, 20, 36, 32, 33.6, 43, 37, 46, 47, 42, 55.4, 31, 57, 20, 55.4]); }, '#a9c0c6', { sd: 3.2 });
      g.save(); g.beginPath(); blob(g, [17, 44, 20, 36, 32, 33.6, 43, 37, 46, 47, 42, 55.4, 31, 57, 20, 55.4]); g.clip();
      film(g, arc(31, 45, 26, 7, 3.0, 0.1, 9), 5.4); film(g, [18, 34, 48, 49], 5.4); g.restore();
      part(g, function (g) { blob(g, [18, 24, 21, 12, 32, 8.6, 44, 12.4, 47, 25, 42, 35.4, 31, 38, 21, 34.6]); }, '#a9c0c6', { sd: 3.4 });
      g.save(); g.beginPath(); blob(g, [18, 24, 21, 12, 32, 8.6, 44, 12.4, 47, 25, 42, 35.4, 31, 38, 21, 34.6]); g.clip();
      part(g, function (g) { E(g, 38, 24.6, 9.4, 5, 0.06); }, EC.v, { sd: 0, hl: 0 });      // 감기지 않은 틈: 안이 비었다
      film(g, arc(32, 4, 24, 11, 2.7, 0.4, 9), 5.6); film(g, arc(30, 25, 22, 8, 2.9, 0.2, 9), 5.6); g.restore();
      line(g, [31, 24.4, 45, 25.4], css(m(EC.cy)), 1.1);
      var h = pose === 'atk' ? [50, 39] : pose === 'cast' ? [47, 30] : pose === 'hit' ? [40, 48] : [48, 43.6], k = step === 1 ? 1.4 : step === 2 ? -1.4 : 0;
      film(g, pose === 'hit' ? [h[0], h[1] - 2, h[0] + 7, h[1] - 9, h[0] + 12, h[1] - 6, h[0] + 12, h[1] + 1] : [h[0] + 1, h[1] + 1, h[0] + 5, h[1] + 6 + k, h[0] + 3.6 + k, h[1] + 12, h[0] + 8 + k, h[1] + 15], 5);      // 손끝에서 풀려 흐르는 필름
      part(g, cap(40, 41, h[0], h[1], 3.3), '#a9c0c6', { sd: 1.2 }); film(g, [42, 41.4, h[0] - 0.4, h[1] - 0.2], 5); part(g, circ(h[0] + 0.6, h[1], 3.1), EC.f, { sd: 0.9 });
    });
  }
});
wear('mummy', { sprite: 'echo_mummy', old: 'mummy' });

// 끊긴 지휘자: 연미복을 입고 지휘봉을 든 이. 머리가 있을 자리에 빈 사진틀이 섰다 (틀 안으로 뒤가 비친다)
function photoFrame(g, x, y, r, w, h) {
  xf(g, x, y, r, 1, function (g) {
    var a = w / 2, b = h / 2, t = 5.4;
    part(g, function (g) { blob(g, [-6.4, 1.4 - b, -5, -b - 3.4, 0, -b - 5, 5, -b - 3.4, 6.4, 1.4 - b]); }, '#e8d49c', { sd: 1.2, hl: 0.9 });
    part(g, function (g) { poly(g, [-a, -b, a, -b, a, b, -a, b]); poly(g, [-a + t, -b + t, -a + t, b - t, a - t, b - t, a - t, -b + t]); }, '#dcc07a', { sd: 2.2, hl: 1.2 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { line(g, [q[0] * a, q[1] * b, q[0] * (a - t), q[1] * (b - t)], css(sh2(m('#dcc07a'))), 0.9); part(g, function (g) { var x = q[0] * a, y = q[1] * b; poly(g, [x + q[0] * 1.4, y + q[1] * 1.4, x - q[0] * 6, y + q[1] * 1, x - q[0] * 2.4, y - q[1] * 2.4, x + q[0] * 1, y - q[1] * 6]); }, '#f0e0b0', { sd: 0.8, hl: 0.6 }); });
    g.beginPath(); g.rect(-a + t - 1.6, -b + t - 1.6, w - t * 2 + 3.2, h - t * 2 + 3.2); g.lineWidth = 0.9; g.strokeStyle = css(lt(m('#dcc07a'), 0.6)); g.stroke();
  });
}
echo('echo_boneCaller', { s: 0.93, cut: [[36.4, 0.05], [47, -0.05]],
  slip: { '': [[2, 0], [-2.6, 0], [2.4, 0]], 1: [[0, 0], [-3, 0], [2, 0]], 2: [[3, 0], [-2, 0], [2, 0]], atk: [[5, 0], [1, 0], [-3, 0]], cast: [[-1, -1.6], [3, -0.4], [-2, 0]], die: [[6, 28, 0.9], [-5, 9, -0.2], [2, 0]] },
  draw: function (g, pose, step) {
    legs(g, step, EC.A);
    upper(g, pose, function () {
      part(g, function (g) { g.moveTo(22, 44); g.lineTo(40, 44); g.quadraticCurveTo(43, 52, 47 + step, 58.6); g.lineTo(37, 55); g.lineTo(33, 50); g.lineTo(29, 55); g.quadraticCurveTo(22, 57, 14.6 - step, 58.4); g.quadraticCurveTo(21, 51, 22, 44); g.closePath(); }, EC.D, { sd: 2.4, hl: 1 });
      var up = pose === 'cast', bk = up ? [14, 27] : pose === 'atk' ? [15, 38] : pose === 'hit' ? [15, 47] : [13.6, 41]; part(g, cap(23.4, 41.4, bk[0], bk[1], 2.8), EC.D, { sd: 1.1 }); part(g, circ(bk[0], bk[1], 3), EC.f, { sd: 0.8 });
      part(g, function (g) { g.moveTo(22.6, 38); g.quadraticCurveTo(31, 35, 40, 38); g.quadraticCurveTo(43, 44, 40.6, 50); g.lineTo(22, 50); g.quadraticCurveTo(19.6, 44, 22.6, 38); g.closePath(); }, '#557383', { sd: 2.6, hl: 1 });
      part(g, function (g) { poly(g, [28, 36.6, 38, 36.6, 34.6, 49, 32, 49]); }, EC.f, { sd: 1, hl: 0.5 }); part(g, function (g) { poly(g, [29.4, 38, 33, 40, 36.8, 38, 36.8, 42.4, 33, 40.6, 29.4, 42.4]); }, EC.t, { sd: 0.6 });
      photoFrame(g, 31.4, 20.4, pose === 'hit' ? -0.2 : -0.09, 32, 28);
      var h = up ? [46, 27] : pose === 'atk' ? [48, 38] : pose === 'hit' ? [43, 44] : [47, 36], a = up ? 0.35 : pose === 'atk' ? 1.5 : pose === 'hit' ? -0.5 : 0.62;
      xf(g, h[0], h[1], a, 1, function (g) { part(g, function (g) { poly(g, [-0.9, 0, -0.45, -17, 0.45, -17, 0.9, 0]); }, '#f6fbf8', { sd: 0.4, hl: 0.4 }); part(g, el(0, 1.6, 1.7, 2.6), EC.t, { sd: 0.6 }); });
      part(g, cap(39.6, 41, h[0], h[1], 2.8), '#557383', { sd: 1.1 }); part(g, circ(h[0], h[1], 3), EC.f, { sd: 0.8 });
    });
  },
  lite: function (g, pose) { if (pose === 'die') return; var k = pose === 'cast' ? 1 : 0.8; [[EC.cy, 0], [EC.pk, 3]].forEach(function (q) { curve(g, 40 + q[1], 12 - q[1] * 0.4, 58, 6 + q[1], 59 - q[1] * 0.3, 27 - q[1], css(rgb(q[0]), k), 1.2); }); }      // 봉이 그은 자국
});
wear('boneCaller', { sprite: 'echo_boneCaller', old: 'boneCaller' });

// 끊긴 웃음: 웃는 입과 흔드는 손만 떠 있다
echo('echo_mistFake', { s: 0.95, cut: [[27.6, 0.12]],
  slip: { '': [[3, 0], [-2.6, 0]], 1: [[4.4, -1], [-1.4, 1]], 2: [[1.4, 1], [-4, -1]], atk: [[6.4, 0], [1, 1]], hit: [[-5, 1], [5, 2]], cast: [[-3, -2], [4.4, 2]], die: [[-6, 24, -0.4], [2, 12, 0.24]] },
  draw: function (g, pose, step) {
    var wv = pose === 'cast' ? 0.5 : step === 1 ? 0.34 : step === 2 ? -0.2 : pose === 'atk' ? 0.7 : 0.1, fr = pose === 'hit';
    xf(g, 25, 31, fr ? 0.1 : -0.06, 1.06, function (g) {
      function mouth(g) { if (fr) { g.moveTo(-19, 8); g.quadraticCurveTo(0, -9, 19, 8); g.quadraticCurveTo(20, 12, 17, 12); g.quadraticCurveTo(0, 2, -17, 12); g.quadraticCurveTo(-20, 12, -19, 8); } else { g.moveTo(-21, -10); g.quadraticCurveTo(-18, -12.6, -15, -10); g.quadraticCurveTo(0, -1, 15, -10); g.quadraticCurveTo(18, -12.6, 21, -10); g.quadraticCurveTo(19, 17, 0, 17.4); g.quadraticCurveTo(-19, 17, -21, -10); } g.closePath(); }
      part(g, mouth, '#ff6f9c', { sd: 2.4, hl: 1.4 });
      if (!fr) { part(g, function (g) { g.moveTo(-17, -7.4); g.quadraticCurveTo(0, 2.6, 17, -7.4); g.quadraticCurveTo(15, 13.4, 0, 13.6); g.quadraticCurveTo(-15, 13.4, -17, -7.4); g.closePath(); }, '#33101f', { sd: 0, hl: 0 });
        g.save(); g.beginPath(); g.moveTo(-17, -7.4); g.quadraticCurveTo(0, 2.6, 17, -7.4); g.quadraticCurveTo(15, 13.4, 0, 13.6); g.quadraticCurveTo(-15, 13.4, -17, -7.4); g.closePath(); g.clip();
        [-14, -8.4, -2.8, 2.8, 8.4, 14].forEach(function (x, i) { part(g, function (g) { RR(g, x - 2.8, -9, 5.6, 12.4 - Math.abs(x) * 0.28, 1.8); }, '#fbfffb', { sd: 1.4, hl: 0 }); }); part(g, el(1, 13, 9, 4.4), '#ff9db8', { sd: 1.2, hl: 0.6 }); g.restore(); }
      [[-21.4, -10.6, -0.7], [21.4, -10.6, 0.7]].forEach(function (d) { if (!fr) curve(g, d[0] - 3, d[1] + 1, d[0], d[1] - 5, d[0] + 3, d[1] + 1, css(m(EC.f)), 2); });
    });
    xf(g, pose === 'atk' ? 50 : 50.6, fr ? 24 : 21, wv, 1, function (g) {      // 하얀 장갑 낀 손
      part(g, function (g) { RR(g, -5, 7.4, 10, 5, 2); }, EC.a, { sd: 1, hl: 0.8 });
      [[-4.6, 1, -8.6, -4.4], [-2.6, -1, -4, -9.4], [0.8, -1.4, 1, -10.6], [3.8, -0.4, 5.6, -8.4]].forEach(function (f) { part(g, cap(f[0], f[1], f[2], f[3], 2.1), '#f4f8f3', { sd: 0.9, hl: 0.6 }); });
      part(g, function (g) { blob(g, [-6, -2, 0, -4, 6, -2, 6, 5, 4, 9, -4, 9, -6, 4]); }, '#f4f8f3', { sd: 1.8, hl: 0.6 }); part(g, cap(-4.6, 4.6, -9.4, 2.4, 2.1), '#f4f8f3', { sd: 0.9, hl: 0.6 });
    });
  },
  glow: function (g, pose) { if (pose === 'die') return; [[24, 14, 18], [14, 48, 15], [36, 50, 17], [26, 34, 22]].forEach(function (q) { halo(g, q[0], q[1], q[2], '#bfe9ea', 0.42); }); },
  lite: function (g, pose) { if (pose === 'die') return; [[41, 7, 38, 13, 38.6, 19], [60, 6, 63, 12, 61.6, 18]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(rgb(EC.cy), 0.95), 1.4); }); }
});
wear('mistFake', { sprite: 'echo_mistFake', old: 'mistFake' });

// 끊긴 길손: 모래로 된 외투. 걸을 때마다 다른 자리에 겹쳐 보인다
var SA = { a: '#cdb487', h: '#e5d3a8', A: '#97815c', d: '#655640' };
function sandMan(g, pose, step, die) {
  upper(g, pose, function () {
    var h = pose === 'atk' ? [50, 38] : pose === 'cast' ? [47, 32] : [47, 42], w = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
    part(g, function (g) { blob(g, [2.4, 30, 5, 20, 14, 18, 22, 24, 22, 37, 13, 41, 4, 38]); }, EC.A, { sd: 3, hl: 1.2 }); line(g, [5, 24, 18, 37], css(m(EC.f)), 1.5); part(g, el(16, 18.6, 3.6, 2.6, -0.4), EC.a, { sd: 0.9 });      // 등에 진 봇짐
    xf(g, h[0], h[1], pose === 'atk' ? 0.5 : pose === 'hit' ? -0.3 : 0.06, 1, function (g) { part(g, function (g) { poly(g, [-1.3, 17, -1.5, -20, 1.5, -20, 1.1, 17]); }, '#8b6f56', { sd: 0.8 }); part(g, function (g) { g.moveTo(-1.6, -18); g.quadraticCurveTo(-4, -26, 2, -26.4); g.quadraticCurveTo(7.4, -25.6, 6, -19.6); g.quadraticCurveTo(3.4, -23, 1.4, -18); g.closePath(); }, '#8b6f56', { sd: 0.8 }); });
    part(g, function (g) { g.moveTo(20, 34); g.quadraticCurveTo(31, 30, 42, 34); g.quadraticCurveTo(48, 46, 50 + w, 57); g.lineTo(46, 54.4); g.lineTo(43, 59.4); g.lineTo(38, 55.4); g.lineTo(33, 60); g.lineTo(28, 55.4); g.lineTo(22, 59.6); g.lineTo(18, 55); g.lineTo(11 + w, 58); g.quadraticCurveTo(14, 45, 20, 34); g.closePath(); }, SA.a, { sd: 4.4, hl: 1.4 });
    [[25, 40, 21, 48, 20.6, 54], [33, 41, 34, 48, 32.6, 56], [39, 40, 43, 47, 43.4, 54]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(sh1(m(SA.a))), 1.4); });
    part(g, function (g) { g.moveTo(14.4, 30); g.quadraticCurveTo(12.6, 6, 33, 5.6); g.quadraticCurveTo(43, 7, 47.4, 13); g.quadraticCurveTo(46, 14, 45.6, 17); g.quadraticCurveTo(49, 28, 41, 37); g.quadraticCurveTo(27, 41.6, 17, 36.6); g.closePath(); }, SA.h, { sd: 4, hl: 1.4 });
    part(g, function (g) { g.moveTo(24, 26); g.quadraticCurveTo(24.4, 12, 37, 11.4); g.quadraticCurveTo(46, 13, 46.4, 24); g.quadraticCurveTo(46, 33, 41, 37.4); g.lineTo(27, 38); g.quadraticCurveTo(24, 33, 24, 26); g.closePath(); }, EC.v, { sd: 0, hl: 0 }); part(g, function (g) { g.moveTo(26.6, 28); g.quadraticCurveTo(27, 18.4, 37, 17.4); g.quadraticCurveTo(45.4, 18.4, 46, 25); g.quadraticCurveTo(45.6, 33, 41, 37); g.lineTo(29, 38); g.quadraticCurveTo(26.4, 33, 26.6, 28); g.closePath(); }, EC.f, { sd: 3.4, hl: 0 });
    part(g, function (g) { g.moveTo(22, 33); g.quadraticCurveTo(33, 38, 46, 30); g.quadraticCurveTo(48, 36, 43, 39.6); g.quadraticCurveTo(31, 43.4, 20, 38.6); g.closePath(); }, EC.t, { sd: 1.6, hl: 0.9 }); part(g, function (g) { g.moveTo(24, 38); g.lineTo(18, 52); g.lineTo(23, 50.4); g.lineTo(25, 53.6); g.lineTo(30, 40); g.closePath(); }, EC.t, { sd: 1.3 });
    part(g, cap(41, 41.6, h[0], h[1], 3.4), SA.h, { sd: 1.2 }); part(g, circ(h[0] + 0.6, h[1], 2.9), EC.f, { sd: 0.8 });
  });
}
echo('echo_sandMage', { s: 0.92, cut: [[28, 0.08], [48, -0.06]], draw: sandMan,
  slip: { 1: [[-3, 0], [2, 0], [-2, 0]], 2: [[3, 0], [-3, 0], [3, 0]] },
  glow: function (g, pose, step) { if (pose === 'die') return; [[-9, 0.4], [10, 0.32]].forEach(function (q) { g.save(); g.globalAlpha = q[1]; g.translate(32 + q[0], 60); g.scale(0.9, 0.9); g.translate(-32, -61); sandMan(g, pose, 0); g.restore(); }); },
  lite: function (g, pose) { if (pose === 'die') return; [[13, 57, 1.8], [9, 59, 1.4], [51, 56, 1.8], [55, 59, 1.3], [48, 60, 1.2], [18, 60.6, 1.3], [5.6, 61, 1], [59, 61, 1]].forEach(function (p) { dot(g, p[0], p[1], p[2] * 0.8, css(m(SA.h))); }); }
});
wear('sandMage', { sprite: 'echo_sandMage', old: 'sandMage' });

// ───────── 갈아입는 옷 셋: 저쪽 전민동의 이웃들 ─────────
// 끊긴 의원: 이마에 동그란 거울을 단 흰 가운. 링거대 하나를 끌고 다닌다
echo('echo_darkPriest', { s: 0.93, cut: [[26, 0.07], [47, -0.05]],
  draw: function (g, pose, step) {
    legs(g, step, EC.A, EC.D);
    upper(g, pose, function () {
      var h = pose === 'atk' ? [50, 39] : pose === 'cast' ? [48, 35] : pose === 'hit' ? [44, 43] : [48.6, 40], a = pose === 'atk' ? 0.14 : pose === 'hit' ? -0.24 : 0.02;
      arm(g, 23, 41, pose === 'cast' ? [14, 33] : [16.6, 48], EC.f, 2.7);
      part(g, function (g) { g.moveTo(22.4, 37); g.quadraticCurveTo(31, 34, 40, 37); g.quadraticCurveTo(44, 46, 46.4, 57); g.quadraticCurveTo(38, 58.6, 33.4, 56.8); g.lineTo(31.6, 46); g.lineTo(29.6, 56.8); g.quadraticCurveTo(22, 58.8, 15.6, 57); g.quadraticCurveTo(18, 45, 22.4, 37); g.closePath(); }, '#eef4f0', { sd: 3.6, hl: 0.8 });
      part(g, function (g) { poly(g, [26.6, 36.4, 36.8, 36.4, 31.8, 46.4]); }, EC.A, { sd: 1, hl: 0.6 }); part(g, function (g) { poly(g, [30.4, 38, 33, 38, 33.6, 43.4, 31.8, 45.6, 30, 43.4]); }, EC.t, { sd: 0.6 });
      curve(g, 24.6, 37, 25.4, 46, 21.6, 48.6, css(m(EC.D)), 1.5); part(g, circ(21.2, 49.4, 2), EC.h, { sd: 0.6 }); line(g, [36.4, 50, 42, 49.4], css(sh1(m('#eef4f0'))), 1.1);
      noFace(g);
      part(g, function (g) { g.moveTo(17.4, 29); g.quadraticCurveTo(14.8, 7, 32, 6.6); g.quadraticCurveTo(47.6, 7, 46.6, 22); g.quadraticCurveTo(42, 14, 33, 15.6); g.quadraticCurveTo(22.6, 16, 21.6, 29); g.closePath(); }, EC.A, { sd: 2.4, hl: 1.1 });
      line(g, [17, 21.6, 30, 15.6, 46.4, 18.4], css(m(EC.D)), 2); part(g, circ(37.6, 14.6, 5.8), '#f3fbf8', { sd: 1.8, hl: 1.4 }); part(g, circ(37.8, 14.8, 1.7), EC.D, { sd: 0, hl: 0, ln: 0.6 });      // 이마의 반사경
      xf(g, h[0], h[1], a, 1, function (g) {      // 링거대
        var b = 59 - h[1]; part(g, cap(0, b - 2, 0, -29, 1.1), '#c4d2d6', { sd: 0.6, hl: 0.5 }); line(g, [-6, -27, -6, -29.6, 6, -29.6, 6, -27], css(ink(m(EC.D))), 2.8); line(g, [-6, -27, -6, -29.6, 6, -29.6, 6, -27], css(m('#c4d2d6')), 1.4);
        line(g, [-5, b, 5, b], css(m(EC.D)), 2.4); dot(g, -5, b, 1.5, css(m(EC.D))); dot(g, 5, b, 1.5, css(m(EC.D)));
        part(g, function (g) { RR(g, 1.4, -26.6, 9, 13.4, 2.6); }, '#dff8f4', { sd: 1.4, hl: 1 }); part(g, function (g) { RR(g, 2.6, -21, 6.6, 6.8, 1.4); }, '#49cfc0', { sd: 1.2, hl: 0.8, ln: 0.6 });
        curve(g, 6, -13, 7, -4, 1.4, 0, css(m('#49cfc0')), 1.2);
      });
      part(g, cap(40.4, 40.6, h[0], h[1], 2.8), '#eef4f0', { sd: 1.1, hl: 0.6 }); part(g, circ(h[0], h[1], 2.9), EC.f, { sd: 0.9 });
    });
  },
  lite: function (g, pose) { if (pose === 'die') return; halo(g, 52.4, 19, pose === 'cast' ? 17 : 10, '#5ff0dd', pose === 'cast' ? 0.75 : 0.5); }
});

// 끊긴 문지기: 챙 모자를 쓴 수위. 문은 없어졌는데 차단기만 메고 서 있다
echo('echo_soldier', { s: 0.94, cut: [[25.4, 0.06], [46, -0.05]],
  draw: function (g, pose, step) {
    legs(g, step, EC.D);
    upper(g, pose, function () {
      arm(g, 23, 41, pose === 'cast' ? [14, 34] : [17, 48], '#7f9fc0');
      part(g, function (g) { g.moveTo(22, 37); g.quadraticCurveTo(31, 34, 40.4, 37); g.quadraticCurveTo(44, 46, 45, 55); g.quadraticCurveTo(31, 58.4, 17.4, 55); g.quadraticCurveTo(18.6, 45, 22, 37); g.closePath(); }, '#7f9fc0', { sd: 3.6, hl: 1.1 });
      line(g, [31.4, 38, 31.4, 55.6], css(sh2(m('#7f9fc0'))), 1); [[34.6, 41], [34.6, 45.6], [34.6, 53]].forEach(function (p) { dot(g, p[0], p[1], 1.05, css(m(EC.y))); });
      part(g, function (g) { RR(g, 18.6, 47.4, 25.6, 3.4, 1.2); }, EC.D, { sd: 0.8 }); part(g, function (g) { RR(g, 29.4, 46.8, 4.6, 4.6, 1); }, EC.y, { sd: 0.6 });
      part(g, circ(24.4, 52.8, 2.8), EC.y, { sd: 0.4, hl: 0.4 }); dot(g, 24.4, 52.8, 1.5, css(sh2(m('#7f9fc0')))); line(g, [23.4, 55, 22.6, 58.4], css(m(EC.y)), 1.4); line(g, [25.6, 55, 26.4, 57.6], css(m(EC.y)), 1.4);      // 열쇠 꾸러미
      noFace(g);
      part(g, function (g) { g.moveTo(18, 27); g.lineTo(17.6, 19); g.lineTo(23, 18.4); g.lineTo(22, 28.6); g.closePath(); }, EC.A, { sd: 0.8 });
      part(g, function (g) { g.moveTo(15.4, 12.6); g.quadraticCurveTo(17, 4.4, 32, 4); g.quadraticCurveTo(48, 4, 49.4, 11.6); g.quadraticCurveTo(48.6, 15, 45.6, 16.4); g.lineTo(18.4, 17.4); g.quadraticCurveTo(15.4, 15.6, 15.4, 12.6); g.closePath(); }, '#6788ac', { sd: 2.6, hl: 1.2 });
      part(g, function (g) { poly(g, [18, 15.4, 46, 14.2, 46.4, 19.4, 17.8, 20.8]); }, EC.D, { sd: 0.8, hl: 0.6 }); part(g, circ(34.4, 11.6, 2.6), EC.y, { sd: 0.8 });
      part(g, function (g) { g.moveTo(26, 19.4); g.quadraticCurveTo(38, 17.4, 47, 18.6); g.quadraticCurveTo(53, 21, 52, 24); g.quadraticCurveTo(40, 20.6, 27, 23); g.closePath(); }, '#33454f', { sd: 1, hl: 1 });
      var h = pose === 'atk' ? [45, 40] : pose === 'cast' ? [46, 40] : pose === 'hit' ? [42, 45] : [45.4, 43.4], a = pose === 'atk' ? 1.16 : pose === 'hit' ? -0.46 : pose === 'cast' ? 0 : 0.16;
      xf(g, h[0], h[1], a, 1, function (g) {      // 줄무늬 차단기
        part(g, function (g) { RR(g, -2.7, -36, 5.4, 50, 1.4); }, '#f3f4ee', { sd: 1.2, hl: 0.8 }); g.save(); g.beginPath(); RR(g, -2.2, -35.6, 4.4, 49.2, 1.2); g.clip(); for (var i = 0; i < 7; i++) { g.fillStyle = css(m(i % 2 ? '#d2506c' : '#c94863')); g.beginPath(); poly(g, [-3, -32 + i * 8, 3, -35 + i * 8, 3, -30.6 + i * 8, -3, -27.6 + i * 8]); g.fill(); } g.restore();
        part(g, function (g) { RR(g, -3.8, 9.6, 7.6, 6.4, 1.6); }, EC.D, { sd: 1, hl: 0.8 });
      });
      arm(g, 40.6, 40.6, h, '#7f9fc0', 2.8);
    });
  }
});

// 끊긴 말잡이: 멈춘 회전목마를 아직 타고 있는 이. 늘 같은 자리를 돈다
echo('echo_darkKnight', { s: 0.9, cut: [[31, 0.05], [45, -0.07]],
  slip: { '': [[0.6, 0], [-2.6, 0], [2, 0]], 1: [[2.4, -1.4], [-1.6, -1.4], [1, -1.4]], 2: [[-1.6, 0.8], [-2.4, 0.8], [3, 0.8]], die: [[-5, 19, -0.5], [4, 7, 0.1], [0, 0]] },
  draw: function (g, pose, step, die) {
    g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? 0.12 : pose === 'hit' ? -0.14 : pose === 'cast' ? -0.08 : 0); g.translate(-32, -60);
    var W = '#e4edec', S = '#8fb0c4', k = step === 1 ? 2 : step === 2 ? -2 : 0;
    part(g, function (g) { g.moveTo(13, 37); g.quadraticCurveTo(3, 35, 3, 46); g.quadraticCurveTo(2.6, 52, 6 - k * 0.4, 56); g.quadraticCurveTo(12, 52, 11, 46); g.quadraticCurveTo(12, 42, 16, 42); g.closePath(); }, EC.t, { sd: 2, hl: 1 });      // 꼬리
    function leg(x0, y0, x1, y1, x2, y2, c) { part(g, cap(x0, y0, x1, y1, 3.1), c, { sd: 1, hl: 0.7 }); part(g, cap(x1, y1, x2, y2, 2.4), c, { sd: 0.8, hl: 0.6 }); part(g, el(x2, y2 + 0.6, 3.2, 2.3, 0.3), EC.D, { sd: 0.6 }); }
    leg(18, 46, 11, 51, 15 - k, 57.4, sh1(m(W))); leg(42, 46, 50, 48, 47 + k, 55.4, sh1(m(W)));
    part(g, function (g) { blob(g, [11, 40, 18, 34, 32, 36.6, 40, 32, 48, 37, 46, 47, 34, 50.6, 18, 49.4, 11, 46]); }, W, { sd: 3.6, hl: 1.2 });
    leg(22, 47, 27, 52.6, 21 + k, 57.6, W); leg(39, 47, 45, 52.6, 39.6 - k, 57.4, W);
    part(g, function (g) { g.moveTo(37, 41); g.quadraticCurveTo(39, 28, 46, 20.6); g.lineTo(47.6, 15.4); g.lineTo(50.8, 19.8); g.quadraticCurveTo(57, 23, 60.6, 31); g.quadraticCurveTo(60, 35, 56, 34.6); g.quadraticCurveTo(51.6, 34, 50, 31.4); g.quadraticCurveTo(50, 38, 47.6, 43); g.closePath(); }, W, { sd: 3, hl: 1.2 });
    part(g, function (g) { g.moveTo(47, 17); g.quadraticCurveTo(37, 20, 36, 34); g.quadraticCurveTo(39, 32, 40.4, 33.6); g.quadraticCurveTo(40, 28, 44, 28.6); g.quadraticCurveTo(43, 24, 47.4, 23.6); g.closePath(); }, EC.t, { sd: 1.6, hl: 0.9 });
    curve(g, 51.4, 26, 53, 27.6, 54.8, 26.6, css(m(EC.D)), 1.4); line(g, [50.4, 31, 55, 24.4, 59, 28], css(m(EC.y)), 1.3); part(g, circ(41.6, 38.6, 2.4), EC.y, { sd: 0.6 }); curve(g, 38, 35, 41, 41, 48, 38.6, css(m(EC.y)), 1.6);
    part(g, function (g) { g.moveTo(17, 35); g.quadraticCurveTo(26, 38, 35.6, 34.6); g.lineTo(37, 45.6); g.quadraticCurveTo(26, 49.6, 17.6, 46); g.closePath(); }, S, { sd: 1.8, hl: 1 }); curve(g, 17.8, 44.4, 27, 47.6, 36.6, 43.8, css(m(EC.y)), 1.7);
    // 놋기둥: 말을 꿰어 천장으로 이어지던 것. 천장은 없다
    var pa = pose === 'atk' ? 0.32 : 0; xf(g, 36, 46, pa, 1, function (g) { part(g, function (g) { RR(g, -1.9, -44, 3.8, 45, 1); }, '#dcc07a', { sd: 1.1, hl: 0.9 }); for (var i = 0; i < 9; i++) line(g, [-1.7, -39.6 + i * 4.8, 1.7, -42 + i * 4.8], css(sh2(m('#dcc07a'))), 1); part(g, circ(0, -43, 3.1), '#f0dba0', { sd: 1, hl: 0.8 }); });
    part(g, cap(24, 38, 28.6, 46.4, 2.8), EC.D, { sd: 0.9 }); part(g, el(30.4, 48, 3.4, 2, 0.2), EC.D, { sd: 0.5 });
    part(g, function (g) { g.moveTo(17.6, 38.6); g.quadraticCurveTo(17.4, 28.6, 23, 27.6); g.quadraticCurveTo(29.6, 28, 30, 38.4); g.quadraticCurveTo(24, 41, 17.6, 38.6); g.closePath(); }, '#7f9fc0', { sd: 2, hl: 0.9 });
    xf(g, 23.4, 17, 0, 0.78, function (g) { g.translate(-32, -24); noFace(g); part(g, function (g) { g.moveTo(17.4, 28); g.quadraticCurveTo(14.8, 7, 32, 7); g.quadraticCurveTo(47.6, 7, 46.6, 21); g.quadraticCurveTo(41, 13, 32, 16.6); g.quadraticCurveTo(23, 18, 21.6, 30); g.closePath(); }, EC.A, { sd: 2.2, hl: 1.1 }); part(g, function (g) { g.moveTo(17, 15); g.quadraticCurveTo(20, 0, 34, 1.4); g.quadraticCurveTo(45, 3, 46, 12); g.quadraticCurveTo(32, 8, 17, 15); g.closePath(); }, EC.t, { sd: 1.8, hl: 1 }); part(g, circ(32, 0.6, 2.8), EC.f, { sd: 0.9 }); });
    part(g, cap(26.6, 31, 36.4 + (pa ? 5 : 0), 27.4, 2.3), '#7f9fc0', { sd: 0.9 }); part(g, circ(36.6 + (pa ? 5 : 0), 27, 2.6), EC.f, { sd: 0.8 });
    g.restore();
  }
});

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
// 사람 얼굴의 두 눈. o.lid 0 뜬 눈 … 1 감은 눈 · o.bag 눈밑 그늘 빛깔 · o.iris
function eyes(g, o) {
  [[33, 26, 1], [40.8, 25.8, 0.84]].forEach(function (e, i) {
    var w = 2.5 * e[2], h = 3.5;
    if (o.bag) { part(g, function (g) { g.moveTo(e[0] - w * 1.45, e[1] + 1.4); g.quadraticCurveTo(e[0] - w * 0.9, e[1] + (o.bagH || 7.4), e[0], e[1] + (o.bagH || 7.4)); g.quadraticCurveTo(e[0] + w, e[1] + (o.bagH || 7.4), e[0] + w * 1.4, e[1] + 1.2); g.quadraticCurveTo(e[0], e[1] + 5.6, e[0] - w * 1.45, e[1] + 1.4); g.closePath(); }, o.bag, { flat: 1, ln: 0 }); }
    if (o.lid >= 1) { curve(g, e[0] - w, e[1] + 0.4, e[0], e[1] + 3, e[0] + w, e[1] + 0.4, css(ink(m('#5a3a40'))), 1.3); return; }
    g.save(); if (o.lid) { g.beginPath(); g.rect(e[0] - 6, e[1] - h + h * 2 * o.lid, 12, 12); g.clip(); }
    g.beginPath(); E(g, e[0], e[1], w, h); g.fillStyle = css(m(o.white || '#fbf7ee')); g.fill(); g.lineWidth = 0.7; g.strokeStyle = css(ink(m('#5a3a40'))); g.stroke();
    g.save(); g.beginPath(); E(g, e[0], e[1], w, h); g.clip(); g.beginPath(); E(g, e[0] + 0.5, e[1] + 0.6, w * (o.pw || 0.66), h * (o.ph || 0.76)); g.fillStyle = css(m(o.iris || '#4c5a86')); g.fill(); dot(g, e[0] + 0.6, e[1] + 0.9, w * 0.36, '#15101c'); dot(g, e[0] - 0.4, e[1] - 0.8, 0.8, 'rgba(255,255,255,.95)');
    g.restore(); g.restore();
    line(g, [e[0] - w - 0.3, e[1] - h + h * 2 * (o.lid || 0.08) + (i ? -0.5 : 0.4), e[0] + w + 0.3, e[1] - h + h * 2 * (o.lid || 0.08) + (i ? 0.5 : -0.3)], css(ink(m('#5a3a40'))), 1.3);
  });
}
// ── 막차 구렁이 살살이 (basil): 안 탄 손님을 기다려 막차를 못 보낸다. 꼬리 끝의 신호등은 늘 빨강 (걷히면 초록)
var SN = { a: '#4fa362', A: '#2c6b4c', b: '#e2e8a6', h: '#79c877', cap: '#33456e', red: '#d2453f' };
function snakeSign(g, x, y, r, on) {      // 목에 두른 전광판: 글자가 아니라 점 줄
  xf(g, x, y, r, 1, function (g) {
    part(g, function (g) { RR(g, -15, -5.2, 30, 10.6, 2); }, '#8d98a8', { sd: 1.4, hl: 1.1 }); part(g, function (g) { RR(g, -13, -3.4, 26, 7, 1); }, '#191418', { sd: 0, hl: 0 });
    var P = [[1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0], [1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1], [1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0]];
    P.forEach(function (R, j) { R.forEach(function (v, i) { dot(g, -11.4 + i * 2.07, -1.9 + j * 2, 0.78, css(v ? m(on ? '#ffc23e' : '#ff9d2e') : [66, 48, 34])); }); });
  });
}
function signalLamp(g, x, y, col) { part(g, function (g) { RR(g, x - 2, y - 6.6, 4, 3, 1); }, SN.cap, { sd: 0.5 }); part(g, function (g) { RR(g, x - 4.2, y - 4.4, 8.4, 9.4, 2.4); }, '#3b4152', { sd: 1.2, hl: 1 }); part(g, circ(x, y + 0.2, 3), col, { sd: 0.6, hl: 0.8 }); dot(g, x - 0.8, y - 0.7, 0.9, '#ffffff'); }
function stationCap(g) {      // 머리 가운데가 (0,0)
  part(g, function (g) { g.moveTo(-15, -9); g.quadraticCurveTo(-17, -20, 0, -21); g.quadraticCurveTo(17, -21.4, 18, -11.6); g.quadraticCurveTo(17, -7.6, 13, -6.6); g.lineTo(-12, -4.8); g.quadraticCurveTo(-15, -6, -15, -9); g.closePath(); }, SN.cap, { sd: 2.8, hl: 1.2, gl: function (g) { E(g, -7, -16, 3, 1.3, -0.4); } });
  part(g, function (g) { poly(g, [-12.6, -7.4, 13.6, -9.4, 14, -4.8, -12.4, -2.4]); }, SN.red, { sd: 0.9, hl: 0.8 }); part(g, circ(2.6, -11.8, 2.5), '#e6c25a', { sd: 0.8 });
  part(g, function (g) { g.moveTo(-4, -4); g.quadraticCurveTo(8, -7, 16.6, -5.6); g.quadraticCurveTo(21, -3.4, 20, -0.4); g.quadraticCurveTo(9, -3.6, -3, -0.6); g.closePath(); }, '#1d2436', { sd: 0.9, hl: 1.1 });
}
boss('basil', {
  draw: function (g, pose, step, on) {
    var die = pose === 'die', free = !on.is && !die, k = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, lamp = on.is || die ? '#ff4b3e' : '#3fe07e';
    function belly(cx, cy, rx, ry, n) { for (var i = 0; i < n; i++) { var a = 0.35 + i / (n - 1) * 2.4; curve(g, cx + Math.cos(a) * rx * 0.72, cy + Math.sin(a) * ry * 0.5, cx + Math.cos(a) * rx * 0.9, cy + Math.sin(a) * ry * 0.7, cx + Math.cos(a) * rx * 0.96, cy + Math.sin(a) * ry * 0.96, css(sh1(m(SN.b))), 0.9); } }
    function loop(cx, cy, rx, ry) { part(g, el(cx, cy, rx, ry), SN.a, { sd: 3, hl: 1.2 }); g.save(); g.beginPath(); E(g, cx, cy, rx, ry); g.clip(); part(g, el(cx, cy + ry * 1.12, rx * 0.98, ry * 0.92), SN.b, { sd: 1.4, hl: 0.6 }); belly(cx, cy, rx, ry, 11); [-0.72, -0.4, -0.05, 0.3, 0.64].forEach(function (q) { part(g, function (g) { E(g, cx + rx * q, cy - ry * 0.62, 3, 1.9); }, SN.A, { sd: 0.5, hl: 0, ln: 0.6 }); }); g.restore(); }
    // 꼬리: 왼쪽으로 돌아 솟아 신호등을 감아 쥔다
    var ty = die ? 52 : pose === 'cast' ? 17 : pose === 'atk' ? 30 : 27 + k * 0.6, tx = die ? 7 : pose === 'cast' ? 9 : 8;
    if (!die) { part(g, function (g) { g.moveTo(20, 49); g.quadraticCurveTo(2, 52, 3.4, 40); g.quadraticCurveTo(4, 33, tx - 1.4, ty + 6); g.quadraticCurveTo(tx + 2, ty + 5, tx + 2.2, ty + 8); g.quadraticCurveTo(9, 36, 10, 41); g.quadraticCurveTo(11, 46, 21, 42); g.closePath(); }, SN.a, { sd: 1.8, hl: 1 }); signalLamp(g, tx + 0.8, ty, lamp); line(g, [tx - 2.6, ty + 6.4, tx + 3.6, ty + 6], css(m(SN.A)), 2.4); }
    if (die) {
      loop(30, 55, 25, 5.6); part(g, el(28, 50.6, 17, 4.4), SN.a, { sd: 2, hl: 1 });
      snakeSign(g, 24, 50.4, -0.08, 0); signalLamp(g, 7, 54, '#3fe07e');
      xf(g, 43, 49, 0.12, 0.84, function (g) { snakeHead(g, 'die'); }); xf(g, 27, 44, -0.5, 0.62, stationCap); return;
    }
    loop(31, 53.6, 24, 6.8); loop(31 + k * 0.5, 47.4, 18.6, 6.2);
    var dx = pose === 'atk' ? 7 : pose === 'hit' ? -6 : 0, dy = pose === 'atk' ? 5 : pose === 'cast' ? -1.6 : pose === 'hit' ? 1.4 : k * 0.5;
    part(g, function (g) { g.moveTo(20, 47); g.quadraticCurveTo(17, 40, 22 + dx * 0.6, 28 + dy); g.lineTo(41 + dx * 0.8, 29 + dy); g.quadraticCurveTo(43, 40, 42, 48); g.quadraticCurveTo(31, 51.6, 20, 47); g.closePath(); }, SN.a, { sd: 2.8, hl: 1 }); part(g, function (g) { g.moveTo(29 + dx * 0.4, 33 + dy); g.lineTo(40.4 + dx * 0.8, 33 + dy); g.quadraticCurveTo(42, 41, 41, 47.4); g.quadraticCurveTo(35, 49.6, 30, 48.6); g.closePath(); }, SN.b, { sd: 1.4, hl: 0.4 });
    snakeSign(g, 31.6 + dx * 0.5, 41.4 + dy * 0.5, pose === 'hit' ? -0.16 : 0.05, pose === 'cast');
    on(16, 35, 0.62);
    xf(g, 31.6 + dx, 23.4 + dy, pose === 'atk' ? 0.16 : pose === 'hit' ? -0.2 : 0, 1, function (g) { snakeHead(g, pose, free); stationCap(g); });
    function snakeHead(g, pose, free) {
      part(g, function (g) { g.moveTo(-15.6, 0); g.quadraticCurveTo(-15, -13, 0, -13.4); g.quadraticCurveTo(13, -13, 17, -4); g.quadraticCurveTo(24, 0, 23.4, 5.6); g.quadraticCurveTo(22, 11, 8, 12.4); g.quadraticCurveTo(-14, 13, -15.6, 0); g.closePath(); }, SN.h, { sd: 3.6, hl: 1.2 });
      part(g, function (g) { g.moveTo(-9, 9.4); g.quadraticCurveTo(6, 8.4, 23, 4.6); g.quadraticCurveTo(22.6, 11, 8, 12.4); g.quadraticCurveTo(-4, 13, -9, 9.4); g.closePath(); }, SN.b, { sd: 1.4, hl: 0.5 });
      [[-10, -2], [-12, 3], [-8, 5]].forEach(function (p) { part(g, el(p[0], p[1], 1.6, 1.2), SN.A, { flat: 1, ln: 0 }); });
      if (pose === 'atk') { part(g, function (g) { g.moveTo(3, 6.4); g.quadraticCurveTo(14, 5, 23, 4.4); g.quadraticCurveTo(24, 13, 14, 15); g.quadraticCurveTo(5, 14, 3, 6.4); g.closePath(); }, '#7a2033', { sd: 1 }); part(g, function (g) { poly(g, [7, 6.2, 10, 6, 8.8, 10]); poly(g, [18, 5, 21, 4.8, 20, 9]); }, '#fffbe8', { flat: 1, ln: 0.7 }); }
      else { curve(g, 1, 7.4, 10, 9.4, 22.6, 4.8, css(ink(m(SN.A))), 1.2); if (pose !== 'die') { part(g, function (g) { RR(g, 17, 6.4, 8.6, 4.2, 1.6); }, '#e8e4da', { sd: 0.8 }); part(g, circ(19, 10.2, 2.7), '#e8e4da', { sd: 0.8 }); dot(g, 19, 10.2, 1, css(m('#3a3a48'))); } }      // 아직 못 분 호루라기
      dot(g, 20.4, 0.6, 0.9, css(ink(m(SN.A))));
      if (pose === 'die' || pose === 'hit') { [[2, -1], [12.4, -1.4]].forEach(function (e) { curve(g, e[0] - 3.2, e[1], e[0], e[1] + 3.4, e[0] + 3.2, e[1], css(ink(m(SN.A))), 1.7); }); return; }
      [[1.6, -1.4, 5], [12.6, -2, 4.2]].forEach(function (e, i) {      // 걱정 많은 큰 눈
        part(g, el(e[0], e[1], e[2], e[2] * 1.14), '#fffdf0', { sd: 0.8, hl: 0 }); g.save(); g.beginPath(); E(g, e[0], e[1], e[2], e[2] * 1.14); g.clip(); dot(g, e[0] + 1.2, e[1] + 0.8, e[2] * 0.62, css(m(free ? '#c98a2a' : '#d8a02e'))); part(g, el(e[0] + 1.3, e[1] + 0.8, e[2] * 0.2, e[2] * 0.56), '#1a1210', { flat: 1, ln: 0 }); dot(g, e[0] - 0.4, e[1] - 1.4, 1.1, '#ffffff'); if (!free) { g.beginPath(); g.moveTo(e[0] - 7, e[1] - 8); g.lineTo(e[0] + 7, e[1] - 8); g.lineTo(e[0] + 7, e[1] - (i ? 0.6 : 3.2)); g.lineTo(e[0] - 7, e[1] - (i ? 3.4 : 0.8)); g.fillStyle = css(sh1(m(SN.h))); g.fill(); } g.restore();
        if (!free) curve(g, e[0] - 3.4, e[1] + e[2] + 1.8, e[0], e[1] + e[2] + 3, e[0] + 3.4, e[1] + e[2] + 1.4, css(sh1(m(SN.h))), 1.4);
      });
    }
  },
  lite: function (g, pose, step, on) { var red = on.is, c = red ? '#ff5a48' : '#4dff95', y = pose === 'die' ? 54 : pose === 'cast' ? 17 : pose === 'atk' ? 30 : 27; halo(g, 8.8, y, pose === 'cast' ? 16 : 11, c, 0.6); if (pose !== 'die') halo(g, 31.6, 42, pose === 'cast' ? 20 : 13, '#ffb43a', pose === 'cast' ? 0.5 : 0.3); }
});

// ── 학날개 아씨 (ilva): 얼어붙은 온천 김으로 지은 날개옷. 손끝에 남의 꿈을 풍선처럼 매달고 혼자 깨어 있다
var IV = { w: '#f2f8fb', s: '#bcdcec', d: '#7fb2d0', hair: '#2b2f4a', skin: '#f4dccb', bag: '#94aeda', red: '#d6455a', dream: '#ffd98a' };
function craneWing(g, sx, sy, dir, k, fold) {      // 학의 날개 한 짝: 팔은 위로 솟고 긴 깃이 부챗살로 퍼진다. 안쪽 깃은 검고, 깃 끝은 김으로 풀린다
  function P(x, y) { return [sx + dir * x, sy + y * 1]; }
  function feather(a, b, r, c) {
    var A = P(a[0], a[1]), B = P(b[0], b[1]), q = Math.atan2(B[1] - A[1], B[0] - A[0]), px = -Math.sin(q), py = Math.cos(q), mx = A[0] * 0.4 + B[0] * 0.6, my = A[1] * 0.4 + B[1] * 0.6;
    part(g, function (g) { g.moveTo(A[0] - px * r * 0.7, A[1] - py * r * 0.7); g.quadraticCurveTo(mx - px * r * 1.5, my - py * r * 1.5, B[0], B[1]); g.quadraticCurveTo(mx + px * r * 1.5, my + py * r * 1.5, A[0] + px * r * 0.7, A[1] + py * r * 0.7); g.closePath(); }, c, { sd: 1.8, hl: 0.8 });
    line(g, [A[0], A[1], A[0] * 0.25 + B[0] * 0.75, A[1] * 0.25 + B[1] * 0.75], css(c === IV.w ? m(IV.s) : lt(m(c), 0.2)), 0.8);
    if (c === IV.w) { var u = dir > 0 ? -1 : 1, x = B[0], y = B[1], cx = Math.cos(q), cy = Math.sin(q); g.beginPath(); g.moveTo(x - cx * 4, y - cy * 4); g.quadraticCurveTo(x + cx * 2, y + cy * 2, x + cx * 2.6 + px * u * 2.6, y + cy * 2.6 + py * u * 2.6); g.quadraticCurveTo(x + cx * 1.4 + px * u * 4.8, y + cy * 1.4 + py * u * 4.8, x - cx * 0.8 + px * u * 3.6, y - cy * 0.8 + py * u * 3.6); g.lineWidth = 1.9; g.lineCap = 'round'; g.strokeStyle = css(m('#f7fcfe')); g.stroke(); }      // 김처럼 말리는 끝
  }
  if (fold) { [[24, 6], [21, 9], [16, 11]].forEach(function (b) { feather([2, 0], b, 4, IV.w); }); return; }
  var W = [11, -17 + k];
  [[8, 20 + k], [13.6, 18 + k]].forEach(function (b, i) { feather([4 + i * 3, -2], b, 4, '#3b4668'); });
  [[17, 15 + k], [21, 6 + k * 1.2], [23, -5 + k * 1.4], [22, -17 + k * 1.6], [17.6, -28 + k * 1.7]].forEach(function (b, i) { feather([7 + i, -8 - i * 2.2 + k * 0.6], b, 4.1, IV.w); });
  part(g, function (g) { var a = P(-1, 3), b = P(3, -13 + k), c = P(W[0], W[1] - 5), d = P(W[0] + 5, W[1]), e = P(12, -5 + k), f = P(6, 4); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1], c[0], c[1]); g.quadraticCurveTo(d[0], d[1], d[0], d[1] + 3); g.quadraticCurveTo(e[0], e[1], f[0], f[1]); g.closePath(); }, IV.w, { sd: 2, hl: 0.9 });
}
boss('ilva', {
  draw: function (g, pose, step, on) {
    var die = pose === 'die', free = !on.is && !die, k = step === 1 ? 1.4 : step === 2 ? -1.6 : pose === 'cast' ? -3 : pose === 'atk' ? 2 : 0;
    if (die) {      // 드디어 눕는다. 날개옷을 이불처럼 덮었다
      craneWing(g, 34, 52, 1, -4, 1); part(g, function (g) { blob(g, [6, 60, 12, 51, 26, 48, 42, 50, 56, 55, 58, 61, 30, 62]); }, IV.w, { sd: 3 }); curve(g, 20, 52, 30, 56, 46, 55, css(m(IV.d)), 1.2);
      xf(g, 19, 46, -1.35, 0.72, function (g) { g.translate(-32, -25); ilvaHead(g, 1); }); return;
    }
    upper(g, pose === 'hit' ? 'hit' : '', function () {
      craneWing(g, 25, 39, -1, k); craneWing(g, 38, 39, 1, k); g.translate(31.6, 48); g.scale(0.88, 0.88); g.translate(-31.6, -48);
      part(g, function (g) { g.moveTo(24, 42); g.lineTo(39, 42); g.quadraticCurveTo(46, 50, 47, 55); g.quadraticCurveTo(43, 53.4, 42, 57); g.quadraticCurveTo(38, 54.4, 36, 60); g.quadraticCurveTo(32, 55.6, 28.4, 59.4); g.quadraticCurveTo(26, 54.4, 21, 57); g.quadraticCurveTo(20.4, 53, 15.6, 54.6); g.quadraticCurveTo(18, 48, 24, 42); g.closePath(); }, IV.s, { sd: 3.4, hl: 1.1 });      // 김으로 풀리는 치맛자락
      curve(g, 27, 44, 25, 50, 24, 54.6, css(m(IV.d)), 1.1); curve(g, 33, 44, 33.4, 50, 32.4, 55, css(m(IV.d)), 1.1); curve(g, 37.4, 44, 40, 49, 40.6, 53.6, css(m(IV.d)), 1.1);
      part(g, function (g) { g.moveTo(23, 37); g.quadraticCurveTo(31, 34.4, 40, 37); g.quadraticCurveTo(42, 41, 40.4, 45); g.quadraticCurveTo(31.6, 47.4, 22.4, 45); g.quadraticCurveTo(21, 41, 23, 37); g.closePath(); }, IV.w, { sd: 2.4, hl: 0.8 });
      line(g, [27, 36.4, 32.6, 42.4, 37.4, 36.2], css(m(IV.red)), 1.7); part(g, function (g) { g.moveTo(32, 41.6); g.quadraticCurveTo(38, 42, 37.4, 46); g.lineTo(39.4, 53.4); g.lineTo(35.6, 52); g.lineTo(34.6, 45); g.closePath(); }, IV.red, { sd: 1, hl: 0.6 });      // 옷고름
      var lh = pose === 'cast' ? [19, 34] : [20, 44]; part(g, cap(24, 40, lh[0], lh[1], 3), IV.w, { sd: 1.1, hl: 0.6 }); part(g, circ(lh[0] - 0.6, lh[1] + 0.8, 2.3), IV.skin, { sd: 0.7 });
      ilvaHead(g, free ? 1 : 0);
      var h = pose === 'atk' ? [50, 40] : pose === 'cast' ? [47, 30] : [45.4, 41]; part(g, cap(39.6, 40, h[0], h[1], 3.2), IV.w, { sd: 1.2, hl: 0.7 }); part(g, circ(h[0] + 0.8, h[1], 2.4), IV.skin, { sd: 0.7 });
      on(11.4, 33, 0.74);
    });
    // 꿈 풍선 다섯: 따뜻한 빛은 여기뿐이다
    var hx = pose === 'atk' ? 48.6 : pose === 'cast' ? 46 : pose === 'hit' ? 41 : 44.4, hy = pose === 'atk' ? 41 : pose === 'cast' ? 32 : 41.8, u = pose === 'cast' ? -2 : 0;
    dreams(pose).forEach(function (q) { curve(g, hx, hy, (hx + q[0]) / 2 + 2, (hy + q[1]) / 2 + 3, q[0], q[1] + q[2], css(m('#fff3cf')), 0.9); });
    dreams(pose).forEach(function (q) { part(g, circ(q[0], q[1], q[2]), IV.dream, { sd: 1.8, hl: 1.2, gl: function (g) { E(g, q[0] - q[2] * 0.35, q[1] - q[2] * 0.4, q[2] * 0.3, q[2] * 0.18, -0.6); } }); });
    function ilvaHead(g, shut) {
      part(g, function (g) { g.moveTo(17, 26); g.quadraticCurveTo(12, 40, 17.6, 45); g.quadraticCurveTo(23, 42, 24, 34); g.lineTo(40, 34); g.quadraticCurveTo(43.6, 38, 45.6, 37); g.quadraticCurveTo(49, 28, 45, 18); g.closePath(); }, IV.hair, { sd: 2, hl: 0.8 });
      noFace(g, { c: IV.skin });
      eyes(g, { lid: pose === 'hit' ? 1 : shut ? 1 : 0.46, bag: IV.bag, bagH: shut ? 5.4 : 7.4, iris: '#5d8fc9', skin: IV.skin });
      if (shut) curve(g, 34.6, 32.6, 37, 34, 39.4, 32.4, css(ink(m('#8a4a50'))), 0.9); else part(g, el(37.2, 33, 1.5, 1.1), '#a85a66', { flat: 1, ln: 0.7 });
      part(g, function (g) { g.moveTo(16.4, 32); g.quadraticCurveTo(13.4, 8, 32, 7.6); g.quadraticCurveTo(48, 8, 47, 27); g.quadraticCurveTo(45, 17, 36, 13.4); g.quadraticCurveTo(26, 17, 22, 26); g.quadraticCurveTo(21, 32, 19.6, 35); g.closePath(); }, IV.hair, { sd: 2.6, hl: 1.3, gl: function (g) { E(g, 25, 13.4, 4, 1.3, -0.5); } });
      part(g, el(29, 5.6, 7.6, 4.4, -0.1), IV.hair, { sd: 1.6, hl: 1 }); part(g, cap(18.6, 8, 40, 3.4, 0.9), '#e6c25a', { sd: 0.4 }); part(g, circ(18, 8.2, 2), IV.red, { sd: 0.6 });
      part(g, function (g) { E(g, 35.4, 10.4, 3.6, 2.2, 0.1); }, IV.red, { sd: 0.8, hl: 0.7 });      // 학의 붉은 머리
    }
  },
  glow: function (g, pose) { halo(g, 32, 34, 30, '#cfeeff', 0.34); },
  lite: function (g, pose) { dreams(pose).slice(0, 4).forEach(function (q) { halo(g, q[0], q[1], q[2] * 2.3, '#ffd06a', pose === 'cast' ? 0.6 : 0.42); }); }
});
function dreams(pose) { return pose === 'die' ? [[40, 30, 4], [50, 20, 3], [30, 18, 3]] : pose === 'cast' ? [[54, 12, 4.8], [45, 5.6, 3.6], [59, 22, 3.4], [51, 2.6, 2.4], [60.6, 5, 2.6]] : pose === 'atk' ? [[56, 20, 4.8], [50, 11, 3.6], [60, 29, 3.2], [57, 7.6, 2.4], [62, 14, 2.4]] : [[55, 17, 4.8], [49, 8.6, 3.6], [60, 26, 3.4], [56, 5, 2.4], [61.4, 10.4, 2.6]]; }

// ── 잠 못 드는 왕 마루 (king 1×2): 눈밑 그늘이 옷자락처럼 늘어져 소매가 되었다. 두 손에는 열째 고리
var MA = { robe: '#8e2f45', robe2: '#5c1c35', in2: '#e9d9b4', gold: '#e3b84c', gold2: '#a97e2c', bag: '#5b5590', bag2: '#3f3a70', skin: '#e9c9a8', hair: '#6d6470' };
boss('king', { side: 10, up: 21, bust: [16, 14, 0.82],
  draw: function (g, W, H, pose, on) {
    var cx = W / 2, die = pose === 'die', wake = on.is, a = die ? -1 : pA(pose), cast = pose === 'cast', B = { ln: 1.6 };
    function P(f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd == null ? 4 : sd, hl: hl == null ? 1.6 : hl, ln: ln || 1.7, gl: gl }); }
    g.translate(0, H - 200); var gy = 192;
    if (die) {      // 주저앉아 잠들었다. 고리는 두 손에 그대로
      P(function (g) { blob(g, [cx - 58, gy, cx - 50, gy - 34, cx - 26, gy - 62, cx + 20, gy - 66, cx + 46, gy - 36, cx + 58, gy, cx, gy + 5]); }, MA.robe, 8, 2); P(function (g) { g.moveTo(cx - 10, gy - 62); g.lineTo(cx + 10, gy - 62); g.lineTo(cx + 16, gy); g.lineTo(cx - 14, gy); g.closePath(); }, MA.in2, 4);
      ringBig(cx + 2, gy - 24); xf(g, cx + 8, gy - 82, 0.22, 0.92, function (g) { kHead(g); }); return;
    }
    g.save(); g.translate(cx, gy); g.rotate(a * 0.06); g.translate(-cx, -gy);
    // 긴 용포 자락
    P(function (g) { g.moveTo(cx - 25, 92); g.quadraticCurveTo(cx - 40, 140, cx - 46 - a * 2, gy - 6); [[cx - 34, gy + 1], [cx - 20, gy - 4], [cx - 6, gy + 2], [cx + 10, gy - 3], [cx + 26, gy + 2], [cx + 38, gy - 3], [cx + 48 - a * 2, gy - 4]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.quadraticCurveTo(cx + 42, 140, cx + 27, 92); g.closePath(); }, MA.robe, 8, 2.2, 1.9);
    P(function (g) { g.moveTo(cx - 3, 100); g.lineTo(cx + 17, 100); g.lineTo(cx + 24, gy - 3); g.lineTo(cx + 10, gy - 3); g.lineTo(cx - 6, gy + 1); g.closePath(); }, MA.in2, 4, 1.2, 1.4);
    line(g, [cx - 7, 100, cx - 10, gy - 2], css(m(MA.gold)), 3.2); line(g, [cx + 19.6, 100, cx + 28, gy - 3], css(m(MA.gold)), 3.2);
    curve(g, cx - 24, 128, cx - 30, 150, cx - 32, gy - 8, css(sh2(m(MA.robe))), 1.8); curve(g, cx + 33, 128, cx + 37, 150, cx + 39, gy - 8, css(sh2(m(MA.robe))), 1.8);
    // 두 팔과 바닥까지 내려오는 소매
    var hy = cast ? 112 : pose === 'atk' ? 122 : 128, hx = cx + 7 + (pose === 'atk' ? 14 : 0);
    [[-1, cx - 27], [1, cx + 31]].forEach(function (q) { var x = q[1], d = q[0]; P(function (g) { g.moveTo(x - 4 * d, 88); g.quadraticCurveTo(x + 13 * d, 94, x + 15 * d, 118); g.quadraticCurveTo(x + 19 * d, 146, x + 15 * d, 168); g.quadraticCurveTo(x + 6 * d, 160, x + 2 * d, 165); g.quadraticCurveTo(x - 2 * d, 144, x - 7 * d, hy + 12); g.lineTo(hx + 13 * d, hy + 7); g.lineTo(hx + 10 * d, hy - 6); g.quadraticCurveTo(x - 6 * d, hy - 8, x - 6 * d, 104); g.closePath(); }, MA.robe, 5, 2, 1.8); curve(g, x + 15 * d, 165, x + 6 * d, 158, x + 2 * d, 162, css(m(MA.gold)), 2.6); });
    P(function (g) { blob(g, [cx - 33, 100, cx - 28, 86, cx + 3, 80, cx + 34, 86, cx + 38, 100, cx + 24, 106, cx + 4, 97, cx - 18, 106]); }, MA.gold2, 4, 1.8, 1.7);      // 금빛 어깨걸이
    [-24, -12, 1, 14, 27].forEach(function (x, i) { part(g, circ(cx + x + 2, 100 - Math.abs(i - 2) * -1.4 - (i === 2 ? 1.6 : 0), 2.6), MA.gold, { sd: 0.8, hl: 0.8, ln: 1 }); });
    on(cx - 40, 80, 1.25);
    xf(g, cx + 4, 60, pose === 'atk' ? 0.1 : pose === 'hit' ? -0.12 : cast ? -0.04 : 0.03, 1, kHead);
    // 눈밑 그늘: 두 볼을 타고 넘쳐 어깨를 지나 그대로 두 소매가 된다
    if (wake) [[-1, cx + 6, cx - 33], [1, cx + 24, cx + 38]].forEach(function (q) {
      var d = q[0], x = q[1], s = q[2], y = 66, fl = a * -3; P(function (g) { g.moveTo(x - 9 * d, y - 2); g.quadraticCurveTo(x, y + 5, x + 6 * d, y - 3); g.quadraticCurveTo(x + 13 * d, y + 14, s + 6 * d, 96); g.quadraticCurveTo(s + 17 * d, 116, s + 15 * d + fl, 172); [[11, 164], [7, 178], [2, 168], [-3, 181], [-7, 169], [-12, 176]].forEach(function (p) { g.lineTo(s + p[0] * d + fl, p[1]); }); g.quadraticCurveTo(s - 7 * d, 132, s - 9 * d, 112); g.quadraticCurveTo(s - 8 * d, 96, x - 1 * d, 84); g.quadraticCurveTo(x - 9 * d, 76, x - 9 * d, y - 2); g.closePath(); }, MA.bag, 5, 1.8, 1.7);
      curve(g, x - 2 * d, y + 7, x + 5 * d, y + 18, s + 1 * d, 104, css(m(MA.bag2)), 2); curve(g, s + 5 * d, 112, s + 8 * d, 136, s + 6 * d + fl, 160, css(m(MA.bag2)), 2); curve(g, s - 3 * d, 116, s - 1 * d, 136, s - 3 * d + fl, 158, css(m(MA.bag2)), 2); curve(g, x - 7 * d, y + 3, x - 1 * d, y + 8, x + 4 * d, y + 2, css(lt(m(MA.bag), 0.25)), 1.6);
    });
    // 고리: 놓으면 나라가 꺼진다
    ringBig(hx, hy);
    [[-1, hx - 15], [1, hx + 15]].forEach(function (q) { P(function (g) { blob(g, [q[1] - 6.4, hy - 4, q[1], hy - 8.4, q[1] + 6.4, hy - 4, q[1] + 5, hy + 6.4, q[1] - 5, hy + 6.4]); }, MA.skin, 2, 1, 1.4); [-2.2, 1.8].forEach(function (d) { line(g, [q[1] + d, hy - 5, q[1] + d, hy + 1.4], css(ink(m(MA.skin))), 1); }); });
    g.restore();
    function ringBig(x, y) { g.beginPath(); E(g, x, y, 17, 17); g.lineWidth = 11; g.strokeStyle = css(ink(m('#8a6a30'))); g.stroke(); g.lineWidth = 7.8; g.strokeStyle = css(m('#fff0bf')); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 18.4, 3.5, 5.3); g.stroke(); }
    function kHead(g) {      // 머리 가운데 (0,0), 반지름 26
      P(function (g) { g.moveTo(-25, 0); g.quadraticCurveTo(-28, -28, 0, -28); g.quadraticCurveTo(28, -28, 27, 2); g.quadraticCurveTo(26, 20, 12, 25); g.quadraticCurveTo(0, 28, -11, 25); g.quadraticCurveTo(-24, 19, -25, 0); g.closePath(); }, MA.skin, 6, 1.4, 1.7); P(el(-24, 3, 5, 6.6, -0.1), MA.skin, 1.6, 0.8, 1.3);
      if (!wake) [[3, 3], [19.6, 3]].forEach(function (q) { curve(g, q[0] - 5, 6, q[0], 11, q[0] + 5, 6, css(m('#a88fa8')), 2.2); });
      if (wake && pose !== 'hit') [[3, -3.6, 7.4], [19.6, -4, 6.2]].forEach(function (e) {      // 억지로 뜬 눈: 핏발이 서고 눈동자는 점만 하다
        P(el(e[0], e[1], e[2], e[2] * 1.06), '#fff8ea', 1.4, 0, 1.5); [[-0.8, 0.1, -0.4, 0], [0.8, -0.2, 0.42, -0.1], [-0.5, 0.7, -0.24, 0.36], [0.6, 0.6, 0.3, 0.3]].forEach(function (l) { line(g, [e[0] + l[0] * e[2], e[1] + l[1] * e[2], e[0] + l[2] * e[2], e[1] + l[3] * e[2]], css(m('#d8606a')), 0.9); }); dot(g, e[0] + 1.2, e[1] + 0.6, 2.5, '#2a1a24'); dot(g, e[0] + 0.5, e[1] - 0.2, 0.9, '#ffffff'); line(g, [e[0] - e[2], e[1] - e[2] * 0.7, e[0] + e[2], e[1] - e[2] * 0.62], css(ink(m(MA.skin))), 2.2);
      }); else [[3, -1], [19.6, -1.4]].forEach(function (e) { curve(g, e[0] - 6, e[1], e[0], e[1] + 6, e[0] + 6, e[1], css(ink(m(MA.skin))), 2.2); });
      P(function (g) { g.moveTo(9, 13); g.quadraticCurveTo(0, 12, -5, 20); g.quadraticCurveTo(2, 18, 10, 17); g.quadraticCurveTo(18, 18, 24, 18.6); g.quadraticCurveTo(20, 12, 13, 13); g.closePath(); }, MA.hair, 1.2, 0.8, 1.2);
      P(function (g) { g.moveTo(4, 23); g.quadraticCurveTo(12, 27, 19, 22); g.quadraticCurveTo(19, 34, 11, 46); g.quadraticCurveTo(4, 36, 4, 23); g.closePath(); }, MA.hair, 2, 1, 1.3);
      if (pose !== 'atk') part(g, el(12, 20.6, wake ? 2 : 2.8, wake ? 0.9 : 2.2), '#5a2430', { flat: 1, ln: 0.6 }); else part(g, el(12, 21.4, 4.4, 3.4), '#5a2430', { flat: 1, ln: 0.9 });
      if (!wake) { P(circ(26, 9, 6.6), '#d9f1fb', 1.6, 1.2, 1.2, function (g) { E(g, 24, 6.6, 1.8, 1.1, -0.5); }); }      // 코 고는 방울
      P(function (g) { g.moveTo(-27, 4); g.quadraticCurveTo(-32, -26, -10, -30); g.lineTo(18, -30); g.quadraticCurveTo(30, -26, 27.6, -8); g.quadraticCurveTo(22, -16, 8, -15); g.quadraticCurveTo(-12, -16, -17, -2); g.lineTo(-19, 14); g.quadraticCurveTo(-25, 13, -27, 4); g.closePath(); }, MA.hair, 3, 1.3, 1.5);
      // 금관: 나뭇가지처럼 솟은 세움 장식 셋. 하나는 졸다가 구부러졌다
      [[-17, -0.2, 1], [3, 0, 1.24], [21, 0.5, 0.92]].forEach(function (q, i) { xf(g, q[0], -24, q[1], q[2], function (g) { part(g, function (g) { RR(g, -2, -25, 4, 27, 1.4); }, MA.gold, { sd: 1.2, hl: 1, ln: 1.3 }); [-9, -17].forEach(function (y) { part(g, function (g) { g.moveTo(-1.6, y + 3); g.lineTo(-8, y + 3); g.lineTo(-8, y - 5); g.lineTo(-5, y - 5); g.lineTo(-5, y - 0.4); g.lineTo(5, y - 0.4); g.lineTo(5, y - 5); g.lineTo(8, y - 5); g.lineTo(8, y + 3); g.closePath(); }, MA.gold, { sd: 1, hl: 0.9, ln: 1.2 }); }); part(g, circ(0, -27, 3), i === 1 ? '#5fc7a8' : MA.gold, { sd: 0.9, hl: 0.9, ln: 1.2 }); }); });
      P(function (g) { g.moveTo(-28, -14); g.quadraticCurveTo(2, -30, 29, -17); g.lineTo(28.4, -26); g.quadraticCurveTo(2, -39, -28, -24); g.closePath(); }, MA.gold, 2.4, 1.6, 1.6); [-20, -9, 3, 14, 23].forEach(function (x, i) { part(g, circ(x, -22.6 - (i === 2 ? 5.4 : i % 2 ? 4 : 0.6), 2.2), i % 2 ? '#5fc7a8' : MA.robe, { sd: 0.6, hl: 0.8, ln: 1 }); });
      [[-26, -8], [27.4, -10]].forEach(function (p) { line(g, [p[0], p[1], p[0] - 1, p[1] + 21], css(ink(m(MA.gold2))), 3); line(g, [p[0], p[1], p[0] - 1, p[1] + 21], css(m(MA.gold)), 1.4); part(g, el(p[0] - 1.2, p[1] + 23, 2.6, 3.4), '#5fc7a8', { sd: 0.8, hl: 0.8, ln: 1 }); });
    }
  },
  glow: function (g, W, H, pose) { halo(g, W / 2 + 7, 146, 66, '#ffe9ad', 0.4); },
  lite: function (g, W, H, pose) { var c = pose === 'cast', x = W / 2 + 7 + (pose === 'atk' ? 14 : 0), y = pose === 'die' ? H - 32 : H - 200 + (c ? 112 : pose === 'atk' ? 122 : 128); if (pose === 'die') x = W / 2 + 2; halo(g, x, y, c ? 46 : 30, '#fff0bd', c ? 0.7 : 0.5); }
});

// ───────── 긴 몸 셋: 이 게임에서 가장 큰 그림 ─────────
// 길을 따라가는 몸통: P = [[x, y, 반지름], …] 를 매끈하게 잇는다
function sweep(P, n) {
  var S = [], i, j, k, m1 = P.length - 1; n = n || 8;
  function cr(a, b, c, d, t) { return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
  for (i = 0; i < m1; i++) for (j = 0; j < n + (i === m1 - 1 ? 1 : 0); j++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(m1, i + 2)], q = []; for (k = 0; k < 3; k++) q.push(cr(a[k], b[k], c[k], d[k], j / n)); S.push(q); }
  for (i = 0; i < S.length; i++) { var u = S[Math.max(0, i - 1)], v = S[Math.min(S.length - 1, i + 1)]; S[i].push(Math.atan2(v[1] - u[1], v[0] - u[0])); } return S;
}
function beads(S, k) { var L = [S[0]], d = 0; for (var i = 1; i < S.length; i++) { d += Math.sqrt(Math.pow(S[i][0] - S[i - 1][0], 2) + Math.pow(S[i][1] - S[i - 1][1], 2)); if (d >= S[i][2] * k) { L.push(S[i]); d = 0; } } return L; }      // 반지름 k 배마다 한 마디
function off(s, k) { return [s[0] - Math.sin(s[3]) * s[2] * k, s[1] + Math.cos(s[3]) * s[2] * k]; }      // k -1 등 쪽(왼쪽으로 갈 때는 아래) … 1 배 쪽
function tubeP(S, a, b) { a = a == null ? -1 : a; b = b == null ? 1 : b; return function (g) { var i, q; for (i = 0; i < S.length; i++) { q = off(S[i], a); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } for (i = S.length - 1; i >= 0; i--) { q = off(S[i], b); g.lineTo(q[0], q[1]); } g.closePath(); }; }
function limb(S) { return function (g) { var a = S[0], b = S[S.length - 1], i, q; g.moveTo(off(a, -1)[0], off(a, -1)[1]); for (i = 1; i < S.length; i++) { q = off(S[i], -1); g.lineTo(q[0], q[1]); } g.arc(b[0], b[1], b[2], b[3] - 1.571, b[3] + 1.571); for (i = S.length - 1; i >= 0; i--) { q = off(S[i], 1); g.lineTo(q[0], q[1]); } g.arc(a[0], a[1], a[2], a[3] + 1.571, a[3] + 4.712); g.closePath(); }; }      // 끝이 둥근 팔다리
function BP(g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd == null ? 5 : sd, hl: hl == null ? 1.8 : hl, ln: ln == null ? 1.8 : ln, gl: gl }); }
function pg(p) { return function (g) { poly(g, p); }; }
function bl(p) { return function (g) { blob(g, p); }; }

// ── 목척교 뼈용 (bonewyrm 4×2): 등뼈가 곧 다리다. 갈비뼈 안에 불 켜진 마을이 있고, 꼬리로 그 앞을 감쌌다. 걷히면 이불과 돛으로 기운 날개가 선다
var BW = { b: '#e9dfc6', B: '#c4b591', d: '#8d7e63', stone: '#8e94a3', stone2: '#6c7282', rail: '#4f8a8c', win: '#ffcb62' };
function bone(g, x0, y0, x1, y1, w, c) { var a = Math.atan2(y1 - y0, x1 - x0), px = -Math.sin(a), py = Math.cos(a); function f(g) { g.moveTo(x0 + px * w * 0.5, y0 + py * w * 0.5); g.quadraticCurveTo((x0 + x1) / 2 + px * w * 0.28, (y0 + y1) / 2 + py * w * 0.28, x1 + px * w * 0.5, y1 + py * w * 0.5); g.lineTo(x1 - px * w * 0.5, y1 - py * w * 0.5); g.quadraticCurveTo((x0 + x1) / 2 - px * w * 0.28, (y0 + y1) / 2 - py * w * 0.28, x0 - px * w * 0.5, y0 - py * w * 0.5); g.closePath(); }
  [[x0, y0, -1], [x1, y1, 1]].forEach(function (e) { [-1, 1].forEach(function (s) { BP(g, circ(e[0] + px * w * 0.42 * s + Math.cos(a) * e[2] * w * 0.12, e[1] + py * w * 0.42 * s + Math.sin(a) * e[2] * w * 0.12, w * 0.5), c || BW.b, 2.4, 1.2, 1.7); }); }); BP(g, f, c || BW.b, 2.6, 1.2, 1.7); [[x0, y0], [x1, y1]].forEach(function (e) { dot(g, e[0], e[1], w * 0.44, css(m(c || BW.b))); }); }
function house(g, x, y, w, h, wall, roof, o) {      // 바닥 가운데 (x, y)
  o = o || {}; BP(g, function (g) { g.rect(x - w / 2, y - h, w, h); }, wall, 3.4, 1, 1.5);
  BP(g, function (g) { g.moveTo(x - w / 2 - 6, y - h + 3); g.quadraticCurveTo(x - w * 0.3, y - h - 5, x - w * 0.18, y - h - 15); g.lineTo(x + w * 0.18, y - h - 15); g.quadraticCurveTo(x + w * 0.3, y - h - 5, x + w / 2 + 6, y - h + 3); g.quadraticCurveTo(x, y - h - 2, x - w / 2 - 6, y - h + 3); g.closePath(); }, roof, 3.4, 1.4, 1.5);
  [-0.24, 0, 0.24].forEach(function (k) { line(g, [x + w * k * 0.7, y - h - 14, x + w * k * 1.6, y - h], css(sh2(m(roof))), 1.1); });
  (o.win || [[0, 0.5]]).forEach(function (q) { var X = x + q[0] * w, Y = y - h * q[1]; part(g, function (g) { RR(g, X - 5.6, Y - 6, 11.2, 12, 1.6); }, BW.win, { sd: 0, hl: 0.8, ln: 1.5 }); line(g, [X, Y - 5.6, X, Y + 5.6], css(ink(m('#a5702c'))), 1.1); line(g, [X - 5.2, Y, X + 5.2, Y], css(ink(m('#a5702c'))), 1.1); });
}
function cord(g, L, w, c, i) { line(g, L, css(ink(m(c))), w + 3); line(g, L, css(m(c)), w); }
function antler(g, c) {      // 용의 뿔: 뒤로 휘어 오르며 갈라진다
  var B = [[[-20, -28, -40, -44, -50, -64, -46, -86, -34, -98], 8], [[-41, -45, -60, -46, -72, -56], 6], [[-49, -66, -66, -74, -72, -88], 6], [[-47, -82, -30, -78, -20, -84], 5]];
  B.forEach(function (b) { line(g, b[0], css(ink(m(c))), b[1] + 3.6); }); B.forEach(function (b) { line(g, b[0], css(m(c)), b[1]); }); B.forEach(function (b) { line(g, b[0].map(function (v, i) { return v - (i % 2 ? 1.6 : 0.8); }), css(lt(m(c), 0.35)), b[1] * 0.28); });
}
function whisker(g, x, y, c, s, up) { s = s || 1; [[ink(m(c)), 6], [m(c), 3]].forEach(function (q) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 26 * s, y + 6, x + 4 * s, y + 40, x + 22 * s, y + 48 + (up || 0)); g.quadraticCurveTo(x + 34 * s, y + 54 + (up || 0), x + 40 * s, y + 42 + (up || 0)); g.lineWidth = q[1]; g.lineCap = 'round'; g.strokeStyle = css(q[0]); g.stroke(); }); }
function wyrmSkull(g, pose, open, o) {      // 두개골 가운데 (0,0) · 폭 110
  o = o || {}; var j = open ? 0.34 : 0.03;
  xf(g, 8, -11, 0.2, 0.74, function (g) { antler(g, '#8b7b60'); }); xf(g, -5, -8, 0, 0.78, function (g) { antler(g, BW.d); });      // 사슴뿔 한 쌍
  g.save(); g.translate(-14, 14); g.rotate(j); g.translate(14, -14);
  BP(g, function (g) { g.moveTo(-22, 10); g.quadraticCurveTo(-18, 34, 6, 37); g.quadraticCurveTo(36, 38, 55, 26); g.lineTo(57, 18); g.quadraticCurveTo(34, 24, 12, 20); g.quadraticCurveTo(-2, 16, -8, 8); g.closePath(); }, BW.B, 4, 1.4, 1.9);
  [[14, 21], [25, 23], [36, 22.4], [47, 20.6]].forEach(function (t) { BP(g, pg([t[0] - 4, t[1] + 1.6, t[0] + 4, t[1] + 1, t[0] + 0.6, t[1] - 8]), '#fbf6e4', 1.2, 0.6, 1.3); }); g.restore();
  BP(g, function (g) { g.moveTo(-34, 2); g.quadraticCurveTo(-38, -30, -8, -38); g.quadraticCurveTo(10, -42, 24, -30); g.quadraticCurveTo(34, -20, 48, -16); g.quadraticCurveTo(66, -10, 66, 4); g.quadraticCurveTo(64, 16, 52, 17); g.quadraticCurveTo(34, 14, 18, 18); g.quadraticCurveTo(8, 26, -6, 24); g.quadraticCurveTo(-14, 22, -16, 14); g.quadraticCurveTo(-30, 16, -34, 2); g.closePath(); }, BW.b, 7, 2.4, 2, function (g) { E(g, -10, -29, 9, 3, -0.4); });
  [[22, 15.6], [33, 14], [44, 15], [55, 14.6]].forEach(function (t) { BP(g, pg([t[0] - 4.6, t[1] - 0.6, t[0] + 4.4, t[1] - 0.6, t[0] - 0.4, t[1] + 9.6]), '#fbf6e4', 1.4, 0.6, 1.3); });
  BP(g, function (g) { g.moveTo(-10, -4); g.quadraticCurveTo(-8, -20, 10, -20); g.quadraticCurveTo(24, -16, 25, -6); g.quadraticCurveTo(18, 6, 4, 6); g.quadraticCurveTo(-8, 5, -10, -4); g.closePath(); }, '#241c22', 0, 0, 1.6);      // 눈구멍
  if (o.shut) curve(g, -2, -4, 8, 3, 18, -5, css(m(BW.win)), 2.6); else { dot(g, 9.4, -5.6, pose === 'hit' ? 3.4 : 6.4, css(m(BW.win))); dot(g, 9.8, -5, pose === 'hit' ? 1.6 : 3.6, '#fff8dc'); }
  BP(g, function (g) { g.moveTo(-14, -12); g.quadraticCurveTo(4, -30, 28, -12); g.quadraticCurveTo(29, -6, 24, -7); g.quadraticCurveTo(8, -18, -11, -5); g.closePath(); }, BW.B, 2, 1.4, 1.6);      // 처진 눈두덩
  part(g, function (g) { E(g, 54, -5, 5, 3, 0.5); }, '#241c22', { sd: 0, hl: 0, ln: 1.2 }); line(g, [-26, -14, -20, -8, -24, -1, -18, 5], css(sh2(m(BW.b))), 1.7); line(g, [34, -14, 38, -7, 35, -1], css(sh2(m(BW.b))), 1.5);
  whisker(g, 50, 8, BW.B, 0.72);
  BP(g, bl([-36, 8, -30, -2, -18, 0, -14, 12, -22, 20, -34, 18]), BW.stone, 3, 1.4, 1.7); BP(g, bl([-24, 22, -18, 12, -8, 16, -8, 26, -18, 29]), BW.stone2, 2, 1.2, 1.6);      // 뺨에 엉긴 다릿돌
}
var QUILT = [['#d9667a', '#ffe3ea', 'f'], ['#e9dcb8', '#b98a5a', 's'], ['#5b8fbf', '#dbeaf4', 'c'], ['#e0a848', '#fff0c4', 'd'], ['#6fa37a', '#e4f2dc', 's']];
function patch(g, P, q, rot) {      // 기운 천 한 조각: 꽃무늬 이불 · 돛 · 빨래 · 깃발
  BP(g, pg(P), q[0], 5, 1.8, 1.8); g.save(); g.beginPath(); poly(g, P); g.clip(); var x, y, x0 = Math.min(P[0], P[2], P[4]), y0 = Math.min(P[1], P[3], P[5]), x1 = Math.max(P[0], P[2], P[4]), y1 = Math.max(P[1], P[3], P[5]), c = css(m(q[1]), 0.85);
  if (P.length > 6) { x0 = Math.min(x0, P[6]); x1 = Math.max(x1, P[6]); y0 = Math.min(y0, P[7]); y1 = Math.max(y1, P[7]); }
  if (q[2] === 'f') for (y = y0, x = 0; y < y1; y += 17, x++) for (var X = x0 + (x % 2) * 11; X < x1; X += 22) { for (var k = 0; k < 5; k++) dot(g, X + Math.cos(k * 1.257) * 3.4, y + Math.sin(k * 1.257) * 3.4, 2.4, c); dot(g, X, y, 1.7, css(m('#ffd257'))); }
  else if (q[2] === 's') for (x = x0 - 60; x < x1 + 60; x += 13) line(g, [x, y0 - 6, x + 26, y1 + 6], c, 3);
  else if (q[2] === 'c') { for (x = x0; x < x1; x += 14) line(g, [x, y0, x, y1], c, 3); for (y = y0; y < y1; y += 14) line(g, [x0, y, x1, y], c, 3); }
  else for (y = y0 + 4, x = 0; y < y1; y += 12, x++) for (X = x0 + (x % 2) * 7; X < x1; X += 14) dot(g, X, y, 2.6, c);
  g.restore(); var n = P.length; g.save(); g.setLineDash([5, 4.4]); var mx = 0, my = 0, i; for (i = 0; i < n; i += 2) { mx += P[i] / (n / 2); my += P[i + 1] / (n / 2); } g.beginPath(); for (i = 0; i < n; i += 2) g[i ? 'lineTo' : 'moveTo'](P[i] * 0.93 + mx * 0.07, P[i + 1] * 0.93 + my * 0.07); g.closePath(); g.lineWidth = 1.5; g.strokeStyle = css(m('#fffbe8')); g.stroke(); g.restore();      // 바느질 자국
}
function wyrmP(g, W, H, pose, on) {
  var gy = 302, die = pose === 'die', free = !on.is && !die, a = die ? 0 : pA(pose), cast = pose === 'cast', i;
  g.translate(20, H - 312); if (die) { g.translate(0, gy); g.scale(1, 0.84); g.translate(0, -gy); }
  var sp = sweep([[52, 178, 12], [84, 134, 13], [132, 104, 14], [184, 102, 14], [226, 126, 14]], 8);
  if (free) {      // 기운 날개: 뒤쪽 한 짝은 오른쪽으로
    var w2 = [250, 26]; bone(g, 226, 128, w2[0], w2[1], 11, BW.B); patch(g, [w2[0], w2[1], 330, 12, 326, 58], QUILT[4]); patch(g, [w2[0], w2[1], 326, 58, 232, 122], QUILT[3]); bone(g, w2[0], w2[1], 330, 12, 7, BW.B); bone(g, w2[0], w2[1], 326, 58, 7, BW.B);
  }
  // 뒤쪽 갈비뼈와 뒷다리
  bone(g, 236, 142, 278, 206, 15, BW.d); bone(g, 278, 206, 276, 270, 13, BW.d); BP(g, bl([262, 300, 264, 280, 282, 272, 300, 284, 312, 301]), BW.d, 3, 1.2, 1.8);
  for (i = 0; i < 6; i++) { var b0 = sp[Math.round(5 + i * 4.6)]; (function (b, i) { BP(g, function (g) { g.moveTo(b[0] + 2, b[1] + 6); g.quadraticCurveTo(b[0] + 26, 180, b[0] + 12, 252); g.quadraticCurveTo(b[0] + 14, 180, b[0] - 5, b[1] + 8); g.closePath(); }, '#7d6f58', 2, 0, 1.5); })(b0, i); }
  // 마을: 돌바닥 위의 집 넷과 나무 하나
  BP(g, bl([54, 304, 60, 272, 96, 262, 160, 260, 220, 264, 246, 276, 250, 304]), BW.stone2, 6, 2, 1.8);
  BP(g, function (g) { g.moveTo(198, 268); g.lineTo(201, 236); g.lineTo(207, 236); g.lineTo(210, 268); g.closePath(); }, '#6a4a3a', 2, 0.8, 1.4); BP(g, bl([184, 240, 186, 218, 203, 206, 221, 218, 224, 238, 204, 248]), '#5f9460', 5, 1.8, 1.7);
  house(g, 92, 270, 34, 34, '#c9a37c', '#a5544c', { win: [[0, 0.5]] }); house(g, 172, 270, 36, 46, '#b9b3a4', '#5b6f94', { win: [[-0.2, 0.68], [0.22, 0.34]] }); house(g, 131, 274, 40, 36, '#e0c69c', '#3f6f78', { win: [[-0.22, 0.46], [0.24, 0.46]] });
  // 왼쪽 뒷다리와 골반
  BP(g, bl([40, 186, 46, 158, 72, 146, 92, 156, 90, 182, 68, 198]), BW.B, 5, 2, 1.9);
  // 앞쪽 갈비뼈: 마을을 품은 새장
  for (i = 0; i < 6; i++) (function (b, i) { var L = [214, 236, 244, 242, 232, 214][i]; BP(g, function (g) { g.moveTo(b[0] - 7, b[1] + 4); g.quadraticCurveTo(b[0] - 32, (b[1] + L) / 2 + 4, b[0] - 7, L); g.quadraticCurveTo(b[0] - 17, (b[1] + L) / 2 + 4, b[0] + 6, b[1] + 6); g.closePath(); }, BW.b, 3, 1.6, 1.7); })(sp[Math.round(4 + i * 4.8)], i);
  // 꼬리: 마을 앞을 감싸 온다
  var tl = sweep([[58, 180, 12], [30, 214, 11], [17, 254, 12], [38, 288, 12], [86, 295, 11], [130, 291, 10], [168, 293, 7]], 9);
  beads(tl, 1.5).forEach(function (q, i) { xf(g, q[0], q[1], q[3], 1, function (g) { var r = q[2]; BP(g, pg([-4, r * 0.6, 4, r * 0.6, 0, r * 1.6 + 2]), BW.B, 1.4, 0.8, 1.4); BP(g, function (g) { RR(g, -r * 0.8, -r * 0.92, r * 1.6, r * 1.84, r * 0.6); }, i % 2 ? BW.B : BW.b, 2.8, 1.4, 1.7); }); });
  BP(g, pg([168, 285, 198, 290, 170, 302]), BW.d, 2, 1, 1.6);
  bone(g, 64, 172, 46, 226, 17); bone(g, 46, 226, 68, 276, 14); BP(g, bl([44, 304, 48, 284, 66, 274, 84, 282, 98, 303]), BW.b, 4, 1.8, 1.8); [58, 72, 86].forEach(function (x) { BP(g, pg([x - 3, 297, x + 6, 296, x + 9, 306]), BW.d, 1.4, 0.8, 1.3); });
  // 등뼈
  sp.forEach(function (q, i) { if (i % 3 !== 1) return; xf(g, q[0], q[1], q[3], 1, function (g) { BP(g, function (g) { RR(g, -9.6, -11, 19.2, 23, 6); }, BW.b, 3.4, 1.6, 1.8); }); });
  // 등 위의 다리: 돌판 · 난간 · 가로등
  var dk = sweep([[34, 172, 7], [76, 122, 7], [130, 86, 7], [186, 84, 7], [236, 108, 7]], 8);
  BP(g, tubeP(dk), BW.stone, 3.4, 1.8, 1.8); dk.forEach(function (q, i) { if (i % 3) return; var u = off(q, -1), v = off(q, 1); line(g, [u[0], u[1], v[0], v[1]], css(sh2(m(BW.stone))), 1.6); });
  [[60, 152, 0], [150, 101, 1], [204, 104, 2]].forEach(function (q) { BP(g, bl([q[0] - 13, q[1] + 4, q[0] - 8, q[1] - 8, q[0] + 7, q[1] - 7, q[0] + 13, q[1] + 5, q[0] + 2, q[1] + 13]), q[2] % 2 ? BW.stone2 : BW.stone, 3, 1.6, 1.7); });
  var tp = dk.map(function (q) { var u = off(q, -4.1); return [u[0], u[1]]; }), md = dk.map(function (q) { var u = off(q, -2.7); return [u[0], u[1]]; });
  function rail(L, w) { [[ink(m(BW.rail)), w + 2.4], [m(BW.rail), w]].forEach(function (c) { [[2, 21], [24, 31]].forEach(function (r) { line(g, [].concat.apply([], L.slice(r[0], r[1])), css(c[0]), c[1]); }); }); }
  rail(md, 1.8); dk.forEach(function (q, i) { if (i % 3 !== 2 || i > 30) return; var u = off(q, -0.9), v = off(q, i === 23 ? -3 : -4.6); line(g, [u[0], u[1], v[0], v[1]], css(ink(m(BW.rail))), 6); line(g, [u[0], u[1], v[0], v[1]], css(m(BW.rail)), 3.6); }); rail(tp, 3);
  [[8, 1], [17, 1]].forEach(function (q) { var u = off(dk[q[0]], -1); part(g, function (g) { RR(g, u[0] - 2, u[1] - 48, 4, 48, 1.4); }, BW.rail, { sd: 1, hl: 0.8, ln: 1.6 }); BP(g, pg([u[0] - 8, u[1] - 48, u[0] + 8, u[1] - 48, u[0] + 4, u[1] - 55, u[0] - 4, u[1] - 55]), BW.rail, 1.4, 1, 1.5); BP(g, circ(u[0], u[1] - 43, 6), BW.win, 1.4, 1, 1.5); });
  // 어깨: 부러진 날개뼈 두 도막 (걷히면 여기에 날개를 기워 단다)
  if (!free) { bone(g, 222, 118, 206, 72, 12, BW.B); BP(g, pg([199, 74, 205, 58, 208, 66, 214, 56, 214, 72]), BW.b, 1.6, 1, 1.6); }
  // 목
  var hx = 262 + a * 12 + (die ? 6 : 0), hy = die ? 268 : 104 + (a > 0 ? 22 : a < 0 ? -8 : cast ? -16 : 0), nk = sweep(die ? [[226, 128, 14], [254, 170, 14], [256, 224, 13], [250, 262, 12]] : [[222, 128, 15], [238, 140, 14], [250, 130, 13], [hx - 22, hy + 14, 12]], 5);
  nk.forEach(function (q, i) { if (i % 3 !== 1 && i !== nk.length - 1) return; xf(g, q[0], q[1], q[3], 1, function (g) { BP(g, pg([-4, -9, 4, -9, -1, -21]), BW.B, 1.4, 0.8, 1.5); BP(g, function (g) { RR(g, -9.4, -11.4, 18.8, 23, 6); }, BW.b, 3.4, 1.6, 1.8); }); });
  on(190, 70, 2.2);
  // 앞다리: 마을 옆을 짚은 손
  bone(g, 226, 138, 256, 200, 18); bone(g, 256, 200, 236, 270, 15); BP(g, bl([216, 304, 218, 284, 234, 270, 254, 278, 272, 303]), BW.b, 4, 1.8, 1.9); [230, 245, 259].forEach(function (x) { BP(g, pg([x - 3, 296, x + 7, 295, x + 11, 306]), BW.d, 1.4, 0.8, 1.3); });
  BP(g, bl([208, 142, 212, 120, 230, 114, 246, 126, 244, 146, 226, 156]), BW.b, 5, 2.2, 1.9);
  if (free) {      // 앞쪽 날개: 왼쪽으로 활짝
    var R = [214, 124], E1 = [206, 66], T1 = [18, 22], T2 = [14, 92], T3 = [70, 136];
    patch(g, [E1[0], E1[1], T1[0], T1[1], T2[0], T2[1]], QUILT[0]); patch(g, [E1[0], E1[1], T2[0], T2[1], T3[0], T3[1]], QUILT[1]); patch(g, [E1[0], E1[1], T3[0], T3[1], R[0] - 20, R[1] + 4, R[0], R[1]], QUILT[2]);
    bone(g, E1[0], E1[1], T1[0], T1[1], 9); bone(g, E1[0], E1[1], T2[0], T2[1], 8); bone(g, E1[0], E1[1], T3[0], T3[1], 8); bone(g, R[0], R[1], E1[0], E1[1], 14); BP(g, circ(E1[0], E1[1], 9), BW.b, 3, 1.6, 1.8);
  }
  xf(g, hx + 6, hy, die ? 0.1 : a > 0 ? 0.24 : a < 0 ? -0.2 : cast ? -0.24 : 0.1, 1.06, function (g) { wyrmSkull(g, pose, a > 0 || cast, { shut: die || free && !pose }); });
}
boss('bonewyrm', { side: 14, up: 44, bust: [222, 36, 0.72], draw: wyrmP,
  glow: function (g, W, H, pose, on) { halo(g, 158, H - 80, 116, '#ffc261', pose === 'cast' ? 0.62 : 0.5); halo(g, 190, H - 160, 150, '#9b8bff', 0.2); },
  lite: function (g, W, H, pose, on) { var c = pose === 'cast' || pose === 'die'; halo(g, 154, H - 62, c ? 66 : 50, '#ffca66', c ? 0.55 : 0.4); if (pose !== 'die') [[96, 84], [151, 46]].forEach(function (p) { halo(g, p[0], H - 312 + p[1] - 8, 24, '#ffd37a', 0.5); }); if (pose === 'cast') { halo(g, 338, H - 200, 34, '#ffdf9a', 0.75); } }
});

// ── 서리용 고드름 (glacia 4×2): 선 채로 얼어붙은 산만 한 파도를 등으로 버틴다. 파도 속에는 배가, 등 위에는 항구가 그대로 있다. 떨어서 윤곽이 두 겹이다
var GL = { a: '#4d8fca', A: '#2a5c96', h: '#83bde6', b: '#e2f2f8', ice: '#a9def2', ice2: '#64b4da', ice3: '#3a86b6', foam: '#f6fcfe', horn: '#d6f3fb', red: '#d95a52', wood: '#8a5b46' };
function lighthouse(g, x, y, lit) {      // 바닥 (x, y)
  BP(g, pg([x - 12, y, x - 8.4, y - 46, x + 8.4, y - 46, x + 12, y]), '#f7f4ec', 4, 1.2, 1.7); [[-11, -11.9, -6, 0], [-9.9, -10.9, -28, -17]].forEach(function (q, i) { BP(g, pg(i ? [x - 9.8, y - 28, x + 9.8, y - 28, x + 10.8, y - 16, x - 10.8, y - 16] : [x - 8.4, y - 46, x + 8.4, y - 46, x + 9, y - 38, x - 9, y - 38]), GL.red, 3, 1, 1.3); });
  BP(g, function (g) { RR(g, x - 12, y - 51, 24, 6, 2); }, '#50637c', 1.6, 1, 1.6); BP(g, function (g) { g.rect(x - 7, y - 64, 14, 13); }, lit === 0 ? '#9fb6c4' : '#ffd977', 1.6, 1, 1.6); line(g, [x, y - 64, x, y - 51], css(ink(m('#a5702c'))), 1.3); BP(g, function (g) { g.moveTo(x - 10, y - 63); g.quadraticCurveTo(x, y - 82, x + 10, y - 63); g.closePath(); }, GL.red, 2, 1.2, 1.6); BP(g, circ(x, y - 75, 2.4), '#50637c', 0.6, 0.6, 1.2);
}
function boat(g, x, y, r, s) {
  xf(g, x, y, r, s, function (g) {
    cord(g, [2, -14, 2, -74], 3.4, GL.wood); BP(g, function (g) { g.moveTo(6, -70); g.quadraticCurveTo(38, -52, 34, -22); g.lineTo(6, -20); g.closePath(); }, '#f1e6cc', 4, 1.4, 1.7); BP(g, pg([2, -74, -16, -69, 2, -63]), GL.red, 1.4, 1, 1.4);
    BP(g, function (g) { RR(g, -30, -28, 22, 16, 2); }, '#f1e6cc', 2.6, 1, 1.6); BP(g, function (g) { RR(g, -33, -32, 28, 6, 2); }, '#4c7d8c', 1.4, 1, 1.5); part(g, circ(-19, -20, 4), '#4c7d8c', { sd: 1, hl: 0.8, ln: 1.3 });
    BP(g, function (g) { g.moveTo(-46, -14); g.lineTo(46, -16); g.quadraticCurveTo(42, 12, 26, 16); g.lineTo(-28, 16); g.quadraticCurveTo(-42, 10, -46, -14); g.closePath(); }, GL.red, 6, 1.8, 1.9); BP(g, pg([-46.6, -15, 47, -17, 45, -7, -44, -5]), '#f7f4ec', 2, 1, 1.5);
  });
}
function waveP(g) {      // 얼어붙은 파도
  BP(g, function (g) { g.moveTo(10, 303); g.quadraticCurveTo(0, 200, 28, 122); g.quadraticCurveTo(56, 40, 134, 18); g.quadraticCurveTo(196, 4, 236, 38); g.quadraticCurveTo(256, 58, 252, 88); g.quadraticCurveTo(236, 66, 206, 70); g.quadraticCurveTo(170, 76, 162, 118); g.quadraticCurveTo(160, 190, 236, 240); g.lineTo(250, 303); g.closePath(); }, GL.ice2, 11, 3, 2);
  BP(g, function (g) { g.moveTo(60, 300); g.quadraticCurveTo(48, 180, 92, 104); g.quadraticCurveTo(124, 54, 206, 58); g.quadraticCurveTo(162, 74, 156, 122); g.quadraticCurveTo(154, 190, 224, 240); g.lineTo(230, 300); g.closePath(); }, GL.ice3, 8, 0, 1.5);
  [[24, 280, 18, 190, 48, 118, 100, 56], [40, 290, 34, 206, 64, 128, 116, 70]].forEach(function (c) { g.beginPath(); g.moveTo(c[0], c[1]); g.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]); g.lineWidth = 3; g.strokeStyle = css(m('#c8ecf8')); g.stroke(); });
  [[82, 280, 74, 200, 108, 132], [104, 270, 100, 200, 124, 150], [196, 262, 158, 226, 140, 176]].forEach(function (c) { curve(g, c[0], c[1], c[2], c[3], c[4], c[5], css(m(GL.ice2)), 3); });
}
function foamP(g) {      // 물마루의 거품도 그대로 얼어 갈고리가 되었다. 튄 물방울은 공중에 멎었다
  function claw(x, y, s, r) { xf(g, x, y, r, s, function (g) { BP(g, function (g) { g.moveTo(-12, -8); g.quadraticCurveTo(-13, 14, -2, 26); g.quadraticCurveTo(4, 32, -5, 42); g.quadraticCurveTo(16, 36, 13, 18); g.quadraticCurveTo(10, 6, 13, -8); g.closePath(); }, GL.foam, 4, 0, 1.8); curve(g, -4, 0, -4, 14, 4, 24, css(m(GL.ice)), 2.2); }); }
  [[104, 52, 0.7, 0.5], [132, 44, 0.84, 0.34], [162, 40, 1, 0.2], [194, 42, 1.14, 0.06], [226, 54, 1.24, -0.1]].forEach(function (q) { claw(q[0], q[1], q[2], q[3]); });
  BP(g, bl([72, 80, 78, 54, 100, 32, 128, 22, 148, 9, 172, 8, 192, 3, 214, 12, 234, 22, 250, 40, 252, 62, 236, 60, 224, 46, 206, 50, 192, 38, 174, 46, 158, 36, 142, 48, 124, 42, 110, 58, 94, 56, 86, 72]), GL.foam, 5, 0, 1.9);
  [[108, 40], [140, 25], [174, 20], [210, 25], [236, 42]].forEach(function (q) { curve(g, q[0] - 8, q[1] + 6, q[0], q[1] - 4, q[0] + 9, q[1] + 6, css(m(GL.ice)), 2.2); });
  [[52, 46, 7], [34, 72, 5], [76, 26, 5.4], [22, 98, 4], [104, 10, 4.4]].forEach(function (q) { BP(g, circ(q[0], q[1], q[2]), GL.horn, q[2] * 0.3, 1, 1.6); });
}
function frostHead(g, pose, free, shut, sp) {      // 머리 가운데 (0,0) · 폭 100
  [[-22, -26, -0.62, 1], [-8, -34, -0.3, 1.22], [18, -34, 0.16, 0.9]].forEach(function (q) { xf(g, q[0], q[1], q[2], q[3], function (g) { BP(g, pg([-8, 6, -9, -18, -1, -42, 7, -20, 8, 6]), GL.horn, 3.4, 1.6, 1.8); line(g, [-1, -38, -0.6, 2], css(m(GL.ice2)), 1.5); }); });      // 얼음 뿔
  BP(g, function (g) { g.moveTo(-30, -14); g.quadraticCurveTo(-60, -34, -72, -20); g.quadraticCurveTo(-60, -16, -62, -6); g.quadraticCurveTo(-74, -2, -70, 10); g.quadraticCurveTo(-54, 6, -50, 14); g.quadraticCurveTo(-40, 16, -30, 6); g.closePath(); }, GL.h, 3.4, 1.6, 1.8); curve(g, -32, -8, -46, -16, -64, -18, css(m(GL.A)), 1.5); curve(g, -32, 0, -48, 0, -62, 6, css(m(GL.A)), 1.5);
  BP(g, bl([-42, 0, -38, -32, -8, -42, 26, -38, 46, -18, 62, -2, 60, 18, 40, 32, 4, 36, -28, 28]), GL.a, 8, 2.6, 2, function (g) { E(g, -14, -28, 10, 3.6, -0.4); });
  BP(g, bl([-22, 14, 6, 4, 40, 2, 60, 2, 61, 18, 42, 33, 6, 36, -20, 28]), GL.b, 5, 1.2, 1.6);
  [[50, -3], [38, -5]].forEach(function (p) { part(g, el(p[0], p[1], 2.6, 1.8, 0.4), GL.A, { flat: 1, ln: 0 }); });
  if (sp) { BP(g, bl([8, 14, 34, 8, 56, 10, 54, 28, 34, 40, 12, 32]), '#1d3a5e', 0, 0, 1.8); [[16, 13], [28, 11], [40, 10], [50, 11]].forEach(function (t) { BP(g, pg([t[0] - 4, t[1], t[0] + 4, t[1], t[0], t[1] + 9]), '#ffffff', 1, 0, 1.2); }); }
  else if (free || shut) curve(g, 12, 18, 32, 32, 54, 14, css(ink(m(GL.A))), 2.4);
  else { BP(g, function (g) { RR(g, 6, 12, 48, 14, 5); }, '#ffffff', 1.6, 0, 1.8); [14, 22, 30, 38, 46].forEach(function (x, i) { line(g, [x, 12.6, x, 25.4], css(ink(m(GL.A))), 1.3); }); line(g, [6.6, 19.6, 12, 17.6, 18, 20.4, 25, 17.6, 32, 20.4, 39, 17.6, 46, 20.4, 53.4, 18], css(ink(m(GL.A))), 1.6); }      // 딱딱 부딪는 이
  if (!free) [[0, 34, 20], [12, 36, 28], [24, 35, 18], [36, 32, 13]].forEach(function (q) { BP(g, pg([q[0] - 5, q[1] - 3, q[0] + 5, q[1] - 3, q[0], q[1] + q[2]]), GL.horn, 1.8, 1, 1.5); });      // 턱의 고드름
  [[-6, -13, 13], [25, -15, 11]].forEach(function (e, i) {
    if (pose === 'hit' || free || shut) { curve(g, e[0] - e[2] * 0.8, e[1] + 2, e[0], e[1] + (pose === 'hit' ? -9 : 11), e[0] + e[2] * 0.8, e[1] + 2, css(ink(m(GL.A))), 2.8); return; }
    BP(g, el(e[0], e[1], e[2], e[2] * 1.08), '#fdfefe', 2, 0, 1.7); dot(g, e[0] + 2.6, e[1] + 1, e[2] * 0.6, css(m('#1f3f6e'))); dot(g, e[0] + 3.4, e[1] + 3, e[2] * 0.36, css(m('#5fb0e6'))); dot(g, e[0] - 0.4, e[1] - 3.4, 3.2, '#ffffff'); dot(g, e[0] + 5.6, e[1] + 4.4, 1.6, '#ffffff');
    BP(g, el(e[0] - 3 + i * 4, e[1] + e[2] * 1.02, 5.4, 3.4), '#d3f1ff', 0.8, 0.8, 1.2);      // 얼어붙은 눈물
    line(g, i ? [e[0] - 7, e[1] - 18, e[0] + 9, e[1] - 11] : [e[0] - 11, e[1] - 11, e[0] + 7, e[1] - 18], css(ink(m(GL.A))), 3.2);      // 걱정 눈썹
  });
  if (free) { g.fillStyle = css(rgb('#ff9fb0'), 0.55); g.beginPath(); E(g, -10, 8, 7, 4); g.fill(); g.beginPath(); E(g, 40, 2, 6, 3.6); g.fill(); }
}
function frostDragon(g, pose, free, on, lite) {
  var die = pose === 'die', a = die ? 0 : pA(pose), cast = pose === 'cast', dy = die ? 20 : 0;
  var bd = sweep([[24, 286, 4], [58, 291, 10], [92, 276, 20], [134, 244 + dy, 34], [190, 224 + dy, 42], [240, 218 + dy, 40], [268, 196 + dy * 1.6, 31]], 8);
  // 뒤쪽 다리
  BP(g, bl([244, 300, 246, 268, 262, 244, 284, 256, 290, 280, 306, 290, 312, 303]), GL.A, 5, 1.6, 1.9);
  BP(g, tubeP(bd), GL.a, 11, 3, 2); BP(g, tubeP(bd, 0.42, 1), GL.b, 4, 1.4, 1.5); bd.forEach(function (q, i) { if (i % 3 || i < 6) return; var u = off(q, 0.42), v = off(q, 1); line(g, [u[0], u[1], v[0], v[1]], css(sh1(m(GL.b))), 1.6); });
  for (var i = 9; i < 46; i += 4) (function (q) { var u = off(q, 0.02), w = q[2] * 0.2; curve(g, u[0] - w, u[1] - w * 0.2, u[0], u[1] + w, u[0] + w, u[1] - w * 0.2, css(sh2(m(GL.a))), 1.8); u = off(q, -0.42); curve(g, u[0] - w + 8, u[1] - w * 0.2, u[0] + 8, u[1] + w, u[0] + w + 8, u[1] - w * 0.2, css(sh2(m(GL.a))), 1.8); })(bd[i]);
  // 뒷다리
  BP(g, bl([72, 300, 70, 262, 98, 236, 130, 244, 142, 274, 136, 296, 104, 304]), GL.a, 7, 2.4, 2); BP(g, bl([82, 303, 86, 288, 112, 282, 146, 288, 152, 303]), GL.a, 4, 1.8, 1.9); [106, 122, 138].forEach(function (x) { BP(g, pg([x - 4, 296, x + 6, 295, x + 10, 306]), GL.horn, 1.4, 0.8, 1.4); });
  // 등 위의 항구: 얼음 부두 · 등대 · 창고 · 말뚝
  if (on !== 0) {
    g.save(); g.translate(0, dy); BP(g, bl([84, 246, 90, 218, 118, 200, 160, 186, 206, 180, 230, 188, 222, 200, 176, 206, 130, 222, 104, 250]), GL.foam, 5, 0, 1.9); BP(g, pg([102, 246, 108, 224, 114, 252, 118, 222, 130, 218, 136, 246, 142, 214, 160, 208, 164, 230, 172, 204]), GL.horn, 2, 1, 1.6);
    BP(g, function (g) { g.rect(160, 158, 40, 30); }, '#b98a68', 4, 1.2, 1.7); BP(g, pg([153, 160, 180, 138, 207, 160]), '#4c7d8c', 3, 1.6, 1.8); BP(g, pg([156, 157, 180, 137, 203, 157, 194, 155, 186, 160, 180, 153, 172, 159, 166, 154]), GL.foam, 1.4, 0, 1.4); BP(g, function (g) { RR(g, 172, 168, 14, 20, 2); }, '#6b4636', 1.4, 0.8, 1.5);
    lighthouse(g, 134, 212, free || die ? 1 : 1); [[108, 226], [216, 188]].forEach(function (p) { BP(g, function (g) { RR(g, p[0] - 4, p[1] - 20, 8, 22, 2); }, GL.wood, 1.6, 1, 1.6); BP(g, el(p[0], p[1] - 20, 5.4, 3), GL.foam, 1, 0, 1.3); }); curve(g, 108, 212, 116, 224, 124, 208, css(ink(m(GL.wood))), 2.4); curve(g, 200, 182, 208, 186, 216, 174, css(ink(m(GL.wood))), 2.4); g.restore();
  }
  // 목과 머리
  var hx = 296 + a * 12 + (die ? 8 : 0), hy = die ? 262 : 128 + (a > 0 ? 24 : a < 0 ? -4 : cast ? -14 : 0), nk = sweep(die ? [[256, 230, 36], [278, 250, 30], [284, 262, 26]] : [[250, 210, 38], [282, 186, 30], [292 + a * 6, 160 + (hy - 128) * 0.6, 26], [hx - 8, hy + 6, 26]], 7);
  BP(g, tubeP(nk), GL.a, 7, 0, 1.9); BP(g, tubeP(nk, -1, -0.3), GL.b, 3, 0, 1.4); BP(g, bl([222, 216 + dy, 226, 186 + dy, 252, 172 + dy, 280, 184 + dy, 286, 214 + dy, 262, 246 + dy, 232, 242 + dy]), GL.a, 9, 2.6, 0.01);
  // 가슴의 배 비늘과 앞다리
  BP(g, bl([228, 300, 224, 262, 232, 224, 256, 214, 276, 232, 274, 268, 268, 300]), GL.a, 7, 2.4, 2); BP(g, bl([216, 304, 220, 288, 244, 280, 274, 286, 288, 304]), GL.a, 4, 1.8, 1.9); [242, 258, 273].forEach(function (x) { BP(g, pg([x - 4, 296, x + 6, 295, x + 10, 306]), GL.horn, 1.4, 0.8, 1.4); });
  if (on) on(232, 176, 2.2);
  xf(g, hx, hy, die ? 0.12 : a > 0 ? 0.2 : a < 0 ? -0.16 : cast ? -0.14 : 0.04, 1.02, function (g) { frostHead(g, pose, free, die, a > 0 || cast); });
}
boss('glacia', { side: 14, up: 44, bust: [232, 60, 0.74],
  draw: function (g, W, H, pose, on) {
    var die = pose === 'die', free = !on.is && !die; g.translate(0, H - 312);
    if (free || die) {      // 파도가 풀렸다: 발치의 물과 등 뒤에 댄 배
      BP(g, bl([14, 304, 24, 282, 70, 276, 120, 284, 190, 276, 260, 284, 330, 278, 352, 304]), GL.ice2, 5, 2, 1.8); boat(g, 72, 214 + (die ? 18 : 0), -0.05, 1.06); BP(g, bl([18, 262, 40, 236, 66, 240, 92, 230, 116, 240, 124, 272, 70, 290, 24, 286]), GL.ice2, 5, 2, 1.8); curve(g, 28, 258, 52, 240, 74, 252, css(m(GL.foam)), 3.4); curve(g, 72, 252, 94, 236, 114, 250, css(m(GL.foam)), 3.4);
    } else { waveP(g); boat(g, 76, 142, -0.42, 0.98); BP(g, bl([20, 214, 26, 172, 58, 160, 84, 170, 116, 148, 138, 160, 128, 200, 92, 236, 40, 250]), GL.ice, 8, 2.4, 1.8); line(g, [40, 236, 48, 198, 78, 184, 96, 196], css(m(GL.foam)), 2.6); line(g, [104, 164, 112, 186, 102, 206], css(m(GL.foam)), 2.2); foamP(g); }
    frostDragon(g, pose, free, on);
  },
  glow: function (g, W, H, pose, on) { halo(g, 190, H - 150, 170, '#a6e4ff', pose === 'cast' ? 0.55 : 0.36); if (on.is) [-9, 9].forEach(function (d) { g.save(); g.globalAlpha = 0.5; g.translate(d, H - 312 - 2); frostDragon(g, pose, false, 0); g.restore(); }); },
  lite: function (g, W, H, pose, on) {
    var y = H - 312, a = pA(pose), die = pose === 'die'; halo(g, 134, y + 154 + (die ? 20 : 0), pose === 'cast' ? 40 : 28, '#ffdf86', 0.7);
    if (on.is) { var hx = 296 + a * 12, hy = y + 128 + (a > 0 ? 24 : pose === 'cast' ? -14 : 0); [[58, -40, 68, -28, 66, -14], [66, 30, 74, 42, 68, 56], [-46, -56, -56, -48, -60, -38]].forEach(function (l) { curve(g, hx + l[0], hy + l[1], hx + l[2], hy + l[3], hx + l[4], hy + l[5], css(rgb('#eafaff'), 0.95), 2.6); }); [[206, 236, 214, 246, 206, 256], [72, 254, 64, 262, 72, 272]].forEach(function (l) { curve(g, l[0], y + l[1], l[2], y + l[3], l[4], y + l[5], css(rgb('#eafaff'), 0.9), 2.4); }); }
    if (pose === 'cast') { halo(g, 344, y + 136, 42, '#e6faff', 0.95); [[330, 120], [352, 150], [340, 160]].forEach(function (p) { shine(g, p[0], y + p[1], 9, '#ffffff'); }); }
  }
});

// ── 불꽃용 아궁이 (ignar 4×2): 해를 삼키고 못 뱉는다. 배의 비늘 틈마다 햇빛이 샌다. 볼은 터질 것 같고 입은 꼭 다물었다
var IG = { a: '#c8402f', A: '#7d1f28', h: '#e8674a', b: '#f3cf8e', sun: '#ffd23e', core: '#fffbe0', br: '#a5563f', horn: '#4a3a44' };
function puff(g, x, y, r, c) { BP(g, bl([x - r, y + r * 0.4, x - r * 0.9, y - r * 0.5, x - r * 0.1, y - r, x + r * 0.8, y - r * 0.6, x + r, y + r * 0.3, x + r * 0.3, y + r * 0.8, x - r * 0.4, y + r * 0.8]), c || '#d9d2cf', r * 0.3, r * 0.1, 1.7); }
function chimney(g, x, y, r, s, smoke) {      // 뿔이 곧 굴뚝이다
  xf(g, x, y, r, s, function (g) { if (smoke) { puff(g, 12, -70, 11); puff(g, 1, -52, 8); } BP(g, pg([-10, 8, -8, -32, 8, -32, 10, 8]), IG.br, 4, 1.4, 1.8); [[-9, -8, 9, -8], [-8.6, -20, 8.6, -20], [0, -8, 0, 4], [-3, -20, -3, -8], [3, -31, 3, -20]].forEach(function (l) { line(g, l, css(sh2(m(IG.br))), 1.4); }); BP(g, function (g) { RR(g, -12, -40, 24, 9, 2.4); }, '#6a4048', 2, 1.2, 1.7); });
}
// 전투 전용 다섯 장. 자세를 구울 때마다 두 손, 볼, 날개, 굴뚝을 각자의 관절에서 옮긴다.
// 불숨은 움켜쥔 배에서 두 볼로. 불비는 작은 날개로 버티며 두 뿔을 위로 세운다.
var ovens = {
  ovenDraw: { belly: 78, cheek: 1.15, hx: 246, hy: 124, tilt: -0.08, wing: 0.12 },
  ovenFull: { belly: 67, cheek: 1.50, hx: 232, hy: 127, tilt: -0.16, wing: 0.25 },
  ovenJaw:  { belly: 63, cheek: 1.03, hx: 279, hy: 156, tilt: 0.08, wing: -0.08, jaw: 1 },
  ovenWing: { belly: 85, cheek: 0.86, hx: 234, hy: 125, tilt: -0.30, wing: 0.54, rain: 1 },
  ovenSky:  { belly: 88, cheek: 0.68, hx: 204, hy: 119, tilt: -0.62, wing: -0.10, rain: 1 }
};
// 4×2칸 원화의 비늘 세 줄. 그림을 체력마다 다시 굽지 않고 중앙에서 양옆으로 난 틈만 덧칠한다.
// 왼쪽을 보는 그림도 본체와 같은 축에 맞춘다. 셋째 줄은 손보다 안쪽에서 끝난다.
DS.oven = { sun: function (g, x, y, w, h, flip) {
  var o = ovens[this.pose], r = (o ? o.belly : 84) / 84;
  g.save();
  g.translate(x + (flip ? w : 0), y + h);
  g.scale(flip ? -0.25 : 0.25, 0.25); g.translate(178, -98); g.scale(r, r);
  g.globalAlpha *= this.heat;
  g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath();
  for (var d = -1; d <= 1; d += 2) {
    g.moveTo(d*15, -17); g.lineTo(d*29, -24); g.lineTo(d*36, -13);
    g.lineTo(d*48, -23); g.lineTo(d*60, -11); g.lineTo(d*67, -20);
    g.moveTo(d*25, 3); g.lineTo(d*36, 11); g.lineTo(d*48, 0); g.lineTo(d*56, 10);
    g.moveTo(d*6, 25); g.lineTo(d*24, 35); g.lineTo(d*36, 25); g.lineTo(d*48, 36);
  }
  g.moveTo(-25, -42); g.lineTo(-12, -33); g.lineTo(0, -44); g.lineTo(12, -33); g.lineTo(24, -42);
  g.strokeStyle = '#ff9e2a'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = '#fffce1'; g.lineWidth = 3.8; g.stroke();
  g.restore();
} };
function ovenHead(g, pose, free, shut, boom) {      // 머리 가운데 (0,0)
  var pf = pose === 'hit' ? 1.16 : free || shut ? 0.62 : boom ? 0.7 : 1;
  var o = ovens[pose];
  if (o) pf = o.cheek;
  if (o && o.rain) {
    // 몸은 뒤로, 굴뚝은 위로. 굴뚝 안쪽에 맺힌 불이 보인다.
    [-1, 1].forEach(function (d) {
      xf(g, d * 31, -35, -o.tilt + d * 0.14, 1.14, function (g) {
        chimney(g, 0, 0, 0, 1, false);
        BP(g, el(0, -40, 11, 4.7), '#ff9b2d', 1, 0.7, 1.3);
        BP(g, el(0, -41, 7.4, 2.8), IG.core, 0, 0, 0.1);
      });
    });
  } else {
    chimney(g, -30, -34, -0.32, 0.96, !free && !shut && !o); chimney(g, 28, -38, 0.2, 0.9, !free && !shut && pose !== 'cast' && !o);
  }
  [[-54, 22, -2.1, 0.8], [-60, 0, -1.66, 1], [-56, -24, -1.2, 1.05], [-42, -42, -0.8, 0.9], [-2, -50, 0, 0.8], [50, -30, 0.95, 0.9], [57, -8, 1.45, 0.9]].forEach(function (q) { xf(g, q[0], q[1], q[2], q[3], function (g) { BP(g, function (g) { g.moveTo(-13, 10); g.quadraticCurveTo(-10, -14, 5, -30); g.quadraticCurveTo(6, -10, 13, 10); g.closePath(); }, '#f0953c', 3.4, 1.8, 1.8); }); });      // 불꽃 갈기
  BP(g, bl([-52, 0, -50, -34, -20, -48, 14, -50, 46, -38, 54, -6, 50, 26, 20, 40, -18, 40, -48, 28]), IG.a, 9, 3, 2, function (g) { E(g, -26, -34, 11, 4, -0.4); });
  // 터질 듯한 두 볼
  [[-38, 16], [50, 12]].forEach(function (q, i) { var R = (i ? 23 : 27) * pf; BP(g, circ(q[0] - (i ? 0 : 6) * pf, q[1], R), pf > 0.8 ? '#f28a52' : IG.h, 7 * pf, 2.6, 1.9, function (g) { E(g, q[0] - 10 * pf, q[1] - 12 * pf, 6 * pf, 3 * pf, -0.5); }); });
  // 용의 주둥이: 콧구멍 두 개가 봉긋하고 아랫니가 삐져나왔다
  whisker(g, -16, 14, '#ffd98a', -0.8, -8); whisker(g, 34, 12, '#ffd98a', 0.8, -8);
  if (o && o.jaw) {
    BP(g, bl([-24, 14, 8, 6, 40, 12, 48, 45, 30, 68, 4, 64, -20, 40]), '#5a1420', 0, 0, 2);
    BP(g, el(17, 46, 21, 14), '#ff7426', 2, 1, 1.3); BP(g, el(17, 47, 13, 9), IG.core, 0, 0, 0.2);
    BP(g, bl([-9, 54, 19, 61, 45, 48, 41, 65, 14, 70, -2, 65]), IG.b, 3, 1, 1.8);
  } else if (boom) { BP(g, bl([-24, 14, 8, 6, 40, 12, 40, 34, 10, 54, -20, 38]), '#5a1420', 0, 0, 1.9); BP(g, el(11, 40, 17, 9), '#ff9a3c', 2, 1, 1.3); }
  else BP(g, bl([-24, 18, 8, 14, 40, 16, 38, 34, 24, 43, -8, 43, -24, 34]), IG.b, 4, 1, 1.8);
  BP(g, bl([-28, 10, -24, -4, -10, -10, 8, -6, 26, -11, 40, -5, 45, 9, 38, 22, 22, 22, 8, 25, -8, 23, -24, 22]), IG.h, 6, 2.2, 1.9, function (g) { E(g, -12, -4, 6, 2.2, -0.3); });
  [[-5, 1], [24, 0]].forEach(function (p) { part(g, el(p[0], p[1], 5, 3.2, p[0] < 0 ? 0.3 : -0.3), '#4a1018', { flat: 1, ln: 1.3 }); });
  if (boom) [[-15, 20], [0, 23], [17, 23], [31, 20]].forEach(function (t) { BP(g, pg([t[0] - 5, t[1], t[0] + 5, t[1], t[0], t[1] + 11]), '#fff8e6', 1, 0, 1.3); });
  else { if (free || shut) { curve(g, -20, 24, 8, 40, 36, 23, css(ink(m(IG.A))), 2.8); if (free) puff(g, 48, 34, 8, '#efeae6'); }
    else line(g, [-21, 27, -14, 23.6, -7, 28.6, 0, 24.4, 8, 29, 16, 24.4, 23, 28.6, 30, 23.6, 36, 26], css(ink(m(IG.A))), 3.2);      // 꼭 다문 입
    [[-13, 27], [28, 27]].forEach(function (t) { BP(g, pg([t[0] - 4.6, t[1] + 2, t[0] + 4.6, t[1] + 2, t[0], t[1] - 9]), '#fff8e6', 1, 0, 1.3); }); }
  [[-17, -23, 11.6], [25, -25, 10.4]].forEach(function (e, i) {
    if (free || shut) { curve(g, e[0] - 9, e[1], e[0], e[1] - 10, e[0] + 9, e[1], css(ink(m(IG.A))), 3); return; }
    if (boom || pose === 'hit') { line(g, i ? [e[0] + 9, e[1] - 8, e[0] - 8, e[1], e[0] + 9, e[1] + 8] : [e[0] - 9, e[1] - 8, e[0] + 8, e[1], e[0] - 9, e[1] + 8], css(ink(m(IG.A))), 3.4); return; }
    BP(g, el(e[0], e[1], e[2], e[2] * 1.1), '#fffdf2', 2, 0, 1.8); dot(g, e[0] + 2, e[1] + 2, e[2] * 0.42, css(m('#3a1a20'))); dot(g, e[0] + 0.6, e[1] - 0.6, 2, '#ffffff'); BP(g, el(e[0] + (i ? 8 : -8), e[1] + 9, 3, 4.2), '#bfe9ff', 0.8, 0.8, 1.1);      // 찔끔 나온 눈물
    line(g, i ? [e[0] - 9, e[1] - 18, e[0] + 9, e[1] - 11] : [e[0] - 11, e[1] - 10, e[0] + 8, e[1] - 18], css(ink(m(IG.A))), 4);
  });
}
boss('ignar', { side: 14, up: 44, bust: [200, 34, 0.66],
  draw: function (g, W, H, pose, on) {
    var die = pose === 'die', free = !on.is && !die, a = die ? 0 : pA(pose), cast = pose === 'cast', lit = !free && !die, cx = 168, cy = 212, R = lit ? 84 : 70, i; g.translate(4, H - 312); if (die) { cy = 214; }
    var o = ovens[pose];
    if (o) R = o.belly;
    // 날개 (몸에 견주어 너무 작다)
    var wings = o && o.rain ? [[96, 131, -1, 1.08], [241, 131, 1, 1.05]] : [[96, 150, -1, 1], [236, 150, 1, 0.8]];
    wings.forEach(function (q) { xf(g, q[0], q[1], die ? 0.5 * q[2] : o ? -o.wing * q[2] : a * -0.1, q[3], function (g) { g.scale(q[2], 1); BP(g, function (g) { g.moveTo(-6, 14); g.quadraticCurveTo(10, -40, 52, -74); g.quadraticCurveTo(56, -52, 74, -50); g.quadraticCurveTo(66, -34, 80, -20); g.quadraticCurveTo(62, -14, 64, 6); g.quadraticCurveTo(40, 2, 30, 24); g.closePath(); }, '#e58a3e', 7, 2.4, 2); [[52, -74], [74, -50], [80, -20], [64, 6]].forEach(function (p, i) { if (i) curve(g, 2, 6, p[0] * 0.5, p[1] * 0.7 - 8, p[0], p[1], css(ink(m(IG.A))), 2); }); cord(g, [-4, 12, 14, -30, 52, -74], 6, IG.A); }); });
    // 꼬리: 끝에 불씨
    var tl = sweep([[112, 270, 28], [66, 280, 21], [30, 264, 15], [24, 228, 10], [44, 202, 5]], 8); BP(g, tubeP(tl), IG.a, 7, 2.4, 2); beads(tl, 1.7).forEach(function (q, i) { var u = off(q, 0.96), v = off(q, 1.7); if (i) xf(g, u[0], u[1], q[3], 1, function (g) { var k = q[2] * 0.55; BP(g, pg([-k, -2, k, -2, 0, k * 1.6]), '#e58a3e', 1.6, 1, 1.5); }); });
    BP(g, function (g) { g.moveTo(42, 214); g.quadraticCurveTo(20, 196, 36, 172); g.quadraticCurveTo(38, 184, 46, 180); g.quadraticCurveTo(42, 162, 58, 148); g.quadraticCurveTo(58, 168, 68, 176); g.quadraticCurveTo(78, 200, 42, 214); g.closePath(); }, '#ff9a3c', 5, 1.6, 1.9); BP(g, bl([44, 206, 40, 192, 52, 178, 60, 192, 56, 206]), IG.sun, 1.6, 0.8, 0.01);
    // 등의 가시
    [[84, 176, -0.9], [92, 146, -0.62], [112, 120, -0.36]].forEach(function (q) { xf(g, q[0], q[1], q[2], 1, function (g) { BP(g, pg([-13, 6, 13, 6, 0, -26]), '#e58a3e', 3, 1.6, 1.8); }); });
    // 몸
    BP(g, bl([cx - R - 14, cy + 20, cx - R - 6, cy - 50, cx - 50, cy - 102, cx + 14, cy - 122, cx + 74, cy - 104, cx + R + 10, cy - 44, cx + R + 16, cy + 24, cx + R - 14, cy + 84, cx, cy + 96, cx - R + 14, cy + 84]), IG.a, 13, 3.4, 2.1);
    // 배: 삼킨 해가 비늘 틈으로 샌다
    g.save(); g.beginPath(); E(g, cx + 6, cy + 2, R, R * 0.98); g.closePath(); g.fillStyle = css(ink(m(IG.A))); g.fill(); g.lineWidth = 4; g.strokeStyle = css(ink(m(IG.A))); g.stroke(); g.clip();
    if (lit) { var q = g.createRadialGradient(cx + 6, cy + 2, 6, cx + 6, cy + 2, R); q.addColorStop(0, '#fffef2'); q.addColorStop(0.3, '#fff0a0'); q.addColorStop(0.55, '#ffc832'); q.addColorStop(1, '#ff7a22'); g.fillStyle = q; g.fillRect(cx - R, cy - R, R * 2 + 14, R * 2 + 6);
      for (var j = -6; j <= 6; j++) for (i = -6; i <= 6; i++) { var x = cx + 6 + i * 24 + (j % 2 ? 12 : 0), y = cy + 2 + j * 17, dd = Math.sqrt((x - cx - 6) * (x - cx - 6) + (y - cy - 2) * (y - cy - 2)) / R; if (dd < 0.36 || dd > 1.2) continue; var k = 0.42 + 0.56 * Math.min(1, (dd - 0.3) / 0.6); (function (x, y, k) { BP(g, function (g) { g.moveTo(x - 12 * k, y - 7 * k); g.quadraticCurveTo(x, y - 12 * k, x + 12 * k, y - 7 * k); g.quadraticCurveTo(x + 12 * k, y + 7 * k, x, y + 13 * k); g.quadraticCurveTo(x - 12 * k, y + 7 * k, x - 12 * k, y - 7 * k); g.closePath(); }, dd > 0.8 ? IG.a : IG.h, 2.6 * k, 1.4 * k, 1.3); })(x, y, k); }
    } else { g.fillStyle = css(m(IG.b)); g.fillRect(cx - R, cy - R, R * 2 + 14, R * 2 + 6); for (i = -3; i <= 4; i++) curve(g, cx - R, cy + i * 22 - 10, cx + 6, cy + i * 22 + 12, cx + R + 12, cy + i * 22 - 10, css(sh1(m(IG.b))), 2.4); }
    g.restore();
    // 발: 앉아서 앞으로 내민 두 발바닥
    [[96, 286, -0.12], [250, 286, 0.12]].forEach(function (q) { xf(g, q[0], q[1], q[2], 1, function (g) { BP(g, bl([-32, 10, -30, -12, -8, -22, 18, -20, 32, -6, 30, 14, 0, 18]), IG.a, 6, 2.2, 2); BP(g, bl([-16, 10, -14, -4, 2, -8, 16, -2, 16, 10, 0, 13]), IG.b, 2.4, 1, 1.4); [-20, -2, 16].forEach(function (x) { BP(g, el(x, -16, 6, 5), '#fff1cf', 1.4, 1, 1.4); }); }); });
    on(98, 104, 2.2);
    // 머리
    var hx = 256 + a * 16, hy = die ? 150 : 122 + (a > 0 ? 16 : a < 0 ? 4 : cast ? 8 : 0);
    if (o) { hx = o.hx; hy = o.hy; }
    xf(g, hx, hy, o ? o.tilt : die ? 0.2 : a > 0 ? 0.16 : a < 0 ? -0.12 : cast ? 0.1 : 0, 1, function (g) { ovenHead(g, pose, free, die, cast || (o && o.jaw)); });
    // 배를 움켜쥔 두 손
    var up = a > 0 ? -34 : 0, dn = die ? 26 : 0, press = o ? 84 - R : 0;
    [[[104, 160], [74 + press, 200], [102 + press, 230 - press]], [[256 + dn * 0.3, 172 + dn * 1.4], [294 - press, 208 + up * 0.6 + dn], [252 + (up ? 46 : 0) - press, 240 + up + dn * 0.6 - press]]].forEach(function (A) { BP(g, limb(sweep([[A[0][0], A[0][1], 17], [A[1][0], A[1][1], 12.6], [A[2][0], A[2][1], 12]], 8)), IG.a, 6, 2.2, 2); var h = A[2], d = h[0] < cx ? 1 : -1; BP(g, bl([h[0] - 14, h[1] - 2, h[0] - 4, h[1] - 14, h[0] + 12, h[1] - 10, h[0] + 15, h[1] + 6, h[0], h[1] + 13]), IG.a, 4, 1.8, 1.9); [-9, 0, 9].forEach(function (k) { BP(g, pg([h[0] + d * 8, h[1] + k - 4, h[0] + d * 8, h[1] + k + 4, h[0] + d * 21, h[1] + k * 1.2 + 1]), '#fff1cf', 1.2, 0.8, 1.3); }); });
  },
  glow: function (g, W, H, pose, on) { if (on.is) { halo(g, 178, H - 100, 172, '#ffb02e', pose === 'cast' ? 0.8 : 0.66); } else halo(g, 178, H - 100, 130, '#ffb878', 0.3); if (pose === 'die') { halo(g, 280, H - 280, 60, '#ffd040', 0.9); } },
  lite: function (g, W, H, pose, on) {
    var x = 178, y = H - 98, c = pose === 'cast', i;
    if (on.is) { g.save(); g.globalCompositeOperation = 'lighter'; [0.35, 1.05, 1.7, 2.35, 3.0, 3.7, 4.3, 4.9, 5.55].forEach(function (t, i) { var L = (i % 2 ? 128 : 156) * (c ? 1.15 : 1), w = i % 2 ? 0.07 : 0.1, q = g.createRadialGradient(x, y, 20, x, y, L); q.addColorStop(0, 'rgba(255,226,120,.42)'); q.addColorStop(0.5, 'rgba(255,190,70,.24)'); q.addColorStop(1, 'rgba(255,170,50,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(t - w) * L, y + Math.sin(t - w) * L); g.lineTo(x + Math.cos(t + w) * L, y + Math.sin(t + w) * L); g.closePath(); g.fill(); }); g.restore(); halo(g, x, y, c ? 60 : 44, '#fffbe0', 0.9); }
    if (c) { halo(g, 322, y - 64, 52, '#ffce4a', 0.95); halo(g, 300, y - 72, 28, '#fffbe0', 0.95); [[344, -96], [352, -40], [326, -110]].forEach(function (p) { shine(g, p[0], y + p[1], 10, '#fff3b0'); }); }
    if (pose === 'die') { halo(g, 280, H - 280, 26, '#fffbe0', 1); dot(g, 280, H - 280, 15, '#fff3a8'); }
  }
});

// ───────── 들판 보스 셋 ─────────
// ── 물기둥 기차 뱀 (fb_coast 4×2): 물속으로 떨어진 열차가 뱀이 되었다. 앞등 하나가 눈, 배장기가 턱이다
var TR = { a: '#3f9482', A: '#22584f', h: '#77c4ab', iron: '#38414f', iron2: '#232a36', brass: '#dcae4e', win: '#bdf6ff', w: '#7cc6e4', w2: '#3f8fbb', foam: '#f0fbfe' };
function coach(g, q, L, i, sad) {      // 몸마디 하나 = 객차 한 칸
  xf(g, q[0], q[1], q[3], 1, function (g) { var r = q[2];
    BP(g, function (g) { RR(g, -L / 2, -r, L, r * 2, r * 0.34); }, i % 2 ? TR.a : '#4aa390', r * 0.32, 2.2, 1.9);
    BP(g, function (g) { RR(g, -L / 2 - 1, -r - 3, L + 2, r * 0.42, 4); }, TR.iron, 2, 1.4, 1.7); BP(g, function (g) { g.rect(-L / 2 + 2, r * 0.36, L - 4, r * 0.2); }, TR.brass, 1, 0.8, 1.2);
    var n = L > 38 ? 2 : 1, w = (L - 10) / n - 5; for (var k = 0; k < n; k++) part(g, function (g) { RR(g, -L / 2 + 7 + k * (w + 5), -r * 0.42, w, r * 0.62, 2.4); }, TR.win, { sd: 1.6, hl: 1.2, ln: 1.5 });
    [-L * 0.3, 0, L * 0.3].forEach(function (x) { dot(g, x, r * 0.78, 1.5, css(m(TR.A))); });
  });
}
function coaches(g, S, L) { var B = [], d = L / 2, acc = 0, i; for (i = 1; i < S.length; i++) { var e = Math.sqrt(Math.pow(S[i][0] - S[i - 1][0], 2) + Math.pow(S[i][1] - S[i - 1][1], 2)); acc += e; if (acc >= d) { B.push(S[i]); d += L; } } BP(g, tubeP(S, -0.5, 0.5), TR.iron2, 3, 0, 1.6); B.forEach(function (q, i) { coach(g, q, L - 7, i); }); }
function spout(g, x, y, s, h) {      // 물기둥
  xf(g, x, y, 0, s, function (g) {
    BP(g, function (g) { g.moveTo(-34, 6); g.quadraticCurveTo(-22, -6, -24, -h * 0.6); g.quadraticCurveTo(-38, -h * 0.72, -36, -h * 0.94); g.quadraticCurveTo(-24, -h * 0.9, -16, -h * 0.76); g.quadraticCurveTo(-14, -h, -2, -h * 1.1); g.quadraticCurveTo(6, -h * 0.92, 10, -h * 0.74); g.quadraticCurveTo(20, -h * 0.94, 34, -h * 0.9); g.quadraticCurveTo(34, -h * 0.68, 23, -h * 0.56); g.quadraticCurveTo(22, -6, 34, 6); g.closePath(); }, TR.w, 6, 2.4, 1.8);
    curve(g, -12, 0, -10, -h * 0.4, -14, -h * 0.66, css(m(TR.foam)), 3); curve(g, 8, 0, 5, -h * 0.4, 9, -h * 0.6, css(m(TR.foam)), 3); BP(g, bl([-42, 8, -36, -6, -18, -10, 0, -5, 18, -11, 36, -6, 42, 8, 0, 15]), TR.foam, 3, 0, 1.7);
  });
}
function clockFace(g, x, y, r) { BP(g, circ(x, y, r), TR.brass, r * 0.24, 1.2, 1.6); BP(g, circ(x, y, r * 0.74), '#fbf5e2', r * 0.14, 0, 1.1); for (var i = 0; i < 12; i += 3) { var a = i / 12 * 6.283; line(g, [x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56, x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66], '#3a2a24', 1.2); } line(g, [x, y, x - r * 0.18, y - r * 0.5], '#3a2a24', 1.8); line(g, [x, y, x + r * 0.34, y - r * 0.1], '#3a2a24', 1.8); }
function locoHead(g, pose, die) {      // 머리 가운데 (0,0) · 앞이 오른쪽
  var j = pose === 'atk' || pose === 'cast' ? 0.42 : 0.1;
  g.save(); g.translate(4, 24); g.rotate(j); BP(g, pg([-22, 2, 50, 0, 66, 30, 40, 36, -8, 30]), TR.iron, 5, 2, 1.9); [[-2, 4, 4, 31], [14, 3, 22, 33], [30, 2, 40, 34]].forEach(function (l) { line(g, l, css(m(TR.brass)), 3); }); [2, 17, 32, 46].forEach(function (x) { BP(g, pg([x - 6, 3, x + 6, 2.4, x, -10]), '#f7f3e4', 1.4, 0.8, 1.4); }); g.restore();      // 배장기가 아래턱
  BP(g, pg([-70, -46, -30, -46, -30, 28, -66, 28]), TR.a, 6, 2.2, 1.9); BP(g, function (g) { RR(g, -76, -54, 52, 11, 4); }, TR.iron, 2.4, 1.6, 1.8); part(g, function (g) { RR(g, -62, -34, 23, 24, 3); }, TR.win, { sd: 2, hl: 1.4, ln: 1.7 });
  // 굴뚝: 연기 대신 물을 뿜는다
  if (!die) BP(g, function (g) { g.moveTo(18, -62); g.quadraticCurveTo(8, -86, -10, -84); g.quadraticCurveTo(-18, -78, -14, -70); g.quadraticCurveTo(-24, -98, 4, -102); g.quadraticCurveTo(20, -106, 26, -92); g.quadraticCurveTo(38, -106, 52, -94); g.quadraticCurveTo(60, -84, 52, -72); g.quadraticCurveTo(50, -84, 38, -82); g.quadraticCurveTo(30, -78, 30, -62); g.closePath(); }, TR.w, 4, 2, 1.8);
  BP(g, pg([10, -36, 13, -56, 6, -66, 42, -66, 35, -56, 38, -36]), TR.iron, 4, 1.8, 1.8); BP(g, function (g) { RR(g, 4, -70, 40, 8, 3); }, TR.brass, 2, 1.4, 1.6); BP(g, function (g) { g.moveTo(-22, -34); g.quadraticCurveTo(-20, -54, -8, -54); g.quadraticCurveTo(4, -54, 6, -34); g.closePath(); }, TR.brass, 3, 1.8, 1.7);
  BP(g, function (g) { RR(g, -34, -38, 86, 62, 14); }, TR.a, 9, 3, 2, function (g) { RR(g, -20, -32, 40, 5, 2.4); }); [-18, 4].forEach(function (x) { BP(g, function (g) { RR(g, x, -39, 6, 64, 2); }, TR.brass, 1.4, 1, 1.3); });
  [-4, 9, 22, 35].forEach(function (x, i) { BP(g, pg([x - 6, 22, x + 6, 22, x, 34]), '#f7f3e4', 1.4, 0.8, 1.4); });
  clockFace(g, 18, -8, 13);
  BP(g, el(52, -7, 17, 33), TR.iron, 5, 2, 2); BP(g, el(53, -7, 12, 25), TR.iron2, 3, 1.4, 1.5); for (var i = 0; i < 8; i++) { var t = i / 8 * 6.283; dot(g, 52 + Math.cos(t) * 14.4, -7 + Math.sin(t) * 28.6, 1.7, css(m(TR.brass))); }
  // 앞등 하나가 눈
  BP(g, circ(56, -16, 17), TR.brass, 4, 2, 1.9); BP(g, circ(57, -16, 12.4), die ? '#6a7a80' : '#ffe58a', 2, 1.4, 1.5); if (!die) { dot(g, 60, -14, 4.6, '#2a1c1a'); dot(g, 53, -21, 3, '#ffffff'); if (pose !== 'cast') BP(g, function (g) { g.moveTo(38, -24); g.quadraticCurveTo(50, -38, 74, -26); g.lineTo(73, -19); g.quadraticCurveTo(56, -26, 40, -17); g.closePath(); }, TR.iron, 2, 1.4, 1.6); } else line(g, [48, -16, 66, -16], css(ink(m(TR.iron))), 3);
}
boss('fb_coast', { side: 14, up: 43, bust: [212, 34, 0.66],
  draw: function (g, W, H, pose) {
    var die = pose === 'die', a = die ? 0 : pA(pose), cast = pose === 'cast', k = die ? 34 : 0; g.translate(0, H - 288);
    BP(g, bl([4, 282, 10, 260, 60, 250, 130, 256, 200, 248, 290, 252, 356, 262, 364, 282, 240, 290, 90, 290]), TR.w2, 6, 2.4, 1.9);
    // 몸: 세 번 물 위로 솟는다
    var h1 = sweep([[22, 276, 15], [30, 226 + k * 0.6, 16], [62, 204 + k, 17], [92, 232 + k * 0.6, 18], [98, 280, 18]], 12), h2 = sweep([[122, 282, 22], [126, 196 + k, 23], [166, 142 + k, 25], [212, 176 + k, 26], [224, 282, 26]], 14);
    coaches(g, h1, 31); spout(g, 26, 272, 0.62, 46); spout(g, 100, 274, 0.6, 40);
    var hx = 272 + a * 14, hy = die ? 214 : 98 + (a > 0 ? 24 : a < 0 ? -6 : cast ? -6 : 0);
    var nk = sweep(die ? [[300, 290, 30], [288, 256, 30], [270, 226, 28]] : [[318, 290, 32], [314, 226, 32], [276, 170 + (a > 0 ? 10 : 0), 30], [hx - 26, hy + 12, 28]], 12);
    coaches(g, h2, 41); if (!die) { spout(g, 126, 276, 0.8, cast ? 78 : 52); }
    coaches(g, nk, 40); spout(g, 226, 278, 0.84, cast ? 84 : 50); spout(g, 322, 280, 0.98, cast ? 66 : 42);
    xf(g, hx, hy, die ? 0.2 : a > 0 ? 0.24 : a < 0 ? -0.2 : cast ? -0.2 : 0.04, 1.04, function (g) { locoHead(g, pose, die); });
    [[54, 268], [160, 266], [178, 276], [272, 264], [286, 276]].forEach(function (q) { curve(g, q[0], q[1], q[0] + 8, q[1] - 6, q[0] + 16, q[1], css(m(TR.w)), 2.4); });
  },
  glow: function (g, W, H) { halo(g, 200, H - 130, 160, '#8fe6ff', 0.32); },
  lite: function (g, W, H, pose) { if (pose === 'die') return; var a = pA(pose), y = H - 288, hx = 330 + a * 16, hy = y + (a > 0 ? 122 : pose === 'cast' ? 70 : 84), c = pose === 'cast', q = g.createLinearGradient(hx, 0, W, 0); q.addColorStop(0, 'rgba(255,236,150,.8)'); q.addColorStop(1, 'rgba(255,236,150,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(hx, hy - 9); g.lineTo(W, hy - 36); g.lineTo(W, hy + 40); g.lineTo(hx, hy + 9); g.closePath(); g.fill(); halo(g, hx, hy, c ? 48 : 32, '#fff0a8', 0.75); }
});

// ── 재 뿌리는 기차 용 (fb_end 4×2): 검은 쇠와 석탄의 용. 등에 늘어선 굴뚝이 재를 뿌리고 화차마다 불씨가 실렸다
var EN = { a: '#4a4652', A: '#2a2832', h: '#777181', rust: '#8d4a34', glow: '#ff8a2e', hot: '#ffd257', ash: '#b9b2b0', ash2: '#8f888a', horn: '#d6c9b4' };
function ironWing(g, R, E1, T, c) {      // 쇠뼈대에 찢어진 천막을 두른 날개
  for (var i = 0; i < T.length - 1; i++) (function (A, B, i) { var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, ix = mx + (E1[0] - mx) * 0.24, iy = my + (E1[1] - my) * 0.24; BP(g, function (g) { g.moveTo(E1[0], E1[1]); g.lineTo(A[0], A[1]); g.quadraticCurveTo(ix, iy, B[0], B[1]); g.closePath(); }, i % 2 ? c : sh1(m(c)), 7, 2, 1.9); var hx = mx + (E1[0] - mx) * 0.46, hy = my + (E1[1] - my) * 0.46; BP(g, pg([hx - 7, hy - 6, hx + 5, hy - 9, hx + 9, hy + 3, hx - 3, hy + 10]), i % 2 ? EN.hot : EN.glow, 0, 0, 1.8); })(T[i], T[i + 1], i);
  T.forEach(function (t) { cord(g, [E1[0], E1[1], t[0], t[1]], 5, EN.h); }); cord(g, [R[0], R[1], E1[0], E1[1]], 11, EN.a); [0.25, 0.5, 0.75].forEach(function (k) { dot(g, R[0] + (E1[0] - R[0]) * k, R[1] + (E1[1] - R[1]) * k, 2.2, css(m(EN.hot))); }); BP(g, circ(E1[0], E1[1], 9), EN.rust, 2.6, 1.4, 1.8); dot(g, E1[0], E1[1], 3, css(m(EN.A)));
}
function ironHead(g, pose, die) {      // 머리 가운데 (0,0)
  var op = pose === 'atk' || pose === 'cast', j = op ? 0.46 : 0.12;
  [[-16, -26, -1.0, 1.1], [2, -32, -0.72, 0.84]].forEach(function (q) { xf(g, q[0], q[1], q[2], q[3], function (g) { BP(g, function (g) { g.moveTo(-9, 6); g.quadraticCurveTo(-10, -26, 6, -50); g.quadraticCurveTo(8, -22, 10, 6); g.closePath(); }, EN.horn, 4, 1.8, 1.8); [-6, -16, -26].forEach(function (y) { curve(g, -8, y, 0, y + 3, 8.6, y - 1, css(sh2(m(EN.horn))), 1.6); }); }); });
  g.save(); g.translate(-16, 16); g.rotate(j); BP(g, pg([-12, -2, 66, 2, 78, 20, 50, 30, 6, 28, -12, 16]), EN.rust, 5, 2, 1.9); [[10, 4, 12, 28], [28, 5, 32, 29], [46, 5, 54, 28]].forEach(function (l) { line(g, l, css(m(EN.A)), 3.4); }); [16, 32, 48, 62].forEach(function (x) { BP(g, pg([x - 5.6, 4, x + 5.6, 4, x, -8]), '#fff4dc', 1.4, 0.8, 1.4); }); g.restore();
  if (op) BP(g, pg([-14, 10, 56, 6, 60, 22, -6, 30]), EN.hot, 0, 0, 1.6);
  BP(g, bl([-46, 6, -44, -26, -14, -40, 16, -32, 40, -18, 66, -14, 68, 6, 40, 12, 6, 14, -10, 26, -38, 26]), EN.a, 8, 2.8, 2.1, function (g) { E(g, -18, -28, 10, 3.4, -0.3); });
  BP(g, bl([-10, 0, 14, -10, 44, -14, 66, -12, 67, 2, 40, 8, 6, 12]), EN.h, 4, 1.8, 1.6); [4, 20, 36, 52].forEach(function (x, i) { BP(g, pg([x - 5.4, 10 - i * 1.4, x + 5.4, 9.4 - i * 1.4, x, 21 - i]), '#fff4dc', 1.4, 0.8, 1.4); });
  part(g, el(58, -7, 4.4, 2.8, 0.4), die ? EN.A : EN.glow, { sd: 0, hl: 0, ln: 1.4 }); [[-34, -8], [-30, 8], [-20, 18], [-24, -22], [12, -4], [28, -8]].forEach(function (p) { dot(g, p[0], p[1], 2, css(m(EN.A))); });
  if (die) line(g, [2, -16, 20, -13], css(m(EN.hot)), 2.6); else { BP(g, pg([-2, -24, 24, -13, 20, -5, 2, -9]), '#120c10', 0, 0, 1.4); part(g, pg([2, -20.6, 21, -12.6, 18, -7.4, 5, -11]), EN.hot, { flat: 1, ln: 0 }); BP(g, pg([-10, -30, 28, -16, 27, -10, -8, -22]), EN.A, 2, 1.6, 1.5); }
}
boss('fb_end', { side: 14, up: 44, bust: [222, 62, 0.72],
  draw: function (g, W, H, pose) {
    var die = pose === 'die', a = die ? 0 : pA(pose), cast = pose === 'cast', f = die ? 44 : cast ? -5 : a > 0 ? 14 : a < 0 ? 8 : 3; g.translate(0, H - 312); if (die) g.translate(0, 40);
    // 재 구름
    if (!die) [[122, 118, 20, 0], [96, 88, 25, 1], [58, 74, 20, 0], [176, 96, 18, 1], [170, 62, 15, 0]].forEach(function (q) { puff(g, q[0], q[1], q[2], q[3] ? EN.ash : EN.ash2); });
    ironWing(g, [226, 176], [264, 84 + f], [[230, 10 + f * 1.6], [292, 8 + f * 1.6], [346, 34 + f * 1.4], [352, 92 + f]], EN.rust);
    // 몸: 화차를 이어 붙인 긴 몸
    var bd = sweep([[12, 168, 8], [36, 206, 14], [78, 218, 20], [120, 236, 25], [166, 250, 29], [212, 226, 31], [240, 184, 29], [262, 158, 25]], 9), B = beads(bd, 1.42);
    BP(g, pg([2, 176, 8, 140, 30, 160, 24, 180]), EN.rust, 3, 1.4, 1.8); BP(g, tubeP(bd, -0.62, 0.62), EN.A, 4, 0, 1.8);
    B.forEach(function (q, i) { if (!i) return; xf(g, q[0], q[1], q[3], 1, function (g) { var r = q[2], L = r * 1.24;
      if (i % 2 === 0 && i < B.length - 1) { BP(g, pg([-r * 0.24, -r, -r * 0.2, -r * 1.72, r * 0.26, -r * 1.72, r * 0.3, -r]), EN.a, 3, 1.4, 1.7); BP(g, function (g) { RR(g, -r * 0.34, -r * 1.86, r * 0.74, r * 0.26, 2); }, EN.rust, 1.4, 1, 1.5); }
      else BP(g, bl([-L * 0.5, -r * 0.7, -L * 0.36, -r * 1.16, -L * 0.04, -r * 1.32, L * 0.3, -r * 1.16, L * 0.5, -r * 0.7]), EN.glow, 3, 1.6, 1.6);
      BP(g, pg([-L * 0.56, -r * 0.92, L * 0.56, -r * 0.92, L * 0.46, r * 0.72, -L * 0.46, r * 0.72]), i % 2 ? EN.a : '#575362', r * 0.26, 2, 1.9); line(g, [-L * 0.5, -r * 0.62, L * 0.5, -r * 0.62], css(m(EN.rust)), 3.4); line(g, [-L * 0.2, -r * 0.4, -L * 0.17, r * 0.56], css(m(EN.A)), 2); line(g, [L * 0.2, -r * 0.4, L * 0.17, r * 0.56], css(m(EN.A)), 2);
      [-0.3, 0.3].forEach(function (k) { BP(g, circ(L * k, r * 0.86, r * 0.28), EN.A, 1.6, 1.2, 1.5); dot(g, L * k, r * 0.86, r * 0.1, css(m(EN.hot))); }); }); });
    // 갈고리 발
    if (!die) [[150, 268], [214, 254]].forEach(function (q, i) { cord(g, [q[0], q[1] - 6, q[0] - 8, q[1] + 16, q[0] + 6, q[1] + 26], 9, EN.a); [-7, 3, 13].forEach(function (d) { BP(g, pg([q[0] + 2 + d - 4, q[1] + 24, q[0] + 2 + d + 5, q[1] + 24, q[0] + 5 + d, q[1] + 38]), EN.horn, 1.4, 0.8, 1.4); }); });
    ironWing(g, [204, 206], [168, 108 + f], [[178, 12 + f * 1.7], [104, 14 + f * 1.7], [44, 48 + f * 1.4], [40, 120 + f], [92, 168 + f * 0.5]], EN.A);
    // 화로가 된 가슴
    BP(g, circ(232, 206, 17), EN.rust, 4, 2, 1.9); BP(g, circ(232, 206, 11.4), die ? '#6a3a2a' : EN.hot, 2, 1, 1.5); [226, 232, 238].forEach(function (x) { line(g, [x, 196, x, 216], css(m(EN.A)), 2.4); });
    xf(g, 282 + a * 14, (die ? 190 : 138) + (a > 0 ? 18 : a < 0 ? -10 : cast ? -12 : 0), die ? 0.36 : a > 0 ? 0.24 : a < 0 ? -0.2 : cast ? -0.14 : 0.06, 1.04, function (g) { ironHead(g, pose, die); });
  },
  glow: function (g, W, H, pose) { if (pose === 'die') return; halo(g, 200, H - 130, 160, '#ff7a30', 0.34); },
  lite: function (g, W, H, pose) {
    var y = H - 312, c = pose === 'cast'; if (pose === 'die') return; halo(g, 232, y + 206, c ? 46 : 30, '#ffb23c', 0.75);
    [[70, 150], [28, 104], [102, 280], [60, 260], [190, 30], [320, 230], [18, 60], [290, 270], [140, 296], [340, 160], [250, 290], [30, 296]].forEach(function (p, i) { if (i % 3) dot(g, p[0], y + p[1], 2.6 + i % 2, css(m(EN.ash)), 0.9); else { halo(g, p[0], y + p[1], 9, '#ff9a3c', 0.7); dot(g, p[0], y + p[1], 2.2, '#ffd98a'); } });
    if (c || pose === 'atk') halo(g, 330, y + (c ? 142 : 176), c ? 54 : 34, '#ffb23c', 0.85);
  }
});

// ── 별 먹는 것 (fb_starfall 4×2): 별을 삼킨 그늘 용. 긴 배 속에 삼킨 별이 줄줄이 비친다. 꼬리로 갈수록 꺼졌다
var SF = { a: '#3e3370', A: '#241b46', h: '#5d4f9c', e: '#a48fff', star: '#ffd65a', eye: '#f6f0ff' };
function fallHead(g, pose, die) {      // 머리 가운데 (0,0)
  var op = !die && pose !== 'hit', j = pose === 'atk' ? 0.12 : pose === 'cast' ? 0.72 : op ? 0.5 : 0.1;
  [[-20, -24, -1.36, 1.2, '#7a68c4'], [-34, 0, -1.8, 1, '#7a68c4'], [-6, -34, -0.92, 1.24, SF.e]].forEach(function (q) { xf(g, q[0], q[1], q[2], q[3], function (g) { BP(g, function (g) { g.moveTo(-10, 8); g.quadraticCurveTo(-14, -24, 4, -44); g.quadraticCurveTo(0, -52, -8, -56); g.quadraticCurveTo(16, -54, 14, -34); g.quadraticCurveTo(8, -14, 11, 8); g.closePath(); }, q[4], 4, 1.8, 1.8); }); });
  g.save(); g.translate(-18, 16); g.rotate(j); BP(g, bl([-14, -8, 30, 2, 66, -4, 74, 8, 50, 22, 10, 24, -14, 14]), SF.A, 5, 2, 1.9); [24, 40, 56].forEach(function (x) { BP(g, pg([x - 6, 2, x + 6, 1, x + 1, -13]), '#f4eeff', 1.6, 0.8, 1.4); }); g.restore();
  BP(g, bl([-46, 8, -46, -26, -16, -40, 14, -34, 38, -22, 66, -20, 74, -4, 56, 6, 24, 6, 2, 12, -8, 26, -36, 28]), SF.a, 8, 2.8, 2.1, function (g) { E(g, -20, -28, 10, 3.4, -0.3); });
  [16, 32, 48, 62].forEach(function (x, i) { BP(g, pg([x - 6, 5 - i * 0.4, x + 6, 4 - i * 0.6, x + 1, 19 - i]), '#f4eeff', 1.6, 0.8, 1.4); }); part(g, el(63, -12, 3.6, 2.2, 0.4), SF.A, { flat: 1, ln: 0 });
  if (die || pose === 'hit') curve(g, 0, -12, 12, -4, 24, -12, css(m(SF.eye)), 3); else BP(g, function (g) { g.moveTo(-6, -26); g.quadraticCurveTo(12, -20, 28, -8); g.quadraticCurveTo(12, 0, 0, -8); g.closePath(); }, SF.eye, 0, 0, 1.6);
}
function fallAt(g, H) { g.translate(8, H - 295); g.scale(0.94, 0.94); }
function starCol(k) { return mix(m(SF.star), rgb('#6b608e'), k); }
var FALL = [[284, 66, 0, 11], [214, 62, 0, 15], [152, 88, 0.06, 17], [170, 148, 0.16, 19], [236, 172, 0.3, 20], [250, 234, 0.48, 20], [186, 268, 0.66, 18], [118, 270, 0.82, 15], [66, 244, 0.95, 11]];
boss('fb_starfall', { side: 14, up: 45, bust: [222, 28, 0.74],
  draw: function (g, W, H, pose) {
    var die = pose === 'die', a = die ? 0 : pA(pose), cast = pose === 'cast', dy = a > 0 ? 18 : a < 0 ? -6 : 0; fallAt(g, H);
    if (die) {      // 배가 꺼지고, 삼킨 별이 모두 풀려난다
      var bz = sweep([[14, 250, 5], [50, 276, 13], [110, 262, 20], [170, 280, 24], [230, 264, 24], [272, 268, 22]], 9); BP(g, tubeP(bz), SF.a, 9, 2.6, 2); BP(g, tubeP(bz, 0.36, 1), SF.A, 3, 0, 1.4); xf(g, 294, 262, 0.14, 0.92, function (g) { fallHead(g, pose, true); });
      [[40, 170, 13], [92, 110, 17], [140, 190, 15], [188, 62, 19], [226, 158, 17], [286, 104, 18], [320, 180, 13], [130, 34, 12], [60, 50, 10]].forEach(function (q, i) { BP(g, function (g) { K.star5(g, q[0], q[1], q[2], 0.2 * (i % 3 - 1)); }, SF.star, q[2] * 0.2, 1.8, 1.7); }); return;
    }
    var bd = sweep([[10, 176, 3], [20, 216, 9], [54, 254, 17], [112, 274, 25], [184, 272, 31], [246, 238, 33], [240, 176, 32], [172, 150, 30], [144, 100, 28], [196, 62, 27], [262, 70 + dy * 0.6, 27]], 9);
    // 등을 따라 타오르는 연기 갈기
    [bd.slice(8, 60), bd.slice(62)].forEach(function (S, j) { beads(S, 1.02).forEach(function (q, i) { var u = off(q, j ? -0.86 : 0.86), r = q[2] * 0.72; xf(g, u[0], u[1], q[3] + (j ? 0 : Math.PI), 1, function (g) { BP(g, function (g) { g.moveTo(r, 6); g.quadraticCurveTo(r * 0.6, -r * 0.8, -r * 1.1, -r * 1.5); g.quadraticCurveTo(-r * 0.5, -r * 0.6, -r, 6); g.closePath(); }, i % 2 ? SF.e : '#7a68c4', 3, 1.4, 1.7); }); }); });
    BP(g, limb(bd), SF.a, 11, 3.2, 2.1);
    beads(bd, 0.9).forEach(function (q, i) { if (i < 3) return; [-0.66, 0.66].forEach(function (k) { var u = off(q, k), w = q[2] * 0.18; curve(g, u[0] - w, u[1] - w * 0.4, u[0], u[1] + w, u[0] + w, u[1] - w * 0.4, css(m(SF.h)), 2); }); });
    // 삼킨 별: 배 속의 구멍마다 하나씩
    FALL.slice(1).forEach(function (q, i) { BP(g, circ(q[0], q[1], q[3] * 1.12), SF.A, 0, 0, 1.6); part(g, function (g) { K.star5(g, q[0], q[1], q[3] * 0.96, 0.24 * (i % 3 - 1)); }, starCol(q[2]), { flat: 1, ln: 0 }); part(g, function (g) { K.star5(g, q[0] - 0.6, q[1] - 0.6, q[3] * 0.54, 0.24 * (i % 3 - 1)); }, mix(m('#fffbe0'), rgb('#83789f'), q[2]), { flat: 1, ln: 0 }); });
    // 작은 앞발
    [[206, 92], [120, 128]].forEach(function (q, i) { cord(g, [q[0], q[1] - 6, q[0] + 4, q[1] + 10, q[0] + 16, q[1] + 14], 8, SF.a); [-5, 2, 9].forEach(function (d) { BP(g, pg([q[0] + 16, q[1] + 12 + d - 3, q[0] + 16, q[1] + 12 + d + 4, q[0] + 29, q[1] + 14 + d * 1.3]), '#e6dcff', 1, 0.6, 1.3); }); });
    var hx = 280 + a * 12, hy = 70 + dy - (cast ? 4 : 0); xf(g, hx, hy, a > 0 ? 0.22 : a < 0 ? -0.22 : cast ? -0.2 : 0.02, 1.02, function (g) { fallHead(g, pose, false); });
    if (pose !== 'hit' && a <= 0) BP(g, function (g) { K.star5(g, cast ? 334 : 336, cast ? 78 : 92, 17, 0.2); }, SF.star, 3.4, 2, 1.8);      // 지금 막 무는 별
  },
  glow: function (g, W, H, pose) { halo(g, 180, H - 150, 168, '#7a64ff', 0.36); },
  lite: function (g, W, H, pose) {
    fallAt(g, H); var y = 0, c = pose === 'cast'; if (pose === 'die') { [[92, 110], [188, 62], [226, 158], [286, 104]].forEach(function (q) { halo(g, q[0], y + q[1], 36, '#ffd860', 0.7); }); return; }
    FALL.slice(1, 6).forEach(function (q) { halo(g, q[0], y + q[1], q[3] * (c ? 2.2 : 1.7), '#ffd050', (c ? 0.8 : 0.6) * (1 - q[2])); }); if (pose !== 'hit' && pose !== 'atk') halo(g, 336, y + (c ? 78 : 92), 32, '#ffe07a', 0.7);
    [[30, 60], [66, 120], [330, 220], [310, 280], [92, 30], [20, 130], [340, 150]].forEach(function (p, i) { shine(g, p[0], y + p[1], 4 + i % 3 * 2, '#e8deff', 0.9); });
  }
});

})();
