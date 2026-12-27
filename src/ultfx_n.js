// 명품 필살기 (n): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛이야기와 역사 인물은 그 사람의 장면으로: 나는 기계, 여덟 분신, 날개옷. 조각에 k 라는 칸을 주지 않는다 (fx 가 덮어쓴다)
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
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function pals(c, n) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (Q.length < n && w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side === c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q; }      // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function flame(g, C, x, y, w, h, bend, a) {      // 끝이 휘는 불꽃 한 잎
  [[1.22, C[0], 0.5],[1, C[1], 1],[0.66, C[2], 1],[0.36, C[3], 1]].forEach(function (m) { var u = w * m[0], v = h * m[0]; g.globalAlpha = a * m[2]; g.fillStyle = m[1]; g.beginPath(); g.moveTo(x - u * 0.6, y); g.quadraticCurveTo(x - u * 1.5, y - v * 0.42, x - u * 0.2 + bend * 0.2, y - v * 0.62); g.quadraticCurveTo(x + bend * 0.2, y - v * 0.8, x + bend, y - v); g.quadraticCurveTo(x + bend * 0.4 + u * 0.9, y - v * 0.7, x + u * 0.7 + bend * 0.2, y - v * 0.46); g.quadraticCurveTo(x + u * 1.35, y - v * 0.2, x + u * 0.6, y); g.quadraticCurveTo(x, y + u * 0.45, x - u * 0.6, y); g.fill(); });
}
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }

// ───────── 다 빈치 · 종이에 그린 나는 기계가 정말로 난다 ─────────
var DV = { ink: '#4a2c18', wood: '#8a5a30', sail: '#ecdcae', shade: '#c8ac74', fire: '#f08a30', hot: '#fff0c0' };
X.kind('dav_plan', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 그어지는 갈색 잉크의 설계 그림: 원, 네모, 살
  var o = out(f * 3), a = 0.85 * (f > 0.8 ? (1 - f) * 5 : 1), i, r = p.r; put(g, x, y, 1,0.62,0, function () { g.globalAlpha = a; g.strokeStyle = DV.sail; g.lineWidth = 1.5; g.beginPath(); g.arc(0,0, r, -PI / 2, -PI / 2 + PI * 2 * o); g.stroke(); g.beginPath(); g.arc(0,0, r * 0.62, PI / 2, PI / 2 - PI * 2 * o, true); g.stroke(); g.strokeRect(-r * 0.71 * o, -r * 0.71 * o, r * 1.42 * o, r * 1.42 * o); g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(0,0); g.lineTo(cos(i * PI / 3 + 0.26) * r * 1.16 * o, sin(i * PI / 3 + 0.26) * r * 1.16 * o); } g.stroke(); });
} });
function glider(g, fl, a) {      // 살이 비치는 천 날개와 나무 뼈대
  g.globalAlpha = a; [-1,1].forEach(function (s) { g.save(); g.scale(s, 1); g.transform(1, -fl, 0,1,0,0); poly(g, DV.ink, [[2,-5],[30,-15],[62,-14],[74,-4],[61,0],[56,10],[43,4],[35,15],[24,7],[13,14],[2,9]]); poly(g, DV.sail, [[3,-3],[30,-12.5],[61,-11.6],[69,-4.4],[59,-2],[54,6.6],[43,1],[34,11.4],[24,4],[13,10.6],[3,6]]); poly(g, DV.shade, [[3,1],[40,-4],[59,-2],[54,6.6],[43,1],[34,11.4],[24,4],[13,10.6],[3,6]]); g.strokeStyle = DV.wood; g.lineWidth = 1.7; g.beginPath(); g.moveTo(2,-4); g.lineTo(30,-13.6); g.lineTo(71,-5); [[56,8],[35,13],[13,12]].forEach(function (q) { g.moveTo(26,-12); g.lineTo(q[0], q[1]); }); g.stroke(); g.restore(); });
  poly(g, DV.ink, [[-4,-9],[4,-9],[5,8],[14,26],[0,21],[-14,26],[-5,8]]); poly(g, DV.shade, [[-2,8],[2,8],[10,23],[0,18],[-10,23]]); disc(g, '#e8b890', 0,-10,3.6); poly(g, '#8c2f2a', [[-5,-11],[5,-11],[4,-16],[-4,-15]]); g.fillStyle = DV.wood; g.fillRect(-8,-2,16,2.4);
}
X.kind('dav_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = p.P, b = at(P, f * (P.length - 1)), q = at(P, max(0, f - 0.03) * (P.length - 1)), a = min(1, f * 8) * min(1, (1 - f) * 8), fl = V.calmN ? 0.1 : 0.12 + sin(f * p.dur * 11 + p.sd) * 0.26; g.globalAlpha = 0.2 * a; disc(g, DV.ink, b[0], y + 10,40 * p.sz, 7 * p.sz); put(g, b[0], b[1], p.sz, p.sz, max(-0.35, min(0.35, (b[1] - q[1]) * 0.05 * (b[0] < q[0] ? -1 : 1))) + (b[0] < q[0] ? -0.14 : 0.14), function () { glider(g, fl, a); });
} });
X.kind('dav_bomb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 심지가 타는 둥근 폭탄
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, bx = x + (tx - x) * f, by = p.h0 + (ty - p.h0) * f * f, r = p.r; put(g, bx, by, 1,1, V.calmN ? 0 : f * 5, function () { disc(g, DV.ink, 0,0, r + 1.4); disc(g, '#3a3a40', 0,0, r); disc(g, '#8a8a90', -r * 0.35, -r * 0.35, r * 0.28); g.fillStyle = DV.wood; g.fillRect(-1.5, -r - 5,3,6); star4(g, DV.hot, 0, -r - 6,4 + 2 * hs(kn(V, f * p.dur, 24), 3)); });
} });
X.kind('dav_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갈색 잉크 구름과 튀어 나가는 톱니바퀴
  var o = out(f * 4), a = f > 0.5 ? (1 - f) * 2 : 1, r = p.r * o, i, j, b, d, z = 1 - sg(f, 0.25,0.8); y -= p.r * 0.2; g.globalAlpha = a * 0.9; g.fillStyle = DV.ink; g.beginPath(); for (i = 0; i < 7; i++) { b = i / 7 * PI * 2 + p.sd; d = r * (0.62 + f * 0.25); g.moveTo(x + cos(b) * d + r * 0.42, y + sin(b) * d * 0.8); g.arc(x + cos(b) * d, y + sin(b) * d * 0.8, r * 0.42 * (1 - f * 0.3), 0, PI * 2); } g.fill(); g.globalAlpha = a; disc(g, DV.shade, x, y, r * 0.82 * z, r * 0.7 * z); disc(g, DV.fire, x, y, r * 0.66 * z, r * 0.56 * z); disc(g, DV.hot, x, y, r * 0.36 * z, r * 0.3 * z);
  for (i = 0; i < p.n; i++) { b = i / p.n * PI * 2 + 0.5; d = p.r * (0.5 + o * 0.95); put(g, x + cos(b) * d, y + sin(b) * d * 0.7 - sin(PI * f) * 22,1,1, f * 7 + i, function () { var q = p.r * 0.13 + 2; g.globalAlpha = a; g.fillStyle = i % 2 ? DV.wood : '#c89a40'; g.beginPath(); for (j = 0; j < 28; j++) { var w = q * (j % 4 < 2 ? 1.35 : 1), e = j * PI / 14; g[j ? 'lineTo' : 'moveTo'](cos(e) * w, sin(e) * w); } g.closePath(); g.arc(0,0, q * 0.42,0, PI * 2, true); g.fill(); }); } g.globalAlpha = 1;
} });
function davi(sid, big) {
  var B = big ? [0.42,0.56,0.7,0.84,1.34] : [0.42,0.58,0.74,1.16], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.4] : [1,1,1,1.8], k: big ? 1.19 : 1.19, desc: big ? '나는 기계 셋이 2칸 반경에 폭탄을 다섯 번 떨어뜨려 모두 더해 210%와 긴 화상. 둘레 2칸 아군에게 보호막(공격의 120%). 약점: 발명품은 가끔 고장 난다. 셋에 하나는 절반만 나간다.' : '나는 기계로 날아올라 2칸 반경에 폭탄을 네 번 떨어뜨려 모두 더해 160%와 화상. 내려와서 보호막(공격의 100%). 약점: 발명품은 가끔 고장 난다. 셋에 하나는 절반만 나간다.' });
  reg(sid, 'davinci', big, {
    cast: function (c) {
      con(c); var x = c.cx, y = c.cy, s = c.s0; c.dim(big ? 1.5 : 1.2).castPose(DV.sail).sfx('swoosh'); c.fx('dav_plan', { x: x, y: y, r: big ? 46 : 38, dur: B[n] });
      function fly(d, dy, sz, dur, back) { var z = back ? -s : s, P = trail((back ? [[x + s * 9, y - 5 + dy],[x + s * 4, y - 4.2 + dy],[x - s * 3, y - 4.4 + dy],[x - s * 9, y - 8 + dy]] : [[c.o[0], c.o[1] - 0.5],[c.o[0] + s * 0.8, c.o[1] - 3.4],[x - s * 1.4, y - 4.4 + dy],[x + s * 2.4, y - 4.1 + dy],[x + s * 9, y - 7 + dy]]).map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 6); c.at(d, function () { c.fx('dav_fly', { x: x, y: y, P: P, sz: sz, z: z, dur: dur }); }); }
      fly(0.02,0, big ? 0.96 : 0.84, B[n] + 0.25); if (big) { fly(0.16,-1.7,0.56,1.2); fly(0.3,0.9,0.62,1.15,1); }
      B.forEach(function (t, i) { var l = i === n, b = i * 2.3; c.at(t - 0.24, function () { var bx = l ? x : x + cos(b) * 1.4, by = l ? y : y + sin(b) * 1; c.fx('dav_bomb', { x: bx - s * 1.2, y: y, x1: bx, y1: by, h0: (y - 4) * 16, r: l ? (big ? 11 : 8) : 4.6, dur: 0.24 }); if (l) c.sfx('fallWhistle'); }); });
    },
    beat: function (c, i, last) {
      var b = i * 2.3, x = c.cx + (last ? 0 : cos(b) * 1.4), y = c.cy + (last ? 0 : sin(b)); c.fx('dav_boom', { x: x, y: y, r: last ? (big ? 48 : 36) : 19, n: last ? (big ? 8 : 6) : 2, dur: last ? 0.72 : 0.42 }); if (!last) { c.sfx('boom').shake(0.14).burst(x, y, [DV.fire, DV.sail, DV.ink], 4, { spd: 90, up: 50, life: 0.4, size: 2 }); return; }
      c.boom('boom').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(DV.hot, big ? 0.1 : 0.07).light(x, y, 44, DV.fire, 0.8,0.5); if (big) c.wash(DV.fire, 0.08,0.7); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 32, n: 9, c: DV.fire, dur: 2.3 }); bits(c, x, y, [DV.fire, DV.wood, DV.sail], big ? 18 : 12);
    } });
}

