// 명품 필살기 (q): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛 이야기의 열 사람. 그 사람의 이야기에서 한 장면씩:
//   장보고 = 바다를 메운 돛배, 레오니다스 = 좁은 골짜기에서 겹쳐 닫히는 방패벽과 화살로 어두운 하늘, 칭기즈 칸 = 지평선에서 밀려오는 말떼,
//   항우 = 배를 가라앉히고 솥을 깨는 결심, 아킬레우스 = 둥근 방패와 쉬지 않는 창끝, 서산대사 = 도는 염주와 피는 연꽃,
//   사명대사 = 주먹마다 울리는 큰 종, 왕건 = 물살을 가르고 들이받는 뱃머리, 권율 = 산성 위에서 날아오는 돌, 양만춘 = 성벽 위의 화살 하나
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

// ───────── 레오니다스 · 양쪽 바위벽이 좁혀 들고, 둥근 방패가 겹쳐 닫혀 벽이 된다. 화살로 하늘이 어두워지지만 방패에 부딪혀 튄다 ─────────
var LN = { bronze: '#a8702a', bdk: '#2e1a06', bhi: '#f0c070', red: '#b8241e', rock: '#5a5048', rdk: '#2a2420', arrow: '#2a2420', sky: '#2a2a3a' };
X.kind('leo_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.25), close = out(f / 0.3), i, n = p.big ? 7 : 5, s = p.s, fx = x + s * 22;
  g.globalAlpha = a * 0.9; g.fillStyle = LN.rdk; [-1, 1].forEach(function (k) { var ox = x + k * (70 - 26 * close); poly(g, [[ox, y - 60], [ox + k * 40, y - 70], [ox + k * 46, y + 20], [ox - k * 4, y + 24], [ox + k * 6, y - 20]]); });      // 좁은 골짜기의 바위벽
  g.fillStyle = LN.rock; [-1, 1].forEach(function (k) { var ox = x + k * (72 - 26 * close); poly(g, [[ox + k * 4, y - 56], [ox + k * 36, y - 64], [ox + k * 42, y + 16], [ox + k * 2, y + 20], [ox + k * 10, y - 18]]); });
  for (i = n - 1; i >= 0; i--) {      // 겹쳐 닫히는 방패벽: 옆에서 본 길쭉한 둥근 방패, 그 위로 붉은 깃의 투구, 앞으로 비스듬한 창 (문양 없음)
    var t = u01(close * 1.4 - i * 0.07), oy = y - 2 + (i - (n - 1) / 2) * 16, ox = fx + s * (i % 2) * 8 + s * (1 - t) * 46;
    g.globalAlpha = a; g.fillStyle = LN.bdk; frame(g, ox - s * 1, oy - 8, s > 0 ? -0.45 : PI + 0.45, function () { g.fillRect(-8, -0.9, 36, 1.8); g.fillStyle = LN.bhi; poly(g, [[28, -2.6], [35, 0], [28, 2.6]]); });
    g.fillStyle = LN.bdk; blob(g, ox - s * 4, oy - 15, 4.6, 4.4); g.fill(); g.fillStyle = LN.bronze; blob(g, ox - s * 4, oy - 15, 3.6, 3.4); g.fill(); g.fillStyle = LN.bdk; g.fillRect(ox - s * 4 - 0.6, oy - 15, 1.2, 4);
    g.globalAlpha = a; g.fillStyle = LN.bdk; blob(g, ox, oy, 6.4, 12); g.fill(); g.fillStyle = LN.bronze; blob(g, ox, oy, 5.2, 10.8); g.fill(); g.fillStyle = LN.bdk; blob(g, ox, oy, 3.4, 7.6); g.fill(); g.fillStyle = LN.bronze; blob(g, ox, oy, 2.6, 6.6); g.fill(); g.fillStyle = LN.bhi; blob(g, ox - s * 2.6, oy - 5, 1.2, 2.6); g.fill();
    band(g, [[ox - s * 10, oy - 14], [ox - s * 5, oy - 22], [ox + s * 1, oy - 18]], 1.6, 3, LN.bdk, LN.red, 0, a);      // 앞에 그리는 투구의 붉은 깃
  }
  if (p.big) { g.globalAlpha = a; g.fillStyle = LN.red; poly(g, [[x - s * 3, y - 14], [x - s * 14, y - 4 + sin(f * 8) * 2], [x - s * 10, y + 4], [x - s * 2, y - 6]]); }
  g.globalAlpha = 1;
} });
X.kind('leo_arrows', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.1, 0.3), i, n = p.lean ? 10 : 22, q, px, py, hit, s = p.s;
  g.globalAlpha = a * 0.35; g.fillStyle = LN.sky; g.fillRect(x - 140, y - 110, 280, 70);      // 화살로 어두운 하늘
  for (i = 0; i < n; i++) {
    q = (f * 1.6 + hs(i, p.sd)) % 1; px = x + s * 60 + (hs(i + 5, p.sd) - 0.5) * 120 - q * s * 50; py = y - 100 + q * 92; hit = px * s < (x + s * 26) * s;
    g.globalAlpha = a * (hit ? 1 - q : 0.9); g.fillStyle = LN.arrow; frame(g, px, py, hit ? -2.2 * s : PI - 1.1 * s * 0.5 + PI / 2, function () { g.fillRect(-6, -0.6, 12, 1.2); poly(g, [[6, -1.8], [9, 0], [6, 1.8]]); g.fillStyle = LN.bhi; g.fillRect(-7, -1.2, 2, 2.4); });
  }
  g.globalAlpha = 1;
} });
function leonidas(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'leonidas', own: 1,
    cast: function (c) { cast0(c, LN.bronze, 'sink', 0.3, 3); c.sfx('shieldUp'); },
    beat: function (c) {
      c.fx('leo_wall', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: big ? 1.6 : 1.3 });
      c.fx('leo_arrows', { x: c.ux, y: c.uy, s: c.s0, lean: c.lite, d: 0.25, dur: 1.1 });
      c.at(0.3, function () { c.boom('shieldSlam').shake(big ? 0.3 : 0.2).stop(0.05).light(c.ux + c.s0, c.uy, 34, LN.bronze, 0.7, 0.3); });
      c.at(0.55, function () { c.sfx('shout'); c.near(c.ux, c.uy, big ? 4 : 3, function (x, y) { c.burst(x, y - 0.6, [LN.red, W], 2, { spd: 20, up: 20, life: 0.4, size: 2 }); }, 6); });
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

// ───────── 항우 · 뒤에서 배가 가라앉고, 머리 위의 솥이 깨져 흩어진다. 돌아갈 길을 끊은 창이 땅을 내리친다 ─────────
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
function xiangyu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'xiangyu', own: 1,
    cast: function (c) { cast0(c, XY.bronze, 'rise', 0.3, 4); c.sfx('shout'); c.fx('xiang_vow', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: 1.4 }); },
    beat: function (c) {
      c.at(0.45, function () { c.boom('shieldSlam').shake(0.18).light(c.o[0], c.o[1] - 2, 30, XY.bhi, 0.6, 0.2); });
      c.at(0.7, function () { if (!c.calm) c.pose('hop', 0.3, 7);
        c.at(0.25, function () { c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(c.o[0], c.o[1], big ? 44 : 34, XY.fire, 0.8, 0.3);
          c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: big ? 36 : 28, n: 9, c: XY.fire, dur: 2.2 }); c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 40 : 30, w: 4, c: XY.bhi, dur: 0.5 });
          c.burst(c.o[0], c.o[1], [XY.crack, XY.bronze, XY.fire], big ? 14 : 10, { spd: 70, up: 70, life: 0.6, grav: 160, size: 2 }); }); });
    } });
}
xiangyu('w_xiangyu', false); xiangyu('w_xiangyu_x', true);

