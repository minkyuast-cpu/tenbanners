// 명품 필살기 (c): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 열 명: 이순신 · 헐크 · 아카이누 · 키자루 · 센고쿠 · 관우 · 성진우 · 뱌쿠야 · 카이도 · 흰 수염. 저마다 다른 물질(물, 땅, 용암, 빛, 금빛, 칼바람, 그림자, 꽃잎, 번개, 금 가는 하늘)이 산다.
//   엔진의 세기(겨눔 · 거리 · 상태 · 게이지)는 그대로 두고, 이미 박자가 있으면 그 박자에 그림을 맞춘다. 한 방을 나눌 때만 U.combo 로 박자를 만든다 (tools/skdmg.js 로 0.97~1.05배).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
// 함께 쓰는 붓: 울퉁불퉁한 덩이(blob) · 점 목록으로 채운 다각형(fp)
function blob(g, r, w, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.82 + 0.3 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr * w, sin(an) * rr); } g.closePath(); }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
// 세 겹으로 칠한다 (옅은 번짐 → 밝은 테 → 어두운 심지): path(m) 은 m 배 크기의 길을 만든다
function three(g, a, core, rim, path) { g.globalAlpha = a * 0.26; g.fillStyle = rim; path(1.18); g.fill(); g.globalAlpha = a; path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function al(g, v) { g.globalAlpha = v; }
function pl(g, P, m) { m = m || 1; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] * m, P[i][1] * m); g.closePath(); }
// 굵기가 변하는 띠: 점들 P 를 따라 w(i/n) 의 반폭으로
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function bz(a, b, c, t) { return (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c; }

// ───────── 이순신 · 학익진 / 열두 척의 바다 ─────────
//   큰 배 셋, 용머리 배의 포, 화면 높이의 물마루. 물
var YI = { h: '#3a2416', d: '#7a4a2a', s: '#efe4c8', sea: '#2f7fd0', f: '#e8f6ff', k: '#123a6a', r: '#ffb040' };
var HULL = [[-14, -2], [-12, 5], [0, 7], [12, 6], [18, -2], [10, -1]], ROOF = [[-11, -2], [-6, -9], [4, -10], [10, -6], [12, -2]], DHEAD = [[12, -4], [16, -10], [22, -11], [26, -8], [22, -6], [18, -3]];
function ship(g, s, tt) {
  g.save(); g.scale(s, s); three(g, 1, YI.h, YI.d, function (m) { pl(g, HULL, m); });
  if (tt) { three(g, 1, '#24402c', '#5a8a5a', function (m) { pl(g, ROOF, m); }); three(g, 1, '#5a1a0a', YI.r, function (m) { pl(g, DHEAD, m); }); g.fillStyle = '#c9d2e4'; for (var i = -2; i <= 2; i++) g.fillRect(i * 3.6 - 0.5, -9 + Math.abs(i), 1, 2.4); }
  else { g.fillStyle = YI.d; g.fillRect(-1.2, -26, 2.4, 25); three(g, 1, '#c8b890', YI.s, function (m) { pl(g, [[0, -25], [10, -20], [12, -8], [0, -5]], m); }); }
  g.restore();
}
var FLEET = [[-24, -17, 0.85], [-24, 17, 0.85], [-4, 0, 1]];
X.kind('yisunsin_fleet', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f * 4), a = X.env(f, 0.04, 0.14), sc = p.big ? 1.12 : 1;
  frame(g, x, y, p.a, function () {
    if (cos(p.a) < -0.01) g.scale(1, -1);
    FLEET.forEach(function (o, i) {
      var bx = o[0] * sc, by = o[1] * sc + (1 - up) * 10 + (V.calmN ? 0 : sin(time * 5 + i) * 1.2);
      al(g, a * 0.55); g.fillStyle = YI.sea; g.beginPath(); g.ellipse(bx, by + 8, 30, 5, 0, 0, PI * 2); g.fill();
      al(g, a * up); frame(g, bx, by, 0, function () { ship(g, o[2] * sc, i === 2); });
    });
    var q = u01((f - p.fire) / 0.12); if (q > 0 && q < 1) { al(g, a * (1 - q)); fp(g, [22 * sc, -8, 32 * sc + q * 10, -14, 34 * sc + q * 12, -6, 32 * sc + q * 10, 0], YI.r); }
  });
  al(g, 1);
} });
// 포탄 자리에 물이 솟은 뒤 양쪽으로 꺾여 떨어진다. 가운데는 비워 표적이 보인다.
var seaGlass = ['#0468a1', '#10afcb', '#75e8fa', '#edffff'];
function plume(g, x, y, t, h, seed, lean) {
  if (t <= 0 || t >= 1) return;
  var a = 1 - t * t, top = h * 4 * t * (1 - t), w = 3 + 9 * t;
  g.save(); g.translate(x, y);
  al(g, a * 0.65); g.fillStyle = YI.f; g.beginPath(); g.ellipse(0, 0, 4 + 10 * t, 1 + t * 2.5, 0, 0, PI * 2); g.fill();
  for (var s = -1; s <= 1; s += 2) {
    var z = top * (0.52 + hs(seed, s + 3) * 0.48);
    g.save(); g.scale(s, 1);
    al(g, a * 0.87); g.fillStyle = seaGlass[1]; g.beginPath(); g.moveTo(-2, 0);
    g.quadraticCurveTo(0, -z, w + 2, -z); g.quadraticCurveTo(w * 0.4, -z * 0.55, w * 1.3, 0); g.fill();
    al(g, a); g.fillStyle = YI.f; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(w * 0.2, -z, w + 2, -z);
    g.quadraticCurveTo(w * 0.4, -z * 0.7, 2, -z * 0.12); g.fill(); g.restore();
    if (!lean) U.facet(g, 2, seaGlass, s * (w + 6 * t), -z * 1.12, 2.8, Math.atan2(1 - 2 * t, -s * 0.45), t + seed, a);
  }
  g.restore();
}
X.kind('yisunsin_volley', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.big ? 6 : 4, lean = V.lite || V.calmN;
  frame(g, x, y, p.a, function () {
    if (cos(p.a) < -0.01) g.scale(1, -1);
    for (var i = 0; i < n; i++) {
      var sx = 24, sy = -8, tx = p.len * (0.28 + 0.72 * i / (n - 1)), ty = (hs(i, p.sd) - 0.5) * 10;
      var q = u01((f - i * 0.018) / 0.24), bx = sx + (tx - sx) * q, by = bz(sy, -38, ty, q);
      if (q > 0 && q < 1) {
        var prev = max(0, q - 0.3);
        g.beginPath(); g.moveTo(sx + (tx - sx) * prev, bz(sy, -38, ty, prev));
        g.quadraticCurveTo(bx - (q - prev) * (tx - sx) / 2, by - (q - prev) * (q * (ty + 38) - (1 - q) * 30), bx, by);
        g.lineWidth = 1.4; g.strokeStyle = '#ffce7a'; al(g, 0.8); g.stroke();
        al(g, 1); g.fillStyle = '#24172a'; g.beginPath(); g.arc(bx, by, 3.1, 0, PI * 2); g.fill();
        g.fillStyle = YI.r; g.fillRect(bx - 1.5, by - 2, 2.5, 1.5);
      } else plume(g, tx, ty, (f - 0.24 - i * 0.018) / 0.56, 18 + 9 * hs(i, 9), i, lean);
    }
  });
  al(g, 1);
} });
// 파도 머리가 말린 뒤 부서진다. 먼 쪽 남빛, 앞쪽 비취색, 맨 위 흰 거품.
X.kind('yisunsin_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var lean = V.lite || V.calmN, q = u01(f / 0.57), crash = out((f - 0.34) / 0.46);
  var hx = 10 + (p.len - 4) * (1 - (1 - q) * (1 - q)), H = (p.big ? 47 : 34) * (0.45 + 0.55 * out(f / 0.22));
  var a = 1 - u01((f - 0.52) / 0.46), k = V.calmN ? 0 : f * 13;
  frame(g, x, y + 6, p.a, function () {
    if (cos(p.a) < -0.01) g.scale(1, -1);
    var i, s, z, b, u, lip = 9 + 11 * crash;
    // 지나간 물길에는 짧은 포말만 남긴다.
    for (i = 0; i < (lean ? 5 : 16); i++) {
      u = hs(i, 7); s = 10 + u * (hx - 12); z = (hs(i, 9) - 0.5) * 14;
      al(g, a * (0.3 + u * 0.6)); g.fillStyle = i % 3 ? seaGlass[1] : YI.f;
      g.fillRect(s, z + sin(k + i), 5 + u * 10, i % 3 ? 2.2 : 1);
    }
    g.save(); g.translate(hx, 0);
    function crest(dx, h, col, opacity) {
      al(g, a * opacity); g.fillStyle = col; g.beginPath(); g.moveTo(dx - 67, 1);
      g.bezierCurveTo(dx - 26, 1, dx - 36, -h * 0.94, dx - 4, -h);
      g.bezierCurveTo(dx + 9, -h * 1.03, dx + lip + 3, -h * 0.81, dx + lip, -h * 0.49);
      g.bezierCurveTo(dx + lip - 7, -h * 0.87, dx - 15, -h * 0.21, dx + 21, 2); g.fill();
    }
    var h = H * (1 - crash * 0.93);
    crest(0, h, '#052c65', 0.92); crest(-4, h * 0.94, '#065da0', 0.92);
    crest(-8, h * 0.83, '#048cbb', 0.87); crest(-13, h * 0.69, '#23ccd4', 0.8);
    for (i = 0; i < (lean ? 3 : 7); i++) {
      u = i / 7; al(g, a * (0.8 - u * 0.4)); g.beginPath(); g.moveTo(-60 + u * 51, 2);
      g.quadraticCurveTo(-26 + u * 14, -h * 0.34, -10 + u * 12, -h * (0.89 - u * 0.27));
      g.lineWidth = i % 2 ? 0.9 : 1.55; g.strokeStyle = i % 3 ? '#75f8ef' : '#fffef4'; g.stroke();
    }
    if (p.turtle) frame(g, -19 + 19 * crash, -h * 0.72 - 7, -0.35 + crash * 0.58, function () {
      al(g, a); ship(g, 0.91, 1);
    });
    // 파도 머리를 따라 서로 다른 속도로 흐르는 잔물결과 튀는 방울.
    for (i = 0; i < (lean ? 10 : 22); i++) {
      u = i / (lean ? 9 : 21); b = -2.95 + 3.04 * u;
      s = -4 + (lip + 4) * cos(b); z = -h * (0.58 - 0.42 * sin(b)) + 1.4 * sin(k + i);
      al(g, a); g.fillStyle = i % 3 === 0 ? '#9aeeff' : '#f4ffff';
      g.beginPath(); g.arc(s, z, (lean ? 4 : 2.1) + 1.5 * hs(i, 2), 0, PI * 2); g.fill();
      if (!lean && i % 2) U.facet(g, 2, seaGlass, s + cos(b) * 8, z + sin(b) * (6 + 3 * sin(k + i)), 2.6, b + PI, f + i / 8, a);
    }
    if (f > 0.35) for (i = 0; i < (lean ? 2 : 5); i++)
      plume(g, 22 - i * 12, 3, (f - 0.35 - i * 0.035) / 0.51, (p.big ? 29 : 21) - i * 3, i, lean);
    g.restore();
  });
  al(g, 1);
} });
function yisunsin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return;
  var B = S.beats, len = (S.len || 6) * 16, T = last(B) + 1.1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yisunsin', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(T - 0.4).castPose(YI.sea).pose('rise', 0.3, big ? 5 : 3).sfx('water').light(c.ux, c.uy, 36, YI.sea, 0.5, 0.6); c.fx('yisunsin_fleet', { x: c.ux, y: c.uy, a: c.ang, big: big, fire: B[0] / T, dur: T }); },
    beat: function (c, i, L) {
      var o = c.o, cl = L ? [YI.f, YI.sea, W] : [YI.sea, YI.f, '#d8d2c4'];
      c.fx(L ? 'yisunsin_wave' : 'yisunsin_volley', { x: o[0], y: o[1], a: o[2], big: big, len: len, turtle: big, dur: L ? (big ? 1.2 : 1) : 0.9 });
      c.boom(L ? 'water' : 'boom').shake(L ? (big ? 0.4 : 0.26) : (big ? 0.22 : 0.14));
      if (L) { c.stop(big ? 0.06 : 0.03).light(c.cx, c.cy, 48, YI.f, 0.7, 0.4); if (big) c.wash(YI.k, 0.1, 0.8); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, cl, c.lite ? 3 : L ? 8 : 5, { spd: L ? 70 : 40, up: L ? 80 : 50, life: 0.6, grav: 150 }); }, 8);
    } });
}
yisunsin('w_yisunsin', false); yisunsin('w_yisunsin_x', true);