// ───────── 홍길동 · 동에 번쩍 서에 번쩍 / 분신 여덟이 번갈아 베기 ─────────
function hong8(sid, big) {
  var B = big ? [0.22,0.33,0.44,0.55,1.08] : [0.24,0.38,0.52,0.96];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.7], k: big ? 1.263 : 1.255, desc: big ? '분신 여덟이 사방에서 하나씩 뛰어들어 적 여섯을 벤다. 모두 더해 220%, 표식(+25%). 다 벤 뒤 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' : '동에 번쩍 서에 번쩍, 적 넷을 네 번 베어 모두 더해 180%, 표식. 다 벤 뒤 다른 자리로 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' });
  reg(sid, 'honggildong', big, {
    motion: big ? '분신 여덟이 번갈아 베기' : '',
    cast: function (c) { con(c); DS.tales.start(c, big, c.s0); },
    pulse: function (c) { DS.tales.cut(c, false); },
    beat: function (c, i, last) { DS.tales.cut(c, last); },
    cancel: function (c) { DS.tales.cancel(c); }
  });
}

// ───────── 대너리스 · 낮게 나는 용이 길을 따라 불의 벽을 세운다 / 세 마리 ─────────
var DN = [['#1c1218', '#3c2028', '#c82c20'],['#14301e', '#2c5a38', '#9ac060'],['#5a4028', '#8c6a40', '#f0dca0']], FI = ['#8c1408', '#ff5a14', '#ffb42a', '#fff4c0'];
function wyrm(g, C, u, a) {      // 옆모습으로 나는 용 (앞이 +x). u = 날개의 높이 1 … -1
  function wing(dx, m, z) { poly(g, m, [[10 + dx, -8],[3 + dx, -32 * u - 4],[12 + dx, -60 * u],[-18 + dx, -68 * u],[-62 + dx, -50 * u],[-45 + dx, -36 * u],[-48 + dx, -16 * u - 2],[-30 + dx, -22 * u - 2],[-26 + dx, -5],[-10 + dx, -6]]); if (z) { g.strokeStyle = C[2]; g.lineWidth = 1.5; g.beginPath(); [[-60,-50],[-46,-18],[-27,-8]].forEach(function (q) { g.moveTo(11 + dx, -58 * u); g.lineTo(q[0] + dx, q[1] * u); }); g.stroke(); } }
  g.globalAlpha = a; wing(16, C[0]); var B = [[-32,-6],[-20,-12],[-10,-9],[0,-14],[8,-10],[18,-16],[24,-13],[32,-18],[35,-14],[37,-22],[44,-13],[55,-8],[62,0],[59,3],[48,-1],[56,8],[51,10],[42,4],[33,-3],[24,0],[13,6],[3,8],[6,16],[1,14],[-3,17],[-8,7],[-13,17],[-18,13],[-20,4],[-36,2],[-54,7],[-70,3],[-82,7],[-92,-4],[-80,-8],[-70,-4],[-54,0]]; poly(g, C[0], B); poly(g, C[1],[[-30,-4],[-8,-8],[14,-9],[34,-12],[44,-10],[57,-2],[44,-4],[32,-6],[20,-4],[4,1],[-18,0]]); poly(g, C[2],[[33,-3],[24,0],[13,6],[3,8],[-8,7],[-20,4],[0,4],[18,-2]]); poly(g, '#ffe060', [[44,-9],[50,-7],[45,-6.4]]); wing(0, C[1], 1);
}
X.kind('dany_drag', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길 위를 지나며 아래로 불을 뿜고 솟아 사라진다
  var el = f * p.dur, q = sg(el, 0, p.go), up = sg(el, p.go, p.dur), s = p.s, dx = cos(p.a), dy = sin(p.a), d = p.len * (-0.25 + 0.95 * q + up * 0.75), a = min(1, f * 9) * min(1, (1 - f) * 5), u = V.calmN ? 0.7 : 0.25 + 0.75 * sin(el * 10 + p.sd), bx = x + dx * d + (Math.abs(dx) < 0.3 ? s * up * 60 : 0), by = y + dy * d - p.h - up * up * 70 - u * 4, mx = bx + s * 58 * p.sz, my = by + 4 * p.sz, i, j, P, k = kn(V, el, 18), gx, gy;
  if (el > p.t0 && el < p.go) { gx = x + dx * (d + 42) + (Math.abs(dx) < 0.3 ? s * 14 : 0); gy = y + dy * (d + 42) + 6; [[1.5, FI[0], 0.5],[1.12, FI[1], 1],[0.74, FI[2], 1],[0.36, FI[3], 1]].forEach(function (m, z) { P = []; for (i = 0; i <= 6; i++) { j = i / 6; P.push([mx + (gx + s * 22 - mx) * j, my + (gy - my) * j * (0.7 + 0.3 * j) + (hs(i + k, 3 + z) - 0.5) * 7 * j]); } g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (v) { return (2 + 13 * v) * m[0] * p.sz; }); }); }
  put(g, bx, by, s * p.sz, p.sz, 0.1 - up * 0.5, function () { wyrm(g, DN[p.c], u, a); });
} });
X.kind('dany_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길을 따라 차례로 솟는 불의 벽
  var el = f * p.dur, n = p.n, i, t, h, a = f > 0.68 ? (1 - f) / 0.32 : 1, k = V.calmN ? 0 : el * 13, dx = cos(p.a), dy = sin(p.a), r, rows = p.rows; for (r = 0; r < rows; r++) for (i = 0; i < n; i++) { t = sg(el, i / n * p.run, i / n * p.run + 0.12); if (!t) continue; h = p.h * out(t) * (0.8 + 0.3 * sin(k + i * 1.7 + r)) * (1 - r * 0.1); var z = r - (rows - 1) / 2, j = (i + 0.5 + r * 0.4) / n * p.len; flame(g, FI, x + dx * j - dy * z * 15, y + 8 + dy * j + dx * z * 11, h * 0.24, h, p.s * (3 + sin(k + i) * 4), a * 0.94); } g.globalAlpha = 1;
} });
function dany(sid, big) {
  reg(sid, 'daenerys', big, {
    cast: function (c) { con(c); var a = c.a0, L = (big ? 6 : 5) * 16, s = c.s0, o = c.o; c.dim(big ? 1.6 : 1.2).castPose(FI[2]).sfx('fallWhistle'); function D(d, cc, sz, h, off) { c.at(d, function () { c.fx('dany_drag', { x: o[0] - sin(a) * off, y: o[1] + cos(a) * off, a: a, s: s, len: L, sz: sz, h: h, c: cc, t0: 0.12, go: 0.62, dur: 1.3 }); }); } if (big) { D(0.2,1,0.5,74,-1.4); D(0.32,2,0.52,40,1.6); } D(0,0, big ? 0.92 : 0.8, big ? 56 : 48,0); },
    beat: function (c, i, last) {
      var a = c.a0, L = big ? 6 : 5, o = c.o, x = o[0] + cos(a) * 0.5, y = o[1] + sin(a) * 0.5, ex = o[0] + cos(a) * L * 0.6, ey = o[1] + sin(a) * L * 0.6; c.boom('fireRoar').shake(i ? 0.3 : 0.16).stop(i ? 0.06 : 0.03).light(ex, ey, 44, FI[1], 0.8, i ? 0.7 : 0.35);
      c.hits(function (hx, hy) { c.burst(hx, hy, [FI[1], FI[2], '#4a2418'], i ? 5 : 3, { spd: 90, up: 70, life: 0.5, size: 2.1 }); }, 5); if (!i) { c.fx('dany_wall', { x: x, y: y, a: a, s: c.s0, len: L * 16, n: 5, rows: 1, h: 22, run: 0.24, dur: 0.6 }); return; }
      c.fx('dany_wall', { x: x, y: y, a: a, s: c.s0, len: L * 16, n: c.lite ? 5 : 6, rows: big ? 2 : 1, h: big ? 56 : 42, run: 0.2, dur: big ? 0.88 : 0.8 }); c.fx('uf_scar', { x: x, y: y + 0.35, a: a, len: L * 16, w: big ? 4 : 3, c: FI[1], c2: FI[2], grow: 0.24, dur: 2.7 });
      c.at(0.24, function () { c.boom('boom').shake(big ? 0.45 : 0.28).stop(big ? 0.08 : 0.05).flash(FI[2], big ? 0.09 : 0.06); if (big) c.wash(FI[1], 0.1,0.8); bits(c, ex, ey, [FI[1], FI[2], '#3a1c14'], big ? 20 : 12); c.fx('crack', { x: ex, y: ey + 0.3, r: big ? 36 : 26, n: 8, c: FI[1], dur: 2.4 }); });
    } });
}