// ───────── 아킬레우스 · 금빛 둥근 방패를 앞세우고, 긴 창끝이 쉬지 않고 같은 자리를 꿰뚫는다 (각성은 창끝이 빛으로 길어진다) ─────────
var AC = { gold: '#e0a838', gdk: '#4a2e08', ghi: '#fff0c0', bronze: '#8a5a1c', shaft: '#6a4a2a', tip: '#e8ecf4', red: '#c8241e' };
X.kind('achi_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), a = f < 0.85 ? 1 : (1 - f) / 0.15, n = p.n, i, q, ext, s = p.s;
  frame(g, x, y - 6, A.a, function () {
    for (i = 0; i < n; i++) { q = u01((f - i * 0.75 / n) / 0.16); if (q <= 0 || q >= 1) continue; ext = sin(PI * q) * (A.D + 4); var z = (hs(i, p.sd) - 0.5) * 8;
      g.globalAlpha = a * 0.4; g.fillStyle = p.big ? AC.ghi : '#ffe48a'; lens(g, ext * 0.2, ext + (p.big ? 34 : 14), 4.2); g.save(); g.translate(0, z); g.fill(); g.globalAlpha = a; g.fillStyle = K; g.fillRect(ext - 40, -2, 40, 4); g.fillStyle = AC.shaft; g.fillRect(ext - 39, -1.2, 39, 2.4); g.fillStyle = K; poly(g, [[ext - 1, -5.4], [ext + 16, 0], [ext - 1, 5.4]]); g.fillStyle = AC.tip; poly(g, [[ext, -3.8], [ext + 13, 0], [ext, 3.8]]); g.fillStyle = W; g.fillRect(ext + 2, -0.6, 9, 1.2); g.restore(); }
  });
  g.save(); g.translate(x + s * 8, y - 10); g.globalAlpha = a; g.fillStyle = AC.gdk; blob(g, 0, 0, 9, 16); g.fill(); g.fillStyle = AC.gold; blob(g, 0, 0, 7.8, 14.6); g.fill(); g.fillStyle = AC.bronze; blob(g, 0, 0, 6, 11.4); g.fill(); g.fillStyle = AC.gold; blob(g, 0, 0, 4.4, 8.4); g.fill(); g.fillStyle = AC.bronze; blob(g, 0, 0, 2.6, 5); g.fill(); g.fillStyle = AC.ghi; blob(g, -s * 3.4, -8, 1.6, 3.6); g.fill(); g.restore();      // 옆에서 본 겹테 방패      // 겹테 둥근 방패 (문양 없음)
  g.globalAlpha = 1;
} });
function achilles(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'achilles', own: 1,
    cast: function (c) { cast0(c, AC.gold, 'back', 0.25, 3); c.sfx('swoosh'); },
    beat: function (c) {
      var T = tgt(c), n = big ? 6 : 5;
      c.fx('achi_spear', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, s: c.s0, n: n, big: big, dur: 1 });
      for (var i = 0; i < n; i++) (function (i) { c.at(i * 0.75 / n + 0.08, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.sfx('slash').light(x, y, 22, AC.gold, 0.45, 0.1); c.burst(x, y - 0.3, [AC.gold, W, AC.tip], 3, { spd: 70, up: 12, life: 0.25, size: 2 }); if (!c.calm) c.lunge(c.dx, c.dy); if (i === n - 1) c.shake(big ? 0.34 : 0.24).stop(0.06); }); })(i);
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

