// 새 위인 비병 열 명(h1_data.js)의 필살기 연출. 설계와 장면 차례는 docs/hero100/fly.md.
//   그림만 더한다. 피해, 거리, 박자, 글, 난수는 건드리지 않는다. 조각은 게임 시계(c.fx)를 써서 멈춤과 배속을 따른다.
//   한 사람에 조각이 둘이다: 건 순간 그 사람 자리에 서는 「손짓」(0.3초 안에 누구인지 보인다)과, 맞는 박자마다 서는 「장면」.
//   맞는 순간은 엔진의 박자(beat)에 맞춘다. 장면의 그림은 첫 몇 프레임에 부딪히고 그 뒤로 여운이 남는다.
//   각성해도 조각 수는 늘지 않는다. 크기(s)와 빛깔(c[1])과 덧그림 하나가 달라진다.
//   움직임 줄이기(c.calm)면 손짓은 건너뛰고 장면을 한가운데 한 장으로 멈춰 보이고, 가볍게(c.lite)면 알갱이와 줄 수를 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI || !DS.WI.carol) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
// 테를 두른 네모. 밝은 바닥에서도 읽힌다
function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
// 두 점 사이의 굵은 줄 (네모를 이어 찍는다)
function bar(g, x0, y0, x1, y1, w, col, n) { n = n || max(2, rnd(max(abs(x1 - x0), abs(y1 - y0)) / 2)); for (var i = 0; i <= n; i++) { var t = i / n; R(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }
// 글자 그림 (빛깔 차례: 0 테 · 1 으뜸 · 2 어두운 · 3 곁 · 4 흰 · 5부터 그 사람만의 빛깔)
function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2;
  for (var i = 0; i < rows.length; i++) { var row = rows[i]; for (var j = 0, k; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}
// 지그재그 번개 (씨앗 sd 로 모양이 정해진다: 프레임마다 같다)
function zig(g, x0, y0, x1, y1, n, j, w, col, sd) {
  var px = x0, py = y0;
  for (var i = 1; i <= n; i++) { var t = i / n, nx = x0 + (x1 - x0) * t + (i < n ? (hs(i, sd) - .5) * j * 2 : 0), ny = y0 + (y1 - y0) * t; bar(g, px, py, nx, ny, w, col, 4); px = nx; py = ny; }
}
var STAR8 = ['....1....', '....1....', '1..141..1', '.11444 11'.replace(' ', '.'), '114444411', '.1144411.', '1..141..1', '....1....', '....1....'];
var PHOENIX = ['3..........3', '33........33', '313......313', '.3113..3113.', '..31133113..', '...311113...', '....3443....', '....3113....', '...3.33.3...', '..3..33..3..'];
var NOTE = ['.00000', '044440', '033340', '044440', '044440', '000000'];      // 쪽지: 글자로 읽히지 않게 줄 하나만
var SPEAR = ['.1.', '141', '141', '010', '010', '010', '010', '030'];
var DOVE = ['...44..', '..4444.', '4444404', '.44444.', '..4.4..'];
var CARD = ['0000', '0110', '0140', '0110', '0000'];
var HAND = ['.4.4.4.', '.4.4.4.', '4444444', '4444444', '.44444.', '..444..'];
var WING = ['1.......', '11......', '111...1.', '1111.11.', '11111111', '.1111111', '..111111', '...1111.'];

// 각성 필살기의 끝동작 (cadence.js 의 D.awakeScore). 정해 주지 않으면 공용 모양(반달 · 번개)이 장면을 덮고, 다른 위인과 겹친다.
//   제 연출과 이어지는 움직임과 소품을 고르고, 아무도 안 쓴 짝으로 둔다 (node tools/endpairs.js).
//   cadence.js 는 이 파일보다 늦게 읽히므로 모든 파일을 다 읽은 뒤(마이크로태스크)에 넣는다. 이미 누가 정했으면 건드리지 않는다.
var OWN_END = {
  carol: ['rise', 'star', '별빛 주먹으로 솟구치기'], storm: ['orbit', 'kite', '바람을 둘러 하늘로 띄우기'],
  kara: ['sweep', 'feather', '망토 바람으로 쓸어 내기'], marco: ['float', 'flame', '푸른 불꽃을 띄워 올리기'],
  boba: ['plant', 'bomb', '발밑에 폭탄 심고 떠오르기'], tatsumaki: ['orbit', 'leaf', '회오리로 다 띄워 돌리기'],
  hange: ['road', 'letter', '지나간 자리에 관찰 쪽지 남기기'], kaitokid: ['relay', 'card', '카드를 적마다 차례로 꽂기'],
  gohan: ['sweep', 'sun', '빛줄기로 길게 쓸기'], ulquiorra: ['drop', 'spear', '초록 번개 창을 내리꽂기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function piece(name, draw) {
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .05, .22);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.25 : 1, p.up ? p.hot : p.ink);
    g.globalAlpha = 1;
  } });
}
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], o = { snd, pose, at: self|line|tile|multi, cast(손짓 그림), drop(예고부터 박자까지 날아오는 그림), draw(장면 그림), after(c, i, last, up, col) 덧조각, chain }
function hero(id, cols, o) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), nb = 'h1fly_' + id, nc = nb + '_c';
  hot[1] = cols[3];
  piece(nb, o.draw); if (o.cast) piece(nc, o.cast); if (o.drop) piece(nb + '_m', o.drop);
  function P(c, x, y, up, i, dur) {
    return { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux - x) * 16, by: (c.uy - y) * 16,
      reach: max(1, c.tiles.length) * 16 - 2, beat: i, sd: i * 7 + 3, ink: ink, hot: hot, dur: dur };
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix, col = up ? cols[3] : cols[0];
    if (!DS.SKILLS[sid]) return;
    var spec = { tier: up ? 5 : 4, guest: id,
      cast: function (c) {
        ownEnd(); H.con(c);
        c.dim(up ? 1.4 : 1).castPose(col).light(c.ux, c.uy, 30, col, .55, .45);
        if (!c.calm) { c.pose(o.pose, .36, up ? 5 : 3); if (o.cast) c.fx(nc, P(c, c.ux, c.uy, up, 0, o.castDur || .55)); }
      },
      beat: function (c, i, last) {
        var dur = (up ? 1.3 : 1.1) * (o.k || 1), own = o.at === 'self' || o.at === 'line';
        if (o.at === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { c.fx(nb, P(c, tx, ty, up, i + j, dur)); }, 5);
        else { var x = own ? c.ux : c.cx, y = own ? c.uy : c.cy; c.fx(nb, P(c, x, y, up, i, dur)); }
        if (o.after) o.after(c, i, last, up, col, P);
        var lx = own && o.at !== 'self' ? c.ux + c.dx * 2 : own ? c.ux : c.cx, ly = own && o.at !== 'self' ? c.uy + c.dy * 2 : own ? c.uy : c.cy;
        c.light(lx, ly, up ? 42 : 32, col, .7, .5).boom(o.snd);
        if (last) c.shake(up ? .24 : .14).stop(up ? .05 : .025);
        if (up && last) c.wash(col, .07, .45);
        c.hits(function (tx, ty) { c.burst(tx, ty - .3, [col, ink[3], W], up ? 7 : 4, { spd: 34, up: 18, life: .42 }); }, c.lite ? 4 : 8);
      } };
    // 떨어지는 것(빛줄기 · 몸)은 예고가 선 때부터 그 길이만큼 날아와 박자에 닿는다
    if (o.drop) spec.mark = function (c, e) { if (!c.calm) c.fx(nb + '_m', P(c, c.cx, c.cy, up, 0, max(.15, (e && e.dur) || .4))); };
    if (o.chain) spec.chain = function (c, a, b, n) { o.chain(c, a, b, n, up, col); };
    X.reg(sid, spec);
  });
}

