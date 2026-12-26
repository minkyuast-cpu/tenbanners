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
      if (big) { c.flash(HP.sil, 0.08).wash(HP.mist, 0.1, 0.9).fx('shock', { x: x, y: y, r: 58, c: HP.blue, c2: HP.mist, w: 3, dur: 0.7 }); c.burst(x, y - 0.6, [HP.sil, HP.blue, W], 16, { spd: 30, up: 50, grav: -10, life: 0.9 }); }
      else sp(c, x, y, [HP.pale, HP.red, HP.deep], 10, 140);
    } });
}
harry('w_harry', false); harry('w_harry_x', true);

// ───────── 야마모토 겐류사이 · 유인약화 / 잔화의 태도 ─────────
//   보통: 불의 고리와 불기둥. 각성: 불길이 칼로 빨려 든 고요, 하얗게 사라지는 한 획
var YM = { core: '#7a1608', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', ash: '#d8d0c4', white: '#fff6e0', dark: '#2a2420' };
X.kind('yama_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // m 0 퍼지는 불의 고리 · 1 불기둥의 성 · 2 화면을 채웠다가 칼끝으로 빨려 드는 불길
  var el = f * p.dur, a = p.m > 1 ? 1 : env(f, 0.03, 0.38), k = V.calmN ? 0 : time * 14, gr = out(el / 0.25), q = p.m > 1 ? u01((el - p.t1) / (p.t2 - p.t1)) : 0, e = q * q, bx = x + (p.s || 1) * 4, by = y - 34;
  if (q >= 1) return;
  ringOf(x, y + 4, p.m ? p.r * (1 - e * 0.85) : 10 + p.r * out(f * 1.4), p.n, function (px, py, i) {
    var h = p.m > 1 ? (34 + hs(i, 5) * 30) * gr * (1 - e) : p.m ? p.h * out(f * 3) * (0.85 + hs(i, 9) * 0.3) : (12 + hs(i, p.sd) * 10) * (1 - f * 0.6), m = p.m > 1 ? 2.2 : p.m ? 1.8 : 1, sw = sin(k + i * 1.7) * (1 + m);
    frame(g, px + (bx - px) * e, py + (by - py) * e, 0, function () { tongue(g, h * 1.2, 5 * m, YM.core, a * 0.5, sw); tongue(g, h, 3.8 * m, YM.red, a, sw); tongue(g, h * 0.65, 2.4 * m, p.m ? YM.org : YM.yel, a, sw * 0.6); if (p.m) tongue(g, h * 0.4, 2.6, YM.white, a, 0); });
  });
  if (p.m > 1) frame(g, x, y + 4, 0, function () { var h = 76 * gr * (1 - e); tongue(g, h * 1.15, 24, YM.core, 0.55, sin(k) * 5); tongue(g, h, 18, YM.red, 1, sin(k) * 5); tongue(g, h * 0.6, 9, YM.yel, 1, 0); });
  g.globalAlpha = 1;
} });
X.kind('yama_stroke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하얗게 사라지는 한 획
  var L = p.len, d = out(f / 0.14), w = f < 0.14 ? 1 : p.w * out((f - 0.14) / 0.14) * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55), i;
  frame(g, x, y - 6, 0, function () {
    var x0 = -L * p.s, x1 = x0 + 2 * L * p.s * d, m = (x0 + x1) / 2, h = (x1 - x0) / 2;
    g.globalAlpha = 0.3 * (f < 0.6 ? 1 : (1 - f) / 0.4); g.fillStyle = YM.ash; U.lens(g, m - h * 1.04, m + h * 1.04, w * 2.6); g.fill();
    g.globalAlpha = f < 0.7 ? 1 : (1 - f) / 0.3; g.fillStyle = W; U.lens(g, m - h, m + h, max(0.6, w)); g.fill();
    if (f > 0.45) for (i = 0; i < 16; i++) dot(g, (hs(i, 4) * 2 - 1) * L, -(f - 0.45) * 30 * hs(i, 2), 1, W, (1 - f) * 1.6);
  });
  g.globalAlpha = 1;
} });
function yama(sid, big) {
  ult(sid, big, 'yamamoto', { col: big ? YM.yel : YM.red, pose: 'sink', snd: 'fireRoar',
    combo: big ? { beats: [1.2], w: [1], k: 1,
      desc: '불길이 칼로 빨려 들고, 칼이 지나간 자리가 하얗게 사라진다. 둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
      : { beats: [0.42, 0.6, 0.78, 1.15], w: [1, 1, 1, 2], k: 1.53, push: [1, 3],
      desc: '칼을 뽑자 불의 고리가 세 번 퍼지고 불기둥이 선다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c, B, L) {
      if (big) {      // 불길 → 빨려 듦 → 고요
        c.fx('yama_ring', { x: c.ux, y: c.uy, m: 2, s: c.s, r: 52, n: c.lite ? 9 : 15, t1: 0.5, t2: 0.85, dur: 0.86 });
        c.wash(YM.red, 0.1, 0.5).shake(0.2);
        c.at(0.5, function () { c.sfx('dark').fx('spike', { x: c.ux + c.s * 0.3, y: c.uy, h: 30, w: 3, c: [W, YM.yel, YM.org], dur: B[L] - 0.4 }); });
        c.at(0.88, function () { c.dim(0.5).wash(YM.dark, 0.1, 0.4); });
      } else { c.fx('spike', { x: c.ux + c.s * 0.3, y: c.uy, h: 26, w: 3, c: [YM.yel, YM.org, YM.red], dur: B[0] + 0.05 }); c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 44, c: '#3a1408', dur: B[L] + 2 }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy;
      if (!last) { c.fx('yama_ring', { x: x, y: y, r: 24 + i * 8, n: c.lite ? 10 : 16, sd: i, dur: 0.6 }); c.sfx('fireRoar'); c.shake(0.12).light(x, y, 40, YM.org, 0.55, 0.2); return; }
      if (big) {
        c.fx('yama_stroke', { x: x + c.s * 1.5, y: y, s: c.s, len: 120, w: 7, lean: c.lite, dur: 0.9 }); c.sfx('slash');
        c.at(0.14, function () { c.boom('quakeHit').shake(0.42).stop(0.08).flash(W, 0.08).light(x + c.s * 2, y, 60, W, 0.8, 0.4); c.fx('crack', { x: x, y: y + 0.3, r: 46, n: 9, c: YM.ash, dur: 2.6 }); c.fx('stain', { x: x, y: y + 0.3, r: 54, c: '#5a5048', dur: 2.6 }); c.burst(x, y, [YM.ash, '#a89a8a', W], 20, { spd: 40, up: 50, grav: 30, life: 1.1 }); });
        return;
      }
      c.boom('fireRoar').shake(0.3).stop(0.05).light(x, y, 50, YM.org, 0.85, 0.45);
      c.fx('yama_ring', { x: x, y: y, m: 1, r: 40, n: c.lite ? 6 : 9, h: 44, dur: 0.95 }); c.wash(YM.red, 0.08, 0.8).burst(x, y, [YM.yel, YM.org, YM.red], 16, { spd: 40, up: 50, grav: -20, life: 0.8 });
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
//   보통: 맞닿은 파랑과 빨강이 지운다. 각성: 별의 영역 위로 앞을 통째로 지우는 보랏빛
var GJ = { blue: '#4aa0ff', red: '#ff3a4a', pur: '#b04aff', deep: '#3a0a6a', pale: '#f0e0ff', sky: '#bfe8ff', void: '#05030c' };
function hole(g, x, y, R, a) { dot(g, x, y, R * 1.5, GJ.pur, a * 0.3); dot(g, x, y, R * 1.08, GJ.pale, a); dot(g, x, y, R, GJ.pur, a); dot(g, x, y, R * 0.78, GJ.void, a); }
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
  hole(g, x, y - 6, R, a); g.globalAlpha = 1;
} });
X.kind('gojo_wipe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 보랏빛 구가 맞은 자리를 지나 앞을 통째로 지우며 나간다 (뒤에 검게 빈 띠)
  var d = p.len * out(f * 1.3), R = p.r * (f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.55; g.fillStyle = GJ.void; g.fillRect(-p.back, -R * 0.8, d + p.back, R * 1.6); g.globalAlpha = a * 0.5; g.fillStyle = GJ.pur; g.fillRect(-p.back, -R * 0.86, d + p.back, 1.4); g.fillRect(-p.back, R * 0.8, d + p.back, 1.4);
    hole(g, d, 0, R, a);
  });
  g.globalAlpha = 1;
} });
X.kind('gojo_void', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 사람들 아래에 깔리는 영역: 검은 바닥에 별, 보랏빛 테
  var R = p.r * out(f * p.dur / 0.35), a = f < 0.82 ? 1 : (1 - f) / 0.18, i, sx, sy, k = V.calmN ? 0 : time;
  oval(g, x, y + 4, R, R * 0.5, GJ.void, a * 0.78); g.globalAlpha = a * 0.7; g.strokeStyle = GJ.pur; g.lineWidth = 2; g.stroke(); g.strokeStyle = GJ.sky; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y + 4, R * 0.94, R * 0.47, 0, 0, TAU); g.stroke();
  for (i = 0; i < (p.lean ? 16 : 34); i++) { sx = hs(i, 3) * TAU; sy = hs(i, 7) * 0.85 * R; g.globalAlpha = a * (0.4 + 0.6 * abs(sin(k * 3 + i))); g.fillStyle = i % 4 ? W : GJ.sky; g.fillRect(x + cos(sx) * sy, y + 4 + sin(sx) * sy * 0.5, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
  g.globalAlpha = 1;
} });
function gojo(sid, big) {
  ult(sid, big, 'merlin', { col: big ? GJ.sky : GJ.pur, pose: big ? 'rise' : 'back',
    cast: function (c, B) { if (big) { c.fx('gojo_void', { x: c.ux + c.s * 1.5, y: c.uy, r: 84, lean: c.lite, dur: B[0] + 1.2 }); c.wash(GJ.deep, 0.1, B[0] + 0.8); } },
    mark: function (c, e) { c.fx('gojo_purple', { x: c.ux, y: c.uy, s: c.s, lx: c.cx, ly: c.cy, t0: e.dur - 0.32, t1: e.dur, dur: e.dur + 0.02 }); },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, a = Math.atan2(y - c.uy, x - c.ux);
      c.boom(big ? 'holy' : 'thunderBig').shake(big ? 0.42 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 50, big ? GJ.pale : GJ.pur, 0.9, 0.45);
      if (big) { var D = dist(c.ux, c.uy, x, y) * 16; c.flash(GJ.pale, 0.08).wash(GJ.deep, 0.1, 0.8).fx('gojo_wipe', { x: x, y: y, a: a, r: 26, len: 150, back: D, dur: 0.9 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: D + 160, w: 6, c: GJ.pur, c2: GJ.pale, grow: 0.4, dur: 2.4 }); c.spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.void], 16, a, 0.4, { spd: 150, up: 20, life: 0.6, size: 2 }); }
      else { c.fx('gojo_erase', { x: x, y: y, r: 22, dur: 0.6 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, x, y) * 16 + 20, w: 3, c: GJ.pur, c2: GJ.pale, grow: 0.1, dur: 2 }); c.wash(GJ.deep, 0.08, 0.6).spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.deep], 12, a, 0.6, { spd: 130, up: 20, life: 0.5, size: 2 }); }
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: GJ.sky, c2: W, dur: 0.3 }); c.ring(b[0], b[1], 14, GJ.sky, { dur: 0.3 }); } });
}
gojo('w_merlin', false); gojo('w_merlin_x', true);