// ───────── 왕건 · 물살을 가르는 큰 뱃머리가 적 한가운데로 들이받고, 아군이 그 위에서 뛰어든다 (각성은 돛에 바람이 가득) ─────────
var WG = { hull: '#6a3a1c', hdk: '#2a160a', hhi: '#a8683a', sail: '#e8dcc0', sdk: '#8a7a5a', sea: '#3a8ad8', foam: '#e8f8ff', gold: '#ffd24a' };
X.kind('wang_prow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var dx = (p.x1 - p.x) * 16, dy = (p.y1 - p.y) * 16, q = out(u01(f / 0.45)), a = f < 0.75 ? 1 : (1 - f) / 0.25, D = Math.sqrt(dx * dx + dy * dy) || 1, s = p.big ? 1.35 : 1.15;
  frame(g, x + dx * q - dx / D * 20, y - 6 + dy * q - dy / D * 20, Math.atan2(dy, dx), function () {
    var i; for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.8 - i * 0.2); g.fillStyle = i % 2 ? WG.sea : WG.foam; lens(g, -40 - i * 10, 14, 7 + i * 3); g.save(); g.translate(0, (i - 1) * 8); g.fill(); g.restore(); }      // 갈라지는 물살
    g.globalAlpha = a; g.fillStyle = WG.hdk; poly(g, [[-34 * s, -8 * s], [6 * s, -8 * s], [22 * s, 0], [6 * s, 8 * s], [-34 * s, 8 * s]]); g.fillStyle = WG.hull; poly(g, [[-32 * s, -6.6 * s], [5 * s, -6.6 * s], [19 * s, 0], [5 * s, 6.6 * s], [-32 * s, 6.6 * s]]);
    g.fillStyle = WG.hhi; for (i = 0; i < 3; i++) g.fillRect((-28 + i * 10) * s, -1 * s, 7 * s, 2 * s); g.fillStyle = WG.hdk; g.fillRect(-14 * s, -1.4 * s, 1.6 * s, 2.8 * s);
    g.fillStyle = WG.sdk; poly(g, [[-22 * s, -7 * s], [-8 * s, -7 * s], [-6 * s, -24 * s - (p.big ? 4 : 0)], [-24 * s, -22 * s]]); g.fillStyle = WG.sail; poly(g, [[-21 * s, -8 * s], [-9 * s, -8 * s], [-7.4 * s, -22.6 * s - (p.big ? 4 : 0)], [-22.6 * s, -21 * s]]);
    g.fillStyle = WG.sdk; for (i = 1; i < 4; i++) g.fillRect(-22 * s, (-8 - i * 3.6) * s, 14 * s, 0.7 * s);
  });
  g.globalAlpha = 1;
} });
function wanggeon(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'wanggeon', own: 1,
    cast: function (c) { cast0(c, WG.sea, 'back', 0.3, 4); c.sfx('water'); c.fx('wang_prow', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, big: big, dur: 0.9 }); },
    beat: function (c) {
      c.boom('water').shake(big ? 0.4 : 0.28).stop(big ? 0.07 : 0.05).light(c.cx, c.cy, big ? 42 : 34, WG.foam, 0.75, 0.3);
      c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 6, r: big ? 32 : 24, w: 3, c: WG.foam, dur: 0.5 });
      c.burst(c.cx, c.cy - 0.2, [WG.foam, WG.sea, W], big ? 14 : 10, { spd: 70, up: 60, life: 0.6, grav: 160, size: 2 });
    } });
}
wanggeon('w_wanggeon', false); wanggeon('w_wanggeon_x', true);

