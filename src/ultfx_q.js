// 명품 필살기 (q): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛 이야기의 열 사람. 그 사람의 이야기에서 한 장면씩:
//   장보고 = 바다를 메운 돛배, 레오니다스 = 낭떠러지 사이 좁은 길의 방패벽과 튕겨 나는 화살 비, 칭기즈 칸 = 지평선에서 밀려오는 말떼,
//   항우 = 솥을 깨고 뛰어올라 내리찍는 장수의 그림자, 아킬레우스 = 투구 깃의 전사와 금빛 큰 창, 서산대사 = 도는 염주와 피는 연꽃,
//   사명대사 = 주먹마다 울리는 큰 종, 왕건 = 말려 부서지는 파도를 가르는 뱃머리와 뒤따르는 배 셋, 권율 = 행주치마로 나른 돌의 소나기, 양만춘 = 큰 활과 바람 길 끝의 섬광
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
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function wave3(g, x, y, Lw, a, c1, c2, ph) { var P = [], i; for (i = 0; i <= 12; i++) P.push([x - Lw / 2 + Lw * i / 12, y + sin(i * 1.3 + ph) * 2]); band(g, P, 1.6, 1.6, c2, c1, W, a); }

// ───────── 장보고 · 바다를 메운 돛배들이 줄지어 지나가고, 아군의 몸에 금빛 바람이 든다 (각성은 배가 더 많고 해가 뜬다) ─────────
var JB = { hull: '#5a3218', hdk: '#2a160a', sail: '#d8442c', sail2: '#f4e8c8', bat: '#7a2a1a', sea: '#3a8ad8', foam: '#d8f0ff', gold: '#ffd24a' };
function junk(g, s, red) {      // 옆모습의 돛배: 굽은 몸통과 대나무 살의 돛 둘
  g.fillStyle = JB.hdk; poly(g, [[-16 * s, -2 * s], [16 * s, -2 * s], [12 * s, 5 * s], [-11 * s, 5 * s]]); g.fillStyle = JB.hull; poly(g, [[-15 * s, -1 * s], [15 * s, -1 * s], [11.4 * s, 4 * s], [-10.4 * s, 4 * s]]);
  [[-5, 15, 12], [6, 11, 9]].forEach(function (m) { var x0 = m[0] * s, h = m[1] * s, w = m[2] * s * 0.5; g.fillStyle = JB.hdk; g.fillRect(x0 - 0.6 * s, -h - 3 * s, 1.2 * s, h + 2 * s);
    g.fillStyle = red ? JB.sail : JB.sail2; poly(g, [[x0 - w, -3 * s], [x0 - w * 0.7, -h - 2 * s], [x0 + w * 0.8, -h - 1 * s], [x0 + w, -3 * s]]);
    g.fillStyle = JB.bat; for (var k = 1; k < 4; k++) g.fillRect(x0 - w * 0.9, -3 * s - (h - 1 * s) * k / 4, w * 1.8, 0.7 * s); });
}
X.kind('jang_fleet', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.3), i, n = p.lean ? 4 : p.n, q, px, py, s;
  for (i = 0; i < n; i++) {
    q = f * (0.8 + hs(i, p.sd) * 0.4) + hs(i + 3, p.sd) * 0.3; px = x - 120 + q * 240; py = y - 30 + (i % 3) * 22 - (i % 2) * 6; s = 0.9 + (i % 3) * 0.2;
    g.globalAlpha = a * 0.9; wave3(g, px - 4, py + 5 * s, 44 * s, a * 0.8, JB.sea, '#1a4a8a', f * 12 + i);
    g.globalAlpha = a; g.save(); g.translate(px, py); junk(g, s, i % 2 === 0); g.restore();
  }
  if (p.big) { g.globalAlpha = a * 0.8; g.fillStyle = JB.gold; blob(g, x + 70, y - 70, 12, 12); g.fill(); }
  g.globalAlpha = 1;
} });
function jangbogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jangbogo', own: 1,
    cast: function (c) { cast0(c, JB.gold, 'rise', 0.3, 3); c.sfx('water'); },
    beat: function (c) {
      c.fx('jang_fleet', { x: c.ux, y: c.uy, n: big ? 8 : 6, big: big, lean: c.lite, dur: big ? 1.6 : 1.3 });
      c.boom('buff').light(c.ux, c.uy, big ? 40 : 32, JB.gold, 0.65, 0.4); c.wash(JB.sea, 0.05, 0.6);
      c.at(0.35, function () { c.who(true, function (x, y) { c.burst(x, y - 0.3, [JB.gold, W, JB.foam], 3, { spd: 20, up: 30, life: 0.5, size: 2 }); }, 8); });
    } });
}
jangbogo('w_jangbogo', false); jangbogo('w_jangbogo_x', true);

