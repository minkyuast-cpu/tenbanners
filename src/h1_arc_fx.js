// 새 위인 백 명 가운데 궁병 열 명(h1_data.js)의 필살기 연출. 앞선 묶음(wi_kr_fx.js · wi_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 난수, 저장은 건드리지 않는다. 조각은 게임 시계를 따른다 (멈춤 · 배속).
//   한순간에 풀리는 필살기는 건 순간에 피해가 들어간다: 맞는 그림은 0.15초 안에 오고, 그 뒤 1초 남짓은 여운이다.
//   박자가 있는 필살기(사샤 · 로켓)는 박자마다 맞는 그림을 그린다.
//   움직임 줄이기(c.calm)면 조각마다 뜻이 보이는 한 장면으로 멈춰 보여 주고, 가볍게(c.lite)면 조각 수를 줄인다.
//   각성(_x)은 같은 생각을 더 크게, 그 사람의 다음 모습으로. 지시서는 docs/hero100/arc.md.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !X.kind || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, TAU = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease, hs = X.hs;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * TAU / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function dash(g, x0, y0, x1, y1, n, w, col) { for (var i = 0; i <= n; i++) { var t = i / n; R(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
// 글자 그림 (숫자 = 빛깔 차례). 같은 빛깔이 이어진 가로줄은 한 번에
function stamp(g, rows, pal, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i];
    for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, pal[row.charCodeAt(j) - 48]); } }
}
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }

// ── 작은 그림들 ──
var DOG = ['..0....0', '.00...00.', '0110..011', '01110001.', '.0111110.', '.011111..', '.01.01...'];      // 리자의 강아지 (고개를 든다)
var DOG2 = ['........', '0.......', '00....00', '0110001.', '.0111110', '.011111.', '.01.01..'];
var CASS = ['0000000000', '0222222220', '0244444420', '0231441320', '0244444420', '0222222220', '0000000000'];      // 스타로드의 카세트
var NOTE = ['..00', '..01', '..0.', '000.', '000.'];
var SAUCER = ['....00000000....', '..002222222200..', '.02222111122220.', '0222221111222220', '0222222222222200', '.022222222222000', '..0000000000.0.0'];      // 위에서 본 납작한 배의 그림자
var BOMB = ['..30', '.0..', '0000', '0110', '0110', '0000'];
var SCROLL = ['000000', '043440', '044440', '043340', '044440', '043440', '044440', '000000'];
var MEAT = ['.0...', '0400.', '.0110', '..011', '...0.'];
var NET = ['0.0.0', '.0.0.', '0.0.0', '.0.0.', '0.0.0'];
var GLOVE = ['.000.', '01110', '01110', '01110', '.000.', '..0..'];
var WEAP = [
  ['..0..', '.010.', '.010.', '.010.', '.010.', '.000.', '..2..', '.222.'],      // 쿠나이
  ['0...0', '.0.0.', '..1..', '.0.0.', '0...0'],                                // 표창
  ['0000.', '0110.', '...0.', '...0.', '...2.', '...2.', '...2.'],              // 쇠사슬 낫
  ['..0..', '..1..', '..1..', '..1..', '..1..', '.000.', '..2..', '..2..'],      // 짧은 칼
  ['.000.', '01110', '01110', '.000.', '..2..', '..2..', '..2..']               // 쇠몽둥이
];

// 조각 하나에 장면 하나 (p.m). f = 0~1. 움직임 줄이기면 p.fz 한 장면으로 멈춘다
var D = {}, D0 = {};
X.kind('h1arc', { L: 1, draw: function (g, p, f, time, V, x, y) { var d = D[p.m]; if (!d) return; g.globalAlpha = p.still ? 1 : X.env(f, .05, p.out || .25); d(g, p, p.still ? (p.fz == null ? .5 : p.fz) : f, x, y, time); g.globalAlpha = 1; } });
X.kind('h1arc0', { L: 0, draw: function (g, p, f, time, V, x, y) { var d = D0[p.m]; if (!d) return; g.globalAlpha = p.still ? .8 : X.env(f, .05, .35); d(g, p, p.still ? (p.fz == null ? .5 : p.fz) : f, x, y, time); g.globalAlpha = 1; } });
function put(c, m, o) { o.m = m; o.still = c.calm; o.lean = c.lite; return c.fx('h1arc', o); }
function put0(c, m, o) { o.m = m; o.still = c.calm; o.lean = c.lite; return c.fx('h1arc0', o); }
function to(p) { return [(p.x1 - p.x) * 16, (p.y1 - p.y) * 16]; }

