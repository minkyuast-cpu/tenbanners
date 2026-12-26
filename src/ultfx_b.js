// 명품 필살기 (b): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   번개 셋을 다르게: 젠이츠 = 크게 접힌 금빛 한 줄, 카카시 = 손에서 땅을 긁는 가는 실타래와 짐승의 턱, 토르 = 하늘에서 내리꽂는 굵은 기둥
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }      // 때 a 에서 b 까지 0 → 1
function pts(g, P, m) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0] * (m || 1), q[1] * (m || 1)); }); g.closePath(); }
function curve(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0, 0, PI * 2); }
// 굵기가 변하는 띠 (번개 · 광선의 몸). w(i / n) = 그 자리의 반폭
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

// ───────── 여포 · 적토마가 지나간 길, 그 끝에서 도는 방천화극 ─────────
var LB = { core: '#2a060c', rim: '#ff5426', pale: '#ffdca0', gold: '#ffc23c' };
var HORSE = [[21, -29], [22, -36], [25, -30], [29, -28], [38, -19], [38, -16], [34, -14], [28, -18], [24, -17], [21, -9], [21, -5], [29, -7], [38, -10], [43, -4], [40, -2], [36, -7], [29, -3], [20, 1], [27, 7], [36, 9], [37, 13], [33, 13], [25, 11], [14, 4], [2, 3], [-8, 0], [-14, 6], [-24, 9], [-32, 16], [-36, 14], [-27, 5], [-22, 1], [-32, 3], [-42, 8], [-44, 5], [-33, -2], [-24, -6], [-23, -12], [-17, -16], [-6, -14], [6, -15], [12, -20], [16, -28]];
function horse(g, a, core, rim, k, mane, sd) {      // 달리는 말의 옆모습 (앞이 +x), 불길 같은 갈기와 꼬리
  three(g, a, core, rim, function (m) { g.save(); g.scale(m, m); pts(g, HORSE); g.restore(); });
  if (!mane) return; g.globalAlpha = a; for (var d = 0; d < 6; d++) { g.fillStyle = d % 2 ? mane : rim; pts(g, [[20 - d * 3, -31 + d * 2.6], [4 - d * 5 - hs(d + k, sd) * 7, -36 + d * 4], [14 - d * 2.6, -23 + d * 1.8]]); g.fill(); }
  for (d = 0; d < 3; d++) { g.fillStyle = d % 2 ? mane : rim; pts(g, [[-20, -16 + d * 2], [-46 - hs(d + k, sd + 2) * 10, -20 + d * 7], [-22, -9 + d * 2]]); g.fill(); }
}
X.kind('lubu_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, go = out(el / 0.3), a = f > 0.6 ? (1 - f) / 0.4 : 1, k = kn(V, el, 20), i, d, s = p.big ? 1.35 : 1.08, fl = cos(p.a) < -0.01 ? -1 : 1;
  U.frame(g, x, y - 5, p.a, function () {
    g.scale(1, fl); U.sweep(g, 4, p.len * go, 1, p.big ? 13 : 9, LB.core, LB.rim, a * 0.95, k, p.sd);
    for (i = p.lean ? 1 : 3; i >= 0; i--) {
      d = p.len * go - i * 13 + 4; if (d < 0) continue;
      g.save(); g.translate(d, sin(el * 34 - i) * (V.calmN ? 0 : 1.5)); g.scale(s, s);
      horse(g, a * (1 - i * 0.24), i ? '#8a1c18' : LB.core, i ? '#c8381c' : LB.rim, k, i ? 0 : LB.gold, 3); if (!i) { g.fillStyle = LB.pale; pts(g, [[27, -24], [32, -21], [28, -21.5]]); g.fill(); }
      g.restore();
    }
  }); g.globalAlpha = 1;
} });
function halberd(g, h, a) {      // 방천화극 (자루가 0,0 에서 위로)
  g.globalAlpha = a; g.fillStyle = LB.rim; g.fillRect(-2.2, -h, 4.4, h); g.fillStyle = LB.core; g.fillRect(-1.2, -h, 2.4, h);
  [[LB.rim, 1], [LB.pale, 0.72]].forEach(function (q) {
    g.save(); g.translate(0, -h); g.scale(q[1], q[1]); g.fillStyle = q[0];
    pts(g, [[-3.6, 2], [0, -24], [3.6, 2], [0, 6]]); g.fill();
    g.beginPath(); g.moveTo(5, -14); g.quadraticCurveTo(26, -1, 5, 16); g.quadraticCurveTo(15, 1, 5, -14); g.fill(); g.fillRect(0, -3, 13, 2.4); g.fillRect(0, 4, 13, 2.4); g.restore();
  });
}
X.kind('lubu_whirl', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f / 0.55)), a = f > 0.6 ? (1 - f) / 0.4 : 1, an = p.a0 + p.sw * q, r = p.r, i, b, n = 12, P = [], Q = [], tail = min(Math.abs(p.sw) * q, 2.6) * (p.sw < 0 ? -1 : 1);
  for (i = 0; i <= n; i++) { b = an - tail * i / n; P.push([cos(b) * r, sin(b) * r * 0.8]); Q.unshift([cos(b) * r * (0.5 + 0.48 * i / n), sin(b) * r * 0.8 * (0.5 + 0.48 * i / n)]); }
  g.save(); g.translate(x, y - 5); three(g, a, LB.core, LB.rim, function (m) { pts(g, P.map(function (v) { return [v[0] * (m > 1 ? 1.1 : m < 1 ? 0.97 : 1), v[1] * (m > 1 ? 1.1 : m < 1 ? 0.97 : 1)]; }).concat(Q.map(function (v) { return [v[0] * (m < 1 ? 1.12 : 1), v[1] * (m < 1 ? 1.12 : 1)]; }))); });
  g.scale(1, 0.8); g.rotate(an + PI / 2); halberd(g, r - 14, a); g.restore(); g.globalAlpha = 1;
} });
X.kind('lubu_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어지는 큰 극
  var q = u01(f / 0.22), a = f > 0.62 ? (1 - f) / 0.38 : 1, h = (1 - q * q) * 120; g.save(); g.translate(x, y + 4 - h); g.scale(1.7, -1.7);
  g.globalAlpha = a * 0.3; g.fillStyle = LB.rim; pts(g, [[-11, 0], [0, -20], [11, 0], [5, 84], [-5, 84]]); g.fill(); g.translate(0, 26); halberd(g, 26, a); g.fillStyle = LB.core; g.fillRect(-1.2, 0, 2.4, 60); g.restore(); g.globalAlpha = 1;
} });
function lubu(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'lubu', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.3 : 0.9).castPose(LB.rim).sfx('charge'); },
    beat: function (c) {
      var a = c.a0, L = reach(c), ex = c.o[0] + cos(a) * L, ey = c.o[1] + sin(a) * L, t = 0.34, s = cos(a) < 0 ? -1 : 1;
      c.fx('lubu_ride', { x: c.o[0], y: c.o[1], a: a, len: L * 16, big: big, lean: c.lite, dur: 0.6 }); c.streak(big ? 10 : 6, a, LB.rim, 0.35, 0.24).shake(0.2).stop(0.04).sfx('fireRoar');
      c.fx('uf_scar', { x: c.o[0], y: c.o[1] + 0.35, a: a, len: L * 16 + 8, w: big ? 2.8 : 2, c: LB.rim, c2: LB.pale, grow: 0.3, dur: big ? 3 : 2.2 });
      c.hits(function (x, y, i) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[i], lx: x, ly: y, jx: 0, jy: -3, a: a + (i % 2 ? 1 : -1) * 0.9, len: 34, w: 2.4, core: LB.core, c: LB.rim, dur: 0.26 }); c.spray(x, y - 0.2, [LB.rim, LB.gold, LB.core], 5, a, 0.6, { spd: 110, up: 26, life: 0.4, size: 2 }); }, 4);
      function whirl(x, y, a0, sw, r, dur) { c.sfx('whirl').fx('lubu_whirl', { x: x, y: y, a0: a0, sw: sw, r: r, dur: dur }); }
      c.at(t, function () { whirl(ex, ey, a - s * 2.6, s * 4.6, big ? 46 : 40, 0.5); c.shake(big ? 0.25 : 0.3).light(ex, ey, 40, LB.rim, 0.7, 0.4); if (!big) { c.boom('slash').flash(LB.pale, 0.06); c.fx('crack', { x: ex, y: ey + 0.3, r: 20, n: 7, c: LB.rim, dur: 1.8 }); c.burst(ex, ey, [LB.rim, LB.gold, LB.core], 12, { spd: 100, up: 40, life: 0.5, size: 2 }); } });
      if (!big) return;
      var mx = c.o[0] + cos(a) * L * 0.55, my = c.o[1] + sin(a) * L * 0.55;
      c.at(0.62, function () { whirl(mx, my, a + s * 2.4, -s * 4.6, 44, 0.42); });
      c.at(0.98, function () { c.fx('lubu_fall', { x: mx, y: my, dur: 0.75 }); c.sfx('fallWhistle'); });
      c.at(1.14, function () {
        c.boom('meteorHit').shake(0.45).stop(0.09).flash(LB.pale, 0.1).wash(LB.rim, 0.09, 0.7).light(mx, my, 44, LB.gold, 0.85, 0.5);
        c.fx('shock', { x: mx, y: my + 0.3, r0: 6, r: 74, w: 4, c: LB.rim, dust: LB.gold, dur: 0.55 }); c.fx('crack', { x: mx, y: my + 0.4, r: 36, n: 9, c: LB.rim, dur: 2.4 });
        c.burst(mx, my, ['#3b2a28', LB.rim, LB.gold, LB.core], 26, { spd: 130, up: 90, grav: 170, life: 0.8, size: 2.4 });
      });
    } });
}

