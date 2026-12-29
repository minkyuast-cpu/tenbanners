// 명품 필살기 (ad): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   원작의 얼굴과 몸은 옮기지 않는다: 물건, 그림자, 동작으로 그 사람을 읽힌다. 글자와 상표도 없다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리
// 역광 그림자: 모양들을 먼저 빛나는 테로, 다음에 어둡게 채운다. S = [['p', 점들] · ['d', x, y, a, b] · ['l', 점들, 굵기]]
function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리


// 여기서는 연타 수와 계수만 정한다. 고양이 그림자와 천둥북은 pawstorm.js에서 실제 박자를 읽는다.
function yoru(sid, big) {
  var B = big ? [0.28,0.41,0.54,0.67,1.22] : [0.28,0.42,0.56,0.98];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.1] : [1,1,1,1.7], k: big ? 1.22 : 1.2, desc: big ? '번개를 두르고 적 넷 사이를 네 번 건너뛴 뒤, 천둥북이 한꺼번에 울린다. 모두 더해 260%. 준 피해의 30%를 회복하고, 마지막에 표식으로 10초 동안 피해를 25% 더 받게 한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' : '번개를 두르고 적 넷 사이를 번쩍이며 네 번 할퀸다. 모두 더해 200%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
}

// 박자와 수치는 여기 두고 짚 인형과 망치는 strawbell.js에서 그린다.
function noba(sid, big) {
  var B = big ? [0.3,0.42,0.54,1.3] : [0.3,0.44,0.58,1.12];
  U.combo(sid, { beats: B, w: big ? [1,1,1,4] : [1,1,1,3], k: big ? 1.13 : 1.15, desc: big ? '못 셋을 박고, 짚 인형의 못을 검은 번개가 튀도록 내리친다. 6칸 안의 적 하나에게 모두 더해 400%. 마지막에 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' : '못 셋을 박고, 짚 인형의 못을 내리쳐 울린다. 6칸 안의 적 하나에게 모두 더해 320%. 마지막에 게이지를 70 깎고 8초 동안 느리게 한다. 멀리 있어도 아프다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' });
}