// ───────── 레오니다스 · 위아래 층진 바위 낭떠러지 사이의 좁은 길을 둥근 방패벽이 막는다. 하늘에서 화살 비가 쏟아져 방패에 튕기고, 창벽이 한 걸음 내딛는다 (각성은 붉은 망토가 날린다) ─────────
var LN = { bronze: '#a8702a', bdk: '#2e1a06', bhi: '#f0c070', red: '#b8241e', rock: '#6a5e52', rock2: '#86786a', rdk: '#221c18', rhi: '#c0b29c', arrow: '#2a2420', fea: '#e8e0d0' };
X.kind('leo_pass', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 앞에 선다. 층마다 안쪽 끝이 들쭉날쭉한 바위 결
  var a = X.env(f, 0.06, 0.25), gap = 52 - 26 * out(u01(f / 0.3)), k, j, i, P;
  function fill(m, col, k) { g.fillStyle = col; g.beginPath(); g.moveTo(P[0][0], P[0][1] + m); for (var n = 1; n < P.length; n++) g.lineTo(P[n][0], P[n][1] + m); g.lineTo(x + 160, y + k * 150); g.lineTo(x - 160, y + k * 150); g.closePath(); g.fill(); }
  for (k = -1; k <= 1; k += 2) for (j = 0; j < 4; j++) {
    P = []; for (i = 0; i <= 16; i++) P.push([x - 160 + i * 20, y - 4 + k * (gap + j * 15 + (hs(i + j * 20 + k * 50, 7) - 0.5) * 8 + (i % 2) * 3)]);
    g.globalAlpha = a; fill(-k * 1.8, LN.rdk, k); fill(k * 0.4, LN.rhi, k); fill(k * 2.4, j % 2 ? LN.rock : LN.rock2, k);
  }
  g.globalAlpha = 1;
} });
X.kind('leo_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.2), close = out(u01(f / 0.3)), step = out(u01((f - 0.66) / 0.1)) * 12, i, n = p.big ? 7 : 5, s = p.s, fx = x + s * (24 + step);
  for (i = 0; i < n; i++) {      // 옆에서 본 길쭉한 둥근 방패, 그 위로 붉은 깃의 투구, 앞으로 내민 창 (문양 없음)
    var t = u01(close * 1.4 - i * 0.07), oy = y - 2 + (i - (n - 1) / 2) * (44 / (n - 1)), ox = fx + s * (i % 2) * 7 + s * (1 - t) * 50;
    g.globalAlpha = a * t; frame(g, ox - s * 2, oy - 12, s > 0 ? -0.18 : PI + 0.18, function () { g.fillStyle = LN.bdk; g.fillRect(-10 + step * 1.4, -1.2, 46, 2.4); g.fillStyle = LN.bhi; poly(g, [[36 + step * 1.4, -3.4], [45 + step * 1.4, 0], [36 + step * 1.4, 3.4]]); });
    g.fillStyle = LN.bdk; blob(g, ox - s * 5, oy - 19, 6, 5.6); g.fill(); g.fillStyle = LN.bronze; blob(g, ox - s * 5, oy - 19, 4.8, 4.4); g.fill(); g.fillStyle = LN.bdk; g.fillRect(ox - s * 5 - 0.8, oy - 19, 1.6, 5);
    g.fillStyle = LN.bdk; blob(g, ox, oy, 8.6, 15.6); g.fill(); g.fillStyle = LN.bronze; blob(g, ox, oy, 7.2, 14.2); g.fill(); g.fillStyle = LN.bdk; blob(g, ox, oy, 4.6, 10); g.fill(); g.fillStyle = LN.bronze; blob(g, ox, oy, 3.6, 8.8); g.fill(); g.fillStyle = LN.bhi; blob(g, ox - s * 3.6, oy - 7, 1.6, 3.4); g.fill();
    band(g, [[ox - s * 10, oy - 20], [ox - s * 6, oy - 25.6], [ox - s * 1, oy - 23.4]], 1.2, 2.2, LN.bdk, LN.red, 0, a * t);
  }
  g.globalAlpha = 1;
} });
X.kind('leo_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 비스듬히 쏟아진 화살이 방패에 부딪혀 튄다
  var i, n = p.lean ? 14 : 44, s = p.s, fx = x + s * 22;
  for (i = 0; i < n; i++) {
    var t0 = hs(i, p.sd) * 0.5, q = (f - t0) / 0.2, hy = y - 24 + hs(i + 9, p.sd) * 44, hx = fx + s * 8, sx = hx + s * (30 + hs(i + 3, p.sd) * 50), sy = hy - 110, px, py, an, al = 1;
    if (q < 0) continue;
    if (q < 1) { px = sx + (hx - sx) * q; py = sy + (hy - sy) * q; an = Math.atan2(hy - sy, hx - sx); }
    else { var b = (q - 1) * 0.2 / 0.35; if (b > 1) continue; px = hx + s * 30 * b; py = hy - 34 * b + 54 * b * b; an = b * 14 * s; al = 1 - b;
      if (b < 0.2) { g.globalAlpha = 1 - b / 0.2; g.fillStyle = W; frame(g, hx, hy, i, function () { lens(g, -6, 6, 1.6); g.fill(); }); } }
    g.globalAlpha = al; frame(g, px, py, an, function () { g.fillStyle = LN.arrow; g.fillRect(-13, -1.3, 22, 2.6); poly(g, [[8, -3.6], [14, 0], [8, 3.6]]); g.fillStyle = '#c8a070'; g.fillRect(-12, -0.6, 20, 1.2); g.fillStyle = '#e8ecf4'; poly(g, [[9, -2.2], [12.6, 0], [9, 2.2]]); g.fillStyle = LN.fea; poly(g, [[-13, 0], [-18, -3.6], [-9, 0], [-18, 3.6]]); });
  }
  g.globalAlpha = 1;
} });
function leonidas(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'leonidas', own: 1,
    cast: function (c) { cast0(c, LN.bronze, 'sink', 0.3, 3); c.sfx('shieldUp'); },
    beat: function (c) {
      c.fx('leo_pass', { x: c.ux, y: c.uy, dur: 1.9 }); c.fx('leo_wall', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: 1.7 });
      c.fx('leo_rain', { x: c.ux, y: c.uy, s: c.s0, lean: c.lite, d: 0.25, dur: 1.1 });
      c.at(0.3, function () { c.boom('shieldSlam').shake(0.2).stop(0.05).light(c.ux + c.s0, c.uy, 34, LN.bronze, 0.6, 0.3); });
      c.at(0.4, function () { c.sfx('arrow'); }); c.at(0.7, function () { c.sfx('guard'); });
      c.at(1.12, function () { c.boom('shieldSlam').sfx('shout').shake(big ? 0.34 : 0.24).stop(0.06); c.near(c.ux, c.uy, big ? 4 : 3, function (x, y) { c.burst(x, y - 0.6, [LN.red, W], 2, { spd: 20, up: 20, life: 0.4, size: 2 }); }, 6); });
    } });
}
leonidas('w_leonidas', false); leonidas('w_leonidas_x', true);

// ───────── 칭기즈 칸 · 지평선에서 말떼가 흙먼지를 일으키며 밀려오고, 말 위에서 쏜 화살이 적마다 꽂힌다 ─────────
var GK = { horse: '#6a4228', hdk: '#2a180c', mane: '#1a120a', rider: '#3a4a6a', dust: '#c8b48a', arrow: '#2a2018', feather: '#e8e0d0' };
function horse(g, s, ph) {      // 달리는 말의 옆모습 (앞이 +x) 과 탄 사람
  var k = sin(ph);
  [[-9, 1, 1], [-6, 1, -1], [7, 1, -1], [10, 1, 1]].forEach(function (L) { band(g, [[L[0] * s, 3 * s], [(L[0] + L[2] * k * 3) * s, 8 * s], [(L[0] + L[2] * k * 5) * s, 12 * s]], 1.4 * s, 1 * s, GK.hdk, GK.horse, 0, 1); });
  band(g, [[-13 * s, -1 * s], [-18 * s, 2 * s + k * s], [-20 * s, 6 * s]], 2 * s, 0.8 * s, GK.mane, GK.mane, 0, 1);      // 꼬리
  g.fillStyle = GK.hdk; blob(g, 0, 0, 14 * s, 5.6 * s); g.fill(); g.fillStyle = GK.horse; blob(g, 0, 0, 12.6 * s, 4.4 * s); g.fill();
  band(g, [[9 * s, -1 * s], [13 * s, -7 * s], [17 * s, -9 * s]], 3.6 * s, 2.4 * s, GK.hdk, GK.horse, 0, 1);      // 목과 머리
  g.fillStyle = GK.hdk; blob(g, 18.5 * s, -8.4 * s, 3.4 * s, 2.2 * s); g.fill(); g.fillStyle = GK.mane; poly(g, [[10 * s, -4 * s], [14 * s, -10 * s], [12 * s, -4 * s]]);
  g.fillStyle = GK.rider; blob(g, -1 * s, -7 * s, 3.4 * s, 4.4 * s); g.fill(); g.fillStyle = GK.hdk; blob(g, -0.4 * s, -13 * s, 2.4 * s, 2.4 * s); g.fill();
}
X.kind('genghis_herd', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.25), i, n = p.lean ? 4 : p.n, q, px, py, s = p.s, sc;
  for (i = 0; i < n; i++) {
    q = out(u01(f * 1.25 - hs(i, p.sd) * 0.2)); sc = 0.7 + (i % 3) * 0.22; px = x - s * 110 + s * q * 150 + s * (i % 2) * 14; py = y - 30 + (i % 3) * 16 + (hs(i + 4, p.sd) - 0.5) * 8;
    g.globalAlpha = a * 0.45; g.fillStyle = GK.dust; blob(g, px - s * 22 * sc, py + 10 * sc, 14 * sc, 5 * sc); g.fill();
    g.globalAlpha = a; g.save(); g.translate(px, py); if (s < 0) g.scale(-1, 1); horse(g, sc, V.calmN ? 0 : f * 26 + i); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('genghis_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), sx = t[0] - p.s * 60, sy = t[1] - 40, q = out(u01(f / 0.4)), px = sx + (t[0] - sx) * q, py = sy + (t[1] - 8 - sy) * q - sin(PI * q) * 10, a = f < 0.8 ? 1 : (1 - f) / 0.2;
  frame(g, px, py, Math.atan2(t[1] - 8 - sy, t[0] - sx), function () { g.globalAlpha = a * 0.4; g.fillStyle = GK.feather; lens(g, -26 * q, 0, 1.4); g.fill(); g.globalAlpha = a; g.fillStyle = GK.arrow; g.fillRect(-12, -0.7, 14, 1.4); poly(g, [[2, -2.2], [6, 0], [2, 2.2]]); g.fillStyle = GK.feather; poly(g, [[-12, 0], [-15, -2.6], [-10, 0], [-15, 2.6]]); });
  g.globalAlpha = 1;
} });
function genghis(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'genghis', own: 1,
    cast: function (c) { cast0(c, GK.dust, 'back', 0.3, 3); c.sfx('charge'); c.fx('genghis_herd', { x: c.cx, y: c.cy, s: c.s0, n: big ? 9 : 7, lean: c.lite, dur: 1.3 }); },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { c.fx('genghis_arrow', { x: x, y: y, tid: u && u.id, lx: x, ly: y, s: c.s0, d: k * 0.05, dur: 0.55 }); k++; }, big ? 6 : 4);
      c.at(0.25, function () { c.boom('arrow').shake(big ? 0.28 : 0.2).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [GK.dust, W, GK.arrow], 3, { spd: 50, up: 14, life: 0.3, size: 2 }); }, 6); });
      c.at(0.1, function () { c.sfx('step').shake(0.14); });
    } });
}
genghis('w_genghis', false); genghis('w_genghis_x', true);

