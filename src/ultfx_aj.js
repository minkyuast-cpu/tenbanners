// 명품 필살기 (aj): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   프로페서 X · 페기 카터 · 미스틱 · 우라라카 오차코 · 이이다 텐야 · 아스이 츠유 · 무면 라이더 · 페른 · 덴켄 · 아우라. 유명한 얼굴은 그리지 않고 물건 · 그림자 · 동작으로
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
// 매끈한 닫힌 곡선: 점들 사이를 굽은 선으로 잇는다 (네모난 꺾임을 피한다)
function cv(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }
// 세 단계 명암: 어두운 바탕 · 가운데 · 밝은 속을 크기를 줄여 겹친다
function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }
// 앞쪽(적 쪽) 방향: 제 둘레 기술은 c.dx 가 얼굴 방향일 뿐이라, 아군이 모인 쪽을 뒤로 본다
function fw(c) { var n = 0, sx = 0, me = c.u && c.u.side; (c.ids || []).forEach(function (id) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (q && (!u || u.side === me) && id !== (c.u && c.u.id)) { sx += q[0] - c.ux; n++; } }); return n && abs(sx) > 0.2 ? (sx < 0 ? 1 : -1) : (c.dx < -0.01 ? -1 : 1); }
function abs(v) { return v < 0 ? -v : v; }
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

// ───────── 프로페서 X · 머릿속 방송 / 학생들에게 ─────────
//   보통: 쓰는 이 위쪽에 둥근 투구 모양의 큰 수신기(겹겹의 테와 줄)가 떠오르고, 거기서 보랏빛 생각의 물결이 겹겹이 퍼지며 아군마다 머리 위로 가는 빛줄이 이어진다. 각성: 물결이 화면 끝까지 퍼지고 줄 끝마다 작은 별이 뜬다
var PX = { dome: ['#2a2a4a', '#5a5a8a', '#b8b8e8'], wave: '#b88aff', wave2: '#e8d8ff', line: '#d8c8ff' };
X.kind('px_dome', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 둥근 투구 모양의 수신기와 퍼지는 생각의 물결
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.8, cx = x, cy = y - 18, R = 30 * up, i;
  for (i = 0; i < (p.m ? 5 : 3); i++) { var q = (f * 1.6 + i / 4) % 1, r = R + q * (p.m ? 140 : 90); g.globalAlpha = a * (1 - q) * 0.6; g.strokeStyle = i % 2 ? PX.wave : PX.wave2; g.lineWidth = 2.4; g.beginPath(); g.ellipse(cx, cy + 12, r, r * 0.5, 0, PI * 1.05, PI * 1.95); g.stroke(); }
  tone3(g, a, PX.dome, function (k) { g.beginPath(); g.arc(cx, cy + 10, R * k, PI, 0); g.closePath(); });
  g.globalAlpha = a; g.strokeStyle = PX.dome[2]; g.lineWidth = 1; g.beginPath(); for (i = 1; i < 4; i++) { g.moveTo(cx - R * i / 4, cy + 10); g.arc(cx, cy + 10, R * i / 4, PI, 0); } for (i = 0; i < 5; i++) { var t = PI + i * PI / 4; g.moveTo(cx, cy + 10); g.lineTo(cx + cos(t) * R, cy + 10 + sin(t) * R); } g.stroke();
  g.globalAlpha = 1;
} });
X.kind('px_link', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 수신기에서 아군 머리 위로 이어지는 가는 빛줄 (옅게)
  var t = follow(V, p), q = out(u01(f / 0.4)), a = sin(u01(f) * PI) * 0.6, ex = t[0], ey = t[1] - 22;
  g.globalAlpha = a; g.strokeStyle = PX.line; g.lineWidth = 1; g.beginPath(); g.moveTo(p.ox, p.oy); g.quadraticCurveTo((p.ox + ex) / 2, Math.min(p.oy, ey) - 16, p.ox + (ex - p.ox) * q, p.oy + (ey - p.oy) * q); g.stroke();
  if (q >= 1) { if (p.m) frame(g, ex, ey - 4, f * 3, function () { g.fillStyle = PX.wave2; cv(g, [[0, -4], [1.2, -1.2], [4, 0], [1.2, 1.2], [0, 4], [-1.2, 1.2], [-4, 0], [-1.2, -1.2]]); g.fill(); }); else dot(g, ex, ey, 2.2, PX.wave2, a); }
  g.globalAlpha = 1;
} });
function profx(sid, big) {
  ult(sid, big, 'profx', { col: PX.wave, pose: 'rise', snd: 'chant',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var ox = c.ux * 16 + 8, oy = c.uy * 16 + 4 - 20; c.fx('px_dome', { x: c.ux, y: c.uy, m: big ? 1 : 0, dur: 1.9 }); c.sfx('magic').light(c.ux, c.uy - 2, 70, PX.wave, 0.5, 1.4);
      c.at(0.35, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 9).forEach(function (id) { var q = c.pos(id); if (q) c.fx('px_link', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, m: big ? 1 : 0, dur: 1.3 }); }); });
    } });
}
profx('w_profx', false); profx('w_profx_x', true);

