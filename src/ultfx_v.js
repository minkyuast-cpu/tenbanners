// 명품 필살기 (v): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이노스케 = 멧돼지 머리로 들이받으며 톱날 쌍검, 시노부 = 나비 떼와 등꽃 비, 도우마 = 금빛 쥘부채와 피는 얼음 연꽃, 키사메 = 물살을 가르는 큰 상어,
//   네지 = 도는 차크라 공과 땅의 팔괘 손바닥, 츠나데 = 큰 민달팽이가 갈라져 아군에게 간다, 지라이야 = 하늘에서 떨어지는 큰 두꺼비,
//   클로로 = 떠오른 책의 책장이 날아가 꽂힌다, 죠스케 = 부서진 조각이 되돌아와 붙는다, 폴나레프 = 은빛 기사의 가는 칼이 쉬지 않고 찌른다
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
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }
function wing(g, s, flap, c1, c2) { g.save(); g.scale(1, 0.5 + 0.5 * Math.abs(cos(flap))); g.fillStyle = c1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-8 * s, -10 * s, -2 * s, -9 * s); g.quadraticCurveTo(0, -4 * s, 0, 0); g.moveTo(0, 0); g.quadraticCurveTo(8 * s, -10 * s, 2 * s, -9 * s); g.quadraticCurveTo(0, -4 * s, 0, 0); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-6 * s, 6 * s, -1 * s, 5 * s); g.closePath(); g.moveTo(0, 0); g.quadraticCurveTo(6 * s, 6 * s, 1 * s, 5 * s); g.closePath(); g.fill(); g.restore(); }      // 나비 날개 (위 둘 · 아래 둘)

// ───────── 이노스케 · 멧돼지 머리를 숙이고 들이받으며, 톱날 쌍검이 지나간 자리를 들쭉날쭉 가른다 (각성은 마구 휘두르는 쌍검이 더 많다) ─────────
var IN = { fur: '#8a7a6a', fdk: '#2a2420', snout: '#e8b8a8', tusk: '#f4f0e8', blade: '#b8c0d0', bdk: '#3a4058', skin: '#f2d6b0' };
function boar(g, s) {      // 앞(+x)을 보는 멧돼지 탈: 털 · 코 · 엄니 · 귀
  g.fillStyle = IN.fdk; blob(g, 0, 0, 11 * s, 9 * s); g.fill(); g.fillStyle = IN.fur; blob(g, 0, 0, 9.6 * s, 7.8 * s); g.fill();
  g.fillStyle = IN.fdk; poly(g, [[-6 * s, -6 * s], [-4 * s, -13 * s], [-1 * s, -6 * s]]); poly(g, [[-1 * s, -7 * s], [2 * s, -13 * s], [3 * s, -6 * s]]);
  g.fillStyle = IN.snout; blob(g, 9 * s, 1.6 * s, 4 * s, 3.4 * s); g.fill(); g.fillStyle = IN.fdk; g.fillRect(8.6 * s, 0.6 * s, 1.2 * s, 1.2 * s); g.fillRect(10.6 * s, 0.6 * s, 1.2 * s, 1.2 * s);
  g.fillStyle = IN.tusk; poly(g, [[6 * s, 4 * s], [11 * s, 8 * s], [7 * s, 5.6 * s]]); g.fillStyle = W; g.fillRect(3 * s, -3 * s, 2 * s, 2 * s);
}
X.kind('ino_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.4)), a = f < 0.7 ? 1 : (1 - f) / 0.3, L = p.len * q, i;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.4; g.fillStyle = IN.fur; lens(g, -10, L, 9); g.fill();
    for (i = 0; i < (p.big ? 6 : 4); i++) { var t = (i + 0.5) / (p.big ? 6 : 4), P = [], k; if (t > q) break; for (k = 0; k <= 6; k++) P.push([L * t - 10 + k * 3.4, (k % 2 ? -1 : 1) * 6 * (i % 2 ? 1 : -1) * (1 - k / 7)]);      // 톱날 자국
      band(g, P, 2.2, 0.6, IN.bdk, IN.blade, W, a); }
    g.globalAlpha = a; g.translate(L, 0); boar(g, p.big ? 1.6 : 1.35);
  });
  g.globalAlpha = 1;
} });
function inosuke(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanjiru', own: 1,
    cast: function (c) { cast0(c, IN.fur, 'back', 0.2, 4); c.sfx('charge'); c.fx('ino_charge', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 0.8 }); },
    beat: function (c) {
      c.boom('slash').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, IN.blade, 0.4, 0.22);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [IN.blade, W, IN.fur], big ? 6 : 4, { spd: 90, up: 18, life: 0.35, size: 2 }); c.light(x, y, 26, IN.blade, 0.5, 0.15); }, 6);
    } });
}
inosuke('w_tanjiru', false); inosuke('w_tanjiru_x', true);

