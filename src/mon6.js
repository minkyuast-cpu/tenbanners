// 따끄쎄이버 — 새 적의 그림 (mon6): 어스름 군단 · 꺼진 세계의 잔상 · 성심기사단 · 다른 시간에서 떨어진 것들 · 별지기의 꿈씨 가족과 파수꾼
//   화가가 나눠 그릴 때의 약속은 작가실 BESTIARY.md 4항. 여기에는 본보기 셋이 들어 있다: 그늘 병사(졸개) · 어스름의 왕(큰 보스, 얼굴 가림/드러남) · 탑 속의 [이름](왕의 거울). 꿈돌이는 mon6dream.js.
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
  g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -61.2);      // 위아래의 테가 칸 밖으로 잘리지 않게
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
// ═════════ ② 어스름의 왕 (2×4) — 저쪽 세계의 맹주가 이천 년을 혼자 버틴 끝 ═════════
//   멀리서는 까만 덩어리 하나와 두 눈뿐이다. 나머지는 가까이 봐야 보인다: 문짝 두 개를 닫아 놓은 투구와 실금 같은 문틈의 빛, 옷 속에 멈춰 선 사람들의 얼굴, 등에 진 꺼진 고리 열
//   같은 사람이라는 실마리(풀빛 갑옷 · 금빛 띠 · 금빛 가드의 큰 칼)는 해진 틈으로 조금만 샌다. 문이 열리면 그 안에 [이름] 이 있다
//   앞모습(kingP) · 큰 그림의 머리(scene6 helmetOpen) · 뒷모습(prolart kingBack)이 모두 이 붓(kit.king)을 쓴다. 한 곳을 고치면 셋이 함께 바뀐다
var KG = { a: '#5d6b50', A: '#38422f', gold: '#d8b450', old: '#9a7c34', cape: '#2e2543', cape2: '#1c1630', door: '#3b3450', door2: '#262036', crack: '#b9a4ff', crackL: '#f3edff', steel: '#8b8fa8', roof: '#4c4870', roofL: '#6f6a98', skin2: '#f3cda6', skin: '#e9bd96', hair: '#3a2e26' };      // 다른 그림(문짝 병사 · 탑 속의 [이름])도 함께 쓰는 빛깔
var RING_C = ['#ffd257', '#ff9a5a', '#ff6b7a', '#ff86c8', '#c79bff', '#8fa8ff', '#6fd0ff', '#62e6c8', '#9be37a', '#f4f0e0'];
var KB = { cloth: '#16121f', clothD: '#0d0a14', fold: '#06050a', edge: '#6e6788', helm: '#0f0c17', door: '#1d1828', band: '#2b2536', iron: '#2f2a3b', ghost: '#a7a6bd', eye: '#f4efff', eyeG: '#b3a2e8', seam: '#e9dcff', armor: '#3f4a36', gold: '#6f5830', steel: '#2d2a38', steelL: '#a5a2b8', skin: '#d8ad8a', hair: '#2b221f', band2: '#c9a044' };
function kc(h) { return T.rgb(h); }
// 까만 것끼리 겹쳐도 덩어리가 보이게: 먹선 + 왼쪽 위에서 스치는 아주 가는 빛
function dk(g, f, col, o) {
  o = o || {}; part(g, f, kc(col), { sd: o.sd == null ? 4 : o.sd, hl: 0, ln: o.ln == null ? 1.8 : o.ln, lc: kc('#040308') }); var w = o.e == null ? 1.1 : o.e; if (!w) return;
  g.save(); g.beginPath(); f(g); g.clip(); g.beginPath(); f(g); g.save(); g.translate(w * (o.ex == null ? 0.6 : o.ex), w); f(g); g.restore(); g.fillStyle = css(kc(o.ec || KB.edge), o.ea == null ? 0.7 : o.ea); g.fill('evenodd'); g.restore();
}
// 등에 진 고리: 서로 물려 엉긴 무거운 쇠고리 열. 크기도 기울기도 조금씩 다르다 [가운데 x, y, 반지름, 눌린 정도, 기울기]
var RINGK = [[1, 0.94, 0.2], [1.08, 0.9, -0.3], [0.9, 0.96, 0.5], [1.1, 0.92, -0.1], [0.94, 0.95, 0.4], [1.12, 0.92, -0.2], [0.92, 0.97, 0.1], [1.08, 0.9, 0.3], [0.96, 0.94, -0.5], [1.04, 0.93, 0]];
function ringAt(i) { var a = (186 - i * 21.3) / 180 * Math.PI; return [120 + Math.cos(a) * 73, 126 - Math.sin(a) * 79]; }
function ringP(g, x, y, r, col, lit, k) {      // 꺼진 고리: 해가 다 먹힌 자리처럼 속까지 까맣다. 켜지면 제 빛깔의 가는 줄 하나
  k = k || [1, 1, 0]; r *= k[0]; function rr(q, w, c, a0, a1) { g.beginPath(); g.ellipse(x, y, q, q * k[1], k[2], a0 || 0, a1 || 6.2832); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  if (lit === -1) { g.beginPath(); g.ellipse(x, y, r + 2, (r + 2) * k[1], k[2], 0, 6.2832); g.fillStyle = css(kc('#0a0811')); g.fill(); return; }      // 고리 속의 어둠을 먼저 깐다
  rr(r, 7, css(kc('#040308'))); rr(r, 4.4, css(kc(KB.iron))); rr(r + 0.8, 1.4, css(kc('#453e55')), 3.3 - k[2], 5.5 - k[2]); rr(r + 1.7, 0.8, css(kc('#9a92b4'), 0.75), 3.7 - k[2], 4.9 - k[2]);
  if (lit) { rr(r, 1.7, css(m(col), lit)); rr(r, 0.6, css(kc('#fff8ea'), lit * 0.7)); }
}
function crackL(g, l, w) { line(g, l, css(m(KG.crack)), w || 2.4); line(g, l, css(m(KG.crackL)), (w || 2.4) * 0.4); }
// 옷 속에 멈춰 선 얼굴: 천이 얼굴에 달라붙은 자리만 희미하게 뜬다. 눈은 감았고 입은 말하다 만 채다
function ghost(g, x, y, r, rot, a, k) {
  g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(r * 0.94, r * 1.08); var c = kc(KB.ghost), q; g.lineCap = 'round';
  q = g.createRadialGradient(-0.22, -0.3, 0.1, 0, 0.1, 1.3); q.addColorStop(0, css(c, a)); q.addColorStop(0.5, css(c, a * 0.72)); q.addColorStop(0.86, css(c, a * 0.16)); q.addColorStop(1, css(c, 0)); g.fillStyle = q; g.beginPath(); E(g, 0, 0.05, 1.1, 1.36); g.fill();
  function pit(px, py, rx, ry, al, ro) { g.save(); g.translate(px, py); g.rotate(ro || 0); g.scale(rx, ry); var p = g.createRadialGradient(0, 0, 0.1, 0, 0, 1); p.addColorStop(0, css(kc('#050409'), al)); p.addColorStop(0.6, css(kc('#050409'), al * 0.8)); p.addColorStop(1, css(kc('#050409'), 0)); g.fillStyle = p; g.beginPath(); E(g, 0, 0, 1, 1); g.fill(); g.restore(); }
  pit(-0.38, -0.2, 0.38, 0.32, 0.95, 0.24); pit(0.38, -0.2, 0.38, 0.32, 0.95, -0.24); pit(-0.62, 0.42, 0.26, 0.42, 0.5, -0.2); pit(0.6, 0.44, 0.26, 0.42, 0.55, 0.2);      // 꺼진 눈자리와 볼
  if (k === 1) { pit(0, 0.74, 0.24, 0.4, 1); pit(0, 0.72, 0.17, 0.3, 1); } else if (k === 2) pit(0.02, 0.68, 0.36, 0.13, 1, 0.06); else { pit(0, 0.7, 0.2, 0.22, 1); }
  g.strokeStyle = css(c, Math.min(1, a * 1.1)); g.lineWidth = 0.07; [-0.38, 0.38].forEach(function (e) { g.beginPath(); g.moveTo(e - 0.2, -0.16 + (e > 0 ? -0.02 : 0.05)); g.quadraticCurveTo(e, 0.04, e + 0.2, -0.16 + (e > 0 ? 0.05 : -0.02)); g.stroke(); });      // 감은 눈
  g.strokeStyle = css(c, a * 0.8); g.lineWidth = 0.1; g.beginPath(); g.moveTo(-0.03, -0.24); g.lineTo(-0.05, 0.22); g.stroke(); g.restore();
}
function kingSword(g) {      // 우리 맹주의 칼과 같은 꼴, 빛만 죽었다. 날이 그믐달처럼 이지러졌다. 손잡이가 (0,0), 날은 아래로
  dk(g, function (g) { g.moveTo(-9, 8); g.lineTo(-9, 30); g.quadraticCurveTo(-3, 36, -3.6, 45); g.quadraticCurveTo(-4, 55, -9, 60); g.lineTo(-9, 96); g.lineTo(-2, 114); g.lineTo(1, 107); g.lineTo(4, 110); g.lineTo(9, 94); g.lineTo(9, 82); g.lineTo(5.4, 78); g.lineTo(9, 73); g.lineTo(9, 8); g.closePath(); }, KB.steel, { sd: 6, e: 1.4, ex: 1, ec: KB.steelL, ea: 0.75 });
  line(g, [1.4, 14, 1.4, 92], css(kc('#0b0910')), 2.2); line(g, [-1, 62, 2, 70, -1.6, 78], css(kc('#0b0910')), 1);
  dk(g, cap(0, 6, 0, -14, 3.2), '#19131a', { sd: 1.4, e: 0.6, ln: 1.6 }); dk(g, circ(0, -17, 4.4), KB.gold, { sd: 3, e: 0, ln: 1.6 });
  dk(g, function (g) { g.moveTo(-19, 2); g.lineTo(19, 2); g.lineTo(17, 9); g.lineTo(-17, 9); g.closePath(); }, KB.gold, { sd: 5, e: 0, ln: 1.6 }); line(g, [-15, 4, -7, 4], css(kc('#c9ab5c'), 0.55), 0.8);
}
function kingHand(g, x, y, a, open) {      // 까만 손. 손목이 (0,0), 손가락은 위로. open 펼쳐 든 손
  g.save(); g.translate(x, y); g.rotate(a || 0);
  if (open) { [[-6, -8, -13, -22, -10, -33], [-2.4, -11, -5, -27, -2, -40], [2.4, -11, 4, -27, 6, -39], [6, -8, 12, -20, 14, -31], [-7, -1, -17, -8, -21, -17]].forEach(function (f) { curve(g, f[0], f[1], f[2], f[3], f[4], f[5], css(kc('#040308')), 7.6); curve(g, f[0], f[1], f[2], f[3], f[4], f[5], css(kc('#1b1624')), 4.6); curve(g, f[0] - 1, f[1], f[2] - 1.2, f[3], f[4] - 0.8, f[5], css(kc(KB.edge), 0.7), 0.9); }); dk(g, function (g) { blob(g, [-9, 2, -9, -10, 0, -14, 9, -10, 8, 2, 0, 6]); }, '#1b1624', { sd: 3 }); }
  else { dk(g, function (g) { blob(g, [-10, 6, -11, -4, -5, -10, 6, -10, 11, -3, 9, 6, 0, 9]); }, '#1b1624', { sd: 3 }); [-5.4, -1.2, 3, 7].forEach(function (k) { curve(g, k, -8, k + 1.8, -2, k + 0.4, 6, css(kc('#040308')), 1.6); }); }
  g.restore();
}
function kingFace(g, shut) {      // [이름] 의 얼굴: 서막과 같은 이목구비(눈 자리 · 비율)에 이천 년의 피로. 울 힘도 없이 처진 눈. 64 단위 얼굴 좌표
  var sk = kc(KB.skin);
  part(g, function (g) { g.moveTo(12, 50); g.quadraticCurveTo(10, 8, 31, 7.4); g.quadraticCurveTo(52, 8, 51, 50); g.closePath(); }, kc('#0b0811'), { sd: 0, hl: 0, ln: 0 });
  part(g, function (g) { g.moveTo(16.4, 26); g.quadraticCurveTo(13, 36, 15.4, 47); g.lineTo(20, 42); g.lineTo(23, 48); g.lineTo(27, 38); g.lineTo(42, 38); g.lineTo(43.4, 45); g.lineTo(46.4, 40); g.quadraticCurveTo(49, 34, 46.6, 24); g.closePath(); }, kc('#1d1716'), { sd: 1.6, hl: 0, ln: 0.6 });      // 어깨까지 자란 머리
  function head(g) { g.moveTo(17.8, 23); g.quadraticCurveTo(17.8, 10.8, 31.2, 10.8); g.quadraticCurveTo(44.8, 10.8, 44.8, 23); g.quadraticCurveTo(45, 31, 41.4, 35.8); g.quadraticCurveTo(38, 39.8, 33, 39.8); g.quadraticCurveTo(25, 39.4, 20.6, 34.2); g.quadraticCurveTo(17.8, 30, 17.8, 23); g.closePath(); }
  part(g, head, sk, { sd: 3, hl: 0 });
  g.save(); g.beginPath(); head(g); g.clip(); var q = g.createLinearGradient(0, 17, 0, 29); q.addColorStop(0, 'rgba(34,18,44,.62)'); q.addColorStop(1, 'rgba(34,18,44,0)'); g.fillStyle = q; g.fillRect(10, 8, 42, 24);      // 투구 안의 그늘이 이마를 덮는다
  g.fillStyle = 'rgba(96,50,62,.26)'; g.beginPath(); g.moveTo(44, 30.6); g.quadraticCurveTo(40.6, 32.6, 40.2, 36.4); g.lineTo(44, 38); g.lineTo(48, 28); g.fill(); g.beginPath(); g.moveTo(20, 30.6); g.quadraticCurveTo(25.6, 32.6, 27, 38.6); g.lineTo(17, 39); g.fill(); g.restore();      // 꺼진 두 볼
  [[31.4, 27, 1], [39.9, 26.8, 0.86]].forEach(function (e, i) {      // 우리 맹주와 같은 큰 눈. 한쪽은 아직 사람의 갈색, 한쪽은 어스름이 든 보라. 눈꺼풀이 바깥으로 처졌다
    var w = 2.5 * e[2], o = i ? 1 : -1, X = function (k) { return e[0] + o * w * k; };      // X(1) 바깥 눈꼬리 · X(-1) 안쪽 눈머리
    g.fillStyle = 'rgba(70,30,56,.36)'; g.beginPath(); E(g, e[0], e[1] + 2.9, w * 1.25, 1.9); g.fill();
    if (!shut) {
      g.save(); g.beginPath(); g.moveTo(X(-1.3), e[1] - 2.7); g.quadraticCurveTo(X(0.2), e[1] - 2.5, X(1.4), e[1] - 0.1); g.lineTo(X(1.6), e[1] + 6); g.lineTo(X(-1.5), e[1] + 6); g.closePath(); g.clip();
      g.beginPath(); E(g, e[0], e[1] + 0.4, 2.2 * e[2], 3.1); g.fillStyle = '#1c121e'; g.fill(); g.save(); g.clip(); g.beginPath(); E(g, e[0], e[1] + 2.7, 2.3 * e[2], 2.1); g.fillStyle = i ? '#7c4d2c' : '#7f66c4'; g.fill(); g.restore();
      g.restore(); dot(g, e[0] - 0.6, e[1] - 0.2, 0.62, 'rgba(255,248,236,.92)'); curve(g, X(-0.55), e[1] + 2.7, X(0.05), e[1] + 3.6, X(0.66), e[1] + 2.5, 'rgba(255,250,244,.8)', 0.5);      // 넘치지 않고 고인 눈물
    }
    g.beginPath(); if (shut) { g.moveTo(X(-0.95), e[1] + 0.6); g.quadraticCurveTo(e[0], e[1] + 2.9, X(1.05), e[1] + 1.8); } else { g.moveTo(X(-1.1), e[1] - 2.7); g.quadraticCurveTo(X(0.2), e[1] - 2.7, X(1.25), e[1] - 0.2); } g.lineWidth = 0.95; g.lineCap = 'round'; g.strokeStyle = '#1a1018'; g.stroke();
    curve(g, X(-0.9), e[1] - 6.6, X(0.2), e[1] - 5.8, X(1.2), e[1] - 3.5, css(kc(KB.hair)), 1.15);      // 안쪽이 들리고 바깥이 처진 눈썹
    curve(g, X(-0.7), e[1] + 4.4, X(0.1), e[1] + 5.3, X(0.9), e[1] + 4.4, 'rgba(84,42,54,.5)', 0.45); });
  curve(g, 33.7, 34.9, 35.6, 33.7, 37.8, 34.8, '#46262a', 0.85);      // 다문 입
  line(g, [30.8, 30.6, 30.2, 32.6, 31, 34.4, 29.8, 36.6, 30.2, 39.2], css(kc('#35265a')), 0.7); line(g, [30.2, 32.6, 28.2, 33.6, 27.6, 35.2], css(kc('#35265a')), 0.5); line(g, [30.8, 30.6, 30.2, 32.6, 31, 34.4, 29.8, 36.6, 30.2, 39.2], css(kc('#b7a2f0'), 0.75), 0.26);      // 눈에서 흘러내린 금. 눈물 자리다
  part(g, function (g) { g.moveTo(16, 34); g.quadraticCurveTo(12.6, 9, 31, 8.2); g.quadraticCurveTo(49.4, 8.8, 47.2, 32); g.lineTo(45.8, 28); g.lineTo(44.6, 22.6); g.lineTo(41.4, 19.4); g.lineTo(39.6, 22); g.lineTo(36.4, 18.8); g.lineTo(33.4, 21.4); g.lineTo(28.6, 18.6); g.quadraticCurveTo(24.6, 21, 23.2, 26); g.lineTo(22.2, 32); g.lineTo(20.8, 37); g.lineTo(19, 32.6); g.lineTo(17.4, 38); g.closePath(); }, kc(KB.hair), { sd: 2.2, hl: 0.25, ln: 0.8 });
  curve(g, 25.4, 20.6, 20.4, 25, 20.6, 34.6, css(kc('#8f8a8e')), 1.1); curve(g, 28, 19.8, 24, 22.6, 22.6, 27.4, css(kc('#8f8a8e'), 0.8), 0.6); curve(g, 40.6, 19.4, 43.6, 21.4, 45, 26, css(kc('#8f8a8e'), 0.7), 0.6);      // 센 머리 몇 가닥
  part(g, function (g) { g.moveTo(16.2, 18.8); g.quadraticCurveTo(31, 12.4, 47.4, 16.8); g.lineTo(47.2, 20); g.quadraticCurveTo(38.6, 17, 34.6, 17.1); g.lineTo(33.4, 18.4); g.lineTo(32.4, 17.1); g.quadraticCurveTo(24, 18, 16.6, 22); g.closePath(); }, kc(KB.band2), { sd: 1.4, hl: 0.35, ln: 0.8 }); line(g, [39.6, 15.6, 38.8, 17.4], 'rgba(40,24,10,.8)', 0.4); line(g, [22, 17, 22.8, 19.4], 'rgba(40,24,10,.8)', 0.4);      // 서막의 금빛 이마 띠. 한 귀퉁이가 떨어져 나갔다
}
var HS = 0.92, KY = 147, KEYE = [[108.6, 105], [131.8, 106.2]];
// 투구: 돌문틀에 문짝 두 개를 닫아 놓은 것. 머리 가운데 (120,104). o { st: closed · crack · open · empty · back, hit, atk, cast, fine(큰 그림: 널결과 긁힌 자국까지) }
function kingHead(g, o) {
  o = o || {}; var st = o.st || 'closed', i, L0 = function (g) { g.moveTo(91, 71); g.quadraticCurveTo(103, 61, 118.8, 59); g.lineTo(118.8, 156); g.quadraticCurveTo(104, 153, 93, 143); g.closePath(); }, R0 = function (g) { g.moveTo(149, 74); g.quadraticCurveTo(137, 64, 121.4, 61.4); g.lineTo(121.4, 157.6); g.quadraticCurveTo(136, 155, 147, 145); g.closePath(); };
  dk(g, function (g) { g.moveTo(82, 72); g.quadraticCurveTo(96, 50, 120, 48.6); g.quadraticCurveTo(144, 50, 158, 73); g.lineTo(156, 142); g.quadraticCurveTo(143, 162, 120, 165); g.quadraticCurveTo(97, 162, 84, 141); g.closePath(); }, KB.helm, { sd: 5, e: 1.3, ea: 0.75, ln: 2 });
  if (st === 'open' || st === 'empty') {
    var ajar = st === 'empty', hole = function (g) { g.moveTo(90, 71); g.quadraticCurveTo(102, 60, 120, 58.6); g.quadraticCurveTo(138, 60, 150, 73); g.lineTo(148, 144); g.quadraticCurveTo(136, 156, 120, 158); g.quadraticCurveTo(104, 156, 92, 143); g.closePath(); };
    part(g, hole, kc('#060409'), { flat: 1, ln: 1.4 }); g.save(); g.beginPath(); hole(g); g.clip();
    if (!ajar) { halo(g, 121, 118, 46, '#5c4a62', 0.45); g.save(); g.translate(119, 114); g.scale(2, 2); g.translate(-31, -24); kingFace(g, o.shut); g.restore(); var q = g.createLinearGradient(0, 56, 0, 92); q.addColorStop(0, 'rgba(6,4,9,.92)'); q.addColorStop(1, 'rgba(6,4,9,0)'); g.fillStyle = q; g.fillRect(84, 54, 72, 40); q = g.createLinearGradient(0, 136, 0, 158); q.addColorStop(0, 'rgba(6,4,9,0)'); q.addColorStop(1, 'rgba(6,4,9,.9)'); g.fillStyle = q; g.fillRect(84, 134, 72, 26); }
    else { halo(g, 121, 118, 26, '#8d84a8', 0.16); for (i = 0; i < 40; i++) { var tx = 105 + i % 8 * 4.4 + (i >> 3) * 0.6, ty = 74 + (i >> 3) * 15; line(g, i % 5 === 4 ? [tx - 17, ty + 6.4, tx - 1, ty + 1.6] : [tx, ty, tx + 0.5, ty + 7], css(kc('#8d86a6'), 0.34), 0.45); } dot(g, 121, 121, 0.9, css(kc('#fff0cc'))); }      // 아무도 없다. 안쪽 벽에 하루하루 그은 금만 빽빽하다
    g.restore();
    [[91, -1, 0], [149, 1, 2.4]].forEach(function (d) {      // 좌우로 젖혀진 두 문짝 (옆에서 본 좁은 꼴)
      var x = d[0], s = d[1], y = d[2], w = 15;
      if (ajar) {      // 한 뼘: 문짝의 안쪽 끝이 이쪽으로 나왔다. 눈구멍은 비었다
        dk(g, function (g) { poly(g, [x, 71 + y, x - s * 15, 57 + y, x - s * 15, 163 + y, x - s * 1.4, 143 + y]); }, KB.door, { sd: 4, e: 1 });
        [[84, 76], [128, 136]].forEach(function (b) { line(g, [x - s * 1.6, b[0] + y, x - s * 13.4, b[1] + y], css(kc('#050408')), 6); line(g, [x - s * 1.6, b[0] + y, x - s * 13.4, b[1] + y], css(kc(KB.band)), 3.8); });
        [[5, 66, 148], [10, 62, 155]].forEach(function (l) { line(g, [x - s * l[0], l[1] + y, x - s * l[0], l[2] + y], css(kc('#0a0810'), 0.8), 0.8); });
        g.fillStyle = css(kc('#020103')); g.beginPath(); E(g, x - s * 9.4, 106 + y, 2.6, 5.6); g.fill(); line(g, [x - s * 15, 58 + y, x - s * 15, 162 + y], css(kc('#b9b0cc'), 0.6), 0.8); return;
      }
      dk(g, function (g) { poly(g, [x, 72 + y, x + s * w, 60 + y, x + s * (w + 1), 160 + y, x + s * 1.6, 144 + y]); }, KB.door, { sd: 3, e: 0.9, ln: 1.8 });
      [[88, 82], [126, 132]].forEach(function (b) { line(g, [x + s * 2, b[0] + y, x + s * (w - 2), b[1] + y], css(kc('#050408')), 4.6); line(g, [x + s * 2, b[0] + y, x + s * (w - 2), b[1] + y], css(kc(KB.band)), 2.8); });
      line(g, [x, 74 + y, x + s * 1.4, 143 + y], css(kc('#c9b9a4'), 0.5), 0.9);
    });
    return;
  }
  if (st === 'back') { line(g, [120, 56, 120, 158], css(kc('#050408')), 1.6); [82, 128].forEach(function (y) { curve(g, 84, y - 1, 120, y + 7, 157, y, css(kc('#050408')), 6); curve(g, 84, y - 1, 120, y + 7, 157, y, css(kc(KB.band)), 3.6); }); return; }
  dk(g, L0, KB.door, { sd: 5, e: 1, ln: 1.6 }); dk(g, R0, KB.door, { sd: 5, e: 1, ln: 1.6 }); kingBands(g, -1, o); kingBands(g, 1, o);
  if (o.fine) {      // 큰 그림에서만: 나뭇결, 벌레 먹은 자리, 쇠에 긁힌 자국
    [[96, 88, 97.4, 100, 95.8, 122], [100.6, 90, 101.8, 104, 100.2, 124], [110, 88, 108.6, 94], [116, 86, 115.2, 104, 116.4, 124], [104, 134, 105, 150], [116.2, 136, 115.4, 152], [126, 88, 127, 100, 125.6, 124], [138, 88, 139.4, 108, 138, 126], [144.4, 90, 143.4, 106, 145, 126], [131, 138, 130, 152], [140, 136, 140.8, 148], [101, 74, 100.2, 79], [133, 72, 134, 78]].forEach(function (l) { line(g, l, css(kc('#08060d'), 0.9), 0.6); });
    [[99, 95, 104, 113], [101.6, 94.4, 106.4, 111], [137, 110, 143.4, 125], [139.6, 109.4, 145.6, 123], [127, 142, 134, 149]].forEach(function (l) { line(g, l, css(kc('#050408')), 1); line(g, [l[0] + 0.6, l[1], l[2] + 0.6, l[3]], css(kc('#6a6380'), 0.55), 0.3); });
    [[97.6, 116], [112.6, 125], [128, 116], [143, 96], [103, 70.6], [114, 146], [136, 144]].forEach(function (q) { dot(g, q[0], q[1], 0.65, css(kc('#040308'))); });
    [82, 131].forEach(function (y) { [-1, 1].forEach(function (d) { for (var n = 0; n < 5; n++) line(g, [120 + d * (6 + n * 4.6), y - (n * 7 % 3) + (y < 100 ? n * 0.6 : -n * 0.4) + 1, 120 + d * (8 + n * 4.6), y + 1 - (n * 5 % 2)], css(kc('#4a4358'), 0.8), 0.4); }); });
  }
  if (st === 'crack') [[[120, 82, 116.4, 87, 117.2, 92, 111, 96.4, 112.4, 100], [106.4, 111, 108, 117, 103.4, 121, 104.2, 127.4, 98.6, 133, 97.6, 140], 1], [[117.2, 92, 109.6, 88.4, 104, 89.6, 99.4, 86], 0.6], [[103.4, 121, 98.4, 119.6, 95, 122], 0.5], [[104.2, 127.4, 108.8, 133, 107.6, 139.6, 110.6, 146], 0.6], [[120, 120, 125.4, 124.6, 124.8, 131, 131, 135.4, 131.8, 142, 137, 147.6], 0.9], [[120, 97, 126, 94, 128.2, 89.6, 134.4, 90.4, 138.6, 85, 145, 86.6], 0.8], [[124.8, 131, 121.6, 136, 123, 141], 0.5], [[134.4, 90.4, 136, 95.6, 141, 98], 0.5]].forEach(function (q) { var w = q[q.length - 1]; q.slice(0, -1).forEach(function (l) { line(g, l, css(kc('#030205')), 2 * w); line(g, l, css(kc('#ffe0a6'), 0.75), 0.62 * w); line(g, l, css(kc('#fffaf0'), 0.8), 0.24 * w); }); });      // 금 사이로 안의 빛이 샌다
  // 문틈: 안에 아직 누가 있다
  line(g, [120.1, 60, 120.1, 157], css(kc('#020103')), 3); if (!o.dead) { var k = o.cast ? 1 : o.hit ? 0.35 : 0.62, sg = g.createLinearGradient(0, 62, 0, 156); [[0, 0], [0.18, 0.5], [0.5, 1], [0.82, 0.55], [1, 0]].forEach(function (c) { sg.addColorStop(c[0], css(kc(KB.seam), c[1] * k)); }); g.beginPath(); g.moveTo(120.1, 62); g.lineTo(120.1, 156); g.lineWidth = o.cast ? 1.8 : 1.1; g.strokeStyle = sg; g.stroke(); }
  // 두 눈: 문짝에 난 옹이구멍 둘. 치켜뜨지도 찡그리지도 않는다. 맞으면 감는다
  KEYE.forEach(function (e, i) { var r = o.fine ? 2.2 : o.face ? o.face : o.atk || o.cast ? 3.5 : 2.9; g.fillStyle = css(kc('#020103')); g.beginPath(); blob(g, i ? [e[0] - 7, e[1] - 1, e[0] - 4, e[1] - 6, e[0] + 3, e[1] - 6.4, e[0] + 7, e[1], e[0] + 4, e[1] + 6, e[0] - 3, e[1] + 7] : [e[0] - 7.4, e[1], e[0] - 3, e[1] - 6.6, e[0] + 4, e[1] - 5.4, e[0] + 7, e[1] + 1, e[0] + 2, e[1] + 7, e[0] - 4, e[1] + 5]); g.fill(); if (o.hit) { curve(g, e[0] - 4, e[1], e[0], e[1] + 2.6, e[0] + 4, e[1], css(kc(KB.eyeG), 0.75), 1.1); return; } dot(g, e[0], e[1], r, css(kc(KB.eyeG))); dot(g, e[0], e[1], r * 0.72, css(kc(KB.eye))); });
}
function kingBands(g, s, o) {      // 문짝의 널결과 쇠띠 (어두워서 가까이 봐야 보인다)
  var X = function (x) { return 120 + s * x; }; [[7.4, 65, 153], [14.4, 67, 150], [21.4, 71, 146]].forEach(function (l) { line(g, [X(l[0]), l[1], X(l[0]), l[2]], css(kc('#0a0810'), 0.8), 0.9); });
  [[83, 79], [129, 133]].forEach(function (b) { line(g, [X(28), b[0], X(4), b[1]], css(kc('#050408')), 6); line(g, [X(28), b[0], X(4), b[1]], css(kc(KB.band)), 4); line(g, [X(27.4), b[0] - 1.4, X(5), b[1] - 1.4], css(kc(KB.edge), 0.35), 0.7); [25, 16, 7].forEach(function (x) { dot(g, X(x), b[0] + (b[1] - b[0]) * (28 - x) / 24, 1, css(kc('#5a5368'))); }); });
}
// 옷의 앞자락. gy 바닥 · back 이면 안쪽 자락(조금 더 넓고 더 까맣다)
function robe(g, gy, pa, back) {
  var w = back ? 7 : 0, L = 12 - w - pa * 3, R = 228 + w - pa * 3, i, D = back ? [[24, -2], [36, 2], [52, -7], [70, 1], [92, -5], [112, 3], [134, -6], [150, 2], [172, -7], [190, 3], [206, -4], [220, 1]] : [[22, -12], [31, 0], [40, -16], [57, -3], [66, -20], [79, 1], [97, -13], [108, -2], [121, -22], [136, 0], [149, -11], [160, -25], [173, -1], [188, -14], [199, 0], [211, -18]];
  g.moveTo(94, 118); g.bezierCurveTo(70, 112, 47 - w, 122, 38 - w, 152); g.bezierCurveTo(30 - w, 190, 34 - w, 258, L, gy - 5);
  D.forEach(function (d) { g.lineTo(d[0] - pa * 3, gy + d[1]); }); g.lineTo(R, gy - 5); g.bezierCurveTo(206 + w, 258, 210 + w, 190, 202 + w, 152); g.bezierCurveTo(193 + w, 122, 170, 112, 146, 118); g.quadraticCurveTo(120, 138, 94, 118); g.closePath();
}
var GHOSTS = [[121, 204, 16, 0.05, 0.36, 1], [82, 184, 10.6, -0.22, 0.2, 2], [88, 238, 13, 0.18, 0.24, 0], [151, 236, 11.4, -0.18, 0.2, 2], [60, 266, 13.6, 0.1, 0.17, 1], [122, 268, 10, -0.12, 0.13, 2], [156, 282, 14, 0.12, 0.17, 0], [92, 300, 11, -0.16, 0.1, 1]];
function palm(g, x, y, r, rot, a) {      // 천 안쪽에서 밀고 있는 손
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(r, r); g.lineCap = 'round'; var c = kc(KB.ghost); [[-0.5, -0.2, -0.95, -0.75], [-0.3, -0.5, -0.5, -1.25], [0, -0.55, 0, -1.4], [0.28, -0.5, 0.44, -1.3], [0.5, -0.1, 0.98, -0.42]].forEach(function (f) { var q = g.createLinearGradient(f[0], f[1], f[2], f[3]); q.addColorStop(0, css(c, a * 0.35)); q.addColorStop(1, css(c, a)); g.strokeStyle = q; g.lineWidth = 0.22; g.beginPath(); g.moveTo(f[0], f[1]); g.lineTo(f[2], f[3]); g.stroke(); });
  var p = g.createRadialGradient(0, 0, 0.05, 0, 0, 0.8); p.addColorStop(0, css(c, a * 0.5)); p.addColorStop(0.7, css(c, a * 0.5)); p.addColorStop(1, css(c, 0)); g.fillStyle = p; g.beginPath(); E(g, 0, 0, 0.8, 0.8); g.fill(); g.restore();
}
var PALMS = [[146, 206, 10, 0.34, 0.17], [52, 234, 10, -0.2, 0.12]];
function kingP(g, W, H, pose, open, o) {      // o 는 큰 그림(scene6)이 부를 때: st 투구의 모습 · fine 가까이 본 자국까지 · face 창 속 얼굴의 눈 크기(고리 속을 비워 뒤의 빛이 머리를 떼어 낸다)
  o = o || {};
  var gy = H - 8, cast = pose === 'cast', die = pose === 'die', hit = pose === 'hit', atk = pose === 'atk', pa = die ? 0 : pA(pose), i; if (die) open = true;
  if (die) { g.translate(120, gy); g.scale(1.04, 0.84); g.translate(-120, -gy); }      // 무릎을 꿇는다. 꺼진 고리는 놓지 않는다
  g.save(); g.translate(120, gy); g.rotate(pa * 0.035); g.translate(-120, -gy);
  // 등에 진 꺼진 고리 열
  if (!o.face) for (i = 0; i < 10; i++) { var q2 = ringAt(i); ringP(g, q2[0], q2[1], 20, '', -1, RINGK[i]); }
  for (i = 0; i < 10; i++) { var q = ringAt(i); ringP(g, q[0], q[1], 20, RING_C[i], cast ? 0.68 : open && !die ? 0.34 : 0, RINGK[i]); }
  dk(g, function (g) { robe(g, gy, pa, true); }, KB.clothD, { sd: 5, e: 1 });
  dk(g, function (g) { robe(g, gy, pa); }, KB.cloth, { sd: 11, e: 1.5, ea: 0.8 });
  g.save(); g.beginPath(); robe(g, gy, pa); g.clip();
  [[84, 150, 62, 220, 40, gy - 14], [100, 164, 102, 240, 66, gy - 18], [128, 176, 104, 250, 121, gy - 20], [146, 168, 140, 240, 160, gy - 22], [156, 150, 184, 240, 188, gy - 12], [56, 140, 48, 220, 31, gy - 6], [184, 140, 192, 220, 209, gy - 8]].forEach(function (l, i) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(kc(KB.fold)), i > 4 ? 4 : 5.5); curve(g, l[0] + 3.4, l[1], l[2] + 3.4, l[3], l[4] + 3.4, l[5], css(kc('#3a3348'), 0.55), 0.9); });      // 깊은 주름
  var gk = cast ? 1.8 : open ? 0.8 : 1; PALMS.forEach(function (f) { palm(g, f[0], f[1], f[2], f[3], f[4] * gk); }); GHOSTS.forEach(function (f) { ghost(g, f[0], f[1], f[2], f[3], f[4] * gk, f[5]); });
  var hz = g.createLinearGradient(0, gy - 70, 0, gy); hz.addColorStop(0, 'rgba(6,5,10,0)'); hz.addColorStop(1, 'rgba(6,5,10,.85)'); g.fillStyle = hz; g.fillRect(0, gy - 70, W, 74); g.restore();
  // 해진 틈 둘: 그 속에 우리 맹주와 같은 풀빛 갑옷
  [[[57, 148, 53, 156, 54.4, 162, 50, 172, 52, 180, 51, 188, 54, 199, 56, 187, 58.4, 179, 57, 172, 61, 163, 59, 157, 60, 151], [[46, 171, 64, 165]]], [[182, 288, 178, 296, 180, 301, 176, 312, 182, 307, 185, 297], [[174, 303, 188, 299]]]].forEach(function (t) { part(g, function (g) { poly(g, t[0]); }, kc(KB.armor), { sd: 5, hl: 0, ln: 2.4, lc: kc('#040308') }); g.save(); g.beginPath(); poly(g, t[0]); g.clip(); t[1].forEach(function (l) { line(g, [l[0], l[1] + 2, l[2], l[3] + 2], css(kc('#0b0910'), 0.8), 1.6); line(g, l, css(kc(KB.gold)), 2); }); g.restore(); });
  // 왼손: 시전할 때만 옷 밖으로 나온다. 까만 다섯 손가락
  if (cast) { dk(g, function (g) { g.moveTo(62, 208); g.quadraticCurveTo(30, 190, 30, 146); g.lineTo(48, 142); g.quadraticCurveTo(56, 166, 82, 176); g.closePath(); }, KB.cloth, { sd: 5 }); kingHand(g, 39, 142, -0.16, true); }
  g.save(); g.translate(120, KY); g.rotate(die ? 0.2 : atk ? 0.07 : hit ? -0.1 : open ? 0.06 : 0); g.scale(HS, HS); g.translate(-120, -150 + (die ? 8 : 0)); kingHead(g, { st: o.st || (open ? 'open' : 'closed'), fine: o.fine, face: o.face, hit: hit, atk: atk, cast: cast, shut: die || hit }); g.restore();
  // 높은 깃: 투구의 턱을 삼킨다
  dk(g, function (g) { g.moveTo(78, 126); g.quadraticCurveTo(86, 152, 120, 168); g.quadraticCurveTo(154, 152, 162, 126); g.quadraticCurveTo(172, 140, 168, 156); g.quadraticCurveTo(146, 176, 120, 182); g.quadraticCurveTo(94, 176, 72, 156); g.quadraticCurveTo(68, 140, 78, 126); g.closePath(); }, KB.clothD, { sd: 4, e: 1.1 });
  // 해진 금빛 띠 한 가닥: 투구 뒤에서 어깨로 늘어졌다
  dk(g, function (g) { g.moveTo(158, 128); g.quadraticCurveTo(170, 130, 171, 146); g.quadraticCurveTo(172, 160, 168, 174); g.lineTo(166.6, 168); g.lineTo(163.6, 172); g.quadraticCurveTo(167, 152, 165, 143); g.quadraticCurveTo(163, 135, 157, 134); g.closePath(); }, KB.gold, { sd: 4, e: 0.5, ec: '#d8b868', ea: 0.45, ln: 1.6 });
  // 칼 쥔 손: 서 있을 때는 땅에 짚은 칼 위에 얹어 둔다
  if (!die) { var rx = atk ? 182 : cast ? 196 : 194, ry = atk ? 200 : 214;
    g.save(); g.translate(rx, ry); g.rotate(atk ? -0.46 : 0.03); kingSword(g); g.restore();
    dk(g, function (g) { g.moveTo(178, 128); g.quadraticCurveTo(204, 136, rx + 13, ry - 24); g.lineTo(rx + 13, ry - 10); g.lineTo(rx + 5, ry - 15); g.lineTo(rx - 3, ry - 9); g.lineTo(rx - 11, ry - 13); g.quadraticCurveTo(rx - 14, ry + 14, rx - 24, ry + 26); g.quadraticCurveTo(rx - 24, ry + 8, rx - 32, ry - 6); g.quadraticCurveTo(164, 168, 178, 128); g.closePath(); }, KB.cloth, { sd: 7, e: 1.1, ea: 0.55 }); curve(g, 184, 146, rx - 14, ry - 40, rx - 20, ry - 6, css(kc(KB.fold)), 3.4);
    kingHand(g, rx, ry - 9, atk ? -0.3 : 0); }
  g.restore();
}
// 뒷모습 (서막에서 등 뒤로 내려다볼 때): 같은 옷, 같은 투구, 같은 고리. 이쪽에서는 고리 열이 맨 앞이다
function kingBackP(g, W, H) {
  var gy = H - 8, i, q; g.save(); g.translate(30, 210); g.rotate(0.05); kingSword(g); g.restore();
  for (i = 0; i < 10; i++) { q = ringAt(i); ringP(g, q[0], q[1], 20, '', -1, RINGK[i]); }
  dk(g, function (g) { robe(g, gy, 0, true); }, KB.clothD, { sd: 5, e: 1 }); dk(g, function (g) { robe(g, gy, 0); }, KB.cloth, { sd: 11, e: 1.5, ea: 0.8 });
  g.save(); g.beginPath(); robe(g, gy, 0); g.clip();
  [[88, 150, 62, 230, 40, gy - 14], [104, 158, 96, 240, 78, gy - 18], [122, 160, 126, 250, 121, gy - 20], [138, 158, 150, 240, 160, gy - 22], [154, 150, 182, 230, 199, gy - 12], [54, 140, 40, 220, 28, gy - 6], [186, 140, 200, 220, 214, gy - 8]].forEach(function (l, i) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(kc(KB.fold)), i > 4 ? 4 : 5.5); curve(g, l[0] + 3.4, l[1], l[2] + 3.4, l[3], l[4] + 3.4, l[5], css(kc('#3a3348'), 0.55), 0.9); });
  [[146, 206, 10, 0.2, 0.15], [66, 220, 10, -0.24, 0.13]].forEach(function (f) { palm(g, f[0], f[1], f[2], f[3], f[4]); }); [[110, 222, 15.4, -0.06, 0.3, 1], [168, 236, 12, 0.18, 0.2, 0], [78, 254, 12.4, 0.12, 0.2, 2], [138, 266, 13, -0.1, 0.18, 1], [186, 282, 11, 0.1, 0.12, 2], [102, 292, 11, -0.14, 0.12, 0]].forEach(function (f) { ghost(g, f[0], f[1], f[2], f[3], f[4], f[5]); });
  q = g.createLinearGradient(0, gy - 70, 0, gy); q.addColorStop(0, 'rgba(6,5,10,0)'); q.addColorStop(1, 'rgba(6,5,10,.85)'); g.fillStyle = q; g.fillRect(0, gy - 70, W, 74); g.restore();
  g.save(); g.translate(120, KY); g.scale(HS, HS); g.translate(-120, -150); kingHead(g, { st: 'back' }); g.restore();
  dk(g, function (g) { g.moveTo(66, 150); g.quadraticCurveTo(80, 126, 100, 131); g.quadraticCurveTo(120, 124, 140, 131); g.quadraticCurveTo(160, 126, 174, 150); g.lineTo(162, 158); g.lineTo(152, 153); g.lineTo(141, 162); g.lineTo(130, 155); g.lineTo(119, 164); g.lineTo(108, 156); g.lineTo(97, 162); g.lineTo(86, 153); g.lineTo(76, 158); g.closePath(); }, KB.clothD, { sd: 4, e: 1.1 });
  // 투구 뒤에서 매듭진 금빛 띠. 두 가닥 다 해졌다
  [[[112, 132, 104, 150, 105, 168, 98, 188, 103, 183, 105, 191, 111, 168, 111, 152, 118, 136]], [[122, 134, 128, 152, 126, 166, 130, 178, 126, 175, 123, 181, 120, 162, 120, 148, 117, 136]]].forEach(function (t) { dk(g, function (g) { poly(g, t[0]); }, KB.gold, { sd: 5, e: 0.5, ec: '#d8b868', ea: 0.4, ln: 1.6 }); });
  for (i = 0; i < 10; i++) { q = ringAt(i); ringP(g, q[0], q[1], 20, RING_C[i], 0, RINGK[i]); }
}
function kingEyes(pose) {      // 다 그린 몸에서 두 눈의 자리 (기울인 만큼 따라간다)
  function turn(q, a, y) { var x = q[0] - 120, d = q[1] - y; return [120 + x * Math.cos(a) - d * Math.sin(a), y + x * Math.sin(a) + d * Math.cos(a)]; }
  return KEYE.map(function (e) { return turn(turn([120 + (e[0] - 120) * HS, KY + (e[1] - 150) * HS], pose === 'atk' ? 0.07 : 0, KY), pose === 'atk' ? 0.035 : 0, 336); });
}
function kingGlow(g, W, H, pose, open) { var d = pose === 'die' ? 60 : 0; halo(g, 120, 160 + d * 0.8, 119, '#8d84b4', 0.42); halo(g, 120, 108 + d, 92, '#d8d0ee', pose === 'cast' ? 0.42 : 0.26); }      // 뒤에서 비치는 희미한 빛: 까만 덩어리를 까만 밤에서 떼어 낸다
function kingLite(g, W, H, pose, open) {
  var cast = pose === 'cast', gy = H - 8, i;
  [30, 66, 102, 138, 174, 210].forEach(function (x) { g.save(); g.translate(x, 331); g.scale(1, 0.44); halo(g, 0, 0, 29, '#07050c', 0.85); g.restore(); });      // 옷자락 끝은 바닥으로 번진다
  if (open || pose === 'die') { if (pose !== 'die') halo(g, 121, 116, 40, '#ffdca8', 0.12); else for (i = 0; i < 14; i++) dot(g, 150 + (i * i * 23 % 78), 328 - (i * 37 % 150) - i * 2, 0.8 + i % 3 * 0.6, css(kc('#b9b4c8'), 0.5)); return; }      // 칼은 재로 흩어졌다
  if (pose !== 'hit') { kingEyes(pose).forEach(function (e) { halo(g, e[0], e[1], cast || pose === 'atk' ? 16 : 13, '#cdc6ec', 0.55); }); }
  halo(g, 120, 108, cast ? 34 : 18, '#cfc0ff', cast ? 0.4 : 0.14);
  if (cast) for (i = 2; i < 10; i++) { var p = ringAt(i); halo(g, p[0], p[1], 18, RING_C[i], 0.18); }
  if (pose === 'atk') { [[[236, 150, 252, 262, 186, 330, 228, 252], '#0a0710', 0.88], [[237, 156, 249, 260, 190, 327, 238, 254], '#cfc8e6', 0.6]].forEach(function (q) { var c = q[0]; g.fillStyle = css(kc(q[1]), q[2]); g.beginPath(); g.moveTo(c[0], c[1]); g.quadraticCurveTo(c[2], c[3], c[4], c[5]); g.quadraticCurveTo(c[6], c[7], c[0], c[1]); g.fill(); });      // 칼이 지나간 자리: 어둠이 한 겹 갈라진다
    }
}
var KRIM = { rim: '#8f87b2', rw: 0.8, ra: 0.8 };      // 왕의 테는 네온이 아니라 머리카락만 한 회보라 한 줄
function kingB(open, veiled) { return { g: 'dusk', side: 14, up: 20, rim: KRIM.rim, rw: KRIM.rw, ra: KRIM.ra, draw: function (g, W, H, p) { kingP(g, W, H, p, open); }, glow: kingGlow, lite: function (g, W, H, p) { kingLite(g, W, H, p, open || p === 'die'); if (veiled && p !== 'die') veil(g); } }; }
BIG6.duskking = kingB(false);
// 서막의 왕: 해진 틈과 띠와 칼이 어둠에 가렸다. 눈만 보인다. 20화부터 또렷하다 (TREATMENT 9장)
function veil(g) { [[55, 172, 24], [167, 150, 24], [181, 300, 16], [194, 236, 26], [196, 266, 26], [196, 298, 28], [192, 326, 26]].forEach(function (q) { halo(g, q[0], q[1], q[2], '#0c0913', 1); halo(g, q[0], q[1], q[2] * 0.8, '#0c0913', 0.7); }); }
BIG6.duskking_veil = kingB(false, true);
BIG6.duskking_open = kingB(true);
// 창 속 얼굴(24 칸): 큰 그림의 가슴 위를 잘라 보인다
function bustOf(B, ox, oy, s, W, H) { function w(fn) { return fn && function (g, pose) { g.save(); g.scale(s, s); g.translate(-ox, -oy); fn(g, W || 240, H || 344, pose); g.restore(); }; } return { g: B.g, lw: 24, olw: 1.25, rim: B.rim, rw: B.rw, ra: B.ra, draw: w(B.draw), glow: w(B.glow), lite: w(B.lite) }; }
// 왕의 창 속 얼굴: 새끼손톱만 하게 줄어도 까만 머리와 두 눈이 남게, 뒤의 빛을 올리고 눈을 키운다
function kingFaceB(open, big) { var B = kingB(open); B.rim = '#a79fc8'; B.draw = function (g, W, H, p) { kingP(g, W, H, p, open, { face: big ? 3.4 : 5.4 }); }; B.glow = function (g) { halo(g, 120, 104, 104, '#a59bca', 0.8); halo(g, 120, 100, 70, '#d9d2ee', 0.5); };
  return B; }