// ───────── 피터 팬 · 요정의 금빛 가루가 모두를 감고, 아이가 하늘을 가로지른다 / 가루를 뒤집어쓴 배 ─────────
var PP = { green: '#3f9a4a', dark: '#1f5a30', skin: '#f4cfa4', red: '#e0483c', gold: '#ffd860', pale: '#fff6c8', hull: '#c88a2c', deep: '#7a4c18' };
function boy(g, a) { g.globalAlpha = a; poly(g, PP.dark, [[-6,-4],[-24,-8],[-33,-5],[-24,-2],[-35,5],[-28,8],[-8,5]]); poly(g, PP.green, [[-12,-7],[10,-8],[15,-1],[8,6],[2,4],[-3,9],[-7,4],[-14,8],[-12,1]]); poly(g, PP.dark, [[-6,-6],[-3,-7],[-1,5],[-4,6]]); poly(g, PP.skin, [[9,-5],[30,-5],[34,-2],[29,0],[10,0]]); disc(g, PP.skin, 16,-11,5.4); poly(g, '#b0602c', [[10,-9],[12,-17],[21,-16],[16,-12]]); poly(g, PP.green, [[8,-13],[13,-21],[31,-15],[20,-13.4]]); poly(g, PP.red, [[13,-20],[-2,-29],[8,-18]]); }
X.kind('pan_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘을 가로지르는 아이와 뒤에 남는 가루
  var P = p.P, N = P.length - 1, h = min(1, f / 0.82), b = at(P, h * N), q = at(P, max(0, h - 0.04) * N), s = b[0] < q[0] ? -1 : 1, a = min(1, f * 8) * min(1, (1 - f) * 6), T = [], i, u; for (i = 0; i <= 12; i++) T.push(at(P, max(0, h - 0.5 * (1 - i / 12)) * N)); g.globalAlpha = a * 0.45; g.fillStyle = PP.gold; band(g, T, function (v) { return 7 * v; }); g.globalAlpha = a * 0.9; g.fillStyle = PP.pale; band(g, T, function (v) { return 1.8 * v; }); if (p.boy) put(g, b[0], b[1], s * p.sz, p.sz, max(-0.6, min(0.6, Math.atan2(b[1] - q[1], Math.abs(b[0] - q[0]) + 0.1))), function () { boy(g, a); }); else { g.globalAlpha = a; disc(g, PP.gold, b[0], b[1], 6); star4(g, W, b[0], b[1], 9 + (V.calmN ? 0 : sin(f * p.dur * 30) * 2)); }
  for (i = 0; i < 9; i++) { u = max(0, h - hs(i, p.sd) * 0.6); q = at(P, u * N); g.globalAlpha = a * (1 - (h - u) * 1.4); star4(g, i % 2 ? PP.pale : PP.gold, q[0] + (hs(i, 4) - 0.5) * 16, q[1] + (h - u) * 34,2 + hs(i, 6) * 2.4); } g.globalAlpha = 1;
} });
X.kind('pan_lift', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 발밑에서 감아 오르는 가루와 등 뒤의 작은 빛 날개
  var q = U.follow(V, p), o = out(f * 3), a = f > 0.7 ? (1 - f) / 0.3 : 1, i, P = [], u, k = V.calmN ? 0 : f * p.dur * 6; x = q[0]; y = q[1]; for (i = 0; i <= 12; i++) { u = i / 12 * o; P.push([x + cos(u * 9 + k) * (13 - u * 4), y + 9 - u * 34 + sin(u * 9 + k) * 3.6]); } g.globalAlpha = a; g.fillStyle = PP.gold; band(g, P, function (v) { return 2.4 * sin(PI * v) + 0.3; }); for (i = -1; i <= 1; i += 2) put(g, x, y - 5, i * o, o, V.calmN ? 0 : sin(f * p.dur * 16) * 0.14, function () { g.globalAlpha = a * 0.75; poly(g, PP.pale, [[3,0],[11,-12],[15,-10],[12,-4],[14,-1],[9,2]]); }); for (i = 0; i < 4; i++) { g.globalAlpha = a; star4(g, PP.pale, x + (hs(i, p.sd) - 0.5) * 30, y + 6 - ((f * 1.2 + hs(i, 3)) % 1) * 36,2.6); } g.globalAlpha = 1;
} });
X.kind('pan_ship', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 금빛 가루로 떠오른 큰 돛배
  var a = min(1, f * 5) * min(1, (1 - f) * 4), s = p.s, i, bob = V.calmN ? 0 : sin(f * p.dur * 4) * 3; put(g, x + s * (-90 + 180 * f), y - 46 - 26 * f + bob, s * p.sz, p.sz, -0.07, function () { g.globalAlpha = a * 0.16; disc(g, PP.gold, 0,-24,92,58); g.globalAlpha = a; [[-34,40,19],[2,54,25],[34,38,18]].forEach(function (m) { g.fillStyle = PP.deep; g.fillRect(m[0] - 1.4, -m[1] - 18,2.8, m[1] + 10); [0,1].forEach(function (r) { var w = m[2] * (r ? 0.74 : 1), t = -m[1] * (r ? 0.98 : 0.52) - 12, b = t + m[1] * 0.42; poly(g, PP.pale, [[m[0] - w, t],[m[0] + w, t],[m[0] + w * 1.34, (t + b) / 2],[m[0] + w * 1.04, b],[m[0] - w * 1.04, b],[m[0] - w * 0.74, (t + b) / 2]]); poly(g, PP.gold, [[m[0] - w, t],[m[0] - w * 0.4, t],[m[0] - w * 0.1, (t + b) / 2],[m[0] - w * 0.44, b],[m[0] - w * 1.04, b],[m[0] - w * 0.74, (t + b) / 2]]); }); poly(g, PP.green, [[m[0], -m[1] - 18],[m[0] - 16, -m[1] - 15],[m[0], -m[1] - 11]]); }); poly(g, PP.deep, [[-62,-1],[-67,-25],[-44,-23],[-40,-12],[32,-12],[48,-18],[78,-31],[58,-4],[42,11],[-46,11]]); poly(g, PP.hull, [[-59,-3],[-63,-22],[-47,-20],[-43,-9],[33,-9],[49,-15],[66,-22],[54,-4],[40,8],[-44,8]]); g.fillStyle = PP.gold; g.fillRect(-56,-4,104,2.4); for (i = 0; i < 6; i++) disc(g, PP.pale, -36 + i * 13,3,2.4); }); for (i = 0; i < 14; i++) { var u = hs(i, 3), t = (f * 1.6 + hs(i, 5)) % 1; g.globalAlpha = a * (1 - t); star4(g, i % 3 ? PP.gold : PP.pale, x + s * (-90 + 180 * f) + (u - 0.6) * 150 * s, y - 60 - 22 * f + t * 60,3); } g.globalAlpha = 1;
} });
function pan(sid, big) {
  reg(sid, 'peterpan', big, {
    cast: function (c) { con(c); c.dim(big ? 1.5 : 1).castPose(PP.gold).sfx('swoosh'); },
    beat: function (c) {
      var o = c.o, s = c.s0, Q = pals(c, big ? 7 : 6), R = [[o[0] - s * 2, o[1] + 0.6]], S = [[o[0] - s * 0.4, o[1]],[o[0] + s * 2.2, o[1] - 2.6],[o[0] + s * 0.4, o[1] - 5],[o[0] - s * 2.6, o[1] - 3],[o[0] + s * 1, o[1] - 2.6],[o[0] + s * 8, o[1] - 6.6]], m = big ? 0.62 : 0.5; Q.forEach(function (q, i) { R.push([q[0] + (i % 2 ? 0.9 : -0.9), q[1] - 0.9],[q[0], q[1] + 0.6]); }); R.push([o[0] + s * 1.6, o[1] - 5]); function px(P, n) { return trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), n); }
      c.sfx('runeTick').light(o[0], o[1], 34, PP.gold, 0.6,0.6).fx('pan_fly', { x: o[0], y: o[1], P: px(R, 5), sz: 1, dur: 0.95 }); c.at(0.1, function () { c.sfx('swoosh').fx('pan_fly', { x: o[0], y: o[1], P: px(S, 7), boy: 1, sz: big ? 1.15 : 1.05, dur: big ? 1.7 : 1.45 }); });
      Q.forEach(function (q, i) { c.at(m * (i + 1) / (Q.length + 1) + 0.12, function () { c.sfx('runeTick').fx('pan_lift', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: big ? 1.15 : 0.9 }); c.burst(q[0], q[1] - 0.3, [PP.gold, PP.pale], 4, { spd: 40, up: 50, life: 0.6, size: 1.9 }); }); });
      if (big) c.at(0.55, function () { c.sfx('holy').fx('pan_ship', { x: o[0], y: o[1], s: s, sz: 0.84, dur: 1.75 }); }); c.at(big ? 1.15 : 0.8, function () { c.boom('heal').flash(PP.pale, big ? 0.08 : 0.05).light(o[0], o[1], 44, PP.gold, 0.7,0.7); if (big) c.wash(PP.gold, 0.08,0.8); Q.forEach(function (q) { bits(c, q[0], q[1] - 0.6, [PP.gold, PP.pale, W], big ? 6 : 5, { spd: 60, up: 90, grav: 60, life: 0.9, size: 2 }); }); });
    } });
}

