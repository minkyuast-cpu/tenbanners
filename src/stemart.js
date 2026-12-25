// 따끄쎄이버 — 화마다 갈아입는 겉옷의 그림 (표는 stem.js · 틀은 mon6.js). 새로 그린 것은 이야기에 꼭 있어야 하는 것뿐이고, 나머지는 있는 그림의 빛깔을 바꾸거나 끊긴 몸을 온전하게 되돌린다
//   새로 그린 것: 장승 · 솟대 새 · 묻는 이웃 · 종이학 · 눈사람 · 온천 손님 · 불붙은 석탄 셋 · 파리 셋
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT || !N.echoRaw) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, css = T.css, sh1 = T.sh1, sh2 = T.sh2, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, upper = K.upper, halo = K.halo, shine = K.shine, PI = Math.PI, EK = N.echoKit, EC = EK.EC;
N.G6.neigh = { name: '저쪽 이웃', rim: '#b9c4d6' }; N.G6.dream = { name: '꿈', rim: '#cfe9ff' }; N.G6.coal = { name: '석탄', rim: '#ffb067' }; N.G6.wet = { name: '젖은 것', rim: '#a8dcff' };
function P(g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd, hl: hl, ln: ln, gl: gl }); }
function R(x, y, w, h, r) { return function (g) { RR(g, x, y, w, h, r); }; }
function V(p) { return function (g) { poly(g, p); }; }
function B(p) { return function (g) { blob(g, p); }; }
function lean(g, pose, a, fn) { g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? a : pose === 'hit' ? -a * 0.8 : 0); g.translate(-32, -60 - (pose === 'cast' ? 2 : 0)); fn(); g.restore(); }
function lie(g, a, s, fn) { g.save(); g.translate(32, 45); g.rotate(a); g.scale(s, s); g.translate(-32, -40); fn(); g.restore(); }
function sparks(g) { shine(g, 14, 20, 3, '#fff3c0', 0.95); shine(g, 47, 16, 2.4, '#fff3c0', 0.95); shine(g, 32, 9, 2, '#fff3c0', 0.8); }

// ───────── 빛깔 갈아입기 ─────────
//   같은 몸 · 같은 자세. 그린 것 위에 빛깔(color)과 어두움(multiply)만 덮는다 (필터를 쓰지 않아 어느 전화에서나 같다)
function mkc(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function dye(name, src, o) {
  var S = N.MON6[src]; if (!S) return;
  add(name, { g: o.g || S.g, lw: S.lw, olw: S.olw, glow: o.glow || S.glow, lite: function (g, p) { if (S.lite && !o.dark) S.lite(g, p); if (o.lite) o.lite(g, p); }, draw: function (g, pose, step) {
    var cv = g.canvas, a = mkc(cv.width, cv.height), ag = a.getContext('2d'), b, bg; ag.setTransform(g.getTransform()); ag.lineJoin = 'round'; S.draw(ag, pose, step);
    b = mkc(cv.width, cv.height); bg = b.getContext('2d'); bg.drawImage(a, 0, 0);
    if (o.c) { bg.globalAlpha = o.a == null ? 0.9 : o.a; bg.globalCompositeOperation = 'color'; bg.fillStyle = o.c; bg.fillRect(0, 0, b.width, b.height); }
    if (o.m) { bg.globalAlpha = 1; bg.globalCompositeOperation = 'multiply'; bg.fillStyle = o.m; bg.fillRect(0, 0, b.width, b.height); }
    if (o.s) { bg.globalAlpha = o.sa || 0.4; bg.globalCompositeOperation = 'screen'; bg.fillStyle = o.s; bg.fillRect(0, 0, b.width, b.height); }
    bg.globalAlpha = 1; bg.globalCompositeOperation = 'destination-in'; bg.drawImage(a, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(b, 0, 0); g.restore(); if (o.top && pose !== 'die') o.top(g, pose, step);
  } });
}
// 그늘로 물들인 것에는 이 무리의 표식(흰 눈빛 · 삼킨 노란 불)을 얹는다. e = [x0, y0, x1, y1] 두 눈 · f = [x, y] 불빛
function duskTop(e, f) { return function (g) { if (e) [[e[0], e[1], 1], [e[2], e[3], -1]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 3.4 * q[2], q[1] - 2.6, q[0] + 2.6 * q[2], q[1] + 0.4, q[0] - 1.8 * q[2], q[1] + 2.6]); }, '#f3efff', { flat: 1, ln: 0.6 }); }); if (f) part(g, circ(f[0], f[1], 3.2), '#ffcf52', { sd: 0.8, hl: 0.8, ln: 0.7 }); }; }
function dusk(name, src, e, f) { dye(name, src, { g: 'dusk', c: '#4f4296', a: 0.86, m: '#7a70ae', dark: 1, glow: function (g) { halo(g, 32, 38, 27, '#8a76ff', 0.32); }, top: duskTop(e, f), lite: function (g, p) { if (p === 'die') return halo(g, 25, 26, 17, '#ffd257', 0.55); if (f) halo(g, f[0], f[1], 12, '#ffc23e', 0.55); } }); }
function wet(name, src) { dye(name, src, { g: 'wet', c: '#4f9fe0', a: 0.82, s: '#9fd8ff', sa: 0.22, dark: 1, glow: function (g) { halo(g, 32, 38, 27, '#8fd0ff', 0.34); }, lite: function (g, p) { [[9, 30], [55, 24], [52, 47], [12, 50]].forEach(function (q) { shine(g, q[0], q[1], 2.2, '#eafaff', 0.9); }); } }); }
function ice(name, src) { dye(name, src, { g: 'dusk', c: '#6fb7ee', a: 0.72, s: '#bfe6ff', sa: 0.34, glow: function (g) { halo(g, 32, 38, 27, '#a8dcff', 0.36); }, lite: function (g) { [[10, 22], [54, 18], [55, 46]].forEach(function (q) { shine(g, q[0], q[1], 2.6, '#ffffff', 0.95); }); } }); }
function ash(name, src) { dye(name, src, { g: 'knight', c: '#6f6862', a: 0.7, m: '#a39a94' }); }
function mud(name, src) { dye(name, src, { g: 'dusk', c: '#8a5a34', a: 0.86, m: '#b59a86' }); }

