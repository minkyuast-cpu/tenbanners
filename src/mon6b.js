// 따끄쎄이버 — 새 적의 그림 · 화가 나: 성심기사단  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 12: soldier archer orc rockOrc pirate darkKnight darkPriest cultist emberSeer boomer magma mimic
//   보스 9: grok pippin hagen kardan roen morga apostle · 큰 몸 bargan(2×2) tormak(1×2)
//   들판 2: fb_ash fb_windy
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;

// ───────── 이 무리가 함께 쓰는 손 ─────────
//   기사단: 머핀 투구(부푼 정수리 + 주름 잡힌 아랫단) · 가슴의 구운 격자 · 부엌 연장. 눈은 투구 틈의 동그란 빛 둘. 쓰러지면 투구가 폭 꺼지고 하얀 수건이 남는다
var KN = { a: '#f3e9d2', A: '#d3bd98', w: '#fffaf0', gold: '#e8b648', bake: '#c08048', dk: '#7a4a2c', slit: '#24161a', eye: '#ffe9a8', steel: '#c9cdd6', steelD: '#8d93a2', wood: '#a9713f', red: '#d2573c' };
var S1 = function (c) { return sh1(m(c)); }, S2 = function (c) { return sh2(m(c)); }, M = function (c) { return css(m(c)); }, IK = function (c) { return css(ink(m(c))); };
function at0(g, x, y, r, sx, sy, fn) { g.save(); g.translate(x, y); if (r) g.rotate(r); if (sx) g.scale(sx, sy || sx); fn(g); g.restore(); }
function fit95(g) { g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -61.2); }      // 테가 칸 밖으로 잘리지 않게
function swirl(g, x, y, s, col) {      // 짜 올린 크림
  at0(g, x, y, 0, s, s, function (g) { part(g, function (g) { blob(g, [-7, 2.6, -7.4, -2.4, 0, -4.2, 7.4, -2.4, 7, 2.6, 0, 4]); }, col || KN.w, { sd: 1.4, hl: 0.8 }); part(g, function (g) { g.moveTo(-5, -2.4); g.quadraticCurveTo(-5.8, -7, -1, -8.6); g.quadraticCurveTo(1.4, -10, 0.4, -12.6); g.quadraticCurveTo(5, -11, 4.6, -7); g.quadraticCurveTo(6.4, -4.4, 4.8, -2); g.quadraticCurveTo(0, 0, -5, -2.4); g.closePath(); }, col || KN.w, { sd: 1.4, hl: 0.8 }); });
}
function lattice(g, f, col, gap) {      // 구운 격자 (밀대 자국)
  part(g, f, col || KN.bake, { sd: 2, hl: 0.8 }); g.save(); g.beginPath(); f(g); g.clip(); gap = gap || 4.2;
  for (var i = -8; i < 18; i++) { line(g, [i * gap, 20, i * gap + 60, 80], css(S1(col || KN.bake)), 1.5); line(g, [i * gap + 60, 20, i * gap, 80], css(S1(col || KN.bake)), 1.5); }
  for (i = -8; i < 18; i++) { line(g, [i * gap - 0.5, 20, i * gap + 59.5, 80], css(lt(m(col || KN.bake), 0.34)), 0.7); line(g, [i * gap + 59.5, 20, i * gap - 0.5, 80], css(lt(m(col || KN.bake), 0.34)), 0.7); }
  g.restore(); g.beginPath(); f(g); g.lineWidth = 1.05; g.strokeStyle = IK(col || KN.bake); g.stroke();
}
function kLegs(g, step, o) { o = o || {}; var s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0, w = o.w || 0; [[25.4 - w, s1], [37.6 + w, s2]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.8, 49, 7.6, 10 - L[1], 2.2); }, i ? KN.A : S1(KN.A), { sd: 1.4 }); part(g, function (g) { blob(g, [L[0] - 4.6, 61 - L[1], L[0] - 4.2, 56.4 - L[1], L[0] + 2, 55.8 - L[1], L[0] + 6.6, 58.4 - L[1], L[0] + 6.4, 61 - L[1]]); }, i ? KN.a : S1(KN.a), { sd: 1.2 }); }); }
function kBody(g, pose, o) {      // 가슴의 격자 · 유산지처럼 주름진 치마 갑옷
  o = o || {}; upper(g, pose, function () {
    part(g, function (g) { g.moveTo(20.6, 48); g.lineTo(42.6, 48); [[46.4, 55], [43, 57.4], [40.4, 55.4], [37.6, 58], [34.6, 55.8], [31.6, 58.4], [28.6, 55.8], [25.6, 58], [22.8, 55.4], [20, 57.4], [16.8, 55]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.closePath(); }, o.skirt || KN.dk, { sd: 1.6, hl: 0.8 });
    [[25.6, 49, 24, 56], [31.6, 49, 31.6, 57], [37.6, 49, 39.4, 56]].forEach(function (l) { line(g, l, css(S2(o.skirt || KN.dk)), 0.9); });
    part(g, function (g) { g.moveTo(21, 38); g.quadraticCurveTo(31, 34.6, 42, 38); g.quadraticCurveTo(45, 44, 43.4, 50); g.quadraticCurveTo(31.6, 53, 20, 50); g.quadraticCurveTo(18, 44, 21, 38); g.closePath(); }, KN.a, { sd: 3, hl: 1 });
    lattice(g, function (g) { g.moveTo(25, 40.4); g.quadraticCurveTo(32, 38.4, 39, 40.4); g.quadraticCurveTo(39.4, 47.4, 32, 50.4); g.quadraticCurveTo(24.6, 47.4, 25, 40.4); g.closePath(); });
  });
}
function kEyes(g, pose, x, y, o) {      // 투구 틈의 동그란 눈 둘. 맞으면 감긴다
  o = o || {}; var d = o.d || 9.4, r = o.r || 2.5, c = o.col || KN.eye;
  [[x, 1], [x + d, 0.86]].forEach(function (e, i) {
    if (pose === 'hit' || pose === 'die') { line(g, i ? [e[0] + 1.6, y - 1.8, e[0] - 1.4, y, e[0] + 1.6, y + 1.8] : [e[0] - 1.6, y - 1.8, e[0] + 1.4, y, e[0] - 1.6, y + 1.8], M(c), 1.3); return; }
    g.fillStyle = M(c); g.beginPath(); E(g, e[0], y, r * e[1], r * 1.18); g.fill(); dot(g, e[0] + 0.7, y + 0.3, r * 0.42, KN.slit); dot(g, e[0] - 0.6, y - 1, 0.6, '#fff');
    if (pose === 'atk' || o.mad) { g.fillStyle = KN.slit; g.beginPath(); if (i) poly(g, [e[0] - 3, y - 0.4, e[0] + 3, y - 4.6, e[0] - 3, y - 4.6]); else poly(g, [e[0] - 3, y - 4.6, e[0] + 3, y - 0.4, e[0] + 3, y - 4.6]); g.fill(); }
  });
}
function kHelm(g, pose, o) {      // 머핀 투구. o.top(g) 정수리 장식 · o.dome 정수리의 꼴을 갈아입힘
  o = o || {}; var q = o.hs || 0.9; g.save(); g.translate(30.4 + (o.hx || 0), 40 + (o.hy || 0)); g.scale(q, q); g.translate(-31, -40);
  part(g, function (g) { blob(g, [17, 26, 22, 20, 34, 19, 45, 21, 47, 28, 44, 34, 30, 36, 19, 33]); }, KN.slit, { sd: 0, hl: 0 });
  kEyes(g, pose, 31, 27.4, o);
  part(g, function (g) { g.moveTo(16, 30.6); g.quadraticCurveTo(31, 34.6, 47.4, 30.2); g.quadraticCurveTo(46.4, 36.4, 43, 39.6); g.quadraticCurveTo(31, 43, 20.6, 39.8); g.quadraticCurveTo(17, 36.6, 16, 30.6); g.closePath(); }, o.cup || KN.A, { sd: 1.8, hl: 0.9 });      // 아랫단: 주름 잡힌 유산지
  [[20.4, 32.4, 23, 39.4], [25.2, 33.4, 26.8, 40.4], [30.2, 33.8, 31, 40.8], [35.2, 33.6, 35.2, 40.6], [40, 33, 39.2, 40], [44, 32, 42.4, 39]].forEach(function (l) { line(g, l, css(S1(o.cup || KN.A)), 1); });
  if (o.top) o.top(g);
  if (o.dome) o.dome(g); else part(g, function (g) { g.moveTo(12.6, 24.6); g.quadraticCurveTo(10.6, 17.4, 17.4, 12.6); g.quadraticCurveTo(23, 7, 31.6, 7); g.quadraticCurveTo(41.4, 7, 46.2, 12.6); g.quadraticCurveTo(52.4, 17.6, 50.4, 24); g.quadraticCurveTo(46, 26.4, 41.4, 24.2); g.quadraticCurveTo(36, 26.6, 31, 24.4); g.quadraticCurveTo(25.6, 27, 21, 24.6); g.quadraticCurveTo(16.6, 27, 12.6, 24.6); g.closePath(); }, o.a || KN.a, { sd: 3.6, hl: 1.2, gl: function (g) { E(g, 21.6, 14.6, 4, 1.7, -0.55); } });
  g.restore();
}
function kPad(g, x, y, r) { part(g, el(x, y, 5.4, 4.6, r || 0), KN.a, { sd: 1.6, hl: 1 }); curve(g, x - 4.2, y + 2.4, x, y + 5, x + 4.4, y + 2, M(KN.gold), 1.3); }
function kArm(g, x, y, hx, hy, o) { o = o || {}; part(g, cap(x, y, hx, hy, o.r || 2.6), o.back ? S1(KN.A) : KN.A, { sd: 1.1 }); if (!o.back) kPad(g, x, y - 0.8, 0.2); else part(g, el(x, y - 0.6, 4.6, 3.8, -0.2), S1(KN.a), { sd: 1.2 }); part(g, circ(hx, hy, o.h || 3), o.back ? S1(KN.bake) : KN.bake, { sd: 0.8 }); }      // 손은 두툼한 오븐 장갑 빛
function kFall(g, helm, o) {      // 쓰러짐: 갑옷이 주저앉고, 투구는 바람 빠진 빵처럼 폭 꺼지고, 수건을 든 손 하나가 올라온다 (정중한 항복)
  o = o || {};
  part(g, function (g) { blob(g, [5, 60, 10, 53, 22, 50.6, 36, 51, 50, 53, 58, 60, 44, 61.8, 18, 61.8]); }, KN.A, { sd: 2.4 });
  lattice(g, function (g) { E(g, 18, 57, 7, 3.4, -0.1); }, KN.bake, 3.4);
  at0(g, 38, 62, 0.06, 0.98, 0.5, function (g) { g.translate(-31, -41.4); (helm || kHelm)(g, 'die', o); });
  part(g, cap(15, 53, 12.6, 40, 2.2), KN.A, { sd: 0.9 }); part(g, circ(12.4, 38.6, 2.8), KN.bake, { sd: 0.8 });
  part(g, cap(12.4, 40, 12.8, 20, 1), KN.wood, { sd: 0.5 }); part(g, function (g) { g.moveTo(13, 20); g.quadraticCurveTo(20, 16.4, 25, 20); g.quadraticCurveTo(30, 23, 35, 20.4); g.quadraticCurveTo(33.6, 26, 36, 31.6); g.quadraticCurveTo(30, 34.4, 25, 31.4); g.quadraticCurveTo(19, 28.4, 13, 32); g.closePath(); }, KN.w, { sd: 2, hl: 0.8 }); curve(g, 31.6, 23, 30.6, 27, 32.4, 31.4, M(KN.gold), 1.3);
}
function kFallLite(g) { [[30, 47, 7], [44, 42, 8], [54, 49, 6], [36, 36, 5]].forEach(function (p) { halo(g, p[0], p[1], p[2], '#fff6e2', 0.42); }); }      // 폭 꺼질 때 이는 밀가루
function kGlow(g) { halo(g, 32, 34, 27, '#ffe7b4', 0.2); }
function whisk(g, L, s) {      // 거품기: 손이 (0,0), 머리는 위로
  part(g, cap(0, 7, 0, -L, 1.7), KN.wood, { sd: 0.8 }); part(g, function (g) { RR(g, -2.8, -L - 3, 5.6, 5, 1.4); }, KN.gold, { sd: 1 });
  at0(g, 0, -L - 2, 0, s || 1, s || 1, function (g) {
    part(g, function (g) { g.moveTo(-1.6, 0); g.bezierCurveTo(-11, -9, -8.6, -21, 0, -21); g.bezierCurveTo(8.6, -21, 11, -9, 1.6, 0); g.closePath(); }, '#6d6a78', { flat: 1, ln: 1.4 });
    [[-10.6, -8.4], [-4, -3], [4, 3], [10.6, 8.4]].forEach(function (q) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(q[0], -9, q[1], -20, 0, -20); g.lineWidth = 1.5; g.strokeStyle = M('#f4f6fa'); g.stroke(); });
  });
}
function puff(g, x, y, s) { part(g, function (g) { blob(g, [x - 5 * s, y + 1.6 * s, x - 5.4 * s, y - 2.4 * s, x - 1 * s, y - 5 * s, x + 4 * s, y - 3.4 * s, x + 5.6 * s, y + 0.6 * s, x + 2 * s, y + 3 * s]); }, KN.w, { sd: 1.2, hl: 0.7 }); }

