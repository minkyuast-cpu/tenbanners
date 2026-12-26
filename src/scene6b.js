// 8.5.0 멈춘 별들의 땅: 21~26화의 이야기 바탕 여섯 장. 그전에는 여섯 화가 모두 잿빛 도시(land_ash) 한 장을 함께 썼다.
//   DS.SCENE6['land_…'] = function (p, 층). 붓은 scene6.js 의 DS.scene6kit. 어느 줄에서 어느 층이 켜지는지는 storypic.js 의 DS.LAND_CUE
//   글과 영혼이 앞에 서니 가운데는 비우고, 아래 3분의 1은 어둡게 가라앉힌다
//   icewood 얼어붙은 온천 숲 (rain 따뜻한 비가 내린 뒤) · hatrail 모자가 하늘에 걸린 역 (gone 기차가 떠난 뒤) · bigmarket 거인의 시장 (lit 등잔이 켜진 뒤)
//   skyroad 백 층 하늘길 (lit 길이 다시 흐른 뒤) · doorwood 문 만 개의 숲 (lit 소리가 돌아온 뒤) · ribtown 용의 갈비뼈 속 마을 (bloom 불티가 꽃처럼 진 뒤)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.scene6kit, S6 = DS.SCENE6; if (!K || !S6) return;
var PI = Math.PI, PI2 = PI * 2, rnd = K.rnd, A = K.A, mix = K.mix, glow = K.glow, tint = K.tint, bank = K.bank, ridge = K.ridge, folk = K.folk, part = K.part, spark = K.spark, pfill = K.pfill, line = K.line, el = K.el, rr = K.rr, blob = K.blob, curve = K.curve, lin = K.lin, rad = K.rad, lerp = K.lerp, h1 = K.h1;
// 곧게 선 불꽃: 붉은 겉 · 주황 · 노란 속. (x, y) 밑동, w 반너비, h 키
K.fire = function (g, x, y, w, h) { [['#e8502a', 1, 0.8], ['#ff9a30', 0.76, 0.92], ['#ffd860', 0.5, 0.95], ['#fffbe0', 0.26, 1]].forEach(function (q) { var a = w * q[1], b = h * q[1]; g.save(); g.globalAlpha *= q[2]; g.beginPath(); g.moveTo(x - a * 0.7, y); g.bezierCurveTo(x - a * 1.5, y - b * 0.34, x - a * 0.3, y - b * 0.52, x + a * 0.12, y - b); g.bezierCurveTo(x + a * 0.4, y - b * 0.62, x + a * 1.5, y - b * 0.4, x + a * 0.7, y); g.quadraticCurveTo(x, y + a * 0.5, x - a * 0.7, y); g.closePath(); g.fillStyle = q[0]; g.fill(); g.restore(); }); };
function dust(p, n, seed, y0, y1, col, big) { var g = p.g, r = rnd(seed); for (var i = 0; i < n; i++) { g.globalAlpha = 0.25 + r() * 0.6; el(g, lerp(p.x0, p.x1, r()), lerp(y0, y1, r()), 0.8 + r() * (big || 2), 0.8 + r() * (big || 2), col); } g.globalAlpha = 1; }
function ground(p, y, st) { var g = p.g; g.fillStyle = lin(g, 0, y, 0, y + 340, st); g.fillRect(p.x0, y, p.W, p.y1 - y); }

