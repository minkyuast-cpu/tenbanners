// 7.4.0 명품 필살기: 한 사람의 필살기를 처음부터 끝까지 따로 짠다 (주인의 말: 「길게 다단히트로 투다다닥 밀고 나가며 베는 멋진 효과로. 이런 식으로 기술들을 고품질로」)
//   한 기술 = 엔진의 박자(beats · eff[].b, 숫자와 밀림이 박자마다 실제로 들어간다) + 여기의 그림. 그림은 박자에 맞춰 부른다. 시계는 c.at 과 조각의 f 뿐이다.
//   own: 1 인 연출에는 공용 각성 마무리(awaken.js · cadence.js)를 얹지 않는다. 예산(X.BUDGET), 움직임 줄이기, 가볍게는 다른 기술과 같다.
//   아래 「붓」은 다른 기술도 함께 쓴다: 초승달(moon) · 갈라 베기(slit) · 긴 붓줄기(sweep) · 땅의 칼자국(scar)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X || !X.reg) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff';
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function out(v) { v = 1 - u01(v); return 1 - v * v * v; }
var U = DS.ultfx = { own: {} };
['awakeStart', 'awakeEnd'].forEach(function (k) { var f = X[k]; if (f) X[k] = function (c) { var F = c && DS.SKFX[c.id]; if (F && F.own) return; return f.apply(this, arguments); }; });

// 위인 필살기의 설명을 새로 써도 약점 문장은 잃지 않는다
var def0 = X.def;
X.def = function (id, patch) {
  var S = DS.SKILLS[id], w = S && S.wi && S.desc && /약점: .*$/.exec(S.desc);
  if (w && patch && patch.desc && patch.desc.indexOf('약점: ') < 0) { var c = {}, k; for (k in patch) c[k] = patch[k]; c.desc = patch.desc.replace(/\s+$/, '') + ' ' + w[0]; patch = c; }
  return def0.call(this, id, patch);
};