// ───────── 코쵸 시노부 · 나비 떼가 둘레를 날고 등꽃이 비처럼 내리며, 가는 칼끝이 한 번 반짝인다 (각성은 나비와 꽃이 더 많고 아군에게도 꽃잎이 내린다) ─────────
var SH = { wis: '#b88aff', wdk: '#4a2a8a', whi: '#f0e4ff', bfly: '#d8b4ff', bdk: '#3a1a6a', pink: '#ff9ad8', leaf: '#5aa84a' };
X.kind('shino_garden', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.25), i, n = p.lean ? 5 : p.n, an, r;
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var hx = x + (hs(i, p.sd) - 0.5) * 120, hy = y - 70 + (hs(i + 3, p.sd)) * 10, len = 12 + hs(i + 6, p.sd) * 10, k;      // 위에서 늘어진 등꽃 송이
    g.globalAlpha = a; g.fillStyle = SH.leaf; g.fillRect(hx - 0.6, hy - 6, 1.2, 6); for (k = 0; k < 5; k++) { g.fillStyle = k % 2 ? SH.wis : SH.whi; blob(g, hx, hy + k * len / 5, 3 - k * 0.4, 2.4 - k * 0.3); g.fill(); }
    var q = (f * 1.2 + hs(i + 9, p.sd)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = SH.wis; blob(g, hx + sin(q * 6) * 6, hy + len + q * 60, 1.6, 1.2); g.fill(); }
  for (i = 0; i < n; i++) { an = hs(i, p.sd) * PI * 2 + f * (2 + hs(i + 2, p.sd) * 2); r = (p.big ? 46 : 36) * (0.4 + hs(i + 5, p.sd) * 0.6);
    g.globalAlpha = a; g.save(); g.translate(x + cos(an) * r, y - 14 + sin(an) * r * 0.5 + sin(f * 8 + i) * 4); wing(g, 1.1, V.calmN ? 0 : f * 22 + i, SH.bdk, SH.bfly); g.restore(); g.save(); g.translate(x + cos(an) * r, y - 14 + sin(an) * r * 0.5 + sin(f * 8 + i) * 4); wing(g, 0.8, V.calmN ? 0 : f * 22 + i, i % 3 ? SH.bfly : SH.pink, SH.whi); g.restore(); }
  g.globalAlpha = 1;
} });
X.kind('shino_sting', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.2), a = f < 0.5 ? 1 : (1 - f) / 0.5;
  frame(g, x, y - 8, p.a, function () { g.globalAlpha = a * 0.4; g.fillStyle = SH.wis; lens(g, 0, 40 * e, 3); g.fill(); g.globalAlpha = a; g.fillStyle = SH.wdk; g.fillRect(0, -0.8, 34 * e, 1.6); g.fillStyle = W; g.fillRect(4, -0.3, 30 * e, 0.6); g.fillStyle = SH.pink; g.translate(34 * e + 4, 0); wing(g, 0.9, PI / 2, SH.wdk, SH.pink); });
  g.globalAlpha = 1;
} });
function shinobu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'huatuo', own: 1,
    cast: function (c) { cast0(c, SH.wis, 'sink', 0.3, 2); c.sfx('magic'); },
    beat: function (c) {
      c.fx('shino_garden', { x: c.ux, y: c.uy, n: big ? 14 : 10, big: big, lean: c.lite, dur: big ? 1.5 : 1.2 });
      c.fx('shino_sting', { x: c.ux, y: c.uy, a: c.a0, dur: 0.45 });
      c.boom('poison').light(c.ux, c.uy, big ? 40 : 32, SH.wis, 0.6, 0.4); c.wash(SH.wdk, 0.06, 0.6);
      c.at(0.3, function () { c.hits(function (x, y) { c.burst(x, y - 0.4, [SH.wis, SH.whi, SH.bdk], 3, { spd: 20, up: 16, life: 0.6, size: 2 }); }, 6); c.who(true, function (x, y) { c.burst(x, y - 0.4, [SH.pink, SH.whi], 2, { spd: 14, up: 24, life: 0.6, size: 2 }); }, 6); });
    } });
}
shinobu('w_huatuo', false); shinobu('w_huatuo_x', true);

// ───────── 도우마 · 금빛 쥘부채 둘이 부채질하면 얼음 안개가 퍼지고 땅에서 얼음 연꽃이 핀다 (각성은 얼음으로 빚은 인형이 곁에 선다) ─────────
var DM = { gold: '#ffd24a', gdk: '#8a5a10', ghi: '#fff4c8', ice: '#bfeaff', idk: '#2a6aa8', ihi: '#f4fcff', mist: '#d8f0ff', rib: '#5a3a10' };
function fan(g, s, open) {      // 펼친 쥘부채: 살과 금빛 종이 (글자 없음)
  var sw = 1.6 * open, i;
  g.fillStyle = DM.gdk; g.beginPath(); g.moveTo(0, 0); for (i = 0; i <= 8; i++) { var an = -PI / 2 - sw / 2 + sw * i / 8; g.lineTo(cos(an) * 18 * s, sin(an) * 18 * s); } g.closePath(); g.fill();
  g.fillStyle = DM.gold; g.beginPath(); g.moveTo(cos(-PI / 2 - sw / 2) * 7 * s, sin(-PI / 2 - sw / 2) * 7 * s); for (i = 0; i <= 8; i++) { var an2 = -PI / 2 - sw / 2 + sw * i / 8; g.lineTo(cos(an2) * 16.6 * s, sin(an2) * 16.6 * s); } for (i = 8; i >= 0; i--) { var an3 = -PI / 2 - sw / 2 + sw * i / 8; g.lineTo(cos(an3) * 7 * s, sin(an3) * 7 * s); } g.closePath(); g.fill();
  g.fillStyle = DM.rib; for (i = 0; i <= 8; i++) { var an4 = -PI / 2 - sw / 2 + sw * i / 8; frame(g, 0, 0, an4, function () { g.fillRect(0, -0.4 * s, 17 * s, 0.8 * s); }); }
  g.fillStyle = DM.ghi; for (i = 1; i < 8; i += 2) { var an5 = -PI / 2 - sw / 2 + sw * i / 8; blob(g, cos(an5) * 12 * s, sin(an5) * 12 * s, 1.2 * s, 1.2 * s); g.fill(); }
}
function lotus(g, x, y, h, a) { var i; for (i = 0; i < 7; i++) { var an = -PI + (i + 0.5) * PI / 7; g.save(); g.translate(x, y); g.rotate(an + PI / 2); g.globalAlpha = a; g.fillStyle = DM.idk; g.beginPath(); g.moveTo(-h * 0.26, 0); g.lineTo(0, -h); g.lineTo(h * 0.26, 0); g.closePath(); g.fill(); g.fillStyle = i % 2 ? DM.ice : DM.ihi; g.beginPath(); g.moveTo(-h * 0.18, 0); g.lineTo(0, -h * 0.86); g.lineTo(h * 0.18, 0); g.closePath(); g.fill(); g.restore(); } }
X.kind('douma_fans', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), open = out(f / 0.25), sw = V.calmN ? 0 : sin(f * 10) * 0.5, i;
  [-1, 1].forEach(function (k) { g.save(); g.translate(x + k * 12, y - 16); g.rotate(k * (0.7 + sw)); g.globalAlpha = a; fan(g, p.big ? 1.25 : 1.05, open); g.restore(); });
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var q = u01((f - 0.2 - i * 0.06) / 0.5); if (q <= 0) continue; var an = hs(i, p.sd) * PI * 2, r = 16 + hs(i + 4, p.sd) * 22;
    g.globalAlpha = a * 0.35; g.fillStyle = DM.mist; blob(g, x + cos(an) * r * q * 1.4, y + sin(an) * r * 0.5 * q, 14 * q, 6 * q); g.fill();
    lotus(g, x + cos(an) * r, y + 2 + sin(an) * r * 0.45, (p.big ? 15 : 12) * out(q / 0.4), a); }
  if (p.big) { var e = out(u01((f - 0.15) / 0.3)); g.globalAlpha = a * 0.85; g.save(); g.translate(x - p.s * 26, y - 4);      // 곁에 서는 얼음 인형 (얼굴은 그리지 않는다)
    g.fillStyle = DM.idk; blob(g, 0, -10 * e, 7, 11 * e); g.fill(); blob(g, 0, -26 * e, 5, 5 * e); g.fill(); g.fillStyle = DM.ice; blob(g, 0, -10 * e, 5.6, 9.6 * e); g.fill(); blob(g, 0, -26 * e, 3.8, 4 * e); g.fill(); g.fillStyle = DM.ihi; g.fillRect(-3, -18 * e, 1.4, 12 * e); g.restore(); }
  g.globalAlpha = 1;
} });
function douma(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'douma', own: 1,
    cast: function (c) { cast0(c, DM.ice, 'sink', 0.3, 2); c.sfx('freeze'); },
    beat: function (c) {
      c.fx('douma_fans', { x: c.ux, y: c.uy, s: c.s0, big: big, lean: c.lite, dur: big ? 1.5 : 1.2 });
      c.boom('iceBreak').shake(big ? 0.32 : 0.22).stop(0.05).light(c.ux, c.uy, big ? 42 : 34, DM.ice, 0.7, 0.4);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [DM.ice, DM.ihi, DM.gold], big ? 5 : 3, { spd: 40, up: 20, life: 0.5, size: 2 }); }, 6);
      c.at(0.25, function () { c.fx('stain', { x: c.ux, y: c.uy + 0.2, r: big ? 34 : 26, c: DM.mist, dur: 0.9 }); });
    } });
}
douma('w_douma', false); douma('w_douma_x', true);

