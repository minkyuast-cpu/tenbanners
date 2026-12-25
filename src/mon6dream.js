// 따끄쎄이버 — 별지기 꿈씨 가족의 그림 (mon6.js 의 굽기를 쓴다). 이 파일 하나만 갈아 끼우면 가족의 모습이 통째로 바뀐다
//   주인의 결정: 「원래 디자인이랑 유사하게 하되 눈을 빨갛게 악마적으로」 · 「꿈씨패밀리 모습 제대로 참고해」. 대전 꿈씨 가족의 생김새를 보고 우리 붓으로 새로 그린 패러디다 (원본 그림은 싣지 않는다)
//   알아보게 하는 것: 몸보다 훨씬 큰 둥근 세모 머리 · 옆의 작은 귀 · 가운데로 모인 알약 눈 · 입 없음 · 정수리의 가는 줄 끝에 별
//   마음 다섯: (없음) 빨간 눈, 입 없이 고개만 갸웃 · _rage 없던 입이 찢어지고 별이 타고 그림자에 뿔 · _shut 처음 감은 눈과 눈물 (30화) · _clear 원래의 까만 눈 · _dim 저쪽 세계의 꺼진 별
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, mute = T.mute, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, rgb = T.rgb;
var el = HT.el, circ = HT.circ, K6 = N.kit, halo = K6.halo, shine = K6.shine, star5 = K6.star5, m = mute;

