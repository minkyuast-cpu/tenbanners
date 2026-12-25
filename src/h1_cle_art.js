// 새 위인 100명 가운데 승려 열 명(h1_data.js)의 머리와 손. 앞선 묶음(wi_kr_art.js · wi_scr_art.js)과 같은 붓이다.
//   머리 모양, 손에 든 것, 옷의 큰 색 하나로 알아보게 그린다. 상표, 가슴 문양, 글자, 배우의 얼굴은 그리지 않는다.
//   이마 보호대의 쇠판에도 마을 표식을 새기지 않는다 (민판에 못 둘). 각성한 모습(S.wa)은 그 사람의 다음 모습이다.
//   지시서는 docs/hero100/cle.md.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var sky = '#8fd0ff', black = '#22222c', skin = '#f2d6b0', steel = '#9aa6b4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
// 편 손바닥: 손가락 넷이 위로 선다
function palm(g, c) { oval(g, 0, -5, 4.2, 4, c); for (var i = -1.5; i <= 1.5; i++) { line(g, [i * 2.1, -7, i * 2.3, -12], ink, 2.2); line(g, [i * 2.1, -7, i * 2.3, -12], c, 1.2); } }
// 이마 보호대: 천 띠와 민 쇠판 (표식 없음)
function band(g, cloth) { face(g, [16, 12, 46, 12, 46, 16.6, 16, 16.6], cloth); face(g, [26, 11.4, 38, 11.4, 38, 17.2, 26, 17.2], steel); dot(g, 27.6, 14.3, 0.7, ink); dot(g, 36.4, 14.3, 0.7, ink); }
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
// 비치는 조각: 칠 도구는 #rrggbb 만 읽으니 투명도는 globalAlpha 로 준다
function ghost(g, a, f) { g.save(); g.globalAlpha *= a; f(); g.restore(); }
// head 를 넘기면 기본 머리 모양을 바꾼다 ('bald': 머리카락 없이 매끈한 머리. 창병 묶음의 오코예 · 다스 몰과 같은 길)
function look(id, hair, a, A2, b, head) { DS.h1Look(id, hair, a, A2, b); var w = DS.WI[id]; if (head && w && w.look) w.look.head = head; }

// 하루노 사쿠라: 어깨까지 곧게 내린 분홍 머리, 이마 보호대, 빨간 윗옷, 검은 장갑. 각성하면 보호대를 벗고 이마의 보랏빛 마름모에서 줄무늬가 번진다
look('sakura', '#f29bb8', '#c8343c', '#8a2028', '#3a3a46');
hero('sakura', function (g, S) {
  var p = '#f29bb8';
  face(g, [14.4, 34, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 47.6, 34, 44.2, 34, 44.6, 19, 40, 15.6, 31, 15, 22, 15.6, 18.2, 19, 18, 34], p);
  face(g, [22, 15, 26, 21, 28, 15.6], p); face(g, [40, 15.6, 43, 21, 44.6, 16], p);
  if (S.wa) {
    face(g, [32.6, 13, 34.6, 10.6, 36.6, 13, 34.6, 15.4], '#9a5ad8');
    line(g, [24.6, 27, 28.4, 28.6], '#9a5ad8', 0.9); line(g, [44.6, 27, 40.8, 28.6], '#9a5ad8', 0.9);
  } else band(g, '#2f4a8a');
}, null, function (g, S) {
  fist(g, '#2e2e38', 1.05);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -12, 0, -17, 6, -12, '#7fe0a0', 1.4); dot(g, -5, -4, 1, '#7fe0a0'); dot(g, 5, -3, 1, '#7fe0a0'); }
}, function (g) { chest(g, '#c8343c'); face(g, [27, 38, 37, 38, 32, 42.6], '#f2d3b8'); line(g, [22, 46, 42, 46], '#3a3a46', 1.4); });

