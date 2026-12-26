// 명품 필살기 (af): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이야기와 화면에서 온 열 사람. 얼굴 대신 물건 · 그림자 · 움직임으로:
//   보로미르 = 산을 넘는 뿔나팔, 브리엔느 = 땅에 박은 방패와 도는 칼, 칼 드로고 = 뛰어드는 말 그림자와 초승달 칼, 오베린 = 도는 창과 큰 독사,
//   프로도 = 잿빛 속에 내려앉는 금빛 반지, 가모라 = 펼쳐지는 칼과 별빛 칼자국, 발키리 = 날개 달린 하얀 말, 해그리드 = 하늘을 나는 오토바이,
//   오코예 = 비브라늄 창의 돌진, 메라 = 굳은 물의 창과 방패
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;
// 앞(+x)을 향한 주먹 하나: 번짐 · 테 · 살, 손가락 마디 셋
function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}
// 둥근 덩이 (네 굽이 곡선)
function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }
// 쓴 이에서 맞은 이까지: 틀의 각도와 거리
function aim(V, p, x, y) { var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2; return { a: Math.atan2(dy, dx), D: max(10, Math.sqrt(dx * dx + dy * dy)), t: t }; }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 굵은 띠: 점들을 따라 두께가 w0 → w1 로 바뀌는 매끈한 띠. 어두운 테 · 몸빛 · 밝은 심의 세 겹 (ribbon 은 한 겹)
function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }
// 공용 늦은 터짐 표(wi_fx3 의 latecore · lateburst)는 이 사람들에게 얹지 않는다: 제 그림으로 그 순간을 그린다
function face(c) { var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); return en ? (ex / en < c.ux ? -1 : 1) : c.s0; }      // 제 몸에 거는 기술: 적이 많은 쪽을 본다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }

// ───────── 보로미르 · 큰 뿔나팔을 들어 올리고 (준비) 길게 불면 금빛 소리 물결이 겹겹이 번지고 (몰아치기) 숨을 고른 뒤 (숨) 먼 산줄기 위로 큰 물결 하나가 넘어간다 (마지막) ─────────
var BR = { ivory: '#f0e2c0', idk: '#4a3418', ihi: '#fffaf0', silver: '#c8d0dc', gold: '#ffd24a', gdk: '#a87a10', mt: '#3a4a6a', mt2: '#5a6a8a', snow: '#eef4ff' };
function horn(g, s) {      // 굽은 뿔나팔: 가는 입 → 넓은 나팔 (테 · 상아빛 · 빛), 은 테 셋
  var P = [[-14 * s, 4 * s], [-6 * s, -2 * s], [4 * s, -4 * s], [12 * s, -2 * s], [18 * s, 4 * s]];
  band(g, P, 1.2 * s, 6 * s, BR.idk, BR.ivory, BR.ihi, g.globalAlpha);
  g.fillStyle = BR.idk; blob(g, 19 * s, 5.6 * s, 4 * s, 6.6 * s); g.fill(); g.fillStyle = BR.gdk; blob(g, 19 * s, 5.6 * s, 2.8 * s, 5.2 * s); g.fill();
  [[-6, -2], [4, -4], [12, -2]].forEach(function (q, i) { g.save(); g.translate(q[0] * s, q[1] * s); g.rotate(i * 0.3 - 0.2); g.fillStyle = BR.idk; g.fillRect(-1.2 * s, -(2.6 + i) * s, 2.4 * s, (5.2 + i * 2) * s); g.fillStyle = BR.silver; g.fillRect(-0.7 * s, -(2.2 + i) * s, 1.4 * s, (4.4 + i * 2) * s); g.restore(); });
}
X.kind('boro_mt', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 먼 산줄기 (땅 쪽에 그려 사람들이 그 앞에 선다)
  var a = X.env(f, 0.15, 0.25), k; g.globalAlpha = a * 0.8;
  [[BR.mt, 0, 1], [BR.mt2, 6, 0.7]].forEach(function (M) { g.fillStyle = M[0]; g.beginPath(); g.moveTo(x - 170, y + 2); for (k = 0; k <= 10; k++) g.lineTo(x - 170 + k * 34, y - 6 - M[1] - (k % 2 ? 22 : 4) * M[2] - hs(k, 4) * 6); g.lineTo(x + 170, y + 2); g.closePath(); g.fill();
    g.fillStyle = BR.snow; for (k = 1; k < 10; k += 2) { var px = x - 170 + k * 34, py = y - 6 - M[1] - 22 * M[2] - hs(k, 4) * 6; poly(g, [[px, py], [px + 6, py + 6], [px + 2, py + 4], [px - 2, py + 7], [px - 6, py + 6]]); } });
  g.globalAlpha = 1;
} });
X.kind('boro_horn', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), up = out(u01(f / 0.18)), s = p.s, hx = x + s * 12, hy = y - 10 - 6 * up, bx = hx + s * 30, by = hy + 6, i, fin = u01((f - 0.62) / 0.34);
  for (i = 0; i < 6; i++) { var q = u01((f - 0.18 - i * 0.06) / 0.42); if (q <= 0 || q >= 1) continue; var r = 6 + q * 100;      // 겹겹이 번지는 소리 물결
    g.globalAlpha = a * (1 - q); g.strokeStyle = BR.gdk; g.lineWidth = 6 * (1 - q) + 1.4; g.beginPath(); g.arc(bx, by, r, s > 0 ? -0.9 : PI - 0.9, s > 0 ? 0.9 : PI + 0.9); g.stroke(); g.strokeStyle = BR.gold; g.lineWidth = 3 * (1 - q) + 0.8; g.stroke(); }
  if (fin > 0) { var R = 20 + out(fin) * 150; g.globalAlpha = a * (1 - fin); g.strokeStyle = BR.gdk; g.lineWidth = 10; g.beginPath(); g.ellipse(x, y - 4, R, R * 0.42, 0, PI * 1.02, PI * 1.98); g.stroke(); g.strokeStyle = BR.gold; g.lineWidth = 6; g.stroke(); g.strokeStyle = BR.ihi; g.lineWidth = 2; g.stroke(); }      // 산을 넘는 큰 물결
  g.globalAlpha = a * (f < 0.7 ? 1 : 1 - u01((f - 0.7) / 0.1)); g.save(); g.translate(hx, hy); if (s < 0) g.scale(-1, 1); g.rotate(-0.15 - 0.1 * up); horn(g, p.big ? 1.75 : 1.6); g.restore();
  g.globalAlpha = 1;
} });
function boromir(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'boromir', own: 1,
    cast: function (c) { cast0(c, BR.gold, 'rise', 0.3, 3); c.sfx('charge'); },
    beat: function (c) {
      c.fx('boro_horn', { x: c.ux, y: c.uy, s: face(c), big: big, dur: 1.8 }); c.at(0.95, function () { c.fx('boro_mt', { x: c.ux, y: c.uy - 1.4, dur: 0.95 }); });
      c.at(0.3, function () { c.boom('wind').shake(0.18).light(c.ux, c.uy, 40, BR.gold, 0.6, 0.6); });
      c.at(1.15, function () { c.boom('shout').shake(big ? 0.34 : 0.26).flash(BR.gold, 0.16); c.who(true, function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: 13, w: 2, c: BR.gold, dur: 0.5 }); c.burst(x, y - 0.4, [BR.gold, BR.ihi], 3, { spd: 14, up: 26, life: 0.5, size: 2 }); }, 8); });
    } });
}
boromir('w_boromir', false); boromir('w_boromir_x', true);

