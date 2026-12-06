// 전민 2.18 「위인」 둘째 묶음의 모습: wi_art.js 의 표(DS.WI_ART)에 머리쓰개 · 등 뒤 · 손에 든 것 · 얼굴 · 윗몸 앞을 더한다.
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
// ── 머리쓰개 ──
HAT.bjhelm = function (g) {      // 백제 투구: 검붉은 쇠 · 금테 · 양옆 깃
  part(g, function (g) { T.RR(g, 19.4, 12.6, 4.4, 10, 1.6); T.RR(g, 38.2, 12.6, 4.4, 10, 1.6); }, '#4a2224', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.6, 11.8, 7.4), '#5a2a2c', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.6, 12.8, 2.3), '#c8a050', { sd: 0.6, hl: 0.6 });
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 9; g.moveTo(x, 8); g.quadraticCurveTo(x + d * 6, 0, x + d * 3, -5); g.quadraticCurveTo(x + d * 1, 1, x - d * 1.4, 7); g.closePath(); }, '#e8e2d0', { sd: 0.6, hl: 0.3 }); });
  dot(g, 31, 5, 1.5, C('#c8a050'));
};
HAT.lbcap = function (g, S) {      // 유비: 작은 상투관과 비녀
  hairCap(g, S._hc);
  part(g, function (g) { T.RR(g, 27.4, 3.4, 7.4, 6.4, 2); }, '#2a2a30', { sd: 0.8, hl: 0.5 });
  part(g, function (g) { T.RR(g, 26.6, 8.4, 9, 1.8, 0.8); }, '#d8b450', { sd: 0.4, hl: 0.6 });
  line(g, [22.4, 5.6, 39.6, 5.6], C('#d8b450'), 1);
};
HAT.curls = function (g, S) {      // 존 스노우: 어깨까지 오는 검은 곱슬머리
  hairCap(g, S._hc, true);
  [[19, 22], [18, 28], [19, 33], [22, 14], [27, 11], [33, 10], [39, 12]].forEach(function (p) { part(g, el(p[0], p[1], 2.4, 2.2), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
};
HAT.gatR = function (g) {      // 붉은 갓
  g.save(); g.globalAlpha = 0.9; part(g, el(31, 15.4, 19.5, 3.1), '#a8202a', { sd: 0.8, hl: 0.4 }); g.restore();
  part(g, function (g) { T.RR(g, 25, 3.6, 12, 11.6, 3.2); }, '#8a1a22', { sd: 1.2, hl: 0.5 });
  line(g, [20.4, 16.6, 22.6, 27, 24.6, 36], C('#5a3040'), 0.6);
  dot(g, 37, 4.6, 1.1, C('#f0e0a0'));
};
HAT.pheas = function (g) {      // 여포: 금관과 길게 휜 꿩 깃 둘
  [-1, 1].forEach(function (d) { curve(g, 31 + d * 3, 6, 31 + d * 14, -10, 31 + d * 26, -4, C('#c8302e'), 1.6); curve(g, 31 + d * 3, 6, 31 + d * 14, -9, 31 + d * 25, -3.2, C('#f0d070'), 0.5); });
  part(g, el(31, 11.6, 11, 6.6), '#c8a040', { sd: 1.2, hl: 0.8 });
  part(g, el(31, 15.4, 12, 2.2), '#8a2a2a', { sd: 0.6, hl: 0.4 });
  dot(g, 31, 9, 1.6, C('#c8302e'));
};
HAT.hplume = function (g) {      // 한니발: 쇠 투구와 붉은 깃털 갈기
  part(g, el(31, 11.6, 11.6, 7.2), '#8a7a5a', { sd: 1.4, hl: 0.7 });
  part(g, el(31, 15.6, 12.6, 2.2), '#d8b450', { sd: 0.5, hl: 0.6 });
  part(g, function (g) { g.moveTo(22, 7); g.quadraticCurveTo(31, -8, 42, 5); g.quadraticCurveTo(36, 1, 31, 3); g.quadraticCurveTo(26, 3, 22, 7); g.closePath(); }, '#b8282e', { sd: 1, hl: 0.4 });
};
HAT.starhelm = function (g) {      // 강감찬: 별 무늬 투구
  part(g, function (g) { T.RR(g, 19.6, 12.4, 4.4, 9.6, 1.6); T.RR(g, 38, 12.4, 4.4, 9.6, 1.6); }, '#2a3450', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.4, 11.6, 7.4), '#3a4a6a', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.4, 12.6, 2.4), '#e2c058', { sd: 0.6, hl: 0.6 });
  part(g, poly([31, 5.4, 32.4, 8.6, 35.8, 8.8, 33.2, 11, 34.2, 14.2, 31, 12.4, 27.8, 14.2, 28.8, 11, 26.2, 8.8, 29.6, 8.6]), '#f6e08a', { sd: 0.4, hl: 0.6, ln: 0.4 });
  line(g, [31, 4, 31, -1.6], C('#e2c058'), 1.4); dot(g, 31, -1.8, 1.2, C('#f6e08a'));
};
HAT.silver = function (g, S) {      // 대너리스: 은빛 긴 머리와 땋은 띠
  hairCap(g, S._hc, true);
  part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(13, 42, 18, 52); g.quadraticCurveTo(21, 44, 22, 32); g.closePath(); }, S._hc, { sd: 1.2, hl: 0.6 });
  for (var i = 0; i < 4; i++) part(g, el(29 + i * 3, 13 - i * 0.6, 1.6, 1.2, 0.4), '#d0ccd8', { sd: 0.4, hl: 0.5, ln: 0.4 });
};
HAT.pphat = function (g) {      // 피터 팬: 초록 고깔과 붉은 깃털
  part(g, function (g) { g.moveTo(17, 17); g.quadraticCurveTo(20, 6, 31, 5); g.lineTo(49, 7); g.quadraticCurveTo(41, 9, 45, 16.6); g.quadraticCurveTo(31, 12.6, 17, 17); g.closePath(); }, '#4a9a4a', { sd: 1.6, hl: 0.6 });
  curve(g, 24, 9, 22, 1, 15, -2, C('#c8302e'), 1.6); curve(g, 24, 9, 22, 1.6, 15.6, -1.4, C('#f0a0a0'), 0.4);
};
HAT.winghelm = function (g) {      // 토르: 날개 달린 투구
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 11; g.moveTo(x, 12); g.quadraticCurveTo(x + d * 8, 2, x + d * 7, -4); g.quadraticCurveTo(x + d * 5, 2, x + d * 2, 4); g.quadraticCurveTo(x + d * 4, 6, x, 9); g.closePath(); }, '#f0ece2', { sd: 0.8, hl: 0.4 }); });
  part(g, el(31, 11.4, 11.6, 7.2), '#aab2c2', { sd: 1.4, hl: 0.8 });
  part(g, el(31, 15.4, 12.6, 2.2), '#e2c058', { sd: 0.5, hl: 0.6 });
};
HAT.wgcrown = function (g) {      // 왕건: 금빛 띠 관과 푸른 구슬
  part(g, function (g) { g.moveTo(19.4, 16.6); g.lineTo(19.8, 9.4); g.quadraticCurveTo(31, 6, 42.4, 9.2); g.lineTo(42.8, 16.4); g.quadraticCurveTo(31, 13.2, 19.4, 16.6); g.closePath(); }, '#e2b848', { sd: 1.2, hl: 0.8 });
  [24, 31, 38].forEach(function (x, i) { dot(g, x, 11.6, i === 1 ? 1.6 : 1.1, C(i === 1 ? '#3a6ab0' : '#c8302e')); });
};
HAT.tricornB = function (g) {      // 검은 수염: 삼각 모자 · 금테 · 해골 표
  part(g, function (g) { g.moveTo(11, 14); g.quadraticCurveTo(18, 4, 31, 3.4); g.quadraticCurveTo(44, 4, 51, 14); g.quadraticCurveTo(43, 9.6, 38, 15); g.quadraticCurveTo(31, 11, 24, 15); g.quadraticCurveTo(19, 9.6, 11, 14); g.closePath(); }, BLACK, { sd: 1.6, hl: 0.5 });
  curve(g, 12, 13.4, 31, 3.4, 50, 13.4, C('#c8a050'), 0.8);
  part(g, el(31, 8.4, 2.2, 2), '#ece8e0', { sd: 0.3, hl: 0.3, ln: 0.4 }); line(g, [28.6, 11.4, 33.4, 12.6], C('#ece8e0'), 0.7); line(g, [33.4, 11.4, 28.6, 12.6], C('#ece8e0'), 0.7);
};
HAT.hbandK = function (g) { A.band(g, '#1e1a22'); };
HAT.bkhelm = function (g) {      // 항우: 검은 쇠 투구 · 붉은 술 · 높은 꼭지
  part(g, function (g) { T.RR(g, 19.4, 12.6, 4.4, 11, 1.6); T.RR(g, 38.2, 12.6, 4.4, 11, 1.6); }, '#1e1c24', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.4, 12, 7.6), '#2a2830', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.6, 13, 2.4), '#a8302a', { sd: 0.6, hl: 0.4 });
  line(g, [31, 4, 31, -4], C('#5a5a66'), 1.8);
  part(g, function (g) { g.moveTo(31, -3); g.quadraticCurveTo(25, -1, 26, 6); g.quadraticCurveTo(31, 1, 36, 6); g.quadraticCurveTo(37, -1, 31, -3); g.closePath(); }, '#c8302e', { sd: 0.6 });
};
HAT.acrest = function (g) {      // 아킬레우스: 금빛 투구와 붉은 갈기
  part(g, function (g) { T.RR(g, 19.6, 12.4, 4.4, 11, 1.6); }, '#a8883a', { sd: 0.8, hl: 0.4 });
  part(g, el(31, 11.4, 11.8, 7.4), '#c8a050', { sd: 1.4, hl: 0.9 });
  part(g, function (g) { g.moveTo(43, 10.4); g.quadraticCurveTo(31, -6.4, 13.4, 12.6); g.lineTo(16.6, 14); g.quadraticCurveTo(31, 0.4, 40.4, 12); g.closePath(); }, '#b8282e', { sd: 1.2, hl: 0.5 });
};
HAT.jowoo = function (g) {      // 주몽: 고구려 깃털 모자 (조우관)
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 3; g.moveTo(x, 6); g.quadraticCurveTo(x + d * 5, -3, x + d * 3, -9); g.quadraticCurveTo(x + d * 1, -2, x - d * 1, 6); g.closePath(); }, '#ece6d6', { sd: 0.6, hl: 0.3 }); });
  part(g, function (g) { g.moveTo(21, 16.4); g.quadraticCurveTo(20, 6, 31, 5); g.quadraticCurveTo(42, 6, 41, 16.4); g.quadraticCurveTo(31, 13.4, 21, 16.4); g.closePath(); }, '#a8302a', { sd: 1.4, hl: 0.5 });
  line(g, [21.4, 14.6, 40.6, 14.6], C('#d8b450'), 0.8);
};
HAT.tellhat = function (g) {      // 윌리엄 텔: 챙 모자와 흰 깃털
  part(g, el(31, 15, 16, 3), '#5e4630', { sd: 1, hl: 0.4 });
  part(g, function (g) { T.RR(g, 22.6, 5.6, 16.8, 10, 3.4); }, '#6a5038', { sd: 1.4, hl: 0.5 });
  line(g, [22.8, 12.4, 39.2, 12.4], C('#3a2a1a'), 1.2);
  curve(g, 36, 10, 44, 2, 49, -4, C('#ece8e0'), 1.6);
};
HAT.bokdu = function (g) {      // 최무선: 검은 복두
  part(g, function (g) { g.moveTo(19.4, 16.4); g.quadraticCurveTo(18.6, 4.6, 31, 4); g.quadraticCurveTo(43.4, 4.6, 42.6, 16.4); g.quadraticCurveTo(31, 13.4, 19.4, 16.4); g.closePath(); }, BLACK, { sd: 1.4, hl: 0.6 });
  line(g, [20, 12.6, 42, 12.6], C('#3a3a44'), 0.8);
  part(g, el(43.6, 14.6, 4.2, 1.3, 0.2), BLACK, { sd: 0.5, hl: 0.4 });
};
HAT.lcap = function (g, S) {      // 링크: 뒤로 늘어진 초록 고깔
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(17.4, 18.6); g.quadraticCurveTo(18, 6, 31, 5.4); g.quadraticCurveTo(40, 5.6, 44, 12); g.quadraticCurveTo(31, 9, 22, 14); g.quadraticCurveTo(12, 22, 6, 34); g.quadraticCurveTo(8, 22, 17.4, 18.6); g.closePath(); }, '#3a8a3a', { sd: 1.6, hl: 0.6 });
};
HAT.straw = function (g) {      // 루피: 밀짚모자와 붉은 띠
  part(g, el(31, 14.6, 19, 3.6), '#e8c86a', { sd: 1, hl: 0.6 });
  part(g, function (g) { T.RR(g, 22, 4.4, 18, 10.6, 5); }, '#ecd078', { sd: 1.4, hl: 0.6 });
  part(g, function (g) { T.RR(g, 22, 10.4, 18, 2.8, 0.6); }, '#c8282e', { sd: 0.4, hl: 0.3 });
};
HAT.hitai = function (g, S) {      // 나루토: 뾰족한 금빛 머리와 이마 보호대
  part(g, function (g) { g.moveTo(16, 24); g.lineTo(14, 14); g.lineTo(19, 15); g.lineTo(18, 6); g.lineTo(24, 10); g.lineTo(26, 1.6); g.lineTo(31, 8); g.lineTo(36, 1); g.lineTo(38.6, 9); g.lineTo(45, 4.6); g.lineTo(44, 13); g.lineTo(49, 14); g.lineTo(45.6, 20); g.quadraticCurveTo(31, 13, 16, 24); g.closePath(); }, S._hc, { sd: 1.6, hl: 0.8 });
  part(g, function (g) { g.moveTo(17.2, 19.6); g.quadraticCurveTo(31, 13.6, 45.6, 17.4); g.lineTo(45.4, 20.6); g.quadraticCurveTo(31, 16.8, 17.4, 22.8); g.closePath(); }, '#2a2a3a', { sd: 0.6, hl: 0.3 });
  part(g, function (g) { T.RR(g, 32, 15.2, 8, 4, 1); }, '#c0c8d6', { sd: 0.5, hl: 0.8 });
  curve(g, 34, 16.6, 36, 18.6, 38, 16.6, C('#3a3a4a'), 0.5);
};
HAT.garma = function (g, S) {      // 장금: 가르마 낸 쪽머리와 비녀
  hairCap(g, S._hc);
  line(g, [31, 8.4, 30, 15], C('#5a4a4a'), 0.6);
  part(g, el(15.6, 26, 4.4, 4), S._hc, { sd: 1, hl: 0.5 });
  line(g, [9, 26.4, 22, 25], C('#d8b450'), 1);
};
HAT.sgcrown = function (g, S) {      // 선덕여왕: 신라 금관 (나뭇가지 꼴 · 곱은옥)
  hairCap(g, S._hc);
  var gold = '#e2b848';
  [[23, 2], [31, -1], [39, 2]].forEach(function (p) { var x = p[0], t = p[1]; line(g, [x, 14, x, t], C(gold), 1.6); line(g, [x, t + 4, x - 2.6, t + 2], C(gold), 1.2); line(g, [x, t + 4, x + 2.6, t + 2], C(gold), 1.2); line(g, [x, t + 8, x - 2.6, t + 6], C(gold), 1.2); line(g, [x, t + 8, x + 2.6, t + 6], C(gold), 1.2); });
  part(g, function (g) { g.moveTo(19.6, 17); g.quadraticCurveTo(31, 11.6, 43.2, 16.6); g.lineTo(43, 13.4); g.quadraticCurveTo(31, 9, 19.8, 13.8); g.closePath(); }, gold, { sd: 0.8, hl: 0.8 });
  [22, 27, 35, 40].forEach(function (x) { dot(g, x, 18, 0.9, C('#5ac08a')); });
};
HAT.gocap = function (g) {      // 을지문덕: 고구려 관 (푸른 천과 금 띠)
  part(g, function (g) { g.moveTo(19.4, 16.6); g.quadraticCurveTo(19, 2.4, 31, 2); g.quadraticCurveTo(43, 2.4, 42.6, 16.6); g.quadraticCurveTo(31, 13.4, 19.4, 16.6); g.closePath(); }, '#2a3a6a', { sd: 1.4, hl: 0.5 });
  line(g, [20, 13.6, 42, 13.6], C('#e2c058'), 1); dot(g, 31, 6.4, 1.4, C('#e2c058'));
};
HAT.wig = function (g, S) {      // 뉴턴: 어깨까지 오는 흰 곱슬 가발
  hairCap(g, S._hc, true);
  [[17, 20], [16, 26], [17, 32], [19, 38], [22, 13], [27, 9.6], [33, 9], [39, 10.6], [43.6, 15]].forEach(function (p) { part(g, el(p[0], p[1], 2.8, 2.4), S._hc, { sd: 0.6, hl: 0.5, ln: 0.4 }); });
};
HAT.vader = function (g) {      // 다스 베이더: 검은 투구와 마스크
  part(g, function (g) { g.moveTo(14, 36); g.quadraticCurveTo(12, 6, 31, 5.4); g.quadraticCurveTo(50, 6, 48, 36); g.lineTo(43, 32); g.lineTo(19, 32); g.closePath(); }, '#141218', { sd: 2, hl: 1 });
  part(g, function (g) { g.moveTo(24, 18); g.quadraticCurveTo(36, 16, 46, 18.6); g.lineTo(46, 26); g.quadraticCurveTo(44, 34, 38, 39); g.lineTo(30, 39); g.quadraticCurveTo(25, 33, 24, 26); g.closePath(); }, '#2a2830', { sd: 1.2, hl: 0.8 });
  part(g, el(30.6, 23.6, 3, 2.2, -0.15), '#0a080c', { sd: 0, hl: 0.6, ln: 0.4 }); part(g, el(40.4, 23.8, 3, 2.2, 0.15), '#0a080c', { sd: 0, hl: 0.6, ln: 0.4 });
  part(g, poly([33, 31, 38, 31, 39, 37, 32, 37]), '#3a3a44', { sd: 0.4, hl: 0.4 });
  line(g, [33.4, 33, 37.6, 33], C('#8a8a96'), 0.5); line(g, [33.4, 35, 37.6, 35], C('#8a8a96'), 0.5);
};
HAT.messy = function (g, S) {      // 프랑켄슈타인 박사: 헝클어진 머리
  hairCap(g, S._hc);
  [[18, 12, -2.4], [22, 6, -1.6], [28, 3.6, -0.4], [35, 4, 0.4], [41, 7, 1.2], [45, 13, 2]].forEach(function (p) { part(g, function (g) { g.moveTo(p[0] - 2, p[1] + 5); g.lineTo(p[0] + p[2] * 2, p[1] - 3); g.lineTo(p[0] + 2.4, p[1] + 5); g.closePath(); }, S._hc, { sd: 0.8, hl: 0.4 }); });
};
HAT.braids = function (g, S) {      // 웬즈데이: 가운데 가르마와 땋은 머리 둘
  hairCap(g, S._hc);
  line(g, [31, 8.4, 31, 14], C('#ece0d8'), 0.6);
  [17, 45].forEach(function (x) { for (var i = 0; i < 5; i++) part(g, el(x + (x < 31 ? -1 : 1) * i * 0.3, 28 + i * 4.2, 2.2, 2.4, 0.3), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
};
// ── 얼굴 (머리 좌표) ──
FACE.ears = function (g, S) { part(g, el(18.6, 26, 3.4, 5.4), S.C ? S.C('s') : '#e8c8a0', { sd: 0.8, hl: 0.3 }); line(g, [18.6, 23.4, 18.6, 29], C('#b88a6a'), 0.5); };
FACE.bigears = function (g, S) {
  var sk = S.C ? S.C('s') : '#9ab86a';
  part(g, function (g) { g.moveTo(20, 22); g.quadraticCurveTo(6, 16, 1.6, 20); g.quadraticCurveTo(8, 27, 20, 29); g.closePath(); }, sk, { sd: 1, hl: 0.4 });
  part(g, function (g) { g.moveTo(43, 21); g.quadraticCurveTo(56, 15, 60, 19); g.quadraticCurveTo(54, 26, 43, 27.6); g.closePath(); }, sk, { sd: 1, hl: 0.4 });
  curve(g, 18, 23.4, 9, 21, 5, 21.4, C('#6a8a4a'), 0.6);
};
FACE.pointy = function (g, S) { part(g, function (g) { g.moveTo(20.4, 23); g.lineTo(11, 18); g.lineTo(19.4, 29); g.closePath(); }, S.C ? S.C('s') : '#e8c8a0', { sd: 0.8, hl: 0.3 }); };
FACE.scarF = function (g) { part(g, function (g) { g.moveTo(26, 15.6); g.quadraticCurveTo(29, 13.6, 31.6, 16.6); g.quadraticCurveTo(29, 18, 26, 15.6); g.closePath(); }, '#a8443a', { sd: 0, hl: 0, ln: 0.4 }); part(g, function (g) { T.RR(g, 17.2, 28.6, 2.6, 4, 0.4); }, '#f0ece2', { sd: 0.3, hl: 0.3, ln: 0.4 }); line(g, [17.4, 30.2, 19.6, 30.2], C('#c8302e'), 0.6); };
FACE.scarL = function (g) { line(g, [35, 28.6, 37.4, 29.4], C('#8a3a2a'), 0.6); line(g, [35.6, 28, 36, 30.2], C('#8a3a2a'), 0.4); line(g, [36.6, 28.2, 37, 30.4], C('#8a3a2a'), 0.4); };
FACE.whisk = function (g) { [[27, 27.6], [27, 29.4], [27.4, 31.2]].forEach(function (p) { line(g, [p[0], p[1], p[0] + 3.4, p[1] - 0.2], C('#7a4a2a'), 0.55); line(g, [p[0] + 15, p[1] - 0.4, p[0] + 18, p[1] - 0.6], C('#7a4a2a'), 0.55); }); };
FACE.glare = function (g) { line(g, [32.4, 20.4, 37.4, 22.2], C('#141216'), 1.4); line(g, [39.6, 22.2, 44, 20.6], C('#141216'), 1.4); dot(g, 35.4, 24.6, 0.9, '#ffffff'); dot(g, 41.4, 24.6, 0.9, '#ffffff'); };
FACE.fuse = function (g) { [[24, 33], [44, 32]].forEach(function (p, i) { line(g, [p[0], p[1], p[0] + (i ? 1 : -1), p[1] - 5], C('#5a4a3a'), 0.8); dot(g, p[0] + (i ? 1 : -1), p[1] - 5.6, 1, C('#ffb040')); g.save(); g.globalAlpha = 0.35; dot(g, p[0] + (i ? 2 : -2), p[1] - 8, 1.8, '#c8c0b8'); g.restore(); }); };
// ── 윗몸 앞 (윗몸 좌표) ──
FRONT.check = function (g) {      // 탄지로: 초록 · 검정 바둑무늬 겉옷 어깨
  var x0 = 20.4, y0 = 38.4, s = 2.6;
  g.save(); g.beginPath(); g.moveTo(20, 38); g.lineTo(42, 38); g.lineTo(42, 45); g.lineTo(37, 46); g.lineTo(31, 42); g.lineTo(25, 46); g.lineTo(20, 45); g.closePath(); g.clip();
  for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) { g.fillStyle = (r + c) % 2 ? '#2a8a5a' : '#16161c'; g.fillRect(x0 + c * s, y0 + r * s, s, s); }
  g.restore();
};
FRONT.furcol = function (g) { part(g, function (g) { g.moveTo(18.6, 40); g.quadraticCurveTo(22, 35, 31, 36.4); g.quadraticCurveTo(40, 35, 43.4, 40); g.quadraticCurveTo(38, 41, 31, 40.4); g.quadraticCurveTo(24, 41, 18.6, 40); g.closePath(); }, '#3a3034', { sd: 1, hl: 0.4 }); for (var i = 0; i < 6; i++) line(g, [21 + i * 4, 37.4, 21.6 + i * 4, 40.4], C('#5a5058'), 0.5); };
FRONT.wcollar = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31, 38); g.lineTo(31 + d * 7, 37.4); g.lineTo(31 + d * 5.4, 41.6); g.closePath(); }, '#f4f0ea', { sd: 0.6, hl: 0.3 }); }); };
// ── 등 뒤 (윗몸 좌표) ──
BACK.dragon = function (g, S) {      // 대너리스: 어깨 위 작은 검은 용
  var up = S.pose === 'atk' ? -2 : 0;
  part(g, function (g) { g.moveTo(40, 36 + up); g.quadraticCurveTo(52, 22 + up, 58, 26 + up); g.quadraticCurveTo(52, 30 + up, 46, 38 + up); g.closePath(); }, '#3a2a3a', { sd: 1, hl: 0.4 });
  part(g, function (g) { g.moveTo(42, 37 + up); g.quadraticCurveTo(46, 30 + up, 50, 31 + up); g.lineTo(54, 29 + up); g.lineTo(51, 33 + up); g.quadraticCurveTo(47, 36 + up, 44, 39 + up); g.closePath(); }, '#2a1e2a', { sd: 0.8, hl: 0.4 });
  dot(g, 51.4, 30.6 + up, 0.6, C('#ffb040'));
};
BACK.shipflag = function (g, S) {      // 배 깃발 (돛배 무늬)
  part(g, function (g) { T.RR(g, 18.6, 1.6, 1.8, 58, 0.8); }, '#6a4a2a', { sd: 0.4, hl: 0.3 });
  var sw = S.pose === 'atk' ? -1.6 : 0;
  part(g, function (g) { g.moveTo(18.8, 2.6); g.lineTo(3, 3 + sw); g.lineTo(5, 9); g.lineTo(3, 15 + sw); g.lineTo(18.8, 15.4); g.closePath(); }, S.pal && S.pal.q ? S.pal.q : '#2a4a6a', { sd: 1.2, hl: 0.4 });
  part(g, poly([7, 11, 15, 11, 13.4, 13, 8.6, 13]), '#f0e0b0', { sd: 0.3, hl: 0, ln: 0.4 });
  line(g, [11, 5, 11, 11], C('#f0e0b0'), 0.6); part(g, poly([11, 5, 14.6, 9.6, 11, 9.6]), '#f0e0b0', { sd: 0, hl: 0, ln: 0.3 });
};
BACK.hwatong = function (g) {      // 최무선: 등에 멘 화통
  g.save(); g.translate(16, 30); g.rotate(-0.5);
  part(g, function (g) { T.RR(g, -3, -16, 6, 26, 2); }, '#5a4a3a', { sd: 1, hl: 0.4 });
  part(g, function (g) { T.RR(g, -3.4, -14, 6.8, 1.6, 0.6); T.RR(g, -3.4, 4, 6.8, 1.6, 0.6); }, '#8a7a5a', { sd: 0.3 });
  dot(g, 0, -16.4, 1.6, C('#2a2228'));
  g.restore();
};
BACK.pulley = function (g) {      // 정약용: 등 뒤 도르래 틀
  line(g, [14, 52, 18, 6, 22, 52], C('#7a5434'), 1.4); line(g, [15, 30, 21, 30], C('#7a5434'), 1);
  part(g, el(18, 8.6, 3, 3), '#8a8a96', { sd: 0.6, hl: 0.6 }); dot(g, 18, 8.6, 0.8, C('#3a3a44'));
  line(g, [18, 11.6, 18, 22], C('#c8b890'), 0.6); part(g, function (g) { T.RR(g, 16, 22, 4, 3, 0.6); }, '#5a5a66', { sd: 0.3 });
};
BACK.hshield = function (g) {      // 링크: 등에 멘 방패
  part(g, function (g) { g.moveTo(12, 32); g.lineTo(26, 32); g.lineTo(25, 44); g.quadraticCurveTo(19, 52, 19, 52); g.quadraticCurveTo(13, 46, 12, 32); g.closePath(); }, '#2a4a8a', { sd: 1.2, hl: 0.5 });
  part(g, poly([19, 36, 21.4, 40, 16.6, 40]), '#e2c058', { sd: 0.3, hl: 0.5, ln: 0.4 });
  line(g, [12, 32, 26, 32], C('#aab2c2'), 1);
};
BACK.monster = function (g) {      // 프랑켄슈타인 박사: 뒤에 선 큰 꿰맨 사람
  part(g, function (g) { T.RR(g, 0, 0, 20, 20, 3); }, '#8aa070', { sd: 1.4, hl: 0.4 });
  part(g, function (g) { T.RR(g, 0, -1.4, 20, 5, 1.4); }, '#1e1a22', { sd: 0.6, hl: 0.3 });
  line(g, [3, 9, 9, 9], C('#2a3a2a'), 0.6); [4, 6, 8].forEach(function (x) { line(g, [x, 8, x, 10], C('#2a3a2a'), 0.4); });
  dot(g, 6, 13, 1, C('#1e1a22')); dot(g, 14, 13, 1, C('#1e1a22')); line(g, [7, 17, 13, 17], C('#2a3a2a'), 0.6);
  part(g, function (g) { T.RR(g, -1.6, 14, 2.4, 2, 0.6); T.RR(g, 19.2, 14, 2.4, 2, 0.6); }, '#8a8a96', { sd: 0.3 });
  part(g, function (g) { T.RR(g, -2, 21, 24, 18, 3); }, '#3a3a44', { sd: 1.2, hl: 0.3 });
};
// ── 손에 든 것 (윗몸 좌표 · 손 h) ──
A.REPL.hammer = 1; A.REPL.basket = 1; A.REPL.asclep = 1; A.REPL.apple = 1; A.REPL.lsG = 1; A.REPL.lsR = 1; A.REPL.brush = 1; A.REPL.scroll = 1; A.REPL.ember = 1;
PROP.rshield = function (g) { part(g, el(22, 47, 6.4, 7.4), '#a8302a', { sd: 1.2, hl: 0.5 }); part(g, el(22, 47, 2.2, 2.4), '#e2c058', { sd: 0.4, hl: 0.6 }); };
PROP.fairy = function (g, S) { g.save(); g.fillStyle = 'rgba(255,240,150,.35)'; g.beginPath(); E(g, 50, 30, 5, 5); g.fill(); g.restore(); dot(g, 50, 30, 1.6, '#fff6c0'); part(g, el(48.4, 28.6, 1.6, 0.9, -0.6), '#e8f4ff', { sd: 0, hl: 0, ln: 0.3 }); part(g, el(51.6, 28.6, 1.6, 0.9, 0.6), '#e8f4ff', { sd: 0, hl: 0, ln: 0.3 }); };
PROP.hammer = function (g, S, h) { g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 0.9 : 0.2)); part(g, function (g) { T.RR(g, -1, -12, 2, 15, 0.8); }, '#6a4a2a', { sd: 0.4, hl: 0.3 }); part(g, function (g) { T.RR(g, -5, -17, 10, 6.4, 1.2); }, '#9aa2b0', { sd: 1, hl: 0.8 }); g.restore(); };
PROP.pistols = function (g) { [[24, 46], [37, 46]].forEach(function (p, i) { g.save(); g.translate(p[0], p[1]); g.rotate(i ? 0.5 : -0.5); part(g, function (g) { T.RR(g, -1, -1, 6, 2, 0.6); T.RR(g, -1.6, -1, 2, 4, 0.6); }, '#3a3034', { sd: 0.4, hl: 0.4 }); g.restore(); }); };
PROP.compass = function (g) { part(g, el(24, 49, 2.8, 2.8), '#c8a050', { sd: 0.6, hl: 0.6 }); dot(g, 24, 49, 1.8, '#f0ece2'); line(g, [24, 47.6, 24, 50.4], C('#c8302e'), 0.6); };
PROP.ember = function (g, S, h) { g.save(); g.fillStyle = 'rgba(255,160,60,.3)'; g.beginPath(); E(g, h[0], h[1] - 3, 4.6, 4.6); g.fill(); g.restore(); part(g, function (g) { g.moveTo(h[0], h[1] - 7); g.quadraticCurveTo(h[0] + 3, h[1] - 3, h[0], h[1]); g.quadraticCurveTo(h[0] - 3, h[1] - 3, h[0], h[1] - 7); g.closePath(); }, '#ff9a3a', { sd: 0.3, hl: 0.6, ln: 0.3 }); dot(g, h[0], h[1] - 2.4, 1, '#fff2b0'); };
PROP.basket = function (g, S, h) { part(g, function (g) { g.moveTo(h[0] - 5, h[1] - 2); g.lineTo(h[0] + 5, h[1] - 2); g.lineTo(h[0] + 4, h[1] + 4); g.lineTo(h[0] - 4, h[1] + 4); g.closePath(); }, '#b8925a', { sd: 0.8, hl: 0.4 }); curve(g, h[0] - 4.6, h[1] - 2, h[0], h[1] - 8, h[0] + 4.6, h[1] - 2, C('#8a6a3a'), 0.8); dot(g, h[0] - 1.6, h[1] - 3, 1.2, C('#5a9a4a')); dot(g, h[0] + 1.6, h[1] - 3.2, 1.2, C('#c8502a')); };
PROP.asclep = function (g, S, h) { line(g, [h[0], h[1] + 10, h[0], h[1] - 22], C('#7a5434'), 1.6); for (var i = 0; i < 4; i++) curve(g, h[0] - 2, h[1] - 18 + i * 6, h[0] + 3, h[1] - 15 + i * 6, h[0] - 2, h[1] - 12 + i * 6, C('#5a9a4a'), 1); dot(g, h[0] - 2, h[1] - 19, 1, C('#5a9a4a')); };
PROP.apple = function (g, S, h) { part(g, el(h[0], h[1] - 1, 3, 2.8), '#c8302e', { sd: 0.6, hl: 0.8 }); line(g, [h[0], h[1] - 3.6, h[0] + 0.6, h[1] - 5.4], C('#5a3a2a'), 0.6); part(g, el(h[0] + 1.8, h[1] - 4.6, 1.4, 0.7, -0.5), '#5a9a4a', { sd: 0, hl: 0, ln: 0.3 }); };
function saber(g, S, h, col) { g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 1.1 : 0.3)); g.save(); g.globalAlpha = 0.4; part(g, function (g) { T.RR(g, -2, -24, 4, 22, 2); }, col, { sd: 0, hl: 0, ln: 0 }); g.restore(); part(g, function (g) { T.RR(g, -0.8, -23, 1.6, 21, 0.8); }, '#ffffff', { sd: 0, hl: 0, ln: 0.3 }); part(g, function (g) { T.RR(g, -1.2, -2, 2.4, 6, 0.6); }, '#8a8a96', { sd: 0.4, hl: 0.6 }); g.restore(); }
PROP.lsG = function (g, S, h) { saber(g, S, h, '#7aff7a'); };
PROP.lsR = function (g, S, h) { saber(g, S, h, '#ff4a4a'); };
PROP.brush = function (g, S, h) { g.save(); g.translate(h[0], h[1]); g.rotate(-0.4); part(g, function (g) { T.RR(g, -0.8, -12, 1.6, 12, 0.6); }, '#7a5434', { sd: 0.3, hl: 0.3 }); part(g, function (g) { g.moveTo(-1.4, -12); g.quadraticCurveTo(0, -18, 1.4, -12); g.closePath(); }, '#1e1a22', { sd: 0.3 }); g.restore(); };
PROP.scroll = function (g, S, h) { g.save(); g.translate(h[0], h[1] - 2); g.rotate(-0.2); part(g, function (g) { T.RR(g, -6, -3, 12, 6, 1); }, '#ece2c8', { sd: 0.6, hl: 0.3 }); part(g, function (g) { T.RR(g, -7, -3.6, 2, 7.2, 0.8); T.RR(g, 5, -3.6, 2, 7.2, 0.8); }, '#7a5434', { sd: 0.3 }); line(g, [-3, -1, 3, -1], C('#5a5058'), 0.4); line(g, [-3, 1, 2, 1], C('#5a5058'), 0.4); g.restore(); };
PROP.hand = function (g) {      // 웬즈데이의 걸어다니는 손 (발치)
  part(g, function (g) { T.RR(g, 44, 55, 7, 4, 1.6); }, '#ece0d8', { sd: 0.8, hl: 0.4 });
  [44.6, 46.4, 48.2, 50].forEach(function (x, i) { line(g, [x, 58.6, x - 0.6 + i * 0.3, 61], C('#c8bcb4'), 0.9); });
};
})();
