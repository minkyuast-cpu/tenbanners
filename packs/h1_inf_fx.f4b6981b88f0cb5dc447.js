




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function arc(g, x, y, rx, ry, a0, a1, n, w, col) { for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }

function bolt(g, x0, y0, x1, y1, n, jit, sd, col, w) {
  var L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, px = -(y1 - y0) / L, py = (x1 - x0) / L, ax = x0, ay = y0;
  for (var i = 1; i <= n; i++) {
    var t = i / n, k = i < n ? sin(sd * 7.1 + i * 3.7) * jit : 0, nx = x0 + (x1 - x0) * t + px * k, ny = y0 + (y1 - y0) * t + py * k;
    var steps = max(1, rnd(max(abs(nx - ax), abs(ny - ay)) / 1.5));
    for (var j = 0; j < steps; j++) R(g, ax + (nx - ax) * j / steps - w / 2, ay + (ny - ay) * j / steps - w / 2, w, w, col);
    ax = nx; ay = ny;
  }
}

function thick(g, x0, y0, x1, y1, w, col, edge) {
  var n = max(1, rnd(max(abs(x1 - x0), abs(y1 - y0)))), i;
  if (edge) for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2 - 1, y0 + (y1 - y0) * i / n - w / 2 - 1, w + 2, w + 2, edge);
  for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2, y0 + (y1 - y0) * i / n - w / 2, w, w, col);
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j + 1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]);
    }
  }
}
var CUP = ['04440', '04440', '.000.'];
var HAND = ['.0.0.0...', '0404040..', '04040400.', '044444040', '044444440', '.0444440.', '..04440..'];
var HORN = ['0000.......', '04440000...', '.044444400.', '..00444444.', '....000440.', '.......000.'].map(function (r) { return (r + '...........').slice(0, 11); });
var SHIELD = ['0000000', '0111110', '0131310', '0111110', '.01110.', '..010..', '...0...'];
var HAT = ['....0000...', '...011110..', '...011110..', '00033333300', '01111111110', '.000000000.'];
var SUN = ['..0.0..', '.03330.', '0333330', '.03330.', '..0.0..'];
var FACE = ['..0000000..', '.044444440.', '04444444440', '04404440440', '04444444440', '04444444440', '.044444440.', '..0444440..', '..04...40..', '..0.....0..'];
var FLAME = ['..3..', '.313.', '.313.', '31113', '.111.'];
var FEATHER = ['...00', '..040', '.040.', '040..', '00...'];




var OWN_END = {
  shanks: ['burst', 'ring', '패기를 고리로 터뜨리기'], sasuke: ['rain', 'bolt', '하늘의 번개를 끌어내리기'],
  yoriichi: ['orbit', 'sun', '해를 그리며 한 바퀴 돌기'], yuta: ['rise', 'ring', '반지 끝에서 하얀 손 솟기'],
  chahaein: ['sweep', 'flower', '꽃잎 길로 쓸어 가기'], luke: ['return', 'blade', '빛 칼을 되돌려 긋기'],
  boromir: ['burst', 'bell', '뿔나팔 소리를 겹겹이 퍼뜨리기'], brienne: ['plant', 'shield', '방패를 박고 버티기'],
  gamora: ['scissor', 'moon', '두 칼빛을 엇갈려 죄기'], puss: ['toss', 'feather', '모자 깃털을 날리며 인사']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function hero(id, cols, sound, pose, target, dur, draw) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_inf_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .06, .2);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.25 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux - x) * 16, by: (c.uy - y) * 16,
      reach: max(1, c.tiles.length) * 16 - 2, beat: i, dur: up ? dur * 1.2 : dur });
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 42 : 32, col, .7, .5).boom(sound);
    if (last) c.shake(up ? .22 : .13).stop(up ? .05 : .025);
    c.hits(function (tx, ty) { c.burst(tx, ty - .3, [col, ink[3], W], up ? 6 : 4, { spd: 34, up: 18, life: .4 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); c.dim(up ? 1.25 : .9).castPose(ink[1]).light(c.ux, c.uy, 28, ink[1], .5, .45); if (!c.calm) c.pose(pose, .34, up ? 5 : 3); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


hero('shanks', ['#e0303a', '#5a1018', '#1c1c24', '#ff5a5a', '#c8a040'], 'charge', 'back', 'line', 1.3, function (g, p, f, x, y, s, c) {
  var L = min(80, p.reach), q = ease(u01(f * 5)), y0 = y - 5, x1 = x + p.dx * L * q, y1 = y0 + p.dy * L * q, hz = abs(p.dx) >= abs(p.dy), i;
  if (f < .4) { var cf = f / .4; stamp(g, CUP, [K, c[1], c[2], c[3], '#d8a050'], x - p.dx * 12 * cf - 3 * cf, y - 12 - 20 * cf + 34 * cf * cf, 2); }
  thick(g, x, y0, x1, y1, rnd(4 * s), c[1], K); thick(g, x, y0, x1, y1, 1, W);
  if (q < 1) spark(g, x1, y1, rnd(5 * s), W);
  if (f > .14 && f < .6) {
    var k = (f - .14) / .46, ex = x + p.dx * L * .55, ey = y0 + p.dy * L * .55;
    ring(g, ex, ey, (12 + 34 * k) * s, (7 + 17 * k) * s, p.lean ? 12 : 20, 2, k < .45 ? W : c[2], 0);
    if (k < .45) for (i = 0; i < (p.lean ? 3 : 5); i++) { var tx = x + p.dx * L * (i + .5) / 5, ty = y0 + p.dy * L * (i + .5) / 5; R(g, tx - 3, ty - 9, 6, 14, 'rgba(255,255,255,.35)'); }
  }
  if (s > 1 && f > .12 && f < .8) for (i = 0; i < 2; i++) {
    var bx = i ? x1 : x + p.dx * 8, by = i ? y1 : y0 + p.dy * 8, tx2 = bx + (hz ? (i ? 10 : -6) : 14), ty2 = by - 22;
    bolt(g, bx, by, tx2, ty2, 5, 4, i + 2 + rnd(f * 8), K, 3); bolt(g, bx, by, tx2, ty2, 5, 4, i + 2 + rnd(f * 8), c[1], 1);
  }
});


function sharingan(g, x, y, r, k, sp) {
  disc(g, x, y, r + 1, K); disc(g, x, y, r, '#d02030'); R(g, x - 1, y - 1, 2, 2, K);
  for (var i = 0; i < 3; i++) { var a = sp + i * T / 3; R(g, x + cos(a) * r * .6 - 1, y + sin(a) * r * .6 - 1, 2, 2, K); }
}
hero('sasuke', ['#5ab0ff', '#1a3a8a', '#d02030', '#b89ae0', '#d8dce6'], 'zap', 'back', 'tile', 1.0, function (g, p, f, x, y, s, c) {
  var q = u01(f * 4), i;
  if (p.beat === 0) {
    if (s > 1) {
      var d = u01(f * 5), top = y - 64, by = top + (y - 8 - top) * d;
      bolt(g, x - 4, top, x, by, 7, 5, 3, K, 5); bolt(g, x - 4, top, x, by, 7, 5, 3, c[1], 3); bolt(g, x - 4, top, x, by, 7, 5, 3, W, 1);
      if (d >= 1 && f < .7) for (i = 0; i < (p.lean ? 3 : 6); i++) bolt(g, x, y - 8, x + cos(i * 1.05) * 14, y - 8 + sin(i * 1.05) * 7, 3, 2, i + 9, c[1], 1);
    } else {
      var hx = x + p.bx * (1 - q), hy = y - 6 + p.by * (1 - q);
      disc(g, hx, hy, rnd(3 + 1.5 * sin(f * 50)), c[1]); disc(g, hx, hy, 2, W);
      for (i = 0; i < (p.lean ? 3 : 6); i++) bolt(g, hx, hy, hx + cos(i * 1.1 + f * 9) * 9, hy + sin(i * 1.1 + f * 9) * 6, 3, 2, i + rnd(f * 12), c[1], 1);
    }
    if (q >= 1 && f < .6) spark(g, x, y - 6, rnd(7 * s), c[1]);
  } else {
    var a = -2.4 + 2.8 * ease(u01(f * 5));
    arc(g, x, y - 6, 13 * s, 9 * s, -2.4, a, p.lean ? 10 : 18, 3, K); arc(g, x, y - 6, 13 * s, 9 * s, -2.4, a, p.lean ? 10 : 18, 2, c[5]);
    if (f > .15) sharingan(g, x, y - 24 - 2 * sin(f * 6), s > 1 ? 5 : 4, 1, f * 6);
  }
});


hero('yoriichi', ['#ff8a2a', '#a8201a', '#ffd070', '#ff5a3a', '#fff0b0'], 'slash', 'spin', 'tile', 1.4, function (g, p, f, x, y, s, c) {
  var q = ease(u01(f * 4)), rx = 24 * s, ry = 13 * s, n = p.lean ? 12 : 20, i, fl = [K, c[1], c[2], c[3], W];
  arc(g, x, y - 2, rx, ry, -PI / 2, -PI / 2 + q * T, p.lean ? 20 : 36, 3, K); arc(g, x, y - 2, rx, ry, -PI / 2, -PI / 2 + q * T, p.lean ? 20 : 36, 2, c[3]);
  for (i = 0; i < n && i <= q * n; i++) {
    var a = -PI / 2 + i / n * T, xx = x + cos(a) * rx, yy = y - 2 + sin(a) * ry - 3 - (sin(i * 1.7 + f * 24) > .3 ? 1 : 0);
    stamp(g, FLAME, fl, xx, yy, 1);
  }
  if (q < 1) { var hx = x + cos(-PI / 2 + q * T) * rx, hy = y - 2 + sin(-PI / 2 + q * T) * ry; disc(g, hx, hy, 3, c[3]); R(g, hx - 1, hy - 1, 2, 2, W); }
  if (s > 1) {
    var m = p.lean ? 6 : 12, k = u01((f - .15) * 2.4);
    for (i = 0; i < m && i < k * m; i++) { var b = -PI / 2 + i / m * T; stamp(g, SUN, c, x + cos(b) * (rx + 9), y - 2 + sin(b) * (ry + 7), 2); }
    if (f > .58) stamp(g, SUN, c, x, y - 30, 3);
  }
  if (f > .35) for (i = 0; i < (p.lean ? 3 : 6); i++) R(g, x - 18 + i * 7, y - 14 + ((f - .35) * 40 + i * 5) % 16, 1, 2, c[3]);
});


hero('yuta', ['#b8a0ff', '#3a2a5a', '#e8e4ec', '#9aa0ff', '#5a4a6a'], 'dark', 'rise', 'self', 1.4, function (g, p, f, x, y, s, c) {
  var up = ease(u01(f * 5)), out = ease(u01((f - .2) * 3)), i, wh = [K, c[1], c[2], c[3], '#ece8f0'];
  if (s > 1 && f > .1) { var fa = ease(u01((f - .1) * 3)); stamp(g, FACE, [K, c[1], c[2], c[3], '#ece8f0'], x, y - 22 - 12 * fa, 2); }
  for (i = -1; i <= 1; i += 2) {
    var hx = x + i * (9 + 16 * out) * s, hy = y + 2 - 16 * up + 4 * out, arm = rnd(14 * up);
    R(g, hx - 3, hy + 6, 6, arm, K); R(g, hx - 2, hy + 6, 4, arm, '#ece8f0'); R(g, hx - 2, hy + 6 + arm, 4, 1, c[5]);
    stamp(g, HAND, wh, hx, hy, 2, i < 0);
  }
  if (f > .2) { ring(g, x, y + 3, (14 + 24 * out) * s, (7 + 12 * out) * s, p.lean ? 12 : 22, 2, c[1], 0); ring(g, x, y + 3, (10 + 18 * out) * s, (5 + 9 * out) * s, p.lean ? 8 : 12, 1, c[5], .5); }
  if (s > 1 && f > .45) for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T / 8, k = (f - .45) * 2; R(g, x + cos(a) * 40 * k - 1, y - 4 + sin(a) * 20 * k - 1, 3, 3, W); }
});


hero('chahaein', ['#ffb0d4', '#8a4a6a', '#e0f0ff', '#ff8ac0', '#f0d070'], 'swoosh', 'spin', 'line', 1.2, function (g, p, f, x, y, s, c) {
  var L = min(80, p.reach), q = ease(u01(f * 4.5)), n = max(8, rnd(L / 2)), i, px = -p.dy, py = p.dx, lx = x, ly = y - 6;
  if (f < .25) ring(g, x, y + 4, 8, 4, 12, 1, c[3], f * 20);
  for (i = 0; i <= n && i <= q * n; i++) {
    var t = i / n, wv = sin(t * T * 1.5 - f * 5) * 6 * s, xx = x + p.dx * L * t + px * wv, yy = y - 6 + p.dy * L * t + py * wv;
    if (i) { thick(g, lx, ly + 1, xx, yy + 1, 2, c[2], null); thick(g, lx, ly, xx, yy, 2, c[3], null); }
    lx = xx; ly = yy;
  }
  for (i = 0; i < (p.lean ? 4 : 8); i++) {
    var t2 = (i + .5) / 8; if (t2 > q) break;
    var fx = x + p.dx * L * t2 + px * 8 * sin(i * 2.1), fy = y - 8 + p.dy * L * t2 + ((f * 26 + i * 5) % 14), d = i % 2 ? 1 : 0;
    B(g, fx, fy, 3, 2, c[1]); R(g, fx + d, fy, 1, 1, W);
  }
  if (q >= 1 && f < .6) spark(g, x + p.dx * L, y - 6 + p.dy * L, rnd(5 * s), c[1]);
  if (s > 1 && f > .45) {
    var k = u01((f - .45) * 5), ex = x + p.dx * L, ey = y - 6 + p.dy * L;
    B(g, ex - 1, ey - 30 + 22 * k, 2, 14, c[3]); R(g, ex - 3, ey - 17 + 22 * k, 7, 2, c[5]);
    if (k >= 1) { ring(g, ex, ey + 6, 14, 6, 14, 2, c[1], 0); spark(g, ex, ey + 4, 6, W); }
  }
});


hero('luke', ['#5aff6a', '#1a6a2a', '#e8ffe8', '#c8fff0', '#c8f0ff'], 'slash', 'back', 'line', 0.9, function (g, p, f, x, y, s, c) {
  var L = min(s > 1 ? 96 : 80, p.reach), q = ease(u01(f * 4)), hz = abs(p.dx) >= abs(p.dy), off = p.beat ? 3 : -3, i;
  var x0 = x + p.dx * 6 + (hz ? 0 : off), y0 = y - 6 + p.dy * 6 + (hz ? off : 0);
  if (p.beat) { x0 += p.dx * (L - 6); y0 += p.dy * (L - 6); }
  var sx = p.beat ? -p.dx : p.dx, sy = p.beat ? -p.dy : p.dy, x1 = x0 + sx * (L - 6) * q, y1 = y0 + sy * (L - 6) * q, a = f < .65 ? 1 : (1 - f) / .35;
  g.globalAlpha *= a;
  thick(g, x0, y0, x1, y1, 5, c[2], null); thick(g, x0, y0, x1, y1, 3, c[1], null); thick(g, x0, y0, x1, y1, 1, W, null);
  g.globalAlpha /= a;
  if (q < 1) spark(g, x1, y1, rnd(4 * s), c[3]);
  if (s > 1 && p.beat === 0) for (i = 0; i < 3; i++) { var k = u01(f * 1.8 - i * .25); if (k > 0 && k < 1) ring(g, x + p.bx, y - 4 + p.by, 10 + 30 * k, 6 + 14 * k, p.lean ? 10 : 18, 1, c[5], i); }
});


hero('boromir', ['#f6d880', '#7a2a2a', '#ece2c8', '#fff0b0', '#9a9aa4'], 'shout', 'rise', 'self', 1.5, function (g, p, f, x, y, s, c) {
  var i, m = s > 1 ? 4 : 3;
  thick(g, x - 10, y - 8, x - 10, y + 6, 1, c[5], K); R(g, x - 13, y - 4, 7, 1, c[5]);
  stamp(g, HORN, c, x + 6, y - 14 - 2 * sin(f * 12), 2);
  for (i = 0; i < m; i++) {
    var k = u01(f * 2 - i * .25); if (k <= 0 || k >= 1) continue;
    var r = (10 + 46 * k) * s, al = 1 - k * .7;
    g.globalAlpha *= al;
    arc(g, x + 16, y - 15, r, r * .7, -1.1, 1.1, p.lean ? 10 : 18, 3, K); arc(g, x + 16, y - 15, r, r * .7, -1.1, 1.1, p.lean ? 10 : 18, 2, i % 2 ? c[3] : c[1]);
    arc(g, x - 2, y - 10, r * .8, r * .5, 2, 4.3, p.lean ? 6 : 12, 1, c[1]);
    g.globalAlpha /= al;
  }
});


hero('brienne', ['#8ab0ff', '#2a3a6a', '#c0c8d8', '#d8e8ff', '#c8303a'], 'quakeHit', 'sink', 'self', 1.4, function (g, p, f, x, y, s, c) {
  var hit = u01(f * 8), sw = ease(u01((f - .08) * 3.4)), i;
  if (s > 1 && f < .5) { var w = ease(u01(f * 4)); for (i = 0; i < 6; i++) B(g, x - 10 - i * 3 * w, y - 16 + i * 4, 3 + i, 2, '#f2f0ea'); }
  stamp(g, SHIELD, c, x + 8, y - 6 - 12 * (1 - hit), 2);
  if (hit >= 1) for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i * T / 7 + .3, l = min(1, (f - .12) * 6) * 16 * s; thick(g, x + 8 + cos(a) * l * .4, y + 6 + sin(a) * l * .2, x + 8 + cos(a) * l, y + 6 + sin(a) * l * .5, 1, K); }
  if (f > .08) { arc(g, x, y - 2, 30 * s, 16 * s, -PI / 2, -PI / 2 + sw * T, p.lean ? 24 : 48, 4, K); arc(g, x, y - 2, 30 * s, 16 * s, -PI / 2, -PI / 2 + sw * T, p.lean ? 24 : 48, 2, s > 1 ? c[5] : c[3]); }
  if (f > .08 && sw < 1) { var b = -PI / 2 + sw * T; spark(g, x + cos(b) * 30 * s, y - 2 + sin(b) * 16 * s, 4, W); }
  if (f > .4) for (i = 0; i < 3; i++) { var d = i * T / 3 + .9, k = u01((f - .4) * 5 - i * .2); if (k > 0) stamp(g, SHIELD, c, x + cos(d) * 26 * s, y - 4 + sin(d) * 13 * s - 4 * k, 1); }
});


hero('gamora', ['#7ad88a', '#1a4a2a', '#e8ecf4', '#f4f8ff', '#c83a6a'], 'slash', 'back', 'tile', 1.1, function (g, p, f, x, y, s, c) {
  var q = u01(f * 6), i, n = p.lean ? 3 : 6, L = 20 * s;
  for (i = 0; i < n; i++) { var t = i / n, sx = x + p.bx * (1 - t * q), sy = y - 8 + p.by * (1 - t * q); R(g, sx - 4, sy, 8, 1, c[2]); R(g, sx - 2, sy + 3, 6, 1, c[1]); }
  var k1 = ease(u01((f - .05) * 6)), k2 = ease(u01((f - .17) * 6));
  if (k1 > 0) { thick(g, x - L / 2, y - 7 - L / 2, x - L / 2 + L * k1, y - 7 - L / 2 + L * k1, 2, c[3], K); }
  if (k2 > 0) { thick(g, x + L / 2, y - 7 - L / 2, x + L / 2 - L * k2, y - 7 - L / 2 + L * k2, 2, c[3], K); }
  if (k2 >= 1 && f < .7) { spark(g, x, y - 7, rnd(6 * s), W); R(g, x - 1, y - 8, 3, 3, c[5]); }
  if (s > 1 && f > .35) { var e = ease(u01((f - .35) * 4)); arc(g, x, y - 7, 15, 9, .4, .4 + 4.2 * e, 16, 3, K); arc(g, x, y - 7, 15, 9, .4, .4 + 4.2 * e, 16, 2, c[5]); }
});


hero('puss', ['#ffe08a', '#a85a1a', '#d0d4dc', '#fff4c0', '#3a2a22', '#f0ece0'], 'swoosh', 'back', 'line', 1.3, function (g, p, f, x, y, s, c) {
  var L = min(s > 1 ? 96 : 80, p.reach), q = ease(u01(f * 4.5)), n = max(2, rnd(L / 16)), i;
  if (s > 1) { var k = u01(f * 2.2); for (i = 0; i < 9; i++) { if (i > 0 && k > (i / 9)) continue; spark(g, x - 16 + i * 4, y - 34, i ? 1 : 2, i ? c[1] : W); } }
  for (i = 0; i < n; i++) {
    var t = (i + 1) / n; if (t > q + .01) break;
    var xx = x + p.dx * L * t, yy = y - 6 + p.dy * L * t, tw = 3 + 2 * sin(f * 30 + i);
    spark(g, xx, yy, rnd(tw * s), c[1]);
  }
  if (q < 1) { var hx = x + p.dx * L * q, hy = y - 10 + p.dy * L * q; stamp(g, FEATHER, [K, c[1], c[2], c[3], c[6]], hx - p.dx * 8, hy - p.dy * 8, 2, p.dx < 0); }
  if (f > .4) {
    var b = u01((f - .4) * 3), ex = x + p.dx * L, ey = y - 20 + p.dy * L;
    stamp(g, HAT, [K, c[5], c[2], c[6], W], ex + 7 * b * (p.dx < 0 ? -1 : 1), ey - 7 * sin(b * PI), 2, p.dx < 0);
  }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
var HORN = ['....000','..00330','00333.0','0333..0','.00..00'];
var BIKE = ['...0.....','..030000.','.0.0..0..','0002.000.','0.0.0.0.0','000.0.000'];
var NOTE = ['..00','..010','..0.0','000..','0110.','.00..'];
var DOG = ['00..00','0300300','0333330','0343430','.03330.','..000..'];
var FRUIT = ['...0..','.0000.','011110','011310','.0110.','..00..'];
var BANG = ['000','010','010','000','010','000'];





var OWN_END = {
  eomer: ['orbit', 'spear', '창을 둥글게 세워 둘레 지키기'], drogo: ['upper', 'moon', '초승달 칼로 걷어 올리기'],
  valkyrie: ['drop', 'feather', '깃털을 접고 내리꽂기'], mumen: ['roll', 'ring', '바퀴 같은 고리를 굴려 밀기'],
  iida: ['pulse', 'gear', '엔진 톱니를 겹겹이 돌리기'], quicksilver: ['relay', 'shoe', '발자국으로 적을 차례로 잇기'],
  dash: ['road', 'shoe', '달린 길에 발자국 남기기'], jessie: ['chime', 'heart', '요들 메아리에 마음 띄우기'],
  grievous: ['scissor', 'blade', '네 칼날로 죄어 오기'], kakashi: ['rise', 'bolt', '땅에서 번개 솟구치기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function rider(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_cav_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.5 : 1.25 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .24 : .14).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .06, .45);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


rider('eomer', ['#7ad86a','#3f6a3a','#c8a050','#c8f0a0','#a8805a'], 'charge', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var horn = u01(f*4), dust = u01((f-.04)*2.2), i, n = p.lean ? 8 : 14;
  if (f < .35) stamp(g,HORN,[K,c[1],c[2],c[3]],x+2,y-30-horn*3,s > 1 ? 3 : 2);
  if (f < .6) { ring(g,x,y+2,(8+horn*30)*s,(4+horn*15)*s,n,2,c[1],f*3); ring(g,x,y+2,(4+horn*20)*s,(2+horn*10)*s,p.lean ? 5 : 9,1,c[3],-f*2); }
  if (dust > 0) { var r = (6+dust*22)*s; ring(g,x,y+5,r,r*.45,n,3,c[5],0); if (dust < .4) for (i = -2; i <= 2; i++) R(g,x+i*4-1,y-2-dust*16+abs(i)*2,2,3,c[5]); }
  for (i = 0; i < 3; i++) { var t = u01(f*1.6-i*.12); if (t > 0 && t < 1) R(g,x-4-i*3,y-26+t*20,2,8,W); }
  if (p.up && !p.lean && f > .3) for (i = 0; i < 3; i++) { var hx = x-40+(f-.3)*130-i*12, hy = y-4+i*5; R(g,hx-4,hy-3,9,4,'#1b162688'); R(g,hx+3,hy-7,3,4,'#1b162688'); R(g,hx-1,hy-9,3,6,'#1b162688'); }
});

rider('drogo', ['#e8ecf4','#6a4a30','#f2cc5c','#fff6c0','#5a3020'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*6), i, n = p.lean ? 7 : 12;
  if (f < .3 && f > .12) for (i = 0; i < 5; i++) { var a = i*1.3+f*14; R(g,x+cos(a)*10-1,y-14+sin(a)*5-abs(sin(f*30+i))*4,3,3,c[3]); }
  if (q > 0) for (i = 0; i < n; i++) {
    var t = i/(n-1); if (t > q) break;
    var a = PI*.85-t*PI*.95, r = 16*s, px = x+cos(a)*r, py = y-6-sin(a)*r*.9, w = t > .3 && t < .8 ? 3 : 2;
    B(g,px-w/2,py-w/2,w,w,c[1]); if (i%2 === 0) R(g,px+1,py-2,1,1,W);
  }
  if (f > .1) { var k = u01((f-.1)*4); R(g,x-1,y-10,2,rnd(10*k),c[5]); R(g,x-4,y-6,rnd(4*k),1,c[5]); R(g,x+1,y-4,rnd(5*k),1,c[5]); if (f < .3) spark(g,x,y-8,rnd(5*s),W); }
});

rider('valkyrie', ['#f4f4ee','#8a9ab8','#c8d4e4','#bfe8ff','#5aa8e8'], 'swoosh', 'rise', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), up = u01(f*3.2), dive = ease(u01(f*5)), l = L*dive, i, n = p.lean ? 5 : 9;
  if (f > .25 && f < .7) for (i = 0; i < 4; i++) R(g,x-6+i*4,y-14-(f-.25)*40-(i%2)*3,2,4,c[1]);
  if (dive > 0 && dive < 1) { var hx = x+p.dx*l, hy = y-6+p.dy*l; dots(g,hx-14,hy-26,hx,hy,6,2,c[3]); B(g,hx-3,hy-3,6,5,c[1]); R(g,hx-8,hy-6,5,2,c[1]); R(g,hx+3,hy-6,5,2,c[1]); }
  for (i = 0; i < n; i++) { var t = (i+.5)/n; if (t > dive) break; var fx = x+p.dx*L*t+sin(f*6+i)*3, fy = y-4+p.dy*L*t+(f-t*.6)*10; R(g,fx-2,fy,4,1,c[1]); R(g,fx-1,fy-1,2,1,c[2]); R(g,fx+1,fy+1,1,1,c[5]); }
  if (p.up && !p.lean && f < .5) for (i = 0; i < 5; i++) { var sx = x-20+i*10, sy = y-42-abs(i-2)*3; R(g,sx-1,sy,3,5,'#1b162666'); R(g,sx-3,sy+1,2,2,'#1b162666'); R(g,sx+2,sy+1,2,2,'#1b162666'); }
});

rider('mumen', ['#f4f0e8','#3a4a44','#e8862a','#ffffff','#c8322c'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach), q = ease(u01(f*5)), l = L*q, bx = x+p.dx*l, by = y-6+p.dy*l, i;
  if (f < .45) stamp(g,BANG,[K,c[5]],x,y-30-u01(f*6)*4,2);
  for (i = 1; i <= 4; i++) R(g,x+p.dx*l*i/5-1,y+3+p.dy*l*i/5,2,1,'#c8b090');
  if (q < 1) stamp(g,BIKE,[K,c[2],c[1]],bx,by,s > 1 ? 3 : 2,p.dx < 0);
  else if (f < .8) { spark(g,bx,by,rnd(6*s),c[3]); R(g,bx-6,by+4,4,2,c[2]); R(g,bx+3,by+5,4,2,c[2]); }
  if (f > .25) { var k = u01((f-.25)*3); dots(g,bx,by,x,y-6,rnd(2+5*k),1,c[5]); ring(g,x,y-4,9*s,9*s,p.lean ? 5 : 8,1,c[1],f*4); }
});

