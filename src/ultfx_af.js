// 명품 필살기 (af): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이야기와 화면에서 온 네 사람. 얼굴 대신 물건 · 그림자 · 움직임으로:
//   오베린 = viperpole.js,
//   프로도 = 잿빛 속에 내려앉는 금빛 반지, 가모라 = 펼쳐지는 칼과 별빛 칼자국, 해그리드 = 하늘을 나는 오토바이
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff';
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
// 공용 늦은 터짐 표(wi_fx3 의 latecore · lateburst)는 이 사람들에게 얹지 않는다: 제 그림으로 그 순간을 그린다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }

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

})();