// ───────── 21화 유성온천 얼음숲: 온천의 김이 그대로 얼어 숲이 되었다. 나무 속에서 사람들이 웃으며 잔다 ─────────
S6.land_icewood = function (p, L) {
  var g = p.g, r = rnd(121), i, w = !!L.rain;
  p.fill(w ? [[0, '#31507c'], [0.24, '#7d9fc0'], [0.44, '#e8c9b4'], [0.55, '#fff0d0'], [0.62, '#a9b8a4'], [1, '#122420']] : [[0, '#060b22'], [0.24, '#12284e'], [0.42, '#285a7c'], [0.55, '#7fc0c8'], [0.61, '#3a7890'], [1, '#050f1e']]);
  if (!w) p.stars(170, 21, 430, 2.2);
  p.soft(function (g) {
    if (!w) for (i = 0; i < 26; i++) { var x = lerp(p.x0, p.x1, i / 25), y = 170 + 46 * Math.sin(i * 0.5) + 20 * Math.sin(i * 1.3); g.globalAlpha = 0.17; g.drawImage(tint('haze', i % 3, i % 2 ? '#7fffe0' : '#8ab4ff'), x - 70, y - 150, 140, 330); }      // 얼어붙은 김이 하늘에 드리운 빛의 자락
    g.globalAlpha = 1; glow(g, 0, 590, 430, w ? '#fff2c0' : '#c8fff4', 0.55, 190);
    if (w) bank(g, 33, p.x0 - 40, p.x1 + 40, 190, 120, 34, ['#5c7894', '#a9b8c4', '#f0e4d8'], [0.2, 0.5], 0.7);
  }, 0.42);
  ridge(g, p, 121, 600, 60, 0.006, w ? '#8a9c98' : '#2c5a78', w ? '#dfe0c8' : '#8cc4cc', { fog: 660 });
  // 숲: 밑동에서 굵게 피어올라 뭉게뭉게 굳은 김. 먼 것부터
  function steam(x, y, h, s, near) {
    var c = w ? ['#5f7466', '#93a88c', '#e8efcc'] : ['#4d8ca8', '#a4dce4', '#f4ffff'], t = near ? 1 : 0.6, k, n = near ? 9 : 6;
    var W = [x - 13 * s, y, x - 7 * s, y - h * 0.35, x - 15 * s, y - h * 0.62, x - 5 * s, y - h * 0.9, x + 9 * s, y - h * 0.9, x + 7 * s, y - h * 0.6, x + 12 * s, y - h * 0.32, x + 17 * s, y];
    g.globalAlpha = near ? 0.96 : 0.7; blob(g, W, lin(g, x - 16 * s, 0, x + 18 * s, 0, [c[0], c[1], c[2], c[1]]));
    for (k = 0; k < n; k++) { var a = k / n * PI2 + h1(x + k), q = (0.45 + 0.55 * h1(k * 3 + x)) * s, X = x + Math.cos(a) * 34 * q, Y = y - h - 6 * s + Math.sin(a) * 23 * q, R = (17 + h1(k + x * 2) * 15) * s; el(g, X, Y, R, R * 0.92, mix(c[0], c[1], 0.45)); }
    for (k = 0; k < n; k++) { a = k / n * PI2 + h1(x + k); q = (0.45 + 0.55 * h1(k * 3 + x)) * s; X = x + Math.cos(a) * 32 * q - 3 * s; Y = y - h - 11 * s + Math.sin(a) * 21 * q; R = (13 + h1(k + x * 2) * 12) * s; el(g, X, Y, R, R * 0.9, k % 3 ? c[1] : c[2]); el(g, X - R * 0.28, Y - R * 0.34, R * 0.42, R * 0.3, 'rgba(255,255,255,.55)'); }
    if (!w && near) for (k = 0; k < 5; k++) pfill(g, [x - 24 * s + k * 12 * s, y - h + 12 * s, x - 18 * s + k * 12 * s, y - h + 12 * s, x - 21 * s + k * 12 * s, y - h + (30 + h1(k + x) * 22) * s], 'rgba(232,255,255,.85)');
    g.globalAlpha = 1;
    if (near && !w) {      // 나무 속에서 자는 이: 감은 눈과 웃는 입
      var fy = y - h * 0.4, fs = 9.5 * s; g.fillStyle = lin(g, x - 22 * s, 0, x + 22 * s, 0, ['rgba(170,236,244,.95)', 'rgba(214,250,252,.85)', 'rgba(96,170,196,.95)']); blob(g, [x, fy - 24 * s, x + 19 * s, fy - 10 * s, x + 20 * s, fy + 24 * s, x + 12 * s, fy + 48 * s, x - 12 * s, fy + 48 * s, x - 20 * s, fy + 24 * s, x - 19 * s, fy - 10 * s], g.fillStyle); glow(g, x, fy + 8 * s, 40 * s, '#fff0c0', 0.5); el(g, x, fy + 21 * s, 10 * s, 17 * s, A(['#c86a78', '#6a80c8', '#c8a05a'][Math.floor(h1(x) * 3)], 0.8)); el(g, x, fy - 1.5 * s, fs, fs * 1.02, '#3a2a34'); el(g, x, fy + 1.4 * s, fs * 0.84, fs * 0.8, '#ffe2c8');
      [-1, 1].forEach(function (d) { g.beginPath(); g.arc(x + d * 3.6 * s, fy + 0.5 * s, 2 * s, 0.15 * PI, 0.85 * PI); g.strokeStyle = '#4a2c34'; g.lineWidth = 1.1 * s; g.stroke(); }); g.beginPath(); g.arc(x, fy + 3.6 * s, 2.6 * s, 0.1 * PI, 0.9 * PI); g.stroke(); }
  }
  for (i = 0; i < 17; i++) { var fx = lerp(p.x0 - 10, p.x1 + 10, (i + r() * 0.7) / 17); steam(fx, 640 + r() * 14, 60 + r() * 44, 0.62, 0); }
  p.mist(566, 130, w ? '#fff4e0' : '#c4f0f0', 0.42, 60);
  ground(p, 648, w ? ['#8fa48c', '#3f5a48', '#122420'] : ['#8cc8d4', '#2c5c78', '#0a1c30', '#050f1e']);
  // 얼어붙은 온천: 가장자리의 둥근 돌과 멎은 김
  el(g, 0, 706, 132, 27, w ? '#5a7a78' : '#1c4a66'); g.save(); el(g, 0, 704, 124, 23); g.clip(); g.fillStyle = lin(g, 0, 682, 0, 728, w ? ['#ffeccc', '#7ab4b0'] : ['#e8ffff', '#5cacc4']); g.fillRect(-130, 676, 260, 60); for (i = 0; i < 9; i++) line(g, [-110 + i * 26, 690 + (i % 3) * 9, -86 + i * 26, 692 + (i % 2) * 8], 'rgba(255,255,255,.6)', 1.6); g.restore();
  for (i = 0; i < 20; i++) { var an = i / 20 * PI2, sx = Math.cos(an) * 132, sy = 706 + Math.sin(an) * 27; part(g, function (g) { el(g, sx, sy, 9 + h1(i) * 6, 6 + h1(i + 4) * 4); }, w ? '#7d8474' : '#5f7f94', { sd: 2.4, hl: 1.2, ln: 1.3 }); }
  [[-292, 742, 210, 1.5], [-196, 708, 158, 1.12], [286, 748, 224, 1.6], [186, 706, 150, 1.06]].forEach(function (q) { steam(q[0], q[1], q[2], q[3], 1); });
  if (w) { for (i = 0; i < 46; i++) { var gx = lerp(p.x0, p.x1, r()), gy = 730 + r() * 60; if (Math.abs(gx) < 60) continue; curve(g, [gx, gy, gx + 2, gy - 12, gx + 7, gy - 19], '#8fd07a', 2.4); curve(g, [gx, gy, gx - 3, gy - 9, gx - 8, gy - 13], '#b8e88a', 2); } }
  else for (i = 0; i < 9; i++) crane(g, lerp(-270, 270, h1(i * 3 + 2)), 250 + h1(i * 5) * 250, 9 + h1(i) * 9, i);
  p.end(w ? 0.42 : 0.55, w ? '#0c1814' : '#030814');
  if (w) [0, 1].forEach(function (k) { p.live('s6-snow' + k, p.x0, p.y0 - 60, p.W, p.H + 60, function (g) { var q = rnd(300 + k); for (var j = 0; j < 80; j++) { var X = lerp(p.x0, p.x1, q()), Y = lerp(p.y0, p.y1, q()); g.globalAlpha = 0.3 + q() * 0.35; line(g, [X, Y, X - 2, Y + 15 + q() * 14], '#fff6e4', 1.3); } g.globalAlpha = 1; }, '', 0.6); });
  else p.twinkle(16, 221, 640, '#e8ffff');
};
function crane(g, x, y, s, i) { g.save(); g.translate(x, y); g.rotate((h1(i + 9) - 0.5) * 0.7); g.scale(i % 2 ? -1 : 1, 1); var c = ['#ffffff', '#ffd6e0', '#d6e8ff'][i % 3]; pfill(g, [-s * 1.5, -s * 0.9, 0, 0, -s * 0.2, s * 0.35], mix(c, '#6a90b0', 0.25)); pfill(g, [s * 0.1, -s * 1.5, s * 0.35, 0.1 * s, -s * 0.5, 0.2 * s], c); pfill(g, [-s * 0.3, 0.3 * s, s * 0.4, 0, s * 1.3, -s * 0.65, s * 1.62, -s * 0.5, s * 1.3, -s * 0.5, s * 0.3, s * 0.4], c); pfill(g, [-s * 0.2, 0.2 * s, -s * 1.1, 0.35 * s, -s * 1.5, 0], c); g.restore(); }