rider('iida', ['#7ac8f8','#3f6fd0','#e8ecf0','#ffffff','#bfe4ff'], 'zap', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach), q = u01(f*6), l = L*q, ox = -p.dy, oy = p.dx, i, w = rnd(2*s);
  if (f < .5) for (i = 0; i < 2; i++) { var fl = abs(sin(f*40+i*2))*4; R(g,x-p.dx*8+ox*(i ? 4 : -4)-2,y+2-p.dy*8+oy*(i ? 4 : -4),4,3+fl,i ? c[1] : c[5]); }
  if (q > 0) for (i = -1; i <= 1; i += 2) {
    var sx = x+ox*i*4, sy = y-4+oy*i*4;
    if (abs(p.dx) > 0) R(g,min(sx,sx+p.dx*l),sy-w/2,abs(p.dx*l),w,c[1]); else R(g,sx-w/2,min(sy,sy+p.dy*l),w,abs(p.dy*l),c[1]);
    R(g,sx+p.dx*l-1,sy+p.dy*l-1,3,3,W);
  }
  if (f > .4 && f < .9) for (i = 0; i < 3; i++) R(g,x+p.dx*l-ox*(i-1)*3-1,y-14-(f-.6)*20-i*2,2,2,'#d8dde8');
});

rider('quicksilver', ['#d8dce4','#8a8a94','#bfe4ff','#ffffff','#e8503a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.03, slow = u01((f-d)*4), hit = f < .3+d, i, n = p.lean ? 3 : 5;
  if (slow <= 0) return;
  if (!hit) {
    for (i = 0; i < n; i++) { var t = i/n, sx = x+p.bx*(1-t)*.6, sy = y-2+p.by*(1-t)*.6; R(g,sx-1,sy,2,2,c[2]); }
    stamp(g,FRUIT,[K,c[5],'#7a1c1c',W],x+8,y-16-slow*3,2);
    ring(g,x,y-6,12,7,p.lean ? 4 : 8,1,c[2],f*.8);
  } else {
    var k = u01((f-d)*6);
    var hb = 1-abs(k*2-1); for (i = 0; i < 4; i++) R(g,x-8+i*4-1,y-12+((i*5)%7)-hb*3,2,rnd(8*hb)+1,i%2 ? c[1] : c[3]);
    if (k < .7) spark(g,x,y-8,rnd(4*s),W);
    if (p.up && !p.lean) stamp(g,NOTE,[K,c[1]],x-10,y-24-k*6,2);
  }
});

rider('dash', ['#c8322c','#8a1c1c','#e8b84a','#ff6a5a','#bfe4ff'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), q = ease(u01(f*5)), l = L*q, ox = -p.dy, oy = p.dx, i, hx = x+p.dx*l, hy = y-4+p.dy*l;
  for (i = 0; i < 6; i++) { var t = i/6; if (t > q) break; R(g,x+p.dx*l*t-2,y-4+p.dy*l*t-1,4,2,i%2 ? c[1] : c[3]); }
  if (q < 1) { ring(g,hx,hy+4,5,2,p.lean ? 4 : 7,2,c[1],f*30); B(g,hx-3,hy-8,6,7,c[1]); R(g,hx-2,hy-11,4,3,c[3]); }
  if (!p.lean) for (i = 0; i < 4; i++) { var t2 = u01(q-i*.15); if (t2 <= 0) continue; var wx = x+p.dx*L*t2, wy = y+2+p.dy*L*t2, side = i%2 ? 1 : -1, up = abs(sin(f*16+i))*5; R(g,wx+ox*side*6-1,wy+oy*side*6-up,2,2,c[5]); R(g,wx+ox*side*8,wy+oy*side*8-up*.6,1,1,W); }
  if (f > .2) for (i = 0; i < 2; i++) { var a = f*12+i*PI; R(g,x+p.dx*L*.6+cos(a)*5-1,y-18+p.dy*L*.6+sin(a)*2,3,3,c[3]); }
});

rider('jessie', ['#f2c84a','#c8322c','#f4f0e8','#fff6a0','#7a4a2c'], 'shout', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(94,p.reach), q = ease(u01(f*5)), l = L*q, i, n = p.lean ? 3 : 5;
  if (f < .5) for (i = 0; i < 3; i++) { if (f*16 < i) continue; stamp(g,NOTE,[K,c[1]],x-8+i*8,y-26-i*3-f*10,2); }
  for (i = 0; i < n; i++) { var t = (i+1)/(n+1); if (t > q) continue; var nx = x+p.dx*L*t, ny = y-18-(i%2)*6-sin(f*9+i)*2; stamp(g,NOTE,[K,i%2 ? c[1] : c[2]],nx,ny,s > 1 ? 2 : 1.5); if (f > .2) dots(g,nx,ny+4,x,y-8,3,1,c[2]); }
  for (i = 1; i <= 4; i++) { var hx = x+p.dx*l*i/5, hy = y+3+p.dy*l*i/5; R(g,hx-1,hy,3,1,c[5]); }
  B(g,x+p.dx*l-3,y-9+p.dy*l-abs(sin(f*24))*3,7,4,c[5]); R(g,x+p.dx*l-2,y-13+p.dy*l-abs(sin(f*24))*3,5,2,c[2]);
});

rider('grievous', ['#7ac8f8','#5a5a68','#7ae08a','#e8f8ff','#e8e4d8'], 'slash', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var on = u01(f*7), r = 14*s*ease(on), i, k, n = p.lean ? 4 : 7;
  for (i = 0; i < 4; i++) {
    var dir = i < 2 ? 1 : -1, a = f*(14+i)*dir+i*PI/2, col = i%2 ? c[3] : c[1];
    if (on < (i+1)/4) continue;
    for (k = 1; k <= n; k++) { var t = k/n; R(g,x+cos(a)*r*t-1,y-8+sin(a)*r*t*.6-1,2,2,col); }
    R(g,x+cos(a)*r-1,y-8+sin(a)*r*.6-1,3,3,W);
  }
  if (f > .18) ring(g,x,y-6,r+4,(r+4)*.6,p.lean ? 8 : 14,1,c[5],f*6);
  if (f < .2) { R(g,x+4,y-24-f*20,2,2,'#c8c8c8aa'); R(g,x+6,y-27-f*24,3,2,'#c8c8c888'); }
});

rider('kakashi', ['#cfeaff','#4a6a3a','#8a6a4a','#c8a8ff','#ffffff','#2a3448'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 4 : 7, gather = u01(f*10), pop = u01((f-.16)*4);
  if (f < .1) { var cx = x+p.bx, cy = y-10+p.by; for (i = 0; i < n; i++) { var a = i*T/n+f*20, rr = 8*(1-gather)+2; R(g,cx+cos(a)*rr-1,cy+sin(a)*rr-1,2,2,c[1]); } spark(g,cx,cy,rnd(3+gather*2),W); }
  else if (f < .4) { var px = x+p.bx*.15, py = y-10; for (i = 0; i < 5; i++) R(g,px+(i%2 ? 2 : -2)+i*2-1,py+i*2-5,2,3,i%2 ? c[1] : W); spark(g,x,y-9,rnd(5*s),c[1]); }
  if (pop > 0) {
    R(g,x-8,y+4,16,1,c[6]); R(g,x-4,y+3,1,3,c[6]); R(g,x+3,y+3,1,3,c[6]);
    for (i = 0; i < 3; i++) { var hy = y+2-ease(u01(pop*1.4-i*.2))*9; if (hy < y+2) stamp(g,DOG,[K,c[3],c[3],'#d8b890',K],x-9+i*9,hy,s > 1 ? 1.5 : 1.2); }
  }
});
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI || !DS.WI.carol) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }

function bar(g, x0, y0, x1, y1, w, col, n) { n = n || max(2, rnd(max(abs(x1 - x0), abs(y1 - y0)) / 2)); for (var i = 0; i <= n; i++) { var t = i / n; R(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2;
  for (var i = 0; i < rows.length; i++) { var row = rows[i]; for (var j = 0, k; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}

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

    if (o.drop) spec.mark = function (c, e) { if (!c.calm) c.fx(nb + '_m', P(c, c.cx, c.cy, up, 0, max(.15, (e && e.dur) || .4))); };
    if (o.chain) spec.chain = function (c, a, b, n) { o.chain(c, a, b, n, up, col); };
    X.reg(sid, spec);
  });
}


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

X.kind('h1fly_storm_w', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .1, .4);
  for (var i = 0; i < 3; i++) { var a = f * 7 + i * 2.1, r = 12 + i * 3; for (var j = 0; j < 5; j++) R(g, x + cos(a - j * .18) * r - 1, y - 6 + sin(a - j * .18) * r * .45, 3 - (j > 2 ? 1 : 0), 1, j ? '#bfe4ff' : '#fffff1'); }
  g.globalAlpha = 1;
} });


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

X.kind('h1fly_kara_s', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .1, .35); var r = (p.up ? 46 : 32) * ease(u01(f * 2));
  for (var i = 0; i < 8; i++) { var a = i * T / 8 + .3, xx = x + cos(a) * r, yy = y + 2 + sin(a) * r * .45 - f * 10; R(g, xx - 1, yy - 2, 3, 5, '#8ab8ff'); R(g, xx, yy - 1, 1, 3, '#fffff1'); }
  g.globalAlpha = 1;
} });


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

X.kind('h1fly_kid_p', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = X.env(f, .05, .5); var e = ease(u01(f * 2));
  for (var i = 0; i < 6; i++) { var a = i * T / 6 + .5; disc(g, x + cos(a) * 9 * e, y - 6 + sin(a) * 6 * e, rnd(3 + e * 3), i % 2 ? '#f4f4f0' : '#d8d8d4'); }
  g.globalAlpha = 1;
} });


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

X.kind('h1fly_ulq_k', { L: 1, draw: function (g, p, f, time, view, x, y) {
  g.globalAlpha = f < .5 ? 1 : (1 - f) * 2;
  bar(g, x - 2, y - 14, x + 1, y - 9, 1, '#fffff1', 4); bar(g, x + 1, y - 9, x - 1, y - 5, 1, '#fffff1', 3); bar(g, x + 1, y - 9, x + 4, y - 7, 1, '#c8ffd8', 2);
  g.globalAlpha = 1;
} });
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, TAU = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*TAU/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function dir(p) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by);
  if (p.dx || p.dy) { var n = Math.sqrt(p.dx*p.dx+p.dy*p.dy); return [p.dx/n, p.dy/n]; }
  return m ? [-p.bx/m, -p.by/m] : [1, 0];
}


