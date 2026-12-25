// 따끄쎄이버 — 새 적의 그림 (mon6): 어스름 군단 · 꺼진 세계의 잔상 · 성심기사단 · 다른 시간에서 떨어진 것들 · 별지기의 꿈씨 가족과 파수꾼
//   화가가 나눠 그릴 때의 약속은 작가실 BESTIARY.md 4항. 여기에는 본보기 셋이 들어 있다: 그늘 병사(졸개) · 어스름의 왕(큰 보스, 얼굴 가림/드러남) · 꿈돌이(이야기 창과 싸움터 둘 다).
//   칠은 옛 그림과 같은 손(art.js part · line · curve · dot)으로 한다. 굽기만 여기서 따로 한다: 번지는 빛(glow) → 무리의 테 → 검은 윤곽 → 몸(draw) → 덮는 빛(lite).
//   한 자세를 한 번만 굽고 그 뒤로는 그림 한 장을 찍을 뿐이라 싸움터는 느려지지 않는다.
//   한 장을 더하는 법: MON6.이름 = { g: 무리, draw: function (g, pose, step) {…} }  ·  큰 보스는 BIG6.열쇠 = { g, side, up, draw: function (g, W, H, pose) {…} }  ·  입히기는 맨 아래 wear 한 줄
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, HT = DS.artHumanTools; if (!T || !HT || typeof document === 'undefined') return;
var part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var circ = HT.circ, el = HT.el, cap = HT.cap, AX = DS.ART_X || 6, PI2 = 6.2832;
function m(c) { return mute(c); }

// ───────── 무리: 테의 빛깔 ─────────
//   rim 은 검은 윤곽 바깥에 두르는 가는 한 줄. 멀리서 무리를 가르는 것은 이 줄과 몸의 바탕색 둘이다. 정예(주황) · 숙적(빨강) · 금빛 무리(금색)의 테와 겹치는 빛깔은 쓰지 않는다
var G6 = {
  dusk:   { name: '어스름 군단', rim: '#8f7dff' },
  echo:   { name: '꺼진 세계의 잔상', rim: '#54eadf', rim2: '#ff6fc4' },      // 둘을 옆으로 어긋나게 찍는다
  knight: { name: '성심기사단', rim: '#fff1cf' },
  lost:   { name: '다른 시간에서 떨어진 것들', rim: '#3fc79a' },
  star:   { name: '별지기', rim: '#8fd4ff' },
  free:   { name: '어스름을 걷은 이', rim: '#ffe2a0' },      // 보스가 어깨의 어스름을 떨친 뒤 · 탑 속의 [이름]
  starRed:{ name: '별지기 (붉게 물듦)', rim: '#ff4a58' }
};
var MON6 = {}, BIG6 = {};

// ───────── 그리는 손 (무리마다 함께 쓰는 것) ─────────
function pA(p) { return p === 'atk' ? 1 : p === 'hit' ? -1 : 0; }
function halo(g, x, y, r, col, a) { var c = T.rgb(col), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(c, a)); q.addColorStop(0.55, css(c, a * 0.45)); q.addColorStop(1, css(c, 0)); g.fillStyle = q; g.beginPath(); E(g, x, y, r, r); g.fill(); }      // 번지는 빛은 glow · lite 에서만 (몸 층에 넣으면 검은 윤곽이 둘러진다)
function shine(g, x, y, r, col, a) { g.save(); g.fillStyle = css(T.rgb(col), a == null ? 1 : a); g.beginPath(); for (var i = 0; i < 8; i++) { var q = i / 8 * PI2, k = i % 2 ? r * 0.28 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(q) * k, y - Math.cos(q) * k); } g.closePath(); g.fill(); g.restore(); }      // 네 갈래 별
function star5(g, x, y, r, rot) { for (var i = 0; i < 10; i++) { var q = i / 10 * PI2 + (rot || 0), k = i % 2 ? r * 0.52 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(q) * k, y - Math.cos(q) * k); } g.closePath(); }
// 윗몸의 기울기는 사람 그림(art2)과 같은 값: 공격 0.12 · 맞음 -0.17
function upper(g, pose, fn) { var a = pose === 'atk' ? 0.12 : pose === 'hit' ? -0.17 : pose === 'cast' ? -0.05 : 0; g.save(); g.translate(pose === 'hit' ? -1.6 : pose === 'atk' ? 1.2 : 0, 0); g.translate(31, 51); g.rotate(a); g.translate(-31, -51); fn(); g.restore(); }
function handAt(pose) { return pose === 'atk' ? [45, 41] : pose === 'cast' ? [43.5, 33] : pose === 'hit' ? [42, 45.5] : [44.5, 47.5]; }

// ═════════ ① 어스름 군단 — 삼킨 불빛 하나가 가슴의 등롱에 갇혀 있다. 쓰러지면 그 빛이 풀려난다 ═════════
var DK = { a: '#4d427a', A: '#2c2348', h: '#6a5ca2', e: '#a998ff', face: '#0d0917', eye: '#f1ebff', lit: '#ffc847', core: '#fff7d6', blade: '#8d86b8' };
// 몸통 · 다리 · 가슴의 등롱. o.k 빛깔 덮어쓰기 · o.long 긴 옷(술사 · 사제) · o.legs === false 떠다니는 몸
function duskCoat(g, pose, step, o) {
  o = o || {}; var K = o.k || DK, s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0;
  if (o.legs !== false && !o.long) [[25.6, s1], [37.4, s2]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.6, 50, 7.4, 10.6 - L[1], 2.4); }, i ? K.A : sh1(m(K.A)), { sd: 1.4, hl: 0.7 }); part(g, el(L[0] + 1.2, 60 - L[1], 4.8, 2.2), K.A, { sd: 0.6, hl: 0.6 }); });
  upper(g, pose, function () {
    var hem = o.long ? 61 : 57, k = step ? 1.6 : 0;
    part(g, function (g) { g.moveTo(22, 37.6); g.quadraticCurveTo(31, 34.6, 40, 37.6); g.quadraticCurveTo(43.6, 45, 45.6, hem - 4);      // 해진 밑단: 걸을 때 뾰족한 끝이 번갈아 들린다
      [[42, hem - k], [38.6, hem - 4.6], [35, hem + 1 - (k ? 0 : 1.2)], [31, hem - 4], [27, hem + 1 - k], [23.4, hem - 4.6], [19.6, hem], [16.6, hem - 4]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.quadraticCurveTo(18, 45, 22, 37.6); g.closePath(); }, K.a, { sd: 3.8, hl: 1.1 });
    line(g, [31.6, 49, 31.2, hem - 5], css(sh2(m(K.a))), 0.8);
    [[23, 45.4], [22, 50], [26.6, 51.2], [36.4, 51.2], [41, 50], [40, 45.4]].forEach(function (p) { dot(g, p[0], p[1], 0.85, css(m(K.e))); });      // 징 박은 갑옷 (우리 옛 갑옷의 결)
    part(g, circ(31.6, 43.4, 6.6), K.A, { sd: 0.8, hl: 0.6 });
    dot(g, 31.6, 43.4, 5.1, css(m(K.lit))); dot(g, 31.4, 43.6, 3.2, css(m(K.core)));
    line(g, [29.2, 39, 29.2, 47.8], css(m(K.A)), 0.9); line(g, [34, 39, 34, 47.8], css(m(K.A)), 0.9);      // 등롱의 살
  });
}
function duskEyes(g, K, pose) {      // 치켜뜬 두 눈빛. 맞으면 가늘어진다
  var h = pose === 'hit' ? 0.45 : pose === 'atk' ? 1.2 : 1;
  [[30.6, 37.6, 1], [44.4, 39.4, -1]].forEach(function (e) { part(g, function (g) { g.moveTo(e[0], 25.6 - 3.2 * h); g.quadraticCurveTo((e[0] + e[1]) / 2 + e[2], 24.6, e[1], 28); g.quadraticCurveTo((e[0] + e[1]) / 2, 30 + h * 0.8, e[0] + e[2] * 0.6, 28); g.closePath(); }, K.eye, { flat: 1, ln: 0 }); });
}
function duskHelm(g, pose, o) {      // 뾰족한 투구: 끝에서 연기가 뒤로 흐르고, 옆가리개가 목을 덮는다
  o = o || {}; var K = o.k || DK, fl = pose === 'atk' ? -3 : pose === 'hit' ? 3 : 0;
  part(g, function (g) { g.moveTo(30, 9); g.quadraticCurveTo(27, 3, 18 + fl, 5); g.quadraticCurveTo(21 + fl, 7, 15 + fl, 9.4); g.quadraticCurveTo(22, 10.4, 27, 14); g.closePath(); }, K.e, { sd: 1.4, hl: 0.4 });
  part(g, function (g) { blob(g, [20, 25, 24, 16, 35, 14.6, 44, 19, 45, 30, 38, 36.4, 25, 35.6]); }, K.face, { sd: 0, hl: 0 });
  duskEyes(g, K, pose);
  part(g, function (g) { g.moveTo(16, 22); g.quadraticCurveTo(12.6, 30, 14.6, 37); g.quadraticCurveTo(20, 40, 26, 37.4); g.quadraticCurveTo(23.4, 30, 25.6, 22.6); g.closePath(); }, K.a, { sd: 1.8, hl: 0.8 });
  [[18.4, 28], [18.4, 33], [22, 30.6], [22.4, 35]].forEach(function (p) { dot(g, p[0], p[1], 0.75, css(m(K.e))); });
  part(g, function (g) { g.moveTo(15, 23.4); g.quadraticCurveTo(15.4, 11.4, 29, 9.2); g.lineTo(31.2, 3.8); g.lineTo(33.4, 9.2); g.quadraticCurveTo(46.4, 11, 47, 22.4); g.quadraticCurveTo(38, 17.8, 30, 19.4); g.quadraticCurveTo(22, 20.4, 15, 23.4); g.closePath(); }, K.h, { sd: 3, hl: 1.1, gl: function (g) { E(g, 23, 14.4, 3.2, 1.3, -0.6); } });
  part(g, function (g) { g.moveTo(14.2, 22); g.quadraticCurveTo(22, 18.4, 30, 17.6); g.quadraticCurveTo(39, 16.4, 48.4, 21); g.lineTo(48.6, 23.8); g.quadraticCurveTo(39, 19.4, 30, 20.6); g.quadraticCurveTo(22, 21.6, 14.6, 25); g.closePath(); }, K.A, { sd: 0.7, hl: 0.8 });
}
function duskBlade(g) {      // 그림자 칼: 등 쪽은 어둡고 날만 보랏빛
  part(g, cap(0, 4.4, 0, 0, 1.2), DK.A, { sd: 0.5 });
  part(g, function (g) { g.moveTo(-2, -1.4); g.lineTo(-2.4, -15); g.quadraticCurveTo(-1.4, -22, 5, -25.6); g.quadraticCurveTo(2.6, -18, 2.6, -10); g.lineTo(2, -1.4); g.closePath(); }, DK.blade, { sd: 1.5, hl: 0.8 });
  curve(g, -1.7, -3, -2.6, -18, 3.6, -24, css(m(DK.eye)), 0.8);
  part(g, function (g) { RR(g, -4.6, -2.4, 9.2, 2.2, 1); }, DK.e, { sd: 0.6 });
}
function duskArm(g, pose, wp) {      // 앞팔과 쥔 것. wp(g) 는 손을 (0,0) 으로 두고 위로 뻗게 그린다
  var h = handAt(pose), a = pose === 'atk' ? 0.78 : pose === 'cast' ? -0.12 : pose === 'hit' ? -0.55 : 0.32;
  if (wp) { g.save(); g.translate(h[0], h[1]); g.rotate(a); wp(g); g.restore(); }
  part(g, cap(41, 40.6, h[0], h[1], 2.5), DK.a, { sd: 1.1, hl: 0.8 }); part(g, el(41, 39.6, 4.7, 3.7, 0.2), DK.h, { sd: 1.4, hl: 0.9 }); part(g, circ(h[0], h[1], 2.5), DK.A, { sd: 0.6, hl: 0.7 });
}
function duskBack(g, pose) { part(g, cap(23, 41, pose === 'cast' ? 16 : 18.6, pose === 'cast' ? 33 : 48.4, 2.4), sh1(m(DK.a)), { sd: 0.9 }); part(g, el(22.4, 39.8, 4.2, 3.4, -0.2), DK.a, { sd: 1.1 }); }
function duskFall(g, helm) {      // 쓰러짐: 옷은 바닥에 주저앉고 투구는 구르고, 삼켰던 빛이 떠오른다
  part(g, function (g) { blob(g, [8, 60, 14, 54, 24, 51, 36, 52, 48, 54.4, 56, 60, 44, 61.6, 20, 61.6]); }, DK.a, { sd: 2.4 });
  g.save(); g.translate(41, 53); g.rotate(1.25); g.scale(0.72, 0.72); g.translate(-31, -24); (helm || duskHelm)(g, 'hit'); g.restore();
  part(g, function (g) { star5(g, 25, 26, 6.6, 0.2); }, DK.lit, { sd: 1.2, hl: 1 });
}
function duskGlow(g) { halo(g, 31, 38, 25, '#8a76ff', 0.34); }
function duskLite(g, pose) { if (pose === 'die') { halo(g, 25, 26, 17, '#ffd257', 0.6); shine(g, 14, 17, 3, '#fff3c0'); shine(g, 36, 13, 2.4, '#fff3c0'); return; } halo(g, 31.4 + pA(pose) * 1.6, 43, pose === 'cast' ? 19 : 13, '#ffc23e', pose === 'cast' ? 0.66 : 0.5); }
MON6.duskSoldier = { g: 'dusk', glow: duskGlow, lite: duskLite, draw: function (g, pose, step) {
  g.translate(0, -0.9);      // 발밑의 테가 칸 밖으로 잘리지 않게
  if (pose === 'die') return duskFall(g);
  upper(g, pose, function () { duskBack(g, pose); });
  duskCoat(g, pose, step);
  upper(g, pose, function () { duskHelm(g, pose); duskArm(g, pose, duskBlade); });
} };

