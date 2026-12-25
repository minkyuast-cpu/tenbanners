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

// 불티 사제: 재를 치던 체로 불티를 친다. 끝이 처진 밤색 털모자
knight('emberSeer', { draw: function (g, pose, step) {
  g.translate(-0.4, 0); robe(g, pose, step, { c: '#efe0c4', st: '#d2573c', trim: '#d2573c' });
  var sx = pose === 'atk' ? 47 : 44, sy = pose === 'cast' ? 11 : pose === 'atk' ? 20 : pose === 'hit' ? 24 : 13, r = pose === 'atk' ? 0.5 : pose === 'hit' ? 0.5 : -0.1;
  upper(g, pose, function () {
    at0(g, 26, 42.6, -0.06, 0.8, 0, function (g) { g.translate(-31, -40);
      hood(g, pose, { trim: KN.red, col: '#ffc06a' });
      part(g, function (g) { g.moveTo(15, 17); g.quadraticCurveTo(16, 2, 28, -2); g.quadraticCurveTo(16, -7, 7, 1); g.quadraticCurveTo(1, 7, 4, 15); g.lineTo(9, 14.4); g.quadraticCurveTo(9, 9, 13, 6.6); g.closePath(); }, '#6d4a40', { sd: 2, hl: 1 });
      part(g, function (g) { g.moveTo(14.6, 18); g.quadraticCurveTo(14, 0, 31, -2.4); g.quadraticCurveTo(47, 0, 48, 16.6); g.quadraticCurveTo(31, 9, 14.6, 18); g.closePath(); }, '#6d4a40', { sd: 3.4, hl: 1.2 }); part(g, function (g) { g.moveTo(12, 20); g.quadraticCurveTo(31, 9, 50, 18.6); g.quadraticCurveTo(51, 15, 49, 13); g.quadraticCurveTo(31, 4.6, 13.4, 14.6); g.closePath(); }, '#f0a24a', { sd: 1.4 }); part(g, circ(6.4, 16.6, 4), KN.gold, { sd: 1.2 }); });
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

// ───────── 보스가 함께 쓰는 얼굴 ─────────
//   얼굴 하나하나를 따로 그리되 눈 · 눈썹 · 입은 한 손으로. mood: brow 양수면 치켜뜬 화, 음수면 처진 슬픔
function eyes2(g, pose, x, y, o) {
  o = o || {}; var d = o.d || 9, r = o.r || 2.1, k = o.ink || '#2a1c20', sk = o.skin || '#e0a878', lw = o.lw || 1.2;
  [[x, 1, 1], [x + d, 0.86, -1]].forEach(function (e, i) {
    if (pose === 'hit' && !o.nohit) line(g, i ? [e[0] + r, y - r, e[0] - r, y, e[0] + r, y + r] : [e[0] - r, y - r, e[0] + r, y, e[0] - r, y + r], k, lw * 1.1);
    else if (o.shut || pose === 'die') { g.beginPath(); g.arc(e[0], y + (o.sad ? -1.6 : 1.4), r * 1.15, o.sad ? 0.3 : 3.5, o.sad ? 2.85 : 5.9); g.lineWidth = lw * 1.1; g.lineCap = 'round'; g.strokeStyle = k; g.stroke(); }
    else {
      if (o.bag) { g.fillStyle = css(sh1(m(sk)), 0.8); g.beginPath(); E(g, e[0], y + r * 1.35, r * 1.4, r * 0.75); g.fill(); }
      if (o.white) { part(g, el(e[0], y, r * 1.45 * e[1], r * 1.6), '#fffaf0', { sd: 0.5, hl: 0, ln: lw * 0.7 }); }
      g.fillStyle = k; g.beginPath(); E(g, e[0] + (o.white ? 0.5 : 0), y, r * e[1] * (o.white ? 0.66 : 1), r * (o.white ? 0.76 : 1.35)); g.fill();
      if (o.iris) { g.save(); g.beginPath(); E(g, e[0], y, r * e[1], r * 1.35); g.clip(); g.fillStyle = M(o.iris); g.beginPath(); E(g, e[0] + 0.1, y + r * 0.52, r * 0.62 * e[1], r * 0.6); g.fill(); g.restore(); }
      dot(g, e[0] - r * 0.25, y - r * 0.5, r * 0.36, '#fff');
    }
    if (o.brow != null) { var b = o.brow + (pose === 'atk' ? 0.8 : 0), by = y - r * (o.white ? 2.7 : 2.3), w = r * 1.35 * e[1]; line(g, [e[0] - w, by - b * e[2], e[0] + w, by + b * e[2]], o.bc || k, o.bw || 1.4); }
  });
}
function grit(g, x, y, w, h, ln) { part(g, function (g) { RR(g, x - w / 2, y - h / 2, w, h, h * 0.4); }, '#fffaf0', { sd: 0.6, hl: 0, ln: ln || 1.1 }); line(g, [x - w / 2, y, x + w / 2, y], '#5a4a48', 0.7); for (var i = 1; i < 4; i++) line(g, [x - w / 2 + w * i / 4, y - h / 2, x - w / 2 + w * i / 4, y + h / 2], '#5a4a48', 0.6); }
function grin(g, x, y, w, h, ln) { part(g, function (g) { g.moveTo(x - w / 2, y - h * 0.4); g.quadraticCurveTo(x, y, x + w / 2, y - h * 0.5); g.quadraticCurveTo(x + w * 0.3, y + h * 0.7, x, y + h * 0.66); g.quadraticCurveTo(x - w * 0.36, y + h * 0.7, x - w / 2, y - h * 0.4); g.closePath(); }, '#8a3634', { sd: 0, hl: 0, ln: ln || 1 }); part(g, function (g) { g.moveTo(x - w * 0.4, y - h * 0.3); g.quadraticCurveTo(x, y, x + w * 0.42, y - h * 0.36); g.lineTo(x + w * 0.36, y); g.quadraticCurveTo(x, y + h * 0.3, x - w * 0.34, y + 0.1); g.closePath(); }, '#fffaf0', { flat: 1, ln: 0 }); }
function tear(g, x, y, s, c) { part(g, function (g) { g.moveTo(x, y - 3 * s); g.quadraticCurveTo(x + 2.6 * s, y + 1.4 * s, x, y + 2.2 * s); g.quadraticCurveTo(x - 2.6 * s, y + 1.4 * s, x, y - 3 * s); g.closePath(); }, c || '#8fd4f2', { flat: 1, ln: 0.7 }); }
function blush(g, x, y, r) { g.fillStyle = 'rgba(224,96,76,.32)'; g.beginPath(); E(g, x, y, r, r * 0.6); g.fill(); }
function rope(g, p, w, c) {      // 꼬인 밧줄. p: [x,y,x,y…] 를 지나는 부드러운 줄
  c = c || '#d0a65c'; w = w || 3.4; function path() { g.beginPath(); g.moveTo(p[0], p[1]); var n = p.length / 2; if (n === 2) g.lineTo(p[2], p[3]); else { for (var i = 1; i < n - 1; i++) { var ex = i === n - 2 ? p[i * 2 + 2] : (p[i * 2] + p[i * 2 + 2]) / 2, ey = i === n - 2 ? p[i * 2 + 3] : (p[i * 2 + 1] + p[i * 2 + 3]) / 2; g.quadraticCurveTo(p[i * 2], p[i * 2 + 1], ex, ey); } } }
  g.lineCap = 'round'; g.lineJoin = 'round'; path(); g.lineWidth = w + 2; g.strokeStyle = IK(c); g.stroke(); path(); g.lineWidth = w; g.strokeStyle = M(c); g.stroke();
  g.save(); g.setLineDash([w * 0.36, w * 0.62]); g.lineCap = 'butt'; path(); g.lineWidth = w * 0.92; g.strokeStyle = css(S1(c)); g.stroke(); g.restore();
}

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
// 1화 방앗간 만석: 하늘로 떨어지는 방앗간을 밧줄로 붙든 방아꾼. 무릎까지 땅에 박혔다. 걷히면 땅에서 나와 허리를 펴고 웃는다
function millHut(g) {      // (0,0) 은 밧줄이 묶인 밑동
  part(g, function (g) { RR(g, -9, -13, 18, 12, 1); }, '#e8d6b0', { sd: 1.8 }); [[-9, -7, 9, -7], [-3, -13, -3, -1], [4, -13, 4, -1]].forEach(function (l) { line(g, l, M('#7a5230'), 1.4); });
  part(g, function (g) { g.moveTo(-14, -11); g.quadraticCurveTo(-11, -22, 0, -24); g.quadraticCurveTo(12, -22, 14.6, -11); g.quadraticCurveTo(8, -14, 0, -12.6); g.quadraticCurveTo(-8, -14, -14, -11); g.closePath(); }, '#d9a94e', { sd: 2.6, hl: 1 }); [[-6, -20, -9, -13.6], [0, -22, 0, -13.6], [6, -20, 9, -13.6]].forEach(function (l) { line(g, l, css(S1('#d9a94e')), 1); });
  part(g, circ(10.6, -5, 7), '#8a5a34', { sd: 1.4 }); part(g, circ(10.6, -5, 4.2), '#e8d6b0', { sd: 0, hl: 0, ln: 0.8 }); for (var i = 0; i < 4; i++) { var a = i * 0.785; line(g, [10.6 - Math.cos(a) * 6.4, -5 - Math.sin(a) * 6.4, 10.6 + Math.cos(a) * 6.4, -5 + Math.sin(a) * 6.4], M('#6a4226'), 1.3); }
  part(g, cap(-9, -0.6, 9, -0.6, 1.5), '#7a5230', { sd: 0.6 });
}
function pestle(g) {      // 방아 공이: 손이 (0,0). 위쪽 뭉치가 쇠테를 둘렀다
  part(g, cap(0, 14, 0, -16, 2.4), '#b98048', { sd: 1 }); part(g, function (g) { RR(g, -4.4, 10, 8.8, 9, 3); }, '#a8703c', { sd: 1.6 });
  part(g, function (g) { g.moveTo(-3.6, -13); g.quadraticCurveTo(-8, -17, -7.6, -24); g.lineTo(-7, -37); g.quadraticCurveTo(0, -42, 7, -37); g.lineTo(7.6, -24); g.quadraticCurveTo(8, -17, 3.6, -13); g.closePath(); }, '#c78e52', { sd: 3, hl: 1.2, gl: function (g) { E(g, -3.6, -30, 1.2, 4.6); } });
  [[-20], [-34]].forEach(function (y) { part(g, function (g) { RR(g, -8.4, y[0] - 2, 16.8, 4, 1.4); }, '#7d7f8c', { sd: 1.2 }); });
}
boss('grok', { draw: function (g, pose, step, on) {
  var SK = '#d98f5c', bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', sunk = bat, dy = sunk ? 3 : 0, HP = '#efe2c4';
  if (die) {      // 주저앉아 하늘을 본다. 방앗간은 옆에 가만히 내려앉았다
    at0(g, 14, 58, 0.04, 0.96, 0, millHut); 
  }
  // 방앗간과 밧줄: 위로 당긴다
  if (bat) { at0(g, 11.4 + (hit ? -1 : 0), 16 + (cast ? -2 : atk ? 1 : 0), -0.24, 0.76, 0, millHut); }
  if (!sunk) [[23, step === 1 ? 2 : 0], [40, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 5.4, 46, 11, 12 - L[1], 3); }, i ? '#8a7a5c' : S1('#8a7a5c'), { sd: 1.6 }); part(g, function (g) { blob(g, [L[0] - 6, 61 - L[1], L[0] - 5, 56 - L[1], L[0] + 3, 55.6 - L[1], L[0] + 8.6, 58.6 - L[1], L[0] + 8, 61 - L[1]]); }, SK, { sd: 1.2 }); });
  g.save(); g.translate(die ? 5 : 0, die ? 3 : bat ? 1 : -4);
  upper(g, die ? '' : pose, function () {
    // 뒷팔: 싸울 때는 밧줄을 높이 쥐었다
    if (bat) { rope(g, [9, 16 + (cast ? -2 : 0), 6, 27], 3); part(g, cap(16, 43, 6.4, 31, 4.2), S1(SK), { sd: 1.6 }); }
    else { part(g, cap(16, 41, 11.6, 52, 4.4), S1(SK), { sd: 1.6 }); part(g, circ(11.4, 53, 4), S1(SK), { sd: 1.2 }); }
    // 몸통: 술통만 한 가슴, 소매 없는 삼베 조끼
    part(g, function (g) { blob(g, [12, 46 + dy, 13, 36, 24, 31, 40, 31, 51, 36, 52, 47 + dy, 48, 58, 32, 61, 15, 58]); }, SK, { sd: 4.6, hl: 1.2 });
    part(g, function (g) { g.moveTo(23, 33); g.quadraticCurveTo(12, 34, 11.4, 46); g.quadraticCurveTo(12, 56, 16, 59); g.lineTo(25, 59); g.quadraticCurveTo(21, 48, 26, 34); g.closePath(); }, HP, { sd: 2.6 }); part(g, function (g) { g.moveTo(42, 32.6); g.quadraticCurveTo(51.6, 34, 52.4, 46); g.quadraticCurveTo(52, 56, 48, 59); g.lineTo(43.6, 59); g.quadraticCurveTo(47, 48, 40, 34); g.closePath(); }, HP, { sd: 2.2 });
    curve(g, 28, 43, 32, 45, 36, 43, css(S1(SK)), 1); dot(g, 33.4, 52, 1, IK(SK));
    if (bat) { rope(g, [13, 40, 28, 50, 51, 44], 3.8); rope(g, [12, 48, 30, 57, 52, 51], 3.8); rope(g, [48, 35, 34, 44, 15, 56], 3.8); }
    else { part(g, function (g) { RR(g, 13, 52, 38, 5, 2); }, '#8a5a34', { sd: 1.2 }); rope(g, [13, 40, 22, 47, 40, 34], 3.4); rope(g, [13, 44, 24, 51, 43, 36], 3.4); if (!die) rope(g, [14, 48, 9, 54, 15, 57.4, 19, 52], 2.8); }
    on(16.6, 34, 0.8);
    // 머리: 네모난 턱, 흰 수건, 상투
    g.save(); g.translate(bat ? 36.4 : 34, 34); g.rotate(die ? -0.16 : cast ? -0.1 : 0); g.scale(bat ? 0.93 : 1, bat ? 0.93 : 1); g.translate(-32, -36);
    part(g, el(27, 6.6, 4.4, 3.8, -0.3), '#33262a', { sd: 1.4 }); part(g, cap(26, 10.4, 30, 10, 1.1), '#c2453a', { sd: 0.4 });
    part(g, function (g) { blob(g, [18, 22, 18, 12, 30, 8.6, 43, 11, 46.4, 21, 47, 31, 41, 37.4, 29, 38, 20, 33]); }, SK, { sd: 3, hl: 1 }); part(g, el(20.4, 25, 2.6, 3.4), SK, { sd: 0.9 });
    part(g, function (g) { g.moveTo(20, 24); g.quadraticCurveTo(22, 32, 27, 31); g.quadraticCurveTo(34, 27.6, 41, 30.4); g.quadraticCurveTo(45, 30.4, 47, 24); g.quadraticCurveTo(48.4, 35, 40, 39.4); g.quadraticCurveTo(29, 41.6, 22, 36); g.quadraticCurveTo(18.6, 31, 20, 24); g.closePath(); }, '#4a3630', { sd: 2, hl: 0.7 });      // 짧은 수염
    part(g, function (g) { g.moveTo(17.4, 21); g.quadraticCurveTo(15.6, 9, 31, 8.2); g.quadraticCurveTo(45, 8.6, 46.4, 19); g.quadraticCurveTo(32, 14, 17.4, 21); g.closePath(); }, '#33262a', { sd: 2 });
    part(g, function (g) { g.moveTo(16.8, 16); g.quadraticCurveTo(31, 9, 46.4, 14); g.lineTo(46.8, 19.4); g.quadraticCurveTo(31, 14.6, 17, 22.4); g.closePath(); }, '#f6f0e2', { sd: 1.6 }); part(g, function (g) { poly(g, [18, 17, 9, 14, 11, 19.4]); poly(g, [18, 19.4, 10, 24, 15, 26]); }, '#f6f0e2', { sd: 1 });
    if (bat) { eyes2(g, pose, 31.6, 23.4, { white: 1, brow: -1.1, bw: 2.6, bc: '#33262a', r: 2.3, d: 9.6, skin: SK, lw: 1.4 }); grit(g, 36, 33, 11, 5.4); tear(g, 24.4, 16.4, 0.9); tear(g, 47.4, 26, 1); tear(g, 22.6, 30, 0.8); line(g, [42.6, 12.6, 40.6, 14.8, 43, 16.6], '#b8432e', 1); }
    else { eyes2(g, pose, 31.6, 23.8, { shut: !atk, brow: -0.6, bw: 2.6, bc: '#33262a', r: 2.2, d: 9.6, skin: SK, lw: 1.5 }); grin(g, 36.4, 32.6, 11, 6.6); blush(g, 27, 28.4, 2.8); blush(g, 45, 27.6, 2); tear(g, 45.6, 27, 0.8); }
    part(g, el(37.6, 27, 2.6, 2.2), '#cf7a50', { sd: 0.8, ln: 0.8 }); g.restore();
    // 앞팔과 공이
    var h = atk ? [43, 45] : cast ? [51, 34] : hit ? [51, 48] : bat ? [53, 48] : [53, 46];
    if (!die) { at0(g, h[0], h[1], atk ? 0.95 : cast ? -0.1 : hit ? 0.3 : 0.12, atk ? 0.72 : 0.84, 0, pestle); part(g, cap(46, 39, h[0], h[1], 4.6), SK, { sd: 1.8, hl: 1 }); part(g, el(45.4, 38, 6.4, 5.4, 0.3), SK, { sd: 2, hl: 1.1 }); part(g, circ(h[0], h[1], 4.2), SK, { sd: 1.3 }); }
    else { part(g, cap(46, 40, 50, 53, 4.4), SK, { sd: 1.8 }); part(g, circ(50, 54, 4), SK, { sd: 1.2 }); }
    if (bat) { part(g, function (g) { blob(g, [1.6, 28, 3, 24.6, 8.6, 24.4, 11, 28, 9.6, 32.4, 3, 32.4]); }, S1(SK), { sd: 1.2 }); rope(g, [2.4, 27, 6, 29, 10.4, 27.6], 2.2); }
  });
  g.restore();
  if (sunk) {      // 무릎까지 박힌 땅. 걸을 때마다 금이 벌어지고 흙이 튄다
    var u = step === 1 ? 1.6 : 0, v = step === 2 ? 1.6 : 0;
    part(g, function (g) { g.moveTo(0, 62.6); g.lineTo(3, 57 - u); g.lineTo(9, 58 - u); g.lineTo(13, 53.4 - u); g.lineTo(20, 57 - u); g.lineTo(26, 54.6); g.lineTo(32, 58); g.lineTo(39, 54.8 - v); g.lineTo(45, 57.4 - v); g.lineTo(52, 53 - v); g.lineTo(56, 58 - v); g.lineTo(62, 57 - v); g.lineTo(64, 62.6); g.closePath(); }, '#8a6340', { sd: 2.4, hl: 1.2 });
    [[13, 55 - u, 11, 59, 14, 62], [32, 58, 30, 60, 33, 62], [52, 55 - v, 54, 59, 51, 62]].forEach(function (l) { line(g, l, css(S2('#8a6340')), 1.3); }); [[5, 57 - u], [60, 57 - v]].forEach(function (p) { [[-2, -4], [0.4, -5.4], [2.6, -3.6]].forEach(function (q) { line(g, [p[0], p[1], p[0] + q[0], p[1] + q[1]], M('#6f9a4a'), 1.7); }); });
    if (step || cast) [[8, 48, 1.7], [57, 47, 1.9], [2, 52, 1.2], [47, 50, 1.2]].forEach(function (d) { part(g, circ(d[0], d[1] - (cast ? 3 : 0), d[2]), '#8a6340', { sd: 0.6, ln: 0.8 }); });
    rope(g, [50, 52, 58, 56, 61, 60], 3); part(g, cap(61, 54, 60, 61, 1.8), '#7a5230', { sd: 0.6 });
  }
}, glow: function (g, p, st, on) { if (!on.is) halo(g, 32, 34, 30, '#ffe0a0', 0.4); }, lite: function (g, p, st, on) { if (on.is && p === 'cast') halo(g, 10, 10, 18, '#ffe6a8', 0.5); } });

// 6화 열쇠지기 까치: 남의 열쇠 만 개를 깃털처럼 두른 도둑. 제 집 문짝을 등에 지고도 모른다. 걷히면 그 문이 빼꼼 열려 있다
function keyP(g, c, s) { at0(g, 0, 0, 0, s, 0, function (g) {      // 고리가 (0,0), 이가 아래로
  g.beginPath(); E(g, 0, 0, 2.6, 2.6); g.lineWidth = 3.6; g.strokeStyle = IK(c); g.stroke(); line(g, [0, 3, 0, 12], IK(c), 3.8); line(g, [0, 11.4, 3.2, 11.4], IK(c), 3.4); line(g, [0, 8, 2.8, 8], IK(c), 3.4);
  g.beginPath(); E(g, 0, 0, 2.6, 2.6); g.lineWidth = 1.7; g.strokeStyle = M(c); g.stroke(); line(g, [0, 3, 0, 12], M(c), 1.9); line(g, [0, 11.4, 3, 11.4], M(c), 1.6); line(g, [0, 8, 2.6, 8], M(c), 1.6); }); }
function oldDoor(g, open) {      // (0,0) 이 가운데. 폭 26 · 높이 46
  part(g, function (g) { RR(g, -15, -25, 30, 50, 2); }, '#6a4a34', { sd: 2.4 });
  if (open) { part(g, function (g) { RR(g, -11.4, -21.4, 22.8, 46, 1); }, '#ffd982', { flat: 1 }); part(g, function (g) { poly(g, [-11.4, -21.4, 2, -17.6, 2, 27, -11.4, 24.6]); }, '#3f7a78', { sd: 2.4 }); part(g, function (g) { poly(g, [-8.6, -16, -1, -14, -1, 0, -8.6, -1]); }, '#35686a', { sd: 1 }); dot(g, -0.6, 6, 1.7, M(KN.gold)); return; }
  part(g, function (g) { RR(g, -11.4, -21.4, 22.8, 46, 1); }, '#3f7a78', { sd: 2.8 });
  part(g, function (g) { RR(g, -7.6, -17.4, 15.2, 14.6, 1); }, '#35686a', { sd: 1.6 }); part(g, function (g) { RR(g, -7.6, 1.6, 15.2, 18, 1); }, '#35686a', { sd: 1.6 }); [[-9.6, -12, -9, 4], [9.4, -6, 9, 12]].forEach(function (l) { line(g, l, css(lt(m('#3f7a78'), 0.35)), 1); });
  part(g, circ(-8.4, -0.4, 2), KN.gold, { sd: 0.6 });
}
boss('pippin', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', BK = '#27304c', SK = '#f0c39a';
  g.translate(1.6, 0); if (die) { at0(g, 15, 38, -0.08, 0.92, 0, function (g) { oldDoor(g, 1); }); g.translate(10, 8); g.scale(0.9, 0.9); }
  upper(g, pose, function () { if (!die) at0(g, bat ? 15.6 : 16, bat ? 24 : 26, bat ? -0.2 : -0.12, 0.98, 0, function (g) { oldDoor(g, !bat); });
    if (!die) { rope(g, [16, 44, 28, 42, 40, 38], 2.2, '#a0683c'); } });
  [[26, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3, 50, 6, 9 - L[1], 2); }, i ? '#e0733a' : S1('#e0733a'), { sd: 1 }); part(g, el(L[0] + 2, 59.4 - L[1], 5.4, 2.4), BK, { sd: 0.8 }); });
  upper(g, pose, function () {
    // 망토: 접은 까치 날개. 어깨만 희다
    var w = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, sp = atk || cast ? 5 : 0;
    part(g, function (g) { g.moveTo(26, 35); g.quadraticCurveTo(12 - sp, 42, 4 - sp * 0.6, 55 + w); g.lineTo(11, 52); g.lineTo(12, 59 - w); g.lineTo(18, 54); g.lineTo(21, 60); g.lineTo(26, 55); g.lineTo(32, 58); g.lineTo(37, 54); g.lineTo(43, 59.6 + w); g.lineTo(46, 53); g.lineTo(53 + sp, 56 - w); g.quadraticCurveTo(50 + sp, 42, 38, 35); g.closePath(); }, BK, { sd: 3.4, hl: 1.2 });
    part(g, function (g) { blob(g, [25, 38, 32, 35, 40, 38, 41, 48, 33, 53, 26, 48]); }, '#f4f0e6', { sd: 2 });
    curve(g, 15, 46, 10, 50, 8, 53, M('#4a78b8'), 1.6); curve(g, 47, 45, 50, 49, 51, 53, M('#4a78b8'), 1.6);
    [[8, 47, 0.3, 0], [12.4, 42.6, 0.24, 1], [14, 49.6, 0.16, 2], [17.4, 44, 0.12, 0], [20, 50, 0.06, 1], [22.4, 43.4, 0.08, 2], [43, 43, -0.1, 1], [44.6, 49, -0.14, 0], [48, 45, -0.24, 2], [30, 45, 0.05, 0], [35.4, 45.6, -0.05, 1], [51, 49, -0.36, 1]].forEach(function (k) { at0(g, k[0] - (k[0] < 24 ? sp * 0.5 : 0) + (k[0] > 42 ? sp * 0.6 : 0), k[1], k[2] * (cast ? 3 : 1), 1, 0, function (g) { keyP(g, ['#f0bf4a', '#d6dbe4', '#d98a54'][k[3]], 0.72); }); });
    on(17, 38, 0.72);
    // 머리: 까치 두건. 부리 챙이 앞으로 뾰족하다
    g.save(); g.translate(33, 38); g.rotate(bat ? 0.05 : 0); g.scale(0.92, 0.92); g.translate(-31, -39);
    if (bat || die) {
      part(g, function (g) { g.moveTo(17, 26); g.quadraticCurveTo(13, 9, 31, 7); g.quadraticCurveTo(48, 8, 47, 26); g.quadraticCurveTo(46, 38, 32, 40); g.quadraticCurveTo(18, 39, 17, 26); g.closePath(); }, BK, { sd: 3.4, hl: 1.2, gl: function (g) { E(g, 23.4, 14, 3.4, 1.6, -0.6); } });
      part(g, function (g) { blob(g, [23, 27, 26, 21, 36, 20, 46, 22, 46, 31, 39, 37.6, 29, 37]); }, SK, { sd: 2 });
      part(g, function (g) { g.moveTo(23, 26.6); g.quadraticCurveTo(28, 14, 42, 13.4); g.quadraticCurveTo(54, 15, 64, 26); g.quadraticCurveTo(52, 23.4, 44, 26.4); g.quadraticCurveTo(33, 21.4, 23, 26.6); g.closePath(); }, '#39415e', { sd: 2.2, hl: 1.1 }); part(g, function (g) { g.moveTo(47, 17.4); g.quadraticCurveTo(56, 19, 64, 26); g.quadraticCurveTo(54, 22.6, 46, 25.4); g.closePath(); }, '#e8a23a', { sd: 1 });
      eyes2(g, pose, 33, 28.4, { r: 2, d: 8.4, iris: '#c98a2e', skin: SK, bag: 1 }); line(g, [30, 25.4, 35.6, 26.6], '#2a1c20', 1.3); line(g, [38.6, 26.4, 43.4, 25.2], '#2a1c20', 1.3);
      if (die) grin(g, 37, 33.6, 6, 3.6); else if (pose === 'hit') curve(g, 35, 34.4, 37.4, 32.6, 40, 34.4, IK(SK), 1.1); else { curve(g, 33.4, 32.6, 38, 36.6, 42.4, 31.6, IK(SK), 1.2); part(g, function (g) { poly(g, [39, 34, 41.4, 33, 40.8, 35.6]); }, '#fff', { flat: 1, ln: 0.5 }); }
      part(g, function (g) { poly(g, [18, 12, 9, 5, 21, 7]); poly(g, [16, 17, 6, 14, 17.6, 10.6]); }, BK, { sd: 1 });
    } else {      // 두건을 벗은 맨얼굴: 까치집 머리의 젊은이
      part(g, function (g) { blob(g, [15, 36, 17, 30, 31, 32, 46, 30, 48, 37, 40, 42, 24, 42]); }, BK, { sd: 1.6 });
      part(g, function (g) { blob(g, [18.6, 24, 20, 14, 31, 11, 43, 14, 46, 24, 43, 33, 33, 38, 22, 34]); }, SK, { sd: 2.6 });
      part(g, function (g) { poly(g, [17, 28, 13, 24, 16, 21, 10, 17, 16, 14.6, 13, 8, 20, 9.4, 21, 3.4, 27, 7.4, 32, 2, 35, 7, 42, 4, 42, 9.6, 49, 10, 46.4, 15, 49.6, 20, 45, 20, 41, 16, 38, 20.4, 34, 15.4, 30, 20, 26, 17, 23.6, 24, 20.6, 23]); }, '#2f2a38', { sd: 2.2, hl: 0.9 });
      eyes2(g, pose, 31.6, 26, { shut: !atk, r: 2.2, d: 9, iris: '#c98a2e', brow: -0.6, skin: SK, lw: 1.4 }); grin(g, 37, 32.4, 8, 4.6); blush(g, 27.6, 30.4, 2.4); tear(g, 30, 30.6, 0.8); tear(g, 43, 29.8, 0.7);
    }
    g.restore();
    var h = atk ? [47, 46] : cast ? [51, 32] : pose === 'hit' ? [49, 49] : [51, 47];
    if (!die) { if (bat) at0(g, h[0], h[1], atk ? -1.9 : cast ? 3.3 : -2.86, 1, 0, function (g) { at0(g, 0, -4, 0, 1.6, 0, function (g) { keyP(g, KN.gold, 1); }); }); else at0(g, h[0], h[1], 0.1, 1, 0, function (g) { keyP(g, KN.gold, 0.9); });
      part(g, cap(41, 42, h[0], h[1], 2.6), BK, { sd: 1 }); part(g, circ(h[0], h[1], 2.8), SK, { sd: 0.8 }); }
  });
}, glow: function (g, p, st, on) { if (!on.is) halo(g, 16, 26, 26, '#ffd982', 0.55); }, lite: function (g, p, st, on) { if (!on.is) halo(g, 20, p === 'die' ? 38 : 26, 13, '#ffe7a8', 0.5); } });

