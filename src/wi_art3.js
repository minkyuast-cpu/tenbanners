// 전민 2.19 「위인」 셋째 묶음의 모습: wi_art.js 의 표(DS.WI_ART)에 머리쓰개 · 등 뒤 · 손에 든 것 · 얼굴 · 윗몸 앞을 더한다.
//   좌표는 wi_art.js 와 같다 (머리: 얼굴 가운데 31,24.5 · 정수리 9.4 · 턱 31~38 · 입 37,31.7 / 윗몸: 20~42 × 37~54 · 손 S._hand)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools; if (!A || !T) return;
var part = T.part, E = T.E, line = T.line, curve = T.curve, dot = T.dot, css = T.css, mute = T.mute, el = A.el, BLACK = A.BLACK;
var HAT = A.HAT, BACK = A.BACK, PROP = A.PROP, FACE = A.FACE, FRONT = A.FRONT;
function C(c) { return css(mute(c)); }
function poly(pts) { return function (g) { g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); }; }
function hairCap(g, c, long) {      // 머리 덮개 (머리빛)
  part(g, function (g) { g.moveTo(16.6, long ? 36 : 27); g.quadraticCurveTo(14.8, 8.4, 31, 8); g.quadraticCurveTo(46.6, 8.6, 45.8, 21.6); g.lineTo(42.4, 18.6); g.quadraticCurveTo(33, 15.6, 26, 21); g.lineTo(24.4, long ? 36.6 : 27.4); g.quadraticCurveTo(20, long ? 39 : 29.4, 16.6, long ? 36 : 27); g.closePath(); }, c, { sd: 2, hl: 0.8 });
}
function dome(g, c, trim, y) {      // 둥근 쇠 투구 (뺨 가리개는 따로)
  part(g, el(31, y || 11.4, 11.8, 7.4), c, { sd: 1.4, hl: 0.8 });
  if (trim) part(g, el(31, (y || 11.4) + 4, 12.8, 2.3), trim, { sd: 0.6, hl: 0.6 });
}
// 투구가 머리를 다 덮는 것은 머리카락을 그리지 않는다
A.HATHEAD.khelm = 'bald'; A.HATHEAD.gladhelm = 'bald'; A.HATHEAD.thelm = 'bald'; A.HATHEAD.grhelm = 'bald'; A.HATHEAD.gohelm = 'bald';
A.HATHEAD.turban = 'bald'; A.HATHEAD.bowl = ''; A.HATHEAD.chopper = 'bald'; A.HATHEAD.phmask = '';

