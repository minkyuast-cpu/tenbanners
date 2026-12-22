// 만화책에서 온 서른 명 둘째 묶음(wi_jjk.js)의 머리와 손. 첫 묶음(wi_opn_art.js)과 같은 붓으로, 한 사람에 하나씩 가장 눈에 띄는 것을 크게 그린다.
//   각성한 모습(S.wa)은 그 사람의 다음 모습으로 달라진다(전기톱 머리, 얼음 날개, 풀어 내린 머리 같은 것).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_JJK_IDS) return;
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
// 이치고: 삐죽한 주황 머리, 찌푸린 눈썹, 제 키만 한 넓적한 칼. 각성하면 가늘고 검은 칼
hero('ichigo', function (g, S) {
  spiky(g, '#f08a2a');
  line(g, [27, 21.6, 33, 22.8], ink, 1.1); line(g, [36.6, 22.8, 42.6, 21.6], ink, 1.1);
  if (S.wa) { curve(g, 11, 12, 6, 5, 12, 1, black, 1.4); curve(g, 51, 12, 56, 5, 50, 1, red, 1.2); }
}, function (g, S) { if (S.wa) cape(g, black); }, function (g, S) {
  if (S.wa) { blade(g, '#16161e', 34, 1.8); line(g, [0.9, 0, 0.9, -33], red, 0.6); line(g, [-3.4, -1, 3.4, -1], ink, 2.6); line(g, [0, 5, 3, 9, 1, 12], grey, 0.9); return; }
  face(g, [-3.4, 3, -3.4, -29, 3, -35, 4.4, 3], '#4a4a58'); line(g, [3.4, 2, 2.6, -32], silver, 1.2);
  line(g, [0, 9, 0, 3], ink, 2.8); line(g, [0, 9, 0, 3], white, 1.5); curve(g, 0, 9, 5, 11, 4, 15, white, 1.1);
}, function (g) { chest(g, black); face(g, [28, 38, 36, 38, 32, 44], white); line(g, [24, 38, 40, 47], '#a8503c', 1.6); });
// 기유: 낮게 묶은 검은 머리, 반쪽씩 다른 겉옷, 물결이 감긴 칼
hero('giyu', function (g, S) {
  face(g, [15, 24, 9, 29, 10, 38, 14.6, 35, 17, 26], black); hair(g, black); face(g, [22, 13.6, 25, 20, 29, 14, 33, 19, 36, 13.6], black);
  eyes(g, '#3f6fd0', 0.9);
  if (S.wa) { curve(g, 9, 14, 4, 7, 11, 2, sky, 1.3); curve(g, 53, 14, 58, 7, 51, 2, sky, 1.3); }
}, null, function (g, S) {
  katana(g, '#6ab0e8', 27);
  curve(g, -6, -8, -9, -16, -2, -20, sky, 1.3); curve(g, 6, -14, 9, -22, 2, -27, sky, 1.3);
  if (S.pose === 'atk' || S.wa) { curve(g, -9, -22, -4, -32, 5, -30, '#bfe8ff', 1.5); dot(g, 6, -30, 1.1, white); }
}, function (g) {
  face(g, [22, 38, 32, 38, 32, 47, 22, 47], '#8a2a3a'); face(g, [32, 38, 42, 38, 42, 47, 32, 47], '#d8c04a');
  face(g, [34, 40, 36.4, 40, 36.4, 42.4, 34, 42.4], '#4f8a4a'); face(g, [38, 43, 40.4, 43, 40.4, 45.4, 38, 45.4], '#4f8a4a'); line(g, [32, 38, 32, 47], ink, 0.6);
});
// 렌고쿠: 끝이 붉은 불꽃 머리, 갈라진 굵은 눈썹, 불꽃 무늬 망토, 불타는 칼
hero('rengoku', function (g, S) {
  face(g, [15, 22, 12, 9, 19, 11, 21, 3, 26, 8, 31, 1.4, 36, 8, 42, 3, 44, 11, 50, 8, 47, 22, 41, 15, 31, 14, 21, 15], '#f2c84a');
  face(g, [12, 9, 15, 13, 17.6, 10.6], red); face(g, [21, 3, 21.6, 8, 24.4, 6.4], red); face(g, [31, 1.4, 29.4, 6, 32.6, 6], red); face(g, [42, 3, 39.6, 6.4, 42.4, 8], red); face(g, [50, 8, 45.4, 10.6, 47.6, 13], red);
  face(g, [16, 20, 14, 31, 18.4, 31, 21, 20], '#f2c84a'); face(g, [14, 31, 16.2, 27, 18.4, 31], red);
  line(g, [26.6, 20, 30, 21.6, 33.4, 20.4], black, 1.5); line(g, [36.4, 20.4, 39.8, 21.6, 43, 20], black, 1.5);
  dot(g, 30.4, 24.4, 1.6, '#f2c84a'); dot(g, 30.4, 24.4, 0.7, red); dot(g, 39, 24.4, 1.6, '#f2c84a'); dot(g, 39, 24.4, 0.7, red);
  if (S.wa) { curve(g, 10, 14, 5, 7, 11, 1.4, orange, 1.4); curve(g, 52, 14, 57, 7, 51, 1.4, orange, 1.4); }
}, function (g) { cape(g, white); face(g, [6, 47, 7.6, 40, 11, 44.6, 13, 38, 16, 44.6, 19, 40, 22, 47], red); face(g, [9, 47, 11, 43, 13.4, 47], yellow); },
function (g, S) {
  katana(g, '#e8503c', 27); line(g, [0.7, -4, 0.7, -26], yellow, 0.6);
  if (S.pose === 'atk' || S.wa) flame(g, 0, -27, 0.8, orange, yellow);
}, function (g) { chest(g, '#2a2a34'); dot(g, 32, 40, 0.9, gold); dot(g, 32, 43, 0.9, gold); dot(g, 32, 46, 0.9, gold); line(g, [22, 38.6, 42, 38.6], white, 1); });
// ── 기병 ──
// 젠이츠: 끝이 주황인 노란 단발, 줄줄 흐르는 눈물. 각성하면 눈을 감고 번개가 튄다
hero('zenitsu', function (g, S) {
  hair(g, '#f2c84a'); face(g, [16, 20, 14.6, 28, 19, 28, 21, 20], '#e8862a'); face(g, [44, 18, 46.4, 27, 43, 28, 42, 20], '#e8862a');
  face(g, [22, 13.6, 25, 19, 28.6, 14, 32, 18.6, 35.6, 14, 39, 18.6, 42, 13.6], '#f2c84a');
  if (S.wa) {
    dot(g, 30.4, 24.4, 2, skin); dot(g, 39, 24.4, 2, skin); curve(g, 28.6, 24.4, 30.4, 25.8, 32.2, 24.4, ink, 0.8); curve(g, 37.2, 24.4, 39, 25.8, 40.8, 24.4, ink, 0.8);
    line(g, [9, 4, 12, 9, 9, 10, 12, 15], yellow, 1.1); line(g, [53, 3, 50, 8, 53, 9, 50, 14], yellow, 1.1);
  } else { line(g, [29, 26.4, 28.4, 32], sky, 1.3); line(g, [40.4, 26.4, 41, 32], sky, 1.3); curve(g, 33, 31, 35.6, 29.6, 38, 31, ink, 0.8); }
}, null, function (g, S) {
  katana(g, silver, 26); line(g, [1, -6, -2, -12, 2, -15, -1, -22], yellow, 1);
  if (S.pose === 'atk' || S.wa) { line(g, [6, -20, 9, -25, 6, -27, 9, -32], yellow, 1.1); dot(g, 0, -27, 1.1, white); }
}, function (g) { chest(g, '#f2c84a'); face(g, [24, 40, 27, 40, 25.5, 43], white); face(g, [30.6, 43, 33.6, 43, 32.1, 46], white); face(g, [37, 40, 40, 40, 38.5, 43], white); line(g, [22, 38.6, 42, 38.6], '#e8862a', 1.2); });
// 요루이치: 높이 묶은 보랏빛 머리, 금빛 눈, 손 위의 검은 고양이. 각성하면 번개를 두른다
hero('yoruichi', function (g, S) {
  face(g, [15, 12, 7, 4, 4, 17, 8, 31, 12.4, 30, 14, 20], '#5a3a8a');
  oval(g, 31, 21.4, 14.4, 13.2, '#a8703c');
  face(g, [16, 21, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 21, 41, 14, 36, 17, 31, 13, 26, 17, 21, 14.6], '#5a3a8a');
  eye2(g, '#f2c84a', 1.7); curve(g, 33, 30.6, 36, 32.4, 39.6, 30.4, ink, 0.8);
  if (S.wa) { line(g, [9, 6, 12, 11, 9, 12, 12, 17], white, 1.1); line(g, [53, 5, 50, 10, 53, 11, 50, 16], white, 1.1); line(g, [30, 0, 32, 3], white, 1); }
}, null, function (g, S) {
  face(g, [-5.4, -3, -6.4, -12.4, -3, -9, 3, -9, 6.4, -12.4, 5.4, -3, 0, -0.6], black); dot(g, -2.2, -6, 0.9, yellow); dot(g, 2.2, -6, 0.9, yellow); dot(g, 0, -3.6, 0.5, pink);
  curve(g, 5, -2, 10, -3, 9, -9, black, 1.4);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -12, -5, -16, -8, -18], white, 1); line(g, [8, -13, 5, -17, 8, -20], white, 1); }
}, function (g) { chest(g, orange); face(g, [22, 38, 26, 38, 25, 47, 22, 47], black); face(g, [42, 38, 38, 38, 39, 47, 42, 47], black); line(g, [26, 44.6, 38, 44.6], white, 1.1); });
// 덴지: 헝클어진 금발과 뾰족한 이, 손에는 잼 바른 빵. 각성하면 머리가 전기톱이 된다
hero('denji', function (g, S) {
  if (S.wa) {
    oval(g, 31, 21, 15, 14.2, orange);
    face(g, [36, 17, 39, 1.4, 44, 1.4, 45, 17], grey); line(g, [44.6, 3, 46.4, 5, 44.8, 7, 46.6, 9, 45, 11, 46.8, 13, 45.2, 15], ink, 0.8);
    face(g, [24, 28, 27, 31, 30, 28, 33, 31, 36, 28, 39, 31, 42, 28, 42, 33, 24, 33], white); line(g, [24, 28, 42, 28], ink, 0.7);
    face(g, [23, 21, 44, 21, 44, 24, 23, 24], '#22222c'); return;
  }
  spiky(g, '#e8c86a'); face(g, [22, 14, 24.6, 19.6, 28, 14.4, 31, 19, 34.6, 14.4], '#e8c86a');
  face(g, [32, 30.4, 33.6, 32.6, 35.2, 30.4, 36.8, 32.6, 38.4, 30.4, 40, 32.6, 41.6, 30.4], white);
}, null, function (g, S) {
  if (S.wa) {
    face(g, [-3, 2, -3, -28, 0, -32, 3, -28, 3, 2], grey); face(g, [-4.4, 4, 4.4, 4, 4.4, -2, -4.4, -2], orange);
    for (var i = 0; i < 6; i++) { dot(g, -3.6, -4 - i * 4.4, 0.8, ink); dot(g, 3.6, -6 - i * 4.4, 0.8, ink); }
    return;
  }
  face(g, [-5.4, -13, 5.4, -13, 5.4, -3, -5.4, -3], '#e8c88a'); face(g, [-4, -11.6, 4, -11.6, 4, -4.4, -4, -4.4], cream); dot(g, -0.6, -8, 2.4, red); dot(g, 1.4, -7, 1.4, red);
}, function (g) { chest(g, white); line(g, [32, 38.6, 31, 46.6], black, 1.8); dot(g, 36.6, 42, 1.6, ink); dot(g, 36.6, 42, 0.8, grey); line(g, [36.6, 43.6, 37.4, 46.6], ink, 0.7); });
// ── 비병 ──
// 미카사: 턱까지 오는 검은 머리, 목에 감은 붉은 목도리, 풀빛 망토, 두 자루 칼
hero('mikasa', function (g, S) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 26, 21, 30, 14, 34, 20, 37.6, 13.6], black);
  if (S.wa) line(g, [40, 27.4, 43, 28.6], '#a83a3a', 0.8);
}, function (g) { cape(g, '#4a6b52'); }, function (g, S) {
  line(g, [-2, 4, -6, -24], ink, 2.6); line(g, [-2, 4, -6, -24], silver, 1.3); line(g, [2, 4, 6, -24], ink, 2.6); line(g, [2, 4, 6, -24], silver, 1.3);
  for (var i = 1; i < 5; i++) { line(g, [-2.4 - i * 0.8, 4 - i * 5.6, -1.2 - i * 0.8, 4 - i * 5.6], ink, 0.5); line(g, [2.4 + i * 0.8, 4 - i * 5.6, 1.2 + i * 0.8, 4 - i * 5.6], ink, 0.5); }
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -22, -12, -26], cream, 1); line(g, [9, -22, 12, -26], cream, 1); }
}, function (g) { chest(g, '#c8a878'); face(g, [21, 36, 43, 36, 43.6, 41.4, 20.4, 41.4], red); face(g, [24, 41, 29.4, 41, 28.4, 47, 24, 47], red); line(g, [22, 38.6, 42, 38.6], '#a82a24', 0.7); });
// 히츠가야: 삐죽한 흰 머리와 청록 눈, 풀빛 띠. 각성하면 등에 얼음 날개가 돋는다
hero('hitsugaya', function (g) {
  spiky(g, white); eyes(g, '#3fb0c0', 1);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [20, 24, 4, 12, 8, 23, 2, 24, 9, 30, 4, 33, 12, 37, 20, 35], sky); line(g, [18, 26, 7, 18], white, 0.8); line(g, [18, 30, 6, 27], white, 0.8); line(g, [18, 33, 9, 34], white, 0.8);
}, function (g, S) {
  katana(g, silver, 26); star(g, 0, -1, 2.6, gold);
  face(g, [-6, -16, -3.4, -21, -1, -16, -3.4, -12], sky); line(g, [-3.4, -20, -3.4, -13], white, 0.6);
  if (S.pose === 'atk' || S.wa) { face(g, [3, -24, 5.4, -29, 8, -24, 5.4, -20], sky); dot(g, 0, -29, 1, white); }
}, function (g) { chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white); line(g, [24, 39, 40, 46], '#3fb0c0', 1.8); star(g, 32, 42.4, 1.8, gold); });
// 머스탱: 앞으로 내린 검은 머리, 푸른 군복, 붉은 무늬의 흰 장갑. 각성하면 손끝에서 불이 터진다
hero('mustang', function (g) {
  hair(g, black); face(g, [22, 13.6, 24, 21, 28, 14.6, 31, 20, 35, 14, 39, 18, 42, 13.6], black);
}, null, function (g, S) {
  oval(g, 0, -5, 4, 4.4, white); dot(g, 0, -5, 2.2, red); dot(g, 0, -5, 1.4, white); line(g, [-1.2, -5.8, 1.2, -5.8, 0, -3.8, -1.2, -5.8], red, 0.5);
  line(g, [1, -9, 3.6, -14], ink, 2.2); line(g, [1, -9, 3.6, -14], white, 1.1); line(g, [-2, -9, -1, -13], ink, 2.2); line(g, [-2, -9, -1, -13], white, 1.1);
  dot(g, 2, -16, 1, yellow);
  if (S.pose === 'atk' || S.wa) flame(g, 3, -19, 0.8, orange, yellow);
}, function (g) { chest(g, '#2f4fa8'); line(g, [22, 38.6, 42, 38.6], gold, 1.2); line(g, [28, 38, 28, 47], gold, 0.9); dot(g, 24.6, 41, 0.9, gold); curve(g, 30, 42, 34, 45.6, 38, 42, silver, 0.8); dot(g, 38, 42.6, 1.3, silver); });
// ── 해병 ──
// 알폰스: 뿔과 흰 술이 달린 투구, 빛나는 눈, 가슴에서 내다보는 고양이. 각성하면 손에 연성의 빛
hero('alphonse', function (g, S) {
  curve(g, 17, 8, 7, 10, 6, 22, ink, 3.6); curve(g, 17, 8, 7, 10, 6, 22, white, 2.2);
  oval(g, 31, 20.6, 15, 14, '#9aa4b8'); face(g, [29, 7, 31, 1.4, 33, 7], '#9aa4b8');
  face(g, [24, 20.6, 45, 20.6, 44, 25.4, 25, 25.4], ink); dot(g, 30.4, 23, 1.1, S.wa ? red : white); dot(g, 39, 23, 1.1, S.wa ? red : white);
  face(g, [29, 28.6, 43, 28.6, 42, 33.6, 30, 33.6], '#5a6478'); line(g, [32.6, 29, 32.6, 33.2], ink, 0.7); line(g, [36, 29, 36, 33.2], ink, 0.7); line(g, [39.4, 29, 39.4, 33.2], ink, 0.7);
  line(g, [20, 15, 44, 15], '#5a6478', 0.9);
}, null, function (g, S) {
  fist(g, '#9aa4b8', 1.15); line(g, [-5, -1.4, 5, -1.4], '#5a6478', 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -11, -4, -15, -7, -17], sky, 1); line(g, [7, -11, 4, -15, 7, -18], sky, 1); dot(g, 0, -15, 1, white); }
}, function (g) {
  chest(g, '#9aa4b8'); line(g, [22, 41.6, 42, 41.6], '#5a6478', 0.9);
  face(g, [28.4, 44, 28, 39.6, 30.4, 41.4, 33.6, 41.4, 36, 39.6, 35.6, 44, 32, 46], white); dot(g, 30.6, 43, 0.5, ink); dot(g, 33.4, 43, 0.5, ink);
});
// 토도: 위로 묶은 머리, 눈을 지나는 흉터, 맨몸, 마주 친 손뼉. 각성하면 검은 불꽃이 튄다
hero('todo', function (g, S) {
  hair(g, black); face(g, [26, 8, 23, 1.4, 29, 3.6, 31, 1, 33.4, 3.6, 38, 1.4, 36, 8], black);
  line(g, [37.6, 17, 40.4, 30], '#8a3a3a', 0.9); line(g, [27, 21.4, 33, 22.6], ink, 1.3);
  if (S.wa) { line(g, [10, 6, 13, 10, 10, 12], ink, 1.2); line(g, [10.4, 6.4, 13, 10], red, 0.5); line(g, [52, 5, 49, 9, 52, 11], ink, 1.2); }
}, null, function (g, S) {
  oval(g, -2.6, -7, 3, 4.6, '#e8b890', -0.2); oval(g, 2.6, -7, 3, 4.6, '#e8b890', 0.2);
  line(g, [0, -14, 0, -18], cream, 1); line(g, [-5, -13, -8, -16], cream, 1); line(g, [5, -13, 8, -16], cream, 1);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -8, -12, -11, -9, -13], ink, 1.2); line(g, [9, -8, 12, -11, 9, -14], ink, 1.2); dot(g, 0, -20, 1, red); }
}, function (g) { chest(g, '#e8b890'); line(g, [32, 38, 32, 44], '#b88a68', 0.8); curve(g, 24, 41, 28, 43.4, 32, 41.4, '#b88a68', 0.8); curve(g, 32, 41.4, 36, 43.4, 40, 41, '#b88a68', 0.8); face(g, [22, 44.6, 42, 44.6, 42, 47, 22, 47], '#4a3a6a'); });
// 판다: 판다 얼굴 그대로. 각성하면 잿빛 털에 성난 눈썹의 고릴라
hero('panda', function (g, S) {
  var fur = S.wa ? '#b8b8c4' : white;
  dot(g, 19, 9, 5, black); dot(g, 43, 9, 5, black);
  oval(g, 31, 20.6, 15, 14, fur);
  oval(g, 29.6, 24, 3.6, 4.2, black, -0.3); oval(g, 39.4, 24, 3.6, 4.2, black, 0.3); dot(g, 30.2, 24, 1, white); dot(g, 39, 24, 1, white);
  oval(g, 35, 29.4, 2, 1.4, black); curve(g, 32.6, 31.6, 35, 33.4, 37.4, 31.6, ink, 0.8);
  if (S.wa) { line(g, [26, 19, 33, 21.4], ink, 1.6); line(g, [36.6, 21.4, 43.4, 19], ink, 1.6); }
}, null, function (g, S) {
  oval(g, 0, -5, 5, 5.2, black); dot(g, 0, -4, 1.8, pink); dot(g, -2.4, -7.6, 0.9, pink); dot(g, 0, -8.6, 0.9, pink); dot(g, 2.4, -7.6, 0.9, pink);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -11, -10, -14], cream, 1.1); line(g, [7, -11, 10, -14], cream, 1.1); line(g, [0, -13, 0, -17], cream, 1.1); }
}, function (g, S) { chest(g, S.wa ? '#b8b8c4' : white); face(g, [22, 38, 42, 38, 42, 41.6, 22, 41.6], black); });
// ── 창병 ──
// 뱌쿠야: 흰 머리 장식을 꽂은 긴 검은 머리, 값비싼 목도리, 꽃잎으로 흩어지는 칼
hero('byakuya', function (g) {
  longhair(g, black);
  face(g, [21.6, 7.4, 27.6, 5.6, 28.4, 9, 22.4, 10.8], white); face(g, [28.6, 5.4, 34, 5, 34.4, 8.4, 29, 9], white); face(g, [42.4, 12.6, 45.4, 12.6, 46, 23, 43, 23], white);
  line(g, [27, 21.6, 33, 22.4], ink, 1); line(g, [36.6, 22.4, 42.6, 21.6], ink, 1);
}, null, function (g, S) {
  line(g, [0, 4, 0, -12], ink, 3); line(g, [0, 4, 0, -12], silver, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3);
  dot(g, -1, -15, 1.2, pink); dot(g, 2, -18, 1.2, pink); dot(g, -2.6, -21, 1.1, pink); dot(g, 1, -24, 1, pink); dot(g, 4, -27, 0.9, '#ffd0e0');
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -17, 1.1, pink); dot(g, 8, -21, 1.1, pink); dot(g, -5, -27, 1, '#ffd0e0'); dot(g, 6, -31, 1, pink); dot(g, -9, -24, 0.8, pink); dot(g, 0, -31, 0.9, '#ffd0e0'); }
}, function (g) { chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white); face(g, [23, 36, 41, 36, 41.6, 40.6, 22.4, 40.6], '#e8f0f8'); line(g, [24, 38.4, 40, 38.4], '#b8c8d8', 0.6); });
// 에드워드: 삐죽 선 한 가닥과 땋은 금발, 붉은 겉옷, 칼날을 세운 쇠 팔. 각성하면 연성의 빛
hero('edward', function (g, S) {
  face(g, [15, 22, 10, 26, 11, 35, 15, 33, 17, 25], '#f2d25c');
  hair(g, '#f2d25c'); locks(g, '#f2d25c'); line(g, [32, 13, 32.6, 20], '#c8a868', 0.6);
  curve(g, 31, 6.4, 30, 1.6, 35, 1.4, ink, 2.6); curve(g, 31, 6.4, 30, 1.6, 35, 1.4, '#f2d25c', 1.4);
  if (S.wa) { line(g, [9, 6, 12, 10, 9, 12, 12, 16], sky, 1); line(g, [53, 5, 50, 9, 53, 11], sky, 1); }
}, function (g) { cape(g, '#c8322c'); }, function (g, S) {
  oval(g, 0, -4, 3.8, 4.2, silver); line(g, [-3, -5, 3, -5], steel, 0.8); line(g, [-3, -2.6, 3, -2.6], steel, 0.8);
  face(g, [-1.6, -7, 0.6, -23, 2.6, -7], silver); line(g, [0.6, -21, 1.6, -8], white, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -12, -3.4, -16, -6, -18, -3.4, -22], sky, 1); line(g, [6, -13, 3.6, -17, 6.4, -19], sky, 1); }
}, function (g) { chest(g, '#c8322c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], black); line(g, [28.6, 39.4, 35.4, 39.4], silver, 1.2); });
// 엘빈: 단정한 가르마의 금발과 짙은 눈썹, 풀빛 망토, 높이 든 칼. 각성하면 돌격의 외침
hero('erwin', function (g, S) {
  hair(g, '#e8d08a'); line(g, [26, 6.6, 28.6, 13.6], '#b89a58', 0.8);
  line(g, [27, 20.8, 33, 21.6], '#8a6a3a', 1.6); line(g, [36.6, 21.6, 42.6, 20.8], '#8a6a3a', 1.6);
  if (S.wa) { line(g, [47, 27, 52, 25], cream, 1.1); line(g, [47, 30, 53, 30], cream, 1.1); line(g, [47, 33, 52, 35], cream, 1.1); }
}, function (g) { cape(g, '#4a6b52'); }, function (g, S) {
  line(g, [0, 4, 0, -28], ink, 2.6); line(g, [0, 4, 0, -28], silver, 1.3); line(g, [-3, -1, 3, -1], ink, 2.4); line(g, [-3, -1, 3, -1], steel, 1.2);
  for (var i = 1; i < 5; i++) line(g, [-0.9, -1 - i * 5.4, 0.9, -1 - i * 5.4], ink, 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -26, -8, -30], cream, 1); line(g, [5, -26, 8, -30], cream, 1); line(g, [0, -30, 0, -34], cream, 1); }
}, function (g) { chest(g, '#c8a878'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 42], ink, 0.7); dot(g, 32, 42.4, 1.3, '#3f8a5a'); line(g, [24, 38, 24, 47], '#5a3a26', 1); line(g, [40, 38, 40, 47], '#5a3a26', 1); });
// ── 궁병 ──
// 노바라: 주황빛 단발, 망치와 못. 각성하면 못 박힌 짚 인형
hero('nobara', function (g) {
  hair(g, '#c87a3a'); locks(g, '#c87a3a'); face(g, [22, 13.6, 30, 14, 34, 19, 37, 13.6], '#c87a3a');
}, null, function (g, S) {
  line(g, [0, 8, 0, -12], ink, 2.8); line(g, [0, 8, 0, -12], brown, 1.4); face(g, [-5.4, -17, 5.4, -17, 5.4, -11, -5.4, -11], '#3a3a48');
  line(g, [8, -6, 8, -13], ink, 1.6); line(g, [8, -6, 8, -13], silver, 0.8); line(g, [6.4, -13, 9.6, -13], silver, 1.1);
  if (S.pose === 'atk' || S.wa) {
    oval(g, -8, -22, 2.2, 2.2, '#d8c08a'); face(g, [-10, -20, -6, -20, -6.6, -13, -9.4, -13], '#d8c08a'); line(g, [-12, -18, -4, -18], '#d8c08a', 1.4);
    line(g, [-8, -19, -4.4, -24], ink, 1.4); line(g, [-8, -19, -4.4, -24], silver, 0.7);
  }
}, function (g) { chest(g, '#22222c'); dot(g, 36, 40.6, 1.4, gold); line(g, [22, 45.4, 42, 45.4], brown, 1.5); line(g, [27, 38, 32, 43, 37, 38], '#3a3a48', 0.8); });
// 아키: 위로 묶은 검은 머리, 검은 양복과 넥타이, 여우 꼴을 만든 손. 각성하면 큰 여우가 나온다
hero('aki', function (g) {
  hair(g, black); face(g, [28, 7, 25.6, 1.4, 30, 3.4, 32, 1, 34, 3.6, 36, 1.6, 35, 7], black);
  dot(g, 46.4, 27, 0.7, silver); dot(g, 46.6, 29.4, 0.7, silver);
}, function (g) { line(g, [22, 42, 10, 12], ink, 3); line(g, [22, 42, 10, 12], '#3a3a48', 1.6); line(g, [8.6, 16, 14.4, 13.6], gold, 1.8); },
function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-8, -12, -10, -25, -4.6, -20, 4.6, -20, 10, -25, 8, -12, 0, -6], orange); face(g, [-3.4, -13, 3.4, -13, 0, -8], white);
    dot(g, -3.6, -16, 0.9, ink); dot(g, 3.6, -16, 0.9, ink); dot(g, 0, -8.4, 0.8, ink);
  }
  oval(g, 0, -3, 3.4, 3.4, skin); line(g, [-2, -5, -3, -10.6], ink, 2.2); line(g, [-2, -5, -3, -10.6], skin, 1.1); line(g, [2, -5, 3, -10.6], ink, 2.2); line(g, [2, -5, 3, -10.6], skin, 1.1);
  line(g, [0, -4, 4.6, -4.6], ink, 2.2); line(g, [0, -4, 4.6, -4.6], skin, 1.1);
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], black, 1.8); });
// 이누마키: 일자로 자른 밝은 머리, 입을 가린 높은 깃, 확성기. 각성하면 깃을 내리고 입가의 무늬가 보인다
hero('inumaki', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43.6, 17, 31, 16, 18.6, 17], '#e8e0c8');
  eyes(g, '#7a5aa8', 0.9);
  if (S.wa) {
    dot(g, 31.4, 31.4, 1.4, '#7a4fa8'); dot(g, 31.4, 31.4, 0.6, skin); dot(g, 41.6, 31.4, 1.4, '#7a4fa8'); dot(g, 41.6, 31.4, 0.6, skin);
    face(g, [34, 31, 35, 33.4, 36, 31], white); face(g, [37, 31, 38, 33.4, 39, 31], white); line(g, [33.4, 31, 39.6, 31], ink, 0.6);
  } else { face(g, [25, 28.6, 46, 28.6, 46, 37, 25, 37], '#2a2a34'); line(g, [25.4, 29, 45.6, 29], '#4a4a58', 0.8); line(g, [35.6, 29, 35.6, 37], '#4a4a58', 0.7); }
}, null, function (g, S) {
  face(g, [-3, -3, -3, -9, 6, -14, 6, 2], white); face(g, [6, -14, 8, -14, 8, 2, 6, 2], red); face(g, [-5.4, -8, -3, -8, -3, -4, -5.4, -4], grey);
  if (S.pose === 'atk' || S.wa) { curve(g, 10, -12, 13, -6, 10, 0, '#7a4fa8', 1.1); curve(g, 13, -15, 17, -6, 13, 3, '#7a4fa8', 0.9); }
}, function (g) { chest(g, '#2a2a34'); dot(g, 36, 41, 1.3, gold); line(g, [32, 38, 32, 47], '#4a4a58', 0.8); });
// ── 승려 ──
// 아카자: 짧은 분홍 머리, 얼굴과 몸의 푸른 줄무늬, 노란 눈. 각성하면 발밑의 눈꽃 나침반이 손에 뜬다
hero('akaza', function (g) {
  face(g, [16, 20, 15, 10, 20, 11, 22, 5, 27, 9, 31, 4, 35, 9, 40, 5, 42, 11, 47, 10, 46, 20, 40, 14, 31, 13, 22, 14], '#f08ab0');
  dot(g, 30.4, 24.4, 1.8, '#5a9ad8'); dot(g, 30.4, 24.4, 0.9, yellow); dot(g, 39, 24.4, 1.8, '#5a9ad8'); dot(g, 39, 24.4, 0.9, yellow);
  line(g, [23, 27.6, 27.6, 27.6], '#2f4fa8', 1); line(g, [23.6, 30, 27, 30], '#2f4fa8', 1); line(g, [41.6, 27.6, 45.4, 27.6], '#2f4fa8', 1); line(g, [41.6, 30, 44.8, 30], '#2f4fa8', 1);
  line(g, [31, 16, 38, 16], '#2f4fa8', 0.9); line(g, [32.4, 18, 36.6, 18], '#2f4fa8', 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; line(g, [0, -14, Math.cos(a) * 9, -14 + Math.sin(a) * 9], sky, 1); dot(g, Math.cos(a) * 9, -14 + Math.sin(a) * 9, 0.9, white); } }
  fist(g, skin, 1); line(g, [-4, -3.4, 4, -3.4], '#2f4fa8', 1); line(g, [-4, -1.4, 4, -1.4], '#2f4fa8', 1);
}, function (g) { chest(g, skin); face(g, [22, 38, 27, 38, 25.6, 47, 22, 47], '#8a4a8a'); face(g, [42, 38, 37, 38, 38.4, 47, 42, 47], '#8a4a8a'); line(g, [28.6, 41, 35.4, 41], '#2f4fa8', 1); line(g, [28.6, 43.6, 35.4, 43.6], '#2f4fa8', 1); line(g, [32, 38.6, 32, 47], '#2f4fa8', 0.8); });
// 네즈코: 끝이 주황인 긴 검은 머리, 분홍 리본, 입에 문 대나무. 각성하면 이마에 뿔이 돋는다
hero('nezuko', function (g, S) {
  longhair(g, black); face(g, [14, 41, 16.8, 35, 19.6, 41], orange); face(g, [44.4, 41, 46.2, 35, 48, 41], orange);
  face(g, [19, 9.6, 14.6, 6, 15.6, 12.6], pink); face(g, [19, 9.6, 23.4, 5.6, 23.6, 12], pink); dot(g, 19, 9.6, 1, '#d86a8a');
  eyes(g, '#e86a9a', 1);
  face(g, [29.4, 29.4, 44, 29.4, 44, 33, 29.4, 33], leaf); line(g, [34, 29.6, 34, 32.8], green, 0.7); line(g, [39.4, 29.6, 39.4, 32.8], green, 0.7); line(g, [29.4, 31.2, 22.4, 28.6], red, 0.8);
  if (S.wa) { face(g, [39, 13.6, 41.6, 5.6, 43, 13.6], white); line(g, [24.6, 19, 27.6, 21.6], '#c8322c', 0.9); line(g, [42, 19, 45, 21.6], '#c8322c', 0.9); }
}, function (g) { cape(g, '#3a2a2a'); }, function (g, S) {
  oval(g, 0, -3, 3.2, 3.2, skin);
  flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1 : 0.65, '#ff7ab8', '#ffd0e8');
}, function (g) { chest(g, '#f4a8bc'); line(g, [26, 38, 32, 44, 38, 38], '#d87a9a', 0.9); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#c8322c'); dot(g, 26, 45, 1, white); dot(g, 32, 45, 1, white); dot(g, 38, 45, 1, white); });
// 요르: 가슴까지 내려온 옆머리, 금빛 머리띠와 흰 꽃, 긴 바늘. 각성하면 두 자루를 엇갈려 든다
hero('yor', function (g, S) {
  hair(g, black); face(g, [16, 20, 13, 38, 18, 38, 21, 20], black); face(g, [44, 18, 47, 38, 43.4, 38, 42, 20], black);
  curve(g, 19, 12.6, 31, 8, 44, 12.6, gold, 1.5); dot(g, 21, 11.6, 2.2, white); dot(g, 21, 11.6, 0.9, '#f4c4d0');
  eyes(g, '#d8342c', 0.9);
  if (S.wa) { dot(g, 44, 27, 0.9, red); dot(g, 45.6, 29.4, 0.7, red); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -31], ink, 2); line(g, [0, 6, 0, -31], gold, 0.9); dot(g, 0, 7, 2, ink); dot(g, 0, 7, 1.1, skin); line(g, [-1.6, -4, 1.6, -4], ink, 1.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, 2, 7, -27], ink, 2); line(g, [-8, 2, 7, -27], gold, 0.9); dot(g, 7.4, -28, 0.9, red); }
}, function (g) { chest(g, '#22222c'); face(g, [27, 38, 37, 38, 32, 44.6], skin); dot(g, 32, 45.6, 1.4, red); line(g, [22, 38.6, 26, 38.6], red, 1); line(g, [38, 38.6, 42, 38.6], red, 1); });
// ── 신관 ──
// 우노하나: 앞으로 땋아 내린 머리와 감은 눈의 웃음, 손 위의 가오리. 각성하면 머리를 풀고 눈을 뜬다
hero('unohana', function (g, S) {
  if (S.wa) { longhair(g, black); line(g, [27, 21.6, 33, 22.6], ink, 1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1); return; }
  hair(g, black); locks(g, black);
  dot(g, 30.4, 24.4, 2, skin); dot(g, 39, 24.4, 2, skin); curve(g, 28.6, 24.6, 30.4, 23, 32.2, 24.6, ink, 0.8); curve(g, 37.2, 24.6, 39, 23, 40.8, 24.6, ink, 0.8);
  curve(g, 33, 30.6, 35.6, 32.4, 38.4, 30.6, ink, 0.7);
}, null, function (g, S) {
  if (S.wa) { katana(g, '#c8322c', 27); line(g, [-5, -22, -8, -26], red, 1); line(g, [5, -22, 8, -26], red, 1); return; }
  face(g, [0, -15, 8, -8, 0, -3, -8, -8], '#5ab8a8'); line(g, [0, -3, 0, 4], ink, 1.6); line(g, [0, -3, 0, 4], '#5ab8a8', 0.8); dot(g, 0, -10, 1.3, white); dot(g, 0.3, -10, 0.6, ink);
  curve(g, -6, -8, 0, -6, 6, -8, '#3a8a7a', 0.7);
}, function (g, S) {
  chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white);
  if (S.wa) { line(g, [30, 40, 34, 43], '#a83a3a', 0.9); return; }
  line(g, [32, 36, 32, 47], ink, 3.4); line(g, [32, 36, 32, 47], black, 2.2); line(g, [30.8, 39.4, 33.2, 40.6], '#4a4a58', 0.6); line(g, [30.8, 42.4, 33.2, 43.6], '#4a4a58', 0.6); line(g, [30.8, 45.4, 33.2, 46.6], '#4a4a58', 0.6);
});
// 아냐: 분홍 머리 양쪽의 검은 뿔 장식, 풀빛 눈, 손에 든 땅콩. 각성하면 그 얼굴이 된다
hero('anya', function (g, S) {
  hair(g, '#f4a8bc'); locks(g, '#f4a8bc');
  face(g, [18.6, 10, 15, 2.4, 23, 6.4], black); dot(g, 16, 3.6, 1, gold); face(g, [43.4, 10, 47, 2.4, 39, 6.4], black); dot(g, 46, 3.6, 1, gold);
  eyes(g, '#4fa86a', 1);
  if (S.wa) {
    face(g, [27.6, 21.6, 33.2, 21.6, 33.2, 24, 27.6, 24], skin); face(g, [36.2, 21.6, 41.8, 21.6, 41.8, 24, 36.2, 24], skin); line(g, [27.8, 24, 33, 24], ink, 0.8); line(g, [36.4, 24, 41.6, 24], ink, 0.8);
    curve(g, 32.4, 30.4, 37, 33.6, 40.6, 29.6, ink, 0.9);
  }
}, null, function (g, S) {
  oval(g, 0, -5, 3, 2.8, '#d8b070'); oval(g, 0, -9.6, 2.6, 2.6, '#d8b070'); line(g, [-1.4, -6, 1.4, -4.4], '#a8803c', 0.5); line(g, [-1.2, -10.4, 1.2, -9], '#a8803c', 0.5);
  if (S.pose === 'atk' || S.wa) { star(g, -6, -15, 2, yellow); star(g, 6, -17, 2.4, yellow); star(g, 0, -21, 1.6, cream); }
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 43], white); line(g, [24, 38.6, 32, 46, 40, 38.6], gold, 1.1); dot(g, 32, 44, 1.1, red); });
// 레오리오: 짧게 세운 머리, 작고 둥근 색안경, 십자 그려진 가방. 각성하면 빛 속에서 주먹이 나온다
hero('leorio', function (g) {
  face(g, [17, 20, 17, 10, 21, 6, 26, 7, 29, 3.6, 33, 7, 37, 3.6, 40, 7, 44, 6, 45.6, 11, 46, 20, 40, 14, 31, 13, 22, 14], black);
  dot(g, 30.4, 24.6, 2.7, ink); dot(g, 30.4, 24.6, 1.9, '#4a5a7a'); dot(g, 39, 24.6, 2.7, ink); dot(g, 39, 24.6, 1.9, '#4a5a7a'); line(g, [33, 24.4, 36.4, 24.4], ink, 0.8); line(g, [27.8, 24, 21, 22.6], ink, 0.7);
}, null, function (g, S) {
  face(g, [-7, -11, 7, -11, 7, -1, -7, -1], '#7a4a2c'); curve(g, -3, -11, 0, -15.6, 3, -11, ink, 1.4); line(g, [0, -8.6, 0, -3.4], white, 1.6); line(g, [-2.6, -6, 2.6, -6], white, 1.6);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -22, 5.6, '#8fd0ff66'); oval(g, 0, -22, 3.4, 3.4, skin); line(g, [-1.6, -24, -1.6, -21], ink, 0.5); line(g, [0.6, -24.4, 0.6, -21], ink, 0.5); }
}, function (g) { chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8a04a', 1.6); });
// ── 법사 ──
// 메구미: 성게처럼 삐죽한 검은 머리, 손 그림자에서 나온 흰 개. 각성하면 검은 개도 함께
hero('megumi', function (g) {
  face(g, [15, 23, 8, 21, 14, 18, 8, 13, 16, 13, 13, 6, 19, 9, 20, 2, 26, 7, 31, 1, 36, 7, 42, 2, 44, 9, 50, 6, 48, 13, 54, 14, 48, 18, 47, 23, 41, 15, 36, 17.6, 31, 14, 26, 17.6, 21, 15], black);
  eyes(g, '#3f6f8a', 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [2, -6, 1, -14, 5, -11, 9, -14, 13, -8, 15, -6, 11, -3, 5, -2], black); dot(g, 8, -8.6, 0.7, white); face(g, [7, -13, 8.6, -10.6, 9.6, -13], white); }
  face(g, [-7, -4, -8, -12, -4, -9, 0, -12, 4, -6, 6.6, -4, 3, -1, -3, 0], white); dot(g, -1, -6.6, 0.7, ink); dot(g, 5.6, -4.4, 0.7, ink); face(g, [-2, -11, -0.4, -8.6, 0.6, -11], red);
}, function (g) { chest(g, '#22222c'); face(g, [27, 38, 37, 38, 37, 35, 27, 35], '#22222c'); dot(g, 36, 41, 1.3, gold); line(g, [32, 38, 32, 47], '#3a3a48', 0.8); });
// 죠고: 외눈과 화산 머리, 검은 이. 각성하면 분화구에서 불이 솟는다
hero('jogo', function (g, S) {
  oval(g, 31, 21.4, 14.6, 13.6, '#8a8a94'); face(g, [21, 11, 24.6, 3, 37.4, 3, 41, 11], '#4a4448'); line(g, [25.6, 3.6, 36.4, 3.6], S.wa ? yellow : orange, 1.6);
  dot(g, 17.4, 25, 1.9, '#c8a878'); dot(g, 45.4, 24, 1.6, '#c8a878');
  dot(g, 35, 22.4, 4.6, ink); dot(g, 35, 22.4, 3.8, white); dot(g, 35.6, 22.4, 1.8, ink); line(g, [29.6, 17, 40.4, 17.6], ink, 1.2);
  face(g, [28.6, 30, 42, 30, 41, 34, 29.6, 34], black); line(g, [32, 30.2, 32, 33.8], white, 0.6); line(g, [35.2, 30.2, 35.2, 33.8], white, 0.6); line(g, [38.4, 30.2, 38.4, 33.8], white, 0.6);
  if (S.wa) flame(g, 31, 3, 0.75, orange, yellow);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.4, '#8a8a94');
  flame(g, 0, -8, S.pose === 'atk' || S.wa ? 0.95 : 0.6, orange, yellow);
}, function (g) { chest(g, '#22222c'); dot(g, 25.6, 41, 1, white); dot(g, 30, 44.6, 1, white); dot(g, 36, 41.6, 1, white); dot(g, 39.6, 45, 1, white); face(g, [24, 36.6, 40, 36.6, 40.6, 39.4, 23.4, 39.4], orange); });
// 루키아: 끝이 뻗친 검은 단발과 눈 사이로 내려온 한 가닥, 온통 흰 칼. 각성하면 옷이 눈처럼 희어지고 얼음꽃이 핀다
hero('rukia', function (g, S) {
  hair(g, black); face(g, [15, 20, 11, 30, 17, 31.4, 20.6, 22], black); face(g, [45, 20, 49.6, 29, 44, 31.4, 42, 22], black);
  line(g, [34.4, 13, 35, 23], ink, 1.6);
  eyes(g, '#7a5aa8', 0.9);
  if (S.wa) { star(g, 21, 10, 3, white); dot(g, 21, 10, 0.9, sky); dot(g, 12, 6, 1, white); dot(g, 51, 6, 1.1, white); dot(g, 8, 16, 0.8, sky); dot(g, 54, 16, 0.8, sky); }
}, null, function (g, S) {
  blade(g, white, 26, 1.8); line(g, [-3.4, -1, 3.4, -1], ink, 2.6); line(g, [-3.4, -1, 3.4, -1], white, 1.4);
  curve(g, 0, 5, 6, 8, 5, 14, ink, 2); curve(g, 0, 5, 6, 8, 5, 14, white, 1);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, -20, 1.1, sky); dot(g, 5, -24, 1.1, sky); dot(g, -3, -28, 0.9, white); dot(g, 4, -14, 0.8, white); }
}, function (g, S) { chest(g, S.wa ? white : black); line(g, [26, 38, 32, 45, 38, 38], S.wa ? sky : white, 1.4); line(g, [22, 45.6, 42, 45.6], S.wa ? '#c8e8ff' : white, 1.2); });
// ── 사교 ──
// 마키마: 뒤로 땋은 붉은 머리, 동그라미가 겹친 눈, 겨눈 손가락. 각성하면 손끝에서 사슬이 늘어진다
hero('makima', function (g, S) {
  face(g, [15, 20, 9, 26, 8, 40, 12.4, 44, 14, 32, 17, 24], '#d86a6a'); line(g, [9.6, 29, 13.6, 31], '#a84a4a', 0.7); line(g, [9, 34, 13.4, 36], '#a84a4a', 0.7); line(g, [9.6, 39, 13, 41], '#a84a4a', 0.7);
  hair(g, '#d86a6a'); face(g, [22, 13.6, 25, 20.6, 29, 14, 33, 19.6, 37, 13.6], '#d86a6a'); locks(g, '#d86a6a');
  dot(g, 30.4, 24.4, 1.9, yellow); dot(g, 30.4, 24.4, 1.2, '#c85a2a'); dot(g, 30.4, 24.4, 0.6, yellow); dot(g, 39, 24.4, 1.9, yellow); dot(g, 39, 24.4, 1.2, '#c85a2a'); dot(g, 39, 24.4, 0.6, yellow);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.2, skin); line(g, [0.6, -5, 4, -13], ink, 2.4); line(g, [0.6, -5, 4, -13], skin, 1.2); line(g, [-2, -5, -3, -8.6], ink, 2.2); line(g, [-2, -5, -3, -8.6], skin, 1.1);
  if (S.pose === 'atk' || S.wa) { line(g, [4.6, -15, 6, -19], cream, 1); line(g, [6.6, -13.6, 10, -15.6], cream, 1); for (var i = 0; i < 5; i++) { dot(g, -5 - i * 1.4, -1 + i * 3.4, 1.3, ink); dot(g, -5 - i * 1.4, -1 + i * 3.4, 0.6, grey); } }
}, function (g) { chest(g, white); line(g, [32, 38.6, 32, 46.6], black, 2); face(g, [22, 45, 42, 45, 42, 47, 22, 47], black); });
// 마히토: 길게 늘어진 잿빛 푸른 머리, 얼굴을 지나는 꿰맨 자국. 각성하면 손이 뾰족하게 바뀐다
hero('mahito', function (g, S) {
  face(g, [15, 35, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 47, 35, 44, 35, 45, 20, 40, 14, 31, 13, 22, 15, 20.6, 35], '#8a9ab8');
  line(g, [22, 18.4, 46, 18.4], ink, 0.6); for (var i = 0; i < 6; i++) line(g, [24 + i * 4, 17.2, 24 + i * 4, 19.6], ink, 0.5);
  line(g, [35, 18.4, 35, 34], ink, 0.6); for (i = 0; i < 4; i++) line(g, [33.8, 21 + i * 3.6, 36.2, 21 + i * 3.6], ink, 0.5);
  dot(g, 30.4, 24.4, 1, '#5a6a8a'); dot(g, 39, 24.4, 1, '#3f8fd8');
  if (S.wa) curve(g, 32, 30.4, 36, 34, 41, 29.6, ink, 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [-4, 0, -7, -16, -3, -8, 0, -22, 3, -9, 7, -17, 4.6, 0], skin); line(g, [0, -18, 0, -4], '#c8a888', 0.6); return; }
  oval(g, 0, -4, 4, 4.4, skin); line(g, [-2.6, -7, -3.6, -12], ink, 2); line(g, [-2.6, -7, -3.6, -12], skin, 1); line(g, [0, -8, 0, -13.6], ink, 2); line(g, [0, -8, 0, -13.6], skin, 1); line(g, [2.6, -7, 3.6, -12], ink, 2); line(g, [2.6, -7, 3.6, -12], skin, 1);
  line(g, [-3, -3.4, 3, -3.4], ink, 0.5); line(g, [-1.6, -4.4, -1.6, -2.4], ink, 0.4); line(g, [1.6, -4.4, 1.6, -2.4], ink, 0.4);
}, function (g) { chest(g, '#22222c'); line(g, [22, 42, 42, 42], grey, 0.6); line(g, [30, 38, 30, 47], grey, 0.6); for (var i = 0; i < 4; i++) line(g, [29, 39.4 + i * 2.2, 31, 39.4 + i * 2.2], grey, 0.5); face(g, [34, 43, 40, 43, 40, 47, 34, 47], '#3a3a48'); });
// 히소카: 위로 넘긴 붉은 머리, 볼의 별과 물방울, 부채처럼 편 카드. 각성하면 손끝에 분홍 끈이 늘어진다
hero('hisoka', function (g, S) {
  face(g, [15, 20, 13, 8, 19, 10, 22, 2, 27, 7, 33, 1, 37, 7, 43, 3, 44, 11, 48, 9, 46, 20, 41, 14, 31, 12, 22, 14], '#e85a7a');
  star(g, 43.4, 29.4, 2, '#ff9db8'); face(g, [26.4, 27, 28, 30.4, 26.4, 32, 24.8, 30.4], '#3fb0c0');
  eyes(g, '#e8c64a', 0.9); line(g, [27, 22.4, 33, 23], ink, 0.9); line(g, [36.6, 23, 42.6, 22.4], ink, 0.9);
  if (S.wa) curve(g, 32, 30.6, 36, 33.6, 40.6, 30, ink, 0.9);
}, null, function (g, S) {
  for (var i = -1; i <= 1; i++) {
    g.save(); g.rotate(i * 0.42); face(g, [-2.8, -4, 2.8, -4, 2.8, -14, -2.8, -14], white);
    if (i === 0) { face(g, [0, -11.6, 1.8, -9, 0, -6.4, -1.8, -9], red); } else dot(g, 0, -9, 1.2, i < 0 ? ink : red);
    g.restore();
  }
  if (S.pose === 'atk' || S.wa) { curve(g, 0, -15, -8, -22, -11, -14, '#ff7ab8', 1.5); curve(g, -11, -14, -13, -8, -9, -4, '#ff7ab8', 1.2); dot(g, -9, -4, 1.2, '#ff7ab8'); }
}, function (g) { chest(g, white); face(g, [22, 43.6, 42, 43.6, 42, 47, 22, 47], '#c85a9a'); face(g, [27, 40.6, 28.6, 38.6, 30.2, 40.6, 28.6, 42.6], red); dot(g, 35.6, 40.6, 1.4, ink); line(g, [35.6, 40.6, 35.6, 42.8], ink, 0.8); });
})();