// ───────── 항우 · 뒤에서 배가 가라앉고 머리 위의 솥이 깨져 흩어진다. 큰 창을 든 장수의 그림자가 화면 높이로 뛰어올라 내리찍는다 ─────────
var XY = { bronze: '#a8782a', bdk: '#4a3010', bhi: '#e8c06a', verd: '#4a8a6a', sea: '#2a6ab8', boat: '#5a3a1c', fire: '#ff6a2a', crack: '#2a1a10' };
function ding(g, s) {      // 청동 솥: 둥근 배, 고리 손잡이 둘, 짧은 다리 셋
  g.fillStyle = XY.bdk; [-7, 0, 7].forEach(function (lx) { poly(g, [[(lx - 2) * s, 6 * s], [(lx + 2) * s, 6 * s], [(lx + 1.2) * s, 13 * s], [(lx - 1.2) * s, 13 * s]]); });
  band(g, [[-12 * s, -6 * s], [-17 * s, -11 * s], [-12 * s, -14 * s], [-9 * s, -8 * s]], 1.6 * s, 1.6 * s, XY.bdk, XY.bronze, 0, 1); band(g, [[12 * s, -6 * s], [17 * s, -11 * s], [12 * s, -14 * s], [9 * s, -8 * s]], 1.6 * s, 1.6 * s, XY.bdk, XY.bronze, 0, 1);
  g.fillStyle = XY.bdk; g.beginPath(); g.moveTo(-14 * s, -7 * s); g.lineTo(14 * s, -7 * s); g.quadraticCurveTo(15 * s, 10 * s, 0, 10 * s); g.quadraticCurveTo(-15 * s, 10 * s, -14 * s, -7 * s); g.closePath(); g.fill();
  g.fillStyle = XY.bronze; g.beginPath(); g.moveTo(-12.6 * s, -6 * s); g.lineTo(12.6 * s, -6 * s); g.quadraticCurveTo(13.4 * s, 8.6 * s, 0, 8.6 * s); g.quadraticCurveTo(-13.4 * s, 8.6 * s, -12.6 * s, -6 * s); g.closePath(); g.fill();
  g.fillStyle = XY.verd; g.fillRect(-12 * s, -1.6 * s, 24 * s, 2.2 * s); g.fillStyle = XY.bhi; g.fillRect(-13 * s, -7 * s, 26 * s, 1.6 * s); blob(g, -7 * s, 3 * s, 2 * s, 1.4 * s); g.fill();
}
X.kind('xiang_vow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), brk = u01((f - 0.32) / 0.4), i, s = p.s;
  for (i = 0; i < 2; i++) { var sink = u01(f * 1.5 - i * 0.2), bx = x - s * (26 + i * 24), by = y - 16 + i * 8 + sink * 10;      // 뒤에서 가라앉는 배
    g.save(); g.beginPath(); g.rect(bx - 30, by - 40, 60, 44 - sink * 6); g.clip(); g.globalAlpha = a; g.translate(bx, by); g.rotate(s * sink * 0.5); g.fillStyle = XY.boat; poly(g, [[-14, -2], [14, -2], [10, 4], [-10, 4]]); g.fillRect(-0.6, -14, 1.2, 12); g.restore();
    wave3(g, bx, by + 4, 36, a, XY.sea, '#163a7a', f * 10 + i); }
  g.save(); g.translate(x, y - 28);
  if (brk <= 0) { g.globalAlpha = a * 0.3; g.fillStyle = XY.bhi; blob(g, 0, 0, 30, 22); g.fill(); g.globalAlpha = a; ding(g, p.big ? 2.1 : 1.8); }
  else for (i = 0; i < 7; i++) { var an = -PI / 2 + (i - 3) * 0.6, d = out(brk) * 44; g.save(); g.translate(cos(an) * d, sin(an) * d * 0.6 + brk * brk * 34); g.rotate(brk * (i - 3)); g.globalAlpha = a * (1 - brk * 0.6); g.fillStyle = i % 2 ? XY.bronze : XY.bdk; poly(g, [[-7, -5], [7, -3], [4, 7], [-5, 5]]); g.fillStyle = XY.bhi; g.fillRect(-2, -2, 3, 1); g.restore(); }      // 깨져 흩어지는 솥
  g.restore(); g.globalAlpha = 1;
} });
function warlord(g, s, down, col) {      // 큰 창을 든 장수의 그림자: 투구 깃 · 날리는 망토 · 접은 다리(공중) · 두 손의 긴 극 (down 이면 날이 아래)
  g.fillStyle = col;
  poly(g, [[-4 * s, -13 * s], [-18 * s, -10 * s - (down ? 10 * s : 0)], [-22 * s, 2 * s - (down ? 10 * s : 0)], [-12 * s, 4 * s], [-4 * s, -2 * s]]);      // 망토
  poly(g, [[-7 * s, -15 * s], [7 * s, -15 * s], [6 * s, 3 * s], [-6 * s, 3 * s]]); blob(g, 0, -20 * s, 5.4 * s, 5.4 * s); g.fill();
  poly(g, [[-2 * s, -24 * s], [-9 * s, -33 * s], [-6 * s, -35 * s], [2 * s, -25 * s]]);      // 투구 깃
  if (down) { poly(g, [[-6 * s, 2 * s], [-1 * s, 2 * s], [-3 * s, 15 * s], [-8 * s, 15 * s]]); poly(g, [[1 * s, 2 * s], [6 * s, 2 * s], [8 * s, 15 * s], [3 * s, 15 * s]]); }
  else { poly(g, [[-6 * s, 1 * s], [0, 1 * s], [-7 * s, 9 * s], [-11 * s, 6 * s]]); poly(g, [[0, 1 * s], [6 * s, 1 * s], [9 * s, 8 * s], [4 * s, 10 * s]]); }      // 공중에서는 무릎을 접는다
  g.save(); g.translate(4 * s, -11 * s); g.rotate(down ? 0.08 : PI - 0.9); g.fillRect(-1.6 * s, -26 * s, 3.2 * s, 48 * s); poly(g, [[-4.4 * s, 20 * s], [4.4 * s, 20 * s], [0, 40 * s]]); poly(g, [[1.6 * s, 14 * s], [11 * s, 8 * s], [8 * s, 20 * s], [1.6 * s, 22 * s]]); g.restore();
}
X.kind('xiang_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뛰어올라 (0 ~ 0.5) 가까이 커졌다가 잠깐 멈추고 (~ 0.6) 내리찍는다 (~ 0.8). 위가 좁으면 덜 오르고 더 커진다
  var h = f < 0.5 ? out(f / 0.5) : f < 0.6 ? 1 : 1 - Math.pow(u01((f - 0.6) / 0.2), 2), down = f >= 0.55, H = V.cam ? Math.min(60, Math.max(10, y - V.cam.y - 40)) : 50, yy = y + 6 - H * h, a = u01(f / 0.08) * (f < 0.85 ? 1 : (1 - f) / 0.15), s = (p.big ? 0.82 : 0.74) * (1 + 0.3 * h), i;
  if (f > 0.6 && f < 0.8) { g.globalAlpha = a * 0.5; g.fillStyle = W; for (i = 0; i < 4; i++) { g.save(); g.translate(x + (i - 1.5) * 8, yy - 40 * s); g.rotate(PI / 2); lens(g, -26, 10, 1.3); g.fill(); g.restore(); } }      // 떨어지는 빠르기의 줄
  g.save(); g.translate(x, yy); g.globalAlpha = a * 0.6; g.save(); g.scale(1.12, 1.08); warlord(g, s, down, XY.fire); g.restore(); g.globalAlpha = a; warlord(g, s, down, '#1a0c06'); g.restore();
  g.globalAlpha = 1;
} });
function xiangyu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'xiangyu', own: 1,
    cast: function (c) { cast0(c, XY.bronze, 'rise', 0.3, 4); c.sfx('shout'); c.fx('xiang_vow', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: 1.4 }); },
    beat: function (c) {
      c.at(0.45, function () { c.boom('shieldSlam').shake(0.18).light(c.o[0], c.o[1] - 2, 30, XY.bhi, 0.6, 0.2); });
      c.at(0.55, function () { c.sfx('leap'); c.fx('xiang_leap', { x: c.o[0], y: c.o[1], big: big, dur: 0.5 }); });
      c.at(0.7, function () { if (!c.calm) c.pose('hop', 0.3, 7); c.sfx('fallWhistle');
        c.at(0.25, function () { c.boom('quakeHit').shake(big ? 0.5 : 0.36).stop(big ? 0.09 : 0.07).flash(XY.fire, 0.25).light(c.o[0], c.o[1], big ? 48 : 38, XY.fire, 0.85, 0.35);
          c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: big ? 40 : 32, n: 10, c: XY.fire, dur: 2.2 }); c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 46 : 36, w: 5, c: XY.bhi, dur: 0.5 });
          c.burst(c.o[0], c.o[1], [XY.crack, XY.bronze, XY.fire], big ? 16 : 12, { spd: 80, up: 80, life: 0.6, grav: 160, size: 3 }); }); });
    } });
}
xiangyu('w_xiangyu', false); xiangyu('w_xiangyu_x', true);