// ───────── 타스의 브리엔느 · 긴 방패를 땅에 박고 (준비) 큰 칼이 둘레를 두 바퀴 가르고 (몰아치기) 칼을 세운 뒤 (숨) 등 뒤로 커다란 푸른 방패의 빛이 아군을 덮는다 (마지막) ─────────
var BN = { blue: '#2f5fae', bdk: '#101c3a', bhi: '#7aa8f0', gold: '#e8b848', gdk: '#6a4a10', steel: '#d8e0ec', sdk: '#2a3040', glow: '#a8d0ff' };
function kite(g, s) {      // 위가 둥글고 아래가 뾰족한 긴 방패 (테 · 몸 · 빛, 문양 없음)
  function P(m) { g.beginPath(); g.moveTo(-9 * s - m, -12 * s - m); g.quadraticCurveTo(0, -15 * s - m * 1.4, 9 * s + m, -12 * s - m); g.quadraticCurveTo(10 * s + m, 6 * s, 0, 20 * s + m * 1.6); g.quadraticCurveTo(-10 * s - m, 6 * s, -9 * s - m, -12 * s - m); g.fill(); }
  g.fillStyle = BN.gdk; P(2.4 * s); g.fillStyle = BN.gold; P(1.4 * s); g.fillStyle = BN.blue; P(0); g.fillStyle = BN.bhi; g.beginPath(); g.moveTo(-6 * s, -11 * s); g.quadraticCurveTo(-7 * s, 4 * s, -1 * s, 15 * s); g.lineTo(-3 * s, 2 * s); g.closePath(); g.fill();
}
X.kind('bri_oath', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), s = p.s, dn = out(u01(f / 0.16)), i, k, sw = u01((f - 0.2) / 0.3), fin = u01((f - 0.6) / 0.36), B = p.big ? 1.1 : 1;
  if (fin > 0) { g.globalAlpha = a * sin(PI * fin) * 0.45; g.save(); g.translate(x, y - 20 - 10 * out(fin)); kite(g, 3.2 * B * (0.8 + 0.2 * out(fin))); g.restore(); g.globalAlpha = a * sin(PI * fin) * 0.6; g.fillStyle = BN.glow; g.beginPath(); g.ellipse(x, y + 4, 40 * B + 30 * fin, (40 * B + 30 * fin) * 0.45, 0, 0, PI * 2); g.fill(); }      // 아군을 덮는 큰 방패의 빛
  g.globalAlpha = a; g.save(); g.translate(x + s * 14, y - 4 - 30 * (1 - dn)); kite(g, 1.5 * B); g.restore();      // 땅에 박는 방패
  if (dn >= 1 && f < 0.3) { g.globalAlpha = a * (1 - u01((f - 0.16) / 0.12)); g.strokeStyle = BN.steel; g.lineWidth = 2; g.beginPath(); g.ellipse(x + s * 14, y + 26, 24 * u01((f - 0.16) / 0.12) + 6, 6, 0, 0, PI * 2); g.stroke(); }
  if (sw > 0 && sw < 1) for (k = 0; k < 2; k++) { var e = u01(sw * 2 - k), R = (p.big ? 36 : 32) - k * 4; if (e <= 0 || e >= 1) continue;      // 둘레를 가르는 큰 칼 두 바퀴
    var a0 = -PI / 2 + e * PI * 2 * s; g.globalAlpha = a * (1 - e * 0.3);
    for (i = 0; i < 8; i++) { var an = a0 - s * i * 0.18; g.globalAlpha = a * (1 - i / 8) * 0.6; g.fillStyle = i ? BN.glow : W; frame(g, x, y - 8, an, function () { lens(g, R - 14 + i, R + 6 - i * 0.5, 3.4 - i * 0.3); g.fill(); }); }
    g.globalAlpha = a; frame(g, x, y - 8, a0, function () { g.fillStyle = BN.sdk; g.fillRect(4, -2.2, R + 4, 4.4); g.fillStyle = BN.steel; g.fillRect(5, -1.3, R + 2, 2.6); poly(g, [[R + 6, -2.2], [R + 12, 0], [R + 6, 2.2]]); g.fillStyle = BN.gold; g.fillRect(2, -5, 2.4, 10); }); }
  if (f >= 0.5 && f < 0.7) { g.globalAlpha = a * (1 - u01((f - 0.6) / 0.1)); g.save(); g.translate(x - s * 6, y - 8); g.fillStyle = BN.sdk; g.fillRect(-2.2, -34, 4.4, 34); g.fillStyle = BN.steel; g.fillRect(-1.3, -32, 2.6, 30); g.fillStyle = BN.gold; g.fillRect(-6, -2, 12, 3); g.fillRect(-1.4, 1, 2.8, 8); g.restore(); }      // 세운 칼
  g.globalAlpha = 1;
} });
function brienne(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'brienne', own: 1,
    cast: function (c) { cast0(c, BN.blue, 'sink', 0.3, 3); c.sfx('shieldSlam'); },
    beat: function (c) {
      c.fx('bri_oath', { x: c.ux, y: c.uy, s: face(c), big: big, dur: 1.8 });
      c.at(0.28, function () { c.boom('shieldSlam').shake(0.22).stop(0.05); });
      c.at(0.4, function () { c.sfx('whirl'); c.hits(function (x, y) { c.burst(x, y - 0.3, [BN.steel, W, BN.glow], 4, { spd: 70, up: 20, life: 0.35, size: 2 }); }, 6); }); c.at(0.66, function () { c.sfx('slash').shake(big ? 0.3 : 0.22).stop(0.05); });
      c.at(1.1, function () { c.boom('shieldUp').flash(BN.glow, 0.14).light(c.ux, c.uy, 44, BN.glow, 0.7, 0.5); c.who(true, function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: 13, w: 2, c: BN.glow, dur: 0.5 }); }, 8); });
    } });
}
brienne('w_brienne', false); brienne('w_brienne_x', true);

