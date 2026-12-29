// 명품 필살기 (v): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이노스케 = sawtooth.js, 시노부 = dewings.js,
//   키사메 = 물기둥에서 솟구쳐 덮치는 큰 상어,
//   지라이야 = 하늘에서 떨어지는 큰 두꺼비
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, PI = Math.PI, max = Math.max, K = '#14121a';
var u01 = U.u01, out = U.out;
// 둥근 덩이 (네 굽이 곡선)
function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }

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
