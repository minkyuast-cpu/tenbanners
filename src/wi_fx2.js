// 전민 2.18 「위인」 둘째 묶음의 필살기 연출 (wi_fx.js 의 도구 · 기본 T4, 각성 T5). 그림 조각은 fillRect 픽셀로만.
//   새 효과의 사건(wiHold · wiMark · wiWall · wiRaise · wiPop · wiCover · wiDeflect · wiSt · wiStEnd · wiGold · wiPull · wiStab)은
//   화면의 frame 에서 한 번 훑어 그 사람이 방금 쓴 기술의 연출(예산 그대로)에 얹는다. 오래 남는 그림도 6초를 넘지 않는다.
//   사람마다 제 그림 조각이 있다 (piece · put). 조각 하나가 제 시계로 모으기 · 치기 · 여운을 그리므로 멈춤과 배속을 그대로 따르고,
//   예산은 조각 하나가 모양 하나다. 각성해도 조각 수는 같고 크기와 빛깔만 달라진다. 움직임 줄이기(c.calm)면 한 장면에 멈춰 서고, 가볍게(c.lite)면 점을 덜 그린다.
//   그림만 얹는다. 피해 · 거리 · 맞는 때 · 글은 건드리지 않는다. 표식이나 문양은 그리지 않는다 (돛 · 방패 · 깃발은 민무늬).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI2_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, lineHit = H.lineHit, allyGlow = H.allyGlow, oneHit = H.oneHit;
// ── 그림 조각 (사건에 얹는 것: 벽이 된 바위 · 묶음 · 하늘을 나는 이) ──
function boulder(g, x, y) {      // 테를 두른 바위
  rect(g, x - 8, y - 7, 16, 12, K); rect(g, x - 7, y - 9, 13, 4, K);
  rect(g, x - 7, y - 6, 14, 10, '#7a7468'); rect(g, x - 6, y - 8, 11, 3, '#8a8478'); rect(g, x - 5, y - 6, 4, 3, '#a8a294'); rect(g, x + 2, y - 1, 4, 3, '#5a554c'); rect(g, x - 7, y + 3, 14, 1, '#3a3630');
}
X.kind('wi_boulder', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 벽이 된 바위 (거중기가 겨눈 칸에 내려놓은 바위가 벽이 될 칸으로 굴러 와 앉는다)
  var q = X.ease(Math.min(1, f * p.dur / 0.22)), a = f > 0.92 ? (1 - f) / 0.08 : 1, ox = (p.fx || 0) * (1 - q), oy = (p.fy || 0) * (1 - q) - Math.sin(q * 3.1416) * 5;
  g.globalAlpha = a; boulder(g, cx + ox, cy - 4 + oy);
  if (p.rope) { rect(g, cx + ox - 4, cy - 14 + oy, 9, 1, '#c8b890'); rect(g, cx + ox, cy - 16 + oy, 1, 3, '#c8b890'); }
  g.globalAlpha = 1;
} });
X.kind('wi_bind', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 묶음 (멈춘 적의 고리)
  var r = 7, n = 10, i; g.globalAlpha = X.env(f, 0.08, 0.15) * 0.9;
  for (i = 0; i < n; i++) { var a = i / n * 6.283 + time * (p.spin || 1.5); rect(g, cx + Math.cos(a) * r, cy - 6 + Math.sin(a) * r * 0.45, 2, 1, p.c || '#d8e8ff'); }
  g.globalAlpha = 1;
} });
X.kind('wi_wing', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 하늘을 나는 이의 반짝이 (발밑 그림자와 가루)
  var a = X.env(f, 0.08, 0.15);
  g.globalAlpha = a * 0.35; rect(g, cx - 4, cy + 4, 8, 2, '#1a1620');
  g.globalAlpha = a; for (var i = 0; i < 3; i++) { var t = (time * 1.4 + i / 3) % 1; rect(g, cx - 5 + i * 5, cy - 2 - t * 12, 1, 1, p.c || '#fff6c0'); }
  g.globalAlpha = 1;
} });
// ── 그 사람만의 조각을 그리는 도구 ──
//   조각 하나가 제 시계(t = 건 뒤의 초)로 모으기 · 치기 · 여운을 다 그린다. 그래서 멈춤과 배속을 그대로 따른다.
//   각성해도 조각 수는 같다. 크기(s = 1.3)와 빛깔(p.c)만 달라진다.
//   움직임 줄이기(p.still)면 가장 잘 보이는 한 장면에 멈춰 서고, 가볍게(p.lean)면 점과 알갱이를 덜 그린다.
var K = '#1b1626', W = '#fffff1', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease, R = rect, GA = 1;
var KK = [K, K, K, K, K, K, K, K, K, K];
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function seg(t, a, b) { return u01((t - a) / (b - a)); }      // a 초에서 b 초 사이를 0 → 1 로
function al(g, k) { g.globalAlpha = GA * u01(k); }      // 조각 안에서 세기를 바꿀 때 (들고 나는 세기 GA 를 지킨다)
function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }      // 테를 두른 네모. 밝은 땅에서도 읽힌다
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ringD(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function ln(g, x0, y0, x1, y1, w, col) { var n = max(1, Math.ceil(max(abs(x1 - x0), abs(y1 - y0)) / w)), i; for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2, y0 + (y1 - y0) * i / n - w / 2, w, w, col); }
function lnO(g, x0, y0, x1, y1, w, col) { ln(g, x0, y0, x1, y1, w + 2, K); ln(g, x0, y0, x1, y1, w, col); }
// 글자 그림. 숫자는 빛깔 차례. 같은 빛깔이 이어진 가로줄은 한 번에 그린다 (틈이 나지 않게 올림한 크기로)
function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i]; for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, Math.ceil((k - j) * z), Math.ceil(z), c[row.charCodeAt(j) - 48]); } }
}
function stampO(g, rows, c, x, y, z, flip) { stamp(g, rows, KK, x - 1, y, z, flip); stamp(g, rows, KK, x + 1, y, z, flip); stamp(g, rows, KK, x, y - 1, z, flip); stamp(g, rows, KK, x, y + 1, z, flip); stamp(g, rows, c, x, y, z, flip); }
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }
function discO(g, x, y, r, col) { disc(g, x, y, r + 1, K); disc(g, x, y, r, col); }
// 초승달 꼴 칼자국: (ox, oy) 쪽을 보고 d 만큼 나아간 자리에, 반너비 w
function cres(g, x, y, ox, oy, d, w, bend, z, col, col2) {
  var n = max(4, Math.ceil(w / z)), j, e, k, xx, yy;
  for (j = -n; j <= n; j++) { e = j / n; k = d - e * e * bend; xx = x + ox * k - oy * e * w; yy = y + oy * k + ox * e * w; if (col2) R(g, xx - ox * z - z / 2, yy - oy * z - z / 2, z, z, col2); R(g, xx - z / 2, yy - z / 2, z, z, col); }
}
// 꺾이는 번개 한 줄기 (sd 가 같으면 같은 꼴)
function bolt(g, x0, y0, x1, y1, n, amp, w, col, sd, upto) {
  var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = x0, py = y0, i, k, j, nx, ny, m = Math.ceil((upto == null ? 1 : upto) * n);
  for (i = 1; i <= n && i <= m; i++) { k = i / n; j = i < n ? (i % 2 ? 1 : -1) * amp * (.5 + hs(i, sd)) : 0; nx = x0 + dx * k - dy / L * j; ny = y0 + dy * k + dx / L * j; ln(g, px, py, nx, ny, w, col); if (w > 1) ln(g, px, py, nx, ny, 1, W); px = nx; py = ny; }
}
// 활: (dx, dy) 쪽을 겨눈다. pull = 시위를 당긴 만큼
function bow(g, x, y, dx, dy, s, pull, col, col2) {
  var j, e, xx, yy, pass;
  for (pass = 0; pass < 2; pass++) for (j = -5; j <= 5; j++) { e = j / 5; xx = x + dx * (6 - e * e * 7) * s - dy * e * 11 * s; yy = y + dy * (6 - e * e * 7) * s + dx * e * 11 * s; if (pass) R(g, xx - 1, yy - 1, 2, 2, col); else R(g, xx - 2, yy - 2, 4, 4, K); }
  var mx = x - dx * (1 + pull) * s, my = y - dy * (1 + pull) * s;
  ln(g, x - dx * s + dy * 11 * s, y - dy * s - dx * 11 * s, mx, my, 1, col2); ln(g, x - dx * s - dy * 11 * s, y - dy * s + dx * 11 * s, mx, my, 1, col2);
}
// 화살: 머리가 (x, y), (dx, dy) 쪽으로 난다
function arrow(g, x, y, dx, dy, len, col, col2) {
  ln(g, x - dx * len, y - dy * len, x, y, 3, K); ln(g, x - dx * len, y - dy * len, x, y, 1, col2);
  R(g, x - 2, y - 2, 4, 4, K); R(g, x - 1, y - 1, 3, 3, col); R(g, x + dx * 2 - 1, y + dy * 2 - 1, 2, 2, W);
  R(g, x - dx * len - dy * 2 - 1, y - dy * len + dx * 2 - 1, 2, 2, W); R(g, x - dx * len + dy * 2 - 1, y - dy * len - dx * 2 - 1, 2, 2, W);
}
function piece(name, draw, sf, L) {      // sf = 움직임 줄이기에서 멈춰 설 때 (0~1)
  X.kind('wi2_' + name, { L: L == null ? 1 : L, draw: function (g, p, f, time, V, cx, cy) {
    var ff = p.still ? (sf || .5) : f;
    GA = X.env(f, .06, .2); g.globalAlpha = GA;
    draw(g, p, ff, cx, cy, p.up ? 1.3 : 1, ff * p.dur);
    g.globalAlpha = 1;
  } });
}
function put(c, name, x, y, gr, dur, o) {
  o = o || {}; o.x = x; o.y = y; o.up = gr ? 1 : 0; o.still = c.calm; o.lean = c.lite; o.dur = dur;
  if (o.dx == null) { o.dx = c.dx; o.dy = c.dy; }
  return c.fx('wi2_' + name, o);
}
function LEN(c) { return max(1, c.tiles.length) * 16; }      // 줄 기술이 닿는 길이 (픽셀)
function toward(c, o) { o = o || {}; o.tx = (c.cx - c.ux) * 16; o.ty = (c.cy - c.uy) * 16; o.x1 = c.cx; o.y1 = c.cy; return o; }      // 쓰는 이의 자리에 놓고 대상까지 그리는 조각
// ── 보병 ──
// 계백. 결사대 다섯이 둘레에 솟아 한꺼번에 밖으로 벤다.
var SOLD = ['..222..', '.22222.', '..444..', '.11111.', '3111113', '.11111.', '.11.11.', '.22.22.'];
piece('gyebaek', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 3 : 5, q = ease(seg(t, 0, .16)), cut = seg(t, .14, .42), out = seg(t, .6, p.dur), c = [K, p.c, '#8a8478', '#d8b860', '#f0d0b0'], i;
  al(g, (1 - out) * .8); ringD(g, x, y + 5, 30 * s * q, 15 * s * q, p.lean ? 10 : 18, 2, p.c, t * 2);
  for (i = 0; i < n; i++) {
    var a = i * T2 / n - 1.2, r = (10 + 9 * q) * s, ox = cos(a), oy = sin(a) * .6, sx = x + ox * r, sy = y - 4 + oy * r;
    al(g, .95 * (1 - out)); stampO(g, SOLD, c, sx, sy + (1 - q) * 5, 1.5 * s, ox < 0);
    if (cut <= 0) lnO(g, sx + ox * 4, sy - 2 + (1 - q) * 5, sx + ox * 8, sy - 11 + (1 - q) * 5, 1, W);
    if (cut > 0 && cut < 1) { al(g, 1 - cut * cut); cres(g, sx, sy, ox, oy, 7 + cut * 13 * s, 8 * s, 4, 2, W, p.c); }
  }
}, .3);
// 유비. 초록 깃발이 서고 복숭아 꽃잎이 흩날린다.
piece('liubei', function (g, p, f, x, y, s, t) {
  var up = ease(seg(t, 0, .25)), h = 30 * s * up, py = y + 4 - h, n = p.lean ? 6 : 13, fx = x - 8, cw = Math.ceil(2 * s), i, pass;
  B(g, fx - 1, py, 2, h, '#7a5434'); B(g, fx - 2, py - 2, 4, 2, GOLD);
  if (up > .5) for (pass = 0; pass < 2; pass++) for (i = 0; i < 8; i++) {
    var hh = (11 - (i > 5 ? (i - 5) * 3 : 0)) * s, yy = py + 2 + sin(t * 9 - i * .8) * 1.3, xx = fx + 1 + i * cw;
    if (!pass) R(g, xx - 1, yy - 1, cw + 2, hh + 2, K);
    else { R(g, xx, yy, cw, hh, i % 4 === 3 ? '#2e6a3e' : p.c); R(g, xx, yy, cw, 1, GOLD); R(g, xx, yy + hh - 1, cw, 1, GOLD); if (i === 2 || i === 3) R(g, xx, yy + hh / 2 - 1, cw, 2, GOLD); }
  }
  for (i = 0; i < n; i++) {
    var ph = (t * .55 + hs(i, 3)) % 1, px = x + (hs(i + 5, 3) - .5) * 84 * s + sin(t * 3 + i) * 4, pyy = y - 34 + ph * 40;
    al(g, 1 - ph * ph); R(g, px, pyy, 2, 2, '#ffb8c8'); R(g, px + 1, pyy + 1, 1, 1, '#ff7a9a');
  }
}, .5);
// 카이사르. 붉은 방패 셋이 나란히 밀고 나가고, 끝에서 금빛 월계관이 뜬다.
piece('caesar', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, .03, .4)), L = p.len, l = L * q, hz = abs(p.dx) >= abs(p.dy), out = seg(t, .52, .8), fx = x + p.dx * l, fy = y - 4 + p.dy * l, i;
  al(g, .55 * (1 - out)); for (i = 0; i < 8; i++) { var k = i / 8; R(g, x + p.dx * l * k - (hz ? 0 : 5), y + 2 + p.dy * l * k - (hz ? 0 : 0), hz ? l / 8 + 1 : 10, hz ? 5 : l / 8 + 1, i % 2 ? p.c : '#8a1a22'); }
  if (out < 1) for (i = -1; i <= 1; i++) {
    var bx = fx - p.dy * i * 9 * s - p.dx * abs(i) * 4, by = fy + p.dx * i * 7 * s - p.dy * abs(i) * 4;
    al(g, 1 - out); ln(g, bx + p.dx * 3, by - 3 + p.dy * 3, bx + p.dx * 13 * s, by - 3 + p.dy * 13 * s, 1, '#f4f0e0');
    B(g, bx - 3 * s, by - 5 * s, 6 * s, 10 * s, p.c); R(g, bx - 3 * s, by - 5 * s, 6 * s, 1, GOLD); R(g, bx - 3 * s, by + 5 * s - 1, 6 * s, 1, GOLD); R(g, bx - 1, by - 1, 2, 2, GOLD);
  }
  var e = seg(t, .36, .56); if (e > 0) {
    var wx = x + p.dx * L, wy = y + p.dy * L - 20 - 5 * ease(e); al(g, 1 - seg(t, .85, p.dur));
    for (i = 0; i <= 10; i++) { var a = PI / 2 + (i - 5) / 5 * 2.55; B(g, wx + cos(a) * 7 * s - 1, wy + sin(a) * 6 * s - 1, 3, 2, i % 2 ? GOLD : '#c89a2a'); }
    if (e < 1) spark(g, wx, wy, rnd(6 * (1 - e)), W);
  }
}, .45);
// 탄지로. 물결 꼴 칼자국이 휘돈다 (각성하면 불꽃). 마지막 칼은 한 바퀴.
piece('tanjiro', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .18)), sw = p.last ? T2 : 3.3, r = (p.last ? 15 : 12) * s, n = p.lean ? 12 : 22, out = seg(t, .26, p.dur), m = Math.floor(n * q), i, pass;
  for (pass = 0; pass < 3; pass++) for (i = 0; i <= m; i++) {
    var k = i / n, a = p.a + sw * k, w = 2 + 3 * sin(k * PI), xx = x + cos(a) * r, yy = y - 4 + sin(a) * r * .62;
    al(g, 1 - out);
    if (pass === 0) R(g, xx - w / 2 - 1, yy - w / 2 - 1, w + 2, w + 2, K);
    else if (pass === 1) R(g, xx - w / 2, yy - w / 2, w, w, p.c);
    else { R(g, xx - cos(a) * 2 - 1, yy - sin(a) * 1.2 - 1, 2, 2, p.c2); if (i % 3 === 1) { var o = 3 + 2 * sin(t * 20 + i); R(g, xx + cos(a) * o - 1, yy + sin(a) * o * .62 - (p.hot ? 3 : 1), 2, p.hot ? 4 : 2, W); } }
  }
  if (q >= 1 && t < .3) { var ae = p.a + sw; al(g, 1 - seg(t, .18, .3)); spark(g, x + cos(ae) * r, y - 4 + sin(ae) * r * .62, rnd(5 * s), W); }
}, .4);
// 존 스노우. 눈보라가 휘몰고 흰 늑대의 얼굴이 떠오른다.
var WOLF = ['1.....1', '11...11', '1111111', '1111111', '1311131', '.11111.', '..121..', '...1...'];
piece('jonsnow', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 10 : 22, R0 = 40 * s, i;
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var o = ((t * 110 + i * 37) % (R0 * 2)) - R0; al(g, .55); R(g, x + o, y - 24 + i * 7, 11, 1, '#e8f4ff'); }
  for (i = 0; i < n; i++) {
    var a = hs(i, 7) * T2 + t * (2.5 + hs(i + 2, 7) * 2), r = R0 * (.25 + .75 * ((hs(i + 4, 7) + t * .5) % 1)), xx = x + cos(a) * r, yy = y - 4 + sin(a) * r * .55 - hs(i + 9, 7) * 10;
    al(g, .95); if (i % 3 === 0) { R(g, xx - 2, yy, 5, 1, W); R(g, xx, yy - 2, 1, 5, W); R(g, xx - 1, yy - 1, 3, 3, '#bfe4ff'); } else R(g, xx, yy, 2, 2, i % 2 ? W : '#bfe4ff');
  }
  var w = seg(t, .06, .26) * (1 - seg(t, .62, .95)); if (w > 0) { al(g, w * .95); stampO(g, WOLF, [K, '#f4f8ff', '#5a6a8a', '#c8302e', W], x, y - 27 * s, 2 * s); }
}, .4);
// ── 기병 ──
// 곽재우. 붉은 옷이 넷으로 보이다가 붉은 천 조각으로 흩어진다.
var COAT = ['..000..', '..000..', '0000000', '..444..', '.11111.', '1122211', '.11111.', '1111111', '11.1.11'];
piece('gwakjaeu', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 2 : 4, c = [K, p.c, '#f0e0a0', '#7e1a1e', '#f0d0b0'], out = seg(t, .5, p.dur), cq = seg(t, .1, .36), i, j;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .8, q = ease(seg(t, i * .04, .18 + i * .04)), r = 18 * s * q, xx = x + cos(a) * r, yy = y - 3 + sin(a) * r * .6;
    if (q <= 0) continue;
    if (out < 1) { al(g, .35 * (1 - out)); R(g, x + cos(a) * r * .5 - 3, yy - 5, 6, 9, p.c); al(g, ((rnd(t * 24) + i) % 3 ? .9 : .5) * (1 - out)); stampO(g, COAT, c, xx, yy, 1.5 * s, cos(a) < 0); }
    if (out > 0) { al(g, 1 - out); for (j = 0; j < 4; j++) R(g, xx + (hs(i * 4 + j, 2) - .5) * 26 * out, yy - 7 + j * 4 - out * 8 * hs(j, 5), 4, 2, j % 2 ? p.c : '#7e1a1e'); }
  }
  if (cq > 0 && cq < 1) { al(g, 1 - cq); for (i = 0; i < 16; i++) { var a2 = -2.2 + cq * 2.4 + i * .3; R(g, x + cos(a2) * 21 * s - 1, y - 2 + sin(a2) * 12.5 * s - 1, 3, 3, i > 12 ? W : p.c); } }
}, .32);
// 여포. 붉은 말이 불길을 끌며 달리고, 끝에서 방천화극이 크게 벤다.
var HORSE = ['.........11.', '........2111', '.......22111', '.1111111211.', '11111111111.', '1.111111111.', '..11....11..', '..1......1..'];
var HORSE2 = ['.........11.', '........2111', '.......22111', '.1111111211.', '11111111111.', '1.111111111.', '.11......11.', '1..........1'];
piece('lubu', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, .03, .4)), l = p.len * q, hx = x + p.dx * l, hy = y - 5 + p.dy * l, out = seg(t, .46, .7), c = [K, p.c, '#2a1414', GOLD, W], n = p.lean ? 5 : 10, e = seg(t, .36, .66), i;
  for (i = 0; i < n; i++) {
    var k = i / n, fx = x + p.dx * l * k, fy = y + 3 + p.dy * l * k, h = (4 + 6 * hs(i, rnd(t * 14))) * (1 - seg(t, .5, p.dur));
    al(g, .85); R(g, fx - 2, fy - h, 4, h, i % 2 ? '#ff8a3a' : p.c); R(g, fx - 1, fy - h + 2, 2, max(0, h - 3), '#ffd060');
  }
  if (out < 1) {
    al(g, 1 - out); stampO(g, rnd(t * 18) % 2 ? HORSE : HORSE2, c, hx, hy, 2 * s, p.dx < 0);
    var bx = hx + (p.dx || .6) * 15 * s, by = hy - 9 * s + p.dy * 12 * s;
    lnO(g, hx, hy - 5 * s, bx, by, 1, '#d8d0c0'); cres(g, bx, by, p.dx, p.dy || -.4, 2, 5 * s, 3, 2, W, GOLD);
  }
  if (e > 0 && e < 1) { al(g, 1 - e * e); cres(g, x + p.dx * p.len, y - 4 + p.dy * p.len, p.dx, p.dy, e * 14, 17 * s, 8, 3, W, p.c); }
}, .4);
// 키르아. 번개가 꺾이며 적의 뒤로 돌아가고, 맞은 적의 둘레에서 찌릿거린다.
piece('hannibal', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, .1), tx = x + p.tx, ty = y + p.ty, ex = tx + p.dx * 13, ey = ty + p.dy * 13, fl = rnd(t * 30), e = seg(t, .1, p.dur), i;
  if (t < .36) { al(g, 1 - seg(t, .14, .36)); bolt(g, x, y - 6, ex, ey - 6, p.lean ? 5 : 8, 7 * s, 4, p.c, 3, q); }
  if (t > .08 && t < .3) { al(g, 1 - seg(t, .08, .3)); spark(g, tx, ty - 6, rnd(9 * s), W); }
  if (e > 0) {
    al(g, 1 - e * e); ringD(g, tx, ty + 5, 12 * s, 6 * s, p.lean ? 6 : 10, 2, fl % 2 ? W : p.c, t * 6);
    for (i = 0; i < (p.lean ? 3 : 5); i++) { var a = hs(i, fl) * T2, r = 9 * s; if ((fl + i) % 2) bolt(g, tx + cos(a) * r, ty - 5 + sin(a) * r * .7, tx + cos(a + .9) * (r + 5), ty - 5 + sin(a + .9) * (r + 5) * .7, 3, 2.5, 2, p.c, fl + i, 1); }
  }
}, .22);
// 강감찬. 통나무 둑 뒤로 물이 차오르고, 둑이 터지면 물마루가 줄을 따라 쓸고 간다.
piece('gkdam', function (g, p, f, x, y, s, t) {
  var grow = ease(seg(t, 0, p.dur - .2)), brk = seg(t, p.dur - .14, p.dur), dxp = x + p.dx * 15, dyp = y + p.dy * 15, wx = x + p.dx * 9, wy = y + p.dy * 9, h = (5 + 12 * grow) * s, i;
  al(g, .9 * (1 - brk)); B(g, wx - 5, wy + 5 - h, 10, h, '#3a88c8'); R(g, wx - 5, wy + 5 - h, 10, 2, W); R(g, wx - 4 + sin(t * 9) * 1.5, wy + 9 - h, 4, 1, '#8ad0f0'); R(g, wx - sin(t * 7) * 1.5, wy + 12 - h, 4, 1, '#8ad0f0');
  for (i = -1; i <= 1; i++) { var lx = dxp - p.dy * i * 6 + p.dx * brk * 14 * (1 + abs(i)), ly = dyp + p.dx * i * 5 + p.dy * brk * 14 - brk * 10 * (2 - abs(i)); al(g, 1 - brk * .7); B(g, lx - 1.5, ly - 11 * s, 3, 15 * s, '#7a5434'); R(g, lx - 1.5, ly - 11 * s, 1, 15 * s, '#a87a4a'); }
  al(g, 1 - brk); R(g, dxp - 8, dyp - 4, 16, 1, '#e8d8b0');
}, .6);
piece('gkflood', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, p.big ? .4 : .28)), l = 10 + (p.len - 4) * q, hz = abs(p.dx) >= abs(p.dy), H = (p.big ? 14 : 7) * s, out = seg(t, p.big ? .46 : .3, p.dur), n = p.lean ? 6 : 12, fx = x + p.dx * l, fy = y + p.dy * l, i;
  for (i = 0; i < n; i++) {
    var k = i / n, bx = x + p.dx * (10 + (l - 10) * k), by = y + p.dy * (10 + (l - 10) * k), w = sin(t * 10 + i) * 1.5, st = (l - 10) / n + 1;
    al(g, .6 * (1 - out)); R(g, bx - (hz ? 0 : 6), by + (hz ? 1 + w : 0), hz ? st : 12, hz ? (p.big ? 6 : 4) : st, i % 2 ? '#4aa8d8' : '#6ac0e8');
    if (i % 3 === 0) R(g, bx + (hz ? 0 : -3 + w), by + (hz ? 2 : 0), hz ? 5 : 2, hz ? 1 : 5, W);
  }
  if (out < 1) {
    for (i = -2; i <= 2; i++) { var cxp = fx - p.dy * i * 4 - p.dx * abs(i) * 3, cyp = fy + p.dx * i * 3.4 - p.dy * abs(i) * 3, hh = H * (1 - abs(i) * .18) * (.85 + .15 * sin(t * 18 + i)); al(g, 1 - out); B(g, cxp - 3, cyp + 5 - hh, 6, hh, '#3a88c8'); R(g, cxp - 3, cyp + 5 - hh, 6, 3, W); R(g, cxp - 2, cyp + 8 - hh, 2, max(0, hh - 6), '#8ad0f0'); }
    if (p.big) for (i = 0; i < 3; i++) { var lg = l - 8 - i * 9; if (lg > 6) B(g, x + p.dx * lg - 3, y + p.dy * lg - 3 - 6 * abs(sin(t * 9 + i * 2)), hz ? 7 : 3, hz ? 3 : 7, '#7a5434'); }
  }
}, .38);
// ── 비병 ──
// 대너리스. 검은 용이 줄 위를 날며 불을 내리뿜고, 줄을 따라 불길이 솟는다.
var DRAG = ['.....22......', '....2222.....', '...222222.11.', '1..2222221311', '.11111111111.', '..11111111...', '...1...1.....'];
var DRAG2 = ['.............', '..........11.', '1........1311', '.11111111111.', '..22222222...', '...222222....', '....2222.....'];
piece('dany', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .8), d = p.dx < 0 ? -1 : 1, l = -14 + (p.len * .75 + 14) * (q * .6 + ease(q) * .4), dx0 = x + p.dx * l, dy0 = y + p.dy * l - 32 * s + sin(t * 7) * 2, c = [K, '#3a2834', p.c2, '#ffb040', W], br = seg(t, .1, .22) * (1 - seg(t, p.dur * .68, p.dur * .8)), i;
  al(g, .25); R(g, dx0 - 9, y + p.dy * l + 5, 18, 3, K);      // 땅의 그림자
  al(g, 1); stampO(g, rnd(t * 9) % 2 ? DRAG : DRAG2, c, dx0, dy0, 2 * s, d < 0);
  if (br > 0) {
    var mx = dx0 + d * 13 * s, my = dy0 + 1, gx = dx0 + (p.dx || d * .5) * 26 * s + d * 4, gy = y + p.dy * (l + 26) + 2, n = p.lean ? 5 : 9;
    for (i = 0; i < n; i++) { var k = (i + ((t * 9) % 1)) / n, z = (2 + 5 * k) * s, xx = mx + (gx - mx) * k, yy = my + (gy - my) * k * k; al(g, br * (1 - k * .4)); R(g, xx - z / 2, yy - z / 2, z, z, i % 2 ? '#ff8a3a' : '#ff5a2a'); R(g, xx - z / 4, yy - z / 4, z / 2, z / 2, k < .5 ? W : '#ffe45c'); }
  }
}, .45);
piece('danyfire', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.big ? .12 : .3), n = max(3, rnd(p.len / (p.lean ? 14 : 7))), hz = abs(p.dx) >= abs(p.dy), out = seg(t, p.big ? .4 : .34, p.dur), i;
  for (i = 0; i < n; i++) {
    var k = (i + .5) / n; if (k > q) break;
    var fx = x + p.dx * (9 + (p.len - 4) * k) + (hz ? 0 : (hs(i, 3) - .5) * 10), fy = y + 5 + p.dy * (9 + (p.len - 4) * k) + (hz ? (hs(i, 3) - .5) * 6 : 0), h = (p.big ? 12 : 7) * s * (.6 + .8 * hs(i, rnd(t * 12) + 5)) * (1 - out);
    if (h < 1) continue;
    al(g, 1); R(g, fx - 3, fy - h, 6, h, '#c8322c'); R(g, fx - 2, fy - h * .8, 4, h * .8, '#ff8a3a'); R(g, fx - 1, fy - h * .5, 2, h * .5, '#ffe45c');
    if (i % 3 === 0) R(g, fx + (hs(i, 9) - .5) * 6, fy - h - 3 - ((t * 30 + i * 5) % 8), 1, 2, '#ffd060');
  }
}, .35);
// 피터 팬. 요정이 8자를 그리며 날고 금빛 가루가 떨어진다.
piece('fairy', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 8 : 18, k = t * 4.4, R0 = 30 * s, i, u, hx, hy, wf = rnd(t * 20) % 2;
  for (i = n; i >= 1; i--) { u = k - i * .15; if (u < 0) continue; al(g, 1 - i / (n + 1)); R(g, x + sin(u) * R0 + (hs(i, 4) - .5) * 4, y - 16 + sin(u * 2) * 9 * s + i * 1.3, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? p.c : W); }
  hx = x + sin(k) * R0; hy = y - 16 + sin(k * 2) * 9 * s;
  al(g, .45); disc(g, hx, hy, 7, '#fff6a0'); al(g, 1); B(g, hx - 6, hy - 3 - wf * 2, 4, 4, '#c8f0ff'); B(g, hx + 2, hy - 3 - wf * 2, 4, 4, '#c8f0ff'); B(g, hx - 1, hy - 1, 2, 5, '#9ad86a'); B(g, hx - 1, hy - 4, 2, 2, '#ffd870');
}, .5);
piece('dust', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 4 : 9, i;
  for (i = 0; i < n; i++) { var ph = (t * .9 + hs(i, p.sd)) % 1, xx = x + (hs(i + 3, p.sd) - .5) * 15, yy = y - 26 + ph * 28; al(g, 1 - ph); if (i % 4 === 0) spark(g, xx, yy, 2, p.c); else R(g, xx, yy, i % 3 ? 1 : 2, 2, i % 2 ? p.c : W); }
}, .5);
// 토르. 망치가 돌며 날아가 꽂히고, 하늘에서 벼락이 떨어진다. 망치는 손으로 돌아온다.
function hammer(g, x, y, o, s) {
  var hx = [0, -1, 0, 1][o & 3], hy = [1, 0, -1, 0][o & 3], w = (hx ? 6 : 10) * s, h = (hx ? 10 : 6) * s;
  B(g, x + (hx ? (hx > 0 ? 2 : -9 * s) : -1), y + (hy ? (hy > 0 ? 2 : -9 * s) : -1), hx ? 8 * s : 2, hy ? 8 * s : 2, '#7a5434');
  B(g, x - hx * 2 - w / 2, y - hy * 2 - h / 2, w, h, '#aab2c2'); R(g, x - hx * 2 - w / 2, y - hy * 2 - h / 2, w, 1, W); R(g, x - hx * 2 - w / 2, y - hy * 2 + h / 2 - 2, w, 2, '#6a7284');
}
piece('mjolnir', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 6, go = seg(t, 0, .13), hit = seg(t, .12, .6), back = seg(t, .62, .88), spin = p.still ? 0 : rnd(t * 26), i;
  if (hit > 0 && hit < 1) {      // 하늘에서 내리는 벼락
    al(g, (1 - hit) * (rnd(t * 30) % 3 ? 1 : .6)); R(g, tx - 5 * s, ty - 78, 10 * s, 84, p.c); al(g, 1 - hit * hit);
    bolt(g, tx - 6, ty - 80, tx, ty + 6, p.lean ? 5 : 8, 6 * s, 5, '#c8e8ff', 2 + rnd(t * 16), 1);
    if (!p.lean) bolt(g, tx + 3, ty - 44, tx + 16 * s, ty - 14, 3, 3, 2, '#c8e8ff', 5, 1);
    ringD(g, tx, ty + 11, (6 + 20 * hit) * s, (3 + 10 * hit) * s, 12, 2, W, hit * 3);
  }
  al(g, 1);
  if (go < 1) { for (i = 1; i < 4; i++) { al(g, .5 - i * .12); R(g, x + (tx - x) * max(0, go - i * .08) - 2, y - 6 + (ty - y + 6) * max(0, go - i * .08) - 2, 5, 5, p.c); } al(g, 1); hammer(g, x + (tx - x) * go, y - 6 + (ty - y + 6) * go, spin, s); }
  else if (back <= 0) hammer(g, tx, ty + 2, 0, s);
  else if (back < 1) { var bx = tx + (x - tx) * back, by = ty + (y - 6 - ty) * back - 18 * sin(back * PI); hammer(g, bx, by, spin, s); }
  else { al(g, 1 - seg(t, .88, p.dur)); spark(g, x, y - 8, rnd(6 * s), '#c8e8ff'); }
}, .3);
piece('mjhop', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .7), tx = x + p.tx, ty = y + p.ty, hx = x + (tx - x) * q, hy = y - 6 + (ty - y) * q - 10 * sin(q * PI);
  al(g, 1 - seg(t, p.dur * .5, p.dur)); bolt(g, x, y - 6, tx, ty - 6, 4, 4, 3, p.c, 4 + rnd(t * 20), 1);
  al(g, 1); if (q < 1) hammer(g, hx, hy, p.still ? 0 : rnd(t * 26), s * .8); else spark(g, tx, ty - 6, rnd(5 * s), W);
}, .5);
// ── 해병 ──
// 왕건. 돛배가 물결을 타고 밀려들어 물기둥이 솟고, 깃발 셋이 꽂힌다.
piece('wanggeon', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .28)), sx = x - p.dx * 28 * (1 - q), sy = y - p.dy * 28 * (1 - q) - 4 + sin(t * 8), d = p.dx < 0 ? -1 : 1, out = seg(t, .55, .95), sp = seg(t, .2, .72), fl = ease(seg(t, .28, .46)), i;
  al(g, .85 * (1 - seg(t, .5, 1.05))); ringD(g, x, y + 5, (8 + 24 * sp) * s, (4 + 12 * sp) * s, p.lean ? 10 : 20, 3, '#4a8ac8', t); ringD(g, x, y + 5, (4 + 19 * sp) * s, (2 + 9.5 * sp) * s, p.lean ? 6 : 12, 2, W, -t * 2);
  if (sp > 0 && sp < 1) for (i = -2; i <= 2; i++) { var h = (17 - abs(i) * 4) * s * sin(sp * PI); al(g, 1 - sp); R(g, x + i * 6 - 2, y + 5 - h, 4, h, i % 2 ? '#bfe8ff' : '#6ab0e6'); R(g, x + i * 6 - 1, y + 5 - h, 2, 2, W); }
  if (fl > 0) for (i = 0; i < 3; i++) { var a = i * T2 / 3 + .5, px = x + cos(a) * 16 * s, py = y + 4 + sin(a) * 8 * s; al(g, 1 - out); B(g, px, py - 13 * fl, 1, 13 * fl, '#3a2a1a'); B(g, px + 2, py - 13 * fl, 5, 3, p.c); }
  al(g, 1 - out);
  B(g, sx - 9 * s, sy + 1, 18 * s, 4 * s, '#7a5434'); R(g, sx - 9 * s, sy + 1, 18 * s, 1, '#a87a4a'); B(g, sx + d * 9 * s - (d < 0 ? 3 * s : 0), sy - 2, 3 * s, 4, '#7a5434');
  R(g, sx - 1, sy - 14 * s, 2, 15 * s, '#3a2a1a'); B(g, sx - 6 * s, sy - 13 * s, 12 * s, 8 * s, '#f0e0b0'); R(g, sx - 6 * s, sy - 10 * s, 12 * s, 1, '#c8b890'); R(g, sx - 6 * s, sy - 7 * s, 12 * s, 1, '#c8b890'); B(g, sx + (d < 0 ? -5 : 1), sy - 17 * s, 5, 2, p.c);
  R(g, sx + d * 10 * s - 2, sy + 4 * s, 5, 2, W); R(g, sx - d * 10 * s - 2, sy + 4 * s, 4, 2, W);
}, .42);
// 검은 수염. 수염의 연기가 둘레로 퍼지고(불씨가 깜빡인다), 이어 두 자루 총이 번갈아 불을 뿜는다.
piece('bbsmoke', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 6 : 11, q = ease(seg(t, 0, .5)), out = seg(t, .75, p.dur), i;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + hs(i, 3) + t * .6, r = (6 + 31 * q * (.5 + .5 * hs(i + 2, 3))) * s, xx = x + cos(a) * r, yy = y - 6 + sin(a) * r * .55 - t * 5 * hs(i + 4, 3), z = (2.5 + 3.2 * q * (.6 + hs(i + 6, 3))) * s;
    al(g, .68 * (1 - out)); disc(g, xx, yy, z + 1, '#3a3640'); disc(g, xx - 1, yy - 1, z, i % 2 ? '#8a8478' : '#6a6660');
    if (i % 3 === 0 && (rnd(t * 14) + i) % 2) { al(g, 1 - out); R(g, xx, yy, 2, 2, '#ffb040'); R(g, xx, yy, 1, 1, W); }
  }
  for (i = -1; i <= 1; i += 2) if ((rnd(t * 16) + i) % 3) { al(g, 1 - out); spark(g, x + i * 4, y - 9 - ((t * 20) % 3), 1, '#ffb040'); }      // 수염에 꽂은 불심지
}, .45);
piece('bbguns', function (g, p, f, x, y, s, t) {
  for (var i = 0; i < 2; i++) {
    var d = i ? -1 : 1, on = seg(t, i * .1, i * .1 + .2), k = on > 0 && on < 1 ? 1 - on : 0, gx = x + d * (8 - 2 * k) * s, gy = y - 5 - 2 * k, mx = gx + d * 7 * s;
    al(g, 1 - seg(t, p.dur - .2, p.dur)); B(g, d < 0 ? gx - 7 * s : gx, gy - 1, 7 * s, 2 * s, '#4a4048'); B(g, gx - 1, gy + 1, 2, 3 * s, '#7a5434');
    if (k > 0) { al(g, k); R(g, d < 0 ? mx - 7 : mx, gy - 2, 7, 4, '#ffb040'); spark(g, mx + d * 4, gy, rnd(7 * s * (.5 + k * .5)), '#ffd080'); al(g, .7 * k); disc(g, mx + d * (7 + on * 9), gy - on * 7, 3 + on * 3, '#8a8478'); }
  }
}, .3);
// 나미. 사자 얼굴을 뱃머리에 단 배가 물길을 내며 지나가고, 지나간 자리에 금화가 튄다. 돛에는 아무 표식도 그리지 않는다.
function ship(g, x, y, s, d, c) {
  R(g, x - 1, y - 17 * s, 2, 17 * s, '#5a3a1a'); B(g, x - 7 * s, y - 16 * s, 14 * s, 10 * s, '#f4f0e8'); R(g, x - 7 * s, y - 12 * s, 14 * s, 1, '#c8c4b8'); R(g, x - 7 * s, y - 9 * s, 14 * s, 1, '#c8c4b8'); B(g, x + (d < 0 ? 1 : -5), y - 20 * s, 5, 2, c);
  B(g, x - 10 * s, y, 20 * s, 5 * s, '#a8703a'); R(g, x - 10 * s, y, 20 * s, 1, '#e0a860'); R(g, x - 8 * s, y + 5 * s, 16 * s, 1, '#5a3a1a');
  var hx = x + d * 11 * s, hy = y;
  ringD(g, hx, hy, 5 * s, 5 * s, 8, 4, K, .4); ringD(g, hx, hy, 5 * s, 5 * s, 8, 2, '#f08a2a', .4); disc(g, hx, hy, 4 * s, K); disc(g, hx, hy, 3.2 * s, '#ffd84a'); R(g, hx - 2, hy - 1, 1, 1, K); R(g, hx + 1, hy - 1, 1, 1, K); R(g, hx - 1, hy + 1, 2, 1, '#c8502a');
}
piece('sunny', function (g, p, f, x, y, s, t) {
  var q = seg(t, .02, .6), l = -10 + (p.len + 14) * (q * q * .4 + q * .6), lw = max(0, l), sx = x + p.dx * l, sy = y - 6 + p.dy * l + sin(t * 14) * 1.2, d = p.dx < 0 ? -1 : 1, out = seg(t, .6, .78), hz = abs(p.dx) >= abs(p.dy), n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var k = i / n; al(g, .6 * (1 - seg(t, .6, p.dur))); R(g, x + p.dx * lw * k - (hz ? 0 : 5), y + 3 + p.dy * lw * k, hz ? lw / n + 1 : 10, hz ? 4 : lw / n + 1, i % 2 ? '#4aa8d8' : '#8ad0f0'); if (i % 2) R(g, x + p.dx * lw * k + (hz ? 0 : 5 * sin(t * 9 + i)), y + 2 + p.dy * lw * k + (hz ? 5 * sin(t * 9 + i) : 0), 3, 1, W); }
  if (out < 1) { al(g, 1 - out); ship(g, sx, sy, s, d, p.c); R(g, sx + d * 13 * s - 2, sy + 5 * s, 6, 2, W); R(g, sx + d * 15 * s, sy + 3 * s, 2, 3, W); R(g, sx - d * 11 * s - 2, sy + 5 * s, 4, 2, W); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var k0 = (i + 1) / 7, tk = t - (.02 + .58 * k0) - .05; if (tk <= 0) continue;
    var cx0 = x + p.dx * p.len * k0 - p.dy * (i % 2 ? 6 : -6), cy0 = y + 2 + p.dy * p.len * k0 + p.dx * (i % 2 ? 5 : -5), up = 15 * sin(seg(tk, 0, .3) * PI) + 4 * sin(seg(tk, .3, .45) * PI);
    al(g, 1 - seg(tk, .5, .75)); B(g, cx0 - 1, cy0 - up - 2, 3, 3, GOLD); R(g, cx0 - 1, cy0 - up - 2, 1, 1, W);
  }
}, .4);
// ── 창병 ──
// 장비. 널다리 위에서 내지른 호통이 삐죽삐죽한 고리로 세 번 퍼진다.
piece('bridge', function (g, p, f, x, y, s, t) {
  var i; al(g, .9); R(g, x - 15, y + 1, 30, 9, K); for (i = 0; i < 6; i++) R(g, x - 14 + i * 4.8, y + 2, 4, 7, i % 2 ? '#8a6a3a' : '#a07a44'); R(g, x - 15, y + 1, 30, 1, '#c8a060');
  B(g, x - 16, y - 3, 2, 6, '#6a4a2a'); B(g, x + 14, y - 3, 2, 6, '#6a4a2a');
}, .5, 0);
piece('zhangfei', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 10 : 16, i, k;
  for (k = 0; k < 3; k++) {
    var q = seg(t, k * .09, k * .09 + .46); if (q <= 0 || q >= 1) continue;
    var r = (8 + 36 * ease(q)) * s; al(g, 1 - q * q);
    for (i = 0; i <= n; i++) { var a = i * T2 / n + k * .3, rr = r * (i % 2 ? 1 : .78), xx = x + cos(a) * rr, yy = y - 4 + sin(a) * rr * .58; if (i) ln(g, px, py, xx, yy, 2, k === 1 ? p.c : W); var px = xx, py = yy; }
  }
  var e = seg(t, 0, .3); if (e < 1) { al(g, 1 - e); for (i = 0; i < 8; i++) { var a2 = i * T2 / 8 + .2, r1 = 9 + e * 16; ln(g, x + cos(a2) * r1, y - 8 + sin(a2) * r1 * .6, x + cos(a2) * (r1 + 7), y - 8 + sin(a2) * (r1 + 7) * .6, 2, W); } }
}, .3);
// 항우. 눈 덮인 바위산을 머리 위로 뽑아 들었다가 내리꽂는다. 바위가 사방으로 튄다.
piece('xiangyu', function (g, p, f, x, y, s, t) {
  var up = ease(seg(t, 0, .22)), dn = seg(t, .24, .33), h = 24 * s * up * (1 - dn * dn), my = y - 12 - h, out = seg(t, .33, .46), e = seg(t, .33, .75), i, pass;
  if (out < 1) {
    al(g, 1 - out);
    for (i = 0; i < 4; i++) R(g, x - 11 * s + i * 7 * s, my, 3, 3 + hs(i, 4) * 5, '#5a3a22');
    for (pass = 0; pass < 2; pass++) for (i = 0; i < 7; i++) {
      var w = (4 + i * 4.6) * s, yy = my - (7 - i) * 3 * s;
      if (!pass) R(g, x - w / 2 - 1, yy - 1, w + 2, 3 * s + 2, K);
      else { R(g, x - w / 2, yy, w, Math.ceil(3 * s), i < 2 ? '#f4f4f8' : '#8a8478'); if (i >= 2) { R(g, x + w / 6, yy, w / 3, Math.ceil(3 * s), '#5a554c'); R(g, x - w / 2, yy, w / 5, Math.ceil(3 * s), '#a8a294'); } }
    }
  }
  if (e > 0) {
    var n = p.lean ? 5 : 9;
    for (i = 0; i < n; i++) { var a = i * T2 / n + .3, d = (8 + 28 * ease(e) * (.6 + .4 * hs(i, 6))) * s, hgt = (10 + 10 * hs(i + 2, 6)) * sin(e * PI), z = 3 + (i % 3); al(g, 1 - seg(t, .8, p.dur)); B(g, x + cos(a) * d - z / 2, y + 4 + sin(a) * d * .55 - hgt - z / 2, z, z, i % 2 ? '#8a8478' : '#a8a294'); }
    al(g, (1 - e) * .8); ringD(g, x, y + 5, (10 + 30 * e) * s, (5 + 15 * e) * s, p.lean ? 10 : 18, 3, '#c8b89a', 0);
  }
}, .26);
// 아킬레우스. 청동 창이 다섯 번 번갈아 꽂히고 둥근 방패가 번쩍인다.
piece('achilles', function (g, p, f, x, y, s, t) {
  var bx = x + p.bx, by = y + p.by - 5, L = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, ux = -p.bx / L, uy = -p.by / L, base = Math.atan2(uy, ux), k;
  for (k = 0; k < 5; k++) {
    var tk = t - k * .07; if (tk <= 0 || tk > .24) continue;
    var a = base + (k - 2) * .3 * (k % 2 ? 1 : -1), e = ease(seg(tk, 0, .06)), cx0 = cos(a), cy0 = sin(a), tipx = x - cx0 * 4 * (1 - e), tipy = y - 5 - cy0 * 4 * (1 - e), len = (k === 4 ? 30 : 24) * s;
    al(g, 1 - seg(tk, .12, .24)); lnO(g, tipx - cx0 * len, tipy - cy0 * len, tipx - cx0 * 5, tipy - cy0 * 5, 1, '#c8a070'); ln(g, tipx - cx0 * 6, tipy - cy0 * 6, tipx, tipy, 3, '#e2c058'); R(g, tipx - 1, tipy - 1, 2, 2, W);
    if (e >= 1) spark(g, tipx + cx0 * 2, tipy + cy0 * 2, rnd((k === 4 ? 8 : 4) * s * (1 - seg(tk, .06, .24))), k === 4 ? GOLD : W);
  }
  al(g, 1 - seg(t, .5, .8)); var sx = bx + uy * 7 + ux * 5, sy = by + 1 - ux * 4 + uy * 5; discO(g, sx, sy, 5 * s, '#a86a2a'); disc(g, sx, sy, 3.6 * s, '#e2c058'); disc(g, sx, sy, 2.2 * s, '#a86a2a'); R(g, sx - 1, sy - 1, 2, 2, W);
}, .3);
// ── 궁병 ──
// 주몽. 해를 등지고 큰 활을 당겼다 놓는다. 화살 하나가 금빛 꼬리를 끌며 줄 끝까지 꿰뚫는다.
piece('jumong', function (g, p, f, x, y, s, t) {
  var pull = t < .1 ? 7 * ease(seg(t, 0, .1)) : sin(t * 60) * 1.5 * (1 - seg(t, .1, .3)), q = seg(t, .1, .34), l = 8 + (p.len + 6) * q, ax = x + p.dx * l, ay = y - 6 + p.dy * l, out = seg(t, .34, p.dur), i;
  al(g, .4 * (1 - seg(t, .2, .5))); disc(g, x - p.dx * 3, y - 7, 10 * s, GOLD); al(g, .7 * (1 - seg(t, .2, .5))); ringD(g, x - p.dx * 3, y - 7, 12 * s, 12 * s, 12, 2, '#fff0a0', t * 2);
  al(g, 1 - seg(t, .5, .8)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s, pull, '#c8903a', W);
  if (t < .1) { al(g, 1); arrow(g, x + p.dx * (12 - pull), y - 6 + p.dy * (12 - pull), p.dx, p.dy, 14, GOLD, '#f0e0b0'); }
  else {
    al(g, (1 - out) * .9); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 3, p.c); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 1, W);
    if (q < 1) { al(g, 1); arrow(g, ax, ay, p.dx, p.dy, 16 * s, GOLD, '#f0e0b0'); spark(g, ax + p.dx * 3, ay + p.dy * 3, rnd(4 * s), W); }
    else { al(g, 1 - out); spark(g, ax, ay, rnd(8 * s * (1 - out)), GOLD); }
    for (i = 1; i <= 4; i++) { var k = i / 5; if (k < q) { var e = seg(t, .1 + .24 * k, .1 + .24 * k + .3); al(g, 1 - e); ringD(g, x + p.dx * (8 + (p.len + 6) * k), y - 6 + p.dy * (8 + (p.len + 6) * k), 2 + 5 * e, (3 + 8 * e) * s, 8, 2, i % 2 ? GOLD : W, 0); } }
  }
}, .36);
// 이시다 우류. 빛으로 된 활, 대상에 모이는 겨눔 표시, 굵은 빛 화살 한 줄.
piece('uryu', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 5, lock = ease(seg(t, 0, .13)), sh = seg(t, .12, .2), out = seg(t, .2, .5), fl = rnd(t * 30) % 2, i;
  al(g, 1 - seg(t, .45, .8)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s * 1.15, t < .12 ? 6 * lock : 0, fl ? p.c : '#d8f0ff', W);
  if (t < .34) for (i = 0; i < 4; i++) { var sx = i % 2 ? 1 : -1, sy = i < 2 ? 1 : -1, d = (16 - 9 * lock) * s; al(g, 1 - seg(t, .2, .34)); B(g, tx + sx * d - (sx > 0 ? 4 : 0), ty + sy * d * .8, 4, 1, p.c); B(g, tx + sx * d - (sx > 0 ? 1 : 0), ty + sy * d * .8 - (sy > 0 ? 3 : 0), 1, 4, p.c); }
  if (sh > 0 && out < 1) {
    var ex = x + p.dx * 12 + (tx - x - p.dx * 12) * sh, ey = y - 6 + p.dy * 12 + (ty - y + 6 - p.dy * 12) * sh, w = max(1, rnd(5 * s * (1 - out)));
    al(g, 1 - out); ln(g, x + p.dx * 12, y - 6 + p.dy * 12, ex, ey, w + 2, p.c); ln(g, x + p.dx * 12, y - 6 + p.dy * 12, ex, ey, w, W);
    if (sh >= 1) { spark(g, tx, ty, rnd(11 * s * (1 - out * .6)), p.c); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i * T2 / 6 + .5, r = 5 + 16 * out; R(g, tx + cos(a) * r - 1, ty + sin(a) * r * .7 - 1, 3, 2, i % 2 ? W : p.c); } }
  }
}, .28);
// 최무선. 화통(청동 대포)이 세 번 불을 뿜고, 떨어진 자리마다 둥근 불덩이와 연기 고리.
piece('cannon', function (g, p, f, x, y, s, t) {
  var d = p.dx < 0 ? -1 : 1, i, k = 0, sh = -1;
  for (i = 0; i < 3; i++) { var e = seg(t, .04 + i * .16, .04 + i * .16 + .14); if (e > 0 && e < 1) { k = 1 - e; sh = i; } }
  var cx0 = x - d * 2 * k, cy0 = y + 2;
  al(g, 1 - seg(t, p.dur - .3, p.dur));
  for (i = 0; i < 5; i++) R(g, cx0 + d * (i * 3 - 3) - 3, cy0 - 3 - i * 2.4 - 3, 6, 6, K);
  for (i = 0; i < 5; i++) R(g, cx0 + d * (i * 3 - 3) - 2, cy0 - 3 - i * 2.4 - 2, 4, 4, i === 4 || i === 1 ? '#e2c058' : '#b8904a');
  B(g, cx0 - 7, cy0 + 1, 14, 3, '#6a4a2a'); discO(g, cx0 - 4, cy0 + 5, 2.6, '#8a6a3a'); discO(g, cx0 + 4, cy0 + 5, 2.6, '#8a6a3a');
  if (k > 0) { var mx = cx0 + d * 12, my = cy0 - 15; al(g, k); disc(g, mx + d * 2, my - 1, 5 * s, '#ff8a3a'); spark(g, mx + d * 3, my - 2, rnd(8 * s * k), '#ffe45c'); al(g, .7 * k); disc(g, mx + d * (6 + (1 - k) * 8), my - 4 - (1 - k) * 8, 3 + (1 - k) * 4, '#8a8478'); }
}, .1);
piece('blast', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .14)), r = (5 + 11 * q) * s * (p.big ? 1.35 : 1), out = seg(t, .14, p.dur), n = p.lean ? 5 : 9, i;
  if (out < .6) { al(g, 1 - out / .6); disc(g, x, y - 4, r + 2, '#c8322c'); disc(g, x, y - 4, r, '#ff8a3a'); disc(g, x, y - 5, r * .62, '#ffd75e'); if (t < .1) disc(g, x, y - 5, r * .4, W); }
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + p.sd, d = r * (.7 + out * 1.1), xx = x + cos(a) * d, yy = y - 4 + sin(a) * d * .7 - out * 8;
    al(g, .8 * (1 - out)); disc(g, xx, yy, (2 + 2.5 * out) * s, i % 2 ? '#4a4048' : '#6a6660');
    if (i % 3 === 0 && out < .5) { al(g, 1 - out * 2); ln(g, x + cos(a) * r, y - 4 + sin(a) * r * .7, x + cos(a) * (r + 8 + out * 16), y - 4 + sin(a) * (r + 8 + out * 16) * .7, 1, '#ffe45c'); }
  }
}, .3);
// 링크. 활에서 난 화살이 꽂히면, 대상에 금빛 시계와 사슬이 걸린다 (멈춘 동안 그대로 남는다).
piece('link', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 5, pull = t < .08 ? 6 * ease(seg(t, 0, .08)) : 0, q = seg(t, .08, .18), ax = x + p.dx * 10 + (tx - x - p.dx * 10) * q, ay = y - 6 + p.dy * 10 + (ty - y + 6 - p.dy * 10) * q, out = seg(t, .18, .45);
  al(g, 1 - seg(t, .4, p.dur)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s, pull, '#8a6a3a', '#bfe8ff');
  if (t < .08) { al(g, 1); arrow(g, x + p.dx * (12 - pull), y - 6 + p.dy * (12 - pull), p.dx, p.dy, 13, p.c, '#f0e0b0'); }
  else if (out < 1) {
    al(g, (1 - out) * .9); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 2, p.c);
    if (q < 1) { al(g, 1); arrow(g, ax, ay, p.dx, p.dy, 13, p.c, '#f0e0b0'); } else { al(g, 1 - out); spark(g, tx, ty, rnd(9 * s * (1 - out * .5)), p.c); ringD(g, tx, ty, 4 + 12 * out, 4 + 12 * out, 12, 2, W, 0); }
  }
}, .32);
piece('lock', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .18)), r = 10, tick = min(t, .32) * 20, i, cy0 = y - 5;
  al(g, .9); ringD(g, x, cy0, r + 1, r + 1, 12, 4, K, 0);
  for (i = 0; i < 12 && i <= q * 12; i++) { var a = i * T2 / 12 - PI / 2; R(g, x + cos(a) * r - 1, cy0 + sin(a) * r - 1, i % 3 ? 2 : 3, i % 3 ? 2 : 3, i % 3 ? p.c : W); }
  ln(g, x, cy0, x + cos(tick - 1.57) * 7, cy0 + sin(tick - 1.57) * 7, 1, W); ln(g, x, cy0, x + cos(.6) * 4, cy0 + sin(.6) * 4, 2, p.c); R(g, x - 1, cy0 - 1, 2, 2, W);
  al(g, .85 * q); for (i = -4; i <= 4; i++) { if (!i) continue; R(g, x + i * 3 - 2, cy0 + i * 2.2 - 1, 3, 2, K); R(g, x - i * 3 - 2, cy0 + i * 2.2 - 1, 3, 2, K); R(g, x + i * 3 - 1, cy0 + i * 2.2 - 1, 2, 1, i % 2 ? p.c : '#b88a1a'); R(g, x - i * 3 - 1, cy0 + i * 2.2 - 1, 2, 1, i % 2 ? '#b88a1a' : p.c); }
}, .5);
// ── 승려 ──
// 주먹 하나 (사명대사의 주먹 · 루피의 늘어나는 팔). R = 뻗는 길이, arm = 팔을 그린다, big = 마지막 큰 주먹
var FIST = ['.0000000.', '050505050', '055555550', '055555550', '000000550', '055550550', '.0222220.', '.0000000.'];
piece('fist', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .08)), back = seg(t, .2, p.dur), l = p.R * q * (1 - back * .6), fx = x + p.dx * l, fy = y - 5 + p.dy * l, z = (p.big ? 2.3 : 1.6) * s, c = [K, 0, p.c2, 0, W, p.c];
  al(g, 1 - back);
  if (p.arm) { lnO(g, x + p.dx * 5, y - 5 + p.dy * 5, fx - p.dx * 5, fy - p.dy * 5, 3, p.c); if (p.hot) for (var i = 0; i < 3; i++) R(g, x + p.dx * l * (i + 1) / 4, y - 9 + p.dy * l * (i + 1) / 4 - ((t * 30 + i * 3) % 6), 2, 2, W); }
  stamp(g, FIST, c, fx, fy, z, p.dx < 0);
  if (q >= 1 && t < .3) { al(g, 1 - seg(t, .08, .3)); spark(g, fx + p.dx * 8 * s, fy + p.dy * 8 * s, rnd((p.big ? 10 : 6) * s), W); if (p.big) ringD(g, fx + p.dx * 8 * s, fy + p.dy * 8 * s, 6 + 14 * seg(t, .08, .3), 6 + 14 * seg(t, .08, .3), 10, 2, p.c, 0); }
}, .22);
// 사명대사. 염주가 돌며 둘레로 퍼진다.
piece('beads', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), r = (6 + 20 * q) * s, n = p.lean ? 9 : 16, i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + t * 2.4, xx = x + cos(a) * r, yy = y + 2 + sin(a) * r * .55, big = i === 0; R(g, xx - (big ? 4 : 3), yy - (big ? 3 : 2), big ? 7 : 5, big ? 6 : 4, K); R(g, xx - (big ? 3 : 2), yy - (big ? 4 : 3), big ? 5 : 3, big ? 8 : 6, K); R(g, xx - (big ? 3 : 2), yy - (big ? 3 : 2), big ? 5 : 3, big ? 6 : 4, big ? GOLD : p.c); R(g, xx - (big ? 2 : 1), yy - (big ? 2 : 2), 1, 1, W); }
}, .5);
// 나루토. 펑 하고 연기 넷이 터지고, 손바닥의 푸른 구슬이 커졌다가 회오리로 풀린다.
piece('poof', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .25)), out = seg(t, .25, p.dur), n = p.lean ? 2 : 4, i, j;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .8, xx = x + cos(a) * 21 * s, yy = y - 4 + sin(a) * 12 * s;
    for (j = 0; j < 5; j++) { var b = j * T2 / 5 + i, d = (2 + 4 * q) * s, z = (2 + 2 * q) * s * (1 - out * .5); al(g, .9 * (1 - out)); disc(g, xx + cos(b) * d, yy + sin(b) * d * .7 - out * 6, z + 1, '#8a8a98'); disc(g, xx + cos(b) * d - 1, yy + sin(b) * d * .7 - out * 6 - 1, z, j % 2 ? W : '#e8e8f0'); }
    al(g, 1 - out); R(g, xx + sin(t * 8 + i) * 7, yy - 12 + out * 16, 3, 2, '#5aa84a'); R(g, xx + sin(t * 8 + i) * 7 + 1, yy - 13 + out * 16, 2, 1, '#8ad06a');
  }
}, .35);
piece('rasen', function (g, p, f, x, y, s, t) {
  var T0 = p.T, grow = ease(seg(t, 0, T0)), ex = ease(seg(t, T0, T0 + .45)), r0 = (2 + 8 * grow) * s, cy0 = y - 8, n = p.lean ? 8 : 14, i, j;
  if (ex > 0 && ex < 1) for (j = 0; j < 3; j++) for (i = 0; i < n; i++) { var k = i / n, a = j * T2 / 3 + k * 3 + t * 16, r = (6 + 38 * ex * k) * s; al(g, (1 - ex * ex) * (.5 + .5 * k)); R(g, x + cos(a) * r - 2, y + 2 + sin(a) * r * .55 - 2, 4, 4, '#2a6ab0'); R(g, x + cos(a) * r - 1, y + 2 + sin(a) * r * .55 - 1, 3, 3, i % 3 ? p.c : W); }
  if (t < T0 + .2) {
    al(g, 1 - seg(t, T0, T0 + .2)); disc(g, x, cy0, r0 + 2, '#2a6ab0'); disc(g, x, cy0, r0, p.c); disc(g, x, cy0, r0 * .5, W);
    for (i = 0; i < 6; i++) { var a2 = i * T2 / 6 + t * 30; R(g, x + cos(a2) * r0 * .8 - 1, cy0 + sin(a2) * r0 * .8 - 1, 2, 2, W); }
    for (i = 0; i < 4; i++) { var a3 = i * T2 / 4 - t * 9, r3 = r0 + 3 + 8 * (1 - grow); R(g, x + cos(a3) * r3, cy0 + sin(a3) * r3, 3, 1, '#c8e8ff'); }
  }
}, .6);
// ── 신관 ──
// 장금. 머리 위에 김이 오르는 밥상이 차려지고, 아군마다 밥그릇이 하나씩 놓인다.
piece('soban', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), ty = y - 21 * s - 3 * q, i;
  B(g, x - 10 * s, ty + 3, 2, 5 * s, '#6a3a1e'); B(g, x + 10 * s - 2, ty + 3, 2, 5 * s, '#6a3a1e'); B(g, x - 12 * s, ty, 24 * s, 3, '#8a4a2a'); R(g, x - 12 * s, ty, 24 * s, 1, '#c87a4a');
  B(g, x - 10 * s, ty - 5, 6, 5, '#f4f0e8'); R(g, x - 10 * s + 1, ty - 7, 4, 2, W); R(g, x - 10 * s, ty - 8, 6, 1, K); R(g, x - 10 * s + 1, ty - 8, 4, 1, W);
  B(g, x - 2 * s, ty - 4, 6, 4, '#c8a050'); R(g, x - 2 * s + 1, ty - 4, 4, 1, '#a8502a');
  B(g, x + 6 * s, ty - 3, 4, 3, '#7ab85a'); B(g, x + 6 * s - 4, ty - 2, 3, 2, '#c8402a');
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var ph = (t * 1.2 + i * .25) % 1; al(g, .9 * (1 - ph)); R(g, x - 8 * s + i * 5 * s + sin(t * 6 + i) * 1.5, ty - 10 - ph * 10, 1, 3, W); }
}, .5);
piece('bowl', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), by = y - 22 - 2 * q, i;
  B(g, x - 4, by, 8, 4, '#f4f0e8'); B(g, x - 2, by + 4, 4, 1, '#c8c0b0'); R(g, x - 3, by - 2, 6, 2, W); R(g, x - 4, by - 3, 8, 1, K); R(g, x - 3, by - 3, 6, 1, W);
  for (i = 0; i < 2; i++) { var ph = (t * 1.4 + i * .5) % 1; al(g, .9 * (1 - ph)); R(g, x - 2 + i * 3 + sin(t * 7 + i) * 1.2, by - 6 - ph * 8, 1, 3, W); }
}, .5);
// 오리히메. 여섯 꽃잎 빛이 날아가 아군마다 길쭉한 호박빛 막을 씌우고, 빛이 거꾸로 흐른다.
piece('petal6', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), r = (3 + 18 * q) * s, i;
  for (i = 0; i < 6; i++) { var a = i * T2 / 6 + t * 2.2, xx = x + cos(a) * r, yy = y - 8 + sin(a) * r * .7; R(g, xx - 2, yy - 3, 5, 7, K); R(g, xx - 3, yy - 2, 7, 5, K); R(g, xx - 1, yy - 2, 3, 5, p.c); R(g, xx - 2, yy - 1, 5, 3, p.c); R(g, xx, yy, 1, 1, W); }
}, .45);
piece('oval', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), n = p.lean ? 8 : 16, h = 25 * s * q, w = 9 * s, i;
  al(g, .2); for (i = -3; i <= 3; i++) { var hh = h * Math.sqrt(1 - i * i / 12.5); R(g, x + i * w / 3.5 - 1.5, y + 5 - hh, 3, hh, p.c); }
  for (i = 0; i <= n; i++) { var a = PI + i * PI / n; al(g, (i + rnd(t * 12)) % 4 ? .95 : .5); R(g, x + cos(a) * w - 1, y + 5 + sin(a) * h - 1, 2, 2, i % 2 ? p.c : W); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var ph = (t * 1.1 + i * .25) % 1; al(g, 1 - ph); R(g, x - 6 + i * 4, y - 17 * s + ph * 18 * s, 1, 3, W); }
  al(g, 1); B(g, x - w - 1, y + 3, 3, 3, '#ffb040'); B(g, x + w - 2, y + 3, 3, 3, '#ffb040');
}, .5);
// 선덕여왕. 첨성대가 솟고 그 위로 일곱 별이 차례로 켜져 이어진다.
var DIPPER = [[-24, -3], [-17, -6], [-10, -4], [-4, 0], [-2, 7], [7, 8], [9, 1]];
piece('tower', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), WD = [8, 8, 9, 10, 11, 12, 13, 14, 14], bx = x - 15 * s, top = y + 6 - 27 * s * q, i;
  for (i = 0; i < 9; i++) { var w = WD[i] * s, yy = top + (i + 1) * 3 * s * q; R(g, bx - w / 2 - 1, yy - 1, w + 2, 3 * s * q + 2, K); }
  for (i = 0; i < 9; i++) { var w2 = WD[i] * s, yy2 = top + (i + 1) * 3 * s * q; R(g, bx - w2 / 2, yy2, w2, Math.ceil(3 * s * q), i % 2 ? '#d8d0b8' : '#c8c0a4'); R(g, bx - w2 / 2, yy2, 2, Math.ceil(3 * s * q), '#f0ead8'); }
  B(g, bx - 5 * s, top, 10 * s, 2, '#b8b098'); B(g, bx - 4 * s, top - 2 * s, 8 * s, 2, '#d8d0b8'); R(g, bx - 1.5 * s, top + 11 * s * q, 3 * s, 3 * s * q, K);
  for (i = 0; i < 7; i++) {
    var on = seg(t, .16 + i * .05, .24 + i * .05); if (on <= 0) continue;
    var sx = x + DIPPER[i][0] * s + 6, sy = y - 36 * s + DIPPER[i][1] * s, tw = (rnd(t * 10) + i) % 4 === 0;
    if (i && !p.lean) { al(g, .55 * on); var px = x + DIPPER[i - 1][0] * s + 6, py = y - 36 * s + DIPPER[i - 1][1] * s, j; for (j = 1; j < 4; j++) R(g, px + (sx - px) * j / 4, py + (sy - py) * j / 4, 1, 1, p.c); }
    al(g, on); R(g, sx - 2, sy - 2, 5, 5, K); spark(g, sx, sy, tw ? 3 : 2, p.c);
  }
}, .55);
// ── 법사 ──
// 을지문덕. 위쪽에 통나무 둑이 물을 가두고 있다가, 터지면 물마루가 둥근 자리를 위에서 아래로 쓸고 간다.
piece('ssdam', function (g, p, f, x, y, s, t) {
  var grow = ease(seg(t, 0, p.dur - .2)), brk = seg(t, p.dur - .1, p.dur), dy0 = y - 36, h = (4 + 9 * grow) * s, i;
  al(g, .9 * (1 - brk)); B(g, x - 22, dy0 - 4 - h, 44, h, '#3a88c8'); R(g, x - 22, dy0 - 4 - h, 44, 2, W); for (i = 0; i < 4; i++) R(g, x - 18 + i * 10 + sin(t * 8 + i) * 2, dy0 - h, 5, 1, '#8ad0f0');
  for (i = -3; i <= 3; i++) { al(g, 1 - brk); B(g, x + i * 7 - 2 + i * brk * 5, dy0 - 9 * s + brk * 8 * abs(i % 2), 4, 12 * s, i % 2 ? '#7a5434' : '#8a6444'); }
  al(g, 1 - brk); R(g, x - 24, dy0 - 3, 48, 1, '#e8d8b0');
  al(g, .5 * (1 - brk)); for (i = 0; i < 3; i++) R(g, x - 12 + i * 12, dy0 + 6 + ((t * 30 + i * 9) % 14), 2, 3, '#8ad0f0');      // 새는 물방울
}, .6);
piece('ssflood', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .5)), R0 = 42 * s, fy = y - 36 + (R0 + 38) * q, out = seg(t, .5, p.dur), n = p.lean ? 6 : 11, i, j;
  for (j = 0; j < (p.lean ? 3 : 5); j++) {      // 쓸고 간 자리의 물 (잔물결 줄)
    var by = fy - 9 - j * 11; if (by < y - 40 || by > y + R0 * .6) continue;
    var hw = R0 * Math.sqrt(max(0, 1 - Math.pow((by - y - 2) / (R0 * .62), 2))), m = Math.floor(hw / 5); if (m < 1) continue;
    for (i = -m; i < m; i++) { al(g, .55 * (1 - seg(t, .45, .95))); R(g, x + i * 5, by + ((i + j + rnd(t * 8)) % 2 ? 0 : 2), 5, 3, (i + j) % 2 ? '#4aa8d8' : '#6ac0e8'); if ((i + j * 3) % 5 === 0) R(g, x + i * 5, by + 1, 3, 1, W); }
  }
  if (out < 1) for (i = 0; i < n; i++) {      // 물마루
    var k = (i + .5) / n - .5, cx0 = x + k * R0 * 2, cy0 = fy - abs(k) * 14, hh = (13 - abs(k) * 8) * s * (.85 + .15 * sin(t * 18 + i));
    if (abs(cy0 - y - 2) > R0 * .62 + 6) continue;
    al(g, 1 - out); B(g, cx0 - 3, cy0 + 4 - hh, 7, hh, '#3a88c8'); R(g, cx0 - 3, cy0 + 4 - hh, 7, 3, W); R(g, cx0 - 2, cy0 + 7 - hh, 2, max(0, hh - 6), '#8ad0f0');
  }
  for (i = 0; i < 4; i++) { var ly = fy - 6 - i * 9; if (out < 1 && ly > y - 38) { al(g, 1 - out); B(g, x - 24 + i * 15 + sin(t * 7 + i) * 4, ly - 5 * abs(sin(t * 9 + i * 2)), 7, 3, '#7a5434'); } }
}, .4);
// 정약용. 거중기(두 기둥 · 들보 · 도르래)가 바위를 달아 올렸다가 놓는다.
piece('crane', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .25)), T0 = p.T, drop = seg(t, T0 - .12, T0), gone = seg(t, T0 + .05, p.dur), top = y - 46 * s, hang = top + 16 - 5 * seg(t, .25, T0 - .12), by = hang + (y - 4 - hang) * drop * drop, sw = sin(t * 5) * 1.4 * (1 - drop), i;
  al(g, q * (1 - gone));
  lnO(g, x - 14 * s, y + 5, x - 5 * s, top, 2, '#8a6a3a'); lnO(g, x + 14 * s, y + 5, x + 5 * s, top, 2, '#8a6a3a'); B(g, x - 8 * s, top - 2, 16 * s, 3, '#6a4a2a'); B(g, x - 11 * s, y - 14 * s, 22 * s, 2, '#7a5a30');
  discO(g, x - 3 * s, top + 5, 2.6, '#d8c8a0'); discO(g, x + 3 * s, top + 5, 2.6, '#d8c8a0'); R(g, x - 3 * s, top + 4, 1, 1, K); R(g, x + 3 * s, top + 4, 1, 1, K);
  if (drop <= 0) for (i = 0; i < 7; i++) R(g, x + sw * i / 7, top + 7 + (hang - 9 - top - 7) * i / 7, 1, 2, i % 2 ? '#e8d8b0' : '#a89868');
  else if (drop < 1) for (i = 0; i < 4; i++) R(g, x + (i % 2 ? 2 : -2), top + 8 + i * 5 + drop * 10, 1, 3, '#e8d8b0');
  if (drop < 1) { al(g, q); boulder(g, x + sw, by); R(g, x + sw - 4, by - 10, 9, 1, '#c8b890'); }
}, .7);
// 뉴턴. 둥근 테가 가운데로 빨려 들고, 가지에서 떨어진 큰 사과가 두 쪽으로 갈라진다.
piece('gravity', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 8 : 15, i, k;
  for (k = 0; k < 3; k++) { var ph = 1 - ((t * 1.3 + k / 3) % 1), r = (5 + 37 * ph) * s; al(g, (1 - ph) * .9 + .1); ringD(g, x, y + 5, r, r * .5, p.lean ? 10 : 20, 2, k % 2 ? W : p.c, k); }
  for (i = 0; i < n; i++) { var ph2 = 1 - ((t * 1.1 + hs(i, 5)) % 1), a = hs(i + 3, 5) * T2 + (1 - ph2) * 2.5, r2 = 40 * s * ph2, xx = x + cos(a) * r2, yy = y + 2 + sin(a) * r2 * .5 - (1 - ph2) * 5; al(g, 1 - ph2 * .6); R(g, xx - 1, yy - 1, 3, 3, K); R(g, xx, yy, 2, 2, i % 2 ? p.c : W); R(g, x + cos(a - .16) * (r2 + 4), y + 2 + sin(a - .16) * (r2 + 4) * .5, 1, 1, p.c); }
}, .5);
function apple(g, x, y, z) {
  R(g, x - 5 * z - 1, y - 8 * z - 1, 10 * z + 2, 7 * z + 2, K); R(g, x - 4 * z - 1, y - 9 * z - 1, 8 * z + 2, 9 * z + 2, K);
  R(g, x - 5 * z, y - 8 * z, 10 * z, 7 * z, '#c8302e'); R(g, x - 4 * z, y - 9 * z, 8 * z, 9 * z, '#c8302e'); R(g, x + 2 * z, y - 7 * z, 3 * z, 6 * z, '#9a1e22'); R(g, x - 4 * z, y - 8 * z, 2 * z, 3 * z, '#ff9a8a'); R(g, x - 3 * z, y - 7 * z, 1 * z, 1 * z, W);
  B(g, x - .5 * z, y - 12 * z, 1.5 * z, 3 * z, '#5a3a2a'); B(g, x + 1 * z, y - 12 * z, 3 * z, 2 * z, '#5a9a4a');
}
piece('apple', function (g, p, f, x, y, s, t) {
  var T0 = p.T, q = seg(t, .12, T0), fall = q * q, z = s * 1.25, ay = y + 4 - 78 * (1 - fall), hit = seg(t, T0, T0 + .4), i;
  if (t < T0 * .75) { al(g, 1 - seg(t, T0 * .45, T0 * .75)); B(g, x - 16, y - 88, 30, 2, '#6a4a2a'); for (i = 0; i < 5; i++) B(g, x - 16 + i * 6, y - 93 + (i % 2) * 7, 6, 3, i % 2 ? '#5a9a4a' : '#7ab85a'); }
  if (hit <= 0) { for (i = 1; i < 4; i++) { al(g, (.5 - i * .12) * q); R(g, x - 4 + i * 2, ay - 13 * z - i * 8 * fall, 1, 6, W); } al(g, 1); apple(g, x, ay + (q <= 0 ? sin(t * 30) * .6 : 0), z); }
  else {
    for (i = -1; i <= 1; i += 2) { var hx = x + i * (2 + 13 * ease(hit)) * z, hy = y + 2 - 12 * sin(hit * PI) * z; al(g, 1 - hit * hit); B(g, hx - 3 * z, hy - 8 * z, 5 * z, 8 * z, '#c8302e'); R(g, i < 0 ? hx : hx - 3 * z, hy - 7 * z, 2 * z, 6 * z, '#fff0c0'); R(g, i < 0 ? hx : hx - 2 * z, hy - 4 * z, 1, 2, '#5a3a2a'); }
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8 + .3, d = (6 + 22 * hit) * s; al(g, 1 - hit); R(g, x + cos(a) * d, y + 2 + sin(a) * d * .5 - 8 * sin(hit * PI), 2, 2, i % 2 ? '#ff9a8a' : '#fff0c0'); }
  }
}, .55);
// 요다. 둘레의 돌이 떠올랐다가 한꺼번에 밖으로 날아간다.
piece('force', function (g, p, f, x, y, s, t) {
  var lift = ease(seg(t, 0, .26)), fly = ease(seg(t, .28, .62)), out = seg(t, .6, p.dur), n = p.lean ? 4 : 8, i, k;
  for (k = 0; k < 2; k++) { var q = seg(t, .26 + k * .1, .7 + k * .1); if (q > 0 && q < 1) { al(g, (1 - q) * .9); ringD(g, x, y + 4, (8 + 34 * q) * s, (4 + 17 * q) * s, p.lean ? 12 : 22, 2, k ? W : p.c, k); } }
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .4, r = (15 + 4 * hs(i, 8) + 26 * fly) * s, hgt = (9 + 7 * hs(i + 3, 8)) * lift * (1 - fly * .7) + (fly > 0 ? 0 : sin(t * 22 + i) * .8), xx = x + cos(a) * r, yy = y + 4 + sin(a) * r * .55, z = 3 + (i % 3);
    al(g, .3 * (1 - out)); R(g, xx - z / 2, yy, z, 2, K);
    al(g, 1 - out); B(g, xx - z / 2, yy - hgt - z, z, z, i % 2 ? '#8a8478' : '#a8a294'); R(g, xx - z / 2, yy - hgt - z, 1, 1, W);
    if (lift < 1) R(g, xx, yy - hgt + 1, 1, 2, p.c);
  }
  al(g, (1 - seg(t, .1, .45))); for (i = 0; i < 5; i++) R(g, x - 8 + i * 4, y - 20 - 3 * sin(t * 12 + i), 2, 1, p.c);
}, .4);
// ── 사교 ──
// 다스 베이더. 검은 손이 멀리서 목을 죄어 든다. 박자마다 한 번씩 꽉 쥔다.
var CLAW = ['.0.0.0.0.', '050505050', '050505050', '055555550', '055555550', '.0555550.', '..05550..', '...000...'];
piece('choke', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), sq = 0, i, b = p.bt || [];
  for (i = 0; i < b.length; i++) if (t >= b[i]) sq = max(sq, 1 - seg(t, b[i], b[i] + .3));
  var hy = y - 25 * s + 4 * sq - 3 * q, c = [K, 0, 0, 0, W, '#4a4458'], L = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, n = p.lean ? 5 : 9;
  for (i = 0; i < n; i++) { var k = ((t * 1.6 + i / n) % 1); al(g, .8 * q * (1 - abs(k - .5) * 1.6)); R(g, x + p.bx * (1 - k) - 1, y - 8 + p.by * (1 - k) + sin(k * 9 + t * 6) * 2 - 1, 3, 3, i % 2 ? p.c : '#2a2630'); }
  al(g, q); ringD(g, x, y - 9, (9 - 3 * sq) * s, (4 - 1.2 * sq) * s, p.lean ? 8 : 12, 3, K, t * 3); ringD(g, x, y - 9, (9 - 3 * sq) * s, (4 - 1.2 * sq) * s, p.lean ? 8 : 12, 2, sq > .5 ? W : p.c, t * 3);
  stampO(g, CLAW, c, x, hy, (1.6 + .2 * sq) * s); R(g, x - 5 * s, hy + 1, 10 * s, 1, p.c);
  if (sq > .6) { al(g, (sq - .6) / .4); spark(g, x - 9 * s, y - 12, 3, p.c); spark(g, x + 9 * s, y - 12, 3, p.c); }
}, .45);
// 게토 스구루. 눈과 이빨이 달린 검보라 저주령이 내리꽂히고, 흩어진 어둠이 검은 구슬로 뭉쳐 떠오른다.
piece('curse', function (g, p, f, x, y, s, t) {
  var dive = seg(t, 0, .15), d2 = dive * dive, hx = x - 34 * (1 - d2), hy = y - 6 - 64 * (1 - d2), sp = seg(t, .15, .55), orb = seg(t, .5, p.dur), r = 9 * s, i;
  if (sp < 1) {
    for (i = 4; i >= 1; i--) { var k = max(0, dive - i * .12), kx = x - 34 * (1 - k * k), ky = y - 6 - 64 * (1 - k * k); al(g, (1 - sp) * (1 - i * .15)); discO(g, kx, ky - sp * 4, r * (1 - i * .15), i % 2 ? '#3a2458' : '#4a2e6a'); }
    al(g, 1 - sp); discO(g, hx, hy, r + sp * 4, '#4a2e6a'); disc(g, hx - 1, hy - 1, r * .7, '#5a3a8a');
    B(g, hx - 6 * s, hy - 4 * s, 3, 3, W); R(g, hx - 6 * s + 1, hy - 4 * s + 1, 1, 1, '#c8303a'); B(g, hx + 3 * s, hy - 5 * s, 3, 3, W); R(g, hx + 3 * s + 1, hy - 5 * s + 1, 1, 1, '#c8303a'); B(g, hx - 1, hy - 7 * s, 2, 2, W);
    R(g, hx - 6 * s, hy + 2 * s, 12 * s, 3, K); for (i = 0; i < 5; i++) R(g, hx - 5 * s + i * 2.4 * s, hy + 2 * s + (i % 2), 1.5 * s, 2, W);
  }
  if (sp > 0 && orb < 1) { var n = p.lean ? 5 : 9; for (i = 0; i < n; i++) { var a = i * T2 / n + t * 3, d = (6 + 24 * sin(min(1, sp * 1.2) * PI * .5)) * s * (1 - seg(t, .5, .8)); al(g, .9); R(g, x + cos(a) * d - 2, y + 2 + sin(a) * d * .55 - 2 - orb * 14, 4, 4, i % 2 ? '#3a2458' : p.c); } }
  if (orb > 0) { al(g, 1 - seg(t, p.dur - .2, p.dur)); var oy = y - 8 - 16 * ease(orb); discO(g, x, oy, 4 * s, '#16101e'); R(g, x - 2, oy - 2, 2, 2, p.c); ringD(g, x, oy, 7 * s, 7 * s, 6, 1, p.c, -t * 5); }
}, .14);
// 웬즈데이. 꿰맨 자국이 있는 손이 기어가 붙잡고, 이어 독이 든 병이 떨어져 풀빛 방울이 끓는다.
var THING = ['.0.0.0..', '05050500', '05050550', '05555550', '05555550', '.055550.', '.022220.', '..0000..'];
var THING2 = ['0.0.0...', '05050500', '.5050550', '05555550', '05555550', '.055550.', '.022220.', '..0000..'];
piece('thing', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .62), tx = x + p.tx, ty = y + p.ty, hx = x + (tx - x) * q, hy = y + 3 + (ty - y) * q - (q < 1 ? abs(sin(t * 26)) * 2 : 5 * seg(t, p.dur * .62, p.dur * .8)), c = [K, 0, '#3a3440', 0, W, '#ece0d8'], i;
  for (i = 1; i < 4; i++) { var k = max(0, q - i * .1); al(g, .4 - i * .1); R(g, x + (tx - x) * k - 1, y + 6 + (ty - y) * k, 2, 1, K); }
  al(g, 1); stampO(g, !p.still && q < 1 && rnd(t * 22) % 2 ? THING2 : THING, c, hx, hy, 1.5 * s, tx < x);
}, .5);
piece('grip', function (g, p, f, x, y, s, t) {
  var c = [K, 0, '#3a3440', 0, W, '#ece0d8'], sq = p.still ? 0 : sin(t * 9) * .6, i;
  al(g, .9); for (i = 0; i < 8; i++) { var a = i * T2 / 8; R(g, x + cos(a) * 8 - 1, y - 3 + sin(a) * 3.5 - 1, 3, 2, K); R(g, x + cos(a) * 8, y - 3 + sin(a) * 3.5, 1, 1, '#ece0d8'); }
  stampO(g, THING, c, x, y - 9 + sq, 1.5 * s);
}, .5);
piece('vial', function (g, p, f, x, y, s, t) {
  var fall = seg(t, 0, .16), vy = y + 2 - 40 * (1 - fall * fall), br = seg(t, .16, p.dur), n = p.lean ? 4 : 8, i;
  if (fall < 1) { al(g, 1); B(g, x - 2, vy - 7, 5, 7, p.c); R(g, x - 2, vy - 7, 5, 2, '#d8f0c0'); B(g, x - 1, vy - 10, 3, 2, '#6a4a2a'); R(g, x - 1, vy - 4, 1, 2, W); }
  else for (i = 0; i < n; i++) { var ph = (br * 1.6 + hs(i, p.sd)) % 1, xx = x + (hs(i + 2, p.sd) - .5) * 20 * s, yy = y + 3 - ph * 16, z = 2 + (i % 3); al(g, (1 - br) * (1 - ph * .5)); R(g, xx - z / 2 - 1, yy - z / 2 - 1, z + 2, z + 2, '#3a5a2a'); R(g, xx - z / 2, yy - z / 2, z, z, i % 2 ? p.c : '#c8f08a'); R(g, xx - z / 2, yy - z / 2, 1, 1, W); }
}, .3);
// ── 묶인 적 위에 남는 표시 (wiHold) ──
// 키르아에게 맞아 찌릿한 적: 짧은 번개가 몸 둘레에서 튄다.
piece('zaphold', function (g, p, f, x, y, s, t) {
  var fl = rnd(t * 14), i;
  for (i = 0; i < (p.lean ? 2 : 3); i++) { var a = hs(i, fl) * T2, r = 8; bolt(g, x + cos(a) * r, y - 5 + sin(a) * r * .7, x + cos(a + 1) * (r + 4), y - 5 + sin(a + 1) * (r + 4) * .7, 3, 2.5, 2, p.c, fl + i, 1); }
  al(g, .7); ringD(g, x, y + 5, 10, 5, 8, 2, fl % 2 ? W : p.c, t * 4);
}, .5);
// 장비의 호통에 얼어붙은 적: 머리 위의 느낌표와 떨리는 줄.
piece('awe', function (g, p, f, x, y, s, t) {
  var sh = p.still ? 0 : sin(t * 40) * 1.2, by = y - 24;
  B(g, x - 1 + sh, by, 3, 6, W); B(g, x - 1 + sh, by + 8, 3, 2, W); R(g, x - 1 + sh, by, 3, 6, p.c); R(g, x - 1 + sh, by + 8, 3, 2, p.c);
  al(g, .8); R(g, x - 9 - sh, y - 10, 3, 1, W); R(g, x - 10 - sh, y - 6, 3, 1, W); R(g, x + 7 + sh, y - 10, 3, 1, W); R(g, x + 8 + sh, y - 6, 3, 1, W);
}, .5);
// ── 위인마다 ── (조각이 모으기 · 치기 · 여운을 그리고, 여기서는 화면의 흔들림 · 빛 · 소리를 그 박자에 맞춘다)
var V = {
  gyebaek: { cast: function (c, gr) { rise(c, '#c8503a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'gyebaek', c.ux, c.uy, gr, 1.0, { c: gr ? '#e8603a' : '#c8503a' }); c.at(0.14, function () { c.fx('arc', { x: c.ux, y: c.uy, r: 18, a0: 0, sw: 6.28, w: 4, c: '#c8503a', c2: WHITE, dur: 0.4 }); impact(c, c.ux, c.uy, '#c8503a', '#c8a050', 34, 'whirl', gr); }); } },
  liubei: { cast: function (c, gr) { rise(c, '#7ad08a', gr); put(c, 'liubei', c.ux, c.uy, gr, 1.8, { c: gr ? '#4ab06a' : '#3a8a4a' }); }, beat: function (c, i, l, gr) { allyGlow(c, '#7ad08a', '#f0d070', 'heal', gr); } },
  caesar: { cast: function (c, gr) { rise(c, '#c8202a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'caesar', c.ux, c.uy, gr, 1.1, { len: LEN(c), c: gr ? '#e0342c' : '#c8202a' }); c.ghost(-c.dx, -c.dy, '#c8202a', 0.3, 0.5); lineHit(c, '#e8c060', '#c8202a', 'charge', gr); } },
  tanjiro: { cast: function (c, gr) { rise(c, gr ? '#ff8a3a' : '#4aa8e8', gr); c.pose('back', 0.16, 3); }, beat: function (c, i, l, gr) { var A = gr ? '#ff8a3a' : '#4aa8e8'; c.lunge(c.dx, c.dy); put(c, 'tanjiro', c.cx, c.cy, gr, l ? 0.7 : 0.5, { a: c.ang - 1.7 + i * 2.1, last: l, hot: gr, c: A, c2: gr ? '#ffe45c' : '#bfe8ff' }); c.spray(c.cx, c.cy, [A, WHITE], 4, c.ang, 0.8, { spd: 40, life: 0.3 }); c.light(c.cx, c.cy, 26, A, 0.6, 0.2).shake(0.18).boom(i ? 'slash' : 'water'); if (l) impact(c, c.cx, c.cy, A, WHITE, 26, 'slash', gr); } },
  jonsnow: { cast: function (c, gr) { rise(c, '#c8e8ff', gr); }, beat: function (c, i, l, gr) { if (!l) { put(c, 'jonsnow', c.ux, c.uy, gr, 1.1); c.burst(c.ux, c.uy - 0.4, ['#e8f4ff', WHITE, '#9ac8e8'], 10, { spd: 50, life: 0.6 }); c.light(c.ux, c.uy, 30, '#c8e8ff', 0.6, 0.3).boom('frost'); } else { c.hits(function (x, y, k) { c.fx('spike', { x: x, y: y, h: gr ? 19 : 15, w: 6, lean: k % 2 ? 2 : -2, c: [WHITE, '#bfe8ff', '#5a8ab8'], dur: 1.0, d: k * 0.03 }); }, 6); c.fx('stain', { x: c.ux, y: c.uy, r: 30, c: '#c8e0f0', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8e8ff', '#5a7aa8', 40, 'frost', gr); } } },
  gwakjaeu: { cast: function (c, gr) { rise(c, '#e8303a', gr); }, beat: function (c, i, l, gr) { put(c, 'gwakjaeu', c.ux, c.uy, gr, 0.95, { c: gr ? '#ff4a3a' : '#e0303a' }); for (var k = 0; k < 3; k++) c.ghost((k - 1) * 0.7, (k % 2) * 0.3, '#e8303a', 0.5, 0.4); c.at(0.12, function () { impact(c, c.ux, c.uy, '#e8303a', '#f0e0a0', 28, 'slash', gr); }); } },
  lubu: { cast: function (c, gr) { rise(c, '#e85a2a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'lubu', c.ux, c.uy, gr, 1.0, { len: LEN(c), c: gr ? '#ff5a2a' : '#c8402a' }); c.ghost(-c.dx, -c.dy, '#e85a2a', 0.3, 0.5); lineHit(c, '#e85a2a', GOLD, 'charge', gr); } },
  hannibal: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { put(c, 'hannibal', c.ux, c.uy, gr, 1.0, toward(c, { c: gr ? '#fff6a0' : '#8fd0ff' })); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#8fd0ff', dur: 1.2 }); impact(c, c.cx, c.cy, '#8fd0ff', '#3a6ad0', 30, 'quakeHit', gr); } },
  gangkamchan: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); c.fx('star', { x: c.ux, y: c.uy - 1.6, s: gr ? 3 : 2, c: GOLD, dur: 1.0 }); put(c, 'gkdam', c.ux, c.uy, gr, 0.8); },
    beat: function (c, i, l, gr) { put(c, 'gkflood', c.ux, c.uy, gr, l ? 1.1 : 0.55, { len: LEN(c), big: l ? 1 : 0 }); if (!l) { c.each(function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 2, -1.57, 0.6, { spd: 30, grav: 60, life: 0.4 }); }, 8); c.light(c.cx, c.cy, 30, '#4aa8d8', 0.6, 0.3).shake(0.16).boom('water'); } else lineHit(c, '#4aa8d8', GOLD, 'boom', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); } },
  daenerys: { cast: function (c, gr) { rise(c, '#ff6a2a', gr); put(c, 'dany', c.ux, c.uy, gr, 1.3, { len: LEN(c), c2: gr ? '#c8402a' : '#8a3040', x1: c.cx, y1: c.cy }); },
    beat: function (c, i, l, gr) { put(c, 'danyfire', c.ux, c.uy, gr, l ? 1.1 : 0.6, { len: LEN(c), big: l ? 1 : 0, x1: c.cx, y1: c.cy }); if (!l) { c.each(function (x, y) { c.burst(x, y - 0.2, ['#ff8a3a', '#ffd060'], 2, { spd: 24, up: 20, life: 0.35 }); }, 8); c.light(c.cx, c.cy, 30, '#ff6a2a', 0.6, 0.3).shake(0.16).boom('fireRoar'); } else lineHit(c, '#ff6a2a', '#ffd060', 'fireRoar', gr); } },
  peterpan: { cast: function (c, gr) { rise(c, '#fff6c0', gr); put(c, 'fairy', c.ux, c.uy, gr, 1.7, { c: gr ? '#ffe45c' : '#fff6a0' }); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { put(c, 'dust', x, y, gr, 1.3, { c: gr ? '#ffe45c' : '#fff6a0', d: k * 0.05 }); c.burst(x, y - 0.4, ['#fff6c0', '#7ad08a', WHITE], 2, { up: 30, grav: -10, spd: 8, life: 0.6 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#fff6c0', c2: '#7ad08a', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#fff6c0', 0.7, 0.5).flash('#fff6c0', 0.06).wash('#fff6c0', gr ? 0.08 : 0.06, 0.7).boom('holy'); } },
  thor: { cast: function (c, gr) { rise(c, '#a8d8ff', gr); }, beat: function (c, i, l, gr) { put(c, 'mjolnir', c.ux, c.uy, gr, 1.05, toward(c, { c: gr ? '#ffe45c' : '#a8d8ff' })); c.at(0.13, function () { c.fx('crack', { x: c.cx, y: c.cy, r: 14, n: 5, c: '#a8d8ff', dur: 1.2 }); impact(c, c.cx, c.cy, '#a8d8ff', '#e2c058', 30, 'thunderBig', gr); }); },
    chain: function (c, a, b, n, gr) { put(c, 'mjhop', a[0], a[1], gr, 0.24, { tx: (b[0] - a[0]) * 16, ty: (b[1] - a[1]) * 16, x1: b[0], y1: b[1], c: '#c8e8ff', d: 0.16 + (n || 0) * 0.08 }); } },
  wanggeon: { cast: function (c, gr) { rise(c, '#4a8ac8', gr); }, beat: function (c, i, l, gr) { put(c, 'wanggeon', c.cx, c.cy, gr, 1.4, { c: gr ? '#ffd84a' : '#e2b848' }); c.at(0.22, function () { c.spray(c.cx, c.cy, ['#bfe8ff', WHITE], 8, -1.57, 1.2, { spd: 40, grav: 60, life: 0.5 }); impact(c, c.cx, c.cy, '#4a8ac8', '#e2b848', 30, 'water', gr); }); } },
  blackbeard: { cast: function (c, gr) { rise(c, '#8a8478', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'bbsmoke', c.ux, c.uy, gr, 1.4); c.light(c.ux, c.uy, 24, '#ffb040', 0.4, 0.3).boom('dark'); } else { put(c, 'bbguns', c.ux, c.uy, gr, 0.6); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(c.ux, c.uy, x, y, '#ffd080', { dur: 0.12, w: 1 }); c.burst(x, y - 0.2, ['#ffb040', WHITE], 3, { spd: 30, life: 0.25 }); }); }, 8); impact(c, c.ux, c.uy, '#ffb040', '#5a1e1e', 26, 'boom', gr); } } },
  zhenghe: { cast: function (c, gr) { rise(c, '#e2b848', gr); }, beat: function (c, i, l, gr) { put(c, 'sunny', c.ux, c.uy, gr, 1.35, { len: LEN(c), c: '#c8302e', x1: c.cx, y1: c.cy }); lineHit(c, '#4aa8d8', '#e2b848', 'water', gr); } },
  zhangfei: { cast: function (c, gr) { rise(c, '#e8e2d0', gr); c.pose('sink', 0.25, 3); put(c, 'bridge', c.ux, c.uy, gr, 1.4); }, beat: function (c, i, l, gr) { put(c, 'zhangfei', c.ux, c.uy, gr, 0.95, { c: gr ? '#ffd870' : '#e8e2d0' }); c.fx('shock', { x: c.ux, y: c.uy, r: 46, c: '#e8e2d0', c2: '#5a5a66', w: 2, dur: 0.5 }); c.shake(0.3).flash('#ffffff', 0.06).boom('shout'); c.light(c.ux, c.uy, 32, '#e8e2d0', 0.6, 0.4); } },
  xiangyu: { cast: function (c, gr) { rise(c, '#a8302a', gr); c.pose('hop', 0.35, 6); }, beat: function (c, i, l, gr) { put(c, 'xiangyu', c.ux, c.uy, gr, 1.2); c.at(0.32, function () { c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#c8502a', dur: 1.4 }); c.fx('stain', { x: c.ux, y: c.uy, r: 26, c: '#3a2a2a', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8502a', '#26242c', 44, 'quakeHit', gr); }); } },
  achilles: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.2, 3); }, beat: function (c, i, l, gr) { put(c, 'achilles', c.cx, c.cy, gr, 0.9, { bx: (c.ux - c.cx) * 16, by: (c.uy - c.cy) * 16, x1: c.ux, y1: c.uy }); for (var k = 0; k < 5; k++) c.at(k * 0.07, function () { c.lunge(c.dx, c.dy); c.burst(c.cx, c.cy - 0.2, ['#e2c058', WHITE], 2, { spd: 30, life: 0.2 }); }); c.at(0.3, function () { impact(c, c.cx, c.cy, '#e2c058', '#b8282e', 26, 'slash', gr); }); } },
  jumong: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { put(c, 'jumong', c.ux, c.uy, gr, 0.95, { len: LEN(c), c: gr ? '#ffb03a' : '#f0d070', x1: c.cx, y1: c.cy }); lineHit(c, '#f0d070', '#a8302a', 'arrow', gr); } },
  williamtell: { cast: function (c, gr) { rise(c, '#8ac8ff', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { put(c, 'uryu', c.ux, c.uy, gr, 0.9, toward(c, { c: gr ? '#c8b8ff' : '#8ac8ff' })); c.at(0.16, function () { impact(c, c.cx, c.cy, '#8ac8ff', '#3a6ad0', 24, 'arrow', gr); c.burst(c.cx, c.cy - 0.6, ['#8ac8ff', WHITE], 6, { spd: 40, life: 0.4 }); }); } },
  choemuseon: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 24, sides: 0, c: '#ff8a3a', dur: e.dur + 0.6 }); put(c, 'cannon', c.ux + c.dx * 0.9, c.uy + c.dy * 0.9, gr, e.dur + 0.5); for (var k = 0; k < 6; k++) c.fx('orb', { x: c.ux + c.dx * 1.4, y: c.uy + c.dy * 1.4 - 0.6, x1: c.cx + c.rnd(1.6), y1: c.cy + c.rnd(1.6), h: 34, head: 'ember', s: 1, c: '#ff8a3a', dur: e.dur - 0.1 - (k % 3) * 0.16, d: 0.1 + (k % 3) * 0.16 }); },
    beat: function (c, i, l, gr) { var bx = c.cx + c.rnd(1.2), by = c.cy + c.rnd(1.2); put(c, 'blast', l ? c.cx : bx, l ? c.cy : by, gr, 0.75, { big: l ? 1 : 0 }); c.burst(bx, by, ['#ff8a3a', '#ffd060', WHITE], 8, { spd: 44, life: 0.35 }); c.light(c.cx, c.cy, 30, '#ff8a3a', 0.6, 0.25).boom('emberPop'); if (l) impact(c, c.cx, c.cy, '#ff8a3a', '#ffd060', 38, 'fireRoar', gr); } },
  link: { cast: function (c, gr) { rise(c, '#7ad0ff', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { put(c, 'link', c.ux, c.uy, gr, 0.75, toward(c, { c: gr ? '#ffe45c' : '#f0c84a' })); c.at(0.18, function () { impact(c, c.cx, c.cy, '#f0c84a', '#7ad0ff', 24, 'runeTick', gr); }); } },
  samyeong: { cast: function (c, gr) { rise(c, '#e8d8a0', gr); }, beat: function (c, i, l, gr) { var a = c.ang + i * 2.1 + 0.4; c.lunge(Math.cos(a), Math.sin(a)); put(c, 'fist', c.ux, c.uy, gr, 0.5, { dx: Math.cos(a), dy: Math.sin(a) * 0.7, R: 15, big: l ? 1 : 0, c: gr ? '#ffd870' : '#e8b888', c2: '#8a5a3a' }); c.burst(c.ux + Math.cos(a), c.uy + Math.sin(a) * 0.7 - 0.2, ['#e8d8a0', WHITE], 5, { spd: 40, life: 0.25 }); c.shake(0.16).boom('punch'); if (l) { put(c, 'beads', c.ux, c.uy, gr, 1.3, { c: gr ? '#e08a3a' : '#b87a3a' }); impact(c, c.ux, c.uy, '#e8d8a0', '#a8302a', 30, 'chant', gr); } } },
  luffy: { cast: function (c, gr) { rise(c, '#e8b888', gr); }, beat: function (c, i, l, gr) { var j = l ? 0 : (i % 2 ? 0.3 : -0.3), tx = (c.cx - c.ux) - c.dy * j, ty = (c.cy - c.uy) + c.dx * j, d = Math.sqrt(tx * tx + ty * ty) || 1; c.lunge(c.dx, c.dy); put(c, 'fist', c.ux, c.uy, gr, l ? 0.6 : 0.36, { dx: tx / d, dy: ty / d, R: Math.max(8, d * 16 - 8), arm: 1, big: l ? 1 : 0, hot: gr ? 1 : 0, c: gr ? '#ff8a6a' : '#e8b888', c2: gr ? '#c8402a' : '#a8703a', x1: c.cx, y1: c.cy }); c.burst(c.cx, c.cy - 0.2, [gr ? '#ff8a3a' : '#e8b888', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.14).boom('punch'); if (l) impact(c, c.cx, c.cy, gr ? '#ff8a3a' : '#c8282e', '#e8c050', 28, 'quakeHit', gr); } },
  naruto: { cast: function (c, gr) { rise(c, '#ffa040', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'poof', c.ux, c.uy, gr, 0.8); put(c, 'rasen', c.ux, c.uy, gr, 0.85, { T: 0.3, d: 0.6, c: gr ? '#ffb03a' : '#7ac8ff' }); c.burst(c.ux, c.uy - 0.3, ['#ffa040', WHITE], 10, { spd: 50, life: 0.4 }); c.boom('swoosh'); } else impact(c, c.ux, c.uy, '#7ac8ff', '#ffa040', 38, 'whirl', gr); } },
  janggeum: { cast: function (c, gr) { rise(c, '#f0c890', gr); put(c, 'soban', c.ux, c.uy, gr, 1.7); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { if (Math.abs(x - c.ux) + Math.abs(y - c.uy) > 0.3) put(c, 'bowl', x, y, gr, 1.4, { d: 0.1 + k * 0.05 }); c.burst(x, y - 0.4, ['#f0c890', '#e8dcc8', WHITE], 3, { up: 30, grav: -10, spd: 8, life: 0.6 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#f0c890', c2: '#e8dcc8', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#f0c890', 0.7, 0.5).flash('#f0c890', 0.06).wash('#f0c890', gr ? 0.08 : 0.06, 0.7).boom('heal'); } },
  hippocrates: { cast: function (c, gr) { rise(c, '#ffc060', gr); put(c, 'petal6', c.ux, c.uy, gr, 1.4, { c: gr ? '#ffe45c' : '#ffb040' }); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { put(c, 'oval', x, y, gr, 1.4, { c: gr ? '#ffe45c' : '#ffc060', d: 0.08 + k * 0.05 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#ffc060', c2: '#7ad08a', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#ffc060', 0.7, 0.5).flash('#ffc060', 0.06).wash('#ffc060', gr ? 0.08 : 0.06, 0.7).boom('heal'); } },
  seondeok: { cast: function (c, gr) { rise(c, '#c8b8ff', gr); put(c, 'tower', c.ux, c.uy, gr, 1.9, { c: gr ? '#ffe45c' : '#f0e8ff' }); }, beat: function (c, i, l, gr) { allyGlow(c, '#c8b8ff', '#e2b848', 'holy', gr); } },
  euljimundeok: { cast: function (c, gr) { rise(c, '#4a8ad8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#3a5a9a', dur: 0.9 }); }, beat: function (c, i, l, gr) { if (!i) { c.fx('sigil', { x: c.cx, y: c.cy, r: 30, sides: 0, c: '#4a8ad8', dur: 1.2 }); put(c, 'ssdam', c.cx, c.cy, gr, 1.05); c.boom('water'); } else { put(c, 'ssflood', c.cx, c.cy, gr, 1.2); c.spray(c.cx, c.cy, ['#bfe8ff', WHITE, '#4aa8e8'], 14, -1.57, 1.4, { spd: 50, grav: 70, life: 0.6 }); impact(c, c.cx, c.cy, '#4aa8e8', '#e2c058', 40, 'boom', gr); } } },
  jeongyakyong: { cast: function (c, gr) { rise(c, '#c8b890', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 16, sides: 4, c: '#c8b890', dur: e.dur + 0.2 }); put(c, 'crane', c.cx, c.cy, gr, e.dur + 0.4, { T: e.dur }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#c8b890', dur: 1.2 }); impact(c, c.cx, c.cy, '#c8b890', '#7a7468', 32, 'quakeHit', gr); } },
  newton: { cast: function (c, gr) { rise(c, '#a8c8ff', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'gravity', c.cx, c.cy, gr, 0.9, { c: gr ? '#c8b8ff' : '#a8c8ff' }); put(c, 'apple', c.cx, c.cy, gr, 1.25, { T: 0.8 }); c.light(c.cx, c.cy, 30, '#a8c8ff', 0.5, 0.4).boom('runeTick'); } else impact(c, c.cx, c.cy, '#c8302e', '#a8c8ff', 40, 'quakeHit', gr); } },
  yoda: { cast: function (c, gr) { rise(c, '#7aff7a', gr); }, beat: function (c, i, l, gr) { put(c, 'force', c.ux, c.uy, gr, 1.1, { c: gr ? '#c8ffa0' : '#7aff7a' }); c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 36 : 30, c: '#7aff7a', a: 0.35, dur: 1.0 }); c.at(0.28, function () { impact(c, c.ux, c.uy, '#7aff7a', '#c8e8ff', 36, 'whirl', gr); }); } },
  darthvader: { cast: function (c, gr) { rise(c, '#ff4a4a', gr); var b = c.S.beats || [0.2]; put(c, 'choke', c.cx, c.cy, gr, b[b.length - 1] + 0.6, { bx: (c.ux - c.cx) * 16, by: (c.uy - c.cy) * 16, bt: b, x1: c.ux, y1: c.uy, c: gr ? '#ff7a3a' : '#ff4a4a' }); }, beat: function (c, i, l, gr) { c.burst(c.cx, c.cy - 0.6, ['#ff4a4a', '#1a1820'], 4, { spd: 24, life: 0.3 }); c.ring(c.cx, c.cy - 0.5, 9, '#ff4a4a', { w: 1, dur: 0.3, inv: true }); c.light(c.cx, c.cy, 24, '#ff4a4a', 0.5, 0.3).boom('dark'); if (l) impact(c, c.cx, c.cy, '#ff4a4a', '#1a1820', 30, 'curse', gr); } },
  frankenstein: { cast: function (c, gr) { rise(c, '#a070d0', gr); }, beat: function (c, i, l, gr) { put(c, 'curse', c.cx, c.cy, gr, 1.3, { c: gr ? '#d050c0' : '#a070d0' }); c.at(0.15, function () { c.fx('stain', { x: c.cx, y: c.cy, r: 16, c: '#3a2a4a', dur: 1.4 }); impact(c, c.cx, c.cy, '#a070d0', '#3a2a4a', 30, 'curse', gr); }); } },
  wednesday: { cast: function (c, gr) { rise(c, '#9a7ac8', gr); }, beat: function (c, i, l, gr) { if (!i) c.hits(function (x, y, k) { put(c, 'thing', c.ux, c.uy, gr, 0.55, { tx: (x - c.ux) * 16, ty: (y - c.uy) * 16, x1: x, y1: y, d: k * 0.1 }); }, 4); else { c.hits(function (x, y, k) { put(c, 'vial', x, y, gr, 1.0, { c: gr ? '#c8f04a' : '#9ac870', d: k * 0.06 }); }, 4); impact(c, c.cx, c.cy, '#9a7ac8', '#9ac870', 26, 'curse', gr); } } }
};
for (var k in V) V0[k] = V[k];
DS.WI2_IDS.forEach(function (id) {
  var w = DS.WI[id]; if (!w) return;
  ['', '_x'].forEach(function (sfx) {
    var sid = 'w_' + id + sfx, S = DS.SKILLS[sid]; if (!S) return;
    var Hh = V0[S.vfx] || V0[H.fallback(S)], gr = !!sfx;
    var F = { cast: function (c) { con(c); Hh.cast(c, gr); }, beat: function (c, i, l) { Hh.beat(c, i, l, gr); } };
    if (Hh.mark) F.mark = function (c, e) { Hh.mark(c, e, gr); };
    if (Hh.chain) F.chain = function (c, a, b, n) { Hh.chain(c, a, b, n, gr); };
    if (gr) F.tier = 5;
    X.reg(sid, F);
  });
});
// ── 새 효과의 사건 → 연출 (그 사람이 방금 쓴 기술의 예산으로) ──
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
var HOLD = { link: ['lock', '#f0c84a', 0.18], hannibal: ['zaphold', '#8fd0ff', 0.3], zhangfei: ['awe', '#ffd870', 0.1], wednesday: ['grip', '#ece0d8', 0.4], yoda: [null, '#a8ffa8'] };      // 조각 · 빛깔 · 늦게 시작(초)
function wiEv(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiHold':      // 묶인 적 위의 표시는 묶은 사람에 따라 다르다 (시계와 사슬 · 찌릿한 번개 · 느낌표 · 붙잡은 손)
      c = ctxOf(V, e.by); p = pos(V, e.id); if (!c || !p) break;
      // 적을 따라가는 뿌리나 발목 고정쇠, 쇠손이 있으면 처음 맞은 칸에 올가미를 그리지 않는다.
      var knots = c.rootArt && c.staff && c.staff.knots || c.rotorArt && c.rotor && c.rotor.pins || c.viseArt && c.vise && c.vise.pins ||
        c.hemloomArt && c.hemloom && c.hemloom.pins || c.chimeArt && c.chime && c.chime.pins;
      if (knots && V.vu[e.id] && knots.some(function (k) {
        return k.id === e.id && k.until === V.vu[e.id].u._wHoldT;
      })) break;
      // 번개 덫이 실제로 그려질 때만 발밑의 공용 고리를 뺀다.
      if (c.fangArt && c.arc && c.arc.hold && c.arc.hold.id === e.id &&
          c.arc.hold.until === V.vu[e.id].u._wHoldT) break;
      var hk = HOLD[c.id.replace(/^w_|_x$/g, '')], hd = Math.min(5, e.dur || 1.5);
      if (hk && hk[0]) put(c, hk[0], p[0], p[1], /_x$/.test(c.id), hd, { c: hk[1], d: hk[2] || 0 }); else c.fx('wi_bind', { x: p[0], y: p[1], dur: hd, c: hk ? hk[1] : '#d8e8ff' });
      break;
    case 'wiSt': break;
    case 'wiStEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { c.fx('shock', { x: p[0], y: p[1], r: 20, c: '#7ad0ff', c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, ['#7ad0ff', WHITE], 8, { spd: 40, life: 0.35 }); } break;
    case 'wiMark':
      c = ctxOf(V, e.id); if (!c) break;
      // 반사석은 대상의 남은 시간과 이동을 따른다. 시전 위치에 둥근 막을 또 남기지 않는다.
      if (e.k === 'deflect' && c.shale && c.shale.guard && c.shale.guard === c.u._wDf) break;
      // 마르코의 깃은 날아오른 동료를 따라간다. 출발한 칸에 날개를 한 벌 더 두지 않는다.
      if (e.k === 'aloft' && c.flight && c.flight.aloft === e.ids) break;
      (e.ids || []).slice(0, 6).forEach(function (id) {
        var q = pos(V, id); if (!q) return;
        if (e.k === 'aloft') c.fx('wi_wing', { x: q[0], y: q[1], dur: Math.min(5, e.dur || 4), c: '#fff6c0' });
        else if (e.k === 'endure' || e.k === 'endured') c.ring(q[0], q[1], 10, GOLD, { w: 1, dur: 0.5 });
        else if (e.k === 'dodge') c.ghost(q[0] - c.ux + 0.4, q[1] - c.uy, '#e8303a', 0.3, 0.4);
        else if (e.k === 'deflect') c.fx('dome', { x: q[0], y: q[1], r: 18, c: '#7aff7a', a: 0.3, dur: Math.min(5, e.dur || 4) });
        else if (e.k === 'cover') c.line(c.ux, c.uy, q[0], q[1], '#e8d8a0', { dur: 0.5, w: 1 });
        else if (e.k === 'hoarse' || e.k === 'healcut' || e.k === 'busy' || e.k === 'sour') c.float(q[0], q[1] - 0.8, e.k === 'busy' ? '…' : '▼', '#9ab4d8', { life: 0.8 });
        else c.ring(q[0], q[1], 9, '#e8e2d0', { w: 1, dur: 0.4 });
      });
      break;
    case 'wiWall': c = ctxOf(V, e.id); if (c) c.fx('wi_boulder', { x: e.x, y: e.y, dur: Math.min(5.5, e.dur || 4), rope: 1, fx: (c.cx - e.x) * 16, fy: (c.cy - e.y) * 16 }); break;
    case 'wiRaise': c = ctxOf(V, e.id); if (c) { c.fx('zap', { x0: e.x, y0: e.y - 4, x1: e.x, y1: e.y, c: '#e8ffd0', w: 2, dur: 0.3 }); c.fx('column', { x: e.x, y: e.y, w: 8, h: 34, c: '#c8ff9a', a: 0.5, dur: 0.6 }); c.float(e.x, e.y - 0.9, '살아 있다!', '#c8ff9a', { life: 1.0 }); } break;
    case 'wiPop': c = ctxOf(V, e.by); if (c) c.burst(e.x, e.y - 0.2, ['#9ac870', '#5a8a4a'], 6, { spd: 30, life: 0.4 }); break;
    case 'wiCover': c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#e8d8a0', { dur: 0.2, w: 1 }); break;
    case 'wiDeflect':
      if (DS.shale && DS.shale.rebound(V, e)) break;
      c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#7aff7a', { dur: 0.2, w: 1 }); break;
    case 'wiGold': c = ctxOf(V, e.id); if (c) c.float(c.ux, c.uy - 1, '+' + e.v + ' 골드', GOLD, { life: 1.2 }); break;
    case 'wiStab': break;
  }
}
var fr0 = VP.frame, EARLY = { wiRaise: 1, wiGold: 1 };
// 그림만 얹는 사건은 frame 뒤에 훑는다: 한순간에 풀리는 기술은 사건이 'skill' 과 같은 틱에 와서, 앞에서 훑으면 아직 그 기술의 연출 맥락이 없어 그림이 빠졌다.
//   글을 띄우는 둘(wiRaise · wiGold)은 예전 그대로 앞에서 훑는다.
VP.frame = function (dt, evs) {
  var late = null, i, e, t, r;
  if (evs && evs.length) {
    for (i = 0; i < evs.length; i++) { e = evs[i]; t = e && e.t; if (!t || t.charCodeAt(0) !== 119 || t.charCodeAt(1) !== 105 || t.length < 3) continue; if (!EARLY[t]) (late || (late = [])).push(e); else if (this.skLast) { try { wiEv(this, e); } catch (x) { if (DS.DEBUG) throw x; } } }
  }
  r = fr0.apply(this, arguments);
  if (late && this.skLast) for (i = 0; i < late.length; i++) { try { wiEv(this, late[i]); } catch (x2) { if (DS.DEBUG) throw x2; } }
  return r;
};
})();
