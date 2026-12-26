// 명품 필살기 (v): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이노스케 = 멧돼지 탈의 사람이 뛰어들고 남는 X 자 칼자국 여섯, 시노부 = 큰 나비 모양으로 모인 나비 떼와 바늘 찌르기, 도우마 = 큰 쥘부채 둘과 화면을 채우는 얼음 연꽃,
//   키사메 = 물기둥에서 솟구쳐 덮치는 큰 상어, 네지 = 도는 차크라 공과 땅의 팔괘 손바닥, 츠나데 = 이마의 무늬 · 뒤집히는 땅 · 초록 치유의 물결,
//   지라이야 = 하늘에서 떨어지는 큰 두꺼비, 클로로 = 화면 높이의 책에서 튀어나오는 네 가지 능력, 죠스케 = 분홍 분신의 연타와 되감겨 맞춰지는 보석, 폴나레프 = 은빛 기사의 부채살 찌르기와 화면을 가로지르는 한 번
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

// ───────── 이노스케 · 웃통을 벗고 멧돼지 탈을 쓴 사람이 톱날 쌍검을 엇갈려 들고 웅크렸다가 (준비) 줄을 따라 뛰어들고 (몰아치기), 끝에서 멈춰 선 뒤 (숨) 줄 전체에 들쭉날쭉한 큰 칼자국 여섯이 X 자로 남는다 (마지막) ─────────
var IN = { fur: '#8a7a6a', fdk: '#2a2420', fhi: '#c4b6a2', snout: '#e8b0a0', tusk: '#f4f0e8', blade: '#c8d0e0', bdk: '#262c40', skin: '#f0c69a', sdk: '#7a4a2a', pants: '#4a5a7a' };
function boar(g, s) {      // 앞(+x)을 보는 멧돼지 탈: 털 · 귀 · 퀭한 눈 · 코 · 엄니
  g.fillStyle = IN.fdk; poly(g, [[-7 * s, -5 * s], [-6 * s, -13 * s], [-2 * s, -6 * s]]); poly(g, [[-2 * s, -7 * s], [1 * s, -14 * s], [3 * s, -6 * s]]);
  g.fillStyle = IN.fdk; blob(g, 0, 0, 11 * s, 9 * s); g.fill(); g.fillStyle = IN.fur; blob(g, 0, 0, 9.6 * s, 7.8 * s); g.fill(); g.fillStyle = IN.fhi; blob(g, -2 * s, -4 * s, 5 * s, 2.4 * s); g.fill();
  g.fillStyle = IN.fdk; blob(g, 4 * s, -2 * s, 1.8 * s, 1.6 * s); g.fill(); g.fillStyle = W; g.fillRect(4 * s, -2.6 * s, 0.8 * s, 0.8 * s);
  g.fillStyle = IN.fdk; blob(g, 9 * s, 1.6 * s, 4.6 * s, 4 * s); g.fill(); g.fillStyle = IN.snout; blob(g, 9 * s, 1.6 * s, 3.8 * s, 3.2 * s); g.fill(); g.fillStyle = IN.fdk; g.fillRect(9.4 * s, 0.6 * s, 1.2 * s, 1.4 * s); g.fillRect(11.2 * s, 0.6 * s, 1.2 * s, 1.4 * s);
  g.fillStyle = IN.tusk; poly(g, [[5 * s, 4 * s], [11 * s, 8.6 * s], [6.4 * s, 5.8 * s]]);
}
function saw(g, s, a) {      // 톱날 칼 한 자루 (+x 로): 손잡이 · 이 빠진 날 (세 겹)
  var P = [[0, -1.8 * s]], i; for (i = 1; i <= 8; i++) P.push([i * 3 * s, (i % 2 ? -3.6 : -1.6) * s]); P.push([27 * s, 0], [0, 1.8 * s]);
  g.save(); g.rotate(a); g.fillStyle = IN.fdk; g.fillRect(-7 * s, -1.4 * s, 7 * s, 2.8 * s); g.save(); g.scale(1.06, 1.4); g.fillStyle = IN.bdk; poly(g, P); g.restore(); g.fillStyle = IN.blade; poly(g, P); g.fillStyle = W; g.fillRect(2 * s, -0.2 * s, 22 * s, 0.6 * s); g.restore();
}
function ino(g, s, c, sp) {      // 옆모습: 맨살의 윗몸 · 털 허리띠 · 바지 · 멧돼지 탈 · 엇갈린 (sp 면 앞뒤로 벌린) 쌍검
  g.fillStyle = IN.fdk; poly(g, [[-5 * s, 2 * s], [0, 2 * s], [-4 * s, 14 * s], [-9 * s, 14 * s]]); poly(g, [[0, 2 * s], [5 * s, 2 * s], [10 * s, 13 * s - c * 3 * s], [5 * s, 14 * s]]);
  g.fillStyle = IN.pants; poly(g, [[-4.2 * s, 2.8 * s], [-0.8 * s, 2.8 * s], [-4.6 * s, 13.2 * s], [-8 * s, 13.2 * s]]); poly(g, [[0.8 * s, 2.8 * s], [4.2 * s, 2.8 * s], [9 * s, 12.4 * s - c * 3 * s], [5.6 * s, 13.2 * s]]);
  g.save(); g.rotate(c * 0.35);
  g.fillStyle = IN.sdk; blob(g, 0, -6 * s, 7 * s, 9.4 * s); g.fill(); g.fillStyle = IN.skin; blob(g, 0, -6 * s, 5.8 * s, 8.2 * s); g.fill(); g.fillStyle = '#ffe0bc'; blob(g, 2 * s, -9 * s, 2.4 * s, 3 * s); g.fill(); g.fillStyle = IN.sdk; g.fillRect(0.6 * s, -6 * s, 4 * s, 0.6 * s);
  g.fillStyle = IN.fdk; g.fillRect(-6.4 * s, -0.4 * s, 12.8 * s, 3.4 * s); g.fillStyle = IN.fur; g.fillRect(-5.8 * s, 0.2 * s, 11.6 * s, 2.2 * s);
  g.save(); g.translate(2 * s, -19 * s); boar(g, s * 0.85); g.restore();
  band(g, [[-1 * s, -11 * s], [5 * s, -7 * s], [9 * s, -8 * s]], 1.6 * s, 1.4 * s, IN.sdk, IN.skin, 0, g.globalAlpha); band(g, [[2 * s, -11 * s], [7 * s, -9 * s], [10 * s, -11 * s]], 1.6 * s, 1.4 * s, IN.sdk, IN.skin, 0, g.globalAlpha);
  g.save(); g.translate(9 * s, -9 * s); saw(g, s, sp ? -0.15 : -0.75); saw(g, s, sp ? PI + 0.5 : 0.55); g.restore();
  g.restore();
}
function jag(g, L, w, sd) {      // 들쭉날쭉한 칼자국 하나: 검은 테 · 날빛 · 흰 심
  [[IN.bdk, 1.7], [IN.blade, 1], [W, 0.35]].forEach(function (k) { var n = 12, i, m = k[1]; g.fillStyle = k[0]; g.beginPath();
    for (i = 0; i <= n; i++) g.lineTo(-L + 2 * L * i / n, -w * m * sin(PI * i / n) - (i % 2 ? w * 0.6 * m * sin(PI * i / n) : 0));
    for (i = n; i >= 0; i--) g.lineTo(-L + 2 * L * i / n, w * m * sin(PI * i / n) + (i % 2 ? 0 : w * 0.6 * m * sin(PI * i / n)));
    g.closePath(); g.fill(); });
}
X.kind('ino_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, run = out(u01((f - 0.18) / 0.2)), px = L * run, crouch = f < 0.18 ? 1 : f < 0.38 ? 0.6 : 0, fa = 1 - u01((f - 0.56) / 0.1), s = p.big ? 1.45 : 1.3, k, j;
  frame(g, x, y - 4, p.a, function () {
    for (j = 0; j < 3; j++) { var e = out(u01((f - 0.55 - j * 0.07) / 0.1)), a2 = f < 0.88 ? 1 : (1 - f) / 0.12; if (e <= 0) continue;      // 마지막: 줄 위의 X 자 셋 = 칼자국 여섯
      var cx = L * (0.22 + j * 0.33); for (k = -1; k <= 1; k += 2) { g.save(); g.globalAlpha = a2; g.translate(cx, 0); g.rotate(k * 0.8); g.scale(e, 1); jag(g, p.big ? 30 : 25, p.big ? 3.6 : 3, j); g.restore(); } }
    if (f > 0.18 && f < 0.4) for (k = 2; k >= 1; k--) { g.globalAlpha = 0.25 / k; g.save(); g.translate(px - k * 16, -10); if (Math.abs(p.a) > PI / 2) g.scale(1, -1); ino(g, s, crouch, 1); g.restore(); }      // 뛰어드는 잔상
    g.globalAlpha = fa; g.save(); g.translate(px, -10 + (V.calmN || f > 0.18 ? 0 : sin(f * 90))); if (Math.abs(p.a) > PI / 2) g.scale(1, -1); ino(g, s, crouch, f > 0.18 && f < 0.4); g.restore();
  });
  g.globalAlpha = 1;
} });
function inosuke(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanjiru', own: 1,
    cast: function (c) { cast0(c, IN.fur, 'back', 0.2, 4); c.sfx('charge'); c.fx('ino_run', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.7 }); },
    beat: function (c) {
      c.boom('slash').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, IN.blade, 0.4, 0.22);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [IN.blade, W, IN.fur], 4, { spd: 90, up: 18, life: 0.35, size: 2 }); }, 6);
      [0.94, 1.06, 1.18].forEach(function (d, j) { c.at(d, function () { c.sfx('slash'); if (j === 2) c.shake(big ? 0.4 : 0.3).stop(0.07).flash(W, 0.15); }); });
    } });
}
inosuke('w_tanjiru', false); inosuke('w_tanjiru_x', true);