// 보스의 어깨에 앉은 어스름 (TREATMENT 9장): 지친 어깨에 올라탄 보랏빛 연기. 쓰러지면 날아가고 붙들던 것만 남는다. 걷힌 모습('이름_free')에는 부르지 않는다
function shoulderDusk(g, x, y, s, pose) {
  g.save(); g.translate(x, y); g.scale(s, s); var k = pose === 'atk' ? -2 : pose === 'hit' ? 3 : 0;
  part(g, function (g) { g.moveTo(-9, 5); g.quadraticCurveTo(-15, 0, -11 + k, -7); g.quadraticCurveTo(-9, -3, -6, -5); g.quadraticCurveTo(-8 + k, -13, -1 + k, -18); g.quadraticCurveTo(-1, -11, 3, -9); g.quadraticCurveTo(5 + k, -14, 10 + k, -14); g.quadraticCurveTo(7, -8, 11, -4); g.quadraticCurveTo(14, 2, 8, 5); g.quadraticCurveTo(0, 8, -9, 5); g.closePath(); }, DK.a, { sd: 2.4, hl: 1.2 });
  part(g, function (g) { poly(g, [-4.6, -3.4, -0.6, -1, -4, 0.6]); poly(g, [6.4, -3.4, 2.6, -1, 6, 0.6]); }, DK.eye, { flat: 1, ln: 0 }); g.restore();
}
// ═════════ ② 어스름의 왕 (2×4) — 서막의 젊은 맹주가 이천 년을 혼자 버틴 끝 ═════════
//   같은 사람이라는 실마리: 머리 뒤로 날리는 금빛 띠 · 풀빛 도는 갑옷 · 금빛 가드의 큰 칼 · 금빛 망토의 안감. 모두 warlord_mundong 의 빛깔을 어둡게 눌러 쓴다
//   얼굴: 두 짝 문처럼 닫힌 투구. 문틈으로 빛이 샌다. 드러나는 순간 문이 좌우로 열리고 그 안에 [이름] 이 있다
var KG = { a: '#5d6b50', A: '#38422f', gold: '#d8b450', old: '#9a7c34', cape: '#2e2543', cape2: '#1c1630', door: '#3b3450', door2: '#262036', crack: '#b9a4ff', crackL: '#f3edff', steel: '#8b8fa8', roof: '#4c4870', roofL: '#6f6a98', skin2: '#f3cda6', skin: '#e9bd96', hair: '#3a2e26' };
var RING_C = ['#ffd257', '#ff9a5a', '#ff6b7a', '#ff86c8', '#c79bff', '#8fa8ff', '#6fd0ff', '#62e6c8', '#9be37a', '#f4f0e0'];
function ringP(g, x, y, r, col, lit) {
  function rr(w, c) { g.beginPath(); E(g, x, y, r, r); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  rr(6, css(ink(m(col)))); rr(3.6, css(lit ? m(col) : m('#6b6580'))); g.beginPath(); g.arc(x, y, r + 0.9, 3.5, 5.1); g.lineWidth = 1.3; g.strokeStyle = css(lit ? m('#fffbe8') : m('#a49dbb')); g.stroke();
}
function ringAt(i) { var a = (188 - i * 21.8) / 180 * Math.PI; return [120 + Math.cos(a) * 92, 138 - Math.sin(a) * 92]; }
function crackL(g, l, w) { line(g, l, css(m(KG.crack)), w || 2.4); line(g, l, css(m(KG.crackL)), (w || 2.4) * 0.4); }
function kingSword(g) {      // 서막의 칼 그대로: 넓은 강철 날과 금빛 가드. 날에 이가 빠졌다. 손잡이가 (0,0), 날은 아래로
  part(g, function (g) { g.moveTo(-9, 10); g.lineTo(-9, 44); g.lineTo(-5.4, 48); g.lineTo(-9, 52); g.lineTo(-9, 96); g.lineTo(0, 112); g.lineTo(9, 96); g.lineTo(9, 74); g.lineTo(5, 70); g.lineTo(9, 65); g.lineTo(9, 10); g.closePath(); }, KG.steel, { sd: 6, hl: 2, ln: 1.8 });
  line(g, [0, 16, 0, 94], css(sh1(m(KG.steel))), 2.2); crackL(g, [2, 40, -3, 52, 3, 62, -1, 76], 1.8);
  part(g, cap(0, 6, 0, -13, 3.4), '#4a382c', { sd: 1.6, ln: 1.6 }); part(g, circ(0, -16, 4.6), KG.gold, { sd: 1.6, ln: 1.6 });
  part(g, function (g) { RR(g, -19, 3, 38, 8, 3); }, KG.gold, { sd: 2.6, ln: 1.6 });
}
function kingFace(g) {      // [이름] 의 얼굴: 서막과 같은 이목구비(눈 자리 · 비율)에 이천 년의 피로. 64 단위 얼굴 좌표
  part(g, function (g) { g.moveTo(15, 40); g.quadraticCurveTo(12, 9, 31, 8.6); g.quadraticCurveTo(50, 9, 48.6, 40); g.quadraticCurveTo(31, 44, 15, 40); g.closePath(); }, '#241c30', { sd: 0, hl: 0 });
  part(g, function (g) { g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.closePath(); }, KG.skin, { sd: 3, hl: 0.6 });
  [[32.8, 26.1, 1], [40.2, 25.9, 0.82]].forEach(function (e, i) {      // 눈: 한쪽은 아직 사람의 갈색, 한쪽은 어스름이 든 보라
    g.fillStyle = css(sh1(m(KG.skin)), 0.75); g.beginPath(); E(g, e[0], e[1] + 3.1, 2.7 * e[2], 1.1); g.fill();      // 눈 밑 그늘
    g.beginPath(); E(g, e[0], e[1], 2.15 * e[2], 2.9); g.fillStyle = '#241a28'; g.fill();
    g.save(); g.beginPath(); E(g, e[0], e[1], 2.15 * e[2], 2.9); g.clip(); g.beginPath(); E(g, e[0], e[1] + 1.8, 2.2 * e[2], 2); g.fillStyle = i ? css(m('#8a5a34')) : css(m('#a98cff')); g.fill(); g.restore();
    dot(g, e[0] - 0.5, e[1] - 0.9, 0.75, i ? 'rgba(255,250,240,.95)' : css(m('#fdf9ff')));
    line(g, i ? [e[0] - 2, e[1] - 3, e[0] + 1.8, e[1] - 2.2] : [e[0] - 2.4, e[1] - 2.2, e[0] + 2, e[1] - 3], css(ink(m(KG.skin))), 1);      // 처진 눈꺼풀
    line(g, i ? [e[0] - 1.6, e[1] - 5.4, e[0] + 1.8, e[1] - 4.2] : [e[0] - 2.4, e[1] - 4, e[0] + 1.6, e[1] - 5.4], css(m('#4a3c34')), 1.1);      // 안쪽이 올라간 눈썹 (슬픔)
  });
  crackL(g, [31.4, 29.4, 30, 32, 31.6, 33.6, 29.8, 36.4], 0.9); crackL(g, [30, 32, 27.4, 32.6], 0.7);      // 눈에서 흘러내린 금
  line(g, [35.2, 32.8, 38.2, 32.6], css(ink(m(KG.skin))), 0.8);
  part(g, function (g) { g.moveTo(16.4, 32); g.quadraticCurveTo(13.8, 9.6, 31, 9.2); g.quadraticCurveTo(47.4, 9.4, 46.6, 28); g.lineTo(45, 25); g.lineTo(43.4, 21); g.lineTo(39.8, 19.6); g.lineTo(37.4, 22.8); g.lineTo(34.4, 18.8); g.lineTo(31.4, 22); g.lineTo(28.4, 19); g.quadraticCurveTo(25.4, 22, 25.4, 26); g.lineTo(23.8, 30.4); g.lineTo(21.8, 34.4); g.lineTo(19.4, 31.6); g.closePath(); }, KG.hair, { sd: 2.2, hl: 0.7 });
  part(g, function (g) { g.moveTo(24, 11.4); g.quadraticCurveTo(17.8, 17, 18, 25); g.lineTo(18.2, 31); g.lineTo(20.8, 28.6); g.quadraticCurveTo(20.8, 20, 27, 14); g.closePath(); }, '#d9d4cc', { sd: 0.8, hl: 0 });      // 센 머리 한 줄기
  part(g, function (g) { g.moveTo(16.8, 18.8); g.quadraticCurveTo(31, 12.4, 46.2, 16.6); g.lineTo(46, 20); g.quadraticCurveTo(31, 15.8, 17, 22.4); g.closePath(); }, KG.gold, { sd: 0.8, hl: 0.8 });      // 서막의 금빛 이마 띠
}
function kingHead(g, pose, open) {      // 머리 가운데 (120,120)
  part(g, function (g) { g.moveTo(94, 114); g.quadraticCurveTo(72, 108, 46, 118); g.quadraticCurveTo(56, 122, 50, 132); g.quadraticCurveTo(72, 120, 95, 124); g.closePath(); }, KG.gold, { sd: 3, hl: 1.2, ln: 1.6 });      // 투구 뒤로 날리는 금빛 띠 둘
  part(g, function (g) { g.moveTo(95, 118); g.quadraticCurveTo(76, 124, 62, 146); g.quadraticCurveTo(72, 144, 74, 152); g.quadraticCurveTo(84, 132, 97, 127); g.closePath(); }, '#b3923e', { sd: 2.4, hl: 1, ln: 1.6 });
  if (open) {
    part(g, function (g) { RR(g, 90, 88, 62, 68, 10); }, '#120d1e', { sd: 0, hl: 0, ln: 1.6 });
    g.save(); g.translate(120, 124); g.scale(2.02, 2.02); g.translate(-31, -24); kingFace(g); g.restore();
    [[92, -1], [150, 1]].forEach(function (d) {      // 활짝 열린 두 문짝 (옆에서 본 좁은 꼴)
      var x = d[0], s = d[1];
      part(g, function (g) { poly(g, [x, 90, x + s * 17, 82, x + s * 18, 162, x, 154]); }, KG.door, { sd: 3.4, hl: 1.4, ln: 1.8 });
      line(g, [x + s * 4, 104, x + s * 14, 100], css(m(KG.old)), 3); line(g, [x + s * 4, 142, x + s * 14, 146], css(m(KG.old)), 3);
      line(g, [x, 91, x, 153], css(m(KG.crack)), 1.6);
    });
  } else {
    part(g, function (g) { g.moveTo(91, 92); g.quadraticCurveTo(120, 80, 152, 92); g.lineTo(152, 142); g.quadraticCurveTo(140, 158, 124, 160); g.quadraticCurveTo(102, 158, 91, 142); g.closePath(); }, KG.door, { sd: 6, hl: 2, ln: 2 });
    line(g, [127, 86, 127, 158], css(sh2(m(KG.door))), 6); line(g, [127, 87, 127, 157], css(m(KG.crack)), 3.4); line(g, [127, 88, 127, 156], css(m('#ffffff')), 1.4);      // 문틈으로 새는 빛
    line(g, [94, 104, 123, 101], css(m(KG.old)), 3.6); line(g, [131, 101, 150, 103], css(m(KG.old)), 3.6); line(g, [94, 143, 123, 147], css(m(KG.old)), 3.6); line(g, [131, 147, 149, 143], css(m(KG.old)), 3.6);      // 쇠띠
    [[99, 111], [109, 109.6], [99, 135], [109, 136.4], [144, 110], [144, 135]].forEach(function (p) { part(g, circ(p[0], p[1], 1.9), KG.old, { sd: 0.6, hl: 0.5, ln: 0.9 }); });      // 문의 징
    [[[98, 114, 123, 120.6, 121, 129.4, 102, 125]], [[153, 114, 131, 120.6, 133, 129.4, 150, 125]]].forEach(function (q) { part(g, function (g) { poly(g, q[0]); }, '#0d0917', { sd: 0, hl: 0, ln: 1.2 }); });      // 눈구멍
    if (pose !== 'hit') { part(g, function (g) { poly(g, [102.6, 117.8, 121, 122.4, 119.8, 127, 105, 122.8]); }, KG.crackL, { flat: 1, ln: 0 }); part(g, function (g) { poly(g, [149.6, 117.8, 133, 122.4, 134.2, 127, 147.4, 122.8]); }, KG.crackL, { flat: 1, ln: 0 }); }
    [[119.6, 134], [135, 134]].forEach(function (p) { g.beginPath(); E(g, p[0], p[1] + 3, 3, 3.8); g.lineWidth = 2.6; g.strokeStyle = css(ink(m(KG.gold))); g.stroke(); g.lineWidth = 1.3; g.strokeStyle = css(m(KG.gold)); g.stroke(); dot(g, p[0], p[1] - 0.6, 1.5, css(m(KG.gold))); });      // 문고리 한 쌍
  }
  // 성문의 기와지붕: 처마 끝 둘이 뿔처럼 솟고, 한쪽은 부러졌다
  part(g, function (g) { g.moveTo(58, 58); g.quadraticCurveTo(66, 84, 86, 80); g.quadraticCurveTo(98, 74, 101, 58); g.lineTo(144, 58); g.quadraticCurveTo(148, 74, 160, 80); g.lineTo(168, 72); g.lineTo(170, 80); g.lineTo(179, 70); g.quadraticCurveTo(180, 92, 160, 98); g.quadraticCurveTo(122, 88, 84, 98); g.quadraticCurveTo(56, 92, 58, 58); g.closePath(); }, KG.roof, { sd: 6, hl: 2.4, ln: 2 });
  [[108, 95], [116, 107], [123, 120], [130, 134], [138, 147]].forEach(function (x) { curve(g, x[0], 63, x[0] + (x[1] - 121) * 0.12, 76, x[1], 89, css(sh2(m(KG.roof))), 2.4); });      // 기왓골
  [[86, 95], [97, 92.4], [109, 90.6], [121, 90], [133, 90.6], [145, 92.4], [157, 95]].forEach(function (q) { part(g, circ(q[0], q[1], 3.6), KG.roofL, { sd: 1, hl: 0.9, ln: 1.2 }); });      // 처마 끝의 둥근 기와
  part(g, function (g) { g.moveTo(94, 60); g.quadraticCurveTo(92, 48, 100, 44); g.quadraticCurveTo(101, 51, 108, 51); g.lineTo(137, 51); g.quadraticCurveTo(144, 51, 145, 44); g.quadraticCurveTo(153, 48, 151, 60); g.closePath(); }, KG.roofL, { sd: 3, hl: 1.6, ln: 1.8 });      // 용마루
}
function kingP(g, W, H, pose, open) {
  var gy = H - 8, cast = pose === 'cast', die = pose === 'die', pa = die ? -1 : pA(pose), i; if (die) open = true;
  // 등 뒤의 고리 열: 혼자 붙들고 있는 열 세계. 힘을 쓰면 제 빛깔로 켜진다
  for (i = 0; i < 9; i++) if (i !== 4) { var q0 = ringAt(i), q1 = ringAt(i + 1), ux = (q1[0] - q0[0]) / 35, uy = (q1[1] - q0[1]) / 35; line(g, [q0[0] + ux * 13, q0[1] + uy * 13, q1[0] - ux * 13, q1[1] - uy * 13], css(m('#6b6580')), 4.4); }      // 고리와 고리를 잇는 사슬. 가운데 한 마디가 끊어졌다
  for (i = 0; i < 10; i++) { var q = ringAt(i); ringP(g, q[0], q[1], 11.5, RING_C[i], cast || open); }
  // 망토: 겉은 어스름, 안감에 옛 금빛이 남았다. 깃은 타오르는 그림자처럼 솟는다
  part(g, function (g) { g.moveTo(98, 196); g.quadraticCurveTo(58, 190, 40, 150); g.quadraticCurveTo(52, 160, 58, 156); g.quadraticCurveTo(50, 138, 54, 122); g.quadraticCurveTo(62, 142, 74, 142); g.quadraticCurveTo(74, 128, 80, 116); g.quadraticCurveTo(90, 142, 120, 150); g.quadraticCurveTo(152, 142, 164, 114); g.quadraticCurveTo(168, 130, 168, 142); g.quadraticCurveTo(182, 140, 190, 122); g.quadraticCurveTo(192, 142, 184, 158); g.quadraticCurveTo(194, 158, 204, 150); g.quadraticCurveTo(186, 192, 144, 196); g.closePath(); }, KG.cape, { sd: 7, hl: 2.2, ln: 2 });
  part(g, function (g) { g.moveTo(80, 168); g.quadraticCurveTo(30, 214, 12 - pa * 4, gy - 10); [[26, gy - 18], [46, gy + 1], [58, gy - 14], [72, gy], [86, gy - 16], [104, gy - 2], [120, gy - 14], [138, gy - 2], [154, gy - 16], [168, gy], [182, gy - 14], [196, gy + 1], [210, gy - 16], [228 - pa * 4, gy - 8]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.quadraticCurveTo(208, 214, 160, 168); g.closePath(); }, KG.cape, { sd: 9, hl: 2, ln: 2 });
  part(g, function (g) { g.moveTo(92, 200); g.lineTo(66, gy - 22); g.lineTo(80, gy - 30); g.lineTo(92, gy - 20); g.lineTo(120, gy - 30); g.lineTo(146, gy - 20); g.lineTo(160, gy - 30); g.lineTo(172, gy - 22); g.lineTo(148, 200); g.closePath(); }, '#6b5728', { sd: 8, hl: 0, ln: 1.2 });
  [[54, 264, 40, 318], [186, 264, 200, 316], [70, 236, 58, 320]].forEach(function (l) { curve(g, l[0], l[1], (l[0] + l[2]) / 2 + 3, (l[1] + l[3]) / 2, l[2], l[3], css(sh2(m(KG.cape))), 2.2); });
  // 다리
  [[100, 0], [142, 1]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 14, 254, 28, 74, 9); }, L[1] ? KG.a : sh1(m(KG.a)), { sd: 5, hl: 1.6, ln: 1.8 }); part(g, function (g) { blob(g, [L[0] - 17, gy, L[0] - 15, gy - 17, L[0] + 8, gy - 19, L[0] + 21, gy - 7, L[0] + 19, gy]); }, KG.A, { sd: 3.4, hl: 1.4, ln: 1.8 }); part(g, el(L[0] + 1, 276, 12, 9), KG.a, { sd: 3, hl: 1.6, ln: 1.6 }); });
  g.save(); g.translate(120, 250); g.rotate(pa * 0.07); g.translate(-120, -250);
  // 뒷팔: 열 세계로 이어진 빛줄을 쥔 손
  var lx = cast ? 52 : 60, ly = cast ? 142 : 226;
  part(g, cap(88, 184, lx + 6, (184 + ly) / 2 + 8, 13), sh1(m(KG.a)), { sd: 4, ln: 1.8 }); part(g, cap(lx + 6, (184 + ly) / 2 + 8, lx, ly, 11.6), KG.A, { sd: 4, ln: 1.8 });
  part(g, function (g) { blob(g, [lx - 11, ly - 2, lx - 6, ly - 12, lx + 7, ly - 11, lx + 11, ly + 2, lx + 3, ly + 12, lx - 8, ly + 10]); }, KG.A, { sd: 3, hl: 1.2, ln: 1.8 });
  // 몸통: 서막의 갑옷 그대로, 금이 갔다
  part(g, function (g) { poly(g, [84, 236, 156, 236, 162, 268, 144, 280, 122, 266, 100, 280, 78, 268]); }, KG.A, { sd: 5, hl: 1.6, ln: 1.8 });
  part(g, function (g) { blob(g, [80, 188, 88, 168, 120, 160, 152, 168, 160, 188, 152, 226, 146, 244, 94, 244, 88, 226]); }, KG.a, { sd: 9, hl: 2.4, ln: 2, gl: function (g) { E(g, 98, 180, 8, 3.4, -0.5); } });
  part(g, function (g) { RR(g, 86, 234, 70, 11, 4); }, '#4a382c', { sd: 2.4, ln: 1.6 }); part(g, function (g) { RR(g, 113, 231, 17, 17, 4); }, KG.gold, { sd: 3, ln: 1.6 });
  part(g, circ(121, 200, 15), KG.A, { sd: 3, hl: 1.6, ln: 1.8 }); dot(g, 121, 200, 10.6, open ? css(m('#ffca4a')) : '#0b0814'); if (open) dot(g, 120, 201, 6, css(m('#fff7d6')));      // 가슴의 등롱: 늘 꺼져 있다. 얼굴이 드러나면 작게 켜진다
  line(g, [115.6, 190, 115.6, 210], css(m(KG.old)), 2.4); line(g, [126.4, 190, 126.4, 210], css(m(KG.old)), 2.4);
  part(g, function (g) { poly(g, [80, 188, 88, 168, 104, 163, 98, 174, 107, 181, 97, 190, 104, 200, 96, 208, 104, 218, 95, 226, 101, 240, 94, 244, 88, 226]); }, KG.cape, { sd: 3, hl: 1.2, ln: 1.4 });      // 왼쪽 가슴부터 어스름이 갑옷을 먹어 들어간다
  crackL(g, [104, 163, 98, 174, 107, 181, 97, 190, 104, 200, 96, 208, 104, 218, 95, 226, 101, 240], 2); crackL(g, [150, 180, 141, 192, 147, 206, 139, 222]); 
  // 어깨 갑옷
  part(g, function (g) { blob(g, [62, 186, 68, 166, 88, 160, 104, 170, 100, 190, 80, 198]); }, KG.a, { sd: 6, hl: 2, ln: 2 }); curve(g, 65, 190, 82, 200, 101, 186, css(m(KG.gold)), 3);
  part(g, function (g) { poly(g, [66, 172, 54, 146, 78, 163]); poly(g, [80, 163, 76, 134, 94, 162]); }, '#7565b4', { sd: 3, hl: 1.6, ln: 1.6 });      // 어깨를 뚫고 자란 어스름
  part(g, function (g) { RR(g, 108, 150, 28, 18, 6); }, KG.cape2, { sd: 0, hl: 0, ln: 1.4 });
  g.save(); g.translate(120, 156); g.rotate(pa > 0 ? 0.1 : pa < 0 ? -0.12 : open ? 0.06 : 0); g.translate(-120, -156); kingHead(g, pose, open); g.restore();
  // 앞팔과 칼
  var rx = pa > 0 ? 176 : cast ? 178 : 180, ry = pa > 0 ? 196 : cast ? 200 : 214;
  g.save(); g.translate(rx, ry); g.rotate(pa > 0 ? -0.52 : 0); kingSword(g); g.restore();
  part(g, cap(152, 184, 172, (184 + ry) / 2 + 8, 13), KG.a, { sd: 4, ln: 1.8 }); part(g, cap(172, (184 + ry) / 2 + 8, rx, ry - 5, 11), KG.A, { sd: 4, ln: 1.8 });
  part(g, function (g) { blob(g, [138, 188, 142, 168, 158, 161, 176, 169, 180, 188, 162, 199]); }, KG.a, { sd: 6, hl: 2, ln: 2, gl: function (g) { E(g, 152, 171, 6, 2.6, -0.4); } }); curve(g, 141, 187, 160, 201, 178, 190, css(m(KG.gold)), 3);
  part(g, function (g) { blob(g, [rx - 10, ry - 6, rx - 6, ry - 14, rx + 7, ry - 14, rx + 11, ry - 4, rx + 5, ry + 6, rx - 7, ry + 5]); }, KG.A, { sd: 3, hl: 1.4, ln: 1.8 });
  g.restore();
}
function kingGlow(g, W, H, pose, open) { halo(g, 120, 150, 118, '#7c66ff', 0.42); if (pose === 'cast') halo(g, 120, 138, 116, '#cdbcff', 0.4); }
function kingLite(g, W, H, pose, open) {
  var cast = pose === 'cast', lx = cast ? 52 : 60, ly = cast ? 142 : 226;
  [0, 1, 2, 3].forEach(function (k) { var i = k * 1 , q = ringAt(i); curve(g, q[0], q[1] + 8, (q[0] + lx) / 2 - 8, (q[1] + ly) / 2 + 10, lx, ly - 6, css(T.rgb(cast || open ? RING_C[i] : '#a99aff'), cast ? 0.95 : 0.6), cast ? 1.6 : 1); });      // 손에서 고리로 이어진 빛줄
  if (open || pose === 'die') { halo(g, 121, 200, 30, '#ffc94a', 0.5); halo(g, 116, 126, 20, '#b7a0ff', 0.28); } else { halo(g, 127, 122, pose === 'atk' || cast ? 40 : 28, '#b9a4ff', 0.5); }
  if (cast || open) for (var i = 0; i < 10; i++) { var p = ringAt(i); halo(g, p[0], p[1], 18, RING_C[i], cast ? 0.55 : 0.3); }
  if (pose === 'atk') { curve(g, 236, 214, 240, 292, 176, 326, css(T.rgb('#e9e0ff'), 0.85), 5); curve(g, 230, 208, 236, 288, 168, 324, css(T.rgb('#9c86ff'), 0.6), 9); }
}
BIG6.duskking = { g: 'dusk', side: 14, up: 20, draw: function (g, W, H, p) { kingP(g, W, H, p, false); }, glow: kingGlow, lite: function (g, W, H, p) { kingLite(g, W, H, p, p === 'die'); } };
// 서막의 왕: 띠와 칼이 연기에 반쯤 가렸다. 20화부터 또렷하다 (TREATMENT 9장)
function veil(g) {
  [[34, 106, 24], [54, 122, 24], [44, 142, 20], [72, 116, 18], [180, 226, 22], [186, 250, 24], [176, 274, 24], [188, 298, 24], [180, 320, 22]].forEach(function (q) { halo(g, q[0], q[1], q[2], '#1d1532', 1); halo(g, q[0], q[1], q[2] * 0.8, '#2b2148', 0.95); });
  [[30, 96, 20, 74, 36, 66], [60, 104, 70, 90, 62, 78], [192, 232, 206, 214, 198, 196], [168, 262, 156, 244, 164, 230], [198, 290, 212, 272, 206, 256]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(T.rgb('#6a5ca2'), 0.8), 3); });
}
BIG6.duskking_veil = { g: 'dusk', side: 14, up: 20, draw: function (g, W, H, p) { kingP(g, W, H, p, false); }, glow: kingGlow, lite: function (g, W, H, p) { kingLite(g, W, H, p, p === 'die'); if (p !== 'die') veil(g); } };
BIG6.duskking_open = { g: 'dusk', side: 14, up: 20, draw: function (g, W, H, p) { kingP(g, W, H, p, true); }, glow: kingGlow, lite: function (g, W, H, p) { kingLite(g, W, H, p, true); } };
// 창 속 얼굴(24 칸): 큰 그림의 가슴 위를 잘라 보인다
function bustOf(B, ox, oy, s) { function w(fn) { return fn && function (g, pose) { g.save(); g.scale(s, s); g.translate(-ox, -oy); fn(g, 240, 344, pose); g.restore(); }; } return { g: B.g, lw: 24, olw: 1.25, draw: w(B.draw), glow: w(B.glow), lite: w(B.lite) }; }
MON6.b_dusk = bustOf(BIG6.duskking, 40, 42, 0.6); MON6.duskking_open = bustOf(BIG6.duskking_open, 40, 42, 0.6);
MON6.b_dusk.bust = bustOf(BIG6.duskking, 62, 64, 0.82); MON6.duskking_open.bust = bustOf(BIG6.duskking_open, 64, 68, 0.84);      // 말 상자의 동그란 얼굴은 더 바짝