// ───────── 온전한 몸 ─────────
//   끊긴 몸(mon6c.js)을 자르지 않고 그린다. face: 'black' 까만 눈의 이웃 · 'sleep' 눈 감은 병사
function whole(name, src, face, g6) {
  var O = N.echoRaw[src], S = N.MON6[src]; if (!O) return;
  add(name, { g: g6, glow: function (g) { halo(g, 32, 38, 26, g6 === 'neigh' ? '#7f8fb0' : '#ffe0a0', 0.24); }, lite: O.lite, draw: function (g, pose, step) {
    N.echoFace.k = pose === 'die' ? 'sleep' : face;
    try {
      g.translate(32, 60); g.scale(O.s || 0.95, O.s || 0.95); g.translate(-32, -61);
      if (O.pre) O.pre(g, pose === 'die' ? 'hit' : pose, step);
      if (pose === 'die') lie(g, -1.3, 0.86, function () { O.draw(g, 'hit', 0, true); }); else { O.draw(g, pose, step, false); if (O.post) O.post(g, pose, step); }
    } finally { N.echoFace.k = ''; }
  } });
}

// ───────── 9화: 섬을 지키던 것들 ─────────
// 장승: 물이끼 낀 돌기둥. 부릅뜬 눈, 주먹코, 드러낸 이. 두 손은 늘 섬을 받치던 모양
var JS = { a: '#9aa39b', A: '#66716c', h: '#c3cbbf', moss: '#6e9b4e', d: '#2c302f' };
function totem(g, pose) {
  var up = pose === 'cast' ? -9 : pose === 'atk' ? -3 : 0;
  P(g, R(15.6, 14, 32.8, 46, 5), JS.a, 5, 1.6); P(g, B([12, 60, 13, 55, 24, 54, 40, 54.6, 51, 55, 52, 60, 32, 61.6]), JS.A, 2, 1);
  P(g, function (g) { g.moveTo(11, 17); g.quadraticCurveTo(13, 12.6, 20, 12.4); g.quadraticCurveTo(20, 3.4, 32, 3); g.quadraticCurveTo(44, 3.4, 44, 12.4); g.quadraticCurveTo(51, 12.6, 53, 17); g.quadraticCurveTo(32, 21, 11, 17); g.closePath(); }, JS.A, 3, 1.3);
  P(g, B([12, 15, 20, 12.4, 27, 14, 24, 18, 17, 18.4]), JS.moss, 1, 0.8); P(g, B([40, 53, 46, 49, 49, 54, 46, 58, 41, 57]), JS.moss, 1, 0.8);
  [[24, 1], [40, 0.94]].forEach(function (q) { P(g, circ(q[0], 27, 6.4 * q[1]), '#f4f1e2', 1.6, 1); g.fillStyle = JS.d; g.beginPath(); E(g, q[0] + (pose === 'atk' ? 1.6 : 0.4), 27.4, 2.6, 2.9); g.fill(); });
  line(g, [16.6, 20.6, 29, 22.6], css(m(JS.d)), 2.4); line(g, [47.4, 20.6, 35, 22.6], css(m(JS.d)), 2.4);
  P(g, B([28, 37, 29.6, 29.6, 32, 28, 34.6, 29.6, 36.4, 37, 32, 39]), JS.h, 1.8, 1);
  P(g, R(20.4, 40.6, 23.6, 7.6, 3), '#4a2f2c', 0, 0); for (var i = 0; i < 5; i++) P(g, R(21.6 + i * 4.3, 41.4, 3.7, i % 2 ? 4 : 5.4, 0.9), '#f1ecd6', 0.4, 0.3, 0.7);
  [[12.4, 1], [51.6, -1]].forEach(function (q) { P(g, cap(q[0] + q[1] * 3, 44, q[0], 37 + up, 3.7), JS.a, 1.4, 1); P(g, circ(q[0], 34 + up, 4.6), JS.h, 1.5, 1); });
}
add('stem_jangseung', { g: 'lost', olw: 1.35, glow: function (g) { halo(g, 32, 38, 27, '#a8c8a0', 0.26); }, lite: function (g, p) { if (p === 'die') sparks(g); }, draw: function (g, pose, step) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, -61.4); if (pose === 'atk') g.translate(0, -3.4); if (pose === 'die') { g.translate(0, -7); return lie(g, 1.4, 0.8, function () { totem(g, 'hit'); }); } lean(g, pose, 0.24, function () { if (step) { g.translate(32, 60); g.rotate(step === 1 ? 0.05 : -0.05); g.translate(-32, -60); } totem(g, pose); }); } });
dye('stem_jangseung_ice', 'stem_jangseung', { g: 'dusk', c: '#74b8ea', a: 0.8, s: '#bfe6ff', sa: 0.3, glow: function (g) { halo(g, 32, 38, 27, '#a8dcff', 0.36); }, lite: function (g) { shine(g, 12, 20, 2.8, '#fff', 0.95); shine(g, 53, 44, 2.6, '#fff', 0.95); } });
// 솟대 새: 장대 끝에 앉아 섬을 내다보던 나무 오리. 장대째 날아온다
function sotdae(g, pose, step, c) {
  var w = pose === 'atk' ? -14 : pose === 'cast' ? -20 : step === 1 ? 8 : step === 2 ? -12 : -6;
  if (!c.np) P(g, cap(31, 36, pose === 'atk' ? 20 : 29, 60, 1.8), c.p, 0.8, 0.6);
  P(g, V([9, 30, 20, 24, 22, 34, 11, 39]), c.A, 1.6, 0.8);
  P(g, B([14, 33, 20, 25, 32, 23, 43, 26, 46, 32, 40, 39, 26, 41, 17, 38]), c.a, 4, 1.4);
  P(g, B([39, 31, 42, 20, 45, 11, 51, 8, 57, 12, 57, 18, 52, 21, 50, 28, 46, 34]), c.a, 3, 1.2);
  P(g, V([55.6, 11.4, 63, 15.4, 55.8, 18]), c.b, 1, 0.7);
  g.save(); g.translate(29, 29); g.rotate(w / 26); P(g, B([4, 0, -4, -12, -18, -20, -25, -17, -22, -8, -11, 0, -2, 4]), c.h, 3, 1.2); line(g, [-6, -7, -17, -14], css(sh2(m(c.a))), 1.1); line(g, [-6, -3, -18, -9], css(sh2(m(c.a))), 1.1); g.restore();
  if (c.eye) { part(g, V([48.4, 11.4, 54, 13.6, 49.6, 15.6]), c.eye, { flat: 1, ln: 0.6 }); part(g, circ(31, 34, 3), '#ffcf52', { sd: 0.8, hl: 0.7, ln: 0.7 }); } else dot(g, 51.6, 13.6, 1.5, '#241a14');
  line(g, [18, 32, 42, 30.6], css(sh2(m(c.a))), 0.9);
}
var WOOD = { a: '#b98a56', A: '#7d5a36', h: '#d6aa74', p: '#8a6844', b: '#e0a63c' }, CROW = { a: '#4b3f8c', A: '#2d2557', h: '#6a5cba', p: '#2d2557', b: '#8a7fd0', eye: '#f3efff', np: 1 };
function bird(n, c, g6, gl) { add(n, { g: g6, glow: function (g) { halo(g, 32, 32, 27, gl, 0.3); }, lite: function (g, p) { if (p === 'die') return sparks(g); if (c.eye) halo(g, 31, 34, 11, '#ffc23e', 0.5); }, draw: function (g, pose, step) { g.translate(30, 60); g.scale(0.9, 0.9); g.translate(-32, -62); if (pose === 'die') return lie(g, 2.4, 0.86, function () { sotdae(g, 'hit', 0, c); }); if (pose === 'hit') { g.translate(32, 32); g.rotate(-0.24); g.translate(-32, -32); } sotdae(g, pose, step, c); } }); }
bird('stem_sotdae', WOOD, 'lost', '#c8e0b0'); 
// 그늘 까마귀: 솟대와 같은 뼈대, 장대 없이
(function () { var c = CROW; add('stem_crow', { g: 'dusk', glow: function (g) { halo(g, 32, 32, 27, '#8a76ff', 0.34); }, lite: function (g, p) { if (p === 'die') return halo(g, 25, 30, 16, '#ffd257', 0.55); halo(g, 31, 38, 11, '#ffc23e', 0.55); }, draw: function (g, pose, step) { g.translate(30, 60); g.scale(0.92, 0.92); g.translate(-32, -58); if (pose === 'die') return lie(g, 2.4, 0.86, function () { sotdae(g, 'hit', 0, c); }); sotdae(g, pose, step, c); [[26, 40], [33, 40]].forEach(function (q) { line(g, [q[0], q[1], q[0] - 2, q[1] + 6], css(m('#8a7fd0')), 1.8); }); } }); })();

