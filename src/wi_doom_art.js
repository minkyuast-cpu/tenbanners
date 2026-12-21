// 「둠스데이」 서른 명의 머리와 손. 패러디 영웅(wi_parody_art.js)과 같은 붓으로, 한 사람에 하나씩 가장 눈에 띄는 것을 크게 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', teal = '#2f8a6a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function wings(g, c, hi) {
  face(g, [20, 24, 4, 14, 8, 24, 2, 24, 9, 31, 4, 33, 12, 38, 20, 36], c);
  line(g, [18, 26, 7, 19], hi, 0.8); line(g, [18, 30, 6, 27], hi, 0.8); line(g, [18, 34, 9, 34], hi, 0.8);
}
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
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
// 버키: 어깨까지 오는 머리, 붉은 별이 박힌 쇠팔
hero('bucky', function (g) {
  face(g, [15, 33, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 33], '#3a2d26');
}, null, function (g, S) {
  oval(g, 0, -6, 5.6, 7.6, silver); line(g, [-5, -9, 5, -9], steel, 0.8); line(g, [-5.4, -5, 5.4, -5], steel, 0.8); line(g, [-5, -1, 5, -1], steel, 0.8);
  star(g, 0, -7, 2.6, red);
  if (S.pose === 'atk') { line(g, [-7, -15, -10, -19], cream, 1); line(g, [7, -15, 10, -19], cream, 1); }
}, function (g) { chest(g, '#22222c'); line(g, [24, 40, 40, 46], '#4a4a58', 1); line(g, [26, 38, 26, 47], '#4a4a58', 0.8); });
// 레드 가디언: 붉은 투구와 덥수룩한 수염, 가슴의 별, 붉은 방패
hero('redg', function (g) {
  hair(g, red); line(g, [22, 14, 31, 13, 40, 14], white, 1.2);
  face(g, [30, 30, 45, 30, 44, 37, 38, 40, 32, 37], '#5a3a26');
}, null, function (g) {
  dot(g, 0, -8, 9.4, red); dot(g, 0, -8, 6.8, white); dot(g, 0, -8, 4.6, red); star(g, 0, -8, 2.6, white);
}, function (g) { chest(g, red); star(g, 32, 42, 3.2, white); line(g, [22, 46, 42, 46], white, 1); });
// 울버린: 양옆으로 뻗친 머리와 구레나룻, 발톱 세 개
hero('wolvie', function (g) {
  face(g, [15, 22, 10, 6, 20, 10, 24, 5, 31, 9, 38, 5, 42, 10, 52, 6, 47, 22, 41, 15, 31, 14, 21, 15], '#22222c');
  face(g, [39, 26, 46, 24, 45, 34, 40, 35], '#22222c');
}, null, function (g, S) {
  oval(g, 0, -3, 4.4, 4.4, yellow);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2.6, -6, i * 3.6, -24], ink, 2.2); line(g, [i * 2.6, -6, i * 3.6, -24], silver, 1.1); }
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -22, -10, -26], cream, 0.9); line(g, [7, -22, 10, -26], cream, 0.9); }
}, function (g) { chest(g, yellow); face(g, [22, 38, 27, 38, 30, 47, 22, 47], blue); face(g, [42, 38, 37, 38, 34, 47, 42, 47], blue); line(g, [28, 42, 32, 40, 36, 42], ink, 1.4); });
// 캐시 랭: 더듬이 달린 보랏빛 투구, 손바닥의 개미
hero('cassie', function (g) {
  hair(g, purple); line(g, [24, 7, 20, -1], ink, 1.2); dot(g, 20, -1.6, 1.3, silver); line(g, [38, 7, 42, -1], ink, 1.2); dot(g, 42, -1.6, 1.3, silver);
  oval(g, 37.6, 24, 3, 2.2, '#f2c84a'); face(g, [15, 22, 13, 34, 17, 34, 19, 22], '#6a4a30');
}, null, function (g) {
  for (var i = 0; i < 2; i++) { var x = -3 + i * 5, y = -7 - i * 3; dot(g, x, y, 1.4, ink); dot(g, x + 2, y, 1.1, ink); dot(g, x - 1.8, y, 1, ink); line(g, [x - 1.8, y, x - 3.2, y - 2], ink, 0.5); }
}, function (g) { chest(g, purple); face(g, [28, 38, 36, 38, 34, 47, 30, 47], black); line(g, [22, 43, 28, 42], silver, 1); line(g, [36, 42, 42, 43], silver, 1); });
// 데드풀: 붉은 복면에 검은 눈자위와 흰 눈, 등에 칼 두 자루, 손에는 말풍선
hero('dpool', function (g) {
  oval(g, 31, 20, 15.4, 14.6, red);
  oval(g, 28, 24, 4.4, 5.6, black, -0.3); oval(g, 39, 24, 4.4, 5.6, black, 0.3);
  face(g, [26, 23, 30, 24.4, 29.4, 26.6, 26.4, 26], white); face(g, [37, 24.4, 41, 23, 40.6, 26, 37.6, 26.6], white);
}, function (g) {
  line(g, [20, 40, 9, 12], ink, 2.6); line(g, [20, 40, 9, 12], silver, 1.2); line(g, [10, 17, 14, 15], black, 2);
  line(g, [12, 42, 21, 12], ink, 2.6); line(g, [12, 42, 21, 12], silver, 1.2); line(g, [18, 16, 22, 17], black, 2);
}, function (g) {
  T.part(g, function (g) { g.moveTo(-8, -20); g.lineTo(8, -20); g.lineTo(8, -8); g.lineTo(1, -8); g.lineTo(-2, -3); g.lineTo(-2, -8); g.lineTo(-8, -8); g.closePath(); }, white, { sd: 0.5, hl: 0.3, ln: 0.6 });
  dot(g, -4, -14, 1, ink); dot(g, 0, -14, 1, ink); dot(g, 4, -14, 1, ink);
}, function (g) { chest(g, red); face(g, [22, 38, 27, 38, 29, 47, 22, 47], black); face(g, [42, 38, 37, 38, 35, 47, 42, 47], black); dot(g, 32, 44.6, 2, black); dot(g, 32, 44.6, 1, red); });
// 존 워커: 짧은 금발, 검은 옷에 붉고 흰 줄, 모난 방패
hero('walker', function (g) {
  hair(g, '#d9b25c');
}, null, function (g) {
  face(g, [-8, -16, 8, -16, 8, -4, 0, 3, -8, -4], black); face(g, [-6, -14, 6, -14, 6, -5, 0, 0.6, -6, -5], red);
  line(g, [-6, -10, 6, -10], white, 1.6); star(g, 0, -6, 2.4, white);
}, function (g) { chest(g, black); line(g, [22, 42, 42, 42], red, 1.6); line(g, [22, 44.6, 42, 44.6], white, 1.2); star(g, 32, 39.6, 1.8, white); });
// 샘 윌슨: 붉은 색안경, 등에 흰 날개, 별 방패
hero('sam', function (g) {
  hair(g, '#22222c'); face(g, [26, 21.6, 44, 21.6, 43, 26, 27, 26], red); line(g, [26, 22, 18, 21], ink, 0.9);
}, function (g) { wings(g, white, blue); }, function (g) {
  dot(g, 0, -8, 9.4, red); dot(g, 0, -8, 7, white); dot(g, 0, -8, 4.6, red); dot(g, 0, -8, 3, blue); star(g, 0, -8, 2.3, white);
}, function (g) { chest(g, white); face(g, [22, 38, 42, 38, 32, 44], blue); line(g, [22, 45.6, 42, 45.6], red, 1.4); });
// 호아킨 토레스: 풀빛 색안경, 등에 풀빛 날개, 손에는 작은 정찰기
hero('joaquin', function (g) {
  hair(g, '#22222c'); face(g, [26, 21.6, 44, 21.6, 43, 26, 27, 26], leaf); line(g, [26, 22, 18, 21], ink, 0.9);
}, function (g) { wings(g, green, red); }, function (g, S) {
  face(g, [-6, -10, 0, -13, 6, -10, 0, -7], red); face(g, [-10, -9, -6, -10, -6, -8], silver); face(g, [10, -9, 6, -10, 6, -8], silver);
  dot(g, 0, -10, 1.2, sky);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -13, 0, -19], sky, 1); }
}, function (g) { chest(g, green); line(g, [24, 40, 32, 45, 40, 40], red, 1.6); });
// 조니 스톰: 불붙은 머리, 손의 불덩이, 가슴의 숫자
hero('johnny', function (g, S) {
  face(g, [15, 20, 13, 9, 19, 12, 20, 2, 26, 9, 31, -2, 35, 8, 41, 2, 43, 12, 49, 8, 47, 20, 40, 14, 31, 13, 22, 14], orange);
  face(g, [20, 16, 22, 9, 27, 13, 31, 5, 35, 12, 40, 9, 42, 16, 31, 13], yellow);
  if (S.wa) { dot(g, 12, 4, 1, yellow); dot(g, 50, 3, 1, yellow); dot(g, 31, -5, 1.2, cream); }
}, null, function (g) {
  face(g, [-5, -4, -6, -12, -2, -9, 0, -18, 3, -10, 6, -13, 5, -4, 0, 0], orange); face(g, [-2, -4, -2, -9, 0, -13, 2, -8, 2, -4, 0, -2], yellow);
}, function (g) { chest(g, blue); dot(g, 32, 42, 3.4, white); line(g, [31, 40.4, 31, 43.6, 33.4, 43.6], blue, 0.9); line(g, [33, 40.4, 33, 45], blue, 0.9); });
// 네이머: 뾰족한 귀, 금빛 목장식, 발목이 아니라 머리 옆에 그린 작은 날개, 창
hero('namor', function (g) {
  hair(g, '#22222c'); face(g, [17, 22, 12, 18, 17, 27], skin);
  face(g, [14, 30, 9, 26, 11, 31, 8, 32, 14, 34], white);
}, null, function (g, S) {
  staff(g, gold, 30); face(g, [-2.6, -30, 0, -41, 2.6, -30], teal); line(g, [-4, -30, 4, -30], gold, 1.8);
  if (S.pose === 'atk' || S.wa) curve(g, -7, -28, 0, -36, 7, -28, sky, 1.2);
}, function (g) { chest(g, teal); face(g, [24, 38, 40, 38, 36, 43, 28, 43], gold); dot(g, 32, 40.4, 1.5, '#3fd0c0'); });
// 네이모라: 깃털 달린 커다란 머리 장식, 옥빛 창
hero('namora', function (g) {
  hair(g, '#22222c');
  face(g, [18, 12, 12, -2, 20, 6, 22, -5, 28, 5, 31, -8, 34, 5, 40, -5, 42, 6, 50, -2, 44, 12, 31, 9], '#3f9a8a');
  dot(g, 31, 9, 2, gold); dot(g, 22, 10, 1.2, gold); dot(g, 40, 10, 1.2, gold);
}, null, function (g) {
  staff(g, brown, 30); face(g, [-3, -30, 0, -42, 3, -30, 0, -27], '#3fd0c0'); line(g, [-4, -27, 4, -27], gold, 1.6);
}, function (g) { chest(g, '#1c4a4a'); line(g, [24, 40, 32, 44, 40, 40], gold, 1.4); dot(g, 32, 44, 1.4, '#3fd0c0'); });
// 벤 그림: 주황빛 돌 머리와 돌 눈썹, 돌 주먹, 가슴의 숫자
hero('thing', function (g) {
  oval(g, 31, 19, 15.6, 14.4, '#c8743c');
  line(g, [20, 12, 26, 16], '#8a4a24', 0.9); line(g, [26, 16, 24, 22], '#8a4a24', 0.9); line(g, [36, 8, 34, 14, 40, 17], '#8a4a24', 0.9); line(g, [18, 24, 23, 27], '#8a4a24', 0.9); line(g, [42, 26, 45, 21], '#8a4a24', 0.9); line(g, [28, 6, 31, 11], '#8a4a24', 0.9);
  face(g, [25, 19, 44, 19, 43, 22, 26, 22], '#8a4a24');
  dot(g, 30.6, 24.6, 1.6, white); dot(g, 38.4, 24.6, 1.6, white); dot(g, 30.8, 24.8, 0.8, blue); dot(g, 38.6, 24.8, 0.8, blue);
  line(g, [31, 31, 40, 31], '#8a4a24', 1.2);
}, null, function (g, S) {
  oval(g, 0, -7, 7.6, 7.2, '#c8743c'); line(g, [-4, -11, -1, -6], '#8a4a24', 0.9); line(g, [-1, -6, -4, -2], '#8a4a24', 0.9); line(g, [2, -12, 3, -6, 6, -4], '#8a4a24', 0.9);
  if (S.pose === 'atk') { line(g, [-9, -15, -12, -19], cream, 1); line(g, [9, -15, 12, -19], cream, 1); }
}, function (g) { chest(g, blue); dot(g, 32, 42, 3.4, white); line(g, [31, 40.4, 31, 43.6, 33.4, 43.6], blue, 0.9); line(g, [33, 40.4, 33, 45], blue, 0.9); });
// 음바쿠: 고릴라 탈 어깨 장식과 털, 끝이 뭉툭한 봉
hero('mbaku', function (g) {
  hair(g, '#22222c'); face(g, [33, 30, 45, 30, 44, 36, 38, 38, 33, 36], '#22222c');
}, function (g) {
  oval(g, 15, 30, 7, 8, white); oval(g, 14, 29, 4.4, 5, '#8a6a3c'); dot(g, 12.6, 28, 0.9, ink); dot(g, 15.6, 28, 0.9, ink);
}, function (g) {
  staff(g, '#8a6a3c', 26); oval(g, 0, -29, 4, 5.6, '#8a6a3c'); line(g, [-3.6, -26, 3.6, -26], white, 1.2); line(g, [-3.6, -32, 3.6, -32], white, 1.2);
}, function (g) { chest(g, '#3a2d26'); face(g, [22, 38, 42, 38, 40, 41, 24, 41], white); line(g, [26, 43, 32, 46, 38, 43], '#8a6a3c', 1.4); });
// 슈리: 양쪽으로 땋아 올린 머리, 얼굴의 흰 점무늬, 손등의 대포
hero('shuri', function (g, S) {
  hair(g, '#22222c'); dot(g, 20, 8, 3.6, '#22222c'); dot(g, 42, 8, 3.6, '#22222c');
  dot(g, 29, 20, 0.7, white); dot(g, 31.6, 19.4, 0.7, white); dot(g, 34.2, 19.4, 0.7, white); dot(g, 36.8, 20, 0.7, white);
  if (S.wa) { face(g, [18, 16, 16, 8, 22, 13], silver); face(g, [44, 16, 46, 8, 40, 13], silver); }
}, null, function (g, S) {
  oval(g, 0, -6, 5.4, 6.4, '#3a2a5a'); dot(g, 0, -8, 2.6, sky); dot(g, 0, -8, 1.3, white);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -11, 0, -22], sky, 2); line(g, [0, -11, 0, -22], white, 0.8); }
}, function (g) { chest(g, black); line(g, [24, 40, 32, 44, 40, 40], silver, 1.2); line(g, [26, 44, 32, 47, 38, 44], purple, 1.2); });
// 갬빗: 머리띠처럼 감싼 검은 두건, 긴 갈색 외투, 손에 든 빛나는 카드 석 장
hero('gambit', function (g) {
  face(g, [15, 24, 14, 10, 20, 12, 22, 5, 27, 10, 31, 4, 35, 10, 40, 5, 42, 12, 48, 10, 47, 24, 41, 16, 31, 15, 21, 16], '#6a3a26');
  face(g, [17, 16, 45, 16, 45, 20, 17, 20], black);
  dot(g, 30.6, 24.6, 1, red); dot(g, 38.4, 24.6, 1, red);
}, function (g) { cape(g, '#7a5a3c'); }, function (g, S) {
  for (var i = -1; i <= 1; i++) { g.save(); g.translate(0, -4); g.rotate(i * 0.42); face(g, [-3, -14, 3, -14, 3, -4, -3, -4], S.pose === 'atk' || S.wa ? pink : white); dot(g, 0, -9, 1.1, '#a83a7a'); g.restore(); }
}, function (g) { chest(g, '#a83a7a'); face(g, [22, 38, 27, 38, 29, 47, 22, 47], '#7a5a3c'); face(g, [42, 38, 37, 38, 35, 47, 42, 47], '#7a5a3c'); });
// 케이트 비숍: 높이 묶은 검은 머리, 보랏빛 활, 화살 끝에 붙은 이름표
hero('kate', function (g) {
  hair(g, '#22222c'); face(g, [16, 12, 10, 8, 6, 22, 9, 36, 13, 34, 12, 22, 15, 16], '#22222c'); dot(g, 15, 11, 1.6, purple);
}, null, function (g) {
  curve(g, 0, 10, 10, -6, 0, -22, ink, 3); curve(g, 0, 10, 10, -6, 0, -22, purple, 1.6);
  line(g, [0, 10, 0, -22], cream, 0.6); line(g, [-4, -6, 9, -6], cream, 1); face(g, [9, -8, 13, -6, 9, -4], steel);
  face(g, [-3, -4.6, 2, -4.6, 2, -1, -3, -1], white); line(g, [-2, -3, 1, -3], ink, 0.5);
}, function (g) { chest(g, purple); line(g, [26, 38, 40, 47], black, 1.6); face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], black); });
// 사이클롭스: 눈을 가린 붉은 가리개 안경, 가슴의 엑스
hero('cyclops', function (g, S) {
  hair(g, '#6a4a30');
  face(g, [24, 21, 45, 21, 44, 26.6, 25, 26.6], gold); face(g, [26, 22.4, 43.4, 22.4, 42.6, 25.2, 26.6, 25.2], red);
  if (S.pose === 'atk' || S.wa) { line(g, [44, 24, 56, 24], '#ff5a4a', 2.4); line(g, [44, 24, 56, 24], '#ffd0c8', 1); }
}, null, function (g) {
  oval(g, 0, -5, 4.4, 5.2, yellow); line(g, [-2, -8, 2, -2], blue, 1); line(g, [2, -8, -2, -2], blue, 1);
}, function (g) { chest(g, blue); line(g, [22, 38, 42, 47], yellow, 2); line(g, [42, 38, 22, 47], yellow, 2); dot(g, 32, 42.6, 2.4, red); line(g, [30.6, 41.2, 33.4, 44], black, 0.8); line(g, [33.4, 41.2, 30.6, 44], black, 0.8); });
// 옐레나: 땋아 넘긴 금발, 주머니 많은 풀빛 조끼, 찌릿한 손목 침
hero('yelena', function (g) {
  hair(g, '#e6c45a'); for (var i = 0; i < 4; i++) oval(g, 16 - i * 0.6, 22 + i * 5, 2.8, 2.8, '#e6c45a', 0.3);
}, null, function (g, S) {
  oval(g, 0, -5, 4.4, 5.2, black); line(g, [-3, -7, 3, -7], '#3fd0ff', 1.4); line(g, [-3, -4, 3, -4], '#3fd0ff', 1.4);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -10, 3, -15, 0, -16, 4, -22], '#3fd0ff', 1.2); }
}, function (g) {
  chest(g, '#3f6a4a'); line(g, [32, 38, 32, 47], ink, 0.8);
  face(g, [24, 40, 29, 40, 29, 43.6, 24, 43.6], '#2f4a34'); face(g, [35, 40, 40, 40, 40, 43.6, 35, 43.6], '#2f4a34'); face(g, [24, 44.4, 29, 44.4, 29, 47, 24, 47], '#2f4a34'); face(g, [35, 44.4, 40, 44.4, 40, 47, 35, 47], '#2f4a34');
});
// 샹치: 단정한 머리, 붉은 옷, 손목에 줄줄이 낀 고리
hero('shangchi', function (g) {
  hair(g, '#22222c');
}, null, function (g, S) {
  oval(g, 0, -3, 4, 4.4, skin);
  for (var i = 0; i < 5; i++) { oval(g, 0, -8 - i * 2.6, 4.6, 1.5, gold); }
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -24, 2.4, '#8fd0ff88'); dot(g, 6, -14, 1.2, sky); dot(g, -6, -18, 1.2, sky); }
}, function (g) { chest(g, red); face(g, [22, 38, 28, 38, 32, 43, 28, 47, 22, 47], black); line(g, [28, 38, 32, 43, 28, 47], gold, 0.9); for (var i = 0; i < 3; i++) curve(g, 33 + i * 3, 40, 34.5 + i * 3, 42, 36 + i * 3, 40, '#8e1d22', 0.6); });
// 비스트: 뾰족하게 솟은 파란 털과 귀, 코끝의 안경, 손에 든 책
hero('beast', function (g) {
  face(g, [14, 24, 10, 12, 18, 13, 20, 4, 27, 9, 31, 3, 35, 9, 42, 4, 44, 13, 52, 12, 48, 24, 41, 16, 31, 15, 21, 16], '#3f6fd0');
  face(g, [31, 29, 46, 29, 44, 36, 38, 38, 33, 36], '#3f6fd0');
  dot(g, 30.6, 26.4, 3, ink); dot(g, 30.6, 26.4, 2.2, '#e9f4ff'); dot(g, 38.4, 26.4, 3, ink); dot(g, 38.4, 26.4, 2.2, '#e9f4ff'); line(g, [33.6, 26.4, 35.4, 26.4], ink, 0.8);
}, null, function (g) {
  face(g, [-6, -13, 6, -13, 6, -2, -6, -2], '#7a2a2a'); face(g, [-5, -12, 5, -12, 5, -3, -5, -3], cream); line(g, [0, -12, 0, -3], '#b8a878', 0.7);
  line(g, [-3.6, -9.6, -1.2, -9.6], ink, 0.5); line(g, [-3.6, -7.2, -1.2, -7.2], ink, 0.5); line(g, [1.2, -9.6, 3.6, -9.6], ink, 0.5); line(g, [1.2, -7.2, 3.6, -7.2], ink, 0.5);
}, function (g) { chest(g, '#3f6fd0'); line(g, [22, 38, 42, 47], yellow, 1.6); line(g, [42, 38, 22, 47], yellow, 1.6); });
// 나이트크롤러: 검푸른 머리와 뾰족한 귀, 노란 눈, 세모난 꼬리 끝, 손에는 연기
hero('kurt', function (g) {
  hair(g, '#1e2a5a'); face(g, [17, 22, 10, 16, 16, 28], '#2a3a7a'); face(g, [45, 22, 52, 16, 46, 28], '#2a3a7a');
  dot(g, 30.6, 24.6, 1.5, yellow); dot(g, 38.4, 24.6, 1.5, yellow);
}, function (g) {
  curve(g, 20, 44, 6, 44, 8, 28, ink, 2.6); curve(g, 20, 44, 6, 44, 8, 28, '#2a3a7a', 1.3); face(g, [8, 28, 4, 22, 12, 23], '#2a3a7a');
}, function (g, S) {
  var c = S.pose === 'atk' || S.wa ? '#7a4fa8cc' : '#5a5a66aa';
  dot(g, 0, -8, 4.6, c); dot(g, -4, -13, 3.4, c); dot(g, 4, -14, 3, c); dot(g, 0, -19, 2.4, c);
}, function (g) { chest(g, black); face(g, [22, 38, 42, 38, 32, 46], red); line(g, [22, 38, 32, 46, 42, 38], gold, 0.9); });
// 수 스톰: 단정한 금발, 손끝의 둥근 방벽, 가슴의 숫자. 각성하면 몸이 반쯤 비친다
hero('sue', function (g, S) {
  face(g, [15, 32, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 32], S.wa ? '#e6c45acc' : '#e6c45a');
}, null, function (g, S) {
  dot(g, 0, -10, 9, S.pose === 'atk' || S.wa ? '#8fd0ff77' : '#8fd0ff44'); curve(g, -7, -14, 0, -20, 7, -14, white, 0.9); curve(g, -8, -8, -9, -12, -6, -15, white, 0.7);
}, function (g) { chest(g, blue); dot(g, 32, 42, 3.4, white); line(g, [31, 40.4, 31, 43.6, 33.4, 43.6], blue, 0.9); line(g, [33, 40.4, 33, 45], blue, 0.9); });
// 프로페서 X: 반짝이는 민머리, 노란 떠 있는 의자의 등받이, 관자놀이에 댄 손가락
hero('profx', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 16, 31, 15, 22, 16], skin);
  curve(g, 36, 8, 40, 9, 42, 13, white, 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, 48, 14, 52, 20, 48, 26, sky, 0.9); curve(g, 51, 11, 57, 20, 51, 29, sky, 0.7); }
}, function (g) {
  face(g, [8, 22, 22, 20, 22, 46, 8, 46], yellow); line(g, [10, 24, 10, 44], '#b8962c', 0.8); line(g, [8, 46, 22, 46], black, 2);
}, function (g) {
  oval(g, 0, -4, 3.6, 4.4, skin); line(g, [0, -8, 1, -15], ink, 2.4); line(g, [0, -8, 1, -15], skin, 1.4);
}, function (g) { chest(g, '#3a3a48'); line(g, [29, 38, 32, 42, 35, 38], white, 1.4); face(g, [31, 42, 33, 42, 33.6, 47, 30.4, 47], '#5a2a2a'); });
// 페기 카터: 물결치는 갈색 머리와 붉은 모자, 붉은 입술, 손에는 서류철
hero('peggy', function (g) {
  face(g, [15, 32, 16, 13, 23, 8, 31, 7, 39, 8, 46, 13, 46, 21, 40, 15, 31, 14, 22, 16, 22, 32], '#6a3a26');
  curve(g, 16, 22, 13, 27, 17, 32, '#6a3a26', 2.4);
  oval(g, 33, 9, 13, 3.6, red, -0.12); face(g, [25, 8, 28, 2, 39, 1, 42, 7], red); line(g, [26, 7.6, 41, 6.6], '#8e1d22', 1.2);
  line(g, [35.6, 32.4, 40.4, 32.4], red, 1.6);
}, null, function (g) {
  face(g, [-6, -14, 6, -14, 6, -1, -6, -1], '#c8a05a'); face(g, [-4.6, -12, 4.6, -12, 4.6, -3, -4.6, -3], white);
  line(g, [-3, -10, 3, -10], ink, 0.5); line(g, [-3, -8, 3, -8], ink, 0.5); line(g, [-3, -6, 1, -6], ink, 0.5); dot(g, 3, -5, 1.1, red);
}, function (g) { chest(g, '#2a3a5a'); line(g, [27, 38, 32, 43, 37, 38], white, 1.4); dot(g, 26, 41, 1.2, gold); });
// 리드 리처즈: 옆머리가 센 갈색 머리, 고무처럼 구불구불 늘어난 팔, 가슴의 숫자
hero('reed', function (g) {
  hair(g, '#6a4a30'); face(g, [16, 20, 17, 13, 21, 14, 21, 21], silver); face(g, [46, 20, 45, 13, 41, 14, 41, 21], silver);
}, null, function (g, S) {
  var n = S.pose === 'atk' || S.wa ? 4 : 2;
  T.part(g, function (g) { g.moveTo(-2, 2); for (var i = 0; i < n; i++) g.bezierCurveTo(-9, -4 - i * 8, 9, -6 - i * 8, 0, -10 - i * 8); g.lineTo(2, -10 - (n - 1) * 8); for (var j = n - 1; j >= 0; j--) g.bezierCurveTo(12, -6 - j * 8, -6, -4 - j * 8, 2, 2 - j * 8 + (j ? 0 : 0)); g.closePath(); }, blue, { sd: 0.6, hl: 0.4, ln: 0.6 });
  oval(g, 1, -11 - (n - 1) * 8, 3.4, 3, skin);
}, function (g) { chest(g, blue); dot(g, 32, 42, 3.4, white); line(g, [31, 40.4, 31, 43.6, 33.4, 43.6], blue, 0.9); line(g, [33, 40.4, 33, 45], blue, 0.9); });
// 매그니토: 얼굴을 감싼 붉은 투구, 보랏빛 망토, 손 위에 떠 있는 쇠구슬
hero('magneto', function (g) {
  face(g, [15, 30, 16, 11, 23, 5, 31, 4, 39, 5, 46, 11, 47, 30, 42, 30, 42, 19, 31, 17, 22, 19, 22, 30], '#a8322c');
  face(g, [29, 6, 33, 6, 32.4, 17, 29.6, 17], '#5a2a6a'); face(g, [20, 12, 12, 4, 18, 16], '#5a2a6a'); face(g, [42, 12, 50, 4, 44, 16], '#5a2a6a');
}, function (g) { cape(g, '#5a2a6a'); }, function (g, S) {
  dot(g, 0, -12, 3.6, silver); dot(g, -1, -13, 1.2, white);
  dot(g, -6, -6, 1.6, steel); dot(g, 6, -7, 1.6, steel); dot(g, 4, -19, 1.4, steel);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -12, 0, -22, 8, -12, '#c9a0ff', 0.9); curve(g, -8, -12, 0, -2, 8, -12, '#c9a0ff', 0.9); }
}, function (g) { chest(g, '#a8322c'); line(g, [22, 41, 32, 45, 42, 41], '#5a2a6a', 1.8); });
// 센트리: 긴 금발, 금빛 옷과 검은 띠, 손의 빛덩이. 각성하면 등 뒤에 그늘이 선다
hero('sentry', function (g) {
  face(g, [15, 34, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 34], '#e6c45a');
}, function (g, S) {
  cape(g, S.wa ? '#101018' : blue);
  if (S.wa) { dot(g, 12, 30, 1.2, white); dot(g, 16, 30, 1.2, white); }
}, function (g, S) {
  dot(g, 0, -9, 7.6, '#f7c75b55'); dot(g, 0, -9, 4.6, yellow); dot(g, 0, -9, 2.2, white);
  if (S.pose === 'atk' || S.wa) { for (var i = 0; i < 8; i++) { var a = i * 0.785; line(g, [Math.cos(a) * 6, -9 + Math.sin(a) * 6, Math.cos(a) * 11, -9 + Math.sin(a) * 11], yellow, 1); } }
}, function (g) { chest(g, yellow); face(g, [22, 43.6, 42, 43.6, 42, 46, 22, 46], black); dot(g, 32, 44.8, 1.6, gold); line(g, [29, 38.6, 32, 42, 35, 38.6], blue, 1.2); });
// 닥터 둠: 쇠가면(네모난 눈구멍과 입의 쇠창살)과 풀빛 두건, 풀빛 망토, 금빛 걸쇠, 손에 모인 빛
hero('doom', function (g) {
  face(g, [14, 34, 15, 11, 22, 4, 31, 2, 40, 4, 47, 11, 48, 34, 43, 31, 43, 16, 31, 13, 21, 16, 21, 31], '#3f7a4a');
  face(g, [22, 16, 31, 14, 43, 16, 44, 30, 40, 36, 27, 36, 22, 30], silver);
  face(g, [26, 22, 31.6, 22.6, 31, 26, 26.4, 25.4], ink); face(g, [35, 22.6, 42, 22, 41.6, 25.4, 35.6, 26], ink);
  face(g, [30, 30, 40, 30, 39, 34.6, 31, 34.6], '#5a6478'); line(g, [32.6, 30.4, 32.6, 34.2], ink, 0.7); line(g, [35, 30.4, 35, 34.2], ink, 0.7); line(g, [37.4, 30.4, 37.4, 34.2], ink, 0.7);
  dot(g, 24, 19, 0.8, '#5a6478'); dot(g, 42, 19, 0.8, '#5a6478'); line(g, [33.4, 26, 33.4, 29], '#5a6478', 0.8);
}, function (g) { cape(g, '#1f3a2a'); }, function (g, S) {
  oval(g, 0, -4, 4.6, 5.2, silver); line(g, [-3, -6, 3, -6], '#5a6478', 0.8); line(g, [-3, -3, 3, -3], '#5a6478', 0.8);
  dot(g, 0, -13, S.pose === 'atk' || S.wa ? 5.6 : 3.6, '#7ac45a77'); dot(g, 0, -13, 2.4, '#b8f09a'); dot(g, 0, -13, 1, white);
}, function (g) { chest(g, '#3f7a4a'); dot(g, 25.6, 39.6, 2.2, gold); dot(g, 38.4, 39.6, 2.2, gold); line(g, [25.6, 39.6, 38.4, 39.6], gold, 1.2); face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], brown); dot(g, 32, 45.6, 1.4, gold); });
// 미스틱: 뒤로 넘긴 붉은 머리, 노란 눈, 이마의 작은 해골 장식, 손에는 벗은 얼굴 탈
hero('mystique', function (g) {
  face(g, [15, 34, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 13, 31, 12, 22, 14, 22, 34], red);
  dot(g, 30.6, 24.6, 1.5, yellow); dot(g, 38.4, 24.6, 1.5, yellow); dot(g, 34, 14.6, 1.6, white); dot(g, 33.4, 14.4, 0.4, ink); dot(g, 34.6, 14.4, 0.4, ink);
}, null, function (g, S) {
  oval(g, 0, -9, 5.6, 6.6, S.pose === 'atk' || S.wa ? '#3f6fd0' : skin); dot(g, -2, -10, 1.2, ink); dot(g, 2, -10, 1.2, ink); curve(g, -2, -6.6, 0, -5.4, 2, -6.6, ink, 0.7);
}, function (g) { chest(g, white); line(g, [22, 38, 32, 44, 42, 38], '#1c3566', 1.4); dot(g, 32, 45.4, 1.6, white); dot(g, 31.4, 45.2, 0.4, ink); dot(g, 32.6, 45.2, 0.4, ink); });
// 고스트: 얼굴을 다 가린 흰 두건과 검은 눈, 반쯤 비치는 몸, 손에 남은 잔상
hero('ghost', function (g, S) {
  oval(g, 31, 20, 15.4, 14.6, S.wa ? '#fff8eacc' : white);
  face(g, [25, 22, 31, 23.4, 30.4, 27, 25.6, 26.4], ink); face(g, [35, 23.4, 42, 22, 41.4, 26.4, 35.6, 27], ink);
  line(g, [20, 30, 26, 32], grey, 0.7); line(g, [42, 31, 45, 28], grey, 0.7);
}, function (g) { face(g, [22, 22, 11, 26, 9, 46, 21, 47], '#c9d2e455'); }, function (g, S) {
  oval(g, 0, -5, 4.2, 5, '#fff8eaaa'); oval(g, 3, -8, 4.2, 5, '#fff8ea66'); oval(g, 6, -11, 4.2, 5, '#fff8ea33');
  if (S.pose === 'atk' || S.wa) oval(g, 9, -14, 4.2, 5, '#fff8ea22');
}, function (g) { chest(g, '#c9d2e4'); line(g, [26, 38, 26, 47], grey, 0.8); line(g, [32, 38, 32, 47], grey, 0.8); line(g, [38, 38, 38, 47], grey, 0.8); });
})();
