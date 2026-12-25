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
function clayP(g, pose, step, wp, shield) {      // wp · shield: 손에 쥔 것과 앞에 세운 것 (stemart.js 의 흙인형 칼잡이 · 방패)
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
    turn(g, h[0], h[1], ra, 1, 1, function () { g.translate(0, pose === 'atk' ? 4 : 0); g.scale(0.92, 0.92); (wp || claySpear)(g); });
    P(g, cap(42, 40.4, h[0], h[1], 2.8), CL.a, 1.1, 0.8); P(g, el(42, 39.6, 4.8, 4, 0.2), CL.g, 1.4, 0.9); P(g, circ(h[0], h[1], 2.8), CL.h, 0.7, 0.6); if (shield) shield(g, pose);
  });
}
N.clayP = clayP; N.clayCL = CL;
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
    if (!die) pincer(g, 46, atk ? 43 : cast ? 34 : 42, atk ? -0.16 : cast ? -1.1 : -0.7, 0.72, 2.4, '#3f8272');
    P(g, D('M6.6 50 Q7 39 20 38 Q33 37 38 43 L38 57 Q26 60 14 58 Q7 56 6.6 50 Z'), CO.a, 3.4, 1.2);
    curve(g, 14, 40, 11.6, 48, 13.6, 57, css(ink(m(CO.a))), 1.1); curve(g, 32.6, 39.6, 30.6, 48, 32.6, 58, css(ink(m(CO.a))), 1.1); flat(g, B([15, 54, 18, 56, 24, 56, 22, 58, 16, 57.4]), CO.v);
    clock(g, 22, 47.4, 6.2, { fly: die });
    P(g, B([31, 50, 30, 38, 36, 31, 46, 31, 52.6, 38, 51, 49, 42, 54]), CO.h, 3, 1.2);
    [[37.4, 39.4, 4.4], [47, 39.6, 3.8]].forEach(function (e, k) { fearEye(g, e[0], e[1], e[2], pose, { s: k ? -1 : 1, w: '#fff6d2' }); }); curve(g, 39.4, 47.8, 42.6, 46, 45.8, 47.8, css(ink(m(CO.a))), 1.3);
    if (die) { pincer(g, 46, 56, 0.1, 0.8, 0, CO.v); popped(g, 32, 24, 0.95); } else pincer(g, atk ? 42 : cast ? 32 : 35.4, atk ? 54 : cast ? 36 : 56, atk ? -0.04 : cast ? -1.7 : 0.02, cast ? 0.8 : 0.86, atk ? 3.2 : 1.8, CO.v);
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
add('lost_sandworm', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, p === 'cast' ? -60 : -60.4); wormP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p === 'atk' || p === 'cast') { halo(g, 50, 24, 24, '#ffe28a', 0.5); } }, lite: function (g, p) { if (p === 'die' || p === 'hit') return; var y = p === 'atk' ? 31 : p === 'cast' ? 22 : 21; halo(g, p === 'atk' ? 47 : 43, y, p === '' ? 11 : 17, '#ffe28a', p === '' ? 0.45 : 0.6); } });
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
  function pos(g, pose, fn) { var a = pose === 'atk' ? 0.42 : pose === 'hit' ? -0.34 : pose === 'cast' ? -0.06 : 0.13; g.save(); if (pose === 'die') { g.translate(32, 48); g.rotate(1.35); g.scale(0.72, 0.72); } else { g.translate(pose === 'atk' ? 36 : 33, pose === 'atk' ? 30 : 27); g.rotate(a); } g.translate(-32, -28); fn(); g.restore(); }
  return { glow: function (g, p) { starGlow(g, M, 32, p); pos(g, p, function () { wire(g, [32, 9, 33, -1, 39, -4, 45, 1], M); }); },
    lite: function (g, p) { pos(g, p, function () { starLite(g, M, p, 32, 23.6, 5.6, 7); if (p === 'die') lit(g, 45.6, 2, M); }); if (p === 'atk' && M !== 'dim') { line(g, [6, 12, 17, 19], 'rgba(255,250,240,.75)', 1.6); line(g, [4, 24, 13, 29], 'rgba(255,250,240,.75)', 1.6); } },
    draw: function (g, pose, step) {
      var w = pose === 'cast' ? 3 : step === 1 ? -2 : step === 2 ? 2 : 0;
      pos(g, pose, function () {
        [[21, '#6fb8ea', -5], [32, '#f28a9c', 0], [43, '#a9cf4e', 4]].forEach(function (t, i) { var x = t[0], k = pose === 'atk' ? -7 : 0; P(g, D('M' + (x - 2.6) + ' 40 Q' + (x - 9 + w + k) + ' 46 ' + (x - 3 + k * 1.4) + ' 50.6 Q' + (x + 3 - w + k) + ' 55 ' + (x - 5 + t[2] + k * 2) + ' 61 L' + (x + 1 + t[2] + k * 2) + ' 61.4 Q' + (x + 9 - w + k) + ' 54.6 ' + (x + 3 + k * 1.4) + ' 49 Q' + (x - 3 + w + k) + ' 45 ' + (x + 2.6) + ' 40 Z'), c(t[1]), 1.2, 0.8); });
        var f = R(14, 7, 36, 36, 2.4); P(g, f, c('#fdeaae'), 3.4, 1.2);
        inside(g, f, function () { flat(g, D('M10 4 L54 4 L54 13 Q32 19 10 13 Z'), c('#f28a9c')); [[14, 7, 50, 43], [50, 7, 14, 43], [32, 7, 32, 43], [14, 25, 50, 25]].forEach(function (l) { line(g, l, css(mix(c('#d9b66a'), c('#fdeaae'), 0.35)), 1.3); }); flat(g, D('M12 45 L12 33.6 Q23 34 25 45 Z'), c('#a9cf4e')); flat(g, D('M52 45 L52 33.6 Q41 34 39 45 Z'), c('#6fb8ea')); cheeks(g, [[21.4, 30], [42.6, 30]], 5.6, '#f0762f', M); });
        g.beginPath(); f(g); g.lineWidth = 1.05; g.strokeStyle = css(ink(m('#fdeaae'))); g.stroke();
        P(g, circ(32, 34.4, 4), c('#c98a3a'), 0.7, 0.6); dot(g, 32, 34.4, 2.6, '#241418');      // 방구멍
        starEyes(g, 32, 23.4, 5.6, 1.12, M, pose); topStar(g, 45.6, 2, 5.8, '#ffd84e', M);
        // 말랑한 두 손
        if (pose !== 'die') { P(g, el(11.6, pose === 'cast' ? 20 : 29, 4.4, 3.4, 0.5), c('#fbdc8c'), 1, 0.8); P(g, el(52.4, pose === 'cast' ? 20 : pose === 'atk' ? 25 : 31, 4.4, 3.4, -0.5), c('#fbdc8c'), 1, 0.8); }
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
// 별 번개지기: 구름을 이고 선 작은 별 아이
function kid(o, M) { return N.dream.make(Object.assign({ st: 0, side: 0, ear: 'none', gap: 3.7 }, o), M); }
stars('stormcaller', 0.92, function (M) {
  var c = function (q) { return dimC(q, M); }, k = kid({ a: '#ffe9a6', A: '#e0b45a', h: '#fffbe0', c: '#f2788e', s: 0.84 }, M), kz = kid({ a: '#ffe9a6', A: '#e0b45a', h: '#fffbe0', c: '#f2788e', s: 0.86 }, 'shut');
  function bolt(g, x, y, s, a) { turn(g, x, y, a, s, s, function () { P(g, V([1.6, -8, -4.6, 1, -0.6, 1, -2.6, 8.6, 5, -2, 1, -2, 4.6, -8]), c('#ffd21e'), 1, 0.9); }); }
  function cloud(pose) { return pose === 'atk' ? [3, 1] : pose === 'hit' ? [-3, 2] : pose === 'cast' ? [0, -2] : [0, 0]; }
  return { glow: function (g, p) { starGlow(g, M, 38, p); if (p === 'die') return; var q = cloud(p); g.save(); g.translate(q[0], q[1]); wire(g, [32, 10, 34, 1, 40, -1, 47, 5], M); g.restore(); },
    lite: function (g, p) { if (k.lite) { if (M === 'grin' && p !== 'die') k.lite(g, p); else if (M === 'clear') starLite(g, M, p, 0, 0, 0, 0); } if (p === 'die') lit(g, 49, 39, M); if (p === 'cast' && M !== 'dim') { halo(g, 32, 18, 26, '#fff2a0', 0.5); } },
    draw: function (g, pose, step) {
      (pose === 'die' && M !== 'dim' ? kz : k).draw(g, pose === 'die' && M !== 'dim' ? 'hit' : pose, step); var q = cloud(pose), die = pose === 'die'; 
      g.save(); g.translate(q[0], q[1] - 2); if (die) { g.translate(4, 37); g.scale(0.94, 0.8); }
      if (!die) { bolt(g, 9.4, 34.4, pose === 'cast' ? 0.9 : 0.62, 0.2); bolt(g, 55, 35, pose === 'cast' ? 0.9 : 0.62, -0.1); }
      var cl = function (g) { [[14, 21, 8.6], [23, 13.4, 9.6], [36, 11.6, 10.6], [48.4, 18.4, 9.4], [53, 24, 6.4], [40, 23, 8.4], [27, 23.6, 8], [10, 25, 5.6]].forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); E(g, q[0], q[1], q[2], q[2]); }); };      // 뭉게구름 한 덩이
      g.beginPath(); cl(g); g.lineWidth = 2.1; g.strokeStyle = css(ink(c('#c4d0ea'))); g.stroke(); flat(g, cl, c('#8f9ccc'));
      g.save(); g.beginPath(); cl(g); g.clip(); g.translate(-1.4, -4.6); flat(g, cl, c('#d3dcf0')); g.translate(-1.6, -5.4); flat(g, cl, c('#f3f6fc')); g.restore();
      if (!die) bolt(g, 32, 18.6, pose === 'cast' ? 1.2 : 0.95, 0.12);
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
  return { glow: function (g, p) { if (M !== 'dim') halo(g, 36, 34, 28, '#ffe07a', p === 'cast' ? 0.8 : 0.55); starGlow(g, M, 34, p); },
    lite: function (g, p) { pos(g, p, 0, function () { starLite(g, M, p, 1, -1, 4.4, 6.4); }); if (M !== 'dim') [[8, 14, 3], [16, 50, 2.4], [57, 12, 2.8], [4, 33, 1.8]].forEach(function (q) { shine(g, q[0], q[1], q[2] * (p === 'cast' ? 1.5 : 1), '#fff6c8', 0.95); }); },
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
// ───────── 본편 보스 · 한 칸 ─────────
var SK = { a: '#efc39c', A: '#c58a63', ink: '#2a1c22' };
// 사람 눈 한 쌍: 짙은 타원과 한 점 빛. mood: 'mad' 치켜뜸 · 'soft' 웃음 · 맞으면 질끈
function eyesH(g, l, pose, o) {
  o = o || {}; l.forEach(function (e, i) { var x = e[0], y = e[1], s = e[2] || 1, k = i ? 1 : -1;
    if (pose === 'die' || o.soft) { curve(g, x - 2.4 * s, y + (pose === 'die' ? -0.4 : 0.8), x, y + (pose === 'die' ? 2.6 : -2.4) * s, x + 2.4 * s, y + (pose === 'die' ? -0.4 : 0.8), SK.ink, 1.4 * s); return; }
    if (pose === 'hit') { line(g, [x + k * 2 * s, y - 1.8 * s, x - k * 1.6 * s, y, x + k * 2 * s, y + 1.8 * s], SK.ink, 1.3 * s); return; }
    g.beginPath(); E(g, x, y, 2.2 * s, 2.9 * s); g.fillStyle = SK.ink; g.fill(); inside(g, el(x, y, 2.2 * s, 2.9 * s), function () { g.beginPath(); E(g, x, y + 1.9 * s, 2.2 * s, 2 * s); g.fillStyle = C(o.c || '#8a5a34'); g.fill(); }); dot(g, x - 0.5 * s, y - 1 * s, 0.8 * s, '#fffaf0'); });
}
function drop(g, x, y, r, c) { P(g, D('M' + x + ' ' + (y + r) + ' Q' + (x - r * 1.1) + ' ' + (y + r) + ' ' + (x - r * 0.8) + ' ' + (y - r * 0.1) + ' Q' + (x - r * 0.3) + ' ' + (y - r) + ' ' + x + ' ' + (y - r * 1.7) + ' Q' + (x + r * 0.3) + ' ' + (y - r) + ' ' + (x + r * 0.8) + ' ' + (y - r * 0.1) + ' Q' + (x + r * 1.1) + ' ' + (y + r) + ' ' + x + ' ' + (y + r) + ' Z'), c || '#7fd2ee', r * 0.4, r * 0.24, 0.9); }      // 위로 뾰족한 물방울 (솟는다)

// 4화 하늘 배달부 삿갓: 옆을 못 보게 눈가리개를 한 하늘빛 말, 등에는 사람들을 태운 불 켜진 집
var HE = { h: '#a6d8f2', H: '#6faed6', w: '#f4fbff', coat: '#4a5f86', COAT: '#2f3f60', straw: '#dcb765', STRAW: '#a47f3c' };
function heronP(g, pose, step, on) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', y0 = atk ? -1.6 : 0;
  function home(x, y, a, s) { turn(g, x, y, a, s, s, function () {      // 배달함: 창마다 사람이 앉은 작은 집
    P(g, R(-9.4, -6, 18.8, 15, 1.6), '#a8673f', 2.2, 1); P(g, D('M-13 -5 Q-6 -8 -5 -14 L5 -14 Q6 -8 13 -5 L12 -2 L-12 -2 Z'), '#4a5568', 1.8, 1); [[-4.4, 2.6], [4.4, 2.6]].forEach(function (q, i) { P(g, R(q[0] - 3.1, q[1] - 3.4, 6.2, 7, 1), '#ffd866', 0, 0, 0.9); dot(g, q[0], q[1] + 0.4, 1.5, '#7a4a2a'); g.beginPath(); E(g, q[0], q[1] + 3.6, 2.3, 1.7); g.fillStyle = '#7a4a2a'; g.fill(); }); }); }
  function leg(x, y, l, c, f) { P(g, D('M' + (x - 3) + ' ' + y + ' L' + (x + 3.6) + ' ' + y + ' L' + (x + 2.6 + f) + ' ' + (60 - l) + ' L' + (x - 2.6 + f) + ' ' + (60 - l) + ' Z'), c, 1.2, 0.8); P(g, D('M' + (x - 3.2 + f) + ' ' + (60.6 - l) + ' L' + (x - 2.4 + f) + ' ' + (56.4 - l) + ' L' + (x + 2.6 + f) + ' ' + (56.4 - l) + ' L' + (x + 4 + f) + ' ' + (60.6 - l) + ' Z'), HE.w, 0.7, 0); }
  if (die) {      // 말은 물안개로 풀리고, 집만 남아 불이 켜져 있다
    P(g, B([2, 60, 6, 54, 16, 52, 28, 54, 44, 51.6, 58, 54, 62, 60, 40, 62, 16, 62]), HE.h, 2, 1); home(49, 45, 0.06, 1.04);
    P(g, B([12, 58, 13, 46, 22, 40, 31, 45, 33, 58]), HE.coat, 2.8, 1); P(g, el(23, 38.6, 7.6, 7), SK.a, 2, 0.8); eyesH(g, [[22.6, 40, 0.8], [27.4, 40, 0.7]], 'die'); hat(g, 22, 35, -0.12, 0.8); return;
  }
  function hat(g, x, y, a, s) { turn(g, x, y, a, s, s, function () { P(g, D('M-23 2.6 Q-10 -8 -1.4 -17 Q0 -19 1.6 -17 Q10 -8 23.4 2.6 Q20 6 12 4.8 Q0 1.6 -12 4.8 Q-20 6 -23 2.6 Z'), HE.straw, 3.6, 1.3); [[-15, 3.4], [-8, 1.6], [0, 0.8], [8, 1.6], [15, 3.4]].forEach(function (q) { line(g, [q[0] * 0.12, -14, q[0], q[1]], css(sh1(m(HE.straw))), 1); }); curve(g, -12.6, -4, 0, -7.4, 12.8, -4, css(sh1(m(HE.straw))), 1); }); }
  g.save(); g.translate(0, y0); g.translate(24, 60); g.rotate(atk ? -0.05 : pose === 'hit' ? -0.12 : cast ? -0.07 : 0); g.translate(-24, -60);
  // 말
  leg(16, 46, step === 1 ? 2 : 0, HE.H, -1); leg(42, 46, step === 2 ? 2 : atk ? 4 : 0, HE.H, atk ? 6 : 1);
  P(g, D('M9 40 Q-1 42 1 52 Q1 58 -1 60 Q7 58 7 50 Q8 47 12 46 Z'), HE.w, 1.6, 0.6);
  P(g, D('M8 44 Q8 36 18 36 L36 36 Q41 32 42 24 Q43 17 50 16.6 L51.6 12 L54.6 17 Q59 20 61 27 Q64 31 62 34.6 Q59 37 55 34.6 Q51.6 33 50.4 34 Q50 46 42 50.6 Q28 55 14 51 Q8 49 8 44 Z'), HE.h, 3.6, 1.3);
  [[13, 42, 22, 45, 33, 42], [16, 47, 26, 50, 38, 46], [45, 24, 48, 31, 45, 40]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], '#ffffff', 1.5); });      // 몸에 흐르는 흰 줄
  P(g, D('M46 15 Q38 19 37 27 Q34 31 34 37 Q40 35 41 30 Q44 26 45 21 Q48 18 50 16 Z'), HE.w, 1.4, 0.6);
  P(g, D('M50.6 21 L57 19.6 L58.6 27 L52 28.6 Z'), '#5a4236', 1, 0.8); line(g, [52, 28.6, 55.6, 34], css(ink(m('#5a4236'))), 1.6); dot(g, 60.4, 30.6, 0.8, SK.ink);      // 눈가리개
  leg(20, 48, step === 2 ? 2 : 0, HE.h, 0); leg(38, 48, step === 1 ? 2 : atk ? 5 : 0, HE.h, atk ? 7 : 0);
  curve(g, 56, 33, 46, 38, 38, 33, css(ink(m('#5a4236'))), 1.6);
  home(7.4, 33, -0.06, 0.92);
  // 탄 이
  P(g, D('M17 40 L36 40 Q40 44 38 50 L30 52 Q28 46 22 46 Z'), HE.COAT, 1.8, 0.9); P(g, D('M30 50 L38 49 L41 53.6 L31 54.6 Z'), '#3a2c2a', 0.9, 0.7);
  P(g, D('M18 42 Q15 27 21 23 L35 23 Q41 28 38.6 42 Q28 45 18 42 Z'), HE.coat, 3.2, 1.1);
  P(g, D('M16 34 Q15 24 21 22 L35 22 Q41 24 41 32 L37 30.6 L36 34 L32 30.8 L29 35 L25.6 31 L22 35 L20 31.4 Z'), HE.straw, 1.8, 0.9);      // 짚 도롱이
  P(g, D('M19 14 Q19 27 28 28 Q38.6 28 38.4 14 Z'), SK.a, 2.4, 0.8); P(g, D('M19 13 L38.6 13 L38.4 17.6 Q29 14.6 19.2 18 Z'), sh2(m(SK.a)), 0, 0, 0);
  eyesH(g, [[28.8, 19.4, 0.8], [35, 19.2, 0.7]], pose, { soft: !on.is && pose !== 'hit', c: '#6fa8d8' }); curve(g, 29.6, 24.4, 32, atk ? 23.6 : 26.2, 34.6, 24.2, SK.ink, 1.2); P(g, D('M19.4 18 Q17 27 23.6 28.4 L22.6 20 Z'), '#3a3038', 0.8, 0.5);
  on(9.6, 22.6, 0.7);
  hat(g, 30.4, 12.8, atk ? 0.12 : cast ? -0.05 : 0.03, 0.92);
  // 삿대 창
  var hx = atk ? 45 : cast ? 43 : 42, hy = atk ? 36 : cast ? 26 : 34;
  turn(g, hx, hy, atk ? 1.36 : cast ? 0.1 : 0.42, 1, 1, function () { P(g, cap(0, 26, 0, -20, 1.4), '#8a6440', 0.7, 0.5); [-12, 0, 12].forEach(function (q) { line(g, [-1.4, q, 1.4, q], css(ink(m('#8a6440'))), 0.9); }); P(g, D('M-2.6 -19 L-3.4 -26 L0 -34 L3.4 -26 L2.6 -19 Z'), '#c9d6e0', 1.3, 0.9); P(g, D('M2.4 -21 Q8 -22 7 -28 Q9.6 -20 3 -17.6 Z'), '#c9d6e0', 0.6, 0.5); });
  P(g, cap(35, 29, hx, hy, 3), HE.coat, 1.2, 0.9); P(g, circ(hx, hy, 2.9), SK.a, 0.8, 0.7);
  g.restore();
}
boss('heron', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.92, 0.92); g.translate(-31, -61); heronP(g, p, s, on); }, glow: function (g, p) { halo(g, 32, 48, 30, '#a8dcf6', 0.4); if (p !== 'die') halo(g, 30, 60, 24, '#ffffff', 0.4); }, lite: function (g, p) { var x = p === 'die' ? 48 : 10, y = p === 'die' ? 49 : 36; halo(g, x, y, 12, '#ffd866', 0.5); if (p === 'die') [[14, 44], [58, 36], [6, 50]].forEach(function (q) { dot(g, q[0], q[1], 1.3, 'rgba(230,246,255,.9)'); }); if (p === 'cast') halo(g, 45, 2, 13, '#c6ecff', 0.6); } });