// 휴가 네지: 등까지 내린 긴 검은 머리, 하얀 눈, 이마 보호대, 베이지 옷. 각성하면 보호대를 풀고 어깨에 하늘빛 깃이 흩어진다
look('neji', '#2a2430', '#e8dfcc', '#b8aa90', '#6b5a4a');
hero('neji', function (g, S) {
  var hc = '#2a2430';
  face(g, [13.6, 40, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48.4, 40, 44.4, 40, 45, 19, 41, 15, 31, 14.6, 22, 15, 19.6, 40], hc);
  face(g, [19.6, 15, 17.6, 27, 21, 26, 22, 16], hc); face(g, [42, 16, 44, 26, 46.4, 27, 45, 15], hc);
  dot(g, 30.4, 24.4, 1.9, '#eeeaf6'); dot(g, 39, 24.4, 1.9, '#eeeaf6'); dot(g, 30.6, 24.4, 0.7, '#b8aed8'); dot(g, 39.2, 24.4, 0.7, '#b8aed8');
  if (S.wa) { face(g, [28, 14.6, 34, 12, 40, 14.6, 34, 16.4], hc); curve(g, 8, 36, 4, 30, 9, 26, sky, 1.2); curve(g, 56, 36, 60, 30, 55, 26, sky, 1.2); dot(g, 6, 22, 1, sky); dot(g, 58, 22, 1, sky); }
  else band(g, '#3a3a46');
}, null, function (g, S) {
  palm(g, '#f0d6bf');
  if (S.pose === 'atk' || S.wa) { ghost(g, 0.3, function () { oval(g, 0, -8, 8.6, 8.6, '#a8d8ff'); }); dot(g, -4, -15, 0.9, sky); dot(g, 4, -15, 0.9, sky); }
}, function (g) { chest(g, '#e8dfcc'); line(g, [26, 38, 35, 47], '#6b5a4a', 1.4); line(g, [22, 45.4, 42, 45.4], '#6b5a4a', 1.2); });

// 타이그리스: 줄무늬 호랑이 얼굴과 흰 주둥이, 금빛 눈, 빨간 비단 조끼. 각성하면 조끼 가장자리에 금빛 수가 생기고 앞발에 주황 잔상이 남는다
look('tigress', '#e8873a', '#b8283a', '#7a1a28', '#2e2a30');
hero('tigress', function (g, S) {
  var o = '#e8873a', st = '#2a1e16';
  face(g, [18, 12, 17, 3, 26, 8], o); face(g, [44, 12, 46, 3, 37, 8], o); dot(g, 20, 8, 1.4, '#f4e6c8'); dot(g, 43, 8, 1.4, '#f4e6c8');
  oval(g, 31, 20.6, 15, 13.6, o); oval(g, 34.6, 28.4, 7.4, 4.8, '#f4e6c8');
  line(g, [31, 8, 31.6, 13], st, 1.4); line(g, [27, 9, 28.4, 13.4], st, 1.1); line(g, [35.6, 9, 34.6, 13.4], st, 1.1);
  line(g, [17, 19, 22.6, 20.6], st, 1.2); line(g, [17, 23.6, 22.4, 24], st, 1.2); line(g, [45.6, 19, 41, 20.6], st, 1.2); line(g, [45.6, 23.6, 41.4, 24], st, 1.2);
  dot(g, 30.2, 21.6, 2.2, '#ffcf3a'); dot(g, 30.5, 21.6, 0.9, ink); dot(g, 39, 21.6, 2.2, '#ffcf3a'); dot(g, 39.3, 21.6, 0.9, ink);
  line(g, [26.6, 18.6, 33, 19.6], ink, 1.2); line(g, [36.4, 19.6, 42.6, 18.6], ink, 1.2);
  face(g, [33.4, 26, 36.6, 26, 35, 27.8], '#3a2a2a'); curve(g, 32, 30.4, 35, 32.4, 38, 30.4, ink, 0.8);
}, null, function (g, S) {
  oval(g, 0, -5, 4.6, 4.4, '#e8873a'); line(g, [-2, -8, -2.4, -3], '#2a1e16', 0.9); line(g, [2, -8, 2.4, -3], '#2a1e16', 0.9);
  if (S.pose === 'atk' || S.wa) for (var i = -1; i <= 1; i++) { line(g, [i * 2.6, -9.4, i * 3.4, -13], white, 1.1); line(g, [i * 2.6 - 6, -6, i * 3.4 - 9, -12], '#ffb040', 0.9); }
}, function (g, S) { chest(g, '#b8283a'); face(g, [28.6, 38, 35.4, 38, 32, 42.6], '#f4e6c8'); line(g, [22, 45.6, 42, 45.6], '#2e2a30', 1.6); if (S.wa) { line(g, [22.6, 38.6, 22.6, 46], gold, 1); line(g, [41.4, 38.6, 41.4, 46], gold, 1); dot(g, 32, 44, 1, gold); } });

