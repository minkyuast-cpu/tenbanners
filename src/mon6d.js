// 따끄쎄이버 — 새 적의 그림 · 화가 라: 다른 시간에서 떨어진 것들 · 별지기의 파수꾼  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 17: golem lizard toad scorpion boar salamander sandworm ashGiant crab iceGolem iceThorn · harpy gust frostWisp stormcaller spring goldSlime
//   보스 7: heron volko tombbeast sluice · 큰 몸 twinsnake(2×1) warden(2×2) shara(2×2)
//   들판 4: fb_stone fb_isle fb_desert fb_beyond
//   멈춘 시계판은 모두 열두 시 십 분이다 (맹주가 떨어진 때 · TREATMENT 764줄). 놀란 짐승과 기계라 눈이 동그랗다. 나쁘지 않다. 겁먹었다
//   파수꾼 여섯은 마음 셋: 그대로(빨간 눈) · _clear(까만 눈, 30화 뒤) · _dim(꺼진 별)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine, PI = Math.PI;

// ───────── 이 무리가 함께 쓰는 손 ─────────
var DC = {};
function D(s) {      // 'M x y L … Q … C … Z' 글자로 적은 길 (절대 좌표) → part 에 넘기는 함수
  var o = DC[s]; if (!o) { var a = s.match(/[MLQCZ]|-?\d*\.?\d+/g), i = 0, c = 'M', n = { M: 2, L: 2, Q: 4, C: 6 }; o = []; while (i < a.length) { if (/[MLQCZ]/.test(a[i])) { c = a[i++]; if (c === 'Z') { o.push(['Z']); continue; } } o.push([c].concat(a.slice(i, i + n[c]).map(Number))); i += n[c]; if (c === 'M') c = 'L'; } DC[s] = o; }
  return function (g) { for (var i = 0; i < o.length; i++) { var q = o[i]; if (q[0] === 'M') g.moveTo(q[1], q[2]); else if (q[0] === 'L') g.lineTo(q[1], q[2]); else if (q[0] === 'Q') g.quadraticCurveTo(q[1], q[2], q[3], q[4]); else if (q[0] === 'C') g.bezierCurveTo(q[1], q[2], q[3], q[4], q[5], q[6]); else g.closePath(); } };
}
function B(p) { return function (g) { blob(g, p); }; }
function R(x, y, w, h, r) { return function (g) { RR(g, x, y, w, h, r); }; }
function V(p) { return function (g) { poly(g, p); }; }
function P(g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd, hl: hl, ln: ln, gl: gl }); }
function flat(g, f, c) { part(g, f, c, { flat: 1, ln: 0 }); }
function C(c, a) { return css(m(c), a); }
function inside(g, f, fn) { g.save(); g.beginPath(); f(g); g.clip(); fn(); g.restore(); }      // f 안에만 그린다 (무늬 · 이끼 · 금)
function turn(g, x, y, a, sx, sy, fn) { g.save(); g.translate(x, y); g.rotate(a || 0); g.scale(sx == null ? 1 : sx, sy == null ? sx == null ? 1 : sx : sy); fn(); g.restore(); }      // (x, y) 를 (0, 0) 으로
function about(g, x, y, a, s, fn) { g.save(); g.translate(x, y); g.rotate(a || 0); if (s) g.scale(s, s); g.translate(-x, -y); fn(); g.restore(); }      // (x, y) 를 축으로
function tube(g, l, w, c, o) {      // 굵은 관: l = [x0, y0, cx, cy, x1, y1] · 윤곽선까지 (꼬리 · 목 · 밧줄)
  o = o || {}; var k = m(c); function go(w, c, dx, dy) { g.beginPath(); g.moveTo(l[0] + dx, l[1] + dy); for (var i = 2; i < l.length; i += 4) g.quadraticCurveTo(l[i] + dx, l[i + 1] + dy, l[i + 2] + dx, l[i + 3] + dy); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  g.lineCap = o.cap || 'round'; g.lineJoin = 'round'; go(w + 2.1, css(ink(k)), 0, 0); go(w, css(sh1(k)), 0, 0); go(w * 0.72, css(k), -w * 0.1, -w * 0.12); if (o.hl !== 0) go(w * 0.16, css(lt(k, 0.3)), -w * 0.26, -w * 0.28);
}
// 멈춘 시계판: 열두 시 십 분. o.fly 바늘이 풀려 튀었다 (쓰러짐)
function clock(g, x, y, r, o) {
  o = o || {}; P(g, circ(x, y, r), o.c || '#d8a84a', r * 0.24, r * 0.12, o.ln || Math.max(0.9, r * 0.16));
  g.beginPath(); E(g, x, y, r * 0.74, r * 0.74); g.fillStyle = C(o.f || '#f6eed6'); g.fill(); g.lineWidth = Math.max(0.5, r * 0.09); g.strokeStyle = C('#6e5426'); g.stroke();
  var k = '#2a2028', i; if (r > 3.4) for (i = 0; i < 12; i += r > 7 ? 1 : 3) { var a = i / 12 * PI * 2; line(g, [x + Math.sin(a) * r * 0.6, y - Math.cos(a) * r * 0.6, x + Math.sin(a) * r * (i % 3 ? 0.53 : 0.47), y - Math.cos(a) * r * (i % 3 ? 0.53 : 0.47)], k, r * 0.07); }
  if (o.fly) { line(g, [x, y, x - r * 0.34, y + r * 0.3], k, r * 0.16); } else { line(g, [x, y, x + r * 0.03, y - r * 0.36], k, r * 0.19); line(g, [x, y, x + r * 0.46, y - r * 0.27], k, r * 0.14); }
  dot(g, x, y, r * 0.12, k);
}
function gear(g, x, y, r, c, a) { P(g, function (g) { for (var i = 0; i < 16; i++) { var q = i / 16 * PI * 2 + (a || 0), k = (i >> 1) % 2 ? r : r * 0.72; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(q) * k, y - Math.cos(q) * k); } g.closePath(); }, c || '#d8a84a', r * 0.3, r * 0.14, 0.9); dot(g, x, y, r * 0.28, C('#2a2028')); }
function popped(g, x, y, s) {      // 쓰러짐: 시계 바늘이 풀리고 톱니와 태엽이 튄다
  s = s || 1; gear(g, x - 11 * s, y + 3 * s, 4 * s, '#c8965a', 0.2); gear(g, x + 12 * s, y - 1 * s, 3.2 * s, '#e0b95c', 0.5);
  var l = [x, y + 7 * s], i; for (i = 0; i < 5; i++) l.push(x + (i % 2 ? 3 : -3) * s, y + (4.6 - i * 2.4) * s); line(g, l, css(ink(m('#b9c4c2'))), 2.6 * s); line(g, l, C('#c9d4d0'), 1.2 * s);
  P(g, V([x - 9 * s, y - 7.4 * s, x - 3.4 * s, y - 15 * s, x - 6.6 * s, y - 6.2 * s]), '#6a5a66', 0.4, 0.4, 0.8); P(g, V([x + 4.6 * s, y - 10.6 * s, x + 12.6 * s, y - 11.6 * s, x + 5.4 * s, y - 8 * s]), '#6a5a66', 0.4, 0.4, 0.8);
}
// 놀란 동그란 눈. pose 에 따라 질끈 감거나(맞음) X(쓰러짐)
function fearEye(g, x, y, r, pose, o) {
  o = o || {}; var k = o.k || '#241a22', w = Math.max(0.9, r * 0.34);
  if (pose === 'die') { line(g, [x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7], k, w); line(g, [x + r * 0.7, y - r * 0.7, x - r * 0.7, y + r * 0.7], k, w); return; }
  if (pose === 'hit') { var s = o.s || 1; line(g, [x - s * r * 0.7, y - r * 0.6, x + s * r * 0.5, y, x - s * r * 0.7, y + r * 0.6], k, w); return; }
  P(g, el(x, y, r * (o.rx || 1), r), o.w || '#fff8e6', r * 0.3, 0, o.ln || Math.max(0.8, r * 0.26)); var px = x + (o.dx == null ? r * 0.28 : o.dx), py = y + (o.dy || 0); dot(g, px, py, r * (pose === 'atk' ? 0.34 : 0.46), o.p || k); dot(g, px - r * 0.16, py - r * 0.18, r * 0.16, '#ffffff');
}
function crack(g, l, c, w) { line(g, l, css(sh2(m(c))), w || 0.9); }
function puff(g, x, y, r, c, a) { g.globalAlpha = a == null ? 1 : a; P(g, B([x - r, y + r * 0.2, x - r * 0.7, y - r * 0.7, x, y - r, x + r * 0.8, y - r * 0.6, x + r, y + r * 0.3, x + r * 0.3, y + r * 0.8, x - r * 0.6, y + r * 0.8]), c || '#e8ece6', r * 0.34, r * 0.12, 0.9); g.globalAlpha = 1; }      // 증기 한 덩이
function lostGlow(g, pose) { halo(g, 32, 38, 26, '#58d6ae', pose === 'cast' ? 0.42 : 0.24); }
function beast(g, pose, step, fn) {      // 네발 · 기계의 몸짓: 앞으로 쏠리고 뒤로 밀린다
  var a = pose === 'atk' ? 0.07 : pose === 'hit' ? -0.1 : pose === 'cast' ? -0.05 : 0; g.save(); g.translate(pose === 'atk' ? 2.4 : pose === 'hit' ? -2 : 0, step ? -0.8 : 0); g.translate(32, 60); g.rotate(a); g.translate(-32, -60); fn(); g.restore();
}