// ───────── 17화: 묻는 이웃 ─────────
// 카디건 차림의 이웃. 두 손을 앞으로 뻗고 얼굴을 들여다본다. 눈은 까맣고 주머니에 쪽지가 나와 있다
add('stem_neighbor', { g: 'neigh', glow: function (g) { halo(g, 32, 38, 26, '#7f8fb0', 0.3); }, draw: function (g, pose, step) {
  function body(p) {
    EK.legs(g, step, '#6a7488', '#3d4354'); var y = p === 'cast' ? 30 : p === 'atk' ? 38 : p === 'hit' ? 47 : 41, x = p === 'atk' ? 57 : p === 'hit' ? 50 : 54;
    upper(g, p, function () {
      P(g, cap(24, 41, x - 7, y + 3, 2.8), '#8a7a86', 1.2, 0.8); P(g, circ(x - 6, y + 2.6, 3), EC.f, 0.9, 0.6);
      P(g, function (g) { g.moveTo(21, 37); g.quadraticCurveTo(31, 33.6, 42, 37); g.quadraticCurveTo(46, 47, 46.4, 56.4); g.quadraticCurveTo(32, 59.4, 16.4, 56.4); g.quadraticCurveTo(17.6, 46, 21, 37); g.closePath(); }, '#a3909c', 3.8, 1.2);
      P(g, V([27.4, 36.6, 37, 36.6, 35.4, 56.8, 28.6, 56.8]), '#e6dfd2', 1.6, 0.7); [42, 47, 52].forEach(function (Y) { dot(g, 38, Y, 1, css(m('#5a4c58'))); });
      P(g, V([19.4, 47.4, 25.4, 46.4, 26, 53.6, 20, 54.4]), '#8a7a86', 0.8, 0.6); P(g, V([20.6, 42.4, 25.6, 41.6, 26, 48.4, 21, 49]), '#fdf6dc', 0.8, 0.5); line(g, [22, 44.6, 24.8, 44.2], '#6a5a4a', 0.8); line(g, [22.2, 46.6, 24.4, 46.3], '#6a5a4a', 0.8);      // 쪽지
      EK.noFace(g, { c: '#e9dfd6' });
      P(g, function (g) { g.moveTo(16.4, 32); g.quadraticCurveTo(13.4, 6, 32, 5.6); g.quadraticCurveTo(48.6, 6, 47.4, 23); g.quadraticCurveTo(43.4, 14.6, 34, 17.4); g.quadraticCurveTo(24, 18.4, 21.4, 33); g.closePath(); }, '#5b5668', 3, 1.3); P(g, circ(24, 6.6, 5), '#5b5668', 1.6, 1);
      P(g, cap(41, 41, x, y, 3), '#a3909c', 1.3, 0.9); P(g, circ(x + 0.6, y, 3.1), '#e9dfd6', 0.9, 0.7);
    });
  }
  N.echoFace.k = pose === 'die' ? 'sleep' : 'black'; g.translate(31, 60); g.scale(0.94, 0.94); g.translate(-32, -61);
  try { if (pose === 'die') lie(g, -1.35, 0.86, function () { body('hit'); }); else body(pose); } finally { N.echoFace.k = ''; }
} });