// ───────── 세종대왕 · 훈민정음 / 집현전의 밤 ─────────
//   글자의 모양과 종류는 그대로 (wi_fx.js 의 활자와 글자). 두루마리가 크게 펼쳐지고, 땅에 네모 판이 서며 활자 비가 쏟아지고, 같은 글자가 아군마다 내려앉는다
var SJ = { gold: '#ffd870', red: '#c0303a', pale: '#fff6d8', ink: '#2a2228' };
function sjPut(c, m, x, y, big, o) { o.x = x; o.y = y; o.m = m; o.up = big; o.still = c.calm; o.lean = c.lite; o.dx = c.dx; o.dy = c.dy; o.bx = (c.ux - x) * 16; o.by = (c.uy - y) * 16; o.tx = (c.cx - x) * 16; o.ty = (c.cy - y) * 16; o.reach = 16; return c.fx('wi_h_sejong', o); }
function sejong(sid, big) {
  ult(sid, big, 'sejong', { col: SJ.gold, pose: 'rise',
    cast: function (c) {
      sjPut(c, 0, c.ux, c.uy, big, { dur: big ? 2.2 : 1.7, sf: 0.5 });
      c.ring(c.ux, c.uy, big ? 34 : 24, SJ.gold, { inv: 1, dur: 0.4 }).ring(c.ux, c.uy, big ? 46 : 32, SJ.red, { inv: 1, dur: 0.5, d: 0.1 });
      if (big) c.wash('#2a1a3a', 0.1, 1.6);
    },
    beat: function (c, i, last, T) {
      var x = c.cx, y = c.cy, k = 0, me = c.u, us = c.V && c.V.sim ? c.V.sim.units : [];
      sjPut(c, 1, x, y, big, { dur: 1.7, sf: 0.62 }); if (big) sjPut(c, 1, x + 0.6, y - 0.3, 1, { dur: 1.7, d: 0.32, sf: 0.62 });
      c.fx('sigil', { x: x, y: y, r: big ? 46 : 34, sides: 4, c: SJ.gold, dur: 1.6 }); c.fx('sigil', { x: x, y: y, r: big ? 30 : 22, sides: 4, c: SJ.red, spin: -1, dur: 1.4 });
      c.fx('shock', { x: x, y: y, r: big ? 52 : 38, c: SJ.gold, c2: SJ.red, w: 2, dur: 0.6 }); c.boom('runeTick').shake(big ? 0.3 : 0.2).light(x, y, 50, SJ.gold, 0.85, 0.6);
      c.at(0.45, function () { c.boom('holy').fx('shock', { x: x, y: y, r: big ? 64 : 46, c: SJ.pale, c2: SJ.gold, w: 1, thin: 1, dur: 0.6 }); c.burst(x, y - 0.4, [SJ.gold, SJ.pale, SJ.red], big ? 16 : 10, { spd: 40, up: 40, grav: -10, life: 0.8 }); });
      for (var j = 0; j < us.length && k < 8; j++) { var v = us[j], p; if (v === me || v.dead || !me || v.side !== me.side || !(p = c.pos(v.id))) continue; c.fx('wi_glyph', { x: p[0], y: p[1], gi: k, h: 40, c: k % 2 ? SJ.gold : SJ.pale, d: 0.2 + k * 0.05, dur: 0.9 }); if (big) c.ring(p[0], p[1], 12, SJ.gold, { d: 0.6 + k * 0.05, dur: 0.4 }); k++; }
      if (big) c.flash(SJ.pale, 0.08);
    } });
}
sejong('w_sejong', false); sejong('w_sejong_x', true);