// 8화 통통배 선장: 키를 두 손에, 닻줄을 온몸에. 외투 자락은 물이 되어 위로 흐른다
var VO = { coat: '#2f6f8f', COAT: '#1e4a68', wat: '#6fc8e6', foam: '#eafaff', beard: '#8d949e', BEARD: '#dfe3e6', rope: '#d2a869', cap: '#34476e', gold: '#e0b450', wood: '#a8653a' };
function wheel(g, x, y, r, a) {      // 배의 키: 손잡이 여덟
  turn(g, x, y, a, 1, 1, function () { for (var i = 0; i < 8; i++) { var q = i / 8 * PI * 2, c = Math.cos(q), s = Math.sin(q); P(g, cap(c * r * 0.2, s * r * 0.2, c * r * 1.36, s * r * 1.36, r * 0.1), VO.wood, 0.5, 0.4, 0.9); P(g, circ(c * r * 1.36, s * r * 1.36, r * 0.15), VO.gold, 0.5, 0.4, 0.9); }
    [[r * 0.36, css(ink(m(VO.wood)))], [r * 0.22, C(VO.wood)]].forEach(function (q) { g.beginPath(); E(g, 0, 0, r * 0.88, r * 0.88); g.lineWidth = q[0]; g.strokeStyle = q[1]; g.stroke(); }); g.beginPath(); g.arc(0, 0, r * 0.94, 3.4, 5); g.lineWidth = r * 0.07; g.strokeStyle = css(lt(m(VO.wood), 0.45)); g.stroke(); P(g, circ(0, 0, r * 0.28), VO.gold, 0.8, 0.6); });
}
function anchor(g, x, y, a, s) { turn(g, x, y, a, s, s, function () { P(g, function (g) { E(g, 0, -11, 3.2, 3.2); g.moveTo(1.5, -11); g.ellipse(0, -11, 1.5, 1.5, 0, 0, 6.2832, true); }, IR.h, 0.6, 0.5); P(g, D('M-1.7 -8 L1.7 -8 L1.9 5.6 Q7 4 8 -0.6 L5 0 L10 -6.4 L12.6 1 L10.4 0 Q8.6 9.4 0 11 Q-8.6 9.4 -10.4 0 L-12.6 1 L-10 -6.4 L-5 0 L-8 -0.6 Q-7 4 -1.9 5.6 Z'), IR.a, 1.6, 1); P(g, R(-6, -7.4, 12, 3, 1.4), IR.h, 0.6, 0.5); }); }
function rope(g, l, w) { w = w || 3.4; g.lineCap = 'round'; function go(W, c) { g.beginPath(); g.moveTo(l[0], l[1]); for (var i = 2; i < l.length; i += 4) g.quadraticCurveTo(l[i], l[i + 1], l[i + 2], l[i + 3]); g.lineWidth = W; g.strokeStyle = c; g.stroke(); } go(w + 2, css(ink(m(VO.rope)))); go(w, css(sh1(m(VO.rope)))); g.save(); g.setLineDash([1.5, 1.5]); g.lineCap = 'butt'; go(w * 0.86, C('#eccb90')); g.restore(); }
function volkoHead(g, pose, on) {      // 털보: 파도 같은 흰 수염, 숯 눈썹, 붉은 코, 납작 모자
  var bad = on.is, shout = pose === 'atk' || pose === 'cast' || (bad && pose === '');
  P(g, D('M15.6 22 Q12.6 21 12.8 25.4 Q13.4 30 17 30 Z'), '#b3714e', 0.8, 0.6);
  P(g, D('M16.6 20 Q17 9 32 9 Q47.6 9.4 48 21 Q48 32 40 35 Q24 36 18 30 Q16.4 26 16.6 20 Z'), '#d9966c', 3, 1);
  // 수염: 물결 셋이 겹친 큰 덩이
  P(g, D('M15.4 22 Q12 28 14 33 Q11 37 15 41 Q15 46 21 46.6 Q24 51 30 48.6 Q35 52 39.6 47.6 Q46 47 46.4 41.6 Q51 38 48.6 33 Q50.6 27 47.6 22.6 Q46.4 29 41 28.6 L26 28.6 Q19 29 18 21 Z'), VO.beard, 3.6, 1.2);
  [[19, 34, 21.6, 38, 19.6, 42], [27, 37, 29.6, 42, 27.6, 46], [37, 37.6, 38.4, 42, 36, 46], [44.6, 34, 43.6, 38, 45, 41]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], C(VO.BEARD), 1.4); });
  if (shout) P(g, D('M28 32.6 Q34 30.6 40.6 32.4 Q40.6 38.6 34.6 39 Q28.4 38.8 28 32.6 Z'), '#6a2028', 0, 0, 1); else curve(g, 30, 34, 34.6, pose === 'hit' ? 32 : 37, 39, 33.8, SK.ink, 1.4);
  P(g, D('M34.6 30.6 Q29 26 22 29.6 Q19 31.4 17.6 29.6 Q19 35 25 34.8 Q31 34.6 34.6 31.6 Q38 34.6 43 34.4 Q48 34 49.6 29 Q47.6 30.6 45 29 Q39 26 34.6 30.6 Z'), '#c9cdd2', 1.4, 0.9);      // 콧수염
  P(g, el(35.8, 26, 4, 3.4), '#dd7f66', 1.2, 0.9); dot(g, 34.6, 24.8, 0.8, 'rgba(255,240,226,.85)');
  eyesH(g, [[28.4, 21.8, 0.98], [41.6, 21.6, 0.9]], pose, { soft: !bad && pose === '', c: '#4f86a8' });
  if (bad) { P(g, D('M22.6 17.6 Q28 14.6 33 18.4 L32.4 20.2 Q28 18 23 20 Z'), '#6a6e78', 0.6, 0.5, 0.9); P(g, D('M47.4 17 Q42 14.6 38 18.2 L38.6 20 Q42 18 47 19.4 Z'), '#6a6e78', 0.6, 0.5, 0.9); }
  else { P(g, D('M22.6 18 Q27 13.6 32.4 16.4 L32 18.2 Q27.6 16.4 23.4 19.6 Z'), '#6a6e78', 0.6, 0.5, 0.9); P(g, D('M47.4 17.6 Q43.6 13.6 38.4 16.2 L38.8 18 Q43 16.2 46.8 19.2 Z'), '#6a6e78', 0.6, 0.5, 0.9); }
  // 선장 모자
  P(g, D('M13.6 12.4 Q10 3.6 20 0.6 Q34 -3.6 47 1.4 Q54.6 5 50.4 12.6 Q32 7.4 13.6 12.4 Z'), VO.cap, 3, 1.2, 1.1, function (g) { E(g, 21, 4.6, 3.6, 1.3, -0.4); });
  P(g, D('M14 11.4 Q32 6.6 50.4 11.6 L50 16 Q32 11 14.6 16 Z'), VO.gold, 1, 0.8); P(g, D('M27 14.4 Q40 10.6 52.6 15.4 Q56 18.6 51.6 19 Q40 15 28 18.6 Q25 17.4 27 14.4 Z'), '#222838', 1, 1);
}
function volkoP(g, pose, step, on) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit';
  if (die) {      // 주저앉아 키를 안고 있다. 놓은 닻이 옆에 누웠다
    anchor(g, 9, 51, -1.2, 0.8); P(g, B([10, 61, 12, 48, 22, 42, 42, 42, 52, 48, 55, 61]), VO.coat, 3.4, 1.2); P(g, el(20, 58.6, 7, 3.6), '#4a3a34', 1, 0.8); P(g, el(46, 58.6, 7, 3.6), '#4a3a34', 1, 0.8);
    about(g, 32, 44, 0.1, 0.94, function () { g.translate(0, 12); volkoHead(g, 'die', on); }); wheel(g, 34, 54, 5.4, 0.3); return;
  }
  var w = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, up = cast ? -6 : atk ? 2 : 0;
  // 물이 된 외투 자락: 좌우에서 파도처럼 솟아 물방울로 끝난다
  P(g, D('M20 52 Q8 58 2.6 49 Q-1.6 40 3 ' + (31 + w + up) + ' Q4 ' + (26 + w + up) + ' 1.4 ' + (21 + w + up) + ' Q9 ' + (25 + w + up) + ' 8.6 ' + (33 + w + up) + ' Q8 38 11.4 40 Q12 36 11 ' + (32 - w + up) + ' Q17 36 18 44 Z'), VO.wat, 2.6, 1.3); curve(g, 5, 47, 1.6, 40, 5, 33 + w + up, C(VO.foam), 1.6);
  P(g, D('M44 52 Q56 58 61.4 49 Q65.6 40 61 ' + (33 - w + up) + ' Q60 ' + (28 - w + up) + ' 63 ' + (23 - w + up) + ' Q55 ' + (27 - w + up) + ' 55.4 ' + (35 - w + up) + ' Q56 39 52.6 41 Q52 37 53 ' + (34 + w + up) + ' Q47 37 46 45 Z'), VO.wat, 2.6, 1.3); curve(g, 59.4, 47, 62.6, 41, 59, 35 - w + up, C(VO.foam), 1.6);
  drop(g, 3, 14 + w + up, 2.4); drop(g, 10, 24 - w + up, 1.8); drop(g, 60, 15 - w + up, 2.2); drop(g, 55, 26 + w + up, 1.6);
  if (!atk) { rope(g, [18, 40, 8, 42, 9.6, 47], 2.6); anchor(g, 9.6, 53.4 - (cast ? 1 : 0), 0.16, 0.64); }
  // 장화
  [[24, step === 1 ? 2 : 0], [40, step === 2 ? 2 : 0]].forEach(function (l, i) { P(g, R(l[0] - 5, 48, 10.6, 11 - l[1], 3), i ? '#5a463c' : '#463630', 1.6, 0.8); P(g, D('M' + (l[0] - 6) + ' ' + (60.6 - l[1]) + ' Q' + (l[0] - 6) + ' ' + (55 - l[1]) + ' ' + l[0] + ' ' + (55.4 - l[1]) + ' Q' + (l[0] + 9) + ' ' + (55.6 - l[1]) + ' ' + (l[0] + 9) + ' ' + (60.6 - l[1]) + ' Z'), i ? '#5a463c' : '#463630', 1.2, 0.8); });
  upper(g, pose, function () {
    if (cast) { P(g, cap(19, 38, 9, 26, 4.2), VO.COAT, 1.8, 0.9); P(g, circ(8, 24, 3.8), SK.a, 1, 0.8); }
    P(g, D('M18 33 Q32 29 46 33 Q53 42 50.4 54.6 Q41 57.6 33 55 Q22 58 13.4 54.6 Q11 42 18 33 Z'), VO.coat, 4.4, 1.3);
    P(g, D('M27 34 L39 34 L41 55.4 Q33 54 25 56 Z'), '#f0e2c4', 1.6, 0.8); [40, 45, 50].forEach(function (y) { line(g, [27, y, 39.4, y], C('#c25a4a'), 1.8); });      // 줄무늬 속옷
    rope(g, [14, 44, 30, 53, 50, 43]); rope(g, [13.4, 50, 30, 59, 50.6, 49.6]);      // 온몸에 감은 닻줄
    on(12.6, 30, 0.74);
    volkoHead(g, pose, on);
    if (atk) {      // 닻을 휘두른다
      wheel(g, 25, 50, 8.4, 0.2); P(g, circ(17.6, 48, 3.6), SK.a, 1, 0.8);
      rope(g, [48, 42, 58, 34, 54, 24], 2.6); anchor(g, 54, 47, -0.9, 0.86); P(g, cap(45, 38, 50.6, 42, 4.6), VO.coat, 1.8, 1); P(g, circ(51.6, 42.6, 3.8), SK.a, 1, 0.8);
    } else if (cast) { wheel(g, 50, 24, 9.4, 0.4); P(g, cap(45, 38, 50, 30, 4.4), VO.coat, 1.8, 1); P(g, circ(50, 27.6, 3.8), SK.a, 1, 0.8); }
    else if (on && on.is === false) {      // 걷힌 모습: 키는 제 손으로 부러뜨려 호수에 던졌다 (8화). 빈 두 손을 배에 얹었다
      P(g, cap(19, 39, 25, 48, 4.4), VO.COAT, 1.8, 1); P(g, R(21, 44, 7.4, 4, 1.8), VO.gold, 0.8, 0.6); P(g, circ(27.4, 50, 3.9), SK.a, 1, 0.8); P(g, cap(46, 38, 41.6, 47.4, 4.6), VO.coat, 1.8, 1); P(g, R(38.4, 43.8, 7.4, 4, 1.8), VO.gold, 0.8, 0.6); P(g, circ(38.6, 50, 3.9), SK.a, 1, 0.8);
    }
    else {      // 두 손으로 키를 붙들었다
      wheel(g, 36, 47.4, 9.4, step === 1 ? 0.3 : step === 2 ? 0.1 : 0.2); P(g, cap(19, 39, 24, 47, 4.4), VO.COAT, 1.8, 1); P(g, R(20.6, 43.4, 7.4, 4, 1.8), VO.gold, 0.8, 0.6); P(g, circ(26, 49, 3.9), SK.a, 1, 0.8); P(g, cap(46, 38, 49, 45, 4.6), VO.coat, 1.8, 1); P(g, R(44.6, 42.4, 7.4, 4, 1.8), VO.gold, 0.8, 0.6); P(g, circ(46.4, 48, 3.9), SK.a, 1, 0.8);
    }
  });
}
boss('volko', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.96, 0.96); g.translate(-32, -61); volkoP(g, p, s, on); }, glow: function (g, p) { halo(g, 32, 40, 32, '#7fd8f6', p === 'cast' ? 0.6 : 0.36); }, lite: function (g, p) { if (p === 'cast') { halo(g, 5, 14, 12, '#d8f6ff', 0.6); halo(g, 59, 10, 12, '#d8f6ff', 0.6); } if (p === 'atk') curve(g, 40, 8, 64, 14, 62, 40, 'rgba(230,248,255,.75)', 2.6); if (p !== 'die') { shine(g, 4, 33, 2, '#ffffff', 0.8); shine(g, 60, 32, 2, '#ffffff', 0.8); } } });
// 12화 대청댐 돌사자: 둑에서 떨어진 금 간 돌을 악물었다. 공격도 머리로 받는다. 입은 벌리지 않는다
var LI = { a: '#c3b8a0', A: '#867c6c', h: '#ddd3ba', mane: '#8fa09c', MANE: '#5e726f', wat: '#5cb8e4', foam: '#dff5ff' };
function curl(g, x, y, r, c) { P(g, circ(x, y, r), c, r * 0.4, r * 0.18, 1.05); g.beginPath(); g.arc(x, y, r * 0.52, 0.4, 4.6); g.arc(x + r * 0.1, y - r * 0.06, r * 0.2, 4.6, 7.4); g.lineWidth = Math.max(0.9, r * 0.2); g.lineCap = 'round'; g.strokeStyle = css(sh2(m(c))); g.stroke(); }
function lionP(g, pose, step, on) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', put = die || (!on.is && pose === ''), hx = atk ? 3 : pose === 'hit' ? -2 : 0, hy = atk ? 4 : cast ? -2 : die ? 7 : 0;
  function paw(x, l, c) { P(g, D('M' + (x - 5) + ' 45 L' + (x + 5) + ' 45 L' + (x + 5) + ' ' + (55 - l) + ' Q' + (x + 9) + ' ' + (56 - l) + ' ' + (x + 8.4) + ' ' + (60.6 - l) + ' L' + (x - 5.6) + ' ' + (60.6 - l) + ' Z'), c, 1.8, 0.9); [x + 1, x + 4.8].forEach(function (q) { line(g, [q, 57.6 - l, q, 60 - l], css(ink(m(c))), 1); }); }
  beast(g, atk ? '' : die ? '' : pose, step, function () {
    if (!die) { // 꼬리: 구름꼴
      P(g, D('M12 46 Q3 45 4 36 Q-1 33 2 27 Q2 20 9 21 Q15 17 17 24 Q20 30 14 33 Q11 37 15 41 Z'), LI.mane, 2.2, 1.1); curve(g, 5, 29, 9, 24, 12, 28, css(sh2(m(LI.mane))), 1.2); }
    paw(18, step === 1 ? 2 : 0, LI.A); if (!die) paw(41, step === 2 ? 2 : 0, LI.A);
    P(g, die ? D('M6 60 Q4 46 18 43 L40 43 L42 60 Z') : D('M9 50 Q7 36 20 33 L40 32 L44 50 Q28 57 9 50 Z'), LI.a, 4, 1.2); crack(g, [15, 38, 19, 42, 17, 46, 21, 50], LI.a, 1.1); flat(g, B([22, 33.4, 28, 32.4, 34, 33, 30, 36, 24, 36]), '#7da04c');
    paw(12, step === 2 ? 2 : 0, LI.a); paw(33, step === 1 ? 2 : 0, LI.a);
    on(13, 29, 0.74);
    g.save(); g.translate(hx, hy); if (atk) { g.translate(40, 30); g.rotate(0.2); g.translate(-40, -30); }
    // 갈기: 소라꼴 돌돌이. 사이로 물이 흘러내린다
    [[24, 16, 6.4], [21, 25.6, 6.8], [22.4, 35.6, 6.6], [28, 44, 6], [30.6, 8.4, 6.2], [40, 5, 6], [49.6, 7.4, 5.6]].forEach(function (q, i) { curl(g, q[0], q[1], q[2], i % 2 ? LI.mane : LI.MANE); });
    if (!die) { P(g, D('M19 29 Q22 33 20.6 40 Q22 47 19 54 Q24 56 25.6 50 Q27 42 25.6 35 Q26.6 31 25 28 Z'), LI.wat, 1.2, 0.9); curve(g, 22.6, 33, 24, 41, 22.4, 50, C(LI.foam), 1.2); }
    P(g, D('M26 13 Q22 8 26 4.4 Q32 6 33 12 Z'), LI.a, 1.2, 0.8);
    P(g, D('M26 22 Q26 9 42 8.6 Q56 9 57 21 Q58 30 54 35 Q46 40 34 38.6 Q26 35 26 22 Z'), LI.a, 3.6, 1.2);
    curl(g, 34, 9.4, 3.4, LI.mane); curl(g, 41, 7.8, 3.6, LI.mane); curl(g, 48, 9, 3.2, LI.mane);
    // 부리부리한 눈: 안간힘에 이마가 구겨졌다
    [[36, 20.6, 4.6, 1], [50, 20.4, 4.2, -1]].forEach(function (e, i) { if (die || !on.is) { P(g, circ(e[0], e[1], e[2]), LI.h, 0.8, 0.5); if (put) curve(g, e[0] - 2.8, e[1] + (die ? 0 : 1.2), e[0], e[1] + (die ? 3 : -3), e[0] + 2.8, e[1] + (die ? 0 : 1.2), SK.ink, 1.5); else fearEye(g, e[0], e[1], e[2], pose, { w: '#fff6da', s: e[3], p: '#2e6f8e', dx: 0.8 }); } else fearEye(g, e[0], e[1], e[2], pose, { w: '#fff6da', s: e[3], p: '#2e6f8e', dx: 0.8 }); });
    P(g, D(on.is ? 'M28.6 15 Q34 10.6 42 17.6 L41 20 Q35 15.6 29.4 18.6 Z' : 'M29 16 Q35 10 41.6 14 L41 16.4 Q35 14 30 18 Z'), LI.h, 0.9, 0.6); P(g, D(on.is ? 'M57 14.6 Q51 11 45 17.6 L46 20 Q51 15.6 56.6 18 Z' : 'M57 15.6 Q52 10.4 45.6 14 L46 16.2 Q52 14 56.6 17.6 Z'), LI.h, 0.9, 0.6);
    // 문 돌조각과 이빨
    g.save(); if (put) { g.translate(45, die ? 47 : 53); g.rotate(0.12); g.scale(0.84, 0.84); g.translate(-46, -36); }
    P(g, V([31, 32, 36, 29.4, 58, 28.8, 63.4, 33, 61.6, 43, 55, 45.6, 40, 45, 32.6, 41]), '#9aa4ac', 2.8, 1.2); flat(g, V([32, 38, 38, 42, 54, 42.6, 61, 40, 60.6, 43, 55, 45.6, 40, 45, 32.6, 41]), sh1(m('#9aa4ac')));
    [[css(ink(m(LI.wat))), 3.4], [C(LI.wat), 2], [C(LI.foam), 0.8]].forEach(function (q) { line(g, [57, 29.4, 53.6, 34, 57, 38, 53, 44.6], q[0], q[1]); }); g.restore();
    P(g, D('M28.4 29.4 Q34 24.6 42.6 26 Q51 24.4 57.4 27.4 Q59.4 31 57 32 Q50 30.6 43 32 Q35 31 31 34 Q27.4 33 28.4 29.4 Z'), LI.h, 1.6, 1); P(g, D('M39 24.6 Q43.6 22.4 48.4 24.4 Q48 28.4 43.8 28.8 Q39.6 28.4 39 24.6 Z'), LI.MANE, 1, 0.8);
    if (put && !die) { P(g, D('M29 32 Q30 42 43 42.6 Q56 42 57.6 31 Q50 34 43 32.6 Q35 34 29 32 Z'), LI.a, 1.6, 0.9); P(g, D('M35 34 Q43 36 51.6 34 Q50 39.6 43 39.8 Q36.6 39.4 35 34 Z'), '#7a3038', 0, 0, 1); P(g, el(43.4, 38.4, 4, 1.6), '#e08a86', 0, 0, 0.8); }      // 천 년 만에 입을 벌려 웃는다. 돌은 발치에 내려놓았다
    if (!put) { [[33.6, 32.2], [39, 31], [48.6, 31], [54.6, 31]].forEach(function (q, i) { var h = i === 0 || i === 3 ? 5 : 3.2; P(g, V([q[0] - 2, q[1], q[0] + 2, q[1], q[0] + 0.3, q[1] + h]), '#fff8e6', 0.5, 0, 0.9); });
      P(g, D('M29 34 Q28 45 38 48.6 Q50 50.6 56 46 Q52 43.6 46 44.6 Q36 44.4 33 38 Z'), LI.a, 1.8, 0.9); [[37.6, 44], [43, 45.2], [49, 45.2]].forEach(function (q) { P(g, V([q[0] - 1.8, q[1] + 0.6, q[0] + 1.8, q[1] + 0.9, q[0], q[1] - 3.4]), '#fff8e6', 0.4, 0, 0.9); }); }
    // 새어 나오는 물줄기
    if (!put) { var s = cast ? 1.5 : 1; P(g, D('M61 36 Q' + (64 + s * 2) + ' 40 ' + 64.4 + ' 50 Q61 47 60 40 Z'), LI.wat, 0.8, 0.7); drop(g, 56, 53, 1.8, LI.wat); drop(g, 61, 57, 1.5, LI.wat); }
    g.restore();
  });
}
boss('tombbeast', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.96, 0.96); g.translate(-32.6, -61); lionP(g, p, s, on); }, glow: function (g, p) { halo(g, 34, 34, 31, '#7fc8ee', p === 'cast' ? 0.6 : 0.34); }, lite: function (g, p) { if (p === 'die') { halo(g, 53, 52, 11, '#a8e4ff', 0.5); return; } if (p === 'cast') { halo(g, 54, 38, 18, '#a8e4ff', 0.6); [[62, 24], [58, 18], [64, 46]].forEach(function (q) { dot(g, q[0], q[1], 1.6, 'rgba(200,240,255,.95)'); }); } if (p === 'atk') { shine(g, 63, 36, 5, '#ffffff', 0.9); } } });

