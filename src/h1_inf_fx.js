// 새 위인 100명 가운데 보병 열 명(h1_data.js)의 필살기 연출. 손님 영웅 연출(wi_kr_fx.js)과 같은 틀이다.
//   그림만 더한다. 피해, 거리, 글, 난수, 저장은 건드리지 않는다. 그림 조각마다 제 시계(f)를 써서 멈춤과 배속을 따른다.
//   각성하면 조각 수는 거의 같고 크기(s)와 빛깔(c[1]), 덧붙는 한 장면만 달라진다.
//   움직임 줄이기(p.still)면 가장 뜻이 잘 보이는 한 장면(f=.48)에 멈춰 보여 주고, 가볍게(p.lean)면 조각 수를 줄인다.
//   장면 차례는 docs/hero100/inf.md 의 ③.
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
// 꺾인 번개 한 줄: 씨앗(sd)으로 꺾는 자리가 프레임마다 같다. 꺾임(jit)은 화소로 잰 옆 걸음이다
function bolt(g, x0, y0, x1, y1, n, jit, sd, col, w) {
  var L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, px = -(y1 - y0) / L, py = (x1 - x0) / L, ax = x0, ay = y0;
  for (var i = 1; i <= n; i++) {
    var t = i / n, k = i < n ? sin(sd * 7.1 + i * 3.7) * jit : 0, nx = x0 + (x1 - x0) * t + px * k, ny = y0 + (y1 - y0) * t + py * k;
    var steps = max(1, rnd(max(abs(nx - ax), abs(ny - ay)) / 1.5));
    for (var j = 0; j < steps; j++) R(g, ax + (nx - ax) * j / steps - w / 2, ay + (ny - ay) * j / steps - w / 2, w, w, col);
    ax = nx; ay = ny;
  }
}
// 테를 두른 굵은 선 (점을 촘촘히 찍는다)
function thick(g, x0, y0, x1, y1, w, col, edge) {
  var n = max(1, rnd(max(abs(x1 - x0), abs(y1 - y0)))), i;
  if (edge) for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2 - 1, y0 + (y1 - y0) * i / n - w / 2 - 1, w + 2, w + 2, edge);
  for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2, y0 + (y1 - y0) * i / n - w / 2, w, w, col);
}
// 글자 그림. 숫자는 빛깔 차례(c[0] 테, c[1] 으뜸, c[2] 어두운, c[3] 곁, c[4] 흰, c[5]부터 그 사람만의 빛깔)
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

// 각성 필살기의 끝동작 (cadence.js 의 움직임 · 소품 · 도감에 보일 말). 정해 두지 않으면 공용 모양이 장면을 덮는다.
//   저마다 자기 연출의 끝을 잇는다: 샹크스는 패기의 고리, 사스케는 내리꽂는 번개, 요리이치는 해의 고리, 유타는 반지와 솟는 손 …
//   짝과 말은 아무와도 겹치지 않는다 (node tools/endpairs.js).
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
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔...], 소리, 몸짓, 겨눔(self 제자리 · line 앞으로 · tile 맞는 자리), 길이(초), 그리기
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

// 샹크스. 술잔을 뒤로 던지고, 한 팔로 그은 붉은 칼길 위에서 적이 하얗게 굳는다. 각성하면 검붉은 번개가 칼길 양 끝에서 금 간다.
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

// 우치하 사스케. 첫 박: 손의 파란 번개가 지지직 모였다가 날아가 찌른다. 둘째 박: 칼이 한 번 더 긋고 적 위에 붉은 눈이 뜬다. 각성하면 첫 박에 하늘에서 번개가 내리꽂힌다.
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

// 츠기쿠니 요리이치. 뛰어든 자리에서 몸을 돌려, 해가 그리는 둥근 불꽃 칼길이 둘레를 한 바퀴 돈다. 각성하면 작은 해 열둘이 고리를 이루고 열셋째가 가운데 위에 뜬다.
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

// 옷코츠 유타. 땅에서 하얀 손 둘이 솟아 둘레를 감쌌다가 바깥으로 쓸어 낸다. 각성하면 커다란 하얀 머리 그림자가 뒤에 서고 하얀 빛이 퍼진다.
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

// 차해인. 칼끝으로 작은 원을 그리고 한 바퀴 돌며 미끄러진다. 지나간 자리에 은빛 리본과 연분홍 꽃잎. 각성하면 끝에서 뛰어올라 칼을 땅에 꽂는다.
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

// 루크 스카이워커. 초록 빛 칼을 켜고 앞으로 두 번 긋는다. 첫 박은 나가는 빛줄, 둘째 박은 되돌아오는 빛줄. 각성하면 눈을 감은 자리에서 흰 포스 물결이 번진다.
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