// ── 머리쓰개 ──
HAT.acrown = function (g, S) {      // 아서 왕: 금빛 띠 관과 붉은 구슬
  hairCap(g, S._hc);
  var gold = '#e2c058';
  part(g, function (g) { g.moveTo(19.6, 16.4); g.lineTo(19.4, 8.6); g.lineTo(23.4, 11.4); g.lineTo(27, 6); g.lineTo(31, 10.4); g.lineTo(35, 6); g.lineTo(38.6, 11.4); g.lineTo(42.6, 8.6); g.lineTo(42.4, 16.4); g.quadraticCurveTo(31, 13.4, 19.6, 16.4); g.closePath(); }, gold, { sd: 1.2, hl: 0.9 });
  dot(g, 31, 13.4, 1.5, C('#c8302e')); dot(g, 24.6, 14.2, 0.9, C('#3a6ab0')); dot(g, 37.4, 14.2, 0.9, C('#3a6ab0'));
};
HAT.grhelm = function (g) {      // 척준경: 고려 쇠 투구 · 뺨 가리개 · 붉은 술
  part(g, function (g) { T.RR(g, 19.2, 12.6, 4.6, 12, 1.6); T.RR(g, 38.2, 12.6, 4.6, 10, 1.6); }, '#2e2e38', { sd: 0.8, hl: 0.3 });
  dome(g, '#4a4a56', '#8a8a96');
  line(g, [31, 4.4, 31, -1], C('#5a5a66'), 1.6);
  part(g, function (g) { g.moveTo(31, -1); g.quadraticCurveTo(26, 0, 27, 5); g.quadraticCurveTo(31, 2, 35, 5); g.quadraticCurveTo(36, 0, 31, -1); g.closePath(); }, '#b8282e', { sd: 0.6 });
};
HAT.ondal = function (g) {      // 온달: 상투를 묶은 거친 베 띠
  part(g, function (g) { g.moveTo(17.4, 19.4); g.quadraticCurveTo(31, 13.8, 45.4, 17.4); g.lineTo(45.2, 19.8); g.quadraticCurveTo(31, 16.4, 17.6, 21.8); g.closePath(); }, '#c8b890', { sd: 0.6, hl: 0.3 });
  curve(g, 17.6, 20.4, 12, 22, 9.6, 27, C('#c8b890'), 1.2); curve(g, 17.6, 21, 13, 24, 12, 29, C('#a89870'), 1);
};
HAT.basin = function (g, S) {      // 돈키호테: 이발소 대야 투구
  hairCap(g, S._hc);
  part(g, el(31, 13.4, 15.6, 2.4), '#d8b450', { sd: 0.8, hl: 0.8 });
  part(g, function (g) { g.moveTo(21, 13.4); g.quadraticCurveTo(22, 3, 31, 3); g.quadraticCurveTo(40, 3, 41, 13.4); g.closePath(); }, '#e2c058', { sd: 1.4, hl: 1 });
  part(g, function (g) { g.moveTo(40, 12.6); g.lineTo(46.6, 12); g.quadraticCurveTo(47.6, 15, 44, 15); g.closePath(); }, '#c8a040', { sd: 0.4, hl: 0.4 });      // 대야의 홈
};
HAT.mulan = function (g, S) {      // 뮬란: 올려 묶은 머리와 붉은 끈
  hairCap(g, S._hc);
  part(g, el(29, 5.6, 4.4, 3.6), S._hc, { sd: 1.2, hl: 0.5 });
  part(g, function (g) { T.RR(g, 25.4, 7.4, 7.6, 2, 0.8); }, '#c8302e', { sd: 0.4, hl: 0.3 });
  curve(g, 25.6, 8.4, 20, 12, 18, 18, C('#c8302e'), 1);
};
HAT.manggeon = function (g, S) {      // 정평구: 망건 위 상투와 동곳
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(17.6, 19.6); g.quadraticCurveTo(31, 13.4, 45.4, 17.6); g.lineTo(45.2, 20.4); g.quadraticCurveTo(31, 16.6, 17.8, 22.4); g.closePath(); }, BLACK, { sd: 0.6, hl: 0.3 });
  part(g, el(30.6, 6.4, 3.6, 3.4), S._hc, { sd: 1.2, hl: 0.4 });
  line(g, [25.6, 6, 35.6, 6.8], C('#e2c058'), 0.9);
};
HAT.seonhair = function (g, S) {      // 선녀: 높이 올린 쪽머리 둘과 꽃 비녀
  hairCap(g, S._hc, true);
  part(g, el(24.6, 5.6, 4, 4.4), S._hc, { sd: 1.2, hl: 0.5 }); part(g, el(36.6, 5.2, 4, 4.4), S._hc, { sd: 1.2, hl: 0.5 });
  [[24.6, 1.6], [36.6, 1.2]].forEach(function (p) { dot(g, p[0], p[1], 1.6, C('#f0a0b8')); dot(g, p[0], p[1], 0.6, C('#fff0b0')); });
  line(g, [20, 9, 42, 8], C('#e2c058'), 0.7);
};
HAT.aladhair = function (g, S) {      // 알라딘: 덥수룩한 검은 머리와 작은 붉은 모자
  hairCap(g, S._hc);
  [[19, 13], [24, 8.6], [31, 7.4], [38, 8.6], [43, 13]].forEach(function (p) { part(g, el(p[0], p[1], 3, 2.6), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
  part(g, function (g) { g.moveTo(27, 8.4); g.quadraticCurveTo(28, 2.4, 33, 2.6); g.quadraticCurveTo(37.4, 3, 37.4, 8.4); g.closePath(); }, '#c8302e', { sd: 1, hl: 0.5 });
  line(g, [32.4, 2.6, 33.4, 0], C('#2a2228'), 0.8);
};
HAT.aviator = function (g) {      // 에어하트: 가죽 비행 모자와 눈 가리개
  part(g, function (g) { g.moveTo(16.4, 30); g.quadraticCurveTo(14.6, 7.6, 31, 7.4); g.quadraticCurveTo(46.6, 8, 45.6, 21); g.quadraticCurveTo(31, 16, 24.6, 22); g.lineTo(24, 33); g.quadraticCurveTo(19.6, 34, 16.4, 30); g.closePath(); }, '#7a4a2a', { sd: 2, hl: 0.7 });
  line(g, [19, 28, 21, 36], C('#5a3a20'), 1.2);
  [[29.6, 12.4], [38.6, 12.4]].forEach(function (p) { part(g, el(p[0], p[1], 3.4, 2.8), '#8ab8c8', { sd: 0.4, hl: 1, ln: 0.6 }); });
  line(g, [26.2, 12.4, 20, 15], C('#3a2a1a'), 1); line(g, [33, 12.4, 35.2, 12.4], C('#3a2a1a'), 0.8);
};
HAT.tricornR = function (g) {      // 후크 선장: 붉은 삼각 모자 · 흰 깃털 · 금테
  part(g, function (g) { g.moveTo(11, 14); g.quadraticCurveTo(18, 4, 31, 3.4); g.quadraticCurveTo(44, 4, 51, 14); g.quadraticCurveTo(43, 9.6, 38, 15); g.quadraticCurveTo(31, 11, 24, 15); g.quadraticCurveTo(19, 9.6, 11, 14); g.closePath(); }, '#8a1a22', { sd: 1.6, hl: 0.5 });
  curve(g, 12, 13.4, 31, 3.4, 50, 13.4, C('#e2c058'), 0.9);
  curve(g, 24, 6, 14, -4, 6, 0, C('#f4f0ea'), 2.2); curve(g, 24, 6, 15, -2.6, 7, 0.8, C('#d8d0c8'), 0.5);
};
HAT.turban = function (g) {      // 신드바드: 흰 터번과 붉은 보석
  part(g, function (g) { g.moveTo(17.4, 22); g.quadraticCurveTo(14, 4, 31, 3); g.quadraticCurveTo(48, 4, 45.4, 20); g.quadraticCurveTo(31, 14, 17.4, 22); g.closePath(); }, '#f0ece2', { sd: 1.8, hl: 0.6 });
  curve(g, 18, 18, 30, 8, 44, 15, C('#c8c0b0'), 0.7); curve(g, 19, 12, 31, 5, 43, 9, C('#c8c0b0'), 0.7);
  part(g, el(34, 13.6, 2, 2.4), '#c8302e', { sd: 0.4, hl: 0.8 }); line(g, [34, 11.2, 35, 4], C('#3a6ab0'), 1);
};
HAT.sailor = function (g, S) {      // 뽀빠이: 흰 수병 모자
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(20, 15); g.quadraticCurveTo(20, 6.6, 31, 6.6); g.quadraticCurveTo(42, 6.6, 42, 15); g.quadraticCurveTo(31, 12, 20, 15); g.closePath(); }, '#f4f0ea', { sd: 1.4, hl: 0.5 });
  part(g, el(31, 14.6, 12.6, 2), '#e8e2d6', { sd: 0.6, hl: 0.4 });
};
HAT.paeraengi = function (g, S) {      // 안용복: 패랭이 (대오리 삿갓)
  hairCap(g, S._hc);
  part(g, el(31, 15, 17, 2.8), '#c8a868', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(23, 15); g.quadraticCurveTo(24, 5.4, 31, 5); g.quadraticCurveTo(38, 5.4, 39, 15); g.closePath(); }, '#d8b878', { sd: 1.2, hl: 0.5 });
  for (var i = 0; i < 4; i++) line(g, [25 + i * 4, 14.6, 28 + i * 2, 6], C('#a88850'), 0.4);
  part(g, function (g) { T.RR(g, 23.4, 11.6, 15.2, 1.8, 0.6); }, '#3a3a44', { sd: 0.3 });
};
HAT.thelm = function (g) {      // 헥토르: 청동 투구와 높은 말총 갈기
  part(g, function (g) { T.RR(g, 19.4, 12.4, 4.6, 13, 1.6); }, '#8a5e2e', { sd: 0.8, hl: 0.4 });
  dome(g, '#b8864a', '#d8b878');
  part(g, function (g) { g.moveTo(42, 8); g.quadraticCurveTo(31, -10, 12, 10); g.quadraticCurveTo(16, 14, 18, 18); g.quadraticCurveTo(28, 0, 39, 11); g.closePath(); }, '#2a2228', { sd: 1.2, hl: 0.4 });
  line(g, [26, 14, 26, 24], C('#8a5e2e'), 1.4);      // 코 가리개
};
HAT.khelm = function (g) {      // 랜슬롯: 눈구멍 난 큰 기사 투구와 푸른 깃
  part(g, function (g) { g.moveTo(16, 34); g.quadraticCurveTo(14, 7, 31, 6.4); g.quadraticCurveTo(48, 7, 46.4, 34); g.quadraticCurveTo(31, 37, 16, 34); g.closePath(); }, '#c8ccd6', { sd: 2.2, hl: 1 });
  part(g, function (g) { T.RR(g, 28, 21, 18, 2.2, 0.6); }, '#2a2a32', { sd: 0, hl: 0.3, ln: 0.4 });
  for (var i = 0; i < 4; i++) dot(g, 34 + i * 3, 28, 0.6, C('#3a3a44'));
  line(g, [31, 8, 31, 34], C('#9aa0ae'), 0.6);
  curve(g, 31, 7, 26, -3, 16, -2, C('#3a5aa8'), 2.4);
};
HAT.gladhelm = function (g) {      // 스파르타쿠스: 넓은 챙 검투사 투구와 격자 얼굴 가리개
  part(g, el(31, 17, 18, 2.6), '#a88a4a', { sd: 0.8, hl: 0.6 });
  dome(g, '#c8a050', null, 11);
  part(g, function (g) { g.moveTo(41, 4); g.quadraticCurveTo(31, -4, 21, 4); g.lineTo(23, 6); g.quadraticCurveTo(31, 0, 39, 6); g.closePath(); }, '#a88a4a', { sd: 0.6, hl: 0.4 });
  g.save(); g.globalAlpha = 0.75; for (var i = 0; i < 4; i++) line(g, [30 + i * 4, 19, 30 + i * 4, 30], C('#6a5430'), 0.6); line(g, [28, 24, 46, 24], C('#6a5430'), 0.6); g.restore();
};
HAT.gohelm = function (g) {      // 양만춘: 고구려 비늘 투구와 깃 장식
  part(g, function (g) { T.RR(g, 19.2, 12.4, 4.6, 12, 1.6); T.RR(g, 38.2, 12.4, 4.6, 10, 1.6); }, '#5a2020', { sd: 0.8, hl: 0.3 });
  dome(g, '#7a2a2a', '#e2c058');
  for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) part(g, el(24 + c * 3.6 + r * 1.8, 8 + r * 3, 1.4, 1.2), '#9a3a3a', { sd: 0.3, hl: 0.3, ln: 0.3 });
  [-1, 1].forEach(function (d) { curve(g, 31 + d * 2, 4.6, 31 + d * 5, -3, 31 + d * 3, -8, C('#ece6d6'), 1.4); });
};
HAT.elfhair = function (g, S) {      // 레골라스: 긴 금빛 머리와 옆 땋은 머리
  hairCap(g, S._hc, true);
  part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(14, 42, 18, 50); g.quadraticCurveTo(21, 42, 22, 32); g.closePath(); }, S._hc, { sd: 1.2, hl: 0.6 });
  for (var i = 0; i < 3; i++) part(g, el(28 + i * 4, 13.6 - i * 0.6, 1.8, 1.2, 0.4), S._hc, { sd: 0.6, hl: 0.5, ln: 0.4 });
};
HAT.pilos = function (g, S) {      // 오디세우스: 뾰족한 펠트 모자
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(20, 15.6); g.quadraticCurveTo(24, 2, 31, -2); g.quadraticCurveTo(38, 2, 42, 15.6); g.quadraticCurveTo(31, 12.6, 20, 15.6); g.closePath(); }, '#8a6a44', { sd: 1.4, hl: 0.5 });
  curve(g, 20.4, 14.4, 31, 11.6, 41.6, 14.4, C('#5e4630'), 0.8);
};
HAT.bowl = function (g, S) {      // 이소룡: 반듯하게 자른 검은 머리
  part(g, function (g) { g.moveTo(16.8, 27); g.quadraticCurveTo(15.4, 8, 31, 7.8); g.quadraticCurveTo(46.4, 8.4, 45.8, 19.6); g.lineTo(26, 19.2); g.lineTo(24.6, 27.6); g.quadraticCurveTo(20, 29.6, 16.8, 27); g.closePath(); }, S._hc, { sd: 2, hl: 1 });
  curve(g, 26, 12, 34, 10, 42, 13, C('#3a3a44'), 0.5);
};
HAT.crew = function (g, S) {      // 최배달 · 알리: 짧게 깎은 머리
  part(g, function (g) { g.moveTo(17, 25); g.quadraticCurveTo(16, 9.4, 31, 9.2); g.quadraticCurveTo(45, 9.6, 44.8, 18.4); g.quadraticCurveTo(31, 15, 24.6, 19); g.lineTo(23.8, 25.6); g.quadraticCurveTo(20, 27, 17, 25); g.closePath(); }, S._hc, { sd: 1.4, hl: 0.6 });
};
HAT.kenhair = function (g, S) {      // 켄시로: 바람에 선 검은 머리
  hairCap(g, S._hc);
  [[17, 13, -3], [21, 7, -2], [27, 4, -0.6], [34, 4, 0.6], [40, 6.4, 1.6]].forEach(function (p) { part(g, function (g) { g.moveTo(p[0] - 2.4, p[1] + 5); g.lineTo(p[0] + p[2] * 2 - 2, p[1] - 3); g.lineTo(p[0] + 2.4, p[1] + 5); g.closePath(); }, S._hc, { sd: 0.8, hl: 0.4 }); });
};
HAT.daenggi = function (g, S) {      // 심청: 땋아 내린 머리와 붉은 댕기
  hairCap(g, S._hc);
  line(g, [31, 8.4, 30.4, 14], C('#5a4a4a'), 0.6);
  for (var i = 0; i < 5; i++) part(g, el(17 - i * 0.3, 29 + i * 4, 2.2, 2.4, 0.3), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 });
  part(g, function (g) { g.moveTo(15, 48); g.lineTo(19, 48); g.lineTo(20, 56); g.lineTo(17, 54); g.lineTo(14, 56); g.closePath(); }, '#c8302e', { sd: 0.6, hl: 0.3 });
};
HAT.pith = function (g) {      // 슈바이처: 흰 탐험 모자
  part(g, el(31, 15, 17, 3), '#e8e2d0', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(21, 15); g.quadraticCurveTo(21, 3.4, 31, 3.4); g.quadraticCurveTo(41, 3.4, 41, 15); g.closePath(); }, '#f0ece2', { sd: 1.6, hl: 0.6 });
  part(g, function (g) { T.RR(g, 21.2, 11.6, 19.6, 2, 0.6); }, '#8a6a44', { sd: 0.3 });
};
HAT.chopper = function (g) {      // 쵸파: 분홍 모자와 X 표 · 뿔
  [-1, 1].forEach(function (d) { var x = 31 + d * 10; line(g, [x, 8, x + d * 6, -2], C('#8a5a3a'), 1.6); line(g, [x + d * 3, 3, x + d * 7, 3], C('#8a5a3a'), 1.2); line(g, [x + d * 5, -0.4, x + d * 8, -3], C('#8a5a3a'), 1); });
  part(g, function (g) { g.moveTo(16.8, 20); g.quadraticCurveTo(15, 3, 31, 2.4); g.quadraticCurveTo(47, 3, 45.4, 20); g.quadraticCurveTo(31, 15.6, 16.8, 20); g.closePath(); }, '#e888a8', { sd: 1.8, hl: 0.6 });
  part(g, el(31, 18.4, 15, 2.4), '#d07090', { sd: 0.6, hl: 0.4 });
  line(g, [28, 7, 34, 13], C('#f4f0ea'), 1.4); line(g, [34, 7, 28, 13], C('#f4f0ea'), 1.4);
};
HAT.dogwan = function (g, S) {      // 전우치: 도사 관과 푸른 끈
  hairCap(g, S._hc);
  part(g, function (g) { T.RR(g, 25, 2.6, 12, 7.6, 1.6); }, BLACK, { sd: 1, hl: 0.5 });
  part(g, function (g) { T.RR(g, 24.2, 9, 13.6, 1.8, 0.6); }, '#3a6a9a', { sd: 0.4, hl: 0.3 });
  curve(g, 24.4, 10, 19, 16, 16, 24, C('#3a6a9a'), 0.9);
  dot(g, 31, 6.2, 1.2, C('#e2c058'));
};
HAT.bun = function (g, S) {      // 퀴리: 뒤로 묶은 쪽머리
  hairCap(g, S._hc);
  part(g, el(16.4, 18.6, 4.6, 4.4), S._hc, { sd: 1.2, hl: 0.5 });
  curve(g, 24, 11, 31, 9, 40, 12, C('#5a4a3a'), 0.5);
};
HAT.wizhat = function (g) {      // 간달프: 챙 넓은 회색 뾰족 모자
  part(g, el(31, 15.4, 19, 3), '#7a7a82', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(21, 15.4); g.quadraticCurveTo(26, 6, 30, -2); g.quadraticCurveTo(33, -8, 40, -10); g.quadraticCurveTo(35, -4, 36, 4); g.quadraticCurveTo(39, 10, 41, 15.4); g.closePath(); }, '#8a8a92', { sd: 1.8, hl: 0.6 });
  curve(g, 22, 13, 31, 11, 40, 13, C('#5a5a62'), 1);
};
HAT.foxears = function (g, S) {      // 구미호: 긴 검은 머리와 여우 귀
  hairCap(g, S._hc, true);
  [[22, -1], [38, 1]].forEach(function (p) { var x = p[0], d = p[1]; part(g, poly([x - 4, 10, x + d * 1, -1, x + 4, 10]), S._hc, { sd: 1, hl: 0.4 }); part(g, poly([x - 2, 9, x + d * 0.6, 2, x + 2, 9]), '#f0b8c8', { sd: 0, hl: 0, ln: 0.3 }); });
  dot(g, 39.6, 13.4, 1.2, C('#f0a0b8'));
};
HAT.snakes = function (g) {      // 메두사: 뱀 머리
  var cs = ['#4a8a3a', '#5a9a44', '#3a7a30'];
  [[17, 22, -1], [18, 14, -1], [22, 8, -0.6], [28, 5, -0.2], [34, 5, 0.2], [40, 7, 0.7], [44, 13, 1]].forEach(function (p, i) {
    var x = p[0], y = p[1], d = p[2];
    curve(g, x + 2, y + 6, x - d * 3, y + 2, x + d * 4, y - 3, C(cs[i % 3]), 2);
    part(g, el(x + d * 4.4, y - 3.4, 1.6, 1.2), cs[i % 3], { sd: 0.3, hl: 0.4, ln: 0.3 }); dot(g, x + d * 4.8, y - 3.8, 0.35, '#f6d870');
  });
};
HAT.tophat = function (g, S) {      // 지킬 박사: 검은 높은 모자
  hairCap(g, S._hc);
  part(g, el(31, 14.6, 15, 2.4), BLACK, { sd: 0.8, hl: 0.4 });
  part(g, function (g) { T.RR(g, 23, -3, 16, 17.6, 1.6); }, '#1e1c24', { sd: 1.4, hl: 0.6 });
  part(g, function (g) { T.RR(g, 23, 10, 16, 2.4, 0.4); }, '#5a2a3a', { sd: 0.3 });
};
HAT.phmask = function (g, S) {      // 오페라의 유령: 반쪽 흰 가면과 넘긴 머리
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(31.6, 16); g.quadraticCurveTo(40, 14.6, 45.2, 18); g.quadraticCurveTo(46, 28, 42, 33); g.quadraticCurveTo(37.6, 30, 37, 25); g.quadraticCurveTo(33, 22, 31.6, 16); g.closePath(); }, '#f4f0ea', { sd: 1, hl: 0.8 });
  part(g, el(41, 24.4, 1.8, 1.3), '#1a1820', { sd: 0, hl: 0, ln: 0.3 });
};