// ───────── 아킬레우스 · 투구 깃이 선 전사가 옆으로 크게 서서 다섯 번 찌른다. 찌를 때마다 잔상이 겹치고, 마지막에 금빛 큰 창이 꿰뚫는다 (각성은 여섯 번, 창이 더 길다) ─────────
var AC = { gold: '#e0a838', gdk: '#3a2206', ghi: '#fff0c0', bronze: '#a86a24', skin: '#e8b88a', shaft: '#6a4a2a', tip: '#e8ecf4', red: '#c8241e', rdk: '#5a0e0a' };
function hoplite(g, s, t) {      // 옆모습(+x)의 전사: 뒤로 날리는 붉은 망토 · 등에 진 큰 둥근 방패 · 붉은 치마 · 청동 가슴판 · 뺨가리개 투구와 높이 선 붉은 깃 (문양 없음)
  var o = AC.gdk;
  band(g, [[-3 * s, -16 * s], [-12 * s, -8 * s + sin(t) * s], [-17 * s, 6 * s + sin(t + 1) * 2 * s]], 2 * s, 6 * s, o, AC.red, 0, g.globalAlpha);
  g.fillStyle = o; g.fillRect(-4.6 * s, 3 * s, 3.6 * s, 12 * s); g.fillRect(1.4 * s, 3 * s, 3.6 * s, 12 * s); g.fillStyle = AC.skin; g.fillRect(-3.8 * s, 3.6 * s, 2 * s, 4 * s); g.fillRect(2.2 * s, 3.6 * s, 2 * s, 4 * s); g.fillStyle = AC.gold; g.fillRect(-3.8 * s, 8 * s, 2 * s, 6.4 * s); g.fillRect(2.2 * s, 8 * s, 2 * s, 6.4 * s);
  g.fillStyle = o; poly(g, [[-6 * s, -1 * s], [6 * s, -1 * s], [8 * s, 6 * s], [-8 * s, 6 * s]]); g.fillStyle = AC.red; poly(g, [[-5 * s, 0], [5 * s, 0], [6.8 * s, 5 * s], [-6.8 * s, 5 * s]]);
  g.fillStyle = o; blob(g, -7 * s, -8 * s, 7.6 * s, 11 * s); g.fill(); g.fillStyle = AC.gold; blob(g, -7 * s, -8 * s, 6.4 * s, 9.8 * s); g.fill(); g.fillStyle = AC.bronze; blob(g, -7 * s, -8 * s, 4.4 * s, 7 * s); g.fill(); g.fillStyle = AC.ghi; blob(g, -9 * s, -13 * s, 1.4 * s, 2.6 * s); g.fill();
  g.fillStyle = o; poly(g, [[-5 * s, -15 * s], [5 * s, -15 * s], [5 * s, 0], [-5 * s, 0]]); g.fillStyle = AC.bronze; poly(g, [[-4 * s, -14 * s], [4 * s, -14 * s], [4 * s, -1 * s], [-4 * s, -1 * s]]); g.fillStyle = AC.ghi; g.fillRect(1 * s, -13 * s, 1.6 * s, 10 * s);
  g.fillStyle = o; blob(g, 0.5 * s, -20 * s, 5.4 * s, 5.6 * s); g.fill(); g.fillStyle = AC.gold; blob(g, 0.5 * s, -20 * s, 4.4 * s, 4.6 * s); g.fill(); g.fillStyle = o; g.fillRect(1.6 * s, -21 * s, 4.2 * s, 1.2 * s); g.fillRect(2.6 * s, -21 * s, 1.2 * s, 5 * s);
  band(g, [[5 * s, -24 * s], [1 * s, -30 * s], [-6 * s, -30 * s], [-11 * s, -24 * s]], 2.6 * s, 3.6 * s, o, AC.red, AC.ghi, g.globalAlpha);      // 앞에서 뒤로 높이 선 깃
}
X.kind('achi_war', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x + p.s * 14, y - 18), a = f < 0.85 ? u01(f / 0.06) : (1 - f) / 0.15, n = p.n, i, q = 0, cur = -1, s = p.s, k;
  for (i = 0; i < n; i++) { var qq = u01((f - i * 0.75 / n - 0.02) / 0.15); if (qq > 0 && qq < 1) { q = qq; cur = i; } }
  var lun = sin(PI * q) * 12;
  for (k = 2; k >= 0; k--) { if (k && !(q > 0.15)) continue; var off = lun - k * 9;      // 찌를 때마다 겹치는 잔상
    g.globalAlpha = a * (k ? 0.32 / k : 1); g.save(); g.translate(x + s * (12 + off), y); if (s < 0) g.scale(-1, 1); hoplite(g, 1.7, f * 9); g.restore();
    frame(g, x + s * (14 + off), y - 16, A.a, function () { var ext = 4 + sin(PI * q) * max(0, A.D - 30); g.fillStyle = AC.gdk; g.fillRect(-20 + ext, -1.6, 54, 3.2); g.fillStyle = AC.shaft; g.fillRect(-19 + ext, -0.8, 52, 1.6); g.fillStyle = AC.gdk; poly(g, [[33 + ext, -5], [50 + ext, 0], [33 + ext, 5]]); g.fillStyle = AC.tip; poly(g, [[34 + ext, -3.4], [47 + ext, 0], [34 + ext, 3.4]]); });
  }
  g.globalAlpha = 1;
} });
X.kind('achi_gold', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 마지막에 맞은 이를 뚫고 지나가는 금빛 큰 창
  var A = aim(V, p, x, y - 18), q = out(u01(f / 0.25)), a = f < 0.5 ? 1 : (1 - f) / 0.5, L = (A.D + (p.big ? 70 : 50)) * q;
  frame(g, x, y - 20, A.a, function () {
    g.globalAlpha = a * 0.4; g.fillStyle = AC.gold; lens(g, 0, L + 10, p.big ? 16 : 12); g.fill();
    g.globalAlpha = a; g.fillStyle = AC.gdk; lens(g, L * 0.1, L, 7); g.fill(); g.fillStyle = AC.gold; lens(g, L * 0.12, L - 2, 5.4); g.fill(); g.fillStyle = AC.ghi; lens(g, L * 0.2, L - 6, 2.2); g.fill();
    g.fillStyle = AC.gdk; poly(g, [[L - 4, -10], [L + 24, 0], [L - 4, 10]]); g.fillStyle = AC.gold; poly(g, [[L - 2, -7.6], [L + 20, 0], [L - 2, 7.6]]); g.fillStyle = W; poly(g, [[L, -2.4], [L + 14, 0], [L, 2.4]]);
  });
  if (q >= 1) { var t = A.t, e = u01((f - 0.25) / 0.4); if (e < 1) { g.globalAlpha = 1 - e; g.fillStyle = AC.ghi; for (var i = 0; i < 6; i++) frame(g, t[0], t[1] - 10, i * PI / 3 + 0.3, function () { lens(g, 6, 12 + e * 34, 2.4); g.fill(); }); } }
  g.globalAlpha = 1;
} });
function achilles(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'achilles', own: 1,
    cast: function (c) { cast0(c, AC.gold, 'back', 0.25, 3); c.sfx('swoosh'); },
    beat: function (c) {
      var T = tgt(c), n = big ? 6 : 5;
      c.fx('achi_war', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, s: c.s0, n: n, big: big, dur: 1.2 });
      for (var i = 0; i < n; i++) (function (i) { c.at(i * 0.9 / n + 0.12, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y;
        if (i === n - 1) { c.fx('achi_gold', { x: c.o[0] + c.s0 * 0.9, y: c.o[1], tid: T.id, lx: x, ly: y, big: big, dur: 0.8 }); c.boom('crit').shake(big ? 0.4 : 0.3).stop(0.08).flash(AC.ghi, 0.25).light(x, y, 40, AC.gold, 0.85, 0.3); c.burst(x, y - 0.3, [AC.gold, AC.ghi, W], 10, { spd: 90, up: 20, life: 0.4, size: 3 }); }
        else { c.sfx('slash').light(x, y, 22, AC.gold, 0.45, 0.1); c.burst(x, y - 0.3, [AC.gold, W, AC.tip], 3, { spd: 70, up: 12, life: 0.25, size: 2 }); } }); })(i);
    } });
}
achilles('w_achilles', false); achilles('w_achilles_x', true);