// ───────── 권율 · 산성의 돌담 뒤에서 돌이 하늘로 솟아 세 번 쏟아진다 (각성은 돌에 불이 붙는다) ─────────
var GW = { wall: '#8a8070', wdk: '#3a342c', whi: '#c8bca8', rock: '#7a6a58', rdk: '#2a241c', rhi: '#b8a890', flag: '#2f4f8a', fire: '#ff7a2a' };
X.kind('gwon_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.2), up = out(f / 0.2), i, s = p.s, wx = x - s * 6, h = 20 * up;
  g.globalAlpha = a; g.fillStyle = GW.wdk; g.fillRect(wx - 26, y + 4 - h - 1, 52, h + 2); g.fillStyle = GW.wall; g.fillRect(wx - 25, y + 4 - h, 50, h);
  g.fillStyle = GW.wdk; for (i = 0; i < 6; i++) g.fillRect(wx - 25 + i * 9, y + 4 - h - 5, 6, 5);      // 성가퀴
  g.fillStyle = GW.whi; for (i = 0; i < 6; i++) g.fillRect(wx - 24 + i * 9, y + 4 - h - 4, 4, 1);
  g.fillStyle = GW.wdk; for (i = 0; i < 3; i++) g.fillRect(wx - 25, y + 4 - h + 5 + i * 5, 50, 0.8);
  g.fillStyle = GW.wdk; g.fillRect(wx + s * 18, y - h - 26, 1.2, 24); g.fillStyle = GW.flag; poly(g, [[wx + s * 19, y - h - 26], [wx + s * 30, y - h - 22 + sin(f * 9) * 1.4], [wx + s * 19, y - h - 18]]);
  g.globalAlpha = 1;
} });
X.kind('gwon_stone', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 성에서 솟아 떨어지는 돌 (닿는 때가 박자와 같다)
  var q = u01(f), sx = (p.x0 - p.x) * 16, sy = (p.y0 - p.y) * 16 - 20, i;
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var ox = (hs(i, p.sd) - 0.5) * 30, oy = (hs(i + 4, p.sd) - 0.5) * 14, px = x + sx * (1 - q) + ox * q, py = y - 6 + sy * (1 - q) + oy * q - sin(PI * q) * 60, r = 4 + hs(i + 8, p.sd) * 3;
    g.globalAlpha = 1; if (p.big) { g.fillStyle = GW.fire; frame(g, px, py, Math.atan2(py - (y - 6 + sy), px - x - sx) + PI, function () { lens(g, 0, 14, r * 0.8); g.fill(); }); }
    g.fillStyle = GW.rdk; blob(g, px, py, r + 1, r * 0.85 + 1); g.fill(); g.fillStyle = GW.rock; blob(g, px, py, r, r * 0.85); g.fill(); g.fillStyle = GW.rhi; blob(g, px - r * 0.3, py - r * 0.3, r * 0.3, r * 0.22); g.fill(); }
  g.globalAlpha = 1;
} });
function gwonyul(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwonyul', own: 1,
    cast: function (c) { cast0(c, GW.whi, 'rise', 0.3, 3); c.sfx('shout'); c.fx('gwon_wall', { x: c.ux, y: c.uy, s: c.s0, dur: 2 }); },
    mark: function (c, e) { var T = 0.45; B.forEach(function (b) { c.fx('gwon_stone', { x: c.cx, y: c.cy, x0: c.ux, y0: c.uy, big: big, lean: c.lite, d: max(0, e.dur + b - T), dur: T }); }); },
    beat: function (c, i, last) {
      c.boom('quakeHit').shake(last ? (big ? 0.38 : 0.26) : 0.16).light(c.cx, c.cy, 30, big ? GW.fire : GW.whi, 0.6, 0.2);
      c.burst(c.cx, c.cy, [GW.rock, GW.rdk, big ? GW.fire : GW.rhi], last ? 10 : 6, { spd: 60, up: 50, life: 0.5, grav: 160, size: 2 });
      if (last) c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 26, n: 7, c: big ? GW.fire : GW.whi, dur: 2 });
    } });
}
gwonyul('w_gwonyul', false); gwonyul('w_gwonyul_x', true);