// 16화 사냥꾼 보라매: 서른 해 동안 시위를 놓지 못한 옛 기사. 걷히면 시위가 끊어지고 처음으로 뒤를 돌아본다
boss('hagen', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', IV = '#eadfbe', IVd = '#b9a67c', GR = '#5c7f45', SK = '#d9a078', GY = '#b9b4aa', BW = '#7a4a2a';
  if (die) g.translate(0, 0);
  // 망토
  upper(g, pose, function () { part(g, function (g) { g.moveTo(24, 36); g.quadraticCurveTo(12, 44, 6 - pA(pose) * 2, 57); g.lineTo(12, 55); g.lineTo(14, 60); g.lineTo(20, 56); g.lineTo(26, 60); g.lineTo(40, 58); g.lineTo(38, 36); g.closePath(); }, S1(GR), { sd: 2.4 }); });
  if (die) { part(g, function (g) { blob(g, [10, 61, 12, 54, 22, 50, 40, 51, 52, 55, 54, 61]); }, IVd, { sd: 1.8 }); }
  else [[25.4, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.8, 48, 7.6, 11 - L[1], 2); }, i ? IVd : S1(IVd), { sd: 1.2 }); part(g, function (g) { blob(g, [L[0] - 4.8, 61 - L[1], L[0] - 4, 56 - L[1], L[0] + 2, 55.6 - L[1], L[0] + 7, 58.6 - L[1], L[0] + 6.6, 61 - L[1]]); }, i ? BW : S1(BW), { sd: 1 }); });
  g.save(); if (die) g.translate(0, 3); upper(g, pose, function () {
    part(g, function (g) { poly(g, [20.6, 47, 43, 47, 46, 56, 39, 54.6, 33, 58, 26, 54.6, 18, 56]); }, GR, { sd: 1.8 });
    part(g, function (g) { g.moveTo(21, 37); g.quadraticCurveTo(31, 34, 42, 37); g.quadraticCurveTo(45, 44, 43, 50); g.quadraticCurveTo(31.6, 52.6, 20, 50); g.quadraticCurveTo(18, 44, 21, 37); g.closePath(); }, IV, { sd: 3, hl: 1 });
    [[28, 40, 31, 43], [35, 40, 32, 43], [29, 46, 31, 44.6], [38, 45, 35.6, 42.4]].forEach(function (l) { line(g, l, css(sh1(m(IV)), 0.8), 0.9); });      // 닳아 지워진 격자
    line(g, [38.6, 38, 36.8, 41, 38.4, 43.6, 36.4, 47], css(S2(IV)), 0.9); part(g, function (g) { RR(g, 20, 48, 24, 3.4, 1); }, BW, { sd: 0.8 }); part(g, function (g) { RR(g, 30, 47.2, 5, 5, 1); }, KN.gold, { sd: 0.8 });
    on(12.6, 35, 0.8);
    // 머리: 매부리처럼 챙이 굽은 두건 · 깃 하나 · 잿빛 수염
    g.save(); g.translate(31, 38); if (!bat) g.scale(-1, 1); g.rotate(die ? -0.1 : 0); g.scale(0.94, 0.94); g.translate(-31, -39);
    part(g, function (g) { g.moveTo(19, 13); g.quadraticCurveTo(8, 6, 3, 9); g.quadraticCurveTo(8, 11.4, 6, 14.6); g.quadraticCurveTo(12, 15, 17, 19); g.closePath(); }, '#c9743a', { sd: 1.4 }); line(g, [6, 11, 17, 16], M('#f3e6c8'), 1);
    part(g, function (g) { g.moveTo(17, 37); g.quadraticCurveTo(11.4, 24, 17, 14); g.quadraticCurveTo(24, 5, 34, 7); g.quadraticCurveTo(47, 10, 46, 28); g.quadraticCurveTo(43, 38, 31, 39.6); g.quadraticCurveTo(21, 40.6, 17, 37); g.closePath(); }, GR, { sd: 3.6, hl: 1.2, gl: function (g) { E(g, 22, 15, 1.8, 3.6, 0.7); } });
    part(g, function (g) { blob(g, [23, 27, 25, 18, 35, 16, 46, 18, 48, 28, 42, 36, 28, 36]); }, SK, { sd: 2.2 });
    part(g, function (g) { g.moveTo(23.6, 28); g.quadraticCurveTo(26, 33, 30, 32); g.lineTo(43, 31.4); g.quadraticCurveTo(46.6, 31, 48, 26.6); g.lineTo(48.6, 33); g.lineTo(46, 35); g.lineTo(46.6, 39.4); g.lineTo(42.4, 39.6); g.lineTo(40.4, 45.4); g.lineTo(36, 41.6); g.lineTo(32, 44); g.lineTo(30, 39.6); g.lineTo(25.4, 39.4); g.quadraticCurveTo(22.6, 34, 23.6, 28); g.closePath(); }, GY, { sd: 2, hl: 0.9 });      // 헝클어진 턱수염
    part(g, function (g) { g.moveTo(38, 28.6); g.quadraticCurveTo(33, 28.4, 28.6, 33.4); g.quadraticCurveTo(34, 34, 38.4, 31.6); g.quadraticCurveTo(43, 34, 48, 32.4); g.quadraticCurveTo(44, 28, 38, 28.6); g.closePath(); }, lt(m(GY), 0.3), { sd: 0.9, ln: 0.9 }); part(g, el(39, 27.6, 2.4, 1.9), '#cf8a66', { sd: 0.7, ln: 0.8 });
    part(g, function (g) { g.moveTo(21, 26); g.quadraticCurveTo(23, 13, 36, 11); g.quadraticCurveTo(51, 10, 57, 22.6); g.quadraticCurveTo(49, 17, 41, 18.8); g.quadraticCurveTo(29, 16.4, 21, 26); g.closePath(); }, GR, { sd: 2, hl: 1.1 });
    if (bat) { eyes2(g, pose, 32.4, 24.4, { r: 2, d: 9.6, brow: 0.7, bc: GY.length ? css(S1(GY)) : 0, skin: SK, bag: 1, iris: '#d8a23a', bw: 1.8 }); line(g, [30.2, 21, 33.6, 29], css(S2(SK)), 1.1); }
    else { eyes2(g, pose, 32.4, 24.4, { r: 2.2, d: 9.6, brow: -0.8, bc: css(S1(GY)), skin: SK, bag: 1, iris: '#d8a23a', bw: 1.8, shut: die }); line(g, [30.2, 21, 33.6, 29], css(S2(SK)), 1); blush(g, 28.6, 28.6, 2); tear(g, 44.6, 28.4, 0.8); }
    g.restore();
    if (die) return;
    // 활: 키만큼 크다. 늘 끝까지 당겨져 있다
    var bx = bat ? 51 : 52, by = bat ? 45 : 41, r = cast ? 0.1 : atk ? 0.36 : bat ? 0.5 : 0.1, hx = bat ? (atk ? 34 : 27) : 24, hy = bat ? 47 : 49, bs = 0.86;
    g.save(); g.translate(bx, by); g.rotate(r); g.scale(bs, bs); 
    part(g, function (g) { g.moveTo(-8, -31); g.quadraticCurveTo(-3, -30, -1, -24); g.quadraticCurveTo(10, -13, 3.4, 0); g.quadraticCurveTo(10, 11, -1, 18); g.quadraticCurveTo(-3, 21, -8, 21); g.quadraticCurveTo(-5, 18, -4, 15); g.quadraticCurveTo(3, 8, -1.6, 0); g.quadraticCurveTo(3, -11, -4, -21); g.quadraticCurveTo(-5, -28, -8, -31); g.closePath(); }, BW, { sd: 1.4, hl: 1 }); part(g, function (g) { RR(g, -2.4, -5, 6, 10, 1.6); }, KN.red, { sd: 0.8 });
    if (!bat) { g.strokeStyle = '#1a1418'; [[2.4, '#1a1418'], [1.1, '#f4efe0']].forEach(function (q) { g.beginPath(); g.moveTo(-6, -28); g.bezierCurveTo(-14, -20, -4, -14, -12, -8); g.moveTo(-6, 19); g.bezierCurveTo(-13, 14, -5, 10, -11, 7); g.lineWidth = q[0]; g.strokeStyle = q[1]; g.stroke(); }); }
    g.restore();
    function W(x, y) { var c = Math.cos(r), n = Math.sin(r); x *= bs; y *= bs; return [bx + x * c - y * n, by + x * n + y * c]; }
    if (bat) { var a = W(-6, -28), b = W(-6, 19), rel = atk; var mx = rel ? a[0] : hx, my = rel ? by : hy; line(g, [a[0], a[1], mx, my, b[0], b[1]], '#1a1418', 2.6); line(g, [a[0], a[1], mx, my, b[0], b[1]], '#f7f1e0', 1.2);
      if (!rel) { var tip = W(9, 0); line(g, [hx, hy, tip[0], tip[1]], IK('#c9b48a'), 3); line(g, [hx, hy, tip[0], tip[1]], M('#c9b48a'), 1.5); at0(g, tip[0], tip[1], Math.atan2(tip[1] - hy, tip[0] - hx), 1, 0, function (g) { part(g, function (g) { poly(g, [-1, -3.4, 7, 0, -1, 3.4, 0.6, 0]); }, KN.steel, { sd: 0.8 }); }); } }
    // 손목: 시위가 파고든 자리
    part(g, cap(43, 41.4, bx + (bat ? 0 : 1), by, 2.8), IV, { sd: 1 }); part(g, el(43, 40.4, 5, 4.4, 0.3), IV, { sd: 1.4 }); part(g, circ(bx + 0.6, by, 3), BW, { sd: 0.8 });
    part(g, cap(23, 41, bat ? hx - 4 : 17, bat ? hy + 5 : 50, 3), IV, { sd: 1 }); part(g, cap(bat ? hx - 5 : 17, bat ? hy + 5 : 50, hx, hy, 2.8), SK, { sd: 0.9 }); part(g, el(21.6, 39.6, 6.4, 5.4, -0.2), IV, { sd: 1.8, hl: 1 }); curve(g, 16.4, 42.6, 21, 46, 27, 42.4, M(KN.gold), 1.3); part(g, circ(hx, hy, 3), SK, { sd: 0.8 });
    if (bat) { [[-3.4, 3.4], [-1.6, 1.6]].forEach(function (q) { line(g, [hx + q[0] - 1.4, hy + q[1] - 2.6, hx + q[0] + 2, hy + q[1] + 2.2], '#f7f1e0', 1.1); line(g, [hx + q[0] - 0.4, hy + q[1] - 2.6, hx + q[0] + 3, hy + q[1] + 2.2], M('#c23a34'), 1.4); }); } else line(g, [hx - 4, hy - 1, hx - 1, hy + 2.6], M('#c86a54'), 1.6);
  }); g.restore();
  if (die) { at0(g, 45, 57, 1.4, 0.8, 0, function (g) { part(g, function (g) { g.moveTo(-8, -24); g.quadraticCurveTo(8, -12, 2.4, 0); g.quadraticCurveTo(8, 12, -8, 22); g.quadraticCurveTo(3, 10, -1.6, 0); g.quadraticCurveTo(3, -10, -8, -24); g.closePath(); }, BW, { sd: 1.4 }); }); }
}, lite: function (g, p, st, on) { if (on.is && p === 'cast') halo(g, 56, 36, 14, '#ffd98a', 0.6); if (p === 'atk') { shine(g, 60, 40, 4, '#fff4d0'); line(g, [36, 41, 58, 41], 'rgba(255,240,200,.7)', 1.4); } } });

// 22화 원동 풀무쟁이: 부러진 기관차를 등과 두 손으로 막아선 대장장이. 장갑이 벌겋게 달았다. 걷히면 장갑이 식고 기관차의 앞등이 켜진다
function locoFace(g, lit) {      // 기관차 앞얼굴. (0,0) 이 가운데, 반지름 22
  part(g, function (g) { g.moveTo(-8, -20); g.lineTo(-6.4, -30); g.lineTo(-10, -34); g.lineTo(10, -34); g.lineTo(6.4, -30); g.lineTo(8, -20); g.closePath(); }, '#3a3d4a', { sd: 2.4 });
  part(g, circ(0, 0, 22), '#4a4e5e', { sd: 5, hl: 1.6 }); part(g, circ(0, 0, 17.4), '#31343f', { sd: 1.4, hl: 0.9 });
  for (var i = 0; i < 12; i++) dot(g, Math.cos(i * 0.5236) * 19.8, Math.sin(i * 0.5236) * 19.8, 1.2, M('#8f95a8'));
  line(g, [-14, -6, 14, -6], M('#565b6c'), 1.6); part(g, circ(0, -14, 6.4), KN.gold, { sd: 1.6, hl: 1 }); part(g, circ(0, -14, 4.4), lit ? '#fff3c4' : '#4a3a3a', { sd: 0.6, hl: 0 }); if (!lit) line(g, [-2.6, -16.6, 0, -14, -1.4, -11.4], M('#8a7a78'), 0.8);
}
function mitt(g, x, y, r, hot, back) {      // 쇠장갑. (x,y) 손바닥
  at0(g, x, y, r, 1, 0, function (g) { var c = hot ? (back ? '#d8542a' : '#ff7a34') : back ? '#5a5e6c' : '#7d8290';
    part(g, function (g) { RR(g, -7.4, 4.4, 14.8, 7.4, 2); }, back ? '#4a4e5c' : '#656a7a', { sd: 1.6 });
    part(g, function (g) { g.moveTo(-6.6, 6); g.quadraticCurveTo(-10.6, 2, -10.4, -2); g.quadraticCurveTo(-8.4, -4, -6.4, -1.4); g.lineTo(-6, -8); g.quadraticCurveTo(-3.8, -11, -1.8, -8.6); g.quadraticCurveTo(0.6, -11.4, 2.8, -8.6); g.quadraticCurveTo(5.4, -10.6, 7, -7.4); g.quadraticCurveTo(8.6, 0, 6.6, 6); g.closePath(); }, c, { sd: 2, hl: 1.2 });
    [[-1.7, -8, -1.7, -2.6], [2.8, -8, 2.8, -2.6]].forEach(function (l) { line(g, l, IK(c), 1); }); if (hot) { part(g, function (g) { blob(g, [-3.6, 2, -2, -1, 3, -1, 4, 2.6, 0, 4.4]); }, '#ffd45a', { flat: 1, ln: 0 }); } });
}
boss('kardan', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', SK = '#c98258', AP = '#6e4630', BD = '#3a2a2a';
  upper(g, pose, function () { at0(g, 25, die ? 34 : 30, -0.08, 0.96, 0, function (g) { locoFace(g, !bat); }); });
  if (!die) [[23, step === 1 ? 2 : 0], [41, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 5, 49, 10, 9 - L[1], 2.4); }, i ? '#4c5468' : S1('#4c5468'), { sd: 1.4 }); part(g, function (g) { blob(g, [L[0] - 6, 61.4 - L[1], L[0] - 5, 56 - L[1], L[0] + 3, 55.6 - L[1], L[0] + 8.4, 58.6 - L[1], L[0] + 8, 61.4 - L[1]]); }, '#3f2c26', { sd: 1.2 }); });
  g.save(); g.translate(0, die ? 4 : -3); upper(g, die ? '' : pose, function () {
    if (bat) { var bx = atk ? 27 : cast ? 9 : 10, by = atk ? 50 : cast ? 26 : 46; part(g, cap(17, 42, (17 + bx) / 2 - 2, (42 + by) / 2 + 3, 5), S1(SK), { sd: 1.8 }); if (!atk) mitt(g, bx, by, cast ? -0.1 : -0.2, 1, 1); }
    else { part(g, cap(16, 42, 11, 51, 5), S1(SK), { sd: 1.8 }); mitt(g, 10, 52, 3.3, 0, 1); }
    part(g, function (g) { blob(g, [13, 47, 14, 37, 24, 33, 42, 33, 51, 37, 52, 47, 47, 57, 32, 60, 18, 57]); }, SK, { sd: 4.4, hl: 1.2 });
    part(g, function (g) { g.moveTo(23, 36); g.lineTo(43, 36); g.lineTo(46, 46); g.quadraticCurveTo(48, 55, 45, 60.6); g.quadraticCurveTo(33, 63, 21, 60.4); g.quadraticCurveTo(17.6, 55, 20, 46); g.closePath(); }, AP, { sd: 3.2, hl: 1.1 }); [[27, 52, 0.1], [38, 55, -0.2]].forEach(function (q) { dot(g, q[0], q[1], 1.5, css(S2(AP))); }); part(g, function (g) { RR(g, 26, 47, 14, 7, 1.4); }, S1(AP), { sd: 0.8 });
    line(g, [23, 37, 17, 33], IK(AP), 3.4); line(g, [23, 37, 17, 33], M(AP), 1.8);
    on(14.6, 35, 0.76);
    // 머리: 민머리, 이마에 올린 물안경, 갈래진 큰 수염
    g.save(); g.translate(34, 38); g.rotate(die ? -0.1 : bat ? 0.03 : -0.04); g.scale(0.9, 0.9); g.translate(-31, -39);
    part(g, function (g) { blob(g, [17, 24, 19, 13, 31, 9, 43, 12, 47, 23, 46, 33, 33, 39, 20, 34]); }, SK, { sd: 3, hl: 1, gl: function (g) { E(g, 25, 12.6, 3.6, 1.4, -0.4); } }); part(g, el(19.6, 25.6, 2.8, 3.4), SK, { sd: 0.9 });
    part(g, function (g) { g.moveTo(20, 27); g.quadraticCurveTo(24, 33.4, 30, 31.4); g.lineTo(42, 31); g.quadraticCurveTo(46, 31, 47.6, 26); g.quadraticCurveTo(51, 36, 47, 44); g.lineTo(42.4, 41.6); g.lineTo(38.6, 49); g.lineTo(34, 43); g.lineTo(28.4, 48.4); g.lineTo(26, 42); g.lineTo(20.4, 43.4); g.quadraticCurveTo(17, 34, 20, 27); g.closePath(); }, BD, { sd: 2.4, hl: 0.9 });
    part(g, function (g) { g.moveTo(38, 27.6); g.quadraticCurveTo(31, 26, 25.6, 33.6); g.quadraticCurveTo(33, 35, 38, 31.4); g.quadraticCurveTo(43.6, 35, 50, 31.6); g.quadraticCurveTo(45, 26.4, 38, 27.6); g.closePath(); }, '#54403c', { sd: 1.2, hl: 0.8 }); part(g, el(39, 27, 3, 2.4), '#b9684a', { sd: 0.9, ln: 0.8 });
    if (!bat) { part(g, function (g) { g.moveTo(33, 34); g.quadraticCurveTo(38, 36.4, 43.6, 33.6); g.quadraticCurveTo(42, 40, 38, 39.6); g.quadraticCurveTo(34, 39.4, 33, 34); g.closePath(); }, '#8a3634', { sd: 0, hl: 0 }); line(g, [34.6, 35.4, 38.4, 36.6, 42.4, 35.2], '#fff8ec', 1.7); }
    part(g, function (g) { g.moveTo(16.6, 17.6); g.quadraticCurveTo(31, 10, 46.6, 15); g.lineTo(47, 19); g.quadraticCurveTo(31, 14.6, 17, 22); g.closePath(); }, '#4a3428', { sd: 0.8 }); [[32, 14.6], [42, 14.4]].forEach(function (q) { part(g, circ(q[0], q[1], 4.4), KN.gold, { sd: 1.2 }); part(g, circ(q[0], q[1], 2.7), bat ? '#ff9a4a' : '#8fd0e6', { sd: 0.6, hl: 0 }); dot(g, q[0] - 0.8, q[1] - 0.9, 0.7, '#fff'); });
    eyes2(g, pose, 32.4, 23.4, { r: 2, d: 9.4, white: bat, shut: !bat && !atk, brow: bat ? 0.8 : -0.4, bw: 2.8, bc: BD, skin: SK, lw: 1.4 }); if (bat) { tear(g, 24.6, 20, 0.8); } blush(g, 26, 28, 2.2);
    line(g, [24, 24, 27.4, 26.4], M('#8a4a34'), 1.2);
    g.restore();
    if (die) { part(g, cap(16, 44, 14, 55, 4.6), SK, { sd: 1.8 }); mitt(g, 14, 57, 3.1, 0, 1); part(g, cap(47, 44, 50, 54, 4.6), SK, { sd: 1.8 }); mitt(g, 50, 56, 3.1, 0); return; }
    if (bat && atk) mitt(g, 50, 50, 1.3, 1, 1);
    var h = bat ? (atk ? [53, 37] : cast ? [54, 24] : [53.6, 42]) : [53, 48]; part(g, cap(47, 41, (47 + h[0]) / 2 + 1, (41 + h[1]) / 2 + 4, 5.2), SK, { sd: 2, hl: 1 }); mitt(g, h[0], h[1], bat ? (atk ? 1.3 : 0.14) : 2.9, bat); part(g, el(46, 40, 6, 5.4), SK, { sd: 2, hl: 1.1 }); if (!bat) { [[-2.4], [1.4]].forEach(function (q) { line(g, [h[0] - 5, h[1] + 8 + q[0], h[0] + 5, h[1] + 7 + q[0]], '#f6f0e2', 1.6); }); }
  }); g.restore();
}, glow: function (g, p, st, on) { if (!on.is) halo(g, 24, 16, 24, '#ffe29a', 0.6); }, lite: function (g, p, st, on) {
  if (!on.is) { halo(g, 24, p === 'die' ? 21 : 16.6, 13, '#fff0b8', 0.75); return; }
  var L = p === 'atk' ? [[56, 37], [54, 50]] : p === 'cast' ? [[53, 23], [8, 25]] : p === 'hit' ? [[52, 47], [6, 43]] : [[54, 41], [10, 45]]; L.forEach(function (q) { halo(g, q[0], q[1], p === 'cast' ? 19 : 13, '#ff8a3a', p === 'cast' ? 0.75 : 0.5); }); } });

// 24화 으능정이 맏형: 동생들 등불 열둘을 혼자 달고 달리는 형. 멈춘 적이 없어 망토가 내려온 적이 없다. 걷히면 등불은 셋, 망토가 처음으로 내려온다
function lantern(g, c, s) { at0(g, 0, 0, 0, s || 1, 0, function (g) { line(g, [0, -6, 0, -3], IK(c), 1.6); part(g, function (g) { blob(g, [-4.4, 0, -3.4, -3.8, 3.4, -3.8, 4.4, 0, 3.4, 3.8, -3.4, 3.8]); }, c, { sd: 1, hl: 0.6, ln: 0.9 }); part(g, el(0, 0.3, 2, 2.6), '#fff6d0', { flat: 1, ln: 0 }); part(g, function (g) { RR(g, -2.6, -4.8, 5.2, 1.8, 0.6); }, '#5a3a30', { sd: 0, hl: 0, ln: 0.6 }); part(g, function (g) { RR(g, -2, 3.2, 4, 1.6, 0.5); }, '#5a3a30', { sd: 0, hl: 0, ln: 0.6 }); }); }
var LC = ['#ff9d4a', '#ffc94a', '#ff7f62'];
boss('roen', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', AR = '#cfe0f4', ARd = '#8fa8cc', CP = '#4a62b8', SK = '#f2c79e', HR = '#5a3a2a', run = bat && !die, i;
  if (bat) {      // 등불을 꿴 줄: 몸 둘레를 활처럼 돈다
    var P = []; for (i = 0; i < 11; i++) { var a = (204 - i * 24.6) * Math.PI / 180, k = cast ? 1.04 : 1; P.push([32 + Math.cos(a) * 29 * k, 33 - Math.sin(a) * 29 * k + (i % 2 ? 1 : 0)]); }
    for (i = 0; i < 10; i++) { var mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2; g.beginPath(); g.moveTo(P[i][0], P[i][1] - 5); g.quadraticCurveTo(mx, my - 1, P[i + 1][0], P[i + 1][1] - 5); g.lineWidth = 1.7; g.strokeStyle = '#2a1c20'; g.stroke(); }
  }
  upper(g, pose, function () {
    if (run) part(g, function (g) { var w = step === 1 ? 2 : step === 2 ? -2 : 0; g.moveTo(24, 36); g.quadraticCurveTo(12, 32 - w, 1, 37 + w); g.quadraticCurveTo(6, 40, 1, 45 + w); g.quadraticCurveTo(8, 46, 5, 52 - w); g.quadraticCurveTo(16, 47, 27, 51); g.closePath(); }, CP, { sd: 2.6, hl: 1.2 });
    else part(g, function (g) { g.moveTo(22, 37); g.quadraticCurveTo(15, 48, 14, 59); g.quadraticCurveTo(20, 61.6, 26, 59.6); g.quadraticCurveTo(34, 62, 42, 59.6); g.quadraticCurveTo(47, 61, 49, 58); g.quadraticCurveTo(46, 46, 40, 37); g.closePath(); }, CP, { sd: 2.8, hl: 1.2 });
  });
  function boot(x, y, r, back) { at0(g, x, y, r, 1, 0, function (g) { part(g, function (g) { RR(g, -3.4, -8, 6.8, 12, 2.4); }, back ? S1(AR) : AR, { sd: 1.4 }); part(g, function (g) { blob(g, [-4, 6.4, -4, 2, 1.6, 1, 7.4, 3.6, 7, 6.6]); }, back ? S1(ARd) : ARd, { sd: 1 }); }); }
  if (run) { boot(20, 53 - (step === 1 ? 1 : 0), 0.75 - (step ? 0.3 : 0), 1); boot(42, 53.4 - (step === 2 ? 2 : 0), -0.4 + (step ? 0.3 : 0), 0); } else if (!die) { boot(27, 54.6 - (step === 1 ? 2 : 0), 0, 1); boot(37, 54.6 - (step === 2 ? 2 : 0), 0, 0); }
  g.save(); g.translate(32, 54); if (run) g.rotate(0.1); if (die) g.translate(0, 5); g.translate(-32, -54);
  upper(g, die ? '' : pose, function () {
    part(g, cap(23, 41, run ? 14 : 19, run ? 46 : 50, 2.8), S1(AR), { sd: 1 }); part(g, circ(run ? 13.6 : 19, run ? 46.4 : 51, 3), ARd, { sd: 0.8 });
    part(g, function (g) { g.moveTo(22, 37.4); g.quadraticCurveTo(31, 34.6, 41, 37.4); g.quadraticCurveTo(43.4, 44, 41, 52.6); g.quadraticCurveTo(31.6, 56, 22, 52.6); g.quadraticCurveTo(19.4, 44, 22, 37.4); g.closePath(); }, AR, { sd: 3, hl: 1.2, gl: function (g) { E(g, 25.4, 41, 1.2, 3); } });
    part(g, function (g) { poly(g, [31.6, 39.4, 36.4, 44, 31.6, 50, 26.8, 44]); }, '#ffd86a', { sd: 1.2 }); curve(g, 22, 50, 31.6, 53.4, 41, 50, M('#6fd6f0'), 1.6);
    on(18.6, 35, 0.66);
    g.save(); g.translate(32, 38); g.scale(0.86, 0.86); g.rotate(die ? -0.12 : 0); g.translate(-31, -39);
    part(g, function (g) { blob(g, [18, 24, 19.6, 13, 31, 10.4, 43, 13, 46, 24, 43, 33, 33, 38, 22, 34]); }, SK, { sd: 2.6 }); part(g, el(21.6, 27, 2.2, 2.8), SK, { sd: 0.8 });
    var wind = run ? -1 : 0;
    part(g, function (g) { if (run) poly(g, [20, 33, 18.6, 27, 9, 29, 14, 23.4, 3, 20.6, 12, 17, 4, 9.6, 16, 10, 14.6, 3, 26, 6.6, 34, 4.4, 44, 9, 47.4, 20, 43, 17, 40.6, 21, 36, 15.6, 31, 20, 27, 17, 24, 24, 22.4, 25]); else poly(g, [19, 33, 12.6, 30.4, 16, 26, 10.4, 21, 15.6, 18.4, 12, 11, 19.6, 11, 21.4, 4.4, 27.6, 6.6, 30, -0.6, 35, 5, 41.6, 3, 42.6, 8, 49.6, 9.6, 47, 14.6, 50.4, 20.6, 46.4, 23, 43.6, 19, 40, 22, 36, 16.6, 31.4, 21, 27, 17.6, 25, 24, 21.6, 31]); }, HR, { sd: 2.4, hl: 1 });
    part(g, function (g) { g.moveTo(17.4, 19); g.quadraticCurveTo(31, 11.6, 46.4, 15.6); g.lineTo(46.8, 18.8); g.quadraticCurveTo(31, 15, 17.8, 22.6); g.closePath(); }, KN.red, { sd: 0.7 }); if (run) part(g, function (g) { poly(g, [18, 19.4, 5, 14, 8, 19, 3, 23, 18, 23]); }, KN.red, { sd: 0.8 });
    if (bat) { eyes2(g, pose, 32, 26.4, { r: 2.3, d: 9, iris: '#4a78c8', brow: 0.7, skin: SK, bag: 1, bc: HR, bw: 1.6, shut: die }); if (die) grin(g, 37, 32.6, 7, 4); else if (atk || cast) grit(g, 37, 33, 7, 3.6); else part(g, el(37.4, 33, 2.4, 2), '#7a2f2c', { sd: 0, hl: 0 }); tear(g, 24.4, 24, 0.8); tear(g, 14, 32, 0.8); }
    else { eyes2(g, pose, 32, 26.4, { r: 2.3, d: 9, iris: '#4a78c8', brow: -0.4, skin: SK, bc: HR, bw: 1.6, shut: !atk, lw: 1.4 }); grin(g, 37, 32.4, 8, 4.8); blush(g, 28, 30.8, 2.4); }
    g.restore();
    var h = die ? [46, 53] : atk ? [47, 42] : cast ? [48, 31] : bat ? [47, 45] : [47, 42]; 
    if (bat && !die) { at0(g, h[0], h[1], atk ? 0.95 : cast ? 0 : 0.5, 1, 0, function (g) { part(g, cap(0, 5, 0, -13, 1.2), '#8a5a34', { sd: 0.5 }); line(g, [0, -13, 5, -14], M('#8a5a34'), 2); at0(g, 5, -8.6, atk ? -0.95 : -0.4, 1.25, 0, function (g) { lantern(g, '#ffc94a'); }); }); }
    else if (!die) { [[0, 0], [5.4, 3], [-5.4, 4]].forEach(function (q, i) { at0(g, h[0] + 2 + q[0], h[1] + 9 + q[1], 0, 0.96, 0, function (g) { lantern(g, LC[i]); }); }); }
    part(g, cap(40, 41, h[0], h[1], 2.8), AR, { sd: 1 }); part(g, el(39.6, 40, 5, 4.2, 0.2), AR, { sd: 1.5, hl: 1 }); curve(g, 35.6, 42, 40, 45.4, 44.6, 41.6, M('#6fd6f0'), 1.4); part(g, circ(h[0], h[1], 2.9), ARd, { sd: 0.8 });
  }); g.restore();
  if (bat) P.forEach(function (q, i) { at0(g, q[0], q[1], ((i % 3) - 1) * 0.14 - 0.1, i % 2 ? 0.92 : 1.04, 0, function (g) { lantern(g, LC[i % 3]); }); });
  if (die) [[8, 56, 0], [17, 58, 1], [55, 57, 2]].forEach(function (q) { at0(g, q[0], q[1], 0, 1, 0, function (g) { lantern(g, LC[q[2]]); }); });
}, glow: function (g, p, st, on) { halo(g, 32, 32, 33, '#ffcf6a', on.is ? (p === 'cast' ? 0.66 : 0.42) : 0.36); }, lite: function (g, p, st, on) { if (!on.is) { if (p !== 'die') halo(g, 50, 52, 12, '#ffd77a', 0.5); return; } for (var i = 0; i < 11; i += 5) { var a = (204 - i * 24.6) * Math.PI / 180; halo(g, 32 + Math.cos(a) * 29, 33 - Math.sin(a) * 29, p === 'cast' ? 15 : 10, '#ffd77a', 0.5); } halo(g, p === 'atk' ? 60 : 54, p === 'cast' ? 22 : 36, p === 'cast' ? 17 : 12, '#ffe08a', 0.6); } });