// ───────── 페기 카터 · 내 값은 내가 안다 / 춤 약속 ─────────
//   보통: 쓰는 이 위로 붉은 챙 모자가 크게 떠서 기울고, 그 아래에서 금빛 작전 지도가 펼쳐지며 아군마다 금빛 화살표가 위로 솟는다. 각성: 작은 회중 나침반이 열려 바늘이 돌다 멈추고, 금빛이 더 밝다
var PG = { hat: ['#5a0a10', '#c81a24', '#ff6a6a'], band: '#1a1a20', map: ['#8a6a2a', '#e8d090', '#fff6d8'], gold: ['#a87a1a', '#ffd04a', '#fff6c0'], case: ['#5a4a2a', '#c8a050', '#fff0b0'] };
X.kind('pg_hat', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 크게 떠서 기우는 붉은 챙 모자와 그 아래 펼쳐지는 작전 지도
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.85, mp = out(u01((f - 0.15) / 0.3)), tilt = -0.25 + sin(u01(f / 0.6) * PI) * 0.12;
  frame(g, x, y - 12, 0, function () { g.globalAlpha = a * mp; g.fillStyle = PG.map[0]; pg(g, [[-40 * mp, 0], [40 * mp, 0], [44 * mp, 12], [-44 * mp, 12]]); g.fill(); g.fillStyle = PG.map[1]; pg(g, [[-38 * mp, 1], [38 * mp, 1], [41 * mp, 11], [-41 * mp, 11]]); g.fill();
    g.strokeStyle = PG.map[0]; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-28 * mp, 4); g.quadraticCurveTo(-6, 10, 18 * mp, 3); g.moveTo(-10, 2); g.lineTo(-6, 10); g.stroke(); g.fillStyle = PG.hat[1]; pg(g, [[16 * mp, 1], [20 * mp, 4], [16 * mp, 7], [12 * mp, 4]]); g.fill(); });
  frame(g, x - 4, y - 28, tilt, function () { g.scale(1.5 * up, 1.5 * up); tone3(g, a, PG.hat, function (k) { g.beginPath(); g.ellipse(0, 0, 20 * k, 5 * k, 0, 0, TAU); g.moveTo(-10 * k, 0); g.bezierCurveTo(-11 * k, -12 * k, 11 * k, -12 * k, 10 * k, 0); }); g.globalAlpha = a; g.fillStyle = PG.band; g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(0, 0.6, 10, -1); g.lineTo(10.4, -3.4); g.quadraticCurveTo(0, -2, -10.4, -3.4); g.fill(); });
  if (p.m) frame(g, x + 28, y - 18, 0, function () { var o = out(u01((f - 0.2) / 0.25)), nd = V.calmN ? 0.4 : (f < 0.6 ? f * 20 : 12 + sin(f * 8) * 0.1); tone3(g, a, PG.case, function (k) { g.beginPath(); g.arc(0, 0, 8 * k, 0, TAU); }); g.globalAlpha = a; g.fillStyle = PG.case[1]; g.beginPath(); g.ellipse(0, -8 - 6 * o, 8, 8 * (1 - o * 0.7), 0, PI, 0); g.fill(); g.strokeStyle = PG.hat[1]; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(nd) * 6, sin(nd) * 6); g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('pg_up', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군마다 위로 솟는 금빛 화살표 (옅게)
  var t = follow(V, p), q = out(f), a = sin(u01(f) * PI) * 0.75; frame(g, t[0], t[1] - 18 - q * 18, 0, function () { tone3(g, a, PG.gold, function (k) { pg(g, [[0, -7 * k], [5 * k, -1], [2 * k, -1], [2 * k, 5 * k], [-2 * k, 5 * k], [-2 * k, -1], [-5 * k, -1]]); }); }); g.globalAlpha = 1;
} });
function peggy(sid, big) {
  ult(sid, big, 'peggy', { col: PG.gold[1], pose: 'back', snd: 'buff',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      c.fx('pg_hat', { x: c.ux, y: c.uy, m: big ? 1 : 0, dur: 1.9 }); c.sfx('shout').light(c.ux, c.uy - 2, 70, PG.gold[1], 0.5, 1.3);
      c.at(0.4, function () { c.sfx('buff'); (c.ids || []).slice(0, c.lite ? 4 : 9).forEach(function (id, j) { var q = c.pos(id); if (q) c.at(j * 0.05, function () { c.fx('pg_up', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1 }); }); }); });
    } });
}
peggy('w_peggy', false); peggy('w_peggy_x', true);

