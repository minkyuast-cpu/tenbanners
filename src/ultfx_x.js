// 명품 필살기 (x): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   여덟 명의 한 장면: 큰 거미줄(피토) · 거울 창(로키는 mirrorgate.js) · 엇갈린 두 칼(scissorstep.js) · 번개 바퀴(플래시는 voltaic.js)
//   · 채찍과 톱니(moonlash.js) · 광선총과 비행선(quickdraw.js) · 쇠 창과 쇠깃(ironwing.js) · 제트팩 비행(보바 펫).
//   가슴 문양, 로고, 글자는 그리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, abs = Math.abs, hs = X.hs, u01 = U.u01, out = U.out;
function reg(sid, big, guest, cast, beat) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat }); }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); g.moveTo(x + rx, y); g.ellipse(x, y, max(0.1, rx), max(0.1, ry), 0, 0, PI * 2); }
function poly(g, P, keep) { if (!keep) g.beginPath(); g.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); if (!keep) g.fill(); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)
function fade(f, a) { return f > a ? max(0, (1 - f) / (1 - a)) : 1; }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)

// ───────── 피토 · 거미줄 범벅 / 찌릿한 예감: 큰 거미줄 ─────────
var PI_ = { web: '#f4f6ff', dim: '#8a93b8', red: '#e8303a', blue: '#2a54c8', zap: '#fff27a' };
// 쓴 이를 가운데로 둘레 3칸을 덮는 큰 거미줄: 바큇살과 처진 고리
X.kind('pito_web', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.22)), a = fade(f, 0.62), R = p.sz * e, n = 12, i, j;
  g.globalAlpha = a; g.lineCap = 'round';
  [[PI_.dim, 2.6], [PI_.web, 1.3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath();
    for (i = 0; i < n; i++) { var an = i / n * PI * 2 + 0.13; g.moveTo(x, y); g.lineTo(x + cos(an) * R, y + sin(an) * R * 0.62); }
    for (j = 1; j <= 4; j++) { var r = R * j / 4.3; for (i = 0; i <= n; i++) { var a0 = i / n * PI * 2 + 0.13, a1 = (i + 1) / n * PI * 2 + 0.13, am = (a0 + a1) / 2; if (!i) g.moveTo(x + cos(a0) * r, y + sin(a0) * r * 0.62); if (i < n) g.quadraticCurveTo(x + cos(am) * r * 0.86, y + sin(am) * r * 0.86 * 0.62, x + cos(a1) * r, y + sin(a1) * r * 0.62); } }
    g.stroke(); });
  g.lineCap = 'butt'; g.fillStyle = PI_.web; disc(g, x, y, 5 * e, 3.4 * e); g.fill();
  g.globalAlpha = 1;
} });
// 맞은 이를 감싼 거미줄 뭉치와 쓴 이에게서 뻗은 줄
X.kind('pito_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.6), i, P = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push(upx(w)); }
  g.globalAlpha = a * 0.8; g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { g.moveTo(x, y - 8); g.lineTo(q[0], q[1] - 8); }); g.stroke();
  g.globalAlpha = a * 0.35; g.fillStyle = PI_.web; g.beginPath(); P.forEach(function (q) { disc(g, q[0], q[1] - 6, 9, 9, 1); }); g.fill(); g.globalAlpha = a;      // 옅은 뭉치 (맞은 이가 비쳐 보이게)
  g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { for (var j = 0; j < 4; j++) { var an = j * PI / 4; g.moveTo(q[0] - cos(an) * 7, q[1] - 6 - sin(an) * 7); g.lineTo(q[0] + cos(an) * 7, q[1] - 6 + sin(an) * 7); } }); g.stroke();
  g.globalAlpha = 1;
} });
// 찌릿한 예감 (각성): 머리 둘레에 꺾인 떨림 줄
X.kind('pito_sense', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.5) * min(1, f * 6), i, q = V.calmN ? 0 : Math.floor(time * 18);
  g.globalAlpha = a; g.fillStyle = PI_.zap; g.beginPath();
  for (i = 0; i < 6; i++) { var an = -PI / 2 + (i - 2.5) * 0.42, r0 = 12 + hs(i, q) * 3, r1 = 26 + hs(i + 9, q) * 6, mx = (r0 + r1) / 2; seg(g, x + cos(an) * r0, y - 14 + sin(an) * r0, x + cos(an + 0.16) * mx, y - 14 + sin(an + 0.16) * mx, 2.4, 1); seg(g, x + cos(an + 0.16) * mx, y - 14 + sin(an + 0.16) * mx, x + cos(an) * r1, y - 14 + sin(an) * r1, 2.4, 1); }
  g.fill(); g.globalAlpha = 1;
} });
function pito(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'pito', function (c) {
    c.dim(T + 1.1).castPose(PI_.red).pose('sink', T, 3).sfx('swoosh');
    if (big) { c.fx('pito_sense', { x: c.ux, y: c.uy, dur: T + 0.3 }); c.sfx('zap'); }
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.pose('rise', 0.2, 4).boom('whirl').shake(big ? 0.38 : 0.28).stop(big ? 0.07 : 0.05);
    c.fx('pito_web', { x: c.ux, y: c.uy, sz: big ? 70 : 60, dur: big ? 1.3 : 1.1 });
    c.fx('pito_net', { x: c.ux, y: c.uy, to: to, dur: big ? 1.2 : 1.0 });
    c.fx('shock', { x: c.ux, y: c.uy, r0: 6, r: big ? 56 : 48, w: 3, c: PI_.web, dust: PI_.dim, dur: 0.45 });
    c.hits(function (x, y) { c.burst(x, y - 0.4, [PI_.web, PI_.dim, PI_.red], 4, { spd: 40, up: 30, life: 0.5, size: 2 }); }, 8);
  });
}
pito('w_pito', false); pito('w_pito_x', true);

