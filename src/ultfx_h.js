// 명품 필살기 (h): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   리바이 = 바퀴처럼 도는 소용돌이, 미카사 = 곧게 내리꽂히는 쌍칼. 스톰 = 회오리 구름과 그 눈, 타츠마키 = 떠오른 바위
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

// ───────── 프리저 · 손가락 끝의 가는 빛줄기 / 손가락 하나로 떨어뜨리는 별 ─────────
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
      if (big && last) { var M = mid(Q, c); c.boom('meteorHit').shake(0.45).stop(0.09).light(M[0], M[1], 44, '#ff7a2a', 0.8, 0.5).fx('crack', { x: M[0], y: M[1] + 0.3, r: 46, n: 12, c: '#ff5a2a', dur: 2.6 }); c.at(0.2, function () { c.sfx('explode').flash('#ffd0a0', 0.1).wash('#ff4aa0', 0.1, 0.7); bits(c, M[0], M[1], ['#ffb03a', '#ff4aa0', '#4a2030'], 24); }); return; }
      Q.slice(0, 5).forEach(function (q, j) { var m = last || j === i % Q.length; c.fx('friz_beam', { x: tx, y: ty, x1: q[0], y1: q[1], w: last ? 3.4 : m ? 2.6 : 1.3, C: C, dur: last ? 0.42 : 0.24 }); if (m) { c.burst(q[0], q[1], [C.rim, C.core, C.deep], last ? 7 : 4, { spd: 110, up: 20, life: 0.35, size: 1.9 }); if (last) c.fx('crack', { x: q[0], y: q[1] + 0.3, r: 14, n: 5, c: C.rim, dur: 1.6 }); } });
      if (last) c.boom('beam').shake(0.3).stop(0.07).flash(C.core, 0.07).light(c.cx, c.cy, 36, C.rim, 0.75, 0.4); else c.sfx('beam').shake(0.1).light(tx, ty, 22, C.rim, 0.7, 0.15);
    } });
}

// ───────── 히츠가야 토시로 · 얼음 용이 적 사이를 누빈다 / 등에 돋는 얼음 날개와 큰 얼음꽃 ─────────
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
      c.at(0.14, function () { c.boom('dragon').fx('toshi_drag', { x: c.o[0], y: c.o[1], P: trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 4]; }), 8), go: B[n] - 0.24, s: s, sz: big ? 1.15 : 1, dur: B[n] }); });
    },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('freeze').shake(0.12); Q.forEach(function (q, j) { if (j % n === i || (i === n - 1 && j > i)) c.fx('toshi_ice', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], sz: 0.9, dur: B[n] - B[i] + 0.02 }); c.burst(q[0], q[1], [TS.core, TS.rim], 3, { spd: 60, up: 30, life: 0.35, size: 1.8 }); }); return; }
      c.boom('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(TS.core, big ? 0.1 : 0.07).light(M[0], M[1], 44, TS.rim, 0.75, 0.5); if (big) c.wash(TS.mid, 0.1, 0.8);
      if (big) c.fx('toshi_bloom', { x: M[0], y: M[1], r: 66, dur: 0.85 }); Q.slice(0, 5).forEach(function (q, j) { if (!big) c.fx('toshi_bloom', { x: q[0], y: q[1], r: 25 + (j % 2) * 7, dur: 0.6 }); bits(c, q[0], q[1], [TS.core, TS.rim, TS.mid], big ? 6 : 5, { spd: 120, up: 80, grav: 200, life: 0.7, size: 2.5 }); }); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 44 : 28, n: 9, c: TS.rim, dur: 2.4 });
    } });
}

// ───────── 로이 머스탱 · 손가락을 튕기면 실 같은 불씨가 달려가 터진다 / 한 번 더 튕기면 불바다 ─────────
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
      var Q = marks(c), o = c.o; if (!last) { c.sfx('explode').shake(0.16).light(c.cx, c.cy, 34, RM.rim, 0.6, 0.25); Q.slice(0, 6).forEach(function (q, j) { if (Q.length < 3 || j % 2 === i % 2) c.fx('roy_fire', { x: q[0], y: q[1], r: 17, n: 3, dur: 0.42 }); c.burst(q[0], q[1], [RM.mid, RM.rim, '#4a3028'], 3, { spd: 80, up: 60, life: 0.4, size: 2 }); }); return; }
      c.boom('fireRoar').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(RM.mid, big ? 0.1 : 0.08).light(o[0], o[1], 44, RM.rim, 0.85, 0.7); if (big) c.wash(RM.rim, 0.1, 0.8); c.fx('roy_sea', { x: o[0], y: o[1], r: big ? 66 : 54, h: big ? 36 : 28, lean: c.lite, dur: big ? 0.85 : 0.75 }); if (big) c.at(0.16, function () { c.sfx('explode').fx('roy_sea', { x: o[0], y: o[1], r: 40, h: 50, lean: 1, dur: 0.6 }); }); Q.slice(0, 6).forEach(function (q) { bits(c, q[0], q[1], [RM.mid, RM.rim, '#3a2420'], big ? 4 : 3); }); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 36, n: 10, c: RM.rim, dur: 2.4 });
    } });
}