// ───────── 22화 원동 불가마: 기차가 처음 온 날. 던진 모자들이 하늘에 그대로 걸렸다 ─────────
function hat(g, x, y, s, a, k) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  if (k === 0) { part(g, function (g) { rr(g, -11, -20, 22, 19, 4); }, '#2c2630', { sd: 3, hl: 1.4, ln: 1.4 }); part(g, function (g) { el(g, 0, 0, 27, 6); }, '#2c2630', { sd: 2, hl: 1.2, ln: 1.4 }); }      // 갓
  else if (k === 1) { part(g, function (g) { el(g, 0, 0, 25, 7); }, '#c8904a', { sd: 2.4, hl: 1.4, ln: 1.4 }); part(g, function (g) { g.beginPath(); g.moveTo(-14, -1); g.bezierCurveTo(-13, -21, 13, -21, 14, -1); g.closePath(); }, '#dca860', { sd: 3, hl: 1.6, ln: 1.4 }); g.fillStyle = '#8a3a34'; g.fillRect(-14, -5, 28, 4); }      // 밀짚모자
  else { part(g, function (g) { g.beginPath(); g.moveTo(-17, 1); g.bezierCurveTo(-19, -17, 15, -19, 17, 1); g.closePath(); }, ['#4a6a9c', '#8c4a54', '#5c7a4c'][k - 2] || '#4a6a9c', { sd: 3, hl: 1.5, ln: 1.4 }); part(g, function (g) { g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(28, -1, 27, 6); g.quadraticCurveTo(14, 5, 4, 3); g.closePath(); }, '#33303c', { sd: 1.4, hl: 1, ln: 1.2 }); }      // 챙 달린 모자
  g.restore();
}
S6.land_hatrail = function (p, L) {
  var g = p.g, r = rnd(122), i, w = !!L.gone;
  p.fill(w ? [[0, '#38609c'], [0.24, '#7ca8c8'], [0.44, '#e8d8b0'], [0.55, '#ffe8b4'], [0.62, '#b48a68'], [1, '#22140e']] : [[0, '#5a4a4c'], [0.24, '#a07a5c'], [0.44, '#e0b478'], [0.55, '#ffe4a8'], [0.62, '#b07a4c'], [1, '#1c0f0a']]);
  p.soft(function (g) { glow(g, -120, 540, 460, '#fff0c0', 0.7, 240); bank(g, 41, p.x0 - 40, p.x1 + 40, 180, 110, 26, w ? ['#8cb0cc', '#e4ecec', '#ffffff'] : ['#7a5c4c', '#c89c70', '#ffe8bc'], [-0.3, 0.4], 0.6); }, 0.42);
  ridge(g, p, 122, 606, 56, 0.006, w ? '#7c98a4' : '#a87c58', w ? '#d8d4b8' : '#e8bc84', { fog: 660 });
  // 장터의 낮은 지붕들과 만국기
  for (i = 0; i < 15; i++) { var x = p.x0 + (i + 0.2) * p.W / 14.5, h = 28 + h1(i * 3) * 22, ww = 40 + h1(i) * 18; g.fillStyle = w ? '#7a5a48' : '#6e4a36'; g.fillRect(x, 652 - h, ww, h + 8); pfill(g, [x - 8, 654 - h, x + ww * 0.2, 636 - h, x + ww * 0.8, 636 - h, x + ww + 8, 654 - h], i % 3 ? '#4c3a3c' : '#8a5a3c'); g.fillStyle = '#ffd890'; g.globalAlpha = 0.8; g.fillRect(x + ww * 0.36, 664 - h, 9, 12); g.globalAlpha = 1; }
  curve(g, [p.x0, 566, -180, 604, 0, 610, 180, 600, p.x1, 560], '#5a3c30', 1.6); for (i = 0; i < 26; i++) { var t = i / 25, fx = lerp(p.x0, p.x1, t), fy = 566 + 44 * Math.sin(t * PI) + 2; pfill(g, [fx - 6, fy, fx + 6, fy, fx, fy + 14], ['#d85a4c', '#f0c050', '#4c8ac8', '#5cb07a', '#f4ecd8'][i % 5]); }
  ground(p, 656, w ? ['#d8b488', '#8a6248', '#3a2218', '#1c0f0a'] : ['#d8a468', '#8a5834', '#3a2014', '#1c0f0a']);
  // 철길: 앞으로 뻗어 온다
  for (i = 0; i < 12; i++) { t = Math.pow(i / 12, 1.8); var ty = 668 + t * 330, tw = 30 + t * 270, cx = 96 - t * 60; line(g, [cx - tw, ty, cx + tw, ty], '#3c2418', 3 + t * 11); }
  [-1, 1].forEach(function (s) { line(g, [96 + s * 18, 664, 36 + s * 190, 1000], '#241a1c', 7); line(g, [95 + s * 18, 664, 34 + s * 190, 1000], '#c8b09a', 2); });
  if (!w) {
    p.soft(function (g) { for (i = 0; i < 26; i++) { var q = i / 26, X = 134 + q * 250 + (r() - 0.5) * 50, Y = 400 - q * 210 + (r() - 0.5) * 60, R = 34 + q * 64; g.globalAlpha = 0.75; g.drawImage(tint('puff', i % 3, i % 2 ? '#f4e4d0' : '#a8928a'), X - R, Y - R, R * 2, R * 2); } g.globalAlpha = 1; }, 0.5);      // 굳은 김
    p.cut(function (g) { engine(g, 150, 700, 1.42); }, { rim: [[-2.4, -2, '#ffe0a0', 0.8]], box: [-20, 380, 400, 350] });
    p.cut(function (g) { folk(g, -54, 726, 48, { c: '#2a1c20', coat: '#c85a4c', hair: '#1c1418', arms: 1, one: 1, dir: 1 }); }, { rim: [[-1.6, -1.4, '#ffe8b0', 0.9]], box: [-110, 650, 130, 90] });      // 손을 뻗은 아이
    [[-300, 742, 88], [-250, 734, 80], [-206, 740, 84], [-158, 730, 76]].forEach(function (q, n) { p.cut(function (g) { folk(g, q[0], q[1], q[2], { c: '#2a1c20', coat: ['#4a5a78', '#e8e0d0', '#6a4a5c', '#d8c8a8'][n], hair: '#1c1418', arms: 1.8, dir: n % 2 ? -1 : 1 }); }, { rim: [[1.6, -1.6, '#ffe8b0', 0.8]], box: [q[0] - 60, q[1] - 130, 120, 140] }); });
  } else { [[-292, 744, 86], [-238, 738, 78], [-184, 744, 84], [-60, 730, 46]].forEach(function (q, n) { folk(g, q[0], q[1], q[2], { c: '#2a1c20', coat: ['#4a5a78', '#e8e0d0', '#6a4a5c', '#c85a4c'][n], hair: '#1c1418', arms: n === 3 ? 1.7 : 1.4, dir: 1 }); }); }
  for (i = 0; i < 24; i++) { var hx = lerp(-330, 330, h1(i * 7 + 1)), hy = w ? 300 + h1(i * 5 + 2) * 420 : 110 + h1(i * 5 + 2) * 330, hs = 0.6 + h1(i * 3) * 0.75; if (!w && hx > 60 && hy > 330) hy -= 200; hat(g, hx, hy, hs, (h1(i + 40) - 0.5) * 1.7, i % 5); if (w) line(g, [hx, hy - 30 * hs, hx, hy - 58 * hs], 'rgba(255,250,230,.55)', 1.6); }
  dust(p, 70, 322, 200, 700, '#fff0c8', 2); p.end(0.5, '#120806'); p.mist(610, 120, '#fff0d0', 0.34, 70);
};
function engine(g, x, y, s) {      // 앞을 보고 선 검은 기관차
  g.save(); g.translate(x, y); g.scale(s, s); var o = { sd: 5, hl: 2, ln: 2 };
  part(g, function (g) { rr(g, -58, -150, 116, 78, 8); }, '#2a2830', o); part(g, function (g) { rr(g, -66, -160, 132, 14, 5); }, '#3a3640', o); g.fillStyle = '#ffce70'; g.fillRect(-46, -136, 24, 26); g.fillRect(22, -136, 24, 26);
  part(g, function (g) { pfill_(g, [-13, -150, -17, -196, 17, -196, 13, -150]); }, '#33303a', o); part(g, function (g) { rr(g, -22, -205, 44, 12, 4); }, '#4a4450', o);
  part(g, function (g) { el(g, 0, -84, 50, 50); }, '#35323c', o); part(g, function (g) { el(g, 0, -84, 38, 38); }, '#26242c', { sd: 4, hl: 1.6, ln: 1.6 }); for (var i = 0; i < 12; i++) { var a = i / 12 * PI2; el(g, Math.cos(a) * 44, -84 + Math.sin(a) * 44, 2.4, 2.4, '#8a7c70'); }
  line(g, [-24, -84, 24, -84], '#8a7c70', 3); el(g, 0, -84, 6, 6, '#c8a878'); glow(g, 0, -138, 44, '#fff0b0', 0.9); el(g, 0, -138, 11, 11, '#fff8dc');
  part(g, function (g) { rr(g, -62, -42, 124, 18, 4); }, '#8a3430', o); [-1, 1].forEach(function (d) { el(g, d * 44, -33, 8, 8, '#4a4450'); el(g, d * 44, -33, 4, 4, '#c8b8a0'); });
  part(g, function (g) { pfill_(g, [-50, -24, 50, -24, 66, 4, -66, 4]); }, '#33303a', o); for (i = -4; i <= 4; i++) line(g, [i * 10, -22, i * 14, 2], '#8a7c70', 2); g.restore();
}
function pfill_(g, a) { K.poly(g, a); }