// ───────── 졸개 ─────────
function knight(k, o) { add('knight_' + k, { g: 'knight', glow: o.glow || kGlow, lite: function (g, pose) { if (pose === 'die') return (o.fallLite || kFallLite)(g); if (o.lite) o.lite(g, pose); }, draw: function (g, pose, step) { fit95(g); if (pose === 'die') return (o.fall || kFall)(g, o.helm, o); o.draw(g, pose, step || 0); } }); wear(k, { sprite: 'knight_' + k, old: k }); }

// 하얀 기사: 제 키만 한 거품기 창. 끝에 거품이 묻어 있다
function cream(g) { swirl(g, 30, 9.2, 0.94); }
knight('soldier', { top: cream, draw: function (g, pose, step) {
  upper(g, pose, function () { kArm(g, 22.6, 41, pose === 'cast' ? 15 : 17.6, pose === 'cast' ? 34 : 49, { back: 1 }); });
  kLegs(g, step); kBody(g, pose);
  upper(g, pose, function () {
    var h = pose === 'atk' ? [36, 46.4] : pose === 'cast' ? [47, 32] : pose === 'hit' ? [45, 47] : [48.4, 46], a = pose === 'atk' ? 1.32 : pose === 'cast' ? -0.1 : pose === 'hit' ? 0.5 : 0.16, L = pose === 'atk' ? 3 : pose === 'cast' ? 10 : 17;
    kHelm(g, pose, { top: cream, hx: -1.6 });
    at0(g, h[0], h[1], a, 0.88, 0, function (g) { whisk(g, L, 1); puff(g, 0.6, -L - 21, 0.86); }); kArm(g, 40.6, 41, h[0], h[1]);
  });
} });

// 하얀 쇠뇌병: 반죽 짜는 주머니가 통째로 쇠뇌다. 살 대신 크림이 나간다
function pipeBow(g, pose) {      // 손잡이가 (0,0), 주둥이는 오른쪽
  part(g, function (g) { g.moveTo(-15, -1); g.lineTo(-20, -6); g.quadraticCurveTo(-17, -4.6, -15.6, -6.6); g.lineTo(-13.6, -3); g.closePath(); }, KN.w, { sd: 1 });
  part(g, cap(7, -11, 7, 11, 1.7), KN.wood, { sd: 0.8 });
  part(g, function (g) { g.moveTo(3, -13.6); g.quadraticCurveTo(11.6, -9, 11, 0); g.quadraticCurveTo(11.6, 9, 3, 13.6); g.quadraticCurveTo(14.6, 12, 15, 0); g.quadraticCurveTo(14.6, -12, 3, -13.6); g.closePath(); }, KN.gold, { sd: 1.4 });
  line(g, [3, -13, pose === 'cast' ? -9 : -4, 0, 3, 13], '#2a2028', 0.9);
  part(g, function (g) { g.moveTo(-16, -3.4); g.bezierCurveTo(-14, -12, -2, -9.6, 12, -3); g.lineTo(12, 3); g.bezierCurveTo(-2, 9.6, -14, 12, -16, 3.4); g.closePath(); }, KN.w, { sd: 3, hl: 1 });
  [[-9, -7.4, -9.6, 6.6], [-2, -6.6, -2.4, 5.8]].forEach(function (l) { curve(g, l[0], l[1], l[0] + 3, 0, l[2], l[3], css(S1(KN.a)), 1.1); });
  part(g, function (g) { poly(g, [11, -4, 20.4, -2.4, 18.4, -0.8, 20.8, 0, 18.4, 1, 20.4, 2.6, 11, 4]); }, KN.steel, { sd: 1.4 }); if (pose !== 'atk') puff(g, 22, 0.4, 0.5);
}
function beret(g) {      // 한쪽으로 처진 납작 모자
  part(g, function (g) { g.moveTo(14.6, 25); g.quadraticCurveTo(31, 19, 48.6, 24.6); g.lineTo(48, 18); g.quadraticCurveTo(31, 13, 15.6, 18); g.closePath(); }, KN.gold, { sd: 1.4 });
  part(g, function (g) { blob(g, [6, 23, 3.4, 14.6, 14, 7.6, 32, 7, 48, 11.6, 50.6, 17.6, 40, 20, 26, 18.6, 16, 22]); }, KN.a, { sd: 3.4, hl: 1.2, gl: function (g) { E(g, 18, 12, 4.4, 1.6, -0.35); } }); part(g, circ(29, 7.6, 2.2), KN.gold, { sd: 0.8 });
}
knight('archer', { dome: beret, draw: function (g, pose, step) {
  var x = pose === 'atk' ? 33 : pose === 'cast' ? 34 : 36, y = pose === 'cast' ? 42 : 46.4, a = pose === 'cast' ? -0.5 : pose === 'hit' ? 0.35 : pose === 'atk' ? -0.12 : -0.06;
  kLegs(g, step); kBody(g, pose, { skirt: '#8a6a4a' });
  upper(g, pose, function () {
    kHelm(g, pose, { dome: beret, hx: -1.4 });
    at0(g, x, y, a, 0.98, 0, function (g) { pipeBow(g, pose); });
    kArm(g, 21, 41.6, x - 9, y + 5, {}); part(g, circ(x + 7, y + 4.4 - (pose === 'cast' ? 4 : 0), 3), KN.bake, { sd: 0.8 });
  });
  if (pose === 'atk') { puff(g, 59, 38, 0.6); }
} });

