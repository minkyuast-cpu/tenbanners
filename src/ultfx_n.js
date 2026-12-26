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
      var b = i * 2.3, x = c.cx + (last ? 0 : cos(b) * 1.4), y = c.cy + (last ? 0 : sin(b)); c.fx('dav_boom', { x: x, y: y, r: last ? (big ? 48 : 36) : 19, n: last ? (big ? 8 : 6) : 2, dur: last ? 0.72 : 0.42 }); if (!last) { c.sfx('explode').shake(0.14).burst(x, y, [DV.fire, DV.sail, DV.ink], 4, { spd: 90, up: 50, life: 0.4, size: 2 }); return; }
      c.boom('explode').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(DV.hot, big ? 0.1 : 0.07).light(x, y, 44, DV.fire, 0.8,0.5); if (big) c.wash(DV.fire, 0.08,0.7); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 32, n: 9, c: DV.fire, dur: 2.3 }); bits(c, x, y, [DV.fire, DV.wood, DV.sail], big ? 18 : 12);
    } });
}

// ───────── 홍길동 · 동에 번쩍 서에 번쩍 / 여덟 홍길동이 둘러섰다가 한꺼번에 ─────────
var HG = { ink: '#141c34', coat: '#2f5fc0', lit: '#79a8ff', sash: '#e0483c', steel: '#eef6ff', skin: '#f0cca4', smoke: '#dfe6f2' };
function hong(g, a, tint) {      // 갓을 쓰고 칼을 뻗은 채 내딛는 사람 (앞이 +x, 발이 0)
  g.globalAlpha = a; [[HG.ink, 1.3],[tint, 0]].forEach(function (m) { var e = m[1]; poly(g, m[0],[[-6,-22 - e],[-24 - e, -13],[-17,-10],[-28 - e, -3],[-15,-4 + e],[-3,-13]]); poly(g, m[0],[[-20 - e, 1],[-13,1],[-2,-11],[8,-9],[12,1],[19 + e, 1],[16,-13],[8 + e, -18],[7 + e, -29],[-5 - e, -30],[-9,-17]]); poly(g, m[0],[[1,-28 - e],[16,-28 - e],[18,-23 + e],[2,-21 + e]]); }); poly(g, HG.sash, [[-7,-19],[8,-19],[7,-16],[-9,-15.5],[-19,-8],[-15,-16]]); disc(g, HG.skin, 3,-33,4.4); disc(g, HG.ink, 3,-36.4,11,2.3); poly(g, HG.ink, [[-2,-36],[-0.6,-45],[6.6,-45],[8,-36]]); poly(g, HG.ink, [[14,-26],[19,-29.5],[20,-27],[15,-23]]); poly(g, HG.steel, [[17,-28],[46,-37],[18,-25]]);
}
X.kind('hong_dash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 연기에서 튀어나와 맞은 이를 지나쳐 벤다
  var q = out(f * 2.2), a = f > 0.6 ? (1 - f) / 0.4 : min(1, f * 10), s = cos(p.a) < -0.01 ? -1 : 1, i, d; for (i = p.lean ? 0 : 2; i >= 0; i--) { d = (max(0, q - i * 0.17) * 2 - 1) * p.len; put(g, x + cos(p.a) * d, y + 8 + sin(p.a) * d * 0.8, s * p.sz, p.sz, 0, function () { hong(g, a * (i ? 0.26 / i : 1), i ? HG.lit : HG.coat); }); }
  U.frame(g, x, y - 8, p.a, function () { g.globalAlpha = a; g.fillStyle = HG.lit; U.lens(g, -p.len * 1.1, p.len * (q * 2 - 0.9) + 14,5); g.fill(); g.fillStyle = W; U.lens(g, -p.len, p.len * (q * 2 - 0.95) + 12,2); g.fill(); }); g.globalAlpha = 1;
} });
X.kind('hong_puff', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 도술 연기
  var o = out(f * 3), a = (1 - f) * 0.75, i, b; [[HG.lit, 1.12],[HG.smoke, 1]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 6; i++) { b = i * PI / 3 + p.sd; var X1 = x + cos(b) * p.r * o * 0.7, Y1 = y - 8 + sin(b) * p.r * o * 0.5 - f * 6, R = p.r * 0.45 * (1 - f * 0.55) * m[1]; g.moveTo(X1 + R, Y1); g.arc(X1, Y1, R, 0, PI * 2); } g.fill(); }); g.globalAlpha = 1;
} });
X.kind('hong_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘러선 분신들이 한 박자 멈췄다가 가운데로 내닫는다
  var el = f * p.dur, q = X.ease(sg(el, p.go - 0.12, p.go + 0.1)), a = el < 0.12 ? el / 0.12 : 1 - sg(el, p.go + 0.16, p.dur), i, b, d, A = [], n = p.n; for (i = 0; i < n; i++) A.push(PI * 2 * (i + 0.5) / n - PI / 2); A.sort(function (u, v) { return sin(u) - sin(v); }); if (q > 0.4) { A.forEach(function (b) { U.frame(g, x, y - 4, Math.atan2(sin(b) * 0.62, cos(b)), function () { g.globalAlpha = a; g.fillStyle = HG.lit; U.lens(g, -p.r * 1.15, p.r * 1.15 * (q * 2 - 1), 4.4); g.fill(); g.fillStyle = W; U.lens(g, -p.r * 1.1, p.r * 1.1 * (q * 2 - 1), 1.8); g.fill(); }); }); }
  A.forEach(function (b) { d = p.r * (1 - 1.85 * q); put(g, x + cos(b) * d, y + 8 + sin(b) * d * 0.62, (cos(b) > 0 ? -1 : 1) * p.sz, p.sz, 0, function () { hong(g, a, HG.coat); }); });
} });
function hong8(sid, big) {
  var B = big ? [0.22,0.33,0.44,0.55,1.08] : [0.24,0.38,0.52,0.96], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.7], k: big ? 1.263 : 1.255, desc: big ? '분신들이 번쩍번쩍 나타나 적 여섯을 네 번 베고, 여덟이 둘러섰다가 한꺼번에 벤다. 모두 더해 220%, 표식(+25%). 다 벤 뒤 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' : '동에 번쩍 서에 번쩍, 적 넷을 네 번 베어 모두 더해 180%, 표식. 다 벤 뒤 다른 자리로 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' });
  reg(sid, 'honggildong', big, {
    cast: function (c) { con(c); var M = mid(marks(c), c); c.dim(big ? 1.5 : 1.2).castPose(HG.lit).sfx('swoosh').fx('hong_puff', { x: c.o[0], y: c.o[1], r: 24, dur: 0.5 }); var g = B[n] - (big ? 0.42 : 0.34); c.at(g, function () { c.sfx('whirl'); if (big) [0,2,4,6].forEach(function (i) { c.fx('hong_puff', { x: M[0] + cos(i * PI / 4 - 1.2) * 4, y: M[1] + sin(i * PI / 4 - 1.2) * 2.6, r: 15, dur: 0.4 }); }); c.fx('hong_ring', { x: M[0], y: M[1], n: big ? 8 : 4, r: big ? 66 : 48, sz: 0.72, go: B[n] - g, dur: B[n] - g + 0.55 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('slash').shake(0.12); Q.slice(0,6).forEach(function (q, j) { if ((j + i) % 2 && Q.length > 2) return; var a = [0.1, PI - 0.3,0.7, PI + 0.5][(i + j) % 4]; c.fx('hong_dash', { x: q[0], y: q[1], a: a, len: 25, sz: 0.66, lean: c.lite || j > 2, dur: 0.36 }); c.burst(q[0], q[1],[W, HG.lit], 2, { spd: 90, up: 20, life: 0.3, size: 1.8 }); }); return; }
      c.boom('slash').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(HG.steel, big ? 0.09 : 0.07).light(M[0], M[1], 44, HG.lit, 0.7,0.4); if (big) c.wash(HG.coat, 0.09,0.6); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[W, HG.lit, HG.sash], 3); }); c.fx('uf_scar', { x: M[0] - 2.6, y: M[1] + 0.8, a: -0.3, len: 84, w: 2.2, c: HG.ink, c2: HG.lit, grow: 0.1, dur: 2 }); c.at(0.34, function () { c.fx('hong_puff', { x: M[0], y: M[1], r: big ? 26 : 18, dur: 0.45 }); });
    } });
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
      c.at(0.24, function () { c.boom('explode').shake(big ? 0.45 : 0.28).stop(big ? 0.08 : 0.05).flash(FI[2], big ? 0.09 : 0.06); if (big) c.wash(FI[1], 0.1,0.8); bits(c, ex, ey, [FI[1], FI[2], '#3a1c14'], big ? 20 : 12); c.fx('crack', { x: ex, y: ey + 0.3, r: big ? 36 : 26, n: 8, c: FI[1], dur: 2.4 }); });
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