// ───────── 헐크 · 헐크 스매시 / 화난 채로 박사 ─────────
//   맞잡은 두 주먹, 꺼지는 땅과 솟는 바위판. 땅
var HU = { s: '#5fb84a', d: '#0e2a0c', k: '#1d4a18', l: '#c8ff9a', r: '#8a7a64', R: '#3a3028', u: '#d8c8a8' };
X.kind('hunk_body', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥근 어깨 두 덩이 · 짧은 목과 찌푸린 머리 · 가운데로 모여 맞잡은 주먹 (p.hit 에 땅에 닿는다)
  var h0 = p.hit, k = u01(f / h0), sw = k * k, a = f < h0 + 0.08 ? min(1, f / 0.1) : u01(1 - (f - h0 - 0.08) / 0.25), S = p.big ? 0.9 : 0.8, fy = -72 + 68 * sw, sh = -48 + 10 * sw, hy = sh - 13, i;
  if (a <= 0) return;
  // 조각마다 길을 만든다: 넓은 테를 먼저 다 그리고 속을 나중에 채워 하나로 이어진 몸이 된다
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

// ───────── 아카이누 · 대분화 / 유성 화산 ─────────
//   끓는 용암 주먹, 녹아 흐르는 땅. 용암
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

// ───────── 키자루 · 야사카니노 마가타마 / 아마노 무라쿠모 ─────────
//   적들 사이를 꺾여 가는 빛, 화면을 가르는 빛줄. 빛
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

// ───────── 센고쿠 · 대불의 몸 / 불광의 손바닥 ─────────
//   빛의 거인(머리 빛과 어깨만), 큰 금빛 손바닥. 금빛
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

// ───────── 관우 · 청룡 언월도 / 오관을 지나며 ─────────
//   넓게 휜 언월도의 반달 칼자국, 그리고 비취빛 물결 결로 꿰뚫고 가는 청룡 (뿔 · 벌린 턱 · 수염 · 갈기 · 등줄)
var GY = { k: '#0f5a3c', j: '#5ff0b8', m: '#2fae7e', p: '#e8fff6', g: '#ffd24a', w: '#6a3a1a', r: '#d8323a' };
var GHEAD = [[-2, -10], [8, -13], [16, -12], [24, -9], [34, -8], [42, -4], [40, 0], [18, 2], [36, 8], [38, 12], [24, 14], [10, 12], [-2, 10]];
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }
function glaive(g, R, a) {      // 언월도: 자루 끝에 넓게 휜 날 (원점이 손잡이, 앞이 +x)
  al(g, a); g.fillStyle = GY.w; g.fillRect(-6, -1.8, R, 3.6); g.fillStyle = GY.g; g.fillRect(R - 10, -3.5, 4, 7); tri(g, [R - 9, 1, R - 18, 10, R - 13, 11, R - 2, 5, R - 10, 13, R + 4, 8], GY.r);
  three(g, a, GY.k, GY.j, function (m) { g.beginPath(); g.moveTo(R - 4, 4 * m); g.lineTo(R - 4, -5 * m); g.quadraticCurveTo(R + 12 * m, -22 * m, R + 38 * m, -16 * m); g.quadraticCurveTo(R + 30 * m, 6 * m, R + 4, 9 * m); g.closePath(); });
  al(g, a); g.strokeStyle = GY.p; g.lineWidth = 1.4; g.beginPath(); g.moveTo(R + 2, -6); g.quadraticCurveTo(R + 14, -19, R + 34, -15); g.stroke();
}
X.kind('guanyu_sweep', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a0 = p.a - p.s * 1.7, an = a0 + p.s * 3.4 * out(f / 0.3), a = f < 0.45 ? 1 : (1 - f) / 0.55, R = p.r, P = [], i, j, b;
  for (i = 0; i < 30; i++) { j = i < 15 ? i : 29 - i; b = an - (an - a0) * j / 14; j = i < 15 ? R + 22 : R - 2 + j * 0.9; P.push([cos(b) * j, sin(b) * j * 0.8]); }
  g.save(); g.translate(x, y - 6);
  three(g, a * 0.75, GY.k, GY.j, function (m) { pl(g, P, m); });
  if (f < 0.6) { g.scale(1, 0.8); g.rotate(an); glaive(g, R, 1); }
  g.restore(); al(g, 1);
} });
X.kind('guanyu_dragon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var hx = (p.len * 0.8 + 6) * out(f / 0.45), a = f < 0.65 ? 1 : (1 - f) / 0.35, A = p.big ? 16 : 12, ph = V.calmN ? 0 : time * 9, N = p.lean ? 12 : 18, W0 = p.big ? 18 : 15, i, t, q, P = [], T = [], C = [];
  for (i = 0; i <= N; i++) { t = i / N; P.push([hx * t, sin(t * 6.5 - ph) * A * sin(PI * (0.15 + 0.7 * t))]); }
  P = P.map(function (v, i) { var b = P[min(N, i + 1)], c = P[max(0, i - 1)], d = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1; return [v[0], v[1], (b[1] - c[1]) / d, (c[0] - b[0]) / d, W0 * (0.12 + 0.88 * Math.pow(min(1, i / N / 0.75), 0.8)), (b[0] - c[0]) / d]; });
  function rib(u, v, z) { var L = [], R = []; P.forEach(function (o, i) { var s = z ? sin(i * 0.9 - ph) * z : 0; L.push([o[0] + o[2] * o[4] * (u + s), o[1] + o[3] * o[4] * (u + s)]); R.unshift([o[0] + o[2] * o[4] * (v + s), o[1] + o[3] * o[4] * (v + s)]); }); pl(g, L.concat(R)); g.fill(); }
  frame(g, x, y - 8, p.a, function () {
    if (cos(p.a) < 0) g.scale(1, -1);
    al(g, a * 0.3); g.fillStyle = GY.j; rib(1.4, -1.4); al(g, a);
    for (i = 2; i < N - 1; i++) { var o = P[i], e = P[i - 1], w = o[4]; T.push(o[0] + o[2] * w, o[1] + o[3] * w, e[0] + e[2] * (w + 6) - o[5] * 5, e[1] + e[3] * (w + 6), e[0] + e[2] * w * 0.9, e[1] + e[3] * w * 0.9); C.push(o[0] + o[2] * w * 0.5 - o[5] * 4, o[1] + o[3] * w * 0.5, o[0], o[1], o[0] - o[2] * w * 0.5 - o[5] * 4, o[1] - o[3] * w * 0.5); }
    tri(g, T, GY.m);
    g.fillStyle = GY.p; rib(1.1, -1.08); g.fillStyle = GY.k; rib(0.92, -0.94); g.fillStyle = GY.m; rib(-0.45, -0.85); g.fillStyle = GY.j; rib(0.72, 0.1, 0.18); g.fillStyle = GY.k; rib(0.42, 0.26, 0.2); g.fillStyle = GY.p; rib(0.84, 0.7);
    if (!p.lean) { g.strokeStyle = GY.k; g.lineWidth = 1.2; g.beginPath(); for (i = 4; i < C.length; i += 6) { g.moveTo(C[i - 4], C[i - 3]); g.lineTo(C[i - 2], C[i - 1]); g.lineTo(C[i], C[i + 1]); } g.stroke(); }
    var e = P[N], s = e[4] / 12; q = V.calmN ? 0 : sin(time * 7) * 3;
    g.translate(e[0], e[1]); g.rotate(Math.atan2(e[2], e[5])); g.scale(s * 0.85, s);
    tri(g, [0, -9, -16, -16 + q, 2, -4, 0, -3, -20, -6 - q, 2, 2, -2, 4, -15, 7 + q, 2, 8], GY.j); tri(g, [0, -6, -11, -11 - q, 2, 0, 0, 2, -11, 2 + q, 2, 6], GY.p);
    three(g, a, GY.k, GY.j, function (m) { g.save(); g.translate(18, 0); g.scale(m, m); g.translate(-18, 0); pl(g, GHEAD); g.restore(); });
    al(g, a * 0.8); fp(g, [6, -11, 24, -8, 41, -3, 24, -5, 8, -7], GY.j); fp(g, [10, 10, 34, 9.5, 22, 12.5], GY.m); al(g, a);
    tri(g, [26, 1, 28, 4, 30, 1, 33, 0.6, 35, 3.6, 37, 0.4, 27, 6, 29.5, 3, 32, 7], GY.p); tri(g, [14, -7, 21, -9, 20, -6], GY.g); tri(g, [9, -12, 1, -18, 17, -11], GY.j);
    g.strokeStyle = GY.p; g.lineWidth = 2; g.beginPath(); g.moveTo(10, -12); g.quadraticCurveTo(2, -22, -12, -24); g.moveTo(15, -12); g.quadraticCurveTo(9, -25, -4, -28); g.moveTo(4, -19); g.lineTo(7, -25);
    g.moveTo(41, -2); g.quadraticCurveTo(26, 16, -10, 20 + q); g.moveTo(37, 1); g.quadraticCurveTo(22, 24, -2, 30 - q); g.lineWidth = 1.4; g.stroke();
  });
  al(g, 1);
} });
function guanyu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.38, 0.6, 0.98], w: [0.26, 0.26, 0.48], k: U.km.guanyux, desc: '큰 칼을 두 번 휘두르고 칼바람 용을 보내 직선 5칸에 모두 350% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎고 표식(+25%).' }
    : { beats: [0.4, 0.78], w: [0.45, 0.55], k: U.km.guanyu, desc: '큰 칼을 휘두르고 칼바람 용을 보내 직선 4칸에 모두 270% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎는다.' });
  var B = S.beats || [0.3], len = (S.len || 4) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'guanyu', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang, c.dx < -0.01 ? -1 : 1]; c.dim(last(B) + 0.6).castPose(GY.j).sfx('swoosh').light(c.ux, c.uy, 28, GY.j, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, big ? 6 : 4); },
    beat: function (c, i, L) {
      var o = c.o;
      if (!L) { c.fx('guanyu_sweep', { x: o[0], y: o[1], a: o[2], s: i % 2 ? -o[3] : o[3], r: big ? 44 : 38, dur: 0.5 }); c.sfx('slash').shake(0.16); if (!c.calm) c.lunge(c.dx, c.dy); }
      else { c.fx('guanyu_dragon', { x: o[0], y: o[1], a: o[2], len: len, big: big, lean: c.lite, dur: big ? 1.15 : 0.95 }); c.boom('charge').shake(big ? 0.42 : 0.26).stop(big ? 0.06 : 0.03).light(c.cx, c.cy, 48, GY.j, 0.7, 0.4); if (big) c.wash(GY.k, 0.1, 0.8); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [GY.j, GY.p, GY.k], c.lite ? 3 : L ? 8 : 4, { spd: 80, up: 20, life: 0.45 }); }, 8);
    } });
}
U.km.guanyu = 1.06; U.km.guanyux = 1.1;
guanyu('w_guanyu', false); guanyu('w_guanyu_x', true);