// ── 얼굴 (머리 좌표) ──
FACE.pipe = function (g) {      // 뽀빠이: 입에 문 옥수수 파이프
  line(g, [39, 32, 46, 34], C('#6a4a2a'), 0.9);
  part(g, function (g) { T.RR(g, 45, 29.4, 3.6, 5.4, 0.8); }, '#c8a050', { sd: 0.5, hl: 0.4 });
  g.save(); g.globalAlpha = 0.4; dot(g, 47.6, 26, 1.4, '#d8d0c8'); dot(g, 49, 22.6, 1.8, '#d8d0c8'); g.restore();
};
FACE.bluenose = function (g) { part(g, el(41.4, 28.4, 2.2, 1.7), '#3a6ac8', { sd: 0.4, hl: 0.9, ln: 0.4 }); };      // 쵸파의 파란 코
FACE.medeye = function (g) {      // 메두사: 빛나는 노란 눈
  g.save(); g.fillStyle = 'rgba(246,216,112,.35)'; g.beginPath(); E(g, 37.6, 25, 7.6, 3.4); g.fill(); g.restore();
  dot(g, 34.2, 25, 1.1, C('#f6d870')); dot(g, 40.8, 24.8, 1, C('#f6d870'));
  line(g, [34.2, 24, 34.2, 26], '#1a1820', 0.4); line(g, [40.8, 23.8, 40.8, 25.8], '#1a1820', 0.4);
};
FACE.sideburn = function (g, S) { part(g, function (g) { T.RR(g, 23.6, 21, 2.4, 9, 1); }, S._hc || '#3a2a22', { sd: 0.4, hl: 0.3 }); };      // 지킬: 구레나룻