// ───────── 23화 중앙시장 골목: 거인의 장바닥. 두부 벼랑, 대파 숲, 산만 한 등잔 ─────────
S6.land_bigmarket = function (p, L) {
  var g = p.g, r = rnd(123), i, w = !!L.lit;
  p.fill(w ? [[0, '#3a1c1a'], [0.24, '#7c3e28'], [0.44, '#d88a48'], [0.55, '#ffd890'], [0.62, '#a8683c'], [1, '#1c0e0a']] : [[0, '#0f1018'], [0.24, '#232432'], [0.44, '#4c4650'], [0.55, '#80706c'], [0.62, '#4a3e40'], [1, '#0c090c']]);
  p.soft(function (g) { glow(g, 0, 300, w ? 620 : 300, w ? '#ffcf70' : '#8a90b0', w ? 0.85 : 0.22); }, 0.42);
  // 지붕보다 큰 사람들의 그림자
  p.soft(function (g) { [[-270, 1, 0], [262, 1.16, 1]].forEach(function (q) { g.save(); g.translate(q[0], 640); g.scale(q[1], q[1]); g.fillStyle = w ? '#5c2c1e' : '#22222e'; g.globalAlpha = 0.86; el(g, 0, -426, 62, 66, g.fillStyle); el(g, q[2] ? 0 : 0, -498, 24, 22, g.fillStyle); g.beginPath(); g.moveTo(-54, -374); g.bezierCurveTo(-140, -340, -150, -120, -160, 40); g.lineTo(160, 40); g.bezierCurveTo(150, -120, 140, -340, 54, -374); g.closePath(); g.fill(); g.restore(); }); }, 0.3);
  ground(p, 652, w ? ['#b8743c', '#6a3a20', '#2a140e', '#1c0e0a'] : ['#6a5c58', '#3a3034', '#17121a', '#0c090c']); for (i = 0; i < 8; i++) { var t = Math.pow(i / 8, 1.7); line(g, [p.x0, 660 + t * 300, p.x1, 656 + t * 310], w ? 'rgba(40,16,8,.5)' : 'rgba(10,8,14,.5)', 2 + t * 6); }      // 거인의 마룻장
  function tofu(x, y, ww, h, d) { var c = w ? ['#fff0cc', '#e0b888', '#b88458'] : ['#c4bcb8', '#8c8488', '#5c565e']; pfill(g, [x, y, x, y - h, x + ww, y - h, x + ww, y], c[1]); pfill(g, [x, y - h, x + d, y - h - d * 0.5, x + ww + d, y - h - d * 0.5, x + ww, y - h], c[0]); pfill(g, [x + ww, y, x + ww, y - h, x + ww + d, y - h - d * 0.5, x + ww + d, y - d * 0.5], c[2]); for (var j = 0; j < 14; j++) el(g, x + h1(j + x) * ww, y - h1(j * 3 + x) * h, 2 + h1(j) * 5, 1.6 + h1(j + 2) * 3, A(c[2], 0.5)); line(g, [x, y - h, x + ww, y - h], 'rgba(255,255,255,.4)', 1.6); }
  // 대파 숲
  for (i = 0; i < 13; i++) { var side = i % 2 ? 1 : -1, x = side * (168 + h1(i * 3) * 200), h = 240 + h1(i) * 180, l = (h1(i + 7) - 0.5) * 60; curve(g, [x, 676, x + l * 0.2, 676 - h * 0.5, x + l, 676 - h], w ? '#5c8c3c' : '#3c4c48', 13); curve(g, [x - 3, 676, x + l * 0.2 - 3, 676 - h * 0.5, x + l - 3, 676 - h], w ? '#a8d060' : '#5f7068', 4); line(g, [x, 680, x + l * 0.06, 626], w ? '#f4f0d8' : '#a8a4a4', 15); }
  tofu(-352, 690, 156, 176, 44); tofu(-322, 512, 104, 84, 34); tofu(228, 694, 150, 132, -40 + 84); 
  // 놋그릇과 시래깃국
  part(g, function (g) { g.beginPath(); g.moveTo(-246, 676); g.bezierCurveTo(-240, 752, -92, 752, -84, 676); g.closePath(); }, w ? '#d8a040' : '#7c7064', { sd: 9, hl: 3, ln: 2.4 }); part(g, function (g) { el(g, -165, 676, 82, 17); }, w ? '#f0c868' : '#94887a', { sd: 3, hl: 2, ln: 2 }); el(g, -165, 677, 70, 12, w ? '#7c5a2c' : '#4a4440'); for (i = 0; i < 6; i++) curve(g, [-215 + i * 17, 674, -206 + i * 17, 680, -196 + i * 17, 675], w ? '#8aa84c' : '#5f6a58', 4);
  // 등잔: 산만 한 접시와 심지
  var lx = 60, ly = 560; part(g, function (g) { g.beginPath(); g.moveTo(lx - 14, ly + 30); g.lineTo(lx - 26, 690); g.lineTo(lx + 26, 690); g.lineTo(lx + 14, ly + 30); g.closePath(); }, w ? '#a86a30' : '#554a4c', { sd: 7, hl: 2.4, ln: 2.4 }); part(g, function (g) { el(g, lx, 694, 74, 15); }, w ? '#b87838' : '#5f5456', { sd: 5, hl: 2, ln: 2.4 }); part(g, function (g) { g.beginPath(); g.moveTo(lx - 96, ly); g.bezierCurveTo(lx - 74, ly + 50, lx + 74, ly + 50, lx + 96, ly); g.closePath(); }, w ? '#d89040' : '#6e6062', { sd: 9, hl: 3, ln: 2.6 }); part(g, function (g) { el(g, lx, ly, 96, 15); }, w ? '#ffd880' : '#8a7c7c', { sd: 3, hl: 2, ln: 2.2 }); el(g, lx, ly + 1, 82, 10, w ? '#c8842c' : '#3a3236'); curve(g, [lx + 26, ly + 2, lx + 12, ly - 14, lx + 2, ly - 44], '#e8dcc8', 9);
  if (w) { p.glow(lx, ly - 90, 330, '#ffcf60', 0.8); K.fire(g, lx + 2, ly - 34, 26, 128); } else { el(g, lx + 2, ly - 46, 6, 6, '#241c22'); curve(g, [lx + 2, ly - 54, lx + 12, ly - 84, lx - 4, ly - 112, lx + 10, ly - 146], 'rgba(200,196,210,.4)', 4); }
  // 개미만 한 우리
  [[-28, 34], [-10, 30], [10, 32]].forEach(function (q, n) { folk(g, q[0], 716, q[1], { c: '#120c12', flag: n ? 0 : (w ? '#fff0d0' : '#c8c4d0'), dir: 1 }); });
  if (!w) for (i = 0; i < 60; i++) { g.globalAlpha = 0.5; el(g, lerp(p.x0, p.x1, r()), lerp(120, 700, r()), 1 + r() * 3, 1 + r() * 2, '#d8c49c'); } g.globalAlpha = 1;      // 콩고물
  p.end(0.55, '#0a0608'); if (w) p.live('s6-breath', lx - 200, ly - 290, 400, 400, function (g) { glow(g, lx, ly - 90, 190, '#fff0b0', 0.5); }); else p.mist(600, 130, '#a89c9c', 0.32, 70);
};