// 시푸 사부: 큰 귀의 레드 판다, 흰 눈썹 무늬와 길게 내린 흰 수염, 짧은 지팡이. 각성하면 흰 기의 고리가 돌고 수염 끝이 은빛이다
look('shifu', '#b8562a', '#5a2a1e', '#3a1a12', '#c8a060');
hero('shifu', function (g, S) {
  var fur = '#b8562a', wt = '#f2ede2';
  face(g, [15, 16, 12, 3, 25, 9], fur); face(g, [47, 16, 50, 3, 37, 9], fur); face(g, [16.6, 13, 15, 6, 22.6, 10], wt); face(g, [45.4, 13, 47, 6, 39.4, 10], wt);
  oval(g, 31, 21, 15, 13.4, fur);
  line(g, [26, 19, 31, 18], wt, 1.6); line(g, [38, 18, 43, 19], wt, 1.6); oval(g, 34.6, 29.4, 7, 4, wt);
  eyes(g, ink, 1.6); dot(g, 30.8, 23.8, 0.5, white); dot(g, 39.4, 23.8, 0.5, white);
  oval(g, 34.6, 27, 1.8, 1.2, ink);
  var bc = S.wa ? silver : wt;
  curve(g, 32.4, 27.6, 22, 26, 13, 31, bc, 0.9); curve(g, 36.8, 27.6, 47, 26, 56, 31, bc, 0.9); line(g, [13, 31, 12, 34], bc, 0.8); line(g, [56, 31, 57, 34], bc, 0.8);
  if (S.wa) { curve(g, 6, 30, 2, 18, 10, 8, white, 1); curve(g, 58, 30, 62, 18, 54, 8, white, 1); dot(g, 12, 34, 0.9, white); dot(g, 57, 34, 0.9, white); }
}, null, function (g, S) {
  line(g, [0, 8, 0, -18], ink, 2.8); line(g, [0, 8, 0, -18], '#3a2a22', 1.6); dot(g, 0, -6, 0.6, '#c8a060'); dot(g, 0, -11, 0.6, '#c8a060');
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -20, 1.8, white); line(g, [-4, -20, 4, -20], '#e8f0ff', 0.8); line(g, [0, -24, 0, -16], '#e8f0ff', 0.8); }
}, function (g) { chest(g, '#5a2a1e'); face(g, [29.6, 38, 34.4, 38, 32, 41.6], '#f2ede2'); line(g, [22, 44.6, 42, 44.6], '#c8a060', 1.4); });