// ───────── 양만춘 · 성벽 위에서 오래 시위를 당기고, 화살 하나가 먼 적의 눈에 꽂힌다 (각성은 화살 끝이 금빛으로 탄다) ─────────
var YM = { wall: '#8a8070', wdk: '#3a342c', bow: '#7a4a2a', string: '#f4f0e8', arrow: '#3a2a1a', fea: '#e8e0d0', gold: '#ffd24a', red: '#d8342c' };
X.kind('yang_draw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.1), pull = out(f / 0.8), s = p.s, i;
  g.globalAlpha = a; g.fillStyle = YM.wdk; g.fillRect(x - 22, y + 2, 44, 10); g.fillStyle = YM.wall; g.fillRect(x - 21, y + 3, 42, 8); g.fillStyle = YM.wdk; for (i = 0; i < 5; i++) g.fillRect(x - 21 + i * 9, y - 2, 5, 5);      // 발밑의 성벽
  frame(g, x + s * 6, y - 10, p.a, function () {
    band(g, [[0, -13], [5, -6], [6, 0], [5, 6], [0, 13]], 1.6, 1.6, K, YM.bow, 0, a);      // 활
    g.globalAlpha = a; g.fillStyle = YM.string; poly(g, [[0, -13], [-12 * pull, 0], [0, 13], [-12 * pull + 0.8, 0]]); g.fillRect(-12 * pull - 0.4, -0.4, 0.8, 0.8);
    g.fillStyle = YM.arrow; g.fillRect(-12 * pull, -0.7, 24, 1.4); g.fillStyle = p.big ? YM.gold : '#c8ccd8'; poly(g, [[12 - 12 * pull + 12, -2.4], [18 - 12 * pull + 12, 0], [12 - 12 * pull + 12, 2.4]]);
    if (pull > 0.9) { g.globalAlpha = a * sin(f * 30) * 0.5 + 0.5; g.fillStyle = p.big ? YM.gold : W; g.fillRect(24 - 12 * pull + 6, -0.5, 3, 1); }
  });
  g.globalAlpha = 1;
} });
X.kind('yang_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), q = out(u01(f / 0.22)), a = f < 0.6 ? 1 : (1 - f) / 0.4, L = A.D * q;
  frame(g, x, y - 10, A.a, function () {
    g.globalAlpha = a * 0.45; g.fillStyle = p.big ? YM.gold : W; lens(g, 0, L, 2.4); g.fill(); g.globalAlpha = a; g.fillStyle = p.big ? YM.gold : YM.fea; lens(g, L * 0.4, L, 0.9); g.fill();      // 곧게 남는 화살의 길
    g.translate(L, 0); g.fillStyle = YM.arrow; g.fillRect(-16, -0.8, 16, 1.6); g.fillStyle = YM.fea; poly(g, [[-16, 0], [-20, -3], [-13, 0], [-20, 3]]); g.fillStyle = p.big ? YM.gold : '#e8ecf4'; poly(g, [[0, -2.6], [6, 0], [0, 2.6]]);
  });
  if (q >= 1 && f < 0.7) { var t = A.t, e = u01((f - 0.22) / 0.4); g.globalAlpha = 1 - e; g.fillStyle = YM.red; for (var i = 0; i < 4; i++) frame(g, t[0], t[1] - 11, i * PI / 2 + PI / 4, function () { lens(g, 3, 6 + e * 10, 1.4); g.fill(); }); }      // 눈에 꽂힌 자리
  g.globalAlpha = 1;
} });
function yangmanchun(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 0.75 : 0.6], w: [1], desc: S.desc });      // 낱말은 그대로라 약점 문장도 그대로 둔다
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yangmanchun', own: 1,
    cast: function (c) { cast0(c, YM.gold, 'sink', B[0], 1); c.sfx('charge'); c.fx('yang_draw', { x: c.ux, y: c.uy, s: c.s0, a: c.a0, big: big, dur: B[0] }); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('yang_shot', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, big: big, dur: 0.6 });
      c.boom('arrow').stop(big ? 0.08 : 0.06); if (!c.calm) c.streak(big ? 8 : 5, c.a0, big ? YM.gold : W, 0.3, 0.2);
      c.at(0.12, function () { c.sfx('crit').shake(big ? 0.3 : 0.2).light(T.x, T.y - 0.5, big ? 36 : 28, big ? YM.gold : W, 0.75, 0.25); });
    } });
}
yangmanchun('w_yangmanchun', false); yangmanchun('w_yangmanchun_x', true);
})();