// ───────── 코쵸 시노부 · 등꽃 아래로 나비가 솟아 (준비) 적 둘레를 휘돌다가 (몰아치기) 한순간 큰 나비 한 마리 모양으로 모이고 (숨) 바늘 같은 찌르기 하나가 그 가운데를 꿰뚫는다 (마지막) ─────────
var SH = { wis: '#b88aff', wdk: '#3a1a6a', whi: '#f4ecff', bfly: '#c89cff', pink: '#ff9ad8', leaf: '#5aa84a', tip: '#f4f8ff' };
function bfly(g, s, fl, rim, mid, hi) {      // 비스듬한 둥근 날개 넷의 나비: 테 · 날개빛 · 바깥쪽 밝은 무늬, 가운데 검은 몸과 더듬이
  var k = 0.3 + 0.7 * Math.abs(cos(fl)), W4 = [[5.8, -3.6, 5.8, 3.6, -0.55], [3.9, 3.8, 3.6, 2.5, 0.6]];
  g.save(); g.scale(k, 1);
  [[rim, 1.25, 0], [mid, 1, 0], [hi, 0.42, 0.45]].forEach(function (L) { g.fillStyle = L[0]; W4.forEach(function (w) { [-1, 1].forEach(function (d) { g.beginPath(); g.ellipse(d * w[0] * s * (1 + L[2] * 0.3), w[1] * s, w[2] * s * L[1], w[3] * s * L[1], d * w[4], 0, PI * 2); g.fill(); }); }); });
  g.restore(); g.fillStyle = rim; blob(g, 0, 0.6 * s, 1.1 * s, 5.4 * s); g.fill(); g.fillRect(-2.6 * s, -8.4 * s, 0.7 * s, 3.4 * s); g.fillRect(1.9 * s, -8.4 * s, 0.7 * s, 3.4 * s);
}
X.kind('shino_swarm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.12), i, n = p.lean ? 10 : p.n, gx = x + p.s * 14, gy = y - 26, G = out(u01((f - 0.5) / 0.22)), hit = u01((f - 0.76) / 0.14), sc = u01((f - 0.8) / 0.2), B = (p.big ? 3.4 : 3) * 1;
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var hx = x + (i - 3) * 20, hy = y - 74, len = 14 + hs(i + 6, p.sd) * 10, k;      // 위에서 늘어진 등꽃
    g.globalAlpha = a; g.fillStyle = SH.leaf; g.fillRect(hx - 0.6, hy - 6, 1.2, 6); for (k = 0; k < 5; k++) { g.fillStyle = k % 2 ? SH.wis : SH.whi; blob(g, hx, hy + k * len / 5, 3.4 - k * 0.45, 2.6 - k * 0.3); g.fill(); } }
  if (G > 0) { g.globalAlpha = a * G * (1 - sc) * 0.4; g.save(); g.translate(gx, gy); bfly(g, B, 0, SH.wdk, SH.wis, SH.pink); g.restore(); }      // 모여서 된 큰 나비의 그림자
  for (i = 0; i < n; i++) {
    var u = hs(i, p.sd), sz = 0.38 + hs(i + 1, p.sd) * 0.5, an = u * PI * 2 + f * (3 + u * 2), r = 22 + hs(i + 5, p.sd) * 26, e = out(u01(f / 0.2)),
      sx = x + cos(an) * r * e + p.s * 16, sy = y - 12 + sin(an) * r * 0.55 * e, w = i % 4, wa = hs(i + 7, p.sd) * PI * 2, wr = Math.sqrt(hs(i + 9, p.sd)) * 0.85,      // 큰 나비의 날개 넷 안에 자리를 나눠 앉는다
      tx = gx + ((w % 2 ? 1 : -1) * (w < 2 ? 5.4 : 3.6) + cos(wa) * wr * (w < 2 ? 5.2 : 3.4)) * B, ty = gy + ((w < 2 ? -3.6 : 3.4) + sin(wa) * wr * (w < 2 ? 4.6 : 3)) * B,
      bx = sx + (tx - sx) * G, by = sy + (ty - sy) * G;
    if (sc > 0) { bx += cos(an) * sc * 60; by += sin(an) * sc * 40 - sc * 20; }
    g.globalAlpha = a * (1 - sc); g.save(); g.translate(bx, by); bfly(g, sz, V.calmN ? 0 : f * 26 + i, SH.wdk, i % 3 ? SH.bfly : SH.pink, SH.whi); g.restore();
  }
  if (hit > 0 && hit < 1) {      // 바늘 같은 찌르기 하나
    var d = p.s, L0 = -100 + 230 * out(hit);
    g.globalAlpha = (1 - hit * 0.6) * 0.45; g.fillStyle = SH.wis; g.save(); g.translate(gx - d * 90, gy); g.scale(d, 1); lens(g, 0, L0 + 100, 5); g.fill(); g.restore();
    g.globalAlpha = 1 - hit * 0.5; g.save(); g.translate(gx - d * 90, gy); g.scale(d, 1); g.fillStyle = SH.wdk; g.fillRect(0, -1.2, L0 + 90, 2.4); g.fillStyle = SH.tip; g.fillRect(4, -0.5, L0 + 86, 1); poly(g, [[L0 + 90, -1.6], [L0 + 104, 0], [L0 + 90, 1.6]]); g.restore();
    g.globalAlpha = (1 - hit); g.fillStyle = W; blob(g, gx, gy, 6 + hit * 20, 6 + hit * 20); g.fill();
  }
  g.globalAlpha = 1;
} });
function shinobu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'huatuo', own: 1,
    cast: function (c) { cast0(c, SH.wis, 'sink', 0.3, 2); c.sfx('magic'); },
    beat: function (c) {
      c.fx('shino_swarm', { x: c.ux, y: c.uy, s: c.s0, n: big ? 30 : 24, big: big, lean: c.lite, dur: 1.8 });
      c.boom('poison').light(c.ux, c.uy, big ? 40 : 32, SH.wis, 0.6, 0.4); c.wash(SH.wdk, 0.06, 0.6);
      c.at(1.37, function () { c.sfx('crit').shake(big ? 0.3 : 0.22).stop(0.06).flash(SH.whi, 0.18); c.hits(function (x, y) { c.burst(x, y - 0.4, [SH.wis, SH.whi, SH.pink], 3, { spd: 30, up: 20, life: 0.6, size: 2 }); }, 6); });
    } });
}
shinobu('w_huatuo', false); shinobu('w_huatuo_x', true);