// ───────── 미스틱 · 너인 척하기 / 누가 진짜게 ─────────
//   보통: 쓰는 이의 몸을 파란 비늘 물결이 위에서 아래로 훑고, 적 둘레에 거울 조각 여섯이 떠올라 비늘이 물결치듯 뒤집히다가, 한 조각에서만 노란 두 눈이 번쩍 뜨이고 큰 발톱 자국 둘이 화면을 가른다
var MS = { scale: ['#0a1a4a', '#1a4ab0', '#6aa0ff'], eye: '#ffd83a', claw: '#cfe0ff' };
X.kind('ms_scale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 아래로 몸을 훑는 파란 비늘 물결
  var q = u01(f / 0.6), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, j;
  for (j = 0; j < 7; j++) for (i = -2; i <= 2; i++) { var yy = y - 30 + j * 5, on = u01((q * 8 - j) / 2); if (on <= 0) continue; frame(g, x + i * 4.5 + (j % 2) * 2.2, yy, 0, function () { g.scale(on, on); tone3(g, a * 0.85, MS.scale, function (k) { g.beginPath(); g.arc(0, 0, 2.6 * k, 0, PI); g.closePath(); }); }); }
  g.globalAlpha = 1;
} });
X.kind('ms_mirror', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적 둘레에 떠오르는 거울 조각 여섯: 비늘이 물결치듯 뒤집히다가, 한 조각에서만 노란 두 눈이 번쩍 뜨인다
  var t = follow(V, p), up = out(u01(f / 0.25)), a = f < 0.8 ? 1 : (1 - f) / 0.2, eye = u01((f * p.dur - p.te) / 0.1), n = 6, i;
  for (i = 0; i < n; i++) { var th = i * TAU / n + f * 0.6, bx = t[0] + cos(th) * 30 * up, by = t[1] - 12 + sin(th) * 14 * up, fl = V.calmN ? 1 : cos(f * 14 + i * 1.3);
    frame(g, bx, by, (hs(i, 3) - 0.5) * 0.4, function () { g.scale(fl, 1); tone3(g, a, MS.scale, function (k) { pg(g, [[-6 * k, -10 * k], [5 * k, -12 * k], [7 * k, 8 * k], [-5 * k, 11 * k]]); });
      g.globalAlpha = a; g.strokeStyle = MS.claw; g.lineWidth = 1; pg(g, [[-6, -10], [5, -12], [7, 8], [-5, 11]]); g.stroke();
      g.globalAlpha = a * 0.6; g.strokeStyle = MS.scale[2]; g.beginPath(); for (var j = 0; j < 3; j++) { g.moveTo(-4, -6 + j * 6); g.arc(-2, -6 + j * 6, 2, PI, 0); g.moveTo(2, -3 + j * 6); g.arc(4, -3 + j * 6, 2, PI, 0); } g.stroke();
      if (i === p.ei && eye > 0) { g.scale(1 / (fl || 1), 1); dot(g, 0, -1, 9 * eye, MS.eye, a * 0.3); g.globalAlpha = a; g.fillStyle = MS.eye; pg(g, [[-5, -2], [-1.4, -3.4 * eye], [-1, -0.6], [-4.4, 0]]); g.fill(); pg(g, [[5, -2], [1.4, -3.4 * eye], [1, -0.6], [4.4, 0]]); g.fill(); } }); }
  g.globalAlpha = 1;
} });
X.kind('ms_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 가르는 큰 세 줄 발톱 자국
  var t = follow(V, p), q = out(f * 5), a = f < 0.4 ? 1 : (1 - f) / 0.6, j, w;
  frame(g, t[0], t[1] - 10, p.an, function () { g.lineCap = 'round'; for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 1 : 0.5); g.strokeStyle = w ? '#ffffff' : MS.scale[2]; g.lineWidth = w ? 2.6 : 8; g.beginPath();
    for (j = -1; j <= 1; j++) { g.moveTo(-60 * q, j * 9 - 20 * q); g.quadraticCurveTo(0, j * 9, 60 * q, j * 9 + 20 * q); } g.stroke(); } g.lineCap = 'butt'; }); g.globalAlpha = 1;
} });
function mystique(sid, big) {
  ult(sid, big, 'mystique', { col: MS.scale[2], pose: 'shake', snd: 'dark',
    combo: { beats: big ? [0.6, 0.8] : [0.5, 0.7], w: [1, 1.2], k: 1 },
    cast: function (c, B) {
      var T = tgt(c), sx = c.ux * 16 + 8, sy = c.uy * 16 + 4; c.fx('ms_scale', { x: c.ux, y: c.uy, dur: 0.5 }); c.sfx('whirl');
      c.ms = [c.fx('ms_mirror', { x: c.cx, y: c.cy, lx: c.cx, ly: c.cy, ei: big ? 4 : 1, te: B[0] - 0.12, dur: B[1] + 0.3 })];
    },
    beat: function (c, i, last, T) {
      if (T.id != null) (c.ms || []).forEach(function (m) { if (m) m.tid = T.id; });
      if (T.id != null) c.fx('ms_claw', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, an: i ? 0.45 : -0.45, dur: 0.55 }); c.sfx('slash').shake(last ? 0.26 : 0.12); c.burst(T.x, T.y - 0.4, [MS.claw, MS.scale[2]], last ? 8 : 4, { spd: 50, up: 20, life: 0.4 }); if (last) c.stop(0.05);
    } });
}
mystique('w_mystique', false); mystique('w_mystique_x', true);

// ───────── 우라라카 오차코 · 유성 호우 / 전부 해제 ─────────
//   보통: 겨눈 자리 위 하늘에 잿빛 바위 다섯이 서로 떨어져 떠 있고(저마다 분홍 빛 고리), 두 손을 맞대면 하나씩 쿵, 쿵 떨어진다. 각성: 바위가 더 크다
var OC = { rock: ['#3a3c42', '#7a7c84', '#b8bac2'], pink: '#ff8ab8', pinkL: '#ffd0e4' };
X.kind('oc_float', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 서로 떨어져 떠 있는 잿빛 바위 다섯 (분홍 빛 고리) → 하나씩 쿵, 쿵 떨어진다
  var el = f * p.dur, rise = out(u01(el / 0.3)), n = 5, i;
  for (i = 0; i < n; i++) { var td = p.tb - (n - 1 - i) * 0.07, dr = u01((el - td + 0.12) / 0.12), a = 1 - u01((el - td - 0.05) / 0.12), th = i * TAU / n + 0.3, R = p.r * 0.95, s = p.m ? 12 : 10, hy = 34 * rise * (1 - dr * dr) + (V.calmN ? 0 : sin(el * 3 + i) * 2), bx = x + cos(th) * R, gy = y + sin(th) * R * 0.45, by = gy - hy;
    if (a <= 0) continue; g.globalAlpha = 0.25 * rise * a; g.fillStyle = '#000000'; g.beginPath(); g.ellipse(bx, gy + 2, s, s * 0.35, 0, 0, TAU); g.fill();
    frame(g, bx, by, el * (V.calmN ? 0 : 0.8) + i, function () { tone3(g, a, OC.rock, function (k) { cv(g, [[-s * k, -s * 0.3 * k], [-s * 0.4 * k, -s * k], [s * 0.7 * k, -s * 0.7 * k], [s * k, s * 0.2 * k], [s * 0.3 * k, s * 0.8 * k], [-s * 0.8 * k, s * 0.5 * k]]); }); });
    if (!dr) { g.globalAlpha = a * 0.85; g.strokeStyle = OC.pink; g.lineWidth = 1.6; g.beginPath(); g.ellipse(bx, by, s * 1.4, s * 0.5, 0, 0, TAU); g.stroke(); } }
  g.globalAlpha = 1;
} });
X.kind('oc_pads', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞대는 두 손의 분홍 손끝 자국 다섯
  var a = f < 0.7 ? 1 : (1 - f) / 0.3, cl = out(u01(f / 0.3)); for (var s = -1; s <= 1; s += 2) for (var i = 0; i < 5; i++) { var bx = x + s * (10 - cl * 5) + s * (i - 2) * 0.6, by = y - 18 - (i - 2) * 4; dot(g, bx, by, 2.4, OC.pink, a); dot(g, bx, by, 1.2, OC.pinkL, a); } g.globalAlpha = 1;
} });
function ochako(sid, big) {
  ult(sid, big, 'ochako', { col: OC.pink, pose: 'rise', snd: 'whirl',
    mark: function (c, e) { c.fx('oc_float', { x: c.cx, y: c.cy, r: big ? 32 : 26, m: big ? 1 : 0, tb: e.dur, lean: c.lite, dur: e.dur + 0.4 }); c.at(Math.max(0, e.dur - 0.4), function () { c.fx('oc_pads', { x: c.ux, y: c.uy, dur: 0.6 }); c.sfx('tap'); }); for (var i = 0; i < 4; i++) c.at(e.dur - (4 - i) * 0.07, function () { c.sfx('slam'); c.shake(0.1); }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('slam').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.05).light(x, y, 60, OC.pinkL, 0.6, 0.4);
      c.fx('crack', { x: x, y: y + 0.3, r: big ? 42 : 32, c: OC.rock[0], dur: 1.3 }); c.burst(x, y - 0.3, OC.rock, big ? 22 : 14, { spd: 80, up: 50, grav: 160, life: 0.6 }); c.fx('shock', { x: x, y: y, r: big ? 54 : 40, c: OC.rock[2], c2: OC.pinkL, w: 3, dur: 0.5 });
    } });
}
ochako('w_ochako', false); ochako('w_ochako_x', true);

