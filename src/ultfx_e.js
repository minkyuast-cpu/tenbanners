// 명품 필살기 (e): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   고죠 · 세종 · 메구미 · 프리렌 · 야마모토 · 죠고 · 해리 · 로 · 우노하나 · 김독자. 사람마다 한 장면을 따로 그린다.
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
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

// ───────── 프리렌 · 졸트라크 ─────────
//   등 뒤의 마법진에서 빛살이 차례로 꽂혀 밀고, 굵은 한 줄기로 끝낸다. 각성: 하늘에서 금빛 기둥
var FR = { rim: '#b98cff', glow: '#6a3fd0', pale: '#efe6ff', gold: '#ffe08a' };
X.kind('frieren_seal', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.08, 0.15), i, k, q, r = V.calmN ? 0 : time * 4;
  for (i = 0; i < p.n; i++) {
    q = out(f * p.dur / (0.08 + i * 0.05)); if (q <= 0) continue; k = i - (p.n - 1) / 2;
    frame(g, x - p.s * (8 + abs(k) * 3), y - 16 - k * 9 - abs(k) * 2, 0, function () { ring(g, 7 * q, i % 2 ? FR.pale : FR.rim, a, r + i, 6, 1); dot(g, 0, 0, 5 * q, FR.glow, a * 0.25); });
  }
  g.globalAlpha = 1;
} });
X.kind('frieren_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - 4 - y, D = Math.sqrt(dx * dx + dy * dy), go = out(f * 4);
  frame(g, x, y, Math.atan2(dy, dx), function () { beam(g, D * go * 0.35, D * go * 0.65 + 4, p.w, FR.rim, FR.glow, f < 0.5 ? 1 : (1 - f) * 2); if (f < 0.25) dot(g, D * go, 0, p.w * 1.8, W, 1); });
  g.globalAlpha = 1;
} });
X.kind('frieren_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var go = out(f * 5), w = max(0.5, p.w * (f < 0.6 ? 1 : 1 - (f - 0.6) / 0.4) * (V.calmN ? 1 : 1 + sin(time * 50) * 0.04)), a = f < 0.75 ? 1 : (1 - f) / 0.25, q, t;
  frame(g, x, y - 4, p.a, function () { beam(g, 4, p.len * go, w, FR.rim, FR.glow, a); g.translate(12, 0); ring(g, 5 + w * 0.7, FR.pale, a, time * 6, 8, 2); });
  if (p.sky && (q = u01((f - 0.25) / 0.25)) > 0) { t = follow(V, p); frame(g, t[0], t[1], -PI / 2, function () { beam(g, -6, 150 * out(q), w * 0.8, FR.gold, FR.rim, a); }); frame(g, t[0], t[1] - 120, 0, function () { ring(g, 22, FR.gold, a, time * 3, 10, 0.35); }); }
  g.globalAlpha = 1;
} });
function frieren(sid, big) {
  var n = big ? 6 : 4;
  ult(sid, big, 'frieren', { col: FR.rim, pose: 'rise',
    combo: { beats: big ? [0.5, 0.58, 0.66, 0.74, 0.82, 0.9, 1.35] : [0.38, 0.48, 0.58, 0.68, 1.0], w: big ? [1, 1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2.4], k: big ? 1.43 : 1.35, push: big ? [1, 3, 6] : [2, 4],
      desc: big ? '4칸 안의 적 하나에게 숨긴 마력을 다 풀어 빛살 여섯 줄기를 꽂고, 굵은 빛줄기와 하늘의 빛기둥으로 끝낸다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.'
        : '4칸 안의 적 하나에게 가는 빛살 네 줄기를 꽂고 굵은 빛줄기로 끝낸다. 모두 더해 마법 380%. 두 칸 밀어낸다. 옛날에는 무서운 마법이었는데 이제는 누구나 쓴다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c, B, L) {
      c.fx('frieren_seal', { x: c.ux, y: c.uy, s: c.s, n: n, dur: B[L - 1] + 0.15 });
      if (big) { c.ring(c.ux, c.uy, 26, FR.pale, { inv: 1, dur: B[0] }); c.fx('column', { x: c.ux, y: c.uy, w: 10, h: 70, c: FR.rim, a: 0.35, dur: B[0] + 0.2 }); }
    },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, k = i % n - (n - 1) / 2;
      if (!last) { c.fx('frieren_bolt', { x: c.ux - c.s * (0.5 + abs(k) * 0.18), y: c.uy - 1 - k * 0.56, tid: T.id, lx: x, ly: y, w: big ? 1.6 : 1.3, dur: 0.22 }); c.sfx('zap').light(x, y, 22, FR.rim, 0.5, 0.12); sp(c, x, y, [FR.pale, FR.rim, W], 4, 80); return; }
      if (!c.calm) c.pose('back', 0.22, 5);
      c.fx('frieren_beam', { x: c.ux, y: c.uy, a: Math.atan2(y - c.uy, x - c.ux), len: (dist(c.ux, c.uy, x, y) + (big ? 5 : 3)) * 16, w: big ? 7 : 5, sky: big, tid: T.id, lx: x, ly: y, dur: big ? 0.8 : 0.55 });
      c.boom('charge').shake(big ? 0.4 : 0.24).stop(big ? 0.08 : 0.05).light(x, y, 44, FR.pale, 0.8, 0.35).fx('stain', { x: x, y: y + 0.2, r: big ? 22 : 15, c: FR.glow, dur: 1.6 });
      if (big) { c.flash(FR.pale, 0.08).wash(FR.glow, 0.08, 0.8); c.at(0.22, function () { c.boom('meteorHit').fx('crack', { x: x, y: y + 0.3, r: 22, n: 7, c: FR.gold, dur: 2 }); }); }
      sp(c, x, y, [FR.pale, FR.rim, FR.gold], big ? 14 : 8, 140);
    } });
}
frieren('w_frieren', false); frieren('w_frieren_x', true);