// ───────── 후시구로 메구미 · 감합암예정 / 후루베 유라유라 ─────────
//   보통: 흰 개와 검은 개가 뛰쳐나와 문다. 각성: 바퀴가 덜컥 돈 뒤 거인이 팔의 칼로 내리벤다
var MG = { sh: '#0a0812', deep: '#2a2240', rim: '#8a7cc8', wolf: '#f4f2ff', gold: '#e8c878' };
X.kind('megumi_pool', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 번지는 그림자 웅덩이와 일렁이는 손
  var R = p.r * out(f * p.dur / 0.3), a = f < 0.8 ? 1 : (1 - f) / 0.2, i, q;
  oval(g, x, y + 4, R, R * 0.42, MG.sh, a * 0.9);
  g.globalAlpha = 1;
} });
function wolf(g, a, col, ph) {      // 뛰는 개의 실루엣 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 8, 3.6, -0.15, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(5, -3); g.lineTo(11, -5); g.lineTo(15, -3.5); g.lineTo(11, -1); g.lineTo(6, 1); g.fill();
  g.beginPath(); g.moveTo(-7, -1); g.quadraticCurveTo(-13, -6, -15, -3); g.lineTo(-7, 1); g.fill();
  g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-5, 2); g.lineTo(-8 - ph * 3, 6); g.moveTo(5, 2); g.lineTo(9 + ph * 3, 5); g.stroke();
}
X.kind('megumi_dog', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 웅덩이에서 솟아 포물선을 그리며 문다
  var q = out(f * 1.6), h = 30 * sin(PI * q), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x + p.s * (-18 + 36 * q), y - 4 - h, p.s * (q < 0.5 ? -0.5 : 0.5) * (1 - abs(q - 0.5) * 2) , function () { g.scale(p.s, 1); wolf(g, a * 0.6, MG.rim, 0); g.scale(0.92, 0.85); wolf(g, a, p.c, V.calmN ? 0 : sin(time * 30)); dot(g, 11, -4, 0.8, p.c === MG.sh ? MG.gold : MG.deep, a); });
  g.globalAlpha = 1;
} });
X.kind('megumi_giant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 먹빛 거인. 내리베고 0.5초 서 있다가 무너진다
  var el = f * p.dur, fall = u01((el - p.ts - 0.6) / 0.35), H = 68 * out(el / 0.25) * (1 - fall * 0.7), a = 1 - fall, sl = out(u01((el - p.ts) / 0.1)), nk = u01((el - p.tn) / 0.08), an = -2.3 + 2.8 * sl, i;
  function body() { g.beginPath(); g.moveTo(-10, 8); g.lineTo(-12, -H * 0.4); g.quadraticCurveTo(-26, -H * 0.62, -20, -H * 0.72); g.quadraticCurveTo(-12, -H * 0.8, -4, -H * 0.76); g.lineTo(-3, -H * 0.82); g.lineTo(3, -H * 0.82); g.lineTo(4, -H * 0.76); g.quadraticCurveTo(12, -H * 0.8, 20, -H * 0.72); g.quadraticCurveTo(26, -H * 0.62, 12, -H * 0.4); g.lineTo(10, 8); g.closePath(); g.ellipse(0, -H * 0.89, 5.5, 7, 0, 0, TAU); }
  frame(g, x + p.s * 22, y + 4, 0, function () {
    g.scale(-p.s, 1); g.globalAlpha = a * 0.9; g.fillStyle = '#100c18'; g.strokeStyle = '#b8a8ff'; g.lineWidth = 2; body(); g.stroke(); g.fill();
    g.fillStyle = '#d8ccff'; [-1, 1].forEach(function (d) { g.beginPath(); g.moveTo(0, -H * 0.96); g.quadraticCurveTo(d * 11, -H * 1.04, d * 14, -H * 0.88); g.lineTo(d * 2, -H * 0.86); g.closePath(); g.fill(); });
    frame(g, 19, -H * 0.68, an, function () { g.fillStyle = '#100c18'; g.strokeStyle = '#b8a8ff'; g.beginPath(); g.moveTo(0, -5); g.lineTo(16, -3.5); g.lineTo(16, 3.5); g.lineTo(0, 5); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#e4e8f4'; U.lens(g, 12, 58, 3.4); g.fill(); g.fillStyle = '#100c18'; U.lens(g, 14, 54, 1.2); g.fill(); });
    if (sl > 0 && sl < 1) { g.globalAlpha = (1 - sl) * 0.9; g.strokeStyle = '#eef2ff'; g.lineWidth = 5; g.beginPath(); g.arc(19, -H * 0.68, 52, -2.3, an); g.stroke(); }
    g.translate(0, -H - 14); g.globalAlpha = a; g.strokeStyle = MG.gold; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.stroke(); g.lineWidth = 1.6; g.beginPath();
    for (i = 0; i < 8; i++) { var t = (nk + (nk > 0 && nk < 1 ? sin(nk * PI) * 0.25 : 0)) * PI / 4 + i * PI / 4; g.moveTo(cos(t) * 3, sin(t) * 3); g.lineTo(cos(t) * 13, sin(t) * 13); } g.stroke();
  });
  g.globalAlpha = 1;
} });
function megumi(sid, big) {
  ult(sid, big, 'megumi', { col: MG.rim, pose: 'sink', snd: 'dark',
    mark: function (c, e) { c.fx('megumi_pool', { x: c.cx, y: c.cy, r: big ? 44 : 34, lean: c.lite, dur: e.dur + (big ? 1 : 0.55) }); if (big) { c.fx('megumi_giant', { x: c.cx, y: c.cy, s: c.s, tn: e.dur - 0.22, ts: e.dur - 0.06, dur: e.dur + 0.95 }); c.at(e.dur - 0.22, function () { c.sfx('shieldSlam'); }); } },
    beat: function (c, i, last, T) {
      var x = c.cx, y = c.cy;
      if (!big) { c.fx('megumi_dog', { x: x, y: y, s: c.s, c: MG.wolf, dur: 0.6 }); c.fx('megumi_dog', { x: x, y: y + 0.4, s: -c.s, c: MG.sh, d: 0.08, dur: 0.6 }); c.boom('dark').at(0.2, function () { c.sfx('kick').shake(0.2); }); }
      else { c.boom('quakeHit').shake(0.45).stop(0.08).flash(MG.rim, 0.06); c.fx('crack', { x: x, y: y + 0.3, r: 44, n: 8, c: MG.gold, dur: 2.2 }); c.fx('shock', { x: x, y: y, r: 56, c: MG.rim, c2: MG.sh, w: 3, dur: 0.6 }); }
      c.light(x, y, 44, MG.rim, 0.7, 0.4).burst(x, y - 0.3, [MG.sh, MG.rim, MG.wolf], big ? 18 : 10, { spd: 60, up: 40, life: 0.6 });
    } });
}
megumi('w_megumi', false); megumi('w_megumi_x', true);