var OWN_END = {
  kizaru: ['rain', 'sun', '햇살 구슬을 비처럼 쏟기'], sengoku: ['pulse', 'sun', '금빛 햇무리를 겹겹이 퍼뜨리기'],
  kisame: ['return', 'axe', '빼앗은 기운을 큰 날로 거두기'], attuma: ['burst', 'wave', '물살을 둥글게 터뜨리기'],
  blackmanta: ['pull', 'arrow', '작살 줄로 끌어당기기'], captainhook: ['burst', 'bomb', '뱃머리 대포를 한꺼번에 쏘기'],
  tsuyu: ['sweep', 'leaf', '혀로 쓸고 연잎 띄우기'], reiner: ['plant', 'tower', '갑옷 어깨를 성벽처럼 박기'],
  colossus: ['toss', 'ball', '동료를 공처럼 던져 올리기'], hagrid: ['road', 'coin', '달린 길에 금화 흘리기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);
var SHARK = ['.......0.....','......010....','0....01110...','00.0011111100','0111111111440','00.0333333300','0....0000....'];
var BIKE = ['.......000.....','......06660....','.....0666660...','..00006666000..','033333333333330','.03300000033300','044400...004440','040040...040040','.0000.....0000.'];
var CLOCK = ['.00000.','0444440','0444040','0400440','0444440','.00000.'];



function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mar_' + id, from = null;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    var fx = from && from[2] === c ? from[0] : c.ux, fy = from && from[2] === c ? from[1] : c.uy;
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (fx-x)*16, by: (fy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {

    from = [c.ux, c.uy, c];
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var t = typeof target === 'function' ? target(i) : target, own = t === 'self' || t === 'line';
    var x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .24 : .14).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .06, .45);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


guest('kizaru', ['#ffe45c','#a88a2c','#fff6a0','#fff9c8'], 'zap', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var b = p.beat || 0, n = p.lean ? 4 : 7, big = b >= 2 ? 1.5 : 1, i;
  for (i = 0; i < n; i++) {
    var d = i*.05, q = u01((f-d)*3.2), ox = (hs(i+b*13,7)-.5)*52*s, oy = (hs(i+b*13+5,7)-.5)*22*s;
    if (q <= 0) continue;
    var hx = x+ox-34*(1-q), hy = y+oy-6-56*(1-q);
    if (q < 1) { dots(g, hx, hy, hx-10, hy-16, 4, 2, c[3]); B(g, hx-2*big, hy-2*big, 4*big, 4*big, c[1]); R(g, hx-1, hy-1, 2, 2, W); }
    else if (f-d < .55) spark(g, x+ox, y+oy-6, rnd((3+2*big)*s), i%2 ? c[1] : W);
  }
  if (b >= 2 && f > .3 && f < .8) { ring(g, x, y-2, 26*s, 12*s, p.lean ? 8 : 14, 2, c[1], f*3); if (p.up) ring(g, x, y-2, 14, 7, 6, 2, '#ff8a3a', -f*4); }
});


guest('sengoku', ['#f2c84a','#a8801c','#fff1b6','#ffe27a'], 'holy', 'rise', function (i) { return i ? 'tile' : 'self'; }, function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*2.6));
  if (!p.beat) {
    g.globalAlpha *= .38; disc(g, x, y-10, rnd(12*s*q)+2, c[1]); g.globalAlpha /= .38;
    ring(g, x, y-26, 11*s*q, 11*s*q, p.lean ? 8 : 14, 2, c[1], f*2); ring(g, x, y-26, 8*s*q, 8*s*q, 8, 1, W, -f*2);
    for (i = 0; i < (p.lean ? 3 : 5); i++) { var a = -PI/2+(i-2)*.38, l = rnd(10*s*q); dots(g, x+cos(a)*18*s, y-10+sin(a)*18*s, x+cos(a)*(18*s+l), y-10+sin(a)*(18*s+l), 3, 2, c[3]); }
    return;
  }
  var ux = x+p.bx, uy = y+p.by, n = p.lean ? 3 : 5;
  if (f < .45) { B(g, ux-4, uy-14, 8, 8, c[1]); R(g, ux-3, uy-18, 1, 4, c[1]); R(g, ux-1, uy-19, 1, 5, c[1]); R(g, ux+1, uy-19, 1, 5, c[1]); R(g, ux+3, uy-18, 1, 4, c[1]); R(g, ux-2, uy-12, 4, 1, c[2]); }
  for (i = 0; i < n; i++) {
    var t = u01(f*2.2-i*.14); if (t <= 0 || t >= 1) continue;
    var rx = ux+(x-ux)*t, ry = uy-8+(y-6-uy+8)*t, r = (5+t*9)*s;
    ring(g, rx, ry, r*.45, r, p.lean ? 10 : 16, 2, c[1], 0); ring(g, rx, ry, r*.3, r*.7, 8, 1, W, .2);
  }
  if (f > .42 && f < .8) { ring(g, x, y-6, 22*s*u01((f-.42)*4), 10*s*u01((f-.42)*4), 14, 2, c[1], 0); spark(g, x, y-6, rnd(7*s), W); }
});


guest('kisame', ['#5ab4e8','#1c4a7a','#d8f6ff','#8ad8ff','#e8f8ff'], 'water', 'back', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, q = p.still ? .6 : ease(u01(f*1.8)), hx = x+d[0]*L*q, hy = y-4+d[1]*L*q, i, n = p.lean ? 4 : 8;
  for (i = 1; i <= n; i++) { var t = q-i*.06; if (t <= 0) break; var wx = x+d[0]*L*t, wy = y-4+d[1]*L*t; R(g, wx-1+(i%2)*2, wy+3-(i%3), 2, 2, i%2 ? c[3] : c[1]); }
  if (q < 1) stamp(g, SHARK, c, hx, hy, rnd(2*s), d[0] < 0);
  else if (f < .7) { ring(g, hx, hy, 12*s, 6*s, 10, 2, c[1], f*3); spark(g, hx, hy, rnd(5*s), W); }
  if (p.beat && f > .4) {
    var k = u01((f-.4)*2.2);
    for (i = 0; i < (p.lean ? 4 : 7); i++) { var t2 = u01(k-i*.08), ex = x+d[0]*L*(1-t2), ey = y-6+d[1]*L*(1-t2)+sin(i*1.7+f*9)*4; if (t2 > 0 && t2 < 1) { B(g, ex-2, ey-2, 4, 4, c[1]); R(g, ex-1, ey-1, 2, 2, c[5]); } }
    if (k > .8) { R(g, x-6, y-22, 2, 6, c[1]); R(g, x+4, y-24, 2, 7, c[1]); }
  }
});


guest('attuma', ['#7ad8e8','#1a3a4a','#e8dcc0','#b8f4ff'], 'water', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*4), w = ease(u01((f-.22)*1.8)), r = 48*s*w;
  if (f < .3) { var a = -1.6+q*1.5; dots(g, x+6, y-10, x+6+cos(a)*20, y-10+sin(a)*20, 6, 3, c[3]); R(g, x+5+cos(a)*20, y-11+sin(a)*20, 3, 3, W); }
  if (w > 0) {
    ring(g, x, y+3, r, r*.5, p.lean ? 10 : 18, 3, c[1], 0); ring(g, x, y+3, r*.75, r*.37, p.lean ? 8 : 12, 2, c[3], .2);
    for (i = 0; i < (p.lean ? 5 : 9); i++) { var b = i*TAU/9+.3, h = sin(w*PI)*14*s; R(g, x+cos(b)*r-1, y+3+sin(b)*r*.5-h, 2, 4, c[1]); R(g, x+cos(b)*r-1, y+1+sin(b)*r*.5-h, 2, 2, W); }
    if (f < .5) { R(g, x-10, y+2, 20, 2, c[2]); R(g, x-6, y, 12, 2, c[2]); }
  }
  if (p.up && w > 0) {
    for (i = 0; i < 2; i++) { var e = f*TAU*.8+i*PI, wx = x+cos(e)*r*.9, wy = y+2+sin(e)*r*.45; g.globalAlpha *= .6; R(g, wx-9, wy-2, 18, 4, '#16303e'); R(g, wx-5, wy-4, 10, 2, '#16303e'); R(g, wx+(cos(e+PI/2) > 0 ? 9 : -12), wy-4, 3, 8, '#16303e'); g.globalAlpha /= .6; }
  }
});


guest('blackmanta', ['#e83a3a','#22222c','#ffb0a0','#ff6a5a','#8a8a9a'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var ux = x+p.bx, uy = y+p.by-12, i;
  if (!p.beat) {
    var go = ease(u01(f*3)), back = u01((f-.45)*2.4), tx = ux+(x-ux)*go*(1-back*.6), ty = uy+(y-6-uy)*go*(1-back*.6), n = p.lean ? 6 : 12;
    for (i = 0; i <= n; i++) { var t = i/n, sag = back > 0 ? 0 : sin(t*PI)*5*(1-go); R(g, ux+(tx-ux)*t-1, uy+(ty-uy)*t+sag-1, 2, 2, c[5]); }
    var d = dir(p); B(g, tx-2+d[0]*3, ty-2+d[1]*3, 4, 4, c[4]); R(g, tx-1+d[0]*5, ty-1+d[1]*5, 2, 2, c[5]);
    if (go >= 1 && back < .3) spark(g, tx, ty, rnd(5*s), c[3]);
    return;
  }
  var q = u01(f*3.4), off = [-3, 3];
  for (var k = 0; k < 2; k++) {
    var sx = ux+off[k], ex = sx+(x+off[k]*.5-sx)*q, ey = uy+(y-6-uy)*q;
    if (f < .62) { dots(g, sx, uy, ex, ey, p.lean ? 8 : 18, 3, c[1]); dots(g, sx, uy, ex, ey, p.lean ? 8 : 18, 1, c[3]); }
  }
  if (q >= 1 && f < .75) { spark(g, x, y-6, rnd(6*s), c[3]); ring(g, x, y-6, 9*s, 9*s, 8, 2, c[1], f*4); R(g, x-12*s, y-6, 6*s, 1, c[1]); R(g, x+6*s, y-6, 6*s, 1, c[1]); }
});


guest('captainhook', ['#a86ad8','#5a1a2a','#e0c8ff','#c89aff','#c9d2e4','#7aa8ff'], 'curse', 'back', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 5 : 9;
  if (!p.beat) {
    var gl = u01(f*4); B(g, x+6, y-22, 2, 6, c[5]); R(g, x+8, y-24, 3, 2, c[5]);
    if (gl > .3 && f < .6) spark(g, x+9, y-24, rnd(6*s), W);
    for (i = 0; i < n; i++) { var a = i*TAU/n+.4, d = u01(f*2.4-i*.05), dx = x+cos(a)*30*s, dy = y-14+sin(a)*12*s+d*8; if (d > 0 && d < 1) { R(g, dx-1, dy-2, 2, 3, c[6]); R(g, dx-1, dy+1, 2, 1, W); } }
    return;
  }
  if (f < .25) { B(g, x+8, y-14, 6, 3, c[5]); spark(g, x+17, y-13, 4, '#ffd04a'); }
  var w = ease(u01((f-.1)*2));
  for (i = 0; i < n; i++) { var b = i*TAU/n, r = 30*s*w, sz = rnd((4-w*2)*s)+2; g.globalAlpha *= .8; R(g, x+cos(b)*r-sz/2, y-4+sin(b)*r*.5-sz/2-w*6, sz, sz, i%2 ? c[1] : c[3]); g.globalAlpha /= .8; }
  if (f > .55) { var cy = y-30-u01((f-.55)*3)*8, wob = (rnd(f*20)%2) ? 1 : -1; stamp(g, CLOCK, c, x-14+wob, cy, 2); }
});


guest('tsuyu', ['#e86a8a','#2a5a3a','#9ad8e8','#ff9ab8','#d8f6ff'], 'swoosh', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, out = f < .45 ? ease(u01(f/.45)) : 1-ease(u01((f-.45)/.4)), len = L*out, i, n = p.lean ? 8 : 14;
  var sx = x+d[0]*4, sy = y-10+d[1]*4, wv = sin(f*18)*2*(1-out*.5);
  for (i = 0; i <= n; i++) { var t = i/n, tx = sx+d[0]*len*t-d[1]*wv*t, ty = sy+d[1]*len*t+d[0]*wv*t; R(g, tx-1.5, ty-1.5, 3, 3, c[1]); }
  var ex = sx+d[0]*len, ey = sy+d[1]*len;
  if (len > 4) { B(g, ex-3, ey-3, 6, 6, c[1]); R(g, ex-1, ey-2, 2, 2, W); }
  if (p.up && len > 8) for (i = 0; i < (p.lean ? 4 : 7); i++) { var t3 = i/6; R(g, sx+d[0]*len*t3+d[1]*6-1, sy+d[1]*len*t3-d[0]*6+sin(i+f*10)*2, 2, 3, c[5]); }
  if (out > .9) for (i = 0; i < 5; i++) { var a = i*1.25+f*3; R(g, ex+cos(a)*8*s, ey+sin(a)*5*s, 2, 2, c[3]); }
});


guest('reiner', ['#f2e8c8','#4a3a2a','#c8b89a','#ffffff','#e8dcc0'], 'shieldSlam', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*3.4)), n = p.lean ? 4 : 6;
  if (f < .35) for (i = 0; i < n; i++) { var a = i*TAU/n+.5, r = 22*(1-q)+6; B(g, x+cos(a)*r-3, y-10+sin(a)*r*.7-2, 6, 4, c[5]); }
  var w = ease(u01((f-.3)*2.2));
  if (w > 0) {
    var r2 = 32*s*w, m = p.lean ? 8 : 12;
    for (i = 0; i < m; i++) { var b = i*TAU/m, j = (i%2 ? .8 : 1); dots(g, x+cos(b)*r2*.45*j, y+3+sin(b)*r2*.22*j, x+cos(b)*r2*j, y+3+sin(b)*r2*.5*j, 3, 2, c[2]); }
    if (f < .55) { R(g, x-r2, y+3, r2*2, 1, c[1]); spark(g, x, y-6, rnd(6*s), W); }
    if (f > .5) for (i = 0; i < 3; i++) { var u = u01((f-.5)*2-i*.1); if (u > 0) { g.globalAlpha *= .7; disc(g, x-8+i*8, y-16-u*14, rnd(3+u*3), c[4]); g.globalAlpha /= .7; } }
  }
});


guest('colossus', ['#d8e0ec','#7a8494','#c8102e','#ffffff','#f2c84a'], 'quakeHit', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var ux = x+p.bx, uy = y+p.by, n = p.up ? 4 : 3, i;
  for (i = 0; i < n; i++) {
    var t = u01((p.still ? .3 : f)*2.4-i*.12); if (t <= 0 || t >= 1) continue;
    var a = (i-(n-1)/2)*.6, tx = x+cos(a)*10, ty = y+sin(a)*5, bx = ux+(tx-ux)*t, by = uy-10+(ty-uy+10)*t-sin(t*PI)*30;
    disc(g, bx, by, 4, i%2 ? c[5] : c[3]); R(g, bx-1, by-3, 2, 2, W);
    if (!p.lean) R(g, bx-(tx-ux)*.06-1, by+3, 2, 2, c[1]);
  }
  var land = u01((f-.48)*3);
  if (land > 0 && f < .9) {
    ring(g, x, y+3, 20*s*ease(land), 9*s*ease(land), p.lean ? 10 : 16, 3, c[1], 0); ring(g, x, y+3, 14*s*ease(land), 6*s*ease(land), 10, 2, c[4], .3);
    if (land < .5) { spark(g, x, y-6, rnd(7*s), W); spark(g, x-10, y-2, 3, c[1]); spark(g, x+10, y-2, 3, c[1]); }
  }
});


guest('hagrid', ['#f08ab8','#3a2a1c','#c8ccd8','#ffb0d8','#f2c84a','#6a4a2c'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var d = dir(p), L = p.reach, q = p.still ? .6 : ease(u01(f*1.7)), hx = x+d[0]*L*q, hy = y-6+d[1]*L*q-sin(q*PI)*4, i, n = p.lean ? 4 : 7;
  for (i = 1; i <= n; i++) { var t = q-i*.09; if (t <= 0) break; g.globalAlpha *= .55; disc(g, x+d[0]*L*t, y-4+d[1]*L*t-i, rnd(2+i*.6), '#b8b0a8'); g.globalAlpha /= .55; }
  for (i = 0; i < (p.lean ? 3 : 5); i++) { var tt = (i+.5)/5; if (tt > q) break; var age = u01((q-tt)*4), cx = x+d[0]*L*tt, cy = y-2+d[1]*L*tt-sin(age*PI)*10; B(g, cx-2, cy-2, 4, 4, c[5]); R(g, cx-1, cy-1, 1, 1, W); }
  if (q < 1) stamp(g, BIKE, c, hx, hy, p.lean ? 2 : rnd(2.6*s), d[0] < 0);
  else if (f < .75) { B(g, hx-4, hy-4, 8, 8, c[6]); spark(g, hx, hy-6, rnd(5*s), W); }
  if (p.up) for (i = 0; i < (p.lean ? 3 : 6); i++) { var t4 = q-i*.07; if (t4 > 0) spark(g, x+d[0]*L*t4+(i%2 ? 5 : -5), y-10+d[1]*L*t4, 2, c[1]); }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); } }

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}

function bar(g, x0, y0, x1, y1, w, col) {
  var n = max(1, rnd(max(abs(x1-x0), abs(y1-y0))/2));
  for (var i = 0; i <= n; i++) { var t = i/n; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}
var MOCHI = ['..00000..', '.0444440.', '044444440', '044444440', '044444440', '.0444440.', '..00000..'];
var KNIGHT = ['...55....', '..0110...', '.011110..', '.010010..', '.011110..', '..0110...', '.033330..', '03333330.', '0.3333.0.', '..3..3...', '..0..0...'];
var WIGHT = ['..0000..', '.022220.', '.065560.', '.022220.', '..0220..', '.022220.', '02022020', '..0..0..'];
var SKULL = ['..0000000.', '.044444440', '04554445540', '04444444440', '.044444440', '..0404040.'];


var OWN_END = {
  okoye: ['plant', 'ring', '창을 꽂고 금빛 고리 퍼뜨리기'], oberyn: ['rain', 'vial', '독방울을 흩뿌리기'],
  katakuri: ['drop', 'bowl', '떡메로 떡 치듯 내리찍기'], maul: ['wheel', 'moon', '붉은 반달 둘을 바퀴처럼 굴리기'],
  renji: ['relay', 'chain', '마디 칼을 적마다 이어 감기'], orm: ['rise', 'wave', '발밑에서 물기둥 솟구치기'],
  endorsi: ['road', 'star', '달려간 길 끝에서 별 터뜨리기'], saturn: ['cage', 'tower', '둘레에 조용한 벽 세우기'],
  polnareff: ['rake', 'star', '칼끝 별빛으로 여러 번 찌르기'], nightking: ['drop', 'ice', '얼음 창을 내리꽂기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_pike_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .2);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.2 : 1 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .34, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .22 : .12).stop(up ? .05 : .025);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


guest('okoye', ['#e0443c','#6e1a1e','#f7c75b','#ff8a6a','#c9d2e4','#8a7ad8'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.2)), L = min(96,p.reach), l = L*q, n = p.lean ? 5 : 9, i, hx = x+p.dx*l, hy = y-6+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, w = rnd((1-t)*3*s)+1; R(g,x+p.dx*l*t-p.dy*w-1,y-6+p.dy*l*t+p.dx*w-1,2,2,c[1]); R(g,x+p.dx*l*t+p.dy*w-1,y-6+p.dy*l*t-p.dx*w-1,2,2,c[2]); }
  bar(g,hx-p.dx*16,hy-p.dy*16,hx,hy,3,K); bar(g,hx-p.dx*16,hy-p.dy*16,hx,hy,1,c[5]);
  B(g,hx+p.dx*2-2,hy+p.dy*2-2,4,4,W); if (!p.lean) R(g,hx-p.dx*9-p.dy*3,hy-p.dy*9-p.dx*3,2,2,c[6]);
  if (q >= 1) { var e = ease(u01((f-.32)/.5)), r = 10+20*e*s; ring(g,hx,hy+6,r,r*.5,p.lean ? 10 : 16,2,c[3],f*2); if (f < .8) spark(g,hx,hy,rnd(5*s),W); }
});