// ───────── 우르키오라 · 검은 박쥐 날개와 초록 테의 검은 빛 / 두 손으로 던지는 번개 창 ─────────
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
      c.shake(0.2).stop(0.05).light(x, y, 34, UQ.rim, 0.7, 0.4); if (big) { c.boom('zap').fx('ulq_lance', { x: c.o[0], y: c.o[1] - 1, x1: x, y1: y, dur: go }); c.at(0.12, function () { c.sfx('quakeHit').shake(0.2).burst(x, y, [UQ.rim, UQ.core, UQ.ink], 10, { spd: 130, up: 30, life: 0.4, size: 2 }); c.fx('ulq_void', { x: x, y: y, r: 18, go: 0.001, dur: 0.35 }); }); } else { c.boom('beam').fx('ulq_cero', { x: hx, y: hy, x1: x, y1: y, w: 10, dur: 0.46 }); c.spray(x, y, [UQ.rim, UQ.core, UQ.ink], 12, a, 0.5, { spd: 150, up: 14, life: 0.4, size: 2 }); }
      c.fx('uf_scar', { x: hx, y: hy + 0.35, a: a, len: Math.hypot(x - hx, y - hy) * 16 + (big ? 0 : 30), w: big ? 1.6 : 3, c: UQ.ink, c2: UQ.rim, grow: 0.1, dur: 2.4 });
      c.at(go - 0.24, function () { c.sfx('dark').fx('ulq_void', { x: x, y: y, r: big ? 41 : 28, go: 0.24, dur: big ? 0.88 : 0.7 }); }); c.at(go, function () { c.boom('thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(UQ.rim, big ? 0.09 : 0.06).light(x, y, 44, UQ.rim, 0.85, 0.5); if (big) c.wash(UQ.deep, 0.1, 0.8); c.fx('crack', { x: x, y: y + 0.3, r: big ? 46 : 28, n: big ? 12 : 8, c: UQ.rim, dur: 2.5 }); bits(c, x, y, [UQ.rim, UQ.core, UQ.ink], big ? 24 : 14); });
    } });
}