// 25화 장태산 약손: 온 세계의 소리를 가방에 멘 의원. 제 몸은 가방 밑에 깔릴 지경이다. 걷히면 가방이 홀쭉해지고 처음으로 입을 연다
var BAG = '#9a7b52';
function bagShape(g, u) { g.moveTo(9, 52); g.quadraticCurveTo(-2 - u, 44, 1 - u, 28); g.quadraticCurveTo(3 - u, 12 - u, 15, 7 - u); g.quadraticCurveTo(22, 0 - u, 32, 3 - u * 0.6); g.quadraticCurveTo(44, -2 - u * 0.6, 53, 7 - u); g.quadraticCurveTo(63 + u, 14, 61.6 + u, 30); g.quadraticCurveTo(63 + u, 44, 54, 52); g.quadraticCurveTo(32, 58, 9, 52); g.closePath(); }
boss('morga', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', calm = !bat, SK = '#eec39c', RB = '#4f8a78', RBd = '#35645a', CL = '#f4efe2', u = cast ? 1.6 : pose === 'hit' ? -1 : 0, dx = bat ? 7 : 0, dy = bat ? 0 : -4;
  if (!calm) {
    upper(g, pose === 'atk' ? '' : pose, function () {
      part(g, function (g) { bagShape(g, u); }, BAG, { sd: 6, hl: 1.6 });
      // 속에서 밀어낸 소리들: 종 · 나팔 · 벌린 입 · 손바닥
      function bump(f, x, y, r, sc) { at0(g, x, y, r, sc, 0, function (g) { part(g, f, lt(m(BAG), 0.14), { sd: 2.4, hl: 1.2, ln: 0.9 }); }); }
      bump(function (g) { g.moveTo(-6.6, 7); g.quadraticCurveTo(-4.6, 4, -4.6, -1); g.quadraticCurveTo(-4, -7, 0, -7.4); g.quadraticCurveTo(4, -7, 4.6, -1); g.quadraticCurveTo(4.6, 4, 6.6, 7); g.quadraticCurveTo(0, 9, -6.6, 7); g.closePath(); }, 13, 17, -0.3, 1.02 + u * 0.05);
      at0(g, 29.6, 11, 0.08, 1 + u * 0.06, 0, function (g) { part(g, function (g) { blob(g, [-8, 0, -4, -4.6, 4, -4.6, 8, 0, 4, 5.4, -4, 5.4]); }, lt(m(BAG), 0.14), { sd: 2, hl: 1.2, ln: 0.9 }); part(g, function (g) { blob(g, [-4.8, 0, -2, -1.8, 2, -1.8, 4.8, 0, 2, 2.8, -2, 2.8]); }, css(S2(BAG)) && S2(BAG), { sd: 0, hl: 0, ln: 0.8 }); });
      bump(function (g) { g.moveTo(-5, 6); g.quadraticCurveTo(-8, 1, -7, -1.6); g.quadraticCurveTo(-5.4, -2, -4.4, 0); g.lineTo(-4.6, -6); g.quadraticCurveTo(-3, -8, -1.8, -6); g.lineTo(-1.2, -7.6); g.quadraticCurveTo(0.4, -9.4, 1.6, -7.4); g.lineTo(2, -6.4); g.quadraticCurveTo(4, -7.6, 4.6, -5.4); g.quadraticCurveTo(6, 1, 4, 6); g.closePath(); }, 10, 37, -0.2, 0.96);
      part(g, function (g) { poly(g, [22, 23, 31, 21, 32.4, 29, 23.6, 31]); }, '#b8683f', { sd: 1 }); [[22, 25, 20, 25.4], [23, 29, 21, 29.6], [31.6, 24, 33.8, 23.6], [32, 27.6, 34.2, 27.2]].forEach(function (l) { line(g, l, M(CL), 1); });      // 기운 자리
      curve(g, 20, 5 - u, 31, 10 - u, 43, 3.4 - u, IK(BAG), 1.4); [[24, 5], [29, 7], [34, 6.6], [39, 4.6]].forEach(function (q) { line(g, [q[0], q[1] - 1 - u, q[0] + 0.4, q[1] + 3 - u], M(CL), 1.2); });
      part(g, function (g) { poly(g, [3, 45, 60, 45, 60, 49.4, 4, 49.4]); }, '#6a4630', { sd: 1 }); 
    });
    on(50, 15, 0.86);
  } else {      // 홀쭉해진 가방은 발치에 입을 벌리고 누웠다
    part(g, function (g) { blob(g, [1, 60, 2, 50, 10, 47, 20, 49, 26, 54, 25, 61, 12, 62]); }, BAG, { sd: 2.6, hl: 1.2 }); part(g, el(10.6, 49.6, 7, 3, 0.16), css(S2(BAG)) && S2(BAG), { sd: 0, hl: 0 }); line(g, [5, 57, 12, 55.4, 18, 58], css(S2(BAG)), 1);
  }
  g.save(); g.translate(dx + (die ? 2 : 0), dy + (die ? 6 : 0)); if (bat) { g.translate(32, 60); g.scale(0.84, 0.84); g.translate(-32, -60); }
  upper(g, die ? '' : pose, function () {
    if (!die) [[27, step === 1 ? 1.6 : 0], [37, step === 2 ? 1.6 : 0]].forEach(function (L) { part(g, el(L[0] + 1, 60 - (bat ? 0.4 : -3) - L[1], 5, 2.6), '#3a2e30', { sd: 0.8 }); });
    part(g, function (g) { g.moveTo(24, 38); g.quadraticCurveTo(31, 35, 39, 38); g.quadraticCurveTo(45, 48, 46.6, bat ? 58 : 61); g.quadraticCurveTo(32, bat ? 62 : 65, 17, bat ? 58 : 61); g.quadraticCurveTo(19, 48, 24, 38); g.closePath(); }, RB, { sd: 3.4, hl: 1.1 });
    part(g, function (g) { poly(g, [29, 38, 36, 38, 40, 47, 35.6, 46, 32, 42, 28, 47, 24.6, 46]); }, CL, { sd: 1 }); curve(g, 20, 51, 32, 54.4, 44, 51, M(RBd), 2.4); line(g, [33, 53, 32, 60], M(RBd), 2.4);
    if (bat) { line(g, [24, 38, 18, 52], IK('#6a4630'), 4); line(g, [24, 38, 18, 52], M('#8a5c3c'), 2.2); line(g, [39.4, 38, 44, 50], IK('#6a4630'), 4); line(g, [39.4, 38, 44, 50], M('#8a5c3c'), 2.2); }
    // 머리: 흰 두건과 입가리개
    g.save(); g.translate(31, 39); g.rotate(bat ? 0.06 : cast ? -0.08 : 0); g.scale(bat ? 1 : 0.94, bat ? 1 : 0.94); g.translate(-31, -39);
    part(g, function (g) { blob(g, [18, 24, 19.6, 13, 31, 10.4, 43, 13, 46, 24, 43, 33, 33, 38, 22, 34]); }, SK, { sd: 2.6 }); part(g, el(21, 27, 2.2, 2.8), SK, { sd: 0.8 });
    part(g, function (g) { poly(g, [19, 30, 18, 20, 25, 17, 25, 24, 23, 30]); }, '#8d8a90', { sd: 1 });
    part(g, function (g) { g.moveTo(16.4, 21); g.quadraticCurveTo(15, 9, 31, 7); g.quadraticCurveTo(47, 8, 47.6, 19.6); g.quadraticCurveTo(31, 13.6, 16.4, 21); g.closePath(); }, CL, { sd: 2.4, hl: 1 }); part(g, function (g) { poly(g, [17.6, 17, 8, 13, 10, 19.6]); poly(g, [17.4, 20, 9, 25, 14.6, 27]); }, CL, { sd: 1 }); part(g, circ(38, 12.6, 2.6), '#e0a83e', { sd: 0.8 }); 
    if (bat) {
      eyes2(g, pose, 32, 23, { r: 2.2, d: 9, iris: '#3f8a74', brow: -0.8, bc: '#8d8a90', bw: 1.6, skin: SK, bag: 1, shut: die });
      part(g, function (g) { g.moveTo(20.6, 27.4); g.quadraticCurveTo(33, 30, 46.4, 26.6); g.quadraticCurveTo(46, 34, 41, 37); g.quadraticCurveTo(33, 40.6, 24.6, 36.6); g.quadraticCurveTo(21, 33, 20.6, 27.4); g.closePath(); }, CL, { sd: 1.8, hl: 0.8 }); curve(g, 25, 31.6, 34, 33.4, 43.6, 31, css(S1(CL)), 1); curve(g, 27, 35, 34, 36.6, 41, 34.4, css(S1(CL)), 0.9); if (pose === 'hit') dot(g, 36, 33, 1.4, css(S1(CL)));
    } else {
      eyes2(g, pose, 32, 24, { r: 2.2, d: 9, iris: '#3f8a74', brow: -0.6, bc: '#8d8a90', bw: 1.6, skin: SK, shut: !atk, lw: 1.4 }); if (cast) part(g, el(38, 32, 2.8, 3), '#8a3634', { sd: 0, hl: 0 }); else grin(g, 37.6, 31.4, 7.6, 4.6); blush(g, 28, 28.8, 2.4);
      part(g, function (g) { g.moveTo(21, 34); g.quadraticCurveTo(33, 41, 44, 34); g.quadraticCurveTo(45, 42, 33, 43.4); g.quadraticCurveTo(21, 42, 21, 34); g.closePath(); }, CL, { sd: 1.4 });
    }
    g.restore();
    if (die && bat) return;
    // 손: 「쉿」
    var h = bat ? (atk ? [50, 42] : cast ? [48, 30] : [38.4, 37]) : [47, 44];
    if (!bat && !die) { part(g, cap(22, 43, 16, 52, 3), RB, { sd: 1 }); part(g, circ(15.6, 53, 2.8), SK, { sd: 0.7 }); }
    part(g, cap(40, 43, (40 + h[0]) / 2 + (bat && !atk && !cast ? 6 : 1), (43 + h[1]) / 2 + 3, 3.2), RB, { sd: 1.1 }); part(g, cap((40 + h[0]) / 2 + (bat && !atk && !cast ? 6 : 1), (43 + h[1]) / 2 + 3, h[0] + 1, h[1] + 2, 2.8), RB, { sd: 1 }); 
    if (atk) { part(g, cap(h[0], h[1], h[0] + 7, h[1] - 1, 1.3), KN.gold, { sd: 0.6 }); part(g, circ(h[0], h[1], 3), SK, { sd: 0.8 }); } else if (bat) { part(g, cap(h[0], h[1] - 1, h[0] - 0.6, h[1] - 9, 1.6), SK, { sd: 0.5 }); part(g, circ(h[0] + 0.6, h[1], 3), SK, { sd: 0.8 }); } else { part(g, circ(h[0], h[1], 3), SK, { sd: 0.8 }); at0(g, h[0] + 6, h[1] - 7, 0.2, 0.9, 0, function (g) { croissant.length; part(g, function (g) { blob(g, [-6, 1, -5, -4, 0, -5.6, 5, -4, 6, 1, 0, 4]); }, '#f6fbff', { sd: 1.2 }); }); }
  }); g.restore();
}, lite: function (g, p, st, on) {
  if (on.is && p === 'cast') [[13, 17, 0], [30, 11, 2], [10, 37, 3]].forEach(function (q) { halo(g, q[0], q[1], 12, '#ffe9a8', 0.5); [7, 10].forEach(function (r) { g.beginPath(); g.arc(q[0], q[1], r, -2.4 + q[2] * 0.3, -0.7 + q[2] * 0.3); g.lineWidth = 1; g.strokeStyle = 'rgba(255,240,190,.9)'; g.stroke(); }); });
  if (!on.is && p !== 'die') { [5, 8].forEach(function (r) { g.beginPath(); g.arc(11, 49, r + 3, -2.3, -0.8); g.lineWidth = 1.1; g.strokeStyle = 'rgba(255,240,190,.85)'; g.stroke(); }); shine(g, 7, 33, 2.4, '#fff1b0'); shine(g, 17, 30, 1.8, '#fff1b0'); } } });

// 27화 잿불 화덕지기: 왕의 투구 조각을 가면으로 쓰고 불붙은 빵삽으로 길을 태우는 기사. 걷히면 삽 위에는 불 대신 빵이 있다
boss('apostle', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', IV = '#e6dcc8', IVd = '#a99c88', SO = '#3a3236', CP = '#4a3f46', SK = '#e6b48c', KG6 = K.KG;
  function peel(g, L) {      // 빵삽. 손이 (0,0)
    part(g, cap(0, 14, 0, -L, 1.7), '#7a5236', { sd: 0.8 }); part(g, function (g) { g.moveTo(-3, -L); g.quadraticCurveTo(-10, -L - 3, -9.6, -L - 10); g.quadraticCurveTo(-9, -L - 19, 0, -L - 19); g.quadraticCurveTo(9, -L - 19, 9.6, -L - 10); g.quadraticCurveTo(10, -L - 3, 3, -L); g.closePath(); }, bat ? '#5a3a2c' : '#c89256', { sd: 2.2, hl: 1 });
    if (bat && !die) { flame(g, -4.6, -L - 10, 1.05); flame(g, 5, -L - 9, 0.95); flame(g, 0, -L - 13, 1.35); } else at0(g, 0, -L - 10, 0, 0.36, 0, function (g) { loaf(g); });
  }
  // 불붙은 망토 자락
  upper(g, pose, function () { var w = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
    part(g, function (g) { g.moveTo(24, 36); g.quadraticCurveTo(10, 42, 5, 57 + w); g.lineTo(10, 53); g.lineTo(13, 60 - w); g.lineTo(19, 54); g.lineTo(24, 60); g.lineTo(40, 60); g.lineTo(44, 54); g.lineTo(49, 59 + w); g.quadraticCurveTo(47, 44, 39, 36); g.closePath(); }, bat ? CP : '#e9e0cc', { sd: 3, hl: 1 }); 
    if (bat && !die) [[7, 57, 0.6], [14, 59, 0.7], [23, 60, 0.55]].forEach(function (q) { flame(g, q[0], q[1] - 1, q[2]); }); });
  if (!die) [[25.4, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.8, 48, 7.6, 11 - L[1], 2); }, i ? IVd : S1(IVd), { sd: 1.4 }); part(g, function (g) { poly(g, [L[0] - 5, 61 - L[1], L[0] - 4.4, 56 - L[1], L[0] + 2, 55 - L[1], L[0] + 8, 60 - L[1], L[0] + 8, 61 - L[1]]); }, i ? SO : S1(SO), { sd: 1 }); });
  g.save(); if (die) g.translate(0, 6); upper(g, die ? '' : pose, function () {
    part(g, cap(22, 41, 15, 48, 2.8), S1(IVd), { sd: 1 }); part(g, circ(14.6, 49, 3), SO, { sd: 0.8 });
    part(g, function (g) { poly(g, [21, 47, 43, 47, 47, 57, 40, 55, 36, 60, 31.6, 55.4, 27, 60, 23.6, 55, 17, 57]); }, SO, { sd: 1.8, hl: 1 });
    part(g, function (g) { g.moveTo(21, 37); g.quadraticCurveTo(31, 34, 42, 37); g.quadraticCurveTo(45.4, 43, 43.4, 50); g.quadraticCurveTo(31.6, 53, 20, 50); g.quadraticCurveTo(17.6, 43, 21, 37); g.closePath(); }, IV, { sd: 3, hl: 1 });
    lattice(g, function (g) { g.moveTo(25, 40); g.quadraticCurveTo(32, 38, 39, 40); g.quadraticCurveTo(39.4, 47.4, 32, 50.6); g.quadraticCurveTo(24.6, 47.4, 25, 40); g.closePath(); }, bat ? '#5a4038' : KN.bake, 4.2);
    part(g, function (g) { poly(g, [36, 36, 42.4, 37, 44.6, 43, 43.4, 50, 38, 51.6, 40, 46, 37, 43, 39, 40]); }, SO, { sd: 1, ln: 0.7 });      // 그을음
    on(14.8, 34, 0.76);
    g.save(); g.translate(31.6, 38); g.rotate(die ? 0.12 : 0); g.scale(0.94, 0.94); g.translate(-31, -39);
    // 그을린 머핀 투구: 정수리가 터져 불씨가 샌다
    part(g, function (g) { g.moveTo(17, 22); g.quadraticCurveTo(14, 32, 18, 38); g.quadraticCurveTo(31, 44, 45.4, 37.4); g.quadraticCurveTo(49.6, 31, 47, 21); g.closePath(); }, IVd, { sd: 2.6, hl: 1 }); curve(g, 17.6, 36.8, 31, 42, 46, 36, M(KN.gold), 1.7);
    part(g, function (g) { blob(g, [22.4, 26, 24.6, 17, 35, 14.6, 46, 18, 47, 28, 40, 37, 28, 36]); }, bat ? '#1c1418' : SK, { sd: bat ? 0 : 2.2, hl: 0 });
    if (bat) {      // 왕의 문 투구에서 떨어진 조각: 문 한 짝과 쇠띠와 고리
      part(g, circ(43, 25.6, 2.5), '#ff9a3a', { flat: 1, ln: 0 }); dot(g, 43, 25.6, 1.2, '#ffe9a0'); if (pose !== 'hit') line(g, [40.4, 21.6, 46, 20.4], '#ff8a2e', 1.2);
      part(g, function (g) { poly(g, [23, 13.4, 39.6, 12.6, 38.6, 18, 40, 22, 37.6, 27, 39, 31, 36.4, 35, 37, 39.4, 25.4, 37]); }, KG6.door, { sd: 2.6, hl: 1.3, ln: 1.2 });
      line(g, [24.4, 18, 38.2, 16.6], M(KG6.old), 2.2); line(g, [25.4, 32.6, 36.6, 33.8], M(KG6.old), 2.2); [[27, 21], [27.4, 29.4], [35, 20]].forEach(function (q) { dot(g, q[0], q[1], 1, M(KG6.old)); });
      part(g, function (g) { poly(g, [27, 22.6, 37, 25, 36, 28, 28.6, 26.8]); }, '#0d0917', { sd: 0, hl: 0, ln: 0.8 }); if (pose !== 'hit' && !die) part(g, function (g) { poly(g, [29, 24.2, 36, 25.6, 35.2, 27, 30, 26]); }, '#ffb04a', { flat: 1, ln: 0 });
      g.beginPath(); E(g, 35.4, 31, 1.8, 2.2); g.lineWidth = 1.8; g.strokeStyle = IK(KN.gold); g.stroke(); g.lineWidth = 0.9; g.strokeStyle = M(KN.gold); g.stroke(); line(g, [39.4, 13, 38.6, 18, 40, 22, 37.6, 27, 39, 31, 36.4, 35, 37, 39], M(KG6.crack), 1);
    } else {
      part(g, function (g) { poly(g, [23, 27, 24, 17, 34, 14, 46.4, 17.6, 45, 21, 38, 18.6, 30, 20.6, 27, 27]); }, '#8a5a3a', { sd: 1.2 });
      eyes2(g, pose, 32.6, 26, { r: 2.2, d: 8.6, iris: '#a86a3a', brow: -0.9, bc: '#6a4430', bw: 1.6, skin: SK, bag: 1, shut: die }); curve(g, 34.4, 33.4, 37.6, 35.4, 41, 33, IK(SK), 1.2); tear(g, 30, 31, 0.8); dot(g, 43.6, 31.6, 1.5, 'rgba(60,40,44,.4)'); line(g, [26.6, 31, 29, 33.6], 'rgba(60,40,44,.4)', 1.8);
    }
    part(g, function (g) { g.moveTo(12, 20.6); g.quadraticCurveTo(9.4, 12, 16.6, 7.4); g.quadraticCurveTo(21, 0.6, 28, 2); g.lineTo(29.6, 5.4); g.lineTo(32.4, 1); g.lineTo(35.6, 4.6); g.lineTo(38, 1.6); g.quadraticCurveTo(45, 2.6, 47.6, 8.6); g.quadraticCurveTo(54, 14, 51.4, 20); g.quadraticCurveTo(46.6, 22.4, 42, 19.6); g.quadraticCurveTo(36, 21.6, 31, 19.4); g.quadraticCurveTo(25, 22.6, 20.6, 20); g.quadraticCurveTo(16, 23, 12, 20.6); g.closePath(); }, IV, { sd: 3.8, hl: 1.3, gl: function (g) { E(g, 20.6, 10, 3.6, 1.6, -0.55); } });
    part(g, function (g) { poly(g, [28, 2, 29.6, 5.4, 32.4, 1, 35.6, 4.6, 38, 1.6, 45, 3.6, 46, 8, 42, 10.6, 39.6, 8.4, 36.6, 14, 33, 9, 29, 11.6, 25, 5.6]); }, SO, { sd: 1.2, ln: 0.7 });
    if (bat && !die) { line(g, [33, 9, 34, 13, 31.6, 17], M('#ff8a2e'), 1.3); line(g, [42, 10.6, 43.6, 15], M('#ff8a2e'), 1.2); flame(g, 32.6, 4.4, 0.6); }
    g.restore();
    if (die) { part(g, cap(43, 42, 48, 50, 2.8), IVd, { sd: 1 }); part(g, circ(48.4, 51, 3), SO, { sd: 0.8 }); return; }
    var h = atk ? [43, 45] : cast ? [51, 34] : pose === 'hit' ? [49, 47] : [51, 45];
    at0(g, h[0], h[1], atk ? 1.12 : cast ? 0 : pose === 'hit' ? 0.4 : 0.1, 0.92, 0, function (g) { peel(g, atk ? 1 : cast ? 13 : 19); });
    part(g, cap(41, 41, h[0], h[1], 2.8), IVd, { sd: 1.1 }); part(g, function (g) { blob(g, [35, 42, 36, 36, 42, 34, 48.4, 37.6, 48.6, 42, 42, 44.6]); }, IV, { sd: 1.8, hl: 1 }); curve(g, 36, 42, 42, 46, 48, 41.6, M(KN.gold), 1.4); part(g, circ(h[0], h[1], 3.1), SO, { sd: 0.8 });
  }); g.restore();
  if (die) { at0(g, 12, 56, 1.5, 0.8, 0, function (g) { part(g, function (g) { poly(g, [-7, -12, 8, -12, 6, -4, 8, 2, 5, 11, -5, 9]); }, KG6.door, { sd: 2 }); line(g, [-6, -7, 7, -8], M(KG6.old), 2); }); }
}, glow: function (g, p, st, on) { if (on.is) halo(g, 36, 30, 32, '#ff7a34', p === 'cast' ? 0.5 : 0.28); else halo(g, 32, 34, 28, '#ffe0a0', 0.36); }, lite: function (g, p, st, on) { if (on.is) { var q = p === 'atk' ? [58, 36] : p === 'cast' ? [51, 12] : [53, 15]; halo(g, q[0], q[1], p === 'cast' ? 22 : 15, '#ffa03a', p === 'cast' ? 0.75 : 0.5); } } });

// ───────── 큰 몸 ─────────
function P2(g, p, c, sd, hl, ln, gl) { part(g, function (g) { blob(g, p); }, c, { sd: sd == null ? 6 : sd, hl: hl == null ? 2 : hl, ln: ln || 1.8, gl: gl }); }
function PL(g, p, c, sd, hl, ln) { part(g, function (g) { poly(g, p); }, c, { sd: sd == null ? 4 : sd, hl: hl == null ? 1.6 : hl, ln: ln || 1.8 }); }
function thatch(g, x, y, s, r, lit) {      // 초가 한 채. (x,y) 는 바닥 가운데
  at0(g, x, y, r || 0, s, 0, function (g) {
    part(g, function (g) { RR(g, -13, -14, 26, 14, 1); }, '#e9dab6', { sd: 2.4, ln: 1.4 }); line(g, [-13, -7, -4, -7], M('#7a5230'), 1.4); part(g, function (g) { RR(g, -1, -10.6, 8.4, 8, 0.8); }, lit ? '#ffd45a' : '#6a4a3a', { sd: 0, hl: 0, ln: 1.4 }); line(g, [3.2, -10.6, 3.2, -2.6], M('#7a5230'), 1); line(g, [-1, -6.6, 7.4, -6.6], M('#7a5230'), 1);
    part(g, function (g) { g.moveTo(-19, -11); g.quadraticCurveTo(-16, -27, 0, -29); g.quadraticCurveTo(16, -27, 19, -11); g.quadraticCurveTo(10, -15.6, 0, -14); g.quadraticCurveTo(-10, -15.6, -19, -11); g.closePath(); }, '#dcae54', { sd: 4, hl: 1.6, ln: 1.6 }); [[-8, -24, -12, -15], [0, -27, 0, -15.4], [8, -24, 12, -15]].forEach(function (l) { line(g, l, css(S1('#dcae54')), 1.3); });
  });
}
function pine(g, x, y, s) { at0(g, x, y, 0, s, 0, function (g) { part(g, function (g) { RR(g, -1.6, -6, 3.2, 7, 0.6); }, '#6a4630', { sd: 0.6, ln: 1.2 }); part(g, function (g) { poly(g, [0, -27, 7, -16, 4, -16, 9.4, -5, -9.4, -5, -4, -16, -7, -16]); }, '#4c7a4a', { sd: 2.4, hl: 1.2, ln: 1.4 }); }); }
function hillTown(g, lit) {      // 산과 마을. (0,0) 이 밑면 가운데. 폭 164 · 높이 96
  P2(g, [-84, -8, -72, -26, -50, -34, -20, -40, 20, -42, 54, -34, 74, -24, 84, -8, 60, 4, 0, 8, -60, 4], '#8a6a48', 8, 2);
  [[-66, -4, -60, 5], [-30, -2, -24, 8], [14, 0, 20, 10], [50, -4, 46, 6]].forEach(function (l) { line(g, l, css(S1('#8a6a48')), 2); });
  part(g, function (g) { g.moveTo(-70, -28); g.quadraticCurveTo(-60, -66, -44, -78); g.lineTo(-34, -92); g.lineTo(-24, -82); g.quadraticCurveTo(-8, -62, 4, -38); g.closePath(); }, '#7f8a86', { sd: 7, hl: 2.4, ln: 1.8 });
  part(g, function (g) { poly(g, [-48, -74.6, -34, -92, -22, -80, -17, -73, -25, -76, -30, -69, -36, -76, -42, -70]); }, '#f4f1e8', { sd: 2.4, hl: 1, ln: 1.4 }); line(g, [-30, -66, -36, -54, -30, -42], css(S1('#7f8a86')), 2);
  part(g, function (g) { g.moveTo(-86, -10); g.quadraticCurveTo(-78, -36, -54, -40); g.quadraticCurveTo(-34, -52, -8, -45); g.quadraticCurveTo(20, -60, 48, -44); g.quadraticCurveTo(76, -40, 86, -10); g.quadraticCurveTo(78, -14, 72, -8); g.quadraticCurveTo(64, -16, 54, -8); g.quadraticCurveTo(40, -16, 28, -8); g.quadraticCurveTo(10, -17, -4, -8); g.quadraticCurveTo(-20, -16, -34, -8); g.quadraticCurveTo(-48, -16, -58, -8); g.quadraticCurveTo(-72, -16, -86, -10); g.closePath(); }, '#7aa352', { sd: 6, hl: 2.4, ln: 1.8 });
  pine(g, -66, -30, 1); pine(g, 66, -30, 0.92); pine(g, -2, -46, 0.8); thatch(g, -40, -24, 1, -0.06, lit); thatch(g, 24, -43, 0.98, 0.03, lit); thatch(g, 44, -19, 1.04, 0.06, lit);
  curve(g, -10, -14, -4, -28, 10, -36, M('#d9c08a'), 3.4);
}
function lavaCrack(g, p) { line(g, p, IK('#7a2a14'), 6); line(g, p, M('#ff7a2e'), 4); line(g, p, M('#ffe07a'), 1.6); }

