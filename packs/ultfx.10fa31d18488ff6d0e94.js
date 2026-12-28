



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X || !X.reg) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff';
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function out(v) { v = 1 - u01(v); return 1 - v * v * v; }
var U = DS.ultfx = { own: {} };
['awakeStart', 'awakeEnd'].forEach(function (k) { var f = X[k]; if (f) X[k] = function (c) { var F = c && DS.SKFX[c.id]; if (F && F.own) return; return f.apply(this, arguments); }; });


var def0 = X.def;
X.def = function (id, patch) {
  var S = DS.SKILLS[id], w = S && S.wi && S.desc && /약점: .*$/.exec(S.desc);
  if (w && patch && patch.desc && patch.desc.indexOf('약점: ') < 0) { var c = {}, k; for (k in patch) c[k] = patch[k]; c.desc = patch.desc.replace(/\s+$/, '') + ' ' + w[0]; patch = c; }
  return def0.call(this, id, patch);
};


function lens(g, x0, x1, w, bend) {      // 양끝이 뾰족한 칼자국
  var m = (x0 + x1) / 2; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(m, (bend || 0) - w, x1, 0); g.quadraticCurveTo(m, (bend || 0) + w, x0, 0); g.closePath();
}
U.slit = function (g, len, w, core, rim, glow, a) {
  g.globalAlpha = a * 0.35; g.fillStyle = glow; lens(g, -len * 0.56, len * 0.56, w * 2.6); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; lens(g, -len / 2, len / 2, w * 1.35); g.fill();
  g.fillStyle = core; lens(g, -len * 0.44, len * 0.44, w * 0.8); g.fill();
};
U.moon = function (g, r, th, core, rim, glow, a) {      // 앞으로 볼록한 초승달
  function arc(k, t) { g.beginPath(); g.moveTo(-r * 0.35 * k, -r * k); g.quadraticCurveTo(r * 1.15 * k, 0, -r * 0.35 * k, r * k); g.quadraticCurveTo((r * 1.15 - t * 2) * k, 0, -r * 0.35 * k, -r * k); g.closePath(); }
  g.globalAlpha = a * 0.3; g.fillStyle = glow; arc(1.12, th * 1.7); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; arc(1, th); g.fill();
  g.save(); g.translate(-1.6, 0); g.fillStyle = core; arc(0.95, th * 0.86); g.fill(); g.restore();
};
U.sweep = function (g, x0, x1, w0, w1, core, rim, a, k, sd) {      // 뒤에서 앞으로 굵어지는 붓줄기. k = 떨림의 박자
  var n = 7, i, x, w, j, P = [], Q = [];
  for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; w = w0 + (w1 - w0) * i / n; j = (hs(i + k * 11, sd) - 0.5) * w * 0.9; P.push([x, -w + j]); Q.push([x, w * 0.8 + j * 0.6]); }
  function path(m) { g.beginPath(); g.moveTo(P[0][0], P[0][1] * m); for (i = 1; i <= n; i++) g.lineTo(P[i][0], P[i][1] * m); for (i = n; i >= 0; i--) g.lineTo(Q[i][0], Q[i][1] * m); g.closePath(); }
  g.globalAlpha = a * 0.75; g.fillStyle = rim; path(1.3); g.fill(); g.globalAlpha = a; g.fillStyle = core; path(1); g.fill();
};
function frame(g, x, y, a, fn) { g.save(); g.translate(x, y); g.rotate(a); try { fn(); } finally { g.restore(); } }
U.frame = frame; U.lens = lens;

var facets = [
  [[[0,5,0,31,-5,16,6,-5,11],[2,5,0,-15,-9,10,-10,31,-5],[1,-29,3,5,0,0,6,-20,8],[3,-29,3,-15,-9,5,0]],[[0,5,3,31,-8,16,4,-6,10],[2,5,3,-15,-7,10,-10,31,-8],[0,-29,6,5,3,-1,6,-20,9],[2,-29,6,-15,-7,5,3]],[[0,5,4,31,-8,16,0,-6,6],[0,-29,8,5,4,-1,5,-20,8],[1,5,4,-15,-3,10,-7,31,-8],[1,-29,8,-15,-3,5,4]],[[3,-29,8,4,5,-1,2,-20,5],[3,4,5,31,-7,16,-4,-5,1],[0,-29,8,-15,2,4,5],[0,4,5,-15,2,10,-2,31,-7]],[[3,-29,5,5,4,0,-2,-20,0],[3,5,4,31,-4,16,-6,-5,-4],[3,-29,5,-15,6,5,4],[0,5,4,-15,6,10,3,31,-4]],[[2,-29,1,5,3,0,-4,-20,-4],[3,-29,1,-15,9,5,3],[2,5,3,31,1,16,-7,-5,-9],[3,5,3,-15,9,10,8,31,1]],[[3,-29,-3,-15,9,5,0],[1,-29,-3,5,0,0,-6,-20,-8],[3,5,0,-15,9,10,10,31,5],[1,5,0,31,5,16,-6,-5,-11]],[[2,-29,-6,-15,7,5,-3],[0,-29,-6,5,-3,-1,-6,-20,-9],[2,5,-3,-15,7,10,10,31,8],[0,5,-3,31,8,16,-4,-6,-10]],[[1,-29,-8,-15,3,5,-4],[1,5,-4,-15,3,10,7,31,8],[0,-29,-8,5,-4,-1,-5,-20,-8],[0,5,-4,31,8,16,0,-6,-6]],[[0,4,-5,-15,-2,10,2,31,7],[0,-29,-8,-15,-2,4,-5],[2,4,-5,31,7,16,4,-5,-1],[3,-29,-8,4,-5,-1,-2,-20,-5]],[[0,5,-4,-15,-6,10,-3,31,4],[3,-29,-5,-15,-6,5,-4],[2,5,-4,31,4,16,6,-5,4],[3,-29,-5,5,-4,0,2,-20,0]],[[3,5,-3,-15,-9,10,-8,31,-1],[1,5,-3,31,-1,16,7,-5,9],[3,-29,-1,-15,-9,5,-3],[2,-29,-1,5,-3,0,4,-20,4]]],
  [[[0,25,-7,16,-12,18,14],[0,-22,3,-13,20,18,14],[1,-22,3,18,14,16,-12],[3,-22,3,16,-12,-7,-18]],[[2,27,-6,-3,-18,-4,-15],[0,-23,2,-16,13,14,19],[0,27,-6,16,-3,14,19],[3,-23,2,-4,-15,-3,-18],[2,27,-6,-4,-15,16,-3],[1,-23,2,14,19,16,-3],[2,-23,2,16,-3,-4,-15]],[[0,29,-4,13,8,11,20],[0,-24,1,11,20,13,8],[2,29,-4,2,-22,-5,-8],[3,-24,1,-5,-8,2,-22],[2,29,-4,-5,-8,13,8],[1,-24,1,13,8,-5,-8]],[[3,-24,-1,-9,2,3,-19],[0,-24,-1,8,18,-9,2],[2,28,0,3,-19,-9,2],[1,28,0,-9,2,8,18]],[[3,-23,-3,-2,-11,-6,-19],[2,26,4,-6,-19,-2,-11],[3,-23,-3,-12,11,-2,-11],[1,26,4,-12,11,8,22],[1,26,4,-2,-11,-12,11]],[[2,24,7,20,-7,-8,-22],[3,-22,-3,-6,0,-8,-22],[0,24,7,-11,17,12,19],[2,-22,-3,-11,17,-6,0],[3,24,7,-8,-22,-6,0],[0,24,7,-6,0,-11,17]],[[0,25,7,-7,18,16,12],[1,-22,-3,-7,18,-7,10],[2,-22,-3,-7,10,-13,-20],[3,25,7,18,-14,-13,-20],[0,25,7,-7,10,-7,18],[3,25,7,-13,-20,-7,10]],[[1,-23,-2,-3,18,-16,-13],[2,27,6,14,-19,-16,-13],[2,27,6,-16,-13,-3,18]],[[0,-24,-1,2,22,-14,-2],[1,29,4,-14,-2,2,22],[3,-24,-1,-14,-2,11,-20],[1,29,4,11,-20,-14,-2]],[[0,28,0,-9,10,3,19],[3,-24,1,13,-14,8,-18],[0,-24,1,3,19,-9,10],[0,28,0,13,-14,-9,10],[3,-24,1,-9,10,13,-14]],[[3,-23,3,8,-22,-12,-11],[1,26,-4,8,-22,17,-4],[0,26,-4,17,-4,-6,19],[3,-23,3,17,-4,8,-22],[2,-23,3,-6,19,17,-4]],[[1,24,-7,12,-19,20,7],[3,-22,3,12,-19,-11,-17],[1,-22,3,-8,22,20,7],[2,-22,3,20,7,12,-19]]],
  [[[0,27,0,-3,0,-8,12],[2,27,0,-8,-12,-3,0],[1,-19,0,-8,12,-3,0],[3,-19,0,-3,0,-8,-12]],[[0,28,-3,-4,6,-9,11],[2,28,-3,-7,-9,-4,6],[0,-20,2,-9,11,-4,6],[2,-20,2,-4,6,-7,-9]],[[3,29,-6,-11,-8,-7,-4],[1,29,-6,-7,-4,-5,11],[3,-21,4,-7,-4,-11,-8],[1,-21,4,-5,11,-7,-4]],[[0,-21,5,-6,13,-8,2],[0,30,-7,-8,2,-6,13],[3,-21,5,-8,2,-11,-9],[3,30,-7,-11,-9,-8,2]],[[0,-21,4,-5,11,-9,8],[2,-21,4,-9,8,-11,-8],[0,29,-6,-9,8,-5,11],[2,29,-6,-11,-8,-9,8]],[[1,-20,2,-9,11,-12,-4],[3,28,-3,-7,-9,-12,-4],[1,28,-3,-12,-4,-9,11]],[[1,-19,0,-8,12,-13,0],[3,-19,0,-13,0,-8,-12],[0,27,0,-13,0,-8,12],[3,27,0,-8,-12,-13,0]],[[3,-20,-2,-12,4,-9,-11],[0,28,3,-12,4,-7,9],[3,28,3,-9,-11,-12,4]],[[3,-21,-4,-9,-8,-5,-11],[2,-21,-4,-11,8,-9,-8],[3,29,6,-5,-11,-9,-8],[1,29,6,-9,-8,-11,8]],[[0,30,7,-8,-2,-11,9],[1,-21,-5,-11,9,-8,-2],[2,30,7,-6,-13,-8,-2],[3,-21,-5,-8,-2,-6,-13]],[[0,29,6,-7,4,-11,8],[2,29,6,-5,-11,-7,4],[0,-21,-4,-11,8,-7,4],[3,-21,-4,-7,4,-5,-11]],[[2,28,3,-9,-11,-4,-6],[1,28,3,-4,-6,-7,9],[3,-20,-2,-4,-6,-9,-11],[2,-20,-2,-7,9,-4,-6]]],
  [[[0,25,0,9,0,5,9],[2,25,0,5,-9,9,0],[0,-23,0,5,9,9,0],[2,-23,0,9,0,5,-9]],[[0,26,-3,9,3,4,8],[1,26,-3,7,-9,9,3],[0,-25,3,4,8,9,3],[2,-25,3,9,3,7,-9]],[[3,30,-6,4,-7,8,-6],[1,30,-6,8,-6,8,5],[3,-28,5,8,-6,4,-7],[1,-28,5,8,5,8,-6]],[[0,-29,7,8,5,6,-1],[0,31,-7,6,-1,8,5],[3,-29,7,6,-1,5,-8],[3,31,-7,5,-8,6,-1]],[[0,-28,5,8,5,4,4],[3,-28,5,4,4,4,-7],[0,30,-6,4,4,8,5],[3,30,-6,4,-7,4,4]],[[3,-25,3,2,-4,7,-9],[2,-25,3,4,8,2,-4],[3,26,-3,7,-9,2,-4],[2,26,-3,2,-4,4,8]],[[1,-23,0,5,9,1,0],[3,-23,0,1,0,5,-9],[1,25,0,1,0,5,9],[3,25,0,5,-9,1,0]],[[0,-25,-3,7,9,2,4],[3,-25,-3,2,4,4,-8],[0,26,3,2,4,7,9],[2,26,3,4,-8,2,4]],[[3,-28,-5,4,-4,8,-5],[2,-28,-5,4,7,4,-4],[2,30,6,8,-5,4,-4],[1,30,6,4,-4,4,7]],[[0,-29,-7,5,8,6,1],[0,31,7,6,1,5,8],[2,31,7,8,-5,6,1],[3,-29,-7,6,1,8,-5]],[[0,30,6,8,6,4,7],[2,30,6,8,-5,8,6],[0,-28,-5,4,7,8,6],[2,-28,-5,8,6,8,-5]],[[2,26,3,4,-8,9,-3],[1,26,3,9,-3,7,9],[3,-25,-3,9,-3,4,-8],[1,-25,-3,7,9,9,-3]]]
];


U.facet = function (g, type, ink, x, y, r, angle, phase, alpha) {
  if (r <= 0 || alpha <= 0) return;
  var poses = facets[type], faces = poses[Math.floor((phase - Math.floor(phase)) * poses.length)], face, i, j;
  g.save(); g.globalAlpha = min(1, alpha); g.translate(x, y); g.rotate(angle); g.scale(r / 32, r / 32);
  for (i = 0; i < faces.length; i++) {
    face = faces[i]; g.fillStyle = ink[face[0]]; g.beginPath(); g.moveTo(face[1], face[2]);
    for (j = 3; j < face.length; j += 2) g.lineTo(face[j], face[j + 1]);
    g.fill();
  }
  g.restore();
};
var gold = ['#a45412', '#ff9c27', '#ffdb54', '#ffffce'], spray = ['#1260a1', '#16adda', '#8effff', '#f5ffff'],
    basalt = ['#3d2131', '#854734', '#df8044', '#ffcc65'], steel = ['#335381', '#849ccd', '#c1f5ff', '#ffffff'],
    ice = ['#2266ab', '#4ccde6', '#a4ffff', '#ffffff'], ash = ['#891842', '#e8432c', '#ff9e34', '#fff1a3'],
    dusk = ['#371360', '#853acc', '#e380ff', '#fff2fb'];

var spark = [3, gold, 57, 8, 60], rock = [1, basalt, 23, 49, 204], coal = [1, ash, 38, 34, 128], cut = [3, steel, 65, 3, 44];
var material = {
  quake: rock, charge: rock, fist: rock, dive: rock, slash: cut, thrust: cut,
  water: [2, spray, 22, 59, 216], arrow: [0, gold, 48, 21, 106],
  frost: [3, ice, 33, 24, 133], thunder: [3, ice, 43, 9, 80],
  dark: [1, dusk, 22, 5, -94], fire: [2, ash, 27, 18, -80], meteor: coal,
  holy: [0, gold, 18, 23, -40], chi: spark
};
U.contact = function (v, start, beat, tx, ty) {
  if (v.calmN || v.lite || v.fxK < 1 || start >= 72) return;
  var S = DS.SKILLS[beat.sk], m = material[S.fx] || spark, from = beat.from, big = S.wa && beat.last !== false;
  var angle = from ? Math.atan2(ty - from[1], tx - from[0]) : 0, n = big ? 2 : 1;
  for (var i = 0; i < n && start + i < v.parts.length; i++) {
    var p = v.parts[start + i]; if (!p.k) continue;
    var sign = ((beat.i || 0) + i) % 2 ? -1 : 1;
    var dir = angle + sign * (m === cut ? 0.78 : 0.46) + p.vx * 0.01;
    p.k = { facet: m[0], ink: m[1], spin: sign, r: big ? 5 : 3.6 };
    p.vx = cos(dir) * m[2]; p.vy = sin(dir) * m[2] * 0.65 - m[3]; p.g = m[4];
    p.life = m[3] > 30 ? 0.53 : big ? 0.42 : 0.32;
  }
};

U.gift = function (c, start) {
  if (c.lite || c.calm || start >= 72 || !DS.SKFX[c.id] || !DS.SKFX[c.id].own) return;
  if (c.isGift == null) c.isGift = !(c.S.eff || []).some(function (e) { return e.t === 'dmg'; });
  if (!c.isGift) return;
  var parts = c.V.parts, stop = min(start + (c.S.wa ? 3 : 2), parts.length);
  for (var i = start; i < stop; i++) {
    var p = parts[i]; if (!p.k) continue;
    p.k = { facet: c.S.fx === 'ward' ? 3 : 0, ink: ['#53608a', p.c, p.c, '#fffde4'], spin: i % 2 ? 1 : -1, r: c.S.wa ? 6 : 4 };
  }
};
U.drawContact = function (g, p) {
  var k = p.k, f = p.t / p.life, a = Math.atan2(p.vy, p.vx);
  if (k.facet === 1) a += k.spin * f * 4;
  if (k.facet === 2) a += PI;
  U.facet(g, k.facet, k.ink, p.x, p.y, k.r * (1 - f * f * 0.64), a, f * k.spin, 3 * (1 - f));
};

function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

U.follow = follow; U.u01 = u01; U.out = out;


U.combo = function (sid, o) {
  var S = DS.SKILLS[sid], d, rest, n, sum = 0; if (!S || S.beats || S.fall) return false;
  d = S.eff.filter(function (e) { return e.t === 'dmg'; }); if (d.length !== 1) return false;
  n = o.beats.length; rest = S.eff.filter(function (e) { return e !== d[0] && !(o.push && e.t === 'knock'); }).map(function (e) { var c = JSON.parse(JSON.stringify(e)); c.b = n - 1; return c; });
  o.w.forEach(function (v) { sum += v; });
  X.def(sid, { beats: o.beats, desc: o.desc || S.desc, eff: o.w.map(function (v, b) { var c = JSON.parse(JSON.stringify(d[0])); c.m = Math.round(d[0].m * v / sum * (o.k || 1) * 1000) / 1000; c.b = b; return c; })
    .concat((o.push || []).map(function (b) { var c = { t: 'knock', n: 1, b: b }; if (o.row) c.row = 1; return c; }), rest) });
  return true;
};


X.kind('uf_scar', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var n = 14, L = p.len * out(f * p.dur / p.grow), a = X.env(f, 0.01, 0.3), i, seg = [], q;
  for (i = 0; i <= n; i++) seg.push([L * i / n, (hs(i, p.sd) - 0.5) * (i && i < n ? 4.2 : 0), (0.7 + hs(i + 40, p.sd)) * p.w * sin(PI * (0.08 + 0.88 * i / n))]);
  frame(g, x, y, p.a, function () {
    function shape(m) { g.beginPath(); g.moveTo(seg[0][0], seg[0][1]); for (i = 1; i <= n; i++) g.lineTo(seg[i][0], seg[i][1] - seg[i][2] * m); for (i = n; i >= 0; i--) g.lineTo(seg[i][0], seg[i][1] + seg[i][2] * m); g.closePath(); g.fill(); }
    q = u01(1 - f * 1.8); if (q > 0) { g.globalAlpha = a * q * 0.55; g.fillStyle = p.c; shape(2.1); }
    g.globalAlpha = a * 0.85; g.fillStyle = '#0c0a12'; shape(1);
    if (q > 0) { g.globalAlpha = a * q; g.fillStyle = p.c2 || W; shape(0.28); }
  });
  g.globalAlpha = 1;
} });

X.kind('uf_slit', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), k = out(f * 2.6), w = p.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7);
  frame(g, t[0] + p.jx, t[1] + p.jy, p.a, function () { U.slit(g, p.len * (0.35 + 0.65 * k), max(0.4, w), p.core, f < 0.18 ? W : p.c, p.c, 1); }); g.globalAlpha = 1;
} });


var YO = { core: '#07060b', rim: '#7dffa8', pale: '#eafff0', deep: '#1c5a38', steel: '#c9d2e4', gold: '#ffd24a' };

X.kind('yoru_raise', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f * 2.4), a = X.env(f, 0.06, 0.12), h = (p.big ? 46 : 34) * up, sw = f > 0.86 ? (f - 0.86) / 0.14 : 0, i, q, r, an;
  if (!V.calmN) for (i = 0; i < 9; i++) { q = (f * 2.2 + i / 9) % 1; an = hs(i, p.sd) * PI * 2; r = (1 - q) * 34; g.globalAlpha = a * q * 0.9; g.fillStyle = i % 3 ? YO.rim : YO.pale; g.fillRect(x + cos(an) * r - 0.7, y - 20 + sin(an) * r * 0.8, 1.6, 1.6 + q * 3); }
  frame(g, x - p.s * 3, y - 6, p.s * sw * 1.5, function () {
    g.globalAlpha = a * 0.28; g.fillStyle = YO.rim; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-7, -h * 0.6, 3, -h - 8); g.quadraticCurveTo(9, -h * 0.5, 6, 0); g.fill();
    g.globalAlpha = a; g.fillStyle = YO.rim; g.beginPath(); g.moveTo(-3.1, 0); g.quadraticCurveTo(-4.3, -h * 0.6, 1.6, -h - 3); g.quadraticCurveTo(4.9, -h * 0.5, 3.1, 0); g.fill();
    g.fillStyle = YO.core; g.beginPath(); g.moveTo(-2.3, 0); g.quadraticCurveTo(-3.3, -h * 0.6, 1.4, -h - 0.5); g.quadraticCurveTo(3.8, -h * 0.5, 2.3, 0); g.fill();
    g.fillStyle = YO.gold; g.fillRect(-7, -1, 14, 2.4); g.fillStyle = '#8a6420'; g.fillRect(-7, 0.6, 14, 0.8); g.fillStyle = YO.core; g.fillRect(-1.3, 1.4, 2.6, 7); g.fillStyle = YO.gold; g.fillRect(-1.6, 8, 3.2, 1.6);
    q = u01((f - 0.45) / 0.35); if (q > 0 && q < 1) { g.globalAlpha = a * sin(PI * q); g.fillStyle = W; g.fillRect(-0.9, -h * q - 2, 1.8, 7); }
  });

  q = u01((f - 0.6) / 0.25); if (q > 0 && q < 1) { g.globalAlpha = sin(PI * q); g.fillStyle = YO.gold; r = 9 * sin(PI * q); g.fillRect(x + p.s * 2 - r, y - 9.5, r * 2, 1); g.fillRect(x + p.s * 2 - 0.5, y - 9 - r * 0.5, 1, r); }
  g.globalAlpha = 1;
} });

X.kind('yoru_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), el = f * p.dur, dx = t[0] - x, dy = t[1] - y, D = max(8, dx * cos(p.a) + dy * sin(p.a)), sd = -dx * sin(p.a) + dy * cos(p.a);
  var go = out(el / 0.12), L = D * go, a = f > 0.86 ? (1 - f) / 0.14 : 1, k = V.calmN ? 0 : Math.floor(el * 24), r = p.r, i, q, z;
  frame(g, x, y, p.a, function () {
    g.translate(0, sd * go);
    U.sweep(g, 6, L, 1.6, p.big ? 10 : 6.4, YO.core, YO.rim, a, k, p.sd);
    for (i = 0; i < (p.lean ? 3 : 6); i++) {      // 길게 끌리는 가는 칼바람
      z = (hs(i + k * 3, p.sd + 5) - 0.5) * r * 1.7; q = hs(i + k * 7, p.sd + 9); g.globalAlpha = a * (0.35 + q * 0.5); g.fillStyle = i % 3 === 0 ? YO.pale : i % 3 === 1 ? YO.rim : YO.core;
      g.fillRect(L * (0.1 + q * 0.5), z, L * (0.25 + hs(i + k, p.sd) * 0.35), i % 3 === 2 ? 1.8 : 0.8);
    }
    for (i = p.lean ? 1 : 3; i >= 0; i--) {      // 뒤따르는 초승달 (멀수록 흐리다)
      z = L - i * 8 + (V.calmN ? 0 : sin(el * 60 + i * 2) * 1.2) + 5; if (z < 6) continue;
      g.save(); g.translate(z, 0); g.scale(1, 1 - i * 0.07); U.moon(g, r * (1 - i * 0.08), p.big ? 8 : 6, YO.core, i ? YO.deep : YO.rim, i ? YO.core : YO.rim, a * (1 - i * 0.13)); g.restore();
    }
    g.globalAlpha = a * 0.9; g.fillStyle = W; for (i = -2; i <= 2; i++) g.fillRect(L + r * (0.36 - i * i * 0.09) + 3, i * r * 0.32 - 0.6, 2.4, 1.2);
  });
  g.globalAlpha = 1;
} });

X.kind('yoru_final', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, q;
  frame(g, x, y - 2, p.a, function () {
    if (f < 0.16) { g.globalAlpha = 1; g.fillStyle = W; lens(g, -L * 0.2, L * (0.15 + 0.85 * f / 0.16), 1.6); g.fill(); return; }
    q = u01((f - 0.16) / 0.2); var w = p.w * out(q) * (f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45), off = f < 0.5 ? 0 : (f - 0.5) * 9, a = f < 0.7 ? 1 : (1 - f) / 0.3;
    g.globalAlpha = a * 0.22; g.fillStyle = YO.rim; lens(g, -L * 0.24, L * 1.05, w * 4.2); g.fill();
    [-1, 1].forEach(function (s) {
      g.save(); g.beginPath(); g.rect(-L, s < 0 ? -80 : 0, L * 3, 80); g.clip(); g.translate(s * off, s * off * 0.5);
      g.globalAlpha = a; g.fillStyle = f < 0.26 ? W : YO.rim; lens(g, -L * 0.2, L, w * 1.5); g.fill(); g.fillStyle = YO.core; lens(g, -L * 0.17, L * 0.97, w); g.fill(); g.restore();
    });
    if (f < 0.5) { g.globalAlpha = 1 - f * 2; g.fillStyle = W; lens(g, -L * 0.1, L * 0.9, w * 0.16); g.fill(); }
  });
  g.globalAlpha = 1;
} });
X.sound && X.sound('yoruTick', function (tone, noise) { noise(0.07, 0.2, 2600, 0.9, 0, 'bandpass'); tone(520, 170, 0.06, 'sawtooth', 0.05); }, 1.4);
X.sound && X.sound('yoruCut', function (tone, noise) { noise(0.05, 0.26, 5200, 0.8, 0, 'highpass'); noise(0.42, 0.24, 420, 0.7, 0.03, 'lowpass'); tone(150, 42, 0.42, 'sawtooth', 0.12, 0.03); }, 1.6);
function yoru(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) X.def(sid, { beats: [0.5, 0.59, 0.68, 0.77, 0.86, 0.95, 1.04, 1.13, 1.6], eff: [0, 1, 2, 3, 4, 5, 6, 7].map(function (b) { return { t: 'dmg', m: U.m.xs, b: b }; }).concat([1, 3, 5, 7].map(function (b) { return { t: 'knock', n: 1, row: 1, b: b }; }), [{ t: 'dmg', m: U.m.xl, b: 8 }, { t: 'knock', n: 1, row: 1, b: 8 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 8 }, { t: 'gauge', v: -30, b: 8 }]),
    desc: '2칸 안의 적 하나를 검은 검기로 여덟 번 베며 밀고 나가고, 마지막 한 칼로 가른다. 모두 더해 430%. 뒤에 선 적까지 줄줄이 다섯 칸을 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 뒤의 빙산도 같이 갈라진다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  else X.def(sid, { beats: [0.32, 0.42, 0.52, 0.62, 0.9], eff: [0, 1, 2, 3].map(function (b) { return { t: 'dmg', m: U.m.s, b: b }; }).concat([{ t: 'knock', n: 1, row: 1, b: 1 }, { t: 'knock', n: 1, row: 1, b: 3 }, { t: 'dmg', m: U.m.l, b: 4 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 4 }]),
    desc: '2칸 안의 적 하나를 검은 검기로 네 번 베며 밀고 나가고, 큰 칼로 한 번 더 벤다. 모두 더해 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  var B = S.beats, last0 = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mihawk', own: 1,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      var s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang; c.o = [c.ux, c.uy]; c.t = null;
      c.dim(B[last0] + 0.5).castPose(YO.rim).pose('back', B[0] + 0.06, big ? 6 : 4).sfx('swoosh');
      c.fx('yoru_raise', { x: c.ux, y: c.uy, s: s, big: big, dur: B[0] + 0.04 });
      c.light(c.ux, c.uy - 1, 30, YO.rim, 0.5, B[0]);
      if (big) c.ring(c.ux, c.uy, 22, YO.rim, { inv: 1, dur: B[0] });
      if (big) c.at(B[7] + 0.13, function () { c.pose('back', B[8] - B[7] - 0.1, 7).sfx('swoosh').fx('yoru_raise', { x: c.v ? c.v.x : c.ux, y: c.v ? c.v.y : c.uy, s: s, big: 1, dur: B[8] - B[7] - 0.12 }); });      // 숨을 고르고 한 번 더 치켜든다
    },
    beat: function (c, i, last) {
      var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null, x = p ? p[0] : c.cx, y = p ? p[1] : c.cy, a = c.a0, f = i % 2 ? 1 : -1;
      if (i === 0) {
        if (!c.calm) c.lunge(cos(a), sin(a)).ghost(-cos(a) * 0.4, -sin(a) * 0.4, YO.rim, 0.35, 0.5);
        c.sfx('slash').shake(big ? 0.2 : 0.1).stop(0.03);
        c.fx('yoru_wave', { x: c.o[0], y: c.o[1], ox: 0, a: a, tid: id, lx: x, ly: y, r: big ? 24 : 17, big: big, lean: c.lite, dur: B[last0 - 1] - B[0] + 0.3 });
        c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.3 + sin(a) * 0.6, a: a, len: (big ? 8 : 5) * 16, w: big ? 2.6 : 1.8, c: YO.rim, c2: YO.pale, grow: B[last0] - B[0], dur: big ? 3.2 : 2.2 });
        if (big) c.streak(10, a, YO.rim, B[last0 - 1] - B[0] + 0.2, 0.24);
      }
      if (!last) {      // 투다다다닥
        c.sfx('yoruTick').light(x, y, 24, YO.rim, 0.5, 0.12); if (big && i) c.shake(0.12);
        c.fx('uf_slit', { x: x, y: y, tid: id, lx: x, ly: y, jx: c.rnd(3), jy: c.rnd(4) - 3, a: a + f * (0.75 + hs(i, 3) * 0.55), len: big ? 44 : 32, w: big ? 2.6 : 2, core: YO.core, c: YO.rim, dur: 0.2 });
        c.spray(x, y - 0.2, [YO.core, YO.rim, YO.pale, YO.deep], big ? 7 : 5, a, 0.7, { spd: 95, up: 14, life: 0.32, size: 2 });
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 5).lunge(cos(a), sin(a));
      c.fx('yoru_final', { x: c.o[0], y: c.o[1], a: a, len: big ? 200 : 110, w: big ? 7.5 : 5, dur: big ? 0.75 : 0.5 });
      if (big) c.fx('uf_slit', { x: x, y: y, tid: id, lx: x, ly: y, jx: 0, jy: -3, a: a + PI / 2, len: 58, w: 3.2, core: YO.core, c: YO.rim, dur: 0.3 });
      c.boom('yoruCut').shake(big ? 0.45 : 0.24).stop(big ? 0.09 : 0.05).light(x, y, 44, YO.pale, 0.8, 0.35);
      if (big) c.flash(YO.pale, 0.1).wash(YO.deep, 0.1, 0.9);
      c.fx('crack', { x: x, y: y + 0.3, r: big ? 26 : 16, n: 6, c: YO.rim, dur: 2 });
      c.spray(x, y - 0.2, [YO.core, YO.rim, YO.pale], big ? 16 : 8, a, 0.45, { spd: 150, up: 22, life: 0.5, size: 2 });
      if (big) [1.6, 3.2, 4.8, 6.4].forEach(function (d, k) { c.at(0.14 + k * 0.05, function () {      // 한 박자 늦게, 칼자국을 따라 땅이 솟는다
        var X1 = c.o[0] + cos(a) * d, Y1 = c.o[1] + sin(a) * d; c.burst(X1, Y1 + 0.2, ['#3b3448', '#6a6178', YO.rim], 5, { spd: 34, up: 62, life: 0.6, grav: 150, size: 2 }); if (k === 0) c.sfx('quakeHit').shake(0.2); }); });
    } });
}
U.m = { s: 0.66, l: 1.42, xs: 0.415, xl: 2.35 };      // 나눠 때리면 방어에 여러 번 깎인다: 한 번에 때리던 값과 같게 잰 몫 (tools/skdmg.js)
yoru('w_mihawk', false); yoru('w_mihawk_x', true);

U.HOLD = ''.split(' ');
if (DS.ULT_ALL) U.HOLD = [];      // 영상 찍기 (tools/ultfilm.js): 보류한 것도 본다
var held = function (sid) { var m = /^w_(.+?)(_x)?$/.exec(String(sid)); return !!m && U.HOLD.indexOf(m[1]) >= 0; }, reg1 = X.reg, def1 = X.def;
X.reg = function (sid) { return held(sid) ? undefined : reg1.apply(this, arguments); };
X.def = function (sid) { return held(sid) ? undefined : def1.apply(this, arguments); };
U.unhold = function () { X.reg = reg1; X.def = def1; delete U.unhold; };
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지 세 겹. fn(굵기)
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; c.t = null; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }


var SO = ['#eef4ff', '#ff5a62', '#8f7bff'], SK = '#14121c';
function fang(g, r, w) { g.beginPath(); g.moveTo(3, -w * 0.4); g.quadraticCurveTo(r * 0.55, -w * 2.1, r, r * 0.2); g.quadraticCurveTo(r * 0.5, w * 0.5, 3, w); g.closePath(); g.fill(); }

X.kind('soro_draw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, q, a = X.env(f, 0.05, 0.12), L = p.big ? 40 : 30;
  for (i = 0; i < 3; i++) { q = out((f - i * 0.18) * 4); if (q <= 0) continue; frame(g, x + p.s * 2, y - 6 + i * 2, p.s > 0 ? [-0.95, -0.12, 0.7][i] : PI + [0.95, 0.12, -0.7][i], function () { lay(g, a, SO[i], SO[i], SK, function (m) { lens(g, 2, 2 + L * q, 2.6 * m, -3); g.fill(); }); g.globalAlpha = a * (1 - u01((f - i * 0.18 - 0.2) * 5)); g.fillStyle = W; g.fillRect(L * q - 4, -3, 7, 1.4); }); }
  g.globalAlpha = 1;
} });

X.kind('soro_mill', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.16), d = p.len * X.ease(u01(f * 1.12)), rot = V.calmN ? f * 3 : el * 17, r = p.r * (0.7 + 0.3 * out(f * 4)), i, k;
  frame(g, x + cos(p.a) * d, y - 3 + sin(p.a) * d, 0, function () {
    g.globalAlpha = a * 0.22; g.fillStyle = SK; g.beginPath(); g.ellipse(0, 0, r * 1.02, r * 1.02, 0, 0, 7); g.fill();
    for (i = 0; i < 3; i++) for (k = p.lean ? 0 : 2; k >= 0; k--) { g.save(); g.rotate(rot + i * PI * 2 / 3 - k * 0.3); if (k) { g.globalAlpha = a * (0.34 - k * 0.1); g.fillStyle = SO[i]; fang(g, r * (1 - k * 0.05), r * 0.17); } else lay(g, a, SO[i], SO[i], SK, function (m) { fang(g, r * (0.86 + 0.14 * m), r * 0.17 * m); }); g.restore(); }
    g.globalAlpha = a; g.fillStyle = W; g.fillRect(-2, -2, 4, 4);
  }); g.globalAlpha = 1;
} });

X.kind('soro_tri', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, q, w, r = p.r;
  for (i = 0; i < 3; i++) { q = out((f - i * 0.07) * 7); if (q <= 0) continue; w = p.w * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55); frame(g, x, y - 4, i * PI * 2 / 3 + PI, function () { g.translate(0, r * 0.52 + (f > 0.4 ? (f - 0.4) * 16 : 0)); lay(g, 1, SO[i], f < 0.14 ? W : SO[i], SK, function (m) { lens(g, -r * 1.45, r * (-1.45 + 2.9 * q), w * m); g.fill(); }); }); }
  if (f < 0.4) { g.globalAlpha = 0.5 * (1 - f / 0.4); g.fillStyle = W; poly(g, [x, y - 4 - r, x + r * 0.87, y - 4 + r * 0.5, x - r * 0.87, y - 4 + r * 0.5]); }
  g.globalAlpha = 1;
} });

X.kind('soro_three', { L: 1, draw: function (g, p, f, time, V, x, y) {
  frame(g, x, y - 2, p.a, function () { for (var i = 0; i < 3; i++) { var q = (f - i * 0.07) / 0.1, w = p.w * (f < 0.42 ? 1 : 1 - (f - 0.42) / 0.58), j = [-1, 0, 1][i]; if (q <= 0) continue; g.save(); g.translate(0, j * 17); g.rotate(j * 0.09); lay(g, 1, SO[i], q < 1.6 ? W : SO[i], SK, function (m) { lens(g, -34, -34 + (p.len + 60) * out(q), w * m, j * 7); g.fill(); }); g.restore(); } });
  g.globalAlpha = 1;
} });
X.sound && X.sound('soroCut', function (tone, noise) { [0, 0.06, 0.12].forEach(function (d, i) { noise(0.06, 0.2, 4200 + i * 900, 0.9, d, 'highpass'); tone(700 - i * 120, 220, 0.1, 'triangle', 0.07, d); }); noise(0.3, 0.2, 500, 0.7, 0.14, 'lowpass'); }, 1.5);
function soro(sid, big) {
  var B = big ? [0.55, 0.69, 0.83, 0.97, 1.11, 1.62] : [0.4, 0.54, 0.68, 1.02], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 4.2], k: 1.265, push: [5], desc: '세 칼을 풍차처럼 돌리며 직선 4칸을 다섯 번 베고, 나란한 세 칼로 가르며 달린다. 모두 더해 340%. 방어를 10초 동안 25% 낮추고 한 칸 밀어낸다. 이번에는 길을 맞게 들었다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: B, w: [1, 1, 1, 3], k: 1.195, desc: '칼 세 자루로 직선 4칸을 세 번 베고, 세모로 엇갈려 가르며 달린다. 모두 더해 270%. 방어를 8초 동안 20% 낮춘다. 입에 문 칼이 제일 아프다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'soro', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(SO[1]).pose('sink', B[0], big ? 4 : 3).sfx('swoosh');
      c.fx('soro_draw', { x: c.ux, y: c.uy, s: c.s, big: big, dur: B[0] + 0.05 });
      [0.06, 0.16, 0.26].forEach(function (t, i) { c.at(t, function () { c.sfx('guard').light(c.ux, c.uy - 0.4, 18, SO[i], 0.5, 0.15); }); });
      if (big) c.at(B[4] + 0.14, function () { c.pose('back', 0.32, 7).sfx('swoosh').fx('soro_draw', { x: c.o[0], y: c.o[1], s: c.s, big: 1, dur: 0.36 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.5), e = on(c, 4.4);
      if (!i) {
        c.sfx('whirl').shake(0.12).fx('soro_mill', { x: c.o[0], y: c.o[1], a: a, len: (big ? 4.4 : 3.6) * 16, r: big ? 36 : 25, lean: c.lite, dur: B[last0 - 1] - B[0] + 0.3 });
        if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a) * 0.5, sin(a) * 0.5, SO[2], 0.35, 0.4);
      }
      if (!last) {
        var q = on(c, 1 + i * (big ? 0.8 : 1.1)); c.sfx('slash').light(q[0], q[1], 26, SO[i % 3], 0.45, 0.12); if (big) c.shake(0.14);
        c.hits(function (x, y, k) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[k], lx: x, ly: y, jx: 0, jy: -2, a: a + 0.6 + i * PI / 3, len: 24, w: 1.8, core: SK, c: SO[i % 3], dur: 0.18 }); }, big ? 2 : 3);
        c.spray(q[0], q[1], [W, SO[i % 3], '#8a7a58'], big ? 7 : 5, a + PI, 1.4, { spd: 70, up: 30, life: 0.35, size: 2 });
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 6).lunge(cos(a), sin(a));
      if (big) c.fx('soro_three', { x: c.o[0], y: c.o[1], a: a, len: 100, w: 8, dur: 0.8 }), c.flash(W, 0.08).wash('#3a1830', 0.1, 0.9);
      else c.fx('soro_tri', { x: m[0], y: m[1], r: 24, w: 4.4, dur: 0.62 });
      c.boom('soroCut').shake(big ? 0.45 : 0.26).stop(big ? 0.09 : 0.06).light(m[0], m[1], 44, W, 0.7, 0.3);
      (big ? [-1, 0, 1] : [0]).forEach(function (j, k) { var s = on(c, 0.8, j * 0.95); c.fx('uf_scar', { x: s[0], y: s[1] + 0.3, a: a + j * 0.09, len: (big ? 6 : 4) * 16, w: big ? 2 : 1.7, c: SO[k], c2: W, grow: 0.2, dur: big ? 2.8 : 2 }); });
      c.spray(e[0], e[1], SO.concat(SK), big ? 18 : 10, a, 0.7, { spd: 140, up: 30, life: 0.5, size: 2 });
    } });
}
soro('w_soro', false); soro('w_soro_x', true);


var SH = { red: '#e8283c', deep: '#5c0a18', gold: '#ffc85a', core: '#1a060c', pale: '#ffd9d2' };
function wing(g, a, span, k) {      // 깃 여섯 장의 날개 한 짝 (위로 펼친다). k = 펼친 만큼
  for (var i = 0; i < 6; i++) { var L = span * (1 - i * 0.12), an = -1.15 + i * 0.3 * k; g.save(); g.rotate(an); lay(g, a * (1 - i * 0.05), SH.red, i % 2 ? SH.red : SH.gold, SH.deep, function (m) { g.beginPath(); g.moveTo(0, -1.5 * m); g.quadraticCurveTo(L * 0.7, -5.5 * m, L * (0.9 + 0.1 * m), 1.5); g.quadraticCurveTo(L * 0.5, 4.5 * m, 0, 2 * m); g.closePath(); g.fill(); }); g.restore(); }
}

X.kind('shanks_wings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.1, 0.18), k = out(f * 2.6), b = V.calmN ? 0 : sin(f * 9) * 0.05;
  [1, -1].forEach(function (s) { g.save(); g.translate(x + s * 3, y - 5); g.scale(s, 1); g.rotate(b - 0.5 * (1 - k)); wing(g, a, p.r * (0.5 + 0.5 * k), k); g.restore(); }); g.globalAlpha = 1;
} });

X.kind('shanks_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), d = p.len * X.ease(u01(f * 1.25)), h = 34 * (1 - u01(f * 2.2));
  frame(g, x + cos(p.a) * d, y - 5 - h + sin(p.a) * d, p.a, function () {
    U.sweep(g, -min(d, 54), -4, 1, 8, SH.deep, SH.red, a * 0.8, V.calmN ? 0 : Math.floor(f * 12), p.sd);
    [1, -1].forEach(function (s) { g.save(); g.scale(1, s); g.rotate(-1.75 + 0.2 * sin(f * 8)); wing(g, a, p.r, 0.7); g.restore(); });
    lay(g, a, SH.red, SH.red, SH.core, function (m) { poly(g, [22 * m + 4, 1, 6, -7 * m, -14, -3 * m, -14, 3 * m, 6, 7 * m]); });
    g.fillStyle = SH.gold; poly(g, [29, 2, 15, -4, 17, 4]); g.fillStyle = W; g.fillRect(9, -4, 3, 1.6);
  }); g.globalAlpha = 1;
} });

X.kind('shanks_haki', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.3), el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 11), n = p.lean ? 6 : 10, i, j, q, r, an, L, P, pass;
  for (i = 0; i < 3; i++) { q = (el * 1.25 + i / 3) % 1; r = p.r * (0.2 + q * 1.05); g.globalAlpha = a * (1 - q) * 0.6; g.fillStyle = i % 2 ? SH.deep : SH.core; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.62, 0, 0, 7); g.ellipse(x, y + 2, r * 0.78, r * 0.48, 0, 0, 7, true); g.fill(); }
  g.lineJoin = 'miter';
  for (pass = 0; pass < 2; pass++) { g.beginPath();
    for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(i, p.sd) * 0.4; L = p.r * out(f * 5) * (0.72 + hs(i + k * 13, p.sd) * 0.4); P = 0;
      g.moveTo(x + cos(an) * 9, y - 3 + sin(an) * 7);
      for (j = 1; j < 9; j++) { P = (hs(i * 9 + j + k * 31, p.sd) - 0.5) * 0.62 * (1.2 - j / 9); q = L * (j - (j % 3 === 2 ? 0.7 : 0)) / 8; g.lineTo(x + cos(an + P) * q, y - 3 + sin(an + P) * q * 0.72); }
    }
    g.globalAlpha = a; g.strokeStyle = pass ? SH.core : SH.red; g.lineWidth = pass ? 1.3 : 3.2; g.stroke(); }
  g.globalAlpha = 1;
} });

X.kind('shanks_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 4.5), h = p.r, a = f < 0.5 ? 1 : (1 - f) / 0.5, t0 = -PI * 0.7, sw = 0.12 + PI * 1.02 * q, j;
  g.save(); g.translate(x - p.s * h * 0.55, y); g.scale(p.s, 1);
  lay(g, a, SH.red, f < 0.15 ? W : SH.red, SH.core, function (m) { g.beginPath(); for (j = 0; j <= 14; j++) g.lineTo(cos(t0 + sw * j / 14) * h, -4 + sin(t0 + sw * j / 14) * h); for (j = 14; j >= 0; j--) { var R = h * (1 - 0.34 * m * sin(PI * Math.pow(j / 14, 1.5))); g.lineTo(cos(t0 + sw * j / 14) * R, -4 + sin(t0 + sw * j / 14) * R); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
X.kind('shanks_line', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번쩍, 그리고 한참 뒤에야 벌어지는 붉은 한 줄
  frame(g, x, y - 3, p.a, function () { var L = p.len, w = f < 0.22 ? 1.1 : p.w * out((f - 0.22) * 6) * (f < 0.5 ? 1 : 1 - (f - 0.5) * 2); lay(g, 1, SH.red, f < 0.26 ? W : SH.red, f < 0.26 ? W : SH.core, function (m) { lens(g, -L * 0.5, -L * 0.5 + L * out(f * 9), w * m); g.fill(); }); });
  g.globalAlpha = 1;
} });

X.kind('shanks_gather', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f * 1.6 - 0.15)), a = X.env(f, 0.08, 0.06), i, L = p.r * (0.75 + 0.25 * q);
  for (i = 0; i < 5; i++) { var o = (i - 2) * (1 - q), w = 7 - 3 * q; if (q >= 1 && i !== 2) continue; g.save(); g.translate(x, y - 4); g.rotate(p.a + o * 0.66); lay(g, a * (i === 2 ? 1 : 0.9 - 0.4 * q), SH.red, q >= 1 ? SH.pale : SH.red, SH.core, function (m) { var b = o * 13; g.beginPath(); g.moveTo(-8 * q, 0); g.quadraticCurveTo(L * 0.6, b - w * m, L, b * 0.4); g.quadraticCurveTo(L * 0.6, b + w * m * 0.7, -8 * q, 0); g.closePath(); g.fill(); }); g.restore(); }
  g.globalAlpha = 1;
} });
X.sound && X.sound('shanksHaki', function (tone, noise) { tone(58, 34, 0.5, 'sine', 0.24); noise(0.35, 0.16, 160, 0.8, 0, 'lowpass'); tone(1400, 300, 0.05, 'sawtooth', 0.03, 0.04); }, 1.5);
function shanks(sid, big) {
  var B = big ? [0.62, 0.78, 0.94, 1.1, 1.72] : [0.5, 0.68, 1.06], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4.6], k: 1.23, desc: '눈빛만으로 바다가 조용해진다. 직선 5칸을 기세로 네 번 짓누르고, 달려들어 한 칼로 벤다. 모두 더해 310%, 게이지를 50 깎는다. 둘레 3칸 아군의 공격 +30% (14초). 약점: 보스나 강한 적 앞에서 세고, 시시한 상대에게는 약하다.' }
    : { beats: B, w: [1, 1, 2.6], k: 1.14, desc: '한 팔로 칼을 들고 그리폰처럼 직선 4칸을 두 번 덮친 뒤 내려친다. 모두 더해 250%, 게이지를 40 깎는다. 다 달린 뒤 둘레 2칸 아군의 공격 +20% (12초). 약점: 보스나 강한 적 앞에서 세고, 시시한 상대에게는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shanks', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(SH.red).pose('rise', B[0], big ? 5 : 4).sfx(big ? 'dark' : 'leap');
      if (!big) c.fx('shanks_wings', { x: c.ux, y: c.uy, r: 38, dur: B[0] + 0.12 });
      else { c.light(c.ux, c.uy - 0.5, 40, SH.red, 0.5, B[0]).ring(c.ux, c.uy, 40, SH.red, { inv: 1, dur: B[0] }); c.at(0.38, function () { c.fx('star', { x: c.ux + c.s * 0.2, y: c.uy - 0.55, s: 9, c: SH.pale, dur: 0.24 }); c.sfx('guard'); }); c.at(1.24, function () { c.fx('shanks_gather', { x: c.o[0], y: c.o[1], a: -PI / 2 - c.s * 0.3, r: 66, dur: 0.52 }); c.pose('back', 0.44, 8).sfx('swoosh'); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, big ? 2.6 : 2.2), e = on(c, big ? 4.6 : 3.6);
      if (!i) {
        if (big) { c.fx('shanks_haki', { x: c.o[0], y: c.o[1], r: 92, lean: c.lite, dur: 0.86 }); c.wash(SH.deep, 0.1, 0.9); }
        else { c.fx('shanks_dive', { x: c.o[0], y: c.o[1], a: a, len: 62, r: 34, dur: 0.44 }); c.sfx('swoosh'); if (!c.calm) c.lunge(cos(a), sin(a)); }
      }
      if (!last) {
        if (big) c.sfx('shanksHaki').shake(0.24); else c.sfx('slash').shake(0.14);
        c.hits(function (x, y) { c.burst(x, y - 0.2, [SH.red, SH.core, SH.gold], big ? 3 : 4, { spd: 55, up: 34, life: 0.4, size: 2 }); if (big) c.fx('stain', { x: x, y: y + 0.3, r: 9, c: SH.deep, c2: SH.red, dur: 0.5 }); }, big && i ? 1 : 3);
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 7).lunge(cos(a), sin(a)).ghost(cos(a), sin(a), SH.red, 0.4, 0.5);
      if (big) { c.fx('shanks_line', { x: m[0], y: m[1], a: a - c.s * 0.16, len: 190, w: 9, dur: 0.95 }); c.flash(SH.pale, 0.1).streak(8, a, SH.red, 0.4, 0.25); }
      else c.fx('shanks_fall', { x: e[0], y: e[1], s: c.s, r: 44, dur: 0.5 });
      c.boom(big ? 'yoruCut' : 'quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).light(big ? m[0] : e[0], big ? m[1] : e[1], 44, SH.gold, 0.7, 0.3);
      c.fx('crack', { x: e[0], y: e[1] + 0.3, r: big ? 26 : 22, n: 7, c: SH.red, dur: 2 });
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a - (big ? c.s * 0.16 : 0), len: (big ? 7 : 4) * 16, w: 2.2, c: SH.red, c2: SH.gold, grow: 0.15, dur: 2.4 });
      c.spray(e[0], e[1], [SH.red, SH.gold, SH.core], big ? 16 : 12, a, 0.9, { spd: 130, up: 46, life: 0.55, size: 2 });
      c.at(0.3, function () { c.ring(c.v ? c.v.x : c.ux, c.v ? c.v.y : c.uy, big ? 52 : 36, SH.gold, { dur: 0.5, rise: 6 }).sfx('buff'); });
    } });
}
shanks('w_shanks', false); shanks('w_shanks_x', true);


var IC = [{ core: '#f4fbff', rim: '#4aa8ff', glow: '#1c5cc8', pale: '#cfeaff' }, { core: '#0c070d', rim: '#ff2f44', glow: '#7a0818', pale: '#ffc2c8' }];
function flameBack(g, r, w, k, sd) {      // 앞은 매끈한 초승달, 뒤는 타오르는 혀
  var i, n = 6, y, b, z; g.beginPath(); g.moveTo(-w * 0.9, -r); g.quadraticCurveTo(w * 1.9, 0, -w * 0.9, r);
  for (i = n; i > 0; i--) { y = -r + 2 * r * (i - 0.5) / n; b = 1 - Math.pow(y / r, 2); z = -w * (0.7 + b * (0.5 + 2.6 * hs(i + k * 17, sd))); g.quadraticCurveTo(z * 0.35, y + r / n * 0.4, z, y * 0.72); g.quadraticCurveTo(z * 0.3, y * 0.9, i > 1 ? -w * (0.55 - b * 0.55) : -w * 0.9, y - r / n); }
  g.closePath(); g.fill();
}

X.kind('ichigo_aura', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[p.b], a = X.env(f, 0.12, 0.15), k = V.calmN ? 0 : Math.floor(f * p.dur * 18), up = out(f * 2), H = p.h * up;
  function tongue(m) { g.beginPath(); g.moveTo(-8 * m, 3); for (var i = 0; i < 9; i++) { var e = sin(PI * (0.1 + i * 0.1)), z = (-15 + i * 3.75) * m; g.quadraticCurveTo(z - 1, -H * e * 0.2, z * (i % 2 ? 1 : 0.8), -H * e * (i % 2 ? 0.75 + 0.35 * hs(i + k * 9, p.sd) : 0.42) * m); } g.quadraticCurveTo(15 * m, -4, 8 * m, 3); g.quadraticCurveTo(0, 9 * m, -8 * m, 3); g.closePath(); g.fill(); }
  g.save(); g.translate(x, y); g.globalAlpha = a * 0.3; g.fillStyle = C.glow; tongue(1.35); g.globalAlpha = a * 0.62; g.fillStyle = C.rim; tongue(1); g.globalAlpha = a * 0.42; g.fillStyle = C.core; tongue(0.55);
  if (!p.no) { g.rotate(p.s * (0.15 + (f > 0.88 ? (f - 0.88) * 13 : 0))); g.globalAlpha = a; g.fillStyle = C.rim; g.fillRect(-3, -14 - 30 * up, 6, 30 * up); g.fillStyle = p.b ? '#15101a' : '#dfe8f2'; poly(g, [-2.2, -14, -2.2, -14 - 28 * up, 2.4, -18 - 32 * up, 2.4, -14]); }
  g.restore(); g.globalAlpha = 1;
} });

X.kind('ichigo_fang', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[p.b], el = f * p.dur, a = X.env(f, 0.05, 0.16), d = 8 + p.len * u01(f * 1.1), k = V.calmN ? 0 : Math.floor(el * 20), r = p.r * (0.55 + 0.45 * out(f * 5)), i;
  frame(g, x + cos(p.a) * d, y - 6 + sin(p.a) * d, p.a, function () {
    for (i = p.lean ? 0 : 2; i > 0; i--) { g.save(); g.translate(-i * 15, 0); g.globalAlpha = a * (0.4 - i * 0.12); g.fillStyle = C.glow; flameBack(g, r * (1 - i * 0.12), p.w, k + i, p.sd); g.restore(); }
    g.globalAlpha = a * 0.28; g.fillStyle = C.rim; flameBack(g, r * 1.14, p.w * 1.35, k, p.sd); g.globalAlpha = a; g.fillStyle = C.rim; flameBack(g, r, p.w, k, p.sd); g.save(); g.translate(-1.5, 0); g.fillStyle = C.core; flameBack(g, r * 0.88, p.w * 0.68, k, p.sd); g.restore();
  }); g.globalAlpha = 1;
} });

X.kind('ichigo_jaw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[1], q = f < 0.2 ? f / 0.2 : 1, gap = 46 * (1 - q * q) - 3, a = f < 0.5 ? X.env(f, 0.06, 0.01) : (1 - f) * 2, L = p.len, n = 5, i;
  frame(g, x, y - 4, p.a, function () {
    [-1, 1].forEach(function (s) { g.save(); g.scale(1, s); g.translate(s > 0 ? L / n / 2 : 0, gap + (f > 0.5 ? (f - 0.5) * 20 : 0));
      lay(g, a, C.glow, f > 0.18 && f < 0.27 ? W : C.rim, C.core, function (m) { g.beginPath(); g.moveTo(-L / 2, 24); for (i = 0; i < n; i++) { var X0 = -L / 2 + L * i / n, w = L / n, h = (i % 2 ? 6 : -8) + (1 - m) * 16; g.lineTo(X0 + w * 0.1, 20 + (1 - m) * 6); g.quadraticCurveTo(X0 + w * 0.32, 8, X0 + w * 0.62, h - 6); g.quadraticCurveTo(X0 + w * 0.72, 10, X0 + w * 0.9, 20 + (1 - m) * 6); } g.lineTo(L / 2, 24); g.quadraticCurveTo(0, 38 - (1 - m) * 20, -L / 2, 24); g.closePath(); g.fill(); });
      g.restore(); });
  }); g.globalAlpha = 1;
} });
X.sound && X.sound('ichigoRoar', function (tone, noise) { noise(0.4, 0.26, 700, 0.6, 0, 'lowpass'); tone(210, 60, 0.4, 'sawtooth', 0.1); noise(0.12, 0.16, 3600, 0.8, 0, 'highpass'); }, 1.5);
function ichigo(sid, big) {
  var B = big ? [0.6, 0.76, 0.92, 1.08, 1.66] : [0.5, 0.66, 0.82, 1.0], last0 = B.length - 1, C = IC[big ? 1 : 0];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.25, desc: '검은 초승달이 직선 5칸을 네 번 긁고 지나간 뒤, 송곳니처럼 맞물린다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.2], k: 1.24, desc: '칼끝에서 초승달 꼴 칼바람을 날려 직선 5칸을 네 번 벤다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'ichigo', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(C.rim).pose('back', B[0], big ? 6 : 5).sfx('charge');
      c.fx('ichigo_aura', { x: c.ux, y: c.uy, s: c.s, b: big ? 1 : 0, h: big ? 62 : 44, dur: B[0] + 0.05 });
      c.light(c.ux, c.uy - 0.6, 38, C.rim, 0.5, B[0]);
      if (big) c.at(1.24, function () { c.pose('hop', 0.42, 8).sfx('swoosh').fx('ichigo_aura', { x: c.o[0], y: c.o[1], s: c.s, b: 1, h: 46, dur: 0.42 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 3), e = on(c, 5), q = on(c, 1 + i * 1.25);
      if (!i) {
        c.fx('ichigo_fang', { x: c.o[0], y: c.o[1], a: a, b: big ? 1 : 0, len: 86, r: big ? 48 : 36, w: big ? 17 : 13, lean: c.lite, dur: (big ? B[3] : B[3]) - B[0] + 0.16 });
        c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: 84, w: big ? 2.8 : 2, c: C.rim, c2: C.pale, grow: B[3] - B[0], dur: 2.6 });
        c.sfx('ichigoRoar'); if (!c.calm) c.lunge(cos(a), sin(a));
      }
      if (!last) { c.sfx('slash').shake(big ? 0.18 : 0.12).light(q[0], q[1], 32, C.rim, 0.5, 0.14).burst(q[0], q[1] + 0.2, ['#5a4a3a', C.rim, C.pale], big ? 8 : 6, { spd: 46, up: 70, life: 0.5, grav: 150, size: 2 }); return; }
      if (big) { c.fx('ichigo_jaw', { x: m[0], y: m[1], a: a, len: 96, dur: 0.72 }); c.at(0.17, function () { c.boom('ichigoRoar').flash(C.pale, 0.1).shake(0.45).wash(C.glow, 0.1, 0.8).light(m[0], m[1], 44, C.rim, 0.8, 0.35).fx('crack', { x: m[0], y: m[1] + 0.3, r: 30, n: 8, c: C.rim, dur: 2 }); c.spray(m[0], m[1], [C.core, C.rim, C.pale], 18, -PI / 2, 2.6, { spd: 130, up: 40, life: 0.55, size: 2 }); }); c.stop(0.09); }
      else { c.boom('ichigoRoar').shake(0.3).stop(0.06).light(e[0], e[1], 36, C.pale, 0.7, 0.3).fx('ichigo_aura', { x: e[0], y: e[1], s: c.s, b: 0, no: 1, h: 72, dur: 0.5 }); c.spray(e[0], e[1], [W, C.rim, C.pale], 12, a, 1, { spd: 120, up: 46, life: 0.5, size: 2 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 54 : 38, C.pale, { dur: 0.5, rise: 5 }).sfx('shield'); });
    } });
}
ichigo('w_ichigo', false); ichigo('w_ichigo_x', true);


var SA = { rim: '#58b8ff', pale: '#e9f8ff', core: '#ffffff', deep: '#1b2c74', night: '#1a1c34', red: '#ff3a48' };
function jag(g, x0, y0, x1, y1, w0, w1, n, amp, k, sd) {      // 굵기가 있는 번개 한 줄기
  var i, q, j, nx = y0 - y1, ny = x1 - x0, l = Math.sqrt(nx * nx + ny * ny) || 1, P = []; nx /= l; ny /= l;
  for (i = 0; i <= n; i++) { q = i / n; j = i && i < n ? (hs(i + k * 19, sd) - 0.5) * 2 * amp : 0; P.push([x0 + (x1 - x0) * q + nx * j, y0 + (y1 - y0) * q + ny * j, w0 + (w1 - w0) * q]); }
  g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(P[i][0] + nx * P[i][2], P[i][1] + ny * P[i][2]); for (i = n; i >= 0; i--) g.lineTo(P[i][0] - nx * P[i][2], P[i][1] - ny * P[i][2]); g.closePath(); g.fill();
}
function volt(g, a, x0, y0, x1, y1, w0, w1, n, amp, k, sd) { lay(g, a, SA.rim, SA.rim, SA.core, function (m) { jag(g, x0, y0, x1, y1, w0 * m, w1 * m, n, amp, k, sd); }); }

X.kind('sasuke_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 22), a = X.env(f, 0.02, 0.4), dx = t[0] - x, dy = t[1] - y + 3, D = Math.sqrt(dx * dx + dy * dy), an = Math.atan2(dy, dx), go = out((el - p.w) * 9), i, q, r;
  frame(g, x, y - 3, an, function () {
    if (go <= 0) go = 0;
    var L = 9 + (D + 26) * go;
    if (go) { g.globalAlpha = a * 0.3; g.fillStyle = SA.deep; lens(g, 0, L + 10, 15); g.fill(); volt(g, a, 6, 0, L, 0, 3, go < 1 ? 8 : 1, 8, 5, k, p.sd); volt(g, a * 0.8, 6, 0, L * 0.92, 0, 1.4, 0.4, 9, 11, k + 5, p.sd); }
    q = go ? D + 2 : 9; r = go ? 17 : 13 * out(el * 9);
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var b = i * PI / 4 + hs(i + k * 7, p.sd) * 0.7, l = r * (0.7 + hs(i + k * 3, p.sd + 4) * 0.9); volt(g, a, q + cos(b) * 3, sin(b) * 3, q + cos(b) * l, sin(b) * l, 1.5, 0.3, 4, 3, k + i, p.sd + i); }
    g.globalAlpha = a; g.fillStyle = SA.rim; g.beginPath(); g.arc(q, 0, 6.5, 0, 7); g.fill(); g.fillStyle = W; g.beginPath(); g.arc(q, 0, 4, 0, 7); g.fill();
  }); g.globalAlpha = 1;
} });

X.kind('sasuke_cut', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), k = V.calmN ? 0 : Math.floor(f * p.dur * 20), L = p.len, w = f < 0.35 ? 1 : 1 - (f - 0.35) / 0.65;
  frame(g, t[0], t[1] - 2, p.a, function () { lay(g, 1, SA.rim, f < 0.12 ? W : SA.pale, SA.deep, function (m) { lens(g, -L / 2, -L / 2 + L * out(f * 8), p.w * w * m, -4); g.fill(); }); if (f > 0.08) volt(g, w, -L * 0.5, -3, L * 0.5, -3, 1.2, 1.2, 11, 6, k, p.sd); });
  g.globalAlpha = 1;
} });

X.kind('sasuke_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.3), i, q, k = V.calmN ? 0 : Math.floor(f * p.dur * 9);
  [[SA.night, 1.18, 0.85], [k % 3 === 1 ? '#4c5a9c' : '#343a62', 1, 0.95], ['#23264a', 0.7, 1]].forEach(function (L, z) { g.globalAlpha = a * L[2]; g.fillStyle = L[0]; g.beginPath(); for (i = 0; i < 9; i++) { q = (i - 4) * 14; var d = (1 - out(f * 5)) * (i - 4) * 16; g.moveTo(x + q + d + 20, y - 46); g.ellipse(x + q + d + sin(f * 3 + i) * 2, y - 46 - (4 - Math.abs(i - 4)) * 2.4 + z * 2, 17 * L[1] * (0.8 + hs(i, 3) * 0.5), 9 * L[1], 0, 0, 7); } g.fill(); });
  g.globalAlpha = 1;
} });
var BEAST = [[-12, -13, 4, -17, 15, -14, 33, -7, 34, -3, 27, -4, 25, 4, 21, -3, 15, -2, 12, 3, 9, -1, -4, 0], [-6, 1, 8, 5, 11, 1, 15, 6, 21, 7, 23, 2, 26, 8, 30, 9, 27, 14, 10, 16, -12, 12], [-8, -14, -40, -30, -18, -13, -46, -12, -20, -3, -44, 6, -18, 6, -34, 20, -8, 13]];

X.kind('sasuke_beast', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = u01(el / 0.13), hy = -66 + 58 * q * q, a = f < 0.55 ? 1 : (1 - f) / 0.45, k = V.calmN ? 0 : Math.floor(el * 20), i, S = p.s * (1 + (f > 0.55 ? (f - 0.55) * 0.8 : 0));
  g.save(); g.translate(t[0], t[1] + 4);
  var hx = p.dx * -hy / 60; volt(g, a, p.dx * 2.6, -84, hx + p.dx, hy - 26, 2.4, 5.5, 6, 11, k, p.sd); volt(g, a * 0.7, p.dx * 1.3, -80, hx, hy - 6, 1.6, 0.8, 7, 13, k + 3, p.sd);
  g.save(); g.translate(hx + p.dx * 0.5, hy - 15 * S); g.rotate(PI / 2 + p.tilt); g.scale(S, S * p.flip);
  function jaw(fn) { g.save(); g.translate(-6, 6); g.rotate(q < 1 ? 0.5 : 0.24); fn(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = SA.deep; g.save(); g.scale(1.1, 1.14); poly(g, BEAST[2]); poly(g, BEAST[0]); jaw(function () { poly(g, BEAST[1]); }); g.restore(); poly(g, [-8, -4, 26, -4, 22, 14, -8, 14]);
  g.fillStyle = SA.rim; poly(g, BEAST[2]); poly(g, BEAST[0]); jaw(function () { poly(g, BEAST[1]); });
  g.fillStyle = SA.pale; g.save(); g.translate(3, -1); g.scale(0.8, 0.7); poly(g, BEAST[0]); g.restore(); jaw(function () { g.save(); g.translate(2, 4); g.scale(0.82, 0.56); poly(g, BEAST[1]); g.restore(); }); g.fillStyle = W; poly(g, [-10, -10, -33, -23, -16, -9]); poly(g, [-10, -5, -38, -10, -16, -1]); poly(g, [-10, 7, -29, 15, -9, 11]);
  g.fillStyle = SA.night; poly(g, [3, -13, 17, -9, 7, -6]); g.fillStyle = SA.red; g.fillRect(7, -10.6, 4, 2.4); g.fillStyle = SA.deep; g.fillRect(28, -6.4, 2.4, 1.4); g.restore();
  if (q >= 1) for (i = 0; i < (p.lean ? 4 : 7); i++) { var b = i * PI * 2 / 7 + 0.3, l = 52 * out((el - 0.13) * 6); volt(g, a, cos(b) * 6, sin(b) * 3, cos(b) * l, sin(b) * l * 0.55, 2.6, 0.4, 6, 6, k + i, p.sd + i); }
  g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('sasukeBirds', function (tone, noise) { for (var i = 0; i < 6; i++) { tone(1500 + (i % 3) * 260, 1900 - (i % 2) * 500, 0.03, 'square', 0.03, i * 0.035); noise(0.03, 0.12, 4200, 1.2, i * 0.035, 'bandpass'); } }, 1.4);
function sasuke(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sasuke', own: 1,
    cast: function (c) {
      var t = tgt(open(c)), id = c.S.tg === 'enemy' && c.tid != null ? c.tid : null; c.dim(big ? 1.4 : 1.1).castPose(SA.rim).sfx('sasukeBirds').light(c.ux, c.uy - 0.2, 36, SA.rim, 0.7, 0.4);
      if (big) { c.wash(SA.deep, 0.1, 1.2); c.fx('sasuke_sky', { x: t.x, y: t.y, dur: 1.35 }); c.pose('rise', 0.4, 4); c.fx('star', { x: c.ux + c.s * 0.15, y: c.uy - 0.5, s: 7, c: SA.red, dur: 0.3 }); }
      else { c.pose('back', 0.17, 6); c.fx('sasuke_spear', { x: c.ux, y: c.uy, tid: id, lx: t.x, ly: t.y, w: 0.15, lean: c.lite, dur: 0.62 }); }
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0;
      if (!last) {
        if (big) { c.fx('zap', { x0: t.x + 0.3, y0: t.y, x1: t.x, y1: t.y, h0: 64, h1: 0, w: 3, jit: 7, fork: 2, c: SA.rim, dur: 0.2, x: t.x, y: t.y }); c.sfx('zap').shake(0.2).light(t.x, t.y, 40, SA.pale, 0.7, 0.2); c.at(0.11, function () { var p = c.pos(t.id) || [t.x, t.y]; c.fx('sasuke_beast', { x: p[0], y: p[1], tid: t.id, lx: p[0], ly: p[1], s: 1.2, dx: c.s * -24, tilt: c.s * -0.85, flip: c.s, lean: c.lite, dur: 0.76 }); }); }
        else { if (!c.calm) c.lunge(cos(a), sin(a)).ghost(-cos(a) * 0.4, -sin(a) * 0.4, SA.rim, 0.35, 0.5); c.sfx('zap').shake(0.16).stop(0.04).light(t.x, t.y, 36, SA.pale, 0.7, 0.2); c.spray(t.x, t.y - 0.2, [SA.rim, SA.pale, W], 12, a, 0.8, { spd: 130, up: 20, life: 0.35, size: 2 }); }
        return;
      }
      c.boom(big ? 'thunderBig' : 'yoruCut').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(t.x, t.y, 44, SA.pale, 0.85, 0.35);
      c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 34 : 18, n: big ? 9 : 6, c: SA.rim, dur: 2.2 });
      if (big) { c.flash(SA.pale, 0.1).ring(t.x, t.y + 0.2, 58, SA.rim, { dur: 0.45, w: 3 }); c.fx('stain', { x: t.x, y: t.y + 0.3, r: 26, c: '#15162a', c2: SA.rim, dur: 2.6 }); c.spray(t.x, t.y, [SA.rim, SA.pale, W, SA.night], 22, -PI / 2, 2.8, { spd: 130, up: 50, life: 0.55, size: 2 }); }
      else { if (!c.calm) c.lunge(cos(a), sin(a)); c.fx('sasuke_cut', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, a: a - c.s * 0.85, len: 78, w: 4.6, dur: 0.6 }); c.spray(t.x, t.y - 0.2, [SA.rim, SA.pale, SA.deep], 12, a - c.s * 0.85, 0.5, { spd: 130, up: 16, life: 0.45, size: 2 }); }
    } });
}
sasuke('w_sasuke', false); sasuke('w_sasuke_x', true);


var TA = [{ deep: '#123a78', rim: '#2f86e0', mid: '#8fd4ff', pale: '#f4fcff' }, { deep: '#7a1408', rim: '#ff5a1e', mid: '#ffb63c', pale: '#fff3c4' }];

X.kind('tanjiro_band', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), el = f * p.dur, C = TA[p.b], N = p.lean ? 20 : 34, cx = x - t[0], cy = y - t[1], ai = Math.atan2(cy / 0.6, cx), R = p.r, i, q, pts = [], a = f < 0.82 ? 1 : (1 - f) / 0.18;
  var s1 = el < 0.15 ? el * 2 : min(1, 0.3 + (el - 0.15) / 0.4 * 0.7), s0 = u01((el - (p.b ? 0.5 : 0.42)) / (p.b ? 0.75 : 0.55)), fl = V.calmN ? 0 : el * 14;
  function at(v) { var u, r, an; if (v < 0.3) { u = v / 0.3; return [cx + (cos(ai) * R - cx) * u, cy + (sin(ai) * R * 0.6 - cy) * u - sin(u * PI) * 13]; } u = (v - 0.3) / 0.7; an = ai + p.sp * u * PI * 2 * p.turn; r = R * (1 - 0.18 * u); if (p.b) return [sin(an - ai + 0.0001) * r * 1.25 * p.sp + cos(ai) * R * (1 - u01(u * 6)), sin((an - ai) * 2) * r * 0.5 + sin(ai) * R * 0.6 * (1 - u01(u * 6)) - u * 8]; return [cos(an) * r, sin(an) * r * 0.6 - u * 10]; }
  if (s1 - s0 < 0.02) return;
  for (i = 0; i <= N; i++) { q = s0 + (s1 - s0) * i / N; var A = at(q), B = at(q + 0.01), nx = A[1] - B[1], ny = B[0] - A[0], l = Math.sqrt(nx * nx + ny * ny) || 1, w = p.w * Math.pow(sin(PI * (0.04 + 0.8 * i / N)), 0.7) * (1 + 0.12 * sin(i * 0.9 - fl)); pts.push([A[0], A[1], nx / l * w, ny / l * w]); }
  function band(u, v, z) { g.beginPath(); for (i = 0; i <= N; i++) g.lineTo(pts[i][0] + pts[i][2] * u * (z && i % 2 ? 1.15 + 0.65 * hs(i + Math.floor(fl), p.sd) : 1), pts[i][1] + pts[i][3] * u * (z && i % 2 ? 1.15 + 0.65 * hs(i + Math.floor(fl), p.sd) : 1)); for (i = N; i >= 0; i--) g.lineTo(pts[i][0] + pts[i][2] * v, pts[i][1] + pts[i][3] * v); g.closePath(); g.fill(); }
  g.save(); g.translate(t[0], t[1] - 2);
  g.globalAlpha = a * 0.3; g.fillStyle = C.rim; band(1.5, -1.5); g.globalAlpha = a; g.fillStyle = p.b ? C.mid : C.pale; band(1.12, -1.1, p.b); g.fillStyle = C.deep; band(0.92, -0.95); g.fillStyle = C.rim; band(0.78, -0.55); g.fillStyle = C.mid; band(0.5, 0.18); band(-0.1, -0.3); g.fillStyle = C.pale; band(0.8, 0.66);
  var h = pts[N], hb = pts[N - 2], an = Math.atan2(h[1] - hb[1], h[0] - hb[0]);
  g.save(); g.translate(h[0], h[1]); g.rotate(an);
  if (p.b) { g.scale(0.62, 0.62 * (cos(an) < 0 ? -1 : 1)); g.fillStyle = C.deep; g.save(); g.scale(1.14, 1.2); BEAST.forEach(function (b) { poly(g, b); }); g.restore(); g.fillStyle = C.rim; BEAST.forEach(function (b) { poly(g, b); }); g.fillStyle = C.mid; g.save(); g.scale(0.7, 0.62); BEAST.forEach(function (b) { poly(g, b); }); g.restore(); g.fillStyle = W; g.fillRect(7, -10, 5, 3); }
  else for (i = 0; i < 5; i++) { q = -1.2 + i * 0.6; g.fillStyle = i % 2 ? C.mid : C.pale; g.beginPath(); g.arc(cos(q) * 5, sin(q) * p.w * 1.1, 4.6 - Math.abs(i - 2) * 0.7, 0, 7); g.fill(); }
  g.restore(); g.restore(); g.globalAlpha = 1;
} });

X.kind('tanjiro_crest', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), C = TA[p.b], a = f < 0.5 ? 1 : (1 - f) * 2, q = out(f * 4), H = p.h * q, i;
  g.save(); g.translate(t[0], t[1] + 6);
  if (p.b) { g.rotate(p.s * 0.5); lay(g, a, C.rim, f < 0.12 ? W : C.mid, C.rim, function (m) { g.beginPath(); g.moveTo(0, 6); g.quadraticCurveTo(-13 * m, -H * 0.4, -3, -H); g.quadraticCurveTo(16 * m, -H * 0.55, 0, 6); g.closePath(); g.fill(); }); g.fillStyle = W; g.globalAlpha = a * (1 - f); poly(g, [0, 2, -1.6, -H * 0.5, 0, -H * 0.9, 2, -H * 0.5]); }
  else for (i = 0; i < 5; i++) { var z = (i - 2) * 12, h = H * (1 - Math.abs(i - 2) * 0.24), d = z < 0 ? -1 : 1; lay(g, a, C.rim, C.pale, i % 2 ? C.mid : C.rim, function (m) { g.beginPath(); g.moveTo(z * 0.5 - 6 * m, 2); g.quadraticCurveTo(z - 7 * m, -h * 0.75, z + d * (8 + 8 * m), -h * (0.72 + 0.28 * m)); g.quadraticCurveTo(z + d * 3 + 5 * m, -h * 0.62, z * 0.5 + 7 * m, 2); g.closePath(); g.fill(); }); }
  g.restore(); g.globalAlpha = 1;
} });
function tanjiro(sid, big) {
  var C = TA[big ? 1 : 0], cols = [C.rim, C.mid, C.pale];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanjiro', own: 1,
    cast: function (c) {
      var t = tgt(open(c)); c.dim(big ? 1.6 : 1.3).castPose(C.rim).pose('back', 0.14, 5).sfx(big ? 'fireRoar' : 'water');
      c.fx('tanjiro_band', { x: c.ux, y: c.uy, tid: c.tid, lx: t.x, ly: t.y, b: big ? 1 : 0, r: big ? 36 : 27, w: big ? 9 : 7.5, turn: big ? 1 : 1.35, sp: c.s, lean: c.lite, dur: big ? 1.35 : 1.0 });
      c.light(c.ux, c.uy, 34, C.rim, 0.5, 0.3); if (big) c.fx('sigil', { x: t.x, y: t.y + 0.3, r: 30, sides: 0, c: C.rim, c2: C.mid, dur: 1.2 });
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0 + (i % 2 ? 2 : -0.7);
      if (!i && !c.calm) c.lunge(cos(c.a0), sin(c.a0)).ghost(-cos(c.a0) * 0.3, -sin(c.a0) * 0.3, C.rim, 0.3, 0.4);
      c.sfx('slash').light(t.x, t.y, 34, C.mid, 0.6, 0.2).shake(big ? 0.2 : 0.14); c.spray(t.x, t.y - 0.2, cols, big ? 12 : 9, a, 1.2, { spd: 90, up: 40, life: 0.5, grav: big ? 0 : 160, size: 2 });
      c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -2, a: a, len: 36, w: 2.2, core: C.deep, c: C.pale, dur: 0.22 });
      if (!last) return;
      c.fx('tanjiro_crest', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, b: big ? 1 : 0, s: c.s, h: big ? 74 : 46, dur: big ? 0.8 : 0.65 });
      c.boom(big ? 'boom' : 'water').shake(big ? 0.42 : 0.26).stop(big ? 0.08 : 0.05).ring(t.x, t.y + 0.2, big ? 50 : 36, C.mid, { dur: 0.45, w: 3 });
      c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 28 : 22, c: big ? '#2a0c06' : '#17508c', c2: C.mid, dur: 2.4 });
      if (big) { c.flash(C.pale, 0.09).wash(C.deep, 0.1, 0.8); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 28, n: 7, c: C.rim, dur: 2.4 }); c.fx('emit', { x: t.x, y: t.y, rate: 10, n: 2, dur: 0.8, cols: cols, o: { spd: 24, up: 60, life: 0.7, size: 2 }, sp: 1.4 }); }
    } });
}
tanjiro('w_tanjiro', false); tanjiro('w_tanjiro_x', true);


function bang(c, big, snd, x, y, col, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, col, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 20 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(col, 0.09); }
function fire(g, z, y, w, h, k, sd) {      // 불꽃 한 송이: 큰 혀 하나에 작은 혀 둘
  var j = (hs(k, sd) - 0.5) * w * 0.5; g.beginPath(); g.moveTo(z - w * 0.7, y); g.quadraticCurveTo(z - w * 1.25, y - h * 0.4, z - w * 0.75 + j, y - h * 0.66); g.quadraticCurveTo(z - w * 0.55, y - h * 0.45, z - w * 0.3, y - h * 0.5); g.quadraticCurveTo(z - w * 0.35, y - h * 0.8, z + j, y - h); g.quadraticCurveTo(z + w * 0.2, y - h * 0.7, z + w * 0.45, y - h * 0.48); g.quadraticCurveTo(z + w * 0.6, y - h * 0.6, z + w * 0.7 - j, y - h * 0.76); g.quadraticCurveTo(z + w * 1.2, y - h * 0.3, z + w * 0.7, y); g.quadraticCurveTo(z, y + w * 0.4, z - w * 0.7, y); g.closePath(); g.fill();
}


var YR = { deep: '#3a0710', red: '#d61f26', fire: '#ff7a1e', gold: '#ffd35a', pale: '#fff6da' };

X.kind('yoriichi_wheel', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.n, q = min(1, el / p.full), i, a = f < 0.78 ? 1 : (1 - f) / 0.22, R = p.r * (1 + max(0, f - 0.78) * 0.8), kk = V.calmN ? 0 : sin(el * 9) * 0.04;
  g.save(); g.translate(t[0], t[1] - 2); g.scale(1, p.sq);
  for (i = 0; i < n; i++) { var b = u01(q * n - i), an = -PI / 2 + p.s * i / n * PI * 2; if (b <= 0) continue; g.save(); g.rotate(an); g.scale(1, p.s);
    lay(g, a, YR.red, b < 1 ? YR.pale : YR.fire, b < 1 ? YR.gold : YR.red, function (m) { var L = R * (1.35 + kk * (i % 2 ? 1 : -1)) * (0.8 + 0.2 * m), w = R * PI / n * 1.15 * m; g.beginPath(); g.moveTo(R * 0.62, -w); g.quadraticCurveTo(R, -w * 0.9, L, w * 1.1); g.quadraticCurveTo(R * 0.95, w * 0.75, R * 0.6, w); g.closePath(); g.fill(); }); g.restore(); }
  if (q < 1) { g.rotate(-PI / 2 + p.s * q * PI * 2); g.globalAlpha = 1; g.fillStyle = YR.pale; lens(g, 4, R * 1.5, 3); g.fill(); g.fillStyle = YR.deep; lens(g, 6, R * 1.42, 1.7); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });

X.kind('yoriichi_sun', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, up = out(el * 3.2), cut = u01((el - p.cut) * 9), sl = max(0, el - p.cut - 0.1) * 40, a = f < 0.72 ? 1 : (1 - f) / 0.28, R = p.r * (0.5 + 0.5 * up), k = V.calmN ? 0 : Math.floor(el * 10), i;
  g.save(); g.translate(t[0], t[1] - 6 - 18 * up);
  g.rotate(0.35 * p.s);
  [-1, 1].forEach(function (h) { g.save(); g.beginPath(); g.rect(h < 0 ? -140 : 0, -140, 140, 280); g.clip(); g.translate(h * sl * 0.5, h * sl);
    g.globalAlpha = a * 0.9; g.fillStyle = YR.red; g.beginPath(); for (i = 0; i <= 40; i++) { var z = i * PI / 20, r = R * (i % 2 ? 1.36 + 0.16 * hs(i % 40 + k, p.sd) : 1.05); g.lineTo(cos(z) * r, sin(z) * r); } g.fill();
    [[YR.fire, 1.06], [YR.gold, 0.84], [YR.pale, 0.5]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, R * C[1], 0, 7); g.fill(); }); g.restore(); });
  if (cut > 0) { g.rotate(PI / 2); g.globalAlpha = a; g.fillStyle = W; lens(g, -R * 2.1, -R * 2.1 + R * 4.2 * cut, 4.5); g.fill(); g.fillStyle = YR.deep; lens(g, -R * 2, -R * 2 + R * 4 * cut, 2.6); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });
function yoriichi(sid, big) {
  var full = big ? 0.72 : 0.5;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yoriichi', own: 1,
    cast: function (c) { open(c).dim(big ? 2 : 1.5).castPose(YR.red).sfx('leap'); if (!c.calm) c.ghost(-cos(c.a0) * 0.8, -sin(c.a0) * 0.8, YR.red, 0.4, 0.5); },
    beat: function (c) {
      var t = tgt(c), cols = [YR.red, YR.fire, YR.gold, YR.pale], i;
      c.sfx('slash').shake(0.16).stop(0.04); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -2, a: c.a0, len: 60, w: 2.6, core: YR.deep, c: YR.fire, dur: 0.3 });
      c.fx('yoriichi_wheel', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, n: big ? 12 : 8, r: big ? 36 : 27, sq: 0.72, s: c.s, full: full, dur: big ? 1.2 : 1.05 });
      for (i = 0; i < 4; i++) (function (i) { c.at(0.08 + i * full / 4, function () { var b = -PI / 2 + c.s * i * PI / 2; c.sfx(i % 2 ? 'fire' : 'slash').burst(t.x + cos(b) * 1.8, t.y + sin(b) * 1.2, cols, 5, { spd: 34, up: 40, life: 0.5, size: 2 }); }); })(i);
      c.at(full, function () { bang(c, false, 'fireRoar', t.x, t.y, YR.gold, cols, -PI / 2, 3); c.ring(t.x, t.y + 0.2, big ? 50 : 40, YR.gold, { dur: 0.5, w: 3 }); c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 30 : 22, c: '#2a0a08', c2: YR.fire, dur: 2.2 }); if (big) { c.wash(YR.deep, 0.1, 1); c.fx('yoriichi_sun', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: 25, s: c.s, cut: 0.42, dur: 1.15 }); } });
      if (big) c.at(full + 0.45, function () { c.boom('yoruCut').shake(0.45).stop(0.09).flash(YR.pale, 0.1).spray(t.x, t.y - 1, cols, 16, -PI / 2, 2.4, { spd: 110, up: 20, life: 0.7, size: 2 }); if (!c.calm) c.pose('back', 0.2, 5); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 30, n: 8, c: YR.fire, dur: 2 }); });
    } });
}
yoriichi('w_yoriichi', false); yoriichi('w_yoriichi_x', true);


var RE = { deep: '#8a1208', rim: '#ff4a14', mid: '#ffae26', pale: '#fff2b0' };
function blaze(g, a, z, y, w, h, k, sd) { g.globalAlpha = a * 0.3; g.fillStyle = RE.rim; fire(g, z, y, w * 1.35, h * 1.1, k, sd); g.globalAlpha = a; g.fillStyle = RE.rim; fire(g, z, y, w, h, k, sd); g.fillStyle = RE.mid; fire(g, z, y, w * 0.7, h * 0.72, k, sd + 1); g.fillStyle = RE.pale; fire(g, z, y, w * 0.36, h * 0.42, k, sd + 2); }

X.kind('rengoku_swing', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 1.5), a = f < 0.7 ? 1 : (1 - f) / 0.3, n = 22, i, k = V.calmN ? 0 : Math.floor(f * p.dur * 14), hd = p.s * (-0.6 + q * PI * 3), sw = p.s * PI * 1.45 * min(1, f * 5);
  g.save(); g.translate(x, y - 2); g.scale(1, 0.62);
  lay(g, a, RE.rim, RE.rim, RE.mid, function (m) { g.beginPath(); for (i = 0; i <= n; i++) { var z = hd - sw * i / n, r = p.r * (1 + (i % 2 ? 0.3 * m * hs(i + k * 5, p.sd) + 0.06 : 0) * (1 - i / n * 0.4)); g.lineTo(cos(z) * r, sin(z) * r); } for (i = n; i >= 0; i--) { z = hd - sw * i / n; r = p.r * (1 - 0.44 * m * sin(PI * Math.pow(1 - i / n, 0.6))); g.lineTo(cos(z) * r, sin(z) * r); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });

X.kind('rengoku_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 12), a = f < 0.62 ? 1 : (1 - f) / 0.38, n = p.lean ? 7 : 11, i, o = [];
  for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.2; o.push([cos(z), sin(z), i]); } o.sort(function (A, B) { return A[1] - B[1]; });
  o.forEach(function (P) { var u = out((el - hs(P[2], 5) * 0.1) * 5), R = p.r * (0.75 + 0.25 * u); if (u > 0) blaze(g, a, x + P[0] * R, y + 5 + P[1] * R * 0.6, 7.5, p.h * u * (0.75 + 0.4 * hs(P[2] + k, p.sd)), k + P[2], p.sd + P[2]); });
  g.globalAlpha = 1;
} });

var TG = { back: [[-36, -10, -48, -14, -57, -28, -52, -44, -63, -36, -69, -24, -60, -8, -44, -1], [-36, -8, -20, -2, -30, 10, -46, 14, -60, 22, -65, 16, -50, 6, -40, 2], [14, -14, 28, -16, 42, -8, 60, -8, 68, -4, 62, 2, 44, 2, 24, 0]],
  body: [[-36, 0, -39, -12, -31, -20, -36, -29, -21, -23, -22, -33, -9, -24, -8, -35, 4, -25, 8, -34, 18, -24, 26, -6, 14, 4, 0, 0, -14, 1, -26, 6], [6, -8, 22, -10, 34, 1, 50, 6, 58, 4, 61, 10, 54, 16, 40, 14, 24, 8, 10, 4]],
  head: [[16, -8, 8, -20, 14, -26, 8, -36, 18, -35, 21, -46, 30, -38, 41, -37, 54, -30, 58, -24, 54, -19, 51, -11, 47, -19, 39, -18, 33, -10], [22, -12, 34, -9, 44, -5, 48, -12, 51, -3, 44, 3, 30, 1, 18, -4]],
  mark: [[-30, -18, -22, -21, -25, -7], [-17, -21, -10, -23, -14, -5], [-4, -23, 3, -24, -1, -5], [9, -16, 14, -17, 13, -2], [28, -37, 32, -37, 29, -30], [20, -32, 25, -33, 23, -24], [19, -20, 30, -18, 20, -15], [30, 0, 34, 2, 28, 7], [40, 4, 44, 5, 38, 12], [-40, 2, -34, 0, -38, 11]] };
X.kind('rengoku_tiger', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), e = q * q * (3 - 2 * q), a = min(1, q * 5) * (1 - u01((el - p.hit - 0.2) * 3.6)), k = V.calmN ? 0 : Math.floor(el * 12), i, z = 0.55 + 0.35 * e;
  g.save(); g.translate(x + p.s * (-46 + 58 * e), y - 6 - sin(PI * Math.pow(e, 0.8)) * 30); g.scale(p.s * z, z); g.rotate(-0.42 + 0.62 * e);
  function all(L, dy) { L.forEach(function (b) { poly(g, b); }); }
  g.globalAlpha = a; for (i = 0; i < 4; i++) { g.save(); g.translate(-30 + i * 15, -12); g.rotate(-1.15); g.fillStyle = i % 2 ? RE.mid : RE.rim; fire(g, 0, 0, 6, 26 + 12 * hs(i + k, p.sd), k + i, 3); g.restore(); }
  g.globalAlpha = a * 0.3; g.fillStyle = RE.rim; g.save(); g.scale(1.12, 1.14); all(TG.back); all(TG.body); all(TG.head); g.restore();
  g.globalAlpha = a; g.fillStyle = RE.deep; all(TG.back); g.save(); g.translate(1.5, -2); g.fillStyle = RE.rim; g.scale(0.94, 0.94); all(TG.back); g.restore();
  g.fillStyle = RE.rim; all(TG.body); g.fillStyle = RE.mid; g.save(); g.translate(1, -2); g.scale(0.93, 0.86); all(TG.body); g.restore();
  g.fillStyle = RE.deep; poly(g, [32, -20, 52, -20, 47, -4, 28, -4]); g.fillStyle = RE.rim; all(TG.head); g.fillStyle = RE.mid; g.save(); g.translate(2, -2.5); g.scale(0.93, 0.88); all(TG.head); g.restore();
  g.fillStyle = RE.deep; all(TG.mark); g.fillStyle = RE.pale; poly(g, [38, -25, 53, -27, 52, -21, 42, -21]); poly(g, [48, -20, 53, -20, 51, -10]); poly(g, [40, -19, 44, -19, 42, -13]); poly(g, [44, -4, 48, -4, 47.5, -12]); poly(g, [52, 14, 60, 12, 63, 18, 57, 15, 55, 19]);
  g.fillStyle = RE.deep; poly(g, [32, -32, 42, -29, 40, -25, 34, -27]); g.fillStyle = W; poly(g, [34, -30, 41, -28, 37, -26.5]); poly(g, [55, -27, 58, -24, 54, -23]);
  g.restore(); g.globalAlpha = 1;
} });
function rengoku(sid, big) {
  var B = big ? [0.6, 0.78, 0.96, 1.5] : [0.45, 0.63, 1.0], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '불길로 둘레 2칸 적을 세 번 휘감은 뒤, 불의 호랑이가 달려들어 덮친다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 2.4], k: 1.18, desc: '불길을 두르고 둘레 2칸 적을 두 번 휘감아 벤 뒤 불기둥을 세운다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rengoku', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(RE.rim).pose('sink', B[0], big ? 5 : 4).sfx('charge').ring(c.ux, c.uy, big ? 46 : 34, RE.rim, { inv: 1, dur: B[0] }).light(c.ux, c.uy, 40, RE.rim, 0.6, B[0]);
      c.fx('ichigo_aura', { x: c.ux, y: c.uy, s: c.s, b: 2, no: 1, h: big ? 60 : 44, dur: B[0] + 0.08 });
      if (big) c.at(1.06, function () { c.pose('sink', 0.42, 6).sfx('charge').ring(c.o[0], c.o[1], 56, RE.mid, { inv: 1, dur: 0.4 }); });
      if (big) c.at(1.14, function () { c.fx('rengoku_tiger', { x: c.o[0], y: c.o[1], s: c.s, hit: 0.38, dur: 1.05 }); c.sfx('ichigoRoar'); });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [RE.rim, RE.mid, RE.pale, RE.deep];
      if (!i) { c.fx('rengoku_swing', { x: x, y: y, r: big ? 42 : 36, s: c.s, dur: B[last0 - 1] - B[0] + 0.4 }); if (!c.calm) c.pose('spin', 0.3, 4); }
      if (!last) { c.sfx('fireRoar').shake(big ? 0.2 : 0.14); c.hits(function (hx, hy) { c.burst(hx, hy, cols, 4, { spd: 40, up: 60, life: 0.5, size: 2 }); }, 4); return; }
      c.fx('rengoku_crown', { x: x, y: y, r: big ? 40 : 34, h: big ? 30 : 38, lean: c.lite, dur: big ? 1 : 0.85 });
      bang(c, big, 'fireRoar', x, y, RE.pale, cols, -PI / 2, 3); if (big) c.wash(RE.deep, 0.1, 1);
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 44, w: 5, c: RE.mid, dust: RE.rim, dur: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: big ? 40 : 32, c: '#2a0c06', c2: RE.rim, dur: 2.4 });
      c.at(0.3, function () { c.ring(x, y, 24, RE.pale, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
IC.push({ core: RE.pale, rim: RE.rim, glow: RE.deep, pale: RE.mid });
rengoku('w_rengoku', false); rengoku('w_rengoku_x', true);


var HI = { deep: '#24508e', blue: '#6fb6ff', pale: '#eaf6ff', gold: '#ffe08a', leaf: '#4f9a6a' };

X.kind('himmel_field', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.02, 0.25), n = p.lean ? 22 : 40, el = f * p.dur, i, j;
  for (i = 0; i < n; i++) { var r = Math.sqrt((i + 0.5) / n) * p.r, z = i * 2.4, u = out((el - r / p.r * p.grow) * 5); if (u <= 0) continue; var X0 = x + cos(z) * r, Y0 = y + 5 + sin(z) * r * 0.66, s = (2 + hs(i, p.sd) * 1.5) * u;
    g.globalAlpha = a; g.fillStyle = HI.leaf; g.fillRect(X0 - 0.5, Y0, 1, 4); g.fillStyle = i % 4 ? HI.blue : HI.pale; for (j = 0; j < 4; j++) g.fillRect(X0 + [-s, 0, -s * 0.5, -s * 0.5][j], Y0 + [-s * 0.5, -s * 0.5, -s, 0][j] - 1, s, s); g.fillStyle = HI.gold; g.fillRect(X0 - 0.7, Y0 - 1.7, 1.4, 1.4); }
  g.globalAlpha = 1;
} });
function sword(g, a, h, w) {      // 끝이 아래로 선 빛의 검 (끝이 원점)
  lay(g, a, HI.blue, HI.blue, HI.pale, function (m) { poly(g, [0, 4, -w * m, -7, -w * 0.8 * m, -h * 0.74, w * 0.8 * m, -h * 0.74, w * m, -7]); });
  g.fillStyle = HI.deep; g.fillRect(-0.7, -h * 0.72, 1.4, h * 0.62); g.fillStyle = HI.gold; poly(g, [-w * 3, -h * 0.79, 0, -h * 0.73, w * 3, -h * 0.79, w * 2.4, -h * 0.72, 0, -h * 0.68, -w * 2.4, -h * 0.72]); g.fillStyle = HI.deep; g.fillRect(-w * 0.36, -h * 0.95, w * 0.72, h * 0.2); g.fillStyle = HI.gold; g.fillRect(-w * 0.6, -h, w * 1.2, h * 0.055);
}

X.kind('himmel_sword', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.fall), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, u = out((el - p.fall) * 4);
  g.save(); g.translate(x, y + 5);
  if (u > 0) for (i = 0; i < 9; i++) { var z = -PI / 2 + (i - 4) * 0.33, L = p.h * (i % 2 ? 0.95 : 1.3) * u; g.globalAlpha = a * (i % 2 ? 0.3 : 0.42); g.fillStyle = i % 2 ? HI.gold : HI.pale; poly(g, [0, 0, cos(z - 0.075) * L, sin(z - 0.075) * L, cos(z + 0.075) * L, sin(z + 0.075) * L]); }
  g.translate(0, -(1 - q * q) * 110); sword(g, a * min(1, q * 3), p.h, p.h * 0.085); g.restore(); g.globalAlpha = 1;
} });

X.kind('himmel_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.5 ? 1 : (1 - f) * 2, q = out(f * 2.2), n = 14, i, z, sw = p.sw * (0.3 + 0.7 * q);
  g.save(); g.translate(x, y - 3); g.scale(1, 0.7); g.rotate(p.a0 + p.sw * 0.4 * q);
  lay(g, a, p.c, p.c, HI.pale, function (m) { g.beginPath(); for (i = 0; i <= n; i++) { z = sw * i / n; g.lineTo(cos(z) * (p.r + 3 * m), sin(z) * (p.r + 3 * m)); } for (i = n; i >= 0; i--) { z = sw * i / n; var k = p.r + 3 * m - 14 * m * sin(PI * Math.pow(i / n, 1.7)); g.lineTo(cos(z) * k, sin(z) * k); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
function himmel(sid, big) {
  var B = big ? [0.5, 0.68, 0.86, 1.04, 1.66] : [0.45, 0.63, 1.0], last0 = B.length - 1, L4 = ['#9fe8c0', '#ffd98a', '#ff9fb4', '#a8d4ff'];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.31, desc: '네 사람의 빛이 둘레 2칸 적을 네 번 치고, 하늘에서 큰 검이 내려와 꽂힌다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 2.4], k: 1.18, desc: '꽃밭을 펼치며 둘레 2칸 적을 두 번 베고, 칼을 땅에 꽂는다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 진짜 용사의 검은 못 뽑았다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'himmel', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(HI.blue).pose('rise', B[0], big ? 5 : 3).sfx('chant');
      c.fx('himmel_field', { x: c.ux, y: c.uy, r: big ? 56 : 42, grow: B[last0] - 0.2, lean: c.lite, dur: B[last0] + 1.5 }); c.light(c.ux, c.uy, 40, HI.blue, 0.5, B[0]);
      if (big) { L4.forEach(function (col, i) { c.at(0.08 + i * 0.07, function () { var z = PI / 4 + i * PI / 2; c.fx('orb', { x: c.o[0] + cos(z) * 3.4, y: c.o[1] + sin(z) * 2.4, x1: c.o[0] + cos(z) * 1.1, y1: c.o[1] + sin(z) * 0.8, h: 26, head: 'star', s: 7, c: col, tr: 1, dur: B[i] - 0.08 - i * 0.07 }); }); }); c.at(1.42, function () { c.fx('himmel_sword', { x: c.o[0], y: c.o[1], h: 82, fall: 0.24, dur: 1.35 }); c.sfx('fallWhistle'); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [HI.blue, HI.pale, HI.gold];
      if (!last) {
        if (big) { var z = PI / 4 + i * PI / 2; c.sfx('starFall').shake(0.14).ring(x, y + 0.1, 40, L4[i], { dur: 0.4, w: 3 }).light(x + cos(z), y + sin(z) * 0.7, 32, L4[i], 0.6, 0.2); c.fx('himmel_arc', { x: x, y: y, r: 38, a0: z - 1.5, sw: 2.2, c: L4[i], dur: 0.36 }); }
        else { c.sfx('slash').shake(0.12); c.fx('himmel_arc', { x: x, y: y, r: 35, a0: i ? 0 : PI, sw: c.s * 3.2, c: HI.blue, dur: 0.4 }); }
        c.hits(function (hx, hy) { c.burst(hx, hy - 0.2, cols, 4, { spd: 40, up: 36, grav: 30, life: 0.7, size: 2, flat: 1 }); }, 4); return;
      }
      if (!big) c.fx('himmel_sword', { x: x, y: y, h: 58, fall: 0.05, dur: 0.95 });
      bang(c, big, 'starFall', x, y, HI.pale, cols, -PI / 2, 3); if (big) c.wash(HI.deep, 0.09, 0.9).sfx('quakeHit');
      c.fx('shock', { x: x, y: y + 0.2, r0: 6, r: big ? 60 : 44, w: 4, c: HI.pale, dust: HI.blue, dur: 0.55 }); c.fx('emit', { x: x, y: y, rate: 9, n: 2, dur: big ? 0.9 : 0.5, cols: cols, o: { spd: 40, up: 46, life: 0.9, grav: 26, size: 2 }, sp: 2 });
      c.at(0.3, function () { c.ring(x, y, big ? 50 : 26, HI.gold, { dur: 0.6, rise: 8 }).sfx('shield'); });
    } });
}
himmel('w_himmel', false); himmel('w_himmel_x', true);


X.sound && X.sound('musashiInk', function (tone, noise) { noise(0.16, 0.24, 900, 0.7, 0, 'bandpass'); noise(0.1, 0.14, 2600, 0.8, 0.04, 'highpass'); tone(190, 90, 0.14, 'triangle', 0.1); }, 1.5);
function musashi(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'musashi', own: 1,
    motion: big ? '먹빛 고리를 가르고 두 칼로 막기' : '긴 칼과 짧은 칼로 엇갈려 베기',
    cast: function (c) { open(c); DS.voidBlade.start(c, big); },
    beat: function (c, i, last) { DS.voidBlade.tap(c, last); },
    cancel: function (c) { DS.voidBlade.cancel(c); }
  });
}
musashi('w_musashi', false); musashi('w_musashi_x', true);


function kim(sid, big) {
  var B = big ? [0.45, 0.65, 0.85, 1.5] : [0.4, 0.58, 1.0];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 4], k: 1.11, desc: '직선 5칸에 세 봉우리가 차례로 솟아 치고, 한 칼로 모두 가르며 달린다. 모두 더해 310%, 게이지를 크게 깎는다. 둘레 3칸 아군의 공격 +30% (14초). 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' }
    : { beats: B, w: [1, 1, 2.8], k: 1.1, desc: '직선 4칸에 바위가 솟아 두 번 치고, 그 바위를 가르며 달려 벤다. 모두 더해 250%, 게이지를 깎는다. 다 달린 뒤 둘레 2칸 아군의 공격 +20% (12초). 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kimyusin', own: 1,
    motion: big ? '세 깃발이 한 금관으로' : '고리자루칼로 두 바위 가르기',
    cast: function (c) { open(c); DS.sillaBlade.start(c, big); },
    pulse: function (c) { DS.sillaBlade.tap(c, false); },
    beat: function (c, i, last) { DS.sillaBlade.tap(c, last); },
    cancel: function (c) { DS.sillaBlade.cancel(c); }
  });
}
kim('w_kimyusin', false); kim('w_kimyusin_x', true);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }      // 때 a 에서 b 까지 0 → 1
function pts(g, P, m) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0] * (m || 1), q[1] * (m || 1)); }); g.closePath(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0, 0, PI * 2); }

function band(g, P, w) {
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R));
}
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function volt(g, P, w, core, rim, a, taper) {      // 번개 세 겹
  function wf(m) { return function (q) { return w * m * (taper ? 1 - q * 0.85 : 0.35 + 0.65 * sin(PI * min(1, q + 0.12))); }; }
  g.globalAlpha = a * 0.25; g.fillStyle = rim; band(g, P, wf(3)); g.fill(); g.globalAlpha = a; band(g, P, wf(1.5)); g.fill(); g.fillStyle = core; band(g, P, wf(0.75)); g.fill();
}
function three(g, a, core, rim, path) { g.globalAlpha = a * 0.26; g.fillStyle = rim; path(1.18); g.fill(); g.globalAlpha = a; path(1); g.fill(); g.fillStyle = core; path(0.86); g.fill(); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function reach(c) { var m = 1; (c.tiles || []).forEach(function (t) { m = max(m, (t[0] - c.ux) * c.dx + (t[1] - c.uy) * c.dy); }); return m; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; }


function gwang(sid, big) {
  var B = big ? [0.34, 0.5, 0.66, 0.82, 1.4] : [0.3, 0.48, 0.92];
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2.6] : [1, 1, 2], k: big ? 1.18 : 1.08, desc: big ? '말발굽으로 땅을 울릴 때마다 국경이 넓어진다. 둘레 2칸 적을 다섯 번 쳐 모두 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' : '말발굽으로 땅을 울려 둘레 2칸 적을 세 번 친다. 모두 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwanggaeto', own: 1,
    motion: big ? '삼족오가 세우는 황금 성문' : '말발굽마다 넓어지는 성벽',
    cast: function (c) { con(c); DS.sunBorder.start(c, big); },
    pulse: function (c) { DS.sunBorder.tap(c, false); },
    beat: function (c, i, last) { DS.sunBorder.tap(c, last); },
    cancel: function (c) { DS.sunBorder.cancel(c); }
  });
}


var MI = { core: '#fffbe0', rim: '#ffd21e', deep: '#e8861a', blue: '#6cc8ff', dark: '#1c2748' };
X.kind('minato_kunai', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 세 갈래 칼: 날아와 꽂혀 떤다
  var el = f * p.dur, q = u01(el / 0.17), a = f > 0.8 ? (1 - f) / 0.2 : 1, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8, X1 = x + (tx - x) * q, Y1 = y - 8 + (ty - y + 8) * q - sin(PI * q) * 12, an = q < 1 ? Math.atan2(ty - y, tx - x) : 1.35 + (V.calmN ? 0 : sin(el * 70) * 0.2 * max(0, 1 - (el - 0.17) * 5));
  if (q < 1) { g.globalAlpha = 0.5; g.fillStyle = MI.rim; band(g, [[x, y - 8], [(x + X1) / 2, (y - 8 + Y1) / 2 - 4], [X1, Y1]], function (u) { return u * 2; }); g.fill(); }
  U.frame(g, X1, Y1, an, function () { g.globalAlpha = a; [[MI.dark, 1.35], ['#d8e0ee', 0.9]].forEach(function (s) { g.fillStyle = s[0]; g.save(); g.scale(s[1], s[1]); pts(g, [[0, -1.6], [10, 0], [0, 1.6]]); g.fill(); pts(g, [[-1, -1], [1, -5], [7, -4.4], [2, -3], [1, 0]]); g.fill(); pts(g, [[-1, 1], [1, 5], [7, 4.4], [2, 3], [1, 0]]); g.fill(); g.fillRect(-8, -1, 8, 2); g.restore(); }); g.fillStyle = MI.rim; g.fillRect(-7, -1.6, 5, 3.2); }); g.globalAlpha = 1;
} });
X.kind('minato_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 줄로 그어지는 섬광: 앞은 굵고 뒤는 금방 식는다
  var h = out(f * 4), t = f < 0.3 ? 0 : X.ease((f - 0.3) / 0.7), tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, dx = tx - x, dy = ty - y + 4, a = Math.atan2(dy, dx), L = Math.hypot(dx, dy) + 14, w = p.w * (1 - t * 0.8);
  U.frame(g, x, y - 4, a, function () {
    [[2.6, MI.deep, 0.3], [1.3, MI.rim, 1], [0.6, MI.core, 1]].forEach(function (s) { g.globalAlpha = s[2] * (1 - t * 0.6); g.fillStyle = s[1]; g.beginPath(); g.moveTo(L * t - 8, 0); g.quadraticCurveTo(L * h * 0.7, -w * s[0], L * h, 0); g.quadraticCurveTo(L * h * 0.7, w * s[0], L * t - 8, 0); g.fill(); });
    g.globalAlpha = 1 - f; g.fillStyle = MI.core; pts(g, [[L * h, -w * 3.4], [L * h + 3, -2], [L * h + w * 3, 0], [L * h + 3, 2], [L * h, w * 3.4], [L * h - 3, 2], [L * h - w * 3, 0], [L * h - 3, -2]]); g.fill();
  }); g.globalAlpha = 1;
} });
X.kind('minato_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손안에서 도는 나선 구슬 → 풀려 나가는 소용돌이
  var el = f * p.dur, up = out(el / 0.24), b = sg(el, p.go, p.go + 0.3), a = f > 0.7 ? (1 - f) / 0.3 : 1, R = p.r * up * (1 + b * 1.1), rot = (V.calmN ? 1 : el * 15), i, j, P, q, n; g.save(); g.translate(x, y - 6);
  g.globalAlpha = a * 0.22; g.fillStyle = MI.blue; ell(g, 0, 0, R * 1.35, R * 1.35); g.fill(); g.globalAlpha = a * (1 - b * 0.7); g.fillStyle = '#2f7fd8'; ell(g, 0, 0, R, R); g.fill(); g.fillStyle = MI.blue; ell(g, 0, 0, R * 0.86, R * 0.86); g.fill();
  n = p.lean ? 3 : 6; for (j = 0; j < n; j++) { P = []; for (i = 0; i <= 14; i++) { q = i / 14; P.push([cos(rot + j * PI * 2 / n + q * 2.7) * R * (0.12 + q * (0.95 + b * 0.5)), sin(rot + j * PI * 2 / n + q * 2.7) * R * (0.12 + q * (0.95 + b * 0.5)) * 0.92]); } g.globalAlpha = a; g.fillStyle = j % 2 ? '#dff4ff' : W; band(g, P, function (u) { return R * 0.085 * sin(PI * u) + 0.4; }); g.fill(); }
  g.fillStyle = W; ell(g, 0, 0, R * 0.26 * (1 - b * 0.6), R * 0.26 * (1 - b * 0.6)); g.fill(); g.restore(); g.globalAlpha = 1;
} });
function minato(sid, big) {
  var B = big ? [0.24, 0.35, 0.46, 0.57, 1.2] : [0.24, 0.36, 0.48, 0.74];
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2.6] : [1, 1, 1, 1.8], k: big ? 1.34 : 1.31, desc: big ? '적 넷 사이를 노란 섬광으로 네 번 오가고, 나선 구슬로 한 번 더 친다. 모두 260%. 준 피해의 30%를 회복하고, 표식으로 10초 동안 피해를 25% 더 받게 한다. 눈을 깜빡이면 이미 뒤에 있다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' : '표식 달린 칼을 던지고 적 넷 사이를 번쩍이며 옮겨 다닌다. 네 번 베어 모두 200%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'minato', own: 1,
    cast: function (c) { con(c); c.P = (c.tiles || []).slice(0, 4); if (!c.P.length) c.P = [[c.cx, c.cy]]; c.dim(B[B.length - 1] + 0.3).pose('back', 0.2, 4).sfx('arrow'); c.P.forEach(function (t, i) { c.fx('minato_kunai', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], d: i * 0.02, dur: B[B.length - 1] + 0.2 }); }); },
    beat: function (c, i, last) {
      var P = [], n, a, b, k; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q && P.length < 4) P.push(q); }); if (!P.length) P = c.P; n = P.length; a = i ? P[(i - 1) % n] : c.o; b = P[i % n]; if (n === 1) { k = i * 2.4 + 0.6; a = [b[0] + cos(k) * 3, b[1] + sin(k) * 2]; b = [b[0] - cos(k) * 1.4, b[1] - sin(k)]; }
      function hop(u, v, w, dur) { c.fx('minato_flash', { x: u[0], y: u[1], x1: v[0], y1: v[1], w: w, dur: dur }); }
      if (!last) { hop(a, b, big ? 6.5 : 5, 0.36); c.sfx('swoosh').light(b[0], b[1], 28, MI.rim, 0.6, 0.14).ghost(b[0] - c.ux, b[1] - c.uy, MI.rim, 0.3, 0.7); P.forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: c.ids && c.ids[j], lx: q[0], ly: q[1], jx: 0, jy: -3, a: 0.7 + i * 1.3 + j, len: 26, w: 1.7, core: MI.core, c: MI.rim, dur: 0.2 }); if (j === i % n) c.spray(q[0], q[1] - 0.2, [MI.rim, MI.core], 5, Math.atan2(b[1] - a[1], b[0] - a[0]), 0.5, { spd: 110, up: 10, life: 0.3, size: 1.8 }); }); return; }
      if (!big) { P.forEach(function (q, j) { hop(q, P[(j + 1) % n], 5, 0.5); c.burst(q[0], q[1], [MI.rim, MI.core, MI.deep], 6, { spd: 90, up: 24, life: 0.45, size: 2 }); c.ring(q[0], q[1], 18, MI.rim, { dur: 0.35 }); }); c.boom('zap').shake(0.26).stop(0.06).flash(MI.core, 0.08).light(b[0], b[1], 36, MI.rim, 0.7, 0.35); return; }
      P.forEach(function (q, j) { if (j) hop(P[0], q, 6, 0.4); });
      c.boom('wind').shake(0.45).stop(0.09).flash('#dff4ff', 0.1).wash(MI.blue, 0.08, 0.6).light(P[0][0], P[0][1], 44, MI.blue, 0.85, 0.5); c.fx('shock', { x: P[0][0], y: P[0][1] + 0.3, r0: 10, r: 66, w: 4, c: MI.blue, dust: W, dur: 0.5 }); c.fx('crack', { x: P[0][0], y: P[0][1] + 0.3, r: 30, n: 8, c: MI.blue, dur: 2 });
      P.forEach(function (q) { c.burst(q[0], q[1], [MI.blue, W, MI.rim], 8, { spd: 130, up: 30, life: 0.5, size: 2 }); });
    } });
  if (big) { var F = DS.SKFX[sid], b0 = F.beat; F.beat = function (c, i, last) { b0(c, i, last); if (i === 3) c.at(0.1, function () { var q = c.ids && c.ids[0] != null && c.pos(c.ids[0]) || c.P[0]; c.sfx('qi').ghost(q[0] - c.ux - 0.8, q[1] - c.uy, MI.rim, 0.55, 0.8).fx('minato_orb', { x: q[0], y: q[1], r: 25, go: B[4] - B[3] - 0.1, lean: c.lite, dur: 1.05 }); }); }; }
}


var ZE = { core: '#fffce0', rim: '#ffcf1a', deep: '#f07a14', dark: '#3a2208' };
X.kind('zen_fold', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 접힌 한 줄 → 실금 → 터지는 벼락
  var el = f * p.dur, L = p.len * out(el / 0.07), n = p.n, i, P = [], amp, w, a = 1, b = sg(el, p.go, p.go + 0.05), z;
  if (el < 0.16) w = p.w * 0.7; else if (el < p.go) w = max(0.7, p.w * 0.7 * (1 - sg(el, 0.16, 0.26))); else { w = p.w * (1.25 - 0.25 * b); a = 1 - sg(el, p.go + 0.16, p.dur); w *= 0.4 + 0.6 * a; }
  amp = el < 0.16 ? p.amp * 0.6 : el < p.go ? p.amp * 0.6 * (1 - sg(el, 0.16, 0.26)) : p.amp * (0.7 + 0.5 * b);
  P.push([0, 0]); for (i = 1; i < n; i++) { z = i / n; P.push([L * (z + (i % 2 ? 0.07 : -0.07)), (i % 2 ? -1 : 1) * amp * (0.8 + 0.4 * hs(i, p.sd))]); } P.push([L, 0]);
  U.frame(g, x, y - 4, p.a, function () {
    if (el >= p.go) { g.globalAlpha = a * 0.9; for (i = 0; i < (p.lean ? 5 : 11); i++) { z = hs(i, p.sd + 4) * L; w = 5 + hs(i, 8) * 9; g.save(); g.translate(z, (hs(i, 5) - 0.5) * p.amp * 3.4 * (0.4 + 0.8 * sg(el, p.go, p.dur))); g.rotate(hs(i, 6) * 6 + el * 3); g.fillStyle = i % 3 ? ZE.rim : ZE.deep; pts(g, [[-w * 0.6, w * 0.5], [0, -w * 0.6], [w * 0.6, w * 0.5]]); g.fill(); g.restore(); } w = p.w * (1.25 - 0.25 * b) * (0.4 + 0.6 * a); }
    [[2.7, ZE.deep, 0.28], [1.45, ZE.deep, 1], [1.12, ZE.rim, 1], [0.5, ZE.core, 1]].forEach(function (s) { g.globalAlpha = a * s[2]; g.fillStyle = s[1]; band(g, P, function (u) { return w * s[0] * (0.35 + 0.65 * sin(PI * min(1, 0.12 + u * 0.88))); }); g.fill(); });
  }); g.globalAlpha = 1;
} });
X.kind('zen_dash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 여섯 번 꺾어 달린 길: 곧은 화살꼴
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8, L = Math.hypot(tx - x, ty - y), h = out(f * 5), t = X.ease(sg(f, 0.35, 1)), w = p.w * (1 - t * 0.7);
  U.frame(g, x, y - 4, Math.atan2(ty - y, tx - x), function () { [[2, ZE.deep, 0.35], [1, ZE.rim, 1], [0.45, ZE.core, 1]].forEach(function (s) { g.globalAlpha = s[2] * (1 - t * 0.7); g.fillStyle = s[1]; pts(g, [[L * t, 0], [L * h * 0.8, -w * s[0]], [L * h * 0.74, -w * s[0] * 1.9], [L * h, 0], [L * h * 0.74, w * s[0] * 1.9], [L * h * 0.8, w * s[0]]]); g.fill(); }); }); g.globalAlpha = 1;
} });
function zen(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zenitsu', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.4 : 0.95).sfx('swoosh'); },
    beat: function (c) {
      var a = c.a0, L = reach(c), ex = c.o[0] + cos(a) * L, ey = c.o[1] + sin(a) * L, go = big ? 1.02 : 0.42, nx = -sin(a), ny = cos(a), i, Q;
      function mid(x0, y0, x1, y1, w) { c.fx('zen_dash', { x: x0, y: y0, x1: x1, y1: y1, w: w, dur: 0.42 }); }
      c.flash(ZE.core, 0.06).shake(0.14).stop(0.05).light(c.cx, c.cy, 36, ZE.rim, 0.7, 0.15).ghost(-cos(a) * L * 0.5, -sin(a) * L * 0.5, ZE.rim, 0.3, 0.6);
      c.hits(function (x, y, j) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[j], lx: x, ly: y, jx: 0, jy: -3, a: a + 0.12, len: 40, w: 1.6, core: W, c: ZE.rim, dur: 0.3 }); }, 4);
      if (!big) c.fx('zen_fold', { x: c.o[0], y: c.o[1], a: a, len: L * 16 + 10, n: 4, w: 5.4, amp: 15, go: go, lean: c.lite, dur: 0.95 });
      else {
        Q = [[0, 0], [0.42, -1.5], [0.66, 1.5], [0.2, 1.1], [0.9, -1.2], [0.5, 1.7], [1, 0]].map(function (q) { return [c.o[0] + cos(a) * L * q[0] + nx * q[1], c.o[1] + sin(a) * L * q[0] + ny * q[1]]; });
        for (i = 0; i < 6; i++) (function (i) { c.at(i * 0.085, function () { mid(Q[i][0], Q[i][1], Q[i + 1][0], Q[i + 1][1], 4.4); c.sfx('zap').burst(Q[i + 1][0], Q[i + 1][1], [ZE.rim, ZE.core], 4, { spd: 70, up: 10, life: 0.25, size: 1.8 }); }); })(i);
        c.at(0.66, function () { c.fx('zen_fold', { x: c.o[0], y: c.o[1], a: a, len: L * 16 + 26, n: 5, w: 8.5, amp: 22, go: go - 0.66, lean: c.lite, dur: 0.95 }); });
      }
      c.at(go - 0.12, function () { c.sfx('guard'); });      // 칼집에 넣는 소리
      c.at(go, function () {
        c.boom('thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(ZE.core, big ? 0.1 : 0.08).light(c.o[0] + cos(a) * L * 0.6, c.o[1] + sin(a) * L * 0.6, 44, ZE.rim, 0.85, 0.35); if (big) c.wash(ZE.deep, 0.09, 0.6);
        c.fx('uf_scar', { x: c.o[0], y: c.o[1] + 0.3, a: a, len: L * 16 + 12, w: big ? 3 : 2.2, c: ZE.rim, c2: ZE.core, grow: 0.06, dur: 2.6 });
        for (i = 1; i <= 4; i++) c.burst(c.o[0] + cos(a) * L * i / 4, c.o[1] + sin(a) * L * i / 4, [ZE.rim, ZE.deep, '#4a3a2a'], big ? 7 : 5, { spd: 80, up: 60, grav: 150, life: 0.5, size: 2 });
        c.fx('crack', { x: ex, y: ey + 0.3, r: big ? 32 : 22, n: 7, c: ZE.rim, dur: 2.2 });
      });
    } });
}


var KA = { a: ['#f4fcff', '#5cc4ff', '#1c4a8a'], b: ['#fbeeff', '#b45cff', '#3c1470'] };
X.kind('kaka_trail', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손에서 땅으로 흘러 긁히는 실타래
  var el = f * p.dur, C = p.C, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8, h = out(el / 0.16), t = sg(el, 0.2, p.dur), k = kn(V, el, 22), i, L = Math.hypot(tx - x, ty - y), z, d;
  U.frame(g, x, y + 2, Math.atan2(ty - y, tx - x), function () { g.globalAlpha = (1 - t) * 0.8; g.fillStyle = C[2]; band(g, zig(L * t, 0, L * h, 0, 9, 3, p.sd, 0), function (u) { return 1 + u * 4; }); g.fill(); for (i = 0; i < (p.lean ? 3 : 6); i++) { z = L * (t + (h - t) * hs(i + k, 2)); d = 9 + hs(i + k, 4) * 15; volt(g, zig(z, 0, z - d * 0.7, (i % 2 ? 1 : -1) * d, 4, 3, p.sd + i, k), 0.9, C[0], C[1], 1 - t, 1); } volt(g, zig(L * t, 0, L * h, -3, 10, 4.5, p.sd, k), 1.7, C[0], C[1], 1 - t); }); g.globalAlpha = 1;
} });
X.kind('kaka_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 꿰뚫은 손: 등 뒤로 부챗살처럼 뻗는 가는 번개
  var el = f * p.dur, C = p.C, a = f > 0.7 ? (1 - f) / 0.3 : 1, k = kn(V, el, 18), i, n = p.lean ? 5 : 9, b, r = p.r * out(el / 0.1), q = U.follow(V, p);
  U.frame(g, q[0], q[1], p.a, function () { g.globalAlpha = a * 0.35; g.fillStyle = C[1]; U.lens(g, -r * 0.5, r * 1.15, r * 0.36); g.fill(); g.globalAlpha = a; g.fillStyle = C[1]; U.lens(g, -r * 0.45, r * 1.05, r * 0.13); g.fill(); g.fillStyle = C[0]; U.lens(g, -r * 0.42, r, r * 0.07); g.fill();
    for (i = 0; i < n; i++) { b = (i / (n - 1) - 0.5) * 2.3 + (hs(i + k, 3) - 0.5) * 0.3; volt(g, zig(0, 0, cos(b) * r * (0.6 + hs(i + k, 6) * 0.5), sin(b) * r * 0.75, 5, 4, p.sd + i, k), 1, C[0], C[1], a * 0.95, 1); }
    g.globalAlpha = a; g.fillStyle = C[0]; ell(g, 0, 0, 5 + (k % 2), 5 + (k % 2)); g.fill(); }); g.globalAlpha = 1;
} });
X.kind('kaka_jaw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟아 다무는 번개 짐승의 머리
  var el = f * p.dur, C = p.C, q = U.follow(V, p), up = out(el / 0.16), sh = X.ease(sg(el, p.go - 0.09, p.go)), a = f > 0.72 ? (1 - f) / 0.28 : 1, op = (0.62 - 0.6 * sh) * up, k = kn(V, el, 16), i, m = p.sz * (0.6 + 0.4 * up);
  function half(s) { g.save(); g.translate(-22, 0); g.rotate(s * op); three(g, a, C[2], C[1], function (z) { g.save(); g.translate(18, s * 8); g.scale(z, z); g.translate(-18, -s * 8); g.beginPath(); if (s < 0) { [[-14, 0], [-30, -9], [-19, -13], [-27, -22], [-12, -20], [-17, -41], [0, -25], [9, -23], [15, -15], [35, -13], [43, -12], [46, -6], [44, -1]].forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); } else { [[-14, 0], [-29, 7], [-16, 10], [-21, 19], [-4, 11], [10, 11], [33, 8], [41, 4], [42, 0]].forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); } for (i = 0; i < 5; i++) { g.lineTo(39 - i * 8, -s * (i % 2 ? 6 : 9)); g.lineTo(35 - i * 8, 0); } g.closePath(); g.restore(); });
    if (s < 0) { g.fillStyle = C[0]; pts(g, [[0, -19], [12, -13], [2, -13.5]]); g.fill(); } g.fillStyle = C[0]; for (i = 0; i < 4; i++) { pts(g, [[41 - i * 8, 0], [38 - i * 8, -s * (i % 2 ? 6 : 9)], [35 - i * 8, 0]]); g.fill(); } g.restore(); }
  g.save(); g.translate(q[0], q[1] - 3 + (1 - up) * 20); g.scale(p.s * m, m); if (p.up) { g.translate(0, 8); g.rotate(-PI / 2 + 0.34); g.translate(p.up * (sh - 1) * 0.4 - 6, 0); } half(1); half(-1); for (i = 0; i < (p.lean ? 2 : 5); i++) volt(g, zig(-34, -8 + i * 4, -56 - hs(i + k, 2) * 16, -20 + i * 11, 4, 4, p.sd + i, k), 1.2, C[0], C[1], a, 1); g.restore(); g.globalAlpha = 1;
} });
X.kind('kaka_spout', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟구치는 보랏빛 가지
  var h = p.h * out(f * 5), a = f > 0.5 ? (1 - f) * 2 : 1, k = kn(V, f * p.dur, 16), i; volt(g, zig(x, y, x + (hs(1, p.sd) - 0.5) * 26, y - h, 7, 6, p.sd, k), 2.6, p.C[0], p.C[1], a, 1); for (i = 0; i < 3; i++) volt(g, zig(x, y - h * (0.25 + i * 0.2), x + (i % 2 ? 1 : -1) * 20, y - h * (0.55 + i * 0.2), 4, 4, p.sd + i, k), 1, p.C[0], p.C[1], a, 1); g.globalAlpha = 1;
} });
function kaka(sid, big) {
  var C = big ? KA.b : KA.a;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kakashi', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.3 : 1).castPose(C[1]).sfx('zap'); },
    beat: function (c) {
      var id = c.ids && c.ids[0], p = id != null && c.pos(id) || [c.cx, c.cy], x = p[0], y = p[1], a = c.a0, s = cos(a) < -0.01 ? -1 : 1, go = big ? 0.72 : 0.56;
      c.fx('kaka_trail', { x: c.o[0], y: c.o[1], x1: x, y1: y, C: C, lean: c.lite, dur: 0.7 }); c.shake(0.16).stop(0.05).light(x, y, 32, C[1], 0.7, 0.3);
      c.fx('kaka_hand', { x: x, y: y, tid: id, lx: x, ly: y, a: a, C: C, r: big ? 50 : 38, lean: c.lite, dur: big ? 0.55 : 0.46 }); c.spray(x, y - 0.2, [C[1], C[0], C[2]], big ? 14 : 10, a, 0.5, { spd: 140, up: 16, life: 0.4, size: 1.8 });
      c.fx('uf_scar', { x: c.o[0], y: c.o[1] + 0.35, a: a, len: Math.hypot(x - c.o[0], y - c.o[1]) * 16, w: 1.6, c: C[1], c2: C[0], grow: 0.16, dur: 2 });
      if (big) c.at(0.2, function () { c.sfx('zap'); [-1, 1].forEach(function (k) { c.fx('kaka_trail', { x: x - cos(a) * 1.5 - sin(a) * k * 3, y: y - sin(a) * 1.5 + cos(a) * k * 3, x1: x, y1: y, C: C, lean: 1, dur: 0.6 }); }); });
      c.at(go - 0.3, function () { c.sfx('quakeHit').fx('kaka_jaw', { x: x, y: y, tid: id, lx: x, ly: y, s: s, C: C, sz: big ? 1.12 : 1, up: big ? 30 : 0, go: 0.3, lean: c.lite, dur: big ? 0.66 : 0.56 }); });
      c.at(go, function () { var q = id != null && c.pos(id) || [x, y]; c.boom('thunder').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(C[0], big ? 0.1 : 0.07).light(q[0], q[1], 44, C[1], 0.85, 0.4); if (big) c.wash(C[2], 0.1, 0.8); c.fx('crack', { x: q[0], y: q[1] + 0.3, r: big ? 36 : 24, n: 8, c: C[1], dur: 2.2 }); if (big) [-3.4, -1.7, 1.7, 3.4].forEach(function (d, k) { c.at(0.05 + (k % 2) * 0.07, function () { c.fx('kaka_spout', { x: q[0] + d, y: q[1] + 0.2 + (k % 2) * 0.5, h: 74 - Math.abs(d) * 9, C: C, dur: 0.5 }); c.sfx('zap'); }); }); c.burst(q[0], q[1], [C[1], C[0], '#4a4238'], big ? 22 : 14, { spd: 110, up: 50, grav: 130, life: 0.6, size: 2 }); });
    } });
}


function ray(g, L, w, C, a, k, sd) {      // 앞이 +x 인 굵은 광선: 손끝에서 벌어지고 끝이 둥글다
  [[1.65, C[2], 0.3], [1.1, C[1], 1], [0.62, C[0], 1]].forEach(function (m, z) { var A = [], B = [], i, q, h; for (i = 0; i <= 7; i++) { q = i / 7; h = w * m[0] * (0.45 + 0.55 * min(1, q * 5)) * (i === 7 ? 0.45 : 1) + (hs(i + k * 9 + z, sd) - 0.5) * w * 0.2; A.push([L * q + (i === 7 ? w * 0.5 : 0), -h]); B.unshift([L * q + (i === 7 ? w * 0.5 : 0), h]); } g.globalAlpha = a * m[2]; g.fillStyle = m[1]; pts(g, A.concat(B)); g.fill(); });
}
X.kind('ub_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손바닥에서 부풀어 날아가는 빛구슬
  var C = p.C, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, q = X.ease(sg(f, p.hold, 1)), r = p.r * (0.25 + 0.75 * out(f / max(0.01, p.hold))), k = kn(V, f * p.dur, 18), i, b, px = x + p.ox + (tx - x - p.ox) * q, py = y + p.oy + (ty - y - p.oy) * q;
  g.globalAlpha = 0.28; g.fillStyle = C[2]; ell(g, px, py, r * 1.6, r * 1.6); g.fill(); g.globalAlpha = 1; g.fillStyle = C[1]; ell(g, px, py, r * 1.12, r * 1.12); g.fill(); g.fillStyle = C[0]; ell(g, px, py, r * 0.8, r * 0.8); g.fill();
  if (f < p.hold && !p.lean) for (i = 0; i < 5; i++) { b = hs(i + k, 3) * PI * 2; volt(g, zig(px + cos(b) * r * 2.6, py + sin(b) * r * 2.6, px, py, 3, 3, i + p.sd, k), 0.8, W, C[1], 0.9, 1); } g.globalAlpha = 1;
} });
X.kind('ub_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에 반쯤 묻힌 둥근 폭발. cross = 네 갈래 빛살
  var C = p.C, o = out(f * 3.2), r = p.r * o, a = f > 0.45 ? (1 - f) / 0.55 : 1, i, b, l; y += 5;
  function dome(m) { g.beginPath(); g.ellipse(x, y, r * m, r * m * 0.92, 0, PI, PI * 2); g.ellipse(x, y, r * m, r * m * 0.3, 0, 0, PI); g.closePath(); }
  if (p.cross) for (i = 0; i < 4; i++) { b = i * PI / 2; l = r * (i === 3 ? 3 : i === 1 ? 0.7 : 2.2) * (0.6 + 0.4 * o); g.save(); g.translate(x, y - r * 0.4); g.rotate(b); g.globalAlpha = a * 0.9; g.fillStyle = C[1]; pts(g, [[0, -r * 0.3], [l, 0], [0, r * 0.3]]); g.fill(); g.fillStyle = C[0]; pts(g, [[0, -r * 0.13], [l * 0.8, 0], [0, r * 0.13]]); g.fill(); g.restore(); }
  g.globalAlpha = a * 0.28; g.fillStyle = C[2]; dome(1.22); g.fill(); g.globalAlpha = a * 0.9; g.fillStyle = C[1]; dome(1); g.fill(); g.globalAlpha = a * (1 - f * 0.6); g.fillStyle = C[0]; dome(0.74 - f * 0.25); g.fill();
  g.strokeStyle = C[1]; g.lineWidth = 1.6; for (i = 0; i < 4; i++) { b = cos((i + 0.5) * PI / 4 + (V.calmN ? 0 : f * 2.4)); g.globalAlpha = a * 0.8; g.beginPath(); for (l = 0; l <= 6; l++) g[l ? 'lineTo' : 'moveTo'](x + b * r * 0.98 * sin(PI / 2 * (1 - l / 7)), y - r * 0.9 * sin(PI / 2 * l / 6)); g.stroke(); }
  if (p.jag) for (i = 0; i < 9; i++) { b = PI * (1.06 + i * 0.11); l = r * (1.35 + hs(i, p.sd) * 0.55); g.globalAlpha = a; g.fillStyle = i % 2 ? C[1] : C[0]; pts(g, [[x + cos(b - 0.09) * r * 0.97, y + sin(b - 0.09) * r * 0.9], [x + cos(b) * l, y + sin(b) * l], [x + cos(b + 0.09) * r * 0.97, y + sin(b + 0.09) * r * 0.9]]); g.fill(); }
  g.globalAlpha = a; g.strokeStyle = C[1]; g.lineWidth = 2.4 * (1 - f) + 0.4; ell(g, x, y, r * (1.2 + f * 0.7), r * (0.4 + f * 0.24)); g.stroke(); g.globalAlpha = 1;
} });


var VG = { a: ['#f4fbff', '#6cb8ff', '#2a5cff'], b: ['#fffbe0', '#ffcf38', '#ff9018'] };
X.kind('vege_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 끝으로 갈수록 넓어지는 금빛 물결과 앞으로 밀려가는 고리
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, L = Math.hypot(tx - x, ty - y + 5) + 52, a = f > 0.74 ? (1 - f) / 0.26 : 1, k = kn(V, el, 20), i, q, C = p.C, w = p.w * (0.35 + 0.65 * X.ease(sg(el, p.go - 0.16, p.go))) * (f > 0.74 ? 0.3 + 0.7 * a : 1), h = L * out(el / 0.12);
  U.frame(g, x, y - 5, Math.atan2(ty - y + 5, tx - x), function () {
    [[1.7, C[2], 0.28], [1.12, C[1], 1], [0.62, C[0], 1]].forEach(function (m, z) { var A = [], B = []; for (i = 0; i <= 8; i++) { q = i / 8; var v = w * m[0] * (0.28 + 0.8 * q) * (i === 8 ? 0.55 : 1) + (hs(i + k * 7, p.sd + z) - 0.5) * w * 0.26; A.push([h * q, -v]); B.unshift([h * q, v]); } g.globalAlpha = a * m[2]; g.fillStyle = m[1]; pts(g, A.concat(B)); g.fill(); });
    g.lineWidth = 2; for (i = 0; i < 4; i++) { q = V.calmN ? (i + 0.5) / 4 : (i / 4 + el * 1.7) % 1; g.globalAlpha = a * (1 - q * 0.5); g.strokeStyle = i % 2 ? C[0] : C[2]; ell(g, h * q, 0, w * 0.3 * (0.5 + q), w * 1.5 * (0.35 + 0.8 * q)); g.stroke(); }
    g.globalAlpha = a; g.fillStyle = C[1]; ell(g, 0, 0, w * 0.6, w * 0.75); g.fill(); g.fillStyle = C[0]; ell(g, 0, 0, w * 0.42, w * 0.52); g.fill();
  }); g.globalAlpha = 1;
} });
function vege(sid, big) {
  var C = big ? VG.b : VG.a;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'vegeta', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1).castPose(C[1]).sfx('charge'); },
    mark: function (c, e) {
      var T = e.dur, a = Math.atan2(c.cy - c.o[1], c.cx - c.o[0]), i;
      if (!big) c.fx('ub_orb', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, ox: cos(a) * 14, oy: sin(a) * 14 - 8, r: 12, hold: 0.6, C: C, lean: c.lite, dur: T });
      else for (i = -1; i <= 1; i += 2) c.fx('ub_orb', { x: c.o[0], y: c.o[1], x1: c.o[0] + cos(a) * 0.6, y1: c.o[1] + sin(a) * 0.6 - 0.5, ox: -sin(a) * i * 17 - cos(a) * 3, oy: cos(a) * i * 17 - 6, r: 8, hold: 0.62, C: C, lean: c.lite, dur: T });
      c.light(c.o[0], c.o[1], 34, C[1], 0.7, T);
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, a = Math.atan2(y - c.o[1], x - c.o[0]);
      if (!big) {
        c.boom('boom').shake(0.3).stop(0.07).flash(C[0], 0.08).light(x, y, 36, C[1], 0.75, 0.4).fx('ub_dome', { x: x, y: y, r: 42, C: C, cross: 1, dur: 0.75 }); boomBits(c, x, y, C, 16); c.fx('crack', { x: x, y: y + 0.3, r: 34, n: 9, c: C[1], dur: 2 });
        c.at(0.32, function () { c.sfx('boom').shake(0.16).fx('ub_dome', { x: x, y: y, r: 24, C: C, dur: 0.5 }); boomBits(c, x, y, C, 8); }); return;
      }
      c.fx('vege_flash', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + sin(a) * 0.6, x1: x, y1: y, w: 19, go: 0.62, C: C, dur: 1.05 }); c.boom('thunder').shake(0.25).stop(0.05).light(x, y, 44, C[1], 0.8, 0.9).streak(12, a, C[1], 0.5, 0.25);
      [0.18, 0.36].forEach(function (t, i) { c.at(t, function () { c.shake(0.16).sfx('boom').fx('gohan_burst', { x: x + (i ? 1 : -1) * 1.1, y: y + (i ? 1 : -0.6), h: 42, C: C, dur: 0.4 }); boomBits(c, x, y, C, 6); }); });
      c.at(0.72, function () { c.boom('boom').shake(0.45).stop(0.09).flash(C[0], 0.1).wash(C[1], 0.1, 0.8); c.fx('ub_dome', { x: x, y: y, r: 50, C: C, jag: 1, dur: 0.9 }); boomBits(c, x, y, C, 24); c.fx('crack', { x: x, y: y + 0.3, r: 46, n: 12, c: C[1], dur: 2.6 }); c.fx('uf_scar', { x: c.o[0] + cos(a), y: c.o[1] + sin(a) + 0.3, a: a, len: Math.hypot(x - c.o[0], y - c.o[1]) * 16, w: 4, c: C[2], c2: C[0], grow: 0.1, dur: 2.6 }); });
    } });
}
function boomBits(c, x, y, C, n) { c.burst(x, y, [C[0], C[1], '#4a4038'], n, { spd: 120, up: 70, grav: 160, life: 0.6, size: 2.2 }); }


var GH = { a: ['#fffff0', '#ffe04a', '#ff9a24'], b: ['#f2fcff', '#58c8ff', '#2468ff'] };
var DAD = [[-34, 42], [-24, 20], [-13, 10], [-16, -4], [-14, -16], [-7, -23], [-8, -29], [-18, -26], [-13, -34], [-25, -38], [-13, -42], [-22, -54], [-7, -48], [-5, -61], [3, -50], [13, -57], [10, -45], [18, -43], [12, -38], [14, -32], [6, -26], [10, -20], [24, -6], [38, -1], [47, -6], [44, 2], [48, 9], [38, 9], [22, 4], [10, -5], [9, 7], [22, 18], [21, 30], [28, 42], [14, 42], [11, 25], [-1, 18], [-12, 26], [-22, 42]];      // 무릎을 굽히고 두 손을 앞으로 내민 옆모습
X.kind('gohan_dad', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = min(1, f * 5) * (f > 0.7 ? (1 - f) / 0.3 : 1), C = p.C, e = V.calmN ? 1 : 1 + sin(f * p.dur * 14) * 0.02; g.save(); g.translate(x - p.s * 22, y - 36); g.scale(p.s * 1.12, 1.12 * e); three(g, a * 0.72, '#2456b8', C[1], function (m) { g.save(); g.scale(m, m > 1 ? 1.06 : m > 0.9 ? 1 : 0.95); pts(g, DAD); g.restore(); }); g.globalAlpha = a * 0.7; g.fillStyle = C[1]; pts(g, [[-13, 6], [9, 4], [9, 8], [-13, 11]]); g.fill(); pts(g, [[-6, -19], [2, -10], [8, -18], [3, -4]]); g.fill(); pts(g, [[4, -39], [11, -37], [5, -36.5]]); g.fill(); g.restore(); g.globalAlpha = 1;
} });
X.kind('gohan_ray', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 가닥이 꼬이며 나아가는 광선
  var el = f * p.dur, a = f > 0.66 ? (1 - f) / 0.34 : 1, L = p.len * out(el / 0.13), k = kn(V, el, 18), C = p.C, w = p.w * (p.grow ? 0.34 + 0.66 * X.ease(sg(el, 0.1, 0.28)) : 1) * (f > 0.66 ? 0.25 + 0.75 * a : 1), s, i, P, n = p.lean ? 10 : 16;
  U.frame(g, x, y - p.up, p.a, function () { ray(g, L, w, C, a, k, p.sd); for (s = -1; s <= 1; s += 2) { P = []; for (i = 0; i <= n; i++) P.push([L * i / n, s * sin(i / n * p.len / 13 - (V.calmN ? 0 : el * 20)) * w * 1.5 * min(1, i / 2)]); g.globalAlpha = a; g.fillStyle = s > 0 ? C[1] : C[2]; band(g, P, function (u) { return w * 0.2 * (1 - u * 0.4); }); g.fill(); } g.globalAlpha = a; g.fillStyle = C[1]; pts(g, [[-4, 0], [6, -w * 2], [12, -w * 0.6], [12, w * 0.6], [6, w * 2]]); g.fill(); g.fillStyle = W; ell(g, 4, 0, w * 0.6, w * 0.9); g.fill(); }); g.globalAlpha = 1;
} });
function gohan(sid, big) {
  var C = big ? GH.b : GH.a;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gohan', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1).castPose(C[1]).sfx('charge'); var a = c.a0; c.fx('ub_orb', { x: c.o[0], y: c.o[1], x1: c.o[0] + cos(a) * 0.5, y1: c.o[1] + sin(a) * 0.5 - 1, ox: cos(a) * 4, oy: -20, r: 7, hold: 0.7, C: C, lean: c.lite, dur: 0.17 }); if (big) c.fx('gohan_dad', { x: c.o[0], y: c.o[1], s: cos(a) < -0.01 ? -1 : 1, C: C, dur: 1.75 }); },
    beat: function (c, i, last) {
      var a = c.a0, L = big ? 6 : 5, ex = c.o[0] + cos(a) * L, ey = c.o[1] + sin(a) * L, w = i ? (big ? 17 : 8) : big ? 6 : 5;
      c.fx('gohan_ray', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + sin(a) * 0.6, up: i || !big ? 6 : 6, a: a, len: L * 16, w: w, grow: big && i, C: C, lean: c.lite, dur: i ? (big ? 0.95 : 0.62) : 0.36 }); c.boom('thunder').shake(i ? 0.25 : 0.16).stop(i ? 0.06 : 0.04).light(c.o[0] + cos(a) * L * 0.6, c.o[1] + sin(a) * L * 0.6, 42, C[1], 0.75, i ? 0.6 : 0.3).streak(i ? 8 : 4, a, C[1], 0.35, 0.24);
      c.hits(function (x, y) { c.spray(x, y - 0.2, [C[1], C[0], C[2]], 4, a, 0.5, { spd: 130, up: 20, life: 0.35, size: 2 }); }, 5); if (!i) return;
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.8, y: c.o[1] + sin(a) * 0.8 + 0.3, a: a, len: L * 16, w: big ? 4 : 2.4, c: C[2], c2: C[1], grow: 0.15, dur: 2.6 });
      c.at(big ? 0.46 : 0.3, function () { c.boom('boom').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.06).flash(C[0], big ? 0.1 : 0.07); if (big) c.wash(C[1], 0.1, 0.7); for (var j = 0; j < (big ? 5 : 3); j++) (function (j) { c.at(j * 0.06, function () { var q = 1 - j * 0.2; c.fx('gohan_burst', { x: c.o[0] + cos(a) * L * q, y: c.o[1] + sin(a) * L * q, h: (big ? 62 : 40) * (1 - j * 0.1), C: C, dur: 0.55 }); boomBits(c, c.o[0] + cos(a) * L * q, c.o[1] + sin(a) * L * q, C, 5); }); })(j); c.fx('crack', { x: ex, y: ey + 0.3, r: big ? 34 : 24, n: 8, c: C[1], dur: 2.2 }); });
    } });
}
X.kind('gohan_burst', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지나간 자리에서 차례로 솟는 불꽃 갈기
  var h = p.h * out(f * 3), a = f > 0.45 ? (1 - f) / 0.55 : 1; y += 5; [[1.3, p.C[2], 0.35], [1, p.C[1], 1], [0.56, p.C[0], 1]].forEach(function (m) { var w = 13 * m[0], z = h * m[0]; g.globalAlpha = a * m[2]; g.fillStyle = m[1]; pts(g, [[x - w, y], [x - w * 1.25, y - z * 0.5], [x - w * 0.5, y - z * 0.36], [x - w * 0.45, y - z * 0.82], [x, y - z * 0.5], [x + w * 0.2, y - z], [x + w * 0.55, y - z * 0.45], [x + w * 1.2, y - z * 0.66], [x + w, y], [x, y + 4 * m[0]]]); g.fill(); }); g.globalAlpha = 1;
} });


var SM = { blue: '#1d3f8f', dark: '#0f2050', red: '#d8202c', deep: '#7c0c18', hot: '#ff4a2a', pale: '#fff0dc' };
function flyer(g, k, a, sd) {      // 앞으로 뻗은 주먹(+x)과 나부끼는 망토. 가슴에는 아무것도 그리지 않는다
  g.globalAlpha = a; g.fillStyle = SM.deep; pts(g, [[8, -5], [-10, -13 - hs(k, sd) * 4], [-34, -10 + hs(k + 1, sd) * 6], [-46, -14 + hs(k + 2, sd) * 8], [-40, 0], [-44, 9 - hs(k + 3, sd) * 6], [-20, 5], [6, 2]]); g.fill(); g.fillStyle = SM.red; pts(g, [[8, -5], [-10, -11 - hs(k, sd) * 4], [-34, -7 + hs(k + 1, sd) * 6], [-24, -2], [-34, 5], [-16, 2], [6, 1]]); g.fill();
  g.fillStyle = SM.blue; pts(g, [[9, -6], [26, -5], [27, -1], [12, 0], [6, 5], [-10, 4], [-27, 3], [-28, -1], [-10, -3], [2, -6]]); g.fill(); g.fillStyle = SM.dark; pts(g, [[4, 1], [6, 5], [-10, 4], [-26, 3], [-10, 1]]); g.fill(); g.fillStyle = SM.red; pts(g, [[-20, -2], [-30, -2], [-31, 4], [-20, 3]]); g.fill(); g.fillStyle = '#f0c49c'; ell(g, 14, -8.5, 4.4, 4.2); g.fill(); ell(g, 28, -3, 3, 2.8); g.fill(); g.fillStyle = '#1a1a26'; pts(g, [[9, -9], [11, -14], [17, -13.4], [18, -10], [13, -11]]); g.fill();
}
X.kind('sup_eye', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠 있는 사람의 눈에서 나간 두 줄 빛이 땅을 긋고 지나간다
  var el = f * p.dur, up = out(el / 0.3), hx = x - p.s * 6, hy = y - 12 - 58 * up, a = f > 0.86 ? (1 - f) / 0.14 : 1, i, k = kn(V, el, 16), t = sg(el, p.t0, p.t1), on = el > p.t0 && el < p.t2, tx = p.ax * 16 + 8 + (p.bx - p.ax) * 16 * t, ty = p.ay * 16 + 8 + (p.by - p.ay) * 16 * t, w = el > p.t1 ? 1 + 1.8 * X.ease(sg(el, p.t1, p.t1 + 0.12)) : 1;
  g.save(); g.translate(hx, hy); g.scale(p.s * 1.25, 1.25); g.rotate(-0.18); flyer(g, k, a, 3); g.restore(); hx += p.s * 19; hy -= 13;
  if (el > p.t0 - 0.3 && el <= p.t0) { g.globalAlpha = 1; g.fillStyle = SM.hot; ell(g, hx, hy, 5 * sg(el, p.t0 - 0.3, p.t0), 3); g.fill(); }
  if (on) for (i = -1; i <= 1; i += 2) { [[3.4, SM.hot, 0.28], [1.5, SM.hot, 1], [0.6, SM.pale, 1]].forEach(function (m) { g.globalAlpha = m[2]; g.fillStyle = m[1]; band(g, [[hx + i * 1.6, hy], [tx + i * 5 * w, ty]], function (u) { return m[0] * w * (0.6 + u * 0.7); }); g.fill(); }); g.globalAlpha = 1; g.fillStyle = SM.pale; ell(g, tx + i * 5 * w, ty, 4.5 * w, 2.4 * w); g.fill(); }
  g.globalAlpha = 1;
} });
X.kind('sup_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 솟구쳤다가 원뿔 바람을 두르고 내리꽂힌다
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, k = kn(V, el, 18), u = sg(el, 0, 0.16), q = sg(el, 0.19, p.go), H = 170, sx = tx - p.s * 70, a = el > p.go ? 1 - sg(el, p.go, p.dur) : 1, px, py, b, i;
  if (el < 0.18) { py = y - H * u * u; g.globalAlpha = 0.8; g.fillStyle = SM.red; pts(g, [[x - 7, y + 4], [x, py], [x + 7, y + 4]]); g.fill(); g.fillStyle = SM.pale; pts(g, [[x - 2, y + 4], [x, py], [x + 2, y + 4]]); g.fill(); g.save(); g.translate(x, py); g.rotate(-PI / 2); flyer(g, k, 1, 3); g.restore(); g.globalAlpha = 1; return; }
  if (el < 0.19) return; q *= q; px = sx + (tx - sx) * q; py = ty - H + H * q; b = Math.atan2(H, tx - sx);
  U.frame(g, px, py, b, function () { g.globalAlpha = a * 0.3; g.fillStyle = '#bcd8ff'; pts(g, [[48, 0], [20, -26], [-90, -44], [-60, 0], [-90, 44], [20, 26]]); g.fill(); g.globalAlpha = a * 0.85; g.fillStyle = SM.red; pts(g, [[10, -10], [-120, -15 + hs(k, 2) * 6], [-84, 0], [-130, 13 - hs(k, 5) * 6], [10, 9]]); g.fill(); g.strokeStyle = W; g.lineWidth = 2; for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.9 - i * 0.25); ell(g, 28 - i * 22, 0, 5 + i * 2, 17 + i * 9); g.stroke(); } if (p.s < 0) g.scale(1, -1); g.scale(1.5, 1.5); flyer(g, k, a, 3); }); g.globalAlpha = 1;
} });
X.kind('sup_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 솟아오른 땅 조각과 그 둘레를 한 바퀴 긋는 두 줄 눈빛
  var el = f * p.dur, up = out(f * 4), dn = sg(f, 0.7, 1), i, b, r = p.r, h, a = 1 - dn, t = sg(el, p.t0, p.t1), an = p.a + t * PI * 2, tx, ty, q, P; y += 3;
  function rock(i) { b = i / 11 * PI * 2 + 0.2; h = (9 + hs(i, 7) * 12) * up; tx = x + cos(b) * r * 0.86; ty = y + sin(b) * r * 0.42; g.globalAlpha = a; g.fillStyle = '#3a3038'; pts(g, [[tx - 8, ty + 3], [tx - 5 + cos(b) * 7, ty - h], [tx + 4 + cos(b) * 9, ty - h * 0.8], [tx + 8, ty + 3]]); g.fill(); g.fillStyle = '#86706a'; pts(g, [[tx - 8, ty + 3], [tx - 5 + cos(b) * 7, ty - h], [tx - 1 + cos(b) * 5, ty - h * 0.75], [tx - 3, ty + 3]]); g.fill(); }
  for (i = 6; i < 11; i++) rock(i);
  if (t > 0 && t < 1) { P = []; for (i = 0; i <= 8; i++) { q = p.a + t * PI * 2 * i / 8; P.push([x + cos(q) * r, y + sin(q) * r * 0.5]); } [[3.4, SM.hot], [1.3, SM.pale]].forEach(function (m) { g.globalAlpha = 1; g.fillStyle = m[1]; band(g, P, function (u) { return m[0] * (0.2 + 0.8 * u); }); g.fill(); }); for (i = -1; i <= 1; i += 2) [[3.6, SM.hot, 0.35], [1.6, SM.hot, 1], [0.7, SM.pale, 1]].forEach(function (m) { g.globalAlpha = m[2]; g.fillStyle = m[1]; band(g, [[x + i * 2, y - 16], [x + cos(an) * r + i * 3, y + sin(an) * r * 0.5]], function () { return m[0]; }); g.fill(); }); }
  for (i = 0; i < 6; i++) rock(i); g.globalAlpha = 1;
} });
function sup(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'superman', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1.2).castPose(SM.red).sfx('swoosh'); },
    mark: function (c, e) {
      var T = e.dur, s = c.cx < c.o[0] - 0.01 ? -1 : 1, w = 2.3;
      if (big) c.fx('sup_dive', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, s: s, go: T, dur: T + 0.22 }); else c.fx('sup_eye', { x: c.o[0], y: c.o[1], s: s, ax: c.cx - s * w, ay: c.cy + 0.4, bx: c.cx + s * w, by: c.cy - 0.2, t0: T - 0.04, t1: T + 0.42, t2: T + 0.72, dur: T + 0.95 }); c.sfx(big ? 'fallWhistle' : 'charge');
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, s = x < c.o[0] - 0.01 ? -1 : 1, C = [SM.pale, SM.hot, SM.deep], i;
      if (!big) {
        c.boom('thunder').shake(0.16).stop(0.04).light(x, y, 36, SM.hot, 0.7, 0.8).fx('uf_scar', { x: x - s * 2.3, y: y + 0.4, a: Math.atan2(-0.6, s * 4.6), len: 74, w: 3, c: SM.hot, c2: SM.pale, grow: 0.42, dur: 2.8 });
        for (i = 0; i < 5; i++) (function (i) { c.at(i * 0.09, function () { c.sfx('fire').burst(x - s * 2.3 + s * 4.6 * i / 4, y + 0.3 - 0.15 * i, [SM.hot, '#ffb040', '#4a3a34'], 5, { spd: 60, up: 60, grav: 150, life: 0.5, size: 2 }); }); })(i);
        c.at(0.56, function () { c.boom('boom').shake(0.32).stop(0.07).flash(SM.hot, 0.07); c.fx('gohan_burst', { x: x + s * 2.2, y: y - 0.2, h: 56, C: C, dur: 0.6 }); c.fx('gohan_burst', { x: x + s * 1.1, y: y + 0.1, h: 34, C: C, dur: 0.5 }); boomBits(c, x + s * 2, y, C, 16); c.fx('crack', { x: x + s * 2, y: y + 0.2, r: 26, n: 8, c: SM.hot, dur: 2.2 }); }); return;
      }
      c.boom('quakeHit').shake(0.45).stop(0.09).flash(SM.pale, 0.08).light(x, y, 44, '#bcd8ff', 0.7, 0.4).ring(x, y, 46, '#dcecff', { dur: 0.4, w: 3 }).ring(x, y, 62, SM.red, { dur: 0.55, w: 2 }); c.burst(x, y, ['#86706a', '#3a3038', '#dcecff'], 24, { spd: 140, up: 90, grav: 180, life: 0.7, size: 2.6 }); c.fx('crack', { x: x, y: y + 0.3, r: 48, n: 13, c: '#1c1820', dur: 2.8 });
      c.fx('sup_ring', { x: x, y: y, r: 42, a: s > 0 ? PI : 0, t0: 0.4, t1: 0.78, dur: 1.35 }); c.at(0.4, function () { c.sfx('thunder').light(x, y, 44, SM.hot, 0.7, 0.45); });
      c.at(0.8, function () { c.boom('boom').shake(0.4).stop(0.08).flash(SM.hot, 0.09).wash(SM.hot, 0.1, 0.7); for (i = 0; i < 6; i++) { var b = i / 6 * PI * 2 + 0.4; c.fx('gohan_burst', { x: x + cos(b) * 2.6, y: y + sin(b) * 1.3, h: 34 + (i % 2) * 12, C: C, dur: 0.6 }); } boomBits(c, x, y, C, 22); });
    } });
}


var TN = { red: '#b41c24', deep: '#4c0c14', gold: '#ffc84a', C: ['#f6ffff', '#7ae6ff', '#2c9ce0'] };
function hex(g, r, a0) { g.beginPath(); for (var i = 0; i < 6; i++) g[i ? 'lineTo' : 'moveTo'](cos(a0 + i * PI / 3) * r, sin(a0 + i * PI / 3) * r); g.closePath(); }
X.kind('toni_aim', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 바깥에서 조여드는 겨눔 육각형
  var o = X.ease(sg(f, 0, 0.7)), i, r = p.r * (2 - o); g.save(); g.translate(x, y); g.scale(1, 0.62); g.strokeStyle = TN.C[1]; g.globalAlpha = min(1, f * 6) * (f > 0.9 ? (1 - f) * 10 : 1); g.lineWidth = 2; hex(g, r, o * 1.05); g.stroke(); g.lineWidth = 1.2; hex(g, r * 0.62, -o * 1.05); g.stroke(); g.fillStyle = TN.gold; for (i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); pts(g, [[r * 1.05, 0], [r * 1.35, -5], [r * 1.35, 5]]); g.fill(); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
X.kind('toni_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 활짝 편 붉은 갑옷 손과 손바닥 불빛
  var a = min(1, f * 8) * (f > 0.85 ? (1 - f) / 0.15 : 1), el = f * p.dur, rc = p.rec ? p.rec.reduce(function (m, t) { return el > t ? max(m, 1 - (el - t) / 0.12) : m; }, 0) : 0, i, s = cos(p.a) < -0.01 ? -1 : 1; U.frame(g, x, y - 6, p.a, function () { g.scale(p.sz, p.sz * s); g.translate(-rc * 5, 0); g.globalAlpha = a; g.fillStyle = TN.gold; pts(g, [[-34, -9], [-8, -13], [-2, -16], [-2, 15], [-8, 12], [-34, 8]]); g.fill(); g.fillStyle = TN.red; pts(g, [[-34, -7], [-12, -10], [-12, 9], [-34, 6]]); g.fill(); g.fillStyle = TN.deep; pts(g, [[-9, -11], [-3, -14], [-3, 13], [-9, 10]]); g.fill();
    for (i = 0; i < 4; i++) { g.save(); g.translate(-4, -11.5 + i * 6.6); g.rotate(-0.78 + i * 0.3); g.fillStyle = TN.gold; g.fillRect(0, -3, 21 - (i === 3 ? 4 : 0), 6); g.fillStyle = TN.red; g.fillRect(1, -1.9, 8, 3.8); g.fillRect(11, -1.9, 7 - (i === 3 ? 3 : 0), 3.8); g.restore(); } g.save(); g.translate(-6, 11); g.rotate(1); g.fillStyle = TN.gold; g.fillRect(0, -3.4, 15, 6.8); g.fillStyle = TN.red; g.fillRect(1.5, -2, 11, 4); g.restore();
    g.fillStyle = TN.C[1]; ell(g, 0, 1, 5, 8); g.fill(); g.fillStyle = TN.C[0]; ell(g, 1, 1, 3.2, 5.6); g.fill(); g.globalAlpha = a * 0.3; g.fillStyle = TN.C[1]; ell(g, 2, 1, 12, 15); g.fill(); }); g.globalAlpha = 1;
} });
X.kind('toni_ray', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 곧고 또렷한 빛줄기를 따라 육각 고리가 날아간다
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, L = Math.hypot(tx - x, ty - y + 6), a = f > 0.6 ? (1 - f) / 0.4 : 1, h = L * out(el / 0.07), i, q, w = p.w * (0.25 + 0.75 * a), C = TN.C;
  U.frame(g, x, y - 6, Math.atan2(ty - y + 6, tx - x), function () { [[2, C[2], 0.28], [1.15, C[1], 1], [0.62, C[0], 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; pts(g, [[0, -w * m[0]], [h, -w * m[0]], [h + w * m[0], 0], [h, w * m[0]], [0, w * m[0]]]); g.fill(); }); for (i = 0; i < p.n; i++) { q = V.calmN ? (i + 0.5) / p.n : u01(f * 1.5 - i * 0.13); if (!q || q >= 1) continue; g.save(); g.translate(h * q, 0); g.scale(0.42, 1); g.globalAlpha = a; g.strokeStyle = C[0]; g.lineWidth = 2; hex(g, w * 2 + 5, PI / 6); g.stroke(); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('toni_pop', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 육각으로 퍼지는 폭발과 튀어 오르는 육각 조각
  var o = out(f * 3), a = f > 0.4 ? (1 - f) / 0.6 : 1, i, b, d, C = TN.C; g.save(); g.translate(x, y - p.r * 0.2); g.scale(1, 0.8); [[1.25, C[2], 0.3], [1, C[1], 0.95], [0.68 - f * 0.3, C[0], 1]].forEach(function (m, z) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; hex(g, p.r * o * m[0], PI / 6 + z * 0.1 + f * 0.5); g.fill(); }); g.strokeStyle = TN.gold; g.lineWidth = 3 * (1 - f) + 0.3; g.globalAlpha = a; hex(g, p.r * (0.9 + o * 0.75), PI / 6 - f * 0.4); g.stroke();
  for (i = 0; i < p.n; i++) { b = i / p.n * PI * 2 + 0.3; d = p.r * (0.7 + o * (0.7 + hs(i, p.sd) * 0.6)); g.save(); g.translate(cos(b) * d, sin(b) * d - sin(PI * f) * 16); g.fillStyle = i % 2 ? C[1] : TN.gold; hex(g, 4.6 * (1 - f * 0.6), f * 5 + i); g.fill(); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
X.kind('toni_dart', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어깨에서 떠올라 휘어 내려가는 작은 유도탄
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, P = [], i, q; function at(q) { var m = 1 - q; return [m * m * x + 2 * m * q * p.mx + q * q * tx, m * m * (y - 14) + 2 * m * q * p.my + q * q * ty]; } for (i = 0; i <= 5; i++) P.push(at(max(0, f - i * 0.07))); if (f < 0.04) return; g.globalAlpha = 0.6; g.fillStyle = '#ffb060'; band(g, P, function (u) { return 3 * (1 - u); }); g.fill(); g.globalAlpha = 1; q = Math.atan2(P[0][1] - P[1][1], P[0][0] - P[1][0]); U.frame(g, P[0][0], P[0][1], q, function () { g.fillStyle = TN.gold; pts(g, [[8, 0], [2, -3.2], [-6, -3.2], [-9, -5], [-9, 5], [-6, 3.2], [2, 3.2]]); g.fill(); g.fillStyle = TN.red; g.fillRect(-5, -1.8, 7, 3.6); });
} });
function toni(sid, big) {
  var C = TN.C;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'toni', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1).castPose(C[1]).sfx('charge'); },
    mark: function (c, e) {
      var T = e.dur, a = Math.atan2(c.cy - c.o[1], c.cx - c.o[0]), i; c.am = a; c.fx('toni_aim', { x: c.cx, y: c.cy, r: big ? 34 : 26, dur: T + 0.08 }); if (!big) { c.fx('toni_hand', { x: c.o[0] + cos(a) * 1.1, y: c.o[1] + sin(a) * 1.1, a: a, sz: 1, rec: [T, T + 0.15, T + 0.3, T + 0.58], dur: T + 0.95 }); return; }
      for (i = 0; i < (c.lite ? 5 : 8); i++) (function (i) { var b = i * 2.4, r = 0.8 + (i % 3) * 0.7, px = c.cx + cos(b) * r, py = c.cy + sin(b) * r * 0.8, d = T - 0.3 + i * 0.045; c.at(d, function () { c.fx('toni_dart', { x: c.o[0], y: c.o[1], x1: px, y1: py, mx: (c.o[0] * 0.55 + px * 0.45) * 16 + 8 + ((i % 4) - 1.5) * 26 * -sin(a), my: min(c.o[1], py) * 16 - 46 - (i % 3) * 18, dur: 0.32 }); if (i % 3 === 0) c.sfx('swoosh'); }); c.at(d + 0.31, function () { c.fx('toni_pop', { x: px, y: py, r: 13, n: 3, dur: 0.36 }); c.burst(px, py, ['#ffb060', TN.gold, '#4a4038'], 4, { spd: 80, up: 40, grav: 150, life: 0.4, size: 2 }); if (i % 2 === 0) c.sfx('boom').shake(0.12); }); })(i);
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, a = c.am == null ? c.a0 : c.am, hx = c.o[0] + cos(a) * 1.2, hy = c.o[1] + sin(a) * 1.2, f = big ? 0.72 : 0.58;
      if (!big) [0, 0.15, 0.3].forEach(function (t, i) { c.at(t, function () { c.sfx('thunder').shake(0.14).fx('toni_ray', { x: hx, y: hy, x1: x + (i - 1) * 0.7, y1: y + (i % 2 ? -0.5 : 0.3), w: 3.4, n: 2, dur: 0.2 }); c.fx('toni_pop', { x: x + (i - 1) * 0.7, y: y + (i % 2 ? -0.5 : 0.3), r: 17, n: 3, dur: 0.35 }); }); });
      else { c.boom('boom').shake(0.25).stop(0.05).light(x, y, 40, '#ffb060', 0.7, 0.4); c.at(f - 0.24, function () { c.sfx('charge').fx('toni_core', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + sin(a) * 0.7, a: a, dur: 0.95 }); }); }
      if (!big) c.stop(0.04).light(x, y, 34, C[1], 0.7, 0.4);
      c.at(f, function () {
        c.boom('thunder').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(C[0], big ? 0.1 : 0.07).light(x, y, 44, C[1], 0.8, 0.5).streak(big ? 12 : 6, a, C[1], 0.4, 0.25); if (big) c.wash(C[1], 0.1, 0.7);
        c.fx('toni_ray', { x: big ? c.o[0] + cos(a) * 0.7 : hx, y: big ? c.o[1] + sin(a) * 0.7 : hy, x1: x, y1: y, w: big ? 14 : 7, n: big ? 5 : 3, dur: big ? 0.75 : 0.42 }); c.fx('uf_scar', { x: hx, y: hy + 0.3, a: a, len: Math.hypot(x - hx, y - hy) * 16, w: big ? 3.4 : 2, c: C[2], c2: C[1], grow: 0.06, dur: 2.4 });
        c.at(0.08, function () { c.boom('boom').fx('toni_pop', { x: x, y: y, r: big ? 46 : 31, n: big ? 10 : 6, dur: big ? 0.8 : 0.6 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 42 : 28, n: big ? 11 : 8, c: C[1], dur: 2.4 }); boomBits(c, x, y, [C[0], C[1]], big ? 22 : 14); });
      });
    } });
}
X.kind('toni_core', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빛줄기의 입구: 세 도막 고리가 돌며 조인다
  var el = f * p.dur, o = out(el / 0.22), a = min(1, f * 8) * (f > 0.75 ? (1 - f) * 4 : 1), i, r = 40 - 18 * o, k = V.calmN ? 0 : el * 5; U.frame(g, x, y - 6, p.a, function () { g.scale(0.5, 1); [[TN.deep, 9], [TN.gold, 6], [TN.C[1], 2.2]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = a; for (i = 0; i < 3; i++) { g.beginPath(); g.arc(0, 0, r, k + i * PI * 2 / 3, k + i * PI * 2 / 3 + 1.6); g.stroke(); } }); g.fillStyle = TN.C[1]; g.globalAlpha = a * 0.35; ell(g, 0, 0, r * o, r * o); g.fill(); g.globalAlpha = a; g.fillStyle = TN.C[0]; ell(g, 0, 0, 12 * o, 12 * o); g.fill(); }); g.globalAlpha = 1;
} });

gwang('w_gwanggaeto', false); gwang('w_gwanggaeto_x', true); minato('w_minato', false); minato('w_minato_x', true);
zen('w_zenitsu', false); zen('w_zenitsu_x', true); kaka('w_kakashi', false); kaka('w_kakashi_x', true);
vege('w_vegeta', false); vege('w_vegeta_x', true); gohan('w_gohan', false); gohan('w_gohan_x', true); sup('w_superman', false); sup('w_superman_x', true); toni('w_toni', false); toni('w_toni_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }

function blob(g, r, w, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.82 + 0.3 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr * w, sin(an) * rr); } g.closePath(); }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }

function three(g, a, core, rim, path) { g.globalAlpha = a * 0.26; g.fillStyle = rim; path(1.18); g.fill(); g.globalAlpha = a; path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function al(g, v) { g.globalAlpha = v; }
function pl(g, P, m) { m = m || 1; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] * m, P[i][1] * m); g.closePath(); }

function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }


[false,true].forEach(function(big){
  X.reg(DS.wiUlt('yisunsin',big),{tier:big?5:4,guest:'yisunsin',own:1,
    motion:big?'열두 척이 번갈아 쏜다':'',
    cast:function(c){con(c);DS.tideFleet.start(c,big);},
    pulse:function(c){DS.tideFleet.hit(c,false);},
    beat:function(c,i,last){DS.tideFleet.hit(c,last);},
    cancel:function(c){DS.tideFleet.cancel(c);}
  });
});



var HU = { s: '#5fb84a', d: '#0e2a0c', k: '#1d4a18', l: '#c8ff9a', r: '#8a7a64', R: '#3a3028', u: '#d8c8a8' };
X.kind('hunk_body', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥근 어깨 두 덩이 · 짧은 목과 찌푸린 머리 · 가운데로 모여 맞잡은 주먹 (p.hit 에 땅에 닿는다)
  var h0 = p.hit, k = u01(f / h0), sw = k * k, a = f < h0 + 0.08 ? min(1, f / 0.1) : u01(1 - (f - h0 - 0.08) / 0.25), S = p.big ? 0.9 : 0.8, fy = -72 + 68 * sw, sh = -48 + 10 * sw, hy = sh - 13, i;
  if (a <= 0) return;

  var P = [function () { g.moveTo(-24, sh - 4); g.quadraticCurveTo(0, sh - 13, 24, sh - 4); g.lineTo(15, sh + 24); g.quadraticCurveTo(0, sh + 31, -15, sh + 24); g.closePath(); },
    function () { g.ellipse(0, hy, 9, 9.5, 0, 0, PI * 2); },
    function () { g.ellipse(-24, sh, 15, 13, -0.3, 0, PI * 2); }, function () { g.ellipse(24, sh, 15, 13, 0.3, 0, PI * 2); },
    function () { g.ellipse(0, fy, 15, 11, 0, 0, PI * 2); }];
  [-1, 1].forEach(function (d) { P.push(function () { var c = (36 - 18 * sw) * d, m = (sh + fy) / 2, w0 = 10, w1 = 7.5; g.moveTo(d * (24 + w0), sh + 2); g.quadraticCurveTo(c + d * w0, m, d * (8 + w1), fy - 2); g.lineTo(d * (8 - w1), fy - 6); g.quadraticCurveTo(c - d * w0, m, d * (24 - w0), sh + 4); g.closePath(); }); });
  frame(g, x - 6, y, 0, function () {
    g.scale(S, S); g.lineJoin = 'round';
    for (i = 0; i < 3; i++) P.forEach(function (fn) { g.beginPath(); fn(); if (i < 2) { al(g, i ? a : a * 0.26); g.strokeStyle = HU.l; g.lineWidth = i ? 5 : 11; g.stroke(); } else { al(g, a); g.fillStyle = HU.k; g.fill(); } });
    al(g, a * 0.7); g.fillStyle = HU.s; g.beginPath(); g.ellipse(-26, sh - 4, 9, 5, -0.4, 0, PI * 2); g.moveTo(35, sh - 4); g.ellipse(26, sh - 4, 9, 5, 0.4, 0, PI * 2); g.moveTo(-4, fy - 4); g.ellipse(-7, fy - 4, 5, 3, 0, 0, PI * 2); g.fill(); al(g, a);
    g.strokeStyle = HU.s; g.lineWidth = 2; g.beginPath(); g.arc(-24, sh + 2, 10, 3.6, 5.2); g.moveTo(14, sh - 7); g.arc(24, sh + 2, 10, 4.2, 5.8); g.moveTo(-12, sh + 8); g.quadraticCurveTo(0, sh + 14, 12, sh + 8); g.moveTo(0, sh + 6); g.lineTo(0, sh + 22); g.moveTo(-9, fy - 2); g.lineTo(9, fy - 2); g.moveTo(-3, fy - 10); g.lineTo(-3, fy + 6); g.moveTo(3, fy - 10); g.lineTo(3, fy + 6); g.stroke();
    g.strokeStyle = HU.d; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-7, hy - 4); g.lineTo(-1, hy - 1); g.lineTo(1, hy - 1); g.lineTo(7, hy - 4); g.stroke();
    g.fillStyle = HU.l; g.fillRect(-5.5, hy - 0.5, 3.5, 1.6); g.fillRect(2, hy - 0.5, 3.5, 1.6); g.fillRect(-3, hy + 4, 6, 1.4);
  });
  al(g, 1);
} });
X.kind('hunk_quake', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 접시처럼 꺼지는 땅과 둘레에서 솟는 바위판
  var R = p.r, n = p.n, i, an, k, h, a = X.env(f, 0.02, 0.35), ring = out(f / 0.3);
  g.globalAlpha = a; g.fillStyle = '#1a140e'; g.beginPath(); g.ellipse(x, y + 4, R * 0.62 * ring, R * 0.26 * ring, 0, 0, PI * 2); g.fill();
  g.strokeStyle = HU.u; g.lineWidth = 2; g.globalAlpha = a * 0.8; g.beginPath(); g.ellipse(x, y + 3, R * 0.62 * ring, R * 0.26 * ring, 0, PI, PI * 2); g.stroke();
  g.globalAlpha = a * 0.5 * (1 - f); g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, R * 1.3 * ring, R * 0.6 * ring, 0, 0, PI * 2); g.stroke();
  for (i = 0; i < n; i++) {
    an = (i + 0.5) / n * PI * 2; k = R * (0.75 + 0.2 * hs(i, p.sd + 3)); h = (p.big ? 24 : 16) * sin(PI * u01((f - i * 0.01) / 0.6)) * (0.7 + hs(i + 9, p.sd) * 0.6);
    if (h <= 0.2) continue;
    frame(g, x + cos(an) * k * ring, y + 4 + sin(an) * k * 0.45 * ring - h * 0.5, (cos(an) > 0 ? 1 : -1) * (0.4 + hs(i, p.sd + 1) * 0.5), function () {
      g.scale(1.5, 1.5); three(g, a, HU.R, HU.r, function (m) { pl(g, [[-7, 4], [-6, -6], [4, -9], [8, 0], [3, 6]], m); });
    });
  }
  g.globalAlpha = 1;
} });
function hunk(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.42, 0.64, 1.02], w: [0.28, 0.28, 0.44], k: U.km.hunkx, desc: '양 주먹으로 땅을 세 번 내리쳐 둘레 2칸 적에게 모두 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 부수면서 계산도 한다.' }
    : { beats: [0.44, 0.82], w: [0.55, 0.45], k: U.km.hunk, desc: '땅을 두 번 내리쳐 둘레 2칸 적에게 모두 230%. 한 칸 밀어낸다. 땅이 먼저 항복한다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'hunk', own: 1,
    cast: function (c) {
      con(c); c.dim(last(B) + 0.5).castPose(HU.s).sfx('taunt');
      if (!c.calm) c.pose('hop', B[0] - 0.04, big ? 9 : 7);
      c.light(c.ux, c.uy, 30, HU.s, 0.5, B[0]);
      c.fx('hunk_body', { x: c.ux, y: c.uy, big: big, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 });
    },
    beat: function (c, i, isLast) {
      var s = isLast ? (big ? 1.35 : 1.15) : 1;
      if (!isLast) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('hunk_body', { x: c.ux, y: c.uy, big: big, hit: gap / (gap + 0.3), dur: gap + 0.3 }); });
      c.fx('hunk_quake', { x: c.ux, y: c.uy, r: (isLast ? 56 : 40) * (big ? 1.1 : 1), n: isLast ? (c.lite ? 6 : 11) : (c.lite ? 4 : 7), big: isLast, dur: isLast ? 1.3 : 0.7 });
      c.boom('quakeHit').shake(isLast ? (big ? 0.5 : 0.32) : 0.18).stop(isLast ? 0.06 : 0.02).light(c.ux, c.uy, 40 * s, HU.u, 0.6, 0.3);
      c.hits(function (tx, ty) { c.burst(tx, ty, [HU.r, HU.u, HU.R], c.lite ? 3 : 6, { spd: 40, up: 70, life: 0.6, grav: 170, size: 2 }); }, 8);
      if (isLast) { c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 40 : 30, n: 8, c: HU.R, dur: 2.2 }); if (big) c.wash(HU.d, 0.08, 0.7); }
    } });
}
U.km = U.km || {}; U.km.hunk = 1.085; U.km.hunkx = 1.125;
hunk('w_hunk', false); hunk('w_hunk_x', true);



var AK = { c: '#2a0e08', h: '#ff5a14', g: '#ffd25a', m: '#c8300e', s: '#4a3a3a' };
X.kind('akainu_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sw = out(f * 2), a = X.env(f, 0.05, 0.15);
  frame(g, x + p.s * 6, y - 8, 0, function () {
    al(g, a); mfist(g, 8 * sw + 0.1, p.sd, 0, V.calmN ? 0 : time);
  });
  al(g, 1);
} });
function mfist(g, r, sd, k, t) {
  var i, an, dy;
  g.fillStyle = AK.c; blob(g, r, 1.15, sd, k); g.fill();
  g.strokeStyle = AK.h; g.lineWidth = r * 0.16; g.beginPath(); for (i = 0; i < 4; i++) { an = hs(i, sd) * PI * 2; g.moveTo(cos(an) * r * 0.1, sin(an) * r * 0.1); g.lineTo(cos(an + 0.3) * r * 0.55, sin(an + 0.3) * r * 0.55); g.lineTo(cos(an) * r * 0.95, sin(an) * r * 0.95); } g.stroke();
  g.fillStyle = AK.g; blob(g, r * 0.3, 1.1, sd + 3, k); g.fill();
  g.fillStyle = AK.h; for (i = 0; i < 3; i++) { dy = (t * 2 + i / 3) % 1; g.beginPath(); g.arc((i - 1) * r * 0.5, r * 0.8 + dy * r * 1.4, r * 0.14 * (1 - dy * 0.5), 0, PI * 2); g.fill(); }
}
X.kind('akainu_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.4), sx = x - 50, sy = y - 110, bx = sx + 50 * q, by = sy + 106 * q * q;
  if (q >= 1) return;
  al(g, 0.8); g.strokeStyle = AK.h; g.lineWidth = 8; g.beginPath(); g.moveTo(sx + 35 * q, sy + 53 * q * q); g.lineTo(bx, by); g.stroke();
  al(g, 1); frame(g, bx, by, 0, function () { mfist(g, p.big ? 15 : 12, p.sd, 0, V.calmN ? 0 : time); });
} });
X.kind('akainu_pool', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, R = p.r * out(f / 0.3), t = V.calmN ? 0 : time, i, an, rr;
  g.save(); g.translate(x, y + 4);
  al(g, a); g.fillStyle = AK.h; blob(g, R, 2.2, p.sd + 1, Math.floor(t * 3)); g.fill(); g.fillStyle = AK.g; blob(g, R * 0.45, 2.3, p.sd + 2, Math.floor(t * 4)); g.fill();
  g.fillStyle = AK.c; for (i = 0; i < (p.lean ? 3 : 7); i++) { an = hs(i, p.sd) * PI * 2 + t * 0.4; rr = R * (0.4 + 0.5 * hs(i + 9, p.sd)); g.fillRect(cos(an) * rr * 2 - 4, sin(an) * rr * 0.8 - 2, 8, 4); }
  g.restore(); al(g, 1);
} });
X.kind('akainu_erupt', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var fall = u01((f - 0.35) / 0.45), H = p.h * out(f / 0.2) * (1 - fall * fall), w = p.w, a = f < 0.8 ? 1 : (1 - f) / 0.2, wb = V.calmN ? 0 : sin(time * 12) * w * 0.3;
  if (H < 2) return;
  frame(g, x, y + 2, 0, function () {
    three(g, a, AK.m, AK.h, function (m) { var v = w * m; g.beginPath(); g.moveTo(-v * 1.3, 4); g.bezierCurveTo(-v * 0.3 + wb, -H * 0.35, -v - wb, -H * 0.7, -v * 0.7, -H); g.lineTo(v * 0.7, -H); g.bezierCurveTo(v + wb, -H * 0.7, v * 0.3 - wb, -H * 0.35, v * 1.3, 4); g.closePath(); });
    al(g, a);
    g.translate(0, -H - w * 0.4); mfist(g, w * 1.1, p.sd, 0, V.calmN ? 0 : time);
  });
  al(g, 1);
} });
function akainu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.42, 0.6, 0.78, 1.12], w: [0.18, 0.18, 0.18, 0.46], k: U.km.akainux, desc: '용암 주먹 셋을 쏟고 땅을 녹여 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' }
    : { beats: [0.42, 0.78], w: [0.42, 0.58], k: U.km.akainu, desc: '끓는 주먹으로 땅을 두 번 쳐 녹이며 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akainu', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(AK.h).sfx('fireRoar').light(c.ux, c.uy, 30, AK.h, 0.6, B[0]); if (!c.calm) c.pose('back', B[0] - 0.05, big ? 5 : 3); c.fx('akainu_arm', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: B[0] + 0.1 }); },
    beat: function (c, i, L) {
      var R = [];
      c.hits(function (tx, ty) { R.push([tx, ty]); }, 8);
      if (big && !L) { R.forEach(function (t, k) { if (k % 3 === i % 3 || R.length < 3) c.fx('akainu_meteor', { x: t[0], y: t[1], big: 1, dur: 0.75 }); }); c.boom('meteorHit').shake(0.18); return; }
      c.boom(L ? 'meteorHit' : 'fireRoar').shake(L ? (big ? 0.5 : 0.3) : 0.18).stop(L ? 0.06 : 0.02).light(c.ux, c.uy, L ? 48 : 34, AK.h, 0.7, 0.4);
      c.fx('akainu_pool', { x: c.ux, y: c.uy, r: L ? (big ? 30 : 24) : 16, lean: c.lite, dur: L ? 1.6 : 0.9 });
      if (L) { c.fx('akainu_erupt', { x: c.ux + (c.dx < -0.01 ? -1 : 1) * 0.6, y: c.uy, h: big ? 70 : 54, w: big ? 11 : 9, dur: 1.2 }); if (big) c.wash(AK.m, 0.09, 0.8); c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 40 : 30, n: 7, c: AK.h, dur: 2 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AK.h, AK.g, AK.s], c.lite ? 3 : 6, { spd: 40, up: 60, life: 0.6, grav: 150, size: 2 }); }, 8);
    } });
}
U.km.akainu = 1.06; U.km.akainux = 1.15;
akainu('w_akainu', false); akainu('w_akainu_x', true);



var KI = { core: '#ffffff', rim: '#ffe86a', glow: '#fff6c0', hot: '#ffb020', deep: '#a8741a' };
X.kind('kizaru_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빛의 한 획: 맞은 이들 사이를 꺾여 지나가는 굵은 빛 띠 (앞머리는 굵고 꼬리는 식는다)
  var P = p.pts.map(function (t) { return [t[0] * 16 + 8, t[1] * 16 + 2]; }), n = P.length - 1, q = out(f / 0.22) * n, a = f < 0.45 ? 1 : (1 - f) / 0.55, Q = [], i, k;
  for (i = 0; i <= n && i <= q; i++) Q.push(P[i]);
  k = q - Math.floor(q); if (Math.floor(q) < n) Q.push([P[Math.floor(q)][0] + (P[Math.floor(q) + 1][0] - P[Math.floor(q)][0]) * k, P[Math.floor(q)][1] + (P[Math.floor(q) + 1][1] - P[Math.floor(q)][1]) * k]);
  if (Q.length < 2) return;
  three(g, a, KI.core, KI.rim, function (m) { band(g, Q, function (t) { return (1 + p.w * (0.3 + 0.7 * t)) * m; }); });
  var e = Q[Q.length - 1]; g.globalAlpha = a; g.fillStyle = KI.core; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2, rr = i % 2 ? 4 : p.w * 2.2; g[i ? 'lineTo' : 'moveTo'](e[0] + cos(an) * rr, e[1] + sin(an) * rr); } g.fill();
  g.globalAlpha = 1;
} });
X.kind('kizaru_finger', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.1, 0.2), r = 3 + 3.5 * out(f * 2), i;
  frame(g, x + p.s * 6, y - 14, V.calmN ? 0 : time * 2, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = KI.glow; g.beginPath(); g.arc(0, 0, r * 1.5, 0, PI * 2); g.fill();
    g.globalAlpha = a; g.fillStyle = KI.rim; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2, rr = i % 2 ? r * 0.3 : r; g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); g.fill(); g.fillStyle = KI.core; g.fillRect(-1.2, -1.2, 2.4, 2.4);
  });
  g.globalAlpha = 1;
} });
X.kind('kizaru_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h0 = p.hit || 0.42, form = out(f / (h0 * 0.7)), dn = u01((f - h0 * 0.7) / (h0 * 0.3)), H = 70, yy = y - 18 - (1 - dn) * 60, a = f < h0 + 0.15 ? 1 : max(0, 1 - (f - h0 - 0.15) / 0.3), w = 7 * form;
  frame(g, x, yy, 0, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = KI.glow; g.beginPath(); g.moveTo(0, 16); g.lineTo(-w * 2.6, -H * 0.3); g.lineTo(0, -H - 10); g.lineTo(w * 2.6, -H * 0.3); g.closePath(); g.fill();
    g.globalAlpha = a; g.fillStyle = KI.rim; g.beginPath(); g.moveTo(0, 14); g.lineTo(-w, -H * 0.4); g.lineTo(-w * 0.8, -H); g.lineTo(w * 0.8, -H); g.lineTo(w, -H * 0.4); g.closePath(); g.fill();
    g.fillStyle = KI.core; g.beginPath(); g.moveTo(0, 10); g.lineTo(-w * 0.4, -H * 0.4); g.lineTo(0, -H + 4); g.lineTo(w * 0.4, -H * 0.4); g.closePath(); g.fill();
    g.fillStyle = KI.hot; g.fillRect(-w * 2, -H - 4, w * 4, 3); g.fillRect(-1.5, -H - 16, 3, 13);
  });
  if (dn >= 1) { var k = u01((f - h0) / 0.4); if (k < 1) { g.globalAlpha = (1 - k) * 0.8; g.strokeStyle = KI.rim; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 2, 10 + k * 40, 4 + k * 16, 0, 0, PI * 2); g.stroke(); } }
  g.globalAlpha = 1;
} });
function kizaru(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return;
  var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kizaru', own: 1,
    cast: function (c) {
      con(c); var s = c.dx < -0.01 ? -1 : 1; c.s0 = s;
      c.dim(last(B) + 0.7).castPose(KI.rim).sfx('holy');
      if (!c.calm) c.pose('rise', 0.25, big ? 5 : 3);
      c.fx('kizaru_finger', { x: c.ux, y: c.uy, s: s, dur: last(B) + 0.5 }); c.light(c.ux, c.uy, 26, KI.rim, 0.5, 0.4);
      if (big) c.fx('kizaru_blade', { x: c.cx, y: c.cy, hit: (last(B) + 0.02) / (last(B) + 1), dur: last(B) + 1 });
    },
    beat: function (c, i, isLast) {
      var T = [[c.ux, c.uy - 0.5]], o = [c.ux, c.uy];
      c.hits(function (tx, ty) { T.push([tx, ty]); }, 6);
      if (isLast) T = [[o[0], o[1] - 0.5], [c.cx + c.dx * 6, c.cy + c.dy * 6 - 0.5]];
      else { T = T.slice(0, 1).concat(T.slice(1).sort(function (a, b) { return (i % 2 ? -1 : 1) * (a[1] - b[1]); })); if (T.length < 3) T.push([c.cx + (i % 2 ? -1 : 1) * 1.2, c.cy - 1.2]); }
      c.fx('kizaru_bolt', { x: c.cx, y: c.cy, pts: T, w: isLast ? (big ? 10 : 8) : 5, dur: isLast ? 0.7 : 0.5 });
      c.sfx('zap').light(c.cx, c.cy, isLast ? 48 : 32, KI.rim, 0.7, 0.25).shake(isLast ? (big ? 0.36 : 0.22) : 0.12);
      if (isLast) { c.stop(big ? 0.05 : 0.03); c.boom('holy'); if (big) c.flash(KI.glow, 0.08); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 30 : 22, n: 6, c: KI.rim, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [KI.rim, KI.core, KI.hot], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.35 }); }, 8);
    } });
}
kizaru('w_kizaru', false); kizaru('w_kizaru_x', true);



var SG = { gold: '#ffd24a', rim: '#fff0a8', deep: '#b87a14', core: '#fffbe8', dark: '#5a3a08' };
var SGB = [[-34, -4], [-22, -16], [-8, -19], [8, -19], [22, -16], [34, -4], [31, 14], [20, 22], [11, 31], [0, 25], [-11, 31], [-20, 22], [-31, 14]];
X.kind('sengoku_giant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에 서는 빛의 거인: 머리 둘레의 빛 · 넓은 어깨 · 아래로 풀리는 끝 (가운데를 기준으로 그려 아래가 잘리지 않는다)
  var up = out(f / 0.25), a = f < 0.75 ? min(1, f / 0.12) : (1 - f) / 0.25, S = (p.big ? 1.3 : 1.05) * up, pu = V.calmN ? 0 : sin(time * 6) * 0.03, i;
  frame(g, x - p.s * 10, y - 22 * S, 0, function () {
    g.scale(S * (1 + pu), S * (1 + pu));
    g.globalAlpha = a * 0.18; g.fillStyle = SG.rim; for (i = 0; i < 7; i++) { var an = -PI / 2 + (i - 3) * 0.32; fp(g, [0, -10, cos(an - 0.06) * 80, sin(an - 0.06) * 80, cos(an + 0.06) * 80, sin(an + 0.06) * 80], SG.rim); }
    three(g, a * 0.85, SG.deep, SG.gold, function (m) { pl(g, SGB, m); });
    three(g, a * 0.9, SG.deep, SG.gold, function (m) { g.beginPath(); g.arc(0, -30 * m, 11 * m, 0, PI * 2); });
    g.globalAlpha = a; g.strokeStyle = SG.rim; g.lineWidth = 2; g.beginPath(); g.arc(0, -30, 18, 0, PI * 2); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(0, -30, 23, 0, PI * 2); g.stroke();
  });
  g.globalAlpha = 1;
} });
X.kind('sengoku_palm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), dx = t[0] - x, dy = t[1] - y, D = Math.sqrt(dx * dx + dy * dy) || 1, go = out(f / 0.22), L = (D + 10) * go, a = f < 0.4 ? 1 : (1 - f) / 0.6, s = p.big ? 2 : 1.6, i, k;
  frame(g, x, y - 8, Math.atan2(dy, dx), function () {
    g.globalAlpha = a * 0.3; g.fillStyle = SG.rim; g.beginPath(); g.moveTo(0, -4 * s); g.lineTo(L, -16 * s); g.lineTo(L, 16 * s); g.lineTo(0, 4 * s); g.closePath(); g.fill();
    g.save(); g.translate(L, 0); g.scale(s, s);
    g.globalAlpha = a * 0.3; g.fillStyle = SG.rim; g.beginPath(); g.ellipse(0, 0, 18, 22, 0, 0, PI * 2); g.fill();
    function hand(m) {
      g.beginPath(); g.moveTo(-7 * m, 12 * m); g.lineTo(-7 * m, -6 * m);
      for (var q = 0; q < 4; q++) { var fx0 = -7 * m + q * 3.6 * m, h = (q === 1 || q === 2 ? 19 : 16) * m; g.lineTo(fx0, -h + 2 * m); g.quadraticCurveTo(fx0 + 1.8 * m, -h - 1.4 * m, fx0 + 3.4 * m, -h + 2 * m); g.lineTo(fx0 + 3.4 * m, -6 * m); }
      g.lineTo(7.4 * m, -2 * m); g.lineTo(12 * m, -6 * m); g.quadraticCurveTo(15 * m, -4 * m, 12 * m, 0); g.lineTo(7.4 * m, 6 * m); g.lineTo(6 * m, 12 * m); g.closePath();
    }
    g.globalAlpha = a; g.fillStyle = SG.deep; hand(1.18); g.fill(); g.fillStyle = SG.gold; hand(1); g.fill();
    g.fillStyle = SG.core; g.beginPath(); g.ellipse(0, 3, 4, 5, 0, 0, PI * 2); g.fill();
    g.restore();
    for (i = 0; i < 3; i++) { k = u01((f - 0.18 - i * 0.08) / 0.45); if (k <= 0 || k >= 1) continue; g.globalAlpha = (1 - k) * a; g.strokeStyle = i ? SG.gold : SG.core; g.lineWidth = 3 - i * 0.6; g.beginPath(); g.ellipse(L + 10 + k * 26, 0, 6 + k * 8, (14 + k * 22) * s, 0, 0, PI * 2); g.stroke(); }
  });
  g.globalAlpha = 1;
} });
function sengoku(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return;
  var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sengoku', own: 1,
    cast: function (c) {
      con(c); c.s0 = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang; c.o = [c.ux, c.uy];
      c.dim(last(B) + 0.6).castPose(SG.gold).sfx('holy'); if (!c.calm) c.pose('rise', 0.3, big ? 5 : 3);
      c.fx('sengoku_giant', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: last(B) + 0.9 }); c.light(c.ux, c.uy, 40, SG.gold, 0.6, 0.6);
    },
    beat: function (c, i, isLast) {
      if (!isLast) { c.boom('holy'); c.ring(c.ux, c.uy, 24, SG.gold, { dur: 0.4 }); c.burst(c.ux, c.uy - 0.4, [SG.gold, SG.rim, SG.core], c.lite ? 4 : 8, { spd: 30, up: 40, life: 0.6, grav: -20 }); return; }
      var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null, x = p ? p[0] : c.cx, y = p ? p[1] : c.cy;
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.fx('sengoku_palm', { x: c.o[0], y: c.o[1], tid: id, lx: x, ly: y, big: big, dur: big ? 1 : 0.8 });
      c.boom('shieldSlam').shake(big ? 0.45 : 0.28).stop(big ? 0.07 : 0.04).light(x, y, 46, SG.rim, 0.8, 0.4);
      if (big) { c.flash(SG.rim, 0.08); c.wash(SG.deep, 0.08, 0.8); }
      c.spray(x, y - 0.2, [SG.gold, SG.rim, SG.core], c.lite ? 6 : 12, c.a0, 0.6, { spd: 130, up: 20, life: 0.5, size: 2 });
    } });
}
sengoku('w_sengoku', false); sengoku('w_sengoku_x', true);



function guanyu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.38, 0.6, 0.98], w: [0.26, 0.26, 0.48], k: U.km.guanyux, desc: '큰 칼을 두 번 휘두르고 칼바람 용을 보내 직선 5칸에 모두 350% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎고 표식(+25%).' }
    : { beats: [0.4, 0.78], w: [0.45, 0.55], k: U.km.guanyu, desc: '큰 칼을 휘두르고 칼바람 용을 보내 직선 4칸에 모두 270% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎는다.' });
}
U.km.guanyu = 1.06; U.km.guanyux = 1.1;
guanyu('w_guanyu', false); guanyu('w_guanyu_x', true);

function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }


var JW = { k: '#0c0814', d: '#3a2468', v: '#9a6aff', e: '#efe4ff' };
var SOLD = [[10, -20], [13, -38], [23, -43], [19, -50], [7, -51], [5, -55], [8, -58], [9, -65], [4, -71], [-3, -77], [-9, -70], [-8, -58], [-5, -55], [-7, -51], [-19, -50], [-23, -43], [-14, -38], [-11, -20], [-15, -12], [14, -12]];
X.kind('jinwoo_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var k = out(f / 0.25), a = f < 0.4 ? 1 : (1 - f) / 0.6, L = p.big ? 46 : 38, i;
  for (i = 0; i < 2; i++) frame(g, x, y - 8, p.a + (i ? 1 : -1) * (0.75 + 0.45 * k), function () { three(g, a, JW.k, JW.v, function (m) { U.lens(g, -L * k * m, L * k * m, 4.5 * m); }); });
  al(g, 1);
} });

function knight(g, a, sa, ph, e) {
  var c = cos(sa), s = sin(sa), i, A = [[0, -3], [16, -2.4], [18, -1.6], [54, -0.6], [58, 1], [18, 2], [16, 3], [0, 4]].map(function (v) { return [17 + v[0] * c - v[1] * s, -45 + v[0] * s + v[1] * c]; });
  function sub(P, m) { P.forEach(function (v, i) { g[i ? 'lineTo' : 'moveTo'](v[0] * m, (v[1] + 45) * m - 45); }); g.closePath(); }
  for (i = 0; i < 2 && e >= 0; i++) { al(g, a * (i ? 0.35 : 0.6)); g.fillStyle = i ? JW.d : JW.k; g.beginPath(); for (var j = i; j < 4; j += 2) { g.moveTo(sin(ph + j) * 4 + 15 - j * 2, -16 + j * 5); g.ellipse(sin(ph + j) * 4, -16 + j * 5, 15 - j * 2, 6, 0, 0, PI * 2); } g.fill(); }
  three(g, a, JW.k, JW.v, function (m) { g.beginPath(); sub(SOLD, m); sub(A, m); });
  if (e > 0) { al(g, a * e); g.fillStyle = JW.e; g.fillRect(1, -64, 3, 1.8); g.fillRect(6, -64, 2.6, 1.8); al(g, a * e * 0.4); g.fillStyle = JW.v; g.fillRect(-1, -66, 11, 6); }
}
X.kind('jinwoo_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var o = U.follow(V, p), R = p.r, n = p.lean ? 3 : 5, h = (n - 1) / 2, S = p.big ? 0.6 : 0.52, a = f < 0.82 ? 1 : (1 - f) / 0.18, go = out(u01((f - 0.5) / 0.14)), cut = u01((f - 0.64) / 0.14), d = x < o[0] ? -1 : 1, ph = V.calmN ? 0 : time * 3, i, j, k, sa;
  al(g, a * 0.28 * min(1, f * 6)); g.fillStyle = JW.k; g.strokeStyle = JW.v; g.lineWidth = 1.2; g.beginPath(); g.ellipse(o[0], o[1] + 4, R, R * 0.38, 0, 0, PI * 2); g.fill(); al(g, a * 0.5); g.stroke();
  [0, 4, 1, 3, 2].forEach(function (j) {
    if (j >= n) return;
    k = out(u01((f - 0.04 - 0.07 * j) / 0.2)); if (k <= 0) return;
    sa = f < 0.42 ? 0.9 : f < 0.64 ? 0.9 - 3.1 * out(u01((f - 0.42) / 0.1)) : -2.2 + 3.5 * out(cut * 2);
    var px = o[0] + (j - h) * 30 * S, py = o[1] + 6 - Math.abs(j - h) * 8;
    px += (x + (j - h) * 16 - d * 10 - px) * go; py += (y + 8 - Math.abs(j - h) * 4 - py) * go + (1 - k) * 24;
    g.save(); g.translate(px, py); g.scale(d * S, S);
    if (go > 0 && go < 1 && j % 2 < 1) { g.save(); g.translate(-30 * (1 - go), 0); knight(g, a * 0.25, sa, ph + j, -1); g.restore(); }
    knight(g, a * k, sa, ph + j, u01((f - 0.24 - 0.05 * j) / 0.1));
    g.restore();
  });
  if (cut > 0 && cut < 1) for (i = 0; i < 2; i++) frame(g, x, y - 18, (i ? 0.7 : -0.7) * d, function () { three(g, 1 - cut, JW.k, JW.v, function (m) { U.lens(g, -52 * m, 52 * m * out(cut * 1.6), 6 * m); }); });
  for (i = 0; i < (p.lean ? 4 : 8); i++) { j = (f * 1.6 + i / 8) % 1; al(g, a * (1 - j) * 0.8); g.fillStyle = i % 2 ? JW.v : JW.d; g.fillRect(o[0] + (hs(i, p.sd) - 0.5) * R * 1.8, o[1] + 2 - j * 36, 2, 5); }
  al(g, 1);
} });
function jinwoo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.52, 0.92], w: [0.27, 0.27, 0.46], k: U.km.jinwoox, desc: '단검을 두 번 엇갈려 긋고 그림자를 터뜨려 둘레 적에게 모두 250%, 게이지를 30 깎는다. 22초 동안 싸울 그림자 병사 셋을 일으키고 나는 다른 자리로 옮긴다.' }
    : { beats: [0.34, 0.72], w: [0.45, 0.55], k: U.km.jinwoo, desc: '단검을 엇갈려 긋고 그림자를 터뜨려 둘레 적에게 모두 190%. 18초 동안 싸울 그림자 병사 둘을 일으키고 나는 다른 자리로 옮긴다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jinwoo', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 1.4).castPose(JW.v).sfx('dark').light(c.ux, c.uy, 26, JW.v, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 3); },
    beat: function (c, i, L) {
      var o = c.o, D = big ? 1.5 : 1.3, q = [0, 0, 0];
      if (!L) { c.fx('jinwoo_cut', { x: o[0], y: o[1], a: o[2] + i * 0.8, big: big, dur: 0.42 }); c.sfx('slash').shake(0.12); if (!c.calm) c.ghost(0, 0, JW.v, 0.25, 0.5); }
      c.hits(function (tx, ty) { q[0] += tx; q[1] += ty; q[2]++; c.burst(tx, ty - 0.3, [JW.v, JW.d, JW.e], c.lite ? 3 : 5, { spd: 50, up: 30, life: 0.45 }); }, 8);
      if (L) {
        q = q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy];
        c.fx('jinwoo_rise', { x: q[0], y: q[1], tid: c.u && c.u.id, lx: c.ux, ly: c.uy, r: big ? 40 : 32, big: big, lean: c.lite, dur: D }); c.boom('curse').shake(0.16).light(q[0], q[1], 40, JW.v, 0.6, 0.5);
        c.at(D * 0.66, function (c) { c.sfx('slash').shake(big ? 0.34 : 0.22).stop(0.04).light(q[0], q[1], 44, JW.v, 0.7, 0.3); if (big) c.wash(JW.d, 0.1, 0.6); c.burst(q[0], q[1] - 0.3, [JW.v, JW.e, JW.d], c.lite ? 4 : 10, { spd: 90, up: 30, life: 0.45 }); });
      }
    } });
}
U.km.jinwoo = 1.11; U.km.jinwoox = 1.16;
jinwoo('w_jinwoo', false); jinwoo('w_jinwoo_x', true);



var BY = { p: '#ffb8d8', d: '#c8487a', w: '#fff0f6', s: '#e0e8f0' };
function petals(g, pts, r, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < pts.length; i++) { var o = pts[i], ca = cos(o[2]) * r, sa = sin(o[2]) * r; g.moveTo(o[0] + ca, o[1] + sa); g.lineTo(o[0] - sa * 0.4, o[1] + ca * 0.4); g.lineTo(o[0] - ca, o[1] - sa); g.lineTo(o[0] + sa * 0.4, o[1] - ca * 0.4); } g.fill(); }
X.kind('byakuya_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 도는 꽃잎 칼날 (한 길로 모아 그린다)
  var n = p.lean ? 24 : 44, R = p.r, sq = p.fin ? (f < 0.45 ? 1 - 0.55 * out(f / 0.45) : 0.45 + 1.4 * out((f - 0.45) / 0.4)) : out(f / 0.3), a = f < 0.65 ? min(1, f / 0.1) : (1 - f) / 0.35, t = V.calmN ? 0.5 : time, A = [], B = [], i, an, rr;
  for (i = 0; i < n; i++) { an = hs(i, p.sd) * PI * 2 + t * (2.2 + hs(i + 3, p.sd)) * (i % 2 ? 1 : -1); rr = R * sq * (0.35 + 0.65 * hs(i + 7, p.sd)); (i % 3 ? A : B).push([x + cos(an) * rr, y - 8 + sin(an) * rr * 0.5 - hs(i + 11, p.sd) * 10, an + PI / 2]); }
  var SP = []; for (i = 0; i <= 22; i++) { an = i / 22 * PI * 3.4 + t * 3; rr = R * sq * (0.25 + 0.85 * i / 22); SP.push([x + cos(an) * rr, y - 10 + sin(an) * rr * 0.5]); }
  three(g, a * 0.62, BY.d, BY.p, function (m) { band(g, SP, function (q) { return (2 + 7 * sin(PI * q)) * m; }); });
  g.globalAlpha = a; petals(g, A, 4.6, BY.p); petals(g, B, 5.2, BY.d); petals(g, B, 2.4, BY.w);
  g.globalAlpha = 1;
} });
X.kind('byakuya_pillar', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 솟는 꽃잎 칼의 기둥
  var n = p.n, R = p.r, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, an, px, py, h;
  for (i = 0; i < n; i++) {
    an = i / n * PI * 2; px = x + cos(an) * R; py = y + 4 + sin(an) * R * 0.45; h = 58 * out(u01((f - i * 0.02) / 0.25));
    if (h < 1) continue;
    g.globalAlpha = a * 0.3; fp(g, [px - 7, py, px, py - h - 8, px + 7, py], BY.p);
    g.globalAlpha = a; fp(g, [px - 3.6, py, px, py - h, px + 3.6, py], BY.d); fp(g, [px - 2, py, px, py - h + 5, px + 2, py], BY.s); fp(g, [px - 0.7, py, px, py - h + 9, px + 0.7, py], BY.w); g.fillStyle = BY.d; g.fillRect(px - 3.5, py - 2, 7, 2);
  }
  g.globalAlpha = 1;
} });
function byakuya(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.34, 0.56, 0.96], w: [0.27, 0.27, 0.46], k: U.km.byakuyax, desc: '칼날이 꽃잎으로 흩어져 둘레를 두 번 휘돌고 터져 둘레 적에게 모두 250%, 게이지를 30 깎는다. 22초 동안 싸울 꽃잎 칼 셋을 세우고 나는 다른 자리로 옮긴다.' }
    : { beats: [0.36, 0.76], w: [0.45, 0.55], k: U.km.byakuya, desc: '칼날이 꽃잎으로 흩어져 둘레를 휘돌고 터져 둘레 적에게 모두 190%. 18초 동안 싸울 꽃잎 칼 둘을 세우고 나는 다른 자리로 옮긴다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'byakuya', own: 1,
    cast: function (c) {
      con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.8).castPose(BY.p).sfx('swoosh').light(c.ux, c.uy, 30, BY.p, 0.5, 0.6);
      c.fx('byakuya_storm', { x: c.ux, y: c.uy, r: big ? 44 : 38, lean: c.lite, dur: last(B) + 0.1 });
    },
    beat: function (c, i, L) {
      var o = c.o;
      c.sfx(L ? 'swoosh' : 'slash').shake(L ? (big ? 0.34 : 0.22) : 0.1);
      if (L) { c.fx('byakuya_storm', { x: o[0], y: o[1], r: big ? 50 : 42, fin: 1, lean: c.lite, dur: 0.9 }); c.stop(0.04).light(o[0], o[1], 44, BY.p, 0.7, 0.4); if (big) { c.fx('byakuya_pillar', { x: o[0], y: o[1], r: 36, n: c.lite ? 6 : 10, dur: 1.4 }); c.wash(BY.d, 0.07, 0.8); } }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [BY.p, BY.w, BY.d], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.5 }); }, 8);
    } });
}
U.km.byakuya = 1.05; U.km.byakuyax = 1.075;
byakuya('w_byakuya', false); byakuya('w_byakuya_x', true);



var KD = { k: '#141a28', m: '#3a4a66', e: '#b4ccff', b: '#9a7aff', w: '#f0eaff', f: '#ff6a1a', y: '#ffe08a', n: '#07050e' };
var KH = [[-0.36, -0.05], [-0.15, -0.1], [0.15, -0.15], [0.32, -0.17], [0.39, -0.09], [0.41, 0]]; KH = KH.concat(KH.slice(0, 5).reverse().map(function (v) { return [v[0], -v[1]]; }));
function club(g, L, a, fire, fl) {      // 손잡이가 원점, 앞이 +x. 몸은 쇠빛 그대로, 불은 테에만
  var i, s, x, h, d = 0.04 * L;
  al(g, a); g.fillStyle = KD.k; g.fillRect(-4, -d, 0.32 * L, 2 * d);
  g.save(); g.translate(0.62 * L, 0);
  var T = [], Q = [];
  for (i = 0; i < 10; i++) { s = i % 2 ? 1 : -1; x = (-0.26 + (i >> 1) * 0.14) * L; h = (0.06 + (x / L + 0.36) * 0.17) * L * s; T.push(x - d, h, x, h + 0.1 * L * s, x + d, h); Q.push(x - d / 2, h, x, h + 0.06 * L * s, x + d / 2, h); }
  tri(g, T, fire ? KD.f : KD.e); tri(g, Q, KD.k);
  three(g, a, KD.k, KD.e, function (m) { pl(g, KH, L * m); });
  g.fillStyle = KD.m; g.fillRect(-0.3 * L, -0.07 * L, d, 0.14 * L); g.fillRect(0.1 * L, -0.13 * L, d, 0.26 * L);
  if (fire) { g.strokeStyle = KD.f; g.lineWidth = 2.6; pl(g, KH, L * 1.1); g.stroke(); T = []; for (i = 0; i < 6; i++) { x = (i * 0.1 - 0.2) * L; s = i % 2 ? 1 : -1; h = (0.1 + i * 0.016) * L * s; T.push(x - d, h, x - 2 * d, h + (0.1 + 0.08 * hs(i + fl, 3)) * L * s, x + d, h); } tri(g, T, KD.f); }
  g.restore();
}
function bolt(g, P, a, c) { pl(g, P); g.lineTo(P[0][0], P[0][1]); al(g, a * 0.55); g.strokeStyle = c; g.lineWidth = 6; g.stroke(); al(g, a); g.strokeStyle = KD.n; g.lineWidth = 2.6; g.stroke(); }
X.kind('kaido_swing', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a0 = p.a - p.s * 2.2, an = a0 + p.s * 4 * out(f / 0.3), R = p.r, a = f < 0.45 ? 1 : (1 - f) / 0.55, P = [], i, j, b, Q, c1 = p.fire ? KD.f : KD.b, fl = V.calmN ? 0 : Math.floor(time * 20);
  for (i = 0; i < 30; i++) { j = i < 15 ? i : 29 - i; b = an - (an - a0) * j / 14; j = i < 15 ? 1.06 : 0.28 + 0.5 * j / 14; P.push([cos(b) * R * j, sin(b) * R * j * 0.8]); }
  g.save(); g.translate(x, y - 6);
  three(g, a * 0.6, '#1c1238', c1, function (m) { pl(g, P, m); });
  for (i = 0; i < (p.lean ? 2 : 5); i++) { b = an - (an - a0) * (0.08 + 0.19 * i); Q = []; for (j = 0; j < 6; j++) Q.push([cos(b + (hs(j + i * 7 + fl, p.sd) - 0.5) * 0.3) * R * (0.3 + j * 0.15), sin(b + (hs(j + i * 3 + fl, 5) - 0.5) * 0.3) * R * (0.24 + j * 0.12)]); bolt(g, Q.concat(Q.slice(1, 5).reverse()), a, c1); }
  if (f < 0.55) { g.scale(1, 0.8); g.rotate(an); club(g, R, 1, p.fire, fl); }
  g.restore(); al(g, 1);
} });
var FDH = [[0, -8], [10, -11], [22, -7], [32, -3], [24, 0], [34, 6], [20, 8], [6, 9], [0, 7]];      // 불의 용머리 (앞이 +x)
X.kind('kaido_smash', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.r, dn = u01(f / 0.2), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, q, k, c1 = p.fire ? KD.f : KD.b, P = [], fl = V.calmN ? 0 : Math.floor(time * 14);
  g.save(); g.translate(x, y); g.scale(p.s, 1); g.translate(-0.55 * L, -0.3 * L); g.rotate(-2.4 + 2.9 * dn * dn);
  club(g, L, a * (1 - u01((f - 0.3) / 0.2)), p.fire, fl);
  if (p.fire && f < 0.5) {
    for (i = 0; i <= 12; i++) { q = i / 12; P.push([q * L, sin(q * 7.5 - fl) * 0.17 * L * (0.3 + 0.7 * q)]); }
    k = (1 - u01((f - 0.3) / 0.2)) * a;
    three(g, k * 0.85, KD.y, KD.f, function (m) { band(g, P, function (t) { return (1 + 0.07 * L * t) * m; }); });
    g.translate(L - 4, P[12][1]); g.rotate(0.4); g.scale(L / 70, L / 70);
    three(g, k, KD.y, KD.f, function (m) { pl(g, FDH, m); }); fp(g, [4, -8, -14, -20 + 4 * hs(fl, 2), -2, -4], KD.f); g.fillStyle = KD.n; g.fillRect(14, -6, 4, 2.4);
  }
  g.restore(); P = [];
  if (dn < 1) return;
  q = u01((f - 0.2) / 0.45); k = a * (1 - q);
  for (i = 0; i <= 8; i++) P.push([x + (i % 8 ? (hs(i, p.sd + fl) - 0.5) * 26 : 0), y - 130 + i * 16]);
  three(g, k, KD.n, c1, function (m) { band(g, P, function (t) { return (2 + 6 * t) * m * (1 - q * 0.5); }); });
  if (q < 0.6) bolt(g, [P[3], [P[3][0] + 18, P[3][1] + 12], [P[3][0] + 24, P[3][1] + 34], [P[3][0] + 18, P[3][1] + 12]], k, c1);
  for (i = 0; i < 3; i++) { k = u01((f - 0.2 - i * 0.09) / 0.5); if (k <= 0 || k >= 1) continue; al(g, a * (1 - k)); g.strokeStyle = i ? c1 : KD.w; g.lineWidth = 4 - i; g.beginPath(); g.ellipse(x, y + 3, 10 + k * L * 0.6, 4 + k * L * 0.28, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function kaido(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.4, 0.62, 1.0], w: [0.26, 0.26, 0.48], k: U.km.kaidox, desc: '불붙은 쇠몽둥이를 두 번 휘두르고 내리찍어 둘레 2칸 적에게 모두 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' }
    : { beats: [0.42, 0.82], w: [0.42, 0.58], k: U.km.kaido, desc: '쇠몽둥이를 휘두르고 번개처럼 내리찍어 둘레 2칸 적에게 모두 220%. 두 칸 밀어내고 게이지를 30 깎는다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kaido', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang, c.dx < -0.01 ? -1 : 1]; c.dim(last(B) + 0.6).castPose(KD.b).sfx('zap').light(c.ux, c.uy, 30, KD.b, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, big ? 6 : 4); },
    beat: function (c, i, L) {
      var o = c.o;
      if (!L) { c.fx('kaido_swing', { x: o[0], y: o[1], a: o[2], s: i % 2 ? -o[3] : o[3], r: big ? 74 : 64, fire: big, lean: c.lite, dur: 0.5 }); c.sfx('zap').shake(0.16); }
      else { c.fx('kaido_smash', { x: o[0], y: o[1], s: o[3], r: big ? 116 : 100, fire: big, dur: big ? 1 : 0.85 }); c.boom('thunderBig').shake(big ? 0.5 : 0.32).stop(big ? 0.07 : 0.04).light(o[0], o[1], 48, KD.w, 0.8, 0.35); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: KD.b, dur: 1.8 }); if (big) c.flash(KD.w, 0.08).wash('#3a2a5a', 0.08, 0.7); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [KD.b, KD.w, big ? KD.f : KD.m], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.kaido = 1.06; U.km.kaidox = 1.1;
kaido('w_kaido', false); kaido('w_kaido_x', true);


function hector(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, { beats: [big ? 0.42 : 0.36], w: [1], k: 1 });
}
hector('w_hector', false); hector('w_hector_x', true);
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;

function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}

function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }

function aim(V, p, x, y) { var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2; return { a: Math.atan2(dy, dx), D: max(10, Math.sqrt(dx * dx + dy * dy)), t: t }; }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }

function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }

function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
U.m.am = 1;      // 올마이트 각성: 두 번 나눠 때려도 옛 한 방과 같다 (tools/skdmg.js: 허수아비 1.01 · live 는 아래 줄)


var LF = { skin: '#f6bd92', rim: '#5a2a1e', hi: '#ffe2c8', red: '#d8402f', fire: '#ff8a2a', hot: '#ffe27a' };
function arm(L, bend, k) { var P = [], i, t; for (i = 0; i <= 6; i++) { t = i / 6; P.push([L * t, bend * sin(PI * t) + k * t * (1 - t) * 4]); } return P; }
X.kind('luffy_gat', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), n = p.lean ? 4 : p.n, a = X.env(f, 0.05, 0.15), i, q, e, z, L;
  frame(g, x, y - 6, A.a, function () {
    for (i = 0; i < n; i++) {
      q = (f * p.rate + hs(i, p.sd)) % 1; e = V.calmN ? 0.8 : sin(PI * q); z = (hs(i + 9, p.sd) - 0.5) * 22 * e; L = 6 + (A.D + 4) * e;
      band(g, arm(L, z, i % 2 ? 1 : -1), 2.4, 3, LF.rim, LF.skin, 0, a * 0.9);
      g.save(); g.translate(L, z * 0.15); fist(g, 0.95, LF.skin, LF.rim, a); g.restore();
    }
  });
  g.globalAlpha = 1;
} });
X.kind('luffy_big', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), e = f < 0.3 ? out(f / 0.3) : 1 - u01((f - 0.62) / 0.38), L = 4 + (A.D - 2) * e, a = X.env(f, 0.02, 0.2), s = p.big ? 3 : 2.3, k, sq = u01((f - 0.3) / 0.22), sx = 1 - 0.3 * sin(PI * sq), sy = 1 + 0.28 * sin(PI * sq);
  frame(g, x, y - 6, A.a, function () {
    band(g, arm(L, (V.calmN ? 0 : sin(f * 9)) * 6, 0), 4.2, 5.4, LF.rim, LF.skin, LF.hi, a);
    g.globalAlpha = a; g.fillStyle = LF.red; blob(g, 2, 0, 5, 6.6); g.fill();
    g.translate(L, 0);
    if (p.big) for (k = 0; k < 5; k++) { g.globalAlpha = a * (0.9 - k * 0.15); g.fillStyle = k % 2 ? LF.fire : LF.hot; g.save(); g.rotate((hs(k, p.sd) - 0.5) * 0.8 + PI); lens(g, 6, 32 + k * 7 + (V.calmN ? 0 : sin(f * 40 + k) * 3), 7 - k * 0.8); g.fill(); g.restore(); }
    g.scale(sx, sy); fist(g, s, p.big ? '#ffb070' : LF.skin, LF.rim, a, p.big ? LF.fire : W);
  });
  g.globalAlpha = 1;
} });
function luffy(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'luffy', own: 1,
    cast: function (c) { cast0(c, LF.red, 'back', B[0] + 0.05, big ? 5 : 3); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) c.fx('luffy_gat', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, n: big ? 9 : 7, rate: big ? 7 : 6, lean: c.lite, dur: B[n] - B[0] + 0.02 });
      if (!last) { c.sfx('punch').light(T.x, T.y, 20, LF.skin, 0.4, 0.1); c.burst(T.x, T.y - 0.3, [LF.skin, W, LF.red], 3, { spd: 60, up: 12, life: 0.25, size: 2 }); if (!c.calm) c.lunge(c.dx, c.dy); return; }
      if (!c.calm) c.pose('back', 0.16, 6).lunge(c.dx, c.dy);
      c.fx('luffy_big', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, big: big, dur: big ? 0.6 : 0.45 });
      c.boom(big ? 'fireRoar' : 'punch').shake(big ? 0.4 : 0.24).stop(big ? 0.08 : 0.05).light(T.x, T.y, big ? 42 : 32, big ? LF.fire : W, 0.75, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 26 : 18, w: 3, c: big ? LF.fire : W, dur: 0.5 });
      c.spray(T.x, T.y - 0.2, big ? [LF.fire, LF.hot, K] : [W, LF.skin], big ? 14 : 8, c.ang, 0.5, { spd: 140, up: 20, life: 0.45, size: 2 });
      if (big) c.fx('stain', { x: T.x, y: T.y + 0.2, r: 14, c: '#3a2018', dur: 2 });
    } });
}
luffy('w_luffy', false); luffy('w_luffy_x', true);


var NR = { or: '#ff9a2a', bk: '#22222c', hair: '#ffe14a', sky: '#7ad8ff', deep: '#2f6ab8', smoke: '#f2f0ea' };
X.kind('naruto_clone', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, an, q, r, px, py, a = X.env(f, 0.04, 0.2);
  for (i = 0; i < p.n; i++) {
    an = p.a + PI + (i - (p.n - 1) / 2) * 0.9; q = u01(f * 2.2 - i * 0.06); r = 34 - 30 * out(q); px = x + cos(an) * r; py = y - 6 + sin(an) * r * 0.6;
    if (q < 1) { g.globalAlpha = a; g.fillStyle = NR.or; blob(g, px, py + 2, 3.2, 4.4); g.fill(); g.fillStyle = NR.bk; g.fillRect(px - 3, py + 1, 6, 1.5);
      g.fillStyle = NR.hair; blob(g, px, py - 4, 3, 2.6); g.fill(); g.fillRect(px - 3.6, py - 7, 1.4, 2.6); g.fillRect(px + 2.2, py - 7, 1.4, 2.6); g.fillRect(px - 0.7, py - 8, 1.4, 2.6); }
    else puff(g, px, py, 4 + (f - 0.45) * 10, NR.smoke, a * (1 - u01((f - 0.45) * 2)));
  }
  g.globalAlpha = 1;
} });
X.kind('naruto_ball', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var grow = out(f / 0.4), r = (p.big ? 13 : 10) * grow, bang = u01((f - 0.55) / 0.45), sp = V.calmN ? 0 : f * 30, i, a = f < 0.55 ? 1 : 1 - bang;
  frame(g, x + p.s * 8, y - 8, 0, function () {
    if (p.big) for (i = 0; i < 4; i++) { g.save(); g.rotate(sp * 0.6 + i * PI / 2); g.globalAlpha = a * 0.85; g.fillStyle = W; g.beginPath(); g.moveTo(r * 0.6, -2); g.quadraticCurveTo(r * 2.2, -r * 0.6, r * 2.8 * grow, r * 0.2); g.quadraticCurveTo(r * 1.6, 0, r * 0.6, 2); g.fill(); g.restore(); }
    g.globalAlpha = a * 0.3; g.fillStyle = NR.sky; blob(g, 0, 0, r * 1.6 + bang * 26, r * 1.6 + bang * 20); g.fill();
    g.globalAlpha = a; g.fillStyle = NR.deep; blob(g, 0, 0, r, r); g.fill(); g.fillStyle = NR.sky; blob(g, 0, 0, r * 0.82, r * 0.82); g.fill();
    for (i = 0; i < 3; i++) { g.save(); g.rotate(sp + i * 2.1); g.fillStyle = i ? W : NR.deep; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.9, -r * 0.5, r * 0.75, r * 0.35); g.quadraticCurveTo(r * 0.5, 0, 0, 0); g.fill(); g.restore(); }
    g.fillStyle = W; blob(g, 0, 0, r * 0.25, r * 0.25); g.fill();
  });
  g.globalAlpha = 1;
} });
function naruto(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'naruto', own: 1,
    cast: function (c) { cast0(c, NR.or, 'rise', B[0] + 0.1, big ? 4 : 3); c.sfx('swoosh'); },
    beat: function (c, i) {
      if (i === 0) {
        c.fx('naruto_clone', { x: c.o[0], y: c.o[1], a: c.a0, n: big ? 5 : 4, dur: 0.85 });
        c.at(0.4, function () { c.sfx('punch').shake(0.12); c.hits(function (x, y) { c.burst(x, y - 0.3, [NR.or, NR.smoke, NR.hair], 3, { spd: 50, up: 18, life: 0.3, size: 2 }); }, 6); });
        c.at(0.5, function () { c.fx('naruto_ball', { x: c.o[0], y: c.o[1], s: c.s0, big: big, dur: B[1] - B[0] - 0.4 + 0.45 }); c.light(c.o[0], c.o[1] - 0.5, 26, NR.sky, 0.55, 0.5).sfx('charge'); });
        return;
      }
      c.boom(big ? 'wind' : 'water').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 44 : 34, NR.sky, 0.8, 0.35);
      c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 40 : 30, w: 3, c: NR.sky, dur: 0.55 });
      if (big) c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 4, r: 30, w: 2, c: W, dur: 0.45, d: 0.08 });
      c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: big ? 28 : 20, n: 6, c: NR.sky, dur: 1.8 });
      c.hits(function (x, y) { c.burst(x, y - 0.2, [NR.sky, W, NR.deep], big ? 5 : 3, { spd: 90, up: 20, life: 0.4, size: 2 }); }, 6);
    } });
}
naruto('w_naruto', false); naruto('w_naruto_x', true);


[false,true].forEach(function(big){
  X.reg(DS.wiUlt('sunwukong',big),{tier:big?5:4,guest:'sunwukong',own:1,
    motion:big?'구름을 감는 여의봉 셋':'',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.cloudStaff.start(c,big);
    },
    pulse:function(c){DS.cloudStaff.hit(c,false);},
    beat:function(c,i,last){DS.cloudStaff.hit(c,last);},
    cancel:function(c){DS.cloudStaff.cancel(c);}
  });
});


function saita(sid,big){
  var S=DS.SKILLS[sid];if(!S)return;
  U.combo(sid,{beats:[big?1.15:.95],w:[1],desc:S.desc});
  X.reg(sid,{tier:big?5:4,guest:'saita',own:1,
    cast:function(c){cast0(c,'#ffe1bc','sink',.2,1);DS.palmWind.open(c,false);},
    beat:function(c){
      var T=tgt(c);
      if(!c.calm)c.lunge(c.dx,c.dy);
      DS.palmWind.land(c,T,false,big,true,0);
      c.boom('punch').shake(big?.45:.32).stop(big?.09:.07).flash(W,big?.08:.05).light(T.x,T.y,big?36:26,W,.77,.21);
      c.fx('crack',{x:T.x,y:T.y+.3,r:big?30:22,n:7,c:'#ffe45c',dur:1.45});
      c.spray(T.x,T.y-.2,[W,'#d7e9ff','#da7a4a'],big?12:7,c.ang,.28,{spd:170,up:16,life:.5,size:2});
      if(big)c.at(.2,function(){c.sfx('wind');});
    },
    cancel:function(c){DS.palmWind.cancel(c);}
  });
}
saita('w_saita',false);saita('w_saita_x',true);


var AM = { blue: '#2f5fb8', red: '#d8342c', gold: '#f2c84a', wind: '#e4f2ff', skin: '#f2d6b0' };
X.kind('allm_wind', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f < 0.5 ? 1 : 1 - (f - 0.5) / 0.5, L = (p.big ? 150 : 110) * e, i, z, t, sp = V.calmN ? 0 : f * 10;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.28; g.fillStyle = AM.wind; g.beginPath(); g.moveTo(4, 0); g.quadraticCurveTo(L * 0.5, -L * 0.42, L, -L * 0.3); g.quadraticCurveTo(L * 1.08, 0, L, L * 0.3); g.quadraticCurveTo(L * 0.5, L * 0.42, 4, 0); g.fill();
    for (i = 0; i < 3; i++) { z = L * (0.4 + i * 0.25); g.save(); g.translate(z, 0); U.moon(g, max(2, z * 0.3), 3, W, AM.wind, AM.wind, a * (0.9 - i * 0.2)); g.restore(); }
    g.globalAlpha = a * 0.8; g.fillStyle = W; for (i = 0; i < 6; i++) { t = (hs(i, p.sd) + sp * 0.3) % 1; g.fillRect(L * t, (hs(i + 3, p.sd) - 0.5) * L * 0.5 * t, 14 * (1 - t) + 4, 1.2); }
    if (f < 0.35) { g.translate(10, 0); fist(g, p.big ? 1.6 : 1.3, AM.skin, '#7a4a2c', 1 - f / 0.35, AM.gold); }
  });
  g.globalAlpha = 1;
} });
X.kind('allm_down', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var drop = out(f / 0.35), h = 70 * (1 - drop), a = X.env(f, 0.02, 0.3);
  frame(g, x, y - 10 - h, PI / 2, function () { g.globalAlpha = a * 0.4; g.fillStyle = AM.wind; lens(g, -60, 6, 8); g.fill(); fist(g, 2, AM.skin, '#7a4a2c', a, AM.gold); });
  g.globalAlpha = 1;
} });
function allmight(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.6, 1.25], w: [0.4, 0.6], k: U.m.am, desc: '2칸 안의 적 하나를 앞에서 한 번, 하늘에서 한 번 내리쳐 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 남은 불씨를 다 쓴다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
  else U.combo(sid, { beats: [0.6], w: [1], desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0], n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'allmight', own: 1,
    cast: function (c) {
      cast0(c, AM.gold, 'back', B[0], big ? 6 : 5); c.sfx('charge'); c.light(c.ux, c.uy - 0.5, 30, AM.gold, 0.55, B[0]);
      c.at(0.1, function () { c.burst(c.ux, c.uy - 0.6, [W, AM.wind], 6, { spd: 24, up: 40, life: 0.5, size: 2 }); });      // 김을 뿜으며 부푼다
    },
    beat: function (c, i) {
      var T = tgt(c);
      if (i === 0) {
        if (!c.calm) c.lunge(c.dx, c.dy);
        c.fx('allm_wind', { x: c.o[0], y: c.o[1], a: c.a0, big: big, dur: 0.8 });
        c.boom('wind').shake(0.3).stop(0.06).light(T.x, T.y, 36, W, 0.75, 0.3); if (!big) c.flash(W, 0.06);
        c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: 30, w: 3, c: AM.wind, dur: 0.5 });
        c.spray(T.x, T.y - 0.2, [W, AM.wind], 10, c.ang, 0.6, { spd: 160, up: 12, life: 0.45, size: 2 });
        if (!big) c.at(0.3, function () { c.streak(8, PI / 2 + 0.2, AM.wind, 0.7, 0.2); });      // 바람 뒤에 날씨가 바뀐다 (비)
        if (big) c.at(0.25, function () { if (!c.calm) c.pose('rise', B[n] - B[0] - 0.3, 6); c.fx('allm_down', { x: T.x, y: T.y, d: B[n] - B[0] - 0.5, dur: 0.75 }); });
        return;
      }
      c.boom('quakeHit').shake(0.45).stop(0.09).flash(AM.gold, 0.1).light(T.x, T.y, 44, AM.gold, 0.85, 0.35);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 6, r: 40, w: 4, c: W, dur: 0.55 }); c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: 30, w: 2, c: AM.gold, dur: 0.45, d: 0.08 });
      c.fx('crack', { x: T.x, y: T.y + 0.3, r: 30, n: 8, c: AM.gold, dur: 2.2 });
      c.burst(T.x, T.y, ['#8a7a5a', W, AM.gold], 12, { spd: 70, up: 60, life: 0.6, grav: 150, size: 2 });
    } });
}
allmight('w_allmight', false); allmight('w_allmight_x', true);

var JT = { st: '#8a7aff', deep: '#1a1450', skin: '#e0d8ff', hot: '#ffe27a', grey: '#a8b0c8', trail: '#b8a8ff' };
X.kind('jotaro_stand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.18), up = out(f / 0.18), s = p.s, ox = x - s * 9, oy = y - 6 - 6 * up, k = p.big ? 1 : 0.85, stop = p.big && f < 0.55, tint = stop ? JT.grey : JT.st, i, q, d, an, fx, fy, n = p.lean ? 5 : p.n;
  g.save(); g.translate(ox, oy); g.scale(s * k, k);
  function body(m) { g.beginPath(); g.moveTo(-15 * m, -15); g.quadraticCurveTo(0, -21, 15 * m, -15); g.quadraticCurveTo(10 * m, -2, 6.5 * m, 9); g.lineTo(-6.5 * m, 9); g.quadraticCurveTo(-10 * m, -2, -15 * m, -15); g.closePath(); g.fill(); }
  g.globalAlpha = a * 0.9; g.fillStyle = JT.deep; body(1.12); blob(g, -14, -15, 5.4, 5); g.fill(); blob(g, 14, -15, 5.4, 5); g.fill(); blob(g, 0, -27, 6.4, 6.8); g.fill();      // 어깨 · 허리 · 머리 (그늘)
  g.fillStyle = tint; body(1); blob(g, -14, -15, 4.2, 3.8); g.fill(); blob(g, 14, -15, 4.2, 3.8); g.fill(); blob(g, 0, -27, 5, 5.4); g.fill();
  g.fillStyle = JT.deep; [-4, 0, 4].forEach(function (h) { g.beginPath(); g.moveTo(h - 2.4, -31); g.lineTo(h, -37); g.lineTo(h + 2.4, -31); g.fill(); });      // 뻗친 머리
  g.fillRect(-7, 6, 14, 1.6); g.fillStyle = JT.hot; g.fillRect(-3.6, -28, 2.6, 1.4); g.fillRect(1.2, -28, 2.6, 1.4);
  g.restore();
  for (i = 0; i < n; i++) {      // 사방으로 엇갈려 쏟아지는 주먹: 앞(z 큼)은 크고 진하게, 뒤는 작고 흐리게. 거리 · 각도 · 높이가 제각각
    var z = hs(i + 21, p.sd), sz = 0.6 + z * 0.75, rr = p.rch * (0.55 + hs(i + 4, p.sd) * 0.6), oyy = (hs(i + 13, p.sd) - 0.5) * 18;
    an = p.a + (hs(i + 3, p.sd) - 0.5) * 1.5; q = stop ? 0.45 + hs(i, p.sd) * 0.25 : (f * p.rate * (0.8 + z * 0.5) + hs(i, p.sd)) % 1;
    d = 8 + (p.big && f >= 0.55 ? out((f - 0.55) / 0.12) : sin(PI * q)) * rr;
    fx = ox + s * 10 + cos(an) * d; fy = oy - 12 + oyy + sin(an) * d * 0.8;
    frame(g, ox + s * 10, oy - 12 + oyy, Math.atan2(fy - oy + 12 - oyy, fx - ox - s * 10), function () { g.globalAlpha = a * (0.15 + z * 0.3); g.fillStyle = stop ? JT.grey : JT.trail; lens(g, d * 0.3, d, 1.6 + z * 2.4); g.fill(); g.translate(d, 0); fist(g, sz, stop ? '#d8dce8' : JT.skin, JT.deep, a * (0.35 + z * 0.65)); });
  }
  g.globalAlpha = 1;
} });
function jotaro(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jotaro', own: 1,
    cast: function (c) { cast0(c, JT.st, 'back', 0.3, big ? 4 : 3); c.sfx('swoosh'); if (big) { c.wash(JT.grey, 0.1, 0.8); c.ring(c.ux, c.uy, 26, JT.grey, { inv: 1, dur: 0.4 }); c.sfx('freeze'); } },
    beat: function (c) {
      var hit = function (x, y) { c.burst(x, y - 0.4, [JT.skin, W, JT.st], 2, { spd: 60, up: 10, life: 0.2, size: 2 }); }, D = Math.min(80, Math.max(30, c.dist * 16 + 10));
      c.fx('jotaro_stand', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, big: big, rch: D, n: big ? 14 : 11, rate: 7, lean: c.lite, dur: big ? 1.3 : 1 });
      if (!big) [0.12, 0.26, 0.4, 0.54, 0.68].forEach(function (d, j) { c.at(d, function () { c.sfx('punch'); c.hits(hit, 5); if (j === 4) c.shake(0.2); }); });
      c.at(big ? 0.72 : 0.78, function () { c.boom('punch').shake(big ? 0.42 : 0.24).stop(big ? 0.08 : 0.05); if (big) c.flash(W, 0.08); c.hits(function (x, y) { hit(x, y); c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: big ? 22 : 15, w: 3, c: JT.st, dur: 0.4 }); c.light(x, y, 26, JT.st, 0.65, 0.2); }, 5); });
    } });
}
jotaro('w_jotaro', false); jotaro('w_jotaro_x', true);


function netero(sid,big){
  var S=DS.SKILLS[sid];if(!S||!S.beats)return;
  X.reg(sid,{tier:big?5:4,guest:'ali',own:1,
    cast:function(c){
      cast0(c,'#ffcd55','sink',S.beats[1]-.1,2);
      c.sfx('holy');DS.palmWind.open(c,true);
    },
    beat:function(c,i,last){
      var T=tgt(c);
      if(!i){c.light(c.o[0],c.o[1]-.6,24,'#ffd468',.43,.36);return;}
      DS.palmWind.land(c,T,true,big,last,i);
      if(!last){c.sfx('slam').shake(.13).light(T.x,T.y,18,'#ffe9a4',.44,.13);return;}
      c.boom('quakeHit').shake(big?.45:.3).stop(big?.08:.06).light(T.x,T.y,big?34:25,'#ffe8ac',.62,.23);
      c.fx('crack',{x:T.x,y:T.y+.3,r:big?30:22,n:7,c:'#ffbc47',dur:1.3});
      c.burst(T.x,T.y,['#d57453','#ffd46e',W],big?9:5,{spd:48,up:55,life:.55,grav:150,size:2});
    },
    cancel:function(c){DS.palmWind.cancel(c);}
  });
}
netero('w_ali',false);netero('w_ali_x',true);


var AK = { ice: '#8ae8ff', deep: '#163a7a', pink: '#ff6aa8', line: '#2a2a90', w: '#f0fcff' };
X.kind('akaza_compass', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var r = (p.big ? 72 : 56) * out(f / 0.2), a = X.env(f, 0.05, 0.2), sp = V.calmN ? 0 : f * 0.6, i, an, L;
  g.globalAlpha = a * 0.45; g.fillStyle = AK.deep; blob(g, x, y + 2, r, r * 0.5); g.fill(); g.globalAlpha = a * 0.5; g.fillStyle = AK.ice; blob(g, x, y + 2, r * 0.8, r * 0.4); g.fill();
  for (i = 0; i < 12; i++) { an = sp + i * PI / 6; L = i % 3 ? r * 0.62 : r; g.save(); g.translate(x, y + 2); g.scale(1, 0.5); g.rotate(an); g.globalAlpha = a; g.fillStyle = i % 3 ? AK.deep : AK.w; lens(g, 3, L, i % 3 ? 2.6 : 4.4); g.fill();
    if (!(i % 3)) { g.fillStyle = AK.pink; g.beginPath(); g.moveTo(L + 2, 0); g.lineTo(L - 7, -5); g.lineTo(L - 15, 0); g.lineTo(L - 7, 5); g.closePath(); g.fill(); } g.restore(); }
  g.globalAlpha = a; g.fillStyle = AK.w; blob(g, x, y + 2, 6, 3); g.fill();
  g.globalAlpha = 1;
} });
X.kind('akaza_jab', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2, D = max(8, Math.sqrt(dx * dx + dy * dy)), k = out(f / 0.25), a = f < 0.5 ? 1 : (1 - f) / 0.5, far = 230 * out(f / 0.4);
  frame(g, x, y - 6, Math.atan2(dy, dx), function () {
    g.globalAlpha = a * 0.3; g.fillStyle = AK.ice; lens(g, 4, max(D * k, far), 9); g.fill();      // 화면 끝까지 가는 충격줄기
    g.globalAlpha = a; g.fillStyle = AK.deep; lens(g, 6, max(D * k, far * 0.9), 3.4); g.fill(); g.fillStyle = AK.w; lens(g, D * k * 0.3, max(D * k, far * 0.85), 1.4); g.fill();
    g.translate(D * k - 4, 0); fist(g, 1.6, AK.pink, AK.line, a, AK.ice);
  });
  g.globalAlpha = 1;
} });
function akaza(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.5, 0.64, 0.78, 1.05], w: [0.2, 0.2, 0.2, 0.4], k: (big ? U.m.akx : U.m.ak) || 1, desc: S.desc.replace('둘레 3칸 적에게 기공', '둘레 3칸 적에게 곧은 주먹을 네 번 뻗어 모두 기공') });
  var B = DS.SKILLS[sid].beats || [0], n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akaza', own: 1,
    cast: function (c) { cast0(c, AK.ice, 'sink', B[0], 3); c.sfx('freeze'); c.fx('akaza_compass', { x: c.ux, y: c.uy, big: big, dur: B[n] + 0.5 }); },
    beat: function (c, i, last) {
      if (!c.calm) c.lunge(c.dx * (i % 2 ? -0.4 : 0.4), c.dy);
      c.hits(function (x, y, j, u) { if (j < (last ? 6 : 3)) c.fx('akaza_jab', { x: c.o[0], y: c.o[1], tid: u && u.id, lx: x, ly: y, dur: last ? 0.4 : 0.26 }); }, 6);
      if (!last) { c.sfx('punch').light(c.o[0], c.o[1], 22, AK.ice, 0.45, 0.12); return; }
      c.boom('iceBreak').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 44 : 34, AK.ice, 0.8, 0.3);
      c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 8, r: big ? 48 : 38, w: 3, c: AK.ice, dur: 0.5 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [AK.ice, W, AK.pink], big ? 5 : 3, { spd: 80, up: 18, life: 0.4, size: 2 }); }, 6);
      if (big) c.burst(c.o[0], c.o[1] - 0.2, [AK.ice, W, AK.pink], 14, { spd: 120, up: 10, life: 0.5, size: 2, flat: 1 });
    } });
}
U.m.ak = 1.26; U.m.akx = 1.2;      // 아카자: 네 번 나눠 때리면 방어에 네 번 깎인다. 옛 한 방과 같게 잰 배수 (tools/skdmg.js)
akaza('w_akaza', false); akaza('w_akaza_x', true);


var YJ = { red: '#d8342c', blue: '#6ac8ff', deep: '#1a3a8a', skin: '#f2d6b0', blk: '#120c18', spark: '#ff2a4a' };
function bolt(g, L, w, sd, k) { var P = [], i, n = 7; for (i = 0; i <= n; i++) P.push([L * i / n, i && i < n ? (hs(i + k * 5, sd) - 0.5) * L * 0.2 : 0]); return P; }
X.kind('yuji_hit', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), s = p.s, k = out(f / 0.25), q = u01((f - 0.3) / 0.5), a = f < 0.7 ? 1 : (1 - f) / 0.3, fx = t[0] - s * (14 - 8 * k), i;
  frame(g, fx, t[1] - 8, s < 0 ? PI : 0, function () { fist(g, p.blk ? 1.9 : 1.4, YJ.skin, '#5a2a1e', a * (1 - q * 0.8), p.blk ? 0 : YJ.blue); });
  if (q > 0 && q < 1) { g.globalAlpha = (1 - q) * 0.85; g.fillStyle = YJ.blue; blob(g, t[0], t[1] - 8, 5 + q * 16, 4 + q * 12); g.fill(); g.globalAlpha = (1 - q); g.fillStyle = YJ.deep; blob(g, t[0], t[1] - 8, 3 + q * 13, 2.4 + q * 10); g.fill(); g.fillStyle = W; blob(g, t[0], t[1] - 8, 1 + q * 6, 1 + q * 4.6); g.fill(); }
  if (p.blk) { var b = u01((f - 0.12) / 0.6), m = V.calmN ? 0 : Math.floor(f * 14);      // 한 박자 늦게 뻗는 검은 번개
    if (b > 0 && b < 1) for (i = 0; i < (p.lean ? 3 : 5); i++) { var an = (s < 0 ? PI : 0) + (i - 2) * 0.6 + (hs(i, p.sd) - 0.5) * 0.3, L = (p.big ? 64 : 46) * out(b / 0.4) * (0.7 + hs(i + 4, p.sd) * 0.5);
      frame(g, fx + s * 8, t[1] - 8, an, function () { var P = bolt(g, L, 3, p.sd + i, m); band(g, P, 6.4 * (1 - b * 0.5), 1, YJ.spark, YJ.blk, 0, 1 - b * b); }); } }
  g.globalAlpha = 1;
} });
X.kind('yuji_doom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), e = out(f / 0.3), a = 1 - u01((f - 0.3) / 0.7), i;
  g.globalAlpha = a * 0.6; g.fillStyle = p.big ? YJ.blk : YJ.deep; blob(g, t[0], t[1] - 8, 8 + e * 22, 6 + e * 17); g.fill();
  for (i = 0; i < 6; i++) frame(g, t[0], t[1] - 8, i * PI / 3 + 0.3, function () { band(g, bolt(g, 10 + e * 22, 2, p.sd + i, 0), 2.6, 0.4, p.big ? YJ.spark : YJ.blue, p.big ? YJ.blk : W, 0, a); });
  g.globalAlpha = 1;
} });
function yuji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1, dm = (S.eff.filter(function (e) { return e.t === 'wDoom'; })[0] || {}).dur || 3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kenshiro', own: 1,
    cast: function (c) { ownLate(c); cast0(c, YJ.blue, 'back', B[0], 4); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.fx('yuji_hit', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, s: c.s0, blk: last, big: big, lean: c.lite, dur: last ? 0.75 : 0.34 });
      c.sfx('punch'); c.at(0.08, function () { c.sfx(last ? 'thunder' : 'qi').light(T.x, T.y, last ? 40 : 22, last ? YJ.spark : YJ.blue, last ? 0.8 : 0.45, 0.15); });      // 늦게 닿는 두 번째 울림
      if (!last) return;
      c.shake(big ? 0.4 : 0.28).stop(big ? 0.09 : 0.06); if (big) c.flash(YJ.blk, 0.08);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 30 : 22, w: 3, c: YJ.spark, dur: 0.45 });
      c.burst(T.x, T.y - 0.3, [YJ.blk, YJ.spark, W], big ? 12 : 8, { spd: 110, up: 20, life: 0.4, size: 2 });
      c.at(dm, function () { c.fx('yuji_doom', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, big: big, dur: 0.6 }); c.boom('boom').shake(0.2); });
    } });
}
yuji('w_kenshiro', false); yuji('w_kenshiro_x', true);


var GR = { w: '#f4faff', aq: '#7ae0ff', dk: '#16324a', pu: '#a86aff', pk: '#ff8ae0', vo: '#0e0820', star: '#ffe8ff', rock: '#8a8070' };
function spiral(cx, cy, r0, r1, a0, sw, n) { var P = [], i, t, r; for (i = 0; i <= n; i++) { t = i / n; r = r0 + (r1 - r0) * t; P.push([cx + cos(a0 + sw * t) * r, cy + sin(a0 + sw * t) * r * 0.72]); } return P; }
X.kind('garou_flow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.05, 0.15), sp = V.calmN ? 0.6 : f * p.rate * PI * 2, gather = f < 0.75 ? 1 : 1 - u01((f - 0.75) / 0.25), i, R = (p.big ? 40 : 32) * out(f / 0.18) * (0.25 + 0.75 * gather);
  for (i = 0; i < 3; i++) band(g, spiral(t[0], t[1] - 9, R * 0.3, R, sp + i * PI * 2 / 3, PI * 0.85, 9), 1, p.big ? 6.5 : 5.2, p.big ? GR.vo : GR.dk, p.big ? GR.pu : GR.aq, p.big ? GR.pk : GR.w, a);
  if (p.big) for (i = 0; i < 6; i++) { g.globalAlpha = a * hs(i + Math.floor(f * 12), p.sd); g.fillStyle = GR.star; g.fillRect(t[0] + (hs(i, p.sd) - 0.5) * R * 2.2, t[1] - 9 + (hs(i + 5, p.sd) - 0.5) * R * 1.6, 1.6, 1.6); }
  g.globalAlpha = 1;
} });
X.kind('garou_cosmos', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), e = out(f / 0.3), a = f < 0.4 ? 1 : 1 - (f - 0.4) / 0.6, r = (p.big ? 40 : 30) * e, i, an, d;
  g.globalAlpha = a * 0.35; g.fillStyle = p.big ? GR.pu : GR.aq; blob(g, t[0], t[1] - 9, r * 1.35, r); g.fill();
  g.globalAlpha = a * 0.78; g.fillStyle = p.big ? GR.vo : GR.dk; blob(g, t[0], t[1] - 9, r, r * 0.74); g.fill(); g.globalAlpha = a;
  g.fillStyle = p.big ? GR.pu : GR.aq; blob(g, t[0], t[1] - 9, r * 0.55, r * 0.12); g.fill();      // 빛의 띠 (은하)
  for (i = 0; i < (p.lean ? 6 : 12); i++) { an = hs(i, p.sd) * PI * 2; d = hs(i + 6, p.sd) * r * 0.9; g.fillStyle = i % 3 ? GR.star : W; g.fillRect(t[0] + cos(an) * d, t[1] - 9 + sin(an) * d * 0.7, i % 4 ? 1.4 : 2.4, i % 4 ? 1.4 : 2.4); }
  g.fillStyle = W; blob(g, t[0], t[1] - 9, 3 * (1 - e) + 1, 3 * (1 - e) + 1); g.fill();
  g.globalAlpha = 1;
} });
function garou(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1, dm = (S.eff.filter(function (e) { return e.t === 'wDoom'; })[0] || {}).dur || 3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'garou', own: 1,
    cast: function (c) { ownLate(c); cast0(c, big ? GR.pu : GR.aq, 'sink', B[0], 2); c.sfx('wind'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) c.fx('garou_flow', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, big: big, rate: 2.2, dur: B[n] - B[0] + 0.3 });
      c.sfx('punch').light(T.x, T.y, last ? 34 : 20, big ? GR.pu : GR.aq, last ? 0.7 : 0.4, 0.14);
      c.burst(T.x, T.y - 0.4, [big ? GR.pu : GR.aq, GR.w], last ? 6 : 2, { spd: 50, up: 10, life: 0.3, size: 2, flat: 1 });
      if (!last) return;
      if (!c.calm) c.pose('back', 0.14, 5).lunge(c.dx, c.dy);
      c.shake(big ? 0.34 : 0.22).stop(big ? 0.07 : 0.05);
      c.fx('garou_cosmos', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: big ? 0.8 : 0.6 }); c.light(T.x, T.y, big ? 42 : 32, big ? GR.pu : GR.aq, 0.75, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 26 : 20, w: 3, c: big ? GR.pu : GR.w, dur: 0.45 });
      c.at(dm, function () {      // 쌓인 힘이 몸 안에서 바위를 부수듯 터진다
        var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y;
        c.boom('quakeHit').shake(0.24).light(x, y, 32, big ? GR.pu : GR.w, 0.7, 0.25);
        c.fx('crack', { x: x, y: y + 0.3, r: big ? 24 : 18, n: 6, c: big ? GR.pu : GR.aq, dur: 1.6 });
        c.burst(x, y - 0.2, [GR.rock, '#5a5448', big ? GR.star : GR.w], big ? 12 : 9, { spd: 70, up: 50, life: 0.6, grav: 160, size: 2 });
      });
    } });
}
garou('w_garou', false); garou('w_garou_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }

function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}

function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}

function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }

function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    pulse: o.pulse, cancel: o.cancel, motion: o.motion,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}



var FR = { rim: '#b98cff', glow: '#6a3fd0', pale: '#efe6ff', gold: '#ffe08a' };
X.kind('frieren_seal', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.08, 0.15), i, k, q, r = V.calmN ? 0 : time * 4;
  for (i = 0; i < p.n; i++) {
    q = out(f * p.dur / (0.08 + i * 0.05)); if (q <= 0) continue; k = i - (p.n - 1) / 2;
    frame(g, x - p.s * (8 + abs(k) * 3), y - 16 - k * 9 - abs(k) * 2, 0, function () { ring(g, 7 * q, i % 2 ? FR.pale : FR.rim, a, r + i, 6, 1); dot(g, 0, 0, 5 * q, FR.glow, a * 0.25); });
  }
  g.globalAlpha = 1;
} });
X.kind('frieren_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - 4 - y, D = Math.sqrt(dx * dx + dy * dy), go = out(f * 4);
  frame(g, x, y, Math.atan2(dy, dx), function () { beam(g, D * go * 0.35, D * go * 0.65 + 4, p.w, FR.rim, FR.glow, f < 0.5 ? 1 : (1 - f) * 2); if (f < 0.25) dot(g, D * go, 0, p.w * 1.8, W, 1); });
  g.globalAlpha = 1;
} });
X.kind('frieren_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var go = out(f * 5), w = max(0.5, p.w * (f < 0.6 ? 1 : 1 - (f - 0.6) / 0.4) * (V.calmN ? 1 : 1 + sin(time * 50) * 0.04)), a = f < 0.75 ? 1 : (1 - f) / 0.25, q, t;
  frame(g, x, y - 4, p.a, function () { beam(g, 4, p.len * go, w, FR.rim, FR.glow, a); g.translate(12, 0); ring(g, 5 + w * 0.7, FR.pale, a, time * 6, 8, 2); });
  if (p.sky && (q = u01((f - 0.25) / 0.25)) > 0) { t = follow(V, p); frame(g, t[0], t[1], -PI / 2, function () { beam(g, -6, 150 * out(q), w * 0.8, FR.gold, FR.rim, a); }); frame(g, t[0], t[1] - 120, 0, function () { ring(g, 22, FR.gold, a, time * 3, 10, 0.35); }); }
  g.globalAlpha = 1;
} });
function frieren(sid, big) {
  var n = big ? 6 : 4;
  ult(sid, big, 'frieren', { col: FR.rim, pose: 'rise',
    combo: { beats: big ? [0.5, 0.58, 0.66, 0.74, 0.82, 0.9, 1.35] : [0.38, 0.48, 0.58, 0.68, 1.0], w: big ? [1, 1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2.4], k: big ? 1.43 : 1.35, push: big ? [1, 3, 6] : [2, 4],
      desc: big ? '4칸 안의 적 하나에게 숨긴 마력을 다 풀어 빛살 여섯 줄기를 꽂고, 굵은 빛줄기와 하늘의 빛기둥으로 끝낸다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.'
        : '4칸 안의 적 하나에게 가는 빛살 네 줄기를 꽂고 굵은 빛줄기로 끝낸다. 모두 더해 마법 380%. 두 칸 밀어낸다. 옛날에는 무서운 마법이었는데 이제는 누구나 쓴다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c, B, L) {
      c.fx('frieren_seal', { x: c.ux, y: c.uy, s: c.s, n: n, dur: B[L - 1] + 0.15 });
      if (big) { c.ring(c.ux, c.uy, 26, FR.pale, { inv: 1, dur: B[0] }); c.fx('column', { x: c.ux, y: c.uy, w: 10, h: 70, c: FR.rim, a: 0.35, dur: B[0] + 0.2 }); }
    },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, k = i % n - (n - 1) / 2;
      if (!last) { c.fx('frieren_bolt', { x: c.ux - c.s * (0.5 + abs(k) * 0.18), y: c.uy - 1 - k * 0.56, tid: T.id, lx: x, ly: y, w: big ? 1.6 : 1.3, dur: 0.22 }); c.sfx('zap').light(x, y, 22, FR.rim, 0.5, 0.12); sp(c, x, y, [FR.pale, FR.rim, W], 4, 80); return; }
      if (!c.calm) c.pose('back', 0.22, 5);
      c.fx('frieren_beam', { x: c.ux, y: c.uy, a: Math.atan2(y - c.uy, x - c.ux), len: (dist(c.ux, c.uy, x, y) + (big ? 5 : 3)) * 16, w: big ? 7 : 5, sky: big, tid: T.id, lx: x, ly: y, dur: big ? 0.8 : 0.55 });
      c.boom('charge').shake(big ? 0.4 : 0.24).stop(big ? 0.08 : 0.05).light(x, y, 44, FR.pale, 0.8, 0.35).fx('stain', { x: x, y: y + 0.2, r: big ? 22 : 15, c: FR.glow, dur: 1.6 });
      if (big) { c.flash(FR.pale, 0.08).wash(FR.glow, 0.08, 0.8); c.at(0.22, function () { c.boom('meteorHit').fx('crack', { x: x, y: y + 0.3, r: 22, n: 7, c: FR.gold, dur: 2 }); }); }
      sp(c, x, y, [FR.pale, FR.rim, FR.gold], big ? 14 : 8, 140);
    } });
}
frieren('w_frieren', false); frieren('w_frieren_x', true);



var HP = { red: '#ff5a4a', deep: '#a8162a', pale: '#ffe0d8', sil: '#dff2ff', blue: '#8fc8ff', mist: '#5a86c8' };
X.kind('harry_jet', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] + 2 - y, D = Math.sqrt(dx * dx + dy * dy), L = D * out(f * p.dur / 0.1), a = f > 0.9 ? (1 - f) / 0.1 : 1, k = V.calmN ? 0 : time * 30, w = 2.2 + sin(k) * (V.calmN ? 0 : 0.5), i, q;
  frame(g, x, y - 6, Math.atan2(dy, dx), function () {
    beam(g, 4, L - 4, w * 1.15, HP.red, HP.deep, a);
    for (i = 0; i < 3; i++) { q = (f * p.dur * 3 + i / 3) % 1; dot(g, 4 + (L - 4) * q, 0, w * 1.6, HP.pale, a * (1 - q)); }
    dot(g, L, 0, 4 + sin(k * 1.3) * (V.calmN ? 0 : 1.2), W, a); dot(g, 3, 0, 2.4, HP.red, a);
    q = u01((f * p.dur - p.bt) / 0.3); if (q > 0) { dot(g, D, 0, 6 + 20 * out(q), HP.red, 1 - q); dot(g, D, 0, 3 + 12 * out(q), W, 1 - q); }
  });
  g.globalAlpha = 1;
} });
function stag(g, s, ph, a, col) {      // 달리는 사슴의 실루엣 (앞이 +x)
  var l = sin(ph) * 3, i;
  g.globalAlpha = a; g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 0, 9 * s, 4.6 * s, -0.08, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(5 * s, -2 * s); g.lineTo(10 * s, -9 * s); g.lineTo(13 * s, -8 * s); g.lineTo(8 * s, s); g.fill();
  g.beginPath(); g.ellipse(13 * s, -10 * s, 3.6 * s, 2.1 * s, 0.4, 0, TAU); g.fill();
  g.lineWidth = 1.6 * s; g.beginPath(); [[-6, l], [-3, -l], [4, -l], [7, l]].forEach(function (q) { g.moveTo(q[0] * s, 3 * s); g.lineTo((q[0] + q[1]) * s, 10 * s); }); g.stroke();
  g.lineWidth = 1.1 * s; g.beginPath(); for (i = -1; i <= 1; i += 2) { g.moveTo(12 * s, -12 * s); g.lineTo((10 + i * 2) * s, -19 * s); g.moveTo((11 + i) * s, -15 * s); g.lineTo((7 + i * 3) * s, -16 * s); } g.stroke();
}
X.kind('harry_stag', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), el = f * p.dur, run = out(u01((el - p.t0) / 0.16)), a = env(f, 0.12, 0.18), ph = V.calmN ? 0 : el * 26, cx = x + (t[0] - x) * run - p.s * 6, cy = y + (t[1] - y) * run - 6 - abs(sin(ph * 0.5)) * 3;
  a *= u01(el / p.t0);
  frame(g, cx, cy, 0, function () { g.scale(p.s, 1); if (el > p.t2) g.rotate(-0.5 * u01((el - p.t2) / 0.15)); stag(g, 1.35, ph, a * 0.25, HP.mist); stag(g, 1.12, ph, a * 0.8, HP.blue); stag(g, 1, ph, a, HP.sil); });
  g.globalAlpha = 1;
} });
function harry(sid, big) {
  var col = big ? HP.sil : HP.red;
  ult(sid, big, 'harry', { col: big ? HP.blue : HP.red, snd: big ? 'chant' : 'swoosh',
    combo: { beats: big ? [0.62, 0.74, 0.86, 0.98, 1.1, 1.5] : [0.3, 0.46, 0.62, 0.95], w: big ? [1, 1, 1, 1, 1, 3] : [1, 1, 1, 2.2], k: big ? 1.43 : 1.37, push: big ? [1, 3, 5] : [1, 3],
      desc: big ? '4칸 안의 적 하나를 은빛 사슴이 다섯 번 들이받고 빛을 터뜨린다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.'
        : '4칸 안의 적 하나를 붉은 빛줄기로 세 번 밀고 터뜨린다. 모두 더해 마법 380%. 두 칸 밀어낸다. 아는 주문이 이것뿐이라는 말도 있다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' },
    cast: function (c, B, L) {
      var T = tgt(c);
      if (big) { c.pc = c.fx('harry_stag', { x: c.ux, y: c.uy, s: c.s, tid: T.id, lx: T.x, ly: T.y, t0: B[0] - 0.12, t2: B[L] - 0.18, dur: B[L] + 0.45 }); c.fx('stain', { x: c.ux, y: c.uy + 0.2, r: 26, c: HP.mist, dur: B[L] + 0.6 }); c.ring(c.ux, c.uy - 0.4, 30, HP.sil, { inv: 1, dur: B[0] - 0.1 }).burst(c.ux, c.uy - 0.4, [HP.sil, HP.blue], 10, { spd: 20, up: 20, grav: -10, life: 0.6 }); }
      else c.pc = c.fx('harry_jet', { x: c.ux + c.s * 0.4, y: c.uy, tid: T.id, lx: T.x, ly: T.y, bt: B[L] - B[0] + 0.04, dur: B[L] - B[0] + 0.4, d: B[0] - 0.04 });
    },
    beat: function (c, i, last, T) {      // 밀려난 적을 따라간다
      var x = T.x, y = T.y; if (c.pc && T.id != null) c.pc.tid = T.id;
      if (!last) { c.sfx(big ? 'kick' : 'zap').light(x, y, 24, col, 0.5, 0.14).shake(big ? 0.14 : 0.08); sp(c, x, y, big ? [HP.sil, HP.blue, W] : [HP.pale, HP.red, W], 5); return; }
      c.boom(big ? 'holy' : 'charge').shake(big ? 0.42 : 0.24).stop(big ? 0.08 : 0.05).light(x, y, 46, big ? HP.sil : HP.pale, 0.85, 0.4).fx('shock', { x: x, y: y, r: big ? 40 : 26, c: col, c2: big ? HP.blue : HP.deep, w: 2, dur: 0.5 });
      if (big) { c.flash(HP.sil, 0.08).wash(HP.mist, 0.1, 0.9).fx('shock', { x: x, y: y, r: 58, c: HP.blue, c2: HP.mist, w: 3, dur: 0.7 }); c.burst(x, y - 0.6, [HP.sil, HP.blue, W], 16, { spd: 30, up: 50, grav: -10, life: 0.9 }); }
      else sp(c, x, y, [HP.pale, HP.red, HP.deep], 10, 140);
    } });
}
harry('w_harry', false); harry('w_harry_x', true);



var YM = { core: '#7a1608', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', ash: '#d8d0c4', white: '#fff6e0', dark: '#2a2420' };
X.kind('yama_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // m 0 퍼지는 불의 고리 · 1 불기둥의 성 · 2 화면을 채웠다가 칼끝으로 빨려 드는 불길
  var el = f * p.dur, a = p.m > 1 ? 1 : env(f, 0.03, 0.38), k = V.calmN ? 0 : time * 14, gr = out(el / 0.25), q = p.m > 1 ? u01((el - p.t1) / (p.t2 - p.t1)) : 0, e = q * q, bx = x + (p.s || 1) * 4, by = y - 34;
  if (q >= 1) return;
  ringOf(x, y + 4, p.m ? p.r * (1 - e * 0.85) : 10 + p.r * out(f * 1.4), p.n, function (px, py, i) {
    var h = p.m > 1 ? (34 + hs(i, 5) * 30) * gr * (1 - e) : p.m ? p.h * out(f * 3) * (0.85 + hs(i, 9) * 0.3) : (12 + hs(i, p.sd) * 10) * (1 - f * 0.6), m = p.m > 1 ? 2.2 : p.m ? 1.8 : 1, sw = sin(k + i * 1.7) * (1 + m);
    frame(g, px + (bx - px) * e, py + (by - py) * e, 0, function () { tongue(g, h * 1.2, 5 * m, YM.core, a * 0.5, sw); tongue(g, h, 3.8 * m, YM.red, a, sw); tongue(g, h * 0.65, 2.4 * m, p.m ? YM.org : YM.yel, a, sw * 0.6); if (p.m) tongue(g, h * 0.4, 2.6, YM.white, a, 0); });
  });
  if (p.m > 1) frame(g, x, y + 4, 0, function () { var h = 76 * gr * (1 - e); tongue(g, h * 1.15, 24, YM.core, 0.55, sin(k) * 5); tongue(g, h, 18, YM.red, 1, sin(k) * 5); tongue(g, h * 0.6, 9, YM.yel, 1, 0); });
  g.globalAlpha = 1;
} });
X.kind('yama_stroke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하얗게 사라지는 한 획
  var L = p.len, d = out(f / 0.14), w = f < 0.14 ? 1 : p.w * out((f - 0.14) / 0.14) * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55), i;
  frame(g, x, y - 6, 0, function () {
    var x0 = -L * p.s, x1 = x0 + 2 * L * p.s * d, m = (x0 + x1) / 2, h = (x1 - x0) / 2;
    g.globalAlpha = 0.3 * (f < 0.6 ? 1 : (1 - f) / 0.4); g.fillStyle = YM.ash; U.lens(g, m - h * 1.04, m + h * 1.04, w * 2.6); g.fill();
    g.globalAlpha = f < 0.7 ? 1 : (1 - f) / 0.3; g.fillStyle = W; U.lens(g, m - h, m + h, max(0.6, w)); g.fill();
    if (f > 0.45) for (i = 0; i < 16; i++) dot(g, (hs(i, 4) * 2 - 1) * L, -(f - 0.45) * 30 * hs(i, 2), 1, W, (1 - f) * 1.6);
  });
  g.globalAlpha = 1;
} });
function yama(sid, big) {
  ult(sid, big, 'yamamoto', { col: big ? YM.yel : YM.red, pose: 'sink', snd: 'fireRoar',
    combo: big ? { beats: [1.2], w: [1], k: 1,
      desc: '불길이 칼로 빨려 들고, 칼이 지나간 자리가 하얗게 사라진다. 둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
      : { beats: [0.42, 0.6, 0.78, 1.15], w: [1, 1, 1, 2], k: 1.53, push: [1, 3],
      desc: '칼을 뽑자 불의 고리가 세 번 퍼지고 불기둥이 선다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c, B, L) {
      if (big) {      // 불길 → 빨려 듦 → 고요
        c.fx('yama_ring', { x: c.ux, y: c.uy, m: 2, s: c.s, r: 52, n: c.lite ? 9 : 15, t1: 0.5, t2: 0.85, dur: 0.86 });
        c.wash(YM.red, 0.1, 0.5).shake(0.2);
        c.at(0.5, function () { c.sfx('dark').fx('spike', { x: c.ux + c.s * 0.3, y: c.uy, h: 30, w: 3, c: [W, YM.yel, YM.org], dur: B[L] - 0.4 }); });
        c.at(0.88, function () { c.dim(0.5).wash(YM.dark, 0.1, 0.4); });
      } else { c.fx('spike', { x: c.ux + c.s * 0.3, y: c.uy, h: 26, w: 3, c: [YM.yel, YM.org, YM.red], dur: B[0] + 0.05 }); c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 44, c: '#3a1408', dur: B[L] + 2 }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy;
      if (!last) { c.fx('yama_ring', { x: x, y: y, r: 24 + i * 8, n: c.lite ? 10 : 16, sd: i, dur: 0.6 }); c.sfx('fireRoar'); c.shake(0.12).light(x, y, 40, YM.org, 0.55, 0.2); return; }
      if (big) {
        c.fx('yama_stroke', { x: x + c.s * 1.5, y: y, s: c.s, len: 120, w: 7, lean: c.lite, dur: 0.9 }); c.sfx('slash');
        c.at(0.14, function () { c.boom('quakeHit').shake(0.42).stop(0.08).flash(W, 0.08).light(x + c.s * 2, y, 60, W, 0.8, 0.4); c.fx('crack', { x: x, y: y + 0.3, r: 46, n: 9, c: YM.ash, dur: 2.6 }); c.fx('stain', { x: x, y: y + 0.3, r: 54, c: '#5a5048', dur: 2.6 }); c.burst(x, y, [YM.ash, '#a89a8a', W], 20, { spd: 40, up: 50, grav: 30, life: 1.1 }); });
        return;
      }
      c.boom('fireRoar').shake(0.3).stop(0.05).light(x, y, 50, YM.org, 0.85, 0.45);
      c.fx('yama_ring', { x: x, y: y, m: 1, r: 40, n: c.lite ? 6 : 9, h: 44, dur: 0.95 }); c.wash(YM.red, 0.08, 0.8).burst(x, y, [YM.yel, YM.org, YM.red], 16, { spd: 40, up: 50, grav: -20, life: 0.8 });
    } });
}
yama('w_yamamoto', false); yama('w_yamamoto_x', true);



var JG = { rock: '#2a1c18', rim: '#ff6a1a', hot: '#ffc23a', lava: '#d8300c', smoke: '#5a4a44', white: '#fff4d0' };
X.kind('jogo_geyser', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.h * out(f * 3) * (f < 0.5 ? 1 : 1 - (f - 0.5) * 1.6), a = env(f, 0.02, 0.3), w = p.w, k = V.calmN ? 0 : sin(time * 20) * 1.5;
  oval(g, x, y + 6, w * 2.2, w * 0.8, JG.lava, a * 0.5);
  frame(g, x, y + 6, 0, function () { tongue(g, h * 1.1, w * 1.6, JG.rock, a * 0.6, k); tongue(g, h, w, JG.lava, a, k); tongue(g, h * 0.8, w * 0.5, JG.hot, a, k); });
  g.globalAlpha = 1;
} });
X.kind('jogo_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f * 3.4), a = env(f, 0.02, 0.4), r = p.r * (0.6 + 0.4 * up);
  ringOf(x, y + 4, r, p.lean ? 8 : 14, function (px, py, i) { frame(g, px, py, (px - x) / r * 0.5, function () { var h = p.h * up * (0.7 + hs(i, 3) * 0.5); tongue(g, h * 1.1, 7, JG.rock, a * 0.7, 0); tongue(g, h, 5, JG.lava, a, 0); tongue(g, h * 0.55, 2.6, JG.hot, a, 0); }); });
  g.globalAlpha = 1;
} });
X.kind('jogo_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 내려오는 큰 별똥
  var q = Math.pow(u01(f * p.dur / p.fall), 1.6), R = p.r * (0.6 + 0.4 * q), cx = x - 70 * p.s * (1 - q), cy = y - 96 * (1 - q) - 4, a = env(f, 0.1, 0.02), i;
  if (q >= 1) return;
  frame(g, cx, cy, Math.atan2(96, 70 * p.s), function () {
    g.rotate(-PI / 2); tongue(g, R * 5, R * 1.2, JG.rim, a * 0.4, 0); tongue(g, R * 3.5, R * 0.8, JG.hot, a * 0.8, V.calmN ? 0 : sin(time * 30) * 2);
  });
  dot(g, cx, cy, R * 1.12, JG.rim, a); dot(g, cx + R * 0.1, cy + R * 0.08, R, JG.rock, a);
  for (i = 0; i < 4; i++) dot(g, cx + R * (hs(i, 6) - 0.5), cy + R * (hs(i, 8) - 0.5), 1.6, JG.lava, a);
  g.globalAlpha = 1;
} });
X.kind('jogo_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불덩이가 부풀었다가 검게 꺼진다
  var R = p.r * out(f * 3), a = f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7, hole = u01((f - 0.15) / 0.5);
  [[1.15, JG.rock, 0.5], [1, JG.rim, 1], [0.7, JG.hot, 1], [0.4, JG.white, 1]].forEach(function (L) { g.globalAlpha = a * L[2]; g.fillStyle = L[1]; g.beginPath(); g.ellipse(x, y + 2, R * L[0], R * L[0] * 0.62, 0, PI, 0); g.ellipse(x, y + 2, R * L[0], R * L[0] * 0.28, 0, 0, PI); g.fill(); });
  if (hole > 0) oval(g, x, y + 2, R * 0.9 * hole, R * 0.26 * hole, JG.rock, a * hole);
  g.globalAlpha = 1;
} });
function jogo(sid, big) {
  ult(sid, big, 'jogo', { col: JG.rim, pose: 'shake', snd: 'fireRoar',
    combo: { beats: big ? [0.75, 0.88, 1.01, 1.6] : [0.42, 0.58, 0.74, 1.1], w: big ? [1, 1, 1, 2.6] : [1, 1, 1, 2], k: big ? 1.34 : 1.42, push: [1, 3],
      desc: big ? '큰 별똥의 부스러기가 세 번 떨어지고 별똥이 내리꽂힌다. 둘레 3칸 적에게 모두 더해 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.'
        : '발밑에서 용암이 세 번 솟고 둘레가 터진다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' },
    cast: function (c, B, L) {
      c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 44 : 34, n: 8, c: JG.rim, dur: B[L] + 2 });
      if (big) { c.fx('jogo_meteor', { x: c.ux + c.s * 1.5, y: c.uy, s: c.s, r: 22, fall: B[L], dur: B[L] + 0.02 }); c.fx('shadow', { x: c.ux + c.s * 1.5, y: c.uy, r: 34, dur: B[L] }); c.wash(JG.lava, 0.08, B[L]); }
    },
    beat: function (c, i, last) {
      var x = c.ux + (big ? c.s * 1.5 : 0), y = c.uy;
      if (!last) {
        c.hits(function (tx, ty, j) { if (big) c.fx('drop', { x: tx, y: ty, h: 70, sx: -30 * c.s, head: 'meteor', s: 1, c: JG.rim, dur: 0.18 }); else c.fx('jogo_geyser', { x: tx, y: ty, h: 28 + (j % 3) * 6, w: 4, dur: 0.5 }); c.burst(tx, ty - 0.3, [JG.hot, JG.rim, JG.rock], 3, { spd: 30, up: 40, life: 0.4 }); }, c.lite ? 3 : 6);
        c.sfx(big ? 'emberPop' : 'fireRoar').shake(0.14).light(c.ux, c.uy, 36, JG.rim, 0.5, 0.2); return;
      }
      c.boom(big ? 'meteorHit' : 'quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.05).light(x, y, 56, big ? JG.white : JG.hot, 0.9, 0.5).fx('stain', { x: x, y: y + 0.3, r: big ? 52 : 40, c: '#2a120a', dur: 2.6 });
      c.fx(big ? 'jogo_dome' : 'jogo_crown', { x: x, y: y, r: big ? 50 : 38, h: 30, lean: c.lite, dur: 0.75 });
      c.burst(x, y, [JG.rock, JG.smoke, JG.rim], big ? 22 : 14, { spd: 50, up: 70, grav: 140, life: 0.9, size: 2 });
      if (big) { c.flash(JG.white, 0.1).fx('shock', { x: x, y: y, r: 64, c: JG.hot, c2: JG.rim, w: 3, dur: 0.6 }); }
    } });
}
jogo('w_jogo', false); jogo('w_jogo_x', true);



var GJ = { blue: '#4aa0ff', red: '#ff3a4a', pur: '#b04aff', deep: '#3a0a6a', pale: '#f0e0ff', sky: '#bfe8ff', void: '#05030c' };
function hole(g, x, y, R, a) { dot(g, x, y, R * 1.5, GJ.pur, a * 0.3); dot(g, x, y, R * 1.08, GJ.pale, a); dot(g, x, y, R, GJ.pur, a); dot(g, x, y, R * 0.78, GJ.void, a); }
function orb(g, x, y, r, col, a) { dot(g, x, y, r * 1.9, col, a * 0.3); dot(g, x, y, r, col, a); dot(g, x, y, r * 0.45, W, a); }
X.kind('gojo_purple', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 구슬이 맞닿아 날아간다 (예고 동안)
  var el = f * p.dur, sep = u01(1 - (el - 0.15) / 0.3), m = u01((el - 0.3) / 0.15), go = u01((el - p.t0) / (p.t1 - p.t0)), e = go * go * (3 - 2 * go), tx = p.lx * 16 + 8, ty = p.ly * 16 + 4, s = p.s, ox = x + s * 6, oy = y - 12, R = 3 + 5 * m, j;
  if (el > p.t1) return;
  if (m < 1) { orb(g, ox - s * 10 * sep, oy - 6 * sep, 3.6, GJ.blue, u01(el / 0.15)); orb(g, ox + s * 10 * sep, oy + 6 * sep, 3.6, GJ.red, u01(el / 0.15)); }
  if (m > 0) {
    if (go > 0) for (j = 3; j > 0; j--) orb(g, ox + (tx - ox) * max(0, e - j * 0.08), oy + (ty - oy) * max(0, e - j * 0.08), R * (1 - j * 0.2), GJ.deep, m * 0.35);
    orb(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * (1 + go * 0.6), GJ.pur, m); dot(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * 2.2, GJ.pale, m * 0.15);
  }
  g.globalAlpha = 1;
} });
X.kind('gojo_erase', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지우는 구: 보라 테 안이 검게 비고, 줄며 사라진다
  var R = p.r * (0.45 + 0.55 * out(f * 4)) * (f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45), a = f < 0.7 ? 1 : (1 - f) / 0.3;
  hole(g, x, y - 6, R, a); g.globalAlpha = 1;
} });
X.kind('gojo_wipe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 보랏빛 구가 맞은 자리를 지나 앞을 통째로 지우며 나간다 (뒤에 검게 빈 띠)
  var d = p.len * out(f * 1.3), R = p.r * (f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.55; g.fillStyle = GJ.void; g.fillRect(-p.back, -R * 0.8, d + p.back, R * 1.6); g.globalAlpha = a * 0.5; g.fillStyle = GJ.pur; g.fillRect(-p.back, -R * 0.86, d + p.back, 1.4); g.fillRect(-p.back, R * 0.8, d + p.back, 1.4);
    hole(g, d, 0, R, a);
  });
  g.globalAlpha = 1;
} });
X.kind('gojo_void', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 사람들 아래에 깔리는 영역: 검은 바닥에 별, 보랏빛 테
  var R = p.r * out(f * p.dur / 0.35), a = f < 0.82 ? 1 : (1 - f) / 0.18, i, sx, sy, k = V.calmN ? 0 : time;
  oval(g, x, y + 4, R, R * 0.5, GJ.void, a * 0.78); g.globalAlpha = a * 0.7; g.strokeStyle = GJ.pur; g.lineWidth = 2; g.stroke(); g.strokeStyle = GJ.sky; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y + 4, R * 0.94, R * 0.47, 0, 0, TAU); g.stroke();
  for (i = 0; i < (p.lean ? 16 : 34); i++) { sx = hs(i, 3) * TAU; sy = hs(i, 7) * 0.85 * R; g.globalAlpha = a * (0.4 + 0.6 * abs(sin(k * 3 + i))); g.fillStyle = i % 4 ? W : GJ.sky; g.fillRect(x + cos(sx) * sy, y + 4 + sin(sx) * sy * 0.5, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
  g.globalAlpha = 1;
} });
function gojo(sid, big) {
  ult(sid, big, 'merlin', { col: big ? GJ.sky : GJ.pur, pose: big ? 'rise' : 'back',
    cast: function (c, B) { if (big) { c.fx('gojo_void', { x: c.ux + c.s * 1.5, y: c.uy, r: 84, lean: c.lite, dur: B[0] + 1.2 }); c.wash(GJ.deep, 0.1, B[0] + 0.8); } },
    mark: function (c, e) { c.fx('gojo_purple', { x: c.ux, y: c.uy, s: c.s, lx: c.cx, ly: c.cy, t0: e.dur - 0.32, t1: e.dur, dur: e.dur + 0.02 }); },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, a = Math.atan2(y - c.uy, x - c.ux);
      c.boom(big ? 'holy' : 'thunderBig').shake(big ? 0.42 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 50, big ? GJ.pale : GJ.pur, 0.9, 0.45);
      if (big) { var D = dist(c.ux, c.uy, x, y) * 16; c.flash(GJ.pale, 0.08).wash(GJ.deep, 0.1, 0.8).fx('gojo_wipe', { x: x, y: y, a: a, r: 26, len: 150, back: D, dur: 0.9 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: D + 160, w: 6, c: GJ.pur, c2: GJ.pale, grow: 0.4, dur: 2.4 }); c.spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.void], 16, a, 0.4, { spd: 150, up: 20, life: 0.6, size: 2 }); }
      else { c.fx('gojo_erase', { x: x, y: y, r: 22, dur: 0.6 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, x, y) * 16 + 20, w: 3, c: GJ.pur, c2: GJ.pale, grow: 0.1, dur: 2 }); c.wash(GJ.deep, 0.08, 0.6).spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.deep], 12, a, 0.6, { spd: 130, up: 20, life: 0.5, size: 2 }); }
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: GJ.sky, c2: W, dur: 0.3 }); c.ring(b[0], b[1], 14, GJ.sky, { dur: 0.3 }); } });
}
gojo('w_merlin', false); gojo('w_merlin_x', true);



function sejong(sid, big) {
  ult(sid, big, 'sejong', { col: '#ffce61', pose: 'rise',
    motion: big ? '스물여덟 활자를 맞춰 동료에게 나누기' : '네 번 찍어 완성하는 훈민정음',
    cast: function (c) { DS.printshop.open(c, big); },
    pulse: function (c) { DS.printshop.press(c, false); },
    beat: function (c, i, last) { DS.printshop.press(c, last); },
    cancel: function (c) { DS.printshop.stop(c); }
  });
}
sejong('w_sejong', false); sejong('w_sejong_x', true);



var MG = { sh: '#0a0812', deep: '#2a2240', rim: '#8a7cc8', wolf: '#f4f2ff', gold: '#e8c878' };
X.kind('megumi_pool', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 번지는 그림자 웅덩이와 일렁이는 손
  var R = p.r * out(f * p.dur / 0.3), a = f < 0.8 ? 1 : (1 - f) / 0.2, i, q;
  oval(g, x, y + 4, R, R * 0.42, MG.sh, a * 0.9);
  g.globalAlpha = 1;
} });
function wolf(g, a, col, ph) {      // 뛰는 개의 실루엣 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 8, 3.6, -0.15, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(5, -3); g.lineTo(11, -5); g.lineTo(15, -3.5); g.lineTo(11, -1); g.lineTo(6, 1); g.fill();
  g.beginPath(); g.moveTo(-7, -1); g.quadraticCurveTo(-13, -6, -15, -3); g.lineTo(-7, 1); g.fill();
  g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-5, 2); g.lineTo(-8 - ph * 3, 6); g.moveTo(5, 2); g.lineTo(9 + ph * 3, 5); g.stroke();
}
X.kind('megumi_dog', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 웅덩이에서 솟아 포물선을 그리며 문다
  var q = out(f * 1.6), h = 30 * sin(PI * q), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x + p.s * (-18 + 36 * q), y - 4 - h, p.s * (q < 0.5 ? -0.5 : 0.5) * (1 - abs(q - 0.5) * 2) , function () { g.scale(p.s, 1); wolf(g, a * 0.6, MG.rim, 0); g.scale(0.92, 0.85); wolf(g, a, p.c, V.calmN ? 0 : sin(time * 30)); dot(g, 11, -4, 0.8, p.c === MG.sh ? MG.gold : MG.deep, a); });
  g.globalAlpha = 1;
} });
X.kind('megumi_giant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 먹빛 거인. 내리베고 0.5초 서 있다가 무너진다
  var el = f * p.dur, fall = u01((el - p.ts - 0.6) / 0.35), H = 68 * out(el / 0.25) * (1 - fall * 0.7), a = 1 - fall, sl = out(u01((el - p.ts) / 0.1)), nk = u01((el - p.tn) / 0.08), an = -2.3 + 2.8 * sl, i;
  function body() { g.beginPath(); g.moveTo(-10, 8); g.lineTo(-12, -H * 0.4); g.quadraticCurveTo(-26, -H * 0.62, -20, -H * 0.72); g.quadraticCurveTo(-12, -H * 0.8, -4, -H * 0.76); g.lineTo(-3, -H * 0.82); g.lineTo(3, -H * 0.82); g.lineTo(4, -H * 0.76); g.quadraticCurveTo(12, -H * 0.8, 20, -H * 0.72); g.quadraticCurveTo(26, -H * 0.62, 12, -H * 0.4); g.lineTo(10, 8); g.closePath(); g.ellipse(0, -H * 0.89, 5.5, 7, 0, 0, TAU); }
  frame(g, x + p.s * 22, y + 4, 0, function () {
    g.scale(-p.s, 1); g.globalAlpha = a * 0.9; g.fillStyle = '#100c18'; g.strokeStyle = '#b8a8ff'; g.lineWidth = 2; body(); g.stroke(); g.fill();
    g.fillStyle = '#d8ccff'; [-1, 1].forEach(function (d) { g.beginPath(); g.moveTo(0, -H * 0.96); g.quadraticCurveTo(d * 11, -H * 1.04, d * 14, -H * 0.88); g.lineTo(d * 2, -H * 0.86); g.closePath(); g.fill(); });
    frame(g, 19, -H * 0.68, an, function () { g.fillStyle = '#100c18'; g.strokeStyle = '#b8a8ff'; g.beginPath(); g.moveTo(0, -5); g.lineTo(16, -3.5); g.lineTo(16, 3.5); g.lineTo(0, 5); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#e4e8f4'; U.lens(g, 12, 58, 3.4); g.fill(); g.fillStyle = '#100c18'; U.lens(g, 14, 54, 1.2); g.fill(); });
    if (sl > 0 && sl < 1) { g.globalAlpha = (1 - sl) * 0.9; g.strokeStyle = '#eef2ff'; g.lineWidth = 5; g.beginPath(); g.arc(19, -H * 0.68, 52, -2.3, an); g.stroke(); }
    g.translate(0, -H - 14); g.globalAlpha = a; g.strokeStyle = MG.gold; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.stroke(); g.lineWidth = 1.6; g.beginPath();
    for (i = 0; i < 8; i++) { var t = (nk + (nk > 0 && nk < 1 ? sin(nk * PI) * 0.25 : 0)) * PI / 4 + i * PI / 4; g.moveTo(cos(t) * 3, sin(t) * 3); g.lineTo(cos(t) * 13, sin(t) * 13); } g.stroke();
  });
  g.globalAlpha = 1;
} });
function megumi(sid, big) {
  ult(sid, big, 'megumi', { col: MG.rim, pose: 'sink', snd: 'dark',
    mark: function (c, e) { c.fx('megumi_pool', { x: c.cx, y: c.cy, r: big ? 44 : 34, lean: c.lite, dur: e.dur + (big ? 1 : 0.55) }); if (big) { c.fx('megumi_giant', { x: c.cx, y: c.cy, s: c.s, tn: e.dur - 0.22, ts: e.dur - 0.06, dur: e.dur + 0.95 }); c.at(e.dur - 0.22, function () { c.sfx('shieldSlam'); }); } },
    beat: function (c, i, last, T) {
      var x = c.cx, y = c.cy;
      if (!big) { c.fx('megumi_dog', { x: x, y: y, s: c.s, c: MG.wolf, dur: 0.6 }); c.fx('megumi_dog', { x: x, y: y + 0.4, s: -c.s, c: MG.sh, d: 0.08, dur: 0.6 }); c.boom('dark').at(0.2, function () { c.sfx('kick').shake(0.2); }); }
      else { c.boom('quakeHit').shake(0.45).stop(0.08).flash(MG.rim, 0.06); c.fx('crack', { x: x, y: y + 0.3, r: 44, n: 8, c: MG.gold, dur: 2.2 }); c.fx('shock', { x: x, y: y, r: 56, c: MG.rim, c2: MG.sh, w: 3, dur: 0.6 }); }
      c.light(x, y, 44, MG.rim, 0.7, 0.4).burst(x, y - 0.3, [MG.sh, MG.rim, MG.wolf], big ? 18 : 10, { spd: 60, up: 40, life: 0.6 });
    } });
}
megumi('w_megumi', false); megumi('w_megumi_x', true);



var LW = { blue: '#6ac8ff', deep: '#1a4a8a', pale: '#e8f8ff', yel: '#ffe06a' };
X.kind('law_room', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 반투명한 둥근 막 (사람이 비쳐 보인다)
  var R = p.r * out(f * p.dur / 0.3), a = f < 0.8 ? 1 : (1 - f) / 0.2, k = V.calmN ? 0 : time * 1.5;
  g.globalAlpha = a * 0.14; g.fillStyle = LW.blue; g.beginPath(); g.ellipse(x, y - R * 0.25, R, R * 0.75, 0, 0, TAU); g.fill();
  g.globalAlpha = a * 0.75; g.strokeStyle = LW.blue; g.lineWidth = 1.4; g.stroke(); g.lineWidth = 0.7; g.strokeStyle = LW.pale; g.beginPath(); g.ellipse(x, y - R * 0.25, R * abs(cos(k)), R * 0.75, 0, 0, TAU); g.stroke();
  g.beginPath(); g.ellipse(x, y + 4, R, R * 0.36, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
X.kind('law_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 막 안을 지나는 곧은 칼금
  var q = out(f * 3), a = f < 0.5 ? 1 : (1 - f) * 2;
  frame(g, x, y - 6, p.a, function () { U.slit(g, p.len * q, p.w, W, LW.blue, LW.deep, a); });
  g.globalAlpha = 1;
} });
X.kind('law_cube', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 자리를 바꾸는 네모 조각
  var q = out(f * 2), cx = x + p.ox2 * (1 - q) * 16, cy = y - 6 + p.oy2 * (1 - q) * 16 - sin(PI * q) * 10, a = f < 0.7 ? 1 : (1 - f) / 0.3, r = 4;
  frame(g, cx, cy, V.calmN ? 0.4 : time * 6, function () { g.globalAlpha = a; g.fillStyle = LW.deep; g.fillRect(-r - 1, -r - 1, r * 2 + 2, r * 2 + 2); g.fillStyle = LW.blue; g.fillRect(-r, -r, r * 2, r * 2); g.fillStyle = LW.pale; g.fillRect(-r, -r, r, r); });
  g.globalAlpha = 1;
} });
function law(sid, big) {
  ult(sid, big, 'law', { col: LW.blue, snd: 'ward',
    cast: function (c) { c.ring(c.ux, c.uy, 18, LW.blue, { inv: 1, dur: 0.35 }); },
    mark: function (c, e) { c.fx('law_room', { x: c.cx, y: c.cy, r: big ? 60 : 46, dur: e.dur + (big ? 1.2 : 0.8) }); },
    beat: function (c, i, last) {
      var x = c.cx, y = c.cy, n = big ? (c.lite ? 4 : 7) : 3, j;
      for (j = 0; j < n; j++) c.fx('law_cut', { x: x, y: y, a: hs(j, 3) * PI, len: big ? 96 : 70, w: big ? 2.4 : 2, d: j * 0.06, dur: 0.32 });
      c.boom('slash').shake(big ? 0.35 : 0.22).stop(0.05).light(x, y, 46, LW.blue, 0.75, 0.4);
      c.at(n * 0.06, function () { c.sfx('swoosh'); c.hits(function (tx, ty, k) { c.burst(tx, ty - 0.3, [LW.blue, LW.pale], 4, { spd: 40, life: 0.35 }); if (big) c.fx('law_cube', { x: tx, y: ty, ox2: (hs(k, 5) - 0.5) * 4, oy2: (hs(k, 9) - 0.5) * 2, dur: 0.6 }); }, 6); });
      if (big) { c.at(0.5, function () { c.boom('runeTick').fx('shock', { x: x, y: y, r: 60, c: LW.pale, c2: LW.blue, w: 2, dur: 0.5 }); }); c.flash(LW.pale, 0.06); }
    } });
}
law('w_law', false); law('w_law_x', true);



var UN = { body: '#5ad8b0', deep: '#1a6a5a', pale: '#e8fff6', mist: '#9ff0d8', steel: '#dfe8f0' };
X.kind('unohana_ray', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 미끄러지는 가오리 (위에서 본 모습, 날개가 물결친다)
  var q = f, cx = x + p.s * (-40 + 80 * q), cy = y - 34 - sin(PI * q) * 6, a = env(f, 0.12, 0.2) * 0.85, R = p.r, fl = V.calmN ? 0 : sin(time * 9) * 0.25, j;
  for (j = 0; j < 3; j++) frame(g, cx, cy, 0, function () {
    var k = [1.25, 1.08, 1][j]; g.scale(p.s * k, k * 0.55); g.globalAlpha = a * [0.2, 0.55, 1][j]; g.fillStyle = [UN.mist, UN.deep, UN.body][j];
    g.beginPath(); g.moveTo(R * 0.6, 0); g.quadraticCurveTo(R * 0.2, -R * (0.7 + fl), -R * 0.3, -R * (1 + fl)); g.quadraticCurveTo(-R * 0.15, -R * 0.2, -R * 0.55, 0); g.quadraticCurveTo(-R * 0.15, R * 0.2, -R * 0.3, R * (1 + fl)); g.quadraticCurveTo(R * 0.2, R * (0.7 + fl), R * 0.6, 0); g.fill();
    if (j === 2) { g.strokeStyle = UN.body; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-R * 0.5, 0); g.quadraticCurveTo(-R * 1.1, sin(time * 6) * 3, -R * 1.5, 0); g.stroke(); dot(g, R * 0.25, 0, R * 0.18, UN.pale, a * 0.8); }
  });
  g.globalAlpha = 1;
} });
function unohana(sid, big) {
  ult(sid, big, 'unohana', { col: UN.body, pose: 'rise', snd: 'heal',
    cast: function (c) {
      c.fx('unohana_ray', { x: c.ux, y: c.uy, s: c.s, r: big ? 34 : 26, dur: big ? 1.8 : 1.5 }); c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: big ? 60 : 44, c: UN.deep, dur: 1.6 });
      if (big) c.at(0.55, function () { c.fx('arc', { x: c.ux, y: c.uy, r: 46, a0: 0, sw: TAU, w: 2, c: UN.steel, c2: W, dur: 0.5 }); c.sfx('slash'); });
    },
    beat: function (c) {
      c.hits(function (x, y, k) { c.at(0.2 + k * 0.08, function () { c.fx('stain', { x: x, y: y + 0.2, r: big ? 16 : 12, c: UN.body, dur: 0.9 }); c.burst(x, y - 0.2, [UN.pale, UN.mist, UN.body], big ? 8 : 5, { spd: 8, up: 26, grav: -14, life: 0.9 }); c.ring(x, y, 12, UN.mist, { dur: 0.4 }); }); }, 10);
      c.light(c.ux, c.uy, 50, UN.body, 0.6, 0.8).wash(UN.deep, 0.06, 1.0).boom('heal');
    } });
}
unohana('w_unohana', false); unohana('w_unohana_x', true);



var DJ = { page: '#fbf3dc', ink: '#54548a', gold: '#ffd76a', star: '#dfe6ff', ribbon: '#d8424a' };
function pg(g, w, h, a, lines) { g.globalAlpha = a; g.fillStyle = DJ.ink; g.fillRect(-1, -1, w + 2, h + 2); g.fillStyle = DJ.page; g.fillRect(0, 0, w, h); g.fillStyle = DJ.ink; for (var i = 0; i < lines; i++) g.fillRect(2, 2 + i * 2.6, w - 4 - (i % 3) * 2, 0.9); }
X.kind('dokja_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var o = out(f * 4), a = env(f, 0.06, 0.2), z = p.z, fl = u01((f - 0.25) / 0.3);
  frame(g, x, y - 28 * z - 6, 0, function () {
    g.scale(z * o, z); pg(g, 11, 15, a, 5); g.save(); g.scale(-1, 1); pg(g, 11, 15, a, 5); g.restore();
    g.fillStyle = DJ.ribbon; g.fillRect(-0.8, 13, 1.6, 7);
    if (fl > 0 && fl < 1) { g.save(); g.scale(cos(fl * PI), 1); pg(g, 11, 15, a, 5); g.restore(); }
  });
  if (fl > 0) dot(g, x, y - 28 * z, 18 * z, DJ.gold, a * 0.18);
  g.globalAlpha = 1;
} });
X.kind('dokja_page', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 책장이 회오리로 돌아 오르다가 아군 위로 날아가 펼쳐진다
  var el = f * p.dur, a = env(f, 0.05, 0.25), sx = x + p.ox2 * 16, sy = y + p.oy2 * 16, an = el * 13 + p.sd * 1.7, r = 8 + el * 22, hx = sx + cos(an) * r, hy = sy - 10 - el * 70 + sin(an) * r * 0.4, q = out(u01((el - 0.45) / 0.3)), op = u01((el - 0.78) / 0.15), cx = hx + (x - hx) * q, cy = hy + (y - 26 - hy) * q;
  if (el < 0.45 || op <= 0) frame(g, cx, cy, V.calmN ? 0 : sin(an) * 0.8 * (1 - q), function () { g.translate(-3.5, -4.5); pg(g, 7, 9, a, 3); });
  else { frame(g, cx, cy, 0, function () { g.scale(op, 1); pg(g, 8, 10, a, 3); g.scale(-1, 1); pg(g, 8, 10, a, 3); }); dot(g, cx, cy + 5, 9 * op, DJ.gold, a * 0.3 * (1 - f)); if (f > 0.85) dot(g, x, y - 4, 4, DJ.gold, a); }
  g.globalAlpha = 1;
} });
X.kind('dokja_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘의 별자리: 별이 켜지고 선이 이어진다
  var a = env(f, 0.1, 0.25), n = p.lean ? 6 : 10, i, P = [], q;
  for (i = 0; i < n; i++) P.push([x - 150 + 300 * i / (n - 1) + (hs(i, 3) - 0.5) * 20, y - 24 - hs(i, 7) * 26]);
  g.strokeStyle = DJ.star; g.lineWidth = 1.1;
  for (i = 1; i < n; i++) { q = u01(f * 2.4 - i * 0.1); if (q <= 0) continue; g.globalAlpha = a * 0.85; g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q); g.stroke(); }
  for (i = 0; i < n; i++) dot(g, P[i][0], P[i][1], 1.4 + abs(sin(time * 4 + i)) * (V.calmN ? 0 : 1), i % 3 ? DJ.star : DJ.gold, a);
  g.globalAlpha = 1;
} });
function dokja(sid, big) {
  ult(sid, big, 'dokja', { col: DJ.gold, pose: 'rise', snd: 'holy',
    cast: function (c) {
      c.fx('dokja_book', { x: c.ux, y: c.uy, z: big ? 1.5 : 1.15, dur: big ? 1.6 : 1.3 });
      if (big) { c.fx('dokja_sky', { x: c.ux + c.s * 2.5, y: c.uy, lean: c.lite, dur: 1.9 }); c.wash('#1a1a3a', 0.1, 1.6); }
    },
    beat: function (c) {
      c.hits(function (x, y, k) {
        c.fx('dokja_page', { x: x, y: y, ox2: c.ux - x, oy2: c.uy - y, sd: k, d: 0.1, dur: 1.3 });
        c.at(1.05, function () { c.ring(x, y, 12, DJ.gold, { dur: 0.4 }); c.burst(x, y - 1.2, [DJ.gold, DJ.page], 5, { spd: 14, up: -10, grav: 40, life: 0.6 }); });
      }, 10);
      c.light(c.ux, c.uy - 1, 46, DJ.gold, 0.6, 0.8).boom('runeTick'); c.at(0.5, function () { c.sfx('holy'); });
    } });
}
dokja('w_dokja', false); dokja('w_dokja_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;

function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); for (var i = 0; i < 20; i++) { var a = i / 20 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx, y + sin(a) * ry); } g.closePath(); }
function hoop(g, x, y, rx, ry, t) { disc(g, x, y, rx, ry); disc(g, x, y, max(0.1, rx - t), max(0.1, ry - t * ry / rx), 1); g.fill('evenodd'); }      // 둥근 테
function bird(g, x, y, s, k) {      // 날개를 퍼덕이는 새 한 마리 (k: 날갯짓 0~1)
  var w = s * (0.3 + 0.7 * k); g.beginPath(); g.moveTo(x - s, y - w); g.quadraticCurveTo(x - s * 0.3, y - w * 0.2, x, y + s * 0.2); g.quadraticCurveTo(x + s * 0.3, y - w * 0.2, x + s, y - w); g.quadraticCurveTo(x + s * 0.2, y + s * 0.3, x, y + s * 0.6); g.quadraticCurveTo(x - s * 0.2, y + s * 0.3, x - s, y - w); g.fill();
}


var IT = { core: '#07050a', rim: '#9a2a54', hot: '#ff4a5a', glow: '#3a0f2a', moon: '#c8202c' };

X.kind('narutto_crow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), i, q, an, r, n = p.lean ? 5 : 9;
  for (i = 0; i < n; i++) { q = u01(f * 1.6 - i * 0.04); an = hs(i, p.sd) * PI * 2 + q * (p.big ? 3 : 2); r = 6 + q * (p.big ? 46 : 34); var bx = x + cos(an) * r, by = y - 12 + sin(an) * r * 0.55 - q * 10, bs = 5 + hs(i + 9, p.sd) * 2.4, fk = V.calmN ? 0.6 : (sin(time * 22 + i) + 1) / 2; g.globalAlpha = a * (1 - q * 0.6); g.fillStyle = IT.rim; bird(g, bx, by - 0.8, bs + 0.9, fk); g.fillStyle = IT.core; bird(g, bx, by, bs, fk); }
  q = u01((f - 0.35) / 0.4); if (p.eye && q > 0 && q < 1) { g.globalAlpha = sin(PI * q); g.fillStyle = IT.hot; disc(g, x + p.s * 2, y - 10, 2.2, 1.2); g.fill(); g.fillStyle = IT.core; g.fillRect(x + p.s * 2 - 0.5, y - 10.6, 1, 1.2); g.globalAlpha *= 0.4; g.fillStyle = IT.hot; g.fillRect(x + p.s * 2 - 9 * q, y - 10.2, 18 * q, 0.6); }
  g.globalAlpha = 1;
} });

X.kind('narutto_fire', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), up = out(f * 7), a = f > 0.75 ? (1 - f) / 0.25 : 1, H = p.h * up, w = p.w, k = V.calmN ? 0 : time * 9, i, n = 12, P = [];
  for (i = 0; i <= n; i++) { var s = i / n, pk = i % 2 ? 0.42 : 1, hh = H * pk * (0.35 + 0.65 * sin(PI * s)) * (0.8 + 0.3 * sin(k + i * 1.7 + hs(i, p.sd) * 6)); P.push([(s - 0.5) * w * 2 + sin(k * 0.8 + i) * 1.2 * pk, -hh]); }
  function fl(m, dy) { g.beginPath(); g.moveTo(-w * m, dy); for (i = 0; i <= n; i++) g.lineTo(P[i][0] * m, P[i][1] * m + dy); g.lineTo(w * m, dy); g.quadraticCurveTo(0, dy + 4 * m, -w * m, dy); g.closePath(); g.fill(); }
  frame(g, t[0], t[1] + 5, 0, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = IT.glow; fl(1.3, 1); g.globalAlpha = a * 0.95; g.fillStyle = IT.rim; fl(1, 0);
    g.globalAlpha = a * (f < 0.3 ? 0.95 : 0.95 - (f - 0.3) * 0.7); g.fillStyle = IT.core; fl(0.8, 0.4);      // 심지가 점점 옅어져 맞은 이가 비친다
    for (i = 0; i < 6; i++) { var q = (f * 3 + hs(i, p.sd)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = i % 2 ? IT.hot : IT.core; g.fillRect((hs(i + 3, p.sd) - 0.5) * w * 1.6, -H * (0.6 + q * 0.7), 1.6, 2.4); }
  });
  g.globalAlpha = 1;
} });

X.kind('narutto_moon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.15, 0.25), r = p.r * out(f * 3);
  g.globalAlpha = a * 0.25; g.fillStyle = IT.glow; disc(g, x, y, r * 1.5, r * 1.5); g.fill();
  g.globalAlpha = a; g.fillStyle = IT.moon; disc(g, x, y, r, r); g.fill(); g.fillStyle = IT.core; g.globalAlpha = a * 0.35; disc(g, x + r * 0.3, y - r * 0.2, r * 0.75, r * 0.7); g.fill(); g.globalAlpha = 1;
} });
X.sound && X.sound('nar_fire', function (tone, noise) { noise(0.38, 0.22, 380, 0.6, 0, 'lowpass'); tone(110, 55, 0.36, 'sawtooth', 0.08); }, 1.5);
function itachi(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = big ? 0.62 : 0.46;
  X.def(sid, { beats: [T] });      // 한 방 그대로, 눈이 빛날 틈만 둔다
  reg(sid, big, 'narutto', function (c) {
    var s = c.dx < -0.01 ? -1 : 1;
    c.dim(T + 1.2).castPose(IT.rim).pose('sink', T, big ? 5 : 3).sfx('dark');
    c.fx('narutto_crow', { x: c.ux, y: c.uy, s: s, big: big, eye: 1, lean: c.lite, dur: T + 0.5 });
    if (big) { c.fx('narutto_moon', { x: (c.ux + c.cx) / 2, y: min(c.uy, c.cy) - 2.2, r: 20, dur: T + 1.7 }); c.wash(IT.glow, 0.08, T + 1.4); }
    c.light(c.ux, c.uy - 0.6, 24, IT.hot, 0.45, T);
  }, function (c) {
    var t = tgt(c);
    c.fx('narutto_fire', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, h: big ? 40 : 30, w: big ? 11 : 9, dur: big ? 1.5 : 1.3 });
    c.boom('nar_fire').shake(big ? 0.3 : 0.18).light(t.x, t.y - 0.5, 36, IT.hot, 0.6, 0.6);
    c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 20 : 14, a: 0.6, c: IT.core, c2: IT.rim, dur: 2.6 });
    c.spray(t.x, t.y - 0.4, [IT.core, IT.rim, IT.hot], big ? 14 : 9, -PI / 2, 1.2, { spd: 60, up: 30, life: 0.7, size: 2 });
    if (big) { c.ring(t.x, t.y, 26, IT.moon, { inv: 1, dur: 0.5 }); c.fx('narutto_crow', { x: t.x, y: t.y, s: 1, big: 1, lean: c.lite, dur: 1.1 }); c.flash(IT.moon, 0.08); }
  });
}
itachi('w_narutto', false); itachi('w_narutto_x', true);


var MA = { rock: '#3a3346', dark: '#1a1522', rim: '#ff9a3a', hot: '#ffe0a0', smoke: '#5a5266' };

X.kind('madara_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = f * (0.55 + 0.45 * f), h = p.h * (1 - q), sx = p.sx * (1 - q), r = p.r * (0.55 + 0.45 * q), i, P = [], k = V.calmN ? 0 : time * 3;
  for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + k * 0.3, rr = r * (0.78 + hs(i, p.sd) * 0.4); P.push([cos(an) * rr, sin(an) * rr]); }
  frame(g, x + sx, y - h, 0, function () {
    var ang = Math.atan2(-p.h, p.sx), L = r * 4.6, fl = V.calmN ? 0 : sin(time * 40) * 0.12;
    frame(g, 0, 0, ang, function () {      // 꼬리: 바깥은 검은 연기, 안은 달군 불
      g.globalAlpha = 0.5; g.fillStyle = MA.dark; g.beginPath(); g.moveTo(0, -r * 1.05); g.quadraticCurveTo(L * 0.6, -r * (0.7 + fl), L * 1.1, 0); g.quadraticCurveTo(L * 0.6, r * (0.7 - fl), 0, r * 1.05); g.fill();
      g.globalAlpha = 0.85; g.fillStyle = MA.rim; g.beginPath(); g.moveTo(0, -r * 0.8); g.quadraticCurveTo(L * 0.4, -r * 0.35, L * 0.7, 0); g.quadraticCurveTo(L * 0.4, r * 0.35, 0, r * 0.8); g.fill();
      g.fillStyle = MA.hot; g.beginPath(); g.moveTo(0, -r * 0.45); g.quadraticCurveTo(L * 0.2, 0, 0, r * 0.45); g.fill();
    });
    function rock(m, dx, dy) { g.beginPath(); for (i = 0; i < 10; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] * m + dx, P[i][1] * m + dy); g.closePath(); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = MA.hot; rock(1.1, 0, 0); g.fillStyle = MA.rock; rock(1, 0, 0);
    g.fillStyle = MA.smoke; rock(0.55, -r * 0.25, -r * 0.25); g.fillStyle = MA.dark; rock(0.35, r * 0.3, r * 0.25); rock(0.2, -r * 0.35, r * 0.35);
  });
  g.globalAlpha = 1;
} });

X.kind('madara_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f * 2.2), a = f > 0.5 ? (1 - f) / 0.5 : 1, R = p.r * e, i, P = [];
  for (i = 0; i < 14; i++) { var an = i / 14 * PI * 2, rr = R * (0.75 + hs(i, p.sd) * 0.5); P.push([cos(an) * rr, sin(an) * rr * 0.62 - R * 0.35 * (1 - sin(an))]); }
  function blob(m, dy, col, al) { g.globalAlpha = a * al; g.fillStyle = col; g.beginPath(); for (i = 0; i < 14; i++) g[i ? 'lineTo' : 'moveTo'](x + P[i][0] * m, y + P[i][1] * m + dy - f * 10 * m); g.closePath(); g.fill(); }
  blob(1, 0, MA.dark, 0.75); blob(0.72, 2, MA.rim, 0.9 * (1 - f)); blob(0.4, 3, MA.hot, 1 - f * 1.5 > 0 ? 1 - f * 1.5 : 0); g.globalAlpha = 1;
} });
X.sound && X.sound('mad_hit', function (tone, noise) { noise(0.5, 0.3, 260, 0.6, 0, 'lowpass'); tone(80, 32, 0.5, 'sawtooth', 0.12); }, 1.6);
function madara(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'madara', function (c) { c.dim(1.6).castPose(MA.rim).pose('rise', 0.5, big ? 5 : 3).sfx('dark'); c.light(c.ux, c.uy - 1, 22, MA.rim, 0.4, 0.5); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('mad_hit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 44, MA.hot, 0.8, 0.5).flash(MA.hot, big ? 0.1 : 0.06);
    c.fx('madara_boom', { x: x, y: y, r: big ? 38 : 30, dur: big ? 1.1 : 0.9 }); c.fx('shock', { x: x, y: y, r0: 4, r: big ? 46 : 36, w: 4, dust: MA.smoke, c: MA.rim, dur: 0.7 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 34 : 26, n: 8, c: MA.rim, dur: 2.6 });
    c.fx('stain', { x: x, y: y + 0.3, r: big ? 30 : 22, a: 0.7, c: MA.dark, c2: MA.rim, dur: 3 });
    c.burst(x, y, [MA.rock, MA.dark, MA.rim, MA.hot], big ? 26 : 16, { spd: 70, up: 80, grav: 160, life: 0.9, size: 3 });
    if (big) c.wash(MA.rim, 0.08, 0.6);
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    c.fx('shadow', { x: x, y: y, r: big ? 30 : 24, dur: d });
    if (big) { c.fx('madara_rock', { x: x - 0.8, y: y - 0.4, h: 110, sx: 80, r: 28, dur: d + 0.32 }); c.at(d + 0.32, function () { c.fx('shock', { x: x - 0.8, y: y - 0.4, r0: 6, r: 40, w: 4, dust: MA.smoke, c: MA.rim, dur: 0.6 }); c.burst(x - 0.8, y - 0.4, [MA.rock, MA.dark, MA.rim], 14, { spd: 60, up: 70, grav: 160, life: 0.8, size: 3 }).sfx('quakeHit').shake(0.35); }); }      // 두 번째 별: 더 큰 바위가 한 박자 늦게 떨어진다
    c.fx('madara_rock', { x: x, y: y, h: 64, sx: 46, r: big ? 20 : 16, dur: d });
    c.sfx('fallWhistle').streak(8, PI * 0.62, MA.rim, d, 0.2);
  });
}
madara('w_madara', false); madara('w_madara_x', true);


var SU = { core: '#16060a', red: '#e8243a', pale: '#fff0f0', glow: '#5a0a18' };

X.kind('jekyll_shrine', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.35), a = f > 0.85 ? (1 - f) / 0.15 : 1, k = p.sz, i;
  frame(g, x - 6 * k, y + 6, 0, function () {
    g.scale(k, k * up); g.translate(0, 0);
    function body(m, col, al) {
      g.globalAlpha = a * al; g.fillStyle = col; g.beginPath();
      g.moveTo(-34 - m, 0); g.lineTo(-34 - m, -40); g.lineTo(-46 - m, -42); g.quadraticCurveTo(-30, -50 - m, -20, -54 - m); g.lineTo(-24, -60 - m); g.quadraticCurveTo(0, -78 - m, 24, -60 - m); g.lineTo(20, -54 - m); g.quadraticCurveTo(30, -50 - m, 46 + m, -42); g.lineTo(34 + m, -40); g.lineTo(34 + m, 0);
      for (i = 6; i >= 0; i--) { g.lineTo(-18 + i * 6 + 3, i % 2 ? -14 : -4); }      // 아래로 드러난 이빨 문
      g.closePath(); g.fill();
    }
    body(3, SU.glow, 0.45); body(1.2, SU.red, 0.95); body(0, SU.core, 1);
    g.globalAlpha = a; g.fillStyle = SU.red; for (i = -1; i <= 1; i += 2) { g.fillRect(i * 26 - 1.5, -38, 3, 38); } g.fillRect(-40, -43, 80, 1.6); g.fillRect(-22, -57, 44, 1.4);
    g.fillStyle = SU.pale; for (i = 0; i < 7; i++) g.fillRect(-18 + i * 6 + 2, i % 2 ? -22 : -30, 1.6, i % 2 ? 6 : 8);      // 위 이빨
  });
  g.globalAlpha = 1;
} });

X.kind('jekyll_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? (p.n >> 1) : p.n, i;
  for (i = 0; i < n; i++) {
    var t0 = hs(i, p.sd) * 0.7, q = (f - t0) / 0.3; if (q <= 0 || q >= 1) continue;
    var cx = x + (hs(i + 20, p.sd) - 0.5) * p.R * 2.2, cy = y - 4 + (hs(i + 30, p.sd) - 0.5) * p.R, fall = (1 - out(q * 2.2)) * 50, L = 22 + hs(i + 9, p.sd) * 16;
    frame(g, cx + fall * 0.45, cy - fall, -1.1 + (hs(i + 50, p.sd) - 0.5) * 0.5, function () { U.slit(g, L, max(0.5, 2.4 * (1 - q)), SU.core, q < 0.35 ? W : SU.red, SU.glow, 1 - q * q); });
  }
  g.globalAlpha = 1;
} });
X.sound && X.sound('suk_cut', function (tone, noise) { noise(0.06, 0.24, 6200, 0.9, 0, 'highpass'); noise(0.06, 0.2, 4200, 0.9, 0.05, 'highpass'); noise(0.06, 0.2, 5200, 0.9, 0.1, 'highpass'); }, 1.4);
function sukuna(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats, gap = B[1] - B[0];
  reg(sid, big, 'jekyll', function (c) { c.dim(B[1] + 0.9).castPose(SU.red).sfx('dark'); }, function (c, i) {
    if (i === 0) {      // 손가락을 삼키자 뒤로 사당이 솟고, 그 앞에 베는 줄이 비처럼 쏟아진다
      c.fx('jekyll_shrine', { x: c.ux, y: c.uy, sz: big ? 1.1 : 0.85, dur: gap + 1.3 }); c.pose('sink', gap - 0.05, big ? 4 : 3).light(c.ux, c.uy - 1, 30, SU.red, 0.55, gap).sfx('wallUp');
      c.at(gap * 0.4, function () { c.fx('jekyll_rain', { x: c.ux + c.dx * 1.2, y: c.uy + c.dy * 1.2, n: big ? 26 : 16, R: big ? 34 : 24, lean: c.lite, dur: gap * 0.6 + 0.5 }); c.sfx('suk_cut'); });
      return;
    }
    var L = big ? 96 : 70, w = big ? 4.4 : 3.2;      // 마지막 X: 맞는 박자에 크게 엇갈린 두 줄
    c.hits(function (x, y, k, u) { if (k > 1) return; [PI / 4, -PI / 4].forEach(function (a) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: a, len: L * (k ? 0.6 : 1), w: w, core: SU.core, c: SU.red, dur: 0.45 }); }); }, 2);
    c.boom('yoruCut').shake(big ? 0.42 : 0.28).stop(big ? 0.08 : 0.05).light(c.ux, c.uy, 40, SU.red, 0.7, 0.4);
    c.fx('crack', { x: c.ux + c.dx, y: c.uy + c.dy + 0.2, r: big ? 32 : 22, n: 8, c: SU.red, dur: 2.4 });
    c.hits(function (x, y) { c.spray(x, y - 0.3, [SU.core, SU.red, SU.pale], big ? 6 : 4, hs(x * 7 + y, 3) * PI * 2, 1.4, { spd: 90, up: 12, life: 0.4, size: 2 }); }, 6);
    if (big) c.flash(SU.pale, 0.08).wash(SU.glow, 0.08, 0.6);
  });
}
sukuna('w_jekyll', false); sukuna('w_jekyll_x', true);


var DI = { gold: '#ffd84a', deep: '#7a5a10', grey: '#b8b4c8', ink: '#141018', steel: '#e8ecf4' };
X.kind('dio_sphere', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sh = f > 0.75 ? (f - 0.75) / 0.25 : 0, r = p.r * out(f / 0.3) * (1 - sh); if (r < 1) return;
  g.globalAlpha = 0.32 * (1 - sh); g.fillStyle = '#3a3448'; disc(g, x, y - 6, r, r * 0.8); g.fill();
  g.globalAlpha = 0.85 * (1 - sh); g.fillStyle = DI.gold; hoop(g, x, y - 6, r, r * 0.8, 2.6); g.globalAlpha = 1;
} });
X.kind('dio_knives', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), go = u01((f - p.go) / (1 - p.go)), r = 22 * (1 - out(go * 1.6)) + 3, i, an;
  if (go > 0.95) return;
  for (i = 0; i < p.n; i++) { an = i / p.n * PI * 2 + hs(i, p.sd) * 0.4; frame(g, t[0] + cos(an) * r, t[1] - 6 + sin(an) * r * 0.6, an + PI, function () {
    g.scale(1.3, 1.3); g.fillStyle = DI.ink; g.beginPath(); g.moveTo(-7, -2); g.lineTo(7.5, 0); g.lineTo(-7, 2); g.fill(); g.fillStyle = DI.steel; g.beginPath(); g.moveTo(-1, -1.2); g.lineTo(6.4, 0); g.lineTo(-1, 1.2); g.fill(); }); }
} });

var RL = [[DI.ink, -36, -26, 44, 18], [DI.gold, -35, -25, 42, 16], [DI.deep, -35, -13, 42, 4], [DI.ink, -33, -54, 24, 29], [DI.gold, -31, -51, 20, 25], ['#8fd0ff', -28, -48, 14, 10], [DI.ink, -6, -48, 5, 22], ['#5a5866', -5, -47, 3, 20]], RD = [[DI.ink, -26, -10, 10], ['#4a4856', -26, -10, 8.4], [DI.ink, 20, -18, 19], ['#6a6878', 20, -18, 17], ['#9a98a8', 17, -21, 9]];
X.kind('dio_roller', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / p.land), sq = q < 1 ? 1 : f < p.land + 0.05 ? 0.82 : 1 - 0.22 * u01((f - p.push) / 0.08), k = V.calmN ? 0 : time * 5, i;
  if (q < 1) { g.globalAlpha = 0.35 * q; g.fillStyle = '#000'; disc(g, x, y + 6, 17 + 17 * q, 4.5 + 4.5 * q); g.fill(); }
  frame(g, x, y + 6 - 130 * (1 - q * q), 0, function () {
    g.globalAlpha = f > p.push + 0.12 ? max(0, 1 - (f - p.push - 0.12) / 0.15) : 1; g.scale(p.sd2, sq);
    RL.forEach(function (r) { g.fillStyle = r[0]; g.fillRect(r[1], r[2], r[3], r[4]); }); RD.forEach(function (r) { g.fillStyle = r[0]; disc(g, r[1], r[2], r[3], r[3]); g.fill(); });
    g.fillStyle = DI.ink; for (i = 0; i < 6; i++) g.fillRect(19 + cos(i + k) * 12, -19 + sin(i + k) * 12, 2, 2);
  });
  g.globalAlpha = 1;
} });
function dio(sid, big) {
  if (!DS.SKILLS[sid]) return;
  var B = big ? [0.6, 0.7, 0.8, 0.9, 1.0, 1.55] : [0.55, 0.67, 0.79, 0.91, 1.25], last = B.length - 1, R;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2], k: big ? 1.9 : 1.98,
    desc: big ? '시간을 멈추고 둘레 3칸 적을 다섯 번 친 뒤 쇠 굴대로 한 번 더. 모두 마법 260%. 끝에 게이지를 55 깎고 8초 동안 표식(피해 20% 더). 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.'
      : '시간을 멈추고 둘레 3칸 적을 칼로 네 번, 시간이 다시 흐를 때 한 번 더. 모두 마법 200%. 끝에 게이지를 40 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  reg(sid, big, 'dio', function (c) {
    c.dim(B[last] + 0.5).castPose(DI.gold).pose('rise', B[0], big ? 6 : 4).sfx('freeze').wash('#6a6478', 0.1, B[last] - 0.1);
    c.fx('dio_sphere', { x: c.ux, y: c.uy, r: big ? 88 : 72, dur: B[last] + 0.1 });
    c.near(c.ux, c.uy, 3, function (x, y, i, u) { c.fx('dio_knives', { x: x, y: y, tid: u && u.id, lx: x, ly: y, n: 5, go: 0.42, dur: B[0] + 0.25, d: 0.12 }); }, 4);
  }, function (c, i, lastB) {
    if (!lastB) {
      c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: c.rnd(4), jy: c.rnd(4) - 3, a: (i % 2 ? 0.7 : -0.7), len: 20, w: 1.8, core: DI.ink, c: big ? DI.gold : DI.steel, dur: 0.16 }); }, 4);
      c.sfx(big ? 'punch' : 'slash');
      if (!big) return;
      if (i === 0) { var D = B[last] - B[0] + 0.35; R = [c.ux + c.dx * 1.6, c.uy + c.dy * 1.6]; c.fx('dio_roller', { x: R[0], y: R[1], sd2: c.dx < -0.01 ? -1 : 1, land: (B[2] - B[0]) / D, push: (B[last] - B[0]) / D, dur: D }); }
      if (i === 2) { c.boom('meteorHit').shake(0.4).stop(0.06); c.fx('crack', { x: R[0], y: R[1] + 0.3, r: 30, n: 8, c: DI.gold, dur: 2.4 }); }      // 쾅
      if (i > 2) c.shake(0.2).fx('uf_slit', { x: R[0], y: R[1] - 1.6, lx: R[0], ly: R[1] - 1.6, jx: c.rnd(10), jy: c.rnd(6), a: c.rnd(1.2), len: 34, w: 3.6, core: DI.ink, c: DI.gold, dur: 0.2 });      // 굴대 위에서 주먹
      return;
    }
    c.boom(big ? 'meteorHit' : 'thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(DI.gold, big ? 0.1 : 0.07).light(c.ux, c.uy, 44, DI.gold, 0.8, 0.4);
    c.fx('shock', { x: big ? R[0] : c.ux, y: big ? R[1] : c.uy, r0: 6, r: big ? 52 : 44, w: 4, c: DI.gold, dust: DI.grey, dur: 0.6 });
    if (big) c.burst(R[0], R[1], [DI.gold, DI.ink, DI.grey], 20, { spd: 80, up: 70, grav: 160, life: 0.8, size: 3 });
  });
}
dio('w_dio', false); dio('w_dio_x', true);


var VA = { red: '#ff2a3a', core: '#fff0f0', glow: '#7a0a14', ink: '#0a0810', grip: '#3a2a4a' };

X.kind('vader_grip', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = X.env(f, 0.1, 0.2), e = out(f * 1.6), i, j, k = V.calmN ? 0 : time, cx = t[0], cy = t[1] - 9 - 4 * e;
  g.globalAlpha = a * 0.35 * e; g.fillStyle = VA.ink; disc(g, cx, cy, 30, 20); g.fill();      // 짓누르는 어둠
  for (j = 0; j < 3; j++) {      // 공기가 우그러지며 좁혀 드는 고리 셋
    var q = (f * 1.8 + j / 3) % 1, R = 34 * (1 - q) + 4; g.globalAlpha = a * (0.4 + q * 0.6); g.fillStyle = j % 2 ? '#c84a8a' : '#8a3a9a';
    g.beginPath(); for (i = 0; i <= 16; i++) { var an = i / 16 * PI * 2, w = 1 + 0.16 * sin(an * 5 + k * 9 + j); g[i ? 'lineTo' : 'moveTo'](cx + cos(an) * R * w, cy + sin(an) * R * 0.55 * w); }
    for (i = 16; i >= 0; i--) { var an2 = i / 16 * PI * 2, w2 = 1 + 0.16 * sin(an2 * 5 + k * 9 + j); g.lineTo(cx + cos(an2) * (R * w2 - 3.4), cy + sin(an2) * (R * 0.55 * w2 - 2.2)); } g.fill();
  }
  g.globalAlpha = a; g.fillStyle = VA.red; hoop(g, cx, cy, 6, 2.6, 1.2); g.globalAlpha = 1;
} });

X.kind('vader_arc', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), sw = out(f / 0.5) * p.sw, a = f > 0.6 ? (1 - f) / 0.4 : 1, i, n = 18, R = p.r, cx = t[0], cy = t[1] - 8;
  function band(r0, r1, col, al) { g.globalAlpha = a * al; g.fillStyle = col; g.beginPath(); for (i = 0; i <= n; i++) { var an = p.a0 + sw * i / n, th = sin(PI * i / n); g[i ? 'lineTo' : 'moveTo'](cx + cos(an) * (r1 + th * 2), cy + sin(an) * (r1 + th * 2) * 0.6); } for (i = n; i >= 0; i--) { var an2 = p.a0 + sw * i / n, th2 = sin(PI * i / n); g.lineTo(cx + cos(an2) * (r0 - th2 * p.w), cy + sin(an2) * (r0 - th2 * p.w) * 0.6); } g.closePath(); g.fill(); }
  band(R - 2, R + 4, VA.glow, 0.5); band(R - 1, R + 1.6, VA.red, 1); band(R - 0.2, R + 0.6, VA.core, 1);
  g.globalAlpha = 1;
} });

X.kind('vader_saber', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = f < 0.5 ? out(f * 2) : out((1 - f) * 2), px = x + (t[0] - x) * q, py = y - 8 + (t[1] - 8 - (y - 8)) * q - sin(PI * f) * 10, rot = V.calmN ? 0.6 : f * (p.big ? 30 : 22);
  frame(g, px, py, rot, function () { var L = p.big ? 22 : 18; g.globalAlpha = 0.35; g.fillStyle = VA.red; U.lens(g, -L - 4, L + 4, 5.5); g.fill(); g.globalAlpha = 1; g.fillStyle = VA.red; U.lens(g, -L, L, 2.6); g.fill(); g.fillStyle = VA.core; U.lens(g, -L + 2, L - 2, 1.1); g.fill(); g.fillStyle = '#c8ccd8'; g.fillRect(-2.5, -1.2, 5, 2.4); });
  g.globalAlpha = 1;
} });
X.sound && X.sound('vad_hum', function (tone, noise) { tone(92, 88, 0.4, 'sawtooth', 0.07); tone(184, 176, 0.4, 'square', 0.025); }, 1.4);
function vader(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'darthvader', function (c) { c.dim(B[2] + 0.6).castPose(VA.red).sfx('dark'); }, function (c, i, lastB) {
    var t = tgt(c), a = c.ang;
    if (i === 0) { c.fx('vader_grip', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, dur: B[1] - B[0] + 0.25 }); c.pose('rise', 0.5, 3).sfx('curse').light(t.x, t.y - 0.6, 24, VA.grip, 0.5, 0.6); return; }
    if (i === 1) {      // 들어 올린 채로 붉은 칼이 크게 한 바퀴
      if (!c.calm) c.lunge(c.dx, c.dy); c.sfx('vad_hum').shake(0.2).stop(0.04).wash('#120810', 0.08, 0.6);
      c.fx('vader_arc', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: big ? 26 : 21, w: big ? 7 : 5.5, a0: a + PI * 0.9, sw: PI * 1.6, dur: 0.55 });
      c.spray(t.x, t.y - 0.4, [VA.red, VA.core, VA.glow], 7, a, 0.8, { spd: 90, up: 14, life: 0.35, size: 2 });
      return;
    }
    c.fx('vader_saber', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, big: big, dur: 0.7 });
    c.at(0.33, function () {
      c.boom('yoruCut').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(t.x, t.y, 40, VA.red, 0.7, 0.4);
      c.fx('vader_arc', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: big ? 30 : 24, w: big ? 8 : 6, a0: a - PI * 0.4, sw: PI * 1.9, dur: 0.5 });
      [a + 0.8, a - 0.8].forEach(function (b) { c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -5, a: b, len: big ? 64 : 48, w: big ? 3.8 : 3, core: VA.core, c: VA.red, dur: 0.42 }); });
      c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 26 : 18, n: 6, c: VA.red, dur: 2 });
      if (big) { c.fx('shock', { x: t.x, y: t.y, r0: 4, r: 40, w: 4, c: VA.red, dur: 0.5 }); c.flash(VA.red, 0.07); }
    });
  });
}
vader('w_darthvader', false); vader('w_darthvader_x', true);


var AI = { slab: '#14101e', rim: '#8a6ad8', pale: '#e8e0ff', glass: '#bfe0ff', deep: '#3a2a6a' };

X.kind('aizen_box', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.7), sh = f > 0.88 ? (f - 0.88) / 0.12 : 0, w = p.w * (1 - 0.35 * up), h = p.h * up, a = 1 - sh, i;
  g.globalAlpha = a * 0.3; g.fillStyle = AI.deep; disc(g, x, y + 2, w + 8, (w + 8) * 0.4); g.fill();
  [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d, k) {
    var bx = x + d[0] * w * 0.9, by = y + d[1] * w * 0.35, ww = d[0] ? 5 : w * 1.4, lean = d[0] * 3 * up;
    g.globalAlpha = a * (d[1] < 0 ? 0.7 : 0.95); g.fillStyle = AI.rim; g.beginPath(); g.moveTo(bx - ww / 2 - 1, by + 1); g.lineTo(bx - ww / 2 - lean - 1, by - h - 1); g.lineTo(bx + ww / 2 - lean + 1, by - h - 1); g.lineTo(bx + ww / 2 + 1, by + 1); g.fill();
    g.fillStyle = AI.slab; g.beginPath(); g.moveTo(bx - ww / 2, by); g.lineTo(bx - ww / 2 - lean, by - h); g.lineTo(bx + ww / 2 - lean, by - h); g.lineTo(bx + ww / 2, by); g.fill();
  });
  if (f > 0.7) for (i = 0; i < (p.lean ? 4 : 8); i++) { var q = u01((f - 0.7 - i * 0.012) / 0.12); if (q <= 0) continue; var an = hs(i, p.sd) * PI * 2; g.globalAlpha = a * (1 - q * 0.5); g.fillStyle = i % 2 ? AI.pale : AI.rim; frame(g, x + cos(an) * w * 1.3 * (1 - q), y - h * 0.5 + sin(an) * h * 0.5 * (1 - q), an, function () { g.fillRect(-9, -0.7, 18, 1.4); }); }      // 사방에서 꽂히는 창
  g.globalAlpha = 1;
} });

X.kind('aizen_mirror', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var br = u01((f - 0.45) / 0.55), a = X.env(f, 0.1, 0.05), R = p.r, i, n = p.lean ? 7 : 12;
  for (i = 0; i < n; i++) {
    var a0 = i / n * PI * 2, a1 = (i + 1) / n * PI * 2, am = (a0 + a1) / 2, d = br * (20 + hs(i, p.sd) * 26), dy = br * br * 30;
    frame(g, x + cos(am) * d, y - 14 + sin(am) * d * 0.7 + dy, am + br * (hs(i + 5, p.sd) - 0.5) * 3, function () {
      g.globalAlpha = a * (0.55 + 0.3 * (i % 2)) * (1 - br * 0.6); g.fillStyle = i % 3 ? AI.glass : AI.pale; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(a0 - am) * R, sin(a0 - am) * R * 1.2); g.lineTo(cos(a1 - am) * R, sin(a1 - am) * R * 1.2); g.closePath(); g.fill();
      if (br === 0 && f > 0.25) { g.globalAlpha = a; g.fillStyle = W; g.fillRect(0, -0.4, R * 0.9, 0.8); }
    });
  }
  g.globalAlpha = 1;
} });
X.sound && X.sound('aiz_glass', function (tone, noise) { noise(0.22, 0.2, 6800, 0.7, 0, 'highpass'); tone(1480, 1200, 0.18, 'triangle', 0.03); }, 1.3);
function aizen(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'nostradamus', function (c) { c.dim(1.6).castPose(AI.rim).pose('rise', 0.4, 2).sfx('dark'); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('yoruCut').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.05).light(x, y, 40, AI.rim, 0.7, 0.4);
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 44 : 34, w: 4, c: AI.rim, dust: AI.deep, dur: 0.6 });
    c.burst(x, y - 0.6, [AI.slab, AI.rim, AI.pale], big ? 22 : 14, { spd: 80, up: 40, grav: 120, life: 0.7, size: 3 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 30 : 22, n: 8, c: AI.rim, dur: 2.4 });
    if (big) c.flash(AI.pale, 0.08).wash(AI.deep, 0.08, 0.6);
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    if (big) { c.fx('aizen_mirror', { x: x, y: y, r: 26, lean: c.lite, dur: 0.6 }); c.at(0.32, function () { c.sfx('aiz_glass').light(x, y - 1, 30, AI.glass, 0.6, 0.3); }); }
    c.at(big ? 0.35 : 0, function () { c.fx('aizen_box', { x: x, y: y, w: big ? 26 : 22, h: big ? 40 : 32, lean: c.lite, dur: d - (big ? 0.35 : 0) + 0.12 }); c.sfx('wallUp'); });
  });
}
aizen('w_nostradamus', false); aizen('w_nostradamus_x', true);


var UO = { leaf: '#5ad85a', deep: '#1f6a2a', bud: '#ff6a8a', wood: '#a8743a', fire: '#ff8a2a', hot: '#ffe070' };

X.kind('usopp_seed', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, px = x + (tx - x) * f, py = y - 6 + (ty - y + 6) * f - sin(PI * f) * p.h, i;
  if (p.bird) { frame(g, px, py, Math.atan2(ty - y, tx - x) * 0.5, function () { g.fillStyle = UO.fire; bird(g, 0, 0, 7, V.calmN ? 0.5 : (sin(time * 30) + 1) / 2); g.fillStyle = UO.hot; bird(g, 0, 0.6, 4, 0.4); }); for (i = 1; i < 5; i++) { var q = max(0, f - i * 0.05); g.globalAlpha = 0.7 - i * 0.15; g.fillStyle = i % 2 ? UO.fire : UO.hot; g.fillRect(x + (tx - x) * q - 1, y - 6 + (ty - y + 6) * q - sin(PI * q) * p.h - 1, 2.4, 2.4); } }
  else { g.fillStyle = UO.deep; disc(g, px, py, 3.4, 3.4); g.fill(); g.fillStyle = UO.leaf; disc(g, px - 0.6, py - 0.6, 2.3, 2.3); g.fill(); for (i = 1; i < 4; i++) { var q2 = max(0, f - i * 0.04); g.globalAlpha = 0.5 - i * 0.12; g.fillRect(x + (tx - x) * q2 - 0.6, y - 6 + (ty - y + 6) * q2 - sin(PI * q2) * p.h - 0.6, 1.4, 1.4); } }
  g.globalAlpha = 1;
} });

X.kind('usopp_vine', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] + 5, up = out(f * 4), a = f > 0.75 ? (1 - f) / 0.25 : 1, H = 24 * up, sn = f < 0.35 ? 0.6 : 0.6 - min(0.6, (f - 0.35) * 5);
  g.globalAlpha = a; g.fillStyle = UO.deep; g.beginPath(); g.moveTo(x - 2.4, y); g.quadraticCurveTo(x - 6, y - H * 0.5, x - 1, y - H); g.lineTo(x + 1, y - H); g.quadraticCurveTo(x - 3, y - H * 0.5, x + 2.4, y); g.fill();
  [-1, 1].forEach(function (s) { frame(g, x, y - H, s * (0.4 + sn), function () { g.fillStyle = UO.deep; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 2, -12, s * 13, -10); g.quadraticCurveTo(s * 7, -2, 0, 0); g.fill(); g.fillStyle = UO.leaf; g.beginPath(); g.moveTo(0, -0.6); g.quadraticCurveTo(s * 2.4, -10.4, s * 11, -9); g.quadraticCurveTo(s * 6, -2.6, 0, -0.6); g.fill(); g.fillStyle = W; for (var k = 0; k < 3; k++) g.fillRect(s * (4 + k * 2.6) - 0.5, -6 - k * 0.8, 1, 1.6); }); });
  g.globalAlpha = 1;
} });
function usopp(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.2;      // 엔진은 그대로(한순간에 맞는다): 박자를 두면 그 틈에 적이 비켜 실전에서 덜 맞았다 (live 0.94)
  reg(sid, big, 'usopp', function (c) {
    c.dim(T + 0.9).castPose(UO.leaf).pose('back', 0.24, 4).sfx('arrow');
    c.each(function (x, y, i) { c.fx('usopp_seed', { x: c.ux, y: c.uy, x1: x, y1: y, h: 16 + i * 4, bird: big, dur: T + i * 0.02 }); }, 5);
  }, function (c) {
    c.boom(big ? 'fireRoar' : 'emberPop').shake(big ? 0.24 : 0.14).light(c.cx, c.cy, 30, big ? UO.fire : UO.leaf, 0.5, 0.4);
    c.hits(function (x, y, i, u) {
      if (big) { c.fx('stain', { x: x, y: y + 0.3, r: 12, a: 0.6, c: '#3a1a10', c2: UO.fire, dur: 1.6 }); c.burst(x, y - 0.3, [UO.fire, UO.hot, '#c8322c'], 6, { spd: 60, up: 40, life: 0.6, size: 2 }); }
      c.fx('usopp_vine', { x: x, y: y, tid: u && u.id, lx: x, ly: y, d: T + i * 0.03, dur: 1.1 });
      c.burst(x, y, [UO.leaf, UO.deep, UO.bud], 4, { spd: 40, up: 30, life: 0.5, size: 2 });
    }, 5);
  });
}
usopp('w_usopp', false); usopp('w_usopp_x', true);


var LE = { head: '#e8f0f8', fl: '#6ad890', glow: '#c8ffd8', wood: '#8a6a3a', shield: '#a87a3c', silver: '#e8f0ff' };

X.kind('legolas_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), x0 = x + p.ox, y0 = y - 6 + p.oy, dx = t[0] - x0, dy = t[1] - 4 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, go = out(f / 0.18), a = f > 0.7 ? (1 - f) / 0.3 : 1;
  frame(g, x0, y0, Math.atan2(dy, dx), function () {
    var hx = L * go; g.globalAlpha = a * 0.7 * (1 - go * 0.5); g.fillStyle = LE.silver; U.lens(g, max(0, hx - 70), hx, 2.2); g.fill(); g.fillStyle = LE.fl; U.lens(g, max(0, hx - 40), hx, 1); g.fill();
    g.globalAlpha = a; g.fillStyle = '#2a1e12'; g.fillRect(hx - 34, -1.8, 34, 3.6); g.fillStyle = LE.wood; g.fillRect(hx - 33, -1.1, 32, 2.2);
    g.fillStyle = '#2a1e12'; g.beginPath(); g.moveTo(hx - 2, -4); g.lineTo(hx + 7, 0); g.lineTo(hx - 2, 4); g.fill(); g.fillStyle = LE.head; g.beginPath(); g.moveTo(hx - 1, -2.8); g.lineTo(hx + 5.4, 0); g.lineTo(hx - 1, 2.8); g.fill();
    g.fillStyle = LE.fl; g.fillRect(hx - 35, -3.6, 7, 2.2); g.fillRect(hx - 35, 1.4, 7, 2.2);
  });
  g.globalAlpha = 1;
} });

X.kind('legolas_skid', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.4), L = 56 * out(f * 3);
  frame(g, x, y + 5, p.a, function () { g.globalAlpha = a * 0.6; g.fillStyle = '#5a4a34'; g.fillRect(-L, -1.6, L, 3.2); g.globalAlpha = a; g.fillStyle = LE.shield; g.beginPath(); g.moveTo(-7, -3.4); g.quadraticCurveTo(5, -4.6, 8, 0); g.quadraticCurveTo(5, 4.6, -7, 3.4); g.fill(); g.fillStyle = '#e0c070'; g.fillRect(-5, -0.7, 10, 1.4); });
  g.globalAlpha = 1;
} });
function legolas(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'legolas', function (c) {
    var n = big ? 4 : 2, i, bx = -c.dx, by = -c.dy; c.gp = [];
    c.dim(B[1] + 0.8).castPose(LE.fl).pose('back', 0.08, 3).sfx('arrow');
    c.fx('legolas_skid', { x: c.ux, y: c.uy, a: c.ang + PI, dur: B[1] + 0.7 }); c.streak(big ? 8 : 5, c.ang, LE.glow, B[1] + 0.2, 0.18);
    for (i = 0; i < n; i++) { var k = (i + 1) * 0.55, s2 = (i % 2 ? 1 : -1) * (0.5 + i * 0.25); c.gp.push([(bx * k - by * s2) * 16, (by * k + bx * s2) * 16]); c.ghost(bx * k - by * s2, by * k + bx * s2, LE.fl, B[1] + 0.4, 0.55 - i * 0.08); }      // 미끄러지며 지난 자리마다 잔상
  }, function (c, i) {
    var gp = c.gp || [];
    c.hits(function (x, y, k, u) {
      c.fx('legolas_arrow', { x: c.ux, y: c.uy, ox: 0, oy: i ? 3 : -3, tid: u && u.id, lx: x, ly: y, d: k * 0.015, dur: 0.6 });
      if (gp[k]) c.fx('legolas_arrow', { x: c.ux, y: c.uy, ox: gp[k][0], oy: gp[k][1], tid: u && u.id, lx: x, ly: y, d: 0.03 + k * 0.02, dur: 0.6 });      // 잔상마다 한 대씩, 부채처럼 펼쳐진다
      c.spray(x, y - 0.3, [LE.glow, LE.fl, LE.silver], 3, c.ang, 0.6, { spd: 70, up: 10, life: 0.3, size: 2 });
    }, 5);
    c.sfx('arrow').light(c.ux, c.uy, 22, LE.glow, 0.45, 0.15); if (!c.calm) c.pose('back', 0.1, 3);
    if (i) { c.boom('slash').shake(big ? 0.22 : 0.14); c.hits(function (x, y) { c.ring(x, y, big ? 14 : 10, LE.silver, { dur: 0.35 }); }, 5); }
  });
}
legolas('w_legolas', false); legolas('w_legolas_x', true);


var UR = { blue: '#8fd8ff', deep: '#2a6ad8', pale: '#f0faff', silver: '#e0e8f4' };

X.kind('uryu_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.3), e = out(f * 3), R = (p.big ? 24 : 19) * e, i, c = p.big ? UR.silver : UR.blue;
  for (i = 0; i < (p.lean ? 6 : 12); i++) { var q = u01(f * 2.4 - hs(i, p.sd) * 0.6), an = hs(i + 4, p.sd) * PI * 2, r = (1 - q) * 30; g.globalAlpha = a * q; g.fillStyle = i % 2 ? c : UR.pale; g.fillRect(x + cos(an) * r - 0.6, y - 8 + sin(an) * r * 0.7 - 0.6, 1.4, 1.4); }
  frame(g, x + p.s * 5, y - 8, p.a, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = UR.deep; g.beginPath(); g.moveTo(-3, -R - 4); g.quadraticCurveTo(R * 1.2, 0, -3, R + 4); g.quadraticCurveTo(R * 0.5, 0, -3, -R - 4); g.fill();
    g.globalAlpha = a; g.fillStyle = UR.deep; g.beginPath(); g.moveTo(0, -R); g.quadraticCurveTo(R, 0, 0, R); g.quadraticCurveTo(R * 0.6, 0, 0, -R); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(0.6, -R + 1); g.quadraticCurveTo(R * 0.92, 0, 0.6, R - 1); g.quadraticCurveTo(R * 0.68, 0, 0.6, -R + 1); g.fill();
    g.fillStyle = UR.pale; g.fillRect((f < 0.3 ? -6 * e : 0) - 0.3, -R, 0.6, R * 2);
  });
  g.globalAlpha = 1;
} });

X.kind('uryu_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? (p.n >> 1) : p.n, i, sx = x - 8, sy = y - 40, c = p.c;
  if (f < 0.3) { g.globalAlpha = 1 - f / 0.3; g.fillStyle = c; hoop(g, sx, sy, 6 + f * 60, 4 + f * 36, 2); g.fillStyle = UR.pale; disc(g, sx, sy, 5 - f * 12, 5 - f * 12); g.fill(); }      // 갈라지는 자리
  for (i = 0; i < n; i++) {
    var t0 = 0.04 + hs(i, p.sd) * 0.5, q = (f - t0) / 0.14, gx = x + (hs(i + 7, p.sd) - 0.5) * p.R * 2, gy = y + 4 + (hs(i + 13, p.sd) - 0.5) * p.R * 0.8;
    if (q <= 0) continue;
    if (q < 1) { var px = sx + (gx - sx) * q, py = sy + (gy - sy) * q; frame(g, px, py, Math.atan2(gy - sy, gx - sx), function () { g.globalAlpha = 0.7; g.fillStyle = c; U.lens(g, -26, 5, 2.4); g.fill(); g.globalAlpha = 1; g.fillStyle = UR.pale; U.lens(g, -12, 6, 1.1); g.fill(); }); }
    else if (q < 4) { g.globalAlpha = 1 - (q - 1) / 3; g.fillStyle = c; g.fillRect(gx - 1, gy - 11, 2, 11); g.fillStyle = UR.pale; g.fillRect(gx - 0.5, gy - 11, 1, 4); g.fillRect(gx - 3, gy - 0.6, 6, 1.2); }      // 꽂혀 잠깐 선 빛살
  }
  g.globalAlpha = 1;
} });
function uryu(sid, big) {
  if (!DS.SKILLS[sid]) return; var col = big ? UR.silver : UR.blue;
  reg(sid, big, 'williamtell', function (c) {
    c.dim(1.4).castPose(col).sfx('runeTick');
    c.fx('uryu_bow', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, a: c.ang, big: big, lean: c.lite, dur: 1.1 });
  }, function (c) {
    var t = tgt(c);
    c.fx('beam', { x0: c.ux, y0: c.uy - 0.4, x1: t.x - 0.5, y1: t.y - 2.5, w: big ? 3.4 : 2.6, c: col, c2: UR.pale, dur: 0.25 });
    c.fx('uryu_rain', { x: t.x, y: t.y, n: big ? 34 : 24, R: big ? 34 : 26, c: col, lean: c.lite, dur: 1.1 });
    c.boom('iceShot').shake(big ? 0.26 : 0.16).stop(big ? 0.07 : 0.04).light(t.x, t.y, 36, col, 0.7, 0.6);
    c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -4, a: c.ang, len: big ? 46 : 34, w: 2.4, core: UR.deep, c: col, dur: 0.3 });
    c.at(0.35, function () { c.sfx('iceBreak').shake(big ? 0.2 : 0.12); c.ring(t.x, t.y, big ? 30 : 24, col, { dur: 0.5 }); });
    if (big) c.flash(UR.pale, 0.06);
  });
}
uryu('w_williamtell', false); uryu('w_williamtell_x', true);


[false,true].forEach(function(big){
  var id=DS.wiUlt('jumong',big);
  if(!DS.SKILLS[id])return;
  reg(id,big,'jumong',function(c){DS.sunstring.start(c,big);},function(c){DS.sunstring.loose(c);});
  DS.SKFX[id].motion=big?'해를 걸어 한 줄에 표식 남기기':'한 발로 열 칸 꿰뚫기';
  DS.SKFX[id].numberDelay=function(v,from){return DS.sunstring.delay(v,from);};
  DS.SKFX[id].cancel=function(c){DS.sunstring.cancel(c);};
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, col, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, col, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(col, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }


function giyu(sid, big) {
  var B = big ? [0.4, 0.6, 0.8, 1.0, 1.5] : [0.62];
  U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 3.4], k: 1.24, desc: '물살을 감아 둘레 적을 점점 빠르게 벤다. 마지막 두 칼에 큰 힘을 싣는다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' } : { beats: B, w: [1], k: 1 });
}
giyu('w_giyu', false); giyu('w_giyu_x', true);


var YU = { dark: '#1d1430', body: '#e9e2f2', shade: '#a596bd', rim: '#c65cff', hot: '#ff9be8', red: '#8c1d4a' };
function hand(g, x, y, r, s, flip) {      // 손톱 긴 손. 손가락이 +x 로 뻗는다
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s * (flip ? -1 : 1));
  [[YU.dark, 1.5], [YU.body, 0]].forEach(function (C) { var o = C[1], i; g.fillStyle = C[0]; g.beginPath(); g.ellipse(2, 0, 9 + o, 8 + o, 0, 0, 7); g.fill(); for (i = 0; i < 4; i++) { var y0 = -6 + i * 4.2, L = 24 - Math.abs(i - 1.4) * 4; poly(g, [6, y0 - 2 - o, 16, y0 * 1.35 - 2.6 - o, L + 4 + o * 2, y0 * 1.25 + 5, 14, y0 * 1.35 + 1.8 + o, 6, y0 + 2 + o]); } poly(g, [-2, 6, 4, 14 + o, 14 + o * 2, 18, 8, 9, 4, 5]); });
  g.fillStyle = YU.shade; poly(g, [-4, 3, 6, 5, 4, 8, -3, 7]); g.restore();
}

X.kind('yuta_rika', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 3), a = min(1, el * 6) * (1 - u01((el - p.fin) * 3.4)), k = V.calmN ? 0 : sin(el * 5) * 1.5, z = p.big ? 0.94 : 0.84, i, H = [[-34, -44, -2.2], [34, -44, -0.95]], s;
  function mv(h, A, q) { q = X.ease(u01(q)); H[h] = [H[h][0] + (A[0] - H[h][0]) * q, H[h][1] + (A[1] - H[h][1]) * q, H[h][2] + (A[2] - H[h][2]) * q]; }
  if (p.big) { mv(0, [-17, -80, -0.5], el * 4); mv(1, [17, -80, -2.65], el * 4); mv(0, [-52, 6, 2.6], (el - p.hit + 0.12) * 8); mv(1, [52, 6, 0.5], (el - p.hit + 0.12) * 8); }
  else { mv(0, [-46, 12, 0.9], (el - p.b[0] + 0.12) * 8); mv(1, [46, 12, 2.2], (el - p.b[1] + 0.12) * 8); mv(0, [-26, -62, -2], (el - p.b[0] - 0.12) * 6); mv(1, [26, -62, -1.1], (el - p.b[1] - 0.08) * 6); mv(0, [-30, 24, 1.8], (el - p.hit + 0.1) * 10); mv(1, [30, 24, 1.3], (el - p.hit + 0.1) * 10); }
  g.save(); g.translate(x, y - 14 + 14 * (1 - up)); g.scale(z, z * up);
  g.globalAlpha = a * 0.25; g.fillStyle = YU.rim; g.beginPath(); g.ellipse(0, -38, 36, 40, 0, 0, 7); g.fill(); g.globalAlpha = a * 0.94;
  g.fillStyle = YU.dark; poly(g, [-15, -66, -25, -44, -34 + k, -14, -22, -22, -20 - k, -2, -8, -14, 0, 4, 8, -14, 20 - k, -2, 22, -22, 34 + k, -14, 25, -44, 15, -66, 0, -76]);
  g.fillStyle = YU.shade; poly(g, [-22, -40, -8, -46, 8, -46, 22, -40, 13, -18, 4, -6, 0, 2, -4, -6, -13, -18]); g.fillStyle = YU.body; poly(g, [-19, -40, -6, -44, 6, -44, 19, -40, 9, -22, 0, -8, -9, -22]); g.fillStyle = YU.shade; for (i = 0; i < 3; i++) { poly(g, [-9 + i * 1.6, -34 + i * 5, 0, -32 + i * 5, 9 - i * 1.6, -34 + i * 5, 0, -30.5 + i * 5]); }
  g.fillStyle = YU.body; g.beginPath(); g.ellipse(0, -58 + k * 0.3, 12, 14, 0, 0, 7); g.fill(); g.fillStyle = YU.dark; poly(g, [-13, -58, -12, -74, 0, -76, 12, -74, 13, -58, 7, -64, 3, -59, -2, -64, -7, -59]);
  g.fillStyle = YU.red; g.beginPath(); g.moveTo(-9, -55); g.quadraticCurveTo(0, -49, 9, -55); g.quadraticCurveTo(0, -40, -9, -55); g.fill(); g.fillStyle = W; for (i = 0; i < 5; i++) poly(g, [-7.4 + i * 3, -53.6 + (2 - Math.abs(i - 2)) * 0.9, -4.8 + i * 3, -53.6 + (2 - Math.abs(i - 2)) * 0.9, -6.1 + i * 3, -49.6 + (2 - Math.abs(i - 2)) * 1.2]);
  for (i = 0; i < 2; i++) { s = i ? 1 : -1; var h = H[i], ex = s * (Math.abs(h[0]) * 0.55 + 22), ey = (h[1] - 38) * 0.5 - 6; g.lineCap = 'round'; [[YU.dark, 11], [YU.body, 8]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(s * 17, -38); g.quadraticCurveTo(ex, ey, h[0], h[1]); g.stroke(); }); hand(g, h[0], h[1], h[2], 1.05, i ? 1 : 0); }
  g.restore(); g.lineCap = 'butt'; g.globalAlpha = 1;
} });

X.kind('yuta_love', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), b = el - p.hit, i, z, k = V.calmN ? 0 : el * 3, r, n = 18;
  if (b < 0) { r = 4 + 15 * q; var cy = y - 92 + 84 * Math.pow(u01((el - p.hit + 0.14) / 0.14), 2);
    for (i = 0; i < 8; i++) { z = (el * 1.6 + i / 8) % 1; var an = i * 0.8 + el * 2, d = (1 - z) * 48; g.globalAlpha = z * 0.8; g.fillStyle = i % 2 ? YU.hot : YU.rim; frame(g, x + cos(an) * d, cy + sin(an) * d, an, function () { lens(g, -2, 12 * (1 - z) + 3, 1.6); g.fill(); }); }
    [[YU.rim, 1.5, 0.35], [YU.dark, 1.14, 1], [YU.hot, 0.95, 1], [W, 0.55, 1]].forEach(function (C) { g.globalAlpha = C[2]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { z = i / n * PI + k; var R = r * C[1] * (C[0] === YU.dark && i % 2 ? 1.35 : 1); g.lineTo(x + cos(z) * R, cy + sin(z) * R); } g.closePath(); g.fill(); }); }
  else { var e = out(b * 2.8), a = 1 - u01((b - 0.22) * 2.8); r = 16 + 44 * e; g.save(); g.translate(x, y + 2); g.scale(1, 0.72);
    [[YU.dark, 1.14, 0], [YU.rim, 1, 0.1], [YU.hot, 0.8, 0.2], [W, 0.45 * (1 - e * 0.6), 0]].forEach(function (C, j) { g.globalAlpha = a * (j ? 0.62 : 0.9); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 80; i++) { z = i / 80 * PI * 2; var R = r * C[1] * (0.8 + 0.28 * Math.abs(cos(z * 4 + C[2]))); g.lineTo(cos(z) * R, sin(z) * R); } if (j < 3) for (i = 80; i >= 0; i--) { z = i / 80 * PI * 2; R = r * C[1] * (0.8 + 0.28 * Math.abs(cos(z * 4 + C[2]))) * (0.86 * e); g.lineTo(cos(z) * R, sin(z) * R); } g.fill(); }); g.restore(); }
  g.globalAlpha = 1;
} });
function yuta(sid, big) {
  var B = big ? [0.5, 0.7, 0.9, 1.55] : [0.5, 0.72, 1.12], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 4], k: 1.24, desc: '리카와 힘을 다 모은다. 모이는 힘이 둘레 2칸 적을 세 번 할퀴고, 한꺼번에 터진다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막 (12초). 둘레 3칸 아군은 게이지 +25. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고, 아무도 다치지 않았으면 약하다.' }
    : { beats: B, w: [1, 1, 2.2], k: 1.18, desc: '등 뒤에서 커다란 리카가 한 손씩 후려치고 두 손으로 내려찍는다. 둘레 2칸 적에게 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다 (10초). 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고, 아무도 다치지 않았으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yuta', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(YU.rim).pose('rise', B[0], 3).sfx('dark').light(c.ux, c.uy - 2, 44, YU.rim, 0.5, B[0]); c.ring(c.ux, c.uy, 40, YU.rim, { inv: 1, dur: B[0] });
      c.fx('yuta_rika', { x: c.ux, y: c.uy, big: big, b: B, hit: B[last0], fin: B[last0] + 0.25, dur: B[last0] + 0.6 });
      if (big) c.fx('yuta_love', { x: c.ux, y: c.uy, hit: B[last0], dur: B[last0] + 0.65 });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [YU.rim, YU.hot, YU.dark, W];
      if (!last) { c.sfx(big ? 'dark' : 'quakeHit').shake(0.2); if (!big) { var s = i ? 1 : -1; c.fx('crack', { x: x + s * 2.4, y: y + 0.3, r: 16, n: 6, c: YU.rim, dur: 1.4 }); c.ring(x + s * 2.4, y + 0.2, 22, YU.hot, { dur: 0.35 }); } else c.ring(x, y, 44, i % 2 ? YU.hot : YU.rim, { inv: 1, dur: 0.3, w: 2 }); chips(c, cols, 3); return; }
      bang(c, big, big ? 'shanksHaki' : 'quakeHit', x, y, YU.hot, cols, -PI / 2, 3); if (big) c.wash(YU.dark, 0.1, 1).sfx('yoruCut');
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 60 : 46, w: 5, c: YU.hot, dust: YU.rim, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 34 : 28, n: 9, c: YU.rim, dur: 2.2 });
      c.at(0.3, function () { c.ring(x, y, 24, YU.hot, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
yuta('w_yuta', false); yuta('w_yuta_x', true);


var CH = { gold: '#ffd873', pale: '#fffbe8', blue: '#9fc4ff', deep: '#4a5fb8', red: '#e2405a' };

X.kind('chahaein_loop', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = f < 0.75 ? 1 : (1 - f) * 4, i, P = [], n = 70, t, z, m = Math.floor(n * q);
  frame(g, x, y - 5, p.a, function () { for (i = max(0, m - 52); i <= m; i++) { t = i / n; z = t * PI * 2 * p.n + PI; P.push([10 + p.len * t + sin(z) * p.r, p.s * cos(z) * p.r * (0.85 + 0.25 * t)]); }
    lay(g, a, CH.blue, CH.deep, CH.gold, function (w) { band(g, P, function (v) { return (0.6 + 4.4 * Math.pow(v, 1.3)) * w * (v > 0.96 ? (1 - v) * 25 : 1); }); }); g.fillStyle = CH.pale; band(g, P, function (v) { return 1.1 * v * (1 - v) * 3; });
    if (q < 1 && P.length) { z = P[P.length - 1]; g.save(); g.translate(z[0], z[1]); g.fillStyle = W; lens(g, -7, 7, 1.6); g.fill(); g.rotate(PI / 2); lens(g, -7, 7, 1.6); g.fill(); g.restore(); } }); g.globalAlpha = 1;
} });

X.kind('chahaein_lily', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, b = u01((el - p.hit) * 1.9), i, a = 1 - b * b;
  for (i = 0; i < 6; i++) { var u = out((el - p.ts[i]) * 7), z = -PI / 2 + p.s * (i * 2 % 6 + (i > 2 ? 1 : 0)) * PI / 3; if (u <= 0) continue; g.save(); g.translate(x, y - 4); g.scale(1, 0.8); g.rotate(z + p.s * b * 0.9); g.translate(b * 36, 0);
    lay(g, a * 0.9, CH.blue, i % 2 ? CH.blue : CH.gold, CH.pale, function (m) { var L = p.r * u, w = 13 * u * m; g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(L * 0.35, -w * 1.5, L * (0.95 + 0.05 * m), -w * 0.25); g.quadraticCurveTo(L * 0.5, w * 1.25, 3, 0); g.closePath(); g.fill(); }); g.fillStyle = CH.deep; g.translate(0, -1); lens(g, 6, p.r * 0.72 * u, 0.9, -2); g.fill(); g.restore(); }
  g.globalAlpha = 1;
} });

X.kind('chahaein_pierce', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 6), a = f < 0.45 ? 1 : (1 - f) / 0.55; frame(g, x, y, p.a, function () { var L = p.len; g.translate(-L * (1 - q) * 0.8, 0); lay(g, a, CH.gold, f < 0.12 ? W : CH.gold, CH.pale, function (m) { poly(g, [0, 0, -14, -5 * m, -L * 0.62, -2 * m, -L, 0, -L * 0.62, 2 * m, -14, 5 * m]); }); g.fillStyle = CH.deep; g.fillRect(-L * 0.6, -0.5, L * 0.52, 1); g.fillStyle = CH.red; poly(g, [-L * 0.66, -7, -L * 0.62, 0, -L * 0.66, 7, -L * 0.7, 0]); }); g.globalAlpha = 1;
} });
function chahaein(sid, big) {
  var B = big ? [0.4, 0.52, 0.64, 0.76, 0.88, 1.42] : [0.36, 0.52, 0.68, 1.06], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 4.6], k: 1.28, desc: '칼춤으로 직선 4칸을 다섯 번 베어 꽃을 피우고, 마지막 박자에 달려들어 칼을 내리꽂는다. 모두 더해 340%. 방어를 10초 동안 25% 낮추고 한 칸 밀어낸다. 약점: 세 칸 안의 적이 하나면 세고, 셋 이상 몰려 있으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.4], k: 1.18, desc: '칼끝으로 원을 그리며 직선 4칸을 세 번 베고, 달려 나가며 한 번 더 벤다. 모두 더해 270%. 맞은 적의 방어를 8초 동안 20% 낮춘다. 약점: 세 칸 안의 적이 하나면 세고, 셋 이상 몰려 있으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'chahaein', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(CH.gold).sfx('swoosh').light(c.ux, c.uy, 34, CH.gold, 0.5, B[0]); if (!c.calm) c.pose('spin', B[0], 3); var m = on(c, 2.5);
      if (big) { c.fx('chahaein_lily', { x: m[0], y: m[1], s: c.s, r: 46, ts: [0.32, 0.4, 0.52, 0.64, 0.76, 0.88], hit: B[last0], dur: B[last0] + 0.6 }); c.at(1.02, function () { c.pose('hop', 0.42, 12).sfx('leap'); }); }
      else { c.fx('chahaein_loop', { x: c.ux, y: c.uy, a: c.a0, s: c.s, len: 58, r: 19, n: 3, d: 0.18, go: 0.62, dur: 0.95 }); c.at(0.78, function () { c.pose('back', 0.26, 7); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.5), e = on(c, 4), cols = [CH.gold, CH.pale, CH.blue];
      if (!last) { c.sfx(i % 2 ? 'soroCut' : 'slash').shake(0.1); chips(c, cols, 3); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), CH.gold, 0.4, 0.5);
      if (big) { var v = a + c.s * 0.42; c.fx('chahaein_pierce', { x: e[0], y: e[1] + 0.2, a: v, len: 112, dur: 0.75 }); c.wash(CH.deep, 0.08, 0.8); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 28, n: 8, c: CH.gold, dur: 2 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 5, r: 40, w: 4, c: CH.gold, dust: CH.blue, dur: 0.45 }); }
      else { c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -4, a: a, len: 108, w: 4.4, core: CH.pale, c: CH.gold, dur: 0.5 }); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: 62, w: 1.8, c: CH.gold, c2: CH.pale, grow: 0.12, dur: 2 }); }
      bang(c, big, big ? 'yoruCut' : 'soroCut', big ? e[0] : m[0], big ? e[1] : m[1], CH.pale, cols, big ? -PI / 2 : a, big ? 2 : 0.8);
    } });
}
chahaein('w_chahaein', false); chahaein('w_chahaein_x', true);


var TR = { ink: '#17223f', steel: '#dfeaff', blue: '#6f9bff', fire: '#ff9a2e', gold: '#ffe27a', pale: '#fffbe0', red: '#e2481c' };

X.kind('trunks_zig', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.68 ? 1 : (1 - f) / 0.32, i, n = p.n, q = u01(el / p.go) * n;
  frame(g, x, y - 5, p.a, function () { for (i = 0; i < n; i++) { var k = u01(q - i), s = (i % 2 ? 1 : -1) * p.s, x0 = 8 + p.len * i / n, x1 = 8 + p.len * (i + 1.15) / n, y0 = s * 21, y1 = -s * 21, xx, yy; if (k <= 0) break; xx = x0 + (x1 - x0) * k; yy = y0 + (y1 - y0) * k; var d = Math.atan2(y1 - y0, x1 - x0), nx = -sin(d), ny = cos(d);
      lay(g, a * (0.55 + 0.45 * u01(1 - (el - i * p.go / n) * 1.6)), TR.blue, TR.blue, TR.steel, function (m) { var w = 7.5 * m; poly(g, [x0, y0, x0 + (xx - x0) * 0.3 + nx * w * s, y0 + (yy - y0) * 0.3 + ny * w * s, xx, yy, x0 + (xx - x0) * 0.6 - nx * w * 0.35 * s, y0 + (yy - y0) * 0.6 - ny * w * 0.35 * s]); }); g.fillStyle = TR.ink; poly(g, [x0, y0, xx, yy, x0 + (xx - x0) * 0.4 + nx * 2.4 * s, y0 + (yy - y0) * 0.4 + ny * 2.4 * s]); } }); g.globalAlpha = 1;
} });

X.kind('trunks_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = 7, i, a = X.env(f, 0.05, 0.15), q = u01(f * 1.25) * n, z0, z1, k; for (i = 0; i < n; i++) { k = u01(q - i); if (k <= 0) break; z0 = -PI / 2 + i * 3 / n * PI * 2; z1 = z0 + 3 / n * PI * 2; var ax = x + cos(z0) * p.r, ay = y - 6 + sin(z0) * p.r, bx = x + cos(z1) * p.r, by = y - 6 + sin(z1) * p.r, L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); frame(g, ax, ay, Math.atan2(by - ay, bx - ax), function () { g.globalAlpha = a * 0.35; g.fillStyle = TR.fire; lens(g, 0, L * k, 4.5); g.fill(); g.globalAlpha = a; g.fillStyle = i === n - 1 || q - i < 1.6 ? W : TR.gold; lens(g, 0, L * k, 1.8); g.fill(); }); } g.globalAlpha = 1;
} });

X.kind('trunks_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var d = p.len * (p.in ? X.ease(f) : f), r = p.r * (p.hold ? 1 : 0.55 + 0.45 * out(f * 4)), k = V.calmN ? 0 : Math.floor(f * p.dur * 14), i, z, rot = V.calmN ? 0 : f * p.dur * 9;
  frame(g, x, y - 5, p.a, function () { g.translate(8 + d, 0);
    lay(g, 1, TR.red, TR.red, TR.fire, function (m) { g.beginPath(); g.moveTo(r * 0.5, -r * 1.08 * m); for (i = 0; i < 5; i++) { var yy = -r * m * (1.05 - i * 0.525); g.lineTo(-r * (1.5 + 1.1 * hs(i + k, p.sd)) * (i % 2 ? 0.8 : 1.1), yy * 0.8); g.lineTo(-r * 0.55, yy * 0.75 - r * 0.22 * m * (i < 4 ? -1 : 0)); } g.lineTo(r * 0.5, r * 1.08 * m); g.closePath(); g.fill(); });
    [[TR.red, 1.12], [TR.fire, 1], [TR.gold, 0.8]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, r * C[1], 0, 7); g.fill(); }); g.rotate(rot); g.fillStyle = TR.pale; for (i = 0; i < 3; i++) { g.rotate(PI * 2 / 3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.55, -r * 0.55, r * 0.85, r * 0.1); g.quadraticCurveTo(r * 0.4, -r * 0.1, 0, 0); g.fill(); } g.beginPath(); g.arc(0, 0, r * 0.3, 0, 7); g.fill(); }); g.globalAlpha = 1;
} });

X.kind('trunks_burst', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f * 3), a = 1 - u01((f - 0.35) / 0.65), n = 13, i; g.save(); g.translate(x, y - 3); g.scale(1, 0.86);
  [[TR.red, 1.12], [TR.fire, 0.95], [TR.gold, 0.72], [TR.pale, 0.44]].forEach(function (C, j) { g.globalAlpha = a * (j ? 1 : 0.6); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { var z = i / n * PI + 0.2, R = p.r * C[1] * e * (i % 2 ? 0.52 : 0.8 + 0.4 * hs(i, p.sd)); g.lineTo(cos(z) * R, sin(z) * R); } if (f > 0.3) { var h = p.r * u01((f - 0.3) * 1.8) * 0.75; g.closePath(); g.arc(0, 0, h, 0, 7, true); } g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
function trunks(sid, big) {
  var B = big ? [0.7, 0.86, 1.02, 1.6] : [0.34, 0.46, 0.58, 1.02], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.09, desc: '두 손을 빠르게 휘저어 불덩이를 만들고 직선 4칸에 굴려 세 번 태운 뒤, 터지는 불 속을 달려 벤다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: B, w: [1, 1, 1, 1.8], k: 1.13, desc: '직선 4칸을 칼로 세 번 꺾어 베며 달린다. 썰고 나서 꼭 한 방 더 쏜다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'trunks', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(big ? TR.fire : TR.blue).light(c.ux, c.uy, 36, big ? TR.fire : TR.blue, 0.5, B[0]);
      if (big) { c.sfx('swoosh'); c.fx('trunks_hands', { x: c.ux + c.dx * 0.4, y: c.uy, r: 27, dur: 0.66 }); [0.12, 0.24, 0.36, 0.48].forEach(function (t) { c.at(t, function () { c.sfx('yoruTick'); }); }); c.at(1.16, function () { c.pose('back', 0.42, 8).sfx('charge'); var h = on(c, 3.2); c.fx('trunks_orb', { x: h[0], y: h[1], a: c.a0, len: 2, r: 21, hold: 1, dur: 0.44 }); }); }
      else { c.pose('back', 0.3, 6).sfx('leap'); c.at(0.7, function () { c.pose('back', 0.24, 4).sfx('charge').light(c.o[0], c.o[1], 30, TR.gold, 0.6, 0.2); }); c.at(0.8, function () { c.fx('trunks_orb', { x: c.o[0], y: c.o[1], a: c.a0, len: 46, r: 9, dur: 0.22 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, e = on(c, 3.4), cols = big ? [TR.fire, TR.gold, TR.pale] : [TR.steel, TR.blue, W];
      if (!i) { if (!c.calm) c.lunge(cos(a), sin(a)); if (big) { c.fx('trunks_orb', { x: c.o[0], y: c.o[1], a: a, len: 52, r: 21, in: 1, dur: 0.48 }); c.sfx('fireRoar'); } else c.fx('trunks_zig', { x: c.o[0], y: c.o[1], a: a, s: c.s, n: 4, len: 62, go: 0.32, dur: 0.72 }); }
      if (!last) { c.sfx(big ? 'fire' : 'slash').shake(big ? 0.2 : 0.12); chips(c, cols, 3); return; }
      if (!c.calm) c.ghost(cos(a), sin(a), TR.blue, 0.4, 0.5).lunge(cos(a), sin(a));
      c.fx('trunks_burst', { x: e[0], y: e[1], r: big ? 60 : 36, dur: big ? 0.8 : 0.55 }); bang(c, big, big ? 'fireRoar' : 'quakeHit', e[0], e[1], TR.gold, [TR.fire, TR.gold, TR.pale, TR.red], -PI / 2, 3);
      c.fx('stain', { x: e[0], y: e[1] + 0.3, r: big ? 32 : 20, c: '#241008', c2: TR.fire, dur: 2.2 });
      if (big) c.at(0.14, function () { var m = on(c, 2.4); c.sfx('soroCut'); c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -4, a: a, len: 128, w: 5.4, core: TR.ink, c: TR.steel, dur: 0.55 }); });
    } });
}
trunks('w_trunks', false); trunks('w_trunks_x', true);


var WO = { ink: '#12090c', steel: '#e9f0fa', red: '#d8182c', dark: '#5a0713', gold: '#ffcf3a' };

X.kind('wolvie_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 3.4), a = f < 0.45 ? 1 : (1 - f) / 0.55, i, L = p.len; g.save(); g.translate(x, y - 3); g.rotate(p.a); g.scale(1, p.s);
  for (i = -1; i <= 1; i++) { g.save(); g.translate(-L / 2 + Math.abs(i) * 5, i * p.gap); lay(g, a, WO.red, WO.red, f < 0.3 ? W : WO.steel, function (m) { var l = L * q * (1 - Math.abs(i) * 0.1), w = p.w * m; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.55, -p.gap * 1.5 - w * 1.6, l, 0); g.quadraticCurveTo(l * 0.5, -p.gap * 1.5 + w * 1.6, 0, 0); g.closePath(); g.fill(); }); g.restore(); }
  g.restore(); g.globalAlpha = 1;
} });

X.kind('wolvie_tear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, o = out((el - 0.06) * 7) * (f < 0.6 ? 1 : 1 - (f - 0.6) / 0.4), q = out(el * 9), i, j, n = 14, L = p.len; g.save(); g.translate(x, y - 4); g.rotate(p.a);
  for (i = -1; i <= 1; i++) { g.save(); g.translate(i * 9 * p.s, i * p.gap); var l = L * (1 - Math.abs(i) * 0.14); [[WO.red, 1.7, 0.3], [WO.steel, 1.25, 1], [WO.red, 1, 1], [WO.ink, 0.6, 1]].forEach(function (C) { g.globalAlpha = C[2] * min(1, (1 - f) * 4); g.fillStyle = C[0]; g.beginPath(); for (j = 0; j <= n; j++) { var t = j / n; g.lineTo(-l / 2 + l * t * q, -(p.w * o + 0.8) * C[1] * sin(PI * t) * (j % 2 ? 1.25 : 0.75) - 7 * sin(PI * t)); } for (j = n; j >= 0; j--) { t = j / n; g.lineTo(-l / 2 + l * t * q, (p.w * o + 0.8) * C[1] * sin(PI * t) * (j % 2 ? 0.7 : 1.15) - 7 * sin(PI * t)); } g.closePath(); g.fill(); }); g.restore(); }
  g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('wolvieSnikt', function (tone, noise) { noise(0.05, 0.2, 5200, 0.9, 0, 'highpass'); tone(2100, 3400, 0.12, 'triangle', 0.06, 0.02); noise(0.12, 0.12, 3300, 0.8, 0.05, 'bandpass'); }, 1.4);
function wolvie(sid, big) {
  var B = big ? [0.42, 0.52, 0.62, 0.72, 0.82, 0.92, 1.42] : [0.36, 0.52, 0.68, 1.04], last0 = B.length - 1, AN = [0.5, 2.5, -0.35, 1.7, 3.5, 0.95];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 1, 5], k: 1.32, desc: '이성을 놓고 둘레 적을 여섯 번 할퀸 뒤 크게 찢는다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.2, desc: '발톱을 세워 둘레 적을 세 번 할퀴고 두 손으로 엇갈려 찢는다. 모두 더해 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'wolvie', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(WO.red).pose('sink', B[0], big ? 5 : 4).sfx('wolvieSnikt').light(c.ux, c.uy, 34, WO.red, 0.5, B[0]);
      [-1, 1].forEach(function (s) { c.fx('wolvie_claw', { x: c.ux + s * 0.75, y: c.uy - 0.5, a: -PI / 2 + s * 0.35, s: s, len: big ? 32 : 26, gap: 3.6, w: 1.1, dur: B[0] + 0.05 }); });
      if (big) { c.ring(c.ux, c.uy, 48, WO.red, { dur: 0.35, w: 2 }).sfx('ichigoRoar'); c.at(1.06, function () { c.pose('sink', 0.36, 7).sfx('charge').ring(c.ux, c.uy, 44, WO.red, { inv: 1, dur: 0.32 }); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [WO.red, WO.dark, WO.steel], z;
      if (!last) { z = AN[i % 6]; c.fx('wolvie_claw', { x: x + cos(z * 2.1 + i) * 0.7, y: y + sin(z * 2.1 + i) * 0.5, a: z, s: i % 2 ? 1 : -1, len: big ? 70 : 62, gap: big ? 8.5 : 8, w: big ? 2.7 : 2.4, dur: big ? 0.26 : 0.34 }); c.sfx(i % 2 ? 'slash' : 'wolvieSnikt').shake(big ? 0.18 : 0.14); if (!c.calm) c.lunge(cos(z), sin(z)); chips(c, cols, big ? 2 : 4); return; }
      if (big) { c.fx('wolvie_tear', { x: x, y: y, a: -0.5 * c.s, s: c.s, len: 158, gap: 21, w: 7, dur: 0.95 }); c.wash(WO.dark, 0.1, 1); [-1, 0, 1].forEach(function (k) { c.fx('uf_scar', { x: x - 2.6, y: y + 0.4 + c.s * 1.2 + k * 0.9, a: -0.4 * c.s, len: 84, w: 2, c: WO.red, c2: WO.steel, grow: 0.1, dur: 2 }); }); }
      else [-1, 1].forEach(function (s) { c.fx('wolvie_claw', { x: x, y: y, a: s > 0 ? 0.62 : PI - 0.62, s: s, len: 92, gap: 10, w: 3.6, dur: 0.6 }); });
      bang(c, big, big ? 'yoruCut' : 'wolvieSnikt', x, y, WO.steel, cols, -PI / 2, 3);
      c.at(0.25, function () { c.ring(c.ux, c.uy, 22, WO.gold, { dur: 0.5, rise: 6 }); });
    } });
}
wolvie('w_wolvie', false); wolvie('w_wolvie_x', true);


var LU = { green: '#3dff6e', pale: '#eaffea', deep: '#0c5a2a', sky: '#bfe4ff', rock: '#929cb4', dark: '#3f4456' };

X.kind('luke_saber', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = el < p.go ? 1 : 1 - u01((el - p.go - 0.08) / (p.dur - p.go - 0.08)), L = p.len * out(el * 12), A = p.a0 + (p.a1 - p.a0) * q, B = p.a0 + (p.a1 - p.a0) * max(0, q - 0.62 * (1 - u01((el - p.go) * 2) * 0.3)), i, s = p.a1 > p.a0;
  g.save(); g.translate(x, y - 5);
  for (i = 0; i < 3; i++) { var b = B + (A - B) * i / 3.4; g.globalAlpha = a * [0.16, 0.24, 0.4][i]; g.fillStyle = i === 2 ? LU.pale : LU.green; g.beginPath(); g.arc(0, 0, L * (1 - i * 0.03), b, A, !s); g.arc(0, 0, L * 0.14, A, b, s); g.closePath(); g.fill(); }
  g.rotate(A); [[LU.green, 6.5, 0.3], [LU.green, 3.6, 0.95], [W, 1.7, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(7, -C[1]); g.lineTo(L - 3, -C[1]); g.quadraticCurveTo(L + C[1], 0, L - 3, C[1]); g.lineTo(7, C[1]); g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = LU.dark; g.fillRect(-2, -1.8, 9, 3.6); g.restore(); g.globalAlpha = 1;
} });

X.kind('luke_rocks', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 2), dn = u01((el - p.hit) * 4), i, a = 1 - u01((el - p.hit - 0.25) * 4); frame(g, x, y, p.a, function () { for (i = 0; i < 9; i++) { var d = (0.16 + (i + hs(i, 3)) / 10) * p.len, sd = (i % 2 ? 1 : -1) * (13 + 15 * hs(i, 5)), r = 5 + 5 * hs(i, 8), h = (18 + 24 * hs(i, 11)) * up * (1 - dn * dn) + (V.calmN ? 0 : sin(el * 5 + i) * 1.2); g.save(); g.translate(d, sd); g.rotate(-p.a); g.globalAlpha = a * 0.3; g.fillStyle = '#0a0c14'; g.beginPath(); g.ellipse(0, 6, r * 0.9, r * 0.35, 0, 0, 7); g.fill(); g.translate(0, -h); g.rotate((hs(i, 2) - 0.5) * 1.4 * up); g.globalAlpha = a; g.fillStyle = LU.dark; poly(g, [-r, r * 0.3, -r * 0.7, -r * 0.7, r * 0.2, -r, r, -r * 0.3, r * 0.8, r * 0.7, -r * 0.3, r]); g.fillStyle = LU.rock; poly(g, [-r * 0.8, r * 0.1, -r * 0.6, -r * 0.6, r * 0.2, -r * 0.85, r * 0.7, -r * 0.3, 0, r * 0.1]); g.restore(); } }); g.globalAlpha = 1;
} });

X.kind('luke_push', { L: 1, draw: function (g, p, f, time, V, x, y) { frame(g, x, y - 4, p.a, function () { for (var i = 0; i < 4; i++) { var q = u01(f * 1.5 - i * 0.14), d = p.len * X.ease(q), r = 15 + 20 * q; if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * (i ? 0.45 : 0.85); g.fillStyle = i % 2 ? LU.sky : W; g.beginPath(); g.moveTo(d - 8, -r); g.quadraticCurveTo(d + r * 0.75, 0, d - 8, r); g.quadraticCurveTo(d + r * 0.75 - 9, 0, d - 8, -r); g.fill(); } }); g.globalAlpha = 1; } });
X.sound && X.sound('lukeHum', function (tone, noise) { tone(92, 128, 0.2, 'sawtooth', 0.12); tone(128, 84, 0.24, 'sawtooth', 0.12, 0.14); noise(0.2, 0.08, 700, 0.8, 0.05, 'bandpass'); }, 1.5);
function luke(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'luke', own: 1,
    cast: function (c) {
      open(c).dim(big ? 1.5 : 1.2).castPose(LU.green).sfx('lukeHum').light(c.ux, c.uy, 40, LU.green, 0.6, 0.5); var a = c.a0;
      if (big) { c.pose('rise', 0.5, 5); c.fx('luke_rocks', { x: c.ux, y: c.uy, a: a, len: 88, hit: 0.6, dur: 1.15 }); c.at(0.34, function () { c.sfx('lukeHum'); c.fx('luke_saber', { x: c.o[0], y: c.o[1], a0: a - c.s * 2.3, a1: a + c.s * 0.1, len: 112, go: 0.27, dur: 0.95 }); }); }
      else { c.fx('luke_saber', { x: c.ux, y: c.uy, a0: a - c.s * 0.95, a1: a + c.s * 0.75, len: 90, go: 0.26, dur: 0.44 }); c.at(0.44, function () { c.sfx('lukeHum'); c.fx('luke_saber', { x: c.o[0], y: c.o[1], a0: a + c.s * 0.8, a1: a - c.s * 0.7, len: 96, go: 0.24, dur: 0.75 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, big ? 3 : 2.6), cols = [LU.green, LU.pale, W];
      if (!last) { if (big) { c.fx('luke_push', { x: c.o[0], y: c.o[1], a: a, len: 96, dur: 0.6 }); c.sfx('quakeHit').shake(0.2); } else c.sfx('soroCut').shake(0.14); if (!c.calm) c.lunge(cos(a), sin(a)); chips(c, big ? [LU.sky, W] : cols); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)); bang(c, big, big ? 'yoruCut' : 'soroCut', m[0], m[1], LU.green, cols, a, 1.2);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: big ? 98 : 78, w: big ? 2.4 : 1.7, c: LU.green, c2: LU.pale, grow: 0.12, dur: 2.2 }); if (big) { c.wash(LU.deep, 0.08, 0.8); c.fx('shock', { x: m[0], y: m[1] + 0.2, r0: 6, r: 50, w: 4, c: LU.green, dust: LU.rock, dur: 0.5 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 50 : 34, LU.green, { dur: 0.5, rise: 6 }).sfx('shield'); });
    } });
}
luke('w_luke', false); luke('w_luke_x', true);


var ST = { navy: '#1c2f66', blue: '#3f72d8', steel: '#e6edf8', gray: '#9aa8c2', pale: '#cfe2ff', gold: '#ffe08a' };
function disc(g, r, sq, rot) {      // 둥근 방패: 테 · 고리 · 가운데 배꼽. 글자와 문양은 없다
  g.save(); g.rotate(rot); g.scale(1, sq); [[ST.navy, 1.1], [ST.steel, 1], [ST.blue, 0.8], [ST.steel, 0.58], [ST.navy, 0.38], [ST.gray, 0.2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, r * C[1], 0, 7); g.fill(); }); g.globalAlpha *= 0.55; g.fillStyle = W; g.beginPath(); g.arc(0, 0, r * 0.94, -2.7, -1.7); g.arc(0, 0, r * 0.3, -1.7, -2.7, true); g.fill(); g.restore();
}

X.kind('stibu_throw', { L: 1, draw: function (g, p, f, time, V) {
  var el = f * p.dur, Q = p.pts, n = Q.length, T = [], i, k;
  function at(t) { t = max(Q[0][0], min(Q[n - 1][0], t)); for (var j = 1; j < n - 1 && t > Q[j][0]; j++); var A = Q[j - 1], B = Q[j], u = (t - A[0]) / (B[0] - A[0]); return [(A[1] + (B[1] - A[1]) * u) * 16 + 8, (A[2] + (B[2] - A[2]) * u) * 16 + 3]; }
  for (i = 1; i < n; i++) { k = Q[i][0]; if (el <= Q[i - 1][0]) break; var A = at(max(Q[i - 1][0], el - 0.3)), B = at(min(k, el)); if (el - 0.3 > k) continue; T.push([A, B, i]); }
  T.forEach(function (t) { var dx = t[1][0] - t[0][0], dy = t[1][1] - t[0][1], L = Math.sqrt(dx * dx + dy * dy); if (L < 1) return; frame(g, t[0][0], t[0][1], Math.atan2(dy, dx), function () { lay(g, 0.85, ST.blue, ST.blue, ST.pale, function (m) { poly(g, [0, -1.2 * m, L, -p.r * 0.72 * m, L, p.r * 0.72 * m, 0, 1.2 * m]); }); }); });
  if (el < Q[n - 1][0] + 0.06) { k = at(el); g.save(); g.translate(k[0], k[1]); g.globalAlpha = 1; disc(g, p.r, 0.72, V.calmN ? 0 : sin(el * 26) * 0.5); g.restore(); } g.globalAlpha = 1;
} });

X.kind('stibu_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.12) * 4)), d = 8 + p.len * q, r = p.r * (0.7 + 0.3 * out(el * 6)), i;
  frame(g, x, y - 6, p.a, function () { for (i = 0; i < 7; i++) { var yy = (i - 3) / 3.4 * r; g.globalAlpha = a * (i % 2 ? 0.75 : 0.45); g.fillStyle = i % 2 ? ST.pale : ST.blue; poly(g, [d - 4, yy - 2.6, d - 4, yy + 2.6, max(0, d - 34 - 30 * hs(i, p.sd)), yy]); }
    g.globalAlpha = a; g.translate(d, 0); g.scale(0.42, 1); disc(g, r, 1, 0); g.scale(1 / 0.42, 1); g.globalAlpha = a * 0.9; g.fillStyle = W; g.beginPath(); g.moveTo(r * 0.2, -r * 1.08); g.quadraticCurveTo(r * 0.92, 0, r * 0.2, r * 1.08); g.quadraticCurveTo(r * 0.74, 0, r * 0.2, -r * 1.08); g.fill(); }); g.globalAlpha = 1;
} });
X.sound && X.sound('stibuClang', function (tone, noise) { tone(1320, 1250, 0.28, 'triangle', 0.12); tone(1990, 1900, 0.18, 'sine', 0.07); noise(0.04, 0.2, 3800, 0.8, 0, 'highpass'); }, 1.4);
function stibu(sid, big) {
  var B = big ? [0.36, 0.5, 0.64, 0.8, 1.5] : [0.36, 0.52, 0.86], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 3.8], k: 1.22, desc: '방패가 직선 5칸을 튕겨 다니며 네 번 때리고, 받아 든 방패로 밀고 나가 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1.3], k: 1.18, desc: '방패를 던져 직선 5칸을 가는 길에 두 번, 돌아오는 길에 한 번 때린다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 돌아온 방패로 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'stibu', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(ST.blue).pose('back', 0.28, 7).sfx('swoosh'); var o = c.o, s = c.s;
      function P(t, d, w) { var q = on(c, d, w * s); return [t, q[0], q[1]]; }
      c.at(0.2, function () { c.sfx('swoosh').fx('stibu_throw', { x: o[0], y: o[1], r: big ? 12 : 11, pts: big ? [P(0, 0, 0), P(0.16, 1.8, -1.1), P(0.3, 2.9, 1.1), P(0.44, 4, -1.1), P(0.6, 5.2, 0.4), P(0.86, 0, 0)] : [P(0, 0, 0), P(0.16, 2, -0.9), P(0.32, 5.1, 0.7), P(0.7, 0, 0)], dur: big ? 1.1 : 0.95 }); });
      if (big) c.at(1.06, function () { c.pose('sink', 0.4, 5).sfx('stibuClang').light(o[0], o[1], 36, ST.pale, 0.6, 0.3); c.fx('stibu_wall', { x: o[0], y: o[1], a: c.a0, r: 24, len: 5, go: 0.34, dur: 0.38 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 3), cols = [ST.pale, ST.steel, ST.blue], d = big ? [1.8, 2.9, 4, 5.2][i] : [2, 5.1][i];
      if (!last) { var q = on(c, d, big ? [-1.1, 1.1, -1.1, 0.4][i] * c.s : [-0.9, 0.7][i] * c.s); c.sfx('stibuClang').shake(0.16).stop(0.03); c.fx('star', { x: q[0], y: q[1], s: 11, c: ST.pale, dur: 0.22 }); chips(c, cols, 3); return; }
      if (big) { c.fx('stibu_wall', { x: c.o[0], y: c.o[1], a: a, r: 42, len: 78, go: 0.3, dur: 0.72 }); if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a) * 0.8, sin(a) * 0.8, ST.blue, 0.4, 0.5); c.streak(8, a, ST.pale, 0.4, 0.25); }
      bang(c, big, big ? 'quakeHit' : 'stibuClang', m[0], m[1], ST.pale, cols, a, big ? 1.2 : 2); if (big) c.sfx('stibuClang');
      c.at(big ? 0.3 : 0.06, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, ST.pale, { dur: 0.55, rise: 6, w: 2 }).sfx('shield'); if (!big) c.light(c.o[0], c.o[1], 36, ST.pale, 0.6, 0.3); });
    } });
}
stibu('w_stibu', false); stibu('w_stibu_x', true);


var GA = { navy: '#1b2740', blue: '#31507f', steel: '#e8eef8', gray: '#8e9bb5', gold: '#ffd87a', dead: '#7dffc0', mist: '#d9ffee', deep: '#0b3b33' };

X.kind('gandal_flags', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.8 ? 1 : (1 - f) / 0.2, i, j, n = 5; for (i = 0; i < n; i++) { var u = out((el - Math.abs(i - 2) * 0.07) * 4), X0 = x + (i - 2) * 22, H = (62 - Math.abs(i - 2) * 9) * u, Y0 = y - 12 + Math.abs(i - 2) * 5; if (u <= 0) continue; g.globalAlpha = a; g.fillStyle = GA.gray; g.fillRect(X0 - 0.9, Y0 - H, 1.8, H); g.fillStyle = GA.steel; poly(g, [X0 - 2.4, Y0 - H, X0, Y0 - H - 8, X0 + 2.4, Y0 - H]);
    [[GA.steel, 0], [i % 2 ? GA.blue : GA.navy, 1.4]].forEach(function (C) { var o = C[1], w = 19 * u, h = 26; function wv(t) { return V.calmN ? sin(t * 5 + i) * 1.5 : sin(t * 5 - el * 9 + i) * 2.4 * t; } g.fillStyle = C[0]; g.beginPath(); for (j = 0; j <= 5; j++) g.lineTo(X0 + p.s * (1 + (w - o) * j / 5), Y0 - H + 2 + o + wv(j / 5)); g.lineTo(X0 + p.s * (w * 0.68), Y0 - H + 2 + h * 0.5 + wv(0.7)); for (j = 5; j >= 0; j--) g.lineTo(X0 + p.s * (1 + (w - o) * j / 5), Y0 - H + h - o + wv(j / 5)); g.closePath(); g.fill(); }); }
  g.globalAlpha = 1;
} });

X.kind('gandal_spears', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = 14, i, q = f < 0.35 ? out(f / 0.35 * 1.2) : 1 - (f - 0.35) / 0.65 * 0.35, a = f < 0.55 ? 1 : (1 - f) / 0.45; g.save(); g.translate(x, y + 1); for (i = 0; i < n; i++) { var z = i / n * PI * 2 + p.o, L = p.r * q; g.save(); g.scale(1, 0.72); g.rotate(z); g.globalAlpha = a; g.fillStyle = GA.gray; g.fillRect(12, -1, max(0, L - 20), 2); g.fillStyle = GA.gold; g.fillRect(L - 10, -2.4, 2, 4.8); g.fillStyle = GA.steel; poly(g, [L - 8, -3.6, L + 7, 0, L - 8, 3.6]); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
function ghost(g, s, sp) {      // 투구 쓴 망령 하나 (+x 를 본다). 아랫도리는 안개로 흐려진다
  g.fillStyle = GA.dead; g.fillRect(-4, -11, sp, 1.4); poly(g, [sp - 5, -13.4, sp + 5, -10.4, sp - 5, -7.4]);
  poly(g, [-7, -20, 2, -26, 8, -20, 8, -14, 11, -8, 6, -2, -4, 6, -26, 9, -13, 2, -30, -2, -12, -6]); g.fillStyle = GA.mist; poly(g, [-5, -20, 2, -25, 7, -20, 7, -13, 1, -11, -4, -14]); g.fillStyle = GA.deep; poly(g, [0, -19, 7, -19, 7, -16.5, 2, -16.5]); g.fillRect(4, -16, 1.6, 4);
}

X.kind('gandal_dead', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, n = p.lean ? 5 : 6, o = []; for (i = 0; i < n; i++) o.push(i / n * PI * 2 + p.o); o.sort(function (A, B) { return sin(A) - sin(B); });
  o.forEach(function (z, j) { var q = X.ease(f), d = 10 + p.r * q, s = cos(z) < 0 ? -1 : 1; g.save(); g.translate(x + cos(z) * d, y + 6 + sin(z) * d * 0.66 + (V.calmN ? 0 : sin(f * 14 + j) * 1.5)); g.scale(s * 0.95, 0.95); g.rotate(sin(z) * 0.25); g.globalAlpha = 0.8 * min(1, f * 6) * (1 - u01((f - 0.6) / 0.4)); ghost(g, 1, 24); g.restore(); }); g.globalAlpha = 1;
} });

X.kind('gandal_king', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 3), q = X.ease(u01((el - p.hit + 0.12) / 0.26)), a = min(1, el * 5) * (1 - u01((el - p.hit - 0.3) * 3)), k = V.calmN ? 0 : sin(el * 4) * 1.5, i, A = -PI / 2 - 0.5 * p.s + p.s * q * 3.5;
  g.save(); g.translate(x, y - 10 + 16 * (1 - up)); g.scale(p.s * 0.95, 0.95 * up);
  [[GA.dead, 1.07, 0.35], [GA.deep, 1, 0.75], [GA.dead, 0.9, 0.55]].forEach(function (C) { g.save(); g.translate(0, -36); g.scale(C[1], C[1]); g.translate(0, 36); g.globalAlpha = a * C[2]; g.fillStyle = C[0]; poly(g, [-12, -66, -13, -52, -26, -46, -32, -28, -40 + k, -4, -28, -12, -24 - k, 8, -14, -6, -6, 12 + k, 2, -4, 12, 10 - k, 17, -8, 30, 4, 28, -18, 34 + k, -30, 26, -46, 13, -52, 12, -66]); g.restore(); });
  g.globalAlpha = a; g.fillStyle = GA.mist; g.beginPath(); g.ellipse(0, -60, 10, 12, 0, 0, 7); g.fill(); g.fillStyle = GA.gold; poly(g, [-11, -66, -14, -80, -7, -73, -4, -84, 0, -74, 4, -84, 7, -73, 14, -80, 11, -66]); g.fillStyle = GA.deep; g.beginPath(); g.ellipse(-4, -59, 2.8, 3.6, 0.2, 0, 7); g.ellipse(4, -59, 2.8, 3.6, -0.2, 0, 7); g.fill(); poly(g, [0, -56, -1.6, -52, 1.6, -52]); for (i = 0; i < 4; i++) g.fillRect(-4.6 + i * 2.6, -50, 1.4, 3); g.restore();
  g.save(); g.translate(x, y - 14); g.scale(1, 0.62); var L = 66;
  if (q > 0) { var S = -PI / 2 - 0.5 * p.s, B0 = S + (A - S) * max(0, q * 1.3 - 0.75); for (i = 0; i < 2; i++) { g.globalAlpha = a * (i ? 0.75 : 0.35); g.fillStyle = i ? GA.mist : GA.dead; g.beginPath(); g.arc(0, 0, L + 4, B0, A, p.s < 0); g.arc(p.s * 3, 4, L - (i ? 9 : 24), A, B0, p.s > 0); g.closePath(); g.fill(); } }
  g.rotate(A); lay(g, a, GA.dead, GA.dead, GA.mist, function (m) { poly(g, [16, -3.4 * m, L, -2.6 * m, L + 9, 0, L, 2.6 * m, 16, 3.4 * m]); }); g.globalAlpha = a; g.fillStyle = GA.gold; g.fillRect(13, -8, 3, 16); g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('gandalHorn', function (tone) { tone(174, 176, 0.3, 'sawtooth', 0.1); tone(261, 262, 0.5, 'sawtooth', 0.11, 0.2); tone(130, 131, 0.6, 'triangle', 0.12, 0.1); }, 1.4);
function gandal(sid, big) {
  var B = big ? [0.5, 0.68, 0.86, 1.5] : [0.52, 0.72, 1.12], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.8], k: 1.12, desc: '맹세를 지키러 온 망령들이 둘레 2칸 적을 세 번 덮치고, 그 왕이 큰 칼로 쓸어 낸다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 2.2], k: 1.09, desc: '깃발을 세우고 둘레 2칸 적을 창으로 두 번 찌른 뒤 칼로 크게 벤다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gandal', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(big ? GA.dead : GA.gold).pose('rise', B[0], 4).sfx(big ? 'dark' : 'gandalHorn').light(c.ux, c.uy - 1, 40, big ? GA.dead : GA.gold, 0.55, B[0]);
      if (big) { c.ring(c.ux, c.uy, 46, GA.dead, { inv: 1, dur: B[0] }); c.at(1.0, function () { c.sfx('gandalHorn'); c.fx('gandal_king', { x: c.o[0], y: c.o[1], s: c.s, hit: 0.5, dur: 1.15 }); }); }
      else { c.fx('gandal_flags', { x: c.ux, y: c.uy, s: c.s, dur: B[last0] + 0.55 }); c.at(0.86, function () { c.pose('back', 0.24, 6); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = big ? [GA.dead, GA.mist, GA.deep] : [GA.steel, GA.gold, GA.blue];
      if (!last) { if (big) { c.fx('gandal_dead', { x: x, y: y, r: 52, o: i * 0.4 + 0.2, lean: c.lite, dur: 0.5 }); c.sfx('dark'); } else { c.fx('gandal_spears', { x: x, y: y, r: 46, o: i * 0.22, dur: 0.36 }); c.sfx('slash'); } c.shake(0.18); chips(c, cols, 3); return; }
      if (!big) { c.fx('gandal_spears', { x: x, y: y, r: 54, o: 0.1, dur: 0.6 }); c.fx('uf_slit', { x: x, y: y, lx: x, ly: y, jx: 0, jy: -6, a: -0.12 * c.s, len: 122, w: 5, core: GA.steel, c: GA.gold, dur: 0.5 }); }
      bang(c, big, big ? 'yoruCut' : 'quakeHit', x, y, big ? GA.mist : GA.gold, cols, -PI / 2, 3); if (big) c.wash(GA.deep, 0.1, 1);
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 60 : 46, w: 5, c: big ? GA.dead : GA.steel, dust: big ? GA.deep : GA.gray, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 32 : 26, n: 8, c: big ? GA.dead : GA.gold, dur: 2 });
      c.at(0.3, function () { c.ring(x, y, 24, big ? GA.dead : GA.gold, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
gandal('w_gandal', false); gandal('w_gandal_x', true);


var BA = { ink: '#0b0d16', navy: '#1d2440', edge: '#6d7fb8', smoke: '#4a5068', mist: '#8089a5', eye: '#f4f8ff', gold: '#ffe28a' };
var CAPE = [0, -39, 3, -40, 5.5, -51, 8.5, -38, 8, -28, 13, -23, 32, -30, 54, -46, 74, -36, 66, -10, 60, 5, 50, -5, 42, 11, 31, 0, 21, 17, 11, 6, 0, 20];
function cape(g, m) { g.beginPath(); var i; for (i = 0; i < CAPE.length; i += 2) g.lineTo(CAPE[i] * m + (CAPE[i] ? (m - 1) * 0 : 0), CAPE[i + 1]); for (i = CAPE.length - 2; i >= 0; i -= 2) g.lineTo(-CAPE[i] * m, CAPE[i + 1]); g.closePath(); g.fill(); }

X.kind('batman_cape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el / p.go), a = min(1, el * 10) * (1 - u01((el - p.hold) * 4)), z = p.r / 74, w = 0.25 + 0.75 * u, fl = V.calmN ? 0 : sin(el * 12) * 0.03;
  g.save(); g.translate(x, y - 4 - p.h * (1 - u * u)); g.scale(z, z * (1 + fl)); g.globalAlpha = a * 0.3; g.fillStyle = BA.edge; g.save(); g.scale(1.07, 1.1); cape(g, w); g.restore(); g.globalAlpha = a * 0.95; g.fillStyle = BA.edge; g.save(); g.translate(0, -1.6); g.scale(1.02, 1.02); cape(g, w); g.restore(); g.fillStyle = BA.ink; cape(g, w);
  g.fillStyle = BA.navy; [1, -1].forEach(function (s) { poly(g, [s * 12 * w, -20, s * 52 * w, -40, s * 42 * w, 6]); poly(g, [s * 10 * w, -16, s * 34 * w, -6, s * 21 * w, 13]); });
  g.fillStyle = BA.eye; poly(g, [1.4, -33, 6.4, -35.6, 5.6, -32]); poly(g, [-1.4, -33, -6.4, -35.6, -5.6, -32]); g.restore(); g.globalAlpha = 1;
} });

X.kind('batman_bats', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = p.lean ? 9 : 15, a = X.env(f, 0.1, 0.25), i, pass; for (pass = 0; pass < 2; pass++) { g.beginPath(); for (i = 0; i < n; i++) { var z = i * 2.4 + (V.calmN ? 0 : el * (p.out ? 1.5 : 5.5) * p.s), r = p.out ? 12 + p.r * X.ease(f) * (0.7 + 0.5 * hs(i, 3)) : p.r * (0.72 + 0.38 * hs(i, 3)) * (1.3 - 0.45 * f), X0 = x + cos(z) * r, Y0 = y - 8 + sin(z) * r * 0.66 - (p.out ? 34 * f : 8 * hs(i, 8)), s = (0.55 + 0.5 * hs(i, 6)) * (pass ? 1 : 1.22), w = V.calmN ? 0.7 : 0.15 + 0.85 * Math.abs(sin(el * 9 + i * 1.7)), k;
      var Q = [0, 6, 2.6, 2, 5.4, 5 - 4 * w, 7.4, 1.5 - 4 * w, 10.6, 4 - 7 * w, 15, 1 - 11 * w, 8, -1 - 9 * w, 3, -1, 2.4, -6, 0, -3.4]; g.moveTo(X0, Y0 + 6 * s); for (k = 2; k < 20; k += 2) g.lineTo(X0 + Q[k] * s, Y0 + Q[k + 1] * s); for (k = 16; k >= 2; k -= 2) g.lineTo(X0 - Q[k] * s, Y0 + Q[k + 1] * s); g.closePath(); } g.globalAlpha = a * (pass ? 1 : 0.55); g.fillStyle = pass ? BA.ink : BA.edge; g.fill(); } g.globalAlpha = 1;
} });

X.kind('batman_smoke', { L: 0, draw: function (g, p, f, time, V, x, y) { for (var i = 0; i < 14; i++) { var z = i * 2.4, u = out(f * 3), r = p.r * Math.sqrt((i + 1) / 14) * u, a = X.env(f, 0.08, 0.35); g.globalAlpha = a * 0.5; g.fillStyle = i % 3 ? BA.smoke : BA.mist; g.beginPath(); g.ellipse(x + cos(z) * r, y + 4 + sin(z) * r * 0.62 - 6 * f, 9 + 7 * hs(i, p.sd), 7 + 4 * hs(i, 4), 0, 0, 7); g.fill(); } g.globalAlpha = 1; } });

X.kind('batman_fist', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = out(f * 3.5), a = f < 0.5 ? 1 : (1 - f) * 2; frame(g, x, y - 4, p.a, function () { g.translate(p.r * (q - 1) * 0.8, 0); [[BA.edge, 1.6], [BA.ink, 0]].forEach(function (C) { var o = C[1]; g.globalAlpha = a; g.fillStyle = C[0]; poly(g, [-44 * q, 0, -26, -5 - o, -23, -13 - o, -19, -6 - o, -16, -13 - o, -12, -6 - o, -6, -7 - o, -6, 7 + o, -26, 5 + o]); g.beginPath(); g.moveTo(-6, -8 - o); g.lineTo(5, -9 - o); g.quadraticCurveTo(11 + o, -9 - o, 11 + o, -4); g.lineTo(11 + o, 5); g.quadraticCurveTo(10 + o, 9 + o, 4, 9 + o); g.lineTo(-6, 8 + o); g.closePath(); g.fill(); });
  g.fillStyle = BA.navy; g.fillRect(-8, -7, 3, 14); g.fillStyle = BA.mist; for (var k = 0; k < 4; k++) g.fillRect(6, -7.4 + k * 3.9, 4, 2.8); g.fillStyle = BA.edge; poly(g, [-3, 1, 5, 2, 5, 5, -3, 5]); g.translate(12, 0); g.fillStyle = W; for (var i = -2; i <= 2; i++) { g.save(); g.rotate(i * 0.55); g.globalAlpha = a * (1 - f); poly(g, [4 + 8 * q, -1.2, 10 + 16 * q, 0, 4 + 8 * q, 1.2]); g.restore(); } }); g.globalAlpha = 1; } });
function batman(sid, big) {
  var B = big ? [0.55, 0.7, 0.85, 1.0, 1.6] : [0.5, 0.64, 0.78, 1.18], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.24, desc: '박쥐 떼가 둘레 적을 네 번 휩쓸고, 그 어둠이 망토가 되어 덮친다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.2], k: 1.2, desc: '연막 속에서 둘레 적을 세 번 치고, 망토를 펼치며 한 번 더 친다. 모두 더해 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 준비는 어제 끝냈다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'batman', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(BA.navy).pose('sink', B[0], 5).sfx(big ? 'dark' : 'swoosh');
      if (big) { c.wash(BA.ink, 0.1, 1.4); c.fx('batman_bats', { x: c.ux, y: c.uy, r: 50, s: c.s, lean: c.lite, dur: 1.5 }); c.at(1.2, function () { c.pose('hop', 0.42, 16).sfx('leap'); }); c.at(1.36, function () { c.fx('batman_cape', { x: c.o[0], y: c.o[1], r: 76, h: 54, go: 0.26, hold: 0.55, dur: 0.82 }); c.sfx('swoosh'); }); }
      else { c.at(0.14, function () { c.fx('batman_smoke', { x: c.o[0], y: c.o[1], r: 40, dur: 1.5 }); c.sfx('quakeHit').ring(c.o[0], c.o[1], 40, BA.mist, { dur: 0.35 }); }); c.at(0.36, function () { c.fx('star', { x: c.o[0], y: c.o[1] - 0.45, s: 8, c: BA.eye, dur: 0.18 }); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [BA.edge, BA.eye, BA.navy], z;
      if (!last) { if (big) { c.sfx('slash').shake(0.15); c.hits(function (hx, hy, k) { c.fx('uf_slit', { x: hx, y: hy, lx: hx, ly: hy, jx: 0, jy: -2, a: i * 1.1 + k, len: 30, w: 2, core: BA.ink, c: BA.edge, dur: 0.22 }); }, 3); } else { var h = []; c.hits(function (hx, hy) { h.push([hx, hy]); }, 6); z = h.length ? h[i % h.length] : [x + (i - 1), y]; c.fx('batman_fist', { x: z[0], y: z[1], a: Math.atan2(z[1] - y, z[0] - x || 0.01), r: 20, dur: 0.32 }); c.sfx('quakeHit').shake(0.2).stop(0.03); if (!c.calm) c.lunge(z[0] - x, z[1] - y); } chips(c, cols, 3); return; }
      if (!big) c.fx('batman_cape', { x: x, y: y, r: 56, h: 0, go: 0.16, hold: 0.42, dur: 0.68 }); else c.at(0.3, function () { c.fx('batman_bats', { x: x, y: y, r: 66, s: c.s, out: 1, lean: c.lite, dur: 0.8 }); });
      bang(c, big, 'quakeHit', x, y, BA.eye, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 42, w: 5, c: BA.edge, dust: BA.smoke, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 32 : 24, n: 8, c: BA.edge, dur: 2 });
    } });
}
batman('w_batman', false); batman('w_batman_x', true);


var JU = { ink: '#0a0612', violet: '#7a4dff', deep: '#2c1a5c', glass: '#c9b8ff', gold: '#ffcf5a', pale: '#fff4d6' };

X.kind('junghyuk_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = 10, R = p.r, i, A = [], b = el - p.hit, r = 0, e; p.cr.forEach(function (C, j) { var a = j ? p.cr[j - 1][1] : 0; if (el >= C[0]) r = a + (C[1] - a) * out((el - C[0]) * 9); });
  for (i = 0; i <= n; i++) { var z = (i % n + 0.6 * hs(i % n, p.sd)) / n * PI * 2, q = R * (0.3 + 0.22 * hs(i % n, 4)), w = R * (0.85 + 0.3 * hs(i % n, 9)); A.push([cos(z) * q, sin(z) * q * 0.82, cos(z) * w, sin(z) * w * 0.82]); }
  g.save(); g.translate(x, y - 8);
  if (b < 0) { if (r > 0) { g.globalAlpha = 0.16 * r; g.fillStyle = JU.glass; g.beginPath(); for (i = 0; i < n; i++) g.lineTo(A[i][2] * r, A[i][3] * r); g.closePath(); g.fill(); g.globalAlpha = 1; for (i = 0; i < n; i += 2) { var P0 = A[i], P1 = A[i + 1]; g.globalAlpha = 0.24 * r; g.fillStyle = i % 4 ? JU.violet : W; poly(g, [0, 0, P0[2] * r, P0[3] * r, P1[2] * r * 0.9, P1[3] * r * 0.9]); }
      g.globalAlpha = 1; [[JU.ink, 1.5], [W, 0.6]].forEach(function (C) { g.fillStyle = C[0]; for (i = 0; i < n; i++) { var L = Math.sqrt(A[i][2] * A[i][2] + A[i][3] * A[i][3]) * r * (i % 3 ? 1 : 1.25), T = [], j; for (j = 0; j <= 4; j++) T.push([L * j / 4, j && j < 4 ? (hs(i * 5 + j, p.sd) - 0.5) * 11 * r : 0]); frame(g, 0, 0, Math.atan2(A[i][3], A[i][2]), function () { band(g, T, function (v) { return 2.1 * C[1] * (1 - v) + (C[0] === W ? 0.2 : 0.7); }); if (i % 2 && r > 0.3) { g.save(); g.translate(T[2][0], T[2][1]); g.rotate(i % 4 === 1 ? 0.8 : -0.8); lens(g, 0, L * 0.42, 1.5 * C[1]); g.fill(); g.restore(); } }); } }); } }
  else { e = out(b * 5); var cl = u01((b - 0.28) * 3); g.globalAlpha = 1 - cl; [[JU.gold, 1.07], [JU.ink, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) g.lineTo(A[i][2] * C[1] * e * (1 - cl * 0.5), A[i][3] * C[1] * e * (1 - cl * 0.5)); g.closePath(); g.fill(); }); g.fillStyle = JU.pale; for (i = 0; i < 12; i++) { var s = 1 + hs(i, 2) * 1.4; z = i * 2.4; g.fillRect(cos(z) * R * 0.72 * hs(i, 7) * e, sin(z) * R * 0.55 * hs(i, 7) * e, s, s); }
    for (i = 0; i < n * 2; i++) { var j = i >> 1, I = i % 2, P = A[j], Q = A[j + 1], cx = I ? (P[2] + Q[0]) / 2 : (P[0] + Q[0]) / 3, cy = I ? (P[3] + Q[1]) / 2 : (P[1] + Q[1]) / 3, m = 1 - u01(b * 0.9); g.save(); g.translate(cx * (1 + b * 2.2 * (0.6 + hs(i, 5))), cy * (1 + b * 1.2) + 150 * b * b * (0.5 + hs(i, 6)) - 26 * b); g.rotate((hs(i, 8) - 0.5) * b * 9); g.scale(m, m); g.globalAlpha = u01(1.9 - b * 2.6); g.fillStyle = [JU.glass, JU.violet, JU.deep][i % 3]; if (I) poly(g, [P[0] - cx, P[1] - cy, P[2] - cx, P[3] - cy, Q[2] - cx, Q[3] - cy, Q[0] - cx, Q[1] - cy]); else poly(g, [-cx, -cy, P[0] - cx, P[1] - cy, Q[0] - cx, Q[1] - cy]); g.restore(); } }
  g.restore(); g.globalAlpha = 1;
} });

X.kind('junghyuk_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, h = out(el * 5), q = X.ease(u01((el - p.up) / 0.12)), a = min(1, el * 8) * (1 - u01((el - p.up - 0.16) * 5)), S = p.a - p.s * 2.05, A = S + p.s * q * 2.25, L = p.len * h, k = V.calmN ? 0 : Math.floor(el * 16), i;
  g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.5; g.fillStyle = JU.violet; g.beginPath(); g.arc(0, 0, L, S, A, p.s < 0); g.arc(0, 0, L * 0.55, A, S, p.s > 0); g.closePath(); g.fill(); g.globalAlpha = a; g.fillStyle = JU.gold; g.beginPath(); g.arc(0, 0, L, S, A, p.s < 0); g.arc(0, 0, L * 0.93, A, S, p.s > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.scale(1, p.s); lay(g, a, JU.violet, JU.gold, JU.ink, function (m) { var w = p.w * m; g.beginPath(); g.moveTo(6, -w * 0.7); for (i = 1; i < 7; i++) g.lineTo(6 + (L - 14) * i / 7, -w * (m > 1 && i % 2 ? 1.5 + 0.9 * hs(i + k, p.sd) : 1.1 - i * 0.03)); g.lineTo(L + 4, -w * 0.2); g.quadraticCurveTo(L * 0.9, w * 0.9, L * 0.7, w); g.lineTo(6, w * 0.8); g.closePath(); g.fill(); }); g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('junghyukGlass', function (tone, noise) { noise(0.3, 0.22, 4600, 0.8, 0, 'highpass'); tone(2600, 1200, 0.16, 'triangle', 0.08, 0.02); tone(3300, 1500, 0.2, 'triangle', 0.06, 0.08); tone(70, 34, 0.5, 'sine', 0.24); }, 1.5);
function junghyuk(sid, big) {
  var B = big ? [0.56, 0.84, 1.12, 1.72] : [0.42, 0.98], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.12, desc: '2칸 안의 적 하나를 길어진 칼로 세 번 내리긋고, 금이 간 하늘째 깨뜨린다. 모두 더해 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 이번 삶에는 아끼지 않는다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' }
    : { beats: B, w: [1, 2.2], k: 1.02, desc: '2칸 안의 적 하나를 한 칼에 베면, 한 박자 뒤에 그 자리의 하늘이 깨진다. 모두 더해 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'junghyuk', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(JU.violet).pose('back', B[0] - 0.06, 6).sfx('charge').light(c.ux, c.uy, 38, JU.violet, 0.55, B[0]);
      var o = c.o, a = c.a0, i; function blade(t0, hit, s, L) { c.at(t0, function () { c.fx('junghyuk_blade', { x: o[0], y: o[1], a: a, s: s, up: hit - t0 - 0.08, len: L, w: big ? 6 : 4.6, dur: hit - t0 + 0.32 }); }); }
      c.fx('junghyuk_sky', { x: c.cx, y: c.cy, r: big ? 50 : 34, hit: B[last0], cr: big ? [[B[0], 0.4], [B[1], 0.7], [B[2], 1]] : [[B[0], 0.8], [0.7, 1]], dur: B[last0] + 0.72 });
      blade(0.02, B[0], c.s, big ? 70 : 58); if (big) { blade(0.6, B[1], -c.s, 74); blade(0.88, B[2], c.s, 78); blade(1.2, B[3], c.s, 98); c.at(1.24, function () { c.pose('sink', 0.4, 6).sfx('charge').ring(o[0], o[1], 40, JU.gold, { inv: 1, dur: 0.4 }); }); }
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0, cols = [JU.gold, JU.violet, JU.glass];
      if (!c.calm && (big || !last)) c.lunge(cos(a), sin(a));
      if (!last) { c.sfx('yoruTick').sfx('slash').shake(big ? 0.24 : 0.22).stop(0.05).light(t.x, t.y, 34, JU.gold, 0.6, 0.2); chips(c, cols, 6); return; }
      bang(c, big, 'junghyukGlass', t.x, t.y, JU.pale, cols, a, 1.4); c.sfx('quakeHit'); if (big) c.wash(JU.deep, 0.1, 1).streak(8, a, JU.gold, 0.4, 0.25);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: big ? 76 : 50, w: 2.4, c: JU.violet, c2: JU.gold, grow: 0.12, dur: 2.2 }); c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 28 : 20, n: 8, c: JU.gold, dur: 2 });
    } });
}
junghyuk('w_junghyuk', false); junghyuk('w_junghyuk_x', true);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P, m) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0] * (m || 1), q[1] * (m || 1)); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0, 0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R));
}
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function volt(g, P, w, core, rim, a) { [[3, rim, 0.25], [1.5, rim, 1], [0.7, core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (q) { return w * m[0] * (1 - q * 0.8); }); g.fill(); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.cx < c.ux - 0.01 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }


var FZ = { a: { skin: '#f4eefa', dark: '#5a3a86', rim: '#e04ae8', core: '#fff0ff', deep: '#7a1ab0' }, b: { skin: '#ffd860', dark: '#8a4a14', rim: '#ff4aa0', core: '#fff4e0', deep: '#c01a6a' } };
X.kind('friz_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 곧게 편 손가락 하나, 나머지는 접은 손
  var C = p.C, el = f * p.dur, a = min(1, f * 9) * (f > 0.86 ? (1 - f) / 0.14 : 1), rc = 0, s = cos(p.a) < -0.01 ? -1 : 1; p.ts.forEach(function (t) { if (el > t) rc = max(rc, 1 - (el - t) / 0.1); });
  U.frame(g, x, y - 8, p.a, function () { g.scale(p.sz, p.sz * s); g.translate(-rc * 4, 0); g.rotate(-rc * 0.06); g.globalAlpha = a;
    [[C.dark, 1.5], [C.skin, 0]].forEach(function (m) { var o = m[1]; poly(g, m[0], [[-34, -7 - o], [-10, -9 - o], [4, -8 - o], [25, -6 - o], [29 + o, -4], [25, -1.6 + o], [8, -1 + o], [9 + o, 2], [6 + o, 4], [8 + o, 7], [4 + o, 9], [4 + o, 12 + o], [-4, 13 + o], [-14, 9 + o], [-34, 7 + o]]); poly(g, m[0], [[-10, -8], [-2, -15 - o], [6 + o, -16 - o], [8 + o, -13], [2, -9 + o]]); });
    poly(g, C.dark, [[24, -5.6], [29, -4], [24, -3.6]]); g.fillStyle = C.dark; g.globalAlpha = a * 0.45; g.fillRect(-2, 1.6, 9, 1); g.fillRect(-3, 6, 9, 1); g.fillRect(-30, -6, 3, 12);
    g.globalAlpha = a; disc(g, C.rim, 31, -4, 5 + rc * 6 + (V.calmN ? 0 : sin(el * 30))); disc(g, C.core, 31, -4, 2.8 + rc * 3.4); }); g.globalAlpha = 1;
} });
X.kind('friz_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바늘처럼 곧고 가는 빛. 맞은 이를 꿰뚫고 뒤로 빠진다
  var C = p.C, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, D = Math.hypot(tx - x, ty - y + 8), L = (D + 42) * out(f * 6), t = X.ease(sg(f, 0.4, 1)) * L, a = 1 - sg(f, 0.55, 1) * 0.6, w = p.w * (1 - f * 0.55);
  U.frame(g, x, y - 8, Math.atan2(ty - y + 8, tx - x), function () { [[3, C.rim, 0.25], [1.5, C.rim, 1], [0.65, C.core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; poly(g, m[1], [[t, 0], [t + 10, -w * m[0]], [L * 0.86, -w * m[0]], [L, 0], [L * 0.86, w * m[0]], [t + 10, w * m[0]]]); }); if (L > D) { g.globalAlpha = a * 0.9; g.strokeStyle = C.rim; g.lineWidth = 1.6; ell(g, D, 0, 3 + f * 5, 7 + f * 16); g.stroke(); } }); g.globalAlpha = 1;
} });
X.kind('friz_star', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위에서 부푸는 붉은 별 → 떨어져 땅을 짓누르고 터진다
  var el = f * p.dur, gr = out(el / 0.42), q = sg(el, p.go - 0.26, p.go), z = sg(el, p.go, p.go + 0.2), bst = sg(el, p.go + 0.2, p.dur), tx = p.x1 * 16 + 8, ty = p.y1 * 16 - 8, px, py, r = p.r * gr * (1 + z * 0.16), i, b, a = 1; q *= q; px = x + (tx - x) * q; py = y - 74 + (ty - y + 74) * q; if (el > p.go && !V.calmN) px += sin(el * 90) * 1.5;
  if (bst > 0) { a = 1 - bst; r *= 1 + out(bst) * 0.5; g.globalAlpha = a; for (i = 0; i < 12; i++) { b = i * PI / 6 + 0.2; g.save(); g.translate(px, py + 6); g.scale(1, 0.72); g.rotate(b); poly(g, i % 2 ? '#ff4aa0' : '#ffb03a', [[r * 0.7, -5], [r * (1.4 + hs(i, 3) * 0.9), 0], [r * 0.7, 5]]); g.restore(); } }
  g.globalAlpha = a * 0.26; disc(g, '#ff7a2a', px, py, r * 1.3); g.globalAlpha = a * (bst ? 0.5 : 1); disc(g, '#ffb03a', px, py, r); disc(g, '#e83a2a', px, py, r * 0.9); disc(g, '#8a1030', px + r * 0.08, py + r * 0.1, r * 0.72);
  g.save(); g.translate(px, py); g.rotate(V.calmN ? 0.4 : el * 2.2); for (i = 0; i < 3; i++) { g.rotate(PI * 2 / 3); poly(g, i % 2 ? '#ffd060' : '#ff7a2a', [[r * 0.12, -r * 0.7], [r * 0.6, -r * 0.5], [r * 0.78, -r * 0.05], [r * 0.5, -r * 0.3]]); } g.restore(); disc(g, '#ffe8b0', px - r * 0.4, py - r * 0.44, r * 0.16, r * 0.1);
  if (el < p.go && !p.lean) for (i = 0; i < 4; i++) { b = hs(i + kn(V, el, 14), 5) * PI * 2; volt(g, zig(px + cos(b) * r, py + sin(b) * r, px + cos(b + 0.4) * r * 1.5, py + sin(b + 0.4) * r * 1.5, 3, 3, i, kn(V, el, 14)), 1, W, '#ff4aa0', 0.9); } g.globalAlpha = 1;
} });
function frieza(sid, big) {
  var B = big ? [0.32, 0.42, 0.52, 0.62, 1.4] : [0.32, 0.44, 0.56, 1], n = B.length - 1, C = big ? FZ.b : FZ.a;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 3] : [1, 1, 1, 1.7], k: big ? 1.285 : 1.25, desc: big ? '금빛 손가락 끝에서 빛줄기를 네 번 쏘고, 손가락 하나로 붉은 별을 떨어뜨린다. 적 넷에게 모두 더해 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮춘다. 오늘은 안 혼나서 둘레 3칸 아군이 조금 회복한다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '손가락 끝에서 가는 빛줄기를 네 번 쏘아 적 넷을 꿰뚫는다. 모두 더해 공격의 190%만큼 마법 피해. 겁을 먹여 공격을 9초 동안 20% 낮춘다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'frieza', big, {
    cast: function (c) { con(c); c.hx = c.o[0] - c.s0 * 0.5; c.hy = c.o[1] - 2.9; c.ha = Math.atan2(c.cy + 1 - c.hy, c.cx - c.hx) * 0.62 + (c.s0 < 0 ? PI * 0.38 * (c.cy + 1 > c.hy ? 1 : -1) : 0); c.dim(big ? 1.6 : 1.1).castPose(C.rim).sfx('charge'); c.fx('friz_hand', { x: c.hx, y: c.hy, a: c.ha, sz: 0.88, C: C, ts: big ? B.slice(0, 4) : B, dur: big ? 0.8 : 1.25 }); if (big) c.at(0.72, function () { c.sfx('dark').fx('friz_star', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, r: 34, go: B[n] - 0.72, lean: c.lite, dur: B[n] - 0.72 + 0.65 }); }); },
    beat: function (c, i, last) {
      var h = c.ha, tx = c.hx + cos(h) * 1.7 + sin(h) * 0.22 * c.s0, ty = c.hy + sin(h) * 1.7 - cos(h) * 0.22 * c.s0, Q = marks(c);
      if (big && last) { var M = mid(Q, c); c.boom('meteorHit').shake(0.45).stop(0.09).light(M[0], M[1], 44, '#ff7a2a', 0.8, 0.5).fx('crack', { x: M[0], y: M[1] + 0.3, r: 46, n: 12, c: '#ff5a2a', dur: 2.6 }); c.at(0.2, function () { c.sfx('boom').flash('#ffd0a0', 0.1).wash('#ff4aa0', 0.1, 0.7); bits(c, M[0], M[1], ['#ffb03a', '#ff4aa0', '#4a2030'], 24); }); return; }
      Q.slice(0, 5).forEach(function (q, j) { var m = last || j === i % Q.length; c.fx('friz_beam', { x: tx, y: ty, x1: q[0], y1: q[1], w: last ? 3.4 : m ? 2.6 : 1.3, C: C, dur: last ? 0.42 : 0.24 }); if (m) { c.burst(q[0], q[1], [C.rim, C.core, C.deep], last ? 7 : 4, { spd: 110, up: 20, life: 0.35, size: 1.9 }); if (last) c.fx('crack', { x: q[0], y: q[1] + 0.3, r: 14, n: 5, c: C.rim, dur: 1.6 }); } });
      if (last) c.boom('thunder').shake(0.3).stop(0.07).flash(C.core, 0.07).light(c.cx, c.cy, 36, C.rim, 0.75, 0.4); else c.sfx('thunder').shake(0.1).light(tx, ty, 22, C.rim, 0.7, 0.15);
    } });
}


var TS = { deep: '#1c4f8c', mid: '#4fa8e0', rim: '#a8ecff', core: '#f2fdff' };
function trail(Q, n) {      // 지나갈 점들을 매끈한 길로
  var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0, 1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0, 2)); return P;
}
X.kind('toshi_drag', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 각진 얼음 비늘의 긴 용
  var P = p.P, N = P.length - 1, el = f * p.dur, h = N * X.ease(min(1, el / p.go)), t = max(0, h - N * 0.62) + N * 0.5 * sg(f, 0.8, 1), a = f > 0.85 ? (1 - f) / 0.15 : 1, B = [], i, m = 22, q, z, A, b, an, s = p.s, w = 8.5 * p.sz; if (h < 1) return;
  function at(u) { i = min(N - 1, Math.floor(u)); z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
  for (var j = 0; j <= m; j++) { q = t + (h - t) * j / m; b = at(q); b[1] += V.calmN ? 0 : sin(q * 0.5 - el * 9) * 2.4; B.push(b); }
  function wd(u) { return w * (0.12 + 0.88 * Math.pow(u, 0.6)) * (u > 0.93 ? 0.85 : 1); }
  g.globalAlpha = a * 0.24; g.fillStyle = TS.rim; band(g, B, function (u) { return wd(u) * 1.8; }); g.fill(); g.globalAlpha = a; g.fillStyle = TS.rim;
  g.beginPath(); for (j = 2; j < m; j++) { A = B[j]; b = B[j - 1]; an = Math.atan2(A[1] - b[1], A[0] - b[0]); q = wd(j / m); z = an - PI / 2 * s; g.moveTo(A[0], A[1]); g.lineTo(b[0] + cos(z) * q * 2.1 - cos(an) * q * 0.9, b[1] + sin(z) * q * 2.1 - sin(an) * q * 0.9); g.lineTo(b[0], b[1]); } g.fill();
  band(g, B, function (u) { return wd(u) * 1.2; }); g.fill(); g.fillStyle = TS.deep; band(g, B, wd); g.fill(); g.fillStyle = TS.mid; g.beginPath(); for (j = 3; j < m; j += 1) { A = B[j]; b = B[j - 1]; an = Math.atan2(A[1] - b[1], A[0] - b[0]); q = wd(j / m) * 0.72; g.moveTo(A[0] + cos(an) * q * 0.6, A[1] + sin(an) * q * 0.6); g.lineTo(A[0] - sin(an) * q, A[1] + cos(an) * q); g.lineTo(A[0] - cos(an) * q * 0.2, A[1] - sin(an) * q * 0.2); g.lineTo(A[0] + sin(an) * q, A[1] - cos(an) * q); } g.fill();
  A = B[m]; b = B[m - 2]; g.save(); g.translate(A[0], A[1]); g.rotate(Math.atan2(A[1] - b[1], A[0] - b[0])); g.scale(p.sz * 1.25, p.sz * 1.25 * s);
  poly(g, TS.rim, [[-4, -9], [-22, -20], [-12, -11], [-26, -10], [-8, -5]]); poly(g, TS.rim, [[-8, -9], [4, -11], [12, -8], [26, -7], [30, -3], [27, 0], [8, 1], [24, 9], [18, 12], [2, 9], [-8, 9], [-16, 14], [-13, 5], [-20, 2], [-12, -3]]); poly(g, TS.deep, [[-7, -7], [4, -9], [12, -6], [25, -5], [28, -3], [8, -1.4], [5, 1.4], [20, 9], [17, 10], [2, 7], [-8, 6], [-11, -1]]);
  g.fillStyle = TS.core; pts(g, [[25, -1.5], [23, 4], [21, -1.5]]); g.fill(); pts(g, [[17, -1.4], [15, 3], [13, -1.2]]); g.fill(); pts(g, [[19, 9], [18, 4], [14, 7.4]]); g.fill(); pts(g, [[5, -6], [12, -4.4], [6, -3.6]]); g.fill(); g.restore(); g.globalAlpha = 1;
} });
X.kind('toshi_ice', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이를 가두는 얼음 (안이 비친다)
  var q = U.follow(V, p), up = out(f * p.dur / 0.16), a = f > 0.9 ? (1 - f) * 10 : 1, k = p.sz * up; g.save(); g.translate(q[0], q[1] + 7); g.scale(k, k); g.globalAlpha = a * 0.5; poly(g, TS.mid, [[-13, 0], [-15, -12], [-9, -27], [-2, -34], [6, -26], [13, -15], [12, 0], [0, 4]]); g.globalAlpha = a * 0.9; poly(g, TS.rim, [[-13, 0], [-15, -12], [-9, -27], [-8, -12]]); poly(g, TS.core, [[-2, -34], [6, -26], [3, -14], [0, -22]]); poly(g, TS.rim, [[12, 0], [22, -9], [15, 3]]); poly(g, TS.rim, [[-12, 1], [-22, -6], [-15, 4]]); g.restore(); g.globalAlpha = 1;
} });
X.kind('toshi_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 피어나는 얼음꽃. 바깥 잎이 먼저, 가운데가 나중에
  var a = f > 0.62 ? (1 - f) / 0.38 : 1, j, i, n, b, l, o, w; y += 8; for (j = 0; j < 2; j++) { n = j ? 5 : 8; o = out((f - j * 0.05) * 6); for (i = 0; i < n; i++) { b = -PI / 2 + ((i + 0.5) / n - 0.5) * (j ? 1.5 : 3.3); l = p.r * (j ? 1 : 0.86) * (0.8 + hs(i + j * 9, p.sd) * 0.35) * o; w = p.r * 0.13; g.save(); g.translate(x + cos(b) * 5, y); g.scale(1, sin(b) > -0.35 ? 0.6 : 1); g.rotate(b); g.globalAlpha = a * 0.94; poly(g, j ? TS.mid : TS.deep, [[0, -w * 0.5], [l * 0.62, -w], [l, 0], [l * 0.62, w], [0, w * 0.5]]); poly(g, TS.rim, [[0, -w * 0.5], [l * 0.62, -w], [l, 0], [l * 0.5, -w * 0.1]]); if (j) poly(g, TS.core, [[l * 0.4, -w * 0.2], [l * 0.66, -w * 0.7], [l, 0]]); g.restore(); } } g.globalAlpha = 1;
} });
X.kind('toshi_wing', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등에 돋은 얼음 날개 한 쌍과 꼬리
  var o = out(f * 4), a = 0.8 * (f > 0.85 ? (1 - f) / 0.15 : 1), fl = V.calmN ? 0 : sin(f * p.dur * 5) * 0.09, s; g.save(); g.translate(x, y - 8); g.scale(0.82, 0.82); for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s * o, o); g.rotate(-fl - (1 - o) * 0.6); g.globalAlpha = a; poly(g, TS.rim, [[0, 0], [14, -24], [36, -50], [62, -57], [55, -42], [66, -30], [52, -25], [58, -9], [42, -11], [42, 5], [26, -2], [12, 7]]); poly(g, TS.mid, [[4, -1], [17, -23], [37, -46], [54, -52], [46, -36], [28, -14], [12, 3]]); g.strokeStyle = TS.deep; g.lineWidth = 2; g.beginPath(); g.moveTo(8, -5); g.lineTo(60, -31); g.moveTo(8, -5); g.lineTo(53, -11); g.moveTo(8, -5); g.lineTo(37, 1); g.stroke(); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
function toshi(sid, big) {
  var B = big ? [0.34, 0.5, 0.66, 1.3] : [0.34, 0.48, 0.62, 1.05], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 2.2] : [1, 1, 1, 1.7], k: big ? 1.185 : 1.21, desc: big ? '등에 얼음 날개를 펴고, 얼음 용이 적 넷 사이를 세 번 누빈 뒤 큰 얼음꽃이 핀다. 모두 더해 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮춘다. 시원해져서 둘레 3칸 아군이 조금 회복한다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' : '얼음 용이 적 넷 사이를 세 번 누비고, 얼음이 한꺼번에 깨진다. 모두 더해 공격의 190%만큼 마법 피해. 얼려서 공격을 9초 동안 20% 낮춘다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
  reg(sid, 'hitsugaya', big, {
    cast: function (c) {
      con(c); c.dim(big ? 1.8 : 1.3).castPose(TS.rim).sfx('freeze'); var s = c.s0, Q = marks(c).sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }).slice(0, 5), P = [[c.o[0], c.o[1]], [c.o[0] - s * 0.6, c.o[1] - 1.9]], L;
      Q.forEach(function (q, i) { P.push([q[0], q[1] + (i % 2 ? 0.7 : -0.9)]); }); L = P[P.length - 1]; P.push([L[0] + s * 2, L[1] - 1.2], [L[0] + s * 0.6, L[1] - 3.4], [L[0] - s * 1.8, L[1] - 3.6]); if (big) c.fx('toshi_wing', { x: c.o[0], y: c.o[1], dur: 1.95 });
      c.at(0.14, function () { c.boom('fireRoar').fx('toshi_drag', { x: c.o[0], y: c.o[1], P: trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 4]; }), 8), go: B[n] - 0.24, s: s, sz: big ? 1.15 : 1, dur: B[n] }); });
    },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('freeze').shake(0.12); Q.forEach(function (q, j) { if (j % n === i || (i === n - 1 && j > i)) c.fx('toshi_ice', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], sz: 0.9, dur: B[n] - B[i] + 0.02 }); c.burst(q[0], q[1], [TS.core, TS.rim], 3, { spd: 60, up: 30, life: 0.35, size: 1.8 }); }); return; }
      c.boom('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(TS.core, big ? 0.1 : 0.07).light(M[0], M[1], 44, TS.rim, 0.75, 0.5); if (big) c.wash(TS.mid, 0.1, 0.8);
      if (big) c.fx('toshi_bloom', { x: M[0], y: M[1], r: 66, dur: 0.85 }); Q.slice(0, 5).forEach(function (q, j) { if (!big) c.fx('toshi_bloom', { x: q[0], y: q[1], r: 25 + (j % 2) * 7, dur: 0.6 }); bits(c, q[0], q[1], [TS.core, TS.rim, TS.mid], big ? 6 : 5, { spd: 120, up: 80, grav: 200, life: 0.7, size: 2.5 }); }); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 44 : 28, n: 9, c: TS.rim, dur: 2.4 });
    } });
}


var RM = { deep: '#8c1a0a', rim: '#ff6a18', mid: '#ffb42a', core: '#fff2b8', glove: '#f6f2e8', cuff: '#2a3a78' };
function flame(g, x, y, w, h, bend, a) {      // 끝이 휘는 불꽃 한 잎 (세 겹)
  [[1.22, RM.deep, 0.55], [1, RM.rim, 1], [0.68, RM.mid, 1], [0.38, RM.core, 1]].forEach(function (m) { var u = w * m[0], v = h * m[0]; g.globalAlpha = a * m[2]; g.fillStyle = m[1]; g.beginPath(); g.moveTo(x - u * 0.6, y); g.quadraticCurveTo(x - u * 1.5, y - v * 0.42, x - u * 0.2 + bend * 0.2, y - v * 0.62); g.quadraticCurveTo(x + bend * 0.2, y - v * 0.8, x + bend, y - v); g.quadraticCurveTo(x + bend * 0.4 + u * 0.9, y - v * 0.7, x + u * 0.7 + bend * 0.2, y - v * 0.46); g.quadraticCurveTo(x + u * 1.35, y - v * 0.2, x + u * 0.6, y); g.quadraticCurveTo(x, y + u * 0.45, x - u * 0.6, y); g.fill(); });
}
X.kind('roy_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 흰 장갑 낀 손: 엄지와 가운뎃손가락을 맞댔다가 튕긴다
  var el = f * p.dur, a = min(1, f * 10) * (f > 0.88 ? (1 - f) / 0.12 : 1), sn = 0, k, D = '#8c8494'; p.ts.forEach(function (t) { if (el > t && el < t + 0.2) sn = max(sn, 1 - (el - t) / 0.2); }); if (el > p.ts[p.ts.length - 1]) sn = max(sn, 0.5); g.save(); g.translate(x - p.s * 6, y - 46); g.scale(p.s * p.sz, p.sz); g.rotate(0.1 - sn * 0.12);
  function F(c, o) { function fin(x0, y0, x1, y1, w) { g.fillStyle = c; band(g, [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], function () { return w + o; }); g.fill(); disc(g, c, x1, y1, w + o); } poly(g, c, [[-11 - o, 20], [-12 - o, 2], [-8, -5 - o], [8 + o, -4 - o], [11 + o, 4], [9 + o, 20]]); fin(-9, 0, -13 - sn * 2, -17, 3); fin(-3.5, -3, -5, -23, 3.1); if (sn > 0.12) fin(3, 0, 9, 7, 3.1); else fin(3, -3, 13, -14, 3.1); fin(8, 0, 14 + sn * 2, -5 + sn * 9, 2.7); fin(-8, 9, sn > 0.12 ? 5 : 11, sn > 0.12 ? -20 : -12, 3.4); }
  g.globalAlpha = a; F(D, 1.4); F(RM.glove, 0); poly(g, RM.cuff, [[-14, 18], [12, 18], [15, 36], [-17, 36]]); poly(g, '#c8a040', [[-14.4, 20], [12.4, 20], [12.8, 23], [-14.8, 23]]);
  if (sn > 0.12) { k = sn; g.save(); g.translate(8, -21); g.rotate(el * 3); [0, 1].forEach(function (i) { g.rotate(PI / 4 * i); poly(g, i ? RM.core : RM.mid, [[-16 * k, 0], [-2.4, -2.4], [0, -16 * k], [2.4, -2.4], [16 * k, 0], [2.4, 2.4], [0, 16 * k], [-2.4, 2.4]]); }); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
X.kind('roy_fuse', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 공기를 타고 달리는 실 같은 불씨
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, h = min(1, f * 1.6), t = sg(f, 0.45, 1), P = [], i, q; for (i = 0; i <= 9; i++) { q = t + (h - t) * i / 9; P.push([x + (tx - x) * q + sin(q * 11 + p.sd) * 4 * (1 - q), y - 62 + (ty - y + 62) * q * q + sin(q * 15 + p.sd) * 3 * (1 - q)]); } g.globalAlpha = 1; g.fillStyle = RM.rim; band(g, P, function (u) { return 0.6 + u * 1.5; }); g.fill(); g.fillStyle = RM.core; band(g, P, function (u) { return 0.2 + u * 0.8; }); g.fill(); if (h < 1) { disc(g, RM.mid, P[9][0], P[9][1], 4.5); disc(g, W, P[9][0], P[9][1], 2.2); }
} });
X.kind('roy_fire', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 자리에서 터지는 불꽃 다발
  var o = out(f * 4), a = f > 0.5 ? (1 - f) * 2 : 1, k = V.calmN ? 0 : f * p.dur * 16, i, z; y += 6; g.globalAlpha = a * 0.3; disc(g, RM.rim, x, y - p.r * 0.35, p.r * 1.2 * o, p.r * 0.9 * o); for (i = 0; i < p.n; i++) { z = (i + 0.5) / p.n * 2 - 1; flame(g, x + z * p.r * 0.72 * o, y + Math.abs(z) * -3, p.r * 0.3, p.r * (1.7 - Math.abs(z) * 0.8) * o * (0.9 + 0.1 * sin(k + i * 2)), z * p.r * 0.7 + sin(k + i) * 3, a); } g.globalAlpha = 1;
} });
X.kind('roy_sea', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바깥으로 밀려나는 불의 물결
  var o = out(f * 1.7), r = p.r * (0.25 + 0.75 * o), a = f > 0.55 ? (1 - f) / 0.45 : 1, k = V.calmN ? 0 : f * p.dur * 14, n = p.lean ? 11 : 17, i, b, Q = []; y += 4; g.globalAlpha = a * 0.18; disc(g, RM.rim, x, y, r, r * 0.55); for (i = 0; i < n; i++) { b = i / n * PI * 2 + p.sd % 1; Q.push([b, sin(b)]); } Q.sort(function (u, v) { return u[1] - v[1]; }).forEach(function (q, i) { b = q[0]; var h = p.h * (0.75 + 0.35 * sin(k + b * 3)) * (0.5 + 0.5 * o); flame(g, x + cos(b) * r, y + sin(b) * r * 0.55, p.h * 0.26, h, cos(b) * h * 0.5, a * 0.95); }); g.globalAlpha = 1;
} });
function roy(sid, big) {
  var B = big ? [0.42, 0.56, 0.7, 0.84, 1.5] : [0.42, 0.6, 1.08], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2.8] : [1, 1, 2], k: big ? 1.13 : 1.09, desc: big ? '손가락을 튕길 때마다 불씨가 달려가 네 번 터지고, 마지막에 불바다가 밀려간다. 둘레 3칸 적에게 모두 더해 공격의 270%만큼 마법 피해와 화상 10초. 한 칸 밀어낸다. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' : '장갑 낀 손가락을 튕겨 불씨를 두 번 터뜨리고, 한 번 더 튕겨 둘레를 태운다. 둘레 3칸 적에게 모두 더해 공격의 200%만큼 마법 피해와 화상 8초. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' });
  reg(sid, 'mustang', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.3).castPose(RM.mid); c.fx('roy_hand', { x: c.o[0], y: c.o[1], s: c.s0, sz: big ? 0.92 : 0.82, ts: big ? [0.26, 0.4, 0.54, 0.68, 1.26] : [0.26, 0.44, 0.88], dur: B[n] + 0.4 }); B.forEach(function (t, i) { c.at(t - 0.16, function () { c.sfx('guard'); var Q = []; c.near(c.o[0], c.o[1], 3, function (x, y) { Q.push([x, y]); }, 6); Q.forEach(function (q, j) { if (i === n || Q.length < 3 || j % n === i % Q.length || j % 2 === i % 2) c.fx('roy_fuse', { x: c.o[0] + c.s0 * 0.4, y: c.o[1], x1: q[0], y1: q[1], dur: 0.24 }); }); }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), o = c.o; if (!last) { c.sfx('boom').shake(0.16).light(c.cx, c.cy, 34, RM.rim, 0.6, 0.25); Q.slice(0, 6).forEach(function (q, j) { if (Q.length < 3 || j % 2 === i % 2) c.fx('roy_fire', { x: q[0], y: q[1], r: 17, n: 3, dur: 0.42 }); c.burst(q[0], q[1], [RM.mid, RM.rim, '#4a3028'], 3, { spd: 80, up: 60, life: 0.4, size: 2 }); }); return; }
      c.boom('fireRoar').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(RM.mid, big ? 0.1 : 0.08).light(o[0], o[1], 44, RM.rim, 0.85, 0.7); if (big) c.wash(RM.rim, 0.1, 0.8); c.fx('roy_sea', { x: o[0], y: o[1], r: big ? 66 : 54, h: big ? 36 : 28, lean: c.lite, dur: big ? 0.85 : 0.75 }); if (big) c.at(0.16, function () { c.sfx('boom').fx('roy_sea', { x: o[0], y: o[1], r: 40, h: 50, lean: 1, dur: 0.6 }); }); Q.slice(0, 6).forEach(function (q) { bits(c, q[0], q[1], [RM.mid, RM.rim, '#3a2420'], big ? 4 : 3); }); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 36, n: 10, c: RM.rim, dur: 2.4 });
    } });
}


var UQ = { ink: '#08140e', deep: '#0f3a28', rim: '#2ee88a', core: '#d8ffe8' };
X.kind('ulq_wing', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 펼친 박쥐 날개
  var o = out(f * 6), a = f > 0.8 ? (1 - f) * 5 : 1, fl = V.calmN ? 0 : sin(f * p.dur * 6) * 0.08, s; g.save(); g.translate(x, y - 8); g.scale(p.sz, p.sz); for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s * o, 1); g.rotate((1 - o) * 0.7 - fl); g.globalAlpha = a; [[UQ.rim, 1.05], [UQ.ink, 1]].forEach(function (m) { g.save(); g.translate(20, -16); g.scale(m[1], m[1] * 1.02); g.translate(-20, 16); g.fillStyle = m[0]; g.beginPath(); g.moveTo(0, -2); g.lineTo(13, -34); g.lineTo(16, -44); g.lineTo(20, -36); g.quadraticCurveTo(46, -42, 68, -22); g.quadraticCurveTo(54, -20, 52, -4); g.quadraticCurveTo(42, -13, 35, 4); g.quadraticCurveTo(26, -7, 17, 9); g.quadraticCurveTo(12, 0, 0, 5); g.closePath(); g.fill(); g.restore(); }); g.strokeStyle = UQ.deep; g.lineWidth = 1.8; g.beginPath(); g.moveTo(17, -34); g.lineTo(51, -6); g.moveTo(17, -34); g.lineTo(35, 1); g.moveTo(17, -34); g.lineTo(17, 5); g.stroke(); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
X.kind('ulq_cero', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가운데가 검고 테가 초록인 빛
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, el = f * p.dur, L = (Math.hypot(tx - x, ty - y + 6) + 40) * out(el / 0.08), a = f > 0.68 ? (1 - f) / 0.32 : 1, k = kn(V, el, 22), w = p.w * (f > 0.68 ? a : 1), i, q; U.frame(g, x, y - 6, Math.atan2(ty - y + 6, tx - x), function () { [[1.9, UQ.rim, 0.25], [1.25, UQ.rim, 1], [1, UQ.core, 1], [0.8, UQ.ink, 1]].forEach(function (m, z) { var A = [], B = []; for (i = 0; i <= 8; i++) { q = i / 8; var h = w * m[0] * (0.5 + 0.5 * min(1, q * 4)) * (i === 8 ? 0.3 : 1) + (hs(i + k * 5, p.sd) - 0.5) * w * 0.34; A.push([L * q, -h]); B.unshift([L * q, h]); } g.globalAlpha = a * m[2]; poly(g, m[1], A.concat(B)); }); g.globalAlpha = a; for (i = 0; i < 3; i++) volt(g, zig(L * i * 0.26, 0, L * (i * 0.26 + 0.36), (i % 2 ? 1 : -1) * w * 1.9, 4, 4, p.sd + i, k), 1, UQ.core, UQ.rim, a); disc(g, UQ.rim, 0, 0, w * 0.9, w * 1.25); disc(g, UQ.ink, 0, 0, w * 0.6, w * 0.92); }); g.globalAlpha = 1;
} });
X.kind('ulq_lance', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 양끝이 갈라진 초록 번개 창
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, q = min(1, el / 0.12), a = f > 0.85 ? (1 - f) / 0.15 : 1, k = kn(V, el, 18), i; U.frame(g, x + (tx - x) * q, y - 10 + (ty - y + 10) * q, q < 1 ? Math.atan2(ty - y + 10, tx - x) : Math.atan2(ty - y + 40, tx - x), function () { if (q >= 1 && !V.calmN) g.rotate(sin(el * 80) * 0.03); [[2.1, UQ.rim, 0.28], [1.1, UQ.rim, 1], [0.55, UQ.core, 1]].forEach(function (m) { var v = 5 * m[0]; g.globalAlpha = a * m[2]; poly(g, m[1], [[16, 0], [2, -v * 1.7], [-6, -v * 0.6], [-24, -v], [-30, -v * 0.4], [-52, -v * 0.9], [-74, -v * 2.4], [-62, 0], [-78, v * 1.6], [-50, v * 0.7], [-32, v], [-26, v * 0.5], [-6, v], [2, v * 1.7]]); }); for (i = 0; i < 3; i++) volt(g, zig(-60 + i * 22, 0, -72 + i * 26, (i % 2 ? 1 : -1) * 24, 4, 4, p.sd + i, k), 1, UQ.core, UQ.rim, a); }); g.globalAlpha = 1;
} });
X.kind('ulq_void', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 검은 구가 오그라들었다가 초록 가시로 터진다
  var el = f * p.dur, su = sg(el, 0, p.go), o = out((el - p.go) / 0.22), a = f > 0.6 ? (1 - f) / 0.4 : 1, r = el < p.go ? p.r * 0.5 * (1 - su * 0.7) : p.r * o, i, b, A = [], n = 22; y -= 4; g.save(); g.translate(x, y); g.scale(1, 0.84); if (el >= p.go) { for (i = 0; i < n * 2; i++) { b = i * PI / n; A.push([cos(b) * r * (i % 2 ? 0.92 : 1.05 + hs(i, 3) * 0.95), sin(b) * r * (i % 2 ? 0.92 : 1.05 + hs(i, 3) * 0.95)]); } g.globalAlpha = a; g.save(); g.scale(1.1, 1.1); g.globalAlpha = a * 0.3; poly(g, UQ.rim, A); g.restore(); g.globalAlpha = a; poly(g, UQ.rim, A); } else { g.globalAlpha = 0.8; g.strokeStyle = UQ.rim; g.lineWidth = 2; ell(g, 0, 0, p.r * (1.3 - su), p.r * (1.3 - su)); g.stroke(); disc(g, UQ.rim, 0, 0, r * 1.15); } disc(g, UQ.core, 0, 0, r * 0.88); disc(g, UQ.ink, 0, 0, r * (0.8 - (el > p.go ? sg(el, p.go + 0.15, p.dur) * 0.3 : 0))); g.restore(); g.globalAlpha = 1;
} });
function ulq(sid, big) {
  reg(sid, 'ulquiorra', big, {
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1.1).castPose(UQ.rim).sfx('dark').fx('ulq_wing', { x: c.o[0], y: c.o[1], sz: big ? 1.1 : 0.9, dur: big ? 1.6 : 1.1 }); },
    beat: function (c) {
      var id = c.ids && c.ids[0], q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], a = c.a0, hx = c.o[0] + cos(a) * 0.8, hy = c.o[1] + sin(a) * 0.8, go = big ? 0.86 : 0.62;
      c.shake(0.2).stop(0.05).light(x, y, 34, UQ.rim, 0.7, 0.4); if (big) { c.boom('zap').fx('ulq_lance', { x: c.o[0], y: c.o[1] - 1, x1: x, y1: y, dur: go }); c.at(0.12, function () { c.sfx('quakeHit').shake(0.2).burst(x, y, [UQ.rim, UQ.core, UQ.ink], 10, { spd: 130, up: 30, life: 0.4, size: 2 }); c.fx('ulq_void', { x: x, y: y, r: 18, go: 0.001, dur: 0.35 }); }); } else { c.boom('thunder').fx('ulq_cero', { x: hx, y: hy, x1: x, y1: y, w: 10, dur: 0.46 }); c.spray(x, y, [UQ.rim, UQ.core, UQ.ink], 12, a, 0.5, { spd: 150, up: 14, life: 0.4, size: 2 }); }
      c.fx('uf_scar', { x: hx, y: hy + 0.35, a: a, len: Math.hypot(x - hx, y - hy) * 16 + (big ? 0 : 30), w: big ? 1.6 : 3, c: UQ.ink, c2: UQ.rim, grow: 0.1, dur: 2.4 });
      c.at(go - 0.24, function () { c.sfx('dark').fx('ulq_void', { x: x, y: y, r: big ? 41 : 28, go: 0.24, dur: big ? 0.88 : 0.7 }); }); c.at(go, function () { c.boom('thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(UQ.rim, big ? 0.09 : 0.06).light(x, y, 44, UQ.rim, 0.85, 0.5); if (big) c.wash(UQ.deep, 0.1, 0.8); c.fx('crack', { x: x, y: y + 0.3, r: big ? 46 : 28, n: big ? 12 : 8, c: UQ.rim, dur: 2.5 }); bits(c, x, y, [UQ.rim, UQ.core, UQ.ink], big ? 24 : 14); });
    } });
}


var RB = { ink: '#1c2a28', cloak: '#4a7a5c', steel: '#cfdbe2', rim: '#8fb0ba', core: '#ffffff' };
X.kind('riba_wire', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 줄: 끝의 갈고리가 박히고 팽팽해진다
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16, o = out(f * 5), a = f > 0.7 ? (1 - f) / 0.3 : 1, i, ex, ey, s; g.globalAlpha = a; for (i = -1; i <= 1; i += 2) { ex = x + (tx - x) * o; ey = y - 6 + (ty + i * 9 - y + 6) * o; s = (1 - o) * 12 * i; [[RB.ink, 2.2], [RB.steel, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.moveTo(x, y - 6 + i * 2); g.quadraticCurveTo((x + ex) / 2, (y + ey) / 2 + s, ex, ey); g.stroke(); }); poly(g, RB.steel, [[ex + 5 * p.s, ey], [ex - 3 * p.s, ey - 4], [ex - p.s, ey], [ex - 3 * p.s, ey + 4]]); } g.globalAlpha = 1;
} });
function wheel(g, r, n, a, lean) {      // 휜 칼날이 돌아가며 이어진 바퀴
  var i; g.globalAlpha = a * 0.16; disc(g, RB.rim, 0, 0, r * 1.08); for (i = 0; i < n; i++) { g.save(); g.rotate(i * PI * 2 / n); [[RB.ink, 1.08, 1], [RB.rim, 1, 1], [RB.core, 0.93, 1]].forEach(function (m, z) { if (lean && z === 1) return; g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); g.moveTo(r * 0.2, 0); g.quadraticCurveTo(r * 0.75, -r * 0.62 * m[1], r * m[1], r * 0.34); g.quadraticCurveTo(r * (z === 2 ? 0.76 : 0.6), -r * 0.24, r * 0.2, 0); g.fill(); }); g.restore(); } g.globalAlpha = a; disc(g, RB.ink, 0, 0, r * 0.27); g.fillStyle = RB.cloak; for (i = 0; i < 3; i++) { g.save(); g.rotate(i * 2.1); pts(g, [[0, -r * 0.1], [r * 0.36, -r * 0.2], [r * 0.24, r * 0.06], [0, r * 0.12]]); g.fill(); g.restore(); }
}
X.kind('riba_wheel', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이들 사이를 굴러가는 칼 바퀴와 그 뒤의 은빛 길
  var P = p.P, N = P.length - 1, el = f * p.dur, h = N * min(1, el / p.go), a = f > 0.85 ? (1 - f) / 0.15 : 1, i = min(N - 1, Math.floor(h)), z = h - i, bx = P[i][0] + (P[i + 1][0] - P[i][0]) * z, by = P[i][1] + (P[i + 1][1] - P[i][1]) * z, t = Math.floor(max(0, h - N * 0.45)), T = P.slice(t, i + 1).concat([[bx, by]]); if (T.length > 1) { g.fillStyle = RB.ink; g.globalAlpha = a * 0.7; band(g, T, function (u) { return 7 * u; }); g.fill(); g.fillStyle = RB.steel; g.globalAlpha = a; band(g, T, function (u) { return 3.4 * u; }); g.fill(); } g.save(); g.translate(bx, by); g.scale(1, 0.86); g.rotate(V.calmN ? 0.5 : p.s * el * 27); if (p.s < 0) g.scale(1, -1); wheel(g, p.r, p.lean ? 4 : 5, a, p.lean); g.restore(); g.globalAlpha = 1;
} });
X.kind('riba_gyre', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한자리에서 크게 도는 나선. 끝에 활짝 벌어지며 흩어진다
  var el = f * p.dur, o = out(f * 5), x1 = sg(f, 0.55, 1), a = 1 - x1, r = p.r * o * (1 + x1 * 0.35), k = V.calmN ? 0.4 : p.s * (el * 19 - x1 * 2), i, j, n = p.lean ? 3 : 4, P, b; g.save(); g.translate(x, y - 2); g.scale(p.s, 0.72); g.rotate(k * p.s); for (i = 0; i < n; i++) { P = []; for (j = 0; j <= 9; j++) { b = i * PI * 2 / n + j * 0.27; P.push([cos(b) * r * (0.16 + 0.84 * j / 9), sin(b) * r * (0.16 + 0.84 * j / 9)]); } [[RB.ink, 0.15, 0.95], [RB.rim, 0.105, 1], [RB.core, 0.055, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; band(g, P, function (u) { return r * m[1] * sin(PI * min(1, 0.06 + u * 0.94)) * (1 - x1 * 0.6); }); g.fill(); }); } g.restore(); g.globalAlpha = 1;
} });
X.kind('riba_clean', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 다 쓸고 간 자리의 맑은 반짝임
  var a = sin(PI * f), i, X1, Y1, r; for (i = 0; i < 5; i++) { X1 = x + (hs(i, p.sd) - 0.5) * 90; Y1 = y + (hs(i, p.sd + 3) - 0.5) * 50 - f * 5; r = (4 + hs(i, 7) * 5) * a; g.globalAlpha = a; poly(g, RB.core, [[X1 - r, Y1], [X1 - r * 0.2, Y1 - r * 0.2], [X1, Y1 - r * 1.5], [X1 + r * 0.2, Y1 - r * 0.2], [X1 + r, Y1], [X1 + r * 0.2, Y1 + r * 0.2], [X1, Y1 + r * 1.5], [X1 - r * 0.2, Y1 + r * 0.2]]); } g.globalAlpha = 1;
} });
function route(c, Q, lift) { var s = c.s0, R = [[c.o[0], c.o[1]]], P; Q.sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }).slice(0, 5).forEach(function (q, i) { R.push([q[0] - s * 0.3, q[1] + (i % 2 ? -lift : lift)]); }); P = R[R.length - 1]; R.push([P[0] + s * 1.4, P[1] - 1.4]); return trail(R.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 2]; }), 7); }
function riba(sid, big) {
  var B = big ? [0.28, 0.39, 0.5, 0.61, 1.12] : [0.3, 0.44, 0.58, 0.98], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2] : [1, 1, 1, 1.7], k: big ? 1.366 : 1.345, desc: big ? '줄을 타고 바퀴처럼 돌며 적 넷을 다섯 번 벤다. 모두 더해 240%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 게이지를 30 깎는다. 나는 깨끗한 자리로 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' : '줄을 타고 바퀴처럼 돌며 적 넷을 네 번 벤다. 모두 더해 190%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 나는 깨끗한 자리로 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' });
  reg(sid, 'ribawi', big, {
    cast: function (c) { con(c); var s = c.s0, Q = marks(c), M = mid(Q, c); c.dim(big ? 1.5 : 1.2).castPose(RB.steel).sfx('swoosh'); c.fx('riba_wire', { x: c.o[0], y: c.o[1], x1: M[0] + s * 3.4, y1: M[1] - 3, s: s, dur: 0.5 }); c.at(0.16, function () { c.sfx('whirl').ghost(-s * 1.2, 0.6, RB.steel, 0.35, 0.5).fx('riba_wheel', { x: c.o[0], y: c.o[1], P: route(c, Q, 0.5), go: B[n - 1] - 0.1, s: s, r: big ? 27 : 23, lean: c.lite, dur: B[n - 1] + 0.06 }); }); if (big) c.at(0.3, function () { c.fx('riba_wheel', { x: c.o[0], y: c.o[1], P: route(c, Q, -0.8), go: B[n - 1] - 0.2, s: -s, r: 21, lean: 1, dur: B[n - 1] - 0.04 }); }); c.at(B[n] - 0.26, function () { c.sfx('whirl').fx('riba_gyre', { x: M[0], y: M[1], r: big ? 66 : 44, s: s, lean: c.lite, dur: big ? 0.92 : 0.7 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); Q.slice(0, 5).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: i * 1.15 + j * 0.8, len: last ? 46 : 30, w: last ? 3 : 2, core: RB.core, c: RB.rim, dur: last ? 0.34 : 0.2 }); c.burst(q[0], q[1], [RB.core, RB.steel], last ? 5 : 2, { spd: 100, up: 20, life: 0.3, size: 1.8 }); }); if (!last) { c.sfx('slash').shake(0.1); return; }
      c.boom('slash').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(RB.core, big ? 0.09 : 0.07).light(M[0], M[1], 44, RB.steel, 0.7, 0.4); c.fx('uf_scar', { x: M[0] - 2.4, y: M[1] + 0.9, a: -0.35, len: big ? 96 : 76, w: big ? 2.6 : 2, c: RB.ink, c2: RB.steel, grow: 0.12, dur: 2.2 }); if (big) { c.wash(RB.steel, 0.08, 0.5); c.fx('uf_scar', { x: M[0] - 2.4, y: M[1] - 0.9, a: 0.35, len: 96, w: 2.6, c: RB.ink, c2: RB.steel, grow: 0.12, dur: 2.2 }); } c.at(0.5, function () { c.sfx('guard').fx('riba_clean', { x: M[0], y: M[1], dur: 0.6 }); });
    } });
}


var MK = { ink: '#1a1c26', body: '#343a4c', steel: '#dfe8f0', shade: '#8a9aac', red: '#d42436', deep: '#7c0f20', core: '#ffffff' };
function cutter(g, a) {      // 마디가 진 긴 칼 한 자루. 끝이 (0, 0), 자루가 위
  g.globalAlpha = a; poly(g, MK.ink, [[0, 3], [-5.4, -9], [-5.4, -66], [5.4, -66], [5.4, -4]]); poly(g, MK.steel, [[0, 0], [-4, -9], [-4, -65], [4, -65], [4, -4]]); poly(g, MK.core, [[-4, -9], [-4, -65], [-1.6, -65], [-1.6, -5]]); g.strokeStyle = MK.shade; g.lineWidth = 1; g.beginPath(); for (var i = 1; i < 6; i++) { g.moveTo(-4, -6 - i * 10); g.lineTo(4, -11 - i * 10); } g.stroke(); g.fillStyle = MK.ink; g.fillRect(-7, -70, 14, 5); g.fillRect(-2.6, -86, 5.2, 17); g.fillStyle = MK.shade; g.fillRect(-1.4, -83, 2.8, 11);
}
X.kind('mika_pair', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 나란한 쌍칼이 곧장 떨어져 꽂힌다
  var el = f * p.dur, q = min(1, el / 0.09), a = f > 0.7 ? (1 - f) / 0.3 : 1, h = (1 - q) * 120, i, w = p.follow ? U.follow(V, p) : [x, y]; x = w[0]; y = w[1] + 6; for (i = -1; i <= 1; i += 2) { g.save(); g.translate(x + i * p.gap, y - h); if (el < 0.24) { g.globalAlpha = 0.55 * (1 - el / 0.24); poly(g, MK.core, [[0, 0], [-3 * p.sz, -60 * p.sz], [0, -190], [3 * p.sz, -60 * p.sz]]); } g.scale(p.sz * i, p.sz); if (q >= 1 && !V.calmN) g.rotate(sin(el * 90) * 0.04 * max(0, 1 - (el - 0.09) * 6)); cutter(g, a); g.restore(); } g.globalAlpha = 1;
} });
X.kind('mika_scarf', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길게 흐르는 붉은 목도리
  var P = p.P, N = P.length - 1, el = f * p.dur, h = N * X.ease(min(1, el / p.go)), t = N * sg(f, 0.5, 1), a = f > 0.8 ? (1 - f) * 5 : 1, B = [], j, u, i, z; if (h - t < 0.5) return; for (j = 0; j <= 16; j++) { u = t + (h - t) * j / 16; i = min(N - 1, Math.floor(u)); z = u - i; B.push([P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z + (V.calmN ? 0 : sin(u * 0.8 - el * 12) * 3)]); } g.globalAlpha = a; g.fillStyle = MK.deep; band(g, B.map(function (q) { return [q[0], q[1] + 2.4]; }), function (q) { return p.w * (0.55 + 0.45 * sin(q * 9)); }); g.fill(); g.fillStyle = MK.red; band(g, B, function (q) { return p.w * (0.55 + 0.45 * sin(q * 9 + 0.7)); }); g.fill(); g.globalAlpha = 1;
} });
X.kind('mika_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 거꾸로 내리꽂히는 사람: 두 칼은 곧게 아래로, 목도리는 위로
  var el = f * p.dur, q = sg(el, 0, p.go), a = f > 0.72 ? (1 - f) / 0.28 : 1, k = kn(V, el, 16), h, i; q *= q; h = (1 - q) * 170; g.save(); g.translate(x, y + 7 - h); g.scale(p.sz, p.sz); g.globalAlpha = a * 0.3 * (1 - sg(el, p.go, p.go + 0.2)); poly(g, MK.steel, [[-24, -30], [0, 6], [24, -30], [30, -210], [-30, -210]]);
  g.globalAlpha = a; [[MK.deep, 0], [MK.red, 1]].forEach(function (m) { for (i = -1; i <= 1; i += 2) poly(g, m[0], [[-2 * i, -66 + m[1]], [i * (12 + hs(k, 2) * 5) - m[1], -92], [i * (5 + hs(k + 1, 4) * 6), -116], [i * (16 + hs(k + 2, 6) * 6), -146 + m[1] * 5], [i * 8, -138], [i * -3, -112], [i * 2, -90]]); });
  for (i = -1; i <= 1; i += 2) { g.save(); g.translate(i * 11, 0); g.scale(i * 0.72, 0.72); cutter(g, a); g.restore(); poly(g, MK.ink, [[i * 9, -52], [i * 14, -52], [i * 11, -74], [i * 3, -84], [i * 1, -76]]); }
  poly(g, MK.ink, [[-8, -70], [8, -70], [10, -84], [7, -98], [14, -112], [10, -128], [4, -126], [5, -112], [0, -100], [-3, -113], [-10, -124], [-14, -120], [-8, -108], [-8, -98], [-10, -84]]); poly(g, MK.body, [[-6, -72], [6, -72], [7, -84], [4, -96], [-5, -96], [-7, -84]]); disc(g, '#f0d0b8', 0, -62, 5.6, 6.4); poly(g, MK.ink, [[-7, -60], [-8, -70], [0, -73], [8, -70], [7, -60], [4, -66], [-4, -66]]); poly(g, MK.red, [[-8, -67], [8, -67], [9, -73], [-9, -73]]); g.restore(); g.globalAlpha = 1;
} });
function mika(sid, big) {
  var B = big ? [0.28, 0.4, 0.52, 0.64, 1.14] : [0.3, 0.46, 0.62, 1.02], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2] : [1, 1, 1, 1.7], k: big ? 1.41 : 1.4, desc: big ? '적 넷의 머리 위에서 쌍칼을 곧게 내리꽂는다. 다섯 번에 모두 더해 220%. 마지막에 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '적 넷의 머리 위에서 쌍칼을 곧게 내리꽂는다. 네 번에 모두 더해 170%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'mikasa', big, {
    cast: function (c) { con(c); var s = c.s0, Q = marks(c), M = mid(Q, c), o = c.o, P = trail([[o[0] - s * 1.6, o[1] + 0.2], [o[0], o[1] - 0.6], [(o[0] + M[0]) / 2, o[1] - 2.8], [M[0], M[1] - 4], [M[0] + s * 2.6, M[1] - 3], [M[0] + s * 4, M[1] - 4.4]].map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 6); c.dim(big ? 1.6 : 1.3).castPose(MK.red).sfx('swoosh'); c.fx('mika_scarf', { x: o[0], y: o[1], P: P, go: 0.4, w: big ? 6 : 4.4, dur: B[n] - 0.1 }); c.at(B[n] - 0.24, function () { c.sfx('fallWhistle').fx('mika_dive', { x: M[0], y: M[1], sz: big ? 1.3 : 0.92, go: 0.24, dur: big ? 0.9 : 0.72 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('slash').shake(0.14); Q.slice(0, 5).forEach(function (q, j) { if (j % (n < 4 || big ? 2 : 3) === i % 2 || Q.length < 3) c.fx('mika_pair', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], follow: 1, gap: 6, sz: big ? 0.68 : 0.6, dur: 0.36 }); c.burst(q[0], q[1] + 0.2, [MK.steel, MK.red], 2, { spd: 70, up: 50, life: 0.35, size: 1.8 }); }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(MK.core, big ? 0.09 : 0.07).light(M[0], M[1], 44, MK.red, 0.6, 0.4); if (big) c.wash(MK.red, 0.08, 0.6); Q.slice(0, 5).forEach(function (q, j) { if (big) c.fx('mika_pair', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], follow: 1, gap: 7, sz: 0.62, d: 0.03 * j, dur: 0.6 }); c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -6, a: PI / 2, len: big ? 60 : 46, w: 2.8, core: MK.core, c: MK.red, dur: 0.3 }); bits(c, q[0], q[1], [MK.steel, MK.red, '#4a4038'], 4); }); c.fx('crack', { x: M[0], y: M[1] + 0.4, r: big ? 42 : 28, n: 9, c: MK.red, dur: 2.2 });
    } });
}


var TT = { deep: '#0e5a3c', rim: '#3cf09a', pale: '#c8ffe0', rock: '#5c5048', lit: '#a08c78', dark: '#352c2a', grass: '#6a9a4a' };
function stone(g, r, sd, a, glow) {      // 뜯겨 나온 바위: 위는 풀, 아래는 뾰족한 뿌리흙
  var A = [], i, b, d; for (i = 0; i < 9; i++) { b = i / 9 * PI * 2; d = r * (0.8 + hs(i, sd) * 0.4) * (sin(b) > 0.4 ? 1.25 : 1); A.push([cos(b) * d, sin(b) * d * 0.85]); } if (glow) { g.globalAlpha = a * 0.9; poly(g, TT.rim, A.map(function (q) { return [q[0] * 1.16, q[1] * 1.16]; })); } g.globalAlpha = a; poly(g, TT.rock, A); poly(g, TT.lit, [A[4], A[5], A[6], [-r * 0.1, -r * 0.2], [-r * 0.4, r * 0.2]]); poly(g, TT.dark, [A[0], A[1], A[2], A[3], [r * 0.1, r * 0.3]]); poly(g, TT.grass, [A[5], A[6], A[7], A[8], [r * 0.4, -r * 0.42], [-r * 0.3, -r * 0.46]]);
}
X.kind('tats_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠올라 맴돌다가 표적으로 날아가 부딪힌다
  var el = f * p.dur, up = out(el / 0.3), q = sg(el, p.go - 0.14, p.go), b = p.b0 + (V.calmN ? 0 : el * p.w), cx = p.cx * 16 + 8, cy = p.cy * 16, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, ox = cx + cos(b) * p.r * up, oy = cy + 10 + sin(b) * p.r * 0.45 * up - 34 * up; q *= q; if (el > p.go) return; g.save(); g.translate(ox + (tx - ox) * q, oy + (ty - oy) * q); g.rotate(V.calmN ? 0 : sin(el * 5 + p.sd) * 0.3 + q * 2); stone(g, p.sz * (0.4 + 0.6 * up), p.sd, 1, 1); g.restore(); g.globalAlpha = 1;
} });
X.kind('tats_twist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이를 들어 올려 비트는 초록 띠 두 가닥
  var q = U.follow(V, p), el = f * p.dur, a = 0.78 * (f > 0.8 ? (1 - f) * 5 : min(1, f * 8)), k = V.calmN ? 0.6 : el * 13, s, i, P, F, u, r = 11 + 2 * sin(el * 20), nip; x = q[0]; y = q[1] + 6; for (s = 0; s < 2; s++) { P = []; for (i = 0; i <= 12; i++) { u = i / 12; nip = 1 - 0.55 * sin(PI * u); P.push([x + sin(u * 7 + k + s * PI) * r * nip * 1.3, y - u * 42 + cos(u * 7 + k + s * PI) * 3]); } [[TT.deep, 3, 0.8], [TT.rim, 1.9, 1], [TT.pale, 0.7, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; band(g, P, function (v) { return m[1] * (0.25 + 0.75 * sin(PI * v)); }); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('tats_cliff', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 양쪽에서 솟은 벼랑이 맞부딪친다
  var el = f * p.dur, up = X.ease(sg(el, 0, 0.32)), q = sg(el, p.go - 0.16, p.go), dn = sg(el, p.go + 0.18, p.dur), s, h = p.h * up, w = 46, d; q *= q; d = 66 * (1 - q) + (q >= 1 && !V.calmN ? sin(el * 80) * 1.4 * (1 - dn) : 0) + out(dn) * 26; y += 10; for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * d, y + dn * h * 0.3); g.scale(s, 1); if (dn) g.rotate(dn * 0.35); var A = [[0, 0], [3, -h * 0.2], [-2, -h * 0.38], [4, -h * 0.55], [0, -h * 0.72], [6, -h * 0.9], [16, -h * 1.02], [28, -h * 0.94], [38, -h * 0.98], [w, -h * 0.6], [w + 6, -h * 0.3], [w + 12, 0]]; g.globalAlpha = (1 - dn) * 0.85; poly(g, TT.rim, [[-3, 2]].concat(A.slice(1).map(function (v) { return [v[0] + (v[0] < 10 ? -3 : 3), v[1] - 3]; }))); g.globalAlpha = 1 - dn; poly(g, TT.rock, A); poly(g, TT.lit, [[0, 0], [3, -h * 0.2], [-2, -h * 0.38], [4, -h * 0.55], [0, -h * 0.72], [6, -h * 0.9], [14, -h * 0.7], [11, -h * 0.45], [16, -h * 0.24], [12, 0]]); poly(g, TT.dark, [[w + 12, 0], [w + 6, -h * 0.3], [w, -h * 0.6], [30, -h * 0.5], [36, -h * 0.2], [28, 0]]); poly(g, TT.grass, [[6, -h * 0.9], [16, -h * 1.02], [28, -h * 0.94], [38, -h * 0.98], [w - 3, -h * 0.76], [30, -h * 0.85], [18, -h * 0.9]]); g.restore(); } g.globalAlpha = 1;
} });
function tats(sid, big) {
  var B = big ? [0.34, 0.46, 0.58, 0.7, 1.22] : [0.36, 0.52, 0.68, 1.06], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2] : [1, 1, 1, 1.7], k: big ? 1.275 : 1.263, desc: big ? '적 넷을 네 번 비튼 뒤, 땅에서 벼랑 둘을 세워 손뼉 치듯 부딪친다. 모두 더해 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮춘다. 귀찮다면서 둘레 3칸 아군을 염력으로 받쳐 조금 회복한다. 약점: 두 칸 안에 동료가 없으면 세고 둘 이상이면 약하다.' : '손가락 하나로 적 넷을 세 번 비틀고, 띄워 둔 바위를 던진다. 모두 더해 공격의 190%만큼 마법 피해. 놀란 적의 공격을 9초 동안 20% 낮춘다. 약점: 두 칸 안에 동료가 없으면 세고 둘 이상이면 약하다.' });
  reg(sid, 'tatsumaki', big, {
    cast: function (c) { con(c); var Q = marks(c), M = mid(Q, c), m = c.lite ? 4 : big ? 7 : 6, i, q; c.dim(big ? 1.7 : 1.3).castPose(TT.rim).sfx('quakeHit'); for (i = 0; i < m; i++) { q = Q[i % Q.length]; c.fx('tats_rock', { x: M[0], y: M[1], cx: M[0], cy: M[1], x1: q[0], y1: q[1], b0: i * PI * 2 / m, w: 2.6 * c.s0, r: big ? 62 : 48, sz: 7.5 + (i % 3) * 2.6, go: big ? B[3] + (i % 2) * 0.06 : B[n], dur: B[n] + 0.02 }); } if (big) c.at(0.66, function () { c.sfx('quakeHit').fx('tats_cliff', { x: M[0], y: M[1], h: 92, go: B[n] - 0.66, dur: B[n] - 0.66 + 0.66 }); }); Q.slice(0, 5).forEach(function (q) { c.at(0.16, function () { c.fx('tats_twist', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: B[n] - 0.14 }); }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('qi').shake(0.12).light(M[0], M[1], 36, TT.rim, 0.5, 0.2); Q.forEach(function (q) { c.burst(q[0], q[1] - 0.4, [TT.rim, TT.pale, TT.lit], 3, { spd: 80, up: 30, life: 0.35, size: 2 }); }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(TT.pale, big ? 0.09 : 0.06).light(M[0], M[1], 44, TT.rim, 0.7, 0.4); if (big) c.wash(TT.deep, 0.09, 0.7); Q.slice(0, 5).forEach(function (q) { bits(c, q[0], q[1], [TT.rock, TT.lit, TT.rim], big ? 5 : 6, { spd: 130, up: 80, grav: 200, life: 0.65, size: 3 }); if (!big) c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: 0.4, len: 34, w: 4, core: TT.pale, c: TT.rim, dur: 0.24 }); }); c.fx('crack', { x: M[0], y: M[1] + 0.4, r: big ? 48 : 34, n: big ? 12 : 9, c: TT.rim, dur: 2.5 });
    } });
}


var DJ = { ink: '#201418', body: '#e8541c', lit: '#ff9a3c', bar: '#b8c0cc', groove: '#6a7080', tooth: '#f6f4ec', red: '#c81428', spark: '#ffd860' };
function saw(g, L, w, k, a) {      // 앞이 +x 인 톱날판. 이가 테두리를 따라 돈다
  var n = Math.floor(L / 9), i, x, o = k % 1 * 9; function plate(m) { g.beginPath(); g.moveTo(0, -w * m); g.lineTo(L - w, -w * m); g.quadraticCurveTo(L + w * 0.7 * m, -w * m, L + w * 0.7 * m, 0); g.quadraticCurveTo(L + w * 0.7 * m, w * m, L - w, w * m); g.lineTo(0, w * m); g.closePath(); g.fill(); } g.globalAlpha = a; g.fillStyle = DJ.ink; g.beginPath(); for (i = 0; i < n; i++) { x = i * 9 + o; g.moveTo(x - 5, -w); g.lineTo(x + 5, -w - 9.5); g.lineTo(x + 6, -w); x = L - x; g.moveTo(x + 5, w); g.lineTo(x - 5, w + 9.5); g.lineTo(x - 6, w); } g.fill(); plate(1.18); g.fillStyle = DJ.tooth; g.beginPath(); for (i = 0; i < n; i++) { x = i * 9 + o; g.moveTo(x - 3, -w); g.lineTo(x + 4, -w - 7); g.lineTo(x + 4.6, -w); x = L - x; g.moveTo(x + 3, w); g.lineTo(x - 4, w + 7); g.lineTo(x - 4.6, w); } g.fill(); g.fillStyle = DJ.bar; plate(0.94); g.fillStyle = DJ.groove; g.fillRect(4, -w * 0.18, L - w * 1.3, w * 0.36); g.globalAlpha = a * 0.7; g.fillStyle = W; g.fillRect(4, -w * 0.78, L - w * 1.4, w * 0.2);
}
X.kind('denji_saw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 밀고 들어가 갈다가 위로 쳐올리는 큰 전기톱
  var el = f * p.dur, go = out(el / 0.14), sw = X.ease(sg(el, p.go - 0.08, p.go + 0.1)), a = f > 0.82 ? (1 - f) / 0.18 : 1, k = V.calmN ? 0 : el * 26, j = V.calmN ? 0 : sin(el * 95) * 1.2 * (1 - sw), s = cos(p.a) < -0.01 ? -1 : 1, i; U.frame(g, x, y - 6, p.a, function () { g.scale(1, s); if (sw > 0) { g.globalAlpha = a * 0.75; g.fillStyle = DJ.red; g.beginPath(); g.arc(0, 0, p.len * 1.08, -1.25 * sw, 0.12); g.arc(0, 0, p.len * 0.62, 0.12, -1.25 * sw, true); g.fill(); } g.rotate(-1.25 * sw); g.translate(p.len * (go - 1) * 0.7, j); saw(g, p.len, p.w, k, a); [[DJ.ink, 2], [DJ.body, 0]].forEach(function (m) { poly(g, m[0], [[-30 - m[1], -p.w * 1.1 - m[1]], [2, -p.w * 1.5 - m[1]], [13 + m[1], -p.w * 0.9], [13 + m[1], p.w * 1.2 + m[1]], [-26, p.w * 1.6 + m[1]], [-32 - m[1], p.w * 0.6]]); }); poly(g, DJ.lit, [[-27, -p.w * 0.9], [1, -p.w * 1.3], [10, -p.w * 0.8], [-25, -p.w * 0.4]]); g.strokeStyle = DJ.ink; g.lineWidth = 3.4; g.beginPath(); g.moveTo(-24, -p.w * 1.1); g.quadraticCurveTo(-13, -p.w * 2.9, 3, -p.w * 1.5); g.stroke(); g.fillStyle = DJ.ink; for (i = 0; i < 3; i++) g.fillRect(-20 + i * 6, 0, 3, p.w * 0.9); }); g.globalAlpha = 1;
} });
X.kind('denji_head', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 이마에서 톱날이 튀어나온 괴물의 머리가 밀고 지나간다
  var el = f * p.dur, q = X.ease(sg(el, 0, p.go)), a = min(1, f * 12) * (f > 0.78 ? (1 - f) / 0.22 : 1), k = V.calmN ? 0 : el * 26, j = V.calmN ? 0 : sin(el * 90) * 1.3, jaw = 0.1 + 0.3 * Math.abs(sin(el * 9)), s = cos(p.a) < -0.01 ? -1 : 1, i; U.frame(g, x, y - 8, p.a, function () { g.scale(1, s); g.translate(p.len * 0.62 * q, j); g.scale(p.sz, p.sz); g.save(); g.translate(8, -15); g.rotate(-0.06); saw(g, 62, 7, k, a); g.restore();
  g.save(); g.translate(-12, 4); g.rotate(jaw); poly(g, DJ.ink, [[-12, -4], [38, -1], [42, 6], [30, 16], [2, 20], [-16, 10]]); poly(g, DJ.body, [[-8, 0], [34, 4], [28, 13], [3, 16], [-12, 8]]); g.fillStyle = DJ.tooth; g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(6 + i * 6, 2); g.lineTo(9 + i * 6, -6); g.lineTo(12 + i * 6, 2); } g.fill(); g.restore();
  poly(g, DJ.ink, [[-34, 8], [-44, -6], [-34, -9], [-42, -24], [-28, -22], [-26, -36], [-10, -31], [10, -31], [28, -20], [36, -6], [34, 3], [-14, 5]]); poly(g, DJ.body, [[-30, 3], [-34, -6], [-28, -16], [-20, -27], [-8, -27], [9, -27], [25, -17], [32, -6], [30, 0], [-14, 2]]); poly(g, DJ.lit, [[-20, -25], [8, -25], [23, -16], [4, -19], [-22, -17]]); poly(g, DJ.ink, [[6, -14], [24, -10], [20, -5], [8, -7]]); poly(g, DJ.spark, [[10, -12], [21, -9.4], [18, -7], [11, -8.6]]); g.fillStyle = DJ.tooth; g.beginPath(); for (i = 0; i < 7; i++) { g.moveTo(-8 + i * 6, 0); g.lineTo(-5 + i * 6, 8); g.lineTo(-2 + i * 6, 0); } g.fill(); }); g.globalAlpha = 1;
} });
X.kind('denji_cross', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 팔의 톱이 가위처럼 엇갈린다
  var el = f * p.dur, q = X.ease(sg(el, 0, p.go)), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = V.calmN ? 0 : el * 26, i; for (i = -1; i <= 1; i += 2) U.frame(g, x, y - 4, i * (1.3 - 0.62 * q) + (p.s < 0 ? PI : 0), function () { var b = 78 * (1 - q); if (q > 0.5) { g.globalAlpha = a * 0.6; g.fillStyle = DJ.red; U.lens(g, -70, 78, 12 * a); g.fill(); } g.translate(-56 - b, 0); saw(g, 104, 8, k + i * 0.3 + 1, a); poly(g, DJ.ink, [[-24, -13], [8, -13], [12, 13], [-24, 13]]); poly(g, DJ.body, [[-21, -10], [6, -10], [9, 10], [-21, 10]]); }); g.globalAlpha = 1;
} });
function denji(sid, big) {
  reg(sid, 'denji', big, {
    cast: function (c) { con(c); c.dim(big ? 1.5 : 1).castPose(DJ.lit).sfx('charge'); },
    beat: function (c) {
      var a = c.a0, L = 1, o = c.o, s = c.s0, go = big ? 0.88 : 0.62, i, ex, ey; (c.tiles || []).forEach(function (t) { L = max(L, (t[0] - o[0]) * cos(a) + (t[1] - o[1]) * sin(a)); }); ex = o[0] + cos(a) * L; ey = o[1] + sin(a) * L; c.boom('fireRoar').shake(0.22).stop(0.05).light(c.cx, c.cy, 38, DJ.spark, 0.7, 0.5).streak(big ? 10 : 6, a, DJ.lit, 0.35, 0.22);
      if (big) c.fx('denji_head', { x: o[0], y: o[1], a: a, len: L * 16, sz: 0.92, go: 0.5, dur: 0.78 }); else c.fx('denji_saw', { x: o[0] + cos(a) * 0.8, y: o[1] + sin(a) * 0.8, a: a, len: L * 16 - 4, w: 9, go: go, dur: 1.05 });
      c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16 + 10, w: big ? 3 : 2.4, c: DJ.red, c2: DJ.spark, grow: big ? 0.45 : 0.14, dur: 2.5 });
      for (i = 0; i < 5; i++) (function (i) { c.at(0.06 + i * 0.09, function () { var q = (i + 0.7) / 5; if (i % 2 === 0) c.sfx('zap').shake(0.12); c.spray(o[0] + cos(a) * L * q, o[1] + sin(a) * L * q, [DJ.spark, DJ.lit, DJ.red], big ? 6 : 5, a + PI, 0.9, { spd: 150, up: 50, grav: 170, life: 0.45, size: 1.9 }); }); })(i);
      if (big) c.at(go - 0.22, function () { c.sfx('charge').fx('denji_cross', { x: o[0] + cos(a) * L * 0.62, y: o[1] + sin(a) * L * 0.62, s: s, go: 0.22, dur: 0.78 }); });
      c.at(go, function () { var x = big ? o[0] + cos(a) * L * 0.62 : ex, y = big ? o[1] + sin(a) * L * 0.62 : ey; c.boom('slash').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(DJ.spark, big ? 0.09 : 0.06).light(x, y, 44, DJ.red, 0.75, 0.4); if (big) c.wash(DJ.red, 0.09, 0.6); bits(c, x, y, [DJ.red, DJ.spark, DJ.lit], big ? 24 : 14); c.hits(function (hx, hy, j) { c.fx('uf_slit', { x: hx, y: hy, tid: c.ids[j], lx: hx, ly: hy, jx: 0, jy: -3, a: -0.9 * s, len: big ? 48 : 38, w: 3, core: DJ.tooth, c: DJ.red, dur: 0.3 }); }, 5); if (big) c.fx('crack', { x: x, y: y + 0.3, r: 38, n: 9, c: DJ.red, dur: 2.3 }); });
    } });
}

frieza('w_frieza', false); frieza('w_frieza_x', true); toshi('w_hitsugaya', false); toshi('w_hitsugaya_x', true); roy('w_mustang', false); roy('w_mustang_x', true);
ulq('w_ulquiorra', false); ulq('w_ulquiorra_x', true);
riba('w_ribawi', false); riba('w_ribawi_x', true); mika('w_mikasa', false); mika('w_mikasa_x', true);
tats('w_tatsumaki', false); tats('w_tatsumaki_x', true); denji('w_denji', false); denji('w_denji_x', true);
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;

function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}

function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }

function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }

function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
U.mi = { sj: 1.15, sjx: 1.12, nz: 1.11, nzx: 1.09, mo: 1, mox: 1.03, sc: 1.06, scx: 1.04, po: 1, pox: 1, tl: 1.26, tlx: 1.2 };      // 박자로 나눈 기술의 배수 (tools/skdmg.js 로 잰다)


var SJ = { fire: '#ff7a2a', hot: '#ffe27a', red: '#c8321e', pants: '#22222c', shoe: '#3a2a1c', blue: '#5ab8ff', bhot: '#e8f8ff', bdeep: '#1a4ab8' };
X.kind('sanji_sweep', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.55), a = f < 0.6 ? 1 : (1 - f) / 0.4, R = p.r, an = p.a0 + p.dir * (e * p.sw), c1 = p.big ? SJ.blue : SJ.fire, c2 = p.big ? SJ.bhot : SJ.hot, c3 = p.big ? SJ.bdeep : SJ.red, i, P = [], q;
  for (i = 0; i <= 10; i++) { q = an - p.dir * p.sw * 0.55 * (1 - i / 10); P.push([x + cos(q) * R, y - 5 + sin(q) * R * 0.62]); }
  band(g, P, 1, p.big ? 9 : 7, c3, c1, c2, a * 0.9);      // 휘감는 불길
  for (i = 0; i < (p.lean ? 3 : 6); i++) { q = an - p.dir * 0.12 * i; g.globalAlpha = a * (1 - i * 0.14); g.fillStyle = i % 2 ? c2 : c1; frame(g, x + cos(q) * R, y - 5 + sin(q) * R * 0.62, q - PI / 2 * p.dir + PI, function () { lens(g, 0, 10 + hs(i + Math.floor(f * 20), p.sd) * 10, 3.4); g.fill(); }); }
  frame(g, x, y - 6, an, function () {      // 다리: 바지와 구두
    g.globalAlpha = a * 0.45; g.fillStyle = c1; lens(g, 2, R + 8, 10); g.fill();
    g.globalAlpha = a; g.fillStyle = K; lens(g, 0, R + 1, 5.6); g.fill(); g.fillStyle = SJ.pants; lens(g, 1, R - 1, 4.2); g.fill(); g.fillStyle = '#4a4a58'; g.fillRect(4, -1, R - 10, 1);
    g.fillStyle = K; blob(g, R + 1, 0, 6.4, 4.6); g.fill(); g.fillStyle = SJ.shoe; blob(g, R + 1, 0, 5.2, 3.6); g.fill(); g.fillStyle = c2; g.fillRect(R + 2, -2.4, 3, 1.2);
  });
  g.globalAlpha = 1;
} });
function sanji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.35, 0.6, 0.95], w: [0.28, 0.28, 0.44], k: big ? U.mi.sjx : U.mi.sj, desc: S.desc.replace('둘레 2칸 적에게 기공', '불붙은 다리로 둘레 2칸 적을 세 번 휘감아 모두 기공') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sanji', own: 1,
    cast: function (c) { cast0(c, big ? SJ.blue : SJ.fire, 'sink', B[0], 3); c.sfx('fire'); c.light(c.ux, c.uy, 26, big ? SJ.blue : SJ.fire, 0.5, B[0]); c.burst(c.ux + c.s0 * 0.3, c.uy, [big ? SJ.blue : SJ.fire, big ? SJ.bhot : SJ.hot], 5, { spd: 20, up: 30, life: 0.4, size: 2 }); },
    beat: function (c, i, last) {
      c.fx('sanji_sweep', { x: c.o[0], y: c.o[1], a0: c.a0 + (i % 2 ? PI : 0), dir: i % 2 ? -1 : 1, sw: last ? PI * 2.2 : PI * 1.3, r: last ? (big ? 34 : 28) : 24, big: big, lean: c.lite, dur: last ? 0.65 : 0.4 });
      if (!c.calm) c.pose('spin', 0.3, last ? 5 : 3);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [big ? SJ.blue : SJ.fire, big ? SJ.bhot : SJ.hot, K], last ? 4 : 2, { spd: 70, up: 20, life: 0.35, size: 2 }); }, 6);
      if (!last) { c.sfx('kick').shake(0.12).light(c.o[0], c.o[1], 24, big ? SJ.blue : SJ.fire, 0.5, 0.15); return; }
      c.boom('fireRoar').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 42 : 34, big ? SJ.blue : SJ.fire, 0.8, 0.35);
      c.fx('stain', { x: c.o[0], y: c.o[1] + 0.2, r: big ? 26 : 20, c: '#3a1a10', dur: 1 });
    } });
}
sanji('w_sanji', false); sanji('w_sanji_x', true);


var NZ = { pk: '#ff5aa8', hot: '#ffd0ec', deep: '#7a1450', drop: '#e8346a' };
function tongue(g, h, w, bend) { g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 1.6 - bend * 0.3, -h * 0.5, bend, -h); g.quadraticCurveTo(bend * 0.2, -h * 0.5, w * 0.9 + bend * 0.7, -h * 0.74); g.quadraticCurveTo(w * 0.5, -h * 0.4, w * 1.1, -h * 0.2); g.quadraticCurveTo(w * 1.2, -h * 0.05, w, 0); g.quadraticCurveTo(0, w * 0.6, -w, 0); g.closePath(); g.fill(); }      // 휘고 끝이 갈라지는 불혀
function flare(g, h, w, bend, a) { g.globalAlpha = a; g.fillStyle = NZ.deep; g.save(); g.scale(1.22, 1.12); tongue(g, h, w, bend); g.restore(); g.fillStyle = NZ.pk; tongue(g, h, w, bend); g.fillStyle = NZ.hot; g.save(); g.scale(0.5, 0.6); tongue(g, h, w, bend); g.restore(); }
X.kind('nezuko_chain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, n = p.lean ? 5 : p.n, t0, q, an, r, fx, fy, h, wob = V.calmN ? 0 : f * 16;
  for (i = 0; i < n; i++) {
    t0 = i / n * 0.6; q = (f - t0) / 0.38; an = p.a + PI + i * 2.39; r = 10 + i / n * p.r; fx = x + cos(an) * r; fy = y + 2 + sin(an) * r * 0.55;
    if (q < 0) continue;
    if (q < 0.25) { g.globalAlpha = 1; g.fillStyle = NZ.drop; blob(g, fx, fy - 4 - (0.25 - q) * 20, 2.2, 2.8); g.fill(); continue; }      // 떨어지는 피 한 방울
    if (q > 1) continue; h = (p.big ? 22 : 17) * sin(PI * u01((q - 0.25) / 0.75)) + 4;
    g.save(); g.translate(fx, fy); flare(g, h * 1.2, h * 0.24, sin(wob + i) * h * 0.5, 1 - u01((q - 0.75) / 0.25)); g.save(); g.rotate(-0.5); flare(g, h * 0.6, h * 0.22, -h * 0.1, 0.8 * (1 - q)); g.restore(); g.save(); g.rotate(0.55); flare(g, h * 0.55, h * 0.2, h * 0.12, 0.8 * (1 - q)); g.restore(); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('nezuko_rose', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), a = f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45, H = (p.big ? 44 : 34) * e, i, n = p.lean ? 6 : 9;
  g.save(); g.translate(x + p.s * 14, y - 10);
  for (i = 0; i < n; i++) { g.save(); g.rotate(i * PI * 2 / n + f * 1.5); g.scale(1, 0.85); flare(g, H, H * 0.3, H * 0.18, a); g.restore(); }
  g.globalAlpha = a; g.fillStyle = NZ.hot; blob(g, 0, 0, H * 0.22, H * 0.2); g.fill(); g.fillStyle = W; blob(g, 0, 0, H * 0.1, H * 0.09); g.fill();
  g.restore(); g.globalAlpha = 1;
} });
function nezuko(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.4, 0.8], w: [0.4, 0.6], k: big ? U.mi.nzx : U.mi.nz, desc: S.desc.replace('뿌리고 걷어차 둘레 2칸 적에게 기공', '뿌려 꽃처럼 터뜨리고 걷어차 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '분홍 불꽃이 터지고 걷어차 둘레 2칸 적에게 모두 기공 260%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nezuko', own: 1,
    cast: function (c) { cast0(c, NZ.pk, 'sink', B[0], 3); c.sfx('fire'); c.fx('nezuko_chain', { x: c.ux, y: c.uy, a: c.a0, r: big ? 40 : 30, n: big ? 10 : 7, big: big, lean: c.lite, dur: B[1] + 0.1 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, [NZ.pk, NZ.hot, W], last ? 5 : 3, { spd: 60, up: 26, life: 0.4, size: 2 }); }, 6);
      if (!last) { c.boom('fire').shake(0.16).light(c.o[0], c.o[1], 30, NZ.pk, 0.6, 0.2); return; }
      if (!c.calm) c.pose('hop', 0.25, 5).lunge(c.dx, c.dy);
      c.fx('nezuko_rose', { x: c.o[0], y: c.o[1], s: c.s0, big: big, lean: c.lite, dur: big ? 0.8 : 0.65 });
      c.boom('fireRoar').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(c.o[0], c.o[1], big ? 42 : 34, NZ.pk, 0.8, 0.3);
    } });
}
nezuko('w_nezuko', false); nezuko('w_nezuko_x', true);


var RL = { grn: '#3ac85a', deep: '#0e3a18', band: '#f8f0dc', bdk: '#8a7a5a', red: '#ff5a3a', rdk: '#6a140a', crack: '#2a1e14' };
X.kind('lee_drill', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), fall = out(u01(f / 0.5)), top = t[1] - 4 - 40 * (1 - fall), H = 62, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, k, P, sp = V.calmN ? 0 : f * 26, c1 = p.big ? RL.red : RL.grn, c0 = p.big ? RL.rdk : RL.deep, R = p.big ? 36 : 30, hit = u01((f - 0.5) / 0.5);
  if (p.col && f < 0.62) { g.globalAlpha = a * 0.38; g.fillStyle = c1; g.beginPath(); g.moveTo(t[0] - R * 1.1, top - H); g.quadraticCurveTo(t[0], top - H - 8, t[0] + R * 1.1, top - H); g.lineTo(t[0] + 3, top); g.lineTo(t[0] - 3, top); g.closePath(); g.fill(); }      // 옅은 소용돌이의 몸
  if (p.col && f < 0.62) for (k = 0; k < 2; k++) { P = []; for (i = 0; i <= 18; i++) { var q = i / 18, an = sp + q * PI * 6 + k * PI; P.push([t[0] + cos(an) * R * (1 - q * 0.8), top - H + H * q + sin(an) * R * 0.28]); } band(g, P, k ? 3.6 : 7.5, k ? 1 : 1.8, k ? RL.bdk : c0, k ? RL.band : c1, k ? 0 : W, a); }      // 아래로 가늘어지는 두 가닥 소용돌이 (하나는 붕대): 팽이처럼 돌며 내리꽂는다
  if (hit > 0) { g.globalAlpha = (1 - hit) * 0.9; g.fillStyle = RL.crack; for (i = 0; i < 8; i++) { frame(g, t[0], t[1] + 2, i * PI / 4 + 0.3, function () { g.scale(1, 0.5); lens(g, 4, 10 + 26 * out(hit / 0.3), 5); g.fill(); g.fillStyle = c1; lens(g, 8, 8 + 20 * out(hit / 0.3), 1.6); g.fill(); g.fillStyle = RL.crack; }); } }      // 꽃잎 같은 금
  g.globalAlpha = 1;
} });
function lee(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rocklee', own: 1,
    cast: function (c) { cast0(c, big ? RL.red : RL.grn, 'sink', 0.3, 3); c.sfx('swoosh'); if (big) c.burst(c.ux, c.uy - 0.5, [RL.red, '#ffd0c0', W], 8, { spd: 24, up: 46, life: 0.6, size: 2 }); },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { var d = k * 0.14; c.fx('lee_drill', { x: x, y: y, tid: u && u.id, lx: x, ly: y, big: big, col: !k, d: d, dur: 0.95 });
        c.at(d, function () { c.sfx('whirl'); });
        c.at(d + 0.48, function () { c.sfx('slam').shake(big ? 0.34 : 0.24).light(x, y, 32, big ? RL.red : RL.grn, 0.7, 0.2); c.burst(x, y, ['#8a7a5a', RL.band, W], 6, { spd: 50, up: 40, life: 0.5, grav: 150, size: 2 }); });
        k++; }, 3);
      if (big) c.at(0.62, function () { c.boom('quakeHit').stop(0.08); });
    } });
}
lee('w_rocklee', false); lee('w_rocklee_x', true);


var MO = { w: '#f4f8ff', bl: '#3a7af0', deep: '#0e1e5a', sky: '#9ad0ff', red: '#ff4a3a', cloud: '#e8eef8' };
function dragonHead(g, s, a) {      // 앞(+x)을 보는 용의 머리: 벌린 입 · 눈 · 뿔 · 수염
  g.globalAlpha = a; g.fillStyle = MO.deep; g.beginPath(); g.moveTo(-8 * s, -6 * s); g.quadraticCurveTo(4 * s, -11 * s, 14 * s, -5 * s); g.lineTo(9 * s, -1 * s); g.lineTo(14 * s, 3 * s); g.quadraticCurveTo(4 * s, 9 * s, -8 * s, 6 * s); g.closePath(); g.fill();
  g.fillStyle = MO.bl; g.beginPath(); g.moveTo(-6.5 * s, -4.8 * s); g.quadraticCurveTo(4 * s, -9.4 * s, 12 * s, -4.6 * s); g.lineTo(7.6 * s, -0.8 * s); g.lineTo(12 * s, 2.6 * s); g.quadraticCurveTo(4 * s, 7.6 * s, -6.5 * s, 4.8 * s); g.closePath(); g.fill();
  g.fillStyle = MO.w; g.fillRect(5 * s, -4.4 * s, 1.4 * s, 1.6 * s); g.fillRect(8 * s, -3.6 * s, 1.4 * s, 1.4 * s); g.fillRect(6 * s, 2 * s, 1.4 * s, 1.6 * s);      // 이빨
  g.fillStyle = MO.red; blob(g, 1.5 * s, -4.6 * s, 1.5 * s, 1.2 * s); g.fill();
  g.fillStyle = MO.sky; g.beginPath(); g.moveTo(-4 * s, -6 * s); g.quadraticCurveTo(-10 * s, -14 * s, -16 * s, -13 * s); g.quadraticCurveTo(-10 * s, -10 * s, -7 * s, -5 * s); g.closePath(); g.fill();
}
X.kind('mori_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), a = f < 0.5 ? 1 : (1 - f) / 0.5, R = p.down ? 40 : (p.big ? 64 : 54), a0 = -1.3, sw = 2.6 * e, i, P = [], q, an, tail = p.big ? 0.95 : 0.8;
  frame(g, x, y - (p.down ? 20 : 6), p.down ? PI / 2 : p.a, function () {
    g.translate(p.down ? -R * 0.5 : R * 0.15, 0);
    for (i = 0; i <= 14; i++) { q = i / 14; an = a0 + sw * (1 - tail + tail * q); P.push([cos(an) * R, sin(an) * R * 0.75]); }
    band(g, P, 0.6, p.big ? 9 : 7.5, MO.deep, p.big ? MO.bl : MO.sky, MO.w, a);      // 굵어지며 앞으로 나가는 궤적
    if (p.big) { an = a0 + sw; g.save(); g.translate(cos(an) * R, sin(an) * R * 0.75); g.rotate(an + PI / 2); dragonHead(g, 1.5, a); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function mori(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.42, 0.95], w: [0.45, 0.55], k: U.mi.mox, desc: '2칸 안의 적 하나를 뒤돌려 차고, 솟아올라 하늘에서 한 번 더 내려찍어 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  else U.combo(sid, { beats: [0.42], w: [1], desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mori', own: 1,
    cast: function (c) { cast0(c, MO.bl, 'spin', B[0], 4); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c), down = big && i === 1;
      if (!c.calm) c.lunge(c.dx, c.dy).ghost(-c.dx * 0.4, -c.dy * 0.4, MO.bl, 0.25, 0.4);
      c.fx('mori_arc', { x: down ? T.x : c.o[0], y: down ? T.y : c.o[1], a: c.a0, big: big && !down, down: down, dur: 0.55 });
      if (big && !last) { c.sfx('kick').shake(0.24).light(T.x, T.y, 30, MO.w, 0.6, 0.2); c.at(0.2, function () { if (!c.calm) c.pose('hop', B[1] - B[0] - 0.2, 7); }); return; }
      c.boom('kick').shake(big ? 0.44 : 0.3).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 34, MO.w, 0.8, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 36 : 26, w: 3, c: MO.bl, dur: 0.45 });
      c.spray(T.x, T.y - 0.2, [MO.w, MO.bl, MO.cloud], big ? 14 : 9, down ? PI / 2 : c.ang, 0.5, { spd: 150, up: 16, life: 0.45, size: 2 });
      if (down) c.fx('crack', { x: T.x, y: T.y + 0.3, r: 28, n: 7, c: MO.bl, dur: 2 });
    } });
}
mori('w_mori', false); mori('w_mori_x', true);


var SC = { ring: '#5ab8ff', deep: '#163a8a', gold: '#ffd24a', hot: '#e8f8ff' };
function hoop(g, x, y, r, w, c1, c2, a, tl) { var P = [], i; for (i = 0; i <= 12; i++) P.push([x + cos(i * PI / 6) * r, y + sin(i * PI / 6) * r * (0.45 + 0.4 * tl)]); band(g, P, w, w, c2, c1, W, a); }      // 속이 빈 고리 (안쪽 길은 거꾸로 돌아 구멍이 난다)
X.kind('shang_rings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.15), i, an, r, fly = u01((f - p.go) / 0.25), back = u01((f - p.go - 0.3) / 0.3), d, px, py, n = p.lean ? 5 : 10;
  for (i = 0; i < n; i++) {
    an = (V.calmN ? 0 : f * 9) + i * PI * 2 / n; d = 14 + (p.big ? 46 : 34) * sin(PI * 0.5 * fly) * (1 - back);
    px = x + cos(an) * d; py = y - 8 + sin(an) * d * 0.55;
    hoop(g, px, py, p.big ? 7.4 : 6.2, 1.5, i % 3 ? SC.ring : SC.gold, SC.deep, a, (sin(an * 2 + f * 6) + 1) / 2);
    if (fly > 0 && back < 1) { g.globalAlpha = a * 0.35; g.fillStyle = SC.ring; frame(g, x, y - 8, an, function () { lens(g, 8, d, 2.4); g.fill(); }); }
  }
  g.globalAlpha = 1;
} });
function shangchi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.55, 0.95], w: [0.45, 0.55], k: big ? U.mi.scx : U.mi.sc, desc: S.desc.replace('휘둘러 둘레 2칸 적에게 기공', '돌리다 사방으로 던졌다 되받아 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '고리가 두 번 지나가 둘레 2칸 적에게 모두 기공 260%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shangchi', own: 1,
    cast: function (c) { cast0(c, SC.ring, 'rise', B[0], 3); c.sfx('magic'); c.fx('shang_rings', { x: c.ux, y: c.uy, big: big, go: 0.32, lean: c.lite, dur: B[1] + 0.45 }); c.light(c.ux, c.uy - 0.5, 28, SC.ring, 0.55, B[1]); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [SC.ring, SC.gold, W], last ? 5 : 3, { spd: 70, up: 16, life: 0.35, size: 2 }); c.fx('shock', { x: x, y: y + 0.2, r0: 2, r: 12, w: 2, c: i ? SC.gold : SC.ring, dur: 0.3 }); }, 6);
      if (!last) { c.boom('shieldSlam').shake(0.18); return; }
      c.boom('zap').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.05).light(c.o[0], c.o[1], big ? 40 : 30, SC.ring, 0.75, 0.3);
      if (big) c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 8, r: 44, w: 3, c: SC.ring, dur: 0.5 });
    } });
}
shangchi('w_shangchi', false); shangchi('w_shangchi_x', true);

var PO = { gold: '#ffd24a', pale: '#fff4c8', deep: '#8a5a14', pk: '#ff9ac0', pkd: '#c84a7a', blk: '#1e1c24', pad: '#5a4a52', padh: '#8a7480' };
function paw(g, s, lift) {      // 앞에서 본 팬더의 앞발: 검은 털, 큰 발바닥 살 하나와 둥근 살 다섯
  g.fillStyle = W; blob(g, 0, 0, 11.6 * s, 10.6 * s); g.fill(); g.fillStyle = PO.blk; blob(g, 0, 0, 10.6 * s, 9.6 * s); g.fill();
  g.fillStyle = PO.pad; blob(g, 0, 2.4 * s, 5.6 * s, 4.2 * s); g.fill(); g.fillStyle = PO.padh; blob(g, -1.4 * s, 1.4 * s, 2 * s, 1.3 * s); g.fill();
  [[-7, -3.4], [-4, -6.8], [0, -8], [4, -6.8], [7.4, -3.4 - lift * 5]].forEach(function (q, i) { g.fillStyle = PO.pad; blob(g, q[0] * s, q[1] * s, 2.1 * s, 2 * s); g.fill(); g.fillStyle = PO.padh; blob(g, (q[0] - 0.5) * s, (q[1] - 0.6) * s, 0.8 * s, 0.7 * s); g.fill(); });
}
X.kind('po_grip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.1, 0.15), lift = u01((f - 0.55) / 0.3);
  g.globalAlpha = a; g.save(); g.translate(t[0] - p.s * 14, t[1] - 14); paw(g, 1, lift); g.restore();
  if (lift >= 1) { g.fillStyle = PO.gold; blob(g, t[0] - p.s * 14 + 7.4 * p.s, t[1] - 30, 2.4, 2.4); g.fill(); }
  g.globalAlpha = 1;
} });
X.kind('po_wave', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var i, k, an, r, e, P;
  for (i = 0; i < 3; i++) {      // 테만 있는 금빛 물결 세 겹
    e = u01((f - i * 0.1) / 0.7); if (e <= 0 || e >= 1) continue; r = (p.big ? 120 : 90) * out(e); P = [];
    for (k = 0; k <= 18; k++) P.push([x + cos(k * PI / 9) * r, y + 2 + sin(k * PI / 9) * r * 0.42]);
    band(g, P, 2.6 * (1 - e) + 0.8, 2.6 * (1 - e) + 0.8, PO.deep, PO.gold, PO.pale, 1 - e);
  }
  for (i = 0; i < (p.lean ? 5 : p.n); i++) { an = hs(i, p.sd) * PI * 2 + f * 4; r = (p.big ? 90 : 70) * out(f / 0.6) * (0.3 + hs(i + 7, p.sd) * 0.7); frame(g, x + cos(an) * r, y - 6 + sin(an) * r * 0.42 - f * 14, an * 2, function () { g.globalAlpha = 1 - f; g.fillStyle = PO.pkd; lens(g, -5.6, 5.6, 3); g.fill(); g.fillStyle = PO.pk; lens(g, -4.6, 4.6, 2.2); g.fill(); }); }
  g.globalAlpha = 1;
} });
function po(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 0.8 : 0.65], w: [1], k: big ? U.mi.pox : U.mi.po, desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'po', own: 1,
    cast: function (c) { cast0(c, PO.gold, 'sink', B[0], 2); c.fx('po_grip', { x: c.cx, y: c.cy, lx: c.cx, ly: c.cy, s: c.s0, dur: B[0] + 0.1 }); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('po_wave', { x: T.x, y: T.y, big: big, n: big ? 14 : 9, lean: c.lite, dur: big ? 1.1 : 0.85 });
      c.boom('holy').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 36, PO.gold, 0.8, 0.35);
      c.burst(T.x, T.y - 0.3, [PO.gold, PO.pale, PO.pk], big ? 12 : 8, { spd: 90, up: 30, life: 0.5, size: 2 });
    } });
}
po('w_po', false); po('w_po_x', true);


var TL = { fur: '#e8dcc8', sh: '#b8a890', spot: '#2a2420', deep: '#1a1410', cut: '#f4fbff', blue: '#4aa8ff', numb: '#9ab0d8' };
function leopard(g, s, run) {      // 옆모습 (앞이 +x): 앞다리는 앞으로, 뒷다리는 뒤로 뻗은 도약
  var k = sin(run) * 0.25;
  band(g, [[-16 * s, -1 * s], [-26 * s, -5 * s], [-34 * s, -2 * s], [-38 * s, -8 * s]], 2.6 * s, 1.6 * s, TL.deep, TL.fur, 0, 1);      // 긴 꼬리
  band(g, [[-12 * s, 2 * s], [-20 * s, 7 * s + k * 10], [-28 * s, 10 * s]], 2.8 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 뒷다리
  band(g, [[8 * s, 2 * s], [16 * s, 6 * s - k * 10], [24 * s, 6 * s]], 2.6 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 앞다리
  g.fillStyle = TL.deep; blob(g, -3 * s, 0, 17 * s, 6.6 * s); g.fill(); g.fillStyle = TL.fur; blob(g, -3 * s, 0, 15.6 * s, 5.4 * s); g.fill(); g.fillStyle = TL.sh; blob(g, -3 * s, 2.6 * s, 13 * s, 2.4 * s); g.fill();
  g.fillStyle = TL.deep; blob(g, 15 * s, -4 * s, 6.4 * s, 5.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, 15 * s, -4 * s, 5.2 * s, 4.2 * s); g.fill();
  g.fillStyle = TL.deep; g.beginPath(); g.moveTo(11 * s, -7 * s); g.lineTo(12.4 * s, -11 * s); g.lineTo(14.4 * s, -7.6 * s); g.fill(); g.fillRect(17.6 * s, -5.4 * s, 1.6 * s, 1.4 * s); g.fillRect(19.6 * s, -2.6 * s, 1.6 * s, 1.2 * s);
  [[-12, -2], [-7, 1.5], [-2, -2.4], [3, 1], [-15, 2], [7, -2]].forEach(function (q) { g.fillStyle = TL.spot; blob(g, q[0] * s, q[1] * s, 1.6 * s, 1.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, q[0] * s, q[1] * s, 0.7 * s, 0.5 * s); g.fill(); });      // 고리 얼룩
}
X.kind('tai_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var dx = (p.x1 - p.x) * 16, dy = (p.y1 - p.y) * 16, q = out(f / 0.8), a = f < 0.82 ? 1 : (1 - f) / 0.18, hop = sin(PI * q) * 26;
  g.globalAlpha = a; g.save(); g.translate(x + dx * q, y - 8 + dy * q - hop); if (dx < 0) g.scale(-1, 1); g.rotate((0.5 - q) * 0.5); leopard(g, p.big ? 1.25 : 1.05, V.calmN ? 0 : f * 18); g.restore();
  g.globalAlpha = 1;
} });
X.kind('tai_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.18), a = f < 0.45 ? 1 : (1 - f) / 0.55, Lc = (p.big ? 40 : 32) * k, j, P = [];
  for (j = 0; j <= 6; j++) P.push([-Lc / 2 + Lc * j / 6, sin(PI * j / 6) * -6]);
  frame(g, t[0], t[1] - 9, p.a, function () { band(g, P, 0.6, p.big ? 4.4 : 3.6, TL.blue, TL.cut, W, a); });
  if (p.numb && f > 0.3) { g.globalAlpha = (1 - f) * 0.9; g.fillStyle = TL.numb; for (j = 0; j < 5; j++) frame(g, t[0], t[1] - 9, j * 1.26 + 0.4, function () { g.beginPath(); g.moveTo(5, 0); g.lineTo(9, -2); g.lineTo(8, 1); g.lineTo(13, 0); g.lineTo(8, 2.6); g.lineTo(9, -0.4); g.closePath(); g.fill(); }); }
  g.globalAlpha = 1;
} });
function tailung(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.3, 0.44, 0.58, 0.85], w: [0.2, 0.2, 0.2, 0.4], k: big ? U.mi.tlx : U.mi.tl, desc: S.desc.replace('손끝으로 둘레 3칸 적에게 기공', '손끝으로 둘레 3칸 적을 네 번 할퀴어 모두 기공').replace('둘레 3칸 적에게 기공 230%', '둘레 3칸 적을 네 번 할퀴어 모두 기공 230%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tailung', own: 1,
    cast: function (c) { cast0(c, TL.blue, 'sink', B[0], 3); c.sfx('swoosh'); c.clawed = {}; var fx = c.cx + (c.cx - c.ux) * 0.6, fy = c.cy + (c.cy - c.uy) * 0.6; c.fx('tai_leap', { x: c.ux, y: c.uy, x1: fx, y1: fy, big: big, d: B[0] - 0.12, dur: B[3] - B[0] + 0.3 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y, j, u) { var id = u && u.id; if (!last && c.clawed[id]) return; c.clawed[id] = 1;
        c.fx('tai_claw', { x: x, y: y, tid: id, lx: x, ly: y, a: (hs(j, i) - 0.5) * 1.2, big: big, numb: last, dur: last ? 0.6 : 0.36 }); }, last ? 6 : 3);
      if (!last) { c.sfx('slash'); return; }
      c.boom('freeze').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.05).light(c.cx, c.cy, big ? 40 : 32, TL.numb, 0.7, 0.3);
    } });
}
tailung('w_tailung', false); tailung('w_tailung_x', true);


var SK = { pk: '#ff9ac0', grn: '#6ae88a', rock: '#9a8a74', rdk: '#4a3a2c', rhi: '#d8ccb4', skin: '#f2d6b0', w: '#fff4f8' };
X.kind('saku_slab', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.22), a = f < 0.45 ? 1 : (1 - f) / 0.55, i, an, r, h, w, n = p.lean ? 5 : p.n;
  for (i = 0; i < n; i++) {
    an = i * PI * 2 / n + hs(i, p.sd) * 0.4; r = (10 + hs(i + 3, p.sd) * p.r) * e; h = (8 + hs(i + 6, p.sd) * 12) * e * (p.big ? 1.3 : 1); w = 5 + hs(i + 9, p.sd) * 4;
    var bx = x + cos(an) * r, by = y + 2 + sin(an) * r * 0.5, tilt = cos(an) * 5;
    g.globalAlpha = a; g.fillStyle = SK.rdk; g.beginPath(); g.moveTo(bx - w - 1, by + 1); g.lineTo(bx - w * 0.6 + tilt, by - h - 1); g.lineTo(bx + w * 0.7 + tilt, by - h + 2); g.lineTo(bx + w + 1, by + 1); g.closePath(); g.fill();
    g.fillStyle = SK.rock; g.beginPath(); g.moveTo(bx - w, by); g.lineTo(bx - w * 0.55 + tilt, by - h); g.lineTo(bx + w * 0.6 + tilt, by - h + 2.4); g.lineTo(bx + w, by); g.closePath(); g.fill();
    g.fillStyle = SK.rhi; g.fillRect(bx - w * 0.5 + tilt, by - h + 0.6, w * 0.9, 1.4);
  }
  if (p.big) { g.globalAlpha = a * 0.8; g.fillStyle = SK.grn; for (i = 0; i < 8; i++) frame(g, x, y + 2, i * PI / 4 + 0.2, function () { g.scale(1, 0.5); lens(g, 6, p.r * 1.7 * e, 1.4); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('saku_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var drop = out(f / 0.25), a = f < 0.4 ? 1 : (1 - f) / 0.6, i;
  frame(g, x, y - 8 - 34 * (1 - drop), PI / 2, function () { fist(g, p.big ? 2.2 : 1.8, SK.skin, '#5a2a1e', a, SK.grn); });
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var q = (f + hs(i, p.sd)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = i % 3 ? SK.pk : SK.w; frame(g, x + (hs(i + 4, p.sd) - 0.5) * 60, y - 20 - q * 20 + (hs(i + 8, p.sd) - 0.5) * 20, q * 6 + i, function () { lens(g, -5, 5, 2.6); g.fill(); }); }
  g.globalAlpha = 1;
} });
function sakura(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sakura', own: 1,
    cast: function (c) { cast0(c, SK.grn, 'hop', 0.3, big ? 6 : 5); c.sfx('charge'); c.light(c.ux, c.uy - 0.5, 26, SK.grn, 0.55, 0.3); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('saku_slab', { x: T.x, y: T.y, r: big ? 36 : 26, n: big ? 11 : 8, big: big, lean: c.lite, dur: 0.9 });
      c.fx('saku_fist', { x: T.x, y: T.y, big: big, lean: c.lite, dur: 0.9 });
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 34, SK.grn, 0.75, 0.3);
      c.fx('crack', { x: T.x, y: T.y + 0.3, r: big ? 34 : 26, n: 8, c: SK.grn, dur: 2.2 });
      c.burst(T.x, T.y, [SK.rock, SK.rdk, SK.pk], big ? 14 : 10, { spd: 70, up: 70, life: 0.65, grav: 160, size: 2 });
    } });
}
sakura('w_sakura', false); sakura('w_sakura_x', true);


var BL = { y: '#ffd23a', blk: '#16141a', w: '#fffbe8', water: '#8ad8ff', deep: '#2a6ab8' };
X.kind('bl_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.12), a = f < 0.3 ? 1 : (1 - f) / 0.7;
  frame(g, t[0], t[1] - 6 + p.h, p.a, function () { g.save(); g.translate(-10, 0); g.scale(1, 0.55); U.moon(g, 28 * k, 5.4, BL.blk, BL.y, BL.y, a); g.restore(); g.globalAlpha = a; g.fillStyle = BL.w; g.fillRect(4, -0.5, 10 * k, 1); });
  g.globalAlpha = 1;
} });
X.kind('bl_inch', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), push = out(f / 0.08), a = f < 0.5 ? 1 : (1 - f) / 0.5, i, e;
  frame(g, t[0] - p.s * (12 - 4 * push), t[1] - 8, p.s < 0 ? PI : 0, function () { fist(g, 1.1, '#f2d6b0', BL.blk, f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7); });      // 겨우 한 뼘 움직이는 주먹
  for (i = 0; i < 4; i++) {      // 맞은 자리 뒤로 퍼지는 물결
    e = u01((f - 0.04 - i * 0.08) / 0.6); if (e <= 0 || e >= 1) continue;
    var R = (p.big ? 70 : 54) * out(e), P = [], k;
    for (k = 0; k <= 16; k++) P.push([t[0] + p.s * R * 0.25 + cos(k * PI / 8) * R * 0.6, t[1] + 2 + sin(k * PI / 8) * R * 0.28]);
    band(g, P, 2.2 * (1 - e) + 0.6, 2.2 * (1 - e) + 0.6, BL.deep, BL.water, BL.w, a * (1 - e));
  }
  e = u01((f - 0.05) / 0.5); if (e > 0 && e < 1) for (i = 0; i < (p.lean ? 4 : 7); i++) {      // 뒤로 솟는 물보라 왕관
    var sx = t[0] + p.s * (10 + i * 2.4), h = (p.big ? 30 : 22) * sin(PI * e) * (0.6 + hs(i, p.sd) * 0.6);
    frame(g, sx, t[1] - 2, -PI / 2 + p.s * (i - 3) * 0.22, function () { band(g, [[0, 0], [h * 0.5, 0], [h, 0]], 2.4, 0.6, BL.deep, BL.water, BL.w, a * (1 - e * 0.5)); });
  }
  g.globalAlpha = 1;
} });
function brucelee(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'brucelee', own: 1,
    cast: function (c) { cast0(c, BL.y, 'sink', B[0], 2); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!last) {
        c.fx('bl_kick', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, a: c.a0 + (i % 2 ? 0.5 : -0.5), h: i % 2 ? -8 : 2, dur: 0.25 });
        c.sfx('kick').light(T.x, T.y, 18, BL.y, 0.4, 0.08); if (!c.calm) c.lunge(c.dx, c.dy);
        if (i === n - 1) c.at(0.05, function () { c.dim(B[n] - B[n - 1] + 0.3); });      // 멈춘다
        return;
      }
      c.fx('bl_inch', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, s: c.s0, big: big, dur: big ? 1 : 0.85 });
      c.boom('punch').shake(big ? 0.4 : 0.28).stop(big ? 0.09 : 0.07).light(T.x, T.y, big ? 40 : 32, BL.water, 0.75, 0.3);
      c.spray(T.x, T.y - 0.2, [BL.water, BL.w, BL.deep], big ? 12 : 8, c.ang, 0.4, { spd: 130, up: 20, life: 0.45, size: 2 });
    } });
}
brucelee('w_brucelee', false); brucelee('w_brucelee_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); for (var i = 0; i < 20; i++) { var a = i / 20 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx, y + sin(a) * ry); } g.closePath(); }
function hoop(g, x, y, rx, ry, t) { disc(g, x, y, rx, ry); disc(g, x, y, max(0.1, rx - t), max(0.1, ry - t * ry / rx), 1); g.fill('evenodd'); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }      // 굵은 곧은 줄 (keep: 지금 path 에 보태기만 한다. 같은 빛깔은 path 하나로 칠해 한 프레임 40개를 넘지 않게)
function poly(g, P) { g.beginPath(); g.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); g.fill(); }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)


var DO = { pink: '#ff6ab0', pale: '#ffe0f0', deep: '#7a1a4a', gold: '#ffd24a' };

X.kind('dofla_threads', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f > 0.7 ? (1 - f) / 0.3 : 1, go = out(f * 4), i;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 2, sx = x + 4, sy = y - 10; g.globalAlpha = a; g.fillStyle = DO.pink; seg(g, sx, sy, sx + (tx - sx) * go, sy + (ty - sy) * go, 1.4); g.fillStyle = DO.pale; seg(g, sx, sy, sx + (tx - sx) * go, sy + (ty - sy) * go, 0.5); }
  g.globalAlpha = 1;
} });

X.kind('dofla_cage', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), sq = f > p.t1 ? out((f - p.t1) / 0.12) : 0, a = f > p.t1 + 0.15 ? max(0, 1 - (f - p.t1 - 0.15) / 0.2) : 1, R = p.r * (1 - sq * 0.55), H = p.h * e, i, n = p.lean ? 8 : 14;
  g.globalAlpha = a * 0.15; g.fillStyle = DO.pink; disc(g, x, y - H * 0.4, R, H * 0.5); g.fill();
  for (i = 0; i < n; i++) {
    var an = i / n * PI * 2, cx = x + cos(an) * R, back = sin(an) < 0; g.globalAlpha = a * (back ? 0.45 : 1); g.fillStyle = back ? DO.deep : DO.pink;
    g.beginPath(); g.moveTo(cx - 0.7, y + sin(an) * R * 0.35); g.quadraticCurveTo(x + cos(an) * R * 1.15, y - H * 0.5, x - 0.7, y - H); g.lineTo(x + 0.7, y - H); g.quadraticCurveTo(x + cos(an) * R * 1.15 + 1.4, y - H * 0.5, cx + 0.7, y + sin(an) * R * 0.35); g.fill();
  }
  g.globalAlpha = a; g.fillStyle = DO.pink; hoop(g, x, y - H * 0.55, R * 0.95, R * 0.3, 1.2); hoop(g, x, y, R, R * 0.35, 1.4);
  g.globalAlpha = 1;
} });
X.sound && X.sound('dof_str', function (tone, noise) { tone(1320, 660, 0.12, 'triangle', 0.04); noise(0.1, 0.12, 5200, 0.8, 0, 'highpass'); }, 1.3);
function dofla(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats, gap = B[1] - B[0];
  reg(sid, big, 'doflamingo', function (c) { c.dim(B[1] + 0.8).castPose(DO.pink).pose('rise', 0.2, 3).sfx('dof_str'); }, function (c, i) {
    if (i === 0) {
      var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 8);
      c.fx('dofla_threads', { x: c.ux, y: c.uy, to: to, dur: gap + 0.2 });
      c.fx('dofla_cage', { x: c.ux, y: c.uy, r: big ? 56 : 48, h: big ? 78 : 66, t1: gap / (gap + 0.6), lean: c.lite, dur: gap + 0.6 });
      c.light(c.ux, c.uy - 1, 26, DO.pink, 0.45, gap);
      return;
    }
    c.boom('yoruCut').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(c.ux, c.uy, 40, DO.pink, 0.7, 0.4);
    if (big) [DO.pink, '#ffd24a', '#6ad8ff', '#8aff8a', '#c88aff'].forEach(function (col, k) { c.at(k * 0.04, function () { c.fx('uf_slit', { x: c.ux + (k - 2) * 1.1, y: c.uy - 0.5, lx: c.ux + (k - 2) * 1.1, ly: c.uy - 0.5, jx: 0, jy: -14, a: PI / 2 + (k - 2) * 0.08, len: 100, w: 3, core: DO.deep, c: col, dur: 0.4 }); }); });      // 다섯 가닥 실이 내리친다
    c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: hs(k, 5) * PI, len: 30, w: 2, core: DO.deep, c: DO.pink, dur: 0.3 }); }, 6);
    c.fx('crack', { x: c.ux, y: c.uy + 0.2, r: big ? 34 : 26, n: 8, c: DO.pink, dur: 2.2 });
  });
}
dofla('w_doflamingo', false); dofla('w_doflamingo_x', true);


var SA = { fire: '#ff6a1a', hot: '#ffd070', dark: '#1a0a08', ember: '#c8321a', gold: '#ffd24a' };

X.kind('sauron_eye', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f > 0.85 ? (1 - f) / 0.15 : 1, Wd = p.w * e, H = p.w * 0.42 * e, k = V.calmN ? 0 : time * 10, i, cy = y - p.h;
  g.globalAlpha = a * 0.25; g.fillStyle = SA.fire; disc(g, x, cy, Wd * 1.3, H * 1.8); g.fill();
  g.globalAlpha = a; g.fillStyle = SA.fire; g.beginPath(); for (i = 0; i <= 16; i++) { var s = i / 16, xx = -Wd + s * 2 * Wd, j = 1 + 0.25 * sin(k + i * 2.1); g[i ? 'lineTo' : 'moveTo'](x + xx, cy - H * sin(PI * s) * j - 2); } for (i = 16; i >= 0; i--) { var s2 = i / 16; g.lineTo(x - Wd + s2 * 2 * Wd, cy + H * sin(PI * s2) + 2); } g.fill();
  g.fillStyle = SA.hot; g.beginPath(); g.moveTo(x - Wd * 0.8, cy); g.quadraticCurveTo(x, cy - H * 1.1, x + Wd * 0.8, cy); g.quadraticCurveTo(x, cy + H * 1.1, x - Wd * 0.8, cy); g.fill();
  g.fillStyle = SA.dark; g.beginPath(); g.moveTo(x, cy - H * 0.95); g.quadraticCurveTo(x + 3, cy, x, cy + H * 0.95); g.quadraticCurveTo(x - 3, cy, x, cy - H * 0.95); g.fill();
  if (f > 0.4) { g.globalAlpha = a * 0.3 * min(1, (f - 0.4) * 4); g.fillStyle = SA.fire; g.beginPath(); g.moveTo(x - 3, cy + H); g.lineTo(x - p.r, y + 4); g.lineTo(x + p.r, y + 4); g.lineTo(x + 3, cy + H); g.fill(); }      // 내려다보는 눈빛
  g.globalAlpha = 1;
} });

X.kind('sauron_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f / 0.8), a = f > 0.85 ? (1 - f) / 0.15 : 1, r = 26 - 10 * q, h = 40 * (1 - q), sp = V.calmN ? 0.3 : sin(time * 7) * 0.9;
  g.globalAlpha = a * 0.3; g.fillStyle = SA.fire; hoop(g, x, y - 6 - h, r + 3, (r + 3) * (0.3 + 0.25 * sp), 4);
  g.globalAlpha = a; g.fillStyle = SA.gold; hoop(g, x, y - 6 - h, r, r * (0.3 + 0.25 * sp), 3.4); g.fillStyle = SA.hot; hoop(g, x, y - 7 - h, r - 0.6, (r - 0.6) * (0.3 + 0.25 * sp), 0.8);
  g.globalAlpha = 1;
} });
X.sound && X.sound('sau_roar', function (tone, noise) { noise(0.45, 0.26, 300, 0.6, 0, 'lowpass'); tone(70, 40, 0.45, 'sawtooth', 0.1); }, 1.6);
function sauron(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'sauron', function (c) { c.dim(1.5).castPose(SA.fire).pose('rise', 0.4, 3).sfx('dark'); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('sau_roar').shake(big ? 0.42 : 0.3).stop(big ? 0.08 : 0.06).light(x, y, 44, SA.hot, 0.8, 0.5).flash(SA.hot, big ? 0.09 : 0.06);
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 46 : 36, w: 4, c: SA.fire, dust: SA.ember, dur: 0.6 });
    c.fx('stain', { x: x, y: y + 0.3, r: big ? 28 : 22, a: 0.6, c: SA.dark, c2: SA.fire, dur: 2.6 });
    c.burst(x, y, [SA.fire, SA.hot, SA.ember, SA.dark], big ? 22 : 14, { spd: 70, up: 70, grav: 120, life: 0.8, size: 3 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 32 : 24, n: 8, c: SA.fire, dur: 2.4 });
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    c.fx('sauron_eye', { x: x, y: y, w: big ? 34 : 28, h: big ? 40 : 34, r: big ? 34 : 28, dur: d + 0.55 });
    if (big) c.fx('sauron_ring', { x: x, y: y, dur: d + 0.1 });
    c.sfx('fireRoar').light(x, y - 2.5, 30, SA.fire, 0.5, d);
  });
}
sauron('w_sauron', false); sauron('w_sauron_x', true);


var MK = { red: '#e8243a', dark: '#2a0a10', skin: '#f2d6b0', shade: '#c89a7a', suit: '#1a1a24', cuff: '#f4f0e8', gold: '#f2c84a', dirt: '#5a4632' };

function limb(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }

X.kind('makima_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.22), e = out(f * 4), kick = f > p.tq ? out((f - p.tq) / 0.08) * (1 - u01((f - p.tq - 0.1) / 0.35)) : 0, S = (p.big ? 1.9 : 1.6) * e;
  frame(g, x + cos(p.a) * 26 * S, y - 12 + sin(p.a) * 26 * S, p.a - kick * 0.35 * p.s, function () {
    g.scale(S, S * p.s); g.globalAlpha = a;
    g.fillStyle = MK.dark; poly(g, [-44, -8, -15, -9, -15, 9, -44, 8]); g.fillStyle = MK.suit; poly(g, [-43, -6.6, -16, -7.6, -16, 7.6, -43, 6.6]); g.fillStyle = MK.cuff; poly(g, [-19, -8, -14, -8.4, -14, 8.4, -19, 8]);      // 소매와 흰 소맷부리
    limb(g, [[-6, 0, 2, 0], [2, -6, 30, -5], [-4, -6, -1, -12, 3, -15], [4, -1.5, 6, 1], [4, 3.5, 6, 6], [3, 8, 4.5, 10]], 5.4, MK.dark, MK.skin);      // 주먹 · 집게 · 엄지 · 접힌 세 손가락
    g.fillStyle = MK.skin; disc(g, -4, 1, 9, 9); g.fill(); g.fillStyle = MK.shade; disc(g, -3, 5, 6, 3); g.fill();
    if (kick > 0) { g.globalAlpha = a * (1 - kick * 0.5); g.fillStyle = MK.red; disc(g, 34, -5, 7 * kick, 7 * kick); g.fill(); g.fillStyle = W; disc(g, 34, -5, 3 * kick, 3 * kick); g.fill(); }
  });
  g.globalAlpha = 1;
} });

X.kind('makima_press', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] + 4, R = p.big ? 46 : 38, d = out(u01(f / 0.16)), e = out(u01((f - 0.12) / 0.2)), a = f > 0.65 ? (1 - f) / 0.35 : 1, i;
  if (f < 0.3) { g.globalAlpha = (1 - f / 0.3) * 0.35; g.fillStyle = MK.cuff; var fy = y - 70 * (1 - d) - 10; disc(g, x - 4, fy, R * 0.55, R * 0.24); g.fill(); disc(g, x + R * 0.5, fy - 2, R * 0.38, R * 0.2); g.fill(); }      // 발바닥 (뒤꿈치와 앞발)
  g.globalAlpha = a * 0.55; g.fillStyle = MK.dirt; disc(g, x, y, R * e * 1.15, R * e * 0.46); g.fill();      // 밀려난 흙 둔덕
  g.globalAlpha = a * 0.9; g.fillStyle = MK.dark; disc(g, x, y + 1, R * e, R * e * 0.38); g.fill();      // 사발
  g.globalAlpha = a; g.fillStyle = '#000000'; disc(g, x, y + 3, R * e * 0.62, R * e * 0.22); g.fill();
  g.fillStyle = MK.red; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + 0.3; seg(g, x + cos(an) * R * e * 0.9, y + 1 + sin(an) * R * e * 0.34, x + cos(an) * R * e * 1.35, y + 1 + sin(an) * R * e * 0.52, 1.6, 1); } g.fill();      // 사발 둘레의 금
  g.globalAlpha = 1;
} });
function makima(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'makima', function (c) {
    c.dim(T + 1.1).castPose(MK.red).sfx('dark');
    c.fx('makima_hand', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, a: c.dx < -0.01 ? c.ang + PI : c.ang, big: big, tq: T / (T + 0.7), dur: T + 0.7 });
  }, function (c) {
    var t = tgt(c);
    c.boom('boom').shake(big ? 0.44 : 0.32).stop(big ? 0.09 : 0.06).light(t.x, t.y, 44, MK.red, 0.7, 0.35);
    c.fx('beam', { x0: c.ux, y0: c.uy - 0.8, x1: t.x, y1: t.y - 0.4, w: 2.2, c: MK.red, c2: W, dur: 0.16 });
    c.at(0.06, function () { c.fx('makima_press', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, big: big, dur: big ? 1.1 : 0.95 }); });
    c.at(0.12, function () { c.sfx('quakeHit').shake(big ? 0.4 : 0.3); c.burst(t.x, t.y + 0.2, [MK.dirt, MK.dark, MK.red], big ? 16 : 10, { spd: 70, up: 60, grav: 160, life: 0.6, size: 3 }); });
    if (big) { c.fx('beam', { x0: c.ux, y0: c.uy - 0.3, x1: t.x, y1: t.y - 0.2, w: 2.6, c: MK.dark, c2: MK.gold, dur: 0.8 }); c.wash(MK.dark, 0.1, 0.7); }      // 목줄 같은 사슬 빛
  });
}
makima('w_makima', false); makima('w_makima_x', true);


var HI = { pink: '#ff7ac8', deep: '#8a2a6a', card: '#f8f4ec', ink: '#2a2030', red: '#d8342c', hot: '#ffd0ec' };

X.kind('hisoka_card', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 - 2, q = out(f / 0.5), px = x + (tx - x) * q, py = y - 8 + (ty - y + 8) * q - sin(PI * q) * 8, a = f > 0.8 ? (1 - f) / 0.2 : 1;
  frame(g, px, py, (V.calmN ? 0.3 : time * 20) * (1 - q * 0.8), function () { g.globalAlpha = a; g.fillStyle = HI.ink; g.fillRect(-4.6, -6.4, 9.2, 12.8); g.fillStyle = HI.card; g.fillRect(-4, -5.8, 8, 11.6); if (p.blank) return; g.fillStyle = p.i % 2 ? HI.red : HI.ink; g.beginPath(); g.moveTo(0, -2.6); g.lineTo(2, 0); g.lineTo(0, 2.6); g.lineTo(-2, 0); g.fill(); });
  g.globalAlpha = 1;
} });

X.kind('hisoka_fan', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, sp = out(u01(el / 0.18)), a = f > 0.85 ? (1 - f) / 0.15 : 1, i, n = p.to.length;
  for (i = 0; i < 5; i++) {
    var an = (i - 2) * 0.34 * sp, w = p.to[i % max(1, n)], fx = x + sin(an) * 18, fy = y - 22 - cos(an) * 18, q = out(u01((el - p.tq + 0.12 - i * 0.03) / 0.16)), tx = w ? w[0] * 16 + 8 : fx, ty = w ? w[1] * 16 - 6 : fy, px = fx + (tx - fx) * q, py = fy + (ty - fy) * q - sin(PI * q) * 14;
    frame(g, px, py, an + q * (V.calmN ? 0 : 6), function () { g.globalAlpha = a * (q >= 1 ? 1 - u01((el - p.tq - 0.2) / 0.2) : 1); g.fillStyle = HI.ink; g.fillRect(-8.6, -12.6, 17.2, 25.2); g.fillStyle = HI.card; g.fillRect(-7.6, -11.6, 15.2, 23.2); g.fillStyle = i % 2 ? HI.ink : HI.red; g.beginPath(); g.moveTo(0, -6); g.lineTo(4.4, 0); g.lineTo(0, 6); g.lineTo(-4.4, 0); g.fill(); g.fillStyle = HI.pink; g.fillRect(-7.6, -11.6, 15.2, 1.6); g.fillRect(-7.6, 10, 15.2, 1.6); });
  }
  g.globalAlpha = 1;
} });

X.kind('hisoka_gum', { L: 1, draw: function (g, p, f, time, V) {
  var a = f > 0.6 ? max(0, 1 - (f - 0.6) / 0.15) : 1, pull = out(u01((f - 0.3) / 0.2)), cx = p.cx * 16 + 8, cy = p.cy * 16 - 2, P = [], i;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 4]); }
  g.globalAlpha = a; g.lineCap = 'round';
  [[HI.deep, 9], [HI.pink, 6], [HI.hot, 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - pull * 0.4); g.beginPath(); P.forEach(function (q) { var mx = q[0] + (cx - q[0]) * pull * 0.75, my = q[1] + (cy - q[1]) * pull * 0.75; g.moveTo(mx, my); g.quadraticCurveTo((mx + cx) / 2, (my + cy) / 2 + 10 * (1 - pull), cx, cy); }); g.stroke(); });
  g.lineCap = 'butt';
  var b = (p.big ? 15 : 12) * (0.4 + pull * 0.6) * (f > 0.5 ? 1.4 - 1.4 * out(u01((f - 0.5) / 0.22)) : 1); if (b < 0.5) { g.globalAlpha = 1; return; }      // 부딪치면 터지듯 줄어든다
  g.fillStyle = HI.deep; disc(g, cx, cy, b + 2, (b + 2) * 0.8); g.fill(); g.fillStyle = HI.pink; disc(g, cx, cy, b, b * 0.8); g.fill(); g.fillStyle = HI.hot; disc(g, cx - b * 0.3, cy - b * 0.3, b * 0.3, b * 0.2); g.fill();      // 한 덩어리
  g.globalAlpha = 1;
} });
function hisoka(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'hisoka', function (c) {
    var to = []; c.each(function (x, y) { to.push([x, y]); }, 8);      // 맞을 칸 (건 순간에는 맞을 이를 아직 모른다)
    c.dim(T + 1.2).castPose(HI.pink).pose('back', 0.15, 3).sfx('swoosh');
    c.fx('hisoka_fan', { x: c.ux, y: c.uy, to: to, tq: T, dur: T + 0.45 });
  }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 8); var n = max(1, to.length);
    c.fx('hisoka_gum', { to: to, cx: sx / n, cy: sy / n, big: big, dur: big ? 1.1 : 0.95 });
    c.at(0.45, function () { c.boom('whirl').shake(big ? 0.42 : 0.3).stop(0.06).light(sx / n, sy / n, 44, HI.pink, 0.7, 0.4); c.fx('shock', { x: sx / n, y: sy / n, r0: 6, r: big ? 48 : 38, w: 4, c: HI.pink, dust: HI.deep, dur: 0.45 }); c.burst(sx / n, sy / n - 0.4, [HI.pink, HI.deep, HI.card], big ? 16 : 10, { spd: 80, up: 50, life: 0.5, size: 3 }); });      // 한데 모여 부딪친다
    if (big) c.at(0.2, function () { c.fx('shock', { x: sx / n, y: sy / n, r0: 60, r: 10, w: 4, c: HI.pink, dur: 0.3 }); });
  });
}
hisoka('w_hisoka', false); hisoka('w_hisoka_x', true);


var MH = { skin: '#b8c8d8', seam: '#2a3646', blue: '#6ad8ff', dark: '#1a1e2a', soul: '#a8f0ff', shade: '#8a9cb0' };

X.kind('mahito_grip', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), dn = out(u01(f / p.tf)), cl = out(u01((f - p.tf) / 0.12)), tw = u01((f - p.tf - 0.1) / 0.4), a = f > 0.8 ? (1 - f) / 0.2 : 1, S = p.big ? 1.3 : 1.05, wob = V.calmN ? 0 : sin(tw * PI * 3) * 0.25 * (1 - tw * 0.5);
  g.save(); g.translate(t[0], t[1] - 30 - 50 * (1 - dn)); g.rotate(tw * 0.9 * (V.calmN ? 0.4 : 1)); g.scale(S * (1 + wob), S * (1 - wob)); g.globalAlpha = a;
  var F = [], i; for (i = 0; i < 5; i++) { var sd = i - 2, an = PI / 2 + sd * (0.42 - cl * 0.16) + (i === 0 ? -0.55 : 0), L = (i === 0 ? 22 : 30 - Math.abs(sd) * 3) * (1 - cl * 0.25), bx = cos(an) * 13, by = sin(an) * 10 + 4, kx = bx + cos(an) * L * 0.55, ky = by + sin(an) * L * 0.55, ib = -sd * cl * 0.9; F.push([bx, by, kx, ky, kx + cos(an + ib) * L * 0.5, ky + sin(an + ib) * L * 0.5]); }      // 손가락은 아래로 뻗고, 쥐면 끝이 안으로 굽는다
  g.globalAlpha = a * 0.35; g.fillStyle = MH.dark; disc(g, 0, 44, 30, 9); g.fill(); g.globalAlpha = a;
  limb(g, F.map(function (q) { return [q[0], q[1], q[2], q[3], q[4], q[5]]; }), 8, MH.seam, MH.skin);      // 다섯 손가락
  g.fillStyle = MH.seam; disc(g, 0, 4, 18, 15); g.fill(); g.fillStyle = MH.skin; disc(g, 0, 4, 16, 13); g.fill(); g.fillStyle = MH.shade; disc(g, 2, 9, 11, 6); g.fill();      // 손등
  g.fillStyle = MH.seam; g.beginPath(); seg(g, -12, -2, 12, 10, 1.4, 1); for (i = -2; i <= 2; i++) seg(g, i * 4.8 - 2.4 * 0.5 - 1.5, i * 2.4 + 0.5, i * 4.8 + 1.5, i * 2.4 + 5.5, 1.2, 1); F.forEach(function (q) { var mx = (q[2] + q[4]) / 2, my = (q[3] + q[5]) / 2; seg(g, mx - 3, my - 1, mx + 3, my + 1, 1.2, 1); }); g.fill();      // 꿰맨 자국
  g.restore(); g.globalAlpha = 1;
} });
function mahito(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mahito', function (c) {
    var t = tgt(c); c.dim(T + 1.1).castPose(MH.blue).pose('sink', T, 3).sfx('curse');
    c.fx('mahito_grip', { tid: t.id, lx: t.x, ly: t.y, tf: T / (T + 0.85), big: big, dur: T + 0.85 });
    c.light(t.x, t.y - 1, 30, MH.blue, 0.45, T);
  }, function (c) {
    var t = tgt(c);
    c.boom('curse').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.06);
    c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: c.ang + 1.2, len: 30, w: 2.4, core: MH.dark, c: MH.blue, dur: 0.3 }); c.burst(x, y - 0.4, [MH.soul, MH.blue, MH.skin], 4, { spd: 40, up: 50, life: 0.6, size: 2 }); }, 6);
    c.at(0.14, function () { c.sfx('quakeHit').shake(big ? 0.34 : 0.24); c.fx('shock', { x: t.x, y: t.y, r0: 6, r: big ? 44 : 34, w: 3, c: MH.soul, dust: MH.seam, dur: 0.4 }); });      // 비트는 순간
    if (big) c.wash(MH.dark, 0.1, 0.7);
  });
}
mahito('w_mahito', false); mahito('w_mahito_x', true);


function bolt(g, x0, y0, x1, y1, n, amp, sd, w) { g.beginPath(); bolt1(g, x0, y0, x1, y1, n, amp, sd, w); g.fill(); }
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }


var OR = { skin: '#b8a8d8', dark: '#2a1438', belly: '#e8dcb0', eye: '#ffd23a', tongue: '#e8243a' };

X.kind('oro_snakes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 5, a = f > 0.75 ? (1 - f) / 0.25 : 1, k = V.calmN ? 0 : time * 14, i, j;
  frame(g, x, y - 4, p.a, function () {
    var S = [];
    for (i = 0; i < n; i++) { var hd = p.len * out(u01((f - i * 0.04) / 0.5)), lane = (i - (n - 1) / 2) * 4.5, tl = max(0, hd - 34), P = []; if (hd < 2) continue; for (j = 0; j <= 6; j++) { var qx = tl + (hd - tl) * j / 6; P.push([qx, lane + sin(k + qx * 0.2 + i) * 3]); } S.push(P); }
    g.globalAlpha = a;
    [[OR.dark, 1.2], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); S.forEach(function (P) { for (var j = 1; j < 7; j++) seg(g, P[j - 1][0], P[j - 1][1], P[j][0], P[j][1], 1.85 + j * 0.45 + Ly[1], 1); }); g.fill(); });      // 몸 (빛깔마다 path 하나)
    g.fillStyle = OR.dark; g.beginPath(); S.forEach(function (P) { var h = P[6]; g.moveTo(h[0] + 6, h[1]); g.lineTo(h[0], h[1] - 3.6); g.lineTo(h[0] - 2, h[1]); g.lineTo(h[0], h[1] + 3.6); g.closePath(); }); g.fill();      // 세모난 머리
    g.fillStyle = OR.tongue; g.beginPath(); S.forEach(function (P, i) { var h = P[6]; seg(g, h[0] + 6, h[1], h[0] + 9, h[1] + sin(k * 2 + i) * 1.2, 0.8, 1); }); g.fill();
    g.fillStyle = OR.eye; S.forEach(function (P) { g.fillRect(P[6][0] + 1, P[6][1] - 2, 1.4, 1.2); });
  });
  g.globalAlpha = 1;
} });

X.kind('oro_hydra', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = V.calmN ? 0 : time * 5, n = p.lean ? 5 : 8, i;
  g.globalAlpha = a * 0.5; g.fillStyle = OR.dark; disc(g, x, y + 4, 20 * e, 6 * e); g.fill();
  g.globalAlpha = a;
  var N = [];
  for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) * 0.3, L = (28 + (i % 2) * 6) * e; N.push([x + cos(an) * L * 0.5 + sin(k + i) * 3, y - 2 + sin(an) * L * 0.5, x + cos(an) * L, y - 2 + sin(an) * L]); }
  [[OR.dark, 2.1], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); N.forEach(function (q) { seg(g, x, y, q[0], q[1], 4.4 + Ly[1], 1); seg(g, q[0], q[1], q[2], q[3], 3.6 + Ly[1] - 0.2, 1); }); g.fill(); });      // 여덟 목 (빛깔마다 path 하나)
  g.fillStyle = OR.dark; g.beginPath(); N.forEach(function (q) { disc(g, q[2], q[3] - 1, 4.4, 3.2, 1); }); g.fill();
  g.fillStyle = OR.eye; N.forEach(function (q) { g.fillRect(q[2] - 2, q[3] - 2.4, 1.4, 1.2); g.fillRect(q[2] + 0.8, q[3] - 2.4, 1.4, 1.2); });
  g.fillStyle = OR.dark; disc(g, x, y, 12 * e, 7 * e); g.fill(); g.fillStyle = OR.belly; disc(g, x, y + 1, 8 * e, 4 * e); g.fill();
  g.globalAlpha = 1;
} });
function oro(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'orochimaru', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.0).castPose(OR.skin).pose('back', T, 3).sfx('curse');
    c.fx('oro_snakes', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16 + 8, lean: c.lite, dur: T + 0.7 });
  }, function (c) {
    c.boom('swoosh').shake(big ? 0.34 : 0.24).stop(big ? 0.07 : 0.05);
    c.hits(function (x, y, k, u) { [-1, 1].forEach(function (s) { c.fx('uf_slit', { x: x + s * 0.12, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: PI / 2 + s * 0.35, len: 16, w: 2.2, core: OR.dark, c: OR.belly, dur: 0.28 }); }); c.burst(x, y - 0.3, [OR.skin, OR.dark, OR.tongue], 4, { spd: 40, up: 40, life: 0.5, size: 2 }); }, 6);      // 두 송곳니 자국
    if (big) { var L = c.tiles.length; c.fx('oro_hydra', { x: c.o[0] + cos(c.ang) * L, y: c.o[1] + sin(c.ang) * L, lean: c.lite, dur: 0.8 }); c.boom('sau_roar'); }
  });
}
oro('w_orochimaru', false); oro('w_orochimaru_x', true);


var BE = { g: '#3aff6a', core: '#f0fff0', dark: '#06140a', mid: '#1ab84a', robe: '#0c120e', eye: '#ff2a2a', mist: '#5aff8a' };

X.kind('beida_bolt', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = f > 0.5 ? (1 - f) / 0.5 : 1, sd = V.calmN ? 3 : Math.floor(time * 24), x0 = p.sx * 16 + 8, y0 = p.sy * 16 - 10;
  g.globalAlpha = a * 0.35; g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 2.6);
  g.globalAlpha = a; g.fillStyle = BE.mid; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 1.3); g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w); g.fillStyle = BE.core; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 0.4);
  g.globalAlpha = 1;
} });

X.kind('beida_cloak', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = f > 0.75 ? (1 - f) / 0.25 : 1, k = V.calmN ? 0 : sin(time * 4) * 3, S = p.big ? 0.95 : 0.85;
  frame(g, x - p.s * 4, y + 14, 0, function () {
    g.scale(S, S * e); g.globalAlpha = a * 0.92;
    g.fillStyle = BE.mid; poly(g, [0, -92, 15, -84, 21, -62, 34 + k, -24, 44 + k, 2, -44 - k, 2, -34 - k, -24, -21, -62, -15, -84]);
    g.fillStyle = BE.robe; poly(g, [0, -89, 13, -82, 19, -61, 32 + k, -24, 41 + k, 0, 24, -4, 12, 0, 0, -6, -12, 0, -24, -4, -41 - k, 0, -32 - k, -24, -19, -61, -13, -82]);
    g.fillStyle = '#000000'; disc(g, 0, -68, 9, 11); g.fill();
    g.fillStyle = BE.eye; disc(g, -4, -70, 2.2, 1.3); g.fill(); disc(g, 4, -70, 2.2, 1.3); g.fill();
  });
  g.globalAlpha = 1;
} });

X.kind('beida_skull', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), e = out(f / 0.3), a = f > 0.6 ? (1 - f) / 0.4 : min(1, f * 5), R = (p.big ? 30 : 24) * (0.6 + 0.4 * e), x = t[0], y = t[1] - 30 - 12 * e, k = V.calmN ? 0 : time * 3, i;
  g.globalAlpha = a * 0.3; g.fillStyle = BE.g; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + k * 0.2; disc(g, x + cos(an) * R * 0.75, y + sin(an) * R * 0.5, R * 0.55, R * 0.5, 1); } g.fill();
  g.globalAlpha = a * 0.85; g.fillStyle = BE.mist; disc(g, x, y - R * 0.1, R, R * 0.82); g.fill(); g.fillStyle = BE.mid; disc(g, x, y + R * 0.6, R * 0.55, R * 0.32); g.fill();
  g.fillStyle = BE.dark; g.beginPath(); disc(g, x - R * 0.38, y - R * 0.1, R * 0.24, R * 0.28, 1); disc(g, x + R * 0.38, y - R * 0.1, R * 0.24, R * 0.28, 1); g.moveTo(x, y + R * 0.12); g.lineTo(x + R * 0.12, y + R * 0.34); g.lineTo(x - R * 0.12, y + R * 0.34); g.closePath(); g.fill();
  for (i = -2; i <= 2; i++) g.fillRect(x + i * R * 0.17 - R * 0.05, y + R * 0.5, R * 0.1, R * 0.2);
  g.globalAlpha = 1;
} });

X.kind('beida_shards', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), i, k = V.calmN ? 0 : time * 4;
  for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + k, q = u01((f - 0.3 - i * 0.05) / 0.2), ox = x + cos(an) * 24, oy = y - 16 + sin(an) * 9, px = ox + (t[0] - ox) * q, py = oy + (t[1] - 6 - oy) * q, a = q >= 1 ? max(0, 1 - (f - 0.65 - i * 0.05) * 6) : 1; if (a <= 0) continue;
    frame(g, px, py, an + q * 2, function () { g.globalAlpha = a; g.fillStyle = BE.dark; g.beginPath(); g.moveTo(0, -8); g.lineTo(4.4, 0); g.lineTo(0, 8); g.lineTo(-4.4, 0); g.fill(); g.fillStyle = BE.g; g.beginPath(); g.moveTo(0, -6); g.lineTo(2.8, 0); g.lineTo(0, 6); g.lineTo(-2.8, 0); g.fill(); }); }
  g.globalAlpha = 1;
} });
function beida(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'beida', function (c) {
    var t = tgt(c); c.dim(T + (big ? 1.5 : 1.3)).castPose(BE.g).pose('rise', T, 2).sfx('dark');
    c.fx('beida_cloak', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, big: big, dur: T + 0.9 });
    c.light(c.ux, c.uy - 0.6, 26, BE.g, 0.5, T);
    if (big) c.fx('beida_shards', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, dur: T + 1.1 });
  }, function (c) {
    var t = tgt(c);
    c.boom('zap').shake(big ? 0.46 : 0.34).stop(big ? 0.09 : 0.07).flash(BE.g, big ? 0.08 : 0.06).light(t.x, t.y, 48, BE.g, 0.85, 0.45);
    c.fx('beida_bolt', { sx: c.ux, sy: c.uy, tid: t.id, lx: t.x, ly: t.y, w: big ? 10 : 8, dur: 0.42 });
    c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 40 : 30, w: 4, c: BE.g, dust: BE.dark, dur: 0.45 });
    c.burst(t.x, t.y - 0.3, [BE.g, BE.core, BE.mid], big ? 14 : 10, { spd: 80, up: 40, life: 0.5, size: 3 });
    c.at(0.15, function () { c.fx('beida_skull', { tid: t.id, lx: t.x, ly: t.y, big: big, dur: 1.3 }); c.sfx('curse'); });
  });
}
beida('w_beida', false); beida('w_beida_x', true);


var LI = { ink: '#14141c', page: '#f4f0e6', line: '#8a8478', red: '#d8342c', pen: '#c8c0b0' };

X.kind('light_note', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.2), e = out(f / 0.15), w = u01(f / p.tq), i;
  frame(g, x + p.s * 14, y - 22, -0.12 * p.s, function () {
    g.scale(e, e); g.globalAlpha = a;
    g.fillStyle = LI.ink; g.fillRect(-15, -10, 30, 20);
    g.fillStyle = LI.page; g.fillRect(-13.5, -8.5, 12.6, 17); g.fillRect(0.9, -8.5, 12.6, 17);
    g.fillStyle = LI.line; for (i = 0; i < 5; i++) { g.fillRect(-12.5, -6 + i * 3.2, 10.6, 0.4); }
    g.fillStyle = LI.ink; for (i = 0; i < 5; i++) { var q = u01(w * 5 - i); if (q <= 0) break; g.beginPath(); for (var j = 0; j <= 8; j++) { var xx = 2 + j * 1.3 * q; g[j ? 'lineTo' : 'moveTo'](xx, -6.6 + i * 3.2 + sin(j * 2.3 + i) * 0.7); } for (j = 8; j >= 0; j--) g.lineTo(2 + j * 1.3 * q, -6 + i * 3.2 + sin(j * 2.3 + i) * 0.7); g.fill(); }      // 낙서 같은 물결 줄 (읽히지 않는다)
    var px = 2 + 10.4 * u01(w * 5 - min(4, Math.floor(w * 5))), py = -7 + min(4, Math.floor(w * 5)) * 3.2; g.fillStyle = LI.pen; seg(g, px, py, px + 6, py - 9, 1.4); g.fillStyle = LI.ink; seg(g, px, py, px + 1.5, py - 2.2, 1.4);      // 펜
  });
  g.globalAlpha = 1;
} });

X.kind('light_ecg', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0] - 18, y = t[1] - 30, a = f > 0.75 ? (1 - f) / 0.25 : 1, sh = u01(f / 0.6) * 36, flat = f > 0.45, i, px = x, py = y;
  g.globalAlpha = a * 0.55; g.fillStyle = LI.ink; g.fillRect(x - 2, y - 9, 40, 16);
  g.globalAlpha = a; g.fillStyle = flat ? LI.page : LI.red;
  for (i = 1; i <= 18; i++) { var xx = i * 2; if (xx > sh) break; var k = i % 9, yy = flat && i > 9 ? 0 : (k === 4 ? -7 : k === 5 ? 5 : k === 3 ? -2 : 0); seg(g, px, py, x + xx, y + yy, 1.2); px = x + xx; py = y + yy; }
  g.globalAlpha = 1;
} });
function light(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.36; wait(sid, T);
  reg(sid, big, 'light', function (c) {
    var t = tgt(c); c.dim(T + 1.2).castPose(LI.red).pose('sink', 0.2, 2).sfx('curse');
    c.fx('light_note', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, tq: T / (T + 0.9), dur: T + 0.9 });
    c.fx('light_ecg', { tid: t.id, lx: t.x, ly: t.y, dur: T + 1.2 });
  }, function (c) {
    var t = tgt(c);
    c.boom('curse').shake(big ? 0.32 : 0.22).stop(big ? 0.1 : 0.07).light(t.x, t.y, 30, LI.red, 0.6, 0.4).flash(LI.ink, 0.06);
    c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 20 : 15, a: 0.55, c: LI.ink, c2: LI.red, dur: 1.6 });
    c.burst(t.x, t.y - 0.5, [LI.ink, LI.red, LI.page], 8, { spd: 30, up: 30, life: 0.6, size: 2 });
    if (big) for (var i = 0; i < (c.lite ? 3 : 6); i++) c.fx('hisoka_card', { x: c.ux, y: c.uy, x1: c.ux + (i - 2.5) * 0.9, y1: c.uy - 1 - hs(i, 3) * 0.6, blank: 1, dur: 0.6 });      // 찢긴 빈 쪽들이 쓴 이 위로 흩날린다 (카드 틀을 무늬 없이 빌린다)
  });
}
light('w_light', false); light('w_light_x', true);


var PA = { b: '#8ac8ff', core: '#ffffff', deep: '#1a2a6a', bone: '#e8f4ff', glow: '#4a8aff' };

X.kind('palp_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), a = f > 0.88 ? (1 - f) / 0.12 : min(1, f * 8), sd = V.calmN ? 5 : Math.floor(time * 20), h, j, tx = t[0], ty = t[1] - 8;
  for (h = -1; h <= 1; h += 2) { var hx = x + h * 7, hy = y - 12;
    g.globalAlpha = a * 0.3; g.fillStyle = PA.glow; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 9);
    g.globalAlpha = a; g.fillStyle = PA.b; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 4.2); g.fillStyle = PA.core; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 1.8);      // 굵은 심지
    g.fillStyle = PA.b; g.beginPath(); for (j = 0; j < (p.big ? 5 : 4); j++) { var q = 0.2 + j * 0.15, bx = hx + (tx - hx) * q, by = hy + (ty - hy) * q; bolt1(g, bx, by, bx + (hs(j, sd + h) - 0.5) * 40, by + (hs(j + 3, sd) - 0.3) * 34, 4, 4, sd + j, 0.7); } g.fill(); }      // 가는 가지
  g.fillStyle = PA.b; g.globalAlpha = a * 0.8; g.beginPath(); if (p.to) for (j = 0; j < p.to.length; j++) { var w = V.vu && V.vu[p.to[j]]; if (w) bolt1(g, tx, ty, w.x * 16 + 8, w.y * 16 - 4, 4, 5, sd + j * 3, 1.4); } g.fill();      // 각성: 둘레로 번진다
  g.globalAlpha = 1;
} });

X.kind('palp_bone', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] - 22, a = f < 0.5 ? 1 : (1 - f) * 2, S = p.big ? 1.3 : 1.15, sd = V.calmN ? 3 : Math.floor(time * 24), i, s;
  frame(g, x, y, 0, function () {
    g.scale(S, S); g.globalAlpha = a * 0.8; g.fillStyle = PA.deep; disc(g, 0, -12, 10, 11); g.fill(); poly(g, [-12, -2, 12, -2, 10, 18, 0, 22, -10, 18]);      // 머리와 몸통의 검푸른 그림자 (허리 아래는 없다)
    g.globalAlpha = a; g.fillStyle = PA.bone; g.beginPath(); disc(g, 0, -14, 7.4, 7, 1); poly(g, [-5.6, -11, 5.6, -11, 4.2, -4, -4.2, -4], 1); g.fill();      // 머리뼈와 턱
    g.fillStyle = PA.deep; g.beginPath(); disc(g, -2.9, -13.5, 2.2, 2.5, 1); disc(g, 2.9, -13.5, 2.2, 2.5, 1); poly(g, [0, -11.4, 1, -9.4, -1, -9.4], 1); for (i = -2; i <= 2; i++) g.rect(i * 1.6 - 0.4, -7, 0.8, 2.4); g.fill();      // 눈구멍 · 코 · 이 사이
    g.lineCap = 'round'; g.strokeStyle = PA.bone;
    g.lineWidth = 2; g.beginPath(); g.moveTo(0, -3); g.lineTo(0, 16); for (s = -1; s <= 1; s += 2) { g.moveTo(0, -1.5); g.lineTo(s * 7, -2); g.lineTo(s * 13, -10); g.lineTo(s * 17, -20); } g.stroke();      // 등뼈 · 빗장뼈 · 벌린 두 팔
    g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 4; i++) for (s = -1; s <= 1; s += 2) { var ry = 1.5 + i * 3.3; g.moveTo(0, ry); g.quadraticCurveTo(s * (10 - i), ry - 1, s * (8 - i * 0.8), ry + 3); } g.stroke();      // 굽은 갈비뼈 네 쌍
    g.lineWidth = 1; g.beginPath(); for (s = -1; s <= 1; s += 2) for (i = 0; i < 4; i++) { var an = -PI / 2 + s * (0.1 + i * 0.32); g.moveTo(s * 17, -20); g.lineTo(s * 17 + cos(an) * 6 * s * s, -20 + sin(an) * 6); } g.stroke();      // 손가락뼈
    g.globalAlpha = a * 0.85; g.fillStyle = PA.b; g.beginPath(); for (i = 0; i < 3; i++) bolt1(g, (i - 1) * 6, 16, (i - 1) * 9 + (hs(i, sd) - 0.5) * 8, 32, 3, 3, sd + i * 5, 1.2); g.fill();      // 허리 아래는 번개에 흐려진다
    g.lineCap = 'butt';
  });
  g.globalAlpha = 1;
} });
function palp(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'palpatine', function (c) { c.dim(B[2] + 0.7).castPose(PA.b).pose('rise', B[0], 2).sfx('zap'); }, function (c, i) {
    var t = tgt(c), last = i === B.length - 1;
    if (i === 0) { var to = []; if (big) c.near(t.x, t.y, 2, function (x, y, k, u) { if (u && u.id !== t.id) to.push(u.id); }, 4); c.fx('palp_storm', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, big: big, to: to, dur: B[2] - B[0] + 0.3 }); c.light(c.ux, c.uy - 0.6, 30, PA.b, 0.5, B[2] - B[0] + 0.3); }
    if (i === 0 || last) c.fx('palp_bone', { tid: t.id, lx: t.x, ly: t.y, big: big, dur: last ? 0.3 : 0.2 });      // 번쩍임은 처음과 끝, 두 번만
    c.boom('zap').shake(last ? (big ? 0.42 : 0.32) : 0.16).stop(last ? 0.08 : 0.03).light(t.x, t.y, last ? 48 : 30, PA.b, last ? 0.85 : 0.5, 0.25);
    c.burst(t.x, t.y - 0.4, [PA.b, PA.core, PA.deep], last ? 12 : 6, { spd: 80, up: 30, life: 0.4, size: 2 });
    if (last) { c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 40 : 30, w: 3, c: PA.b, dust: PA.deep, dur: 0.4 }); c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 26 : 20, n: 7, c: PA.b, dur: 2 }); }
  });
}
palp('w_palpatine', false); palp('w_palpatine_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }

function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}

function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}

function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }

function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}



var SH = { ice: '#a8e4ff', pale: '#effbff', deep: '#3a7ac8', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', core: '#7a1608' };
function spike(g, h, w, a) { g.globalAlpha = a; g.fillStyle = SH.deep; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 0.2, -h); g.lineTo(w * 0.5, -h * 0.55); g.lineTo(w, 0); g.fill(); g.fillStyle = SH.ice; g.beginPath(); g.moveTo(-w * 0.6, 0); g.lineTo(-w * 0.2, -h * 0.95); g.lineTo(w * 0.3, -h * 0.5); g.lineTo(w * 0.5, 0); g.fill(); g.fillStyle = SH.pale; g.beginPath(); g.moveTo(-w * 0.3, -h * 0.2); g.lineTo(-w * 0.2, -h * 0.9); g.lineTo(0, -h * 0.3); g.fill(); }
X.kind('shoto_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리를 가로지르는 벽: 한쪽은 얼음 가시, 한쪽은 불길
  var up = out(f * 5), dn = f < 0.65 ? 1 : 1 - (f - 0.65) / 0.35, k = V.calmN ? 0 : time * 16, i, n = p.lean ? 6 : 10;
  for (i = n - 1; i >= 0; i--) { var t = (i / (n - 1) - 0.5) * 2, h = (p.h - abs(t) * 14) * up * (0.8 + hs(i, 3) * 0.4) * dn, X0 = x + t * p.w, Y0 = y + 4 + (i % 2) * 3;
    frame(g, X0, Y0, 0, function () { if (t * p.s < 0) spike(g, h, 6, 1); else { tongue(g, h * 1.1, 8, SH.core, 0.6, sin(k + i) * 3); tongue(g, h, 6, SH.red, 1, sin(k + i) * 3); tongue(g, h * 0.6, 3.5, SH.yel, 1, 0); } }); }
  g.globalAlpha = 1;
} });
X.kind('shoto_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼린 공기의 둥근 지붕 → 불이 안에서 터져 조각이 흩어진다
  var el = f * p.dur, R = p.r * out(el / 0.4), br = u01((el - p.tb) / 0.4), i;
  if (br <= 0) { g.globalAlpha = 0.35; g.fillStyle = SH.ice; g.beginPath(); g.ellipse(x, y + 2, R, R * 0.8, 0, PI, 0); g.fill(); g.globalAlpha = 0.9; g.strokeStyle = SH.pale; g.lineWidth = 1.5; g.stroke();
    for (i = 0; i < 6; i++) { var t = PI + PI * (i + 0.5) / 6; g.beginPath(); g.moveTo(x, y + 2 - R * 0.8); g.lineTo(x + cos(t) * R, y + 2 + sin(t) * R * 0.8); g.stroke(); } }
  else for (i = 0; i < (p.lean ? 8 : 14); i++) { var t = PI + PI * hs(i, 4), d = R * (0.7 + br * 1.4 * (0.6 + hs(i, 7))); frame(g, x + cos(t) * d, y + 2 + sin(t) * d * 0.8 + br * br * 20, br * 6 + i, function () { spike(g, 9, 3, 1 - br); }); }
  g.globalAlpha = 1;
} });
function shoto(sid, big) {
  ult(sid, big, 'shoto', { col: big ? SH.org : SH.ice, pose: 'hop', snd: 'freeze',
    mark: function (c, e) {
      var a = Math.atan2(c.cy - c.uy, c.cx - c.ux);
      c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, c.cx, c.cy) * 16, w: 2, c: SH.ice, c2: SH.pale, grow: e.dur, dur: 2 });
      if (big) c.fx('shoto_dome', { x: c.cx, y: c.cy, r: 34, tb: e.dur, lean: c.lite, dur: e.dur + 0.5 });
      else c.fx('stain', { x: c.cx, y: c.cy + 0.3, r: 30, c: SH.deep, dur: e.dur + 1.2 });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, a = Math.atan2(y - c.uy, x - c.ux);
      if (big) { c.boom('boom').shake(0.45).stop(0.08).flash(SH.yel, 0.08).fx('shock', { x: x, y: y, r: 60, c: SH.org, c2: SH.ice, w: 3, dur: 0.6 }); c.fx('shoto_wall', { x: x, y: y, a: a, s: c.s, w: 40, h: 34, lean: c.lite, dur: 0.9 }); c.burst(x, y - 0.4, [SH.org, SH.yel, SH.pale, SH.ice], 22, { spd: 70, up: 40, life: 0.7 }); c.fx('stain', { x: x, y: y + 0.3, r: 40, c: '#8a8a92', dur: 1.2 }); }
      else { c.boom('iceBreak').shake(0.28).stop(0.05); c.fx('shoto_wall', { x: x, y: y, a: a, s: c.s, w: 34, h: 30, lean: c.lite, dur: 1.0 }); c.burst(x, y - 0.3, [SH.ice, SH.pale, SH.org], 12, { spd: 50, up: 30, life: 0.5 }); }
      c.light(x, y, 50, big ? SH.org : SH.ice, 0.8, 0.45);
    } });
}
shoto('w_shoto', false); shoto('w_shoto_x', true);


var EN = { deep: '#8a1a08', red: '#ff4a1a', org: '#ffa02a', yel: '#ffe680' };
var MAN = [[[-6, -6], [4, -7], [6, 0], [-2, 4], [-10, 2]], [[2, -6], [15, -4], [15, 0], [3, -1]], [[-3, -5], [-12, -10], [-13, -7], [-4, -2]], [[-8, 0], [-21, -3], [-23, 1], [-9, 5]], [[-6, 2], [-18, 6], [-19, 10], [-4, 6]]];
function man(g, k, sw) {      // 주먹을 앞세워 날아가는 사람 (앞이 +x): 붉은 테 · 주황 몸 · 노란 속
  [[1.15, EN.deep, 0.85], [1, EN.red, 1], [0.72, EN.org, 1], [0.42, EN.yel, 1]].forEach(function (L) {
    g.save(); g.scale(k * L[0], k * L[0]); g.globalAlpha = L[2]; g.fillStyle = L[1]; MAN.forEach(function (P) { pg(g, P); g.fill(); });
    g.beginPath(); g.arc(4, -10, 4.4, 0, TAU); g.moveTo(21, -2); g.arc(17, -2, 4, 0, TAU); g.fill(); g.restore(); });
  for (var i = 0; i < 3; i++) frame(g, -12 * k, (i - 1) * 4 * k, -PI / 2 + sw * 0.15, function () { tongue(g, 16 * k * (1 - i * 0.12), 3 * k, i % 2 ? EN.red : EN.org, 0.9, sw * 3); });
  g.globalAlpha = 1;
}
X.kind('en_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 웅크린 불덩이 → 날아가는 불사람 → 끝에서 하늘로
  var el = f * p.dur, k = p.m ? 1.7 : 1.3, sw = V.calmN ? 0 : sin(time * 30), q, i;
  if (el < p.t0) { q = out(el / p.t0); dot(g, x, y - 8, 9 * k * q, EN.deep, 0.7); for (i = 0; i < 10; i++) frame(g, x, y - 8, i * TAU / 10 + time * 3, function () { tongue(g, 12 * k * q, 3 * k, i % 2 ? EN.red : EN.org, 1, sw * 2); }); dot(g, x, y - 8, 6 * k * q, EN.yel, 1); g.globalAlpha = 1; return; }
  var d = p.len * u01((el - p.t0) / (p.t1 - p.t0)), up = out(u01((el - p.t1) / (p.t2 - p.t1))), ex = x + cos(p.a) * d, ey = y - 8 + sin(p.a) * d;
  if (el > p.t2) return;
  frame(g, ex, ey - up * p.h, up > 0 ? -PI / 2 : p.a, function () { if (cos(p.a) < 0 && !up) g.scale(1, -1); man(g, k, sw); });
} });
X.kind('en_sun', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 터지는 해: 흰 속 · 노란 몸 · 돌아가는 햇살
  var R = p.r * out(f * 4), a = f < 0.5 ? 1 : (1 - f) / 0.5, i, cy = y - 8 - p.h;
  frame(g, x, cy, V.calmN ? 0 : f * 1.5, function () { g.globalAlpha = a; g.fillStyle = EN.org; g.beginPath();
    for (i = 0; i < 24; i++) { var t = i * TAU / 24, r = i % 2 ? R * 1.05 : R * (1.5 + (i % 4 ? 0 : 0.35)); g.lineTo(cos(t) * r, sin(t) * r); } g.fill(); });
  dot(g, x, cy, R * 0.9, EN.red, a * 0.5); dot(g, x, cy, R * 0.8, EN.yel, a); dot(g, x, cy, R * 0.5, W, a); g.globalAlpha = 1;
} });
function endeavor(sid, big) {
  var T = big ? [0.5, 0.92, 1.3] : [0.32, 0.62, 0.95];
  ult(sid, big, 'endeavor', { col: EN.org, pose: 'sink', snd: 'fireRoar',
    combo: { beats: big ? [0.6, 0.7, 0.8, 0.9, 1.35] : [0.4, 0.5, 0.6, 1], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.8], k: 1.52, push: big ? [4] : [3], desc: (DS.SKILLS[sid] || { desc: '' }).desc.replace(/(직선 \d칸)에/, big ? '$1을 다섯 번 쓸어 모두 더해' : '$1을 네 번 들이받아 모두 더해') },
    cast: function (c, B, L) {
      var len = c.tiles.length * 16; c.pose('sink', T[0], 4);
      c.fx('en_man', { x: c.ux, y: c.uy, a: c.ang, len: len, t0: T[0], t1: T[1], t2: T[2], h: big ? 50 : 40, m: big ? 1 : 0, dur: T[2] + 0.05 });
      c.fx('emit', { x: c.ux, y: c.uy, rate: 16, n: 2, dur: T[0], cols: [EN.yel, EN.org, EN.red], o: { spd: 20, up: 40, grav: -30, life: 0.5, size: 2 } });
      c.at(T[0], function () { c.sfx('fireRoar').lunge(); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: c.ang, len: len, w: 3, c: EN.red, c2: EN.yel, grow: T[1] - T[0], dur: 1.6 }); });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [EN.yel, EN.org, EN.red], last ? 5 : 3, { spd: 50, up: 30, life: 0.45 }); }, 8);
      if (!last) { c.sfx('emberPop').shake(0.14); return; }
      var n = c.tiles.length, ex = c.ux + c.dx * n, ey = c.uy + c.dy * n;
      c.fx('en_sun', { x: ex, y: ey, r: big ? 26 : 19, h: big ? 50 : 40, dur: big ? 1 : 0.8 });
      c.boom('boom').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.05).flash(EN.yel, big ? 0.1 : 0.07).light(ex, ey - 2.5, big ? 80 : 60, EN.yel, 0.9, 0.6);
      c.burst(ex, ey - 2.8, [W, EN.yel, EN.org], big ? 20 : 12, { spd: 90, up: 10, grav: 60, life: 0.7 });
    } });
}
endeavor('w_endeavor', false); endeavor('w_endeavor_x', true);



var RU = { w: '#ffffff', pale: '#e4f0ff', ice: '#b4d4f4', deep: '#5a7ab0' };
X.kind('rukia_veil', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 색이 빠지는 땅 + 발밑에서 적에게 번지는 서리 길
  var el = f * p.dur, a = u01(el / 0.35) * (1 - u01((el - p.tb - 0.6) / 0.5)), q = out(u01(el / p.tb)), ex = x + (p.ex - x) * q, ey = y + (p.ey - y) * q;
  g.globalAlpha = a * (p.m ? 0.55 : 0.42); g.fillStyle = RU.pale; g.fillRect(x - 300, y - 220, 600, 440);
  g.globalAlpha = a; g.strokeStyle = RU.w; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); g.lineWidth = 1; g.strokeStyle = RU.ice; g.beginPath();
  for (var i = 1; i < 9; i++) { var bx = x + (ex - x) * i / 9, by = y + (ey - y) * i / 9, s = i % 2 ? 1 : -1; g.moveTo(bx, by); g.lineTo(bx + 5, by + s * 6); } g.stroke(); g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
X.kind('rukia_flower', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 송이 큰 얼음꽃: 피고 → 금이 가고 → 조각이 떨어진다
  var el = f * p.dur, op = out(el / 0.16), cr = u01((el - 0.45) / 0.2), br = u01((el - 0.7) / 0.5), R = p.r * op, n = p.lean ? 6 : 9, i, j;
  for (j = 0; j < (p.m ? 2 : 1); j++) for (i = 0; i < n; i++) { var t = (i + j * 0.5) * TAU / n, d = br * R * (0.6 + hs(i, 3) * 0.5), fall = br * br * 26;
    g.save(); g.translate(x + cos(t) * d, y + sin(t) * d * 0.5 + fall); g.scale(1, 0.5); g.rotate(t + PI / 2 + br * hs(i, 7) * 2); g.globalAlpha = (1 - br) * 0.9; g.fillStyle = j ? RU.pale : RU.ice; petal(g, R * (1 - j * 0.3), R * 0.26); g.fill(); g.strokeStyle = RU.w; g.lineWidth = 1.5; g.stroke();
    if (cr && !j) { g.strokeStyle = RU.deep; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -R * 0.15); g.lineTo(R * 0.08 * cr, -R * 0.45 * cr); g.lineTo(-R * 0.05, -R * 0.75 * cr); g.stroke(); } g.restore(); }
  for (i = 0; i < 5; i++) { var b = -PI / 2 + (i - 2) * 0.42; frame(g, x + (i - 2) * 3 * br * 4, y + br * br * 30, b + PI / 2 + br * (i - 2), function () { g.globalAlpha = 1 - br; g.fillStyle = i % 2 ? RU.pale : RU.w; petal(g, R * 0.7 * (1 - abs(i - 2) * 0.15), R * 0.2); g.fill(); g.strokeStyle = RU.ice; g.lineWidth = 1; g.stroke(); }); }
  dot(g, x, y - R * 0.12, R * 0.12, RU.w, 1 - br); g.globalAlpha = 1;
} });
function rukia(sid, big) {
  ult(sid, big, 'rukia', { col: RU.w, pose: 'lunge', snd: 'frost',
    mark: function (c, e) {
      c.fx('rukia_veil', { x: c.ux, y: c.uy + 0.2, ex: c.cx * 16 + 8, ey: c.cy * 16 + 7, m: big ? 1 : 0, tb: e.dur, dur: e.dur + 1.2 }); c.wash(RU.w, 0.1, e.dur + 1);
      if (big) c.fx('emit', { x: c.cx, y: c.cy - 3, rate: 14, n: 1, dur: e.dur + 1, cols: [RU.w, RU.pale], o: { spd: 6, up: -8, grav: 10, life: 1.4, size: 1.6 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.sfx('freeze').light(x, y, 60, RU.pale, 0.7, 0.8);
      c.fx('rukia_flower', { x: x, y: y + 0.3, r: big ? 46 : 36, m: big ? 1 : 0, lean: c.lite, dur: 1.25 });
      c.at(0.7, function () { c.sfx('iceBreak'); c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [RU.w, RU.pale, RU.ice], 4, { spd: 24, up: 10, grav: 60, life: 0.7 }); }, 6); });
    } });
}
rukia('w_rukia', false); rukia('w_rukia_x', true);



var EL = { face: '#bff4ff', side: '#6ccce8', edge: '#ffffff', deep: '#2a7aa8', snow: '#f4fdff' };
function tower(g, w, h, a) {      // 좁은 탑 몸 + 뾰족한 지붕. 왼쪽은 밝고 오른쪽은 그늘
  g.globalAlpha = a; g.fillStyle = EL.side; g.fillRect(-w, -h, w * 2, h); g.fillStyle = EL.face; g.fillRect(-w, -h, w, h);
  g.beginPath(); g.moveTo(-w - 1.5, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(w + 1.5, -h); g.fillStyle = EL.side; g.fill(); g.beginPath(); g.moveTo(-w - 1.5, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(0, -h); g.fillStyle = EL.face; g.fill();
  g.strokeStyle = EL.edge; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(w, -h); g.lineTo(w, 0); g.stroke();
  g.fillStyle = EL.deep; g.fillRect(-0.8, -h * 0.7, 1.6, 3);
}
X.kind('elsa_flake', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 피는 눈꽃 무늬
  var q = out(f * 3), a = f < 0.7 ? 0.9 : (1 - f) / 0.3 * 0.9, R = p.r * q, i;
  g.globalAlpha = a; g.strokeStyle = EL.face; g.lineWidth = 1.3; g.beginPath();
  for (i = 0; i < 6; i++) { var t = i * TAU / 6 + (V.calmN ? 0 : time * 0.6), cx = cos(t), sy = sin(t) * 0.45; g.moveTo(x, y); g.lineTo(x + cx * R, y + sy * R); g.moveTo(x + cx * R * 0.55, y + sy * R * 0.55); g.lineTo(x + cos(t + 0.45) * R * 0.8, y + sin(t + 0.45) * R * 0.36); g.moveTo(x + cx * R * 0.55, y + sy * R * 0.55); g.lineTo(x + cos(t - 0.45) * R * 0.8, y + sin(t - 0.45) * R * 0.36); }
  g.stroke(); g.globalAlpha = 1;
} });
X.kind('elsa_castle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼음 성: 가운데가 높고 둘레로 낮아지는 탑들, 각성은 벽과 첨탑 눈꽃
  var up = out(f * 4.5), dn = u01((f - 0.55) / 0.45), T = p.m ? [[-30, 18, 3.5], [30, 18, 3.5], [-20, 26, 4], [20, 26, 4], [-10, 36, 4.5], [10, 36, 4.5], [0, 50, 5.5]] : [[-22, 16, 3.5], [22, 16, 3.5], [-11, 24, 4], [11, 24, 4], [0, 34, 5]], i;
  if (p.m) { g.globalAlpha = 0.6 * (1 - dn); g.fillStyle = EL.side; g.fillRect(x - 34, y - 12 * up, 68, 12 * up); g.fillStyle = EL.face; g.fillRect(x - 34, y - 12 * up, 68, 3); }
  for (i = 0; i < T.length; i++) { var t = T[i], h = t[1] * up * (1 - dn * 0.6); frame(g, x + t[0] + dn * t[0] * 0.3, y + 2 + dn * dn * 10, dn * (t[0] / 30), function () { tower(g, t[2], h, 0.72 * (1 - dn)); }); }
  if (p.m && !dn) frame(g, x, y - 50 * up - 22, time, function () { g.globalAlpha = up; g.strokeStyle = EL.edge; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 6; i++) { var t = i * TAU / 6; g.moveTo(0, 0); g.lineTo(cos(t) * 7, sin(t) * 7); } g.stroke(); });
  g.globalAlpha = 1;
} });
function elssa(sid, big) {
  ult(sid, big, 'elssa', { col: EL.face, pose: 'shake', snd: 'freeze',
    mark: function (c, e) {
      c.fx('elsa_flake', { x: c.cx, y: c.cy + 0.2, r: big ? 34 : 26, dur: e.dur + 0.9 });
      c.fx('emit', { x: c.cx, y: c.cy, rate: 18, n: 1, dur: e.dur, cols: [EL.snow, EL.face], o: { spd: 30, up: 30, grav: -4, life: 0.6, size: 1.6 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('iceBreak').shake(big ? 0.4 : 0.25).stop(big ? 0.07 : 0.04).light(x, y - 1, 60, EL.face, 0.8, 0.6);
      c.fx('elsa_castle', { x: x, y: y + 0.3, m: big ? 1 : 0, dur: big ? 1.3 : 1.05 });
      c.burst(x, y - 0.3, [EL.snow, EL.face, EL.side], big ? 20 : 12, { spd: 60, up: 26, life: 0.6 });
      if (big) c.flash(EL.face, 0.08).fx('shock', { x: x, y: y, r: 54, c: EL.face, c2: EL.edge, w: 2, dur: 0.5 });
    } });
}
elssa('w_elssa', false); elssa('w_elssa_x', true);


var MG = { iron: '#8a92a0', lite: '#d8e0ea', dark: '#3a404c', field: '#c86ae8', spark: '#bfe6ff' };
X.kind('mag_field', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 자석의 결: 몸에서 나가 다시 돌아오는 굽은 줄들
  var a = env(f, 0.15, 0.3) * 0.75, q = out(f * 3), ph = V.calmN ? 0 : time * 2, i;
  g.strokeStyle = MG.field; g.lineWidth = 1.4;
  for (i = 0; i < 6; i++) { var r = p.r * (0.45 + (i >> 1) * 0.28) * q, s = i % 2 ? 1 : -1; g.globalAlpha = a * (0.6 + 0.4 * sin(ph + i)); g.beginPath(); g.ellipse(x + s * r, y, r, r * 0.42, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mag_orbit', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠서 도는 쇠붙이 → p.tf 초에 바깥으로
  var el = f * p.dur, rise = out(el / 0.3), fl = u01((el - p.tf) / 0.35), n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + el * (V.calmN ? 1 : 3.2) * (p.m && i % 2 ? -1 : 1), R = p.r * (0.7 + hs(i, 2) * 0.4) * (1 + fl * 2.2), ox = x + cos(t) * R, oy = y + sin(t) * R * 0.45 - 12 * rise + fl * fl * 8, big = p.m && i % 3 === 0;
    frame(g, ox, oy, t * 2 + i, function () { g.globalAlpha = (1 - fl) * rise; g.fillStyle = MG.dark;
      if (big) { g.fillRect(-11, -2.5, 22, 5); g.fillStyle = MG.iron; g.fillRect(-11, -1, 22, 2); g.fillStyle = MG.lite; g.fillRect(-11, -2.5, 22, 1); }
      else if (i % 2) { g.fillRect(-5.5, -3, 11, 6); g.fillStyle = MG.iron; g.fillRect(-4.5, -1.5, 9, 3); g.fillStyle = MG.lite; g.fillRect(-5.5, -3, 11, 1.2); }
      else { g.beginPath(); for (var k = 0; k < 6; k++) g.lineTo(cos(k * 1.047) * 4.5, sin(k * 1.047) * 4.5); g.fill(); dot(g, 0, 0, 1.8, MG.lite, (1 - fl) * rise); } }); }
  g.globalAlpha = 1;
} });
function magneto(sid, big) {
  ult(sid, big, 'magneto', { col: MG.field, pose: 'shake', snd: 'zap',
    combo: { beats: big ? [0.35, 0.55, 0.75, 1.1] : [0.35, 0.6, 1], w: big ? [1, 1, 1, 1.8] : [1, 1, 1.6], k: big ? 1.35 : 1.3, push: big ? [2, 3] : [1, 2] },
    cast: function (c, B, L) {
      c.fx('mag_field', { x: c.ux, y: c.uy + 0.2, r: big ? 46 : 38, dur: B[L] + 0.5 });
      c.fx('mag_orbit', { x: c.ux, y: c.uy, r: big ? 34 : 28, m: big ? 1 : 0, tf: B[L] - 0.08, lean: c.lite, dur: B[L] + 0.4 });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [MG.lite, MG.spark, MG.iron], last ? 6 : 3, { spd: last ? 70 : 40, up: 20, life: 0.35 }); }, 8);
      c.sfx(last ? 'shieldSlam' : 'zap').shake(last ? (big ? 0.42 : 0.3) : 0.12);
      if (last) { c.stop(big ? 0.08 : 0.05).light(c.ux, c.uy, 60, MG.field, 0.7, 0.4).fx('shock', { x: c.ux, y: c.uy, r: big ? 60 : 48, c: MG.field, c2: MG.lite, w: 2, dur: 0.5 }); if (big) c.flash(MG.spark, 0.06); }
    } });
}
magneto('w_magneto', false); magneto('w_magneto_x', true);



var WA = { red: '#e8203c', deep: '#7a0a24', pink: '#ff7a9a', rock: '#6a5a50', rockL: '#9a8a7a' };
X.kind('wanda_aura', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸 둘레를 도는 붉은 안개 자락
  var a = env(f, 0.15, 0.25), k = V.calmN ? 0 : time * 4, i;
  for (i = 0; i < 6; i++) { var t = i * TAU / 6 + k, r = 11 + sin(k * 1.3 + i) * 2; g.globalAlpha = a * 0.7; g.strokeStyle = i % 2 ? WA.red : WA.pink; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y - 8, r, r * 0.6, 0, t, t + 1.4); g.stroke(); }
  dot(g, x - 6, y - 9, 3, WA.pink, a); dot(g, x + 6, y - 9, 3, WA.pink, a); g.globalAlpha = 1;
} });
X.kind('wanda_vine', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 구불거리며 적에게 닿는 붉은 줄기
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - 6 - (y - 8), go = out(f * 5), a = f < 0.6 ? 1 : (1 - f) / 0.4, k = V.calmN ? 0 : time * 14, j, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 1 : 0.5); g.strokeStyle = w ? WA.red : WA.deep; g.lineWidth = w ? 1.6 : 4; g.beginPath();
    for (j = 0; j <= 10; j++) { var q = j / 10 * go, s = sin(q * 9 + k + p.sd) * 5 * (1 - q * 0.6); g.lineTo(x + dx * q - dy * s / 40, y - 8 + dy * q + dx * s / 40); } g.stroke(); }
  if (go >= 1) dot(g, t[0], t[1] - 6, 4 * (1 - f) + 1, WA.pink, a); g.globalAlpha = 1;
} });
X.kind('wanda_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 거꾸로 떠오른 돌들 → p.tf 초에 떨어진다
  var el = f * p.dur, up = out(el / 0.4), dn = u01((el - p.tf) / 0.18), n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var t = hs(i, 3) * TAU, R = p.r * (0.4 + hs(i, 6) * 0.6), h = (22 + hs(i, 8) * 16) * up * (1 - dn) + (V.calmN ? 0 : sin(time * 3 + i) * 1.5), s = 5 + hs(i, 4) * 4;
    frame(g, x + cos(t) * R, y + sin(t) * R * 0.45 - h, PI + hs(i, 5) * 0.6, function () { g.globalAlpha = 1 - u01((el - p.tf - 0.2) / 0.3); g.fillStyle = WA.rock; g.beginPath(); g.moveTo(-s, 0); g.lineTo(-s * 0.6, -s); g.lineTo(s * 0.5, -s * 1.1); g.lineTo(s, -s * 0.2); g.lineTo(s * 0.4, s * 0.5); g.fill(); g.fillStyle = WA.rockL; g.fillRect(-s * 0.5, -s * 0.9, s, 1.2); g.strokeStyle = WA.red; g.lineWidth = 0.8; g.stroke(); }); }
  g.globalAlpha = 1;
} });
function wanda(sid, big) {
  ult(sid, big, 'wanda', { col: WA.red, pose: 'shake', snd: 'dark',
    combo: { beats: big ? [0.3, 0.5, 0.7, 1.05] : [0.3, 0.55, 0.85], w: big ? [1, 1, 1, 1.8] : [1, 1, 1.5], k: big ? 1.59 : 1.54, push: big ? [2, 3] : [1, 2] },
    cast: function (c, B, L) {
      c.fx('wanda_aura', { x: c.ux, y: c.uy, dur: B[L] + 0.3 });
      if (big) c.fx('wanda_rock', { x: c.ux, y: c.uy, r: 46, tf: B[L], lean: c.lite, dur: B[L] + 0.6 });
    },
    beat: function (c, i, last) {
      var ids = (c.ids || []).slice(0, c.lite ? 3 : 5);
      ids.forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('wanda_vine', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], sd: i * 2 + j, dur: 0.35 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [WA.red, WA.pink], last ? 5 : 3, { spd: 40, up: 20, life: 0.4 }); }, 8);
      c.sfx(last ? 'curse' : 'dark').shake(last ? (big ? 0.42 : 0.28) : 0.1);
      if (last) { c.stop(0.06).light(c.ux, c.uy, 60, WA.red, 0.75, 0.45).fx('shock', { x: c.ux, y: c.uy, r: big ? 60 : 46, c: WA.red, c2: WA.pink, w: 3, dur: 0.5 }); if (big) { c.flash(WA.red, 0.08); c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 40, c: WA.deep, dur: 1 }); } }
    } });
}
wanda('w_wanda', false); wanda('w_wanda_x', true);


var TR = { org: '#ff9a2a', yel: '#ffd86a', red: '#e0541a', in: '#3a1a08' };
X.kind('toru_portal', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 서 있는 불티의 문: 열리고 → 빨리 돌며 쏟고 → 닫힌다
  var el = f * p.dur, op = out(el / p.tb) * (f < 0.75 ? 1 : (1 - f) / 0.25), R = p.r * op, cy = y - p.r - 2, k = (V.calmN ? 1 : 4) * el + (el > p.tb ? (el - p.tb) * 8 : 0), n = p.lean ? 16 : 28, i;
  if (R < 1) return; oval(g, x, cy, R * 0.55, R, TR.in, 0.35);
  for (var w = 0; w < 2; w++) { g.globalAlpha = op; g.strokeStyle = w ? TR.yel : TR.red; g.lineWidth = w ? 1.2 : 2.6; g.beginPath();
    for (i = 0; i < n; i++) { var t = i * TAU / n + k * (w ? 1 : -0.7), t2 = t + 0.16; g.moveTo(x + cos(t) * R * 0.55, cy + sin(t) * R); g.lineTo(x + cos(t2) * R * 0.62, cy + sin(t2) * R * 1.08); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('toru_mandala', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 겹겹이 서로 반대로 도는 땅의 만다라
  var a = env(f, 0.2, 0.3), q = out(f * 3), k = V.calmN ? 0 : time, R = p.r * q;
  frame(g, x, y, 0, function () {
    ring(g, R, TR.org, a, k, 12, 0.45); ring(g, R * 0.62, TR.yel, a, -k * 1.6, 8, 0.45); ring(g, R * 1.3, TR.red, a * 0.7, k * 0.6, 16, 0.45);
    g.globalAlpha = a; g.strokeStyle = TR.yel; g.lineWidth = 1; g.beginPath();
    for (var s = 0; s < 2; s++) for (var i = 0; i <= 4; i++) { var t = i * PI / 2 + s * PI / 4 - k * 0.8; g[i ? 'lineTo' : 'moveTo'](cos(t) * R * 0.85, sin(t) * R * 0.38); }
    g.stroke();
  });
  g.globalAlpha = 1;
} });
function toru(sid, big) {
  ult(sid, big, 'toru', { col: TR.org, pose: 'shake', snd: 'runeTick',
    mark: function (c, e) {
      c.fx('toru_portal', { x: c.cx, y: c.cy, r: big ? 22 : 18, tb: e.dur, lean: c.lite, dur: e.dur + 0.7 });
      if (big) c.fx('toru_mandala', { x: c.cx, y: c.cy + 0.2, r: 34, dur: e.dur + 1 });
      c.fx('emit', { x: c.ux, y: c.uy, rate: 14, n: 1, dur: e.dur, cols: [TR.yel, TR.org], o: { spd: 20, up: 20, life: 0.4, size: 1.4 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('magic').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.04).light(x, y - 1, 56, TR.org, 0.8, 0.5);
      c.burst(x, y - 1.2, [TR.yel, TR.org, TR.red], big ? 22 : 14, { spd: 80, up: 20, life: 0.5 });
      c.fx('shock', { x: x, y: y, r: big ? 52 : 40, c: TR.org, c2: TR.yel, w: 2, dur: 0.45 });
      if (big) c.flash(TR.yel, 0.07);
    } });
}
toru('w_toru', false); toru('w_toru_x', true);



var DB = { red: '#d8281c', deep: '#7a0a0a', gold: '#ffc23a', yel: '#fff0a0' };
function wing(g, fl, c, rim) {      // 어깨(0,0)에서 뒤로 펼친 넓은 날개. fl 1 = 위로, -1 = 아래로
  var P = [[0, 0], [-4, -16 * fl], [-14, -30 * fl], [-28, -34 * fl], [-24, -26 * fl], [-34, -24 * fl], [-26, -16 * fl], [-34, -12 * fl], [-20, -6 * fl], [-14, 2]];
  g.fillStyle = c; pg(g, P); g.fill(); g.strokeStyle = rim; g.lineWidth = 1.4; g.stroke();
}
function phoenix(g, fl, a) {      // 옆에서 본 불사조 (앞이 +x)
  g.globalAlpha = a; g.strokeStyle = DB.gold; g.lineWidth = 2.6; g.beginPath();
  for (var i = 0; i < 3; i++) { g.moveTo(-12, 1); g.quadraticCurveTo(-30, -2 + i * 5, -52 - i * 3, -8 + i * 9 + fl * 2); } g.stroke();
  for (i = 0; i < 3; i++) oval(g, -53 - i * 3, -8 + i * 9 + fl * 2, 4, 2.4, DB.yel, a);
  g.globalAlpha = a * 0.85; wing(g, fl * 0.8, DB.deep, DB.red); g.globalAlpha = a;
  g.fillStyle = DB.red; pg(g, [[16, -4], [8, -7], [-6, -5], [-14, 0], [-6, 4], [8, 3]]); g.fill();
  g.beginPath(); g.arc(15, -6, 4.5, 0, TAU); g.fill(); g.fillStyle = DB.gold; pg(g, [[12, -10], [6, -15], [9, -9]]); g.fill();
  g.beginPath(); g.moveTo(18, -8); g.quadraticCurveTo(25, -8, 23, -2); g.lineTo(19, -4); g.fill(); dot(g, 16, -7, 1, DB.deep, a);
  g.save(); g.translate(2, -3); wing(g, fl, DB.red, DB.gold); g.restore(); g.globalAlpha = 1;
}
X.kind('db_phx', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날갯짓하며 내려와 → 날개를 펴 감싸고 → (각성) 날아오른다
  var el = f * p.dur, k = p.m ? 1.5 : 1.2, q = u01(el / p.tb), e = q * q * (3 - 2 * q), up = p.m ? out(u01((el - p.tb - 0.45) / 0.5)) : 0, a = p.m ? 1 - u01((el - p.tb - 0.75) / 0.2) : 1 - u01((el - p.tb - 0.4) / 0.3);
  var px = x - p.s * 90 * (1 - e), py = y - 22 - 60 * (1 - e) * (1 - e) - up * 70, ang = el < p.tb ? p.s * 0.35 * (1 - e) : -up * p.s * 0.9;
  var fl = el < p.tb ? (V.calmN ? 0.6 : sin(el * 18)) : el < p.tb + 0.4 ? -1 + u01((el - p.tb) / 0.1) * 0.2 : (V.calmN ? 0.6 : sin(el * 16));
  frame(g, px, py, ang, function () { g.scale(p.s * k, k); phoenix(g, fl, a); });
} });
X.kind('db_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 감싼 자리에 도는 불의 고리
  var R = p.r * out(f * 6), a = f < 0.6 ? 1 : (1 - f) / 0.4, n = p.lean ? 8 : 14, k = V.calmN ? 0 : time * 2, i;
  g.globalAlpha = a * 0.8; g.strokeStyle = DB.gold; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, R, R * 0.42, 0, 0, TAU); g.stroke();
  for (i = 0; i < n; i++) { var t = i * TAU / n + k; frame(g, x + cos(t) * R, y + sin(t) * R * 0.42, 0, function () { tongue(g, 14 + sin(time * 20 + i) * 3, 4, DB.red, a, 0); tongue(g, 8, 2.2, DB.yel, a, 0); }); }
  g.globalAlpha = 1;
} });
function dumbledore(sid, big) {
  ult(sid, big, 'dumbledore', { col: DB.gold, pose: 'lunge', snd: 'swoosh',
    mark: function (c, e) { c.fx('db_phx', { x: c.cx, y: c.cy, s: c.s, m: big ? 1 : 0, tb: e.dur, dur: e.dur + (big ? 1 : 0.7) }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('fireRoar').shake(big ? 0.38 : 0.25).stop(big ? 0.07 : 0.04).light(x, y - 1, 60, DB.gold, 0.85, 0.6);
      c.fx('db_ring', { x: x, y: y + 0.3, r: 32, lean: c.lite, dur: 1 }); if (big) { c.fx('db_ring', { x: x, y: y + 0.3, r: 48, lean: 1, dur: 1.1 }); c.flash(DB.gold, 0.08); }
      c.burst(x, y - 0.5, [DB.yel, DB.gold, DB.red], big ? 18 : 12, { spd: 60, up: 40, life: 0.6 }); c.fx('stain', { x: x, y: y + 0.3, r: 28, c: DB.deep, dur: 1.2 });
    } });
}
dumbledore('w_dumbledore', false); dumbledore('w_dumbledore_x', true);



var GR = { red: '#c8141c', lite: '#ff5a4a', dark: '#14080a', roof: '#22181c', glow: '#ff3a2a' };
X.kind('gang_rope', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 활처럼 날아가는 밧줄 셋 (끝이 겨눈 자리)
  var q = out(f * 1.6), a = f < 0.7 ? 1 : (1 - f) / 0.3, i;
  g.strokeStyle = GR.red; g.lineWidth = 1.6; g.globalAlpha = a; g.beginPath();
  for (i = 0; i < 3; i++) { var ex = p.ex + (i - 1) * 10, ey = p.ey + (i - 1) * 3, mx = (x + ex) / 2, my = (y + ey) / 2 - 30 - i * 8; g.moveTo(x, y - 8);
    for (var j = 1; j <= 8; j++) { var u = j / 8 * q, v = 1 - u; g.lineTo(v * v * x + 2 * u * v * mx + u * u * ex, v * v * (y - 8) + 2 * u * v * my + u * u * ey); } }
  g.stroke(); g.globalAlpha = 1;
} });
X.kind('gang_knot', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 네 고리 매듭: 맺히고 → 조이고 → 풀려 사라진다
  var el = f * p.dur, q = out(u01((el - p.tb * 0.5) / (p.tb * 0.5))), ti = u01((el - p.tb) / 0.15), a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r * q * (1 - ti * 0.3), i;
  if (R < 1) return;
  for (var w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? GR.lite : GR.dark; g.lineWidth = w ? 1.4 : 3.4; g.beginPath();
    for (i = 0; i < 4; i++) { var t = i * PI / 2 + PI / 4; g.moveTo(x, y); g.ellipse(x + cos(t) * R * 0.55, y + sin(t) * R * 0.25, R * 0.5, R * 0.2, t, PI, PI * 3); }
    g.rect(x - R * 0.18, y - R * 0.08, R * 0.36, R * 0.16); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('gang_gate', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 저승 대문: 솟고 → 문짝이 열려 붉은 안 → 닫히며 가라앉는다
  var el = f * p.dur, up = out(el / 0.3) * (1 - u01((el - p.tb - 0.05) / 0.25)), op = u01((el - 0.2) / 0.2) * (1 - u01((el - p.tb) / 0.08)), H = 38 * up, W2 = 22, gy = y - 12;
  if (H < 2) return;
  g.fillStyle = GR.glow; g.globalAlpha = 0.45 * op; g.fillRect(x - W2 + 3, gy - H + 6, W2 * 2 - 6, H - 6);
  g.globalAlpha = 0.85; g.fillStyle = GR.dark; g.fillRect(x - W2, gy - H + 4, 4, H - 4); g.fillRect(x + W2 - 4, gy - H + 4, 4, H - 4);
  var dw = (W2 - 4) * (1 - op * 0.8); g.fillRect(x - W2 + 4, gy - H + 6, dw, H - 6); g.fillRect(x + W2 - 4 - dw, gy - H + 6, dw, H - 6);
  g.fillStyle = GR.roof; g.beginPath(); g.moveTo(x - W2 - 9, gy - H + 2); g.quadraticCurveTo(x - W2, gy - H + 4, x - W2 + 4, gy - H - 6); g.lineTo(x + W2 - 4, gy - H - 6); g.quadraticCurveTo(x + W2, gy - H + 4, x + W2 + 9, gy - H + 2); g.lineTo(x + W2 + 9, gy - H + 5); g.lineTo(x - W2 - 9, gy - H + 5); g.fill();
  g.fillStyle = GR.red; g.fillRect(x - W2 - 6, gy - H + 4, W2 * 2 + 12, 1.5); g.globalAlpha = 1;
} });
function gangrim(sid, big) {
  ult(sid, big, 'gangrim', { col: GR.red, pose: 'back', snd: 'hook',
    mark: function (c, e) {
      c.fx('gang_rope', { x: c.ux, y: c.uy, ex: c.cx * 16 + 8, ey: c.cy * 16 + 4, dur: e.dur + 0.3 });
      c.fx('gang_knot', { x: c.cx, y: c.cy + 0.2, r: big ? 34 : 28, tb: e.dur, dur: e.dur + 0.8 });
      if (big) c.fx('gang_gate', { x: c.cx, y: c.cy - 0.8, tb: e.dur, dur: e.dur + 0.35 });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'dark' : 'ward').shake(big ? 0.38 : 0.24).stop(big ? 0.08 : 0.05).light(x, y - 1, 50, GR.glow, 0.7, 0.45);
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [GR.lite, GR.red, '#2a0a0a'], 4, { spd: 30, up: 16, life: 0.45 }); }, 6);
      c.fx('shock', { x: x, y: y, r: big ? 48 : 36, c: GR.red, c2: GR.dark, w: 3, dur: 0.45 });
      if (big) c.flash(GR.dark, 0.1);
    } });
}
gangrim('w_gangrim', false); gangrim('w_gangrim_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }

function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }

function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }

function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }

function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }



var AO = { k: '#1a4a7a', m: '#4a9ad8', i: '#9ad8ff', p: '#eefaff' };
var ICE = [[-30, -18], [-8, -34], [26, -28], [34, -4], [24, 22], [-14, 28], [-34, 8]];
X.kind('sindbad_block', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, S = p.big ? 1.35 : 1, k = u01(f / h), fy = -170 * (1 - k * k), b = u01((f - h) / (1 - h)), a = f < h ? min(1, f / 0.08) : 1 - b, i, q, T = [];
  al(g, min(1, k * 1.4) * 0.35 * (1 - b)); g.fillStyle = AO.k; g.beginPath(); g.ellipse(x, y + 4, 34 * S * (0.4 + 0.6 * k), 12 * S * (0.4 + 0.6 * k), 0, 0, PI * 2); g.fill();
  if (b > 0) {      // 얼어붙은 바닥과 둘레의 얼음 가시
    al(g, 0.5 * (1 - b)); g.fillStyle = AO.p; g.beginPath(); g.ellipse(x, y + 4, 44 * S * out(b * 4), 17 * S * out(b * 4), 0, 0, PI * 2); g.fill();
    for (i = 0; i < 10; i++) { q = i / 10 * PI * 2; var r = 36 * S, hh = 18 * S * sin(PI * u01(b * 2.4 - i * 0.03)), cx = x + cos(q) * r, cy = y + 4 + sin(q) * r * 0.4; T.push(cx - 4, cy, cx + (cos(q) * 3), cy - hh, cx + 4, cy); }
    al(g, 1 - b); tri(g, T, AO.i);
  }
  g.save(); g.translate(x, y - 10 + fy); g.scale(S, S * (f < h ? 1 + (1 - k) * 0.12 : 1 - 0.1 * sin(PI * min(1, b * 5))));
  if (f < h) { al(g, a * 0.5); g.strokeStyle = AO.p; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 5; i++) { g.moveTo(-24 + i * 12, -30); g.lineTo(-24 + i * 12, -30 - 50 * (1 - k) - 10); } g.stroke(); }
  if (b < 0.35) {
    q = b / 0.35; al(g, a);
    three(g, a * (1 - q), AO.m, AO.i, function (m) { pl(g, ICE, m); });
    al(g, a * (1 - q) * 0.8); fp(g, [-30, -18, -8, -34, 26, -28, 4, -12], AO.p); fp(g, [4, -12, 26, -28, 34, -4, 24, 22], AO.k);
    al(g, a * (1 - q)); g.strokeStyle = AO.p; g.lineWidth = 1.4; g.beginPath(); g.moveTo(4, -12); g.lineTo(-14, 28); g.moveTo(-6, 0); g.lineTo(-30, 2); if (b > 0) { g.moveTo(4, -12); g.lineTo(-20, -10); g.moveTo(8, 4); g.lineTo(22, 16); } g.stroke();
  }
  g.restore();
  if (b > 0 && b < 0.7) {      // 깨져 흩어지는 얼음 조각
    T = []; q = out(b / 0.7);
    for (i = 0; i < (p.lean ? 6 : 12); i++) { var an = -PI * (0.1 + 0.8 * hs(i, p.sd)), sp = (30 + 40 * hs(i + 5, p.sd)) * S, sx = x + cos(an) * sp * q * (i % 2 ? 1.4 : -1.4), sy = y - 14 + sin(an) * sp * q + 60 * q * q, z = (5 + 5 * hs(i + 9, p.sd)) * S; T.push(sx, sy - z, sx + z * 0.7, sy + z * 0.3, sx - z * 0.6, sy + z * 0.5); }
    al(g, 1 - b / 0.7); tri(g, T, AO.i);
  }
  al(g, 1);
} });
X.kind('sindbad_frost', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 쓴 이에서 과녁까지 땅이 얼고 얼음 가시가 차례로 솟는다
  var dx = p.tx - x, dy = p.ty - y, a = f < 0.7 ? 1 : (1 - f) / 0.3, n = p.lean ? 6 : 11, i, t, h, T = [], Q = [], go = out(f / 0.35);
  al(g, a * 0.45); g.strokeStyle = AO.p; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + dx * go, y + 4 + dy * go); g.stroke(); g.lineCap = 'butt';
  for (i = 0; i < n; i++) { t = (i + 1) / n; if (t > go) break; h = (14 + 10 * hs(i, p.sd)) * sin(PI * u01((f - t * 0.35) / 0.6)); if (h <= 0) continue; var cx = x + dx * t + (hs(i + 3, p.sd) - 0.5) * 12, cy = y + 4 + dy * t; T.push(cx - 5, cy, cx + (hs(i, 7) - 0.5) * 6, cy - h, cx + 5, cy); Q.push(cx - 2, cy, cx + (hs(i, 7) - 0.5) * 6, cy - h, cx + 1, cy); }
  al(g, a); tri(g, T, AO.m); tri(g, Q, AO.p);
  al(g, 1);
} });
function sindbad(sid, big) {      // 엔진이 0.9초 뒤에 떨어뜨린다 (fall): 그 순간에 얼음덩이가 닿게 그린다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sindbad', own: 1,
    cast: function (c) {
      var D = T0 + 0.75; con(c); c.dim(D).castPose(AO.i).sfx('freeze').light(c.ux, c.uy, 26, AO.i, 0.5, 0.5); if (!c.calm) c.pose('rise', 0.4, 3);
      c.fx('sindbad_block', { x: c.cx, y: c.cy, big: big, lean: c.lite, hit: T0 / D, dur: D });
      if (big) c.fx('sindbad_frost', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, lean: c.lite, dur: T0 + 0.4 });
    },
    beat: function (c) {
      c.boom('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 48, AO.p, 0.8, 0.35); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 32 : 24, n: 7, c: AO.i, dur: 1.6 }); if (big) c.wash(AO.k, 0.08, 0.7);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AO.i, AO.p, AO.m], c.lite ? 3 : 7, { spd: 60, up: 40, life: 0.5, grav: 120 }); }, 8);
    } });
}
sindbad('w_sindbad', false); sindbad('w_sindbad_x', true);



var GP = { s: '#f0c090', d: '#7a4a2a', l: '#fff0d8', c: '#f4f4ee', b: '#2f4fa8', y: '#ffd84a', n: '#141a3a' };
function gfist(g, a) {      // 옆에서 본 주먹: 손목이 원점, 앞(+x)이 손가락 마디
  three(g, a, '#c8b8a0', GP.c, function (m) { pl(g, [[-46, -12], [-4, -14], [-4, 14], [-46, 12]], m, -25, 0); });
  al(g, a); g.fillStyle = GP.b; g.fillRect(-12, -15, 7, 30);
  three(g, a, GP.s, GP.d, function (m) { g.beginPath(); g.moveTo(-4, -13 * m); g.quadraticCurveTo(14 * m, -19 * m, 24 * m, -12 * m); g.quadraticCurveTo(30 * m, 0, 24 * m, 13 * m); g.quadraticCurveTo(10 * m, 17 * m, -4, 12 * m); g.closePath(); });
  al(g, a); g.strokeStyle = GP.d; g.lineWidth = 1.6; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(15, -9 + i * 7); g.lineTo(26, -8 + i * 7.5); } g.moveTo(2, 8); g.quadraticCurveTo(12, 4, 20, 9); g.stroke();
  g.fillStyle = GP.l; g.fillRect(18, -12, 5, 2); g.fillRect(22, -5, 4, 2);
}
X.kind('nupi_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.5 ? min(1, f / 0.08) : (1 - b) * 2, d = p.dr, S = p.big ? 1.35 : 1.15, i;
  var fx = x + d * (-40 + 40 * e), fy = y - 10 - 52 * (1 - e) + 5 * sin(PI * min(1, b * 6)), an = Math.atan2(52, d * 40);
  g.save(); g.translate(fx, fy); g.rotate(an); g.scale(S, S * d);
  if (k < 1) { al(g, 0.5); g.strokeStyle = GP.c; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-50 - i * 3, -10 + i * 7); g.lineTo(-50 - 40 * (1 - k) - 20, -10 + i * 7); } g.stroke(); }
  gfist(g, a); g.restore(); al(g, 1);
} });
X.kind('nupi_shock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리: 짓눌리는 땅과 튀는 흙, 은하면 접혔다 펴지는 땅과 도는 별
  var R = p.r, q = out(f / 0.5), a = f < 0.5 ? 1 : (1 - f) * 2, i, an, T = [];
  if (p.big) {
    var fold = sin(PI * u01(f / 0.7)) * 18;
    al(g, a * 0.55); g.fillStyle = GP.n; g.beginPath(); g.ellipse(x, y + 4 - fold * 0.4, R * q, R * 0.42 * q, 0, 0, PI * 2); g.fill();
    al(g, a); g.strokeStyle = '#8a6a4a'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y + 4 - fold, R * q * 0.8, R * 0.34 * q, 0, PI, PI * 2); g.stroke();
    for (i = 0; i < (p.lean ? 14 : 28); i++) { an = i * 2.4 + f * 5; var r = R * q * (0.2 + 0.8 * (i / 28)); al(g, a * (i % 3 ? 0.7 : 1)); g.fillStyle = i % 4 ? GP.y : W; g.fillRect(x + cos(an) * r, y + 4 - fold * 0.4 + sin(an) * r * 0.42, i % 5 ? 2 : 3, i % 5 ? 2 : 3); }
  }
  for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; var r0 = R * 0.3 * q, r1 = R * (0.6 + 0.4 * hs(i, p.sd)) * q; T.push(x + cos(an - 0.12) * r0, y + 2 + sin(an - 0.12) * r0 * 0.45, x + cos(an) * r1, y + 2 + sin(an) * r1 * 0.45, x + cos(an + 0.12) * r0, y + 2 + sin(an + 0.12) * r0 * 0.45); }
  al(g, a * 0.9); tri(g, T, GP.l);
  al(g, a * 0.6); g.fillStyle = '#6a4a2a'; g.beginPath(); g.ellipse(x, y + 4, R * 0.36 * q, R * 0.15 * q, 0, 0, PI * 2); g.fill();
  al(g, 1);
} });
function nupi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.9], w: [0.4, 0.6], k: U.km.nupix, desc: '주먹을 두 번 내리꽂아 둘레 2칸 적에게 모두 270%. 두 칸 밀어내고 6초 동안 느리게 한다. 땅이 한 번 접혔다 펴진다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.4], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nupi', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(GP.y).sfx('swell').light(c.ux, c.uy, 26, GP.y, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); c.fx('nupi_fist', { x: c.ux, y: c.uy, dr: c.o[2], big: big, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, gal = big && L;
      if (!L) c.at(0.05, function () { var gap = B[i + 1] - B[i] - 0.05; c.fx('nupi_fist', { x: o[0], y: o[1], dr: -o[2], big: big, hit: gap / (gap + 0.3), dur: gap + 0.3 }); });
      c.fx('nupi_shock', { x: o[0], y: o[1], r: gal ? 60 : 42, big: gal, lean: c.lite, dur: gal ? 1.1 : 0.7 });
      c.boom(gal ? 'thunderBig' : 'slam').shake(L ? (big ? 0.5 : 0.34) : 0.2).stop(L ? 0.06 : 0.03).light(o[0], o[1], 44, GP.l, 0.7, 0.3); if (!c.calm) c.lunge(c.dx, c.dy);
      if (L) c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 36 : 26, n: 8, c: GP.d, dur: 1.8 }); if (gal) c.wash(GP.n, 0.1, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [GP.l, GP.y, '#8a6a4a'], c.lite ? 3 : 6, { spd: 60, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.nupix = 1.06;
nupi('w_nupi', false); nupi('w_nupi_x', true);



var FJ = { k: '#2a1a10', r: '#ff7a2a', y: '#ffd88a', v: '#6a3ab8', p: '#c8a8ff', n: '#140a24' };
X.kind('nelson_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tf = 0.2 / p.dur, k = u01(f / tf), b = u01((f - tf) / (1 - tf)), S = p.big ? 2.2 : 1.4, d = p.dr, i, P = [];
  if (k < 1) {
    var mx = x - d * 60 * (1 - k), my = y - 8 - 80 * (1 - k);
    for (i = 0; i <= 6; i++) P.push([mx - d * 9 * i * S * 1.3, my - 15 * i * S * 1.3]);
    three(g, 0.9, FJ.y, FJ.r, function (m) { band(g, P, function (t) { return (13 - 11 * t) * S * m; }); });
    g.save(); g.translate(mx, my); g.scale(S, S); three(g, 1, FJ.k, FJ.r, function (m) { blob(g, 14 * m, p.sd, 0); }); al(g, 1); g.fillStyle = '#5a3a24'; g.fillRect(-6, -4, 5, 4); g.fillRect(3, 3, 4, 3); g.restore();
  } else {
    var q = out(b * 2.2), a = 1 - b;
    al(g, a * 0.5); g.fillStyle = FJ.n; g.beginPath(); g.ellipse(x, y + 4, 20 * S, 8 * S, 0, 0, PI * 2); g.fill();
    al(g, a * (1 - q)); g.fillStyle = FJ.y; g.beginPath(); g.ellipse(x, y, 30 * S * q, 20 * S * q, 0, 0, PI * 2); g.fill();
    g.save(); g.translate(x, y + 2); g.scale(S * (1 + b * 0.2) * 0.8, S * 0.4); al(g, a * 0.8); g.fillStyle = FJ.k; blob(g, 12, p.sd, 3); g.fill(); g.strokeStyle = FJ.r; g.lineWidth = 2; g.stroke(); g.restore();
  }
  al(g, 1);
} });
X.kind('nelson_press', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 옅은 보랏빛 중력: 테가 가운데로 빨려 들고 땅이 눌린다 (1초 안에 걷는다)
  var R = p.r, a = X.env(f, 0.08, 0.3) * 0.55, i, k;
  al(g, a * 0.5); g.fillStyle = FJ.v; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.42, 0, 0, PI * 2); g.fill();
  g.strokeStyle = FJ.p; g.lineWidth = 2;
  for (i = 0; i < 3; i++) { k = 1 - ((f * 2.4 + i / 3) % 1); al(g, a * (1 - k * 0.6)); g.beginPath(); g.ellipse(x, y + 4, R * k, R * 0.42 * k, 0, 0, PI * 2); g.stroke(); }
  al(g, a); g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2, r = R * (1 - ((f * 2 + i * 0.13) % 1) * 0.7); g.moveTo(x + cos(an) * r, y + 4 + sin(an) * r * 0.42); g.lineTo(x + cos(an) * (r - 10), y + 4 + sin(an) * (r - 10) * 0.42); } g.stroke();
  al(g, 1);
} });
X.kind('nelson_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지팡이 칼의 한 줄: 가늘고 길게, 보랏빛 테
  var k = out(f / 0.2), a = f < 0.35 ? 1 : (1 - f) / 0.65;
  frame(g, x, y - 10, p.a, function () { three(g, a, W, FJ.v, function (m) { U.lens(g, -110 * k, 110 * k, 5 * m); }); al(g, a * 0.6); g.fillStyle = FJ.n; g.beginPath(); g.ellipse(0, 0, 100 * k, 1.4, 0, 0, PI * 2); g.fill(); });
  al(g, 1);
} });
function nelson(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var B = S.beats || [0, 0.25, 0.5];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nelson', own: 1,
    cast: function (c) { con(c); c.d = dirOf(c); c.dim(last(B) + 0.9).castPose(FJ.p).sfx('fallWhistle').light(c.cx, c.cy, 40, FJ.v, 0.5, last(B) + 0.3); c.fx('nelson_press', { x: c.cx, y: c.cy, r: big ? 46 : 38, dur: last(B) + 0.45 }); },
    beat: function (c, i, L) {
      var ox = (i - 1) * 14, oy = i % 2 ? -5 : 4;
      c.fx('nelson_meteor', { x: c.cx + ox / 16, y: c.cy + oy / 16, dr: i % 2 ? -c.d : c.d, big: big && L, lean: c.lite, dur: 0.75 });
      c.at(0.19, function () { c.boom('meteorHit').shake(L ? (big ? 0.42 : 0.3) : 0.18).light(c.cx, c.cy, 40, FJ.r, 0.6, 0.25); c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [FJ.r, FJ.y, FJ.k], c.lite ? 3 : 5, { spd: 60, up: 50, life: 0.5, grav: 160 }); }, 8); });
      if (L) { c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 34 : 26, n: 8, c: FJ.v, dur: 1.8 }); if (big) c.at(0.3, function () { c.fx('nelson_cut', { x: c.cx, y: c.cy, a: -0.3 * c.d, dur: 0.6 }); c.sfx('slash').stop(0.05).wash(FJ.n, 0.1, 0.6); }); }
    } });
}
nelson('w_nelson', false); nelson('w_nelson_x', true);



var TD = { s: '#e8b890', d: '#5a3a24', v: '#9a6aff', p: '#f0e8ff', k: '#08080c', r: '#ff2a3a' };
var HAND = [[-10, 6], [-11, -14], [-11, -27], [-8.6, -29], [-6.4, -27], [-6.2, -31], [-3.8, -33], [-1.4, -31], [-1, -32], [1.4, -34], [3.8, -32], [4, -29], [6.4, -30], [8.6, -28], [9, -14], [15, -21], [18, -19], [11, -2], [10, 6]];
X.kind('todo_clap', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k * k, b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, S = p.big ? 1.15 : 1, i, T = [];
  for (i = -1; i < 2; i += 2) { g.save(); g.translate(x + i * (8 + 40 * (1 - e)) * S, y - 18); g.scale(-i * S, S); g.rotate(-0.25 * (1 - e)); three(g, a, TD.s, TD.d, function (m) { pl(g, HAND, m, 0, -14); }); al(g, a); g.strokeStyle = TD.d; g.lineWidth = 1.2; g.beginPath(); for (var j = 0; j < 3; j++) { g.moveTo(-6.3 + j * 4.9, -26); g.lineTo(-6.3 + j * 4.9, -14); } g.stroke(); g.restore(); }
  if (b > 0 && b < 0.6) { var q = out(b / 0.6); for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2, r0 = 10 * q, r1 = (34 + 16 * (i % 2)) * q * S * 0.7; T.push(x + cos(an - 0.13) * r0, y - 34 + sin(an - 0.13) * r0, x + cos(an) * r1, y - 34 + sin(an) * r1, x + cos(an + 0.13) * r0, y - 34 + sin(an + 0.13) * r0); } al(g, 1 - b / 0.6); tri(g, T, TD.p); g.strokeStyle = TD.v; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y - 34, 52 * q, 30 * q, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('todo_swap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 자리를 맞바꾸는 두 줄기 (쓴 이 ↔ 과녁)
  var t = U.follow(V, p), a = 1 - f, k = out(f / 0.4), i, j, P;
  for (i = 0; i < 2; i++) { P = []; for (j = 0; j <= 10; j++) { var q = j / 10 * k, s = i ? 1 - q : q; P.push([x + (t[0] - x) * s, y - 10 + (t[1] - y) * s - sin(PI * s) * (i ? -18 : 28)]); } three(g, a, TD.p, TD.v, function (m) { band(g, P, function (u) { return (1 + 4 * u) * m; }); }); }
  al(g, 1);
} });
X.kind('todo_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 흑섬: 검은 번개 조각이 붉은 테를 두르고 사방으로 튄다 · 보통은 주먹 자국의 흰 별
  var t = U.follow(V, p), q = out(f / 0.3), a = f < 0.4 ? 1 : (1 - f) / 0.6, n = p.lean ? 6 : 10, i, j, T = [], R = p.big ? 64 : 36, fl = V.calmN ? 0 : Math.floor(time * 18);
  g.save(); g.translate(t[0], t[1] - 8);
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + hs(i, p.sd), r = R * q * (0.6 + 0.5 * hs(i + fl, p.sd)); T.push(cos(an - 0.16) * 8, sin(an - 0.16) * 8, cos(an) * r, sin(an) * r * 0.8, cos(an + 0.16) * 8, sin(an + 0.16) * 8); }
  if (p.big) {
    al(g, a * 0.22); g.fillStyle = TD.r; g.beginPath(); g.arc(0, 0, R * 0.45 * q, 0, PI * 2); g.fill();
    g.save(); g.scale(1.25, 1.25); al(g, a); tri(g, T, TD.r); g.restore(); tri(g, T, TD.k);
    g.strokeStyle = TD.k; g.lineWidth = 3; g.beginPath(); for (i = 0; i < 4; i++) { var b0 = i * 1.6 + fl; g.moveTo(0, 0); for (j = 1; j < 5; j++) g.lineTo(cos(b0 + (hs(j + i * 4, fl) - 0.5) * 0.5) * j * R * 0.28 * q, sin(b0 + (hs(j, i + fl) - 0.5) * 0.5) * j * R * 0.22 * q); } g.stroke();
    al(g, a * 0.9); g.strokeStyle = TD.r; g.lineWidth = 1.2; g.stroke();
  } else { al(g, a); tri(g, T, TD.p); g.strokeStyle = TD.v; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, R * 0.6 * q, 0, PI * 2); g.stroke(); }
  g.restore(); al(g, 1);
} });
function todo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.todox, desc: '손뼉을 두 번 쳐 자리를 바꾸고 검은 불꽃의 주먹을 꽂아 둘레 2칸 적에게 모두 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.34, 0.66], w: [0.45, 0.55], k: U.km.todo, desc: '손뼉을 쳐 자리를 바꾸고 주먹을 꽂아 어리둥절한 둘레 2칸 적에게 모두 230%. 한 칸 밀어낸다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'todo', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(TD.v).sfx('swell').light(c.ux, c.uy, 26, TD.v, 0.5, B[0]); c.fx('todo_clap', { x: c.ux, y: c.uy, big: big, hit: B[0] / (B[0] + 0.4), dur: B[0] + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[i % (c.ids.length || 1)], p = id != null ? c.pos(id) : null, tx = p ? p[0] : c.cx, ty = p ? p[1] : c.cy;
      if (!L) {
        c.boom('slam').shake(0.16).light(o[0], o[1] - 2, 30, TD.p, 0.6, 0.2);
        c.fx('todo_swap', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, dur: 0.45 });
        if (B[i + 1] - B[i] > 0.3) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('todo_clap', { x: c.ux, y: c.uy, big: big, hit: gap / (gap + 0.4), dur: gap + 0.4 }); });
      } else { c.fx('todo_flash', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, big: big, lean: c.lite, dur: big ? 0.8 : 0.55 }); c.boom(big ? 'thunderBig' : 'punch').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.04).light(tx, ty, 44, big ? TD.r : TD.p, 0.8, 0.3); if (!c.calm) c.lunge(c.dx, c.dy); if (big) c.wash(TD.k, 0.12, 0.5); }
      c.hits(function (tx2, ty2) { c.burst(tx2, ty2 - 0.3, big && L ? [TD.k, TD.r, TD.p] : [TD.v, TD.p, TD.s], c.lite ? 3 : 5, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.todo = 1.06; U.km.todox = 1.1;
todo('w_todo', false); todo('w_todo_x', true);


function alphonse(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.38, 0.62, 1.0], w: [0.26, 0.26, 0.48], k: U.km.alphonsex, desc: '피로 쓴 진에서 돌주먹을 세 번 솟구쳐 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' }
    : { beats: [0.4, 0.75], w: [0.45, 0.55], k: U.km.alphonse, desc: '연성진을 그리고 들이받은 뒤 땅에서 돌주먹을 솟구쳐 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' });
}
U.km.alphonse = 1.06; U.km.alphonsex = 1.08;
alphonse('w_alphonse', false); alphonse('w_alphonse_x', true);


function zhaoyun(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.28, 0.48, 0.85], w: [0.25, 0.25, 0.5], k: U.km.zhaoyunx, desc: '창끝으로 뚫고, 아기를 품에 안은 채 흰 말로 직선 8칸을 꿰뚫고 지나가 모두 280%, 내 방어 +60% (12초). 둘레 3칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' }
    : { beats: [0.3, 0.55], w: [0.45, 0.55], k: U.km.zhaoyun, desc: '직선 6칸을 홀로 두 번 뚫고 달려 길 위의 적에게 모두 220%, 내 방어 +40% (10초). 둘레 2칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhaoyun', own: 1,
    motion: big ? '열두 비늘을 모아 은빛 방패로' : '붉은 술 달린 창으로 두 번 돌파',
    cast: function (c) { con(c); DS.dragonPath.start(c, big); },
    pulse: function (c) { DS.dragonPath.tap(c, false); },
    beat: function (c, i, last) { DS.dragonPath.tap(c, last); },
    cancel: function (c) { DS.dragonPath.cancel(c); }
  });
}
U.km.zhaoyun = 1.06; U.km.zhaoyunx = 1.06;
zhaoyun('w_zhaoyun', false); zhaoyun('w_zhaoyun_x', true);


[false,true].forEach(function(big){
  X.reg(DS.wiUlt('zhangfei',big),{tier:big?5:4,guest:'zhangfei',own:1,
    motion:big?'두 북이 울리고 다리가 갈라진다':'',
    cast:function(c){con(c);DS.bridgeCry.start(c,big);},
    pulse:function(c){DS.bridgeCry.strike(c,false);},
    beat:function(c,i,last){DS.bridgeCry.strike(c,last);},
    cancel:function(c){DS.bridgeCry.cancel(c);}
  });
});



var SK = { k: '#2a2a30', s: '#b8bcc8', p: '#f0f2f8', r: '#ff3a2a', o: '#ff9a4a', w: '#6a4a2a', R: '#4a3a2c' };
var AXE = [[-12, 0], [0, -5], [8, -7], [15, -20], [24, -27], [29, -13], [28, 0], [29, 13], [24, 27], [15, 20], [8, 7], [0, 5]];
function axe(g, a, ghost) {      // 자루 끝(원점)에서 +x 로 자루, 끝에 반달 도끼날
  al(g, a); g.fillStyle = ghost ? SK.o : SK.w; g.fillRect(0, -2.4, 70, 4.8); fp(g, [70, -4, 64, -14, 62, -4], SK.s);
  g.save(); g.translate(62, 0); g.rotate(PI / 2);
  three(g, a, ghost ? '#a8402a' : '#7a808c', ghost ? SK.o : SK.k, function (m) { pl(g, AXE, m, 12, 0); });
  al(g, a); g.strokeStyle = ghost ? SK.p : SK.p; g.lineWidth = 1.6; g.beginPath(); g.moveTo(25, -22); g.quadraticCurveTo(30, 0, 25, 22); g.stroke(); g.restore();
}
X.kind('stark_axe', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.5 ? min(1, f / 0.06) : (1 - b) * 2, S = p.s, d = p.dr;
  g.save(); g.translate(x - d * 30 * S, y - 40 * S); g.scale(d * S, S); g.rotate(-2.4 + 2.95 * e);
  if (k < 1 && k > 0.4) { al(g, a * 0.4); g.fillStyle = p.ghost ? SK.o : SK.r; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 96, -0.5, -0.5 - 1.2 * (k - 0.4), true); g.closePath(); g.fill(); }
  axe(g, a * (p.ghost ? 0.6 : 1), p.ghost); g.restore(); al(g, 1);
} });
X.kind('stark_rift', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 붉게 갈라지는 땅과 차례로 튀는 바위
  var L = p.len, go = out(u01(f / 0.3)), a = f < 0.6 ? 1 : (1 - f) / 0.4, n = 12, i, P = [], T = [];
  for (i = 0; i <= n; i++) P.push([L * go * i / n, (hs(i, p.sd) - 0.5) * 8 * (i ? 1 : 0)]);
  frame(g, x, y + 4, p.a, function () {
    three(g, a, SK.r, SK.o, function (m) { band(g, P, function (t) { return (p.big ? 6 : 4.5) * m * (1 - t * 0.6); }); });
    for (i = 1; i < n; i++) { var q = u01((f - i / n * 0.3) / 0.35), hh = (8 + 8 * hs(i + 5, p.sd)) * sin(PI * q) * (p.big ? 1.4 : 1); if (hh <= 0.5 || i / n > go) continue; var c = P[i], s2 = i % 2 ? -1 : 1; T.push(c[0] - 5, c[1] + s2 * 5, c[0] + 2, c[1] + s2 * 6 - hh, c[0] + 6, c[1] + s2 * 4); }
    al(g, a); tri(g, T, SK.R);
  });
  al(g, 1);
} });
function stark(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.34, 0.56, 0.92], w: [0.26, 0.26, 0.48], k: U.km.starkx, desc: '도끼로 세 번 내리찍어 (마지막은 스승의 도끼와 함께) 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' }
    : { beats: [0.36, 0.64], w: [0.45, 0.55], k: U.km.stark, desc: '도끼를 내리찍고 땅을 갈라 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 해냈다는 얼굴에 둘레 2칸 아군은 게이지 +20. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'stark', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang, dirOf(c)]; c.dim(last(B) + 0.6).castPose(SK.r).sfx('swell').light(c.ux, c.uy, 26, SK.r, 0.5, B[0]); if (!c.calm) c.pose('hop', B[0] - 0.04, 7); c.fx('stark_axe', { x: c.ux, y: c.uy, dr: c.o[3], s: big ? 1 : 0.85, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, nx = B[i + 1];
      if (nx != null) c.at(0.04, function () { var gap = nx - B[i] - 0.04; c.fx('stark_axe', { x: o[0], y: o[1], dr: big && i + 2 === B.length ? -o[3] : o[3], ghost: big && i + 2 === B.length, s: big ? 1 : 0.85, hit: gap / (gap + 0.3), dur: gap + 0.3 }); });
      c.fx('stark_rift', { x: o[0], y: o[1], a: o[2], len: len, big: L, dur: L ? 1.1 : 0.7 });
      c.boom(L ? 'quakeHit' : 'slam').shake(L ? (big ? 0.48 : 0.32) : 0.2).stop(L ? 0.06 : 0.03).light(o[0], o[1], 40, SK.o, 0.6, 0.25);
      if (L) { c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: SK.R, dur: 1.8 }); if (big) c.wash('#3a0a08', 0.08, 0.6); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [SK.r, SK.o, SK.R], c.lite ? 3 : 5, { spd: 50, up: 60, life: 0.5, grav: 160 }); }, 8);
    } });
}
U.km.stark = 1.06; U.km.starkx = 1.1;
stark('w_stark', false); stark('w_stark_x', true);



var RJ = { k: '#3a3a44', s: '#d0d6de', r: '#c8322c', b: '#e8e0c8', d: '#5a4a3a', e: '#ff3a2a', y: '#ffd0a0' };
var SKULL = [[0, -10], [14, -14], [30, -12], [46, -6], [50, -1], [30, 0], [12, 2], [12, 4], [30, 10], [44, 14], [26, 16], [6, 12], [0, 10]];
X.kind('renji_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len + 10, ex = f < 0.4 ? out(f / 0.32) : 1 - 0.75 * u01((f - 0.55) / 0.4), a = f < 0.8 ? 1 : (1 - f) / 0.2, n = p.big ? 11 : 9, ph = V.calmN ? 0 : time * 10, i, P = [], A = p.big ? 14 : 11;
  for (i = 0; i <= n; i++) { var t = i / n; P.push([L * ex * t, sin(t * 7 - ph + p.s) * A * sin(PI * t) * ex]); }
  frame(g, x, y - 10, p.a, function () {
    if (p.big) {      // 뼈 뱀: 척추 마디와 머리 (갈비뼈 가시)
      for (i = 1; i < n; i++) { var c = P[i], d0 = P[i - 1], an = Math.atan2(c[1] - d0[1], c[0] - d0[0]); g.save(); g.translate(c[0], c[1]); g.rotate(an); three(g, a, RJ.d, RJ.b, function (m) { g.beginPath(); g.ellipse(0, 0, 7 * m, 6 * m, 0, 0, PI * 2); }); tri(g, [-2, -5, 2, -16, 4, -5, -2, 5, 2, 16, 4, 5], RJ.b); g.restore(); }
      var e = P[n], q = P[n - 1]; g.save(); g.translate(e[0], e[1]); g.rotate(Math.atan2(e[1] - q[1], e[0] - q[0])); g.scale(1.3, 1.3);
      three(g, a, RJ.d, RJ.b, function (m) { pl(g, SKULL, m, 24, 0); }); al(g, a); g.fillStyle = RJ.e; g.fillRect(16, -8, 6, 3); tri(g, [30, 0, 32, 5, 34, 0, 38, 0, 40, 4, 42, 0, 30, 10, 32, 6, 34, 11], RJ.b); g.restore();
    } else for (i = 1; i <= n; i++) {      // 칼 마디: 바깥 쪽에 이빨이 선 사다리꼴 날, 사이는 붉은 끈
      var c2 = P[i], d1 = P[i - 1], an2 = Math.atan2(c2[1] - d1[1], c2[0] - d1[0]), l = Math.hypot(c2[0] - d1[0], c2[1] - d1[1]);
      g.save(); g.translate(d1[0], d1[1]); g.rotate(an2); al(g, a); g.fillStyle = RJ.r; g.fillRect(0, -1, l, 2);
      three(g, a, RJ.k, RJ.s, function (m) { pl(g, [[2, -4], [l - 3, -5], [l - 1, -11], [l - 0.5, 4], [2, 4]], m, l / 2, 0); }); g.restore();
    }
  });
  al(g, 1);
} });
X.kind('renji_blast', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뼈 뱀의 입에서 쏘는 붉은 빛
  var L = p.len + 20, k = out(f / 0.15), a = f < 0.4 ? 1 : (1 - f) / 0.6, w = 12 * (1 - f * 0.6);
  frame(g, x, y - 10, p.a, function () { three(g, a, RJ.y, RJ.e, function (m) { g.beginPath(); g.moveTo(0, -w * 0.4 * m); g.lineTo(L * k, -w * m); g.arc(L * k, 0, w * m, -PI / 2, PI / 2); g.lineTo(0, w * 0.4 * m); g.closePath(); }); al(g, a); g.fillStyle = W; g.fillRect(0, -1.5, L * k, 3); });
  al(g, 1);
} });
function renji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.renjix, desc: '뼈로 된 큰 뱀이 두 번 물고 입을 벌려 붉은 빛을 쏘아 직선 5칸에 모두 350% (둔화된 적에게 1.3배). 밀어내고 게이지를 50 깎고 10초 동안 표식(+25%). 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' }
    : { beats: [0.3, 0.62], w: [0.45, 0.55], k: U.km.renji, desc: '마디로 나뉜 칼이 뱀처럼 두 번 늘어나 직선 4칸에 모두 270% (둔화된 적에게 1.3배). 한 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 4) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'renji', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(RJ.r).sfx('swoosh').light(c.ux, c.uy, 26, RJ.r, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); },
    beat: function (c, i, L) {
      var o = c.o;
      if (!L || !big) { c.fx('renji_whip', { x: o[0], y: o[1], a: o[2], len: len, big: big, s: i * 2.2, dur: 0.55 }); c.sfx('slash').shake(L ? 0.3 : 0.14); if (!c.calm) c.lunge(c.dx, c.dy); }
      else { c.fx('renji_whip', { x: o[0], y: o[1], a: o[2], len: len * 0.55, big: true, s: 1, dur: 0.9 }); c.at(0.08, function () { c.fx('renji_blast', { x: o[0] + Math.cos(o[2]) * len * 0.035, y: o[1] + Math.sin(o[2]) * len * 0.035, a: o[2], len: len * 0.55, dur: 0.6 }); }); c.boom('fireRoar').shake(0.45).stop(0.07).light(c.cx, c.cy, 48, RJ.e, 0.8, 0.35).wash('#3a0a08', 0.1, 0.6); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [RJ.s, RJ.r, RJ.b], c.lite ? 3 : 5, { spd: 70, up: 20, life: 0.4 }); }, 8);
    } });
}
U.km.renji = 1.06; U.km.renjix = 1.1;
renji('w_renji', false); renji('w_renji_x', true);

})();

;document.getElementById('firstLight').parts++;