// 선녀의 하늘 춤과 날개옷은 silkdance.js에서 그린다.

// 알라딘의 양탄자와 소원은 lamplight.js에서 그린다.

// ───────── 세일러 문 · 빛의 머리띠가 돌며 난다 / 보름달 앞의 그림자, 분홍 하트와 초승달 ─────────
var SE = { gold: '#ffdc5a', pale: '#fffbe4', pink: '#ff7ab8', rose: '#e03c88', navy: '#2a3a8c', moon: '#fff4c4', shade: '#e8c878', sky: '#a8d4ff' };
function cres(g, r, w) { g.beginPath(); g.arc(0, 0, r, 1.1, PI * 2 - 1.1); g.quadraticCurveTo(-r * w, 0, cos(1.1) * r, sin(1.1) * r); g.closePath(); g.fill(); }      // 오른쪽이 트인 초승달
function heart(g, x, y, r) { g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.2, x - r * 0.9, y - r * 1.3, x, y - r * 0.4); g.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.7, y - r * 0.2, x, y + r); }
X.kind('sera_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 톱날처럼 도는 금빛 머리띠
  var P = p.P, N = P.length - 1, h = min(1, f / 0.9), a = min(1, f * 10) * min(1, (1 - f) * 8), b = at(P, h * N), T = [], i, k = V.calmN ? 0 : f * p.dur * 24; for (i = 0; i <= 12; i++) T.push(at(P, max(0, h - 0.42 * (1 - i / 12)) * N)); g.globalAlpha = a * 0.6; g.fillStyle = SE.pink; band(g, T, function (v) { return 6.5 * v; }); g.globalAlpha = a; g.fillStyle = SE.pale; band(g, T, function (v) { return 2 * v; }); put(g, b[0], b[1], 1,0.7, k, function () { g.globalAlpha = a * 0.3; disc(g, SE.gold, 0,0,17); g.globalAlpha = a; g.fillStyle = SE.gold; for (i = 0; i < 3; i++) { g.rotate(PI * 2 / 3); pts(g, [[4,-13],[13,-11],[20,0],[12,-4]]); g.fill(); } g.strokeStyle = SE.gold; g.lineWidth = 4; ell(g, 0,0,11,11); g.stroke(); g.strokeStyle = SE.pale; g.lineWidth = 1.6; ell(g, 0,0,11,11); g.stroke(); disc(g, SE.rose, 11,0,3); });
} });
X.kind('sera_girl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 달 앞에 선, 두 갈래 긴 머리의 그림자
  var el = f * p.dur, o = out(f * 4), a = min(1, f * 6) * min(1, (1 - f) * 5), w = V.calmN ? 0 : sin(el * 4) * 5, i, C = SE.navy, r = p.r * o; y -= p.r * 0.8 + 8; g.globalAlpha = a * 0.25; disc(g, SE.moon, x, y, r * 1.22); g.globalAlpha = a * 0.95; if (p.full) { disc(g, SE.moon, x, y, r); g.globalAlpha = a * 0.5; disc(g, SE.shade, x - r * 0.4, y - r * 0.3, r * 0.2); disc(g, SE.shade, x + r * 0.45, y + r * 0.2, r * 0.14); disc(g, SE.shade, x - r * 0.15, y + r * 0.55, r * 0.17); } else { g.save(); g.translate(x, y); g.rotate(-0.5); g.fillStyle = SE.moon; cres(g, r, 1.45); g.restore(); }
  put(g, x, y + p.r * 0.95, p.sz, p.sz, 0, function () { g.globalAlpha = a; for (i = -1; i <= 1; i += 2) { g.fillStyle = C; band(g, [[i * 6,-53],[i * 15,-48],[i * 20 + w, -30],[i * 19 + w * 1.6,-10],[i * 27 + w * 2,6]], function (v) { return 3 * (1 - v * 0.75) + 0.4; }); disc(g, C, i * 6,-55,3.8); } disc(g, C, 0,-49,6.6,7); poly(g, C, [[-4,-43],[4,-43],[6,-36],[4,-27],[14,-15],[7,-16],[0,-12],[-7,-16],[-14,-15],[-4,-27],[-6,-36]]); poly(g, C, [[-5,-17],[-1,-15],[-2,0],[-6,3],[-6,-4]]); poly(g, C, [[1,-15],[6,-17],[9,-4],[10,3],[5,2]]); poly(g, C, [[-5,-40],[-14,-33],[-5,-28],[-5,-31],[-9,-33],[-4,-36]]); poly(g, C, [[4,-41],[15,-48],[23,-58],[25,-56],[17,-45],[5,-36]]); poly(g, SE.rose, [[0,-38],[-8,-42],[-7,-34],[0,-37],[7,-34],[8,-42]]); g.save(); g.translate(25,-64); g.rotate(-PI / 2); g.fillStyle = SE.gold; cres(g, 8,1.2); g.restore(); });
} });
X.kind('sera_love', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하트가 겹겹이 피고, 작은 하트가 흩어진다
  var o = out(f * 2.8), a = f > 0.5 ? (1 - f) * 2 : 1, i, b, d, r = p.r * o; y -= 6; [[SE.rose, 1.14,0.9],[SE.pink, 1,1],[SE.pale, 0.66 - f * 0.3,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); heart(g, x, y, r * m[1]); g.fill(); }); g.fillStyle = SE.pink; g.globalAlpha = a; g.beginPath(); for (i = 0; i < p.n; i++) { b = i / p.n * PI * 2; d = p.r * (0.9 + o); heart(g, x + cos(b) * d * 1.2, y + sin(b) * d * 0.75,5.5 * (1 - f * 0.4)); } g.fill(); g.fillStyle = SE.gold; for (i = 0; i < 4; i++) star4(g, SE.gold, x + (hs(i, p.sd) - 0.5) * p.r * 3, y + (hs(i, p.sd + 2) - 0.5) * p.r * 1.6,5 * (1 - f)); g.globalAlpha = 1;
} });
X.kind('sera_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 달에서 쏟아지는 분홍 리본의 나선
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, h = out(f * 4), a = f > 0.65 ? (1 - f) / 0.35 : 1, L = Math.hypot(tx - x, ty - y), i, s, P, k = V.calmN ? 0 : f * p.dur * 16; U.frame(g, x, y, Math.atan2(ty - y, tx - x), function () { g.globalAlpha = a * 0.4; poly(g, SE.pale, [[0,-4],[L * h, -p.w],[L * h, p.w],[0,4]]); for (s = 0; s < 3; s++) { P = []; for (i = 0; i <= 14; i++) { var u = i / 14 * h; P.push([L * u, sin(u * 9 - k + s * 2.1) * (4 + p.w * u)]); } g.globalAlpha = a; g.fillStyle = [SE.pink, SE.gold, SE.sky][s]; band(g, P, function (v) { return 1 + 2.6 * v; }); } }); g.globalAlpha = 1;
} });
function sera(sid, big) {
  var B = big ? [0.34,0.47,0.6,0.73,1.3] : [0.32,0.46,0.6,1], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.7], k: big ? 1.286 : 1.275, desc: big ? '빛나는 머리띠로 적 넷을 네 번 치고, 보름달을 등지고 분홍빛을 쏟는다. 모두 더해 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮추고 둘레 3칸 아군을 조금 회복한다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '머리띠를 던져 적 넷을 세 번 치고, 초승달 앞에서 마지막 한 번. 모두 더해 공격의 190%만큼 마법 피해. 공격을 9초 동안 20% 낮춘다. 변신하는 동안에는 아무도 안 때린다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'sera', big, {
    cast: function (c) { con(c); var s = c.s0, Q = marks(c).sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }), R = [[c.o[0], c.o[1] - 1]], M = mid(Q, c); Q.slice(0,5).forEach(function (q, i) { R.push([q[0] + (i % 2 ? 0.8 : -0.8), q[1] - 0.6],[q[0] + (i % 2 ? -0.7 : 0.7), q[1] + 0.3]); }); R.push([M[0] + s * 3, M[1] - 2.6],[c.o[0], c.o[1] - 2]); c.dim(big ? 1.8 : 1.3).castPose(SE.gold).sfx('charge'); c.at(0.14, function () { c.sfx('whirl').fx('sera_disc', { x: c.o[0], y: c.o[1], P: trail(R.map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 9), dur: B[n] - 0.24 }); }); c.at(B[n] - (big ? 0.66 : 0.5), function () { c.sfx('holy').fx('sera_girl', { x: c.o[0] - s * 0.4, y: c.o[1], r: big ? 42 : 28, sz: big ? 1 : 0.72, full: big, dur: big ? 1.35 : 1 }); }); c.at(B[n] - 0.14, function () { c.fx('sera_beam', { x: c.o[0] + 0.6, y: c.o[1] - (big ? 5.4 : 3.9), x1: M[0], y1: M[1], w: big ? 17 : 10, dur: big ? 0.75 : 0.5 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('slash').shake(0.1); Q.slice(0,5).forEach(function (q) { c.burst(q[0], q[1],[SE.gold, SE.pink, SE.pale], 3, { spd: 80, up: 30, life: 0.35, size: 2 }); }); return; }
      c.boom('ward').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.06).flash(SE.pale, big ? 0.1 : 0.07).light(M[0], M[1], 44, SE.pink, 0.8,0.5); if (big) c.wash(SE.pink, 0.1,0.8); c.fx('sera_love', { x: M[0], y: M[1], r: big ? 32 : 24, n: big ? 10 : 7, dur: big ? 0.72 : 0.6 }); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 34 : 24, n: 7, c: SE.pink, dur: 1.8 }); bits(c, M[0], M[1],[SE.pink, SE.gold, SE.pale], big ? 18 : 12, { spd: 110, up: 70, grav: 80, life: 0.8, size: 2.2 });
    } });
}