// ───────── 호시가키 키사메 · 큰 물 상어가 입을 벌리고 한 줄로 물살을 가르며 두 번 지나간다. 둘째 상어는 기운을 물고 돌아온다 (각성은 상어 떼) ─────────
var KS = { sea: '#3a9ae8', deep: '#123a6a', hi: '#d8f6ff', belly: '#bfe8ff', tooth: '#ffffff', foam: '#e8f8ff' };
function shark(g, s, jaw) {      // 앞(+x)을 보는 상어: 몸 · 등지느러미 · 꼬리 · 벌린 입과 이빨
  g.fillStyle = KS.deep; poly(g, [[-22 * s, 0], [-30 * s, -8 * s], [-27 * s, 0], [-30 * s, 8 * s]]); poly(g, [[-4 * s, -6 * s], [2 * s, -15 * s], [6 * s, -5 * s]]); poly(g, [[-2 * s, 5 * s], [3 * s, 11 * s], [6 * s, 4 * s]]);
  g.fillStyle = KS.deep; g.beginPath(); g.moveTo(-24 * s, 0); g.quadraticCurveTo(-6 * s, -9 * s, 14 * s, -4 * s - jaw * 3 * s); g.lineTo(20 * s, -2 * s - jaw * 4 * s); g.lineTo(8 * s, 0); g.lineTo(20 * s, 2 * s + jaw * 4 * s); g.lineTo(14 * s, 4 * s + jaw * 3 * s); g.quadraticCurveTo(-6 * s, 9 * s, -24 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.sea; g.beginPath(); g.moveTo(-22 * s, 0); g.quadraticCurveTo(-6 * s, -7.4 * s, 13 * s, -3.4 * s - jaw * 3 * s); g.lineTo(17.6 * s, -2 * s - jaw * 3.6 * s); g.lineTo(7 * s, 0); g.lineTo(17.6 * s, 2 * s + jaw * 3.6 * s); g.lineTo(13 * s, 3.4 * s + jaw * 3 * s); g.quadraticCurveTo(-6 * s, 7.4 * s, -22 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.belly; blob(g, -2 * s, 3 * s, 12 * s, 2 * s); g.fill(); g.fillStyle = KS.tooth; for (var i = 0; i < 4; i++) { poly(g, [[(9 + i * 2.2) * s, -1.4 * s - jaw * s * (i * 0.6)], [(10 + i * 2.2) * s, 0.6 * s], [(11 + i * 2.2) * s, -1.4 * s - jaw * s * (i * 0.6)]]); }
  g.fillStyle = K; g.fillRect(8 * s, -4 * s, 1.6 * s, 1.6 * s); g.fillStyle = KS.deep; for (i = 0; i < 3; i++) g.fillRect((2 + i * 2) * s, -2 * s, 0.7 * s, 3 * s);
}
X.kind('kisa_shark', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.5)), L = p.len * q, a = f < 0.75 ? 1 : (1 - f) / 0.25, i, P = [], n = p.n;
  frame(g, x, y - 6, p.a, function () {
    for (i = 0; i <= 10; i++) P.push([L * i / 10 - 8, sin(i * 1.2 + f * 18) * 2.4]); band(g, P, 0.6, 6, KS.deep, KS.sea, KS.hi, a * 0.8);      // 갈라진 물살
    for (i = 0; i < n; i++) { g.save(); g.globalAlpha = a; g.translate(L - i * 18, (i % 2 ? -1 : 1) * i * 6); shark(g, (p.big ? 1.15 : 1) * (1 - i * 0.15), V.calmN ? 0.5 : 0.5 + 0.5 * sin(f * 20)); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function kisame(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var Lt = (S.len || 6) * 16 + 10;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kisame', own: 1,
    cast: function (c) { cast0(c, KS.sea, 'back', S.beats[0], 3); c.sfx('water'); },
    beat: function (c, i, last) {
      c.fx('kisa_shark', { x: c.o[0], y: c.o[1], a: c.a0, len: Lt, n: big ? (last ? 3 : 2) : 1, big: big, dur: 0.6 });
      c.boom('water').shake(last ? (big ? 0.36 : 0.26) : 0.18).light(c.cx, c.cy, 32, KS.sea, 0.6, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [KS.sea, KS.foam, KS.deep], last ? 5 : 3, { spd: 70, up: 30, life: 0.45, size: 2 }); }, 6);
      if (last) c.at(0.3, function () { c.hits(function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: 14, w: 2, c: KS.sea, dur: 0.35 }); }, 4); });
    } });
}
kisame('w_kisame', false); kisame('w_kisame_x', true);

