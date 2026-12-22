// 우리 만화와 웹툰에서 온 서른 명(wi_kr.js)의 머리와 손. 앞선 묶음(wi_jjk_art.js)과 같은 붓이다.
//   이야기 속 인물의 머리 모양, 옷, 들고 다니는 것 하나로만 알아보게 그린다. 실제 사람의 얼굴은 그리지 않는다.
//   각성한 모습(S.wa)은 그 사람의 다음 모습으로 달라진다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_KR_IDS) return;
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
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
// 길게 내려오는 머리
function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }
// 얼굴을 통째로 덮는 사람(갑옷, 판다, 다른 살빛)의 눈
function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function katana(g, c, len) { blade(g, c, len, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3); }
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
// 유중혁: 검은 머리와 검은 긴 겉옷, 굳은 눈썹, 검은 칼. 각성하면 금빛 기운이 선다
hero('junghyuk', function (g, S) {
  hair(g, black); face(g, [22, 13.6, 25, 20, 29, 14, 33, 19, 37, 13.6], black);
  line(g, [27, 21.4, 33, 22.8], ink, 1.2); line(g, [36.6, 22.8, 42.6, 21.4], ink, 1.2);
  if (S.wa) { curve(g, 10, 13, 5, 6, 11, 1.4, gold, 1.3); curve(g, 52, 13, 57, 6, 51, 1.4, gold, 1.3); }
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  katana(g, '#3a3a48', 28); line(g, [0.7, -3, 0.7, -27], S.wa ? gold : silver, 0.6);
  if (S.pose === 'atk' || S.wa) curve(g, -8, -24, 0, -34, 8, -24, gold, 1.2);
}, function (g) { chest(g, '#16161e'); face(g, [28.6, 38, 35.4, 38, 32, 43], white); line(g, [22, 45.4, 42, 45.4], '#3a3a48', 1.4); dot(g, 32, 45.4, 1.2, silver); });
// 이그리트: 붉은 술 달린 투구로 얼굴을 다 가린 기사. 각성하면 그림자 빛 갑옷에 눈이 빛난다
hero('igris', function (g, S) {
  var ar = S.wa ? '#2a2a4a' : '#a8322c';
  curve(g, 30, 6, 14, 2, 7, 22, ink, 4); curve(g, 30, 6, 14, 2, 7, 22, S.wa ? '#7a5ad8' : red, 2.6);
  oval(g, 31, 20.6, 15, 14, ar); face(g, [24, 20.6, 45, 20.6, 44, 24.6, 25, 24.6], ink); dot(g, 30.4, 22.6, 1, S.wa ? '#b08aff' : cream); dot(g, 39, 22.6, 1, S.wa ? '#b08aff' : cream);
  line(g, [34.6, 8, 34.6, 20], ink, 0.8); line(g, [34.6, 25, 34.6, 34], ink, 0.8); line(g, [28, 29, 28, 33], ink, 0.6); line(g, [41, 29, 41, 33], ink, 0.6);
}, function (g, S) { cape(g, S.wa ? '#3a2a5a' : '#5a1c1c'); }, function (g, S) {
  blade(g, silver, 30, 2.4); line(g, [-5, -2, 5, -2], ink, 3); line(g, [-5, -2, 5, -2], gold, 1.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -26, -9, -32, -3, -35, '#7a5ad8', 1.2); curve(g, 7, -24, 9, -31, 3, -35, '#7a5ad8', 1.2); }
}, function (g, S) { chest(g, S.wa ? '#2a2a4a' : '#a8322c'); line(g, [22, 41.6, 42, 41.6], ink, 0.8); line(g, [32, 38, 32, 47], ink, 0.8); dot(g, 32, 41.6, 1.6, gold); });
// 훈이: 단정한 검은 머리와 흰 도복, 손 위의 쇠 사람. 각성하면 쇠 사람이 주먹을 쏜다
hero('hooni', function (g) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43.6, 16, 31, 15, 18.6, 16.6], black); line(g, [20, 12.6, 43, 12.6], red, 1.6);
}, null, function (g, S) {
  face(g, [-5, -3, -5, -13, 5, -13, 5, -3], '#3f6fd0'); face(g, [-4, -13, 0, -18, 4, -13], '#3f6fd0'); face(g, [-3, -10.6, 3, -10.6, 2, -6, -2, -6], silver);
  line(g, [-2.6, -15, 0, -12.6, 2.6, -15], red, 1.3); dot(g, -1.4, -9, 0.6, yellow); dot(g, 1.4, -9, 0.6, yellow); face(g, [-6.6, -3, 6.6, -3, 6.6, 1, -6.6, 1], red);
  if (S.pose === 'atk' || S.wa) { oval(g, 9, -16, 2.6, 2.6, '#3f6fd0'); line(g, [6.6, -13.6, 4.6, -11], orange, 1.4); dot(g, 4, -10.4, 1, yellow); }
}, function (g) { chest(g, white); line(g, [27, 38, 32, 44], '#c9d2e4', 1); line(g, [37, 38, 32, 44], '#c9d2e4', 1); line(g, [22, 45.4, 42, 45.4], black, 2); });
// ── 기병 ──
// 하니: 하트 달린 붉은 머리띠와 삐죽한 밤빛 머리, 붉은 운동복. 각성하면 이를 악물고 땀이 튄다
hero('hani', function (g, S) {
  spiky(g, '#5a3a26'); line(g, [19, 13.6, 44, 13.6], red, 2);
  face(g, [29, 11.6, 31, 9.6, 33, 11.6, 31, 14.6], red); dot(g, 30, 11, 1.3, red); dot(g, 32, 11, 1.3, red);
  if (S.wa) { face(g, [33, 30.6, 41, 30.6, 40.4, 33, 33.6, 33], white); line(g, [35.6, 30.8, 35.6, 32.8], ink, 0.5); line(g, [38.2, 30.8, 38.2, 32.8], ink, 0.5); dot(g, 48, 16, 1.1, sky); dot(g, 50, 21, 0.9, sky); dot(g, 13, 14, 1, sky); }
}, null, function (g, S) {
  face(g, [-6, -3, -6, -7, -1, -8, 4, -5, 7, -4.6, 7, -3], white); line(g, [-6, -3, 7, -3], red, 1.4); line(g, [-3, -7, -1.6, -5], red, 0.7); line(g, [-0.6, -7, 0.8, -5], red, 0.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -5, -13, -5], cream, 1); line(g, [-9, -8, -12, -9], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [22, 41, 42, 41], white, 1.4); line(g, [22, 43.6, 42, 43.6], white, 1); });