// 천진반: 민머리와 이마의 셋째 눈, 초록 민소매, 빨간 허리띠. 각성하면 셋째 눈이 빛나고 둘레에 노란 기가 피어오른다
look('tien', skin, '#3a8a4a', '#24603a', '#c83030', 'bald');
hero('tien', function (g, S) {
  curve(g, 22, 12, 27, 8, 32, 7.4, white, 0.9);
  oval(g, 34.6, 14.6, 2.2, 3.2, white); dot(g, 34.6, 14.8, 1.2, S.wa ? '#ffb020' : ink); line(g, [31.6, 11.2, 37.6, 11.2], ink, 0.7);
  line(g, [27, 21.2, 33, 22.4], ink, 1.1); line(g, [36.4, 22.4, 42.4, 21.2], ink, 1.1);
  if (S.wa) { for (var i = 0; i < 3; i++) { curve(g, 12 - i * 2, 40, 6 - i * 2, 26 - i * 4, 13 - i, 12 - i * 3, '#ffe060', 1.2); curve(g, 52 + i * 2, 40, 58 + i * 2, 26 - i * 4, 51 + i, 12 - i * 3, '#ffe060', 1.2); } dot(g, 34.6, 14.8, 0.6, white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [-6, -4, 0, -13, 6, -4], skin); face(g, [-2.6, -6, 0, -10, 2.6, -6], '#ffe060'); line(g, [-6, -4, 6, -4], ink, 0.6); return; }
  fist(g, skin, 1.05);
}, function (g) { chest(g, '#3a8a4a'); face(g, [22, 38, 26, 38, 26, 47, 22, 47], skin); face(g, [38, 38, 42, 38, 42, 47, 38, 47], skin); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#c83030'); });

// 블랙 위도우: 어깨까지 오는 물결진 붉은 머리, 민무늬 검은 전투복, 손목의 은 팔찌. 각성하면 머리가 짧아지고 끝이 밝아지며 팔찌에서 파란 불꽃이 튄다
look('widow', '#c8402a', '#1e1e26', '#111118', '#b8c0cc');
hero('widow', function (g, S) {
  var r = '#c8402a';
  if (S.wa) {
    face(g, [15, 28, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 47.4, 28, 44.4, 27, 44, 18, 38, 14, 30, 15.6, 22, 14.6, 18, 19, 18, 28], r);
    face(g, [15, 28, 18, 28, 17, 31.6], '#f0b070'); face(g, [44.4, 27, 47.4, 28, 46, 31.6], '#f0b070');
  } else {
    face(g, [14, 36, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 36, 45, 38, 44.2, 30, 44.4, 18, 38, 14, 30, 15.6, 22, 14.6, 18, 19, 18, 30, 17, 38], r);
    curve(g, 16, 30, 13.6, 33, 16, 36, '#a8301e', 0.9); curve(g, 46, 30, 48.4, 33, 46, 36, '#a8301e', 0.9);
  }
}, null, function (g, S) {
  fist(g, '#f0d0b8', 0.95); face(g, [-5, -1.6, 5, -1.6, 5, 1, -5, 1], '#b8c0cc');
  if (S.pose === 'atk' || S.wa) { line(g, [5, 0, 9, -3, 7, -5, 11, -9], '#6ad0ff', 1.1); line(g, [-5, 0, -9, -2, -7, -4, -10, -7], '#6ad0ff', 1.1); dot(g, 11, -9, 1, white); }
}, function (g) { chest(g, '#1e1e26'); line(g, [32, 38, 32, 44], '#3a3a48', 1); line(g, [22, 45.6, 42, 45.6], '#b8c0cc', 1.4); });

// 모리 란: 등까지 내린 검은 머리, 머리 꼭대기에 뾰족 선 한 가닥, 흰 도복과 검은 띠. 각성하면 등 뒤에 분홍 기운이 불꽃처럼 번진다
look('ran', '#2a2230', '#f6f6f0', '#cfcfc6', '#1e1e1e');
hero('ran', function (g, S) {
  var hc = '#2a2230';
  face(g, [13.6, 42, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48.4, 42, 44.6, 42, 45, 20, 41, 15, 36, 16.6, 33, 14.6, 28, 17, 22, 15.6, 19.4, 42], hc);
  face(g, [29, 6.4, 31, -2, 34, 6], hc);
}, function (g, S) {
  if (!S.wa) return;
  ghost(g, 0.7, function () {
    face(g, [10, 46, 6, 30, 11, 34, 9, 18, 15, 26, 18, 14, 22, 30, 22, 46], '#ff8aa0');
    face(g, [54, 46, 58, 30, 53, 34, 55, 18, 49, 26, 46, 14, 42, 30, 42, 46], '#ff8aa0');
  });
}, function (g, S) {
  fist(g, '#f4d8c0', 1.05); face(g, [-5, -2, 5, -2, 5, 2, -5, 2], '#f6f6f0');
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -6, -12, -6], white, 1.1); line(g, [-8, -10, -11, -12], white, 1.1); line(g, [-7, -2, -10, 0], white, 1.1); }
}, function (g, S) { chest(g, '#f6f6f0'); line(g, [27, 38, 32, 44], '#cfcfc6', 1.2); line(g, [37, 38, 32, 44], '#cfcfc6', 1.2); line(g, [22, 45.4, 42, 45.4], '#1e1e1e', 2); if (S.wa) { face(g, [20, 38, 23, 38, 23, 42, 20, 42], '#f4d8c0'); face(g, [41, 38, 44, 38, 44, 42, 41, 42], '#f4d8c0'); } });