// ───────── 휴가 네지 · 몸을 돌려 차크라 공을 세우고, 땅에 팔괘 동그라미가 펼쳐진 뒤 손바닥이 잇달아 꽂힌다 (각성은 손바닥이 두 배) ─────────
var NJ = { chak: '#8ad8ff', cdk: '#1a4a8a', chi: '#f0fcff', robe: '#f4f0e8', skin: '#f2d6b0', line: '#3a6ab8' };
X.kind('neji_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = f < 0.6 ? 1 : (1 - f) / 0.4, R = (p.big ? 34 : 28) * e, i, sp = V.calmN ? 0 : f * 16;
  g.globalAlpha = a * 0.3; g.fillStyle = NJ.chak; blob(g, x, y - 8, R, R * 0.8); g.fill();
  for (i = 0; i < 4; i++) { var P = [], k; for (k = 0; k <= 10; k++) { var an = sp + i * PI / 2 + k * 0.28; P.push([x + cos(an) * R * (0.4 + k * 0.06), y - 8 + sin(an) * R * 0.8 * (0.4 + k * 0.06)]); } band(g, P, 0.6, 2.8, NJ.cdk, NJ.chak, NJ.chi, a); }      // 도는 차크라
  g.globalAlpha = 1;
} });
X.kind('neji_trigram', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = X.env(f, 0.05, 0.2), R = (p.big ? 46 : 38) * e, i, k;
  band(g, ring(x, y + 2, R, R * 0.45, 16), 1.4, 1.4, NJ.cdk, NJ.chak, 0, a); band(g, ring(x, y + 2, R * 0.55, R * 0.25, 16), 1, 1, NJ.cdk, NJ.chak, 0, a);
  for (i = 0; i < 8; i++) { var an = i * PI / 4; g.globalAlpha = a; g.fillStyle = NJ.line; for (k = 0; k < 3; k++) { var rr = R * (0.62 + k * 0.1); frame(g, x + cos(an) * rr, y + 2 + sin(an) * rr * 0.45, an + PI / 2, function () { g.fillRect(-4, -0.6, (i + k) % 3 ? 8 : 3.4, 1.2); if (!((i + k) % 3)) g.fillRect(0.6, -0.6, 3.4, 1.2); }); } }      // 팔괘의 막대
  g.globalAlpha = 1;
} });
X.kind('neji_palms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, n = p.lean ? 4 : p.n;
  for (i = 0; i < n; i++) { var q = u01((f - i * 0.5 / n) / 0.2); if (q <= 0 || q >= 1) continue; var px = t[0] + (hs(i, p.sd) - 0.5) * 18, py = t[1] - 10 + (hs(i + 3, p.sd) - 0.5) * 16;
    g.globalAlpha = a * (1 - q) * 0.5; g.fillStyle = NJ.chak; blob(g, px, py, 7, 6); g.fill(); g.globalAlpha = a * (1 - q); g.fillStyle = NJ.cdk; blob(g, px, py, 4.4, 4.8); g.fill(); g.fillStyle = NJ.skin; blob(g, px, py, 3.4, 3.8); g.fill(); g.fillStyle = NJ.skin; [-2.4, -0.8, 0.8, 2.4].forEach(function (fx) { g.fillRect(px + fx - 0.5, py - 7.4, 1, 3.4); }); }      // 손바닥 자국
  g.globalAlpha = 1;
} });
function neji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'neji', own: 1,
    cast: function (c) { cast0(c, NJ.chak, 'spin', B[0] + 0.1, 3); c.sfx('whirl'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) { c.fx('neji_dome', { x: c.o[0], y: c.o[1], big: big, dur: B[1] - B[0] + 0.1 }); c.fx('neji_trigram', { x: c.o[0], y: c.o[1], big: big, dur: B[3] - B[0] + 0.5 }); c.light(c.o[0], c.o[1], 32, NJ.chak, 0.6, 0.4); return; }
      if (i === 1) c.fx('neji_palms', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, n: big ? 16 : 9, lean: c.lite, dur: B[3] - B[1] + 0.4 });
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.sfx(last ? 'shieldSlam' : 'punch').light(T.x, T.y, last ? 36 : 22, NJ.chak, last ? 0.75 : 0.45, 0.15);
      c.burst(T.x, T.y - 0.3, [NJ.chak, NJ.chi, NJ.cdk], last ? 8 : 3, { spd: last ? 110 : 60, up: 14, life: 0.35, size: 2 });
      if (last) c.shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05);
    } });
}
neji('w_neji', false); neji('w_neji_x', true);
// ───────── 츠나데 · 등 뒤에 큰 민달팽이가 솟고, 작은 민달팽이로 갈라져 아군마다 기어가 닿는다 (각성은 아군에게 초록 보호막) ─────────
var TS = { slug: '#f4f8ff', sdk: '#4a6aa8', stripe: '#5aa8e8', heal: '#7aeea0', hdk: '#1a6a3a', gold: '#ffd24a' };
function slug(g, s, wob) {      // 옆모습의 민달팽이: 낮고 긴 몸 (뒤는 가늘고 앞은 고개를 든다) · 등의 안장 · 푸른 줄 · 긴 눈자루 둘
  function body(m) { g.beginPath(); g.moveTo(-17 * s - m, 5 * s + m * 0.4); g.quadraticCurveTo(-4 * s, 6.4 * s + m, 12 * s + m, 5 * s + m * 0.4); g.quadraticCurveTo(15 * s + m, -2 * s, 11 * s, -8 * s - wob - m); g.quadraticCurveTo(7 * s, -10.6 * s - wob - m, 4 * s, -6 * s - m);
    g.quadraticCurveTo(-4 * s, -7.6 * s - m, -10 * s, -3 * s - m); g.quadraticCurveTo(-15 * s, 1 * s, -17 * s - m, 5 * s + m * 0.4); g.closePath(); g.fill(); }
  g.fillStyle = TS.sdk; body(1.4); g.fillStyle = TS.slug; body(0);
  g.fillStyle = '#c8d8f4'; g.beginPath(); g.moveTo(-14 * s, 4.6 * s); g.quadraticCurveTo(-2 * s, 6 * s, 11 * s, 4.6 * s); g.lineTo(11 * s, 3.4 * s); g.quadraticCurveTo(-2 * s, 4.4 * s, -14 * s, 3.2 * s); g.closePath(); g.fill();      // 배 밑의 띠
  g.fillStyle = TS.sdk; blob(g, -2 * s, -4.6 * s, 6 * s, 2.6 * s); g.fill(); g.fillStyle = TS.stripe; blob(g, -2 * s, -4.8 * s, 5 * s, 1.8 * s); g.fill();      // 등의 안장
  g.fillStyle = TS.stripe; g.fillRect(-13 * s, -0.4 * s, 10 * s, 1.1 * s); g.fillRect(5 * s, -1 * s, 6 * s, 1.1 * s); g.fillRect(-9 * s, 2 * s, 15 * s, 0.9 * s);
  [[9, 7], [12.6, 6]].forEach(function (e, i) { var ex = e[0] * s + (i ? 1 : 0) * wob * 0.3, ey = -8 * s - wob - e[1] * s; g.strokeStyle = TS.sdk; g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(e[0] * s - 1 * s, -8.6 * s - wob); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = TS.slug; g.lineWidth = 0.8 * s; g.stroke();
    g.fillStyle = TS.sdk; blob(g, ex, ey, 1.6 * s, 1.6 * s); g.fill(); g.fillStyle = K; blob(g, ex + 0.3 * s, ey, 0.8 * s, 0.8 * s); g.fill(); });
}
X.kind('tsu_slug', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 앞에 선다
  var e = out(u01(f / 0.3)), a = u01(f < 0.3 ? f / 0.15 : (1 - f) / 0.35);
  g.globalAlpha = a; g.fillStyle = 'rgba(20,40,60,0.35)'; blob(g, x + p.s * 26, y + 6, 34 * e, 5 * e); g.fill();
  g.save(); g.translate(x + p.s * 26, y - 4 - 6 * e); if (p.s < 0) g.scale(-1, 1); slug(g, (p.big ? 2.4 : 2) * e, V.calmN ? 0 : sin(f * 10) * 1.5); g.restore();
  g.globalAlpha = 1;
} });
X.kind('tsu_mini', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이에서 아군에게 기어가는 작은 민달팽이
  var t = follow(V, p), q = out(u01(f / 0.7)), px = x + (t[0] - x) * q, py = y + 4 + (t[1] - y) * q, a = f < 0.8 ? 1 : (1 - f) / 0.2;
  g.globalAlpha = a; g.save(); g.translate(px, py); if (t[0] < x) g.scale(-1, 1); slug(g, 0.5, V.calmN ? 0 : sin(f * 30) * 0.8); g.restore();
  if (f > 0.7) { g.globalAlpha = (1 - f) / 0.3; g.fillStyle = TS.heal; g.fillRect(t[0] - 1, t[1] - 18, 2, 6); g.fillRect(t[0] - 3, t[1] - 16, 6, 2); }
  g.globalAlpha = 1;
} });
function tsunade(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tsunade', own: 1,
    cast: function (c) { cast0(c, TS.heal, 'rise', 0.3, 3); c.sfx('heal'); },
    beat: function (c) {
      var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); var sd = en ? (ex / en < c.ux ? -1 : 1) : c.s0;      // 제 몸에 거는 기술이라 적이 많은 쪽을 본다
      c.fx('tsu_slug', { x: c.ux, y: c.uy, s: sd, big: big, dur: 1.2 });
      c.boom('heal').light(c.ux, c.uy, big ? 40 : 32, TS.heal, 0.6, 0.4);
      c.at(0.35, function () { var k = 0; c.who(true, function (x, y, j, u) { if (k++ < 6) c.fx('tsu_mini', { x: c.ux, y: c.uy, tid: u && u.id, lx: x, ly: y, dur: 0.75 }); }, 8); });
      c.at(0.95, function () { c.who(true, function (x, y) { c.burst(x, y - 0.4, [TS.heal, W, big ? TS.gold : TS.stripe], 3, { spd: 14, up: 26, life: 0.5, size: 2 }); }, 8); c.sfx('shieldUp'); });
    } });
}
tsunade('w_tsunade', false); tsunade('w_tsunade_x', true);