// ───────── 바쿠고 카츠키 · 폭발을 휘감고 돌며 떨어진다 / 잔 폭발이 모여 한 번에 ─────────
var BK = { smoke: '#2c2422', deep: '#c23a0c', rim: '#ff8a1c', mid: '#ffd23a', core: '#fffbe0' };
X.kind('baku_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위는 넓고 아래는 뾰족한 폭발의 소용돌이
  var el = f * p.dur, dn = sg(f, 0, 0.78), H = p.h, top = y - H * (1.15 - 0.15 * dn), a = min(1, f * 8) * (f > 0.85 ? (1 - f) / 0.15 : 1), n = 7, i, u, r, yy, sp = V.calmN ? 0.7 : el * 22, b, tip = y - H * (1 - dn); for (i = 0; i < n; i++) { u = i / (n - 1); yy = top + (tip - top) * u; r = p.r * (1 - u * 0.86); [[1.16, BK.smoke, 0.95, 0], [1, i % 2 ? BK.rim : BK.deep, 1, 0.5], [0.72, BK.mid, 1, 1]].forEach(function (m) { b = sp - i * 0.9 + m[3]; g.globalAlpha = a * m[2]; g.fillStyle = m[1]; g.beginPath(); g.ellipse(x, yy, r * m[0], r * 0.36 * m[0] + 3, 0, b, b + 3.7); g.ellipse(x + cos(b) * r * 0.2, yy - 3, r * m[0] * 0.62, r * 0.17 * m[0], 0, b + 3.7, b, true); g.closePath(); g.fill(); }); } g.globalAlpha = a; poly(g, BK.core, [[x - 7, tip - 14], [x + 7, tip - 14], [x, tip + 3]]); g.globalAlpha = 1;
} });
X.kind('baku_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뭉게뭉게 번지는 검은 연기와 삐죽삐죽한 불꽃 별
  var o = out(f * 4), r = p.r * o, a = f > 0.55 ? (1 - f) / 0.45 : 1, i, n = p.n, b, d, A = [], z = 1 - sg(f, 0.2, 0.75); y -= p.r * 0.16; [[BK.smoke, 0.84, 0.4, 1], [BK.deep, 0.66, 0.36, z], [BK.rim, 0.5, 0.33, z]].forEach(function (m, k) { if (!m[3]) return; g.globalAlpha = a * (k ? 1 : 0.92); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + k * 0.4 + p.sd % 3; d = r * (m[1] + f * 0.22 * (k ? 0 : 1)); g.moveTo(x + cos(b) * d + r * m[2], y + sin(b) * d * 0.8); g.arc(x + cos(b) * d, y + sin(b) * d * 0.8, r * m[2] * (0.8 + hs(i, p.sd + k) * 0.35) * (k ? m[3] : 1 - f * 0.3), 0, PI * 2); } g.fill(); g.beginPath(); g.ellipse(x, y, r * m[1], r * m[1] * 0.8, 0, 0, PI * 2); g.fill(); });
  if (z > 0) { for (i = 0; i < 20; i++) { b = i * PI / 10 + 0.1; d = r * (i % 2 ? 0.42 : 0.8 + hs(i, p.sd) * 0.7) * z; A.push([x + cos(b) * d, y + sin(b) * d * 0.85]); } g.globalAlpha = a; poly(g, BK.mid, A); poly(g, BK.core, A.map(function (q) { return [x + (q[0] - x) * 0.6, y + (q[1] - y) * 0.6]; })); } g.globalAlpha = 1;
} });
function baku(sid, big) {
  reg(sid, 'icarus', big, {
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1.1).castPose(BK.rim).sfx('explode'); c.fx('baku_boom', { x: c.o[0], y: c.o[1] + 0.2, r: 16, n: 6, dur: 0.4 }); },
    beat: function (c) {
      var q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], i, go = big ? 1.02 : 0.52, t0 = big ? 0.56 : 0.06; c.shake(0.18).stop(0.05).fx('baku_boom', { x: x, y: y, r: 17, n: 6, dur: 0.36 }); c.burst(x, y, [BK.mid, BK.rim, BK.smoke], 8, { spd: 120, up: 40, life: 0.4, size: 2 });
      if (big) for (i = 0; i < (c.lite ? 6 : 9); i++) (function (i) { c.at(0.08 + i * 0.055, function () { var b = i * 2.4, r = 3.2 - i * 0.26; if (i % 2 === 0) c.sfx('explode').shake(0.12); c.fx('baku_boom', { x: x + cos(b) * r, y: y + sin(b) * r * 0.6 - 0.2, r: 13 + i, n: 6, dur: 0.42 }); }); })(i);
      c.at(t0, function () { c.sfx('whirl').fx('baku_spin', { x: x, y: y, r: big ? 48 : 36, h: big ? 112 : 88, dur: go - t0 + 0.06 }); });
      c.at(go, function () { c.boom('explode').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(BK.mid, big ? 0.1 : 0.08).light(x, y, 44, BK.rim, 0.85, 0.5).streak(big ? 12 : 6, -PI / 2, BK.rim, 0.3, 0.25); if (big) c.wash(BK.rim, 0.1, 0.7); c.fx('baku_boom', { x: x, y: y, r: big ? 50 : 36, n: big ? 10 : 8, dur: big ? 0.85 : 0.72 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 48 : 32, n: big ? 12 : 9, c: BK.rim, dur: 2.6 }); bits(c, x, y, [BK.mid, BK.rim, BK.smoke], big ? 26 : 16, { spd: 150, up: 80, grav: 190, life: 0.65, size: 2.6 }); });
    } });
}

// ───────── 리바이 · 줄을 타고 바퀴처럼 돌며 벤다 / 더 큰 소용돌이, 먼지 한 톨 없이 ─────────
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

// ───────── 미카사 · 곧게 내리꽂히는 쌍칼과 붉은 목도리 ─────────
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

