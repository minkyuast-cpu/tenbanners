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

// ───────── 관우 · 청룡 언월도 / 오관을 지나며 ─────────
//   큰 언월도가 반달로 휘둘리고, 그 칼바람이 비취빛 용이 되어 길을 따라 몸을 틀며 내닫는다. 물질은 칼바람.
var GY = { j: '#3fd8a0', d: '#0e5a3e', p: '#d8fff0', g: '#ffd24a', w: '#7a4a2a' };
X.kind('guanyu_sweep', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 휘두르는 언월도와 반달 칼자국
  var k = out(f / 0.35), a0 = p.a + p.s * -1.6, a1 = a0 + p.s * 3.2 * k, an = a0 + (a1 - a0), a = f < 0.5 ? 1 : (1 - f) / 0.5, R = p.r;
  g.globalAlpha = a * 0.3; g.fillStyle = GY.p; g.beginPath(); g.arc(x, y - 6, R + 6, min(a0, a1), max(a0, a1)); g.arc(x, y - 6, R - 10, max(a0, a1), min(a0, a1), true); g.fill();
  g.globalAlpha = a; g.fillStyle = GY.j; g.beginPath(); g.arc(x, y - 6, R + 2, min(a0, a1), max(a0, a1)); g.arc(x, y - 6, R - 5, max(a0, a1), min(a0, a1), true); g.fill();
  if (f < 0.5) frame(g, x, y - 6, an, function () {
    g.globalAlpha = 1; g.fillStyle = GY.w; g.fillRect(-4, -1, R - 6, 2.2);
    fp(g, [R - 8, -2, R + 6, -9, R + 9, -2, R + 4, 4, R - 8, 2], GY.d); fp(g, [R - 6, -1, R + 5, -7, R + 7, -2, R + 3, 2.4], GY.p); g.fillStyle = GY.g; g.fillRect(R - 9, -3, 2, 6);
  });
  g.globalAlpha = 1;
} });
X.kind('guanyu_dragon', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길을 따라 몸을 트는 칼바람 용
  var L = p.len, hx = 10 + L * out(f / 0.42), a = f < 0.6 ? 1 : (1 - f) / 0.4, A = p.big ? 9 : 6, ph = V.calmN ? 0 : time * 10, n = 12, i, t, xx, w, P = [], Q = [];
  for (i = 0; i <= n; i++) { t = i / n; xx = hx * t; w = (2 + 5 * t) * (p.big ? 1.3 : 1); var yy = sin(t * 7 - ph) * A * t; P.push([xx, yy - w]); Q.push([xx, yy + w]); }
  frame(g, x, y - 6, p.a, function () {
    function body(m, c) { g.fillStyle = c; g.beginPath(); g.moveTo(P[0][0], P[0][1] * m); for (i = 1; i <= n; i++) g.lineTo(P[i][0], (P[i][1] - (P[i][1] + Q[i][1]) / 2) * m + (P[i][1] + Q[i][1]) / 2); for (i = n; i >= 0; i--) g.lineTo(Q[i][0], (Q[i][1] - (P[i][1] + Q[i][1]) / 2) * m + (P[i][1] + Q[i][1]) / 2); g.fill(); }
    g.globalAlpha = a * 0.3; body(1.8, GY.p); g.globalAlpha = a; body(1, GY.d); body(0.6, GY.j);
    var hy = (P[n][1] + Q[n][1]) / 2, s = p.big ? 1.4 : 1;
    g.save(); g.translate(hx, hy); g.scale(s, s);
    fp(g, [-4, -8, 6, -6, 14, -1, 14, 2, 6, 6, -4, 8], GY.d); fp(g, [-2, -6, 6, -4, 12, -0.5, 6, 3, -2, 5], GY.j);
    g.fillStyle = GY.g; g.fillRect(5, -3, 2, 1.6); g.strokeStyle = GY.p; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -7); g.lineTo(-8, -13); g.moveTo(2, -6); g.lineTo(-4, -14); g.stroke();
    g.restore();
    g.fillStyle = GY.p; for (i = 2; i < n; i += 2) g.fillRect(P[i][0] - 1, (P[i][1] + Q[i][1]) / 2 - 0.6, 2.4, 1.2);
  });
  g.globalAlpha = 1;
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
      if (!L) { c.fx('guanyu_sweep', { x: o[0], y: o[1], a: o[2], s: i % 2 ? -o[3] : o[3], r: big ? 26 : 22, dur: 0.45 }); c.sfx('slash').shake(0.14); if (!c.calm) c.lunge(c.dx, c.dy); }
      else { c.fx('guanyu_dragon', { x: o[0], y: o[1], a: o[2], len: len, big: big, dur: big ? 1.1 : 0.9 }); c.boom('charge').shake(big ? 0.4 : 0.24).stop(big ? 0.06 : 0.03).light(c.cx, c.cy, 44, GY.j, 0.7, 0.4); c.streak(big ? 10 : 6, o[2], GY.j, 0.5, 0.24); if (big) c.wash(GY.d, 0.08, 0.7); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [GY.j, GY.p, GY.d], c.lite ? 3 : L ? 7 : 4, { spd: 70, up: 20, life: 0.4 }); }, 8);
    } });
}
U.km.guanyu = 1.06; U.km.guanyux = 1.1;
guanyu('w_guanyu', false); guanyu('w_guanyu_x', true);