// ───────── 서산대사 · 큰 염주가 아군 둘레를 돌고, 가운데서 연꽃이 피어 잎이 내린다 (각성은 염주가 두 겹, 연꽃이 크다) ─────────
var SS = { bead: '#7a4a2a', bhi: '#d8a86a', gold: '#ffd24a', lotus: '#ff9ac0', ldk: '#c84a7a', lhi: '#fff0f6', leaf: '#5aa84a' };
X.kind('seosan_rosary', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.25), i, k, R, n, an, sp = V.calmN ? 0 : f * 2;
  for (k = 0; k < (p.big ? 2 : 1); k++) { R = (p.big ? 46 : 38) * out(f / 0.3) + k * 14; n = p.lean ? 12 : 18 + k * 6;
    for (i = 0; i < n; i++) { an = (k ? -sp : sp) + i * PI * 2 / n; var bx = x + cos(an) * R, by = y + 2 + sin(an) * R * 0.45; g.globalAlpha = a; g.fillStyle = K; blob(g, bx, by, 3.4, 3); g.fill(); g.fillStyle = i % 9 ? SS.bead : SS.gold; blob(g, bx, by, 2.7, 2.3); g.fill(); g.fillStyle = SS.bhi; blob(g, bx - 0.9, by - 0.9, 0.8, 0.6); g.fill(); } }      // 큰 알이 아홉마다 하나
  g.globalAlpha = 1;
} });
X.kind('seosan_lotus', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.45), a = f < 0.7 ? 1 : (1 - f) / 0.3, H = (p.big ? 24 : 18) * e, i, n = 8;
  g.save(); g.translate(x, y - 4);
  g.globalAlpha = a; g.fillStyle = SS.leaf; blob(g, 0, 4, H * 1.2, H * 0.3); g.fill();
  for (i = 0; i < n; i++) { var an = -PI + (i + 0.5) * PI / n; g.save(); g.rotate(an + PI / 2); g.scale(1, 1); g.fillStyle = SS.ldk; g.beginPath(); g.moveTo(-H * 0.24, 0); g.quadraticCurveTo(-H * 0.3, -H * 0.7, 0, -H); g.quadraticCurveTo(H * 0.3, -H * 0.7, H * 0.24, 0); g.closePath(); g.fill(); g.fillStyle = i % 2 ? SS.lotus : SS.lhi; g.beginPath(); g.moveTo(-H * 0.18, 0); g.quadraticCurveTo(-H * 0.22, -H * 0.6, 0, -H * 0.86); g.quadraticCurveTo(H * 0.22, -H * 0.6, H * 0.18, 0); g.closePath(); g.fill(); g.restore(); }      // 위로 벌어지는 꽃잎
  g.fillStyle = SS.gold; blob(g, 0, -1, H * 0.2, H * 0.14); g.fill();
  g.restore(); g.globalAlpha = 1;
} });
function seosan(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'seosan', own: 1,
    cast: function (c) { cast0(c, SS.gold, 'sink', 0.3, 2); c.sfx('holy'); },
    beat: function (c) {
      c.fx('seosan_rosary', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: big ? 1.5 : 1.2 });
      c.fx('seosan_lotus', { x: c.ux, y: c.uy, big: big, dur: big ? 1.2 : 1 });
      c.boom('heal').light(c.ux, c.uy, big ? 40 : 32, SS.gold, 0.6, 0.5);
      c.at(0.4, function () { c.who(true, function (x, y) { c.burst(x, y - 0.4, [SS.lotus, SS.lhi, SS.gold], 3, { spd: 14, up: 26, life: 0.6, size: 2 }); }, 8); c.sfx('shieldUp'); });
    } });
}
seosan('w_seosan', false); seosan('w_seosan_x', true);

// ───────── 사명대사 · 등 뒤의 큰 종이 주먹마다 울리고, 울림이 둘레로 번진다. 마지막 주먹에 종이 크게 운다 (각성은 종에 금빛이 서린다) ─────────
var SM = { bronze: '#7a8a5a', bdk: '#2a3220', bhi: '#c8d8a0', gold: '#ffd24a', skin: '#f2d6b0', robe: '#8a5a3a', ring: '#e8f0c8' };
function bell(g, s, swing, gold) {      // 범종: 둥근 머리, 아래로 벌어진 몸, 띠 셋 (글자 없음)
  g.save(); g.rotate(swing);
  g.fillStyle = SM.bdk; g.fillRect(-2 * s, -20 * s, 4 * s, 4 * s); g.beginPath(); g.moveTo(-9 * s, -16 * s); g.quadraticCurveTo(0, -22 * s, 9 * s, -16 * s); g.lineTo(12 * s, 6 * s); g.lineTo(-12 * s, 6 * s); g.closePath(); g.fill();
  g.fillStyle = gold ? '#c8a84a' : SM.bronze; g.beginPath(); g.moveTo(-8 * s, -15 * s); g.quadraticCurveTo(0, -20.6 * s, 8 * s, -15 * s); g.lineTo(10.8 * s, 5 * s); g.lineTo(-10.8 * s, 5 * s); g.closePath(); g.fill();
  g.fillStyle = SM.bdk; [-11, -4, 3].forEach(function (yy) { g.fillRect(-10 * s, yy * s, 20 * s, 1.2 * s); }); g.fillStyle = gold ? SM.gold : SM.bhi; g.fillRect(-7 * s, -14 * s, 2 * s, 16 * s); blob(g, 0, -7.6 * s, 2.4 * s, 2.4 * s); g.fill();
  g.restore();
}
X.kind('sam_bell', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.2), i, e, sw = V.calmN ? 0 : sin(f * 30) * 0.08 * (1 - f);
  g.globalAlpha = a; g.save(); g.translate(x - p.s * 6, y - 20); bell(g, p.big ? 1.6 : 1.35, sw, p.big); g.restore();
  for (i = 0; i < p.rings.length; i++) { e = u01((f * p.dur - p.rings[i]) / 0.5); if (e <= 0 || e >= 1) continue; var R = (i === p.rings.length - 1 ? 56 : 32) * out(e), P = [], k;
    for (k = 0; k <= 16; k++) P.push([x + cos(k * PI / 8) * R, y + 2 + sin(k * PI / 8) * R * 0.45]); band(g, P, 2.4 * (1 - e) + 0.6, 2.4 * (1 - e) + 0.6, SM.bdk, p.big ? SM.gold : SM.ring, 0, 1 - e); }      // 종소리의 울림
  g.globalAlpha = 1;
} });
function samyeong(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'samyeong', own: 1,
    cast: function (c) { cast0(c, SM.bronze, 'sink', B[0], 3); c.fx('sam_bell', { x: c.ux, y: c.uy, s: c.s0, big: big, rings: B.map(function (b) { return b; }), dur: B[B.length - 1] + 0.6 }); },
    beat: function (c, i, last) {
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [SM.skin, W, SM.bronze], last ? 5 : 3, { spd: 70, up: 14, life: 0.3, size: 2 }); }, 6);
      c.sfx(last ? 'holy' : 'punch').light(c.o[0], c.o[1] - 1, last ? 40 : 24, big ? SM.gold : SM.ring, last ? 0.75 : 0.45, 0.2);
      if (last) c.shake(big ? 0.34 : 0.24).stop(big ? 0.07 : 0.05);
    } });
}
samyeong('w_samyeong', false); samyeong('w_samyeong_x', true);