// 밀대 기사: 갑옷이 갓 구운 큰 빵만 하다. 투구는 그 위에 얹힌 단추
function pin(g) {      // 밀대: 손이 (0,0), 위로
  part(g, cap(0, 6, 0, -6, 2.2), KN.dk, { sd: 0.9 }); part(g, circ(0, 7.4, 3), KN.gold, { sd: 0.9 }); part(g, cap(0, -36, 0, -44, 2.2), KN.dk, { sd: 0.9 }); part(g, circ(0, -45, 3), KN.gold, { sd: 0.9 });
  part(g, function (g) { RR(g, -6.6, -38, 13.2, 32, 4); }, '#dba566', { sd: 3.4, hl: 1.4, gl: function (g) { RR(g, -4.4, -34, 1.8, 14, 0.9); } }); [[-6.6, -12, 6.6, -12], [-6.6, -32, 6.6, -32]].forEach(function (l) { line(g, l, css(S1('#dba566')), 1.2); });
}
function pot(g) { part(g, function (g) { g.moveTo(13, 25); g.lineTo(14.4, 11); g.quadraticCurveTo(31, 5, 48, 11); g.lineTo(49, 25); g.quadraticCurveTo(31, 20.6, 13, 25); g.closePath(); }, KN.a, { sd: 3.4, hl: 1.2, gl: function (g) { E(g, 20, 14, 2, 4, 0.1); } }); curve(g, 13.6, 20, 31, 15.6, 48.8, 20, M(KN.gold), 2); [[9.6, 1], [52.6, -1]].forEach(function (h) { g.beginPath(); g.arc(h[0] + h[1] * 1.4, 15.6, 4, 0, 6.3); g.lineWidth = 3.8; g.strokeStyle = IK(KN.gold); g.stroke(); g.lineWidth = 1.9; g.strokeStyle = M(KN.gold); g.stroke(); }); }
knight('orc', { dome: pot, draw: function (g, pose, step) {
  var s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0;
  var h = pose === 'atk' ? [30, 45] : pose === 'cast' ? [47, 32] : pose === 'hit' ? [50, 50] : [52, 49], a = pose === 'atk' ? 1.5 : pose === 'cast' ? -0.95 : pose === 'hit' ? 0.24 : 0.1; g.translate(-3, 0);
  if (pose === 'cast') upper(g, pose, function () { at0(g, h[0], h[1], a, 0.9, 0, pin); });
  [[23, s1], [40, s2]].forEach(function (L, i) { part(g, function (g) { blob(g, [L[0] - 6, 61 - L[1], L[0] - 5, 53 - L[1], L[0] + 4, 52 - L[1], L[0] + 8, 57 - L[1], L[0] + 7, 61 - L[1]]); }, i ? KN.A : S1(KN.A), { sd: 1.6 }); });
  upper(g, pose, function () {
    part(g, function (g) { blob(g, [10, 44, 14, 30, 31, 25.6, 48, 30, 52, 44, 47, 56, 31, 59, 15, 56]); }, KN.a, { sd: 5, hl: 1.4, gl: function (g) { E(g, 17.4, 35, 2.4, 4.6, 0.5); } });
    lattice(g, function (g) { g.moveTo(19, 40); g.quadraticCurveTo(32, 34, 46, 40); g.quadraticCurveTo(47.4, 52, 33, 55.8); g.quadraticCurveTo(18, 52, 19, 40); g.closePath(); }, KN.bake, 5.4);
    part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(31, 37, 46, 30); g.lineTo(45, 34.6); g.quadraticCurveTo(31, 41, 18, 34.6); g.closePath(); }, KN.red, { sd: 1.4 }); part(g, function (g) { poly(g, [20, 35, 13, 40, 15.4, 42.6, 24, 37.6]); }, KN.red, { sd: 1 });
    kHelm(g, pose, { dome: pot, hs: 0.66, hy: -7, hx: 1.4 });
    kArm(g, 15, 39, 13.6, 49.4, { r: 4, h: 4 });
  });
  upper(g, pose, function () { if (pose !== 'cast') at0(g, h[0], h[1], a, 0.9, 0, pin); kArm(g, 45, 38, h[0], h[1], { r: 4, h: 4.2 }); });
}, fall: function (g) { kFall(g, function (g, p) { kHelm(g, p, { dome: pot }); }); } });

// 돌빵 기사: 이틀 지난 둥근 빵을 이고 다닌다. 무릎이 후들거린다
function loaf(g, s) { at0(g, 0, 0, 0, s || 1, 0, function (g) {
  part(g, function (g) { blob(g, [-22, 4, -21, -7, -10, -13, 2, -14, 15, -12, 23, -4, 21, 7, 8, 11, -10, 11]); }, '#b97a42', { sd: 5, hl: 1.6, gl: function (g) { E(g, -12, -7, 4, 1.7, -0.5); } });
  [[-11, -9, -3, 5], [-1, -11, 7, 5.6], [9, -10, 16, 2]].forEach(function (l) { curve(g, l[0], l[1], l[0] + 8, (l[1] + l[3]) / 2 - 1, l[2], l[3], IK('#b97a42'), 4.2); curve(g, l[0], l[1], l[0] + 8, (l[1] + l[3]) / 2 - 1, l[2], l[3], M('#f2d9a4'), 2.6); });
  [[-17, 1], [-14, 5], [18, -1], [14, 6], [-6, 8.4]].forEach(function (p) { dot(g, p[0], p[1], 0.9, M('#f5e3be')); }); }); }
knight('rockOrc', { draw: function (g, pose, step) {
  var s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0, L = pose === 'atk' ? [42, 24, 0.5] : pose === 'cast' ? [31, 13, -0.08] : pose === 'hit' ? [27, 17, -0.24] : [31, 15.4, 0.05];
  [[23, s1, -1], [40, s2, 1]].forEach(function (q, i) { part(g, function (g) { g.moveTo(31 + q[2] * 3, 49); g.quadraticCurveTo(q[0] + q[2] * 5, 51, q[0] + q[2] * 1.6, 58 - q[1]); g.lineTo(q[0] - q[2] * 4, 58 - q[1]); g.quadraticCurveTo(q[0], 54, 31, 53); g.closePath(); }, i ? KN.A : S1(KN.A), { sd: 1.2 }); part(g, function (g) { blob(g, [q[0] - 5, 61 - q[1], q[0] - 4, 56.6 - q[1], q[0] + 3, 56 - q[1], q[0] + 6.6, 59 - q[1], q[0] + 6, 61 - q[1]]); }, KN.a, { sd: 1.2 }); });      // 벌어진 무릎
  upper(g, pose, function () {
    part(g, cap(19, 45, 11 + (pose === 'atk' ? 14 : 0), L[1] + 11, 3.2), S1(KN.A), { sd: 1.2 });
    part(g, function (g) { blob(g, [17, 47, 20, 40, 31, 38, 43, 40, 46, 47, 41, 54, 31, 55.6, 21, 54]); }, KN.a, { sd: 3 }); lattice(g, function (g) { E(g, 32.6, 48.4, 8, 5); }, KN.bake, 4);
    at0(g, L[0], L[1], L[2], 0.98, 0, function (g) { loaf(g); });
    kHelm(g, pose, { hs: 0.78, hy: 5.6, hx: 0.6, dome: function (g) { part(g, function (g) { g.moveTo(14, 25); g.quadraticCurveTo(15, 14.6, 31, 14); g.quadraticCurveTo(48, 14.6, 49, 24.4); g.quadraticCurveTo(31, 20.4, 14, 25); g.closePath(); }, KN.a, { sd: 2, hl: 1 }); } });
    if (pose !== 'atk') { part(g, cap(44, 44, 50.4, L[1] + 11, 3.2), KN.A, { sd: 1.2 }); part(g, el(44, 43.6, 5, 4.4), KN.a, { sd: 1.4 }); part(g, circ(51, L[1] + 8, 3.4), KN.bake, { sd: 0.8 }); part(g, circ(10.6, L[1] + 8.6, 3.4), S1(KN.bake), { sd: 0.8 }); }
    else { part(g, cap(43, 43, 51, 38, 3.2), KN.A, { sd: 1.2 }); part(g, el(43, 43, 5, 4.4), KN.a, { sd: 1.4 }); part(g, circ(51.4, 36.8, 3.4), KN.bake, { sd: 0.8 }); }
    if (pose !== 'atk') { [[13.6, 33, 0.3], [15.4, 41, 0.1]].forEach(function (d) { part(g, function (g) { g.moveTo(d[0], d[1] - 3); g.quadraticCurveTo(d[0] + 2.4, d[1] + 0.6, d[0], d[1] + 1.6); g.quadraticCurveTo(d[0] - 2.4, d[1] + 0.6, d[0], d[1] - 3); g.closePath(); }, '#8fd0ee', { flat: 1, ln: 0.7 }); }); }
  });
}, fall: function (g) { kFall(g); at0(g, 48, 40, 0.4, 0.5, 0, function (g) { loaf(g); }); } });