// 가로우: 위로 뻗친 은백 머리, 날카로운 눈매와 뺨의 붕대, 검은 민소매. 각성하면 얼굴에 검붉은 금이 피고 머리가 더 거칠게 선다
look('garou', '#d8dce4', '#24242c', '#14141a', '#e8e0d0');
hero('garou', function (g, S) {
  var hc = '#d8dce4';
  face(g, S.wa ? [15, 22, 8, 8, 18, 10, 17, -1, 26, 7, 30, -3, 35, 6, 43, -1, 44, 9, 54, 5, 47, 22, 42, 15, 31, 14, 21, 15]
    : [15, 22, 11, 10, 18, 10, 18, 2, 26, 7, 31, 0, 36, 6, 43, 2, 44, 10, 51, 8, 47, 22, 42, 15, 31, 14, 21, 15], hc);
  line(g, [26.6, 20, 33, 22.6], ink, 1.3); line(g, [36.4, 22.6, 42.8, 20], ink, 1.3);
  dot(g, 30.4, 24.6, 1.3, ink); dot(g, 39, 24.6, 1.3, ink);
  line(g, [41, 27, 44.4, 30.4], '#b07a6a', 0.8); line(g, [44.4, 27, 41, 30.4], '#b07a6a', 0.8);
  if (S.wa) { line(g, [22, 18, 25, 23, 23.6, 27], '#8a1a24', 0.9); line(g, [44, 17, 41.6, 21], '#8a1a24', 0.9); line(g, [27, 31, 29.6, 33.6], '#8a1a24', 0.8); }
}, null, function (g, S) {
  palm(g, '#ecc8a8');
  if (S.pose === 'atk' || S.wa) { curve(g, -9, 2, -12, -12, 0, -18, '#6ab8ff', 1.2); curve(g, 9, 0, 12, -10, 3, -15, '#6ab8ff', 1); }
}, function (g, S) { chest(g, '#24242c'); face(g, [22, 38, 25, 38, 25, 44, 22, 44], '#ecc8a8'); face(g, [39, 38, 42, 38, 42, 44, 39, 44], '#ecc8a8'); line(g, [22.4, 40, 25, 41], '#e8e0d0', 1.2); if (S.wa) line(g, [30, 39, 33, 43, 31, 46], '#8a1a24', 0.9); });