// ── 붓 (모두 제자리 좌표: 앞이 +x 인 돌린 틀 안에서 그린다) ──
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
// BEGIN ult_facets.py
var facets = [
  [[[0,5,0,31,-5,16,6,-5,11],[2,5,0,-15,-9,10,-10,31,-5],[1,-29,3,5,0,0,6,-20,8],[3,-29,3,-15,-9,5,0]],[[0,5,3,31,-8,16,4,-6,10],[2,5,3,-15,-7,10,-10,31,-8],[0,-29,6,5,3,-1,6,-20,9],[2,-29,6,-15,-7,5,3]],[[0,5,4,31,-8,16,0,-6,6],[0,-29,8,5,4,-1,5,-20,8],[1,5,4,-15,-3,10,-7,31,-8],[1,-29,8,-15,-3,5,4]],[[3,-29,8,4,5,-1,2,-20,5],[3,4,5,31,-7,16,-4,-5,1],[0,-29,8,-15,2,4,5],[0,4,5,-15,2,10,-2,31,-7]],[[3,-29,5,5,4,0,-2,-20,0],[3,5,4,31,-4,16,-6,-5,-4],[3,-29,5,-15,6,5,4],[0,5,4,-15,6,10,3,31,-4]],[[2,-29,1,5,3,0,-4,-20,-4],[3,-29,1,-15,9,5,3],[2,5,3,31,1,16,-7,-5,-9],[3,5,3,-15,9,10,8,31,1]],[[3,-29,-3,-15,9,5,0],[1,-29,-3,5,0,0,-6,-20,-8],[3,5,0,-15,9,10,10,31,5],[1,5,0,31,5,16,-6,-5,-11]],[[2,-29,-6,-15,7,5,-3],[0,-29,-6,5,-3,-1,-6,-20,-9],[2,5,-3,-15,7,10,10,31,8],[0,5,-3,31,8,16,-4,-6,-10]],[[1,-29,-8,-15,3,5,-4],[1,5,-4,-15,3,10,7,31,8],[0,-29,-8,5,-4,-1,-5,-20,-8],[0,5,-4,31,8,16,0,-6,-6]],[[0,4,-5,-15,-2,10,2,31,7],[0,-29,-8,-15,-2,4,-5],[2,4,-5,31,7,16,4,-5,-1],[3,-29,-8,4,-5,-1,-2,-20,-5]],[[0,5,-4,-15,-6,10,-3,31,4],[3,-29,-5,-15,-6,5,-4],[2,5,-4,31,4,16,6,-5,4],[3,-29,-5,5,-4,0,2,-20,0]],[[3,5,-3,-15,-9,10,-8,31,-1],[1,5,-3,31,-1,16,7,-5,9],[3,-29,-1,-15,-9,5,-3],[2,-29,-1,5,-3,0,4,-20,4]]],
  [[[0,25,-7,16,-12,18,14],[0,-22,3,-13,20,18,14],[1,-22,3,18,14,16,-12],[3,-22,3,16,-12,-7,-18]],[[2,27,-6,-3,-18,-4,-15],[0,-23,2,-16,13,14,19],[0,27,-6,16,-3,14,19],[3,-23,2,-4,-15,-3,-18],[2,27,-6,-4,-15,16,-3],[1,-23,2,14,19,16,-3],[2,-23,2,16,-3,-4,-15]],[[0,29,-4,13,8,11,20],[0,-24,1,11,20,13,8],[2,29,-4,2,-22,-5,-8],[3,-24,1,-5,-8,2,-22],[2,29,-4,-5,-8,13,8],[1,-24,1,13,8,-5,-8]],[[3,-24,-1,-9,2,3,-19],[0,-24,-1,8,18,-9,2],[2,28,0,3,-19,-9,2],[1,28,0,-9,2,8,18]],[[3,-23,-3,-2,-11,-6,-19],[2,26,4,-6,-19,-2,-11],[3,-23,-3,-12,11,-2,-11],[1,26,4,-12,11,8,22],[1,26,4,-2,-11,-12,11]],[[2,24,7,20,-7,-8,-22],[3,-22,-3,-6,0,-8,-22],[0,24,7,-11,17,12,19],[2,-22,-3,-11,17,-6,0],[3,24,7,-8,-22,-6,0],[0,24,7,-6,0,-11,17]],[[0,25,7,-7,18,16,12],[1,-22,-3,-7,18,-7,10],[2,-22,-3,-7,10,-13,-20],[3,25,7,18,-14,-13,-20],[0,25,7,-7,10,-7,18],[3,25,7,-13,-20,-7,10]],[[1,-23,-2,-3,18,-16,-13],[2,27,6,14,-19,-16,-13],[2,27,6,-16,-13,-3,18]],[[0,-24,-1,2,22,-14,-2],[1,29,4,-14,-2,2,22],[3,-24,-1,-14,-2,11,-20],[1,29,4,11,-20,-14,-2]],[[0,28,0,-9,10,3,19],[3,-24,1,13,-14,8,-18],[0,-24,1,3,19,-9,10],[0,28,0,13,-14,-9,10],[3,-24,1,-9,10,13,-14]],[[3,-23,3,8,-22,-12,-11],[1,26,-4,8,-22,17,-4],[0,26,-4,17,-4,-6,19],[3,-23,3,17,-4,8,-22],[2,-23,3,-6,19,17,-4]],[[1,24,-7,12,-19,20,7],[3,-22,3,12,-19,-11,-17],[1,-22,3,-8,22,20,7],[2,-22,3,20,7,12,-19]]],
  [[[0,27,0,-3,0,-8,12],[2,27,0,-8,-12,-3,0],[1,-19,0,-8,12,-3,0],[3,-19,0,-3,0,-8,-12]],[[0,28,-3,-4,6,-9,11],[2,28,-3,-7,-9,-4,6],[0,-20,2,-9,11,-4,6],[2,-20,2,-4,6,-7,-9]],[[3,29,-6,-11,-8,-7,-4],[1,29,-6,-7,-4,-5,11],[3,-21,4,-7,-4,-11,-8],[1,-21,4,-5,11,-7,-4]],[[0,-21,5,-6,13,-8,2],[0,30,-7,-8,2,-6,13],[3,-21,5,-8,2,-11,-9],[3,30,-7,-11,-9,-8,2]],[[0,-21,4,-5,11,-9,8],[2,-21,4,-9,8,-11,-8],[0,29,-6,-9,8,-5,11],[2,29,-6,-11,-8,-9,8]],[[1,-20,2,-9,11,-12,-4],[3,28,-3,-7,-9,-12,-4],[1,28,-3,-12,-4,-9,11]],[[1,-19,0,-8,12,-13,0],[3,-19,0,-13,0,-8,-12],[0,27,0,-13,0,-8,12],[3,27,0,-8,-12,-13,0]],[[3,-20,-2,-12,4,-9,-11],[0,28,3,-12,4,-7,9],[3,28,3,-9,-11,-12,4]],[[3,-21,-4,-9,-8,-5,-11],[2,-21,-4,-11,8,-9,-8],[3,29,6,-5,-11,-9,-8],[1,29,6,-9,-8,-11,8]],[[0,30,7,-8,-2,-11,9],[1,-21,-5,-11,9,-8,-2],[2,30,7,-6,-13,-8,-2],[3,-21,-5,-8,-2,-6,-13]],[[0,29,6,-7,4,-11,8],[2,29,6,-5,-11,-7,4],[0,-21,-4,-11,8,-7,4],[3,-21,-4,-7,4,-5,-11]],[[2,28,3,-9,-11,-4,-6],[1,28,3,-4,-6,-7,9],[3,-20,-2,-4,-6,-9,-11],[2,-20,-2,-7,9,-4,-6]]],
  [[[0,25,0,9,0,5,9],[2,25,0,5,-9,9,0],[0,-23,0,5,9,9,0],[2,-23,0,9,0,5,-9]],[[0,26,-3,9,3,4,8],[1,26,-3,7,-9,9,3],[0,-25,3,4,8,9,3],[2,-25,3,9,3,7,-9]],[[3,30,-6,4,-7,8,-6],[1,30,-6,8,-6,8,5],[3,-28,5,8,-6,4,-7],[1,-28,5,8,5,8,-6]],[[0,-29,7,8,5,6,-1],[0,31,-7,6,-1,8,5],[3,-29,7,6,-1,5,-8],[3,31,-7,5,-8,6,-1]],[[0,-28,5,8,5,4,4],[3,-28,5,4,4,4,-7],[0,30,-6,4,4,8,5],[3,30,-6,4,-7,4,4]],[[3,-25,3,2,-4,7,-9],[2,-25,3,4,8,2,-4],[3,26,-3,7,-9,2,-4],[2,26,-3,2,-4,4,8]],[[1,-23,0,5,9,1,0],[3,-23,0,1,0,5,-9],[1,25,0,1,0,5,9],[3,25,0,5,-9,1,0]],[[0,-25,-3,7,9,2,4],[3,-25,-3,2,4,4,-8],[0,26,3,2,4,7,9],[2,26,3,4,-8,2,4]],[[3,-28,-5,4,-4,8,-5],[2,-28,-5,4,7,4,-4],[2,30,6,8,-5,4,-4],[1,30,6,4,-4,4,7]],[[0,-29,-7,5,8,6,1],[0,31,7,6,1,5,8],[2,31,7,8,-5,6,1],[3,-29,-7,6,1,8,-5]],[[0,30,6,8,6,4,7],[2,30,6,8,-5,8,6],[0,-28,-5,4,7,8,6],[2,-28,-5,8,6,8,-5]],[[2,26,3,4,-8,9,-3],[1,26,3,9,-3,7,9],[3,-25,-3,9,-3,4,-8],[1,-25,-3,7,9,9,-3]]]
];
// END ult_facets.py
// 구운 네 모형을 전장 좌표로. 모양은 회전 열두 장, 궤적은 게임 시계에 맞춘다.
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
// 모형, 네 면의 빛깔, 첫 속력, 위로, 중력. 이미 튀는 알갱이 중 앞의 한두 개만 바꾼다.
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
// 피해가 없는 도움 기술은 원래 뿌리던 색과 속도 그대로 빛이 접히는 면만 넣는다.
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
// 맞은 이의 지금 화면 자리 (밀려나는 동안 따라간다). 사라졌으면 마지막 자리
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