// 집게 기사: 굴뚝처럼 높은 모자 투구, 팔보다 긴 집게. 뒷줄도 집어 온다
function toque(g) {
  part(g, function (g) { g.moveTo(17, 24); g.lineTo(15.4, 6); g.quadraticCurveTo(11, 0, 17, -4.6); g.quadraticCurveTo(20, -9, 26, -7); g.quadraticCurveTo(32, -11.6, 38, -7); g.quadraticCurveTo(45, -8, 47, -3); g.quadraticCurveTo(51.4, 2, 47, 7); g.lineTo(46, 24); g.quadraticCurveTo(31, 19, 17, 24); g.closePath(); }, KN.a, { sd: 4, hl: 1.2, gl: function (g) { E(g, 20.6, 1, 1.8, 4, 0.2); } });
  [[24.6, 0, 25, 17.6], [32, -1, 32, 16.6], [39.4, 0, 39, 17.4]].forEach(function (l) { line(g, l, css(S1(KN.a)), 1.2); }); part(g, function (g) { g.moveTo(13.6, 25.6); g.lineTo(14, 18.6); g.quadraticCurveTo(31, 13.4, 48.6, 18.4); g.lineTo(49, 25); g.quadraticCurveTo(31, 20, 13.6, 25.6); g.closePath(); }, KN.gold, { sd: 1.4 });
}
function croissant(g, x, y, s, r) { at0(g, x, y, r || 0, s, 0, function (g) { part(g, function (g) { g.moveTo(-9, 5); g.quadraticCurveTo(-10, -5, 0, -6); g.quadraticCurveTo(10, -5, 9, 5); g.quadraticCurveTo(7, 0.6, 3.6, 1); g.quadraticCurveTo(0, 3, -3.6, 1); g.quadraticCurveTo(-7, 0.6, -9, 5); g.closePath(); }, '#d08f4a', { sd: 1.8 }); [[-4.6, -4.4, -3.4, 0.6], [0, -5.6, 0, 1.4], [4.6, -4.4, 3.4, 0.6]].forEach(function (l) { line(g, l, css(S2('#d08f4a')), 1); }); }); }
function tongs(g, L, op) {      // 손이 (0,0), 끝은 위로. op 벌어진 만큼
  [-1, 1].forEach(function (s) { part(g, function (g) { g.moveTo(0, 4); g.quadraticCurveTo(s * (3 + op * 1.6), -L * 0.4, s * (1.4 + op), -L + 6); g.quadraticCurveTo(s * (6.4 + op), -L + 1, s * (2 + op), -L - 4); g.lineTo(s * (op - 0.4), -L - 1); g.quadraticCurveTo(s * (1.6 + op), -L + 2, s * (op - 1.6), -L + 6); g.quadraticCurveTo(s * op * 1.2, -L * 0.4, s * -2.4, 3); g.closePath(); }, s < 0 ? S1(KN.steel) : KN.steel, { sd: 1.2, hl: 0.8 }); }); part(g, circ(0, 4, 2.8), KN.gold, { sd: 0.9 });
}
knight('pirate', { draw: function (g, pose, step) {
  g.translate(-1, 0); upper(g, pose, function () { kArm(g, 22.6, 42, 17, 50, { back: 1 }); });
  kLegs(g, step); kBody(g, pose, { skirt: '#5d6a78' });
  upper(g, pose, function () {
    kHelm(g, pose, { dome: toque, hs: 0.76, hy: 0.6, hx: -3 });
    var h = pose === 'atk' ? [38, 45] : pose === 'cast' ? [45, 35] : pose === 'hit' ? [44, 48] : [46.6, 46.6];
    at0(g, h[0], h[1], pose === 'atk' ? 1.3 : pose === 'cast' ? 0.2 : pose === 'hit' ? 0.6 : 0.14, 1, 0, function (g) { tongs(g, pose === 'atk' ? 21 : pose === 'cast' ? 24 : 31, pose === 'atk' ? 5 : pose === 'cast' ? 4 : 2.6); if (pose !== 'atk' && pose !== 'cast') croissant(g, 0, -33, 0.78, 0.2); }); kArm(g, 40, 42, h[0], h[1]);
  });
}, fall: function (g) { kFall(g, function (g, p) { g.translate(0, 8); kHelm(g, p, { dome: toque, hs: 0.86 }); }); } });