// ───────── 슈퍼걸 · 구름을 뚫고 곧장 내려와 망토를 펼친다 / 땅이 층층이 꺼진다 ─────────
var KA = { blue: '#2f62c8', dark: '#173578', red: '#e02a38', deep: '#861020', hair: '#ffd860', skin: '#f8d4b0', air: '#d8ecff' };
X.kind('kara_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 구름에 구멍을 내고 주먹부터 떨어진다. 붉고 푸른 꼬리
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8, u = sg(el, 0,0.13), q = sg(el, 0.16, p.go), a = el > p.go ? 1 - sg(el, p.go, p.dur) : 1, i, b, k = kn(V, el, 18), Y = ty - 150, h; if (el < 0.16) { h = 170 * u; g.globalAlpha = 1 - u * 0.4; poly(g, KA.red, [[x - 6, y + 4],[x, y - h],[x, y + 4]]); poly(g, KA.blue, [[x, y + 4],[x, y - h],[x + 6, y + 4]]); } h = sg(el, 0.1, p.dur); if (h > 0) { g.globalAlpha = 0.85 * (1 - h); g.fillStyle = W; g.beginPath(); for (i = 0; i < 12; i++) { b = i * PI / 6; var d = 22 + 44 * out(h * 1.6), X1 = tx + cos(b) * d, Y1 = Y + sin(b) * d * 0.34; g.moveTo(X1 + 13, Y1); g.arc(X1, Y1,13 - (i % 3) * 2,0, PI * 2); } g.fill(); }
  if (q > 0) { q *= q; h = Y + (ty - Y) * q; [[KA.red, -1],[KA.blue, 1]].forEach(function (m) { g.globalAlpha = a * 0.75; poly(g, m[0],[[tx, h],[tx + m[1] * 15, h - 34],[tx + m[1] * (9 + hs(k, m[1] + 3) * 5), max(Y, h - 170)],[tx, max(Y, h - 120)]]); }); if (el < p.go + 0.05) put(g, tx, h, p.sz, p.sz, 0, function () { g.globalAlpha = 1; poly(g, KA.red, [[-7,-34],[7,-34],[15 + hs(k, 2) * 5,-64],[9,-84],[0,-74],[-9,-86],[-15 - hs(k, 5) * 5,-62]]); poly(g, KA.blue, [[-7,-20],[7,-20],[6,-42],[4,-56],[-4,-56],[-6,-42]]); poly(g, KA.red, [[-5,-54],[5,-54],[3,-72],[-3,-72]]); poly(g, KA.blue, [[2,-22],[8,-24],[4,0],[0,0]]); disc(g, KA.skin, 2,0,4); disc(g, KA.skin, -5,-16,5); poly(g, KA.hair, [[-11,-14],[-9,-22],[0,-22],[-2,-36],[-8,-44],[-10,-34],[-15,-40],[-13,-26]]); }); } g.globalAlpha = 1;
} });
X.kind('kara_land', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 무릎을 꿇고 선 자리에서 망토가 둥글게 퍼진다
  var el = f * p.dur, o = out(f * 3.4), a = f > 0.75 ? (1 - f) * 4 : 1, n = 6, i, b, k = V.calmN ? 0 : el * 5, r = p.r * o * (1 - sg(f, 0.5,1) * 0.5); [[KA.deep, 1.1,3],[KA.red, 1,0]].forEach(function (m) { g.globalAlpha = a * 0.9; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= n * 2; i++) { b = i * PI / n + k * 0.4; var d = r * m[1] * (i % 2 ? 0.86 : 1 + 0.05 * sin(k * 2 + i)); g[i ? 'quadraticCurveTo' : 'moveTo'].apply(g, i ? [x + cos(b - PI / n / 2) * d * 1.02, y + m[2] + sin(b - PI / n / 2) * d * 0.54, x + cos(b) * d, y + m[2] + sin(b) * d * 0.5] : [x + cos(b) * d, y + m[2] + sin(b) * d * 0.5]); } g.fill(); }); g.globalAlpha = a * 0.55; g.strokeStyle = KA.deep; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < n; i++) { b = (i * 2 + 1) * PI / n + k * 0.4; g.moveTo(x + cos(b) * 8, y + sin(b) * 4); g.lineTo(x + cos(b) * r * 0.72, y + sin(b) * r * 0.36); } g.stroke();
  put(g, x, y + 4, p.sz * p.s, p.sz, 0, function () { g.globalAlpha = a; poly(g, KA.blue, [[-9,-26],[5,-28],[9,-14],[6,-8],[-9,-8]]); poly(g, KA.dark, [[-9,-9],[6,-9],[13,-8],[14,1],[8,1],[7,-3],[-3,-2],[-15,1],[-17,-3],[-8,-6]]); poly(g, KA.red, [[8,-3],[14,-3],[16,3],[7,3]]); poly(g, KA.blue, [[4,-26],[12,-19],[17,-4],[13,-3],[7,-15],[2,-19]]); disc(g, KA.skin, 15,-1,4); disc(g, KA.skin, 1,-33,6); poly(g, KA.hair, [[7,-36],[3,-42],[-5,-41],[-9,-34],[-14,-20],[-7,-22],[-3,-27],[-3,-36]]); });
} });
X.kind('kara_pit', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 층층이 꺼지는 땅과 둥근 바람 물결
  var o = out(f * 4), a = f > 0.7 ? (1 - f) / 0.3 : 1, i, r; y += 5; for (i = 0; i < p.n; i++) { r = p.r * (1 - i / p.n * 0.8) * out(f * 6 - i * 0.35); g.globalAlpha = a * 0.75; disc(g, ['#6a5444', '#4c3a32', '#34262a', '#1e1620'][i % 4], x, y + i * 2.6 * o, r, r * 0.5); g.globalAlpha = a * 0.6; g.strokeStyle = '#a48a70'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + i * 2.6 * o, max(0, r), max(0, r * 0.5), 0, PI * 0.05, PI * 0.95); g.stroke(); } for (i = 0; i < 2; i++) { r = p.r * (1 + out(f * 1.8 - i * 0.2) * 0.8); g.globalAlpha = (1 - f) * 0.8; g.strokeStyle = KA.air; g.lineWidth = 4 * (1 - f); ell(g, x, y, r, r * 0.5); g.stroke(); } g.globalAlpha = 1;
} });
X.kind('kara_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 다시 솟구치며 남기는 붉고 푸른 두 가닥
  var h = out(f * 2.2), t = sg(f, 0.45,1), i, s, P, a = 1 - t; for (s = 0; s < 2; s++) { P = []; for (i = 0; i <= 14; i++) { var u = t * 0.8 + (h - t * 0.8) * i / 14; P.push([x + sin(u * 11 + s * PI) * (30 - u * 20), y + 4 - u * 150 + cos(u * 11 + s * PI) * 7]); } g.globalAlpha = a * 0.5; g.fillStyle = KA.air; band(g, P, function (v) { return 8 * v; }); g.globalAlpha = a; g.fillStyle = s ? KA.blue : KA.red; band(g, P, function (v) { return 1 + 5 * v; }); } g.globalAlpha = 1;
} });
function kara(sid, big) {
  reg(sid, 'kara', big, {
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1.1).castPose(KA.red).sfx('swoosh'); },
    mark: function (c, e) { c.sfx('fallWhistle').fx('kara_fall', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, sz: big ? 1.05 : 0.9, go: e.dur, dur: e.dur + 0.24 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy, s = c.s0; c.boom('quakeHit').shake(big ? 0.4 : 0.32).stop(0.07).flash(KA.air, 0.08).light(x, y, 44, KA.air, 0.7,0.4).fx('kara_pit', { x: x, y: y, r: big ? 40 : 36, n: big ? 3 : 2, dur: big ? 0.8 : 1.3 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 34, n: 10, c: '#2a2024', dur: 2.6 }); bits(c, x, y, ['#a48a70', '#5a4840', KA.air], 14); c.at(0.06, function () { c.sfx('swoosh').fx('kara_land', { x: x, y: y, s: s, r: big ? 42 : 46, sz: big ? 1 : 0.95, dur: big ? 0.6 : 0.74 }); }); if (!big) return;
      c.at(0.58, function () { c.boom('slam').shake(0.45).stop(0.09).flash(KA.air, 0.1).wash(KA.blue, 0.1,0.8).light(x, y, 44, KA.red, 0.8,0.5).fx('kara_pit', { x: x, y: y, r: 66, n: 4, dur: 1.35 }); c.fx('kara_rise', { x: x, y: y, dur: 0.75 }); bits(c, x, y, ['#a48a70', '#5a4840', KA.air, KA.red], 24, { spd: 150, up: 110, grav: 200, life: 0.8, size: 2.8 }); });
    } });
}