// ───────── 칼 드로고 · 해를 등진 말이 앞발을 들고 한 번 멈췄다가 (준비 · 숨) 적에게 뛰어들어 (몰아치기) 화면 너비의 큰 초승달 칼자국을 남긴다 (마지막) ─────────
var DR = { d: '#160c05', b: '#4a2c18', h: '#7a5030', m: '#0e0703', rim: '#ff8a3a', sun: '#ffb04a', sun2: '#ffe08a', gold: '#e8b040', steel: '#e4e8f0', sdk: '#2a2420', dust: '#c8a878' };
function leg(g, x0, y0, a1, a2, L, s, C) { var kx = x0 + cos(a1) * L, ky = y0 + sin(a1) * L, hx = kx + cos(a2) * L, hy = ky + sin(a2) * L; band(g, [[x0, y0], [kx, ky], [hx, hy]], 2.4 * s, 1.3 * s, C.d, C.b, 0, g.globalAlpha); g.fillStyle = C.d; blob(g, hx, hy, 1.7 * s, 1.2 * s); g.fill(); }
function horse(g, s, C, rear, run, ext) {      // 옆모습(+x)의 말: 곡선으로 나눈 몸 · 목 · 머리 · 귀 · 갈기 · 꼬리 · 마디 있는 다리 넷 (rear 앞발 들기 · run 달리기 · ext 목과 앞다리를 뻗기)
  var L = 6 * s, r1 = sin(run), r2 = sin(run + PI);
  g.save(); g.translate(-10 * s, 4 * s); g.rotate(-rear * 0.65); g.translate(10 * s, -4 * s);
  band(g, [[-12 * s, -2 * s], [-18 * s, 0], [-21 * s, 6 * s + r1 * s]], 1.6 * s, 3 * s, C.d, C.m, 0, g.globalAlpha);
  leg(g, -10 * s, 3 * s, PI / 2 + 0.5 * ext + 0.4 * r1, PI / 2 + 0.3 * ext + 0.2 * r1, L, s, C); leg(g, 7 * s, 3 * s, PI / 2 - 0.8 * ext - rear * 1.6 + 0.4 * r2, PI / 2 - 0.2 * ext + rear * 0.8, L, s, C);
  g.fillStyle = C.d; blob(g, 0, 0, 14 * s, 7.2 * s); g.fill(); g.fillStyle = C.b; blob(g, 0, 0, 12.6 * s, 6 * s); g.fill(); g.fillStyle = C.h; blob(g, -1 * s, -2.6 * s, 9 * s, 2 * s); g.fill();
  var nx = 15 + ext * 5, ny = -14 + ext * 5; band(g, [[8 * s, -2 * s], [(11 + ext * 3) * s, (-8 + ext * 3) * s], [nx * s, ny * s]], 5 * s, 3.4 * s, C.d, C.b, C.h, g.globalAlpha);
  band(g, [[6 * s, -5 * s], [(9 + ext * 3) * s, (-11 + ext * 3) * s], [(nx - 1) * s, (ny - 2) * s]], 1.2 * s, 2 * s, C.d, C.m, 0, g.globalAlpha);      // 갈기
  g.save(); g.translate(nx * s, ny * s); g.rotate(0.5 + ext * 0.3); g.fillStyle = C.d; g.beginPath(); g.moveTo(-3 * s, -3.4 * s); g.quadraticCurveTo(4 * s, -4 * s, 9 * s, -1.6 * s); g.quadraticCurveTo(11 * s, 1 * s, 9 * s, 2.6 * s); g.quadraticCurveTo(2 * s, 3.6 * s, -3 * s, 3 * s); g.fill();
  g.fillStyle = C.b; g.beginPath(); g.moveTo(-2 * s, -2.4 * s); g.quadraticCurveTo(4 * s, -3 * s, 8.2 * s, -1 * s); g.quadraticCurveTo(9.6 * s, 0.8 * s, 8 * s, 1.6 * s); g.quadraticCurveTo(2 * s, 2.4 * s, -2 * s, 2 * s); g.fill(); g.fillStyle = C.d; poly(g, [[-1 * s, -3 * s], [0, -6.4 * s], [1.6 * s, -3 * s]]); blob(g, 2.4 * s, -1 * s, 0.8 * s, 0.7 * s); g.fill(); g.restore();
  leg(g, -8 * s, 4 * s, PI / 2 + 0.6 * ext + 0.4 * r2, PI / 2 + 0.4 * ext + 0.2 * r2, L, s, C); leg(g, 9 * s, 3 * s, PI / 2 - 0.9 * ext - rear * 1.8 + 0.4 * r1, PI / 2 - 0.3 * ext + rear * 0.9, L, s, C);
  g.restore();
}
function arakh(g, R, w, a) { [[DR.sdk, 1.3], [DR.gold, 1.1], [DR.steel, 0.85], [W, 0.3]].forEach(function (k) { g.globalAlpha = a; g.fillStyle = k[0]; g.beginPath(); g.arc(0, 0, R, -PI * 0.85, PI * 0.15); g.arc(0, -w * k[1] * 0.6, R - w * k[1], PI * 0.15, -PI * 0.85, true); g.closePath(); g.fill(); }); }      // 큰 초승달 칼자국
X.kind('dro_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), s = p.s, q = out(u01((f - 0.3) / 0.2)), rear = f < 0.12 ? out(f / 0.12) : f < 0.3 ? 1 : (1 - q) * 0.6, ra = a * (1 - u01((f - 0.58) / 0.08)), S = p.big ? 1.45 : 1.3, i, hold = f > 0.1 && f < 0.3, sun = u01((f - 0.06) / 0.08) * (1 - u01((f - 0.28) / 0.06)), Cs = { d: DR.d, b: '#24150a', h: '#3a2414', m: DR.m };
  if (sun > 0) { var sx = x + s * 18, sy = y - 26; [[DR.rim, 46, 0.35], [DR.sun, 36, 0.7], [DR.sun2, 26, 0.9]].forEach(function (k) { g.globalAlpha = a * sun * k[2]; g.fillStyle = k[0]; blob(g, sx, sy, k[1], k[1]); g.fill(); }); }      // 등진 해
  if (f < 0.3) { g.globalAlpha = a * 0.5; g.fillStyle = DR.dust; for (i = 0; i < 4; i++) { blob(g, x - s * (6 + i * 8), y + 8 - i, 5 + i * 2, 3 + i); g.fill(); } }
  for (i = 2; i >= 0; i--) { if (i && !(q > 0 && q < 1)) continue; var qi = u01(q - i * 0.12), gx = x + s * 16 * (1 - qi) + (t[0] - x - s * 16) * qi, gy = y - 2 + (t[1] - y) * qi - sin(PI * qi) * 26;
    g.save(); g.translate(gx, gy); if (s < 0) g.scale(-1, 1); g.globalAlpha = ra * (i ? 0.25 : hold ? 0.9 : 0.6); g.save(); g.scale(1.06, 1.06); horse(g, S, { d: DR.rim, b: DR.rim, h: DR.rim, m: DR.rim }, rear, f * 30, q > 0 && q < 1 ? 1 : 0); g.restore();
    g.globalAlpha = ra * (i ? 0.3 : 1); horse(g, S, hold ? Cs : DR, rear, f * 30, q > 0 && q < 1 ? 1 : 0);
    g.fillStyle = DR.d; g.save(); g.rotate(-rear * 0.65); poly(g, [[-3 * S, -5 * S], [3 * S, -5 * S], [2 * S, -15 * S], [-3 * S, -15 * S]]); blob(g, 0, -18 * S, 3 * S, 3.2 * S); g.fill(); band(g, [[-2 * S, -18 * S], [-6 * S, -12 * S], [-8 * S, -4 * S]], 1.2 * S, 0.8 * S, DR.d, DR.d, 0, g.globalAlpha);      // 탄 이의 그림자와 휜 칼
    g.translate(2 * S, -14 * S); g.rotate(-1.2); g.fillRect(0, -0.8 * S, 6 * S, 1.6 * S); g.beginPath(); g.arc(12 * S, 3 * S, 7 * S, -PI * 0.8, -PI * 0.1); g.arc(12 * S, 5 * S, 6 * S, -PI * 0.15, -PI * 0.85, true); g.fill(); g.restore(); g.restore(); }
  var e = u01((f - 0.56) / 0.14), fa = 1 - u01((f - 0.84) / 0.16); if (e > 0) { var Ra = (p.big ? 74 : 66) * (0.6 + 0.4 * out(e)); g.save(); g.translate(t[0], t[1] - 8); g.rotate(s * (0.3 + e * 0.4)); if (s < 0) g.scale(-1, 1); g.translate(-Ra * cos(-0.35 * PI) + 6, -Ra * sin(-0.35 * PI) - 6); arakh(g, Ra, p.big ? 15 : 13, a * fa); g.restore(); }      // 칼자국의 가운데가 맞은 이를 지나간다
  g.globalAlpha = 1;
} });
function drogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'drogo', own: 1,
    cast: function (c) { cast0(c, DR.rim, 'back', 0.2, 4); c.sfx('charge'); var T = tgt(c); c.fx('dro_ride', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, dur: 1.8 }); c.at(0.2, function () { c.sfx('shout'); }); },
    beat: function (c) {
      var T = tgt(c);
      c.at(0.6, function () { c.boom('punch').shake(0.24).stop(0.05).light(T.x, T.y, 30, DR.rim, 0.6, 0.2); c.burst(T.x, T.y, [DR.dust, DR.b], 6, { spd: 60, up: 40, life: 0.5, grav: 140, size: 2 }); });
      c.at(1.05, function () { c.boom('slash').sfx('crit').shake(big ? 0.42 : 0.32).stop(0.08).flash(DR.gold, 0.18).light(T.x, T.y - 0.5, 48, DR.gold, 0.85, 0.3); });
    } });
}
drogo('w_drogo', false); drogo('w_drogo_x', true);

