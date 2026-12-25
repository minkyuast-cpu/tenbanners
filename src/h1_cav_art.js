// 새 위인 100명 가운데 기병 열 명(h1_data.js)의 머리와 손. 붓은 wi_scr_art.js 와 같다.
//   지시서는 docs/hero100/cav.md. 머리 모양, 손에 든 것, 옷의 큰 색 하나로 알아보게 그린다. 배우의 얼굴, 가슴 문양, 글자는 그리지 않는다.
//   탈것은 맨 아래 DS.WI_MOUNT (art3.js 의 걸이). 저마다 다른 말, 자전거, 장난감 말, 닌자견, 바퀴 탈것, 그리고 제 발로 달리는 셋.
//   각성한 모습(S.wa)은 그 사람의 다음 모습으로 달라진다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1 || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var brown = '#7a4a2c', black = '#22222c', skin = '#f2d6b0', orange = '#e8862a', sky = '#8fd0ff', blue = '#3f6fd0', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function flat(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 0, hl: 0, ln: 0.6 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
function note(g, x, y, c) { oval(g, x, y, 1.8, 1.4, c); line(g, [x + 1.5, y, x + 1.5, y - 5.6], ink, 0.9); line(g, [x + 1.5, y - 5.6, x + 3.8, y - 4.4], ink, 0.9); }
function hero(id, cols, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look(id, cols[0], cols[1], cols[2], cols[3]);
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}

// 1. 에오메르: 흰 말총이 뒤로 흐르는 쇠 투구, 금빛 수염, 긴 창. 등에는 금테 두른 둥근 방패. 각성하면 말총이 길어지고 초록 망토
hero('eomer', ['#c89a4a', '#3f6a3a', '#2a4a28', '#c8a050'], function (g, S) {
  var tail = S.wa ? [30, 3, 18, 2, 8, 10, 2, 26, 0, 40, 6, 30, 10, 18, 20, 8] : [30, 3, 20, 3, 11, 10, 6, 22, 7, 32, 11, 21, 15, 13, 22, 8];
  face(g, tail, white); if (S.wa) line(g, [4, 30, 1, 40], '#d8d2c4', 0.8);
  face(g, [24, 28, 45, 28, 44, 35, 38, 39, 34, 36, 30, 39, 26, 35], '#c89a4a'); line(g, [33, 31, 41, 31], '#8a6430', 0.7);
  face(g, [16, 18, 17, 9, 24, 4.6, 31, 3.6, 38, 4.6, 45, 9, 46, 18, 42, 16, 20, 16], steel);
  face(g, [16, 17, 21, 17, 21, 29, 17, 27], steel); line(g, [17, 17.2, 45, 17.2], '#4a5468', 1.4);
  line(g, [31, 3.8, 31, 16.4], '#4a5468', 0.9); dot(g, 31, 3.2, 1.6, S.wa ? gold : silver);
  if (S.wa) line(g, [17, 15.6, 45, 15.6], gold, 1);
}, function (g, S) {
  if (S.wa) cape(g, '#3f6a3a');
  oval(g, 13, 39, 7.4, 8.4, '#8a5a30'); g.lineWidth = 1.3; g.strokeStyle = '#d8b450'; g.beginPath(); A.el(13, 39, 6.6, 7.6)(g); g.stroke();
}, function (g, S) {
  staff(g, brown, 34); face(g, [0, -42, -2.4, -34, 0, -32.6, 2.4, -34], silver); line(g, [-2.6, -32, 2.6, -32], '#d8b450', 1.4);
  face(g, [0.6, -31, 6, -29, 0.6, -27.4], S.wa ? '#3f6a3a' : '#c8a050');
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -44, -6, -47], cream, 0.9); line(g, [4, -44, 6, -47], cream, 0.9); }
}, function (g) { chest(g, '#3f6a3a'); line(g, [22, 45, 42, 45], '#8a6a3a', 1.8); dot(g, 32, 45, 1, '#d8b450'); line(g, [26, 38.4, 30, 42], '#c8a050', 0.8); line(g, [38, 38.4, 34, 42], '#c8a050', 0.8); });