// ───────── 선녀 · 하늘 춤의 긴 띠 / 날개옷을 되찾아 떠오른다 ─────────
var SN = { pink: '#ff9cc0', rose: '#e0608c', jade: '#8fe8d0', white: '#fffafc', gold: '#ffe08a', hair: '#2a1c2c', skin: '#fbdcc4', lav: '#c8b4ff' };
X.kind('sun_dance', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 치마가 도는 춤추는 사람 (얇게 비친다)
  var el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 5) * 0.92, w = V.calmN ? 0.3 : sin(el * 5), up = p.up * X.ease(sg(f, 0.2,0.75)), i, fl = V.calmN ? 0 : sin(el * 7) * 0.12, s; put(g, x, y + 4 - up, p.sz, p.sz, w * 0.05, function () { g.globalAlpha = a;
    if (p.wing) for (i = -1; i <= 1; i += 2) { g.save(); g.scale(i, 1); g.rotate(-fl); [[SN.lav, 1.08],[SN.white, 1]].forEach(function (m) { s = m[1]; g.globalAlpha = a * 0.85; g.fillStyle = m[0]; g.beginPath(); g.moveTo(3,-40); g.bezierCurveTo(24 * s, -84 * s, 64 * s, -82 * s, 74 * s, -58 * s); g.quadraticCurveTo(60,-56,62,-40); g.quadraticCurveTo(48,-42,47,-26); g.quadraticCurveTo(34,-30,30,-14); g.quadraticCurveTo(18,-24,3,-30); g.closePath(); g.fill(); }); g.strokeStyle = SN.pink; g.lineWidth = 1.4; g.beginPath(); g.moveTo(5,-38); g.quadraticCurveTo(36,-66,66,-56); g.moveTo(5,-36); g.quadraticCurveTo(34,-48,54,-40); g.moveTo(5,-34); g.quadraticCurveTo(24,-36,38,-27); g.stroke(); g.restore(); }
    g.globalAlpha = a; g.fillStyle = SN.rose; g.beginPath(); g.moveTo(-5,-28); g.quadraticCurveTo(-12,-10,-23 - w * 4,2); g.quadraticCurveTo(-10,8 + w * 2,0,3); g.quadraticCurveTo(12,8 - w * 2,23 - w * 4,2); g.quadraticCurveTo(12,-10,5,-28); g.fill(); g.fillStyle = SN.pink; g.beginPath(); g.moveTo(-3,-28); g.quadraticCurveTo(-7,-10,-14 - w * 4,3); g.lineTo(-3 - w * 3,4); g.quadraticCurveTo(0,-12,0,-28); g.moveTo(2,-28); g.quadraticCurveTo(3,-10,7 - w * 3,4); g.lineTo(16 - w * 4,3); g.quadraticCurveTo(8,-10,4,-28); g.fill();
    for (i = -1; i <= 1; i += 2) { s = i * w; poly(g, SN.white, [[i * 4,-40],[i * 22,-46 - s * 9],[i * 32,-44 - s * 14],[i * 30,-32 - s * 12],[i * 18,-34 - s * 5],[i * 5,-31]]); poly(g, SN.jade, [[i * 30,-45 - s * 13],[i * 34,-44 - s * 14],[i * 32,-31 - s * 12],[i * 28,-32 - s * 12]]); } poly(g, SN.white, [[-6,-41],[6,-41],[6,-27],[-6,-27]]); poly(g, SN.rose, [[-1,-36],[2,-36],[4,-16],[0,-22],[-3,-15]]); g.strokeStyle = SN.hair; g.lineWidth = 3; ell(g, -6,-57,4,5.4); g.stroke(); ell(g, 6,-57,4,5.4); g.stroke(); disc(g, SN.hair, 0,-49,7.4,7.6); disc(g, SN.skin, 0,-47,5.4,6); poly(g, SN.hair, [[-6,-48],[-4,-54],[0,-55],[4,-54],[6,-48],[0,-52]]); disc(g, SN.gold, 0,-57,2.4); });
} });
X.kind('sun_silk', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸 둘레를 감아 도는 긴 비단 띠
  var el = f * p.dur, a = f > 0.72 ? (1 - f) / 0.28 : min(1, f * 8), r = p.r * out(f * 3.2), k = p.b + (V.calmN ? 0 : el * p.w), i, j, P, B, u; y -= 2; P = []; for (i = 0; i <= 18; i++) { u = i / 18; j = k - u * 4.4; P.push([x + cos(j) * r * (1 - u * 0.35), y + sin(j) * r * 0.5 * (1 - u * 0.35) - p.z - u * 26 + sin(u * 11 - el * 8) * 3]); } B = P.map(function (q) { return [q[0], q[1] + 3]; }); g.globalAlpha = a * 0.7; g.fillStyle = p.c2; band(g, B, function (v) { return p.h * (0.35 + 0.65 * Math.abs(cos(v * 6 + 0.5))) * (1 - v * 0.5); }); g.globalAlpha = a; g.fillStyle = p.c; band(g, P, function (v) { return p.h * (0.35 + 0.65 * Math.abs(cos(v * 6))) * (1 - v * 0.5); }); g.globalAlpha = 1;
} });
X.kind('sun_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 띠가 여덟 갈래로 고리를 지으며 꽃처럼 펴진다
  var o = out(f * 2.6), a = f > 0.5 ? (1 - f) * 2 : 1, n = p.n, i, j, P, b, t, R, tw = V.calmN ? 0 : f * 0.5; y -= 4; for (i = 0; i < n; i++) { b = i / n * PI * 2 + p.b + tw; P = []; for (j = 0; j <= 10; j++) { t = j / 10; R = p.r * o * sin(PI * t) * 1.1; j === 10 && (R = 0); var c = b + (t - 0.5) * PI * 1.7 / n; P.push([x + cos(c) * R, y + sin(c) * R * 0.62]); } g.globalAlpha = a; g.fillStyle = [p.c, SN.white, SN.jade][p.mono ? 0 : i % 3]; band(g, P, function (v) { return p.h * (0.4 + 0.6 * sin(PI * v)) * (1 - f * 0.5); }); } g.globalAlpha = 1;
} });
function sun(sid, big) {
  reg(sid, 'seonnyeo', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1.2).castPose(SN.pink).sfx('chant'); },
    beat: function (c) {
      var x = c.o[0], y = c.o[1], go = big ? 1.15 : 0.8, S = [[SN.pink, SN.rose, 0,0,1],[SN.jade, '#4cae98', 2.1,7,1],[SN.white, SN.lav, 4.2,14,1]]; c.shake(0.14).stop(0.03).light(x, y, 38, SN.pink, 0.6,0.6).sfx('swoosh').fx('sun_bloom', { x: x, y: y, r: 38, n: 5, b: 0.3, h: 3, c: SN.pink, mono: 1, dur: 0.42 }); c.fx('sun_dance', { x: x, y: y - 0.6, sz: big ? 1.15 : 0.95, up: big ? 42 : 12, wing: big, dur: go + (big ? 0.85 : 0.6) });
      S.forEach(function (q, i) { c.at(0.12 + i * 0.08, function () { c.fx('sun_silk', { x: x, y: y, r: big ? 58 : 45, b: q[2], z: q[3], c: q[0], c2: q[1], h: big ? 5.4 : 4.4, w: 6.4 * c.s0, dur: go - 0.1 }); }); }); [0.3,0.55].forEach(function (t) { c.at(t, function () { c.sfx('swoosh'); c.hits(function (hx, hy) { c.burst(hx, hy - 0.4, [SN.pink, SN.white, SN.jade], 3, { spd: 60, up: 40, grav: 50, life: 0.6, size: 2 }); }, 5); }); });
      c.at(go, function () { c.boom('heal').shake(big ? 0.3 : 0.22).stop(big ? 0.07 : 0.05).flash(SN.white, big ? 0.09 : 0.06).light(x, y, 44, SN.pink, 0.75,0.6); if (big) c.wash(SN.lav, 0.1,0.9); c.fx('sun_bloom', { x: x, y: y, r: big ? 70 : 50, n: 8, b: 0, h: big ? 5 : 4, c: SN.pink, dur: big ? 0.95 : 0.75 }); c.burst(x, y - 0.6, [SN.pink, SN.white, SN.jade, SN.gold], big ? 22 : 14, { spd: 90, up: 80, grav: 70, life: 0.9, size: 2.3 }); pals(c, 6).forEach(function (q) { c.burst(q[0], q[1] - 0.4, [SN.jade, SN.white], 3, { spd: 24, up: 50, grav: -10, life: 0.7, size: 2 }); }); });
    } });
}

davi('w_davinci', false); davi('w_davinci_x', true); hong8('w_honggildong', false); hong8('w_honggildong_x', true); dany('w_daenerys', false); dany('w_daenerys_x', true); pan('w_peterpan', false); pan('w_peterpan_x', true);
sun('w_seonnyeo', false); sun('w_seonnyeo_x', true);
})();
