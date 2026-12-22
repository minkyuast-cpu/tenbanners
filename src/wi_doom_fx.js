// 「둠스데이」 서른 명의 필살기 연출. 한눈에 그 사람인 줄 알도록 저마다 다른 그림을 쓴다.
// 틀은 새벽 영웅(wi_dawn_fx.js)과 같다. 조각마다 시계 하나로 멈춤과 배속을 따르고, 작은 그림에 어두운 테를 둬 밝은 바닥에서도 읽힌다.
// 각성은 그리는 수를 늘리지 않는다. 빛깔이 진해지고 크기만 커진다. 그림만 더하고 숫자와 글은 건드리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V = DS.WI_VFX, VX = DS.VX || {};
if (!X || !H || !V || !DS.WI_DOOM_IDS) return;
var R = H.rect, W = '#fffff1', D = '#201531', GOLD = '#f2c84a', STEEL = '#68738e', T = Math.PI * 2, sin = Math.sin, cos = Math.cos, E = X.ease, hs = X.hs;
var seen = {};      // 시험이 읽는다: 그 사람의 그림이 실제로 그려진 횟수
DS.WI_DOOM_FX = { seen: seen, kinds: {} };
// ── 그리는 도구 ──
function SM() { return !!(VX.sm && VX.sm()); }      // 새 그림 모드에서는 고리와 선을 한 획으로 긋는다 (skfx.js 와 같은 결)
function O(g, x, y, w, h, col, edge) { R(g, x - 1, y - 1, w + 2, h + 2, edge); R(g, x, y, w, h, col); }      // 테가 있는 네모
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
// 같은 빛깔이 이어진 가로줄은 한 번에 그린다
function stamp(g, rows, ink, x, y, s, flip) {
  var dx = flip ? -s : s, left = x - rows[0].length * dx / 2, top = y - rows.length * s / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) {
    row = rows[i];
    for (j = 0; j < row.length; j = k) {
      for (k = j + 1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left + j * dx, top + i * s, (k - j) * dx, s, ink[row[j]]);
    }
  }
}
function dots(g, x, y, rx, ry, n, s, ca, cb, ph, span) {      // 타원 위의 점 (두 빛깔을 번갈아)
  var sp = span || T, i, a;
  for (i = 0; i < n; i++) { a = (ph || 0) + sp * i / n; R(g, x + cos(a) * rx - s / 2, y + sin(a) * ry - s / 2, s, s, i % 2 ? cb : ca); }
}
// 고리나 호 하나. edge 를 주면 어두운 밑획을 먼저 긋는다
function ring(g, x, y, rx, ry, w, col, edge, a0, a1) {
  if (rx < 0.5 || ry < 0.3) return;
  if (a0 == null) { a0 = 0; a1 = T; }
  if (!SM()) { dots(g, x, y, rx, ry, Math.max(4, Math.round((rx + ry) * (a1 - a0) / T * 0.9)), Math.max(1, Math.round(w)), col, col, a0, a1 - a0); return; }
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.lineCap = 'round';
  if (edge) { g.lineWidth = w + 1.6; g.strokeStyle = edge; g.stroke(); }
  g.lineWidth = w; g.strokeStyle = col; g.stroke();
}
function blob(g, x, y, rx, ry, col) {      // 속을 채운 둥근 덩이
  if (rx < 0.5 || ry < 0.5) return;
  if (!SM()) { R(g, x - rx * 0.5, y - ry * 0.87, rx, ry * 1.74, col); R(g, x - rx * 0.87, y - ry * 0.5, rx * 1.74, ry, col); return; }
  g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, T); g.fill();
}
function line(g, x0, y0, x1, y1, w, col, edge) {      // 곧은 선 하나 (view.js 의 pxLine: 새 그림에서는 한 획, 픽셀 그림에서는 점줄)
  if (!VX.pxLine) return;
  if (edge) { g.fillStyle = edge; VX.pxLine(g, x0 - 1, y0 - 1, x1 - 1, y1 - 1, w + 2); }
  g.fillStyle = col; VX.pxLine(g, x0, y0, x1, y1, w);
}
function path(g, x0, y0, x1, y1, n, s, col) {      // 두 점 사이의 점줄
  for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; R(g, x0 + (x1 - x0) * t - s / 2, y0 + (y1 - y0) * t - s / 2, s, s, col); }
}
function bolt(g, x0, y0, x1, y1, n, amp, sd, edge, col, w) {      // 꺾이는 번개나 금. 씨앗이 같으면 같은 꼴이다
  var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L, py = dx / L, ax = x0, ay = y0, i, t, j, bx, by;
  for (i = 1; i <= n; i++) {
    t = i / n; j = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0; bx = x0 + dx * t + px * j; by = y0 + dy * t + py * j;
    line(g, ax, ay, bx, by, w || 1, col, edge); ax = bx; ay = by;
  }
}
function beam(g, x, y, dx, dy, l0, l1, w, col) {      // 굵은 빛줄기. 가로세로로 곧으면 네모 하나로 끝낸다
  if (l1 <= l0 || w < 0.5) return;      // 사라지는 빛줄기의 굵기가 0 에 가까워도 비스듬한 줄의 걸음 수가 늘지 않게 한다
  if (Math.abs(dy) < 0.02) R(g, x + Math.min(dx * l0, dx * l1), y - w / 2, l1 - l0, w, col);
  else if (Math.abs(dx) < 0.02) R(g, x - w / 2, y + Math.min(dy * l0, dy * l1), w, l1 - l0, col);
  else for (var l = l0, st = Math.max(2, w); l < l1; l += st) R(g, x + dx * l - w / 2, y + dy * l - w / 2, st, st, col);
}
function hollow(g, x, y, w, h, col) { R(g, x, y, w, 2, col); R(g, x, y + h - 2, w, 2, col); R(g, x, y, 2, h, col); R(g, x + w - 2, y, 2, h, col); }
function unit(p) { var L = Math.sqrt(p.fx0 * p.fx0 + p.fy0 * p.fy0) || 1; p.ux = p.fx0 / L; p.uy = p.fy0 / L; }      // 쓰는 이 쪽의 방향 (조각을 만들 때 한 번만 셈한다)
// ── 틀 ──
// target: self 제자리 · line 곧은 줄 · tile 겨눈 칸 · one 적 하나 · multi 맞는 칸마다.
// opt: cast 시전 때 제자리에 한 조각 · mark 예고 때 한 조각 · hits 맞은 이마다 작은 조각 · end 옮겨 간 자리에 한 조각 · ghost 잔상 · soft 흔들지 않는다
function fxdef(id, pal, hot, sound, pose, target, opt, draw) {
  var ink = [[D, pal[0], pal[1], pal[2], W], [D, hot[0], hot[1], hot[2], W]], name = 'wi_doom_' + id;
  DS.WI_DOOM_FX.kinds[id] = name;
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    var a = g.globalAlpha = X.env(f, 0.08, 0.22);
    seen[id] = (seen[id] || 0) + 1;
    draw(g, p, p.still ? 0.48 : f, x, y, p.ink, a);
    g.globalAlpha = 1;
  } });
  // sign: 0 본 그림 · 1 미리 보이는 그림 · 2 옮겨 간 자리 · 3 맞은 이의 작은 그림. 틀이 k · ox · oy 를 제 뜻으로 쓰므로 그 이름은 피한다
  function emit(c, x, y, up, sign, n, dur, d) {
    var p = c.fx(name, { x: x, y: y, up: up, sign: sign, still: c.calm, lean: c.lite, z: up ? 1.25 : 1, ink: ink[up ? 1 : 0],
      dx: c.dx, dy: c.dy, reach: Math.max(1, c.tiles.length) * 16 - 2, n: n, fx0: (c.ux - x) * 16, fy0: (c.uy - y) * 16, dur: dur, d: d || 0 });
    if (p) unit(p);
  }
  var art = V['doom_' + id] = {
    cast: function (c, up) {
      var col = ink[up ? 1 : 0][1];
      c.dim(up ? 1.3 : 0.92).castPose(col).light(c.ux, c.uy, 29, col, 0.55, 0.46);
      if (!c.calm) c.pose(pose, 0.36, up ? 5 : 3);
      if (opt.cast) emit(c, c.ux, c.uy, up, 1, 0, 0.6);
    },
    mark: opt.mark ? function (c, e, up) { emit(c, c.cx, c.cy, up, 1, 0, (e.dur || 0.4) + 0.08); } : null,
    beat: function (c, i, last, up) {
      var col = ink[up ? 1 : 0], own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, k;
      if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, 0, i + j, 0.85, j * 0.07); }, 4);
      else emit(c, x, y, up, 0, i, 0.9);
      if (opt.hits) c.hits(function (tx, ty, j) { if (Math.abs(tx - c.ux) + Math.abs(ty - c.uy) > 0.5) emit(c, tx, ty, up, 3, j, 0.9, 0.1 + j * 0.05); }, 4);
      if (opt.end && c.u && last) emit(c, c.u.x, c.u.y, up, 2, i, 0.6, 0.3);
      if (opt.ghost && last && !c.calm) for (k = 1; k <= 2; k++) c.ghost(opt.ghost === 'at' ? (c.cx - c.ux) * k / 2 : c.dx * k * 1.6, opt.ghost === 'at' ? (c.cy - c.uy) * k / 2 : c.dy * k * 1.6, col[1], 0.5, 0.4);
      c.light(x, y, up ? 43 : 32, col[1], 0.7, 0.55).boom(sound);
      if (last && !opt.soft) c.shake(up ? 0.26 : 0.15).stop(up ? 0.05 : 0.025);
      if (up && last) c.wash(col[1], 0.07, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [col[1], col[3], W], 5, { spd: 36, up: 20, life: 0.42 }); }, c.lite ? 4 : 6);
    }
  };
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix, F;
    if (!DS.SKILLS[sid]) return;
    F = { tier: up ? 5 : 4, doom: id,
      cast: function (c) { H.con(c); art.cast(c, up); },
      beat: function (c, i, last) { art.beat(c, i, last, up); } };
    if (art.mark) F.mark = function (c, e) { art.mark(c, e, up); };
    X.reg(sid, F);
  });
}
// ── 보병 ──
// 버키. 쇠팔이 판금을 늘이며 뻗어 나가 꽂히고, 맞은 자리에서 불티가 둥글게 튄다.
fxdef('bucky', ['#c9d2e4', '#7f8aa6', '#e0413a'], ['#f2f6ff', '#9fb0d8', '#ff5a3a'], 'punch', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.6)), sx = x + p.fx0 * 0.85, sy = y - 6 + p.fy0 * 0.85, hx = sx + (x - sx) * q, hy = sy + (y - 6 - sy) * q, i, r, a;
  line(g, sx, sy, hx, hy, 3 * K, c[2], c[0]);
  for (i = 4; i >= 1; i--) O(g, hx + (sx - hx) * i / 5 - 2 * K, hy + (sy - hy) * i / 5 - 2 * K, 4 * K, 4 * K, i % 2 ? c[2] : c[1], c[0]);
  O(g, hx + (sx - hx) * 0.8 - 1, hy + (sy - hy) * 0.8 - 1, 3, 3, c[3], c[0]);      // 어깨의 붉은 점
  O(g, hx - 4 * K, hy - 4 * K, 8 * K, 8 * K, c[1], c[0]); R(g, hx - 4 * K, hy - 4 * K, 8 * K, 2, c[4]); R(g, hx - 4 * K, hy + K, 8 * K, 1, c[2]); R(g, hx - 4 * K, hy + 3 * K - 1, 8 * K, 1, c[2]);
  if (q >= 0.99) { r = (f - 0.38) * 36 * K + 6; ring(g, x, y - 6, r, r * 0.7, 1.5, c[4], c[0]); for (i = 0; i < 6; i++) { a = i * T / 6; O(g, x + cos(a) * (r + 4) - 1, y - 6 + sin(a) * (r + 4) * 0.7 - 1, 2, 2, i % 2 ? c[4] : c[3], c[0]); } }
});
// 레드 가디언. 붉은 둥근 방패가 몸째로 밀고 나간다. 뒤로 먼지 줄이 남는다.
fxdef('redg', ['#d8322c', '#7a1c20', '#e9d9b8'], ['#ff4a3a', '#a01c2a', '#ffd98a'], 'charge', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 1.5)), l = p.reach * q, sx = x + p.dx * l, sy = y - 5 + p.dy * l, i, s;
  for (i = 1; i <= 3; i++) { s = (i - 2) * 6; line(g, sx - p.dx * (11 + i * 2) - p.dy * s, sy - p.dy * (11 + i * 2) + p.dx * s, sx - p.dx * (22 + i * 4) - p.dy * s, sy - p.dy * (22 + i * 4) + p.dx * s, 1.5, i % 2 ? c[4] : c[3], c[2]); }
  blob(g, sx, sy, 9 * K, 9 * K, c[0]); blob(g, sx, sy, 8 * K, 8 * K, c[1]); blob(g, sx, sy, 5.5 * K, 5.5 * K, c[4]); blob(g, sx, sy, 3.5 * K, 3.5 * K, c[1]);
  R(g, sx - 2, sy - 1, 5, 2, c[4]); R(g, sx - 1, sy - 3, 2, 5, c[4]);
  for (i = 0; i < 3; i++) R(g, sx - p.dx * 12 + (i - 1) * 4, sy + 9 - f * 5 * (i + 1), 2, 2, c[3]);
});
// 울버린. 발톱 세 줄이 비스듬히 긋고, 곧바로 반대쪽에서 다시 긋는다.
fxdef('wolvie', ['#eef2fa', '#8f9ab8', '#ffd23f'], ['#fff0c0', '#ff7a2a', '#ff3b2a'], 'slash', 'back', 'self', {}, function (g, p, f, x, y, c, a0) {
  var K = p.z, set, q, d, j, x0, y0;
  for (set = 0; set < 2; set++) {
    q = Math.min(1, (f - set * 0.42) * 4); if (q <= 0) continue;
    d = set ? -1 : 1; g.globalAlpha = a0 * (set || f < 0.5 ? 1 : Math.max(0.25, 1 - (f - 0.5) * 3));
    for (j = -1; j <= 1; j++) {
      x0 = x - d * 16 * K + j * 8 * K; y0 = y - 6 - 15 * K - j * d * 3;
      line(g, x0, y0, x0 + d * 32 * K * q, y0 + 30 * K * q, 2.4, c[2], c[0]); line(g, x0 + d * 32 * K * q * 0.35, y0 + 30 * K * q * 0.35, x0 + d * 32 * K * q, y0 + 30 * K * q, 1.2, c[1]);
      if (q < 1) spark(g, x0 + d * 32 * K * q, y0 + 30 * K * q, 2, c[3]);
    }
  }
  g.globalAlpha = a0;
});
// ── 기병 ──
// 캐시 랭. 커다란 장화가 줄을 따라 세 번 내려찍는다. 발밑으로 개미가 줄지어 간다.
fxdef('cassie', ['#9a5fd8', '#5a3a9a', '#e8dcff'], ['#c07bff', '#7a3fd0', '#fff0ff'], 'quakeHit', 'hop', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, s = Math.min(2, Math.floor(f * 3)), ff = f * 3 - s, q = Math.min(1, ff * 2.2), l = p.reach * (s + 1) / 3, bx = x + p.dx * l, by = y + 5 + p.dy * l - (1 - q * q) * 36, i, a, r, toe = p.dx < 0 ? -9 : -5;
  for (i = 0; i < 6; i++) { a = (i / 6 + f * 0.6) % 1; O(g, x + p.dx * p.reach * a + p.dy * sin(i * 2) * 3, y + 7 + p.dy * p.reach * a + p.dx * sin(i * 2) * 3, 2, 1, c[0], c[3]); }
  if (q >= 1) { r = (ff - 0.45) * 34 * K + 6; ring(g, bx, by + 1, r, r * 0.4, 2, c[3], c[0]); }
  O(g, bx - 5 * K, by - 20 * K, 9 * K, 16 * K, c[1], c[0]); O(g, bx + toe * K, by - 6 * K, 14 * K, 5 * K, c[2], c[0]);
  R(g, bx + toe * K, by - 1, 14 * K, 1, c[0]); R(g, bx - 4 * K, by - 19 * K, 2, 11 * K, c[3]); R(g, bx - 5 * K, by - 10 * K, 9 * K, 2, c[3]); R(g, bx - 5 * K, by - 20 * K, 9 * K, 2, c[3]);
});
// 데드풀. 칼 두 자루가 엇갈려 긋고 나면 빨간 가면이 튀어나와 한쪽 눈을 찡긋하고 하트를 날린다.
fxdef('dpool', ['#d8322c', '#22222c', '#ff8fc0'], ['#ff4a4a', '#22222c', '#ffd23f'], 'slash', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 3.6), b, hx, hy, my;
  if (f < 0.45) { line(g, x - 11 * K, y - 6 - 10 * K, x - 11 * K + 22 * K * q, y - 6 - 10 * K + 20 * K * q, 1.6, c[4], c[0]); line(g, x + 11 * K, y - 6 - 10 * K, x + 11 * K - 22 * K * q, y - 6 - 10 * K + 20 * K * q, 1.6, c[4], c[1]); }
  if (f > 0.3) {
    b = Math.abs(sin((f - 0.3) * 10)) * 9 * (1 - f); my = Math.round(y - 21 * K - b);
    R(g, x - 5, my - 7, 10, 14, c[0]); R(g, x - 7, my - 5, 14, 10, c[0]); R(g, x - 4, my - 6, 8, 12, c[1]); R(g, x - 6, my - 4, 12, 8, c[1]);
    R(g, x - 5, my - 3, 4, 6, c[2]); R(g, x + 1, my - 3, 4, 6, c[2]); R(g, x - 4, my - 1, 2, 2, c[4]);
    if (f > 0.62) R(g, x + 2, my, 2, 1, c[4]); else R(g, x + 2, my - 1, 2, 2, c[4]);      // 한쪽 눈을 찡긋
    hx = x + 9 * K + sin(f * 9) * 2; hy = y - 24 * K - (f - 0.3) * 22;
    R(g, hx - 1, hy - 1, 7, 5, c[0]); R(g, hx, hy, 2, 2, c[3]); R(g, hx + 3, hy, 2, 2, c[3]); R(g, hx, hy + 2, 5, 1, c[3]); R(g, hx + 1, hy + 3, 3, 1, c[3]);
  }
});
// 존 워커. 모난 방패가 잔상을 끌며 줄을 밀고, 끝에서 쇳소리와 함께 불티가 튄다.
function heater(g, x, y, s, c) {
  var i;
  R(g, x - 5 * s, y - 5 * s, 10 * s, 7 * s, c[0]); for (i = 0; i < 4; i++) R(g, x - (4 - i) * s, y + (2 + i) * s, (8 - i * 2) * s, s, c[0]);
  R(g, x - 4 * s, y - 4 * s, 8 * s, 6 * s, c[1]); for (i = 0; i < 3; i++) R(g, x - (3 - i) * s, y + (2 + i) * s, (6 - i * 2) * s, s, c[1]);
  R(g, x - 3 * s, y - 4 * s, s, 7 * s, c[2]); R(g, x + 2 * s, y - 4 * s, s, 7 * s, c[2]); R(g, x - s, y - 2 * s, 2 * s, 2 * s, c[3]);
}
fxdef('walker', ['#2a2a34', '#d8322c', '#c9d2e4'], ['#3a3a58', '#ff4a3a', '#ffffff'], 'shieldUp', 'back', 'line', {}, function (g, p, f, x, y, c, a0) {
  var q = E(Math.min(1, f * 1.6)), i, l, r;
  for (i = 2; i >= 0; i--) {
    l = Math.max(0, p.reach * q - i * 13); g.globalAlpha = a0 * (i ? 0.2 + 0.15 * (2 - i) : 1);
    if (!i) R(g, x + p.dx * l - 11, y - 6 + p.dy * l - 11, 22, 16, c[3]);      // 어두운 방패가 어두운 바닥에 묻히지 않게 밝은 테
    heater(g, x + p.dx * l, y - 6 + p.dy * l, i ? 1 : 2, c);
  }
  if (q >= 0.99) { r = (f - 0.5) * 30 * p.z + 4; dots(g, x + p.dx * (p.reach + 6), y - 6 + p.dy * (p.reach + 6), r, r * 0.75, 6, 2, c[4], c[2], f * 3); }
});
// ── 비병 ──
// 샘 윌슨. 접은 날개가 비스듬히 내리꽂히고, 닿는 순간 날개를 활짝 펴며 둥근 방패가 빛난다.
function wings(g, x, y, span, fold, c) {
  var w = span / 5 + 1, d, i, xx;
  for (d = -1; d <= 1; d += 2) for (i = 0; i < 5; i++) {
    xx = x + d * (3 + i * span / 5) - (d < 0 ? w : 0);
    R(g, xx - 1, y - i * fold - 1, w + 2, 5, c[0]); R(g, xx, y - i * fold, w, 3, i < 2 ? c[4] : i < 4 ? c[1] : c[2]);
  }
}
fxdef('sam', ['#d8322c', '#2f5fb8', '#c9d2e4'], ['#ff4a3a', '#3f8aff', '#ffffff'], 'swoosh', 'hop', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, q, r;
  if (p.sign) { q = f * f; wings(g, x - 30 * (1 - q), y - 10 - 64 * (1 - q), 14 * K, 4, c); O(g, x - 30 * (1 - q) - 2, y - 9 - 64 * (1 - q), 4, 6, c[2], c[0]); return; }
  q = E(Math.min(1, f * 3)); r = (6 + f * 30) * K;
  ring(g, x, y + 4, r, r * 0.42, 2, c[4], c[2]);
  wings(g, x, y - 9, (12 + 20 * q) * K, 2 - q, c);
  blob(g, x, y - 7, 6.5 * K, 6.5 * K, c[0]); blob(g, x, y - 7, 5.5 * K, 5.5 * K, c[2]); blob(g, x, y - 7, 3.5 * K, 3.5 * K, c[4]); R(g, x - 1, y - 8, 3, 3, c[1]);
});
// 호아킨 토레스. 작은 정찰기가 날아와 겨눔 틀을 조이고 빛줄을 쏜다.
var DRONE = ['11...11', '0122210', '.01310.', '..000..'];
fxdef('joaquin', ['#aab4c8', '#d8322c', '#7dffb0'], ['#e8eef8', '#ff5a3a', '#fff36a'], 'arrow', 'rise', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.2)), ax = x + p.fx0 * (1 - q) * 0.8, ay = y - 22 * K + p.fy0 * (1 - q) * 0.8 - sin(q * 3.14) * 6, r = 9 * K + (1 - q) * 9, i, sx, sy;
  for (i = 0; i < 4; i++) {
    sx = i % 2 ? 1 : -1; sy = i < 2 ? -1 : 1;
    R(g, x + sx * r - (sx > 0 ? 4 : 0), y - 5 + sy * r * 0.8 - (sy > 0 ? 1 : 0), 6, 2, c[2]); R(g, x + sx * r - (sx > 0 ? 0 : 0), y - 5 + sy * r * 0.8 - (sy > 0 ? 4 : 0), 2, 6, c[2]);
  }
  if (q >= 0.99 && Math.floor(f * 18) % 2) line(g, ax, ay + 3, x, y - 5, 1.2, c[3], c[0]);
  O(g, x - 1, y - 6, 2, 2, q >= 0.99 ? c[3] : c[2], c[0]);
  stamp(g, DRONE, c, ax, ay, 2);
});
// 조니 스톰. 불꽃이 두 갈래로 감기며 퍼지고 가운데에서 불기둥이 선다. 각성하면 더 희고 크게 탄다.
fxdef('johnny', ['#ff8a2a', '#c8281c', '#ffe45a'], ['#ffb02a', '#e8281c', '#fff8c0'], 'fireRoar', 'rise', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 9 : 15, r0 = (5 + 27 * E(Math.min(1, f * 1.5))) * K, i, j, t, a, r, s, xx, yy, h;
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    t = (i + 1) / n; a = t * 4.4 + j * Math.PI + f * 9; r = r0 * t + 3; xx = x + cos(a) * r; yy = y - 3 + sin(a) * r * 0.6 - t * 5; s = (t < 0.4 ? 5 : t < 0.75 ? 4 : 3) * K; h = s + 2 + sin(f * 30 + i) * 1.5;
    R(g, xx - s / 2 - 1, yy - h + 1, s + 2, h + 2, c[2]); R(g, xx - s / 2, yy - h + 3, s, h - 1, t < 0.4 ? c[3] : c[1]);
  }
  for (i = -1; i <= 1; i++) { h = (18 - Math.abs(i) * 6 + 3 * sin(f * 30 + i)) * K; R(g, x + i * 4 - 3, y + 4 - h - 1, 6, h + 1, c[2]); R(g, x + i * 4 - 2, y + 4 - h, 4, h, i ? c[1] : c[3]); }
  R(g, x - 1, y - 6 * K, 2, 6 * K, c[4]);
});
// ── 해병 ──
// 네이머. 금빛 삼지창이 솟고 둘레로 파도의 벽이 둥글게 밀려 나간다.
var TRIDENT = ['10.1.01', '10.1.01', '1011101', '1111111', '0011100', '..010..', '..010..', '..010..', '..010..', '..010..'];
fxdef('namor', ['#f2cf4a', '#1f9a8a', '#8cf0e0'], ['#fff08a', '#2a6fd8', '#c8f6ff'], 'water', 'rise', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 9 : 15, r = (8 + 40 * E(f)) * K, i, a, h, xx, yy;
  ring(g, x, y + 4, r, r * 0.45, 2.5, c[2], c[0]);
  for (i = 0; i < n; i++) {
    a = i * T / n; h = 6 + 3 * sin(i * 1.7 + f * 14); xx = x + cos(a) * r; yy = y + 3 + sin(a) * r * 0.45;
    R(g, xx - 2, yy - h, 5, h + 2, c[2]); R(g, xx - 2, yy - h - 1, 5, 2, i % 2 ? c[4] : c[3]);
  }
  stamp(g, TRIDENT, c, x, y - 12 - 12 * E(Math.min(1, f * 2.4)), 2);
});
// 네이모라. 물덩이가 포물선으로 날아가 떨어지고, 그 자리에서 물기둥이 솟는다.
fxdef('namora', ['#4fd0c8', '#17667a', '#f2cf4a'], ['#7de8ff', '#2440a0', '#fff08a'], 'water', 'back', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, t, h, w, yy, q, r;
  if (p.sign) {
    for (i = 4; i >= 0; i--) { t = Math.max(0, f - i * 0.06); w = i ? 4 - i * 0.5 : 5; yy = y - 6 + p.fy0 * (1 - t) - sin(t * 3.14) * 28; blob(g, x + p.fx0 * (1 - t), yy, w + 1, w + 1, c[2]); blob(g, x + p.fx0 * (1 - t), yy, w, w, i ? c[1] : c[4]); }
    return;
  }
  q = E(Math.min(1, f * 2.6)); h = 48 * K * q * (f > 0.7 ? (1 - f) / 0.3 : 1) / 8; r = (6 + f * 24) * K;
  ring(g, x, y + 5, r, r * 0.4, 2, c[4], c[2]);
  for (i = 0; i < 8; i++) {
    w = (12 - i * 0.7) * K + 2 * sin(i * 1.3 + f * 16); yy = y + 5 - h * (i + 1);
    R(g, x - w / 2 - 1, yy, w + 2, h + 1, c[2]); R(g, x - w / 2 + 1, yy, w - 2, h + 1, c[1]);
    if (i % 2) R(g, x - 1 + sin(i + f * 12) * 2, yy, 2, h, c[4]);
  }
  for (i = -2; i <= 2; i++) O(g, x + i * (3 + f * 9), y + 5 - h * 8 - 4 + i * i * (1 + f * 3), 2, 2, i % 2 ? c[3] : c[4], c[2]);
});
// 벤 그림. 돌주먹이 땅을 치면 금이 다섯 갈래로 뻗고 돌덩이가 튀어 올랐다 떨어진다.
fxdef('thing', ['#d8813f', '#8a4a24', '#f2b070'], ['#ff9a4a', '#a8421a', '#ffe0a0'], 'quakeHit', 'hop', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 3 : 5, q = E(Math.min(1, f * 2.4)), i, a, r, t, xx, yy, L = (12 + 24 * q) * K;
  for (i = 0; i < n; i++) { a = i * T / n + 0.5; bolt(g, x, y + 5, x + cos(a) * L, y + 5 + sin(a) * L * 0.5, 3, 3, i + 2, c[3], c[0], 1.6); }
  for (i = 0; i < n; i++) {
    a = i * T / n + 1.1; t = Math.min(1, f * 1.3); r = (6 + 24 * t) * K; xx = x + cos(a) * r; yy = y + 3 + sin(a) * r * 0.4 - sin(t * 3.14) * (20 + i % 2 * 9) * K;
    O(g, xx - 3 * K, yy - 2 * K, 6 * K, 5 * K, c[1], c[0]); R(g, xx - 3 * K, yy - 2 * K, 4 * K, 2, c[3]); R(g, xx, yy + K, 3 * K, 2, c[2]); R(g, xx + 3 * K - 2, yy - 2 * K, 2, 2, c[0]); R(g, xx - 3 * K, yy + 3 * K - 2, 2, 2, c[0]);
  }
  if (f < 0.45) {      // 돌주먹: 손가락 마디 네 개
    yy = y - 3 - 18 * (1 - q); O(g, x - 6 * K, yy - 5 * K, 12 * K, 10 * K, c[1], c[0]); R(g, x - 6 * K, yy - 5 * K, 12 * K, 2, c[3]);
    for (i = -1; i <= 1; i++) R(g, x + i * 3 * K - 0.5, yy - 3 * K, 1, 5 * K, c[2]);
    R(g, x - 6 * K, yy + 2 * K, 12 * K, 1, c[2]);
  }
});
// ── 창병 ──
// 음바쿠. 흰 털을 두른 나무 가면이 입을 벌리고, 호통이 양옆으로 겹겹이 퍼진다.
var APE = ['..00000..', '.0333330.', '033111330', '031010130', '031111130', '031222130', '.0122210.', '..00000..'];
fxdef('mbaku', ['#8a6a3c', '#5a1c1c', '#f4f0e8'], ['#b0803c', '#a01c1c', '#ffe9a0'], 'shout', 'sink', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, j, r, sh = sin(f * 40) * (f < 0.6 ? 1.5 : 0);
  for (j = 0; j < 3; j++) {
    r = (12 + ((f * 1.6 + j / 3) % 1) * 32) * K;
    ring(g, x, y - 9, r, r * 0.8, 2, j % 2 ? c[1] : c[3], c[0], -0.7, 0.7); ring(g, x, y - 9, r, r * 0.8, 2, j % 2 ? c[1] : c[3], c[0], Math.PI - 0.7, Math.PI + 0.7);
  }
  stamp(g, APE, c, x + sh, y - 27 * K, 2);
});
// 슈리. 손등에서 보랏빛 줄기가 뻗고 그 위로 화살 꼴 맥박이 달린다. 끝에는 검은 표범의 얼굴.
var CAT = ['11.....11', '101...101', '100111001', '100000001', '104000401', '.1000001.', '..10001..', '...111...'];
fxdef('shuri', ['#b06aff', '#5a2aa8', '#7de8ff'], ['#e08aff', '#7a2ad8', '#ffffff'], 'thunder', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.2)), l = p.reach * q, fl = f > 0.75 ? (1 - f) / 0.25 : 1, w = 5 * K * fl, i, t, xx, yy, s = 6 * K;
  beam(g, x, y - 6, p.dx, p.dy, 6, l, w + 2, c[2]); beam(g, x, y - 6, p.dx, p.dy, 6, l, w, c[1]); beam(g, x, y - 6, p.dx, p.dy, 6, l, Math.max(1, w - 3), c[4]);
  for (i = 0; i < 4; i++) {
    t = ((f * 2.4 + i / 4) % 1) * l; xx = x + p.dx * t; yy = y - 6 + p.dy * t;
    line(g, xx, yy, xx - p.dx * s - p.dy * s, yy - p.dy * s + p.dx * s, 1.4, c[3], c[2]); line(g, xx, yy, xx - p.dx * s + p.dy * s, yy - p.dy * s - p.dx * s, 1.4, c[3], c[2]);
  }
  stamp(g, CAT, c, x + p.dx * (l + 4), y - 6 + p.dy * (l + 4), 2);
});
// 갬빗. 빛나는 카드 석 장이 부채꼴로 돌며 날아가 닿는 자리에서 분홍빛으로 터진다.
fxdef('gambit', ['#ff3fb0', '#c8102e', '#ff9fe0'], ['#ff5ad8', '#c8102e', '#fff0a0'], 'emberPop', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.1), i, w, h = 8 * K, xx, yy, t, r, a;
  if (q < 1) {
    for (i = -1; i <= 1; i++) {
      xx = x + p.fx0 * (1 - q) * 0.85 - p.uy * i * 8 * q; yy = y - 6 + p.fy0 * (1 - q) * 0.85 + p.ux * i * 8 * q - sin(q * 3.14) * 5; w = (2 + 4 * Math.abs(cos(f * 22 + i * 2))) * K;
      R(g, xx + p.ux * 6 - 1, yy + p.uy * 6 - 1, 2, 2, c[3]); R(g, xx + p.ux * 10 - 1, yy + p.uy * 10 - 1, 2, 2, c[1]);
      R(g, xx - w / 2 - 2, yy - h / 2 - 2, w + 4, h + 4, c[1]); R(g, xx - w / 2, yy - h / 2, w, h, c[4]); R(g, xx - 1, yy - 1, 2, 3, c[2]);
    }
    return;
  }
  t = (f - 0.476) / 0.524; r = (4 + t * 18) * K;
  blob(g, x, y - 6, 7 * K * (1 - t) + 1, 7 * K * (1 - t) + 1, c[1]); blob(g, x, y - 6, 4.5 * K * (1 - t), 4.5 * K * (1 - t), c[4]);
  ring(g, x, y - 6, r, r * 0.75, 2, c[3], c[1]);
  for (i = 0; i < 6; i++) { a = i * T / 6 + 0.4; O(g, x + cos(a) * (r + 3) - 1, y - 6 + sin(a) * (r + 3) * 0.75 - 1, 2, 2, c[4], c[1]); }
  for (i = -1; i <= 1; i++) O(g, x + i * (5 + t * 9), y - 12 - sin(t * 3.14) * 10 + t * 12, 2, 3, c[4], c[1]);
});
// ── 궁병 ──
// 케이트 비숍. 화살마다 끝이 다르다. 권투 장갑, 뚫어뻥, 끈끈이, 폭죽. 맞으면 저마다 다르게 튄다.
fxdef('kate', ['#a86aff', '#e8423a', '#ffd23f'], ['#d08aff', '#ff5a4a', '#fff36a'], 'arrow', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.4), k = p.n % 4, t = f > 0.42 ? (f - 0.42) / 0.58 : 0, wob = t ? sin(t * 18) * (1 - t) * 3 : 0;
  var hx = x + p.fx0 * (1 - q) * 0.85 + wob * p.ux, hy = y - 6 + p.fy0 * (1 - q) * 0.85 - sin(q * 3.14) * 8 + wob * p.uy, hc = k === 0 ? c[2] : k === 1 ? c[3] : k === 2 ? c[1] : c[4], s = (k === 0 ? 8 : 6) * K, i, a, r;
  line(g, hx + p.ux * 3, hy + p.uy * 3, hx + p.ux * 17, hy + p.uy * 17, 1.4, c[4], c[0]);
  R(g, hx + p.ux * 16 - p.uy * 2 - 1, hy + p.uy * 16 + p.ux * 2 - 1, 2, 2, c[1]); R(g, hx + p.ux * 16 + p.uy * 2 - 1, hy + p.uy * 16 - p.ux * 2 - 1, 2, 2, c[1]);
  if (k === 1) { O(g, hx - 2, hy - s / 2 - 1, 4, s + 2, hc, c[0]); R(g, hx - 2, hy - s / 2 - 1, 4, 2, c[4]); }      // 뚫어뻥은 납작하다
  else { blob(g, hx, hy, s / 2 + 1, s / 2 + 1, c[0]); blob(g, hx, hy, s / 2, s / 2, hc); R(g, hx - s / 4, hy - s / 3, s / 3, 2, c[4]); }
  if (t) for (i = 0; i < 6; i++) {
    a = i * T / 6 + k; r = (4 + t * 15) * K;
    O(g, x + cos(a) * r - 1, y - 6 + sin(a) * r * 0.6 + (k === 2 ? t * t * 14 : -sin(t * 3.14) * 4) - 1, 2, 2, k === 3 ? c[1 + i % 3] : i % 2 ? hc : c[4], c[0]);
  }
});
// 사이클롭스. 눈높이에서 붉은 빛줄기가 곧게 뻗는다. 각성하면 안경 없이 더 굵게 쏟아진다.
fxdef('cyclops', ['#ff2a2a', '#8a0f1c', '#ffc0b0'], ['#ff4a3a', '#b0101c', '#fff0e0'], 'fireRoar', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.up ? 1.6 : 1, q = E(Math.min(1, f * 3)), l = p.reach * q + 6, fl = f > 0.7 ? (1 - f) / 0.3 : 1, w = Math.max(1, (7 + sin(f * 40)) * K * fl), hy = y - 11, i, t, a, r = 5 + 3 * K;
  beam(g, x, hy, p.dx, p.dy, 5, l, w + 4, c[2]); beam(g, x, hy, p.dx, p.dy, 5, l, w, c[1]); beam(g, x, hy, p.dx, p.dy, 5, l, Math.max(1, w - 4), c[3]);
  for (i = 0; i < 4; i++) {
    t = 5 + ((f * 3 + i / 4) % 1) * (l - 5);
    R(g, x + p.dx * t - p.dy * (w / 2 + 3) - 1, hy + p.dy * t + p.dx * (w / 2 + 3) - 1, 3, 2, c[3]); R(g, x + p.dx * t + p.dy * (w / 2 + 3) - 1, hy + p.dy * t - p.dx * (w / 2 + 3) - 1, 3, 2, c[3]);
  }
  for (i = 0; i < 6; i++) { a = i * T / 6 + f * 8; O(g, x + p.dx * l + cos(a) * r - 1, hy + p.dy * l + sin(a) * r - 1, 2, 2, i % 2 ? c[4] : c[1], c[2]); }
  if (!p.up) { O(g, x - 5, hy - 1, 10, 3, GOLD, c[0]); R(g, x - 3, hy, 6, 1, c[1]); }
  else spark(g, x, hy, 4, c[1]);
});
// 옐레나. 손목에서 푸른 전기 두 줄이 꽂히고, 맞은 자리에 전기가 우리처럼 튄다.
fxdef('yelena', ['#59d8ff', '#1c4a9a', '#d8ff5a'], ['#a0f0ff', '#3a2ad0', '#ffffff'], 'thunder', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 3.2), sd = p.still ? 3 : Math.floor(f * 14), ex = x + p.fx0, ey = y - 7 + p.fy0, hx = ex + (x - ex) * q, hy = ey + (y - 7 - ey) * q, i, a;
  if (f < 0.55) { bolt(g, ex - p.uy * 2, ey + p.ux * 2, hx - p.uy * 2, hy + p.ux * 2, 5, 4 * K, sd, c[2], c[1], 1.4); bolt(g, ex + p.uy * 2, ey - p.ux * 2, hx + p.uy * 2, hy - p.ux * 2, 5, 4 * K, sd + 9, c[2], c[4], 1.4); }
  if (q >= 1) {
    ring(g, x, y - 7, 11 * K, 9 * K, 1.2, c[1], c[2]);
    for (i = 0; i < 4; i++) { a = i * T / 4 + sd; bolt(g, x + cos(a) * 3, y - 7 + sin(a) * 3, x + cos(a + 0.6) * 15 * K, y - 7 + sin(a + 0.6) * 12 * K, 3, 3, sd + i, c[2], i % 2 ? c[4] : c[1], 1.2); }
    O(g, x - 3, y - 9, 2, 4, c[3], c[0]); O(g, x + 1, y - 9, 2, 4, c[3], c[0]);
  }
});
// ── 승려 ──
// 샹치. 금빛 고리 열 개가 푸른 빛을 끌며 몸 둘레를 돌다가 한꺼번에 밖으로 날아간다.
fxdef('shangchi', ['#ffd23f', '#3fa8ff', '#a8741c'], ['#fff08a', '#7de8ff', '#d89a2a'], 'whirl', 'spin', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 6 : 10, s = 3.6 * K, i, a, r, xx, yy, out = f > 0.55 ? (f - 0.55) / 0.45 : 0;
  r = (13 + 9 * E(Math.min(1, f * 1.4)) + out * 34) * K;
  for (i = 0; i < n; i++) {
    a = i * T / n + f * (7 - out * 4); xx = x + cos(a) * r; yy = y - 6 + sin(a) * r * 0.5 - (1 - out) * sin(f * 10 + i) * 2;
    R(g, x + cos(a - 0.2) * r - 1, y - 6 + sin(a - 0.2) * r * 0.5 - 1, 3, 3, c[2]);
    ring(g, xx, yy, s, s * 0.85, 1.7, c[1], c[0]);
    R(g, xx - s * 0.7, yy - s * 0.7, 2, 1, c[4]);
  }
});
// 비스트. 파란 털뭉치가 재주를 넘으며 날아와 구르고, 그 위로 동그란 안경이 둥실 뜬다.
fxdef('beast', ['#3f7fe0', '#2a4a9a', '#8fc0ff'], ['#5a9aff', '#2a3ad0', '#fff0a0'], 'punch', 'hop', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2), bx = x + p.fx0 * (1 - q), by = y - 6 + p.fy0 * (1 - q) - sin(q * 3.14) * 22 * K - (q >= 1 ? Math.abs(sin((f - 0.5) * 12)) * 7 * (1 - f) : 0), i, t, a = f * 26, gy;
  for (i = 1; i <= 5; i++) { t = Math.max(0, q - i * 0.07); R(g, x + p.fx0 * (1 - t) - 1, y - 6 + p.fy0 * (1 - t) - sin(t * 3.14) * 22 * K - 1, 3, 3, i % 2 ? c[1] : c[3]); }
  blob(g, bx, by, 6 * K, 6 * K, c[0]); blob(g, bx, by, 5 * K, 5 * K, c[1]);
  O(g, bx + cos(a) * 5 * K - 1, by + sin(a) * 5 * K - 1, 3, 3, c[3], c[2]); O(g, bx - cos(a) * 5 * K - 1, by - sin(a) * 5 * K - 1, 3, 3, c[1], c[2]); R(g, bx + cos(a + 1.6) * 3 * K - 1, by + sin(a + 1.6) * 3 * K - 1, 2, 2, c[3]);
  if (q >= 1) {
    gy = y - 23 * K - sin((f - 0.5) * 6.28) * 2;
    ring(g, x - 4, gy + 2, 3, 3, 1.3, c[4], c[0]); ring(g, x + 4, gy + 2, 3, 3, 1.3, c[4], c[0]); R(g, x - 1, gy + 1, 2, 1, c[4]);
    spark(g, x - 13 * K, y - 12 - f * 8, 2, c[3]); spark(g, x + 13 * K, y - 8 - f * 10, 2, c[3]);
  }
});
// 나이트크롤러. 떠난 자리, 지나간 자리, 닿은 자리마다 짙은 남빛 연기가 펑 하고 핀다.
fxdef('kurt', ['#3a2f8a', '#1c1848', '#8a7aff'], ['#5a2fb0', '#2a1458', '#d08aff'], 'dark', 'sink', 'multi', { cast: 1, end: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 3 : 5, r = (3 + f * 12) * K, s = Math.max(2, (6 - f * 3) * K), i, a, xx, yy;
  if (!p.sign && f < 0.45) line(g, x - 10 * K, y - 6 + 9 * K, x - 10 * K + 20 * K * Math.min(1, f * 4), y - 6 + 9 * K - 18 * K * Math.min(1, f * 4), 1.6, c[4], c[3]);
  blob(g, x, y - 6 - f * 6, s + 2, s + 2, c[3]); blob(g, x, y - 6 - f * 6, s + 1, s + 1, c[2]);
  for (i = 0; i < n; i++) { a = i * T / n + 1 + p.n; xx = x + cos(a) * r; yy = y - 6 + sin(a) * r * 0.6 - f * 9; blob(g, xx, yy, s, s, i % 2 ? c[1] : c[2]); if (i < 2) R(g, xx - s * 0.5, yy - s * 0.7, s * 0.8, 1.5, c[3]); }
  O(g, x - r - 2, y - 14 - f * 8, 2, 2, GOLD, c[2]); O(g, x + r, y - 2 - f * 12, 2, 2, GOLD, c[2]);
});
// ── 신관 ──
// 수 스톰. 맑은 방울이 부풀어 몸을 감싸고, 지켜 주는 이마다 작은 방울이 하나씩 씌워진다.
fxdef('sue', ['#9fdcff', '#3f8fe0', '#ffffff'], ['#c8f0ff', '#5a7aff', '#fff0a0'], 'shieldUp', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c, a0) {
  var K = p.z, small = p.sign === 3, q = E(Math.min(1, f * 2.2)), rx = (small ? 11 : 27) * K * q + 2, ry = rx * 0.88, cy = y - 6;
  g.globalAlpha = a0 * 0.2; blob(g, x, cy, rx, ry, c[1]);
  g.globalAlpha = a0; ring(g, x, cy, rx, ry, small ? 1.3 : 1.8, c[4], c[2]);
  ring(g, x, cy, rx * 0.74, ry * 0.74, small ? 1 : 1.6, c[4], null, 3.5, 4.5);      // 왼쪽 위의 윤
  ring(g, x, cy, rx * 0.8, ry * 0.8, 1, c[1], null, 0.4, 1.1);
  if (!small) { spark(g, x + rx * 0.55, cy - ry * 0.55, 2, c[3]); R(g, x - rx * 0.45, cy - ry * 0.5, 2, 2, c[4]); }
});
// 프로페서 X. 머리에서 생각의 물결이 겹겹이 퍼지고, 듣는 이의 머리 위에 작은 고리가 뜬다.
fxdef('profx', ['#ff8fe0', '#8a5aff', '#ffe9a0'], ['#ffc0f0', '#5ad8ff', '#ffffff'], 'holy', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c, a0) {
  var K = p.z, j, r, t, hy = y - 15;
  if (p.sign === 3) {
    path(g, x + p.ux * 5, hy + p.uy * 5, x + p.ux * 17, hy + p.uy * 17, 4, 2, f * 8 % 2 < 1 ? c[2] : c[1]);
    ring(g, x, hy - 3, 6 * K, 2.5 * K, 1.4, c[1], c[2]); R(g, x - 1, hy - 4, 2, 2, c[4]);
    return;
  }
  for (j = 0; j < 3; j++) { t = (f * 1.5 + j / 3) % 1; r = t * 38 * K + 3; g.globalAlpha = a0 * (1 - t * 0.7); ring(g, x, hy, r, r * 0.62, 1.8, j % 2 ? c[2] : c[1], c[0]); }
  g.globalAlpha = a0; O(g, x - 2, hy - 2, 4, 4, c[4], c[2]); spark(g, x, hy, 4 + Math.round(sin(f * 20)), c[3]);
});
// 페기 카터. 붉은 모자가 톡 내려앉고 금빛 살이 퍼진다. 곁의 사람들 머리 위로 음표가 떠오른다.
var HAT = ['...00000...', '..0111110..', '..0111110..', '..0222220..', '01111111110', '.000000000.'], NOTE = ['..0000', '..0330', '..0300', '..030.', '00030.', '03330.', '0000..'];
fxdef('peggy', ['#d8322c', '#2a3a6a', '#ffd23f'], ['#ff4a5a', '#3a2a6a', '#ffb0d0'], 'shout', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, a, r, q;
  if (p.sign === 3) {
    stamp(g, NOTE, c, x + sin(f * 7 + p.n) * 3, y - 22 - f * 12, 2);
    return;
  }
  q = E(Math.min(1, f * 3)); r = (10 + f * 26) * K;
  for (i = 0; i < 8; i++) { a = i * T / 8 + 0.39; line(g, x + cos(a) * (r - 6), y - 6 + sin(a) * (r - 6) * 0.6, x + cos(a) * r, y - 6 + sin(a) * r * 0.6, 1.5, c[3], c[0]); }
  stamp(g, HAT, c, x, y - 24 - 14 * (1 - q) - Math.abs(sin(f * 9)) * 3 * (1 - f), 2);
});
// ── 법사 ──
// 리드 리처즈. 파란 팔이 길게 늘어나 닿고, 그 자리를 세 겹으로 감아 조인다.
fxdef('reed', ['#4f8fe8', '#1f3f8a', '#f2c8a0'], ['#6ab8ff', '#2a2ad0', '#fff0d0'], 'swoosh', 'back', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, t, q, rx, xx, yy, ax, ay, j;
  if (p.sign) {
    q = E(f); ax = x + p.fx0; ay = y - 7 + p.fy0;
    for (i = 1; i <= 7; i++) { t = i / 7 * q; xx = x + p.fx0 * (1 - t); yy = y - 7 + p.fy0 * (1 - t) + sin(t * 9 + f * 10) * 3 * (1 - t); line(g, ax, ay, xx, yy, 3, c[1], c[2]); ax = xx; ay = yy; }
    O(g, xx - 3, yy - 3, 6, 6, c[3], c[0]); R(g, xx - p.ux * 5 - 1, yy - p.uy * 5 - 3, 2, 2, c[3]); R(g, xx - p.ux * 5 - 1, yy - p.uy * 5 + 1, 2, 2, c[3]);
    return;
  }
  line(g, x + p.fx0 * 0.8, y - 7 + p.fy0 * 0.8, x + p.ux * 14, y - 7 + p.uy * 14, 3, c[1], c[2]);
  rx = (24 - 13 * E(Math.min(1, f * 2.2))) * K;
  for (j = 0; j < 3; j++) { ring(g, x, y + 3 - j * 7, rx, rx * 0.4, 3, c[1], c[2]); ring(g, x, y + 2 - j * 7, rx, rx * 0.4, 1, c[4], null, f * 5 + j, f * 5 + j + 1.2); }
  O(g, x - 3, y - 21, 6, 6, c[3], c[0]); R(g, x - 3, y - 21, 6, 2, c[4]);
});
// 매그니토. 쇳조각들이 떠올라 자주빛 자기장을 따라 돌다가 사방으로 날아간다.
fxdef('magneto', ['#d85ad8', '#7a2ab0', '#b8c2d4'], ['#ff6ab0', '#c82a5a', '#d8e0f0'], 'thunder', 'rise', 'self', {}, function (g, p, f, x, y, c, a0) {
  var K = p.z, n = p.lean ? 6 : 10, lift = E(Math.min(1, f * 2)), out = f > 0.6 ? (f - 0.6) / 0.4 : 0, i, a, r, xx, yy, v, w, h;
  g.globalAlpha = a0 * 0.8;
  for (i = 0; i < 2; i++) { r = (10 + i * 8 + sin(f * 12) * 1.5) * K; ring(g, x - r, y - 8, r, r * 1.35, 1.5, i ? c[2] : c[1], c[0]); ring(g, x + r, y - 8, r, r * 1.35, 1.5, i ? c[2] : c[1], c[0]); }
  g.globalAlpha = a0;
  for (i = 0; i < n; i++) {
    a = i * T / n + f * 1.5 * (i % 2 ? 1 : -1); r = (14 + hs(i, 7) * 14 + out * out * 46) * K; v = i % 3;
    xx = x + cos(a) * r; yy = y + 2 - lift * (10 + hs(i, 3) * 18) + sin(a) * r * 0.35 + sin(f * 9 + i) * 1.5;
    w = v === 0 ? 2 : v === 1 ? 6 : 4; h = v === 0 ? 7 : v === 1 ? 2 : 4;
    R(g, xx - 1, yy - 1, w + 2, h + 2, c[0]); R(g, xx, yy, w, h, c[3]); R(g, xx + (v === 0 ? 1 : 0), yy + (v === 0 ? 0 : h / 2), v === 0 ? 1 : w, v === 0 ? h : h / 2, STEEL); R(g, xx, yy, 1, 1, c[4]);
  }
});
// 센트리. 금빛 주먹이 날아가 해처럼 터진다. 해 뒤에는 검은 그늘이 비껴 선다.
fxdef('sentry', ['#ffd23f', '#e8862a', '#fff3b0'], ['#fff08a', '#ffb02a', '#ffffff'], 'holy', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.8), t = f > 0.36 ? (f - 0.36) / 0.64 : 0, r = (5 + t * 6) * K, i, a, rr, sx, sy;
  if (!t) {
    sx = x + p.fx0 * (1 - q); sy = y - 7 + p.fy0 * (1 - q);
    for (i = 1; i <= 5; i++) R(g, sx + p.ux * i * 5 - 1, sy + p.uy * i * 5 - 1, 3, 3, i % 2 ? c[1] : c[2]);
    O(g, sx - 4 * K, sy - 4 * K, 8 * K, 8 * K, c[1], c[2]); R(g, sx - 4 * K, sy - 4 * K, 8 * K, 2, c[4]);
    return;
  }
  blob(g, x + 6 + t * 4, y - 3, r + 4 + sin(f * 30), r + 5 + sin(f * 30), c[0]);      // 그늘
  R(g, x + 5 + t * 4, y - 6, 2, 1, c[1]); R(g, x + 9 + t * 4, y - 6, 2, 1, c[1]);      // 그늘의 두 눈
  rr = r + 4 + t * 9;
  for (i = 0; i < 8; i++) { a = i * T / 8 + f * 2; line(g, x + cos(a) * (r + 2), y - 7 + sin(a) * (r + 2), x + cos(a) * rr, y - 7 + sin(a) * rr, i % 2 ? 1.2 : 2, i % 2 ? c[4] : c[1], c[2]); }
  blob(g, x, y - 7, r + 1.5, r + 1.5, c[2]); blob(g, x, y - 7, r, r, c[1]); blob(g, x, y - 7, r * 0.5, r * 0.5, c[4]);
});
// ── 사교 ──
// 닥터 둠. 쇠가면이 먼저 내려다보고, 초록 번개가 하늘에서 내리꽂힌다.
var IRON = ['.0000000.', '033333330', '033333330', '031131130', '033333330', '033030330', '030303030', '.0333330.', '..00000..'];
fxdef('doom', ['#4dff6a', '#0f6a2a', '#aab4c4'], ['#a8ff5a', '#1a8a1a', '#e8eef8'], 'thunderBig', 'rise', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, sd = p.still ? 2 : Math.floor(f * 12), j, r;
  if (p.sign) {
    ring(g, x, y + 4, 22 * K, 9 * K, 1.6, c[1], c[2]);
    stamp(g, IRON, c, x, y - 34 * K + 4 * sin(f * 3.14), 2);
    return;
  }
  r = (8 + f * 24) * K; ring(g, x, y + 4, r, r * 0.42, 2.2, c[1], c[2]);
  for (j = -1; j <= 1; j++) if ((sd + j + 3) % 3) bolt(g, x + j * 15 * K + (hs(j, sd) - 0.5) * 10, y - 80, x + j * 11 * K, y + 3, 6, 6, sd * 3 + j, c[2], j ? c[1] : c[4], j ? 1.6 : 2.2);
  for (j = -1; j <= 1; j++) spark(g, x + j * 11 * K, y + 2, 3, c[1]);
});
// 미스틱. 파란 비늘이 물결처럼 뒤집히며 상대의 몸을 훑고, 노란 눈이 번쩍인 뒤 한 번 긋는다.
fxdef('mystique', ['#3f7fe8', '#1c3566', '#ffd23f'], ['#5aa8ff', '#c8322c', '#fff36a'], 'dark', 'back', 'one', { ghost: 'at' }, function (g, p, f, x, y, c) {
  var K = p.z, s = 3 * K, i, j, ph, w, q;
  if (f < 0.82) for (j = 0; j < 6; j++) for (i = 0; i < 5; i++) {      // 뒤집힌 비늘은 그대로 남아 몸을 덮는다
    ph = f * 3 - (i + j) * 0.09; if (ph <= 0) continue;
    w = ph >= 1 ? s : Math.abs(cos(ph * 3.14)) * s; if (w < 0.6) continue;
    R(g, x + (i - 2.5) * s + (s - w) / 2, y - 7 - 3 * s + j * s, w, s - 0.5, ph < 0.5 ? c[4] : (i + j) % 4 === 3 ? c[2] : c[1]);
  }
  if (f > 0.25 && f < 0.82) { O(g, x - 5, y - 7 - 2 * s, 4, 2, c[3], c[0]); O(g, x + 2, y - 7 - 2 * s, 4, 2, c[3], c[0]); }
  if (f > 0.62) { q = Math.min(1, (f - 0.62) * 5); line(g, x - 11 * K, y - 6 - 9 * K, x - 11 * K + 22 * K * q, y - 6 - 9 * K + 18 * K * q, 1.8, c[4], c[1]); }
});
// 고스트. 테만 남은 몸이 줄을 따라 어긋나게 깜빡이며 지나간다.
fxdef('ghost', ['#bfefff', '#6a6a8a', '#ffffff'], ['#ffffff', '#8a7aff', '#d8c8ff'], 'dark', 'back', 'line', { ghost: 'line' }, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 2 : 3, sd = p.still ? 1 : Math.floor(f * 16), i, t, ph, jx, l, xx, yy, col;
  for (i = 0; i < 6; i++) O(g, x + p.dx * p.reach * i / 6, y - 6 + p.dy * p.reach * i / 6, 3, 1, c[1], c[2]);
  for (i = 0; i < n; i++) {
    t = (i + 1) / n; ph = f * 1.8 - t * 0.7; if (ph <= 0 || ph >= 1) continue;
    jx = Math.round((hs(i, sd) - 0.5) * 5); l = p.reach * t; xx = Math.round(x + p.dx * l) + jx; yy = Math.round(y - 6 + p.dy * l); col = (i + sd) % 2 ? c[1] : c[3];
    hollow(g, xx - 4 * K + 1, yy - 13 * K + 1, 8 * K, 8 * K, c[0]); hollow(g, xx - 5 * K + 1, yy - 5 * K + 1, 10 * K, 12 * K, c[0]);
    hollow(g, xx - 4 * K, yy - 13 * K, 8 * K, 8 * K, col); hollow(g, xx - 5 * K, yy - 5 * K, 10 * K, 12 * K, col);
    R(g, xx - 8 * K - jx * 2, yy - 9 + (sd + i) % 5 * 3, 16 * K, 1, c[4]);
  }
});
})();