// 1. 캡틴 마블. 두 주먹에 별빛을 모아 하늘에서 쏜다. 겨눈 곳에 별 모양으로 터진다 (각성: 빛줄기 셋, 별 조각, 표식)
hero('carol', ['#ffd84a', '#c8322c', '#2a3a7a', '#fff6c8', '#ffe98a'], { snd: 'meteorHit', pose: 'rise', at: 'tile', castDur: .4,
  cast: function (g, p, f, x, y, s, c) {
    var q = u01(f * 2.4), r = rnd(1.5 + q * 2.5);
    for (var i = -1; i <= 1; i += 2) { var fx = x + 3 + i * 4, fy = y - 12 - q * 3; disc(g, fx, fy, r + 1, c[2]); disc(g, fx, fy, r, c[1]); R(g, fx, fy - 1, 1, 1, W); }
    ring(g, x, y + 5, 10 * s, 4 * s, 10, 1, c[1], f * 4);
  },
  drop: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 1.1)), n = p.up ? 3 : 2, sx = x + p.bx, sy = y + p.by - 14, i;
    for (i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 4, ex = sx + (x - sx) * q, ey = sy + (y - 6 - sy) * q; bar(g, sx + o, sy, ex + o, ey, 4, c[2], 14); bar(g, sx + o, sy, ex + o, ey, 2, c[1], 14); disc(g, ex + o, ey, 3, W); }
  },
  draw: function (g, p, f, x, y, s, c) {
    var e = ease(u01(f * 2.2)), i, z = f < .35 ? (p.up ? 3 : 2) : 2;
    if (f < .12) { R(g, x - 2, y - 30, 4, 26, c[1]); R(g, x - 1, y - 30, 2, 26, W); }
    if (f < .6) stamp(g, STAR8, c, x, y - 6 - rnd(f * 6), z);
    ring(g, x, y + 3, 30 * s * e, 14 * s * e, p.lean ? 10 : 16, 2, c[1], e);
    var m = p.lean ? 5 : 8;
    for (i = 0; i < m; i++) { var a = i * T / m + .4, d = (8 + 22 * e) * s; R(g, x + cos(a) * d - 1, y - 6 + sin(a) * d * .6 - rnd(f * 8), 2, 2, i % 2 ? c[5] : W); }
    if (f > .3) for (i = 0; i < 4; i++) R(g, x - 14 + i * 9, y + 2 - rnd((f - .3) * 16) - (i % 2) * 3, 2, 2, '#ff8a3a');
    if (p.up && f > .3) { B(g, x - 2, y - 30, 5, 5, c[1]); R(g, x - 1, y - 29, 3, 3, W); }
  } });