// ───────── 이이다 텐야 · 레시프로 버스트 / 레시프로 엑스텐드 ─────────
//   보통: 종아리 엔진 두 개에서 푸른 불꽃이 뿜어지고, 자로 잰 듯 반듯한 한 줄의 빛 길(눈금이 새겨진)이 앞으로 뻗으며 지나간 자리를 찬다. 각성: 엔진 불꽃이 하얗게 길어지고 빛 길이 두 겹이다
var II = { jet: ['#1a4ac8', '#5aa8ff', '#e8f6ff'], rule: '#e8f0ff', tick: '#5a7ab0', pipe: '#9aa0b0' };
X.kind('ii_road', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 자로 잰 듯 반듯한 빛 길과 눈금 · 앞 끝의 푸른 불꽃
  var q = out(u01(f / 0.35)), a = f < 0.7 ? 1 : (1 - f) / 0.3, L = p.len * q, i, k = V.calmN ? 0 : f * 40;
  frame(g, x, y - 4, p.a, function () { if (p.s < 0) g.scale(1, -1);
    for (var w = 0; w < (p.m ? 2 : 1); w++) { var oy = w ? 6 : 0; g.globalAlpha = a * 0.4; g.fillStyle = II.jet[1]; g.fillRect(0, -3 + oy, L, 6); g.globalAlpha = a; g.fillStyle = II.rule; g.fillRect(0, -1 + oy, L, 2);
      g.strokeStyle = II.tick; g.lineWidth = 1; g.beginPath(); for (i = 0; i * 8 < L; i++) { g.moveTo(i * 8, -1 + oy); g.lineTo(i * 8, (i % 2 ? -4 : -6) + oy); } g.stroke(); }
    for (i = 0; i < 2; i++) frame(g, L - 6, (i - 0.5) * 6, PI, function () { tone3(g, a, II.jet, function (kk) { g.beginPath(); g.moveTo(0, -3 * kk); g.quadraticCurveTo((p.m ? 22 : 14) * kk + sin(k + i) * 2, 0, 0, 3 * kk); g.closePath(); }); }); });
  g.globalAlpha = 1;
} });
function iida(sid, big) {
  ult(sid, big, 'iida', { col: II.jet[1], pose: 'back', snd: 'charge',
    combo: { beats: big ? [0.3, 0.42, 0.7] : [0.28, 0.4, 0.62], w: [1, 1, 1.4], k: 1.16, push: [1, 2] },
    cast: function (c, B, L) { c.at(0.15, function () { c.fx('ii_road', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: c.tiles.length * 16, m: big ? 1 : 0, dur: B[L] + 0.5 }); c.sfx('charge').streak(5, c.ang, II.rule, 0.4, 0.3).lunge(); }); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [II.rule, II.jet[1], II.jet[2]], last ? 6 : 3, { spd: 60, up: 20, life: 0.35 }); }, 8); c.sfx(last ? 'kick' : 'hit').shake(last ? (big ? 0.36 : 0.26) : 0.1); if (last) c.stop(0.06).light(c.cx, c.cy, 56, II.jet[1], 0.6, 0.4);
    } });
}
iida('w_iida', false); iida('w_iida_x', true);