// ───────── 도우마 · 큰 금빛 쥘부채 둘이 펼쳐져 (준비) 얼음 안개를 휘몰아 부치고 (몰아치기) 접혔다가 (숨) 땅에서 화면을 채우는 얼음 연꽃 한 송이가 피어 깨진다 (마지막) ─────────
var DM = { gold: '#ffd24a', gdk: '#7a4a08', ghi: '#fff4c8', ice: '#bfeaff', idk: '#1e5a98', ihi: '#f4fcff', mist: '#d8f0ff', rib: '#5a3a10', mid: '#86c8f0' };
function fan(g, s, open) {      // 펼친 쥘부채: 살과 금빛 종이 (글자 없음)
  var sw = 1.7 * open, i, an;
  g.fillStyle = DM.gdk; g.beginPath(); g.moveTo(0, 0); for (i = 0; i <= 10; i++) { an = -PI / 2 - sw / 2 + sw * i / 10; g.lineTo(cos(an) * 18 * s, sin(an) * 18 * s); } g.closePath(); g.fill();
  g.fillStyle = DM.gold; g.beginPath(); for (i = 0; i <= 10; i++) { an = -PI / 2 - sw / 2 + sw * i / 10; g.lineTo(cos(an) * 16.6 * s, sin(an) * 16.6 * s); } for (i = 10; i >= 0; i--) { an = -PI / 2 - sw / 2 + sw * i / 10; g.lineTo(cos(an) * 6 * s, sin(an) * 6 * s); } g.closePath(); g.fill();
  g.fillStyle = DM.ghi; g.beginPath(); for (i = 0; i <= 10; i++) { an = -PI / 2 - sw / 2 + sw * i / 10; g.lineTo(cos(an) * 16 * s, sin(an) * 16 * s); } for (i = 10; i >= 0; i--) { an = -PI / 2 - sw / 2 + sw * i / 10; g.lineTo(cos(an) * 13 * s, sin(an) * 13 * s); } g.closePath(); g.fill();
  g.fillStyle = DM.rib; for (i = 0; i <= 10; i++) { an = -PI / 2 - sw / 2 + sw * i / 10; frame(g, 0, 0, an, function () { g.fillRect(0, -0.35 * s, 17 * s, 0.7 * s); }); }
}
function petal(g, w, h, a) { [[DM.idk, 1.18], [DM.mid, 1], [DM.ice, 0.72], [DM.ihi, 0.3]].forEach(function (k) { var m = k[1]; g.globalAlpha = a; g.fillStyle = k[0]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w * m, -h * 0.5, 0, -h * (0.55 + 0.45 * m)); g.quadraticCurveTo(-w * m, -h * 0.5, 0, 0); g.fill(); }); }
X.kind('douma_fans', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.12), open = out(u01(f / 0.15)) * (f < 0.48 ? 1 : 1 - 0.7 * u01((f - 0.48) / 0.1)), sw = V.calmN ? 0 : sin(f * 14) * 0.6 * (f > 0.15 && f < 0.48), fa = f < 0.6 ? 1 : 1 - u01((f - 0.6) / 0.1), i, B = p.big ? 1.15 : 1;
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var q = u01((f - 0.15 - i * 0.03) / 0.35); if (q <= 0 || q >= 1) continue; var an = (i - 3) * 0.5;      // 부채질로 휘몰아 가는 얼음 안개
    g.globalAlpha = a * 0.4 * (1 - q); g.fillStyle = DM.mist; blob(g, x + p.s * (20 + 70 * q) + an * 8, y - 14 + an * 12 * q, 10 + 18 * q, 6 + 8 * q); g.fill(); g.fillStyle = DM.ihi; blob(g, x + p.s * (24 + 70 * q) + an * 8, y - 16 + an * 12 * q, 2, 2); g.fill(); }
  [-1, 1].forEach(function (k) { g.save(); g.translate(x + k * 18, y + 8); g.rotate(k * (1.3 + sw)); g.globalAlpha = a * fa; fan(g, 2.1 * B, open); g.restore(); });
  var e = out(u01((f - 0.6) / 0.2)), br = u01((f - 0.86) / 0.14), H = 40 * B;      // 화면을 채우는 얼음 연꽃 한 송이
  if (e > 0) { g.save(); g.translate(x, y + 6); g.scale(1, 0.86);
    [[9, 1.0, 0.5], [7, 0.78, 0.35], [5, 0.56, 0.2]].forEach(function (R) { for (var j = 0; j < R[0]; j++) { var an = -PI / 2 + (j - (R[0] - 1) / 2) * (R[2] + 2.6 / R[0]); g.save(); g.rotate(an + PI / 2); g.translate(0, -br * 50 * R[1]); g.rotate(br * (j % 2 ? 1 : -1)); petal(g, H * 0.32 * R[1], H * R[1] * e, a * (1 - br)); g.restore(); } });
    g.globalAlpha = a * (1 - br); g.fillStyle = DM.ihi; blob(g, 0, -6 * e, 6 * B, 4 * B); g.fill(); g.restore(); }
  g.globalAlpha = 1;
} });
function douma(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'douma', own: 1,
    cast: function (c) { cast0(c, DM.ice, 'sink', 0.3, 2); c.sfx('freeze'); },
    beat: function (c) {
      c.fx('douma_fans', { x: c.ux, y: c.uy, s: c.s0, big: big, lean: c.lite, dur: 1.8 });
      c.boom('wind').shake(0.18).light(c.ux, c.uy, big ? 42 : 34, DM.ice, 0.6, 0.4);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [DM.ice, DM.ihi, DM.gold], 3, { spd: 40, up: 20, life: 0.5, size: 2 }); }, 6);
      c.at(1.1, function () { c.sfx('freeze'); c.fx('stain', { x: c.ux, y: c.uy + 0.2, r: big ? 40 : 32, c: DM.mist, dur: 1 }); });
      c.at(1.55, function () { c.boom('iceBreak').shake(big ? 0.36 : 0.26).stop(0.06).flash(DM.ihi, 0.2); c.burst(c.ux, c.uy - 1, [DM.ice, DM.ihi, DM.mid], big ? 14 : 10, { spd: 80, up: 50, life: 0.6, grav: 120, size: 3 }); });
    } });
}
douma('w_douma', false); douma('w_douma_x', true);