// 2. 스톰. 머리 위로 먹구름이 모이고, 겨눈 적에게 번개가 떨어져 적 사이를 옮겨 다닌다. 다 치면 바람이 등 뒤로 감아 돈다
hero('storm', ['#bfe4ff', '#3a3a58', '#fff6a0', '#e8f6ff'], { snd: 'thunderBig', pose: 'rise', at: 'tile', castDur: .5,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2)), w = rnd(10 + q * 12);
    for (var i = 0; i < 3; i++) disc(g, x - 10 + i * 10, y - 36 + (i % 2) * 2, rnd(w * .5), i % 2 ? '#4a4a62' : '#5a5a74');
    for (i = 0; i < 3; i++) { var a = f * 9 + i * 2.1; R(g, x + cos(a) * 14 - 3, y - 8 + sin(a) * 6, 7, 1, c[1]); }
  },
  draw: function (g, p, f, x, y, s, c) {
    var i, cw = rnd(14 * s);
    disc(g, x - 8, y - 42, rnd(7 * s), '#4a4a62'); disc(g, x + 4, y - 44, rnd(8 * s), '#5a5a74'); disc(g, x + 13, y - 41, rnd(6 * s), '#4a4a62'); R(g, x - cw, y - 40, cw * 2, 3, '#3a3a52');
    if (f < .5) { zig(g, x, y - 38, x, y - 4, 6, 6, p.up ? 5 : 4, K, p.sd); zig(g, x, y - 38, x, y - 4, 6, 6, p.up ? 3 : 2, f < .12 ? W : c[3], p.sd); }
    if (f < .45) { spark(g, x, y - 4, rnd(8 * s), W); ring(g, x, y + 3, 14 * s * (f + .3), 6 * s * (f + .3), 12, 2, c[1], 0); }
    if (!p.lean) for (i = 0; i < 6; i++) { var t = u01(f * 1.6 - i * .06), yy = y - 36 + t * 44; if (t > 0 && t < 1) R(g, x - 16 + i * 6 + rnd(t * 4), yy, 1, 4, c[1]); }
  },
  chain: function (c, a, b, n, up, col) {
    c.fx('zap', { x: a[0], y: a[1], x0: a[0], y0: a[1], x1: b[0], y1: b[1], h0: 8, h1: 8, w: up ? 2 : 1, jit: 3, c: col, c2: W, dur: .3, d: n * .04 });
    c.burst(b[0], b[1] - .3, [col, W], 3, { spd: 28, life: .3 });
  },
  after: function (c, i, last, up) { if (last && !c.calm) c.fx('h1fly_storm_w', { x: c.ux, y: c.uy, up: up, dur: .7, ink: null, hot: null }); } });