// ───────── 해리 포터 · 엑스펠리아르무스 / 익스펙토 패트로눔 ─────────
//   보통: 고동치며 미는 붉은 빛줄기. 각성: 들이받는 은빛 사슴
var HP = { red: '#ff5a4a', deep: '#a8162a', pale: '#ffe0d8', sil: '#dff2ff', blue: '#8fc8ff', mist: '#5a86c8' };
X.kind('harry_jet', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] + 2 - y, D = Math.sqrt(dx * dx + dy * dy), L = D * out(f * p.dur / 0.1), a = f > 0.9 ? (1 - f) / 0.1 : 1, k = V.calmN ? 0 : time * 30, w = 2.2 + sin(k) * (V.calmN ? 0 : 0.5), i, q;
  frame(g, x, y - 6, Math.atan2(dy, dx), function () {
    beam(g, 4, L - 4, w * 1.15, HP.red, HP.deep, a);
    for (i = 0; i < 3; i++) { q = (f * p.dur * 3 + i / 3) % 1; dot(g, 4 + (L - 4) * q, 0, w * 1.6, HP.pale, a * (1 - q)); }
    dot(g, L, 0, 4 + sin(k * 1.3) * (V.calmN ? 0 : 1.2), W, a); dot(g, 3, 0, 2.4, HP.red, a);
    q = u01((f * p.dur - p.bt) / 0.3); if (q > 0) { dot(g, D, 0, 6 + 20 * out(q), HP.red, 1 - q); dot(g, D, 0, 3 + 12 * out(q), W, 1 - q); }
  });
  g.globalAlpha = 1;
} });
function stag(g, s, ph, a, col) {      // 달리는 사슴의 실루엣 (앞이 +x)
  var l = sin(ph) * 3, i;
  g.globalAlpha = a; g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 0, 9 * s, 4.6 * s, -0.08, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(5 * s, -2 * s); g.lineTo(10 * s, -9 * s); g.lineTo(13 * s, -8 * s); g.lineTo(8 * s, s); g.fill();
  g.beginPath(); g.ellipse(13 * s, -10 * s, 3.6 * s, 2.1 * s, 0.4, 0, TAU); g.fill();
  g.lineWidth = 1.6 * s; g.beginPath(); [[-6, l], [-3, -l], [4, -l], [7, l]].forEach(function (q) { g.moveTo(q[0] * s, 3 * s); g.lineTo((q[0] + q[1]) * s, 10 * s); }); g.stroke();
  g.lineWidth = 1.1 * s; g.beginPath(); for (i = -1; i <= 1; i += 2) { g.moveTo(12 * s, -12 * s); g.lineTo((10 + i * 2) * s, -19 * s); g.moveTo((11 + i) * s, -15 * s); g.lineTo((7 + i * 3) * s, -16 * s); } g.stroke();
}
X.kind('harry_stag', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), el = f * p.dur, run = out(u01((el - p.t0) / 0.16)), a = env(f, 0.12, 0.18), ph = V.calmN ? 0 : el * 26, cx = x + (t[0] - x) * run - p.s * 6, cy = y + (t[1] - y) * run - 6 - abs(sin(ph * 0.5)) * 3;
  a *= u01(el / p.t0);
  frame(g, cx, cy, 0, function () { g.scale(p.s, 1); if (el > p.t2) g.rotate(-0.5 * u01((el - p.t2) / 0.15)); stag(g, 1.35, ph, a * 0.25, HP.mist); stag(g, 1.12, ph, a * 0.8, HP.blue); stag(g, 1, ph, a, HP.sil); });
  g.globalAlpha = 1;
} });
function harry(sid, big) {
  var col = big ? HP.sil : HP.red;
  ult(sid, big, 'harry', { col: big ? HP.blue : HP.red, snd: big ? 'chant' : 'swoosh',
    combo: { beats: big ? [0.62, 0.74, 0.86, 0.98, 1.1, 1.5] : [0.3, 0.46, 0.62, 0.95], w: big ? [1, 1, 1, 1, 1, 3] : [1, 1, 1, 2.2], k: big ? 1.43 : 1.37, push: big ? [1, 3, 5] : [1, 3],
      desc: big ? '4칸 안의 적 하나를 은빛 사슴이 다섯 번 들이받고 빛을 터뜨린다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.'
        : '4칸 안의 적 하나를 붉은 빛줄기로 세 번 밀고 터뜨린다. 모두 더해 마법 380%. 두 칸 밀어낸다. 아는 주문이 이것뿐이라는 말도 있다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' },
    cast: function (c, B, L) {
      var T = tgt(c);
      if (big) { c.pc = c.fx('harry_stag', { x: c.ux, y: c.uy, s: c.s, tid: T.id, lx: T.x, ly: T.y, t0: B[0] - 0.12, t2: B[L] - 0.18, dur: B[L] + 0.45 }); c.fx('stain', { x: c.ux, y: c.uy + 0.2, r: 26, c: HP.mist, dur: B[L] + 0.6 }); c.ring(c.ux, c.uy - 0.4, 30, HP.sil, { inv: 1, dur: B[0] - 0.1 }).burst(c.ux, c.uy - 0.4, [HP.sil, HP.blue], 10, { spd: 20, up: 20, grav: -10, life: 0.6 }); }
      else c.pc = c.fx('harry_jet', { x: c.ux + c.s * 0.4, y: c.uy, tid: T.id, lx: T.x, ly: T.y, bt: B[L] - B[0] + 0.04, dur: B[L] - B[0] + 0.4, d: B[0] - 0.04 });
    },
    beat: function (c, i, last, T) {      // 밀려난 적을 따라간다
      var x = T.x, y = T.y; if (c.pc && T.id != null) c.pc.tid = T.id;
      if (!last) { c.sfx(big ? 'kick' : 'zap').light(x, y, 24, col, 0.5, 0.14).shake(big ? 0.14 : 0.08); sp(c, x, y, big ? [HP.sil, HP.blue, W] : [HP.pale, HP.red, W], 5); return; }
      c.boom(big ? 'holy' : 'charge').shake(big ? 0.42 : 0.24).stop(big ? 0.08 : 0.05).light(x, y, 46, big ? HP.sil : HP.pale, 0.85, 0.4).fx('shock', { x: x, y: y, r: big ? 40 : 26, c: col, c2: big ? HP.blue : HP.deep, w: 2, dur: 0.5 });
      if (big) { c.flash(HP.sil, 0.08).wash(HP.mist, 0.1, 0.9).fx('column', { x: x, y: y, w: 14, h: 80, c: HP.sil, a: 0.5, dur: 0.7 }); c.burst(x, y - 0.6, [HP.sil, HP.blue, W], 16, { spd: 30, up: 50, grav: -10, life: 0.9 }); }
      else sp(c, x, y, [HP.pale, HP.red, HP.deep], 10, 140);
    } });
}
harry('w_harry', false); harry('w_harry_x', true);