// ───────── 오베린 마르텔 · 긴 창을 원반처럼 빙글 돌리고 (준비) 줄을 따라 쉴 새 없이 찌르며 독방울을 뿌리고 (몰아치기) 멈춘 뒤 (숨) 똬리를 푼 굵은 독사가 줄 전체를 덮으며 솟아 입을 크게 벌린다 (마지막) ─────────
var OB = { gn: '#3aa84a', gdk: '#0b3418', ghi: '#a8f070', belly: '#e8d890', eye: '#ffd24a', shaft: '#8a5a2a', tip: '#e8ecf4', poi: '#7aff6a', fang: '#ffffff', mouth: '#c8385a', tongue: '#ff4a6a' };
function vhead(g, s, op) {      // 옆모습의 독사 머리: 위아래 턱의 곡선 · 입 안 · 송곳니 둘 · 갈라진 혀 · 눈
  function jaw(sg, w) { g.beginPath(); g.moveTo(-2 * s, -sg * 4 * s); g.quadraticCurveTo(10 * s, -sg * (7 + w) * s, 22 * s, -sg * 2 * s); g.quadraticCurveTo(23 * s, sg * 0.6 * s, 20 * s, sg * 1 * s); g.quadraticCurveTo(9 * s, sg * 1.4 * s, -2 * s, sg * 2 * s); g.closePath(); g.fill(); }
  g.fillStyle = OB.mouth; poly(g, [[0, 0], [cos(-op * 0.5) * 20 * s, sin(-op * 0.5) * 20 * s], [cos(op * 0.5) * 18 * s, sin(op * 0.5) * 18 * s]]);
  band(g, [[2 * s, 0], [14 * s, sin(f0) * 2 * s], [24 * s, -1 * s]], 0.8 * s, 0.6 * s, OB.tongue, OB.tongue, 0, g.globalAlpha); g.fillStyle = OB.tongue; poly(g, [[23 * s, -1 * s], [28 * s, -3.6 * s], [25 * s, -0.6 * s], [28 * s, 2 * s]]);
  g.save(); g.rotate(op * 0.5); g.fillStyle = OB.gdk; g.save(); g.scale(1.1, 1.3); jaw(-1, 1); g.restore(); g.fillStyle = OB.belly; jaw(-1, 1); g.fillStyle = OB.gdk; g.fillRect(0, 1.4 * s, 18 * s, 0.6 * s); g.restore();      // 아래턱
  g.save(); g.rotate(-op * 0.5); g.fillStyle = OB.gdk; g.save(); g.scale(1.08, 1.2); jaw(1, 3); g.restore(); g.fillStyle = OB.gn; jaw(1, 3); g.fillStyle = OB.ghi; blob(g, 8 * s, -6 * s, 6 * s, 1.3 * s); g.fill();      // 위턱
  g.fillStyle = OB.fang; [16, 12].forEach(function (fx) { poly(g, [[fx * s, 0.6 * s], [(fx + 1.4) * s, 7 * s], [(fx + 2.4) * s, 0.6 * s]]); });
  g.fillStyle = OB.eye; blob(g, 5 * s, -5 * s, 2.4 * s, 1.8 * s); g.fill(); g.fillStyle = K; g.fillRect(4.6 * s, -6.6 * s, 0.9 * s, 3.2 * s); g.restore();
  g.fillStyle = OB.gdk; blob(g, -3 * s, 0, 6.4 * s, 6 * s); g.fill(); g.fillStyle = OB.gn; blob(g, -3 * s, 0, 5.2 * s, 4.8 * s); g.fill();
}
var f0 = 0;
X.kind('obe_viper', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), L = p.len, i, fin = u01((f - 0.5) / 0.24), fa = 1 - u01((f - 0.86) / 0.14), Bs = p.big ? 1.15 : 1; f0 = f * 40;
  frame(g, x, y - 8, p.a, function () {
    if (f < 0.22) { var sp = f * 40; for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.25 : 1); g.save(); g.translate(8, -6); g.rotate(sp - i * 0.5); g.fillStyle = K; g.fillRect(-20, -1.3, 40, 2.6); g.fillStyle = OB.shaft; g.fillRect(-19, -0.6, 38, 1.2); g.fillStyle = OB.tip; poly(g, [[20, -2.6], [28, 0], [20, 2.6]]); g.restore(); } }      // 원반처럼 도는 창
    if (f >= 0.2 && f < 0.5) { var q = ((f - 0.2) * 9) % 1, ext = L * (0.3 + 0.7 * u01((f - 0.2) / 0.3)) * sin(PI * q);      // 쉴 새 없는 찌르기
      g.globalAlpha = a; g.fillStyle = K; g.fillRect(ext - 34, -1.3, 34, 2.6); g.fillStyle = OB.shaft; g.fillRect(ext - 33, -0.6, 33, 1.2); g.fillStyle = K; poly(g, [[ext - 1, -3.6], [ext + 10, 0], [ext - 1, 3.6]]); g.fillStyle = OB.tip; poly(g, [[ext, -2.4], [ext + 8, 0], [ext, 2.4]]);
      for (i = 0; i < 6; i++) { var d = (i / 6) * L, h = ((f * 3 + i * 0.37) % 1); g.globalAlpha = a * (1 - h); g.fillStyle = OB.poi; blob(g, d, h * 10, 1.8, 2.4); g.fill(); } }
    if (fin > 0) { var P = [], n = 18, hd = L * out(fin), lift = out(u01((f - 0.62) / 0.12)), op = lift * 1.25;      // 똬리를 풀며 솟는 굵은 독사
      if (fin < 1) { g.globalAlpha = a * (1 - fin); g.strokeStyle = OB.gdk; g.lineWidth = 12 * Bs; g.beginPath(); g.ellipse(0, 4, 14 * (1 - fin) + 4, 6 * (1 - fin) + 2, 0, 0, PI * 2); g.stroke(); g.strokeStyle = OB.gn; g.lineWidth = 9 * Bs; g.stroke(); }
      for (i = 0; i <= n; i++) { var u = i / n, ux = u * hd; P.push([ux, sin(ux * 0.1 - f * 8) * 8 * (1 - u) - Math.pow(u, 3) * lift * 30]); }
      band(g, P, 3 * Bs, 13 * Bs, OB.gdk, OB.gn, OB.ghi, a * fa); g.fillStyle = OB.gdk; for (i = 2; i < n - 1; i += 2) { g.globalAlpha = a * fa; poly(g, [[P[i][0] - 2.4, P[i][1]], [P[i][0], P[i][1] - 2 * Bs], [P[i][0] + 2.4, P[i][1]], [P[i][0], P[i][1] + 2 * Bs]]); }
      var H = P[n], Hp = P[n - 1]; g.globalAlpha = a * fa; g.save(); g.translate(H[0] + 2, H[1]); g.rotate(Math.atan2(H[1] - Hp[1], H[0] - Hp[0]) * 0.5 - lift * 0.15); vhead(g, (p.big ? 1.45 : 1.3), op); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function oberyn(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16 + 8;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'oberyn', own: 1,
    cast: function (c) { cast0(c, OB.gn, 'back', 0.2, 3); c.sfx('whirl'); c.fx('obe_viper', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('slash').shake(0.2).stop(0.04); c.hits(function (x, y) { c.burst(x, y - 0.3, [OB.poi, OB.ghi, W], 3, { spd: 60, up: 20, life: 0.4, size: 2 }); }, 6);
      for (var i = 0; i < 4; i++) c.at(0.05 + i * 0.12, function () { c.sfx('slash'); });
      c.at(1.15, function () { c.boom('poison').shake(big ? 0.34 : 0.26).stop(0.06).flash(OB.gn, 0.14); c.hits(function (x, y) { c.burst(x, y - 0.4, [OB.poi, OB.gn, OB.gdk], 4, { spd: 30, up: 24, life: 0.6, size: 2 }); }, 6); });
    } });
}
oberyn('w_oberyn', false); oberyn('w_oberyn_x', true);