// ───────── 졸개 ─────────
// ── 옛 왕릉 넷 ──
var ST = { a: '#a3aca2', A: '#6c7873', h: '#c6cdc0', moss: '#86b04a', hat: '#4d5a5c', hat2: '#5f6e6e' };
function stoneFace(g, pose, x, y, s) {      // 문인석의 얼굴: 부리부리한 눈두덩, 주먹코, 귓불이 긴 귀, 다문 웃음
  turn(g, x, y, 0, s, s, function () {
    P(g, D('M-15 -4 Q-19 -5 -18.6 2 Q-18.4 12 -14.6 13 Q-12 8 -13 0 Z'), ST.A, 1.2, 0.8);
    P(g, D('M-14 -12 Q0 -16 15 -11 Q17 0 14.6 8 Q11 16 2 16.4 Q-9 16.6 -12.8 9 Q-15.6 0 -14 -12 Z'), ST.a, 3.4, 1);
    [[-3.6, 0.2], [8.6, 0.6]].forEach(function (e, i) { P(g, D(i ? 'M3.4 -4.4 Q9 -8.6 14.6 -3.6 L14 -0.6 Q9 -4.6 4.2 -1.4 Z' : 'M-10 -2.6 Q-4 -9 1 -4.4 L0.4 -1 Q-4 -5 -9.4 0.4 Z'), ST.h, 0.8, 0.5); fearEye(g, e[0], e[1] + 0.8, 3.3, pose, { w: '#f4fbe8', p: '#1c3a38', s: i ? -1 : 1 }); });
    P(g, D('M2.6 -1 Q1.4 5 0 6.4 Q0.6 9.4 4 9.2 Q7.4 9 6.8 6 Q5.2 3 5 -1 Z'), ST.h, 1.1, 0.6);
    if (pose === 'atk') P(g, el(4, 12.4, 4.4, 1.9), '#3a4644', 0, 0, 0.9); else curve(g, -1.6, 11.2, 4, 13.6, 9.4, 10.8, css(ink(m(ST.a))), 1.3);
    crack(g, [-12.6, 4, -9, 6, -9.6, 9, -6.6, 12], ST.a, 1);
  });
}
function official(g, x, y, s) {      // 관: 앞턱이 낮고 뒤가 높은 돌 관, 옆으로 뻗은 두 날개. 하나는 끝이 깨졌다
  turn(g, x, y, 0, s, s, function () {
    P(g, D('M-13 -3 L-27 -7 Q-30 -3 -27 1 L-13 3 Z'), ST.hat, 1.2, 0.8); P(g, D('M13 -3 L23 -6 L21.4 -3 L25.6 -1 L22 1.4 L13 3 Z'), ST.hat, 1.2, 0.8);
    P(g, D('M-13 0 L-12.4 -13 Q-3 -18.4 9.6 -15.6 L11 -8 L15 -7 L15.4 1.6 Z'), ST.hat2, 3, 1.1);
    P(g, D('M-16 -1.4 Q0 -5.6 17 -1 L17.4 4 Q0 -0.8 -16.4 4.4 Z'), ST.hat, 1.1, 0.8);
    flat(g, D('M-12.4 -12.8 Q-3 -18.4 6 -16.4 L4 -14 L0 -14.6 L-2 -11.4 L-6 -13 L-8.4 -9.6 Z'), ST.moss);
  });
}
function golemP(g, pose, step) {
  if (pose !== 'die') { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, -60.4); }
  if (pose === 'die') {
    P(g, B([9, 60, 10, 51, 20, 46, 36, 47, 40, 53, 40, 60]), ST.A, 2.6, 1); P(g, D('M12 52 L22 47 L26 55 L16 59 Z'), ST.a, 1.4, 0.8); flat(g, B([14, 49, 22, 46, 28, 48, 20, 51]), ST.moss);
    about(g, 44, 47, 0.34, 1, function () { stoneFace(g, 'die', 42, 48, 0.74); }); about(g, 20, 44, -0.5, 1, function () { official(g, 22, 45, 0.7); }); popped(g, 34, 25, 0.95); return;
  }
  var cast = pose === 'cast', atk = pose === 'atk';
  [[24.6, step === 1 ? 2 : 0], [39, step === 2 ? 2 : 0]].forEach(function (l) { P(g, R(l[0] - 6, 54 - l[1], 12.6, 6.4, 2.4), ST.A, 1.4, 0.8); });
  upper(g, pose, function () {
    P(g, D('M19 36 Q32 31 45 36 Q49 46 49.4 55.6 Q32 60 14.6 55.6 Q15 46 19 36 Z'), ST.a, 4, 1.1);
    curve(g, 20, 57, 21.4, 50, 21, 44, css(sh2(m(ST.a))), 1); curve(g, 43, 57, 42.4, 51, 43, 45, css(sh2(m(ST.a))), 1); curve(g, 32, 58, 32.6, 55, 32, 52, css(sh2(m(ST.a))), 1);
    flat(g, B([15.4, 54, 16, 46, 20, 47, 22, 52, 27, 54, 24, 57.8, 15, 56]), ST.moss);
    if (cast) { P(g, cap(18, 39, 9.6, 25, 4.6), ST.A, 2, 1); P(g, R(4, 14, 12, 12, 3.6), ST.a, 2, 1); }
    stoneFace(g, pose, 32, 26, 0.98); official(g, 32, 15.6, 0.94); clock(g, 34.4, 12.2, 5.4);
    if (cast) { P(g, cap(46, 39, 54, 26, 4.6), ST.A, 2, 1); P(g, R(48, 14, 12, 12, 3.6), ST.a, 2, 1); }
    else if (atk) { P(g, D('M20 39 Q30 36 40 41 L52 45 L50 55 Q34 54 22 48 Z'), ST.A, 2.6, 1); P(g, R(43, 41, 14.6, 14.6, 4), ST.a, 3, 1.2); line(g, [47.6, 45, 47.6, 51.6], css(sh2(m(ST.a))), 1); line(g, [52, 45, 52, 51.6], css(sh2(m(ST.a))), 1); }
    else {      // 두 소매를 모으고 홀을 세워 들었다
      P(g, D('M30.6 40 Q34.4 37.4 38.2 40 L37.4 52 L31.4 52 Z'), ST.h, 1.6, 0.9);
      P(g, D('M18.4 38 Q12 46 17 52.6 Q25 57 33.6 53 L35 43.4 Q26 44 18.4 38 Z'), ST.A, 2.4, 1); P(g, D('M45.6 38 Q52 46 48.4 52 Q41.4 56.6 34 53 L33 43.4 Q40 44 45.6 38 Z'), ST.a, 2.4, 1);
      P(g, R(28.2, 46, 12.6, 7, 3), ST.h, 1.4, 0.8); line(g, [32.4, 47.4, 32.4, 51.6], css(sh2(m(ST.h))), 0.8); line(g, [36.4, 47.4, 36.4, 51.6], css(sh2(m(ST.h))), 0.8);
    }
  });
}
add('lost_golem', { g: 'lost', draw: golemP, glow: lostGlow, lite: function (g, p) { if (p === 'cast') halo(g, 32, 26, 22, '#7ff0c8', 0.4); if (p === 'die') halo(g, 34, 22, 13, '#7ff0c8', 0.35); } });
wear('golem', { sprite: 'lost_golem', old: 'golem' });

var CL = { a: '#d08050', A: '#96532f', h: '#e6a06c', H: '#a35c39', g: '#5e8f80', G: '#3f6a60', br: '#7fae96', cr: '#f1e2bf' };
function clayHead(g, pose) {      // 한쪽으로 튼 상투, 붉은 끈, 볼의 깨진 구멍
  P(g, D('M22 13 Q13 14 13 6.6 Q18 2.4 23.6 4.4 Q30 7 27.6 13 Z'), CL.H, 1.8, 0.9); P(g, D('M20.4 11 L28.8 9.8 L29.4 13.4 L21 14.6 Z'), '#c8433c', 0.8, 0.5);
  P(g, D('M17.4 25 Q15 24.6 15.2 28.4 Q15.6 32.6 19 32.6 Z'), CL.a, 0.8, 0.6);
  P(g, D('M17 23 Q17 11.4 32 11 Q47.4 11.4 47.4 24 Q47.6 33 42 37 Q36 40.4 28 38.4 Q17.4 35 17 23 Z'), CL.a, 3.4, 1.1);
  P(g, D('M16.6 26 Q13.8 9.4 32 9 Q49 9.4 47.8 22 Q42 15.4 33 15.6 Q22.6 16 20.6 26.6 Q19 29.6 16.6 26 Z'), CL.H, 2.2, 0.9);
  [[24, 13.4, 20.4, 21], [30, 11.4, 26.6, 17], [38, 11.2, 40.6, 16.4]].forEach(function (l) { line(g, l, '#5e2f1c', 0.9); });
  [[31.4, 25.4], [42, 25.4]].forEach(function (e, i) { line(g, i ? [40, 20.4, 45, 21.6] : [28.4, 21.4, 34.4, 20.2], '#5a3226', 1.5); fearEye(g, e[0], e[1], i ? 2.6 : 3, pose, { s: i ? -1 : 1 }); });
  P(g, D('M37 25.6 Q41 30.6 38.6 31.6 Q36 32 35.6 30.4 Z'), CL.h, 0.8, 0);
  curve(g, 32.4, 33.4, 35.4, 32, 37.8, 33.2, '#4a2a20', 1.5); curve(g, 38.4, 33.2, 41, 32, 43.4, 33, '#4a2a20', 1.5); line(g, [35.6, 35.6, 40.4, 35.6], css(ink(m(CL.a))), 1);
  P(g, V([20.4, 28.4, 26, 27, 28, 30.4, 25, 34.6, 21.4, 33.4]), '#4a2418', 0, 0, 0.9);      // 깨져 나간 볼: 속이 비었다
  crack(g, [26, 27, 27.4, 22.6, 25, 19.6], CL.a, 1); crack(g, [25, 34.6, 27, 37], CL.a, 1);
}
function claySpear(g) { P(g, cap(0, 16, 0, -24, 1.3), '#6e4a34', 0.7, 0.4); P(g, D('M-2.4 -23 Q-6 -22 -7 -26 Q-3 -26 -2.6 -29 Q-4 -34 0 -41 Q4 -34 2.6 -29 Q3 -26 7 -26 Q6 -22 2.4 -23 Z'), CL.br, 1.2, 0.8); line(g, [0, -38, 0, -26], css(sh1(m(CL.br))), 0.8); P(g, D('M-2 -21 Q-6 -16 -4 -11 L0 -14 L3 -10 Q5 -16 2 -21 Z'), '#c8433c', 0.9, 0.5); }
function clayP(g, pose, step) {
  if (pose === 'die') {
    P(g, B([7, 60, 9, 52, 18, 47, 30, 49, 36, 55, 36, 60]), CL.G, 2.2, 1); P(g, V([10, 58, 14, 50, 20, 52, 18, 59]), CL.a, 1, 0.6); P(g, V([26, 60, 28, 53, 35, 54, 34, 60]), CL.A, 1, 0.6);
    g.save(); g.translate(46, 47); g.rotate(0.5); g.scale(0.72, 0.72); g.translate(-32, -25); clayHead(g, 'die'); g.restore(); popped(g, 24, 28, 0.95); clock(g, 24, 53, 4.4, { fly: 1 }); return;
  }
  var h = pose === 'atk' ? [44, 43] : pose === 'cast' ? [48.6, 40] : pose === 'hit' ? [44, 45] : [48.6, 44.6], ra = pose === 'atk' ? 1.36 : pose === 'cast' ? 0.1 : pose === 'hit' ? -0.3 : 0.06;
  [[25.4, step === 1 ? 2 : 0], [37.6, step === 2 ? 2 : 0]].forEach(function (l, i) { P(g, R(l[0] - 4, 49, 8.4, 10 - l[1], 2.4), i ? CL.a : CL.A, 1.4, 0.7); P(g, D('M' + (l[0] - 5) + ' ' + (60.4 - l[1]) + ' Q' + (l[0] - 5) + ' ' + (55.6 - l[1]) + ' ' + l[0] + ' ' + (56 - l[1]) + ' Q' + (l[0] + 7.4) + ' ' + (56.6 - l[1]) + ' ' + (l[0] + 7.4) + ' ' + (60.4 - l[1]) + ' Z'), '#4a3a34', 0.9, 0.6); });
  upper(g, pose, function () {
    P(g, cap(21, 41, 15.4, 49, 3), CL.A, 1.2, 0.7);
    var arm = D('M20 38 Q32 34 44 38 L46 53 Q32 58 17.6 53 Z'); P(g, arm, CL.g, 3.4, 1.1);
    inside(g, arm, function () { for (var y = 0; y < 4; y++) for (var x = -1; x < 6; x++) { var X = 17.6 + x * 5.6 + (y % 2 ? 2.8 : 0), Y = 42 + y * 4.6; curve(g, X, Y, X + 2.8, Y + 3.8, X + 5.6, Y, C(CL.cr), 0.9); } });      // 물결무늬 비늘 갑옷
    clock(g, 31.6, 47, 5.6);
    P(g, D('M19 36 Q31 33 44 36 Q47 40 42 41.6 Q31 39.4 21 41.6 Q16.6 40 19 36 Z'), '#c8433c', 1.4, 0.8);
    clayHead(g, pose);
    turn(g, h[0], h[1], ra, 1, 1, function () { g.translate(0, pose === 'atk' ? 4 : 0); g.scale(0.92, 0.92); claySpear(g); });
    P(g, cap(42, 40.4, h[0], h[1], 2.8), CL.a, 1.1, 0.8); P(g, el(42, 39.6, 4.8, 4, 0.2), CL.g, 1.4, 0.9); P(g, circ(h[0], h[1], 2.8), CL.h, 0.7, 0.6);
  });
}
add('lost_lizard', { g: 'lost', draw: clayP, glow: lostGlow, lite: function (g, p) { if (p === 'die') return; shine(g, 24, 17, p === 'cast' ? 3.4 : 2, '#eafff6', 0.8); if (p === 'cast') halo(g, 51, 14, 13, '#8fe6d8', 0.6); } });
wear('lizard', { sprite: 'lost_lizard', old: 'lizard' });