// ───────── 조니 스톰 · 온몸에 불을 붙이고 둘레를 돈다 / 빛이 한 점으로 줄었다가 초신성 ─────────
var JS = ['#a8200c', '#ff6a1c', '#ffc03a', '#fff6cc'];
X.kind('john_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불사람이 나선으로 돌며 불의 고리를 남긴다
  var el = f * p.dur, q = sg(el, 0, p.go), a = f > 0.88 ? (1 - f) / 0.12 : min(1, f * 10), n = 22, i, P = [], u, k = kn(V, el, 20), an = function (v) { return p.b + p.s * v * PI * 2 * p.turn; }, R = function (v) { return p.r * (0.35 + 0.65 * v) * (1 - sg(el, p.go, p.dur)); }, bx, by, s; for (i = 0; i <= n; i++) { u = max(0, q - 0.4 * (1 - i / n)); P.push([x + cos(an(u)) * R(u), y - 6 + sin(an(u)) * R(u) * 0.52]); } bx = P[n][0]; by = P[n][1]; [[0,9.5,0.6],[1,7,1],[2,4,1],[3,1.7,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = JS[m[0]]; band(g, P, function (v) { return m[1] * v * (0.8 + 0.4 * hs(Math.round(v * n) + k, 3)); }); }); s = cos(an(q) + p.s * PI / 2) < 0 ? -1 : 1;
  put(g, bx, by - 3, s * p.sz, p.sz, -0.12, function () { [[JS[0], 6,0.55],[JS[1], 3.4,1],[JS[2], 1.4,1],[JS[3], -0.6,1]].forEach(function (m, z) { var e = m[1], j = hs(k + z, 5) * 5, t = max(0, e); g.globalAlpha = a * m[2]; disc(g, m[0], 14,-10,5.6 + e * 0.8); if (t) poly(g, m[0],[[19 + t, -12],[13,-17 - t * 1.4],[0 - j, -21 - t * 1.6],[4,-14],[-7 - j, -13 - t],[6,-7]]); poly(g, m[0],[[9,-8 - e * 0.6],[22,-6 - e * 0.7],[35 + e, -5],[35 + e, -1],[22,1 + e * 0.6],[12,3 + e * 0.6],[-3,4 + e * 0.5],[-14,9 + e],[-28 - t * 2 - j, 13 + t],[-15,4],[-34 - t * 3 - j, 0],[-14,-4 - e * 0.6],[-3,-7 - e]]); }); g.fillStyle = JS[1]; g.fillRect(15,-11.4,4,1.6); }); g.globalAlpha = 1;
} });
X.kind('john_nova', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄어드는 빛점 → 불꽃잎이 소용돌이치는 별
  var el = f * p.dur, in0 = sg(el, 0, p.go), o = out((el - p.go) / 0.26), a = f > 0.6 ? (1 - f) / 0.4 : 1, n = 11, i, b, k = V.calmN ? 0.3 : el * 2.4, r = p.r * o; y -= 6; if (el < p.go) { g.fillStyle = JS[2]; g.globalAlpha = in0; for (i = 0; i < 9; i++) U.frame(g, x, y, i * 0.7 + in0, function () { U.lens(g, p.r * (1.15 - in0), p.r * (1.6 - in0 * 0.9), 3); g.fill(); }); g.globalAlpha = 1; disc(g, JS[1], x, y, 11 * (1.3 - in0)); disc(g, W, x, y, 7 * (1.2 - in0 * 0.7)); return; }
  [[JS[0], 1.32,0.55,0],[JS[1], 1.12,1,0.1],[JS[2], 0.84,1,0.24]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + k + m[3]; var d = r * m[1] * (0.86 + hs(i, p.sd) * 0.36), z = r * m[1] * 0.5, e = PI * 2 / n; if (!i) g.moveTo(x + cos(b) * z, y + sin(b) * z * 0.8); g.quadraticCurveTo(x + cos(b + e * 0.1) * d * 0.9, y + sin(b + e * 0.1) * d * 0.72, x + cos(b + e * 0.95) * d, y + sin(b + e * 0.95) * d * 0.8); g.quadraticCurveTo(x + cos(b + e * 0.85) * d * 0.62, y + sin(b + e * 0.85) * d * 0.5, x + cos(b + e) * z, y + sin(b + e) * z * 0.8); } g.closePath(); g.fill(); }); g.globalAlpha = a; disc(g, JS[3], x, y, r * 0.5 * (1 - f * 0.3), r * 0.4 * (1 - f * 0.3)); disc(g, p.blue ? '#c8e8ff' : W, x, y, r * 0.3, r * 0.24); if (p.blue) { g.globalAlpha = a * 0.9; g.strokeStyle = '#a8d8ff'; g.lineWidth = 4 * (1 - f) + 0.4; ell(g, x, y, r * (1.3 + f * 0.6), r * (1 + f * 0.4) * 0.62); g.stroke(); } g.globalAlpha = 1;
} });
function john(sid, big) {
  var B = big ? [0.34,0.5,0.66,0.82,1.42] : [0.34,0.54,0.74,1.14], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.8] : [1,1,1,2], k: big ? 1.13 : 1.13, desc: big ? '불붙은 몸으로 둘레를 돌며 네 번 태우고, 빛을 한 점에 모았다가 초신성처럼 터진다. 둘레 3칸 적에게 모두 더해 공격의 270%만큼 마법 피해와 화상 10초. 한 칸 밀어낸다. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' : '온몸에 불을 붙이고 둘레를 돌며 세 번 태운 뒤 크게 터진다. 둘레 3칸 적에게 모두 더해 공격의 200%만큼 마법 피해와 화상 8초. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' });
  reg(sid, 'johnny', big, {
    cast: function (c) { con(c); var o = c.o, g = B[n - 1] + 0.12; c.dim(big ? 1.8 : 1.3).castPose(JS[2]).sfx('fire').fx('john_ring', { x: o[0], y: o[1], r: big ? 58 : 50, b: c.s0 < 0 ? 0 : PI, s: c.s0, turn: big ? 2.6 : 2.1, sz: big ? 0.95 : 0.85, go: g, dur: g + 0.16 }); if (big) c.at(0.12, function () { c.fx('john_ring', { x: o[0], y: o[1], r: 36, b: c.s0 < 0 ? PI : 0, s: -c.s0, turn: 2.2, sz: 0.6, go: g - 0.14, dur: g + 0.02 }); }); c.at(B[n] - 0.24, function () { c.sfx('charge').fx('john_nova', { x: o[0], y: o[1], r: big ? 60 : 42, go: 0.24, blue: big, dur: big ? 1.05 : 0.85 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c); if (!last) { c.sfx('fire').shake(0.12).light(o[0], o[1], 40, JS[1], 0.6,0.25); Q.slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[JS[1], JS[2], '#4a2418'], 3, { spd: 70, up: 70, life: 0.45, size: 2.1 }); }); return; }
      c.boom('boom').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(JS[3], big ? 0.1 : 0.08).light(o[0], o[1], 44, JS[1], 0.85,0.6); if (big) c.wash(JS[1], 0.1,0.8); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 36, n: 11, c: JS[1], dur: 2.5 }); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[JS[2], JS[1], '#3a1c14'], big ? 4 : 3); });
    } });
}