// ───────── 호시가키 키사메 · 쓴 이 앞에 물기둥이 솟고 (준비) 큰 상어가 그 안에서 솟구쳐 줄을 따라 덮치며 삼키고 지나간다 (몰아치기 · 숨) 둘째는 더 큰 상어가 물보라를 뿌리며 (마지막) ─────────
var KS = { sea: '#3a9ae8', deep: '#0f3466', mid: '#2a6ab8', hi: '#d8f6ff', belly: '#d4f0ff', tooth: '#ffffff', foam: '#eef9ff', gum: '#c84a6a' };
function shark(g, s, jaw) {      // 앞(+x)을 보는 상어: 꼬리 · 등과 가슴지느러미 · 굽은 몸 (테 · 등빛 · 배) · 벌린 입 안과 이빨 · 눈 · 아가미
  var J = jaw * 7 * s;
  g.fillStyle = KS.deep; poly(g, [[-22 * s, 0], [-31 * s, -10 * s], [-27 * s, 0], [-31 * s, 9 * s]]); poly(g, [[-6 * s, -6 * s], [0, -16 * s], [5 * s, -5 * s]]); poly(g, [[-2 * s, 5 * s], [4 * s, 12 * s], [6 * s, 4 * s]]);
  g.fillStyle = KS.deep; g.beginPath(); g.moveTo(-25 * s, 0); g.quadraticCurveTo(-6 * s, -10 * s, 12 * s, -6 * s); g.quadraticCurveTo(20 * s, -4 * s - J, 22 * s, -2 * s - J); g.lineTo(6 * s, 0); g.lineTo(21 * s, 3 * s + J); g.quadraticCurveTo(14 * s, 7 * s + J * 0.6, -6 * s, 8 * s); g.quadraticCurveTo(-18 * s, 5 * s, -25 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.sea; g.beginPath(); g.moveTo(-23 * s, 0); g.quadraticCurveTo(-6 * s, -8.6 * s, 12 * s, -4.8 * s); g.quadraticCurveTo(18 * s, -3 * s - J, 20 * s, -2 * s - J); g.lineTo(7 * s, 0); g.lineTo(19 * s, 2.6 * s + J); g.quadraticCurveTo(13 * s, 6 * s + J * 0.6, -6 * s, 6.6 * s); g.quadraticCurveTo(-18 * s, 4 * s, -23 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.belly; g.beginPath(); g.moveTo(-18 * s, 2 * s); g.quadraticCurveTo(0, 8 * s, 14 * s, 3 * s + J * 0.7); g.quadraticCurveTo(0, 4 * s, -18 * s, 2 * s); g.fill(); g.fillStyle = KS.hi; blob(g, -4 * s, -5 * s, 9 * s, 1.4 * s); g.fill();
  if (jaw > 0.1) { g.fillStyle = KS.gum; poly(g, [[7 * s, 0], [19 * s, -1.6 * s - J], [18 * s, 2 * s + J]]); }
  g.fillStyle = KS.tooth; for (var i = 0; i < 5; i++) { var u = i / 4; poly(g, [[(9 + u * 9) * s, (-0.6 - u * 1.4) * s - J * u], [(10 + u * 9) * s, (1.2 - u) * s - J * u], [(11 + u * 9) * s, (-0.6 - u * 1.4) * s - J * u]]); poly(g, [[(9 + u * 9) * s, (1 + u * 1.6) * s + J * u], [(10 + u * 9) * s, (-0.6 + u) * s + J * u], [(11 + u * 9) * s, (1 + u * 1.6) * s + J * u]]); }
  g.fillStyle = K; blob(g, 10 * s, -4.4 * s, 1.2 * s, 1.2 * s); g.fill(); g.fillStyle = KS.deep; for (i = 0; i < 3; i++) g.fillRect((1 + i * 2) * s, -3 * s, 0.7 * s, 4 * s);
}
X.kind('kisa_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물기둥에서 솟구쳐 줄을 따라 내려앉는 상어 (화면 좌표로 그려 배가 늘 아래)
  var c = cos(p.a), sn = sin(p.a), Sx = x + c * 12, Sy = y + sn * 12, Ex = x + c * p.len, Ey = y + sn * p.len, pil = out(u01(f / 0.18)) * (1 - u01((f - 0.55) / 0.3)), t = u01((f - 0.12) / 0.62), H = V.cam ? Math.min(34, Math.max(6, y - V.cam.y - 46)) : 30, i;
  if (pil > 0) { var ph = 50 * pil; g.globalAlpha = 0.9; [[KS.deep, 11], [KS.mid, 9], [KS.sea, 6.4], [KS.hi, 2]].forEach(function (k) { g.fillStyle = k[0]; g.beginPath(); g.moveTo(Sx - k[1], Sy + 4); for (i = 0; i <= 6; i++) g.lineTo(Sx - k[1] + sin(i + f * 20) * 1.6, Sy + 4 - ph * i / 6); for (i = 6; i >= 0; i--) g.lineTo(Sx + k[1] + sin(i * 1.3 + f * 20) * 1.6, Sy + 4 - ph * i / 6); g.closePath(); g.fill(); });      // 물기둥
    g.fillStyle = KS.foam; for (i = 0; i < 5; i++) { blob(g, Sx + (i - 2) * 6, Sy + 4 - ph + sin(i * 2 + f * 30) * 2, 4, 3); g.fill(); } }
  if (t > 0 && t < 1) { var n = p.n, k;
    for (k = n - 1; k >= 0; k--) { var tk = u01(t - k * 0.12), px = Sx + (Ex - Sx + c * 30) * tk, py = Sy - 8 + (Ey - Sy + sn * 30) * tk - sin(PI * tk) * H, vx = (Ex - Sx + c * 30), vy = (Ey - Sy + sn * 30) - PI * cos(PI * tk) * H * 0.6;
      if (tk <= 0) continue; g.globalAlpha = 1 - u01((tk - 0.85) / 0.15); g.save(); g.translate(px, py); g.rotate(Math.atan2(vy, vx)); if (vx < 0) g.scale(1, -1); shark(g, (p.big ? 1.85 : 1.6) * (1 - k * 0.3), V.calmN ? 0.6 : (tk < 0.62 ? 1 : 0.15)); g.restore();
      g.globalAlpha = 0.5 * (1 - tk); g.fillStyle = KS.foam; for (i = 1; i < 4; i++) { blob(g, px - vx * 0.08 * i, py - vy * 0.08 * i + 6, 4 - i * 0.6, 3 - i * 0.5); g.fill(); } } }
  g.globalAlpha = 1;
} });
function kisame(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kisame', own: 1,
    cast: function (c) { cast0(c, KS.sea, 'back', S.beats[0], 3); c.sfx('water'); },
    beat: function (c, i, last) {
      c.fx('kisa_leap', { x: c.o[0], y: c.o[1], a: c.a0, len: Lt, n: big && last ? 3 : 1, big: big || last, dur: 1.1 });
      c.at(0.25, function () { c.boom('water').shake(last ? (big ? 0.4 : 0.3) : 0.2).light(c.cx, c.cy, 34, KS.sea, 0.6, 0.2);
        c.hits(function (x, y) { c.burst(x, y - 0.3, [KS.sea, KS.foam, KS.deep], last ? 6 : 4, { spd: 70, up: 40, life: 0.5, grav: 120, size: 2 }); }, 6); });
      if (last) c.at(0.75, function () { c.sfx('water'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 4, r: 20, w: 3, c: KS.foam, dur: 0.4 }); }, 4); });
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
// ───────── 츠나데 · 이마의 마름모 무늬가 빛나며 번지고 (준비) 발뒤꿈치로 내리찍어 둘레의 땅이 뒤집히고 (몰아치기) 먼지가 가라앉은 뒤 (숨) 초록빛 치유의 물결이 아군 위로 크게 번진다 (마지막). 큰 민달팽이는 옅게 뒤에 선다 ─────────
var TS = { slug: '#f4f8ff', sdk: '#4a6aa8', stripe: '#5aa8e8', heal: '#7aeea0', hdk: '#1a6a3a', hhi: '#e4ffe8', mark: '#a24ad8', mdk: '#3a1050', rock: '#8a7a64', rdk: '#3a3024', rhi: '#c4b49a' };
function slug(g, s) {      // 옆모습의 민달팽이 (옅게 뒤에): 낮고 긴 몸 · 등의 안장 · 긴 눈자루 둘
  g.fillStyle = TS.sdk; g.beginPath(); g.moveTo(-17 * s, 5 * s); g.quadraticCurveTo(-2 * s, 7 * s, 12 * s, 5 * s); g.quadraticCurveTo(15 * s, -2 * s, 11 * s, -8 * s); g.quadraticCurveTo(5 * s, -11 * s, 2 * s, -6 * s); g.quadraticCurveTo(-8 * s, -7 * s, -17 * s, 5 * s); g.fill();
  g.fillStyle = TS.slug; g.beginPath(); g.moveTo(-15 * s, 4.4 * s); g.quadraticCurveTo(-2 * s, 6 * s, 11 * s, 4.4 * s); g.quadraticCurveTo(13.6 * s, -2 * s, 10 * s, -7 * s); g.quadraticCurveTo(5 * s, -9.6 * s, 2 * s, -5 * s); g.quadraticCurveTo(-8 * s, -6 * s, -15 * s, 4.4 * s); g.fill();
  g.fillStyle = TS.stripe; blob(g, -2 * s, -3 * s, 6 * s, 1.8 * s); g.fill(); g.fillRect(-11 * s, 1 * s, 18 * s, 1 * s); g.fillStyle = TS.sdk; g.fillRect(8 * s, -14 * s, 1 * s, 7 * s); g.fillRect(11 * s, -13 * s, 1 * s, 6 * s);
}
X.kind('tsu_heal', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), m = out(u01(f / 0.2)), st = u01((f - 0.24) / 0.16), w = u01((f - 0.56) / 0.4), i, k, s = p.s, R = p.big ? 74 : 64;
  g.globalAlpha = a * 0.28 * m; g.save(); g.translate(x - s * 20, y - 6); if (s < 0) g.scale(-1, 1); slug(g, 2.4); g.restore();      // 옅게 뒤에 선 민달팽이
  if (f < 0.6) { var mx = x, my = y - 30 - 4 * m, ma = a * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.15);      // 이마의 마름모와 번지는 무늬 (글자 아님)
    g.globalAlpha = ma * 0.35; g.fillStyle = TS.mark; blob(g, mx, my, 14 * m, 14 * m); g.fill();
    g.globalAlpha = ma; g.strokeStyle = TS.mdk; g.lineWidth = 1.6; for (i = 0; i < 6; i++) { var an = i * PI / 3 + 0.5; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + cos(an) * 14 * m + sin(an) * 8, my + sin(an) * 14 * m - cos(an) * 8, mx + cos(an) * 26 * m, my + sin(an) * 26 * m); g.stroke(); }
    g.fillStyle = TS.mdk; poly(g, [[mx, my - 9 * m], [mx + 6 * m, my], [mx, my + 9 * m], [mx - 6 * m, my]]); g.fillStyle = TS.mark; poly(g, [[mx, my - 7 * m], [mx + 4.4 * m, my], [mx, my + 7 * m], [mx - 4.4 * m, my]]); g.fillStyle = W; poly(g, [[mx, my - 4 * m], [mx + 1.6 * m, my - 1 * m], [mx, my + 1 * m]]); }
  if (st > 0 && w < 0.6) { for (i = 0; i < (p.lean ? 5 : 9); i++) { var an2 = i * PI * 2 / (p.lean ? 5 : 9) + 0.3, d = 20 + 10 * out(st), up = sin(PI * Math.min(1, st * 1.4)) * 0.9;      // 뒤집혀 솟는 땅 조각
      g.globalAlpha = a * (1 - u01((w - 0.3) / 0.3)); g.save(); g.translate(x + cos(an2) * d, y + 4 + sin(an2) * d * 0.5 - up * 10); g.rotate(cos(an2) * up * 0.9); g.scale(1, 0.4 + up * 0.8);
      g.fillStyle = TS.rdk; poly(g, [[-9, -6], [9, -7], [10, 6], [-8, 7]]); g.fillStyle = TS.rock; poly(g, [[-7.6, -4.6], [7.6, -5.6], [8.6, 4.6], [-6.6, 5.6]]); g.fillStyle = TS.rhi; g.fillRect(-6, -4.4, 12, 1.6); g.restore(); }
    g.globalAlpha = a * (1 - st); g.strokeStyle = TS.rhi; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 10 + 40 * st, (10 + 40 * st) * 0.45, 0, 0, PI * 2); g.stroke(); }
  if (w > 0) for (k = 0; k < 3; k++) { var q = u01(w * 1.3 - k * 0.15); if (q <= 0 || q >= 1) continue; var r = 10 + R * out(q);      // 초록빛 치유의 물결
    g.globalAlpha = a * (1 - q) * 0.35; g.fillStyle = TS.heal; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.5, 0, 0, PI * 2); g.fill();
    g.globalAlpha = a * (1 - q); g.strokeStyle = TS.hdk; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.5, 0, 0, PI * 2); g.stroke(); g.strokeStyle = TS.hhi; g.lineWidth = 1.6; g.stroke(); }
  if (w > 0 && !p.lean) for (i = 0; i < 12; i++) { var q2 = (w * 1.4 + hs(i, p.sd)) % 1, lx = x + (hs(i + 3, p.sd) - 0.5) * R * 1.6, ly = y + 6 - q2 * 46; g.globalAlpha = a * sin(PI * q2); g.fillStyle = i % 2 ? TS.heal : TS.hhi; g.fillRect(lx - 3, ly - 0.8, 6, 1.6); g.fillRect(lx - 0.8, ly - 3, 1.6, 6); }
  g.globalAlpha = 1;
} });
function tsunade(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tsunade', own: 1,
    cast: function (c) { cast0(c, TS.heal, 'rise', 0.3, 3); c.sfx('magic'); },
    beat: function (c) {
      var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); var sd = en ? (ex / en < c.ux ? -1 : 1) : c.s0;      // 제 몸에 거는 기술이라 적이 많은 쪽을 본다
      c.fx('tsu_heal', { x: c.ux, y: c.uy, s: sd, big: big, lean: c.lite, dur: 1.8 });
      c.at(0.42, function () { if (!c.calm) c.pose('hop', 0.2, 5); c.boom('quakeHit').shake(big ? 0.36 : 0.28).stop(0.06); c.burst(c.ux, c.uy, [TS.rock, TS.rdk, TS.rhi], 10, { spd: 60, up: 60, life: 0.5, grav: 160, size: 2 }); });
      c.at(1.0, function () { c.boom('heal').light(c.ux, c.uy, big ? 48 : 40, TS.heal, 0.7, 0.5); c.who(true, function (x, y) { c.burst(x, y - 0.4, [TS.heal, W], 3, { spd: 14, up: 26, life: 0.5, size: 2 }); }, 8); });
      c.at(1.3, function () { c.sfx('shieldUp'); });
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

// ───────── 클로로 · 화면 높이만 한 책이 떠올라 펼쳐지고 (준비) 책장이 넘어갈 때마다 다른 빛의 능력(불 · 물고기 · 쇠 · 빛)이 튀어나와 적을 친다 (몰아치기) 책장이 멈췄다가 (숨) 책이 탁 닫히며 책장이 흩날리고 어둠이 터진다 (마지막) ─────────
var CL = { cover: '#4a1e5e', cdk: '#14081c', chi: '#8a5aa8', gold: '#e8c060', page: '#f4ecd8', pdk: '#8a7a5a', glow: '#c8a0ff', dark: '#2a1040',
  fire: ['#ff5a1a', '#ffd24a'], fish: ['#1a8a8a', '#7ae8e0'], iron: ['#5a6070', '#e8ecf4'], light: ['#ffd24a', '#fffbe0'] };
function book(g, s, open, turn) {      // 펼친 책: 표지 · 양쪽 책장 · 줄 (글자 없음) · 넘어가는 한 장
  var w = 34 * s * open, h = 50 * s, i;
  g.fillStyle = CL.cdk; poly(g, [[-w - 3 * s, -h / 2 - 2 * s], [0, -h / 2 + 3 * s], [w + 3 * s, -h / 2 - 2 * s], [w + 3 * s, h / 2 + 3 * s], [0, h / 2 + 7 * s], [-w - 3 * s, h / 2 + 3 * s]]);
  g.fillStyle = CL.cover; poly(g, [[-w - 2 * s, -h / 2 - 1 * s], [0, -h / 2 + 4 * s], [w + 2 * s, -h / 2 - 1 * s], [w + 2 * s, h / 2 + 2 * s], [0, h / 2 + 6 * s], [-w - 2 * s, h / 2 + 2 * s]]); g.fillStyle = CL.gold; g.fillRect(-1 * s, -h / 2 + 4 * s, 2 * s, h + 2 * s);
  if (open < 0.15) return;
  [-1, 1].forEach(function (k) { g.fillStyle = CL.pdk; poly(g, [[0, -h / 2 + 3 * s], [k * w, -h / 2], [k * w, h / 2], [0, h / 2 + 4 * s]]); g.fillStyle = CL.page; poly(g, [[0, -h / 2 + 4 * s], [k * (w - 1.4 * s), -h / 2 + 1 * s], [k * (w - 1.4 * s), h / 2 - 1 * s], [0, h / 2 + 3 * s]]);
    g.fillStyle = CL.pdk; for (i = 0; i < 7; i++) g.fillRect(k > 0 ? 5 * s : -w + 4 * s, -h / 2 + 10 * s + i * 5.4 * s, w - 10 * s, 0.9 * s); });
  var tw = cos(turn * PI) * w; g.fillStyle = CL.pdk; poly(g, [[0, -h / 2 + 3 * s], [tw, -h / 2 - 4 * s * sin(turn * PI)], [tw, h / 2 - 4 * s * sin(turn * PI)], [0, h / 2 + 4 * s]]); g.fillStyle = W; poly(g, [[0, -h / 2 + 4 * s], [tw * 0.96, -h / 2 - 3 * s * sin(turn * PI)], [tw * 0.96, h / 2 - 5 * s * sin(turn * PI)], [0, h / 2 + 3 * s]]);
}
function power(g, k, s, t) {      // 책장에서 나온 능력 하나: 0 불꽃 · 1 물고기 · 2 쇠 칼날 · 3 빛살
  var C = [CL.fire, CL.fish, CL.iron, CL.light][k];
  if (k === 0) { [[C[0], 1], [C[1], 0.55]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); g.moveTo(10 * s * L[1], 0); g.quadraticCurveTo(0, -7 * s * L[1], -14 * s * L[1], -2 * s * sin(t * 20)); g.quadraticCurveTo(-4 * s * L[1], 0, -14 * s * L[1], 3 * s); g.quadraticCurveTo(0, 7 * s * L[1], 10 * s * L[1], 0); g.fill(); }); }
  else if (k === 1) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(10 * s, 0); g.quadraticCurveTo(2 * s, -7 * s, -8 * s, 0); g.quadraticCurveTo(2 * s, 7 * s, 10 * s, 0); g.fill(); poly(g, [[-7 * s, 0], [-14 * s, -6 * s + sin(t * 30) * 2 * s], [-13 * s, 6 * s + sin(t * 30) * 2 * s]]); g.fillStyle = C[1]; blob(g, 2 * s, -1.4 * s, 5 * s, 2 * s); g.fill(); g.fillStyle = K; g.fillRect(6 * s, -2 * s, 1.4 * s, 1.4 * s); }
  else if (k === 2) { g.fillStyle = K; poly(g, [[14 * s, 0], [-10 * s, -3.6 * s], [-12 * s, 0], [-10 * s, 3.6 * s]]); g.fillStyle = C[0]; poly(g, [[12 * s, 0], [-9 * s, -2.6 * s], [-10.6 * s, 0], [-9 * s, 2.6 * s]]); g.fillStyle = C[1]; poly(g, [[11 * s, -0.2 * s], [-8 * s, -1.6 * s], [-8 * s, -0.4 * s]]); }
  else { g.fillStyle = C[0]; for (var i = 0; i < 8; i++) frame(g, 0, 0, i * PI / 4 + t * 4, function () { lens(g, 2 * s, (i % 2 ? 7 : 12) * s, 1.6 * s); g.fill(); }); g.fillStyle = C[1]; blob(g, 0, 0, 4 * s, 4 * s); g.fill(); }
}
X.kind('chro_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.1), op = out(u01((f - 0.04) / 0.14)) * (1 - out(u01((f - 0.66) / 0.06))), bx = x + p.s * 22, by = y - 20, i, k, S = p.big ? 1.0 : 0.9, sh = u01((f - 0.7) / 0.25);
  g.globalAlpha = a * 0.3; g.fillStyle = CL.glow; blob(g, bx, by, 46 * S * Math.max(op, 0.3), 34 * S); g.fill();
  g.globalAlpha = a * (1 - u01((f - 0.8) / 0.2)); g.save(); g.translate(bx, by); book(g, S, op, V.calmN ? 0.5 : f < 0.5 ? (f * 7) % 1 : 0.5); g.restore();
  for (k = 0; k < 4; k++) { var q = u01((f - 0.16 - k * 0.045) / 0.15); if (q <= 0 || q >= 1) continue; var px = bx + (t[0] - bx) * out(q), py = by + (t[1] - 8 - by) * q - sin(PI * q) * 20;      // 튀어나와 날아가는 능력
    g.globalAlpha = 1; g.save(); g.translate(px, py); g.rotate(Math.atan2(t[1] - 8 - by - PI * cos(PI * q) * 20, t[0] - bx)); g.globalAlpha = 0.35; g.fillStyle = [CL.fire, CL.fish, CL.iron, CL.light][k][1]; blob(g, 0, 0, 16, 9); g.fill(); g.globalAlpha = 1; power(g, k, p.big ? 1.6 : 1.4, f); g.restore(); }
  if (sh > 0 && sh < 1 && !p.lean) for (i = 0; i < 12; i++) { var an = hs(i, p.sd) * PI * 2, d = out(sh) * (40 + hs(i + 3, p.sd) * 40);      // 닫힐 때 흩날리는 책장
    g.globalAlpha = 1 - sh; g.save(); g.translate(bx + cos(an) * d, by + sin(an) * d * 0.7 + sh * sh * 20); g.rotate(sh * 8 + i); g.fillStyle = CL.pdk; g.fillRect(-5, -3.6, 10, 7.2); g.fillStyle = CL.page; g.fillRect(-4.4, -3, 8.8, 6); g.restore(); }
  var e = u01((f - 0.7) / 0.3); if (e > 0 && e < 1) { g.globalAlpha = (1 - e) * 0.85; g.fillStyle = CL.dark; blob(g, t[0], t[1] - 9, 10 + e * 36, 8 + e * 24); g.fill(); g.fillStyle = CL.glow; for (i = 0; i < 8; i++) frame(g, t[0], t[1] - 9, i * PI / 4, function () { lens(g, 6, 12 + e * 40, 2); g.fill(); }); }      // 마지막 어둠
  g.globalAlpha = 1;
} });
function chrollo(sid, big) {
  var S = DS.SKILLS[sid], B = [0.5]; if (!S) return;      // 박자는 바탕의 것 그대로. 뒤에 읽히는 파일이 박자를 정하므로 걸 때 읽는다
  X.reg(sid, { tier: big ? 5 : 4, guest: 'chrollo', own: 1,
    cast: function (c) { B = DS.SKILLS[sid].beats || [0.5]; cast0(c, CL.glow, 'sink', B[0], 2); c.sfx('magic'); var T = tgt(c); c.fx('chro_book', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: B[0] / 0.3 + 0.2 }); [0, 1, 2, 3].forEach(function (k) { c.at(B[0] * (0.55 + k * 0.15), function () { c.sfx(['fire', 'water', 'sword', 'holy'][k]); }); }); },
    beat: function (c) {
      var T = tgt(c);
      c.boom('dark').shake(0.22).stop(0.05).light(T.x, T.y, 32, CL.glow, 0.6, 0.3);
      c.burst(T.x, T.y - 0.3, [CL.fire[0], CL.fish[1], CL.iron[1], CL.light[0]], 8, { spd: 80, up: 20, life: 0.45, size: 2 });
      c.at(B[0] * 1.55, function () { c.boom('dark').sfx('slam').shake(big ? 0.38 : 0.28).stop(0.07).flash(CL.glow, 0.18); if (!c.calm) c.ghost(0, 0, CL.glow, 0.3, 0.45); });
    } });
}
chrollo('w_chrollo', false); chrollo('w_chrollo_x', true);