// 보로미르. 칼을 땅에 꽂고 뿔나팔을 길게 분다. 둥근 소리 물결이 세 겹 퍼진다. 각성하면 물결이 넷으로 더 멀리 간다.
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

// 타스의 브리엔느. 방패를 땅에 박아 금이 가고, 칼이 둘레를 크게 한 바퀴 돈다. 그 끝에 푸른 방패 그림자 셋이 둘레에 선다. 각성하면 흰 망토가 휘날리고 칼길이 붉은 물결로 빛난다.
hero('brienne', ['#8ab0ff', '#2a3a6a', '#c0c8d8', '#d8e8ff', '#c8303a'], 'quakeHit', 'sink', 'self', 1.4, function (g, p, f, x, y, s, c) {
  var hit = u01(f * 8), sw = ease(u01((f - .08) * 3.4)), i;
  if (s > 1 && f < .5) { var w = ease(u01(f * 4)); for (i = 0; i < 6; i++) B(g, x - 10 - i * 3 * w, y - 16 + i * 4, 3 + i, 2, '#f2f0ea'); }
  stamp(g, SHIELD, c, x + 8, y - 6 - 12 * (1 - hit), 2);
  if (hit >= 1) for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i * T / 7 + .3, l = min(1, (f - .12) * 6) * 16 * s; thick(g, x + 8 + cos(a) * l * .4, y + 6 + sin(a) * l * .2, x + 8 + cos(a) * l, y + 6 + sin(a) * l * .5, 1, K); }
  if (f > .08) { arc(g, x, y - 2, 30 * s, 16 * s, -PI / 2, -PI / 2 + sw * T, p.lean ? 24 : 48, 4, K); arc(g, x, y - 2, 30 * s, 16 * s, -PI / 2, -PI / 2 + sw * T, p.lean ? 24 : 48, 2, s > 1 ? c[5] : c[3]); }
  if (f > .08 && sw < 1) { var b = -PI / 2 + sw * T; spark(g, x + cos(b) * 30 * s, y - 2 + sin(b) * 16 * s, 4, W); }
  if (f > .4) for (i = 0; i < 3; i++) { var d = i * T / 3 + .9, k = u01((f - .4) * 5 - i * .2); if (k > 0) stamp(g, SHIELD, c, x + cos(d) * 26 * s, y - 4 + sin(d) * 13 * s - 4 * k, 1); }
});

// 가모라. 그림자처럼 미끄러져 와 접힌 칼이 철컥 펼쳐지고 엇갈려 두 번 벤다. 각성하면 적의 등 뒤로 지나가며 한 번 더 둥글게 벤다.
hero('gamora', ['#7ad88a', '#1a4a2a', '#e8ecf4', '#f4f8ff', '#c83a6a'], 'slash', 'back', 'tile', 1.1, function (g, p, f, x, y, s, c) {
  var q = u01(f * 6), i, n = p.lean ? 3 : 6, L = 20 * s;
  for (i = 0; i < n; i++) { var t = i / n, sx = x + p.bx * (1 - t * q), sy = y - 8 + p.by * (1 - t * q); R(g, sx - 4, sy, 8, 1, c[2]); R(g, sx - 2, sy + 3, 6, 1, c[1]); }
  var k1 = ease(u01((f - .05) * 6)), k2 = ease(u01((f - .17) * 6));
  if (k1 > 0) { thick(g, x - L / 2, y - 7 - L / 2, x - L / 2 + L * k1, y - 7 - L / 2 + L * k1, 2, c[3], K); }
  if (k2 > 0) { thick(g, x + L / 2, y - 7 - L / 2, x + L / 2 - L * k2, y - 7 - L / 2 + L * k2, 2, c[3], K); }
  if (k2 >= 1 && f < .7) { spark(g, x, y - 7, rnd(6 * s), W); R(g, x - 1, y - 8, 3, 3, c[5]); }
  if (s > 1 && f > .35) { var e = ease(u01((f - .35) * 4)); arc(g, x, y - 7, 15, 9, .4, .4 + 4.2 * e, 16, 3, K); arc(g, x, y - 7, 15, 9, .4, .4 + 4.2 * e, 16, 2, c[5]); }
});

// 장화 신은 고양이. 번개처럼 달리며 닿는 자리마다 별빛 찌르기, 모자의 흰 깃털이 뒤따른다. 끝에서 모자를 벗어 인사한다. 각성하면 머리 위의 별 아홉 개 가운데 여덟이 꺼진다.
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