// 스톰의 뒤따르는 바람 (게이지 +30): 등 뒤로 감아 도는 하늘빛 줄 셋
X.kind('h1fly_storm_w', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .1, .4);
  for (var i = 0; i < 3; i++) { var a = f * 7 + i * 2.1, r = 12 + i * 3; for (var j = 0; j < 5; j++) R(g, x + cos(a - j * .18) * r - 1, y - 6 + sin(a - j * .18) * r * .45, 3 - (j > 2 ? 1 : 0), 1, j ? '#bfe4ff' : '#fffff1'); }
  g.globalAlpha = 1;
} });

// 3. 슈퍼걸. 위로 쏜살같이 솟았다가 주먹부터 곧장 떨어진다. 땅이 갈라지고 둘레 아군에게 파란 방패 빛
hero('kara', ['#2f6fe0', '#c8322c', '#f2d25c', '#8ab8ff'], { snd: 'quakeHit', pose: 'hop', at: 'tile', castDur: .42,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2.2)), top = y - 8 - q * 60;
    R(g, x - 2, top, 5, rnd(q * 40) + 2, c[2]); R(g, x - 1, top, 3, rnd(q * 40) + 2, '#ff8a6a');
    if (q > .9) spark(g, x, top, 4, W);
    ring(g, x, y + 5, 14 * q, 6 * q, 10, 2, W, 0);
  },
  drop: function (g, p, f, x, y, s, c) {
    var q = u01(f * 1.1), q2 = q * q, by = y - 70 + q2 * 64;
    if (f > .2) { R(g, x - 2, by - 22, 5, 20, c[2]); R(g, x - 1, by - 20, 3, 16, '#ff8a6a'); B(g, x - 3, by - 4, 6, 6, '#2f6fe0'); disc(g, x, by + 3, 3, '#f4d0b0'); }
    var r = rnd(4 + q2 * 6); R(g, x - r, y + 5, r * 2, 2, '#1b162688');
  },
  draw: function (g, p, f, x, y, s, c) {
    var q = u01(f * 7), e = ease(u01((f - .1) / .6)), i, n = p.lean ? 6 : 9;
    if (f < .1) { R(g, x - 2, y - 16, 5, 14, c[2]); R(g, x - 1, y - 14, 3, 10, '#2f6fe0'); disc(g, x, y - 2, 4, '#f4d0b0'); }
    {
      for (i = 0; i < n; i++) { var a = i * T / n + .2, L = (8 + 18 * u01(f * 3)) * s; bar(g, x, y + 3, x + cos(a) * L, y + 3 + sin(a) * L * .45, 2, i % 2 ? K : '#5a4a3a', 6); }
      ring(g, x, y + 3, 32 * s * e, 15 * s * e, p.lean ? 10 : 16, 2, '#d8c8a8', e);
      disc(g, x, y + 3, rnd(6 * s * (1 - e)) + 1, W);
      if (p.up && f > .2) { R(g, x - 18 * s, y + 2, rnd(36 * s), 3, '#1b162699'); }
    }
  },
  after: function (c, i, last, up) { if (!c.calm) c.fx('h1fly_kara_s', { x: c.ux, y: c.uy, up: up, dur: .8, d: .25 }); } });
// 슈퍼걸이 둘레 아군에게 씌우는 보호막: 위로 오르는 파란 마름모
X.kind('h1fly_kara_s', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .1, .35); var r = (p.up ? 46 : 32) * ease(u01(f * 2));
  for (var i = 0; i < 8; i++) { var a = i * T / 8 + .3, xx = x + cos(a) * r, yy = y + 2 + sin(a) * r * .45 - f * 10; R(g, xx - 1, yy - 2, 3, 5, '#8ab8ff'); R(g, xx, yy - 1, 1, 3, '#fffff1'); }
  g.globalAlpha = 1;
} });

