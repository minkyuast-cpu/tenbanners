// 명품 필살기 (v): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이노스케 = 멧돼지 탈의 사람이 뛰어들고 남는 X 자 칼자국 여섯, 시노부 = dewings.js,
//   키사메 = 물기둥에서 솟구쳐 덮치는 큰 상어,
//   지라이야 = 하늘에서 떨어지는 큰 두꺼비
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, PI = Math.PI, max = Math.max, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame;
// 둥근 덩이 (네 굽이 곡선)
function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
// 굵은 띠: 점들을 따라 두께가 w0 → w1 로 바뀌는 매끈한 띠. 어두운 테 · 몸빛 · 밝은 심의 세 겹 (ribbon 은 한 겹)
function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }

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
})();
