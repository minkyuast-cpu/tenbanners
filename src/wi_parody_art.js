// 패러디 영웅 열 명의 머리와 손. 작은 그림에서도 「아, 그 사람」 소리가 나오게 두세 가지(머리, 손에 든 것, 등 뒤의 것)를 크게 그린다.
// 얼굴, 걷는 자세, 나이와 각성 표시는 wi_art.js 에 맡긴다. 약점 규칙(wi_parody.js 의 DS.WI_PARODY_CON)도 여기서 얹는다.
//   각성한 모습(S.wa)은 빛깔만이 아니라 꼴이 달라진다. 모자 · 등 · 가슴의 표식(십자, 구름, 날개 무늬, 글자)은 그리지 않는다 (남의 상표다).
//   큰 초상은 그림의 x 7 ~ 57, y 3 ~ 53 만 보여 준다. 알아보는 데 꼭 필요한 것은 그 안에 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', white = '#fff8ea', red = '#d8342c', straw = '#e8c56a', strawD = '#b98f3c';
var green = '#4f9a58', orange = '#f08a24', blue = '#3f7fd0', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', skin = '#f2d6b0', silver = '#c9d2e4', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
// 비치는 것은 빛깔 값이 아니라 붓의 진하기로 한다 (여덟 자리 빛깔 값은 그늘 셈에서 빛깔이 틀어진다)
function al(g, a, f) { g.save(); g.globalAlpha = a; f(g); g.restore(); }
function spark(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.9); line(g, [x, y - r, x, y + r], c, 0.9); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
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
// 가프: 금줄을 두른 흰 해군 모자와 희끗한 수염, 눈가의 흉터, 금빛 어깨 술이 달린 흰 외투, 손에는 도넛. 각성하면 외투가 펄럭이고 도넛 대신 쇠 포탄을 든다
hero('nupi', function (g, S) {
  face(g, [18, 14, 44, 14, 43, 6, 19, 6], white); face(g, [18, 14, 46, 14, 50, 17, 18, 17], '#2f4fa8'); line(g, [19, 12.4, 43.6, 12.4], gold, 1.1);
  face(g, [30, 30, 45, 30, 44.6, 36, 42, 37.6, 40.6, 40, 38, 38, 35.6, 39.6, 33.6, 37, 31, 36], '#c8c8cc'); line(g, [33, 31, 37, 30, 41.6, 31], '#9a9aa4', 1.1);
  line(g, [26, 26, 30, 30], ink, 0.7); line(g, [41, 19.6, 43.6, 23], '#a8503c', 0.9);
  if (S.wa) { line(g, [47, 8, 51, 5], cream, 1); line(g, [48, 11, 53, 10], cream, 1); line(g, [27, 21, 33, 22.6], ink, 1.3); line(g, [36.6, 22.6, 42.6, 21], ink, 1.3); }
}, function (g, S) {
  if (S.wa) face(g, [23, 21, 9, 20, 11, 29, 7, 32, 10, 39, 7, 47, 22, 47], white); else face(g, [23, 21, 9, 25, 7, 47, 22, 47], white);
  line(g, [10, 28, 9, 46], '#2f4fa8', 1.2);
  face(g, [23, 30, 13, 28, 9, 32, 14, 34.6, 23, 34], gold); line(g, [10.6, 33, 10, 36], gold, 0.9); line(g, [13, 34, 12.6, 37], gold, 0.9); line(g, [15.6, 34.6, 15.4, 37.6], gold, 0.9);
}, function (g, S) {
  if (S.wa) {
    oval(g, 0, -9, 6.8, 6.8, '#3a3a48'); curve(g, -3.6, -12, -1.6, -14.4, 1.6, -14, silver, 1); dot(g, 3.6, -6, 0.7, '#22222c');
    line(g, [-9, -15, -12, -19], cream, 1); line(g, [9, -15, 12, -19], cream, 1); line(g, [0, -18, 0, -23], cream, 1);
    return;
  }
  dot(g, 0, -8, 6, '#c88a4a'); dot(g, 0, -8, 2.2, '#3b4558'); curve(g, -5, -10, 0, -15, 5, -10, pink, 2);
  dot(g, -2, -12.6, 0.5, white); dot(g, 2, -12.4, 0.5, yellow); dot(g, 0, -13.4, 0.5, sky);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2f4fa8'); face(g, [28, 38, 36, 38, 34, 47, 30, 47], white); line(g, [32, 40, 32, 46], '#d8342c', 1.2);
  dot(g, 25, 41, 0.8, gold); dot(g, 25, 44.4, 0.8, gold); dot(g, 39, 41, 0.8, gold); dot(g, 39, 44.4, 0.8, gold);
});
// 소로: 삐죽한 풀빛 머리, 귀고리 셋과 눈의 흉터, 입에 문 칼 하나, 등에는 칼자루 둘, 배에는 풀빛 복대. 각성하면 검은 두건을 쓰고 세 자루를 다 뽑아 든다(등 뒤로 검보랏빛 기운)
hero('soro', function (g, S) {
  face(g, [17, 15, 15, 9, 21, 9.6, 22, 5, 27, 7.6, 31, 3.6, 35, 7.6, 40, 5, 41, 9.6, 47, 9, 45, 15, 31, 12], S.wa ? black : green);
  if (S.wa) { line(g, [17, 15, 31, 12, 45, 15], ink, 1); face(g, [16, 14, 10, 18, 9, 24, 13, 22, 18, 17], black); face(g, [15, 16, 12, 24, 15.6, 25], black); }
  dot(g, 19.6, 29, 1, gold); dot(g, 19.2, 31.4, 1, gold); dot(g, 19.8, 33.8, 1, gold);
  line(g, [22, 33.4, 52, 31.4], ink, 2.2); line(g, [22, 33.4, 52, 31.4], white, 1.1);
  line(g, [26, 31.6, 26, 35.2], gold, 1.6); line(g, [22, 33.4, 25, 33.2], '#3d2a44', 1.6);
  line(g, [35, 19, 38, 26], ink, 0.8);
}, function (g, S) {
  if (S.wa) {
    al(g, 0.6, function (g) { face(g, [22, 46, 8, 47, 7, 36, 11, 39, 9, 26, 15, 33, 16, 22, 22, 32], '#5a3a8a'); face(g, [42, 46, 55, 47, 56, 37, 52, 40, 53, 29, 48, 35, 42, 36], '#5a3a8a'); });
    line(g, [15, 40, 12, 26], ink, 2.4); line(g, [15, 40, 12, 26], '#3d2a44', 1.2); line(g, [19, 40, 17, 25], ink, 2.4); line(g, [19, 40, 17, 25], '#8e1d22', 1.2);
    return;
  }
  line(g, [15, 40, 9, 16], ink, 2.6); line(g, [15, 40, 9, 16], white, 1.2); line(g, [10, 20, 14, 19], gold, 1.6);
  line(g, [19, 40, 15, 14], ink, 2.6); line(g, [19, 40, 15, 14], red, 1.2); line(g, [16, 18, 20, 17], gold, 1.6);
}, function (g, S) {
  if (S.wa) { g.save(); g.rotate(0.62); blade(g, '#e8a0a0', 26, 1.5); line(g, [-3, 0, 3, 0], gold, 2); line(g, [0, 0, 0, 5], '#8e1d22', 2.4); g.restore(); }
  line(g, [0, 5, 0, -27], ink, 3); line(g, [0, 5, 0, -27], white, 1.5);
  line(g, [-3, 0, 3, 0], gold, 2); line(g, [0, 0, 0, 5], '#3d2a44', 2.4);
  if (S.wa) { line(g, [3, -24, 6, -28], cream, 0.9); line(g, [-3, -22, -6, -26], cream, 0.9); }
}, function (g, S) {
  if (S.wa) { face(g, [22, 38, 28, 38, 30, 43, 22, 43], '#1f4a36'); face(g, [42, 38, 36, 38, 34, 43, 42, 43], '#1f4a36'); line(g, [26, 39, 38, 43], '#a8503c', 0.9); }
  else { face(g, [22, 38, 42, 38, 42, 43, 22, 43], white); line(g, [29, 38, 32, 41, 35, 38], '#c8c0b0', 0.9); }
  face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], green); line(g, [22, 45, 42, 45], '#2e6a3c', 0.8);
  if (S.wa) line(g, [24, 43.4, 28, 43.4], red, 1.4);
});
// 산지: 한쪽 눈을 덮은 노란 머리, 끝이 말린 눈썹, 입에 문 막대 사탕, 손에는 프라이팬, 목에는 검은 타이. 각성하면 팬에 큰 불이 오르고 등 뒤에서 불길이 휘돈다
hero('sanji', function (g, S) {
  face(g, [16, 16, 20, 8, 31, 5.6, 42, 8, 46, 16, 40, 12, 31, 10.4, 24, 12, 22, 27, 17, 28], yellow);
  face(g, [22, 13, 30, 12, 31, 24, 27, 27, 22, 27], yellow); line(g, [24, 14, 24.6, 25], '#c8a82a', 0.7); line(g, [27.6, 13.6, 28.4, 24.6], '#c8a82a', 0.7);
  curve(g, 36, 20, 41, 18.4, 43, 20.6, ink, 0.9); curve(g, 43, 20.6, 44.4, 22.4, 42.6, 22.6, ink, 0.8);
  line(g, [41, 33, 47, 34.4], white, 1.2); dot(g, 47.6, 34.4, 1, pink);
  if (S.wa) { face(g, [46, 16, 49, 9, 50.6, 13, 53, 8, 52.6, 17, 49, 19.6], orange); face(g, [48.4, 16.6, 49.6, 13, 51, 16.6], cream); }
}, function (g, S) {
  if (!S.wa) return;
  face(g, [22, 47, 8, 47, 7, 38, 10.6, 41, 9, 29, 14.6, 36, 15.6, 26, 22, 36], orange); face(g, [21, 46, 11, 46, 12, 40, 15, 43, 16, 35, 21, 41], yellow);
  face(g, [42, 46, 54, 47, 55, 39, 51.6, 42, 51, 33, 47, 39, 42, 38], orange);
}, function (g, S) {
  line(g, [0, 4, 0, -8], ink, 2.4); line(g, [0, 4, 0, -8], brown, 1.2);
  oval(g, 0, -14, 7.4, 6, black); oval(g, 0, -14.4, 5.4, 4, '#4a4a58');
  if (S.wa) { flame(g, 0, -17, 1, orange, cream); dot(g, -7, -27, 0.9, yellow); dot(g, 7, -29, 0.9, yellow); }
  else if (S.pose === 'atk') { face(g, [-3, -17, 0, -24, 1, -19, 4, -23, 3, -16], orange); face(g, [-1, -17, 0, -21, 2, -17], cream); }
  else { oval(g, 0, -15, 2.6, 2, white); dot(g, 0, -15.2, 1.1, yellow); }
}, function (g) {
  face(g, [29, 38, 35, 38, 33.6, 41, 35, 47, 32, 49, 29, 47, 30.4, 41], black);
  line(g, [26, 38, 32, 41, 38, 38], white, 1.4); dot(g, 25.6, 43, 0.8, gold); dot(g, 25.6, 46, 0.8, gold);
});
// 이타치: 뒤로 묶은 긴 검은 머리, 줄이 그어진 이마 보호대, 붉은 눈과 눈 밑의 줄, 턱까지 올라온 검은 옷깃, 손에는 까마귀. 각성하면 등 뒤에 주황빛 갈비뼈 기운이 서고 까마귀가 둘이 된다
A.eyes('narutto', red, { color: red, pupil: ink, size: 1.7 });
hero('narutto', function (g, S) {
  face(g, [15, 26, 10, 30, 9, 41, 13.6, 42, 16, 32], black); line(g, [14, 30, 17, 31], red, 1.2);
  face(g, [15, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 41, 15, 36, 17, 31, 14, 26, 17, 22, 15, 22, 30], black);
  face(g, [17, 13, 45, 13, 45, 17, 17, 17], '#3a3a48'); face(g, [26, 13.4, 38, 13.4, 38, 16.6, 26, 16.6], steel); line(g, [27, 15, 37, 15], ink, 0.9);
  line(g, [33.3, 28.6, 31.2, 31.5], ink, .6); line(g, [39, 28, 40, 31], ink, .6);
  if (S.wa) line(g, [32.1, 28.7, 31.2, 31], '#8e1d22', .8);
}, function (g, S) {
  face(g, [17, 22, 13, 24, 11, 44, 16, 44], black); face(g, [23, 21, 10, 25, 7, 47, 22, 47], '#16161e'); line(g, [11, 27, 9, 46], '#8e1d22', 0.9);
  if (S.wa) {      // 갈비뼈 기운은 옷자락 위에 겹쳐야 왼쪽에서도 보인다
    var c = '#f08a24', i, p = [[22, 45, 6, 43, 9, 31], [22, 38, 7, 33, 11, 21], [23, 30, 9, 23, 14, 11], [42, 45, 57, 43, 55, 31], [42, 38, 56, 33, 53, 21], [41, 30, 54, 23, 50, 11]];
    for (i = 0; i < p.length; i++) { curve(g, p[i][0], p[i][1], p[i][2], p[i][3], p[i][4], p[i][5], '#a8501c', 3.6); curve(g, p[i][0], p[i][1], p[i][2], p[i][3], p[i][4], p[i][5], c, 2.2); }
  }
}, function (g, S) {
  function crow(x, y, k) {
    oval(g, x, y, 5 * k, 3.6 * k, black); dot(g, x + 4 * k, y - 2.6 * k, 2.2 * k, black); face(g, [x + 5.6 * k, y - 3 * k, x + 9.6 * k, y - 2 * k, x + 5.6 * k, y - 1.4 * k], '#4a4a58');
    face(g, [x - 4 * k, y, x - 10 * k, y - 4 * k, x - 9 * k, y + 2 * k], black); dot(g, x + 4.6 * k, y - 3 * k, 0.6 * k, red);
    if (S.pose === 'atk' || S.wa) { face(g, [x - 2 * k, y - 3 * k, x - 6 * k, y - 10 * k, x + 2 * k, y - 4 * k], black); face(g, [x + 2 * k, y - 3 * k, x + 4 * k, y - 11 * k, x + 5 * k, y - 3 * k], black); }
  }
  crow(0, -9, 1);
  if (S.wa) { oval(g, -2, -24, 3.6, 2.6, black); face(g, [-4, -25, -9, -30, -1, -26, 1, -32, 2, -25], black); dot(g, 1.4, -26, 1.6, black); dot(g, 1.8, -26.4, 0.5, red); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#16161e'); face(g, [23, 35.6, 41, 35.6, 43, 39.6, 21, 39.6], '#16161e'); line(g, [23, 39.4, 41, 39.4], '#8e1d22', 1);
  line(g, [32, 40, 32, 47], '#3a3a48', 0.8); dot(g, 30, 42, 0.8, '#3a3a48'); dot(g, 30, 45, 0.8, '#3a3a48');
});
// 리바위: 가르마 탄 검은 머리 위에 흰 머릿수건, 목에 흰 스카프, 풀빛 망토와 허리의 쇠 상자, 손에는 먼지떨이. 각성하면 수건을 벗고 눈썹이 서며 가는 칼 두 자루를 엇갈려 든다(망토가 날린다)
hero('ribawi', function (g, S) {
  face(g, [16, 22, 17, 12, 24, 7, 31, 6, 38, 7, 45, 12, 46, 20, 41, 13, 33, 11, 31, 16, 29, 11, 21, 13], black);
  line(g, [31, 7, 31, 15], '#3a3a48', 0.7);
  if (S.wa) { line(g, [27, 21, 33, 22.8], ink, 1.3); line(g, [36.6, 22.8, 42.6, 21], ink, 1.3); }
  else { face(g, [16, 15, 18, 9, 24, 5.6, 31, 4.6, 38, 5.6, 44, 9, 46, 15, 31, 10.6], white); face(g, [16.6, 13, 10, 12, 12.6, 16, 9.6, 19, 16, 17.6], white); line(g, [20, 11.6, 31, 8, 42, 11.6], '#cfc8b4', 0.7); }
  face(g, [23, 36, 41, 36, 39, 39.6, 25, 39.6], white); dot(g, 36, 37.6, 0.9, steel);
}, function (g, S) {
  if (S.wa) { face(g, [22, 21, 8, 19, 11, 28, 4, 31, 10, 37, 5, 45, 21, 47], '#4a6b52'); line(g, [10, 23, 13, 30], '#2a3f33', 0.8); }
  else face(g, [22, 21, 9, 25, 7, 46, 21, 47], '#4a6b52');
  face(g, [9, 38, 20, 36, 21, 43, 10, 45], steel); line(g, [12, 38.6, 12.6, 44], '#5a6478', 0.7); line(g, [15, 38, 15.6, 43.6], '#5a6478', 0.7); line(g, [18, 37.4, 18.6, 43], '#5a6478', 0.7);
}, function (g, S) {
  var i;
  if (S.wa) {
    for (i = -1; i <= 1; i += 2) {
      g.save(); g.rotate(i * 0.5); blade(g, silver, 27, 1.2);
      for (var k = 0; k < 5; k++) line(g, [-1, -5 - k * 4.4, 1, -6 - k * 4.4], '#5a6478', 0.5);
      line(g, [-2.6, 0, 2.6, 0], '#3a3a48', 2.2); line(g, [0, 4, 0, 0], brown, 1.8); g.restore();
    }
    curve(g, -12, -16, 0, -30, 12, -18, cream, 1);
    return;
  }
  line(g, [0, 6, 0, -14], ink, 2.4); line(g, [0, 6, 0, -14], brown, 1.2);
  for (i = -2; i <= 2; i++) { line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], ink, 2.2); line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], i % 2 ? cream : white, 1.2); }
  dot(g, 0, -14, 1.6, gold);
}, function (g) {
  face(g, [27, 39, 37, 39, 35, 45, 32, 47, 29, 45], white); line(g, [32, 40, 32, 46], '#cfc8b4', 0.7);
  line(g, [23, 41, 27, 42], brown, 1.1); line(g, [41, 41, 37, 42], brown, 1.1); line(g, [22, 45.6, 42, 45.6], brown, 1.2);
});
// 타쿠: 졸린 눈의 평범한 머리, 등에는 두부 한 모를 그린 흰 깃발, 손에는 물 담긴 컵, 가슴에는 흰 앞치마. 각성하면 눈을 뜨고 머리가 바람에 눕는다. 손에는 운전대, 등 뒤로 흰 연기
hero('taku', function (g, S) {
  if (S.wa) {
    face(g, [16, 20, 13, 13, 18, 12, 16, 7, 23, 8, 26, 5, 36, 6, 44, 10, 46, 18, 40, 12, 31, 13, 22, 12], '#3a2d26');
    line(g, [27, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1.1);
    line(g, [9, 15, 4, 15], white, 0.9); line(g, [10, 20, 3, 20], white, 0.9); line(g, [9, 25, 5, 25], white, 0.9);
    return;
  }
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 12, 31, 13, 22, 12], '#3a2d26'); face(g, [22, 12, 26, 17, 29, 12.6, 33, 16, 36, 12.4], '#3a2d26');
  line(g, [27.6, 24.2, 33, 24.2], ink, 1.1); line(g, [36.4, 24.2, 41.6, 24.2], ink, 1.1);
}, function (g, S) {
  line(g, [13, 46, 13, 8], ink, 2); line(g, [13, 46, 13, 8], brown, 1);
  if (S.wa) face(g, [1, 10, 13, 9, 13, 24, 2, 22, 5, 19, 1, 16, 4.6, 13], white); else face(g, [3, 9, 13, 9, 13, 24, 3, 24], white);
  face(g, [5, 15.4, 10, 15.4, 10, 20.4, 5, 20.4], '#f4f0e0'); face(g, [5, 15.4, 6.6, 13.4, 11.6, 13.4, 10, 15.4], '#fffaf0'); face(g, [10, 15.4, 11.6, 13.4, 11.6, 18.4, 10, 20.4], '#d8d2c4');
  if (S.wa) al(g, 0.8, function (g) { dot(g, 8, 40, 4, white); dot(g, 4.6, 36, 3, white); dot(g, 11.6, 34, 2.6, white); dot(g, 5, 44, 2.4, white); });
}, function (g, S) {
  if (S.wa) {
    g.lineWidth = 4; g.strokeStyle = ink; g.beginPath(); g.arc(0, -9, 7, 0, 6.2832); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = '#3a3a48'; g.beginPath(); g.arc(0, -9, 7, 0, 6.2832); g.stroke();
    line(g, [0, -9, 0, -15.6], '#5a5a66', 1.6); line(g, [0, -9, -5.6, -5.6], '#5a5a66', 1.6); line(g, [0, -9, 5.6, -5.6], '#5a5a66', 1.6); dot(g, 0, -9, 2, '#5a5a66');
    return;
  }
  face(g, [-4, -12, 4, -12, 3, -2, -3, -2], '#e9f4ff'); face(g, [-3.4, -9, 3.4, -9, 3, -2.6, -3, -2.6], sky);
  line(g, [-4, -12, 4, -12], white, 1);
  if (S.pose === 'atk') { dot(g, -5, -14, 0.9, sky); dot(g, 5.4, -15, 0.8, sky); }
}, function (g) {
  face(g, [25, 40, 39, 40, 40, 47.4, 24, 47.4], white); line(g, [28, 44, 36, 44], '#d8d2c4', 0.8); line(g, [27, 40, 25, 38], white, 1.2); line(g, [37, 40, 39, 38], white, 1.2);
});
// 이노스케: 머리를 다 덮은 멧돼지 탈(엄니와 푸른 눈), 이가 빠진 칼, 맨가슴에 털 허리띠. 각성하면 칼이 둘이 되고 콧김을 뿜는다
hero('tanjiru', function (g, S) {
  oval(g, 31, 19, 16, 14.6, '#9a8a7a');
  face(g, [18, 10, 13, 3.4, 23, 6], '#8a7a6a'); face(g, [44, 10, 49, 3.4, 39, 6], '#8a7a6a');
  oval(g, 37, 26, 6.6, 5, '#c8b8a4'); dot(g, 35, 26, 1, '#6a4a3a'); dot(g, 39, 26, 1, '#6a4a3a');
  dot(g, 27, 19, 2.4, white); dot(g, 41, 19, 2.4, white); dot(g, 27.4, 19.2, 1.2, '#3f6fd0'); dot(g, 41.4, 19.2, 1.2, '#3f6fd0');
  face(g, [31, 30, 33, 26, 34.6, 30], white); face(g, [39.4, 30, 41, 26, 43, 30], white);
  line(g, [22, 8, 28, 12], '#6a5a4a', 0.8); line(g, [31, 5, 31, 11], '#6a5a4a', 0.8);
  if (S.wa) { curve(g, 44, 26, 49, 25, 50, 21, white, 1.3); curve(g, 44, 28, 50, 29, 52, 26, white, 1.1); line(g, [23, 15.6, 29, 17], '#5a4a3a', 1.3); line(g, [39, 17, 45, 15.6], '#5a4a3a', 1.3); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -26], ink, 3); line(g, [0, 6, 0, -26], steel, 1.6);
  for (var i = 0; i < 5; i++) face(g, [0.8, -4 - i * 4.4, 3.4, -6 - i * 4.4, 0.8, -7.6 - i * 4.4], steel);
  line(g, [-3, 0, 3, 0], '#3a2d26', 2.2);
  if (S.wa) { g.save(); g.translate(5, 2); g.rotate(0.5); line(g, [0, 6, 0, -22], ink, 3); line(g, [0, 6, 0, -22], steel, 1.6); g.restore(); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 44, 22, 44], skin); line(g, [32, 38.6, 32, 43.4], '#d8b890', 0.7);
  face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], '#8a6a4a'); line(g, [24, 44.6, 25, 47], '#6a4a2c', 0.7); line(g, [30, 44.6, 31, 47], '#6a4a2c', 0.7); line(g, [36, 44.6, 37, 47], '#6a4a2c', 0.7);
});
// 영이: 양 갈래로 묶은 머리와 가지런한 앞머리, 깜빡이지 않는 큰 눈, 주황 옷에 노란 깃, 활에는 무궁화 한 송이. 각성하면 두 눈이 붉어지고 눈에서 붉은 빛이 부채꼴로 훑는다
A.eyes('youngi', { color: white, round: 2.6, pupil: ink }, { color: white, round: 2.6, pupil: red, ray: true });
hero('youngi', function (g, S) {
  oval(g, 13, 22, 4.6, 7, black); oval(g, 49, 22, 4.6, 7, black);
  dot(g, 16.6, 17, 1.4, pink); dot(g, 45.4, 17, 1.4, pink);
  face(g, [17, 16, 19, 8, 31, 6, 43, 8, 45, 16, 45, 18, 17, 18], black);
  line(g, [18, 18.4, 44, 18.4], '#3a3440', 0.8);
  if (S.eyeOrigins) {
    var x = S.eyeOrigins[1][0], y = S.eyeOrigins[1][1];
    al(g, .3, function (g) { face(g, [x, y, 57, 16, 57, 32], red); }); line(g, [x, y, 57, 16], '#ff7a6a', .7); line(g, [x, y, 57, 32], '#ff7a6a', .7);
  }
}, null, function (g) {
  curve(g, 0, 10, 9, -6, 0, -22, ink, 3); curve(g, 0, 10, 9, -6, 0, -22, brown, 1.6);
  line(g, [0, 10, 0, -22], cream, 0.6);
  for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; oval(g, 5 + Math.cos(a) * 2.6, -6 + Math.sin(a) * 2.6, 2.2, 1.5, pink, a); }
  dot(g, 5, -6, 1.3, red);
}, function (g) {
  face(g, [22, 39, 42, 39, 43, 47.4, 21, 47.4], orange);
  face(g, [26, 38, 32, 41, 38, 38, 36, 42, 32, 44, 28, 42], yellow);
});
// 도깨비: 긴 검은 외투 깃, 가슴에 꽂힌 칼자루, 손에는 촛불. 각성하면 어깨에 첫눈이 내리고 촛불 대신 푸른 불이 타는 큰 칼을 든다
hero('dokkaebi', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 33, 5.6, 42, 8, 46, 16, 42, 13, 34, 11, 27, 13, 21, 15], '#2a2430'); face(g, [27, 13, 30, 18.6, 34, 11], '#2a2430');
  face(g, [18, 37, 12, 27, 22, 32], '#3c3a52'); face(g, [44, 37, 50, 28, 42, 32], '#3c3a52');
  if (S.wa) { dot(g, 14, 12, 1, white); dot(g, 49, 9, 1, white); dot(g, 22, 4, 0.9, white); dot(g, 41, 4, 0.9, white); dot(g, 11, 22, 0.8, white); dot(g, 52, 19, 0.8, white); oval(g, 14.6, 30.6, 3, 1.3, white); oval(g, 47.6, 30.6, 2.6, 1.2, white); }
}, function (g) {
  face(g, [23, 21, 10, 25, 7, 47, 22, 47], '#3c3a52'); line(g, [10, 27, 8, 46], '#55526e', 0.9);
}, function (g, S) {
  if (S.wa) {
    face(g, [-6, -8, -7, -20, -3.6, -15, -2, -30, 0, -40, 2.6, -31, 4, -17, 7, -22, 6, -8], '#3f7fd0'); face(g, [-3, -6, -2.6, -20, 0, -34, 2.6, -20, 3, -6], silver); line(g, [0, -8, 0, -31], white, 0.6);
    line(g, [-5, -5, 5, -5], ink, 3); line(g, [-5, -5, 5, -5], gold, 1.7); line(g, [0, -4, 0, 5], ink, 3); line(g, [0, -4, 0, 5], '#3a2d26', 1.7); dot(g, 0, 6, 1.3, gold);
    dot(g, -7, -27, 0.9, sky); dot(g, 7, -30, 0.9, sky);
    return;
  }
  face(g, [-2, -12, 2, -12, 2, 4, -2, 4], cream); line(g, [0, -12, 0, -14.6], ink, 0.7);
  face(g, [-2.2, -15, 0, -21.6, 2.2, -15, 0, -13.6], orange); face(g, [-1, -15, 0, -18.6, 1, -15], cream);
  oval(g, 0, 5, 4.4, 1.4, gold);
}, function (g, S) {
  face(g, [22, 37, 30, 40, 27, 47.4, 21, 47.4], '#3c3a52'); face(g, [42, 37, 34, 40, 37, 47.4, 43, 47.4], '#3c3a52');
  if (S.wa) { line(g, [31, 44, 35, 40], '#8fd0ff', 1.6); return; }
  line(g, [30.4, 44.6, 36.4, 39], ink, 2.6); line(g, [30.4, 44.6, 36.4, 39], steel, 1.3);
  line(g, [33.6, 38.6, 38.6, 42.6], gold, 1.8); dot(g, 37.6, 37.6, 1.3, sky);
});
// 영우: 단정한 단발과 커다란 머리띠 이어폰, 손에는 고래 인형, 가슴에는 금빛 배지. 각성하면 머리 위로 큰 고래가 물을 뿜으며 헤엄치고 물방울이 뜬다
hero('youngu', function (g, S) {
  face(g, [16, 30, 16, 13, 23, 7, 31, 6, 39, 7, 46, 13, 46, 21, 42, 14, 31, 12.4, 21, 14, 21, 30], '#2c2630');
  curve(g, 17, 17, 31, 1, 45, 17, ink, 3.2); curve(g, 17, 17, 31, 1, 45, 17, white, 1.8);
  oval(g, 18, 23, 3.8, 5.2, white); oval(g, 18, 23, 2, 3, blue);
  if (S.wa) {
    oval(g, 47, 10, 8.6, 4.8, blue, 0.16); oval(g, 46, 11.6, 6, 2, white, 0.16); face(g, [54, 10, 57, 5, 56, 10.6, 58, 14], blue); dot(g, 41.6, 8.6, 0.8, ink);
    curve(g, 44, 5.6, 43, 3.4, 40.6, 3.6, sky, 1); curve(g, 44, 5.6, 45.4, 3.4, 47.6, 3.6, sky, 1);
    g.lineWidth = 0.8; g.strokeStyle = '#dff2ff'; g.beginPath(); g.arc(12, 9, 2.2, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(9.6, 15, 1.4, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(53, 20, 1.6, 0, 6.2832); g.stroke();
  }
}, null, function (g, S) {
  oval(g, 0, -8, 8, 4.6, blue, -0.2); oval(g, 1, -6.4, 6, 2, white, -0.2);
  face(g, [-7, -9, -12, -13, -11, -8, -13, -4], blue);
  dot(g, 4.4, -9.6, 0.8, ink);
  if (S.wa || S.pose === 'atk') { curve(g, 1, -13, 0, -18, -3, -19, sky, 1); curve(g, 1, -13, 2.4, -18, 5.4, -19, sky, 1); }
}, function (g) {
  face(g, [24, 38, 31, 41, 28, 47.4, 23, 47.4], '#27447a'); face(g, [40, 38, 33, 41, 36, 47.4, 41, 47.4], '#27447a');
  face(g, [29, 38, 35, 38, 32, 41.4], white); dot(g, 37.6, 42.4, 1.5, gold); dot(g, 37.6, 42.4, 0.6, cream);
});
})();