// ───────── 성진우 · 일어나라 / 임금의 땅 ─────────
//   두 단검이 둘레를 엇갈려 긋고, 발밑의 그림자가 웅덩이로 번져 그 속에서 보랏빛 눈의 병사들이 일어선다. 물질은 그림자.
var JW = { k: '#0c0814', d: '#2a1a44', v: '#8a5aff', e: '#d8c8ff' };
X.kind('jinwoo_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 엇갈려 긋는 두 단검의 자국
  var k = out(f / 0.3), a = f < 0.4 ? 1 : (1 - f) / 0.6, i;
  for (i = 0; i < 2; i++) frame(g, x, y - 6, p.a + (i ? 1 : -1) * (0.7 + 0.5 * k), function () {
    g.globalAlpha = a * 0.4; g.fillStyle = JW.v; U.lens(g, -26 * k, 26 * k, 6); g.fill();
    g.globalAlpha = a; g.fillStyle = JW.v; U.lens(g, -22 * k, 22 * k, 3); g.fill(); g.fillStyle = JW.k; U.lens(g, -19 * k, 19 * k, 1.6); g.fill();
  });
  g.globalAlpha = 1;
} });
X.kind('jinwoo_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 그림자 웅덩이와 일어서는 병사들
  var R = p.r, n = p.n, sp = out(f / 0.25), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, an, px, py, h, e;
  g.globalAlpha = a * 0.85; g.fillStyle = JW.k; g.beginPath(); g.ellipse(x, y + 4, R * sp, R * 0.42 * sp, 0, 0, PI * 2); g.fill();
  g.globalAlpha = a * 0.5; g.strokeStyle = JW.v; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + 4, R * sp, R * 0.42 * sp, 0, 0, PI * 2); g.stroke();
  for (i = 0; i < n; i++) {
    an = PI * 1.05 + (i / max(1, n - 1)) * PI * 0.9 + (n > 2 ? 0 : 0.6); px = x + cos(an) * R * 0.62; py = y + 4 + sin(an) * R * 0.26 + 6;
    h = 26 * u01((f - 0.15 - i * 0.06) / 0.3); if (h <= 0) continue;
    g.globalAlpha = a; g.save(); g.beginPath(); g.rect(px - 14, py - 40, 28, 40); g.clip();
    fp(g, [px - 7, py, px - 8, py - h * 0.55, px - 4.5, py - h * 0.75, px - 4, py - h, px + 4, py - h, px + 4.5, py - h * 0.75, px + 8, py - h * 0.55, px + 7, py], JW.d);
    fp(g, [px - 5, py, px - 6, py - h * 0.55, px - 3, py - h * 0.72, px - 2.6, py - h + 2, px + 2.6, py - h + 2, px + 3, py - h * 0.72, px + 6, py - h * 0.55, px + 5, py], JW.k);
    e = u01((f - 0.4 - i * 0.06) / 0.1); if (e > 0) { g.globalAlpha = a * e; g.fillStyle = JW.e; g.fillRect(px - 2.4, py - h + 5, 1.6, 1); g.fillRect(px + 0.8, py - h + 5, 1.6, 1); g.globalAlpha = a * e * 0.4; g.fillStyle = JW.v; g.fillRect(px - 4, py - h + 4, 8, 3); }
    g.restore();
  }
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var q = (f * 1.6 + i / 8) % 1; g.globalAlpha = a * (1 - q) * 0.8; g.fillStyle = i % 2 ? JW.v : JW.d; g.fillRect(x + (hs(i, p.sd) - 0.5) * R * 1.6, y + 2 - q * 30, 1.6, 4); }
  g.globalAlpha = 1;
} });
function jinwoo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.52, 0.92], w: [0.27, 0.27, 0.46], k: U.km.jinwoox, desc: '단검을 두 번 엇갈려 긋고 그림자를 터뜨려 둘레 적에게 모두 250%, 게이지를 30 깎는다. 22초 동안 싸울 그림자 병사 셋을 일으키고 나는 다른 자리로 옮긴다.' }
    : { beats: [0.34, 0.72], w: [0.45, 0.55], k: U.km.jinwoo, desc: '단검을 엇갈려 긋고 그림자를 터뜨려 둘레 적에게 모두 190%. 18초 동안 싸울 그림자 병사 둘을 일으키고 나는 다른 자리로 옮긴다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jinwoo', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.8).castPose(JW.v).sfx('dark').light(c.ux, c.uy, 26, JW.v, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 3); },
    beat: function (c, i, L) {
      var o = c.o;
      if (!L) { c.fx('jinwoo_cut', { x: o[0], y: o[1], a: o[2] + i * 0.8, dur: 0.4 }); c.sfx('slash').shake(0.12); if (!c.calm) c.ghost(0, 0, JW.v, 0.25, 0.5); }
      else { c.fx('jinwoo_rise', { x: o[0], y: o[1], r: big ? 40 : 32, n: big ? 3 : 2, lean: c.lite, dur: big ? 1.6 : 1.3 }); c.boom('curse').shake(big ? 0.34 : 0.2).stop(0.04).light(o[0], o[1], 40, JW.v, 0.7, 0.5); if (big) c.wash(JW.d, 0.1, 0.9); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [JW.v, JW.d, JW.e], c.lite ? 3 : 5, { spd: 50, up: 30, life: 0.45 }); }, 8);
    } });
}
U.km.jinwoo = 1.11; U.km.jinwoox = 1.16;
jinwoo('w_jinwoo', false); jinwoo('w_jinwoo_x', true);