// 3화 지게 거인 억쇠: 산과 마을을 통째로 지고 걷는다. 쉬면 다 깨진다. 걷히면 주저앉아 마을을 두 손으로 살며시 내려놓는다
var OK = { a: '#e0b088', A: '#b98560', b: mix(m('#e0b088'), sh1(m('#e0b088')), 0.55), cl: '#efe6cc', hr: '#6a4e3a' };
function okFace(g, pose, bat, die) {      // 가운데 (0,0), 반지름 34 쯤
  [[-33, 4], [35, 2]].forEach(function (e, i) { P2(g, [e[0] - 8, e[1], e[0] - 5, e[1] - 11, e[0] + 5, e[1] - 11, e[0] + 8, e[1], e[0] + 4, e[1] + 11, e[0] - 5, e[1] + 10], i ? OK.a : OK.b, 2.6, 1.2); });
  P2(g, [-34, -4, -28, -28, 0, -36, 28, -28, 36, -4, 32, 22, 6, 34, -24, 26], OK.a, 7, 2.2);
  PL(g, [-34, -6, -38, -20, -30, -22, -32, -36, -20, -32, -16, -44, -6, -36, 4, -46, 10, -36, 22, -40, 22, -30, 34, -28, 32, -18, 37, -8, 28, -16, 18, -20, 6, -17, -8, -21, -20, -16], OK.hr, 5, 2);
  part(g, function (g) { g.moveTo(-36, -8); g.quadraticCurveTo(0, -30, 36, -14); g.lineTo(37, -5); g.quadraticCurveTo(0, -20, -36, 2); g.closePath(); }, OK.cl, { sd: 2.4, hl: 1.2, ln: 1.6 }); 
  if (!bat || die) { line(g, [2, -40, 4, -56], IK('#6f9a4a'), 5); line(g, [2, -40, 4, -56], M('#6f9a4a'), 2.6); part(g, function (g) { g.moveTo(4, -55); g.quadraticCurveTo(-8, -70, -18, -62); g.quadraticCurveTo(-12, -52, 4, -55); g.closePath(); }, '#8fbf5a', { sd: 2, ln: 1.4 }); part(g, function (g) { g.moveTo(4, -56); g.quadraticCurveTo(12, -74, 24, -68); g.quadraticCurveTo(20, -55, 4, -56); g.closePath(); }, '#8fbf5a', { sd: 2, ln: 1.4 }); }      // 정수리에 돋은 싹
  at0(g, 0, 0, 0, 3, 0, function (g) {
    if (bat && !die) { eyes2(g, pose, -0.4, 0.4, { r: 1.9, d: 8, white: 1, brow: -1.1, bw: 2, bc: OK.hr, skin: OK.a, lw: 0.9 }); }
    else eyes2(g, pose, -0.4, 0.4, { r: 1.9, d: 8, shut: pose !== 'atk', brow: -0.7, bw: 2, bc: OK.hr, skin: OK.a, lw: 1.2 });
    part(g, el(4.4, 3.3, 2.3, 1.8), '#d18c66', { sd: 0.6, hl: 0.4, ln: 0.65 });
    if (bat && !die) { grit(g, 4, 7.7, 8.6, 3.6, 0.7); tear(g, -7.6, -3, 1); tear(g, 12.6, 1.6, 0.9); tear(g, -8.8, 5.4, 0.8); }
    else { grin(g, 4.6, 7.4, 9.4, 4.8, 0.7); blush(g, -4.4, 4.2, 2.2); blush(g, 11, 4, 1.8); }
  });
}
function okFoot(g, x, y, heel, back) {
  P2(g, [x - 24, y + 2, x - 24, y - 16, x - 10, y - 24, x + 10, y - 20, x + 26, y - 12, x + 30, y + 2], back ? OK.b : OK.a, 4.4, 1.8);
  [[14, -3], [21, -2.4], [27, -1.6]].forEach(function (t) { line(g, [x + t[0], y - 8, x + t[0] + 1, y - 1], css(S2(OK.a)), 1.6); });
  if (heel) { lavaCrack(g, [x - 24, y - 12, x - 16, y - 9, x - 18, y - 2]); lavaCrack(g, [x - 16, y - 9, x - 8, y - 12, x - 4, y - 7]); }
}
boss('bargan', { side: 8, up: 28, bust: [42, 54, 0.8], draw: function (g, W, H, pose, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', gy = H - 7, WD = '#8a5a34', a;
  if (!bat) {      // 앉은 모습: 무릎 앞에 마을을 내려놓았다. 빈 지게는 등 뒤에
    [[-1, 40], [1, 150]].forEach(function (q) { line(g, [96 + q[0] * 34, 70, q[1] - 6 * q[0], gy - 40], IK(WD), 11); line(g, [96 + q[0] * 34, 70, q[1] - 6 * q[0], gy - 40], M(WD), 7.4); });
    [[66, 88, 126, 88], [58, 116, 134, 116]].forEach(function (l) { line(g, l, IK(WD), 9); line(g, l, M(WD), 5.6); });
    P2(g, [34, gy - 24, 40, gy - 78, 66, gy - 106, 122, gy - 106, 150, gy - 78, 156, gy - 24, 96, gy - 4], OK.a, 10, 2.6, 2);
    part(g, function (g) { g.moveTo(62, gy - 104); g.lineTo(78, gy - 104); g.lineTo(74, gy - 20); g.lineTo(38, gy - 18); g.quadraticCurveTo(38, gy - 70, 62, gy - 104); g.closePath(); }, OK.cl, { sd: 6, hl: 2, ln: 1.8 }); part(g, function (g) { g.moveTo(112, gy - 104); g.lineTo(128, gy - 104); g.quadraticCurveTo(152, gy - 70, 153, gy - 18); g.lineTo(118, gy - 20); g.closePath(); }, OK.cl, { sd: 6, hl: 2, ln: 1.8 });
    g.save(); g.translate(97, gy - 134); g.rotate(die ? -0.05 : hit ? -0.12 : 0.04); okFace(g, die ? '' : pose, false, die); g.restore();
    P2(g, [10, gy - 10, 16, gy - 34, 48, gy - 40, 72, gy - 24, 66, gy - 2, 22, gy], OK.cl, 6, 2); P2(g, [182, gy - 10, 176, gy - 34, 144, gy - 40, 120, gy - 24, 126, gy - 2, 170, gy], OK.cl, 6, 2);
    at0(g, 97, gy - 8, 0, 0.74, 0, function (g) { hillTown(g, 1); });
    [[1, 30], [-1, 164]].forEach(function (q, i) { var x = q[1], s = q[0]; part(g, cap(x + s * 14, gy - 82, x - s * 4, gy - 48, 14), i ? OK.a : OK.b, { sd: 5, hl: 2, ln: 1.8 }); part(g, cap(x - s * 4, gy - 48, x + s * 8, gy - 22, 12), i ? OK.a : OK.b, { sd: 4, hl: 1.8, ln: 1.8 }); P2(g, [x - s * 4, gy - 20, x + s * 2, gy - 32, x + s * 18, gy - 30, x + s * 24, gy - 18, x + s * 16, gy - 6, x, gy - 6], i ? OK.a : OK.b, 3.6, 1.6); [[8, -9], [15, -11], [21, -16]].forEach(function (k) { line(g, [x + s * k[0], gy + k[1], x + s * (k[0] - 1), gy + k[1] - 8], css(S2(OK.a)), 1.6); }); });
    at0(g, 156, gy - 102, 0, 1.15, 0, function (g) { part(g, function (g) { blob(g, [-7, 2, -6, -5, 0, -8, 6, -5, 9, 1, 2, 5]); }, '#7fb6de', { sd: 2, ln: 1.4 }); PL(g, [6, -4, 12, -2, 6, 0], KN.gold, 0.6, 0, 1); dot(g, 3, -3.4, 1.3, '#1c1418'); PL(g, [-6, 0, -14, -3, -7, 4], '#5f96c0', 1, 0.6, 1.2); });
    return;
  }
  var lean = atk ? 0.05 : hit ? -0.06 : 0;
  // 지게 다리: 땅에 닿을 듯 말 듯
  g.save(); g.translate(96, gy - 30); g.rotate(lean); g.translate(-96, -(gy - 30));
  [[50, 92, 30, gy - 22], [138, 92, 158, gy - 22]].forEach(function (l) { line(g, l, IK(WD), 12); line(g, l, M(WD), 8); line(g, [l[0] - 2, l[1], l[2] - 2, l[3]], css(lt(m(WD), 0.3)), 1.8); });
  [[44, 128, 146, 128], [38, 160, 152, 160]].forEach(function (l) { line(g, l, IK(WD), 9.4); line(g, l, M(WD), 6); });
  g.save(); g.translate(96, 104 + (cast ? -5 : hit ? 3 : 0)); g.rotate(hit ? -0.05 : atk ? 0.04 : -0.02); g.scale(1.04, 1.04); hillTown(g, 1); g.restore();
  part(g, function (g) { RR(g, 26, 104, 140, 10, 4); }, WD, { sd: 3, hl: 1.6, ln: 1.8 }); 
  g.restore();
  // 다리: 무릎이 굽었다. 발뒤꿈치에서 용암이 샌다
  var lf = atk ? 8 : 0;
  part(g, cap(70, gy - 62, 58, gy - 26, 18), OK.b, { sd: 5, hl: 1.8, ln: 1.8 }); okFoot(g, 54, gy, 1, 1); part(g, cap(122, gy - 62, 132, gy - 26 - lf, 18), OK.a, { sd: 5, hl: 2, ln: 1.8 }); okFoot(g, 128, gy - lf, 1);
  part(g, function (g) { g.moveTo(48, gy - 74); g.lineTo(146, gy - 74); g.quadraticCurveTo(156, gy - 52, 154, gy - 34); g.lineTo(134, gy - 38); g.lineTo(112, gy - 32); g.lineTo(97, gy - 46); g.lineTo(80, gy - 32); g.lineTo(58, gy - 38); g.lineTo(38, gy - 34); g.quadraticCurveTo(38, gy - 54, 48, gy - 74); g.closePath(); }, OK.cl, { sd: 6, hl: 2, ln: 1.8 });
  g.save(); g.translate(96, gy - 60); g.rotate(lean); g.translate(-96, -(gy - 60));
  // 뒷팔: 지게 끈을 쥐었다
  part(g, cap(50, gy - 112, 34, gy - 84, 14), OK.b, { sd: 5, ln: 1.8 }); part(g, cap(34, gy - 84, cast ? 28 : 54, cast ? gy - 128 : gy - 100, 12), OK.b, { sd: 4, ln: 1.8 });
  // 몸통
  P2(g, [40, gy - 78, 40, gy - 112, 64, gy - 128, 128, gy - 128, 154, gy - 112, 154, gy - 78, 138, gy - 58, 96, gy - 52, 54, gy - 58], OK.a, 10, 2.6, 2, function (g) { E(g, 58, gy - 108, 5, 9, 0.7); });
  curve(g, 78, gy - 78, 97, gy - 70, 116, gy - 78, css(S1(OK.a)), 2.4); dot(g, 98, gy - 66, 2.4, IK(OK.a)); part(g, function (g) { RR(g, 46, gy - 74, 102, 11, 4); }, '#8a4a3a', { sd: 2.4, ln: 1.6 }); PL(g, [92, gy - 70, 106, gy - 70, 110, gy - 46, 100, gy - 50, 90, gy - 46], '#8a4a3a', 2, 1, 1.6);
  [[62, 1], [134, -1]].forEach(function (q) { part(g, function (g) { g.moveTo(q[0] - 8, gy - 130); g.quadraticCurveTo(q[0] + q[1] * 12, gy - 100, q[0] - q[1] * 2, gy - 70); g.lineTo(q[0] - q[1] * 12, gy - 72); g.quadraticCurveTo(q[0] - q[1] * 0, gy - 100, q[0] - 8 - q[1] * 10, gy - 126); g.closePath(); }, '#d8b46a', { sd: 2.6, hl: 1.4, ln: 1.6 }); });
  on(52, gy - 122, 2.1);
  g.save(); g.translate(101, gy - 129 + (hit ? 2 : atk ? 5 : 0)); g.rotate(atk ? 0.1 : hit ? -0.14 : cast ? -0.06 : 0.05); okFace(g, pose, true, false); g.restore();
  if (!cast) { P2(g, [46, gy - 100, 50, gy - 112, 64, gy - 112, 68, gy - 100, 62, gy - 90, 50, gy - 90], OK.b, 3, 1.4); } else P2(g, [18, gy - 130, 20, gy - 142, 34, gy - 144, 40, gy - 132, 34, gy - 120, 22, gy - 120], OK.b, 3, 1.4);
  // 앞팔과 지게 작대기
  var hx = atk ? 160 : cast ? 170 : 166, hy = atk ? gy - 74 : cast ? gy - 118 : gy - 84;
  g.save(); g.translate(hx, hy); g.rotate(atk ? 0.72 : cast ? 0.08 : hit ? 0.16 : 0.03); line(g, [0, 78, 0, -44], IK(WD), 11); line(g, [0, -40, -9, -58], IK(WD), 9); line(g, [0, -40, 9, -58], IK(WD), 9); line(g, [0, 78, 0, -44], M(WD), 7.4); line(g, [0, -40, -9, -58], M(WD), 5.6); line(g, [0, -40, 9, -58], M(WD), 5.6); line(g, [-2, 70, -2, -36], css(lt(m(WD), 0.3)), 1.8); g.restore();
  part(g, cap(149, gy - 101, (149 + hx) / 2 + 5, (gy - 101 + hy) / 2 + 12, 14), OK.a, { sd: 5, hl: 2, ln: 1.8 }); part(g, cap((149 + hx) / 2 + 5, (gy - 101 + hy) / 2 + 12, hx - 2, hy + 2, 12), OK.a, { sd: 4.4, hl: 1.8, ln: 1.8 }); P2(g, [136, gy - 98, 138, gy - 112, 152, gy - 116, 165, gy - 106, 163, gy - 90, 148, gy - 86], OK.a, 5, 2.2);
  P2(g, [hx - 13, hy, hx - 9, hy - 12, hx + 6, hy - 13, hx + 13, hy - 2, hx + 8, hy + 10, hx - 8, hy + 10], OK.a, 3.6, 1.8); [[-3], [3]].forEach(function (k) { line(g, [hx + 2, hy + k[0], hx + 11, hy + k[0] - 1], css(S2(OK.a)), 1.6); });
  g.restore();
}, glow: function (g, W, H, pose, on) { if (on.is) { halo(g, 38, H - 14, 40, '#ff7a2e', 0.55); halo(g, 112, H - 14, 34, '#ff7a2e', 0.4); } else halo(g, 96, H - 90, 110, '#ffe2a0', 0.34); },
lite: function (g, W, H, pose, on) { var gy = H - 7; if (on.is) { halo(g, 34, gy - 8, 22, '#ff9a3a', 0.6); halo(g, 108, gy - 8, 20, '#ff9a3a', 0.5); if (pose === 'cast' || pose === 'atk') { halo(g, 60, gy, 46, '#ff8a2e', 0.6); halo(g, 140, gy, 46, '#ff8a2e', 0.6); [[20, 60, 3], [80, 40, 4], [116, 66, 3], [176, 44, 4], [150, 20, 3]].forEach(function (p) { dot(g, p[0], gy - p[1], p[2], '#ffd45a'); }); } } else { halo(g, 100, gy - 26, 40, '#ffd77a', 0.36); } } });

// 쇠사슬: 두 점 사이에 고리를 엮는다
function chain(g, x0, y0, x1, y1, s, sag) { var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / (s * 1.7))), a = Math.atan2(y1 - y0, x1 - x0), i; for (i = 0; i <= n; i++) { var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + (sag || 0) * 4 * t * (1 - t); at0(g, x, y, a, 1, 0, function (g) { if (i % 2) { line(g, [-s * 0.9, 0, s * 0.9, 0], IK('#8b8fa0'), s * 0.86); line(g, [-s * 0.9, 0, s * 0.9, 0], M('#8b8fa0'), s * 0.46); } else { g.beginPath(); E(g, 0, 0, s, s * 0.66); g.lineWidth = s * 0.8; g.strokeStyle = IK('#a9adbd'); g.stroke(); g.lineWidth = s * 0.42; g.strokeStyle = M('#b4b8c8'); g.stroke(); } }); } }

// 5화 황토뿔 우렁: 산의 발목을 쇠사슬로 붙든 누런 소머리 거인. 황토가 말라붙어 떨어진다. 걷히면 산을 살살 내려놓고 쓰다듬는다
var UR = { a: '#dba44c', A: '#a87434', mud: '#b5653a', m2: '#f0cf98', horn: '#efe3c6' };
function urHead(g, pose, bat, die) {      // (0,0) 이 두 눈 사이쯤
  [[-1, 1], [1, 0.92]].forEach(function (q) { var s = q[0];      // 귀와 뿔
    part(g, function (g) { g.moveTo(s * 30, -12); g.quadraticCurveTo(s * 50, -20, s * 58, -6); g.quadraticCurveTo(s * 48, 6, s * 30, 2); g.closePath(); }, s < 0 ? S1(UR.a) : UR.a, { sd: 3, hl: 1.4, ln: 1.8 });
    part(g, function (g) { g.moveTo(s * 18, -26); g.quadraticCurveTo(s * 46, -26, s * 54, -44); g.quadraticCurveTo(s * 58, -56, s * 50, -66); g.quadraticCurveTo(s * 72, -58, s * 72, -40); g.quadraticCurveTo(s * 68, -12, s * 26, -8); g.closePath(); }, UR.horn, { sd: 5, hl: 2, ln: 1.9 });
    part(g, function (g) { g.moveTo(s * 18, -26); g.quadraticCurveTo(s * 34, -26, s * 43, -31); g.lineTo(s * 47, -13.6); g.quadraticCurveTo(s * 40, -9, s * 26, -8); g.closePath(); }, UR.mud, { sd: 3, hl: 1.4, ln: 1.6 }); line(g, [s * 52, -24, s * 60, -34], css(S1(UR.horn)), 1.8); });
  P2(g, [-34, -14, -24, -36, 0, -42, 26, -36, 36, -14, 32, 14, 20, 26, -16, 26, -32, 14], UR.a, 7, 2.4, 2);
  part(g, function (g) { g.moveTo(-22, -30); g.quadraticCurveTo(-26, -46, -12, -48); g.quadraticCurveTo(-8, -56, 4, -50); g.quadraticCurveTo(18, -54, 20, -40); g.quadraticCurveTo(26, -32, 16, -22); g.lineTo(10, -28); g.lineTo(4, -16); g.lineTo(-4, -27); g.lineTo(-12, -18); g.closePath(); }, '#8a5a30', { sd: 4, hl: 1.8, ln: 1.7 });      // 앞머리
  P2(g, [-24, 22, -18, 8, 4, 3, 28, 8, 34, 22, 26, 38, 4, 43, -16, 38], UR.m2, 5, 2, 1.9);      // 주둥이
  [[-6, 19], [18, 19]].forEach(function (n) { part(g, el(n[0], n[1], 5, 3.8, n[0] < 0 ? 0.3 : -0.3), '#6a3a2a', { sd: 0, hl: 0, ln: 1.2 }); });
  g.beginPath(); g.arc(6, 25, 7.4, 0.1, 3.05); g.lineWidth = 6; g.strokeStyle = IK(KN.gold); g.stroke(); g.lineWidth = 3.4; g.strokeStyle = M(KN.gold); g.stroke();
  at0(g, 0, 0, 0, 2.9, 0, function (g) {
    eyes2(g, pose, -4.6, -2.4, bat && !die ? { r: 2, d: 10.4, white: 1, brow: -0.9, bw: 2, bc: '#7a4a28', skin: UR.a, lw: 0.9 } : { r: 2, d: 10.4, shut: pose !== 'atk', brow: -0.6, bw: 1.9, bc: '#7a4a28', skin: UR.a, lw: 1.2 });
    if (bat && !die) grit(g, 2, 12, 8.6, 2.8, 0.7); else grin(g, 2, 12, 8, 3.6, 0.7);
    if (!bat || die) { blush(g, -8, 2.6, 2); blush(g, 9.4, 2.6, 1.8); }
  });
  P2(g, [18, -30, 26, -34, 32, -24, 28, -14, 20, -18], UR.mud, 2.4, 1.2, 1.4); P2(g, [-32, -4, -26, -8, -22, 2, -26, 10, -32, 6], UR.mud, 2, 1, 1.4);
}
boss('tormak', { side: 15, up: 18, bust: [27, 30, 0.76], draw: function (g, W, H, pose, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', gy = H - 7, cx = W / 2 - 2, b = mix(m(UR.a), sh1(m(UR.a)), 0.55), i;
  function leg(x, dy, back) { part(g, cap(x, gy - 40, x, gy - 14 - dy, 15), back ? b : UR.a, { sd: 5, hl: 2, ln: 1.8 }); P2(g, [x - 18, gy - dy, x - 17, gy - 16 - dy, x + 2, gy - 21 - dy, x + 21, gy - 14 - dy, x + 22, gy - dy], '#6a4a34', 4, 1.8); line(g, [x + 4, gy - 18 - dy, x + 5, gy - dy], css(S2('#6a4a34')), 2); P2(g, [x - 17, gy - 26 - dy, x, gy - 32 - dy, x + 17, gy - 26 - dy, x + 15, gy - 14 - dy, x - 15, gy - 14 - dy], UR.mud, 3, 1.6, 1.6); }
  if (bat) {      // 산의 발목: 머리 위로 뻗은 사슬 끝에 뜯긴 바위
    [[23, 1], [W - 27, -1]].forEach(function (q, k) { var yy = 8 + (atk ? 6 : cast ? 3 : 0); P2(g, [q[0] - 18, 14 + yy, q[0] - 14, 2 + yy, q[0] + 4, -2 + yy, q[0] + 18, 6 + yy, q[0] + 16, 22 + yy, q[0] - 2, 28 + yy], '#8a8f86', 4, 2); part(g, function (g) { g.moveTo(q[0] - 17, 10 + yy); g.quadraticCurveTo(q[0], -8 + yy, q[0] + 18, 8 + yy); g.quadraticCurveTo(q[0] + 10, 5 + yy, q[0] + 6, 11 + yy); g.quadraticCurveTo(q[0] - 4, 5 + yy, q[0] - 17, 10 + yy); g.closePath(); }, '#7aa352', { sd: 2, hl: 1.4, ln: 1.5 }); });
  }
  part(g, function (g) { g.moveTo(cx - 40, gy - 50); g.quadraticCurveTo(cx - 62, gy - 44, cx - 62, gy - 22); g.quadraticCurveTo(cx - 56, gy - 38, cx - 38, gy - 40); g.closePath(); }, b, { sd: 2, ln: 1.6 }); P2(g, [cx - 66, gy - 14, cx - 68, gy - 26, cx - 61, gy - 30, cx - 55, gy - 22, cx - 58, gy - 12], '#8a5a30', 2, 1.4, 1.6);      // 꼬리
  if (!die) { leg(cx - 22, atk ? 7 : 0, 1); leg(cx + 22, 0, 0); }
  g.save(); g.translate(cx, gy - 40 + (die ? 16 : 0)); g.rotate(atk ? 0.06 : hit ? -0.08 : 0); g.translate(-cx, -(gy - 40));
  var ly = gy - 92, L = bat ? (atk ? [cx - 58, gy - 96] : cast ? [cx - 60, gy - 122] : [cx - 60, gy - 108]) : die ? [cx - 52, gy - 40] : [cx - 54, gy - 44], Rr = bat ? (atk ? [cx + 58, gy - 80] : cast ? [cx + 60, gy - 122] : [cx + 60, gy - 104]) : [cx + 52, gy - (die ? 42 : 48)];
  if (bat) chain(g, L[0], L[1] - 6, 23, 33, 7.4); 
  part(g, cap(cx - 38, ly + 4, (cx - 38 + L[0]) / 2 - 8, (ly + 4 + L[1]) / 2 + (bat ? 20 : 4), 14), b, { sd: 5, hl: 1.8, ln: 1.8 }); part(g, cap((cx - 38 + L[0]) / 2 - 8, (ly + 4 + L[1]) / 2 + (bat ? 20 : 4), L[0], L[1], 12.4), b, { sd: 4.4, hl: 1.8, ln: 1.8 });
  P2(g, [cx - 46, gy - 66, cx - 48, gy - 92, cx - 26, gy - 110, cx + 26, gy - 110, cx + 49, gy - 92, cx + 47, gy - 66, cx + 34, gy - 40, cx, gy - 32, cx - 34, gy - 40], UR.a, 9, 2.6, 2);
  P2(g, [cx - 22, gy - 60, cx - 14, gy - 82, cx + 14, gy - 82, cx + 24, gy - 60, cx + 14, gy - 42, cx - 14, gy - 42], UR.m2, 4, 1.8, 1.6);
  [[cx - 40, gy - 76, 9], [cx + 40, gy - 62, 8], [cx - 28, gy - 46, 6]].forEach(function (q) { P2(g, [q[0] - q[2], q[1], q[0] - q[2] * 0.6, q[1] - q[2], q[0] + q[2] * 0.7, q[1] - q[2] * 0.8, q[0] + q[2], q[1] + 1, q[0], q[1] + q[2]], UR.mud, 2.6, 1.4, 1.4); });
  part(g, function (g) { g.moveTo(cx - 40, gy - 48); g.lineTo(cx + 40, gy - 48); g.lineTo(cx + 44, gy - 26); g.lineTo(cx + 28, gy - 31); g.lineTo(cx + 14, gy - 21); g.lineTo(cx, gy - 30); g.lineTo(cx - 14, gy - 21); g.lineTo(cx - 28, gy - 31); g.lineTo(cx - 44, gy - 26); g.closePath(); }, '#7a4a30', { sd: 4, hl: 1.8, ln: 1.8 }); rope(g, [cx - 41, gy - 48, cx, gy - 43, cx + 41, gy - 48], 5.4);
  on(cx - 44, ly - 6, 1.85);
  g.save(); g.translate(cx + 6, gy - 118 + (atk ? 6 : hit ? -1 : cast ? -2 : 0)); g.rotate(atk ? 0.12 : hit ? -0.14 : bat ? 0.02 : -0.05); g.scale(0.92, 0.92); urHead(g, pose, bat, die); g.restore();
  if (bat) chain(g, Rr[0], Rr[1] - 6, W - 27, 33, 7.4);
  part(g, cap(cx + 40, ly + 6, (cx + 40 + Rr[0]) / 2 + 9, (ly + 6 + Rr[1]) / 2 + (bat ? 20 : 4), 14.6), UR.a, { sd: 5, hl: 2, ln: 1.8 }); part(g, cap((cx + 40 + Rr[0]) / 2 + 9, (ly + 6 + Rr[1]) / 2 + (bat ? 20 : 4), Rr[0], Rr[1], 13), UR.a, { sd: 4.4, hl: 2, ln: 1.8 });
  [L, Rr].forEach(function (h, k) { P2(g, [h[0] - 13, h[1], h[0] - 9, h[1] - 13, h[0] + 8, h[1] - 13, h[0] + 13, h[1], h[0] + 8, h[1] + 11, h[0] - 9, h[1] + 11], k ? UR.a : b, 3.6, 1.8); if (bat) { chain(g, h[0] - 12, h[1] + 12, h[0] + 12, h[1] + 9, 5.6); [[-4], [4]].forEach(function (q) { line(g, [h[0] + q[0], h[1] - 11, h[0] + q[0], h[1] - 2], css(S2(UR.a)), 1.7); }); } });
  g.restore();
  if (!bat) {      // 내려놓은 작은 산과 풀린 사슬
    at0(g, 30, gy, 0, 1, 0, function (g) { P2(g, [-30, 1, -24, -20, -12, -36, 2, -42, 14, -30, 28, -16, 32, 1], '#7aa352', 6, 2.2); P2(g, [-8, -34, 2, -43, 11, -32, 5, -27, 0, -31, -4, -27], '#f4f1e8', 2, 1, 1.4); pine(g, -14, -8, 0.6); pine(g, 14, -6, 0.7); curve(g, -6, -10, 0, -5, 6, -10, IK('#7aa352'), 1.8); dot(g, -8, -16, 1.8, IK('#7aa352')); dot(g, 8, -16, 1.8, IK('#7aa352')); });
    chain(g, W - 62, gy - 4, W - 16, gy - 5, 5.6); chain(g, W - 50, gy - 11, W - 24, gy - 11, 5.2);
  }
  if (bat) [[8, 62, 4], [W - 12, 70, 5], [W - 22, 110, 3], [16, 118, 3.4]].forEach(function (d) { P2(g, [d[0] - d[2], d[1], d[0], d[1] - d[2] * 1.3, d[0] + d[2], d[1], d[0], d[1] + d[2]], UR.mud, 1.4, 1, 1.3); });
}, lite: function (g, W, H, pose, on) { var cx = W / 2, gy = H - 7; if (on.is && (pose === 'atk' || pose === 'cast')) { [[-1], [1]].forEach(function (s) { [[26, 0, 9], [40, 3, 7], [51, 1, 5]].forEach(function (p) { halo(g, cx + 6 + s[0] * p[0], gy - 96 + p[1], p[2] * 1.6, '#ffffff', 0.55); }); }); } } });

// ───────── 들판 보스: 다른 시간에서 떨어진 것 가운데 가장 큰 둘 (옥색 테 · 멈춘 시계판) ─────────
function dial(g, x, y, r, c, h, mn) {      // 멈춘 시계판
  part(g, circ(x, y, r), c || KN.gold, { sd: r * 0.24, hl: r * 0.12, ln: Math.max(1, r * 0.12) }); part(g, circ(x, y, r * 0.76), '#f3ead2', { sd: r * 0.12, hl: 0, ln: Math.max(0.8, r * 0.08) });
  for (var i = 0; i < 12; i += 3) { var a = i * 0.5236; line(g, [x + Math.sin(a) * r * 0.56, y - Math.cos(a) * r * 0.56, x + Math.sin(a) * r * 0.66, y - Math.cos(a) * r * 0.66], '#4a3a34', r * 0.1); }
  h = h == null ? 5.4 : h; mn = mn == null ? 0.9 : mn; line(g, [x, y, x + Math.sin(h) * r * 0.36, y - Math.cos(h) * r * 0.36], '#2a2024', r * 0.15); line(g, [x, y, x + Math.sin(mn) * r * 0.56, y - Math.cos(mn) * r * 0.56], '#2a2024', r * 0.1); dot(g, x, y, r * 0.1, '#b8432e');
}
function smoke(g, x, y, s, c) { P2(g, [x - 12 * s, y + 4 * s, x - 13 * s, y - 5 * s, x - 4 * s, y - 12 * s, x + 7 * s, y - 10 * s, x + 13 * s, y - 1 * s, x + 7 * s, y + 7 * s, x - 4 * s, y + 8 * s], c || '#f2f4f6', 3.4 * s, 1.4, 1.6); }

// 석탄 거인: 갱도째 떨어진 석탄 더미. 한 손이 광차다
var CO = { a: '#444756', b: '#343643', l: '#5f6376' };
function coalLump(g, x, y, r, k, c) { var p = [], n = 7; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + k, q = r * (0.86 + 0.2 * Math.abs(Math.sin(k * 7 + i * 2.3))); p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } PL(g, p, c || CO.a, r * 0.24, r * 0.1, 1.8); PL(g, [p[8], p[9], p[10], p[11], x + r * 0.1, y - r * 0.1, x - r * 0.36, y + r * 0.1], CO.l, r * 0.06, 0, 1); }
boss('fb_ash', { g: 'lost', side: 11, up: 17, bust: [44, 10, 0.8], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', IR = '#7d5a44';
  function cart(g) {      // 광차. (0,0) 손목, 바퀴는 바깥으로
    PL(g, [-28, 6, 28, 6, 22, 38, -22, 38], IR, 6, 2.2, 2); PL(g, [-31, 0, 31, 0, 31, 10, -31, 10], '#9a7356', 3, 1.8, 1.8); [[-20, 14, -16, 34], [0, 14, 0, 34], [20, 14, 16, 34]].forEach(function (l) { line(g, l, css(S2(IR)), 2.4); }); [[-13], [13]].forEach(function (x) { part(g, circ(x[0], 42, 8.4), '#5a5e6c', { sd: 2.4, hl: 1.2, ln: 1.8 }); part(g, circ(x[0], 42, 3), KN.gold, { sd: 0.8, ln: 1.2 }); });
  }
  if (die) { [[34, 14, 17, 1], [62, 16, 20, 2], [150, 16, 19, 3], [176, 12, 14, 4], [92, 12, 15, 5.4], [122, 14, 17, 0.4], [76, 38, 16, 2.6], [134, 38, 15, 4.2]].forEach(function (q) { coalLump(g, q[0], gy - q[1], q[2], q[3]); }); }
  else [[cx - 34, atk ? 9 : 0, 1], [cx + 32, 0, 0]].forEach(function (L) { coalLump(g, L[0], gy - 34 - L[1], 19, L[2] + 1, L[2] ? CO.b : CO.a); PL(g, [L[0] - 24, gy - L[1], L[0] - 21, gy - 20 - L[1], L[0] - 4, gy - 27 - L[1], L[0] + 19, gy - 22 - L[1], L[0] + 27, gy - 8 - L[1], L[0] + 27, gy - L[1]], L[2] ? CO.b : CO.a, 5, 2); });
  g.save(); g.translate(cx, gy - 40 + (die ? 14 : 0)); g.rotate(atk ? 0.08 : hit ? -0.1 : 0); g.translate(-cx, -(gy - 40));
  if (!die) { var ax = cast ? 22 : 30, ay = cast ? gy - 116 : gy - 54; coalLump(g, (cx - 58 + ax) / 2 - 2, (gy - 92 + ay) / 2, 17, 2.2, CO.b); coalLump(g, ax, ay, 21, 0.6, CO.b); lavaCrack(g, [ax - 8, ay - 6, ax, ay + 2, ax - 3, ay + 9]); }
  if (!die) {
    PL(g, [cx - 58, gy - 60, cx - 66, gy - 92, cx - 48, gy - 116, cx - 14, gy - 124, cx + 26, gy - 122, cx + 56, gy - 110, cx + 66, gy - 84, cx + 54, gy - 50, cx + 26, gy - 36, cx - 24, gy - 36], CO.a, 11, 2.6, 2.2);
    PL(g, [cx - 56, gy - 92, cx - 44, gy - 110, cx - 20, gy - 116, cx - 30, gy - 98], CO.l, 2, 0, 1.2); PL(g, [cx + 34, gy - 108, cx + 52, gy - 100, cx + 48, gy - 86], CO.l, 1.6, 0, 1.2);
    lavaCrack(g, [cx - 58, gy - 74, cx - 46, gy - 66, cx - 48, gy - 54]); lavaCrack(g, [cx + 58, gy - 78, cx + 47, gy - 70, cx + 50, gy - 58]);
    // 배의 아궁이
    part(g, function (g) { g.moveTo(cx - 30, gy - 44); g.lineTo(cx - 30, gy - 68); g.quadraticCurveTo(cx - 26, gy - 90, cx, gy - 91); g.quadraticCurveTo(cx + 27, gy - 90, cx + 31, gy - 68); g.lineTo(cx + 31, gy - 44); g.closePath(); }, IR, { sd: 4, hl: 2, ln: 2 }); part(g, function (g) { g.moveTo(cx - 22, gy - 48); g.lineTo(cx - 22, gy - 67); g.quadraticCurveTo(cx - 19, gy - 82, cx, gy - 83); g.quadraticCurveTo(cx + 20, gy - 82, cx + 23, gy - 67); g.lineTo(cx + 23, gy - 48); g.closePath(); }, '#7a1c10', { sd: 0, hl: 0, ln: 1.6 });
    at0(g, cx - 10, gy - 54, 0, 1.6, 0, function (g) { flame(g, 0, 0, 1); }); at0(g, cx + 11, gy - 54, 0, 1.5, 0, function (g) { flame(g, 0, 0, 1); }); at0(g, cx, gy - 54, 0, 2.2, 0, function (g) { flame(g, 0, 0, 1); }); [[-11], [0], [12]].forEach(function (x) { line(g, [cx + x[0], gy - 82, cx + x[0], gy - 48], IK(IR), 5); line(g, [cx + x[0], gy - 82, cx + x[0], gy - 48], M('#5a5e6c'), 2.8); });
  }
  // 머리: 갱도 안전모 앞의 멈춘 시계
  g.save(); g.translate(cx + 8, gy - 128 + (die ? 78 : 0)); g.rotate(die ? -0.12 : atk ? 0.08 : 0);
  PL(g, [-34, -4, -28, -24, 0, -32, 30, -24, 38, -2, 30, 18, 8, 27, -22, 22], CO.a, 7, 2, 2.2); PL(g, [-30, 4, -24, 16, -12, 20, -18, 8], CO.l, 1, 0, 1.1);
  [[-4, -1], [22, 1]].forEach(function (e) { if (hit || die) { line(g, [e[0] - 7, -5, e[0], 1, e[0] - 7, 7].map(function (v, i) { return e[1] > 0 && i % 2 === 0 ? 2 * e[0] - v : v; }), M('#ffb04a'), 3.4); return; } part(g, function (g) { if (e[1] < 0) poly(g, [e[0] - 10, -7, e[0] + 8, -1, e[0] + 6, 7, e[0] - 8, 7]); else poly(g, [e[0] - 8, -1, e[0] + 10, -7, e[0] + 8, 7, e[0] - 6, 7]); }, '#ff9a3a', { flat: 1, ln: 1.6 }); dot(g, e[0], 3, 3, '#fff0b0'); });
  if (cast || atk) PL(g, [-6, 14, 24, 13, 20, 22, -2, 23], '#ff7a2e', 0, 0, 1.8); else line(g, [-4, 17, 4, 14, 11, 18, 19, 14, 26, 17], M('#ff7a2e'), 2.8);
  part(g, function (g) { g.moveTo(-38, -14); g.quadraticCurveTo(-34, -48, 2, -50); g.quadraticCurveTo(38, -48, 42, -14); g.quadraticCurveTo(2, -30, -38, -14); g.closePath(); }, '#e0a93e', { sd: 6, hl: 2.4, ln: 2, gl: function (g) { E(g, -18, -36, 7, 3, -0.6); } }); part(g, function (g) { g.moveTo(-42, -10); g.quadraticCurveTo(2, -30, 50, -10); g.lineTo(48, -18); g.quadraticCurveTo(2, -37, -40, -18); g.closePath(); }, '#b98528', { sd: 2.4, hl: 1.4, ln: 1.8 }); dial(g, 8, -34, 12);
  g.restore();
  // 광차 주먹
  if (!die) { var hx = atk ? cx + 74 : cast ? cx + 72 : cx + 72, hy = atk ? gy - 92 : cast ? gy - 128 : gy - 78; coalLump(g, cx + 60, gy - 98, 20, 3.1); coalLump(g, hx, hy, 15, 1.2); at0(g, hx, hy + 2, atk ? -0.95 : cast ? 3.0 : 0.08, 0.96, 0, cart); }
  g.restore();
  if (die) at0(g, 172, gy - 40, 0.9, 0.8, 0, cart);
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 70, 92, '#ff7a2e', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { var gy = H - 7; if (p === 'die') return halo(g, W / 2, gy - 20, 44, '#ff8a3a', 0.3); halo(g, W / 2, gy - 62, p === 'cast' ? 56 : 36, '#ff9a3a', p === 'cast' ? 0.66 : 0.4); [[30, 90, 3], [180, 120, 3], [48, 132, 2.6], [168, 146, 2.4]].forEach(function (q) { dot(g, q[0], gy - q[1], q[2], '#ffb04a'); }); } });