// ───────── 프로도 · 온 화면이 잿빛으로 가라앉고 (준비) 큰 반지 하나가 천천히 돌며 내려와 (몰아치기 · 숨) 땅에 닿는 순간 금빛 고리가 크게 번진다 (마지막). 반지 안쪽의 불빛 띠에는 글자가 없다 ─────────
var FR = { gold: '#ffc83a', gdk: '#6a3e06', ghi: '#fff4c0', fire: '#ff6a2a', ash: '#3a3a44', smoke: '#1a1028' };
X.kind('fro_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.12), i, ash = out(u01(f / 0.2)) * (1 - u01((f - 0.86) / 0.14)), dn = u01((f - 0.12) / 0.56), hit = u01((f - 0.68) / 0.3), R = p.big ? 28 : 24, cy = y - 70 * (1 - out(dn)) - 4, spin = V.calmN ? 0.4 : f * 7, tl = 0.18 + 0.32 * Math.abs(cos(spin));
  g.globalAlpha = 0.5 * ash; g.fillStyle = FR.ash; g.fillRect(x - 260, y - 200, 520, 400);      // 잿빛으로 가라앉는 화면
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var an = hs(i, p.sd) * PI * 2 + f * 2, d = 40 + hs(i + 3, p.sd) * 40 - dn * 20; g.globalAlpha = a * 0.35 * (1 - hit); g.fillStyle = FR.smoke; blob(g, x + cos(an) * d, cy + sin(an) * d * 0.5, 10, 7); g.fill(); }
  if (hit > 0) for (i = 0; i < 3; i++) { var q = u01(hit * 1.4 - i * 0.18); if (q <= 0 || q >= 1) continue; var Rr = R + q * 110; g.globalAlpha = a * (1 - q); g.strokeStyle = FR.gdk; g.lineWidth = 7 * (1 - q) + 2; g.beginPath(); g.ellipse(x, y + 2, Rr, Rr * 0.4, 0, 0, PI * 2); g.stroke(); g.strokeStyle = FR.gold; g.lineWidth = 4 * (1 - q) + 1; g.stroke(); g.strokeStyle = FR.ghi; g.lineWidth = 1.2; g.stroke(); }      // 땅에 닿아 번지는 금빛 고리
  var ra = a * (1 - u01((f - 0.88) / 0.12)); g.globalAlpha = ra * 0.3; g.fillStyle = FR.fire; g.beginPath(); g.ellipse(x, cy, R + 10, (R + 10) * tl + 5, 0, 0, PI * 2); g.fill();
  [[FR.gdk, 9], [FR.gold, 6.4]].forEach(function (k) { g.globalAlpha = ra; g.strokeStyle = k[0]; g.lineWidth = k[1]; g.beginPath(); g.ellipse(x, cy, R, R * tl, 0, 0, PI * 2); g.stroke(); });      // 천천히 도는 큰 반지
  g.globalAlpha = ra * (0.6 + 0.4 * sin(f * 20)); g.strokeStyle = FR.fire; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, cy + 1, R - 2.6, (R - 2.6) * tl, 0, 0.2, PI - 0.2); g.stroke();      // 안쪽의 불빛 띠
  g.globalAlpha = ra; g.strokeStyle = FR.ghi; g.lineWidth = 1.8; g.beginPath(); g.ellipse(x, cy - 1.6, R, R * tl, 0, PI * 1.1, PI * 1.85); g.stroke();
  g.fillStyle = FR.ghi; for (i = 0; i < 3; i++) frame(g, x + cos(spin + i * 2.1) * R, cy + sin(spin + i * 2.1) * R * tl, i, function () { lens(g, -4, 4, 1); g.fill(); });
  g.globalAlpha = 1;
} });
function frodo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frodo', own: 1,
    cast: function (c) { cast0(c, FR.gold, 'sink', 0.3, 2); c.sfx('dark'); c.fx('fro_ring', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: 2 }); },
    beat: function (c) {
      c.boom('dark').shake(0.16); c.hits(function (x, y) { c.burst(x, y - 0.3, [FR.smoke, FR.gold], 3, { spd: 40, up: 20, life: 0.5, size: 2 }); }, 6);
      c.at(1.05, function () { c.boom('quakeHit').sfx('star').shake(big ? 0.34 : 0.26).flash(FR.gold, 0.18).light(c.o[0], c.o[1], 48, FR.gold, 0.8, 0.5); });
    } });
}
frodo('w_frodo', false); frodo('w_frodo_x', true);

// ───────── 가모라 · 접힌 칼이 마디마디 펼쳐지고 (준비) 적을 세 번 엇갈려 베고 (몰아치기) 멈춘 뒤 (숨) 화면을 비스듬히 가르는 칼자국 속에 별빛 하늘이 열린다 (마지막) ─────────
var GM = { steel: '#dce4f0', sdk: '#1e2430', shi: '#ffffff', gn: '#5ad48a', neb: '#2a0e4a', pink: '#ff6ad0', cyan: '#6ae0ff', gold: '#ffd24a' };
X.kind('gam_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), s = p.s, i, un = out(u01(f / 0.16)), fin = u01((f - 0.56) / 0.18), fa = 1 - u01((f - 0.84) / 0.16), B = p.big ? 1.15 : 1;
  if (f < 0.5) { g.globalAlpha = a * (1 - u01((f - 0.42) / 0.08)); frame(g, x + s * 6, y - 14, s > 0 ? -0.9 : PI + 0.9, function () { g.fillStyle = GM.sdk; g.fillRect(-8, -1.6, 9, 3.2);      // 마디마디 펼쳐지는 칼
      for (i = 0; i < 3; i++) { var e = u01(un * 3 - i); if (e <= 0) continue; g.save(); g.translate(1 + i * 11, 0); g.rotate((1 - e) * (i % 2 ? 2.6 : -2.6)); g.fillStyle = GM.sdk; poly(g, [[0, -3], [11, -2.4], [11, 2.4], [0, 3]]); g.fillStyle = GM.steel; poly(g, [[0.6, -2], [10.6, -1.6], [10.6, 1], [0.6, 1.2]]); if (i === 2) { g.fillStyle = GM.sdk; poly(g, [[11, -2.4], [17, 0], [11, 2.4]]); g.fillStyle = GM.steel; poly(g, [[11, -1.6], [15.4, 0], [11, 1]]); } g.restore(); } }); }
  if (f > 0.18 && f < 0.5) for (i = 0; i < 3; i++) { var q = u01((f - 0.18 - i * 0.08) / 0.1); if (q <= 0 || q >= 1) continue;      // 세 번 엇갈려 베기
    g.globalAlpha = a * sin(PI * q); frame(g, t[0], t[1] - 10, [0.7, -0.7, 0.1][i] + (s < 0 ? PI : 0), function () { g.fillStyle = GM.gn; lens(g, -26 + 52 * q - 18, -26 + 52 * q + 8, 4.2); g.fill(); g.fillStyle = W; lens(g, -26 + 52 * q - 14, -26 + 52 * q + 6, 1.6); g.fill(); }); }
  if (fin > 0) { var Lh = 120 * out(fin), an = s > 0 ? -0.5 : PI + 0.5, w = 13 * B;      // 별빛 하늘이 열리는 칼자국
    frame(g, t[0], t[1] - 12, an, function () { g.globalAlpha = a * fa * 0.45; g.fillStyle = GM.pink; lens(g, -Lh, Lh, w * 1.5); g.fill(); g.globalAlpha = a * fa; g.fillStyle = GM.sdk; lens(g, -Lh, Lh, w * 1.08); g.fill(); g.fillStyle = GM.neb; lens(g, -Lh, Lh, w); g.fill(); g.fillStyle = GM.pink; g.globalAlpha = a * fa * 0.6; lens(g, -Lh * 0.7, Lh * 0.5, w * 0.5); g.fill(); g.fillStyle = GM.cyan; g.globalAlpha = a * fa * 0.5; lens(g, -Lh * 0.3, Lh * 0.8, w * 0.3); g.fill();
      g.globalAlpha = a * fa; for (i = 0; i < (p.lean ? 6 : 16); i++) { var sx = (hs(i, p.sd) - 0.5) * 2 * Lh * 0.85, sy = (hs(i + 4, p.sd) - 0.5) * w * 1.2 * (1 - Math.abs(sx) / Lh), r = 0.8 + hs(i + 8, p.sd) * 1.8; g.fillStyle = i % 4 ? W : GM.gold; g.fillRect(sx - r, sy - 0.4, r * 2, 0.8); g.fillRect(sx - 0.4, sy - r, 0.8, r * 2); }
      g.fillStyle = W; lens(g, -Lh, Lh, 1.2); g.fill(); }); }
  g.globalAlpha = 1;
} });
function gamora(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gamora', own: 1,
    cast: function (c) { cast0(c, GM.gn, 'back', 0.2, 3); c.sfx('sword'); var T = tgt(c); c.fx('gam_blade', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      var T = tgt(c);
      c.boom('slash').shake(0.2).stop(0.04); [0.12, 0.26].forEach(function (d) { c.at(d, function () { c.sfx('slash'); }); });
      c.at(0.72, function () { c.boom('crit').sfx('star').shake(big ? 0.38 : 0.28).stop(0.08).flash(GM.pink, 0.16).light(T.x, T.y - 0.5, 44, GM.pink, 0.8, 0.4); });
    } });
}
gamora('w_gamora', false); gamora('w_gamora_x', true);