// ───────── 성진우 · 일어나라 / 임금의 땅 ─────────
//   엇갈린 단검. 옮겨 간 자리에 옅은 그림자 웅덩이가 번지고, 투구 쓴 기사들이 차례로 일어나 한꺼번에 내달려 벤다
var JW = { k: '#0c0814', d: '#3a2468', v: '#9a6aff', e: '#efe4ff' };
var SOLD = [[10, -20], [13, -38], [23, -43], [19, -50], [7, -51], [5, -55], [8, -58], [9, -65], [4, -71], [-3, -77], [-9, -70], [-8, -58], [-5, -55], [-7, -51], [-19, -50], [-23, -43], [-14, -38], [-11, -20], [-15, -12], [14, -12]];
X.kind('jinwoo_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var k = out(f / 0.25), a = f < 0.4 ? 1 : (1 - f) / 0.6, L = p.big ? 46 : 38, i;
  for (i = 0; i < 2; i++) frame(g, x, y - 8, p.a + (i ? 1 : -1) * (0.75 + 0.45 * k), function () { three(g, a, JW.k, JW.v, function (m) { U.lens(g, -L * k * m, L * k * m, 4.5 * m); }); });
  al(g, 1);
} });
// 그림자 기사 한 명: 발밑은 안개, 어깨에서 칼 든 팔이 sa 각도로 돈다 (앞이 +x)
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