// 하얀 말기사: 설탕옷이 흘러내린 통통한 말. 갈기도 꼬리도 크림이다
function pony(g, pose, step) {
  var at = pose === 'atk', ht = pose === 'hit', hx = at ? 1.6 : ht ? -1.4 : 0, hy = at ? 1.4 : ht ? -1.6 : 0, u = [[17, step === 1 ? 2.4 : 0, 1], [40.6, step === 2 ? 2.4 : 0, 1], [23, step === 2 ? 2.4 : 0, 0], [46, at ? 5 : step === 1 ? 2.4 : 0, 0]];
  part(g, function (g) { g.moveTo(14, 42); g.quadraticCurveTo(3, 39, 4.6, 49); g.quadraticCurveTo(8, 51, 4.6, 57); g.quadraticCurveTo(13, 57, 13, 50); g.closePath(); }, KN.w, { sd: 1.8 });
  u.forEach(function (L) { part(g, function (g) { RR(g, L[0] - 3, 49, 6, 9.6 - L[1], 2); }, L[2] ? S1(KN.A) : KN.a, { sd: 1.2 }); part(g, function (g) { RR(g, L[0] - 3.4, 57 - L[1], 7, 4, 1.4); }, KN.dk, { sd: 0.8 }); });
  part(g, function (g) { blob(g, [11, 46, 14, 38.6, 28, 37, 42, 38, 50, 42, 49, 51, 38, 55, 22, 55, 12, 52]); }, KN.a, { sd: 3 });
  part(g, function (g) { g.moveTo(12.6, 40); g.quadraticCurveTo(27, 35.4, 43, 38.4); g.lineTo(44.6, 48); g.quadraticCurveTo(43, 53, 40.4, 49.4); g.quadraticCurveTo(38, 47.4, 36.4, 51); g.quadraticCurveTo(34, 57, 31.4, 51.4); g.quadraticCurveTo(29, 48, 27, 52); g.quadraticCurveTo(24.4, 56, 21.8, 51); g.quadraticCurveTo(19, 47.6, 17.4, 52); g.quadraticCurveTo(14, 55.4, 11.6, 49); g.closePath(); }, KN.bake, { sd: 2.4, hl: 1 });      // 흘러내린 설탕옷
  [[17, 44, '#f4d06a'], [22.4, 47.6, '#fff7e6'], [28.4, 44.4, '#e58a7a'], [34.6, 48, '#f4d06a'], [39.6, 43.6, '#fff7e6']].forEach(function (d, i) { line(g, [d[0] - 1, d[1] + (i % 2 ? 1 : -0.8), d[0] + 1, d[1] + (i % 2 ? -1 : 0.8)], M(d[2]), 1.5); });
  part(g, function (g) { g.moveTo(39, 44); g.quadraticCurveTo(41, 32 + hy, 45 + hx, 27 + hy); g.lineTo(53 + hx, 31 + hy); g.quadraticCurveTo(51, 39, 49.6, 46); g.closePath(); }, KN.a, { sd: 2.2 });
  part(g, function (g) { blob(g, [43 + hx, 27 + hy, 46 + hx, 21.6 + hy, 53 + hx, 22.6 + hy, 61 + hx, 30.6 + hy, 60.4 + hx, 36.6 + hy, 54.6 + hx, 37 + hy, 46 + hx, 33 + hy]); }, KN.a, { sd: 2 });
  part(g, function (g) { poly(g, [46.4 + hx, 23.4 + hy, 45 + hx, 16.6 + hy, 50.6 + hx, 22 + hy]); }, KN.a, { sd: 0.8 });
  part(g, function (g) { blob(g, [46.4 + hx, 22.4 + hy, 52 + hx, 21.8 + hy, 57 + hx, 26 + hy, 56.4 + hx, 29 + hy, 50 + hx, 27 + hy]); }, KN.gold, { sd: 1 });
  if (ht) line(g, [52.4 + hx, 28.6 + hy, 54.8 + hx, 30 + hy, 52.4 + hx, 31.4 + hy], IK(KN.a), 1); else { dot(g, 53.6 + hx, 30 + hy, 1.7, '#241a28'); dot(g, 53.1 + hx, 29.3 + hy, 0.6, '#fff'); } dot(g, 59.4 + hx, 33 + hy, 0.7, IK(KN.a));
  [[45, 23, 1], [41.6, 29, 1.1], [39, 36, 1.1]].forEach(function (p) { part(g, circ(p[0] + hx * 0.8, p[1] + hy * 0.8, 3.7 * p[2]), KN.w, { sd: 1.2, hl: 0.8 }); });
}
knight('darkKnight', { draw: function (g, pose, step) {
  g.translate(-1, 0);
  function lance() { var h = pose === 'atk' ? [25, 37] : pose === 'cast' ? [36, 34] : [35.4, 38]; at0(g, h[0], h[1], pose === 'atk' ? 1.42 : pose === 'cast' ? 0.36 : pose === 'hit' ? 0.3 : 0.52, 0.76, 0, function (g) { whisk(g, pose === 'atk' ? 23 : pose === 'cast' ? 20 : 25, 0.9); }); return h; }
  pony(g, pose, step);
  upper(g, pose, function () {
    part(g, function (g) { g.moveTo(17, 27); g.quadraticCurveTo(6 - pA(pose) * 2, 30, 4.6 - pA(pose) * 2, 40); g.quadraticCurveTo(9, 37.6, 11, 41); g.quadraticCurveTo(14, 37, 19, 39); g.closePath(); }, KN.red, { sd: 1.8 });
    part(g, function (g) { blob(g, [16, 30, 22, 26.6, 31, 28, 33, 36, 31, 42, 19, 42, 16, 37]); }, KN.a, { sd: 2 }); lattice(g, function (g) { E(g, 26, 35, 4.8, 4.6); }, KN.bake, 3.4);
    part(g, cap(25.6, 41, 28.6, 48, 3), KN.A, { sd: 1.2 }); part(g, el(30, 50, 4.2, 2.4), KN.a, { sd: 1 });
    kHelm(g, pose, { hs: 0.68, hx: -7, hy: -9.4, top: function (g) { part(g, function (g) { g.moveTo(28, 9); g.quadraticCurveTo(24, -5, 9, -1); g.quadraticCurveTo(14, 2, 9, 6); g.quadraticCurveTo(18, 5, 24, 12); g.closePath(); }, KN.red, { sd: 1.6 }); } });
    var h = lance(); part(g, cap(29, 31.4, h[0], h[1], 2.4), KN.A, { sd: 1 }); part(g, el(28.4, 31, 4.2, 3.6, 0.3), KN.a, { sd: 1.2 }); part(g, circ(h[0], h[1], 2.6), KN.bake, { sd: 0.7 });
  });
}, fall: function (g) { kFall(g, function (g, p) { kHelm(g, p, { top: function (g) { part(g, function (g) { g.moveTo(28, 9); g.quadraticCurveTo(24, -9, 9, -5); g.quadraticCurveTo(14, 0, 9, 6); g.quadraticCurveTo(18, 5, 24, 12); g.closePath(); }, KN.red, { sd: 1.6 }); } }); }); } });

// 사제 셋이 함께 쓰는 긴 옷과 두건
function robe(g, pose, step, o) {
  o = o || {}; var k = step ? 1.4 : 0; upper(g, pose, function () {
    part(g, function (g) { g.moveTo(24, 36); g.quadraticCurveTo(31, 33.6, 39, 36); g.quadraticCurveTo(44, 47, 50, 57 - (step === 2 ? k : 0)); g.quadraticCurveTo(48, 61.6, 43, 60); g.quadraticCurveTo(37, 62.6, 31.6, 60.4); g.quadraticCurveTo(25, 62.6, 20, 60); g.quadraticCurveTo(15, 61.6, 13.4, 57 - (step === 1 ? k : 0)); g.quadraticCurveTo(20, 47, 24, 36); g.closePath(); }, o.c || KN.a, { sd: 4, hl: 1.1 });
    curve(g, 15, 56, 31, 61, 48.6, 56, M(o.trim || KN.gold), 1.8);
    lattice(g, function (g) { poly(g, [28.4, 38, 36, 38, 37.6, 57.4, 27, 57.4]); }, o.st || KN.bake, 3.8);
  });
}
function hood(g, pose, o) {      // 두건. o.tip 뒤로 넘어가는 끝
  o = o || {}; part(g, function (g) { g.moveTo(31, 6.4); g.quadraticCurveTo(21, 3, 12, 8); g.quadraticCurveTo(18, 9.4, 17, 13); g.quadraticCurveTo(11, 21, 13, 34); g.quadraticCurveTo(20, 41.6, 31, 40.6); g.quadraticCurveTo(43, 41, 47.6, 33); g.quadraticCurveTo(51, 10, 31, 6.4); g.closePath(); }, o.c || KN.a, { sd: 3.6, hl: 1.2, gl: function (g) { E(g, 21.6, 14.4, 2.4, 4, 0.7); } });
  part(g, function (g) { blob(g, [22, 26, 25, 17.6, 35, 15.6, 45, 20, 46, 29, 38, 36, 27, 35]); }, KN.slit, { sd: 0, hl: 0 }); curve(g, 23.4, 21.6, 26, 15, 36, 15.2, M(o.trim || KN.gold), 1.5);
  if (o.face) o.face(g); else kEyes(g, pose, 31.6, 26, o); 
}

// 꿀물 사제: 제 몸 반만 한 꿀단지를 안고 국자로 떠먹인다
function honeyPot(g) {
  part(g, function (g) { blob(g, [-12, 0, -11, -9, -7, -12, 7, -12, 11, -9, 12, 0, 8, 10, -8, 10]); }, KN.gold, { sd: 3.6, hl: 1.4, gl: function (g) { E(g, -6.6, -3, 1.6, 4, 0.2); } });
  part(g, function (g) { g.moveTo(-9, -12.6); g.lineTo(9, -12.6); g.quadraticCurveTo(11.4, -6, 8.6, -2); g.quadraticCurveTo(6.6, 0, 5.4, -4); g.quadraticCurveTo(3, -7, 1.4, -1); g.quadraticCurveTo(0, 5, -2.6, 0); g.quadraticCurveTo(-3, -5, -5.6, -4); g.quadraticCurveTo(-7, 1, -9, -3); g.closePath(); }, '#ffcf4a', { sd: 1.2, hl: 1 });
  part(g, function (g) { RR(g, -10, -15.4, 20, 4.4, 2); }, KN.bake, { sd: 1.2 });
}
knight('darkPriest', { draw: function (g, pose, step) {
  robe(g, pose, step); upper(g, pose, function () {
    hood(g, pose);
    at0(g, 21, 49, pose === 'hit' ? -0.3 : -0.06, pose === 'cast' ? 0.98 : 0.92, 0, honeyPot); part(g, cap(38, 40, 31, 51, 2.6), KN.A, { sd: 1 }); part(g, circ(30, 51.6, 3), KN.bake, { sd: 0.8 }); part(g, circ(10.6, 50, 3), S1(KN.bake), { sd: 0.8 });
    var h = pose === 'atk' ? [42, 38] : pose === 'cast' ? [48, 29] : pose === 'hit' ? [47, 46] : [48.6, 42];
    at0(g, h[0], h[1], pose === 'atk' ? 1 : pose === 'cast' ? 0.1 : 0.12, 1, 0, function (g) { part(g, cap(0, 7, 0, -14, 1.4), KN.wood, { sd: 0.7 }); part(g, function (g) { g.moveTo(-6, -20.6); g.lineTo(6, -20.6); g.quadraticCurveTo(6, -12.4, 0, -12.4); g.quadraticCurveTo(-6, -12.4, -6, -20.6); g.closePath(); }, KN.steel, { sd: 1.6 }); part(g, el(0, -20.6, 5.6, 2), '#ffcf4a', { sd: 0.6 }); });
    kArm(g, 40.6, 40, h[0], h[1]);
  });
}, lite: function (g, pose) { halo(g, 21, 45, pose === 'cast' ? 20 : 13, '#ffd257', pose === 'cast' ? 0.6 : 0.34); if (pose === 'cast') { shine(g, 47, 7, 4, '#fff1b0'); shine(g, 12, 32, 2.6, '#fff1b0'); } }, fall: function (g) { kFall(g, function (g, p) { hood(g, p); }); at0(g, 50, 46, 1.2, 0.5, 0, honeyPot); } });