// ───────── 21화: 아씨가 붙든 꿈 ─────────
// 종이학
add('stem_crane', { g: 'dream', glow: function (g) { halo(g, 32, 34, 27, '#d6ecff', 0.4); }, lite: function (g, p) { shine(g, 12, 16, 2.6, '#fff', 0.95); shine(g, 55, 44, 2.2, '#fff', 0.9); if (p === 'cast' || p === 'atk') halo(g, 54, 24, 13, '#bfe2ff', 0.7); }, draw: function (g, pose, step) {
  function go() {
    var w = pose === 'atk' ? -8 : pose === 'cast' ? -5 : step === 1 ? 6 : step === 2 ? -6 : 0;
    P(g, V([29, 38, 7, 34, 2, 22, 24, 34]), '#c3d6ea', 1.6, 0.9);      // 꼬리
    P(g, V([34, 38, 46, 34, 55, 13, 50, 12.6, 40, 31]), '#eef6ff', 1.8, 1); P(g, V([55, 13, 63, 21, 54, 18.6]), '#f08a94', 0.8, 0.6);      // 목과 부리
    P(g, V([30, 40, 20, 8 + w, 13, 3 + w, 12, 14 + w, 22, 38]), '#a9c3df', 2, 1);
    P(g, V([20, 38, 43, 36, 36, 52, 29, 52]), '#e3eefa', 2.6, 1);
    P(g, V([31, 40, 39, 10 + w, 30, 1 + w, 24, 8 + w, 25, 37]), '#ffffff', 3, 1.2); line(g, [30.4, 38, 31, 5 + w], css(rgb('#9fb8d4')), 1); line(g, [28, 42, 34, 51], css(rgb('#9fb8d4')), 0.9);
    if (pose === 'die') curve(g, 50, 15, 51.6, 16.6, 53, 15.6, '#5a6a80', 1.1); else dot(g, 51.6, 16.2, 1.2, '#3a4658');
  }
  g.translate(32, 60); g.scale(0.84, 0.84); g.translate(-32, -58); if (pose === 'die') lie(g, 0.9, 0.86, go); else { g.translate(32, 34); g.rotate(pose === 'atk' ? 0.26 : pose === 'hit' ? -0.3 : 0); g.translate(-32, -34); go(); }
} });
// 눈사람 문지기: 양동이를 쓰고 때밀이 수건을 두 손에 낀, 온천 앞의 눈사람
add('stem_snowman', { g: 'dream', glow: function (g) { halo(g, 32, 38, 28, '#d6ecff', 0.4); }, lite: function (g, p) { if (p === 'die') return sparks(g); shine(g, 9, 18, 2.6, '#fff', 0.95); }, draw: function (g, pose, step) {
  function go() {
    var y = pose === 'atk' ? 48 : pose === 'cast' ? 26 : 40, x = pose === 'atk' ? 58 : 56;
    P(g, cap(18, 43, 8, pose === 'cast' ? 28 : 45, 1.7), '#7a5a40', 0.6, 0.4); P(g, circ(7.6, pose === 'cast' ? 26 : 47, 4.4), '#8fd06a', 1.2, 1);
    P(g, circ(32, 46.6, 14.6), '#f3f9ff', 5, 1.8); P(g, circ(32, 23.6, 11.6), '#fbfdff', 4, 1.6);
    P(g, R(21, 32, 22.4, 5, 2.4), '#e0606a', 1.2, 0.9); P(g, V([37, 35, 42, 35, 43.4, 45, 37.4, 45]), '#e0606a', 1, 0.8);
    [43, 49, 55].forEach(function (Y) { dot(g, 32, Y, 1.7, '#3a4456'); });
    P(g, V([22, 15.6, 24.6, 3, 40.4, 3, 43, 15.6]), '#4a8ec8', 2.6, 1.3); line(g, [23.6, 8.4, 41.6, 8.4], css(rgb('#d9ecfa')), 1.4); P(g, R(20.6, 13.6, 24, 3.6, 1.6), '#3a6fa0', 0.9, 0.8);
    [[28.4, 1], [37, 1]].forEach(function (q) { curve(g, q[0] - 2.6, 22.6, q[0], 25.4, q[0] + 2.6, 22.6, '#2a3040', 1.6); });
    P(g, V([33, 25.4, 43.6, 28, 33, 29.2]), '#f29a3c', 0.9, 0.7); curve(g, 28.4, 31, 31, 32.6, 34, 31, '#2a3040', 1);
    P(g, cap(45, 42, x, y, 1.7), '#7a5a40', 0.6, 0.4); P(g, circ(x + 0.6, y + 0.4, 4.6), '#8fd06a', 1.3, 1);
  }
  g.translate(32, 60); g.scale(0.94, 0.94); g.translate(-32, -61); if (pose === 'die') { P(g, B([8, 60, 14, 53, 26, 50, 40, 51, 52, 54, 57, 60, 32, 62]), '#eaf4ff', 3, 1.4); g.save(); g.translate(40, 48); g.rotate(1.1); g.scale(0.8, 0.8); g.translate(-32, -9); P(g, V([22, 15.6, 24.6, 3, 40.4, 3, 43, 15.6]), '#4a8ec8', 2.6, 1.3); g.restore(); P(g, V([20, 52, 31, 54.6, 20, 56]), '#f29a3c', 0.9, 0.7); return; }
  lean(g, pose, 0.2, function () { if (step) { g.translate(32, 60); g.rotate(step === 1 ? 0.05 : -0.05); g.translate(-32, -60); } go(); });
} });
// 온천 손님: 수건을 양머리로 말아 쓰고 자면서 일어난 사람. 배 모양 바가지로 남의 꿈에 더운물을 부어 준다
add('stem_bather', { g: 'dream', glow: function (g) { halo(g, 32, 38, 27, '#ffe6d0', 0.36); }, lite: function (g, p) { if (p === 'cast') halo(g, 53, 30, 16, '#bfe8ff', 0.75); halo(g, 54, 22, 7, '#ffffff', 0.4); }, draw: function (g, pose, step) {
  function body(p) {
    var h = p === 'cast' ? [52, 33] : p === 'atk' ? [54, 41] : p === 'hit' ? [47, 47] : [50, 43]; EK.legs(g, step, '#f1cdb4', '#d59a7a');
    upper(g, p, function () {
      EK.arm(g, 23, 41, [16, 48], '#f6b26a', 2.8, '#f1cdb4');
      P(g, function (g) { g.moveTo(21.6, 37); g.quadraticCurveTo(31, 33.8, 41, 37); g.quadraticCurveTo(45, 46, 46, 55.6); g.quadraticCurveTo(32, 58.8, 17, 55.6); g.quadraticCurveTo(18, 46, 21.6, 37); g.closePath(); }, '#f6b26a', 3.6, 1.2); P(g, V([26, 36, 37.6, 36, 32, 44.6]), '#f1cdb4', 1, 0.5); line(g, [17.6, 52.4, 45.8, 52.4], css(rgb('#fff1d6')), 1.6);
      EK.noFace(g, { c: '#f4d2ba' });
      P(g, function (g) { g.moveTo(17, 22); g.quadraticCurveTo(17, 7, 32, 6.8); g.quadraticCurveTo(47, 7, 47, 21.4); g.quadraticCurveTo(32, 15.4, 17, 22); g.closePath(); }, '#fdf7ea', 3, 1.4);
      [[15, 17, 1], [49, 16.6, -1]].forEach(function (q) { P(g, circ(q[0], q[1], 6), '#fdf7ea', 2, 1.2); g.beginPath(); g.arc(q[0], q[1], 3, 0.6, 5.4); g.lineWidth = 1.3; g.strokeStyle = '#d8c9ae'; g.stroke(); });      // 양머리
      g.save(); g.translate(h[0], h[1]); P(g, V([-6, -5, 9, -5, 6.6, 3, -3.6, 3]), '#e8b04c', 1.6, 1); P(g, function (g) { E(g, 1.4, -5, 7.6, 1.9); }, '#9fdcf6', 0.8, 0.8); g.restore();
      EK.arm(g, 41, 41, h, '#f6b26a', 2.8, '#f1cdb4');
    });
  }
  N.echoFace.k = 'sleep'; g.translate(32, 60); g.scale(0.94, 0.94); g.translate(-32, -61); try { if (pose === 'die') lie(g, -1.35, 0.86, function () { body('hit'); }); else body(pose); } finally { N.echoFace.k = ''; }
} });