// ───────── 스톰 · 땅 위를 도는 큰 태풍과 그 고요한 눈. 번개는 구름 벽을 따라 휜다 ─────────
var SR = { slate: '#33475c', mid: '#6d8ca4', pale: '#d2e6ee', core: '#fdfff4', bolt: '#dff8a8' };
X.kind('storm_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 내려다본 태풍: 다섯 팔과 빈 눈
  var el = f * p.dur, o = out(f * 4), cl = p.shut ? X.ease(sg(el, p.shut - 0.1, p.shut + 0.05)) : 0, a = 0.7 * (f > 0.72 ? (1 - f) / 0.28 : min(1, f * 6)), r = p.r * o * (1 - cl * 0.24), k = V.calmN ? 0 : -el * (5 + cl * 9), e = 0.34 - cl * 0.27, i, j, b, u, P, n = p.lean ? 4 : 5; g.save(); g.translate(x, y); g.scale(p.s, 0.6); g.rotate(k); for (i = 0; i < n; i++) [[SR.slate, 0.29, 0, 0.9], [SR.mid, 0.17, 0.1, 0.95], [SR.pale, 0.065, 0.2, 1]].forEach(function (m) { P = []; for (j = 0; j <= 8; j++) { u = j / 8; b = i * PI * 2 / n - u * 2.3 + m[2]; P.push([cos(b) * r * (e + (1 - e) * u), sin(b) * r * (e + (1 - e) * u)]); } g.globalAlpha = a * m[3]; g.fillStyle = m[0]; band(g, P, function (q) { return r * m[1] * (1 - q * 0.93) + 0.5; }); g.fill(); }); g.globalAlpha = a; g.strokeStyle = SR.pale; g.lineWidth = 2; ell(g, 0, 0, r * e * 0.94, r * e * 0.94); g.stroke(); g.restore(); g.globalAlpha = 1;
} });
X.kind('storm_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바람에 실려 휘어 가는 번개
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, a = f > 0.45 ? (1 - f) / 0.55 : 1, k = kn(V, f * p.dur, 16), P = [], i, q, d = Math.hypot(tx - x, ty - y) || 1, h = min(1, f * 5), n = 9; for (i = 0; i <= n; i++) { q = i / n * h; P.push([x + (tx - x) * q + (ty - y) / d * sin(PI * q) * p.bow + (i && i < n ? (hs(i + k * 9, p.sd) - 0.5) * 9 : 0), y - 4 + (ty - y + 4) * q - (tx - x) / d * sin(PI * q) * p.bow + (i && i < n ? (hs(i + k * 5, p.sd + 2) - 0.5) * 9 : 0)]); } volt(g, P, p.w, SR.core, SR.bolt, a); if (!p.lean) for (i = 3; i < 8; i += 2) volt(g, zig(P[i][0], P[i][1], P[i][0] + (hs(i, p.sd) - 0.5) * 46, P[i][1] + (hs(i, p.sd + 5) - 0.5) * 34, 3, 4, i, k), p.w * 0.4, SR.core, SR.bolt, a); g.globalAlpha = 1;
} });
X.kind('storm_wind', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바깥으로 풀려 나가는 바람결
  var o = out(f * 1.6), a = 1 - f, i, j, b, P, r; g.save(); g.translate(x, y); g.scale(p.s, 0.6); for (i = 0; i < 6; i++) { P = []; r = p.r * (0.5 + 0.8 * o) * (0.8 + hs(i, p.sd) * 0.4); b = i * 1.05 - o * 1.6; for (j = 0; j <= 6; j++) P.push([cos(b - j * 0.14) * r, sin(b - j * 0.14) * r]); g.globalAlpha = a * 0.85; g.fillStyle = i % 2 ? SR.pale : SR.mid; band(g, P, function (q) { return 4.5 * sin(PI * q) * a + 0.2; }); g.fill(); } g.restore(); g.globalAlpha = 1;
} });
function storm(sid, big) {
  reg(sid, 'storm', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1.2).castPose(SR.pale).sfx('wind'); c.fx('storm_disc', { x: c.cx, y: c.cy, r: big ? 76 : 54, s: c.s0, shut: big ? 0.98 : 0.74, lean: c.lite, dur: big ? 1.5 : 1.12 }); },
    beat: function (c) {
      var q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], s = c.s0, go = big ? 1 : 0.76; c.Q = [[x, y]]; c.boom('zap').shake(0.18).stop(0.05).light(x, y, 36, SR.bolt, 0.8, 0.3); c.fx('storm_arc', { x: c.o[0], y: c.o[1] - 0.6, x1: x, y1: y, bow: s * 26, w: big ? 3 : 2.5, lean: c.lite, dur: 0.4 }); c.burst(x, y, [SR.core, SR.bolt, SR.mid], 9, { spd: 110, up: 30, life: 0.4, size: 2 });
      c.at(go, function () { var i, b, Q = c.Q, r = big ? 4.2 : 3; c.boom('thunderBig').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(SR.core, big ? 0.1 : 0.07).light(x, y, 44, SR.bolt, 0.85, 0.5); if (big) c.wash(SR.mid, 0.1, 0.8); for (i = 0; i < (big ? 6 : 4); i++) { b = i * PI * 2 / (big ? 6 : 4) + 0.5; c.fx('storm_arc', { x: x + cos(b) * r, y: y + sin(b) * r * 0.6, x1: x, y1: y, bow: s * 22, w: big ? 2.7 : 2.1, lean: big ? c.lite || i % 2 : 1, dur: big ? 0.6 : 0.45 }); } c.fx('storm_wind', { x: x, y: y, r: big ? 88 : 60, s: s, dur: big ? 0.9 : 0.7 }); Q.slice(0, 7).forEach(function (p) { bits(c, p[0], p[1], [SR.core, SR.bolt, SR.mid], 3); }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 28, n: big ? 11 : 8, c: SR.bolt, dur: 2.4 }); });
    },
    chain: function (c, a, b, n) { if (!c.Q) c.Q = []; c.Q.push(b); c.at(0.14 + n * (big ? 0.09 : 0.12), function () { c.sfx('zap').fx('storm_arc', { x: a[0], y: a[1], x1: b[0], y1: b[1], bow: (n % 2 ? -1 : 1) * 15, w: big ? 2.4 : 2, lean: 1, dur: 0.34 }); c.burst(b[0], b[1], [SR.core, SR.bolt], 3, { spd: 80, up: 20, life: 0.3, size: 1.8 }); }); } });
}