// ───────── 지라이야 · 땅에 손을 짚으면 그림자가 커지고, 하늘에서 큰 두꺼비가 떨어져 내려앉는다 (각성은 어깨의 두꺼비 둘이 함께 외친다) ─────────
var JR = { toad: '#d8783a', tdk: '#4a2010', thi: '#f4b878', belly: '#f4e0b8', eye: '#ffe24a', wart: '#a8501a', smoke: '#f4f0e8' };
function toad(g, s, mouth) {      // 앞에서 본 큰 두꺼비: 둥근 몸 · 큰 눈 둘 · 넓은 입 · 다리 · 사마귀
  g.fillStyle = JR.tdk; blob(g, -14 * s, 8 * s, 7 * s, 4 * s); g.fill(); blob(g, 14 * s, 8 * s, 7 * s, 4 * s); g.fill();
  g.fillStyle = JR.tdk; blob(g, 0, 0, 18 * s, 13 * s); g.fill(); g.fillStyle = JR.toad; blob(g, 0, 0, 16.6 * s, 11.6 * s); g.fill(); g.fillStyle = JR.belly; blob(g, 0, 5 * s, 10 * s, 5.6 * s); g.fill();
  [-1, 1].forEach(function (k) { g.fillStyle = JR.tdk; blob(g, k * 8 * s, -11 * s, 5 * s, 4.6 * s); g.fill(); g.fillStyle = JR.eye; blob(g, k * 8 * s, -11 * s, 3.8 * s, 3.4 * s); g.fill(); g.fillStyle = K; g.fillRect((k * 8 - 0.6) * s, -13.6 * s, 1.2 * s, 5 * s); });
  g.fillStyle = JR.tdk; g.fillRect(-10 * s, -2 * s - mouth, 20 * s, 1.4 * s + mouth * 2); g.fillStyle = JR.wart; [[-11, -4], [10, -3], [-6, 2], [12, 3]].forEach(function (w) { blob(g, w[0] * s, w[1] * s, 1.4 * s, 1.2 * s); g.fill(); });
}
X.kind('jira_toad', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var land = out(u01(f / 0.28)), h = 120 * (1 - land), sq = u01((f - 0.28) / 0.2), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  g.globalAlpha = a; g.save(); g.translate(x, y - 10 - h); g.scale(1 + 0.18 * sin(PI * sq), 1 - 0.16 * sin(PI * sq)); toad(g, p.big ? 1.6 : 1.3, f > 0.4 && f < 0.6 ? 2 : 0); g.restore();
  if (sq > 0) { g.globalAlpha = a * (1 - sq) * 0.8; g.fillStyle = JR.smoke; blob(g, x - 24, y + 2, 12 * sq + 4, 5); g.fill(); blob(g, x + 24, y + 2, 12 * sq + 4, 5); g.fill(); }
  g.globalAlpha = 1;
} });
function jiraiya(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jiraiya', own: 1,
    cast: function (c) { cast0(c, JR.toad, 'sink', 0.3, 3); c.sfx('spawn'); },
    mark: function (c, e) { c.fx('shadow', { x: c.cx, y: c.cy, r: big ? 26 : 20, dur: e.dur + 0.1 }); c.fx('jira_toad', { x: c.cx, y: c.cy, big: big, d: max(0, e.dur - 0.28 * 1.4), dur: 1.4 }); },
    beat: function (c) {
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(c.cx, c.cy, big ? 42 : 34, JR.thi, 0.7, 0.3);
      c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 30 : 24, n: 7, c: JR.thi, dur: 2 }); c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 8, r: big ? 36 : 28, w: 3, c: JR.smoke, dur: 0.5 });
      c.burst(c.cx, c.cy, ['#8a7a5a', JR.smoke, JR.toad], big ? 12 : 9, { spd: 60, up: 50, life: 0.55, grav: 150, size: 2 });
      if (big) c.at(0.2, function () { c.sfx('shout'); });
    } });
}
jiraiya('w_jiraiya', false); jiraiya('w_jiraiya_x', true);