// ───────── 야마모토 겐류사이 · 유인약화 / 잔화의 태도 ─────────
//   보통: 퍼지는 불의 고리와 불기둥의 성. 각성: 불이 칼로 빨려 들고 흰 칼날이 돌며 땅이 마른다
var YM = { core: '#7a1608', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', ash: '#d8d0c4', white: '#fff6e0', dark: '#2a2420' };
X.kind('yama_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 퍼지는 불의 고리 (wall 이면 솟는 불기둥)
  var up = out(f * 3), a = env(f, 0.03, 0.38), k = V.calmN ? 0 : time * 14, r = p.wall ? p.r : 10 + p.r * out(f * 1.4);
  ringOf(x, y + 4, r, p.n, function (px, py, i) {
    var sw = sin(k + i * 1.7) * (p.wall ? 3 : 2), h = p.wall ? p.h * up * (0.85 + hs(i, 9) * 0.3) : (12 + hs(i, p.sd) * 10) * (1 - f * 0.6), m = p.wall ? 1.8 : 1;
    frame(g, px, py, 0, function () { tongue(g, h * 1.2, 5 * m, YM.core, a * 0.5, sw); tongue(g, h, 3.8 * m, YM.red, a, sw); tongue(g, h * 0.65, 2.4 * m, p.wall ? YM.org : YM.yel, a, sw * 0.6); if (p.wall) tongue(g, h * 0.4, 2.6, YM.white, a, 0); });
  });
  g.globalAlpha = 1;
} });
X.kind('yama_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불이 칼로 빨려 든다
  var a = env(f, 0.05, 0.15), i, q, an, r, h = 30 * out(f * 3);
  for (i = 0; i < (p.lean ? 10 : 22); i++) { q = (f * 2.4 + i / 22) % 1; an = hs(i, 7) * TAU; r = (1 - q) * 46; dot(g, x + cos(an) * r, y - 16 + sin(an) * r * 0.6, 1 + q * 1.6, i % 3 ? YM.org : YM.yel, a * q); }
  frame(g, x + p.s * 3, y - 6, p.s * -0.15, function () { g.globalAlpha = a * 0.4; g.fillStyle = YM.org; g.fillRect(-3, -h - 4, 6, h + 4); g.globalAlpha = a; g.fillStyle = f > 0.7 ? YM.white : YM.yel; g.beginPath(); g.moveTo(-1.6, 0); g.lineTo(-1.2, -h); g.lineTo(0.8, -h - 4); g.lineTo(1.6, 0); g.fill(); g.fillStyle = YM.dark; g.fillRect(-4, 0, 8, 2); g.fillRect(-1, 2, 2, 6); });
  g.globalAlpha = 1;
} });
X.kind('yama_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 도는 흰 칼날
  var sw = out(f * 2.4) * TAU, a = f < 0.55 ? 1 : (1 - f) / 0.45, j;
  for (j = 0; j < 3; j++) { g.globalAlpha = a * [0.25, 0.8, 1][j]; g.strokeStyle = [YM.org, YM.yel, YM.white][j]; g.lineWidth = [9, 4.5, 1.8][j]; g.beginPath(); g.ellipse(x, y + 2, p.r, p.r * 0.42, 0, p.a0, p.a0 + sw * p.dir, p.dir < 0); g.stroke(); }
  g.globalAlpha = 1;
} });
function yama(sid, big) {
  ult(sid, big, 'yamamoto', { col: big ? YM.yel : YM.red, pose: 'sink', snd: big ? 'chant' : 'fireRoar',
    combo: { beats: big ? [0.72, 0.84, 0.96, 1.5] : [0.42, 0.6, 0.78, 1.15], w: big ? [1, 1, 1, 2.6] : [1, 1, 1, 2], k: big ? 1.4 : 1.53, push: [1, 3],
      desc: big ? '칼 안에 불을 모두 가둔다. 하얀 칼날이 세 번 둘레를 돌고, 마른 땅이 갈라진다. 둘레 3칸 적에게 모두 더해 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 둘레의 물이 말라 버린다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.'
        : '지팡이 속의 칼을 뽑자 불의 고리가 세 번 퍼지고, 불기둥이 둘레를 두른다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c, B, L) {
      c.fx('yama_blade', { x: c.ux, y: c.uy, s: c.s, lean: big ? c.lite : 1, dur: big ? B[L] + 0.1 : B[0] + 0.05 });
      if (big) c.wash(YM.ash, 0.08, B[L]).ring(c.ux, c.uy, 40, YM.org, { inv: 1, dur: B[0] }); else c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 44, c: '#3a1408', dur: B[L] + 2 });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy;
      if (!last) { if (big) c.fx('yama_arc', { x: x, y: y, r: 30 + i * 6, a0: i * 2.1, dir: i % 2 ? -1 : 1, dur: 0.32 }); else c.fx('yama_ring', { x: x, y: y, r: 24 + i * 8, n: c.lite ? 10 : 16, sd: i, dur: 0.6 }); c.sfx(big ? 'slash' : 'fireRoar'); c.shake(0.12).light(x, y, 40, big ? YM.yel : YM.org, 0.55, 0.2); return; }
      c.boom(big ? 'quakeHit' : 'fireRoar').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.05).light(x, y, 50, big ? YM.white : YM.org, 0.85, 0.45);
      if (big) { c.flash(YM.white, 0.1).fx('yama_arc', { x: x, y: y, r: 54, a0: c.s > 0 ? 0 : PI, dir: c.s, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: 46, n: 9, c: YM.yel, dur: 2.6 }); c.fx('stain', { x: x, y: y + 0.3, r: 48, c: '#5a5048', dur: 2.6 }); c.fx('shock', { x: x, y: y, r: 56, c: YM.white, c2: YM.ash, w: 3, dur: 0.6 }); c.burst(x, y, [YM.ash, '#a89a8a', YM.white], 22, { spd: 46, up: 60, grav: 30, life: 1.1 }); }
      else { c.fx('yama_ring', { x: x, y: y, wall: 1, r: 40, n: c.lite ? 6 : 9, h: 44, dur: 0.95 }); c.wash(YM.red, 0.08, 0.8).burst(x, y, [YM.yel, YM.org, YM.red], 16, { spd: 40, up: 50, grav: -20, life: 0.8 }); }
    } });
}
yama('w_yamamoto', false); yama('w_yamamoto_x', true);