// K: a 몸 · A 짙은 곳 · h 머리 위의 밝은 빛 · c 볼 · st 별 · side 별이 휘는 쪽(-1 왼쪽 · 1 오른쪽 · 0 별 없음) · ear point 뾰족 · wing 날개 · cat 고양이 · droop 늘어진 · gap 눈 사이 · mouth beak 부리 · nose 코 · bow 리본 · ring 허리 고리 · palm 손바닥 별 · cs 볼의 별 · lash 속눈썹 · s 크기
var FAM = {
  kkumdori:  { a: '#f8bd6c', A: '#e0953f', h: '#fdebc2', c: '#f0762f', st: '#4a8ce0', side: -1, ear: 'point', gap: 3.5 },
  kkumsuni:  { a: '#f29aa8', A: '#d2707f', h: '#fbd3d8', c: '#d9485e', st: '#ffd84e', side: 1, ear: 'point', gap: 3.5, lash: 1, bow: '#a9c4ee' },
  kkumbit:   { a: '#ffe02e', A: '#e2b01a', h: '#fff69a', c: '#f0a02e', st: 0, side: 0, ear: 'wing', gap: 3.9, mouth: 'beak', belly: '#f2b53a', s: 0.86 },
  kkumgyeol: { a: '#b4a8e0', A: '#8878bc', h: '#d3e0f6', c: '#eebfe0', st: 0, side: 0, ear: 'cat', gap: 5.8, palm: '#e6e2ee', s: 0.88 },
  kkumnuri:  { a: '#c6d81e', A: '#94a80e', h: '#ecf06a', c: '#b08a10', st: 0, side: 0, ear: 'droop', gap: 3.4, ring: '#9fd0f6', palm: '#f4f6b0', s: 0.88 },
  kkumbyeol: { a: '#fbae1e', A: '#d8860e', h: '#ffd05a', c: '#f7901e', st: 0, side: 0, ear: 'long', gap: 3.8, mouth: 'beak', cs: '#ffd257', s: 0.8 },
  kkumdal:   { a: '#2cbcb8', A: '#128c8c', h: '#8edcd8', c: '#7fdcd8', st: 0, side: 0, ear: 'long', gap: 4, nose: 1, cs: '#b6ecea', lash: 1, s: 0.8 },
  kkumdong:  { a: '#8ed0f8', A: '#58a8e0', h: '#d2ebfc', c: '#f2b8cc', st: '#b6d62a', side: -1, ear: 'cat', gap: 6.2, mouth: 'beak', s: 0.88 }
};
function headPath(g) {      // 위는 둥글고 아래로 갈수록 옆으로 넓어지는 둥근 세모
  g.moveTo(32, 13); g.bezierCurveTo(43.5, 13, 51.4, 22.4, 52.8, 32); g.bezierCurveTo(54, 39.6, 45, 42.2, 32, 42.2); g.bezierCurveTo(19, 42.2, 10, 39.6, 11.2, 32); g.bezierCurveTo(12.6, 22.4, 20.5, 13, 32, 13); g.closePath();
}
function flip(g, fn) { g.save(); g.translate(64, 0); g.scale(-1, 1); fn(g); g.restore(); }
function make(K, mood) {
  var red = mood === 'grin' || mood === 'rage', rage = mood === 'rage', shut = mood === 'shut', dim = mood === 'dim';
  if (dim) { var D = {}, k; for (k in K) D[k] = K[k]; ['a', 'A', 'h', 'c', 'st', 'bow', 'ring', 'belly', 'palm', 'cs'].forEach(function (q) { if (D[q]) D[q] = mix(m(D[q]), [132, 138, 150], 0.74); }); K = D; }
  var S0 = 0.93 * (K.s || 1);
  function body(g, pose, step, fn) {      // 몸 전체의 자리: 말랑하게 눌리고 튄다
    var pa = K6.pA(pose), sq = pose === 'hit' || pose === 'die' ? 1.08 : pose === 'cast' ? 0.97 : step ? 1.03 : 1;
    g.save(); g.translate(32 + pa * 1.4, 59.6); g.scale(S0 * sq, S0 * (2 - sq)); g.rotate(pa * 0.06); g.translate(-32, -59.6); fn(); g.restore();
  }
  function head(g, pose, fn) {      // 빨간 눈일 때는 고개를 갸웃한다
    var a = pose === 'hit' ? -0.16 : pose === 'atk' ? 0.08 : pose === 'cast' ? 0 : rage ? 0.03 : red ? 0.13 : shut ? 0.07 : dim ? 0.1 : 0;
    g.save(); g.translate(32, 42); g.rotate(a); g.translate(-32, -42 + (pose === 'atk' && rage ? 1 : 0)); fn(); g.restore();
  }
  var ex = [32.4 - K.gap, 32.4 + K.gap], ey = 29.6, sc = rage ? '#ff2a30' : K.st;
  function ears(g, a) {
    if (K.ear === 'point') [0, 1].forEach(function (i) { function f(g) { part(g, function (g) { g.moveTo(14.4, 34); g.bezierCurveTo(9, 30, 6.4, 24, 8, 20.6); g.bezierCurveTo(11.6, 19.8, 16, 22, 18.6, 25); g.closePath(); }, a, { sd: 1, hl: 0.9 }); part(g, function (g) { g.moveTo(13.6, 30); g.quadraticCurveTo(9.8, 26.6, 10, 23.4); g.quadraticCurveTo(13.4, 23.6, 15.8, 26); g.closePath(); }, K.A, { flat: 1, ln: 0 }); } if (i) flip(g, f); else f(g); });
    else if (K.ear === 'wing') [0, 1].forEach(function (i) { function f(g) { part(g, function (g) { g.moveTo(17, 35); g.bezierCurveTo(8, 36.4, 0.4, 32, 0.6, i ? 22.4 : 27); g.bezierCurveTo(2, i ? 18 : 23.4, 12, i ? 19 : 22, 18.4, 24); g.closePath(); }, a, { sd: 2, hl: 1 }); } if (i) flip(g, f); else f(g); });
    else if (K.ear === 'cat') [0, 1].forEach(function (i) { function f(g) { part(g, function (g) { g.moveTo(13.6, 25); g.bezierCurveTo(14, 15, 17.6, 8.6, 21, 7.8); g.bezierCurveTo(24.4, 9.4, 26, 14, 25.6, 18); g.closePath(); }, lt(a, 0.12), { sd: 1.8, hl: 1 }); } if (i) flip(g, f); else f(g); });
    else if (K.ear === 'droop') [0, 1].forEach(function (i) { function f(g) { part(g, function (g) { g.moveTo(16, 22); g.bezierCurveTo(8, 21, 3.6, 26, 5.4, 33.4); g.bezierCurveTo(9.6, 35, 14, 32.6, 15.6, 29.6); g.closePath(); }, a, { sd: 1.8, hl: 1 }); } if (i) flip(g, f); else f(g); });
  }
  function longEars(g, a) { [0, 1].forEach(function (i) { function f(g) { part(g, function (g) { g.moveTo(17, 18); g.bezierCurveTo(9, 22, 5.6, 34, 7.4, 42); g.bezierCurveTo(8.6, 46.4, 14.6, 46.4, 16, 41); g.bezierCurveTo(17, 34, 17.6, 26, 21, 19); g.closePath(); }, lt(a, 0.06), { sd: 2, hl: 0.9 }); } if (i) flip(g, f); else f(g); }); }
  function wire(g, col) {      // 정수리에서 둥글게 휘는 가는 검은 줄. 몸 층에 그리면 윤곽이 둘러져 굵어지므로 뒤 층(glow)에 그린다
    if (!K.side || !sc) return; var s = K.side; function p() { g.beginPath(); g.moveTo(32 - s * 0.6, 15); g.bezierCurveTo(32 + s * 0.4, 3, 32 + s * 6.4, 1.6, 32 + s * 13.4, 7); g.stroke(); }
    g.lineCap = 'round'; g.lineWidth = 3.6; g.strokeStyle = col; p(); g.lineWidth = 1.7; g.strokeStyle = '#17121a'; p();
  }
  function star(g) {
    if (!K.side || !sc) return; var s = K.side, sx = 32 + s * 16.4, sy = 9.4;
    part(g, function (g) { star5(g, sx, sy, rage ? 7 : 6.2, s * 0.2); }, sc, { sd: 1, hl: 1, ln: 0.9 });
    if (rage) { part(g, function (g) { star5(g, sx, sy, 3.6, s * 0.2); }, '#ffd94a', { flat: 1, ln: 0 }); }
  }
  function soft(g, f, open, col, o) { o.ln = 0; part(g, f, col, o); g.beginPath(); open(g); g.lineWidth = 1.05; g.lineCap = 'round'; g.strokeStyle = css(ink(typeof col === 'string' ? m(col) : col)); g.stroke(); }      // 몸에 붙는 자리에는 선을 긋지 않는다 (말랑해 보이게)
  function arm(g, up, a) {      // 왼팔: 볼 옆으로 들어 흔든다(엄지 하나) · 내린 팔은 짧은 물방울꼴
    if (up) { soft(g, function (g) { g.moveTo(26, 45.4); g.bezierCurveTo(18, 47.6, 9.4, 44.6, 9.6, 38.6); g.bezierCurveTo(10, 35, 13, 34.4, 14.4, 36); g.bezierCurveTo(15, 33.6, 17.6, 34.4, 17.2, 37); g.bezierCurveTo(18, 40, 21.6, 41.4, 26, 41.2); g.closePath(); }, function (g) { g.moveTo(24.6, 45.7); g.bezierCurveTo(17.6, 47.4, 9.4, 44.6, 9.6, 38.6); g.bezierCurveTo(10, 35, 13, 34.4, 14.4, 36); g.bezierCurveTo(15, 33.6, 17.6, 34.4, 17.2, 37); g.bezierCurveTo(18, 40, 20, 41, 22, 41.3); }, a, { sd: 0, hl: 0 }); if (K.palm) part(g, function (g) { star5(g, 13.2, 39.6, 2.1, 0.1); }, K.palm, { flat: 1, ln: 0 }); }
    else soft(g, function (g) { g.moveTo(26, 42); g.bezierCurveTo(19, 43.6, 14.6, 48.4, 15.6, 52); g.bezierCurveTo(17.4, 55, 22.4, 53.6, 26, 50); g.closePath(); }, function (g) { g.moveTo(22.6, 43); g.bezierCurveTo(18, 44.8, 14.6, 48.6, 15.6, 52); g.bezierCurveTo(17.4, 55, 21.4, 53.8, 23.4, 51.4); }, a, { sd: 0, hl: 0 });
  }
  function eyes(g, pose) {
    ex.forEach(function (x, i) {
      var s = i ? 1 : -1;
      if (pose === 'die') { line(g, [x - 1.8, ey - 2, x + 1.8, ey + 2], '#241a20', 1.3); line(g, [x + 1.8, ey - 2, x - 1.8, ey + 2], '#241a20', 1.3); return; }
      if (shut) { curve(g, x - 2.6, ey, x, ey + 3.6, x + 2.6, ey, '#2a1c20', 1.5); if (K.lash) { line(g, [x + s * 2.4, ey + 0.4, x + s * 4, ey + 1.6], '#2a1c20', 1); } return; }
      if (red) {
        x += rage ? s * 0.9 : s * 0.3; var w = rage ? 2.75 : 2.6, h = rage ? 5.6 : 5.4; if (pose === 'hit') h *= 0.55;
        g.save(); g.translate(x, ey); if (rage) g.rotate(s * 0.13);
        g.beginPath(); RR(g, -w - 0.9, -h - 0.9, w * 2 + 1.8, h * 2 + 1.8, w + 0.9); g.fillStyle = '#30040c'; g.fill();
        g.beginPath(); RR(g, -w, -h, w * 2, h * 2, w); g.fillStyle = '#ff1228'; g.fill(); g.save(); g.clip(); g.beginPath(); E(g, 0, h * 0.5, w, h * 0.7); g.fillStyle = '#ff5a30'; g.fill(); g.restore();
        g.beginPath(); E(g, 0, 0, rage ? 0.7 : 1.05, h * 0.82); g.fillStyle = '#22000a'; g.fill(); dot(g, -w * 0.35, -h * 0.62, 0.8, '#fff2ee');
        g.restore();
        if (rage) line(g, [x + s * 4.4, ey - 7.4, x - s * 2.6, ey - 4.6], '#30040c', 1.9);
      } else {
        var h2 = pose === 'hit' ? 1.2 : 4.1; g.beginPath(); RR(g, x - 1.55, ey - h2, 3.1, h2 * 2, 1.55); g.fillStyle = dim ? '#4c505c' : '#1e161a'; g.fill(); if (h2 > 2 && !dim) dot(g, x + 0.1, ey - 2.5, 0.8, '#ffffff');
      }
      if (K.lash) { var lx = red ? 3 : 1.4, lc = red ? '#30040c' : '#1e161a'; curve(g, x + s * lx, ey - 2.6, x + s * (lx + 1), ey - 2.8, x + s * (lx + 1.9), ey - 3.9, lc, 0.75); curve(g, x + s * lx, ey - 1.2, x + s * (lx + 1), ey - 1.2, x + s * (lx + 1.7), ey - 1.9, lc, 0.6); }
    });
    if (shut) { part(g, function (g) { g.moveTo(ex[0] - 1.4, ey + 3.4); g.quadraticCurveTo(ex[0] - 3.6, ey + 7.4, ex[0] - 1.4, ey + 7.8); g.quadraticCurveTo(ex[0] + 0.8, ey + 7.4, ex[0] - 1.4, ey + 3.4); g.closePath(); }, '#8fd8ff', { sd: 0.5, hl: 0.5, ln: 0.6 }); }
  }
  function mouth(g, pose) {
    if (rage && pose !== 'die') {      // 없던 입이 얼굴을 가로질러 찢어진다
      part(g, function (g) { g.moveTo(14.6, 33.4); g.quadraticCurveTo(23, 37.6, 32.4, 37.4); g.quadraticCurveTo(42, 37.6, 50, 33); g.quadraticCurveTo(45, 41.6, 32.4, 41.8); g.quadraticCurveTo(19.4, 41.8, 14.6, 33.4); g.closePath(); }, '#3a0410', { sd: 0, hl: 0, ln: 1.1 });
      part(g, function (g) { poly(g, [17.4, 35, 19.4, 38.2, 21.2, 36.3, 23.4, 39.6, 25.6, 37.1, 28, 40.2, 30.2, 37.5, 32.4, 40.6, 34.6, 37.5, 36.8, 40.2, 39.2, 37.1, 41.4, 39.4, 43.6, 36.2, 45.4, 38, 47.4, 34.7, 40, 37, 32.4, 37.3, 24.6, 37]); }, '#fff4e2', { flat: 1, ln: 0.5 });
      return;
    }
    if (K.mouth === 'beak') { part(g, el(32.4, ey + 2.4, 1.7, 2.3), '#f2a01e', { sd: 0.4, hl: 0, ln: 0.8 }); g.beginPath(); E(g, 32.4, ey + 2.4, 0.6, 1.3); g.fillStyle = '#2a1a10'; g.fill(); }
    if (K.nose) { part(g, el(32.4, ey + 3, 2.4, 1.7), '#ffffff', { sd: 0.4, hl: 0, ln: 0.7 }); dot(g, 32.4, ey + 2.8, 0.9, '#1e161a'); }
  }
  function draw(g, pose, step) {
    var a = m(K.a), up = pose !== 'hit' && pose !== 'die' && !shut && !dim;
    body(g, pose, step, function () {
      [0, 1].forEach(function (i) { var L = step === i + 1 ? 2 : 0; function f(g) { part(g, function (g) { g.moveTo(31.6, 52); g.lineTo(31.6, 58 - L); g.quadraticCurveTo(31.6, 59.4 - L, 30, 59.4 - L); g.lineTo(20.4, 59.4 - L); g.bezierCurveTo(16.8, 59 - L, 18.8, 54.6, 25, 52.4); g.closePath(); }, a, { sd: 1.4, hl: 0.8 }); } if (i) flip(g, f); else f(g); });
      if (K.ring) { g.beginPath(); g.ellipse(32, 48.6, 16, 4.4, 0.12, Math.PI, PI2); g.lineWidth = 4.2; g.strokeStyle = css(ink(m(K.ring))); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = css(sh1(m(K.ring))); g.stroke(); }
      flip(g, function (g) { if (pose === 'cast') arm(g, true, a); else if (pose === 'atk') { g.save(); g.translate(24, 45); g.rotate(1.1); g.translate(-24, -45); arm(g, false, a); g.restore(); } else arm(g, false, a); });
      part(g, function (g) { g.moveTo(25.4, 39); g.bezierCurveTo(21.6, 45, 21.6, 52, 25.4, 55.2); g.quadraticCurveTo(32, 57, 38.6, 55.2); g.bezierCurveTo(42.4, 52, 42.4, 45, 38.6, 39); g.closePath(); }, a, { sd: 2.4, hl: 0, ln: 0 }); [-1, 1].forEach(function (s) { if (s < 0 && up) return; curve(g, 32 + s * 8.6, 50.6, 32 + s * 8, 53.6, 32 + s * 6.4, 55, css(ink(a)), 1.05); });
      if (K.belly) part(g, function (g) { star5(g, 32, 48.8, 3.6, 0.1); }, K.belly, { flat: 1, ln: 0 });
      if (K.ring) { g.beginPath(); g.ellipse(32, 48.6, 16, 4.4, 0.12, 0, Math.PI); g.lineWidth = 4.2; g.strokeStyle = css(ink(m(K.ring))); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = css(m(K.ring)); g.stroke(); }
      head(g, pose, function () {
        star(g); ears(g, a);
        part(g, headPath, a, { sd: 4, hl: 1.2, ln: 1.2 });
        g.save(); g.beginPath(); headPath(g); g.clip();
        halo(g, 29, 18, 17, K.h, 0.85);      // 이마의 밝은 빛
        if (K.cs) [[19.6, 36], [45.2, 36]].forEach(function (p) { part(g, function (g) { star5(g, p[0], p[1], 3, 0.1); }, K.cs, { flat: 1, ln: 0 }); });
        else [[20.6, 35.6], [44.4, 35.6]].forEach(function (p) { g.save(); g.translate(p[0], p[1]); g.scale(1.25, 1); halo(g, 0, 0, 6.6, K.c, dim ? 0.5 : 0.95); g.restore(); });
        if (rage) { halo(g, 32.4, 30, 17, '#ff2a20', 0.5); }
        g.restore();
        if (K.ear === 'long') longEars(g, a);
        if (K.bow) { var b = m(K.bow); [[-1, 0], [1, 1]].forEach(function (q) { part(g, function (g) { var s = q[0]; g.moveTo(20.6, 16.6); g.bezierCurveTo(20.6 + s * 4, 9.4 - s * 1.6, 20.6 + s * 9, 8 - s * 2.4, 20.6 + s * 11.4, 11 - s * 3); g.bezierCurveTo(20.6 + s * 12.4, 15 - s * 2.4, 20.6 + s * 11.6, 20 - s * 3, 20.6 + s * 9.6, 22 - s * 3.2); g.bezierCurveTo(20.6 + s * 6, 21.6 - s * 1.6, 20.6 + s * 3, 19, 20.6, 16.6); g.closePath(); }, b, { sd: 1.8, hl: 1 }); }); part(g, el(20.6, 16.4, 3, 3.6, -0.3), lt(b, 0.2), { sd: 1, hl: 0.8 }); }
        mouth(g, pose); eyes(g, pose);
      });
      arm(g, up, a);
    });
  }
  function shadow(g) {      // 물듦: 등 뒤로 자란 뿔 달린 그림자
    var q = g.createLinearGradient(0, 62, 0, 0); q.addColorStop(0, 'rgba(60,2,18,0)'); q.addColorStop(0.3, 'rgba(84,4,24,.92)'); q.addColorStop(1, 'rgba(150,12,34,.92)'); g.fillStyle = q; g.beginPath();
    g.moveTo(3, 62); g.bezierCurveTo(-1, 44, 2, 30, 6.6, 22); g.bezierCurveTo(1.4, 16, 1, 7, 4, 0.8); g.bezierCurveTo(6, 8, 12, 12, 19, 12.4); g.lineTo(45, 12.4); g.bezierCurveTo(52, 12, 58, 8, 60, 0.8); g.bezierCurveTo(63, 7, 62.6, 16, 57.4, 22); g.bezierCurveTo(62, 30, 65, 44, 61, 62); g.closePath(); g.fill();
  }
  return { g: red ? 'starRed' : 'star', draw: draw,
    glow: function (g, pose) { if (rage) { shadow(g); halo(g, 32, 32, 32, '#ff2438', 0.4); } else if (red) halo(g, 32, 36, 29, '#ff2438', 0.34); else if (!dim) { halo(g, 32, 36, 30, '#fff0b8', 0.42); } if (!red && !dim && K.side) halo(g, 32 + K.side * 15.4, 13, 12, K.st, 0.55); body(g, pose, 0, function () { head(g, pose, function () { wire(g, red ? '#ff4a58' : '#8fd4ff'); }); }); },
    lite: function (g, pose) {
      if (pose === 'die' || dim) return;
      if (red) body(g, pose, 0, function () { head(g, pose, function () { ex.forEach(function (x, i) { halo(g, x, ey, rage ? 10 : 7, '#ff1c30', rage ? 0.5 : 0.42); if (rage) { var s = i ? 1 : -1; line(g, [x + s * 2, ey - 1, x + s * 17, ey - 6], 'rgba(255,60,60,.42)', 2.4); line(g, [x + s * 2, ey - 1, x + s * 17, ey - 6], 'rgba(255,220,210,.75)', 0.7); } }); if (rage && K.side) { halo(g, 32 + K.side * 16.4, 9.4, 13, '#ff4a18', 0.75); [[-5, -6, 1.4], [5.6, -5, 1.1], [0.6, -8.6, 1.2]].forEach(function (q) { dot(g, 32 + K.side * 16.4 + q[0], 9.4 + q[1], q[2], '#ffc24a'); }); }; }); });
      else { shine(g, 6.4, 18, 2.6, '#ffffff', 0.95); shine(g, 58, 16, 3.2, '#ffffff', 0.95); shine(g, 59, 42, 1.9, '#ffffff', 0.8); }
    } };
}
var PI2 = Math.PI * 2, MOOD = { '': 'grin', _rage: 'rage', _shut: 'shut', _clear: 'clear', _dim: 'dim' };
Object.keys(FAM).forEach(function (n) { for (var q in MOOD) N.add(n + q, make(FAM[n], MOOD[q])); });
N.add('b_kkumdori', N.kit.b24(N.MON6.kkumdori_rage));      // 15화 보스 (orbel · 물듦)
N.wear('orbel', { sprite: 'b_kkumdori', old: 'b_orbel', name: '별지기 꿈돌이' });
N.dream = { FAM: FAM, make: make };      // 파수꾼을 그릴 때도 이 몸을 쓴다: DS.mon6.dream.make({ … }, 'grin')
})();