guest('oberyn', ['#e8b84a','#7a4a1a','#5ab84a','#fff07a','#c9d2e4','#7ae06a'], 'slash', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var i, L = min(80,p.reach);
  if (f < .45) { var a = f*24; for (i = 0; i < 2; i++) { var aa = a+i*PI; bar(g,x-cos(aa)*12*s,y-8-sin(aa)*6,x+cos(aa)*12*s,y-8+sin(aa)*6,2,i ? c[3] : c[1]); } if (!p.lean) ring(g,x,y-8,13*s,7,10,1,c[5],a); }
  var q = ease(u01(f*3.4)), l = L*q, n = p.lean ? 6 : 10;
  if (f > .75) return;
  bar(g,x,y-6,x+p.dx*l,y-6+p.dy*l,2,c[1]); bar(g,x,y-7,x+p.dx*l,y-7+p.dy*l,1,W);
  for (i = 0; i < n && i/n <= q; i++) { var t = (i+.5)/n, dr = u01((f-.15-t*.2)*3)*10; B(g,x+p.dx*L*t-1,y-4+p.dy*L*t+dr,2,3,c[3]); }
});

guest('katakuri', ['#f4f0e8','#a8323a','#ff5a5a','#ffffff','#d8d0c8'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var z = (p.beat === 2 ? 3 : 2)*(s > 1 ? 1.2 : 1), drop = u01(f*8), i;
  if (drop < 1) { R(g,x-8*s,y+5,rnd(16*s*drop),2,'#1b162666'); stamp(g,MOCHI,c,x,y-4-40*(1-drop)*(1-drop),z); return; }
  if (f > .7) return; var e = ease(u01((f-.12)*3)), r = (6+6*e)*s*(p.beat === 2 ? 1.15 : 1); if (f > .45) g.globalAlpha *= 1-(f-.45)*3.6;
  disc(g,x,y+4,r*.9,K); disc(g,x,y+3,r*.8,c[5]); disc(g,x-2,y+2,r*.55,c[4]);
  if (!p.lean) for (i = 0; i < 6; i++) { var a = i*T/6+.3, k = r*(1.2+.4*e); B(g,x+cos(a)*k-1,y+3+sin(a)*k*.5-1,2,2,W); }
  if (f < .55) spark(g,x,y-6,rnd(5*s),c[2]);
});

guest('maul', ['#e83a3a','#5a1010','#ffd0c8','#ff7a6a'], 'whirl', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), L = min(96,p.reach), l = L*q, cx = x+p.dx*l, cy = y-7+p.dy*l, a = f*30, r = 11*s, i, n = p.lean ? 3 : 5;
  for (i = 1; i <= n; i++) { var t = l*i/(n+1); ring(g,x+p.dx*t,y-7+p.dy*t,r*.8,r*.4,8,1,c[2],a*.5); }
  bar(g,cx-cos(a)*r,cy-sin(a)*r,cx+cos(a)*r,cy+sin(a)*r,3,c[1]); bar(g,cx-cos(a)*r,cy-sin(a)*r,cx+cos(a)*r,cy+sin(a)*r,1,c[3]);
  B(g,cx-2,cy-2,4,4,'#5a5a66');
  if (q >= 1 && f < .7) { ring(g,cx,cy,r+4,r*.6,12,2,c[1],a); spark(g,cx,cy,rnd(5*s),W); }
});

guest('renji', ['#c9d2e4','#5a5a6a','#c8322c','#e8dcc0','#ff5a3a'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var out = f < .5 ? ease(u01(f*4)) : 1-ease(u01((f-.5)*2.4)), L = min(70,p.reach), l = L*out, n = 6, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/n, wv = sin(f*14+i)*3*(1-out*.5), xx = x+p.dx*l*t-p.dy*wv, yy = y-7+p.dy*l*t+p.dx*wv;
    if (s > 1) { B(g,xx-3,yy-3,6,6,c[1]); R(g,xx-1,yy-1,2,2,c[2]); }
    else { B(g,xx-2,yy-2,5,4,c[1]); R(g,xx+p.dx*3-p.dy*3,yy+p.dy*3-p.dx*3,2,2,W); }
  }
  var hx = x+p.dx*l, hy = y-7+p.dy*l;
  if (s > 1) { stamp(g,SKULL,c,hx+p.dx*6,hy,2,p.dx < 0); if (out > .9 && f < .55) { bar(g,hx,hy,hx+p.dx*24,hy+p.dy*24,3,c[5]); bar(g,hx,hy,hx+p.dx*24,hy+p.dy*24,1,W); } }
  else if (out > .9) spark(g,hx,hy,rnd(4*s),c[3]);
});

guest('orm', ['#5ac8e8','#1e3a6a','#c9d2e4','#8ae0f8','#2a5a9a'], 'water', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var L = min(84,p.reach), n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/n, k = u01((f-t*.18)*2.6), up = sin(k*PI), h = rnd(up*26*s), xx = x+p.dx*L*t, yy = y+4+p.dy*L*t;
    if (h < 1) continue;
    B(g,xx-4,yy-h,8,h,c[5]); R(g,xx-2,yy-h,3,h,c[1]); R(g,xx-3,yy-h-2,6,2,W);
    if (!p.lean && up > .6) { R(g,xx-7,yy-h+4,2,2,c[1]); R(g,xx+6,yy-h+6,2,2,c[1]); }
  }
  if (f < .3) { bar(g,x,y-20,x+p.dx*10,y-4+p.dy*10,2,c[3]); spark(g,x+p.dx*10,y-4,3,W); }
});

guest('endorsi', ['#8ac8f0','#4a3a8a','#e8c64a','#c8f0ff','#7a5ab8'], 'kick', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.6)), L = min(84,p.reach), l = L*q, i, hx = x+p.dx*l, hy = y-6+p.dy*l;
  for (i = -1; i <= 1; i++) { var o = i*4*s, st = l*(.2+abs(i)*.15); bar(g,x+p.dx*st-p.dy*o,y-6+p.dy*st+p.dx*o,hx-p.dy*o,hy+p.dx*o,i ? 1 : 2,i ? c[5] : c[1]); }
  disc(g,hx,hy,5*s,c[1]); disc(g,hx,hy,3*s,W);
  if (q >= 1 && f < .85) { var e = ease(u01((f-.28)*2.5)); spark(g,hx,hy,rnd((5+6*e)*s),c[3]); if (!p.lean) ring(g,hx,hy,12*e*s,6*e*s,8,2,c[1],0); }
});

guest('saturn', ['#b89ae8','#3a1e5a','#e8d8ff','#d8c8ff','#9a8ab8'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var e = ease(u01(f*2.2)), r = 34*s*e, n = p.lean ? 10 : 18, i;
  B(g,x-1,y-26,2,30,c[5]); R(g,x-8,y-26,8,2,c[3]); R(g,x-9,y-24,3,2,c[3]);
  ring(g,x,y+4,r,r*.5,n,2,c[1],0); if (!p.lean) ring(g,x,y+4,r*.7,r*.35,n,1,c[2],.2);
  if (f > .3) {
    var w = ease(u01((f-.3)*2.4)), wr = 24*s;
    for (i = 0; i < n; i++) { var a = i*T/n, hh = rnd(w*12*s*(.6+.4*sin(a))); if (sin(a) > -.2 || p.lean) R(g,x+cos(a)*wr-1,y+4+sin(a)*wr*.5-hh,2,hh,i%2 ? c[1] : c[3]); }
  }
  if (f < .3) spark(g,x,y+4,rnd(6*s),W);
});

guest('polnareff', ['#d8dce8','#5a6078','#c8b8f0','#ffffff','#e8e8f0','#c8b8f0'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, kx = x+ax*14, ky = y-8+ay*8, i, n = s > 1 ? 6 : 5;
  if (s > 1 && !p.lean) { g.globalAlpha *= .4; stamp(g,KNIGHT,c,kx-6,ky,2,ax > 0); stamp(g,KNIGHT,c,kx+6,ky,2,ax > 0); g.globalAlpha /= .4; }
  stamp(g,KNIGHT,c,kx,ky,2,ax > 0);
  for (i = 0; i < n; i++) {
    var t0 = i*.08, k = u01((f-t0)*7); if (k <= 0 || k >= 1) continue;
    var oy = ((i*37)%9-4)*1.4, ox = ((i*53)%7-3);
    bar(g,kx-ax*2,ky+oy*.3,x+ox,y-7+oy,2,c[3]); bar(g,kx-ax*2,ky+oy*.3,x+ox,y-7+oy,1,W); spark(g,x+ox,y-7+oy,3,c[5]);
  }
  if (f > .45 && f < .7) spark(g,x,y-7,rnd(7*s),W);
});

guest('nightking', ['#a8e0f0','#1e2a40','#5ac8ff','#d8f4ff','#3a4a6a','#5ac8ff'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 8 : 14, sw = u01(f*3);
  if (sw < 1) { var a = sw*T; bar(g,x,y-8,x+cos(a)*16*s,y-8+sin(a)*8,2,c[1]); ring(g,x,y-4,16*s,8,n,1,c[3],a); }
  var rise = ease(u01((f-.2)*2.4)), spots = s > 1 ? [-18,0,18] : [-14,14];
  for (i = 0; i < spots.length; i++) {
    var sx = x+spots[i]*s, sy = y+8-rnd(rise*12);
    if (rise > 0) { R(g,sx-6,y+9,12,2,'#1b162688'); g.save(); g.beginPath(); g.rect(sx-12,y-40,24,49); g.clip(); stamp(g,WIGHT,c,sx,sy,2); g.restore(); }
  }
  if (!p.lean) for (i = 0; i < 6; i++) { var fy = ((f*40+i*13)%30); R(g,x-20+i*8,y-26+fy,1,1,W); }
});
})();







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

function stamp(g, rows, pal, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i];
    for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, pal[row.charCodeAt(j) - 48]); } }
}
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }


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


var D = {}, D0 = {};
X.kind('h1arc', { L: 1, draw: function (g, p, f, time, V, x, y) { var d = D[p.m]; if (!d) return; g.globalAlpha = p.still ? 1 : X.env(f, .05, p.out || .25); d(g, p, p.still ? (p.fz == null ? .5 : p.fz) : f, x, y, time); g.globalAlpha = 1; } });
X.kind('h1arc0', { L: 0, draw: function (g, p, f, time, V, x, y) { var d = D0[p.m]; if (!d) return; g.globalAlpha = p.still ? .8 : X.env(f, .05, .35); d(g, p, p.still ? (p.fz == null ? .5 : p.fz) : f, x, y, time); g.globalAlpha = 1; } });
function put(c, m, o) { o.m = m; o.still = c.calm; o.lean = c.lite; return c.fx('h1arc', o); }
function put0(c, m, o) { o.m = m; o.still = c.calm; o.lean = c.lite; return c.fx('h1arc0', o); }
function to(p) { return [(p.x1 - p.x) * 16, (p.y1 - p.y) * 16]; }


D.reticle = function (g, p, f, x, y) {
  var q = ease(u01(f * 4)), n = p.n || 1, i, c = p.c || '#ffe8a0';
  for (i = 0; i < n; i++) { var r = rnd((22 - 13 * q) * (1 + i * .45)), yy = y - 6, k = 4;
    R(g, x - r, yy - r, k, 1, c); R(g, x - r, yy - r, 1, k, c); R(g, x + r - k + 1, yy - r, k, 1, c); R(g, x + r, yy - r, 1, k, c);
    R(g, x - r, yy + r, k, 1, c); R(g, x - r, yy + r - k + 1, 1, k, c); R(g, x + r - k + 1, yy + r, k, 1, c); R(g, x + r, yy + r - k + 1, 1, k, c); }
  if (q >= 1) { R(g, x - 1, y - 7, 3, 3, f < .4 ? W : c); R(g, x - 6, y - 6, 3, 1, c); R(g, x + 4, y - 6, 3, 1, c); }
};

D.casing = function (g, p, f, x, y) {
  var t = u01(f * 1.6), b = t < .55 ? t / .55 : (t - .55) / .45, h = t < .55 ? 16 : 5, xx = x - p.dx * (4 + 14 * t), yy = y - 6 - 4 * h * b * (1 - b) + (t < .55 ? 6 * b : 6);
  R(g, xx - 1, yy - 1, 3, 2, K); R(g, xx, yy - 1, 2, 1, '#e8c060');
};
D.dog = function (g, p, f, x, y) { stamp(g, f > .25 ? DOG : DOG2, [K, '#2a2a30'], x + p.side * 10, y + 2, 1, p.side < 0); };

D.tracer = function (g, p, f, x, y) {
  var d = to(p), q = ease(u01(f * 2.4)), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, a = q * L, b = max(0, a - 22), i;
  for (i = b; i <= a; i += 2) R(g, x + ax * i - 1, y - 6 + ay * i - 1, i > a - 4 ? 3 : 2, i > a - 4 ? 3 : 2, i > a - 4 ? W : p.c);
};

D.smoke = function (g, p, f, x, y) {
  var n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) { var t = u01(f * 1.3 - i * .08), s = 1 + rnd(t * 3); if (t <= 0 || t >= 1) continue;
    R(g, x + sin(t * 6 + i) * 3 - s / 2 + (p.ox2 || 0), y - 8 - t * 22 - i * 2, s + 1, s + 1, i % 2 ? '#c8c4bc' : '#e8e4dc'); }
};

D.gauge = function (g, p, f, x, y) {
  var q = u01(f * 2.5), w = 16, cut = rnd(w * (p.kk || .5) * q);
  B(g, x - w / 2, y - 22, w, 2, '#3a6aa8'); R(g, x + w / 2 - cut, y - 22, cut, 2, W); if (q < 1) R(g, x + w / 2 - cut - 1, y - 24, 1, 6, W);
};

D.saucer = function (g, p, f, x, y) {
  var d = to(p), q = ease(f), xx = x - d[0] * .6 + d[0] * 1.8 * q, yy = y - 34 - d[1] * .3 + d[1] * 1.2 * q;
  g.globalAlpha *= .55; stamp(g, SAUCER, ['#14141c', '#2a2a36', '#3a3a48'], xx, yy, 2, d[0] < 0); g.globalAlpha /= .55;
  if (!p.lean) { R(g, xx - (d[0] < 0 ? -18 : 18), yy + 2, 2, 2, '#7ad0ff'); }
};

D.sniff = function (g, p, f, x, y) { for (var i = 0; i < 3; i++) { var t = u01(f * 1.6 - i * .15); if (t <= 0 || t >= 1) continue; var yy = y - 26 - i * 4 - t * 6, xx = x + p.side * (6 + t * 6); R(g, xx, yy, 2, 1, '#e8e0cc'); R(g, xx + 2, yy - 1, 2, 1, '#e8e0cc'); R(g, xx + 4, yy, 2, 1, '#e8e0cc'); } };

D.arrow = function (g, p, f, x, y) {
  var d = to(p), q = u01(f * (p.kk || 3)), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, h = (p.h || 8) * 4 * q * (1 - q), hx = x + d[0] * q, hy = y - 7 + d[1] * q - h, i;
  if (q >= 1) { R(g, hx - ax * 6 - 1, hy - ay * 6, 3, 3, p.c); R(g, hx - 1, hy - 1, 3, 3, p.c2 || W); return; }
  for (i = 1; i <= 8; i++) R(g, hx - ax * i - 1, hy - ay * i - 1, 2, 2, i > 5 ? p.c : '#d8cfb8');
  R(g, hx - 1, hy - 1, 3, 3, p.c2 || W);
};

D.leaf = function (g, p, f, x, y) { var n = p.lean ? 3 : 6, i; for (i = 0; i < n; i++) { var a = hs(i, p.sd || 2) * TAU, r = 4 + 14 * f, xx = x + cos(a) * r + sin(f * 9 + i) * 2, yy = y - 6 + sin(a) * r * .5 + f * 8; R(g, xx, yy, 2, 1, i % 2 ? '#3e6a3a' : '#7ac45a'); R(g, xx + 1, yy + 1, 1, 1, '#2a4a26'); } };
D.icon = function (g, p, f, x, y) { var q = ease(u01(f * 4)); stamp(g, p.rows, p.pal, x, y - 16 - 8 * q, p.z || 2); };

D.notes = function (g, p, f, x, y, time) {
  var n = p.lean ? 2 : p.n || 3, i;
  for (i = 0; i < n; i++) { var t = (f * 1.6 + i / n) % 1, xx = x + (i % 2 ? 1 : -1) * (6 + t * 8), yy = y - 18 - t * 20; stamp(g, NOTE, [K, i % 2 ? '#7ad0ff' : '#ffd060'], xx, yy, 1); }
  if (p.tape) { var bob = rnd(sin(time * 9) * 1.4); stamp(g, CASS, [K, W, '#4a4a54', '#22222c', '#e8862a'], x, y - 32 + bob, 1.5); var r = rnd(time * 8) % 2; R(g, x - 4 + r, y - 32 + bob, 1, 1, W); R(g, x + 3 - r, y - 32 + bob, 1, 1, W); }
};

D.jet = function (g, p, f, x, y, time) { var k = p.lean ? 1 : 2, i; for (i = 0; i < k; i++) { var fl = 3 + rnd(abs(sin(time * 30 + i)) * 4); R(g, x - 4 + i * 6, y + 6, 2, fl, '#ff9a3a'); R(g, x - 4 + i * 6, y + 6, 2, 2, '#ffe8a0'); } };

D.bolt = function (g, p, f, x, y) {
  var d = to(p), q = u01(f * 3.4), L = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1, ax = d[0] / L, ay = d[1] / L, hx = x + d[0] * q, hy = y - 8 + d[1] * q, i;
  if (q >= 1) { spark(g, hx, hy, 3, p.c); return; }
  for (i = 0; i < 6; i++) R(g, hx - ax * i * 1.5 - 1, hy - ay * i * 1.5 - 1, 2, 2, i < 2 ? W : p.c);
};

D.bomb = function (g, p, f, x, y, time) {
  var d = to(p), q = u01(f * 1.05), h = 28 * 4 * q * (1 - q), xx = x + d[0] * q, yy = y - 8 + d[1] * q - h, z = p.big ? 2 : 1.6;
  if (q >= 1) return;
  stamp(g, BOMB, [K, p.big ? '#3a4a68' : '#3a3a42', '#ff9a3a', rnd(time * 20) % 2 ? '#ffe8a0' : '#ff5a2a'], xx, yy, z);
};

D.blast = function (g, p, f, x, y) {
  var q = u01(f * 3.5), r = rnd((3 + 8 * ease(q)) * (p.big ? 1.2 : 1)), yy = y - 4, i;
  if (f < .22) { disc(g, x, yy, r + 1, K); disc(g, x, yy, r, p.c); disc(g, x, yy, rnd(r * .55), '#ffd060'); if (q < .4) disc(g, x, yy, rnd(r * .25) + 1, W); }
  else if (f < .5) { ring(g, x, yy, r + 3, (r + 3) * .7, p.lean ? 8 : 14, 2, p.c, f); ring(g, x, yy, r * .6, r * .45, 8, 2, '#ffd060', -f); }
  if (f > .35) { var s = 1 - (f - .35) / .65; for (i = 0; i < 3; i++) disc(g, x + (i - 1) * 5, yy - 4 - (1 - s) * 12 - (i % 2) * 3, rnd(2 + 2 * s), i % 2 ? '#8a8a92' : '#6a6a72'); }
  if (!p.lean && q < 1) for (i = 0; i < 6; i++) { var a = i * TAU / 6 + .3, l = r + 3 + 6 * q; R(g, x + cos(a) * l - 1, yy + sin(a) * l * .7 - 1, 2, 2, i % 2 ? p.c2 : '#ffd060'); }
};