// 4. 마르코. 팔에 푸른 불꽃이 붙고, 둘레로 불꽃 고리가 퍼진다. 같은 불이 아군에게 닿으면 푸른 십자로 상처를 메운다 (각성: 불사조가 날아오른다)
hero('marco', ['#4ad8ff', '#1f6fb8', '#f2e05a', '#8ae8ff', '#2f9ad8'], { snd: 'holy', pose: 'rise', at: 'self', castDur: .5,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2.2));
    for (var i = -1; i <= 1; i += 2) for (var j = 0; j < 4; j++) { var xx = x + i * (6 + j * 4 * q), yy = y - 10 - j * 2 * q - hs(j, f * 9 | 0) * 2; R(g, xx - 1, yy - 2, 3, 4, j % 2 ? c[1] : c[3]); }
  },
  draw: function (g, p, f, x, y, s, c) {
    var e = ease(u01(f * 1.6)), r = 32 * s * e, n = p.lean ? 10 : 16, i;
    for (i = 0; i < n; i++) {
      var a = i * T / n + f * 2, xx = x + cos(a) * r, yy = y + 3 + sin(a) * r * .5, h = rnd(4 + hs(i, p.sd) * 5);
      R(g, xx - 1, yy - h, 3, h, c[1]); R(g, xx, yy - h - 2, 1, 2, c[3]);
    }
    if (f > .25) for (i = 0; i < (p.lean ? 3 : 5); i++) {
      var t = u01((f - .25 - i * .07) * 2.2), hx = x + (hs(i, p.sd + 1) - .5) * 44 * s, hy = y - 4 + (hs(i, p.sd + 2) - .5) * 18 - t * 14;
      if (t > 0 && t < 1) { R(g, hx - 1, hy - 3, 3, 7, c[5]); R(g, hx - 3, hy - 1, 7, 3, c[5]); R(g, hx, hy, 1, 1, W); }
    }
    if (p.up && f > .2) { var py = y - 30 - u01((f - .2) * 2) * 10; stamp(g, PHOENIX, c, x + sin(f * 5) * 12, py, 2); if (!p.lean) for (var k = 0; k < 3; k++) R(g, x + sin(f * 5 - k * .3) * 12 - 1, py + 10 + k * 4, 2, 2, c[3]); }
  } });

// 5. 보바 펫. 제트팩이 켜지고 낮게 날며 블래스터를 세 번 쏜다. 주황 빛줄기가 직선을 따라 달린다 (각성: 마지막에 손목 로켓)
hero('boba', ['#ff9a3a', '#5a7a4a', '#c8322c', '#ffc87a', '#8a8a94'], { snd: 'arrow', pose: 'back', at: 'line', castDur: .5, k: .8,
  cast: function (g, p, f, x, y, s, c) {
    for (var i = 0; i < 2; i++) { var xx = x - 7 + i * 4, h = rnd(5 + hs(i, f * 20 | 0) * 4); R(g, xx, y + 1, 2, h, c[1]); R(g, xx, y + 1, 2, 2, W); }
    for (i = 0; i < 3; i++) { var t = u01(f * 2 - i * .2); disc(g, x - 6 - t * 8, y + 8 + t * 4, rnd(2 + t * 3), '#9a9aa488'); }
  },
  draw: function (g, p, f, x, y, s, c) {
    var L = min(140, p.reach), q = u01(f * 4), o = (p.beat % 3 - 1) * 3, hx = p.dx * L * q, hy = p.dy * L * q, ox = -p.dy * o, oy = p.dx * o - 6;
    if (q > 0) { bar(g, x + ox + hx - p.dx * 14, y + oy + hy - p.dy * 14, x + ox + hx, y + oy + hy, 3, c[1], 6); bar(g, x + ox + hx - p.dx * 10, y + oy + hy - p.dy * 10, x + ox + hx, y + oy + hy, 1, W, 5); }
    if (q >= 1 && f < .55) spark(g, x + ox + hx, y + oy + hy, rnd(5 * s), c[3]);
    if (f < .2) { R(g, x + ox - 2, y + oy - 2, 5, 5, c[3]); }
    if (p.up && p.beat === 2 && f > .3) {
      var t = u01((f - .3) * 3), rx = x + p.dx * L * t, ry = y - 10 - sin(t * PI) * 12 + p.dy * L * t;
      B(g, rx - 2, ry - 1, 4, 3, c[5]); R(g, rx - p.dx * 4 - 1, ry - p.dy * 4, 2, 2, c[1]);
      if (t >= 1) { B(g, rx - 2, ry - 12, 5, 5, c[2]); R(g, rx - 1, ry - 11, 3, 3, W); }
    }
  } });