// 2. 칼 드로고: 허리까지 내려오는 굵은 땋은 머리와 금방울, 초승달 칼. 각성하면 방울이 늘고 머리끝이 붉어지며 눈가에 붉은 줄
hero('drogo', ['#1e1a20', '#6a4a30', '#3a2d26', '#d9b25c'], function (g, S) {
  face(g, [16, 22, 16, 12, 22, 6, 31, 4.6, 40, 6, 45, 11, 46, 18, 41, 13, 31, 12.6, 21, 14], '#1e1a20');
  face(g, [26, 29.6, 45, 29.6, 44, 34, 38, 36, 32, 34, 27, 33], '#1e1a20');
  line(g, [27.4, 21.2, 33, 21.8], '#1e1a20', 1.6); line(g, [36.4, 21.8, 42, 21.2], '#1e1a20', 1.6);
  if (S.wa) { line(g, [28, 26.6, 32, 27], '#a8302c', 1); line(g, [37, 27, 41, 26.6], '#a8302c', 1); }
}, function (g, S) {
  if (S.wa) face(g, [23, 22, 12, 25, 7, 46, 14, 44, 18, 47, 22, 46], '#8a6a4a');
  var x = 20, y = 18, i, n = S.wa ? 6 : 4;
  for (i = 0; i < 7; i++) { var px = x - i * 1.4 + (i % 2 ? 1.4 : -1.4), py = y + i * 4.3; oval(g, px, py, 3.2, 2.8, i === 6 && S.wa ? '#a8302c' : '#3a3036', i % 2 ? 0.5 : -0.5); line(g, [px - 2, py - 1, px + 1.6, py + 1], '#5a4c54', 0.6); }
  for (i = 0; i < n; i++) { dot(g, x - 1 - i * 1.7, y + 5 + i * 5.2, 1.5, ink); dot(g, x - 1 - i * 1.7, y + 5 + i * 5.2, 1.1, '#f2cc5c'); }
}, function (g, S) {
  line(g, [0, 6, 0, -6], ink, 2.8); line(g, [0, 6, 0, -6], '#6a4a30', 1.4);
  curve(g, 0, -6, -1, -18, 8, -24, ink, 3.6); curve(g, 0, -6, -1, -18, 8, -24, silver, 2);
  curve(g, 8, -24, 12, -20, 11, -15, ink, 2.6); curve(g, 8, -24, 12, -20, 11, -15, silver, 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -4, -10, -4, -22, 6, -28, cream, 0.8); }
}, function (g) { chest(g, '#5a3e2a'); face(g, [22, 38, 27, 38, 29, 47, 22, 47], '#6a4a30'); face(g, [37, 38, 42, 38, 42, 47, 35, 47], '#6a4a30'); line(g, [22, 45.4, 42, 45.4], '#3a2d26', 1.8); dot(g, 30, 45.4, 0.9, '#d9b25c'); dot(g, 34, 45.4, 0.9, '#d9b25c'); });

// 3. 발키리: 뒤로 묶은 검은 머리, 은빛 어깨판, 등의 긴 칼. 날개 달린 흰 말을 탄다(아래 탈것). 각성하면 흰 망토와 하늘빛 테
hero('valkyrie', ['#2a1e1a', '#3a3a48', '#22222c', '#b8bcc4'], function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 45, 10, 46, 17, 40, 12.6, 31, 12, 22, 14], '#2a1e1a');
  face(g, [15, 14, 9, 18, 6, 27, 9, 34, 12, 26, 16, 20], '#2a1e1a'); dot(g, 15.4, 14.6, 1.6, S.wa ? sky : '#b8bcc4');
}, function (g, S) {
  if (S.wa) cape(g, white);
  line(g, [16, 44, 26, 21], ink, 3.2); line(g, [16, 44, 26, 21], grey, 1.6); line(g, [22, 26, 28, 28], ink, 2.4); line(g, [22, 26, 28, 28], '#b8bcc4', 1.2);
}, function (g, S) {
  blade(g, '#d8dde8', 24, 2.2); line(g, [-4, 0, 4, 0], ink, 2.6); line(g, [-4, 0, 4, 0], '#b8bcc4', 1.3);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -26, -6, -29], S.wa ? sky : cream, 1); line(g, [4, -26, 6, -29], S.wa ? sky : cream, 1); }
}, function (g, S) {
  chest(g, '#3a3a48'); face(g, [21, 37, 28, 37, 27, 41, 21, 41], '#b8bcc4'); face(g, [36, 37, 43, 37, 43, 41, 37, 41], '#b8bcc4');
  if (S.wa) { line(g, [21, 41, 28, 41], sky, 0.9); line(g, [36, 41, 43, 41], sky, 0.9); }
  line(g, [22, 45, 42, 45], '#6a5a4a', 1.6);
});