// 조준 표시: 네모가 좁혀지며 잠긴다 (p.n 겹)
D.reticle = function (g, p, f, x, y) {
  var q = ease(u01(f * 4)), n = p.n || 1, i, c = p.c || '#ffe8a0';
  for (i = 0; i < n; i++) { var r = rnd((22 - 13 * q) * (1 + i * .45)), yy = y - 6, k = 4;
    R(g, x - r, yy - r, k, 1, c); R(g, x - r, yy - r, 1, k, c); R(g, x + r - k + 1, yy - r, k, 1, c); R(g, x + r, yy - r, 1, k, c);
    R(g, x - r, yy + r, k, 1, c); R(g, x - r, yy + r - k + 1, 1, k, c); R(g, x + r - k + 1, yy + r, k, 1, c); R(g, x + r, yy + r - k + 1, 1, k, c); }
  if (q >= 1) { R(g, x - 1, y - 7, 3, 3, f < .4 ? W : c); R(g, x - 6, y - 6, 3, 1, c); R(g, x + 4, y - 6, 3, 1, c); }
};
// 빈 탄피가 튀어 떨어져 땅에서 한 번 더 튄다
D.casing = function (g, p, f, x, y) {
  var t = u01(f * 1.6), b = t < .55 ? t / .55 : (t - .55) / .45, h = t < .55 ? 16 : 5, xx = x - p.dx * (4 + 14 * t), yy = y - 6 - 4 * h * b * (1 - b) + (t < .55 ? 6 * b : 6);
  R(g, xx - 1, yy - 1, 3, 2, K); R(g, xx, yy - 1, 2, 1, '#e8c060');
};
D.dog = function (g, p, f, x, y) { stamp(g, f > .25 ? DOG : DOG2, [K, '#2a2a30'], x + p.side * 10, y + 2, 1, p.side < 0); };
// 짧고 곧은 총알 줄 (몇 칸 앞으로 가며 사라진다)
D.tracer = function (g, p, f, x, y) {
  var d = to(p), q = ease(u01(f * 2.4)), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, a = q * L, b = max(0, a - 22), i;
  for (i = b; i <= a; i += 2) R(g, x + ax * i - 1, y - 6 + ay * i - 1, i > a - 4 ? 3 : 2, i > a - 4 ? 3 : 2, i > a - 4 ? W : p.c);
};
// 연기 몇 가닥이 피어오른다
D.smoke = function (g, p, f, x, y) {
  var n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) { var t = u01(f * 1.3 - i * .08), s = 1 + rnd(t * 3); if (t <= 0 || t >= 1) continue;
    R(g, x + sin(t * 6 + i) * 3 - s / 2 + (p.ox2 || 0), y - 8 - t * 22 - i * 2, s + 1, s + 1, i % 2 ? '#c8c4bc' : '#e8e4dc'); }
};
// 게이지가 깎이는 흰 줄
D.gauge = function (g, p, f, x, y) {
  var q = u01(f * 2.5), w = 16, cut = rnd(w * (p.kk || .5) * q);
  B(g, x - w / 2, y - 22, w, 2, '#3a6aa8'); R(g, x + w / 2 - cut, y - 22, cut, 2, W); if (q < 1) R(g, x + w / 2 - cut - 1, y - 24, 1, 6, W);
};
// 위로 지나가는 배의 그림자
D.saucer = function (g, p, f, x, y) {
  var d = to(p), q = ease(f), xx = x - d[0] * .6 + d[0] * 1.8 * q, yy = y - 34 - d[1] * .3 + d[1] * 1.2 * q;
  g.globalAlpha *= .55; stamp(g, SAUCER, ['#14141c', '#2a2a36', '#3a3a48'], xx, yy, 2, d[0] < 0); g.globalAlpha /= .55;
  if (!p.lean) { R(g, xx - (d[0] < 0 ? -18 : 18), yy + 2, 2, 2, '#7ad0ff'); }
};
// 킁킁: 머리 위로 냄새 줄 셋
D.sniff = function (g, p, f, x, y) { for (var i = 0; i < 3; i++) { var t = u01(f * 1.6 - i * .15); if (t <= 0 || t >= 1) continue; var yy = y - 26 - i * 4 - t * 6, xx = x + p.side * (6 + t * 6); R(g, xx, yy, 2, 1, '#e8e0cc'); R(g, xx + 2, yy - 1, 2, 1, '#e8e0cc'); R(g, xx + 4, yy, 2, 1, '#e8e0cc'); } };
// 화살 한 대 (깃은 녹색, 촉은 p.c2)
D.arrow = function (g, p, f, x, y) {
  var d = to(p), q = u01(f * (p.kk || 3)), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, h = (p.h || 8) * 4 * q * (1 - q), hx = x + d[0] * q, hy = y - 7 + d[1] * q - h, i;
  if (q >= 1) { R(g, hx - ax * 6 - 1, hy - ay * 6, 3, 3, p.c); R(g, hx - 1, hy - 1, 3, 3, p.c2 || W); return; }
  for (i = 1; i <= 8; i++) R(g, hx - ax * i - 1, hy - ay * i - 1, 2, 2, i > 5 ? p.c : '#d8cfb8');
  R(g, hx - 1, hy - 1, 3, 3, p.c2 || W);
};
// 잎이 흩날린다
D.leaf = function (g, p, f, x, y) { var n = p.lean ? 3 : 6, i; for (i = 0; i < n; i++) { var a = hs(i, p.sd || 2) * TAU, r = 4 + 14 * f, xx = x + cos(a) * r + sin(f * 9 + i) * 2, yy = y - 6 + sin(a) * r * .5 + f * 8; R(g, xx, yy, 2, 1, i % 2 ? '#3e6a3a' : '#7ac45a'); R(g, xx + 1, yy + 1, 1, 1, '#2a4a26'); } };
D.icon = function (g, p, f, x, y) { var q = ease(u01(f * 4)); stamp(g, p.rows, p.pal, x, y - 16 - 8 * q, p.z || 2); };
// 음표가 박자에 맞춰 오른다
D.notes = function (g, p, f, x, y, time) {
  var n = p.lean ? 2 : p.n || 3, i;
  for (i = 0; i < n; i++) { var t = (f * 1.6 + i / n) % 1, xx = x + (i % 2 ? 1 : -1) * (6 + t * 8), yy = y - 18 - t * 20; stamp(g, NOTE, [K, i % 2 ? '#7ad0ff' : '#ffd060'], xx, yy, 1); }
  if (p.tape) { var bob = rnd(sin(time * 9) * 1.4); stamp(g, CASS, [K, W, '#4a4a54', '#22222c', '#e8862a'], x, y - 32 + bob, 1.5); var r = rnd(time * 8) % 2; R(g, x - 4 + r, y - 32 + bob, 1, 1, W); R(g, x + 3 - r, y - 32 + bob, 1, 1, W); }
};
// 로켓 신발 불꽃
D.jet = function (g, p, f, x, y, time) { var k = p.lean ? 1 : 2, i; for (i = 0; i < k; i++) { var fl = 3 + rnd(abs(sin(time * 30 + i)) * 4); R(g, x - 4 + i * 6, y + 6, 2, fl, '#ff9a3a'); R(g, x - 4 + i * 6, y + 6, 2, 2, '#ffe8a0'); } };
// 푸른 총알 (짧은 막대)
D.bolt = function (g, p, f, x, y) {
  var d = to(p), q = u01(f * 3.4), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, hx = x + d[0] * q, hy = y - 8 + d[1] * q, i;
  if (q >= 1) { spark(g, hx, hy, 3, p.c); return; }
  for (i = 0; i < 6; i++) R(g, hx - ax * i * 1.5 - 1, hy - ay * i * 1.5 - 1, 2, 2, i < 2 ? W : p.c);
};
// 폭탄이 포물선을 그린다 (심지에 불똥)
D.bomb = function (g, p, f, x, y, time) {
  var d = to(p), q = u01(f * 1.05), h = 28 * 4 * q * (1 - q), xx = x + d[0] * q, yy = y - 8 + d[1] * q - h, z = p.big ? 2 : 1.6;
  if (q >= 1) return;
  stamp(g, BOMB, [K, p.big ? '#3a4a68' : '#3a3a42', '#ff9a3a', rnd(time * 20) % 2 ? '#ffe8a0' : '#ff5a2a'], xx, yy, z);
};
// 폭발 하나: 둥근 불덩이 → 연기
D.blast = function (g, p, f, x, y) {
  var q = u01(f * 3.5), r = rnd((3 + 8 * ease(q)) * (p.big ? 1.2 : 1)), yy = y - 4, i;
  if (f < .22) { disc(g, x, yy, r + 1, K); disc(g, x, yy, r, p.c); disc(g, x, yy, rnd(r * .55), '#ffd060'); if (q < .4) disc(g, x, yy, rnd(r * .25) + 1, W); }
  else if (f < .5) { ring(g, x, yy, r + 3, (r + 3) * .7, p.lean ? 8 : 14, 2, p.c, f); ring(g, x, yy, r * .6, r * .45, 8, 2, '#ffd060', -f); }
  if (f > .35) { var s = 1 - (f - .35) / .65; for (i = 0; i < 3; i++) disc(g, x + (i - 1) * 5, yy - 4 - (1 - s) * 12 - (i % 2) * 3, rnd(2 + 2 * s), i % 2 ? '#8a8a92' : '#6a6a72'); }
  if (!p.lean && q < 1) for (i = 0; i < 6; i++) { var a = i * TAU / 6 + .3, l = r + 3 + 6 * q; R(g, x + cos(a) * l - 1, yy + sin(a) * l * .7 - 1, 2, 2, i % 2 ? p.c2 : '#ffd060'); }
};
// 그린 애로우의 꼼수 화살 셋: 그물 · 끈끈이 · 권투 장갑
D.trick = function (g, p, f, x, y) {
  var q = ease(u01(f * 3));
  if (p.v === 0) stamp(g, NET, [K, '#e8e4dc'], x, y - 8, rnd(1 + q));
  else if (p.v === 1) { disc(g, x - 6, y + 4, rnd(2 + 3 * q), '#2a5a2a'); disc(g, x - 6, y + 3, rnd(1 + 2 * q), '#9aff7a'); }
  else if (f < .5) { stamp(g, GLOVE, [K, '#d8342c'], x + 7 - p.dx * 8 * (1 - q), y - 12, 1); R(g, x + 7 - p.dx * 8 * (1 - q) - p.dx * 6, y - 10, 5, 1, '#c8c4b8'); }
};
// 둥근 조준경: 목표 둘레만 남기고 어둡게 (화면을 덮지 않는 테)
D.scope = function (g, p, f, x, y) {
  var q = ease(u01(f * 4)), r = rnd(38 - 14 * q), o = r + 26, i, yy = y - 6;
  g.globalAlpha *= .42;
  for (i = -o; i < o; i += 3) { var w = rnd(Math.sqrt(max(0, o * o - i * i))), v = abs(i) < r ? rnd(Math.sqrt(r * r - i * i)) : 0;
    if (v) { R(g, x - w, yy + i, w - v, 3, K); R(g, x + v, yy + i, w - v, 3, K); } else R(g, x - w, yy + i, w * 2, 3, K); }
  g.globalAlpha /= .42;
  ring(g, x, yy, r, r, p.lean ? 16 : 28, 1, p.c, 0); R(g, x - r, yy, r - 4, 1, p.c); R(g, x + 5, yy, r - 4, 1, p.c); R(g, x, yy - r, 1, r - 4, p.c); R(g, x, yy + 5, 1, r - 4, p.c);
};
// 은빛 방패 무늬 (아군 방어 덤)
D.ward = function (g, p, f, x, y) { var q = ease(u01(f * 3)), yy = y - 14 - 4 * q; B(g, x - 3, yy - 3, 6, 5, p.c); R(g, x - 2, yy + 2, 4, 2, p.c); R(g, x - 1, yy + 4, 2, 1, p.c); R(g, x - 1, yy - 2, 2, 3, W); };
// 피가 손으로 모인다 → 바늘처럼 가늘어진다
D.gather = function (g, p, f, x, y) {
  var q = ease(u01(f * 5)), n = p.big ? 5 : 3, i;
  for (i = 0; i < n; i++) { var a = i * TAU / n + .4, r = 18 * (1 - q); disc(g, x + cos(a) * r, y - 10 + sin(a) * r * .7, 2, '#d8202a'); }
  if (q >= 1 && f < .6) { R(g, x - 1, y - 11, 3, 3, '#ff4a4a'); R(g, x, y - 10, 1, 1, W); }
};
// 피의 빛줄기: 단숨에 뻗고 가늘어지며 사라진다
D.blood = function (g, p, f, x, y) {
  var q = ease(u01(f * 9)), L = p.len * q, fade = u01((f - .2) / .5), w = max(1, rnd((p.big ? 5 : 4) * (1 - fade))), i, hz = abs(p.dx) >= abs(p.dy);
  for (i = 4; i < L; i += 3) { var xx = x + p.dx * i, yy = y - 9 + p.dy * i;
    R(g, xx - (hz ? 1.5 : w / 2 + 1), yy - (hz ? w / 2 + 1 : 1.5), hz ? 3 : w + 2, hz ? w + 2 : 3, '#5a0a10'); R(g, xx - (hz ? 1.5 : w / 2), yy - (hz ? w / 2 : 1.5), hz ? 3 : w, hz ? w : 3, '#d8202a');
    if (w > 2) R(g, xx - (hz ? 1.5 : .5), yy - (hz ? .5 : 1.5), hz ? 3 : 1, hz ? 1 : 3, '#ff9a9a'); }
  if (f > .25 && !p.lean) for (i = 0; i < 5; i++) { var t = hs(i, 7), l = L * t; R(g, x + p.dx * l + (hs(i, 3) - .5) * 6, y - 9 + p.dy * l - (f - .25) * 14 * (1 + t), 1, 2, '#a8101a'); }
};
// 명부가 펼쳐지고 한 줄이 보랏빛으로
D.ledger = function (g, p, f, x, y) {
  var q = ease(u01(f * 3)), w = rnd(4 + 18 * q), yy = y - 34, i;
  R(g, x - w - 3, yy - 6, 4, 12, '#c8b898'); R(g, x + w - 1, yy - 6, 4, 12, '#c8b898');
  B(g, x - w, yy - 5, w * 2, 10, '#e8dcc0');
  for (i = 0; i < 4; i++) R(g, x - w + 2, yy - 3 + i * 2.4, max(0, w * 2 - 4), 1, i === 2 && f > .25 ? '#b8a0ff' : '#a8987a');
  if (f > .25 && f < .9) R(g, x - w + 1, yy + 1, w * 2 - 2, 3, '#8a5ad888');
};
// 붉은 끈: 구불구불 뻗어 적을 한 바퀴 감는다
D.cord = function (g, p, f, x, y) {
  var d = to(p), q = ease(u01(f * 3)), n = p.lean ? 10 : 16, i, wrap = u01((f - .3) * 4);
  for (i = 0; i <= n * q; i++) { var t = i / n, wv = sin(t * 12 + f * 8) * 3 * (1 - t); R(g, x + d[0] * t - d[1] / 30 * wv - 1, y - 10 + d[1] * t * .98 + d[0] / 30 * wv - 4 * sin(t * PI) - 1, 2, 2, '#b02a2a'); }
  if (wrap > 0) ring(g, x + d[0], y - 6 + d[1], 7, 4, rnd(12 * wrap), 2, '#d83a3a', f * 2);
};
// 두루마리 두 줄기 연기가 꼬이며 솟는다
D.twin = function (g, p, f, x, y) {
  var q = ease(u01(f * 2.4)), n = p.lean ? 7 : 12, i, k;
  for (k = 0; k < 2; k++) for (i = 0; i < n * q; i++) { var t = i / n, a = t * 8 + k * PI + f * 6, xx = x + cos(a) * (5 + t * 4), yy = y + 4 - t * 44; R(g, xx - 1.5, yy - 1.5, 3, 3, k ? '#e8e0d0' : '#b8b0a0'); if (i % 3 === 0) R(g, xx - 1, yy - 1, 2, 2, W); }
  B(g, x - 9, y + 2, 4, 6, '#f0e4c4'); B(g, x + 5, y + 2, 4, 6, '#e8d8b0');
};
// 무기 하나가 위에서 쏟아져 꽂힌다 (꼬리표가 붙어 있으면 나중에 터진다)
D.weapon = function (g, p, f, x, y) {
  var q = u01(f * 6), yy = y - 6 - 60 * (1 - q) * (1 - q), w = WEAP[p.w % WEAP.length], pop = p.tag && f > .55;
  if (pop) { var e = u01((f - .55) * 4); if (e < .45) { disc(g, x, y - 6, rnd(2 + 4 * e), '#ffd060'); R(g, x - 1, y - 7, 2, 2, W); } else ring(g, x, y - 6, 4 + 6 * e, 3 + 4 * e, 8, 2, '#ff7a3a', e); return; }
  stamp(g, w, [K, '#c8c8d0', '#5a3a2a'], x, yy, 1.6);
  if (p.tag && q >= 1) { R(g, x + 2, y - 10, 4, 5, '#f0e4b0'); R(g, x + 3, y - 9, 2, 1, '#c8322c'); }
  if (q >= 1 && f < .3) spark(g, x, y - 4, 3, '#ffe07a');
};
// ── 땅 그림 ──
D0.scorch = function (g, p, f, x, y) { var r = rnd(p.r || 5); disc(g, x, y + 5, r, '#2a1a16'); if (f < .5) R(g, x - 1, y + 4, 3, 1, p.c || '#ff7a3a'); };
D0.wake = function (g, p, f, x, y) { var q = ease(u01(f * 2)), r = rnd(p.r * q); ring(g, x, y + 5, r, r * .5, p.lean ? 10 : 18, 2, p.c, f); };