// ───────── 타츠마키 · 땅을 뜯어 띄우고, 초록 힘으로 비튼다 / 벼랑 둘을 세워 손뼉 치듯 ─────────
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
    cast: function (c) { con(c); var Q = marks(c), M = mid(Q, c), m = c.lite ? 4 : big ? 7 : 6, i, q; c.dim(big ? 1.7 : 1.3).castPose(TT.rim).sfx('quake'); for (i = 0; i < m; i++) { q = Q[i % Q.length]; c.fx('tats_rock', { x: M[0], y: M[1], cx: M[0], cy: M[1], x1: q[0], y1: q[1], b0: i * PI * 2 / m, w: 2.6 * c.s0, r: big ? 62 : 48, sz: 7.5 + (i % 3) * 2.6, go: big ? B[3] + (i % 2) * 0.06 : B[n], dur: B[n] + 0.02 }); } if (big) c.at(0.66, function () { c.sfx('quake').fx('tats_cliff', { x: M[0], y: M[1], h: 92, go: B[n] - 0.66, dur: B[n] - 0.66 + 0.66 }); }); Q.slice(0, 5).forEach(function (q) { c.at(0.16, function () { c.fx('tats_twist', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: B[n] - 0.14 }); }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('qi').shake(0.12).light(M[0], M[1], 36, TT.rim, 0.5, 0.2); Q.forEach(function (q) { c.burst(q[0], q[1] - 0.4, [TT.rim, TT.pale, TT.lit], 3, { spd: 80, up: 30, life: 0.35, size: 2 }); }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(TT.pale, big ? 0.09 : 0.06).light(M[0], M[1], 44, TT.rim, 0.7, 0.4); if (big) c.wash(TT.deep, 0.09, 0.7); Q.slice(0, 5).forEach(function (q) { bits(c, q[0], q[1], [TT.rock, TT.lit, TT.rim], big ? 5 : 6, { spd: 130, up: 80, grav: 200, life: 0.65, size: 3 }); if (!big) c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: 0.4, len: 34, w: 4, core: TT.pale, c: TT.rim, dur: 0.24 }); }); c.fx('crack', { x: M[0], y: M[1] + 0.4, r: big ? 48 : 34, n: big ? 12 : 9, c: TT.rim, dur: 2.5 });
    } });
}

// ───────── 덴지 · 줄을 당기고 전기톱째로 달린다 / 톱머리의 괴물과 엇갈리는 두 톱 ─────────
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
ulq('w_ulquiorra', false); ulq('w_ulquiorra_x', true); baku('w_icarus', false); baku('w_icarus_x', true);
riba('w_ribawi', false); riba('w_ribawi_x', true); mika('w_mikasa', false); mika('w_mikasa_x', true); storm('w_storm', false); storm('w_storm_x', true);
tats('w_tatsumaki', false); tats('w_tatsumaki_x', true); denji('w_denji', false); denji('w_denji_x', true);
})();