// 30화 갑천 수문지기: 가슴의 돌 수문을 두 팔로 눌러 닫고 섰다. 틈으로 물이 위로 샌다. 왕의 꺼진 등롱과 같은 자리
var SL = { a: '#4a7db4', A: '#294d7c', h: '#7aa9d6', st: '#a9a99c', ST: '#6e7069', iron: '#4a4e58', wat: '#74d0f0', foam: '#eefbff', gold: '#d8b25a' };
function gate(g, x, y, s, open) {      // 돌틀 · 쇠살 문짝 · 돌림바퀴
  turn(g, x, y, 0, s, s, function () {
    P(g, D('M-14 14 L-14 -5 Q-13 -15 0 -15.6 Q13 -15 14 -5 L14 14 Z'), SL.st, 2.6, 1.2); [[-14, 5, -9.4, 5], [9.4, 5, 14, 5], [-13.6, -4.6, -9, -3], [13.6, -4.6, 9, -3], [-6, -14.4, -4.4, -10], [6, -14.4, 4.4, -10]].forEach(function (l) { line(g, l, css(sh2(m(SL.st))), 1.1); });
    var d = D('M-9.4 14 L-9.4 -3.4 Q-8 -10.4 0 -10.8 Q8 -10.4 9.4 -3.4 L9.4 14 Z'); flat(g, d, SL.wat); inside(g, d, function () { flat(g, R(-9.4, -12, 18.8, 5, 0), SL.foam); });
    P(g, D('M-9.4 14 L-9.4 ' + (-1 - (open ? 6 : 0) + 0.4) + ' L9.4 ' + (-3.4 - (open ? 4 : 0)) + ' L9.4 14 Z'), SL.iron, 1.8, 1); [-5, 0, 5].forEach(function (q) { line(g, [q, -1 - (open ? 5 : 0), q, 13], css(sh2(m(SL.iron))), 1.2); }); line(g, [-9, 9.6, 9, 9.6], css(lt(m(SL.iron), 0.2)), 1.4);
    [[2.6, css(ink(m(SL.gold)))], [1.5, C(SL.gold)]].forEach(function (q) { g.beginPath(); E(g, 0, 4, 4.4, 4.4); g.lineWidth = q[0]; g.strokeStyle = q[1]; g.stroke(); line(g, [-4, 4, 4, 4], q[1], q[0] * 0.8); line(g, [0, 0, 0, 8], q[1], q[0] * 0.8); });
  });
}
function sluiceP(g, pose, step, on) {
  var die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast';
  function helm(g) {      // 옛 투구: 이마챙과 징 박은 드림. 꼭대기의 술 대신 물이 솟는다. 얼굴은 천 년 선 사람
    if (!die) { var k = cast ? 1.6 : step === 1 ? 1.4 : 0; P(g, D('M29.6 0 Q22 -3 23.6 ' + (-7 - k) + ' Q27.4 -6 29 -3 Q28.6 ' + (-7 - k) + ' 32.6 ' + (-10.6 - k) + ' Q36.4 ' + (-6.4 - k) + ' 35 -3 Q37.6 -6 41.6 ' + (-6.4 - k) + ' Q42 -2 34.4 0.4 Z'), SL.wat, 1.6, 1); }
    P(g, D('M18 16 Q17 32 26 34.6 Q34 37 41.6 33.6 Q47.6 30 46.6 16 Z'), '#d9a27c', 2.8, 0.9);
    if (on.is || pose) line(g, [30, 31, 38.4, 30.8], css(ink(m('#d9a27c'))), 1.3); else curve(g, 29.6, 29.8, 34.4, 33.6, 39, 29.6, css(ink(m('#d9a27c'))), 1.4); curve(g, 24.4, 27.6, 25.6, 30.6, 24.8, 32.4, css(sh1(m('#d9a27c'))), 1); P(g, D('M35 24 Q38.6 28.4 36 28.8 Q33.8 28.8 33.6 27.6 Z'), '#e8b691', 0.6, 0, 0.9);
    P(g, D('M26.4 32.6 Q34 36 42 32 Q41 38.6 34.6 39.6 Q28 39 26.4 32.6 Z'), '#e8e6de', 1.2, 0.7);
    eyesH(g, [[30, 23.4, 0.95], [40.4, 23.2, 0.86]], pose, { soft: !on.is && pose === '', c: '#4fa8d8' }); line(g, on.is ? [25.8, 17.8, 33.6, 20.2] : [26, 19, 33, 17.8], '#e8e6de', 2); line(g, on.is ? [44.6, 17.6, 37.6, 20] : [44, 19, 38, 17.8], '#e8e6de', 1.9);
    [[1, 0], [-1, 63.6]].forEach(function (q) { g.save(); g.translate(q[1], 0); g.scale(q[0], 1); P(g, D('M15.4 15 Q10.6 24 12.4 35 Q17 38 22 35.4 Q19.4 26 21.4 16 Z'), SL.A, 1.8, 0.9); [[16.4, 21], [15.4, 26.6], [15.8, 32], [19, 24], [18.6, 30]].forEach(function (d) { dot(g, d[0], d[1], 0.9, C(SL.gold)); }); g.restore(); });
    P(g, D('M15 16 Q15.4 1.4 30 -0.4 L30.6 -4 L33.6 -4 L34.2 -0.4 Q48.6 1.4 49 15.6 Q32 9.6 15 16 Z'), SL.a, 3.6, 1.3, 1.1, function (g) { E(g, 22.6, 6.4, 3.4, 1.4, -0.7); }); P(g, D('M29.8 0 L34.4 0 L35.8 11.6 L30 11.8 Z'), SL.gold, 0.9, 0.7);
    P(g, D('M12.6 17 Q32 7.4 52 16.4 L52.4 20.4 Q32 12.6 13 21 Z'), SL.h, 1.4, 1); dot(g, 24, 14.8, 0.9, C(SL.gold)); dot(g, 41.4, 14.6, 0.9, C(SL.gold));
  }
  if (die) { P(g, B([4, 61, 10, 57, 30, 56, 52, 56.6, 61, 61]), SL.wat, 1.4, 1); P(g, B([9, 60, 10, 47, 20, 42, 44, 42, 54, 47, 55, 60]), SL.A, 3, 1.1); gate(g, 32, 49, 0.76, 1); about(g, 32, 40, -0.06, 0.8, function () { g.translate(0, 5); helm(g); }); return; }
  [[22, step === 1 ? 2 : 0], [42, step === 2 ? 2 : 0]].forEach(function (l, i) { P(g, R(l[0] - 6, 47, 12.6, 12 - l[1], 3), i ? SL.a : SL.A, 2, 0.9); P(g, D('M' + (l[0] - 7.4) + ' ' + (60.8 - l[1]) + ' Q' + (l[0] - 7) + ' ' + (54 - l[1]) + ' ' + l[0] + ' ' + (54.4 - l[1]) + ' Q' + (l[0] + 9) + ' ' + (54.8 - l[1]) + ' ' + (l[0] + 9) + ' ' + (60.8 - l[1]) + ' Z'), i ? SL.a : SL.A, 1.6, 0.9); });
  upper(g, pose, function () {
    var h = cast ? -5 : atk ? -3 : step === 1 ? -1.6 : 0;
    P(g, D('M15 34 Q32 28 49 34 Q53 44 49 53 Q32 57.6 15 53 Q11 44 15 34 Z'), SL.A, 3.6, 1.2);
    gate(g, atk ? 34 : 32, 45.6, atk ? 1.06 : 0.98, cast || atk);
    P(g, D('M3.6 40 Q1.6 28.6 13 27.4 Q22.6 27 23.6 34 Q22 42.6 13.6 44 Q6 44.6 3.6 40 Z'), SL.a, 3, 1.3, 1.1, function (g) { E(g, 10, 31, 2.8, 1.2, -0.5); }); P(g, D('M60.4 40 Q62.4 28.6 51 27.4 Q41.4 27 40.4 34 Q42 42.6 50.4 44 Q58 44.6 60.4 40 Z'), SL.a, 3, 1.3); curve(g, 5, 41.6, 13, 45, 22, 38, C(SL.gold), 1.7); curve(g, 42, 38, 51, 45, 59, 41.6, C(SL.gold), 1.7);
    // 문틈에서 새어 어깨를 타고 위로 솟는 물
    [[1, 0, h], [-1, 64, h * 0.6 + 1]].forEach(function (q) { g.save(); g.translate(q[1], 0); g.scale(q[0], 1); P(g, D('M26 36 Q21 27 11 27 Q4.6 26 6.4 ' + (17 + q[2]) + ' Q3 ' + (15 + q[2]) + ' 4.6 ' + (8 + q[2]) + ' Q9 ' + (12 + q[2]) + ' 9.4 ' + (18 + q[2]) + ' Q12 23 18 24 Q26 27 29 36 Z'), SL.wat, 1.6, 1.1); curve(g, 24, 33, 18, 26.6, 10.6, 25, C(SL.foam), 1.1); drop(g, 9.6, 7 + q[2], 1.9, SL.wat); g.restore(); });
    on(12, 25, 0.78);
    g.save(); g.translate(0, 0.6); helm(g); g.restore();
    function fist(x, y, k) { P(g, B([x - 5, y - 1, x - 3, y - 5.4, x + 3, y - 5.4, x + 5, y - 1, x + 4, y + 4, x - 4, y + 4]), SL.h, 1.6, 1); [-1.8, 1.2].forEach(function (q) { line(g, [x + q, y - 0.6, x + q, y + 3], css(ink(m(SL.a))), 1); }); }
    if (atk) { P(g, cap(8, 42, 15, 51, 4.6), SL.A, 1.8, 1); fist(19, 52, 1); P(g, cap(54, 40, 55, 45, 5), SL.a, 1.8, 1); fist(56, 48, 1); }
    else if (cast) { P(g, cap(7, 40, 6, 24, 4.6), SL.A, 1.8, 1); fist(6, 19, 1); P(g, cap(56, 40, 58, 24, 4.6), SL.a, 1.8, 1); fist(58, 19, 1); }
    else { P(g, cap(8, 41, 12, 50, 4.8), SL.A, 1.8, 1); fist(18, 51, 1); P(g, cap(55, 41, 52, 50, 4.8), SL.a, 1.8, 1); fist(46, 51, 1); }      // 두 손으로 문을 누른다
  });
}
boss('sluice', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.87, 0.87); g.translate(-32, -61); sluiceP(g, p, s, on); }, glow: function (g, p) { halo(g, 32, 36, 33, '#6fc8f2', p === 'cast' ? 0.7 : 0.4); }, lite: function (g, p) { halo(g, 32, p === 'die' ? 47 : 48, p === 'cast' || p === 'atk' ? 16 : 10, '#d8f8ff', p === 'cast' ? 0.7 : 0.45); if (p === 'cast') [[16, 4], [50, 3], [8, 12]].forEach(function (q) { shine(g, q[0], q[1], 2.6, '#ffffff', 0.9); }); } });
// ───────── 본편 보스 · 큰 몸 ─────────
function ribbon(P0) {      // 굵기가 바뀌는 긴 몸. P0 = [[x, y, 반지름], …] 를 매끈하게 잇는다 → { f 길, s 점들 }
  var s = [], i, t, n = P0.length, q = function (i) { return P0[Math.max(0, Math.min(n - 1, i))]; };
  for (i = 0; i < n - 1; i++) for (t = 0; t < 12; t++) { var u = t / 12, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), o = [0, 1, 2].map(function (k) { return 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); }); s.push(o); }
  s.push(P0[n - 1].slice()); s.forEach(function (p, i) { var a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; p[3] = -(b[1] - a[1]) / l; p[4] = (b[0] - a[0]) / l; });
  return { s: s, f: function (g) { s.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0] + p[3] * p[2], p[1] + p[4] * p[2]); }); var e = s[s.length - 1], a = Math.atan2(e[4], e[3]); g.arc(e[0], e[1], Math.max(0.1, e[2]), a, a - PI, true); for (var i = s.length - 1; i >= 0; i--) g.lineTo(s[i][0] - s[i][3] * s[i][2], s[i][1] - s[i][4] * s[i][2]); g.closePath(); } };
}
function snakeBody(g, P0, c, belly, side, o) {      // 한 마디 몸: 배의 가로 비늘은 side 쪽에
  var r = ribbon(P0), i, p; P(g, r.f, c, o.sd || 9, 2.2, 1.9);
  inside(g, r.f, function () {
    [[1.5, css(ink(m(belly)))], [0, C(belly)]].forEach(function (q) { g.fillStyle = q[1]; r.s.forEach(function (p) { g.beginPath(); E(g, p[0] + side * p[3] * p[2] * 0.86, p[1] + side * p[4] * p[2] * 0.86, p[2] * 0.46 + q[0], p[2] * 0.46 + q[0]); g.fill(); }); });
    for (i = 2; i < r.s.length; i += 5) { p = r.s[i]; line(g, [p[0] + side * p[3] * p[2] * 0.42, p[1] + side * p[4] * p[2] * 0.42, p[0] + side * p[3] * p[2] * 1.05, p[1] + side * p[4] * p[2] * 1.05], css(sh2(m(belly))), 1.4); }
    if (o.deco) o.deco(r.s, side);
  });
  g.beginPath(); r.f(g); g.lineWidth = 1.9; g.lineJoin = 'round'; g.strokeStyle = css(ink(m(c))); g.stroke();
}
// 7화 두 머리 구렁이: 왼쪽은 녹슨 구리(어제), 오른쪽은 속이 비치는 유리(내일). 가운데 저울 하나를 함께 붙들고 판결을 못 내린다. 어스름은 저울대에 앉아 눌러 기울인다
var CU = { a: '#b86f42', A: '#7c4429', h: '#dd9a62', v: '#5fb09a', b: '#e2b684' }, GL = { a: '#8fd0ea', A: '#4f98c0', h: '#d6f4fd', b: '#e9fbff', c: '#ffffff' };
function snakeHead(g, x, y, dir, rot, k, glass, pose, o) {
  g.save(); g.translate(x, y); g.scale(dir, 1); g.rotate(rot); g.scale(k, k); var c = glass ? GL : CU, open = o.open || 0;
  if (glass) [[-20, -14, -44, -24, -22, -4], [-14, -20, -30, -44, -4, -24], [-22, 0, -42, 4, -20, 10]].forEach(function (q) { P(g, V(q), GL.h, 2.2, 1.6, 1.6); line(g, [(q[0] + q[4]) / 2, (q[1] + q[5]) / 2, q[2] * 0.86, q[3] * 0.86], '#ffffff', 1.4); });      // 수정 볏
  else { P(g, D('M-16 -18 Q-26 -30 -44 -28 Q-36 -24 -38 -16 Q-30 -18 -20 -8 Z'), CU.v, 2.6, 1.4, 1.6); P(g, D('M-6 -22 Q-12 -38 -24 -46 L-14 -46 L-15 -52 Q0 -42 6 -24 Z'), '#e6d9bc', 2.6, 1.4, 1.6); P(g, D('M-22 6 Q-36 10 -42 24 Q-30 22 -24 28 Q-22 18 -14 14 Z'), CU.v, 2.2, 1.3, 1.6); }      // 닳은 뿔과 푸른 녹의 지느러미
  g.save(); g.translate(-16, 6); g.rotate(open); P(g, D('M-10 -2 Q16 6 48 -1 Q48 9 30 13 Q2 18 -10 10 Z'), glass ? GL.b : CU.b, 3, 1.3, 1.8); if (open) { flat(g, D('M-4 0 Q18 6 44 0 L40 4 Q18 9 -2 5 Z'), '#8a2f40'); P(g, V([36, 1, 41, 0, 40, -9]), '#fff8e6', 1, 0, 1.2); } g.restore();
  if (open) { [['#5a1524', 5], ['#e0506a', 2.8]].forEach(function (q) { line(g, [22, 10, 40, 15, 47, 11], q[0], q[1]); line(g, [40, 15, 46, 20], q[0], q[1]); }); }
  P(g, D('M-28 2 Q-30 -22 -4 -26 Q18 -28 32 -14 Q42 -8 41 0 Q38 7 26 6 Q0 10 -20 13 Q-28 10 -28 2 Z'), c.a, 7, 2.2, 1.9, glass ? function (g) { E(g, -6, -20, 9, 2.4, -0.1); } : null);
  if (glass) { [[-22, 2, -10, 6, 10, 2], [12, -20, 22, -14, 30, -8]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], '#ffffff', 2); }); dot(g, -14, -4, 1.8, '#ffffff'); dot(g, -19, -10, 1.2, '#ffffff'); }
  else { flat(g, B([-24, -8, -16, -20, -4, -22, -6, -14, -14, -10, -18, -2]), CU.v); flat(g, B([20, -12, 30, -10, 34, -4, 26, -6]), CU.v); crack(g, [-20, 4, -14, 0, -10, 6], CU.a, 1.8); [[-22, 0], [16, 2], [24, 1]].forEach(function (q) { dot(g, q[0], q[1], 1.3, css(sh2(m(CU.a)))); }); }
  curve(g, 41, 0, 24, 9, -16, 8, css(ink(m(c.a))), 1.8); dot(g, 34, -5, 1.7, css(ink(m(c.a))));
  if (open) P(g, V([30, 5, 36, 4, 35, 15]), '#fff8e6', 1.2, 0, 1.3);
  if (pose === 'die' || o.soft) curve(g, -2, -8, 8, pose === 'die' ? 1 : -16, 17, -9, SK.ink, 2.8);
  else if (pose === 'hit') line(g, [0, -14, 13, -8, 0, -2], SK.ink, 2.8);
  else { P(g, circ(8, -8, 9.4), glass ? '#f2fdff' : '#ffe6a4', 2.4, 0, 2); g.beginPath(); E(g, 10.4, -8, 3, 6.4); g.fillStyle = glass ? '#1b5f8c' : '#5a2a18'; g.fill(); dot(g, 8.6, -11, 1.8, '#ffffff'); P(g, glass ? D('M-4 -18 Q8 -23 20 -12 L18 -9.6 Q8 -17 -3 -12 Z') : D('M-5 -17 Q6 -20 20 -15 L19 -10 Q7 -14 -4 -10 Z'), glass ? GL.h : CU.h, 1.2, 0.9, 1.6); }
  if (!glass) { [[34, 4, 44, 12, 38, 24], [28, 7, 34, 18, 26, 27]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(ink(m(CU.v))), 4); curve(g, l[0], l[1], l[2], l[3], l[4], l[5], C(CU.v), 2); }); }      // 늙은 수염
  g.restore();
}
function twinP(g, W, H, pose, on) {
  var gy = H - 8, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', tilt = on.is ? (hit ? -0.24 : 0.16) : 0, cx = 112;
  function scale(x, y, t, s) {      // 저울: 왼 접시에 마른 꽃잎, 오른 접시에 꽃봉오리
    turn(g, x, y, 0, s, s, function () { P(g, cap(0, 0, 0, 78, 3.4), '#d8a84a', 1.8, 1, 1.6); P(g, circ(0, -5, 5.4), '#d8a84a', 1.8, 1.1, 1.6); g.save(); g.rotate(t); P(g, D('M-34 -2.6 Q0 -8 34 -2.6 L34 2 Q0 -2 -34 2 Z'), '#e6bd62', 1.6, 1, 1.6); g.restore();
      [-1, 1].forEach(function (k) { var ax = Math.cos(t) * 32 * k, ay = Math.sin(t) * 32 * k; line(g, [ax, ay, ax - 10, ay + 22], css(ink(m('#d8a84a'))), 1.6); line(g, [ax, ay, ax + 10, ay + 22], css(ink(m('#d8a84a'))), 1.6); if (k < 0) P(g, D('M' + (ax - 6) + ' ' + (ay + 21) + ' Q' + (ax - 5) + ' ' + (ay + 12) + ' ' + (ax + 4) + ' ' + (ay + 14) + ' Q' + (ax + 6) + ' ' + (ay + 19) + ' ' + (ax + 2) + ' ' + (ay + 22) + ' Z'), '#9a6a4a', 1.2, 0.7, 1.4); else P(g, D('M' + (ax - 5) + ' ' + (ay + 22) + ' Q' + (ax - 6) + ' ' + (ay + 14) + ' ' + ax + ' ' + (ay + 8) + ' Q' + (ax + 6) + ' ' + (ay + 14) + ' ' + (ax + 5) + ' ' + (ay + 22) + ' Z'), '#f58fae', 1.4, 0.9, 1.4); P(g, D('M' + (ax - 13) + ' ' + (ay + 20.6) + ' Q' + ax + ' ' + (ay + 24) + ' ' + (ax + 13) + ' ' + (ay + 20.6) + ' Q' + (ax + 9) + ' ' + (ay + 30) + ' ' + ax + ' ' + (ay + 30) + ' Q' + (ax - 9) + ' ' + (ay + 30) + ' ' + (ax - 13) + ' ' + (ay + 20.6) + ' Z'), '#e6bd62', 1.8, 1, 1.6); }); });
  }
  function dc(s, k) { for (var i = 4; i < s.length; i += 7) { var p = s[i]; if (i % 3) flat(g, el(p[0] - k * p[3] * p[2] * 0.4, p[1] - k * p[4] * p[2] * 0.4, p[2] * 0.3, p[2] * 0.2, i), CU.v); curve(g, p[0] - k * p[3] * p[2] * 0.75, p[1] - k * p[4] * p[2] * 0.75, p[0] + 3, p[1] - 2, p[0] + k * p[3] * p[2] * 0.3, p[1] + k * p[4] * p[2] * 0.3, css(sh2(m(CU.a))), 1.4); } }
  function dg(s, k) { g.beginPath(); s.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0] - k * p[3] * p[2] * 0.62, p[1] - k * p[4] * p[2] * 0.62); }); g.lineWidth = 3.6; g.strokeStyle = '#ffffff'; g.setLineDash([26, 9, 6, 12]); g.lineCap = 'round'; g.stroke(); g.setLineDash([]); for (var i = 6; i < s.length; i += 9) { var p = s[i]; shine(g, p[0], p[1], p[2] * 0.26, '#ffffff', 0.9); } }
  if (die) {
    scale(cx, gy - 92, 0, 1); g.translate(8, 0); snakeBody(g, [[20, gy - 14, 6], [44, gy - 12, 13], [76, gy - 14, 16], [104, gy - 26, 16], [96, gy - 40, 13]], CU.a, CU.b, 1, { deco: dc }); snakeBody(g, [[190, gy - 14, 6], [164, gy - 12, 13], [134, gy - 14, 16], [110, gy - 22, 15], [120, gy - 38, 12]], GL.a, GL.b, -1, { deco: dg });
    snakeHead(g, 52, gy - 26, -1, 0.1, 1.02, false, 'die', {}); snakeHead(g, 156, gy - 26, 1, 0.1, 1.02, true, 'die', {}); return;
  }
  var L = atk ? [56, 82, 1, 0.16] : cast ? [54, 72, 1, 0.1] : hit ? [48, 84, -1, -0.12] : [56, 74, -1, 0.05], Q = atk ? [166, 104, 1, 0.24] : cast ? [170, 72, -1, 0.1] : hit ? [172, 82, 1, -0.2] : [168, 74, 1, 0.05];
  scale(cx, gy - 122, tilt, 1.1); on(cx + 1, gy - 131, 1.6);
  snakeBody(g, [[116, gy - 12, 17], [88, gy - 28, 18.6], [54, gy - 44, 18], [L[2] > 0 ? 34 : 36, gy - 70, 16.6], [L[2] > 0 ? L[0] - 22 : L[0] + 8, L[1] + 26, 15], [L[0] + (L[2] > 0 ? -12 : 14), L[1] + 6, 14]], CU.a, CU.b, 1, { deco: dc });
  snakeBody(g, [[108, gy - 12, 17], [136, gy - 28, 18.6], [170, gy - 44, 18], [Q[2] < 0 ? 190 : 188, gy - 70, 16.6], [Q[2] < 0 ? Q[0] + 22 : Q[0] - 8, Q[1] + 26, 15], [Q[0] + (Q[2] < 0 ? 12 : -14), Q[1] + 6, 14]], GL.a, GL.b, -1, { deco: dg });
  // 꼬리 둘이 아래에서 엇갈려 한 덩이로 감긴다
  snakeBody(g, [[214, gy - 24, 3], [202, gy - 11, 8], [172, gy - 12, 14], [134, gy - 15, 16], [98, gy - 19, 13], [78, gy - 26, 8]], GL.a, GL.b, -1, { deco: dg });
  snakeBody(g, [[10, gy - 24, 3], [22, gy - 11, 8], [52, gy - 12, 14], [88, gy - 13, 16], [122, gy - 17, 14], [146, gy - 28, 8]], CU.a, CU.b, 1, { deco: dc });
  snakeHead(g, L[0], L[1], L[2], L[3], 1.02, false, pose, { open: atk ? 0.34 : pose === '' && on.is ? 0.16 : 0, soft: !on.is && pose === '' }); snakeHead(g, Q[0], Q[1], Q[2], Q[3], 1.02, true, pose, { open: atk ? 0.4 : pose === '' && on.is ? 0.16 : 0, soft: !on.is && pose === '' });
}
boss('twinsnake', { side: 14, up: 34, bust: [6, 10, 0.45], draw: twinP, glow: function (g, W, H, p) { if (p === 'die') return; halo(g, 58, 108, 74, '#e89a5a', p === 'cast' ? 0.5 : 0.3); halo(g, 166, 108, 74, '#8fe0ff', p === 'cast' ? 0.6 : 0.4); }, lite: function (g, W, H, p) { if (p === 'cast') { halo(g, 112, 74, 40, '#fff0b8', 0.55); shine(g, 112, 40, 9, '#ffffff', 0.9); } if (p !== 'die') { shine(g, 204, 44, 5, '#ffffff', 0.9); } if (p === 'atk') halo(g, 206, 122, 16, '#b6f0c0', 0.5); } });
// 9화 가래울 돌장승: 섬을 어깨에 인 맏이. 머리가 몸의 반이다. 다가오는 것은 다 밀어낸다
var WA = { a: '#a2aca2', A: '#707c79', h: '#c3cabd', moss: '#7fae48', MOSS: '#527a34', soil: '#8f623e', SOIL: '#5e3f2c', barn: '#e9dfc4', wat: '#6cc0e2' };
function barnacle(g, x, y, r) { P(g, D('M' + (x - r) + ' ' + (y + r * 0.7) + ' L' + (x - r * 0.5) + ' ' + (y - r * 0.6) + ' L' + (x + r * 0.5) + ' ' + (y - r * 0.6) + ' L' + (x + r) + ' ' + (y + r * 0.7) + ' Z'), WA.barn, r * 0.4, r * 0.2, 1.4); g.beginPath(); E(g, x, y - r * 0.6, r * 0.5, r * 0.26); g.fillStyle = '#5a4a48'; g.fill(); }
function bigHand(g, x, y, a, s, c, palm) {      // 큰 돌손. palm: 손바닥을 펴 민다
  turn(g, x, y, a, s, s, function () {
    if (palm) { [[-13, -14, -0.24], [-4.6, -18, -0.06], [4.6, -18, 0.08], [13, -13, 0.26]].forEach(function (q) { P(g, function (g) { g.save(); g.translate(q[0], q[1]); g.rotate(q[2]); RR(g, -5, -10, 10, 22, 4.6); g.restore(); }, c, 2.6, 1.4, 1.8); }); P(g, cap(-15, 6, -25, -4, 5), c, 2.2, 1.2, 1.8); P(g, R(-18, -10, 36, 28, 9), c, 5, 1.8, 1.9); curve(g, -10, 0, -2, 6, 11, 2, css(sh2(m(c))), 2); curve(g, -9, 9, 0, 12, 9, 9, css(sh2(m(c))), 1.8); }
    else { P(g, R(-17, -14, 34, 28, 10), c, 5, 1.8, 1.9); [-8, 0, 8].forEach(function (q) { line(g, [q, -2, q, 11], css(sh2(m(c))), 2); }); }
  });
}
function isle(g, x, y, a, on) {      // 어깨에 얹힌 섬: 흙과 풀, 작은 나무 하나, 끝까지 안 놓은 화분 하나
  turn(g, x, y, a, 1, 1, function () {
    P(g, D('M-88 4 Q-92 -12 -70 -13 L70 -13 Q92 -12 88 4 Q82 18 66 15 Q58 27 44 17 Q30 28 14 18 L-14 18 Q-30 28 -44 17 Q-58 27 -66 15 Q-84 18 -88 4 Z'), WA.soil, 7, 2, 2); [[-70, 6, 4], [-30, 9, 3], [34, 8, 3.4], [68, 3, 3]].forEach(function (q) { P(g, el(q[0], q[1], q[2], q[2] * 0.8), '#c0a184', 1.2, 0.8, 1.3); });
    P(g, D('M-90 -4 Q-92 -19 -72 -19 Q-40 -24 0 -20 Q44 -24 72 -19 Q92 -18 90 -4 Q82 -10 76 -2 Q68 -11 58 -3 Q48 -11 38 -4 Q20 -11 10 -4 Q-6 -11 -20 -4 Q-32 -11 -42 -3 Q-54 -11 -62 -2 Q-76 -10 -90 -4 Z'), WA.moss, 3.4, 1.8, 1.9);
    P(g, D('M-72 -18 L-70 -36 L-62 -36 L-60 -18 Z'), '#7a5236', 2, 1, 1.7); P(g, B([-88, -40, -86, -56, -72, -64, -56, -60, -46, -46, -52, -34, -68, -31, -80, -32]), '#5f9a44', 6, 2, 1.9); P(g, B([-78, -52, -70, -58, -62, -54, -68, -48]), '#86bf5a', 0, 0, 0);
    P(g, D('M58 -34 L78 -34 L75 -17 L61 -17 Z'), '#c9693f', 2.6, 1.3, 1.7); P(g, R(56, -38, 24, 6, 2), '#dd8656', 1.4, 0.9, 1.6); line(g, [68, -38, 67, -52], css(ink(m('#5f9a44'))), 4); line(g, [68, -38, 67, -52], C('#6fae4c'), 2); P(g, el(61, -47, 7, 3.6, 0.4), '#7fc05a', 1.2, 0.8, 1.4); P(g, el(74, -45, 7, 3.6, -0.5), '#7fc05a', 1.2, 0.8, 1.4); [0, 1, 2, 3, 4].forEach(function (i) { var q = i / 5 * PI * 2; P(g, circ(67 + Math.sin(q) * 5.4, -57 - Math.cos(q) * 5.4, 3.8), '#f6a3bd', 0.8, 0.6, 1.3); }); P(g, circ(67, -57, 3.2), '#ffd84e', 0.6, 0.5, 1.2);
  });
}
function wardenP(g, W, H, pose, on) {
  var gy = H - 8, cx = W / 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.06 : hit ? -0.07 : 0, y0 = die ? 10 : cast ? -6 : 0;
  // 물결: 발치까지 물에 잠겨 있다
  g.save(); g.translate(cx, gy); g.rotate(a); g.translate(-cx, -gy);
  P(g, D('M' + [cx - 46, gy - 2] + 'Q' + [cx - 54, gy - 50, cx - 46, gy - 96] + 'L' + [cx + 46, gy - 96] + 'Q' + [cx + 55, gy - 50, cx + 47, gy - 2] + 'Z'), WA.A, 9, 2.2, 2.1);
  if (!die) { P(g, cap(cx - 46, gy - 88, cx - 72, gy - 112, 15), WA.A, 5, 2, 2); P(g, cap(cx - 72, gy - 112, cx - 70, gy - 138 + y0, 14), WA.a, 5, 2, 2); }      // 왼팔은 섬을 받친다
  else { P(g, cap(cx - 44, gy - 76, cx - 68, gy - 30, 15), WA.A, 5, 2, 2); bigHand(g, cx - 70, gy - 16, 0, 0.9, WA.a); P(g, cap(cx + 44, gy - 76, cx + 68, gy - 30, 15), WA.a, 5, 2, 2); bigHand(g, cx + 70, gy - 16, 0, 0.9, WA.h); }
  if (!die) P(g, cap(cx + 44, gy - 88, cx + 74, gy - 110, 14), WA.A, 5, 2, 2);
  if (!die && !atk) P(g, cap(cx + 74, gy - 110, cx + 72, gy - 138 + y0, 13), WA.A, 5, 2, 2);
  isle(g, cx, gy - 160 + y0 * (die ? 3.4 : 1), hit ? -0.05 : atk ? 0.04 : 0, on);
  if (!die) bigHand(g, cx - 71, gy - 140 + y0, 0, 0.86, WA.a); if (!die && !atk) bigHand(g, cx + 73, gy - 140 + y0, 0, 0.82, WA.A);
  // 땋은 돌 수염
  if (!die) { P(g, D('M' + [cx - 14, gy - 48] + 'Q' + [cx - 17, gy - 22, cx + 3, gy + 2] + 'Q' + [cx + 23, gy - 22, cx + 20, gy - 48] + 'Z'), WA.h, 4, 1.6, 2); [36, 27, 18].forEach(function (q, i) { var w = 13 - i * 2.6; line(g, [cx + 3 - w, gy - q - 3, cx + 3, gy - q + 4, cx + 3 + w, gy - q - 3], css(sh2(m(WA.a))), 1.9); }); }
  // 머리
  g.save(); g.translate(0, die ? 18 : 0); P(g, D('M' + [cx - 47, gy - 62] + 'Q' + [cx - 55, gy - 110, cx - 44, gy - 142] + 'Q' + [cx - 30, gy - 156, cx, gy - 157] + 'Q' + [cx + 32, gy - 156, cx + 45, gy - 142] + 'Q' + [cx + 56, gy - 110, cx + 49, gy - 62] + 'Q' + [cx + 30, gy - 40, cx + 2, gy - 40] + 'Q' + [cx - 30, gy - 40, cx - 47, gy - 62] + 'Z'), WA.a, 11, 2.6, 2.2);
  inside(g, R(cx - 54, gy - 158, 110, 120, 30), function () { flat(g, B([cx - 58, gy - 160, cx - 20, gy - 160, cx - 16, gy - 142, cx - 30, gy - 146, cx - 34, gy - 132, cx - 44, gy - 134, cx - 46, gy - 118, cx - 58, gy - 116]), WA.moss); flat(g, B([cx + 58, gy - 92, cx + 44, gy - 88, cx + 46, gy - 74, cx + 36, gy - 68, cx + 58, gy - 54]), WA.moss); });
  P(g, B([cx - 57, gy - 110, cx - 65, gy - 112, cx - 66, gy - 88, cx - 58, gy - 76, cx - 50, gy - 86, cx - 50, gy - 106]), WA.A, 3, 1.4, 1.9); P(g, B([cx + 52, gy - 108, cx + 62, gy - 110, cx + 63, gy - 88, cx + 55, gy - 78, cx + 49, gy - 88]), WA.a, 3, 1.4, 1.9);
  // 퉁방울눈 · 주먹코 · 앙다문 이
  [[cx - 20, -1], [cx + 28, 1]].forEach(function (e, i) { var ey = gy - 112; var cl = die || (!on.is && pose === ''); if (cl) { P(g, B([e[0] - 18, ey, e[0] - 10, ey - 15, e[0] + 8, ey - 15, e[0] + 18, ey, e[0] + 10, ey + 13, e[0] - 10, ey + 13]), WA.h, 4, 0, 0); P(g, D('M' + [e[0] - 19, ey - 13] + 'Q' + [e[0], ey - 32, e[0] + 19, ey - 13] + 'L' + [e[0] + 16, ey - 8] + 'Q' + [e[0], ey - 24, e[0] - 16, ey - 8] + 'Z'), WA.A, 2, 1.2, 1.8); } else P(g, B([e[0] - 21, ey + 3, e[0] - 13, ey - 16, e[0] + 9, ey - 17, e[0] + 21, ey + 1, e[0] + 11, ey + 15, e[0] - 11, ey + 16]), sh1(m(WA.a)), 3, 0, 1.6);
    if (die || (!on.is && pose === '')) curve(g, e[0] - 11, ey + (die ? -3 : 4), e[0], ey + (die ? 10 : -11), e[0] + 11, ey + (die ? -3 : 4), SK.ink, 3.6); else if (hit) line(g, i ? [e[0] + 9, ey - 8, e[0] - 7, ey, e[0] + 9, ey + 8] : [e[0] - 9, ey - 8, e[0] + 7, ey, e[0] - 9, ey + 8], SK.ink, 3.4); else { P(g, circ(e[0] + 1, ey, 12), '#fff6d8', 3, 0, 1.9); dot(g, e[0] + 4, ey + 0.6, 5.4, '#26343c'); dot(g, e[0] + 2, ey - 2, 1.9, '#ffffff'); }
    if (on.is || (pose && !die)) P(g, i ? D('M' + [e[0] + 23, ey - 20] + 'Q' + [e[0] + 4, ey - 30, e[0] - 16, ey - 10] + 'L' + [e[0] - 14, ey - 3] + 'Q' + [e[0] + 4, ey - 18, e[0] + 22, ey - 11] + 'Z') : D('M' + [e[0] - 23, ey - 20] + 'Q' + [e[0] - 4, ey - 30, e[0] + 16, ey - 10] + 'L' + [e[0] + 14, ey - 3] + 'Q' + [e[0] - 4, ey - 18, e[0] - 22, ey - 11] + 'Z'), WA.A, 2, 1.2, 1.8); });
  P(g, D('M' + [cx - 6, gy - 131] + 'Q' + [cx - 1, gy - 108, cx - 6, gy - 98] + 'Q' + [cx - 4, gy - 94, cx - 13, gy - 88] + 'Q' + [cx - 15, gy - 75, cx + 3, gy - 75] + 'Q' + [cx + 24, gy - 74, cx + 22, gy - 87] + 'Q' + [cx + 9, gy - 108, cx + 14, gy - 131] + 'Q' + [cx + 4, gy - 137, cx - 6, gy - 131] + 'Z'), WA.h, 5, 1.8, 2); dot(g, cx - 4, gy - 81, 2.6, css(sh2(m(WA.a)))); dot(g, cx + 13, gy - 81, 2.6, css(sh2(m(WA.a))));
  if (die || (!on.is && !pose)) curve(g, cx - 20, gy - 66, cx + 5, gy - 50, cx + 30, gy - 66, css(ink(m(WA.a))), 3); else { P(g, D('M' + [cx - 28, gy - 67] + 'Q' + [cx + 5, gy - 74, cx + 38, gy - 67] + 'L' + [cx + 34, gy - 50] + 'Q' + [cx + 5, gy - 43, cx - 24, gy - 50] + 'Z'), '#efe8d4', 2.4, 0, 2.1); line(g, [cx - 26, gy - 58.6, cx + 36, gy - 58.6], css(ink(m(WA.a))), 2); [-15, -4, 7, 18, 28].forEach(function (q) { line(g, [cx + q, gy - 69, cx + q, gy - 47.6], css(ink(m(WA.a))), 1.9); }); }
  crack(g, [cx - 40, gy - 96, cx - 33, gy - 88, cx - 38, gy - 78, cx - 30, gy - 70], WA.a, 2.2); crack(g, [cx + 8, gy - 154, cx + 4, gy - 144, cx + 12, gy - 136], WA.a, 2);
  g.restore();
  on(cx - 62, gy - 172, 1.9);
  // 따개비와 물풀, 물
  [[-34, -30, 5], [-24, -22, 4], [-36, -18, 3.4], [30, -34, 4.6], [38, -24, 3.6]].forEach(function (q) { barnacle(g, cx + q[0], gy + q[1], q[2]); });
  if (atk) { P(g, cap(cx + 58, gy - 100, cx + 72, gy - 92, 14), WA.a, 5, 2, 2); bigHand(g, cx + 74, gy - 84, 0.2, 1.2, WA.h, true); }
  g.restore();
  P(g, D('M' + [cx - 78, gy + 2] + 'Q' + [cx - 74, gy - 12, cx - 56, gy - 9] + 'Q' + [cx - 42, gy - 17, cx - 24, gy - 9] + 'Q' + [cx - 6, gy - 16, cx + 12, gy - 9] + 'Q' + [cx + 30, gy - 17, cx + 46, gy - 9] + 'Q' + [cx + 72, gy - 13, cx + 78, gy + 2] + 'Z'), WA.wat, 3, 2, 1.9); curve(g, cx - 60, gy - 3, cx - 46, gy - 9, cx - 32, gy - 3, '#eafaff', 1.8); curve(g, cx + 14, gy - 2, cx + 28, gy - 8, cx + 42, gy - 2, '#eafaff', 1.8);
}
boss('warden', { side: 10, up: 26, bust: [30, 20, 0.62], draw: wardenP, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#8fd6c0', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { if (p === 'atk') { [[200, 110, 7], [196, 160, 5]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff', 0.9); }); } if (p === 'cast') halo(g, W / 2, H - 112, 60, '#ffe9b0', 0.35); } });

// 11화 마른샘 여왕전갈: 멈춘 사람 셋을 천으로 동여매고 업었다. 꼬리를 우산처럼 드리워 가린다
var QU = { a: '#cc4340', A: '#7f2333', h: '#ea7460', gold: '#ecbc4c', cloth: '#ecd6a8', st: '#8fa9ae', ST: '#5f7a82' };
function claw(g, x, y, a, s, open, c) { turn(g, x, y, a, s, s, function () { P(g, D('M0 8 Q18 24 42 15 L48 ' + (4 + open) + ' Q28 ' + (10 + open * 0.4) + ' 22 0 Z'), sh1(m(c)), 4, 1.6, 2); P(g, D('M-6 8 Q-12 -16 12 -25 Q38 -29 52 ' + (-5 - open) + ' L45 ' + (-1 - open) + ' Q30 -10 23 4 Q8 18 -6 8 Z'), c, 6, 2.2, 2); dot(g, 10, -10, 3, css(lt(m(c), 0.3))); }); }
function still(g, x, y, s, k) {      // 멈춘 사람: 잿빛으로 굳은 채 눈을 감았다 (아이 · 할머니 · 청년)
  turn(g, x, y, k === 0 ? -0.12 : k === 1 ? 0.04 : 0.14, s, s, function () {
    P(g, D('M-13 26 Q-15 6 0 4 Q15 6 13 26 Z'), [QU.ST, '#7d95a0', '#6d8792'][k], 3.4, 1.4, 1.8);
    P(g, circ(0, -6, 12.6), QU.st, 3.4, 1.4, 1.9);
    if (k === 0) { P(g, D('M-13 -6 Q-13 -20 1 -20 Q14 -19 12.6 -6 Q8 -13 0 -12 Q-8 -12 -13 -6 Z'), QU.ST, 2, 1, 1.7); P(g, circ(-13, -14, 4.6), QU.ST, 1.4, 0.9, 1.5); P(g, circ(12, -15, 4.6), QU.ST, 1.4, 0.9, 1.5); }
    else if (k === 1) { P(g, D('M-13 -4 Q-14 -19 0 -19.6 Q14 -19 13 -4 Q8 -14 0 -14 Q-8 -14 -13 -4 Z'), '#c3d0d2', 2, 1, 1.7); P(g, circ(-3, -21, 5.6), '#c3d0d2', 1.6, 1, 1.6); }
    else { P(g, D('M-13.6 -8 Q-12 -21 2 -20.6 Q14 -19 13 -7 L-13.6 -8 Z'), '#54707a', 2, 1, 1.7); P(g, D('M4 -11 Q18 -13 21 -7.6 L6 -6.6 Z'), '#54707a', 1.2, 0.8, 1.5); }
    [-3, 6].forEach(function (q) { curve(g, q - 2.6, -5, q, -2.2, q + 2.6, -5, '#2c3e46', 1.7); }); curve(g, -0.4, 1.4, 1.6, 2.6, 3.6, 1.4, '#2c3e46', 1.4);
    line(g, [-9, 0, -14, 3], '#54eadf', 1.6); line(g, [9, -8, 14.6, -9], '#ff8fcf', 1.4);      // 끊긴 세계의 빛깔이 살짝 어긋난다
  });
}
function sharaP(g, W, H, pose, on) {
  var gy = H - 8, cx = W / 2 - 8, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.05 : hit ? -0.06 : 0, dn = die ? 22 : 0;
  g.save(); g.translate(cx, gy); g.rotate(a); g.translate(-cx, -gy);
  // 꼬리
  var J = die ? [[34, gy - 40, 15], [24, gy - 66, 13.4]] : [[38, gy - 54, 18], [22, gy - 84, 17], [22, gy - 118, 16], [40, gy - 146, 15], [70, gy - 164, 14.4], [102, gy - (atk ? 164 : 170), 13.6]];
  if (cast) J = J.map(function (q, i) { return [q[0] + i * 1, q[1] - i * 2, q[2]]; }); if (atk) J = J.map(function (q, i) { return [q[0] + i * 6, q[1] + i * 0.4, q[2]]; });
  J.forEach(function (j, i) { P(g, circ(j[0], j[1], j[2]), i % 2 ? QU.h : QU.a, 5, 2, 2.1); });
  var L = J[J.length - 1]; turn(g, L[0], L[1], die ? -0.5 : atk ? 0.62 : cast ? -0.1 : 0.42, 1, 1, function () { P(g, D('M6 -15 Q34 -22 40 -2 L58 18 Q30 24 10 14 Q2 0 6 -15 Z'), QU.gold, 5, 2.2, 2.1); P(g, circ(22, -3, 6), '#7be0b0', 2, 1, 1.6); });
  // 다리
  if (!die) [[52, 0], [78, 1], [106, 0], [132, 1]].forEach(function (l) { [[css(ink(m(QU.A))), 13], [C(QU.A), 8.6]].forEach(function (q) { line(g, [l[0], gy - 34, l[0] - 16, gy - 26, l[0] - 20, gy - 2], q[0], q[1]); }); });
  if (!die) claw(g, atk ? 176 : 168, gy - (cast ? 86 : 58), cast ? -1 : atk ? -0.24 : -0.6, 0.82, atk ? 9 : 3, QU.A);
  g.translate(0, dn);
  P(g, D('M' + [26, gy - 48] + 'Q' + [28, gy - 84, 78, gy - 86] + 'Q' + [132, gy - 86, 142, gy - 60] + 'L' + [142, gy - 22] + 'Q' + [110, gy - 10, 66, gy - 14] + 'Q' + [26, gy - 20, 26, gy - 48] + 'Z'), QU.a, 11, 2.6, 2.2);
  [[56, 50], [86, 82], [116, 114]].forEach(function (q) { curve(g, q[0], gy - 85, q[1] - 6, gy - 48, q[0], gy - 14, css(ink(m(QU.a))), 2.2); }); [[40, gy - 34], [70, gy - 26], [100, gy - 26]].forEach(function (q) { dot(g, q[0], q[1], 3, C(QU.h)); });
  // 업은 사람 셋과 동여맨 포대기
  still(g, 48, gy - 95, 1, 0); still(g, 101, gy - 98, 1, 2); still(g, 76, gy - 104, 1.1, 1);
  P(g, D('M' + [28, gy - 74] + 'Q' + [84, gy - 98, 138, gy - 76] + 'Q' + [142, gy - 60, 136, gy - 52] + 'Q' + [84, gy - 74, 32, gy - 50] + 'Q' + [24, gy - 60, 28, gy - 74] + 'Z'), QU.cloth, 4.4, 1.9, 2); [[44, 74], [70, 83], [98, 84], [122, 77]].forEach(function (q) { P(g, V([q[0], gy - q[1] + 4, q[0] + 5, gy - q[1] + 10, q[0], gy - q[1] + 16, q[0] - 5, gy - q[1] + 10]), '#d0604c', 0, 0, 1.1); });
  on(127, gy - 117, 1.4);
  // 머리: 왕관과 긴 속눈썹
  g.save(); g.translate(hit ? 1 : 4, -9); P(g, B([124, gy - 22, 120, gy - 56, 136, gy - 78, 166, gy - 80, 186, gy - 60, 184, gy - 28, 160, gy - 10]), QU.h, 9, 2.4, 2.2);
  P(g, D('M' + [131, gy - 68] + 'L' + [123, gy - 99] + 'L' + [139, gy - 87] + 'L' + [151, gy - 109] + 'L' + [163, gy - 89] + 'L' + [181, gy - 101] + 'L' + [176, gy - 70] + 'Q' + [154, gy - 80, 131, gy - 68] + 'Z'), QU.gold, 5, 2.2, 2.1); [[134, 78, 3.4, '#6fd0e8'], [153, 87, 4.6, '#d8455a'], [172, 80, 3.4, '#6fd0e8']].forEach(function (q) { P(g, circ(q[0], gy - q[1], q[2]), q[3], 1.2, 0.9, 1.4); });
  var ey = gy - 48; [[142, 1], [170, -1]].forEach(function (e, i) { var x = e[0]; if (die || (!on.is && !pose)) { curve(g, x - 9, ey + (die ? -2 : 4), x, ey + (die ? 8 : -8), x + 9, ey + (die ? -2 : 4), SK.ink, 3.2); line(g, [x - e[1] * 9, ey + 1, x - e[1] * 14, ey - 3], SK.ink, 2.2); } else fearEye(g, x, ey, 11, pose, { w: '#fff2cc', p: '#5a1a28', s: e[1], dx: 3, ln: 2.1 });
    if (!die && !hit && (on.is || pose)) { curve(g, x - 12, ey - (i ? 11 : 4), x, ey - 15, x + 12, ey - (i ? 4 : 11), css(ink(m(QU.A))), 4); line(g, [x - e[1] * 11, ey - 5, x - e[1] * 17, ey - 9], SK.ink, 2.2); line(g, [x - e[1] * 11.6, ey - 1, x - e[1] * 17, ey - 2.4], SK.ink, 2); } });
  curve(g, 149, gy - 26, 156, on.is ? gy - 31 : gy - 20, 164, gy - 26, css(ink(m(QU.a))), 2.6); P(g, D('M' + [146, gy - 22] + 'L' + [150, gy - 12] + 'L' + [154, gy - 21] + 'Z'), QU.A, 1, 0.6, 1.5); P(g, D('M' + [160, gy - 21] + 'L' + [165, gy - 12] + 'L' + [168, gy - 22] + 'Z'), QU.A, 1, 0.6, 1.5); g.restore();
  if (die) { claw(g, 150, gy - 14 - dn * 0.4, 0.1, 0.84, 0, QU.a); } else claw(g, atk ? 146 : cast ? 118 : 128, gy - (cast ? 24 : 15), atk ? 0 : cast ? -0.2 : 0.02, 0.86, atk ? 9 : 3, '#b03540');
  g.restore();
}
boss('shara', { side: 14, up: 24, bust: [94, 66, 0.68], draw: sharaP, glow: function (g, W, H, p) { halo(g, 84, H - 112, 84, '#a8f0ea', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { if (p === 'die') { halo(g, 84, H - 84, 46, '#ffe9b0', 0.5); return; } if (p === 'cast') halo(g, 154, H - 190, 26, '#9affd0', 0.6); if (p === 'atk') halo(g, 176, H - 160, 20, '#9affd0', 0.6); [[60, H - 132], [116, H - 130]].forEach(function (q) { shine(g, q[0], q[1], 4, '#dffcff', 0.8); }); } });
// ───────── 들판 보스 넷: 그 땅에 떨어진 가장 큰 것 (모두 2×2 · 옥색 테) ─────────
function big2(k, o) { o.g = 'lost'; o.glow = o.glow || function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#58d6ae', p === 'cast' ? 0.44 : 0.26); }; boss(k, o); }
function bigEye(g, x, y, r, pose, o) { fearEye(g, x, y, r, pose, Object.assign({ ln: 2.1 }, o)); }
// 계족산 왕릉 돌장군: 투구를 쓰고 큰 칼을 짚은 무인석
function generalP(g, W, H, pose) {
  var gy = H - 8, cx = W / 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.07 : hit ? -0.07 : 0, S = ST, dk = '#5a6769';
  function sword(x, y, r, s) { turn(g, x, y, r, s || 1, s || 1, function () { P(g, D('M-11 16 L-11 96 L0 116 L11 96 L11 16 Z'), '#b9c4bc', 5, 2, 2.1); line(g, [0, 20, 0, 98], css(sh1(m('#b9c4bc'))), 2.4); flat(g, B([-11, 40, -3, 46, -5, 58, -11, 62]), S.moss); P(g, cap(0, 10, 0, -20, 5), dk, 2.2, 1.2, 1.9); P(g, R(-24, 7, 48, 11, 5), S.h, 3, 1.5, 2); P(g, circ(0, -24, 7.4), S.h, 2.4, 1.3, 1.9); }); }
  function head() {
    P(g, D('M' + [cx - 43, gy - 116] + 'Q' + [cx - 54, gy - 84, cx - 44, gy - 62] + 'L' + [cx - 24, gy - 66] + 'L' + [cx - 28, gy - 116] + 'Z'), dk, 5, 1.8, 2); P(g, D('M' + [cx + 45, gy - 116] + 'Q' + [cx + 57, gy - 84, cx + 47, gy - 62] + 'L' + [cx + 28, gy - 66] + 'L' + [cx + 30, gy - 116] + 'Z'), dk, 5, 1.8, 2);
    P(g, D('M' + [cx - 35, gy - 120] + 'Q' + [cx - 40, gy - 84, cx - 28, gy - 70] + 'Q' + [cx, gy - 52, cx + 31, gy - 70] + 'Q' + [cx + 42, gy - 86, cx + 38, gy - 120] + 'Z'), S.a, 9, 2.2, 2.1);
    [[cx - 13, 1], [cx + 20, -1]].forEach(function (e, i) { bigEye(g, e[0], gy - 95, 11, pose, { s: e[1], w: '#f4fbe8', p: '#1c3a38', dx: 3 }); var s = e[1]; P(g, D('M' + [e[0] - s * 17, gy - 111] + 'Q' + [e[0] - s * 2, gy - 121, e[0] + s * 13, gy - 103] + 'L' + [e[0] + s * 11, gy - 97] + 'Q' + [e[0] - s * 2, gy - 110, e[0] - s * 16, gy - 103] + 'Z'), S.h, 1.8, 1.1, 1.8); });
    P(g, D('M' + [cx - 1, gy - 100] + 'Q' + [cx - 1, gy - 84, cx - 7, gy - 81] + 'Q' + [cx - 7, gy - 71, cx + 5, gy - 72] + 'Q' + [cx + 17, gy - 72, cx + 14, gy - 82] + 'Q' + [cx + 9, gy - 86, cx + 9, gy - 100] + 'Z'), S.h, 3, 1.4, 1.9);
    P(g, D('M' + [cx + 4, gy - 71] + 'Q' + [cx - 16, gy - 76, cx - 26, gy - 60] + 'Q' + [cx - 12, gy - 62, cx - 8, gy - 50] + 'L' + [cx + 4, gy - 38] + 'L' + [cx + 17, gy - 50] + 'Q' + [cx + 22, gy - 62, cx + 35, gy - 60] + 'Q' + [cx + 25, gy - 76, cx + 4, gy - 71] + 'Z'), S.h, 4, 1.6, 2); [[-3, 0], [4, 1], [11, 0]].forEach(function (q) { line(g, [cx + q[0], gy - 64, cx + q[0] * 0.8 + 1, gy - 50 + q[1] * 5], css(sh2(m(S.a))), 1.6); });
    P(g, D('M' + [cx - 47, gy - 110] + 'Q' + [cx - 46, gy - 158, cx - 6, gy - 164] + 'L' + [cx - 3, gy - 182] + 'L' + [cx + 7, gy - 182] + 'L' + [cx + 10, gy - 164] + 'Q' + [cx + 50, gy - 158, cx + 51, gy - 110] + 'Q' + [cx + 2, gy - 132, cx - 47, gy - 110] + 'Z'), S.hat2, 10, 2.4, 2.2, function (g) { E(g, cx - 24, gy - 146, 10, 3.6, -0.7); });
    P(g, D('M' + [cx + 1, gy - 188] + 'Q' + [cx - 26, gy - 196, cx - 44, gy - 178] + 'Q' + [cx - 48, gy - 166, cx - 40, gy - 154] + 'Q' + [cx - 37, gy - 162, cx - 30, gy - 162] + 'Q' + [cx - 28, gy - 154, cx - 22, gy - 150] + 'Q' + [cx - 22, gy - 160, cx - 12, gy - 164] + 'Q' + [cx - 2, gy - 170, cx + 4, gy - 178] + 'Z'), '#b9563f', 4, 1.8, 2); P(g, circ(cx + 2, gy - 186, 7), S.h, 2.2, 1.3, 1.9);
    P(g, D('M' + [cx - 53, gy - 106] + 'Q' + [cx + 2, gy - 138, cx + 57, gy - 106] + 'L' + [cx + 58, gy - 97] + 'Q' + [cx + 2, gy - 126, cx - 54, gy - 97] + 'Z'), dk, 3, 1.6, 2.1); [-36, -20, 24, 40].forEach(function (q) { dot(g, cx + q, gy - 111 + Math.abs(q - 2) * 0.16, 2, C(S.h)); });
    flat(g, B([cx - 42, gy - 124, cx - 38, gy - 146, cx - 20, gy - 158, cx - 14, gy - 148, cx - 26, gy - 142, cx - 28, gy - 130, cx - 36, gy - 122]), S.moss); clock(g, cx + 3, gy - 135, 14, { fly: die });
  }
  if (die) { P(g, B([cx - 78, gy + 2, cx - 72, gy - 28, cx - 34, gy - 44, cx + 34, gy - 44, cx + 72, gy - 28, cx + 78, gy + 2]), S.A, 9, 2.4, 2.1); flat(g, B([cx - 60, gy - 26, cx - 36, gy - 38, cx - 14, gy - 36, cx - 34, gy - 24]), S.moss); g.save(); g.translate(cx - 4, gy - 28); g.rotate(-0.16); g.scale(0.92, 0.92); g.translate(-cx, -gy + 68); head(); g.restore(); sword(cx + 58, gy - 98, 0.3, 0.9); return; }
  g.save(); g.translate(cx, gy); g.rotate(a); g.translate(-cx, -gy);
  [[cx - 24, 0], [cx + 26, 1]].forEach(function (l) { P(g, R(l[0] - 19, gy - 30, 38, 32, 8), l[1] ? S.a : S.A, 6, 2, 2.1); });
  P(g, D('M' + [cx - 45, gy - 82] + 'Q' + [cx, gy - 94, cx + 47, gy - 82] + 'Q' + [cx + 62, gy - 48, cx + 58, gy - 14] + 'Q' + [cx, gy - 2, cx - 57, gy - 14] + 'Q' + [cx - 61, gy - 48, cx - 45, gy - 82] + 'Z'), S.A, 11, 2.4, 2.2);
  for (var y = 0; y < 3; y++) for (var x = 0; x < 7; x++) { var X = cx - 48 + x * 16 + (y % 2) * 8 - 4, Y = gy - 48 + y * 13; if (X > cx + 46) continue; curve(g, X, Y, X + 8, Y + 11, X + 16, Y, css(sh2(m(S.A))), 2); }
  if (cast || atk) { P(g, cap(cx - 48, gy - 72, cx - 70, gy - (cast ? 118 : 44), 15), S.a, 5, 2, 2.1); bigHand(g, cx - 72, gy - (cast ? 134 : 34), 0, 0.92, S.h); }
  g.save(); g.translate(0, 4); head(); g.restore();
  P(g, B([cx - 78, gy - 62, cx - 72, gy - 88, cx - 48, gy - 92, cx - 34, gy - 78, cx - 42, gy - 56, cx - 66, gy - 50]), S.hat2, 6, 2.2, 2.1); P(g, B([cx + 80, gy - 62, cx + 74, gy - 88, cx + 50, gy - 92, cx + 36, gy - 78, cx + 44, gy - 56, cx + 68, gy - 50]), S.hat2, 6, 2.2, 2.1);
  if (atk) { sword(cx + 62, gy - 66, -1.15); P(g, cap(cx + 56, gy - 70, cx + 66, gy - 60, 14), S.a, 5, 2, 2.1); bigHand(g, cx + 66, gy - 60, -0.6, 0.86, S.h); }
  else if (cast) { sword(cx + 72, gy - 118, PI); P(g, cap(cx + 56, gy - 70, cx + 72, gy - 106, 14), S.a, 5, 2, 2.1); bigHand(g, cx + 72, gy - 118, 0, 0.86, S.h); }
  else { P(g, cap(cx - 62, gy - 62, cx - 66, gy - 36, 13), S.a, 5, 2, 2.1); bigHand(g, cx - 62, gy - 26, 0, 0.8, S.h); sword(cx + 80, gy - 112, 0, 0.94); P(g, cap(cx + 60, gy - 68, cx + 72, gy - 92, 13), S.a, 5, 2, 2.1); bigHand(g, cx + 78, gy - 112, 0, 0.82, S.h); }      // 큰 칼을 옆에 짚고 섰다
  g.restore();
}
big2('fb_stone', { side: 12, up: 24, bust: [46, 44, 0.74], draw: generalP, lite: function (g, W, H, p) { if (p === 'cast') halo(g, W / 2 + 72, 30, 40, '#9ff4d0', 0.6); if (p === 'atk') curve(g, W / 2 + 40, 40, W - 4, 90, W - 14, H - 20, 'rgba(236,250,242,.8)', 6); } });

// 가래울 섬 이끼 돌 등대: 등실이 외눈이다. 길 잃은 배를 부르느라 불을 못 끈다
function towerP(g, W, H, pose) {
  var gy = H - 8, cx = W / 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.1 : hit ? -0.09 : 0, dn = die ? 46 : 0, lk = atk ? 6 : 2;
  function fist(x, y, s) { P(g, V([x - 20 * s, y + 6 * s, x - 14 * s, y - 15 * s, x + 7 * s, y - 18 * s, x + 21 * s, y - 5 * s, x + 17 * s, y + 14 * s, x - 9 * s, y + 18 * s]), ST.a, 6 * s, 2, 2.1); flat(g, V([x - 14 * s, y - 14 * s, x + 6 * s, y - 17 * s, x + 2 * s, y - 9 * s, x - 9 * s, y - 6 * s]), ST.moss); crack(g, [x + 4 * s, y - 2 * s, x + 1 * s, y + 6 * s, x + 6 * s, y + 12 * s], ST.a, 2); }
  g.save(); g.translate(cx, gy); g.rotate(a); g.translate(-cx, -gy);
  P(g, V([cx - 76, gy + 1, cx - 70, gy - 20, cx - 46, gy - 32, cx - 14, gy - 26, cx + 20, gy - 34, cx + 54, gy - 26, cx + 72, gy - 14, cx + 78, gy + 1]), ST.A, 6, 2.2, 2.1); [[-52, -14, 5], [46, -16, 5], [60, -8, 4], [-38, -8, 4]].forEach(function (q) { barnacle(g, cx + q[0], gy + q[1], q[2]); });
  if (!die) { P(g, cap(cx - 32, gy - 82, cx - 60, gy - (cast ? 112 : 62), 10), ST.A, 4, 1.8, 2.1); fist(cx - 68, cast ? gy - 126 : gy - 44, 1); }
  g.save(); g.beginPath(); g.rect(-60, -60, W + 120, gy + 50); g.clip(); g.translate(0, dn);
  var b = D('M' + [cx - 44, gy - 20 - dn * 0.4] + 'L' + [cx - 31, gy - 128] + 'L' + [cx + 31, gy - 128] + 'L' + [cx + 44, gy - 20 - dn * 0.4] + 'Q' + [cx, gy - 8 - dn * 0.4, cx - 44, gy - 20 - dn * 0.4] + 'Z'); P(g, b, '#d9d3c0', 11, 2.4, 2.2);
  inside(g, b, function () { flat(g, D('M' + [cx - 50, gy - 100] + 'Q' + [cx, gy - 88, cx + 50, gy - 100] + 'L' + [cx + 50, gy - 74] + 'Q' + [cx, gy - 62, cx - 50, gy - 74] + 'Z'), '#c25a45'); flat(g, D('M' + [cx - 50, gy - 48] + 'Q' + [cx, gy - 36, cx + 50, gy - 48] + 'L' + [cx + 50, gy - 6] + 'L' + [cx - 50, gy - 6] + 'Z'), '#c25a45'); var q = g.createLinearGradient(cx, 0, cx + 44, 0); q.addColorStop(0, 'rgba(40,30,60,0)'); q.addColorStop(1, 'rgba(40,30,60,.42)'); g.fillStyle = q; g.fillRect(cx, 0, 60, H);
    flat(g, B([cx - 48, gy - 126, cx - 20, gy - 130, cx - 12, gy - 118, cx - 24, gy - 108, cx - 26, gy - 92, cx - 34, gy - 84, cx - 50, gy - 88]), ST.moss); flat(g, B([cx + 46, gy - 60, cx + 30, gy - 52, cx + 22, gy - 34, cx + 30, gy - 22, cx + 50, gy - 18]), ST.moss); [[-14, 112, 3], [16, 104, 2], [-22, 56, 2], [10, 28, 2]].forEach(function (q) { line(g, [cx + q[0], gy - q[1], cx + q[0] + 12, gy - q[1] + 1], css(sh2(m('#d9d3c0')), 0.6), 1.8); }); });
  g.beginPath(); b(g); g.lineWidth = 2.2; g.strokeStyle = css(ink(m('#d9d3c0'))); g.stroke();
  // 입: 아치문이 벌어졌다
  P(g, D('M' + [cx - 11, gy - 18] + 'L' + [cx - 11, gy - 36] + 'Q' + [cx + 1, gy - 51, cx + 13, gy - 36] + 'L' + [cx + 13, gy - 18] + 'Z'), '#4a3a38', 0, 0, 2); clock(g, cx + 1, gy - 70, 16, { fly: die });
  // 등실
  P(g, D('M' + [cx - 44, gy - 126] + 'L' + [cx - 40, gy - 138] + 'L' + [cx + 40, gy - 138] + 'L' + [cx + 44, gy - 126] + 'Q' + [cx, gy - 116, cx - 44, gy - 126] + 'Z'), ST.a, 4, 2, 2.1);
  P(g, R(cx - 31, gy - 178, 62, 41, 8), '#2c3a42', 0, 0, 2.2); if (die) bigEye(g, cx, gy - 158, 14, 'die', { k: '#ffe28a' }); else if (hit) bigEye(g, cx, gy - 158, 15, 'hit', { k: '#ffe28a' }); else bigEye(g, cx, gy - 158, 18, pose, { w: '#ffe9a0', p: '#5a3a1c', dx: lk + 3 });
  [-31, 31].forEach(function (q) { P(g, R(cx + q - 4, gy - 180, 8, 44, 3), ST.A, 2, 1.2, 1.9); });
  P(g, D('M' + [cx - 45, gy - 174] + 'Q' + [cx - 24, gy - 202, cx - 5, gy - 206] + 'L' + [cx - 4, gy - 216] + 'L' + [cx + 4, gy - 216] + 'L' + [cx + 5, gy - 206] + 'Q' + [cx + 24, gy - 202, cx + 45, gy - 174] + 'Q' + [cx, gy - 188, cx - 45, gy - 174] + 'Z'), '#4f7f78', 6, 2.2, 2.2); flat(g, B([cx - 38, gy - 180, cx - 24, gy - 196, cx - 8, gy - 200, cx - 14, gy - 190, cx - 26, gy - 182]), ST.moss);
  g.restore();
  if (die) { P(g, V([cx - 52, gy + 1, cx - 44, gy - 13, cx - 20, gy - 9, cx - 4, gy - 16, cx + 18, gy - 9, cx + 40, gy - 15, cx + 54, gy + 1]), ST.A, 4, 2, 2.1); fist(cx - 64, gy - 13, 0.84); fist(cx + 64, gy - 13, 0.84); } else { var fx = atk ? cx + 74 : cast ? cx + 62 : cx + 64, fy = atk ? gy - 66 : cast ? gy - 126 : gy - 44; P(g, cap(cx + 34, gy - 82, (cx + 34 + fx) / 2 + 6, (gy - 82 + fy) / 2, 10), ST.A, 4, 1.8, 2.1); fist(fx, fy, 1.08); }
  g.restore();
}
big2('fb_isle', { side: 12, up: 26, bust: [52, 4, 0.76], draw: towerP, lite: function (g, W, H, p) { if (p === 'die') return; var x = W / 2 + (p === 'atk' ? 18 : p === 'hit' ? -14 : 4), y = H - 166; halo(g, x, y, p === 'cast' ? 54 : 32, '#ffe9a0', p === 'hit' ? 0.2 : 0.5); if (p !== 'hit') { var q = g.createLinearGradient(x, 0, W, 0); q.addColorStop(0, 'rgba(255,236,160,0)'); q.addColorStop(0.4, 'rgba(255,236,160,' + (p ? 0.6 : 0.36) + ')'); q.addColorStop(1, 'rgba(255,236,160,0)'); g.fillStyle = q; g.beginPath(); poly(g, [x + 16, y - 9, W, y - (p ? 26 : 16), W, y + (p ? 46 : 30), x + 16, y + 11]); g.fill(); } } });

// 미호동 모래톱 붉은 채굴 기계: 앞머리가 통째로 뚫개다. 다시 켜 줄 사람을 찾아 땅을 판다
function drillP(g, W, H, pose) {
  var gy = H - 8, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.04 : hit ? -0.05 : cast ? -0.05 : 0, R1 = '#c8463a', R2 = '#7e2a2a', x0 = 0;
  function cone(x, y, r, s) { turn(g, x, y, r, s, s, function () { P(g, D('M-6 -36 Q30 -30 66 0 Q30 30 -6 36 Z'), '#c3ced2', 9, 2.4, 2.2); inside(g, D('M-6 -36 Q30 -30 66 0 Q30 30 -6 36 Z'), function () { [[2, 0], [20, 1], [38, 2]].forEach(function (q) { [[css(ink(m('#7d8c94'))), 6.4], [C('#7d8c94'), 3.4]].forEach(function (c) { curve(g, q[0], -40, q[0] + 20, 0, q[0] + 2 + q[1] * 3, 40, c[0], c[1]); }); }); }); P(g, R(-18, -40, 15, 80, 5), IR.A, 4, 1.8, 2.1); [-28, -10, 10, 28].forEach(function (q) { dot(g, -10.6, q, 2.4, C(IR.br)); }); }); }
  g.save(); g.translate(90, gy); g.rotate(a); g.translate(-90, -gy);
  // 꼬리 팔: 바가지 바퀴를 단 기중기
  if (!die) { [[60, gy - 80, 26, gy - 128], [26, gy - 128, cast ? 60 : 66, gy - (cast ? 186 : 168)]].forEach(function (l) { P(g, cap(l[0], l[1], l[2], l[3], 9), '#e0a93c', 4, 1.8, 2.1); line(g, [l[0] + (l[2] - l[0]) * 0.25, l[1] + (l[3] - l[1]) * 0.25, l[0] + (l[2] - l[0]) * 0.75, l[1] + (l[3] - l[1]) * 0.75], css(sh2(m('#e0a93c'))), 2.6); }); P(g, circ(26, gy - 128, 10), IR.a, 3, 1.6, 2); }
  var bx = die ? 34 : cast ? 72 : 80, by = die ? gy - 26 : cast ? gy - 184 : gy - 164; for (var i = 0; i < 8; i++) { var q = i / 8 * PI * 2 + (atk ? 0.4 : 0); turn(g, bx + Math.cos(q) * 22, by + Math.sin(q) * 22, q + PI / 2, 1, 1, function () { P(g, D('M-7 -5 L8 -5 L6 6 L-6 6 Z'), IR.h, 1.6, 1, 1.7); }); } P(g, circ(bx, by, 20), R1, 5, 2, 2.1); P(g, circ(bx, by, 6), '#e0a93c', 1.8, 1.1, 1.8);
  // 무한궤도
  P(g, R(12, gy - 42, 138, 43, 20), IR.A, 7, 2, 2.2); [32, 58, 84, 110, 132].forEach(function (x) { P(g, circ(x, gy - 21, x === 32 || x === 132 ? 13 : 9.6), IR.h, 3.4, 1.4, 1.9); dot(g, x, gy - 21, 3, C(IR.A)); }); for (i = 0; i < 9; i++) line(g, [22 + i * 14.4, gy - 42, 22 + i * 14.4, gy - 38], css(ink(m(IR.a))), 2.4);
  // 몸
  g.translate(0, die ? 8 : 0); P(g, D('M' + [20, gy - 44] + 'L' + [24, gy - 84] + 'Q' + [28, gy - 98, 44, gy - 98] + 'L' + [76, gy - 98] + 'L' + [84, gy - 126] + 'Q' + [88, gy - 134, 98, gy - 134] + 'L' + [134, gy - 130] + 'Q' + [146, gy - 126, 146, gy - 112] + 'L' + [148, gy - 44] + 'Z'), R1, 11, 2.6, 2.2);
  P(g, D('M' + [22, gy - 62] + 'L' + [148, gy - 62] + 'L' + [148, gy - 50] + 'L' + [21, gy - 50] + 'Z'), '#f0dcae', 2, 0, 1.6); for (i = 0; i < 9; i++) flat(g, V([24 + i * 14, gy - 50, 31 + i * 14, gy - 50, 37 + i * 14, gy - 62, 30 + i * 14, gy - 62]), '#3a3438');
  clock(g, 50, gy - 80, 14, { fly: die }); [[30, gy - 90], [72, gy - 90], [140, gy - 72]].forEach(function (q) { dot(g, q[0], q[1], 2.4, C(IR.br)); });
  P(g, D('M' + [40, gy - 98] + 'L' + [38, gy - 122] + 'L' + [54, gy - 124] + 'L' + [54, gy - 98] + 'Z'), IR.a, 3, 1.6, 2); P(g, R(34, gy - 128, 24, 8, 3), IR.A, 2, 1.2, 1.9);
  // 조종실이 얼굴
  P(g, D('M' + [90, gy - 122] + 'L' + [138, gy - 119] + 'L' + [140, gy - 80] + 'Q' + [112, gy - 74, 86, gy - 80] + 'Z'), '#26343c', 0, 0, 2.2); [[102, 1, 11], [127, -1, 10]].forEach(function (e) { bigEye(g, e[0], gy - 100, e[2], pose, { s: e[1], w: '#ffe9a0', p: '#4a2c1c', dx: 3, k: die || hit ? '#ffe28a' : null }); });
  P(g, D('M' + [82, gy - 132] + 'Q' + [112, gy - 146, 146, gy - 128] + 'L' + [148, gy - 120] + 'Q' + [112, gy - 134, 80, gy - 123] + 'Z'), R2, 3, 1.8, 2.1);
  cone(die ? 158 : atk ? 168 : 160, gy - (die ? 40 : cast ? 74 : 62), die ? 0.34 : cast ? -0.3 : 0.04, atk ? 1.06 : 1);
  g.restore();
}
big2('fb_desert', { side: 14, up: 24, bust: [52, 66, 0.66], draw: function (g, W, H, p) { g.translate(4, 0); g.translate(110, H - 8); g.scale(0.94, 0.94); g.translate(-110, -(H - 8)); drillP(g, W, H, p); }, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#58d6ae', 0.26); if (p !== 'die') { halo(g, 44, H - 140, 20, '#e8dccc', 0.7); halo(g, 30, H - 156, 22, '#e8dccc', 0.5); } }, lite: function (g, W, H, p) { if (p === 'die' || p === 'hit') return; halo(g, 116, H - 102, 34, '#ffe9a0', 0.34); if (p === 'atk') [[222, 150, 8], [214, 124, 5], [220, 180, 6]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#fff0b0', 0.95); }); } });

// 눈보라 너머 눈삽 거인: 산 하나 몫의 눈을 치우던 큰 기계. 어깨에 치우다 만 눈산과 얼어붙은 솔 둘
function plowGiant(g, W, H, pose) {
  var gy = H - 8, cx = W / 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.07 : hit ? -0.07 : 0;
  function blade(x, y, r, s, k) { turn(g, x, y, r, s * k, s, function () { P(g, D('M-26 -42 Q-8 -46 14 -40 Q28 -4 18 42 Q-6 50 -26 42 Q-8 2 -26 -42 Z'), PL.blade, 9, 2.6, 2.2); [[-14, -30, 0, -32], [-6, -8, 12, -10], [-8, 16, 10, 16]].forEach(function (l) { line(g, l, css(sh1(m(PL.blade))), 2.6); }); P(g, D('M-26 42 Q-6 50 18 42 L20 50 Q-6 60 -29 50 Z'), '#e6b23c', 2.4, 1.4, 1.9); P(g, B([-22, -40, -14, -50, 0, -46, 12, -50, 20, -36, 8, -30, -4, -34, -14, -28]), PL.snow, 3, 1.4, 1.8); }); }
  function pine(x, y, s) { turn(g, x, y, 0, s, s, function () { P(g, R(-4, -8, 8, 12, 2), '#6e4a34', 2, 1, 1.7); [[0, 20], [-13, 16], [-25, 12]].forEach(function (q) { P(g, V([-q[1], q[0] - 6, q[1], q[0] - 6, 0, q[0] - 28]), '#4f8a7c', 3, 1.4, 1.8); flat(g, V([-q[1] * 0.42, q[0] - 17, q[1] * 0.42, q[0] - 17, 0, q[0] - 27]), PL.snow); }); }); }
  if (die) { P(g, B([cx - 88, gy + 3, cx - 74, gy - 26, cx - 40, gy - 38, cx + 10, gy - 30, cx + 50, gy - 42, cx + 80, gy - 22, cx + 90, gy + 3]), PL.snow, 7, 2.2, 2.1); blade(cx + 62, gy - 34, 0.5, 0.86, 1); }
  g.save(); g.translate(cx, gy); g.rotate(die ? -0.16 : a); g.translate(-cx, -gy); if (die) { g.translate(cx - 10, gy - 6); g.scale(0.8, 0.8); g.translate(-cx, -gy + 34); }
  if (!die) { [[cx - 27, 0], [cx + 27, 1]].forEach(function (l) { P(g, R(l[0] - 13, gy - 56, 26, 34, 5), IR.a, 5, 1.8, 2.1); P(g, R(l[0] - 24, gy - 27, 48, 28, 13), IR.A, 5, 1.8, 2.1); [-11, 11].forEach(function (q) { P(g, circ(l[0] + q, gy - 13, 7), IR.h, 2.2, 1.2, 1.8); }); });
    P(g, cap(cx - 50, gy - 118, cx - 74, gy - (cast ? 150 : 84), 11), IR.a, 4, 1.8, 2.1); blade(cx - (cast ? 74 : 72), gy - (cast ? 168 : 48), cast ? 0.5 : 0.06, 0.92, -1); }
  P(g, R(cx - 56, gy - 142, 112, 98, 13), PL.a, 13, 2.8, 2.3); inside(g, R(cx - 56, gy - 142, 112, 98, 13), function () { flat(g, R(cx - 60, gy - 62, 120, 20, 0), '#3a3438'); for (var i = -1; i < 9; i++) flat(g, V([cx - 60 + i * 16, gy - 44, cx - 51 + i * 16, gy - 44, cx - 41 + i * 16, gy - 62, cx - 50 + i * 16, gy - 62]), PL.a); }); g.beginPath(); RR(g, cx - 56, gy - 142, 112, 98, 13); g.lineWidth = 2.3; g.strokeStyle = css(ink(m(PL.a))); g.stroke();
  P(g, R(cx - 44, gy - 130, 92, 40, 11), '#22323c', 0, 0, 2.2); [[cx - 20, 1, 14], [cx + 22, -1, 13]].forEach(function (e) { bigEye(g, e[0], gy - 110, e[2], pose, { s: e[1], w: PL.ice, p: '#17303c', dx: 4, k: die || hit ? PL.ice : null }); });
  clock(g, cx + 2, gy - 74, 15, { fly: die }); [[-46, 82], [48, 82]].forEach(function (q) { dot(g, cx + q[0], gy - q[1], 3, C(PL.A)); });
  // 어깨의 눈산
  P(g, B([cx - 70, gy - 132, cx - 66, gy - 152, cx - 44, gy - 160, cx - 28, gy - 180, cx - 4, gy - 176, cx + 14, gy - 188, cx + 36, gy - 170, cx + 54, gy - 160, cx + 70, gy - 146, cx + 68, gy - 128, cx + 54, gy - 134, cx + 46, gy - 122, cx + 32, gy - 134, cx + 8, gy - 130, cx - 10, gy - 136, cx - 26, gy - 128, cx - 36, gy - 134, cx - 50, gy - 118, cx - 58, gy - 130]), PL.snow, 8, 2.4, 2.2); [[cx - 42, 124, 15], [cx + 40, 126, 13], [cx + 58, 132, 10]].forEach(function (q) { P(g, V([q[0] - 4, gy - q[1], q[0] + 4, gy - q[1], q[0], gy - q[1] + q[2]]), PL.ice, 1.4, 0.8, 1.6); });
  if (!die) { pine(cx - 40, gy - 160, 0.86); pine(cx + 36, gy - 172, 0.72); }
  P(g, R(cx - 13, gy - 194, 22, 17, 7), '#f07a34', 3.4, 1.8, 2.1); P(g, R(cx - 18, gy - 181, 32, 7, 3), IR.A, 1.8, 1.1, 1.8);
  if (!die) { var bx = atk ? cx + 82 : cast ? cx + 76 : cx + 74, by = atk ? gy - 62 : cast ? gy - 168 : gy - 48; P(g, cap(cx + 52, gy - 118, bx - 4, (gy - 118 + by) / 2 + (cast ? 0 : 8), 11), IR.a, 4, 1.8, 2.1); blade(bx, by, atk ? -0.2 : cast ? -0.5 : -0.06, atk ? 1.06 : 0.94, 1); P(g, circ(cx + 54, gy - 118, 13), IR.h, 4, 1.6, 2.1); P(g, circ(cx - 52, gy - 118, 13), IR.h, 4, 1.6, 2.1); }
  g.restore();
}
big2('fb_beyond', { side: 14, up: 24, bust: [56, 34, 0.72], draw: plowGiant, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 108, '#8fd8ee', 0.3); if (p !== 'die') halo(g, W / 2 - 2, H - 194, 30, '#ff9a44', 0.6); }, lite: function (g, W, H, p) { if (p === 'die') return; halo(g, W / 2 - 2, H - 193, 16, '#ffd9a0', 0.7); if (p === 'atk') { halo(g, W - 14, H - 40, 26, '#ffffff', 0.7); halo(g, W - 34, H - 18, 20, '#ffffff', 0.6); } if (p === 'cast') [[20, 40, 7], [220, 30, 8], [40, 90, 5], [206, 96, 5]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff', 0.95); }); } });
})();
