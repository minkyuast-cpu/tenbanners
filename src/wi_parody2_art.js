// 패러디 영웅 둘째 묶음 스무 명의 머리와 손. 첫 묶음(wi_parody_art.js)과 같은 붓으로, 가장 눈에 띄는 것 하나씩을 크게 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#5aa544', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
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
// 스티부: 날개 달린 파란 두건, 둥근 방패(붉고 희고 파란 고리에 별), 가슴에 흰 별
hero('stibu', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 15, 31, 14, 22, 15], blue);
  face(g, [16, 14, 11, 10, 13, 16, 10, 16, 15, 19], white); star(g, 31, 9.6, 2.6, white);
}, null, function (g) {
  dot(g, 0, -8, 9.6, red); dot(g, 0, -8, 7.2, white); dot(g, 0, -8, 4.8, red); dot(g, 0, -8, 3, blue); star(g, 0, -8, 2.4, white);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], blue); star(g, 32, 41.6, 2.8, white);
  line(g, [26, 45, 26, 47.4], red, 1.4); line(g, [30, 45, 30, 47.4], white, 1.4); line(g, [34, 45, 34, 47.4], red, 1.4); line(g, [38, 45, 38, 47.4], white, 1.4);
});
// 또니: 붉은 투구에 올린 금빛 얼굴 가리개, 턱수염, 가슴에서 빛나는 동그라미, 손바닥의 빛
hero('toni', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 41, 15, 31, 14, 21, 15], red);
  face(g, [24, 6.6, 38, 6.6, 40, 13.6, 22, 13.6], gold); line(g, [26, 10, 36, 10], '#b8862c', 0.8);
  line(g, [35, 32.6, 41, 32.6], ink, 0.9); face(g, [36, 33.4, 40, 33.4, 38, 36.6], ink);
}, null, function (g, S) {
  oval(g, 0, -6, 4.6, 5.6, red); dot(g, 0.6, -6.4, 2.6, sky); dot(g, 0.6, -6.4, 1.3, white);
  if (S.pose === 'atk' || S.wa) { line(g, [2, -8, 10, -14], sky, 2); line(g, [2, -8, 10, -14], white, 0.9); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], red); line(g, [22, 44.4, 42, 44.4], gold, 1.2);
  dot(g, 32, 41.4, 3, sky); dot(g, 32, 41.4, 1.6, white);
});
// 헝크: 헝클어진 짙은 풀빛 머리와 굵은 눈썹, 찢어진 보랏빛 옷자락, 초록 주먹
hero('hunk', function (g) {
  face(g, [15, 22, 14, 12, 19, 13, 20, 6, 26, 10, 30, 4, 35, 9, 41, 5, 42, 11, 48, 12, 46, 22, 40, 15, 31, 14, 22, 15], '#2a3a24');
  line(g, [26, 21, 33, 22.6], ink, 1.8); line(g, [35, 22.6, 42, 21], ink, 1.8);
  line(g, [35, 33.4, 41, 33.4], ink, 1);
}, null, function (g, S) {
  oval(g, 0, -7, 7.4, 7, green); line(g, [-3, -10, -3, -5], '#2f6a2c', 0.8); line(g, [0, -11, 0, -5], '#2f6a2c', 0.8); line(g, [3, -10, 3, -5], '#2f6a2c', 0.8);
  if (S.pose === 'atk') { line(g, [-9, -15, -12, -19], cream, 1); line(g, [9, -15, 12, -19], cream, 1); line(g, [0, -16, 0, -21], cream, 1); }
}, function (g) {
  face(g, [22, 42, 26, 40, 30, 43, 34, 40, 38, 43, 42, 41, 42, 47.4, 22, 47.4], purple);
});
// 로끼: 길게 휜 금빛 뿔 투구, 풀빛 망토, 푸른 보석 박힌 창
hero('rokki', function (g) {
  face(g, [17, 18, 18, 10, 25, 6, 31, 5, 37, 6, 44, 10, 45, 18, 31, 13], gold);
  curve(g, 20, 9, 12, 2, 20, -3, ink, 3.2); curve(g, 20, 9, 12, 2, 20, -3, gold, 1.8);
  curve(g, 42, 9, 50, 2, 42, -3, ink, 3.2); curve(g, 42, 9, 50, 2, 42, -3, gold, 1.8);
  line(g, [31, 6, 31, 13], '#b8862c', 0.8);
}, function (g) { cape(g, '#3f8a4a'); }, function (g, S) {
  line(g, [0, 8, 0, -30], ink, 2.8); line(g, [0, 8, 0, -30], gold, 1.4);
  face(g, [-3, -30, 0, -40, 3, -30, 0, -27], gold); dot(g, 0, -32, 1.9, sky);
  if (S.wa || S.pose === 'atk') { dot(g, 0, -32, 3.4, '#8fd0ff66'); }
}, function (g) {
  face(g, [24, 38, 40, 38, 38, 47, 26, 47], '#1f4a2a'); line(g, [27, 40, 32, 45, 37, 40], gold, 1.2);
});
// 클린투: 보랏빛 색안경, 등에 화살통, 보랏빛 활
hero('klintu', function (g) {
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 12, 31, 12, 22, 12], '#6a4a30');
  face(g, [26, 22, 44, 22, 43, 26.4, 27, 26.4], purple); line(g, [26, 22, 18, 21], ink, 0.9);
}, function (g) {
  face(g, [9, 20, 16, 18, 19, 40, 12, 42], brown);
  line(g, [11, 20, 9, 11], cream, 1); line(g, [13, 19, 13, 10], cream, 1); line(g, [15, 19, 17, 10], cream, 1);
  dot(g, 9, 10.4, 1.3, red); dot(g, 13, 9.4, 1.3, red); dot(g, 17, 9.6, 1.3, red);
}, function (g) {
  curve(g, 0, 10, 10, -6, 0, -22, ink, 3); curve(g, 0, 10, 10, -6, 0, -22, purple, 1.6);
  line(g, [0, 10, 0, -22], cream, 0.6); line(g, [-4, -6, 9, -6], cream, 1); face(g, [9, -8, 13, -6, 9, -4], steel);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2c2238'); line(g, [26, 40, 32, 45, 38, 40], purple, 1.6);
});
// 피타: 머리를 다 덮은 붉은 복면과 크고 흰 눈, 등에는 책가방, 손끝의 거미줄
hero('pito', function (g, S) {
  oval(g, 31, 20, 15.4, 14.6, S.wa ? black : red);
  line(g, [31, 6, 31, 34], S.wa ? '#3a3a48' : '#8e1d22', 0.6); curve(g, 17, 16, 31, 12, 45, 16, S.wa ? '#3a3a48' : '#8e1d22', 0.6); curve(g, 17, 26, 31, 22, 45, 26, S.wa ? '#3a3a48' : '#8e1d22', 0.6);
  face(g, [24, 21, 31, 23, 30, 28, 25, 27], ink); face(g, [25, 22, 30, 23.6, 29.4, 27, 25.6, 26.4], white);
  face(g, [35, 23, 43, 21, 42, 27, 36, 28], ink); face(g, [36, 23.8, 42, 22.2, 41.2, 26.4, 36.6, 27], white);
}, function (g) {
  face(g, [8, 24, 19, 22, 20, 42, 9, 43], blue); line(g, [10, 30, 19, 29], '#1c3566', 0.9); dot(g, 14, 36, 1.4, yellow);
}, function (g, S) {
  curve(g, 0, 0, 6, -12, 2, -24, white, 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [2, -24, -4, -30], white, 0.9); line(g, [2, -24, 8, -31], white, 0.9); line(g, [2, -24, 2, -33], white, 0.9); curve(g, -3, -28, 2, -26, 7, -29, white, 0.7); }
}, function (g, S) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], S.wa ? black : red); face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], S.wa ? black : '#2f4fa8');
  dot(g, 32, 41, 1.5, S.wa ? white : ink); line(g, [29, 40, 35, 42], S.wa ? white : ink, 0.6); line(g, [29, 42, 35, 40], S.wa ? white : ink, 0.6);
});
// 그룻: 나무껍질 머리에 돋은 잔가지와 잎, 손에는 새싹 화분
hero('grut', function (g) {
  face(g, [15, 22, 16, 10, 22, 6, 28, 8, 33, 4, 38, 8, 44, 7, 46, 14, 47, 22, 40, 15, 31, 14, 22, 15], '#8a6a3c');
  line(g, [22, 7, 19, 0], brown, 1.6); line(g, [33, 5, 34, -2], brown, 1.6); line(g, [43, 8, 47, 2], brown, 1.4);
  oval(g, 18, -1, 2.6, 1.6, leaf, 0.6); oval(g, 35.6, -3, 2.6, 1.6, leaf, -0.4); oval(g, 48.6, 1, 2.4, 1.5, leaf, 0.3);
  line(g, [20, 12, 22, 18], '#4a3520', 0.7); line(g, [40, 10, 41, 15], '#4a3520', 0.7);
}, function (g) {
  line(g, [16, 40, 8, 26], brown, 2.2); line(g, [10, 30, 5, 28], brown, 1.4); oval(g, 4, 27, 2.4, 1.5, leaf, 0.4);
}, function (g, S) {
  face(g, [-5, -8, 5, -8, 3.6, 0, -3.6, 0], '#b8623c'); line(g, [-5.6, -8, 5.6, -8], '#8e4a2c', 1.4);
  line(g, [0, -8, 0, -15], leaf, 1.2); oval(g, -2.4, -14.6, 2.6, 1.5, leaf, -0.5); oval(g, 2.4, -16, 2.6, 1.5, leaf, 0.5);
  if (S.wa) dot(g, 0, -18.6, 1.6, pink);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#8a6a3c'); line(g, [26, 38, 27, 47], '#4a3520', 0.7); line(g, [33, 38, 32, 47], '#4a3520', 0.7); line(g, [38, 38, 39, 47], '#4a3520', 0.7);
});
// 닥터 스트레인지: 옆머리가 센 검은 머리와 턱수염, 깃을 세운 붉은 망토, 가슴의 금빛 눈, 손끝의 주황 마법진
hero('toru', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], '#22222c');
  face(g, [16, 20, 17, 13, 21, 14, 21, 21], silver); face(g, [46, 20, 45, 13, 41, 14, 41, 21], silver);
  line(g, [35, 32.6, 41, 32.6], ink, 0.9); face(g, [36, 33.4, 40, 33.4, 38, 36.6], ink);
  face(g, [18, 36, 14, 24, 22, 32], '#c8322c'); face(g, [44, 36, 50, 24, 42, 32], '#c8322c');
}, function (g) { cape(g, '#c8322c'); }, function (g, S) {
  var r = S.pose === 'atk' || S.wa ? 9 : 7, c = '#f5a03a';
  for (var i = 0; i < 12; i++) { var a = i * 0.5236, b = (i + 1) * 0.5236; line(g, [Math.cos(a) * r, -11 + Math.sin(a) * r, Math.cos(b) * r, -11 + Math.sin(b) * r], c, 1.2); }
  line(g, [-r * 0.7, -11 - r * 0.7, r * 0.7, -11 + r * 0.7], c, 0.8); line(g, [r * 0.7, -11 - r * 0.7, -r * 0.7, -11 + r * 0.7], c, 0.8);
  face(g, [0, -11 - r * 0.55, r * 0.55, -11, 0, -11 + r * 0.55, -r * 0.55, -11], '#f5a03a55'); dot(g, 0, -11, 1.4, cream);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2f4fa8'); line(g, [22, 44, 42, 44], brown, 1.6);
  oval(g, 32, 41, 3.2, 2.2, gold); dot(g, 32, 41, 1.1, '#3fd08a');
});
// 타노수: 금빛 투구와 주름진 턱, 보석 여섯 개 박힌 금장갑
hero('tanosu', function (g) {
  face(g, [16, 20, 17, 10, 24, 5, 31, 4, 38, 5, 45, 10, 46, 20, 41, 14, 31, 12, 21, 14], gold);
  line(g, [31, 5, 31, 12], '#b8862c', 0.9); line(g, [24, 7, 26, 13], '#b8862c', 0.7); line(g, [38, 7, 36, 13], '#b8862c', 0.7);
  line(g, [35, 32, 35, 35.6], purple, 0.9); line(g, [37.4, 32.4, 37.4, 36], purple, 0.9); line(g, [39.8, 32, 39.8, 35.6], purple, 0.9);
}, null, function (g, S) {
  oval(g, 0, -7, 6, 7, gold); face(g, [-5, -2, 5, -2, 4, 4, -4, 4], gold);
  var gems = [red, blue, yellow, purple, green, orange];
  for (var i = 0; i < 4; i++) dot(g, -3.6 + i * 2.4, -12.4, 1, gems[i]);
  dot(g, 4.6, -7, 1, gems[4]); dot(g, 0, -6.4, 1.9, gems[5]);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -6.4, 3.6, '#fff8ea88'); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#3a2a5a'); line(g, [22, 41, 32, 44, 42, 41], gold, 1.6);
});
// 스캅: 더듬이 달린 붉은 투구와 은빛 입마개, 손바닥 위의 개미 세 마리
hero('skat', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 41, 15, 31, 14, 21, 15], red);
  line(g, [24, 7, 20, -1], ink, 1.2); dot(g, 20, -1.6, 1.3, red); line(g, [38, 7, 42, -1], ink, 1.2); dot(g, 42, -1.6, 1.3, red);
  face(g, [33, 29, 43, 29, 42, 35, 34, 35], silver); line(g, [35, 31, 41, 31], ink, 0.6); line(g, [35, 33, 41, 33], ink, 0.6);
  oval(g, 37.6, 24, 3, 2.2, '#f2c84a');
}, null, function (g) {
  for (var i = 0; i < 3; i++) { var x = -4 + i * 4, y = -6 - (i % 2) * 3; dot(g, x, y, 1.3, ink); dot(g, x + 1.8, y, 1, ink); dot(g, x - 1.6, y, 0.9, ink); line(g, [x - 1.6, y, x - 3, y - 2], ink, 0.5); line(g, [x - 1.6, y, x - 3.2, y + 1], ink, 0.5); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], red); face(g, [28, 38, 36, 38, 34, 47, 30, 47], black); line(g, [22, 43, 28, 42], black, 1); line(g, [36, 42, 42, 43], black, 1);
});
// 아라고른: 어깨에 닿는 짙은 머리와 까칠한 수염, 풀빛 망토, 긴 칼, 가슴의 흰 나무. 각성하면 날개 달린 은빛 관
hero('gandal', function (g, S) {
  face(g, [15, 33, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 33], '#3a2d26');
  for (var i = 0; i < 5; i++) dot(g, 34 + i * 2.2, 33.4 + (i % 2) * 0.8, 0.5, '#3a2d26');
  if (S.wa) { face(g, [20, 10, 22, 5, 31, 3, 40, 5, 42, 10, 31, 8], silver); face(g, [20, 8, 13, 2, 17, 10], white); face(g, [42, 8, 49, 2, 45, 10], white); dot(g, 31, 5.6, 1.2, white); }
}, function (g) { cape(g, '#3a4a3a'); }, function (g, S) {
  line(g, [0, 6, 0, -30], ink, 3.2); line(g, [0, 6, 0, -30], silver, 1.7); line(g, [0, -4, 0, -28], white, 0.5);
  line(g, [-4.4, 0, 4.4, 0], gold, 2); line(g, [0, 0, 0, 6], '#3a2d26', 2.4); dot(g, 0, 6.6, 1.3, gold);
  if (S.pose === 'atk' || S.wa) { line(g, [3, -26, 6, -31], cream, 0.9); line(g, [-3, -24, -6, -29], cream, 0.9); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#22302a'); line(g, [32, 40, 32, 46.6], white, 1);
  curve(g, 28, 41, 32, 38.6, 36, 41, white, 0.9); dot(g, 28, 41, 0.6, white); dot(g, 36, 41, 0.6, white); dot(g, 30, 39.6, 0.6, white); dot(g, 34, 39.6, 0.6, white);
});
// 짱이: 바가지 머리에 굵은 눈썹, 붉은 윗옷과 노란 바지, 손에는 초코 과자
hero('jjangi', function (g) {
  face(g, [16, 24, 16, 13, 22, 7, 31, 6, 40, 7, 46, 13, 46, 21, 41, 16, 31, 15, 21, 16], '#1e1a20');
  line(g, [26, 20.6, 33, 21.6], ink, 2.2); line(g, [35, 21.6, 42, 20.6], ink, 2.2);
  curve(g, 40, 29, 45, 30, 44, 34, pink, 1);
}, null, function (g) {
  face(g, [-5, -12, 5, -12, 5, -2, -5, -2], brown); face(g, [-5, -12, 5, -12, 5, -8.6, -5, -8.6], yellow);
  dot(g, -2, -5.4, 1.2, '#4a2a1c'); dot(g, 2, -5.4, 1.2, '#4a2a1c');
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 43.6, 22, 43.6], red); face(g, [22, 43.6, 42, 43.6, 42, 47.4, 22, 47.4], yellow);
});
// 세라: 경단 두 개에서 길게 늘어진 양 갈래 머리, 이마의 초승달, 달 지팡이, 가슴의 붉은 리본
hero('sera', function (g) {
  dot(g, 18, 6, 4.4, yellow); dot(g, 44, 6, 4.4, yellow); dot(g, 18, 6, 1.6, red); dot(g, 44, 6, 1.6, red);
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 13, 31, 12, 22, 13], yellow);
  curve(g, 28, 14, 31, 17, 34, 14, gold, 1.4); dot(g, 31, 15.4, 1, cream);
}, function (g) {
  face(g, [15, 9, 19, 9, 13, 46, 8, 46], yellow); line(g, [16, 12, 11, 44], '#d8a83c', 0.7);
}, function (g, S) {
  line(g, [0, 6, 0, -14], ink, 2.2); line(g, [0, 6, 0, -14], pink, 1.1);
  curve(g, -4, -16, 0, -26, 5, -18, ink, 3); curve(g, -4, -16, 0, -26, 5, -18, gold, 1.7);
  dot(g, 0.4, -17, 1.6, red);
  if (S.pose === 'atk' || S.wa) { star(g, 6, -26, 2, cream); star(g, -6, -24, 1.4, cream); }
}, function (g) {
  face(g, [22, 38, 42, 38, 41, 47, 23, 47], white); face(g, [22, 38, 32, 43, 42, 38, 42, 40.6, 32, 46, 22, 40.6], '#3f6fd0');
  face(g, [27, 41, 32, 43.4, 27, 46], red); face(g, [37, 41, 32, 43.4, 37, 46], red); dot(g, 32, 43.4, 1.3, gold);
});
// 스폰지밥: 구멍 난 네모난 노란 머리, 크고 둥근 눈과 앞니 둘, 흰 윗옷에 붉은 타이와 갈색 바지, 손에는 뒤집개
hero('ppopa', function (g) {
  face(g, [15, 4, 47, 4, 48, 34, 14, 34], yellow);
  dot(g, 19, 9, 1.6, '#c8a82a'); dot(g, 43, 8, 1.3, '#c8a82a'); dot(g, 18, 28, 1.4, '#c8a82a'); dot(g, 44, 27, 1.7, '#c8a82a'); dot(g, 24, 15, 1, '#c8a82a');
  dot(g, 28.6, 17, 4.4, white); dot(g, 37.4, 17, 4.4, white); dot(g, 29, 17.4, 1.9, sky); dot(g, 37.8, 17.4, 1.9, sky); dot(g, 29, 17.4, 0.9, ink); dot(g, 37.8, 17.4, 0.9, ink);
  curve(g, 24, 25, 33, 31, 42, 25, ink, 0.9); face(g, [30.6, 27.6, 32.8, 27.8, 32.8, 30.4, 30.6, 30.2], white); face(g, [33.6, 27.8, 35.8, 27.6, 35.8, 30.2, 33.6, 30.4], white);
  dot(g, 23, 24, 1.4, pink); dot(g, 43, 24, 1.4, pink);
}, null, function (g, S) {
  line(g, [0, 6, 0, -8], ink, 2.4); line(g, [0, 6, 0, -8], brown, 1.2);
  face(g, [-4, -18, 4, -18, 4, -8, -4, -8], silver); line(g, [-2, -16, -2, -10], steel, 0.7); line(g, [0, -16, 0, -10], steel, 0.7); line(g, [2, -16, 2, -10], steel, 0.7);
  if (S.pose === 'atk' || S.wa) { oval(g, 0, -22, 4, 2, '#8a5a2c'); line(g, [-4, -21, 4, -21], leaf, 0.9); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 43, 22, 43], white); face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], '#8a5a2c');
  face(g, [31, 38.6, 33, 38.6, 33.6, 42.6, 32, 44, 30.4, 42.6], red); line(g, [22, 43.2, 42, 43.2], ink, 0.8);
});
// 아쿠아: 긴 금발과 덥수룩한 수염, 주황 비늘 갑옷, 금빛 삼지창
hero('akua', function (g) {
  face(g, [15, 34, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 41, 14, 31, 13, 22, 15, 22, 34], '#c8a05a');
  face(g, [33, 31, 45, 31, 43, 37, 38, 39.6, 34, 37], '#b8862c');
}, function (g) { cape(g, '#2f7a5a'); }, function (g, S) {
  line(g, [0, 9, 0, -30], ink, 2.8); line(g, [0, 9, 0, -30], gold, 1.5);
  line(g, [-5, -30, 5, -30], gold, 1.8); face(g, [-6, -30, -5, -41, -3.6, -30], gold); face(g, [-1.2, -30, 0, -43, 1.2, -30], gold); face(g, [3.6, -30, 5, -41, 6, -30], gold);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -28, 0, -36, 8, -28, sky, 1.2); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], orange);
  for (var r = 0; r < 2; r++) for (var i = 0; i < 4; i++) curve(g, 23 + i * 5 + r * 2.5, 40 + r * 4, 25.5 + i * 5 + r * 2.5, 43 + r * 4, 28 + i * 5 + r * 2.5, 40 + r * 4, '#b85a1c', 0.7);
});
// 고난: 커다란 안경과 뻗친 앞머리, 붉은 나비넥타이, 손에는 축구공
hero('gonan', function (g) {
  face(g, [16, 22, 17, 11, 24, 6, 30, 7, 34, 1, 35, 7, 40, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], '#1e1a20');
  dot(g, 29.6, 24, 4.6, ink); dot(g, 29.6, 24, 3.6, '#e9f4ff'); dot(g, 38.4, 24, 4.6, ink); dot(g, 38.4, 24, 3.6, '#e9f4ff');
  line(g, [33.4, 24, 34.8, 24], ink, 1); line(g, [28, 22.4, 30, 21.6], white, 0.8); line(g, [37, 22.4, 39, 21.6], white, 0.8);
}, null, function (g, S) {
  dot(g, 0, -8, 5.6, white); face(g, [-1.6, -10, 1.6, -10, 2.4, -7.4, 0, -5.6, -2.4, -7.4], ink);
  dot(g, -4, -5, 1, ink); dot(g, 4, -5, 1, ink); dot(g, 0, -12.6, 1, ink);
  if (S.pose === 'atk') { line(g, [-7, -3, -11, 0], cream, 1); line(g, [-7, -8, -12, -8], cream, 1); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2f4fa8');
  face(g, [27, 38, 32, 40.6, 27, 43.4], red); face(g, [37, 38, 32, 40.6, 37, 43.4], red); dot(g, 32, 40.6, 1.2, '#8e1d22');
});
// 사이타: 반짝이는 민머리, 흰 망토, 노란 옷, 손에는 대파가 삐져나온 장바구니
hero('saita', function (g) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 16, 31, 15, 22, 16], skin);
  curve(g, 36, 8, 40, 9, 42, 13, white, 1.2);
}, function (g) { cape(g, white); }, function (g) {
  face(g, [-5, -9, 5, -9, 6, 2, -6, 2], white); curve(g, -3.6, -9, 0, -14, 3.6, -9, silver, 1);
  line(g, [2, -8, 5, -19], leaf, 1.8); line(g, [0, -8, 1, -17], '#f4f8e8', 1.6);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], yellow); line(g, [32, 38, 32, 47], '#b8962c', 0.8);
  face(g, [22, 44.4, 42, 44.4, 42, 46.4, 22, 46.4], ink); dot(g, 32, 45.4, 1.3, gold);
});
// 도라앵: 둥근 파란 머리와 붉은 코, 수염 여섯 줄, 붉은 목줄에 금방울, 배의 흰 주머니
hero('doraeng', function (g) {
  oval(g, 31, 19, 15.6, 14, '#3f8fd8'); oval(g, 34, 23.6, 10.6, 9.4, white);
  dot(g, 30.6, 19.6, 2.3, white); dot(g, 36.4, 19.6, 2.3, white); dot(g, 31.4, 20, 0.9, ink); dot(g, 35.6, 20, 0.9, ink);
  dot(g, 33.6, 23, 1.6, red); line(g, [33.6, 24.4, 33.6, 29], ink, 0.6); curve(g, 28, 28, 33.6, 32, 40, 28, ink, 0.8);
  line(g, [25, 24, 29.6, 25], ink, 0.5); line(g, [25, 26.6, 29.6, 26.6], ink, 0.5); line(g, [38, 25, 43, 24], ink, 0.5); line(g, [38, 26.6, 43, 26.6], ink, 0.5);
}, null, function (g, S) {
  oval(g, 0, -7, 6, 4.4, '#b8763c'); oval(g, 0, -8.2, 4.4, 2, '#d89a5a');
  dot(g, -1.6, -8.6, 0.5, ink); dot(g, 0, -9, 0.5, ink); dot(g, 1.6, -8.6, 0.5, ink);
  if (S.wa) { star(g, 6, -14, 1.6, cream); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#3f8fd8'); line(g, [22, 38.6, 42, 38.6], red, 1.8); dot(g, 32, 40.4, 1.9, gold); line(g, [32, 40.4, 32, 41.8], ink, 0.5);
  T.part(g, function (g) { g.moveTo(26, 42.6); g.lineTo(38, 42.6); g.quadraticCurveTo(38, 48.4, 32, 48.4); g.quadraticCurveTo(26, 48.4, 26, 42.6); }, white, { sd: 0.6, hl: 0.4, ln: 0.6 });
});
// 엘싸: 한쪽 어깨로 넘긴 백금빛 땋은 머리, 눈꽃 머리 장식, 손끝의 눈꽃, 얼음빛 옷
hero('elssa', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 18, 40, 12, 31, 11, 22, 13], '#f0e6c8');
  dot(g, 24, 9, 1.2, sky); line(g, [21.6, 9, 26.4, 9], white, 0.6); line(g, [24, 6.6, 24, 11.4], white, 0.6);
}, function (g) {
  for (var i = 0; i < 5; i++) oval(g, 17 - i * 0.6, 22 + i * 5, 3.2, 3, '#f0e6c8', 0.3);
  dot(g, 14.4, 46, 1.4, sky);
}, function (g, S) {
  for (var i = 0; i < 3; i++) { g.save(); g.translate(0, -10); g.rotate(i * 1.047); line(g, [0, -7, 0, 7], ink, 2); line(g, [0, -7, 0, 7], white, 1); line(g, [-2, -5, 0, -3, 2, -5], white, 0.7); line(g, [-2, 5, 0, 3, 2, 5], white, 0.7); g.restore(); }
  dot(g, 0, -10, 1.5, sky);
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -19, 0.9, white); dot(g, 7, -20, 0.9, white); dot(g, 9, -6, 0.8, white); }
}, function (g) {
  face(g, [22, 38, 42, 38, 43, 47.4, 21, 47.4], '#6ac4e8'); line(g, [22, 38.6, 32, 42, 42, 38.6], white, 1);
  dot(g, 27, 44, 0.8, white); dot(g, 36, 45, 0.8, white); dot(g, 32, 46, 0.7, white);
});
// 볼드모트: 핏기 없는 민머리, 코 대신 가는 틈 둘, 붉은 눈, 검은 옷, 끝이 초록으로 빛나는 지팡이, 어깨의 뱀
hero('beida', function (g) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 16, 31, 15, 22, 16], '#e8e6de');
  oval(g, 34, 24, 10.4, 9.6, '#e8e6de');
  dot(g, 30.6, 23.6, 1.4, red); dot(g, 38.4, 23.6, 1.4, red); line(g, [28.6, 21.6, 32.6, 22.4], ink, 0.7); line(g, [36.4, 22.4, 40.4, 21.6], ink, 0.7);
  line(g, [33.6, 26.4, 33.6, 28.4], ink, 0.6); line(g, [35.4, 26.4, 35.4, 28.4], ink, 0.6); line(g, [31, 31.6, 38, 31.6], ink, 0.7);
}, function (g) {
  cape(g, '#16161e'); curve(g, 8, 40, 14, 28, 22, 34, ink, 3); curve(g, 8, 40, 14, 28, 22, 34, '#3f8a4a', 1.6); dot(g, 22.6, 34, 1.6, '#3f8a4a'); dot(g, 23.2, 33.6, 0.4, yellow);
}, function (g, S) {
  line(g, [0, 5, 2, -20], ink, 2.2); line(g, [0, 5, 2, -20], '#e8e0c8', 1.1);
  dot(g, 2, -21, S.pose === 'atk' || S.wa ? 4.6 : 2.6, '#7ac45a88'); dot(g, 2, -21, 1.4, '#b8f09a');
  if (S.pose === 'atk' || S.wa) { line(g, [2, -21, 7, -29], '#7ac45a', 1.4); line(g, [2, -21, -3, -30], '#7ac45a', 1.2); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#16161e'); line(g, [28, 38, 32, 44, 36, 38], '#3a3a48', 1.2);
});
})();