// ── 윗몸 앞 (윗몸 좌표) ──
FRONT.dragonT = function (g) {      // 아서 왕: 가슴의 붉은 용
  part(g, function (g) { g.moveTo(27, 44); g.quadraticCurveTo(31, 40, 35, 43); g.lineTo(37, 41); g.lineTo(36, 45); g.quadraticCurveTo(33, 49, 28, 48); g.lineTo(26, 50); g.lineTo(26.6, 46.4); g.closePath(); }, '#c8302e', { sd: 0.5, hl: 0.4, ln: 0.4 });
  dot(g, 35, 42.6, 0.4, C('#f6d870'));
};
FRONT.vest = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31 + d * 1.4, 38); g.lineTo(31 + d * 9, 37.6); g.lineTo(31 + d * 9, 52); g.lineTo(31 + d * 3, 52); g.closePath(); }, '#6a3a8a', { sd: 0.8, hl: 0.3 }); }); };      // 알라딘: 보라 조끼
FRONT.scarfW = function (g) {      // 에어하트: 흰 목도리
  part(g, function (g) { g.moveTo(22.6, 39); g.quadraticCurveTo(31, 35.4, 39.4, 39); g.quadraticCurveTo(31, 42, 22.6, 39); g.closePath(); }, '#f4f0ea', { sd: 0.8, hl: 0.4 });
  part(g, function (g) { g.moveTo(25, 40); g.quadraticCurveTo(19, 44, 14, 42); g.quadraticCurveTo(18, 40, 22, 39); g.closePath(); }, '#ece6d6', { sd: 0.6, hl: 0.3 });
};
FRONT.sash = function (g) { part(g, poly([21, 46, 41, 45, 41, 48.4, 21, 49.4]), '#c8302e', { sd: 0.6, hl: 0.3 }); part(g, poly([23, 48, 27, 48, 26, 54, 23, 53]), '#a8202a', { sd: 0.4 }); };      // 신드바드: 붉은 허리띠
FRONT.sailorcol = function (g) {      // 뽀빠이: 수병 깃과 붉은 매듭
  part(g, poly([22, 38, 40, 38, 31, 45]), '#2a3a6a', { sd: 0.6, hl: 0.3 });
  line(g, [23.6, 39, 38.4, 39], C('#f4f0ea'), 0.6);
  part(g, poly([29, 44, 33, 44, 34.4, 48, 31, 46.4, 27.6, 48]), '#c8302e', { sd: 0.4, hl: 0.3 });
};
FRONT.chain = function (g) {      // 스파르타쿠스: 끊어진 쇠사슬
  for (var i = 0; i < 6; i++) part(g, el(21 + i * 3, 41 + i * 1.6, 1.8, 1.1, 0.5), '#8a8a96', { sd: 0.3, hl: 0.6, ln: 0.4 });
  line(g, [39.6, 50, 41.6, 52.4], C('#8a8a96'), 0.8);
};
FRONT.stripe = function (g) { line(g, [20.4, 40, 22, 54], C('#141216'), 1.2); line(g, [41.6, 40, 40, 54], C('#141216'), 1.2); };      // 이소룡: 노란 옷의 검은 줄
FRONT.dogi = function (g) {      // 최배달: 흰 도복 깃과 검은 띠
  [-1, 1].forEach(function (d) { line(g, [31 + d * 6, 38, 31 - d * 2, 47], C('#d8d4c8'), 1.6); });
  part(g, poly([20.6, 47, 41.4, 47, 41.4, 49.6, 20.6, 49.6]), '#16141a', { sd: 0.4, hl: 0.3 });
  part(g, poly([30, 49.4, 32.4, 49.4, 33, 54, 29.4, 54]), '#16141a', { sd: 0.3 });
};
FRONT.robeA = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31 + d * 1, 38); g.lineTo(31 + d * 10, 37.6); g.lineTo(31 + d * 10, 46); g.lineTo(31 + d * 4, 44); g.closePath(); }, '#f0ece2', { sd: 0.8, hl: 0.4 }); }); };      // 알리: 흰 권투 가운 깃
FRONT.scar7 = function (g) {      // 켄시로: 가슴의 일곱 흉터 (북두칠성)
  [[24, 41], [27, 43], [30, 42.6], [33, 44], [35, 47], [38.6, 47.6], [39.6, 44.4]].forEach(function (p) { dot(g, p[0], p[1], 0.9, C('#c8605a')); });
};

