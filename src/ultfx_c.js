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
function bz(a, b, c, t) { return (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c; }

// ───────── 이순신 · 학익진 / 열두 척의 바다 ─────────
//   배들의 포탄이 한 줄로 모이고 물결이 길을 쓴다. 각성: 거북 배
var YI = { hull: '#3a2416', deck: '#7a4a2a', sail: '#e8dcc0', sea: '#2f7fd0', foam: '#e8f6ff', deep: '#123a6a', fire: '#ffb040' };
function ship(g, s, tt) {
  g.save(); g.scale(s, s); g.fillStyle = YI.hull; g.beginPath(); g.moveTo(-9, -1); g.quadraticCurveTo(-8, 4, 0, 4); g.quadraticCurveTo(8, 4, 11, -3); g.lineTo(6, -1); g.fill();
  g.fillStyle = tt ? '#2a3a2a' : YI.deck; g.beginPath();
  if (tt) { g.moveTo(-7, -1); g.quadraticCurveTo(0, -7, 7, -1); g.fill(); g.fillStyle = YI.fire; g.fillRect(10, -4, 2, 1.6); }
  else { g.moveTo(-1, -1.4); g.lineTo(-1, -11); g.quadraticCurveTo(4, -7, 5, -2); g.fill(); g.fillStyle = YI.sail; g.beginPath(); g.moveTo(-0.4, -10); g.quadraticCurveTo(3, -7, 4, -2.4); g.lineTo(-0.4, -2.4); g.fill(); }
  g.restore();
}
function wing(n) { for (var P = [], i = 0, j, r; i < n; i++) { j = i < 6 ? 0 : 1; r = PI + ((i % 6) / 5 - 0.5) * 1.9; P.push([30 + j * 4 + cos(r) * (30 + j * 13), sin(r) * (26 + j * 10)]); } return P; }
X.kind('yisunsin_fleet', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = wing(p.n), up = out(f * 4), a = X.env(f, 0.04, 0.16), i, q;
  frame(g, x, y, p.a, function () {
    P.forEach(function (o, i) {
      g.globalAlpha = a * 0.5; g.fillStyle = YI.sea; g.fillRect(o[0] - 10, o[1] + 3, 20, 1.6);
      g.globalAlpha = a * up; frame(g, o[0], o[1] + (1 - up) * 8 + (V.calmN ? 0 : sin(time * 5 + i) * 0.8), 0, function () { ship(g, 0.78); });
      q = u01((f - p.fire - i * 0.012) / 0.08); if (q > 0 && q < 1) { g.globalAlpha = a * (1 - q); g.fillStyle = YI.fire; g.beginPath(); g.arc(o[0] + 9, o[1] - 2, 2 + q * 4, 0, PI * 2); g.fill(); }
    });
  });
  g.globalAlpha = 1;
} });
X.kind('yisunsin_volley', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = wing(p.n), a = X.env(f, 0.02, 0.3);
  frame(g, x, y, p.a, function () {
    P.forEach(function (o, i) {
      var sx = o[0] + 9, sy = o[1] - 2, tx = p.len * (0.3 + 0.7 * ((i * 7) % P.length) / max(1, P.length - 1)), ty = (hs(i, p.sd) - 0.5) * 8, mx = (sx + tx) / 2, my = (sy + ty) / 2 - 16, q = u01(f / 0.32 - i * 0.03), k, h;
      if (q > 0 && q < 1) {
        var bx = bz(sx, mx, tx, q), by = bz(sy, my, ty, q);
        g.globalAlpha = a * 0.45; g.strokeStyle = '#d8d2c4'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(bx, by); g.stroke();
        g.globalAlpha = a; g.fillStyle = '#1a1a22'; g.beginPath(); g.arc(bx, by, 2.2, 0, PI * 2); g.fill();
      } else if (q >= 1 && (k = u01((f - 0.32 - i * 0.01) / 0.3)) < 1) { h = 20 * sin(PI * k); g.globalAlpha = a * (1 - k); g.fillStyle = YI.foam; g.fillRect(tx - 1.5, ty - h, 3, h); }
    });
  });
  g.globalAlpha = 1;
} });
X.kind('yisunsin_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var hx = 8 + p.len * out(f / 0.4), H = p.big ? 38 : 30, a = f < 0.55 ? 1 : (1 - f) / 0.45, k = V.calmN ? 0 : time * 9, i;
  frame(g, x, y + 4, p.a, function () {
    function body(m, h) { g.beginPath(); g.moveTo(0, 6 * m); g.lineTo(hx - 20, 6 * m); g.quadraticCurveTo(hx - 6, -h * 0.5, hx - 10, -h); g.quadraticCurveTo(hx + 6, -h * 1.05, hx + 10, -h * 0.55); g.quadraticCurveTo(hx + 2, -h * 0.6, hx + 2, -h * 0.25); g.quadraticCurveTo(hx + 8, 0, hx + 4, 6 * m); g.fill(); }
    g.globalAlpha = a; g.fillStyle = YI.deep; body(1, H); g.fillStyle = YI.sea; g.save(); g.translate(2, 1); body(0.7, H * 0.82); g.restore();
    g.fillStyle = YI.foam; for (i = 0; i < 6; i++) g.fillRect(hx - 12 + i * 4 + sin(k + i) * 1.2, -H * (0.98 - i * 0.1) - 1, 3, 1.6);
    if (p.turtle) frame(g, hx - 10, -H * 0.5 + (V.calmN ? 0 : sin(time * 8)), -0.12, function () { ship(g, 1.25, 1); });
  });
  g.globalAlpha = 1;
} });
function yisunsin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return;
  var B = S.beats, n = big ? 12 : 6, len = (S.len || 6) * 16, T = last(B) + 1.1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yisunsin', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(T - 0.5).castPose(YI.sea).pose('rise', 0.3, big ? 5 : 3).sfx('splash').light(c.ux, c.uy, 34, YI.sea, 0.5, 0.6); c.fx('yisunsin_fleet', { x: c.ux, y: c.uy, a: c.ang, n: n, big: big, fire: B[0] / T + 0.02, dur: T }); },
    beat: function (c, i, L) {
      var o = c.o, cl = L ? [YI.foam, YI.sea, W] : [YI.sea, YI.foam, '#d8d2c4'];
      c.fx(L ? 'yisunsin_wave' : 'yisunsin_volley', { x: o[0], y: o[1], a: o[2], n: n, big: big, len: len, turtle: big, dur: L ? (big ? 1.1 : 0.85) : 0.9 });
      c.boom(L ? 'water' : 'boom').shake(L ? (big ? 0.34 : 0.2) : (big ? 0.2 : 0.12));
      if (L) { c.stop(big ? 0.06 : 0.03).light(c.cx, c.cy, 44, YI.foam, 0.7, 0.4); if (big) c.wash(YI.deep, 0.08, 0.8); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, cl, c.lite ? 3 : L ? 8 : 5, { spd: L ? 60 : 40, up: L ? 70 : 50, life: 0.6, grav: 150 }); }, 8);
    } });
}
yisunsin('w_yisunsin', false); yisunsin('w_yisunsin_x', true);