D.trick = function (g, p, f, x, y) {
  var q = ease(u01(f * 3));
  if (p.v === 0) stamp(g, NET, [K, '#e8e4dc'], x, y - 8, rnd(1 + q));
  else if (p.v === 1) { disc(g, x - 6, y + 4, rnd(2 + 3 * q), '#2a5a2a'); disc(g, x - 6, y + 3, rnd(1 + 2 * q), '#9aff7a'); }
  else if (f < .5) { stamp(g, GLOVE, [K, '#d8342c'], x + 7 - p.dx * 8 * (1 - q), y - 12, 1); R(g, x + 7 - p.dx * 8 * (1 - q) - p.dx * 6, y - 10, 5, 1, '#c8c4b8'); }
};

D.scope = function (g, p, f, x, y) {
  var q = ease(u01(f * 4)), r = rnd(38 - 14 * q), o = r + 26, i, yy = y - 6;
  g.globalAlpha *= .42;
  for (i = -o; i < o; i += 3) { var w = rnd(Math.sqrt(max(0, o * o - i * i))), v = abs(i) < r ? rnd(Math.sqrt(r * r - i * i)) : 0;
    if (v) { R(g, x - w, yy + i, w - v, 3, K); R(g, x + v, yy + i, w - v, 3, K); } else R(g, x - w, yy + i, w * 2, 3, K); }
  g.globalAlpha /= .42;
  ring(g, x, yy, r, r, p.lean ? 16 : 28, 1, p.c, 0); R(g, x - r, yy, r - 4, 1, p.c); R(g, x + 5, yy, r - 4, 1, p.c); R(g, x, yy - r, 1, r - 4, p.c); R(g, x, yy + 5, 1, r - 4, p.c);
};

D.ward = function (g, p, f, x, y) { var q = ease(u01(f * 3)), yy = y - 14 - 4 * q; B(g, x - 3, yy - 3, 6, 5, p.c); R(g, x - 2, yy + 2, 4, 2, p.c); R(g, x - 1, yy + 4, 2, 1, p.c); R(g, x - 1, yy - 2, 2, 3, W); };

D.gather = function (g, p, f, x, y) {
  var q = ease(u01(f * 5)), n = p.big ? 5 : 3, i;
  for (i = 0; i < n; i++) { var a = i * TAU / n + .4, r = 18 * (1 - q); disc(g, x + cos(a) * r, y - 10 + sin(a) * r * .7, 2, '#d8202a'); }
  if (q >= 1 && f < .6) { R(g, x - 1, y - 11, 3, 3, '#ff4a4a'); R(g, x, y - 10, 1, 1, W); }
};

D.blood = function (g, p, f, x, y) {
  var q = ease(u01(f * 9)), L = p.len * q, fade = u01((f - .2) / .5), w = max(1, rnd((p.big ? 5 : 4) * (1 - fade))), i, hz = abs(p.dx) >= abs(p.dy);
  for (i = 4; i < L; i += 3) { var xx = x + p.dx * i, yy = y - 9 + p.dy * i;
    R(g, xx - (hz ? 1.5 : w / 2 + 1), yy - (hz ? w / 2 + 1 : 1.5), hz ? 3 : w + 2, hz ? w + 2 : 3, '#5a0a10'); R(g, xx - (hz ? 1.5 : w / 2), yy - (hz ? w / 2 : 1.5), hz ? 3 : w, hz ? w : 3, '#d8202a');
    if (w > 2) R(g, xx - (hz ? 1.5 : .5), yy - (hz ? .5 : 1.5), hz ? 3 : 1, hz ? 1 : 3, '#ff9a9a'); }
  if (f > .25 && !p.lean) for (i = 0; i < 5; i++) { var t = hs(i, 7), l = L * t; R(g, x + p.dx * l + (hs(i, 3) - .5) * 6, y - 9 + p.dy * l - (f - .25) * 14 * (1 + t), 1, 2, '#a8101a'); }
};

D.ledger = function (g, p, f, x, y) {
  var q = ease(u01(f * 3)), w = rnd(4 + 18 * q), yy = y - 34, i;
  R(g, x - w - 3, yy - 6, 4, 12, '#c8b898'); R(g, x + w - 1, yy - 6, 4, 12, '#c8b898');
  B(g, x - w, yy - 5, w * 2, 10, '#e8dcc0');
  for (i = 0; i < 4; i++) R(g, x - w + 2, yy - 3 + i * 2.4, max(0, w * 2 - 4), 1, i === 2 && f > .25 ? '#b8a0ff' : '#a8987a');
  if (f > .25 && f < .9) R(g, x - w + 1, yy + 1, w * 2 - 2, 3, '#8a5ad888');
};

D.cord = function (g, p, f, x, y) {
  var d = to(p), q = ease(u01(f * 3)), n = p.lean ? 10 : 16, i, wrap = u01((f - .3) * 4);
  for (i = 0; i <= n * q; i++) { var t = i / n, wv = sin(t * 12 + f * 8) * 3 * (1 - t); R(g, x + d[0] * t - d[1] / 30 * wv - 1, y - 10 + d[1] * t * .98 + d[0] / 30 * wv - 4 * sin(t * PI) - 1, 2, 2, '#b02a2a'); }
  if (wrap > 0) ring(g, x + d[0], y - 6 + d[1], 7, 4, rnd(12 * wrap), 2, '#d83a3a', f * 2);
};

D.twin = function (g, p, f, x, y) {
  var q = ease(u01(f * 2.4)), n = p.lean ? 7 : 12, i, k;
  for (k = 0; k < 2; k++) for (i = 0; i < n * q; i++) { var t = i / n, a = t * 8 + k * PI + f * 6, xx = x + cos(a) * (5 + t * 4), yy = y + 4 - t * 44; R(g, xx - 1.5, yy - 1.5, 3, 3, k ? '#e8e0d0' : '#b8b0a0'); if (i % 3 === 0) R(g, xx - 1, yy - 1, 2, 2, W); }
  B(g, x - 9, y + 2, 4, 6, '#f0e4c4'); B(g, x + 5, y + 2, 4, 6, '#e8d8b0');
};

D.weapon = function (g, p, f, x, y) {
  var q = u01(f * 6), yy = y - 6 - 60 * (1 - q) * (1 - q), w = WEAP[p.w % WEAP.length], pop = p.tag && f > .55;
  if (pop) { var e = u01((f - .55) * 4); if (e < .45) { disc(g, x, y - 6, rnd(2 + 4 * e), '#ffd060'); R(g, x - 1, y - 7, 2, 2, W); } else ring(g, x, y - 6, 4 + 6 * e, 3 + 4 * e, 8, 2, '#ff7a3a', e); return; }
  stamp(g, w, [K, '#c8c8d0', '#5a3a2a'], x, yy, 1.6);
  if (p.tag && q >= 1) { R(g, x + 2, y - 10, 4, 5, '#f0e4b0'); R(g, x + 3, y - 9, 2, 1, '#c8322c'); }
  if (q >= 1 && f < .3) spark(g, x, y - 4, 3, '#ffe07a');
};

D0.scorch = function (g, p, f, x, y) { var r = rnd(p.r || 5); disc(g, x, y + 5, r, '#2a1a16'); if (f < .5) R(g, x - 1, y + 4, 3, 1, p.c || '#ff7a3a'); };
D0.wake = function (g, p, f, x, y) { var q = ease(u01(f * 2)), r = rnd(p.r * q); ring(g, x, y + 5, r, r * .5, p.lean ? 10 : 18, 2, p.c, f); };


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

function aim(c) { return [c.cx, c.cy]; }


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







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function bolt(g, x0, y0, x1, y1, n, amp, col, ph) {
  var px = x0, py = y0, dx = x1-x0, dy = y1-y0, L = Math.sqrt(dx*dx+dy*dy) || 1, nx = -dy/L, ny = dx/L;
  for (var i = 1; i <= n; i++) {
    var t = i/n, o = i < n ? ((i + (ph || 0)) % 2 ? amp : -amp) : 0, qx = x0+dx*t+nx*o, qy = y0+dy*t+ny*o;
    dots(g, px, py, qx, qy, 4, 2, col); px = qx; py = qy;
  }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var GLOVE = ['.0000000.','022222220','022222220','022222220','000002220','022220220','.0333330.','.0000000.'];
var PALM = ['.0.0.0.0.','0101010100','0101010100','01111111100','01111111100','.01111110.','..011110..','...0000...'].map(function (r) { return (r + '...........').slice(0, 11); });
var PAW = ['..4.4.4..','.04040400','011111110','011111110','011111110','.0111110.','..00000..'];
var HAETAE = ['.....5.....','.....5.....','.0..111..0.','.01111111..','0111111111.','01411111410','01111111110','.011666110.','..0111110..','...00000...'];
var AXE = ['.000..','04440.','044440','04440.','.000..','..3...','..3...','..3...'];



var OWN_END = {
  sakura: ['furrow', 'fist', '주먹으로 땅을 갈라 금 내기'], neji: ['orbit', 'shield', '회천으로 둘레를 감싸 막기'],
  tigress: ['rake', 'stone', '앞발로 바위를 쪼개 긁기'], shifu: ['bounce', 'leaf', '나뭇잎처럼 가볍게 튀어 차기'],
  tien: ['split', 'sun', '넷으로 나뉘어 해처럼 빛 쏘기'], widow: ['sweep', 'bolt', '다리를 휘둘러 전기로 쓰러뜨리기'],
  ran: ['cross', 'shoe', '두 발차기를 엇갈려 차기'], garou: ['return', 'fist', '흘려보낸 주먹을 되돌려 꽂기'],
  daewi: ['flood', 'shield', '물벽을 세워 동료 지키기'], gyomei: ['wheel', 'chain', '쇠사슬을 바퀴처럼 돌려 치기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_cle_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .24 : .14).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .06, .45);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


guest('sakura', ['#7fe0a0','#2e2e38','#c8343c','#b8ffd0','#9a5ad8','#8a7a6a'], 'punch', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), gy = y+4, i, n = p.lean ? 5 : 8;
  if (q < 1) { var fy = y-34*s+28*s*q*q; stamp(g, GLOVE, c, x, fy, rnd(2*s)); ring(g, x, fy, 7*s, 7*s, 6, 2, c[1], f*9); return; }
  var k = u01((f-.25)*3), L = rnd(22*s*k);
  for (i = 0; i < n; i++) {
    var a = i*T/n + .3, ex = x+cos(a)*L, ey = gy+sin(a)*L*.45;
    dots(g, x, gy, ex, ey, 6, 2, K); R(g, ex-1, ey-1, 2, 2, c[3]);
  }
  R(g, x-4, gy-1, 8, 3, K);
  if (f < .7) { for (i = 0; i < (p.lean ? 3 : 6); i++) { var b = i*1.05+.4, r = 10*s+40*s*(f-.25); B(g, x+cos(b)*r, gy-14*s*sin((f-.25)*PI*1.6)-abs(sin(b))*6, 3, 3, c[6]); } spark(g, x, y-6, rnd(6*s), c[1]); }
  if (p.up) ring(g, x, y-6, 12*s, 12*s, 8, 2, c[5], -f*6);
});


guest('neji', ['#a8d8ff','#3a5a8a','#e8dfcc','#e8f6ff','#f0d6bf'], 'whirl', 'spin', 'tile', function (g,p,f,x,y,s,c) {
  var i;
  if (p.beat === 0) {
    var ux = x+p.bx, uy = y+p.by-6, r = rnd((10+10*u01(f*3))*s), n = p.lean ? 10 : 16;
    for (i = 0; i < 3; i++) ring(g, ux, uy, r-i*3, (r-i*3)*.8, n, 2, i ? c[3] : c[1], f*14+i);
    R(g, ux-r, uy+r*.8-1, r*2, 1, c[2]);
    return;
  }
  var m = p.beat, k = u01(f*5), pts = [[-5,-12],[5,-12],[-7,-6],[7,-6],[-4,-1],[4,-1],[0,-9],[0,-3]], shown = min(8, m*3);
  if (k < 1 && f < .25) stamp(g, PALM, c, x - p.dx*10*(1-k)*s, y-7 - p.dy*10*(1-k)*s, rnd(1.4*s));
  for (i = 0; i < shown; i++) { var P = pts[i]; B(g, x+P[0]*s, y+P[1]*s, 2, 2, m === 3 && f > .3 ? W : c[1]); }
  if (m === 3 && f > .3 && f < .7) { ring(g, x, y-7, 12*s, 10*s, 12, 2, c[1], f*5); spark(g, x, y-7, rnd(7*s), W); }
});


guest('tigress', ['#ffb040','#7a1a28','#e8873a','#ffe0a0','#2a1e16'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*5);
  if (p.beat < 2) {
    var sg = p.beat ? 1 : -1;
    for (i = 0; i < 3; i++) { var o = (i-1)*4*s; dots(g, x-10*s*sg+o, y-16*s, x-10*s*sg+o+20*s*sg*q, y-16*s+18*s*q, 7, 2, i === 1 ? W : c[1]); }
    if (q >= 1 && f < .5) spark(g, x, y-7, rnd(5*s), c[1]);
    return;
  }
  if (f > .7) return;
  var h = rnd(22*s*q), w = 2;
  for (i = 0; i < h; i += 2) { var zx = x + ((i/2) % 2 ? 1.5 : -1.5)*s; R(g, zx-w, y-18*s+i, w*2+1, 2, K); R(g, zx-1, y-18*s+i, 2, 2, c[3]); }
  if (q < 1) stamp(g, PAW, c, x, y-26*s+10*s*q, rnd(1.3*s));
  if (q >= 1 && f < .6) { for (i = 0; i < 4; i++) B(g, x+(i-1.5)*9*s, y+2-6*sin(f*PI*2)*(i%2+1), 2, 2, c[2]); }
});


guest('shifu', ['#e8f0ff','#5a2a1e','#c8a060','#ffffff','#b8562a'], 'kick', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*6), m = p.beat, a, i;
  if (m < 4) {
    a = m*PI/2 + PI/4; var px = x+cos(a)*12*s, py = y-7+sin(a)*9*s;
    dots(g, px+cos(a)*8*s, py+sin(a)*6*s, px+cos(a)*(8-8*q)*s, py+sin(a)*(6-6*q)*s, 5, 2, c[1]);
    if (q > .6 && f < .5) { spark(g, px, py, rnd(4*s), c[1]); B(g, px-1, py-1, 3, 3, c[5]); }
    return;
  }
  var ux = x+p.bx*.5, uy = y+p.by*.5-7, ex = x, ey = y-7;
  dots(g, ux, uy, ux+(ex-ux)*q, uy+(ey-uy)*q, 8, 2, c[2]); B(g, ux+(ex-ux)*q-1, uy+(ey-uy)*q-1, 2, 2, c[3]);
  if (q >= 1 && f < .7) { spark(g, ex, ey, rnd(8*s), W); for (i = 0; i < (p.lean ? 4 : 8); i++) { a = i*T/8; R(g, ex+cos(a)*(6+16*f)*s, ey+sin(a)*(6+16*f)*s*.8, 2, 2, c[1]); } }
});


guest('tien', ['#ffe060','#24603a','#3a8a4a','#fff4a0','#f2d6b0','#c83030'], 'shout', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, q = u01(f*3);
  if (p.beat === 0) {
    if (f > .5) return;
    for (i = 0; i < 4; i++) {
      var a = i*PI/2 + PI/4, d = 30*s*q, bx = x+cos(a)*d, by = y-6+sin(a)*d*.7;
      disc(g, bx, by-6, 3, K); disc(g, bx, by-6, 2, c[5]); B(g, bx-2, by-3, 4, 5, c[3]); R(g, bx-2, by+1, 4, 1, c[6]);
      if (!p.lean) dots(g, x, y-6, bx, by, 4, 1, c[1]);
    }
    return;
  }
  var top = y-48*s+42*s*q*q, hw = rnd((22-6*q)*s);
  R(g, x-hw, top, hw*2, 2, c[1]); R(g, x-hw, top, 2, y+2-top, c[1]); R(g, x+hw-2, top, 2, y+2-top, c[1]);
  if (!p.lean) for (i = 0; i < 4; i++) R(g, x-hw+4+i*(hw*2-8)/3, top+2, 1, y-top, c[3]);
  if (q >= 1 && f < .75) { R(g, x-hw-4, y+1, hw*2+8, 3, K); R(g, x-hw, y, hw*2, 2, c[2]); ring(g, x, y+1, hw+6, 5, 12, 2, c[1], f*4); }
});


guest('widow', ['#6ad0ff','#1e1e26','#b8c0cc','#d0f4ff','#c8402a'], 'zap', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.2), n = p.lean ? 4 : 7, i, R0 = 40*s;
  for (i = 0; i < n; i++) {
    var a = i*T/n + .4, ex = x+cos(a)*R0*q, ey = y-6+sin(a)*R0*q*.7;
    bolt(g, x, y-6, ex, ey, 4, 3*s, i % 2 ? c[3] : c[1], rnd(f*20));
    if (q >= 1 && f < .8) { var j = ((rnd(f*30)+i) % 2) ? 1 : -1; B(g, ex-2+j, ey-2, 3, 3, c[1]); }
  }
  B(g, x-2, y-8, 4, 4, c[3]);
  if (p.up && q >= 1) ring(g, x, y+2, 18*s, 6*s, 10, 2, c[5], f*3);
});


guest('ran', ['#ffffff','#2a2230','#ff8aa0','#ffd0dc','#f4d8c0'], 'kick', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), i;
  if (p.beat === 1) {
    if (f > .6) return;
    var a0 = -PI/2, sweep = T*q, n = p.lean ? 8 : 12;
    for (i = 0; i < n && i/n*T <= sweep; i++) { var a = a0 + i/n*T; R(g, x+cos(a)*18*s-1, y-6+sin(a)*12*s-1, 2, 2, i > n-3 ? c[3] : c[1]); }
    return;
  }
  var hx = x+p.dx*14*s, hy = y-6+p.dy*10*s, r = rnd((3+7*q)*s);
  if (f < .5) { ring(g, hx, hy, r, r*.8, 6, 2, c[1], .5); if (f < .3) spark(g, hx, hy, rnd(4*s), W); }
  if (p.beat === 2 && f > .3) {
    var k = u01((f-.3)*3), tx = x-p.dx*26*s, ty = y-6-p.dy*20*s-10*s;
    dots(g, x, y-10, x+(tx-x)*k, y-10+(ty-y+10)*k, 7, 2, c[3]); if (k >= 1) { B(g, tx-3, ty-3, 6, 6, c[3]); R(g, tx-1, ty-1, 2, 2, W); }
  }
});


