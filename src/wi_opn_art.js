// 만화책에서 온 서른 명(wi_opn.js)의 머리와 손. 둠스데이 묶음(wi_doom_art.js)과 같은 붓으로, 한 사람에 하나씩 가장 눈에 띄는 것을 크게 그린다.
//   각성한 모습(S.wa)은 그 사람의 다음 모습으로 달라진다(금빛 머리, 풀린 무늬, 붉은 눈 같은 것).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_OPN_IDS) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function spiky(g, c) { face(g, [15, 22, 11, 10, 18, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 44, 11, 51, 9, 47, 22, 41, 15, 31, 14, 21, 15], c); }
function locks(g, c) { face(g, [16, 20, 14, 32, 18.4, 32, 21, 20], c); face(g, [44, 18, 47, 31, 44, 32, 42, 20], c); }
// 머리 뒤쪽까지 덮는 조각. 각성해 머리빛이 바뀔 때 본래 머리빛이 비치지 않게 한다
function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
function hero(id, hat, back, hand, front) {
  var key = 'par' + id;
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}
// ── 보병 ──
// 미호크: 깃 달린 넓은 검은 모자, 매 같은 노란 눈, 작은 수염, 십자 날의 검은 큰 칼
hero('mihawk', function (g, S) {
  hair(g, black); face(g, [9, 13.6, 53, 13.6, 49, 9.6, 13, 9.6], '#2a2030'); face(g, [20, 10, 42, 10, 40, 3, 22, 3], '#2a2030');
  curve(g, 40, 5, 47, 1.6, 53, 6, S.wa ? cream : white, 1.8);
  eyes(g, yellow); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink);
  face(g, [35, 33.4, 41, 33.4, 38, 37.6], black); line(g, [25, 26, 27, 31], black, 1);
}, function (g) { cape(g, '#2a2030'); }, function (g, S) {
  blade(g, '#2a2a34', 34, 3); line(g, [1.2, 0, 1.2, -33], S.wa ? '#7ac45a' : steel, 0.8);
  line(g, [-7, -3, 7, -3], ink, 3.2); line(g, [-7, -3, 7, -3], gold, 1.8); dot(g, 0, -3, 1.3, sky);
  if (S.pose === 'atk' || S.wa) curve(g, -9, -30, 0, -40, 9, -30, '#7ac45a', 1.2);
}, function (g) { chest(g, '#4a2a3a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], skin); line(g, [32, 39.6, 32, 45], gold, 1); line(g, [30.2, 41.4, 33.8, 41.4], gold, 1); });
// 트랭크스: 가운데 가르마의 연보라 머리, 등에 멘 칼. 각성하면 금빛으로 곤두선다
hero('trunks', function (g, S) {
  if (S.wa) { nape(g, yellow); hair(g, yellow); spiky(g, yellow); return; }
  hair(g, '#b9a3e0'); face(g, [16, 20, 15, 27, 19, 27, 21, 20], '#b9a3e0'); line(g, [31, 6, 32, 13.4], '#7a68a8', 0.7);
}, function (g) {
  line(g, [22, 42, 10, 12], ink, 3); line(g, [22, 42, 10, 12], '#a8703c', 1.6); line(g, [8.4, 16, 14.4, 13.6], gold, 2);
}, function (g, S) {
  blade(g, silver, 26, 2); line(g, [-4.4, -2, 4.4, -2], ink, 2.8); line(g, [-4.4, -2, 4.4, -2], gold, 1.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -22, -9, -27], cream, 1); line(g, [6, -22, 9, -27], cream, 1); }
}, function (g) { chest(g, '#3f4fa8'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], black); line(g, [22, 45.4, 42, 45.4], '#e8862a', 1.4); });
// 힘멜: 옆으로 흘린 하늘빛 머리, 눈 밑의 점, 흰 망토와 금빛 손잡이 칼. 각성하면 푸른 꽃이 핀다
hero('himmel', function (g, S) {
  hair(g, '#7ab8e8'); face(g, [16, 20, 15, 30, 19, 30, 21, 20], '#7ab8e8'); face(g, [24, 13, 28, 21, 33, 13.4], '#7ab8e8');
  dot(g, 41.6, 27.6, 0.55, ink);
  if (S.wa) { dot(g, 13, 8, 1.5, sky); dot(g, 13, 8, 0.6, white); dot(g, 50, 6, 1.5, sky); dot(g, 50, 6, 0.6, white); dot(g, 8, 17, 1.2, sky); }
}, function (g) { cape(g, white); line(g, [10, 27, 7, 46], blue, 1.2); }, function (g, S) {
  blade(g, silver, 26, 2.2); face(g, [-6, -1, 0, -4.6, 6, -1, 0, 1], gold); dot(g, 0, -1.6, 1.2, blue);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, -24, 1.3, sky); dot(g, 5, -27, 1.3, sky); dot(g, 0, -30, 0.8, white); }
}, function (g) { chest(g, white); line(g, [22, 38.6, 32, 44, 42, 38.6], blue, 1.5); dot(g, 32, 44.4, 1.5, gold); });
// ── 기병 ──
// 미나토: 뾰족한 노란 머리와 긴 옆머리, 이마의 쇠 띠, 불꽃 무늬 흰 겉옷, 세 갈래 칼
hero('minato', function (g, S) {
  spiky(g, '#f2d25c'); locks(g, '#f2d25c');
  face(g, [20, 13.6, 43, 13.6, 43, 17, 20, 17], '#2f4fa8'); face(g, [26, 13.8, 38, 13.8, 38, 16.8, 26, 16.8], silver); line(g, [30, 15.3, 34, 15.3], steel, 0.7);
  if (S.wa) { line(g, [8, 6, 3, 2], yellow, 1.2); line(g, [54, 6, 59, 2], yellow, 1.2); line(g, [6, 16, 1, 16], yellow, 1); }
}, function (g) {
  cape(g, white); face(g, [6, 47, 8, 41, 11, 45.6, 13.4, 40, 16, 45.6, 19, 41, 22, 47], red);
}, function (g, S) {
  line(g, [0, 5, 0, -15], ink, 2.6); line(g, [0, 5, 0, -15], silver, 1.2);
  line(g, [-4, -5, 4, -5], ink, 2.2); line(g, [-4, -5, -4, -11], ink, 2.2); line(g, [4, -5, 4, -11], ink, 2.2);
  line(g, [-4, -5, 4, -5], silver, 1); line(g, [-4, -5, -4, -11], silver, 1); line(g, [4, -5, 4, -11], silver, 1);
  face(g, [-1.6, 0.6, 1.6, 0.6, 1.6, 5, -1.6, 5], cream);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -14, -12, -18], yellow, 1); line(g, [8, -14, 12, -18], yellow, 1); }
}, function (g) { chest(g, '#4f7a4a'); line(g, [27, 38, 27, 47], '#2f4a2f', 0.8); line(g, [37, 38, 37, 47], '#2f4a2f', 0.8); face(g, [28, 38, 36, 38, 32, 42], '#2f4fa8'); });
// 마이트 가이: 반들거리는 바가지 머리, 굵은 눈썹, 반짝이는 이, 치켜든 엄지. 각성하면 붉은 김이 오른다
hero('maitogai', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43, 16, 31, 15, 19, 17], black); curve(g, 22, 9.6, 28, 6.4, 36, 8.4, white, 1);
  line(g, [27.4, 20.4, 33, 20.8], black, 1.9); line(g, [36.4, 20.8, 42, 20.4], black, 1.9);
  face(g, [33, 30.6, 41, 30.6, 40, 33, 34, 33], white); dot(g, 42.6, 30, 1.1, cream);
  if (S.wa) { curve(g, 12, 12, 7, 5, 12, -1, red, 1.4); curve(g, 50, 12, 55, 5, 50, -1, red, 1.4); curve(g, 8, 24, 3, 18, 6, 11, '#ff7a5a', 1); }
}, null, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, skin); line(g, [-0.6, -7, -0.6, -13], ink, 3); line(g, [-0.6, -7, -0.6, -13], skin, 1.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -14, -8, -17], cream, 0.9); line(g, [4, -14, 7, -17], cream, 0.9); line(g, [-0.6, -16, -0.6, -19], cream, 0.9); }
}, function (g) {
  chest(g, '#3f8a4a'); face(g, [24, 38, 40, 38, 40, 44.6, 24, 44.6], '#5a7a4a'); line(g, [29, 39, 29, 44], '#2f4a2f', 0.7); line(g, [35, 39, 35, 44], '#2f4a2f', 0.7);
  line(g, [22, 45.8, 42, 45.8], red, 1.6); dot(g, 32, 45.8, 1.3, silver);
});
// 버기: 크고 빨간 코, 양옆으로 묶은 파란 머리, 해골 달린 주황 모자, 손가락 사이의 칼. 각성하면 손이 떨어져 난다
hero('buggy', function (g, S) {
  hair(g, '#3f8fd8'); face(g, [15, 17, 7, 20, 9, 30, 16, 27], '#3f8fd8'); face(g, [46, 16, 54, 19, 52, 28, 46, 25], '#3f8fd8');
  face(g, [14, 12.4, 48, 12.4, 44, 4, 18, 4], orange); dot(g, 31, 8.4, 2.2, white); dot(g, 30.2, 8, 0.5, ink); dot(g, 31.8, 8, 0.5, ink);
  line(g, [27.6, 19.6, 33, 21.4], '#3f6fd0', 0.9); line(g, [27.6, 21.4, 33, 19.6], '#3f6fd0', 0.9);
  dot(g, 36, 28.4, 3, red); dot(g, 35.2, 27.4, 0.8, '#ff9a8a');
  if (S.wa) { dot(g, 55, 8, 1, cream); dot(g, 6, 9, 1, cream); }
}, null, function (g, S) {
  var up = S.wa ? -7 : 0;
  if (S.wa) { dot(g, 0, 1, 0.9, cream); dot(g, 0, -2, 0.9, cream); }
  oval(g, 0, -4 + up, 3.6, 3.6, white);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7 + up, i * 5, -17 + up], ink, 2); line(g, [i * 2, -7 + up, i * 5, -17 + up], silver, 1); }
}, function (g) { chest(g, white); line(g, [25, 38, 25, 47], red, 1.8); line(g, [29.6, 38, 29.6, 47], red, 1.8); line(g, [34.4, 38, 34.4, 47], red, 1.8); line(g, [39, 38, 39, 47], red, 1.8); });
// ── 비병 ──
// 베지터: 불꽃처럼 솟은 검은 머리와 깊은 이마 선, 흰 갑옷, 손바닥의 빛덩이. 각성하면 금빛
hero('vegeta', function (g, S) {
  if (S.wa) nape(g, yellow);
  face(g, [16, 20, 15, 8, 19, 10, 20, 1.6, 25, 6, 28, 1, 31, 5, 34, 1, 37, 6, 42, 1.6, 43, 10, 47, 8, 46, 20, 41, 14.6, 36, 13, 32, 17.6, 28, 13, 21, 14.6], S.wa ? yellow : black);
  line(g, [27.6, 21.2, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42, 21.2], ink, 1.1);
}, null, function (g, S) {
  dot(g, 0, -11, S.pose === 'atk' || S.wa ? 6 : 4.4, '#8fd0ff66'); dot(g, 0, -11, 2.8, S.wa ? cream : sky); dot(g, 0, -11, 1.2, white);
  oval(g, 0, -3, 3.4, 3, white);
}, function (g) { chest(g, white); face(g, [27, 41, 37, 41, 36, 47, 28, 47], '#e8c64a'); face(g, [22, 38, 25.6, 38, 25.6, 47, 22, 47], '#2f4fa8'); face(g, [42, 38, 38.4, 38, 38.4, 47, 42, 47], '#2f4fa8'); });
// 프리저: 매끈한 흰 머리에 보랏빛 정수리, 붉은 눈, 손가락 끝의 빛, 긴 꼬리. 각성하면 온몸이 금빛
hero('frieza', function (g, S) {
  var body = S.wa ? '#f2c84a' : white;
  oval(g, 31, 20, 15.2, 14.4, body); oval(g, 31, 10, 9.4, 6, S.wa ? '#8a5ac8' : purple);
  face(g, [25.6, 22.4, 31.4, 24.2, 30.6, 26.8, 26, 26.2], red); face(g, [36, 24.2, 42.4, 22.4, 42, 26.2, 36.6, 26.8], red);
  dot(g, 29, 24.8, 0.6, ink); dot(g, 39, 24.8, 0.6, ink);
  curve(g, 33, 31.4, 36.6, 32.6, 40, 31.2, purple, 0.9); line(g, [21, 25, 23, 30], purple, 0.8); line(g, [45, 24, 44.4, 29], purple, 0.8);
}, function (g, S) { curve(g, 21, 45, 6, 46, 5, 29, ink, 4.4); curve(g, 21, 45, 6, 46, 5, 29, S.wa ? '#f2c84a' : white, 2.8); }, function (g, S) {
  oval(g, 0, -3, 3, 3, S.wa ? '#f2c84a' : white); line(g, [0, -5, 0, -11], ink, 2.2); line(g, [0, -5, 0, -11], S.wa ? '#f2c84a' : white, 1.1);
  dot(g, 0, -13, S.pose === 'atk' || S.wa ? 3.6 : 2.4, '#ff7ab877'); dot(g, 0, -13, 1.3, '#ffd0e8');
  if (S.pose === 'atk' || S.wa) line(g, [0, -13, 9, -24], '#ff7ab8', 1.1);
}, function (g, S) { chest(g, S.wa ? '#f2c84a' : white); oval(g, 32, 42.4, 4.6, 3.4, S.wa ? '#8a5ac8' : purple); });
// 오차코: 양옆이 길게 내려온 밤빛 단발, 발그레한 볼, 분홍 손끝, 떠 있는 돌. 각성하면 돌이 늘어난다
hero('ochako', function (g) {
  hair(g, '#8a5a34'); locks(g, '#8a5a34');
  dot(g, 26.4, 28.6, 1.9, '#ff9db8bb'); dot(g, 42.6, 28.6, 1.9, '#ff9db8bb');
}, null, function (g, S) {
  oval(g, 0, -4, 3.6, 3.8, skin); dot(g, -2.4, -7.4, 0.8, pink); dot(g, -0.8, -8.2, 0.8, pink); dot(g, 0.9, -8.2, 0.8, pink); dot(g, 2.5, -7.4, 0.8, pink);
  face(g, [-5, -15, -1, -19, 4, -17, 5, -13, 0, -11], grey); line(g, [-2, -16, 1, -14], '#6a6a74', 0.6);
  if (S.pose === 'atk' || S.wa) { face(g, [5, -24, 9, -26, 11, -22, 7, -20], grey); face(g, [-10, -24, -6, -27, -4, -23, -8, -21], grey); dot(g, 1, -23, 0.8, cream); }
}, function (g) { chest(g, black); face(g, [27, 38, 37, 38, 35.4, 47, 28.6, 47], '#f4a8bc'); dot(g, 24.6, 40.4, 1.3, '#f4a8bc'); dot(g, 39.4, 40.4, 1.3, '#f4a8bc'); });
// ── 해병 ──
// 징베: 푸른 살갗, 위로 솟은 송곳니 둘, 굵은 노란 눈썹, 검은 상투, 손바닥의 물방울
hero('jinbe', function (g, S) {
  dot(g, 31, 3, 3.4, black); face(g, [18, 14, 20, 7, 31, 4.4, 42, 7, 45, 13, 31, 10], black);
  oval(g, 31, 21.4, 14.6, 13.4, '#5a9ad8');
  dot(g, 30.4, 24.4, 1.7, white); dot(g, 30.7, 24.4, 0.8, ink); dot(g, 39, 24.4, 1.7, white); dot(g, 39.3, 24.4, 0.8, ink);
  line(g, [27, 20.6, 33, 22], '#f2e6b0', 1.8); line(g, [36.6, 22, 42.4, 20.6], '#f2e6b0', 1.8);
  face(g, [31.6, 31.6, 33, 26.6, 34.6, 31.6], white); face(g, [39.4, 31.6, 41, 26.6, 42.6, 31.6], white); line(g, [31, 31.8, 43, 31.8], ink, 0.7);
  if (S.wa) { curve(g, 10, 14, 6, 6, 13, 2, sky, 1.3); curve(g, 52, 14, 56, 6, 49, 2, sky, 1.3); }
}, null, function (g, S) {
  oval(g, 0, -4, 4, 4.2, '#5a9ad8'); line(g, [-2, -7.4, -2, -3.4], ink, 0.6); line(g, [0.4, -7.8, 0.4, -3.4], ink, 0.6);
  face(g, [0, -18, 3.4, -12.6, 0, -9.6, -3.4, -12.6], sky); dot(g, -0.8, -12.4, 0.8, white);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -11, -10, -18, -4, -22, sky, 1.2); curve(g, 8, -11, 10, -18, 4, -22, sky, 1.2); }
}, function (g) { chest(g, '#c8a04a'); line(g, [26, 38, 32, 46], brown, 1.5); line(g, [38, 38, 32, 46], brown, 1.5); dot(g, 25, 44, 1.2, '#e8c64a'); dot(g, 39, 44, 1.2, '#e8c64a'); });
// 아카이누: 흰 해군 모자, 입에 문 엽궐련, 정의의 흰 외투, 끓는 돌주먹. 각성하면 용암이 흘러내린다
hero('akainu', function (g, S) {
  face(g, [16, 22, 17, 14, 21, 14, 21.6, 23], black);
  face(g, [18, 14, 44, 14, 43, 6, 19, 6], white); face(g, [18, 14, 46, 14, 50, 17, 18, 17], '#2f4fa8'); line(g, [22, 11.4, 41, 11.4], '#2f4fa8', 1.2);
  line(g, [27, 21, 33, 22.6], ink, 1.2); line(g, [36.6, 22.6, 42.6, 21], ink, 1.2);
  line(g, [39, 31.6, 46.4, 32.6], ink, 2.4); line(g, [39, 31.6, 46.4, 32.6], brown, 1.3); dot(g, 46.8, 32.6, 0.9, S.wa ? yellow : orange);
  if (S.wa) curve(g, 48, 30, 51, 26, 48, 22, grey, 0.8);
}, function (g) { cape(g, white); dot(g, 20, 24, 2.2, gold); line(g, [10, 27, 7, 46], '#2f4fa8', 1); }, function (g, S) {
  oval(g, 0, -6, 5.2, 5.6, '#3a1a14'); line(g, [-3, -9, 0, -5, 3, -8], orange, 1.2); line(g, [-2, -3, 1, -1.6], yellow, 0.9); dot(g, -1, -7, 0.8, yellow);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, 0.6, 1.2, orange); dot(g, 4, 2, 1, red); line(g, [-3, -1, -3.6, 2.4], orange, 1.3); line(g, [3, -1.4, 3.4, 1], red, 1.1); }
}, function (g) { chest(g, '#a8322c'); face(g, [28.6, 38, 35.4, 38, 32, 43], white); dot(g, 25.6, 41.4, 1.7, pink); dot(g, 25.6, 41.4, 0.7, red); line(g, [26.8, 42.8, 28, 44.6], leaf, 0.9); });
// 코비: 분홍 머리, 이마에 올려 쓴 둥근 안경과 파란 띠, 눈 위의 흉터, 불끈 쥔 주먹
hero('koby', function (g, S) {
  hair(g, '#f08ab0'); face(g, [18.6, 11, 44.4, 11, 45.4, 14.6, 17.8, 14.6], '#3f6fd0');
  dot(g, 27, 10, 2.7, ink); dot(g, 27, 10, 1.8, sky); dot(g, 35.4, 10, 2.7, ink); dot(g, 35.4, 10, 1.8, sky); line(g, [29.6, 10, 32.8, 10], ink, 0.8);
  line(g, [36.6, 18.6, 40.4, 21.4], '#b84a4a', 0.8); line(g, [40.4, 18.6, 36.6, 21.4], '#b84a4a', 0.8);
  if (S.wa) { line(g, [11, 9, 7, 6], sky, 1.1); line(g, [51, 9, 55, 6], sky, 1.1); }
}, function (g) { cape(g, white); line(g, [10, 27, 7, 46], '#2f4fa8', 1); }, function (g, S) {
  fist(g, skin, 1);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -8, -8, -15, -2, -17, sky, 1.2); curve(g, 7, -8, 8, -15, 2, -17, sky, 1.2); dot(g, 0, -14, 1, white); }
}, function (g) { chest(g, white); face(g, [26, 38, 38, 38, 32, 45.4], '#2f4fa8'); line(g, [22, 46.2, 42, 46.2], '#2f4fa8', 1.2); });
// ── 창병 ──
// 카이도: 위로 굽은 큰 뿔 둘, 길게 늘어진 검은 머리와 수염, 징 박힌 쇠몽둥이. 각성하면 번개가 감긴다
hero('kaido', function (g, S) {
  face(g, [14, 35, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 35, 44.4, 35, 45, 20, 40, 14, 31, 13, 22, 15, 19.6, 35], black);
  face(g, [19, 11, 9, 8.6, 5, 1.4, 11, 4, 15, 4, 23, 7], '#d8c08a'); face(g, [43, 7, 48, 4, 52, 4, 57, 1.4, 55, 9, 47, 11.6], '#d8c08a');
  line(g, [27, 21, 33, 22.6], ink, 1.2); line(g, [36.6, 22.6, 42.6, 21], ink, 1.2);
  line(g, [35.6, 30.6, 32.6, 37.6], black, 1.4); line(g, [39.6, 30.6, 43.4, 37.6], black, 1.4);
}, function (g) { cape(g, '#3a2a5a'); }, function (g, S) {
  line(g, [0, 9, 0, -29], ink, 6); line(g, [0, 9, 0, -29], '#4a4458', 4.2); line(g, [0, 9, 0, 2], brown, 2.6);
  for (var i = 0; i < 5; i++) { dot(g, i % 2 ? 1.8 : -1.8, -4 - i * 5.4, 1, silver); }
  if (S.pose === 'atk' || S.wa) line(g, [6, -30, 3.6, -23, 7.6, -22, 4.6, -14], yellow, 1.1);
}, function (g) { chest(g, purple); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#e8b890'); line(g, [22, 45.4, 42, 45.4], '#e8e0c8', 1.8); line(g, [30, 40, 34, 43], '#c85a4a', 0.8); });
// 사보: 물안경 얹은 검은 높은 모자, 물결치는 금발, 눈가의 덴 자국, 쇠 파이프. 각성하면 손에 불이 붙는다
hero('sabo', function (g) {
  hair(g, '#f2d25c'); locks(g, '#f2d25c');
  face(g, [13, 11.6, 49, 11.6, 48, 8.4, 14, 8.4], black); face(g, [19.6, 8.6, 42.4, 8.6, 41.6, 1, 20.4, 1], black); line(g, [20.4, 7.4, 41.6, 7.4], '#7a3a2a', 1.2);
  dot(g, 27, 4.4, 2.6, ink); dot(g, 27, 4.4, 1.7, sky); dot(g, 35.4, 4.4, 2.6, ink); dot(g, 35.4, 4.4, 1.7, sky); line(g, [29.6, 4.4, 32.8, 4.4], ink, 0.8);
  dot(g, 39.4, 22.2, 3, '#c8584888'); dot(g, 41, 20.6, 1.6, '#c8584888');
}, function (g) { cape(g, black); }, function (g, S) {
  staff(g, steel, 30); line(g, [-1.6, -30, 1.6, -30], ink, 2.4); line(g, [-1.4, -8, 1.4, -8], ink, 1.6);
  if (S.pose === 'atk' || S.wa) flame(g, 0, -31, 0.8, orange, yellow);
}, function (g) { chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 35, 43.6, 32, 46, 29, 43.6], white); dot(g, 25.4, 42, 0.9, gold); dot(g, 38.6, 42, 0.9, gold); });
// 슈타르크: 삐죽한 붉은 머리, 식은땀 한 방울, 제 몸만 한 도끼. 각성하면 땀이 사라지고 날이 빛난다
hero('stark', function (g, S) {
  face(g, [15, 21, 13, 9, 19, 11, 22, 4, 27, 9, 31, 2, 36, 9, 41, 4, 44, 11, 49, 9, 47, 21, 41, 15, 36, 16.6, 31, 13, 26, 16.6, 21, 15], '#c8322c');
  if (!S.wa) { face(g, [48.6, 13, 50.4, 16.4, 48.6, 18, 46.8, 16.4], sky); }
}, null, function (g, S) {
  staff(g, brown, 27);
  face(g, [0.6, -28, 8, -32, 10.4, -23, 8, -14, 0.6, -18], silver); line(g, [8, -31, 10, -23, 8, -15], S.wa ? cream : white, 1.1);
  face(g, [-0.6, -27, -5, -26, -5, -20, -0.6, -19], steel);
  if (S.pose === 'atk' || S.wa) curve(g, 5, -37, 13, -24, 6, -9, cream, 1.3);
}, function (g) { chest(g, '#a8322c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3a2d26'); line(g, [22, 45.4, 42, 45.4], brown, 1.5); });
// ── 궁병 ──
// 우솝: 길게 뻗은 코, 곱슬머리, 이마의 물안경, 큰 새총. 각성하면 새총에 초록 싹이 걸린다
hero('usopp', function (g, S) {
  hair(g, black); dot(g, 15, 22, 3.2, black); dot(g, 14, 28, 3, black); dot(g, 17, 33, 2.6, black);
  face(g, [17, 13.4, 45, 13.4, 44, 7, 24, 4, 18, 7], '#8a8a4a');
  dot(g, 28, 10.6, 2.8, ink); dot(g, 28, 10.6, 1.8, '#f2c84a'); dot(g, 36.4, 10.6, 2.8, ink); dot(g, 36.4, 10.6, 1.8, '#f2c84a'); line(g, [30.8, 10.6, 33.6, 10.6], ink, 0.8);
  line(g, [37, 27.4, 52.6, 26.4], ink, 3.4); line(g, [37, 27.4, 52.4, 26.4], skin, 2);
}, null, function (g, S) {
  line(g, [0, 7, 0, -6], ink, 2.8); line(g, [0, -6, -5.6, -16], ink, 2.8); line(g, [0, -6, 5.6, -16], ink, 2.8);
  line(g, [0, 7, 0, -6], '#3f8a4a', 1.4); line(g, [0, -6, -5.6, -16], '#3f8a4a', 1.4); line(g, [0, -6, 5.6, -16], '#3f8a4a', 1.4);
  curve(g, -5.6, -16, 0, S.pose === 'atk' ? -6 : -11, 5.6, -16, brown, 1);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -12, 1.9, leaf); line(g, [0, -13.6, -1.6, -17], leaf, 0.9); line(g, [0, -13.6, 2, -16.6], leaf, 0.9); }
}, function (g) { chest(g, '#7a5a2c'); line(g, [26, 38, 26, 47], '#4a3520', 1.4); line(g, [38, 38, 38, 47], '#4a3520', 1.4); face(g, [22, 44, 42, 44, 42, 47, 22, 47], white); });
// 크리링: 민머리, 이마의 점 여섯, 손 위의 톱날 원반. 각성하면 원반이 둘
hero('krillin', function (g) {
  for (var i = 0; i < 3; i++) { dot(g, 32.6, 10 + i * 2.7, 0.75, ink); dot(g, 36.2, 10 + i * 2.7, 0.75, ink); }
  curve(g, 22, 12, 27, 8, 33, 7.4, white, 0.9);
}, null, function (g, S) {
  oval(g, 0, -3, 3.2, 3, skin);
  oval(g, 0, -12, 8.4, 2.8, cream); line(g, [-8, -12, 8, -12], yellow, 0.8);
  line(g, [-9.6, -12, -11.6, -13.4], yellow, 1); line(g, [9.6, -12, 11.6, -13.4], yellow, 1);
  if (S.pose === 'atk' || S.wa) { oval(g, 1, -19, 6.4, 2.2, cream); line(g, [-5, -19, 7, -19], yellow, 0.7); }
}, function (g) { chest(g, orange); face(g, [28, 38, 36, 38, 32, 43], '#2f4fa8'); line(g, [22, 45.6, 42, 45.6], '#2f4fa8', 1.8); });
// 페른: 허리까지 오는 곧은 보랏빛 머리와 일자 앞머리, 붉은 보석 지팡이. 각성하면 볼이 부풀고 성난 표가 뜬다
hero('fern', function (g, S) {
  face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 43, 16.4, 31, 15.4, 21, 16.4, 19.6, 41], '#7a4fa8');
  dot(g, 21.6, 18.4, 1.2, white); dot(g, 21.6, 21.2, 1, white);
  if (S.wa) {
    dot(g, 26.6, 29, 2.2, '#ff9db8cc'); dot(g, 42.6, 29, 2.2, '#ff9db8cc');
    line(g, [50, 4, 53, 7], red, 1.2); line(g, [53, 4, 50, 7], red, 1.2); line(g, [50, 9.4, 53, 9.4], red, 1.2);
  }
}, null, function (g, S) {
  staff(g, brown, 30); curve(g, -4.4, -30, 0, -39, 4.4, -30, gold, 1.8); dot(g, 0, -31.6, 2, red); dot(g, -0.6, -32.2, 0.6, white);
  if (S.pose === 'atk' || S.wa) { dot(g, 7, -34, 1.2, cream); dot(g, 10, -29, 1, cream); dot(g, 8, -24, 0.9, cream); dot(g, -7, -35, 1, cream); }
}, function (g) { chest(g, white); face(g, [22, 38, 26, 38, 25, 47, 22, 47], black); face(g, [42, 38, 38, 38, 39, 47, 42, 47], black); line(g, [32, 39, 32, 46], silver, 0.8); });
// ── 승려 ──
// 올마이트: 더듬이처럼 선 금발 두 가닥, 그늘진 눈, 큰 웃음, 치켜든 주먹
hero('allmight', function (g, S) {
  hair(g, '#f2d25c'); face(g, [26, 13.6, 21.6, 1.4, 26, 2.6, 31.6, 12.6], '#f2d25c'); face(g, [34, 12.6, 41.6, 1, 44.6, 3.4, 38.4, 13.6], '#f2d25c');
  line(g, [26.6, 24.2, 43.4, 24.2], '#22203988', 4.6); eyes(g, sky, 0.8);
  face(g, [32, 30.2, 43, 30.2, 42, 33.8, 33, 33.8], white); line(g, [32.6, 32, 42.6, 32], ink, 0.5);
  if (S.wa) { line(g, [10, 8, 5, 4], cream, 1.2); line(g, [52, 8, 57, 4], cream, 1.2); }
}, null, function (g, S) {
  fist(g, skin, 1.15);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -8, -11, -17, -3, -20, cream, 1.2); curve(g, 8, -8, 11, -17, 3, -20, cream, 1.2); }
}, function (g) { chest(g, '#2f4fa8'); line(g, [24, 38.6, 32, 45, 40, 38.6], white, 1.8); line(g, [25, 41.6, 32, 47, 39, 41.6], red, 1.5); dot(g, 32, 40.4, 1, yellow); });
// 죠타로: 머리와 이어진 모자, 높은 깃과 금빛 사슬, 곁에 선 투사의 푸른 주먹. 각성하면 주먹이 여럿으로 보인다
hero('jotaro', function (g) {
  hair(g, black); face(g, [16, 14, 10.6, 10, 15, 18, 10, 18.6, 15, 24, 17.4, 22], black);
  face(g, [17, 13.4, 46, 13.4, 45, 7, 38, 4, 24, 4, 18, 8], '#2a2a4a'); face(g, [35, 13.2, 52.4, 13.2, 50.6, 16, 35, 16], '#2a2a4a');
  dot(g, 39.6, 9.4, 1.7, gold); face(g, [28, 7.6, 33.6, 7.6, 33.6, 11, 28, 11], gold);
  line(g, [27, 21.4, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.4], ink, 1.1);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -13, 4.2, '#7a6ad888'); dot(g, 7, -14, 4.2, '#7a6ad888'); dot(g, 1, -19.6, 4.2, '#7a6ad866'); }
  oval(g, 0, -7, 5, 5.2, '#7a6ad8'); dot(g, -2.6, -9.6, 0.9, gold); dot(g, 0, -10.4, 0.9, gold); dot(g, 2.6, -9.6, 0.9, gold);
  line(g, [-2.4, -6.4, -2.4, -3.4], ink, 0.6); line(g, [0.2, -6.6, 0.2, -3.2], ink, 0.6); line(g, [2.6, -6.4, 2.6, -3.4], ink, 0.6);
}, function (g) {
  chest(g, '#2a2a4a'); face(g, [22, 38, 27.6, 38, 26.6, 33.6, 22, 35.6], '#2a2a4a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3f8a8a');
  line(g, [24, 39, 26.6, 42.4, 30, 43.6], ink, 1.8); line(g, [24, 39, 26.6, 42.4, 30, 43.6], gold, 0.9);
});
// 록 리: 바가지 머리와 동그란 눈, 굵은 눈썹, 붕대 감은 주먹. 각성하면 풀빛 기운이 오른다
hero('rocklee', function (g, S) {
  face(g, [16, 23, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 23, 43.6, 17.4, 31, 16.4, 18.6, 17.4], black); curve(g, 22, 9.6, 28, 6.4, 36, 8.4, white, 1);
  dot(g, 30.4, 24.6, 2.3, white); dot(g, 30.7, 24.6, 1, ink); dot(g, 39, 24.6, 2.3, white); dot(g, 39.3, 24.6, 1, ink);
  line(g, [27.6, 20.8, 33, 21], black, 1.8); line(g, [36.4, 21, 41.8, 20.8], black, 1.8);
  if (S.wa) { curve(g, 12, 12, 7, 5, 12, -1, leaf, 1.4); curve(g, 50, 12, 55, 5, 50, -1, leaf, 1.4); }
}, null, function (g, S) {
  oval(g, 0, -5, 4.2, 4.6, white); line(g, [-3.6, -7, 3.6, -5], grey, 0.7); line(g, [-3.8, -4.4, 3.6, -2.4], grey, 0.7); line(g, [-3, -9, 2.6, -7.6], grey, 0.7);
  curve(g, 3.4, -2, 8, 0, 9, 5, white, 1.3);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -8, -9, -15, -3, -18, leaf, 1.2); curve(g, 7, -8, 9, -15, 3, -18, leaf, 1.2); }
}, function (g) { chest(g, '#3f8a4a'); line(g, [22, 45.4, 42, 45.4], red, 1.8); face(g, [29, 44, 35, 44, 35, 46.8, 29, 46.8], silver); });
// ── 신관 ──
// 츠나데: 둘로 묶은 금발, 이마의 보랏빛 마름모, 풀빛 겉옷, 손 위의 민달팽이. 각성하면 무늬가 얼굴로 번진다
hero('tsunade', function (g, S) {
  face(g, [14, 24, 8, 30, 9, 44, 14.6, 44, 16, 32], '#f2d9a0');
  hair(g, '#f2d9a0'); locks(g, '#f2d9a0'); line(g, [32.6, 6, 33.4, 13.4], '#c8a868', 0.7);
  face(g, [34.6, 14.6, 36.2, 17, 34.6, 19.4, 33, 17], '#8a5ac8');
  if (S.wa) { line(g, [33, 17, 27, 19.6, 25, 27], '#8a5ac8', 0.9); line(g, [36.2, 17, 43, 19.6, 44.6, 27], '#8a5ac8', 0.9); line(g, [34.6, 19.4, 34.6, 21.6], '#8a5ac8', 0.9); }
}, null, function (g, S) {
  oval(g, 0, -5, 5.4, 3.4, white); line(g, [-4, -5.6, 4, -5.6], '#5a8ad8', 1.2);
  line(g, [2.6, -7.6, 4, -11.6], ink, 1.4); line(g, [2.6, -7.6, 4, -11.6], white, 0.7); line(g, [4.4, -7, 6.6, -10.6], ink, 1.4); line(g, [4.4, -7, 6.6, -10.6], white, 0.7);
  if (S.pose === 'atk' || S.wa) { dot(g, -4, -12, 1.2, leaf); dot(g, 0, -14.6, 1, leaf); dot(g, -7, -8, 0.9, cream); }
}, function (g) { chest(g, silver); face(g, [22, 38, 27, 38, 25.6, 47, 22, 47], '#5a9a5a'); face(g, [42, 38, 37, 38, 38.4, 47, 42, 47], '#5a9a5a'); line(g, [28, 38.6, 32, 44, 36, 38.6], '#3a3a48', 1); dot(g, 32, 41, 1.1, '#3fd0c0'); });
// 브룩: 해골 얼굴과 큰 곱슬머리, 손에 든 바이올린. 각성하면 임금의 관을 쓰고 음표가 난다
hero('brook', function (g, S) {
  dot(g, 31, 10, 14.4, black); dot(g, 19, 17, 6, black); dot(g, 44, 16, 6, black);
  oval(g, 32, 23.4, 11.6, 11, white);
  oval(g, 29.4, 23.6, 2.9, 3.3, ink); oval(g, 38.6, 23.6, 2.9, 3.3, ink); face(g, [33.2, 28.4, 34.4, 26, 35.6, 28.4], ink);
  line(g, [28.4, 31.4, 40.4, 31.4], ink, 0.7); line(g, [31, 30.4, 31, 32.6], ink, 0.5); line(g, [34.4, 30.4, 34.4, 32.6], ink, 0.5); line(g, [37.8, 30.4, 37.8, 32.6], ink, 0.5);
  if (S.wa) face(g, [24, 0.6, 26, -4.6, 28.6, -1, 31, -5.6, 33.4, -1, 36, -4.6, 38, 0.6], gold);
}, null, function (g, S) {
  oval(g, 0, -5, 3.6, 5, '#a85a2c'); line(g, [0, -10, 0, -18], ink, 2); line(g, [0, -10, 0, -18], brown, 1); line(g, [-1, -8, -1, -2], cream, 0.4); line(g, [1, -8, 1, -2], cream, 0.4);
  line(g, [-7, 0, 6, -14], ink, 1.4); line(g, [-7, 0, 6, -14], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { dot(g, 7, -19, 1.3, ink); line(g, [8.2, -19, 8.2, -24], ink, 0.8); dot(g, -6, -17, 1.1, ink); line(g, [-5, -17, -5, -21.6], ink, 0.8); }
}, function (g) { chest(g, black); face(g, [29, 38, 35, 38, 34, 43.6, 30, 43.6], white); line(g, [22, 46, 42, 46], '#f2c84a', 1.1); });
// 킹: 뒤로 넘긴 금발, 한쪽 눈을 지나는 흉터 세 줄, 손에 쥔 오락기. 각성하면 쿵쿵 소리가 퍼진다
hero('king', function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], '#e8d08a'); line(g, [24, 8, 38, 7], '#c8a868', 0.7); line(g, [22, 11, 40, 9.6], '#c8a868', 0.7);
  line(g, [37.4, 19.6, 37, 28.6], '#8a3a3a', 0.8); line(g, [39.2, 19.2, 39, 29], '#8a3a3a', 0.8); line(g, [41, 19.6, 41, 28.6], '#8a3a3a', 0.8);
  if (S.wa) { curve(g, 11, 30, 5, 24, 9, 16, cream, 1.1); curve(g, 7, 33, 0, 24, 5, 13, cream, 0.8); }
}, null, function (g, S) {
  face(g, [-6.6, -10, 6.6, -10, 7.6, -3, 4, -2, 0, -4.6, -4, -2, -7.6, -3], '#4a4a5a');
  line(g, [-5, -6.6, -2.4, -6.6], silver, 0.9); line(g, [-3.7, -8, -3.7, -5.2], silver, 0.9);
  dot(g, 3, -7.6, 0.8, red); dot(g, 4.8, -6, 0.8, sky); dot(g, 1.4, -6, 0.8, yellow);
  if (S.pose === 'atk' || S.wa) { curve(g, -4, -13, 0, -16, 4, -13, cream, 1); curve(g, -6, -16, 0, -20.6, 6, -16, cream, 0.8); }
}, function (g, S) {
  chest(g, black); line(g, [22, 39.4, 42, 39.4], '#3a3a48', 1.2);
  if (S.wa) line(g, [24, 43.6, 28, 43.6, 30, 40.6, 32.6, 46, 34.6, 43.6, 40, 43.6], red, 0.9);
});
// ── 법사 ──
// 프리렌: 둘로 묶은 긴 흰 머리, 뾰족한 귀와 붉은 귀고리, 붉은 보석 지팡이. 각성하면 숨긴 마력이 일렁인다
hero('frieren', function (g, S) {
  face(g, [15, 16, 8.6, 20, 7, 41, 12.6, 44, 15, 30, 17, 22], '#eef0f4'); face(g, [46, 16, 51.6, 20, 53, 41, 48.6, 44, 46.6, 30, 45, 22], '#eef0f4');
  hair(g, '#eef0f4'); line(g, [32.6, 6, 33.4, 13.4], silver, 0.7);
  face(g, [17.4, 22, 9.6, 18.6, 16.4, 27.4], skin); dot(g, 15.6, 29.4, 1.3, red);
  if (S.wa) { curve(g, 9, 10, 4, 2, 11, -3, '#bfe0ff', 1.3); curve(g, 53, 10, 58, 2, 51, -3, '#bfe0ff', 1.3); curve(g, 31, 0, 28, -4, 32, -7, '#bfe0ff', 1.1); }
}, null, function (g, S) {
  staff(g, brown, 30); curve(g, -5, -29, -6, -38, 1, -39, gold, 1.8); dot(g, 0, -32, 2.6, gold); dot(g, 0, -32, 1.7, red); dot(g, -0.6, -32.6, 0.5, white);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -32, 5, '#bfe0ff55'); dot(g, 7, -37, 0.9, white); dot(g, -8, -30, 0.9, white); }
}, function (g) { chest(g, white); line(g, [32, 38, 32, 47], gold, 1.5); face(g, [22, 38, 25.6, 38, 25, 47, 22, 47], '#3a3a48'); face(g, [42, 38, 38.4, 38, 39, 47, 42, 47], '#3a3a48'); line(g, [24, 39.4, 40, 39.4], gold, 1); });
// 트라팔가 로: 점박이 흰 털모자, 짙은 눈 밑, 턱수염, 털 달린 긴 칼. 각성하면 푸른 방이 펼쳐진다
hero('law', function (g, S) {
  face(g, [16, 23, 17, 14, 21, 14, 22, 24], black); face(g, [42, 14, 46, 14, 46, 22, 43.4, 20], black);
  face(g, [15, 15, 47, 15, 46, 5, 38, 1, 24, 1, 16, 5], white); face(g, [12.6, 14.6, 49.4, 14.6, 49.4, 17.6, 12.6, 17.6], white);
  dot(g, 21, 9.4, 1.7, '#5a4a3a'); dot(g, 28, 5, 1.7, '#5a4a3a'); dot(g, 36, 5.6, 1.7, '#5a4a3a'); dot(g, 42, 10, 1.6, '#5a4a3a'); dot(g, 30.6, 11, 1.4, '#5a4a3a'); dot(g, 37, 11.6, 1.2, '#5a4a3a');
  line(g, [28, 27, 32.6, 27], '#5a4a5a', 0.7); line(g, [36.8, 27, 41.4, 27], '#5a4a5a', 0.7);
  face(g, [35.4, 33.4, 40.4, 33.4, 37.9, 37.2], black);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -15, 11, '#8fd0ff33'); curve(g, -10.6, -13, 0, -30, 10.6, -13, sky, 0.9); }
  line(g, [0, 9, 0, -35], ink, 3.2); line(g, [0, 9, 0, -35], '#3a2a4a', 1.8);
  for (var i = 0; i < 4; i++) { line(g, [-1, -12 - i * 6, 1, -12 - i * 6], cream, 0.7); line(g, [0, -13 - i * 6, 0, -11 - i * 6], cream, 0.7); }
  dot(g, 0, -5, 2.8, white); line(g, [-2.6, 2, 2.6, 2], red, 1);
}, function (g) { chest(g, black); face(g, [27, 38, 37, 38, 36, 47, 28, 47], yellow); line(g, [29.4, 41.6, 34.6, 41.6], black, 0.8); line(g, [30, 44, 34, 44], black, 0.8); });
// 쇼토: 반은 희고 반은 붉은 머리, 눈가의 덴 자국, 손의 얼음. 각성하면 다른 손의 불도 함께 쓴다
hero('shoto', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31.6, 5, 31.6, 13, 22, 14], white); face(g, [31.6, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31.6, 13], red);
  dot(g, 39.4, 23, 3, '#a8503c99'); dot(g, 41.2, 21.2, 1.6, '#a8503c99');
}, null, function (g, S) {
  face(g, [-5, 0, -6.4, -10, -3, -6, -1, -16, 1.6, -7, 4, -11, 4, 0], sky); line(g, [-1, -14, -0.6, -4], white, 0.8); line(g, [-4.6, -8, -4, -2], white, 0.6);
  if (S.pose === 'atk' || S.wa) flame(g, 8.6, -5, 0.7, orange, yellow);
}, function (g) { chest(g, navy); line(g, [26, 38, 26, 47], silver, 1.2); line(g, [38, 38, 38, 47], silver, 1.2); line(g, [22, 44.6, 42, 44.6], silver, 1.2); dot(g, 32, 41, 1, silver); });
// ── 사교 ──
// 라이토: 앞으로 내려온 밤빛 머리, 검은 공책과 펜. 각성하면 눈이 붉어지고 사과가 떠 있다
hero('light', function (g, S) {
  hair(g, '#a8703c'); face(g, [21, 13, 24.6, 21, 28.6, 14, 32.6, 20.4, 36.6, 14, 40.4, 19.4, 43.4, 13, 31, 11], '#a8703c');
  if (S.wa) { eyes(g, red, 1.6); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink); curve(g, 33, 31.4, 37, 33.8, 41, 30.6, ink, 0.7); }
}, null, function (g, S) {
  face(g, [-5.4, -15, 5.4, -15, 5.4, -1, -5.4, -1], '#16161e'); line(g, [-3.2, -11.6, 3.2, -11.6], white, 1); line(g, [-3.2, -9, 1.4, -9], white, 0.6); line(g, [-3.2, -6.6, 2.4, -6.6], white, 0.5);
  line(g, [6.6, -1, 9.6, -12], ink, 1.6); line(g, [6.6, -1, 7.2, -3.4], white, 0.8);
  if (S.pose === 'atk' || S.wa) { dot(g, -8, -21, 2.8, red); dot(g, -9, -22, 0.8, '#ff9a8a'); line(g, [-8, -23.6, -7, -26], brown, 0.9); }
}, function (g) { chest(g, '#b89a6a'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39.4, 32, 46.6], red, 1.8); });
// 디오: 물결치는 금발, 이마의 풀빛 하트, 손가락 사이의 칼. 각성하면 눈이 붉어지고 멈춘 시계가 뜬다
hero('dio', function (g, S) {
  face(g, [13.6, 27, 15, 10, 22, 5, 31, 3, 40, 5, 47, 10, 49.4, 25, 45.6, 18, 41, 13, 31, 12, 22, 14, 18, 25], '#f2d25c');
  line(g, [20, 9, 26, 6.4], '#c8a868', 0.7); line(g, [36, 6.4, 43, 9.6], '#c8a868', 0.7);
  dot(g, 33.5, 15.6, 1.4, leaf); dot(g, 35.9, 15.6, 1.4, leaf); face(g, [32.2, 16.2, 37.2, 16.2, 34.7, 19.6], leaf);
  if (S.wa) { eyes(g, red, 1.6); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink); face(g, [34, 31.4, 35, 33.6, 36, 31.4], white); face(g, [38.6, 31.4, 39.6, 33.6, 40.6, 31.4], white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -21, 6.4, '#f5cf3f55'); dot(g, 0, -21, 5, '#22203999'); line(g, [0, -21, 0, -25], cream, 0.9); line(g, [0, -21, 2.8, -19.6], cream, 0.9); dot(g, 0, -21, 0.7, cream); }
  oval(g, 0, -4, 3.6, 3.6, skin);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7, i * 5.4, -15.6], ink, 2); line(g, [i * 2, -7, i * 5.4, -15.6], silver, 1); }
}, function (g) { chest(g, '#e8c64a'); face(g, [27.6, 38, 36.4, 38, 35, 47, 29, 47], black); dot(g, 31, 45, 1.1, leaf); dot(g, 33, 45, 1.1, leaf); face(g, [30, 45.4, 34, 45.4, 32, 47.6], leaf); });
// 마다라: 한쪽 눈을 덮는 길고 삐죽한 검은 머리, 붉은 갑옷, 큰 부채. 각성하면 보랏빛 눈과 검은 구슬
hero('madara', function (g, S) {
  face(g, [10, 40, 13, 22, 9, 12, 15, 13, 16, 4, 22, 8, 26, 1, 31, 6, 37, 1, 40, 8, 46, 5, 46.6, 13, 50, 14, 47.6, 22, 49, 37, 46.4, 36, 46, 20, 41, 14, 31, 13, 22, 15, 20, 36], black);
  face(g, [35.6, 14, 46, 14, 46, 27.6, 41, 28.6, 37.6, 20], black);
  dot(g, 30.4, 24.4, 1.7, S.wa ? '#b08ae8' : red); dot(g, 30.4, 24.4, S.wa ? 1 : 0.6, S.wa ? '#5a3a8a' : ink); if (S.wa) dot(g, 30.4, 24.4, 0.4, '#b08ae8');
}, null, function (g, S) {
  line(g, [3, 9, 3, -10], ink, 2.8); line(g, [3, 9, 3, -10], '#5a3a26', 1.4);
  oval(g, 3, -15, 5.4, 4.6, '#e8dcc0'); oval(g, 3, -23, 5.4, 4.6, '#e8dcc0'); line(g, [-1.4, -19, 7.4, -19], ink, 0.8);
  dot(g, 3, -14.4, 1.4, red); dot(g, 3, -23.6, 1.4, ink);
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -29, 1.7, ink); dot(g, 9, -30, 1.7, ink); dot(g, 2, -33, 1.7, ink); }
}, function (g) { chest(g, '#a8322c'); line(g, [22, 41, 42, 41], '#5a1c1c', 0.9); line(g, [22, 44, 42, 44], '#5a1c1c', 0.9); line(g, [27, 38, 27, 47], '#5a1c1c', 0.8); line(g, [37, 38, 37, 47], '#5a1c1c', 0.8); });
})();