MON6.b_dusk = bustOf(kingFaceB(false), 62, 46, 0.83); MON6.duskking_open = bustOf(kingFaceB(true), 62, 50, 0.83);
MON6.b_dusk.bust = bustOf(kingFaceB(false, 1), 60, 46, 0.8); MON6.duskking_open.bust = bustOf(kingFaceB(true, 1), 62, 52, 0.84);      // 말 상자의 동그란 얼굴은 더 또렷하게

// ═════════ ③ 별지기 꿈씨 가족은 mon6dream.js 에 따로 있다 ═════════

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

// ═════════ 굽기 ═════════
function cvs(w, h) { var c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; }
function sil(L, col) { var c = cvs(L.width, L.height), g = c.getContext('2d'); g.drawImage(L, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; }
// sp { g, draw, glow, lite, olw } · lw × lh 논리 크기 · X 논리 1 의 화소 수
function bake(sp, lw, lh, X, call, rim) {
  var u = X / 4, L = cvs(lw * X, lh * X), lg = L.getContext('2d'), out = cvs(lw * X, lh * X), g = out.getContext('2d'), i, a, G = G6[sp.g] || G6.dusk, r = (sp.olw || 1.35) * u, r2 = r + (sp.rw || 1.4) * u, n = X > 9 ? 40 : 10;      // 크게 구울 때는 윤곽을 더 촘촘히 찍는다 (이야기 창)
  function run(fn, q) { if (!fn) return; q.save(); q.scale(u, u); call(fn, q); q.restore(); }
  lg.lineJoin = 'round'; run(sp.draw, lg);
  run(sp.glow, g);
  if (G.rim2) { g.globalAlpha = 0.9; g.drawImage(sil(L, G.rim2), -r2 * 1.5, 0); g.drawImage(sil(L, G.rim), r2 * 1.5, 0); g.globalAlpha = 1; }
  var R = sil(L, sp.rim || G.rim); if (sp.ra) { var R0 = cvs(L.width, L.height), rg0 = R0.getContext('2d'); } for (i = 0; i < n; i++) { a = i / n * PI2; (rg0 || g).drawImage(R, Math.cos(a) * r2, Math.sin(a) * r2); } if (rg0) { g.globalAlpha = sp.ra; g.drawImage(R0, 0, 0); g.globalAlpha = 1; }      // sp.rim · rw · ra: 무리의 테 대신 제 테를 두르는 그림 (어스름의 왕)
  var K = sil(L, '#0f0c16'), M = cvs(L.width, L.height), mg = M.getContext('2d'); for (i = 0; i < n; i++) { a = i / n * PI2; mg.drawImage(K, Math.cos(a) * r, Math.sin(a) * r); }
  g.drawImage(M, 0, 0); g.drawImage(L, 0, 0);
  if (rim === 'e' || rim === 'd') {      // 어두운 땅 · 붉은 땅의 왼쪽 위 테 빛 (art.js finish 와 같은 약속)
    var H = sil(L, rim === 'e' ? '#f4e2d6' : '#dfe9f8'), hg = H.getContext('2d'); hg.globalCompositeOperation = 'destination-out'; hg.drawImage(L, r * 0.8, r * 1.1); g.globalAlpha = 0.5; g.drawImage(H, 0, 0); g.globalAlpha = 1;
  }
  run(sp.lite, g);
  out.body = L; out.mask = M; return out;      // mask: 윤곽까지 찬 모양. 흰 번쩍임과 격노 테는 이것을 물들여 다시 굽지 않는다
}
function flipped(c) { var o = cvs(c.width, c.height), g = o.getContext('2d'); g.translate(o.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return o; }
function split(n) { var j = n.indexOf('~'); return j > 0 ? [n.slice(0, j), n.slice(j + 1)] : [n, '']; }
var AC = {}, SIG = {}, stat = { n: 0, ms: 0 };
function sigOf(cv) { try { var W = cv.width, d = cv.getContext('2d').getImageData(0, 0, W, cv.height).data, h = 2166136261, n = d.length >> 2; for (var i = 0; i < n; i += 37) { var j = i << 2; h ^= d[j] | (d[j + 1] << 8) | (d[j + 2] << 16) | (d[j + 3] << 24); h = Math.imul(h, 16777619) >>> 0; } return W + ':' + h; } catch (e) { return null; } }
function small(name, o) {
  var q = split(name), sp = MON6[q[0]], pose = q[1] || o.pose || '', st = pose ? 0 : o.step || 0, key = q[0] + '|' + pose + '|' + st + '|' + (o.flip ? 1 : 0) + '|' + (o.tint || '') + '|' + (o.tint ? '' : o.rim || '') + '|' + (o.X || AX); if (key in AC) return AC[key];
  var lw = sp.lw || 16, X = o.X || AX, out;
  if (o.flip) out = flipped(small(name, { pose: o.pose, step: o.step, tint: o.tint, rim: o.rim, X: o.X }));
  else if (o.tint) out = sil(small(name, { pose: o.pose, step: o.step, X: o.X }).mask, o.tint);
  else { var t0 = performance.now(); out = bake(sp, lw, lw, X, function (fn, g) { fn(g, pose, st); }, o.rim); out.body = null; stat.n++; stat.ms += performance.now() - t0; }
  T.tag(out, lw);
  if (!o.tint && !pose && !st && !o.rim && X === AX) { out.monOf = { name: q[0], flip: !!o.flip, lw: lw }; var k = sigOf(out); if (k) SIG[k] = out.monOf; }
  return (AC[key] = out);
}
var artCanvas0 = DS.artCanvas, artSpec0 = DS.artSpec2, bustFor0 = DS.artBustFor, big0 = DS.bigCanvas, flush0 = DS.artFlush, bflush0 = DS.bigFlush, unit0 = DS.unitSprite;
DS.artCanvas = function (name, pal, o) {
  if (DS.ART !== 'new' || !MON6[split(String(name))[0]]) return artCanvas0.apply(this, arguments);
  o = o || {}; if (o.mask) return null; return small(name, o.bust ? { flip: o.flip, X: 9 } : o);
};
DS.artSpec2 = function (name) { var sp = MON6[split(String(name))[0]]; return sp ? { kind: 'mon6', lw: sp.lw || 16, draw: function (g, p, s, mask) { if (!mask) sp.draw(g, p, s); } } : artSpec0 ? artSpec0.apply(this, arguments) : null; };
DS.artBustFor = function (c) { var o0 = c && DS.ART === 'new' && (c.monOf || c.artSrc && c.artSrc.monOf), k = !o0 && c && c.width && DS.ART === 'new' && !(c.artSrc && c.artSrc.artOf) ? sigOf(c) : null, r = o0 || k && SIG[k]; return r ? { lw: r.lw, bust: bustPic(r) } : bustFor0 ? bustFor0(c) : null; };      // 창 속 얼굴은 두 배로 새로 구워 또렷하게
function bustPic(r) { var b = MON6[r.name].bust, n = r.name; if (b) { n = r.name + '_bust'; MON6[n] = b; } return small(n, { flip: r.flip, X: r.lw > 16 ? 8 : 12 }); }
DS.artFlush = function () { AC = {}; if (flush0) flush0(); };
// 큰 보스
var BC = {};
function big(k, fw, fh, o) {
  var sp = BIG6[k], key = k + '|' + (o.pose || '') + '|' + (o.flip ? 1 : 0) + '|' + (o.tint || '') + '|' + (o.X || AX); if (BC[key]) return BC[key];
  var side = sp.side || 6, up = sp.up || 16, lw = fw * 16 + side * 2, lh = fh * 16 + up + 2, X = o.X || AX, c;
  if (o.flip) { var b = big(k, fw, fh, { pose: o.pose, tint: o.tint, X: o.X }); c = flipped(b); c.pad = b.pad; }
  else if (o.tint) { var b0 = big(k, fw, fh, { pose: o.pose, X: o.X }); c = sil(b0.mask, o.tint); c.pad = b0.pad; }
  else { var t0 = performance.now(), call = function (fn, g) { fn(g, lw * 4, lh * 4, o.pose || ''); }; c = bake({ g: sp.g, draw: sp.draw, glow: sp.glow, lite: sp.lite, olw: 1.5, rw: sp.rw || 1.5, rim: sp.rim, ra: sp.ra }, lw, lh, X, call, ''); var L = c.body;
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
//   ALT: 화마다 다른 옷 (TREATMENT 9-2). 같은 열쇠가 어떤 화에서는 다른 무리로 보인다. at('darkPriest', [14, 15, 'mire'], { sprite, name }): 숫자는 화, 글자는 들판. 싸우는 법과 도감은 그대로
var ALT = {};
function at(k, scns, w) { (ALT[k] = ALT[k] || []).push({ s: scns, w: w }); }
function altOf(u) { var L = ALT[u.type], sc = DS.G && DS.G.scn, z = DS.G && DS.G.zone, id = sc ? sc.id : z && z.id, i; if (!L || id == null || u.alt6 || u.nmk) return; for (i = 0; i < L.length; i++) if (L[i].s.indexOf(id) >= 0 && MON6[L[i].w.sprite]) { u.alt6 = 1; if (L[i].w.name && u.name === (DS.ENEMIES[u.type] || {}).name) u.name = L[i].w.name; u.sprite = L[i].w.sprite; return; } }
DS.unitSprite = function (u) { if (u && u.side === 'enemy' && ALT[u.type]) altOf(u); var r = unit0.apply(this, arguments); return r && MON6[r[0]] && u && u.side === 'enemy' && dying(u) ? [r[0] + '~die', r[1]] : r; };
// 이야기 창에 크게 세울 그림: 배율을 바꿔 새로 굽는다 (작은 그림을 늘리지 않는다). px = 그림의 가로 화소
var BKC = {};
DS.mon6 = { G6: G6, MON6: MON6, BIG6: BIG6, DK: DK, kingOpen: null, stat: function () { return { canvases: stat.n, ms: Math.round(stat.ms) }; },
  art: function (name, px, o) { o = o || {}; if (BIG6[name] && o.full !== false && !(o.bust)) { var S = { duskking: [2, 4], duskking_open: [2, 4], duskking_veil: [2, 4] }[name] || (DS.BOSSES[name.replace(/_free$/, '')] || {}).sz || [1, 1], w = S[0] * 16 + BIG6[name].side * 2; return big(name, S[0], S[1], { pose: o.pose, flip: o.flip, X: (px || 480) / w }); } return MON6[name] ? small(name, { pose: o.pose, flip: o.flip, X: (px || 384) / (MON6[name].lw || 16) }) : null; },
  kingBack: function (px) {      // 왕의 뒷모습 한 장. px = 그림의 세로 화소 (32 씩 올려 굽는다)
    px = Math.min(1400, Math.max(96, Math.ceil(px / 32) * 32)); if (BKC[px]) return BKC[px]; var c = bake({ g: 'dusk', draw: kingBackP, glow: kingGlow, olw: 1.5, rw: KRIM.rw, rim: KRIM.rim, ra: KRIM.ra }, 60, 86, px / 86, function (fn, g) { fn(g, 240, 344, ''); }, ''); c.body = c.mask = null; return (BKC[px] = c); },
  kit: { halo: halo, shine: shine, star5: star5, upper: upper, handAt: handAt, pA: pA, duskCoat: duskCoat, duskHelm: duskHelm, duskEyes: duskEyes, duskArm: duskArm, duskBack: duskBack, duskBlade: duskBlade, duskFall: duskFall, duskGlow: duskGlow, duskLite: duskLite, crackL: crackL, ringP: ringP, bustOf: bustOf, shoulderDusk: shoulderDusk, KG: KG, RING_C: RING_C, king: { P: kingP, head: kingHead, face: kingFace, ringAt: ringAt, ring: ringP, eyes: kingEyes(), robe: robe, ghost: ghost, KB: KB, dk: dk } } };

// 이야기 무대의 큰 그림 (storypic.js 의 줄 표시 pic): pic:'mon_kkumdori' · 'mon_kkumdori_rage' · 'mon_kkumdori_clear' · 'mon_duskking' · 'mon_duskking_open' … 처음 부를 때 한 번 굽는다
var PICBG = { dusk: ['#3a2f66', '#0d0a1c'], echo: ['#1d4a52', '#0a1420'], knight: ['#5a4630', '#17100c'], lost: ['#23493c', '#0b1512'], star: ['#3a5a8c', '#0c1430'], starRed: ['#7a1226', '#12050c'] }, picC = {};
DS.PIC = DS.PIC || {};
function reg6(n) {
  if (/_bust$/.test(n)) return;
  if (MON6[n] && DS.SPR && !DS.SPR[n] && !(DS.BIG && DS.BIG[n])) DS.SPR[n] = DS.SPR.elder;      // 이야기 줄의 c 에 그림 이름을 바로 쓸 수 있게 (game.js speakerSpr)
  DS.PIC['mon_' + n] = DS.PIC['mon_' + n] || function () {
    if (picC[n]) return picC[n];
    var B = BIG6[n], c = DS.mon6.art(n, B ? 620 : 600), bg = PICBG[(B || MON6[n]).g] || PICBG.dusk, u; try { u = c.toDataURL('image/webp', 0.92); } catch (e) { u = c.toDataURL(); }
    return (picC[n] = '<div class="dr-pic" style="background:url(' + u + ') center ' + (B ? '16%/auto 62%' : '34%/88% auto') + ' no-repeat,radial-gradient(circle at 50% 36%,' + bg[0] + ',' + bg[1] + ' 74%)"></div>');
  };
}
// 다른 파일에서 그림을 더하는 문: DS.mon6.add('dusk_wolf', { g, draw, glow, lite }) · 큰 보스는 add('bargan', {…}, 1)
DS.mon6.add = function (n, sp, isBig) { (isBig ? BIG6 : MON6)[n] = sp; reg6(n); return sp; };
Object.keys(MON6).concat(Object.keys(BIG6)).forEach(reg6);
// ═════════ 입히기 ═════════
//   졸개 열쇠 → 새 그림 이름 (이름 · 설명도 여기서 함께 바꿀 수 있다). 픽셀 그림 모드와 옛 길을 위해 같은 이름의 옛 격자를 빌려 둔다
//   졸개와 여러 칸이 아닌 보스: wear(열쇠, { sprite: MON6 의 이름, old: 빌릴 옛 격자, name, info, title }) · 큰 보스는 BIG6 에 같은 열쇠로 넣기만 하면 입혀진다
//   화가마다 제 파일(mon6a.js …)에서 DS.mon6.add 로 더하고 DS.mon6.wear 를 부른다
function wear(k, w) {
  var E0 = DS.ENEMIES[k] || DS.BOSSES[k], q; if (!E0) return false;
  if (w.sprite) { q = MON6[w.sprite]; if (!q) return false; if (q.lw > 16 && DS.BIG) DS.BIG[w.sprite] = DS.BIG[w.sprite] || DS.BIG[w.old || E0.sprite] || DS.BIG.b_brute; else if (DS.SPR && !DS.SPR[w.sprite]) DS.SPR[w.sprite] = DS.SPR[w.old || E0.sprite] || DS.SPR.elder; E0.sprite = w.sprite; if (DS.BOSSES[k]) E0.pal = ''; }
  ['name', 'info', 'title'].forEach(function (f) { if (w[f]) E0[f] = w[f]; }); return true;
}
DS.mon6.wear = wear; DS.mon6.at = at;
DS.mon6.kit.b24 = b24;
// 보스 하나를 두 상태로 올린다: 어스름이 어깨에 앉은 싸움 모습(보라 테) · 걷힌 모습(금빛 테, 이름 뒤에 _free)
//   한 칸:  DS.mon6.boss('grok', { draw: function (g, pose, step, on) {…} })        64 단위 상자
//   큰 몸:  DS.mon6.boss('bargan', { side: 6, up: 28, bust: [왼쪽, 위, 배율], draw: function (g, W, H, pose, on) {…} })        칸 수는 DS.BOSSES 의 sz 에서 읽는다
//   on(x, y, 크기) 를 머리보다 먼저 부르면 거기에 어스름이 앉는다. 걷힌 모습과 쓰러질 때는 저절로 아무것도 그리지 않는다. on.is 로 물어 다른 곳(가면, 눈밑 …)도 가를 수 있다
//   그림 이름: 한 칸 b6_grok · b6_grok_free. 큰 몸은 싸움터가 BIG6.bargan 을 쓰고, 창 속 얼굴이 b6_bargan · b6_bargan_free, 이야기 무대가 mon_bargan · mon_bargan_free
DS.mon6.boss = function (k, o) {
  var B = DS.BOSSES[k], sz = B && B.sz, bigB = !!(sz && (sz[0] > 1 || sz[1] > 1)); if (!B) return false;
  [['', true], ['_free', false]].forEach(function (q) {
    var G = q[1] ? o.g || 'dusk' : 'free';
    function onOf(g, pose) { var f = function (x, y, s) { if (f.is) shoulderDusk(g, x, y, s, pose); }; f.is = q[1] && pose !== 'die'; return f; }
    if (bigB) {
      var W = (sz[0] * 16 + (o.side || 6) * 2) * 4, H = (sz[1] * 16 + (o.up || 16) + 2) * 4, w = function (fn) { return fn && function (g, W0, H0, pose) { fn(g, W0, H0, pose, onOf(g, pose)); }; }, sp = { g: G, side: o.side || 6, up: o.up || 16, draw: w(o.draw), glow: w(o.glow), lite: w(o.lite) }, b = o.bust || [0, 0, Math.min(96 / W, 96 / H)];
      DS.mon6.add(k + q[0], sp, 1); DS.mon6.add('b6_' + k + q[0], bustOf(sp, b[0], b[1], b[2], W, H));
    } else { var v = function (fn) { return fn && function (g, pose, step) { fn(g, pose, step, onOf(g, pose)); }; }; DS.mon6.add('b6_' + k + q[0], b24({ g: G, draw: v(o.draw), glow: v(o.glow), lite: v(o.lite) })); }
  });
  return wear(k, { sprite: 'b6_' + k, old: B.sprite });
};
wear('herald', { sprite: 'b_lord', old: 'b_herald' });
wear('goblin', { sprite: 'duskSoldier', old: 'goblin', name: '그늘 병사', info: '빛을 삼킨 그림자 병사. 떼로 몰려온다.' });
if (DS.spriteFlush) DS.spriteFlush();
})();