// 4. 무면 라이더: 둥근 흰 헬멧과 주황 테 고글, 볼의 반창고, 불끈 쥔 주먹. 자전거를 탄다(아래 탈것). 각성하면 헬멧에 금이 가고 반창고가 는다
hero('mumen', ['#3a2d26', '#3a4a44', '#26302c', '#e8862a'], function (g, S) {
  face(g, [15, 20, 16, 10, 23, 4.6, 31, 3.6, 39, 4.6, 46, 10, 47, 20, 43, 18.4, 20, 18.4], '#f4f0e8');
  line(g, [16, 18.6, 46, 18.6], '#a8a49c', 1.2);
  face(g, [25, 19.6, 44, 19.6, 44, 27.4, 25, 27.4], orange); oval(g, 30.4, 23.6, 3.2, 3, '#bfe4ff'); oval(g, 39.2, 23.6, 3.2, 3, '#bfe4ff');
  dot(g, 31, 23.8, 1, ink); dot(g, 39.8, 23.8, 1, ink); line(g, [17, 22, 25, 22.6], ink, 1);
  flat(g, [40, 29, 45, 28, 45.4, 30, 40.4, 31], '#f0c8a0'); line(g, [42.6, 28.4, 42.8, 30.6], '#c89870', 0.5);
  if (S.wa) { line(g, [34, 4.4, 32, 9, 35, 12, 33, 17], ink, 0.8); flat(g, [23, 29, 27, 28.6, 27.4, 31, 23.4, 31.4], '#f0c8a0'); flat(g, [37, 6, 42, 8, 41, 10, 36, 8], '#f0c8a0'); }
}, function (g, S) { if (S.wa) cape(g, white); }, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, '#3a4a44'); line(g, [-2.2, -7, -2.2, -2], ink, 0.5); line(g, [0.4, -7.4, 0.4, -2], ink, 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -10, -9, -13], cream, 0.9); line(g, [0, -11, 0, -15], cream, 0.9); line(g, [6, -10, 9, -13], cream, 0.9); }
}, function (g, S) { chest(g, '#3a4a44'); face(g, [22, 38, 42, 38, 40, 41, 24, 41], '#26302c'); line(g, [22, 45, 42, 45], '#e8862a', 1); });

// 5. 이이다 텐야: 반듯한 검은 머리와 네모난 안경, 흰 갑옷 옷, 칼처럼 세운 손바닥. 각성하면 파란 눈 칸의 흰 투구를 쓰고 등의 배기통에 불이 남는다
hero('iida', ['#1e2230', '#e8ecf0', '#b8c4d0', '#3f6fd0'], function (g, S) {
  if (S.wa) {
    face(g, [15, 30, 15, 12, 22, 5, 31, 4, 40, 5, 47, 12, 47, 31, 43, 34, 20, 34], '#e8ecf0');
    face(g, [24, 20.6, 45, 20.6, 45, 26.6, 24, 26.6], blue); line(g, [26, 22.6, 43, 22.6], sky, 0.8); line(g, [31, 4.4, 31, 19], '#b8c4d0', 1.2);
    return;
  }
  face(g, [16, 20, 16, 10, 22, 5.6, 31, 4.6, 40, 5.6, 46, 10, 46, 17, 36, 12, 34, 14.6, 30, 12.6, 22, 14], '#1e2230');
  g.fillStyle = 'rgba(191,228,255,.55)'; g.fillRect(26.6, 21.4, 7.4, 5.6); g.fillRect(35.4, 21.4, 7.4, 5.6); g.lineWidth = 1.4; g.strokeStyle = '#2a2a38'; g.strokeRect(26.6, 21.4, 7.4, 5.6); g.strokeRect(35.4, 21.4, 7.4, 5.6);
  line(g, [34, 23.4, 35.4, 23.4], '#3a3a48', 0.8); line(g, [17, 22.6, 26.6, 23], '#3a3a48', 0.8);
  line(g, [27.6, 22.6, 30, 22.6], white, 0.6); line(g, [36.4, 22.6, 38.8, 22.6], white, 0.6);
}, function (g, S) {
  for (var i = 0; i < 2; i++) { face(g, [17 - i * 3, 44 - i * 2, 21 - i * 3, 44 - i * 2, 20 - i * 3, 50 - i * 2, 16 - i * 3, 50 - i * 2], '#8a8a94'); if (S.wa || S.pose === 'atk') face(g, [16.4 - i * 3, 50 - i * 2, 20.6 - i * 3, 50 - i * 2, 18.5 - i * 3, 55 - i * 2], sky); }
}, function (g, S) {
  g.translate(0, -6); face(g, [-3.6, 2, 3.6, 2, 3.4, -14, 1.4, -17, -1.4, -17, -3.4, -14], skin); face(g, [-3.8, 2, 3.8, 2, 3.8, 5, -3.8, 5], '#e8ecf0'); line(g, [-1.2, -12, -1.2, -16], '#c89870', 0.5); line(g, [1.2, -12, 1.2, -16], '#c89870', 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -14, -6, -4], cream, 0.9); line(g, [6, -14, 6, -4], cream, 0.9); }
}, function (g) { chest(g, '#e8ecf0'); line(g, [32, 38, 32, 47], '#3f6fd0', 1.2); line(g, [22, 42, 42, 42], '#3f6fd0', 0.9); face(g, [22, 38, 26, 38, 26, 41, 22, 41], '#b8c4d0'); face(g, [38, 38, 42, 38, 42, 41, 38, 41], '#b8c4d0'); });