// 한대위: 짧게 친 검은 머리, 회색 조끼 아래 흰 셔츠, 등 뒤의 물빛 해태. 각성하면 해태가 커져 머리 위로 앞발을 들고 주먹에 물이 감긴다
look('daewi', '#1e1e24', '#6a7280', '#4a5260', '#f2f2ee');
function haetae(g, k, a) {
  g.save(); g.globalAlpha *= a; g.translate(47, 13); g.scale(0.72 * k, 0.72 * k);
  var c = '#5ac8e8', d = '#2878b4';
  face(g, [-9, 4, -10, -4, -6, -9, 0, -11, 6, -9, 10, -4, 9, 4, 5, 9, -5, 9], c);
  face(g, [-1.2, -10, 0, -17, 1.2, -10], d);
  face(g, [-11, -2, -14, -6, -10, -8], d); face(g, [11, -2, 14, -6, 10, -8], d);
  oval(g, 0, 5, 5, 3, '#9ae4f4'); dot(g, -4, -2, 1.4, white); dot(g, 4, -2, 1.4, white); dot(g, -4, -2, 0.6, d); dot(g, 4, -2, 0.6, d);
  line(g, [-2.6, 6, 2.6, 6], d, 0.7);
  g.restore();
}
hero('daewi', function (g, S) {
  face(g, [16.4, 19, 17, 11, 24, 7, 31, 6.2, 38, 7, 45, 11, 45.6, 19, 42, 14, 31, 12.8, 20, 14], '#1e1e24');
  line(g, [27, 21.4, 33, 22], ink, 1.3); line(g, [36.4, 22, 42.4, 21.4], ink, 1.3);
}, function (g, S) { haetae(g, S.wa ? 1.2 : 1, S.wa ? 0.85 : 0.6); }, function (g, S) {
  fist(g, '#e8c4a0', 1.1);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, 0, -8, -10, 0, -14, '#5ac8e8', 1.4); curve(g, 6, -2, 8, -11, 1, -15, '#5ac8e8', 1.1); dot(g, 0, -16, 1, white); }
}, function (g) { chest(g, '#f2f2ee'); face(g, [22, 38, 28, 38, 30, 47, 22, 47], '#6a7280'); face(g, [42, 38, 36, 38, 34, 47, 42, 47], '#6a7280'); line(g, [32, 38.6, 32, 42], '#2a4a8a', 1.2); });

// 히메지마 교메이: 민머리와 이마의 굵은 흉터, 눈물 두 줄이 흐르는 하얀 눈, 목의 굵은 염주, 사슬 끝의 철구. 각성하면 철구가 붉게 달고 뺨에 바위 무늬가 생긴다
look('gyomei', skin, '#3a3a30', '#24241e', '#8a7a50', 'bald');
hero('gyomei', function (g, S) {
  curve(g, 38, 8, 42, 9.4, 44, 13, white, 0.9);
  line(g, [30, 8.6, 33, 16.6], '#8a5a44', 1.6); line(g, [30, 8.6, 33, 16.6], '#c08a6a', 0.6);
  line(g, [26.6, 20.6, 33, 21.6], ink, 1.4); line(g, [36.4, 21.6, 42.8, 20.6], ink, 1.4);
  dot(g, 30.4, 24.4, 1.8, '#f4f4f0'); dot(g, 39, 24.4, 1.8, '#f4f4f0');
  line(g, [30, 26.4, 29.4, 33], '#8fd0ff', 1); line(g, [39.4, 26.4, 40, 33], '#8fd0ff', 1);
  if (S.wa) { line(g, [20, 25, 23.6, 28, 22, 31], '#7a6a5a', 0.8); line(g, [44.6, 25, 42, 28.6, 44, 31], '#7a6a5a', 0.8); }
}, null, function (g, S) {
  var ball = S.wa ? '#ff6a3a' : '#7a7a84';
  for (var i = 0; i < 5; i++) dot(g, -1 + i * 0.4, -4 - i * 3, 1.2, i % 2 ? '#a8a8b0' : '#5a5a64');
  oval(g, 1.6, -21, 5.2, 5.2, ball); line(g, [-1.4, -24, 4.6, -18], S.wa ? '#ffd0a0' : '#a8a8b0', 0.8);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -14, -9, -24, -1, -29, S.wa ? '#ff6a3a' : white, 1.1); }
}, function (g) {
  chest(g, '#3a3a30'); face(g, [22, 38, 26, 38, 26, 47, 22, 47], '#8a7a50'); face(g, [38, 38, 42, 38, 42, 47, 38, 47], '#8a7a50');
  for (var i = 0; i < 7; i++) dot(g, 25 + i * 2.3, 38.6 + Math.sin(i / 6 * Math.PI) * 3.4, 1.3, '#c8a878');
});
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
})();