// ───────── 22화: 불붙은 석탄 ─────────
//   k: small 뛰어내린 덩이 · big 덩치 (주먹 둘) · spit 불티를 뱉는 것 · sun 은 29화의 해 부스러기 (빛깔만 다르다)
function coal(n, k, c) {
  add(n, { g: 'coal', glow: function (g, p) { halo(g, 32, 40, 30, c.f, p === 'cast' ? 0.62 : 0.4); }, lite: function (g, p) { if (p === 'die') return halo(g, 32, 50, 18, c.f, 0.5); halo(g, 32, 48, 12, c.l, 0.5); if (k === 'spit' && (p === 'cast' || p === 'atk')) halo(g, 55, 38, 13, c.l, 0.8); }, draw: function (g, pose, step) {
    function flame(x, y, s, a) { g.save(); g.translate(x, y); g.rotate(a || 0); g.scale(s, s); P(g, function (g) { g.moveTo(-8, 4); g.quadraticCurveTo(-11, -7, -3, -12); g.quadraticCurveTo(-2, -7, 0, -7); g.quadraticCurveTo(-2, -16, 5, -21); g.quadraticCurveTo(5, -13, 9, -8); g.quadraticCurveTo(12, 0, 7, 5); g.closePath(); }, c.f, 2, 1.2); P(g, function (g) { g.moveTo(-3, 4); g.quadraticCurveTo(-5, -3, 1, -9); g.quadraticCurveTo(6, -2, 4, 4); g.closePath(); }, c.l, 0.8, 0.6, 0.7); g.restore(); }
    if (pose === 'die') { P(g, B([10, 60, 14, 53, 24, 50, 32, 54, 38, 61]), c.A, 2, 1); P(g, B([34, 61, 38, 54, 48, 52, 55, 60]), c.a, 2, 1); line(g, [18, 55, 24, 58], css(rgb(c.l)), 1.4); flame(33, 46, 0.6, 0.2); return; }
    var j = step === 1 ? -3 : step === 2 ? 1 : pose === 'atk' ? -2 : 0, big = k === 'big'; g.translate(32, 60 + j); g.scale(0.86, 0.86); g.translate(-32, -60); g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? 0.16 : pose === 'hit' ? -0.2 : 0); g.translate(-32, -60);
    flame(24, big ? 20 : 26, big ? 0.9 : 0.8, -0.2); flame(38, big ? 19 : 24, big ? 1.1 : 1.05, 0.12);
    [[25, 58], [39, 58]].forEach(function (q) { P(g, el(q[0], q[1], 5, 2.6), c.A, 0.8, 0.7); });
    if (big) P(g, circ(8.6, pose === 'cast' ? 24 : 46, 7), c.A, 2.4, 1.2);
    P(g, big ? V([12, 48, 10, 32, 19, 19, 34, 15, 49, 22, 54, 36, 50, 52, 36, 58, 20, 57]) : V([14, 50, 12, 38, 20, 27, 33, 23.6, 46, 29, 51, 41, 47, 53, 34, 58, 21, 57]), c.a, 5, 1.8);
    line(g, [16, 40, 23, 44, 20, 51], css(rgb(c.f)), 1.8); line(g, [47, 34, 42, 40, 46, 47], css(rgb(c.f)), 1.8); line(g, [16, 40, 23, 44], css(rgb(c.l)), 0.8);
    [[27, 1], [40, 1]].forEach(function (q) { var Y = big ? 34 : 39; P(g, circ(q[0], Y, 4), '#fff6d8', 0.8, 0.8); dot(g, q[0] + 0.9, Y + 0.4, 1.9, '#2a120c'); }); line(g, [21.6, big ? 29 : 34, 30, big ? 31.6 : 36.4], css(rgb('#2a120c')), 1.8); line(g, [45.4, big ? 29 : 34, 37, big ? 31.6 : 36.4], css(rgb('#2a120c')), 1.8);
    var my = big ? 45 : 48.6; P(g, k === 'spit' ? circ(34, my, pose === 'cast' || pose === 'atk' ? 5 : 3.4) : B([26, my - 1, 33, my + 0.6, 41, my - 1, 38, my + 5, 29, my + 5]), c.l, 0, 0, 1); if (k === 'spit' && (pose === 'cast' || pose === 'atk')) flame(55, 41, 0.62, 1.3);
    if (big) P(g, circ(pose === 'atk' ? 57 : 55, pose === 'cast' ? 24 : pose === 'atk' ? 50 : 47, 7.6), c.a, 2.6, 1.4);
    g.restore();
  } });
}
var CO = { a: '#4a4148', A: '#2d272d', f: '#ff7a2c', l: '#ffd257' }, SUN = { a: '#ffc648', A: '#e08a24', f: '#ff9a3a', l: '#fff3b0' };
coal('stem_coal', 'small', CO); coal('stem_coal_big', 'big', CO); coal('stem_coal_spit', 'spit', CO); coal('stem_sunbit', 'small', SUN);