// ───────── 쿠치키 뱌쿠야 · 흩어져라, 천본앵 / 천본앵 경엄 ─────────
//   칼이 수천 장의 꽃잎 칼날로 흩어져 둘레를 소용돌이치며 벤다. 마지막에 오므렸다 터지고, 각성하면 꽃잎 칼의 기둥이 둥글게 솟는다. 물질은 꽃잎.
var BY = { p: '#ffb8d8', d: '#c8487a', w: '#fff0f6', s: '#e0e8f0' };
function petals(g, pts, r, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < pts.length; i++) { var o = pts[i], ca = cos(o[2]) * r, sa = sin(o[2]) * r; g.moveTo(o[0] + ca, o[1] + sa); g.lineTo(o[0] - sa * 0.4, o[1] + ca * 0.4); g.lineTo(o[0] - ca, o[1] - sa); g.lineTo(o[0] + sa * 0.4, o[1] - ca * 0.4); } g.fill(); }
X.kind('byakuya_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 도는 꽃잎 칼날 (한 길로 모아 그린다)
  var n = p.lean ? 26 : 56, R = p.r, sq = p.fin ? (f < 0.45 ? 1 - 0.55 * out(f / 0.45) : 0.45 + 1.4 * out((f - 0.45) / 0.4)) : out(f / 0.3), a = f < 0.65 ? min(1, f / 0.1) : (1 - f) / 0.35, t = V.calmN ? 0.5 : time, A = [], B = [], i, an, rr;
  for (i = 0; i < n; i++) { an = hs(i, p.sd) * PI * 2 + t * (2.2 + hs(i + 3, p.sd)) * (i % 2 ? 1 : -1); rr = R * sq * (0.35 + 0.65 * hs(i + 7, p.sd)); (i % 3 ? A : B).push([x + cos(an) * rr, y - 8 + sin(an) * rr * 0.5 - hs(i + 11, p.sd) * 10, an + PI / 2]); }
  g.globalAlpha = a * 0.25; g.fillStyle = BY.p; g.beginPath(); g.ellipse(x, y - 8, R * sq * 1.05, R * sq * 0.55, 0, 0, PI * 2); g.fill();
  g.globalAlpha = a; petals(g, A, 3.2, BY.p); petals(g, B, 3.6, BY.d); petals(g, B, 1.6, BY.w);
  g.globalAlpha = 1;
} });
X.kind('byakuya_pillar', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 솟는 꽃잎 칼의 기둥
  var n = p.n, R = p.r, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, an, px, py, h;
  for (i = 0; i < n; i++) {
    an = i / n * PI * 2; px = x + cos(an) * R; py = y + 4 + sin(an) * R * 0.45; h = 40 * out(u01((f - i * 0.02) / 0.25));
    if (h < 1) continue;
    g.globalAlpha = a * 0.3; fp(g, [px - 5, py, px, py - h - 6, px + 5, py], BY.p);
    g.globalAlpha = a; fp(g, [px - 2.4, py, px, py - h, px + 2.4, py], BY.s); fp(g, [px - 0.8, py, px, py - h + 4, px + 0.8, py], BY.w); g.fillStyle = BY.d; g.fillRect(px - 3.5, py - 2, 7, 2);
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
      c.fx('byakuya_storm', { x: c.ux, y: c.uy, r: big ? 34 : 28, lean: c.lite, dur: last(B) + 0.1 });
    },
    beat: function (c, i, L) {
      var o = c.o;
      c.sfx(L ? 'swoosh' : 'slash').shake(L ? (big ? 0.34 : 0.22) : 0.1);
      if (L) { c.fx('byakuya_storm', { x: o[0], y: o[1], r: big ? 40 : 32, fin: 1, lean: c.lite, dur: 0.9 }); c.stop(0.04).light(o[0], o[1], 44, BY.p, 0.7, 0.4); if (big) { c.fx('byakuya_pillar', { x: o[0], y: o[1], r: 30, n: c.lite ? 6 : 10, dur: 1.4 }); c.wash(BY.d, 0.07, 0.8); } }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [BY.p, BY.w, BY.d], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.5 }); }, 8);
    } });
}
U.km.byakuya = 1.05; U.km.byakuyax = 1.075;
byakuya('w_byakuya', false); byakuya('w_byakuya_x', true);