// ───────── 하야카와 아키 · 손으로 만든 여우 그림자, 하늘에서 내려와 무는 큰 여우 / 앞일을 보는 눈과 세 번의 못 칼 ─────────
var AK = { ink: '#2c1a1c', fur: '#f08a3c', lit: '#ffc07c', dark: '#b04c20', white: '#fff4e4', gum: '#8c2434', tooth: '#fffaf0', skin: '#f0cca8', suit: '#20242e', eye: '#78d8ff', eyeD: '#1c5c90', steel: '#d8e4ee', gold: '#ffd860' };
X.kind('ak_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 검지와 새끼를 세운 여우 손. 뒤에 여우 귀 그림자가 어린다
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), q = X.ease(sg(el, 0.02,0.18)), sn = sg(el, p.go - 0.1, p.go); put(g, x, y - 26, p.s * p.sz, p.sz, 0.1 - sn * 0.24, function () { g.globalAlpha = a * 0.32; g.fillStyle = AK.fur; g.beginPath(); g.moveTo(-34,-4); g.lineTo(-40,-58 * q); g.lineTo(-12,-34 * q); g.lineTo(14,-34 * q); g.lineTo(42,-58 * q); g.lineTo(36,-4); g.quadraticCurveTo(0,40,-34,-4); g.fill(); g.globalAlpha = a; pk(g, AK.ink, AK.suit, [[-15,22],[13,22],[18,50],[-19,50]], 3); pk(g, AK.ink, W, [[-14,17],[12,17],[13,24],[-15,24]], 2); lim(g, AK.ink, AK.skin, [[-9,-2],[-12,-18 * q - 4],[-13,-32 * q]], 3.8); lim(g, AK.ink, AK.skin, [[8,0],[13,-14 * q],[16,-26 * q]], 3.4); pk(g, AK.ink, AK.skin, [[-14,18],[-15,-3],[-8,-8],[9,-6],[13,3],[11,18]], 2.8); lim(g, AK.ink, AK.skin, [[-3,-4],[8,-10 + sn * 5],[21,-4 + sn * 4]], 3.8); lim(g, AK.ink, AK.skin, [[3,-2],[12,-4 + sn * 4],[22,0 + sn * 2]], 3.6); lim(g, AK.ink, AK.skin, [[-9,8],[6,9 - sn * 3],[21,4 - sn * 2]], 3.8); }); g.globalAlpha = 1;
} });
X.kind('ak_fox', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 앞에서 본 큰 여우의 머리가 입을 벌리고 떨어져, 통째로 덥석 문다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go - 0.05), sh = X.ease(sg(el, p.go - 0.07, p.go)), a = min(1, f * 8) * (1 - sg(f, 0.72,1)), k = kn(V, el, 14), i, s, op = (1 - sh) * 26, j = !V.calmN && sh >= 1 && f < 0.7 ? sin(el * 60) * 1.8 : 0; u *= u; put(g, q[0] + j, q[1] + 4 - (1 - u) * 128, p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.55; g.fillStyle = AK.dark; for (i = 0; i < 9; i++) { var b = -PI * (0.08 + 0.84 * i / 8), l = 74 + hs(i + k, 3) * 26; pts(g, [[cos(b - 0.12) * 40,-36 + sin(b - 0.12) * 30],[cos(b) * l, -36 + sin(b) * l * 0.9],[cos(b + 0.12) * 40,-36 + sin(b + 0.12) * 30]]); g.fill(); } g.globalAlpha = a; pk(g, AK.ink, AK.gum, [[-30,-20],[30,-20],[25,10 + op * 0.4],[-25,10 + op * 0.4]], 2); pk(g, AK.ink, AK.fur, [[-37,-20],[-30,-4],[-24,6 + op],[0,16 + op],[24,6 + op],[30,-4],[37,-20],[29,13 + op],[0,28 + op],[-29,13 + op]], 3); poly(g, AK.white, [[-22,9 + op],[0,17 + op],[22,9 + op],[16,19 + op],[0,25 + op],[-16,19 + op]]); for (i = 0; i < 5; i++) { var X1 = -18 + i * 9; pk(g, AK.ink, AK.tooth, [[X1 - 4,9 + op + (2 - Math.abs(i - 2)) * 3],[X1,-5 + op],[X1 + 4,9 + op + (2 - Math.abs(i - 2)) * 3]], 1.4); } for (s = -1; s <= 1; s += 2) { pk(g, AK.ink, AK.fur, [[s * 13,-62],[s * 45,-104],[s * 47,-48]], 3); poly(g, AK.dark, [[s * 23,-64],[s * 42,-92],[s * 42,-56]]); } pk(g, AK.ink, AK.fur, [[-44,-46],[-34,-66],[-13,-72],[13,-72],[34,-66],[44,-46],[38,-22],[16,-8],[-16,-8],[-38,-22]], 3.2); poly(g, AK.lit, [[-13,-69],[13,-69],[7,-44],[-7,-44]]); for (s = -1; s <= 1; s += 2) { poly(g, AK.white, [[s * 42,-42],[s * 36,-22],[s * 16,-10],[s * 12,-26],[s * 26,-32]]); pk(g, AK.ink, AK.gold, [[s * 11,-44],[s * 32,-52],[s * 27,-39]], 2); g.fillStyle = AK.ink; g.beginPath(); g.ellipse(s * 22,-45.6,1.8,5,0,0, PI * 2); g.fill(); } poly(g, AK.white, [[-13,-28],[13,-28],[16,-9],[-16,-9]]); pk(g, AK.ink, AK.ink, [[-7,-26],[7,-26],[0,-18]], 1.6); for (i = 0; i < 6; i++) { X1 = -22 + i * 8.8; var l2 = i === 1 || i === 4 ? 22 : 13; pk(g, AK.ink, AK.tooth, [[X1 - 4.4,-9],[X1,-9 + l2],[X1 + 4.4,-9]], 1.5); } }); g.globalAlpha = 1;
} });
X.kind('ak_eye', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허공에 뜨는 큰 눈. 눈동자가 시계처럼 돌며, 적이 갈 자리를 점선으로 비춘다
  var q = U.follow(V, p), el = f * p.dur, o = X.ease(sg(f, 0.02,0.2)) * (1 - X.ease(sg(f, 0.86,1))), a = min(1, f * 9) * min(1, (1 - f) * 8), r = p.r, i, k = V.calmN ? 0.6 : el * 4; g.globalAlpha = a * 0.24; poly(g, AK.eye, [[x - 10, y + 4],[x + 10, y + 4],[q[0] + 24, q[1] + 10],[q[0] - 24, q[1] + 10]]); for (i = 0; i < 4; i++) { var X1 = q[0] + p.s * (i * 13 - 20), Y1 = q[1] + sin(i * 2.2) * 9; g.globalAlpha = a * (0.25 + i * 0.16); g.strokeStyle = AK.eye; g.lineWidth = 1.6; g.setLineDash([3,3]); ell(g, X1, Y1 - 6,8,12); g.stroke(); g.setLineDash([]); } put(g, x, y, 1,1,0, function () { function lid(m) { g.beginPath(); g.moveTo(-r * 1.7 * m, 0); g.quadraticCurveTo(0, -r * 1.9 * o * m, r * 1.7 * m, 0); g.quadraticCurveTo(0, r * 1.9 * o * m, -r * 1.7 * m, 0); g.closePath(); } g.globalAlpha = a; lid(1.14); g.fillStyle = AK.ink; g.fill(); lid(1); g.fillStyle = '#eef8ff'; g.fill(); g.save(); lid(1); g.clip(); disc(g, AK.eyeD, 0,0, r * 0.86); disc(g, AK.eye, 0,0, r * 0.76); g.strokeStyle = AK.eyeD; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 12; i++) { var b = i * PI / 6; g.moveTo(cos(b) * r * 0.62, sin(b) * r * 0.62); g.lineTo(cos(b) * r * 0.74, sin(b) * r * 0.74); } g.stroke(); disc(g, AK.ink, 0,0, r * 0.32); bf(g, AK.ink, [[0,0],[cos(k) * r * 0.62, sin(k) * r * 0.62]], 1.8); bf(g, AK.ink, [[0,0],[cos(k * 0.24 - 1) * r * 0.46, sin(k * 0.24 - 1) * r * 0.46]], 2.4); disc(g, W, r * 0.3, -r * 0.36, r * 0.13); g.restore(); }); g.globalAlpha = 1;
} });
X.kind('ak_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 못처럼 생긴 긴 칼이 비스듬히 지나간다
  var q = U.follow(V, p), u = out(f * 3), a = min(1, (1 - f) * 3), L = 58; U.frame(g, q[0], q[1] - 6, p.b, function () { g.globalAlpha = a; g.fillStyle = AK.eyeD; U.lens(g, -L, -L + u * L * 2,7 * (1 - f * 0.5)); g.fill(); g.fillStyle = W; U.lens(g, -L, -L + u * L * 2,3 * (1 - f * 0.5)); g.fill(); if (u < 1 || f < 0.5) { g.translate(-L + u * L * 2 - 20,0); pk(g, AK.ink, AK.steel, [[-34,-2.6],[22,-2.2],[32,0],[22,2.2],[-34,2.6]], 2); pk(g, AK.ink, AK.steel, [[-38,-7],[-33,-7],[-33,7],[-38,7]], 2); } }); g.globalAlpha = 1;
} });
function akih(sid, big) {
  var B = big ? [0.62,0.76,0.9,1.44] : [0.88], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,4] : [1], k: big ? 1.16 : 1, desc: big ? '앞일을 보는 눈으로 적이 갈 자리를 읽어 세 번 베고, 큰 여우를 부른다. 5칸 안의 적 하나에게 모두 더해 400%. 마지막에 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '손으로 여우 꼴을 만들어 부른다. 하늘에서 내려온 큰 여우가 5칸 안의 적 하나를 물어 320%. 게이지를 50 깎고 8초 동안 느리게 한다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'aki', big, {
    cast: function (c) { con(c); var o = c.o, q = marks(c)[0] || [c.cx, c.cy, null], T = B[n]; c.dim(big ? 1.9 : 1.4).castPose(big ? AK.eye : AK.fur).sfx(big ? 'ready' : 'runeTick'); if (big) c.fx('ak_eye', { x: o[0] + c.s0 * 0.8, y: o[1] - 3.6, tid: q[2], lx: q[0], ly: q[1], s: c.s0, r: 19, dur: 1.02 }); c.at(big ? 0.86 : 0.04, function () { c.fx('ak_hand', { x: o[0], y: o[1], s: c.s0, sz: big ? 0.98 : 1, go: big ? 0.3 : 0.44, dur: big ? 0.72 : 0.96 }); }); c.at(T - 0.4, function () { q = marks(c)[0] || q; c.sfx('fallWhistle').fx('ak_fox', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], sz: big ? 1.12 : 0.92, go: 0.4, dur: big ? 1.05 : 0.95 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1]; if (!last) { c.sfx('slash').shake(0.16).stop(0.03).fx('ak_cut', { x: x, y: y, tid: q[2], lx: x, ly: y, b: [0.7,2.5,0][i], dur: 0.32 }); c.burst(x, y - 0.3, [AK.steel, AK.eye], 5, { spd: 110, up: 20, life: 0.32, size: 1.9 }); return; }
      c.boom('slam').sfx('kick').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.08).flash(AK.lit, big ? 0.09 : 0.06).light(x, y, 44, AK.fur, 0.75,0.5); if (big) c.wash(AK.dark, 0.1,0.8); c.fx('crack', { x: x, y: y + 0.4, r: big ? 44 : 34, n: 10, c: AK.dark, dur: 2.4 }); bits(c, x, y, [AK.fur, AK.white, AK.gum], big ? 20 : 14, { spd: 140, up: 80, grav: 180, life: 0.6, size: 2.5 });
    } });
}