// ───────── 광개토대왕 · 말발굽마다 넓어지는 땅, 해 속의 세발까마귀 ─────────
var GW = { core: '#5a1a16', rim: '#f2c040', pale: '#fff2c0', red: '#c8382a' };
X.kind('gwang_land', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 마름모꼴 국경: 박자마다 한 겹씩
  var el = f * p.dur, a = f > 0.75 ? (1 - f) / 0.25 : 1, i, q, r, j, sd, n, u, px, py;
  g.save(); g.translate(x, y + 3);
  p.ts.forEach(function (t, k) {
    if (el < t) return; q = out((el - t) / 0.24); r = 14 + (k + q) / p.ts.length * p.r;
    sd = k < p.ts.length - 1 && el > p.ts[k + 1] ? 1 - sg(el, p.ts[k + 1], p.ts[k + 1] + 0.2) : 1; if (sd <= 0) return; if (sd === 1) { g.globalAlpha = a * 0.2; g.fillStyle = GW.rim; pts(g, [[r, 0], [0, r * 0.8], [-r, 0], [0, -r * 0.8]]); g.fill(); }
    g.globalAlpha = a * sd; n = max(3, Math.round(r / 7));
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(function (d) { for (j = 0; j < n; j++) { u = (j + 0.5) / n; px = d[0] * r * (1 - u); py = d[1] * r * 0.8 * u; sd = (1 - (1 - q) * (1 - q)) * (4 + (k === p.ts.length - 1 ? 4 : 0)); g.fillStyle = GW.core; g.fillRect(px - 3, py - sd, 6, sd + 2); g.fillStyle = GW.rim; g.fillRect(px - 3, py - sd, 6, 1.8); g.fillStyle = GW.pale; g.fillRect(px - 1, py - sd - 1.4, 2, 1.4); } });
  }); g.restore(); g.globalAlpha = 1;
} });
X.kind('gwang_rear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 앞발을 치켜든 개마무사의 말 → 내리밟는다
  var el = f * p.dur, up = out(f * 3), a = f > 0.72 ? (1 - f) / 0.28 : min(1, f * 10), dn = X.ease(sg(el, p.go - 0.13, p.go)), i; g.save(); g.translate(x - p.s * 6, y + 7); g.scale(p.s * p.k, p.k); g.rotate(-up * 0.95 * (1 - dn) + dn * 0.06); g.translate(34, -14);
  horse(g, a, GW.core, GW.rim, V.calmN ? 0 : Math.floor(el * 12), GW.red, 5); g.fillStyle = GW.rim; for (i = 0; i < 7; i++) { g.fillRect(-19 + i * 5.4, -11 + (i % 2), 3.4, 4); g.fillRect(-17 + i * 5.4, -5 + (i % 2), 3.4, 4); }
  pts(g, [[27, -29], [36, -20], [31, -20], [25, -25]]); g.fill(); g.fillStyle = GW.pale; g.fillRect(27, -24.5, 3, 1.4); g.restore(); g.globalAlpha = 1;
} });
X.kind('gwang_sun', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 해와 세발까마귀
  var up = out(f * 2.2), a = f > 0.78 ? (1 - f) / 0.22 : 1, fl = V.calmN ? 0.6 : 0.5 + 0.5 * sin(f * p.dur * 7), cy = y - 30 * up - 8, R = 27 * up, i, b, w, sp = sg(f, p.go - 0.04, p.go + 0.06);
  g.globalAlpha = a * 0.22; g.fillStyle = GW.rim; ell(g, x, cy, R * 1.5, R * 1.5); g.fill(); g.globalAlpha = a * 0.9;
  for (i = 0; i < 12; i++) { b = i * PI / 6 + f * 0.8; g.save(); g.translate(x, cy); g.rotate(b); g.fillStyle = i % 2 ? GW.red : GW.rim; pts(g, [[R * 1.04, -3.4], [R * (1.3 + 0.7 * sp), 0], [R * 1.04, 3.4]]); g.fill(); g.restore(); }
  g.fillStyle = GW.red; ell(g, x, cy, R, R); g.fill(); g.fillStyle = GW.rim; ell(g, x, cy, R * 0.9, R * 0.9); g.fill();
  g.save(); g.translate(x, cy + 2); g.scale(up, up); w = 34 + sp * 22; g.fillStyle = '#2a0c10'; g.globalAlpha = a;
  [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(s * w * 0.5, -24 - fl * 12, s * w, -8 - fl * 16); for (i = 1; i <= 5; i++) { b = 1 - i / 5.5; g.lineTo(s * w * (b + 0.1), 7 - i * 0.6 - fl * 13 * b); g.lineTo(s * w * b, -1 - fl * 9 * b); } g.lineTo(0, 3); g.closePath(); g.fill(); });
  pts(g, [[-1, -21], [4, -20], [13, -16], [5, -14], [6, 0], [2, 7], [-2, 7], [-6, 0], [-5, -13]]); g.fill(); [-1, 0, 1].forEach(function (d) { band(g, [[d * 2, 5], [d * 7, 13], [d * 7, 21]], function () { return 0.9; }); g.fill(); pts(g, [[d * 7 - 3.6, 23], [d * 7, 19.5], [d * 7 + 3.6, 23], [d * 7, 21.6]]); g.fill(); }); g.fillStyle = GW.pale; g.fillRect(3, -18, 2, 1.6); g.restore(); g.globalAlpha = 1;
} });
function gwang(sid, big) {
  var B = big ? [0.34, 0.5, 0.66, 0.82, 1.4] : [0.3, 0.48, 0.92];
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2.6] : [1, 1, 2], k: big ? 1.18 : 1.08, desc: big ? '말발굽으로 땅을 울릴 때마다 국경이 넓어진다. 둘레 2칸 적을 다섯 번 쳐 모두 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' : '말발굽으로 땅을 울려 둘레 2칸 적을 세 번 친다. 모두 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwanggaeto', own: 1,
    cast: function (c) {
      con(c); var s = c.v && c.v.u && c.v.u.face < 0 ? -1 : 1, n = B.length - 1; c.s0 = s; c.dim(B[n] + 0.4).castPose(GW.rim).sfx('shout');
      c.fx('gwang_land', { x: c.ux, y: c.uy, ts: B, r: 42, dur: B[n] + (big ? 1.5 : 1.1) });
      if (big) c.fx('gwang_sun', { x: c.ux, y: c.uy, dur: B[n] + 0.5, go: B[n] / (B[n] + 0.5) });
      else c.fx('gwang_rear', { x: c.ux, y: c.uy, s: s, k: 0.98, go: 0.38, d: B[1] + 0.06, dur: 0.6 });
      c.ring(c.ux, c.uy, 26, GW.rim, { inv: 1, dur: B[0] });
    },
    beat: function (c, i, last) {
      if (!c.calm) c.pose('hop', 0.16, last ? 9 : 5); c.fx('shock', { x: c.ux, y: c.uy + 0.3, r0: 4, r: last ? 62 : 26 + i * 8, w: last ? 5 : 3, c: last ? GW.rim : GW.red, dust: GW.rim, dur: last ? 0.5 : 0.28 });
      if (!last) { c.sfx('quakeHit').shake(0.12 + i * 0.03).burst(c.ux, c.uy + 0.3, ['#6a4a30', GW.rim], 6, { spd: 70, up: 40, grav: 150, life: 0.4, size: 2 }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(GW.pale, big ? 0.1 : 0.07).light(c.ux, c.uy, 44, GW.rim, 0.8, 0.5); if (big) c.wash(GW.rim, 0.09, 0.8);
      c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 40 : 28, n: 8, c: GW.rim, dur: 2.2 });
      c.hits(function (x, y) { var a = Math.atan2(y - c.uy, x - c.ux); c.spray(x, y, ['#6a4a30', GW.rim, GW.pale], big ? 7 : 5, a, 0.6, { spd: 130, up: 40, grav: 120, life: 0.5, size: 2.2 }); }, 6);
    } });
}