// ───────── 트라팔가 로 · 룸 / 샴블즈 ─────────
//   보통: 푸른 막이 둥글게 펴지고, 그 안을 곧은 칼금이 가른다. 각성: 더 큰 막 안에서 칼금이 겹겹이 지나고, 잘린 조각이 네모가 되어 자리를 바꾼다
var LW = { blue: '#6ac8ff', deep: '#1a4a8a', pale: '#e8f8ff', yel: '#ffe06a' };
X.kind('law_room', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 반투명한 둥근 막 (사람이 비쳐 보인다)
  var R = p.r * out(f * p.dur / 0.3), a = f < 0.8 ? 1 : (1 - f) / 0.2, k = V.calmN ? 0 : time * 1.5;
  g.globalAlpha = a * 0.14; g.fillStyle = LW.blue; g.beginPath(); g.ellipse(x, y - R * 0.25, R, R * 0.75, 0, 0, TAU); g.fill();
  g.globalAlpha = a * 0.75; g.strokeStyle = LW.blue; g.lineWidth = 1.4; g.stroke(); g.lineWidth = 0.7; g.strokeStyle = LW.pale; g.beginPath(); g.ellipse(x, y - R * 0.25, R * abs(cos(k)), R * 0.75, 0, 0, TAU); g.stroke();
  g.beginPath(); g.ellipse(x, y + 4, R, R * 0.36, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
X.kind('law_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 막 안을 지나는 곧은 칼금
  var q = out(f * 3), a = f < 0.5 ? 1 : (1 - f) * 2;
  frame(g, x, y - 6, p.a, function () { U.slit(g, p.len * q, p.w, W, LW.blue, LW.deep, a); });
  g.globalAlpha = 1;
} });
X.kind('law_cube', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 자리를 바꾸는 네모 조각
  var q = out(f * 2), cx = x + p.ox2 * (1 - q) * 16, cy = y - 6 + p.oy2 * (1 - q) * 16 - sin(PI * q) * 10, a = f < 0.7 ? 1 : (1 - f) / 0.3, r = 4;
  frame(g, cx, cy, V.calmN ? 0.4 : time * 6, function () { g.globalAlpha = a; g.fillStyle = LW.deep; g.fillRect(-r - 1, -r - 1, r * 2 + 2, r * 2 + 2); g.fillStyle = LW.blue; g.fillRect(-r, -r, r * 2, r * 2); g.fillStyle = LW.pale; g.fillRect(-r, -r, r, r); });
  g.globalAlpha = 1;
} });
function law(sid, big) {
  ult(sid, big, 'law', { col: LW.blue, snd: 'ward',
    cast: function (c) { c.ring(c.ux, c.uy, 18, LW.blue, { inv: 1, dur: 0.35 }); },
    mark: function (c, e) { c.fx('law_room', { x: c.cx, y: c.cy, r: big ? 60 : 46, dur: e.dur + (big ? 1.2 : 0.8) }); },
    beat: function (c, i, last) {
      var x = c.cx, y = c.cy, n = big ? (c.lite ? 4 : 7) : 3, j;
      for (j = 0; j < n; j++) c.fx('law_cut', { x: x, y: y, a: hs(j, 3) * PI, len: big ? 96 : 70, w: big ? 2.4 : 2, d: j * 0.06, dur: 0.32 });
      c.boom('slash').shake(big ? 0.35 : 0.22).stop(0.05).light(x, y, 46, LW.blue, 0.75, 0.4);
      c.at(n * 0.06, function () { c.sfx('swoosh'); c.hits(function (tx, ty, k) { c.burst(tx, ty - 0.3, [LW.blue, LW.pale], 4, { spd: 40, life: 0.35 }); if (big) c.fx('law_cube', { x: tx, y: ty, ox2: (hs(k, 5) - 0.5) * 4, oy2: (hs(k, 9) - 0.5) * 2, dur: 0.6 }); }, 6); });
      if (big) { c.at(0.5, function () { c.boom('runeTick').fx('shock', { x: x, y: y, r: 60, c: LW.pale, c2: LW.blue, w: 2, dur: 0.5 }); }); c.flash(LW.pale, 0.06); }
    } });
}
law('w_law', false); law('w_law_x', true);