// 증기 황소: 두 발로 선 기관차. 김이 갈기처럼 솟는다
var BU = { a: '#b7694a', A: '#8a4a38', pt: '#58a08c', ir: '#4a4e5e', br: '#e0ae4a' };
boss('fb_windy', { g: 'lost', side: 14, up: 16, bust: [26, 6, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit';
  function piston(x0, y0, x1, y1, w, back) { line(g, [x0, y0, x1, y1], IK(BU.br), w * 1.05); line(g, [x0, y0, x1, y1], back ? css(S1(BU.br)) : M(BU.br), w * 0.62); var t = 0.5; part(g, cap(x0, y0, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w * 0.86), back ? S1(BU.a) : BU.a, { sd: w * 0.3, hl: 1.8, ln: 1.8 }); }
  // 김: 등 뒤의 굴뚝 둘
  [[cx - 40, 0.92], [cx - 18, 0.78]].forEach(function (c, i) { var y = gy - 118 - i * 8; smoke(g, c[0] - 10, y - 22 - (cast ? 5 : 0), cast ? 1.25 : 0.95); smoke(g, c[0] - 24, y - 10, 0.7); PL(g, [c[0] - 7, y + 26, c[0] - 6, y - 2, c[0] - 11, y - 9, c[0] + 11, y - 9, c[0] + 6, y - 2, c[0] + 7, y + 26], BU.ir, 3, 1.6); });
  if (!die) [[cx - 24, atk ? 8 : 0, 1], [cx + 22, 0, 0]].forEach(function (L) { piston(L[0], gy - 50, L[0], gy - 14 - L[1], 15, L[2]); part(g, circ(L[0], gy - 34 - L[1] / 2, 10), L[2] ? S1(BU.ir) : BU.ir, { sd: 2.6, hl: 1.4, ln: 1.8 }); dot(g, L[0], gy - 34 - L[1] / 2, 3.4, M(BU.br)); PL(g, [L[0] - 17, gy - L[1], L[0] - 13, gy - 18 - L[1], L[0] + 12, gy - 18 - L[1], L[0] + 21, gy - L[1]], L[2] ? S1(BU.ir) : BU.ir, 4, 2); line(g, [L[0] + 3, gy - 14 - L[1], L[0] + 4, gy - 1 - L[1]], css(S2(BU.ir)), 2.4); });
  g.save(); g.translate(cx, gy - 44 + (die ? 22 : 0)); g.rotate(atk ? 0.12 : hit ? -0.12 : 0); g.translate(-cx, -(gy - 44));
  var L = cast ? [cx - 62, gy - 116] : atk ? [cx - 62, gy - 60] : die ? [cx - 56, gy - 38] : [cx - 60, gy - 62];
  function fist(x, y, back) { P2(g, [x - 16, y + 2, x - 13, y - 13, x + 4, y - 16, x + 17, y - 6, x + 15, y + 11, x - 6, y + 14], back ? S1(BU.ir) : BU.ir, 5, 2.2); [[-4], [3], [10]].forEach(function (k) { dot(g, x + k[0], y - 7, 2.3, M(BU.br)); }); }
  piston(cx - 42, gy - 96, L[0], L[1], 14, 1); fist(L[0], L[1], 1);
  // 몸통: 테를 두른 보일러
  P2(g, [cx - 48, gy - 60, cx - 52, gy - 90, cx - 34, gy - 114, cx + 28, gy - 116, cx + 52, gy - 94, cx + 50, gy - 60, cx + 34, gy - 36, cx - 32, gy - 36], BU.a, 11, 3, 2.2, function (g) { E(g, cx - 34, gy - 92, 4, 11, 0.4); });
  [[gy - 99, 47], [gy - 50, 46]].forEach(function (b) { curve(g, cx - b[1], b[0], cx, b[0] + 11, cx + b[1], b[0], IK(BU.ir), 9.4); curve(g, cx - b[1], b[0], cx, b[0] + 11, cx + b[1], b[0], M(BU.ir), 6); for (var i = -3; i < 4; i++) dot(g, cx + i * 12.4, b[0] + 5.4 - Math.abs(i) * 1.1, 1.7, M(BU.br)); });
  P2(g, [cx - 50, gy - 70, cx - 44, gy - 84, cx - 34, gy - 78, cx - 36, gy - 62, cx - 44, gy - 58], BU.pt, 2, 1.2, 1.4); P2(g, [cx + 38, gy - 90, cx + 48, gy - 88, cx + 49, gy - 74, cx + 41, gy - 72], BU.pt, 2, 1.2, 1.4); dial(g, cx + 2, gy - 70, 17);
  // 갈기: 목둘레에서 솟는 김
  [[cx - 32, gy - 118, 0.86], [cx - 12, gy - 124, 0.9], [cx + 30, gy - 120, 0.8]].forEach(function (q) { smoke(g, q[0], q[1], q[2]); });
  // 머리
  g.save(); g.translate(cx + 12, gy - 122 + (die ? 6 : 0)); g.rotate(atk ? 0.16 : hit ? -0.14 : die ? 0.1 : 0.03); g.scale(0.94, 0.94);
  [[-1], [1]].forEach(function (q) { var s = q[0]; part(g, function (g) { g.moveTo(s * 22, -26); g.quadraticCurveTo(s * 46, -24, s * 48, -46); g.lineTo(s * 47, -58); g.quadraticCurveTo(s * 70, -40, s * 60, -20); g.quadraticCurveTo(s * 50, -6, s * 26, -8); g.closePath(); }, BU.br, { sd: 5, hl: 2.2, ln: 2 }); line(g, [s * 35, -25.6, s * 38, -9.6], css(S2(BU.br)), 2.4); line(g, [s * 47, -31, s * 57, -21], css(S2(BU.br)), 2.2); });
  P2(g, [-32, -14, -24, -36, 0, -42, 26, -36, 36, -14, 32, 12, 18, 24, -14, 24, -30, 12], BU.a, 7, 2.6, 2.2); PL(g, [-7, -41, 11, -41, 8, 2, -4, 2], BU.pt, 2.4, 1.4, 1.6); [[-34], [-20], [-6]].forEach(function (y) { dot(g, 2, y[0], 2, M(BU.br)); });
  P2(g, [-25, 20, -20, 6, 4, 1, 29, 6, 35, 20, 28, 36, 4, 41, -18, 36], BU.ir, 6, 2.2, 2); for (var i = -1; i < 3; i++) line(g, [i * 9 - 4, 30, i * 10 - 5, 38], M(BU.br), 2.6);
  [[-8, 17], [18, 17]].forEach(function (n) { part(g, el(n[0], n[1], 6, 4.6), '#1c1418', { sd: 0, hl: 0, ln: 1.4 }); }); g.beginPath(); g.arc(5, 23, 7.4, 0.1, 3.05); g.lineWidth = 6; g.strokeStyle = IK(BU.br); g.stroke(); g.lineWidth = 3.4; g.strokeStyle = M(BU.br); g.stroke();
  [[-15, -1], [20, 1]].forEach(function (e) { if (hit || die) { line(g, e[1] < 0 ? [e[0] - 6, -14, e[0] + 3, -8, e[0] - 6, -2] : [e[0] + 6, -14, e[0] - 3, -8, e[0] + 6, -2], '#1c1418', 3.2); return; } part(g, circ(e[0], -8, 7.6), '#2a2024', { sd: 0, hl: 0, ln: 1.6 }); dot(g, e[0], -7.4, 5.4, M('#ffb43a')); dot(g, e[0] - 1, -8, 2.6, '#fff3c0'); line(g, e[1] < 0 ? [e[0] - 9, -19, e[0] + 7, -13] : [e[0] - 7, -13, e[0] + 9, -19], '#2a2024', 4.4); });
  g.restore();
  if (atk || cast) { smoke(g, cx + 50, gy - 96, 0.62); smoke(g, cx + 64, gy - 100, 0.42); smoke(g, cx - 14, gy - 94, 0.5); }
  var Rr = cast ? [cx + 60, gy - 122] : atk ? [cx + 66, gy - 84] : die ? [cx + 56, gy - 36] : [cx + 60, gy - 60]; piston(cx + 44, gy - 92, Rr[0], Rr[1], 15); part(g, circ(cx + 43, gy - 92, 13), BU.ir, { sd: 3.4, hl: 1.8, ln: 2 }); dot(g, cx + 43, gy - 92, 4.4, M(BU.br)); fist(Rr[0], Rr[1]);
  g.restore();
}, lite: function (g, W, H, p) { if (p === 'die' || p === 'hit') return; var gy = H - 7, cx = W / 2 - 2; halo(g, cx + (p === 'atk' ? 6 : -2), gy - 130, 13, '#ffb43a', 0.5); halo(g, cx + (p === 'atk' ? 38 : 31), gy - (p === 'atk' ? 124 : 129), 13, '#ffb43a', 0.5); } });

// ═════════ 갱도 스물셋: 탑이 땅속으로 뻗은 뿌리, 멈춘 세계들의 지하실 ═════════
//   이야기를 끌지 않는 이들이라 걷힌 모습은 따로 짓지 않는다. 쓰러지면 폭삭 주저앉고 눈이 감긴다 (sag)
function sag(g, pose, cx, gy) { if (pose === 'die') { g.translate(cx, gy); g.scale(1.06, 0.62); g.translate(-cx, -gy); } }
function gEyes(g, pose, x, y, d, r, o) {      // 동그란 눈빛 둘. o.c 빛깔 · o.k 눈동자 · o.mad 치켜뜸 · o.shut
  o = o || {}; var w = r * 0.62; [[x, -1, 1], [x + d, 1, 0.88]].forEach(function (e) {
    if (pose === 'hit' || pose === 'die') { line(g, [e[0] + e[1] * r, y - r, e[0] - e[1] * r * 0.8, y, e[0] + e[1] * r, y + r], o.x || o.k || '#1c1418', w); return; }
    if (o.shut) { curve(g, e[0] - r, y - r * 0.2, e[0], y + r * 1.1, e[0] + r, y - r * 0.2, o.k || '#1c1418', w); return; }
    part(g, el(e[0], y, r * e[2], r * 1.12), o.c || '#fffaf0', { sd: o.c ? 0 : r * 0.3, hl: 0, ln: r * 0.42 }); dot(g, e[0] + r * 0.24, y + r * 0.1, r * 0.5, o.k || '#1c1418'); dot(g, e[0] - r * 0.1, y - r * 0.4, r * 0.24, '#fff');
    if (o.mad || pose === 'atk') line(g, [e[0] + e[1] * r * 1.3, y - r * 1.8, e[0] - e[1] * r * 1.1, y - r * 1.05], o.b || '#1c1418', w * 1.1);
  });
}
function pick(g, s) { at0(g, 0, 0, 0, s || 1, 0, function (g) { part(g, cap(0, 9, 0, -24, 1.7), KN.wood, { sd: 0.8 }); part(g, function (g) { g.moveTo(-15, -17); g.quadraticCurveTo(-8, -28, 0, -28); g.quadraticCurveTo(9, -28, 16, -18); g.quadraticCurveTo(8, -22.6, 0, -22); g.quadraticCurveTo(-8, -22, -15, -17); g.closePath(); }, KN.steel, { sd: 1.6, hl: 1 }); part(g, function (g) { RR(g, -3, -28.6, 6, 7.4, 1.4); }, KN.gold, { sd: 1 }); }); }
function hHat(g, x, y, s, c) { at0(g, x, y, 0, s, 0, function (g) { part(g, function (g) { g.moveTo(-15, 2); g.quadraticCurveTo(-14, -14, 0, -14.6); g.quadraticCurveTo(14, -14, 15.6, 2); g.closePath(); }, c || '#e0a93e', { sd: 2.6, hl: 1.2, gl: function (g) { E(g, -7, -8.6, 2.6, 1.2, -0.6); } }); part(g, function (g) { RR(g, -18, 0, 38, 4, 2); }, c || '#e0a93e', { sd: 1.2 }); part(g, circ(5, -7, 4.6), KN.steelD, { sd: 1 }); part(g, circ(5.4, -7, 3), '#fff3c0', { flat: 1, ln: 0.8 }); }); }
function pitB(k, G, draw, lite, glow) { return boss(k, { g: G, draw: draw, lite: lite, glow: glow }); }

// 갱도지기: 안전모를 쓴 늙은 두더지. 곡괭이보다 앞발이 크다
pitB('keeper', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var F = '#6a5650', at = pose === 'atk', ca = pose === 'cast';
  [[20, step === 1 ? 2 : 0], [40, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 2, 58.6 - L[1], 7.6, 3.4), '#e0a08c', { sd: 1.2 }); });
  upper(g, pose, function () {
    if (!at) at0(g, ca ? 9 : 10, ca ? 28 : 49, ca ? 0.1 : -0.12, 1, 0, function (g) { pick(g, 1); });
    part(g, cap(15, 42, 8, ca ? 32 : 50, 4), S1(F), { sd: 1.4 }); P2(g, [2, ca ? 31 : 51, 4, ca ? 25 : 46, 12, ca ? 25 : 46, 14, ca ? 32 : 52, 8, ca ? 36 : 56], S1('#e0a08c'), 1.6, 0.8, 1.05);
    part(g, function (g) { blob(g, [8, 48, 9, 28, 20, 14, 36, 12, 50, 24, 54, 46, 48, 58, 30, 60.6, 14, 58]); }, F, { sd: 5, hl: 1.4 }); part(g, function (g) { blob(g, [20, 50, 24, 41, 40, 41, 46, 50, 40, 58, 26, 58]); }, '#a08a7c', { sd: 2 });
    part(g, function (g) { poly(g, [17, 42, 22, 41, 26, 58, 20, 58.6]); poly(g, [45, 41, 49, 43, 47, 58, 42, 58.4]); }, '#4a5a78', { sd: 1.4 });
    P2(g, [30, 32, 34, 25, 50, 24, 61, 29, 59, 36, 44, 39, 34, 38], '#c9b4a4', 2.6, 1.2, 1.05); part(g, el(59, 28.6, 4.6, 4), '#e87f7a', { sd: 1.2, gl: function (g) { E(g, 57.6, 27.2, 1.2, 0.8); } }); part(g, function (g) { poly(g, [44, 37, 52, 36, 51, 42, 48.4, 41, 47.6, 43]); }, '#fffaf0', { sd: 0.6, ln: 0.8 });
    [[36, 33, 28, 31], [36, 35, 28, 36]].forEach(function (l) { line(g, l, css(S2(F)), 0.8); });
    gEyes(g, pose, 28, 24.6, 12, 2.7, { k: '#1c1418' }); line(g, [23.6, 20.4, 31, 20], M('#e9e2d6'), 2.2); line(g, [37.6, 19.6, 43.6, 20.4], M('#e9e2d6'), 2);
    hHat(g, 30, 13.6, 1.02);
    var h = at ? [47, 48] : ca ? [54, 40] : [49, 51]; if (at) at0(g, 45, 50, 0.95, 0.8, 0, function (g) { pick(g, 1); }); part(g, cap(46, 44, h[0], h[1], 4.2), F, { sd: 1.4 }); P2(g, [h[0] - 6, h[1], h[0] - 4, h[1] - 6, h[0] + 5, h[1] - 5, h[0] + 6, h[1] + 2, h[0], h[1] + 5], '#e0a08c', 1.6, 0.9, 1.05); [[-2], [1.6]].forEach(function (q) { line(g, [h[0] + 1, h[1] + q[0], h[0] + 6, h[1] + q[0]], '#fffaf0', 1.3); });
  });
}, function (g, p) { if (p !== 'die') halo(g, p === 'atk' ? 40 : 35, 8, p === 'cast' ? 20 : 12, '#fff0b0', 0.6); });

// 꺽다리: 굴 어귀에서 통행세를 받는 길쭉한 그늘. 줄무늬 가로대가 무기다
pitB('pc_gobK', 'dusk', function (g, pose, step) {
  sag(g, pose, 32, 61); var D = '#4d427a', DD = '#2c2348', at = pose === 'atk', ca = pose === 'cast';
  [[26, step === 1 ? 2.4 : 0], [35, step === 2 ? 2.4 : 0]].forEach(function (L) { part(g, cap(L[0], 44, L[0], 57 - L[1], 2.4), DD, { sd: 1 }); part(g, el(L[0] + 2.6, 59.6 - L[1], 5.6, 2.2), DD, { sd: 0.6 }); });
  upper(g, pose, function () {
    part(g, cap(24, 27, 14, 38, 2.4), DD, { sd: 1 }); part(g, function (g) { RR(g, 4, 38, 17, 13, 1.6); }, '#9a6a3c', { sd: 2 }); part(g, function (g) { RR(g, 3, 36, 19, 4.6, 1.4); }, '#b98048', { sd: 1 }); part(g, function (g) { RR(g, 9, 37, 7, 1.8, 0.6); }, '#1c1418', { flat: 1, ln: 0 }); part(g, circ(12.4, 45.6, 3.2), KN.gold, { sd: 0.8 }); part(g, circ(12, 34.4, 3.2), KN.gold, { sd: 0.8 }); part(g, circ(14, 37.4, 2.6), DD, { sd: 0.6 });
    part(g, function (g) { g.moveTo(24, 24); g.quadraticCurveTo(31, 22, 37, 24); g.lineTo(41, 47); g.lineTo(36.6, 44.6); g.lineTo(33, 49.6); g.lineTo(29, 45); g.lineTo(25, 49); g.lineTo(20.6, 46); g.closePath(); }, D, { sd: 3, hl: 1.1 }); part(g, circ(31, 34, 4.8), DD, { sd: 0.6 }); dot(g, 31, 34, 3.5, M('#ffc847')); dot(g, 30.8, 34.2, 2, M('#fff7d6')); line(g, [31, 30.6, 31, 37.4], M(DD), 0.9);
    // 길쭉한 얼굴과 납작한 갓
    part(g, function (g) { blob(g, [23, 16, 25, 5, 36, 4, 41, 11, 39, 22, 33, 27, 26, 25]); }, '#0d0917', { sd: 0, hl: 0 }); K.duskEyes && at0(g, 32, 13, 0, 0.72, 0, function (g) { g.translate(-37, -26); K.duskEyes(g, { eye: '#f1ebff' }, pose); });
    part(g, function (g) { g.moveTo(22, 6); g.lineTo(24, -2); g.quadraticCurveTo(32, -4.6, 40, -2); g.lineTo(42, 6); g.closePath(); }, '#6a5ca2', { sd: 1.8, hl: 1 }); part(g, function (g) { g.moveTo(12, 8.6); g.quadraticCurveTo(32, 1, 53, 8); g.quadraticCurveTo(32, 5.6, 12, 8.6); g.closePath(); }, '#6a5ca2', { sd: 0.8, hl: 0.8 }); line(g, [23, 4.4, 41, 4.2], M('#a998ff'), 1.7);
    var h = at ? [47, 36] : ca ? [48, 22] : [48, 34]; at0(g, h[0], h[1], at ? 1.25 : ca ? 0.1 : 0.08, 1, 0, function (g) { var L = at ? 18 : 27, B = at ? 14 : ca ? 26 : 24; part(g, function (g) { RR(g, -2.6, -L, 5.2, L + B, 1.6); }, '#f6f0e2', { sd: 1 }); g.save(); g.beginPath(); RR(g, -2.1, -L + 0.5, 4.2, L + B - 1, 1.2); g.clip(); for (var y = -L; y < B; y += 8) { g.beginPath(); poly(g, [-4, y + 5, 4, y + 1, 4, y + 5, -4, y + 9]); g.fillStyle = M(KN.red); g.fill(); } g.restore(); });
    part(g, cap(37, 26.6, h[0], h[1], 2.4), D, { sd: 1 }); part(g, circ(h[0], h[1], 2.7), DD, { sd: 0.6 });
  });
}, function (g, p) { if (p !== 'die') halo(g, 31, 34, p === 'cast' ? 20 : 13, '#ffc23e', 0.5); }, function (g) { halo(g, 32, 32, 28, '#8a76ff', 0.3); });

// 고인 물: 물이 일어선다. 양동이를 투구처럼 뒤집어썼다
pitB('pc_wetK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var W = '#4fa6b8', Wl = '#9fe0e6', at = pose === 'atk', ca = pose === 'cast', k = step === 1 ? 2 : step === 2 ? -2 : 0;
  part(g, function (g) { blob(g, [2, 59, 8, 54 + k * 0.4, 20, 53, 44, 53, 56, 54 - k * 0.4, 62, 59, 48, 62, 16, 62]); }, S1(W), { sd: 1.6 });
  upper(g, pose, function () {
    part(g, function (g) { g.moveTo(10, 57); g.quadraticCurveTo(17, 50, 14 + k, 36); g.quadraticCurveTo(14, 20, 31, 19); g.quadraticCurveTo(49, 20, 49, 36); g.quadraticCurveTo(46 + k, 50, 54, 57); g.quadraticCurveTo(42, 60, 38, 55); g.quadraticCurveTo(33, 62, 27, 56); g.quadraticCurveTo(20, 61, 10, 57); g.closePath(); }, W, { sd: 4.6, hl: 1.6 });
    curve(g, 20, 46, 18, 38, 21, 32, M(Wl), 2); [[24, 51.6, 2.4], [30, 53, 1.5]].forEach(function (b) { part(g, circ(b[0], b[1], b[2]), Wl, { sd: 0.5, ln: 0.7 }); });
    at0(g, 41, 53, -0.2, 0.9, 0, function (g) { part(g, function (g) { g.moveTo(-6, 0); g.quadraticCurveTo(0, -4.6, 6, 0); g.quadraticCurveTo(0, 4.6, -6, 0); poly(g, [-5, 0, -9, -3, -9, 3]); }, '#f0a058', { sd: 0.8, ln: 0.9 }); dot(g, 3.6, -0.6, 0.8, '#1c1418'); });      // 몸속을 도는 금붕어
    gEyes(g, pose, 29, 33, 12.4, 3.4, { k: '#17353c' }); part(g, el(37.4, 41, pose === 'cast' ? 3.6 : 2.6, pose === 'cast' ? 4 : 1.6), '#1f5866', { sd: 0, hl: 0, ln: 0.9 });
    at0(g, 30, 23, -0.13, 1, 0, function (g) { [[3.2, IK(KN.steelD)], [1.5, M(KN.steelD)]].forEach(function (q) { g.beginPath(); g.ellipse(2, 0, 19, 27, 0, 0.1, 3.04); g.lineWidth = q[0]; g.strokeStyle = q[1]; g.stroke(); }); part(g, function (g) { poly(g, [-18, 3, 18, 3, 13, -21, -13, -21]); }, '#9a8f86', { sd: 4, hl: 1.4 }); [[-0.8, 17.4], [-15, 14.6]].forEach(function (b) { line(g, [-b[1], b[0], b[1], b[0]], M('#5d6470'), 2.4); }); P2(g, [4, -12, 9, -15, 12, -8, 7, -6], '#b5653a', 1, 0.6, 0.9); });
    var h = at ? [58, 40] : ca ? [55, 24] : [54, 46]; part(g, cap(46, 40, h[0], h[1], 4), W, { sd: 1.4 }); P2(g, [h[0] - 5, h[1], h[0] - 2, h[1] - 6, h[0] + 4, h[1] - 4, h[0] + 5, h[1] + 3, h[0] - 2, h[1] + 6], W, 1.6, 1.2, 1.05); part(g, cap(17, 40, ca ? 8 : 9, ca ? 26 : 47, 3.6), S1(W), { sd: 1.4 }); tear(g, h[0] + 1, h[1] + 11, 0.9); tear(g, 6, 52, 0.8);
  });
});

// 서리지기: 얼음 기둥이 고개를 돌린다. 어깨에 눈이 쌓이도록 안 움직였다
pitB('pc_iceK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var I = '#8cc6e4', Id = '#5c98c4', at = pose === 'atk', ca = pose === 'cast', u = step ? 1.4 : 0;
  PL(g, [6, 61, 9, 50, 15, 57, 20, 48, 28, 57, 40, 57, 46, 47, 51, 57, 57, 51, 59, 61], S1(I), 2, 1, 1.05);
  upper(g, pose, function () { g.translate(0, -u);
    var h0 = ca ? [7, 22] : [8, 46]; PL(g, [14, 34, 20, 40, h0[0] + 4, h0[1] + 4, h0[0] - 3, h0[1] + 9, h0[0] - 2, h0[1] - 3], Id, 1.8, 1, 1.05);
    PL(g, [14, 57, 12, 32, 17, 14, 27, 5, 39, 8, 49, 20, 51, 38, 48, 57, 40, 60, 22, 60], I, 5.4, 1.6, 1.15); PL(g, [27, 5, 39, 8, 36, 22, 25, 20], '#c6e8f4', 1.4, 0.8, 0.8); line(g, [25, 20, 21, 36, 25, 58], css(S1(I)), 1.2); line(g, [36, 22, 41, 38, 39, 58], css(S1(I)), 1.2); line(g, [16, 40, 17, 54], M('#e6f6fb'), 2);
    P2(g, [9, 34, 11, 26, 18, 23, 24, 27, 22, 34, 15, 37], KN.w, 2, 1, 1.05); P2(g, [40, 32, 44, 25, 52, 26, 56, 33, 50, 38, 43, 37], KN.w, 2, 1, 1.05); P2(g, [18, 13, 24, 3, 34, 0, 43, 5, 47, 14, 40, 12, 34, 15, 27, 12], KN.w, 2.4, 1.1, 1.05);
    gEyes(g, pose, 28.6, 29, 12.6, 3.3, { c: '#eafcff', k: '#1b4a70' }); line(g, [24.4, 24.6, 32, 24], M(Id), 2); line(g, [38, 24, 45, 24.6], M(Id), 2); part(g, function (g) { poly(g, [28, 40, 45, 39, 43.4, 41.6, 42, 48, 39.6, 42, 37, 50, 34.4, 42.4, 32.4, 46.6, 30.4, 42]); }, KN.w, { sd: 1, ln: 0.9 });      // 고드름 수염
    dial(g, 34, 54, 4.6, KN.gold);
    var h = at ? [60, 34] : ca ? [56, 18] : [57, 46]; PL(g, [47, 35, 53, 32, h[0] + 3, h[1] - 3, h[0] + 4, h[1] + 10, h[0] - 4, h[1] + 4], I, 1.8, 1.2, 1.05);
  });
}, function (g, p) { if (p === 'cast') { halo(g, 32, 28, 28, '#bfeaff', 0.5); shine(g, 8, 14, 4, '#fff'); shine(g, 57, 9, 4, '#fff'); } }, function (g) { halo(g, 32, 36, 29, '#9adcff', 0.3); });

// 불지기: 이천 년째 불 당번. 머리칼이 불이고 삽을 놓은 적이 없다
pitB('pc_lavaK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var S = '#5a4644', at = pose === 'atk', ca = pose === 'cast';
  kLegsC(g, step, S, '#33282a');
  upper(g, pose, function () {
    part(g, cap(20, 41, 12, 49, 3.6), S1(S), { sd: 1.2 }); part(g, circ(11.6, 50, 3.6), S1('#d08a64'), { sd: 1 }); 
    part(g, function (g) { blob(g, [14, 48, 16, 38, 26, 35, 40, 36, 48, 40, 48, 50, 42, 57, 32, 59, 20, 57]); }, S, { sd: 3.6 }); part(g, function (g) { poly(g, [24, 38, 41, 38, 44, 57, 21, 57]); }, '#a5603c', { sd: 2 }); lavaCrack2(g, [17, 46, 20, 49, 18, 53]); part(g, function (g) { RR(g, 13.4, 40.4, 7, 5, 1); }, KN.red, { sd: 0.8 });      // 당번 완장
    // 머리: 타는 머리칼
    var k = step === 1 ? 1 : step === 2 ? -1 : 0; part(g, function (g) { g.moveTo(15, 25); g.quadraticCurveTo(9, 14, 16, 7); g.quadraticCurveTo(17, 11, 20, 11); g.quadraticCurveTo(19, 1, 28 + k, -4); g.quadraticCurveTo(27, 3, 31, 6); g.quadraticCurveTo(34, 0, 40 + k, -1); g.quadraticCurveTo(38, 5, 42, 9); g.quadraticCurveTo(46, 7, 49, 4); g.quadraticCurveTo(52, 16, 47, 25); g.closePath(); }, '#ff7a2e', { sd: 2.6, hl: 1.2 }); part(g, function (g) { g.moveTo(20, 23); g.quadraticCurveTo(17, 15, 22, 13); g.quadraticCurveTo(25, 13, 27, 6); g.quadraticCurveTo(29, 13, 34, 13); g.quadraticCurveTo(38, 11, 39, 8); g.quadraticCurveTo(44, 17, 42, 24); g.closePath(); }, '#ffd45a', { flat: 1, ln: 0 });
    part(g, function (g) { blob(g, [16, 26, 19, 17, 31, 15, 43, 17, 48, 26, 45, 36, 32, 40, 20, 36]); }, '#d08a64', { sd: 2.8 }); part(g, function (g) { g.moveTo(20, 30); g.quadraticCurveTo(26, 35, 31, 33); g.lineTo(44, 32); g.quadraticCurveTo(48, 31, 48, 28); g.quadraticCurveTo(50, 38, 43, 43); g.lineTo(39, 41); g.lineTo(35, 45); g.lineTo(31, 41); g.lineTo(26, 43); g.quadraticCurveTo(19, 38, 20, 30); g.closePath(); }, '#efe6d6', { sd: 2 });
    gEyes(g, pose, 30.6, 25, 11.4, 2.9, { c: '#ffe9a0', k: '#6a1c08' }); line(g, [25.6, 20.6, 34, 21], M('#efe6d6'), 2.4); line(g, [38, 21, 45, 20.4], M('#efe6d6'), 2.2); [[26, 31], [28.6, 31.8]].forEach(function (q) { dot(g, q[0], q[1], 0.6, '#3a2a2c'); }); part(g, el(39, 29.6, 2.6, 2), '#b86a4c', { sd: 0.6, ln: 0.8 });
    var h = at ? [47, 44] : ca ? [52, 33] : [51.6, 46]; at0(g, h[0], h[1], at ? 1.15 : ca ? 0 : 0.1, 0.94, 0, function (g) { part(g, cap(0, 13, 0, -18, 1.7), KN.wood, { sd: 0.8 }); part(g, function (g) { g.moveTo(-7, -18); g.lineTo(7, -18); g.lineTo(7.6, -30); g.quadraticCurveTo(0, -38, -7.6, -30); g.closePath(); }, KN.steelD, { sd: 1.8, hl: 1 }); at0(g, 0, -27, 0, 0.9, 0, function (g) { flame(g, 0, 0, 1); }); });
    part(g, cap(45, 41, h[0], h[1], 3.8), S, { sd: 1.3 }); part(g, circ(h[0], h[1], 3.6), '#d08a64', { sd: 1 });
  });
}, function (g, p) { halo(g, 32, p === 'die' ? 36 : 10, p === 'cast' ? 26 : 17, '#ff9a3a', p === 'cast' ? 0.7 : 0.4); });
function lavaCrack2(g, p) { line(g, p, IK('#7a2a14'), 2.6); line(g, p, M('#ff8a2e'), 1.5); }
function kLegsC(g, step, c, b) { [[24.4, step === 1 ? 2 : 0], [39, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 4.4, 50, 8.8, 9 - L[1], 2.2); }, i ? c : S1(c), { sd: 1.3 }); part(g, function (g) { blob(g, [L[0] - 5.4, 61.4 - L[1], L[0] - 4.6, 56.4 - L[1], L[0] + 3, 56 - L[1], L[0] + 8, 58.8 - L[1], L[0] + 7.6, 61.4 - L[1]]); }, i ? b : S1(b), { sd: 1.1 }); }); }