// ───────── 클로로 · 손 위에 책이 떠올라 저절로 넘어가고, 찢긴 책장이 날아가 적에게 꽂힌 뒤 어둠이 터진다 (각성은 책장이 더 많다) ─────────
var CL = { cover: '#3a1a4a', cdk: '#14081c', page: '#f4ecd8', pdk: '#8a7a5a', ink: '#5a3a8a', dark: '#2a1040', glow: '#b88aff', cross: '#d8d0e8' };
X.kind('chro_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.2), e = out(u01(f / 0.25)), turn = V.calmN ? 0.5 : (f * 6) % 1, bx = x + p.s * 10, by = y - 28 - 4 * e;
  g.save(); g.translate(bx, by); g.scale(1.6, 1.6); g.translate(-bx, -by);
  g.globalAlpha = a * 0.35; g.fillStyle = CL.glow; blob(g, bx, by, 16, 10); g.fill();
  g.globalAlpha = a; g.fillStyle = CL.cdk; poly(g, [[bx - 14, by - 6], [bx, by - 3], [bx + 14, by - 6], [bx + 14, by + 6], [bx, by + 8], [bx - 14, by + 6]]);
  g.fillStyle = CL.cover; poly(g, [[bx - 13, by - 5], [bx, by - 2], [bx + 13, by - 5], [bx + 13, by + 5], [bx, by + 7], [bx - 13, by + 5]]);
  g.fillStyle = CL.page; poly(g, [[bx - 11, by - 5], [bx - 1, by - 2.4], [bx - 1, by + 5.6], [bx - 11, by + 3.6]]); poly(g, [[bx + 1, by - 2.4], [bx + 11, by - 5], [bx + 11, by + 3.6], [bx + 1, by + 5.6]]);
  g.fillStyle = CL.pdk; for (var i = 0; i < 3; i++) { g.fillRect(bx - 9, by - 2 + i * 2.4, 6, 0.6); g.fillRect(bx + 3, by - 2 + i * 2.4, 6, 0.6); }      // 글자 대신 줄만
  var tw = cos(turn * PI); g.fillStyle = CL.page; poly(g, [[bx, by - 2.4], [bx + 11 * tw, by - 5 - (1 - Math.abs(tw)) * 4], [bx + 11 * tw, by + 3.6 - (1 - Math.abs(tw)) * 4], [bx, by + 5.6]]);      // 넘어가는 한 장
  g.restore(); g.globalAlpha = 1;
} });
X.kind('chro_pages', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = f < 0.8 ? 1 : (1 - f) / 0.2, i, n = p.lean ? 3 : p.n, sx = x + p.s * 10, sy = y - 28;
  for (i = 0; i < n; i++) { var q = out(u01((f - i * 0.05) / 0.45)); if (q <= 0) continue; var px = sx + (t[0] - sx) * q + sin(q * PI) * (hs(i, p.sd) - 0.5) * 50, py = sy + (t[1] - 10 - sy) * q - sin(q * PI) * (10 + hs(i + 3, p.sd) * 20);
    g.globalAlpha = a; g.save(); g.translate(px, py); g.rotate(q * 6 + i); g.scale(1.5, 1.5); g.fillStyle = CL.pdk; g.fillRect(-4.6, -3.4, 9.2, 6.8); g.fillStyle = CL.page; g.fillRect(-4, -2.8, 8, 5.6); g.fillStyle = CL.ink; g.fillRect(-3, -1.6, 6, 0.6); g.fillRect(-3, 0.4, 4, 0.6); g.restore(); }
  var e = u01((f - 0.45) / 0.4); if (e > 0 && e < 1) { g.globalAlpha = (1 - e) * 0.85; g.fillStyle = CL.dark; blob(g, t[0], t[1] - 9, 6 + e * 20, 5 + e * 15); g.fill(); g.fillStyle = CL.glow; for (i = 0; i < 6; i++) frame(g, t[0], t[1] - 9, i * PI / 3, function () { lens(g, 4, 8 + e * 22, 1.6); g.fill(); }); }
  g.globalAlpha = 1;
} });
function chrollo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var B = S.beats || [0];      // 박자는 바탕의 것 그대로
  X.reg(sid, { tier: big ? 5 : 4, guest: 'chrollo', own: 1,
    cast: function (c) { cast0(c, CL.glow, 'sink', B[0], 2); c.sfx('magic'); c.fx('chro_book', { x: c.ux, y: c.uy, s: c.s0, dur: B[0] + 0.5 }); c.fx('chro_pages', { x: c.ux, y: c.uy, s: c.s0, lx: c.cx, ly: c.cy, n: big ? 9 : 6, lean: c.lite, d: max(0, B[0] - 0.4), dur: 1 }); },
    beat: function (c) {
      var T = tgt(c);
      c.boom('dark').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(T.x, T.y, big ? 40 : 32, CL.glow, 0.7, 0.3);
      c.burst(T.x, T.y - 0.3, [CL.dark, CL.glow, CL.page], big ? 10 : 7, { spd: 80, up: 20, life: 0.45, size: 2 });
      if (!c.calm) c.ghost(0, 0, CL.glow, 0.3, 0.45);
    } });
}
chrollo('w_chrollo', false); chrollo('w_chrollo_x', true);