// ── 공통: 시작과 맞음 ──
function open(c, col, up, pose, amp) {
  H.con(c);
  c.dim(up ? 1.3 : .95).castPose(col).light(c.ux, c.uy, 28, col, .55, .45);
  if (pose && !c.calm) c.pose(pose, .34, amp || 3);
  if (up) c.ghost(0, 0, col, .4, .35);
}
function hit(c, x, y, cols, n, snd, up) {
  c.burst(x, y - .3, cols, up ? n + 3 : n, { spd: 38, up: 16, life: .4 });
  c.light(x, y, up ? 40 : 30, cols[0], .7, .45);
  if (snd) c.boom(snd);
}
// 한 사람을 겨눈 필살기의 맞는 자리 (사라졌으면 건 자리)
function aim(c) { return [c.cx, c.cy]; }

// 각성 끝동작: 그 사람의 연출과 이어지는 움직임과 소품 (cadence.js 의 짝 · tools/endpairs.js 가 겹침을 본다)
var OWN_END = {
  riza: ['bounce', 'coin', '튀어 떨어지는 탄피'], hansolo: ['road', 'bolt', '곧게 그은 빨간 광선'],
  sasha: ['send', 'feather', '깃 달린 화살 나눠 쏘기'], quill: ['pulse', 'star', '노래 박자마다 별 터뜨리기'],
  rocket: ['drop', 'bomb', '높이 던진 폭탄 떨구기'], greenarrow: ['split', 'arrow', '갈라져 꽂히는 꼼수 화살'],
  akai: ['drop', 'arrow', '아득한 곳에서 꽂히는 한 발'], kamo: ['return', 'vial', '흩어진 피를 다시 불러오기'],
  haewonmaek: ['pull', 'chain', '끈으로 감아 끌어당기기'], tenten: ['rain', 'blade', '무기를 비처럼 쏟기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

var FX = {};
// 1. 리자 호크아이: 무릎을 꿇고 조준 표시가 좁혀진 뒤, 소총의 짧은 불꽃과 노란 총알 줄. 탄피가 떨어지고 강아지가 고개를 든다
FX.riza = {
  cast: function (c, up) { open(c, '#ffe8a0', up, 'sink', 2); },
  beat: function (c, i, last, up) {
    var t = aim(c);
    put(c, 'reticle', { x: t[0], y: t[1], n: up ? 3 : 1, c: '#ffe8a0', dur: up ? 1.3 : 1.05, fz: .9 });
    put(c, 'tracer', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], c: '#ffd060', dur: .3, fz: .3 });
    c.light(c.ux + c.dx * .4, c.uy + c.dy * .4 - .3, 18, '#fff0c0', .8, .12);
    c.at(.06, function () { c.burst(t[0], t[1] - .3, ['#ffe8a0', '#ffd060', W], up ? 9 : 6, { spd: 42, up: 18, life: .35 }); c.light(t[0], t[1], up ? 34 : 26, '#ffd060', .7, .35).shake(up ? .2 : .12).stop(up ? .05 : .03); });
    c.boom('arrow');
    if (!c.calm) put(c, 'casing', { x: c.ux, y: c.uy, dx: c.dx, dur: .9 });
    put(c, 'dog', { x: c.ux, y: c.uy, side: c.dx < 0 ? 1 : -1, dur: 1.5, out: .3, fz: .6 });
    if (up) c.at(.5, function () { c.burst(t[0], t[1] - .5, ['#ffe8a0', W], 4, { spd: 14, up: 30, grav: -8, life: .6 }); });
  }
};
// 2. 한 솔로: 뽑는 몸짓 없이 빨간 광선 한 줄. 게이지가 깎이고 총구의 연기를 분다. 각성하면 위로 배의 그림자가 지나간다
FX.hansolo = {
  cast: function (c, up) { open(c, '#ff5a4a', up, 'back', 2); },
  beat: function (c, i, last, up) {
    var t = aim(c);
    c.fx('beam', { x0: c.ux + c.dx * .3, y0: c.uy - .1, x1: t[0], y1: t[1] - .1, w: up ? 4 : 3, c: '#ff5a4a', c2: '#ffd0c8', dur: .22 });
    hit(c, t[0], t[1], ['#ff5a4a', '#ffd0c8', W], 7, 'zap', up);
    c.shake(up ? .18 : .1).stop(.03);
    put0(c, 'scorch', { x: t[0], y: t[1], r: 4, c: '#ff5a4a', dur: 1.4 });
    put(c, 'gauge', { x: t[0], y: t[1], kk: up ? .7 : .5, dur: 1.0, fz: .8 });
    c.at(.25, function (c) { put(c, 'smoke', { x: c.ux + c.dx * .7, y: c.uy, dur: 1.1, fz: .4 }); });
    if (up) put(c, 'saucer', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], dur: 1.2, fz: .45 });
  }
};
// 3. 사샤 브라우스: 코를 킁킁, 바람 쪽을 본다. 화살 넷이 두 번 (박자마다), 맞은 자리에 잎이 흩날린다. 각성하면 고기 뼈가 뜬다
FX.sasha = {
  cast: function (c, up) { open(c, '#7ac45a', up, 'back', 3); put(c, 'sniff', { x: c.ux, y: c.uy, side: c.dx < 0 ? -1 : 1, dur: .7, fz: .3 }); },
  beat: function (c, i, last, up) {
    c.hits(function (x, y, j) {
      put(c, 'arrow', { x: c.ux, y: c.uy, x1: x, y1: y, h: i ? 4 : 9, c: '#3e6a3a', c2: '#e8e4dc', kk: 6, dur: .5, out: .3, fz: .99 });
      c.at(.06, function (c) { put(c, 'leaf', { x: x, y: y, sd: j + i * 5, dur: .8, fz: .4 }); c.burst(x, y - .3, ['#7ac45a', '#e8e0cc', W], 3, { spd: 30, life: .3 }); });
      if (up && last) c.at(.1, function (c) { put(c, 'icon', { x: x, y: y, rows: MEAT, pal: [K, '#f0e8d8', '#c8643a', '#e8862a', '#f0e8d8'], z: 1.6, dur: .9, fz: .6 }); });
    }, up ? 5 : 4);
    if (!c.calm && i === 1) c.pose('spin', .3, 2);
    c.light(c.cx, c.cy, 30, '#7ac45a', .6, .35).boom('arrow');
    if (last) c.shake(up ? .16 : .1);
  }
};
// 4. 스타로드: 카세트 단추, 음표 둘, 신발 불꽃으로 떠올라 쌍권총을 번갈아. 각성하면 카세트가 머리 위에서 돌고 음표가 많다
FX.quill = {
  cast: function (c, up) { open(c, '#7ad0ff', up, 'rise', up ? 7 : 6); put(c, 'notes', { x: c.ux, y: c.uy, n: up ? 5 : 3, tape: up, dur: up ? 1.8 : 1.3, fz: .3 }); if (!c.calm) put(c, 'jet', { x: c.ux, y: c.uy, dur: .7 }); },
  beat: function (c, i, last, up) {
    c.hits(function (x, y, j) {
      put(c, 'bolt', { x: c.ux + (j % 2 ? .25 : -.25), y: c.uy - .6, x1: x, y1: y, c: '#7ad0ff', d: j * .035, dur: .45, fz: .99 });
      c.at(.06 + j * .035, function (c) { c.burst(x, y - .3, ['#7ad0ff', '#c8f0ff', W], 3, { spd: 32, life: .3 }); });
    }, up ? 6 : 4);
    c.light(c.ux, c.uy - .5, 26, '#7ad0ff', .6, .3).boom('zap');
    c.at(.55, function (c) { put0(c, 'wake', { x: c.ux, y: c.uy, r: 14, c: '#c8f0ff', dur: .6, fz: .7 }); c.sfx('swoosh'); });
  }
};
// 5. 로켓: 큰 총을 받치고 둥근 폭탄을 높이 던진다. 떨어진 자리에 폭발 넷이 차례로 (박자마다). 각성하면 폭발 둘레가 파랗다
FX.rocket = {
  cast: function (c, up) { open(c, '#ff9a3a', up, 'back', 3); },
  mark: function (c, e) {
    put(c, 'bomb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, big: c.S.wa, dur: max(.5, e.dur), fz: .5 });
    c.fx('shadow', { x: c.cx, y: c.cy, r: 12, dur: e.dur + .1 });
    c.sfx('fallWhistle');
  },
  beat: function (c, i, last, up) {
    var o = [[0, 0], [-.9, .5], [.9, -.4], [.2, .9]][i % 4], x = c.cx + o[0], y = c.cy + o[1], col = up ? '#7ad0ff' : '#ff7a3a';
    put(c, 'blast', { x: x, y: y, c: col, c2: up ? '#c8f0ff' : '#ff3a2a', big: up, dur: .75, fz: .2 });
    c.burst(x, y - .2, [col, '#ffd060', W], up ? 6 : 4, { spd: 46, up: 24, life: .4 });
    c.light(x, y, up ? 40 : 32, col, .75, .35).boom(i ? 'emberPop' : 'meteorHit');
    c.shake(last ? (up ? .3 : .22) : .1);
    if (last) { put0(c, 'scorch', { x: c.cx, y: c.cy, r: 9, c: col, dur: 2 }); c.fx('stain', { x: c.cx, y: c.cy, r: 24, c: '#3a2418', dur: 2 }); }
  }
};
// 6. 그린 애로우: 녹색 깃의 화살이 꽂히고 갈라진 화살이 곁으로. 둘레 아군 발밑에 녹색 고리. 각성하면 그물 · 끈끈이 · 권투 장갑 셋이 차례로
FX.greenarrow = {
  cast: function (c, up) { open(c, '#9aff7a', up, 'back', 2); },
  beat: function (c, i, last, up) {
    var t = aim(c), n = up ? 3 : 1, k;
    for (k = 0; k < n; k++) (function (k) {
      put(c, 'arrow', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], h: 5 + k * 3, c: '#2e7a3a', c2: up ? ['#e8e4dc', '#9aff7a', '#d8342c'][k] : '#9aff7a', kk: 7, d: k * .06, dur: .5, out: .3, fz: .99 });
      c.at(.08 + k * .06, function (c) { if (up) put(c, 'trick', { x: t[0], y: t[1], v: k, dx: c.dx, dur: .9, fz: .8 }); c.burst(t[0], t[1] - .3, ['#9aff7a', '#2e7a3a', W], 4, { spd: 34, life: .3 }); });
    })(k);
    c.at(.1, function (c) { c.light(t[0], t[1], up ? 36 : 28, '#9aff7a', .7, .35).shake(up ? .2 : .12).stop(.03); });
    c.boom('arrow');
    put0(c, 'wake', { x: c.ux, y: c.uy, r: up ? 40 : 30, c: '#9aff7a', dur: .9, fz: .8 });
  },
  chain: function (c, a, b) { c.line(a[0], a[1], b[0], b[1], '#9aff7a', { dur: .25, w: 1 }); c.burst(b[0], b[1] - .3, ['#9aff7a', W], 3, { spd: 28, life: .28 }); }
};
// 7. 아카이 슈이치: 엎드려 둥근 조준경 화면, 소리 없는 흰 줄 한 발. 각성하면 은빛 줄과 둘레 아군의 방패 무늬
FX.akai = {
  cast: function (c, up) { open(c, '#c8d8ff', up, 'sink', 3); },
  beat: function (c, i, last, up) {
    var t = aim(c), col = up ? '#dfe8ff' : '#ffffff';
    put(c, 'scope', { x: t[0], y: t[1], c: up ? '#c8d8ff' : '#e8e8f0', dur: 1.1, out: .35, fz: .9 });
    c.fx('beam', { x0: c.ux + c.dx * .3, y0: c.uy - .1, x1: t[0], y1: t[1] - .1, w: 2, c: col, c2: W, dur: .16 });
    c.at(.04, function (c) { hit(c, t[0], t[1], [col, '#c8d8ff', '#8a9ab8'], 6, null, up); c.shake(up ? .22 : .16).stop(up ? .06 : .04); });
    c.boom('iceShot');
    if (up && c.u) { var me = c.u, s = c.V && c.V.sim, us = s && s.units || [], n = 0;
      for (var k = 0; k < us.length && n < 6; k++) { var v = us[k]; if (v === me || v.dead || v.side !== me.side) continue; var p = c.pos(v.id); if (!p || abs(p[0] - c.ux) + abs(p[1] - c.uy) > 2) continue; n++; put(c, 'ward', { x: p[0], y: p[1], c: '#c8d8ff', d: .2 + n * .05, dur: 1.0, fz: .6 }); } }
  }
};
// 8. 카모 노리토시: 두 손에 피를 모아 바늘처럼 가늘게, 직선 10칸으로 붉은 줄이 단숨에. 붉은 김이 남는다. 각성하면 굵고 방울이 더 모인다
FX.kamo = {
  cast: function (c, up) { open(c, '#d8202a', up, 'back', 2); put(c, 'gather', { x: c.ux, y: c.uy, big: up, dur: .6, fz: .3 }); },
  beat: function (c, i, last, up) {
    var L = max(1, c.tiles.length) * 16 + 8;
    put(c, 'blood', { x: c.ux, y: c.uy, dx: c.dx, dy: c.dy, len: min(170, L), big: up, dur: .9, fz: .2 });
    c.each(function (x, y, j, d) { c.at(min(.12, d * .012), function (c) { c.burst(x, y - .3, ['#d8202a', '#ff9a9a', '#5a0a10'], 2, { spd: 26, life: .3 }); }); }, 10);
    c.light(c.ux + c.dx * 3, c.uy + c.dy * 3, up ? 40 : 30, '#d8202a', .7, .35).shake(up ? .22 : .15).stop(.04).boom('zap');
    c.streak(up ? 6 : 4, c.ang, '#d8202a', .4, .22);
  }
};
// 9. 해원맥: 두루마기 소매에서 명부를 펼치고 한 줄이 보랏빛으로, 붉은 끈이 적을 감아 당긴다. 각성하면 보랏빛 바람이 적을 밀어낸다
FX.haewonmaek = {
  cast: function (c, up) { open(c, '#b8a0ff', up, 'sink', 2); put(c, 'ledger', { x: c.ux, y: c.uy, dur: 1.3, fz: .5 }); },
  beat: function (c, i, last, up) {
    var t = aim(c);
    put(c, 'cord', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], dur: 1.0, fz: .6 });
    c.fx('column', { x: t[0], y: t[1], w: 5, h: 30, c: '#b8a0ff', a: .45, dur: .6 });
    c.at(.08, function (c) { hit(c, t[0], t[1], ['#b8a0ff', '#d83a3a', W], 6, 'curse', up); c.shake(.12).stop(.03); });
    if (!c.calm) c.at(.4, function (c) { c.pose('back', .25, 2); });
    if (up) c.at(.12, function (c) { c.fx('arc', { x: t[0], y: t[1], r: 14, a0: c.ang - 1.3, sw: 2.6, w: 3, c: '#8a5ad8', c2: '#d0b8ff', dur: .35 }); c.spray(t[0], t[1] - .3, ['#8a5ad8', '#d0b8ff'], 6, c.ang, .6, { spd: 50, life: .4 }); c.sfx('wind'); });
  }
};
// 10. 텐텐: 두루마리 둘에서 연기가 꼬이며 솟고, 위에서 서로 다른 무기가 쏟아져 꽂힌다. 각성하면 무기마다 꼬리표가 붙어 차례로 터진다
FX.tenten = {
  cast: function (c, up) { open(c, '#ffe07a', up, 'hop', 4); put(c, 'twin', { x: c.ux, y: c.uy, dur: .9, fz: .5 }); },
  beat: function (c, i, last, up) {
    c.hits(function (x, y, j) {
      put(c, 'weapon', { x: x, y: y, w: j, tag: up, d: j * .02, dur: up ? 1.2 : .95, fz: .35 });
      c.at(.12 + j * .02, function (c) { c.burst(x, y - .2, ['#c8c8d0', '#ffe07a', W], 3, { spd: 30, life: .28 }); });
      if (up) c.at(.7 + j * .06, function (c) { c.burst(x, y - .3, ['#ffd060', '#ff7a3a', W], 4, { spd: 36, up: 18, life: .35 }); if (j === 0) c.boom('emberPop'); });
    }, 5);
    c.at(.12, function (c) { c.light(c.cx, c.cy, 32, '#ffe07a', .65, .35).shake(.14).stop(.03); });
    c.boom('swoosh');
  }
};

DS.H1_IDS.forEach(function (id) {
  var F = FX[id]; if (!F) return;
  ['', '_x'].forEach(function (sfx) {
    var sid = 'w_' + id + sfx, up = !!sfx;
    if (!DS.SKILLS[sid]) return;
    var spec = { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); F.cast(c, up); },
      beat: function (c, i, last) { F.beat(c, i, last, up); } };
    if (F.mark) spec.mark = function (c, e) { F.mark(c, e); };
    if (F.chain) spec.chain = function (c, a, b, n) { F.chain(c, a, b, n); };
    X.reg(sid, spec);
  });
});
})();