// 6. 퀵실버: 은빛 머리, 이마에 올린 고글, 귀를 덮는 헤드폰, 손에 든 작은 음악 상자. 각성하면 몸 뒤로 은빛 잔상이 남는다
hero('quicksilver', ['#d8dce4', '#8a8a94', '#5a5a66', '#3a3a48'], function (g, S) {
  face(g, [14, 26, 14, 12, 20, 6, 27, 3, 33, 5, 39, 2.6, 44, 7, 48, 13, 47, 20, 42, 15, 36, 17, 30, 14, 23, 16, 19, 22, 18, 28], '#d8dce4');
  line(g, [22, 7, 30, 10], '#a8acb8', 0.7); line(g, [34, 6, 42, 10], '#a8acb8', 0.7);
  face(g, [21, 13, 45, 13, 45, 17, 21, 17], '#3a3a48'); oval(g, 30, 15, 3.4, 2.6, '#c8c8cc'); oval(g, 39.4, 15, 3.4, 2.6, '#c8c8cc'); dot(g, 29, 14.4, 0.8, white); dot(g, 38.4, 14.4, 0.8, white);
  curve(g, 15, 22, 17, 1, 34, 1.4, ink, 2.4); curve(g, 15, 22, 17, 1, 34, 1.4, '#5a5a66', 1.2); oval(g, 17, 24, 3.4, 4.4, '#3a3a48'); dot(g, 17, 24, 1.4, '#8a8a94');
}, function (g, S) {
  if (!S.wa) return;
  g.save(); g.globalAlpha = 0.35; face(g, [8, 46, 9, 32, 14, 24, 21, 22, 20, 46], '#bfe4ff'); g.globalAlpha = 0.2; face(g, [1, 46, 2, 33, 7, 26, 13, 24, 12, 46], '#bfe4ff'); g.restore();
}, function (g, S) {
  face(g, [-3.6, -1, 3.6, -1, 3.6, -9, -3.6, -9], '#5a5a66'); face(g, [-2.4, -7.4, 2.4, -7.4, 2.4, -4.6, -2.4, -4.6], '#c8c8cc'); dot(g, -1, -6, 0.6, ink); dot(g, 1, -6, 0.6, ink);
  curve(g, 3.6, -8, 8, -12, 6, -20, ink, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -6, -12, -6], '#bfe4ff', 1); line(g, [-7, -10, -11, -11], '#bfe4ff', 1); }
}, function (g) { chest(g, '#8a8a94'); face(g, [28, 38, 36, 38, 36, 47, 28, 47], '#3a3a48'); line(g, [28, 38, 28, 47], '#5a5a66', 0.7); line(g, [36, 38, 36, 47], '#5a5a66', 0.7); });

// 7. 대시: 위로 솟은 금빛 머리와 눈만 가린 검은 가면, 빨간 옷. 주먹 뒤로 바람 줄. 각성하면 머리가 뒤로 넘어가 굳고 등 뒤에 빠른 줄이 남는다
hero('dash', ['#e8b84a', '#c8322c', '#8a1c1c', '#22222c'], function (g, S) {
  var top = S.wa ? [16, 22, 12, 10, 6, 8, 16, 6, 10, 2, 22, 3, 30, 1, 38, 4, 45, 10, 46, 18, 40, 13, 31, 13, 22, 15]
    : [16, 22, 15, 10, 20, 6, 19, 1, 26, 5, 29, -1.6, 33, 4, 38, 0, 40, 6, 45, 9, 46, 18, 40, 13, 31, 13, 22, 15];
  face(g, top, '#e8b84a');
  face(g, [24, 20.6, 45, 20.6, 45, 26.6, 24, 26.6], '#22222c'); oval(g, 30.4, 23.6, 2.4, 2, white); oval(g, 39.2, 23.6, 2.4, 2, white); dot(g, 31, 23.8, 1, ink); dot(g, 39.8, 23.8, 1, ink);
  curve(g, 33, 31, 37, 33, 41, 30.6, ink, 0.7);
}, function (g, S) {
  if (!S.wa) return; for (var i = 0; i < 4; i++) line(g, [4, 26 + i * 5, 18, 26 + i * 5], i % 2 ? '#e8b84a' : '#c8322c', 1.2);
}, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, '#22222c'); line(g, [-2.2, -7, -2.2, -2], '#3a3a48', 0.5); line(g, [0.4, -7.4, 0.4, -2], '#3a3a48', 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -4, -12, -4], cream, 1); line(g, [-6, -8, -11, -9], cream, 1); line(g, [-6, 0, -11, 1], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [22, 45, 42, 45], '#22222c', 1.6); line(g, [22, 38.6, 42, 38.6], '#f2c84a', 0.8); });