// ───────── 24화 으능정이 하늘길: 구름 위로 백 층의 길. 어스름이 아래에서 삼키며 쫓아온다 ─────────
S6.land_skyroad = function (p, L) {
  var g = p.g, r = rnd(124), i, j, w = !!L.lit;
  p.fill(w ? [[0, '#24489c'], [0.24, '#6c9cdc'], [0.44, '#ffc8b4'], [0.55, '#fff0c4'], [0.63, '#c88c9c'], [1, '#241434']] : [[0, '#0b0f34'], [0.24, '#2a2a74'], [0.44, '#7c549c'], [0.55, '#e08c94'], [0.63, '#4a2c5c'], [1, '#07040f']]);
  if (!w) p.stars(150, 24, 460, 2.2); p.soft(function (g) { glow(g, 0, 560, 480, w ? '#fff2c0' : '#ffb0a0', 0.6, 220); bank(g, 51, p.x0 - 40, p.x1 + 40, 420, 90, 24, w ? ['#c8a4c0', '#ffe0d0', '#ffffff'] : ['#3c2c6c', '#8c60a0', '#ffc0b0'], [0, 0.4], 0.6); }, 0.42);
  // 길: 층층이 휘어 겹친 빛의 띠. 위로 갈수록 멀고 가늘다
  for (i = 0; i < 13; i++) {
    var t = i / 12, y = lerp(96, 640, Math.pow(t, 1.25)), th = lerp(3, 26, t * t), amp = lerp(14, 58, t) * (i % 2 ? 1 : -1), pts = [], c = K.RING[(i * 3) % 10];
    for (j = 0; j <= 8; j++) pts.push(lerp(p.x0 - 20, p.x1 + 20, j / 8), y + Math.sin(j / 8 * PI * (1 + (i % 3) * 0.4) + i) * amp);
    if (Math.abs(i - 6) > 6) continue; g.globalAlpha = 0.45 + t * 0.55; var lo = pts.map(function (v, n) { return n % 2 ? v + th * 0.55 : v; }); curve(g, lo, w ? '#a87c98' : '#2a1c4c', th); curve(g, pts, w ? '#fff4e0' : '#b89cc8', th); curve(g, pts.map(function (v, n) { return n % 2 ? v - th * 0.32 : v; }), mix(c, '#ffffff', w ? 0.15 : 0.35), Math.max(1.2, th * 0.17)); curve(g, pts.map(function (v, n) { return n % 2 ? v + th * 0.32 : v; }), mix(c, '#ffffff', w ? 0.15 : 0.35), Math.max(1.2, th * 0.17));
    if (t > 0.35) for (j = 1; j < 8; j++) if ((i + j) % 2) { var X = pts[j * 2], Y = pts[j * 2 + 1] - th * 0.4, H = 16 + t * 30; line(g, [X, Y, X, Y - H], w ? '#8a6484' : '#1c1438', 1.6 + t * 1.6); el(g, X, Y - H, 2.4 + t * 2.6, 2.4 + t * 2.6, w ? '#fffbe0' : '#ffd890'); glow(g, X, Y - H, 12 + t * 18, '#ffd890', 0.8); }
  } g.globalAlpha = 1;
  if (w) for (i = 0; i < 70; i++) { var sx = lerp(p.x0, p.x1, r()), sy = 150 + r() * 500, sl = 20 + r() * 60; g.globalAlpha = 0.3 + r() * 0.4; line(g, [sx, sy, sx + sl, sy + (r() - 0.5) * 6], '#ffffff', 1.4); } g.globalAlpha = 1;      // 길이 흐른다
  // 열두 등불
  for (i = 0; i < 12; i++) { var a = i / 11, lx = lerp(-262, 262, a), ly = 548 - Math.sin(a * PI) * 74 + (i % 2) * 16; line(g, [lx, ly - 19, lx, ly - 11], '#3a2440', 1.6); part(g, function (g) { rr(g, lx - 9, ly - 12, 18, 23, 7); }, w ? '#fff0b0' : mix(K.RING[i % 10], '#c8a070', 0.45), { sd: 3, hl: 1.6, ln: 1.6 }); glow(g, lx, ly, w ? 46 : 26, '#ffe08a', w ? 0.95 : 0.5); }
  if (!w) { p.soft(function (g) { for (i = 0; i < 46; i++) { var X = lerp(p.x0 - 60, p.x1 + 60, r()), Y = 760 - r() * 90 - Math.abs(X) * 0.2, R = 60 + r() * 80; g.globalAlpha = 0.85; g.drawImage(tint('puff', i % 3, i % 3 ? '#0c0718' : '#2a1648'), X - R, Y - R, R * 2, R * 2); } g.globalAlpha = 1; }, 0.4);
    for (i = 0; i < 11; i++) { var ex = -300 + i * 60, ey = 700 + h1(i) * 60; el(g, ex, ey, 3.4, 4.6, '#f4efff'); el(g, ex + 12, ey, 3.4, 4.6, '#f4efff'); } }      // 삼키며 쫓아오는 어스름
  else p.soft(function (g) { bank(g, 53, p.x0 - 60, p.x1 + 60, 790, 120, 30, ['#8a6488', '#e8b8b4', '#fff4e4'], [0, -0.4], 0.6); }, 0.42);
  g.fillStyle = lin(g, 0, 740, 0, 980, w ? ['rgba(60,32,72,0)', 'rgba(36,20,52,.92)'] : ['rgba(7,4,15,0)', '#07040f']); g.fillRect(p.x0, 740, p.W, p.y1 - 740); p.end(0.46, '#0a0616'); p.twinkle(12, 324, 520, '#fff4d8');
};

