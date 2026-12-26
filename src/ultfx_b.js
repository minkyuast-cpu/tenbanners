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
    // 네 모서리에서 시작해 돌이 한 단씩 올라온다. 뒤쪽은 어둡게, 앞면에는 해의 빛을 받는다.
    for (var side = 0; side < 4; side++) {
      var sx = side === 1 || side === 2 ? -1 : 1, sy = side < 2 ? 1 : -1;
      for (j = 0; j < n; j++) {
        u = (j + 0.5) / n; px = sx * r * (1 - u); py = sy * r * 0.8 * u;
        var z = out((el - t - u * 0.07) / 0.17) * (k === p.ts.length - 1 ? 6 : 3.5);
        var dx = sx * r * 0.47 / n, dy = sy * r * 0.376 / n;
        g.fillStyle = sy > 0 ? GW.core : '#351825';
        pts(g, [[px + dx, py - dy], [px - dx, py + dy], [px - dx, py + dy - z], [px + dx, py - dy - z]]); g.fill();
        g.fillStyle = j % 2 ? GW.rim : '#ffde83';
        pts(g, [[px + dx, py - dy - z], [px - dx, py + dy - z], [px - dx, py + dy - z - 2], [px + dx, py - dy - z - 2]]); g.fill();
        if (j % 2 === 0 && z > 2) { g.fillStyle = GW.pale; g.fillRect(px - 1, py - z - 3, 2, 2); }
      }
    }
  }); g.restore(); g.globalAlpha = 1;
} });
X.kind('gwang_rear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 앞발을 치켜든 개마무사의 말 → 내리밟는다
  var el = f * p.dur, up = out(f * 3), a = f > 0.72 ? (1 - f) / 0.28 : min(1, f * 10), dn = X.ease(sg(el, p.go - 0.13, p.go)), i; g.save(); g.translate(x - p.s * 6, y + 7); g.scale(p.s * p.sz, p.sz); g.rotate(-up * 0.95 * (1 - dn) + dn * 0.06); g.translate(34, -14);
  horse(g, a, GW.core, GW.rim, V.calmN ? 0 : Math.floor(el * 12), GW.red, 5); g.fillStyle = GW.rim; for (i = 0; i < 7; i++) { g.fillRect(-19 + i * 5.4, -11 + (i % 2), 3.4, 4); g.fillRect(-17 + i * 5.4, -5 + (i % 2), 3.4, 4); }
  pts(g, [[27, -29], [36, -20], [31, -20], [25, -25]]); g.fill(); g.fillStyle = GW.pale; g.fillRect(27, -24.5, 3, 1.4); g.restore(); g.globalAlpha = 1;
} });
X.kind('gwang_sun', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 해에서 세발까마귀가 솟았다가 날개를 펴고 내려 덮친다
  var up = out(f * 2.2), a, fl = V.calmN ? 0.6 : 0.5 + 0.5 * sin(f * p.dur * 7), cy = y - 20 * up - 7, R = 21 * up, i, b, w, el = f * p.dur, G = p.go, lift = X.ease(sg(el, G - 0.46, G - 0.18)), dv = sg(el, G - 0.18, G), aft = sg(el, G, p.dur), sp = lift, k; dv *= dv; a = 1 - sg(el, G - 0.1, G + 0.12);
  g.globalAlpha = a * 0.22; g.fillStyle = GW.rim; ell(g, x, cy, R * 1.5, R * 1.5); g.fill(); g.globalAlpha = a * 0.9;
  for (i = 0; i < 12; i++) { b = i * PI / 6 + f * 0.8; g.save(); g.translate(x, cy); g.rotate(b); g.fillStyle = i % 2 ? GW.red : GW.rim; pts(g, [[R * 1.04, -3.4], [R * (1.3 + 0.7 * sp), 0], [R * 1.04, 3.4]]); g.fill(); g.restore(); }
  g.fillStyle = GW.red; ell(g, x, cy, R, R); g.fill(); g.fillStyle = GW.rim; ell(g, x, cy, R * 0.9, R * 0.9); g.fill();
  a = el < G ? 1 : 0.85 * (1 - aft); k = up * (1 + lift * 0.2 + dv * 0.35 + out(aft) * 0.55); if (el > G - 0.4) fl = lift * (1 - dv) * 1.25 + (1 - lift) * fl - dv * 0.35 - out(aft) * 0.45; w = 29 + lift * 6 + dv * 7;
  // 착지할 때는 양 날개가 풀려나고, 세 발의 자국이 땅에 남는다.
  if (aft > 0) {
    a = 0.82 * (1 - out(aft * 1.2));
    k *= 1 - 0.46 * out(aft);
  }
  if (dv > 0 && !aft) { g.globalAlpha = 0.5; g.fillStyle = GW.rim; pts(g, [[x - 26 * k, cy - 34], [x, y + 6], [x + 26 * k, cy - 34]]); g.fill(); }
  g.save(); g.translate(x, cy + 2 - lift * 7 + dv * (y - cy + 4)); g.scale(k, k);
  if (lift > 0) { g.save(); g.scale(1.07, 1.1); wing(GW.rim); g.restore(); } wing('#2a0c10');
  function wing(col) { g.fillStyle = col; g.globalAlpha = a;
  [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(s * w * 0.5, -24 - fl * 12, s * w, -8 - fl * 16); for (i = 1; i <= 5; i++) { b = 1 - i / 5.5; g.lineTo(s * w * (b + 0.1), 7 - i * 0.6 - fl * 13 * b); g.lineTo(s * w * b, -1 - fl * 9 * b); } g.lineTo(0, 3); g.closePath(); g.fill(); }); }
  pts(g, [[-1, -21], [4, -20], [13, -16], [5, -14], [6, 0], [2, 7], [-2, 7], [-6, 0], [-5, -13]]); g.fill(); [-1, 0, 1].forEach(function (d) { band(g, [[d * 2, 5], [d * 7, 13], [d * 7, 21]], function () { return 0.9; }); g.fill(); pts(g, [[d * 7 - 3.6, 23], [d * 7, 19.5], [d * 7 + 3.6, 23], [d * 7, 21.6]]); g.fill(); }); g.fillStyle = GW.pale; g.fillRect(3, -18, 2, 1.6); g.restore();
  if (aft > 0) {
    var ink = ['#230f1d', '#622631', '#d05521', '#ffcb53'];
    for (i = -1; i <= 1; i++) {
      var arc = i * 0.55 + PI / 2;
      U.frame(g, x + cos(arc) * 14, y + 4 + sin(arc) * 14, arc, function () { U.slit(g, 9 + 19 * out(aft), 2.4, GW.pale, GW.rim, GW.red, 1 - aft); });
    }
    if (!V.calmN && !V.lite) for (i = 0; i < 10; i++) {
      var q = out(aft), d = i % 2 ? -1 : 1, h = (14 + 26 * hs(i, 2)) * 4 * aft * (1 - aft);
      U.facet(g, 0, ink, x + d * (9 + q * (18 + 33 * hs(i, 7))), y + i - h, 9 - aft * 4, d * (0.65 - q * 1.6), i * 0.1 + d * aft, 1 - aft * aft);
    }
  }
  g.globalAlpha = 1;
} });
function gwang(sid, big) {
  var B = big ? [0.34, 0.5, 0.66, 0.82, 1.4] : [0.3, 0.48, 0.92];
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 2.6] : [1, 1, 2], k: big ? 1.18 : 1.08, desc: big ? '말발굽으로 땅을 울릴 때마다 국경이 넓어진다. 둘레 2칸 적을 다섯 번 쳐 모두 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' : '말발굽으로 땅을 울려 둘레 2칸 적을 세 번 친다. 모두 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwanggaeto', own: 1, motion: '성벽 위로 내리꽂는 삼족오',
    cast: function (c) {
      con(c); var s = c.v && c.v.u && c.v.u.face < 0 ? -1 : 1, n = B.length - 1; c.s0 = s; c.dim(B[n] + 0.4).castPose(GW.rim).sfx('shout');
      c.fx('gwang_land', { x: c.ux, y: c.uy, ts: B, r: 42, dur: B[n] + (big ? 1.5 : 1.1) });
      if (big) c.fx('gwang_sun', { x: c.ux, y: c.uy, dur: B[n] + 0.82, go: B[n] });
      else c.fx('gwang_rear', { x: c.ux, y: c.uy, s: s, sz: 1, go: 0.38, d: B[1] + 0.06, dur: 0.6 });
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

// ───────── 토르 · 돌며 나는 망치, 하늘에서 내리꽂는 굵은 기둥 ─────────
var TH = { iron: '#2b3448', edge: '#cfdcf0', rim: '#5a9cff', pale: '#e8f6ff', deep: '#16306e', cloud: '#1a2238' };
function hammer(g, s, a) {      // 네모난 머리와 짧은 자루, 손잡이 끈 (무늬는 넣지 않는다)
  g.save(); g.scale(s, s); g.globalAlpha = a; g.fillStyle = '#6a4a30'; g.fillRect(-1.8, 2, 3.6, 21); g.fillStyle = TH.edge; g.fillRect(-2.6, 21, 5.2, 3); pts(g, [[-13, -10], [13, -10], [16, -6], [16, 4], [13, 8], [-13, 8], [-16, 4], [-16, -6]]); g.fill(); g.fillStyle = TH.iron; pts(g, [[-12, -7], [12, -7], [13.5, -4], [13.5, 3], [12, 6], [-12, 6], [-13.5, 3], [-13.5, -4]]); g.fill(); g.fillStyle = '#7c8cab'; g.fillRect(-10, -6, 20, 3); g.restore();
}
X.kind('thor_ham', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가는 망치. 꼬리는 푸른 빛 고리
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, q = min(1, f / p.fly), h = sin(PI * q) * p.h, px = x + (tx - x) * q, py = y - 4 + (ty - y) * q - h, a = f > p.fly ? 1 - sg(f, p.fly, 1) : 1, i, u, P = [], r = V.calmN ? 0.6 : f * p.dur * 30 * p.sp;
  for (i = 0; i <= 6; i++) { u = max(0, q - 0.55 * i / 6); P.push([x + (tx - x) * u, y - 4 + (ty - y) * u - sin(PI * u) * p.h]); }
  if (q > 0.05) { g.globalAlpha = a * 0.4; g.fillStyle = TH.rim; band(g, P, function (w) { return 11 * p.s * (1 - w); }); g.fill(); g.globalAlpha = a; g.fillStyle = TH.pale; band(g, P, function (w) { return 4 * p.s * (1 - w); }); g.fill(); }
  g.save(); g.translate(px, py); g.rotate(r); g.globalAlpha = a * 0.3; g.fillStyle = TH.rim; ell(g, 0, 2, 22 * p.s, 22 * p.s); g.fill(); hammer(g, p.s, a); g.restore(); g.globalAlpha = 1;
} });
X.kind('thor_pill', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 땅으로 곧게 꽂히는 기둥과 아래로 갈라지는 가지
  var el = f * p.dur, dn = min(1, el / 0.05), a = f > 0.45 ? (1 - f) / 0.55 : 1, w = p.w * (f > 0.45 ? 0.35 + 0.65 * a : 1), k = kn(V, min(el, 0.24), 12), T = y - p.h, P = zig(x + (hs(2, p.sd) - 0.5) * p.w * 2, T, x, T + p.h * dn, 6, min(7, p.w * 0.75), p.sd, k), i, q, s;
  [[2.5, TH.rim, 0.24], [1.35, TH.rim, 1], [0.95, TH.pale, 1], [0.4, W, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (u) { return w * m[0] * (0.75 + 0.45 * u); }); g.fill(); });
  if (dn >= 1) { for (i = 1; i < (p.lean ? 3 : 6); i++) { q = P[i]; s = i % 2 ? 1 : -1; volt(g, zig(q[0], q[1], q[0] + s * p.w * (3 + hs(i + k, 4) * 2.6), q[1] + p.h * 0.24, 4, 4, p.sd + i, k), max(1, w * 0.26), W, TH.rim, a, 1); } g.globalAlpha = a * 0.55; g.fillStyle = TH.rim; ell(g, x, y + 3, p.w * 3.2 * out(f * 3), p.w * 1.2 * out(f * 3)); g.fill(); g.globalAlpha = a; g.fillStyle = W; ell(g, x, y + 3, w * 1.7, w * 0.6); g.fill(); }
  g.globalAlpha = 1;
} });
X.kind('thor_cloud', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위로 모여드는 먹구름
  var o = out(f * 3.5), a = (f > 0.75 ? (1 - f) * 4 : o) * 0.9, i, Y = y - 92, b; [[1.12, TH.rim, 4], [1, TH.cloud, 0]].forEach(function (m) { g.globalAlpha = a * (m[2] ? 0.45 : 1); g.fillStyle = m[1]; for (i = 0; i < 7; i++) { b = (i - 3) * 22; ell(g, x + b * o + (i - 3) * (1 - o) * 40, Y + (i % 2) * 7 + m[2] - Math.abs(i - 3) * -2, (24 - Math.abs(i - 3) * 2.4) * m[0], (14 - Math.abs(i - 3)) * m[0]); g.fill(); } }); g.globalAlpha = 1;
} });
function thor(sid, big) {
  function pill(c, x, y, w, h, dur) { c.fx('thor_pill', { x: x, y: y, w: w, h: h, lean: c.lite, dur: dur }); c.light(x, y, 44, TH.rim, 0.8, 0.3); }
  X.reg(sid, { tier: big ? 5 : 4, guest: 'thor', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1).castPose(TH.rim).sfx('whirl'); if (big) c.fx('thor_cloud', { x: c.cx, y: c.cy, dur: 1.75 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy, st = big ? 0.085 : 0.11, n = 0; c.Q = [[x, y]]; c.hop = st;
      c.fx('thor_ham', { x: c.o[0], y: c.o[1], x1: x, y1: y, s: big ? 1.05 : 0.85, h: 4, sp: 1, fly: 0.5, dur: 0.2 }); c.at(0.05, function () { c.boom('slam').shake(0.18).stop(0.05); c.burst(x, y, [TH.pale, TH.rim, W], 9, { spd: 110, up: 30, life: 0.35, size: 2 }); pill(c, x, y, big ? 4 : 3.4, 110, 0.32); });
      c.at(big ? 0.92 : 0.74, function () {      // 마지막 벼락
        var Q = c.Q, L = Q[Q.length - 1]; if (big) { L = [0, 0]; Q.forEach(function (q) { L[0] += q[0] / Q.length; L[1] += q[1] / Q.length; }); Q.slice(0, 5).forEach(function (q) { c.fx('thor_pill', { x: q[0], y: q[1], w: 3, h: 118, lean: 1, dur: 0.5 }); }); }
        pill(c, L[0], L[1], big ? 17 : 9, big ? 190 : 170, big ? 0.8 : 0.6); c.boom('thunderBig').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(TH.pale, big ? 0.1 : 0.08); if (big) c.wash(TH.rim, 0.1, 0.7);
        c.fx('crack', { x: L[0], y: L[1] + 0.3, r: big ? 44 : 28, n: big ? 11 : 8, c: TH.rim, dur: 2.4 }); c.burst(L[0], L[1], [TH.pale, TH.rim, '#4a4a58'], big ? 24 : 15, { spd: 130, up: 70, grav: 160, life: 0.6, size: 2.2 });
        c.at(0.2, function () { c.sfx('swoosh').fx('thor_ham', { x: L[0], y: L[1], x1: c.o[0], y1: c.o[1], s: big ? 1.15 : 0.9, h: 34, sp: -0.8, fly: 0.8, dur: 0.42 }); }); c.at(0.55, function () { c.sfx('guard').burst(c.o[0], c.o[1] - 0.5, [TH.pale, TH.rim], 6, { spd: 60, up: 20, life: 0.3, size: 1.8 }); });
      });
    },
    chain: function (c, a, b, n) { if (!c.Q) c.Q = []; c.Q.push(b); var st = c.hop || 0.1; c.at(0.1 + n * st, function () { c.fx('thor_ham', { x: a[0], y: a[1], x1: b[0], y1: b[1], s: big ? 1 : 0.85, h: 12, sp: 1.2, fly: 0.62, dur: st + 0.1 }); c.at(st * 0.8, function () { c.sfx('zap').burst(b[0], b[1], [TH.pale, TH.rim], 5, { spd: 90, up: 20, life: 0.3, size: 1.8 }); c.fx('thor_pill', { x: b[0], y: b[1], w: big ? 3.2 : 2.6, h: 92, lean: 1, dur: 0.3 }); }); }); } });
}