// ───────── 히가시카타 죠스케 · 등 뒤에 분홍빛 갑옷의 큰 분신이 서고 (준비) 큰 주먹이 가장 다친 아군에게 연타로 쏟아진다 (몰아치기) 부서진 조각들이 공중에 멈췄다가 (숨) 거꾸로 되감기듯 날아와 큰 보석 하나로 맞춰진다 (마지막) ─────────
var JS = { pink: '#ff8ac8', pdk: '#5a1440', phi: '#ffe0f0', arm: '#f4f0f8', adk: '#3a2a4a', dia: '#bfeaff', ddk: '#1e5a98', dmid: '#7ac4f0', rock: '#9a8a7a' };
function stand(g, s) {      // 분홍빛 갑옷의 분신 윗몸: 둥근 투구와 눈구멍 · 어깨받이 · 가슴판 (문양 없음)
  g.fillStyle = JS.pdk; blob(g, 0, 4 * s, 13 * s, 10 * s); g.fill(); g.fillStyle = JS.pink; blob(g, 0, 4 * s, 11.6 * s, 8.8 * s); g.fill(); g.fillStyle = JS.arm; blob(g, 0, 3 * s, 6 * s, 6 * s); g.fill(); g.fillStyle = JS.phi; blob(g, -2 * s, 1 * s, 2.4 * s, 2 * s); g.fill();
  [-1, 1].forEach(function (k) { g.fillStyle = JS.pdk; blob(g, k * 12 * s, -2 * s, 6 * s, 5 * s); g.fill(); g.fillStyle = JS.arm; blob(g, k * 12 * s, -2.4 * s, 4.8 * s, 3.8 * s); g.fill(); g.fillStyle = JS.pink; blob(g, k * 12 * s, -1 * s, 4.4 * s, 1.6 * s); g.fill(); });
  g.fillStyle = JS.pdk; blob(g, 0, -11 * s, 7 * s, 7.4 * s); g.fill(); g.fillStyle = JS.pink; blob(g, 0, -11 * s, 5.8 * s, 6.2 * s); g.fill(); g.fillStyle = JS.arm; poly(g, [[-5 * s, -12 * s], [5 * s, -12 * s], [3 * s, -6 * s], [-3 * s, -6 * s]]); g.fillStyle = JS.adk; g.fillRect(-4 * s, -11 * s, 3 * s, 1.4 * s); g.fillRect(1 * s, -11 * s, 3 * s, 1.4 * s);
}
X.kind('jos_dora', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.05, 0.1), sa = a * (f < 0.55 ? out(u01(f / 0.12)) : 1 - u01((f - 0.55) / 0.1)), s = p.big ? 0.95 : 0.88, i, ox = x - p.s * 10, oy = y - 16;
  g.globalAlpha = sa; g.save(); g.translate(ox, oy); stand(g, s); g.restore();
  var A = Math.atan2(t[1] - 12 - oy, t[0] - ox), D = Math.sqrt((t[0] - ox) * (t[0] - ox) + (t[1] - 12 - oy) * (t[1] - 12 - oy));
  if (f > 0.14 && f < 0.52) for (i = 0; i < (p.lean ? 3 : 7); i++) { var q = ((f - 0.14) * 9 + i / 7) % 1, z = (hs(i, p.sd) - 0.5) * 22;      // 큰 주먹 연타
    g.globalAlpha = a * sin(PI * q) * 0.9; frame(g, ox, oy + 2, A, function () { g.globalAlpha *= 0.55; g.fillStyle = JS.pink; lens(g, 4, 6 + D * q * 0.9, 4.4); g.save(); g.translate(0, z * q); g.fill(); g.restore(); g.globalAlpha /= 0.5; g.save(); g.translate(10 + D * q * 0.9, z * q); fist(g, p.big ? 0.9 : 0.8, JS.arm, JS.pdk, g.globalAlpha, JS.pink); g.restore(); }); }
  var r = u01((f - 0.62) / 0.24), H = p.big ? 30 : 26, cx = t[0], cy = t[1] - 22, F = [[[0, -H], [-H * 0.66, -H * 0.2], [0, -H * 0.2]], [[0, -H], [H * 0.66, -H * 0.2], [0, -H * 0.2]], [[-H * 0.66, -H * 0.2], [0, H * 0.9], [0, -H * 0.2]], [[H * 0.66, -H * 0.2], [0, H * 0.9], [0, -H * 0.2]]], C = [JS.dia, W, JS.dmid, JS.dia];
  if (f > 0.42) { var gl = u01((f - 0.86) / 0.14);      // 공중의 조각이 거꾸로 날아와 큰 보석으로
    if (r >= 1) { g.globalAlpha = a * (1 - gl) * 0.4; g.fillStyle = JS.pink; blob(g, cx, cy, H * 1.3, H * 1.3); g.fill(); }
    F.forEach(function (P, j) { var an = hs(j, p.sd) * PI * 2, d = (1 - out(r)) * (34 + hs(j + 4, p.sd) * 20), rot = (1 - out(r)) * (j % 2 ? 3 : -3), drift = u01((f - 0.42) / 0.2) * (1 - r);
      g.globalAlpha = a * (1 - gl); g.save(); g.translate(cx + cos(an) * d, cy + sin(an) * d * 0.7 - drift * 4); g.rotate(rot); g.fillStyle = JS.ddk; g.save(); g.scale(1.1, 1.1); poly(g, P); g.restore(); g.fillStyle = C[j]; poly(g, P); g.restore(); });
    for (i = 0; i < (p.lean ? 3 : 8); i++) { var an2 = hs(i + 9, p.sd) * PI * 2, d2 = (1 - out(r)) * (24 + hs(i + 12, p.sd) * 40); if (r >= 1) break; g.globalAlpha = a; g.save(); g.translate(cx + cos(an2) * d2, cy + sin(an2) * d2 * 0.7); g.rotate(i + (1 - r) * 4); g.fillStyle = JS.adk; poly(g, [[-4, -3], [4, -4], [3, 4], [-3, 3]]); g.fillStyle = JS.rock; poly(g, [[-3, -2], [3, -3], [2, 3], [-2, 2]]); g.restore(); }
    if (r >= 1) { g.globalAlpha = a * (1 - gl); g.fillStyle = W; for (i = 0; i < 4; i++) frame(g, cx, cy, i * PI / 2 + f * 3, function () { lens(g, H * 0.8, H * 0.8 + 10 + gl * 20, 1.6); g.fill(); }); } }
  g.globalAlpha = 1;
} });
function josuke(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'josuke', own: 1,
    cast: function (c) { cast0(c, JS.pink, 'back', 0.3, 3); c.sfx('magic'); },
    beat: function (c) {
      var low = null, lv = 2, lx = c.ux, ly = c.uy;
      c.who(true, function (x, y, j, u) { if (u && u.mhp && u.hp / u.mhp < lv) { lv = u.hp / u.mhp; low = u; lx = x; ly = y; } }, 12);
      c.fx('jos_dora', { x: c.ux, y: c.uy, s: c.s0, tid: low && low.id, lx: lx, ly: ly, big: big, lean: c.lite, dur: 1.8 });
      for (var i = 0; i < 6; i++) c.at(0.3 + i * 0.1, function () { c.sfx('punch'); });
      c.at(1.5, function () { c.sfx('star').boom('heal').flash(JS.phi, 0.15).light(lx, ly, 40, JS.dia, 0.75, 0.4); c.who(true, function (x, y) { c.burst(x, y - 0.4, [JS.pink, JS.phi, JS.dia], 3, { spd: 16, up: 26, life: 0.5, size: 2 }); }, 8); });
    } });
}
josuke('w_josuke', false); josuke('w_josuke_x', true);