// ───────── 헐크 · 헐크 스매시 / 화난 채로 박사 ─────────
//   큰 초록 주먹이 땅을 내리칠 때마다 둘레의 돌판이 솟는다. 물질은 땅과 돌.
var HU = { skin: '#5fb84a', dark: '#2a5a24', lite: '#b8f08a', rock: '#7a6a58', rockD: '#3a3028', dust: '#d8c8a8' };
X.kind('hunk_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h0 = p.hit || 0.7, drop = u01(f / h0), hit = f >= h0, k = hit ? u01((f - h0) / (1 - h0)) : 0, sq = hit ? 1 - 0.22 * sin(PI * min(1, k * 2)) : 1, a = hit ? 1 - k : min(1, f / 0.15), s = p.s || 1, i;
  var yy = y - 4 - (1 - drop * drop) * 64;
  frame(g, x + (p.ox || 0), yy, (p.ox || 0) * -0.01, function () {
    g.scale(s * (2 - sq), s * sq);
    g.globalAlpha = a; fp(g, [-8, -12, -11, -46, 11, -46, 8, -12], HU.dark); fp(g, [-6.5, -12, -9, -46, 5, -46, 4, -12], HU.skin);
    g.fillStyle = HU.dark; g.beginPath(); g.moveTo(-11, -2); g.quadraticCurveTo(-12, -15, -2, -15); g.lineTo(6, -15); g.quadraticCurveTo(12, -14, 11.5, -4); g.lineTo(10, 2); g.lineTo(-10, 2); g.closePath(); g.fill();
    g.fillStyle = HU.skin; g.beginPath(); g.moveTo(-9.5, -2); g.quadraticCurveTo(-10, -13, -2, -13); g.lineTo(5, -13); g.quadraticCurveTo(10, -12, 9.8, -4); g.lineTo(8.6, 0); g.lineTo(-8.6, 0); g.closePath(); g.fill();
    for (i = 0; i < 4; i++) { g.fillStyle = HU.dark; g.beginPath(); g.arc(-6.6 + i * 4.4, 0.4, 2.5, 0, PI); g.fill(); g.fillStyle = HU.lite; g.fillRect(-7.6 + i * 4.4, -2.6, 2, 1); }
    g.fillStyle = HU.dark; g.fillRect(-9, -8, 9, 1.2);
  });
  g.globalAlpha = 1;
} });
X.kind('hunk_quake', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var R = p.r, n = p.n, i, an, k, h, a = X.env(f, 0.02, 0.35), ring = out(f / 0.35);
  g.globalAlpha = a * 0.5 * (1 - f); g.strokeStyle = HU.dust; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, R * 1.25 * ring, R * 0.6 * ring, 0, 0, PI * 2); g.stroke();
  g.globalAlpha = a;
  for (i = 0; i < 8; i++) { an = i / 8 * PI * 2 + hs(i, p.sd) * 0.4; k = R * ring; var cx = cos(an) * k, cy = sin(an) * k; fp(g, [x, y + 4, x + cx / 2 + 2, y + 4 + cy / 4, x + cx, y + 4 + cy / 2, x + cx / 2 - 2, y + 4 + cy / 4], '#1a140e'); }
  for (i = 0; i < n; i++) {
    an = (i + 0.5) / n * PI * 2; k = R * (0.55 + 0.4 * hs(i, p.sd + 3)); h = (p.big ? 16 : 11) * sin(PI * u01((f - i * 0.01) / 0.55)) * (0.7 + hs(i + 9, p.sd) * 0.6);
    if (h <= 0.2) continue;
    frame(g, x + cos(an) * k * ring, y + 4 + sin(an) * k * 0.5 * ring - h, (hs(i, p.sd + 1) - 0.5) * 1.4, function () {
      fp(g, [-7, 3, -5, -4, 4, -6, 8, 1, 3, 5], HU.rockD); fp(g, [-5, 1, -4, -3, 3, -4.6, 6, 0], HU.rock);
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
      con(c); c.dim(last(B) + 0.5).castPose(HU.skin).sfx('roar');
      if (!c.calm) c.pose('hop', B[0] - 0.04, big ? 9 : 7);
      c.light(c.ux, c.uy, 30, HU.skin, 0.5, B[0]);
      c.fx('hunk_fist', { x: c.ux, y: c.uy, ox: big ? -10 : 0, s: big ? 1.05 : 1, hit: B[0] / (B[0] + 0.18), dur: B[0] + 0.18 });
    },
    beat: function (c, i, isLast) {
      var s = isLast ? (big ? 1.35 : 1.15) : 1;
      if (!isLast) c.at(0.02, function () { var gap = B[i + 1] - B[i] - 0.02; c.fx('hunk_fist', { x: c.ux, y: c.uy, ox: big && i + 2 === B.length ? 0 : (i % 2 ? -10 : 10), s: big && i + 2 === B.length ? 1.25 : 1.05, hit: gap / (gap + 0.18), dur: gap + 0.18 }); });
      c.fx('hunk_quake', { x: c.ux, y: c.uy, r: (isLast ? 40 : 30) * (big ? 1.1 : 1), n: isLast ? (c.lite ? 6 : 12) : (c.lite ? 4 : 7), big: isLast, dur: isLast ? 1.3 : 0.7 });
      c.boom('quakeHit').shake(isLast ? (big ? 0.5 : 0.32) : 0.18).stop(isLast ? 0.06 : 0.02).light(c.ux, c.uy, 40 * s, HU.dust, 0.6, 0.3);
      c.hits(function (tx, ty) { c.burst(tx, ty, [HU.rock, HU.dust, HU.rockD], c.lite ? 3 : 6, { spd: 40, up: 70, life: 0.6, grav: 170, size: 2 }); }, 8);
      if (isLast) { c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 34 : 26, n: 8, c: HU.rockD, dur: 2.2 }); if (big) c.wash(HU.dark, 0.08, 0.7); }
    } });
}
U.km = U.km || {}; U.km.hunk = 1.085; U.km.hunkx = 1.125;
hunk('w_hunk', false); hunk('w_hunk_x', true);