// 8. 제시: 빨간 카우보이 모자와 등으로 늘어진 굵은 빨간 땋은 머리, 점박이 덧옷. 손을 흔들면 음표. 각성하면 모자 끈에 노란 별
hero('jessie', ['#c8322c', '#f4f0e8', '#d8d2c4', '#f2c84a'], function (g, S) {
  face(g, [16, 22, 16, 12, 22, 7, 31, 6, 40, 7, 46, 12, 46, 18, 40, 14, 31, 13.6, 22, 15], '#c8322c');
  face(g, [8, 13.6, 54, 13.6, 50, 10, 12, 10], '#b8282c'); face(g, [20, 10.6, 42, 10.6, 41, 2, 31, 4, 21, 2], '#c8322c'); line(g, [20.6, 9.6, 41.4, 9.6], S.wa ? '#f2c84a' : '#7a1c1c', 1.4);
  if (S.wa) star(g, 25, 9.6, 2, '#f2c84a');
}, function (g) {
  for (var i = 0; i < 6; i++) oval(g, 18 - i * 0.8 + (i % 2 ? 1 : -1), 22 + i * 4.2, 2.6, 2.4, '#c8322c', i % 2 ? 0.5 : -0.5);
  face(g, [13, 46, 17, 45, 17, 48, 13, 48], '#f2c84a');
}, function (g, S) {
  oval(g, 0, -4, 3.6, 3.6, skin); line(g, [-2.4, -6, -3.6, -11], skin, 1.6); line(g, [-0.6, -7, -0.8, -12.4], skin, 1.6); line(g, [1.2, -7, 2.2, -12], skin, 1.6);
  if (S.pose === 'atk' || S.wa) { note(g, -7, -14, '#f2c84a'); note(g, 6, -18, '#f2c84a'); }
}, function (g) {
  chest(g, '#f4f0e8'); face(g, [22, 38, 42, 38, 39, 42, 32, 40.6, 25, 42], '#f2c84a'); line(g, [22, 42, 25, 42], '#c8322c', 0.8); line(g, [39, 42, 42, 42], '#c8322c', 0.8);
  oval(g, 26, 45.4, 1.8, 1.3, brown); oval(g, 36, 44.6, 2, 1.4, brown); oval(g, 31, 46.4, 1.2, 0.9, brown);
});

// 9. 그리버스 장군: 노란 눈의 흰 뼈 가면, 쇠 몸, 등 뒤의 두 팔과 광선검. 각성하면 갈색 망토를 벗고 허리에 칼자루가 늘어난다
hero('grievous', ['#e8e4d8', '#5a5a68', '#3a3a48', '#3a2a2a'], function (g, S) {
  face(g, [15, 26, 15, 12, 21, 5, 31, 3, 41, 5, 47, 11, 48, 22, 46, 30, 40, 37, 34, 38, 28, 34, 20, 32], '#e8e4d8');
  face(g, [26, 19.6, 34, 21, 33.4, 27, 27, 26], '#2a2228'); face(g, [36, 21, 44, 19.6, 43, 26, 37, 27], '#2a2228');
  dot(g, 30.6, 23.6, 1.3, '#f2c84a'); dot(g, 39.6, 23.6, 1.3, '#f2c84a');
  line(g, [31, 6, 31, 18], '#b8b4a8', 0.8); line(g, [34, 30, 34, 36], '#8a8478', 0.6); line(g, [37, 30, 37, 35.6], '#8a8478', 0.6); line(g, [40, 30, 40, 34.6], '#8a8478', 0.6);
  line(g, [18, 22, 24, 30], '#b8b4a8', 0.7);
}, function (g, S) {
  if (!S.wa) face(g, [23, 21, 10, 26, 7, 47, 22, 47], '#3a2a2a');
  line(g, [22, 40, 12, 34, 6, 24], ink, 2.6); line(g, [22, 40, 12, 34, 6, 24], '#8a8a94', 1.3);
  line(g, [6, 24, 2, 12], ink, 2.6); line(g, [6, 24, 2, 12], '#7ac8f8', 1.4);
  line(g, [22, 43, 10, 42, 4, 36], ink, 2.6); line(g, [22, 43, 10, 42, 4, 36], '#8a8a94', 1.3);
  line(g, [4, 36, -2, 28], ink, 2.6); line(g, [4, 36, -2, 28], '#7ae08a', 1.4);
}, function (g, S) {
  line(g, [0, 4, 0, -2], ink, 3); line(g, [0, 4, 0, -2], '#b8bcc4', 1.6);
  line(g, [0, -2, 0, -26], '#7ac8f8', 3.2); line(g, [0, -2, 0, -26], '#e8f8ff', 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -26, -6, -29], cream, 0.9); line(g, [4, -26, 6, -29], cream, 0.9); }
}, function (g, S) {
  chest(g, '#5a5a68'); face(g, [24, 38, 31, 38, 30, 44, 24, 43], '#e8e4d8'); face(g, [33, 38, 40, 38, 40, 43, 34, 44], '#e8e4d8');
  if (S.wa) { line(g, [32, 41, 32, 44], '#c83a2c', 1.2); for (var i = 0; i < 4; i++) line(g, [24 + i * 4.4, 45.4, 24 + i * 4.4, 47.4], '#b8bcc4', 1.4); }
  else line(g, [22, 45.4, 42, 45.4], '#3a3a48', 1.6);
});