// 6. 타츠마키. 손가락 하나를 든다. 적 넷이 초록 빛에 감싸여 떠올랐다가 비틀리고 떨어진다 (각성: 초록 회오리)
hero('tatsumaki', ['#7af08a', '#2f8a48', '#c8ffd0', '#b8ffc8'], { snd: 'whirl', pose: 'rise', at: 'multi', castDur: .5,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2.5));
    R(g, x + 3, y - 20 - q * 4, 2, 6, '#f4d6b8'); disc(g, x + 4, y - 26 - q * 4, rnd(2 + q * 3), c[1]); R(g, x + 3, y - 27 - q * 4, 2, 2, W);
    ring(g, x, y - 6, 15 * q, 15 * q, 12, 1, c[1], f * 3);
  },
  draw: function (g, p, f, x, y, s, c) {
    var d = (p.beat % 4) * .05, q = u01((f - d) * 3), lift = sin(u01((f - d) * 1.6) * PI) * 12, i;
    if (q <= 0) return;
    var cy = y - 6 - lift;
    ring(g, x, cy, 11 * s, 11 * s, p.lean ? 8 : 12, 4, K, f * 6); ring(g, x, cy, 11 * s, 11 * s, p.lean ? 8 : 12, 2, c[1], f * 6);
    if (!p.lean) ring(g, x, cy, 7 * s, 7 * s, 6, 1, c[3], -f * 9);
    for (i = 0; i < 3; i++) { var a = f * 12 + i * 2.1; R(g, x + cos(a) * 6 - 1, cy + sin(a) * 6 - 1, 2, 2, W); }
    if (p.up) for (i = 0; i < 10; i++) { var t = i / 10, aa = f * 10 + t * 8, rr = (4 + t * 14) * s; R(g, x + cos(aa) * rr - 1, y + 4 - t * 34 - 1, 2, 2, i % 2 ? c[1] : c[3]); }
    if (f > d + .55) R(g, x - 8, y + 5, 16, 2, '#8a7a6a');
  } });

// 7. 한지 조에. 보안경이 번쩍, 줄을 쏘아 적 넷을 돌며 베고 맞은 적마다 관찰 쪽지가 붙는다 (각성: 뇌창을 꽂고 늦게 터진다)
hero('hange', ['#e8e0d0', '#8a6a4a', '#9fd8ff', '#ffb45a', '#c9d2e4', '#ff6a2a'], { snd: 'slash', pose: 'back', at: 'multi', castDur: .45,
  cast: function (g, p, f, x, y, s, c) {
    if (f < .3) { disc(g, x - 3, y - 18, 3, c[3]); disc(g, x + 4, y - 18, 3, c[3]); R(g, x - 4, y - 19, 2, 2, W); R(g, x + 3, y - 19, 2, 2, W); }
    var q = u01(f * 3); for (var i = -1; i <= 1; i += 2) bar(g, x, y - 6, x + i * 20 * q, y - 22 * q, 1, c[5], 8);
  },
  draw: function (g, p, f, x, y, s, c) {
    var d = (p.beat % 4) * .06, q = u01((f - d) * 5), i;
    if (q <= 0) return;
    if (q < 1) bar(g, x + p.bx * (1 - q), y - 8 + p.by * (1 - q), x, y - 8, 1, c[5], 10);
    if (!p.up) {
      if (f < d + .35) { bar(g, x - 7, y - 14, x + 7, y, 2, W, 7); bar(g, x + 7, y - 14, x - 7, y, 2, c[5], 7); }
      if (f > d + .15) stamp(g, NOTE, c, x + 6, y - 20 - rnd(u01((f - d) * 2) * 3), 2);
    } else {
      stamp(g, SPEAR, [K, '#4a4a54', K, '#c8322c', '#c9d2e4'], x, y - 14, 2);
      if (f > d + .42) { var e = ease(u01((f - d - .42) * 3)), rr = rnd(6 * (1 - e * .6)) + 1; disc(g, x, y - 8, rr + 1, c[6]); disc(g, x, y - 8, rr, '#ffe45c'); R(g, x - 1, y - 9, 2, 2, W); ring(g, x, y - 6, 14 * e, 8 * e, p.lean ? 6 : 10, 2, c[6], 0); for (var k = 0; k < 4; k++) R(g, x - 6 + k * 4, y - 12 - rnd(e * 10) + (k % 2) * 3, 2, 2, '#5a5a62'); }
    }
  } });