// ───────── 아카이누 · 대분화 / 유성 화산 ─────────
//   용암 기둥이 솟는다. 각성: 하늘의 용암 주먹
var AK = { c: '#2a0e08', h: '#ff5a14', g: '#ffd25a', m: '#c8300e', s: '#4a3a3a' };
function lava(g, r, sd, k) { [[1, AK.c], [0.74, AK.h], [0.34, AK.g]].forEach(function (o, i) { g.fillStyle = o[1]; blob(g, r * o[0], 1.15, sd + i, k); g.fill(); }); }
X.kind('akainu_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sw = out(f * 2), a = X.env(f, 0.05, 0.15), i, q;
  frame(g, x + p.s * 6, y - 8, 0, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = AK.h; blob(g, 12 * sw, 1, p.sd, 0); g.fill(); g.globalAlpha = a; lava(g, 8 * sw, p.sd, V.calmN ? 0 : Math.floor(time * 14));
    for (i = 0; i < 5; i++) { q = (f * 2 + i / 5) % 1; g.globalAlpha = a * (1 - q) * 0.7; g.fillStyle = AK.s; g.beginPath(); g.arc((hs(i, p.sd) - 0.5) * 10, -8 - q * 26, 2 + q * 5, 0, PI * 2); g.fill(); }
  });
  g.globalAlpha = 1;
} });
X.kind('akainu_geyser', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var fall = u01((f - 0.3) / 0.45), H = p.h * out(f / 0.2) * (1 - fall * fall), w = p.w, wb = V.calmN ? 0 : sin(time * 13 + p.sd) * w * 0.35, a = f < 0.8 ? 1 : (1 - f) / 0.2, i, q = u01((f - 0.12) / 0.6);
  function col(m, c) { var v = w * m; g.fillStyle = c; g.beginPath(); g.moveTo(-v, 0); g.bezierCurveTo(-v * 0.17 + wb, -H * 0.35, -v * 0.92 - wb, -H * 0.7, -v * 0.66, -H); g.lineTo(v * 0.66, -H); g.bezierCurveTo(v * 0.92 + wb, -H * 0.7, v * 0.17 - wb, -H * 0.35, v, 0); g.fill(); }
  frame(g, x, y + 4, 0, function () {
    g.globalAlpha = a; g.fillStyle = f > 0.5 ? AK.c : AK.m; g.beginPath(); g.ellipse(0, 0, w * 1.9, w * 0.7, 0, 0, PI * 2); g.fill();
    if (H > 1) { col(1.2, AK.m); col(0.7, AK.h); g.translate(0, -H); lava(g, w * 1.05, p.sd, V.calmN ? 0 : Math.floor(time * 16)); g.translate(0, H); }
    if (q > 0 && q < 1) for (i = 0; i < (p.lean ? 3 : 6); i++) { g.globalAlpha = a * (1 - q); g.fillStyle = i % 2 ? AK.g : AK.h; g.fillRect((hs(i, p.sd) - 0.5) * 50 * q, -(40 + hs(i + 5, p.sd) * 30) * q + 90 * q * q - p.h * 0.5, 2.4, 2.4); }
  });
  g.globalAlpha = 1;
} });
X.kind('akainu_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.4), sx = x - 40, sy = y - 90, bx = sx + 40 * q, by = sy + (86 + 0) * q * q, a = u01(1 - (f - 0.4) / 0.3);
  if (q < 1) {
    g.globalAlpha = 0.6; g.strokeStyle = AK.h; g.lineWidth = 5; g.beginPath(); g.moveTo(sx + 40 * q * 0.5, sy + 86 * q * q * 0.3); g.lineTo(bx, by); g.stroke();
    g.globalAlpha = 1; frame(g, bx, by, 0.6, function () { lava(g, 10, p.sd, V.calmN ? 0 : Math.floor(time * 16)); });
  } else { g.globalAlpha = a; g.fillStyle = AK.h; g.beginPath(); g.ellipse(x, y + 3, 20 - 10 * a, 8 - 4 * a, 0, 0, PI * 2); g.fill(); }
  g.globalAlpha = 1;
} });
function akainu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.42, 0.6, 0.78, 1.12], w: [0.18, 0.18, 0.18, 0.46], k: U.km.akainux, desc: '용암 주먹을 하늘에서 세 번 쏟고 땅을 터뜨려 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' }
    : { beats: [0.42, 0.78], w: [0.42, 0.58], k: U.km.akainu, desc: '끓는 돌주먹으로 땅을 쳐 용암 기둥을 두 번 솟게 한다. 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akainu', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(AK.h).sfx('fireRoar').light(c.ux, c.uy, 30, AK.h, 0.6, B[0]); if (!c.calm) c.pose('back', B[0] - 0.05, big ? 5 : 3); c.fx('akainu_arm', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: B[0] + 0.1 }); },
    beat: function (c, i, L) {
      var R = [];
      c.hits(function (tx, ty) { R.push([tx, ty]); }, 8);
      if (!R.length) for (var j = 0; j < 6; j++) R.push([c.ux + cos(j) * 1.6, c.uy + sin(j) * 1.2]);
      if (big && !L) { R.forEach(function (t, k) { if (k % 3 === i % 3 || R.length < 3) c.fx('akainu_meteor', { x: t[0], y: t[1], dur: 0.7 }); }); c.boom('meteorHit').shake(0.16); return; }
      c.boom(L ? 'meteorHit' : 'fireRoar').shake(L ? (big ? 0.5 : 0.3) : 0.18).stop(L ? 0.06 : 0.02).light(c.ux, c.uy, L ? 48 : 34, AK.h, 0.7, 0.4);
      R.forEach(function (t, k) { c.at(k * 0.025, function () { c.fx('akainu_geyser', { x: t[0], y: t[1], h: L ? (big ? 46 : 36) : 24, w: L ? 6 : 4.5, lean: c.lite, dur: L ? 1.15 : 0.8 }); }); });
      if (L) { if (big) { c.fx('akainu_geyser', { x: c.ux, y: c.uy, h: 30, w: 9, dur: 1.2 }); c.wash(AK.m, 0.09, 0.8); } c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 32 : 24, n: 7, c: AK.h, dur: 2 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AK.h, AK.g, AK.s], c.lite ? 3 : 6, { spd: 40, up: 60, life: 0.6, grav: 150, size: 2 }); }, 8);
    } });
}
U.km.akainu = 1.06; U.km.akainux = 1.15;
akainu('w_akainu', false); akainu('w_akainu_x', true);