// ───────── 죠고 · 개관철위산 / 극노의 별똥 ─────────
//   보통: 발밑의 용암 기둥과 왕관처럼 터지는 둘레. 각성: 비스듬히 내려와 꽂히는 큰 별똥
var JG = { rock: '#2a1c18', rim: '#ff6a1a', hot: '#ffc23a', lava: '#d8300c', smoke: '#5a4a44', white: '#fff4d0' };
X.kind('jogo_geyser', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.h * out(f * 3) * (f < 0.5 ? 1 : 1 - (f - 0.5) * 1.6), a = env(f, 0.02, 0.3), w = p.w, k = V.calmN ? 0 : sin(time * 20) * 1.5;
  oval(g, x, y + 6, w * 2.2, w * 0.8, JG.lava, a * 0.5);
  frame(g, x, y + 6, 0, function () { tongue(g, h * 1.1, w * 1.6, JG.rock, a * 0.6, k); tongue(g, h, w, JG.lava, a, k); tongue(g, h * 0.8, w * 0.5, JG.hot, a, k); });
  g.globalAlpha = 1;
} });
X.kind('jogo_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f * 3.4), a = env(f, 0.02, 0.4), r = p.r * (0.6 + 0.4 * up);
  ringOf(x, y + 4, r, p.lean ? 8 : 14, function (px, py, i) { frame(g, px, py, (px - x) / r * 0.5, function () { var h = p.h * up * (0.7 + hs(i, 3) * 0.5); tongue(g, h * 1.1, 7, JG.rock, a * 0.7, 0); tongue(g, h, 5, JG.lava, a, 0); tongue(g, h * 0.55, 2.6, JG.hot, a, 0); }); });
  g.globalAlpha = 1;
} });
X.kind('jogo_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 내려오는 큰 별똥
  var q = Math.pow(u01(f * p.dur / p.fall), 1.6), R = p.r * (0.6 + 0.4 * q), cx = x - 70 * p.s * (1 - q), cy = y - 96 * (1 - q) - 4, a = env(f, 0.1, 0.02), i;
  if (q >= 1) return;
  frame(g, cx, cy, Math.atan2(96, 70 * p.s), function () {
    g.rotate(-PI / 2); tongue(g, R * 5, R * 1.2, JG.rim, a * 0.4, 0); tongue(g, R * 3.5, R * 0.8, JG.hot, a * 0.8, V.calmN ? 0 : sin(time * 30) * 2);
  });
  dot(g, cx, cy, R * 1.12, JG.rim, a); dot(g, cx + R * 0.1, cy + R * 0.08, R, JG.rock, a);
  for (i = 0; i < 4; i++) dot(g, cx + R * (hs(i, 6) - 0.5), cy + R * (hs(i, 8) - 0.5), 1.6, JG.lava, a);
  g.globalAlpha = 1;
} });
X.kind('jogo_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불덩이가 부풀었다가 검게 꺼진다
  var R = p.r * out(f * 3), a = f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7, hole = u01((f - 0.15) / 0.5);
  [[1.15, JG.rock, 0.5], [1, JG.rim, 1], [0.7, JG.hot, 1], [0.4, JG.white, 1]].forEach(function (L) { g.globalAlpha = a * L[2]; g.fillStyle = L[1]; g.beginPath(); g.ellipse(x, y + 2, R * L[0], R * L[0] * 0.62, 0, PI, 0); g.ellipse(x, y + 2, R * L[0], R * L[0] * 0.28, 0, 0, PI); g.fill(); });
  if (hole > 0) oval(g, x, y + 2, R * 0.9 * hole, R * 0.26 * hole, JG.rock, a * hole);
  g.globalAlpha = 1;
} });
function jogo(sid, big) {
  ult(sid, big, 'jogo', { col: JG.rim, pose: 'shake', snd: 'fireRoar',
    combo: { beats: big ? [0.75, 0.88, 1.01, 1.6] : [0.42, 0.58, 0.74, 1.1], w: big ? [1, 1, 1, 2.6] : [1, 1, 1, 2], k: big ? 1.34 : 1.42, push: [1, 3],
      desc: big ? '큰 별똥의 부스러기가 세 번 떨어지고 별똥이 내리꽂힌다. 둘레 3칸 적에게 모두 더해 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.'
        : '발밑에서 용암이 세 번 솟고 둘레가 터진다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' },
    cast: function (c, B, L) {
      c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: big ? 44 : 34, n: 8, c: JG.rim, dur: B[L] + 2 });
      if (big) { c.fx('jogo_meteor', { x: c.ux + c.s * 1.5, y: c.uy, s: c.s, r: 22, fall: B[L], dur: B[L] + 0.02 }); c.fx('shadow', { x: c.ux + c.s * 1.5, y: c.uy, r: 34, dur: B[L] }); c.wash(JG.lava, 0.08, B[L]); }
    },
    beat: function (c, i, last) {
      var x = c.ux + (big ? c.s * 1.5 : 0), y = c.uy;
      if (!last) {
        c.hits(function (tx, ty, j) { if (big) c.fx('drop', { x: tx, y: ty, h: 70, sx: -30 * c.s, head: 'meteor', s: 1, c: JG.rim, dur: 0.18 }); else c.fx('jogo_geyser', { x: tx, y: ty, h: 28 + (j % 3) * 6, w: 4, dur: 0.5 }); c.burst(tx, ty - 0.3, [JG.hot, JG.rim, JG.rock], 3, { spd: 30, up: 40, life: 0.4 }); }, c.lite ? 3 : 6);
        c.sfx(big ? 'emberPop' : 'fireRoar').shake(0.14).light(c.ux, c.uy, 36, JG.rim, 0.5, 0.2); return;
      }
      c.boom(big ? 'meteorHit' : 'quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.05).light(x, y, 56, big ? JG.white : JG.hot, 0.9, 0.5).fx('stain', { x: x, y: y + 0.3, r: big ? 52 : 40, c: '#2a120a', dur: 2.6 });
      c.fx(big ? 'jogo_dome' : 'jogo_crown', { x: x, y: y, r: big ? 50 : 38, h: 30, lean: c.lite, dur: 0.75 });
      c.burst(x, y, [JG.rock, JG.smoke, JG.rim], big ? 22 : 14, { spd: 50, up: 70, grav: 140, life: 0.9, size: 2 });
      if (big) { c.flash(JG.white, 0.1).fx('shock', { x: x, y: y, r: 64, c: JG.hot, c2: JG.rim, w: 3, dur: 0.6 }); }
    } });
}
jogo('w_jogo', false); jogo('w_jogo_x', true);