var GR = { a: '#58ab92', A: '#35776a', h: '#8ccdb2', cu: '#c67d4a', gold: '#f2bc44' };
function toadP(g, pose, step) {
  var die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk';
  if (die) { g.translate(0, 0); popped(g, 20, 24, 0.95); P(g, circ(50, 53.6, 6.2), GR.gold, 1.8, 1.1, 1.05, function (g) { E(g, 48, 51, 1.6, 1, -0.6); }); g.translate(0, 21); g.scale(0.92, 0.65); }
  beast(g, die ? '' : pose, step, function () {
    P(g, D('M44 46 Q56 46 56 55 L58 58.6 Q56 61 46 60.4 L41 58 Z'), GR.A, 1.6, 0.8);      // 뒤쪽 앞다리
    P(g, D('M8 50 Q5.4 32 19 26.6 Q22 24.6 30 24.6 L46 25.6 Q57 30 56.6 41 Q56 52 46 57 Q30 61.4 15 58.6 Q8.6 56 8 50 Z'), GR.a, 4.6, 1.3);
    flat(g, B([14, 34, 18, 30, 24, 29, 23, 33, 18, 36, 15, 39]), GR.cu); flat(g, B([33, 55, 40, 53.6, 45, 55, 40, 57.6, 34, 57.6]), GR.cu);      // 닳아 구리 살이 드러난 자리
    [[11.6, 43, 2], [27.6, 33, 1.7], [14.4, 47.6, 1.4], [33, 30.4, 1.3]].forEach(function (d) { P(g, circ(d[0], d[1], d[2]), GR.h, 0.6, 0.5, 0.8); });
    // 크게 벌린 입: 구슬을 물고 있다
    P(g, D('M29 39.4 Q43 33.4 57.4 37.4 Q59.4 45 53 50.4 Q43 55.4 34 50.4 Q29 46 29 39.4 Z'), '#5a2a2a', 0, 0, 1.2);
    if (!die) P(g, circ(cast ? 47 : atk ? 52 : 45.4, cast ? 42 : 43.6, 6.6), GR.gold, 2, 1.2, 1.1, function (g) { E(g, 43.4, 40.6, 1.7, 1.1, -0.6); });
    P(g, D('M28.6 40.6 Q34 50 44 50.6 Q54 50 58.4 41.6 Q60.4 48 54 54 Q44 59 34 54.4 Q28 49.6 28.6 40.6 Z'), GR.a, 2.2, 0.8);
    curve(g, 28.4, 40, 43, 33, 58, 37.6, css(ink(m(GR.a))), 1.6);
    // 눈: 머리 위로 툭 솟은 둘
    [[28.4, 23.4, 7.4], [46.8, 24, 6.4]].forEach(function (e, i) { P(g, circ(e[0], e[1], e[2]), i ? GR.a : GR.h, 2, 1); fearEye(g, e[0] + 1.2, e[1] - 0.4, e[2] * 0.68, pose, { s: i ? -1 : 1, w: '#ffe9a4' }); });
    clock(g, 19.6, 42, 6.6, { fly: die });
    // 앞쪽 다리와 넓적다리
    var up = step ? 1.6 : 0; P(g, D('M9 60.4 Q4.6 56 9.4 50.4 Q18 47 23.6 53 L26 60.4 Z'), GR.A, 2, 1); P(g, D('M27 51 Q33 50 34 55 L40 ' + (58 - up) + ' Q40 ' + (61 - up) + ' 34 ' + (60.6 - up) + ' L25 ' + (60.4 - up) + ' Z'), GR.a, 1.6, 0.9);
    [[30.4, 60], [34, 60]].forEach(function (t) { line(g, [t[0], t[1] - 2 - up, t[0] + 0.6, t[1] - up], css(ink(m(GR.a))), 0.8); });
  });
}
add('lost_toad', { g: 'lost', draw: toadP, glow: lostGlow, lite: function (g, p) { if (p === 'die') return; halo(g, p === 'cast' ? 48 : 46, 43, p === 'cast' ? 17 : 10, '#ffd257', p === 'cast' ? 0.6 : 0.34); if (p === 'cast') { [[54, 24, 3], [60, 30, 2], [58, 18, 1.6]].forEach(function (q) { dot(g, q[0] - 4, q[1], q[2], 'rgba(150,226,120,.75)'); }); } } });
wear('toad', { sprite: 'lost_toad', old: 'toad' });

var CO = { a: '#cd8149', A: '#8a4c2b', h: '#e8a868', v: '#5fae96' };
function pincer(g, x, y, a, s, open, c) {      // 집게발. (x, y) 는 손목, a 는 뻗는 쪽
  turn(g, x, y, a, s, s, function () { P(g, D('M0 3.6 Q7 8.4 16 4.6 L17.4 ' + (2 + open) + ' Q10 ' + (4 + open * 0.4) + ' 8 0.6 Z'), sh1(m(c)), 1.2, 0.6); P(g, D('M-2 2.6 Q-4 -6 5 -8.6 Q14 -9.6 18.6 ' + (-1 - open) + ' L16.6 ' + (0.6 - open) + ' Q11 -3 8.4 1.4 Q3 6.4 -2 2.6 Z'), c, 1.8, 1); });
}
function scorpP(g, pose, step) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', i;
  beast(g, die ? '' : pose, step, function () {
    // 꼬리: 마디 다섯이 등 위로 휘어 앞을 겨눈다
    var J = die ? [[12, 53, 5.4], [7.6, 47, 4.6], [9, 40.6, 4], [14.6, 37.6, 3.6]] : atk ? [[11, 46, 5.6], [8, 35, 5.2], [12, 23.4, 4.8], [22, 15.4, 4.6], [33, 13, 4.4]] : cast ? [[11, 46, 5.6], [8, 35, 5.2], [8.6, 24, 4.8], [14, 14.6, 4.6], [23.4, 10.4, 4.4]] : [[11, 46, 5.6], [8, 36, 5.2], [9.6, 25.4, 4.8], [16.4, 17, 4.6], [26, 12.6, 4.4]];
    J.forEach(function (j, k) { P(g, circ(j[0], j[1], j[2]), k % 2 ? CO.a : CO.h, 1.8, 0.9); });
    var L = J[J.length - 1]; turn(g, L[0], L[1], die ? 1.4 : atk ? 0.75 : cast ? 0.05 : 0.5, 1, 1, function () { P(g, D('M2 -5 Q11 -7 12.6 0 L18.6 5.6 Q9 7.6 3 4.4 Z'), CO.v, 1.6, 1); dot(g, 7, -1, 1.4, C('#c6ffe2')); });
    if (!die) turn(g, 24, 40, hit ? -0.35 : cast ? 0.5 : 0, 0.95, 0.95, function () { P(g, R(-1.7, -7, 3.4, 9, 1), '#8f9896', 0.8, 0.5); P(g, D('M0 -6 Q-3 -6.6 -5 -5 Q-11 -4 -10.6 -9.6 Q-10 -15.4 -4.4 -14 Q-2 -13.4 0 -11 Q2 -13.4 4.4 -14 Q10 -15.4 10.6 -9.6 Q11 -4 5 -5 Q3 -6.6 0 -6 Z'), '#d9e0da', 1.8, 1); });      // 등에 꽂힌 나비꼴 태엽 감개
    for (i = 0; i < 4; i++) { var lx = 15 + i * 6.4, lf = step && i % 2 === step % 2 ? 2 : 0; line(g, [lx, 52, lx - 3, 55 - lf, lx - 4, 60 - lf], css(ink(m(CO.A))), 3.6); line(g, [lx, 52, lx - 3, 55 - lf, lx - 4, 60 - lf], C(CO.A), 1.9); }
    if (!die) pincer(g, 46, atk ? 43 : cast ? 34 : 42, atk ? -0.16 : cast ? -1.1 : -0.7, 0.72, 2.4, CO.A);
    P(g, D('M6.6 50 Q7 39 20 38 Q33 37 38 43 L38 57 Q26 60 14 58 Q7 56 6.6 50 Z'), CO.a, 3.4, 1.2);
    curve(g, 14, 40, 11.6, 48, 13.6, 57, css(ink(m(CO.a))), 1.1); curve(g, 32.6, 39.6, 30.6, 48, 32.6, 58, css(ink(m(CO.a))), 1.1); flat(g, B([15, 54, 18, 56, 24, 56, 22, 58, 16, 57.4]), CO.v);
    clock(g, 22, 47.4, 6.2, { fly: die });
    P(g, B([31, 52, 30, 40, 36, 33, 46, 33, 52.6, 40, 51, 51, 42, 56]), CO.h, 3, 1.2);
    [[37.4, 42.4, 4.4], [47, 42.6, 3.8]].forEach(function (e, k) { fearEye(g, e[0], e[1], e[2], pose, { s: k ? -1 : 1, w: '#fff6d2' }); }); curve(g, 39.4, 50.6, 42.6, 48.8, 45.8, 50.6, css(ink(m(CO.a))), 1.3);
    if (die) { pincer(g, 46, 56, 0.1, 0.8, 0, CO.a); popped(g, 32, 24, 0.95); } else pincer(g, atk ? 42 : cast ? 32 : 37.6, atk ? 53 : cast ? 36 : 55, atk ? -0.04 : cast ? -1.7 : 0.02, cast ? 0.8 : 0.92, atk ? 3.2 : 1.8, CO.a);
  });
}
add('lost_scorpion', { g: 'lost', draw: scorpP, glow: lostGlow, lite: function (g, p) { if (p === 'atk') halo(g, 48, 22, 9, '#a8ffd8', 0.6); if (p === 'cast') halo(g, 38, 10, 14, '#a8ffd8', 0.6); } });
wear('scorpion', { sprite: 'lost_scorpion', old: 'scorpion' });
// ── 증기 철도 넷 ──
var IR = { a: '#5a5e68', A: '#363a44', h: '#7f8590', red: '#c84a3a', RED: '#8a2f2a', br: '#d8a84a', lamp: '#ffd76a' };
function hoof(g, x, y, c, w) { P(g, R(x - w / 2, y - 10, w, 10.4, 2), c, 1.2, 0.6); P(g, R(x - w / 2 - 0.6, y - 3.4, w + 1.6, 3.8, 1.4), '#2e2a2c', 0.6, 0.5); }
function boarP(g, pose, step) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', F = '#8a5d42';
  if (die) { popped(g, 14, 25, 0.8); g.translate(0, 12); g.scale(1, 0.8); }
  beast(g, die ? '' : pose, step, function () {
    [[14, 1], [30, 2]].forEach(function (l) { hoof(g, l[0] + 4, 58.4 - (step === l[1] ? 2 : 0) - (atk ? 1 : 0), sh1(m(F)), 6.4); });
    P(g, D('M9 40 Q3 38 4.6 32 Q8.4 31 9.4 35.4 L12 37 Z'), '#4a3430', 0.8, 0.6);      // 꼬리
    P(g, D('M7 46 Q5 30 14 24 L13 18.6 L18.4 20.6 L20 14.6 L25 18.6 L28.6 13.6 L32 19 Q46 22 48 40 Q47 54 34 55 Q12 57 7 46 Z'), F, 4.4, 1.2);
    P(g, D('M9.6 32 Q10 27 14 24 L13 18.6 L18.4 20.6 L20 14.6 L25 18.6 L28.6 13.6 L32 19 L31 25 L26.6 24 L24 29 L20 26.4 L17 32 L14 29.6 Z'), '#4a3430', 1.6, 0.8);      // 갈기
    [[14, 2], [30, 1]].forEach(function (l) { hoof(g, l[0], 60 - (step === l[1] ? 2 : 0), F, 7); });
    P(g, R(11, 34, 5.4, 12, 2), IR.a, 1.2, 0.7); [[13.7, 37], [13.7, 43]].forEach(function (q) { dot(g, q[0], q[1], 0.8, C(IR.br)); }); line(g, [16, 40, 28, 40], css(ink(m(IR.a))), 3.4); line(g, [16, 40, 28, 40], C(IR.br), 1.5);      // 옆구리의 증기관
    // 머리: 기관차 앞머리를 투구처럼 눌러썼다
    P(g, D('M35 53 L60 51.4 L56.6 60 L36 60.4 Z'), IR.red, 1.6, 0.9); [41, 46, 51].forEach(function (x) { line(g, [x + 1, 53, x - 0.6, 59.6], css(ink(m(IR.red))), 1.3); });      // 앞을 치우는 빨간 살
    P(g, B([26, 40, 29, 30, 42, 28, 54, 32, 55, 44, 50, 52, 36, 53, 28, 49]), F, 3.4, 1);
    P(g, B([39, 45, 42, 38.6, 51, 38, 59, 41.6, 59.4, 49, 53, 53.4, 43, 52.4]), '#e0a088', 2.4, 1.1); [[48, 45.4], [55.4, 45.4]].forEach(function (n) { g.beginPath(); E(g, n[0], n[1], 1.6, 2.2, 0.2); g.fillStyle = '#4a2224'; g.fill(); });
    P(g, D('M40 47.6 Q38.4 41.4 34.6 38.6 Q34 46 38.6 51.4 Z'), '#fff2d2', 1, 0.7); P(g, D('M57.6 50.6 Q62 46.6 60.4 39.6 Q56.8 42.6 55.8 48.4 Z'), '#fff2d2', 1, 0.7);
    P(g, D('M31 13 L29.6 4.6 L41.4 3.6 L41.4 12 Z'), IR.a, 1.6, 0.9); P(g, R(27.8, 2.6, 15.6, 4, 1.4), IR.A, 1, 0.8);      // 굴뚝
    P(g, D('M22.6 34 Q20 13 40 11.4 Q57.6 11.6 58.4 30 L58 33.4 Q40 27.6 23 37 Z'), IR.a, 3.6, 1.2, 1.1, function (g) { E(g, 30, 18.4, 4, 1.4, -0.7); });
    P(g, D('M22 33 Q40 23.6 59 29.6 L58.8 34 Q40 28 22.6 37.8 Z'), IR.red, 1.2, 0.8);
    [[25.8, 33.6], [32, 30.8], [52.6, 30.4], [57, 31.4]].forEach(function (q) { dot(g, q[0], q[1], 0.8, C(IR.br)); });
    clock(g, 43.4, 20.4, 7.8, { fly: die });
    [[36.6, 37, 3.3], [48.6, 35.8, 2.9]].forEach(function (e, i) { fearEye(g, e[0], e[1] - (i ? 0 : 0.4), e[2], pose, { s: i ? -1 : 1 }); });
  });
}
add('lost_boar', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32.6, -60.2); boarP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die' && p !== 'hit') { halo(g, 33, 6, 8, '#f2f4ee', 0.8); halo(g, 25, 8, 8, '#f2f4ee', 0.7); halo(g, 17, 12, 7, '#f2f4ee', 0.5); } }, lite: function (g, p) {
  if (p === 'die' || p === 'hit') return; var k = p === 'atk' || p === 'cast' ? 1.4 : 1; [[60, 47], [46, 48.6]].forEach(function (q, i) { halo(g, q[0], q[1] + 1, 6 * k, '#ffffff', 0.55); halo(g, q[0] + (i ? -3 : 1), q[1] + 4, 4.6 * k, '#ffffff', 0.5); }); } });
