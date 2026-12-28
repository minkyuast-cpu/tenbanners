// 명품 필살기 (z): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   웬즈데이 · 리커버리 걸 · 맨티스 · 덴데 · 이설화 · 민병구 · 팅커벨. 회복은 사람마다 다른 장면으로, 아군과 회복 숫자를 덮지 않게 옅게 · 0.8초 안에 비킨다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
// 세 단계 명암: 어두운 바탕 · 가운데 · 밝은 속을 크기를 줄여 겹친다
function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 곧은 빛줄기: 옅은 번짐 · 밝은 테 · 흰 심지의 세 겹 (앞이 +x)
function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 맨티스 · 잠들어 / 다 같이 꾹 ─────────
//   보통: 쓰는 이의 머리 위로 커다란 두 더듬이가 솟아 끝이 빛나고, 연둣빛 물결이 화면 전체로 번져 나간다. 적 위에는 큰 잠의 나선이 돌고, 아군 위에는 잎이 살며시 내려앉는다. 각성: 물결이 두 번, 나선이 더 크다
var MT = { ant: ['#1a2a1a', '#3a5a3a', '#6a8a6a'], tip: ['#5aa84a', '#b8ff8a', '#f4ffe0'], wave: '#c8ff9a', sleep: ['#6a5ab0', '#b8a8ff', '#f0ecff'], leaf: ['#3a8a3a', '#8ad86a', '#e0ffc8'] };
X.kind('mt_ant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위로 솟은 커다란 두 더듬이와 빛나는 끝
  var up = out(u01(f / 0.3)), a = f < 0.82 ? 1 : (1 - f) / 0.18, sw = V.calmN ? 0 : sin(f * 10) * 3, s;
  for (s = -1; s <= 1; s += 2) { var ex = x + s * (18 + sw) * up, ey = y - 16 - 30 * up; g.lineCap = 'round';
    for (var w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? MT.ant[2] : MT.ant[0]; g.lineWidth = w ? 1.4 : 3.6; g.beginPath(); g.moveTo(x + s * 2, y - 20); g.bezierCurveTo(x + s * 2, y - 34 * up, x + s * 14 * up, y - 40 * up, ex, ey); g.stroke(); }
    dot(g, ex, ey, 14, MT.tip[1], a * 0.25); tone3(g, a, MT.tip, function (k) { g.beginPath(); g.arc(ex, ey, 5 * k, 0, TAU); }); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('mt_wave', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 화면 전체로 번져 나가는 연둣빛 물결
  var i; g.strokeStyle = MT.wave;
  for (i = 0; i < 4; i++) { var q = u01(f * 1.3 - i * 0.12), r = 220 * out(q); if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * 0.55; g.lineWidth = 3 - i * 0.5; g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mt_zz', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 적 위에 크게 도는 잠의 나선
  var t = follow(V, p), up = out(u01(f / 0.25)), a = f < 0.75 ? 1 : (1 - f) / 0.25, k = V.calmN ? 0 : f * 5, j, w;
  for (w = 0; w < 3; w++) { g.globalAlpha = a * [0.35, 1, 1][w]; g.strokeStyle = MT.sleep[w]; g.lineWidth = [5, 2.6, 1][w]; g.beginPath();
    for (j = 0; j <= 28; j++) { var u = j / 28, th = u * 4 * PI + k, r = (1 + u * 12) * p.sz * up; g.lineTo(t[0] + cos(th) * r, t[1] - 30 - u * 6 + sin(th) * r * 0.55); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mt_leaf', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 살며시 내려앉는 잎 (옅게)
  var t = follow(V, p), q = out(f), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.8, sw = V.calmN ? 0 : sin(f * 9 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 40 + q * 22, sw * 0.1 + 0.6, function () { g.scale(1.3, 1.3); tone3(g, a, MT.leaf, function (k) { petal(g, 10 * k, 4 * k); }); }); g.globalAlpha = 1;
} });
function mantis(sid, big) {
  ult(sid, big, 'mantis', { col: MT.wave, pose: 'rise', snd: 'holy',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var me = c.u && c.u.side; c.fx('mt_ant', { x: c.ux, y: c.uy, dur: 1.9 }); c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, dur: 1.6 }); if (big) c.at(0.45, function () { c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, dur: 1.4 }); }); c.sfx('heal').wash(MT.wave, 0.06, 1.4);
      (c.ids || []).slice(0, 10).forEach(function (id, j) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (!q) return;
        if (u && u.side !== me) c.at(0.2, function () { c.fx('mt_zz', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sz: big ? 1.6 : 1.25, dur: 1.6 }); }); else c.at(0.5, function () { c.fx('mt_leaf', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 1 }); }); });
    } });
}
mantis('w_mantis', false); mantis('w_mantis_x', true);

// 마법 피해를 맞추기 전에 박자와 등록을 마친다. 꽃시계는 pollenclock.js에서 그린다.
function tinker(sid, big) {
  U.combo(sid, { beats: [0.35, 0.6, 0.85], w: [1, 1, 1.3], k: big ? 1.22 : 1.26 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tinker', own: 1,
    motion: big ? '꽃시계로 아홉 번 꽃가루를 쏘고 자리를 옮기기' : '종꽃을 세 번 흔들어 금빛 꽃가루 뿌리기',
    cast: function (c) { DS.pollenCast(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
tinker('w_tinker', false); tinker('w_tinker_x', true);
})();