// ───────── 아스이 츠유 · 개구리 혀 채찍 / 장마 물결 ─────────
//   보통: 긴 분홍 혀가 줄을 따라 쭉 뻗어 휘어지며 적들을 휩쓸고, 끝이 말리며 되돌아온다. 혀가 지난 자리에 물방울이 튄다. 각성: 그 위로 빗줄기가 쏟아지고 혀가 물결을 끌고 간다
var TS2 = { tongue: ['#8a1a3a', '#ff6a9a', '#ffc8d8'], rain: '#9ad0ff', wave: ['#1a5ab0', '#5aa0e8', '#e0f4ff'] };
X.kind('ts_tongue', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쭉 뻗어 휘었다가 말리며 돌아오는 긴 혀
  var out1 = f < 0.45 ? out(f / 0.45) : 1 - out((f - 0.45) / 0.55), L = p.len * out1, sw = sin(f * PI * 2) * 14, i, P = [];
  for (i = 0; i <= 16; i++) { var u = i / 16, px = u * L, py = sin(u * PI) * sw; P.push([px, py]); }
  frame(g, x + p.s * 4, y - 10, p.a, function () { if (p.s < 0) g.scale(1, -1); g.lineCap = 'round';
    if (p.m) { g.globalAlpha = 0.45; g.strokeStyle = TS2.wave[1]; g.lineWidth = 14; g.beginPath(); P.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1] + 6); }); g.stroke(); }
    for (var w = 0; w < 3; w++) { g.globalAlpha = 1; g.strokeStyle = TS2.tongue[w]; g.lineWidth = [7, 5, 1.6][w]; g.beginPath(); P.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1] - (w === 2 ? 1 : 0)); }); g.stroke(); }
    var e = P[16]; tone3(g, 1, TS2.tongue, function (k) { g.beginPath(); g.ellipse(e[0], e[1], 6 * k, 4.4 * k, 0, 0, TAU); }); g.lineCap = 'butt'; });
  g.globalAlpha = 1;
} });
X.kind('ts_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄 위로 쏟아지는 빗줄기 (옅게)
  var a = sin(u01(f) * PI) * 0.6, n = p.lean ? 14 : 28, i; g.globalAlpha = a; g.strokeStyle = TS2.rain; g.lineWidth = 1; g.beginPath();
  for (i = 0; i < n; i++) { var bx = x + (hs(i, 2) - 0.2) * p.len * p.s, by = y - 70 + ((f * 3 + hs(i, 4)) % 1) * 80; g.moveTo(bx, by); g.lineTo(bx - 3, by + 9); } g.stroke(); g.globalAlpha = 1;
} });
function tsuyu(sid, big) {
  ult(sid, big, 'tsuyu', { col: TS2.tongue[1], pose: 'back', snd: 'water',
    combo: { beats: big ? [0.3, 0.42, 0.6] : [0.25, 0.36, 0.52], w: [1, 1, 1.4], k: big ? 1.18 : 1.21, push: big ? [0, 1, 2] : [1, 2] },
    cast: function (c, B, L) { var s = c.dx < -0.01 ? -1 : 1, len = c.tiles.length * 16 + 8; c.at(0.1, function () { c.fx('ts_tongue', { x: c.ux, y: c.uy, a: c.ang, s: s, len: len, m: big ? 1 : 0, dur: B[L] + 0.35 }); c.sfx('whirl'); }); if (big) c.fx('ts_rain', { x: c.ux, y: c.uy, s: s, len: len, lean: c.lite, dur: B[L] + 0.8 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [TS2.rain, TS2.wave[2], TS2.tongue[2]], last ? 6 : 3, { spd: 50, up: 30, grav: 120, life: 0.4 }); }, 8); c.sfx(last ? 'water' : 'hit').shake(last ? (big ? 0.32 : 0.22) : 0.1); if (last) c.light(c.cx, c.cy, 50, TS2.rain, 0.5, 0.4);
    } });
}
tsuyu('w_tsuyu', false); tsuyu('w_tsuyu_x', true);

// ───────── 무면 라이더 · 저스티스 크래시 / 저스티스 태클 ─────────
//   보통: 바퀴살이 도는 자전거 한 대가 줄을 따라 힘껏 달려가 맨 앞의 적에게 부딪히고, 「쾅」 하는 별 모양 충격과 함께 쓰는 이 둘레에 노란 방패 테가 선다. 각성: 자전거가 앞바퀴를 들고 날아올라 내리꽂힌다
var MM = { frame: '#2a2a34', tire: '#14141a', spoke: '#c8ccd4', seat: '#3a2a20', star: ['#c8901a', '#ffd84a', '#fff6c8'], shield: '#ffd84a' };
function bike(g, rot, a) { g.globalAlpha = a; for (var s = -1; s <= 1; s += 2) { g.strokeStyle = MM.tire; g.lineWidth = 2.6; g.beginPath(); g.arc(s * 11, 0, 7, 0, TAU); g.stroke(); g.strokeStyle = MM.spoke; g.lineWidth = 0.6; g.beginPath(); for (var i = 0; i < 4; i++) { var t = rot + i * PI / 4; g.moveTo(s * 11 + cos(t) * 6, sin(t) * 6); g.lineTo(s * 11 - cos(t) * 6, -sin(t) * 6); } g.stroke(); }
  g.strokeStyle = MM.frame; g.lineWidth = 2; g.beginPath(); g.moveTo(-11, 0); g.lineTo(-2, -9); g.lineTo(8, -9); g.lineTo(11, 0); g.moveTo(-2, -9); g.lineTo(1, 0); g.lineTo(-11, 0); g.moveTo(8, -9); g.lineTo(9, -14); g.lineTo(13, -14); g.moveTo(-2, -9); g.lineTo(-3, -12); g.stroke(); g.fillStyle = MM.seat; cv(g, [[-6, -13], [0, -13], [-1, -11], [-5, -11]]); g.fill(); }