// ───────── 폴나레프 · 은빛 기사의 윗몸이 크게 서서 (준비) 가는 칼이 부채살처럼 수십 번 찌른 잔상을 남기고 (몰아치기) 칼을 당겼다가 (숨) 마지막 한 번이 화면을 가로지른다 (마지막). 각성은 갑옷을 벗어 더 빠르다 ─────────
var PN = { silver: '#c9d2e4', sdk: '#2e3648', shi: '#f4f8ff', mid: '#8a96b0', plume: '#e8e0ff', blade: '#f0f4ff', gold: '#ffd24a' };
function bust(g, s, light) {      // 은빛 기사의 윗몸 (옆모습 +x): 가슴판 · 어깨받이 · 눈구멍만 난 투구 · 뒤로 휘는 깃털 · 앞으로 뻗은 팔
  var o = PN.sdk; if (light) { g.save(); g.scale(0.82, 1); }
  g.fillStyle = o; blob(g, -1 * s, 6 * s, 10 * s, 12 * s); g.fill(); g.fillStyle = PN.mid; blob(g, -1 * s, 6 * s, 8.8 * s, 10.8 * s); g.fill(); g.fillStyle = PN.silver; blob(g, 0, 4 * s, 6.6 * s, 8.6 * s); g.fill(); g.fillStyle = PN.shi; blob(g, 2 * s, 1 * s, 2 * s, 5 * s); g.fill();
  if (!light) { g.fillStyle = o; blob(g, 3 * s, -4 * s, 7 * s, 5 * s); g.fill(); g.fillStyle = PN.silver; blob(g, 3 * s, -4.4 * s, 5.8 * s, 3.8 * s); g.fill(); g.fillStyle = PN.shi; blob(g, 2 * s, -5.6 * s, 3 * s, 1.2 * s); g.fill(); }
  band(g, [[3 * s, -2 * s], [10 * s, -2 * s], [16 * s, -4 * s]], 2.4 * s, 2 * s, o, PN.silver, 0, g.globalAlpha);
  g.fillStyle = o; blob(g, 0, -13 * s, 7 * s, 7.4 * s); g.fill(); g.fillStyle = PN.mid; blob(g, 0, -13 * s, 5.8 * s, 6.2 * s); g.fill(); g.fillStyle = PN.silver; blob(g, 1 * s, -14 * s, 4.6 * s, 4.8 * s); g.fill(); g.fillStyle = PN.shi; blob(g, -1 * s, -16 * s, 1.6 * s, 1.2 * s); g.fill();
  g.fillStyle = o; g.fillRect(1 * s, -14 * s, 6.4 * s, 1.6 * s); g.fillRect(3 * s, -11 * s, 4 * s, 0.8 * s);
  band(g, [[0, -19.6 * s], [-5 * s, -23 * s], [-11 * s, -22 * s], [-16 * s, -17 * s]], 1.6 * s, 3.6 * s, o, PN.plume, PN.shi, g.globalAlpha);
  if (light) g.restore();
}
function rapier(g, L, w) { g.fillStyle = PN.sdk; g.fillRect(0, -1.2 * w, L, 2.4 * w); g.fillStyle = PN.blade; g.fillRect(0, -0.5 * w, L - 1, 1 * w); poly(g, [[L - 2, -1.2 * w], [L + 6, 0], [L - 2, 1.2 * w]]); g.fillStyle = PN.gold; g.fillRect(-2, -3.6 * w, 3, 7.2 * w); g.fillStyle = PN.sdk; g.fillRect(-7, -1.2 * w, 5, 2.4 * w); }
X.kind('pol_chariot', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x + p.s * 18, y - 18), a = X.env(f, 0.05, 0.12), s = p.big ? 1.55 : 1.45, i, bx = x - p.s * 2, by = y - 4, sx = bx + p.s * 16 * s / 2, sy = by - 4 * s / 2, n = p.lean ? 8 : p.n, back = u01((f - 0.56) / 0.08) * (1 - u01((f - 0.66) / 0.04)), fin = u01((f - 0.66) / 0.14);
  if (p.big && f > 0.12 && f < 0.6) for (i = 1; i <= 2; i++) { g.globalAlpha = a * 0.25; g.save(); g.translate(bx - p.s * i * 10, by + (i % 2 ? -6 : 6)); if (p.s < 0) g.scale(-1, 1); bust(g, s, 1); g.restore(); }      // 너무 빨라 여럿으로 보인다
  g.globalAlpha = a; g.save(); g.translate(bx - p.s * back * 6, by); if (p.s < 0) g.scale(-1, 1); bust(g, s, p.big); g.restore();
  frame(g, sx - p.s * back * 6, sy, A.a, function () {
    if (f > 0.12 && f < 0.6) for (i = 0; i < n; i++) { var q = ((f - 0.12) * 5 + i / n) % 1, sp = (hs(i, p.sd) - 0.5) * 1.1, L = 20 + A.D * (0.6 + 0.4 * sin(PI * q));      // 부채살처럼 찌르는 잔상
      g.globalAlpha = a * sin(PI * q) * 0.8; g.save(); g.rotate(sp); g.globalAlpha *= 0.4; g.fillStyle = PN.shi; lens(g, L * 0.4, L + 8, 1.8); g.fill(); g.globalAlpha /= 0.4; rapier(g, L, 0.7); g.restore(); }
    if (f <= 0.12 || (f >= 0.6 && fin <= 0)) { g.globalAlpha = a; rapier(g, 26 - back * 10, 1); }
    if (fin > 0) { var Lf = 260 * out(fin); g.globalAlpha = (1 - u01((f - 0.84) / 0.16)) * 0.45; g.fillStyle = PN.shi; lens(g, 0, Lf + 20, 9); g.fill(); g.globalAlpha = 1 - u01((f - 0.84) / 0.16); g.fillStyle = W; lens(g, 10, Lf + 14, 2.6); g.fill(); rapier(g, 30, 1.2); }      // 화면을 가로지르는 마지막 한 번
  });
  g.globalAlpha = 1;
} });
function polnareff(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'polnareff', own: 1,
    cast: function (c) { cast0(c, PN.silver, 'back', 0.25, 3); c.sfx('swoosh'); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('pol_chariot', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, s: c.s0, n: big ? 30 : 22, big: big, lean: c.lite, dur: 1.7 });
      for (var j = 0; j < 8; j++) c.at(0.22 + j * 0.09, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.sfx('slash'); c.burst(x, y - 0.3, [PN.shi, PN.silver, W], 2, { spd: 70, up: 12, life: 0.25, size: 2 }); });
      c.at(1.13, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.boom('crit').shake(big ? 0.38 : 0.28).stop(0.08).flash(W, 0.2).light(x, y, 40, PN.shi, 0.85, 0.3); });
    } });
}
polnareff('w_polnareff', false); polnareff('w_polnareff_x', true);
})();
