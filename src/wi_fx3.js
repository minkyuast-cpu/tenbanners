// 전민 2.19 「위인」 셋째 묶음의 필살기 연출 (wi_fx.js 의 도구 · 기본 T4, 각성 T5). 그림 조각은 fillRect 픽셀로만.
//   위인마다 제 그림 조각이 하나둘 있다 (wi3_<이름>): 바위에서 뽑히는 칼, 열리는 성문, 내달리는 말, 아홉 꼬리 … 그림만 더한다. 피해 · 거리 · 박자 · 글은 건드리지 않는다.
//   조각은 제 시계 f 하나만 읽는다(멈춤 · 배속을 따른다). 각성하면 크기와 으뜸 빛깔만 바뀌고 조각 수는 그대로,
//   움직임 줄이기(c.calm)면 한 장면에 멈춰 보여 주고, 가볍게(c.lite)면 속 알갱이와 곁 조각을 줄인다.
//   새 효과의 사건(wiWish · wiDoom · wiDoomEnd · wiSummonAt)은 wi_fx2.js 처럼 화면의 frame 앞에서 한 번 훑어
//   그 사람이 방금 쓴 기술의 연출(예산 그대로)에 얹는다. 오래 남는 그림도 6초를 넘지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI3_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, allyGlow = H.allyGlow, oneHit = H.oneHit;
// ── 그림 도구 ──
//   p.up 각성(크기 1.3배 · 으뜸 빛깔만 바뀐다. 조각 수는 그대로) · p.still 움직임 줄이기(한 장면에 멈춘다) · p.lean 가볍게(속 알갱이를 줄인다)
var K = '#1b1626', W = '#fffff1', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { rect(g, x - 1, y - 1, w + 2, h + 2, K); rect(g, x, y, w, h, col); }      // 테를 두른 네모 (밝은 땅에서도 읽힌다)
function spark(g, x, y, r, col) { rect(g, x - r, y, r * 2 + 1, 1, col); rect(g, x, y - r, 1, r * 2 + 1, col); rect(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); rect(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function dots(g, x0, y0, x1, y1, n, w, col) { for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; rect(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
// 글자 그림: 숫자는 빛깔 차례 (c[0] 은 테). 같은 빛깔이 이어진 가로줄은 한 번에 그린다
function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2;
  for (var i = 0; i < rows.length; i++) { var row = rows[i]; for (var j = 0, k; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') rect(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + 0.5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) rect(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }
// 곧게 뻗는 띠: (x, y)에서 (dx, dy) 쪽으로 l 픽셀
function bar(g, x, y, dx, dy, l, w, col) {
  l = rnd(l); if (l < 1) return;
  if (!dy) rect(g, dx < 0 ? x - l : x, y - w / 2, l, w, col); else if (!dx) rect(g, x - w / 2, dy < 0 ? y - l : y, w, l, col);
  else for (var i = 0, n = Math.ceil(l / 3); i <= n; i++) rect(g, x + dx * l * i / n - w / 2, y + dy * l * i / n - w / 2, w, w, col);
}
// 조각 하나: 이름, 겹(0 땅 · 1 공중), 그리기(g, p, f, x, y, 크기), [들어옴, 나감, 멈춘 장면]
function piece(name, L, draw, o) {
  o = o || [0.08, 0.22, 0.5];
  X.kind('wi3_' + name, { L: L, draw: function (g, p, f, time, V, cx, cy) { g.globalAlpha = X.env(f, o[0], o[1]); draw(g, p, p.still ? o[2] : f, cx, cy, p.up ? 1.3 : 1); g.globalAlpha = 1; } });
}
function put(c, name, x, y, gr, dur, o) {
  o = o || {}; o.x = x; o.y = y; o.up = gr; o.still = c.calm; o.lean = c.lite; if (o.dx == null) { o.dx = c.dx; o.dy = c.dy; } o.bx = (c.ux - x) * 16; o.by = (c.uy - y) * 16; o.dur = dur || 0.9;
  return c.fx('wi3_' + name, o);
}
function lineLen(c) { return max(1, c.tiles.length) * 16; }
function to(c, o) { o = o || {}; o.tx = (c.cx - c.ux) * 16; o.ty = (c.cy - c.uy) * 16; o.x1 = c.cx; o.y1 = c.cy; return o; }      // 쓰는 이에서 겨눈 자리로 가는 조각
function far(c, o) { o = o || {}; o.len = lineLen(c); o.x1 = c.ux + c.dx * o.len / 16; o.y1 = c.uy + c.dy * o.len / 16; return o; }      // 줄을 따라가는 조각 (끝 칸이 화면에 있어도 그린다)
// 줄의 칸마다 튀는 빛. 모양 예산은 맞은 이의 고리 넷까지만 쓴다 (빛줄기는 그 사람의 조각이 맡는다)
function sweep(c, A, B2, snd, gr, fn) {
  c.each(function (x, y, i) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.4, d * 0.04), function () { c.burst(x, y - 0.2, [A, B2, WHITE], 3, { spd: 30, life: 0.3 }); if (fn) fn(x, y, i); }); }, 10);
  c.hits(function (x, y) { c.ring(x, y, 8, A, { w: 2, dur: 0.3 }); }, c.lite ? 2 : 4);
  c.light(c.cx, c.cy, 34, A, 0.7, 0.35).shake(gr ? 0.32 : 0.24).flash(A, 0.07).boom(snd || 'charge');
}
// 주먹과 손바닥 (여러 사람이 쓴다). SKIN 은 살빛 주먹의 빛깔 차례
var FIST = ['.0000000.', '050505050', '055555550', '055555550', '000000550', '055550550', '.0222220.', '.0000000.'];
var HAND = ['.0.0.0.', '0505050', '0505050', '0555550', '0555550', '.05550.', '..000..'], SKIN = [K, K, '#b88860', K, W, '#f0c8a0'];
// 둘레 r 칸 안의 내 편 (나도). fn(x, y, 차례)
function allies(c, r, fn, mx) {
  var V = c.V, u = c.u, id, w, n = 0; if (!u) return;
  for (id in V.vu) { w = V.vu[id]; if (n >= (mx || 6)) break; if (w.dying >= 0 || !w.u || w.u.dead || w.u.side !== u.side) continue; if (abs(w.u.x - u.x) + abs(w.u.y - u.y) > r || !V.onScreen(w.x, w.y)) continue; fn(w.x, w.y, n++); }
}
// 둘레의 내 편에게 내리는 빛 (보호막 · 북돋움). 기둥은 내 편에게만 선다
function bless(c, r, A, B2, snd, gr) {
  allies(c, r, function (x, y, i) { c.at(i * 0.04, function () { c.fx('column', { x: x, y: y, w: 5, h: 34, c: A, a: 0.45, dur: 0.6 }); c.burst(x, y - 0.4, [A, B2, WHITE], 3, { up: 30, grav: -10, spd: 8, life: 0.6 }); }); }, c.lite ? 3 : 6);
  c.fx('shock', { x: c.ux, y: c.uy, r: (r * 16 + 14) * (gr ? 1.2 : 1), c: A, c2: B2, w: 2, dur: 0.6 });
  c.light(c.ux, c.uy, 36, A, 0.7, 0.5).wash(A, gr ? 0.08 : 0.06, 0.7).boom(snd || 'holy');
}
// ── 보병 · 기병 · 비병 ──
// 큰 칼 한 자루 (가드가 (x, y)). up 이면 날이 위로, 아니면 아래로 L 픽셀
function blade(g, x, y, L, up, gd) {
  L = rnd(L); if (L > 0) { rect(g, x - 2, up ? y - L - 2 : y, 5, L + 2, K); rect(g, x - 1, up ? y - L : y, 3, L, '#dfe6f4'); rect(g, x, up ? y - L - 1 : y, 1, L + 1, W); }
  B(g, x - 4, y - 1, 9, 2, gd); B(g, x - 1, up ? y + 2 : y - 5, 2, 4, '#5a3a2a'); rect(g, x - 1, up ? y + 6 : y - 7, 3, 2, gd);
}
// 아서: 바위에서 칼이 뽑혀 올라오고, 치켜든 칼 둘레에 빛살이 돈다
piece('excal', 1, function (g, p, f, x, y, s) {
  var sx = x + p.dx * 11, sy = y + 3 + p.dy * 9, q = ease(u01(f / 0.2)), held = f > 0.22, gold = p.up ? '#fff0a8' : '#e2c058', i;
  if (held) {
    var hy = y - 20 - 6 * s, n = p.lean ? 4 : 8, r = (11 + 4 * sin(f * 10)) * s;
    for (i = 0; i < n; i++) { var a = i * T2 / n + f * 2.4; rect(g, x + cos(a) * r - 1, hy - 9 * s + sin(a) * r * 0.8 - 1, 2, 2, i % 2 ? gold : W); rect(g, x + cos(a) * r * 1.6, hy - 9 * s + sin(a) * r * 1.3, 1, 1, gold); }
    blade(g, x, hy, 17 * s, true, gold);
  } else blade(g, sx, sy - 5 - q * 13, min(17 * s, 2 + q * 13), false, gold);
  B(g, sx - 7, sy, 14, 5, '#8a8478'); rect(g, sx - 6, sy - 4, 12, 1, K); rect(g, sx - 6, sy - 3, 1, 3, K); rect(g, sx + 5, sy - 3, 1, 3, K); rect(g, sx - 5, sy - 3, 10, 4, '#8a8478');
  rect(g, sx - 4, sy - 3, 5, 1, '#b8b2a4'); rect(g, sx + 2, sy + 2, 4, 2, '#5a554c'); rect(g, sx - 6, sy + 3, 3, 1, '#5a554c');
  if (held) rect(g, sx - 1, sy - 3, 2, 2, K); else rect(g, sx - 3, sy - 4, 1, 1, W);
}, [0.04, 0.25, 0.5]);
// 아서: 칼 모양의 빛이 줄을 따라 뻗는다
piece('lightcut', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2.4)), l = p.len * q, w = max(1, rnd((f < 0.45 ? 6 : 6 * (1 - (f - 0.45) * 1.7)) * s)), gold = p.up ? '#fff0a8' : '#f6e6a0', tx = x + p.dx * l, ty = y - 5 + p.dy * l, i, z;
  bar(g, x, y - 5, p.dx, p.dy, l, w + 4, '#b8902c'); bar(g, x, y - 5, p.dx, p.dy, l, w + 2, gold); bar(g, x, y - 5, p.dx, p.dy, l, max(1, w - 2), W);
  for (i = 1; i <= 3; i++) { z = max(1, w + 3 - i * 3); rect(g, tx + p.dx * i * 3 - z / 2, ty + p.dy * i * 3 - z / 2, z, z, i > 2 ? W : gold); }
  for (i = 0; i < (p.lean ? 2 : 5); i++) { var u = hs(i, 4) * q, o = (i % 2 ? 1 : -1) * (6 + hs(i, 9) * 5) * s; if ((rnd(f * 14) + i) % 3) spark(g, x + p.dx * p.len * u - p.dy * o, y - 5 + p.dy * p.len * u + p.dx * o, 2, gold); }
  if (q >= 1 && f < 0.7) spark(g, tx + p.dx * 8, ty + p.dy * 8, rnd(5 * s), W);
}, [0.03, 0.3, 0.3]);
// 척준경: 뛰어드는 길이 그려지고, 성문이 칼빛에 갈라져 활짝 열린다
piece('gate', 1, function (g, p, f, x, y, s) {
  var gy = y - 28 - 6 * s, open = ease(u01((f - 0.12) / 0.3)), w = rnd(9 * s), h = rnd(15 * s), lw = max(2, rnd(w * (1 - open * 0.72))), red = p.up ? '#ff5a4a' : '#b8282e', i, t;
  if (f < 0.45) for (i = 0; i < 7; i++) { t = i / 6; if (t > u01(f * 5)) break; rect(g, x + p.bx * (1 - t) - 1, y - 6 + p.by * (1 - t) - sin(t * PI) * 22 - 1, 3, 3, i % 2 ? red : '#c8ccd6'); }
  B(g, x - w - 3, gy - 4, w * 2 + 6, 4, '#8a8478'); for (i = -1; i <= 1; i++) B(g, x + i * (w - 1) - 2, gy - 7, 4, 3, '#8a8478');
  B(g, x - w - 3, gy, 3, h, '#8a8478'); B(g, x + w, gy, 3, h, '#8a8478'); rect(g, x - w - 2, gy - 4, w * 2 + 4, 1, '#b8b2a4');
  rect(g, x - w, gy, w * 2, h, '#141018');
  B(g, x - w, gy, lw, h, f < 0.12 ? W : '#7a4a2c'); B(g, x + w - lw, gy, lw, h, f < 0.12 ? W : '#7a4a2c');
  if (lw > 4) for (i = 0; i < 3; i++) { rect(g, x - w + 1, gy + 2 + i * 5 * s, 2, 1, GOLD); rect(g, x + w - 3, gy + 2 + i * 5 * s, 2, 1, GOLD); }
  if (f > 0.06 && f < 0.5) for (i = -4; i <= 4; i++) rect(g, x + i * 3 * s - 1, gy + h / 2 - i * 2 * s - 1, 3, 3, abs(i) > 3 ? red : W);
  if (open >= 1 && f < 0.75) { spark(g, x, gy + h / 2, rnd(4 * s), W); rect(g, x - 2, gy + h - 3, 4, 3, red); }
}, [0.04, 0.25, 0.4]);
// 온달: 말이 줄을 따라 내달리고 발굽 자국과 먼지가 남는다
var HORSE = ['.........00..', '........0110.', '0......021110', '20000002110..', '.2111331110..', '.0111111110..', '..00....00...'];
piece('gallop', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.62), l = p.len * q, z = s > 1 ? 3 : 2, fl = p.dx < 0, d = fl ? -1 : 1, hx = x + p.dx * l, hy = y - 9 + p.dy * l, fr = q < 1 ? rnd(f * 18) % 2 : 0, c = [K, p.up ? '#f4ecd8' : '#b07a3c', '#4a2a14', '#b8282e', W], i, ly = hy + 3.5 * z, ha = hx - d * 4 * z, fa = hx + d * 2 * z;
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var t = i / 9; if (t > q) break; rect(g, x + p.dx * p.len * t - 1, y + 5 + p.dy * p.len * t + (i % 2) * 2, 2, 1, '#4a3a2a'); rect(g, x + p.dx * p.len * t + 2, y + 6 + p.dy * p.len * t - (i % 2) * 2, 2, 1, '#4a3a2a'); }
  if (q < 1) for (i = 1; i <= (p.lean ? 2 : 4); i++) { var b = 6 + i * 6 + (rnd(f * 20) + i) % 3; rect(g, hx - p.dx * b - 2, y + 3 - i * 2 + p.dy * (l - b), 5 - i, 4 - (i >> 1), i % 2 ? '#d8c8a0' : '#b8a884'); }
  if (fr) { B(g, ha - d * 4 - 1, ly, 2, z * 1.5, c[1]); B(g, ha - d * 1, ly, 2, z, c[1]); B(g, fa + d * 3, ly, 2, z * 1.5, c[1]); B(g, fa + d * 6, ly - 1, 2, z, c[1]); }
  else { B(g, ha + d * 1, ly, 2, z * 2.5, c[1]); B(g, ha + d * 4, ly, 2, z * 2, c[1]); B(g, fa - d * 2, ly, 2, z * 2.5, c[1]); B(g, fa + d * 1, ly, 2, z * 2, c[1]); }
  stamp(g, HORSE, c, hx, hy, z, fl);
  var ry = hy - 0.5 * z - 5; B(g, hx - d * z - 2, ry, 4, 5, '#3a5a8a'); B(g, hx - d * z - 2, ry - 4, 4, 3, '#e8c090'); rect(g, hx - d * z - 2, ry - 5, 4, 2, '#3a3a44'); rect(g, hx - d * z + d * 3, ry + 1, 2, 1, '#e8c090');
}, [0.04, 0.2, 0.4]);
// 켄파치: 몸 둘레로 노란 기운이 가시처럼 솟는다
piece('spikeaura', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 5 : 9, col = p.up ? '#fff6a0' : '#ffe45c', k = sin(u01(f * 1.3) * PI), i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + 0.3, h = max(2, rnd((12 + 12 * hs(i, rnd(f * 12))) * s * k)), xx = x + cos(a) * 11 * s, yy = y + 5 + sin(a) * 5 * s; rect(g, xx - 2, yy - h, 4, h, '#a8780c'); rect(g, xx - 1, yy - h - 2, 2, h, col); rect(g, xx, yy - h - 4, 1, 3, W); }
}, [0.05, 0.3, 0.45]);
// 켄파치: 이가 빠진 칼날의 칼바람이 커지며 줄을 가르고 땅에 칼자국이 남는다
piece('chip', 1, function (g, p, f, x, y, s) {
  var q = u01(f * 1.45), l = p.len * q, gr = (0.8 + q * 0.6) * s, col = p.up ? '#fff6a0' : '#ffe45c', i, t;
  for (i = 0; i < (p.lean ? 6 : 12); i++) { t = i / 12; if (t > q) break; rect(g, x + p.dx * p.len * t - 1 + (i % 2) * p.dy * 2, y + 5 + p.dy * p.len * t + (i % 2) * p.dx, 3, 2, i % 3 ? K : '#a8780c'); }
  if (f < 0.75) for (i = -6; i <= 6; i++) {
    if (i === -3 || i === 2 || i === 5) continue;
    var e = i / 6, d = l - e * e * 12 * gr, w = e * 17 * gr, xx = x + p.dx * d - p.dy * w, yy = y - 6 + p.dy * d + p.dx * w, z = abs(i) > 4 ? 3 : 5;
    rect(g, xx - z / 2 - 1, yy - z / 2 - 1, z + 2, z + 2, K); rect(g, xx - z / 2, yy - z / 2, z, z, col); rect(g, xx - p.dx * 2 - 1, yy - p.dy * 2 - 1, 2, 2, W);
  }
  if (q >= 1 && f < 0.8) spark(g, x + p.dx * l, y - 6 + p.dy * l, rnd(6 * s), W);
}, [0.04, 0.3, 0.4]);
// 뮬란: 불화살이 줄 위의 눈 덮인 산꼭대기에 닿고 눈덩이가 두 비탈로 미끄러진다
piece('peak', 1, function (g, p, f, x, y, s) {
  var py = y - 36 - 14 * s, k = u01((f - 0.16) / 0.6), i, w, yy, z = rnd(4 * s), t;
  for (i = 0; i < 6; i++) { w = rnd((4 + i * 5) * s); rect(g, x - w / 2 - 1, py + i * z - 1, w + 2, z + 2, K); }
  for (i = 0; i < 6; i++) { w = rnd((4 + i * 5) * s); yy = py + i * z; rect(g, x - w / 2, yy, w, z, i < 2 ? W : i < 4 ? '#8a96b0' : '#6a748c'); if (i >= 2) { rect(g, x - w / 2, yy, max(2, rnd(w * 0.25)), z, '#aab4c8'); if (k < 0.4) rect(g, x - 4 + (i % 2) * 5, yy, 4, z - 1, W); } }
  if (f < 0.16) { t = f / 0.16; dots(g, x + p.bx, y + p.by - 10, x + p.bx * (1 - t), y - 10 + p.by * (1 - t) + (py - y + 10) * t, 6, 2, '#ff8a3a'); rect(g, x + p.bx * (1 - t) - 1, y - 10 + p.by * (1 - t) + (py - y + 10) * t - 1, 3, 3, '#ffe45c'); }
  else if (f < 0.4) spark(g, x, py, rnd(6 * s), '#ff8a3a');
  if (k > 0 && k < 1) for (i = 0; i < (p.lean ? 4 : 8); i++) { var u = u01(k * 1.3 - (i >> 1) * 0.08), d = i % 2 ? 1 : -1; B(g, x + d * (2 + (i >> 1) * 2 + u * (7 + i)) * s - 2, py + 3 + (i >> 1) * 2 + u * 26 * s, 4, 3, i % 3 ? W : '#e0ecff'); }
}, [0.05, 0.25, 0.3]);
// 뮬란: 눈이 줄 위로 쏟아져 내려 밀려가고 눈 더미가 남는다
piece('avalanche', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 8 : 14, roll = 12 * ease(u01((f - 0.18) / 0.4)), set = u01((f - 0.55) / 0.45), i;
  for (i = 0; i < n; i++) {
    var u = (i + 0.5) / n, fall = 1 - ease(u01(f / 0.2 - hs(i, 7) * 0.35)), o = (hs(i, 5) - 0.5) * 8, l = p.len * u + roll, bx = x + p.dx * l - p.dy * o, by = y + 5 + p.dy * l + p.dx * o * 0.4 - fall * 36;
    var h = max(2, rnd((fall > 0.05 ? 6 + 5 * hs(i, 3) : 4 + 4 * hs(i, 3)) * s * (1 - set * 0.4) + (f < 0.55 ? 1.5 * sin(f * 30 + i) : 0))), w = rnd(10 + 4 * hs(i, 8));
    rect(g, bx - w / 2 - 1, by - h - 1, w + 2, h + 2, '#5a7aa8'); rect(g, bx - w / 2, by - h, w, h, i % 3 ? W : '#e0ecff'); rect(g, bx - w / 2 + 1, by - 2, w - 2, 2, '#c0d4f0');
  }
  if (f < 0.6) for (i = 0; i < (p.lean ? 3 : 7); i++) { var a = hs(i, rnd(f * 10)), b = hs(i, 2); rect(g, x + p.dx * p.len * b - p.dy * (a - 0.5) * 16, y - 4 - a * 22 + p.dy * p.len * b, 2, 2, W); }
}, [0.03, 0.4, 0.6]);
// 정평구: 새 모양의 비거가 날갯짓하며 지나가고, 지나간 칸마다 돌이 떨어진다
piece('bigeo', 1, function (g, p, f, x, y, s) {
  var L = p.len + 14, q = u01(f / 0.8), l = L * q - 8, fl = p.dx < 0 ? -1 : 1, hgt = 21 + 4 * s, gx = x + p.dx * l, gy = y - hgt + p.dy * l - sin(q * PI) * 4, wf = [0, 3, 5, 3][rnd(f * 18) % 4], n = min(7, rnd(p.len / 16)), i, A = g.globalAlpha;
  g.globalAlpha = A * 0.3; rect(g, gx - 8, y + 6 + p.dy * l, 16, 2, K); g.globalAlpha = A;
  for (i = 1; i <= n; i++) {
    if (p.lean && i % 2) continue;
    var sl = i * 16, f0 = 0.8 * (sl + 8) / L - 0.04, k = (f - f0) / 0.14; if (k < 0 || k > 1.8) continue;
    var sx = x + p.dx * sl, top = y - hgt + 4 + p.dy * sl, bot = y + 4 + p.dy * sl;
    if (k < 1) B(g, sx - 1, top + (bot - top) * k * k - 1, 3, 3, '#8a8478'); else { rect(g, sx - 4 - (k - 1) * 7, bot, 2, 2, '#c8b890'); rect(g, sx + 3 + (k - 1) * 7, bot, 2, 2, '#c8b890'); rect(g, sx - 1, bot - 2 - (k - 1) * 6, 2, 2, W); }
  }
  B(g, gx - 6, gy - 5 - wf, 14, 3 + (wf >> 1), '#c8bc98');      // 저쪽 날개
  B(g, gx - fl * 13 - 2, gy, 5, 2, '#e8dcc0'); B(g, gx - fl * 16 - 1, gy - 2, 2, 6, '#e8dcc0');      // 꼬리
  B(g, gx - 9, gy, 18, 5, '#a8784a'); rect(g, gx - 9, gy, 18, 1, '#c8986a'); rect(g, gx - 7, gy + 4, 14, 1, '#7a5434');
  B(g, gx + fl * 10 - 2, gy - 4, 4, 5, '#a8784a'); rect(g, gx + fl * 13 - (fl < 0 ? 2 : 0), gy - 2, 3, 2, K); rect(g, gx + fl * 13 - (fl < 0 ? 1 : 0), gy - 2, 2, 1, '#e2c058'); rect(g, gx + fl * 10, gy - 3, 1, 1, K);      // 새 머리와 부리
  B(g, gx - 2, gy - 5, 4, 5, '#3a5a7a'); B(g, gx - 2, gy - 8, 4, 3, '#e8c090');      // 탄 사람
  B(g, gx - 8, gy - 2 + wf, 16, 3 + (wf >> 1), p.up ? '#fff4d8' : '#e8dcc0'); rect(g, gx - 8, gy - 2 + wf, 16, 1, W); rect(g, gx - 3, gy - 1 + wf, 1, 2 + (wf >> 1), '#a89a78'); rect(g, gx + 3, gy - 1 + wf, 1, 2 + (wf >> 1), '#a89a78');      // 이쪽 날개와 살
  B(g, gx - 5, gy + 6, 3, 3, '#5a3a20'); B(g, gx + 3, gy + 6, 3, 3, '#5a3a20');
}, [0.05, 0.15, 0.45]);
// 선녀: 날개옷 두 자락이 몸을 감아 하늘로 오르고 머리 위에 빛 고리가 뜬다
piece('robe', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2)), n = p.lean ? 8 : 16, i, j, pink = p.up ? '#ffd0e0' : '#f0b8c8';
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    var t = i / n, a = f * 7 + j * PI + t * 5, r = (7 + t * 15) * s * q, xx = x + cos(a) * r, yy = y + 4 - t * 40 * s * q + sin(a) * r * 0.3, back = sin(a) < 0;
    rect(g, xx - 2, yy - 1, 4, 3, back ? (j ? '#7aa8c8' : '#c88a9a') : K); if (!back) rect(g, xx - 1, yy, 3, 2, j ? '#cfe8f4' : pink); if (!back && i % 4 === 0) rect(g, xx, yy, 1, 1, W);
  }
  ring(g, x, y - 34 * s, (4 + 9 * q) * s, (2 + 3 * q) * s, p.lean ? 6 : 10, 2, GOLD, f * 3); if (f > 0.3 && f < 0.8) spark(g, x, y - 34 * s, 3, W);
}, [0.08, 0.3, 0.5]);
// 알라딘: 술 달린 양탄자가 반짝이를 흘리며 날아간다
piece('carpet', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.85), l = p.len * q, cx = x + p.dx * l, cy = y - 16 - 3 * s + p.dy * l + sin(f * 20) * 1.5, w = rnd(f * 24) % 2, hw = rnd(10 * s), i, A = g.globalAlpha;
  g.globalAlpha = A * 0.3; rect(g, cx - hw + 2, y + 6 + p.dy * l, hw * 2 - 4, 2, K); g.globalAlpha = A;
  for (i = 1; i <= (p.lean ? 2 : 5); i++) { var b = i * 7; if (b > l + 4) break; if ((rnd(f * 16) + i) % 2) spark(g, cx - p.dx * b - p.dy * ((i % 2) * 6 - 3), cy + 2 - p.dy * b + i, 1, GOLD); else rect(g, cx - p.dx * b, cy + 3 - p.dy * b + i, 2, 2, '#8ab8f0'); }
  B(g, cx - hw, cy + w, hw * 2, 4, p.up ? '#8a3a9a' : '#6a2a6a'); rect(g, cx - hw, cy + w, hw * 2, 1, '#e2c058'); rect(g, cx - hw, cy + w + 3, hw * 2, 1, '#e2c058');
  for (i = -1; i <= 1; i++) { rect(g, cx + i * (hw - 4) - 1, cy + w + 1, 3, 2, '#c8302e'); rect(g, cx + i * (hw - 4), cy + w + 1, 1, 1, '#e2c058'); }
  rect(g, cx - hw - 2, cy + 1 - w, 2, 3, '#e2c058'); rect(g, cx + hw, cy + 1 - w, 2, 3, '#e2c058'); rect(g, cx - hw - 3, cy + 3 - w, 1, 2, K); rect(g, cx + hw + 2, cy + 3 - w, 1, 2, K);
}, [0.06, 0.18, 0.45]);
// 알라딘: 램프에서 연기가 피어올라 팔짱 낀 지니가 된다
piece('lamp', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, lx = x + d * 12, ly = y + 2, q = ease(u01((f - 0.08) / 0.3)), gx = lx - d * 2, gy = ly - 12 - 16 * s * q - sin(f * 9) * 1.5, blue = p.up ? '#7ab0ff' : '#5a8ae0', i, A = g.globalAlpha;
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var t = i / 6, w = rnd(2 + t * 5 * q); if (ly - 4 - t * 12 * q < gy + 6) break; rect(g, lx - d * 6 + sin(t * 5 + f * 8) * 2 - w / 2 + d * t * 4, ly - 4 - t * (10 + 14 * s) * q, w, 3, i % 2 ? '#8ab8f0' : '#cfe0ff'); }
  B(g, lx - 5, ly, 10, 4, '#e2c058'); rect(g, lx - 5, ly, 10, 1, '#fff0a8'); B(g, lx - 2, ly - 3, 4, 2, '#e2c058'); rect(g, lx - 1, ly - 5, 2, 2, K); rect(g, lx - 1, ly - 5, 1, 1, '#e2c058');
  B(g, lx - d * 8 - 1, ly - 1, 3, 2, '#e2c058'); B(g, lx - d * 10 - 1, ly - 3, 2, 2, '#e2c058'); B(g, lx + d * 7 - 1, ly - 1, 2, 4, '#c8a040'); B(g, lx - 3, ly + 5, 6, 1, '#c8a040');
  if (q > 0.15) {
    var z = q * s, bw = rnd(11 * z), bh = rnd(8 * z), hw = rnd(8 * z), hh = rnd(7 * z);
    g.globalAlpha = A * 0.7; rect(g, gx - rnd(3 * z), gy + bh / 2, rnd(6 * z), rnd(5 * z), blue); rect(g, gx - rnd(2 * z) - d, gy + bh / 2 + rnd(5 * z), rnd(3 * z), rnd(4 * z), '#8ab8f0'); g.globalAlpha = A;
    B(g, gx - bw / 2, gy - bh / 2, bw, bh, blue); rect(g, gx - bw / 2, gy - bh / 2, bw, 1, '#9ac0ff');
    B(g, gx - bw / 2 - 2, gy - 1, bw + 4, rnd(3 * z), '#3a6ac0'); rect(g, gx - bw / 2 - 2, gy - 1, 2, rnd(3 * z), '#e2c058'); rect(g, gx + bw / 2, gy - 1, 2, rnd(3 * z), '#e2c058');      // 팔짱과 금팔찌
    B(g, gx - hw / 2, gy - bh / 2 - hh, hw, hh, blue); rect(g, gx - hw / 2 + 1, gy - bh / 2 - hh + rnd(3 * z), 2, 2, W); rect(g, gx + hw / 2 - 3, gy - bh / 2 - hh + rnd(3 * z), 2, 2, W); rect(g, gx - 1, gy - bh / 2 - 2, 3, 1, K);
    B(g, gx - 1, gy - bh / 2 - hh - 4, 2, 4, '#1a1420'); rect(g, gx - 2, gy - bh / 2 - hh - 1, 4, 1, '#e2c058');
  }
}, [0.06, 0.2, 0.55]);
// 호크스: 붉은 날개가 크게 펼쳐져 퍼덕인다
piece('wings', 1, function (g, p, f, x, y, s) {
  var fl = [0, 2, 4, 2][rnd(f * 14) % 4], red = p.up ? '#ff5a4a' : '#c8302e', q = ease(u01(f * 4)), i, j, k, o;
  for (o = 0; o < 2; o++) for (j = -1; j <= 1; j += 2) for (i = 0; i < 7; i++) {
    var t = i / 6, wx = x + j * (4 + i * 3.6 * q) * s, top = y - 8 - (sin(t * 1.9) * (7 + fl * 1.6) + t * 2) * s * q, h = max(2, rnd((4 + sin((t * 0.8 + 0.2) * PI) * 9) * s * q));
    for (k = 0; k < 3; k++) { var xx = wx + j * k * 1.5 - 2, yy = top + k * h / 3, hh = Math.ceil(h / 3); if (!o) rect(g, xx - 1, yy - 1, 6, hh + 2, K); else rect(g, xx, yy, 4, hh, k === 2 ? '#8a1a1a' : i % 2 ? red : '#e8504a'); }
    if (o) rect(g, wx - 2, top, 4, 2, '#ff9a8a');
  }
}, [0.05, 0.3, 0.4]);
// 호크스: 깃털 칼날이 줄지어 날아가 꽂힌다
piece('volley', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 3 : 6, red = p.up ? '#ff5a4a' : '#c8302e', hz = abs(p.dx) >= abs(p.dy), i;
  for (i = 0; i < n; i++) {
    var q = u01(f * 2 - i * 0.07), o = ((i % 3) - 1) * 5 * s + (p.beat % 2 ? 2 : -2), l, fx, fy;
    if (q <= 0) continue; l = p.len * (0.35 + 0.65 * ((i * 3 + p.beat * 2) % n + 1) / n) * ease(q); fx = x + p.dx * l - p.dy * o; fy = y - 7 + p.dy * l + p.dx * o;
    if (q < 1) { bar(g, fx - p.dx * 12, fy - p.dy * 12, p.dx, p.dy, 8, 1, '#e8a0a0'); }
    rect(g, fx - (hz ? 4 : 2), fy - (hz ? 2 : 4), hz ? 8 : 4, hz ? 4 : 8, K); rect(g, fx - (hz ? 3 : 1), fy - (hz ? 1 : 3), hz ? 6 : 2, hz ? 2 : 6, red); rect(g, fx + p.dx * 3 - 1, fy + p.dy * 3 - 1, 2, 2, W);
    if (q >= 1 && f < 0.85) rect(g, fx - p.dx * 4 - 1, fy - p.dy * 4 + 3, 3, 1, '#7a1a1a');
  }
}, [0.03, 0.3, 0.5]);
// ── 해병 · 창병 · 궁병 ──
// 스모커: 연기 뱀이 구불구불 뻗어 물고는 끌어당긴다
piece('smokesnake', 1, function (g, p, f, x, y, s) {
  var D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) || 1, ux = p.tx / D, uy = p.ty / D, ext = ease(u01(f / 0.3)) * (1 - 0.7 * ease(u01((f - 0.55) / 0.4))), n = p.lean ? 6 : 11, i, z, hx, hy;
  for (i = 0; i < n; i++) {
    var t = (i + 1) / n * ext, w = sin(t * 9 - f * 16) * 4 * s * (1 - t * 0.5), px = x + p.tx * t - uy * w, py = y - 7 + p.ty * t + ux * w; z = rnd((7 - t * 3) * s);
    rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#6a6a78'); rect(g, px - z / 2, py - z / 2, z, z, i % 2 ? '#f4f4f0' : '#d0d4dc');
  }
  hx = x + p.tx * ext; hy = y - 7 + p.ty * ext; z = rnd(4 * s);
  B(g, hx - z, hy - z, z * 2, z * 2 - 1, p.up ? '#ffffff' : '#f4f4f0'); rect(g, hx + ux * 2 - 2 - uy * 2, hy + uy * 2 - 2 + ux * 2, 2, 2, K); rect(g, hx + ux * 2 - 2 + uy * 2, hy + uy * 2 - 2 - ux * 2, 2, 2, K);
  if (rnd(f * 14) % 2) rect(g, hx + ux * (z + 2) - 1, hy + uy * (z + 2), 3, 1, '#c8302e');
}, [0.04, 0.2, 0.3]);
// 스모커: 쇠몽둥이가 내리꽂히고 연기가 고리로 퍼진다
piece('jitte', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.16)), ty = y - 12 - (1 - q) * 34, L = rnd(22 * s), k = u01((f - 0.16) / 0.45), i;
  B(g, x - 1, ty - L, 2, L, '#9aa4b8'); rect(g, x - 1, ty - L, 1, L, '#dfe6f4'); B(g, x - 2, ty - 4, 4, 4, '#4a5468');
  B(g, x + 3, ty - L + 2, 2, 7, '#9aa4b8'); B(g, x + 1, ty - L + 7, 3, 2, '#9aa4b8');      // 곁가지
  B(g, x - 1, ty - L - 7, 2, 7, '#3a2a2a'); rect(g, x - 1, ty - L - 5, 2, 1, '#e8e2d6'); rect(g, x - 1, ty - L - 2, 2, 1, '#e8e2d6');
  if (k > 0 && k < 1) { for (i = 0; i < (p.lean ? 5 : 8); i++) { var a = i * T2 / 8, r = (5 + 16 * k) * s, z = rnd(5 - k * 3); rect(g, x + cos(a) * r - z / 2, y + 3 + sin(a) * r * 0.5 - z / 2 - k * 4, z, z, i % 2 ? '#f4f4f0' : '#c8ccd6'); } if (k < 0.5) spark(g, x, y - 10, rnd(5 * s), W); }
}, [0.03, 0.3, 0.3]);
// 아오키지: 큰 얼음덩이가 그림자를 키우며 떨어진다
var ICEW = [8, 14, 20, 22, 22, 20, 16, 10];
piece('iceblock', 1, function (g, p, f, x, y, s) {
  var q = f * f, top = y + 6 - 26 * s - (1 - q) * 96, z = rnd(3.2 * s), i, w, A = g.globalAlpha;
  g.globalAlpha = A * (0.12 + 0.3 * f); disc(g, x, y + 5, (8 + 12 * f) * s, K); g.globalAlpha = A;
  for (i = 0; i < 8; i++) { w = rnd(ICEW[i] * s); rect(g, x - w / 2 - 1, top + i * z - 1, w + 2, z + 2, '#1b3a5e'); }
  for (i = 0; i < 8; i++) { w = rnd(ICEW[i] * s); rect(g, x - w / 2, top + i * z, w, z, i < 2 ? '#d6f4ff' : p.up ? '#b8e8ff' : '#8fd0ff'); rect(g, x - w / 2, top + i * z, max(2, rnd(w * 0.22)), z, W); rect(g, x + w / 2 - max(2, rnd(w * 0.28)), top + i * z, max(2, rnd(w * 0.28)), z, '#4a8ac8'); }
  rect(g, x - 2, top + z * 2, 1, z * 3, W); rect(g, x + 3, top + z * 3, 1, z * 3, '#d6f4ff');
  for (i = 0; i < (p.lean ? 2 : 5); i++) rect(g, x + (hs(i, 3) - 0.5) * 20 * s, top - 6 - hs(i, rnd(f * 12)) * 22, 2, 3, W);
}, [0.08, 0.02, 0.6]);
// 아오키지: 깨진 얼음이 가시로 솟아 둘레를 얼리고 한동안 남는다
piece('icefield', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.08)), n = p.lean ? 6 : 11, i, k;
  ring(g, x, y + 5, 36 * s * q, 18 * s * q, p.lean ? 10 : 18, 2, W, 0.2);
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + 0.4, r = (i % 2 ? 26 : 13) * s, bx = x + cos(a) * r, by = y + 6 + sin(a) * r * 0.5, h = rnd((9 + 9 * hs(i, 5)) * s * q), lean = cos(a) * h * 0.3;
    if (h < 3) continue;
    rect(g, bx - 4, by - rnd(h * 0.45) - 1, 8, rnd(h * 0.45) + 2, '#1b3a5e'); rect(g, bx - 3 + lean * 0.5, by - rnd(h * 0.8) - 1, 6, rnd(h * 0.4) + 1, '#1b3a5e'); rect(g, bx - 2 + lean, by - h - 1, 4, rnd(h * 0.3) + 1, '#1b3a5e');
    rect(g, bx - 3, by - rnd(h * 0.45), 6, rnd(h * 0.45), p.up ? '#b8e8ff' : '#8fd0ff'); rect(g, bx - 2 + lean * 0.5, by - rnd(h * 0.8), 4, rnd(h * 0.4), '#bfe8ff'); rect(g, bx - 1 + lean, by - h, 2, rnd(h * 0.3), W); rect(g, bx - 3, by - rnd(h * 0.45), 2, rnd(h * 0.45), W);
  }
  for (i = 0; i < 4; i++) { k = (rnd(f * 10) + i) % 4; if (k < 2) spark(g, x + (hs(i, 8) - 0.5) * 56 * s, y - 2 - hs(i, 2) * 18, 2, W); }
  if (f < 0.25) for (i = 0; i < (p.lean ? 3 : 6); i++) { var b = i * T2 / 6 + 1, d = (10 + f * 110) * s; B(g, x + cos(b) * d - 1, y - 6 + sin(b) * d * 0.5 - sin(f * 4 * PI) * 10, 3, 3, '#d6f4ff'); }
}, [0.02, 0.3, 0.3]);
// 프랑키: 콜라 병이 기울고 거품이 솟는다
piece('cola', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, bx = x - d * 4, by = y - 22 - 4 * s, n = p.lean ? 4 : 9, i, tilt = u01(f / 0.15);
  B(g, bx - d * 3 - 3, by - 13, 7, 12, '#6a3018'); rect(g, bx - d * 3 - 3, by - 9, 7, 4, '#c8302e'); rect(g, bx - d * 3 - 3, by - 8, 7, 1, W); rect(g, bx - d * 3 - 3, by - 13, 2, 12, '#a85a30');
  B(g, bx - 2 + d * rnd(tilt), by - 1, 4, 4, '#6a3018'); B(g, bx - 2 + d * rnd(tilt * 2), by + 3, 4, 2, '#c8ccd6');
  if (f > 0.12 && f < 0.7) { rect(g, bx + d * 3, by + 6 + (rnd(f * 20) % 3), 2, 3, '#7a4a2c'); rect(g, bx + d * 3, by + 11, 2, 1, '#7a4a2c'); }
  for (i = 0; i < n; i++) { var u = (f * 1.4 + hs(i, 4)) % 1, px = x + (hs(i, 7) - 0.5) * 26 * s + sin(u * 9 + i) * 2, py = y + 4 - u * 32 * s, z = hs(i, 2) > 0.5 ? 3 : 2; rect(g, px - 1, py - 1, z + 2, z + 2, '#2f6fa8'); rect(g, px, py, z, z, p.up ? '#d6fbff' : '#8fd8ff'); rect(g, px, py, 1, 1, W); }
  if (f > 0.5) for (i = 0; i < 3; i++) spark(g, x + (i - 1) * 10 * s, y - 14 - (i % 2) * 8 - (f - 0.5) * 16, 2, '#5ac8f0');
}, [0.05, 0.25, 0.4]);
// 프랑키: 쇠사슬에 달린 쇠주먹이 날아가 꽂히고 돌아온다
piece('chainfist', 1, function (g, p, f, x, y, s) {
  var d = ease(u01(f / 0.14)) * (1 - u01((f - 0.55) / 0.4)), fx = x + p.tx * d, fy = y - 6 + p.ty * d, D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) * d, n = max(1, rnd(D / 4)), z = s > 1 ? 3 : 2, c = [K, K, '#5a6478', K, W, p.up ? '#d6e4ff' : '#aab4c8'], i;
  for (i = 0; i < n; i++) { var t = i / n, px = x + (fx - x) * t, py = y - 6 + (fy - y + 6) * t; if (i % 2) B(g, px - 2, py - 1, 4, 2, '#7a8498'); else B(g, px - 1, py - 2, 2, 4, '#9aa4b8'); }
  stamp(g, FIST, c, fx, fy, z, p.tx < 0);
  if (f > 0.12 && f < 0.5) { for (i = 0; i < 8; i++) { var a = i * T2 / 8 + 0.3, r = (8 + (f - 0.12) * 50) * s; rect(g, x + p.tx + cos(a) * r - 1, y - 6 + p.ty + sin(a) * r * 0.8 - 1, 3, 3, i % 2 ? '#ffe45c' : W); } spark(g, x + p.tx, y - 6 + p.ty, rnd(6 * s), W); }
}, [0.03, 0.2, 0.3]);
// 안용복: 큰 파도가 고깃배를 태우고 줄을 따라 밀려간다
piece('wave', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.7), l = p.len * q, k = sin(u01(f / 0.85) * PI), fl = p.dx < 0 ? -1 : 1, i, j, m = p.lean ? 2 : 3;
  for (i = 0; i < (p.lean ? 5 : 10); i++) { var t = i / 10; if (t > q) break; var o = ((i * 7) % 5 - 2) * 4; rect(g, x + p.dx * p.len * t - p.dy * o - 3, y + 5 + p.dy * p.len * t + p.dx * o * 0.5, 6, 1, i % 2 ? '#bfe8ff' : '#4aa8d8'); if (i % 3 === 0) rect(g, x + p.dx * p.len * t - p.dy * o, y + 3 + p.dy * p.len * t + p.dx * o * 0.5, 2, 1, W); }
  var hz = abs(p.dx) >= abs(p.dy), HH = [13, 15, 12, 9, 6, 3], nj = hz ? 5 : 2; if (hz) m = 0;
  for (j = nj; j >= 0; j--) for (i = -m; i <= m; i++) {
    var b = l - j * (hz ? 5 : 6), h = max(2, rnd(((hz ? HH[j] : 15 - j * 4 - abs(i) * 2) + 2 * sin(f * 22 + i + j)) * s * k)), px = x + p.dx * b - p.dy * i * 6, py = y + 6 + p.dy * b;
    if (b < 0) continue;
    rect(g, px - 4, py - h - 1, 8, h + 1, '#1e4a7a'); rect(g, px - 3, py - h, 6, h, j > (hz ? 2 : 0) ? '#2f7ab8' : p.up ? '#6ac8f0' : '#4aa8d8'); if (j < (hz ? 3 : 1)) rect(g, px - 3, py - h - 2, 6, 3, W); if (!j) { rect(g, px + p.dx * 4 - 2, py - h + 1 - (hz ? 0 : 2), 4, 3, W); rect(g, px + p.dx * 6 - 1, py - h + 4, 2, 2, '#d6fbff'); }
  }
  var bx = x + p.dx * (l - (hz ? 5 : 0)), by = y + 5 + p.dy * l - rnd(16 * s * k) - 2 + rnd(sin(f * 16) * 1.5);      // 물마루 위의 고깃배
  B(g, bx - 6, by - 3, 12, 3, '#7a5434'); rect(g, bx - 5, by, 10, 1, K); B(g, bx, by - 11, 1, 8, '#3a2a1a'); B(g, bx + fl, by - 10, fl > 0 ? 5 : -5, 6, '#f0e0b0'); if (fl < 0) B(g, bx - 5, by - 10, 5, 6, '#f0e0b0');
}, [0.04, 0.2, 0.45]);
// 권율: 돌을 가득 담은 행주치마가 기울어 돌을 세 번 쏟아붓는다
piece('apron', 1, function (g, p, f, x, y, s) {
  var t = f * p.dur, t0 = p.t0, tip = u01((t - t0 + 0.14) / 0.12), ay = y - 36 - 8 * s, ax = x + sin(f * 16) * 2 * (1 - tip), w = rnd(13 * s), i, j;
  dots(g, ax - w + 1, ay - 12, ax - w + 1, ay, 4, 1, '#e8e2d0'); dots(g, ax + w - 1, ay - 12, ax + w - 1, ay + tip * 5, 4, 1, '#e8e2d0');
  B(g, ax - w, ay, w * 2, 3, W); B(g, ax - w + 2, ay + 3, w * 2 - 4, 3, '#f2eee4'); B(g, ax - w + 5 + rnd(tip * 4), ay + 6, w * 2 - 10, 2 + rnd(tip * 3), '#e0d8c8'); rect(g, ax - w, ay, w * 2, 1, '#2f4f8a');
  if (t < t0 + 0.5) for (i = 0; i < 5; i++) B(g, ax - w + 3 + i * (w * 2 - 9) / 4, ay - 3 - (i % 2), 4, 3, i % 2 ? '#8a8478' : '#a8a294');
  for (j = 0; j < 3; j++) {
    var k = (t - (t0 - 0.15 + j * 0.25)) / 0.16; if (k <= 0 || k > 1.6) continue;
    for (i = 0; i < (p.lean ? 3 : 6); i++) {
      var tx = x + (hs(i, j + 1) - 0.5) * 54 * s, ty = y + 4 + (hs(i, j + 5) - 0.5) * 24 * s;
      if (k < 1) B(g, ax + (tx - ax) * k - 1, ay + 7 + (ty - ay - 7) * k * k - 1, 3, 3, i % 2 ? '#8a8478' : '#a8a294');
      else { rect(g, tx - 2, ty - 2, 4, 3, K); rect(g, tx - 1, ty - 1, 2, 1, '#a8a294'); rect(g, tx - 3 - (k - 1) * 7, ty - (k - 1) * 5, 2, 2, '#c8b890'); rect(g, tx + 2 + (k - 1) * 7, ty - (k - 1) * 5, 2, 2, '#c8b890'); }
    }
  }
}, [0.06, 0.15, 0.6]);
// 흰 수염: 주먹이 닿은 허공이 유리처럼 갈라지고 둘레의 바다가 솟는다
piece('aircrack', 1, function (g, p, f, x, y, s) {
  var cx = x + p.dx * 12, cy = y - 9 + p.dy * 8, q = u01(f / 0.16), fall = u01((f - 0.6) / 0.4), n = p.lean ? 5 : 8, i, j, o, m = p.lean ? 6 : 10;
  for (i = 0; i < m; i++) { var b = i * T2 / m + 0.2, hh = max(0, rnd((9 + 5 * hs(i, 6)) * s * sin(u01((f - 0.12) / 0.6) * PI))), wx = x + cos(b) * 31 * s, wy = y + 6 + sin(b) * 15 * s; if (hh > 1) { rect(g, wx - 3, wy - hh - 1, 6, hh + 1, '#1e4a7a'); rect(g, wx - 2, wy - hh, 4, hh, i % 2 ? '#4aa8d8' : '#2f7ab8'); rect(g, wx - 2, wy - hh - 2, 4, 2, W); } }
  for (o = 0; o < 2; o++) for (i = 0; i < n; i++) {
    var a = i * T2 / n + hs(i, 3) * 0.5, px = cx, py = cy + fall * 6 * hs(i, 4), L = (14 + hs(i, 7) * 12) * s / 3;
    for (j = 0; j < 3; j++) { if (j / 3 >= q) break; a += (hs(i * 5 + j, 2) - 0.5) * 1.3; var nx = px + cos(a) * L, ny = py + sin(a) * L * 0.9 + fall * 3 * j; dots(g, px, py, nx, ny, 4, o ? (j > 1 ? 1 : 2) : (j > 1 ? 3 : 4), o ? (p.up && j < 1 ? '#fff6a0' : W) : K); px = nx; py = ny; }
  }
  if (f < 0.3) spark(g, cx, cy, rnd(7 * s), W); else if (f < 0.6) rect(g, cx - 1, cy - 1, 3, 3, W);
}, [0.02, 0.3, 0.35]);
// 마키: 저주의 불이 붙은 긴 창이 줄을 꿰뚫는다
piece('spear', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2.6)), l = p.len * q + 6, tail = max(-10, l - 56 * s), tx = x + p.dx * l, ty = y - 6 + p.dy * l, pur = p.up ? '#c89aff' : '#8a5ad8', Z = [5, 5, 3, 1], i, z;
  if (f < 0.5) for (i = -1; i <= 1; i += 2) bar(g, x - p.dy * i * 6, y - 6 + p.dx * i * 5, p.dx, p.dy, l * 0.8, 1, pur);
  bar(g, x + p.dx * tail, y - 6 + p.dy * tail, p.dx, p.dy, l - tail, 4, K); bar(g, x + p.dx * tail, y - 6 + p.dy * tail, p.dx, p.dy, l - tail, 2, '#6a5448');
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var u = hs(i, 6), h = rnd((4 + 6 * hs(i, rnd(f * 14))) * s), ps = tail + (l - tail) * u; rect(g, x + p.dx * ps - 2, y - 8 + p.dy * ps - h, 4, h, '#2a1a3a'); rect(g, x + p.dx * ps - 1, y - 8 + p.dy * ps - h + 1, 2, max(1, h - 2), pur); }
  for (i = 0; i < 4; i++) { z = Z[i]; rect(g, tx + p.dx * i * 3 - z / 2 - 1, ty + p.dy * i * 3 - z / 2 - 1, z + 2, z + 2, K); }
  for (i = 0; i < 4; i++) { z = Z[i]; rect(g, tx + p.dx * i * 3 - z / 2, ty + p.dy * i * 3 - z / 2, z, z, i > 1 ? W : '#dfe6f4'); }
  B(g, tx - p.dx * 5 - 1, ty - p.dy * 5 + 2, 2, 4, '#c8302e');
  if (q >= 1 && f < 0.6) spark(g, tx + p.dx * 10, ty + p.dy * 10, rnd(5 * s), pur);
}, [0.03, 0.3, 0.4]);
// 마키: 꿰인 자리에 박힌 창 그림자. 풀릴 때까지 발을 묶는다
piece('pin', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.06)), pur = p.up ? '#c89aff' : '#8a5ad8', i, j;
  ring(g, x, y + 5, 9 * s, 4.5 * s, p.lean ? 6 : 10, 2, rnd(f * 9) % 2 ? pur : '#3a2a5a', f * 5);
  for (i = -1; i <= 1; i += 2) { for (j = 0; j < 5; j++) rect(g, x + i * (2 + j * 2) - 1, y + 5 - j * 3 * q - 2, 3, 3, K); for (j = 0; j < 5; j++) rect(g, x + i * (2 + j * 2), y + 5 - j * 3 * q - 1, 1, 2, j > 3 ? W : pur); }
}, [0.02, 0.2, 0.5]);
// 에렌: 노란 벼락이 내리꽂히고 뜨거운 김이 솟는다
piece('titanbolt', 1, function (g, p, f, x, y, s) {
  var n = 7, col = p.up ? '#fff6a0' : '#ffe45c', sd = 4 + rnd(f * 9) % 2, i, o, px, py, nx, ny, big = f < 0.22;
  if (f < 0.55) for (o = 0; o < 2; o++) { px = x + 8; py = y - 100; for (i = 1; i <= n; i++) { nx = x + (i === n ? 0 : (i % 2 ? -8 : 8) * s * (0.4 + hs(i, sd))); ny = y - 100 + 96 * i / n; dots(g, px, py, nx, ny, 5, o ? (big ? 3 : 2) : (big ? 7 : 5), o ? (i % 3 ? col : W) : (f < 0.1 ? W : '#a8780c')); px = nx; py = ny; } }
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var u = (f * 1.3 + hs(i, 9)) % 1, a = i * T2 / 8, z = max(1, rnd(5 - u * 3)); rect(g, x + cos(a) * (7 + u * 12) * s - z / 2, y + 3 - u * 28 * s + sin(a) * 3, z, z, i % 2 ? W : '#e8e2d6'); }
  if (f < 0.3) ring(g, x, y + 5, 18 * s * f / 0.3, 9 * s * f / 0.3, 10, 2, col, 0);
}, [0.02, 0.35, 0.18]);
// 에렌: 두 자루 칼날이 몸 둘레를 휩쓸며 돈다
piece('twinblade', 1, function (g, p, f, x, y, s) {
  var dir = p.dx < 0 ? -1 : 1, a0 = (-0.6 + ease(u01(f / 0.7)) * T2 * 1.25) * dir, R = 30 * s, i, j, k;
  for (k = 0; k < 2; k++) {
    var a = a0 + k * PI, ca = cos(a), sa = sin(a) * 0.6;
    if (f < 0.75) for (j = 1; j <= (p.lean ? 4 : 9); j++) { var b = a - j * 0.17 * dir; rect(g, x + cos(b) * R - 1, y - 4 + sin(b) * R * 0.6 - 1, j < 4 ? 3 : 2, j < 4 ? 3 : 2, j < 4 ? W : '#c8ccd6'); }
    for (i = 2; i <= 9; i++) rect(g, x + ca * R * i / 9 - 2, y - 4 + sa * R * i / 9 - 2, 5, 5, K);
    for (i = 2; i <= 9; i++) rect(g, x + ca * R * i / 9 - 1, y - 4 + sa * R * i / 9 - 1, 3, 3, i > 7 ? W : p.up ? '#f4f8ff' : '#c8ccd6');
    B(g, x + ca * R * 0.14 - 2, y - 4 + sa * R * 0.14 - 2, 4, 4, '#5a5a68');
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f * 1.2 + hs(i, 5)) % 1, z = max(1, rnd(5 - u * 3)); rect(g, x + (hs(i, 8) - 0.5) * 36 * s - z / 2, y + 2 - u * 26 * s, z, z, i % 2 ? W : '#e8e2d6'); }
}, [0.03, 0.25, 0.35]);
// 양만춘: 발밑에 성가퀴가 솟는다
piece('rampart', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.16)), w = rnd(34 * s), h = rnd(11 * s * q), by = y + 10, wx = x + p.dx * 3, i, j;
  if (h < 3) return;
  B(g, wx - w / 2, by - h, w, h, '#8a8478'); for (i = 0; i < 4; i++) B(g, wx - w / 2 + rnd(i * (w - 6) / 3), by - h - 4, 6, 4, '#8a8478');
  rect(g, wx - w / 2, by - h, w, 1, '#b8b2a4'); for (j = 1; j * 4 < h; j++) { rect(g, wx - w / 2, by - h + j * 4, w, 1, '#5a554c'); for (i = 0; i < 4; i++) rect(g, wx - w / 2 + 4 + i * 9 + (j % 2) * 4, by - h + j * 4 - 3, 1, 3, '#5a554c'); }
  B(g, wx - w / 2 - 2, by - h - 14, 1, 14, '#5a3a20'); B(g, wx - w / 2 - 1, by - h - 14, 6, 4, p.up ? '#ff5a4a' : '#c8302e');
}, [0.04, 0.25, 0.5]);
// 양만춘: 긴 화살 한 대가 멀리 날아가 눈에 꽂히고 붉은 고리가 조여든다
piece('longarrow', 1, function (g, p, f, x, y, s) {
  var D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) || 1, ux = p.tx / D, uy = p.ty / D, q = u01(f / 0.25), l = D * q, hx = x + ux * l, hy = y - 8 + uy * l + (q >= 1 ? rnd(sin(f * 60) * (1 - f)) : 0), len = 15 * s, i, k;
  if (q < 1) { dots(g, x + ux * l * 0.3, y - 8 + uy * l * 0.3, hx - ux * len, hy - uy * len, 6, 1, W); }
  dots(g, hx - ux * len, hy - uy * len, hx, hy, 7, 4, K); dots(g, hx - ux * len, hy - uy * len, hx, hy, 7, 2, '#e8dcc0');
  for (i = 0; i < 2; i++) { rect(g, hx - ux * (len - i * 3) - uy * 3 - 1, hy - uy * (len - i * 3) + ux * 3 - 1, 3, 3, K); rect(g, hx - ux * (len - i * 3) + uy * 3 - 1, hy - uy * (len - i * 3) - ux * 3 - 1, 3, 3, K); rect(g, hx - ux * (len - i * 3) - uy * 3, hy - uy * (len - i * 3) + ux * 3, 1, 1, W); rect(g, hx - ux * (len - i * 3) + uy * 3, hy - uy * (len - i * 3) - ux * 3, 1, 1, W); }
  B(g, hx + ux * 2 - 1, hy + uy * 2 - 1, 3, 3, '#c8ccd6');
  if (q >= 1) { k = u01((f - 0.25) / 0.35); ring(g, x + p.tx, y - 8 + p.ty, (14 - 9 * k) * s, (14 - 9 * k) * s, p.lean ? 6 : 10, 2, p.up ? '#ff5a4a' : '#c8302e', f * 7); if (f < 0.55) spark(g, x + p.tx, y - 8 + p.ty, rnd(5 * s), W); }
}, [0.02, 0.3, 0.6]);
// ── 궁병 · 승려 · 신관 ──
// 레골라스: 큰 활이 당겨졌다 놓이고 나뭇잎이 돈다
piece('elfbow', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? -1 : 1, bx = x + d * 9, by = y - 8, pull = f < 0.12 ? f / 0.12 : max(0, 1 - (f - 0.12) / 0.04), R = 13 * s, grn = p.up ? '#b8f08a' : '#8ad07a', i, o;
  for (o = 0; o < 2; o++) for (i = -6; i <= 6; i++) { var e = i / 6, ax = bx + d * (1 - e * e) * 6 * s, ay = by + e * R; if (!o) rect(g, ax - 2, ay - 2, 4, 4, K); else rect(g, ax - 1, ay - 1, 2, 2, abs(i) > 4 ? '#e2c058' : abs(i) < 2 ? '#e8dcc0' : '#7a5434'); }
  dots(g, bx, by - R, bx - d * pull * 8, by, 6, 1, W); dots(g, bx - d * pull * 8, by, bx, by + R, 6, 1, W);
  if (f < 0.13) { bar(g, bx - d * pull * 8, by, d, 0, 17, 3, K); bar(g, bx - d * pull * 8, by, d, 0, 17, 1, '#e8dcc0'); }
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var a = i * T2 / 7 + f * 6, r = (10 + 9 * f) * s; rect(g, x + cos(a) * r - 2, y - 8 + sin(a) * r * 0.6 - 1, 4, 3, '#2a5a2a'); rect(g, x + cos(a) * r - 1, y - 8 + sin(a) * r * 0.6, 2, 1, i % 2 ? grn : '#d6f4a0'); }
}, [0.04, 0.3, 0.1]);
// 레골라스: 화살이 겨눈 이마다 휘어 날아가 꽂힌다
piece('arrows', 1, function (g, p, f, x, y, s) {
  var P = p.pts || [], grn = p.up ? '#b8f08a' : '#8ad07a', i, j;
  for (i = 0; i < P.length; i++) {
    var q = u01((f - i * 0.05) / 0.4); if (q <= 0) continue;
    var tx = P[i][0], ty = P[i][1], D = Math.sqrt(tx * tx + ty * ty) || 1, ux = tx / D, uy = ty / D, arc = sin(q * PI) * (p.beat % 2 ? 8 : -8), hx = x + tx * q - uy * arc, hy = y - 8 + ty * q + ux * arc, len = 10 * s;
    if (q < 1) for (j = 1; j <= 3; j++) rect(g, hx - ux * (len + j * 5), hy - uy * (len + j * 5) + (j % 2), 2, 2, j % 2 ? grn : W);
    dots(g, hx - ux * len, hy - uy * len, hx, hy, 5, 3, K); dots(g, hx - ux * len, hy - uy * len, hx, hy, 5, 1, '#e8dcc0');
    B(g, hx - ux * len - 1, hy - uy * len - 1, 3, 3, grn); B(g, hx - 1, hy - 1, 2, 2, W);
    if (q >= 1 && f < 0.85) spark(g, x + tx, y - 8 + ty, 3, grn);
  }
}, [0.02, 0.25, 0.3]);
// 아르민: 신호탄이 솟아 겨눈 자리 위에 걸리고 초록 연기가 길게 남는다
piece('flare', 1, function (g, p, f, x, y, s) {
  var t = f * p.dur, up = u01(t / 0.2), top = -46 * s, fx = x + p.tx * up, fy = y - 8 + p.ty * up + top * sin(up * PI / 2) + u01((t - 0.2) / 1.1) * 10, grn = p.up ? '#b8ff9a' : '#5ad06a', n = p.lean ? 6 : 12, i;
  for (i = 0; i < n; i++) {
    var u = (i + 1) / n; if (u > up) break;
    var age = t - u * 0.2, z = rnd(3 + min(4, age * 5)), px = x + p.tx * u + age * 5 + sin(u * 12 + age * 3) * 2, py = y - 8 + p.ty * u + top * sin(u * PI / 2) - age * 3;
    rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#2a5a3a'); rect(g, px - z / 2, py - z / 2, z, z, i % 2 ? grn : '#a8f0b0');
  }
  if (up >= 1) { spark(g, fx, fy, rnd((6 + 2 * sin(t * 20)) * s), grn); B(g, fx - 2, fy - 2, 4, 4, W); for (i = 0; i < 4; i++) rect(g, fx + (hs(i, rnd(t * 8)) - 0.5) * 14, fy + 4 + hs(i, 3) * 10, 1, 2, grn); }
  else B(g, fx - 1, fy - 1, 3, 3, '#ffe45c');
}, [0.02, 0.25, 0.4]);
// 아르민: 망토를 쓴 병사 셋이 세 쪽에서 가로질러 벤다
piece('ambush', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.5), R = 30 * s, i;
  for (i = 0; i < 3; i++) {
    var a = -PI / 2 + i * T2 / 3 + 0.5, ca = cos(a), sa = sin(a) * 0.7, k = u01(q * 1.3 - i * 0.12), px = x + ca * R * (1 - 2 * k), py = y - 6 + sa * R * (1 - 2 * k);
    if (k <= 0) continue;
    dots(g, x + ca * R, y - 6 + sa * R, px, py, rnd(k * 10) + 2, 4, K); dots(g, x + ca * R, y - 6 + sa * R, px, py, rnd(k * 10) + 2, 2, W);
    if (k < 1) { dots(g, px - sa * 8, py + ca * 6, px + sa * 8, py - ca * 6, 5, 1, '#dfe6f4'); B(g, px - 3, py - 5, 6, 8, p.up ? '#6a9a72' : '#4a6b52'); B(g, px - 2, py - 7, 4, 2, p.up ? '#6a9a72' : '#4a6b52'); rect(g, px - 1, py - 4, 2, 2, '#e8c090'); }
  }
  if (q > 0.45 && f < 0.75) spark(g, x, y - 6, rnd(6 * s), W);
}, [0.02, 0.3, 0.3]);
// 이소룡: 발밑에서 물결이 번지고 물방울이 튄다
piece('ripple', 0, function (g, p, f, x, y, s) {
  var n = p.lean ? 8 : 14, blue = p.up ? '#bfe8ff' : '#6ab8e8', i;
  for (i = 0; i < 3; i++) { var k = (f * 1.6 + i / 3) % 1, r = (6 + 26 * k) * s; ring(g, x, y + 5, r, r * 0.5, n, 2, k > 0.7 ? '#2f6fa8' : blue, i); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f * 1.3 + hs(i, 4)) % 1, a = i * T2 / 6; rect(g, x + cos(a) * 13 * s - 1, y + 3 + sin(a) * 6 * s - sin(u * PI) * 12 * s, 2, 3, W); }
}, [0.1, 0.3, 0.5]);
// 이소룡: 발이 호를 그리며 꽂힌다 (박자마다 다른 쪽에서)
piece('kick', 1, function (g, p, f, x, y, s) {
  var b = p.beat % 4, a0 = [-2.5, -0.6, 2.6, 0.5][b], sw = (b % 2 ? 1 : -1) * 2.4, q = ease(u01(f / 0.4)), R = 13 * s, n = p.lean ? 5 : 9, i, o, a, hx, hy;
  for (o = 0; o < 2; o++) for (i = 0; i <= n; i++) { var t = i / n * q, z = i > n - 3 ? 4 : 2; a = a0 + sw * t; if (!o) rect(g, x + cos(a) * R - z / 2 - 1, y - 7 + sin(a) * R * 0.8 - z / 2 - 1, z + 2, z + 2, K); else rect(g, x + cos(a) * R - z / 2, y - 7 + sin(a) * R * 0.8 - z / 2, z, z, i === n ? W : p.up ? '#fff0a0' : '#f0c830'); }
  a = a0 + sw * q; hx = x + cos(a) * R * 0.8; hy = y - 7 + sin(a) * R * 0.64;
  B(g, hx - 3, hy - 2, 6, 4, '#1a1a22'); rect(g, hx - 3, hy + 1, 6, 1, W);
  if (q >= 1 && f < 0.75) spark(g, x, y - 7, 4, W);
}, [0.02, 0.3, 0.4]);
// 이소룡: 한 치 앞에서 멈춘 주먹. 힘이 몸을 뚫고 뒤로 퍼진다
piece('inch', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 3 : 2, k = u01(f / 0.07), fx = x - p.dx * (13 - 5 * k), fy = y - 7 - p.dy * (13 - 5 * k), a0 = Math.atan2(p.dy, p.dx), i, j;
  for (j = 0; j < 3; j++) { var u = u01((f - 0.07 - j * 0.1) / 0.5); if (u <= 0 || u >= 1) continue; var r = (6 + 32 * u) * s; for (i = -4; i <= 4; i++) { var a = a0 + i * 0.2; rect(g, x + cos(a) * r - 2, y - 7 + sin(a) * r * 0.8 - 2, 4, 4, '#2f6fa8'); rect(g, x + cos(a) * r - 1, y - 7 + sin(a) * r * 0.8 - 1, 2, 2, j % 2 ? '#bfe8ff' : W); } }
  stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
  if (f > 0.05 && f < 0.3) spark(g, x - p.dx * 3, y - 7 - p.dy * 3, rnd(6 * s), '#f0c830');
}, [0.02, 0.3, 0.3]);
// 미도리야: 초록 번개가 온몸을 타고 돈다
piece('cowl', 1, function (g, p, f, x, y, s) {
  var sd = rnd(f * 14), n = p.lean ? 3 : 6, grn = p.up ? '#c8ffe0' : '#5aff9a', i, j, o;
  for (o = 0; o < 2; o++) for (i = 0; i < n; i++) {
    var a = hs(i, sd) * T2, px = x + cos(a) * 9 * s, py = y - 5 + sin(a) * 11 * s;
    for (j = 0; j < 3; j++) { var nx = px + (hs(i * 3 + j, sd + 1) - 0.5) * 12 * s, ny = py + (hs(i * 3 + j, sd + 2) - 0.5) * 10 * s; dots(g, px, py, nx, ny, 3, o ? 1 : 3, o ? (j ? grn : W) : '#0a4a2a'); px = nx; py = ny; }
  }
  ring(g, x, y + 5, 12 * s, 6 * s, p.lean ? 6 : 10, 2, grn, f * 8);
}, [0.05, 0.3, 0.3]);
// 미도리야: 큰 주먹이 꽂히고 바람의 압력이 부채꼴로 멀리 밀려 나간다
piece('smash', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 3 : 2, k = ease(u01(f / 0.1)), fx = x + p.tx * (0.3 + 0.6 * k), fy = y - 9 + p.ty * (0.3 + 0.6 * k), a0 = Math.atan2(p.dy, p.dx), grn = p.up ? '#c8ffe0' : '#5aff9a', i, j;
  for (j = 0; j < 3; j++) { var u = u01((f - 0.06 - j * 0.08) / 0.55); if (u <= 0 || u >= 1) continue; var r = (14 + 70 * u) * s, w = 0.32 + u * 0.25; for (i = -5; i <= 5; i++) { var a = a0 + i * w / 5, zz = abs(i) > 3 ? 2 : 3; rect(g, x + p.tx + cos(a) * r - 2, y - 7 + p.ty + sin(a) * r * 0.8 - 2, zz + 2, zz + 2, '#2a5a4a'); rect(g, x + p.tx + cos(a) * r - 1, y - 7 + p.ty + sin(a) * r * 0.8 - 1, zz, zz, j === 1 ? grn : W); } }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var v = u01((f - 0.08) / 0.6), b = a0 + (hs(i, 3) - 0.5) * 0.9, d = (10 + 60 * v * (0.5 + hs(i, 5))) * s; if (v > 0 && v < 1) B(g, x + p.tx + cos(b) * d - 1, y - 4 + p.ty + sin(b) * d * 0.8 - sin(v * PI) * 10 - 1, 3, 3, '#8a7a5a'); }
  if (f < 0.45) stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
  if (f > 0.08 && f < 0.35) spark(g, x + p.tx, y - 7 + p.ty, rnd(8 * s), W);
}, [0.02, 0.25, 0.25]);
// 네테로: 두 손이 모이고 둘레로 금빛이 퍼진다
piece('pray', 1, function (g, p, f, x, y, s) {
  var k = ease(u01(f / 0.16)), gap = rnd(10 * (1 - k)), py = y - 24 - 4 * s, gold = p.up ? '#fff0a8' : '#f0d070', c = [K, K, K, K, W, gold], i;
  if (k >= 1) for (i = 0; i < (p.lean ? 6 : 12); i++) { var a = i * T2 / 12, r = (11 + 9 * u01((f - 0.16) / 0.5)) * s; rect(g, x + cos(a) * r - 2, py + sin(a) * r - 2, 4, 4, '#a87a10'); rect(g, x + cos(a) * r - 1, py + sin(a) * r - 1, 2, 2, i % 2 ? gold : W); }
  stamp(g, HAND, c, x - 7 - gap, py, 2); stamp(g, HAND, c, x + 7 + gap, py, 2, true);
  if (k >= 1 && f < 0.5) spark(g, x, py - 2, rnd(6 * s), W);
}, [0.04, 0.3, 0.4]);
// 네테로: 큰 금빛 손바닥이 위에서 내리누른다
piece('palm', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 4 : 3, k = u01(f / 0.2), py = y - 12 - (1 - k * k) * 40, gold = p.up ? '#fff0a8' : '#f0d070', u = u01((f - 0.2) / 0.5), i, A = g.globalAlpha;
  g.globalAlpha = A * (0.15 + 0.25 * k); disc(g, x, y + 5, (6 + 8 * k) * s, K); g.globalAlpha = A;
  if (u > 0 && u < 1) { ring(g, x, y + 5, (8 + 22 * u) * s, (4 + 11 * u) * s, p.lean ? 8 : 14, 2, gold, 0); for (i = 0; i < 4; i++) rect(g, x + (i - 1.5) * 9 * s, y + 2 - u * 10, 2, 3, '#e8dcc0'); }
  stamp(g, HAND, [K, K, K, K, W, gold], x, py, z, p.beat % 2 > 0);
  if (f > 0.18 && f < 0.4) { rect(g, x - 15 * s, y - 6, 5, 2, W); rect(g, x + 10 * s, y - 6, 5, 2, W); }
}, [0.02, 0.3, 0.3]);
// 네테로: 더 큰 금빛 주먹이 옆에서 들이친다
piece('bigfist', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 4 : 3, k = ease(u01(f / 0.16)), d = 34 * (1 - k) + 4, fx = x - p.dx * d, fy = y - 17 - p.dy * d - (1 - k) * 8, gold = p.up ? '#fff0a8' : '#f0d070', i;
  if (f < 0.45) for (i = 0; i < 4; i++) bar(g, fx - p.dx * (16 + i * 3) - p.dy * (i - 1.5) * 7, fy - p.dy * (16 + i * 3) + p.dx * (i - 1.5) * 6, -p.dx, -p.dy, 14 + i * 4, 2, i % 2 ? gold : W);
  stamp(g, FIST, [K, K, '#b89030', K, W, gold], fx, fy, z, p.dx < 0);
  if (k >= 1 && f < 0.5) { for (i = 0; i < 8; i++) { var a = i * T2 / 8 + 0.3, r = (12 + (f - 0.16) * 60) * s; rect(g, x + p.dx * 4 + cos(a) * r - 1, y - 8 + p.dy * 4 + sin(a) * r * 0.8 - 1, 3, 3, i % 2 ? gold : W); } spark(g, x + p.dx * 4, y - 8 + p.dy * 4, rnd(8 * s), W); }
}, [0.02, 0.25, 0.3]);
// 이타도리: 주력을 두른 주먹이 번갈아 꽂힌다. 마지막 한 방은 크다
piece('flurry', 1, function (g, p, f, x, y, s) {
  var z = p.fin ? 3 : 2, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', n = p.fin ? 1 : 2, i, j;
  for (j = 0; j < n; j++) {
    var k = ease(u01((f - j * 0.25) / 0.3)); if (k <= 0) continue;
    var o = p.fin ? 0 : ((p.beat + j) % 2 ? 5 : -5) * s, back = 14 * (1 - k) + 5, fx = x - p.dx * back - p.dy * o, fy = y - 7 - p.dy * back + p.dx * o;
    for (i = 0; i < (p.lean ? 3 : 6); i++) { var h = rnd((4 + 5 * hs(i, rnd(f * 14) + j)) * s * (p.fin ? 1.5 : 1)); rect(g, fx - p.dx * (3 + i * 3) - 2, fy - p.dy * (3 + i * 3) + 2 - h, 4, h + 1, dark); rect(g, fx - p.dx * (3 + i * 3) - 1, fy - p.dy * (3 + i * 3) + 2 - h, 2, max(1, h - 1), hot); }
    stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
    if (k >= 1 && f < 0.75) spark(g, x - p.dx * 2 - p.dy * o, y - 7 - p.dy * 2 + p.dx * o, rnd((p.fin ? 7 : 4) * s), p.fin ? hot : W);
  }
  if (p.fin && f > 0.2 && f < 0.65) for (i = 0; i < 6; i++) { var a = i * T2 / 6 + 0.4, r = (8 + (f - 0.2) * 40) * s; dots(g, x + cos(a) * r * 0.5, y - 7 + sin(a) * r * 0.4, x + cos(a) * r, y - 7 + sin(a) * r * 0.8, 3, 4, dark); dots(g, x + cos(a) * r * 0.5, y - 7 + sin(a) * r * 0.4, x + cos(a) * r, y - 7 + sin(a) * r * 0.8, 3, 2, hot); }
}, [0.02, 0.3, 0.45]);
// 이타도리: 늦게 닿는 주력. 맞은 이의 몸에 박혀 고리가 조여들다가
piece('latecore', 1, function (g, p, f, x, y, s) {
  var pulse = rnd(f * p.dur * 5) % 2, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', r = (5 + 12 * (1 - f)) * s, i;
  ring(g, x, y - 6, r, r, p.lean ? 6 : 10, 2, pulse ? hot : dark, f * 6);
  B(g, x - 2, y - 8, 4, 4, pulse ? W : hot);
  for (i = 0; i < 3; i++) { var h = rnd(3 + 3 * hs(i, rnd(f * p.dur * 8))); rect(g, x - 3 + i * 3, y - 9 - h, 2, h, i % 2 ? hot : '#bfe8ff'); }
}, [0.03, 0.05, 0.5]);
// 이타도리: 안에서 밖으로 터진다
piece('lateburst', 1, function (g, p, f, x, y, s) {
  var q = ease(f), n = p.lean ? 5 : 8, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + 0.2, r0 = 4 + 10 * q, r1 = (8 + 22 * q) * s; dots(g, x + cos(a) * r0, y - 6 + sin(a) * r0 * 0.8, x + cos(a) * r1, y - 6 + sin(a) * r1 * 0.8, 3, i % 2 ? 4 : 3, dark); dots(g, x + cos(a) * r0, y - 6 + sin(a) * r0 * 0.8, x + cos(a) * r1, y - 6 + sin(a) * r1 * 0.8, 3, 2, i % 2 ? hot : W); }
  if (f < 0.5) { disc(g, x, y - 6, (5 + 6 * q) * s, dark); disc(g, x, y - 6, (3 + 5 * q) * s, W); }
}, [0.02, 0.4, 0.3]);
// 이제마: 약탕기의 김이 네 빛깔로 갈려 오른다 (네 체질)
var C4 = ['#e8504a', '#5a8ae0', '#f0d070', '#7ad08a'];
piece('yaktang', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, px = x + d * 13, py = y + 1, n = p.lean ? 5 : 9, q = u01(f / 0.6), i, j;
  for (j = 0; j < 4; j++) for (i = 1; i < n; i++) { var t = i / n; if (t > q) break; var wx = px - d * 3 + (j - 1.5) * 10 * s * t * t + sin(t * 8 + f * 10 + j) * 2 - d * t * 10, wy = py - 8 - t * 34 * s; rect(g, wx - 1, wy - 1, 4, 4, '#2a2228'); rect(g, wx, wy, 2, 2, t > q - 0.15 ? W : C4[j]); }
  for (i = -1; i <= 1; i++) { var h = 2 + rnd(3 * hs(i + 2, rnd(f * 16))); rect(g, px + i * 3 - 1, py + 7 - h, 2, h, i ? '#ff8a3a' : '#ffe45c'); }
  B(g, px - 5, py - 4, 10, 8, '#5a3a2a'); rect(g, px - 5, py - 4, 10, 2, '#8a5a3a'); B(g, px - 3, py - 7, 6, 2, '#5a3a2a'); rect(g, px - 1, py - 9, 2, 2, K);
  B(g, px - d * 7 - 1, py - 3, 3, 2, '#5a3a2a'); B(g, px + d * 6 - 1, py - 2, 5, 2, '#7a5434');
}, [0.06, 0.25, 0.6]);
// 심청: 물결 위에 큰 연꽃이 피어난다
var PETW = [6, 7, 5, 3];
piece('lotus', 1, function (g, p, f, x, y, s) {
  var open = ease(u01((f - 0.08) / 0.3)), by = y + 7, pink = p.up ? '#ffc8dc' : '#f8a8c0', i, j, o, pass;
  for (i = 0; i < 2; i++) { var k = (f * 1.5 + i * 0.5) % 1; ring(g, x, y + 6, (10 + 24 * k) * s, (5 + 12 * k) * s, p.lean ? 8 : 14, 2, k > 0.6 ? '#2f6fa8' : '#6ab8e8', i); }
  for (o = 0; o < 2; o++) for (i = 0; i < 8; i++) {
    var a = i * T2 / 8 + T2 / 16; if ((sin(a) < 0) !== !o) continue;
    var r = (3 + 14 * open) * s, lift = (12 - 6 * open) * s, bx = x + cos(a) * r * 0.4, b2 = by + sin(a) * r * 0.2, tx = x + cos(a) * r, ty = by + sin(a) * r * 0.45 - lift;
    for (pass = 0; pass < 2; pass++) for (j = 0; j < 4; j++) { var t = j / 3, w = PETW[j], qx = bx + (tx - bx) * t, qy = b2 + (ty - b2) * t; if (!pass) rect(g, qx - w / 2 - 1, qy - 3, w + 2, 5, '#8a3a5a'); else rect(g, qx - w / 2, qy - 2, w, 3, j > 2 ? W : j > 1 ? '#ffd8e4' : pink); }
  }
  B(g, x - 3, by - 6, 6, 4, '#f0d070'); rect(g, x - 2, by - 6, 1, 1, '#a87a10'); rect(g, x + 1, by - 5, 1, 1, '#a87a10');
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f + hs(i, 5)) % 1; rect(g, x + (hs(i, 9) - 0.5) * 30 * s, y - u * 34 * s, 2, 2, i % 2 ? W : '#ffd8e4'); }
}, [0.06, 0.3, 0.6]);
// 윈리: 큰 스패너가 딸깍딸깍 볼트를 죄고 톱니가 돈다
piece('wrench', 1, function (g, p, f, x, y, s) {
  var st = rnd(f * 9) % 4, a = -PI / 2 + [-0.8, -0.2, 0.5, -0.2][st], ca = cos(a), sa = sin(a), px = x - 5 * s, py = y - 20 - 2 * s, L = 19 * s, gx = x + 13 * s, gy = y - 22, i, o, steel = p.up ? '#f4f8ff' : '#c8ccd6';
  for (o = 0; o < 2; o++) {
    for (i = 2; i <= 8; i++) rect(g, px + ca * L * i / 8 - (o ? 1 : 2), py + sa * L * i / 8 - (o ? 1 : 2), o ? 3 : 5, o ? 3 : 5, o ? (i > 6 ? W : steel) : K);
    for (i = -1; i <= 1; i += 2) rect(g, px + ca * 3 - sa * i * 4 - (o ? 1 : 2), py + sa * 3 + ca * i * 4 - (o ? 1 : 2), o ? 3 : 5, o ? 3 : 5, o ? steel : K);
    rect(g, px + ca * L - (o ? 2 : 3), py + sa * L - (o ? 2 : 3), o ? 5 : 7, o ? 5 : 7, o ? steel : K);
  }
  rect(g, px + ca * L - 1, py + sa * L - 1, 2, 2, K);
  B(g, px - 2, py - 2, 4, 4, '#8a96b0'); rect(g, px - 1, py - 1, 1, 1, W);      // 볼트
  for (i = 0; i < 8; i++) { var b = i * T2 / 8 + st * 0.26; rect(g, gx + cos(b) * 7 * s - 2, gy + sin(b) * 7 * s - 2, 4, 4, K); }
  disc(g, gx, gy, 6 * s, K); for (i = 0; i < 8; i++) { b = i * T2 / 8 + st * 0.26; rect(g, gx + cos(b) * 7 * s - 1, gy + sin(b) * 7 * s - 1, 2, 2, '#e2c058'); } disc(g, gx, gy, 5 * s, '#e2c058'); rect(g, gx - 1, gy - 1, 3, 3, K);
  if ((f * 9) % 1 < 0.35) spark(g, px + 2, py - 2, 3, '#ffe45c');
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var u = (f * 1.2 + hs(i, 6)) % 1; B(g, x + (hs(i, 3) - 0.5) * 34 * s - 1, y - 6 - u * 24 * s, 3, 3, i % 2 ? steel : '#8a96b0'); }
}, [0.06, 0.25, 0.5]);
// ── 신관 · 법사 · 사교 ──
// 쵸파: 노란 알약을 깨물면 큰 뿔이 돋고 벚꽃잎이 흩날린다
piece('rumble', 1, function (g, p, f, x, y, s) {
  var toss = u01(f / 0.18), by = y - 14 - sin(toss * PI) * 14, grow = ease(u01((f - 0.2) / 0.25)), pink = p.up ? '#ffc8dc' : '#f8a8c0', i, j;
  if (grow > 0) for (j = -1; j <= 1; j += 2) {      // 뿔: 줄기 하나에 가지 셋
    var hx = x + j * 5, hy = y - 13, L = rnd(15 * s * grow);
    for (i = 0; i <= L; i += 2) rect(g, hx + j * i * 0.5 - 2, hy - i - 2, 4, 4, K);
    for (i = 0; i < 3; i++) { var t = (i + 1) / 3.4, bx = hx + j * L * t * 0.5, b2 = hy - L * t; if (L * t > 3) { rect(g, bx + j * 2 - 2, b2 - 4, 4, 4, K); rect(g, bx + j * 5 - 2, b2 - 7, 4, 4, K); rect(g, bx + j * 2 - 1, b2 - 3, 2, 2, '#c8986a'); rect(g, bx + j * 5 - 1, b2 - 6, 2, 2, '#e8d0a8'); } }
    for (i = 0; i <= L; i += 2) rect(g, hx + j * i * 0.5 - 1, hy - i - 1, 2, 2, i > L - 3 ? '#e8d0a8' : '#a8784a');
  }
  if (f < 0.2) { B(g, x - 2, by - 2, 5, 5, '#ffe45c'); rect(g, x - 1, by - 1, 2, 2, W); }
  else if (f < 0.4) { B(g, x - 5, by - 2, 3, 4, '#ffe45c'); B(g, x + 3, by - 1, 3, 4, '#ffe45c'); spark(g, x, by, rnd(5 * s), '#ffe45c'); }
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var u = (f * 0.9 + hs(i, 3)) % 1, px = x + (hs(i, 7) - 0.5) * 56 * s + sin(u * 7 + i) * 4, py = y - 34 * s + u * 42 * s; rect(g, px - 1, py - 1, 4, 4, '#a84a6a'); rect(g, px, py, 2, 2, i % 3 ? pink : W); }
}, [0.05, 0.3, 0.5]);
// 전우치: 부적이 비처럼 내려 땅에 붙는다. 붉은 글씨가 달아오른다
function bujeokAt(i, s) { return [(hs(i, 11) - 0.5) * 60 * s, (hs(i, 23) - 0.5) * 30 * s]; }
piece('bujeok', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 4 : 8, hot = f > 0.72 && rnd(f * 40) % 2, i;
  for (i = 0; i < n; i++) {
    var q = u01((f - i * 0.035) / 0.2), o = bujeokAt(i, s), px = x + o[0] + (1 - q) * (i % 2 ? 6 : -6), py = y + 2 + o[1] - (1 - q * q) * 60, w = q < 1 && rnd(f * 30 + i) % 2 ? 2 : 4;
    if (q <= 0) continue;
    B(g, px - w / 2, py - 9, w, 9, hot ? '#fff0a8' : p.up ? '#fff0a8' : '#f0d070'); rect(g, px - w / 2 + (w > 2 ? 1 : 0), py - 8, w > 2 ? 2 : 1, 1, '#c8302e'); rect(g, px - w / 2, py - 6, w, 1, '#c8302e'); rect(g, px - w / 2 + (w > 2 ? 1 : 0), py - 4, w > 2 ? 2 : 1, 2, hot ? '#ff5a4a' : '#c8302e');
    if (q >= 1 && f < i * 0.035 + 0.3) rect(g, px - 4, py, 8, 1, W);
  }
}, [0.02, 0.06, 0.5]);
// 전우치: 붙은 부적이 한꺼번에 터지며 번개가 솟는다
piece('bujeokpop', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 4 : 8, q = ease(f), i, j;
  for (i = 0; i < n; i++) {
    var o = bujeokAt(i, s), px = x + o[0], py = y - 3 + o[1];
    if (f < 0.25) { B(g, px - 3, py - 6, 6, 9, W); spark(g, px, py - 2, rnd(5 * s), '#ffe45c'); }
    else for (j = 0; j < 4; j++) { var a = j * T2 / 4 + i, r = 4 + 16 * q; rect(g, px + cos(a) * r - 1, py + sin(a) * r * 0.7 - 6 * sin(q * PI) - 1, 3, 3, K); rect(g, px + cos(a) * r, py + sin(a) * r * 0.7 - 6 * sin(q * PI), 2, 2, j % 2 ? '#f0d070' : '#c8302e'); }
    if (f < 0.6 && i % 2 === 0) { var zx = px, zy = py - 4; for (j = 0; j < 4; j++) { var nx = px + ((j + rnd(f * 12)) % 2 ? 4 : -4), ny = py - 4 - (j + 1) * 9 * s; dots(g, zx, zy, nx, ny, 3, 3, '#a8780c'); dots(g, zx, zy, nx, ny, 3, 1, j % 2 ? '#fff6a0' : W); zx = nx; zy = ny; } }
  }
}, [0.01, 0.35, 0.2]);
// 퀴리: 빛나는 돌 둘레로 세 겹의 길을 따라 알갱이가 돌고 빛살이 퍼진다
piece('radium', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.15)), R = 24 * s * q, grn = p.up ? '#d6ffe0' : '#8affaa', n = p.lean ? 8 : 14, cy = y - 6, i, j;
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8 + 0.2, k = (f * 2.2 + i * 0.13) % 1, r0 = (8 + 26 * k) * s; rect(g, x + cos(a) * r0 - 1, cy + sin(a) * r0 * 0.8 - 1, 3, 3, k > 0.6 ? '#2a5a3a' : grn); }
  for (j = 0; j < 3; j++) {
    var th = j * PI / 3, ct = cos(th), st = sin(th), e = f * 9 + j * 2.1;
    for (i = 0; i < n; i++) { var t = i * T2 / n, ex = cos(t) * R, ey = sin(t) * R * 0.38; rect(g, x + ex * ct - ey * st - 2, cy + ex * st + ey * ct - 2, 4, 4, '#1b3a2a'); rect(g, x + ex * ct - ey * st - 1, cy + ex * st + ey * ct - 1, 2, 2, grn); }
    var px = cos(e) * R, py = sin(e) * R * 0.38; B(g, x + px * ct - py * st - 1, cy + px * st + py * ct - 1, 3, 3, W);
  }
  disc(g, x, cy, 6 * s, '#1b3a2a'); disc(g, x, cy, 5 * s, rnd(f * 12) % 2 ? grn : '#5ad07a'); rect(g, x - 2, cy - 2, 3, 3, W);
}, [0.03, 0.35, 0.4]);
// 간달프: 치켜든 지팡이가 땅을 내리찍고, 앞에 빛의 벽이 선다
piece('staff', 1, function (g, p, f, x, y, s) {
  var up = f < 0.05, k = u01((f - 0.05) / 0.05), d = p.dx < 0 ? -1 : 1, sx = x + d * 9, base = y + 7 - (up ? 12 : 12 * (1 - k)), L = rnd(30 * s), wall = ease(u01((f - 0.1) / 0.2)), fade = 1 - u01((f - 0.7) / 0.3), i, A = g.globalAlpha;
  if (wall > 0) for (i = -3; i <= 3; i++) {      // 빛의 벽: 앞쪽 반원에 선 기둥 일곱
    var a = Math.atan2(p.dy, p.dx) + i * 0.42, wx = x + cos(a) * 23 * s, wy = y + 6 + sin(a) * 12 * s, h = rnd((26 - abs(i) * 3) * s * wall);
    g.globalAlpha = A * 0.75 * fade; rect(g, wx - 3, wy - h, 7, h, p.up ? '#fff6c0' : '#e8f4ff'); g.globalAlpha = A * fade; rect(g, wx - 1, wy - h - 2, 3, h + 2, W); rect(g, wx - 4, wy - 1, 9, 2, '#8a8a92');
  }
  g.globalAlpha = A;
  B(g, sx - 1, base - L, 2, L, '#7a5434'); rect(g, sx - 1, base - L, 1, L, '#a8784a');
  B(g, sx - 3, base - L - 3, 2, 4, '#7a5434'); B(g, sx + 2, base - L - 3, 2, 4, '#7a5434'); B(g, sx - 1, base - L - 5, 3, 4, W);      // 머리의 흰 돌
  if (!up && f < 0.6) { spark(g, sx, base - L - 3, rnd((4 + 5 * (1 - f)) * s), W); if (f < 0.3) { rect(g, sx - 8, base, 5, 2, W); rect(g, sx + 4, base, 5, 2, W); rect(g, sx - 1, base - 4, 3, 3, W); } }
  else if (up) spark(g, sx, base - L - 3, 3, W);
}, [0.03, 0.3, 0.35]);
// 구미호: 아홉 꼬리가 등 뒤에서 부채처럼 펼쳐져 살랑인다 (몸은 가리지 않게 뿌리 쪽은 비운다)
piece('ninetails', 1, function (g, p, f, x, y, s) {
  var grow = ease(u01(f / 0.25)), n = p.lean ? 6 : 9, k, i, o;
  for (o = 0; o < 2; o++) for (k = 0; k < 9; k++) {
    var th = -PI / 2 + (k - 4) * 0.36 + sin(f * 9 + k * 1.3) * 0.07, L = (33 + (k % 2) * 6 - abs(k - 4) * 1.2) * s * grow, curl = (k - 4) * 0.02 + sin(f * 7 + k) * 0.03, px = x, py = y - 2;
    for (i = 1; i <= n; i++) {
      var t = i / n, a = th + curl * i, z = rnd(1 + sin(Math.pow(t, 1.5) * PI * 0.85) * 4);
      px += cos(a) * L / n; py += sin(a) * L / n * 0.85;
      if (i < 4) continue;
      if (!o) rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#6a3a4a'); else rect(g, px - z / 2, py - z / 2, z, z, t > 0.8 ? W : t > 0.55 ? (p.up ? '#ffe9a0' : '#ffc0d0') : '#f4e8d8');
    }
  }
}, [0.06, 0.3, 0.5]);
// 구미호: 머리 위의 여우 구슬이 둘레의 기운을 빨아들인다
piece('bead', 1, function (g, p, f, x, y, s) {
  var by = y - 26 - 3 * s + sin(f * 10) * 1.5, pink = p.up ? '#ffe9a0' : '#f0a0b8', n = p.lean ? 4 : 8, i;
  for (i = 0; i < n; i++) { var u = 1 - ((f * 1.8 + hs(i, 5)) % 1), a = i * T2 / n + u * 2.5, r = (6 + 34 * u) * s; rect(g, x + cos(a) * r - 1, by + 10 * u + sin(a) * r * 0.6 - 1, 3, 3, '#7a2a4a'); rect(g, x + cos(a) * r, by + 10 * u + sin(a) * r * 0.6, 1, 1, u < 0.3 ? W : pink); }
  ring(g, x, by, 8 * s, 8 * s, p.lean ? 6 : 10, 2, pink, -f * 6);
  disc(g, x, by, 6 * s, '#2a3a7a'); disc(g, x, by, 5 * s, '#8ab8ff'); rect(g, x - 2, by - 3, 3, 3, W);
}, [0.08, 0.3, 0.5]);
// 핸콕: 큰 하트에서 사랑의 빛이 뻗고 하트들이 줄지어 날아간다
var HEART = ['.00.00.', '0330330', '0333330', '.03330.', '..030..', '...0...'];
piece('heartbeam', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 1.8)), l = p.len * q, pink = p.up ? '#ffc8dc' : '#ff9db8', c = [K, K, K, pink], n = p.lean ? 3 : 6, i, A = g.globalAlpha, w = rnd((f < 0.5 ? 8 : 8 * (1 - (f - 0.5) * 1.6)) * s);
  if (w > 0) { g.globalAlpha = A * 0.55; bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, w + 2, '#c85a8a'); g.globalAlpha = A * 0.8; bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, w, pink); bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, max(1, w - 4), W); g.globalAlpha = A; }
  for (i = 0; i < n; i++) { var u = (f * 1.5 + i / n) % 1, d = p.len * u; if (d > l) continue; var o = sin(u * 14 + i) * 4; stamp(g, HEART, [K, K, K, i % 2 ? W : pink], x + p.dx * d - p.dy * o, y - 7 + p.dy * d + p.dx * o, 2); }
  if (f < 0.6) stamp(g, HEART, c, x + p.dx * 9, y - 8 + p.dy * 9, s > 1 ? 4 : 3);
}, [0.03, 0.3, 0.35]);
// 핸콕: 맞은 이가 돌이 되어 굳고, 풀릴 때 금이 가며 부서진다
piece('stone', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.06)), end = u01((f - 0.85) / 0.15), A = g.globalAlpha, i;
  g.globalAlpha = A * 0.6 * q * (1 - end);
  rect(g, x - 6, y - 12, 12, 18, '#6a665c'); rect(g, x - 5, y - 13, 10, 1, '#6a665c'); rect(g, x - 5, y - 11, 10, 16, '#a8a294'); rect(g, x - 5, y - 11, 3, 16, '#c8c2b4'); rect(g, x + 2, y - 2, 3, 7, '#8a8478');
  g.globalAlpha = A * q;
  rect(g, x - 1, y - 9, 1, 5, K); rect(g, x, y - 5, 1, 4, K); rect(g, x + 1, y - 2, 2, 1, K); rect(g, x - 3, y + 1, 2, 1, K);
  rect(g, x - 8, y + 5, 16, 2, '#6a665c'); rect(g, x - 7, y + 4, 4, 1, '#a8a294'); rect(g, x + 3, y + 4, 4, 1, '#a8a294');
  if (end > 0) for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i * T2 / 6 + 0.5; B(g, x + cos(a) * (4 + 10 * end) - 1, y - 4 + sin(a) * (4 + 8 * end) + end * 6 - 1, 3, 3, '#a8a294'); }
  else if (f < 0.12) spark(g, x, y - 6, 4, W);
}, [0.01, 0.02, 0.4]);
// 스쿠나: 손가락을 삼키자 검붉은 기운이 불길처럼 솟는다
piece('finger', 1, function (g, p, f, x, y, s) {
  var k = u01(f / 0.25), fy = y - 16 - (1 - k * k) * 30, aura = sin(u01((f - 0.2) / 0.8) * PI), n = p.lean ? 5 : 9, red = p.up ? '#ff5a4a' : '#c8303a', i;
  if (aura > 0) for (i = 0; i < n; i++) { var a = i * T2 / n + 0.3, h = max(2, rnd((10 + 12 * hs(i, rnd(f * 12))) * s * aura)), xx = x + cos(a) * 11 * s, yy = y + 5 + sin(a) * 5 * s; rect(g, xx - 2, yy - h, 4, h, '#1a1420'); rect(g, xx - 1, yy - h - 2, 2, h, red); rect(g, xx, yy - h - 3, 1, 2, '#ff9a8a'); }
  if (f < 0.3) { B(g, x - 3, fy - 14, 6, 14, '#8a3030'); rect(g, x - 3, fy - 14, 2, 14, '#b85a48'); rect(g, x - 3, fy - 10, 6, 1, '#3a1418'); rect(g, x - 3, fy - 6, 6, 1, '#3a1418'); B(g, x - 3, fy - 18, 6, 4, '#1a1420'); rect(g, x - 2, fy - 18, 2, 1, '#5a4a5a'); }
  else if (f < 0.5) spark(g, x, y - 12, rnd(6 * s), red);
}, [0.03, 0.3, 0.55]);
// 스쿠나: 보이지 않는 칼날이 둘레를 그물처럼 썬다
piece('cuts', 1, function (g, p, f, x, y, s) {
  var R = 27 * s, red = p.up ? '#ff5a4a' : '#c8303a', n = p.lean ? 4 : 6, i, m = 9;
  for (i = 0; i < n; i++) {
    var k = u01((f - i * 0.055) / 0.1); if (k <= 0) continue;
    var dg = i % 2 ? 1 : -1, off = ((i >> 1) - (n / 2 - 1) / 2) * 13 * s, x0 = x - R + off * 0.8, y0 = y - 6 + dg * R * 0.6, x1 = x0 + 2 * R * k, y1 = y0 - dg * 2 * R * 0.6 * k, late = f > 0.55 ? (f - 0.55) * 14 * (i % 2 ? 1 : -1) : 0;
    dots(g, x0, y0 + late, x1, y1 + late, rnd(m * 2 * k) + 2, 4, K); dots(g, x0, y0 + late, x1, y1 + late, rnd(m * 2 * k) + 2, 2, f < i * 0.055 + 0.2 ? W : red);
    if (k < 1) spark(g, x1, y1, 3, W);
  }
}, [0.01, 0.3, 0.4]);
// 무잔: 가시 돋친 검은 채찍이 사방으로 뻗어 휘감는다
piece('whips', 1, function (g, p, f, x, y, s) {
  var ext = ease(u01(f / 0.18)) * (1 - 0.8 * u01((f - 0.7) / 0.3)), nw = p.lean ? 5 : 8, n = p.lean ? 7 : 11, k, i, o;
  for (o = 0; o < 2; o++) for (k = 0; k < nw; k++) {
    var a = k * T2 / nw + 0.3, bend = sin(f * 11 + k * 2) * 0.5, R = (44 + (k % 2) * 6) * s * ext, px = x, py = y - 6;
    for (i = 1; i <= n; i++) {
      var t = i / n, aa = a + bend * t * (k % 2 ? 1 : -1), z = t > 0.8 ? 2 : 3;
      px = x + cos(aa) * R * t; py = y - 6 + sin(aa) * R * t * 0.6;
      if (!o) { rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#0e0a14'); if (i % 3 === 0) { rect(g, px - sin(aa) * 4 - 1, py + cos(aa) * 3 - 1, 2, 2, '#0e0a14'); rect(g, px + sin(aa) * 4 - 1, py - cos(aa) * 3 - 1, 2, 2, '#0e0a14'); } }
      else rect(g, px - z / 2, py - z / 2, z, z, i === n ? W : i % 2 ? (p.up ? '#ff5a4a' : '#a8202a') : '#3a1420');
    }
  }
}, [0.02, 0.2, 0.4]);
// 무잔: 격자 무늬의 천장이 통째로 떨어져 부서진다
piece('ceiling', 1, function (g, p, f, x, y, s) {
  var F = 0.37 / p.dur, k = u01(f / F), q = k * k, top = y - 8 - (1 - q) * 96, hw = rnd(34 * s), hh = rnd(9 * s), br = u01((f - F) / (1 - F)), i, j, A = g.globalAlpha;      // 0.37초에 떨어진다 (둘째 박자에 맞춘다)
  g.globalAlpha = A * (0.12 + 0.3 * k); disc(g, x, y + 5, (14 + 20 * k) * s, K); g.globalAlpha = A;
  for (j = -1; j <= 1; j++) {      // 세 쪽으로 갈라진다
    var ox = j * (hw * 2 / 3) + j * br * 8, oy = br * br * (10 + abs(j) * 4), w = rnd(hw * 2 / 3) - 1, lx = x + ox - w / 2, ty = top + oy;
    B(g, lx, ty, w, hh * 2, '#7a5434'); rect(g, lx + 1, ty + 1, w - 2, hh * 2 - 2, p.up ? '#fff4d8' : '#e8dcc0');
    for (i = 1; i < 3; i++) rect(g, lx + rnd(w * i / 3), ty, 1, hh * 2, '#7a5434'); rect(g, lx, ty + hh, w, 1, '#7a5434'); rect(g, lx, ty + hh * 2, w, 2, '#3a2a1a');
  }
  if (br > 0 && br < 0.8) for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8, r = (16 + 30 * br) * s, z = rnd(6 - br * 4); rect(g, x + cos(a) * r - z / 2, y + 3 + sin(a) * r * 0.45 - br * 6 - z / 2, z, z, i % 2 ? '#d8c8a0' : '#b8a884'); }
  if (br > 0 && br < 0.25) { rect(g, x - hw - 6, y - 4, 6, 2, W); rect(g, x + hw, y - 4, 6, 2, W); }
}, [0.04, 0.3, 0.5]);
// ── 위인마다 ──
var V = {
  arthur: { cast: function (c, gr) { rise(c, '#f6e6a0', gr); put(c, 'excal', c.ux, c.uy, gr, 1.1); }, beat: function (c, i, l, gr) { put(c, 'lightcut', c.ux, c.uy, gr, 0.5, far(c)); sweep(c, '#f6e6a0', '#3a5aa8', i ? 'holy' : 'slash', gr); if (l) bless(c, gr ? 3 : 2, '#f6e6a0', '#3a5aa8', 'shieldUp', gr); } },
  cheok: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { put(c, 'gate', c.cx, c.cy, gr, 1.0); c.fx('arc', { x: c.cx, y: c.cy, r: 20, a0: 0, sw: 6.28, w: 4, c: '#c8ccd6', c2: '#b8282e', dur: 0.4 }); for (var k = 0; k < (c.lite ? 2 : 4); k++) c.at(k * 0.06, function () { c.shape({ k: 'slash', x: c.cx + c.rnd(1), y: c.cy + c.rnd(1), dur: 0.16, c: WHITE }); }); impact(c, c.cx, c.cy, '#c8ccd6', '#b8282e', 32, 'whirl', gr); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#c8ccd6', dur: 1.3 }); } },
  ondal: { cast: function (c, gr) { rise(c, '#c8a050', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'gallop', c.ux, c.uy, gr, 0.95, far(c)); c.ghost(-c.dx, -c.dy, '#c8a050', 0.3, 0.5); sweep(c, '#c8a050', '#5a3a20', 'charge', gr, function (x, y) { c.shape({ k: 'impact', x: x, y: y, dur: 0.14, c: WHITE, r: 5 }); }); c.streak(gr ? 8 : 6, c.ang, '#5a3a20', 0.5, 0.25); } },
  donquixote: { cast: function (c, gr) { rise(c, '#e2c058', gr); put(c, 'spikeaura', c.ux, c.uy, gr, 0.7); c.pose('back', 0.32, 3); }, beat: function (c, i, l, gr) { put(c, 'chip', c.ux, c.uy, gr, 0.8, far(c)); c.ghost(-c.dx, -c.dy, '#e2c058', 0.3, 0.5); sweep(c, '#ffe45c', '#8a7a6a', 'slash', gr, function (x, y) { c.shape({ k: 'slash', x: x, y: y, dur: 0.15, c: WHITE }); }); c.streak(gr ? 8 : 6, c.ang, '#8a7a6a', 0.5, 0.25); c.float(c.ux, c.uy - 1, '재밌군!', GOLD, { life: 0.9 }); } },
  mulan: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); c.pose('back', 0.24, 2); put(c, 'peak', c.cx, c.cy, gr, 1.0); }, beat: function (c, i, l, gr) { if (!i) { c.line(c.ux, c.uy, c.cx, c.cy - 2, '#ff8a3a', { dur: 0.12, w: 1 }); c.hits(function (x, y) { c.burst(x, y - 0.3, ['#ff8a3a', '#ffd060', WHITE], 3, { spd: 30, life: 0.3 }); }, 6); c.light(c.cx, c.cy - 2, 26, '#ff8a3a', 0.6, 0.3).boom('arrow'); } else { put(c, 'avalanche', c.ux, c.uy, gr, 1.3, far(c)); sweep(c, '#e8f4ff', '#a8c8f0', 'frost', gr); c.streak(gr ? 8 : 6, 1.57, '#e8f4ff', 0.5, 0.2); } } },
  jeongpyeonggu: { cast: function (c, gr) { rise(c, '#e8dcc0', gr); }, beat: function (c, i, l, gr) { var L = lineLen(c) + 14; put(c, 'bigeo', c.ux, c.uy, gr, 0.9, far(c)); c.each(function (x, y) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.7, (0.8 * (d * 16 + 8) / L + 0.1) * 0.9), function () { c.burst(x, y - 0.2, ['#c8b890', '#8a8478', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8); c.light(c.cx, c.cy, 30, '#e8dcc0', 0.6, 0.3).shake(0.2).boom('quakeHit'); bless(c, 2, '#e8dcc0', '#8ab8e8', 'shieldUp', gr); } },
  seonnyeo: { cast: function (c, gr) { rise(c, '#f0b8c8', gr); c.pose('rise', 0.4, 5); put(c, 'robe', c.ux, c.uy, gr, 1.3); if (!c.lite) c.fx('wi_feather', { x: c.ux, y: c.uy, n: 8, c: '#f8e0e8', c2: '#cfe8f4', dur: 1.4 }); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 26, a0: 0, sw: 6.28, w: 3, c: '#f0b8c8', c2: '#cfe8f4', dur: 0.6 }); impact(c, c.ux, c.uy, '#f0b8c8', '#cfe8f4', 40, 'holy', gr); bless(c, 2, '#cfe8f4', '#f0b8c8', 'heal', gr); } },
  aladdin: { cast: function (c, gr) { rise(c, '#8ab8f0', gr); put(c, 'carpet', c.ux, c.uy, gr, 0.8, far(c)); }, beat: function (c, i, l, gr) { put(c, 'lamp', c.ux, c.uy, gr, 1.6); sweep(c, '#8ab8f0', '#e2c058', 'swoosh', gr); c.streak(gr ? 8 : 6, c.ang, '#e2c058', 0.5, 0.25); } },
  earhart: { cast: function (c, gr) { rise(c, '#e8504a', gr); c.ghost(-c.dx, -c.dy, '#c8302e', 0.4, 0.6); put(c, 'wings', c.ux, c.uy, gr, 0.9); }, beat: function (c, i, l, gr) { put(c, 'volley', c.ux, c.uy, gr, 0.45, far(c, { beat: i })); c.each(function (x, y) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.3, d * 0.03), function () { c.burst(x, y - 0.2, ['#c8302e', WHITE], 2, { spd: 30, life: 0.25 }); }); }, 9); c.hits(function (x, y) { c.shape({ k: 'slash', x: x, y: y, dur: 0.14, c: WHITE }); }, 3); c.light(c.cx, c.cy, 24, '#e8504a', 0.5, 0.2).shake(0.14).boom('arrow'); if (l && !c.lite) c.fx('wi_feather', { x: c.cx, y: c.cy, n: 8, c: '#c8302e', c2: '#e8504a', dur: 1.2 }); } },
  hook: { cast: function (c, gr) { rise(c, '#e8e8e8', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'smokesnake', c.ux, c.uy, gr, 0.6, to(c)); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 16, c: '#e8e8e8', dur: 0.8 }); c.burst(c.cx, c.cy - 0.3, ['#f0f0f0', '#c8ccd6'], 6, { spd: 24, life: 0.4 }); c.shake(0.14).boom('slash'); } else { put(c, 'jitte', c.cx, c.cy, gr, 0.7); oneHit(c, '#c8ccd6', '#a8202a', 'slash', gr); } } },
  sindbad: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 6, c: '#bfe8ff', dur: e.dur + 0.2 }); put(c, 'iceblock', c.cx, c.cy, gr, e.dur); }, beat: function (c, i, l, gr) { put(c, 'icefield', c.cx, c.cy, gr, 2.0); c.fx('crack', { x: c.cx, y: c.cy, r: 26, n: 8, c: '#bfe8ff', dur: 1.4 }); impact(c, c.cx, c.cy, '#bfe8ff', '#4aa8d8', 44, 'quakeHit', gr); } },
  popeye: { cast: function (c, gr) { rise(c, '#5ac8f0', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'cola', c.ux, c.uy, gr, 0.6); c.burst(c.ux, c.uy - 0.6, ['#7a4a2c', '#5ac8f0', WHITE], 8, { up: 40, spd: 20, life: 0.5 }); c.float(c.ux, c.uy - 1, '콜라!', '#5ac8f0', { life: 0.9 }); c.boom('heal'); } else { put(c, 'chainfist', c.ux, c.uy, gr, 0.6, to(c)); c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.25, c: WHITE, r: 11 }); impact(c, c.cx, c.cy, '#e8c090', '#2a3a6a', 34, 'punch', gr); c.streak(gr ? 8 : 6, c.ang, '#aab4c8', 0.4, 0.25); } } },
  anyongbok: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); }, beat: function (c, i, l, gr) { put(c, 'wave', c.ux, c.uy, gr, 0.9, far(c)); sweep(c, '#4aa8d8', '#e8f4ff', 'water', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); c.streak(gr ? 8 : 6, c.ang, '#bfe8ff', 0.5, 0.25); } },
  gwonyul: { cast: function (c, gr) { rise(c, '#c8b890', gr); c.fx('wi_flag', { x: c.ux, y: c.uy, c: '#f2eee4', c2: '#2f4f8a', dur: 1.4 }); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 0, c: '#c8b890', dur: e.dur + 0.2 }); put(c, 'apron', c.cx, c.cy, gr, e.dur + 1.0, { t0: e.dur }); }, beat: function (c, i, l, gr) { for (var k = 0; k < 3; k++) c.burst(c.cx + c.rnd(1.6), c.cy + c.rnd(1.2), ['#8a8478', '#c8b890', WHITE], 4, { spd: 30, life: 0.3 }); c.light(c.cx, c.cy, 30, '#c8b890', 0.6, 0.25).shake(0.16).boom('quakeHit'); if (l) { c.at(0.1, function () { impact(c, c.cx, c.cy, '#c8b890', '#2f4f8a', 34, 'quakeHit', gr); }); bless(c, 2, '#c8b890', '#2f4f8a', 'shieldUp', gr); } } },
  hector: { cast: function (c, gr) { rise(c, '#b8864a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'aircrack', c.ux, c.uy, gr, 1.1); c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#bfe8ff', dur: 1.4 }); impact(c, c.ux, c.uy, '#e8f4ff', '#2f7ab8', 38, 'quakeHit', gr); bless(c, 2, '#b8864a', '#e2c058', 'shieldUp', gr); } },
  lancelot: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'spear', c.ux, c.uy, gr, 0.7, far(c)); c.ghost(-c.dx, -c.dy, '#3a2a5a', 0.3, 0.5); sweep(c, '#e2e8f0', '#8a5ad8', 'charge', gr); c.hits(function (x, y) { put(c, 'pin', x, y, gr, 1.5); }, c.lite ? 2 : 4); c.streak(gr ? 8 : 6, c.ang, '#8a5ad8', 0.5, 0.25); } },
  spartacus: { cast: function (c, gr) { rise(c, '#ffe45c', gr); c.pose('sink', 0.25, 3); put(c, 'titanbolt', c.ux, c.uy, gr, 0.6); }, beat: function (c, i, l, gr) { put(c, 'twinblade', c.ux, c.uy, gr, 0.7); impact(c, c.ux, c.uy, '#c8ccd6', '#8a5a3a', 38, 'whirl', gr); bless(c, 3, '#f0d070', '#c8a050', 'shout', gr); } },
  yangmanchun: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.24, 2); put(c, 'rampart', c.ux, c.uy, gr, 1.1); }, beat: function (c, i, l, gr) { put(c, 'longarrow', c.ux, c.uy, gr, 0.9, to(c)); c.at(0.2, function () { impact(c, c.cx, c.cy, '#e2c058', '#9a2a2a', 26, 'arrow', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 12, sides: 0, c: '#c8302e', dur: 1.0 }); }); } },
  legolas: { cast: function (c, gr) { rise(c, '#8ad07a', gr); c.pose('back', 0.2, 2); put(c, 'elfbow', c.ux, c.uy, gr, 0.8); }, beat: function (c, i, l, gr) { var P = []; c.hits(function (x, y) { P.push([(x - c.ux) * 16, (y - c.uy) * 16]); }, 5); if (P.length) put(c, 'arrows', c.ux, c.uy, gr, 0.45, { pts: P, beat: i, x1: c.cx, y1: c.cy }); c.hits(function (x, y, k) { c.at(0.16 + k * 0.02, function () { c.burst(x, y - 0.2, ['#8ad07a', WHITE], 3, { spd: 30, life: 0.3 }); c.ring(x, y, 7, '#8ad07a', { w: 1, dur: 0.25 }); }); }, 5); c.light(c.ux, c.uy, 22, '#8ad07a', 0.5, 0.2).boom('arrow'); } },
  odysseus: { cast: function (c, gr) { rise(c, '#5ad06a', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'flare', c.ux, c.uy, gr, 1.5, to(c)); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 22, c: '#8ae09a', dur: 1.6 }); c.burst(c.cx, c.cy - 0.2, ['#5ad06a', '#8ae09a', WHITE], 8, { spd: 36, life: 0.4 }); c.light(c.cx, c.cy - 2, 30, '#5ad06a', 0.6, 0.8).shake(0.2).boom('quakeHit'); } else { put(c, 'ambush', c.cx, c.cy, gr, 0.6); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.shape({ k: 'slash', x: x, y: y, dur: 0.18, c: WHITE }); }); }, 6); impact(c, c.cx, c.cy, '#c8a050', '#2f4f8a', 30, 'slash', gr); } } },
  brucelee: { cast: function (c, gr) { rise(c, '#f0c830', gr); put(c, 'ripple', c.ux, c.uy, gr, 1.2); c.float(c.ux, c.uy - 1, '아뵤!', '#f0c830', { life: 0.8 }); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); if (!l) { put(c, 'kick', c.cx, c.cy, gr, 0.3, { beat: i }); c.burst(c.cx, c.cy - 0.2, ['#f0c830', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.1).boom('punch'); } else { put(c, 'inch', c.cx, c.cy, gr, 0.7); c.fx('shock', { x: c.cx, y: c.cy, r: 18, c: '#f0c830', c2: WHITE, w: 2, dur: 0.3, inward: 1 }); impact(c, c.cx, c.cy, '#f0c830', '#141216', 32, 'punch', gr); } } },
  choibaedal: { cast: function (c, gr) { rise(c, '#5aff9a', gr); c.pose('sink', 0.4, 3); put(c, 'cowl', c.ux, c.uy, gr, 0.9); }, beat: function (c, i, l, gr) { put(c, 'smash', c.ux, c.uy, gr, 0.8, to(c)); c.lunge(c.dx, c.dy); c.fx('crack', { x: c.cx, y: c.cy, r: 18, n: 7, c: '#f0ece2', dur: 1.4 }); impact(c, c.cx, c.cy, '#f0ece2', '#5aff9a', 38, 'quakeHit', gr); c.streak(gr ? 8 : 6, c.ang, '#e8fff0', 0.5, 0.3); } },
  ali: { cast: function (c, gr) { rise(c, '#f0d070', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'pray', c.ux, c.uy, gr, 0.7); c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#f0ece2', a: 0.35, dur: 1.0 }); c.boom('shieldUp'); return; } c.lunge(c.dx, c.dy); if (!l) { put(c, 'palm', c.cx, c.cy, gr, 0.5, { beat: i }); c.burst(c.cx, c.cy - 0.2, ['#f0d070', WHITE], 4, { spd: 40, life: 0.25 }); c.shake(0.14).boom('punch'); } else { put(c, 'bigfist', c.cx, c.cy, gr, 0.6); impact(c, c.cx, c.cy, '#f0d070', '#c8302e', 30, 'punch', gr); } } },
  kenshiro: { cast: function (c, gr) { rise(c, gr ? '#e8504a' : '#4aa8ff', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); put(c, 'flurry', c.cx, c.cy, gr, l ? 0.6 : 0.3, { beat: i, fin: l }); c.burst(c.cx, c.cy - 0.2, gr ? ['#1a1420', '#e8504a', WHITE] : ['#1e3a8a', '#4aa8ff', WHITE], 4, { spd: 40, life: 0.2 }); c.shake(0.12).boom('punch'); if (l) { c.fx('shock', { x: c.cx, y: c.cy, r: 20, c: gr ? '#e0342c' : '#4aa8ff', c2: WHITE, w: 2, dur: 0.4 }); c.float(c.cx, c.cy - 1, '늦게 터진다', '#e8504a', { life: 1.0 }); } } },
  leejema: { cast: function (c, gr) { rise(c, '#e8dcc8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#2a3a6a', dur: 1.0 }); put(c, 'yaktang', c.ux, c.uy, gr, 1.4); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 28, sides: 4, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#e8dcc8', '#7ad08a', 'heal', gr); c.hits(function (x, y, k) { c.burst(x, y - 0.5, [C4[k % 4], WHITE], 2, { up: 24, grav: -8, spd: 8, life: 0.7 }); }, 8); } },
  simcheong: { cast: function (c, gr) { rise(c, '#f8c8d4', gr); c.fx('stain', { x: c.ux, y: c.uy, r: 18, c: '#4a8ac8', dur: 1.2 }); put(c, 'lotus', c.ux, c.uy, gr, 1.6); }, beat: function (c, i, l, gr) { c.fx('column', { x: c.ux, y: c.uy, w: 10, h: 50, c: '#f8c8d4', a: 0.6, dur: 0.8 }); allyGlow(c, '#f8c8d4', '#5a9a4a', 'heal', gr); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#f8a8c0', '#ffd8e4'], 2, { up: 20, grav: -6, spd: 10, life: 0.7 }); }, 8); } },
  schweitzer: { cast: function (c, gr) { rise(c, '#f0ece2', gr); put(c, 'wrench', c.ux, c.uy, gr, 1.2); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 30, sides: 0, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#f0ece2', '#7ad08a', 'heal', gr); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#c8ccd6', '#ffe45c'], 2, { up: 20, spd: 14, life: 0.5 }); }, 8); } },
  chopper: { cast: function (c, gr) { rise(c, '#e888a8', gr); c.pose('hop', 0.3, 5); put(c, 'rumble', c.ux, c.uy, gr, 1.3); c.float(c.ux, c.uy - 1, '럼블!', '#e888a8', { life: 0.8 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#e888a8', '#3a6ac8', 'heal', gr); c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#e888a8', a: 0.3, dur: 1.0 }); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#f8a8c0', WHITE], 2, { up: 20, grav: -6, spd: 10, life: 0.7 }); }, 8); } },
  jeonwoochi: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 3, w: 22, c: '#f4efe2', dur: 1.2 }); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'bujeok', c.cx, c.cy, gr, 0.85); c.at(0.18, function () { c.burst(c.cx, c.cy - 0.2, ['#f0d070', '#c8302e', WHITE], 8, { spd: 30, life: 0.3 }); }); c.light(c.cx, c.cy, 30, '#f0d070', 0.6, 0.4).boom('runeTick'); } else { put(c, 'bujeokpop', c.cx, c.cy, gr, 0.6); impact(c, c.cx, c.cy, '#f0d070', '#c8302e', 36, 'thunderBig', gr); c.fx('stain', { x: c.cx, y: c.cy, r: 26, c: '#3a2a1a', dur: 1.4 }); } } },
  curie: { cast: function (c, gr) { rise(c, '#8affaa', gr); }, beat: function (c, i, l, gr) { put(c, 'radium', c.cx, c.cy, gr, 1.4); c.fx('stain', { x: c.cx, y: c.cy, r: 30, c: '#3a8a5a', dur: 1.8 }); impact(c, c.cx, c.cy, '#8affaa', '#2a5a3a', 38, 'curse', gr); } },
  gandalf: { cast: function (c, gr) { rise(c, '#fffff0', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'staff', c.ux, c.uy, gr, 1.3); c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#fffff0', dur: 1.4 }); impact(c, c.ux, c.uy, '#fffff0', '#8a8a92', 42, 'holy', gr); bless(c, 2, '#fffff0', '#8a8a92', 'shieldUp', gr); c.float(c.ux, c.uy - 1.2, '지나갈 수 없다!', WHITE, { life: 1.0 }); } },
  gumiho: { cast: function (c, gr) { rise(c, '#f0a0b8', gr); put(c, 'ninetails', c.ux, c.uy, gr, 1.2); }, beat: function (c, i, l, gr) { put(c, 'bead', c.ux, c.uy, gr, 1.1); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(x, y, c.ux, c.uy - 1.4, '#f0a0b8', { dur: 0.3, w: 1 }); }); }, c.lite ? 3 : 6); impact(c, c.ux, c.uy, '#f0a0b8', '#c8302e', 38, 'dark', gr); } },
  medusa: { cast: function (c, gr) { rise(c, '#ff9db8', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { put(c, 'heartbeam', c.ux, c.uy, gr, 0.8, far(c)); sweep(c, '#ff9db8', '#a8a294', 'curse', gr); c.hits(function (x, y) { put(c, 'stone', x, y, gr, 3.0); }, c.lite ? 3 : 5); } },
  jekyll: { cast: function (c, gr) { rise(c, '#c8303a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'finger', c.ux, c.uy, gr, 0.7); c.burst(c.ux, c.uy - 0.5, ['#c8303a', '#1a1420'], 10, { up: 30, spd: 20, life: 0.5 }); c.ghost(0, 0, '#1a1420', 0.4, 0.5); c.boom('dark'); } else { put(c, 'cuts', c.ux, c.uy, gr, 0.6); c.fx('arc', { x: c.ux, y: c.uy, r: 16, a0: 0, sw: 6.28, w: 4, c: '#1a1420', c2: '#c8303a', dur: 0.35 }); impact(c, c.ux, c.uy, '#c8303a', '#1a1420', 30, 'slash', gr); } } },
  phantom: { cast: function (c, gr) { rise(c, '#f4f0ea', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'whips', c.ux, c.uy, gr, 0.9); c.hits(function (x, y) { c.line(c.ux, c.uy, x, y, '#1a1420', { dur: 0.3, w: 1 }); }, 4); c.fx('shock', { x: c.ux, y: c.uy, r: 50, c: '#a8202a', c2: '#1a1420', w: 2, dur: 0.5 }); c.light(c.ux, c.uy, 30, '#a8202a', 0.5, 0.4).boom('dark'); c.at(0.53, function () { put(c, 'ceiling', c.ux, c.uy, gr, 0.8); }); } else { impact(c, c.ux, c.uy, '#8a7a6a', '#a8202a', 42, 'quakeHit', gr); c.fx('crack', { x: c.ux, y: c.uy, r: 28, n: 8, c: '#e8dcc0', dur: 1.4 }); } } }
};
for (var k in V) V0[k] = V[k];
DS.WI3_IDS.forEach(function (id) {
  var w = DS.WI[id]; if (!w) return;
  ['', '_x'].forEach(function (sfx) {
    var sid = 'w_' + id + sfx, S = DS.SKILLS[sid]; if (!S) return;
    var Hh = V0[S.vfx] || V0[H.fallback(S)], gr = !!sfx;
    var F = { cast: function (c) { con(c); Hh.cast(c, gr); }, beat: function (c, i, l) { Hh.beat(c, i, l, gr); } };
    if (Hh.mark) F.mark = function (c, e) { Hh.mark(c, e, gr); };
    if (Hh.chain) F.chain = function (c, a, b, n) { Hh.chain(c, a, b, n); };
    if (gr) F.tier = 5;
    X.reg(sid, F);
  });
});
// ── 새 효과의 사건 → 연출 ──
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
var WISHT = { hp: '모두 낫는다', atk: '힘이 솟는다', hit: '한 번 더' };
function ev3(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiWish': c = ctxOf(V, e.id); if (c) (e.ks || []).forEach(function (k, i) { c.at(i * 0.3, function () { c.float(c.ux, c.uy - 1.4 - i * 0.4, WISHT[k] || '', '#8ab8f0', { life: 1.0 }); }); }); break;
    case 'wiDoom': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) put(c, 'latecore', p[0], p[1], /_x$/.test(c.id), Math.min(5, e.dur || 3)); break;
    case 'wiDoomEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { var hot = /_x$/.test(c.id) ? '#e0342c' : '#7ab0ff'; put(c, 'lateburst', p[0], p[1], /_x$/.test(c.id), 0.5); c.fx('shock', { x: p[0], y: p[1], r: 22, c: hot, c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, [hot, WHITE], 10, { spd: 44, life: 0.35 }); } break;
    case 'wiSummonAt': c = ctxOf(V, e.id); if (c) c.burst(e.x, e.y - 0.3, ['#c8a050', WHITE], 8, { spd: 36, life: 0.4 }); break;
  }
}
var fr0 = VP.frame;
// 5.39.0: 사건은 frame 뒤에 훑는다 (둘째 묶음 wi_fx2.js 와 같다). 한순간에 풀리는 기술은 사건이 'skill' 과 같은 틱에 와서,
//   앞에서 훑으면 아직 그 기술의 연출 맥락(skLast)이 없어 그림과 소원의 글이 빠졌다.
VP.frame = function (dt, evs) {
  var late = null, i, e, t, r;
  if (evs && evs.length) {
    for (i = 0; i < evs.length; i++) { e = evs[i]; t = e && e.t; if (t === 'wiWish' || t === 'wiDoom' || t === 'wiDoomEnd' || t === 'wiSummonAt') (late || (late = [])).push(e); }
  }
  r = fr0.apply(this, arguments);
  if (late && this.skLast) for (i = 0; i < late.length; i++) { try { ev3(this, late[i]); } catch (x) { if (DS.DEBUG) throw x; } }
  return r;
};
})();