// ───────── 25화 장태산 병실: 키 큰 나무마다 문이 매달렸다. 소리가 없는 숲 ─────────
S6.land_doorwood = function (p, L) {
  var g = p.g, r = rnd(125), i, j, w = !!L.lit;
  p.fill(w ? [[0, '#16323a'], [0.24, '#34665c'], [0.44, '#a8b87c'], [0.55, '#fff0b8'], [0.63, '#6c8458'], [1, '#0c1a14']] : [[0, '#0e1a22'], [0.24, '#22383e'], [0.44, '#5a7470'], [0.55, '#a4b4a4'], [0.63, '#48605a'], [1, '#081210']]);
  p.soft(function (g) { glow(g, 0, 560, 380, w ? '#ffeaa0' : '#d8e8dc', 0.6, 300); if (w) for (i = 0; i < 6; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.14; pfill(g, [-160 + i * 70, p.y0, -120 + i * 70, p.y0, -20 + i * 60, 680, -120 + i * 60, 680], '#fff0b0'); g.restore(); } }, 0.42);
  var DC = ['#a85a48', '#4c7a94', '#c8944a', '#6a8a54', '#8a6494', '#b8788a', '#d8c8a0'];
  function arch(g, a, t, b) { g.beginPath(); g.moveTo(-a, b); g.lineTo(-a, -t + a); g.quadraticCurveTo(-a, -t, 0, -t); g.quadraticCurveTo(a, -t, a, -t + a); g.lineTo(a, b); g.closePath(); }
  function door(x, y, s, n) {
    var c = w ? DC[n % 7] : mix(DC[n % 7], '#6c7c7a', 0.55); g.save(); g.translate(x, y); g.rotate((h1(n * 3 + 1) - 0.5) * 0.14); line(g, [0, -26 * s, 0, -17 * s], w ? '#5a4a34' : '#3a4644', 1.4);
    if (w) glow(g, 0, 0, 26 * s, '#ffd880', 0.75); part(g, function (g) { arch(g, 11.6 * s, 19 * s, 18 * s); }, w ? '#6a5036' : '#46524e', { sd: 1.6 * s, hl: 1, ln: 1.3 }); part(g, function (g) { arch(g, 9.2 * s, 16.4 * s, 17 * s); }, c, { sd: 2 * s, hl: 1.2, ln: 1.1 }); [-3.3, 3.3].forEach(function (d) { line(g, [d * s, -3 * s, d * s, 15 * s], 'rgba(20,14,20,.4)', 0.9 * s); }); [-1, 11].forEach(function (d) { line(g, [-9 * s, d * s, -2 * s, d * s], w ? '#4a3a2c' : '#2c3a3c', 1.3 * s); }); rr(g, -5 * s, -13 * s, 10 * s, 7 * s, 3.4 * s); g.fillStyle = w ? '#fff2b8' : '#2c3a3c'; g.fill(); line(g, [0, -13 * s, 0, -6 * s], w ? '#8a6a3c' : '#5a6a68', 0.8 * s); el(g, 6.4 * s, 4 * s, 1.5 * s, 1.5 * s, '#f0d890'); g.restore(); }
  function trunk(x, y0, wid, near) { var c = near ? (w ? ['#3c2a20', '#8a6440', '#d8b070'] : ['#1c2624', '#45544e', '#8c9c90']) : (w ? ['#5c6c4c', '#8c9864', '#c8c890'] : ['#3c5250', '#5c726c', '#8ca098']); g.globalAlpha = near ? 1 : 0.75; pfill(g, [x - wid * 0.62, y0, x - wid * 0.36, p.y0, x + wid * 0.36, p.y0, x + wid * 0.62, y0], lin(g, x - wid * 0.6, 0, x + wid * 0.6, 0, x < 0 ? [c[0], c[1], c[2], c[1]] : [c[1], c[2], c[1], c[0]])); if (near) for (j = 0; j < 9; j++) { var q = x - wid * 0.4 + h1(j + x) * wid * 0.8, yy = lerp(p.y0, y0, h1(j * 3 + x)); curve(g, [q, yy, q + 2, yy + 50, q - 1, yy + 110], A(c[0], 0.6), 2); } g.globalAlpha = 1; }
  for (i = 0; i < 16; i++) trunk(lerp(p.x0, p.x1, (i + 0.5) / 16) + (h1(i) - 0.5) * 16, 654, 13 + h1(i + 3) * 7, 0);
  for (i = 0; i < 46; i++) { var x = lerp(p.x0, p.x1, (Math.floor(i % 16) + 0.5) / 16) + (h1(i * 7) - 0.5) * 24, y = lerp(70, 600, h1(i * 11 + 5)); g.globalAlpha = 0.8; door(x, y, 0.62 + h1(i) * 0.3, i); } g.globalAlpha = 1;
  p.mist(540, 160, w ? '#fff4c8' : '#d8e4dc', 0.4, 80); ground(p, 652, w ? ['#8c9c5c', '#4a5a34', '#17241a', '#0c1a14'] : ['#6c8078', '#334642', '#101c1a', '#081210']);
  // 나무다리
  curve(g, [p.x0, 640, -150, 672, 0, 680, 150, 672, p.x1, 640], w ? '#6a4a2c' : '#2a3634', 5); for (i = 0; i < 41; i++) { var t = i / 40, bx = lerp(p.x0, p.x1, t), by = 650 + 44 * Math.sin(t * PI); line(g, [bx, by, bx, by + 20], w ? '#a87c4c' : '#5a6a64', 9); line(g, [bx, by, bx, by - 34], w ? '#7c5a38' : '#3c4a48', 1.6); } curve(g, [p.x0, 610, -150, 646, 0, 654, 150, 646, p.x1, 610], w ? '#8a6440' : '#4c5c58', 3);
  [[-306, 74], [-206, 50], [312, 80], [214, 54]].forEach(function (q, k) { var fy = k % 2 ? 746 : 800, rt = w ? '#7a5836' : '#3a4a44'; [-1.25, -0.7, 0.7, 1.25].forEach(function (d) { curve(g, [q[0] + d * q[1] * 0.3, fy - 40, q[0] + d * q[1] * 0.52, fy - 8, q[0] + d * q[1] * 0.86, fy + 12], rt, q[1] * 0.2); }); trunk(q[0], fy, q[1], 1); p.soft(function (g) { for (var z = 0; z < 7; z++) { var R = q[1] * 0.95; g.globalAlpha = 0.9; g.drawImage(tint('haze', z % 3, w ? '#1a2716' : '#0c1715'), q[0] - R + (z - 3) * q[1] * 0.3, fy - R * 0.42, R * 2, R * 1.2); } g.globalAlpha = 1; }, 0.3);
    for (j = 0; j < (k % 2 ? 5 : 4); j++) { var s = k % 2 ? 1.35 : 2.05, X = q[0] + (j % 2 ? 1 : -1) * q[1] * (0.42 + h1(j + k * 9) * 0.2), Y = 118 + j * (k % 2 ? 116 : 142) + h1(j + k) * 26; line(g, [q[0], Y - 32 * s, X, Y - 26 * s], w ? '#5a4430' : '#2c3a36', 5 * s); door(X, Y, s, j + k * 5); } });
  if (w) { for (i = 0; i < 30; i++) { var nx = lerp(-300, 300, h1(i * 5)), ny = 150 + h1(i * 3 + 1) * 470; glow(g, nx, ny, 12 + h1(i) * 12, '#fff0a8', 0.8); el(g, nx, ny, 2, 2, '#ffffff'); } } else dust(p, 60, 325, 100, 700, '#d8e4d8', 1.6);
  p.end(w ? 0.45 : 0.56, '#040a08'); if (w) p.twinkle(12, 425, 620, '#fff4c0');
};