guest('garou', ['#6ab8ff','#24242c','#8a8a94','#c8e8ff','#8a1a24'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), i, n = p.lean ? 6 : 10;
  if (p.beat < 3) {
    var sg = p.beat === 1 ? -1 : 1, rr = 16*s;
    for (i = 0; i < n && i <= q*(n-1); i++) { var t = i/(n-1), a = PI*(.15+t*.85)*sg; R(g, x+cos(a)*rr*(1-t*.6)-1, y-7-sin(a)*rr*.7*(1-t*.6)-1, 3, 3, i === n-1 ? W : c[1]); }
    if (q >= 1 && f < .45) spark(g, x, y-7, rnd(5*s), c[3]);
    return;
  }
  if (f > .75) return;
  var k = u01(f*3), w = rnd(8*s), cc = p.up ? c[5] : c[2];
  dots(g, x-1, y-15*s, x+3, y-9, 4, 2, cc); dots(g, x+3, y-9, x-3, y-3, 4, 2, cc);
  if (k > .4) { dots(g, x+3, y-9, x+w, y-12, 4, 2, cc); dots(g, x-1, y-6, x-w, y-8, 4, 2, cc); }
  if (k > .8) { dots(g, x-3, y-3, x-w+2, y, 3, 2, cc); dots(g, x+w, y-12, x+w+2, y-5, 3, 2, cc); }
  if (k < .5) spark(g, x+1, y-8, rnd(5*s), c[1]);
});


guest('daewi', ['#5ac8e8','#2a4a8a','#2878b4','#c8f4ff','#ffffff','#1a5a8a'], 'water', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), i, hy = y-22*s-8*s*q;
  stamp(g, HAETAE, c, x, hy, rnd(2*s*(.6+.4*q)));
  if (f > .2) {
    var k = u01((f-.2)*2.2), r = rnd(44*s*k), n = p.lean ? 12 : 20;
    ring(g, x, y, r, r*.6, n, 3, c[1], 0); if (!p.lean) ring(g, x, y, r*.8, r*.48, n, 2, c[3], .2);
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i*T/8, h = sin(k*PI)*10*s; B(g, x+cos(a)*r, y+sin(a)*r*.6-h, 2, 3, c[3]); }
  }
});


guest('gyomei', ['#a8a8b0','#3a3a30','#7a7a84','#ff6a3a','#c8a878','#ffd0a0'], 'hook', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), ux = x+p.bx, uy = y+p.by-8, m = p.beat, last = m === 4, i;
  if (f > .55 && !last) return;
  var tx = x + (last ? 0 : (m % 2 ? 6 : -6))*s, ty = y - 8 - (last ? 14*s*(1-q) : 4*s);
  if (f < .6) dots(g, ux, uy, ux+(tx-ux)*q, uy+(ty-uy)*q, p.lean ? 8 : 14, 1, c[2]);
  var bx = ux+(tx-ux)*q, by = uy+(ty-uy)*q;
  if (m % 2 && !last) stamp(g, AXE, c, bx, by, rnd(1.6*s));
  else { disc(g, bx, by, rnd(4*s)+1, K); disc(g, bx, by, rnd(4*s), p.up ? c[1] : c[3]); R(g, bx-2, by-3, 2, 2, W); if (p.up) for (i = 0; i < 3; i++) R(g, bx-p.dx*(6+i*4)*s, by-p.dy*(6+i*4)*s, 2, 2, c[1]); }
  if (last && q >= 1 && f < .75) { for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = PI + i*PI/7; B(g, x+cos(a)*(8+18*f)*s, y+2+sin(a)*4*s, 3, 2, c[5]); } R(g, x-10*s, y+2, 20*s, 2, K); }
});
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z) {
  var left = x - rows[0].length*z/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left+j*z, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var HEART = ['.11.11.','1111111','1144111','.11111.','..111..','...1...'];
var GLASS = ['0000000','0444440','.04440.','..040..','.01110.','0111110','0000000'];
var EYE = ['0.....0','.0...0.','..000..'];
var FLOWER = ['.1.1.','11311','.111.','..2..'];
var VIAL = ['..0..','.000.','.050.','05550','05550','.000.'];
var DIAMOND = ['...0...','..010..','.01410.','0114110','.01110.','..010..','...0...'];
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var LEAF = ['..44','.444','444.','44..'];




var OWN_END = {
  heiter: ['float', 'feather', '흰 깃털을 띄워 내려앉히기'], recoverygirl: ['visit', 'heart', '동료를 찾아가 볼에 쪽'],
  shoko: ['pulse', 'vial', '고치는 빛을 겹겹이 퍼뜨리기'], mantis: ['sky', 'moon', '잠의 달을 하늘에 띄우기'],
  tamayo: ['sweep', 'vial', '약 향기로 쓸어 덮기'], seolhwa: ['toss', 'vial', '약병을 높이 던져 깨뜨리기'],
  byunggu: ['beacon', 'sun', '흰 빛 기둥으로 공격대 비추기'], galadriel: ['sky', 'star', '별빛 병을 하늘로 들어 올리기'],
  dende: ['visit', 'leaf', '동료를 찾아가 두 손 얹기'], josuke: ['return', 'heart', '고친 힘을 되돌려 주기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, draw) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mon_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, beat: i, dur: up ? 1.9 : 1.6 });
  }
  function cast(c, up) {
    c.dim(up ? 1.2 : .9).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var col = up ? hot[1] : ink[1];
    if (i === 0) emit(c, c.ux, c.uy, up, i);
    c.light(c.ux, c.uy, up ? 43 : 32, col, .7, .55).boom(sound);
    if (up && last) c.wash(col, .06, .45);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 6 : 4, { spd: 26, up: 24, life: .5 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


guest('heiter', ['#ffe9a0','#a8742c','#2f4fa8','#fff6c8'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), hy = y-20-5*q, n = p.lean ? 5 : 9, i;
  ring(g,x,hy,9*q*s,3*q*s,10,2,c[1],f*3);
  if (f > .3) { var e = ease(u01((f-.3)*2)); ring(g,x,y+3,36*e*s,16*e*s,p.lean ? 10 : 16,2,c[1],0); }
  for (i = 0; i < n; i++) { var t = u01(f*1.5-hs(i,2)*.4), a = hs(i,7)*T, r = (8+hs(i+1,7)*28)*s, fx = x+cos(a)*r+sin(f*8+i)*3, fy = y-30+t*32;
    if (t > 0 && t < 1) { R(g,fx-2,fy,5,2,K); R(g,fx-1,fy,4,1,W); R(g,fx+2,fy+1,1,1,c[3]); } }
  if (f > .62) { var k = ease(u01((f-.62)*3)); ring(g,x,y+5,14*k*s,6*k*s,12,2,c[3],0); }
});

guest('recoverygirl', ['#ff9db8','#e85a6a','#ffd0e0','#ffc0d8','#f7c75b','#8fd0ff'], 'heal', 'hop', function (g,p,f,x,y,s,c) {
  var pop = u01(f*4), n = p.lean ? 4 : 8, i, z = min(3, rnd((1+pop*1.2)*s*1.2));
  if (f < .55) stamp(g,HEART,c,x,y-20-pop*3,max(1,z));
  if (pop >= 1 && f < .4) { spark(g,x-9,y-27,3,W); spark(g,x+9,y-25,3,W); }
  for (i = 0; i < n; i++) { var t = u01((f-.25)*1.8-hs(i,4)*.2), a = i*T/n+.3, r = t*38*s, cx = x+cos(a)*r, cy = y-16+sin(a)*r*.5-sin(t*PI)*14;
    if (t > 0 && t < 1) { var col = i%3 === 0 ? c[5] : i%3 === 1 ? c[6] : c[3]; R(g,cx-3,cy-1,7,3,K); R(g,cx-2,cy-1,5,2,col); R(g,cx-4,cy,1,1,col); R(g,cx+4,cy,1,1,col); } }
  if (f > .55) { var k = ease(u01((f-.55)*2.5)); R(g,x-1,y-24-k*6,3,9,c[1]); R(g,x-4,y-21-k*6,9,3,c[1]); R(g,x,y-23-k*6,1,7,W); }
});

guest('shoko', ['#a0e8d8','#3a7a8a','#f4f0e8','#d0fff4','#7a6a80'], 'runeTick', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.5)), pl = 1+.15*sin(f*30), n = p.lean ? 5 : 8, i;
  disc(g,x+5,y-6,rnd((2+4*q)*s*pl),c[2]); disc(g,x+5,y-6,rnd((1.4+2.6*q)*s*pl),c[1]); R(g,x+4,y-7,2,2,W);
  if (f < .8) stamp(g,GLASS,[K,c[5],c[2],c[3],W],x,y-26,2);
  if (f > .3) for (i = 0; i < n; i++) { var t = u01((f-.3)*2.2-i*.04), a = i*T/n, ex = x+5+cos(a)*34*s*t, ey = y-6+sin(a)*16*s*t, m;
    for (m = 1; m <= 4; m++) R(g,x+5+(ex-x-5)*m/4,y-6+(ey-y+6)*m/4,2,2,m%2 ? c[1] : W);
    if (t >= 1) { R(g,ex-2,ey-2,1,1,c[3]); R(g,ex+1,ey+1,1,1,c[3]); R(g,ex-2,ey+1,1,1,c[3]); R(g,ex+1,ey-2,1,1,c[3]); R(g,ex-1,ey-1,2,2,c[1]); } }
});

guest('mantis', ['#e8f4a0','#3f6a4a','#fff4b0','#fffbe0','#7ac45a'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 5, i;
  if (f < .25) { spark(g,x-5,y-22,rnd(4*s),c[3]); spark(g,x+5,y-22,rnd(4*s),c[3]); }
  for (i = 0; i < 3; i++) { var t = u01((f-.15-i*.16)*1.8); if (t > 0 && t < 1) ring(g,x,y+2,(8+30*t)*s,(4+15*t)*s,p.lean ? 10 : 16,2,i === 1 ? c[3] : c[1],t*2); }
  if (f > .35) for (i = 0; i < n; i++) { var t = u01((f-.35)*1.6-hs(i,3)*.3), a = i*T/n+.6, ex = x+cos(a)*26*s, ey = y-8+sin(a)*10*s-t*12;
    if (t > 0 && t < 1) stamp(g,EYE,[c[3],K,c[2],c[3],W],ex,ey,2); }
  if (f > .5) { var k = u01((f-.5)*3); disc(g,x+5,y-6,rnd(3*k*s),c[5]); }
});

guest('tamayo', ['#f0a0c0','#c8506a','#5a3a6a','#ffc0d8','#ff6a5a','#5aa0ff','#ffe45c','#7ac45a'], 'runeTick', 'rise', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 8, i, up = ease(u01(f*2.4));
  for (i = 0; i < 6; i++) { var t = u01(f*2-i*.08), yy = y-6-t*20, w = 2+((i*3)%4); if (t > 0) R(g,x+5+sin(f*9+i)*3-w/2,yy,w,w,i%2 ? c[1] : c[5+0]); }
  if (f > .35) for (i = 0; i < n; i++) { var t = ease(u01((f-.35)*2)), a = i*T/n-PI/2, cx = x+cos(a)*32*s*t, cy = y-24*up+sin(a)*14*s*t+t*18, col = c[5+(i%4)];
    R(g,cx-1,cy-1,3,3,col); R(g,(x+cx)/2,(y-24*up+cy)/2,2,2,col);
    if (t >= .99) stamp(g,FLOWER,[K,col,c[2],W,W],cx,cy-3,1); }
});

guest('seolhwa', ['#8ad8a0','#3f8a6a','#c8f0d8','#b0ffc8','#e8f4ec','#9a5ad8'], 'heal', 'hop', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), vx = x+4, vy = y-8-sin(q*PI*.5)*20, n = p.lean ? 8 : 16, i;
  if (q < 1) { stamp(g,VIAL,[K,c[5],c[2],c[3],W,c[1]],vx,vy,2); return; }
  if (f < .45) { spark(g,vx,vy,rnd(6*s),W); ring(g,vx,vy,10*s,6*s,8,2,c[1],f*4); }
  for (i = 0; i < n; i++) { var t = u01((f-.33)*1.8-hs(i,5)*.35), dx = (hs(i,9)-.5)*70*s, dy = vy+t*34;
    if (t > 0 && t < 1) { R(g,x+dx,dy,1,3,i%2 ? c[1] : c[3]); R(g,x+dx-1,dy+2,3,2,i%2 ? c[1] : c[3]); } }
  if (f > .6) for (i = 0; i < 4; i++) { var t = u01((f-.6)*2.5), a = i*T/4+.7; R(g,x+cos(a)*14*s,y-8+sin(a)*6-t*18,2,2,K); }
});

guest('byunggu', ['#f8f4c0','#8a8a96','#ffffff','#fffbe0','#4a4e58'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var up = ease(u01(f*3)), h = rnd(44*up*s), fade = f > .6 ? 1-(f-.6)*2.4 : 1, i;
  if (fade > 0) { var w = rnd(6*s*fade)+1; R(g,x-w/2-1,y+4-h,w+2,h,c[1]); R(g,x-w/2+1,y+4-h,max(1,w-2),h,c[3]); R(g,x-1,y+4-h,2,h,W); }
  if (f > .3) { var e = ease(u01((f-.3)*2)); ring(g,x,y+3,40*e*s,18*e*s,p.lean ? 12 : 20,3,c[1],0); ring(g,x,y+3,37*e*s,16.5*e*s,p.lean ? 12 : 20,1,W,.15); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+f*2, r = 12*s+i*2; R(g,x+cos(a)*r,y-10+sin(a)*r*.4-f*16,2,2,c[3]); }
});

guest('galadriel', ['#b0e0ff','#5a7ab0','#ffffff','#e0f4ff','#f4dc8a'], 'holy', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = rnd((2+4.4*q)*s), cy = y-22, i, n = p.lean ? 6 : 10;
  disc(g,x+5,cy,r+2,c[1]); disc(g,x+5,cy,r,c[3]); disc(g,x+5,cy,max(1,r-3),W);
  for (i = 0; i < 8; i++) { var a = i*T/8+f*.8, L = (i%2 ? 8 : 15)*q*s; R(g,x+5+cos(a)*(r+2),cy+sin(a)*(r+2),1,1,c[3]); if (L > 2) { var m; for (m = 0; m < 3; m++) R(g,x+5+cos(a)*(r+3+L*m/3),cy+sin(a)*(r+3+L*m/3),1,1,m ? c[1] : W); } }
  var stars = s > 1 ? 2 : 1;
  for (i = 0; i < stars; i++) { var a = f*7+i*PI; if (f > .4) spark(g,x+cos(a)*14*s,y-30+sin(a)*4,3,c[5]); }
  for (i = 0; i < n; i++) { var t = u01((f-.45)*2-hs(i,6)*.4); if (t > 0 && t < 1) R(g,x+(hs(i,8)-.5)*64*s,y-24+t*28,1,2,i%2 ? c[3] : W); }
});

guest('dende', ['#f8f0a0','#3f8a3a','#6ac45a','#fff8c8','#ff6a5a'], 'heal', 'rise', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), i;
  disc(g,x+6,y-6,rnd((2+3.4*q)*s),c[1]); disc(g,x+6,y-6,rnd((1+2*q)*s),W);
  if (f > .25) { var sw = u01((f-.25)*1.8), a0 = -PI/2, m = p.lean ? 8 : 14;
    for (i = 0; i < m; i++) { var a = a0+sw*T*i/m, col = i === m-1 ? W : i%2 ? c[1] : c[3]; R(g,x+cos(a)*30*s-1,y-6+sin(a)*13*s-1,3,3,col); } }
  if (f > .7) { var k = u01((f-.7)*4); spark(g,x-10,y-20-k*6,rnd(3*s),c[5]); spark(g,x+12,y-18-k*6,rnd(3*s),c[5]); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) stamp(g,LEAF,[K,c[2],c[2],c[2],c[2]],x+(i-1.5)*12*s,y-12-u01(f*2-i*.1)*10,1);
});

guest('josuke', ['#e88ab8','#2a3a6a','#c8f0ff','#ffb0d8','#f7c75b'], 'slash', 'back', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i, dir = p.dx < 0 ? -1 : 1;
  if (f < .55) for (i = 0; i < n; i++) { var t = (f*9+hs(i,3))%1; stamp(g,FIST,[K,c[1],c[2],c[3],W,c[1]],x+dir*(6+t*12+hs(i,4)*6)*s,y-10+(hs(i,5)-.5)*14,1); }
  if (f > .3) for (i = 0; i < (p.lean ? 6 : 12); i++) { var t = u01((f-.3)*2.2), a = hs(i,11)*T, r = (1-ease(t))*40*s+4;
    if (t < 1) { R(g,x+cos(a)*r-1,y-8+sin(a)*r*.6-1,3,2,K); R(g,x+cos(a)*r,y-8+sin(a)*r*.6,2,1,c[3]); } }
  if (f > .6) { var k = ease(u01((f-.6)*3)); stamp(g,DIAMOND,[K,c[1],c[2],c[3],W],x,y-24,rnd(1+k*s*1.6)); }
});
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}

function dust(g, x, y, r, n, col) { for (var i = 0; i < n; i++) { var a = i*T/n; R(g, x+cos(a)*r-1, y+4+sin(a)*r*.45-1, 3, 2, col); } }
var TOAD = ['..00...00..', '.0660.0660.', '05555555550', '05522222550', '05555555550', '.055555550.', '0550...0550'];
var DOVE = ['..44.....', '.4044....', '.44444444', '..44444..', '...4.4...'];
var HAT = ['..000000..', '..000000..', '..000000..', '..011110..', '0000000000'];
var KNIGHT = ['..555...', '.56665..', '..555..4', '.5555554', '5.5555.4', '..5555..', '..5..5..', '.55..55.'];
var PHX = ['3.........3', '33.......33', '.331...133.', '..3311133..', '...31113...', '....111....', '...1.1.1...'];
var FIST = ['.0000000.', '055555550', '055555550', '000000550', '055550550', '.0222220.'];



var OWN_END = {
  wanda: ['orbit', 'stone', '떠오른 돌을 둘레로 돌리기'], jeangrey: ['rise', 'feather', '불새 깃털을 솟구치게 하기'],
  endeavor: ['burst', 'sun', '온몸의 불을 해처럼 터뜨리기'], zatanna: ['float', 'card', '마술 카드를 띄워 흩날리기'],
  saruman: ['pulse', 'ring', '목소리를 고리처럼 퍼뜨리기'], mcgonagall: ['cage', 'shield', '돌 기사의 방패로 에워싸기'],
  denken: ['sweep', 'fist', '주먹으로 회오리 걷어 내기'], mera: ['rain', 'wave', '굳은 물을 비처럼 쏟기'],
  yamamoto: ['cage', 'flame', '불의 성벽으로 둘러싸기'], jiraiya: ['drop', 'ball', '푸른 소용돌이 공 내리꽂기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, target, draw, pre, at) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_mag_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  if (pre) X.kind(name + '_c', { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .06, .12);
    pre(g, p, f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
    if (pre && !c.calm) {
      var tx = at === 't' ? c.cx : c.ux, ty = at === 't' ? c.cy : c.uy;
      c.fx(name + '_c', { x: tx, y: ty, up: up, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-tx)*16, by: (c.uy-ty)*16, tx: (c.cx-tx)*16, ty: (c.cy-ty)*16, dur: .62 });
    }
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last) c.shake(up ? .2 : .12).stop(up ? .05 : .025);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}