// ───────── 이누마키 토게 · 확성기로 한마디 하면, 소리가 굳어 적을 붙든다 / 부풀어 오르다 터진다 ─────────
var IN = { ink: '#1c1c2c', horn: '#f0f0f4', shade: '#a8b0c4', red: '#d83a4c', wave: '#b888ff', pale: '#f0e4ff', deep: '#5c38a8', cream: '#fff0d8' };
X.kind('in_horn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손잡이를 쥔 확성기. 소리가 나갈 때마다 나팔이 떨린다
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), q = 0, in0; p.ts.forEach(function (t) { if (el > t - 0.02) q = max(q, 1 - (el - t) / 0.2); }); in0 = X.ease(sg(el, p.ts[p.ts.length - 1] - 0.34, p.ts[p.ts.length - 1] - 0.06)) * (el < p.ts[p.ts.length - 1] ? 1 : 0); put(g, x, y - 22, p.s * p.sz * (1 - in0 * 0.12), p.sz * (1 + in0 * 0.1), -0.12 + p.b + (V.calmN ? 0 : sin(el * 90) * 0.05 * max(0, q)), function () { g.globalAlpha = a; pk(g, IN.ink, IN.shade, [[-8,6],[0,6],[-4,26],[-13,25]], 2.6); pk(g, IN.ink, IN.red, [[-26,-8],[-12,-9],[-12,9],[-26,8]], 2.6); pk(g, IN.ink, IN.horn, [[-13,-8],[6,-10],[30,-26 - q * 4],[30,26 + q * 4],[6,10],[-13,8]], 3); poly(g, IN.shade, [[-13,2],[6,3],[29,10],[29,24 + q * 4],[6,9],[-13,7]]); pk(g, IN.ink, IN.red, [[29,-28 - q * 4],[35,-28 - q * 4],[35,28 + q * 4],[29,28 + q * 4]], 2.6); g.globalAlpha = a; dk(g, IN.ink, IN.deep, 35,0,5,27 + q * 4,2.2); disc(g, IN.ink, 36,0,2.6,11); }); g.globalAlpha = 1;
} });
X.kind('in_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뾰족한 이빨이 돋은 소리 물결이 부채꼴로 나아간다
  var i, j, u, r, a, P, sp = 0.62; U.frame(g, x, y - 22, p.a, function () { for (i = 0; i < p.n; i++) { u = f * 1.5 - i * 0.12; if (u <= 0 || u >= 1) continue; r = 22 + u * p.r; a = min(1, (1 - u) * 2.4); [[IN.ink, 5.4],[i % 2 ? IN.wave : IN.pale, 3.4]].forEach(function (m) { P = []; for (j = 0; j <= 16; j++) { var b = -sp + j / 16 * sp * 2, d = r * (j % 2 ? 1.07 : 0.97); P.push([cos(b) * d, sin(b) * d]); } g.globalAlpha = a; bf(g, m[0], P, function (v) { return m[1] * (0.4 + 0.6 * sin(PI * v)) * (1 - u * 0.3); }); }); } }); g.globalAlpha = 1;
} });
X.kind('in_hold', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리가 굳어 생긴 고리와 쐐기 넷이 적을 붙들고 떤다
  var q = U.follow(V, p), el = f * p.dur, o = out(f * 7), a = min(1, (1 - f) * 7), i, j = V.calmN ? 0 : sin(el * 80) * 0.8, k = V.calmN ? 0.4 : el * 2; x = q[0] + j; y = q[1] - 5; g.globalAlpha = a * 0.22; disc(g, IN.wave, x, y, 16,18); g.globalAlpha = a; [[IN.ink, 5],[IN.wave, 3],[IN.pale, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; ell(g, x, y - 7,15 * (2 - o), 5.4 * (2 - o)); g.stroke(); ell(g, x, y + 7,15 * (2 - o), 5.4 * (2 - o)); g.stroke(); }); for (i = 0; i < 4; i++) { var b = i * PI / 2 + PI / 4 + k * 0.1, d = 17 + (1 - o) * 30; U.frame(g, x + cos(b) * d, y + sin(b) * d, b + PI, function () { g.globalAlpha = a; pk(g, IN.ink, IN.pale, [[6,0],[-3,-3.6],[-1,0],[-3,3.6]], 1.6); }); } g.globalAlpha = 1;
} });
X.kind('in_pop', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리가 안에서 부풀어 올라 탱탱해지다가 터진다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), t = sg(el, p.go, p.dur), i, b, r, k = V.calmN ? 0 : sin(el * 70) * u * 1.4; x = q[0]; y = q[1] - 6; if (!t) { r = 8 + p.r * 0.62 * u * u + k; g.globalAlpha = 0.6; disc(g, IN.deep, x, y, r + 3, r + 2); g.globalAlpha = 0.5; disc(g, IN.wave, x, y, r, r * 0.96); g.globalAlpha = 0.9; g.strokeStyle = IN.pale; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 4; i++) { b = i * PI / 2 + 0.6; g.moveTo(x + cos(b) * r * 0.3, y + sin(b) * r * 0.3); g.lineTo(x + cos(b + 0.24) * r * 0.62, y + sin(b + 0.24) * r * 0.62); g.lineTo(x + cos(b) * r * 0.94, y + sin(b) * r * 0.94); } g.stroke(); disc(g, W, x - r * 0.4, y - r * 0.44, r * 0.18, r * 0.12); g.globalAlpha = 1; return; } var o = out(t * 2.6), a = 1 - t; [[IN.ink, 1.12,1],[IN.wave, 1,1],[IN.pale, 0.66,1],[W, 0.34,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 20; i++) { b = i * PI / 10 + 0.1; r = p.r * o * m[1] * (i % 2 ? 0.52 : 0.95 + hs(i, p.sd) * 0.4); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + sin(b) * r * 0.86); } g.closePath(); g.fill(); }); for (i = 0; i < 7; i++) { b = i * 0.9 + 0.2; g.globalAlpha = a; g.strokeStyle = IN.wave; g.lineWidth = 3 * a; g.beginPath(); g.arc(x + cos(b) * p.r * (0.6 + o * 0.7), y + sin(b) * p.r * (0.5 + o * 0.6), 5, b - 1, b + 1.4); g.stroke(); } g.globalAlpha = 1;
} });
function inuk(sid, big) {
  var B = big ? [0.4,0.58,1.18] : [0.4,0.6,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,3] : [1,1,2], k: big ? 1.24 : 1.3, desc: big ? '확성기로 두 번 붙들고, 한마디로 터뜨린다. 적 넷에게 모두 더해 220%. 마지막에 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' : '확성기에 대고 한마디 한다. 굳은 소리가 적 넷을 붙들고 세 번 울려 모두 더해 170%. 마지막에 6초 동안 느리게 하고 한 칸 밀어낸다. 말한 대로 된다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  reg(sid, 'inumaki', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, M = mid(marks(c), c), b = Math.atan2(M[1] - o[1] + 1.4, Math.abs(M[0] - o[0]) + 0.1); c.ib = max(-0.4, min(0.4, b)); c.dim(big ? 1.7 : 1.4).castPose(IN.wave).sfx('charge').fx('in_horn', { x: o[0] - s * 0.3, y: o[1] - 0.4, s: s, b: c.ib, ts: B, sz: big ? 0.94 : 0.84, dur: B[n] + 0.5 }); if (big) c.at(B[1] + 0.14, function () { marks(c).slice(0,5).forEach(function (q) { c.fx('in_pop', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], r: 35, go: B[n] - B[1] - 0.14, dur: B[n] - B[1] - 0.14 + 0.62 }); }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c), o = c.o, s = c.s0, a = s > 0 ? c.ib : PI - c.ib; c.sfx('shout').shake(last ? 0.2 : 0.12).fx('in_wave', { x: o[0] + s * 2.4, y: o[1], a: a, n: last ? 6 : 4, r: last ? (big ? 120 : 96) : 76, dur: last ? 0.7 : 0.5 }); Q.slice(0,5).forEach(function (q) { if (!i) c.fx('in_hold', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: big ? B[1] + 0.2 - B[0] : B[n] - B[0] + 0.3 }); c.burst(q[0], q[1] - 0.3, [IN.wave, IN.pale], last ? 5 : 3, { spd: last ? 130 : 70, up: 30, life: 0.4, size: 2 }); }); if (!last) return;
      c.boom(big ? 'boom' : 'shout').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).flash(IN.pale, big ? 0.1 : 0.06).light(M[0], M[1], 44, IN.wave, 0.8,0.5); if (big) { c.wash(IN.deep, 0.1,0.8); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: 42, n: 10, c: IN.wave, dur: 2.3 }); } else Q.slice(0,5).forEach(function (q) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: a + PI / 2, len: 40, w: 3.4, core: W, c: IN.wave, dur: 0.3 }); });
    } });
}

