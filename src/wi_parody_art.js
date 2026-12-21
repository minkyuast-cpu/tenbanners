// 패러디 영웅 열 명의 머리와 손. 작은 그림에서도 「아, 그 사람」 소리가 나오게 가장 눈에 띄는 것 하나씩만 크게 그린다.
// 얼굴, 걷는 자세, 나이와 각성 표시는 wi_art.js 에 맡긴다. 약점 규칙(wi_parody.js 의 DS.WI_PARODY_CON)도 여기서 얹는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', white = '#fff8ea', red = '#d8342c', straw = '#e8c56a', strawD = '#b98f3c';
var green = '#4f9a58', orange = '#f08a24', blue = '#3f7fd0', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', skin = '#f2d6b0';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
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
// 가프: 흰 해군 모자와 희끗한 수염, 등에 흰 외투, 손에는 도넛
hero('nupi', function (g, S) {
  face(g, [18, 14, 44, 14, 43, 6, 19, 6], white); face(g, [18, 14, 46, 14, 50, 17, 18, 17], '#2f4fa8');
  line(g, [27, 9, 35, 9], '#2f4fa8', 1); line(g, [31, 7, 31, 12], '#2f4fa8', 1);
  face(g, [30, 30, 45, 30, 44, 37, 38, 40, 32, 37], '#c8c8cc');
  line(g, [26, 26, 30, 30], ink, 0.7);
  if (S.wa) { line(g, [47, 8, 51, 5], cream, 1); line(g, [48, 11, 53, 10], cream, 1); }
}, function (g) { face(g, [23, 21, 9, 25, 5, 47, 22, 47], white); line(g, [9, 27, 7, 46], '#2f4fa8', 1.2); },
function (g) {
  dot(g, 0, -8, 6, '#c88a4a'); dot(g, 0, -8, 2.2, '#3b4558'); curve(g, -5, -10, 0, -15, 5, -10, pink, 2);
  dot(g, -2, -12.6, 0.5, white); dot(g, 2, -12.4, 0.5, yellow); dot(g, 0, -13.4, 0.5, sky);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2f4fa8'); face(g, [28, 38, 36, 38, 34, 47, 30, 47], white); line(g, [32, 40, 32, 46], '#d8342c', 1.2);
});
// 소로: 풀빛 머리에 검은 두건, 귀고리 셋, 입에 문 칼 하나, 등에는 칼자루 둘, 배에는 풀빛 복대
hero('soro', function (g, S) {
  face(g, [17, 14, 22, 8, 31, 6, 40, 8, 45, 14, 31, 12], S.wa ? black : green);
  if (S.wa) { line(g, [17, 14, 31, 12, 45, 14], ink, 1); face(g, [16, 14, 12, 19, 14, 21, 18, 17], black); }
  dot(g, 19.6, 29, 1, gold); dot(g, 19.2, 31.4, 1, gold); dot(g, 19.8, 33.8, 1, gold);
  line(g, [22, 33.4, 50, 31.6], ink, 2); line(g, [22, 33.4, 50, 31.6], white, 1);
  line(g, [26, 31.6, 26, 35.2], gold, 1.6);
  line(g, [35, 19, 38, 26], ink, 0.8);
}, function (g) {
  line(g, [15, 40, 9, 16], ink, 2.6); line(g, [15, 40, 9, 16], white, 1.2); line(g, [10, 20, 14, 19], gold, 1.6);
  line(g, [19, 40, 15, 14], ink, 2.6); line(g, [19, 40, 15, 14], red, 1.2); line(g, [16, 18, 20, 17], gold, 1.6);
}, function (g) {
  line(g, [0, 5, 0, -27], ink, 3); line(g, [0, 5, 0, -27], white, 1.5);
  line(g, [-3, 0, 3, 0], gold, 2); line(g, [0, 0, 0, 5], '#3d2a44', 2.4);
}, function (g) {
  face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], green);
  line(g, [22, 45, 42, 45], '#2e6a3c', 0.8);
});
// 산지: 한쪽 눈을 덮은 노란 머리, 끝이 말린 눈썹, 손에는 프라이팬, 목에는 검은 타이
hero('sanji', function (g) {
  face(g, [16, 16, 20, 8, 31, 5.6, 42, 8, 46, 16, 40, 12, 31, 10.4, 24, 12, 22, 27, 17, 28], yellow);
  face(g, [22, 13, 30, 12, 31, 24, 27, 27, 22, 27], yellow);
  curve(g, 36, 20, 41, 18.4, 43, 20.6, ink, 0.9); curve(g, 43, 20.6, 44.4, 22.4, 42.6, 22.6, ink, 0.8);
  line(g, [41, 33, 47, 34.4], white, 1.2); dot(g, 47.6, 34.4, 1, pink);
}, null, function (g, S) {
  line(g, [0, 4, 0, -8], ink, 2.4); line(g, [0, 4, 0, -8], brown, 1.2);
  oval(g, 0, -14, 7.4, 6, black); oval(g, 0, -14.4, 5.4, 4, '#4a4a58');
  if (S.wa || S.pose === 'atk') { face(g, [-3, -17, 0, -24, 1, -19, 4, -23, 3, -16], orange); face(g, [-1, -17, 0, -21, 2, -17], cream); }
}, function (g) {
  face(g, [29, 38, 35, 38, 33.6, 41, 35, 47, 32, 49, 29, 47, 30.4, 41], black);
  line(g, [26, 38, 32, 41, 38, 38], white, 1.4);
});
// 이타치: 뒤로 묶은 긴 검은 머리, 줄이 그어진 이마 보호대, 붉은 눈, 검은 옷의 붉은 구름, 손에는 까마귀
hero('narutto', function (g, S) {
  face(g, [15, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 41, 15, 36, 17, 31, 14, 26, 17, 22, 15, 22, 30], black);
  face(g, [17, 13, 45, 13, 45, 17, 17, 17], '#3a3a48'); face(g, [26, 13.4, 38, 13.4, 38, 16.6, 26, 16.6], steel); line(g, [27, 15, 37, 15], ink, 0.9);
  dot(g, 30.6, 24.6, 1.4, red); dot(g, 38.4, 24.6, 1.4, red);
  line(g, [32, 26, 30, 31], ink, 0.6); line(g, [36.6, 26, 38.6, 31], ink, 0.6);
  if (S.wa) { dot(g, 30.6, 24.6, 0.5, ink); dot(g, 38.4, 24.6, 0.5, ink); }
}, function (g) { face(g, [17, 22, 13, 24, 11, 44, 16, 44], black); face(g, [23, 21, 10, 25, 6, 47, 22, 47], '#16161e'); },
function (g, S) {
  oval(g, 0, -9, 5, 3.6, black); dot(g, 4, -11.6, 2.2, black); face(g, [5.6, -12, 9.6, -11, 5.6, -10.4], '#4a4a58');
  face(g, [-4, -9, -10, -13, -9, -7], black); dot(g, 4.6, -12, 0.6, red);
  if (S.pose === 'atk' || S.wa) { face(g, [-2, -12, -6, -19, 2, -13], black); face(g, [2, -12, 4, -20, 5, -12], black); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#16161e'); oval(g, 32, 43, 5.4, 3, white); oval(g, 32, 43, 4.4, 2.2, red);
  line(g, [27, 38, 32, 40.4, 37, 38], '#3a3a48', 1.2);
});
// 리바위: 가르마 탄 검은 머리, 목에 흰 스카프, 등에 풀빛 망토, 손에는 먼지떨이
hero('ribawi', function (g) {
  face(g, [16, 22, 17, 12, 24, 7, 31, 6, 38, 7, 45, 12, 46, 20, 41, 13, 33, 11, 31, 16, 29, 11, 21, 13], black);
  line(g, [31, 7, 31, 15], '#3a3a48', 0.7);
  face(g, [23, 36, 41, 36, 39, 39.6, 25, 39.6], white); dot(g, 36, 37.6, 0.9, steel);
}, function (g) {
  face(g, [22, 21, 9, 25, 7, 46, 21, 47], '#4a6b52');
  line(g, [11, 31, 17, 37], white, 1); line(g, [17, 31, 11, 37], white, 1);
}, function (g) {
  line(g, [0, 6, 0, -14], ink, 2.4); line(g, [0, 6, 0, -14], brown, 1.2);
  for (var i = -2; i <= 2; i++) { line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], ink, 2.2); line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], i % 2 ? cream : white, 1.2); }
  dot(g, 0, -14, 1.6, gold);
}, function (g) {
  face(g, [27, 39, 37, 39, 35, 45, 32, 47, 29, 45], white); line(g, [32, 40, 32, 46], '#cfc8b4', 0.7);
});
// 타쿠: 졸린 눈의 평범한 머리, 등에는 「두부」 깃발, 손에는 물 담긴 컵, 가슴에는 두부 한 모
hero('taku', function (g) {
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 12, 31, 13, 22, 12], '#3a2d26');
  line(g, [35, 23.6, 41, 23.6], ink, 0.9);
}, function (g) {
  line(g, [12, 46, 12, 8], ink, 2); line(g, [12, 46, 12, 8], brown, 1);
  face(g, [3, 9, 12, 9, 12, 24, 3, 24], white);
  line(g, [5, 12, 10, 12], ink, 0.8); line(g, [7.5, 12, 7.5, 16], ink, 0.8); line(g, [5, 16, 10, 16], ink, 0.8);
  line(g, [5, 19, 10, 19], ink, 0.8); line(g, [5, 22, 10, 22], ink, 0.8); line(g, [7.5, 19, 7.5, 22], ink, 0.8);
}, function (g, S) {
  face(g, [-4, -12, 4, -12, 3, -2, -3, -2], '#e9f4ff'); face(g, [-3.4, -9, 3.4, -9, 3, -2.6, -3, -2.6], sky);
  line(g, [-4, -12, 4, -12], white, 1);
  if (S.pose === 'atk') { dot(g, -5, -14, 0.9, sky); dot(g, 5.4, -15, 0.8, sky); }
}, function (g) {
  face(g, [26, 40, 38, 40, 38, 47, 26, 47], white); line(g, [26, 43.5, 38, 43.5], '#d8d2c4', 0.7); line(g, [32, 40, 32, 47], '#d8d2c4', 0.7);
});
// 이노스케: 머리를 다 덮은 멧돼지 탈(엄니와 푸른 눈), 이가 빠진 칼, 맨가슴에 털 허리띠
hero('tanjiru', function (g) {
  oval(g, 31, 19, 16, 14.6, '#9a8a7a');
  face(g, [18, 10, 14, 0, 23, 6], '#8a7a6a'); face(g, [44, 10, 48, 0, 39, 6], '#8a7a6a');
  oval(g, 37, 26, 6.6, 5, '#c8b8a4'); dot(g, 35, 26, 1, '#6a4a3a'); dot(g, 39, 26, 1, '#6a4a3a');
  dot(g, 27, 19, 2.4, white); dot(g, 41, 19, 2.4, white); dot(g, 27.4, 19.2, 1.2, '#3f6fd0'); dot(g, 41.4, 19.2, 1.2, '#3f6fd0');
  face(g, [31, 30, 33, 26, 34.6, 30], white); face(g, [39.4, 30, 41, 26, 43, 30], white);
  line(g, [22, 8, 28, 12], '#6a5a4a', 0.8); line(g, [31, 5, 31, 11], '#6a5a4a', 0.8);
}, null, function (g, S) {
  line(g, [0, 6, 0, -26], ink, 3); line(g, [0, 6, 0, -26], steel, 1.6);
  for (var i = 0; i < 5; i++) face(g, [0.8, -4 - i * 4.4, 3.4, -6 - i * 4.4, 0.8, -7.6 - i * 4.4], steel);
  line(g, [-3, 0, 3, 0], '#3a2d26', 2.2);
  if (S.wa) { g.save(); g.translate(5, 2); g.rotate(0.5); line(g, [0, 6, 0, -22], ink, 3); line(g, [0, 6, 0, -22], steel, 1.6); g.restore(); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 44, 22, 44], skin); line(g, [32, 38.6, 32, 43.4], '#d8b890', 0.7);
  face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], '#8a6a4a'); line(g, [24, 44.6, 25, 47], '#6a4a2c', 0.7); line(g, [30, 44.6, 31, 47], '#6a4a2c', 0.7); line(g, [36, 44.6, 37, 47], '#6a4a2c', 0.7);
});
// 영이: 양 갈래로 묶은 머리와 가지런한 앞머리, 깜빡이지 않는 큰 눈, 주황 옷에 노란 깃, 활에는 무궁화 한 송이
hero('youngi', function (g, S) {
  oval(g, 13, 22, 4.6, 7, black); oval(g, 49, 22, 4.6, 7, black);
  dot(g, 16.6, 17, 1.4, pink); dot(g, 45.4, 17, 1.4, pink);
  face(g, [17, 16, 19, 8, 31, 6, 43, 8, 45, 16, 45, 18, 17, 18], black);
  line(g, [18, 18.4, 44, 18.4], '#3a3440', 0.8);
  dot(g, 37, 24, 2.2, white); dot(g, 37, 24, 1.1, S.wa ? red : ink);
}, null, function (g) {
  curve(g, 0, 10, 9, -6, 0, -22, ink, 3); curve(g, 0, 10, 9, -6, 0, -22, brown, 1.6);
  line(g, [0, 10, 0, -22], cream, 0.6);
  for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; oval(g, 5 + Math.cos(a) * 2.6, -6 + Math.sin(a) * 2.6, 2.2, 1.5, pink, a); }
  dot(g, 5, -6, 1.3, red);
}, function (g) {
  face(g, [22, 39, 42, 39, 43, 47.4, 21, 47.4], orange);
  face(g, [26, 38, 32, 41, 38, 38, 36, 42, 32, 44, 28, 42], yellow);
});
// 도깨비: 긴 검은 외투 깃, 가슴에 꽂힌 칼자루, 손에는 촛불, 각성하면 어깨에 첫눈
hero('dokkaebi', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 33, 5.6, 42, 8, 46, 16, 42, 13, 34, 11, 27, 13, 21, 15], '#2a2430');
  if (S.wa) { dot(g, 14, 12, 1, white); dot(g, 48, 9, 1, white); dot(g, 22, 3, 0.9, white); dot(g, 41, 2.4, 0.9, white); }
}, function (g) {
  face(g, [23, 21, 10, 25, 6, 47, 22, 47], '#3c3a52'); line(g, [10, 27, 8, 46], '#55526e', 0.9);
}, function (g, S) {
  face(g, [-2, -12, 2, -12, 2, 4, -2, 4], cream); line(g, [0, -12, 0, -14.6], ink, 0.7);
  if (!S.wa || S.pose !== 'hit') { face(g, [-2.2, -15, 0, -21.6, 2.2, -15, 0, -13.6], orange); face(g, [-1, -15, 0, -18.6, 1, -15], cream); }
  oval(g, 0, 5, 4.4, 1.4, gold);
}, function (g) {
  face(g, [22, 37, 30, 40, 27, 47.4, 21, 47.4], '#3c3a52'); face(g, [42, 37, 34, 40, 37, 47.4, 43, 47.4], '#3c3a52');
  line(g, [30.4, 44.6, 36.4, 39], ink, 2.6); line(g, [30.4, 44.6, 36.4, 39], steel, 1.3);
  line(g, [33.6, 38.6, 38.6, 42.6], gold, 1.8); dot(g, 37.6, 37.6, 1.3, sky);
});
// 영우: 단정한 단발과 커다란 머리띠 이어폰, 손에는 고래 인형, 가슴에는 변호사 배지
hero('youngu', function (g) {
  face(g, [16, 30, 16, 13, 23, 7, 31, 6, 39, 7, 46, 13, 46, 21, 42, 14, 31, 12.4, 21, 14, 21, 30], '#2c2630');
  curve(g, 17, 17, 31, 0, 45, 17, ink, 3.2); curve(g, 17, 17, 31, 0, 45, 17, white, 1.8);
  oval(g, 18, 23, 3.8, 5.2, white); oval(g, 18, 23, 2, 3, blue);
}, null, function (g, S) {
  oval(g, 0, -8, 8, 4.6, blue, -0.2); oval(g, 1, -6.4, 6, 2, white, -0.2);
  face(g, [-7, -9, -12, -13, -11, -8, -13, -4], blue);
  dot(g, 4.4, -9.6, 0.8, ink);
  if (S.wa || S.pose === 'atk') { curve(g, 1, -13, 0, -18, -3, -19, sky, 1); curve(g, 1, -13, 2.4, -18, 5.4, -19, sky, 1); }
}, function (g) {
  face(g, [24, 38, 31, 41, 28, 47.4, 23, 47.4], '#27447a'); face(g, [40, 38, 33, 41, 36, 47.4, 41, 47.4], '#27447a');
  dot(g, 37.6, 42.4, 1.5, gold); dot(g, 37.6, 42.4, 0.6, cream);
});
})();