guest('wanda', ['#ff4a6a', '#7a1a2a', '#ff9aaa', '#ff2a4a', '#8a7a6a'], 'curse', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), tight = f > .42 ? 1-.45*ease(u01((f-.42)*5)) : 1, back = f > .55 ? ease(u01((f-.55)*3))*.5 : 0, r = (8+38*q)*s*(tight+back), m = p.lean ? 7 : 12, i, k;
  for (k = 0; k < 3; k++) for (i = 0; i < m; i++) {
    var t = i/m, a = t*4.2+f*9+k*T/3, rr = r*(.25+.75*t);
    R(g, x+cos(a)*rr-1, y-4+sin(a)*rr*.55-1, 2, 2, i%3 ? c[1] : c[3]);
  }
  if (f > .4 && f < .6) spark(g, x, y-6, rnd(5*s), c[3]);
  var n = p.lean ? 3 : 6, h0 = f < .6 ? ease(u01(f*2.4)) : 1-ease(u01((f-.6)*4));
  for (i = 0; i < n; i++) {
    var ox = (hs(i,3)-.5)*64*s, oy = (hs(i+5,3)-.5)*20, h = (8+hs(i+1,3)*12)*h0, w = 3+rnd(hs(i+2,3)*2);
    R(g, x+ox-w/2, y+5+oy, w, 1, '#1b162688');
    B(g, x+ox-w/2, y+2+oy-h-w, w, w, c[5]);
    if (p.up && f > .3 && f < .7) B(g, x+ox-w/2+1, y+2+oy-h-w*2-1, w-1, w-1, c[5]);      // 각성: 돌 위에 돌이 거꾸로 얹힌다
  }
});

guest('jeangrey', ['#ff8ad0', '#7a2a5a', '#ffd0ec', '#ff9a3a', '#ffe45c'], 'boom', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), i;
  if (f < .2) for (i = 0; i < 4; i++) R(g, x-1+(i-1.5)*5, y-30+rnd(f*120), 2, 8, i%2 ? c[1] : W);
  dust(g, x, y, (6+24*q)*s, p.lean ? 8 : 14, '#c8b090');
  ring(g, x, y+4, (4+20*q)*s, (2+9*q)*s, p.lean ? 8 : 12, 2, c[1], 0);
  for (i = 0; i < 5; i++) { var a = i*T/5+.3, l = 10*s*q; R(g, x+cos(a)*l-1, y+4+sin(a)*l*.45, 2, 1, K); R(g, x+cos(a)*l*.6-1, y+4+sin(a)*l*.27, 2, 1, K); }
  if (p.up) {
    var by = y-8-44*ease(u01((f-.12)*1.6));
    if (f > .12) { stamp(g, PHX, [K, '#ff9a3a', 0, '#ffe45c'], x, by, 3); for (i = 1; i <= 4; i++) R(g, x-1+rnd(sin(f*20+i)*2), by+10+i*4, 3, 3, i%2 ? c[5] : c[1]); }
  }
}, function (g,p,f,x,y,s,c) {
  var lift = rnd(10*ease(u01(f*1.6))), w = 12*s, h = 16*s, top = y-2-h-lift, i;
  R(g, x-w, top, 5, 2, c[1]); R(g, x-w, top, 2, 5, c[1]); R(g, x+w-5, top, 5, 2, c[1]); R(g, x+w-2, top, 2, 5, c[1]);
  R(g, x-w, top+h-2, 5, 2, c[1]); R(g, x-w, top+h-5, 2, 5, c[1]); R(g, x+w-5, top+h-2, 5, 2, c[1]); R(g, x+w-2, top+h-5, 2, 5, c[1]);
  for (i = 0; i < 3; i++) R(g, x-8+i*8+rnd(sin(f*14+i)*2), top-6-i%2*3, 2, 2, c[3]);
  R(g, x-6, y+5, 12, 1, '#1b162688');
  var hx = p.bx, hy = p.by-24; if (f < .5) { spark(g, hx-2, hy, 2, c[1]); spark(g, hx+3, hy-1, 2, W); }       // 시전한 사람의 관자놀이가 빛난다
}, 't');

guest('endeavor', ['#ff6a1a', '#a8321a', '#ffd04a', '#fff0d0', '#ffb03a'], 'fireRoar', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(p.up ? 124 : 94, p.reach), q = ease(u01(f*2.2)), l = L*q, n = p.lean ? 7 : 12, i, fade = 1-u01((f-.6)*2.5);
  for (i = 0; i < n; i++) {
    var t = i/n; if (t > q) break;
    var px = x+p.dx*L*t, py = y-5+p.dy*L*t, h = max(2, rnd((5+7*hs(i,rnd(f*12)))*fade*s));
    R(g, px-2, py-h, 4, h, c[1]); R(g, px-1, py-h+1, 2, max(1, h-2), c[3]);
  }
  var hx = x+p.dx*l, hy = y-7+p.dy*l;
  if (f < .62) { disc(g, hx, hy, 8*s, c[2]); disc(g, hx, hy, 6.6*s, c[1]); disc(g, hx, hy, 3.6*s, c[3]); disc(g, hx, hy, 1.6*s, W); for (i = 1; i <= 3; i++) R(g, hx-p.dx*i*5-1, hy-p.dy*i*5-1+rnd(sin(f*30+i)*2), 3, 3, i%2 ? c[5] : c[1]); }
  if (f > .42 && f < .7) { stamp(g, FIST, [K, '#e8b894', '#a87858', 0, 0, '#e8b894'], hx+p.dx*6, hy, 2, p.dx < 0); spark(g, hx+p.dx*10, hy, rnd(6*s), W); }
  if (p.up && f > .55) { var r = L*(1-ease(u01((f-.55)*2.4))); for (i = 0; i < 6; i++) R(g, x+p.dx*(r+i*4)-1, y-7+p.dy*(r+i*4)-1, 3, 3, i%2 ? W : c[3]); }
});

guest('zatanna', ['#c8a0ff', '#4a2a7a', '#e8d8ff', '#e0c8ff', '#c8a05a'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, grow = ease(u01(f*3)), bend = ease(u01((f-.3)*3)), i, j;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.4, bx = x+cos(a)*22*s, by = y+4+sin(a)*10*s, top = 20*s*grow;
    for (j = 0; j < 6; j++) { var t = j/5, xx = bx+(x-bx)*t*bend, yy = by-top*t+(y-8-(by-top))*t*t*bend*.6; R(g, xx-1+rnd(sin(t*7+f*10+i)*1.5), yy-1, 3, 3, j%2 ? c[5] : '#8a6a3a'); }
  }
  if (f > .45) ring(g, x, y-4, 10*s, 5*s, p.lean ? 8 : 12, 2, c[5], f*6);
  if (f > .45 && f < .75) spark(g, x, y-6, rnd(4*s), c[1]);
  if (p.up && f > .35) {
    stamp(g, HAT, [K, c[1]], x, y-30, 2);
    for (i = 0; i < 3; i++) { var k = ease(u01((f-.4-i*.06)*2)); if (k > 0) stamp(g, DOVE, [K, 0, 0, 0, W], x+(i-1)*14*k, y-34-26*k-i%2*4, 2, i === 0); }
  }
}, function (g,p,f,x,y,s,c) {
  stamp(g, HAT, [K, c[1]], x+rnd(p.dx*3), y-30-rnd(6*sin(u01(f*2)*PI)), 2);
  var bx = x+10, by = y-44;
  R(g, bx-1, by-1, 24, 12, K); R(g, bx, by, 22, 10, W); R(g, bx+2, by+10, 3, 3, W);
  for (var i = 0; i < 9; i++) R(g, bx+2+i*2, by+4+rnd(-sin(i*1.4+f*12)*2), 2, 2, c[2]);      // 뒤집힌 물결 줄: 거꾸로 외는 주문
}, 'u');

guest('saruman', ['#b89aff', '#4a3a7a', '#e8e0ff', '#d8c8ff', '#ff5a2a', '#ffd04a'], 'curse', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, k, n = p.lean ? 8 : 14;
  for (k = 0; k < 3; k++) { var r = (34-26*ease(u01(f*2-k*.15)))*s; if (r > 4) ring(g, x, y-2, r, r*.5, n, 2, k === 1 ? W : c[1], f*2+k); }
  for (i = 0; i < 4; i++) { var a = i*T/4+f*5, rr = 8*s; R(g, x+cos(a)*rr-1, y-14+sin(a)*3, 2, 2, c[3]); }
  if (p.up && f > .25) {
    var q = ease(u01((f-.25)*3));
    for (i = 0; i < 5; i++) { var b = i*T/5+.2, l = 22*s*q; R(g, x+cos(b)*l*.5-1, y+4+sin(b)*l*.22, 2, 2, K); R(g, x+cos(b)*l-1, y+4+sin(b)*l*.45, 2, 2, K); }
    for (i = 0; i < 4; i++) { var cx = x+(i-1.5)*12*s, h = rnd((10+8*hs(i,rnd(f*10)))*s*(1-u01((f-.75)*4))); if (h > 1) { R(g, cx-2, y+2-h, 5, h, c[5]); R(g, cx-1, y+3-h+2, 3, max(1, h-4), c[6]); } }
  }
}, function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.tx*p.tx+p.ty*p.ty) || 1, ux = p.tx/m, uy = p.ty/m, i, k;
  for (k = 0; k < 3; k++) { var r = 10+k*8+f*26, a0 = Math.atan2(uy, ux); for (i = -3; i <= 3; i++) { var a = a0+i*.22; R(g, x+cos(a)*r-1, y-12+sin(a)*r*.6-1, 2, 2, k === 1 ? W : c[1]); } }
}, 'u');

guest('mcgonagall', ['#d8c8a0', '#5a5a64', '#f4ecd8', '#fff1b6', '#9a9aa4', '#6a6a74'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.up ? 4 : 3, i, crumb = u01((f-.5)*2.4), push = ease(u01(f*3));
  for (i = 0; i < n; i++) {
    var off = (i-(n-1)/2)*11, kx = x+off-p.dx*(10-6*push), ky = y-6+abs(off)*.15-p.dy*(10-6*push);
    if (crumb < 1) stamp(g, KNIGHT, [K, 0, 0, 0, W, c[5], c[6]], kx, ky+crumb*4, 2, p.dx < 0);
    if (crumb > 0) for (var j = 0; j < (p.lean ? 3 : 6); j++) R(g, kx-6+hs(i*7+j,3)*12, ky+2+crumb*hs(j,4)*10-j%3, 2, 2, j%2 ? c[5] : c[6]);
  }
  dust(g, x, y, (8+20*push)*s, p.lean ? 8 : 12, '#c8b8a0');
  if (f < .3) spark(g, x+p.dx*6, y-8, rnd(5*s), W);
}, function (g,p,f,x,y,s,c) {
  var n = p.up ? 4 : 3, t = ease(u01(f*1.15)), i, step = rnd(sin(f*30))*1;
  for (i = 0; i < n; i++) {
    var off = (i-(n-1)/2)*11, sx = p.bx*.6, sy = p.by*.6, kx = sx+(-p.dx*10-sx)*t+x+off*(p.dy !== 0 ? 1 : 0), ky = sy+(-p.dy*10-sy)*t+y-6+off*(p.dy !== 0 ? 0 : .5);
    stamp(g, KNIGHT, [K, 0, 0, 0, W, c[5], c[6]], kx, ky+(i%2 ? step : -step), 2, p.dx < 0);
  }
  var hx = x+p.bx, hy = y+p.by-30; spark(g, hx, hy, 2, c[3]);      // 들어 올린 지팡이 끝
}, 't');

guest('denken', ['#9ad0e8', '#3a5a6a', '#5a8aa0', '#d8f6ff', '#7ac45a', '#e4ccb4'], 'swoosh', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var grow = ease(u01(f*2.6)), fade = 1-u01((f-.62)*3.5), rows = p.lean ? 5 : 8, i, j;
  if (fade > 0) for (i = 0; i < rows; i++) {
    var t = i/(rows-1), yy = y+4-t*36*s*grow, rx = (4+t*13)*s, n = p.lean ? 6 : 9;
    for (j = 0; j < n; j++) { var a = j*T/n+f*16+t*3, sx = x+cos(a)*rx, sy = yy+sin(a)*rx*.3; if (sin(a) < 0) R(g, sx-2, sy-1, 4, 2, c[2]); else B(g, sx-2, sy-1, 4, 2, (i+j)%3 ? c[1] : W); }
  }
  for (i = 0; i < (p.lean ? 3 : 5); i++) { var b = f*14+i*1.3, h = (6+i*6)*s*grow; R(g, x+cos(b)*(8+i*2)*s-1, y+2-h, 3, 2, c[5]); }
  if (p.up && f > .55) { var k = ease(u01((f-.55)*4)); stamp(g, FIST, [K, 0, '#a87858', 0, 0, c[6]], x-p.dx*(14-10*k), y-8, 3, p.dx < 0); if (k >= 1) spark(g, x, y-8, rnd(6*s), W); }
});

guest('mera', ['#4ac8e8', '#1f6a8a', '#d8f6ff', '#8ae0ff', '#2a8ab8'], 'water', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*3)), d = f < .14 ? 30*(1-f/.14) : 0, n = p.lean ? 6 : 10;
  if (!p.up || f < .38) {
    var w = rnd((p.up ? 5 : 9)*s*(1-u01((f-.5)*3))), h = rnd((p.up ? 18 : 9)*s*(1-u01((f-.5)*3)));
    if (w > 1) { B(g, x-w, y-4-h-d, w*2, h*2, c[1]); R(g, x-w, y-4-h-d, w*2, 2, W); R(g, x-w+2, y-4-h-d+2, 2, h*2-4, c[3]); }
  } else {
    var k = ease(u01((f-.38)*4)), sw = rnd((6+10*k)*s), sh = rnd((10-2*k)*s), sx = x+p.dx*8*k;
    B(g, sx-sw, y-6-sh, sw*2, sh*2, c[1]); R(g, sx-sw, y-6-sh, sw*2, 2, W); R(g, sx-1, y-6-sh+2, 2, sh*2-4, c[5]);
  }
  for (i = 0; i < n; i++) { var a = i*T/n, r = (6+22*q)*s, hy = rnd(sin(q*PI)*10*hs(i,2)); R(g, x+cos(a)*r-1, y+2+sin(a)*r*.45-hy-1, 2, 3, i%2 ? c[3] : W); }
  ring(g, x, y+4, (4+20*q)*s, (2+9*q)*s, p.lean ? 8 : 12, 2, c[5], 0);
}, function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 8, i, t = ease(u01(f*1.6));
  for (i = 0; i < n; i++) { var a = i*T/n, r = 14*(1-t)+2; R(g, x+cos(a)*r-1, y-24+sin(a)*r*.6-1, 2, 2, i%2 ? c[1] : W); }
  if (t > .7) { B(g, x-3, y-27, 6, 6, c[1]); R(g, x-3, y-27, 6, 1, W); }
}, 'u');

guest('yamamoto', ['#ff6a1a', '#8a1a1a', '#ffd04a', '#ff9a3a', '#c8a080', '#3a2a2a'], 'fireRoar', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = (10+34*q)*s, n = p.lean ? 8 : 14, i, gone = p.up && f > .56;
  if (f < .22) { R(g, x+5, y-24+rnd(f*20), 2, 16, W); R(g, x+4, y-25+rnd(f*20), 4, 2, c[1]); }      // 지팡이 껍질이 타고 칼날이 드러난다
  if (!gone) for (i = 0; i < n; i++) {
    var a = i*T/n+f*1.5, xx = x+cos(a)*r, yy = y+4+sin(a)*r*.48, h = max(3, rnd((10+5*sin(f*24+i*1.7))*s*(1-u01((f-.75)*4))));
    R(g, xx-2, yy-h, 5, h, i%2 ? c[1] : c[2]); R(g, xx-1, yy-h+2, 3, max(1, h-4), c[3]);
  }
  if (gone) {
    var k = ease(u01((f-.56)*3));
    for (i = 0; i < 7; i++) { var b = i*T/7+.3, l = 30*s*k; R(g, x+cos(b)*l*.4-1, y+4+sin(b)*l*.19, 3, 1, c[5]); R(g, x+cos(b)*l*.75-1, y+4+sin(b)*l*.35, 2, 1, c[5]); R(g, x+cos(b)*l-1, y+4+sin(b)*l*.47, 3, 1, c[5]); }
    R(g, x+5, y-26, 2, 20, c[6]); R(g, x+4, y-26, 1, 20, c[1]);
  }
});

guest('jiraiya', ['#c8702a', '#6a3a1a', '#ffe45c', '#5aa8ff', '#c8702a', '#ffe45c', '#d8f6ff'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), squash = f < .15 ? 1-f/.15 : 0, bow = f > .55 && f < .75 ? 2 : 0, i;
  dust(g, x, y, (6+24*q)*s, p.lean ? 8 : 14, '#d8c8b0');
  if (f < .78) stamp(g, TOAD, c, x, y-8+bow+rnd(squash*3), 3);
  else for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i*T/7, r = 6+12*u01((f-.78)*5); disc(g, x+cos(a)*r, y-8+sin(a)*r*.5, 4, i%2 ? '#e8e8f0' : '#c8c8d4'); }
  if (p.up && f < .6) {
    var r2 = (10+4*sin(f*30))*s;
    disc(g, x, y-16, r2, c[1]); disc(g, x, y-16, r2*.65, c[7]);
    for (i = 0; i < 6; i++) { var b = f*24+i*T/6; R(g, x+cos(b)*r2*.8-1, y-16+sin(b)*r2*.8-1, 2, 2, W); }
  }
}, function (g,p,f,x,y,s,c) {
  var drop = ease(u01((f-.2)*1.6)), ty = y-70+62*drop, i;
  R(g, x-8*drop, y+4, rnd(16*drop)+1, 2, '#1b162688');
  for (i = 0; i < 5; i++) { var a = i*T/5+f*3, r = 8+8*f; disc(g, x+cos(a)*r, y-70+sin(a)*r*.5, 4, i%2 ? '#e8e8f0' : '#c8c8d4'); }
  if (f > .2) stamp(g, TOAD, c, x, ty, 2);
  ring(g, x+p.bx, y+p.by+4, 9, 4, 10, 2, c[3], 0);      // 시전한 사람 발밑의 둥근 무늬
}, 't');
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.H1) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}