// ───────── 키자루 · 야사카니노 마가타마 / 아마노 무라쿠모 ─────────
//   손끝에 빛이 모이고, 박자마다 빛 구슬이 비스듬히 쏟아져 땅에서 별처럼 터진다. 각성하면 빛으로 빚은 큰 칼이 하늘에서 내려와 꽂힌다. 물질은 빛.
var KI = { core: '#ffffff', rim: '#ffe86a', glow: '#fff6c0', hot: '#ffb020', deep: '#a8741a' };
X.kind('kizaru_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.n, R = p.r, i, q, tx, ty, sx, sy, bx, by, an, L;
  for (i = 0; i < n; i++) {
    q = u01((f - (i / n) * 0.45) / 0.28); if (q <= 0) continue;
    an = hs(i, p.sd) * PI * 2; tx = x + cos(an) * R * hs(i + 7, p.sd); ty = y + sin(an) * R * 0.55 * hs(i + 7, p.sd);
    sx = tx - 70 * p.s; sy = ty - 120;
    if (q < 1) {
      bx = sx + (tx - sx) * q; by = sy + (ty - sy) * q; L = 26;
      frame(g, bx, by, Math.atan2(ty - sy, tx - sx), function () { g.globalAlpha = 0.35; g.fillStyle = KI.rim; U.lens(g, -L * 1.3, 4, 3.4); g.fill(); g.globalAlpha = 1; g.fillStyle = KI.rim; U.lens(g, -L, 3, 1.8); g.fill(); g.fillStyle = KI.core; U.lens(g, -L * 0.5, 3, 0.9); g.fill(); });
    } else {
      var k = u01((f - (i / n) * 0.45 - 0.28) / 0.25); if (k >= 1) continue;
      g.globalAlpha = 1 - k; g.fillStyle = KI.rim; var r = 3 + k * 9; g.beginPath(); for (var j = 0; j < 8; j++) { var a2 = j / 8 * PI * 2, rr = j % 2 ? r * 0.35 : r; g[j ? 'lineTo' : 'moveTo'](tx + cos(a2) * rr, ty - 2 + sin(a2) * rr * 0.7); } g.closePath(); g.fill();
      g.fillStyle = KI.core; g.fillRect(tx - 1, ty - 3, 2, 2);
    }
  }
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
      c.fx('kizaru_rain', { x: c.cx, y: c.cy, r: 34, n: c.lite ? 6 : (isLast ? 14 : 10), s: c.s0 || 1, dur: 0.6 });
      c.sfx('zap').light(c.cx, c.cy, isLast ? 44 : 30, KI.rim, 0.6, 0.25).shake(isLast ? (big ? 0.34 : 0.2) : 0.1);
      if (isLast) { c.stop(big ? 0.05 : 0.03); c.boom('holy'); if (big) c.flash(KI.glow, 0.08); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 26 : 18, n: 6, c: KI.rim, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [KI.rim, KI.core, KI.hot], c.lite ? 2 : 4, { spd: 50, up: 30, life: 0.35 }); }, 8);
    } });
}
kizaru('w_kizaru', false); kizaru('w_kizaru_x', true);