wear('boar', { sprite: 'lost_boar', old: 'boar' });

var COAL = { a: '#5c5250', A: '#3a3334', h: '#8a7d78', em: '#ff9a34', em2: '#ffe08a' };
function ember(g, l, w) { line(g, l, C('#d8481e'), w || 2.2); line(g, l, C(COAL.em2), (w || 2.2) * 0.42); }
function coalP(g, pose, step) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast';
  if (die) { popped(g, 20, 29, 0.9); g.translate(0, 13); g.scale(1, 0.78); }
  beast(g, die ? '' : pose, step, function () {
    // 꼬리: 석탄 덩이 셋이 말려 올라가고 끝이 타오른다
    P(g, V([12, 50, 4, 47, 3, 39, 9, 36, 16, 40, 17, 48]), COAL.A, 1.8, 0.9); P(g, V([4, 38, 3.4, 30, 9, 27, 13.6, 31, 12, 38]), COAL.a, 1.6, 0.9); P(g, V([7, 28, 8, 21.6, 14, 20.6, 16.6, 25, 13, 29.4]), COAL.A, 1.3, 0.8);
    if (!die) { P(g, D('M11 22 Q8.6 15 14 9.4 Q14.4 13.6 17.4 13 Q16.6 9.6 19.4 7 Q19.6 12.6 22 16 Q23 22 16.4 24.4 Z'), COAL.em, 1.4, 0.9); flat(g, D('M13.4 21 Q12.6 17 15.4 14.6 Q17 17.6 18.8 17.4 Q20 21.6 16.4 22.8 Z'), COAL.em2); }
    [[17, 1], [38, 2]].forEach(function (l) { P(g, V([l[0] - 3, 48, l[0] + 6, 49, l[0] + 8, 58 - (step === l[1] ? 2 : 0), l[0] - 2, 58 - (step === l[1] ? 2 : 0)]), COAL.A, 1.2, 0.6); });
    P(g, V([8, 50, 11, 38, 20, 32.6, 33, 33, 43, 38, 45, 50, 36, 57, 17, 57]), COAL.a, 4, 1.2);
    ember(g, [28.4, 34, 31.4, 39, 28.8, 44, 33, 49, 31.6, 56]); ember(g, [31.4, 39, 37, 41]); ember(g, [10.4, 43, 14, 41, 15, 36.4], 1.8); ember(g, [28.8, 44, 25.6, 46], 1.6);
    P(g, V([15, 33.6, 18, 26.6, 23, 32]), COAL.h, 1, 0.7); P(g, V([24, 32.4, 28.4, 26, 32.4, 33]), COAL.a, 1, 0.7);
    clock(g, 20.4, 46, 6.4, { fly: die });
    [[13, 2], [35, 1]].forEach(function (l) { var y = 60 - (step === l[1] ? 2 : 0); P(g, V([l[0] - 5, 51, l[0] + 4, 50, l[0] + 7.4, y - 1.4, l[0] + 6, y, l[0] - 4, y]), COAL.h, 1.6, 0.8); line(g, [l[0] + 1, y - 3, l[0] + 1.4, y - 0.6], css(ink(m(COAL.a))), 0.9); line(g, [l[0] + 4, y - 3, l[0] + 4.6, y - 0.6], css(ink(m(COAL.a))), 0.9); });
    // 머리: 넓적한 석탄, 갈라진 입 안에 불씨
    if (!die) { P(g, V([34, 47, 58, 47.6, 57, 54.6, 48, 57.4, 37, 55]), COAL.A, 1.4, 0.7); flat(g, V([37, 46.6, 57, 47, 55, 52.6 + (atk || cast ? 1.6 : 0), 47, 54, 38, 51.6]), COAL.em); flat(g, V([41, 47, 55, 47, 53, 50.4, 45, 51.4]), COAL.em2); }
    P(g, V([28.6, 45, 29.4, 35, 35, 30.6, 41, 32.6, 47, 31.4, 52, 36, 60, 40.4, 61, 45, 58, 48.6, 47, 47, 40, 49.4, 31, 48.6]), COAL.a, 3.2, 1.2);
    P(g, V([28, 42, 23, 38, 29, 35.6, 27, 30, 33.4, 30.8]), COAL.h, 0.9, 0.7);
    [[36.4, 34, 5], [47.6, 33.6, 4.5]].forEach(function (e, i) { P(g, circ(e[0], e[1], e[2] + 1.5), COAL.h, 1.2, 0.8); fearEye(g, e[0], e[1], e[2], pose, { s: i ? -1 : 1, k: die || pose === 'hit' ? '#ffb75a' : null, w: '#fff0c4' }); });
    dot(g, 57.6, 42.4, 0.9, '#1d1718'); ember(g, [32, 42, 35.4, 44.4, 34.4, 47.4], 1.6);
  });
}
add('lost_salamander', { g: 'lost', draw: function (g, p, s) { g.translate(33, 60); g.scale(0.94, 0.94); g.translate(-32, -60); coalP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die') halo(g, 15, 16, 14, '#ff8a2c', 0.4); }, lite: function (g, p) { if (p === 'die') return; halo(g, 30, 45, 13, '#ff7a24', p === 'cast' ? 0.6 : 0.34); halo(g, 50, 50, p === 'atk' || p === 'cast' ? 15 : 9, '#ffb03c', 0.45); halo(g, 15, 16, 9, '#ffcf5e', 0.4); } });
wear('salamander', { sprite: 'lost_salamander', old: 'salamander' });

var TR = { a: '#c4523f', A: '#7e2f2a', h: '#e0745a', cr: '#f0dcae', win: '#ffd76a' };
function car(g, x, y, a, w, h, lit) {      // 객차 한 칸: 아래가 바퀴 쪽
  turn(g, x, y, a, 1, 1, function () { P(g, R(-w / 2, -h / 2, w, h, 4), TR.a, 2.4, 1.1); inside(g, R(-w / 2, -h / 2, w, h, 4), function () { g.fillStyle = C(TR.cr); g.fillRect(-w / 2, h * 0.2, w, h * 0.12); g.fillStyle = css(sh1(m(TR.a))); g.fillRect(-w / 2, h * 0.32, w, h); }); g.beginPath(); RR(g, -w / 2, -h / 2, w, h, 4); g.lineWidth = 1.05; g.strokeStyle = css(ink(m(TR.a))); g.stroke();
    [-w * 0.23, w * 0.23].forEach(function (q) { P(g, R(q - w * 0.15, -h * 0.32, w * 0.3, h * 0.4, 1.2), lit === false ? '#4a3a40' : TR.win, 0.8, 0, 0.9); }); });
}
function wormP(g, pose, step) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', hx = atk ? 42 : hit ? 34 : cast ? 38 : 39, hy = atk ? 30 : cast ? 17 : 21, ha = atk ? 0.34 : hit ? -0.24 : cast ? -0.3 : 0.02;
  if (die) { hx = 42; hy = 44; ha = 0.3; }
  if (!die) { car(g, 53, 52.6 + (step === 1 ? 1.4 : 0), -0.9, 14, 11, true); dot(g, 58.6, 46.4 + (step === 1 ? 1.4 : 0), 1.6, C('#ff4a3a')); }      // 뒤쪽에서 다시 솟은 꼬리 칸
  if (die) { car(g, 12, 53, -0.2, 17, 13, false); car(g, 25, 52, 0.2, 16, 13, false); popped(g, 20, 26, 0.95); }
  else { var b = step === 2 ? 1 : 0; car(g, 20, 51, -1.5, 17, 14, true); car(g, 16.6 - b, 37, -1.36, 16, 14.6, true); car(g, atk ? 25 : 21, atk ? 26 : 24.6, atk ? -0.3 : -0.72, 15.6, 15, true); }
  about(g, hx, hy, ha, 1, function () { turn(g, hx, hy, 0, 1, 1, function () {      // 기관차 머리: 앞등 하나가 놀란 눈, 앞 살이 이빨
    P(g, D('M-6 -13 L-7.4 -19.4 L4 -19.4 L3 -13 Z'), IR.a, 1.4, 0.9); P(g, R(-9, -21.4, 14.6, 3.8, 1.4), IR.A, 0.9, 0.8);
    P(g, R(-17, -13, 22, 25, 5), TR.A, 2.4, 1); P(g, R(-14, -9.6, 7, 8.4, 1.4), die ? '#4a3a40' : TR.win, 0.9, 0, 0.9);
    P(g, D('M-11 11 L17.6 8.6 L20 14 L15.4 13.4 L14 18.6 L10 13.8 L7 19.4 L3.6 14.2 L0 19 L-3 14.4 L-7 17.6 Z'), '#dfe3dc', 1, 0.7);
    P(g, circ(4, 0, 14), TR.a, 3.6, 1.3); P(g, circ(4.4, 0, 10.8), IR.A, 0, 0, 1);
    [0, 1, 2, 3, 4, 5].forEach(function (i) { var q = i / 6 * PI * 2 + 0.5; dot(g, 4.2 + Math.cos(q) * 12.5, Math.sin(q) * 12.5, 0.8, C(IR.br)); });
    if (die) fearEye(g, 4.6, 0, 7, 'die', { k: '#ffd76a' }); else if (hit) fearEye(g, 4.6, 0, 7.6, 'hit', { k: '#ffd76a' }); else fearEye(g, 4.6, 0, 8.6, pose, { w: '#ffe88e', dx: 2.6 });
  }); clock(g, hx - 10.6, hy + 5.4, 5, { fly: die }); });
  // 흙더미
  P(g, B([4, 60.6, 6, 55, 13, 52.4, 19, 55, 26, 52, 33, 55, 38, 60.6]), '#9a7450', 1.8, 1); if (!die) P(g, B([42, 60.6, 45, 56.4, 52, 57, 58, 56.4, 61, 60.6]), '#9a7450', 1.4, 0.9);
  [[10, 57], [21, 56.4], [30, 58.4]].forEach(function (q) { P(g, circ(q[0], q[1], 1.5), '#c09a6c', 0.5, 0.4, 0.8); });
}
add('lost_sandworm', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, p === 'cast' ? -57 : -60.4); wormP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p === 'atk' || p === 'cast') { halo(g, 50, 24, 24, '#ffe28a', 0.5); } }, lite: function (g, p) { if (p === 'die' || p === 'hit') return; var y = p === 'atk' ? 31 : p === 'cast' ? 22 : 21; halo(g, p === 'atk' ? 47 : 43, y, p === '' ? 11 : 17, '#ffe28a', p === '' ? 0.45 : 0.6); } });
wear('sandworm', { sprite: 'lost_sandworm', old: 'sandworm' });

