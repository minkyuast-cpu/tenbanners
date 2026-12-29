// 명품 필살기 (j): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   물질이 서로 멀다: 실(도플라밍고) · 손가락 총(마키마) · 카드와 껌(히소카) · 뒤틀리는 손(마히토)
//   · 뱀(오로치마루) · 초록 번개(볼드모트) · 공책(라이토, 읽을 글자 없음) · 푸른 번개(팰퍼틴) · 검은 칼(헬라).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); for (var i = 0; i < 20; i++) { var a = i / 20 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx, y + sin(a) * ry); } g.closePath(); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }      // 굵은 곧은 줄 (keep: 지금 path 에 보태기만 한다. 같은 빛깔은 path 하나로 칠해 한 프레임 40개를 넘지 않게)
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)

// ───────── 돈키호테 도플라밍고 · 새장 / 오색실: 실 ─────────
X.sound && X.sound('dof_str', function (tone, noise) { tone(1320, 660, 0.12, 'triangle', 0.04); noise(0.1, 0.12, 5200, 0.8, 0, 'highpass'); }, 1.3);
// 불타는 눈의 그림은 emberkiln.js에서 맡는다.
X.sound && X.sound('sau_roar', function (tone, noise) { noise(0.45, 0.26, 300, 0.6, 0, 'lowpass'); tone(70, 40, 0.45, 'sawtooth', 0.1); }, 1.6);
// crimpglove.js에서 실제 명중에 맞춘다. 공격 판정은 한 번이다.
wait('w_makima',0.3);wait('w_makima_x',0.3);

// 패와 끈은 resinlace.js에서 그린다. 시한 폭발의 바탕이 되는 한 박자는 보존한다.
wait('w_hisoka', 0.34); wait('w_hisoka_x', 0.34);

// 첫 박자의 기준은 그대로 두고 손의 마디는 wingloom.js에서 움직인다.
wait('w_mahito',.3);wait('w_mahito_x',.3);

// ───────── 오로치마루 · 잠영사수 / 여덟 머리 큰 뱀: 뱀 ─────────
var OR = { skin: '#b8a8d8', dark: '#2a1438', belly: '#e8dcb0', eye: '#ffd23a', tongue: '#e8243a' };
// 소매에서 쏟아져 줄을 따라 기어 나가는 뱀 떼: 몸이 물결치고 머리가 앞선다
X.kind('oro_snakes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 5, a = f > 0.75 ? (1 - f) / 0.25 : 1, k = V.calmN ? 0 : time * 14, i, j;
  frame(g, x, y - 4, p.a, function () {
    var S = [];
    for (i = 0; i < n; i++) { var hd = p.len * out(u01((f - i * 0.04) / 0.5)), lane = (i - (n - 1) / 2) * 4.5, tl = max(0, hd - 34), P = []; if (hd < 2) continue; for (j = 0; j <= 6; j++) { var qx = tl + (hd - tl) * j / 6; P.push([qx, lane + sin(k + qx * 0.2 + i) * 3]); } S.push(P); }
    g.globalAlpha = a;
    [[OR.dark, 1.2], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); S.forEach(function (P) { for (var j = 1; j < 7; j++) seg(g, P[j - 1][0], P[j - 1][1], P[j][0], P[j][1], 1.85 + j * 0.45 + Ly[1], 1); }); g.fill(); });      // 몸 (빛깔마다 path 하나)
    g.fillStyle = OR.dark; g.beginPath(); S.forEach(function (P) { var h = P[6]; g.moveTo(h[0] + 6, h[1]); g.lineTo(h[0], h[1] - 3.6); g.lineTo(h[0] - 2, h[1]); g.lineTo(h[0], h[1] + 3.6); g.closePath(); }); g.fill();      // 세모난 머리
    g.fillStyle = OR.tongue; g.beginPath(); S.forEach(function (P, i) { var h = P[6]; seg(g, h[0] + 6, h[1], h[0] + 9, h[1] + sin(k * 2 + i) * 1.2, 0.8, 1); }); g.fill();
    g.fillStyle = OR.eye; S.forEach(function (P) { g.fillRect(P[6][0] + 1, P[6][1] - 2, 1.4, 1.2); });
  });
  g.globalAlpha = 1;
} });
// 여덟 머리 큰 뱀 (각성): 줄 끝에서 한 몸에 여덟 목이 부채꼴로 솟는다
X.kind('oro_hydra', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = V.calmN ? 0 : time * 5, n = p.lean ? 5 : 8, i;
  g.globalAlpha = a * 0.5; g.fillStyle = OR.dark; disc(g, x, y + 4, 20 * e, 6 * e); g.fill();
  g.globalAlpha = a;
  var N = [];
  for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) * 0.3, L = (28 + (i % 2) * 6) * e; N.push([x + cos(an) * L * 0.5 + sin(k + i) * 3, y - 2 + sin(an) * L * 0.5, x + cos(an) * L, y - 2 + sin(an) * L]); }
  [[OR.dark, 2.1], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); N.forEach(function (q) { seg(g, x, y, q[0], q[1], 4.4 + Ly[1], 1); seg(g, q[0], q[1], q[2], q[3], 3.6 + Ly[1] - 0.2, 1); }); g.fill(); });      // 여덟 목 (빛깔마다 path 하나)
  g.fillStyle = OR.dark; g.beginPath(); N.forEach(function (q) { disc(g, q[2], q[3] - 1, 4.4, 3.2, 1); }); g.fill();
  g.fillStyle = OR.eye; N.forEach(function (q) { g.fillRect(q[2] - 2, q[3] - 2.4, 1.4, 1.2); g.fillRect(q[2] + 0.8, q[3] - 2.4, 1.4, 1.2); });
  g.fillStyle = OR.dark; disc(g, x, y, 12 * e, 7 * e); g.fill(); g.fillStyle = OR.belly; disc(g, x, y + 1, 8 * e, 4 * e); g.fill();
  g.globalAlpha = 1;
} });
function oro(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'orochimaru', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.0).castPose(OR.skin).pose('back', T, 3).sfx('curse');
    c.fx('oro_snakes', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16 + 8, lean: c.lite, dur: T + 0.7 });
  }, function (c) {
    c.boom('swoosh').shake(big ? 0.34 : 0.24).stop(big ? 0.07 : 0.05);
    c.hits(function (x, y, k, u) { [-1, 1].forEach(function (s) { c.fx('uf_slit', { x: x + s * 0.12, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: PI / 2 + s * 0.35, len: 16, w: 2.2, core: OR.dark, c: OR.belly, dur: 0.28 }); }); c.burst(x, y - 0.3, [OR.skin, OR.dark, OR.tongue], 4, { spd: 40, up: 40, life: 0.5, size: 2 }); }, 6);      // 두 송곳니 자국
    if (big) { var L = c.tiles.length; c.fx('oro_hydra', { x: c.o[0] + cos(c.ang) * L, y: c.o[1] + sin(c.ang) * L, lean: c.lite, dur: 0.8 }); c.boom('sau_roar'); }
  });
}
oro('w_orochimaru', false); oro('w_orochimaru_x', true);

// 초록 유리와 번개는 jadeglass.js에서 그린다.
wait('w_beida', 0.3); wait('w_beida_x', 0.3);

// 공책 그림은 quillseal.js에 두고 원래의 한 박자만 남긴다.
wait('w_light', 0.36); wait('w_light_x', 0.36);
})();
