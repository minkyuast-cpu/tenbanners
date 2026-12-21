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
var green = '#4f9a58', orange = '#f08a24', blue = '#3f7fd0', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f';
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
// 누피: 밀짚모자와 붉은 띠, 손에는 뼈다귀 고기, 가슴에는 앞을 푼 붉은 조끼. 눈 밑에 꿰맨 자국
hero('nupi', function (g, S) {
  oval(g, 31, 15, 19, 4.6, straw); oval(g, 31, 11, 11.5, 7.2, straw);
  line(g, [20, 14.4, 31, 15.6, 42, 14.4], red, 2.2);
  line(g, [22, 8, 26, 6.4], strawD, 0.7); line(g, [34, 5.6, 39, 7.4], strawD, 0.7); line(g, [14, 15, 19, 16], strawD, 0.7);
  line(g, [37, 27, 41, 27], ink, 0.8); line(g, [38, 26, 38, 28], ink, 0.6); line(g, [40, 26, 40, 28], ink, 0.6);
  if (S.wa) { oval(g, 31, 4, 6, 2.4, white); oval(g, 24, 6, 4, 2, white); oval(g, 38, 6, 4, 2, white); }
}, function (g) {
  curve(g, 14, 20, 9, 28, 14, 36, strawD, 1.2);
}, function (g) {
  line(g, [0, 6, 0, -12], white, 2.6); dot(g, -1.4, -13, 1.8, white); dot(g, 1.4, -13, 1.8, white);
  oval(g, 0, -4, 5.6, 6.6, brown); oval(g, -1.4, -6, 2, 2.6, '#a86a3e');
}, function (g) {
  face(g, [22, 38, 28, 38, 30, 47, 23, 47], red); face(g, [36, 38, 42, 38, 41, 47, 34, 47], red);
  line(g, [30, 41, 34, 43], ink, 0.7); line(g, [30, 43, 34, 41], ink, 0.7);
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
// 나룻토: 삐죽한 노란 머리에 이마 보호대(문양은 소용돌이 어묵), 뺨의 수염 세 줄, 손에는 라면 그릇, 등에는 두루마리
hero('narutto', function (g, S) {
  face(g, [16, 16, 14, 7, 20, 11, 22, 3, 27, 9, 31, 1, 35, 9, 40, 3, 42, 11, 48, 7, 46, 16], yellow);
  face(g, [17, 14.4, 45, 14.4, 45, 19, 17, 19], S.wa ? black : blue);
  face(g, [25, 14.8, 38, 14.8, 38, 18.6, 25, 18.6], steel);
  curve(g, 29.6, 16.6, 31.6, 15.2, 33.4, 16.8, pink, 0.8); curve(g, 33.4, 16.8, 31.6, 18.2, 30.6, 16.9, pink, 0.7);
  line(g, [17, 16, 11, 20], S.wa ? black : blue, 1.6); line(g, [17, 17.6, 12, 23], S.wa ? black : blue, 1.4);
  line(g, [38, 28, 43, 27.4], ink, 0.7); line(g, [38, 29.8, 43, 29.8], ink, 0.7); line(g, [38, 31.6, 43, 32.2], ink, 0.7);
}, function (g) {
  oval(g, 13, 30, 3.4, 10, cream, 0.25); line(g, [11, 22, 16, 23], red, 1.6); line(g, [10, 37, 15, 38], red, 1.6);
}, function (g, S) {
  face(g, [-7, -8, 7, -8, 5, -1, -5, -1], white); line(g, [-7, -8, 7, -8], red, 1.4);
  curve(g, -4, -9, -2, -12, 0, -9, yellow, 1); curve(g, 0, -9, 2, -12, 4, -9, yellow, 1);
  dot(g, 2.4, -9.6, 1.5, white); curve(g, 1.6, -9.8, 2.4, -10.6, 3.2, -9.6, pink, 0.6);
  line(g, [3, -16, 5, -8], brown, 0.9); line(g, [5, -16, 6.4, -8], brown, 0.9);
  if (S.pose === 'atk') { curve(g, -2, -12, -4, -16, -1, -19, white, 0.8); curve(g, 2, -12, 1, -17, 4, -20, white, 0.8); }
}, function (g) {
  face(g, [23, 38, 41, 38, 39, 42, 25, 42], orange); line(g, [32, 38, 32, 47], ink, 0.8);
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
// 탄지루: 붉은 기 도는 머리와 이마의 흉터, 귀에는 해가 그려진 패, 등에는 나무 상자, 옷은 풀빛과 검은빛 바둑무늬
hero('tanjiru', function (g) {
  face(g, [16, 20, 17, 11, 23, 6, 31, 8, 39, 6, 45, 11, 46, 20, 40, 14, 31, 15, 22, 14], '#6a2a2e');
  face(g, [35, 16.4, 40, 16, 41, 20, 37, 20.6], red);
  face(g, [18.4, 28, 21.6, 28, 21.6, 35, 18.4, 35], white); dot(g, 20, 30.6, 1.1, red); line(g, [19, 33, 21, 33], red, 0.6);
}, function (g, S) {
  face(g, [6, 22, 20, 22, 20, 44, 6, 44], brown); line(g, [6, 27, 20, 27], '#5a3520', 0.9); line(g, [13, 22, 13, 44], '#5a3520', 0.9);
  if (S.wa) { dot(g, 10, 34, 1.2, pink); dot(g, 16, 34, 1.2, pink); }
}, function (g, S) {
  line(g, [0, 8, 0, -30], ink, 2.8); line(g, [0, 8, 0, -30], brown, 1.4);
  face(g, [-2.4, -30, 0, -40, 2.4, -30], steel);
  if (S.wa) { curve(g, -6, -30, 0, -44, 6, -32, orange, 1.6); curve(g, -4, -34, 1, -41, 5, -36, gold, 1); }
  else { curve(g, -7, -27, -1, -36, 6, -29, sky, 1.6); curve(g, -5, -31, 0, -37, 5, -33, white, 0.9); }
}, function (g) {
  for (var r = 0; r < 2; r++) for (var c2 = 0; c2 < 5; c2++) face(g, [22 + c2 * 4, 38 + r * 4.5, 26 + c2 * 4, 38 + r * 4.5, 26 + c2 * 4, 42.5 + r * 4.5, 22 + c2 * 4, 42.5 + r * 4.5], (r + c2) % 2 ? '#1c2a26' : '#2f8a6a');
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