// ───────── 우노하나 레츠 · 미나즈키 / 웃는 얼굴 ─────────
//   보통: 큰 가오리가 아군 위를 미끄러지며 지나가고, 지나간 자리마다 초록 빛방울이 떨어져 상처를 메운다. 각성: 더 큰 가오리, 둘레를 한 번 도는 가는 칼빛, 높은 빛기둥
var UN = { body: '#5ad8b0', deep: '#1a6a5a', pale: '#e8fff6', mist: '#9ff0d8', steel: '#dfe8f0' };
X.kind('unohana_ray', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 미끄러지는 가오리 (위에서 본 모습, 날개가 물결친다)
  var q = f, cx = x + p.s * (-40 + 80 * q), cy = y - 34 - sin(PI * q) * 6, a = env(f, 0.12, 0.2) * 0.85, R = p.r, fl = V.calmN ? 0 : sin(time * 9) * 0.25, j;
  for (j = 0; j < 3; j++) frame(g, cx, cy, 0, function () {
    var k = [1.25, 1.08, 1][j]; g.scale(p.s * k, k * 0.55); g.globalAlpha = a * [0.2, 0.55, 1][j]; g.fillStyle = [UN.mist, UN.deep, UN.body][j];
    g.beginPath(); g.moveTo(R * 0.6, 0); g.quadraticCurveTo(R * 0.2, -R * (0.7 + fl), -R * 0.3, -R * (1 + fl)); g.quadraticCurveTo(-R * 0.15, -R * 0.2, -R * 0.55, 0); g.quadraticCurveTo(-R * 0.15, R * 0.2, -R * 0.3, R * (1 + fl)); g.quadraticCurveTo(R * 0.2, R * (0.7 + fl), R * 0.6, 0); g.fill();
    if (j === 2) { g.strokeStyle = UN.body; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-R * 0.5, 0); g.quadraticCurveTo(-R * 1.1, sin(time * 6) * 3, -R * 1.5, 0); g.stroke(); dot(g, R * 0.25, 0, R * 0.18, UN.pale, a * 0.8); }
  });
  g.globalAlpha = 1;
} });
function unohana(sid, big) {
  ult(sid, big, 'unohana', { col: UN.body, pose: 'rise', snd: 'heal',
    cast: function (c) {
      c.fx('unohana_ray', { x: c.ux, y: c.uy, s: c.s, r: big ? 34 : 26, dur: big ? 1.8 : 1.5 }); c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: big ? 60 : 44, c: UN.deep, dur: 1.6 });
      if (big) c.at(0.55, function () { c.fx('arc', { x: c.ux, y: c.uy, r: 46, a0: 0, sw: TAU, w: 2, c: UN.steel, c2: W, dur: 0.5 }); c.sfx('slash'); });
    },
    beat: function (c) {
      c.hits(function (x, y, k) { c.at(0.2 + k * 0.08, function () { c.fx('stain', { x: x, y: y + 0.2, r: big ? 16 : 12, c: UN.body, dur: 0.9 }); c.burst(x, y - 0.2, [UN.pale, UN.mist, UN.body], big ? 8 : 5, { spd: 8, up: 26, grav: -14, life: 0.9 }); c.ring(x, y, 12, UN.mist, { dur: 0.4 }); }); }, 10);
      c.light(c.ux, c.uy, 50, UN.body, 0.6, 0.8).wash(UN.deep, 0.06, 1.0).boom('heal');
    } });
}
unohana('w_unohana', false); unohana('w_unohana_x', true);