// ═════════ ③ 별지기: 꿈씨 가족 — 통통하고 말랑한 별 아이. 눈만 새빨갛다 ═════════
//   우리 그림체로 처음부터 그린 패러디다 (원본 그림을 본뜨지 않는다). 마음은 셋: grin 방긋 웃는데 눈만 빨갛다 · rage 눈빛이 번진다 · clear 빨간빛이 꺼지고 맑은 눈 · shut 처음으로 눈을 감았다 (30화) · dim 저쪽 세계의 꺼진 별 (잿빛 눈)
//   K: a 몸 · A 그늘 · b 배 · top 더듬이 끝(star 별 · twin 꽃별 둘 · moon 초승달 · drop 물방울) · w 몸 너비 · lash 속눈썹 · hold(g, pose, x, y) 손에 쥔 것
function dreamShadow(g, mood, K) {      // 뒤로 길게 늘어지는 뿔 달린 그림자 (윤곽 없이 번지는 층)
  var r = mood === 'rage', q = g.createLinearGradient(20, 62, 16, 0); q.addColorStop(0, 'rgba(40,6,24,0)'); q.addColorStop(0.24, r ? 'rgba(80,4,22,.9)' : 'rgba(44,8,32,.8)'); q.addColorStop(0.7, r ? 'rgba(104,6,26,.92)' : 'rgba(58,12,42,.84)'); q.addColorStop(1, r ? 'rgba(170,16,36,.9)' : 'rgba(96,22,54,.8)');
  g.fillStyle = q; g.beginPath();
  g.moveTo(44, 62); g.lineTo(5, 62); g.quadraticCurveTo(1.6, 42, 6, 24); g.quadraticCurveTo(1, 14, r ? 2 : 3, r ? 1.6 : 5); g.quadraticCurveTo(6, 12.6, 12, 14.6); g.quadraticCurveTo(17, 12, 23, 13.4); g.quadraticCurveTo(28, 10, r ? 29.6 : 28.6, r ? 0.8 : 4); g.quadraticCurveTo(35, 11, 31, 21); g.quadraticCurveTo(44, 38, 44, 62); g.closePath(); g.fill();
  if (r) [[11, 23, 1], [22, 22.4, -1]].forEach(function (e) { g.fillStyle = 'rgba(255,70,60,.95)'; g.beginPath(); g.moveTo(e[0] - 3.2, e[1] - 2.2 * e[2]); g.lineTo(e[0] + 3.2, e[1] + 2.2 * e[2]); g.lineTo(e[0] + e[2], e[1] + 2.8); g.closePath(); g.fill(); });
}
function dreamP(K, mood) {
  var shut = mood === 'shut', dim = mood === 'dim', red = mood === 'grin' || mood === 'rage', rage = mood === 'rage', bw = K.w || 1;
  function draw(g, pose, step) {
    var pa = pA(pose), die = pose === 'die', cast = pose === 'cast', sq = pose === 'hit' || die ? 1.1 : cast ? 0.98 : step ? 1.03 : 1, a = m(K.a), cx = 37;
    g.save(); g.translate(cx, 59.6); g.scale(sq * 0.92, (2 - sq) * 0.92); g.rotate(pa * 0.09); g.translate(-32, -61);
    [[25, step === 1 ? 2 : 0], [39, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 0.8, 58.6 - L[1], 5.2, 3.1), K.A, { sd: 1.1, hl: 0.8 }); });
    var ax = pose === 'atk' ? 54.4 : 52.6, ay = cast ? 27 : pose === 'atk' ? 37 : shut || dim ? 50 : red ? 33 : 30;      // 앞손은 늘 반갑게 흔든다
    part(g, cap(18, 46, cast ? 10 : 12, cast ? 32 : 51, 3), sh1(a), { sd: 1 });
    // 더듬이
    var tw = K.top === 'twin';
    if (tw) { curve(g, 28, 22, 24, 15, 20, 13, css(ink(a)), 3); curve(g, 28, 22, 24, 15, 20, 13, css(a), 1.5); }
    curve(g, 32, 22, 32, 13, 38, 11, css(ink(a)), 3); curve(g, 32, 22, 32, 13, 38, 11, css(a), 1.5);
    var tc = red ? '#ff3a48' : dim ? '#8d93a3' : K.tip || '#ffb52e', tx = 39.6, ty = 10;
    if (K.top === 'moon') part(g, function (g) { g.moveTo(tx - 2, ty - 6); g.quadraticCurveTo(tx + 7, ty - 3, tx + 3.6, ty + 5); g.quadraticCurveTo(tx - 1, ty + 6.4, tx - 4, ty + 3); g.quadraticCurveTo(tx + 1.6, ty + 1, tx - 2, ty - 6); g.closePath(); }, tc, { sd: 1, hl: 0.8 });
    else if (K.top === 'drop') part(g, function (g) { g.moveTo(tx + 1, ty - 7); g.quadraticCurveTo(tx + 7, ty + 1, tx + 1, ty + 4.6); g.quadraticCurveTo(tx - 5, ty + 1, tx + 1, ty - 7); g.closePath(); }, tc, { sd: 1, hl: 0.8 });
    else { part(g, function (g) { star5(g, tx, ty, tw ? 4.8 : 6.6, 0.25); }, tc, { sd: 1.2, hl: 0.9 }); if (tw) part(g, function (g) { star5(g, 18.6, 12, 4.8, -0.25); }, tc, { sd: 1.2, hl: 0.9 }); }
    // 몸: 위가 좁고 아래가 통통한 말랑이
    part(g, function (g) { g.moveTo(32, 19); g.quadraticCurveTo(32 + 10 * bw, 19, 32 + 14.6 * bw, 35); g.quadraticCurveTo(32 + 21 * bw, 52, 32 + 15 * bw, 57); g.quadraticCurveTo(32, 62, 32 - 15 * bw, 57); g.quadraticCurveTo(32 - 21 * bw, 52, 32 - 14.6 * bw, 35); g.quadraticCurveTo(32 - 10 * bw, 19, 32, 19); g.closePath(); }, a, { sd: 5, hl: 1.4, gl: function (g) { E(g, 23, 29, 2.4, 4, 0.5); } });
    part(g, el(33, 51.4, 9.4 * bw, 5.6), K.b, { sd: 0, hl: 0, ln: 0 });
    // 얼굴
    [[27.6, 36.4], [40.4, 36]].forEach(function (e, i) {
      if (die || (pose === 'hit' && !red)) { line(g, [e[0] - 2.4, e[1] - 2, e[0] + (i ? -1 : 1) * 1.6, e[1], e[0] - 2.4, e[1] + 2], '#2a1a20', 1.3); return; }
      if (shut) { curve(g, e[0] - 3.4, e[1] + 0.4, e[0], e[1] + 4.4, e[0] + 3.4, e[1] + 0.4, '#2a1a20', 1.6); line(g, [e[0] - 3, e[1] + 1.6, e[0] - 4.2, e[1] + 2.8], '#2a1a20', 1); line(g, [e[0] + 3, e[1] + 1.6, e[0] + 4.2, e[1] + 2.8], '#2a1a20', 1); if (!i) { dot(g, e[0] - 1.6, e[1] + 7.4, 1.5, '#9fdcff'); dot(g, e[0] - 2, e[1] + 6.9, 0.5, '#ffffff'); } return; }      // 이천 년 만에 처음 감은 눈, 눈물 한 방울
      if (red) {
        var h = rage ? 5.4 : 4.9, w = rage ? 4.3 : 3.8; g.save();
        if (rage) { g.beginPath(); g.moveTo(e[0] - 7, e[1] + (i ? -1 : -5)); g.lineTo(e[0] + 7, e[1] + (i ? -5 : -1)); g.lineTo(e[0] + 7, e[1] + 9); g.lineTo(e[0] - 7, e[1] + 9); g.closePath(); g.clip(); }      // 화나면 눈꺼풀이 비스듬히 눌린다
        g.beginPath(); E(g, e[0], e[1], w + 0.9, h + 0.9); g.fillStyle = '#35060f'; g.fill();
        g.beginPath(); E(g, e[0], e[1], w, h); g.fillStyle = '#ff1730'; g.fill(); g.beginPath(); E(g, e[0], e[1] + 1.6, w * 0.72, h * 0.6); g.fillStyle = '#ff5a3c'; g.fill();
        g.beginPath(); E(g, e[0] + pa * 0.6, e[1], rage ? 0.7 : 0.95, h * 0.8); g.fillStyle = '#2a0008'; g.fill();      // 세로로 선 눈동자
        dot(g, e[0] - 1.4, e[1] - 2.2, 1.05, '#fff4f0'); g.restore();
        if (rage) line(g, [e[0] + (i ? 5.4 : -5.4), e[1] - 5.6, e[0] + (i ? -4.6 : 4.6), e[1] - 1.8], '#35060f', 2);
      } else {
        g.beginPath(); E(g, e[0], e[1], 3.7, 4.7); g.fillStyle = '#2c2233'; g.fill(); g.save(); g.beginPath(); E(g, e[0], e[1], 3.7, 4.7); g.clip(); g.beginPath(); E(g, e[0], e[1] + 3.4, 3.8, 3.4); g.fillStyle = dim ? '#7d8494' : css(m(K.eye || '#5a86c8')); g.fill(); g.restore();
        dot(g, e[0] - 1.2, e[1] - 1.8, 1.35, '#ffffff'); dot(g, e[0] + 1.3, e[1] + 1.4, 0.7, '#ffffff');
      }
      if (K.lash) { var s = i ? 1 : -1; line(g, [e[0] + s * 3.4, e[1] - 3, e[0] + s * 6, e[1] - 4.8], '#2a1a20', 1.1); line(g, [e[0] + s * 3.9, e[1] - 1, e[0] + s * 6.6, e[1] - 1.8], '#2a1a20', 1.1); }
    });
    g.fillStyle = css(T.rgb(K.cheek || '#ff7a5a'), 0.6); g.beginPath(); E(g, 22, 43, 2.6, 1.7); g.fill(); g.beginPath(); E(g, 46, 42.6, 2.4, 1.7); g.fill();
    if (rage) { part(g, function (g) { g.moveTo(24, 43.6); g.quadraticCurveTo(34, 47, 44.4, 43); g.quadraticCurveTo(42, 53, 34, 53); g.quadraticCurveTo(26, 52.4, 24, 43.6); g.closePath(); }, '#4a0614', { sd: 0, hl: 0, ln: 1.2 }); part(g, function (g) { poly(g, [26.4, 44.8, 28, 48.6, 30.4, 45.8, 32.6, 49, 34.6, 46, 36.8, 49, 39, 45.6, 40.8, 48.4, 42.4, 44.4]); }, '#fff6e6', { flat: 1, ln: 0.7 }); }
    else if (die || dim) curve(g, 31, 47, 34, 45, 37, 47, '#2a1a20', 1.2);
    else if (shut) curve(g, 30.6, 45, 34, 48, 37.6, 44.8, '#2a1a20', 1.4);
    else { part(g, function (g) { g.moveTo(28.4, 43.4); g.quadraticCurveTo(34, 45, 39.8, 43); g.quadraticCurveTo(39, 49.6, 34, 49.6); g.quadraticCurveTo(29, 49.4, 28.4, 43.4); g.closePath(); }, '#7a1c2a', { sd: 0, hl: 0, ln: 1 }); part(g, el(34.4, 48, 2.8, 1.3), '#ff8a8a', { flat: 1, ln: 0 }); if (red) part(g, function (g) { poly(g, [30.4, 44.2, 31.4, 46.6, 32.6, 44.6]); poly(g, [36.2, 44.5, 37.4, 46.6, 38.4, 44]); }, '#fff6e6', { flat: 1, ln: 0.5 }); }      // 방긋. 물든 동안은 작은 송곳니가 보인다
    if (K.hold) K.hold(g, pose, ax, ay);
    part(g, cap(46, 45, ax, ay, 3), a, { sd: 1.1, hl: 0.8 });
    g.restore();
  }
  return { g: red ? 'starRed' : 'star', draw: draw,
    glow: function (g, pose) { if (dim) return; if (red) { halo(g, 32, 34, 32, '#ff2438', rage ? 0.55 : 0.2); dreamShadow(g, mood, K); } else { halo(g, 34, 38, 28, '#ffe38a', 0.5); halo(g, 44, 15, 14, '#fff3c0', 0.6); } },
    lite: function (g, pose) { if (pose === 'die' || dim) return; if (red) { var r = rage ? 15 : 8.5, k = rage ? 0.62 : 0.42; halo(g, 32.9, 36.8, r, '#ff2030', k); halo(g, 44.7, 36.4, r, '#ff2030', k); if (rage) { [[32.9, 36.2], [44.7, 35.8]].forEach(function (e, i) { var s = i ? 1 : -1; line(g, [e[0], e[1], e[0] + s * (i ? 15 : 21), e[1] - (i ? 5 : 7)], 'rgba(255,70,70,.45)', 2.6); line(g, [e[0], e[1], e[0] + s * (i ? 15 : 21), e[1] - (i ? 5 : 7)], 'rgba(255,210,200,.7)', 0.8); }); } } else { shine(g, 15, 22, 3.6, '#ffffff', 0.95); shine(g, 57, 22, 2.4, '#ffffff', 0.9); shine(g, 11, 40, 2, '#ffffff', 0.8); } } };
}
var DREAM = {
  kkumdori: { a: '#ffcf33', A: '#e09a1e', b: '#fff0a8', top: 'star' },
  kkumsuni: { a: '#ff9fbd', A: '#d8688e', b: '#ffe0e8', top: 'twin', lash: 1, tip: '#ffd257', cheek: '#ff5a86', eye: '#8a5ac8', w: 0.95 },
  kkummint: { a: '#86dba6', A: '#4aa578', b: '#e2f8e4', top: 'drop', tip: '#6fd0ff', eye: '#3f8a78', w: 1.08 },
  kkumlila: { a: '#b7a0ee', A: '#7f68bf', b: '#ece4ff', top: 'moon', tip: '#ffe28a', eye: '#6a58b8', w: 0.86 }
};
Object.keys(DREAM).forEach(function (k) { MON6[k] = dreamP(DREAM[k], 'grin'); MON6[k + '_rage'] = dreamP(DREAM[k], 'rage'); MON6[k + '_clear'] = dreamP(DREAM[k], 'clear'); MON6[k + '_shut'] = dreamP(DREAM[k], 'shut'); MON6[k + '_dim'] = dreamP(Object.assign({}, DREAM[k], { a: mix(m(DREAM[k].a), [128, 134, 148], 0.72), A: mix(m(DREAM[k].A), [84, 90, 104], 0.72), b: '#a9aebb', cheek: '#8d93a3' }), 'dim'); });