// ── 등 뒤 (윗몸 좌표) ──
BACK.bigeo = function (g, S) {      // 정평구: 대나무 살과 베 날개의 비거
  var up = S.pose === 'atk' ? -2 : 0;
  [-1, 1].forEach(function (d) {
    part(g, function (g) { var x = 31; g.moveTo(x, 30 + up); g.lineTo(x + d * 26, 18 + up); g.lineTo(x + d * 24, 26 + up); g.lineTo(x + d * 10, 34 + up); g.closePath(); }, '#e8dcc0', { sd: 1.2, hl: 0.4 });
    line(g, [31, 30 + up, 31 + d * 26, 18 + up], C('#7a5434'), 0.9); line(g, [31 + d * 8, 28 + up, 31 + d * 22, 26 + up], C('#a88a5a'), 0.5); line(g, [31 + d * 15, 24 + up, 31 + d * 16, 30 + up], C('#a88a5a'), 0.5);
  });
};
BACK.hagoromo = function (g, S) {      // 선녀: 어깨에 두른 날개옷 (하늘거리는 띠)
  var sw = S.pose === 'atk' ? 2 : 0;
  part(g, function (g) { g.moveTo(20, 40); g.quadraticCurveTo(8, 34 - sw, 2, 44); g.quadraticCurveTo(6, 52, 4, 60); g.quadraticCurveTo(12, 50, 21, 46); g.closePath(); }, '#cfe8f4', { sd: 0.8, hl: 0.6 });
  part(g, function (g) { g.moveTo(42, 40); g.quadraticCurveTo(54, 34 + sw, 60, 42); g.quadraticCurveTo(56, 50, 58, 58); g.quadraticCurveTo(50, 50, 41, 46); g.closePath(); }, '#f4d0dc', { sd: 0.8, hl: 0.6 });
};
BACK.carpet = function (g) {      // 알라딘: 발밑의 요술 양탄자
  part(g, poly([6, 58, 56, 58, 58, 62, 4, 62]), '#6a2a6a', { sd: 0.8, hl: 0.4 });
  line(g, [7, 59.6, 55, 59.6], C('#e2c058'), 0.7);
  [5, 57].forEach(function (x) { line(g, [x, 60, x + (x < 31 ? -2 : 2), 63], C('#e2c058'), 0.6); });
};
BACK.quiver = function (g) {      // 레골라스: 등의 화살통
  g.save(); g.translate(17, 34); g.rotate(-0.45);
  part(g, function (g) { T.RR(g, -2.6, -12, 5.2, 20, 1.6); }, '#6a4a2a', { sd: 0.8, hl: 0.4 });
  [-1.4, 0, 1.4].forEach(function (x) { line(g, [x, -12, x, -17], C('#c8b890'), 0.6); part(g, poly([x - 1, -17, x + 1, -17, x, -19.4]), '#ece6d6', { sd: 0, hl: 0, ln: 0.3 }); });
  g.restore();
};
BACK.tails9 = function (g) {      // 구미호: 아홉 꼬리
  for (var i = 0; i < 9; i++) {
    var a = -0.9 + i * 0.22, x = 31 + Math.sin(a) * 26, y = 48 - Math.cos(a) * 20;
    part(g, function (g) { g.moveTo(29, 50); g.quadraticCurveTo((29 + x) / 2 - 3, (50 + y) / 2 + 3, x, y); g.quadraticCurveTo((29 + x) / 2 + 3, (50 + y) / 2 + 1, 33, 50); g.closePath(); }, i % 2 ? '#f4f0e6' : '#ece2cf', { sd: 0.6, hl: 0.4, ln: 0.4 });
    dot(g, x, y, 1.2, C('#f8f6f0'));
  }
};