// 관지기: 다들 겨우 재운 무덤의 보모. 관을 짊어진 채 「쉿」 한다. 저도 졸려 죽겠다
pitB('pc_tombK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var W = '#8f6a4c', at = pose === 'atk', ca = pose === 'cast', BD2 = '#e3d8bd';
  [[24, step === 1 ? 2 : 0], [40, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 2, 59 - L[1], 6, 3), BD2, { sd: 1 }); });
  upper(g, pose, function () {
    PL(g, [18, 58, 9, 20, 17, 0, 45, 0, 54, 20, 46, 58], W, 5, 1.6, 1.2); PL(g, [21, 55, 14, 21, 20, 5, 42, 5, 49, 21, 43, 55], '#2c2230', 0, 0, 1.05);
    PL(g, [18, 27, 21, 8, 41, 8, 45, 27, 44, 30, 19, 30], '#f1ead8', 2.4, 1, 1);      // 베개
    part(g, function (g) { blob(g, [18, 53, 17, 34, 23, 28, 40, 28, 46, 34, 45, 53, 32, 58]); }, BD2, { sd: 3 }); [[18, 38, 45, 42], [18, 45, 45, 47], [19, 52, 44, 53]].forEach(function (l) { line(g, l, css(S1(BD2)), 1.2); });
    part(g, function (g) { blob(g, [18, 22, 21, 12, 32, 9.6, 43, 12, 46, 22, 43, 31, 32, 35, 21, 31]); }, BD2, { sd: 2.8 }); [[20, 13.6, 44, 17], [19, 29, 44, 32]].forEach(function (l) { line(g, l, css(S1(BD2)), 1.2); }); PL(g, [23, 18, 45.6, 19, 45, 27, 22, 26], '#2c2230', 0, 0, 0.9);
    if (pose === 'hit' || pose === 'die') gEyes(g, pose, 29, 22.6, 10.4, 2.4, { x: M('#ffe08a') }); else { [[29, 1], [39.6, 0.9]].forEach(function (e) { dot(g, e[0], 22.8, 2.9 * e[1], M('#ffe08a')); dot(g, e[0] + 0.5, 23.4, 1.1, '#2c2230'); PL(g, [e[0] - 3.6, 19, e[0] + 3.6, 19, e[0] + 3.6, at ? 21 : 22.6, e[0] - 3.6, at ? 21 : 22.6], S1(BD2), 0, 0, 0.7); }); }      // 반쯤 감긴 눈
    part(g, function (g) { g.moveTo(17, 14); g.quadraticCurveTo(24, 1, 42, 5); g.quadraticCurveTo(56, 6, 58, 21); g.quadraticCurveTo(52, 14, 46.6, 15); g.quadraticCurveTo(31, 8.6, 17, 14); g.closePath(); }, '#5b78a8', { sd: 2.4, hl: 1.1 }); part(g, function (g) { g.moveTo(15.4, 16.6); g.quadraticCurveTo(31, 8, 48, 14.6); g.lineTo(48, 18.6); g.quadraticCurveTo(31, 13, 16, 20.4); g.closePath(); }, KN.w, { sd: 1 }); part(g, circ(58, 22.6, 3.6), KN.w, { sd: 1 });
    var h = at ? [56, 38] : ca ? [52, 26] : [39, 33.6]; part(g, cap(44, 40, at || ca ? h[0] : 47, at || ca ? h[1] : 39, 3), BD2, { sd: 1 }); if (!at && !ca) part(g, cap(47, 39, h[0] + 1, h[1] + 2, 2.8), BD2, { sd: 1 }); part(g, circ(h[0], h[1], 2.9), BD2, { sd: 0.8 }); part(g, cap(h[0], h[1], h[0] + (at ? 6 : 0), h[1] - (at ? 0 : 7), 1.4), BD2, { sd: 0.5 }); if (at) { part(g, function (g) { poly(g, [57, 37, 63, 34, 62, 40, 64, 43, 57, 41]); }, S1(BD2), { sd: 0.6 }); }
    [[13.6, 21], [49.4, 21], [31.4, 57]].forEach(function (n) { dot(g, n[0] - 1 + (n[0] > 40 ? 2 : 0), n[1], 1.3, M(KN.gold)); });
  });
}, function (g, p) { if (p === 'die' || p === 'hit') return; [[56, 10, 2.2], [60, 3, 3]].forEach(function (z) { g.beginPath(); g.arc(z[0], z[1], z[2], 0, 6.3); g.lineWidth = 1; g.strokeStyle = 'rgba(200,225,255,.85)'; g.stroke(); }); });

// 수정지기: 만지지 말라는 돌덩이. 등에 수정이 고슴도치처럼 돋았다
function gem(g, x, y, r, L, w, c) { at0(g, x, y, r, 1, 0, function (g) { PL(g, [-w, 2, -w, -L * 0.7, 0, -L, w, -L * 0.7, w, 2], c, w * 0.7, 1, w > 6 ? 1.8 : 1.05); PL(g, [-w * 0.3, 1, -w * 0.3, -L * 0.66, 0, -L, w * 0.1, -L * 0.66, w * 0.1, 1], lt(m(c), 0.4), 0, 0, 0.01); }); }
pitB('pc_gemK', 'lost', function (g, pose, step) {
  g.translate(1.6, 0); sag(g, pose, 32, 61); var R0 = '#6d7284', C = ['#6fd6e4', '#b48cf0', '#f08cc0'], at = pose === 'atk', e = pose === 'cast' ? 4 : at ? 2 : 0;
  upper(g, pose, function () {
    [[14, 40, -1.2, 18, 4, 0], [16, 30, -0.8, 23, 5, 1], [23, 24, -0.4, 24, 5.4, 0], [32, 20, 0, 22, 5.6, 2], [42, 24, 0.36, 19, 4.6, 1], [10, 48, -1.5, 11, 3.2, 2]].forEach(function (q) { gem(g, q[0], q[1], q[2], q[3] + e, q[4], C[q[5]]); }); });
  [[17, step === 1 ? 2 : 0], [44, step === 2 ? 2 : 0]].forEach(function (L) { PL(g, [L[0] - 7, 61 - L[1], L[0] - 5, 54, L[0] + 5, 53, L[0] + 9, 61 - L[1]], S1(R0), 1.6, 0.9, 1.05); });
  upper(g, pose, function () {
    PL(g, [8, 52, 9, 36, 18, 25, 32, 21, 47, 25, 56, 38, 55, 52, 46, 58, 18, 58], R0, 5, 1.5, 1.2); PL(g, [14, 34, 20, 28, 28, 26, 22, 34], '#969bae', 0.6, 0, 0.7); line(g, [48, 30, 45, 35, 49, 39], css(S2(R0)), 1.1); line(g, [14, 46, 19, 49, 17, 54], css(S2(R0)), 1.1);
    gEyes(g, pose, 29, 38.6, 15, 4.2, { c: '#d6fbff', k: '#2a5a78', b: css(S2(R0)) }); line(g, [23, 32.4, 34, 34.4], css(S2(R0)), 3); line(g, [39, 34.4, 49, 32.4], css(S2(R0)), 3); if (at) grit(g, 37, 49, 11, 4.4); else line(g, [32, 49.6, 42, 48.6], css(S2(R0)), 1.8);
    gem(g, 50, 52, 0.7, 9, 2.6, C[1]); gem(g, 15, 54, -0.7, 8, 2.4, C[2]); 
    var h = at ? [60, 42] : [58, 50]; PL(g, [h[0] - 6, h[1] - 3, h[0], h[1] - 7, h[0] + 5, h[1] - 2, h[0] + 3, h[1] + 5, h[0] - 4, h[1] + 5], R0, 1.6, 1, 1.05); PL(g, [1, 50, 4, 44, 10, 45, 11, 52, 6, 56], S1(R0), 1.6, 1, 1.05);
  });
}, function (g, p) { [[18, 16], [33, 6], [46, 14]].forEach(function (q, i) { halo(g, q[0], q[1] + (p === 'die' ? 24 : 0), p === 'cast' ? 17 : 9, ['#b48cf0', '#8fe6ff', '#f0a0d0'][i], p === 'cast' ? 0.7 : 0.4); }); if (p !== 'die') shine(g, 24, 8, p === 'cast' ? 5 : 3, '#fff'); });

// 모래지기: 집게가 먼저 나온다. 모래 둔덕을 외투처럼 뒤집어쓴 개미귀신
pitB('pc_sandK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var S = '#dcb878', B = '#a0623c', at = pose === 'atk', ca = pose === 'cast', op = at ? -0.16 : ca ? 0.3 : 0.06, w = step === 1 ? 1.4 : step === 2 ? -1.4 : 0;
  upper(g, pose, function () {
    [[-1], [1]].forEach(function (q) { var s = q[0]; at0(g, 34 + s * 7, 30, s * op, 1, 0, function (g) { part(g, function (g) { g.moveTo(-s * 3, 2); g.quadraticCurveTo(s * 15, -4, s * 14, -18); g.quadraticCurveTo(s * 12, -29, s * -1, -32); g.quadraticCurveTo(s * 6, -24, s * 5, -17); g.lineTo(s * 1, -17.6); g.lineTo(s * 4, -13); g.quadraticCurveTo(s * 3, -8, s * -1.4, -9); g.lineTo(s * 0.6, -5); g.quadraticCurveTo(-s * 5, -3, -s * 3, 2); g.closePath(); }, s < 0 ? S1('#e6d6b4') : '#e6d6b4', { sd: 2.2, hl: 1 }); line(g, [s * 10, -8, s * 11, -18], css(S1('#e6d6b4')), 1); }); });
    P2(g, [15, 40, 17, 27, 32, 22, 49, 26, 54, 40, 47, 52, 22, 52], B, 4, 1.4, 1.1); [[34, 23.4, 33, 30]].forEach(function (l) { line(g, l, css(S2(B)), 1.3); }); [[24, 27, 2], [45, 27.6, 1.7]].forEach(function (d) { dot(g, d[0], d[1], d[2], css(S1(B))); });
    gEyes(g, pose, 27.6, 35.6, 15, 4.3, { c: '#ffe08a', k: '#3a1c14' }); part(g, function (g) { poly(g, [30, 45, 42, 44.6, 39.6, 49, 36, 46.6, 32.6, 49.4]); }, '#5a2a20', { sd: 0, ln: 0.9 });
  });
  part(g, function (g) { g.moveTo(0, 62); g.quadraticCurveTo(3, 52 + w, 12, 49); g.quadraticCurveTo(17, 43 - w, 24, 47); g.quadraticCurveTo(31, 51 + w, 38, 47.6); g.quadraticCurveTo(46, 43 + w, 52, 49); g.quadraticCurveTo(62, 52 - w, 64, 62); g.closePath(); }, S, { sd: 3.4, hl: 1.4 }); [[10, 56, 20, 53.4], [28, 57, 40, 54], [46, 57, 56, 55.6]].forEach(function (l) { curve(g, l[0], l[1], (l[0] + l[2]) / 2, l[1] - 3.6, l[2], l[3], css(S1(S)), 1.2); }); P2(g, [20, 58, 22, 54, 27, 54.6, 27, 59], '#efe6d2', 1, 0.6, 0.9); dot(g, 23.4, 56.4, 0.8, '#5a4a40'); 
  if (ca || at || step) [[6, 40, 2], [58, 38, 2.4], [52, 30, 1.6], [12, 30, 1.4]].forEach(function (d) { part(g, circ(d[0], d[1], d[2]), S, { sd: 0.6, ln: 0.9 }); });
});

// 역병지기: 기침 한 번이면 옮는다는 버섯 의원. 갓에서 홀씨가 난다
pitB('pc_rotK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var C = '#8c5a8e', St = '#ded2b8', at = pose === 'atk', ca = pose === 'cast', pf = ca ? 1.06 : 1;
  [[26, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 1.6, 59 - L[1], 5.6, 3), S1(St), { sd: 1 }); });
  upper(g, pose, function () {
    part(g, function (g) { g.moveTo(20, 28); g.quadraticCurveTo(24, 40, 16, 56); g.quadraticCurveTo(32, 62, 48, 56); g.quadraticCurveTo(40, 40, 44, 28); g.closePath(); }, St, { sd: 4, hl: 1.2 }); part(g, function (g) { g.moveTo(17, 46); g.quadraticCurveTo(32, 52, 46, 46); g.lineTo(49, 56); g.quadraticCurveTo(32, 62.4, 15, 56); g.closePath(); }, '#5e6e4c', { sd: 2.2 }); part(g, function (g) { RR(g, 27, 50, 10, 7, 1.2); }, '#7d8f64', { sd: 1 });
    part(g, function (g) { g.moveTo(9, 26); g.quadraticCurveTo(32, 36, 55, 26); g.quadraticCurveTo(48, 33, 32, 34); g.quadraticCurveTo(16, 33, 9, 26); g.closePath(); }, '#b99aa6', { sd: 1 }); for (var i = 0; i < 7; i++) line(g, [14 + i * 6, 28.6, 17 + i * 5, 32], css(S1('#b99aa6')), 0.9);
    at0(g, 32, 28, 0, pf, 0, function (g) { g.translate(-32, -28); part(g, function (g) { g.moveTo(3, 25); g.quadraticCurveTo(3, 4, 30, 1); g.quadraticCurveTo(60, 2, 61, 25); g.quadraticCurveTo(56, 31, 46, 28); g.quadraticCurveTo(32, 32.6, 18, 28.4); g.quadraticCurveTo(8, 31, 3, 25); g.closePath(); }, C, { sd: 5, hl: 1.6, gl: function (g) { E(g, 16, 12, 4.4, 2, -0.7); } }); [[21, 18, 4.4, 3.4], [36, 10, 5, 3.6], [50, 20, 3.8, 3.4], [33, 22.6, 2.6, 1.8], [10, 22, 2.2, 2]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[3]), '#e3d79a', { sd: 1, ln: 0.9 }); }); });
    gEyes(g, pose, 29.4, 38, 9.6, 2.4, { k: '#2a1c20' }); line(g, [25.6, 34.6, 32, 35.6], '#2a1c20', 1.3); line(g, [36.6, 35.6, 42, 34.6], '#2a1c20', 1.3); part(g, el(35.4, 44, ca || at ? 3 : 2.2, ca || at ? 2.8 : 1.4), '#5a2f3a', { sd: 0, ln: 0.9 }); blush(g, 26, 41.4, 2);
    var h = at ? [51, 42] : ca ? [51, 38] : [48, 46.4]; part(g, cap(42, 42, h[0], h[1], 2.7), St, { sd: 1 }); part(g, circ(h[0], h[1], 2.8), St, { sd: 0.8 }); at0(g, h[0] + 3, h[1] + 3, 0.1, 1, 0, function (g) { line(g, [0, -5, 0, -2], '#2a1c20', 1.4); part(g, function (g) { RR(g, -3.8, -2, 7.6, 10, 2.4); }, '#8fc05a', { sd: 1.4 }); part(g, function (g) { RR(g, -2.4, -4.4, 4.8, 3, 0.8); }, KN.wood, { sd: 0.6 }); }); part(g, cap(22, 43, 15, 50, 2.6), S1(St), { sd: 1 }); part(g, circ(14.6, 51, 2.7), S1(St), { sd: 0.7 });
  });
}, function (g, p) { var b = p === 'cast'; [[6, 38, 1.6], [58, 40, 1.8], [11, 47, 1.1], [54, 33, 1.2], [3, 30, 1], [61, 52, 1.2]].forEach(function (q) { halo(g, q[0], q[1], q[2] * (b ? 5 : 3), '#c6e07a', 0.6); dot(g, q[0], q[1], q[2] * 0.8, '#e6f59a'); }); if (b || p === 'atk') halo(g, 46, 46, 15, '#b6d86a', 0.5); });

// 피지기: 빚 받으러 온 붉은 박쥐. 주판을 튕긴다. 이자가 붙었다
pitB('pc_bloodK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var C = '#8e2f3c', at = pose === 'atk', ca = pose === 'cast', w = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, sp = ca ? 5 : 0;
  upper(g, pose, function () { [[-1], [1]].forEach(function (q) { var s = q[0], x = function (v) { return 32 + s * v; }; part(g, function (g) { g.moveTo(x(6), 36); g.quadraticCurveTo(x(18), 24 - sp, x(30), 26 - sp + w * s); g.quadraticCurveTo(x(26), 34, x(30), 44 + w * s); g.quadraticCurveTo(x(24), 42, x(22), 52); g.quadraticCurveTo(x(17), 47, x(12), 55); g.lineTo(x(4), 48); g.closePath(); }, s < 0 ? S1(C) : C, { sd: 2.4, hl: 1.1 }); line(g, [x(8), 38, x(28), 28 - sp + w * s], css(S2(C)), 1.2); line(g, [x(8), 40, x(28), 42 + w * s], css(S2(C)), 1); }); });
  [[27, step === 1 ? 2 : 0], [37, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 1.6, 59.4 - L[1], 5, 2.6), '#2e2228', { sd: 0.8 }); });
  upper(g, pose, function () {
    part(g, function (g) { blob(g, [20, 50, 21, 40, 32, 36, 43, 40, 44, 50, 40, 58, 24, 58]); }, '#3a3040', { sd: 2.8 }); PL(g, [28, 39, 37, 39, 34.4, 54, 30, 54], KN.w, 1, 0.8, 0.9); PL(g, [30.4, 40, 34.8, 40, 33.6, 43, 35, 50, 32.6, 53, 30.4, 50, 31.6, 43], KN.red, 0.8, 0.5, 0.9);
    [[-1, 18], [1, 45]].forEach(function (q) { PL(g, [q[1] - 5, 20, q[1] + q[0] * 7, 0, q[1] + 6, 15], C, 1.6, 1, 1.05); PL(g, [q[1] - 1.6, 16, q[1] + q[0] * 5, 5, q[1] + 3, 14], '#e08a86', 0, 0, 0.6); });
    part(g, function (g) { blob(g, [15, 25, 18, 14, 32, 10.6, 46, 14, 49, 25, 45, 35, 32, 39, 19, 35]); }, C, { sd: 3.2, hl: 1.2 }); part(g, function (g) { blob(g, [22, 28, 25, 19, 32, 22, 38, 20.4, 47, 20, 47.6, 29, 42, 35.4, 32, 37, 25, 35]); }, '#d9807a', { sd: 1.6 });
    gEyes(g, pose, 29.4, 26, 11.6, 3, { c: '#ffe9a0', k: '#3a1014', b: '#2a1014' }); 
    [[29.4, 3.9], [41, 3.6]].forEach(function (e) { g.beginPath(); g.arc(e[0], 26, e[1] + 0.8, 0, 6.3); g.lineWidth = 1.2; g.strokeStyle = M(KN.gold); g.stroke(); }); line(g, [33.8, 26, 36.6, 26], M(KN.gold), 1.2);      // 동그란 안경
    curve(g, 30, 32, 37, 35.6, 43, 31.4, '#3a1014', 1.3); PL(g, [31.6, 32.6, 34.6, 33.4, 33, 36.6], '#fff', 0, 0, 0.6); PL(g, [39.4, 33.2, 42, 32, 41.4, 35.4], '#fff', 0, 0, 0.6);
    at0(g, at ? 46 : ca ? 47 : 44, at ? 46 : ca ? 44 : 49, at ? 0.5 : -0.12, 0.96, 0, function (g) { part(g, function (g) { RR(g, -13, -6.6, 27, 13.6, 1.6); }, '#7a4a2a', { sd: 1.4 }); part(g, function (g) { RR(g, -10.6, -4.4, 22.2, 9.2, 0.6); }, '#f0e2c0', { sd: 0, hl: 0, ln: 0.7 }); line(g, [-10.6, -1.4, 11.6, -1.4], M('#7a4a2a'), 1.2); [[-8], [-3.6], [0.8], [5.2], [9.4]].forEach(function (x, i) { line(g, [x[0], -4.2, x[0], 4.6], '#5a3a2a', 0.6); [[-3], [1 + (i % 2)], [3.4]].forEach(function (y) { dot(g, x[0], y[0], 1.35, M(KN.red)); }); }); });
    part(g, cap(41, 43, at ? 56 : 54, at ? 47 : 47, 2.4), '#3a3040', { sd: 0.8 }); part(g, circ(at ? 57 : 55, 48, 2.7), C, { sd: 0.8 }); part(g, cap(23, 44, 30, 51, 2.4), '#3a3040', { sd: 0.8 }); part(g, circ(31.4, 51, 2.6), C, { sd: 0.7 });
  });
}, function (g, p) { if (p === 'cast') { halo(g, 32, 30, 28, '#ff5a5a', 0.4); [[8, 14], [56, 12], [32, 3]].forEach(function (q) { shine(g, q[0], q[1], 3, '#ffd76a'); }); } });

// 그림자지기: 발밑에서 길게 일어선 그림자. 등불을 끄는 덮개를 들었다
pitB('pc_duskK', 'dusk', function (g, pose, step) {
  sag(g, pose, 32, 61); var D = '#3f3568', DD = '#241c3c', at = pose === 'atk', ca = pose === 'cast', k = step === 1 ? 2 : step === 2 ? -2 : 0;
  part(g, el(32, 59.4, 28, 3), DD, { sd: 0.6 });
  upper(g, pose, function () {
    part(g, function (g) { g.moveTo(22, 59.6); g.quadraticCurveTo(27 + k, 52, 21, 42); g.quadraticCurveTo(14, 34, 20, 26); g.lineTo(43, 26); g.quadraticCurveTo(48, 36, 41, 43); g.quadraticCurveTo(35 + k, 52, 42, 59.6); g.closePath(); }, D, { sd: 4, hl: 1.2 });
    part(g, function (g) { g.moveTo(18, 30); g.quadraticCurveTo(5, 32 + k, 3, 45); g.quadraticCurveTo(6, 42, 8, 45); g.quadraticCurveTo(11, 40, 14, 43); g.quadraticCurveTo(15, 38, 21, 38); g.closePath(); }, DD, { sd: 1.6, hl: 1 });
    part(g, circ(31.6, 41, 5), DD, { sd: 0.6 }); dot(g, 31.6, 41, 3.6, '#0b0814'); line(g, [31.6, 37.6, 31.6, 44.4], M('#6a5ca2'), 0.9);      // 꺼진 등롱
    part(g, function (g) { blob(g, [16, 22, 18, 8, 32, 3, 46, 8, 49, 22, 44, 32, 32, 35, 20, 32]); }, DD, { sd: 2.4, hl: 1.2 }); part(g, function (g) { g.moveTo(20, 8); g.quadraticCurveTo(16, 0, 8, 1); g.quadraticCurveTo(13, 5, 12, 11); g.quadraticCurveTo(8, 13, 5, 18); g.quadraticCurveTo(12, 17, 17, 20); g.closePath(); }, DD, { sd: 1.4, hl: 1 }); K.duskEyes(g, { eye: '#f1ebff' }, pose); g.save(); g.translate(0, -5); g.restore();
    if (pose !== 'hit' && pose !== 'die') part(g, function (g) { g.moveTo(29, 30.4); g.quadraticCurveTo(36, 33, 43, 29.6); g.quadraticCurveTo(37, 36, 29, 30.4); g.closePath(); }, '#a998ff', { flat: 1, ln: 0 });
    var h = at ? [48, 36] : ca ? [51, 24] : [50, 40]; at0(g, h[0], h[1], at ? 1.1 : ca ? 0.1 : 0.12, 1, 0, function (g) { part(g, cap(0, 18, 0, -16, 1.4), '#6a5ca2', { sd: 0.6 }); g.beginPath(); g.moveTo(0, -16); g.quadraticCurveTo(0, -22, 7, -21); g.lineWidth = 3.4; g.strokeStyle = '#0f0c16'; g.stroke(); g.lineWidth = 1.7; g.strokeStyle = M('#6a5ca2'); g.stroke(); part(g, function (g) { g.moveTo(7, -23); g.lineTo(12.4, -10); g.quadraticCurveTo(7, -8, 1.6, -10); g.closePath(); }, KN.gold, { sd: 1.4, hl: 1 }); });
    part(g, cap(42, 32, h[0], h[1], 2.6), D, { sd: 1 }); part(g, circ(h[0], h[1], 2.8), DD, { sd: 0.7 });
  });
}, function (g, p) { if (p === 'cast') halo(g, 56, 10, 14, '#a68cff', 0.7); }, function (g) { halo(g, 32, 34, 30, '#8a76ff', 0.4); });

// ───────── 갱도의 큰 몸 열둘 ─────────
function logP(g, x0, y0, x1, y1, w, c) { c = c || '#9a6a40'; line(g, [x0, y0, x1, y1], IK(c), w + 3.6); line(g, [x0, y0, x1, y1], M(c), w); var a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), k = ny > 0 ? -1 : 1; line(g, [x0 + nx * w * 0.28 * k, y0 + ny * w * 0.28 * k, x1 + nx * w * 0.28 * k, y1 + ny * w * 0.28 * k], css(lt(m(c), 0.25)), w * 0.14); line(g, [x0 - nx * w * 0.24 * k, y0 - ny * w * 0.24 * k, x1 - nx * w * 0.24 * k, y1 - ny * w * 0.24 * k], css(S1(c)), w * 0.3); }
function rockF(g, x, y, r, c, back) { c = c || '#7c8092'; PL(g, [x - r, y - r * 0.1, x - r * 0.7, y - r * 0.8, x + r * 0.1, y - r, x + r * 0.9, y - r * 0.55, x + r, y + r * 0.3, x + r * 0.5, y + r * 0.9, x - r * 0.5, y + r * 0.95], back ? S1(c) : c, r * 0.28, 2); PL(g, [x - r * 0.66, y - r * 0.5, x, y - r * 0.82, x + r * 0.2, y - r * 0.5, x - r * 0.4, y - r * 0.2], lt(m(c), 0.22), 0, 0, 1); }
function lampP(g, x, y, s, on) { at0(g, x, y, 0, s, 0, function (g) { line(g, [0, -14, 0, -8], '#1c1418', 2.4); PL(g, [-7, -8, 7, -8, 5, -12, -5, -12], KN.steelD, 1.4, 1, 1.5); part(g, function (g) { RR(g, -6, -8, 12, 14, 3); }, on ? '#ffd45a' : '#3a3440', { sd: on ? 0 : 1.6, hl: 0, ln: 1.6 }); if (on) part(g, el(0, -1, 3, 4.6), '#fff8dc', { flat: 1, ln: 0 }); PL(g, [-8, 6, 8, 6, 7, 10, -7, 10], KN.steelD, 1.4, 1, 1.5); }); }

// 돌무쇠: 걸어 나온 갱도 문. 갱목 문틀 속의 바위 문이 얼굴이고 열쇠 구멍이 입이다
boss('pitGolem', { g: 'lost', side: 9, up: 11, bust: [40, 6, 0.8], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, at = pose === 'atk', ca = pose === 'cast', RK = '#7c8092'; sag(g, pose, cx, gy);
  [[cx - 34, at ? 9 : 0, 1], [cx + 34, 0, 0]].forEach(function (L) { PL(g, [L[0] - 22, gy - L[1], L[0] - 18, gy - 34, L[0] + 18, gy - 34, L[0] + 25, gy - L[1]], L[2] ? S1(RK) : RK, 5, 2); });
  g.save(); g.translate(cx, gy - 24); g.rotate(at ? 0.07 : pose === 'hit' ? -0.08 : 0); g.translate(-cx, -(gy - 24));
  var l = ca ? [22, gy - 122] : [22, gy - 46]; PL(g, [cx - 50, gy - 104, cx - 44, gy - 76, l[0] + 12, l[1] + 4, l[0] - 8, l[1] - 10], S1(RK), 4, 2); rockF(g, l[0] + 2, l[1], 23, RK, 1);
  PL(g, [cx - 50, gy - 20, cx - 52, gy - 118, cx - 26, gy - 134, cx + 28, gy - 134, cx + 54, gy - 118, cx + 52, gy - 20], RK, 11, 2.6, 2); PL(g, [cx - 44, gy - 104, cx - 24, gy - 122, cx + 4, gy - 122, cx - 28, gy - 98], lt(m(RK), 0.2), 0, 0, 1); [[cx + 34, gy - 112, cx + 28, gy - 100, cx + 38, gy - 92], [cx - 38, gy - 44, cx - 28, gy - 38, cx - 32, gy - 26]].forEach(function (q) { line(g, q, css(S2(RK)), 2.2); });
  gEyes(g, pose, cx - 14, gy - 88, 34, 10, { c: '#ffd86a', k: '#4a2a14', b: css(S2(RK)), x: css(S2(RK)) }); line(g, [cx - 28, gy - 104, cx - 2, gy - 101], css(S2(RK)), 7); line(g, [cx + 9, gy - 101, cx + 33, gy - 104], css(S2(RK)), 7);
  part(g, circ(cx + 4, gy - 60, at || ca ? 9 : 7), '#241c24', { sd: 0, hl: 0, ln: 1.8 }); PL(g, [cx, gy - 57, cx + 8, gy - 57, cx + 12, gy - 38, cx - 4, gy - 38], '#241c24', 0, 0, 1.8); PL(g, [cx - 1, gy - 58, cx + 9, gy - 58, cx + 11, gy - 50, cx - 3, gy - 50], '#241c24', 0, 0, 0.01);
  logP(g, cx - 56, gy - 14, cx - 60, gy - 132, 13); logP(g, cx + 58, gy - 14, cx + 62, gy - 132, 13); logP(g, cx - 74, gy - 138, cx + 76, gy - 138, 16); [[cx - 60], [cx + 62]].forEach(function (x) { dot(g, x[0], gy - 138, 3.4, M(KN.steelD)); }); P2(g, [cx - 30, gy - 146, cx - 22, gy - 156, cx, gy - 154, cx + 14, gy - 160, cx + 30, gy - 146], '#7aa352', 2.4, 1.6);
  lampP(g, cx + 34, gy - 118, 0.94, pose !== 'die'); dial(g, cx - 26, gy - 34, 9.5);
  var r = at ? [W - 22, gy - 84] : ca ? [W - 24, gy - 122] : [W - 22, gy - 44]; rockF(g, cx + 66, (gy - 96 + r[1]) / 2 - (ca ? 0 : 6), 17, RK); rockF(g, r[0] - 2, r[1], 25, RK); g.restore();
}, lite: function (g, W, H, p) { if (p !== 'die') halo(g, W / 2 + 34, H - 125, p === 'cast' ? 40 : 24, '#ffd86a', 0.55); } });

// 바닥 큰지렁이: 갱도를 통째로 삼키며 다닌다. 배 속에 삼킨 등불이 아직 켜져 있다
boss('pitWorm', { g: 'lost', side: 7, up: 19, bust: [172, 0, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, C = '#c98a80', D = '#9a5e5c', at = pose === 'atk', ca = pose === 'cast', hx = at ? 238 : pose === 'hit' ? 206 : 222, hy = at ? 84 : pose === 'hit' ? 66 : 58, i, t; sag(g, pose, W / 2, gy);
  function mound(x, w) { P2(g, [x - w, gy + 2, x - w * 0.7, gy - 14, x - w * 0.2, gy - 20, x + w * 0.4, gy - 18, x + w * 0.8, gy - 10, x + w, gy + 2], '#8a6a4c', 5, 2); [[-0.6, -12], [0.1, -17], [0.62, -11]].forEach(function (q) { P2(g, [x + q[0] * w - 7, gy + q[1], x + q[0] * w - 4, gy + q[1] - 8, x + q[0] * w + 6, gy + q[1] - 7, x + q[0] * w + 8, gy + q[1] + 2], '#a5835f', 2, 1.2, 1.5); }); }
  function seg(x, y, r, k) { part(g, circ(x, y, r), k % 2 ? D : C, { sd: r * 0.26, hl: 2, ln: 1.8 }); }
  // 꼬리 고리
  for (i = 0; i <= 11; i++) { t = i / 11; seg(30 + t * 90, gy - 20 - Math.sin(t * 3.14) * 62, 15 + Math.sin(t * 3.14) * 9, i); } lampP(g, 66, gy - 72, 1.05, 1); mound(36, 30); mound(118, 32);
  // 앞몸
  var X = function (t) { return (1 - t) * (1 - t) * 176 + 2 * t * (1 - t) * 158 + t * t * hx; }, Y = function (t) { return (1 - t) * (1 - t) * (gy - 34) + 2 * t * (1 - t) * 50 + t * t * hy; };
  for (i = 0; i <= 9; i++) { t = i / 9; seg(X(t), Y(t), 34 - t * 1 + (ca ? 3 : 0), i); } lampP(g, X(0.28) + 2, Y(0.28), 1.15, 1); lampP(g, X(0.56) - 2, Y(0.56) + 4, 0.9, 1);
  g.save(); g.translate(hx + 8, hy); g.rotate(at ? 0.35 : pose === 'hit' ? -0.3 : 0.05);
  part(g, circ(0, 0, 41), C, { sd: 10, hl: 2.6, ln: 2, gl: function (g) { E(g, -18, -25, 9, 4, -0.6); } });
  part(g, el(17, 9, at || ca ? 26 : 23, at || ca ? 28 : 24), D, { sd: 3, hl: 1.6, ln: 1.8 }); part(g, el(18, 9, 18, 20), '#3a1420', { sd: 0, hl: 0, ln: 1.6 }); for (i = 0; i < 10; i++) { var a = i * 0.628; PL(g, [18 + Math.cos(a - 0.24) * 18.4, 9 + Math.sin(a - 0.24) * 20.4, 18 + Math.cos(a + 0.24) * 18.4, 9 + Math.sin(a + 0.24) * 20.4, 18 + Math.cos(a) * 9.4, 9 + Math.sin(a) * 11], '#fff3dc', 1, 0, 1.2); }
  gEyes(g, pose, -8, -22, 24, 6.6, { k: '#2a1418' }); at0(g, 0, -34, -0.1, 1.75, 0, function (g) { hHat(g, 0, 0, 0.9); }); g.restore();
  mound(178, 48);
}, lite: function (g, W, H, p) { if (p === 'die') return; halo(g, 66, H - 79, 30, '#ffd45a', 0.6); halo(g, 176, H - 94, p === 'cast' ? 46 : 32, '#ffd45a', 0.6); halo(g, p === 'atk' ? 254 : p === 'hit' ? 210 : 236, p === 'atk' ? 44 : 14, 24, '#fff0b0', 0.5); } });