function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function bolt(g, x0, y0, x1, y1, n, w, col, ph) {
  var px = x0, py = y0, i, dx = x1-x0, dy = y1-y0, L = Math.sqrt(dx*dx+dy*dy) || 1, nx = -dy/L, ny = dx/L;
  for (i = 1; i <= n; i++) {
    var t = i/n, j = i < n ? sin(i*2.7+ph)*6 : 0, qx = x0+dx*t+nx*j, qy = y0+dy*t+ny*j;
    dots(g, px, py, qx, qy, max(2, rnd(L/n/2)), w, col); px = qx; py = qy;
  }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
var SNAKE = ['..000..','.03330.','0335330','0333330','.03330.','..0.0..'];
var BOOK = ['000000.000000','044440.044440','040040.040040','044440.044440','040040.040040','044440.044440','0000002000000'];
var FAN = ['...0.0.0...','..030303..','.03030303.','0303030303','.0333333.','...0330...','....00....'];
var SCALE = ['0000000000000','0.....3.....0','0.....3.....0','0.....3.....0','33....3....33','.33...3...33.','......3......','.....333.....'];
var SWORD = ['.0.','010','010','010','010','010','222','.2.'];
var BIRD = ['2.........2','22.......22','.222...222.','..2222222..','...22322...','....222....','.....2.....'];
var APPLE = ['...05.','..00..','.0110.','011411','011111','.0110.'];
var HELM = ['.000.','02220','05250','02220','.000.'];
var LOTUS = ['..4..','.414.','41414','.111.'];


var OWN_END = {
  orochimaru: ['pull', 'blade', '입에서 꺼낸 칼로 끌어당기기'], doflamingo: ['cage', 'feather', '실 새장에 분홍 깃털 흩날리기'],
  chrollo: ['pages', 'letter', '훔친 책장을 넘기고 탁 덮기'], douma: ['sweep', 'ice', '부채로 얼음 가루를 쓸어내기'],
  palpatine: ['sky', 'bolt', '하늘 가득 푸른 번개 내리기'], bellatrix: ['burst', 'star', '깔깔 웃으며 저주 불꽃 터뜨리기'],
  raven: ['eclipse', 'wing', '검은 날개로 빛을 가리기'], aura: ['beacon', 'lamp', '천칭의 혼불을 높이 들기'],
  hela: ['rain', 'spear', '검은 창날을 비처럼 쏟기'], ryuk: ['float', 'apple', '사과를 떨구고 날아오르기']
};
function ownEnd() {
  var S = DS.awakeScore, k; if (!S) return;
  for (k in OWN_END) if (!S[k]) S[k] = { path: OWN_END[k][0], prop: OWN_END[k][1], text: OWN_END[k][2] };
}
if (typeof Promise === 'function') Promise.resolve().then(ownEnd);

function guest(id, cols, sound, pose, target, draw, len, pre) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'h1_sha_' + id, d = len || 1.2;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .06, .2);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? d+.2 : d });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);

    if (pre && !c.calm) c.fx(name, { x: c.cx, y: c.cy, up: up, still: false, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-c.cx)*16, by: (c.uy-c.cy)*16, reach: 14, beat: -1, dur: pre });
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last) c.shake(up ? .22 : .12).stop(up ? .05 : .025);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { ownEnd(); H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('orochimaru', ['#d8c8ff','#3a2052','#f2d25c','#f4eeff','#ece6e0'], 'swoosh', 'sink', 'line', function (g,p,f,x,y,s,c) {
  var out = ease(u01(f*5.5)), back = u01((f-.62)*2.6), L = min(84,p.reach)*out*(1-back), n = p.up ? 8 : 4, i, j, nx = -p.dy, ny = p.dx;
  var seg = max(3, rnd(L/(p.lean ? 5 : 2.6)));
  for (j = 0; j < n; j++) {
    var off = (j-(n-1)/2)*(p.up ? 3 : 5)*s, hx = x, hy = y-9;
    for (i = 0; i <= seg; i++) {
      var t = i/seg, w = sin(t*9+f*16+j*1.7)*3.2*s*t, px = x+p.dx*L*t+nx*(off*t+w), py = y-9+p.dy*L*t+ny*(off*t+w);
      R(g, px-1, py-1, 3, 3, K); R(g, px-.5, py-.5, 2, 2, (i/3|0)%2 ? c[1] : c[2]); hx = px; hy = py;
    }
    if (L > 4) { B(g, hx-2, hy-2, 4, 3, c[1]); R(g, hx+(p.dx < 0 ? -1 : 1), hy-1, 1, 1, c[3]); if (f > .1 && f < .62 && (rnd(f*12)+j)%3 === 0) R(g, hx+p.dx*3-1, hy+1, 3, 1, '#d84a4a'); }
  }

  var a = 1-u01((f-.5)*2.2), kx = x-p.dx*5, ky = y-14;
  if (a > 0) { g.globalAlpha *= a; ring(g, kx, ky, 4*s, 4*s, 9, 1, c[5]); dots(g, kx-4, ky+4, kx-5, ky+14, 6, 1, c[5]); dots(g, kx+4, ky+4, kx+5, ky+14, 6, 1, c[5]); g.globalAlpha /= a; }
  else for (i = 0; i < 6; i++) R(g, kx-6+i*2.4, ky+10-(f-.95)*60-i%2*3, 1, 2, c[5]);
}, 1.3);


guest('doflamingo', ['#fffbe8','#c84a8a','#f07ab0','#ffffff','#f07ab0'], 'hook', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var i, k, n = p.lean ? 6 : 10, R0 = 44*s, fade = 1-u01((f-.7)*3.3);
  g.globalAlpha *= fade;
  if (!p.beat) {
    var top = y-58, q = ease(u01(f*6)), m = p.lean ? 10 : 18;
    for (i = 0; i < n; i++) {
      var a = i*T/n+.3, ex = x+cos(a)*R0*.85, ey = y-6+sin(a)*R0*.45, sw = f > .17 ? sin(f*40+i)*1.2 : 0;
      for (k = 0; k <= m*q; k++) { var t = k/m; R(g, x+(ex-x)*t+sw*sin(t*PI), top+(ey-top)*t, 1, 2, k%4 ? c[1] : c[2]); }
      if (q >= 1) { R(g, ex-1, ey-1, 3, 3, c[4]); R(g, ex-3, ey+2, 2, 1, c[1]); R(g, ex+2, ey+2, 2, 1, c[1]); }
    }
    spark(g, x, top, 3, c[1]);
  } else {
    var q2 = ease(u01(f*5)), r = R0*(1.05-.22*q2), h = 26*s*q2, nb = p.lean ? 10 : 16;
    for (i = 0; i < nb; i++) { var b = i*T/nb, bx = x+cos(b)*r, by = y+sin(b)*r*.45, front = sin(b) > 0; R(g, bx-1, by-h, front ? 2 : 1, h, front ? c[1] : c[3]); }
    ring(g, x, y-h, r, r*.45, nb*2, 2, c[1], 0); ring(g, x, y, r, r*.45, nb*2, 1, c[2], 0);
    if (q2 >= 1) R(g, x-1, y-h-r*.45-6, 3, 6, c[1]);
    if (p.up && f < .45) for (i = -2; i <= 2; i++) { var d = u01(f*4.5)*52; R(g, x+i*8-1, y-52, 3, d, c[4]); R(g, x+i*8-2, y-52+d-2, 5, 3, W); }
  }
  for (i = 0; i < 4; i++) { var fx = x-28+i*19+sin(f*5+i)*4, fy = y-38+f*40+i*4; B(g, fx, fy, 4, 2, c[5]); R(g, fx+1, fy-1, 2, 1, c[3]); }
  g.globalAlpha /= fade || 1;
}, 1.2);


guest('chrollo', ['#c8a0e8','#2a1a3a','#8a5a3a','#e8d8ff','#f4ecd8','#e0342c','#4a8ae8','#5ac85a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, orb = c[5+((p.beat|0)%3)], by0 = y-34, shut = u01((f-.5)*8);
  var books = p.up ? [-14, 14] : [0];
  books.forEach(function (o) {
    var bx = x+o;
    if (f < .66) {
      var w = rnd(13*(1-shut*.85));
      R(g, bx-w-1, by0-8, w*2+2, 14, K); R(g, bx-w, by0-7, w, 12, c[4]); R(g, bx, by0-7, w, 12, c[4]); R(g, bx-1, by0-7, 2, 12, c[2]);
      for (i = 0; i < 3 && w > 6; i++) { R(g, bx-w+2, by0-5+i*3, w-4, 1, '#b8a88a'); R(g, bx+2, by0-5+i*3, w-4, 1, '#b8a88a'); }
      if (f < .45 && w > 6) { var t = (f*7)%1; R(g, bx+sin(t*PI-PI/2)*w*.9, by0-8-sin(t*PI)*3, 2, 13, c[3]); }
    }
  });

  var q = u01(f*7);
  if (q < 1) { var oy = by0+(y-8-by0)*ease(q); B(g, x-3, oy-3, 6, 6, orb); R(g, x-1, oy-1, 2, 2, W); }
  else if (f < .55) { ring(g, x, y-8, (5+f*20)*s, (3+f*12)*s, 10, 2, orb, f*4); if (f < .3) spark(g, x, y-8, rnd(6*s), W); }

  if (f > .6) { var k = (f-.6)*50; for (i = 0; i < 8; i++) { var a = i*T/8+.2; R(g, x+cos(a)*k-1, by0+sin(a)*k*.6-1, 3, 3, i%2 ? c[2] : K); } }
}, 1.3);


guest('douma', ['#a8e0f0','#3a5a7a','#e8c64a','#e4f6ff','#f0a8d8','#ffffff','#b8902c'], 'iceBreak', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 12 : 22, q = ease(u01(f*4)), r = 36*s*q;
  function fan(fx, fy, z, sw) {
    for (var j = 0; j <= 6; j++) { var a = -PI/2-1+j/3+sw, L2 = 11*z; for (var k = 2; k <= L2; k += 1.5) R(g, fx+cos(a)*k-1, fy+sin(a)*k-1, 2, 2, k > L2-2 ? c[6] : j%2 ? c[3] : c[7]); }
    R(g, fx-1, fy-1, 3, 3, c[7]);
  }
  if (f < .6) fan(x+7, y-16, 1, sin(f*14)*.35);
  if (p.up && f < .7) { R(g, x-20, y-14, 7, 11, c[1]); R(g, x-19, y-19, 5, 5, c[4]); R(g, x-18, y-17, 1, 1, K); R(g, x-16, y-17, 1, 1, K); fan(x-15, y-16, .7, sin(f*14+1)*.35); }
  for (i = 0; i < n; i++) { var a = i*T/n+f*1.5, m = i%3 ? 2 : 3; R(g, x+cos(a)*r-m/2, y-4+sin(a)*r*.55-m/2-f*5, m, m, i%2 ? c[1] : c[6]); }
  if (f < .25) ring(g, x, y-4, r*.6, r*.33, 12, 2, c[4], 0);
  if (f > .12 && f < .8) {
    var k2 = u01((f-.12)*5)*(1-u01((f-.62)*6));
    for (i = 0; i < 5; i++) { var b = i*T/5+.4, lx = x+cos(b)*24*s, ly = y-2+sin(b)*13*s; if (k2 > .15) stamp(g, LOTUS, c, lx, ly, k2 > .6 ? 2 : 1); }
  }
  if (f > .45) for (i = 0; i < 6; i++) { var t = u01((f-.45)*2.4-i*.08), a2 = i*T/6+1; if (t < 1) R(g, x+cos(a2)*30*(1-t)-1, y-6+sin(a2)*16*(1-t)-1, 2, 2, c[5]); }
}, 1.4);


guest('palpatine', ['#a8c8ff','#2a3a6a','#e8f0ff','#d8e8ff'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var b = p.beat|0, sx = x+p.bx, sy = y+p.by-14, w = b >= 2 ? 3 : 2, ph = rnd(f*12);
  var on = f < .75 || (rnd(f*20)%2 === 0);
  if (on) {
    if (p.up) { var mx = (sx+x)/2, my = (sy+y-8)/2; bolt(g, sx, sy, mx, my-10, 3, w, c[1], ph); bolt(g, sx, sy, mx, my+10, 3, w, c[1], ph+2); bolt(g, mx, my-10, x, y-8, 3, w, c[1], ph+4); bolt(g, mx, my+10, x, y-8, 3, w, c[1], ph+5); }
    else { bolt(g, sx, sy, x, y-8, 6, w+1, c[2], ph); bolt(g, sx, sy, x, y-8, 6, w, c[1], ph); bolt(g, sx, sy, x, y-8, 6, 1, c[4], ph); }
  }
  spark(g, sx, sy, 3, c[3]);

  ring(g, x+(ph%2), y-10, 8*s, 9*s, 8, 2, c[1], f*9);
  if (b === 1 && f > .2 && f < .7) for (var i = 0; i < 4; i++) { var a = i*T/4+f*3; bolt(g, x, y-8, x+cos(a)*26, y-6+sin(a)*14, 2, 1, c[1], ph+i); }
  if (b >= 2 && f > .1 && f < .3) spark(g, x, y-8, rnd(8*s), W);
}, 1.0);


guest('bellatrix', ['#f080c0','#5a2a4a','#b86ae8','#ffa8e0','#c84a8a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-18, q = ease(u01((f-.04*((p.beat|0)%5))*3.2)), i;
  var ex = sx+(x-sx)*q, ey = sy+(y-10-sy)*q;
  if (q < 1) { if (p.up) bolt(g, sx, sy, ex, ey, 4, 2, c[1], (p.beat|0)); else { dots(g, sx, sy, ex, ey, 10, 3, c[2]); dots(g, sx, sy, ex, ey, 10, 2, c[1]); } B(g, ex-2, ey-2, 4, 4, c[4]); }
  else if (f < .7) { ring(g, x, y-10, 7*s, 5*s, 8, 2, c[1], f*7); spark(g, x, y-10, rnd(4*s), c[4]); }

  if (q >= 1 && f < .8) { R(g, x-5, y-20, 2, 2, c[2]); R(g, x+4, y-21, 2, 2, c[2]); }
  if ((p.beat|0) >= 1 || f > .55) for (i = 0; i < 3; i++) { var t = u01((f-.4)*2-i*.15); if (t > 0 && t < 1) B(g, x-4+i*4, y-20-t*12, 3, 3, c[3]); }

  if (f < .4) spark(g, sx, sy, 3, c[1]);
}, 1.1);


guest('raven', ['#6a4ac8','#1a1030','#c8322c','#9a7aff','#2a1a3a'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 6 : 10;
  if (!p.beat) {
    for (i = 0; i < n; i++) { var a = i*T/n, h = (6+sin(f*18+i*2)*3)*s*(1-f*.5); R(g, x+cos(a)*9*s-1, y-6+sin(a)*4-h, 3, h, i%2 ? c[2] : c[1]); }
    if (f < .35) { spark(g, x+1, y-20, rnd(5*s), c[3]); R(g, x, y-21, 2, 2, W); }
  } else {
    var sp = ease(u01(f*2.6)), a0 = -PI/2+sp*T, r = 20*s, up = u01((f-.4)*2.5)*30, bx = x+cos(a0)*r, by = y-8+sin(a0)*r*.6-up;
    for (i = 1; i < 6 && sp < 1; i++) { var a1 = a0-i*.22; R(g, x+cos(a1)*r-1, y-8+sin(a1)*r*.6-1, 3-(i > 3 ? 1 : 0), 3-(i > 3 ? 1 : 0), c[5]); }
    stamp(g, BIRD, c, bx, by, p.up ? 3 : 2, sp < 1 ? cos(a0) < 0 : false);
    if (p.up) { R(g, bx-4, by-1, 2, 1, c[3]); R(g, bx+2, by-1, 2, 1, c[3]); R(g, bx-3, by+1, 1, 1, c[3]); R(g, bx+2, by+1, 1, 1, c[3]); }
    if (sp > .1 && sp < 1) for (i = 0; i < 3; i++) R(g, x+cos(a0-.5)*r-3+i*3, y-8+sin(a0-.5)*r*.6-2, 1, 5, c[4]);
  }
}, 1.1);


guest('aura', ['#e8c64a','#6a4a1a','#a8e0c8','#fff1a0','#7a4fa8'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, q = ease(u01(f*2.4)), tilt = f < .4 ? sin(f*30)*2 : 3, sy = y-36+8*u01((f-.4)*6);
  if (f < .85) {
    stamp(g, SCALE, c, x, sy, 2);
    R(g, x-12, sy+4-tilt*2, 4, 2, c[5]); R(g, x+9, sy+4+tilt*2, 4, 2, c[1]);
    R(g, x-13, sy+6-tilt*2, 6, 1, c[2]); R(g, x+8, sy+6+tilt*2, 6, 1, c[2]);
  }
  if (f > .4 && f < .7) { ring(g, x, y-2, 16*s*q, 8*s*q, 12, 2, c[1], 0); spark(g, x, y-6, rnd(6*s), W); }
  if (f > .6) for (i = 0; i < 4; i++) { var t = u01((f-.6)*3-i*.1), fx = x-9+i*6; if (t > 0) { R(g, fx, y-4-t*16, 2, 4, c[3]); R(g, fx, y-6-t*16, 2, 2, W); } }
  if (p.up && f > .2) { stamp(g, HELM, [K, c[1], '#8a8a98', c[3], W, '#16141c'], x-24, y-14, 2); stamp(g, HELM, [K, c[1], '#8a8a98', c[3], W, '#16141c'], x+24, y-14, 2); }
}, 1.4);


guest('hela', ['#7ac88a','#16141c','#3f8a4a','#a8f0b8','#3a3a48'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, rows = p.up ? 2 : 1, L = min(92, p.reach), i, j, nx = -p.dy, ny = p.dx, fade = 1-u01((f-.8)*5);
  g.globalAlpha *= fade;
  for (j = 0; j < rows; j++) for (i = 0; i < n; i++) {
    var q = u01((f-i*.025)*7), off = (j-(rows-1)/2)*7, sx = x-p.dx*8+nx*(i-(n-1)/2)*4, sy = y-26-abs(i-(n-1)/2)*2;
    var d = 10+i*(L-10)/max(1, n-1), tx = x+p.dx*d+nx*off, ty = y+3+p.dy*d+ny*off, kx = sx+(tx-sx)*ease(q), ky = sy+(ty-11-sy)*ease(q);
    stamp(g, SWORD, [K, q >= 1 && f > .3 ? c[1] : c[5], c[2], c[1]], kx, ky, 2);
    if (q >= 1) { R(g, tx-4, ty, 9, 1, c[2]); R(g, tx-6, ty+1, 2, 1, c[2]); R(g, tx+5, ty-1, 2, 1, c[2]); if (f > .3 && f < .6) R(g, tx-1, ty-19, 2, 2, W); }
  }
  g.globalAlpha /= fade || 1;
}, 1.4);


guest('ryuk', ['#3a3a48','#0e0e16','#f2d25c','#5a5a6a','#e83a3a','#5aa83a'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var i, layers = p.up ? 2 : 1, k;
  if (p.beat < 0) {
    var sx = x+p.bx, sy = y+p.by-24, grow = ease(u01(f*1.3)), drop = ease(u01((f-.45)/.55));
    if (f < .5) stamp(g, APPLE, [K, c[5], c[2], c[3], f > .18 ? K : W, c[6]], sx+7, sy, 1);
    if (f > .2 && f < .7) { R(g, sx-6, sy+4, 7, 5, K); R(g, sx-5, sy+5, 5, 3, c[4]); R(g, sx-4+rnd(f*20)%4, sy+6, 2, 1, K); }
    for (k = 0; k < layers; k++) {
      var w = (22+k*8)*s*grow, yy = y-64*(1-drop)-k*5;
      g.globalAlpha *= .55; R(g, x-w, y-1, w*2, 3, c[2]); g.globalAlpha /= .55;

      if (drop > 0) for (i = 0; i < 6; i++) for (var sd = -1; sd <= 1; sd += 2) { var fx2 = x+sd*(3+i*w/6.5), fy2 = yy-6-i*2.6, fh = (12+i*.4-(i > 3 ? (i-3)*3 : 0))*s; R(g, fx2-2, fy2, 4, fh, c[1]); R(g, fx2-2, fy2, 4, 1, c[5]); R(g, fx2-1, fy2+fh, 2, 2, c[1]); }
    }
    return;
  }

  if (p.still) for (i = 0; i < 5; i++) for (k = -1; k <= 1; k += 2) { var wx = x+k*(3+i*3.6), wy = y-12-i*2.4; R(g, wx-2, wy, 4, (12-(i > 2 ? (i-2)*3 : 0))*s, c[1]); R(g, wx-2, wy, 4, 1, c[5]); }
  if (f < .35) { ring(g, x, y-3, (16+f*30)*s, (8+f*14)*s, 12, 2, c[1], 0); if (f < .2) spark(g, x, y-8, rnd(6*s), W); }
  for (i = 0; i < 9; i++) { var a = i*T/9+.3, r = f*56*s; R(g, x+cos(a)*r-1, y-8+sin(a)*r*.5+f*f*26, 2, 3, i%2 ? c[1] : c[5]); }
  if (f < .7) { var cy = y+p.by-20+f*30; R(g, x+p.bx+6, cy, 2, 3, c[4]); R(g, x+p.bx+5, cy-1, 4, 1, c[6]); }
}, 1.2, 1.12);
})();

;document.getElementById('firstLight').parts++;