// 8. 괴도 키드. 모자를 누르며 인사하고, 빨간 카드가 날아가 적의 손을 맞힌다. 다 맞히면 하얀 연기 속에 자리를 옮긴다 (각성: 비둘기 떼)
hero('kaitokid', ['#c8322c', '#f4f4f0', '#3a6fd0', '#ff5a5a', '#d8d8d4'], { snd: 'swoosh', pose: 'spin', at: 'multi', castDur: .45,
  cast: function (g, p, f, x, y, s, c) {
    var q = u01(f * 3);
    B(g, x - 5, y - 30 + q * 2, 10, 9, '#f4f4f0'); R(g, x - 5, y - 24 + q * 2, 10, 2, c[3]); B(g, x - 8, y - 21 + q * 2, 16, 2, '#f4f4f0');
    if (f > .2) for (var i = 0; i < 3; i++) disc(g, x - 8 + i * 8, y + 2 - u01(f * 2) * 4, rnd(3 + u01(f * 2) * 2), '#e8e8e8aa');
  },
  draw: function (g, p, f, x, y, s, c) {
    var d = (p.beat % 4) * .06, q = u01((f - d) * 5), i;
    if (q <= 0) return;
    var cx = x + p.bx * (1 - q), cy = y - 8 + p.by * (1 - q) - sin(q * PI) * 8;
    if (q < 1) { var sp = ((f * 30) | 0) % 2; stamp(g, sp ? CARD : ['00', '11', '11', '11', '00'], c, cx, cy, 2); }
    else if (f < d + .5) { spark(g, x + 3, y - 6, rnd(5 * s), W); R(g, x + 6, y - 14 - rnd((f - d) * 20), 3, 2, '#9a9aa4'); }
    if (p.up && p.beat % 4 === 0 && f > .25) for (i = 0; i < (p.lean ? 2 : 4); i++) { var t = u01((f - .25) * 1.6 - i * .1); if (t > 0) stamp(g, DOVE, c, x + p.bx + (i - 1.5) * 10 + t * 8, y - 14 + p.by - t * 34, 2, i % 2); }
  },
  after: function (c, i, last, up) { if (last && !c.calm) c.fx('h1fly_kid_p', { x: c.ux, y: c.uy, dur: .6, d: .3 }); } });
// 키드가 사라지는 하얀 연기 펑
X.kind('h1fly_kid_p', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .05, .5); var e = ease(u01(f * 2));
  for (var i = 0; i < 6; i++) { var a = i * T / 6 + .5; disc(g, x + cos(a) * 9 * e, y - 6 + sin(a) * 6 * e, rnd(3 + e * 3), i % 2 ? '#f4f4f0' : '#d8d8d4'); }
  g.globalAlpha = 1;
} });