// 원래 쓰던 회전 그림자만 남겼다. 금바늘 뒤에서 같은 축으로 돈다.
var YO = { dress: '#1a1018', rim: '#ff6c84', red: '#d0203c' };
U.roseShadow = function (g, c) {
  var w = 22 + 5 * Math.abs(c); sil(g, [['p', [[-5,-26],[5,-26],[w * 0.8,-8],[w + 3,-3 + c * 3],[w * 0.5,-1],[w * 0.2,2],[-w * 0.2,0],[-w * 0.6,2],[-w - 2,-3 - c * 3],[-w * 0.7,-9]]],['p', [[-6,-25],[6,-25],[7,-41],[-7,-41]]],['d', 0,-48,6,7],['d', c * 4,-54,4.6,4],['l', [[-5,-38],[-14,-36],[c * -26,-33]], 2.3],['l', [[5,-38],[14,-36],[c * 26,-33]], 2.3],['l', [[-3,0],[-4 - c * 3,8]], 2],['l', [[3,0],[5 + c * 4,6]], 2]], YO.dress, YO.rim, 1.5); poly(g, YO.red, [[-3 + c * 4,-56],[3 + c * 4,-58],[5 + c * 4,-53],[c * 4,-51]]);
};
// 금바늘과 장미는 rosepoint.js에서 실제 명중과 이동을 따라 그린다.
function yorf(sid, big) {
  var B = big ? [0.32,0.47,0.62,0.77,1.28] : [0.32,0.5,0.68,1.06];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.2] : [1,1,1,1.7], k: big ? 1.18 : 1.17, desc: big ? '돌며 춤추듯 적 셋을 네 번 찌르고, 가시 돋친 붉은 장미를 피운다. 모두 더해 기공 260%. 마지막에 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' : '긴 바늘 두 자루로 적 셋을 네 번 찔러 모두 더해 기공 200%. 마지막에 방어를 8초 동안 20% 낮춘다. 찌르고 나서 꼭 사과한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
}