// 라크: 풀빛 악어 머리와 노란 눈, 붉은 창. 각성하면 몸에 붉은 무늬가 달아오른다
hero('rak', function (g, S) {
  oval(g, 29, 19, 13, 12.6, '#3f8a4a'); face(g, [30, 20, 54, 22, 55, 29, 30, 33], '#3f8a4a');
  line(g, [34, 29.6, 53, 27], ink, 0.8); for (var i = 0; i < 5; i++) face(g, [36 + i * 3.6, 29.2 - i * 0.5, 37.4 + i * 3.6, 32 - i * 0.5, 38.8 + i * 3.6, 28.8 - i * 0.5], white);
  dot(g, 33, 19, 2.6, yellow); dot(g, 33.6, 19, 1, ink); dot(g, 51, 23, 0.7, ink);
  face(g, [20, 8, 23, 3, 26, 8], '#2f6a3a'); face(g, [27, 6.6, 30, 2, 33, 6.6], '#2f6a3a');
  if (S.wa) { line(g, [19, 20, 24, 23], red, 1.2); line(g, [20, 26, 26, 28], red, 1.2); line(g, [25, 12, 29, 13.6], red, 1); }
}, null, function (g, S) {
  staff(g, '#c8322c', 32); face(g, [-2.8, -32, 0, -42, 2.8, -32], silver);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -36, -8, -40], orange, 1.1); line(g, [5, -36, 8, -40], orange, 1.1); }
}, function (g) { chest(g, '#3f8a4a'); face(g, [26, 38, 38, 38, 36, 47, 28, 47], '#d8c88a'); line(g, [22, 40.6, 42, 40.6], '#c8322c', 1.6); });
// 기영이: 까까머리와 흰 러닝, 손에 든 바나나. 각성하면 고무신 한 짝이 날아간다
hero('kiyoung', function (g, S) {
  face(g, [18, 18, 18.6, 12, 24, 7.6, 31, 6.6, 38, 7.6, 44, 12, 44.6, 18, 40, 13.6, 31, 12.6, 22, 13.6], '#4a4a52');
  dot(g, 26.6, 28.6, 1.6, '#ff9db8aa'); dot(g, 42.4, 28.6, 1.6, '#ff9db8aa');
  if (S.wa) { face(g, [48, 4, 56, 3, 57, 7, 49, 8.6], black); line(g, [49, 5.6, 55, 5], '#4a4a52', 0.7); line(g, [46, 10, 44, 12.6], cream, 0.9); }
}, null, function (g, S) {
  curve(g, -5, -4, 0, -1, 6, -12, ink, 4.4); curve(g, -5, -4, 0, -1, 6, -12, yellow, 2.8); dot(g, 6.4, -12.6, 0.9, brown);
  if (S.pose === 'atk' || S.wa) { curve(g, 5, -11, 9, -8, 10, -3, cream, 1.6); curve(g, 5, -11, 1, -15, -3, -13, cream, 1.6); }
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 32, 41.6], skin); line(g, [24, 38, 25, 43], '#c9d2e4', 0.8); line(g, [40, 38, 39, 43], '#c9d2e4', 0.8); });
// ── 비병 ──
// 뽀로로: 파란 펭귄 얼굴에 주황 부리, 누런 비행 모자와 주황 안경. 각성하면 모자의 날개가 돈다
hero('pororo', function (g, S) {
  oval(g, 31, 21, 14.6, 13.6, '#3f6fd0'); oval(g, 33, 24.6, 10, 8.6, white);
  face(g, [17, 16, 20, 8, 31, 5, 42, 8, 45, 16, 31, 12.6], '#d8a04a'); line(g, [18, 16, 44, 16], '#a8702c', 1.2);
  dot(g, 29.6, 21.6, 3.6, orange); dot(g, 29.6, 21.6, 2.6, white); dot(g, 30, 22, 1, ink); dot(g, 38.6, 21.6, 3.6, orange); dot(g, 38.6, 21.6, 2.6, white); dot(g, 39, 22, 1, ink);
  face(g, [31.6, 26.6, 38, 26.6, 34.8, 30.6], '#f2a03a');
  if (S.wa) { line(g, [24, 3, 38, 3], ink, 2.2); line(g, [24, 3, 38, 3], yellow, 1.1); line(g, [31, 3, 31, 6], ink, 1.2); curve(g, 22, 1.6, 31, -0.4, 40, 1.6, cream, 0.7); }
}, null, function (g, S) {
  face(g, [-7, -6, 7, -9, 7, -6, -7, -3.6], red); face(g, [-2, -11, 2.6, -11.6, 3, -1.6, -1.6, -1], white); dot(g, 7.6, -7.6, 1.2, yellow);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -5, -13, -4], cream, 1); line(g, [-9, -8, -12, -9], cream, 0.9); }
}, function (g) { chest(g, '#3f6fd0'); oval(g, 32, 43, 6, 4, white); });
// 도우너: 큰 빨간 코와 빨간 머리 한 줌, 바이올린. 각성하면 시간의 별이 돈다
hero('douner', function (g, S) {
  face(g, [24, 9, 22, 2, 27, 5.6, 31, 1, 35, 5.6, 40, 2, 38, 9], '#c8322c');
  dot(g, 36, 28, 3.4, red); dot(g, 35.2, 27, 0.9, '#ff9a8a'); dot(g, 26, 29, 0.6, '#c88a6a'); dot(g, 28, 30.4, 0.6, '#c88a6a'); dot(g, 43, 29.6, 0.6, '#c88a6a');
  if (S.wa) { star(g, 12, 7, 2.2, yellow); star(g, 51, 5, 2, cream); star(g, 8, 18, 1.6, sky); }
}, null, function (g, S) {
  oval(g, 0, -5, 3.6, 5, '#a85a2c'); line(g, [0, -10, 0, -18], ink, 2); line(g, [0, -10, 0, -18], brown, 1); line(g, [-1, -8, -1, -2], cream, 0.4); line(g, [1, -8, 1, -2], cream, 0.4);
  line(g, [-7, 0, 6, -14], ink, 1.4); line(g, [-7, 0, 6, -14], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -16, 0, -24, 8, -17, sky, 1.1); dot(g, 8, -17, 1, white); }
}, function (g) { chest(g, '#f4d6b0'); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#c8322c'); });
// 베르: 큰 겹눈과 턱, 더듬이의 개미 머리, 푸른 날개. 각성하면 손에 치유의 빛
hero('beru', function (g, S) {
  line(g, [26, 8, 21, 1.6], ink, 1.3); line(g, [37, 8, 42, 1.6], ink, 1.3); dot(g, 21, 1.6, 1, '#3f8fd8'); dot(g, 42, 1.6, 1, '#3f8fd8');
  oval(g, 31, 20.6, 14.4, 13.6, '#2a2a40');
  oval(g, 28.6, 22.6, 4, 5, '#3f8fd8', -0.3); oval(g, 39.4, 22.6, 4, 5, '#3f8fd8', 0.3); dot(g, 28, 21.6, 1, white); dot(g, 38.8, 21.6, 1, white);
  face(g, [31, 29.6, 33.4, 34.6, 34.6, 30], silver); face(g, [38.6, 29.6, 36.2, 34.6, 35, 30], silver);
}, function (g) { face(g, [20, 24, 5, 13, 9, 24, 3, 25, 10, 31, 12, 37, 20, 35], '#8fd0ff88'); line(g, [18, 26, 8, 18], '#bfe8ff', 0.7); line(g, [18, 31, 7, 27], '#bfe8ff', 0.7); },
function (g, S) {
  oval(g, 0, -4, 3.4, 3.6, '#2a2a40'); for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7, i * 3.6, -14], ink, 2); line(g, [i * 2, -7, i * 3.6, -14], silver, 0.9); }
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -18, 4.4, '#7ad85a66'); dot(g, 0, -18, 2, '#b8ff9a'); line(g, [0, -20.6, 0, -15.4], white, 1); line(g, [-2.6, -18, 2.6, -18], white, 1); }
}, function (g) { chest(g, '#2a2a40'); line(g, [22, 41, 42, 41], '#3f8fd8', 0.9); line(g, [22, 44, 42, 44], '#3f8fd8', 0.9); });
// ── 해병 ──
// 고길동: 몇 가닥 남은 머리와 성난 눈썹, 흰 러닝, 빗자루. 각성하면 머리에서 김이 난다
hero('gildong', function (g, S) {
  face(g, [16, 22, 17, 13, 21, 10, 22, 22], black); face(g, [42, 10, 46, 13, 46, 22, 43, 20], black);
  curve(g, 22, 10, 31, 4.6, 42, 9, ink, 0.9); curve(g, 23, 12, 31, 7.6, 41, 11, ink, 0.8); curve(g, 25, 13.6, 32, 10.6, 39, 13, ink, 0.7);
  line(g, [26.6, 20, 33, 22.6], ink, 1.5); line(g, [36.6, 22.6, 43, 20], ink, 1.5); line(g, [33, 31.6, 40, 31.6], ink, 1.1);
  dot(g, 31, 32.6, 0.4, ink); dot(g, 42, 32.6, 0.4, ink); dot(g, 36.6, 34, 0.4, ink);
  if (S.wa) { curve(g, 24, 4, 22, 1, 25, -1, grey, 1.1); curve(g, 31, 3, 29, 0, 32, -2, grey, 1.1); curve(g, 38, 4, 36, 1, 39, -1, grey, 1.1); line(g, [47, 14, 50, 12], red, 1.1); line(g, [48.6, 16, 51.6, 16], red, 1.1); }
}, null, function (g, S) {
  staff(g, brown, 24); face(g, [-5, -24, 5, -24, 7, -36, -7, -36], '#d8b070'); line(g, [-3, -25, -4, -35], '#a8803c', 0.6); line(g, [0, -25, 0, -35.6], '#a8803c', 0.6); line(g, [3, -25, 4, -35], '#a8803c', 0.6); line(g, [-5, -24.6, 5, -24.6], red, 1.2);
  if (S.pose === 'atk' || S.wa) curve(g, -10, -30, 0, -41, 10, -30, cream, 1.1);
}, function (g) { chest(g, white); face(g, [27.6, 38, 36.4, 38, 32, 42.6], skin); line(g, [23.6, 38, 24.6, 43], '#c9d2e4', 0.8); line(g, [40.4, 38, 39.4, 43], '#c9d2e4', 0.8); face(g, [22, 45, 42, 45, 42, 47, 22, 47], '#3f6fd0'); });
// 크롱: 풀빛 꼬마 공룡 얼굴과 큰 입, 손에 든 과자. 각성하면 꼬리를 든다
hero('crong', function (g, S) {
  face(g, [23, 8.6, 25, 3, 28, 8], '#3f8a4a'); face(g, [29, 7.6, 31.6, 2, 34, 7.6], '#3f8a4a'); face(g, [35, 8, 37.6, 3.6, 40, 8.6], '#3f8a4a');
  oval(g, 31, 21, 14.6, 13.4, '#7ac45a'); oval(g, 35, 27.6, 9.6, 6, '#a8e08a');
  dot(g, 29.6, 20, 2.8, white); dot(g, 30.2, 20.4, 1.2, ink); dot(g, 38.6, 20, 2.8, white); dot(g, 39.2, 20.4, 1.2, ink);
  curve(g, 28.6, 28.6, 35, 33, 42, 28, ink, 0.9); dot(g, 34, 25.4, 0.5, ink); dot(g, 37, 25.4, 0.5, ink);
  if (S.wa) { face(g, [31, 30.6, 32.4, 32.8, 33.8, 31.4], white); face(g, [36.6, 31.6, 38, 33, 39.4, 30.6], white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { curve(g, -4, 4, 6, 2, 9, -12, ink, 5); curve(g, -4, 4, 6, 2, 9, -12, '#7ac45a', 3.4); return; }
  dot(g, 0, -7, 4.6, '#d8a04a'); dot(g, -1.6, -8.6, 0.8, brown); dot(g, 1.6, -6, 0.8, brown); dot(g, 1, -9.6, 0.7, brown);
}, function (g) { chest(g, '#7ac45a'); oval(g, 32, 43, 6, 4, '#f2e08a'); });
// 둘리: 풀빛 아기 공룡, 동그란 눈과 내민 혀, 머리의 두 가닥. 각성하면 라면 그릇을 든다
hero('dooly', function (g, S) {
  curve(g, 29, 8, 27, 2.6, 23.6, 3, ink, 2.4); curve(g, 29, 8, 27, 2.6, 23.6, 3, '#3f8a4a', 1.2); curve(g, 33, 8, 34, 2, 38, 2.6, ink, 2.4); curve(g, 33, 8, 34, 2, 38, 2.6, '#3f8a4a', 1.2);
  oval(g, 31, 21, 14.6, 13.4, '#7ac45a'); oval(g, 35.6, 27.6, 9, 6, white);
  dot(g, 30, 19.6, 3.2, white); dot(g, 30.8, 20, 1.3, ink); dot(g, 38.8, 19.6, 3.2, white); dot(g, 39.6, 20, 1.3, ink);
  curve(g, 30.6, 28, 35.6, 31.6, 41, 27.6, ink, 0.9); oval(g, 36.6, 31.6, 2, 1.8, '#ff7a8a');
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-6.6, -9, 6.6, -9, 4.6, -2, -4.6, -2], white); line(g, [-6.6, -9, 6.6, -9], red, 1.2); curve(g, -4, -9.6, -2, -12.6, 0, -9.6, yellow, 1.1); curve(g, 0, -9.6, 2, -12.6, 4, -9.6, yellow, 1.1);
    curve(g, -2, -13.6, -3.6, -17, -1, -19.6, grey, 0.8); curve(g, 2.6, -13.6, 1, -17, 3.6, -19.6, grey, 0.8); return;
  }
  oval(g, 0, -3, 3.4, 3.4, '#7ac45a'); line(g, [0.6, -5.6, 2, -12], ink, 2.4); line(g, [0.6, -5.6, 2, -12], '#7ac45a', 1.2); star(g, 3, -15.6, 2.4, yellow);
}, function (g) { chest(g, '#7ac45a'); oval(g, 32, 43, 6.4, 4, white); });
// ── 창병 ──
// 성진우: 헝클어진 검은 머리와 푸르게 빛나는 눈, 검은 겉옷, 단검. 등 뒤에 그림자가 일렁인다
hero('jinwoo', function (g, S) {
  face(g, [15, 22, 13, 11, 19, 12, 21, 5, 27, 9, 31, 3.6, 36, 9, 41, 5, 43, 12, 49, 11, 47, 22, 41, 15, 36, 18, 31, 14, 26, 18, 21, 15], black);
  eyes(g, S.wa ? '#b08aff' : '#6a9aff', 1.2); dot(g, 30.4, 24.4, 0.4, white); dot(g, 39, 24.4, 0.4, white);
  if (S.wa) { curve(g, 27.6, 23, 24, 20, 23, 16, '#b08aff', 0.9); curve(g, 41.6, 23, 45, 20, 46, 16, '#b08aff', 0.9); }
}, function (g, S) {
  face(g, [22, 22, 12, 12, 13, 22, 6, 18, 9, 30, 4, 34, 10, 40, 8, 47, 22, 47], S.wa ? '#5a3aa8' : '#3a2a5a'); dot(g, 11.6, 24, 0.9, '#b08aff'); dot(g, 14.6, 23, 0.9, '#b08aff');
}, function (g, S) {
  line(g, [0, 4, 0, -15], ink, 3); line(g, [0, 4, 0, -15], '#3a3a58', 1.7); line(g, [0.6, -3, 0.6, -14], '#b08aff', 0.6); line(g, [-3, -1, 3, -1], ink, 2.4); line(g, [-3, -1, 3, -1], '#7a5ad8', 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -10, -9, -17, -3, -21, '#7a5ad8', 1.2); curve(g, 6, -10, 9, -17, 3, -21, '#7a5ad8', 1.2); }
}, function (g) { chest(g, '#16161e'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3a3a48'); });
// 밤: 뒤로 묶은 밤빛 머리와 금빛 눈, 검은 바늘과 푸른 구슬. 각성하면 붉은 가시가 돋는다
hero('bam', function (g, S) {
  face(g, [15, 22, 9, 26, 10, 36, 14.6, 33, 17, 25], '#7a4a2c'); hair(g, '#7a4a2c'); face(g, [22, 13.6, 26, 21, 30, 14, 34, 20, 38, 13.6], '#7a4a2c');
  eyes(g, '#f2c84a', 1);
  if (S.wa) { face(g, [12, 9, 6, 4, 13, 14], '#c8322c'); face(g, [50, 8, 57, 3, 49, 13.6], '#c8322c'); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -30], ink, 2.2); line(g, [0, 6, 0, -30], '#22222c', 1.1); line(g, [0, -2, 0, -5], gold, 1.6); dot(g, 0, 7, 1.6, gold);
  dot(g, -6, -16, 3.4, '#8fd0ff77'); dot(g, -6, -16, 1.8, '#bfe8ff'); dot(g, -6.6, -16.6, 0.6, white);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -30, -3, -35], '#c8322c', 1.1); line(g, [0, -30, 3, -35], '#c8322c', 1.1); line(g, [0, -30, 0, -37], '#c8322c', 1.1); }
}, function (g) { chest(g, white); face(g, [22, 38, 27, 38, 26, 47, 22, 47], black); face(g, [42, 38, 37, 38, 38, 47, 42, 47], black); line(g, [32, 39, 32, 46], '#c8322c', 1); });
// 차현수: 눈을 덮는 검은 머리와 어두운 모자 옷, 긴 막대 창. 각성하면 한쪽 눈이 검어지고 팔이 날개가 된다
hero('hyunsu', function (g, S) {
  hair(g, black); face(g, [21, 13.6, 22, 22.6, 27, 21, 31, 23, 35, 21, 38, 22.6, 43, 13.6], black);
  if (S.wa) { dot(g, 39, 24.6, 2.2, ink); dot(g, 39, 24.6, 0.7, white); line(g, [41, 25.6, 44, 28], ink, 0.6); line(g, [40, 27, 41.6, 30.6], ink, 0.6); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-2, 4, -9, -10, -4, -8, -8, -22, -2, -16, -3, -30, 3, -18, 5, -6, 3, 4], '#3a2a4a'); line(g, [-1, 0, -2, -26], '#7a4fa8', 0.8); line(g, [1, -4, 2, -16], '#7a4fa8', 0.6); return;
  }
  staff(g, grey, 28); face(g, [-1.8, -28, 0, -38, 1.8, -28], silver); line(g, [-2.4, -27.6, 2.4, -27.6], '#c8a04a', 1.6);
}, function (g) { chest(g, '#3a3a48'); line(g, [29, 38, 29, 44], '#22222c', 0.8); line(g, [35, 38, 35, 44], '#22222c', 0.8); face(g, [26, 36, 38, 36, 36, 39.6, 28, 39.6], '#2a2a34'); });
// ── 궁병 ──
// 쿤: 하늘빛 머리와 귀고리, 흰 셔츠, 단검과 떠 있는 빛 상자. 각성하면 상자가 셋이 된다
hero('khun', function (g) {
  hair(g, '#8fd0ff'); locks(g, '#8fd0ff'); face(g, [22, 13.6, 27, 21, 31, 14, 35, 20, 39, 13.6], '#8fd0ff'); dot(g, 46.6, 28, 0.8, gold);
  eyes(g, '#3f6fd0', 0.9);
}, null, function (g, S) {
  line(g, [0, 3, 0, -11], ink, 2.4); line(g, [0, 3, 0, -11], silver, 1.1); line(g, [-2.4, -1, 2.4, -1], ink, 2); 
  face(g, [-9, -22, -3, -22, -3, -16, -9, -16], '#8fe8ff'); line(g, [-8, -21, -4, -21], white, 0.7); dot(g, -6, -19, 1, white);
  if (S.pose === 'atk' || S.wa) { face(g, [3, -28, 9, -28, 9, -22, 3, -22], '#8fe8ff'); dot(g, 6, -25, 1, white); face(g, [5, -16, 10, -16, 10, -11, 5, -11], '#8fe8ff'); dot(g, 7.6, -13.6, 0.8, white); }
}, function (g) { chest(g, white); face(g, [22, 38, 27, 38, 26, 47, 22, 47], '#3f6fd0'); face(g, [42, 38, 37, 38, 38, 47, 42, 47], '#3f6fd0'); line(g, [32, 39, 32, 44], '#22222c', 1.2); });
// 희동이: 머리카락 한 올과 입에 문 젖꼭지, 턱받이, 젖병. 각성하면 울음이 터진다
hero('huidong', function (g, S) {
  face(g, [18, 16, 19, 11, 24, 7.6, 31, 6.6, 38, 7.6, 43, 11, 44, 16, 31, 12.6], skin); curve(g, 31, 7, 30, 1.6, 34.6, 2.6, ink, 1.2);
  if (S.wa) {
    oval(g, 36.6, 30.6, 3.6, 3, '#a83a3a'); line(g, [29, 26, 27.6, 33], sky, 1.6); line(g, [40.6, 26, 42, 33], sky, 1.6); curve(g, 28.6, 23.6, 30.4, 22, 32.2, 23.6, ink, 0.9); curve(g, 37.2, 23.6, 39, 22, 40.8, 23.6, ink, 0.9);
  } else { dot(g, 36.6, 30.6, 2.8, yellow); dot(g, 36.6, 30.6, 1.3, '#f2a03a'); }
  dot(g, 26.6, 28.6, 1.6, '#ff9db8aa'); dot(g, 43, 28.6, 1.6, '#ff9db8aa');
}, null, function (g, S) {
  face(g, [-3, -1, -3, -11, 3, -11, 3, -1], white); line(g, [-3, -8, 3, -8], sky, 0.8); line(g, [-3, -5, 3, -5], sky, 0.8); face(g, [-2, -11, -1, -14.6, 1, -14.6, 2, -11], '#f2c84a');
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -13, -9, -16], cream, 1); line(g, [6, -13, 9, -16], cream, 1); }
}, function (g) { chest(g, '#f2c84a'); face(g, [26, 37, 38, 37, 36, 44, 32, 45.6, 28, 44], white); dot(g, 32, 41, 1.2, '#e8862a'); });
// 고니: 뒤로 넘긴 검은 머리, 밤빛 가죽옷, 부채처럼 편 화투. 각성하면 한 장이 빛난다
hero('goni', function (g) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], black); line(g, [24, 8, 38, 7], '#4a4a58', 0.7);
}, null, function (g, S) {
  for (var i = -1; i <= 1; i++) { g.save(); g.rotate(i * 0.42); face(g, [-2.6, -4, 2.6, -4, 2.6, -13, -2.6, -13], S.wa && i === 0 ? cream : '#c8322c'); dot(g, 0, -8.6, 1.1, i ? ink : yellow); g.restore(); }
  if (S.pose === 'atk' || S.wa) { line(g, [0, -15, 0, -19], cream, 1); line(g, [-4, -14, -6, -17], cream, 0.9); line(g, [4, -14, 6, -17], cream, 0.9); }
}, function (g) { chest(g, '#7a4a2c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], white); line(g, [27, 38, 25, 47], '#4a2a1a', 0.9); line(g, [37, 38, 39, 47], '#4a2a1a', 0.9); });
// ── 승려 ──
// 진모리: 뻗친 밤빛 머리와 졸린 눈, 흰 도복. 각성하면 금빛 머리띠와 긴 막대가 생긴다
hero('mori', function (g, S) {
  spiky(g, '#5a3a26');
  if (S.wa) { line(g, [19, 13.6, 44, 13.6], gold, 2); dot(g, 31.6, 13.6, 1.4, red); }
  else { line(g, [28, 23.6, 33, 23.6], ink, 0.9); line(g, [36.6, 23.6, 41.6, 23.6], ink, 0.9); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { staff(g, '#c8322c', 34); line(g, [-1.6, -34, 1.6, -34], gold, 2.4); line(g, [-1.6, 8, 1.6, 8], gold, 2.4); return; }
  fist(g, skin, 1); line(g, [-5, -1.6, 5, -1.6], white, 1.4);
}, function (g) { chest(g, white); line(g, [26, 38, 32, 45], '#3f6fd0', 1.4); line(g, [38, 38, 32, 45], '#3f6fd0', 1.4); line(g, [22, 45.6, 42, 45.6], black, 1.8); });
// 박형석: 단정하게 넘긴 검은 머리, 검은 윗옷, 손에 든 편의점 봉지. 각성하면 주먹이 겹쳐 보인다
hero('hyungseok', function (g) {
  hair(g, black); face(g, [22, 13.6, 30, 12, 38, 16, 42, 13.6, 31, 9], black);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -11, 4, '#c9d2e466'); dot(g, 6, -12, 4, '#c9d2e466'); fist(g, skin, 1.1); return; }
  face(g, [-5.6, -1, -4.6, -11, 4.6, -11, 5.6, -1], '#eef0f4'); curve(g, -3, -11, 0, -15.6, 3, -11, ink, 1); face(g, [-2.6, -4, 0, -8.6, 2.6, -4], '#22222c'); line(g, [-1, -5, 1, -5], white, 0.6);
}, function (g) { chest(g, '#22222c'); face(g, [28.6, 38, 35.4, 38, 32, 42], skin); });
// 또치: 큰 부리와 긴 속눈썹의 타조 얼굴, 분홍 리본, 깃털 부채. 각성하면 깃을 활짝 편다
hero('ttochi', function (g, S) {
  oval(g, 30, 20, 12.6, 12.4, '#c89060'); face(g, [33, 24, 52, 25, 52.6, 28.6, 33, 31], '#f2c84a'); line(g, [35, 27.6, 52, 26.8], ink, 0.7);
  dot(g, 31, 19, 2.8, white); dot(g, 31.8, 19.4, 1.2, ink); line(g, [28.6, 16.6, 26.6, 14.6], ink, 0.7); line(g, [30.6, 16, 30, 13.6], ink, 0.7); line(g, [32.8, 16.4, 33.6, 14], ink, 0.7);
  face(g, [26, 7.6, 20, 3.6, 21, 10.6], pink); face(g, [26, 7.6, 32, 3.6, 31, 10.6], pink); dot(g, 26, 7.6, 1.2, '#d86a8a');
  if (S.wa) { line(g, [14, 12, 9, 8], cream, 1.1); line(g, [13, 18, 7, 17], cream, 1.1); }
}, null, function (g, S) {
  var n = S.pose === 'atk' || S.wa ? 2 : 1;
  for (var i = -n; i <= n; i++) { g.save(); g.rotate(i * 0.36); face(g, [-2, -3, 0, -17, 2, -3], i % 2 ? '#8a5a3c' : white); g.restore(); }
  dot(g, 0, -2, 1.6, '#f2a03a');
}, function (g) { chest(g, '#8a5a3c'); face(g, [22, 36.6, 42, 36.6, 41, 41, 23, 41], white); line(g, [26, 37, 26, 40.6], '#c9d2e4', 0.6); line(g, [32, 37, 32, 40.6], '#c9d2e4', 0.6); line(g, [38, 37, 38, 40.6], '#c9d2e4', 0.6); });
// ── 신관 ──
// 덕춘: 붉은 댕기로 묶은 검은 머리, 검은 옷, 손에 든 등불. 각성하면 등불이 밝아지고 나비가 난다
hero('dukchun', function (g) {
  face(g, [15, 22, 9, 27, 10, 40, 14.6, 37, 17, 25], black); hair(g, black); locks(g, black); line(g, [32.6, 6, 33.4, 13.4], '#3a3a48', 0.7);
  face(g, [10, 37, 13, 36, 15, 44, 9, 45], red);
}, null, function (g, S) {
  line(g, [0, -4, 0, -20], ink, 1.6); line(g, [0, -4, 0, -20], brown, 0.8);
  if (S.pose === 'atk' || S.wa) dot(g, 0, -9, 8, '#fff1b655');
  face(g, [-4, -14, 4, -14, 5, -5, -5, -5], '#c8322c'); face(g, [-3, -12.6, 3, -12.6, 3.6, -6.4, -3.6, -6.4], cream); line(g, [-4, -14, 4, -14], ink, 1); line(g, [-5, -5, 5, -5], ink, 1);
  if (S.pose === 'atk' || S.wa) { face(g, [7, -20, 10, -23, 10, -18], sky); face(g, [7, -20, 4, -23, 4.6, -18], sky); face(g, [-9, -16, -6.4, -19, -6.4, -14], pink); face(g, [-9, -16, -11.6, -19, -11, -14], pink); }
}, function (g) { chest(g, '#22222c'); line(g, [26, 38, 32, 45], '#c8322c', 1.4); line(g, [38, 38, 32, 45], white, 1.2); });
// 신비: 풀빛 뻗친 머리와 작은 뿔의 노란 도깨비, 방망이. 각성하면 금이 쏟아진다
hero('sinbi', function (g, S) {
  face(g, [18, 12, 16, 3, 22, 7, 25, 1.4, 29, 6.6, 33, 1, 36, 6.6, 40, 1.6, 42, 8, 46, 4, 44, 13], '#3f8a4a');
  oval(g, 31, 21.4, 14.4, 13, '#f2c84a'); face(g, [29.6, 10, 31.4, 4, 33.4, 10], '#f4f0e8');
  dot(g, 29.6, 21.6, 3.2, white); dot(g, 30.2, 22, 1.4, ink); dot(g, 38.8, 21.6, 3.2, white); dot(g, 39.4, 22, 1.4, ink);
  curve(g, 30, 29, 35, 33, 41, 28.6, ink, 0.9); face(g, [33, 30.6, 34.4, 33, 35.8, 31], white);
  if (S.wa) { dot(g, 12, 8, 1.3, gold); dot(g, 51, 6, 1.5, gold); dot(g, 8, 17, 1.1, cream); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -8], ink, 2.8); line(g, [0, 6, 0, -8], brown, 1.4); oval(g, 0, -15, 4.6, 7.6, '#8a5a2c'); dot(g, -3.6, -17, 1, '#d8b070'); dot(g, 3.6, -14, 1, '#d8b070'); dot(g, 0, -20, 1, '#d8b070'); dot(g, -1, -11, 1, '#d8b070');
  if (S.pose === 'atk' || S.wa) { dot(g, -8, -22, 1.6, gold); dot(g, 8, -24, 1.6, gold); dot(g, 0, -27, 1.3, cream); }
}, function (g) { chest(g, '#f2c84a'); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#3f8a4a'); });
// 김독자: 단정한 검은 머리와 흰 겉옷, 책갈피 꽂힌 책. 각성하면 별자리가 뜬다
hero('dokja', function (g, S) {
  hair(g, black); face(g, [22, 13.6, 26, 20, 31, 14, 36, 18.6, 40, 13.6], black);
  if (S.wa) { dot(g, 11, 7, 1.1, white); dot(g, 16, 3, 0.9, sky); dot(g, 50, 4, 1.1, white); dot(g, 54, 11, 0.9, sky); line(g, [11, 7, 16, 3], '#8fd0ff88', 0.6); line(g, [50, 4, 54, 11], '#8fd0ff88', 0.6); }
}, function (g) { cape(g, white); }, function (g, S) {
  face(g, [-6, -13, 6, -13, 6, -2, -6, -2], '#3a3a58'); face(g, [-5, -12, -0.4, -12, -0.4, -3, -5, -3], cream); face(g, [0.4, -12, 5, -12, 5, -3, 0.4, -3], cream);
  line(g, [-4, -10, -1.4, -10], grey, 0.5); line(g, [-4, -8, -1.4, -8], grey, 0.5); line(g, [1.4, -10, 4, -10], grey, 0.5); face(g, [2.6, -13, 4.4, -13, 4.4, -16.6, 3.5, -15.4, 2.6, -16.6], '#3f8fd8');
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -19, 1, white); dot(g, 0, -22, 1.2, sky); dot(g, 7, -19, 1, white); }
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#22222c'); line(g, [32, 39, 32, 46], '#3a3a48', 0.8); });
// ── 법사 ──
// 최종인: 붉은 머리와 안경, 검은 양복, 손바닥의 불. 각성하면 불길이 커진다
hero('jongin', function (g) {
  hair(g, '#c8322c'); face(g, [22, 13.6, 27, 19, 32, 14, 37, 18, 41, 13.6], '#c8322c');
  dot(g, 30.4, 24.4, 3, ink); dot(g, 30.4, 24.4, 2.2, '#f4f8ffcc'); dot(g, 39, 24.4, 3, ink); dot(g, 39, 24.4, 2.2, '#f4f8ffcc'); dot(g, 30.6, 24.6, 0.8, ink); dot(g, 39.2, 24.6, 0.8, ink); line(g, [33.4, 24.4, 36, 24.4], ink, 0.8);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.2, skin); flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1.05 : 0.7, orange, yellow);
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8322c', 1.6); });
// 라이: 고운 검은 머리와 붉은 눈, 십자 귀고리, 교복, 손에 든 라면 그릇. 각성하면 등에 붉은 날개가 돋는다
hero('rai', function (g) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 27, 21, 31, 14.6, 34, 20, 38, 13.6], black);
  eyes(g, red, 1); line(g, [46.6, 27, 46.6, 31], silver, 0.9); line(g, [45.4, 28.4, 47.8, 28.4], silver, 0.9);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [20, 24, 4, 10, 8, 22, 2, 23, 9, 30, 4, 34, 12, 38, 20, 36], '#c8322c'); line(g, [18, 26, 7, 17], '#ff7a6a', 0.8); line(g, [18, 31, 6, 28], '#ff7a6a', 0.8);
}, function (g, S) {
  face(g, [-6, -9, 6, -9, 4.4, -2, -4.4, -2], white); line(g, [-6, -9, 6, -9], '#c8322c', 1.2); curve(g, -3.6, -9.6, -1.6, -12.4, 0.4, -9.6, yellow, 1); curve(g, 0.4, -9.6, 2.4, -12.4, 4.4, -9.6, yellow, 1);
  line(g, [3, -8, 8, -18], ink, 1.2); line(g, [4.6, -8, 9.6, -17], ink, 1.2);
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -18, 1.4, red); dot(g, -2, -22, 1.1, red); dot(g, 2, -19, 0.9, '#ff7a6a'); }
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 44], '#c8322c', 1.2); dot(g, 25.4, 41, 1, gold); });
// 강림: 검은 갓과 검은 옷, 붉은 밧줄. 각성하면 푸른 불이 붙은 칼을 든다
hero('gangrim', function (g) {
  hair(g, black);
  line(g, [8, 12.4, 54, 12.4], ink, 3.6); line(g, [8, 12.4, 54, 12.4], '#2a2a34', 2.2); face(g, [22, 10.6, 40, 10.6, 38, 1.6, 24, 1.6], '#16161e'); line(g, [22.6, 9.4, 39.4, 9.4], '#3a3a48', 0.9);
  line(g, [21, 14, 20, 33], ink, 0.6); line(g, [45, 14, 46, 33], ink, 0.6); dot(g, 20, 34, 0.8, '#c8322c'); dot(g, 46, 34, 0.8, '#c8322c');
  line(g, [27, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1.1);
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  if (S.pose === 'atk' || S.wa) { katana(g, silver, 26); flame(g, 0, -20, 0.6, '#3f8fd8', '#bfe8ff'); flame(g, 0, -10, 0.5, '#3f8fd8', '#bfe8ff'); return; }
  dot(g, 0, -7, 5.2, '#c8322c'); dot(g, 0, -7, 3, '#7a1c20'); dot(g, 0, -7, 1.4, '#c8322c'); curve(g, 4, -4, 8, 0, 6, 7, '#c8322c', 1.6);
}, function (g) { chest(g, '#16161e'); line(g, [26, 38, 32, 45, 38, 38], '#3a3a48', 1.2); line(g, [22, 45.4, 42, 45.4], '#c8322c', 1.3); });
// ── 사교 ──
// 한수영: 검은 단발과 입에 문 사탕 막대, 흰 겉옷, 손의 검은 불꽃. 각성하면 또 하나의 내가 겹친다
hero('sooyoung', function (g, S) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 31, 14.6, 35, 19, 38, 13.6], black);
  line(g, [39, 31.4, 46, 33], ink, 1.6); line(g, [39, 31.4, 46, 33], white, 0.8); dot(g, 38.6, 31.2, 1.1, yellow);
  if (S.wa) { dot(g, 52, 14, 4.6, '#3a2a5aaa'); dot(g, 52.6, 23, 3.6, '#3a2a5a88'); dot(g, 51, 13.6, 0.8, '#b08aff'); dot(g, 53.6, 13.6, 0.8, '#b08aff'); }
}, function (g) { cape(g, white); }, function (g, S) {
  oval(g, 0, -3, 3.2, 3.2, skin); flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1 : 0.68, '#2a2040', '#7a5ad8');
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#22222c'); });
// 프랑켄슈타인: 긴 금발, 분홍 앞치마와 찻주전자. 각성하면 앞치마를 벗고 어둠의 창을 든다
hero('frank', function (g, S) {
  face(g, [15, 35, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 47, 35, 44, 35, 45, 20, 40, 14, 31, 13, 22, 15, 20.6, 35], '#f2d25c');
  if (S.wa) { curve(g, 32, 30.4, 36.6, 34.4, 41.6, 29.6, ink, 0.9); face(g, [34, 31.6, 35, 33.6, 36, 32], white); line(g, [27, 21.4, 33, 23], ink, 1); line(g, [36.6, 23, 42.6, 21.4], ink, 1); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { line(g, [0, 8, 0, -32], ink, 3.2); line(g, [0, 8, 0, -32], '#5a3a8a', 1.8); face(g, [-3.6, -30, 0, -42, 3.6, -30], '#7a4fa8'); curve(g, -5, -20, -9, -27, -3, -32, '#b08aff', 1); curve(g, 5, -16, 9, -23, 3, -29, '#b08aff', 1); return; }
  oval(g, 0, -6, 5.2, 4.4, white); curve(g, 5, -7, 10, -8, 9, -12, ink, 2.2); curve(g, 5, -7, 10, -8, 9, -12, white, 1.1); curve(g, -5, -8, -9, -6, -5, -3.4, ink, 1.6); dot(g, 0, -10.6, 1.1, gold); line(g, [-3, -5, 3, -5], '#3f6fd0', 0.8);
  curve(g, 9.4, -14, 8, -17, 10.6, -19.6, grey, 0.8);
}, function (g, S) {
  chest(g, white); line(g, [32, 39, 32, 44], '#22222c', 1.2);
  if (!S.wa) { face(g, [25, 40, 39, 40, 40, 47, 24, 47], '#ff9db8'); line(g, [25, 40, 28, 38], '#ff9db8', 1.2); line(g, [39, 40, 36, 38], '#ff9db8', 1.2); dot(g, 32, 43.6, 1.3, white); }
});
// 아귀: 뒤로 넘긴 잿빛 머리와 누런 색안경, 어두운 양복, 손에 쥔 화투 한 장. 각성하면 안경이 번뜩인다
hero('agwi', function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], '#4a4a58'); line(g, [24, 8, 38, 7], '#6a6a78', 0.7);
  face(g, [26.4, 22, 34, 22, 33.4, 27, 27, 27], S.wa ? '#ffe98a' : '#c8a04a'); face(g, [35.6, 22, 43.4, 22, 42.8, 27, 36.2, 27], S.wa ? '#ffe98a' : '#c8a04a'); line(g, [34, 23, 35.6, 23], ink, 0.8); line(g, [26.4, 22.6, 20, 21.6], ink, 0.7);
  line(g, [43, 28.6, 45.6, 33], '#a85a4a', 0.8);
  if (S.wa) { line(g, [29, 23, 31.6, 25.6], white, 0.8); line(g, [38.4, 23, 41, 25.6], white, 0.8); }
}, null, function (g, S) {
  face(g, [-3, -3, 3, -3, 3, -13, -3, -13], '#c8322c'); dot(g, 0, -8, 1.4, ink); line(g, [-2, -11.6, 2, -11.6], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -13, -9, -16], cream, 0.9); line(g, [6, -13, 9, -16], cream, 0.9); }
}, function (g) { chest(g, '#3a3a48'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8a04a', 1.8); });
})();