// 9. 손오반. 두 손을 이마 위로 모은 노란 빛을 내리며 직선으로 두 번 쏜다. 지나간 땅에 주황 불씨 (각성: 하늘빛 줄기와 등 뒤에 겹친 손 하나)
hero('gohan', ['#f2e05a', '#6a4a9a', '#ff8a3a', '#9fe8ff', '#fff6c8'], { snd: 'fireRoar', pose: 'back', at: 'line', castDur: .5, k: .9,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2.2)), r = rnd(2 + q * 5);
    disc(g, x, y - 26, r + 1, c[2]); disc(g, x, y - 26, r, p.up ? c[1] : c[5]); R(g, x - 1, y - 27, 2, 2, W);
    if (p.up && f > .3) { g.globalAlpha *= .5; stamp(g, HAND, c, x - 10, y - 18, 2); g.globalAlpha /= .5; }
  },
  draw: function (g, p, f, x, y, s, c) {
    var L = min(112, p.reach), q = u01(f * 5), w = rnd((p.beat ? 6 : 7) * s), o = p.beat ? 2 : -2, i;
    var x0 = x + p.dx * 6 - p.dy * o, y0 = y - 6 + p.dy * 6 + p.dx * o, x1 = x0 + p.dx * L * q, y1 = y0 + p.dy * L * q;
    if (f < .55) { bar(g, x0, y0, x1, y1, w + 2, c[2], 16); bar(g, x0, y0, x1, y1, w, c[1], 16); bar(g, x0, y0, x1, y1, max(1, w - 4), W, 16); disc(g, x1, y1, w, W); }
    if (f > .3) for (i = 0; i < (p.lean ? 4 : 7); i++) { var t = (i + .5) / 7, ex = x + p.dx * L * t, ey = y + 4 + p.dy * L * t - rnd(u01(f - .3) * 6 + hs(i, p.sd) * 3); R(g, ex - 1, ey, 2, 2, c[3]); }
  } });

// 10. 우르키오라. 박쥐 날개를 펴고 솟았다가 곧게 내리꽂히며 손끝의 초록 빛을 터뜨린다. 몸에 금이 한 번 갔다가 메워진다 (각성: 초록 번개 창)
hero('ulquiorra', ['#4ad86a', '#16161e', '#c8ffd8', '#9affb0', '#2a8a4a'], { snd: 'dark', pose: 'hop', at: 'tile', castDur: .45,
  cast: function (g, p, f, x, y, s, c) {
    var q = ease(u01(f * 2.6)), z = q > .5 ? 2 : 1;
    stamp(g, WING, [K, '#16161e', K, K, '#3a3a48'], x - 9, y - 10, z, false); stamp(g, WING, [K, '#16161e', K, K, '#3a3a48'], x + 9, y - 10, z, true);
    disc(g, x + 4, y - 16, rnd(1 + q * 2), c[1]);
  },
  draw: function (g, p, f, x, y, s, c) {
    var q = u01(f * 6), e = ease(u01((f - .1) / .6)), i;
    if (!p.up) {
      if (f < .1) { bar(g, x, y - 34, x, y - 6, 3, c[1], 6); bar(g, x, y - 34, x, y - 6, 1, W, 6); }
      {
        disc(g, x, y - 6, rnd((7 - e * 5) * s) + 1, c[1]); R(g, x - 1, y - 7, 3, 3, W);
        ring(g, x, y + 3, 24 * s * e, 11 * s * e, p.lean ? 10 : 14, 2, c[1], 0);
        for (i = 0; i < 4; i++) { var a = i * T / 4 + .8; bar(g, x, y + 3, x + cos(a) * 9 * s * e, y + 3 + sin(a) * 4 * s * e, 1, K, 4); }
      }
    } else {
      if (f < .5) stamp(g, SPEAR, [K, c[1], K, c[5], c[3]], x - 2, y - 14, 2);
      if (f < .08) bar(g, x - 30, y - 40, x - 2, y - 14, 2, c[3], 8);
      { for (i = 0; i < (p.lean ? 3 : 5); i++) { var h = rnd(5 + hs(i, p.sd) * 6); R(g, x - 10 + i * 5, y + 2 - h - rnd(sin(f * 20 + i) * 1.5), 2, h, i % 2 ? c[1] : c[5]); } ring(g, x, y + 3, 26 * e, 12 * e, 14, 2, c[1], 0); zig(g, x, y - 10, x + 8, y + 2, 3, 3, 1, c[3], p.sd); }
    }
  },
  after: function (c, i, last, up) { if (last && !c.calm) c.fx('h1fly_ulq_k', { x: c.ux, y: c.uy, dur: .5, d: .45 }); } });
// 우르키오라 몸에 가는 작은 금 (체력 15%를 잃는다). 금방 메워진다
X.kind('h1fly_ulq_k', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = f < .5 ? 1 : (1 - f) * 2;
  bar(g, x - 2, y - 14, x + 1, y - 9, 1, '#fffff1', 4); bar(g, x + 1, y - 9, x - 1, y - 5, 1, '#fffff1', 3); bar(g, x + 1, y - 9, x + 4, y - 7, 1, '#c8ffd8', 2);
  g.globalAlpha = 1;
} });
})();