// ───────── 히가시카타 죠스케 · 부서져 흩어진 조각들이 거꾸로 날아와 다시 붙는다. 가장 다친 아군에게 큰 조각이 맞춰지며 빛난다 (각성은 조각이 더 많다) ─────────
var JS = { pink: '#ff8ac8', pdk: '#6a1a4a', phi: '#ffe0f0', dia: '#bfeaff', ddk: '#2a6aa8', gold: '#ffd24a' };
function gem(g, s) { g.fillStyle = JS.ddk; poly(g, [[0, -6 * s], [5 * s, -1 * s], [0, 6 * s], [-5 * s, -1 * s]]); g.fillStyle = JS.dia; poly(g, [[0, -4.8 * s], [3.8 * s, -1 * s], [0, 4.6 * s], [-3.8 * s, -1 * s]]); g.fillStyle = W; poly(g, [[-1.6 * s, -2 * s], [0, -4 * s], [0.6 * s, -1.6 * s]]); }
X.kind('jos_mend', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 흩어진 조각이 맞은 아군에게 거꾸로 모인다
  var t = follow(V, p), a = f < 0.8 ? 1 : (1 - f) / 0.2, i, n = p.lean ? 4 : p.n;
  for (i = 0; i < n; i++) { var an = hs(i, p.sd) * PI * 2, d = (p.big ? 40 : 30) * (0.5 + hs(i + 4, p.sd) * 0.5), q = out(u01((f - i * 0.03) / 0.5)), px = t[0] + cos(an) * d * (1 - q), py = t[1] - 10 + sin(an) * d * 0.6 * (1 - q);
    g.globalAlpha = a; g.save(); g.translate(px, py); g.rotate((1 - q) * (i % 2 ? 4 : -4)); g.scale(1.5, 1.5); g.fillStyle = i % 3 ? JS.pink : JS.phi; poly(g, [[-3, -2.4], [3, -3], [2.4, 2.6], [-2.6, 2]]); g.fillStyle = JS.pdk; g.fillRect(-3, -2.4, 6, 0.6); g.restore(); }
  var e = u01((f - 0.5) / 0.4); if (e > 0 && e < 1) { g.globalAlpha = (1 - e); g.save(); g.translate(t[0], t[1] - 12 - e * 8); gem(g, p.main ? 1.8 + e : 1); g.restore(); }      // 다시 맞춰진 자리에 빛나는 보석
  g.globalAlpha = 1;
} });
function josuke(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'josuke', own: 1,
    cast: function (c) { cast0(c, JS.pink, 'back', 0.3, 3); c.sfx('magic'); },
    beat: function (c) {
      var low = null, lv = 2;
      c.who(true, function (x, y, j, u) { if (u && u.mhp && u.hp / u.mhp < lv) { lv = u.hp / u.mhp; low = u; } }, 12);
      c.who(true, function (x, y, j, u) { c.fx('jos_mend', { x: x, y: y, tid: u && u.id, lx: x, ly: y, n: u === low ? (big ? 14 : 10) : 4, main: u === low, big: big, lean: c.lite, dur: u === low ? 1 : 0.8 }); }, 6);
      c.boom('heal').light(c.ux, c.uy, big ? 40 : 32, JS.pink, 0.6, 0.4);
      c.at(0.55, function () { if (low) { var p = c.pos(low.id); if (p) { c.sfx('star'); c.light(p[0], p[1], 34, JS.dia, 0.7, 0.3); } } });
    } });
}
josuke('w_josuke', false); josuke('w_josuke_x', true);