// ───────── 미나토 · 표식에서 표식으로 튀는 노란 섬광 ─────────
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

// ───────── 젠이츠 · 한 번 접힌 금빛 벼락. 소리는 칼을 넣은 뒤에 온다 ─────────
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

// ───────── 카카시 · 땅을 긁으며 달려온 번개, 짐승의 턱으로 문다 ─────────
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
  var el = f * p.dur, C = p.C, q = U.follow(V, p), up = out(el / 0.16), sh = X.ease(sg(el, p.go - 0.09, p.go)), a = f > 0.72 ? (1 - f) / 0.28 : 1, op = (0.62 - 0.6 * sh) * up, k = kn(V, el, 16), i, m = p.k * (0.6 + 0.4 * up);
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
      c.at(go - 0.3, function () { c.sfx('quakeHit').fx('kaka_jaw', { x: x, y: y, tid: id, lx: x, ly: y, s: s, C: C, k: big ? 1.4 : 0.95, up: big ? 30 : 0, go: 0.3, lean: c.lite, dur: big ? 0.66 : 0.56 }); });
      c.at(go, function () { var q = id != null && c.pos(id) || [x, y]; c.boom('thunder').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(C[0], big ? 0.1 : 0.07).light(q[0], q[1], 44, C[1], 0.85, 0.4); if (big) c.wash(C[2], 0.1, 0.8); c.fx('crack', { x: q[0], y: q[1] + 0.3, r: big ? 36 : 24, n: 8, c: C[1], dur: 2.2 }); if (big) [-3.4, -1.7, 1.7, 3.4].forEach(function (d, k) { c.at(0.05 + (k % 2) * 0.07, function () { c.fx('kaka_spout', { x: q[0] + d, y: q[1] + 0.2 + (k % 2) * 0.5, h: 74 - Math.abs(d) * 9, C: C, dur: 0.5 }); c.sfx('zap'); }); }); c.burst(q[0], q[1], [C[1], C[0], '#4a4238'], big ? 22 : 14, { spd: 110, up: 50, grav: 130, life: 0.6, size: 2 }); });
    } });
}

lubu('w_lubu', false); lubu('w_lubu_x', true); gwang('w_gwanggaeto', false); gwang('w_gwanggaeto_x', true); minato('w_minato', false); minato('w_minato_x', true);
zen('w_zenitsu', false); zen('w_zenitsu_x', true); kaka('w_kakashi', false); kaka('w_kakashi_x', true);
})();