// ───────── 발키리 · 화면 너비의 날개를 펴고 (준비) 목과 앞다리를 뻗고 달리는 하얀 말이 줄을 따라 내리꽂히고 (몰아치기) 날개를 접었다가 (숨) 크게 펼치며 깃털이 흩날린다 (마지막). 각성은 언니들의 대열이 곁을 난다 ─────────
var VK = { white: '#f8f8ff', wdk: '#3a4058', wmid: '#c8d0e4', mane: '#f0e0a8', gold: '#ffd24a', glow: '#bfe4ff', sh: '#1e2030' }, VC = { d: VK.wdk, b: VK.white, h: '#e4e8f4', m: VK.mane };
function wing(g, s, open) {      // 깃털 세 줄의 큰 날개 (어깨에서 뒤 위로)
  var rows = [[30, 8, 8], [22, 6, 7], [13, 4, 6]], i;
  rows.forEach(function (R, k) { for (i = 0; i < R[2]; i++) { var an = PI + 0.08 + (1 - open) * 0.5 + i * (0.06 + 0.1 * open) - k * 0.1, L = (R[0] + i * 2) * s * (0.55 + 0.45 * open);      // 뒤 수평에서 위로 부채처럼
      frame(g, 0, 0, an, function () { g.fillStyle = VK.wdk; lens(g, 2 * s, L + 1.4 * s, R[1] * 0.4 * s + 0.7 * s); g.fill(); g.fillStyle = k ? VK.white : VK.wmid; lens(g, 2.4 * s, L, R[1] * 0.4 * s); g.fill(); }); } });
}
function steed(g, s, open, run) {      // 날개 · 달리는 하얀 말 · 창을 든 이의 윤곽 (얼굴 없음)
  g.save(); g.translate(-2 * s, -5 * s); g.scale(-1, 1); g.globalAlpha *= 0.85; wing(g, s * 1.25, open * 0.8); g.restore();
  horse(g, s, VC, 0, run, 1);
  g.fillStyle = VK.sh; poly(g, [[-3 * s, -5 * s], [3 * s, -5 * s], [2 * s, -15 * s], [-2 * s, -15 * s]]); blob(g, 0, -18 * s, 2.8 * s, 3 * s); g.fill();
  g.save(); g.translate(1 * s, -12 * s); g.rotate(-0.25); g.fillRect(-6 * s, -0.6 * s, 30 * s, 1.2 * s); g.fillStyle = VK.gold; poly(g, [[24 * s, -1.8 * s], [30 * s, 0], [24 * s, 1.8 * s]]); g.restore();
  g.save(); g.translate(-2 * s, -5 * s); wing(g, s * 1.25, open); g.restore();
}
X.kind('val_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.18) / 0.22)), Lr = p.len * 0.8, px = x + c * Lr * q, py = y - 6 + sn * Lr * q - sin(PI * q) * 10, s = c < -0.1 ? -1 : 1, open = f < 0.18 ? out(f / 0.18) : f < 0.4 ? 0.3 : f < 0.52 ? 0.15 : out(u01((f - 0.52) / 0.12)), S = p.big ? 1.3 : 1.2, fin = u01((f - 0.52) / 0.4), i, k;
  if (q > 0 && q < 1) for (i = 0; i < (p.lean ? 3 : 8); i++) { var qq = u01(q - i * 0.06), fx2 = x + c * Lr * qq, fy = y - 6 + sn * Lr * qq; g.globalAlpha = a * 0.6 * (1 - i / 8); g.fillStyle = VK.white; frame(g, fx2, fy - 10 + (i % 2 ? 6 : -6), i, function () { lens(g, -4, 4, 1.6); g.fill(); }); }      // 깃털 자취
  if (p.big && f > 0.16 && f < 0.5) for (k = -1; k <= 1; k += 2) { g.globalAlpha = a * 0.3; g.save(); g.translate(px - c * 18, py + k * 18); if (s < 0) g.scale(-1, 1); steed(g, S * 0.7, open, f * 40); g.restore(); }      // 언니들의 대열
  if (fin > 0 && !p.lean) for (i = 0; i < 16; i++) { var an = hs(i, p.sd) * PI * 2, d = out(fin) * (30 + hs(i + 3, p.sd) * 60); g.globalAlpha = a * (1 - fin); g.fillStyle = i % 3 ? VK.white : VK.gold; frame(g, px + cos(an) * d, py - 14 + sin(an) * d * 0.6 + fin * fin * 20, an + fin * 6, function () { lens(g, -5, 5, 1.8); g.fill(); }); }
  if (fin > 0) { g.globalAlpha = a * (1 - fin) * 0.45; g.fillStyle = VK.glow; blob(g, px, py - 16, 40 + 40 * fin, 24 + 18 * fin); g.fill(); }
  g.globalAlpha = a * (1 - u01((f - 0.86) / 0.14)); g.save(); g.translate(px, py); if (s < 0) g.scale(-1, 1); steed(g, S * (1 + 0.15 * fin), open, V.calmN ? 0 : f * 40); g.restore();
  g.globalAlpha = 1;
} });
function valkyrie(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'valkyrie', own: 1,
    cast: function (c) { cast0(c, VK.glow, 'rise', 0.2, 3); c.sfx('wind'); c.fx('val_dive', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, VK.white, 0.4, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [VK.white, VK.gold, VK.glow], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6);
      c.at(0.95, function () { c.boom('holy').shake(0.2).flash(VK.glow, 0.15).light(c.ux, c.uy, 44, VK.glow, 0.7, 0.4); });
    } });
}
valkyrie('w_valkyrie', false); valkyrie('w_valkyrie_x', true);