// ───────── 김독자 · 책갈피 / 전지적 독자 시점 ─────────
//   보통: 책장이 회오리로 돌아 올라 아군 위에서 펼쳐진다 (세종의 활자와 달리 줄글의 책장). 각성: 하늘을 가로지르는 별자리와 더 큰 책
var DJ = { page: '#fbf3dc', ink: '#54548a', gold: '#ffd76a', star: '#dfe6ff', ribbon: '#d8424a' };
function pg(g, w, h, a, lines) { g.globalAlpha = a; g.fillStyle = DJ.ink; g.fillRect(-1, -1, w + 2, h + 2); g.fillStyle = DJ.page; g.fillRect(0, 0, w, h); g.fillStyle = DJ.ink; for (var i = 0; i < lines; i++) g.fillRect(2, 2 + i * 2.6, w - 4 - (i % 3) * 2, 0.9); }
X.kind('dokja_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var o = out(f * 4), a = env(f, 0.06, 0.2), z = p.z, fl = u01((f - 0.25) / 0.3);
  frame(g, x, y - 28 * z - 6, 0, function () {
    g.scale(z * o, z); pg(g, 11, 15, a, 5); g.save(); g.scale(-1, 1); pg(g, 11, 15, a, 5); g.restore();
    g.fillStyle = DJ.ribbon; g.fillRect(-0.8, 13, 1.6, 7);
    if (fl > 0 && fl < 1) { g.save(); g.scale(cos(fl * PI), 1); pg(g, 11, 15, a, 5); g.restore(); }
  });
  if (fl > 0) dot(g, x, y - 28 * z, 18 * z, DJ.gold, a * 0.18);
  g.globalAlpha = 1;
} });
X.kind('dokja_page', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 책장이 회오리로 돌아 오르다가 아군 위로 날아가 펼쳐진다
  var el = f * p.dur, a = env(f, 0.05, 0.25), sx = x + p.ox2 * 16, sy = y + p.oy2 * 16, an = el * 13 + p.sd * 1.7, r = 8 + el * 22, hx = sx + cos(an) * r, hy = sy - 10 - el * 70 + sin(an) * r * 0.4, q = out(u01((el - 0.45) / 0.3)), op = u01((el - 0.78) / 0.15), cx = hx + (x - hx) * q, cy = hy + (y - 26 - hy) * q;
  if (el < 0.45 || op <= 0) frame(g, cx, cy, V.calmN ? 0 : sin(an) * 0.8 * (1 - q), function () { g.translate(-3.5, -4.5); pg(g, 7, 9, a, 3); });
  else { frame(g, cx, cy, 0, function () { g.scale(op, 1); pg(g, 8, 10, a, 3); g.scale(-1, 1); pg(g, 8, 10, a, 3); }); dot(g, cx, cy + 5, 9 * op, DJ.gold, a * 0.3 * (1 - f)); if (f > 0.85) dot(g, x, y - 4, 4, DJ.gold, a); }
  g.globalAlpha = 1;
} });
X.kind('dokja_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘의 별자리: 별이 켜지고 선이 이어진다
  var a = env(f, 0.1, 0.25), n = p.lean ? 6 : 10, i, P = [], q;
  for (i = 0; i < n; i++) P.push([x - 150 + 300 * i / (n - 1) + (hs(i, 3) - 0.5) * 20, y - 24 - hs(i, 7) * 26]);
  g.strokeStyle = DJ.star; g.lineWidth = 1.1;
  for (i = 1; i < n; i++) { q = u01(f * 2.4 - i * 0.1); if (q <= 0) continue; g.globalAlpha = a * 0.85; g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q); g.stroke(); }
  for (i = 0; i < n; i++) dot(g, P[i][0], P[i][1], 1.4 + abs(sin(time * 4 + i)) * (V.calmN ? 0 : 1), i % 3 ? DJ.star : DJ.gold, a);
  g.globalAlpha = 1;
} });
function dokja(sid, big) {
  ult(sid, big, 'dokja', { col: DJ.gold, pose: 'rise', snd: 'holy',
    cast: function (c) {
      c.fx('dokja_book', { x: c.ux, y: c.uy, z: big ? 1.5 : 1.15, dur: big ? 1.6 : 1.3 });
      if (big) { c.fx('dokja_sky', { x: c.ux + c.s * 2.5, y: c.uy, lean: c.lite, dur: 1.9 }); c.wash('#1a1a3a', 0.1, 1.6); }
    },
    beat: function (c) {
      c.hits(function (x, y, k) {
        c.fx('dokja_page', { x: x, y: y, ox2: c.ux - x, oy2: c.uy - y, sd: k, d: 0.1, dur: 1.3 });
        c.at(1.05, function () { c.ring(x, y, 12, DJ.gold, { dur: 0.4 }); c.burst(x, y - 1.2, [DJ.gold, DJ.page], 5, { spd: 14, up: -10, grav: 40, life: 0.6 }); });
      }, 10);
      c.light(c.ux, c.uy - 1, 46, DJ.gold, 0.6, 0.8).boom('runeTick'); c.at(0.5, function () { c.sfx('holy'); });
    } });
}
dokja('w_dokja', false); dokja('w_dokja_x', true);
})();