// ───────── 고죠 사토루 · 허식 자 / 무량공처 ─────────
//   보통: 파랑과 빨강이 맞닿은 보랏빛이 지운다. 각성: 별이 뜬 검은 영역
var GJ = { blue: '#4aa0ff', red: '#ff3a4a', pur: '#b04aff', deep: '#3a0a6a', pale: '#f0e0ff', sky: '#bfe8ff', void: '#05030c' };
function orb(g, x, y, r, col, a) { dot(g, x, y, r * 1.9, col, a * 0.3); dot(g, x, y, r, col, a); dot(g, x, y, r * 0.45, W, a); }
X.kind('gojo_purple', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 구슬이 맞닿아 날아간다 (예고 동안)
  var el = f * p.dur, sep = u01(1 - (el - 0.15) / 0.3), m = u01((el - 0.3) / 0.15), go = u01((el - p.t0) / (p.t1 - p.t0)), e = go * go * (3 - 2 * go), tx = p.lx * 16 + 8, ty = p.ly * 16 + 4, s = p.s, ox = x + s * 6, oy = y - 12, R = 3 + 5 * m, j;
  if (el > p.t1) return;
  if (m < 1) { orb(g, ox - s * 10 * sep, oy - 6 * sep, 3.6, GJ.blue, u01(el / 0.15)); orb(g, ox + s * 10 * sep, oy + 6 * sep, 3.6, GJ.red, u01(el / 0.15)); }
  if (m > 0) {
    if (go > 0) for (j = 3; j > 0; j--) orb(g, ox + (tx - ox) * max(0, e - j * 0.08), oy + (ty - oy) * max(0, e - j * 0.08), R * (1 - j * 0.2), GJ.deep, m * 0.35);
    orb(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * (1 + go * 0.6), GJ.pur, m); dot(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * 2.2, GJ.pale, m * 0.15);
  }
  g.globalAlpha = 1;
} });
X.kind('gojo_erase', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지우는 구: 보라 테 안이 검게 비고, 줄며 사라진다
  var R = p.r * (0.45 + 0.55 * out(f * 4)) * (f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45), a = f < 0.7 ? 1 : (1 - f) / 0.3;
  dot(g, x, y - 6, R * 1.5, GJ.pur, a * 0.3); dot(g, x, y - 6, R * 1.08, GJ.pale, a); dot(g, x, y - 6, R, GJ.pur, a); dot(g, x, y - 6, R * 0.78, GJ.void, a); g.globalAlpha = 1;
} });
X.kind('gojo_void', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 사람들 아래에 깔리는 영역: 검은 바닥에 별, 보랏빛 테
  var R = p.r * out(f * p.dur / 0.35), a = f < 0.82 ? 1 : (1 - f) / 0.18, i, sx, sy, k = V.calmN ? 0 : time;
  oval(g, x, y + 4, R, R * 0.5, GJ.void, a * 0.78); g.globalAlpha = a * 0.7; g.strokeStyle = GJ.pur; g.lineWidth = 2; g.stroke(); g.strokeStyle = GJ.sky; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y + 4, R * 0.94, R * 0.47, 0, 0, TAU); g.stroke();
  for (i = 0; i < (p.lean ? 16 : 34); i++) { sx = hs(i, 3) * TAU; sy = hs(i, 7) * 0.85 * R; g.globalAlpha = a * (0.4 + 0.6 * abs(sin(k * 3 + i))); g.fillStyle = i % 4 ? W : GJ.sky; g.fillRect(x + cos(sx) * sy, y + 4 + sin(sx) * sy * 0.5, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
  g.globalAlpha = 1;
} });
X.kind('gojo_flood', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 끝없는 빛줄기가 한 점으로 쏟아진다
  var t = follow(V, p), i, q, an, r, a = env(f, 0.1, 0.25);
  for (i = 0; i < (p.lean ? 8 : 18); i++) { q = (f * 2.2 + hs(i, 5)) % 1; an = hs(i, 9) * TAU; r = (1 - q) * 70 + 4; g.globalAlpha = a * q; g.strokeStyle = i % 3 ? GJ.sky : GJ.pale; g.lineWidth = 1 + q; g.beginPath(); g.moveTo(t[0] + cos(an) * r, t[1] - 6 + sin(an) * r * 0.6); g.lineTo(t[0] + cos(an) * (r - 14), t[1] - 6 + sin(an) * (r - 14) * 0.6); g.stroke(); }
  dot(g, t[0], t[1] - 6, 5, GJ.pale, a * 0.5); g.globalAlpha = 1;
} });
function gojo(sid, big) {
  ult(sid, big, 'merlin', { col: big ? GJ.sky : GJ.pur, pose: big ? 'rise' : 'back',
    cast: function (c, B) { if (big) { c.fx('gojo_void', { x: c.ux + c.s * 1.5, y: c.uy, r: 84, lean: c.lite, dur: B[0] + 1.2 }); c.wash(GJ.deep, 0.1, B[0] + 0.8).ring(c.ux, c.uy, 30, GJ.sky, { inv: 1, dur: B[0] * 0.5 }); } },
    mark: function (c, e) { if (big) c.fx('gojo_flood', { x: c.cx, y: c.cy, lx: c.cx, ly: c.cy, lean: c.lite, dur: e.dur + 0.5 }); else c.fx('gojo_purple', { x: c.ux, y: c.uy, s: c.s, lx: c.cx, ly: c.cy, t0: e.dur - 0.32, t1: e.dur, dur: e.dur + 0.02 }); },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, a = Math.atan2(y - c.uy, x - c.ux);
      c.boom(big ? 'holy' : 'thunderBig').shake(big ? 0.42 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 50, big ? GJ.pale : GJ.pur, 0.9, 0.45);
      if (big) { c.flash(GJ.pale, 0.1).fx('shock', { x: x, y: y, r: 44, c: GJ.sky, c2: GJ.pur, w: 2, dur: 0.6 }); c.fx('column', { x: x, y: y, w: 12, h: 90, c: GJ.pale, a: 0.5, dur: 0.6 }); c.burst(x, y - 0.4, [GJ.sky, GJ.pale, W], 14, { spd: 50, up: 30, life: 0.7 }); }
      else { c.fx('gojo_erase', { x: x, y: y, r: 22, dur: 0.6 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, x, y) * 16 + 20, w: 3, c: GJ.pur, c2: GJ.pale, grow: 0.1, dur: 2 }); c.wash(GJ.deep, 0.08, 0.6).spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.deep], 12, a, 0.6, { spd: 130, up: 20, life: 0.5, size: 2 }); }
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: GJ.sky, c2: W, dur: 0.3 }); c.ring(b[0], b[1], 14, GJ.sky, { dur: 0.3 }); } });
}
gojo('w_merlin', false); gojo('w_merlin_x', true);
})();