// ───────── 해그리드 · 옆에 수레를 단 오토바이의 앞불이 켜지고 (준비) 줄을 따라 떠서 달리며 골드를 떨어뜨리고 (몰아치기) 끝에서 앞바퀴를 들었다가 (숨) 큰 연기 구름이 터진다 (마지막). 각성은 분홍 불꽃이 튄다 ─────────
var HG = { body: '#2a2e3a', bhi: '#8a94a8', chrome: '#dce4f0', side: '#4a5a3a', shi: '#7a8a5a', tire: '#14141a', lamp: '#fff2a0', smoke: '#c8c4bc', sdk: '#6a6660', gold: '#ffd24a', pink: '#ff7ad0', sh: '#2a1e18' };
function bike(g, s, rise) {      // 옆모습(+x)의 오토바이와 옆 수레, 큰 사람의 그림자 (얼굴 없음)
  g.save(); g.rotate(-rise * 0.35);
  [[-11, 6], [11, 6]].forEach(function (w) { g.fillStyle = HG.tire; blob(g, w[0] * s, w[1] * s, 5.6 * s, 5.6 * s); g.fill(); g.fillStyle = HG.chrome; blob(g, w[0] * s, w[1] * s, 2.8 * s, 2.8 * s); g.fill(); g.fillStyle = HG.tire; blob(g, w[0] * s, w[1] * s, 1.2 * s, 1.2 * s); g.fill(); });
  g.fillStyle = HG.side; blob(g, -4 * s, 3 * s, 10 * s, 4.4 * s); g.fill(); g.fillStyle = HG.shi; blob(g, -5 * s, 1.6 * s, 7 * s, 1.6 * s); g.fill();      // 옆 수레
  g.fillStyle = HG.body; poly(g, [[-12 * s, 1 * s], [8 * s, -2 * s], [13 * s, 3 * s], [-8 * s, 5 * s]]); g.fillStyle = HG.bhi; poly(g, [[-6 * s, -1 * s], [6 * s, -2.6 * s], [8 * s, -0.6 * s], [-4 * s, 1 * s]]);
  g.fillStyle = HG.chrome; g.fillRect(8 * s, -8 * s, 1.4 * s, 8 * s); g.fillRect(6 * s, -9 * s, 6 * s, 1.2 * s); g.fillStyle = HG.lamp; blob(g, 13 * s, -3 * s, 2 * s, 2 * s); g.fill(); g.fillStyle = HG.chrome; g.fillRect(-15 * s, 3 * s, 6 * s, 1.6 * s);
  band(g, [[-4 * s, -12 * s], [-12 * s, -8 * s], [-17 * s, -3 * s]], 3 * s, 5 * s, HG.sh, HG.sh, 0, g.globalAlpha); g.fillStyle = HG.sh; poly(g, [[-7 * s, -2 * s], [5 * s, -2 * s], [6 * s, -14 * s], [-7 * s, -15 * s]]); blob(g, -1 * s, -13 * s, 7.6 * s, 5 * s); g.fill();
  var P = [], k; for (k = 0; k < 14; k++) { var an = k * PI / 7, r = (k % 2 ? 7.4 : 5.6) * s; P.push([1 * s + cos(an) * r, -21 * s + sin(an) * r * 0.9]); } poly(g, P); band(g, [[3 * s, -12 * s], [8 * s, -8 * s], [10 * s, -9 * s]], 2.2 * s, 1.8 * s, HG.sh, HG.sh, 0, g.globalAlpha)      // 큰 몸과 덥수룩한 머리의 그림자
  g.restore();
}
X.kind('hag_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.16) / 0.3)) * 0.8, px = x + c * p.len * q, py = y - 6 + sn * p.len * q - 8 * sin(PI * q), s = c < -0.1 ? -1 : 1, rise = u01((f - 0.46) / 0.08) * (1 - u01((f - 0.6) / 0.1)), S = p.big ? 1.6 : 1.45, fin = u01((f - 0.56) / 0.36), i;
  for (i = 0; i < (p.lean ? 4 : 10); i++) { var u = u01(q - i * 0.05); if (u <= 0 || q >= 1 && i > 6) continue; var sx = x + c * p.len * u, sy = y - 6 + sn * p.len * u, h = u01((f - 0.16 - i * 0.02) * 3);      // 연기 자취와 떨어지는 골드
    g.globalAlpha = a * 0.5 * (1 - h * 0.6); g.fillStyle = HG.smoke; blob(g, sx - c * 14 * s, sy + 2 - h * 6, 4 + h * 6, 3 + h * 4); g.fill(); if (i % 3 === 0) { g.globalAlpha = a * (1 - h); g.fillStyle = HG.gold; blob(g, sx, sy - 4 + h * 14, 2, 2); g.fill(); } }
  if (f < 0.3) { g.globalAlpha = a * 0.5 * sin(PI * u01(f / 0.3)); g.fillStyle = HG.lamp; frame(g, px + s * 18, py - 4, s > 0 ? 0 : PI, function () { g.beginPath(); g.moveTo(0, 0); g.lineTo(60, -14); g.lineTo(60, 14); g.closePath(); g.fill(); }); }      // 앞불
  if (fin > 0) for (i = 0; i < (p.lean ? 4 : 9); i++) { var an = (i / 9) * PI * 2, d = out(fin) * (18 + hs(i, p.sd) * 24), r = (8 + hs(i + 3, p.sd) * 8) * (0.6 + fin); g.globalAlpha = a * (1 - fin) * 0.9; g.fillStyle = HG.sdk; blob(g, px + cos(an) * d, py - 6 + sin(an) * d * 0.6 - fin * 10, r + 1.4, r * 0.8 + 1.4); g.fill(); g.fillStyle = HG.smoke; blob(g, px + cos(an) * d - 1, py - 7 + sin(an) * d * 0.6 - fin * 10, r, r * 0.8); g.fill(); }      // 큰 연기 구름
  if (fin > 0 && p.big) for (i = 0; i < 8; i++) { var an2 = hs(i + 9, p.sd) * PI * 2, d2 = out(fin) * 50; g.globalAlpha = a * (1 - fin); g.fillStyle = HG.pink; frame(g, px + cos(an2) * d2, py - 10 + sin(an2) * d2 * 0.6, an2, function () { lens(g, -6, 6, 1.6); g.fill(); }); }
  g.globalAlpha = a * (1 - u01((f - 0.7) / 0.14)); g.save(); g.translate(px, py); if (s < 0) g.scale(-1, 1); bike(g, S, rise); g.restore();
  g.globalAlpha = 1;
} });
function hagrid(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'hagrid', own: 1,
    cast: function (c) { cast0(c, HG.lamp, 'back', 0.2, 3); c.sfx('charge'); c.fx('hag_ride', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('quakeHit').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [HG.smoke, HG.gold, HG.chrome], 4, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6);
      c.at(0.2, function () { c.sfx('coinTick'); }); c.at(0.75, function () { c.sfx('coinLand'); });
      c.at(1.02, function () { c.boom('boom').shake(big ? 0.34 : 0.26).flash(big ? HG.pink : HG.smoke, 0.12); });
    } });
}
hagrid('w_hagrid', false); hagrid('w_hagrid_x', true);

// ───────── 오코예 · 비브라늄 창을 한 바퀴 돌려 겨누고 (준비) 보랏빛 자취를 끌며 줄을 뚫고 달린 뒤 (몰아치기) 멈춰 서서 (숨) 창을 땅에 세워 박자 보랏빛 울림이 크게 번진다 (마지막) ─────────
var OK = { shaft: '#5a6070', shi: '#c8d4e8', sdk: '#14161e', tip: '#e8f0ff', vib: '#9a6aff', vhi: '#e0d0ff', red: '#c8241e', wrap: '#7a1a14', dust: '#c8a878' };
function vspear(g, L) {      // +x 로 누운 비브라늄 창: 감은 손잡이 · 쇠 자루 · 잎 모양 날 (세 겹)
  g.fillStyle = OK.sdk; g.fillRect(-L / 2, -1.6, L, 3.2); g.fillStyle = OK.shaft; g.fillRect(-L / 2 + 0.6, -0.9, L - 1.2, 1.8); g.fillStyle = OK.shi; g.fillRect(-L / 2 + 1, -0.9, L - 2, 0.6);
  g.fillStyle = OK.wrap; g.fillRect(-6, -2, 12, 4); g.fillStyle = OK.red; for (var i = 0; i < 4; i++) g.fillRect(-5 + i * 3, -2, 1.4, 4);
  g.fillStyle = OK.sdk; poly(g, [[L / 2 - 2, -4.4], [L / 2 + 16, 0], [L / 2 - 2, 4.4], [L / 2 + 1, 0]]); g.fillStyle = OK.tip; poly(g, [[L / 2 - 0.6, -3.2], [L / 2 + 13, 0], [L / 2 - 0.6, 3.2], [L / 2 + 1.6, 0]]); g.fillStyle = OK.vhi; g.fillRect(L / 2 + 1, -0.4, 9, 0.8);
}
X.kind('oko_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.16) / 0.24)), px = x + c * p.len * q, py = y - 8 + sn * p.len * q, fin = u01((f - 0.5) / 0.4), L = p.big ? 46 : 40, i, k; q *= 0.72; px = x + c * p.len * q; py = y - 8 + sn * p.len * q;
  if (q > 0) { g.globalAlpha = a * (1 - u01((f - 0.45) / 0.3)) * 0.6; frame(g, x, y - 8, p.a, function () { g.fillStyle = OK.vib; lens(g, 0, p.len * q / 0.72 + 10, 6); g.fill(); g.fillStyle = OK.vhi; lens(g, p.len * q * 0.3, p.len * q + 8, 2); g.fill(); }); }      // 보랏빛 자취
  if (fin <= 0) { g.globalAlpha = a; frame(g, px, py, f < 0.16 ? p.a + (1 - out(f / 0.16)) * PI * 2 : p.a, function () { vspear(g, L); }); }
  else { var up = out(u01(fin / 0.2)), sx = x + c * p.len * 0.72, sy = y + 4 + sn * p.len * 0.72;      // 땅에 세워 박은 창과 보랏빛 울림
    for (k = 0; k < 3; k++) { var r = u01(fin * 1.2 - k * 0.15); if (r <= 0 || r >= 1) continue; var R = 10 + r * (p.big ? 76 : 64); g.globalAlpha = a * (1 - r) * 0.3; g.fillStyle = OK.vib; g.beginPath(); g.ellipse(sx, sy, R, R * 0.45, 0, 0, PI * 2); g.fill(); g.globalAlpha = a * (1 - r); g.strokeStyle = OK.vib; g.lineWidth = 4; g.stroke(); g.strokeStyle = OK.vhi; g.lineWidth = 1.4; g.stroke(); }
    g.globalAlpha = a * (1 - u01((fin - 0.8) / 0.2)); g.save(); g.translate(sx, sy - 22 * up); g.rotate(-PI / 2); vspear(g, L); g.restore();
    g.strokeStyle = OK.sdk; g.lineWidth = 1.4; for (i = 0; i < 6; i++) { var an = i * PI / 3 + 0.3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + cos(an) * 18 * up, sy + sin(an) * 8 * up); g.stroke(); } }
  g.globalAlpha = 1;
} });
function okoye(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'okoye', own: 1,
    cast: function (c) { cast0(c, OK.vib, 'back', 0.2, 3); c.sfx('whirl'); c.fx('oko_spear', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, OK.vib, 0.4, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [OK.vib, OK.vhi, W], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6);
      c.at(0.95, function () { c.boom('shieldSlam').sfx('quakeHit').shake(big ? 0.38 : 0.28).stop(0.07).flash(OK.vib, 0.15); });
    } });
}
okoye('w_okoye', false); okoye('w_okoye_x', true);