// ── 광선과 폭발 (베지터 · 손오반 · 토니가 저마다의 빛깔과 끝으로 쓴다) ──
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

// ───────── 베지터 · 손바닥의 큰 빛구슬 / 두 손을 벌렸다 모은 금빛 물결 ─────────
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

// ───────── 손오반 · 이마 위의 두 손, 꼬인 빛 두 줄기 / 등 뒤에 선 아버지 ─────────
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

// ───────── 슈퍼맨 · 하늘에 뜬 사람의 두 줄기 붉은 눈빛 / 솟구쳤다 내리꽂는 주먹 ─────────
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

// ───────── 토니 스타크 · 겨눔 육각형과 손바닥 광선 / 작은 유도탄 떼와 큰 빛줄기 ─────────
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

lubu('w_lubu', false); lubu('w_lubu_x', true); gwang('w_gwanggaeto', false); gwang('w_gwanggaeto_x', true); minato('w_minato', false); minato('w_minato_x', true);
zen('w_zenitsu', false); zen('w_zenitsu_x', true); kaka('w_kakashi', false); kaka('w_kakashi_x', true); thor('w_thor', false); thor('w_thor_x', true);
vege('w_vegeta', false); vege('w_vegeta_x', true); gohan('w_gohan', false); gohan('w_gohan_x', true); sup('w_superman', false); sup('w_superman_x', true); toni('w_toni', false); toni('w_toni_x', true);
})();