// ───────── 에오메르 · 뿔피리 소리에 기병들이 스쳐 지나간다 / 동트는 빛을 지고 모두 함께 ─────────
var EO = { ink: '#241a14', horse: '#8a5a34', white: '#f0e8dc', green: '#2f7a4c', steel: '#d8dee4', gold: '#f0c050', dawn: '#ffd890', dust: '#c8b088' };
var GAL = [[[21,-29],[22,-36],[25,-30],[29,-28],[38,-19],[38,-16],[34,-14],[28,-18],[24,-17],[21,-9],[21,-5],[29,-7],[38,-10],[43,-4],[40,-2],[36,-7],[29,-3],[20,1],[27,7],[36,9],[37,13],[33,13],[25,11],[14,4],[2,3],[-8,0],[-14,6],[-24,9],[-32,16],[-36,14],[-27,5],[-22,1],[-32,3],[-42,8],[-44,5],[-33,-2],[-24,-6],[-23,-12],[-17,-16],[-6,-14],[6,-15],[12,-20],[16,-28]],[[21,-30],[22,-37],[25,-31],[29,-29],[37,-19],[37,-16],[33,-14],[28,-18],[24,-17],[20,-8],[18,-3],[16,5],[8,10],[0,11],[-1,7],[7,5],[10,0],[8,3],[4,12],[-5,17],[-8,14],[0,9],[2,3],[-8,1],[-10,4],[-3,9],[2,15],[-3,17],[-10,11],[-17,5],[-14,12],[-8,17],[-12,20],[-20,13],[-24,3],[-25,-8],[-20,-14],[-8,-14],[6,-15],[12,-20],[16,-28]]];
function rider(g, z, a, C, far) {      // 창을 겨누고 달리는 기병. 투구에는 흰 말총
  var H = GAL[z % 2]; g.globalAlpha = a; g.save(); g.scale(1.07,1.09); poly(g, EO.ink, H); g.restore(); poly(g, C, H); poly(g, EO.white, [[14,-21],[20,-33],[8,-30],[2,-24],[-6,-22],[4,-17]]); poly(g, EO.white, [[-21,-14],[-40,-17 - z % 2 * 4],[-52,-9],[-36,-10],[-24,-8]]); if (!far) { poly(g, EO.green, [[-3,-17],[8,-17],[7,-5],[-1,-3],[-6,-8]]); poly(g, EO.gold, [[-2,-7],[7,-8],[7,-5.6],[-1,-4]]); } poly(g, EO.green, [[-6,-34],[2,-36],[-10,-24],[-28,-20 - z % 2 * 5],[-34,-26],[-18,-30]]); poly(g, EO.ink, [[-6,-14],[7,-14],[8,-36],[-5,-37]]); poly(g, '#5c6a72', [[-4,-16],[5,-16],[6,-34],[-3,-35]]); disc(g, EO.steel, 2,-41,5.2,5.6); poly(g, EO.white, [[1,-47],[-6,-52],[-20,-45],[-24,-37],[-12,-41],[-2,-43]]); g.fillStyle = EO.ink; band(g, [[-24,-21],[58,-27]], function () { return 1.5; }); poly(g, EO.steel, [[54,-30],[74,-28.4],[55,-24]]);
}
X.kind('eom_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 나란히 달려 지나가는 기병들과 흙먼지
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), z = V.calmN ? 0 : Math.floor(el * 11), i, d, q, X1, Y1, R = p.R; for (i = 0; i < R.length; i++) { q = R[i]; d = (f * 2 - 1) * p.len + q[0]; X1 = x + p.s * d; Y1 = y + q[1]; g.globalAlpha = a * 0.36; g.fillStyle = EO.dust; g.beginPath(); for (var j = 0; j < 4; j++) { var r = 4 + j * 2.4, u = X1 - p.s * (24 + j * 13), v = Y1 + 12 - j * 2.6; g.moveTo(u + r, v); g.arc(u, v, r, 0, PI * 2); } g.fill(); put(g, X1, Y1 + (V.calmN ? 0 : (z + i) % 2 * -2), p.s * q[2], q[2], 0, function () { rider(g, z + i, a, q[3] ? EO.white : i % 2 ? '#6c4428' : EO.horse, p.lean || R.length > 4); }); }
} });
X.kind('eom_dawn', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 언덕 너머로 퍼지는 아침 빛
  var o = out(f * 3), a = 0.5 * min(1, (1 - f) * 3), i, b; g.fillStyle = EO.dawn; for (i = 0; i < 7; i++) { b = PI + (i + 0.5) * PI / 7; g.globalAlpha = a * (i % 2 ? 0.6 : 0.9); pts(g, [[x + cos(b - 0.1) * 22, y - 20 + sin(b - 0.1) * 22],[x + cos(b - 0.13) * 130 * o, y - 20 + sin(b - 0.13) * 130 * o],[x + cos(b + 0.13) * 130 * o, y - 20 + sin(b + 0.13) * 130 * o],[x + cos(b + 0.1) * 22, y - 20 + sin(b + 0.1) * 22]]); g.fill(); } g.globalAlpha = a * 1.4; g.beginPath(); g.arc(x, y - 20,28 * o, PI, 0); g.closePath(); g.fill(); g.globalAlpha = 1;
} });
X.kind('eom_horn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뿔피리와 퍼지는 소리 물결
  var a = min(1, f * 8) * min(1, (1 - f) * 4), i, r; put(g, x, y - 34, p.s, 1,-0.2, function () { g.globalAlpha = a; g.fillStyle = EO.ink; band(g, [[-22,-4],[-15,7],[-3,12],[10,7],[18,-6],[20,-14]], function (v) { return 2.2 + v * v * 7; }); g.fillStyle = EO.white; band(g, [[-21,-3],[-15,7],[-3,12],[10,7],[18,-6],[19.8,-12.6]], function (v) { return 1 + v * v * 5.8; }); g.fillStyle = EO.gold; band(g, [[-5,11.6],[-1,11.6]], function () { return 3.6; }); band(g, [[17.4,-4.6],[19,-8.6]], function () { return 6.4; }); g.strokeStyle = EO.gold; for (i = 0; i < 3; i++) { r = 12 + ((f * 1.6 + i / 3) % 1) * 34; g.globalAlpha = a * (1 - (r - 12) / 34); g.lineWidth = 2.6; g.beginPath(); g.arc(20,-14, r, -2.1,-0.4); g.stroke(); } });
} });
function eom(sid, big) {
  var B = big ? [0.38,0.54,0.7,1.36] : [0.38,0.6,1.12], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1,1.9], k: big ? 1.225 : 1.205, desc: big ? '뿔피리를 불면 기병들이 세 번 스쳐 가고, 동트는 빛을 지고 모두 함께 내달린다. 둘레 2칸 적에게 모두 더해 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' : '뿔피리를 불면 기병이 두 번 스쳐 가고, 셋이 나란히 내달린다. 둘레 2칸 적에게 모두 더해 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' });
  reg(sid, 'eomer', big, {
    cast: function (c) {
      con(c); var o = c.o, s = c.s0; c.dim(big ? 1.5 : 1.2).castPose(EO.gold).sfx('shout').fx('eom_horn', { x: o[0], y: o[1], s: s, dur: big ? 0.8 : 0.62 }); function go(t, dir, R, len, dur) { c.at(t - dur * 0.5, function () { c.sfx('swoosh').fx('eom_ride', { x: o[0], y: o[1], s: dir, R: R, len: len, lean: c.lite, dur: dur }); }); }
      go(B[0], s, [[0,-12,0.62]], 92,0.52); go(B[1], big ? -s : -s, [[0,14,0.7]], 92,0.52); if (big) go(B[2], s, [[0,0,0.7]], 92,0.52);
      if (big) { c.at(B[n] - 0.5, function () { c.sfx('shout').fx('eom_dawn', { x: o[0], y: o[1], dur: 1.1 }); }); go(B[n], s, [[-20,-34,0.62],[-46,-20,0.66],[18,-10,0.72],[-66,4,0.72],[30,10,0.86,1],[-22,26,0.8],[-78,34,0.8]], 118,0.86); } else go(B[n], s, [[-26,-18,0.68],[20,2,0.84,1],[-20,22,0.76]], 104,0.7);
    },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c), s = c.s0; Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: (i % 2 ? PI : 0) + 0.1, len: last ? 48 : 34, w: last ? 3 : 2, core: W, c: EO.steel, dur: 0.24 }); c.burst(q[0], q[1] + 0.2, [EO.dust, '#6a4a30', EO.steel], last ? 4 : 2, { spd: 100, up: 50, grav: 150, life: 0.45, size: 2.2 }); }); if (!last) { c.sfx('quakeHit').shake(0.14); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).flash(EO.dawn, big ? 0.09 : 0.06).light(o[0], o[1], 44, EO.dawn, 0.75,0.5).streak(big ? 12 : 6, s < 0 ? PI : 0, EO.dawn, 0.4,0.22); if (big) c.wash(EO.dawn, 0.1,0.9); [-0.9,0.3,1.4].forEach(function (d) { c.fx('uf_scar', { x: o[0] - s * 4, y: o[1] + d, a: s < 0 ? PI : 0, len: 128, w: 1.8, c: '#4a3424', c2: EO.dust, grow: 0.2, dur: 2.2 }); });
    } });
}

davi('w_davinci', false); davi('w_davinci_x', true); hong8('w_honggildong', false); hong8('w_honggildong_x', true); dany('w_daenerys', false); dany('w_daenerys_x', true); pan('w_peterpan', false); pan('w_peterpan_x', true);
sera('w_sera', false); sera('w_sera_x', true); kara('w_kara', false); kara('w_kara_x', true); john('w_johnny', false); john('w_johnny_x', true); eom('w_eomer', false); eom('w_eomer_x', true);
})();