U.follow = follow; U.u01 = u01; U.out = out;
// 한 방짜리 필살기를 여러 박자로: o = { beats: [초…], w: [박자마다의 몫(합은 저절로 1로)], k: 방어에 깎이는 만큼 더할 배수(skdmg 로 잰다), push: [한 칸씩 밀 박자], row: 1 줄줄이, desc }
//   피해 말고의 효과(약화 · 상태 · 게이지 …)는 마지막 박자에. 피해가 둘 이상이거나 이미 박자가 있는 기술은 손으로 X.def 한다 (false 를 돌려준다)
U.combo = function (sid, o) {
  var S = DS.SKILLS[sid], d, rest, n, sum = 0; if (!S || S.beats || S.fall) return false;
  d = S.eff.filter(function (e) { return e.t === 'dmg'; }); if (d.length !== 1) return false;
  n = o.beats.length; rest = S.eff.filter(function (e) { return e !== d[0] && !(o.push && e.t === 'knock'); }).map(function (e) { var c = JSON.parse(JSON.stringify(e)); c.b = n - 1; return c; });
  o.w.forEach(function (v) { sum += v; });
  X.def(sid, { beats: o.beats, desc: o.desc || S.desc, eff: o.w.map(function (v, b) { var c = JSON.parse(JSON.stringify(d[0])); c.m = Math.round(d[0].m * v / sum * (o.k || 1) * 1000) / 1000; c.b = b; return c; })
    .concat((o.push || []).map(function (b) { var c = { t: 'knock', n: 1, b: b }; if (o.row) c.row = 1; return c; }), rest) });
  return true;
};