// 판다의 북과 주먹은 drumdrive.js에서 실제 타격에 맞춰 그린다.
function pand(sid, big) {
  var B = big ? [0.42,0.56,0.7,0.84,1.3] : [0.42,0.6,0.78,1.16];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.4] : [1,1,1,2], k: big ? 1.33 : 1.33, desc: big ? '땅을 큰북처럼 네 번 두드리고, 두 주먹으로 한 번 더 내리친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고, 내 공격이 12초 동안 35% 오른다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' : '고릴라의 핵으로 바꿔 북 치듯 네 번 두드린다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
}

// ───────── 크리링 · 손바닥 위에서 갈리는 빛의 톱날 원반, 공간째 갈라지는 직선 / 여러 장이 갈라져 엇갈려 간다 ─────────
var KR = { ink: '#4a3208', rim: '#ffb428', gold: '#ffe068', pale: '#fffbe0', skin: '#f4c898', gi: '#f07830', giD: '#b84c18', blue: '#2c4c98', dark: '#181024' };
function saw(g, V, r, ty, t, a) {      // 톱날 원반. ty = 눕힌 정도
  var i, b, n = 22, q = V.calmN ? 0 : t * 26; g.save(); g.scale(1, ty); [[KR.ink, 1.1,1.24],[KR.rim, 1,1.15],[KR.gold, 0.84,0.97]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + q; g[i ? 'lineTo' : 'moveTo'](cos(b) * r * m[1], sin(b) * r * m[1]); g.lineTo(cos(b + 0.24) * r * m[2], sin(b + 0.24) * r * m[2]); } g.closePath(); g.fill(); }); disc(g, KR.pale, 0,0, r * 0.66); g.strokeStyle = KR.rim; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 3; i++) { b = i * PI * 2 / 3 - q * 0.7; g.moveTo(cos(b) * r * 0.2, sin(b) * r * 0.2); g.quadraticCurveTo(cos(b + 0.5) * r * 0.5, sin(b + 0.5) * r * 0.5, cos(b + 1.1) * r * 0.8, sin(b + 1.1) * r * 0.8); } g.stroke(); disc(g, W, 0,0, r * 0.28); g.restore();
}
X.kind('kr_palm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위로 든 손바닥, 그 위에서 점점 커지는 원반. 던지는 순간 손이 앞으로 꺾인다
  var el = f * p.dur, u = X.ease(sg(el, 0.02, p.go - 0.08)), q = X.ease(sg(el, p.go - 0.07, p.go + 0.03)), a = min(1, f * 9) * min(1, (1 - f) * 6), i; put(g, x, y - 8, p.s * p.sz, p.sz, q * 0.85 - 0.06, function () { g.globalAlpha = a; pk(g, KR.ink, KR.gi, [[-11,0],[11,0],[13,-19],[-13,-19]], 2.8); poly(g, KR.giD, [[-10,-1],[-3,-1],[-5,-18],[-12,-18]]); pk(g, KR.ink, KR.blue, [[-8,-18],[8,-18],[8,-27],[-8,-27]], 2.6); pk(g, KR.ink, KR.skin, [[-7,-26],[7,-26],[10,-36],[9,-42],[-9,-42],[-10,-36]], 2.6); for (i = 0; i < 4; i++) lim(g, KR.ink, KR.skin, [[-7.4 + i * 4.8,-40],[-9.6 + i * 6.4,-49 - (i === 1 || i === 2 ? 3 : 0)]], 2.3); lim(g, KR.ink, KR.skin, [[8,-34],[15,-40]], 2.4); if (q < 1) { g.translate(0,-60 - u * 5); g.globalAlpha = a * 0.3; disc(g, KR.gold, 0,0,14 + u * 28,7 + u * 13); saw(g, V, 6 + u * p.r, 0.38, el, a * (1 - sg(q, 0.7,1))); if (!V.calmN) for (i = 0; i < 6; i++) { var b = el * 14 + i * 1.05; g.globalAlpha = a * u; g.fillStyle = KR.pale; g.save(); g.translate(cos(b) * (12 + u * p.r), sin(b) * (5 + u * p.r * 0.4)); g.rotate(b + PI / 2); U.lens(g, -9,9,1.4); g.fill(); g.restore(); } } }); g.globalAlpha = 1;
} });
X.kind('kr_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가는 원반. 뒤로 빛 꼬리, 지난 자리에 갈라진 금
  var u = min(1, f * p.dur / p.go), a = min(1, f * 14) * (1 - sg(f, p.go / p.dur, 1)), D = p.D * (u * 0.4 + u * u * 0.6), by = sin(PI * u) * p.bow, h = p.hd; U.frame(g, x, y - 5, p.a, function () { if (!p.lean) { g.globalAlpha = a * 0.8; bf(g, KR.dark, [[4,0],[D * 0.5, by * 0.75],[D, by]], function (v) { return 1 + 2.4 * v; }); g.globalAlpha = a; bf(g, KR.rim, [[max(0, D - 62), by * 0.6],[D - 26, by * 0.9],[D, by]], function (v) { return 8 * v * v; }); bf(g, KR.pale, [[max(0, D - 48), by * 0.7],[D, by]], function (v) { return 3.6 * v * v; }); } g.save(); g.translate(D, by); g.rotate(-p.a); saw(g, V, h, 0.46, f * p.dur, a); g.restore(); }); g.globalAlpha = 1;
} });
X.kind('kr_split', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 박자 늦게, 지나간 줄을 따라 공간이 위아래로 어긋난다
  var o = X.ease(sg(f, 0,0.16)), z = sg(f, 0.45,1), a = 1 - z, i, n = 9, A = [], B = []; for (i = 0; i <= n; i++) { var w = p.w * sin(PI * min(1, i / n * 0.94 + 0.05)) * o * (1 - z); A.push([i / n * p.D, -w * (0.6 + hs(i, 3) * 0.5)]); B.unshift([i / n * p.D, w * (0.6 + hs(i, 4) * 0.5)]); } U.frame(g, x, y - 4, p.a, function () { g.globalAlpha = a; pk(g, KR.rim, KR.dark, A.concat(B), 7); pts(g, A.concat(B)); g.strokeStyle = KR.pale; g.lineWidth = 2.2; g.stroke(); g.fillStyle = W; g.globalAlpha = 1 - sg(f, 0.1,0.4); U.lens(g, -14, p.D + 16,4.4); g.fill(); for (i = 0; i < 9; i++) { var s = i % 2 ? 1 : -1, X1 = p.D * (0.1 + 0.1 * i), Y1 = s * (p.w * 0.8 + f * 26 * (0.6 + hs(i, 6))); g.globalAlpha = a; g.save(); g.translate(X1, Y1); g.rotate(f * 6 * s + i); pk(g, KR.ink, KR.gold, [[-4,-2],[3,-3.4],[4,2],[-2,3]], 1.4); g.restore(); } }); g.globalAlpha = 1;
} });
function kril(sid, big) {
  var B = big ? [0.56,0.72,0.88,1.36] : [0.62,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1.6], k: big ? 1.12 : 1.08, desc: big ? '톱날 원반을 세 장 거푸 던지고, 마지막에 줄 전체를 가른다. 직선 6칸에 모두 더해 340%. 마지막에 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '기로 만든 톱날 원반을 던진다. 지나간 자리가 한 박자 늦게 갈라져, 직선 6칸에 모두 더해 270%. 마지막에 두 칸 밀어낸다. 맞기만 하면 누구든 벤다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'krillin', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 1.8 : 1.5).castPose(KR.gold).sfx('charge').fx('kr_palm', { x: o[0], y: o[1], s: s, sz: 0.94, r: big ? 24 : 21, go: B[0] - 0.08, dur: B[0] + 0.2 }); if (big) c.at(B[2] + 0.06, function () { c.sfx('charge').fx('kr_palm', { x: o[0], y: o[1], s: s, sz: 1, r: 30, go: 0.32, dur: 0.54 }); }); },
    beat: function (c, i, last) {
      var o = c.o, a = c.a0, Q = marks(c), T = 6 * 16 + 14; function disk(bow, r, go) { c.fx('kr_disc', { x: o[0], y: o[1], a: a, D: T, bow: bow, hd: r, go: go, lean: c.lite, dur: go + 0.12 }); } if (!last) { c.sfx('whirl').shake(0.14); disk(big ? [-26,26,0][i] : 0, big ? 17 : 24,0.24); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: a + (i - 1) * 0.3, len: 34, w: 2.6, core: W, c: KR.rim, dur: 0.22 }); }); return; }
      if (big) disk(0,32,0.2); c.boom('slash').sfx('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.08).flash(KR.pale, big ? 0.1 : 0.06).light(c.cx, c.cy, 44, KR.gold, 0.8,0.5); if (big) c.wash(KR.rim, 0.09,0.7); c.fx('kr_split', { x: o[0] + cos(a) * 0.6, y: o[1] + sin(a) * 0.6, a: a, D: T - 10, w: big ? 17 : 11, dur: big ? 0.85 : 0.7 }); c.fx('uf_scar', { x: o[0], y: o[1], a: a, len: T, w: big ? 5 : 3.6, c: KR.rim, dur: 2.2 }); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[KR.gold, KR.pale, KR.rim], big ? 5 : 3); });
    } });
}