function crate(g, x, y, w, h, c, a, door) {      // 화물칸 하나: 골 진 벽, 네 귀의 쇠
  turn(g, x, y, a || 0, 1, 1, function () { P(g, R(-w / 2, -h / 2, w, h, 1.8), c, Math.min(w, h) * 0.2, 1.1); for (var i = 1; i < 5; i++) { if (door && (i === 2 || i === 3)) continue; var q = -w / 2 + w * i / 5; line(g, [q, -h / 2 + 2.4, q, h / 2 - 2.4], css(sh1(m(c))), Math.max(0.9, w * 0.045)); }
    var k = Math.min(w, h) * 0.2; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { P(g, R(s[0] < 0 ? -w / 2 - 0.4 : w / 2 - k + 0.4, s[1] < 0 ? -h / 2 - 0.4 : h / 2 - k + 0.4, k, k, 0.8), IR.A, 0.4, 0.4, 0.8); }); });
}
function links(g, x0, y0, x1, y1, n) { for (var i = 0; i <= n; i++) { var t = i / n, a = Math.atan2(y1 - y0, x1 - x0); P(g, el(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 2.7, i % 2 ? 1.2 : 2, a), '#8a8f98', 0.6, 0.5, 0.9); } }
function cargoP(g, pose, step) {
  var atk = pose === 'atk', cast = pose === 'cast';
  if (pose === 'die') {
    crate(g, 17, 53, 21, 13, '#c4523f', 0.06); crate(g, 45, 53.6, 17, 12, '#4f8a80', -0.1); crate(g, 31, 41, 17, 11, '#d0a04a', 0.3); crate(g, 13, 41.4, 12, 10, IR.a, -0.24); fearEye(g, 10.6, 41, 2, 'die', { k: '#ffd76a' }); fearEye(g, 16, 40, 2, 'die', { k: '#ffd76a' }); popped(g, 36, 21, 0.9); clock(g, 47, 41, 4.6, { fly: 1 }); return;
  }
  [[23, step === 1 ? 2 : 0], [41, step === 2 ? 2 : 0]].forEach(function (l) { crate(g, l[0], 55 - l[1], 13, 10, IR.a); });
  upper(g, pose, function () {
    var L = cast ? [[9, 18], 0.3] : [[9.4, 49], 0], Rr = atk ? [[52, 48], -0.2] : cast ? [[55, 18], -0.3] : [[54.6, 49], 0];
    links(g, 11.4, 34, L[0][0], L[0][1], 4); crate(g, L[0][0], L[0][1], 12, 12, '#8a6440', L[1]);
    crate(g, 32, 40.6, 31, 24, '#c4523f', 0, 1); clock(g, 32.6, 41, 8);
    crate(g, 13, 29.6, 14, 13, '#4f8a80', cast ? 0.3 : -0.08); crate(g, 51.4, 29.6, 14, 13, '#d0a04a', cast ? -0.3 : 0.08);
    links(g, 53.4, 35, Rr[0][0], Rr[0][1], 4); crate(g, Rr[0][0], Rr[0][1], 13, 13, '#8a6440', Rr[1]);
    // 머리: 기관실. 창 둘이 눈이다
    P(g, D('M40 11 L39 4 L48 4 L47 11 Z'), IR.a, 1, 0.7); P(g, R(37.8, 2, 11.6, 3.6, 1.2), IR.A, 0.8, 0.7);
    P(g, R(19.6, 11, 27, 18, 3), IR.a, 3, 1.1); P(g, D('M16.4 13.6 Q17 7.6 33 7.4 Q49.6 7.6 50 13.6 L48 15 L18.4 15 Z'), IR.red, 1.6, 1);
    [[28.2, 21, 4], [40, 21, 3.7]].forEach(function (e, i) { P(g, R(e[0] - 5, e[1] - 5, 10, 10, 2), IR.A, 0, 0, 0.9); fearEye(g, e[0], e[1], e[2], pose, { s: i ? -1 : 1, w: '#ffe88e', k: pose === 'hit' ? '#ffe88e' : null }); });
    line(g, [30, 27.4, 39, 27.4], css(ink(m(IR.a))), 1.2);
  });
}
add('lost_ashGiant', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -60.6); cargoP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die') { halo(g, 41, 8, 7, '#d8d4cc', 0.8); halo(g, 33, 7, 6.4, '#d8d4cc', 0.7); } }, lite: function (g, p) { if (p === 'die' || p === 'hit') return; halo(g, 28.6, 22, 7, '#ffe28a', 0.4); halo(g, 39.6, 22, 7, '#ffe28a', 0.4); if (p === 'atk') curve(g, 60, 26, 64, 46, 44, 58, 'rgba(240,250,244,.8)', 2.4); } });
wear('ashGiant', { sprite: 'lost_ashGiant', old: 'ashGiant' });
// ── 앞날의 기계 셋 ──
var FU = { a: '#e0683f', A: '#9a3f2b', cr: '#f0e4c8', vis: '#23323a', cy: '#9ff4e4' };
function crabP(g, pose, step) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit';
  if (die) { popped(g, 34, 17, 0.9); g.translate(0, 3); }
  beast(g, die || hit ? '' : pose, step, function () {
    var y = hit ? 8 : die ? 3 : 0;      // 맞으면 접시를 닫고 숨는다
    if (!hit && !die) {
      [[12, 1], [20, 2], [44, 1], [52, 2]].forEach(function (l, i) { var s = i < 2 ? -1 : 1, up = step === l[1] ? 2 : 0, x = l[0]; [[css(ink(m(IR.a))), 4.4], [C(IR.a), 2.4]].forEach(function (q) { line(g, [x + s * -2, 48, x + s * 4, 52 - up, x + s * 3, 59 - up], q[0], q[1]); }); });
    }
    function arm(x0, y0, x1, y1, x2, y2, a, s) { [[css(ink(m(IR.a))), 6], [C(IR.a), 3.8]].forEach(function (q) { line(g, [x0, y0, x1, y1, x2, y2], q[0], q[1]); }); P(g, circ(x1, y1, 2.8), IR.h, 0.8, 0.6); g.save(); g.translate(x2, y2); g.scale(s, 1); pincer(g, 0, 0, a, 0.98, atk ? 3.4 : 2.4, FU.a); g.restore(); }
    if (!hit && !die) { if (atk) { arm(14, 44, 6, 38, 9, 30, -1.25, 1); } else arm(14, 44, cast ? 5 : 5.6, cast ? 34 : 37, 9, cast ? 20 : 25, -1.3, cast ? -1 : -1); }
    if (die) { g.save(); g.translate(8, 52); g.rotate(0.3); pincer(g, 0, 0, 0, 0.85, 0, FU.a); g.restore(); }
    P(g, D('M9 ' + (47 + y * 0.4) + ' Q32 ' + (43 + y * 0.4) + ' 55 ' + (47 + y * 0.4) + ' Q51 57.6 32 58 Q13 57.6 9 ' + (47 + y * 0.4) + ' Z'), IR.A, 2.4, 0.9);
    if (!hit && !die) { P(g, D('M11 39 Q32 34 53 39 L53 48 Q32 53.6 11 48 Z'), FU.vis, 0, 0, 1.1); [[25.6, 44, 5], [40, 44, 5]].forEach(function (e, i) { fearEye(g, e[0], e[1], e[2], pose, { w: FU.cy, p: '#17363c', s: i ? -1 : 1 }); }); }
    if (die) { P(g, D('M12 46 Q32 43 52 46 L51 52 Q32 55 13 52 Z'), FU.vis, 0, 0, 1.1); fearEye(g, 26, 49, 2.6, 'die', { k: FU.cy }); fearEye(g, 39, 49, 2.6, 'die', { k: FU.cy }); }
    var t = hit ? 9 : die ? 7 : cast ? -2 : 0; g.save(); g.translate(0, t);
    P(g, D('M5 39.4 Q5.6 23 32 21.4 Q58.4 23 59 39.4 Q58 43.4 52 42 Q32 37 12 42 Q6 43.4 5 39.4 Z'), FU.a, 4, 1.3, 1.1, function (g) { E(g, 17.4, 29, 4.4, 1.6, -0.5); });
    inside(g, D('M5 39.4 Q5.6 23 32 21.4 Q58.4 23 59 39.4 Q58 43.4 52 42 Q32 37 12 42 Q6 43.4 5 39.4 Z'), function () { curve(g, 4, 38.4, 32, 30.6, 60, 38.4, C(FU.cr), 2.2); });
    P(g, el(32, 24, 9.4, 3.4), IR.a, 1, 0.7); clock(g, 32, 20.6, 7.4, { fly: die }); g.restore();
    if (!hit && !die) { if (atk) arm(48, 46, 53, 52, 45, 52.4, 0, 1); else arm(50, 44, cast ? 59 : 58.4, cast ? 34 : 37, 55, cast ? 20 : 25, -1.3, 1); }
  });
}
add('lost_crab', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.87, 0.87); g.translate(-32, -60); crabP(g, p, s); }, glow: lostGlow, lite: function (g, p) { if (p === 'die') return; if (p === 'hit') { shine(g, 14, 32, 4, '#ffffff'); shine(g, 50, 30, 3, '#ffffff'); return; } halo(g, 26, 45.4, 8, '#8ffbe6', 0.4); halo(g, 39.4, 45.4, 8, '#8ffbe6', 0.4); if (p === 'cast') halo(g, 32, 30, 24, '#8ffbe6', 0.35); } });
wear('crab', { sprite: 'lost_crab', old: 'crab' });