// ───────── 폴나레프 · 곁에 선 은빛 기사의 가는 칼이 쉬지 않고 찌른다 (각성은 갑옷을 벗어 기사가 여럿으로 보일 만큼 빠르다) ─────────
var PN = { silver: '#c9d2e4', sdk: '#3a4458', shi: '#f4f8ff', plume: '#e8e0ff', blade: '#f0f4ff', gold: '#ffd24a' };
function knight(g, s, light) {      // 옆모습(+x)의 은빛 기사: 다리 · 가슴판 · 어깨받이 · 얼굴 없는 투구의 눈구멍 · 뒤로 휘는 깃털. 갑옷을 벗으면(light) 가늘고 어깨받이가 없다
  var w = light ? 0.75 : 1, o = PN.sdk, m = PN.silver;
  g.fillStyle = o; g.fillRect(-4 * s, 6 * s, 3.4 * s, 9 * s); g.fillRect(1 * s, 6 * s, 3.4 * s, 9 * s); g.fillStyle = m; g.fillRect(-3.3 * s, 6.5 * s, 2 * s, 8 * s); g.fillRect(1.7 * s, 6.5 * s, 2 * s, 8 * s);
  g.fillStyle = o; poly(g, [[-6.4 * s * w, -6.6 * s], [6.4 * s * w, -6.6 * s], [5 * s * w, 7.4 * s], [-5 * s * w, 7.4 * s]]); g.fillStyle = m; poly(g, [[-5.2 * s * w, -5.4 * s], [5.2 * s * w, -5.4 * s], [4 * s * w, 6.2 * s], [-4 * s * w, 6.2 * s]]);
  g.fillStyle = PN.shi; poly(g, [[0.6 * s, -5 * s], [3.4 * s * w, -5 * s], [2.4 * s * w, 4 * s], [0.6 * s, 4 * s]]); g.fillStyle = o; g.fillRect(-5 * s * w, 1 * s, 10 * s * w, 1 * s);
  if (!light) { g.fillStyle = o; blob(g, 4.6 * s, -5.6 * s, 4 * s, 3 * s); g.fill(); g.fillStyle = m; blob(g, 4.6 * s, -5.8 * s, 3 * s, 2.1 * s); g.fill(); }
  g.fillStyle = o; blob(g, 0.6 * s, -11.6 * s, 5.4 * s, 5.4 * s); g.fill(); g.fillStyle = m; blob(g, 0.6 * s, -11.6 * s, 4.3 * s, 4.3 * s); g.fill(); g.fillStyle = PN.shi; blob(g, -1 * s, -13.6 * s, 1.6 * s, 1.2 * s); g.fill();
  g.fillStyle = o; g.fillRect(1.4 * s, -12.4 * s, 4.4 * s, 1.4 * s); g.fillRect(3 * s, -10 * s, 2.6 * s, 0.7 * s);      // 눈구멍과 숨구멍
  band(g, [[0, -16.6 * s], [-4 * s, -19.6 * s], [-9 * s, -19 * s], [-13 * s, -15 * s]], 1.4 * s, 3 * s, o, PN.plume, 0, g.globalAlpha);
}
X.kind('pol_chariot', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), a = f < 0.85 ? 1 : (1 - f) / 0.15, i, k, ghosts = p.big ? 3 : 1, n = p.n;
  for (k = 0; k < ghosts; k++) { if (ghosts > 1 && k === 1) continue; var off = (k - (ghosts - 1) / 2) * 12;
    g.save(); g.translate(x + p.s * (8 + Math.abs(off) * 0.4), y - 14 + off * 0.5); g.globalAlpha = a * (k === (ghosts - 1) / 2 ? 1 : 0.4); if (p.s < 0) g.scale(-1, 1); knight(g, 1.45, p.big); g.restore(); }
  if (ghosts > 1) { g.save(); g.translate(x + p.s * 8, y - 14); g.globalAlpha = a; if (p.s < 0) g.scale(-1, 1); knight(g, 1.45, 1); g.restore(); }
  frame(g, x + p.s * 18, y - 14, A.a, function () {
    for (i = 0; i < n; i++) { var q = u01((f - i * 0.75 / n) / 0.12); if (q <= 0 || q >= 1) continue; var ext = sin(PI * q) * (A.D - 2), z = (hs(i, p.sd) - 0.5) * 10;
      g.globalAlpha = a * 0.4; g.fillStyle = PN.shi; lens(g, ext * 0.2, ext + 6, 2); g.save(); g.translate(0, z); g.fill(); g.globalAlpha = a; g.fillStyle = PN.sdk; g.fillRect(ext - 30, -1.3, 30, 2.6); g.fillStyle = PN.blade; g.fillRect(ext - 29, -0.6, 29, 1.2); g.fillStyle = PN.gold; g.fillRect(ext - 33, -3.4, 3, 6.8); if (q > 0.35 && q < 0.65) { g.fillStyle = W; lens(g, ext - 6, ext + 6, 3.2); g.fill(); g.save(); g.translate(ext, 0); g.rotate(PI / 2); lens(g, -5, 5, 1.6); g.fill(); g.restore(); } g.restore(); }      // 가는 칼과 금빛 날밑
  });
  g.globalAlpha = 1;
} });
function polnareff(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'polnareff', own: 1,
    cast: function (c) { cast0(c, PN.silver, 'back', 0.25, 3); c.sfx('swoosh'); },
    beat: function (c) {
      var T = tgt(c), n = big ? 12 : 8;
      c.fx('pol_chariot', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, s: c.s0, n: n, big: big, dur: 1 });
      [0.08, 0.2, 0.32, 0.44, 0.56, 0.68].slice(0, big ? 6 : 5).forEach(function (d, j, L) { c.at(d, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.sfx('slash').light(x, y, 22, PN.shi, 0.45, 0.1); c.burst(x, y - 0.3, [PN.shi, PN.silver, W], 3, { spd: 70, up: 12, life: 0.25, size: 2 }); if (j === L.length - 1) c.shake(big ? 0.32 : 0.22).stop(0.06); }); });
    } });
}
polnareff('w_polnareff', false); polnareff('w_polnareff_x', true);
})();