// 코비의 물벽과 파도. 주먹과 물살은 brine.js에서 실제 타격에 맞춰 함께 그린다.
var KO = { ink: '#14203c', sea: '#2c7cc8', deep: '#184c90', foam: '#f0fbff', lit: '#8cd8ff' };
X.kind('ko_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 주먹이 닿은 자리에서 둥글게 일어서는 물의 벽
  var o = out(f * 2), a = 1 - sg(f, 0.55,1), r = p.r * (0.3 + 0.7 * o), h = p.h * sin(PI * min(1, f * 1.15 + 0.12)), i, n = p.n; [[-1,0],[0,1]].forEach(function (hf) { var z0 = hf[0] < 0; [[KO.ink, 2.4],[z0 ? KO.deep : KO.sea, 0],[KO.lit, -5]].forEach(function (m, mi) { g.globalAlpha = a * (mi === 2 ? 0.8 : 1); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= n; i++) { var b = (z0 ? PI : 0) + i / n * PI, w = 0.75 + hs(i + (z0 ? 20 : 0), 3) * 0.5, X1 = x + cos(b) * r, Y1 = y + sin(b) * r * 0.58; g[i ? 'lineTo' : 'moveTo'](X1 + cos(b) * 5, Y1 - h * w - m[1]); if (i < n) { b += PI / n / 2; g.lineTo(x + cos(b) * (r + 4), y + sin(b) * r * 0.58 - h * 0.84 - m[1]); } } for (i = n; i >= 0; i--) { b = (z0 ? PI : 0) + i / n * PI; g.lineTo(x + cos(b) * r, y + sin(b) * r * 0.58 + m[1] * 0.6 - (mi === 2 ? h * 0.2 : 0)); } g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = KO.foam; var L = []; for (i = 0; i <= n * 3; i++) { var c = (z0 ? PI : 0) + i / n / 3 * PI, w2 = 0.86 + hs(i + (z0 ? 60 : 0), 3) * 0.28; L.push([x + cos(c) * (r + 5), y + sin(c) * r * 0.58 - h * w2 - 1, (3 + hs(i, 8) * 2.6) * (0.3 + a * 0.7)]); } puffs(g, L); }); g.globalAlpha = 1;
} });
X.kind('ko_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에서 일어선 파도. 물마루가 말려 큰 주먹 꼴이 되고, 앞으로 넘어진다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go - 0.24)), q = X.ease(sg(el, p.go - 0.13, p.go)), t = sg(el, p.go + 0.06, p.dur), a = min(1, f * 6) * (1 - t), s = p.s, i, w = V.calmN ? 0 : sin(el * 8) * 2; put(g, x - s * (30 - q * 40), y + 10, s * p.sz, p.sz * (1 - q * 0.24), q * 0.34, function () { var h = 92 * u; g.globalAlpha = a; [[KO.ink, 3],[KO.sea, 0]].forEach(function (m) { var e = m[1]; g.beginPath(); g.moveTo(-54 - e, 6 + e); g.bezierCurveTo(-44 - e, -h * 0.5,-36, -h - e, 2, -h * 1.04 - e); g.bezierCurveTo(26, -h * 1.06 - e, 50 + e, -h * 0.94,46 + e, -h * 0.62); g.bezierCurveTo(43, -h * 0.4 + e, 22, -h * 0.4 + e, 15, -h * 0.52); g.bezierCurveTo(16, -h * 0.3,26,-6,48 + e, 6 + e); g.closePath(); g.fillStyle = m[0]; g.fill(); }); g.strokeStyle = KO.deep; g.lineWidth = 4; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(-40 + i * 11,0); g.bezierCurveTo(-34 + i * 11, -h * 0.4,-24 + i * 9, -h * 0.76,2 + i * 6, -h * (0.88 - i * 0.09)); } g.stroke(); g.strokeStyle = KO.lit; g.lineWidth = 2.4; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(29, -h * (0.88 - i * 0.12)); g.quadraticCurveTo(40, -h * (0.88 - i * 0.12), 44, -h * (0.8 - i * 0.1)); } g.stroke(); g.fillStyle = KO.foam; puffs(g, [[-14, -h * 1.0,7],[-2, -h * 1.07,8],[11, -h * 1.09,8.6],[24, -h * 1.05,8],[36, -h * 0.97,7.4],[44, -h * 0.84,6.6],[47, -h * 0.68,6],[40, -h * 0.5,5],[-46,4,8],[-32,6 + w, 9],[-16,5,8],[0,7 - w, 9],[18,5,8],[34,6 + w, 9],[47,5,7]].map(function (q) { return [q[0], q[1] + w * 0.4, q[2] * min(1, u * 1.4)]; })); }); g.globalAlpha = 1;
} });
function kobyf(sid, big) {
  var B = big ? [0.6,0.76,1.4] : [0.72,0.98];
  U.combo(sid, { beats: B, w: big ? [1,1,3] : [2,1], k: big ? 1.17 : 1.12, desc: big ? '물러서지 않고 두 번 내지르고, 등 뒤에서 일어선 파도와 함께 한 번 더 친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고, 내 공격이 12초 동안 35% 오른다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '온 힘을 주먹 하나에 모아 내지르고, 물보라가 한 번 더 친다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 한 칸 밀어낸다. 용기가 나서 내 공격이 10초 동안 25% 오른다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
}

yoru('w_yoruichi', false); yoru('w_yoruichi_x', true); noba('w_nobara', false); noba('w_nobara_x', true); akih('w_aki', false); akih('w_aki_x', true); inuk('w_inumaki', false); inuk('w_inumaki_x', true); yorf('w_yor', false); yorf('w_yor_x', true);
pand('w_panda', false); pand('w_panda_x', true); kril('w_krillin', false); kril('w_krillin_x', true); kobyf('w_koby', false); kobyf('w_koby_x', true);
})();