// 화덕 사제: 등에 진 작은 화덕이 몸보다 크다. 굴뚝에서 불티가 난다
function bricks(g, f, x0, y0, x1, y1, c, h) { part(g, f, c, { sd: 3.4, hl: 1.2 }); g.save(); g.beginPath(); f(g); g.clip(); for (var y = y0, k = 0; y < y1; y += h, k++) { line(g, [x0, y, x1, y], css(S2(c)), 0.9); for (var x = x0 + (k % 2 ? h : 0); x < x1; x += h * 2) line(g, [x, y, x, y + h], css(S2(c)), 0.9); } g.restore(); g.beginPath(); f(g); g.lineWidth = 1.05; g.strokeStyle = IK(c); g.stroke(); }
var BRK = '#b5654a';
function flame(g, x, y, s, c) { at0(g, x, y, 0, s, s, function (g) { part(g, function (g) { g.moveTo(0, 4); g.quadraticCurveTo(-7, 3, -5, -4); g.quadraticCurveTo(-3.4, -3, -3, -5); g.quadraticCurveTo(-3, -10, 1.6, -13); g.quadraticCurveTo(1.4, -8.4, 3.6, -7); g.quadraticCurveTo(7.4, -2, 5, 2); g.quadraticCurveTo(3, 4.4, 0, 4); g.closePath(); }, c || '#ff8a2e', { sd: 1.4, hl: 0.8, ln: 0.8 }); part(g, function (g) { g.moveTo(0, 3); g.quadraticCurveTo(-3.6, 2, -2, -2); g.quadraticCurveTo(0, -4, 0.4, -7); g.quadraticCurveTo(4, -2, 3, 1); g.quadraticCurveTo(2, 3, 0, 3); g.closePath(); }, '#ffd95a', { flat: 1, ln: 0 }); }); }
knight('cultist', { draw: function (g, pose, step) {
  g.translate(2.4, 0); upper(g, pose, function () {
    bricks(g, function (g) { RR(g, 9, 5, 9, 13, 1); }, 9, 7, 18, 18, BRK, 3.6); part(g, function (g) { RR(g, 7, 3.4, 13, 4.4, 1.4); }, KN.A, { sd: 1 });
    bricks(g, function (g) { g.moveTo(1, 53); g.lineTo(1, 30); g.quadraticCurveTo(2, 14, 17, 13); g.quadraticCurveTo(33, 14, 34, 30); g.lineTo(34, 53); g.closePath(); }, 1, 15.6, 34, 53, BRK, 4.6);
    part(g, function (g) { g.moveTo(3.4, 45); g.lineTo(3.4, 35); g.quadraticCurveTo(4, 27.6, 10.6, 27); g.quadraticCurveTo(17.6, 27.6, 18, 35); g.lineTo(18, 45); g.closePath(); }, '#2a1210', { sd: 0, hl: 0 }); flame(g, 10.6, 41, 0.86);
  });
  robe(g, pose, step, { c: '#e6d3b0', st: '#8a4a34', trim: BRK });
  upper(g, pose, function () {
    at0(g, 33, 42, 0, 0.88, 0, function (g) { g.translate(-31, -40); hood(g, pose, { c: '#e6d3b0', trim: BRK, col: '#ffb052' }); });
    curve(g, 25, 41, 27, 47, 24.6, 53, M(KN.dk), 2); 
    var h = pose === 'atk' ? [44, 44] : pose === 'cast' ? [47, 32] : pose === 'hit' ? [45, 48] : [47.6, 46.6];
    at0(g, h[0], h[1], pose === 'atk' ? 1.2 : pose === 'cast' ? 0.12 : 0.18, 1, 0, function (g) { var L = pose === 'atk' ? 14 : 24; part(g, cap(0, 9, 0, -L, 1.3), KN.steelD, { sd: 0.6 }); part(g, function (g) { g.moveTo(-1.4, -L + 2); g.lineTo(-1.6, -L - 6); g.quadraticCurveTo(0, -L - 10, 6, -L - 7); g.quadraticCurveTo(2.4, -L - 6, 2, -L + 2); g.closePath(); }, '#ff7a34', { sd: 1.2 }); });
    kArm(g, 41, 41, h[0], h[1]);
  });
}, lite: function (g, pose) { var b = pose === 'cast'; halo(g, 13, 38, b ? 20 : 13, '#ff9a3a', b ? 0.7 : 0.5); [[15, 2, 1.3], [22, 3, 1], [9, 4, 0.9], [27, 8, 1]].forEach(function (p) { dot(g, p[0], p[1] + 2, p[2] * (b ? 1.5 : 1), '#ffd36a'); }); if (b) halo(g, 51, 12, 12, '#ffb04a', 0.6); }, fall: function (g) { kFall(g, function (g, p) { hood(g, p, { c: '#e6d3b0', trim: BRK, col: '#ffb052' }); }); } });

// 불티 사제: 재를 치던 체로 불티를 친다. 촛대처럼 뾰족한 모자
knight('emberSeer', { draw: function (g, pose, step) {
  g.translate(-2, 0); robe(g, pose, step, { c: '#efe0c4', st: '#d2573c', trim: '#d2573c' });
  var sx = pose === 'atk' ? 47 : 44, sy = pose === 'cast' ? 11 : pose === 'atk' ? 20 : pose === 'hit' ? 24 : 13, r = pose === 'atk' ? 0.5 : pose === 'hit' ? 0.5 : -0.1;
  upper(g, pose, function () {
    at0(g, 26, 42.6, -0.06, 0.8, 0, function (g) { g.translate(-31, -40);
      part(g, function (g) { g.moveTo(14, 18); g.quadraticCurveTo(14, 4, 15, -5); g.quadraticCurveTo(17, -10, 22.6, -7); g.quadraticCurveTo(39, 4, 47, 18); g.quadraticCurveTo(31, 24, 14, 18); g.closePath(); }, KN.a, { sd: 4, hl: 1.2 }); curve(g, 16, 6, 25, 10, 35.6, 5, M(KN.red), 2.6); curve(g, 16, -1.4, 21, 0.4, 27, -3, M(KN.red), 2.2);
      hood(g, pose, { trim: KN.red, col: '#ffc06a' }); });
    part(g, cap(18, 42, 16, 50, 2.6), S1(KN.A), { sd: 1 }); part(g, circ(16, 51, 2.9), S1(KN.bake), { sd: 0.8 });
    at0(g, sx, sy, r, 1, 0, function (g) {      // 둥근 체
      part(g, function (g) { g.moveTo(-15, -2); g.quadraticCurveTo(-15, 7, 0, 7); g.quadraticCurveTo(15, 7, 15, -2); g.closePath(); }, KN.wood, { sd: 2, hl: 1 }); part(g, el(0, -2, 15, 5), '#e0a765', { sd: 1 }); part(g, el(0, -1.6, 12.4, 3.6), '#8a2a1c', { sd: 0, hl: 0 });
      [[-7, -2, 2.2], [0, -3, 3], [7, -2, 2.2], [-3, -0.4, 2], [4, -0.2, 2]].forEach(function (p) { dot(g, p[0], p[1], p[2], '#ff9a3a'); }); [[0, -3.4, 1.6], [-6.6, -2.4, 1], [6.8, -2.4, 1]].forEach(function (p) { dot(g, p[0], p[1], p[2], '#ffe88a'); });
    });
    part(g, cap(36, 42, sx - 1, sy + 10, 2.6), KN.A, { sd: 1 }); kPad(g, 36, 41, 0.2); part(g, circ(sx - 0.6, sy + 7.6, 3), KN.bake, { sd: 0.8 });
  });
}, lite: function (g, pose) { var b = pose === 'cast', x = pose === 'atk' ? 46 : 41, y = pose === 'cast' ? 10 : pose === 'atk' ? 24 : 14; halo(g, x, y, b ? 22 : 15, '#ffa040', b ? 0.66 : 0.4); [[14, 12, 1.4], [8, 19, 1], [16, 23, 1.1], [10, 30, 1.3], [17, 36, 0.9], [12, 42, 0.9]].forEach(function (p) { dot(g, x + p[0], y + p[1], p[2] * 1.9, 'rgba(255,120,40,.5)'); dot(g, x + p[0], y + p[1], p[2], '#ffe07a'); }); }, fall: function (g) { kFall(g, function (g, p) { hood(g, p, { trim: KN.red, col: '#ffc06a' }); }); } });