// ───────── 메라 · 쓴 이의 둘레에서 물방울이 솟아 모이고 (준비) 하늘에서 돌처럼 굳은 물의 창이 내리꽂히고 (몰아치기 · 숨) 그 물이 둥근 방패 벽으로 솟았다가 부서진다 (마지막) ─────────
var MR = { deep: '#0f3d6e', sea: '#2b87c8', sky: '#8fdcf0', foam: '#f4fdff', cry: '#bff4ff', cdk: '#1a5a8a' };
function lance(g, L, w) {      // 굳은 물의 창: 길쭉한 마름모 결정 (네 겹)
  [[MR.cdk, 1.2], [MR.sea, 1], [MR.sky, 0.62], [MR.foam, 0.22]].forEach(function (k) { g.fillStyle = k[0]; poly(g, [[0, -w * k[1]], [L * 0.75, -w * k[1] * 0.6], [L + 4 * k[1], 0], [L * 0.75, w * k[1] * 0.6], [0, w * k[1]], [-6 * k[1], 0]]); });
}
X.kind('mera_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.03, 0.12), H = p.hit, ox = x + (p.x0 - p.x) * 16, oy = y + (p.y0 - p.y) * 16, el = f * p.dur, i, n = p.lean ? 2 : p.big ? 5 : 4, cx = x, cy = y;
  if (el < H) { var gq = u01(el / (H * 0.7)); for (i = 0; i < (p.lean ? 4 : 8); i++) { var an = i * PI / 4 + el * 3, r = 14 * (1 - gq) + 4, bx = ox + cos(an) * r, by = oy - 10 - gq * 24 + sin(an) * r * 0.5; g.globalAlpha = a; g.fillStyle = MR.cdk; blob(g, bx, by, 3.4, 3.4); g.fill(); g.fillStyle = MR.sky; blob(g, bx - 0.6, by - 0.6, 2.4, 2.4); g.fill(); } }      // 솟아 모이는 물방울
  for (i = 0; i < n; i++) { var t0 = H - 0.3 + i * 0.04, q = u01((el - t0) / 0.26); if (q <= 0) continue; var tx = cx + (i - (n - 1) / 2) * 14, ty = cy + (i % 2 ? 4 : -4), sx = tx - 50 + i * 8, sy = ty - 90, an = Math.atan2(ty - sy, tx - sx);      // 내리꽂히는 굳은 물의 창
    if (q < 1) { g.globalAlpha = a; g.save(); g.translate(sx + (tx - sx) * q, sy + (ty - sy) * q); g.rotate(an); lance(g, p.big ? 40 : 34, p.big ? 5 : 4.4); g.restore(); }
    else { var st = u01((el - t0 - 0.26) / 0.3); if (st < 1) { g.globalAlpha = a * (1 - st); g.save(); g.translate(tx, ty - 6); g.rotate(an); g.translate(-20 * st, 0); lance(g, (p.big ? 40 : 34) * (1 - st * 0.5), 4); g.restore(); } } }
  var w = u01((el - H - 0.15) / 0.75); if (w > 0) { var up = sin(PI * Math.min(1, w * 1.6)) * (w < 0.62 ? 1 : 1 - u01((w - 0.62) / 0.38)), R = p.big ? 48 : 42, Hh = 46 * up;      // 둥근 방패 벽으로 솟았다가 부서지는 물
    g.globalAlpha = a * 0.5; g.fillStyle = MR.deep; g.beginPath(); g.ellipse(cx, cy + 4, R, R * 0.38, 0, 0, PI * 2); g.fill();
    [[MR.deep, 1.06, 0.8], [MR.sea, 1, 0.62], [MR.sky, 0.8, 0.5]].forEach(function (k) { g.globalAlpha = a * k[2]; g.fillStyle = k[0]; g.beginPath(); g.moveTo(cx - R * k[1], cy + 4); g.quadraticCurveTo(cx - R * k[1], cy + 4 - Hh * 1.3 * k[1], cx, cy + 4 - Hh * 1.3 * k[1]); g.quadraticCurveTo(cx + R * k[1], cy + 4 - Hh * 1.3 * k[1], cx + R * k[1], cy + 4); g.ellipse(cx, cy + 4, R * k[1], R * 0.38 * k[1], 0, 0, PI); g.closePath(); g.fill(); });      // 둥글게 솟은 물 방패
    g.globalAlpha = a * 0.7; g.fillStyle = MR.foam; for (i = 0; i < 4; i++) { var u3 = -0.6 + i * 0.36; g.save(); g.translate(cx + u3 * R, cy + 4 - Hh * 0.5); g.rotate(u3 * 0.5); lens(g, -Hh * 0.5 * (1 - Math.abs(u3) * 0.6), Hh * 0.4, 1.2); g.fill(); g.restore(); }
    g.globalAlpha = a; for (i = 0; i < 9; i++) { var u2 = (i / 8) * PI; blob(g, cx - cos(u2) * R * 0.9, cy + 4 - sin(u2) * Hh * 1.2, 3, 2); g.fill(); }
    if (w > 0.62 && !p.lean) for (i = 0; i < 12; i++) { var e = u01((w - 0.62) / 0.38), an2 = -PI * (0.1 + 0.8 * hs(i, p.sd)), d = e * (20 + hs(i + 3, p.sd) * 40); g.globalAlpha = a * (1 - e); g.fillStyle = i % 2 ? MR.foam : MR.sky; blob(g, cx + cos(an2) * d * 1.4, cy - 20 + sin(an2) * d + e * e * 40, 2.6, 2.6); g.fill(); } }
  g.globalAlpha = 1;
} });
function mera(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mera', own: 1,
    cast: function (c) { cast0(c, MR.sky, 'rise', 0.3, 3); c.sfx('water'); },
    mark: function (c, e) { var T = e.dur || 0.5; c.fx('mera_fall', { x: c.cx, y: c.cy, x0: c.ux, y0: c.uy, hit: T, big: big, lean: c.lite, dur: T + 1.3 }); c.at(max(0, T - 0.3), function () { c.sfx('iceShot'); }); },
    beat: function (c) {
      c.boom('water').shake(big ? 0.36 : 0.28).stop(0.06).light(c.cx, c.cy, 40, MR.sky, 0.7, 0.3); c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 6, r: big ? 40 : 32, w: 4, c: MR.foam, dur: 0.5 });
      c.burst(c.cx, c.cy - 0.3, [MR.cry, MR.sky, MR.foam], big ? 12 : 9, { spd: 80, up: 60, life: 0.55, grav: 150, size: 2 });
      c.at(0.3, function () { c.sfx('shieldUp'); }); c.at(0.75, function () { c.boom('iceBreak').shake(0.2); });
    } });
}
mera('w_mera', false); mera('w_mera_x', true);
})();