// 10. 하타케 카카시: 옆으로 뻗친 흰 머리, 한쪽 눈을 가린 비스듬한 이마 보호대(무늬 없음), 코까지 올린 검은 마스크, 초록 조끼, 작은 주황색 책. 각성하면 보호대를 올려 붉은 눈이 보인다
hero('kakashi', ['#e4e6ea', '#4a6a3a', '#2a3448', '#2a3448'], function (g, S) {
  face(g, [16, 24, 13, 14, 8, 4, 18, 8, 17, 0, 26, 5, 30, -2.6, 35, 4, 42, 0, 43, 7, 48, 8, 46, 18, 40, 15, 31, 15, 22, 17], '#e4e6ea');
  face(g, [24, 27, 46, 27, 46, 32, 42, 36.6, 34, 38, 26, 34], '#2a3448'); line(g, [38, 27.6, 43, 30], '#3a4458', 0.6);
  if (S.wa) {
    face(g, [17, 14, 45, 12, 45, 16.4, 17, 18], '#2a3448'); face(g, [24, 13.2, 38, 12.6, 38, 16.2, 24, 16.8], '#b8bcc4');
    dot(g, 30.4, 24.2, 1.7, '#e04a4a'); dot(g, 30.4, 24.2, 0.7, ink); line(g, [29, 19.6, 30.6, 27], '#c89870', 0.5);
  } else {
    face(g, [16, 15, 46, 14, 45, 18, 34, 25.6, 26, 27, 17, 20], '#2a3448'); face(g, [22, 15.4, 36, 15, 36, 20.6, 28, 25, 22, 21], '#b8bcc4');
    line(g, [24, 17, 33, 16.8], '#8a8e9a', 0.5);
  }
}, function (g, S) { if (S.wa) cape(g, white); }, function (g, S) {
  face(g, [-4, -2, 4, -2, 4, -10, -4, -10], orange); line(g, [0, -2, 0, -10], '#a85a1c', 0.7); oval(g, 0, 0, 3, 3, '#2a3448');
  if (S.pose === 'atk' || S.wa) { var c = S.wa ? '#b48cff' : '#cfeaff'; line(g, [-2, -12, 2, -16, -1, -18, 3, -22], c, 1.1); line(g, [2, -12, 6, -14], c, 0.8); }
}, function (g) {
  chest(g, '#4a6a3a'); face(g, [24, 41, 29, 41, 29, 45, 24, 45], '#3a5a2c'); face(g, [35, 41, 40, 41, 40, 45, 35, 45], '#3a5a2c');
  face(g, [22, 38, 42, 38, 40, 40, 24, 40], '#2a3448');
});
// ── 탈것 (art3.js 의 DS.WI_MOUNT) ──
//   말 셋은 공용 말 그림(DS.artBeasts.horse)에 빛깔만 제 것으로. 나머지는 새로 그렸다. 걸음(H.step 1 · 2)과 몸짓(H.pose atk · hit)을 따른다.
//   기병의 이동 칸수, 빠르기, 셈은 그대로다: 그림만 바꾼다.
var M = DS.WI_MOUNT, BE = DS.artBeasts, part = T.part, blob = T.blob, RRp = T.RR, E2 = T.E;
if (M && BE) {
  var mix2 = function (H, o) { var r = {}, k; for (k in H) r[k] = H[k]; for (k in o) r[k] = o[k]; return r; };
  var steed = function (o) { return { draw: function (g, H) { var h = mix2(H, o); BE.horse(g, h, true); BE.horse(g, h); } }; };
  var sway = function (H) { return H.pose === 'atk' ? 1.4 : H.pose === 'hit' ? -1.2 : 0; };
  var wheel = function (g, x, y, r, st, rim, hub) {
    g.lineWidth = 2.4; g.strokeStyle = ink; g.beginPath(); E2(g, x, y, r, r); g.stroke();
    g.lineWidth = 1.2; g.strokeStyle = rim; g.beginPath(); E2(g, x, y, r, r); g.stroke();
    for (var i = 0; i < 3; i++) { var a = (i / 3 + st * 0.11) * Math.PI; line(g, [x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r], hub, 0.45); }
    dot(g, x, y, 1.1, hub);
  };
  // 발밑의 줄: 제 발로 달리는 셋. 걸을 때(step) 줄이 길어진다
  var trail = function (cA, cB, flame) { return { none: true, under: function (g, H) {
    var k = H.step ? 1 : 0.55, at = H.pose === 'atk' ? 1.3 : 1;
    line(g, [28 - 24 * k * at, 61.4, 30, 61.4], ink, 2.6); line(g, [28 - 24 * k * at, 61.4, 30, 61.4], cA, 1.5);
    line(g, [16 - 12 * k * at, 63.2, 22, 63.2], ink, 2); line(g, [16 - 12 * k * at, 63.2, 22, 63.2], cB, 1);
    line(g, [12 - 9 * k * at, 57, 15, 57], cB, 0.9);
    if (flame) { var f = H.step === 1 ? 1.4 : 1; part(g, function (g) { g.moveTo(26, 53); g.lineTo(26 - 5 * f * at, 54.4); g.lineTo(26, 55.8); g.closePath(); }, flame, { sd: 0, hl: 0.4, ln: 0.3 }); part(g, function (g) { g.moveTo(34, 53); g.lineTo(34 - 4 * f * at, 54.4); g.lineTo(34, 55.8); g.closePath(); }, flame, { sd: 0, hl: 0.4, ln: 0.3 }); }
  } }; };
  M.eomer = steed({ c: '#8a5a30', mane: '#3a2418', cloth: '#3f6a3a', trim: '#d8b450', helm: null, horn: null, wings: null });
  M.drogo = steed({ c: '#2e2630', mane: '#151018', cloth: null, trim: '#d9b25c', helm: null, horn: null, wings: null });
  M.valkyrie = { draw: function (g, H, S) { var h = mix2(H, { c: '#f2f0ea', mane: '#d8e0ec', wings: S.wa ? '#e4f2ff' : '#f4f6fa', cloth: S.wa ? '#3a3a48' : null, trim: '#8fd0ff', helm: null, horn: null }); BE.horse(g, h, true); h.wings = null; BE.horse(g, h); } };
  // 제시: 갈색 장난감 말. 꿰맨 줄과 빨간 안장(각성)
  M.jessie = { draw: function (g, H, S) {
    var h = mix2(H, { c: '#b8844a', mane: '#3a2418', cloth: null, helm: null, horn: null, wings: null }); BE.horse(g, h, true); BE.horse(g, h);
    curve(g, 18, 47, 30, 49.6, 44, 46, '#7a5030', 0.5); line(g, [47.6, 27, 52, 25], '#7a5030', 0.5);
    if (S.wa) part(g, function (g) { RRp(g, 24, 38, 13, 5, 2); }, '#c8322c', { sd: 0.8, hl: 0.5 });
  } };
  // 무면 라이더: 짐받이 달린 자전거. 걸으면 페달이 돈다
  M.mumen = { at: [27.4, 43.6, 0.8], draw: function (g, H) {
    var st = H.step || 0, b = sway(H);
    wheel(g, 18, 54, 7, st, '#3a3a48', '#c8c8cc'); wheel(g, 45 + b, 54, 7, st, '#3a3a48', '#c8c8cc');
    line(g, [18, 54, 28, 44, 41 + b, 44, 45 + b, 54], ink, 2.6); line(g, [18, 54, 28, 44, 41 + b, 44, 45 + b, 54], '#c8c8cc', 1.3);
    line(g, [28, 44, 31, 54, 41 + b, 44], ink, 2.2); line(g, [28, 44, 31, 54, 41 + b, 44], '#c8c8cc', 1);
    line(g, [41 + b, 44, 43 + b, 37, 47 + b, 36], ink, 2); line(g, [41 + b, 44, 43 + b, 37, 47 + b, 36], '#8a8a94', 0.9);
    line(g, [14, 45, 26, 45], ink, 1.8); line(g, [14, 45, 26, 45], '#8a8a94', 0.8); line(g, [14, 45, 18, 54], '#8a8a94', 0.6);
    part(g, function (g) { RRp(g, 25, 42.4, 6, 2.2, 1); }, '#3a3a48', { sd: 0.4, hl: 0.4 });
    var a = st * 2.1; line(g, [31 - Math.cos(a) * 3, 54 - Math.sin(a) * 3, 31 + Math.cos(a) * 3, 54 + Math.sin(a) * 3], ink, 1.2); dot(g, 47.4 + b, 36, 1.1, '#f2c84a');
  } };
  // 카카시: 큰 닌자견. 짧은 다리, 처진 볼, 등에 무늬 없는 남색 조끼
  M.kakashi = { at: [27.6, 46.4, 0.8], draw: function (g, H) {
    var st = H.step || 0, c = '#8a6a4a', d = '#6a4e34', hy = H.pose === 'atk' ? 1.4 : H.pose === 'hit' ? -1.6 : 0;
    [[20, st === 1], [40, st === 2]].forEach(function (L) { part(g, function (g) { RRp(g, L[0] - 2.6, 50, 5.2, 10 - (L[1] ? 2 : 0), 2); }, d, { sd: 0.8 }); });
    part(g, function (g) { g.moveTo(16, 47); g.quadraticCurveTo(9, 44, 10, 39); g.quadraticCurveTo(13, 43, 17, 44); g.closePath(); }, c, { sd: 0.8 });
    part(g, function (g) { blob(g, [15, 47, 18, 41, 30, 40, 42, 41, 47, 46, 45, 54, 30, 55, 18, 54]); }, c, { sd: 3 });
    part(g, function (g) { blob(g, [20, 42, 30, 40.6, 40, 42, 41, 48, 30, 49, 20, 48]); }, '#2a3448', { sd: 1.6 });
    [[25, st === 2], [44, st === 1]].forEach(function (L) { part(g, function (g) { RRp(g, L[0] - 2.8, 50, 5.6, 11 - (L[1] ? 2 : 0), 2); }, c, { sd: 0.8 }); });
    part(g, function (g) { blob(g, [42, 38 + hy, 47, 32 + hy, 54, 32 + hy, 58, 38 + hy, 57, 45 + hy, 50, 47 + hy, 44, 45 + hy]); }, c, { sd: 2, hl: 0.6 });
    part(g, function (g) { blob(g, [50, 41 + hy, 58, 40 + hy, 59, 45 + hy, 54, 47 + hy]); }, '#d8b890', { sd: 0.8 });
    part(g, function (g) { g.moveTo(45, 34 + hy); g.lineTo(42, 41 + hy); g.lineTo(47, 37 + hy); g.closePath(); }, d, { sd: 0.6 });
    dot(g, 58.4, 41.4 + hy, 1, ink); dot(g, 52.4, 37 + hy, 1, ink); line(g, [51, 35.6 + hy, 54, 35 + hy], d, 0.6);
    part(g, function (g) { RRp(g, 44, 44 + hy, 10, 2.4, 1); }, '#2a3448', { sd: 0.4, hl: 0.3 });
  } };
  // 그리버스: 바퀴 하나짜리 탈것. 큰 바퀴 위에 쇠 껍데기, 앞으로 뻗은 손잡이
  M.grievous = { at: [28.4, 42.4, 0.8], draw: function (g, H) {
    var st = H.step || 0, b = sway(H);
    part(g, function (g) { E2(g, 27, 51, 10, 10); }, '#2a2830', { sd: 1.4, hl: 0.3 });
    g.lineWidth = 1.6; g.strokeStyle = '#8a8a94'; g.beginPath(); E2(g, 27, 51, 8.4, 8.4); g.stroke();
    for (var i = 0; i < 4; i++) { var a = (i / 4 + st * 0.08) * Math.PI; line(g, [27 - Math.cos(a) * 8, 51 - Math.sin(a) * 8, 27 + Math.cos(a) * 8, 51 + Math.sin(a) * 8], '#5a5a68', 0.7); }
    part(g, function (g) { blob(g, [14, 45, 20, 40, 34, 39, 48 + b, 41, 53 + b, 45, 44, 48, 30, 47, 18, 49]); }, '#8a8e98', { sd: 2.4, gl: function (g) { E2(g, 30, 41, 5, 1, 0); } });
    line(g, [20, 44, 46 + b, 44], '#5a5a68', 0.8); dot(g, 51 + b, 44.6, 1.2, '#f2c84a');
    line(g, [40 + b, 41, 45 + b, 35], ink, 2); line(g, [40 + b, 41, 45 + b, 35], '#5a5a68', 1);
  } };
  M.iida = trail('#7ac8f8', '#c8ecff', '#7ac8f8');
  M.quicksilver = trail('#d8dce4', '#bfe4ff', null);
  M.dash = trail('#c8322c', '#f2c84a', null);
}
})();