// 부푼 반죽: 터지기 직전인데 저는 터지기 싫다. 끈으로 동여맨 몸이 비어져 나온다
var DOUGH = '#f3dcae';
add('knight_boomer', { g: 'knight', glow: function (g, p) { kGlow(g); if (p === 'cast') halo(g, 32, 34, 31, '#ff8a4a', 0.5); }, lite: function (g, p) { if (p === 'die') return kFallLite(g); if (p === 'cast') halo(g, 32, 38, 24, '#ff7a3a', 0.35); }, draw: function (g, pose, step) {
  fit95(g); var c = pose === 'cast' ? '#f6c08e' : DOUGH;
  if (pose === 'die') {      // 팡: 납작한 반죽과 안도한 얼굴
    part(g, function (g) { blob(g, [3, 60, 8, 54, 20, 55, 27, 51, 38, 54, 48, 52, 60, 58, 54, 62, 40, 60, 30, 62, 14, 61.6]); }, DOUGH, { sd: 2 }); curve(g, 25, 56, 27, 58, 29, 56, IK(DOUGH), 1.1); curve(g, 34, 56, 36, 58, 38, 56, IK(DOUGH), 1.1); curve(g, 30, 58.4, 31.6, 60, 33.4, 58.4, IK(DOUGH), 1);
    [[16, 34, 0.9, 0], [46, 30, 1, 0], [31, 22, 1.1, 0], [54, 43, 0.6, 0], [8, 46, 0.6, 0]].forEach(function (p) { puff(g, p[0], p[1], p[2]); }); return;
  }
  var sq = pose === 'cast' ? 1.1 : pose === 'hit' ? 1.05 : pose === 'atk' ? 1.02 : 0.98, sy = pose === 'hit' ? 0.9 : pose === 'cast' ? 1.02 : step ? 0.95 : 0.98; 
  [[22, step === 1 ? 2 : 0], [41, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0], 58.4 - L[1], 6.4, 3.4), S1(DOUGH), { sd: 1 }); });
  g.translate(32, 58); g.scale(sq, sy); g.rotate(pose === 'atk' ? 0.1 : pose === 'hit' ? -0.12 : 0); g.translate(-32, -58);
  part(g, function (g) { blob(g, [4, 38, 2, 31, 7, 29, 9, 40]); }, S1(c), { sd: 1 }); 
  part(g, function (g) { blob(g, [7, 44, 7, 25, 17, 14, 32, 11.6, 47, 14, 57, 25, 57.6, 44, 48, 56, 32, 58.6, 16, 56]); }, c, { sd: 6, hl: 1.6, gl: function (g) { E(g, 16, 24, 2.6, 5.6, 0.7); } });
  part(g, function (g) { blob(g, [20, 15, 18, 7, 24, 3, 31, 5.6, 38, 2.6, 45, 7, 43, 15, 32, 17.6]); }, c, { sd: 2, hl: 1 }); part(g, function (g) { g.moveTo(17.6, 13.6); g.quadraticCurveTo(32, 19.6, 46, 13); g.lineTo(46.4, 16.8); g.quadraticCurveTo(32, 23, 17.4, 17.2); g.closePath(); }, KN.red, { sd: 0.9 }); part(g, function (g) { poly(g, [44, 14.6, 53, 9, 55, 14.6, 47, 17.4]); poly(g, [45, 16, 52, 21, 48, 24, 43.6, 17.8]); }, KN.red, { sd: 1 });      // 동여맨 주둥이
  [[13, 47, 3], [50, 50, 2.4], [53, 30, 2]].forEach(function (b) { part(g, circ(b[0], b[1], b[2]), lt(m(c), 0.24), { sd: 0.8, ln: 0.7 }); });      // 기포
  var ey = 34, hurt = pose === 'hit';
  [[29, 1], [43.4, 0.9]].forEach(function (e, i) { if (hurt) { line(g, i ? [e[0] + 2.4, ey - 2.6, e[0] - 2, ey, e[0] + 2.4, ey + 2.6] : [e[0] - 2.4, ey - 2.6, e[0] + 2, ey, e[0] - 2.4, ey + 2.6], IK(c), 1.6); return; } part(g, el(e[0], ey, 4.2 * e[1], 5), '#fffaf0', { sd: 0.8, hl: 0, ln: 0.9 }); dot(g, e[0] + 0.8, ey + 0.8, 2.3, '#2a1a1c'); dot(g, e[0], ey - 0.6, 0.9, '#fff'); line(g, i ? [e[0] - 3.4, ey - 8.6, e[0] + 3, ey - 5.8] : [e[0] - 3, ey - 5.8, e[0] + 3.4, ey - 8.6], IK(c), 1.6); });
  if (pose === 'cast') part(g, el(36.6, 46, 3.4, 4.4), '#7a2a24', { sd: 0, hl: 0 }); else { g.beginPath(); g.moveTo(30.6, 46.6); g.quadraticCurveTo(33, 42.6, 36, 45); g.quadraticCurveTo(39, 47.6, 42.6, 45); g.lineWidth = 1.6; g.strokeStyle = IK(c); g.lineCap = 'round'; g.stroke(); }
  [[23.6, 41], [49, 41]].forEach(function (t) { part(g, function (g) { g.moveTo(t[0], t[1] - 4); g.quadraticCurveTo(t[0] + 3.4, t[1] + 2, t[0], t[1] + 3.4); g.quadraticCurveTo(t[0] - 3.4, t[1] + 2, t[0], t[1] - 4); g.closePath(); }, '#7ec8ee', { sd: 0.6, ln: 0.8 }); });
} }); wear('boomer', { sprite: 'knight_boomer', old: 'boomer' });