// ───────── 왕건 · 아래에서 올려다본 큰 뱃머리가 끝이 말려 부서지는 파도를 가르며 다가와 적 한가운데에 닿고, 뒤로 작은 배 셋이 따라온다 (각성은 돛에 바람이 더 가득) ─────────
var WG = { hull: '#7a4420', hdk: '#2a1408', hmid: '#5a3016', hhi: '#c08048', sail: '#f2e6cc', sdk: '#6a5a3e', smid: '#d2c2a0', deep: '#0f3d6e', sea: '#2b87c8', sky: '#8fdcf0', foam: '#f4fdff' };
function prow(g, s, full) {      // 아래에서 본 배: 불룩한 돛 · 휘어 솟은 뱃전 · 널빤지 결 · 그늘과 빛 · 이물 기둥 (글자 없음)
  var i, b = (full ? 9 : 6) * s;
  g.fillStyle = WG.hdk; g.fillRect(-2 * s, -76 * s, 4 * s, 46 * s);
  g.fillStyle = WG.sdk; g.beginPath(); g.moveTo(-27 * s, -68 * s); g.quadraticCurveTo(0, -72 * s, 27 * s, -68 * s); g.quadraticCurveTo(33 * s + b * 0.4, -52 * s, 30 * s, -38 * s); g.quadraticCurveTo(0, -38 * s + b, -30 * s, -38 * s); g.quadraticCurveTo(-33 * s - b * 0.4, -52 * s, -27 * s, -68 * s); g.fill();
  g.fillStyle = WG.smid; g.beginPath(); g.moveTo(-25.6 * s, -66.6 * s); g.quadraticCurveTo(0, -70.4 * s, 25.6 * s, -66.6 * s); g.quadraticCurveTo(31.4 * s + b * 0.4, -52 * s, 28.6 * s, -39.6 * s); g.quadraticCurveTo(0, -39.6 * s + b, -28.6 * s, -39.6 * s); g.quadraticCurveTo(-31.4 * s - b * 0.4, -52 * s, -25.6 * s, -66.6 * s); g.fill();
  g.fillStyle = WG.sail; g.beginPath(); g.moveTo(-6 * s, -69 * s); g.quadraticCurveTo(20 * s, -68 * s, 24 * s, -64 * s); g.quadraticCurveTo(29 * s + b * 0.4, -52 * s, 26 * s, -41 * s); g.quadraticCurveTo(6 * s, -40 * s + b, -4 * s, -40 * s + b * 0.9); g.quadraticCurveTo(4 * s, -54 * s, -6 * s, -69 * s); g.fill();
  g.fillStyle = WG.sdk; for (i = 1; i < 4; i++) { var yy = -68 + i * 7.4, bb = b * i / 4; g.beginPath(); g.moveTo(-30 * s, yy * s); g.quadraticCurveTo(0, yy * s + bb, 30 * s, yy * s); g.lineTo(30 * s, yy * s + 1 * s); g.quadraticCurveTo(0, yy * s + 1 * s + bb, -30 * s, yy * s + 1 * s); g.fill(); }
  function hullP(m) { g.beginPath(); g.moveTo(-36 * s - m, -48 * s - m); g.quadraticCurveTo(-24 * s, -34 * s, -18 * s - m, -38 * s); g.lineTo(18 * s + m, -38 * s); g.quadraticCurveTo(24 * s, -34 * s, 36 * s + m, -48 * s - m); g.quadraticCurveTo(30 * s, -20 * s, 0, 10 * s + m); g.quadraticCurveTo(-30 * s, -20 * s, -36 * s - m, -48 * s - m); g.closePath(); }
  g.fillStyle = WG.hdk; hullP(2 * s); g.fill();
  g.save(); hullP(0); g.clip();
  g.fillStyle = WG.hmid; g.fillRect(-40 * s, -52 * s, 40 * s, 66 * s); g.fillStyle = WG.hull; g.fillRect(0, -52 * s, 40 * s, 66 * s);
  g.fillStyle = WG.hhi; g.beginPath(); g.moveTo(4 * s, -38 * s); g.quadraticCurveTo(22 * s, -30 * s, 30 * s, -44 * s); g.lineTo(34 * s, -44 * s); g.quadraticCurveTo(26 * s, -22 * s, 4 * s, 2 * s); g.fill();
  g.strokeStyle = WG.hdk; g.lineWidth = 1.1 * s; for (i = 1; i < 6; i++) { var yy2 = -38 + i * 8; g.beginPath(); g.moveTo(-40 * s, (yy2 - 14) * s); g.quadraticCurveTo(0, (yy2 + 6) * s, 40 * s, (yy2 - 14) * s); g.stroke(); }
  g.restore();
  g.fillStyle = WG.hdk; poly(g, [[-3.4 * s, -50 * s], [3.4 * s, -50 * s], [2 * s, 9 * s], [-2 * s, 9 * s]]); g.fillStyle = WG.hhi; poly(g, [[-1.6 * s, -48.6 * s], [1.6 * s, -48.6 * s], [0.6 * s, 6 * s], [-0.6 * s, 6 * s]]);
  g.fillStyle = WG.hhi; poly(g, [[-36 * s, -48 * s], [-33 * s, -49 * s], [-20 * s, -39.6 * s], [-22 * s, -38.4 * s]]); poly(g, [[36 * s, -48 * s], [33 * s, -49 * s], [20 * s, -39.6 * s], [22 * s, -38.4 * s]]);
}
function curl(g, H, w, a) {      // 끝이 말려 부서지는 파도 (네 겹)
  [[WG.foam, 1.08], [WG.sky, 0.98], [WG.sea, 0.84], [WG.deep, 0.5]].forEach(function (C) { var h = H * C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-6, 6); g.quadraticCurveTo(10, -h * 0.3, 22, -h * 0.76); g.quadraticCurveTo(32, -h * 1.18, 50, -h * 0.9); g.quadraticCurveTo(58, -h * 0.66, 51, -h * 0.42 + 2 * sin(w)); g.quadraticCurveTo(46, -h * 0.62, 40, -h * 0.5); g.quadraticCurveTo(52, -h * 0.1, 64, 6); g.closePath(); g.fill(); });
  g.fillStyle = WG.foam; for (var i = 0; i < 5; i++) { blob(g, 30 + i * 5.4, -H * (1.02 - Math.abs(i - 2) * 0.06) + sin(w + i) * 1.2, 3.4, 2.4); g.fill(); }
}
function skiff(g, s) {      // 뒤따르는 작은 배 (옆모습)
  g.fillStyle = WG.hdk; poly(g, [[-16 * s, -4 * s], [16 * s, -4 * s], [12 * s, 3 * s], [-12 * s, 3 * s]]); g.fillStyle = WG.hull; poly(g, [[-14.6 * s, -3 * s], [14.6 * s, -3 * s], [11 * s, 1.8 * s], [-11 * s, 1.8 * s]]);
  g.fillStyle = WG.hdk; g.fillRect(-0.8 * s, -24 * s, 1.6 * s, 21 * s); g.fillStyle = WG.sdk; g.beginPath(); g.moveTo(-9 * s, -22 * s); g.lineTo(9 * s, -22 * s); g.quadraticCurveTo(12 * s, -13 * s, 9 * s, -6 * s); g.lineTo(-9 * s, -6 * s); g.quadraticCurveTo(-6 * s, -13 * s, -9 * s, -22 * s); g.fill();
  g.fillStyle = WG.sail; g.beginPath(); g.moveTo(-7.6 * s, -20.6 * s); g.lineTo(7.6 * s, -20.6 * s); g.quadraticCurveTo(10 * s, -13 * s, 7.6 * s, -7.4 * s); g.lineTo(-7.6 * s, -7.4 * s); g.quadraticCurveTo(-5 * s, -13 * s, -7.6 * s, -20.6 * s); g.fill();
}
X.kind('wang_prow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.14)), a = f < 0.72 ? u01(f / 0.04) : (1 - f) / 0.28, s = (p.big ? 0.8 : 0.72) * (0.5 + 0.5 * q), py = y + 4 - 26 * (1 - q) + (V.calmN ? 0 : sin(f * 12) * 1.2), sp = u01((f - 0.06) / 0.5), w = V.calmN ? 0 : f * 16, i, k;
  if (!p.lean) for (i = 0; i < 3; i++) { var fx = x + (i - 1) * 40, fy = py - 34 - (i === 1 ? 8 : 0), fq = out(u01((f - 0.08 - i * 0.05) / 0.3)); g.globalAlpha = a * fq * 0.85; g.save(); g.translate(fx, fy + (1 - fq) * 10); skiff(g, 0.7); g.restore(); g.globalAlpha = a * fq * 0.7; g.fillStyle = WG.foam; blob(g, fx, fy + 3, 14, 2); g.fill(); }
  g.globalAlpha = a; g.save(); g.translate(x, py); prow(g, s, p.big); g.restore();
  for (k = -1; k <= 1; k += 2) { g.save(); g.translate(x + k * 4, py + 8); g.scale(k * (0.7 + 0.5 * sp), 0.7 + 0.5 * sp); curl(g, (p.big ? 30 : 26) * (0.5 + 0.5 * q), w + k, a * (1 - u01((sp - 0.8) / 0.2) * 0.5)); g.restore();
    for (i = 0; i < (p.lean ? 3 : 7); i++) { var d = sp * (0.5 + hs(i + k * 9, p.sd) * 0.7); g.globalAlpha = a * (1 - sp); g.fillStyle = i % 2 ? WG.foam : W; blob(g, x + k * (40 + 40 * d), py - 20 * d - hs(i + 5, p.sd) * 14 + sp * sp * 26, 2.4, 2.4); g.fill(); } }
  g.globalAlpha = 1;
} });
function wanggeon(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'wanggeon', own: 1,
    cast: function (c) { cast0(c, WG.sea, 'back', 0.3, 4); c.sfx('water'); c.fx('wang_prow', { x: c.cx, y: c.cy, big: big, lean: c.lite, dur: 1.2 }); },
    beat: function (c) {
      c.boom('water').shake(big ? 0.42 : 0.3).stop(big ? 0.07 : 0.05).light(c.cx, c.cy, big ? 44 : 36, WG.foam, 0.75, 0.3);
      c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 8, r: big ? 40 : 32, w: 4, c: WG.foam, dur: 0.55 });
      c.burst(c.cx, c.cy - 0.2, [WG.foam, WG.sea, W], big ? 14 : 10, { spd: 80, up: 70, life: 0.6, grav: 160, size: 3 });
    } });
}
wanggeon('w_wanggeon', false); wanggeon('w_wanggeon_x', true);

