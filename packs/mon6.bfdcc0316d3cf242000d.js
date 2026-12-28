




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, HT = DS.artHumanTools; if (!T || !HT || typeof document === 'undefined') return;
var part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var circ = HT.circ, el = HT.el, cap = HT.cap, AX = DS.ART_X || 6, PI2 = 6.2832;
function m(c) { return mute(c); }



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


function pA(p) { return p === 'atk' ? 1 : p === 'hit' ? -1 : 0; }
function halo(g, x, y, r, col, a) { var c = T.rgb(col), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(c, a)); q.addColorStop(0.55, css(c, a * 0.45)); q.addColorStop(1, css(c, 0)); g.fillStyle = q; g.beginPath(); E(g, x, y, r, r); g.fill(); }      // 번지는 빛은 glow · lite 에서만 (몸 층에 넣으면 검은 윤곽이 둘러진다)
function shine(g, x, y, r, col, a) { g.save(); g.fillStyle = css(T.rgb(col), a == null ? 1 : a); g.beginPath(); for (var i = 0; i < 8; i++) { var q = i / 8 * PI2, k = i % 2 ? r * 0.28 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(q) * k, y - Math.cos(q) * k); } g.closePath(); g.fill(); g.restore(); }      // 네 갈래 별
function star5(g, x, y, r, rot) { for (var i = 0; i < 10; i++) { var q = i / 10 * PI2 + (rot || 0), k = i % 2 ? r * 0.52 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(q) * k, y - Math.cos(q) * k); } g.closePath(); }

function upper(g, pose, fn) { var a = pose === 'atk' ? 0.12 : pose === 'hit' ? -0.17 : pose === 'cast' ? -0.05 : 0; g.save(); g.translate(pose === 'hit' ? -1.6 : pose === 'atk' ? 1.2 : 0, 0); g.translate(31, 51); g.rotate(a); g.translate(-31, -51); fn(); g.restore(); }
function handAt(pose) { return pose === 'atk' ? [45, 41] : pose === 'cast' ? [43.5, 33] : pose === 'hit' ? [42, 45.5] : [44.5, 47.5]; }


var DK = { a: '#4d427a', A: '#2c2348', h: '#6a5ca2', e: '#a998ff', face: '#0d0917', eye: '#f1ebff', lit: '#ffc847', core: '#fff7d6', blade: '#8d86b8' };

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


function shoulderDusk(g, x, y, s, pose) {
  g.save(); g.translate(x, y); g.scale(s, s); var k = pose === 'atk' ? -2 : pose === 'hit' ? 3 : 0;
  part(g, function (g) { g.moveTo(-9, 5); g.quadraticCurveTo(-15, 0, -11 + k, -7); g.quadraticCurveTo(-9, -3, -6, -5); g.quadraticCurveTo(-8 + k, -13, -1 + k, -18); g.quadraticCurveTo(-1, -11, 3, -9); g.quadraticCurveTo(5 + k, -14, 10 + k, -14); g.quadraticCurveTo(7, -8, 11, -4); g.quadraticCurveTo(14, 2, 8, 5); g.quadraticCurveTo(0, 8, -9, 5); g.closePath(); }, DK.a, { sd: 2.4, hl: 1.2 });
  part(g, function (g) { poly(g, [-4.6, -3.4, -0.6, -1, -4, 0.6]); poly(g, [6.4, -3.4, 2.6, -1, 6, 0.6]); }, DK.eye, { flat: 1, ln: 0 }); g.restore();
}




var KG = { a: '#5d6b50', A: '#38422f', gold: '#d8b450', old: '#9a7c34', cape: '#2e2543', cape2: '#1c1630', door: '#3b3450', door2: '#262036', crack: '#b9a4ff', crackL: '#f3edff', steel: '#8b8fa8', roof: '#4c4870', roofL: '#6f6a98', skin2: '#f3cda6', skin: '#e9bd96', hair: '#3a2e26' };      // 다른 그림(문짝 병사 · 탑 속의 [이름])도 함께 쓰는 빛깔
var RING_C = ['#ffd257', '#ff9a5a', '#ff6b7a', '#ff86c8', '#c79bff', '#8fa8ff', '#6fd0ff', '#62e6c8', '#9be37a', '#f4f0e0'];
var KB = { cloth: '#16121f', clothD: '#0d0a14', fold: '#06050a', edge: '#6e6788', helm: '#0f0c17', door: '#1d1828', band: '#2b2536', iron: '#2f2a3b', ghost: '#a7a6bd', eye: '#f4efff', eyeG: '#b3a2e8', seam: '#e9dcff', armor: '#3f4a36', gold: '#6f5830', steel: '#2d2a38', steelL: '#a5a2b8', skin: '#d8ad8a', hair: '#2b221f', band2: '#c9a044' };
function kc(h) { return T.rgb(h); }

function dk(g, f, col, o) {
  o = o || {}; part(g, f, kc(col), { sd: o.sd == null ? 4 : o.sd, hl: 0, ln: o.ln == null ? 1.8 : o.ln, lc: kc('#040308') }); var w = o.e == null ? 1.1 : o.e; if (!w) return;
  g.save(); g.beginPath(); f(g); g.clip(); g.beginPath(); f(g); g.save(); g.translate(w * (o.ex == null ? 0.6 : o.ex), w); f(g); g.restore(); g.fillStyle = css(kc(o.ec || KB.edge), o.ea == null ? 0.7 : o.ea); g.fill('evenodd'); g.restore();
}

var RINGK = [[1, 0.94, 0.2], [1.08, 0.9, -0.3], [0.9, 0.96, 0.5], [1.1, 0.92, -0.1], [0.94, 0.95, 0.4], [1.12, 0.92, -0.2], [0.92, 0.97, 0.1], [1.08, 0.9, 0.3], [0.96, 0.94, -0.5], [1.04, 0.93, 0]];
function ringAt(i) { var a = (186 - i * 21.3) / 180 * Math.PI; return [120 + Math.cos(a) * 73, 126 - Math.sin(a) * 79]; }
function ringP(g, x, y, r, col, lit, k) {      // 꺼진 고리: 해가 다 먹힌 자리처럼 속까지 까맣다. 켜지면 제 빛깔의 가는 줄 하나
  k = k || [1, 1, 0]; r *= k[0]; function rr(q, w, c, a0, a1) { g.beginPath(); g.ellipse(x, y, q, q * k[1], k[2], a0 || 0, a1 || 6.2832); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  if (lit === -1) { g.beginPath(); g.ellipse(x, y, r + 2, (r + 2) * k[1], k[2], 0, 6.2832); g.fillStyle = css(kc('#0a0811')); g.fill(); return; }      // 고리 속의 어둠을 먼저 깐다
  rr(r, 7, css(kc('#040308'))); rr(r, 4.4, css(kc(KB.iron))); rr(r + 0.8, 1.4, css(kc('#453e55')), 3.3 - k[2], 5.5 - k[2]); rr(r + 1.7, 0.8, css(kc('#9a92b4'), 0.75), 3.7 - k[2], 4.9 - k[2]);
  if (lit) { rr(r, 1.7, css(m(col), lit)); rr(r, 0.6, css(kc('#fff8ea'), lit * 0.7)); }
}
function crackL(g, l, w) { line(g, l, css(m(KG.crack)), w || 2.4); line(g, l, css(m(KG.crackL)), (w || 2.4) * 0.4); }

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

  line(g, [120.1, 60, 120.1, 157], css(kc('#020103')), 3); if (!o.dead) { var k = o.cast ? 1 : o.hit ? 0.35 : 0.62, sg = g.createLinearGradient(0, 62, 0, 156); [[0, 0], [0.18, 0.5], [0.5, 1], [0.82, 0.55], [1, 0]].forEach(function (c) { sg.addColorStop(c[0], css(kc(KB.seam), c[1] * k)); }); g.beginPath(); g.moveTo(120.1, 62); g.lineTo(120.1, 156); g.lineWidth = o.cast ? 1.8 : 1.1; g.strokeStyle = sg; g.stroke(); }

  KEYE.forEach(function (e, i) { var r = o.fine ? 2.2 : o.face ? o.face : o.atk || o.cast ? 3.5 : 2.9; g.fillStyle = css(kc('#020103')); g.beginPath(); blob(g, i ? [e[0] - 7, e[1] - 1, e[0] - 4, e[1] - 6, e[0] + 3, e[1] - 6.4, e[0] + 7, e[1], e[0] + 4, e[1] + 6, e[0] - 3, e[1] + 7] : [e[0] - 7.4, e[1], e[0] - 3, e[1] - 6.6, e[0] + 4, e[1] - 5.4, e[0] + 7, e[1] + 1, e[0] + 2, e[1] + 7, e[0] - 4, e[1] + 5]); g.fill(); if (o.hit) { curve(g, e[0] - 4, e[1], e[0], e[1] + 2.6, e[0] + 4, e[1], css(kc(KB.eyeG), 0.75), 1.1); return; } dot(g, e[0], e[1], r, css(kc(KB.eyeG))); dot(g, e[0], e[1], r * 0.72, css(kc(KB.eye))); });
}
function kingBands(g, s, o) {      // 문짝의 널결과 쇠띠 (어두워서 가까이 봐야 보인다)
  var X = function (x) { return 120 + s * x; }; [[7.4, 65, 153], [14.4, 67, 150], [21.4, 71, 146]].forEach(function (l) { line(g, [X(l[0]), l[1], X(l[0]), l[2]], css(kc('#0a0810'), 0.8), 0.9); });
  [[83, 79], [129, 133]].forEach(function (b) { line(g, [X(28), b[0], X(4), b[1]], css(kc('#050408')), 6); line(g, [X(28), b[0], X(4), b[1]], css(kc(KB.band)), 4); line(g, [X(27.4), b[0] - 1.4, X(5), b[1] - 1.4], css(kc(KB.edge), 0.35), 0.7); [25, 16, 7].forEach(function (x) { dot(g, X(x), b[0] + (b[1] - b[0]) * (28 - x) / 24, 1, css(kc('#5a5368'))); }); });
}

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

  if (!o.face) for (i = 0; i < 10; i++) { var q2 = ringAt(i); ringP(g, q2[0], q2[1], 20, '', -1, RINGK[i]); }
  for (i = 0; i < 10; i++) { var q = ringAt(i); ringP(g, q[0], q[1], 20, RING_C[i], cast ? 0.68 : open && !die ? 0.34 : 0, RINGK[i]); }
  dk(g, function (g) { robe(g, gy, pa, true); }, KB.clothD, { sd: 5, e: 1 });
  dk(g, function (g) { robe(g, gy, pa); }, KB.cloth, { sd: 11, e: 1.5, ea: 0.8 });
  g.save(); g.beginPath(); robe(g, gy, pa); g.clip();
  [[84, 150, 62, 220, 40, gy - 14], [100, 164, 102, 240, 66, gy - 18], [128, 176, 104, 250, 121, gy - 20], [146, 168, 140, 240, 160, gy - 22], [156, 150, 184, 240, 188, gy - 12], [56, 140, 48, 220, 31, gy - 6], [184, 140, 192, 220, 209, gy - 8]].forEach(function (l, i) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(kc(KB.fold)), i > 4 ? 4 : 5.5); curve(g, l[0] + 3.4, l[1], l[2] + 3.4, l[3], l[4] + 3.4, l[5], css(kc('#3a3348'), 0.55), 0.9); });      // 깊은 주름
  var gk = cast ? 1.8 : open ? 0.8 : 1; PALMS.forEach(function (f) { palm(g, f[0], f[1], f[2], f[3], f[4] * gk); }); GHOSTS.forEach(function (f) { ghost(g, f[0], f[1], f[2], f[3], f[4] * gk, f[5]); });
  var hz = g.createLinearGradient(0, gy - 70, 0, gy); hz.addColorStop(0, 'rgba(6,5,10,0)'); hz.addColorStop(1, 'rgba(6,5,10,.85)'); g.fillStyle = hz; g.fillRect(0, gy - 70, W, 74); g.restore();

  [[[57, 148, 53, 156, 54.4, 162, 50, 172, 52, 180, 51, 188, 54, 199, 56, 187, 58.4, 179, 57, 172, 61, 163, 59, 157, 60, 151], [[46, 171, 64, 165]]], [[182, 288, 178, 296, 180, 301, 176, 312, 182, 307, 185, 297], [[174, 303, 188, 299]]]].forEach(function (t) { part(g, function (g) { poly(g, t[0]); }, kc(KB.armor), { sd: 5, hl: 0, ln: 2.4, lc: kc('#040308') }); g.save(); g.beginPath(); poly(g, t[0]); g.clip(); t[1].forEach(function (l) { line(g, [l[0], l[1] + 2, l[2], l[3] + 2], css(kc('#0b0910'), 0.8), 1.6); line(g, l, css(kc(KB.gold)), 2); }); g.restore(); });

  if (cast) { dk(g, function (g) { g.moveTo(62, 208); g.quadraticCurveTo(30, 190, 30, 146); g.lineTo(48, 142); g.quadraticCurveTo(56, 166, 82, 176); g.closePath(); }, KB.cloth, { sd: 5 }); kingHand(g, 39, 142, -0.16, true); }
  g.save(); g.translate(120, KY); g.rotate(die ? 0.2 : atk ? 0.07 : hit ? -0.1 : open ? 0.06 : 0); g.scale(HS, HS); g.translate(-120, -150 + (die ? 8 : 0)); kingHead(g, { st: o.st || (open ? 'open' : 'closed'), fine: o.fine, face: o.face, hit: hit, atk: atk, cast: cast, shut: die || hit }); g.restore();

  dk(g, function (g) { g.moveTo(78, 126); g.quadraticCurveTo(86, 152, 120, 168); g.quadraticCurveTo(154, 152, 162, 126); g.quadraticCurveTo(172, 140, 168, 156); g.quadraticCurveTo(146, 176, 120, 182); g.quadraticCurveTo(94, 176, 72, 156); g.quadraticCurveTo(68, 140, 78, 126); g.closePath(); }, KB.clothD, { sd: 4, e: 1.1 });

  dk(g, function (g) { g.moveTo(158, 128); g.quadraticCurveTo(170, 130, 171, 146); g.quadraticCurveTo(172, 160, 168, 174); g.lineTo(166.6, 168); g.lineTo(163.6, 172); g.quadraticCurveTo(167, 152, 165, 143); g.quadraticCurveTo(163, 135, 157, 134); g.closePath(); }, KB.gold, { sd: 4, e: 0.5, ec: '#d8b868', ea: 0.45, ln: 1.6 });

  if (!die) { var rx = atk ? 182 : cast ? 196 : 194, ry = atk ? 200 : 214;
    g.save(); g.translate(rx, ry); g.rotate(atk ? -0.46 : 0.03); kingSword(g); g.restore();
    dk(g, function (g) { g.moveTo(178, 128); g.quadraticCurveTo(204, 136, rx + 13, ry - 24); g.lineTo(rx + 13, ry - 10); g.lineTo(rx + 5, ry - 15); g.lineTo(rx - 3, ry - 9); g.lineTo(rx - 11, ry - 13); g.quadraticCurveTo(rx - 14, ry + 14, rx - 24, ry + 26); g.quadraticCurveTo(rx - 24, ry + 8, rx - 32, ry - 6); g.quadraticCurveTo(164, 168, 178, 128); g.closePath(); }, KB.cloth, { sd: 7, e: 1.1, ea: 0.55 }); curve(g, 184, 146, rx - 14, ry - 40, rx - 20, ry - 6, css(kc(KB.fold)), 3.4);
    kingHand(g, rx, ry - 9, atk ? -0.3 : 0); }
  g.restore();
}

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

function veil(g) { [[55, 172, 24], [167, 150, 24], [181, 300, 16], [194, 236, 26], [196, 266, 26], [196, 298, 28], [192, 326, 26]].forEach(function (q) { halo(g, q[0], q[1], q[2], '#0c0913', 1); halo(g, q[0], q[1], q[2] * 0.8, '#0c0913', 0.7); }); }
BIG6.duskking_veil = kingB(false, true);
BIG6.duskking_open = kingB(true);

function bustOf(B, ox, oy, s, W, H) { function w(fn) { return fn && function (g, pose) { g.save(); g.scale(s, s); g.translate(-ox, -oy); fn(g, W || 240, H || 344, pose); g.restore(); }; } return { g: B.g, lw: 24, olw: 1.25, rim: B.rim, rw: B.rw, ra: B.ra, draw: w(B.draw), glow: w(B.glow), lite: w(B.lite) }; }

function kingFaceB(open, big) { var B = kingB(open); B.rim = '#a79fc8'; B.draw = function (g, W, H, p) { kingP(g, W, H, p, open, { face: big ? 3.4 : 5.4 }); }; B.glow = function (g) { halo(g, 120, 104, 104, '#a59bca', 0.8); halo(g, 120, 100, 70, '#d9d2ee', 0.5); };
  return B; }
MON6.b_dusk = bustOf(kingFaceB(false), 62, 46, 0.83); MON6.duskking_open = bustOf(kingFaceB(true), 62, 50, 0.83);
MON6.b_dusk.bust = bustOf(kingFaceB(false, 1), 60, 46, 0.8); MON6.duskking_open.bust = bustOf(kingFaceB(true, 1), 62, 52, 0.84);      // 말 상자의 동그란 얼굴은 더 또렷하게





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

function b24(q) { function f(fn) { return fn && function (g, p, st) { g.save(); g.translate(48, 92.8); g.scale(1.4, 1.4); g.translate(-32, -61.5); fn(g, p, st); g.restore(); }; } return { g: q.g, lw: 24, olw: 1.25, draw: f(q.draw), glow: f(q.glow), lite: f(q.lite) }; }
if (LORDH) { MON6.b_lord = b24(lordP(false)); MON6.b_lord_free = b24(lordP(true)); }


function cvs(w, h) { var c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; }
function sil(L, col) { var c = cvs(L.width, L.height), g = c.getContext('2d'); g.drawImage(L, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; }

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

function kingOpen(u) { if (DS.mon6.kingOpen != null) return DS.mon6.kingOpen; var s = DS.G && DS.G.sim; return !!(u.faceOpen || u.enraged || (s && s.fin && s.fin.ph >= 4)); }
function dying(u) { var V = DS.G && DS.G.view, v = V && V.vu && u && u.id != null ? V.vu[u.id] : null; return !!(v && v.u === u && v.dying >= 0 && !v.flee); }
DS.bigCanvas = function (u, o) {
  var k = u && u.type; if (DS.ART !== 'new' || !BIG6[k]) return big0.apply(this, arguments);
  if (k === 'duskking') k = u.pro === 'king' ? 'duskking_veil' : kingOpen(u) ? 'duskking_open' : k; o = o || {};
  return big(k, u.fw || 1, u.fh || 1, dying(u) ? { pose: 'die', flip: o.flip, tint: o.tint } : o);
};
DS.bigFlush = function () { BC = {}; if (bflush0) bflush0(); };


var ALT = {};
function at(k, scns, w) { (ALT[k] = ALT[k] || []).push({ s: scns, w: w }); }
function altOf(u) { var L = ALT[u.type], sc = DS.G && DS.G.scn, z = DS.G && DS.G.zone, id = sc ? sc.id : z && z.id, i; if (!L || id == null || u.alt6 || u.nmk) return; for (i = 0; i < L.length; i++) if (L[i].s.indexOf(id) >= 0 && MON6[L[i].w.sprite]) { u.alt6 = 1; if (L[i].w.name && u.name === (DS.ENEMIES[u.type] || {}).name) u.name = L[i].w.name; u.sprite = L[i].w.sprite; return; } }
DS.unitSprite = function (u) { if (u && u.side === 'enemy' && ALT[u.type]) altOf(u); var r = unit0.apply(this, arguments); return r && MON6[r[0]] && u && u.side === 'enemy' && dying(u) ? [r[0] + '~die', r[1]] : r; };

var BKC = {};
DS.mon6 = { G6: G6, MON6: MON6, BIG6: BIG6, DK: DK, kingOpen: null, stat: function () { return { canvases: stat.n, ms: Math.round(stat.ms) }; },
  art: function (name, px, o) { o = o || {}; if (BIG6[name] && o.full !== false && !(o.bust)) { var S = { duskking: [2, 4], duskking_open: [2, 4], duskking_veil: [2, 4] }[name] || (DS.BOSSES[name.replace(/_free$/, '')] || {}).sz || [1, 1], w = S[0] * 16 + BIG6[name].side * 2; return big(name, S[0], S[1], { pose: o.pose, flip: o.flip, X: (px || 480) / w }); } return MON6[name] ? small(name, { pose: o.pose, flip: o.flip, X: (px || 384) / (MON6[name].lw || 16) }) : null; },
  kingBack: function (px) {      // 왕의 뒷모습 한 장. px = 그림의 세로 화소 (32 씩 올려 굽는다)
    px = Math.min(1400, Math.max(96, Math.ceil(px / 32) * 32)); if (BKC[px]) return BKC[px]; var c = bake({ g: 'dusk', draw: kingBackP, glow: kingGlow, olw: 1.5, rw: KRIM.rw, rim: KRIM.rim, ra: KRIM.ra }, 60, 86, px / 86, function (fn, g) { fn(g, 240, 344, ''); }, ''); c.body = c.mask = null; return (BKC[px] = c); },
  kit: { halo: halo, shine: shine, star5: star5, upper: upper, handAt: handAt, pA: pA, duskCoat: duskCoat, duskHelm: duskHelm, duskEyes: duskEyes, duskArm: duskArm, duskBack: duskBack, duskBlade: duskBlade, duskFall: duskFall, duskGlow: duskGlow, duskLite: duskLite, crackL: crackL, ringP: ringP, bustOf: bustOf, shoulderDusk: shoulderDusk, KG: KG, RING_C: RING_C, king: { P: kingP, head: kingHead, face: kingFace, ringAt: ringAt, ring: ringP, eyes: kingEyes(), robe: robe, ghost: ghost, KB: KB, dk: dk } } };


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

DS.mon6.add = function (n, sp, isBig) { (isBig ? BIG6 : MON6)[n] = sp; reg6(n); return sp; };
Object.keys(MON6).concat(Object.keys(BIG6)).forEach(reg6);




function wear(k, w) {
  var E0 = DS.ENEMIES[k] || DS.BOSSES[k], q; if (!E0) return false;
  if (w.sprite) { q = MON6[w.sprite]; if (!q) return false; if (q.lw > 16 && DS.BIG) DS.BIG[w.sprite] = DS.BIG[w.sprite] || DS.BIG[w.old || E0.sprite] || DS.BIG.b_brute; else if (DS.SPR && !DS.SPR[w.sprite]) DS.SPR[w.sprite] = DS.SPR[w.old || E0.sprite] || DS.SPR.elder; E0.sprite = w.sprite; if (DS.BOSSES[k]) E0.pal = ''; }
  ['name', 'info', 'title'].forEach(function (f) { if (w[f]) E0[f] = w[f]; }); return true;
}
DS.mon6.wear = wear; DS.mon6.at = at;
DS.mon6.kit.b24 = b24;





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





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, mute = T.mute, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, rgb = T.rgb;
var el = HT.el, circ = HT.circ, K6 = N.kit, halo = K6.halo, shine = K6.shine, star5 = K6.star5, m = mute;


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






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;
var D = N.DK, LIT = D.lit, CORE = D.core, FLAT = { flat: 1, ln: 0 };



var SV = {};
function sv(d) {
  if (SV[d]) return SV[d]; var ops = [];
  d.replace(/([MLQCZ])([^MLQCZ]*)/g, function (_, c, a) { var n = (a.match(/-?[\d.]+/g) || []).map(Number), k = { M: 2, L: 2, Q: 4, C: 6, Z: 0 }[c], i; if (!k) ops.push([c]); else for (i = 0; i < n.length; i += k) ops.push([c === 'M' && i ? 'L' : c, n.slice(i, i + k)]); });
  return (SV[d] = function (g) { ops.forEach(function (o) { var a = o[1]; if (o[0] === 'M') g.moveTo(a[0], a[1]); else if (o[0] === 'L') g.lineTo(a[0], a[1]); else if (o[0] === 'Q') g.quadraticCurveTo(a[0], a[1], a[2], a[3]); else if (o[0] === 'C') g.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]); else g.closePath(); }); });
}
function pt(g, d, col, o) { part(g, sv(d), col, o); }
function pen(g, d, col, w) { g.beginPath(); sv(d)(g); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = typeof col === 'string' ? css(m(col)) : css(col); g.stroke(); }
function wrap(g, x, y, a, sx, sy, fn) { g.save(); g.translate(x, y); if (a) g.rotate(a); g.scale(sx, sy == null ? sx : sy); fn(g); g.restore(); }
function tilt(g, x, y, a, fn) { g.save(); g.translate(x, y); g.rotate(a); g.translate(-x, -y); fn(); g.restore(); }
function squash(g, x, y, sx, sy, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); g.translate(-x, -y); fn(); g.restore(); }

function ember(g, x, y, s, col, core) { wrap(g, x, y, 0, s, s, function (g) { pt(g, 'M0 -8 Q5 -3 5 1 Q5 5.4 0 5.6 Q-5 5.4 -5 0.8 Q-4.6 -2 -2.4 -3.6 Q-1.4 -1.6 -0.4 -2.4 Q0.8 -4.6 0 -8 Z', col || LIT, { sd: 0.8, hl: 0.6, ln: 0.5 }); pt(g, 'M0.4 -2.4 Q2.8 0 2.6 2 Q2.2 4.2 0 4.2 Q-2.4 4.2 -2.4 1.8 Q-1 2 0.4 -2.4 Z', core || CORE, FLAT); }); }

function vfire(g, x, y, s, lean) { wrap(g, x, y, lean || 0, s, s, function (g) { pt(g, 'M1 -13 Q7 -7 6.6 -1 Q6 5 0 5 Q-6.4 4.6 -6.4 -1.4 Q-6 -5 -4 -7 Q-3.4 -4.4 -1.8 -4.6 Q-0.4 -8 1 -13 Z', '#8b63f2', { sd: 1.4, hl: 0.8, ln: 0.9 }); pt(g, 'M0.8 -5.6 Q3.4 -2 3 0.6 Q2.4 3.2 0 3.2 Q-3 3 -2.8 0 Q-1 0.4 0.8 -5.6 Z', '#e6d9ff', FLAT); }); }

function eyes(g, cx, cy, s, pose, col, sx) { wrap(g, cx, cy, 0, s * (sx || 1), s, function (g) { g.translate(-37.5, -26.4); K.duskEyes(g, col ? { eye: col } : D, pose); }); }
function eyeX(g, x, y, r) { line(g, [x - r, y - r, x + r, y + r], css(m(D.eye)), r * 0.62); line(g, [x - r, y + r, x + r, y - r], css(m(D.eye)), r * 0.62); }
function freed(g, x, y, r) { part(g, function (g) { K.star5(g, x == null ? 25 : x, y == null ? 26 : y, r || 6.6, 0.2); }, LIT, { sd: 1.2, hl: 1 }); }      // 풀려난 불빛
function glowOf(r, a, y) { return function (g, pose) { halo(g, 32, y || 38, r || 26, '#8a76ff', a || 0.32); }; }

function liteOf(x, y, r, a, more) { return function (g, pose) { if (pose === 'die') return K.duskLite(g, 'die'); halo(g, x + pA(pose) * 1.6, y, r * (pose === 'cast' ? 1.5 : 1), '#ffc23e', (a || 0.5) * (pose === 'cast' ? 1.25 : 1)); if (more) more(g, pose); }; }
function mob(k, sp) { sp.g = sp.g || 'dusk'; add('dusk_' + k, sp); wear(k, { sprite: 'dusk_' + k, old: DS.ENEMIES[k] && DS.ENEMIES[k].sprite }); }



mob('slime', { glow: glowOf(26, 0.34, 42), lite: liteOf(33, 47, 15, 0.55), draw: function (g, pose, step) {
  if (pose === 'die') { pt(g, 'M5 58 Q6 53 14 54 Q18 49 27 51 Q36 47 44 52 Q54 51 58 57 Q58 61 48 61 L14 61 Q5 61.4 5 58 Z', D.a, { sd: 2.4, hl: 1 }); part(g, el(45, 47.6, 2.6, 2.2), D.a, { sd: 0.8 }); eyeX(g, 25, 56, 1.8); eyeX(g, 36, 56, 1.8); return freed(g); }
  var q = pose === 'atk' ? [1.06, 0.95] : pose === 'hit' ? [1.1, 0.86] : pose === 'cast' ? [0.95, 1.06] : step === 1 ? [1.06, 0.92] : step === 2 ? [0.95, 1.04] : [1, 1], big = pose === 'atk' || pose === 'cast';
  squash(g, 32, 60, q[0], q[1], function () { tilt(g, 32, 60, pA(pose) * 0.09, function () {
    pt(g, 'M22 7 Q36 9 42 21 Q56 31 56 45 Q56 60 33 60.4 Q9 60 9 44.6 Q9.4 32 20.6 24 Q29 16.6 22 7 Z', D.a, { sd: 6.4, hl: 1.6, gl: function (g) { E(g, 18.6, 35, 2.6, 5, 0.6); } });
    if (big) { pt(g, 'M20 41 Q34 36 49 41 Q52 49 46 54.6 Q34 59.6 23 54.6 Q17 49 20 41 Z', D.face, { sd: 0, hl: 0 }); ember(g, 34, 50.4, 1.05); pt(g, 'M21.4 41 L25 46 L28 39.6 L32 44.4 L35.4 39.2 L39 44.4 L42 39.8 L45 45 L47.6 41 Q34 36.6 21.4 41 Z', D.eye, { sd: 0, hl: 0, ln: 0.7 }); }
    else { part(g, el(34, 48.4, 10.4, 8.4), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 34, 49, 1.05); }
    if (pose === 'hit') { eyeX(g, 27, 33, 2.6); eyeX(g, 42, 33, 2.6); } else { eyes(g, 36.4, 32 - (big ? 1.6 : 0), 1.16, pose); }
  }); });
} });

mob('bigSlime', { glow: glowOf(31, 0.36, 40), lite: function (g, pose) { if (pose === 'die') return K.duskLite(g, 'die'); var k = pose === 'cast' ? 1.4 : 1; halo(g, 19, 48, 13 * k, '#ffc23e', 0.55); halo(g, 46, 48, 13 * k, '#ffc23e', 0.55); }, draw: function (g, pose, step) {
  if (pose === 'die') { [[17, 0.62], [47, 0.62]].forEach(function (p, i) { wrap(g, p[0], 60, 0, i ? -p[1] : p[1], p[1], function (g) { pt(g, 'M-10 -30 Q4 -34 10 -22 Q22 -14 22 -4 Q22 0 0 0 Q-22 0 -22 -6 Q-21 -18 -11 -22 Q-5 -25 -10 -30 Z', D.a, { sd: 4, hl: 1.4, ln: 1.4 }); eyeX(g, -7, -11, 2.6); eyeX(g, 7, -11, 2.6); }); }); return freed(g); }
  var q = pose === 'atk' ? [1.03, 1] : pose === 'hit' ? [1.05, 0.88] : pose === 'cast' ? [0.97, 1.05] : step === 1 ? [1.03, 0.94] : step === 2 ? [0.97, 1.02] : [1, 1], sp = pose === 'cast' ? 2.4 : pose === 'atk' ? 1 : 0;
  squash(g, 32, 60, q[0], q[1], function () { tilt(g, 32, 60, pA(pose) * 0.06, function () {
    pt(g, 'M' + (9 - sp) + ' 9 Q20 7 25 17 Q30 24 32 34 Q34 23 39 16 Q45 8 ' + (57 + sp) + ' 5 Q50 13 51 20 Q60.4 30 60.4 44 Q60 60.4 32 60.4 Q4 60.4 3.6 45 Q3.6 32 11 24 Q15 17 ' + (9 - sp) + ' 9 Z', D.a, { sd: 6.4, hl: 1.7, gl: function (g) { E(g, 14.6, 22.6, 1.8, 4, 0.3); } });
    pen(g, 'M32 34 Q30.6 40 33 44 Q30.4 49 32.6 54', D.A, 2.2); pen(g, 'M29 29 Q32 31.4 35.4 28.6 M29.6 34 Q32 36 35 33.6', D.h, 1.3);      // 갈라지는 금과 아직 붙들고 있는 실
    part(g, el(18, 48.6, 8.8, 7.6), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); part(g, el(46.4, 48.6, 8.8, 7.6), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 18, 49.4, 0.92); ember(g, 46.4, 49.4, 0.92);
    if (pose === 'hit') [[13, 34], [23, 34], [41, 33], [52, 33]].forEach(function (p) { eyeX(g, p[0], p[1], 2.1); });
    else { wrap(g, 17.6, 33, 0, -0.86, 0.86, function (g) { g.translate(-37.5, -26.4); K.duskEyes(g, D, pose); }); eyes(g, 46.8, 32.4, 0.86, pose); }      // 두 얼굴이 등을 돌렸다
  }); });
} });

function wolfDie(g) { pt(g, 'M4 58 Q4 50 16 50 Q22 46 33 49 L38 48 L37 41 L43 45.6 L46 40 L49 47 Q57 49 61 55 Q62 60.6 52 60.6 L12 60.8 Q4 61 4 58 Z', D.a, { sd: 3, hl: 1.1 }); eyeX(g, 49, 52.6, 1.8); pen(g, 'M18 53 L18 58 M23 52 L23.4 58 M28 52.4 L28.6 58', D.A, 1.6); }
mob('wolf', { glow: glowOf(28, 0.3, 40), lite: liteOf(23, 43, 13, 0.55, function (g, p) { if (p === 'atk') { curve(g, 53, 14, 63, 28, 52, 43, css(rgb('#e9e0ff'), 0.85), 1.6); } }), draw: function (g, pose, step) {
  if (pose === 'die') { wolfDie(g); return freed(g); }
  if (pose === 'atk') g.translate(-3.4, -0.8);
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.34 : pa * 0.1;
  pt(g, 'M13 38 Q3 38 2.8 27 Q3 19 9.6 12 Q9 18 12 20 Q13 13 19 8 Q16.6 17 19.6 23 Q22 30 19 38 Z', D.h, { sd: 2.2, hl: 0.9 });      // 연기 꼬리
  function leg(x, up, c, k) { pt(g, 'M' + (x - 3.6) + ' 43 L' + (x - 2.4 - (k ? 2 : 0)) + ' ' + (51 - up) + ' L' + (x - 2.4) + ' ' + (57 - up) + ' L' + (x + 2.6) + ' ' + (57 - up) + ' L' + (x + 3.4) + ' 44 Z', c, { sd: 1.2, hl: 0.7 }); part(g, el(x + 1.4, 58.2 - up, 4.4, 2.2), c, { sd: 0.7, hl: 0.6 }); }
  leg(21.6, s1, sh1(m(D.A)), 1); leg(36, s2, sh1(m(D.A)));
  tilt(g, 18, 58, pa * 0.07 - (pose === 'cast' ? 0.06 : 0), function () {
    leg(12.6, s2, D.a, 1); leg(45, s1, D.a);
    pt(g, 'M7.6 40 Q7 30 19 30 Q34 26 47 32 Q51 43 43 48.6 Q36 44.6 28 49.4 Q9.6 52 7.6 40 Z', D.a, { sd: 3.4, hl: 1.1 });
    part(g, el(20.6, 39.8, 10.6, 8, 0.06), '#140c26', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 20.8, 40.8, 1.02); [13.4, 17.8, 23.6, 28].forEach(function (x, i) { pen(g, 'M' + (x + 0.6) + ' ' + (i % 3 ? 32 : 33.6) + ' Q' + (x - 2.4 + i * 1.4) + ' 40 ' + (x + 0.2) + ' ' + (i % 3 ? 47.6 : 46), D.h, 1.4); });      // 갈비뼈
    tilt(g, 40, 34, hd, function () {
      pt(g, 'M31 38 Q27 34 22.6 32.4 Q27 29.6 29 29 Q26.4 24 21.4 20.6 Q28.6 20.6 32 22.4 Q30.6 15 27 9.4 Q35 12 39 17 L50 30 Q50 42 42 45.4 Q35 45 31 38 Z', D.h, { sd: 2.6, hl: 1 });      // 연기 갈기
      pt(g, 'M36 25 L34.6 8 L42.6 15.6 Q46 14.4 48.6 15.6 L53.4 7.6 L54.6 20 Q56 23.6 60 26 Q62 28 61 31 Q57.6 33.6 52 34 Q48.6 40 41.4 37.6 Q35 34.6 36 25 Z', D.a, { sd: 2.8, hl: 1.1 });
      pt(g, 'M37.8 13.6 L38.2 21.6 L41.4 17.8 Z', D.face, FLAT);
      if (pose === 'atk' || pose === 'cast') { pt(g, 'M46 33 Q53 32.4 60.2 31 Q57.4 41 50 41.6 Q45 40 46 33 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M47.6 33 L49.6 37 L51.6 32.8 L54 36 L56 32.2 L58 35 L59.8 31.2 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
      else { pen(g, 'M46 34 Q52 34.4 58.4 32.4', D.face, 1.4); pt(g, 'M49.6 33.4 L51 37.2 L52.8 33.6 Z M55.2 32.8 L56.4 36 L57.8 32.6 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
      dot(g, 60, 27.2, 1.5, D.face); eyes(g, 47.6, 24.8, 0.76, pose);
    });
  });
} });

function gat(g, x, y, s) { wrap(g, x, y, 0, s, s, function (g) {
  part(g, el(0, 0, 27, 5.4), D.A, { sd: 1.4, hl: 1.1 }); g.beginPath(); E(g, 0, -0.4, 20, 3.4); g.lineWidth = 0.7; g.strokeStyle = css(m(D.h)); g.stroke(); pt(g, 'M-8.4 -1 L-7 -15.6 Q0 -18 7 -15.6 L8.4 -1 Q0 2.6 -8.4 -1 Z', D.a, { sd: 2.6, hl: 1.1 }); pt(g, 'M-8.4 -4 Q0 -0.4 8.4 -4 L8.4 -1 Q0 2.6 -8.4 -1 Z', D.e, { sd: 0.8, hl: 0 });
  pt(g, 'M-7 -6 Q-19 -7 -25 -16 Q-19 -15.6 -18 -17.6 Q-11 -17 -6 -9.6 Z', D.e, { sd: 1.6, hl: 0.8 }); pen(g, 'M-7 -7.4 Q-14 -10 -20 -14', D.A, 0.8); }); }
function moonBow(g, draw) {      // 손이 (0,0). 초승달이 앞으로 휜다
  pen(g, draw ? 'M-5 -20 L-13 0 L-5 20' : 'M-5 -20 L-5 20', '#efe9ff', 1);
  pt(g, 'M-6 -23 Q11 -15 11 0 Q11 15 -6 23 Q3.4 12 3.4 0 Q3.4 -12 -6 -23 Z', '#cbbfff', { sd: 2, hl: 1.1 }); part(g, function (g) { RR(g, 3, -4.6, 7, 9.2, 2); }, D.A, { sd: 0.8 });
  if (draw) { part(g, cap(-13, 0, 14, 0, 0.8), D.A, { sd: 0.3, hl: 0, ln: 0.6 }); ember(g, 17, 0, 0.62); }
}
mob('gobArcher', { glow: K.duskGlow, lite: function (g, p) { K.duskLite(g, p); if (p === 'atk' || p === 'cast') halo(g, 58, 36, 10, '#ffd257', 0.6); }, draw: function (g, pose, step) {
  if (pose === 'die') { pt(g, 'M8 60 Q14 52 26 51 Q40 50 50 55 Q57 58 57 61 L10 61 Z', D.a, { sd: 2.4 }); tilt(g, 40, 50, 0.34, function () { gat(g, 40, 50, 0.84); }); return freed(g); }
  g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -61.2); var aim = pose === 'atk' || pose === 'cast', h = pose === 'cast' ? [46, 34] : pose === 'atk' ? [46, 39] : pose === 'hit' ? [43, 44] : [47.4, 45.4];
  upper(g, pose, function () { if (!aim) K.duskBack(g, pose); });
  K.duskCoat(g, pose, step, { long: 1, k: { a: '#453a72', A: D.A, e: D.e, lit: LIT, core: CORE } });
  upper(g, pose, function () {
    part(g, circ(32, 28, 11.8), D.face, { sd: 0, hl: 0 }); eyes(g, 37.4, 28.4, 0.98, pose);
    pen(g, 'M21 24 Q22 36 28 40', D.e, 1); [[21.4, 28], [22.6, 32.6], [25, 36.8]].forEach(function (p) { dot(g, p[0], p[1], 1.5, css(m('#cbbfff'))); });      // 갓끈 구슬
    gat(g, 32, 19.8, 0.96);
    if (aim) { part(g, cap(24, 41, 33, h[1] + 1, 2.4), sh1(m(D.a)), { sd: 0.9 }); }
    wrap(g, h[0], h[1], pose === 'cast' ? -0.5 : pose === 'hit' ? -0.4 : pose === 'atk' ? -0.1 : 0.12, 0.8, 0.8, function (g) { moonBow(g, aim); });
    part(g, cap(41, 40.6, h[0] + 3, h[1], 2.5), D.a, { sd: 1.1, hl: 0.8 }); part(g, el(40.4, 39.6, 4.4, 3.5, 0.2), D.h, { sd: 1.4, hl: 0.9 }); part(g, circ(h[0] + 3.6, h[1], 2.5), D.A, { sd: 0.6, hl: 0.7 });
  });
} });

mob('gobShaman', { glow: glowOf(30, 0.32, 38), lite: liteOf(33, 41, 17, 0.5, function (g, p) { if (p === 'atk' || p === 'cast') [21, 25].forEach(function (r, i) { g.beginPath(); g.arc(33, 41, r, -0.7, 0.7); g.moveTo(33 - r * 0.76, 41 - r * 0.64); g.arc(33, 41, r, 3.84, 2.44, true); g.lineWidth = 1.6 - i * 0.5; g.strokeStyle = css(rgb('#fff0b8'), 0.9 - i * 0.3); g.stroke(); }); }), draw: function (g, pose, step) {
  function drum(g) { part(g, circ(0, 0, 18.6), '#6b2f57', { sd: 3.4, hl: 1.4 }); part(g, circ(-0.6, -0.4, 14), '#d9cdf2', { sd: 2.4, hl: 0.8 }); for (var i = 0; i < 14; i++) dot(g, Math.cos(i / 14 * 6.283) * 16.3, Math.sin(i / 14 * 6.283) * 16.3, 1.05, css(m(LIT)));
    pen(g, 'M-8 3 Q-9 -8 1 -8.6 Q9 -8 8 0.6 Q6.6 7 0 6 Q-4.6 4.6 -3.4 -0.6 Q-1.6 -4 2.4 -2.4', '#a898d0', 1.8); }      // 가죽에 번진 연기 무늬
  function mallet(g, a) { g.rotate(a); part(g, cap(0, 2, 0, -11, 1.1), '#8a6a50', { sd: 0.5 }); part(g, el(0, -13, 4, 3.6), LIT, { sd: 1.2, hl: 0.8 }); }
  if (pose === 'die') { pt(g, 'M4 60 Q8 53 20 53 Q32 52 40 57 L40 61 L6 61 Z', D.a, { sd: 2 }); wrap(g, 40, 46, 0.4, 0.8, 0.8, drum); eyeX(g, 14, 57, 1.8); eyeX(g, 21.6, 57, 1.8); return freed(g, 22, 22); }
  var pa = pA(pose), up = pose === 'cast', s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0;
  [[24, s1], [41, s2]].forEach(function (L, i) { part(g, el(L[0], 58.6 - L[1], 5.6, 2.6), D.A, { sd: 0.8, hl: 0.8 }); });
  tilt(g, 32, 58, pa * 0.08, function () {
    part(g, cap(18, 34, up ? 9 : 9, up ? 21 : 27, 2.6), D.a, { sd: 1 }); wrap(g, up ? 8.6 : 8.8, up ? 19 : 25, 0, 1, 1, function (g) { mallet(g, up ? 0.3 : -0.3); }); part(g, circ(up ? 8.6 : 8.8, up ? 19.6 : 25.6, 2.8), D.A, { sd: 0.7, hl: 0.7 });
    pt(g, 'M14 34 Q10 21 17.6 13 L14.4 2.8 Q22 5 26.4 9 Q32 7 38.6 9 Q43.6 4.6 50.6 3.6 L47.6 14 Q54 22 50 35 Z', D.a, { sd: 3, hl: 1.2 });      // 귀 달린 두건
    pt(g, 'M19.6 20 Q32 11.6 46.4 20 L46 32 L20 32 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 34.6, 21, 1.04, pose);
    wrap(g, 33 + pa, 42.6, 0, 0.93, 0.93, drum);
    var hx = pose === 'atk' ? 48 : up ? 55.4 : 55, hy = pose === 'atk' ? 31 : up ? 20 : 28; part(g, cap(49, 34, hx, hy, 2.7), D.a, { sd: 1.1, hl: 0.8 }); wrap(g, hx, hy, 0, 1, 1, function (g) { mallet(g, pose === 'atk' ? -2.2 : up ? -0.36 : 0.24); }); part(g, circ(hx, hy, 2.9), D.A, { sd: 0.7, hl: 0.7 });
  });
} });


mob('gobRider', { glow: glowOf(29, 0.3, 40), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 55, p === 'atk' ? 21 : 17, p === 'cast' ? 11 : 9, '#ffc23e', 0.6); }, draw: function (g, pose, step) {
  function lamp(g) { pen(g, 'M0 -7 L0 -4', D.A, 1); part(g, circ(0, 0.6, 4.6), D.A, { sd: 0.6 }); dot(g, 0, 0.6, 3.2, css(m(LIT))); dot(g, -0.2, 0.9, 1.8, css(m(CORE))); pen(g, 'M-1.4 -2.4 L-1.4 3.6 M1.6 -2.4 L1.6 3.6', D.A, 0.7); }
  if (pose === 'die') { pt(g, 'M5 60 Q4 52 16 52 Q24 48 36 51 Q38 44 44 42 L45 46 Q53 48 60 55 Q60 60.6 50 60.6 L10 61 Z', D.a, { sd: 2.6 }); eyeX(g, 48.6, 52, 1.7); pt(g, 'M14 53 Q13 43 23 42 Q31 44 30 52 Q22 55 14 53 Z', D.h, { sd: 1.6 }); return freed(g); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, rear = pose === 'cast' ? -0.2 : pa * 0.08;
  tilt(g, 22, 56, rear, function () {
    pt(g, 'M12 38 Q3 39 3 50 Q7 47 8 49 Q7 55 11 58 Q10 48 17 44 Z', D.h, { sd: 1.6, hl: 0.8 });
    [[17, k], [24, -k], [40, k], [47, -k]].forEach(function (L, i) { var x = L[0], q = L[1]; pt(g, 'M' + (x - 4) + ' 43 Q' + (x - 3) + ' 50 ' + (x - 6 + q) + ' 54 Q' + (x - 9 + q) + ' 57 ' + (x - 6 + q) + ' 60 Q' + (x - 4 + q) + ' 57 ' + (x - 1 + q) + ' 58.6 Q' + (x + 2 + q) + ' 60.4 ' + (x + 5 + q) + ' 57 Q' + (x + 2) + ' 56 ' + (x + 4) + ' 43 Z', i % 3 ? D.A : D.h, { sd: 1.4, hl: 0.8 }); });      // 다리는 연기로 풀린다
    pt(g, 'M10 40 Q9 32 20 32 L40 31 Q49 33 50 41 Q48 48 38 47.4 L20 48 Q10.6 48 10 40 Z', D.a, { sd: 3.2, hl: 1.1 });
    pt(g, 'M36 40 Q35 27 38 19 L37.6 11 L42.6 15.4 Q48 16 51 21 L59.6 29.6 Q61 34 57 36 Q52 36.6 48.6 32.6 Q48 40 47 44 Z', D.a, { sd: 2.6, hl: 1.1 });
    pt(g, 'M41 14 Q33 14 27 9.6 Q28.6 15 31 17 Q26 18 22.6 16.6 Q26 22 30.6 23.6 Q28 26 25 26.6 Q31 31 37.6 30 Q38 21 41 14 Z', D.h, { sd: 1.8, hl: 0.8 });      // 갈기
    pt(g, 'M45.4 23.6 L51 25.6 L46.8 27.8 Z', D.eye, FLAT); dot(g, 57.4, 32, 0.9, D.face); pen(g, 'M41.6 29.6 Q47 31 53 24.6 M43 30.6 L30 37', D.e, 1);

    part(g, cap(27, 39, 31, 46, 2.8), D.A, { sd: 0.8 }); part(g, el(32.6, 47, 3.8, 2), D.A, { sd: 0.5 });
    pt(g, 'M17 40 Q17 28 25 27 Q33 28 34 40 Q26 43 17 40 Z', '#5a4d8e', { sd: 2, hl: 0.9 });
    pen(g, 'M25 34 Q32 6 57 ' + (pose === 'atk' ? 14 : 10), D.A, 2.6); pen(g, 'M25 34 Q32 6 57 ' + (pose === 'atk' ? 14 : 10), '#8a6a50', 1.4);
    pt(g, 'M12 27 Q10 15 19 11 Q18 5 10.6 3.4 Q23 1 29 9 Q36 14 34.6 25 Q24 31.6 12 27 Z', D.h, { sd: 2.6, hl: 1.1 });      // 뾰족 두건
    pt(g, 'M17.6 24.6 Q17.6 14.6 26.4 14 Q34 16 33.4 25 Q25 29 17.6 24.6 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 26.6, 20.6, 0.72, pose);
    part(g, cap(28, 31, 30.6, 29.6, 2), D.a, { sd: 0.7 });
  });
  wrap(g, 57, pose === 'atk' ? 20.4 : pose === 'cast' ? 13 : 16.6, pose === 'hit' ? 0.4 : 0, 1, 1, lamp);
} });

mob('darkMage', { glow: K.duskGlow, lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var y = p === 'cast' ? 41 : p === 'atk' ? 40 : 45, x = p === 'cast' ? 33 : p === 'atk' ? 52 : 37; halo(g, x, y, p === 'cast' ? 22 : 17, '#ffb23e', 0.62); }, draw: function (g, pose, step) {
  function hat(g) { pt(g, 'M12 24 Q13 12 24 7.6 Q30 2.6 40 3.4 Q50 4.6 54 13 Q48 10 44 12 Q50 17 50.6 26 Q31 17.6 12 24 Z', D.h, { sd: 3.2, hl: 1.2 }); pt(g, 'M10.4 25.4 Q31 14.6 52 26 Q53.4 28.6 51 30 Q31 20 12 29.4 Q9.6 28 10.4 25.4 Z', D.A, { sd: 0.9, hl: 0.9 }); [[21, 14.4], [27, 10.6], [34, 9]].forEach(function (p) { dot(g, p[0], p[1], 1.1, css(m(D.e))); }); dot(g, 54, 14, 2.2, css(m(LIT))); }
  if (pose === 'die') { pt(g, 'M4 60 Q10 52 22 52 Q34 49 46 53 Q58 55 60 61 L6 61 Z', D.a, { sd: 2.4 }); wrap(g, 40, 50, 0.3, 0.8, 0.8, function (g) { g.translate(-31, -24); hat(g); }); return freed(g); }
  if (pose === 'hit') g.translate(0, -1.6);
  var up = pose === 'cast', pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
  upper(g, pose, function () {
    pt(g, 'M22 36 Q31 33 40 36 Q45 48 48 57 L44 60.4 L39 57.4 L33 60.8 L27 57.4 L21 60.6 L15 57 Q19 46 22 36 Z', D.A, { sd: 3, hl: 1 });
    pt(g, 'M28 38 L36 38 L38 58 L33 60 L26.6 57.6 Z', '#5a2f6a', { sd: 1.6, hl: 0 }); [43, 49, 55].forEach(function (y) { dot(g, 32, y, 1, css(m(LIT))); });
    pt(g, up ? 'M24 36 Q14 34 12 22 L18.6 19 Q22 25 28 34 Q30 44 24 47 Q14 47 9 55 Q7 44 14 38 Z' : 'M25 35 Q12 38 5.6 58.6 Q9 58 11.6 60.4 Q16 57 19.6 60 Q22 52 31 48.4 L30 41 Z', D.a, { sd: 3, hl: 1.1 });      // 뒤 소매
  });
  upper(g, pose, function () {
    part(g, circ(32, 28, 12.6), D.face, { sd: 0, hl: 0 }); eyes(g, 36.4, 31, 1.02, pose); g.translate(0, -1.4); hat(g);
  });
  upper(g, pose, function () {
    if (up) { ember(g, 33, 45, 2, '#ffb23e'); pt(g, 'M39 36 Q51 36 56 27 L50 22 Q45 28 37 34 Q38 41 43 43 Q52 45 58 55 Q60 44 51 38 Z', D.a, { sd: 3, hl: 1.1 }); [[14.4, 21, -1], [51.6, 25, 1]].forEach(function (h) { [-2, 0, 2].forEach(function (q) { part(g, cap(h[0] + q, h[1], h[0] + q * 1.6 - h[2] * 1.4, h[1] + 5.6, 1), D.e, { sd: 0.3, hl: 0, ln: 0.7 }); }); }); }      // 훔친 불을 크게 키운다
    else { var fx = pa > 0 ? 7 : 0, fy = pa > 0 ? -5 : 0; pt(g, 'M39 35 Q52 38 58.4 58.6 Q55 58 52.4 60.4 Q48 57 44.4 60 Q43 53 ' + (38 + fx) + ' ' + (49 + fy) + ' L' + (40 + fx * 0.6) + ' ' + (41 + fy * 0.6) + ' Z', D.a, { sd: 3, hl: 1.1 });
      ember(g, 36 + fx * 1.6, 45 + fy, 1.24, '#ffb23e'); [[28.4 + fx * 1.2, 45.6 + fy, 1], [44 + fx * 1.7, 45.6 + fy, -1]].forEach(function (h) { [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0], h[1] + q * 0.7, h[0] + h[2] * 4, h[1] + q * 1.6, 1.05), D.e, { sd: 0.3, hl: 0, ln: 0.7 }); }); }); }
  });
} });

mob('leech', { glow: glowOf(27, 0.3, 42), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var k = p === 'cast' || p === 'atk' ? 1.4 : 1; [[42, 23, 9], [24, 33, 9], [14, 50, 8]].forEach(function (q, i) { halo(g, q[0], q[1], q[2] * k, '#ffc23e', 0.5 - i * 0.08); }); }, draw: function (g, pose, step) {
  function seg(x, y, r, lit, a) { part(g, el(x, y, r, r * 0.92, a || 0), D.a, { sd: r * 0.32, hl: 1.1 }); if (lit) { part(g, el(x, y, r * 0.52, r * 0.46), LIT, { sd: 0.8, hl: 0, ln: 0.7 }); dot(g, x - 0.3, y + 0.2, r * 0.26, css(m(CORE))); } }
  if (pose === 'die') { [[10, 56, 5], [18, 54.6, 6.4], [28, 54, 7.4], [39, 53.6, 8]].forEach(function (q) { seg(q[0], q[1], q[2]); }); part(g, el(50.6, 54, 7.4, 7), D.h, { sd: 2, hl: 1 }); eyeX(g, 51, 53, 2); return freed(g); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, w = pose === 'cast' ? 1.08 : 1, dx = pa * 2.4, dy = pose === 'cast' ? -2 : pa > 0 ? 3 : 0;
  pt(g, 'M4 56 Q1.6 51 5.6 48 Q9 51 11 55 Z', D.h, { sd: 0.8 });
  [[12, 54, 6, 0], [15, 49 + k * 0.4, 7.6, 1], [18, 41, 8.6 * w, 0], [24, 33 + k * 0.5, 9.6 * w, 1], [32.6, 27 + dy * 0.4, 10.2 * w, 0]].forEach(function (q) { seg(q[0] + dx * (1 - q[1] / 60), q[1], q[2], q[3]); });
  tilt(g, 40, 25, pa * 0.12 + (pose === 'cast' ? -0.2 : 0), function () { g.translate(dx, dy);
    part(g, el(43, 24, 13.4, 12.6), D.h, { sd: 3.8, hl: 1.3 });
    part(g, el(50, 27.6, 8.6, 9.2, 0.1), '#7a3560', { sd: 1.4, hl: 0.8 }); part(g, el(50.6, 27.8, 6, 6.6, 0.1), D.face, { sd: 0, hl: 0 });
    for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + 0.3, c = Math.cos(a), s = Math.sin(a); pt(g, 'M' + (50.6 + c * 6.2 - s * 1.7).toFixed(2) + ' ' + (27.8 + s * 6.8 + c * 1.7).toFixed(2) + ' L' + (50.6 + c * 2.8).toFixed(2) + ' ' + (27.8 + s * 3).toFixed(2) + ' L' + (50.6 + c * 6.2 + s * 1.7).toFixed(2) + ' ' + (27.8 + s * 6.8 - c * 1.7).toFixed(2) + ' Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }      // 둥근 입의 이빨
    pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', '#7a4a10', 4.2); pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', LIT, 2.8); pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', CORE, 1.1);
    if (pose === 'hit') { eyeX(g, 34, 20, 2.4); eyeX(g, 42.6, 17, 2); } else { eyes(g, 38.6, 20, 0.86, pose); }
  });
} });

mob('imp', { glow: glowOf(27, 0.32, 34), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 32, 42, 11, '#ffc23e', 0.5); if (p === 'atk' || p === 'cast') halo(g, 52, 37, p === 'cast' ? 14 : 11, '#a47bff', 0.7); }, draw: function (g, pose, step) {
  function wing(s, up) { wrap(g, 32, 33, 0, s, 1, function (g) { g.rotate(up); pt(g, 'M12 0 Q18 -13 30 -14 Q28 -9 30.6 -4 Q26 -4 25.4 1 Q21.6 0 20.4 5 Q16.6 3 13 6 Z', D.h, { sd: 2, hl: 1 }); pen(g, 'M14 0 Q20 -9 28.6 -12.6 M15 1 L25 0 M15 2.4 L20 4', D.A, 1); }); }
  if (pose === 'die') { pt(g, 'M3 60 Q6 52 16 54 Q21 45 33 46 Q45 46 48 54 Q58 52 61 60 Q50 57.6 46 61 L18 61 Q14 57.6 3 60 Z', D.a, { sd: 2.8 }); pt(g, 'M22 48 Q12 46 11 37 Q21 38 28 46 Z M42 48 Q52 46 53 37 Q43 38 36 46 Z', D.h, { sd: 1.4 }); eyeX(g, 28, 53.4, 2); eyeX(g, 39, 53.4, 2); return freed(g); }
  var pa = pA(pose), up = step === 1 ? -0.4 : step === 2 ? 0.35 : pose === 'atk' ? -0.5 : pose === 'hit' ? 0.5 : pose === 'cast' ? -0.6 : -0.05, fire = pose === 'atk' || pose === 'cast', y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0;
  g.translate(0, y0 + 2); tilt(g, 32, 34, pa * 0.14, function () {
    wing(-1, up); wing(1, up);
    pt(g, 'M27 44 L25.6 51 L29.6 48.6 L31.4 52 L33 48 Z M37 44 L38.4 51 L41 47.6 L43.4 50 L42 43 Z', D.A, { sd: 0.8 });
    pt(g, 'M22 23 Q9 19 9.6 2.6 Q23 5 30 17 Z', D.a, { sd: 2.4, hl: 1.1 }); pt(g, 'M42 23 Q55 19 54.4 2.6 Q41 5 34 17 Z', D.a, { sd: 2.4, hl: 1.1 }); pt(g, 'M22 18.6 Q14 15 13.4 7 Q21 9.6 25.6 16 Z M42 18.6 Q50 15 50.6 7 Q43 9.6 38.4 16 Z', '#7a3f8a', { sd: 1, hl: 0, ln: 0.7 });      // 큰 귀
    part(g, circ(32, 31.4, 16.6), D.a, { sd: 4.6, hl: 1.4 }); pt(g, 'M25 17 L27.6 11.6 L30.6 15.6 L33.6 10.6 L36 15.6 L39.6 12.4 L39.4 18 Z', D.a, { sd: 0.8, hl: 0.8, ln: 0.8 });
    part(g, el(31.4, 42, 6.4, 5.2), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 31.4, 42.6, 0.62);
    if (pose === 'hit') { eyeX(g, 27.6, 27.6, 3); eyeX(g, 42, 27.6, 3); } else eyes(g, 35.6, 26.4, 1.16, pose);
    if (fire) { pt(g, 'M34 33 Q41 30.6 46.6 33 Q46 38 40 38.4 Q35 38 34 33 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M35.6 32.6 L37 35.6 L38.6 32 Z M42 31.8 L43.4 35 L45 32.4 Z', D.eye, { sd: 0, hl: 0, ln: 0.4 }); }
    else { pen(g, 'M34 34 Q39 36.6 45 33.6', D.face, 1.3); pt(g, 'M36.4 34.8 L37.8 38.6 L39.4 35.4 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
  });
  if (fire) wrap(g, pose === 'cast' ? 50 : 52, 38, 1.5, 0.94, 0.94, function (g) { vfire(g, 0, 0, 1); }); vfire(g, 32, 9.6, 0.62);
} });

mob('gargoyle', { glow: glowOf(27, 0.32, 36), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var o = p === 'atk' || p === 'cast'; halo(g, 32 + pA(p), o ? 40 : 38, o ? 19 : 10, '#ffc23e', o ? 0.66 : 0.5); }, draw: function (g, pose, step) {
  var ST = '#6d6892', ST2 = '#8f8ab4';
  function shut(g, s, c) { wrap(g, 32, 0, 0, s, 1, function (g) {      // 접은 날개 반쪽: 위는 갈고리, 아래는 깃 끝 넷
    pt(g, 'M1 26 Q3 17 12 15 Q17 13 18.6 4.6 Q24.6 12 24.6 24 Q25 38 17 49 L15 57 L11.4 51.6 L8.6 58.6 L5.6 53 L2 60 Q0 44 1 26 Z', c, { sd: 4.4, hl: 1.5 });
    pen(g, 'M14 17 Q18 30 14.6 48 M10 18 Q13 32 9 52 M5.6 20.6 Q7.6 36 5 53', sh2(m(c)), 1.3); }); }
  function wide(g, s) { wrap(g, 32, 28, 0, s, 1, function (g) { pt(g, 'M4 6 Q12 -9 26.6 -21 Q30 -10 29 2 Q26 0 24.6 8 Q21 6 18.6 14 Q15 11.6 12 19 Q8 14 4 16 Z', ST, { sd: 3.4, hl: 1.5 }); pen(g, 'M8 4 Q18 -6 25.6 -17 M9 7 L24 5 M9 10 L18 12', sh2(m(ST)), 1.2); }); }
  if (pose === 'die') { pt(g, 'M4 60 L7 51 L16 53 L20 46 L29 52 L34 48 L38 53 L48 45 L51 53 L59 52 L61 60.6 Z', ST, { sd: 2.8, hl: 1.2 }); pen(g, 'M20 47 L22 54 L19 60 M48 46 L45 54 L49 60 M34 49 L32 56', sh2(m(ST)), 1.3); eyeX(g, 29.6, 56, 1.6); eyeX(g, 38, 56, 1.6); return freed(g); }
  var pa = pA(pose), open = pose === 'atk' || pose === 'cast', y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0;
  g.translate(0, y0 + 2.4); tilt(g, 32, 36, pa * 0.12, function () {
    if (open) { wide(g, -1); wide(g, 1);
      pt(g, 'M21 27 Q32 21 43 27 Q44 43 38 53 L35 50 L32 58.6 L29 50 L26 53 Q20 43 21 27 Z', D.a, { sd: 3, hl: 1.1 }); part(g, circ(32, 40, 6.4), D.A, { sd: 0.8 }); dot(g, 32, 40, 5, css(m(LIT))); dot(g, 31.8, 40.2, 3, css(m(CORE))); pen(g, 'M29.8 35.6 L29.8 44.4 M34.2 35.6 L34.2 44.4', D.A, 0.9);
      [[19, 38, 1], [46, 37, 1]].forEach(function (h) { part(g, cap(h[0] < 32 ? 23 : 41, 31, h[0], h[1], 2.6), D.a, { sd: 1 }); [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0] + q * 0.6, h[1], h[0] + q + (h[0] < 32 ? 0 : 2), h[1] + 5, 0.9), ST2, { sd: 0.3, hl: 0, ln: 0.7 }); }); });
    } else { g.save(); g.translate(0, -1.4); part(g, el(32, 37, 12, 18), D.face, { sd: 0, hl: 0 }); ember(g, 32, 40, 0.9); shut(g, -1, sh1(m(ST))); shut(g, 1, ST); g.restore(); }
    pt(g, 'M18.6 23 Q17 14 23 9.6 L20.6 2.6 L28 7 Q32 5.6 36 7 L43.4 2.6 L41 9.6 Q47 14 45.4 23 Q32 31 18.6 23 Z', D.a, { sd: 2.6, hl: 1.2 }); pt(g, 'M22 20 Q32 14 43 20 Q42.6 25.4 32.4 26.4 Q22.4 25.4 22 20 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 34, 20.6, 0.86, pose);
  });
  vfire(g, 32, 5.6, 0.5);
} });

mob('demon', { glow: glowOf(31, 0.36, 36), lite: liteOf(31, 44, 14, 0.5, function (g, p) { if (p === 'atk') { curve(g, 38, 4, 60, 10, 61, 36, css(rgb('#e9e0ff'), 0.85), 2.2); } }), draw: function (g, pose, step) {
  function door(g, x, y, a, c) { wrap(g, x, y, a, 1, 1, function (g) { part(g, function (g) { RR(g, -9.6, -7.6, 19, 15, 2.6); }, c, { sd: 3, hl: 1.3 }); pen(g, 'M-3 -7 L-3 7 M3 -7 L3 7', sh2(m(c)), 1); pen(g, 'M-8.6 -3.8 L8.4 -3.8 M-8.6 4 L8.4 4', '#9a7c34', 1.8); [-6.6, 0, 6.6].forEach(function (q) { dot(g, q, -3.8, 0.9, css(m('#ffe2a0'))); dot(g, q, 4, 0.9, css(m('#ffe2a0'))); }); }); }
  function ham(g) { part(g, cap(0, 10, 0, -22, 1.7), '#5a463c', { sd: 0.8 }); pt(g, 'M-11 -33 L10 -33 L12 -30 L12 -20 L10 -17 L-11 -17 L-13 -20 L-13 -30 Z', '#7d7aa0', { sd: 3.2, hl: 1.4 }); pen(g, 'M-8 -32.6 L-8 -17.4 M7 -32.6 L7 -17.4', D.A, 1.8); pen(g, 'M-2 -31 L1 -27 L-2 -24 L1.4 -20', '#b9a4ff', 1.2); }
  function helm(g) { pt(g, 'M22 20 Q7 21 7 9 Q7 4 11 1.6 Q10.6 9.6 15 11 Q18 11.6 25 10 Z M40 20 Q55 21 55 9 Q55 4 51 1.6 Q51.4 9.6 47 11 Q44 11.6 37 10 Z', '#cbbfff', { sd: 2, hl: 1 }); pt(g, 'M18 30 Q16 10 31 9 Q46 10 44.6 30 Q31 37 18 30 Z', D.h, { sd: 3, hl: 1.2 }); pt(g, 'M20.6 20 Q31 16 44 20 L43.6 28 L34 31 L21 28 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M30.4 9 L34.4 9 L34 24 L32.4 26 L31 24 Z', D.a, { sd: 0.8, hl: 0.6 }); }
  if (pose === 'die') { pt(g, 'M3 60 Q6 52 18 52 Q32 48 46 53 Q58 54 61 61 L5 61 Z', D.a, { sd: 2.4 }); door(g, 13, 52, 0.3, D.h); wrap(g, 40, 50, 0.7, 0.74, 0.74, function (g) { g.translate(-31, -22); helm(g); eyeX(g, 27, 24, 2.4); eyeX(g, 38.6, 24, 2.4); }); return freed(g); }
  var pa = pA(pose), s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0; squash(g, 33.6, 60, 0.92, 0.92, function () { if (pose === 'atk') g.translate(-3.4, 0);
  [[23, s1, 0], [41, s2, 1]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 5, 48, 10, 11 - L[1], 3); }, L[2] ? D.A : sh1(m(D.A)), { sd: 1.6, hl: 0.9 }); part(g, el(L[0] + 1, 59 - L[1], 6.6, 2.4), D.A, { sd: 0.7, hl: 0.8 }); });
  upper(g, pose, function () {
    g.translate(-2.6, 0); if (pose !== 'atk') wrap(g, 54.6, pose === 'cast' ? 33 : 37, pose === 'hit' ? 0.3 : 0.02, 0.9, 0.9, ham);
    door(g, 13, 36.4, -0.28, sh1(m(D.h)));
    part(g, cap(11, 42, 12, 50, 3.8), D.a, { sd: 1.4 }); part(g, circ(12, 52, 4.2), D.A, { sd: 1, hl: 0.8 });
    pt(g, 'M14 38 Q18 30 31 30 Q45 30 49 38 Q50 48 44 55 Q31 59 19 55 Q13 48 14 38 Z', D.a, { sd: 4.4, hl: 1.3 }); part(g, function (g) { RR(g, 18, 51, 27, 4.6, 1.6); }, '#4a382c', { sd: 1 });
    part(g, circ(31, 43, 7.2), D.A, { sd: 1, hl: 0.7 }); dot(g, 31, 43, 5.6, css(m(LIT))); dot(g, 30.8, 43.2, 3.4, css(m(CORE))); pen(g, 'M28.4 38 L28.4 48 M33.6 38 L33.6 48', D.A, 1);
    g.save(); g.translate(-1.6, 0); helm(g); eyes(g, 32.4, 24.6, 0.94, pose); g.restore();
    if (pose === 'atk') wrap(g, 46, 36, 2.05, 0.8, 0.8, ham);
    var hx = pose === 'atk' ? 46.6 : 54.6, hy = pose === 'atk' ? 37 : pose === 'cast' ? 41 : 47; part(g, cap(50, 40, hx, hy, 3.8), D.a, { sd: 1.4 }); door(g, 50.6, 36, 0.28, D.h); part(g, circ(hx, hy, 4.2), D.A, { sd: 1, hl: 0.9 });
  });
  vfire(g, 29 + pa * 5, 9, 0.6);
  });
} });


mob('shade', { glow: glowOf(27, 0.3, 40), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 24, 56, 11, '#ffc23e', 0.55); if (p === 'atk') { curve(g, 34, 16, 62, 24, 56, 50, css(rgb('#e9e0ff'), 0.9), 1.8); curve(g, 58, 14, 66, 34, 40, 48, css(rgb('#e9e0ff'), 0.7), 1.4); } }, draw: function (g, pose, step) {
  function knife(g) { part(g, cap(0, 4, 0, -1, 1.3), D.A, { sd: 0.5 }); pt(g, 'M-2.4 -2 Q-4.6 -12 3.4 -20 Q3.6 -10 2.6 -2 Z', '#cbbfff', { sd: 1.4, hl: 0.9 }); part(g, function (g) { RR(g, -3.8, -2.8, 7.6, 2.2, 1); }, D.e, { sd: 0.5 }); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, low = pose === 'die' ? 16 : pose === 'hit' ? 4 : 0;
  pt(g, 'M' + (3 - k) + ' 56 Q8 50 18 51.6 Q32 47.6 46 51 Q57 50 ' + (61.4 + k * 0.4) + ' 55.6 Q56 60.6 44 59.6 Q32 62.4 20 59.8 Q7 61 ' + (3 - k) + ' 56 Z', D.A, { sd: 1.6, hl: 1.2 });
  part(g, el(23, 56, 5, 2.2), LIT, { sd: 0.6, hl: 0, ln: 0.6 }); dot(g, 22.6, 56, 1.6, css(m(CORE)));
  if (pose === 'die') { pt(g, 'M30 54 Q33 40 41 42 Q50 44 51 54 Q41 58 30 54 Z', D.h, { sd: 1.6 }); eyeX(g, 37.6, 50, 1.7); eyeX(g, 45, 50, 1.7); wrap(g, 9, 48, -0.5, 0.7, 0.7, knife); return freed(g); }
  tilt(g, 32, 58, pa > 0 ? 0.24 : pa < 0 ? -0.2 : 0, function () { g.translate(0, low);
    pt(g, 'M27 28 Q16 30 11 25 Q9 21 3 20.6 Q5 26 3.6 30 Q9 33 14 35 Q21 37 29 34 Z', D.e, { sd: 1.8, hl: 0.8 });      // 뒤로 흐르는 목도리
    var L = pose === 'atk' ? [20, 42, -0.9] : pose === 'cast' ? [15, 22, -0.4] : [13.6, 43, -0.5]; part(g, cap(23, 37, L[0], L[1], 2.6), sh1(m(D.a)), { sd: 0.9 }); wrap(g, L[0], L[1], L[2], 0.92, 0.92, knife); part(g, circ(L[0], L[1], 2.6), D.A, { sd: 0.6, hl: 0.7 });
    pt(g, 'M19 ' + (56 - low) + ' Q26 48 21 36 Q31 29 42 36 Q38 47 47 ' + (56 - low) + ' Q40 53 37 57 Q33 52 29 57 Q25 53 19 ' + (56 - low) + ' Z', D.a, { sd: 3.2, hl: 1.1 }); pen(g, 'M23 37 L38 49 M41 37 L27 49', D.A, 1.8);
    pt(g, 'M15.6 29 Q13.6 16 24 11.6 Q26 6 20.6 2.4 Q32 3.6 37 10.6 Q48.6 15 47.4 28 Q32 39 15.6 29 Z', D.a, { sd: 3.4, hl: 1.2 });      // 물방울꼴 두건
    pt(g, 'M20 21.6 Q33 15.6 47 21.6 Q47 28 44 29 Q32 33 21 28.4 Q19.6 25 20 21.6 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 36, 23.8, 0.96, pose, null, 1.06);
    var R = pose === 'atk' ? [50, 33, 1.2] : pose === 'cast' ? [50, 20, 0.4] : pose === 'hit' ? [47, 42, 0.1] : [50, 41, 0.42]; part(g, cap(40.6, 37, R[0], R[1], 2.6), D.a, { sd: 1, hl: 0.8 }); wrap(g, R[0], R[1], R[2], 0.92, 0.92, knife); part(g, circ(R[0], R[1], 2.7), D.A, { sd: 0.6, hl: 0.7 });
  });
  vfire(g, 35 + pa * 9, 8.6 + low + (pa ? 1.6 : 0), 0.52);
} });

function sun(g, x, y, r, a) { part(g, function (g) { for (var i = 0; i < 24; i++) { var q = i / 24 * 6.2832 + (a || 0), k = i % 2 ? r : r * 1.42; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * k, y + Math.sin(q) * k); } g.closePath(); }, '#ff9a2e', { sd: 1, hl: 0.6, ln: 0.9 }); dot(g, x, y, r * 0.92, css(m(LIT))); dot(g, x - r * 0.14, y - r * 0.12, r * 0.55, css(m(CORE))); }
function fur(g, l, s) { l.forEach(function (q, i) { wrap(g, q[0], q[1], q[2], q[3] * s, q[3] * s, function (g) { pt(g, 'M-6 5 Q-9 -4 -3 -9 Q-3.6 -5 -1 -4 Q0 -10 4.4 -14 Q3.4 -7 6 -4 Q8.6 1 6 5 Z', i % 2 ? '#a06bff' : '#7d4fe0', { sd: 1.4, hl: 0.7, ln: 0.9 }); pt(g, 'M-2.6 5 Q-3.6 0 0 -4 Q3.8 0 3 5 Z', '#ff9a4a', FLAT); }); }); }
mob('hellhound', { glow: function (g) { halo(g, 32, 38, 28, '#8a76ff', 0.3); halo(g, 20, 24, 18, '#a06bff', 0.4); }, lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var y = p === 'atk' ? 41 : p === 'cast' ? 27 : 38; halo(g, p === 'atk' ? 50 : 52, y, p === 'cast' ? 14 : 12, '#ffb23e', 0.7); }, draw: function (g, pose, step) {
  if (pose === 'die') { fur(g, [[14, 50, -0.2, 0.6], [23, 49, 0, 0.6]], 1); pt(g, 'M4 58 Q4 50 15 51 Q26 48 35 51 Q36 43 46 43 Q57 45 60 55 Q60 60.6 50 60.6 L12 60.8 Q4 61 4 58 Z', D.A, { sd: 2.6, hl: 1.2 }); pt(g, 'M39 44 Q31 45 31 54 Q36 55 41 49 Z', D.a, { sd: 1 }); eyeX(g, 48.6, 51, 2); return freed(g); }
  if (pose === 'atk') g.translate(-3, -0.6);
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.3 : pa * 0.12, B = '#372b5c';
  function leg(x, up, c) { part(g, function (g) { RR(g, x - 3.6, 44, 7.4, 14 - up, 3); }, c, { sd: 1.2, hl: 0.9 }); part(g, el(x + 1.2, 58 - up, 4.8, 2.4), c, { sd: 0.7, hl: 0.8 }); }
  leg(20.6, s1, D.A); leg(35, s2, D.A);
  tilt(g, 18, 58, pa * 0.08 - (pose === 'cast' ? 0.05 : 0), function () {
    pt(g, 'M12 38 Q2 36 3.4 25 Q5.6 16 13 18 Q18 21 14.6 26 Q11 26 10.4 23 Q7 29 16 33 Z', B, { sd: 1.6, hl: 1 }); fur(g, [[14, 19, 0.3, 0.5]], 1);      // 말린 꼬리
    fur(g, [[15, 30, -0.3, 0.86], [23, 27.6, -0.05, 1.04], [31, 28, 0.1, 0.9]], 1);
    leg(12.4, s2, B); leg(43, s1, B);
    pt(g, 'M7 41 Q6.6 31 18 30.6 Q34 28 46 33 Q50 43 43 50 Q28 53 15 51 Q7.4 50 7 41 Z', B, { sd: 3.6, hl: 1.3 }); pen(g, 'M16 38 L20 42 L17.6 46 M25 36 L28 41 L25.6 45 L28 48', '#ff8a3e', 1.3);      // 살갗 밑의 불
    tilt(g, 38, 38, hd, function () {
      pt(g, 'M26 34 Q24 18 36 15.4 Q48 13.6 52 21.6 Q59 24 59.6 29 Q58 33 50 33.6 L49 43 Q42 47 33 43.6 Q27 40 26 34 Z', B, { sd: 3.4, hl: 1.3 });
      sun(g, 53, 37.6, 6.4, 0.1);
      pt(g, 'M46 32 Q52 33.4 59.4 30.4 L58.4 33.4 L56 32.6 L54.4 36.4 L52.4 33.4 L50 36.8 L48.4 33.2 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); pt(g, 'M36 36 Q43 41 45.6 44 Q52 46.6 57 43.4 Q55 49 47.6 49 Q38 47.6 36 36 Z', B, { sd: 1, hl: 0.6 });      // 위아래 턱
      pt(g, 'M35 17 Q24 14 20.6 21 Q19.6 29 25 33.6 Q30 30 32 24 Z', D.a, { sd: 1.6, hl: 1 }); pt(g, 'M44 15.6 Q46 8 53 8.6 Q55.6 13 50 19.6 Z', D.a, { sd: 1.2, hl: 1 });
      dot(g, 58.6, 25.6, 1.7, D.face); if (pose === 'hit') { eyeX(g, 39, 24.6, 2.2); eyeX(g, 48.6, 24, 1.9); } else eyes(g, 43.6, 24, 0.86, pose);
    });
  });
  vfire(g, 39 + pa * 4, pose === 'cast' ? 11 : 14, 0.6);
} });

mob('spireEye', { glow: glowOf(29, 0.42, 32), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 32, 31, p === 'cast' ? 20 : 13, '#ffd257', 0.45); if (p === 'cast' || p === 'atk') { var q = [[2, 31, 62, 31]]; if (p === 'cast') q.push([32, 2, 32, 62]); q.forEach(function (l) { line(g, l, css(rgb('#b69aff'), 0.75), 3.4); line(g, l, css(rgb('#ffffff'), 0.95), 1.2); }); } }, draw: function (g, pose, step) {
  var pa = pA(pose), op = pose === 'cast' ? 3 : pose === 'atk' ? 2 : pose === 'hit' ? -5.6 : step ? -0.8 : 0, KG = K.KG, y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0, die = pose === 'die';
  function leaf(g, s, c) { wrap(g, 32, 0, 0, s, 1, function (g) { var x = 9 + op; pt(g, 'M' + x + ' 14 L' + (x + 13) + ' 8 L' + (x + 13) + ' 51 L' + x + ' 48 Z', c, { sd: 2.6, hl: 1.2 }); pen(g, 'M' + (x + 0.4) + ' 19 L' + (x + 12) + ' 14.6 M' + (x + 0.4) + ' 42.6 L' + (x + 12) + ' 44.6', KG.old, 2.2); pen(g, 'M' + (x + 6.6) + ' 21 L' + (x + 6.6) + ' 40', sh2(m(c)), 1); [[3, 18], [9.4, 15.6], [3, 43], [9.4, 44.2]].forEach(function (q) { dot(g, x + q[0], q[1], 0.8, css(m('#ffe2a0'))); }); g.beginPath(); E(g, x + 3.6, 32, 2, 2.8); g.lineWidth = 2.2; g.strokeStyle = css(ink(m(KG.gold))); g.stroke(); g.lineWidth = 1.1; g.strokeStyle = css(m(KG.gold)); g.stroke(); }); }
  if (die) { pt(g, 'M4 60 Q14 54 32 55 Q50 54 60 60.6 L6 61 Z', D.A, { sd: 1.4 }); tilt(g, 16, 55, -1.2, function () { g.translate(-20, 24); squash(g, 32, 31, 0.8, 0.8, function () { leaf(g, 1, KG.door); }); }); tilt(g, 44, 54, 1.4, function () { g.translate(24, 22); squash(g, 32, 31, 0.8, 0.8, function () { leaf(g, -1, KG.door); }); }); return freed(g); }
  g.translate(pa * 1.6, y0); tilt(g, 32, 32, pa * 0.08, function () {
    [['M14 18 Q4 14 5 5 Q8 9 11 7', 0], ['M10 34 Q3 34 2.6 42 Q6 40 8 43', 0], ['M16 48 Q9 52 11 60', 1], ['M25 52 Q21 57 25 62', 1], ['M39 52 Q43 57 38.6 62', 1], ['M48 48 Q55 52 52.6 60', 1], ['M54 34 Q61 34 61.4 42 Q58 40 56 43', 0], ['M50 18 Q60 14 59 5 Q56 9 53 7', 0]].forEach(function (q) { pen(g, q[0], D.h, 2.4); });      // 둘레의 검은 실
    pt(g, 'M32 3.6 Q45 9 45.6 31 Q45 53 32 58.6 Q19 53 18.4 31 Q19 9 32 3.6 Z', '#0b0716', { sd: 0, hl: 0 });
    var h = pose === 'hit' ? 0.4 : 1;
    squash(g, 32, 31, h, 1, function () { pt(g, 'M32 8 Q44.6 19 44.6 31 Q44.6 43 32 54 Q19.4 43 19.4 31 Q19.4 19 32 8 Z', '#efe8ff', { sd: 3, hl: 0 }); part(g, el(33, 31, 8.4, 11), '#7a4fe0', { sd: 2, hl: 0.8 }); pt(g, 'M33 21 Q37.4 31 33 41 Q28.6 31 33 21 Z', LIT, { sd: 0, hl: 0, ln: 0.9 }); dot(g, 30, 25.6, 1.9, '#ffffff'); pen(g, 'M23 40 Q25 43 28 45 M42 20 Q40 16 37 13.6', '#b98fd0', 0.7); });
    leaf(g, -1, sh1(m(KG.door))); leaf(g, 1, KG.door);
    pt(g, 'M13 12 Q8 12 5.6 6 Q14 7.6 20 4 Q32 1.6 44 4 Q50 7.6 58.4 6 Q56 12 51 12 Q32 6.6 13 12 Z', KG.roof, { sd: 1.4, hl: 1 });      // 문지붕
  });
  vfire(g, 32 + pa * 2.6, 5.4 + y0, 0.44);
} });



var NML = [['#5c6a9c', 'sword', 'sword'], ['#8a5a3c', 'lance', 'spear'], ['#4f86a8', 'lance', 'halberd'], ['#2f7f86', 'lance', 'trident'], ['#8c7a34', 'lance', 'pike'], ['#4f7a48', 'bow', 'lbow'], ['#a0603a', 'staff', 'staff'], ['#a89a78', 'wand', 'cross'], ['#8a5aa8', 'staff', 'orb'], ['#7a3450', 'staff', 'sstaff']];
function nameless(i) {
  var R = K.RING_C[i], V = NML[i], coat = mix(m(V[0]), m(D.A), 0.34);
  function crown(g) { pt(g, 'M-9 3 L-10.6 -6 L-5.6 -1.6 L-3 -8.6 L0 -2 L2 -4 L4 -1.4 L6 -2.6 L10.4 -6.6 L9.4 3 Q0 5.6 -9 3 Z', '#a99a6a', { sd: 1.6, hl: 1 }); dot(g, -3, -8.6, 1.3, css(m(R))); dot(g, -10.4, -6, 1.1, css(m(R))); }
  function wing(g, s) { wrap(g, 27, 40, 0, s, 1, function (g) { pt(g, 'M0 0 Q-8 -20 -23 -25 Q-22 -19 -25.6 -16 Q-20 -14 -23 -9 Q-17 -9 -19 -3 Q-13 -4 -12.6 2 Q-7 0 -5 6 Z', '#7b749a', { sd: 2.6, hl: 1.1 }); pen(g, 'M-3 -2 Q-10 -14 -20 -21 M-5 1 L-18 -8 M-5 3 L-13 -2', D.A, 1); }); }
  return { g: 'dusk', glow: function (g) { halo(g, 32, 36, 26, '#8a76ff', 0.32); halo(g, 32, 42, 18, R, 0.3); }, lite: function (g, p) { if (p === 'die') { halo(g, 25, 26, 17, R, 0.6); shine(g, 14, 17, 3, '#fff3c0'); shine(g, 36, 13, 2.4, '#fff3c0'); return; } halo(g, 31 + pA(p) * 2, 44.6, p === 'cast' ? 17 : 11, R, 0.6); }, draw: function (g, pose, step) {
    if (pose !== 'die') { g.translate(32, 60); g.scale(0.92, 0.92); g.translate(-31, -59.6); }
    if (pose === 'die') { pt(g, 'M6 60 Q10 52 22 52 Q34 49 46 53 Q57 55 59 61 L8 61 Z', coat, { sd: 2.4 }); wrap(g, 42, 51, 0.24, 1, 1, crown); part(g, function (g) { K.star5(g, 25, 26, 6.6, 0.2); }, R, { sd: 1.2, hl: 1 }); return; }
    var h = handAt(pose), a = pose === 'atk' ? 1.05 : pose === 'cast' ? -0.12 : pose === 'hit' ? -0.5 : 0.06, wp = { cat: V[1], kind: V[2] === 'pike' ? 'spear' : V[2], t: 6, m: ['#c9c2e6', '#8d86b8', '#5a5284'], acc: '#a99a6a', gem: R, orb: R, grade: 0 };
    [[26, step === 1 ? 2 : 0], [36.6, step === 2 ? 2 : 0]].forEach(function (L, j) { part(g, function (g) { RR(g, L[0] - 3.2, 50, 6.8, 9 - L[1], 2.2); }, D.A, { sd: 1.2 }); part(g, el(L[0] + 1.2, 59 - L[1], 4.6, 2.1), D.A, { sd: 0.6, hl: 0.8 }); });
    upper(g, pose, function () {
      wing(g, 1); wrap(g, 9, 0, 0, 1, 1, function (g) { wing(g, -0.86); }); K.duskBack(g, pose);
      pt(g, 'M22 37 Q31 34 40 37 Q44 46 45.6 55 L41 57.6 L36.6 54.6 L31 58 L25.6 54.6 L21 57.6 L16.6 55 Q18 46 22 37 Z', coat, { sd: 3.6, hl: 1.2 }); pen(g, 'M25 37.6 L31 44 L37.4 37.6', '#a99a6a', 1.8); pen(g, 'M18.6 51.6 Q31 56 43.6 51.6', '#a99a6a', 1.5);
      part(g, circ(31, 44.6, 5.8), D.A, { sd: 0.8 }); dot(g, 31, 44.6, 4.4, css(m(R))); dot(g, 30.8, 44.8, 2.4, css(m('#fffbe8'))); pen(g, 'M29 40.8 L29 48.4 M33 40.8 L33 48.4', D.A, 0.8);
      pt(g, 'M16 28 Q14 11 31 10.4 Q47.4 11 46.6 27 Q45 37 38 39.6 Q31 42 24 41.6 Q15.4 38 16 28 Z', D.A, { sd: 2.6, hl: 1.2 });      // 머리칼의 그림자
      pt(g, 'M22 26 Q22.6 15 34 15 Q45.4 15 45.6 25 Q45 36 36 38 Q24.6 37 22 26 Z', '#cfc7e6', { sd: 4, hl: 1.1 }); pt(g, 'M20.6 29 Q18 13 32 12.6 Q45.6 12.6 46.4 22 Q39 16.6 30.6 18.4 Q24 20.6 23.4 30 Z', D.a, { sd: 1.2, hl: 0.8 });
      wrap(g, 31, 11.6, pose === 'hit' ? -0.24 : -0.08, 1.1, 1.1, crown);
      g.save(); g.translate(h[0], h[1]); g.rotate(V[1] === 'bow' ? 0 : a); if (V[1] === 'bow') g.translate(1, -4); g.scale(0.86, 0.86); DS.artWeapon(g, wp); g.restore();
      part(g, cap(41, 40.6, h[0], h[1], 2.5), coat, { sd: 1.1, hl: 0.8 }); part(g, el(40.6, 39.6, 4.4, 3.5, 0.2), coat, { sd: 1.4, hl: 0.9 }); part(g, circ(h[0], h[1], 2.5), D.A, { sd: 0.6, hl: 0.7 });
    });
    vfire(g, 30 + pA(pose) * 5, 5.4, 0.42);
  } };
}
mob('nameless', nameless(0)); for (var ni = 1; ni < 10; ni++) add('dusk_nameless_' + ni, nameless(ni));
var unitA = DS.unitSprite, NC = 0;
DS.unitSprite = function (u) { if (u && u.type === 'nameless' && u.side === 'enemy' && !u.nm6) { u.nm6 = 1; if (u.sprite === 'dusk_nameless') { var n = NC++ % 10; if (n) u.sprite = 'dusk_nameless_' + n; } } return unitA.apply(this, arguments); };



var WF = { a: '#34508c', A: '#1f2f5c', h: '#6d8fcf', b: '#b9cdf0', s: '#eaf2ff' };
function lampH(g, r) { pt(g, 'M-5.6 -3 L5.6 -3 L7 10 L-7 10 Z', '#5a3a22', { sd: 0.8 }); pt(g, 'M-4.2 -1.4 L4.2 -1.4 L5.2 8.4 L-5.2 8.4 Z', LIT, { sd: 0, hl: 0, ln: 0.6 }); ember(g, 0, 4.4, 0.66, '#ff9a2e'); pen(g, 'M0 -1 L0 -0.4', '#5a3a22', 1); pt(g, 'M-7 -3 Q0 -7.4 7 -3 L6 -1.6 L-6 -1.6 Z', '#7a5232', { sd: 0.6, hl: 0.7 }); part(g, function (g) { RR(g, -7.6, 9, 15.2, 2.6, 1); }, '#7a5232', { sd: 0.5 }); }
function pup(g, x, y, s, hide) { wrap(g, x, y, 0, s, s, function (g) { pt(g, 'M-9 9 Q-11 -2 -7 -5 L-8 -12 L-2 -7.4 Q1 -8.4 4 -7.4 L9.6 -12 L8.4 -4 Q12 2 10 9 Z', WF.h, { sd: 2, hl: 0.9 }); dot(g, -2.4, -0.6, 1.7, '#14182c'); dot(g, 5, -0.6, 1.7, '#14182c'); dot(g, -2.9, -1.2, 0.6, '#fff'); dot(g, 4.5, -1.2, 0.6, '#fff'); dot(g, 1.6, 2.6, 1.1, '#14182c'); if (!hide) pen(g, 'M0 4.6 Q1.6 5.8 3.2 4.6', '#14182c', 0.8); }); }
boss('shewolf', { glow: function (g, p, st, on) { halo(g, 32, 36, 30, '#5a7ae0', 0.34); }, lite: function (g, p, st, on) { var L = p === 'die' ? [52, 50] : p === 'cast' ? [57, 32] : p === 'atk' ? [57, 46] : [54.4, 45]; halo(g, L[0], L[1], 13, '#ffb84a', p === 'cast' ? 0.8 : 0.62); if (p === 'cast') [[8, 6], [24, 1], [44, 2]].forEach(function (q) { shine(g, q[0], q[1], 3, '#eaf2ff'); }); if (p === 'atk') curve(g, 50, 6, 67, 18, 62, 34, css(rgb('#dfe9ff'), 0.85), 1.8); }, draw: function (g, pose, step, on) {
  function stars(g, l, ln) { pen(g, ln, '#a9c0ef', 0.6); l.forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff'); }); }
  if (pose === 'die') {
    pt(g, 'M2 57 Q3 48 15 49 Q24 42 34 47 L36 38 L41 44 Q50 44 55 52 L58 57 Q56 60.8 48 60.6 L10 61 Q2 61 2 57 Z', WF.a, { sd: 3.2, hl: 1.2 }); pen(g, 'M40 51.4 Q42.4 53.4 45 51.8', '#0e1530', 1.3); stars(g, [[11, 54, 2], [18, 51, 1.8], [24, 54.6, 2], [30, 51, 1.7]], 'M11 54 L18 51 L24 54.6 L30 51');
    pup(g, 24, 41, 0.74); wrap(g, 56, 47, 0, 0.96, 0.96, function (g) { lampH(g); pen(g, 'M-6 -3 Q0 -13 6 -3', '#5a3a22', 1.2); }); return; }
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.3 : pa * 0.12;
  function leg(x, up, c, k) { pt(g, 'M' + (x - 4) + ' 42 L' + (x - 2.4 - (k ? 2.4 : 0)) + ' ' + (51 - up) + ' L' + (x - 2.6) + ' ' + (57 - up) + ' L' + (x + 3) + ' ' + (57 - up) + ' L' + (x + 4) + ' 43 Z', c, { sd: 1.4, hl: 0.8 }); part(g, el(x + 1.4, 58.6 - up, 4.8, 2.4), c, { sd: 0.7, hl: 0.8 }); }
  pt(g, 'M12 38 Q0 37 0 25 Q0 14 9 6 Q7.4 15 12 19 Q18 26 17 38 Z', WF.a, { sd: 2.6, hl: 1.1 }); pt(g, 'M9 6 Q7.4 15 12 19 Q8 21 3.6 17 Q3.6 11 9 6 Z', WF.b, { sd: 0.8, hl: 0.6 });      // 꼬리 끝은 은하수
  leg(19.6, s1, sh1(m(WF.A)), 1); leg(36.6, s2, sh1(m(WF.A)));
  pup(g, 27.6, 51.6, 0.7, 1);
  tilt(g, 18, 58, pa * 0.07 - (pose === 'cast' ? 0.05 : 0), function () {
    leg(11, s2, WF.a, 1); leg(45, s1, WF.a);
    pt(g, 'M5.4 39 Q5 27 18 27 Q34 24 48 30 Q53 42 44 47.6 Q34 42 24 46.6 Q7 50 5.4 39 Z', WF.a, { sd: 3.4, hl: 1.3 });
    stars(g, [[9.6, 36, 2.2], [16, 31.4, 2.6], [20.6, 38, 2.2], [27.6, 33, 2.8], [31, 40, 2]], 'M9.6 36 L16 31.4 L20.6 38 L27.6 33 L31 40');
    on(17, 24, 0.72);
    tilt(g, 40, 32, hd, function () {
      pt(g, 'M31 44 Q31.6 40 28 38 Q30.6 35.6 30 31 Q27 28 27.6 24 L46 22 Q53 34 48 41 L46.6 47.6 L43 43.6 L40.6 50 L37.6 44.4 L33.6 49 Q33 45 31 44 Z', WF.b, { sd: 3, hl: 1 });      // 가슴털
      pt(g, 'M30.4 24 L28 3.4 L38 12.6 Q42 11.4 45.4 12.6 L51 3 L52.6 17 Q55 20.6 60.4 23.4 Q63 26 61.6 30 Q57 33 51 33.4 Q46 40 38 37 Q29.6 33.6 30.4 24 Z', WF.a, { sd: 3, hl: 1.3 });
      pt(g, 'M31.8 10.6 L32.6 19.6 L36.6 15 Z', '#7a4a7a', FLAT); pt(g, 'M47 24 Q54 22.6 60.6 24.6 Q61.8 28 60.6 29.6 Q55 32.4 49 32.6 Q45 29 47 24 Z', WF.b, { sd: 1, hl: 0.6 });
      shine(g, 41, 17, 3.2, '#ffffff'); dot(g, 60.8, 24.6, 1.8, '#10142a');
      pen(g, 'M48 29.4 L60 27.8', '#10142a', 1.2); pt(g, 'M49 29.6 L50.4 32.8 L52 29.3 Z M53 29 L54.4 32.2 L56 28.7 Z M57 28.4 L58.2 31.2 L59.6 28.1 Z', '#ffffff', { sd: 0, hl: 0, ln: 0.5 }); pen(g, 'M51.6 25.6 L53 27 M55.4 24.6 L56.6 26.2', '#8a4a3a', 1);      // 덴 자국
      if (pose === 'hit') { pen(g, 'M36.6 23 L41 25 L36.8 27', '#ffffff', 1.5); pen(g, 'M50 21 L46.6 23 L50 25', '#ffffff', 1.4); }
      else if (on.is) { pt(g, 'M34.8 19.6 Q40 20.6 42 25.4 Q36.6 27.4 34.8 19.6 Z M51 18.6 Q46.6 20 46 24.6 Q50.8 25.4 51 18.6 Z', '#fff3c4', { sd: 0, hl: 0, ln: 0.6 }); dot(g, 39.4, 23.4, 1.3, '#10142a'); dot(g, 48.6, 22.6, 1.2, '#10142a'); }
      else { [[38.6, 23, 2.6], [48.6, 22, 2.2]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.16), '#fff3c4', { sd: 0, hl: 0, ln: 0.6 }); dot(g, q[0] + 0.4, q[1] + 0.2, q[2] * 0.62, '#10142a'); dot(g, q[0] - 0.2, q[1] - 0.6, 0.7, '#fff'); }); }
      pen(g, 'M49.6 35 Q49 30 54.4 29.6 Q59.6 30 59.2 35', '#5a3a22', 1.5); wrap(g, 54.4, 38, pose === 'hit' ? 0.3 : -hd * 0.8, 1, 1, lampH);
    });
  });
} });

function recorder(g) { part(g, function (g) { RR(g, -6, -4.6, 12, 9.4, 1.8); }, '#c8503e', { sd: 1.2, hl: 0.9 }); part(g, function (g) { RR(g, -4.6, -3.2, 9.2, 4.8, 1); }, '#f2ead6', { sd: 0.4, hl: 0, ln: 0.6 }); [-2.2, 2.2].forEach(function (x) { dot(g, x, -0.8, 1.5, '#2a2430'); dot(g, x, -0.8, 0.55, '#f2ead6'); }); [-3.4, -1, 1.4].forEach(function (x) { dot(g, x, 3.2, 0.7, '#f2ead6'); }); dot(g, 4, 3.2, 0.8, css(m(LIT))); }
function moonB(g, r) { part(g, circ(0, 0, r), '#ffeeb0', { sd: r * 0.26, hl: 1 }); [[-0.34, -0.3, 0.2], [0.3, 0.1, 0.26], [-0.2, 0.42, 0.15], [0.34, -0.5, 0.11]].forEach(function (q) { dot(g, q[0] * r, q[1] * r, q[2] * r, css(m('#e6c878'))); }); }
boss('nuri', { glow: function (g, p) { halo(g, 32, 38, 30, '#9fc4ff', 0.42); }, lite: function (g, p) { var M = p === 'cast' ? [32, 8] : p === 'atk' ? [54, 41] : p === 'die' ? [45, 52] : [36, 47]; halo(g, M[0], M[1], p === 'cast' ? 14 : 13, '#fff0b8', 0.5); if (p === 'atk') { curve(g, 60, 26, 68, 42, 58, 57, css(rgb('#cfe6ff'), 0.9), 2); curve(g, 55, 22, 66, 42, 53, 60, css(rgb('#8fb8f0'), 0.6), 3); } }, draw: function (g, pose, step, on) {
  var HR = '#d5dcea', HR2 = '#aab6cf', JK = '#eef3fb', SK = '#4c74b8', pa = pA(pose), k = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk';
  pt(g, 'M' + (6 - k) + ' 58 Q14 53.6 32 54 Q52 53.4 ' + (59 + k) + ' 58 Q50 62.4 32 62 Q14 62.4 ' + (6 - k) + ' 58 Z', '#3d6aa6', { sd: 1.2, hl: 1.2 }); pen(g, 'M13 58 Q22 60 30 59.4 M40 59.8 Q48 59.8 53 57.6', '#a9d0f4', 0.9);      // 발밑의 못
  if (die) { pt(g, 'M8 60 Q8 40 20 31 Q30 25 38 33 Q44 40 45 47 Q58 52 58 59 Q34 62 8 60 Z', HR, { sd: 4, hl: 1.4 }); pt(g, 'M24 58 Q26 48 36 46 Q48 48 54 58 Q38 61 24 58 Z', SK, { sd: 2.4 }); pt(g, 'M27 37 Q36 33 41 41 Q42 48 35 49 Q27 47 27 37 Z', '#f3d6bc', { sd: 1.4, hl: 0.4 }); pen(g, 'M31.6 42 Q33.2 43.4 34.8 42.2 M37 42.2 Q38.4 43.2 39.6 42', '#3a4260', 1); pen(g, 'M34.6 45.4 Q36 46.4 37.4 45.4', '#a05a4a', 0.8); pt(g, 'M25 40 Q26 32 35 33 Q42 36 42 41 Q36 36 31 38.6 Q28 41 27 48 Q23 46 25 40 Z', HR, { sd: 1.2, hl: 0.8 }); wrap(g, 46, 52, 0, 1, 1, function (g) { moonB(g, 7.6); }); part(g, cap(35, 52, 42, 57, 2.2), JK, { sd: 0.8 }); wrap(g, 21, 53, -0.3, 0.86, 0.86, recorder); return; }
  upper(g, pose, function () {
    pt(g, 'M18 22 Q9 34 ' + (7 + k) + ' 54 Q9 58 12 55 Q13 60 18 57 Q22 61 27 57 L40 57 Q44 61 48 57 Q53 59 ' + (55.6 + k) + ' 53 Q54 34 45 22 Z', HR2, { sd: 4, hl: 1.4 });      // 바닥까지 흐르는 은빛 머리
    pen(g, 'M15 34 Q12 44 13 53 M50 36 Q51.6 46 50.4 54', HR, 1.6);
  });
  pt(g, 'M23 44 Q32 41 41 44 Q46 51 48 58 Q32 61.6 16.6 58 Q18.6 50 23 44 Z', SK, { sd: 3.6, hl: 1.2 }); pen(g, 'M26 47 Q23.6 53 22.6 58.4 M38.4 47 Q40.6 53 41.4 58.4 M32 47 L32 59.6', '#36568f', 1);
  upper(g, pose, function () {
    if (cast) { part(g, cap(22, 40, 12, 29, 3), JK, { sd: 1 }); part(g, cap(12, 28.6, 19, 18, 2.8), JK, { sd: 1 }); }
    pt(g, 'M22.6 36.4 Q32 34 41 36.4 Q43.4 41 42 46.6 Q32 49.4 22 46.6 Q20.6 41 22.6 36.4 Z', JK, { sd: 2.6, hl: 1 }); pen(g, 'M27 36.4 L33 43 L38 36.4', '#7fa6dc', 1.8);
    on(13.4, 33, 0.66);
    pen(g, 'M26 37 Q18 42 18.6 47', '#7a4a3a', 1.6); wrap(g, 18.4, 50, 0.1, 0.92, 0.92, recorder);

    var F = '#f3d6bc'; pt(g, 'M18.6 25 Q18.6 11.6 32 11.6 Q45.6 11.6 45.4 24.6 Q45.4 33.6 39.6 37 Q33.6 39.4 27 37.2 Q18.6 34 18.6 25 Z', F, { sd: 2.6, hl: 0.5 });
    if (on.is) { pt(g, 'M20 22 Q33 17.6 46 21.6 Q47.6 32 45 42 L41.6 40 L38 43.4 L34 40.6 L29.6 43.6 L26 40.4 L21.6 42 Q18.4 31 20 22 Z', '#e4edfb', { sd: 3, hl: 1 }); pen(g, 'M26.6 24 Q25.4 32 26.4 39 M41.6 23.6 Q43 31 41.4 38.4', '#b3c4e2', 0.9);      // 얼굴을 가린 천. 그 뒤에서 눈빛만 젖어 비친다
      if (pose === 'hit') pen(g, 'M30 29 L34.6 29.6 M39 29.4 L43 28.8', '#5f86d8', 1.6); else { [[32.6, 29.4, 2.4], [41, 29.2, 2]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.3), '#5f86d8', FLAT); dot(g, q[0], q[1] + 0.4, q[2] * 0.5, '#ffffff'); }); pen(g, 'M32.6 33 L32.4 36.4', '#5f86d8', 1); } pen(g, 'M19.4 22.6 Q33 17.4 46.4 22', '#7fa6dc', 1.8); }
    else { [[33, 27.4, 2.3], [40.6, 27.2, 1.9]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.4), '#2d3350', FLAT); dot(g, q[0], q[1] + 1.2, q[2] * 0.56, css(m('#7fb0f0'))); dot(g, q[0] - 0.6, q[1] - 1.1, 0.8, '#fff'); }); pen(g, 'M30.6 22.8 L35 22 M39 22 L42.4 22.8', '#98a3bd', 1); pen(g, 'M35 33.4 Q37 35 39.2 33.2', '#a8584a', 1); g.fillStyle = 'rgba(236,140,120,.4)'; g.beginPath(); E(g, 29.4, 31.6, 2.2, 1.2); g.fill(); g.beginPath(); E(g, 43, 31.2, 1.6, 1.1); g.fill(); }
    pt(g, 'M17 38 Q12 9 32 8.6 Q51 9 47.4 33 Q47 24 42 18.4 Q38 21.4 34.6 17.6 Q29 24 24.4 24.4 Q22 30 21.6 39 Z', HR, { sd: 2.8, hl: 1.2, gl: function (g) { E(g, 25, 13.4, 4.4, 1.2, -0.4); } });
    wrap(g, 43.4, 13.4, 0.5, 1, 1, function (g) { pt(g, 'M-1 -6 Q6 -5 6 1 Q5 7 -2 6.4 Q2.4 4 2.2 0 Q2 -3.6 -1 -6 Z', '#ffe08a', { sd: 0.8, hl: 0.8 }); dot(g, -1, 9, 1.3, css(m('#7fb0f0'))); });      // 초승달 머리꽂이
    var M = cast ? [31, 8.6] : atk ? [51, 40] : [35, 47]; wrap(g, M[0], M[1], 0, 1, 1, function (g) { moonB(g, cast ? 10.4 : 9.4); });
    if (cast) { part(g, cap(42, 40, 51, 29, 3), JK, { sd: 1 }); part(g, cap(51, 28.6, 43.6, 17, 2.8), JK, { sd: 1 }); [[20.6, 15], [42, 14.6]].forEach(function (q) { part(g, circ(q[0], q[1], 2.3), F, { sd: 0.6 }); }); }
    else if (atk) { part(g, cap(40, 40, 44, 45, 3.2), JK, { sd: 1.1 }); part(g, circ(46, 46.6, 2.3), F, { sd: 0.6 }); }
    else { part(g, cap(41.4, 39.6, 46, 46, 3.2), JK, { sd: 1.1 }); part(g, cap(46, 47, 41, 53, 2.9), JK, { sd: 1 }); part(g, circ(37.6, 54.4, 2.3), F, { sd: 0.6 }); part(g, cap(24, 41, 24.6, 47, 3), JK, { sd: 1 }); part(g, circ(26.4, 49.4, 2.3), F, { sd: 0.6 }); }
  });
} });

boss('mire', { glow: function (g, p) { halo(g, 42, 42, 26, '#ffe0a0', p === 'die' ? 0.2 : 0.5); halo(g, 20, 34, 24, '#8a76ff', 0.24); }, lite: function (g, p, st, on) { if (p === 'die') return; halo(g, 43, 40, p === 'cast' ? 18 : 13, '#ffeec0', on.is ? 0.42 : 0.3); }, draw: function (g, pose, step, on) {
  var MD = '#75684e', MA = '#a8946a', MB = '#bfa97a', ML = '#9d8f6a', pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, die = pose === 'die';
  function paw(g) { pt(g, 'M-4 -4.6 Q2 -6.4 5.6 -3 Q3 -1.6 5.8 0.6 Q2.6 1.4 4 4 Q0 5.6 -4 4 Z', ML, { sd: 1.2, hl: 0.9 }); }
  function plank(x, y, w, h, c) { part(g, function (g) { RR(g, x, y, w, h, 1.6); }, c || MA, { sd: 1.4, hl: 1 }); }
  if (!die) { var AR = pose === 'cast' ? 'M22 34 Q38 8 57 22' : 'M22 34 Q40 27 60 27'; pen(g, AR, ink(m(MD)), 8.6); pen(g, AR, MD, 6.4); }      // 등받이 뒤로 두른 팔
  [[9, 48], [51, 48]].forEach(function (q) { plank(q[0], q[1], 5, 12.4); }); plank(28, 24, 3.6, 24); plank(55, 24, 3.6, 24); plank(24, 25.6, 38, 5, MB); plank(24, 34, 38, 4.4, MB); plank(4, 45.4, 58, 5.6, MB); pt(g, 'M20 50 Q21 56 23 50 Z M34 50 Q35.6 58 38 50 Z M45 50 Q46 54 47.4 50 Z', MD, { sd: 0.6, hl: 0 });
  if (!on.is && !die || die) { pt(g, 'M37 45.4 L50 45.4 L52 48.6 L47 47.6 L44 50.4 L41 47.6 L36 48.6 Z', '#f4f0e4', { sd: 0.8, hl: 0.4 }); dot(g, 44, 47, 1, css(m('#7fa6dc'))); }      // 윤슬이 놓아 준 손수건
  if (die) { pt(g, 'M2 60 Q2 48 11 46 Q12 38 20 37 Q29 38 30 46 Q35 52 33 60.6 Q16 62 2 60 Z', MD, { sd: 3.6, hl: 1.3 }); pen(g, 'M13.6 45.6 Q15.6 47.6 17.8 45.8 M22 45.8 Q23.6 47.4 25.4 45.6', '#1c130f', 1.4); pen(g, 'M17 51 Q19.4 53 22 51', '#1c130f', 1.2); return; }
  if (pose === 'cast') wrap(g, 58, 21, -0.9, 1, 1, paw); else wrap(g, 60, 28, 1.2, 1, 1, paw);      // 빈자리 저쪽 끝을 붙든 손
  tilt(g, 18, 56, pa * 0.09, function () {
    pt(g, 'M3 58 Q3 44 7 36 Q12 27 21 28 Q30 30 31 40 Q33 50 ' + (31 + k) + ' 57 Q29 61 25 57 Q22 61 18 58 Q13 62 9 58 Q5 61 3 58 Z', MD, { sd: 5, hl: 1.5 }); [[9, 47, 1.6], [24, 51, 2], [13, 54, 1.4]].forEach(function (q) { part(g, circ(q[0], q[1], q[2]), ML, { sd: 0.5, ln: 0.5 }); });
    on(10.6, 10.4, 0.7);
    pt(g, 'M5.6 24 Q4.6 9.4 19 7.6 Q34.6 8 35 22 Q36.6 31 31 35 Q29 41 27 35.6 Q22 38.4 17 36 Q14.6 42 12 35.4 Q6 32 5.6 24 Z', MD, { sd: 4.6, hl: 1.6, gl: function (g) { E(g, 12, 13.6, 3.2, 1.4, -0.6); } });
    pt(g, 'M20 8.6 Q19.6 4 23 1.6 Q24 -2 30 -1.6 Q29.4 3 23.8 3.8 Q21.8 5.6 22 8.4 Z', '#6fa04a', { sd: 0.8, hl: 0.8 });      // 이천 년 앉아 있으니 싹이 텄다
    if (pose === 'hit') { eyeX(g, 18, 21.6, 2.4); eyeX(g, 29.4, 21.6, 2.2); } else { [[17.8, 21.8, 4.2], [29, 21.6, 3.7]].forEach(function (q, i) { part(g, el(q[0], q[1], q[2], q[2] * 1.1), '#1c130f', { sd: 0, hl: 0, ln: 0.6 }); dot(g, q[0] + 0.8, q[1] + 0.2, q[2] * 0.6, on.is ? css(m('#ffe9b0')) : '#ffffff'); if (!on.is) dot(g, q[0] + 1, q[1] + 0.4, q[2] * 0.34, '#1c130f'); }); if (on.is) pen(g, 'M12.6 16.6 L20 18.6 M33 16.4 L27 18.4', '#1c130f', 1.8); else pen(g, 'M13 18 L18.6 15.6 M33 17.6 L28.4 15.6', '#1c130f', 1.4); }
    if (pose === 'atk' || pose === 'cast') { pt(g, 'M17 29.6 Q24 26.6 30.4 29.4 Q30 35 24 35 Q18 35 17 29.6 Z', '#1c130f', { sd: 0, hl: 0 }); } else pen(g, on.is ? 'M19 31 Q21.4 28.8 23.6 30.4 Q26 32 28 29.6' : 'M20 29.6 Q23.6 32.4 27.6 29.4', '#1c130f', 1.4);
  });

  var ay = pose === 'atk' ? 42 : pose === 'cast' ? 53 : 52, ax = pose === 'atk' ? 60 : 55; pen(g, 'M16 42 Q28 ' + (ay + 6) + ' ' + ax + ' ' + ay, ink(m(MD)), 9.4); pen(g, 'M16 42 Q28 ' + (ay + 6) + ' ' + ax + ' ' + ay, ML, 7.2); wrap(g, ax + 1, ay, pose === 'atk' ? 0 : -0.5, 1, 1, paw);
} });

function dial(g, r) { part(g, circ(0, 0, r), '#8a6a3c', { sd: r * 0.12, hl: 1.4 }); part(g, circ(0, 0, r * 0.86), '#ece2c4', { sd: r * 0.14, hl: 0.8 }); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.2832, w = i % 3 ? 0.76 : 0.68; line(g, [Math.sin(q) * r * w, -Math.cos(q) * r * w, Math.sin(q) * r * 0.8, -Math.cos(q) * r * 0.8], css(m('#4a3a2c')), i % 3 ? 1.1 : 2); } }
function longHand(g) { part(g, cap(0, 7, 0, 0, 1.6), '#5a4030', { sd: 0.5 }); pt(g, 'M-2 -4 L-3 -30 L-4.6 -30 L0 -43 L4.6 -30 L3 -30 L2 -4 Z', '#f0c04e', { sd: 1.8, hl: 1 }); pen(g, 'M0 -8 L0 -16', '#a87820', 0.9); part(g, circ(0, -22, 4.6), '#f0c04e', { sd: 1.2, hl: 0.9 }); part(g, circ(0, -22, 2.1), '#33405e', { sd: 0, hl: 0, ln: 0.7 }); part(g, circ(0, -2.4, 3.8), '#f0c04e', { sd: 1, hl: 0.8 }); dot(g, 0, -2.4, 1.6, css(m('#5a4030'))); }      // 분침
function shortHand(g) { part(g, cap(0, 7, 0, 0, 1.6), '#5a4030', { sd: 0.5 }); pt(g, 'M-2.4 -4 L-3 -13 L-8 -12.6 L0 -27 L8 -12.6 L3 -13 L2.4 -4 Z', '#f0c04e', { sd: 2, hl: 1 }); part(g, circ(0, -16.4, 2), '#33405e', { sd: 0, hl: 0, ln: 0.7 }); part(g, circ(0, -2.4, 3.8), '#f0c04e', { sd: 1, hl: 0.8 }); dot(g, 0, -2.4, 1.6, css(m('#5a4030'))); }      // 시침
boss('belmar', { glow: function (g, p) { halo(g, 31, 28, 32, '#ffd9a0', 0.26); halo(g, 32, 40, 28, '#8a76ff', 0.26); }, lite: function (g, p) { if (p === 'die') return; if (p === 'atk') { g.beginPath(); g.arc(34, 40, 31, -1.3, 0.5); g.lineWidth = 2.4; g.strokeStyle = css(rgb('#ffeec4'), 0.9); g.stroke(); } if (p === 'cast') { halo(g, 31, 26, 30, '#ffe6a8', 0.5); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.2832; shine(g, 31 + Math.sin(q) * 27, 26 - Math.cos(q) * 27, i % 3 ? 1.6 : 2.8, '#fff3cf'); } } }, draw: function (g, pose, step, on) {
  var CT = '#34545a', CTA = '#203438', SK = '#dcc4a8', HR = '#a9a69c', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk', k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
  function marks(g, r) { line(g, [0, 0, -r * 0.3, -r * 0.62], css(m('#b9a988')), 1.4); line(g, [0, 0, -r * 0.16, -r * 0.38], css(m('#b9a988')), 2.2); dot(g, 0, 0, 1.6, css(m('#4a3a2c'))); }
  function head(g, shut) {
    pt(g, 'M20 36 Q17 14 30 10 Q44 9 45.6 22 L45 30 Q46 42 42 47 Q40 42 36 41 L25 42 Q20 45 18 50 Q17.6 42 20 36 Z', HR, { sd: 2.4, hl: 1 });
    pt(g, 'M21.6 23 Q22 12.6 33 12.6 Q44.6 13 44.6 23 Q44.6 31 41 36 Q37.6 40.4 33 39 Q25 36 21.6 23 Z', SK, { sd: 2.6, hl: 0.5 }); pt(g, 'M26 31.6 Q27.6 36 31 37.6 L29 32 Z', mix(m(SK), [90, 60, 60], 0.3), FLAT);      // 꺼진 볼
    [[31.6, 25.4, 1], [40.4, 25.2, 0.86]].forEach(function (e) { g.fillStyle = 'rgba(96,84,120,.6)'; g.beginPath(); E(g, e[0], e[1] + 2.6, 3.4 * e[2], 1.7); g.fill();
      if (shut) curve(g, e[0] - 2.6 * e[2], e[1], e[0], e[1] + 2.4, e[0] + 2.6 * e[2], e[1], '#2a2030', 1.2); else { part(g, el(e[0], e[1] + 0.4, 2.5 * e[2], 1.8), '#f6f0e0', { sd: 0, hl: 0, ln: 0.5 }); dot(g, e[0] + 0.5, e[1] + 0.7, 1.15, on.is ? '#6a4fd0' : '#4a3a2c'); line(g, [e[0] - 3 * e[2], e[1] - 1, e[0] + 2.8 * e[2], e[1] - 1.2], '#2a2030', 1.4); } });
    pen(g, 'M28 20.6 Q31 18.6 34 21 M38.6 21 Q41 18.8 43.6 20', HR, 1.8); pt(g, 'M36 27 L39.4 31 L36 31.4 Z', sh1(m(SK)), FLAT); pt(g, 'M30.6 33.4 Q35 30.6 37 32.4 Q39.4 30.6 43 33 Q42 36 37 34.6 Q33 37 30.6 33.4 Z', HR, { sd: 0.6, hl: 0.5, ln: 0.8 });      // 처진 콧수염
    pt(g, 'M19 19 Q18 4 32 2.6 Q46.6 3 46.6 17 Q34 12 19 19 Z', CT, { sd: 2.6, hl: 1.2 }); pt(g, 'M17 20.6 Q32 11 48.6 17 Q50 19.6 47 20.6 Q33 15.6 19 23 Q16 22.6 17 20.6 Z', CTA, { sd: 0.6, hl: 0.8 }); part(g, circ(32, 2.4, 2.4), '#c89a48', { sd: 0.7, hl: 0.6 }); pt(g, 'M29 8 Q32 4 35 8 L36 12 L28 12.4 Z', '#c89a48', { sd: 0.8, hl: 0.6 }); dot(g, 32, 13, 1.1, css(m('#c89a48')));      // 종 모양 모자표
  }
  if (pose === 'die') { wrap(g, 17, 40, -0.2, 1, 1, function (g) { dial(g, 19); marks(g, 19); }); pt(g, 'M9 61 Q12 47 26 46 Q42 47 52 56 L55 61 Z', CT, { sd: 3, hl: 1.1 }); wrap(g, 33, 44, 0.16, 0.86, 0.86, function (g) { g.translate(-32, -26); head(g, true); }); wrap(g, 47, 58.6, 1.5, 0.5, 0.5, longHand); part(g, cap(26, 54, 42, 57, 2.8), CT, { sd: 0.8 }); part(g, circ(44, 57.4, 2.3), SK, { sd: 0.5 }); return; }
  upper(g, pose, function () { g.translate(31, 25.4); if (cast) g.rotate(0.1); dial(g, 27); marks(g, 27); });
  [[26.6, step === 1 ? 2 : 0], [36, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 1, 60 - L[1], 4.2, 2), '#2a2024', { sd: 0.5, hl: 0.7 }); });
  upper(g, pose, function () {
    var L = cast ? [12, 27, -0.5] : atk ? [18, 46, -1] : pose === 'hit' ? [16, 48, -0.6] : [13.4, 47, -0.5];
    wrap(g, L[0], L[1], L[2], 0.96, 0.96, shortHand); part(g, cap(24, 41, L[0], L[1], 2.6), sh1(m(CT)), { sd: 0.9 }); part(g, circ(L[0], L[1], 2.5), SK, { sd: 0.6 });
    pt(g, 'M25 37 Q31 35 37.6 37 Q40 46 ' + (44 + k) + ' 57 L39 60 L35 57.6 L31.6 60 L27.6 57.6 L23 60 L' + (18 + k) + ' 57 Q22.6 46 25 37 Z', CT, { sd: 3, hl: 1.2 }); pen(g, 'M31.6 41 L31.6 57', CTA, 1.2); [44, 48.6, 53].forEach(function (y) { dot(g, 29, y, 1, css(m('#e0b050'))); dot(g, 34.4, y, 1, css(m('#e0b050'))); }); pt(g, 'M24 36 L31.6 42 L39 36 L41 40 L32 46.6 L22.6 40 Z', CTA, { sd: 0.8, hl: 0.8 });
    on(16.4, 34, 0.62);
    wrap(g, 0, 0, 0, 1, 1, function (g) { g.translate(0, -1); head(g, pose === 'hit'); });
    var R = atk ? [46, 41, 1.12] : cast ? [49, 30, 0.26] : pose === 'hit' ? [43, 45, -0.3] : [49, 47, 0.16];
    wrap(g, R[0], R[1], R[2], 0.98, 0.98, longHand); part(g, cap(39, 41, R[0], R[1], 2.6), CT, { sd: 1, hl: 0.8 }); part(g, circ(R[0], R[1], 2.6), SK, { sd: 0.6, hl: 0.5 });
  });
} });

var BL = { a: '#4f8c80', A: '#2f5c56', g: '#d0a850' };
function bell(g) { pt(g, 'M12.6 43 Q10 22 16.6 13 Q22.6 7 32 7 Q41.4 7 47.4 13 Q54 22 51.4 43 Q32 48.6 12.6 43 Z', BL.a, { sd: 6, hl: 1.8, gl: function (g) { E(g, 20.4, 18, 2.4, 6, 0.3); } }); }
boss('chime', { glow: function (g, p) { halo(g, 32, 30, 32, '#7fe0d0', 0.26); halo(g, 32, 46, 24, '#8a76ff', 0.3); if (p === 'atk' || p === 'cast') [[-13, -4], [13, -4], [-7, 6], [7, 6]].forEach(function (q, i) { g.save(); g.translate(q[0], q[1]); g.beginPath(); sv('M12.6 43 Q10 22 16.6 13 Q22.6 7 32 7 Q41.4 7 47.4 13 Q54 22 51.4 43 Q32 48.6 12.6 43 Z')(g); g.fillStyle = css(rgb(i % 2 ? '#8fe8da' : '#b7a4ff'), 0.26); g.fill(); g.lineWidth = 1.2; g.strokeStyle = css(rgb(i % 2 ? '#c8fff4' : '#dccfff'), 0.8); g.stroke(); g.restore(); }); },
  lite: function (g, p, st, on) { if (p === 'die') return; halo(g, 37, 26, 15, on.is ? '#c9b4ff' : '#ffd98a', 0.45); if (p === 'atk' || p === 'cast') [9, 14, 19].forEach(function (r, i) { g.beginPath(); g.arc(32, 37, r, 0, 6.2832); g.lineWidth = 1.4; g.strokeStyle = css(rgb('#fff3cf'), 0.75 - i * 0.2); g.stroke(); }); }, draw: function (g, pose, step, on) {
  g.translate(32, 61); g.scale(0.9, 0.965); g.translate(-32, -61);
  var pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, SH = on.is ? D.a : '#4a5a86', die = pose === 'die', hug = pose !== 'atk' && pose !== 'cast', lit = on.is ? D.eye : '#ffe39a';
  function log(g) { part(g, function (g) { RR(g, -21, -4.4, 42, 8.8, 3.4); }, '#8a5f3c', { sd: 2, hl: 1.1 }); part(g, el(20, 0, 3, 4.4), '#caa070', { sd: 0.6, hl: 0 }); pen(g, 'M19.6 -1.6 Q21.4 0 19.8 1.8', '#8a5f3c', 0.7); [-11, 8].forEach(function (x) { pen(g, 'M' + x + ' -4.6 L' + (x + 0.6) + ' 4.6 M' + (x + 2) + ' -4.6 L' + (x + 2.6) + ' 4.6', '#e6d8b8', 1.2); }); }
  function top(g) {
    pen(g, 'M25 9 Q23 -1 31 -1.6 Q41 -1.4 38.6 9', ink(m(BL.g)), 5.4); pen(g, 'M25 9 Q23 -1 31 -1.6 Q41 -1.4 38.6 9', BL.g, 3.2); pt(g, 'M35 7 L35.6 -3.4 L40.4 -3.4 L41 7 Z', BL.g, { sd: 0.9, hl: 0.7 });      // 종을 거는 고리와 소리 대롱
    bell(g); pen(g, 'M17.4 14.6 Q32 9.4 46.6 14.6', BL.g, 2.4); pen(g, 'M12.8 39 Q32 44.4 51.2 39', BL.g, 3); [18, 25, 32, 39, 46].forEach(function (x) { dot(g, x, 41.2 - Math.abs(x - 32) * 0.1, 0.9, css(m('#fff0c0'))); });
    [[16.6, 0.9], [38, 1]].forEach(function (q) { [0, 1, 2].forEach(function (i) { [0, 1].forEach(function (j) { part(g, circ(q[0] + i * 4.6 + (q[0] < 32 ? 1 : 0), 18 + j * 4 - (q[0] < 32 ? i * 0.3 : -i * 0.3) + 0.6, 1.3), BL.g, { sd: 0.4, hl: 0.3, ln: 0.6 }); }); }); });      // 젖꼭지 모양 돌기 두 판
    if (pose === 'hit') { eyeX(g, 30, 29, 2.6); eyeX(g, 43, 29, 2.4); } else if (die) { pen(g, 'M26 29.4 Q29 32 32 29.6 M39.4 29.6 Q42 31.8 44.6 29.2', '#ffe39a', 1.6); } else if (!on.is) { [[29.4, 29, 3], [42.6, 28.8, 2.6]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.2), '#0f1a1c', { sd: 0, hl: 0 }); dot(g, q[0] + 0.3, q[1] + 0.5, q[2] * 0.62, css(m('#ffe39a'))); }); pen(g, 'M34 35 Q36.4 36.8 38.8 34.8', '#0f1a1c', 1.4); } else { pt(g, 'M23.6 26.6 Q30 25.4 34 30 Q28 34 23.6 26.6 Z M47.6 26 Q42 25.4 39 29.6 Q44 33 47.6 26 Z', '#0f1a1c', { sd: 0, hl: 0 }); pt(g, on.is ? 'M25 27.4 Q30 27 32.4 30 Q28.6 32 25 27.4 Z M46.6 26.8 Q42.6 26.8 40.4 29.4 Q44 31.4 46.6 26.8 Z' : 'M25 27.6 Q29 26.4 32.4 30 Q28.6 32.6 25 27.6 Z M46.6 27 Q43 26 40.4 29.4 Q43.6 32 46.6 27 Z', lit, FLAT); }
    pen(g, 'M16 21 Q14.6 30 16.4 37', lt(m(BL.a), 0.3), 1); pen(g, 'M45 34 L48.6 36.6 L46.6 39', BL.A, 1.2);
  }
  if (die) { pt(g, 'M2 60.6 Q8 54 32 54.6 Q56 54 62 60.6 Q32 63 2 60.6 Z', SH, { sd: 1.4, hl: 0.8 }); g.save(); g.translate(0, 13); top(g); g.restore(); wrap(g, 33, 58, -0.03, 0.8, 0.8, log); return; }
  tilt(g, 32, 58, pa * 0.09, function () {
    pt(g, 'M20 40 Q19 50 ' + (12 + k) + ' 58 Q18 57 20 61 Q24 57 28 61.6 Q32 57.6 36 61.6 Q40 57 44 61 Q47 57 ' + (53 + k) + ' 58 Q45 50 44 40 Z', SH, { sd: 3.4, hl: 1.2 }); part(g, el(32, 43.4, 18, 4), '#0b1214', { sd: 0, hl: 0 });
    on(12.6, 20, 0.7); top(g);
    if (hug) { wrap(g, 33, 49.6, -0.08, 1, 1, log); pen(g, 'M14 40 Q8 50 20 52.4', ink(m(SH)), 7); pen(g, 'M14 40 Q8 50 20 52.4', SH, 4.8); pen(g, 'M50 40 Q57 49 46 51.6', ink(m(SH)), 7); pen(g, 'M50 40 Q57 49 46 51.6', SH, 4.8); [[22, 52, 1], [43.6, 51, -1]].forEach(function (h) { [-1.9, 0, 1.9].forEach(function (q) { part(g, cap(h[0], h[1] + q * 0.9, h[0] + h[2] * 4, h[1] + q * 1.3 - 1, 1.2), SH, { sd: 0.3, hl: 0.4, ln: 0.7 }); }); }); }
    else { var hit = pose === 'atk'; pen(g, 'M14 40 Q4 38 ' + (hit ? '9 28' : '4 20'), ink(m(SH)), 7); pen(g, 'M14 40 Q4 38 ' + (hit ? '9 28' : '4 20'), SH, 4.8); wrap(g, hit ? 53 : 32, hit ? 38 : 53, hit ? 0.05 : 0, hit ? -0.62 : 0.9, hit ? 0.9 : 0.9, log); pen(g, 'M50 40 Q60 44 ' + (hit ? '58 38' : '61 22'), ink(m(SH)), 7); pen(g, 'M50 40 Q60 44 ' + (hit ? '58 38' : '61 22'), SH, 4.8); (hit ? [[9, 27]] : [[4, 19], [61, 21]]).forEach(function (h) { [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0] + q * 0.5, h[1], h[0] + q * 1.5, h[1] - 5.4, 1.2), SH, { sd: 0.3, hl: 0.4, ln: 0.7 }); }); }); }
  });
} });

var GK = { a: '#4f8fa6', A: '#2f5c74', h: '#86c4cc', hair: '#c25a2c', horn: '#f0dcae', wood: '#8a6444', iron: '#5c6474' };
boss('gatekeeper', { side: 13, up: 24, bust: [60, 20, 0.84], glow: function (g, W, H, p) { g.translate(16, 0); halo(g, 100, 120, 100, '#8a76ff', 0.28); if (p !== 'die') { var T0 = p === 'atk' ? [178, 150] : p === 'cast' ? [166, 44] : [170, 62]; halo(g, T0[0], T0[1], p === 'cast' ? 48 : 40, '#ff9a3e', 0.5); } }, lite: function (g, W, H, p) { g.translate(16, 0); if (p === 'die') return halo(g, 172, 196, 26, '#ffb24a', 0.5); var T0 = p === 'atk' ? [178, 150] : p === 'cast' ? [166, 44] : [170, 62]; halo(g, T0[0], T0[1], p === 'cast' ? 46 : 32, '#ffd257', 0.55); if (p === 'atk') curve(g, 130, 20, 206, 50, 194, 140, css(rgb('#ffe2a0'), 0.85), 6); }, draw: function (g, W, H, pose, on) {
  g.translate(16, 0);
  var gy = H - 8, die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk', pa = pA(pose), B = { ln: 1.8 };
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function flame(g, s) { wrap(g, 0, 0, 0, s, s, function (g) { pt(g, 'M2 -46 Q24 -26 22 -4 Q20 14 0 15 Q-20 14 -21 -5 Q-20 -18 -11 -25 Q-10 -15 -4 -17 Q4 -28 2 -46 Z', '#ff7a2e', { sd: 5, hl: 2, ln: 1.6 }); pt(g, 'M1 -24 Q13 -10 12 0 Q10 11 0 11 Q-11 10 -11 0 Q-10 -6 -5 -8 Q1 -12 1 -24 Z', LIT, FLAT); pt(g, 'M1 -9 Q6 -2 5 3 Q3 8 0 8 Q-5 7 -5 2 Q-2 1 1 -9 Z', CORE, FLAT); }); }
  function club(g, s) { pt(g, 'M-6 26 L-10 -28 Q-13 -46 0 -48 Q13 -46 10 -28 L6 26 Q0 30 -6 26 Z', '#7a5236', O(4)); [[-5, -30], [5, -22], [-4, -12], [5, -38]].forEach(function (q) { part(g, circ(q[0], q[1], 3), '#c9b48a', { sd: 0.8, hl: 0.8, ln: 1.1 }); }); pen(g, 'M-9 -42 L9 -40 M-9.4 -36 L9.6 -34', GK.iron, 3); g.save(); g.translate(0, -50); flame(g, s); g.restore(); }
  function door(g) {      // 역 뒷문: 위는 유리창, 아래는 널. 문고리가 배꼽 자리에 있다
    part(g, function (g) { RR(g, -44, -14, 88, 62, 5); }, GK.wood, O(5)); [-22, 0, 22].forEach(function (x) { pen(g, 'M' + x + ' 18 L' + x + ' 45', sh2(m(GK.wood)), 2); }); [[-36, -7], [5, -7]].forEach(function (q) { part(g, function (g) { RR(g, q[0], q[1], 31, 18, 2); }, '#f3cf7e', { sd: 2.4, hl: 1.4, ln: 1.6 }); pen(g, 'M' + (q[0] + 15.5) + ' ' + q[1] + ' L' + (q[0] + 15.5) + ' ' + (q[1] + 18), GK.wood, 2.6); }); pen(g, 'M-40 15 L40 15 M-40 40 L40 40', GK.iron, 3.4); [-36, -12, 12, 36].forEach(function (x) { dot(g, x, 15, 1.6, css(m('#d8dce6'))); dot(g, x, 40, 1.6, css(m('#d8dce6'))); }); g.beginPath(); E(g, 30, 28, 5, 6); g.lineWidth = 4.4; g.strokeStyle = css(ink(m(LIT))); g.stroke(); g.lineWidth = 2.2; g.strokeStyle = css(m('#e0b050')); g.stroke(); }
  function band(g) { pt(g, 'M-12 -5 Q0 -9 12 -5 L12 5 Q0 9 -12 5 Z', '#e2443c', { sd: 1.6, hl: 1.2, ln: 1.4 }); pt(g, 'M-3 3 Q-14 8 -15 20 Q-9 18 -7 22 Q-3 14 1 6 Z M2 4 Q12 8 10 19 Q7 16 3 19 Z', '#e2443c', { sd: 1.4, hl: 1, ln: 1.3 }); }
  function head(g) {      // 가운데 (100, 74)
    pt(g, 'M56 98 L34 94 L46 82 L28 72 L45 66 L30 48 L50 48 L42 28 L62 35 L62 14 L80 28 L88 12 L104 24 L120 12 L126 29 L146 17 L144 37 L164 34 L154 53 L172 58 L156 69 L168 82 L150 86 L156 100 L138 98 L122 60 L78 60 Z', GK.hair, O(6, 2.2));      // 불길처럼 뻗친 갈기
    pt(g, 'M92 30 Q88 8 104 -5 Q112 9 118 30 Q104 38 92 30 Z', GK.horn, O(4)); pen(g, 'M93 20 Q104 26 114 18 M95 9 Q104 14 111 7', '#b8985c', 2);      // 외뿔
    pt(g, 'M54 80 Q40 74 42 88 Q46 100 60 96 Z M146 76 Q158 70 157 84 Q153 95 142 92 Z', GK.a, O(2, 1.4));
    pt(g, 'M56 76 Q58 44 98 42 Q142 42 145 74 Q146 104 120 114 Q100 120 80 113 Q56 102 56 76 Z', GK.a, { sd: 8, hl: 2.4, ln: 1.9 });
    pt(g, 'M56 66 Q62 34 100 33 Q138 34 145 64 L132 50 L126 58 L114 46 L105 56 L93 46 L85 58 L73 49 Z', GK.hair, O(3, 1.8));
    [[91, 72, 11, 1], [125, 71, 9.6, -1]].forEach(function (e) {
      if (pose === 'hit') { pen(g, e[3] > 0 ? 'M82 66 L98 73 L82 80' : 'M134 65 L118 72 L134 79', '#14202c', 4); return; }
      if (die) { curve(g, e[0] - 10, e[1], e[0], e[1] + 8, e[0] + 10, e[1], '#14202c', 3.6); return; }
      part(g, el(e[0], e[1], e[2], e[2] * 1.04), '#fff2d0', { sd: 1.6, hl: 0, ln: 1.6 }); dot(g, e[0] + 3, e[1] + 1, on.is ? 4 : 6, '#2a1614'); dot(g, e[0] + 1.4, e[1] - 1.4, 1.8, '#fff'); });
    if (!die) pen(g, on.is ? 'M76 56 Q90 56 101 66 M139 55 Q126 56 116 65' : 'M77 60 Q88 52 100 58 M138 58 Q128 51 117 57', '#7a3216', 7);
    pt(g, 'M103 78 Q112 74 118 80 Q122 90 110 91 Q100 90 103 78 Z', GK.h, O(2, 1.2));
    if (die) pen(g, 'M92 101 Q108 110 124 99', '#14202c', 3); else { pt(g, 'M78 93 Q106 101 136 90 Q134 111 108 112 Q84 112 78 93 Z', '#3a1218', { sd: 0, hl: 0, ln: 1.8 }); pt(g, 'M82 95 L132 92 L131 98 Q106 104 84 100 Z', '#fff4dc', { sd: 0, hl: 0, ln: 1 }); pt(g, 'M84 107 L88 90 L95 110 Z M120 110 L127 88 L131 104 Z', '#fff4dc', { sd: 1.4, hl: 0, ln: 1.4 }); }      // 씩 웃는 입과 위로 솟은 엄니
    g.fillStyle = 'rgba(240,130,120,.42)'; g.beginPath(); E(g, 74, 90, 8, 5); g.fill(); if (die) { pt(g, 'M82 80 Q88 90 82 94 Q76 91 82 80 Z', '#9fd8ff', { sd: 1, hl: 0.8, ln: 1.1 }); }
  }
  if (die) {      // 털썩 앉았다. 문은 아직 두르고 있다
    pt(g, 'M34 ' + gy + ' Q26 ' + (gy - 26) + ' 60 ' + (gy - 34) + ' L142 ' + (gy - 34) + ' Q176 ' + (gy - 28) + ' 168 ' + gy + ' Z', GK.A, O(6)); pt(g, 'M58 ' + (gy - 20) + ' Q54 ' + (gy - 74) + ' 100 ' + (gy - 80) + ' Q146 ' + (gy - 74) + ' 144 ' + (gy - 20) + ' Z', GK.a, O(8));
    wrap(g, 101, gy - 34, 0, 0.94, 0.62, door); g.save(); g.translate(0, 58); head(g); g.restore(); part(g, cap(60, gy - 62, 40, gy - 22, 11), GK.a, O(4)); part(g, circ(38, gy - 14, 13), GK.a, O(3)); wrap(g, 41, gy - 30, 0.4, 1, 1, band); wrap(g, 172, gy - 14, 1.62, 0.7, 0.7, function (g) { club(g, 0.42); }); part(g, cap(142, gy - 60, 154, gy - 22, 11), GK.a, O(4)); return; }
  [[72, 0], [128, 1]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 17, gy - 50, 34, 44, 12); }, L[1] ? GK.a : sh1(m(GK.a)), O(5)); pt(g, 'M' + (L[0] - 22) + ' ' + gy + ' Q' + (L[0] - 22) + ' ' + (gy - 17) + ' ' + L[0] + ' ' + (gy - 17) + ' Q' + (L[0] + 26) + ' ' + (gy - 16) + ' ' + (L[0] + 27) + ' ' + gy + ' Z', L[1] ? GK.a : sh1(m(GK.a)), O(3)); [-10, 3, 15].forEach(function (x) { part(g, circ(L[0] + x + 4, gy - 4, 4.4), GK.h, { sd: 1, hl: 1, ln: 1.2 }); }); });
  g.save(); g.translate(100, gy - 40); g.rotate(pa * 0.08); g.translate(-100, -(gy - 40));
  var Lh = cast ? [22, 84] : atk ? [40, 150] : pose === 'hit' ? [24, 130] : [30, 158];
  part(g, cap(52, 118, (52 + Lh[0]) / 2 - 7, (118 + Lh[1]) / 2, 15), sh1(m(GK.a)), O(4)); part(g, cap((52 + Lh[0]) / 2 - 7, (118 + Lh[1]) / 2, Lh[0], Lh[1], 12.6), sh1(m(GK.a)), O(4)); pt(g, 'M' + (Lh[0] - 15) + ' ' + (Lh[1] + 2) + ' Q' + (Lh[0] - 15) + ' ' + (Lh[1] - 14) + ' ' + Lh[0] + ' ' + (Lh[1] - 13) + ' Q' + (Lh[0] + 16) + ' ' + (Lh[1] - 12) + ' ' + (Lh[0] + 14) + ' ' + (Lh[1] + 4) + ' Q' + (Lh[0] + 4) + ' ' + (Lh[1] + 17) + ' ' + (Lh[0] - 15) + ' ' + (Lh[1] + 2) + ' Z', sh1(m(GK.a)), O(3)); pen(g, 'M' + (Lh[0] - 6) + ' ' + (Lh[1] + 6) + ' L' + (Lh[0] - 6) + ' ' + Lh[1] + ' M' + (Lh[0] + 3) + ' ' + (Lh[1] + 7) + ' L' + (Lh[0] + 3) + ' ' + Lh[1], ink(m(GK.a)), 1.8);
  pt(g, 'M44 128 Q46 98 100 96 Q154 98 156 128 Q160 156 146 178 Q100 190 54 178 Q40 156 44 128 Z', GK.a, { sd: 9, hl: 2.6, ln: 2 }); pen(g, 'M70 128 Q82 138 96 130 M106 130 Q118 138 132 127', GK.A, 2.6); pen(g, 'M96 140 Q90 148 100 150 Q110 148 104 140 M92 118 L88 124 M110 118 L114 124 M101 119 L101 126', GK.A, 2.4);
  pt(g, 'M42 158 Q100 176 158 158 L158 170 Q100 188 42 170 Z', '#efe4cc', O(3)); wrap(g, 101, 178, 0, 0.98, 0.72, door); [[60, 162], [142, 162]].forEach(function (q) { pt(g, 'M' + (q[0] - 8) + ' ' + (q[1] - 4) + ' L' + (q[0] + 8) + ' ' + (q[1] - 4) + ' L' + (q[0] + 6) + ' ' + (q[1] + 18) + ' L' + (q[0] - 6) + ' ' + (q[1] + 18) + ' Z', '#efe4cc', O(2, 1.4)); });      // 문을 묶은 무명 띠
  on(22, 112, 1.9);
  g.save(); g.translate(0, 11); head(g); g.restore();
  var R0 = atk ? [162, 142, 1.3] : cast ? [160, 104, 0.1] : pose === 'hit' ? [160, 128, 0.42] : [162, 122, 0.14];
  g.save(); g.translate(R0[0], R0[1]); g.rotate(R0[2]); club(g, cast ? 0.98 : 0.82); g.restore();
  part(g, cap(148, 120, (148 + R0[0]) / 2 + 9, (124 + R0[1]) / 2 + 12, 15), GK.a, O(5)); part(g, cap((148 + R0[0]) / 2 + 9, (124 + R0[1]) / 2 + 12, R0[0], R0[1], 12.6), GK.a, O(4)); part(g, circ(R0[0], R0[1], 14), GK.a, O(4)); pen(g, 'M' + (R0[0] - 8) + ' ' + (R0[1] - 6) + ' L' + (R0[0] + 5) + ' ' + (R0[1] - 8) + ' M' + (R0[0] - 9) + ' ' + R0[1] + ' L' + (R0[0] + 6) + ' ' + (R0[1] - 1) + ' M' + (R0[0] - 8) + ' ' + (R0[1] + 6) + ' L' + (R0[0] + 5) + ' ' + (R0[1] + 6), ink(m(GK.a)), 1.8);
  wrap(g, (R0[0] * 0.62 + (148 + R0[0]) / 2 * 0.38 + 4), (R0[1] * 0.62 + ((124 + R0[1]) / 2 + 12) * 0.38 + 6), 0.3, 0.96, 0.96, band);
  g.restore();
} });

boss('swarm', { side: 10, up: 16, bust: [92, 24, 0.86], glow: function (g, W, H, p) { halo(g, 104, 96, 96, '#8a76ff', 0.28); }, lite: function (g, W, H, p) { var L = p === 'die' ? [158, 168] : p === 'atk' ? [168, 146] : [158, 150]; halo(g, L[0], L[1], p === 'cast' ? 48 : 36, '#ffd257', 0.62); if (p === 'cast' || p === 'atk') [0, 1, 2].forEach(function (i) { curve(g, 16 + i * 14, 34 - i * 8, 4 + i * 12, 70, 20 + i * 12, 104 + i * 8, css(rgb('#dfe9ff'), 0.7 - i * 0.15), 3); }); }, draw: function (g, W, H, pose, on) {
  var FA = '#6f7a86', FD = '#3a4350', FB = '#4f8f86', EY = '#b8443c', WG = '#cfdcea', pa = pA(pose), die = pose === 'die', gy = H - 8, up = pose === 'cast' ? -0.34 : pose === 'atk' ? 0.22 : pose === 'hit' ? 0.4 : 0;
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function lantern(g) { pen(g, 'M-11 -14 Q0 -34 11 -14', '#5a4030', 3); pt(g, 'M-15 -15 L15 -15 L19 18 L-19 18 Z', '#6a4a30', O(2)); pt(g, 'M-11 -11 L11 -11 L14.6 14 L-14.6 14 Z', LIT, { sd: 0, hl: 0, ln: 1.2 }); ember(g, 0, 4, 1.7, '#ff9a2e'); pt(g, 'M-19 -14 Q0 -27 19 -14 L16 -10 L-16 -10 Z', '#8a6444', O(1.6)); part(g, function (g) { RR(g, -21, 16, 42, 7, 3); }, '#8a6444', O(1.4)); if (on.is) pen(g, 'M-22 -4 Q0 6 21 -6 M-20 12 Q2 2 23 10 M-6 -22 Q4 0 -4 24', '#1a1228', 2.4); }
  function wing(g, a, s, c) { wrap(g, 82, 76, a, s * 0.86, s * 0.86, function (g) { pt(g, 'M4 2 Q-18 -26 -58 -52 Q-80 -62 -84 -44 Q-84 -20 -52 -6 Q-22 6 4 8 Z', c, { sd: 5, hl: 2.4, ln: 1.6 }); pen(g, 'M0 2 Q-30 -20 -70 -46 M-4 4 Q-34 -8 -78 -34 M-36 -20 L-44 -8 M-54 -32 L-64 -20', '#7d90a8', 1.8); if (on.is) pen(g, 'M-20 -22 Q-26 -8 -20 3 M-26 -26 Q-34 -10 -28 2 M-60 -50 Q-60 -26 -50 -6', '#1a1228', 2.6); }); }
  function leg(l, w) { pen(g, l, ink(m(FD)), w + 3.4); pen(g, l, FD, w); }
  function eyeP(x, y, rx, ry, a) { part(g, el(x, y, rx, ry, a), EY, { sd: 7, hl: 2.6, ln: 2 }); g.save(); g.beginPath(); E(g, x, y, rx - 1.6, ry - 1.6, a); g.clip(); for (var i = -4; i <= 4; i++) for (var j = -4; j <= 4; j++) dot(g, x + i * 8 + (j % 2 ? 4 : 0), y + j * 7, 1.5, css(m('#e88a6a'), 0.8)); g.restore(); part(g, el(x - rx * 0.34, y - ry * 0.42, rx * 0.26, ry * 0.18, -0.5), '#ffe9dc', FLAT); }
  function head() {
    pt(g, 'M118 56 Q124 34 146 32 Q172 32 180 54 Q184 82 164 94 Q142 102 126 90 Q114 76 118 56 Z', FA, O(6)); eyeP(136, 60, 20, 26, 0.14); eyeP(171, 60, 15, 23, -0.12);
    if (pose === 'hit') { pen(g, 'M126 52 L146 60 L126 68 M180 52 L164 60 L180 68', '#ffe9dc', 4); }
    pen(g, 'M150 38 Q148 22 138 16 M160 38 Q164 22 174 18', FD, 3.4); pt(g, 'M150 86 L162 86 L165 100 Q170 104 166 108 Q156 112 150 107 Q147 103 151 100 Z', FD, O(2, 1.4)); }
  if (die) {      // 내려앉아 등불을 품고 앞발을 비빈다
    g.save(); g.translate(0, 62); wing(g, 0.6, 0.96, sh1(m(WG))); pt(g, 'M10 104 Q12 72 48 68 Q84 68 92 98 Q92 121 74 121 L24 121 Q10 120 10 104 Z', FB, O(7)); pen(g, 'M32 74 Q26 94 34 118 M52 70 Q46 94 54 119', sh2(m(FB)), 3); pt(g, 'M56 100 Q60 66 98 64 Q128 68 130 98 Q130 121 112 121 L74 121 Q56 121 56 100 Z', FA, O(7)); wing(g, 0.36, 0.96, WG); g.restore(); g.save(); g.translate(-10, 66); head(); g.restore(); g.save(); g.translate(164, gy - 24); lantern(g); g.restore(); leg('M112 ' + (gy - 22) + ' Q130 ' + (gy - 30) + ' 148 ' + (gy - 10), 5); leg('M120 ' + (gy - 8) + ' Q136 ' + (gy - 20) + ' 146 ' + (gy - 18), 5); return; }
  g.save(); g.translate(100, 96); g.rotate(pa * 0.1); g.translate(-100, -96);
  wing(g, up + 0.34, 1, sh1(m(WG)));
  leg('M66 112 Q48 130 56 146 L46 166', 5); leg('M84 118 Q74 140 84 154 L78 174', 5); leg('M100 118 Q98 140 110 150 L108 170', 5);
  pt(g, 'M12 104 Q10 80 34 68 Q64 58 86 78 Q94 100 78 116 Q50 134 26 126 Q12 118 12 104 Z', FB, { sd: 8, hl: 2.6, ln: 2, gl: function (g) { E(g, 34, 82, 9, 4, -0.5); } }); pen(g, 'M34 70 Q26 96 36 127 M52 64 Q44 94 54 127 M70 66 Q64 94 72 120', sh2(m(FB)), 3); [[20, 96], [16, 110], [30, 124], [46, 129], [62, 126]].forEach(function (q) { pen(g, 'M' + q[0] + ' ' + q[1] + ' L' + (q[0] - 6) + ' ' + (q[1] + 7), FD, 2); });      // 배
  pt(g, 'M60 92 Q58 62 92 54 Q124 52 130 78 Q132 106 108 120 Q80 126 66 112 Q60 104 60 92 Z', FA, { sd: 8, hl: 2.6, ln: 2 }); pen(g, 'M78 62 Q70 84 76 108 M94 57 Q88 82 92 112 M110 58 Q106 80 110 104', FD, 4); [[72, 66], [84, 58], [98, 54], [112, 54]].forEach(function (q) { pen(g, 'M' + q[0] + ' ' + q[1] + ' L' + (q[0] - 5) + ' ' + (q[1] - 9), FD, 2.4); });
  wing(g, up, 1.08, WG); on(100, 42, 1.9); head();
  var L = pose === 'atk' ? [168, 142] : [158, 146]; pen(g, 'M112 104 Q120 134 ' + (L[0] - 22) + ' ' + (L[1] + 2), ink(m(FD)), 9); g.save(); g.translate(L[0], L[1]); g.rotate(pa * 0.12); g.scale(1.08, 1.08); lantern(g); g.restore(); leg('M112 104 Q118 136 ' + (L[0] - 12) + ' ' + (L[1] + 8), 5.6); leg('M126 100 Q190 104 ' + (L[0] + 26) + ' ' + (L[1] - 12) + ' L' + (L[0] + 12) + ' ' + (L[1] + 6), 5.6); [[L[0] - 11, L[1] + 8], [L[0] + 12, L[1] + 6]].forEach(function (q) { part(g, circ(q[0], q[1], 5), FD, O(1.4, 1.2)); });
  if (on.is) pen(g, 'M' + (L[0] - 18) + ' ' + (L[1] + 24) + ' Q' + (L[0] - 30) + ' ' + (L[1] + 34) + ' ' + (L[0] - 24) + ' ' + (L[1] + 40) + ' M' + (L[0] + 14) + ' ' + (L[1] + 24) + ' Q' + (L[0] + 22) + ' ' + (L[1] + 34) + ' ' + (L[0] + 12) + ' ' + (L[1] + 42), '#1a1228', 2.6);
  g.restore();
} });



boss('fb_dawn', { side: 7, up: 24, bust: [84, 20, 0.9], glow: function (g, W, H, p) { halo(g, 92, 100, 84, '#8a76ff', 0.3); halo(g, 60, 60, 50, '#a06bff', 0.34); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 118, 132, 22, '#ffb23e', 0.6); halo(g, 137, 70, p === 'cast' ? 46 : 32, '#ffb23e', 0.62); halo(g, 152, 98, 22, '#ff8a3e', 0.4); }, draw: function (g, W, H, pose) {
  var gy = H - 8, B = '#3a2d60', B2 = '#241b42', GR = '#8d86a8', pa = pA(pose), cast = pose === 'cast', open = cast || pose === 'atk';
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function tuft(x, y, a, s, i) { wrap(g, x, y, a, s, s, function (g) { pt(g, 'M-12 10 Q-18 -8 -6 -18 Q-7 -10 -2 -8 Q0 -20 9 -28 Q7 -14 12 -8 Q17 2 12 10 Z', i % 2 ? '#a06bff' : '#7d4fe0', { sd: 3, hl: 1.4, ln: 1.6 }); pt(g, 'M-6 10 Q-8 0 0 -8 Q8 0 6 10 Z', '#ff9a4a', FLAT); }); }
  function headP() {
    [[84, 74, -0.9, 1.1], [82, 54, -0.62, 1.2], [94, 38, -0.3, 1.2], [110, 35, 0, 1]].forEach(function (t, i) { tuft(t[0], t[1], t[2], t[3], i); });
    pt(g, 'M94 50 L84 20 L112 36 Z', B, O(3)); pt(g, 'M126 36 L142 12 L146 26 L140 28 L150 34 L146 50 Z', B, O(3));      // 한쪽 귀는 이가 나갔다
    pt(g, 'M88 74 Q86 38 118 32 Q146 30 152 54 Q172 60 176 74 Q176 88 160 92 L150 94 Q142 116 116 112 Q92 104 88 74 Z', B, O(8, 2.4));
    if (open) { pt(g, 'M120 92 Q146 96 172 86 Q170 118 142 122 Q122 118 120 92 Z', '#1c0f1e', { sd: 0, hl: 0, ln: 1.8 }); ember(g, 144, 110, 1.9, '#ff9a2e'); pt(g, 'M122 92 L128 106 L135 94 L142 107 L149 93 L156 105 L162 90 L167 100 L172 86 Z', '#f6efe0', { sd: 0, hl: 0, ln: 1.2 }); pt(g, 'M118 98 Q124 126 146 128 Q166 124 172 100 Q166 116 146 118 Q126 116 118 98 Z', B, O(2.4)); }
    else { pt(g, 'M116 96 Q144 106 174 86 Q172 106 146 111 Q124 111 116 96 Z', B, O(3)); pt(g, 'M118 96 Q146 104 173 87 L168 95 L164 91 L158 100 L152 95 L146 103 L139 97 L132 103 L127 97 Z', '#f6efe0', { sd: 0, hl: 0, ln: 1.2 }); }
    pt(g, 'M146 66 Q166 60 175 72 Q177 84 162 88 Q146 90 142 80 Z', GR, O(3)); [[152, 80], [158, 84], [163, 79]].forEach(function (q) { dot(g, q[0], q[1], 1.2, css(m(B2))); }); part(g, el(172, 69, 6, 5), '#120c1e', { sd: 1, hl: 1.2, ln: 1.2 }); pt(g, 'M112 104 L108 120 L118 113 L122 126 L128 114 Z', GR, O(2, 1.2));      // 센 주둥이
    if (pose === 'die') { pen(g, 'M126 66 Q134 72 142 66', '#f6efe0', 3); } else { part(g, function (g) { for (var i = 0; i < 24; i++) { var q = i / 24 * 6.2832, k = i % 2 ? 11 : 15.6; g[i ? 'lineTo' : 'moveTo'](135 + Math.cos(q) * k, 66 + Math.sin(q) * k); } g.closePath(); }, '#ff9a2e', { sd: 2, hl: 1, ln: 1.5 }); dot(g, 135, 66, pose === 'hit' ? 6 : 9.6, css(m(LIT))); dot(g, 134, 65, 5, css(m(CORE))); pt(g, 'M136 58 Q140 66 136 74 Q132.6 66 136 58 Z', '#3a1408', FLAT); pen(g, 'M116 50 Q130 46 150 58', B2, 6); }      // 해가 된 눈
    pen(g, 'M98 72 Q105 77 112 72', B2, 3.4); pen(g, 'M96 54 L114 88 M101 62 L95 65 M107 73 L101 77 M112 82 L106 86', '#c9a7d8', 2.2);      // 감긴 눈과 흉터
  }
  if (pose === 'die') { tuft(28, gy - 30, -0.3, 0.8, 0); tuft(48, gy - 34, 0, 0.8, 1); pt(g, 'M8 ' + gy + ' Q8 ' + (gy - 32) + ' 44 ' + (gy - 34) + ' Q90 ' + (gy - 40) + ' 110 ' + (gy - 20) + ' L112 ' + gy + ' Z', B, O(6)); g.save(); g.translate(-14, 30); headP(); g.restore(); return; }
  function leg(x, c, k) { pt(g, 'M' + (x - 11) + ' 96 Q' + (x - 13) + ' 118 ' + (x - 8 - k) + ' ' + (gy - 10) + ' L' + (x + 10) + ' ' + (gy - 10) + ' Q' + (x + 12) + ' 116 ' + (x + 12) + ' 98 Z', c, O(4)); pt(g, 'M' + (x - 12 - k) + ' ' + gy + ' Q' + (x - 12 - k) + ' ' + (gy - 14) + ' ' + x + ' ' + (gy - 14) + ' Q' + (x + 18) + ' ' + (gy - 14) + ' ' + (x + 19) + ' ' + gy + ' Z', c, O(2.4)); [3, 10].forEach(function (q) { pen(g, 'M' + (x + q) + ' ' + (gy - 8) + ' L' + (x + q) + ' ' + (gy - 1), ink(m(c)), 1.6); }); }
  leg(46, sh1(m(B2)), 3); leg(98, sh1(m(B2)), 0);
  g.save(); g.translate(50, gy - 10); g.rotate(pa * 0.06 - (cast ? 0.06 : 0)); g.translate(-50, -(gy - 10));
  pt(g, 'M26 88 Q6 84 8 58 Q12 36 30 40 Q42 48 34 60 Q26 62 24 54 Q16 70 36 80 Z', B, O(4)); tuft(33, 44, 0.3, 0.8, 1);
  [[30, 72, -0.4, 1], [46, 64, -0.2, 1.24], [62, 62, 0, 1.36], [78, 62, 0.1, 1.2]].forEach(function (t, i) { tuft(t[0], t[1], t[2], t[3], i); });
  leg(26, B, 4); leg(116, B, 0);
  pt(g, 'M14 96 Q12 70 44 70 Q90 60 122 76 Q134 100 114 116 Q74 124 36 120 Q16 116 14 96 Z', B, { sd: 8, hl: 2.6, ln: 2 }); pen(g, 'M36 86 L46 96 L40 106 M58 80 L66 92 L60 102 L66 112 M80 80 L88 92 L82 102', '#ff8a3e', 3);
  pt(g, 'M100 66 Q92 92 104 116 L116 114 Q106 92 112 66 Z', '#8a6a4a', O(2.4)); [[101, 80], [102, 94], [106, 107]].forEach(function (q) { dot(g, q[0], q[1], 2, css(m('#d8dce6'))); }); [[108, 122], [112, 131]].forEach(function (q, i) { g.beginPath(); E(g, q[0], q[1], 4, 5.4, 0.3); g.lineWidth = 4.6; g.strokeStyle = css(ink(m('#8b8fa8'))); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = css(m('#a9adc4')); g.stroke(); });      // 끊어진 목줄
  g.save(); g.translate(104, 92); g.rotate(cast ? -0.22 : pa * 0.08); g.translate(-104, -92); headP(); g.restore(); g.restore();
} });

boss('fb_mire', { side: 9, up: 20, bust: [44, 74, 0.72], glow: function (g, W, H, p) { halo(g, 100, 130, 98, '#8a76ff', 0.3); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 100, 176, 34, '#ffd257', 0.5); var y = p === 'atk' ? 84 : 60; halo(g, 146, y, p === 'cast' ? 52 : 46, '#ffd257', 0.66); var q = g.createLinearGradient(0, y, 0, y + 90); q.addColorStop(0, css(rgb('#ffe39a'), 0.42)); q.addColorStop(1, css(rgb('#ffe39a'), 0)); g.beginPath(); poly(g, [134, y + 4, 158, y + 4, 186, y + 90, 108, y + 90]); g.fillStyle = q; g.fill(); }, draw: function (g, W, H, pose) {
  var gy = H - 8, WA = '#33305e', WB = '#221d44', WL = '#5a63a0', PO = '#5c6a74', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk', die = pose === 'die', ly = atk ? 76 : 52;
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function lampPost(x) { var d = 'M' + x + ' 132 L' + x + ' 46 Q' + x + ' 16 104 14 Q142 12 146 ' + (ly - 14); pen(g, d, ink(m(PO)), 13); pen(g, d, PO, 8.6); pen(g, 'M' + (x - 2) + ' 128 L' + (x - 2) + ' 48', lt(m(PO), 0.4), 1.8); part(g, function (g) { RR(g, x - 8, 92, 16, 9, 3); }, PO, O(2)); part(g, function (g) { RR(g, x - 7, 50, 14, 7, 3); }, PO, O(2)); pt(g, 'M' + (x - 4) + ' 74 L' + (x - 26) + ' 70 L' + (x - 26) + ' 86 L' + (x - 4) + ' 84 Z', '#8a94a8', O(2)); pen(g, 'M' + (x - 21) + ' 76 L' + (x - 10) + ' 77 M' + (x - 21) + ' 80 L' + (x - 13) + ' 80.6', '#5c6a74', 1.6); wrap(g, 146, ly, pa * 0.12, 1, 1, function (g) { part(g, el(0, 8, 15, 9), LIT, { sd: 2, hl: 0, ln: 1.6 }); dot(g, 0, 9, 6, css(m(CORE))); pt(g, 'M-20 8 Q-18 -12 0 -14 Q18 -12 20 8 Q0 2 -20 8 Z', PO, O(3)); }); }      // 가로등
  function umbrella(g) { pen(g, 'M0 0 L4 30 Q4 38 -3 36', '#3a2a24', 4); pt(g, 'M-26 6 Q-24 -20 0 -22 Q24 -20 26 6 Q19 0 13 6 Q7 0 0 6 Q-7 0 -13 6 Q-19 0 -26 6 Z', '#c8443e', O(4)); pen(g, 'M0 -21 L0 4 M0 -21 Q-13 -12 -13 4 M0 -21 Q13 -12 13 4', '#8a2a2a', 1.6); }
  function shoe(g) { pt(g, 'M-14 -6 Q-10 -10 -4 -7 Q2 0 14 1 Q18 8 10 9 L-13 9 Q-17 2 -14 -6 Z', '#f0ead8', O(2, 1.4)); pt(g, 'M-12 -4 Q-9 -7 -5 -5 Q-4 -1 0 1 L-12 1 Z', '#4a5a86', { flat: 1, ln: 0.8 }); }
  function ball(g) { part(g, circ(0, 0, 11), '#e6b84a', O(3)); pen(g, 'M-10 -3 Q0 4 10 -3 M-2 -10.6 Q-6 0 -1 10.6', '#8a5a24', 1.8); }
  if (die) { pt(g, 'M6 ' + gy + ' Q12 ' + (gy - 18) + ' 50 ' + (gy - 20) + ' Q100 ' + (gy - 28) + ' 150 ' + (gy - 18) + ' Q188 ' + (gy - 14) + ' 192 ' + gy + ' Z', WA, O(5)); pen(g, 'M70 ' + (gy - 12) + ' Q78 ' + (gy - 6) + ' 86 ' + (gy - 12) + ' M112 ' + (gy - 12) + ' Q120 ' + (gy - 6) + ' 128 ' + (gy - 12), D.eye, 3); wrap(g, 44, gy - 38, -0.3, 1, 1, umbrella); wrap(g, 100, gy - 30, 0.1, 1, 1, shoe); wrap(g, 150, gy - 28, 0, 1, 1, ball); return; }
  g.save(); g.translate(100, gy); g.rotate(pa * 0.05); if (cast) g.scale(0.97, 1.05); g.translate(-100, -gy);
  lampPost(52);
  pt(g, 'M8 ' + gy + ' Q2 ' + (gy - 40) + ' 22 ' + (gy - 62) + ' Q34 98 74 88 Q96 74 128 88 Q164 98 176 ' + (gy - 58) + ' Q196 ' + (gy - 34) + ' 190 ' + gy + ' Q170 ' + (gy - 10) + ' 154 ' + gy + ' Q134 ' + (gy - 10) + ' 116 ' + gy + ' Q98 ' + (gy - 10) + ' 78 ' + gy + ' Q58 ' + (gy - 10) + ' 40 ' + gy + ' Q24 ' + (gy - 10) + ' 8 ' + gy + ' Z', WA, { sd: 12, hl: 3, ln: 2 });
  pen(g, 'M30 ' + (gy - 44) + ' Q36 112 62 102 M24 ' + (gy - 22) + ' Q38 ' + (gy - 30) + ' 52 ' + (gy - 22) + ' M148 ' + (gy - 20) + ' Q160 ' + (gy - 28) + ' 174 ' + (gy - 20), WL, 3);

  if (pose === 'hit') { eyeX(g, 88, 118, 7); eyeX(g, 134, 117, 6.4); } else eyes(g, 112, 118, 3.1, pose);
  var o = atk || cast ? 12 : 0; pt(g, 'M52 142 Q108 160 172 138 Q172 ' + (172 + o * 0.6) + ' 112 ' + (177 + o * 0.6) + ' Q58 ' + (174 + o * 0.6) + ' 52 142 Z', '#0c0918', { sd: 0, hl: 0, ln: 2 }); pt(g, 'M55 143.6 L64 160 L74 148.4 L86 165 L98 151 L111 167 L123 150 L136 163 L147 146.6 L158 157 L169 139.6 Q112 160 55 143.6 Z', D.eye, { sd: 0, hl: 0, ln: 1.4 }); if (o) pt(g, 'M70 178 L80 165 L90 180 L102 168 L114 183 L126 168 L138 178 L148 164 L154 172 Q112 192 70 178 Z', D.eye, { sd: 0, hl: 0, ln: 1.4 });

  wrap(g, 30, 118, -0.36, 0.96, 0.96, umbrella); wrap(g, 172, 122 - (cast ? 8 : 0), 0.3, 1, 1, ball); wrap(g, 38, gy - 16, -0.12, 1.05, 1.05, shoe);
  g.restore();
} });

boss('fb_spire', { side: 14, up: 21, bust: [32, 24, 0.86], glow: function (g, W, H, p) { halo(g, 88, 90, 86, '#8a76ff', 0.34); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 104, 172, 34, '#ffd257', 0.6); halo(g, 92, 38, p === 'cast' ? 58 : 36, '#ffe08a', 0.66); if (p === 'atk' || p === 'cast') { var q = g.createLinearGradient(100, 0, 176, 0); q.addColorStop(0, css(rgb('#ffeeb0'), 0.6)); q.addColorStop(1, css(rgb('#ffeeb0'), 0)); g.beginPath(); poly(g, [98, 34, 98, 44, 176, 84, 176, 10]); g.fillStyle = q; g.fill(); } halo(g, p === 'atk' ? 160 : 150, p === 'atk' ? 116 : p === 'cast' ? 58 : 158, 20, '#ff6a5a', 0.6); }, draw: function (g, W, H, pose) {
  g.translate(0, 4);
  var gy = H - 12, CA = '#3f4c8a', CB = '#272c58', ST = '#e8dcc0', IR = '#8b8fa8', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk';
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function win(x, y, w, h, i) { part(g, function (g) { RR(g, x, y, w, h, 3); }, '#ffd77a', { sd: 2, hl: 0, ln: 1.5 }); pt(g, 'M' + (x + 2) + ' ' + (y + h) + ' Q' + (x + 2) + ' ' + (y + 5) + ' ' + (x + w / 2) + ' ' + (y + 5) + ' Q' + (x + w - 2) + ' ' + (y + 5) + ' ' + (x + w - 2) + ' ' + (y + h) + ' Z', '#1a1430', FLAT); dot(g, x + w / 2 - 2.6, y + h * 0.62, 1.4, '#fff'); dot(g, x + w / 2 + 2.6, y + h * 0.62, 1.4, '#fff'); }      // 손님
  function car(x, y, w, h, n) { part(g, function (g) { RR(g, x, y, w, h, 9); }, CA, O(6, 2.4)); part(g, function (g) { RR(g, x, y + h - 12, w, 6, 1); }, ST, { sd: 1, hl: 0, ln: 1 }); for (var i = 0; i < n; i++) win(x + 7 + i * ((w - 12) / n), y + 8, (w - 12) / n - 5, h - 25, i); }
  function front(g) {      // 가운데 (92, 62): 기차 앞머리
    pt(g, 'M44 100 L42 44 Q44 18 68 14 L116 14 Q140 18 142 44 L140 100 Q132 112 92 113 Q52 112 44 100 Z', CA, { sd: 8, hl: 2.6, ln: 2 }); pt(g, 'M43 76 Q92 88 141 76 L141 86 Q92 98 43 86 Z', ST, { sd: 1.6, hl: 0, ln: 1.2 }); pt(g, 'M60 14 Q62 4 74 3 L110 3 Q122 4 124 14 Z', CB, O(2));
    pt(g, 'M50 46 Q52 34 66 32 L87 32 L87 72 Q66 71 51 66 Z M97 32 L119 32 Q132 34 134 46 L133 66 Q118 71 97 72 Z', '#120d22', { sd: 0, hl: 0, ln: 2 });
    if (pose === 'hit' || pose === 'die') { pen(g, 'M58 48 L80 54 L58 62 M126 48 L104 54 L126 62', '#ffd77a', 4); } else { pt(g, 'M54 40 Q74 42 84 58 Q72 70 55 62 Z M130 40 Q111 42 100 58 Q112 70 129 62 Z', '#ffe08a', FLAT); pt(g, 'M71 47 Q76 56 71 65 Q66 57 71 47 Z M113 47 Q118 56 113 65 Q108 57 113 47 Z', '#3a1430', FLAT); }      // 앞창이 곧 눈
    pen(g, 'M56 70 L82 58 M128 70 L102 58', IR, 2);      // 빗물닦개
    part(g, circ(92, 23, 11), IR, O(2)); dot(g, 92, 23, 8, css(m('#ffe9a0'))); dot(g, 91, 22, 4, css(m('#fffdf0')));
    pt(g, 'M54 92 Q92 104 130 92 L124 116 Q92 126 60 116 Z', '#120d22', { sd: 0, hl: 0, ln: 2 }); pt(g, 'M56 93 L64 107 L72 97 L81 111 L92 99 L103 111 L112 97 L120 107 L128 93 Q92 104 56 93 Z M66 118 L73 108 L82 121 L92 111 L102 121 L111 108 L118 118 Q92 125 66 118 Z', IR, { sd: 1, hl: 1, ln: 1.3 }); [[50, 82], [134, 82]].forEach(function (q) { part(g, circ(q[0], q[1], 4.4), '#e0483e', { sd: 1.2, hl: 1, ln: 1.3 }); });      // 배장기 이빨과 붉은 등
  }
  function lamp(g) { pen(g, 'M-7 -14 Q0 -26 7 -14', IR, 2.6); part(g, function (g) { RR(g, -10, -14, 20, 26, 5); }, CB, O(2)); part(g, circ(0, -1, 7), '#ff5a48', { sd: 1.6, hl: 1, ln: 1.4 }); dot(g, -1.6, -2.6, 2.4, css(m('#ffd9c8'))); }
  function strap(x, y, l) { pen(g, 'M' + x + ' ' + y + ' L' + (x + 1) + ' ' + (y + l), '#6a5a48', 3); g.beginPath(); E(g, x + 1, y + l + 6.4, 6.4, 6.4); g.lineWidth = 5; g.strokeStyle = css(ink(m(ST))); g.stroke(); g.lineWidth = 2.8; g.strokeStyle = css(m(ST)); g.stroke(); }
  if (pose === 'die') { pt(g, 'M10 ' + gy + ' Q20 ' + (gy - 18) + ' 60 ' + (gy - 14) + ' L130 ' + (gy - 14) + ' Q164 ' + (gy - 16) + ' 168 ' + gy + ' Z', D.a, O(3)); g.save(); g.translate(18, gy - 38); g.rotate(-0.12); car(0, 0, 62, 36, 3); g.restore(); g.save(); g.translate(102, gy - 48); g.rotate(0.16); g.scale(0.8, 0.8); g.translate(-92, -62); front(g); g.restore(); return; }
  g.save(); g.translate(88, gy); g.rotate(pa * 0.07); if (cast) g.scale(0.98, 1.02); g.translate(-88, -gy);
  pt(g, 'M54 176 Q32 180 18 ' + gy + ' Q34 ' + (gy - 8) + ' 44 ' + gy + ' Q58 ' + (gy - 10) + ' 72 ' + gy + ' Q88 ' + (gy - 10) + ' 104 ' + gy + ' Q118 ' + (gy - 10) + ' 132 ' + gy + ' Q146 ' + (gy - 10) + ' 160 ' + gy + ' Q148 178 122 172 Z', D.a, O(5)); pen(g, 'M34 ' + (gy - 6) + ' Q40 186 56 184 M140 ' + (gy - 8) + ' Q134 184 122 184', D.h, 3);
  g.save(); g.translate(86, 172); g.rotate(-0.08); car(-34, -16, 68, 34, 3); g.restore();

  var A1 = cast ? [18, 74] : atk ? [22, 128] : [20, 138]; pen(g, 'M58 122 Q26 112 ' + A1[0] + ' ' + A1[1], ink(m(D.a)), 17); pen(g, 'M58 122 Q26 112 ' + A1[0] + ' ' + A1[1], D.a, 13); [-9, 1, 11].forEach(function (x, i) { strap(A1[0] + x, A1[1] + 4, 14 + (i % 2) * 7); }); part(g, circ(A1[0], A1[1], 10), D.A, O(2.4, 1.6));
  g.save(); g.translate(90, 136); g.rotate(0.07); car(-40, -20, 80, 40, 3); g.restore();
  g.save(); g.translate(92, 110); g.rotate(pose === 'hit' ? -0.12 : atk ? 0.12 : 0); g.translate(-92, -110); front(g); g.restore();
  var A2 = cast ? [150, 80] : atk ? [160, 98] : [150, 136]; pen(g, 'M126 124 Q148 112 ' + A2[0] + ' ' + A2[1], ink(m(D.a)), 17); pen(g, 'M126 124 Q148 112 ' + A2[0] + ' ' + A2[1], D.h, 13); g.save(); g.translate(A2[0], A2[1] + (cast ? -20 : 20)); lamp(g); g.restore(); part(g, circ(A2[0], A2[1], 10), D.A, O(2.4, 1.6));
  g.restore();
} });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;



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


function knight(k, o) { add('knight_' + k, { g: 'knight', glow: o.glow || kGlow, lite: function (g, pose) { if (pose === 'die') return (o.fallLite || kFallLite)(g); if (o.lite) o.lite(g, pose); }, draw: function (g, pose, step) { fit95(g); if (pose === 'die') return (o.fall || kFall)(g, o.helm, o); o.draw(g, pose, step || 0); } }); wear(k, { sprite: 'knight_' + k, old: k }); }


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


add('knight_mimic', { g: 'knight', glow: kGlow, lite: function (g, p) { if (p === 'die') kFallLite(g); }, draw: function (g, pose, step) {
  fit95(g); var die = pose === 'die', op = pose === 'atk' ? 1.35 : pose === 'cast' ? 1.1 : pose === 'hit' ? 0.35 : die ? 1.15 : 0.85, WD = '#c58a4e', hop = step ? 2 : 0; g.translate(0, -hop);
  if (!die) [[17, 0], [44, 0]].forEach(function (L, i) { part(g, el(L[0] + 2, 59.6 + hop * (step === 1 + i ? 0 : 1), 5, 2.6), KN.dk, { sd: 0.8 }); });

  part(g, function (g) { poly(g, [9, 40, 55, 40, 52, 20 - op * 4, 14, 18 - op * 5]); }, '#3a1a1c', { sd: 0, hl: 0 });

  at0(g, 46, 35, 0.75, 0.96, 0, function (g) { part(g, function (g) { RR(g, -5, -20, 10, 30, 5); }, '#c98a48', { sd: 2.4 }); [[-12], [-5], [2]].forEach(function (y) { line(g, [-2.4, y[0] + 2, 2.6, y[0] - 2], M('#f3dba8'), 2); }); });

  at0(g, 10, 38, -op * 0.42, 1, 0, function (g) {
    part(g, function (g) { g.moveTo(-3, 1); g.lineTo(-3, -8); g.quadraticCurveTo(0, -19, 22, -19); g.quadraticCurveTo(46, -19, 48, -8); g.lineTo(48, 1); g.closePath(); }, WD, { sd: 3.6, hl: 1.2, gl: function (g) { E(g, 10, -13, 5, 1.4, -0.3); } });
    line(g, [-2, -7, 47, -7], css(S2(WD)), 1); line(g, [1, -13, 44, -13], css(S1(WD)), 0.9); [[7], [37]].forEach(function (x) { part(g, function (g) { RR(g, x[0], -18.4, 4.6, 19.4, 1); }, KN.gold, { sd: 1 }); });
    [2, 10, 18, 26, 34, 42].forEach(function (x, i) { part(g, function (g) { poly(g, [x - 3.6, 0.6, x + 3.6, 0.6, x + 0.4, 7.4 - (i % 2)]); }, KN.w, { sd: 0.8, ln: 0.9 }); });
    [[24, -6.6], [38, -6.6]].forEach(function (e, i) { if (pose === 'hit' || die) { line(g, i ? [e[0] + 3, e[1] - 3, e[0] - 2, e[1], e[0] + 3, e[1] + 3] : [e[0] - 3, e[1] - 3, e[0] + 2, e[1], e[0] - 3, e[1] + 3], '#2a1410', 2); return; } part(g, circ(e[0], e[1], 5.2), KN.eye, { sd: 1, hl: 0, ln: 1.2 }); dot(g, e[0] + 1.4, e[1] + 0.8, 2.5, '#2a1410'); dot(g, e[0] + 0.4, e[1] - 0.6, 0.9, '#fff'); line(g, i ? [e[0] - 4.6, e[1] - 3.6, e[0] + 5, e[1] - 7] : [e[0] - 5, e[1] - 7, e[0] + 4.6, e[1] - 3.6], '#2a1410', 2.2); });
  });

  part(g, function (g) { RR(g, 7, 38, 50, 21, 2.4); }, WD, { sd: 3.6, hl: 1.2 }); [44.6, 51.6].forEach(function (y) { line(g, [8, y, 56, y], css(S2(WD)), 1); }); [[14], [45]].forEach(function (x) { part(g, function (g) { RR(g, x[0], 37.6, 5, 21.8, 1); }, KN.gold, { sd: 1 }); });
  [11, 19.6, 28, 36.6, 45, 53].forEach(function (x, i) { part(g, function (g) { poly(g, [x - 3.6, 40, x + 3.6, 40, x - 0.2, 32.6 + (i % 2)]); }, KN.w, { sd: 0.8, ln: 0.9 }); });
  if (die) { croissant(g, 14, 57, 0.9, -0.2); croissant(g, 52, 56.4, 0.8, 0.3); at0(g, 32, 56, 0, 0.36, 0, function (g) { loaf(g); }); return; }
  part(g, function (g) { g.moveTo(27, 38); g.lineTo(40, 38); g.quadraticCurveTo(43, 46, 41, 54); g.lineTo(37.6, 51.6); g.lineTo(34.6, 55); g.lineTo(31.6, 51.6); g.lineTo(28, 54); g.quadraticCurveTo(26, 46, 27, 38); g.closePath(); }, KN.red, { sd: 1.4 }); [[30.6, 40, 30.6, 50.4], [36.8, 40, 37, 50.4]].forEach(function (l) { line(g, l, M(KN.w), 1.2); }); line(g, [27.4, 45, 41, 45], M(KN.w), 1.2);
} }); wear('mimic', { sprite: 'knight_mimic', old: 'mimic' });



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

  if (bat) { at0(g, 11.4 + (hit ? -1 : 0), 16 + (cast ? -2 : atk ? 1 : 0), -0.24, 0.76, 0, millHut); }
  if (!sunk) [[23, step === 1 ? 2 : 0], [40, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 5.4, 46, 11, 12 - L[1], 3); }, i ? '#8a7a5c' : S1('#8a7a5c'), { sd: 1.6 }); part(g, function (g) { blob(g, [L[0] - 6, 61 - L[1], L[0] - 5, 56 - L[1], L[0] + 3, 55.6 - L[1], L[0] + 8.6, 58.6 - L[1], L[0] + 8, 61 - L[1]]); }, SK, { sd: 1.2 }); });
  g.save(); g.translate(die ? 5 : 0, die ? 3 : bat ? 1 : -4);
  upper(g, die ? '' : pose, function () {

    if (bat) { rope(g, [9, 16 + (cast ? -2 : 0), 6, 27], 3); part(g, cap(16, 43, 6.4, 31, 4.2), S1(SK), { sd: 1.6 }); }
    else { part(g, cap(16, 41, 11.6, 52, 4.4), S1(SK), { sd: 1.6 }); part(g, circ(11.4, 53, 4), S1(SK), { sd: 1.2 }); }

    part(g, function (g) { blob(g, [12, 46 + dy, 13, 36, 24, 31, 40, 31, 51, 36, 52, 47 + dy, 48, 58, 32, 61, 15, 58]); }, SK, { sd: 4.6, hl: 1.2 });
    part(g, function (g) { g.moveTo(23, 33); g.quadraticCurveTo(12, 34, 11.4, 46); g.quadraticCurveTo(12, 56, 16, 59); g.lineTo(25, 59); g.quadraticCurveTo(21, 48, 26, 34); g.closePath(); }, HP, { sd: 2.6 }); part(g, function (g) { g.moveTo(42, 32.6); g.quadraticCurveTo(51.6, 34, 52.4, 46); g.quadraticCurveTo(52, 56, 48, 59); g.lineTo(43.6, 59); g.quadraticCurveTo(47, 48, 40, 34); g.closePath(); }, HP, { sd: 2.2 });
    curve(g, 28, 43, 32, 45, 36, 43, css(S1(SK)), 1); dot(g, 33.4, 52, 1, IK(SK));
    if (bat) { rope(g, [13, 40, 28, 50, 51, 44], 3.8); rope(g, [12, 48, 30, 57, 52, 51], 3.8); rope(g, [48, 35, 34, 44, 15, 56], 3.8); }
    else { part(g, function (g) { RR(g, 13, 52, 38, 5, 2); }, '#8a5a34', { sd: 1.2 }); rope(g, [13, 40, 22, 47, 40, 34], 3.4); rope(g, [13, 44, 24, 51, 43, 36], 3.4); if (!die) rope(g, [14, 48, 9, 54, 15, 57.4, 19, 52], 2.8); }
    on(16.6, 34, 0.8);

    g.save(); g.translate(bat ? 36.4 : 34, 34); g.rotate(die ? -0.16 : cast ? -0.1 : 0); g.scale(bat ? 0.93 : 1, bat ? 0.93 : 1); g.translate(-32, -36);
    part(g, el(27, 6.6, 4.4, 3.8, -0.3), '#33262a', { sd: 1.4 }); part(g, cap(26, 10.4, 30, 10, 1.1), '#c2453a', { sd: 0.4 });
    part(g, function (g) { blob(g, [18, 22, 18, 12, 30, 8.6, 43, 11, 46.4, 21, 47, 31, 41, 37.4, 29, 38, 20, 33]); }, SK, { sd: 3, hl: 1 }); part(g, el(20.4, 25, 2.6, 3.4), SK, { sd: 0.9 });
    part(g, function (g) { g.moveTo(20, 24); g.quadraticCurveTo(22, 32, 27, 31); g.quadraticCurveTo(34, 27.6, 41, 30.4); g.quadraticCurveTo(45, 30.4, 47, 24); g.quadraticCurveTo(48.4, 35, 40, 39.4); g.quadraticCurveTo(29, 41.6, 22, 36); g.quadraticCurveTo(18.6, 31, 20, 24); g.closePath(); }, '#4a3630', { sd: 2, hl: 0.7 });      // 짧은 수염
    part(g, function (g) { g.moveTo(17.4, 21); g.quadraticCurveTo(15.6, 9, 31, 8.2); g.quadraticCurveTo(45, 8.6, 46.4, 19); g.quadraticCurveTo(32, 14, 17.4, 21); g.closePath(); }, '#33262a', { sd: 2 });
    part(g, function (g) { g.moveTo(16.8, 16); g.quadraticCurveTo(31, 9, 46.4, 14); g.lineTo(46.8, 19.4); g.quadraticCurveTo(31, 14.6, 17, 22.4); g.closePath(); }, '#f6f0e2', { sd: 1.6 }); part(g, function (g) { poly(g, [18, 17, 9, 14, 11, 19.4]); poly(g, [18, 19.4, 10, 24, 15, 26]); }, '#f6f0e2', { sd: 1 });
    if (bat) { eyes2(g, pose, 31.6, 23.4, { white: 1, brow: -1.1, bw: 2.6, bc: '#33262a', r: 2.3, d: 9.6, skin: SK, lw: 1.4 }); grit(g, 36, 33, 11, 5.4); tear(g, 24.4, 16.4, 0.9); tear(g, 47.4, 26, 1); tear(g, 22.6, 30, 0.8); line(g, [42.6, 12.6, 40.6, 14.8, 43, 16.6], '#b8432e', 1); }
    else { eyes2(g, pose, 31.6, 23.8, { shut: !atk, brow: -0.6, bw: 2.6, bc: '#33262a', r: 2.2, d: 9.6, skin: SK, lw: 1.5 }); grin(g, 36.4, 32.6, 11, 6.6); blush(g, 27, 28.4, 2.8); blush(g, 45, 27.6, 2); tear(g, 45.6, 27, 0.8); }
    part(g, el(37.6, 27, 2.6, 2.2), '#cf7a50', { sd: 0.8, ln: 0.8 }); g.restore();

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

    var w = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, sp = atk || cast ? 5 : 0;
    part(g, function (g) { g.moveTo(26, 35); g.quadraticCurveTo(12 - sp, 42, 4 - sp * 0.6, 55 + w); g.lineTo(11, 52); g.lineTo(12, 59 - w); g.lineTo(18, 54); g.lineTo(21, 60); g.lineTo(26, 55); g.lineTo(32, 58); g.lineTo(37, 54); g.lineTo(43, 59.6 + w); g.lineTo(46, 53); g.lineTo(53 + sp, 56 - w); g.quadraticCurveTo(50 + sp, 42, 38, 35); g.closePath(); }, BK, { sd: 3.4, hl: 1.2 });
    part(g, function (g) { blob(g, [25, 38, 32, 35, 40, 38, 41, 48, 33, 53, 26, 48]); }, '#f4f0e6', { sd: 2 });
    curve(g, 15, 46, 10, 50, 8, 53, M('#4a78b8'), 1.6); curve(g, 47, 45, 50, 49, 51, 53, M('#4a78b8'), 1.6);
    [[8, 47, 0.3, 0], [12.4, 42.6, 0.24, 1], [14, 49.6, 0.16, 2], [17.4, 44, 0.12, 0], [20, 50, 0.06, 1], [22.4, 43.4, 0.08, 2], [43, 43, -0.1, 1], [44.6, 49, -0.14, 0], [48, 45, -0.24, 2], [30, 45, 0.05, 0], [35.4, 45.6, -0.05, 1], [51, 49, -0.36, 1]].forEach(function (k) { at0(g, k[0] - (k[0] < 24 ? sp * 0.5 : 0) + (k[0] > 42 ? sp * 0.6 : 0), k[1], k[2] * (cast ? 3 : 1), 1, 0, function (g) { keyP(g, ['#f0bf4a', '#d6dbe4', '#d98a54'][k[3]], 0.72); }); });
    on(17, 38, 0.72);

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


boss('hagen', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', IV = '#eadfbe', IVd = '#b9a67c', GR = '#5c7f45', SK = '#d9a078', GY = '#b9b4aa', BW = '#7a4a2a';
  if (die) g.translate(0, 0);

  upper(g, pose, function () { part(g, function (g) { g.moveTo(24, 36); g.quadraticCurveTo(12, 44, 6 - pA(pose) * 2, 57); g.lineTo(12, 55); g.lineTo(14, 60); g.lineTo(20, 56); g.lineTo(26, 60); g.lineTo(40, 58); g.lineTo(38, 36); g.closePath(); }, S1(GR), { sd: 2.4 }); });
  if (die) { part(g, function (g) { blob(g, [10, 61, 12, 54, 22, 50, 40, 51, 52, 55, 54, 61]); }, IVd, { sd: 1.8 }); }
  else [[25.4, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 3.8, 48, 7.6, 11 - L[1], 2); }, i ? IVd : S1(IVd), { sd: 1.2 }); part(g, function (g) { blob(g, [L[0] - 4.8, 61 - L[1], L[0] - 4, 56 - L[1], L[0] + 2, 55.6 - L[1], L[0] + 7, 58.6 - L[1], L[0] + 6.6, 61 - L[1]]); }, i ? BW : S1(BW), { sd: 1 }); });
  g.save(); if (die) g.translate(0, 3); upper(g, pose, function () {
    part(g, function (g) { poly(g, [20.6, 47, 43, 47, 46, 56, 39, 54.6, 33, 58, 26, 54.6, 18, 56]); }, GR, { sd: 1.8 });
    part(g, function (g) { g.moveTo(21, 37); g.quadraticCurveTo(31, 34, 42, 37); g.quadraticCurveTo(45, 44, 43, 50); g.quadraticCurveTo(31.6, 52.6, 20, 50); g.quadraticCurveTo(18, 44, 21, 37); g.closePath(); }, IV, { sd: 3, hl: 1 });
    [[28, 40, 31, 43], [35, 40, 32, 43], [29, 46, 31, 44.6], [38, 45, 35.6, 42.4]].forEach(function (l) { line(g, l, css(sh1(m(IV)), 0.8), 0.9); });      // 닳아 지워진 격자
    line(g, [38.6, 38, 36.8, 41, 38.4, 43.6, 36.4, 47], css(S2(IV)), 0.9); part(g, function (g) { RR(g, 20, 48, 24, 3.4, 1); }, BW, { sd: 0.8 }); part(g, function (g) { RR(g, 30, 47.2, 5, 5, 1); }, KN.gold, { sd: 0.8 });
    on(12.6, 35, 0.8);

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

    var bx = bat ? 51 : 52, by = bat ? 45 : 41, r = cast ? 0.1 : atk ? 0.36 : bat ? 0.5 : 0.1, hx = bat ? (atk ? 34 : 27) : 24, hy = bat ? 47 : 49, bs = 0.86;
    g.save(); g.translate(bx, by); g.rotate(r); g.scale(bs, bs);
    part(g, function (g) { g.moveTo(-8, -31); g.quadraticCurveTo(-3, -30, -1, -24); g.quadraticCurveTo(10, -13, 3.4, 0); g.quadraticCurveTo(10, 11, -1, 18); g.quadraticCurveTo(-3, 21, -8, 21); g.quadraticCurveTo(-5, 18, -4, 15); g.quadraticCurveTo(3, 8, -1.6, 0); g.quadraticCurveTo(3, -11, -4, -21); g.quadraticCurveTo(-5, -28, -8, -31); g.closePath(); }, BW, { sd: 1.4, hl: 1 }); part(g, function (g) { RR(g, -2.4, -5, 6, 10, 1.6); }, KN.red, { sd: 0.8 });
    if (!bat) { g.strokeStyle = '#1a1418'; [[2.4, '#1a1418'], [1.1, '#f4efe0']].forEach(function (q) { g.beginPath(); g.moveTo(-6, -28); g.bezierCurveTo(-14, -20, -4, -14, -12, -8); g.moveTo(-6, 19); g.bezierCurveTo(-13, 14, -5, 10, -11, 7); g.lineWidth = q[0]; g.strokeStyle = q[1]; g.stroke(); }); }
    g.restore();
    function W(x, y) { var c = Math.cos(r), n = Math.sin(r); x *= bs; y *= bs; return [bx + x * c - y * n, by + x * n + y * c]; }
    if (bat) { var a = W(-6, -28), b = W(-6, 19), rel = atk; var mx = rel ? a[0] : hx, my = rel ? by : hy; line(g, [a[0], a[1], mx, my, b[0], b[1]], '#1a1418', 2.6); line(g, [a[0], a[1], mx, my, b[0], b[1]], '#f7f1e0', 1.2);
      if (!rel) { var tip = W(9, 0); line(g, [hx, hy, tip[0], tip[1]], IK('#c9b48a'), 3); line(g, [hx, hy, tip[0], tip[1]], M('#c9b48a'), 1.5); at0(g, tip[0], tip[1], Math.atan2(tip[1] - hy, tip[0] - hx), 1, 0, function (g) { part(g, function (g) { poly(g, [-1, -3.4, 7, 0, -1, 3.4, 0.6, 0]); }, KN.steel, { sd: 0.8 }); }); } }

    part(g, cap(43, 41.4, bx + (bat ? 0 : 1), by, 2.8), IV, { sd: 1 }); part(g, el(43, 40.4, 5, 4.4, 0.3), IV, { sd: 1.4 }); part(g, circ(bx + 0.6, by, 3), BW, { sd: 0.8 });
    part(g, cap(23, 41, bat ? hx - 4 : 17, bat ? hy + 5 : 50, 3), IV, { sd: 1 }); part(g, cap(bat ? hx - 5 : 17, bat ? hy + 5 : 50, hx, hy, 2.8), SK, { sd: 0.9 }); part(g, el(21.6, 39.6, 6.4, 5.4, -0.2), IV, { sd: 1.8, hl: 1 }); curve(g, 16.4, 42.6, 21, 46, 27, 42.4, M(KN.gold), 1.3); part(g, circ(hx, hy, 3), SK, { sd: 0.8 });
    if (bat) { [[-3.4, 3.4], [-1.6, 1.6]].forEach(function (q) { line(g, [hx + q[0] - 1.4, hy + q[1] - 2.6, hx + q[0] + 2, hy + q[1] + 2.2], '#f7f1e0', 1.1); line(g, [hx + q[0] - 0.4, hy + q[1] - 2.6, hx + q[0] + 3, hy + q[1] + 2.2], M('#c23a34'), 1.4); }); } else line(g, [hx - 4, hy - 1, hx - 1, hy + 2.6], M('#c86a54'), 1.6);
  }); g.restore();
  if (die) { at0(g, 45, 57, 1.4, 0.8, 0, function (g) { part(g, function (g) { g.moveTo(-8, -24); g.quadraticCurveTo(8, -12, 2.4, 0); g.quadraticCurveTo(8, 12, -8, 22); g.quadraticCurveTo(3, 10, -1.6, 0); g.quadraticCurveTo(3, -10, -8, -24); g.closePath(); }, BW, { sd: 1.4 }); }); }
}, lite: function (g, p, st, on) { if (on.is && p === 'cast') halo(g, 56, 36, 14, '#ffd98a', 0.6); if (p === 'atk') { shine(g, 60, 40, 4, '#fff4d0'); line(g, [36, 41, 58, 41], 'rgba(255,240,200,.7)', 1.4); } } });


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


var BAG = '#9a7b52';
function bagShape(g, u) { g.moveTo(9, 52); g.quadraticCurveTo(-2 - u, 44, 1 - u, 28); g.quadraticCurveTo(3 - u, 12 - u, 15, 7 - u); g.quadraticCurveTo(22, 0 - u, 32, 3 - u * 0.6); g.quadraticCurveTo(44, -2 - u * 0.6, 53, 7 - u); g.quadraticCurveTo(63 + u, 14, 61.6 + u, 30); g.quadraticCurveTo(63 + u, 44, 54, 52); g.quadraticCurveTo(32, 58, 9, 52); g.closePath(); }
boss('morga', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', calm = !bat, SK = '#eec39c', RB = '#4f8a78', RBd = '#35645a', CL = '#f4efe2', u = cast ? 1.6 : pose === 'hit' ? -1 : 0, dx = bat ? 7 : 0, dy = bat ? 0 : -4;
  if (!calm) {
    upper(g, pose === 'atk' ? '' : pose, function () {
      part(g, function (g) { bagShape(g, u); }, BAG, { sd: 6, hl: 1.6 });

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

    var h = bat ? (atk ? [50, 42] : cast ? [48, 30] : [38.4, 37]) : [47, 44];
    if (!bat && !die) { part(g, cap(22, 43, 16, 52, 3), RB, { sd: 1 }); part(g, circ(15.6, 53, 2.8), SK, { sd: 0.7 }); }
    part(g, cap(40, 43, (40 + h[0]) / 2 + (bat && !atk && !cast ? 6 : 1), (43 + h[1]) / 2 + 3, 3.2), RB, { sd: 1.1 }); part(g, cap((40 + h[0]) / 2 + (bat && !atk && !cast ? 6 : 1), (43 + h[1]) / 2 + 3, h[0] + 1, h[1] + 2, 2.8), RB, { sd: 1 });
    if (atk) { part(g, cap(h[0], h[1], h[0] + 7, h[1] - 1, 1.3), KN.gold, { sd: 0.6 }); part(g, circ(h[0], h[1], 3), SK, { sd: 0.8 }); } else if (bat) { part(g, cap(h[0], h[1] - 1, h[0] - 0.6, h[1] - 9, 1.6), SK, { sd: 0.5 }); part(g, circ(h[0] + 0.6, h[1], 3), SK, { sd: 0.8 }); } else { part(g, circ(h[0], h[1], 3), SK, { sd: 0.8 }); at0(g, h[0] + 6, h[1] - 7, 0.2, 0.9, 0, function (g) { croissant.length; part(g, function (g) { blob(g, [-6, 1, -5, -4, 0, -5.6, 5, -4, 6, 1, 0, 4]); }, '#f6fbff', { sd: 1.2 }); }); }
  }); g.restore();
}, lite: function (g, p, st, on) {
  if (on.is && p === 'cast') [[13, 17, 0], [30, 11, 2], [10, 37, 3]].forEach(function (q) { halo(g, q[0], q[1], 12, '#ffe9a8', 0.5); [7, 10].forEach(function (r) { g.beginPath(); g.arc(q[0], q[1], r, -2.4 + q[2] * 0.3, -0.7 + q[2] * 0.3); g.lineWidth = 1; g.strokeStyle = 'rgba(255,240,190,.9)'; g.stroke(); }); });
  if (!on.is && p !== 'die') { [5, 8].forEach(function (r) { g.beginPath(); g.arc(11, 49, r + 3, -2.3, -0.8); g.lineWidth = 1.1; g.strokeStyle = 'rgba(255,240,190,.85)'; g.stroke(); }); shine(g, 7, 33, 2.4, '#fff1b0'); shine(g, 17, 30, 1.8, '#fff1b0'); } } });


boss('apostle', { draw: function (g, pose, step, on) {
  var bat = on.is, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', IV = '#e6dcc8', IVd = '#a99c88', SO = '#3a3236', CP = '#4a3f46', SK = '#e6b48c', KG6 = K.KG;
  function peel(g, L) {      // 빵삽. 손이 (0,0)
    part(g, cap(0, 14, 0, -L, 1.7), '#7a5236', { sd: 0.8 }); part(g, function (g) { g.moveTo(-3, -L); g.quadraticCurveTo(-10, -L - 3, -9.6, -L - 10); g.quadraticCurveTo(-9, -L - 19, 0, -L - 19); g.quadraticCurveTo(9, -L - 19, 9.6, -L - 10); g.quadraticCurveTo(10, -L - 3, 3, -L); g.closePath(); }, bat ? '#5a3a2c' : '#c89256', { sd: 2.2, hl: 1 });
    if (bat && !die) { flame(g, -4.6, -L - 10, 1.05); flame(g, 5, -L - 9, 0.95); flame(g, 0, -L - 13, 1.35); } else at0(g, 0, -L - 10, 0, 0.36, 0, function (g) { loaf(g); });
  }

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

  g.save(); g.translate(96, gy - 30); g.rotate(lean); g.translate(-96, -(gy - 30));
  [[50, 92, 30, gy - 22], [138, 92, 158, gy - 22]].forEach(function (l) { line(g, l, IK(WD), 12); line(g, l, M(WD), 8); line(g, [l[0] - 2, l[1], l[2] - 2, l[3]], css(lt(m(WD), 0.3)), 1.8); });
  [[44, 128, 146, 128], [38, 160, 152, 160]].forEach(function (l) { line(g, l, IK(WD), 9.4); line(g, l, M(WD), 6); });
  g.save(); g.translate(96, 104 + (cast ? -5 : hit ? 3 : 0)); g.rotate(hit ? -0.05 : atk ? 0.04 : -0.02); g.scale(1.04, 1.04); hillTown(g, 1); g.restore();
  part(g, function (g) { RR(g, 26, 104, 140, 10, 4); }, WD, { sd: 3, hl: 1.6, ln: 1.8 });
  g.restore();

  var lf = atk ? 8 : 0;
  part(g, cap(70, gy - 62, 58, gy - 26, 18), OK.b, { sd: 5, hl: 1.8, ln: 1.8 }); okFoot(g, 54, gy, 1, 1); part(g, cap(122, gy - 62, 132, gy - 26 - lf, 18), OK.a, { sd: 5, hl: 2, ln: 1.8 }); okFoot(g, 128, gy - lf, 1);
  part(g, function (g) { g.moveTo(48, gy - 74); g.lineTo(146, gy - 74); g.quadraticCurveTo(156, gy - 52, 154, gy - 34); g.lineTo(134, gy - 38); g.lineTo(112, gy - 32); g.lineTo(97, gy - 46); g.lineTo(80, gy - 32); g.lineTo(58, gy - 38); g.lineTo(38, gy - 34); g.quadraticCurveTo(38, gy - 54, 48, gy - 74); g.closePath(); }, OK.cl, { sd: 6, hl: 2, ln: 1.8 });
  g.save(); g.translate(96, gy - 60); g.rotate(lean); g.translate(-96, -(gy - 60));

  part(g, cap(50, gy - 112, 34, gy - 84, 14), OK.b, { sd: 5, ln: 1.8 }); part(g, cap(34, gy - 84, cast ? 28 : 54, cast ? gy - 128 : gy - 100, 12), OK.b, { sd: 4, ln: 1.8 });

  P2(g, [40, gy - 78, 40, gy - 112, 64, gy - 128, 128, gy - 128, 154, gy - 112, 154, gy - 78, 138, gy - 58, 96, gy - 52, 54, gy - 58], OK.a, 10, 2.6, 2, function (g) { E(g, 58, gy - 108, 5, 9, 0.7); });
  curve(g, 78, gy - 78, 97, gy - 70, 116, gy - 78, css(S1(OK.a)), 2.4); dot(g, 98, gy - 66, 2.4, IK(OK.a)); part(g, function (g) { RR(g, 46, gy - 74, 102, 11, 4); }, '#8a4a3a', { sd: 2.4, ln: 1.6 }); PL(g, [92, gy - 70, 106, gy - 70, 110, gy - 46, 100, gy - 50, 90, gy - 46], '#8a4a3a', 2, 1, 1.6);
  [[62, 1], [134, -1]].forEach(function (q) { part(g, function (g) { g.moveTo(q[0] - 8, gy - 130); g.quadraticCurveTo(q[0] + q[1] * 12, gy - 100, q[0] - q[1] * 2, gy - 70); g.lineTo(q[0] - q[1] * 12, gy - 72); g.quadraticCurveTo(q[0] - q[1] * 0, gy - 100, q[0] - 8 - q[1] * 10, gy - 126); g.closePath(); }, '#d8b46a', { sd: 2.6, hl: 1.4, ln: 1.6 }); });
  on(52, gy - 122, 2.1);
  g.save(); g.translate(101, gy - 129 + (hit ? 2 : atk ? 5 : 0)); g.rotate(atk ? 0.1 : hit ? -0.14 : cast ? -0.06 : 0.05); okFace(g, pose, true, false); g.restore();
  if (!cast) { P2(g, [46, gy - 100, 50, gy - 112, 64, gy - 112, 68, gy - 100, 62, gy - 90, 50, gy - 90], OK.b, 3, 1.4); } else P2(g, [18, gy - 130, 20, gy - 142, 34, gy - 144, 40, gy - 132, 34, gy - 120, 22, gy - 120], OK.b, 3, 1.4);

  var hx = atk ? 160 : cast ? 170 : 166, hy = atk ? gy - 74 : cast ? gy - 118 : gy - 84;
  g.save(); g.translate(hx, hy); g.rotate(atk ? 0.72 : cast ? 0.08 : hit ? 0.16 : 0.03); line(g, [0, 78, 0, -44], IK(WD), 11); line(g, [0, -40, -9, -58], IK(WD), 9); line(g, [0, -40, 9, -58], IK(WD), 9); line(g, [0, 78, 0, -44], M(WD), 7.4); line(g, [0, -40, -9, -58], M(WD), 5.6); line(g, [0, -40, 9, -58], M(WD), 5.6); line(g, [-2, 70, -2, -36], css(lt(m(WD), 0.3)), 1.8); g.restore();
  part(g, cap(149, gy - 101, (149 + hx) / 2 + 5, (gy - 101 + hy) / 2 + 12, 14), OK.a, { sd: 5, hl: 2, ln: 1.8 }); part(g, cap((149 + hx) / 2 + 5, (gy - 101 + hy) / 2 + 12, hx - 2, hy + 2, 12), OK.a, { sd: 4.4, hl: 1.8, ln: 1.8 }); P2(g, [136, gy - 98, 138, gy - 112, 152, gy - 116, 165, gy - 106, 163, gy - 90, 148, gy - 86], OK.a, 5, 2.2);
  P2(g, [hx - 13, hy, hx - 9, hy - 12, hx + 6, hy - 13, hx + 13, hy - 2, hx + 8, hy + 10, hx - 8, hy + 10], OK.a, 3.6, 1.8); [[-3], [3]].forEach(function (k) { line(g, [hx + 2, hy + k[0], hx + 11, hy + k[0] - 1], css(S2(OK.a)), 1.6); });
  g.restore();
}, glow: function (g, W, H, pose, on) { if (on.is) { halo(g, 38, H - 14, 40, '#ff7a2e', 0.55); halo(g, 112, H - 14, 34, '#ff7a2e', 0.4); } else halo(g, 96, H - 90, 110, '#ffe2a0', 0.34); },
lite: function (g, W, H, pose, on) { var gy = H - 7; if (on.is) { halo(g, 34, gy - 8, 22, '#ff9a3a', 0.6); halo(g, 108, gy - 8, 20, '#ff9a3a', 0.5); if (pose === 'cast' || pose === 'atk') { halo(g, 60, gy, 46, '#ff8a2e', 0.6); halo(g, 140, gy, 46, '#ff8a2e', 0.6); [[20, 60, 3], [80, 40, 4], [116, 66, 3], [176, 44, 4], [150, 20, 3]].forEach(function (p) { dot(g, p[0], gy - p[1], p[2], '#ffd45a'); }); } } else { halo(g, 100, gy - 26, 40, '#ffd77a', 0.36); } } });


function chain(g, x0, y0, x1, y1, s, sag) { var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / (s * 1.7))), a = Math.atan2(y1 - y0, x1 - x0), i; for (i = 0; i <= n; i++) { var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + (sag || 0) * 4 * t * (1 - t); at0(g, x, y, a, 1, 0, function (g) { if (i % 2) { line(g, [-s * 0.9, 0, s * 0.9, 0], IK('#8b8fa0'), s * 0.86); line(g, [-s * 0.9, 0, s * 0.9, 0], M('#8b8fa0'), s * 0.46); } else { g.beginPath(); E(g, 0, 0, s, s * 0.66); g.lineWidth = s * 0.8; g.strokeStyle = IK('#a9adbd'); g.stroke(); g.lineWidth = s * 0.42; g.strokeStyle = M('#b4b8c8'); g.stroke(); } }); } }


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


function dial(g, x, y, r, c, h, mn) {      // 멈춘 시계판
  part(g, circ(x, y, r), c || KN.gold, { sd: r * 0.24, hl: r * 0.12, ln: Math.max(1, r * 0.12) }); part(g, circ(x, y, r * 0.76), '#f3ead2', { sd: r * 0.12, hl: 0, ln: Math.max(0.8, r * 0.08) });
  for (var i = 0; i < 12; i += 3) { var a = i * 0.5236; line(g, [x + Math.sin(a) * r * 0.56, y - Math.cos(a) * r * 0.56, x + Math.sin(a) * r * 0.66, y - Math.cos(a) * r * 0.66], '#4a3a34', r * 0.1); }
  h = h == null ? 5.4 : h; mn = mn == null ? 0.9 : mn; line(g, [x, y, x + Math.sin(h) * r * 0.36, y - Math.cos(h) * r * 0.36], '#2a2024', r * 0.15); line(g, [x, y, x + Math.sin(mn) * r * 0.56, y - Math.cos(mn) * r * 0.56], '#2a2024', r * 0.1); dot(g, x, y, r * 0.1, '#b8432e');
}
function smoke(g, x, y, s, c) { P2(g, [x - 12 * s, y + 4 * s, x - 13 * s, y - 5 * s, x - 4 * s, y - 12 * s, x + 7 * s, y - 10 * s, x + 13 * s, y - 1 * s, x + 7 * s, y + 7 * s, x - 4 * s, y + 8 * s], c || '#f2f4f6', 3.4 * s, 1.4, 1.6); }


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

    part(g, function (g) { g.moveTo(cx - 30, gy - 44); g.lineTo(cx - 30, gy - 68); g.quadraticCurveTo(cx - 26, gy - 90, cx, gy - 91); g.quadraticCurveTo(cx + 27, gy - 90, cx + 31, gy - 68); g.lineTo(cx + 31, gy - 44); g.closePath(); }, IR, { sd: 4, hl: 2, ln: 2 }); part(g, function (g) { g.moveTo(cx - 22, gy - 48); g.lineTo(cx - 22, gy - 67); g.quadraticCurveTo(cx - 19, gy - 82, cx, gy - 83); g.quadraticCurveTo(cx + 20, gy - 82, cx + 23, gy - 67); g.lineTo(cx + 23, gy - 48); g.closePath(); }, '#7a1c10', { sd: 0, hl: 0, ln: 1.6 });
    at0(g, cx - 10, gy - 54, 0, 1.6, 0, function (g) { flame(g, 0, 0, 1); }); at0(g, cx + 11, gy - 54, 0, 1.5, 0, function (g) { flame(g, 0, 0, 1); }); at0(g, cx, gy - 54, 0, 2.2, 0, function (g) { flame(g, 0, 0, 1); }); [[-11], [0], [12]].forEach(function (x) { line(g, [cx + x[0], gy - 82, cx + x[0], gy - 48], IK(IR), 5); line(g, [cx + x[0], gy - 82, cx + x[0], gy - 48], M('#5a5e6c'), 2.8); });
  }

  g.save(); g.translate(cx + 8, gy - 128 + (die ? 78 : 0)); g.rotate(die ? -0.12 : atk ? 0.08 : 0);
  PL(g, [-34, -4, -28, -24, 0, -32, 30, -24, 38, -2, 30, 18, 8, 27, -22, 22], CO.a, 7, 2, 2.2); PL(g, [-30, 4, -24, 16, -12, 20, -18, 8], CO.l, 1, 0, 1.1);
  [[-4, -1], [22, 1]].forEach(function (e) { if (hit || die) { line(g, [e[0] - 7, -5, e[0], 1, e[0] - 7, 7].map(function (v, i) { return e[1] > 0 && i % 2 === 0 ? 2 * e[0] - v : v; }), M('#ffb04a'), 3.4); return; } part(g, function (g) { if (e[1] < 0) poly(g, [e[0] - 10, -7, e[0] + 8, -1, e[0] + 6, 7, e[0] - 8, 7]); else poly(g, [e[0] - 8, -1, e[0] + 10, -7, e[0] + 8, 7, e[0] - 6, 7]); }, '#ff9a3a', { flat: 1, ln: 1.6 }); dot(g, e[0], 3, 3, '#fff0b0'); });
  if (cast || atk) PL(g, [-6, 14, 24, 13, 20, 22, -2, 23], '#ff7a2e', 0, 0, 1.8); else line(g, [-4, 17, 4, 14, 11, 18, 19, 14, 26, 17], M('#ff7a2e'), 2.8);
  part(g, function (g) { g.moveTo(-38, -14); g.quadraticCurveTo(-34, -48, 2, -50); g.quadraticCurveTo(38, -48, 42, -14); g.quadraticCurveTo(2, -30, -38, -14); g.closePath(); }, '#e0a93e', { sd: 6, hl: 2.4, ln: 2, gl: function (g) { E(g, -18, -36, 7, 3, -0.6); } }); part(g, function (g) { g.moveTo(-42, -10); g.quadraticCurveTo(2, -30, 50, -10); g.lineTo(48, -18); g.quadraticCurveTo(2, -37, -40, -18); g.closePath(); }, '#b98528', { sd: 2.4, hl: 1.4, ln: 1.8 }); dial(g, 8, -34, 12);
  g.restore();

  if (!die) { var hx = atk ? cx + 74 : cast ? cx + 72 : cx + 72, hy = atk ? gy - 92 : cast ? gy - 128 : gy - 78; coalLump(g, cx + 60, gy - 98, 20, 3.1); coalLump(g, hx, hy, 15, 1.2); at0(g, hx, hy + 2, atk ? -0.95 : cast ? 3.0 : 0.08, 0.96, 0, cart); }
  g.restore();
  if (die) at0(g, 172, gy - 40, 0.9, 0.8, 0, cart);
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 70, 92, '#ff7a2e', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { var gy = H - 7; if (p === 'die') return halo(g, W / 2, gy - 20, 44, '#ff8a3a', 0.3); halo(g, W / 2, gy - 62, p === 'cast' ? 56 : 36, '#ff9a3a', p === 'cast' ? 0.66 : 0.4); [[30, 90, 3], [180, 120, 3], [48, 132, 2.6], [168, 146, 2.4]].forEach(function (q) { dot(g, q[0], gy - q[1], q[2], '#ffb04a'); }); } });


var BU = { a: '#b7694a', A: '#8a4a38', pt: '#58a08c', ir: '#4a4e5e', br: '#e0ae4a' };
boss('fb_windy', { g: 'lost', side: 14, up: 16, bust: [26, 6, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 2, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit';
  function piston(x0, y0, x1, y1, w, back) { line(g, [x0, y0, x1, y1], IK(BU.br), w * 1.05); line(g, [x0, y0, x1, y1], back ? css(S1(BU.br)) : M(BU.br), w * 0.62); var t = 0.5; part(g, cap(x0, y0, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w * 0.86), back ? S1(BU.a) : BU.a, { sd: w * 0.3, hl: 1.8, ln: 1.8 }); }

  [[cx - 40, 0.92], [cx - 18, 0.78]].forEach(function (c, i) { var y = gy - 118 - i * 8; smoke(g, c[0] - 10, y - 22 - (cast ? 5 : 0), cast ? 1.25 : 0.95); smoke(g, c[0] - 24, y - 10, 0.7); PL(g, [c[0] - 7, y + 26, c[0] - 6, y - 2, c[0] - 11, y - 9, c[0] + 11, y - 9, c[0] + 6, y - 2, c[0] + 7, y + 26], BU.ir, 3, 1.6); });
  if (!die) [[cx - 24, atk ? 8 : 0, 1], [cx + 22, 0, 0]].forEach(function (L) { piston(L[0], gy - 50, L[0], gy - 14 - L[1], 15, L[2]); part(g, circ(L[0], gy - 34 - L[1] / 2, 10), L[2] ? S1(BU.ir) : BU.ir, { sd: 2.6, hl: 1.4, ln: 1.8 }); dot(g, L[0], gy - 34 - L[1] / 2, 3.4, M(BU.br)); PL(g, [L[0] - 17, gy - L[1], L[0] - 13, gy - 18 - L[1], L[0] + 12, gy - 18 - L[1], L[0] + 21, gy - L[1]], L[2] ? S1(BU.ir) : BU.ir, 4, 2); line(g, [L[0] + 3, gy - 14 - L[1], L[0] + 4, gy - 1 - L[1]], css(S2(BU.ir)), 2.4); });
  g.save(); g.translate(cx, gy - 44 + (die ? 22 : 0)); g.rotate(atk ? 0.12 : hit ? -0.12 : 0); g.translate(-cx, -(gy - 44));
  var L = cast ? [cx - 62, gy - 116] : atk ? [cx - 62, gy - 60] : die ? [cx - 56, gy - 38] : [cx - 60, gy - 62];
  function fist(x, y, back) { P2(g, [x - 16, y + 2, x - 13, y - 13, x + 4, y - 16, x + 17, y - 6, x + 15, y + 11, x - 6, y + 14], back ? S1(BU.ir) : BU.ir, 5, 2.2); [[-4], [3], [10]].forEach(function (k) { dot(g, x + k[0], y - 7, 2.3, M(BU.br)); }); }
  piston(cx - 42, gy - 96, L[0], L[1], 14, 1); fist(L[0], L[1], 1);

  P2(g, [cx - 48, gy - 60, cx - 52, gy - 90, cx - 34, gy - 114, cx + 28, gy - 116, cx + 52, gy - 94, cx + 50, gy - 60, cx + 34, gy - 36, cx - 32, gy - 36], BU.a, 11, 3, 2.2, function (g) { E(g, cx - 34, gy - 92, 4, 11, 0.4); });
  [[gy - 99, 47], [gy - 50, 46]].forEach(function (b) { curve(g, cx - b[1], b[0], cx, b[0] + 11, cx + b[1], b[0], IK(BU.ir), 9.4); curve(g, cx - b[1], b[0], cx, b[0] + 11, cx + b[1], b[0], M(BU.ir), 6); for (var i = -3; i < 4; i++) dot(g, cx + i * 12.4, b[0] + 5.4 - Math.abs(i) * 1.1, 1.7, M(BU.br)); });
  P2(g, [cx - 50, gy - 70, cx - 44, gy - 84, cx - 34, gy - 78, cx - 36, gy - 62, cx - 44, gy - 58], BU.pt, 2, 1.2, 1.4); P2(g, [cx + 38, gy - 90, cx + 48, gy - 88, cx + 49, gy - 74, cx + 41, gy - 72], BU.pt, 2, 1.2, 1.4); dial(g, cx + 2, gy - 70, 17);

  [[cx - 32, gy - 118, 0.86], [cx - 12, gy - 124, 0.9], [cx + 30, gy - 120, 0.8]].forEach(function (q) { smoke(g, q[0], q[1], q[2]); });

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


pitB('pc_gobK', 'dusk', function (g, pose, step) {
  sag(g, pose, 32, 61); var D = '#4d427a', DD = '#2c2348', at = pose === 'atk', ca = pose === 'cast';
  [[26, step === 1 ? 2.4 : 0], [35, step === 2 ? 2.4 : 0]].forEach(function (L) { part(g, cap(L[0], 44, L[0], 57 - L[1], 2.4), DD, { sd: 1 }); part(g, el(L[0] + 2.6, 59.6 - L[1], 5.6, 2.2), DD, { sd: 0.6 }); });
  upper(g, pose, function () {
    part(g, cap(24, 27, 14, 38, 2.4), DD, { sd: 1 }); part(g, function (g) { RR(g, 4, 38, 17, 13, 1.6); }, '#9a6a3c', { sd: 2 }); part(g, function (g) { RR(g, 3, 36, 19, 4.6, 1.4); }, '#b98048', { sd: 1 }); part(g, function (g) { RR(g, 9, 37, 7, 1.8, 0.6); }, '#1c1418', { flat: 1, ln: 0 }); part(g, circ(12.4, 45.6, 3.2), KN.gold, { sd: 0.8 }); part(g, circ(12, 34.4, 3.2), KN.gold, { sd: 0.8 }); part(g, circ(14, 37.4, 2.6), DD, { sd: 0.6 });
    part(g, function (g) { g.moveTo(24, 24); g.quadraticCurveTo(31, 22, 37, 24); g.lineTo(41, 47); g.lineTo(36.6, 44.6); g.lineTo(33, 49.6); g.lineTo(29, 45); g.lineTo(25, 49); g.lineTo(20.6, 46); g.closePath(); }, D, { sd: 3, hl: 1.1 }); part(g, circ(31, 34, 4.8), DD, { sd: 0.6 }); dot(g, 31, 34, 3.5, M('#ffc847')); dot(g, 30.8, 34.2, 2, M('#fff7d6')); line(g, [31, 30.6, 31, 37.4], M(DD), 0.9);

    part(g, function (g) { blob(g, [23, 16, 25, 5, 36, 4, 41, 11, 39, 22, 33, 27, 26, 25]); }, '#0d0917', { sd: 0, hl: 0 }); K.duskEyes && at0(g, 32, 13, 0, 0.72, 0, function (g) { g.translate(-37, -26); K.duskEyes(g, { eye: '#f1ebff' }, pose); });
    part(g, function (g) { g.moveTo(22, 6); g.lineTo(24, -2); g.quadraticCurveTo(32, -4.6, 40, -2); g.lineTo(42, 6); g.closePath(); }, '#6a5ca2', { sd: 1.8, hl: 1 }); part(g, function (g) { g.moveTo(12, 8.6); g.quadraticCurveTo(32, 1, 53, 8); g.quadraticCurveTo(32, 5.6, 12, 8.6); g.closePath(); }, '#6a5ca2', { sd: 0.8, hl: 0.8 }); line(g, [23, 4.4, 41, 4.2], M('#a998ff'), 1.7);
    var h = at ? [47, 36] : ca ? [48, 22] : [48, 34]; at0(g, h[0], h[1], at ? 1.25 : ca ? 0.1 : 0.08, 1, 0, function (g) { var L = at ? 18 : 27, B = at ? 14 : ca ? 26 : 24; part(g, function (g) { RR(g, -2.6, -L, 5.2, L + B, 1.6); }, '#f6f0e2', { sd: 1 }); g.save(); g.beginPath(); RR(g, -2.1, -L + 0.5, 4.2, L + B - 1, 1.2); g.clip(); for (var y = -L; y < B; y += 8) { g.beginPath(); poly(g, [-4, y + 5, 4, y + 1, 4, y + 5, -4, y + 9]); g.fillStyle = M(KN.red); g.fill(); } g.restore(); });
    part(g, cap(37, 26.6, h[0], h[1], 2.4), D, { sd: 1 }); part(g, circ(h[0], h[1], 2.7), DD, { sd: 0.6 });
  });
}, function (g, p) { if (p !== 'die') halo(g, 31, 34, p === 'cast' ? 20 : 13, '#ffc23e', 0.5); }, function (g) { halo(g, 32, 32, 28, '#8a76ff', 0.3); });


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


pitB('pc_lavaK', 'lost', function (g, pose, step) {
  sag(g, pose, 32, 61); var S = '#5a4644', at = pose === 'atk', ca = pose === 'cast';
  kLegsC(g, step, S, '#33282a');
  upper(g, pose, function () {
    part(g, cap(20, 41, 12, 49, 3.6), S1(S), { sd: 1.2 }); part(g, circ(11.6, 50, 3.6), S1('#d08a64'), { sd: 1 });
    part(g, function (g) { blob(g, [14, 48, 16, 38, 26, 35, 40, 36, 48, 40, 48, 50, 42, 57, 32, 59, 20, 57]); }, S, { sd: 3.6 }); part(g, function (g) { poly(g, [24, 38, 41, 38, 44, 57, 21, 57]); }, '#a5603c', { sd: 2 }); lavaCrack2(g, [17, 46, 20, 49, 18, 53]); part(g, function (g) { RR(g, 13.4, 40.4, 7, 5, 1); }, KN.red, { sd: 0.8 });      // 당번 완장

    var k = step === 1 ? 1 : step === 2 ? -1 : 0; part(g, function (g) { g.moveTo(15, 25); g.quadraticCurveTo(9, 14, 16, 7); g.quadraticCurveTo(17, 11, 20, 11); g.quadraticCurveTo(19, 1, 28 + k, -4); g.quadraticCurveTo(27, 3, 31, 6); g.quadraticCurveTo(34, 0, 40 + k, -1); g.quadraticCurveTo(38, 5, 42, 9); g.quadraticCurveTo(46, 7, 49, 4); g.quadraticCurveTo(52, 16, 47, 25); g.closePath(); }, '#ff7a2e', { sd: 2.6, hl: 1.2 }); part(g, function (g) { g.moveTo(20, 23); g.quadraticCurveTo(17, 15, 22, 13); g.quadraticCurveTo(25, 13, 27, 6); g.quadraticCurveTo(29, 13, 34, 13); g.quadraticCurveTo(38, 11, 39, 8); g.quadraticCurveTo(44, 17, 42, 24); g.closePath(); }, '#ffd45a', { flat: 1, ln: 0 });
    part(g, function (g) { blob(g, [16, 26, 19, 17, 31, 15, 43, 17, 48, 26, 45, 36, 32, 40, 20, 36]); }, '#d08a64', { sd: 2.8 }); part(g, function (g) { g.moveTo(20, 30); g.quadraticCurveTo(26, 35, 31, 33); g.lineTo(44, 32); g.quadraticCurveTo(48, 31, 48, 28); g.quadraticCurveTo(50, 38, 43, 43); g.lineTo(39, 41); g.lineTo(35, 45); g.lineTo(31, 41); g.lineTo(26, 43); g.quadraticCurveTo(19, 38, 20, 30); g.closePath(); }, '#efe6d6', { sd: 2 });
    gEyes(g, pose, 30.6, 25, 11.4, 2.9, { c: '#ffe9a0', k: '#6a1c08' }); line(g, [25.6, 20.6, 34, 21], M('#efe6d6'), 2.4); line(g, [38, 21, 45, 20.4], M('#efe6d6'), 2.2); [[26, 31], [28.6, 31.8]].forEach(function (q) { dot(g, q[0], q[1], 0.6, '#3a2a2c'); }); part(g, el(39, 29.6, 2.6, 2), '#b86a4c', { sd: 0.6, ln: 0.8 });
    var h = at ? [47, 44] : ca ? [52, 33] : [51.6, 46]; at0(g, h[0], h[1], at ? 1.15 : ca ? 0 : 0.1, 0.94, 0, function (g) { part(g, cap(0, 13, 0, -18, 1.7), KN.wood, { sd: 0.8 }); part(g, function (g) { g.moveTo(-7, -18); g.lineTo(7, -18); g.lineTo(7.6, -30); g.quadraticCurveTo(0, -38, -7.6, -30); g.closePath(); }, KN.steelD, { sd: 1.8, hl: 1 }); at0(g, 0, -27, 0, 0.9, 0, function (g) { flame(g, 0, 0, 1); }); });
    part(g, cap(45, 41, h[0], h[1], 3.8), S, { sd: 1.3 }); part(g, circ(h[0], h[1], 3.6), '#d08a64', { sd: 1 });
  });
}, function (g, p) { halo(g, 32, p === 'die' ? 36 : 10, p === 'cast' ? 26 : 17, '#ff9a3a', p === 'cast' ? 0.7 : 0.4); });
function lavaCrack2(g, p) { line(g, p, IK('#7a2a14'), 2.6); line(g, p, M('#ff8a2e'), 1.5); }
function kLegsC(g, step, c, b) { [[24.4, step === 1 ? 2 : 0], [39, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 4.4, 50, 8.8, 9 - L[1], 2.2); }, i ? c : S1(c), { sd: 1.3 }); part(g, function (g) { blob(g, [L[0] - 5.4, 61.4 - L[1], L[0] - 4.6, 56.4 - L[1], L[0] + 3, 56 - L[1], L[0] + 8, 58.8 - L[1], L[0] + 7.6, 61.4 - L[1]]); }, i ? b : S1(b), { sd: 1.1 }); }); }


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


function logP(g, x0, y0, x1, y1, w, c) { c = c || '#9a6a40'; line(g, [x0, y0, x1, y1], IK(c), w + 3.6); line(g, [x0, y0, x1, y1], M(c), w); var a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a), k = ny > 0 ? -1 : 1; line(g, [x0 + nx * w * 0.28 * k, y0 + ny * w * 0.28 * k, x1 + nx * w * 0.28 * k, y1 + ny * w * 0.28 * k], css(lt(m(c), 0.25)), w * 0.14); line(g, [x0 - nx * w * 0.24 * k, y0 - ny * w * 0.24 * k, x1 - nx * w * 0.24 * k, y1 - ny * w * 0.24 * k], css(S1(c)), w * 0.3); }
function rockF(g, x, y, r, c, back) { c = c || '#7c8092'; PL(g, [x - r, y - r * 0.1, x - r * 0.7, y - r * 0.8, x + r * 0.1, y - r, x + r * 0.9, y - r * 0.55, x + r, y + r * 0.3, x + r * 0.5, y + r * 0.9, x - r * 0.5, y + r * 0.95], back ? S1(c) : c, r * 0.28, 2); PL(g, [x - r * 0.66, y - r * 0.5, x, y - r * 0.82, x + r * 0.2, y - r * 0.5, x - r * 0.4, y - r * 0.2], lt(m(c), 0.22), 0, 0, 1); }
function lampP(g, x, y, s, on) { at0(g, x, y, 0, s, 0, function (g) { line(g, [0, -14, 0, -8], '#1c1418', 2.4); PL(g, [-7, -8, 7, -8, 5, -12, -5, -12], KN.steelD, 1.4, 1, 1.5); part(g, function (g) { RR(g, -6, -8, 12, 14, 3); }, on ? '#ffd45a' : '#3a3440', { sd: on ? 0 : 1.6, hl: 0, ln: 1.6 }); if (on) part(g, el(0, -1, 3, 4.6), '#fff8dc', { flat: 1, ln: 0 }); PL(g, [-8, 6, 8, 6, 7, 10, -7, 10], KN.steelD, 1.4, 1, 1.5); }); }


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


boss('pitWorm', { g: 'lost', side: 7, up: 19, bust: [172, 0, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, C = '#c98a80', D = '#9a5e5c', at = pose === 'atk', ca = pose === 'cast', hx = at ? 238 : pose === 'hit' ? 206 : 222, hy = at ? 84 : pose === 'hit' ? 66 : 58, i, t; sag(g, pose, W / 2, gy);
  function mound(x, w) { P2(g, [x - w, gy + 2, x - w * 0.7, gy - 14, x - w * 0.2, gy - 20, x + w * 0.4, gy - 18, x + w * 0.8, gy - 10, x + w, gy + 2], '#8a6a4c', 5, 2); [[-0.6, -12], [0.1, -17], [0.62, -11]].forEach(function (q) { P2(g, [x + q[0] * w - 7, gy + q[1], x + q[0] * w - 4, gy + q[1] - 8, x + q[0] * w + 6, gy + q[1] - 7, x + q[0] * w + 8, gy + q[1] + 2], '#a5835f', 2, 1.2, 1.5); }); }
  function seg(x, y, r, k) { part(g, circ(x, y, r), k % 2 ? D : C, { sd: r * 0.26, hl: 2, ln: 1.8 }); }

  for (i = 0; i <= 11; i++) { t = i / 11; seg(30 + t * 90, gy - 20 - Math.sin(t * 3.14) * 62, 15 + Math.sin(t * 3.14) * 9, i); } lampP(g, 66, gy - 72, 1.05, 1); mound(36, 30); mound(118, 32);

  var X = function (t) { return (1 - t) * (1 - t) * 176 + 2 * t * (1 - t) * 158 + t * t * hx; }, Y = function (t) { return (1 - t) * (1 - t) * (gy - 34) + 2 * t * (1 - t) * 50 + t * t * hy; };
  for (i = 0; i <= 9; i++) { t = i / 9; seg(X(t), Y(t), 34 - t * 1 + (ca ? 3 : 0), i); } lampP(g, X(0.28) + 2, Y(0.28), 1.15, 1); lampP(g, X(0.56) - 2, Y(0.56) + 4, 0.9, 1);
  g.save(); g.translate(hx + 8, hy); g.rotate(at ? 0.35 : pose === 'hit' ? -0.3 : 0.05);
  part(g, circ(0, 0, 41), C, { sd: 10, hl: 2.6, ln: 2, gl: function (g) { E(g, -18, -25, 9, 4, -0.6); } });
  part(g, el(17, 9, at || ca ? 26 : 23, at || ca ? 28 : 24), D, { sd: 3, hl: 1.6, ln: 1.8 }); part(g, el(18, 9, 18, 20), '#3a1420', { sd: 0, hl: 0, ln: 1.6 }); for (i = 0; i < 10; i++) { var a = i * 0.628; PL(g, [18 + Math.cos(a - 0.24) * 18.4, 9 + Math.sin(a - 0.24) * 20.4, 18 + Math.cos(a + 0.24) * 18.4, 9 + Math.sin(a + 0.24) * 20.4, 18 + Math.cos(a) * 9.4, 9 + Math.sin(a) * 11], '#fff3dc', 1, 0, 1.2); }
  gEyes(g, pose, -8, -22, 24, 6.6, { k: '#2a1418' }); at0(g, 0, -34, -0.1, 1.75, 0, function (g) { hHat(g, 0, 0, 0.9); }); g.restore();
  mound(178, 48);
}, lite: function (g, W, H, p) { if (p === 'die') return; halo(g, 66, H - 79, 30, '#ffd45a', 0.6); halo(g, 176, H - 94, p === 'cast' ? 46 : 32, '#ffd45a', 0.6); halo(g, p === 'atk' ? 254 : p === 'hit' ? 210 : 236, p === 'atk' ? 44 : 14, 24, '#fff0b0', 0.5); } });


boss('pitTitan', { g: 'lost', side: 13, up: 16, bust: [52, 8, 0.72], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2, at = pose === 'atk', ca = pose === 'cast', A = '#8f7a66', B = '#6c5a52', Cc = '#b09a7c'; sag(g, pose, cx, gy);
  function strata(p, c, sd) { function f(g) { poly(g, p); } part(g, f, c, { sd: sd || 11, hl: 2.8, ln: 2.2 }); return f; }
  function band(f, y, h, c) { g.save(); g.beginPath(); f(g); g.clip(); g.beginPath(); g.moveTo(0, y); for (var x = 0; x <= W; x += 28) g.lineTo(x, y + (x / 28 % 2 ? 5 : -3)); g.lineTo(W, y + h); for (x = W; x >= 0; x -= 28) g.lineTo(x, y + h + (Math.round(x / 28) % 2 ? 4 : -4)); g.closePath(); g.fillStyle = css(rgbA(c), 0.75); g.fill(); g.restore(); g.beginPath(); f(g); g.lineWidth = 2.2; g.lineJoin = 'round'; g.strokeStyle = IK(A); g.stroke(); }
  function rgbA(c) { return m(c); }
  [[cx - 40, at ? 12 : 0, 1], [cx + 40, 0, 0]].forEach(function (L) { var f = strata([L[0] - 34, gy - L[1], L[0] - 30, gy - 40 - L[1], L[0] - 26, gy - 92, L[0] + 26, gy - 92, L[0] + 32, gy - 38 - L[1], L[0] + 40, gy - L[1]], L[2] ? S1(A) : A, 9); band(f, gy - 58, 16, L[2] ? B : Cc); });
  g.save(); g.translate(cx, gy - 80); g.rotate(at ? 0.06 : pose === 'hit' ? -0.07 : 0); g.translate(-cx, -(gy - 80));
  var l = ca ? [26, gy - 232] : [24, gy - 92]; var f1 = strata([cx - 78, gy - 206, cx - 62, gy - 158, l[0] + 22, l[1] + 8, l[0] - 14, l[1] - 6], S1(A), 7); rockF(g, l[0] + 4, l[1], 29, A, 1);
  var bd = strata([cx - 64, gy - 70, cx - 82, gy - 130, cx - 80, gy - 190, cx - 48, gy - 218, cx + 48, gy - 218, cx + 82, gy - 190, cx + 84, gy - 130, cx + 64, gy - 70], A, 14); band(bd, gy - 186, 20, Cc); band(bd, gy - 128, 14, B); band(bd, gy - 96, 16, Cc);

  part(g, function (g) { g.moveTo(cx - 30, gy - 92); g.lineTo(cx - 30, gy - 142); g.quadraticCurveTo(cx - 28, gy - 176, cx + 2, gy - 177); g.quadraticCurveTo(cx + 34, gy - 176, cx + 36, gy - 142); g.lineTo(cx + 36, gy - 92); g.closePath(); }, '#241a24', { sd: 0, hl: 0, ln: 2 }); logP(g, cx - 30, gy - 88, cx - 28, gy - 150, 8); logP(g, cx + 36, gy - 88, cx + 34, gy - 150, 8); logP(g, cx - 36, gy - 154, cx + 42, gy - 154, 9);
  [[cx - 6], [cx + 12]].forEach(function (x) { line(g, [x[0], gy - 90, x[0], gy - 146], M('#b98a54'), 3.4); }); for (var i = 0; i < 6; i++) line(g, [cx - 6, gy - 96 - i * 9, cx + 12, gy - 96 - i * 9], M('#b98a54'), 2.8); lampP(g, cx + 24, gy - 130, 0.84, 1);
  P2(g, [cx - 82, gy - 188, cx - 78, gy - 214, cx - 50, gy - 222, cx - 34, gy - 208, cx - 46, gy - 198, cx - 60, gy - 192], '#7aa352', 5, 2.2); P2(g, [cx + 40, gy - 208, cx + 58, gy - 222, cx + 82, gy - 210, cx + 84, gy - 188, cx + 66, gy - 194], '#7aa352', 5, 2.2); pine(g, cx - 62, gy - 214, 1); pine(g, cx - 78, gy - 206, 0.7);

  g.save(); g.translate(cx + 6, gy - 236); g.rotate(at ? 0.08 : 0);
  var hd = strata([-40, 26, -48, -8, -34, -38, 0, -46, 36, -38, 50, -8, 42, 26, 14, 38, -14, 38], A, 9); band(hd, -34, 12, Cc);
  [[-24, 14, -34, 60], [-10, 20, -14, 72], [6, 22, 8, 80], [22, 20, 26, 68], [36, 12, 44, 54]].forEach(function (q) { line(g, [q[0], q[1], (q[0] + q[2]) / 2 + 3, (q[1] + q[3]) / 2, q[2], q[3]], IK('#8a6a48'), 9); }); [[-24, 14, -34, 60], [-10, 20, -14, 72], [6, 22, 8, 80], [22, 20, 26, 68], [36, 12, 44, 54]].forEach(function (q) { line(g, [q[0], q[1], (q[0] + q[2]) / 2 + 3, (q[1] + q[3]) / 2, q[2], q[3]], M('#a5845c'), 5.4); });      // 뿌리 수염
  PL(g, [-8, -10, 14, -10, 20, 14, 4, 20, -10, 14], lt(m(A), 0.14), 3, 1.8, 1.8); [[-24, -1], [28, 1]].forEach(function (e) { if (pose === 'hit' || pose === 'die') { line(g, [e[0] - 9, -6, e[0] + 9, -4], css(S2(A)), 5); return; } PL(g, [e[0] - 11, -12, e[0] + 11, -12, e[0] + 9, 2, e[0] - 9, 2], '#241a24', 0, 0, 1.8); PL(g, [e[0] - 7, at || ca ? -11 : -6, e[0] + 7, at || ca ? -11 : -6, e[0] + 6, 0, e[0] - 6, 0], '#ffc24a', 0, 0, 0.01); });
  PL(g, [-42, -14, -38, -26, -8, -20, -10, -10], B, 2, 1.4, 1.8); PL(g, [14, -10, 12, -20, 42, -26, 46, -14], B, 2, 1.4, 1.8); logP(g, -46, -42, 48, -42, 11); logP(g, -26, -36, -34, -56, 8); logP(g, 4, -40, 4, -62, 8); logP(g, 30, -36, 38, -56, 8); dial(g, 4, -41, 9.4); g.restore();
  var r = at ? [W - 30, gy - 132] : ca ? [W - 28, gy - 232] : [W - 26, gy - 88]; if (!ca) strata([cx + 58, gy - 160, cx + 78, gy - 208, r[0] + 14, r[1] - 8, r[0] - 22, r[1] + 8], A, 8); else rockF(g, cx + 78, gy - 196, 24, A); rockF(g, r[0] - 3, r[1], 32, A); g.restore();
}, lite: function (g, W, H, p) { if (p === 'die') return; var gy = H - 7; halo(g, W / 2 + 24, gy - 132, p === 'cast' ? 60 : 36, '#ffd45a', 0.6); if (p !== 'hit') [[-18], [34]].forEach(function (x) { halo(g, W / 2 + x[0], gy - 240, p === 'cast' ? 30 : 18, '#ffb43a', 0.55); }); } });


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

  g.save(); g.translate(cx + 6, gy - 118); g.rotate(at ? 0.08 : -0.02); P2(g, [-44, 2, -36, -28, 0, -38, 36, -28, 46, 0, 32, 24, 2, 30, -30, 24], DD, 7, 2.2, 2); [[-1], [1]].forEach(function (q) { PL(g, [q[0] * 36, -14, q[0] * 62, -22, q[0] * 54, 2, q[0] * 38, 6], DD, 3, 1.6); });
  P2(g, [-24, 0, -18, -14, 12, -18, 36, -12, 38, 8, 20, 22, -12, 20], '#0d0917', 0, 0, 1.4); at0(g, 8, 2, 0, 1.9, 0, function (g) { g.translate(-37.4, -27); K.duskEyes(g, { eye: '#f1ebff' }, pose === 'die' ? 'hit' : pose); }); PL(g, [-4, 12, 26, 11, 20, 18, 14, 14, 9, 19, 4, 14, 0, 18], '#f1ebff', 0, 0, 1);
  at0(g, -10, -34, -0.24, 1.0, 0, function (g) { PL(g, [-22, 8, -26, -20, -13, -8, 0, -26, 13, -8, 26, -20, 22, 8], KN.gold, 5, 2.2, 2); [[-26, -21], [0, -27], [26, -21]].forEach(function (q) { part(g, circ(q[0], q[1], 4.4), KN.red, { sd: 1.2, ln: 1.5 }); }); part(g, circ(0, -1, 4.6), '#6fd6e4', { sd: 1.2, ln: 1.5 }); }); line(g, [12, -40, 22, -48], '#f6f0e2', 1.8); PL(g, [20, -56, 34, -52, 31, -42, 17, -46], '#f6f0e2', 1.4, 0.8, 1.4); g.restore();      // 왕관에 달린 꼬리표: 빌린 거다
  var h = at ? [cx + 66, gy - 70] : ca ? [cx + 72, gy - 118] : [cx + 72, gy - 66]; at0(g, h[0], h[1], at ? 1.0 : ca ? -0.1 : 0.16, at ? 0.8 : 1, 0, function (g) { part(g, function (g) { g.moveTo(-5, 22); g.lineTo(5, 22); g.lineTo(13, -52); g.quadraticCurveTo(0, -66, -13, -52); g.closePath(); }, '#8a6242', { sd: 5, hl: 2, ln: 2 }); [[-6, -46], [5, -40], [-4, -28], [6, -52], [3, -18]].forEach(function (q) { PL(g, [q[0] - 4, q[1] + 3, q[0], q[1] - 6, q[0] + 4, q[1] + 3], KN.steel, 1.4, 1, 1.4); }); });
  part(g, cap(cx + 50, gy - 90, h[0], h[1], 14.6), D, { sd: 5, hl: 2, ln: 1.8 }); part(g, circ(h[0], h[1], 13), DD, { sd: 3.4, hl: 1.8, ln: 1.8 }); part(g, circ(cx - 62, gy - 48, 12), DD, { sd: 3, hl: 1.6, ln: 1.8 }); g.restore();
}, glow: function (g, W, H) { halo(g, W / 2, H - 80, 92, '#8a76ff', 0.34); }, lite: function (g, W, H, p) { halo(g, W / 2 + 2, H - (p === 'die' ? 44 : 65), p === 'cast' ? 54 : 36, '#ffc23e', p === 'cast' ? 0.66 : 0.44); } });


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


boss('pc_lavaL', { g: 'lost', side: 11, up: 17, bust: [48, 12, 0.76], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 4, at = pose === 'atk', ca = pose === 'cast', L = '#ef6a2a', Y = '#ffd45a', IR = '#4e5160'; sag(g, pose, cx, gy);
  P2(g, [cx - 78, gy + 1, cx - 70, gy - 12, cx - 30, gy - 18, cx + 36, gy - 17, cx + 74, gy - 10, cx + 82, gy + 1], '#c84a1e', 4, 2);
  [[cx - 28, at ? 7 : 0], [cx + 30, 0]].forEach(function (q) { P2(g, [q[0] - 22, gy - 2 - q[1], q[0] - 17, gy - 34, q[0] + 17, gy - 34, q[0] + 25, gy - 2 - q[1]], L, 5, 2); });
  g.save(); g.translate(cx, gy - 26); g.rotate(at ? 0.08 : pose === 'hit' ? -0.09 : 0); g.translate(-cx, -(gy - 26));
  var l = ca ? [cx - 78, gy - 112] : [cx - 72, gy - 42]; part(g, cap(cx - 44, gy - 82, l[0], l[1], 15), '#d4541f', { sd: 5, hl: 2, ln: 1.8 }); P2(g, [l[0] - 18, l[1], l[0] - 10, l[1] - 17, l[0] + 11, l[1] - 15, l[0] + 17, l[1] + 3, l[0] + 4, l[1] + 16, l[0] - 12, l[1] + 13], '#d4541f', 5, 2);
  P2(g, [cx - 50, gy - 40, cx - 58, gy - 82, cx - 34, gy - 106, cx + 36, gy - 106, cx + 60, gy - 82, cx + 52, gy - 40, cx + 28, gy - 20, cx - 28, gy - 20], L, 11, 3, 2.2);
  P2(g, [cx - 30, gy - 46, cx - 26, gy - 72, cx + 2, gy - 82, cx + 30, gy - 70, cx + 32, gy - 46, cx + 4, gy - 34], Y, 0, 0, 0.01); P2(g, [cx - 14, gy - 50, cx - 10, gy - 64, cx + 6, gy - 68, cx + 18, gy - 58, cx + 14, gy - 46], '#fff3c0', 0, 0, 0.01);
  [[gy - 88, 55], [gy - 38, 49]].forEach(function (b) { curve(g, cx - b[1], b[0], cx, b[0] + 14, cx + b[1], b[0], IK(IR), 13); curve(g, cx - b[1], b[0], cx, b[0] + 14, cx + b[1], b[0], M(IR), 9); for (var i = -3; i < 4; i++) dot(g, cx + i * 14, b[0] + 7 - Math.abs(i) * 1.4, 2.2, M(KN.steel)); });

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


boss('pc_tombL', { g: 'lost', side: 14, up: 16, bust: [28, 16, 0.76], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 3, at = pose === 'atk', ca = pose === 'cast', ST = '#a99c86', PJ = '#5b78a8', BD2 = '#e3d8bd'; sag(g, pose, cx, gy);
  g.save(); g.translate(cx, gy); g.rotate(at ? 0.06 : pose === 'hit' ? -0.06 : 0); g.translate(-cx, -gy);

  PL(g, [cx - 38, gy, cx - 60, gy - 104, cx - 40, gy - 166, cx + 42, gy - 166, cx + 62, gy - 104, cx + 40, gy], ST, 9, 2.6, 2.2); PL(g, [cx - 30, gy - 8, cx - 49, gy - 104, cx - 33, gy - 156, cx + 35, gy - 156, cx + 51, gy - 104, cx + 32, gy - 8], '#2c2636', 0, 0, 2); [[cx - 47, gy - 66], [cx + 48, gy - 66], [cx - 40, gy - 26], [cx + 41, gy - 26]].forEach(function (q) { PL(g, [q[0] - 4, q[1], q[0], q[1] - 6, q[0] + 4, q[1], q[0], q[1] + 6], KN.gold, 1.2, 1, 1.4); });
  P2(g, [cx - 42, gy - 106, cx - 44, gy - 146, cx - 26, gy - 158, cx + 30, gy - 158, cx + 46, gy - 146, cx + 44, gy - 106, cx, gy - 98], '#f4eedd', 6, 2, 1.8); [[cx - 40, gy - 152, cx - 46, gy - 160], [cx + 42, gy - 152, cx + 50, gy - 160]].forEach(function (l) { line(g, l, M(KN.gold), 4); });

  P2(g, [cx - 38, gy - 20, cx - 42, gy - 76, cx - 22, gy - 96, cx + 24, gy - 96, cx + 44, gy - 76, cx + 40, gy - 20, cx, gy - 10], PJ, 8, 2.2, 2); [[-20, -78], [8, -84], [28, -70], [-4, -64]].forEach(function (q) { shine(g, cx + q[0], gy + q[1], 5, '#ffe08a'); });
  P2(g, [cx - 40, gy - 14, cx - 44, gy - 50, cx - 20, gy - 58, cx + 6, gy - 50, cx + 30, gy - 58, cx + 45, gy - 48, cx + 41, gy - 14, cx, gy - 4], '#a8545a', 6, 2.2, 2); [[-28, -52, -26, -14], [0, -46, 0, -8], [28, -52, 26, -14]].forEach(function (l) { line(g, [cx + l[0], gy + l[1], cx + l[2], gy + l[3]], css(S1('#a8545a')), 2.2); }); PL(g, [cx - 43, gy - 48, cx - 20, gy - 57, cx + 6, gy - 49, cx + 30, gy - 57, cx + 45, gy - 47, cx + 44, gy - 39, cx + 30, gy - 47, cx + 6, gy - 39, cx - 20, gy - 47, cx - 43, gy - 40], '#f4eedd', 2, 1.4, 1.6);

  g.save(); g.translate(cx + 2, gy - 120); g.rotate(at ? 0 : 0.12); P2(g, [-34, 0, -28, -26, 0, -34, 28, -26, 35, 0, 26, 24, 0, 30, -26, 24], BD2, 7, 2.2, 2); [[-30, -14, 30, -20], [-33, 12, 32, 18]].forEach(function (l) { curve(g, l[0], l[1], 0, l[1] + 9, l[2], l[3], css(S1(BD2)), 2.2); });
  if (at || ca) { gEyes(g, '', -6, -1, 25, 7.4, { k: '#2c2636', c: '#ffe9a8', mad: 1, b: '#2c2636' }); part(g, el(8, 17, 8, 6), '#6a2f38', { sd: 0, hl: 0, ln: 1.8 }); } else if (pose === 'hit' || pose === 'die') gEyes(g, pose, -6, 0, 25, 7, { x: '#2c2636' }); else { [[-6], [19]].forEach(function (e) { g.beginPath(); g.arc(e[0], -3, 7.4, 0.35, 2.8); g.lineWidth = 3.4; g.lineCap = 'round'; g.strokeStyle = '#2c2636'; g.stroke(); }); part(g, el(8, 16, 5, 4), '#6a2f38', { sd: 0, hl: 0, ln: 1.6 }); tear(g, 14, 21, 1.8); }
  blush(g, -17, 9, 5); blush(g, 27, 8, 4); at0(g, 5, -32, 0.1, 1, 0, function (g) { PL(g, [-24, 8, -27, -16, -13, -6, 0, -22, 13, -6, 27, -16, 24, 8], KN.gold, 5, 2.2, 2); [[-27, -17], [0, -23], [27, -17]].forEach(function (q) { part(g, circ(q[0], q[1], 4), '#8f7dd0', { sd: 1.2, ln: 1.5 }); }); }); g.restore();

  var h = at ? [cx + 66, gy - 84] : ca ? [cx + 60, gy - 134] : [cx + 56, gy - 70]; part(g, cap(cx + 34, gy - 84, h[0], h[1], 11), PJ, { sd: 4, hl: 1.8, ln: 1.8 }); at0(g, h[0] + 2, h[1] - 17, at ? 0.3 : 0, 1, 0, function (g) { [[-9, -0.5], [9, 0.5]].forEach(function (q) { at0(g, q[0], -14, q[1], 1, 0, function (g) { part(g, function (g) { g.arc(0, 0, 7.4, 3.14, 6.28); g.closePath(); }, KN.red, { sd: 1.6, ln: 1.6 }); }); }); line(g, [-9, 12, -13, 18], IK(KN.gold), 4); line(g, [9, 12, 13, 18], IK(KN.gold), 4); dial(g, 0, 0, 15.6, KN.red, 0.2, 5.8); }); part(g, circ(h[0], h[1], 8.6), BD2, { sd: 2.4, hl: 1.4, ln: 1.7 });
  part(g, cap(cx - 34, gy - 82, cx - 44, gy - 52, 11), S1(PJ), { sd: 4, hl: 1.6, ln: 1.8 }); part(g, circ(cx - 44, gy - 48, 8.4), S1(BD2), { sd: 2.4, ln: 1.7 }); g.restore();
}, lite: function (g, W, H, p) { if (p === '') { var x = W / 2 + 14, y = H - 118; g.beginPath(); g.arc(x + 12, y + 6, 11, 0, 6.3); g.fillStyle = 'rgba(190,226,250,.5)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(235,248,255,.95)'; g.stroke(); dot(g, x + 8, y + 2, 2.6, '#fff'); } if (p === 'cast') halo(g, W / 2 + 58, H - 158, 40, '#ffe08a', 0.6); } });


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


boss('pc_rotL', { g: 'lost', side: 12, up: 17, bust: [58, 34, 0.72], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 6, up = pose === 'die' ? 0 : 14, at = pose === 'atk', ca = pose === 'cast', B = '#4d6456', Eg = '#efe6c4'; sag(g, pose, cx, gy); g.translate(0, -up);
  g.save(); g.translate(cx, gy - 70); g.rotate(at ? 0.1 : pose === 'hit' ? -0.1 : 0); g.translate(-cx, -(gy - 70));
  [[-0.5, 1], [-1.05, 0.86], [0.42, 1], [0.92, 0.84]].forEach(function (q, i) { at0(g, cx + (i < 2 ? -18 : 14), gy - 92, q[0] + (at ? 0.18 : 0), q[1], 0, function (g) { part(g, function (g) { g.moveTo(0, 0); g.bezierCurveTo(-34, -26, -30, -80, 2, -82); g.bezierCurveTo(30, -78, 28, -28, 0, 0); g.closePath(); }, '#b9d6d8', { sd: 5, hl: 2.4, ln: 2 }); line(g, [0, -6, -4, -70], M('#7f9ea4'), 1.8); line(g, [0, -26, 14, -58], M('#7f9ea4'), 1.6); line(g, [-1, -34, -17, -58], M('#7f9ea4'), 1.6); }); });

  P2(g, [cx - 62, gy - 34, cx - 58, gy - 70, cx - 26, gy - 88, cx + 12, gy - 76, cx + 22, gy - 40, cx - 2, gy - 8, cx - 40, gy - 6], B, 9, 2.6, 2.2); [[cx - 50, gy - 72, cx - 20, gy - 52, cx + 14, gy - 66], [cx - 60, gy - 48, cx - 20, gy - 24, cx + 20, gy - 40]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], css(S2(B)), 5); }); [[-42, -36, 7], [-26, -26, 8], [-34, -52, 6], [-10, -32, 6]].forEach(function (q) { part(g, el(cx + q[0], gy + q[1], q[2], q[2] * 0.76, -0.4), Eg, { sd: 1.6, hl: 1.2, ln: 1.4 }); });
  P2(g, [cx - 14, gy - 92, cx + 8, gy - 108, cx + 40, gy - 102, cx + 46, gy - 70, cx + 20, gy - 52, cx - 8, gy - 62], '#5d7664', 7, 2.2, 2); [[-2, -94], [12, -100], [26, -100]].forEach(function (q) { line(g, [cx + q[0], gy + q[1], cx + q[0] - 3, gy + q[1] - 9], IK(B), 2.4); });

  [[cx + 2, gy - 58, cx - 4, gy - 38, cx + 6, gy - 16], [cx - 22, gy - 14, cx - 30, gy - 2, cx - 22, gy + 8]].forEach(function (q) { line(g, q, IK(B), 7); line(g, q, M('#5d7664'), 3.6); });

  g.save(); g.translate(cx + 48, gy - 98); g.rotate(at ? 0.12 : 0); P2(g, [-30, 2, -24, -24, 4, -31, 30, -22, 34, 2, 24, 22, 0, 28, -22, 20], '#6d8a72', 7, 2.2, 2);
  [[-10, -4, 16], [20, -4, 14]].forEach(function (e, i) { part(g, el(e[0], e[1], e[2], e[2] * 1.12), '#b8433e', { sd: 4, hl: 2, ln: 2.2 }); [[-6, -4], [0, -8], [4, -1], [-3, 5], [5, 8]].forEach(function (d) { dot(g, e[0] + d[0], e[1] + d[1], 2, css(lt(m('#b8433e'), 0.24))); }); if (pose === 'hit' || pose === 'die') line(g, i ? [e[0] + 7, e[1] - 7, e[0] - 5, e[1], e[0] + 7, e[1] + 7] : [e[0] - 7, e[1] - 7, e[0] + 5, e[1], e[0] - 7, e[1] + 7], '#2a1014', 4); else { dot(g, e[0] + 4, e[1] + 2, 5.4, '#2a1014'); dot(g, e[0] + 2, e[1] - 1, 2.2, '#fff'); [[-1, -14], [5, -13]].forEach(function (d) { line(g, [e[0] + d[0] * 1.4 + (i ? 0 : -2), e[1] + d[1], e[0] + d[0] * 2 + (i ? 1 : -4), e[1] + d[1] - 6], '#1c1418', 2.4); }); } });
  curve(g, 4, 18, 10, 22, 16, 17, '#2a1014', 2.6); PL(g, [8, 22, 14, 21, 12, 32], '#3a4a3e', 1, 0, 1.4);
  part(g, function (g) { g.moveTo(-31, -10); g.quadraticCurveTo(-30, -40, 4, -42); g.quadraticCurveTo(34, -40, 35, -12); g.quadraticCurveTo(2, -30, -31, -10); g.closePath(); }, '#e0a0a8', { sd: 5, hl: 2, ln: 2 }); [[-14, -28], [2, -35], [18, -30], [26, -20], [-22, -18]].forEach(function (q) { dot(g, q[0], q[1], 2.6, M(KN.w)); }); PL(g, [-28, -6, -44, -2, -40, 8, -28, 2], '#e0a0a8', 2, 1.4, 1.8); PL(g, [-28, 0, -36, 16, -26, 16, -24, 4], '#e0a0a8', 2, 1.4, 1.8); g.restore();

  var h = at ? [cx + 72, gy - 44] : ca ? [cx + 60, gy - 56] : [cx + 56, gy - 38]; line(g, [cx + 34, gy - 72, h[0] - 14, h[1] - 14], IK(B), 7); line(g, [cx + 34, gy - 72, h[0] - 14, h[1] - 14], M('#5d7664'), 3.6); g.beginPath(); g.arc(h[0], h[1] - 2, 22, 3.3, 6.1); g.lineWidth = 7; g.strokeStyle = IK('#a8763e'); g.stroke(); g.lineWidth = 3.8; g.strokeStyle = M('#c8904e'); g.stroke(); [[-13, -4], [0, -8], [13, -4], [-6, -13], [8, -13]].forEach(function (q, i) { part(g, el(h[0] + q[0], h[1] + q[1], 8.6, 7.4), Eg, { sd: 2, hl: 1.4, ln: 1.6 }); if (i === 1) { dot(g, h[0] - 2, h[1] - 9, 1.3, '#2a1014'); dot(g, h[0] + 3, h[1] - 9, 1.3, '#2a1014'); } }); PL(g, [h[0] - 24, h[1] - 3, h[0] + 24, h[1] - 3, h[0] + 17, h[1] + 21, h[0] - 17, h[1] + 21], '#b98246', 5, 2, 2); [[4], [12]].forEach(function (y) { line(g, [h[0] - 20, h[1] + y[0], h[0] + 20, h[1] + y[0]], css(S2('#b98246')), 2); }); g.restore();
}, lite: function (g, W, H, p) { if (p === 'die') return; [[20, 60], [W - 24, 34], [34, 24], [W - 14, 100]].forEach(function (q, i) { dot(g, q[0], q[1], 3, '#1c1418'); [[-1], [1]].forEach(function (s) { g.beginPath(); E(g, q[0] + s[0] * 3.4, q[1] - 3, 3, 1.7, s[0] * 0.6); g.fillStyle = 'rgba(220,240,244,.85)'; g.fill(); }); }); if (p === 'cast') halo(g, W / 2 + 52, H - 80, 56, '#c6e07a', 0.6); } });


boss('pc_bloodL', { g: 'lost', side: 6, up: 15, bust: [96, 10, 0.62], draw: function (g, W, H, pose) {
  var gy = H - 7, A = '#8c3a40', B = '#6a2a34', TH = '#efe2c6', at = pose === 'atk', op = at || pose === 'cast' ? 1 : pose === 'hit' ? 0.3 : pose === 'die' ? 0 : 0.66, cx = 176, i;
  function sp(x, y, h, w, r) { at0(g, x, y, r || 0, 1, 0, function (g) { PL(g, [-w, 6, -w * 0.3, -h, w, 6], '#b98a6a', w * 0.5, 1.8, 1.8); }); }

  part(g, function (g) { g.moveTo(8, gy - 52); g.quadraticCurveTo(0, gy - 20, 24, gy); g.lineTo(130, gy); g.lineTo(130, gy - 96); g.quadraticCurveTo(92, gy - 92, 70, gy - 62); g.quadraticCurveTo(48, gy - 34, 34, gy - 40); g.quadraticCurveTo(22, gy - 46, 24, gy - 62); g.closePath(); }, B, { sd: 9, hl: 2.4, ln: 2.2 }); PL(g, [16, gy - 54, 4, gy - 76, 24, gy - 86, 34, gy - 62], '#b98a6a', 4, 2, 2); [[52, gy - 48, 15, 7, -0.6], [72, gy - 68, 19, 8, -0.5], [94, gy - 88, 23, 9, -0.35]].forEach(function (q) { sp(q[0], q[1], q[2], q[3], q[4]); });
  P2(g, [82, gy + 1, 80, gy - 22, 100, gy - 32, 122, gy - 22, 128, gy + 1], A, 5, 2, 2); [[88], [101], [114]].forEach(function (x) { PL(g, [x[0] - 5, gy - 7, x[0] + 5, gy - 7, x[0] + 5, gy + 3, x[0] - 3, gy + 3], TH, 1.4, 1, 1.5); });

  var ty = gy - 96 - op * 26, by = gy - 34; [[128, ty - 6, 28, 11, -0.4], [158, ty - 24, 34, 12, -0.18], [192, ty - 30, 34, 12, 0.02], [226, ty - 22, 26, 10, 0.24]].forEach(function (q) { sp(q[0], q[1], q[2], q[3], q[4]); });
  part(g, function (g) { g.moveTo(112, gy); g.quadraticCurveTo(96, ty + 40, 120, ty + 4); g.quadraticCurveTo(146, ty - 28, 200, ty - 28); g.quadraticCurveTo(262, ty - 24, 288, ty + 22); g.quadraticCurveTo(294, ty + 40, 282, ty + 44); g.lineTo(280, gy); g.closePath(); }, A, { sd: 11, hl: 3, ln: 2.4 });

  part(g, function (g) { g.moveTo(140, gy - 10); g.quadraticCurveTo(124, ty + 46, 160, ty + 26); g.quadraticCurveTo(210, ty + 14, 282, ty + 44); g.lineTo(284, gy - 14); g.quadraticCurveTo(210, gy + 4, 140, gy - 10); g.closePath(); }, '#2a0e18', { sd: 0, hl: 0, ln: 2 });
  if (op > 0.2) { part(g, function (g) { g.moveTo(158, gy - 8); g.quadraticCurveTo(156, gy - 44, 184, gy - 58 - op * 8); g.quadraticCurveTo(214, gy - 62 - op * 8, 224, gy - 44); g.quadraticCurveTo(244, gy - 30, 280, gy - 26); g.lineTo(280, gy - 6); g.closePath(); }, '#c8545a', { sd: 6, hl: 2, ln: 2 }); curve(g, 176, gy - 36, 210, gy - 40, 262, gy - 20, css(S1('#c8545a')), 2.6); [[196, gy - 28], [226, gy - 23], [252, gy - 18]].forEach(function (q) { part(g, el(q[0], q[1], 7, 2.8, 0.2), '#a08a72', { sd: 1, ln: 1.4 }); }); lampP(g, 178, ty + 48 + (1 - op) * 4, 1.05, 1); line(g, [178, ty + 24, 178, ty + 34], '#1c1418', 2.4); }      // 혀는 길처럼 나 있고 천장에 등불이 걸렸다
  [[156, 20, 8], [184, 26, 9], [212, 22, 8], [240, 28, 9], [268, 24, 8]].forEach(function (q, k) { var y = ty + [24, 21, 22, 28, 38][k]; PL(g, [q[0] - q[2], y - 4, q[0] + q[2], y - 1, q[0] + 1, y + q[1] * (0.55 + op * 0.45)], TH, 3, 1.6, 1.8); });
  part(g, function (g) { g.moveTo(112, gy); g.quadraticCurveTo(116, gy - 24, 140, gy - 20); g.quadraticCurveTo(210, gy - 10, 278, gy - 22); g.quadraticCurveTo(298, gy - 22, 294, gy); g.closePath(); }, A, { sd: 5, hl: 2.4, ln: 2.2 }); [[150, 18, 7], [176, 22, 8], [206, 17, 7], [236, 23, 8], [264, 19, 7]].forEach(function (q) { PL(g, [q[0] - q[2], gy - 13, q[0] + q[2], gy - 13, q[0], gy - 13 - q[1] * (0.6 + op * 0.4)], TH, 3, 1.6, 1.8); });

  part(g, el(272, ty + 16, 5.6, 4, 0.5), '#2a0e18', { sd: 0, hl: 0, ln: 1.4 }); [[178, ty - 6, 11], [222, ty - 6, 10]].forEach(function (e, i) { if (pose === 'hit' || pose === 'die') { line(g, i ? [e[0] + 9, e[1] - 7, e[0] - 6, e[1], e[0] + 9, e[1] + 7] : [e[0] - 9, e[1] - 7, e[0] + 6, e[1], e[0] - 9, e[1] + 7], '#2a0e18', 4.6); return; } part(g, circ(e[0], e[1], e[2]), '#ffc94a', { sd: 2, hl: 0, ln: 2.4 }); part(g, el(e[0] + 2, e[1], 3, 7.6), '#2a0e18', { flat: 1, ln: 0 }); dot(g, e[0] - 2, e[1] - 4, 2, '#fff'); line(g, i ? [e[0] - 12, e[1] - 9, e[0] + 14, e[1] - 17] : [e[0] - 14, e[1] - 17, e[0] + 12, e[1] - 9], css(S2(A)), 7); });
  [[134, ty + 30, 6], [140, ty + 46, 4], [248, ty + 2, 4]].forEach(function (q) { part(g, circ(q[0], q[1], q[2]), '#a85054', { sd: 1.4, ln: 1.4 }); });
}, lite: function (g, W, H, p) { if (p === 'die' || p === 'hit') return; var ty = H - 103 - (p ? 26 : 17); halo(g, 178, ty + 48, p === 'cast' ? 60 : 30, '#ffd45a', 0.6); if (p === 'cast') halo(g, 240, H - 60, 56, '#ff7a3a', 0.6); } });


boss('pc_duskL', { g: 'dusk', side: 12, up: 25, bust: [46, 40, 0.74], draw: function (g, W, H, pose) {
  var gy = H - 7, cx = W / 2 - 8, at = pose === 'atk', ca = pose === 'cast', D = '#4a3f78', DD = '#2a2145', DL = '#6a5ca2'; sag(g, pose, cx, gy);
  g.save(); g.translate(cx, gy - 20); g.rotate(at ? 0.09 : pose === 'hit' ? -0.1 : 0); g.translate(-cx, -(gy - 20));
  function scythe(g) { line(g, [0, 70, -4, 0, 4, -84], IK('#6a4a5a'), 11); line(g, [0, 70, -4, 0, 4, -84], M('#7d5a68'), 7); part(g, function (g) { g.moveTo(10, -92); g.quadraticCurveTo(-34, -112, -84, -66); g.quadraticCurveTo(-90, -58, -88, -50); g.quadraticCurveTo(-46, -86, 8, -74); g.closePath(); }, '#aeb4cc', { sd: 5, hl: 2.4, ln: 2.2 }); curve(g, -84, -54, -46, -86, 4, -77, '#f4f2ff', 2.4); part(g, circ(5, -83, 8), KN.gold, { sd: 2, ln: 1.8 }); }
  var h = at ? [cx + 62, gy - 78] : ca ? [cx + 68, gy - 104] : [cx + 64, gy - 90];
  if (!at) at0(g, h[0], h[1], ca ? 0.08 : 0.04, 1.14, 0, scythe);
  var fl = at ? -8 : pose === 'hit' ? 6 : 0; part(g, function (g) { g.moveTo(cx - 34, gy - 112); g.quadraticCurveTo(cx - 74, gy - 72, cx - 82 + fl, gy - 6); [[-66, -20], [-58, 2], [-44, -16], [-32, 3], [-16, -14], [0, 3], [16, -14], [32, 3], [46, -15], [58, 1], [68, -18]].forEach(function (p) { g.lineTo(cx + p[0], gy + p[1]); }); g.quadraticCurveTo(cx + 64, gy - 72, cx + 36, gy - 112); g.closePath(); }, D, { sd: 12, hl: 2.8, ln: 2.2 }); [[-40, -80, -56, -20], [-12, -60, -20, -16], [24, -60, 32, -16]].forEach(function (l) { curve(g, cx + l[0], gy + l[1], cx + (l[0] + l[2]) / 2 - 4, gy + (l[1] + l[3]) / 2, cx + l[2], gy + l[3], css(S2(D)), 2.6); });
  part(g, circ(cx + 4, gy - 66, 16), DD, { sd: 3, hl: 1.6, ln: 2 }); part(g, circ(cx + 4, gy - 66, 11), '#0b0814', { sd: 0, hl: 0, ln: 1.4 }); [[-5], [5]].forEach(function (x) { line(g, [cx + 4 + x[0], gy - 78, cx + 4 + x[0], gy - 54], M(DL), 2.6); });      // 저도 꺼져 있다
  part(g, cap(cx - 38, gy - 96, cx - 58, gy - 62, 13), DD, { sd: 4, hl: 1.8, ln: 1.8 }); lampP(g, cx - 62, gy - 36, 1.35, 0); part(g, circ(cx - 60, gy - 58, 9), DL, { sd: 2.4, ln: 1.8 });

  g.save(); g.translate(cx + 4, gy - 124); g.rotate(at ? 0.1 : 0.02); part(g, function (g) { g.moveTo(-6, -46); g.quadraticCurveTo(-34, -60, -62, -44); g.quadraticCurveTo(-46, -40, -46, -28); g.quadraticCurveTo(-54, -4, -44, 22); g.quadraticCurveTo(-20, 34, 6, 30); g.quadraticCurveTo(36, 32, 44, 12); g.quadraticCurveTo(48, -40, -6, -46); g.closePath(); }, DD, { sd: 9, hl: 2.6, ln: 2.2, gl: function (g) { E(g, -22, -28, 7, 3.4, -0.6); } }); P2(g, [-22, 0, -14, -22, 12, -28, 36, -18, 38, 6, 20, 24, -8, 22], '#0b0814', 0, 0, 1.8); at0(g, 10, 0, 0, 2.05, 0, function (g) { g.translate(-37.4, -27); K.duskEyes(g, { eye: '#f1ebff' }, pose === 'die' ? 'hit' : pose); }); if (at || ca) PL(g, [-2, 13, 26, 12, 18, 20, 4, 20], '#a998ff', 0, 0, 0.01); g.restore();
  if (at) at0(g, h[0], h[1], 1.02, 0.84, 0, scythe);
  part(g, cap(cx + 34, gy - 98, h[0], h[1], 13.4), D, { sd: 4.4, hl: 2, ln: 1.8 }); part(g, circ(h[0], h[1], 10.4), DL, { sd: 3, hl: 1.6, ln: 1.8 }); if (!at) [[8, -46, 0.8], [6, -22, 0.7]].forEach(function (q) { lampP(g, h[0] + q[0] + 6, h[1] + q[1], q[2], 0); }); g.restore();
}, glow: function (g, W, H, p) { halo(g, W / 2, H - 90, 104, '#7c66ff', p === 'cast' ? 0.62 : 0.38); }, lite: function (g, W, H, p) { if (p === 'atk') { curve(g, W - 10, 60, W + 6, 150, W - 70, H - 14, 'rgba(233,224,255,.85)', 5); curve(g, W - 14, 62, W - 2, 148, W - 74, H - 18, 'rgba(156,134,255,.55)', 10); } if (p === 'cast') halo(g, W / 2 - 4, H - 73, 46, '#a88cff', 0.6); } });
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;


var EC = { a: '#9db6be', A: '#718d9a', D: '#455f6d', h: '#bed1d4', f: '#e6eeea', v: '#13242c', cy: '#7ff6ec', pk: '#ff86cd', t: '#c0657c', y: '#cdbd8e' };
function xf(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r || 0); if (s && s !== 1) g.scale(s, s); fn(g); g.restore(); }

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

function bits(g, L, a) { L.forEach(function (b, i) { g.fillStyle = css(rgb([EC.cy, EC.pk, EC.f][(b[3] == null ? i : b[3]) % 3]), a == null ? 0.9 : a); g.fillRect(b[0], b[1], b[2], b[2]); }); }
function echoLite(g, pose) {
  if (pose === 'die') { halo(g, 32, 34, 24, EC.cy, 0.28); bits(g, [[14, 40, 3.4], [20, 33, 2.8], [25, 41, 2.2], [30, 27, 3.6], [36, 36, 3], [41, 24, 2.6], [45, 34, 3.4], [27, 17, 2.4], [35, 13, 2], [21, 21, 1.8], [49, 18, 2], [31, 6, 1.6], [42, 9, 1.4]]); return; }
  var k = pose === 'hit' ? 1.35 : 1; bits(g, [[6, 44, 2 * k], [9.4, 47.6, 1.5 * k], [3.6, 48.6, 1.2 * k], [54, 26, 1.9 * k], [57.6, 29, 1.3 * k], [55, 49, 1.7 * k], [58.6, 46, 1.1 * k]]);
  if (pose === 'cast') halo(g, 34, 36, 26, EC.cy, 0.34);
}
function echoGlow(g) { halo(g, 32, 36, 27, EC.cy, 0.24); }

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

function noFace(g, o) { o = o || {}; part(g, function (g) { g.moveTo(18.6, 24); g.quadraticCurveTo(18.6, 11, 32, 11); g.quadraticCurveTo(45.6, 11, 45.4, 25); g.quadraticCurveTo(45, 34, 38.4, 36.6); g.quadraticCurveTo(32, 38.4, 26, 36.4); g.quadraticCurveTo(18.6, 33, 18.6, 24); g.closePath(); }, o.c || EC.f, { sd: 4, hl: 1.2 }); part(g, el(20.4, 27.4, 2.8, 3.4, -0.1), o.c || EC.f, { sd: 1, hl: 0.4 }); faceOn(g); }
function faceOn(g) {      // 겉옷 (stem.js) 이 얼굴을 고를 때만
  if (FACE.k === 'black') { [[28, 26.4], [38.6, 26]].forEach(function (e) { g.fillStyle = '#0c0a14'; g.beginPath(); E(g, e[0], e[1], 3.1, 4.4); g.fill(); }); curve(g, 30.4, 33.4, 33.2, 32.2, 36, 33.2, '#4a3c48', 1.1); }
  else if (FACE.k === 'sleep') { curve(g, 24.6, 26, 28, 29, 31.2, 26, '#2a2430', 1.4); curve(g, 35.4, 25.8, 38.8, 28.8, 42, 25.8, '#2a2430', 1.4); part(g, circ(33.6, 32.4, 1.7), '#7a4a55', { sd: 0, hl: 0, ln: 0.6 }); part(g, circ(42.6, 32.6, 3.2), '#dff4ff', { sd: 0.6, hl: 0.8, ln: 0.6 }); }
}
N.echoKit = { EC: EC, legs: legs, noFace: noFace, arm: function () { return arm.apply(null, arguments); }, xf: xf };
function arm(g, x0, y0, h, c, r, hand) { part(g, cap(x0, y0, h[0], h[1], r || 2.6), c, { sd: 1.1, hl: 0.8 }); part(g, circ(h[0], h[1], (r || 2.6) + 0.1), hand || EC.f, { sd: 0.8, hl: 0.6 }); }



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

    var pa = pose === 'atk' ? 0.32 : 0; xf(g, 36, 46, pa, 1, function (g) { part(g, function (g) { RR(g, -1.9, -44, 3.8, 45, 1); }, '#dcc07a', { sd: 1.1, hl: 0.9 }); for (var i = 0; i < 9; i++) line(g, [-1.7, -39.6 + i * 4.8, 1.7, -42 + i * 4.8], css(sh2(m('#dcc07a'))), 1); part(g, circ(0, -43, 3.1), '#f0dba0', { sd: 1, hl: 0.8 }); });
    part(g, cap(24, 38, 28.6, 46.4, 2.8), EC.D, { sd: 0.9 }); part(g, el(30.4, 48, 3.4, 2, 0.2), EC.D, { sd: 0.5 });
    part(g, function (g) { g.moveTo(17.6, 38.6); g.quadraticCurveTo(17.4, 28.6, 23, 27.6); g.quadraticCurveTo(29.6, 28, 30, 38.4); g.quadraticCurveTo(24, 41, 17.6, 38.6); g.closePath(); }, '#7f9fc0', { sd: 2, hl: 0.9 });
    xf(g, 23.4, 17, 0, 0.78, function (g) { g.translate(-32, -24); noFace(g); part(g, function (g) { g.moveTo(17.4, 28); g.quadraticCurveTo(14.8, 7, 32, 7); g.quadraticCurveTo(47.6, 7, 46.6, 21); g.quadraticCurveTo(41, 13, 32, 16.6); g.quadraticCurveTo(23, 18, 21.6, 30); g.closePath(); }, EC.A, { sd: 2.2, hl: 1.1 }); part(g, function (g) { g.moveTo(17, 15); g.quadraticCurveTo(20, 0, 34, 1.4); g.quadraticCurveTo(45, 3, 46, 12); g.quadraticCurveTo(32, 8, 17, 15); g.closePath(); }, EC.t, { sd: 1.8, hl: 1 }); part(g, circ(32, 0.6, 2.8), EC.f, { sd: 0.9 }); });
    part(g, cap(26.6, 31, 36.4 + (pa ? 5 : 0), 27.4, 2.3), '#7f9fc0', { sd: 0.9 }); part(g, circ(36.6 + (pa ? 5 : 0), 27, 2.6), EC.f, { sd: 0.8 });
    g.restore();
  }
});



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

    P(function (g) { g.moveTo(cx - 25, 92); g.quadraticCurveTo(cx - 40, 140, cx - 46 - a * 2, gy - 6); [[cx - 34, gy + 1], [cx - 20, gy - 4], [cx - 6, gy + 2], [cx + 10, gy - 3], [cx + 26, gy + 2], [cx + 38, gy - 3], [cx + 48 - a * 2, gy - 4]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.quadraticCurveTo(cx + 42, 140, cx + 27, 92); g.closePath(); }, MA.robe, 8, 2.2, 1.9);
    P(function (g) { g.moveTo(cx - 3, 100); g.lineTo(cx + 17, 100); g.lineTo(cx + 24, gy - 3); g.lineTo(cx + 10, gy - 3); g.lineTo(cx - 6, gy + 1); g.closePath(); }, MA.in2, 4, 1.2, 1.4);
    line(g, [cx - 7, 100, cx - 10, gy - 2], css(m(MA.gold)), 3.2); line(g, [cx + 19.6, 100, cx + 28, gy - 3], css(m(MA.gold)), 3.2);
    curve(g, cx - 24, 128, cx - 30, 150, cx - 32, gy - 8, css(sh2(m(MA.robe))), 1.8); curve(g, cx + 33, 128, cx + 37, 150, cx + 39, gy - 8, css(sh2(m(MA.robe))), 1.8);

    var hy = cast ? 112 : pose === 'atk' ? 122 : 128, hx = cx + 7 + (pose === 'atk' ? 14 : 0);
    [[-1, cx - 27], [1, cx + 31]].forEach(function (q) { var x = q[1], d = q[0]; P(function (g) { g.moveTo(x - 4 * d, 88); g.quadraticCurveTo(x + 13 * d, 94, x + 15 * d, 118); g.quadraticCurveTo(x + 19 * d, 146, x + 15 * d, 168); g.quadraticCurveTo(x + 6 * d, 160, x + 2 * d, 165); g.quadraticCurveTo(x - 2 * d, 144, x - 7 * d, hy + 12); g.lineTo(hx + 13 * d, hy + 7); g.lineTo(hx + 10 * d, hy - 6); g.quadraticCurveTo(x - 6 * d, hy - 8, x - 6 * d, 104); g.closePath(); }, MA.robe, 5, 2, 1.8); curve(g, x + 15 * d, 165, x + 6 * d, 158, x + 2 * d, 162, css(m(MA.gold)), 2.6); });
    P(function (g) { blob(g, [cx - 33, 100, cx - 28, 86, cx + 3, 80, cx + 34, 86, cx + 38, 100, cx + 24, 106, cx + 4, 97, cx - 18, 106]); }, MA.gold2, 4, 1.8, 1.7);      // 금빛 어깨걸이
    [-24, -12, 1, 14, 27].forEach(function (x, i) { part(g, circ(cx + x + 2, 100 - Math.abs(i - 2) * -1.4 - (i === 2 ? 1.6 : 0), 2.6), MA.gold, { sd: 0.8, hl: 0.8, ln: 1 }); });
    on(cx - 40, 80, 1.25);
    xf(g, cx + 4, 60, pose === 'atk' ? 0.1 : pose === 'hit' ? -0.12 : cast ? -0.04 : 0.03, 1, kHead);

    if (wake) [[-1, cx + 6, cx - 33], [1, cx + 24, cx + 38]].forEach(function (q) {
      var d = q[0], x = q[1], s = q[2], y = 66, fl = a * -3; P(function (g) { g.moveTo(x - 9 * d, y - 2); g.quadraticCurveTo(x, y + 5, x + 6 * d, y - 3); g.quadraticCurveTo(x + 13 * d, y + 14, s + 6 * d, 96); g.quadraticCurveTo(s + 17 * d, 116, s + 15 * d + fl, 172); [[11, 164], [7, 178], [2, 168], [-3, 181], [-7, 169], [-12, 176]].forEach(function (p) { g.lineTo(s + p[0] * d + fl, p[1]); }); g.quadraticCurveTo(s - 7 * d, 132, s - 9 * d, 112); g.quadraticCurveTo(s - 8 * d, 96, x - 1 * d, 84); g.quadraticCurveTo(x - 9 * d, 76, x - 9 * d, y - 2); g.closePath(); }, MA.bag, 5, 1.8, 1.7);
      curve(g, x - 2 * d, y + 7, x + 5 * d, y + 18, s + 1 * d, 104, css(m(MA.bag2)), 2); curve(g, s + 5 * d, 112, s + 8 * d, 136, s + 6 * d + fl, 160, css(m(MA.bag2)), 2); curve(g, s - 3 * d, 116, s - 1 * d, 136, s - 3 * d + fl, 158, css(m(MA.bag2)), 2); curve(g, x - 7 * d, y + 3, x - 1 * d, y + 8, x + 4 * d, y + 2, css(lt(m(MA.bag), 0.25)), 1.6);
    });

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

      [[-17, -0.2, 1], [3, 0, 1.24], [21, 0.5, 0.92]].forEach(function (q, i) { xf(g, q[0], -24, q[1], q[2], function (g) { part(g, function (g) { RR(g, -2, -25, 4, 27, 1.4); }, MA.gold, { sd: 1.2, hl: 1, ln: 1.3 }); [-9, -17].forEach(function (y) { part(g, function (g) { g.moveTo(-1.6, y + 3); g.lineTo(-8, y + 3); g.lineTo(-8, y - 5); g.lineTo(-5, y - 5); g.lineTo(-5, y - 0.4); g.lineTo(5, y - 0.4); g.lineTo(5, y - 5); g.lineTo(8, y - 5); g.lineTo(8, y + 3); g.closePath(); }, MA.gold, { sd: 1, hl: 0.9, ln: 1.2 }); }); part(g, circ(0, -27, 3), i === 1 ? '#5fc7a8' : MA.gold, { sd: 0.9, hl: 0.9, ln: 1.2 }); }); });
      P(function (g) { g.moveTo(-28, -14); g.quadraticCurveTo(2, -30, 29, -17); g.lineTo(28.4, -26); g.quadraticCurveTo(2, -39, -28, -24); g.closePath(); }, MA.gold, 2.4, 1.6, 1.6); [-20, -9, 3, 14, 23].forEach(function (x, i) { part(g, circ(x, -22.6 - (i === 2 ? 5.4 : i % 2 ? 4 : 0.6), 2.2), i % 2 ? '#5fc7a8' : MA.robe, { sd: 0.6, hl: 0.8, ln: 1 }); });
      [[-26, -8], [27.4, -10]].forEach(function (p) { line(g, [p[0], p[1], p[0] - 1, p[1] + 21], css(ink(m(MA.gold2))), 3); line(g, [p[0], p[1], p[0] - 1, p[1] + 21], css(m(MA.gold)), 1.4); part(g, el(p[0] - 1.2, p[1] + 23, 2.6, 3.4), '#5fc7a8', { sd: 0.8, hl: 0.8, ln: 1 }); });
    }
  },
  glow: function (g, W, H, pose) { halo(g, W / 2 + 7, 146, 66, '#ffe9ad', 0.4); },
  lite: function (g, W, H, pose) { var c = pose === 'cast', x = W / 2 + 7 + (pose === 'atk' ? 14 : 0), y = pose === 'die' ? H - 32 : H - 200 + (c ? 112 : pose === 'atk' ? 122 : 128); if (pose === 'die') x = W / 2 + 2; halo(g, x, y, c ? 46 : 30, '#fff0bd', c ? 0.7 : 0.5); }
});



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

  bone(g, 236, 142, 278, 206, 15, BW.d); bone(g, 278, 206, 276, 270, 13, BW.d); BP(g, bl([262, 300, 264, 280, 282, 272, 300, 284, 312, 301]), BW.d, 3, 1.2, 1.8);
  for (i = 0; i < 6; i++) { var b0 = sp[Math.round(5 + i * 4.6)]; (function (b, i) { BP(g, function (g) { g.moveTo(b[0] + 2, b[1] + 6); g.quadraticCurveTo(b[0] + 26, 180, b[0] + 12, 252); g.quadraticCurveTo(b[0] + 14, 180, b[0] - 5, b[1] + 8); g.closePath(); }, '#7d6f58', 2, 0, 1.5); })(b0, i); }

  BP(g, bl([54, 304, 60, 272, 96, 262, 160, 260, 220, 264, 246, 276, 250, 304]), BW.stone2, 6, 2, 1.8);
  BP(g, function (g) { g.moveTo(198, 268); g.lineTo(201, 236); g.lineTo(207, 236); g.lineTo(210, 268); g.closePath(); }, '#6a4a3a', 2, 0.8, 1.4); BP(g, bl([184, 240, 186, 218, 203, 206, 221, 218, 224, 238, 204, 248]), '#5f9460', 5, 1.8, 1.7);
  house(g, 92, 270, 34, 34, '#c9a37c', '#a5544c', { win: [[0, 0.5]] }); house(g, 172, 270, 36, 46, '#b9b3a4', '#5b6f94', { win: [[-0.2, 0.68], [0.22, 0.34]] }); house(g, 131, 274, 40, 36, '#e0c69c', '#3f6f78', { win: [[-0.22, 0.46], [0.24, 0.46]] });

  BP(g, bl([40, 186, 46, 158, 72, 146, 92, 156, 90, 182, 68, 198]), BW.B, 5, 2, 1.9);

  for (i = 0; i < 6; i++) (function (b, i) { var L = [214, 236, 244, 242, 232, 214][i]; BP(g, function (g) { g.moveTo(b[0] - 7, b[1] + 4); g.quadraticCurveTo(b[0] - 32, (b[1] + L) / 2 + 4, b[0] - 7, L); g.quadraticCurveTo(b[0] - 17, (b[1] + L) / 2 + 4, b[0] + 6, b[1] + 6); g.closePath(); }, BW.b, 3, 1.6, 1.7); })(sp[Math.round(4 + i * 4.8)], i);

  var tl = sweep([[58, 180, 12], [30, 214, 11], [17, 254, 12], [38, 288, 12], [86, 295, 11], [130, 291, 10], [168, 293, 7]], 9);
  beads(tl, 1.5).forEach(function (q, i) { xf(g, q[0], q[1], q[3], 1, function (g) { var r = q[2]; BP(g, pg([-4, r * 0.6, 4, r * 0.6, 0, r * 1.6 + 2]), BW.B, 1.4, 0.8, 1.4); BP(g, function (g) { RR(g, -r * 0.8, -r * 0.92, r * 1.6, r * 1.84, r * 0.6); }, i % 2 ? BW.B : BW.b, 2.8, 1.4, 1.7); }); });
  BP(g, pg([168, 285, 198, 290, 170, 302]), BW.d, 2, 1, 1.6);
  bone(g, 64, 172, 46, 226, 17); bone(g, 46, 226, 68, 276, 14); BP(g, bl([44, 304, 48, 284, 66, 274, 84, 282, 98, 303]), BW.b, 4, 1.8, 1.8); [58, 72, 86].forEach(function (x) { BP(g, pg([x - 3, 297, x + 6, 296, x + 9, 306]), BW.d, 1.4, 0.8, 1.3); });

  sp.forEach(function (q, i) { if (i % 3 !== 1) return; xf(g, q[0], q[1], q[3], 1, function (g) { BP(g, function (g) { RR(g, -9.6, -11, 19.2, 23, 6); }, BW.b, 3.4, 1.6, 1.8); }); });

  var dk = sweep([[34, 172, 7], [76, 122, 7], [130, 86, 7], [186, 84, 7], [236, 108, 7]], 8);
  BP(g, tubeP(dk), BW.stone, 3.4, 1.8, 1.8); dk.forEach(function (q, i) { if (i % 3) return; var u = off(q, -1), v = off(q, 1); line(g, [u[0], u[1], v[0], v[1]], css(sh2(m(BW.stone))), 1.6); });
  [[60, 152, 0], [150, 101, 1], [204, 104, 2]].forEach(function (q) { BP(g, bl([q[0] - 13, q[1] + 4, q[0] - 8, q[1] - 8, q[0] + 7, q[1] - 7, q[0] + 13, q[1] + 5, q[0] + 2, q[1] + 13]), q[2] % 2 ? BW.stone2 : BW.stone, 3, 1.6, 1.7); });
  var tp = dk.map(function (q) { var u = off(q, -4.1); return [u[0], u[1]]; }), md = dk.map(function (q) { var u = off(q, -2.7); return [u[0], u[1]]; });
  function rail(L, w) { [[ink(m(BW.rail)), w + 2.4], [m(BW.rail), w]].forEach(function (c) { [[2, 21], [24, 31]].forEach(function (r) { line(g, [].concat.apply([], L.slice(r[0], r[1])), css(c[0]), c[1]); }); }); }
  rail(md, 1.8); dk.forEach(function (q, i) { if (i % 3 !== 2 || i > 30) return; var u = off(q, -0.9), v = off(q, i === 23 ? -3 : -4.6); line(g, [u[0], u[1], v[0], v[1]], css(ink(m(BW.rail))), 6); line(g, [u[0], u[1], v[0], v[1]], css(m(BW.rail)), 3.6); }); rail(tp, 3);
  [[8, 1], [17, 1]].forEach(function (q) { var u = off(dk[q[0]], -1); part(g, function (g) { RR(g, u[0] - 2, u[1] - 48, 4, 48, 1.4); }, BW.rail, { sd: 1, hl: 0.8, ln: 1.6 }); BP(g, pg([u[0] - 8, u[1] - 48, u[0] + 8, u[1] - 48, u[0] + 4, u[1] - 55, u[0] - 4, u[1] - 55]), BW.rail, 1.4, 1, 1.5); BP(g, circ(u[0], u[1] - 43, 6), BW.win, 1.4, 1, 1.5); });

  if (!free) { bone(g, 222, 118, 206, 72, 12, BW.B); BP(g, pg([199, 74, 205, 58, 208, 66, 214, 56, 214, 72]), BW.b, 1.6, 1, 1.6); }

  var hx = 262 + a * 12 + (die ? 6 : 0), hy = die ? 268 : 104 + (a > 0 ? 22 : a < 0 ? -8 : cast ? -16 : 0), nk = sweep(die ? [[226, 128, 14], [254, 170, 14], [256, 224, 13], [250, 262, 12]] : [[222, 128, 15], [238, 140, 14], [250, 130, 13], [hx - 22, hy + 14, 12]], 5);
  nk.forEach(function (q, i) { if (i % 3 !== 1 && i !== nk.length - 1) return; xf(g, q[0], q[1], q[3], 1, function (g) { BP(g, pg([-4, -9, 4, -9, -1, -21]), BW.B, 1.4, 0.8, 1.5); BP(g, function (g) { RR(g, -9.4, -11.4, 18.8, 23, 6); }, BW.b, 3.4, 1.6, 1.8); }); });
  on(190, 70, 2.2);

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

  BP(g, bl([244, 300, 246, 268, 262, 244, 284, 256, 290, 280, 306, 290, 312, 303]), GL.A, 5, 1.6, 1.9);
  BP(g, tubeP(bd), GL.a, 11, 3, 2); BP(g, tubeP(bd, 0.42, 1), GL.b, 4, 1.4, 1.5); bd.forEach(function (q, i) { if (i % 3 || i < 6) return; var u = off(q, 0.42), v = off(q, 1); line(g, [u[0], u[1], v[0], v[1]], css(sh1(m(GL.b))), 1.6); });
  for (var i = 9; i < 46; i += 4) (function (q) { var u = off(q, 0.02), w = q[2] * 0.2; curve(g, u[0] - w, u[1] - w * 0.2, u[0], u[1] + w, u[0] + w, u[1] - w * 0.2, css(sh2(m(GL.a))), 1.8); u = off(q, -0.42); curve(g, u[0] - w + 8, u[1] - w * 0.2, u[0] + 8, u[1] + w, u[0] + w + 8, u[1] - w * 0.2, css(sh2(m(GL.a))), 1.8); })(bd[i]);

  BP(g, bl([72, 300, 70, 262, 98, 236, 130, 244, 142, 274, 136, 296, 104, 304]), GL.a, 7, 2.4, 2); BP(g, bl([82, 303, 86, 288, 112, 282, 146, 288, 152, 303]), GL.a, 4, 1.8, 1.9); [106, 122, 138].forEach(function (x) { BP(g, pg([x - 4, 296, x + 6, 295, x + 10, 306]), GL.horn, 1.4, 0.8, 1.4); });

  if (on !== 0) {
    g.save(); g.translate(0, dy); BP(g, bl([84, 246, 90, 218, 118, 200, 160, 186, 206, 180, 230, 188, 222, 200, 176, 206, 130, 222, 104, 250]), GL.foam, 5, 0, 1.9); BP(g, pg([102, 246, 108, 224, 114, 252, 118, 222, 130, 218, 136, 246, 142, 214, 160, 208, 164, 230, 172, 204]), GL.horn, 2, 1, 1.6);
    BP(g, function (g) { g.rect(160, 158, 40, 30); }, '#b98a68', 4, 1.2, 1.7); BP(g, pg([153, 160, 180, 138, 207, 160]), '#4c7d8c', 3, 1.6, 1.8); BP(g, pg([156, 157, 180, 137, 203, 157, 194, 155, 186, 160, 180, 153, 172, 159, 166, 154]), GL.foam, 1.4, 0, 1.4); BP(g, function (g) { RR(g, 172, 168, 14, 20, 2); }, '#6b4636', 1.4, 0.8, 1.5);
    lighthouse(g, 134, 212, free || die ? 1 : 1); [[108, 226], [216, 188]].forEach(function (p) { BP(g, function (g) { RR(g, p[0] - 4, p[1] - 20, 8, 22, 2); }, GL.wood, 1.6, 1, 1.6); BP(g, el(p[0], p[1] - 20, 5.4, 3), GL.foam, 1, 0, 1.3); }); curve(g, 108, 212, 116, 224, 124, 208, css(ink(m(GL.wood))), 2.4); curve(g, 200, 182, 208, 186, 216, 174, css(ink(m(GL.wood))), 2.4); g.restore();
  }

  var hx = 296 + a * 12 + (die ? 8 : 0), hy = die ? 262 : 128 + (a > 0 ? 24 : a < 0 ? -4 : cast ? -14 : 0), nk = sweep(die ? [[256, 230, 36], [278, 250, 30], [284, 262, 26]] : [[250, 210, 38], [282, 186, 30], [292 + a * 6, 160 + (hy - 128) * 0.6, 26], [hx - 8, hy + 6, 26]], 7);
  BP(g, tubeP(nk), GL.a, 7, 0, 1.9); BP(g, tubeP(nk, -1, -0.3), GL.b, 3, 0, 1.4); BP(g, bl([222, 216 + dy, 226, 186 + dy, 252, 172 + dy, 280, 184 + dy, 286, 214 + dy, 262, 246 + dy, 232, 242 + dy]), GL.a, 9, 2.6, 0.01);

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


var IG = { a: '#c8402f', A: '#7d1f28', h: '#e8674a', b: '#f3cf8e', sun: '#ffd23e', core: '#fffbe0', br: '#a5563f', horn: '#4a3a44' };
function puff(g, x, y, r, c) { BP(g, bl([x - r, y + r * 0.4, x - r * 0.9, y - r * 0.5, x - r * 0.1, y - r, x + r * 0.8, y - r * 0.6, x + r, y + r * 0.3, x + r * 0.3, y + r * 0.8, x - r * 0.4, y + r * 0.8]), c || '#d9d2cf', r * 0.3, r * 0.1, 1.7); }
function chimney(g, x, y, r, s, smoke) {      // 뿔이 곧 굴뚝이다
  xf(g, x, y, r, s, function (g) { if (smoke) { puff(g, 12, -70, 11); puff(g, 1, -52, 8); } BP(g, pg([-10, 8, -8, -32, 8, -32, 10, 8]), IG.br, 4, 1.4, 1.8); [[-9, -8, 9, -8], [-8.6, -20, 8.6, -20], [0, -8, 0, 4], [-3, -20, -3, -8], [3, -31, 3, -20]].forEach(function (l) { line(g, l, css(sh2(m(IG.br))), 1.4); }); BP(g, function (g) { RR(g, -12, -40, 24, 9, 2.4); }, '#6a4048', 2, 1.2, 1.7); });
}


var ovens = {
  ovenDraw: { belly: 78, cheek: 1.15, hx: 246, hy: 124, tilt: -0.08, wing: 0.12 },
  ovenFull: { belly: 67, cheek: 1.50, hx: 232, hy: 127, tilt: -0.16, wing: 0.25 },
  ovenJaw:  { belly: 63, cheek: 1.03, hx: 279, hy: 156, tilt: 0.08, wing: -0.08, jaw: 1 },
  ovenWing: { belly: 85, cheek: 0.86, hx: 234, hy: 125, tilt: -0.30, wing: 0.54, rain: 1 },
  ovenSky:  { belly: 88, cheek: 0.68, hx: 204, hy: 119, tilt: -0.62, wing: -0.10, rain: 1 }
};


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

  [[-38, 16], [50, 12]].forEach(function (q, i) { var R = (i ? 23 : 27) * pf; BP(g, circ(q[0] - (i ? 0 : 6) * pf, q[1], R), pf > 0.8 ? '#f28a52' : IG.h, 7 * pf, 2.6, 1.9, function (g) { E(g, q[0] - 10 * pf, q[1] - 12 * pf, 6 * pf, 3 * pf, -0.5); }); });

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

    var wings = o && o.rain ? [[96, 131, -1, 1.08], [241, 131, 1, 1.05]] : [[96, 150, -1, 1], [236, 150, 1, 0.8]];
    wings.forEach(function (q) { xf(g, q[0], q[1], die ? 0.5 * q[2] : o ? -o.wing * q[2] : a * -0.1, q[3], function (g) { g.scale(q[2], 1); BP(g, function (g) { g.moveTo(-6, 14); g.quadraticCurveTo(10, -40, 52, -74); g.quadraticCurveTo(56, -52, 74, -50); g.quadraticCurveTo(66, -34, 80, -20); g.quadraticCurveTo(62, -14, 64, 6); g.quadraticCurveTo(40, 2, 30, 24); g.closePath(); }, '#e58a3e', 7, 2.4, 2); [[52, -74], [74, -50], [80, -20], [64, 6]].forEach(function (p, i) { if (i) curve(g, 2, 6, p[0] * 0.5, p[1] * 0.7 - 8, p[0], p[1], css(ink(m(IG.A))), 2); }); cord(g, [-4, 12, 14, -30, 52, -74], 6, IG.A); }); });

    var tl = sweep([[112, 270, 28], [66, 280, 21], [30, 264, 15], [24, 228, 10], [44, 202, 5]], 8); BP(g, tubeP(tl), IG.a, 7, 2.4, 2); beads(tl, 1.7).forEach(function (q, i) { var u = off(q, 0.96), v = off(q, 1.7); if (i) xf(g, u[0], u[1], q[3], 1, function (g) { var k = q[2] * 0.55; BP(g, pg([-k, -2, k, -2, 0, k * 1.6]), '#e58a3e', 1.6, 1, 1.5); }); });
    BP(g, function (g) { g.moveTo(42, 214); g.quadraticCurveTo(20, 196, 36, 172); g.quadraticCurveTo(38, 184, 46, 180); g.quadraticCurveTo(42, 162, 58, 148); g.quadraticCurveTo(58, 168, 68, 176); g.quadraticCurveTo(78, 200, 42, 214); g.closePath(); }, '#ff9a3c', 5, 1.6, 1.9); BP(g, bl([44, 206, 40, 192, 52, 178, 60, 192, 56, 206]), IG.sun, 1.6, 0.8, 0.01);

    [[84, 176, -0.9], [92, 146, -0.62], [112, 120, -0.36]].forEach(function (q) { xf(g, q[0], q[1], q[2], 1, function (g) { BP(g, pg([-13, 6, 13, 6, 0, -26]), '#e58a3e', 3, 1.6, 1.8); }); });

    BP(g, bl([cx - R - 14, cy + 20, cx - R - 6, cy - 50, cx - 50, cy - 102, cx + 14, cy - 122, cx + 74, cy - 104, cx + R + 10, cy - 44, cx + R + 16, cy + 24, cx + R - 14, cy + 84, cx, cy + 96, cx - R + 14, cy + 84]), IG.a, 13, 3.4, 2.1);

    g.save(); g.beginPath(); E(g, cx + 6, cy + 2, R, R * 0.98); g.closePath(); g.fillStyle = css(ink(m(IG.A))); g.fill(); g.lineWidth = 4; g.strokeStyle = css(ink(m(IG.A))); g.stroke(); g.clip();
    if (lit) { var q = g.createRadialGradient(cx + 6, cy + 2, 6, cx + 6, cy + 2, R); q.addColorStop(0, '#fffef2'); q.addColorStop(0.3, '#fff0a0'); q.addColorStop(0.55, '#ffc832'); q.addColorStop(1, '#ff7a22'); g.fillStyle = q; g.fillRect(cx - R, cy - R, R * 2 + 14, R * 2 + 6);
      for (var j = -6; j <= 6; j++) for (i = -6; i <= 6; i++) { var x = cx + 6 + i * 24 + (j % 2 ? 12 : 0), y = cy + 2 + j * 17, dd = Math.sqrt((x - cx - 6) * (x - cx - 6) + (y - cy - 2) * (y - cy - 2)) / R; if (dd < 0.36 || dd > 1.2) continue; var k = 0.42 + 0.56 * Math.min(1, (dd - 0.3) / 0.6); (function (x, y, k) { BP(g, function (g) { g.moveTo(x - 12 * k, y - 7 * k); g.quadraticCurveTo(x, y - 12 * k, x + 12 * k, y - 7 * k); g.quadraticCurveTo(x + 12 * k, y + 7 * k, x, y + 13 * k); g.quadraticCurveTo(x - 12 * k, y + 7 * k, x - 12 * k, y - 7 * k); g.closePath(); }, dd > 0.8 ? IG.a : IG.h, 2.6 * k, 1.4 * k, 1.3); })(x, y, k); }
    } else { g.fillStyle = css(m(IG.b)); g.fillRect(cx - R, cy - R, R * 2 + 14, R * 2 + 6); for (i = -3; i <= 4; i++) curve(g, cx - R, cy + i * 22 - 10, cx + 6, cy + i * 22 + 12, cx + R + 12, cy + i * 22 - 10, css(sh1(m(IG.b))), 2.4); }
    g.restore();

    [[96, 286, -0.12], [250, 286, 0.12]].forEach(function (q) { xf(g, q[0], q[1], q[2], 1, function (g) { BP(g, bl([-32, 10, -30, -12, -8, -22, 18, -20, 32, -6, 30, 14, 0, 18]), IG.a, 6, 2.2, 2); BP(g, bl([-16, 10, -14, -4, 2, -8, 16, -2, 16, 10, 0, 13]), IG.b, 2.4, 1, 1.4); [-20, -2, 16].forEach(function (x) { BP(g, el(x, -16, 6, 5), '#fff1cf', 1.4, 1, 1.4); }); }); });
    on(98, 104, 2.2);

    var hx = 256 + a * 16, hy = die ? 150 : 122 + (a > 0 ? 16 : a < 0 ? 4 : cast ? 8 : 0);
    if (o) { hx = o.hx; hy = o.hy; }
    xf(g, hx, hy, o ? o.tilt : die ? 0.2 : a > 0 ? 0.16 : a < 0 ? -0.12 : cast ? 0.1 : 0, 1, function (g) { ovenHead(g, pose, free, die, cast || (o && o.jaw)); });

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

  if (!die) BP(g, function (g) { g.moveTo(18, -62); g.quadraticCurveTo(8, -86, -10, -84); g.quadraticCurveTo(-18, -78, -14, -70); g.quadraticCurveTo(-24, -98, 4, -102); g.quadraticCurveTo(20, -106, 26, -92); g.quadraticCurveTo(38, -106, 52, -94); g.quadraticCurveTo(60, -84, 52, -72); g.quadraticCurveTo(50, -84, 38, -82); g.quadraticCurveTo(30, -78, 30, -62); g.closePath(); }, TR.w, 4, 2, 1.8);
  BP(g, pg([10, -36, 13, -56, 6, -66, 42, -66, 35, -56, 38, -36]), TR.iron, 4, 1.8, 1.8); BP(g, function (g) { RR(g, 4, -70, 40, 8, 3); }, TR.brass, 2, 1.4, 1.6); BP(g, function (g) { g.moveTo(-22, -34); g.quadraticCurveTo(-20, -54, -8, -54); g.quadraticCurveTo(4, -54, 6, -34); g.closePath(); }, TR.brass, 3, 1.8, 1.7);
  BP(g, function (g) { RR(g, -34, -38, 86, 62, 14); }, TR.a, 9, 3, 2, function (g) { RR(g, -20, -32, 40, 5, 2.4); }); [-18, 4].forEach(function (x) { BP(g, function (g) { RR(g, x, -39, 6, 64, 2); }, TR.brass, 1.4, 1, 1.3); });
  [-4, 9, 22, 35].forEach(function (x, i) { BP(g, pg([x - 6, 22, x + 6, 22, x, 34]), '#f7f3e4', 1.4, 0.8, 1.4); });
  clockFace(g, 18, -8, 13);
  BP(g, el(52, -7, 17, 33), TR.iron, 5, 2, 2); BP(g, el(53, -7, 12, 25), TR.iron2, 3, 1.4, 1.5); for (var i = 0; i < 8; i++) { var t = i / 8 * 6.283; dot(g, 52 + Math.cos(t) * 14.4, -7 + Math.sin(t) * 28.6, 1.7, css(m(TR.brass))); }

  BP(g, circ(56, -16, 17), TR.brass, 4, 2, 1.9); BP(g, circ(57, -16, 12.4), die ? '#6a7a80' : '#ffe58a', 2, 1.4, 1.5); if (!die) { dot(g, 60, -14, 4.6, '#2a1c1a'); dot(g, 53, -21, 3, '#ffffff'); if (pose !== 'cast') BP(g, function (g) { g.moveTo(38, -24); g.quadraticCurveTo(50, -38, 74, -26); g.lineTo(73, -19); g.quadraticCurveTo(56, -26, 40, -17); g.closePath(); }, TR.iron, 2, 1.4, 1.6); } else line(g, [48, -16, 66, -16], css(ink(m(TR.iron))), 3);
}
boss('fb_coast', { side: 14, up: 43, bust: [212, 34, 0.66],
  draw: function (g, W, H, pose) {
    var die = pose === 'die', a = die ? 0 : pA(pose), cast = pose === 'cast', k = die ? 34 : 0; g.translate(0, H - 288);
    BP(g, bl([4, 282, 10, 260, 60, 250, 130, 256, 200, 248, 290, 252, 356, 262, 364, 282, 240, 290, 90, 290]), TR.w2, 6, 2.4, 1.9);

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

    if (!die) [[122, 118, 20, 0], [96, 88, 25, 1], [58, 74, 20, 0], [176, 96, 18, 1], [170, 62, 15, 0]].forEach(function (q) { puff(g, q[0], q[1], q[2], q[3] ? EN.ash : EN.ash2); });
    ironWing(g, [226, 176], [264, 84 + f], [[230, 10 + f * 1.6], [292, 8 + f * 1.6], [346, 34 + f * 1.4], [352, 92 + f]], EN.rust);

    var bd = sweep([[12, 168, 8], [36, 206, 14], [78, 218, 20], [120, 236, 25], [166, 250, 29], [212, 226, 31], [240, 184, 29], [262, 158, 25]], 9), B = beads(bd, 1.42);
    BP(g, pg([2, 176, 8, 140, 30, 160, 24, 180]), EN.rust, 3, 1.4, 1.8); BP(g, tubeP(bd, -0.62, 0.62), EN.A, 4, 0, 1.8);
    B.forEach(function (q, i) { if (!i) return; xf(g, q[0], q[1], q[3], 1, function (g) { var r = q[2], L = r * 1.24;
      if (i % 2 === 0 && i < B.length - 1) { BP(g, pg([-r * 0.24, -r, -r * 0.2, -r * 1.72, r * 0.26, -r * 1.72, r * 0.3, -r]), EN.a, 3, 1.4, 1.7); BP(g, function (g) { RR(g, -r * 0.34, -r * 1.86, r * 0.74, r * 0.26, 2); }, EN.rust, 1.4, 1, 1.5); }
      else BP(g, bl([-L * 0.5, -r * 0.7, -L * 0.36, -r * 1.16, -L * 0.04, -r * 1.32, L * 0.3, -r * 1.16, L * 0.5, -r * 0.7]), EN.glow, 3, 1.6, 1.6);
      BP(g, pg([-L * 0.56, -r * 0.92, L * 0.56, -r * 0.92, L * 0.46, r * 0.72, -L * 0.46, r * 0.72]), i % 2 ? EN.a : '#575362', r * 0.26, 2, 1.9); line(g, [-L * 0.5, -r * 0.62, L * 0.5, -r * 0.62], css(m(EN.rust)), 3.4); line(g, [-L * 0.2, -r * 0.4, -L * 0.17, r * 0.56], css(m(EN.A)), 2); line(g, [L * 0.2, -r * 0.4, L * 0.17, r * 0.56], css(m(EN.A)), 2);
      [-0.3, 0.3].forEach(function (k) { BP(g, circ(L * k, r * 0.86, r * 0.28), EN.A, 1.6, 1.2, 1.5); dot(g, L * k, r * 0.86, r * 0.1, css(m(EN.hot))); }); }); });

    if (!die) [[150, 268], [214, 254]].forEach(function (q, i) { cord(g, [q[0], q[1] - 6, q[0] - 8, q[1] + 16, q[0] + 6, q[1] + 26], 9, EN.a); [-7, 3, 13].forEach(function (d) { BP(g, pg([q[0] + 2 + d - 4, q[1] + 24, q[0] + 2 + d + 5, q[1] + 24, q[0] + 5 + d, q[1] + 38]), EN.horn, 1.4, 0.8, 1.4); }); });
    ironWing(g, [204, 206], [168, 108 + f], [[178, 12 + f * 1.7], [104, 14 + f * 1.7], [44, 48 + f * 1.4], [40, 120 + f], [92, 168 + f * 0.5]], EN.A);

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

    [bd.slice(8, 60), bd.slice(62)].forEach(function (S, j) { beads(S, 1.02).forEach(function (q, i) { var u = off(q, j ? -0.86 : 0.86), r = q[2] * 0.72; xf(g, u[0], u[1], q[3] + (j ? 0 : Math.PI), 1, function (g) { BP(g, function (g) { g.moveTo(r, 6); g.quadraticCurveTo(r * 0.6, -r * 0.8, -r * 1.1, -r * 1.5); g.quadraticCurveTo(-r * 0.5, -r * 0.6, -r, 6); g.closePath(); }, i % 2 ? SF.e : '#7a68c4', 3, 1.4, 1.7); }); }); });
    BP(g, limb(bd), SF.a, 11, 3.2, 2.1);
    beads(bd, 0.9).forEach(function (q, i) { if (i < 3) return; [-0.66, 0.66].forEach(function (k) { var u = off(q, k), w = q[2] * 0.18; curve(g, u[0] - w, u[1] - w * 0.4, u[0], u[1] + w, u[0] + w, u[1] - w * 0.4, css(m(SF.h)), 2); }); });

    FALL.slice(1).forEach(function (q, i) { BP(g, circ(q[0], q[1], q[3] * 1.12), SF.A, 0, 0, 1.6); part(g, function (g) { K.star5(g, q[0], q[1], q[3] * 0.96, 0.24 * (i % 3 - 1)); }, starCol(q[2]), { flat: 1, ln: 0 }); part(g, function (g) { K.star5(g, q[0] - 0.6, q[1] - 0.6, q[3] * 0.54, 0.24 * (i % 3 - 1)); }, mix(m('#fffbe0'), rgb('#83789f'), q[2]), { flat: 1, ln: 0 }); });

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







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine, PI = Math.PI;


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

    P(g, D('M29 39.4 Q43 33.4 57.4 37.4 Q59.4 45 53 50.4 Q43 55.4 34 50.4 Q29 46 29 39.4 Z'), '#5a2a2a', 0, 0, 1.2);
    if (!die) P(g, circ(cast ? 47 : atk ? 52 : 45.4, cast ? 42 : 43.6, 6.6), GR.gold, 2, 1.2, 1.1, function (g) { E(g, 43.4, 40.6, 1.7, 1.1, -0.6); });
    P(g, D('M28.6 40.6 Q34 50 44 50.6 Q54 50 58.4 41.6 Q60.4 48 54 54 Q44 59 34 54.4 Q28 49.6 28.6 40.6 Z'), GR.a, 2.2, 0.8);
    curve(g, 28.4, 40, 43, 33, 58, 37.6, css(ink(m(GR.a))), 1.6);

    [[28.4, 23.4, 7.4], [46.8, 24, 6.4]].forEach(function (e, i) { P(g, circ(e[0], e[1], e[2]), i ? GR.a : GR.h, 2, 1); fearEye(g, e[0] + 1.2, e[1] - 0.4, e[2] * 0.68, pose, { s: i ? -1 : 1, w: '#ffe9a4' }); });
    clock(g, 19.6, 42, 6.6, { fly: die });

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

    P(g, V([12, 50, 4, 47, 3, 39, 9, 36, 16, 40, 17, 48]), COAL.A, 1.8, 0.9); P(g, V([4, 38, 3.4, 30, 9, 27, 13.6, 31, 12, 38]), COAL.a, 1.6, 0.9); P(g, V([7, 28, 8, 21.6, 14, 20.6, 16.6, 25, 13, 29.4]), COAL.A, 1.3, 0.8);
    if (!die) { P(g, D('M11 22 Q8.6 15 14 9.4 Q14.4 13.6 17.4 13 Q16.6 9.6 19.4 7 Q19.6 12.6 22 16 Q23 22 16.4 24.4 Z'), COAL.em, 1.4, 0.9); flat(g, D('M13.4 21 Q12.6 17 15.4 14.6 Q17 17.6 18.8 17.4 Q20 21.6 16.4 22.8 Z'), COAL.em2); }
    [[17, 1], [38, 2]].forEach(function (l) { P(g, V([l[0] - 3, 48, l[0] + 6, 49, l[0] + 8, 58 - (step === l[1] ? 2 : 0), l[0] - 2, 58 - (step === l[1] ? 2 : 0)]), COAL.A, 1.2, 0.6); });
    P(g, V([8, 50, 11, 38, 20, 32.6, 33, 33, 43, 38, 45, 50, 36, 57, 17, 57]), COAL.a, 4, 1.2);
    ember(g, [28.4, 34, 31.4, 39, 28.8, 44, 33, 49, 31.6, 56]); ember(g, [31.4, 39, 37, 41]); ember(g, [10.4, 43, 14, 41, 15, 36.4], 1.8); ember(g, [28.8, 44, 25.6, 46], 1.6);
    P(g, V([15, 33.6, 18, 26.6, 23, 32]), COAL.h, 1, 0.7); P(g, V([24, 32.4, 28.4, 26, 32.4, 33]), COAL.a, 1, 0.7);
    clock(g, 20.4, 46, 6.4, { fly: die });
    [[13, 2], [35, 1]].forEach(function (l) { var y = 60 - (step === l[1] ? 2 : 0); P(g, V([l[0] - 5, 51, l[0] + 4, 50, l[0] + 7.4, y - 1.4, l[0] + 6, y, l[0] - 4, y]), COAL.h, 1.6, 0.8); line(g, [l[0] + 1, y - 3, l[0] + 1.4, y - 0.6], css(ink(m(COAL.a))), 0.9); line(g, [l[0] + 4, y - 3, l[0] + 4.6, y - 0.6], css(ink(m(COAL.a))), 0.9); });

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

    P(g, D('M40 11 L39 4 L48 4 L47 11 Z'), IR.a, 1, 0.7); P(g, R(37.8, 2, 11.6, 3.6, 1.2), IR.A, 0.8, 0.7);
    P(g, R(19.6, 11, 27, 18, 3), IR.a, 3, 1.1); P(g, D('M16.4 13.6 Q17 7.6 33 7.4 Q49.6 7.6 50 13.6 L48 15 L18.4 15 Z'), IR.red, 1.6, 1);
    [[28.2, 21, 4], [40, 21, 3.7]].forEach(function (e, i) { P(g, R(e[0] - 5, e[1] - 5, 10, 10, 2), IR.A, 0, 0, 0.9); fearEye(g, e[0], e[1], e[2], pose, { s: i ? -1 : 1, w: '#ffe88e', k: pose === 'hit' ? '#ffe88e' : null }); });
    line(g, [30, 27.4, 39, 27.4], css(ink(m(IR.a))), 1.2);
  });
}
add('lost_ashGiant', { g: 'lost', draw: function (g, p, s) { g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -60.6); cargoP(g, p, s); }, glow: function (g, p) { lostGlow(g, p); if (p !== 'die') { halo(g, 41, 8, 7, '#d8d4cc', 0.8); halo(g, 33, 7, 6.4, '#d8d4cc', 0.7); } }, lite: function (g, p) { if (p === 'die' || p === 'hit') return; halo(g, 28.6, 22, 7, '#ffe28a', 0.4); halo(g, 39.6, 22, 7, '#ffe28a', 0.4); if (p === 'atk') curve(g, 60, 26, 64, 46, 44, 58, 'rgba(240,250,244,.8)', 2.4); } });
wear('ashGiant', { sprite: 'lost_ashGiant', old: 'ashGiant' });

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

        if (pose !== 'die') { P(g, el(11.6, pose === 'cast' ? 20 : 29, 4.4, 3.4, 0.5), c('#fbdc8c'), 1, 0.8); P(g, el(52.4, pose === 'cast' ? 20 : pose === 'atk' ? 25 : 31, 4.4, 3.4, -0.5), c('#fbdc8c'), 1, 0.8); }
      });
    } };
});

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

      [[13, 7], [18.4, 4], [45, 4.4], [50.6, 7.6]].forEach(function (q) { P(g, V([q[0] - 2.2, 25, q[0] + 2.2, 25, q[0], 26 + q[1]]), c('#d9f5fd'), 0.8, 0.4, 0.9); });
      P(g, D('M5.4 25.4 Q18 21.4 24 12 Q32 8 40 12 Q46 21.4 58.6 25.4 Q58 28.6 54 28 Q32 22.6 10 28 Q6 28.6 5.4 25.4 Z'), c('#c2edfa'), 2.8, 1.3, 1.1, function (g) { E(g, 25.6, 17, 1.6, 3.6, 0.5); });
      curve(g, 22.6, 14.8, 32, 11.6, 41.4, 14.8, css(c('#6fb8dc')), 1.6);
      topStar(g, 18.6, 5.8, 5.6, '#ffd84e', M);
    }); } };
});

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

var SK = { a: '#efc39c', A: '#c58a63', ink: '#2a1c22' };

function eyesH(g, l, pose, o) {
  o = o || {}; l.forEach(function (e, i) { var x = e[0], y = e[1], s = e[2] || 1, k = i ? 1 : -1;
    if (pose === 'die' || o.soft) { curve(g, x - 2.4 * s, y + (pose === 'die' ? -0.4 : 0.8), x, y + (pose === 'die' ? 2.6 : -2.4) * s, x + 2.4 * s, y + (pose === 'die' ? -0.4 : 0.8), SK.ink, 1.4 * s); return; }
    if (pose === 'hit') { line(g, [x + k * 2 * s, y - 1.8 * s, x - k * 1.6 * s, y, x + k * 2 * s, y + 1.8 * s], SK.ink, 1.3 * s); return; }
    g.beginPath(); E(g, x, y, 2.2 * s, 2.9 * s); g.fillStyle = SK.ink; g.fill(); inside(g, el(x, y, 2.2 * s, 2.9 * s), function () { g.beginPath(); E(g, x, y + 1.9 * s, 2.2 * s, 2 * s); g.fillStyle = C(o.c || '#8a5a34'); g.fill(); }); dot(g, x - 0.5 * s, y - 1 * s, 0.8 * s, '#fffaf0'); });
}
function drop(g, x, y, r, c) { P(g, D('M' + x + ' ' + (y + r) + ' Q' + (x - r * 1.1) + ' ' + (y + r) + ' ' + (x - r * 0.8) + ' ' + (y - r * 0.1) + ' Q' + (x - r * 0.3) + ' ' + (y - r) + ' ' + x + ' ' + (y - r * 1.7) + ' Q' + (x + r * 0.3) + ' ' + (y - r) + ' ' + (x + r * 0.8) + ' ' + (y - r * 0.1) + ' Q' + (x + r * 1.1) + ' ' + (y + r) + ' ' + x + ' ' + (y + r) + ' Z'), c || '#7fd2ee', r * 0.4, r * 0.24, 0.9); }      // 위로 뾰족한 물방울 (솟는다)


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

  leg(16, 46, step === 1 ? 2 : 0, HE.H, -1); leg(42, 46, step === 2 ? 2 : atk ? 4 : 0, HE.H, atk ? 6 : 1);
  P(g, D('M9 40 Q-1 42 1 52 Q1 58 -1 60 Q7 58 7 50 Q8 47 12 46 Z'), HE.w, 1.6, 0.6);
  P(g, D('M8 44 Q8 36 18 36 L36 36 Q41 32 42 24 Q43 17 50 16.6 L51.6 12 L54.6 17 Q59 20 61 27 Q64 31 62 34.6 Q59 37 55 34.6 Q51.6 33 50.4 34 Q50 46 42 50.6 Q28 55 14 51 Q8 49 8 44 Z'), HE.h, 3.6, 1.3);
  [[13, 42, 22, 45, 33, 42], [16, 47, 26, 50, 38, 46], [45, 24, 48, 31, 45, 40]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], '#ffffff', 1.5); });      // 몸에 흐르는 흰 줄
  P(g, D('M46 15 Q38 19 37 27 Q34 31 34 37 Q40 35 41 30 Q44 26 45 21 Q48 18 50 16 Z'), HE.w, 1.4, 0.6);
  P(g, D('M50.6 21 L57 19.6 L58.6 27 L52 28.6 Z'), '#5a4236', 1, 0.8); line(g, [52, 28.6, 55.6, 34], css(ink(m('#5a4236'))), 1.6); dot(g, 60.4, 30.6, 0.8, SK.ink);      // 눈가리개
  leg(20, 48, step === 2 ? 2 : 0, HE.h, 0); leg(38, 48, step === 1 ? 2 : atk ? 5 : 0, HE.h, atk ? 7 : 0);
  curve(g, 56, 33, 46, 38, 38, 33, css(ink(m('#5a4236'))), 1.6);
  home(7.4, 33, -0.06, 0.92);

  P(g, D('M17 40 L36 40 Q40 44 38 50 L30 52 Q28 46 22 46 Z'), HE.COAT, 1.8, 0.9); P(g, D('M30 50 L38 49 L41 53.6 L31 54.6 Z'), '#3a2c2a', 0.9, 0.7);
  P(g, D('M18 42 Q15 27 21 23 L35 23 Q41 28 38.6 42 Q28 45 18 42 Z'), HE.coat, 3.2, 1.1);
  P(g, D('M16 34 Q15 24 21 22 L35 22 Q41 24 41 32 L37 30.6 L36 34 L32 30.8 L29 35 L25.6 31 L22 35 L20 31.4 Z'), HE.straw, 1.8, 0.9);      // 짚 도롱이
  P(g, D('M19 14 Q19 27 28 28 Q38.6 28 38.4 14 Z'), SK.a, 2.4, 0.8); P(g, D('M19 13 L38.6 13 L38.4 17.6 Q29 14.6 19.2 18 Z'), sh2(m(SK.a)), 0, 0, 0);
  eyesH(g, [[28.8, 19.4, 0.8], [35, 19.2, 0.7]], pose, { soft: !on.is && pose !== 'hit', c: '#6fa8d8' }); curve(g, 29.6, 24.4, 32, atk ? 23.6 : 26.2, 34.6, 24.2, SK.ink, 1.2); P(g, D('M19.4 18 Q17 27 23.6 28.4 L22.6 20 Z'), '#3a3038', 0.8, 0.5);
  on(9.6, 22.6, 0.7);
  hat(g, 30.4, 12.8, atk ? 0.12 : cast ? -0.05 : 0.03, 0.92);

  var hx = atk ? 45 : cast ? 43 : 42, hy = atk ? 36 : cast ? 26 : 34;
  turn(g, hx, hy, atk ? 1.36 : cast ? 0.1 : 0.42, 1, 1, function () { P(g, cap(0, 26, 0, -20, 1.4), '#8a6440', 0.7, 0.5); [-12, 0, 12].forEach(function (q) { line(g, [-1.4, q, 1.4, q], css(ink(m('#8a6440'))), 0.9); }); P(g, D('M-2.6 -19 L-3.4 -26 L0 -34 L3.4 -26 L2.6 -19 Z'), '#c9d6e0', 1.3, 0.9); P(g, D('M2.4 -21 Q8 -22 7 -28 Q9.6 -20 3 -17.6 Z'), '#c9d6e0', 0.6, 0.5); });
  P(g, cap(35, 29, hx, hy, 3), HE.coat, 1.2, 0.9); P(g, circ(hx, hy, 2.9), SK.a, 0.8, 0.7);
  g.restore();
}
boss('heron', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.92, 0.92); g.translate(-31, -61); heronP(g, p, s, on); }, glow: function (g, p) { halo(g, 32, 48, 30, '#a8dcf6', 0.4); if (p !== 'die') halo(g, 30, 60, 24, '#ffffff', 0.4); }, lite: function (g, p) { var x = p === 'die' ? 48 : 10, y = p === 'die' ? 49 : 36; halo(g, x, y, 12, '#ffd866', 0.5); if (p === 'die') [[14, 44], [58, 36], [6, 50]].forEach(function (q) { dot(g, q[0], q[1], 1.3, 'rgba(230,246,255,.9)'); }); if (p === 'cast') halo(g, 45, 2, 13, '#c6ecff', 0.6); } });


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

  P(g, D('M15.4 22 Q12 28 14 33 Q11 37 15 41 Q15 46 21 46.6 Q24 51 30 48.6 Q35 52 39.6 47.6 Q46 47 46.4 41.6 Q51 38 48.6 33 Q50.6 27 47.6 22.6 Q46.4 29 41 28.6 L26 28.6 Q19 29 18 21 Z'), VO.beard, 3.6, 1.2);
  [[19, 34, 21.6, 38, 19.6, 42], [27, 37, 29.6, 42, 27.6, 46], [37, 37.6, 38.4, 42, 36, 46], [44.6, 34, 43.6, 38, 45, 41]].forEach(function (l) { curve(g, l[0], l[1], l[2], l[3], l[4], l[5], C(VO.BEARD), 1.4); });
  if (shout) P(g, D('M28 32.6 Q34 30.6 40.6 32.4 Q40.6 38.6 34.6 39 Q28.4 38.8 28 32.6 Z'), '#6a2028', 0, 0, 1); else curve(g, 30, 34, 34.6, pose === 'hit' ? 32 : 37, 39, 33.8, SK.ink, 1.4);
  P(g, D('M34.6 30.6 Q29 26 22 29.6 Q19 31.4 17.6 29.6 Q19 35 25 34.8 Q31 34.6 34.6 31.6 Q38 34.6 43 34.4 Q48 34 49.6 29 Q47.6 30.6 45 29 Q39 26 34.6 30.6 Z'), '#c9cdd2', 1.4, 0.9);      // 콧수염
  P(g, el(35.8, 26, 4, 3.4), '#dd7f66', 1.2, 0.9); dot(g, 34.6, 24.8, 0.8, 'rgba(255,240,226,.85)');
  eyesH(g, [[28.4, 21.8, 0.98], [41.6, 21.6, 0.9]], pose, { soft: !bad && pose === '', c: '#4f86a8' });
  if (bad) { P(g, D('M22.6 17.6 Q28 14.6 33 18.4 L32.4 20.2 Q28 18 23 20 Z'), '#6a6e78', 0.6, 0.5, 0.9); P(g, D('M47.4 17 Q42 14.6 38 18.2 L38.6 20 Q42 18 47 19.4 Z'), '#6a6e78', 0.6, 0.5, 0.9); }
  else { P(g, D('M22.6 18 Q27 13.6 32.4 16.4 L32 18.2 Q27.6 16.4 23.4 19.6 Z'), '#6a6e78', 0.6, 0.5, 0.9); P(g, D('M47.4 17.6 Q43.6 13.6 38.4 16.2 L38.8 18 Q43 16.2 46.8 19.2 Z'), '#6a6e78', 0.6, 0.5, 0.9); }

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

  P(g, D('M20 52 Q8 58 2.6 49 Q-1.6 40 3 ' + (31 + w + up) + ' Q4 ' + (26 + w + up) + ' 1.4 ' + (21 + w + up) + ' Q9 ' + (25 + w + up) + ' 8.6 ' + (33 + w + up) + ' Q8 38 11.4 40 Q12 36 11 ' + (32 - w + up) + ' Q17 36 18 44 Z'), VO.wat, 2.6, 1.3); curve(g, 5, 47, 1.6, 40, 5, 33 + w + up, C(VO.foam), 1.6);
  P(g, D('M44 52 Q56 58 61.4 49 Q65.6 40 61 ' + (33 - w + up) + ' Q60 ' + (28 - w + up) + ' 63 ' + (23 - w + up) + ' Q55 ' + (27 - w + up) + ' 55.4 ' + (35 - w + up) + ' Q56 39 52.6 41 Q52 37 53 ' + (34 + w + up) + ' Q47 37 46 45 Z'), VO.wat, 2.6, 1.3); curve(g, 59.4, 47, 62.6, 41, 59, 35 - w + up, C(VO.foam), 1.6);
  drop(g, 3, 14 + w + up, 2.4); drop(g, 10, 24 - w + up, 1.8); drop(g, 60, 15 - w + up, 2.2); drop(g, 55, 26 + w + up, 1.6);
  if (!atk) { rope(g, [18, 40, 8, 42, 9.6, 47], 2.6); anchor(g, 9.6, 53.4 - (cast ? 1 : 0), 0.16, 0.64); }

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

    [[24, 16, 6.4], [21, 25.6, 6.8], [22.4, 35.6, 6.6], [28, 44, 6], [30.6, 8.4, 6.2], [40, 5, 6], [49.6, 7.4, 5.6]].forEach(function (q, i) { curl(g, q[0], q[1], q[2], i % 2 ? LI.mane : LI.MANE); });
    if (!die) { P(g, D('M19 29 Q22 33 20.6 40 Q22 47 19 54 Q24 56 25.6 50 Q27 42 25.6 35 Q26.6 31 25 28 Z'), LI.wat, 1.2, 0.9); curve(g, 22.6, 33, 24, 41, 22.4, 50, C(LI.foam), 1.2); }
    P(g, D('M26 13 Q22 8 26 4.4 Q32 6 33 12 Z'), LI.a, 1.2, 0.8);
    P(g, D('M26 22 Q26 9 42 8.6 Q56 9 57 21 Q58 30 54 35 Q46 40 34 38.6 Q26 35 26 22 Z'), LI.a, 3.6, 1.2);
    curl(g, 34, 9.4, 3.4, LI.mane); curl(g, 41, 7.8, 3.6, LI.mane); curl(g, 48, 9, 3.2, LI.mane);

    [[36, 20.6, 4.6, 1], [50, 20.4, 4.2, -1]].forEach(function (e, i) { if (die || !on.is) { P(g, circ(e[0], e[1], e[2]), LI.h, 0.8, 0.5); if (put) curve(g, e[0] - 2.8, e[1] + (die ? 0 : 1.2), e[0], e[1] + (die ? 3 : -3), e[0] + 2.8, e[1] + (die ? 0 : 1.2), SK.ink, 1.5); else fearEye(g, e[0], e[1], e[2], pose, { w: '#fff6da', s: e[3], p: '#2e6f8e', dx: 0.8 }); } else fearEye(g, e[0], e[1], e[2], pose, { w: '#fff6da', s: e[3], p: '#2e6f8e', dx: 0.8 }); });
    P(g, D(on.is ? 'M28.6 15 Q34 10.6 42 17.6 L41 20 Q35 15.6 29.4 18.6 Z' : 'M29 16 Q35 10 41.6 14 L41 16.4 Q35 14 30 18 Z'), LI.h, 0.9, 0.6); P(g, D(on.is ? 'M57 14.6 Q51 11 45 17.6 L46 20 Q51 15.6 56.6 18 Z' : 'M57 15.6 Q52 10.4 45.6 14 L46 16.2 Q52 14 56.6 17.6 Z'), LI.h, 0.9, 0.6);

    g.save(); if (put) { g.translate(45, die ? 47 : 53); g.rotate(0.12); g.scale(0.84, 0.84); g.translate(-46, -36); }
    P(g, V([31, 32, 36, 29.4, 58, 28.8, 63.4, 33, 61.6, 43, 55, 45.6, 40, 45, 32.6, 41]), '#9aa4ac', 2.8, 1.2); flat(g, V([32, 38, 38, 42, 54, 42.6, 61, 40, 60.6, 43, 55, 45.6, 40, 45, 32.6, 41]), sh1(m('#9aa4ac')));
    [[css(ink(m(LI.wat))), 3.4], [C(LI.wat), 2], [C(LI.foam), 0.8]].forEach(function (q) { line(g, [57, 29.4, 53.6, 34, 57, 38, 53, 44.6], q[0], q[1]); }); g.restore();
    P(g, D('M28.4 29.4 Q34 24.6 42.6 26 Q51 24.4 57.4 27.4 Q59.4 31 57 32 Q50 30.6 43 32 Q35 31 31 34 Q27.4 33 28.4 29.4 Z'), LI.h, 1.6, 1); P(g, D('M39 24.6 Q43.6 22.4 48.4 24.4 Q48 28.4 43.8 28.8 Q39.6 28.4 39 24.6 Z'), LI.MANE, 1, 0.8);
    if (put && !die) { P(g, D('M29 32 Q30 42 43 42.6 Q56 42 57.6 31 Q50 34 43 32.6 Q35 34 29 32 Z'), LI.a, 1.6, 0.9); P(g, D('M35 34 Q43 36 51.6 34 Q50 39.6 43 39.8 Q36.6 39.4 35 34 Z'), '#7a3038', 0, 0, 1); P(g, el(43.4, 38.4, 4, 1.6), '#e08a86', 0, 0, 0.8); }      // 천 년 만에 입을 벌려 웃는다. 돌은 발치에 내려놓았다
    if (!put) { [[33.6, 32.2], [39, 31], [48.6, 31], [54.6, 31]].forEach(function (q, i) { var h = i === 0 || i === 3 ? 5 : 3.2; P(g, V([q[0] - 2, q[1], q[0] + 2, q[1], q[0] + 0.3, q[1] + h]), '#fff8e6', 0.5, 0, 0.9); });
      P(g, D('M29 34 Q28 45 38 48.6 Q50 50.6 56 46 Q52 43.6 46 44.6 Q36 44.4 33 38 Z'), LI.a, 1.8, 0.9); [[37.6, 44], [43, 45.2], [49, 45.2]].forEach(function (q) { P(g, V([q[0] - 1.8, q[1] + 0.6, q[0] + 1.8, q[1] + 0.9, q[0], q[1] - 3.4]), '#fff8e6', 0.4, 0, 0.9); }); }

    if (!put) { var s = cast ? 1.5 : 1; P(g, D('M61 36 Q' + (64 + s * 2) + ' 40 ' + 64.4 + ' 50 Q61 47 60 40 Z'), LI.wat, 0.8, 0.7); drop(g, 56, 53, 1.8, LI.wat); drop(g, 61, 57, 1.5, LI.wat); }
    g.restore();
  });
}
boss('tombbeast', { draw: function (g, p, s, on) { g.translate(32, 61); g.scale(0.96, 0.96); g.translate(-32.6, -61); lionP(g, p, s, on); }, glow: function (g, p) { halo(g, 34, 34, 31, '#7fc8ee', p === 'cast' ? 0.6 : 0.34); }, lite: function (g, p) { if (p === 'die') { halo(g, 53, 52, 11, '#a8e4ff', 0.5); return; } if (p === 'cast') { halo(g, 54, 38, 18, '#a8e4ff', 0.6); [[62, 24], [58, 18], [64, 46]].forEach(function (q) { dot(g, q[0], q[1], 1.6, 'rgba(200,240,255,.95)'); }); } if (p === 'atk') { shine(g, 63, 36, 5, '#ffffff', 0.9); } } });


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

  snakeBody(g, [[214, gy - 24, 3], [202, gy - 11, 8], [172, gy - 12, 14], [134, gy - 15, 16], [98, gy - 19, 13], [78, gy - 26, 8]], GL.a, GL.b, -1, { deco: dg });
  snakeBody(g, [[10, gy - 24, 3], [22, gy - 11, 8], [52, gy - 12, 14], [88, gy - 13, 16], [122, gy - 17, 14], [146, gy - 28, 8]], CU.a, CU.b, 1, { deco: dc });
  snakeHead(g, L[0], L[1], L[2], L[3], 1.02, false, pose, { open: atk ? 0.34 : pose === '' && on.is ? 0.16 : 0, soft: !on.is && pose === '' }); snakeHead(g, Q[0], Q[1], Q[2], Q[3], 1.02, true, pose, { open: atk ? 0.4 : pose === '' && on.is ? 0.16 : 0, soft: !on.is && pose === '' });
}
boss('twinsnake', { side: 14, up: 34, bust: [6, 10, 0.45], draw: twinP, glow: function (g, W, H, p) { if (p === 'die') return; halo(g, 58, 108, 74, '#e89a5a', p === 'cast' ? 0.5 : 0.3); halo(g, 166, 108, 74, '#8fe0ff', p === 'cast' ? 0.6 : 0.4); }, lite: function (g, W, H, p) { if (p === 'cast') { halo(g, 112, 74, 40, '#fff0b8', 0.55); shine(g, 112, 40, 9, '#ffffff', 0.9); } if (p !== 'die') { shine(g, 204, 44, 5, '#ffffff', 0.9); } if (p === 'atk') halo(g, 206, 122, 16, '#b6f0c0', 0.5); } });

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

  g.save(); g.translate(cx, gy); g.rotate(a); g.translate(-cx, -gy);
  P(g, D('M' + [cx - 46, gy - 2] + 'Q' + [cx - 54, gy - 50, cx - 46, gy - 96] + 'L' + [cx + 46, gy - 96] + 'Q' + [cx + 55, gy - 50, cx + 47, gy - 2] + 'Z'), WA.A, 9, 2.2, 2.1);
  if (!die) { P(g, cap(cx - 46, gy - 88, cx - 72, gy - 112, 15), WA.A, 5, 2, 2); P(g, cap(cx - 72, gy - 112, cx - 70, gy - 138 + y0, 14), WA.a, 5, 2, 2); }      // 왼팔은 섬을 받친다
  else { P(g, cap(cx - 44, gy - 76, cx - 68, gy - 30, 15), WA.A, 5, 2, 2); bigHand(g, cx - 70, gy - 16, 0, 0.9, WA.a); P(g, cap(cx + 44, gy - 76, cx + 68, gy - 30, 15), WA.a, 5, 2, 2); bigHand(g, cx + 70, gy - 16, 0, 0.9, WA.h); }
  if (!die) P(g, cap(cx + 44, gy - 88, cx + 74, gy - 110, 14), WA.A, 5, 2, 2);
  if (!die && !atk) P(g, cap(cx + 74, gy - 110, cx + 72, gy - 138 + y0, 13), WA.A, 5, 2, 2);
  isle(g, cx, gy - 160 + y0 * (die ? 3.4 : 1), hit ? -0.05 : atk ? 0.04 : 0, on);
  if (!die) bigHand(g, cx - 71, gy - 140 + y0, 0, 0.86, WA.a); if (!die && !atk) bigHand(g, cx + 73, gy - 140 + y0, 0, 0.82, WA.A);

  if (!die) { P(g, D('M' + [cx - 14, gy - 48] + 'Q' + [cx - 17, gy - 22, cx + 3, gy + 2] + 'Q' + [cx + 23, gy - 22, cx + 20, gy - 48] + 'Z'), WA.h, 4, 1.6, 2); [36, 27, 18].forEach(function (q, i) { var w = 13 - i * 2.6; line(g, [cx + 3 - w, gy - q - 3, cx + 3, gy - q + 4, cx + 3 + w, gy - q - 3], css(sh2(m(WA.a))), 1.9); }); }

  g.save(); g.translate(0, die ? 18 : 0); P(g, D('M' + [cx - 47, gy - 62] + 'Q' + [cx - 55, gy - 110, cx - 44, gy - 142] + 'Q' + [cx - 30, gy - 156, cx, gy - 157] + 'Q' + [cx + 32, gy - 156, cx + 45, gy - 142] + 'Q' + [cx + 56, gy - 110, cx + 49, gy - 62] + 'Q' + [cx + 30, gy - 40, cx + 2, gy - 40] + 'Q' + [cx - 30, gy - 40, cx - 47, gy - 62] + 'Z'), WA.a, 11, 2.6, 2.2);
  inside(g, R(cx - 54, gy - 158, 110, 120, 30), function () { flat(g, B([cx - 58, gy - 160, cx - 20, gy - 160, cx - 16, gy - 142, cx - 30, gy - 146, cx - 34, gy - 132, cx - 44, gy - 134, cx - 46, gy - 118, cx - 58, gy - 116]), WA.moss); flat(g, B([cx + 58, gy - 92, cx + 44, gy - 88, cx + 46, gy - 74, cx + 36, gy - 68, cx + 58, gy - 54]), WA.moss); });
  P(g, B([cx - 57, gy - 110, cx - 65, gy - 112, cx - 66, gy - 88, cx - 58, gy - 76, cx - 50, gy - 86, cx - 50, gy - 106]), WA.A, 3, 1.4, 1.9); P(g, B([cx + 52, gy - 108, cx + 62, gy - 110, cx + 63, gy - 88, cx + 55, gy - 78, cx + 49, gy - 88]), WA.a, 3, 1.4, 1.9);

  [[cx - 20, -1], [cx + 28, 1]].forEach(function (e, i) { var ey = gy - 112; var cl = die || (!on.is && pose === ''); if (cl) { P(g, B([e[0] - 18, ey, e[0] - 10, ey - 15, e[0] + 8, ey - 15, e[0] + 18, ey, e[0] + 10, ey + 13, e[0] - 10, ey + 13]), WA.h, 4, 0, 0); P(g, D('M' + [e[0] - 19, ey - 13] + 'Q' + [e[0], ey - 32, e[0] + 19, ey - 13] + 'L' + [e[0] + 16, ey - 8] + 'Q' + [e[0], ey - 24, e[0] - 16, ey - 8] + 'Z'), WA.A, 2, 1.2, 1.8); } else P(g, B([e[0] - 21, ey + 3, e[0] - 13, ey - 16, e[0] + 9, ey - 17, e[0] + 21, ey + 1, e[0] + 11, ey + 15, e[0] - 11, ey + 16]), sh1(m(WA.a)), 3, 0, 1.6);
    if (die || (!on.is && pose === '')) curve(g, e[0] - 11, ey + (die ? -3 : 4), e[0], ey + (die ? 10 : -11), e[0] + 11, ey + (die ? -3 : 4), SK.ink, 3.6); else if (hit) line(g, i ? [e[0] + 9, ey - 8, e[0] - 7, ey, e[0] + 9, ey + 8] : [e[0] - 9, ey - 8, e[0] + 7, ey, e[0] - 9, ey + 8], SK.ink, 3.4); else { P(g, circ(e[0] + 1, ey, 12), '#fff6d8', 3, 0, 1.9); dot(g, e[0] + 4, ey + 0.6, 5.4, '#26343c'); dot(g, e[0] + 2, ey - 2, 1.9, '#ffffff'); }
    if (on.is || (pose && !die)) P(g, i ? D('M' + [e[0] + 23, ey - 20] + 'Q' + [e[0] + 4, ey - 30, e[0] - 16, ey - 10] + 'L' + [e[0] - 14, ey - 3] + 'Q' + [e[0] + 4, ey - 18, e[0] + 22, ey - 11] + 'Z') : D('M' + [e[0] - 23, ey - 20] + 'Q' + [e[0] - 4, ey - 30, e[0] + 16, ey - 10] + 'L' + [e[0] + 14, ey - 3] + 'Q' + [e[0] - 4, ey - 18, e[0] - 22, ey - 11] + 'Z'), WA.A, 2, 1.2, 1.8); });
  P(g, D('M' + [cx - 6, gy - 131] + 'Q' + [cx - 1, gy - 108, cx - 6, gy - 98] + 'Q' + [cx - 4, gy - 94, cx - 13, gy - 88] + 'Q' + [cx - 15, gy - 75, cx + 3, gy - 75] + 'Q' + [cx + 24, gy - 74, cx + 22, gy - 87] + 'Q' + [cx + 9, gy - 108, cx + 14, gy - 131] + 'Q' + [cx + 4, gy - 137, cx - 6, gy - 131] + 'Z'), WA.h, 5, 1.8, 2); dot(g, cx - 4, gy - 81, 2.6, css(sh2(m(WA.a)))); dot(g, cx + 13, gy - 81, 2.6, css(sh2(m(WA.a))));
  if (die || (!on.is && !pose)) curve(g, cx - 20, gy - 66, cx + 5, gy - 50, cx + 30, gy - 66, css(ink(m(WA.a))), 3); else { P(g, D('M' + [cx - 28, gy - 67] + 'Q' + [cx + 5, gy - 74, cx + 38, gy - 67] + 'L' + [cx + 34, gy - 50] + 'Q' + [cx + 5, gy - 43, cx - 24, gy - 50] + 'Z'), '#efe8d4', 2.4, 0, 2.1); line(g, [cx - 26, gy - 58.6, cx + 36, gy - 58.6], css(ink(m(WA.a))), 2); [-15, -4, 7, 18, 28].forEach(function (q) { line(g, [cx + q, gy - 69, cx + q, gy - 47.6], css(ink(m(WA.a))), 1.9); }); }
  crack(g, [cx - 40, gy - 96, cx - 33, gy - 88, cx - 38, gy - 78, cx - 30, gy - 70], WA.a, 2.2); crack(g, [cx + 8, gy - 154, cx + 4, gy - 144, cx + 12, gy - 136], WA.a, 2);
  g.restore();
  on(cx - 62, gy - 172, 1.9);

  [[-34, -30, 5], [-24, -22, 4], [-36, -18, 3.4], [30, -34, 4.6], [38, -24, 3.6]].forEach(function (q) { barnacle(g, cx + q[0], gy + q[1], q[2]); });
  if (atk) { P(g, cap(cx + 58, gy - 100, cx + 72, gy - 92, 14), WA.a, 5, 2, 2); bigHand(g, cx + 74, gy - 84, 0.2, 1.2, WA.h, true); }
  g.restore();
  P(g, D('M' + [cx - 78, gy + 2] + 'Q' + [cx - 74, gy - 12, cx - 56, gy - 9] + 'Q' + [cx - 42, gy - 17, cx - 24, gy - 9] + 'Q' + [cx - 6, gy - 16, cx + 12, gy - 9] + 'Q' + [cx + 30, gy - 17, cx + 46, gy - 9] + 'Q' + [cx + 72, gy - 13, cx + 78, gy + 2] + 'Z'), WA.wat, 3, 2, 1.9); curve(g, cx - 60, gy - 3, cx - 46, gy - 9, cx - 32, gy - 3, '#eafaff', 1.8); curve(g, cx + 14, gy - 2, cx + 28, gy - 8, cx + 42, gy - 2, '#eafaff', 1.8);
}
boss('warden', { side: 10, up: 26, bust: [30, 20, 0.62], draw: wardenP, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#8fd6c0', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { if (p === 'atk') { [[200, 110, 7], [196, 160, 5]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff', 0.9); }); } if (p === 'cast') halo(g, W / 2, H - 112, 60, '#ffe9b0', 0.35); } });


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

  var J = die ? [[34, gy - 40, 15], [24, gy - 66, 13.4]] : [[38, gy - 54, 18], [22, gy - 84, 17], [22, gy - 118, 16], [40, gy - 146, 15], [70, gy - 164, 14.4], [102, gy - (atk ? 164 : 170), 13.6]];
  if (cast) J = J.map(function (q, i) { return [q[0] + i * 1, q[1] - i * 2, q[2]]; }); if (atk) J = J.map(function (q, i) { return [q[0] + i * 6, q[1] + i * 0.4, q[2]]; });
  J.forEach(function (j, i) { P(g, circ(j[0], j[1], j[2]), i % 2 ? QU.h : QU.a, 5, 2, 2.1); });
  var L = J[J.length - 1]; turn(g, L[0], L[1], die ? -0.5 : atk ? 0.62 : cast ? -0.1 : 0.42, 1, 1, function () { P(g, D('M6 -15 Q34 -22 40 -2 L58 18 Q30 24 10 14 Q2 0 6 -15 Z'), QU.gold, 5, 2.2, 2.1); P(g, circ(22, -3, 6), '#7be0b0', 2, 1, 1.6); });

  if (!die) [[52, 0], [78, 1], [106, 0], [132, 1]].forEach(function (l) { [[css(ink(m(QU.A))), 13], [C(QU.A), 8.6]].forEach(function (q) { line(g, [l[0], gy - 34, l[0] - 16, gy - 26, l[0] - 20, gy - 2], q[0], q[1]); }); });
  if (!die) claw(g, atk ? 176 : 168, gy - (cast ? 86 : 58), cast ? -1 : atk ? -0.24 : -0.6, 0.82, atk ? 9 : 3, QU.A);
  g.translate(0, dn);
  P(g, D('M' + [26, gy - 48] + 'Q' + [28, gy - 84, 78, gy - 86] + 'Q' + [132, gy - 86, 142, gy - 60] + 'L' + [142, gy - 22] + 'Q' + [110, gy - 10, 66, gy - 14] + 'Q' + [26, gy - 20, 26, gy - 48] + 'Z'), QU.a, 11, 2.6, 2.2);
  [[56, 50], [86, 82], [116, 114]].forEach(function (q) { curve(g, q[0], gy - 85, q[1] - 6, gy - 48, q[0], gy - 14, css(ink(m(QU.a))), 2.2); }); [[40, gy - 34], [70, gy - 26], [100, gy - 26]].forEach(function (q) { dot(g, q[0], q[1], 3, C(QU.h)); });

  still(g, 48, gy - 95, 1, 0); still(g, 101, gy - 98, 1, 2); still(g, 76, gy - 104, 1.1, 1);
  P(g, D('M' + [28, gy - 74] + 'Q' + [84, gy - 98, 138, gy - 76] + 'Q' + [142, gy - 60, 136, gy - 52] + 'Q' + [84, gy - 74, 32, gy - 50] + 'Q' + [24, gy - 60, 28, gy - 74] + 'Z'), QU.cloth, 4.4, 1.9, 2); [[44, 74], [70, 83], [98, 84], [122, 77]].forEach(function (q) { P(g, V([q[0], gy - q[1] + 4, q[0] + 5, gy - q[1] + 10, q[0], gy - q[1] + 16, q[0] - 5, gy - q[1] + 10]), '#d0604c', 0, 0, 1.1); });
  on(127, gy - 117, 1.4);

  g.save(); g.translate(hit ? 1 : 4, -9); P(g, B([124, gy - 22, 120, gy - 56, 136, gy - 78, 166, gy - 80, 186, gy - 60, 184, gy - 28, 160, gy - 10]), QU.h, 9, 2.4, 2.2);
  P(g, D('M' + [131, gy - 68] + 'L' + [123, gy - 99] + 'L' + [139, gy - 87] + 'L' + [151, gy - 109] + 'L' + [163, gy - 89] + 'L' + [181, gy - 101] + 'L' + [176, gy - 70] + 'Q' + [154, gy - 80, 131, gy - 68] + 'Z'), QU.gold, 5, 2.2, 2.1); [[134, 78, 3.4, '#6fd0e8'], [153, 87, 4.6, '#d8455a'], [172, 80, 3.4, '#6fd0e8']].forEach(function (q) { P(g, circ(q[0], gy - q[1], q[2]), q[3], 1.2, 0.9, 1.4); });
  var ey = gy - 48; [[142, 1], [170, -1]].forEach(function (e, i) { var x = e[0]; if (die || (!on.is && !pose)) { curve(g, x - 9, ey + (die ? -2 : 4), x, ey + (die ? 8 : -8), x + 9, ey + (die ? -2 : 4), SK.ink, 3.2); line(g, [x - e[1] * 9, ey + 1, x - e[1] * 14, ey - 3], SK.ink, 2.2); } else fearEye(g, x, ey, 11, pose, { w: '#fff2cc', p: '#5a1a28', s: e[1], dx: 3, ln: 2.1 });
    if (!die && !hit && (on.is || pose)) { curve(g, x - 12, ey - (i ? 11 : 4), x, ey - 15, x + 12, ey - (i ? 4 : 11), css(ink(m(QU.A))), 4); line(g, [x - e[1] * 11, ey - 5, x - e[1] * 17, ey - 9], SK.ink, 2.2); line(g, [x - e[1] * 11.6, ey - 1, x - e[1] * 17, ey - 2.4], SK.ink, 2); } });
  curve(g, 149, gy - 26, 156, on.is ? gy - 31 : gy - 20, 164, gy - 26, css(ink(m(QU.a))), 2.6); P(g, D('M' + [146, gy - 22] + 'L' + [150, gy - 12] + 'L' + [154, gy - 21] + 'Z'), QU.A, 1, 0.6, 1.5); P(g, D('M' + [160, gy - 21] + 'L' + [165, gy - 12] + 'L' + [168, gy - 22] + 'Z'), QU.A, 1, 0.6, 1.5); g.restore();
  if (die) { claw(g, 150, gy - 14 - dn * 0.4, 0.1, 0.84, 0, QU.a); } else claw(g, atk ? 146 : cast ? 118 : 128, gy - (cast ? 24 : 15), atk ? 0 : cast ? -0.2 : 0.02, 0.86, atk ? 9 : 3, '#b03540');
  g.restore();
}
boss('shara', { side: 14, up: 24, bust: [94, 66, 0.68], draw: sharaP, glow: function (g, W, H, p) { halo(g, 84, H - 112, 84, '#a8f0ea', p === 'cast' ? 0.5 : 0.28); }, lite: function (g, W, H, p) { if (p === 'die') { halo(g, 84, H - 84, 46, '#ffe9b0', 0.5); return; } if (p === 'cast') halo(g, 154, H - 190, 26, '#9affd0', 0.6); if (p === 'atk') halo(g, 176, H - 160, 20, '#9affd0', 0.6); [[60, H - 132], [116, H - 130]].forEach(function (q) { shine(g, q[0], q[1], 4, '#dffcff', 0.8); }); } });

function big2(k, o) { o.g = 'lost'; o.glow = o.glow || function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#58d6ae', p === 'cast' ? 0.44 : 0.26); }; boss(k, o); }
function bigEye(g, x, y, r, pose, o) { fearEye(g, x, y, r, pose, Object.assign({ ln: 2.1 }, o)); }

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

  P(g, D('M' + [cx - 11, gy - 18] + 'L' + [cx - 11, gy - 36] + 'Q' + [cx + 1, gy - 51, cx + 13, gy - 36] + 'L' + [cx + 13, gy - 18] + 'Z'), '#4a3a38', 0, 0, 2); clock(g, cx + 1, gy - 70, 16, { fly: die });

  P(g, D('M' + [cx - 44, gy - 126] + 'L' + [cx - 40, gy - 138] + 'L' + [cx + 40, gy - 138] + 'L' + [cx + 44, gy - 126] + 'Q' + [cx, gy - 116, cx - 44, gy - 126] + 'Z'), ST.a, 4, 2, 2.1);
  P(g, R(cx - 31, gy - 178, 62, 41, 8), '#2c3a42', 0, 0, 2.2); if (die) bigEye(g, cx, gy - 158, 14, 'die', { k: '#ffe28a' }); else if (hit) bigEye(g, cx, gy - 158, 15, 'hit', { k: '#ffe28a' }); else bigEye(g, cx, gy - 158, 18, pose, { w: '#ffe9a0', p: '#5a3a1c', dx: lk + 3 });
  [-31, 31].forEach(function (q) { P(g, R(cx + q - 4, gy - 180, 8, 44, 3), ST.A, 2, 1.2, 1.9); });
  P(g, D('M' + [cx - 45, gy - 174] + 'Q' + [cx - 24, gy - 202, cx - 5, gy - 206] + 'L' + [cx - 4, gy - 216] + 'L' + [cx + 4, gy - 216] + 'L' + [cx + 5, gy - 206] + 'Q' + [cx + 24, gy - 202, cx + 45, gy - 174] + 'Q' + [cx, gy - 188, cx - 45, gy - 174] + 'Z'), '#4f7f78', 6, 2.2, 2.2); flat(g, B([cx - 38, gy - 180, cx - 24, gy - 196, cx - 8, gy - 200, cx - 14, gy - 190, cx - 26, gy - 182]), ST.moss);
  g.restore();
  if (die) { P(g, V([cx - 52, gy + 1, cx - 44, gy - 13, cx - 20, gy - 9, cx - 4, gy - 16, cx + 18, gy - 9, cx + 40, gy - 15, cx + 54, gy + 1]), ST.A, 4, 2, 2.1); fist(cx - 64, gy - 13, 0.84); fist(cx + 64, gy - 13, 0.84); } else { var fx = atk ? cx + 74 : cast ? cx + 62 : cx + 64, fy = atk ? gy - 66 : cast ? gy - 126 : gy - 44; P(g, cap(cx + 34, gy - 82, (cx + 34 + fx) / 2 + 6, (gy - 82 + fy) / 2, 10), ST.A, 4, 1.8, 2.1); fist(fx, fy, 1.08); }
  g.restore();
}
big2('fb_isle', { side: 12, up: 26, bust: [52, 4, 0.76], draw: towerP, lite: function (g, W, H, p) { if (p === 'die') return; var x = W / 2 + (p === 'atk' ? 18 : p === 'hit' ? -14 : 4), y = H - 166; halo(g, x, y, p === 'cast' ? 54 : 32, '#ffe9a0', p === 'hit' ? 0.2 : 0.5); if (p !== 'hit') { var q = g.createLinearGradient(x, 0, W, 0); q.addColorStop(0, 'rgba(255,236,160,0)'); q.addColorStop(0.4, 'rgba(255,236,160,' + (p ? 0.6 : 0.36) + ')'); q.addColorStop(1, 'rgba(255,236,160,0)'); g.fillStyle = q; g.beginPath(); poly(g, [x + 16, y - 9, W, y - (p ? 26 : 16), W, y + (p ? 46 : 30), x + 16, y + 11]); g.fill(); } } });


function drillP(g, W, H, pose) {
  var gy = H - 8, die = pose === 'die', atk = pose === 'atk', cast = pose === 'cast', hit = pose === 'hit', a = atk ? 0.04 : hit ? -0.05 : cast ? -0.05 : 0, R1 = '#c8463a', R2 = '#7e2a2a', x0 = 0;
  function cone(x, y, r, s) { turn(g, x, y, r, s, s, function () { P(g, D('M-6 -36 Q30 -30 66 0 Q30 30 -6 36 Z'), '#c3ced2', 9, 2.4, 2.2); inside(g, D('M-6 -36 Q30 -30 66 0 Q30 30 -6 36 Z'), function () { [[2, 0], [20, 1], [38, 2]].forEach(function (q) { [[css(ink(m('#7d8c94'))), 6.4], [C('#7d8c94'), 3.4]].forEach(function (c) { curve(g, q[0], -40, q[0] + 20, 0, q[0] + 2 + q[1] * 3, 40, c[0], c[1]); }); }); }); P(g, R(-18, -40, 15, 80, 5), IR.A, 4, 1.8, 2.1); [-28, -10, 10, 28].forEach(function (q) { dot(g, -10.6, q, 2.4, C(IR.br)); }); }); }
  g.save(); g.translate(90, gy); g.rotate(a); g.translate(-90, -gy);

  if (!die) { [[60, gy - 80, 26, gy - 128], [26, gy - 128, cast ? 60 : 66, gy - (cast ? 186 : 168)]].forEach(function (l) { P(g, cap(l[0], l[1], l[2], l[3], 9), '#e0a93c', 4, 1.8, 2.1); line(g, [l[0] + (l[2] - l[0]) * 0.25, l[1] + (l[3] - l[1]) * 0.25, l[0] + (l[2] - l[0]) * 0.75, l[1] + (l[3] - l[1]) * 0.75], css(sh2(m('#e0a93c'))), 2.6); }); P(g, circ(26, gy - 128, 10), IR.a, 3, 1.6, 2); }
  var bx = die ? 34 : cast ? 72 : 80, by = die ? gy - 26 : cast ? gy - 184 : gy - 164; for (var i = 0; i < 8; i++) { var q = i / 8 * PI * 2 + (atk ? 0.4 : 0); turn(g, bx + Math.cos(q) * 22, by + Math.sin(q) * 22, q + PI / 2, 1, 1, function () { P(g, D('M-7 -5 L8 -5 L6 6 L-6 6 Z'), IR.h, 1.6, 1, 1.7); }); } P(g, circ(bx, by, 20), R1, 5, 2, 2.1); P(g, circ(bx, by, 6), '#e0a93c', 1.8, 1.1, 1.8);

  P(g, R(12, gy - 42, 138, 43, 20), IR.A, 7, 2, 2.2); [32, 58, 84, 110, 132].forEach(function (x) { P(g, circ(x, gy - 21, x === 32 || x === 132 ? 13 : 9.6), IR.h, 3.4, 1.4, 1.9); dot(g, x, gy - 21, 3, C(IR.A)); }); for (i = 0; i < 9; i++) line(g, [22 + i * 14.4, gy - 42, 22 + i * 14.4, gy - 38], css(ink(m(IR.a))), 2.4);

  g.translate(0, die ? 8 : 0); P(g, D('M' + [20, gy - 44] + 'L' + [24, gy - 84] + 'Q' + [28, gy - 98, 44, gy - 98] + 'L' + [76, gy - 98] + 'L' + [84, gy - 126] + 'Q' + [88, gy - 134, 98, gy - 134] + 'L' + [134, gy - 130] + 'Q' + [146, gy - 126, 146, gy - 112] + 'L' + [148, gy - 44] + 'Z'), R1, 11, 2.6, 2.2);
  P(g, D('M' + [22, gy - 62] + 'L' + [148, gy - 62] + 'L' + [148, gy - 50] + 'L' + [21, gy - 50] + 'Z'), '#f0dcae', 2, 0, 1.6); for (i = 0; i < 9; i++) flat(g, V([24 + i * 14, gy - 50, 31 + i * 14, gy - 50, 37 + i * 14, gy - 62, 30 + i * 14, gy - 62]), '#3a3438');
  clock(g, 50, gy - 80, 14, { fly: die }); [[30, gy - 90], [72, gy - 90], [140, gy - 72]].forEach(function (q) { dot(g, q[0], q[1], 2.4, C(IR.br)); });
  P(g, D('M' + [40, gy - 98] + 'L' + [38, gy - 122] + 'L' + [54, gy - 124] + 'L' + [54, gy - 98] + 'Z'), IR.a, 3, 1.6, 2); P(g, R(34, gy - 128, 24, 8, 3), IR.A, 2, 1.2, 1.9);

  P(g, D('M' + [90, gy - 122] + 'L' + [138, gy - 119] + 'L' + [140, gy - 80] + 'Q' + [112, gy - 74, 86, gy - 80] + 'Z'), '#26343c', 0, 0, 2.2); [[102, 1, 11], [127, -1, 10]].forEach(function (e) { bigEye(g, e[0], gy - 100, e[2], pose, { s: e[1], w: '#ffe9a0', p: '#4a2c1c', dx: 3, k: die || hit ? '#ffe28a' : null }); });
  P(g, D('M' + [82, gy - 132] + 'Q' + [112, gy - 146, 146, gy - 128] + 'L' + [148, gy - 120] + 'Q' + [112, gy - 134, 80, gy - 123] + 'Z'), R2, 3, 1.8, 2.1);
  cone(die ? 158 : atk ? 168 : 160, gy - (die ? 40 : cast ? 74 : 62), die ? 0.34 : cast ? -0.3 : 0.04, atk ? 1.06 : 1);
  g.restore();
}
big2('fb_desert', { side: 14, up: 24, bust: [52, 66, 0.66], draw: function (g, W, H, p) { g.translate(4, 0); g.translate(110, H - 8); g.scale(0.94, 0.94); g.translate(-110, -(H - 8)); drillP(g, W, H, p); }, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 104, '#58d6ae', 0.26); if (p !== 'die') { halo(g, 44, H - 140, 20, '#e8dccc', 0.7); halo(g, 30, H - 156, 22, '#e8dccc', 0.5); } }, lite: function (g, W, H, p) { if (p === 'die' || p === 'hit') return; halo(g, 116, H - 102, 34, '#ffe9a0', 0.34); if (p === 'atk') [[222, 150, 8], [214, 124, 5], [220, 180, 6]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#fff0b0', 0.95); }); } });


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

  P(g, B([cx - 70, gy - 132, cx - 66, gy - 152, cx - 44, gy - 160, cx - 28, gy - 180, cx - 4, gy - 176, cx + 14, gy - 188, cx + 36, gy - 170, cx + 54, gy - 160, cx + 70, gy - 146, cx + 68, gy - 128, cx + 54, gy - 134, cx + 46, gy - 122, cx + 32, gy - 134, cx + 8, gy - 130, cx - 10, gy - 136, cx - 26, gy - 128, cx - 36, gy - 134, cx - 50, gy - 118, cx - 58, gy - 130]), PL.snow, 8, 2.4, 2.2); [[cx - 42, 124, 15], [cx + 40, 126, 13], [cx + 58, 132, 10]].forEach(function (q) { P(g, V([q[0] - 4, gy - q[1], q[0] + 4, gy - q[1], q[0], gy - q[1] + q[2]]), PL.ice, 1.4, 0.8, 1.6); });
  if (!die) { pine(cx - 40, gy - 160, 0.86); pine(cx + 36, gy - 172, 0.72); }
  P(g, R(cx - 13, gy - 194, 22, 17, 7), '#f07a34', 3.4, 1.8, 2.1); P(g, R(cx - 18, gy - 181, 32, 7, 3), IR.A, 1.8, 1.1, 1.8);
  if (!die) { var bx = atk ? cx + 82 : cast ? cx + 76 : cx + 74, by = atk ? gy - 62 : cast ? gy - 168 : gy - 48; P(g, cap(cx + 52, gy - 118, bx - 4, (gy - 118 + by) / 2 + (cast ? 0 : 8), 11), IR.a, 4, 1.8, 2.1); blade(bx, by, atk ? -0.2 : cast ? -0.5 : -0.06, atk ? 1.06 : 0.94, 1); P(g, circ(cx + 54, gy - 118, 13), IR.h, 4, 1.6, 2.1); P(g, circ(cx - 52, gy - 118, 13), IR.h, 4, 1.6, 2.1); }
  g.restore();
}
big2('fb_beyond', { side: 14, up: 24, bust: [56, 34, 0.72], draw: plowGiant, glow: function (g, W, H, p) { halo(g, W / 2, H - 100, 108, '#8fd8ee', 0.3); if (p !== 'die') halo(g, W / 2 - 2, H - 194, 30, '#ff9a44', 0.6); }, lite: function (g, W, H, p) { if (p === 'die') return; halo(g, W / 2 - 2, H - 193, 16, '#ffd9a0', 0.7); if (p === 'atk') { halo(g, W - 14, H - 40, 26, '#ffffff', 0.7); halo(g, W - 34, H - 18, 20, '#ffffff', 0.6); } if (p === 'cast') [[20, 40, 7], [220, 30, 8], [40, 90, 5], [206, 96, 5]].forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff', 0.95); }); } });
})();

;document.getElementById('firstLight').parts++;