// 땅에 남는 긴 칼자국: 검게 패인 금과, 식어 가는 빛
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
// 가르는 한 줄: 맞은 이를 따라가며 비스듬히 번쩍
X.kind('uf_slit', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), k = out(f * 2.6), w = p.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7);
  frame(g, t[0] + p.jx, t[1] + p.jy, p.a, function () { U.slit(g, p.len * (0.35 + 0.65 * k), max(0.4, w), p.core, f < 0.18 ? W : p.c, p.c, 1); }); g.globalAlpha = 1;
} });

// ───────── 미호크 · 흑도 요루 ─────────
var YO = { core: '#07060b', rim: '#7dffa8', pale: '#eafff0', deep: '#1c5a38', steel: '#c9d2e4', gold: '#ffd24a' };
// 세워 든 흑도: 칼이 솟고, 기운이 칼로 빨려 든다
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
  // 매의 눈
  q = u01((f - 0.6) / 0.25); if (q > 0 && q < 1) { g.globalAlpha = sin(PI * q); g.fillStyle = YO.gold; r = 9 * sin(PI * q); g.fillRect(x + p.s * 2 - r, y - 9.5, r * 2, 1); g.fillRect(x + p.s * 2 - 0.5, y - 9 - r * 0.5, 1, r); }
  g.globalAlpha = 1;
} });
// 밀고 나가는 검기: 쓴 이의 자리에서 맞은 이까지 검은 붓줄기, 그 앞머리에 겹겹의 초승달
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
// 마지막 한 칼: 흰 실금 → 검은 틈이 벌어진다 → 둘로 어긋나며 사라진다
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
// 보류 명단: 아직 다듬는 사람은 ultfx_*.js 에 그림이 있어도 옛 필살기를 그대로 쓴다. 통과하면 여기서 이름을 뺀다 (ultfx_end.js 가 거르개를 거둔다)
U.HOLD = 'zhangfei napoleon ondal leejema hermione wanggeon nightking bellatrix tanjiru huatuo douma kisame tsunade chrollo josuke polnareff rokki dpool joker flash mando boba puss tanosu gambit carol beast colossus'.split(' ');
if (DS.ULT_ALL) U.HOLD = [];      // 영상 찍기 (tools/ultfilm.js): 보류한 것도 본다
var held = function (sid) { var m = /^w_(.+?)(_x)?$/.exec(String(sid)); return !!m && U.HOLD.indexOf(m[1]) >= 0; }, reg1 = X.reg, def1 = X.def;
X.reg = function (sid) { return held(sid) ? undefined : reg1.apply(this, arguments); };
X.def = function (sid) { return held(sid) ? undefined : def1.apply(this, arguments); };
U.unhold = function () { X.reg = reg1; X.def = def1; delete U.unhold; };
})();