// ───────── 23화: 왕파리네 식구 ─────────
function fly(n, s, c, walk) {
  add(n, { g: 'lost', glow: function (g) { halo(g, 32, 38, 26, c.r, 0.26); }, lite: function (g, p) { if (p === 'cast') halo(g, 32, 30, 20, '#d8c0ff', 0.5); }, draw: function (g, pose, step) {
    g.translate(32, walk ? 60 : 56); g.scale(s, s); g.translate(-32, -60); var die = pose === 'die', w = pose === 'atk' ? 0.5 : pose === 'cast' ? 0.9 : step === 1 ? 0.35 : step === 2 ? -0.1 : 0.15;
    function go() {
      [[14, 57], [21, 60], [43, 60], [50, 57]].forEach(function (q, i) { line(g, [32 + (q[0] - 32) * 0.4, 44, 32 + (q[0] - 32) * 0.95, 48, q[0], q[1] - (step === (i % 2) + 1 ? 3 : 0)], css(rgb(c.A)), 2.4); });
      [-1, 1].forEach(function (k) { g.save(); g.translate(32 + k * 5, 33); g.rotate(k * (0.9 + w)); g.globalAlpha = 0.86; P(g, function (g) { E(g, 0, -15, 7.6, 16); }, '#dcecf6', 2, 1.2, 1); line(g, [0, -2, 0, -28], css(rgb('#9ab4c8')), 0.9); line(g, [0, -10, 5, -20], css(rgb('#9ab4c8')), 0.8); g.restore(); });
      P(g, function (g) { E(g, 32, 44, 14, 13.4); }, c.a, 4.6, 1.8); [40, 46, 52].forEach(function (Y) { curve(g, 20 + Math.abs(Y - 45) * 0.4, Y, 32, Y + 3.4, 44 - Math.abs(Y - 45) * 0.4, Y, css(rgb(c.A)), 1.6); });
      if (walk) { P(g, circ(13, pose === 'atk' ? 38 : 44, 5), c.A, 1.6, 1); P(g, circ(pose === 'atk' ? 57 : 51, pose === 'atk' ? 42 : 44, 5.4), c.A, 1.6, 1); } else [[26, 57], [38, 57]].forEach(function (q) { line(g, [32, 50, q[0], q[1]], css(rgb(c.A)), 2); });
      P(g, circ(32, 27, 10.6), c.a, 3, 1.3); [[23.6, 24.6], [40.4, 24.6]].forEach(function (q) { P(g, circ(q[0], q[1], 7.4), c.r, 2.6, 1.6, 1.1, function (g) { E(g, q[0] - 2.4, q[1] - 2.8, 2, 1.4, -0.5); }); });
      line(g, [28, 17, 24, 9], css(rgb(c.A)), 1.5); line(g, [36, 17, 40, 9], css(rgb(c.A)), 1.5); P(g, cap(32, 33, 32, pose === 'atk' ? 41 : 37.4, 1.7), c.A, 0.6, 0.4); P(g, el(32, pose === 'atk' ? 42 : 38.6, 3.4, 1.9), c.A, 0.6, 0.6);
    }
    if (die) { g.translate(32, walk ? 48 : 42); g.rotate(PI); g.scale(0.86, 0.86); g.translate(-32, -42); }
    go();
  } });
}
fly('stem_fly', 0.8, { a: '#56707a', A: '#26333c', r: '#d2484c' }); fly('stem_fly_s', 0.66, { a: '#6c8a5a', A: '#2c3a28', r: '#e07a3c' }); fly('stem_fly_big', 0.84, { a: '#5a5878', A: '#262440', r: '#b8364a' }, 1);