// ───────── 권율 · 화면 너비의 산성 성벽 위로 행주치마에 돌을 담아 나르는 사람들이 오가고, 크고 작은 돌이 소나기처럼 세 번 쏟아진다 (각성은 돌에 불이 붙는다) ─────────
var GW = { wall: '#8a8070', wdk: '#3a342c', whi: '#c8bca8', rock: '#7a6a58', rdk: '#2a241c', rhi: '#b8a890', flag: '#2f4f8a', fire: '#ff7a2a', man: '#2a2018', apron: '#e8dcc0' };
X.kind('gwon_wall', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 앞에 선다
  var a = X.env(f, 0.08, 0.2), up = out(u01(f / 0.2)), i, s = p.s, top = y - 6 - 16 * up, L = x - 170, R = x + 170;
  g.globalAlpha = a; g.fillStyle = GW.wdk; g.fillRect(L, top - 1, R - L, y + 8 - top); g.fillStyle = GW.wall; g.fillRect(L, top, R - L, y + 6 - top);
  g.fillStyle = GW.wdk; for (i = 0; i < 4; i++) { var yy = top + 5 + i * 6; if (yy > y + 4) break; g.fillRect(L, yy, R - L, 1); for (var j = 0; j < 22; j++) g.fillRect(L + j * 16 + (i % 2) * 8, yy - 6, 1, 6); }      // 엇갈린 돌 결
  for (i = 0; i < 22; i++) { g.fillStyle = GW.wdk; g.fillRect(L + i * 16, top - 7, 10, 7); g.fillStyle = GW.whi; g.fillRect(L + i * 16 + 1, top - 6, 8, 1.4); }      // 성가퀴
  g.fillStyle = GW.wdk; g.fillRect(x - s * 30, top - 40, 1.6, 34); g.fillStyle = GW.flag; poly(g, [[x - s * 30, top - 40], [x - s * 46, top - 35 + sin(f * 9) * 2], [x - s * 30, top - 29]]);
  for (i = 0; i < (p.lean ? 3 : 6); i++) {      // 행주치마에 돌을 담아 나르는 사람들의 그림자
    var ph = (f * 0.5 + i / 6 + hs(i, 3) * 0.1) % 1, mx = x - s * 70 + s * ph * 170 + (i % 2 ? 0 : s * 8), my = top + 3, bob = V.calmN ? 0 : Math.abs(sin(f * 22 + i)) * 1.6;
    g.globalAlpha = a * u01((1 - Math.abs(ph - 0.5) * 2) * 4); g.save(); g.translate(mx, my); g.scale(1.6, 1.6); g.translate(-mx, -my); g.fillStyle = GW.man;
    poly(g, [[mx - 3, my - 8 - bob], [mx + 3, my - 8 - bob], [mx + 5.5, my], [mx - 5.5, my]]); blob(g, mx, my - 11 - bob, 2.4, 2.4); g.fill(); blob(g, mx - s * 1.6, my - 13.4 - bob, 1.4, 1.2); g.fill();
    g.fillStyle = GW.apron; blob(g, mx + s * 3.4, my - 5 - bob, 3.4, 2.6); g.fill(); g.fillStyle = GW.rock; blob(g, mx + s * 3.2, my - 6.4 - bob, 1.4, 1.1); g.fill(); blob(g, mx + s * 4.6, my - 6 - bob, 1.1, 0.9); g.fill(); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('gwon_stone', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 성에서 솟아 떨어지는 돌 소나기 (닿는 때가 박자와 같다)
  var q = u01(f), sx = (p.x0 - p.x) * 16, sy = (p.y0 - p.y) * 16 - 18, i, n = p.lean ? 5 : p.big ? 16 : 13;
  for (i = 0; i < n; i++) { var lag = hs(i + 30, p.sd) * 0.18, qq = u01((q - lag) / (1 - lag)); if (qq <= 0) continue;
    var ox = (hs(i, p.sd) - 0.5) * 70, oy = (hs(i + 4, p.sd) - 0.5) * 34, bx = sx + (hs(i + 12, p.sd) - 0.5) * 80, px = x + bx * (1 - qq) + ox * qq, py = y - 6 + sy * (1 - qq) + oy * qq - sin(PI * qq) * 44, r = 2 + Math.pow(hs(i + 8, p.sd), 2) * 7;
    if (p.big) { g.globalAlpha = 0.85; g.fillStyle = GW.fire; frame(g, px, py, Math.atan2(oy - sy - PI * 44 * cos(PI * qq), ox - bx) + PI, function () { lens(g, 0, r * 3.4, r * 0.9); g.fill(); }); }
    g.globalAlpha = 1; g.fillStyle = GW.rdk; blob(g, px, py, r + 1.1, r * 0.85 + 1.1); g.fill(); g.fillStyle = GW.rock; blob(g, px, py, r, r * 0.85); g.fill(); g.fillStyle = GW.rhi; blob(g, px - r * 0.3, py - r * 0.3, r * 0.34, r * 0.24); g.fill(); }
  g.globalAlpha = 1;
} });
function gwonyul(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwonyul', own: 1,
    cast: function (c) { cast0(c, GW.whi, 'rise', 0.3, 3); c.sfx('shout'); c.fx('gwon_wall', { x: c.ux, y: c.uy, s: c.s0, lean: c.lite, dur: 2.2 }); },
    mark: function (c, e) { var T = 0.55; B.forEach(function (b) { c.fx('gwon_stone', { x: c.cx, y: c.cy, x0: c.ux, y0: c.uy, big: big, lean: c.lite, d: max(0, e.dur + b - T), dur: T }); }); },
    beat: function (c, i, last) {
      c.boom('quakeHit').shake(last ? (big ? 0.4 : 0.3) : 0.18).light(c.cx, c.cy, 34, big ? GW.fire : GW.whi, 0.6, 0.2);
      c.burst(c.cx, c.cy, [GW.rock, GW.rdk, big ? GW.fire : GW.rhi], last ? 12 : 8, { spd: 70, up: 60, life: 0.5, grav: 160, size: 3 });
      if (last) c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 32, n: 8, c: big ? GW.fire : GW.whi, dur: 2 });
    } });
}
gwonyul('w_gwonyul', false); gwonyul('w_gwonyul_x', true);