// ───────── 26화 목척교 모래밭: 커다란 갈비뼈 속에 골목이 있고 시장이 있다 ─────────
S6.land_ribtown = function (p, L) {
  var g = p.g, r = rnd(126), i, w = !!L.bloom;
  p.fill(w ? [[0, '#0a0c30'], [0.24, '#1c2060'], [0.44, '#5a3c84'], [0.55, '#d87c84'], [0.62, '#7c4458'], [1, '#140a14']] : [[0, '#2c0f18'], [0.24, '#70281e'], [0.44, '#d06a34'], [0.55, '#ffc070'], [0.62, '#b8683c'], [1, '#1c0c0a']]);
  if (w) p.stars(240, 26, 520, 2.4);
  p.soft(function (g) { glow(g, 0, w ? 600 : 150, w ? 460 : 420, w ? '#ffb48c' : '#ffd070', w ? 0.5 : 0.9, w ? 170 : 330); if (!w) bank(g, 61, p.x0 - 40, p.x1 + 40, 130, 120, 30, ['#4c161a', '#a83c24', '#ffb050'], [0, 0.5], 0.8); }, 0.42);
  if (!w) {      // 지붕에 닿기 바로 전에 멈춘 불덩이
    p.glow(0, 96, 330, '#ff9a3c', 0.9); el(g, 0, 96, 122, 122, '#ff8a2c'); g.fillStyle = rad(g, -20, 76, 150, [[0, '#fffbe0'], [0.4, '#ffdc70'], [0.78, '#ff8a30'], [1, '#c83c1c']]); el(g, 0, 96, 122, 122); g.fill(); for (i = 0; i < 11; i++) { var a = PI * (1.06 + i * 0.088); g.save(); g.translate(Math.cos(a) * 104, 96 + Math.sin(a) * 104); g.rotate(a + PI / 2); K.fire(g, 0, 8, 24, 78 + h1(i) * 56); g.restore(); } for (i = 0; i < 12; i++) curve(g, [-80 + h1(i) * 150, 50 + h1(i + 3) * 110, -60 + h1(i) * 150, 62 + h1(i + 3) * 110, -38 + h1(i) * 150, 54 + h1(i + 3) * 110], 'rgba(200,60,20,.45)', 3); }
  ridge(g, p, 126, 616, 44, 0.004, w ? '#4c3054' : '#a85a34', w ? '#a86478' : '#f0a860', { fog: 670 }); ridge(g, p, 226, 650, 30, 0.005, w ? '#6a3c50' : '#c87840', w ? '#8c5060' : '#e8a058', { fog: 700 });
  var BC = w ? ['#8a7ca0', '#d8c8dc', '#ffffff'] : ['#8a5a48', '#e8cca0', '#fff8e0'];
  function rib(x, h, lean, wid, back) { [-1, 1].forEach(function (s) { var pts = [x, 660 - h, x + s * lean * 0.75, 660 - h * 0.93, x + s * lean * 1.08, 660 - h * 0.5, x + s * lean * 0.78, 676]; g.globalAlpha = back ? 0.55 : 1; curve(g, pts, BC[0], wid + 3); curve(g, pts, BC[1], wid); curve(g, pts.map(function (v, n) { return n % 2 ? v : v - wid * 0.2; }), BC[2], wid * 0.3); }); g.globalAlpha = 1; }
  for (i = 0; i < 3; i++) rib(0, 250 + i * 22, 150 + i * 26, 11, 1);
  // 갈비뼈 속 골목
  function roof(x, y, ww, h, n) { g.fillStyle = w ? ['#5c4460', '#6a4a58', '#54486c'][n % 3] : ['#8a5438', '#a0643c', '#784834'][n % 3]; g.fillRect(x, y - h, ww, h); pfill(g, [x - 7, y - h + 2, x + ww * 0.18, y - h - 17, x + ww * 0.82, y - h - 17, x + ww + 7, y - h + 2], w ? ['#2c2448', '#3c2844', '#28304c'][n % 3] : ['#5a3430', '#6c3c2c', '#4c3034'][n % 3]); g.fillStyle = w ? '#ffe69a' : '#5a2c20'; g.fillRect(x + ww * 0.22, y - h * 0.68, 8, 10); g.fillRect(x + ww * 0.62, y - h * 0.68, 8, 10); if (w) glow(g, x + ww * 0.46, y - h * 0.56, 26, '#ffd070', 0.8); }
  for (i = 0; i < 9; i++) roof(-214 + i * 48, 664 - Math.sin(i / 8 * PI) * 22, 42, 38 + h1(i * 3) * 24, i); for (i = 0; i < 7; i++) roof(-190 + i * 56, 694, 48, 40 + h1(i + 9) * 18, i + 1);
  for (i = 0; i < 9; i++) { var ax = -190 + i * 46; pfill(g, [ax, 690, ax + 34, 690, ax + 40, 703, ax - 6, 703], ['#d85a4c', '#f0e4cc', '#4c8a9c', '#e8b04c'][i % 4]); }      // 시장의 차양
  for (i = 0; i < 4; i++) rib(0, 330 + i * 24, 214 + i * 40, 17 + i * 3, 0);
  for (i = 0; i < 7; i++) { var bh = i < 3 ? 250 + i * 22 : 330 + (i - 3) * 24, bs = (i < 3 ? 0.62 : 0.86 + (i - 3) * 0.1), sy = 660 - bh; g.globalAlpha = i < 3 ? 0.75 : 1; pfill(g, [-11 * bs, sy - 6 * bs, 0, sy - 34 * bs, 11 * bs, sy - 6 * bs], BC[0]); pfill(g, [-8 * bs, sy - 6 * bs, 0, sy - 29 * bs, 6 * bs, sy - 6 * bs], BC[1]); el(g, 0, sy + 1, 25 * bs, 14 * bs, BC[0]); el(g, -1.5, sy - 1.5, 21 * bs, 11 * bs, BC[1]); el(g, -6 * bs, sy - 5 * bs, 9 * bs, 4 * bs, BC[2]); } g.globalAlpha = 1;      // 등뼈
  ground(p, 704, w ? ['#8c5464', '#4a2c40', '#1c0f1c', '#140a14'] : ['#e09850', '#a05a34', '#3a1c14', '#1c0c0a']); for (i = 0; i < 12; i++) { var yy = 716 + i * 13; curve(g, [p.x0, yy + h1(i) * 8, -160, yy - 5, 0, yy + 5, 160, yy - 4, p.x1, yy + 4], w ? 'rgba(255,190,190,.12)' : 'rgba(255,220,150,.2)', 1.6); }
  if (w) for (i = 0; i < 90; i++) { var bx = lerp(p.x0, p.x1, r()), by = 90 + r() * 560, bs = 2.6 + r() * 5, bc = ['#ffb050', '#ff7a5c', '#ffe08a', '#ff9ab0'][i % 4]; for (var j = 0; j < 5; j++) { var ba = j / 5 * PI2 + r(); g.globalAlpha = 0.85; el(g, bx + Math.cos(ba) * bs, by + Math.sin(ba) * bs, bs * 0.62, bs * 0.62, bc); } el(g, bx, by, bs * 0.45, bs * 0.45, '#fffbe0'); if (i % 3 === 0) glow(g, bx, by, bs * 5, bc, 0.6); } g.globalAlpha = 1;
  p.end(0.5, w ? '#08040c' : '#140604'); if (w) p.twinkle(16, 426, 600, '#ffe8b0'); else p.live('s6-breath', -260, -170, 520, 520, function (g) { glow(g, 0, 96, 240, '#ffd880', 0.45); });
};
DS.scene6reg();
})();