// 거울 창으로 바꿔도 원래의 준비 시간은 남겨 둔다. 실제 타격은 ulttempo.js가 나눈다.
wait('w_rokki', 0.34); wait('w_rokki_x', 0.34);

// 쌍칼을 던져 돌리는 동작과 표식은 scissorstep.js가 맡는다.

// 시전 시각은 그대로 두고 그림만 bellows에서 맡는다.
wait('w_joker', 0.34); wait('w_joker_x', 0.34);

// 광선총과 비행선은 quickdraw.js에서 그린다. 박자를 나누기 전의 시간은 그대로 둔다.
wait('w_hansolo', 0.3); wait('w_hansolo_x', 0.3);

// 쇠 창의 시전 시간은 남겨 둔다. 두 그림은 ironwing.js가 맡는다.
wait('w_mando', 0.3); wait('w_mando_x', 0.3);

// ───────── 보바 펫 · 제트팩 사냥 / 손목 로켓: 비스듬히 나는 사냥꾼 ─────────
var BB = { armor: '#5a6a48', adk: '#2a3220', light: '#8a9a6a', visor: '#0a0a10', red: '#a8301e', cape: '#5a3a24', flame: '#ffb03a', hot: '#fff0b0' };
// 옆모습 (+x 를 본다, 원점 = 허리): 뒤로 뻗은 두 다리, 등의 제트팩과 위의 로켓 머리, 펄럭이는 짧은 망토, 앞으로 뻗어 쏘는 팔, 옆에서 본 투구
function bobaFig(g, k, fl) {
  col(g, BB.flame, [-12, 2, -18, 2, -16 - 4, 4 + 22 * fl, -16 + 4, 4 + 22 * fl]); col(g, BB.hot, [-13.6, 2, -16.4, 2, -15, 2 + 13 * fl]);      // 불
  col(g, BB.cape, [-6, -18, -14, -14, -26, -4 + k, -20, 0 + k, -10, -6]);      // 망토
  col(g, BB.adk, [-4, 0, -10, 8, -22, 14, -26, 12, -24, 9, -14, 4, -8, -2]); col(g, BB.armor, [2, 0, -2, 8, -12, 16, -18, 17, -16, 13, -8, 6, -4, -2]);      // 두 다리
  col(g, BB.adk, [-19, -20, -16, -26, -13, -20, -11, 2, -19, 2]); col(g, BB.light, [-18, -19, -16, -24, -14, -19, -13, 0, -18, 0]);      // 제트팩과 로켓 머리
  col(g, BB.adk, [-8, -20, 6, -20, 8, -8, 4, 2, -8, 2, -10, -8]); col(g, BB.armor, [-6, -18, 5, -18, 6, -9, 3, 0, -6, 0, -8, -9]); col(g, BB.red, [-4, -14, 3, -14, 3, -11, -4, -11]);      // 몸
  g.fillStyle = BB.adk; g.beginPath(); seg(g, 3, -16, 13, -12, 4.4, 1); seg(g, 13, -12, 22, -14, 3.8, 1); g.fill(); col(g, BB.visor, [20, -17, 32, -16, 32, -13, 24, -12, 20, -11]);      // 앞으로 뻗은 팔과 블래스터
  col(g, BB.adk, [-4, -20, -6, -30, -1, -36, 7, -35, 10, -28, 9, -20]); col(g, BB.armor, [-3, -21, -5, -29, -1, -34, 6, -33, 9, -27, 8, -21]);      // 투구
  col(g, BB.visor, [2, -29, 10, -29, 10, -26, 7, -26, 7, -21, 5, -21, 5, -26, 2, -26]); g.fillStyle = BB.adk; g.fillRect(-4, -44, 1.4, 12);      // 눈가리개와 거리재개
}
DS.WI_FXH.flightBody = bobaFig;      // 비행과 연사, 각성 표식은 jetwake.js
})();