// ───────── 센고쿠 · 대불의 몸 / 불광의 손바닥 ─────────
//   몸에서 금빛이 솟아 등 뒤에 커다란 빛의 거인이 선다(첫 박: 회복과 힘). 이어 거인의 손바닥이 앞으로 밀려 나가며 겹겹의 충격 고리가 적을 날린다. 물질은 금빛과 충격파.
//   거인은 머리 둘레의 빛과 넓은 어깨만 그린다 (얼굴 · 문양 같은 것은 그리지 않는다).
var SG = { gold: '#ffd24a', rim: '#fff0a8', deep: '#b87a14', core: '#fffbe8', dark: '#5a3a08' };
X.kind('sengoku_giant', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.25), a = f < 0.75 ? min(1, f / 0.12) : (1 - f) / 0.25, S = (p.big ? 1.25 : 1) * up, pulse = V.calmN ? 0 : sin(time * 6) * 0.03;
  frame(g, x - p.s * 6, y + 6, 0, function () {
    g.scale(S * (1 + pulse), S * (1 + pulse));
    function body(m) { g.beginPath(); g.moveTo(-30 * m, 0); g.quadraticCurveTo(-34 * m, -34 * m, -18 * m, -44 * m); g.quadraticCurveTo(-8 * m, -48 * m, -9 * m, -56 * m); g.arc(0, -62 * m, 10 * m, PI * 0.75, PI * 2.25); g.quadraticCurveTo(8 * m, -48 * m, 18 * m, -44 * m); g.quadraticCurveTo(34 * m, -34 * m, 30 * m, 0); g.closePath(); }
    g.globalAlpha = a * 0.22; g.fillStyle = SG.rim; body(1.12); g.fill();
    g.globalAlpha = a * 0.55; g.fillStyle = SG.deep; body(1); g.fill();
    g.globalAlpha = a * 0.7; g.fillStyle = SG.gold; body(0.86); g.fill();
    g.globalAlpha = a; g.strokeStyle = SG.rim; g.lineWidth = 2; g.beginPath(); g.arc(0, -62, 17, 0, PI * 2); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(0, -62, 21, 0, PI * 2); g.stroke();
  });
  g.globalAlpha = 1;
} });
X.kind('sengoku_palm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), dx = t[0] - x, dy = t[1] - y, D = Math.sqrt(dx * dx + dy * dy) || 1, go = out(f / 0.22), L = (D + 10) * go, a = f < 0.55 ? 1 : (1 - f) / 0.45, s = p.big ? 1.3 : 1, i, k;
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
})();