// ── 손에 든 것 (윗몸 좌표 · 손 h) ──
A.REPL.glamp = 1; A.REPL.hookhand = 1; A.REPL.lotus = 1; A.REPL.talisman = 1; A.REPL.vial = 1; A.REPL.wstaff = 1; A.REPL.potion = 1; A.REPL.nunchaku = 1; A.REPL.gloves = 1;
PROP.glamp = function (g, S, h) {      // 알라딘: 금빛 요술 램프
  part(g, function (g) { g.moveTo(h[0] - 4, h[1]); g.quadraticCurveTo(h[0], h[1] + 3.6, h[0] + 4, h[1]); g.lineTo(h[0] + 7, h[1] - 2.4); g.lineTo(h[0] + 4.6, h[1] - 0.6); g.quadraticCurveTo(h[0], h[1] - 3.4, h[0] - 4, h[1]); g.closePath(); }, '#e2c058', { sd: 0.8, hl: 0.9 });
  dot(g, h[0], h[1] - 2.6, 1, C('#e2c058'));
  if (S.pose === 'cast' || S.pose === 'atk') { g.save(); g.globalAlpha = 0.45; dot(g, h[0] + 8, h[1] - 6, 2.4, '#8ab8f0'); dot(g, h[0] + 10, h[1] - 11, 3.2, '#8ab8f0'); g.restore(); }
};
PROP.hookhand = function (g, S, h) {      // 후크 선장: 쇠 갈고리
  part(g, function (g) { T.RR(g, h[0] - 2, h[1] - 1, 4, 4, 1); }, '#2a2a32', { sd: 0.4, hl: 0.3 });
  g.save(); g.lineCap = 'round'; curve(g, h[0], h[1] - 1, h[0] + 1, h[1] - 9, h[0] + 6, h[1] - 7, C('#c8ccd6'), 1.6); g.restore();
};
PROP.bshield = function (g) {      // 헥토르: 둥근 청동 방패
  part(g, el(22, 47, 7.4, 8), '#b8864a', { sd: 1.2, hl: 0.8 });
  part(g, el(22, 47, 4.4, 4.8), '#8a5e2e', { sd: 0.6, hl: 0.4 });
  dot(g, 22, 47, 1.4, C('#e2c058'));
};
PROP.kshield = function (g) {      // 랜슬롯: 흰 방패와 붉은 띠
  part(g, function (g) { g.moveTo(15, 40); g.lineTo(29, 40); g.lineTo(28.4, 50); g.quadraticCurveTo(22, 57, 22, 57); g.quadraticCurveTo(16, 51, 15, 40); g.closePath(); }, '#f0ece2', { sd: 1.2, hl: 0.5 });
  part(g, poly([15.4, 44, 28.8, 44, 28.6, 47, 15.8, 47]), '#c8302e', { sd: 0.3, hl: 0.3, ln: 0.3 });
};
PROP.nunchaku = function (g, S, h) {      // 이소룡: 쌍절곤
  g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 1.4 : 0.2));
  part(g, function (g) { T.RR(g, -1, -9, 2, 9, 0.8); }, '#3a2a1a', { sd: 0.4, hl: 0.4 });
  line(g, [0, -9, 3, -12], C('#aab2c2'), 0.5);
  part(g, function (g) { T.RR(g, 2.4, -21, 2, 9, 0.8); }, '#3a2a1a', { sd: 0.4, hl: 0.4 });
  g.restore();
};
PROP.gloves = function (g, S, h) {      // 알리: 붉은 권투 장갑
  part(g, el(h[0], h[1] - 1, 3.6, 3.2), '#c8302e', { sd: 0.8, hl: 0.9 });
  part(g, function (g) { T.RR(g, h[0] - 2.6, h[1] + 1.4, 5.2, 2.2, 0.6); }, '#f0ece2', { sd: 0.3 });
};
PROP.lotus = function (g, S, h) {      // 심청: 연꽃
  for (var i = -2; i <= 2; i++) part(g, function (g) { var x = h[0] + i * 2; g.moveTo(x - 1.6, h[1]); g.quadraticCurveTo(x, h[1] - 6 + Math.abs(i), x + 1.6, h[1]); g.closePath(); }, i % 2 ? '#f0a0b8' : '#f8c8d4', { sd: 0.4, hl: 0.5, ln: 0.3 });
  part(g, el(h[0], h[1] + 0.8, 5, 1.4), '#5a9a4a', { sd: 0.3, hl: 0.3, ln: 0.3 });
};
PROP.talisman = function (g, S, h) {      // 전우치: 노란 부적
  [[-2, 0, -0.2], [2, -2, 0.25]].forEach(function (p) { g.save(); g.translate(h[0] + p[0], h[1] + p[1]); g.rotate(p[2]); part(g, function (g) { T.RR(g, -2, -7, 4, 8, 0.4); }, '#f0d070', { sd: 0.4, hl: 0.3, ln: 0.3 }); line(g, [0, -6, 0, 0], C('#c8302e'), 0.5); line(g, [-1, -4, 1, -4], C('#c8302e'), 0.5); g.restore(); });
};
PROP.vial = function (g, S, h) {      // 퀴리: 은은하게 빛나는 유리병
  g.save(); g.fillStyle = 'rgba(140,255,170,.3)'; g.beginPath(); E(g, h[0], h[1] - 3, 5, 5); g.fill(); g.restore();
  part(g, function (g) { g.moveTo(h[0] - 1, h[1] - 7); g.lineTo(h[0] + 1, h[1] - 7); g.lineTo(h[0] + 1, h[1] - 4); g.lineTo(h[0] + 3, h[1]); g.lineTo(h[0] - 3, h[1]); g.lineTo(h[0] - 1, h[1] - 4); g.closePath(); }, '#d8f0e0', { sd: 0.3, hl: 0.8, ln: 0.4 });
  part(g, poly([h[0] - 2.4, h[1] - 1, h[0] + 2.4, h[1] - 1, h[0] + 3, h[1], h[0] - 3, h[1]]), '#8affaa', { sd: 0, hl: 0.5, ln: 0 });
};
PROP.wstaff = function (g, S, h) {      // 간달프: 긴 나무 지팡이와 흰 빛
  line(g, [h[0], h[1] + 10, h[0] + 1, h[1] - 24], C('#7a5434'), 1.8);
  curve(g, h[0] + 1, h[1] - 24, h[0] + 4, h[1] - 27, h[0] + 2, h[1] - 29, C('#7a5434'), 1.4);
  g.save(); g.fillStyle = 'rgba(255,255,240,.4)'; g.beginPath(); E(g, h[0] + 2.4, h[1] - 26, 3.6, 3.6); g.fill(); g.restore();
  dot(g, h[0] + 2.4, h[1] - 26, 1.1, '#fffff0');
};
PROP.potion = function (g, S, h) {      // 지킬 박사: 끓는 초록 약병
  part(g, el(h[0], h[1] - 1.6, 3.2, 3), '#7ad04a', { sd: 0.6, hl: 0.9 });
  part(g, function (g) { T.RR(g, h[0] - 1, h[1] - 8, 2, 4, 0.4); }, '#d8f0e0', { sd: 0.3, hl: 0.5 });
  g.save(); g.globalAlpha = 0.5; dot(g, h[0] + 1, h[1] - 10, 1, '#b8f08a'); dot(g, h[0] - 1, h[1] - 12.4, 0.8, '#b8f08a'); g.restore();
};
})();