// ───────── 카이도 · 뇌명팔괘 / 승룡 화염팔괘 ─────────
//   쇠몽둥이를 둘레로 크게 휘두르면 번개가 감기고, 마지막에 내리찍어 번개 기둥과 천둥 고리가 터진다. 각성하면 몽둥이에 불이 붙는다. 물질은 번개(와 불).
var KD = { k: '#1a1a24', m: '#5a5a6a', b: '#b8a0ff', w: '#f0eaff', f: '#ff7a2a' };
function club(g, L, fire) {      // 가시 박힌 쇠몽둥이 (손잡이가 원점, 앞이 +x)
  fp(g, [0, -2, L * 0.35, -3, L, -6, L + 3, 0, L, 6, L * 0.35, 3, 0, 2], KD.k); fp(g, [2, -1, L * 0.35, -2, L - 1, -4.5, L + 1, 0, L - 1, 4.5, L * 0.35, 2, 2, 1], fire ? '#7a3a1a' : KD.m);
  g.fillStyle = fire ? KD.f : KD.w; for (var i = 0; i < 4; i++) { g.fillRect(L * (0.45 + i * 0.15), -5.6 - i * 0.4, 1.6, 2); g.fillRect(L * (0.45 + i * 0.15), 3.6 + i * 0.4, 1.6, 2); }
}
X.kind('kaido_swing', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 크게 휘두르는 몽둥이와 감기는 번개
  var k = out(f / 0.32), a0 = p.a - p.s * 2.4, an = a0 + p.s * 4.2 * k, R = p.r, a = f < 0.45 ? 1 : (1 - f) / 0.55, i, b;
  g.globalAlpha = a * 0.28; g.fillStyle = p.fire ? KD.f : KD.b; g.beginPath(); g.arc(x, y - 6, R + 4, min(a0, an), max(a0, an)); g.arc(x, y - 6, R * 0.3, max(a0, an), min(a0, an), true); g.fill();
  if (!V.calmN) for (i = 0; i < 3; i++) { b = a0 + (an - a0) * (0.3 + i * 0.3); g.globalAlpha = a; g.strokeStyle = i % 2 ? KD.w : KD.b; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x + cos(b) * R * 0.4, y - 6 + sin(b) * R * 0.4); for (var j = 1; j <= 4; j++) g.lineTo(x + cos(b + (hs(j + i * 5 + Math.floor(time * 20), p.sd) - 0.5) * 0.3) * R * (0.4 + j * 0.16), y - 6 + sin(b) * R * (0.4 + j * 0.16) + (hs(j + i, p.sd) - 0.5) * 6); g.stroke(); }
  if (f < 0.5) { g.globalAlpha = 1; frame(g, x, y - 6, an, function () { club(g, R, p.fire); }); }
  g.globalAlpha = 1;
} });
X.kind('kaido_smash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 내리찍는 몽둥이 → 번개 기둥 → 천둥 고리
  var dn = u01(f / 0.18), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, q;
  if (dn < 1) { frame(g, x - 10, y - 4, -PI / 2 + dn * PI * 0.55, function () { club(g, 34, p.fire); }); return; }
  q = u01((f - 0.18) / 0.4);
  g.globalAlpha = a * (1 - q) * 0.5; g.fillStyle = KD.b; g.fillRect(x - 10 * (1 - q), y - 90, 20 * (1 - q), 92);
  g.globalAlpha = a * (1 - q); g.strokeStyle = KD.w; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 90); for (i = 1; i <= 7; i++) g.lineTo(x + (hs(i, p.sd + Math.floor(time * 15)) - 0.5) * 12, y - 90 + i * 13); g.stroke();
  for (i = 0; i < 2; i++) { var k = u01((f - 0.18 - i * 0.1) / 0.5); if (k <= 0 || k >= 1) continue; g.globalAlpha = a * (1 - k); g.strokeStyle = i ? KD.b : (p.fire ? KD.f : KD.w); g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 3, 8 + k * p.r, 3 + k * p.r * 0.45, 0, 0, PI * 2); g.stroke(); }
  frame(g, x - 10, y - 4, PI * 0.05, function () { g.globalAlpha = a; club(g, 34, p.fire); });
  g.globalAlpha = 1;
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
      if (!L) { c.fx('kaido_swing', { x: o[0], y: o[1], a: o[2], s: i % 2 ? -o[3] : o[3], r: big ? 30 : 26, fire: big, dur: 0.5 }); c.sfx('zap').shake(0.16); }
      else { c.fx('kaido_smash', { x: o[0], y: o[1], r: big ? 44 : 34, fire: big, dur: big ? 0.9 : 0.75 }); c.boom('thunderBig').shake(big ? 0.5 : 0.32).stop(big ? 0.07 : 0.04).light(o[0], o[1], 48, KD.w, 0.8, 0.35); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: KD.b, dur: 1.8 }); if (big) c.flash(KD.w, 0.08).wash('#3a2a5a', 0.08, 0.7); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [KD.b, KD.w, big ? KD.f : KD.m], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.kaido = 1.06; U.km.kaidox = 1.1;