// ───────── 쿠치키 뱌쿠야 · 흩어져라, 천본앵 / 천본앵 경엄 ─────────
//   꽃잎 칼날의 소용돌이, 꽃잎 칼 기둥. 꽃잎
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

// ───────── 카이도 · 뇌명팔괘 / 승룡 화염팔괘 ─────────
//   검푸른 가시 쇠몽둥이와 궤적을 채우는 검은 번개. 마지막은 불의 용머리가 몽둥이를 감고 떨어진다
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

// ───────── 흰 수염 · 바다를 흔드는 주먹 / 등에는 상처가 없다 ─────────
//   공기 방울 속 주먹, 유리처럼 금 가는 하늘
var HC = { w: '#ffffff', p: '#e8f4ff', b: '#8ac8ff', d: '#2a3a5a' };
var HFIST = [[-8, -9], [0, -11], [6, -11], [10, -9], [13, -8], [15, -5], [15, -1], [15, 3], [13, 7], [8, 9], [2, 9], [-2, 6], [-8, 8], [-20, 6], [-20, -6]];
X.kind('hector_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내지르는 주먹과 그 둘레의 떨리는 공기 방울
  var r = 6 + 9 * out(f / 0.8), j = V.calmN ? 0 : sin(time * 60) * 1.2, a = f < 0.85 ? min(1, f / 0.15) : (1 - f) / 0.15, pu = u01((f - 0.75) / 0.2), S = p.big ? 0.8 : 0.7;
  frame(g, x + p.s * (10 + pu * 10) + j, y - 10, p.s < 0 ? PI : 0, function () {
    g.globalAlpha = a * 0.22; g.fillStyle = HC.p; g.beginPath(); g.arc(4, 0, r * 1.25, 0, PI * 2); g.fill();
    g.globalAlpha = a; g.strokeStyle = HC.w; g.lineWidth = 2.2; g.beginPath(); g.arc(4, 0, r, 0, PI * 2); g.stroke(); g.strokeStyle = HC.b; g.lineWidth = 1.2; g.beginPath(); g.arc(4, 0, r * 0.7, 0, PI * 2); g.stroke();
    g.scale(S, S); three(g, a, '#e8c8a0', '#6a4a3a', function (m) { pl(g, HFIST, m); }); g.fillStyle = '#6a4a3a'; for (var i = 0; i < 3; i++) g.fillRect(9, -5 + i * 4.4, 5, 1.2); g.fillRect(-1, 1, 7, 1.4);
  });
  g.globalAlpha = 1;
} });
X.kind('hector_crack', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에 번지는 금: 길이가 다른 갈래와 그 사이의 짧은 금
  var R = p.r * out(f / 0.15), a = f < 0.45 ? 1 : (1 - f) / 0.55, n = 11, i, j, q, an, r, P = [];
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(i, p.sd) * 0.45; r = R * (0.45 + 0.55 * hs(i + 20, p.sd)); var pts = [[0, 0]]; for (j = 1; j <= 4; j++) pts.push([cos(an + (hs(i * 4 + j, p.sd) - 0.5) * 0.5) * r * j / 4, sin(an + (hs(i * 4 + j, p.sd) - 0.5) * 0.5) * r * j / 4 * 0.8]); P.push(pts); }
  frame(g, x, y, 0, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = HC.p; g.beginPath(); g.arc(0, 0, R * 0.35, 0, PI * 2); g.fill();
    for (q = 0; q < 2; q++) {
      g.globalAlpha = a; g.strokeStyle = q ? HC.w : HC.d; g.lineWidth = q ? 1.6 : 4.4; g.beginPath();
      P.forEach(function (pts, i) { g.moveTo(0, 0); for (j = 1; j < pts.length; j++) g.lineTo(pts[j][0], pts[j][1]); var k = 1 + Math.floor(hs(i + 40, p.sd) * 2), b = P[(i + 1) % n]; if (hs(i + 60, p.sd) > 0.35) { g.moveTo(pts[k][0], pts[k][1]); g.lineTo((pts[k][0] + b[k + 1][0]) / 2, (pts[k][1] + b[k + 1][1]) / 2); } });
      g.stroke();
    }
    var sh = u01((f - 0.1) / 0.6); if (sh > 0 && sh < 1) for (i = 0; i < (p.lean ? 4 : 8); i++) { an = hs(i, p.sd + 7) * PI * 2; g.globalAlpha = a * (1 - sh); fp(g, [cos(an) * R * (0.3 + sh), sin(an) * R * (0.3 + sh) * 0.8 + sh * sh * 30, cos(an) * R * (0.3 + sh) + 4, sin(an) * R * (0.3 + sh) * 0.8 + sh * sh * 30 + 2, cos(an) * R * (0.3 + sh) + 1, sin(an) * R * (0.3 + sh) * 0.8 + sh * sh * 30 + 5], i % 2 ? HC.w : HC.b); }
  });
  g.globalAlpha = 1;
} });
function hector(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, { beats: [big ? 0.42 : 0.36], w: [1], k: 1 });      // 한 방 그대로, 주먹을 모을 틈만 둔다
  X.reg(sid, { tier: big ? 5 : 4, guest: 'hector', own: 1,
    cast: function (c) {
      con(c); var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s];
      c.dim(1.4).castPose(HC.b).sfx('quakeHit').light(c.ux, c.uy, 30, HC.b, 0.5, 0.4); if (!c.calm) c.pose('back', 0.3, big ? 6 : 4);
      c.fx('hector_orb', { x: c.ux, y: c.uy, s: s, big: big, dur: big ? 0.5 : 0.44 });
      if (big) c.at(0.1, function () { c.fx('hector_orb', { x: c.ux, y: c.uy, s: -s, big: 1, dur: 0.38 }); });
    },
    beat: function (c) {
      var o = c.o, px = o[0] + o[2] * 1.6;
      if (!c.calm) c.lunge(o[2], 0);
      c.fx('hector_crack', { x: px, y: o[1] - 0.6, r: big ? 92 : 76, lean: c.lite, dur: big ? 1 : 0.85 });
      if (big) c.at(0.18, function () { c.fx('hector_crack', { x: o[0] - o[2] * 1.6, y: o[1] - 0.4, r: 64, lean: c.lite, dur: 0.8 }); c.sfx('quakeHit').shake(0.3); });
      c.boom('quakeHit').shake(big ? 0.55 : 0.38).stop(big ? 0.08 : 0.05).light(px, o[1], 50, HC.w, 0.8, 0.35);
      c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 36 : 28, n: 9, c: HC.d, dur: 2.2 }); c.ring(o[0], o[1], big ? 46 : 36, HC.b, { dur: 0.6 });
      if (big) c.wash(HC.d, 0.08, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [HC.w, HC.b, HC.d], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.5 }); }, 8);
    } });
}
hector('w_hector', false); hector('w_hector_x', true);
})();