// ═════════ ④ 탑 속의 [이름] (herald) — 왕의 거울: 같은 띠, 같은 칼, 같은 자세 ═════════
//   서막의 그림(warlord_mundong)을 그대로 세우고, 왕처럼 오른손은 땅에 짚은 칼에, 왼손은 빛줄에. 다만 그의 고리 열은 모두 켜져 있다
var LORDH = DS.ART_TABLE && DS.ART_TABLE.HUM && DS.ART_TABLE.HUM.warlord_mundong;
function lordP(free) {
  function cords(g, pose, back) {      // 열 가닥 빛줄: 두 팔을 감고 위로 뻗는다
    if (free || pose === 'die') return;
    for (var i = 0; i < 10; i++) { var L = i < 5, x0 = L ? 17 + i * 0.6 : 45 + (i - 5) * 0.6, y0 = L ? 49 - i * 1.4 : 40 + (i - 5) * 1.2, x1 = L ? 3 + i * 5.4 : 37 + (i - 5) * 5.6; var q = g.createLinearGradient(0, 2, 0, 24), c = T.rgb(RING_C[i]); q.addColorStop(0, css(c, 0)); q.addColorStop(1, css(c, back ? 0.35 : 0.95)); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(L ? x1 - 4 : x1 + 3, 24, x1, 1); g.lineWidth = back ? 3 : 1.1; g.lineCap = 'round'; g.strokeStyle = q; g.stroke(); }
  }
  return { g: 'free', glow: function (g, p) { halo(g, 32, 36, 28, '#ffd98a', 0.4); cords(g, p, true); },
    lite: function (g, p) { cords(g, p, false); if (p === 'cast') halo(g, 32, 34, 26, '#ffe9b0', 0.45); },
    draw: function (g, pose, step) {
      var p = pose === 'die' ? 'hit' : pose, S = { head: LORDH[0], body: LORDH[1], items: ['cape'], pal: Object.assign({}, LORDH[3]), cls: 'boss', tier: 9, age: 'prime', sx: 'm', w: null, a: null, faded: false, pose: p, step: step,
        post: free || p === 'hit' ? null : function (g, S, up, head) { head(function () { part(g, el(37, 32.4, 3.4, 1.7), KG.skin2, { flat: 1, ln: 0 }); line(g, [34.8, 32.6, 39, 32.2], '#5a3a30', 0.9); line(g, [30.6, 20.6, 35.4, 22], '#2a2030', 1.1); line(g, [38.4, 22, 42.4, 20.8], '#2a2030', 1); }); } };      // 묶인 동안은 이를 악문다
      var h = handAt(p), sw = { cat: 'sword', kind: 'gsword', t: 6, m: ['#e8ecf4', '#b4bccb', '#7c869a'], acc: '#d8b450', gem: '#ffe9a0', grade: 0 };
      DS.artHuman(g, S);
      upper(g, p, function () {
        if (!free) [[15.6, 45.4, 20.6, 47], [15.8, 48, 21, 49.4]].forEach(function (l, i) { line(g, l, css(ink(m(RING_C[i * 3]))), 2.6); line(g, l, css(m(RING_C[i * 3])), 1.4); });
        g.save(); g.translate(p === 'atk' ? 49 : 47.4, p === 'atk' ? 40 : 42.6); g.rotate(p === 'atk' ? 1.75 : Math.PI + (p === 'hit' ? 0.2 : 0)); g.scale(0.74, 0.74); DS.artWeapon(g, sw); g.restore();
        part(g, cap(40.6, 40.6, p === 'atk' ? 48 : 46.8, p === 'atk' ? 40.4 : 41.6, 2.4), LORDH[3].a, { sd: 1 }); part(g, el(40.2, 39.2, 4.8, 3.8, 0.2), LORDH[3].a, { sd: 1.4 }); part(g, circ(p === 'atk' ? 48.6 : 47.4, p === 'atk' ? 40 : 41.6, 2.5), '#6a5444', { sd: 0.7 });
        if (!free) [[42.4, 39, 43.6, 43.4], [44.6, 39, 45.6, 43.6]].forEach(function (l, i) { line(g, l, css(ink(m(RING_C[5 + i * 3]))), 2.4); line(g, l, css(m(RING_C[5 + i * 3])), 1.3); });
      });
    } };
}
// 64 단위 상자에 그린 몸을 보스 크기(24 칸)로 키우는 틀: MON6.내보스 = b24({ g, draw, glow, lite })
function b24(q) { function f(fn) { return fn && function (g, p, st) { g.save(); g.translate(48, 92.8); g.scale(1.4, 1.4); g.translate(-32, -61.5); fn(g, p, st); g.restore(); }; } return { g: q.g, lw: 24, olw: 1.25, draw: f(q.draw), glow: f(q.glow), lite: f(q.lite) }; }
if (LORDH) { MON6.b_lord = b24(lordP(false)); MON6.b_lord_free = b24(lordP(true)); }
MON6.b_kkumdori = b24(MON6.kkumdori_rage);      // 15화 보스 (orbel)