kaido('w_kaido', false); kaido('w_kaido_x', true);

// ───────── 흰 수염 · 바다를 흔드는 주먹 / 등에는 상처가 없다 ─────────
//   주먹 둘레에 떨리는 공기 방울이 모였다가, 한 번 내지르면 하늘이 유리처럼 금 가며 땅이 흔들린다 (한 방 그대로). 각성하면 두 주먹으로 두 번 금이 간다. 물질은 금 가는 하늘.
var HC = { w: '#ffffff', p: '#e8f4ff', b: '#8ac8ff', d: '#2a3a5a' };
X.kind('hector_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 주먹에 모이는 떨리는 공기 방울
  var r = 4 + 10 * out(f), j = V.calmN ? 0 : sin(time * 60) * 0.8, a = min(1, f / 0.2);
  frame(g, x + p.s * 9 + j, y - 10, 0, function () {
    g.globalAlpha = a * 0.25; g.fillStyle = HC.p; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.fill();
    g.globalAlpha = a; g.strokeStyle = HC.w; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.stroke(); g.strokeStyle = HC.b; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, r * 0.6, 0, PI * 2); g.stroke();
  });
  g.globalAlpha = 1;
} });
X.kind('hector_crack', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에 번지는 금: 길이가 다른 갈래와 그 사이의 짧은 금
  var R = p.r * out(f / 0.15), a = f < 0.45 ? 1 : (1 - f) / 0.55, n = 11, i, j, q, an, r, P = [];
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(i, p.sd) * 0.45; r = R * (0.45 + 0.55 * hs(i + 20, p.sd)); var pts = [[0, 0]]; for (j = 1; j <= 4; j++) pts.push([cos(an + (hs(i * 4 + j, p.sd) - 0.5) * 0.5) * r * j / 4, sin(an + (hs(i * 4 + j, p.sd) - 0.5) * 0.5) * r * j / 4 * 0.8]); P.push(pts); }
  frame(g, x, y, 0, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = HC.p; g.beginPath(); g.arc(0, 0, R * 0.35, 0, PI * 2); g.fill();
    for (q = 0; q < 2; q++) {
      g.globalAlpha = a; g.strokeStyle = q ? HC.w : HC.d; g.lineWidth = q ? 1.1 : 3; g.beginPath();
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
      c.dim(1.4).castPose(HC.b).sfx('quake').light(c.ux, c.uy, 30, HC.b, 0.5, 0.4); if (!c.calm) c.pose('back', 0.3, big ? 6 : 4);
      c.fx('hector_orb', { x: c.ux, y: c.uy, s: s, dur: big ? 0.44 : 0.38 });
      if (big) c.at(0.12, function () { c.fx('hector_orb', { x: c.ux, y: c.uy, s: -s, dur: 0.32 }); });
    },
    beat: function (c) {
      var o = c.o, px = o[0] + o[2] * 0.6;
      if (!c.calm) c.lunge(o[2], 0);
      c.fx('hector_crack', { x: px, y: o[1] - 0.6, r: big ? 58 : 46, lean: c.lite, dur: big ? 0.95 : 0.8 });
      if (big) c.at(0.18, function () { c.fx('hector_crack', { x: o[0] - o[2] * 0.8, y: o[1] - 0.4, r: 42, lean: c.lite, dur: 0.75 }); c.sfx('quakeHit').shake(0.3); });
      c.boom('quakeHit').shake(big ? 0.55 : 0.38).stop(big ? 0.08 : 0.05).light(px, o[1], 50, HC.w, 0.8, 0.35);
      c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 36 : 28, n: 9, c: HC.d, dur: 2.2 }); c.ring(o[0], o[1], big ? 46 : 36, HC.b, { dur: 0.6 });
      if (big) c.wash(HC.d, 0.08, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [HC.w, HC.b, HC.d], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.5 }); }, 8);
    } });
}
hector('w_hector', false); hector('w_hector_x', true);
})();