X.kind('mm_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 달려가는 (각성은 앞바퀴를 들고 날아오르는) 자전거
  var q = u01(f / 0.8), e = q * q, a = f < 0.85 ? 1 : (1 - f) / 0.15, d = p.len * e, hop = p.m ? sin(q * PI) * 22 : abs(sin(q * PI * 6)) * 2, tilt = p.m ? -0.4 * sin(q * PI) * (q < 0.7 ? 1 : -1) : 0;
  frame(g, x, y + 4, p.a, function () { if (p.s < 0) g.scale(1, -1); frame(g, d, -hop, tilt, function () { g.scale(1.6, 1.6); bike(g, V.calmN ? 0 : f * 40, a); }); g.globalAlpha = a * 0.5; g.strokeStyle = MM.spoke; g.lineWidth = 1; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(d - 24 - i * 6, -6 + i * 4 - hop); g.lineTo(d - 44 - i * 8, -6 + i * 4 - hop); } g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('mm_bang', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쾅: 큰 별 모양 충격
  var s = out(f * 4) * (1 - u01((f - 0.6) / 0.4) * 0.3), a = f < 0.6 ? 1 : (1 - f) / 0.4;
  frame(g, x, y - 12, f * 0.4, function () { tone3(g, a, MM.star, function (k) { g.beginPath(); for (var i = 0; i < 16; i++) { var t = i * PI / 8, r = (i % 2 ? 9 : 22) * s * k; g.lineTo(cos(t) * r, sin(t) * r); } g.closePath(); }); }); g.globalAlpha = 1;
} });
X.kind('mm_guard', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이 둘레에 서는 노란 방패 테
  var up = out(f * 4), a = (f < 0.6 ? 1 : (1 - f) / 0.4) * 0.7; g.globalAlpha = a; g.strokeStyle = MM.shield; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 8, 14 * up, 18 * up, 0, 0, TAU); g.stroke(); g.globalAlpha = a * 0.2; g.fillStyle = MM.shield; g.fill(); g.globalAlpha = 1;
} });
function mumen(sid, big) {
  ult(sid, big, 'mumen', { col: MM.shield, pose: 'back', snd: 'charge',
    combo: { beats: big ? [0.6, 0.78] : [0.5, 0.66], w: [1, 1.3], k: 1.06, push: big ? [1] : undefined },
    cast: function (c, B, L) { var len = (c.tiles.length - 0.5) * 16; c.fx('mm_ride', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: len, m: big ? 1 : 0, dur: B[0] / 0.8 }); c.sfx('step'); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, MM.star, last ? 6 : 4, { spd: 60, up: 30, life: 0.4 }); }, 8);
      if (!i) { var t = c.tiles[c.tiles.length - 1] || [c.cx, c.cy]; c.fx('mm_bang', { x: t[0], y: t[1], dur: 0.7 }); c.boom('slam').shake(big ? 0.4 : 0.3).stop(0.06); return; }
      c.fx('mm_guard', { x: c.ux, y: c.uy, dur: 1 }); c.sfx('shieldUp').shake(0.14);
    } });
}
mumen('w_mumen', false); mumen('w_mumen_x', true);

// ───────── 페른 · 일반 공격 마법 / 화난 페른 ─────────
//   보통: 적을 향해 큰 보랏빛 마법진 셋이 겹쳐 서고, 거기서 굵은 빛줄기가 쉴 새 없이 쏟아져 적 넷에게 번갈아 꽂힌다. 각성: 빛줄기가 더 많고 굵으며, 쓰는 이 머리 위에 김이 피어오른다
var FN = { bolt: ['#4a1a8a', '#a86aff', '#f0e4ff'], steam: '#e8e8f0' };
X.kind('fn_circle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적을 향해 겹쳐 선 큰 보랏빛 마법진 셋 (옆에서 본 납작한 원)
  var up = out(u01(f / 0.25)), a = f < 0.85 ? 1 : (1 - f) / 0.15, k = V.calmN ? 0 : f * 6, i;
  frame(g, x + p.s * 10, y - 12, p.an, function () { for (i = 0; i < 3; i++) { var R = (14 + i * 5) * up, ox = i * 7; g.globalAlpha = a * (0.9 - i * 0.15); g.strokeStyle = FN.bolt[1]; g.lineWidth = 2; g.beginPath(); g.ellipse(ox, 0, R * 0.3, R, 0, 0, TAU); g.stroke();
    g.strokeStyle = FN.bolt[2]; g.lineWidth = 0.8; g.beginPath(); g.ellipse(ox, 0, R * 0.22, R * 0.72, 0, 0, TAU); g.stroke(); g.fillStyle = FN.bolt[2]; for (var j = 0; j < 6; j++) { var t = k * (i % 2 ? -1 : 1) + j * TAU / 6; g.fillRect(ox + cos(t) * R * 0.26 - 1, sin(t) * R * 0.86 - 1, 2, 2); } } });
  g.globalAlpha = 1;
} });
X.kind('fn_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 마법진에서 맞은 이에게 쏟아지는 굵은 빛줄기
  var t = follow(V, p), q = out(u01(f / 0.3)), a = f < 0.5 ? 1 : (1 - f) / 0.5, sx = p.ox, sy = p.oy, ex = t[0], ey = t[1] - 8, L = Math.sqrt((ex - sx) * (ex - sx) + (ey - sy) * (ey - sy)) * q, an = Math.atan2(ey - sy, ex - sx), w = 6 * p.sz * (1 - f * 0.5);
  frame(g, sx, sy, an, function () { g.globalAlpha = a * 0.35; g.fillStyle = FN.bolt[1]; g.fillRect(0, -w * 1.6, L, w * 3.2); g.globalAlpha = a; g.fillStyle = FN.bolt[1]; g.fillRect(0, -w * 0.8, L, w * 1.6); g.fillStyle = FN.bolt[2]; g.fillRect(0, -w * 0.3, L, w * 0.6); });
  if (q >= 1) dot(g, ex, ey, w * 1.6, FN.bolt[2], a * 0.7); g.globalAlpha = 1;
} });
X.kind('fn_steam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화가 나서 머리 위로 피어오르는 김
  var a = sin(u01(f) * PI) * 0.7, i; for (i = 0; i < 3; i++) { var q = (f * 2 + i / 3) % 1; oval(g, x + (i - 1) * 6 + sin(q * 6) * 2, y - 32 - q * 16, 3 + q * 4, 2 + q * 3, FN.steam, a * (1 - q)); } g.globalAlpha = 1;
} });
function fern(sid, big) {
  var N = big ? 12 : 8;
  ult(sid, big, 'fern', { col: FN.bolt[1], pose: 'back', snd: 'zap',
    combo: { beats: big ? [0.25, 0.45, 0.65, 0.95] : [0.25, 0.45, 0.75], w: big ? [1, 1, 1, 1.4] : [1, 1, 1.3], k: big ? 1.25 : 1.2 },
    cast: function (c, B, L) {
      var s = c.dx < -0.01 ? -1 : 1, an = Math.atan2(c.cy - c.uy, (c.cx - c.ux) || s) - (s < 0 ? PI : 0), ox = c.ux * 16 + 8 + s * 14, oy = c.uy * 16 + 4 - 12; if (big) c.fx('fn_steam', { x: c.ux, y: c.uy, dur: B[L] + 0.6 });
      c.fx('fn_circle', { x: c.ux, y: c.uy, s: s, an: an, dur: B[L] + 0.4 });
      for (var j = 0; j < N; j++) (function (j) { c.at(0.12 + j * (B[L] - 0.15) / N, function () { var T = c.tiles || [], id = c.ids && c.ids.length ? c.ids[j % c.ids.length] : null, q = id != null ? c.pos(id) : T[j % Math.max(1, T.length)]; if (!q) return; c.fx('fn_bolt', { x: c.ux, y: c.uy, ox: ox, oy: oy, tid: id, lx: q[0], ly: q[1], sz: big ? 1.3 : 1.05, dur: 0.3 }); if (j % 2) c.sfx('zap'); }); })(j);
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, FN.bolt, last ? 6 : 3, { spd: 50, up: 20, life: 0.35 }); }, 8); c.shake(last ? (big ? 0.3 : 0.22) : 0.08); if (last) c.light(c.cx, c.cy, 50, FN.bolt[1], 0.5, 0.4);
    } });
}
fern('w_fern', false); fern('w_fern_x', true);