// 갱도 거신: 갱도를 품은 산. 켜켜이 쌓인 땅이 몸이고 가슴의 굴에는 사다리와 등불이 남았다
boss('pitTitan', { g: 'lost', side: 13, up: 16, bust: [52, 8, 0.72], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, at = pose === 'atk', ca = pose === 'cast', A = '#8f7a66', B = '#6c5a52', Cc = '#b09a7c'; sag(g, pose, cx, gy);
  function strata(p, c, sd) { function f(g) { poly(g, p); } part(g, f, c, { sd: sd || 11, hl: 2.8, ln: 2.2 }); return f; }
  function band(f, y, h, c) { g.save(); g.beginPath(); f(g); g.clip(); g.beginPath(); g.moveTo(0, y); for (var x = 0; x <= W; x += 28) g.lineTo(x, y + (x / 28 % 2 ? 5 : -3)); g.lineTo(W, y + h); for (x = W; x >= 0; x -= 28) g.lineTo(x, y + h + (Math.round(x / 28) % 2 ? 4 : -4)); g.closePath(); g.fillStyle = css(rgbA(c), 0.75); g.fill(); g.restore(); g.beginPath(); f(g); g.lineWidth = 2.2; g.lineJoin = 'round'; g.strokeStyle = IK(A); g.stroke(); }
  function rgbA(c) { return m(c); }
  [[cx - 40, at ? 12 : 0, 1], [cx + 40, 0, 0]].forEach(function (L) { var f = strata([L[0] - 34, gy - L[1], L[0] - 30, gy - 40 - L[1], L[0] - 26, gy - 92, L[0] + 26, gy - 92, L[0] + 32, gy - 38 - L[1], L[0] + 40, gy - L[1]], L[2] ? S1(A) : A, 9); band(f, gy - 58, 16, L[2] ? B : Cc); });
  g.save(); g.translate(cx, gy - 80); g.rotate(at ? 0.06 : pose === 'hit' ? -0.07 : 0); g.translate(-cx, -(gy - 80));
  var l = ca ? [26, gy - 232] : [24, gy - 92]; var f1 = strata([cx - 78, gy - 206, cx - 62, gy - 158, l[0] + 22, l[1] + 8, l[0] - 14, l[1] - 6], S1(A), 7); rockF(g, l[0] + 4, l[1], 29, A, 1);
  var bd = strata([cx - 64, gy - 70, cx - 82, gy - 130, cx - 80, gy - 190, cx - 48, gy - 218, cx + 48, gy - 218, cx + 82, gy - 190, cx + 84, gy - 130, cx + 64, gy - 70], A, 14); band(bd, gy - 186, 20, Cc); band(bd, gy - 128, 14, B); band(bd, gy - 96, 16, Cc);
  // 가슴의 굴
  part(g, function (g) { g.moveTo(cx - 30, gy - 92); g.lineTo(cx - 30, gy - 142); g.quadraticCurveTo(cx - 28, gy - 176, cx + 2, gy - 177); g.quadraticCurveTo(cx + 34, gy - 176, cx + 36, gy - 142); g.lineTo(cx + 36, gy - 92); g.closePath(); }, '#241a24', { sd: 0, hl: 0, ln: 2 }); logP(g, cx - 30, gy - 88, cx - 28, gy - 150, 8); logP(g, cx + 36, gy - 88, cx + 34, gy - 150, 8); logP(g, cx - 36, gy - 154, cx + 42, gy - 154, 9);
  [[cx - 6], [cx + 12]].forEach(function (x) { line(g, [x[0], gy - 90, x[0], gy - 146], M('#b98a54'), 3.4); }); for (var i = 0; i < 6; i++) line(g, [cx - 6, gy - 96 - i * 9, cx + 12, gy - 96 - i * 9], M('#b98a54'), 2.8); lampP(g, cx + 24, gy - 130, 0.84, 1);
  P2(g, [cx - 82, gy - 188, cx - 78, gy - 214, cx - 50, gy - 222, cx - 34, gy - 208, cx - 46, gy - 198, cx - 60, gy - 192], '#7aa352', 5, 2.2); P2(g, [cx + 40, gy - 208, cx + 58, gy - 222, cx + 82, gy - 210, cx + 84, gy - 188, cx + 66, gy - 194], '#7aa352', 5, 2.2); pine(g, cx - 62, gy - 214, 1); pine(g, cx - 78, gy - 206, 0.7);
  // 얼굴
  g.save(); g.translate(cx + 6, gy - 236); g.rotate(at ? 0.08 : 0);
  var hd = strata([-40, 26, -48, -8, -34, -38, 0, -46, 36, -38, 50, -8, 42, 26, 14, 38, -14, 38], A, 9); band(hd, -34, 12, Cc);
  [[-24, 14, -34, 60], [-10, 20, -14, 72], [6, 22, 8, 80], [22, 20, 26, 68], [36, 12, 44, 54]].forEach(function (q) { line(g, [q[0], q[1], (q[0] + q[2]) / 2 + 3, (q[1] + q[3]) / 2, q[2], q[3]], IK('#8a6a48'), 9); }); [[-24, 14, -34, 60], [-10, 20, -14, 72], [6, 22, 8, 80], [22, 20, 26, 68], [36, 12, 44, 54]].forEach(function (q) { line(g, [q[0], q[1], (q[0] + q[2]) / 2 + 3, (q[1] + q[3]) / 2, q[2], q[3]], M('#a5845c'), 5.4); });      // 뿌리 수염
  PL(g, [-8, -10, 14, -10, 20, 14, 4, 20, -10, 14], lt(m(A), 0.14), 3, 1.8, 1.8); [[-24, -1], [28, 1]].forEach(function (e) { if (pose === 'hit' || pose === 'die') { line(g, [e[0] - 9, -6, e[0] + 9, -4], css(S2(A)), 5); return; } PL(g, [e[0] - 11, -12, e[0] + 11, -12, e[0] + 9, 2, e[0] - 9, 2], '#241a24', 0, 0, 1.8); PL(g, [e[0] - 7, at || ca ? -11 : -6, e[0] + 7, at || ca ? -11 : -6, e[0] + 6, 0, e[0] - 6, 0], '#ffc24a', 0, 0, 0.01); });
  PL(g, [-42, -14, -38, -26, -8, -20, -10, -10], B, 2, 1.4, 1.8); PL(g, [14, -10, 12, -20, 42, -26, 46, -14], B, 2, 1.4, 1.8); logP(g, -46, -42, 48, -42, 11); logP(g, -26, -36, -34, -56, 8); logP(g, 4, -40, 4, -62, 8); logP(g, 30, -36, 38, -56, 8); dial(g, 4, -41, 9.4); g.restore();
  var r = at ? [W - 30, gy - 132] : ca ? [W - 28, gy - 232] : [W - 26, gy - 88]; if (!ca) strata([cx + 58, gy - 160, cx + 78, gy - 208, r[0] + 14, r[1] - 8, r[0] - 22, r[1] + 8], A, 8); else rockF(g, cx + 78, gy - 196, 24, A); rockF(g, r[0] - 3, r[1], 32, A); g.restore();
}, lite: function (g, W, H, p) { if (p === 'die') return; var gy = H - 7; halo(g, W / 2 + 24, gy - 132, p === 'cast' ? 60 : 36, '#ffd45a', 0.6); if (p !== 'hit') [[-18], [34]].forEach(function (x) { halo(g, W / 2 + x[0], gy - 240, p === 'cast' ? 30 : 18, '#ffb43a', 0.55); }); } });

// 그늘 임금 뚝심 (고블린 굴): 빌린 왕관을 눌러쓴 배불뚝이 그늘. 배의 등롱에 금화가 그득하다
boss('pc_gobL', { g: 'dusk', side: 10, up: 17, bust: [50, 14, 0.78], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, at = pose === 'atk', ca = pose === 'cast', D = '#4d427a', DD = '#2c2348', DL = '#6a5ca2'; sag(g, pose, cx, gy);
  P2(g, [10, gy, 8, gy - 26, 26, gy - 44, 46, gy - 44, 62, gy - 24, 58, gy], '#b98a54', 6, 2); line(g, [26, gy - 42, 48, gy - 42], M(KN.red), 5); [[24, gy - 52], [36, gy - 56], [46, gy - 50]].forEach(function (c) { part(g, circ(c[0], c[1], 7), KN.gold, { sd: 2, ln: 1.6 }); });
  [[cx - 24, at ? 8 : 0], [cx + 30, 0]].forEach(function (L) { P2(g, [L[0] - 18, gy - L[1], L[0] - 16, gy - 20 - L[1], L[0] + 6, gy - 24 - L[1], L[0] + 24, gy - 12 - L[1], L[0] + 23, gy - L[1]], DD, 4, 1.8); });
  g.save(); g.translate(cx, gy - 30); g.rotate(at ? 0.08 : pose === 'hit' ? -0.09 : 0); g.translate(-cx, -(gy - 30));
  part(g, cap(cx - 48, gy - 88, cx - 62, gy - 52, 15), DD, { sd: 4, ln: 1.8 }); 
  PL(g, [cx - 58, gy - 96, cx - 76, gy - 40, cx - 60, gy - 46, cx - 54, gy - 24, cx - 34, gy - 36, cx + 34, gy - 36, cx + 56, gy - 24, cx + 60, gy - 46, cx + 78, gy - 40, cx + 58, gy - 96], '#8e2f3c', 7, 2.2);
  P2(g, [cx - 54, gy - 50, cx - 58, gy - 88, cx - 28, gy - 114, cx + 30, gy - 114, cx + 60, gy - 88, cx + 56, gy - 50, cx + 34, gy - 18, cx - 32, gy - 18], D, 11, 2.6, 2);
  part(g, circ(cx + 2, gy - 58, 31), DD, { sd: 4, hl: 2, ln: 2 }); part(g, circ(cx + 2, gy - 58, 24.6), '#6a4a14', { sd: 0, hl: 0, ln: 1.4 }); [[-13, 12], [0, 15], [13, 12], [-17, 1], [-6, 3], [7, 2], [17, 1], [-10, -8], [2, -9], [12, -8]].forEach(function (c) { part(g, circ(cx + 2 + c[0], gy - 58 + c[1], 7), '#ffd04e', { sd: 1.6, hl: 1.2, ln: 1.4 }); }); [[-11], [11]].forEach(function (x) { line(g, [cx + 2 + x[0], gy - 86, cx + 2 + x[0], gy - 30], M(DD), 5); });
  [[cx - 46, gy - 100], [cx + 48, gy - 100], [cx - 36, gy - 106], [cx + 38, gy - 106]].forEach(function (q) { dot(g, q[0], q[1], 2.6, M('#a998ff')); });
  // 머리
  g.save(); g.translate(cx + 6, gy - 118); g.rotate(at ? 0.08 : -0.02); P2(g, [-44, 2, -36, -28, 0, -38, 36, -28, 46, 0, 32, 24, 2, 30, -30, 24], DD, 7, 2.2, 2); [[-1], [1]].forEach(function (q) { PL(g, [q[0] * 36, -14, q[0] * 62, -22, q[0] * 54, 2, q[0] * 38, 6], DD, 3, 1.6); });
  P2(g, [-24, 0, -18, -14, 12, -18, 36, -12, 38, 8, 20, 22, -12, 20], '#0d0917', 0, 0, 1.4); at0(g, 8, 2, 0, 1.9, 0, function (g) { g.translate(-37.4, -27); K.duskEyes(g, { eye: '#f1ebff' }, pose === 'die' ? 'hit' : pose); }); PL(g, [-4, 12, 26, 11, 20, 18, 14, 14, 9, 19, 4, 14, 0, 18], '#f1ebff', 0, 0, 1);
  at0(g, -10, -34, -0.24, 1.0, 0, function (g) { PL(g, [-22, 8, -26, -20, -13, -8, 0, -26, 13, -8, 26, -20, 22, 8], KN.gold, 5, 2.2, 2); [[-26, -21], [0, -27], [26, -21]].forEach(function (q) { part(g, circ(q[0], q[1], 4.4), KN.red, { sd: 1.2, ln: 1.5 }); }); part(g, circ(0, -1, 4.6), '#6fd6e4', { sd: 1.2, ln: 1.5 }); }); line(g, [12, -40, 22, -48], '#f6f0e2', 1.8); PL(g, [20, -56, 34, -52, 31, -42, 17, -46], '#f6f0e2', 1.4, 0.8, 1.4); g.restore();      // 왕관에 달린 꼬리표: 빌린 거다
  var h = at ? [cx + 66, gy - 70] : ca ? [cx + 72, gy - 118] : [cx + 72, gy - 66]; at0(g, h[0], h[1], at ? 1.0 : ca ? -0.1 : 0.16, at ? 0.8 : 1, 0, function (g) { part(g, function (g) { g.moveTo(-5, 22); g.lineTo(5, 22); g.lineTo(13, -52); g.quadraticCurveTo(0, -66, -13, -52); g.closePath(); }, '#8a6242', { sd: 5, hl: 2, ln: 2 }); [[-6, -46], [5, -40], [-4, -28], [6, -52], [3, -18]].forEach(function (q) { PL(g, [q[0] - 4, q[1] + 3, q[0], q[1] - 6, q[0] + 4, q[1] + 3], KN.steel, 1.4, 1, 1.4); }); });
  part(g, cap(cx + 50, gy - 90, h[0], h[1], 14.6), D, { sd: 5, hl: 2, ln: 1.8 }); part(g, circ(h[0], h[1], 13), DD, { sd: 3.4, hl: 1.8, ln: 1.8 }); part(g, circ(cx - 62, gy - 48, 12), DD, { sd: 3, hl: 1.6, ln: 1.8 }); g.restore();
}, glow: function (g, W, H) { halo(g, W / 2, H - 80, 92, '#8a76ff', 0.34); }, lite: function (g, W, H, p) { halo(g, W / 2 + 2, H - (p === 'die' ? 44 : 65), p === 'cast' ? 54 : 36, '#ffc23e', p === 'cast' ? 0.66 : 0.44); } });

// 늪 임금 꾸룩: 울음주머니가 제 몸만 한 두꺼비. 연잎이 왕관이다
boss('pc_wetL', { g: 'lost', side: 10, up: 8, bust: [44, 6, 0.8], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 4, at = pose === 'atk', ca = pose === 'cast', A = '#6f9a58', B = '#e4dcae', big = ca ? 1.22 : at ? 0.8 : 1; sag(g, pose, cx, gy);
  g.save(); g.translate(cx, gy); g.rotate(at ? 0.06 : pose === 'hit' ? -0.07 : 0); g.translate(-cx, -gy);
  P2(g, [cx - 86, gy, cx - 92, gy - 30, cx - 72, gy - 60, cx - 44, gy - 52, cx - 36, gy - 10, cx - 46, gy + 2], S1(A), 7, 2.2, 2); 
  P2(g, [cx - 70, gy - 4, cx - 78, gy - 60, cx - 54, gy - 108, cx + 10, gy - 122, cx + 66, gy - 104, cx + 86, gy - 58, cx + 74, gy - 4, cx, gy + 2], A, 13, 2.8, 2.2);
  [[cx - 56, gy - 78, 7], [cx - 44, gy - 98, 5], [cx - 64, gy - 48, 5], [cx + 70, gy - 78, 5], [cx - 18, gy - 112, 5]].forEach(function (q) { part(g, circ(q[0], q[1], q[2]), '#8fb26a', { sd: 1.6, hl: 1.2, ln: 1.6 }); });
  [[cx - 24, gy - 116], [cx + 44, gy - 116]].forEach(function (e, i) { part(g, circ(e[0], e[1], 19), A, { sd: 4, hl: 2, ln: 2 }); if (pose === 'hit' || pose === 'die') { line(g, i ? [e[0] + 9, e[1] - 8, e[0] - 7, e[1], e[0] + 9, e[1] + 8] : [e[0] - 9, e[1] - 8, e[0] + 7, e[1], e[0] - 9, e[1] + 8], '#1c2418', 4); return; } part(g, circ(e[0] + 1, e[1], 13.4), '#ffd45a', { sd: 2, hl: 0, ln: 1.8 }); part(g, el(e[0] + 3, e[1] + 1, 8, 4.4), '#1c1418', { sd: 0, hl: 0, ln: 0.01 }); dot(g, e[0] - 2, e[1] - 5, 2.6, '#fff'); PL(g, i ? [e[0] - 17, e[1] - 6, e[0] + 17, e[1] - 14, e[0] + 12, e[1] - 20, e[0] - 12, e[1] - 18] : [e[0] - 17, e[1] - 14, e[0] + 17, e[1] - 6, e[0] + 12, e[1] - 18, e[0] - 12, e[1] - 20], S1(A), 1, 1, 1.6); });
  curve(g, cx - 58, gy - 72, cx + 12, gy - 54, cx + 80, gy - 74, IK(A), 4.4); [[cx + 4], [cx + 18]].forEach(function (x) { dot(g, x[0], gy - 88, 2.4, IK(A)); });
  at0(g, cx + 14, gy - 40, 0, big, 0, function (g) { part(g, circ(0, 0, 33), B, { sd: 7, hl: 2.4, ln: 2, gl: function (g) { E(g, -13, -16, 8, 4, -0.7); } }); [[-22, 8, -8, 16], [6, 18, 20, 9]].forEach(function (l) { line(g, l, css(S1(B)), 1.8); }); });
  [[cx - 48, 1], [cx + 70, 0]].forEach(function (L) { P2(g, [L[0] - 14, gy - 32, L[0] + 8, gy - 34, L[0] + 14, gy - 12, L[0] + 28, gy - 4, L[0] + 26, gy + 1, L[0] - 24, gy + 1, L[0] - 20, gy - 8], L[1] ? S1(A) : A, 4, 1.8); [[-14], [0], [14]].forEach(function (k) { dot(g, L[0] + 2 + k[0], gy - 3, 4, M('#b6cf86')); }); });
  at0(g, cx + 12, gy - 126, 0.05, 1, 0, function (g) { part(g, function (g) { g.moveTo(-28, 4); g.quadraticCurveTo(0, 14, 28, 4); g.quadraticCurveTo(34, -5, 24, -8); g.quadraticCurveTo(0, -2, -24, -8); g.quadraticCurveTo(-34, -5, -28, 4); g.closePath(); }, '#4f8f62', { sd: 3, hl: 1.8, ln: 1.8 }); [[-14, -0.5], [14, 0.5], [0, 0]].forEach(function (q) { at0(g, q[0] * 0.5, -2, q[1], 1, 0, function (g) { part(g, function (g) { g.moveTo(0, 2); g.quadraticCurveTo(-11, -10, 0, -25); g.quadraticCurveTo(11, -10, 0, 2); g.closePath(); }, '#f0a0c0', { sd: 2.6, hl: 1.6, ln: 1.6 }); }); }); part(g, circ(0, -2, 4.4), KN.gold, { sd: 1, ln: 1.4 }); });
  g.restore();
}, lite: function (g, W, H, p) { if (p === 'cast') halo(g, W / 2 + 10, H - 47, 52, '#e6f0a0', 0.4); } });

// 얼음 구렁이 시리: 굴 전체를 한 바퀴 두른 긴 얼음. 등마루가 서릿발이다
boss('pc_iceL', { g: 'lost', side: 6, up: 15, bust: [186, 16, 0.78], draw: function (g, W, H, pose) {
  var gy = H - 7, I = '#7fbfe0', V = '#e6f4fa', at = pose === 'atk', hx = at ? 246 : pose === 'hit' ? 212 : 230, hy = at ? 92 : pose === 'hit' ? 64 : 60, i, t; sag(g, pose, W / 2, gy);
  function body(X, Y, r, n) { var P = []; for (i = 0; i <= n; i++) { t = i / n; P.push([X(t), Y(t), r(t)]); }
    for (i = 1; i < n; i += 2) { var a = P[i], b = P[i + 1] || a, c = P[i - 1], dx = b[0] - c[0], dy = b[1] - c[1], L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L; if (ny > 0.2 && nx < 0.3) { nx = -nx; ny = -ny; } PL(g, [a[0] - dx / L * 9 + nx * a[2] * 0.7, a[1] - dy / L * 9 + ny * a[2] * 0.7, a[0] + nx * (a[2] + 17), a[1] + ny * (a[2] + 17), a[0] + dx / L * 9 + nx * a[2] * 0.7, a[1] + dy / L * 9 + ny * a[2] * 0.7], '#c6ecf8', 2, 1.4, 1.6); }
    g.lineCap = 'round'; g.lineJoin = 'round'; function ln(k, col, ox, oy) { for (i = 0; i < n; i++) { g.beginPath(); g.moveTo(P[i][0] + ox, P[i][1] + oy); g.lineTo(P[i + 1][0] + ox, P[i + 1][1] + oy); g.lineWidth = (P[i][2] + P[i + 1][2]) * k; g.strokeStyle = col; g.stroke(); } } ln(1.09, IK(I), 0, 0); ln(1, css(S1(I)), 0, 0); ln(0.8, M(I), -2, -3); for (i = 1; i < n; i += 1) { var q = P[i], w = P[i + 1], e2 = Math.atan2(w[1] - q[1], w[0] - q[0]); at0(g, q[0], q[1], e2, 1, 0, function (g) { curve(g, 0, -q[2] * 0.6, 6, 0, 0, q[2] * 0.7, css(S1(I)), 1.6); }); } }
  body(function (t) { return 14 + t * 130; }, function (t) { return gy - 16 - Math.sin(t * 3.14) * 66; }, function (t) { return 7 + t * 14; }, 14);
  body(function (t) { return 60 + t * 150; }, function (t) { return gy - 20 - Math.sin(t * 3.14) * 24; }, function () { return 20; }, 12);
  body(function (t) { return (1 - t) * (1 - t) * 214 + 2 * t * (1 - t) * 132 + t * t * hx; }, function (t) { return (1 - t) * (1 - t) * (gy - 20) + 2 * t * (1 - t) * 70 + t * t * hy; }, function () { return 22; }, 12);
  g.save(); g.translate(hx, hy); g.rotate(at ? 0.3 : pose === 'hit' ? -0.24 : 0);
  [[-22, -16, -46, -34, -20, -30], [-26, -2, -54, -8, -28, -16], [-22, 12, -46, 18, -28, 0]].forEach(function (q) { PL(g, q, '#c6ecf8', 2, 1.4, 1.7); });
  if (at || pose === 'cast') { PL(g, [-10, 12, 44, 20, 40, 34, 4, 34, -16, 24], '#b8dcec', 4, 1.6, 1.8); PL(g, [0, 10, 46, 12, 38, 26, 4, 24], '#3a4a7a', 0, 0, 1.6); } else P2(g, [-12, 14, 10, 24, 40, 22, 52, 12, 30, 8], '#b8dcec', 3, 1.6, 1.8);
  P2(g, [-30, 0, -26, -22, -4, -32, 24, -24, 50, -10, 60, 4, 50, 15, 20, 14, -20, 20], I, 7, 2.4, 2, function (g) { E(g, -6, -22, 9, 3, -0.3); }); PL(g, [-4, -30, 6, -56, 14, -26], '#c6ecf8', 2, 1.4, 1.7); PL(g, [10, -28, 26, -46, 28, -20], '#c6ecf8', 2, 1.4, 1.7); [[20, 12], [40, 12]].forEach(function (x) { PL(g, [x[0] - 4, x[1], x[0] + 5, x[1], x[0] + 1, x[1] + 12], V, 1, 0, 1.3); }); dot(g, 51, 0, 2.2, IK(I));
  if (pose === 'hit' || pose === 'die') line(g, [10, -14, 22, -7, 10, 0], '#1b3a60', 3.6); else { part(g, circ(16, -7, 8.4), '#eafcff', { sd: 1.4, hl: 0, ln: 1.8 }); part(g, el(18, -6.4, 2.6, 6), '#1b3a60', { flat: 1, ln: 0 }); dot(g, 14, -10, 1.8, '#fff'); line(g, [4, -19, 27, -13], IK(I), 4); } g.restore();
}, lite: function (g, W, H, p) { if (p === 'die') return; var y = p === 'atk' ? 112 : 78; if (p === 'cast' || p === 'atk') { halo(g, W - 14, y, 42, '#d6f4ff', 0.7); shine(g, W - 24, y - 26, 6, '#fff'); shine(g, W - 40, y + 26, 5, '#fff'); } shine(g, 60, 60, 5, '#eafcff'); shine(g, 128, 96, 4, '#eafcff'); } });

// 쇳물 거인 부글: 머리가 끓는 도가니다. 쇳물이 넘쳐 몸이 되었다. 한 손에 큰 망치
boss('pc_lavaL', { g: 'lost', side: 11, up: 17, bust: [48, 12, 0.76], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 4, at = pose === 'atk', ca = pose === 'cast', L = '#ef6a2a', Y = '#ffd45a', IR = '#4e5160'; sag(g, pose, cx, gy);
  P2(g, [cx - 78, gy + 1, cx - 70, gy - 12, cx - 30, gy - 18, cx + 36, gy - 17, cx + 74, gy - 10, cx + 82, gy + 1], '#c84a1e', 4, 2);
  [[cx - 28, at ? 7 : 0], [cx + 30, 0]].forEach(function (q) { P2(g, [q[0] - 22, gy - 2 - q[1], q[0] - 17, gy - 34, q[0] + 17, gy - 34, q[0] + 25, gy - 2 - q[1]], L, 5, 2); });
  g.save(); g.translate(cx, gy - 26); g.rotate(at ? 0.08 : pose === 'hit' ? -0.09 : 0); g.translate(-cx, -(gy - 26));
  var l = ca ? [cx - 78, gy - 112] : [cx - 72, gy - 42]; part(g, cap(cx - 44, gy - 82, l[0], l[1], 15), '#d4541f', { sd: 5, hl: 2, ln: 1.8 }); P2(g, [l[0] - 18, l[1], l[0] - 10, l[1] - 17, l[0] + 11, l[1] - 15, l[0] + 17, l[1] + 3, l[0] + 4, l[1] + 16, l[0] - 12, l[1] + 13], '#d4541f', 5, 2);
  P2(g, [cx - 50, gy - 40, cx - 58, gy - 82, cx - 34, gy - 106, cx + 36, gy - 106, cx + 60, gy - 82, cx + 52, gy - 40, cx + 28, gy - 20, cx - 28, gy - 20], L, 11, 3, 2.2);
  P2(g, [cx - 30, gy - 46, cx - 26, gy - 72, cx + 2, gy - 82, cx + 30, gy - 70, cx + 32, gy - 46, cx + 4, gy - 34], Y, 0, 0, 0.01); P2(g, [cx - 14, gy - 50, cx - 10, gy - 64, cx + 6, gy - 68, cx + 18, gy - 58, cx + 14, gy - 46], '#fff3c0', 0, 0, 0.01);
  [[gy - 88, 55], [gy - 38, 49]].forEach(function (b) { curve(g, cx - b[1], b[0], cx, b[0] + 14, cx + b[1], b[0], IK(IR), 13); curve(g, cx - b[1], b[0], cx, b[0] + 14, cx + b[1], b[0], M(IR), 9); for (var i = -3; i < 4; i++) dot(g, cx + i * 14, b[0] + 7 - Math.abs(i) * 1.4, 2.2, M(KN.steel)); });
  // 도가니 머리
  g.save(); g.translate(cx + 6, gy - 126); g.rotate(at ? 0.12 : pose === 'hit' ? -0.12 : -0.03);
  [[-26, -4], [-8, 0], [12, -2], [28, -5]].forEach(function (q, i) { at0(g, q[0], q[1] - 32, 0, i % 2 ? 2 : 1.6, 0, function (g) { flame(g, 0, 0, ca ? 1.25 : 1); }); });
  [[-1], [1]].forEach(function (q) { g.beginPath(); g.arc(q[0] * 42, -12, 10, 0, 6.3); g.lineWidth = 9; g.strokeStyle = IK(IR); g.stroke(); g.lineWidth = 5.4; g.strokeStyle = M('#7a7e90'); g.stroke(); });
  part(g, function (g) { g.moveTo(-42, -28); g.lineTo(-34, 16); g.quadraticCurveTo(-28, 30, 0, 31); g.quadraticCurveTo(28, 30, 35, 16); g.lineTo(43, -28); g.closePath(); }, IR, { sd: 8, hl: 2.4, ln: 2.2, gl: function (g) { E(g, -30, -6, 3, 9, -0.15); } });
  part(g, function (g) { g.moveTo(-46, -34); g.lineTo(47, -34); g.lineTo(44, -22); g.quadraticCurveTo(40, -8, 35, -19); g.quadraticCurveTo(30, -24, 25, -14); g.quadraticCurveTo(21, 0, 15, -16); g.quadraticCurveTo(0, -24, -12, -18); g.quadraticCurveTo(-18, -4, -24, -17); g.quadraticCurveTo(-32, -24, -43, -22); g.closePath(); }, L, { sd: 3, hl: 2, ln: 1.8 }); line(g, [-40, -30, 40, -30], M(Y), 3.4);
  if (pose === 'hit' || pose === 'die') gEyes(g, pose, -10, 0, 30, 8, { x: M(Y) }); else [[-10, -1], [21, 1]].forEach(function (e) { PL(g, e[1] < 0 ? [e[0] - 11, -8, e[0] + 10, -1, e[0] + 7, 9, e[0] - 8, 8] : [e[0] - 10, -1, e[0] + 11, -8, e[0] + 8, 8, e[0] - 7, 9], '#ffb23a', 0, 0, 2); dot(g, e[0], 3, 3.6, '#fff6cc'); });
  PL(g, [-10, 15, 26, 14, 22, at || ca ? 26 : 20, 14, 18, 8, at || ca ? 27 : 21, 2, 18, -4, at || ca ? 26 : 20], '#ffb23a', 0, 0, 1.8); g.restore();
  var h = at ? [cx + 72, gy - 72] : ca ? [cx + 78, gy - 104] : [cx + 76, gy - 50]; at0(g, h[0], h[1], at ? 0.85 : ca ? -0.12 : 0.1, at ? 0.78 : 0.96, 0, function (g) { line(g, [0, 34, 0, -52], IK(KN.wood), 12); line(g, [0, 34, 0, -52], M(KN.wood), 8); PL(g, [-26, -74, 20, -74, 27, -66, 27, -52, 20, -44, -26, -44], KN.steelD, 6, 2.4, 2); PL(g, [-26, -74, -18, -74, -18, -44, -26, -44], '#ff9a3a', 2, 1.4, 1.8); part(g, function (g) { RR(g, -8, -77, 16, 36, 3); }, IR, { sd: 3, ln: 1.8 }); });
  part(g, cap(cx + 48, gy - 82, h[0], h[1], 15.6), L, { sd: 5, hl: 2, ln: 1.8 }); part(g, circ(h[0], h[1], 15), L, { sd: 4, hl: 2, ln: 1.8 }); [[-5], [4]].forEach(function (k) { line(g, [h[0] + 2, h[1] + k[0], h[0] + 12, h[1] + k[0] - 1], css(S2(L)), 2); }); g.restore();
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 80, 98, '#ff7a2e', p === 'cast' ? 0.6 : 0.34); }, lite: function (g, W, H, p) { var y = p === 'die' ? 48 : 66; halo(g, W / 2, H - y, p === 'cast' ? 66 : 42, '#ffd45a', 0.4); if (p !== 'die') halo(g, W / 2 + 2, H - 168, p === 'cast' ? 48 : 30, '#ffb43a', 0.45); } });