// ───────── 있는 그림에 갈아입힌 것 ─────────
// 흙인형: 창 대신 칼과 방패 (사당의 포졸)
if (N.clayP) {
  var CL = N.clayCL, LL = function (g, p) { if (p !== 'die') shine(g, 24, 17, 2, '#eafff6', 0.8); }, sw = function (g) { P(g, cap(0, 6, 0, -1, 1.5), '#6e4a34', 0.6, 0.4); P(g, function (g) { g.moveTo(-2.6, -3); g.lineTo(-3, -24); g.quadraticCurveTo(0, -31, 3, -26); g.lineTo(2.6, -3); g.closePath(); }, CL.br, 1.6, 1); P(g, R(-5.4, -3.4, 10.8, 3, 1.2), '#c8433c', 0.7, 0.6); };
  add('stem_clay_sword', { g: 'lost', glow: N.MON6.lost_lizard.glow, lite: LL, draw: function (g, p, s) { N.clayP(g, p, s, sw); } });
  add('stem_clay_shield', { g: 'lost', glow: N.MON6.lost_lizard.glow, lite: LL, draw: function (g, p, s) { N.clayP(g, p, s, sw, function (g, pose) { var x = pose === 'atk' ? 32 : pose === 'cast' ? 26 : 25, y = pose === 'cast' ? 38 : 42; P(g, R(x - 11, y - 11, 22, 27, 4), CL.G, 3.4, 1.5); P(g, R(x - 8, y - 8, 16, 21, 3), CL.g, 1.6, 0.9); P(g, circ(x, y + 2, 5), '#c8433c', 1.2, 0.9); line(g, [x - 8, y + 10, x + 8, y + 10], css(rgb(CL.cr)), 1.1); }); } });
}
// 까만 눈의 이웃 · 눈 감은 병사
whole('stem_gate', 'echo_soldier', 'black', 'neigh'); whole('stem_bow', 'echo_skelArcher', 'black', 'neigh'); whole('stem_ride', 'echo_darkKnight', 'black', 'neigh'); whole('stem_walk', 'echo_skeleton', 'black', 'neigh');
whole('stem_nap', 'echo_skeleton', 'sleep', 'lost'); whole('stem_napgate', 'echo_soldier', 'sleep', 'lost');
// 그늘로 물든 것
dusk('stem_d_boar', 'lost_boar', [41, 34, 50, 34], [27, 45]); dusk('stem_d_rock', 'knight_rockOrc', [28.6, 38, 37, 38], [32, 50]); dusk('stem_d_scorp', 'lost_scorpion', [41, 37, 50, 37], [26, 46]); dusk('stem_d_worm', 'lost_sandworm', null, [31, 26]);
dusk('stem_d_smile', 'echo_mistFake', null, null); dusk('stem_d_pike', 'lost_lizard', [27, 29, 37, 29], [31.6, 47]); dusk('stem_d_giant', 'lost_ashGiant', null, null); dusk('stem_d_song', 'echo_banshee', null, null); dusk('stem_d_spark', 'knight_emberSeer', null, null);
// 진흙 · 젖은 것 · 얼음 · 재
mud('stem_m_man', 'duskSoldier'); mud('stem_m_mage', 'dusk_darkMage'); mud('stem_m_toad', 'dusk_bigSlime');
wet('stem_w_pike', 'lost_lizard'); wet('stem_w_bow', 'echo_skelArcher'); wet('stem_w_bird', 'stem_sotdae'); wet('stem_w_cloud', 'star_stormcaller'); wet('stem_w_jar', 'star_spring'); wet('stem_w_man', 'echo_skeleton'); wet('stem_w_shield', 'echo_skelGuard');
ice('stem_i_demon', 'dusk_demon'); ice('stem_i_drop', 'dusk_bigSlime'); ice('stem_i_bat', 'dusk_imp'); ice('stem_i_shade', 'dusk_shade');
ash('stem_a_knight', 'knight_soldier'); ash('stem_a_priest', 'knight_darkPriest'); ash('stem_a_seer', 'knight_emberSeer');
// 모래에 묻혀 있던 전갈들 · 콩고물 떡
dye('stem_scorp_sand', 'lost_scorpion', { c: '#e6c070', a: 0.7, s: '#ffe9b8', sa: 0.2 }); dye('stem_scorp_red', 'lost_scorpion', { c: '#d8443a', a: 0.7 }); dye('stem_tteok', 'knight_boomer', { g: 'lost', c: '#e8b850', a: 0.75, m: '#fff0c8' });
})();