var PL = { a: '#e6b23c', A: '#a87722', blade: '#b9ccd4', snow: '#f2f8fb', ice: '#8fd4ea', ICE: '#4a9cc0' };
function shovel(g, x, y, a, s) {      // 눈삽 손: 우묵한 강철 날에 눈이 담겼다
  turn(g, x, y, a, s, s, function () { P(g, cap(0, -11, 0, 0, 2.2), IR.a, 0.9, 0.6); P(g, B([-10, 0, -3, 4, 4, 1, 10, 3, 9, -3, 3, -6, -3, -5, -9, -4]), PL.snow, 1.6, 0.6); P(g, D('M-10.6 0 Q0 4 10.6 0 L9 13.4 Q0 17.4 -9 13.4 Z'), PL.blade, 2.4, 1.2); line(g, [-3.6, 5, -3.2, 13], css(sh1(m(PL.blade))), 1); line(g, [3.6, 5, 3.2, 13], css(sh1(m(PL.blade))), 1); });
}
function plowBody(g, pose, step) {      // 들판 보스(눈삽 거인)도 이 몸을 키워 쓴다
  var cast = pose === 'cast', atk = pose === 'atk';
  P(g, R(14, 50, 36, 10.4, 5), IR.A, 1.8, 0.8); [[20, 55.2], [28, 55.2], [36, 55.2], [44, 55.2]].forEach(function (q, i) { P(g, circ(q[0], q[1], 3), IR.h, 0.8, 0.5, 0.9); line(g, [q[0], q[1], q[0] + Math.cos(step * 1.2 + i) * 2, q[1] + Math.sin(step * 1.2 + i) * 2], css(ink(m(IR.a))), 0.8); });
  upper(g, pose, function () {
    if (cast) shovel(g, 9, 22, PI + 0.25, 0.86); else shovel(g, 9.4, 42, 0.16, 0.86);
    P(g, R(14, 16, 36, 36, 5), PL.a, 4, 1.3); inside(g, R(14, 16, 36, 36, 5), function () { for (var i = 0; i < 8; i++) { g.beginPath(); poly(g, [12 + i * 7, 52, 15.4 + i * 7, 52, 19.4 + i * 7, 46.4, 16 + i * 7, 46.4]); g.fillStyle = C('#3a3438'); g.fill(); } }); line(g, [14.6, 46, 49.6, 46], css(ink(m(PL.a))), 1);
    P(g, R(18.4, 20.4, 29, 14.6, 3.6), FU.vis, 0, 0, 1.2); [[27, 27.8, 5], [39.6, 27.8, 4.7]].forEach(function (e, i) { fearEye(g, e[0], e[1], e[2], pose, { w: PL.ice, p: '#17303c', s: i ? -1 : 1, k: pose === 'hit' ? PL.ice : null }); });
    clock(g, 32.6, 40.6, 5.6);
    P(g, R(28.4, 6.8, 7.4, 6.4, 3), '#f07a34', 1.4, 1); P(g, B([12, 17, 14, 11.6, 22, 12.4, 28, 10.6, 36, 11.8, 44, 10.4, 51, 13, 52, 18.6, 46, 17.4, 42, 21.4, 37, 17.6, 28, 18, 23, 21, 19, 17.6]), PL.snow, 2, 0.8);
    if (cast) shovel(g, 54.6, 22, PI - 0.25, 0.86); else if (atk) shovel(g, 51, 40, -0.9, 0.96); else shovel(g, 54.6, 42, -0.16, 0.86);
  });
}
function plowP(g, pose, step) {
  if (pose === 'die') { popped(g, 40, 22, 0.95); P(g, B([4, 60.6, 8, 54, 20, 52, 44, 53, 58, 55, 61, 60.6]), PL.snow, 2, 0.8); g.save(); g.translate(26, 47); g.rotate(-0.32); g.scale(0.72, 0.72); g.translate(-32, -34); P(g, R(14, 16, 36, 36, 5), PL.a, 4, 1.3); P(g, R(18.4, 20.4, 29, 14.6, 3.6), FU.vis, 0, 0, 1.2); fearEye(g, 27, 27.8, 4, 'die', { k: PL.ice }); fearEye(g, 40, 27.8, 4, 'die', { k: PL.ice }); clock(g, 32, 43, 6, { fly: 1 }); g.restore(); shovel(g, 50, 46, 0.5, 0.8); return; }
  plowBody(g, pose, step);
}
add('lost_iceGolem', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, -60.4); plowP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die') halo(g, 32, 8, 12, '#ff9a44', p === 'cast' ? 0.8 : 0.5); }, lite: function (g, p) { if (p === 'die') return; halo(g, 32, 10.4, 6, '#ffd08a', 0.6); if (p !== 'hit') { halo(g, 27, 29, 7, '#a8ecff', 0.35); halo(g, 39.6, 29, 7, '#a8ecff', 0.35); } if (p === 'cast') [[8, 12], [58, 10], [20, 4], [46, 5]].forEach(function (q) { shine(g, q[0], q[1], 2.6, '#ffffff', 0.9); }); } });
wear('iceGolem', { sprite: 'lost_iceGolem', old: 'iceGolem' });

function icicle(g, x, y, w, h, a) { turn(g, x, y, a || 0, 1, 1, function () { P(g, V([-w / 2, 1, -w * 0.42, -h * 0.6, 0, -h, w * 0.46, -h * 0.52, w / 2, 1]), PL.ice, w * 0.24, 1.1); flat(g, V([-w * 0.24, 0, -w * 0.2, -h * 0.56, 0, -h * 0.84, 0, 0]), '#d4f3fb'); }); }
function thornP(g, pose, step) {
  var die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk', k = cast ? 1.16 : atk ? 1.1 : pose === 'hit' ? 0.86 : 1;
  if (die) { popped(g, 34, 20, 0.95); icicle(g, 12, 58, 8, 17, -1.2); icicle(g, 52, 59, 7, 14, 1.3); }
  beast(g, die ? '' : pose, step, function () {
    if (!die) { icicle(g, 19.6, 32, 10, 21 * k, -0.34); icicle(g, 44.6, 32, 10, 19 * k, 0.38); icicle(g, 38, 31, 11, 25 * k, 0.12); icicle(g, 28.6, 32, 13, 29.4 * k, -0.08); }
    [[17, 1], [46, 2]].forEach(function (l) { P(g, R(l[0] - 4, 52 - (step === l[1] ? 2 : 0), 9, 8.4, 2), IR.A, 1.2, 0.7); });
    P(g, R(9.4, 31, 45, 24, 5), '#4f96a8', 3.6, 1.2); P(g, D('M6.6 34 L8 27.4 Q32 25 56 27.4 L57.4 34 Q32 31 6.6 34 Z'), '#e8f2f0', 1.6, 0.9);
    [[13, 33, 6], [19, 32.4, 4], [47, 32.6, 7], [52, 33.4, 4]].forEach(function (q) { P(g, V([q[0] - 1.8, q[1], q[0] + 1.8, q[1], q[0], q[1] + q[2]]), '#d4f3fb', 0.4, 0, 0.8); });
    P(g, circ(25.6, 43.4, 9), IR.a, 1.6, 0.9); P(g, circ(25.6, 43.4, 7), FU.vis, 0, 0, 0.9); fearEye(g, 26, 43.4, 5, pose, { w: '#fff0b8', k: die || pose === 'hit' ? '#fff0b8' : null });
    clock(g, 44, 42.4, 6.4, { fly: die }); line(g, [38, 51.6, 50, 51.6], css(ink(m('#4f96a8'))), 1); line(g, [40, 51.6, 41, 51.6], C('#ff7a5a'), 1.6);
    if (cast) { icicle(g, 57, 60, 6, 15, 0.1); icicle(g, 7, 60, 6, 13, -0.1); } if (atk) { icicle(g, 57, 59, 8, 22, 0.34); }
  });
}
add('lost_iceThorn', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.94, 0.94); g.translate(-32, -60.4); thornP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die') halo(g, 32, 20, 22, '#8fe0ff', p === 'cast' ? 0.7 : 0.4); }, lite: function (g, p) { if (p === 'die') return; shine(g, 27, 13, p === 'cast' ? 4.4 : 2.6, '#ffffff', 0.95); shine(g, 47, 22, 2, '#ffffff', 0.9); if (p === 'cast') halo(g, 32, 24, 22, '#c8f2ff', 0.4); } });
wear('iceThorn', { sprite: 'lost_iceThorn', old: 'iceThorn' });
// ───────── 별지기의 파수꾼 여섯 (꿈씨 가족과 한식구: 옆으로 넓은 둥근 세모 얼굴 · 가운데로 모인 알약 눈 · 정수리의 가는 줄 끝에 별) ─────────
//   마음: 'grin' 새빨간 눈과 빨간 테 · 'clear' 까만 눈과 하늘색 테 (30화 뒤) · 'dim' 꺼진 별
function dimC(c, mood) { return mood === 'dim' ? mix(m(c), [128, 134, 148], 0.76) : m(c); }
function starEyes(g, x, y, gap, s, mood, pose) {
  [-1, 1].forEach(function (k) {
    turn(g, x + k * gap, y, 0, s, s, function () {
      if (pose === 'die') { curve(g, -2.7, -0.4, 0, 3.4, 2.7, -0.4, '#2a1c20', 1.5); return; }      // 쓰러지면 처음으로 눈을 감는다
      if (mood === 'grin') { var w = 2.6, h = pose === 'hit' ? 2.8 : pose === 'cast' ? 6 : 5.4; g.beginPath(); RR(g, -w - 0.9, -h - 0.9, w * 2 + 1.8, h * 2 + 1.8, w + 0.9); g.fillStyle = '#30040c'; g.fill(); inside(g, R(-w, -h, w * 2, h * 2, w), function () { g.fillStyle = '#ff1228'; g.fillRect(-4, -8, 8, 16); g.beginPath(); E(g, 0, h * 0.5, w, h * 0.7); g.fillStyle = '#ff5a30'; g.fill(); g.beginPath(); E(g, 0, 0, 1.05, h * 0.82); g.fillStyle = '#22000a'; g.fill(); }); dot(g, -w * 0.35, -h * 0.62, 0.8, '#fff2ee'); return; }
      var h2 = pose === 'hit' ? 1.2 : 4.1; g.beginPath(); RR(g, -1.6, -h2, 3.2, h2 * 2, 1.6); g.fillStyle = mood === 'dim' ? '#4c505c' : '#1e161a'; g.fill(); if (h2 > 2 && mood !== 'dim') dot(g, 0.1, -2.5, 0.8, '#ffffff');
    });
  });
}
function wire(g, l, mood) { [[mood === 'grin' ? '#ff4a58' : '#8fd4ff', 3.6], ['#17121a', 1.7]].forEach(function (q) { g.beginPath(); g.moveTo(l[0], l[1]); g.bezierCurveTo(l[2], l[3], l[4], l[5], l[6], l[7]); g.lineCap = 'round'; g.lineWidth = q[1]; g.strokeStyle = q[0]; g.stroke(); }); }      // 뒤 층(glow)에 그린다
function topStar(g, x, y, r, c, mood, a) { P(g, function (g) { K.star5(g, x, y, r, a || 0.2); }, dimC(c, mood), 1, 1, 0.9); }
function cheeks(g, l, r, c, mood) { l.forEach(function (p) { g.save(); g.translate(p[0], p[1]); g.scale(1.25, 1); halo(g, 0, 0, r, c, mood === 'dim' ? 0.4 : 0.9); g.restore(); }); }
function starGlow(g, mood, y, pose) { if (pose === 'die') { if (mood !== 'dim') halo(g, 32, 40, 28, '#fff0b8', 0.5); return; } if (mood === 'grin') halo(g, 32, y || 34, 29, '#ff2438', 0.32); else if (mood === 'clear') halo(g, 32, y || 34, 30, '#fff0b8', 0.42); }
function starLite(g, mood, pose, x, y, gap, r) { if (pose === 'die' || mood === 'dim') return; if (mood === 'grin') [-1, 1].forEach(function (k) { halo(g, x + k * gap, y, r * (pose === 'cast' ? 1.5 : 1), '#ff1c30', 0.42); }); else { shine(g, 7, 18, 2.4, '#ffffff', 0.95); shine(g, 58, 14, 3, '#ffffff', 0.95); } }
function lit(g, x, y, mood) { if (mood === 'dim') return; halo(g, x, y, 15, '#ffe68a', 0.75); shine(g, x + 9, y - 8, 3, '#fff6cc', 0.95); shine(g, x - 9, y - 5, 2.2, '#fff6cc', 0.95); }      // 쓰러짐: 눈이 풀리고 별이 켜진다
function fit(o, s) { ['draw', 'glow', 'lite'].forEach(function (k) { var f = o[k]; if (f) o[k] = function (g, p, st) { g.save(); g.translate(32, 60); g.scale(s, s); g.translate(-32, -60); f(g, p, st); g.restore(); }; }); return o; }
function stars(name, key, make) { [['', 'grin'], ['_clear', 'clear'], ['_dim', 'dim']].forEach(function (q) { var o = fit(make(q[1]), key); o.g = q[1] === 'grin' ? 'starRed' : 'star'; add('star_' + name + q[0], o); }); wear(name, { sprite: 'star_' + name, old: name }); }