// 관 임금 잠꼬대: 오 분만 더 잔다던 임금. 선 채로 잔다. 손에 쥔 것은 울리지 못한 자명종
boss('pc_tombL', { g: 'lost', side: 14, up: 16, bust: [28, 16, 0.76], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 3, at = pose === 'atk', ca = pose === 'cast', ST = '#a99c86', PJ = '#5b78a8', BD2 = '#e3d8bd'; sag(g, pose, cx, gy);
  g.save(); g.translate(cx, gy); g.rotate(at ? 0.06 : pose === 'hit' ? -0.06 : 0); g.translate(-cx, -gy);
  // 돌관: 어깨가 넓고 발이 좁다
  PL(g, [cx - 38, gy, cx - 60, gy - 104, cx - 40, gy - 166, cx + 42, gy - 166, cx + 62, gy - 104, cx + 40, gy], ST, 9, 2.6, 2.2); PL(g, [cx - 30, gy - 8, cx - 49, gy - 104, cx - 33, gy - 156, cx + 35, gy - 156, cx + 51, gy - 104, cx + 32, gy - 8], '#2c2636', 0, 0, 2); [[cx - 47, gy - 66], [cx + 48, gy - 66], [cx - 40, gy - 26], [cx + 41, gy - 26]].forEach(function (q) { PL(g, [q[0] - 4, q[1], q[0], q[1] - 6, q[0] + 4, q[1], q[0], q[1] + 6], KN.gold, 1.2, 1, 1.4); });
  P2(g, [cx - 42, gy - 106, cx - 44, gy - 146, cx - 26, gy - 158, cx + 30, gy - 158, cx + 46, gy - 146, cx + 44, gy - 106, cx, gy - 98], '#f4eedd', 6, 2, 1.8); [[cx - 40, gy - 152, cx - 46, gy - 160], [cx + 42, gy - 152, cx + 50, gy - 160]].forEach(function (l) { line(g, l, M(KN.gold), 4); });
  // 잠옷과 이불
  P2(g, [cx - 38, gy - 20, cx - 42, gy - 76, cx - 22, gy - 96, cx + 24, gy - 96, cx + 44, gy - 76, cx + 40, gy - 20, cx, gy - 10], PJ, 8, 2.2, 2); [[-20, -78], [8, -84], [28, -70], [-4, -64]].forEach(function (q) { shine(g, cx + q[0], gy + q[1], 5, '#ffe08a'); });
  P2(g, [cx - 40, gy - 14, cx - 44, gy - 50, cx - 20, gy - 58, cx + 6, gy - 50, cx + 30, gy - 58, cx + 45, gy - 48, cx + 41, gy - 14, cx, gy - 4], '#a8545a', 6, 2.2, 2); [[-28, -52, -26, -14], [0, -46, 0, -8], [28, -52, 26, -14]].forEach(function (l) { line(g, [cx + l[0], gy + l[1], cx + l[2], gy + l[3]], css(S1('#a8545a')), 2.2); }); PL(g, [cx - 43, gy - 48, cx - 20, gy - 57, cx + 6, gy - 49, cx + 30, gy - 57, cx + 45, gy - 47, cx + 44, gy - 39, cx + 30, gy - 47, cx + 6, gy - 39, cx - 20, gy - 47, cx - 43, gy - 40], '#f4eedd', 2, 1.4, 1.6);
  // 머리: 붕대 감은 둥근 얼굴, 잠결에 기운 왕관
  g.save(); g.translate(cx + 2, gy - 120); g.rotate(at ? 0 : 0.12); P2(g, [-34, 0, -28, -26, 0, -34, 28, -26, 35, 0, 26, 24, 0, 30, -26, 24], BD2, 7, 2.2, 2); [[-30, -14, 30, -20], [-33, 12, 32, 18]].forEach(function (l) { curve(g, l[0], l[1], 0, l[1] + 9, l[2], l[3], css(S1(BD2)), 2.2); });
  if (at || ca) { gEyes(g, '', -6, -1, 25, 7.4, { k: '#2c2636', c: '#ffe9a8', mad: 1, b: '#2c2636' }); part(g, el(8, 17, 8, 6), '#6a2f38', { sd: 0, hl: 0, ln: 1.8 }); } else if (pose === 'hit' || pose === 'die') gEyes(g, pose, -6, 0, 25, 7, { x: '#2c2636' }); else { [[-6], [19]].forEach(function (e) { g.beginPath(); g.arc(e[0], -3, 7.4, 0.35, 2.8); g.lineWidth = 3.4; g.lineCap = 'round'; g.strokeStyle = '#2c2636'; g.stroke(); }); part(g, el(8, 16, 5, 4), '#6a2f38', { sd: 0, hl: 0, ln: 1.6 }); tear(g, 14, 21, 1.8); }
  blush(g, -17, 9, 5); blush(g, 27, 8, 4); at0(g, 5, -32, 0.1, 1, 0, function (g) { PL(g, [-24, 8, -27, -16, -13, -6, 0, -22, 13, -6, 27, -16, 24, 8], KN.gold, 5, 2.2, 2); [[-27, -17], [0, -23], [27, -17]].forEach(function (q) { part(g, circ(q[0], q[1], 4), '#8f7dd0', { sd: 1.2, ln: 1.5 }); }); }); g.restore();
  // 팔: 자명종
  var h = at ? [cx + 66, gy - 84] : ca ? [cx + 60, gy - 134] : [cx + 56, gy - 70]; part(g, cap(cx + 34, gy - 84, h[0], h[1], 11), PJ, { sd: 4, hl: 1.8, ln: 1.8 }); at0(g, h[0] + 2, h[1] - 17, at ? 0.3 : 0, 1, 0, function (g) { [[-9, -0.5], [9, 0.5]].forEach(function (q) { at0(g, q[0], -14, q[1], 1, 0, function (g) { part(g, function (g) { g.arc(0, 0, 7.4, 3.14, 6.28); g.closePath(); }, KN.red, { sd: 1.6, ln: 1.6 }); }); }); line(g, [-9, 12, -13, 18], IK(KN.gold), 4); line(g, [9, 12, 13, 18], IK(KN.gold), 4); dial(g, 0, 0, 15.6, KN.red, 0.2, 5.8); }); part(g, circ(h[0], h[1], 8.6), BD2, { sd: 2.4, hl: 1.4, ln: 1.7 });
  part(g, cap(cx - 34, gy - 82, cx - 44, gy - 52, 11), S1(PJ), { sd: 4, hl: 1.6, ln: 1.8 }); part(g, circ(cx - 44, gy - 48, 8.4), S1(BD2), { sd: 2.4, ln: 1.7 }); g.restore();
}, lite: function (g, W, H, p) { if (p === '') { var x = W / 2 + 14, y = H - 118; g.beginPath(); g.arc(x + 12, y + 6, 11, 0, 6.3); g.fillStyle = 'rgba(190,226,250,.5)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(235,248,255,.95)'; g.stroke(); dot(g, x + 8, y + 2, 2.6, '#fff'); } if (p === 'cast') halo(g, W / 2 + 58, H - 158, 40, '#ffe08a', 0.6); } });

// 천 개의 눈: 떠다니는 수정 덩이. 보석인 줄 알고 만지면 눈을 뜬다
boss('pc_gemL', { g: 'lost', side: 10, up: 17, bust: [36, 52, 0.72], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, cy = pose === 'die' ? gy - 58 : gy - 92, at = pose === 'atk', ca = pose === 'cast', RK = '#5d6276', C = ['#6fd6e4', '#b48cf0', '#f08cc0', '#ffd06a'], i, e = ca ? 7 : 0, sh = pose === 'hit' || pose === 'die';
  g.save(); g.translate(cx, cy); g.rotate(at ? 0.12 : pose === 'hit' ? -0.12 : 0); 
  [[-1.62, 44, 12, 1], [-1.15, 52, 14, 0], [-0.62, 56, 15, 2], [-0.1, 54, 16, 1], [0.42, 56, 15, 0], [0.92, 52, 14, 3], [1.42, 46, 13, 2], [1.95, 42, 12, 0], [2.5, 40, 12, 1], [3.05, 40, 12, 3], [3.6, 40, 12, 2], [4.15, 42, 12, 0]].forEach(function (q) { at0(g, 0, 0, q[0], 1, 0, function (g) { gem(g, 0, -34, 0, q[1] * 0.86 + e, q[2], C[q[3]]); if (q[2] > 12) { var y = -58 - e * 0.5; if (sh) line(g, [-5, y, 5, y], '#2a1c38', 2.4); else { part(g, el(0, y, 6.4, 7), '#fffaf0', { sd: 1, hl: 0, ln: 1.8 }); dot(g, Math.sin(1.5 - q[0]) * 2.4, y - Math.cos(1.5 - q[0]) * 2.4, 3, '#2a1c38'); } } }); });
  PL(g, [-46, -8, -38, -34, -12, -46, 20, -44, 42, -26, 48, 4, 36, 32, 8, 46, -24, 40, -44, 18], RK, 10, 2.6, 2.2); PL(g, [-36, -28, -12, -42, 4, -38, -22, -22], lt(m(RK), 0.24), 0, 0, 1.2);
  if (sh) { line(g, pose === 'die' ? [-22, 0, 2, 9, 28, 0] : [-20, -14, 14, 0, -20, 14], '#1c1428', 7); }
  else { part(g, function (g) { g.moveTo(-36, 0); g.quadraticCurveTo(2, at || ca ? -42 : -34, 40, 0); g.quadraticCurveTo(2, at || ca ? 38 : 28, -36, 0); g.closePath(); }, '#fff6e6', { sd: 5, hl: 0, ln: 2.6 }); part(g, circ(6, -1, 17), '#8f5ae0', { sd: 4, hl: 0, ln: 2 }); part(g, el(8, -1, 5, 12), '#1c1428', { flat: 1, ln: 0 }); dot(g, 0, -9, 4.4, '#fff'); [[-26, -13, -34, -22], [-8, -21, -12, -32], [14, -21, 18, -32], [30, -12, 39, -20]].forEach(function (l) { line(g, l, '#1c1428', 3.4); }); [[-30, 3, -20, 4], [-28, -2, -20, -1]].forEach(function (l) { line(g, l, M(KN.red), 1.6); }); }
  [[-26, 27], [22, 32], [-32, -20]].forEach(function (q) { if (sh) line(g, [q[0] - 5, q[1], q[0] + 5, q[1]], '#1c1428', 2.6); else { part(g, el(q[0], q[1], 6.4, 5), '#fff6e6', { sd: 0.8, hl: 0, ln: 1.8 }); dot(g, q[0] + 1.4, q[1], 2.6, '#1c1428'); } }); g.restore();
  if (pose !== 'die') [[34, gy - 18, 7, 0], [W - 40, gy - 26, 8, 2], [cx + 6, gy - 8, 6, 1]].forEach(function (q) { at0(g, q[0], q[1], 0.4, 1, 0, function (g) { gem(g, 0, 8, 0, 18, q[2], C[q[3]]); }); });
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 98, 100, '#a884ff', p === 'cast' ? 0.62 : 0.4); }, lite: function (g, W, H, p) { if (p === 'die') return; halo(g, W / 2 + 8, H - 100, p === 'cast' ? 46 : 24, '#d8b8ff', 0.4); [[40, 40], [W - 44, 34], [W - 28, 120]].forEach(function (q) { shine(g, q[0], q[1], 6, '#fff'); }); } });

// 파리 어미 윙윙: 알 바구니를 안은 통통한 파리. 머릿수건을 두르고 새끼 걱정뿐이다
boss('pc_rotL', { g: 'lost', side: 12, up: 17, bust: [58, 34, 0.72], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 6, up = pose === 'die' ? 0 : 14, at = pose === 'atk', ca = pose === 'cast', B = '#4d6456', Eg = '#efe6c4'; sag(g, pose, cx, gy); g.translate(0, -up);
  g.save(); g.translate(cx, gy - 70); g.rotate(at ? 0.1 : pose === 'hit' ? -0.1 : 0); g.translate(-cx, -(gy - 70));
  [[-0.5, 1], [-1.05, 0.86], [0.42, 1], [0.92, 0.84]].forEach(function (q, i) { at0(g, cx + (i < 2 ? -18 : 14), gy - 92, q[0] + (at ? 0.18 : 0), q[1], 0, function (g) { part(g, function (g) { g.moveTo(0, 0); g.bezierCurveTo(-34, -26, -30, -80, 2, -82); g.bezierCurveTo(30, -78, 28, -28, 0, 0); g.closePath(); }, '#b9d6d8', { sd: 5, hl: 2.4, ln: 2 }); line(g, [0, -6, -4, -70], M('#7f9ea4'), 1.8); line(g, [0, -26, 14, -58], M('#7f9ea4'), 1.6); line(g, [-1, -34, -17, -58], M('#7f9ea4'), 1.6); }); });
  // 배: 줄무늬와 비치는 알
  P2(g, [cx - 62, gy - 34, cx - 58, gy - 70, cx - 26, gy - 88, cx + 12, gy - 76, cx + 22, gy - 40, cx - 2, gy - 8, cx - 40, gy - 6], B, 9, 2.6, 2.2); [[cx - 50, gy - 72, cx - 20, gy - 52, cx + 14, gy - 66], [cx - 60, gy - 48, cx - 20, gy - 24, cx + 20, gy - 40]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(S2(B)), 5); }); [[-42, -36, 7], [-26, -26, 8], [-34, -52, 6], [-10, -32, 6]].forEach(function (q) { part(g, el(cx + q[0], gy + q[1], q[2], q[2] * 0.76, -0.4), Eg, { sd: 1.6, hl: 1.2, ln: 1.4 }); });
  P2(g, [cx - 14, gy - 92, cx + 8, gy - 108, cx + 40, gy - 102, cx + 46, gy - 70, cx + 20, gy - 52, cx - 8, gy - 62], '#5d7664', 7, 2.2, 2); [[-2, -94], [12, -100], [26, -100]].forEach(function (q) { line(g, [cx + q[0], gy + q[1], cx + q[0] - 3, gy + q[1] - 9], IK(B), 2.4); });
  // 다리 셋
  [[cx + 2, gy - 58, cx - 4, gy - 38, cx + 6, gy - 16], [cx - 22, gy - 14, cx - 30, gy - 2, cx - 22, gy + 8]].forEach(function (q) { line(g, q, IK(B), 7); line(g, q, M('#5d7664'), 3.6); });
  // 머리
  g.save(); g.translate(cx + 48, gy - 98); g.rotate(at ? 0.12 : 0); P2(g, [-30, 2, -24, -24, 4, -31, 30, -22, 34, 2, 24, 22, 0, 28, -22, 20], '#6d8a72', 7, 2.2, 2);
  [[-10, -4, 16], [20, -4, 14]].forEach(function (e, i) { part(g, el(e[0], e[1], e[2], e[2] * 1.12), '#b8433e', { sd: 4, hl: 2, ln: 2.2 }); [[-6, -4], [0, -8], [4, -1], [-3, 5], [5, 8]].forEach(function (d) { dot(g, e[0] + d[0], e[1] + d[1], 2, css(lt(m('#b8433e'), 0.24))); }); if (pose === 'hit' || pose === 'die') line(g, i ? [e[0] + 7, e[1] - 7, e[0] - 5, e[1], e[0] + 7, e[1] + 7] : [e[0] - 7, e[1] - 7, e[0] + 5, e[1], e[0] - 7, e[1] + 7], '#2a1014', 4); else { dot(g, e[0] + 4, e[1] + 2, 5.4, '#2a1014'); dot(g, e[0] + 2, e[1] - 1, 2.2, '#fff'); [[-1, -14], [5, -13]].forEach(function (d) { line(g, [e[0] + d[0] * 1.4 + (i ? 0 : -2), e[1] + d[1], e[0] + d[0] * 2 + (i ? 1 : -4), e[1] + d[1] - 6], '#1c1418', 2.4); }); } });
  curve(g, 4, 18, 10, 22, 16, 17, '#2a1014', 2.6); PL(g, [8, 22, 14, 21, 12, 32], '#3a4a3e', 1, 0, 1.4);
  part(g, function (g) { g.moveTo(-31, -10); g.quadraticCurveTo(-30, -40, 4, -42); g.quadraticCurveTo(34, -40, 35, -12); g.quadraticCurveTo(2, -30, -31, -10); g.closePath(); }, '#e0a0a8', { sd: 5, hl: 2, ln: 2 }); [[-14, -28], [2, -35], [18, -30], [26, -20], [-22, -18]].forEach(function (q) { dot(g, q[0], q[1], 2.6, M(KN.w)); }); PL(g, [-28, -6, -44, -2, -40, 8, -28, 2], '#e0a0a8', 2, 1.4, 1.8); PL(g, [-28, 0, -36, 16, -26, 16, -24, 4], '#e0a0a8', 2, 1.4, 1.8); g.restore();
  // 알 바구니
  var h = at ? [cx + 72, gy - 44] : ca ? [cx + 60, gy - 56] : [cx + 56, gy - 38]; line(g, [cx + 34, gy - 72, h[0] - 14, h[1] - 14], IK(B), 7); line(g, [cx + 34, gy - 72, h[0] - 14, h[1] - 14], M('#5d7664'), 3.6); g.beginPath(); g.arc(h[0], h[1] - 2, 22, 3.3, 6.1); g.lineWidth = 7; g.strokeStyle = IK('#a8763e'); g.stroke(); g.lineWidth = 3.8; g.strokeStyle = M('#c8904e'); g.stroke(); [[-13, -4], [0, -8], [13, -4], [-6, -13], [8, -13]].forEach(function (q, i) { part(g, el(h[0] + q[0], h[1] + q[1], 8.6, 7.4), Eg, { sd: 2, hl: 1.4, ln: 1.6 }); if (i === 1) { dot(g, h[0] - 2, h[1] - 9, 1.3, '#2a1014'); dot(g, h[0] + 3, h[1] - 9, 1.3, '#2a1014'); } }); PL(g, [h[0] - 24, h[1] - 3, h[0] + 24, h[1] - 3, h[0] + 17, h[1] + 21, h[0] - 17, h[1] + 21], '#b98246', 5, 2, 2); [[4], [12]].forEach(function (y) { line(g, [h[0] - 20, h[1] + y[0], h[0] + 20, h[1] + y[0]], css(S2('#b98246')), 2); }); g.restore();
}, lite: function (g, W, H, p) { if (p === 'die') return; [[20, 60], [W - 24, 34], [34, 24], [W - 14, 100]].forEach(function (q, i) { dot(g, q[0], q[1], 3, '#1c1418'); [[-1], [1]].forEach(function (s) { g.beginPath(); E(g, q[0] + s[0] * 3.4, q[1] - 3, 3, 1.7, s[0] * 0.6); g.fillStyle = 'rgba(220,240,244,.85)'; g.fill(); }); }); if (p === 'cast') halo(g, W / 2 + 52, H - 80, 56, '#c6e07a', 0.6); } });

// 굴 용 아가리: 굴인 줄 알았던 것이 입을 벌린다. 종유석이 이빨이고, 누가 걸어 둔 등불이 아직 혀 위에 있다
boss('pc_bloodL', { g: 'lost', side: 6, up: 15, bust: [96, 10, 0.62], draw: function (g, W, H, pose) {
  var gy = H - 7, A = '#8c3a40', B = '#6a2a34', TH = '#efe2c6', at = pose === 'atk', op = at || pose === 'cast' ? 1 : pose === 'hit' ? 0.3 : pose === 'die' ? 0 : 0.66, cx = 176, i; 
  function sp(x, y, h, w, r) { at0(g, x, y, r || 0, 1, 0, function (g) { PL(g, [-w, 6, -w * 0.3, -h, w, 6], '#b98a6a', w * 0.5, 1.8, 1.8); }); }
  // 꼬리와 등: 산등성이처럼 이어진다
  part(g, function (g) { g.moveTo(8, gy - 52); g.quadraticCurveTo(0, gy - 20, 24, gy); g.lineTo(130, gy); g.lineTo(130, gy - 96); g.quadraticCurveTo(92, gy - 92, 70, gy - 62); g.quadraticCurveTo(48, gy - 34, 34, gy - 40); g.quadraticCurveTo(22, gy - 46, 24, gy - 62); g.closePath(); }, B, { sd: 9, hl: 2.4, ln: 2.2 }); PL(g, [16, gy - 54, 4, gy - 76, 24, gy - 86, 34, gy - 62], '#b98a6a', 4, 2, 2); [[52, gy - 48, 15, 7, -0.6], [72, gy - 68, 19, 8, -0.5], [94, gy - 88, 23, 9, -0.35]].forEach(function (q) { sp(q[0], q[1], q[2], q[3], q[4]); });
  P2(g, [82, gy + 1, 80, gy - 22, 100, gy - 32, 122, gy - 22, 128, gy + 1], A, 5, 2, 2); [[88], [101], [114]].forEach(function (x) { PL(g, [x[0] - 5, gy - 7, x[0] + 5, gy - 7, x[0] + 5, gy + 3, x[0] - 3, gy + 3], TH, 1.4, 1, 1.5); });
  // 큰 머리: 위턱이 굴의 천장
  var ty = gy - 96 - op * 26, by = gy - 34; [[128, ty - 6, 28, 11, -0.4], [158, ty - 24, 34, 12, -0.18], [192, ty - 30, 34, 12, 0.02], [226, ty - 22, 26, 10, 0.24]].forEach(function (q) { sp(q[0], q[1], q[2], q[3], q[4]); });
  part(g, function (g) { g.moveTo(112, gy); g.quadraticCurveTo(96, ty + 40, 120, ty + 4); g.quadraticCurveTo(146, ty - 28, 200, ty - 28); g.quadraticCurveTo(262, ty - 24, 288, ty + 22); g.quadraticCurveTo(294, ty + 40, 282, ty + 44); g.lineTo(280, gy); g.closePath(); }, A, { sd: 11, hl: 3, ln: 2.4 });
  // 목구멍
  part(g, function (g) { g.moveTo(140, gy - 10); g.quadraticCurveTo(124, ty + 46, 160, ty + 26); g.quadraticCurveTo(210, ty + 14, 282, ty + 44); g.lineTo(284, gy - 14); g.quadraticCurveTo(210, gy + 4, 140, gy - 10); g.closePath(); }, '#2a0e18', { sd: 0, hl: 0, ln: 2 }); 
  if (op > 0.2) { part(g, function (g) { g.moveTo(158, gy - 8); g.quadraticCurveTo(156, gy - 44, 184, gy - 58 - op * 8); g.quadraticCurveTo(214, gy - 62 - op * 8, 224, gy - 44); g.quadraticCurveTo(244, gy - 30, 280, gy - 26); g.lineTo(280, gy - 6); g.closePath(); }, '#c8545a', { sd: 6, hl: 2, ln: 2 }); curve(g, 176, gy - 36, 210, gy - 40, 262, gy - 20, css(S1('#c8545a')), 2.6); [[196, gy - 28], [226, gy - 23], [252, gy - 18]].forEach(function (q) { part(g, el(q[0], q[1], 7, 2.8, 0.2), '#a08a72', { sd: 1, ln: 1.4 }); }); lampP(g, 178, ty + 48 + (1 - op) * 4, 1.05, 1); line(g, [178, ty + 24, 178, ty + 34], '#1c1418', 2.4); }      // 혀는 길처럼 나 있고 천장에 등불이 걸렸다
  [[156, 20, 8], [184, 26, 9], [212, 22, 8], [240, 28, 9], [268, 24, 8]].forEach(function (q, k) { var y = ty + [24, 21, 22, 28, 38][k]; PL(g, [q[0] - q[2], y - 4, q[0] + q[2], y - 1, q[0] + 1, y + q[1] * (0.55 + op * 0.45)], TH, 3, 1.6, 1.8); });
  part(g, function (g) { g.moveTo(112, gy); g.quadraticCurveTo(116, gy - 24, 140, gy - 20); g.quadraticCurveTo(210, gy - 10, 278, gy - 22); g.quadraticCurveTo(298, gy - 22, 294, gy); g.closePath(); }, A, { sd: 5, hl: 2.4, ln: 2.2 }); [[150, 18, 7], [176, 22, 8], [206, 17, 7], [236, 23, 8], [264, 19, 7]].forEach(function (q) { PL(g, [q[0] - q[2], gy - 13, q[0] + q[2], gy - 13, q[0], gy - 13 - q[1] * (0.6 + op * 0.4)], TH, 3, 1.6, 1.8); });
  // 눈과 콧구멍
  part(g, el(272, ty + 16, 5.6, 4, 0.5), '#2a0e18', { sd: 0, hl: 0, ln: 1.4 }); [[178, ty - 6, 11], [222, ty - 6, 10]].forEach(function (e, i) { if (pose === 'hit' || pose === 'die') { line(g, i ? [e[0] + 9, e[1] - 7, e[0] - 6, e[1], e[0] + 9, e[1] + 7] : [e[0] - 9, e[1] - 7, e[0] + 6, e[1], e[0] - 9, e[1] + 7], '#2a0e18', 4.6); return; } part(g, circ(e[0], e[1], e[2]), '#ffc94a', { sd: 2, hl: 0, ln: 2.4 }); part(g, el(e[0] + 2, e[1], 3, 7.6), '#2a0e18', { flat: 1, ln: 0 }); dot(g, e[0] - 2, e[1] - 4, 2, '#fff'); line(g, i ? [e[0] - 12, e[1] - 9, e[0] + 14, e[1] - 17] : [e[0] - 14, e[1] - 17, e[0] + 12, e[1] - 9], css(S2(A)), 7); });
  [[134, ty + 30, 6], [140, ty + 46, 4], [248, ty + 2, 4]].forEach(function (q) { part(g, circ(q[0], q[1], q[2]), '#a85054', { sd: 1.4, ln: 1.4 }); });
}, lite: function (g, W, H, p) { if (p === 'die' || p === 'hit') return; var ty = H - 103 - (p ? 26 : 17); halo(g, 178, ty + 48, p === 'cast' ? 60 : 30, '#ffd45a', 0.6); if (p === 'cast') halo(g, 240, H - 60, 56, '#ff7a3a', 0.6); } });

// 낫 든 그림자: 등불을 끄고 다니는 그늘. 낫자루에 꺼진 등불 셋이 매달렸다
boss('pc_duskL', { g: 'dusk', side: 12, up: 25, bust: [46, 40, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 8, at = pose === 'atk', ca = pose === 'cast', D = '#4a3f78', DD = '#2a2145', DL = '#6a5ca2'; sag(g, pose, cx, gy);
  g.save(); g.translate(cx, gy - 20); g.rotate(at ? 0.09 : pose === 'hit' ? -0.1 : 0); g.translate(-cx, -(gy - 20));
  function scythe(g) { line(g, [0, 70, -4, 0, 4, -84], IK('#6a4a5a'), 11); line(g, [0, 70, -4, 0, 4, -84], M('#7d5a68'), 7); part(g, function (g) { g.moveTo(10, -92); g.quadraticCurveTo(-34, -112, -84, -66); g.quadraticCurveTo(-90, -58, -88, -50); g.quadraticCurveTo(-46, -86, 8, -74); g.closePath(); }, '#aeb4cc', { sd: 5, hl: 2.4, ln: 2.2 }); curve(g, -84, -54, -46, -86, 4, -77, '#f4f2ff', 2.4); part(g, circ(5, -83, 8), KN.gold, { sd: 2, ln: 1.8 }); }
  var h = at ? [cx + 62, gy - 78] : ca ? [cx + 68, gy - 104] : [cx + 64, gy - 90];
  if (!at) at0(g, h[0], h[1], ca ? 0.08 : 0.04, 1.14, 0, scythe);
  var fl = at ? -8 : pose === 'hit' ? 6 : 0; part(g, function (g) { g.moveTo(cx - 34, gy - 112); g.quadraticCurveTo(cx - 74, gy - 72, cx - 82 + fl, gy - 6); [[-66, -20], [-58, 2], [-44, -16], [-32, 3], [-16, -14], [0, 3], [16, -14], [32, 3], [46, -15], [58, 1], [68, -18]].forEach(function (p) { g.lineTo(cx + p[0], gy + p[1]); }); g.quadraticCurveTo(cx + 64, gy - 72, cx + 36, gy - 112); g.closePath(); }, D, { sd: 12, hl: 2.8, ln: 2.2 }); [[-40, -80, -56, -20], [-12, -60, -20, -16], [24, -60, 32, -16]].forEach(function (l) { curve(g, cx + l[0], gy + l[1], cx + (l[0] + l[2]) / 2 - 4, gy + (l[1] + l[3]) / 2, cx + l[2], gy + l[3], css(S2(D)), 2.6); });
  part(g, circ(cx + 4, gy - 66, 16), DD, { sd: 3, hl: 1.6, ln: 2 }); part(g, circ(cx + 4, gy - 66, 11), '#0b0814', { sd: 0, hl: 0, ln: 1.4 }); [[-5], [5]].forEach(function (x) { line(g, [cx + 4 + x[0], gy - 78, cx + 4 + x[0], gy - 54], M(DL), 2.6); });      // 저도 꺼져 있다
  part(g, cap(cx - 38, gy - 96, cx - 58, gy - 62, 13), DD, { sd: 4, hl: 1.8, ln: 1.8 }); lampP(g, cx - 62, gy - 36, 1.35, 0); part(g, circ(cx - 60, gy - 58, 9), DL, { sd: 2.4, ln: 1.8 });
  // 두건
  g.save(); g.translate(cx + 4, gy - 124); g.rotate(at ? 0.1 : 0.02); part(g, function (g) { g.moveTo(-6, -46); g.quadraticCurveTo(-34, -60, -62, -44); g.quadraticCurveTo(-46, -40, -46, -28); g.quadraticCurveTo(-54, -4, -44, 22); g.quadraticCurveTo(-20, 34, 6, 30); g.quadraticCurveTo(36, 32, 44, 12); g.quadraticCurveTo(48, -40, -6, -46); g.closePath(); }, DD, { sd: 9, hl: 2.6, ln: 2.2, gl: function (g) { E(g, -22, -28, 7, 3.4, -0.6); } }); P2(g, [-22, 0, -14, -22, 12, -28, 36, -18, 38, 6, 20, 24, -8, 22], '#0b0814', 0, 0, 1.8); at0(g, 10, 0, 0, 2.05, 0, function (g) { g.translate(-37.4, -27); K.duskEyes(g, { eye: '#f1ebff' }, pose === 'die' ? 'hit' : pose); }); if (at || ca) PL(g, [-2, 13, 26, 12, 18, 20, 4, 20], '#a998ff', 0, 0, 0.01); g.restore();
  if (at) at0(g, h[0], h[1], 1.02, 0.84, 0, scythe);
  part(g, cap(cx + 34, gy - 98, h[0], h[1], 13.4), D, { sd: 4.4, hl: 2, ln: 1.8 }); part(g, circ(h[0], h[1], 10.4), DL, { sd: 3, hl: 1.6, ln: 1.8 }); if (!at) [[8, -46, 0.8], [6, -22, 0.7]].forEach(function (q) { lampP(g, h[0] + q[0] + 6, h[1] + q[1], q[2], 0); }); g.restore();
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 90, 104, '#7c66ff', p === 'cast' ? 0.62 : 0.38); }, lite: function (g, W, H, p) { if (p === 'atk') { curve(g, W - 10, 60, W + 6, 150, W - 70, H - 14, 'rgba(233,224,255,.85)', 5); curve(g, W - 14, 62, W - 2, 148, W - 74, H - 18, 'rgba(156,134,255,.55)', 10); } if (p === 'cast') halo(g, W / 2 - 4, H - 73, 46, '#a88cff', 0.6); } });
})();