// ───────── 양만춘 · 성벽 위에서 큰 활을 끝까지 당겨 오래 겨누고, 화살 하나가 먼 적에게 꽂힌다. 지나간 자리에 바람 길이 길게 남고 끝에서 큰 섬광이 터진다 (각성은 금빛) ─────────
var YM = { wall: '#8a8070', wdk: '#3a342c', bow: '#7a4a2a', bhi: '#b8804a', string: '#f4f0e8', arrow: '#3a2a1a', fea: '#e8e0d0', gold: '#ffd24a', red: '#d8342c', skin: '#f0c89a', sdk: '#5a3a22', wind: '#dff4ff' };
X.kind('yang_draw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이의 뒤쪽에 크게: 활 · 끝까지 당긴 시위와 손 · 활을 쥔 손
  var a = X.env(f, 0.05, 0.08), pull = out(u01(f / 0.75)), s = p.s, i, P = 32 * pull, gold = p.big ? YM.gold : '#dfe4ee';
  g.globalAlpha = a; g.fillStyle = YM.wdk; g.fillRect(x - 26, y + 2, 52, 10); g.fillStyle = YM.wall; g.fillRect(x - 25, y + 3, 50, 8); g.fillStyle = YM.wdk; for (i = 0; i < 6; i++) g.fillRect(x - 25 + i * 9, y - 2, 5, 5);      // 발밑의 성벽
  frame(g, x - s * 6, y - 16, p.a, function () {
    band(g, [[-4, -36], [10, -24], [15, -10], [16, 0], [15, 10], [10, 24], [-4, 36]], 2.8, 2.8, K, YM.bow, YM.bhi, a);      // 큰 활
    g.globalAlpha = a; g.fillStyle = YM.string; poly(g, [[-4, -36], [-P, 0], [-4, 36], [-P + 1, 0]]);
    g.fillStyle = K; g.fillRect(-P, -1.4, 62, 2.8); g.fillStyle = YM.arrow; g.fillRect(-P, -0.7, 61, 1.4); g.fillStyle = YM.fea; poly(g, [[-P, 0], [-P - 6, -4], [-P + 6, 0], [-P - 6, 4]]);
    g.fillStyle = K; poly(g, [[60 - P, -4], [70 - P, 0], [60 - P, 4]]); g.fillStyle = gold; poly(g, [[61 - P, -2.8], [68 - P, 0], [61 - P, 2.8]]);
    g.save(); g.translate(-P - 2, 0); g.rotate(PI); fist(g, 1.25, YM.skin, YM.sdk, a); g.restore();      // 시위를 당긴 손
    g.save(); g.translate(12, 0); fist(g, 1.2, YM.skin, YM.sdk, a); g.restore();      // 활을 쥔 손
    if (pull > 0.95) { g.globalAlpha = a * (sin(f * 30) * 0.4 + 0.6); g.fillStyle = p.big ? YM.gold : W; g.save(); g.translate(70 - P, 0); lens(g, -8, 8, 1.6); g.fill(); g.rotate(PI / 2); lens(g, -6, 6, 1.2); g.fill(); g.restore(); }
  });
  g.globalAlpha = 1;
} });
X.kind('yang_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), q = out(u01(f / 0.16)), a = f < 0.5 ? 1 : (1 - f) / 0.5, L = A.D * q, i, gold = p.big ? YM.gold : W;
  frame(g, x, y - 16, A.a, function () {
    for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.5 - i * 0.14); g.fillStyle = i ? YM.wind : gold; lens(g, 0, L, 2 + i * 3 + f * 6); g.save(); g.translate(0, (i - 1) * 2); g.fill(); g.restore(); }      // 길게 남는 바람 길
    if (!p.lean) for (i = 0; i < 5; i++) { var u = (i + 0.5) / 5 * L, w = 5 + f * 10; g.globalAlpha = a * 0.6; g.fillStyle = YM.wind; g.save(); g.translate(u, (i % 2 ? -1 : 1) * (5 + f * 6)); lens(g, -14, 14, 0.9); g.fill(); g.restore(); }
    if (f < 0.3) { g.globalAlpha = 1; g.translate(L, 0); g.fillStyle = YM.arrow; g.fillRect(-20, -0.9, 20, 1.8); g.fillStyle = YM.fea; poly(g, [[-20, 0], [-25, -3.6], [-16, 0], [-25, 3.6]]); g.fillStyle = gold; poly(g, [[0, -3], [7, 0], [0, 3]]); }
  });
  if (q >= 1) { var t = A.t, e = u01((f - 0.16) / 0.5); if (e < 1) {      // 끝에서 터지는 큰 섬광
    g.globalAlpha = (1 - e) * 0.5; g.fillStyle = gold; blob(g, t[0], t[1] - 10, 10 + e * 30, 10 + e * 30); g.fill();
    g.globalAlpha = 1 - e; g.fillStyle = W; blob(g, t[0], t[1] - 10, 9 * (1 - e) + 3, 9 * (1 - e) + 3); g.fill();
    for (i = 0; i < 8; i++) frame(g, t[0], t[1] - 10, i * PI / 4 + 0.2, function () { g.fillStyle = i % 2 ? gold : W; lens(g, 4, (i % 2 ? 26 : 44) * out(e) + 8, i % 2 ? 2 : 3); g.fill(); });
    g.fillStyle = YM.red; for (i = 0; i < 4; i++) frame(g, t[0], t[1] - 11, i * PI / 2 + PI / 4, function () { lens(g, 3, 6 + e * 12, 1.6); g.fill(); }); } }
  g.globalAlpha = 1;
} });
function yangmanchun(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 0.75 : 0.6], w: [1], desc: S.desc });      // 낱말은 그대로라 약점 문장도 그대로 둔다
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yangmanchun', own: 1,
    cast: function (c) { cast0(c, YM.gold, 'sink', B[0], 1); c.sfx('charge'); c.fx('yang_draw', { x: c.ux, y: c.uy, s: c.s0, a: c.a0, big: big, dur: B[0] + 0.05 }); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('yang_shot', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: 1 });
      c.boom('arrow').stop(big ? 0.08 : 0.06); if (!c.calm) c.streak(big ? 8 : 5, c.a0, big ? YM.gold : W, 0.3, 0.2);
      c.at(0.16, function () { c.sfx('crit').shake(big ? 0.34 : 0.24).flash(big ? YM.gold : W, 0.22).light(T.x, T.y - 0.5, big ? 44 : 36, big ? YM.gold : W, 0.85, 0.3); });
    } });
}
yangmanchun('w_yangmanchun', false); yangmanchun('w_yangmanchun_x', true);
})();