// ═════════ 굽기 ═════════
function cvs(w, h) { var c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; }
function sil(L, col) { var c = cvs(L.width, L.height), g = c.getContext('2d'); g.drawImage(L, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; }
// sp { g, draw, glow, lite, olw } · lw × lh 논리 크기 · X 논리 1 의 화소 수. flat: 테 없는 몸만 (흰 번쩍임 · 격노 테의 본)
function bake(sp, lw, lh, X, call, rim, flat) {
  var u = X / 4, L = cvs(lw * X, lh * X), lg = L.getContext('2d'), out = cvs(lw * X, lh * X), g = out.getContext('2d'), i, a, G = G6[sp.g] || G6.dusk, r = (sp.olw || 1.35) * u, r2 = r + (sp.rw || 1.4) * u, n = X > 9 ? 40 : 14;      // 크게 구울 때는 윤곽을 더 촘촘히 찍는다 (이야기 창)
  function run(fn, q) { if (!fn) return; q.save(); q.scale(u, u); call(fn, q); q.restore(); }
  lg.lineJoin = 'round'; run(sp.draw, lg);
  if (!flat) {
    run(sp.glow, g);
    if (G.rim2) { g.globalAlpha = 0.9; g.drawImage(sil(L, G.rim2), -r2 * 1.5, 0); g.drawImage(sil(L, G.rim), r2 * 1.5, 0); g.globalAlpha = 1; }
    var R = sil(L, G.rim); for (i = 0; i < n; i++) { a = i / n * PI2; g.drawImage(R, Math.cos(a) * r2, Math.sin(a) * r2); }
  }
  var K = sil(L, '#0f0c16'); for (i = 0; i < n; i++) { a = i / n * PI2; g.drawImage(K, Math.cos(a) * r, Math.sin(a) * r); }
  g.drawImage(L, 0, 0);
  if (rim === 'e' || rim === 'd') {      // 어두운 땅 · 붉은 땅의 왼쪽 위 테 빛 (art.js finish 와 같은 약속)
    var H = sil(L, rim === 'e' ? '#f4e2d6' : '#dfe9f8'), hg = H.getContext('2d'); hg.globalCompositeOperation = 'destination-out'; hg.drawImage(L, r * 0.8, r * 1.1); g.globalAlpha = 0.5; g.drawImage(H, 0, 0); g.globalAlpha = 1;
  }
  if (!flat) run(sp.lite, g);
  out.body = L; return out;
}
function flipped(c) { var o = cvs(c.width, c.height), g = o.getContext('2d'); g.translate(o.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return o; }
function split(n) { var j = n.indexOf('~'); return j > 0 ? [n.slice(0, j), n.slice(j + 1)] : [n, '']; }
var AC = {}, SIG = {}, stat = { n: 0, ms: 0 };
function sigOf(cv) { try { var W = cv.width, d = cv.getContext('2d').getImageData(0, 0, W, cv.height).data, h = 2166136261, n = d.length >> 2; for (var i = 0; i < n; i += 37) { var j = i << 2; h ^= d[j] | (d[j + 1] << 8) | (d[j + 2] << 16) | (d[j + 3] << 24); h = Math.imul(h, 16777619) >>> 0; } return W + ':' + h; } catch (e) { return null; } }
function small(name, o) {
  var q = split(name), sp = MON6[q[0]], pose = q[1] || o.pose || '', st = pose ? 0 : o.step || 0, key = q[0] + '|' + pose + '|' + st + '|' + (o.flip ? 1 : 0) + '|' + (o.tint || '') + '|' + (o.tint ? '' : o.rim || '') + '|' + (o.X || AX); if (key in AC) return AC[key];
  var lw = sp.lw || 16, X = o.X || AX, out;
  if (o.flip) out = flipped(small(name, { pose: o.pose, step: o.step, tint: o.tint, rim: o.rim, X: o.X }));
  else { var t0 = performance.now(); out = bake(sp, lw, lw, X, function (fn, g) { fn(g, pose, st); }, o.rim, !!o.tint); if (o.tint) out = sil(out, o.tint); stat.n++; stat.ms += performance.now() - t0; }
  T.tag(out, lw);
  if (!o.tint && !pose && !st && !o.rim && X === AX) { var k = sigOf(out); if (k) SIG[k] = { name: q[0], flip: !!o.flip, lw: lw }; }
  return (AC[key] = out);
}
var artCanvas0 = DS.artCanvas, artSpec0 = DS.artSpec2, bustFor0 = DS.artBustFor, big0 = DS.bigCanvas, flush0 = DS.artFlush, bflush0 = DS.bigFlush, unit0 = DS.unitSprite;
DS.artCanvas = function (name, pal, o) {
  if (DS.ART !== 'new' || !MON6[split(String(name))[0]]) return artCanvas0.apply(this, arguments);
  o = o || {}; if (o.mask) return null; return small(name, o.bust ? { flip: o.flip, X: 9 } : o);
};
DS.artSpec2 = function (name) { var sp = MON6[split(String(name))[0]]; return sp ? { kind: 'mon6', lw: sp.lw || 16, draw: function (g, p, s, mask) { if (!mask) sp.draw(g, p, s); } } : artSpec0 ? artSpec0.apply(this, arguments) : null; };
DS.artBustFor = function (c) { var k = c && c.width && DS.ART === 'new' ? sigOf(c) : null, r = k && SIG[k]; return r ? { lw: r.lw, bust: bustPic(r) } : bustFor0 ? bustFor0(c) : null; };      // 창 속 얼굴은 두 배로 새로 구워 또렷하게
function bustPic(r) { var b = MON6[r.name].bust, n = r.name; if (b) { n = r.name + '_bust'; MON6[n] = b; } return small(n, { flip: r.flip, X: r.lw > 16 ? 8 : 12 }); }
DS.artFlush = function () { AC = {}; if (flush0) flush0(); };
// 큰 보스
var BC = {};
function big(k, fw, fh, o) {
  var sp = BIG6[k], key = k + '|' + (o.pose || '') + '|' + (o.flip ? 1 : 0) + '|' + (o.tint || '') + '|' + (o.X || AX); if (BC[key]) return BC[key];
  var side = sp.side || 6, up = sp.up || 16, lw = fw * 16 + side * 2, lh = fh * 16 + up + 2, X = o.X || AX, c;
  if (o.flip) { var b = big(k, fw, fh, { pose: o.pose, tint: o.tint, X: o.X }); c = flipped(b); c.pad = b.pad; }
  else { var t0 = performance.now(), call = function (fn, g) { fn(g, lw * 4, lh * 4, o.pose || ''); }; c = bake({ g: sp.g, draw: sp.draw, glow: sp.glow, lite: sp.lite, olw: 1.5, rw: 1.5 }, lw, lh, X, call, '', !!o.tint); var L = c.body; if (o.tint) c = sil(c, o.tint);
    c.pad = 0; try { var d = L.getContext('2d').getImageData(0, 0, L.width, L.height).data, W4 = L.width * 4, y, x; scan: for (y = 0; y < L.height; y++) for (x = 3; x < W4; x += 16) if (d[y * W4 + x] > 60) { c.pad = y / X; break scan; } } catch (e) {} stat.n++; stat.ms += performance.now() - t0; }
  c.body = null; c.lw = lw; c.lh = lh; c.ox = side; c.oy = up; return (BC[key] = c);
}
// 왕의 얼굴: DS.mon6.kingOpen 을 true/false 로 두면 늘 그 모습. 비워 두면 싸움에서 스스로 고른다 (u.faceOpen · 격노 · 마지막 싸움의 넷째 막부터)
function kingOpen(u) { if (DS.mon6.kingOpen != null) return DS.mon6.kingOpen; var s = DS.G && DS.G.sim; return !!(u.faceOpen || u.enraged || (s && s.fin && s.fin.ph >= 4)); }
function dying(u) { var V = DS.G && DS.G.view, v = V && V.vu && u && u.id != null ? V.vu[u.id] : null; return !!(v && v.u === u && v.dying >= 0 && !v.flee); }
DS.bigCanvas = function (u, o) {
  var k = u && u.type; if (DS.ART !== 'new' || !BIG6[k]) return big0.apply(this, arguments);
  if (k === 'duskking') k = u.pro === 'king' ? 'duskking_veil' : kingOpen(u) ? 'duskking_open' : k; o = o || {};
  return big(k, u.fw || 1, u.fh || 1, dying(u) ? { pose: 'die', flip: o.flip, tint: o.tint } : o);
};
DS.bigFlush = function () { BC = {}; if (bflush0) bflush0(); };
// 쓰러지는 동안에는 '이름~die' 그림을 준다 (화면이 하얗게 번쩍인 뒤 납작해지는 동안 보인다)
//   ALT: 화마다 다른 옷 (TREATMENT 9-2). 같은 열쇠가 어떤 화에서는 다른 무리로 보인다. at('soldier', [14, 15, 16], { sprite, name }) — 싸우는 법과 도감은 그대로
var ALT = {};
function at(k, scns, w) { (ALT[k] = ALT[k] || []).push({ s: scns, w: w }); }
function altOf(u) { var L = ALT[u.type], sc = DS.G && DS.G.scn, i; if (!L || !sc || u.alt6) return; for (i = 0; i < L.length; i++) if (L[i].s.indexOf(sc.id) >= 0 && MON6[L[i].w.sprite]) { u.alt6 = 1; if (L[i].w.name && u.name === (DS.ENEMIES[u.type] || {}).name) u.name = L[i].w.name; u.sprite = L[i].w.sprite; return; } }
DS.unitSprite = function (u) { if (u && u.side === 'enemy' && ALT[u.type]) altOf(u); var r = unit0.apply(this, arguments); return r && MON6[r[0]] && u && u.side === 'enemy' && dying(u) ? [r[0] + '~die', r[1]] : r; };
// 이야기 창에 크게 세울 그림: 배율을 바꿔 새로 굽는다 (작은 그림을 늘리지 않는다). px = 그림의 가로 화소
DS.mon6 = { G6: G6, MON6: MON6, BIG6: BIG6, DK: DK, kingOpen: null, stat: function () { return { canvases: stat.n, ms: Math.round(stat.ms) }; },
  art: function (name, px, o) { o = o || {}; if (BIG6[name] && o.full !== false && !(o.bust)) { var S = { duskking: [2, 4], duskking_open: [2, 4], duskking_veil: [2, 4] }[name] || (DS.BOSSES[name] && DS.BOSSES[name].sz) || [1, 1], w = S[0] * 16 + BIG6[name].side * 2; return big(name, S[0], S[1], { pose: o.pose, flip: o.flip, X: (px || 480) / w }); } return MON6[name] ? small(name, { pose: o.pose, flip: o.flip, X: (px || 384) / (MON6[name].lw || 16) }) : null; },
  kit: { halo: halo, shine: shine, star5: star5, upper: upper, handAt: handAt, pA: pA, duskCoat: duskCoat, duskHelm: duskHelm, duskEyes: duskEyes, duskArm: duskArm, duskBack: duskBack, duskBlade: duskBlade, duskFall: duskFall, duskGlow: duskGlow, duskLite: duskLite, dreamP: dreamP, crackL: crackL, ringP: ringP, bustOf: bustOf, shoulderDusk: shoulderDusk } };

// 이야기 무대의 큰 그림 (storypic.js 의 줄 표시 pic): pic:'mon_kkumdori' · 'mon_kkumdori_rage' · 'mon_kkumdori_clear' · 'mon_duskking' · 'mon_duskking_open' … 처음 부를 때 한 번 굽는다
var PICBG = { dusk: ['#3a2f66', '#0d0a1c'], echo: ['#1d4a52', '#0a1420'], knight: ['#5a4630', '#17100c'], lost: ['#23493c', '#0b1512'], star: ['#3a5a8c', '#0c1430'], starRed: ['#7a1226', '#12050c'] }, picC = {};
DS.PIC = DS.PIC || {};
Object.keys(MON6).concat(Object.keys(BIG6)).forEach(function (n) {
  if (/_bust$/.test(n)) return;
  DS.PIC['mon_' + n] = DS.PIC['mon_' + n] || function () {
    if (picC[n]) return picC[n];
    var B = BIG6[n], c = DS.mon6.art(n, B ? 620 : 600), bg = PICBG[(B || MON6[n]).g] || PICBG.dusk, u; try { u = c.toDataURL('image/webp', 0.92); } catch (e) { u = c.toDataURL(); }
    return (picC[n] = '<div class="dr-pic" style="background:url(' + u + ') center ' + (B ? '16%/auto 62%' : '34%/88% auto') + ' no-repeat,radial-gradient(circle at 50% 36%,' + bg[0] + ',' + bg[1] + ' 74%)"></div>');
  };
});
// ═════════ 입히기 ═════════
//   졸개 열쇠 → 새 그림 이름 (이름 · 설명도 여기서 함께 바꿀 수 있다). 픽셀 그림 모드와 옛 길을 위해 같은 이름의 옛 격자를 빌려 둔다
//   졸개와 여러 칸이 아닌 보스: wear(열쇠, { sprite: MON6 의 이름, old: 빌릴 옛 격자, name, info, title }) · 큰 보스는 BIG6 에 같은 열쇠로 넣기만 하면 입혀진다
//   화가마다 파일을 따로 쓰면(mon6a.js …) 거기서 DS.mon6.MON6 · BIG6 에 더하고 DS.mon6.wear 를 부른다
function wear(k, w) {
  var E0 = DS.ENEMIES[k] || DS.BOSSES[k], q; if (!E0) return false;
  if (w.sprite) { q = MON6[w.sprite]; if (!q) return false; if (q.lw > 16 && DS.BIG) DS.BIG[w.sprite] = DS.BIG[w.sprite] || DS.BIG[w.old || E0.sprite] || DS.BIG.b_brute; else if (DS.SPR && !DS.SPR[w.sprite]) DS.SPR[w.sprite] = DS.SPR[w.old || E0.sprite] || DS.SPR.elder; E0.sprite = w.sprite; if (DS.BOSSES[k]) E0.pal = ''; }
  ['name', 'info', 'title'].forEach(function (f) { if (w[f]) E0[f] = w[f]; }); return true;
}
DS.mon6.wear = wear; DS.mon6.at = at;
DS.mon6.kit.b24 = b24;
wear('orbel', { sprite: 'b_kkumdori', old: 'b_orbel', name: '별지기 꿈돌이' });
wear('herald', { sprite: 'b_lord', old: 'b_herald' });
wear('goblin', { sprite: 'duskSoldier', old: 'goblin', name: '그늘 병사', info: '빛을 삼킨 그림자 병사. 떼로 몰려온다.' });
if (DS.SPR) Object.keys(MON6).forEach(function (k) { if (!DS.SPR[k] && !(DS.BIG && DS.BIG[k])) DS.SPR[k] = DS.SPR.elder; });      // 이야기 줄의 c 에 그림 이름을 바로 쓸 수 있게 (game.js speakerSpr)
if (DS.spriteFlush) DS.spriteFlush();
})();