// 별 연: 방패연. 가운데 방구멍이 입, 어깨에 뾰족한 귀, 꼬리 셋
stars('harpy', 0.86, function (M) {
  var c = function (q) { return dimC(q, M); };
  function pos(g, pose, fn) { var a = pose === 'atk' ? 0.42 : pose === 'hit' ? -0.34 : pose === 'cast' ? -0.06 : 0.13; g.save(); if (pose === 'die') { g.translate(32, 48); g.rotate(1.35); g.scale(0.72, 0.72); } else { g.translate(pose === 'atk' ? 36 : 33, pose === 'atk' ? 32 : 29); g.rotate(a); } g.translate(-32, -28); fn(); g.restore(); }
  return { glow: function (g, p) { starGlow(g, M, 32, p); pos(g, p, function () { wire(g, [32, 9, 33, -1, 39, -4, 45, 1], M); }); },
    lite: function (g, p) { pos(g, p, function () { starLite(g, M, p, 32, 25, 5.6, 7); if (p === 'die') lit(g, 45.6, 2, M); }); if (p === 'atk' && M !== 'dim') { line(g, [6, 12, 17, 19], 'rgba(255,250,240,.75)', 1.6); line(g, [4, 24, 13, 29], 'rgba(255,250,240,.75)', 1.6); } },
    draw: function (g, pose, step) {
      var w = pose === 'cast' ? 3 : step === 1 ? -2 : step === 2 ? 2 : 0;
      pos(g, pose, function () {
        [[21, '#6fb8ea', -5], [32, '#f28a9c', 0], [43, '#a9cf4e', 4]].forEach(function (t, i) { var x = t[0], k = pose === 'atk' ? -7 : 0; P(g, D('M' + (x - 2.6) + ' 46 Q' + (x - 9 + w + k) + ' 51 ' + (x - 3 + k * 1.4) + ' 53.6 Q' + (x + 3 - w + k) + ' 57 ' + (x - 5 + t[2] + k * 2) + ' 61 L' + (x + 1 + t[2] + k * 2) + ' 61.4 Q' + (x + 9 - w + k) + ' 57 ' + (x + 3 + k * 1.4) + ' 53.4 Q' + (x - 3 + w + k) + ' 50 ' + (x + 2.6) + ' 44 Z'), c(t[1]), 1.2, 0.8); });
        var f = R(14, 7, 36, 41, 2.4); P(g, f, c('#fdeaae'), 3.4, 1.2);
        inside(g, f, function () { flat(g, D('M10 4 L54 4 L54 13 Q32 19 10 13 Z'), c('#f28a9c')); [[14, 7, 50, 48], [50, 7, 14, 48], [32, 7, 32, 48], [14, 27.5, 50, 27.5]].forEach(function (l) { line(g, l, css(mix(c('#d9b66a'), c('#fdeaae'), 0.35)), 1.3); }); flat(g, D('M12 50 L12 38 Q23 39 25 50 Z'), c('#a9cf4e')); flat(g, D('M52 50 L52 38 Q41 39 39 50 Z'), c('#6fb8ea')); cheeks(g, [[21.4, 31.6], [42.6, 31.6]], 5.6, '#f0762f', M); });
        g.beginPath(); f(g); g.lineWidth = 1.05; g.strokeStyle = css(ink(m('#fdeaae'))); g.stroke();
        P(g, circ(32, 36, 4.4), c('#c98a3a'), 0.7, 0.6); dot(g, 32, 36, 2.9, '#241418');      // 방구멍
        starEyes(g, 32, 24.8, 5.6, 1.12, M, pose); topStar(g, 45.6, 2, 5.8, '#ffd84e', M);
        // 말랑한 두 손
        if (pose !== 'die') { P(g, el(11.6, pose === 'cast' ? 22 : 31, 4.4, 3.4, 0.5), c('#fbdc8c'), 1, 0.8); P(g, el(52.4, pose === 'cast' ? 22 : pose === 'atk' ? 27 : 33, 4.4, 3.4, -0.5), c('#fbdc8c'), 1, 0.8); }
      });
    } };
});
// 별 바람개비: 종이 날개 넷 가운데에 웃는 얼굴
stars('gust', 0.92, function (M) {
  var c = function (q) { return dimC(q, M); }, W = ['#f49ab0', '#ffd84e', '#a9d858', '#7cc4f0'];
  return { glow: function (g, p) { starGlow(g, M, 28, p); if (p !== 'die') wire(g, [31, 17, 31, 6, 38, 1, 45, 6], M); },
    lite: function (g, p) { if (p !== 'die') starLite(g, M, p, 32, 26.6, 4.2, 6); else lit(g, 47.4, 37, M); if (M !== 'dim' && (p === 'cast' || p === 'atk' || !p)) { var a = p ? 0.9 : 0.5; g.lineCap = 'round'; [[27.6, 3.6, 4.6], [27.6, 0.5, 1.5]].forEach(function (q) { g.beginPath(); g.arc(32, 27, q[0] + (p === 'cast' ? 1.6 : 0), q[1], q[2]); g.lineWidth = 1.8; g.strokeStyle = 'rgba(255,255,255,' + a + ')'; g.stroke(); }); } },
    draw: function (g, pose, step) {
      var die = pose === 'die', rot = (step ? step * 0.5 : 0) + (pose === 'atk' ? 0.75 : pose === 'cast' ? 0.4 : pose === 'hit' ? -0.35 : 0);
      if (die) { g.translate(32, 45); g.rotate(0.5); g.scale(0.72, 0.72); g.translate(-32, -29); }
      else { P(g, cap(32, 38, pose === 'atk' ? 27 : 32, 58, 1.7), c('#e9d9b4'), 1, 0.6); topStar(g, pose === 'atk' ? 27 : 32, 57, 4.4, '#f49ab0', M, 0); }
      g.save(); g.translate(32, 27); g.rotate(rot);
      for (var i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); if (die && i === 1) g.translate(14, 10); P(g, D('M0 0 L-1.6 -23 Q12 -24.6 19.4 -13.4 Q12 -13 0 0 Z'), c(W[i]), 2.4, 1.1); P(g, D('M0 0 L-1.6 -23 Q3 -13 0 0 Z'), sh1(c(W[i])), 0.6, 0.4, 0.9); g.restore(); }
      g.restore();
      var hd = D('M32 14 C41 14 46.4 20.6 47 27 C47.6 34 41 37 32 37 C23 37 16.4 34 17 27 C17.6 20.6 23 14 32 14 Z'); P(g, hd, c('#fdf0c4'), 2.8, 1.1); inside(g, hd, function () { cheeks(g, [[22.4, 32], [41.6, 32]], 5, '#f2788e', M); });
      starEyes(g, 32, 25.6, 4.2, 0.92, M, pose); if (!die) { if (pose === 'cast') P(g, circ(32, 33.6, 2), '#6a2030', 0, 0, 0.9); else curve(g, 28.6, 32.6, 32, 35.6, 35.4, 32.6, '#3a1c22', 1.3); }
      topStar(g, 45.8, die ? 9 : 6.6, 5.4, '#4a8ce0', M);
    } };
});
// 별 등불: 얼음 갓을 쓴 등불. 안의 하늘빛 불꽃이 얼굴이다
stars('frostWisp', 0.88, function (M) {
  var c = function (q) { return dimC(q, M); };
  function pos(g, pose, step, fn) { g.save(); if (pose === 'die') { g.translate(33, 46); g.rotate(1.1); g.scale(0.84, 0.84); g.translate(-32, -36); } else { g.translate(32, 10); g.rotate(pose === 'atk' ? -0.16 : pose === 'hit' ? 0.24 : step === 1 ? 0.05 : step === 2 ? -0.05 : 0); g.translate(-32, -10 + (pose === 'atk' ? 1.4 : 0)); } fn(); g.restore(); }
  return { glow: function (g, p) { starGlow(g, M, 38, p); if (M !== 'dim') halo(g, 32, 38, 26, '#7fd8ff', p === 'cast' ? 0.7 : 0.45); pos(g, p, 0, function () { wire(g, [32, 12, 32, 2, 25, 0, 19, 5], M); }); },
    lite: function (g, p) { pos(g, p, 0, function () { if (M !== 'dim' && p !== 'die') halo(g, 32, 40, 14, '#d8f6ff', p === 'cast' ? 0.5 : 0.26); starLite(g, M, p, 32, 38.6, 5, 6.6); if (p === 'die') lit(g, 18.6, 5.8, M); }); if (p === 'cast' && M !== 'dim') [[8, 40], [56, 38], [12, 56], [53, 55]].forEach(function (q) { shine(g, q[0], q[1], 2.6, '#e6faff', 0.95); }); },
    draw: function (g, pose, step) { pos(g, pose, step, function () {
      P(g, cap(32, 52, 32, 56, 1.4), c('#f49ab0'), 0.6, 0.4); P(g, D('M28.8 55.4 L35.2 55.4 L37 61 L27 61 Z'), c('#f49ab0'), 0.8, 0.6);      // 술
      [[14.6, 41, 0.5], [49.4, 41, -0.5]].forEach(function (q) { P(g, el(q[0], q[1] + (pose === 'cast' ? -7 : pose === 'atk' && q[0] > 32 ? -4 : 0), 4.2, 3.2, q[2]), c('#a8e0f6'), 1, 0.8); });
      var b = D('M20 27 Q14.6 33 15.4 40 Q16.4 49 24 53 L40 53 Q47.6 49 48.6 40 Q49.4 33 44 27 Z'); P(g, b, c('#4c8fc4'), 3, 1.1);
      var f = D('M32 24 Q34 28 40 30 Q46 34 45.4 41 Q44.4 49.6 32 50 Q19.6 49.6 18.6 41 Q18 34 25 31 Q31 28 32 24 Z'); P(g, f, c(M === 'dim' ? '#8a96a8' : '#b8ecff'), 2.2, 1.1, 0.9); inside(g, f, function () { halo(g, 31, 37, 13, M === 'dim' ? '#a4acb8' : '#ffffff', 0.7); cheeks(g, [[22.6, 44], [41.4, 44]], 4.4, '#ff8cab', M); });
      starEyes(g, 32, 38.6, 5, 1, M, pose);
      P(g, R(23, 50.6, 18, 4.4, 2), c('#d8a84a'), 1, 0.8);
      // 얼음 갓: 챙에서 고드름이 내려온다
      [[13, 7], [18.4, 4], [45, 4.4], [50.6, 7.6]].forEach(function (q) { P(g, V([q[0] - 2.2, 25, q[0] + 2.2, 25, q[0], 26 + q[1]]), c('#d9f5fd'), 0.8, 0.4, 0.9); });
      P(g, D('M5.4 25.4 Q18 21.4 24 12 Q32 8 40 12 Q46 21.4 58.6 25.4 Q58 28.6 54 28 Q32 22.6 10 28 Q6 28.6 5.4 25.4 Z'), c('#c2edfa'), 2.8, 1.3, 1.1, function (g) { E(g, 25.6, 17, 1.6, 3.6, 0.5); });
      curve(g, 22.6, 14.8, 32, 11.6, 41.4, 14.8, css(c('#6fb8dc')), 1.6);
      topStar(g, 18.6, 5.8, 5.6, '#ffd84e', M);
    }); } };
});
at('frostWisp', [17], { sprite: 'star_frostWisp_dim', name: '꺼진 등불' });
// 별 번개지기: 구름을 이고 선 작은 별 아이
function kid(o, M) { return N.dream.make(Object.assign({ st: 0, side: 0, ear: 'none', gap: 3.7 }, o), M); }
stars('stormcaller', 0.92, function (M) {
  var c = function (q) { return dimC(q, M); }, k = kid({ a: '#ffe9a6', A: '#e0b45a', h: '#fffbe0', c: '#f2788e', s: 0.86 }, M), kz = kid({ a: '#ffe9a6', A: '#e0b45a', h: '#fffbe0', c: '#f2788e', s: 0.86 }, 'shut');
  function bolt(g, x, y, s, a) { turn(g, x, y, a, s, s, function () { P(g, V([1.6, -8, -4.6, 1, -0.6, 1, -2.6, 8.6, 5, -2, 1, -2, 4.6, -8]), c('#ffd21e'), 1, 0.9); }); }
  function cloud(pose) { return pose === 'atk' ? [3, 1] : pose === 'hit' ? [-3, 2] : pose === 'cast' ? [0, -2] : [0, 0]; }
  return { glow: function (g, p) { starGlow(g, M, 38, p); if (p === 'die') return; var q = cloud(p); g.save(); g.translate(q[0], q[1]); wire(g, [32, 10, 34, 1, 40, -1, 47, 5], M); g.restore(); },
    lite: function (g, p) { if (k.lite) { if (M === 'grin' && p !== 'die') k.lite(g, p); else if (M === 'clear') starLite(g, M, p, 0, 0, 0, 0); } if (p === 'die') lit(g, 49, 43, M); if (p === 'cast' && M !== 'dim') { halo(g, 32, 18, 26, '#fff2a0', 0.5); } },
    draw: function (g, pose, step) {
      (pose === 'die' && M !== 'dim' ? kz : k).draw(g, pose === 'die' && M !== 'dim' ? 'hit' : pose, step); var q = cloud(pose), die = pose === 'die'; 
      g.save(); g.translate(q[0], q[1]); if (die) { g.translate(4, 41); g.scale(0.94, 0.8); }
      if (!die) { bolt(g, 9.4, 34.4, pose === 'cast' ? 0.9 : 0.62, 0.2); bolt(g, 55, 35, pose === 'cast' ? 0.9 : 0.62, -0.1); }
      var cl = function (g) { [[14, 21, 8.6], [23, 13.4, 9.6], [36, 11.6, 10.6], [48.4, 18.4, 9.4], [53, 24, 6.4], [40, 23, 8.4], [27, 23.6, 8], [10, 25, 5.6]].forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); E(g, q[0], q[1], q[2], q[2]); }); };      // 뭉게구름 한 덩이
      g.beginPath(); cl(g); g.lineWidth = 2.1; g.strokeStyle = css(ink(c('#c4d0ea'))); g.stroke(); flat(g, cl, c('#8f9ccc'));
      g.save(); g.beginPath(); cl(g); g.clip(); g.translate(-1.4, -4.6); flat(g, cl, c('#d3dcf0')); g.translate(-1.6, -5.4); flat(g, cl, c('#f3f6fc')); g.restore();
      if (!die) bolt(g, 33, 24, pose === 'cast' ? 1.35 : 1.05, 0.12);
      topStar(g, 47.6, die ? 3 : 5.8, 5.4, '#ffd84e', M); g.restore();
      if (pose === 'atk') bolt(g, 53, 47, 1.15, -1); else if (!die) bolt(g, 11, 45.6, 0.8, 0.3);
    } };
});
// 별 샘지기: 물동이를 인 별 아이
stars('spring', 0.92, function (M) {
  var c = function (q) { return dimC(q, M); }, k = kid({ a: '#93dcc4', A: '#58ab98', h: '#d8f8ea', c: '#ff9a86', s: 0.8 }, M), kz = kid({ a: '#93dcc4', A: '#58ab98', h: '#d8f8ea', c: '#ff9a86', s: 0.8 }, 'shut'), wat = '#6cc8f2';
  return { glow: function (g, p) { starGlow(g, M, 38, p); if (p !== 'die') { if (M !== 'dim') halo(g, 32, 10, 16, '#8fe0ff', p === 'cast' ? 0.7 : 0.4); } },
    lite: function (g, p) { if (M === 'grin' && p !== 'die') k.lite(g, p); else if (M === 'clear') starLite(g, M, p, 0, 0, 0, 0); if (p === 'die') lit(g, 50, 45, M); if (M !== 'dim' && p === 'cast') { halo(g, 32, 10, 20, '#c6f2ff', 0.5); [[12, 18], [52, 18], [20, 4], [45, 4]].forEach(function (q) { dot(g, q[0], q[1], 1.6, 'rgba(190,238,255,.95)'); }); } },
    draw: function (g, pose, step) {
      (pose === 'die' && M !== 'dim' ? kz : k).draw(g, pose === 'die' && M !== 'dim' ? 'hit' : pose, step); var die = pose === 'die', a = pose === 'atk' ? 0.36 : pose === 'hit' ? -0.22 : step === 1 ? 0.05 : step === 2 ? -0.05 : 0.04;
      g.save(); if (die) { g.translate(50, 50); g.rotate(1.5); g.scale(0.8, 0.8); g.translate(-32, -16); } else { g.translate(pose === 'atk' ? 35 : 32.4, 27); g.rotate(a); g.translate(-32, -27); }
      if (!die) P(g, D('M22 25 Q32 21.4 42 25 Q43.6 29.4 40 30 Q32 27 24 30 Q20.4 29.4 22 25 Z'), c('#f2708a'), 1.2, 0.8);      // 똬리
      var jar = D('M24 25.6 Q13.6 21 14.6 13.4 Q15.6 8 21 6 L43 6 Q48.4 8 49.4 13.4 Q50.4 21 40 25.6 Q32 27.4 24 25.6 Z'); P(g, jar, c('#b8683c'), 3.2, 1.2, 1.05, function (g) { E(g, 20, 12.4, 1.5, 3, 0.5); }); inside(g, jar, function () { curve(g, 13, 14, 32, 19.4, 51, 14, C('#f3d9a4'), 1.8); }); line(g, [15, 14.6, 15, 14.7], css(c('#b8683c')), 1);
      P(g, el(32, 6, 11.6, 3.4), c('#8a4a2c'), 0.8, 0.6); flat(g, el(32, 6.2, 9.4, 2.2), c(wat)); 
      if (!die) { P(g, D('M39 5 Q46 2.6 47.4 8 Q50.6 12 48.6 18 Q45.4 19.6 44.8 15.4 Q45.4 9.4 39 8.4 Z'), c(wat), 1, 0.8); P(g, el(48.4, 23.6, 1.7, 2.4), c(wat), 0.5, 0.5, 0.8); if (pose === 'atk') P(g, D('M42 4 Q56 0 60 12 Q56 10 52 14 Q50 8 42 8 Z'), c(wat), 1, 0.8); }
      topStar(g, 26, 17.4, 3.6, '#ffd84e', M, 0);
      g.restore();
      if (die) P(g, B([24, 61, 34, 57.6, 50, 57, 60, 59, 58, 62, 30, 62]), c(wat), 1, 0.8);
    } };
});
// 금빛 별똥: 꼬리를 끌고 달아나는 별똥
stars('goldSlime', 0.95, function (M) {
  var c = function (q) { return dimC(q, M); };
  function pos(g, pose, step, fn) { g.save(); if (pose === 'die') { g.translate(36, 45); g.scale(0.9, 0.78); } else { g.translate(pose === 'atk' ? 41 : 38, 33 - (step ? 2.4 : 0)); g.rotate(pose === 'atk' ? 0.34 : pose === 'hit' ? -0.3 : 0.17); } fn(); g.restore(); }
  function fat(g, r, w) { var i, q, x, y, p = []; for (i = 0; i < 5; i++) { q = i / 5 * PI * 2; p.push([Math.sin(q) * r, -Math.cos(q) * r, q]); } for (i = 0; i < 5; i++) { var A = p[i], q2 = A[2] + PI / 5, k = r * 0.66, d = w * 0.5; x = Math.sin(A[2] - 0.2) * r * 0.93; y = -Math.cos(A[2] - 0.2) * r * 0.93; g[i ? 'lineTo' : 'moveTo'](x, y); g.quadraticCurveTo(A[0] * 1.04, A[1] * 1.04, Math.sin(A[2] + 0.2) * r * 0.93, -Math.cos(A[2] + 0.2) * r * 0.93); g.quadraticCurveTo(Math.sin(q2) * k * 0.9, -Math.cos(q2) * k * 0.9, Math.sin(q2 + PI / 5 - 0.2) * r * 0.93, -Math.cos(q2 + PI / 5 - 0.2) * r * 0.93); } g.closePath(); }
  return { glow: function (g, p) { halo(g, 36, 34, 28, '#ffe07a', p === 'cast' ? 0.8 : 0.55); starGlow(g, M, 34, p); },
    lite: function (g, p) { pos(g, p, 0, function () { starLite(g, M, p, 1, -1, 4.4, 6.4); }); [[8, 14, 3], [16, 50, 2.4], [57, 12, 2.8], [4, 33, 1.8]].forEach(function (q) { shine(g, q[0], q[1], q[2] * (p === 'cast' ? 1.5 : 1), '#fff6c8', 0.95); }); },
    draw: function (g, pose, step) {
      if (pose !== 'die') { var w = step === 1 ? 2 : step === 2 ? -2 : 0;
        P(g, D('M38 13 Q20 9 2.6 ' + (9 + w) + ' Q11 15 15 21 Q9 21 5 ' + (24 - w) + ' Q13 27 17 36 Q24 45 33 48 Z'), c('#ff9a3c'), 2.4, 1.2); P(g, D('M37 18 Q24 14 12 ' + (14.4 + w) + ' Q19 20 21 27 Q23 38 33 43 Z'), c('#ffe27a'), 1.4, 0, 0.8); P(g, function (g) { K.star5(g, 7, 38 + w, 3.6, 0.3); }, c('#ffd84e'), 0.7, 0.7);      // 불꽃 꼬리 한 줄기와 흘린 별
        [[33, step === 1 ? -3 : 0], [46, step === 2 ? -3 : 0]].forEach(function (l, i) { [[css(ink(c('#e8a628'))), 5], [css(c('#f0b532')), 3]].forEach(function (q) { line(g, [l[0], 47, l[0] - (i ? -2 : 5), 53 + l[1], l[0] + (i ? 5 : -4), 57.6 + l[1]], q[0], q[1]); }); P(g, el(l[0] + (i ? 6.4 : -4), 58 + l[1], 4, 2.4), c('#e8a628'), 0.8, 0.7); });
      }
      pos(g, pose, step, function () {
        P(g, function (g) { fat(g, 22, 1); }, c('#ffcf38'), 4, 1.5, 1.2); inside(g, function (g) { fat(g, 22, 1); }, function () { halo(g, -5, -9, 13, M === 'dim' ? '#b8bcc6' : '#fff9d0', 0.8); cheeks(g, [[-8, 5.4], [9.6, 5.4]], 5, '#f0762f', M); });
        starEyes(g, 1, -1, 4.4, 1.05, M, pose); if (pose === '' || pose === 'cast' || pose === 'atk') P(g, el(1, 8.4, 2.4, pose ? 2.6 : 1.8), '#6a2a18', 0, 0, 0.8);
      });
    } };
});
})();