// ───────── 덴켄 · 돌개바람 마법 / 마지막에는 주먹 ─────────
//   보통: 맞은 적의 발밑에서 회오리가 솟아 감아올리고, 잎과 먼지가 그 둘레를 돌다가 회오리가 터지며 내던진다. 각성: 회오리가 걷히는 순간 커다란 주먹 그림자 하나가 내리꽂힌다
var DK = { wind: ['#6a8a9a', '#c8e0e8', '#ffffff'], leaf: '#8ab84a', fist: ['#2a2018', '#5a4a38', '#9a8468'] };
X.kind('dk_twist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이를 감아올리는 회오리 (위가 넓다)
  var t = follow(V, p), up = out(u01(f / 0.25)), a = f < 0.75 ? 1 : (1 - f) / 0.25, k = V.calmN ? 0 : f * 18, H = 60 * up, i;
  for (i = 0; i < 7; i++) { var u = i / 6, r = (5 + u * 22) * p.sz, yy = t[1] + 4 - u * H; g.globalAlpha = a * (0.9 - u * 0.3); g.strokeStyle = DK.wind[i % 3]; g.lineWidth = 2.6 - u; g.beginPath(); g.ellipse(t[0] + sin(k * 0.3 + u * 3) * 3, yy, r, r * 0.3, 0, k + u * 4, k + u * 4 + 4.6); g.stroke(); }
  for (i = 0; i < 6; i++) { var th = k * 1.4 + i * 1.05, u2 = (i / 6 + f) % 1, rr = (6 + u2 * 20) * p.sz; frame(g, t[0] + cos(th) * rr, t[1] + 4 - u2 * H + sin(th) * rr * 0.3, th, function () { g.globalAlpha = a; g.fillStyle = i % 2 ? DK.leaf : DK.wind[0]; petal(g, 5, 2); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('dk_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 내리꽂히는 큰 주먹 그림자 (쥔 손가락 넷 · 엄지)
  var t = follow(V, p), q = out(u01(f / 0.3)), a = f < 0.6 ? 1 : (1 - f) / 0.4;
  frame(g, t[0], t[1] - 14 - (1 - q) * 70, 0, function () { g.scale(1.6, 1.6); tone3(g, a, DK.fist, function (k) { cv(g, [[-10 * k, -14], [10 * k, -14], [12 * k, -2], [10 * k, 8 * k], [-10 * k, 8 * k], [-12 * k, -2]]); });
    g.globalAlpha = a; g.strokeStyle = DK.fist[0]; g.lineWidth = 1; g.beginPath(); for (var i = 1; i < 4; i++) { g.moveTo(-10 + i * 5, 0); g.lineTo(-10 + i * 5, 7); } g.stroke(); g.fillStyle = DK.fist[1]; cv(g, [[-12, -4], [-15, 0], [-12, 4], [-8, 2]]); g.fill(); g.fillStyle = DK.fist[0]; g.fillRect(-7, -30, 14, 16); }); g.globalAlpha = 1;
} });
function denken(sid, big) {
  ult(sid, big, 'denken', { col: DK.wind[1], pose: 'rise', snd: 'wind',
    combo: { beats: big ? [0.35, 0.6, 1.05] : [0.35, 0.6, 0.85], w: big ? [1, 1, 1.6] : [1, 1, 1.4], k: 1.06, push: big ? [0, 1, 2] : [1, 2] },
    cast: function (c, B, L) { var x = c.cx, y = c.cy; c.at(0.1, function () { c.tw = c.fx('dk_twist', { x: x, y: y, lx: x, ly: y, sz: big ? 1.3 : 1.1, dur: (big ? B[1] : B[L]) + 0.35 }); c.sfx('wind'); });
      if (big) c.at(B[L] - 0.3, function () { c.fs = c.fx('dk_fist', { x: x, y: y, lx: x, ly: y, tid: c.tid, dur: 0.7 }); }); },
    beat: function (c, i, last, T) {
      if (T.id != null) { c.tid = T.id; if (c.tw) c.tw.tid = T.id; if (c.fs) c.fs.tid = T.id; }
      c.burst(T.x, T.y - 0.6, [DK.wind[2], DK.wind[1], DK.leaf], last ? 8 : 4, { spd: 60, up: 40, life: 0.45 }); c.sfx(last ? (big ? 'punch' : 'boom') : 'whirl').shake(last ? (big ? 0.44 : 0.3) : 0.1); if (last) c.stop(big ? 0.08 : 0.05).light(T.x, T.y, 50, DK.wind[1], 0.6, 0.4);
    } });
}
denken('w_denken', false); denken('w_denken_x', true);

// ───────── 아우라 · 복종의 천칭 / 천칭의 군대 ─────────
//   보통: 겨눈 자리 위로 커다란 금빛 천칭이 떠올라 접시가 흔들리다 한쪽으로 기울고, 기운 쪽의 땅을 친다. 각성: 천칭이 기울 때 땅에서 빈 갑옷 병사들의 그림자가 줄지어 일어선다
var AU = { gold: ['#7a5a1a', '#d8a83a', '#fff0b0'], chain: '#c8a050', armor: ['#1a1820', '#3a3848', '#7a7890'], glow: '#c88aff' };
X.kind('au_scale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 금빛 천칭: 기둥 · 가로대 · 사슬 · 두 접시 → 흔들리다 기운다
  var up = out(u01(f / 0.25)), tl = u01((f * p.dur - p.tb + 0.2) / 0.2), a = f < 0.82 ? 1 : (1 - f) / 0.18, sw = V.calmN ? 0 : sin(f * 14) * 0.12 * (1 - tl), an = sw + tl * 0.45 * p.s, cy = y - 34;
  frame(g, x, cy - (1 - up) * 20, 0, function () { g.scale(1.3, 1.3); tone3(g, a, AU.gold, function (k) { g.beginPath(); g.rect(-1.6 * k, -2, 3.2 * k, 32); g.moveTo(-8 * k, 32); g.lineTo(8 * k, 32); g.lineTo(0, 28); g.closePath(); g.moveTo(3 * k, -4); g.arc(0, -4, 3 * k, 0, TAU); });
    frame(g, 0, 0, an, function () { tone3(g, a, AU.gold, function (k) { g.beginPath(); g.rect(-22, -1.4 * k, 44, 2.8 * k); });
      for (var s = -1; s <= 1; s += 2) frame(g, s * 21, 0, -an, function () { g.globalAlpha = a; g.strokeStyle = AU.chain; g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(-6, 14); g.moveTo(0, 0); g.lineTo(6, 14); g.stroke(); tone3(g, a, AU.gold, function (k) { g.beginPath(); g.ellipse(0, 14, 8 * k, 2.6 * k, 0, 0, PI); g.closePath(); }); }); }); });
  g.globalAlpha = 1;
} });
X.kind('au_army', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 줄지어 일어서는 빈 갑옷 병사들의 그림자
  var a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.6, n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) { var up = out(u01((f - i * 0.06) / 0.35)), bx = x + (i - (n - 1) / 2) * 20, by = y + 10 + abs(i - (n - 1) / 2) * -3; if (up <= 0) continue;
    g.save(); g.beginPath(); g.rect(bx - 14, by - 46, 28, 46); g.clip(); frame(g, bx, by + (1 - up) * 36, 0, function () { g.scale(1.05, 1.05); tone3(g, a, AU.armor, function (k) { cv(g, [[-6 * k, 0], [-7 * k, -14], [-5 * k, -18], [-4 * k, -26], [4 * k, -26], [5 * k, -18], [7 * k, -14], [6 * k, 0]]); });
      g.globalAlpha = a; g.fillStyle = AU.glow; g.fillRect(-3, -23, 6, 1.4); g.strokeStyle = AU.armor[2]; g.lineWidth = 1.2; g.beginPath(); g.moveTo(7, -14); g.lineTo(8, -32); g.stroke(); }); g.restore(); }
  g.globalAlpha = 1;
} });
function aura(sid, big) {
  ult(sid, big, 'aura', { col: AU.gold[1], pose: 'rise', snd: 'chant',
    combo: { beats: [0.6], w: [1], k: 1 },
    cast: function (c, B) { c.fx('au_scale', { x: c.cx, y: c.cy, s: c.dx < -0.01 ? -1 : 1, tb: B[0], dur: B[0] + (big ? 1.3 : 0.9) }); c.at(B[0] - 0.25, function () { c.sfx('runeTick'); }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('slam').shake(big ? 0.36 : 0.26).stop(0.05).light(x, y, 54, AU.gold[1], 0.6, 0.4); c.fx('shock', { x: x, y: y, r: 34, c: AU.gold[1], c2: AU.gold[2], w: 3, dur: 0.45 }); c.burst(x, y - 0.3, AU.gold, 10, { spd: 50, up: 30, life: 0.5 });
      if (big) c.at(0.1, function () { c.fx('au_army', { x: x, y: y, lean: c.lite, dur: 1.2 }); c.sfx('curse'); });
    } });
}
aura('w_aura', false); aura('w_aura_x', true);
})();