// 화덕 덩이: 다리 달린 벽돌 화덕. 벌어진 문이 입이고, 곁에 서면 덴다
add('knight_magma', { g: 'knight', glow: function (g, p) { halo(g, 34, 40, 30, '#ff8a3a', p === 'cast' ? 0.6 : 0.34); }, lite: function (g, p) { halo(g, p === 'die' ? 30 : 36, p === 'die' ? 54 : 44, p === 'cast' ? 24 : 16, '#ff9a3a', p === 'cast' ? 0.7 : 0.44); }, draw: function (g, pose, step) {
  fit95(g);
  if (pose === 'die') {      // 벽돌은 무너지고 반죽 둘이 구워지다 말고 빠져나온다
    [[10, 56, -0.2], [20, 58, 0.1], [47, 57, 0.2], [55, 55, -0.3], [31, 57.6, 0], [15, 50, 0.4], [50, 49.6, -0.2], [38, 52, 0.12], [27, 51, -0.16]].forEach(function (b) { at0(g, b[0], b[1], b[2], 1, 0, function (g) { part(g, function (g) { RR(g, -6, -3.4, 12, 6.8, 1.2); }, BRK, { sd: 1.4 }); }); });
    [[23, 38, 1], [42, 40, 0.86]].forEach(function (d) { at0(g, d[0], d[1], 0, d[2], 0, function (g) { part(g, function (g) { blob(g, [-10, 4, -9, -7, 0, -10, 9, -7, 10, 4, 0, 8]); }, DOUGH, { sd: 2.4 }); dot(g, -2, -1, 1.5, '#2a1a1c'); dot(g, 4.4, -1, 1.5, '#2a1a1c'); curve(g, -1, 3.4, 1.4, 2, 3.6, 3.4, IK(DOUGH), 1); }); }); return;
  }
  g.translate(32, 60); g.scale(0.95, 0.94); g.translate(-32, -60); var a = pose === 'atk' ? 0.1 : pose === 'hit' ? -0.1 : 0;
  [[19, step === 1 ? 2.4 : 0], [44, step === 2 ? 2.4 : 0]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 4.6, 49, 9.2, 9 - L[1], 2); }, S1(BRK), { sd: 1.2 }); part(g, function (g) { RR(g, L[0] - 6.4, 56 - L[1], 14, 5, 2); }, KN.A, { sd: 1.2 }); });
  g.translate(32, 54); g.rotate(a); g.translate(-32, -54);
  part(g, cap(9, 38, 4.6, 48, 3), S1(BRK), { sd: 1 }); part(g, circ(5, 49, 3.8), S1(KN.bake), { sd: 1 });
  bricks(g, function (g) { RR(g, 14, 0.6, 11, 17, 1); }, 14, 3, 25, 18, BRK, 4); part(g, function (g) { RR(g, 11.6, -1, 16, 5, 1.6); }, KN.A, { sd: 1 });
  bricks(g, function (g) { g.moveTo(6, 54); g.lineTo(6, 32); g.quadraticCurveTo(7, 12, 32, 11.4); g.quadraticCurveTo(57, 12, 58, 32); g.lineTo(58, 54); g.closePath(); }, 6, 15, 58, 54, BRK, 6);
  part(g, function (g) { RR(g, 4, 50, 56, 5.6, 2); }, KN.A, { sd: 1.4 });
  var o = pose === 'cast' || pose === 'atk' ? 1 : 0;
  part(g, function (g) { g.moveTo(19, 50); g.lineTo(19, 41 - o * 2); g.quadraticCurveTo(21, 34 - o * 3, 37, 34 - o * 3); g.quadraticCurveTo(53, 34 - o * 3, 55, 41 - o * 2); g.lineTo(55, 50); g.closePath(); }, KN.A, { sd: 1.4 });
  part(g, function (g) { g.moveTo(22, 50); g.lineTo(22, 42 - o * 2); g.quadraticCurveTo(24, 37 - o * 3, 37, 37 - o * 3); g.quadraticCurveTo(50, 37 - o * 3, 52, 42 - o * 2); g.lineTo(52, 50); g.closePath(); }, '#7a1c10', { sd: 0, hl: 0 });
  part(g, function (g) { g.moveTo(22, 50); g.lineTo(22, 46); [[26, 42], [29, 46], [33, 40 - o * 2], [37, 45], [41, 39.6 - o * 2], [45, 46], [48.6, 42], [52, 46.6]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.lineTo(52, 50); g.closePath(); }, '#ff8a2e', { flat: 1, ln: 0 }); part(g, function (g) { poly(g, [26, 50, 28, 46.6, 32, 48, 35, 44, 39, 48, 43, 45, 47, 50]); }, '#ffe07a', { flat: 1, ln: 0 });
  [[24.6, 1], [31, 1], [37.6, 1], [44, 1], [49.4, 0.8]].forEach(function (t) { var y = (t[0] > 30 && t[0] < 45 ? 36.8 : 38.6) - o * 3; part(g, function (g) { poly(g, [t[0] - 2.4, y, t[0] + 2.4, y, t[0], y + 4 * t[1]]); }, KN.a, { sd: 0.5, ln: 0.8 }); });
  [[28.6, 25], [46, 25]].forEach(function (e, i) { if (pose === 'hit') { line(g, i ? [e[0] + 3, e[1] - 3, e[0] - 2, e[1], e[0] + 3, e[1] + 3] : [e[0] - 3, e[1] - 3, e[0] + 2, e[1], e[0] - 3, e[1] + 3], '#2a1010', 2); return; } part(g, function (g) { if (i) poly(g, [e[0] - 5, e[1] - 1, e[0] + 5, e[1] - 5, e[0] + 4.6, e[1] + 3, e[0] - 4, e[1] + 3.6]); else poly(g, [e[0] - 5, e[1] - 5, e[0] + 5, e[1] - 1, e[0] + 4, e[1] + 3.6, e[0] - 4.6, e[1] + 3]); }, '#ffd45a', { flat: 1, ln: 1.4 }); dot(g, e[0] + (i ? -0.6 : 1), e[1] + 0.6, 1.8, '#5a1408'); });
  var hx = pose === 'atk' ? 60 : pose === 'cast' ? 60 : 58, hy = pose === 'atk' ? 36 : pose === 'cast' ? 26 : 47; part(g, cap(55, 38, hx - 1, hy, 3), BRK, { sd: 1 }); part(g, circ(hx - 1, hy, 4), KN.bake, { sd: 1 });
} }); wear('magma', { sprite: 'knight_magma', old: 'magma' });

// 빵 상자 도깨비: 뚜껑에 이빨이 난 나무 빵 상자. 혀 대신 행주
add('knight_mimic', { g: 'knight', glow: kGlow, lite: function (g, p) { if (p === 'die') kFallLite(g); }, draw: function (g, pose, step) {
  fit95(g); var die = pose === 'die', op = pose === 'atk' ? 1.35 : pose === 'cast' ? 1.1 : pose === 'hit' ? 0.35 : die ? 1.15 : 0.85, WD = '#c58a4e', hop = step ? 2 : 0; g.translate(0, -hop);
  if (!die) [[17, 0], [44, 0]].forEach(function (L, i) { part(g, el(L[0] + 2, 59.6 + hop * (step === 1 + i ? 0 : 1), 5, 2.6), KN.dk, { sd: 0.8 }); });
  // 속
  part(g, function (g) { poly(g, [9, 40, 55, 40, 52, 20 - op * 4, 14, 18 - op * 5]); }, '#3a1a1c', { sd: 0, hl: 0 });
  // 바게트와 둥근 빵이 삐져나온다
  at0(g, 46, 35, 0.75, 0.96, 0, function (g) { part(g, function (g) { RR(g, -5, -20, 10, 30, 5); }, '#c98a48', { sd: 2.4 }); [[-12], [-5], [2]].forEach(function (y) { line(g, [-2.4, y[0] + 2, 2.6, y[0] - 2], M('#f3dba8'), 2); }); });
  // 뚜껑: 뒤로 젖혀진 둥근 뚜껑
  at0(g, 10, 38, -op * 0.42, 1, 0, function (g) {
    part(g, function (g) { g.moveTo(-3, 1); g.lineTo(-3, -8); g.quadraticCurveTo(0, -19, 22, -19); g.quadraticCurveTo(46, -19, 48, -8); g.lineTo(48, 1); g.closePath(); }, WD, { sd: 3.6, hl: 1.2, gl: function (g) { E(g, 10, -13, 5, 1.4, -0.3); } });
    line(g, [-2, -7, 47, -7], css(S2(WD)), 1); line(g, [1, -13, 44, -13], css(S1(WD)), 0.9); [[7], [37]].forEach(function (x) { part(g, function (g) { RR(g, x[0], -18.4, 4.6, 19.4, 1); }, KN.gold, { sd: 1 }); });
    [2, 10, 18, 26, 34, 42].forEach(function (x, i) { part(g, function (g) { poly(g, [x - 3.6, 0.6, x + 3.6, 0.6, x + 0.4, 7.4 - (i % 2)]); }, KN.w, { sd: 0.8, ln: 0.9 }); });
    [[24, -6.6], [38, -6.6]].forEach(function (e, i) { if (pose === 'hit' || die) { line(g, i ? [e[0] + 3, e[1] - 3, e[0] - 2, e[1], e[0] + 3, e[1] + 3] : [e[0] - 3, e[1] - 3, e[0] + 2, e[1], e[0] - 3, e[1] + 3], '#2a1410', 2); return; } part(g, circ(e[0], e[1], 5.2), KN.eye, { sd: 1, hl: 0, ln: 1.2 }); dot(g, e[0] + 1.4, e[1] + 0.8, 2.5, '#2a1410'); dot(g, e[0] + 0.4, e[1] - 0.6, 0.9, '#fff'); line(g, i ? [e[0] - 4.6, e[1] - 3.6, e[0] + 5, e[1] - 7] : [e[0] - 5, e[1] - 7, e[0] + 4.6, e[1] - 3.6], '#2a1410', 2.2); });
  });
  // 몸통 상자
  part(g, function (g) { RR(g, 7, 38, 50, 21, 2.4); }, WD, { sd: 3.6, hl: 1.2 }); [44.6, 51.6].forEach(function (y) { line(g, [8, y, 56, y], css(S2(WD)), 1); }); [[14], [45]].forEach(function (x) { part(g, function (g) { RR(g, x[0], 37.6, 5, 21.8, 1); }, KN.gold, { sd: 1 }); });
  [11, 19.6, 28, 36.6, 45, 53].forEach(function (x, i) { part(g, function (g) { poly(g, [x - 3.6, 40, x + 3.6, 40, x - 0.2, 32.6 + (i % 2)]); }, KN.w, { sd: 0.8, ln: 0.9 }); });
  if (die) { croissant(g, 14, 57, 0.9, -0.2); croissant(g, 52, 56.4, 0.8, 0.3); at0(g, 32, 56, 0, 0.36, 0, function (g) { loaf(g); }); return; }
  part(g, function (g) { g.moveTo(27, 38); g.lineTo(40, 38); g.quadraticCurveTo(43, 46, 41, 54); g.lineTo(37.6, 51.6); g.lineTo(34.6, 55); g.lineTo(31.6, 51.6); g.lineTo(28, 54); g.quadraticCurveTo(26, 46, 27, 38); g.closePath(); }, KN.red, { sd: 1.4 }); [[30.6, 40, 30.6, 50.4], [36.8, 40, 37, 50.4]].forEach(function (l) { line(g, l, M(KN.w), 1.2); }); line(g, [27.4, 45, 41, 45], M(KN.w), 1.2);
} }); wear('mimic', { sprite: 'knight_mimic', old: 'mimic' });
})();
