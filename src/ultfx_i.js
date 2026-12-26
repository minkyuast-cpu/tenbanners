// 명품 필살기 (i): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   주먹이 아닌 것이 많은 열 사람. 서로 멀게:
//   상디 = 불붙은 다리가 둘레를 휘감는 돌려차기, 네즈코 = 분홍 불꽃이 피었다 터지고 걷어차기, 록 리 = 붕대가 풀리며 하늘로 차올렸다 내리꽂기,
//   진모리 = 앞으로 크게 도는 초승달 뒤돌려차기, 샹치 = 열 개의 고리가 돌다가 사방으로 날아갔다 돌아온다,
//   포 = 새끼손가락 하나에 땅을 타고 번지는 금빛 물결과 복숭아 꽃잎, 타이렁 = 적마다 세 줄 발톱 자국과 굳는 몸, 교메이 = 쇠사슬의 가시 철구와 손도끼,
//   사쿠라 = 내리친 주먹에 땅이 들려 바위판이 솟는다, 이소룡 = 번개 같은 발차기 넷, 멈춤, 1인치 주먹에 물결이 퍼진다 (얼굴은 그리지 않는다)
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
U.mi = { sj: 1.15, sjx: 1.12, nz: 1.11, nzx: 1.09, mo: 1, mox: 1.03, sc: 1.06, scx: 1.04, po: 1, pox: 1, tl: 1.26, tlx: 1.2 };      // 박자로 나눈 기술의 보탬 (tools/skdmg.js 로 잰다)

// ───────── 상디 · 다리에 불을 붙여 둘레를 두 번 휘감고, 마지막에 크게 한 바퀴 (각성은 푸른 불꽃) ─────────
var SJ = { fire: '#ff7a2a', hot: '#ffe27a', red: '#c8321e', pants: '#22222c', shoe: '#3a2a1c', blue: '#5ab8ff', bhot: '#e8f8ff', bdeep: '#1a4ab8' };
X.kind('sanji_sweep', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.55), a = f < 0.6 ? 1 : (1 - f) / 0.4, R = p.r, an = p.a0 + p.dir * (e * p.sw), c1 = p.big ? SJ.blue : SJ.fire, c2 = p.big ? SJ.bhot : SJ.hot, c3 = p.big ? SJ.bdeep : SJ.red, i, P = [], q;
  for (i = 0; i <= 10; i++) { q = an - p.dir * p.sw * 0.55 * (1 - i / 10); P.push([x + cos(q) * R, y - 5 + sin(q) * R * 0.62]); }
  band(g, P, 1, p.big ? 9 : 7, c3, c1, c2, a * 0.9);      // 휘감는 불길
  for (i = 0; i < (p.lean ? 3 : 6); i++) { q = an - p.dir * 0.12 * i; g.globalAlpha = a * (1 - i * 0.14); g.fillStyle = i % 2 ? c2 : c1; frame(g, x + cos(q) * R, y - 5 + sin(q) * R * 0.62, q - PI / 2 * p.dir + PI, function () { lens(g, 0, 10 + hs(i + Math.floor(f * 20), p.sd) * 10, 3.4); g.fill(); }); }
  frame(g, x, y - 6, an, function () {      // 다리: 바지와 구두
    g.globalAlpha = a * 0.45; g.fillStyle = c1; lens(g, 2, R + 8, 10); g.fill();
    g.globalAlpha = a; g.fillStyle = K; lens(g, 0, R + 1, 5.6); g.fill(); g.fillStyle = SJ.pants; lens(g, 1, R - 1, 4.2); g.fill(); g.fillStyle = '#4a4a58'; g.fillRect(4, -1, R - 10, 1);
    g.fillStyle = K; blob(g, R + 1, 0, 6.4, 4.6); g.fill(); g.fillStyle = SJ.shoe; blob(g, R + 1, 0, 5.2, 3.6); g.fill(); g.fillStyle = c2; g.fillRect(R + 2, -2.4, 3, 1.2);
  });
  g.globalAlpha = 1;
} });
function sanji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.35, 0.6, 0.95], w: [0.28, 0.28, 0.44], k: big ? U.mi.sjx : U.mi.sj, desc: S.desc.replace('둘레 2칸 적에게 기공', '불붙은 다리로 둘레 2칸 적을 세 번 휘감아 모두 기공') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sanji', own: 1,
    cast: function (c) { cast0(c, big ? SJ.blue : SJ.fire, 'sink', B[0], 3); c.sfx('fire'); c.light(c.ux, c.uy, 26, big ? SJ.blue : SJ.fire, 0.5, B[0]); c.burst(c.ux + c.s0 * 0.3, c.uy, [big ? SJ.blue : SJ.fire, big ? SJ.bhot : SJ.hot], 5, { spd: 20, up: 30, life: 0.4, size: 2 }); },
    beat: function (c, i, last) {
      c.fx('sanji_sweep', { x: c.o[0], y: c.o[1], a0: c.a0 + (i % 2 ? PI : 0), dir: i % 2 ? -1 : 1, sw: last ? PI * 2.2 : PI * 1.3, r: last ? (big ? 34 : 28) : 24, big: big, lean: c.lite, dur: last ? 0.65 : 0.4 });
      if (!c.calm) c.pose('spin', 0.3, last ? 5 : 3);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [big ? SJ.blue : SJ.fire, big ? SJ.bhot : SJ.hot, K], last ? 4 : 2, { spd: 70, up: 20, life: 0.35, size: 2 }); }, 6);
      if (!last) { c.sfx('kick').shake(0.12).light(c.o[0], c.o[1], 24, big ? SJ.blue : SJ.fire, 0.5, 0.15); return; }
      c.boom('fireRoar').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 42 : 34, big ? SJ.blue : SJ.fire, 0.8, 0.35);
      c.fx('stain', { x: c.o[0], y: c.o[1] + 0.2, r: big ? 26 : 20, c: '#3a1a10', dur: 1 });
    } });
}
sanji('w_sanji', false); sanji('w_sanji_x', true);

// ───────── 네즈코 · 뿌린 피가 방울방울 터지며 휘는 분홍 불길이 이어 붙고, 마지막에 화면 가운데서 큰 불꽃 한 송이 (각성은 더 크고 더 많이) ─────────
var NZ = { pk: '#ff5aa8', hot: '#ffd0ec', deep: '#7a1450', drop: '#e8346a' };
function tongue(g, h, w, bend) { g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 1.6 - bend * 0.3, -h * 0.5, bend, -h); g.quadraticCurveTo(bend * 0.2, -h * 0.5, w * 0.9 + bend * 0.7, -h * 0.74); g.quadraticCurveTo(w * 0.5, -h * 0.4, w * 1.1, -h * 0.2); g.quadraticCurveTo(w * 1.2, -h * 0.05, w, 0); g.quadraticCurveTo(0, w * 0.6, -w, 0); g.closePath(); g.fill(); }      // 휘고 끝이 갈라지는 불혀
function flare(g, h, w, bend, a) { g.globalAlpha = a; g.fillStyle = NZ.deep; g.save(); g.scale(1.22, 1.12); tongue(g, h, w, bend); g.restore(); g.fillStyle = NZ.pk; tongue(g, h, w, bend); g.fillStyle = NZ.hot; g.save(); g.scale(0.5, 0.6); tongue(g, h, w, bend); g.restore(); }
X.kind('nezuko_chain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, n = p.lean ? 5 : p.n, t0, q, an, r, fx, fy, h, wob = V.calmN ? 0 : f * 16;
  for (i = 0; i < n; i++) {
    t0 = i / n * 0.6; q = (f - t0) / 0.38; an = p.a + PI + i * 2.39; r = 10 + i / n * p.r; fx = x + cos(an) * r; fy = y + 2 + sin(an) * r * 0.55;
    if (q < 0) continue;
    if (q < 0.25) { g.globalAlpha = 1; g.fillStyle = NZ.drop; blob(g, fx, fy - 4 - (0.25 - q) * 20, 2.2, 2.8); g.fill(); continue; }      // 떨어지는 피 한 방울
    if (q > 1) continue; h = (p.big ? 22 : 17) * sin(PI * u01((q - 0.25) / 0.75)) + 4;
    g.save(); g.translate(fx, fy); flare(g, h * 1.2, h * 0.24, sin(wob + i) * h * 0.5, 1 - u01((q - 0.75) / 0.25)); g.save(); g.rotate(-0.5); flare(g, h * 0.6, h * 0.22, -h * 0.1, 0.8 * (1 - q)); g.restore(); g.save(); g.rotate(0.55); flare(g, h * 0.55, h * 0.2, h * 0.12, 0.8 * (1 - q)); g.restore(); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('nezuko_rose', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), a = f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45, H = (p.big ? 44 : 34) * e, i, n = p.lean ? 6 : 9;
  g.save(); g.translate(x + p.s * 14, y - 10);
  for (i = 0; i < n; i++) { g.save(); g.rotate(i * PI * 2 / n + f * 1.5); g.scale(1, 0.85); flare(g, H, H * 0.3, H * 0.18, a); g.restore(); }
  g.globalAlpha = a; g.fillStyle = NZ.hot; blob(g, 0, 0, H * 0.22, H * 0.2); g.fill(); g.fillStyle = W; blob(g, 0, 0, H * 0.1, H * 0.09); g.fill();
  g.restore(); g.globalAlpha = 1;
} });
function nezuko(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.4, 0.8], w: [0.4, 0.6], k: big ? U.mi.nzx : U.mi.nz, desc: S.desc.replace('뿌리고 걷어차 둘레 2칸 적에게 기공', '뿌려 꽃처럼 터뜨리고 걷어차 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '분홍 불꽃이 터지고 걷어차 둘레 2칸 적에게 모두 기공 260%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nezuko', own: 1,
    cast: function (c) { cast0(c, NZ.pk, 'sink', B[0], 3); c.sfx('fire'); c.fx('nezuko_chain', { x: c.ux, y: c.uy, a: c.a0, r: big ? 40 : 30, n: big ? 10 : 7, big: big, lean: c.lite, dur: B[1] + 0.1 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, [NZ.pk, NZ.hot, W], last ? 5 : 3, { spd: 60, up: 26, life: 0.4, size: 2 }); }, 6);
      if (!last) { c.boom('fire').shake(0.16).light(c.o[0], c.o[1], 30, NZ.pk, 0.6, 0.2); return; }
      if (!c.calm) c.pose('hop', 0.25, 5).lunge(c.dx, c.dy);
      c.fx('nezuko_rose', { x: c.o[0], y: c.o[1], s: c.s0, big: big, lean: c.lite, dur: big ? 0.8 : 0.65 });
      c.boom('fireRoar').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(c.o[0], c.o[1], big ? 42 : 34, NZ.pk, 0.8, 0.3);
    } });
}
nezuko('w_nezuko', false); nezuko('w_nezuko_x', true);

// ───────── 록 리 · 공중에서 붕대에 감은 적을 안고 팽이처럼 돌며 내리꽂는 소용돌이 기둥, 땅에는 꽃잎 같은 금 (각성은 붉은 문의 김) ─────────
var RL = { grn: '#3ac85a', deep: '#0e3a18', band: '#f8f0dc', bdk: '#8a7a5a', red: '#ff5a3a', rdk: '#6a140a', crack: '#2a1e14' };
X.kind('lee_drill', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), fall = out(u01(f / 0.5)), top = t[1] - 4 - 40 * (1 - fall), H = 62, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, k, P, sp = V.calmN ? 0 : f * 26, c1 = p.big ? RL.red : RL.grn, c0 = p.big ? RL.rdk : RL.deep, R = p.big ? 36 : 30, hit = u01((f - 0.5) / 0.5);
  if (p.col && f < 0.62) { g.globalAlpha = a * 0.38; g.fillStyle = c1; g.beginPath(); g.moveTo(t[0] - R * 1.1, top - H); g.quadraticCurveTo(t[0], top - H - 8, t[0] + R * 1.1, top - H); g.lineTo(t[0] + 3, top); g.lineTo(t[0] - 3, top); g.closePath(); g.fill(); }      // 옅은 소용돌이의 몸
  if (p.col && f < 0.62) for (k = 0; k < 2; k++) { P = []; for (i = 0; i <= 18; i++) { var q = i / 18, an = sp + q * PI * 6 + k * PI; P.push([t[0] + cos(an) * R * (1 - q * 0.8), top - H + H * q + sin(an) * R * 0.28]); } band(g, P, k ? 3.6 : 7.5, k ? 1 : 1.8, k ? RL.bdk : c0, k ? RL.band : c1, k ? 0 : W, a); }      // 아래로 가늘어지는 두 가닥 소용돌이 (하나는 붕대): 팽이처럼 돌며 내리꽂는다
  if (hit > 0) { g.globalAlpha = (1 - hit) * 0.9; g.fillStyle = RL.crack; for (i = 0; i < 8; i++) { frame(g, t[0], t[1] + 2, i * PI / 4 + 0.3, function () { g.scale(1, 0.5); lens(g, 4, 10 + 26 * out(hit / 0.3), 5); g.fill(); g.fillStyle = c1; lens(g, 8, 8 + 20 * out(hit / 0.3), 1.6); g.fill(); g.fillStyle = RL.crack; }); } }      // 꽃잎 같은 금
  g.globalAlpha = 1;
} });
function lee(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rocklee', own: 1,
    cast: function (c) { cast0(c, big ? RL.red : RL.grn, 'sink', 0.3, 3); c.sfx('swoosh'); if (big) c.burst(c.ux, c.uy - 0.5, [RL.red, '#ffd0c0', W], 8, { spd: 24, up: 46, life: 0.6, size: 2 }); },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { var d = k * 0.14; c.fx('lee_drill', { x: x, y: y, tid: u && u.id, lx: x, ly: y, big: big, col: !k, d: d, dur: 0.95 });
        c.at(d, function () { c.sfx('whirl'); });
        c.at(d + 0.48, function () { c.sfx('slam').shake(big ? 0.34 : 0.24).light(x, y, 32, big ? RL.red : RL.grn, 0.7, 0.2); c.burst(x, y, ['#8a7a5a', RL.band, W], 6, { spd: 50, up: 40, life: 0.5, grav: 150, size: 2 }); });
        k++; }, 3);
      if (big) c.at(0.62, function () { c.boom('quakeHit').stop(0.08); });
    } });
}
lee('w_rocklee', false); lee('w_rocklee_x', true);

// ───────── 진모리 · 몸을 돌려 앞으로 크게 긋는 뒤돌려차기의 궤적 (각성은 그 궤적 앞에서 푸른 용의 머리가 물고 지나간다) ─────────
var MO = { w: '#f4f8ff', bl: '#3a7af0', deep: '#0e1e5a', sky: '#9ad0ff', red: '#ff4a3a', cloud: '#e8eef8' };
function dragonHead(g, s, a) {      // 앞(+x)을 보는 용의 머리: 벌린 입 · 눈 · 뿔 · 수염
  g.globalAlpha = a; g.fillStyle = MO.deep; g.beginPath(); g.moveTo(-8 * s, -6 * s); g.quadraticCurveTo(4 * s, -11 * s, 14 * s, -5 * s); g.lineTo(9 * s, -1 * s); g.lineTo(14 * s, 3 * s); g.quadraticCurveTo(4 * s, 9 * s, -8 * s, 6 * s); g.closePath(); g.fill();
  g.fillStyle = MO.bl; g.beginPath(); g.moveTo(-6.5 * s, -4.8 * s); g.quadraticCurveTo(4 * s, -9.4 * s, 12 * s, -4.6 * s); g.lineTo(7.6 * s, -0.8 * s); g.lineTo(12 * s, 2.6 * s); g.quadraticCurveTo(4 * s, 7.6 * s, -6.5 * s, 4.8 * s); g.closePath(); g.fill();
  g.fillStyle = MO.w; g.fillRect(5 * s, -4.4 * s, 1.4 * s, 1.6 * s); g.fillRect(8 * s, -3.6 * s, 1.4 * s, 1.4 * s); g.fillRect(6 * s, 2 * s, 1.4 * s, 1.6 * s);      // 이빨
  g.fillStyle = MO.red; blob(g, 1.5 * s, -4.6 * s, 1.5 * s, 1.2 * s); g.fill();
  g.fillStyle = MO.sky; g.beginPath(); g.moveTo(-4 * s, -6 * s); g.quadraticCurveTo(-10 * s, -14 * s, -16 * s, -13 * s); g.quadraticCurveTo(-10 * s, -10 * s, -7 * s, -5 * s); g.closePath(); g.fill();
}
X.kind('mori_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), a = f < 0.5 ? 1 : (1 - f) / 0.5, R = p.down ? 40 : (p.big ? 64 : 54), a0 = -1.3, sw = 2.6 * e, i, P = [], q, an, tail = p.big ? 0.95 : 0.8;
  frame(g, x, y - (p.down ? 20 : 6), p.down ? PI / 2 : p.a, function () {
    g.translate(p.down ? -R * 0.5 : R * 0.15, 0);
    for (i = 0; i <= 14; i++) { q = i / 14; an = a0 + sw * (1 - tail + tail * q); P.push([cos(an) * R, sin(an) * R * 0.75]); }
    band(g, P, 0.6, p.big ? 9 : 7.5, MO.deep, p.big ? MO.bl : MO.sky, MO.w, a);      // 굵어지며 앞으로 나가는 궤적
    if (p.big) { an = a0 + sw; g.save(); g.translate(cos(an) * R, sin(an) * R * 0.75); g.rotate(an + PI / 2); dragonHead(g, 1.5, a); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function mori(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.42, 0.95], w: [0.45, 0.55], k: U.mi.mox, desc: '2칸 안의 적 하나를 뒤돌려 차고, 솟아올라 하늘에서 한 번 더 내려찍어 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  else U.combo(sid, { beats: [0.42], w: [1], desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mori', own: 1,
    cast: function (c) { cast0(c, MO.bl, 'spin', B[0], 4); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c), down = big && i === 1;
      if (!c.calm) c.lunge(c.dx, c.dy).ghost(-c.dx * 0.4, -c.dy * 0.4, MO.bl, 0.25, 0.4);
      c.fx('mori_arc', { x: down ? T.x : c.o[0], y: down ? T.y : c.o[1], a: c.a0, big: big && !down, down: down, dur: 0.55 });
      if (big && !last) { c.sfx('kick').shake(0.24).light(T.x, T.y, 30, MO.w, 0.6, 0.2); c.at(0.2, function () { if (!c.calm) c.pose('hop', B[1] - B[0] - 0.2, 7); }); return; }
      c.boom('kick').shake(big ? 0.44 : 0.3).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 34, MO.w, 0.8, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 36 : 26, w: 3, c: MO.bl, dur: 0.45 });
      c.spray(T.x, T.y - 0.2, [MO.w, MO.bl, MO.cloud], big ? 14 : 9, down ? PI / 2 : c.ang, 0.5, { spd: 150, up: 16, life: 0.45, size: 2 });
      if (down) c.fx('crack', { x: T.x, y: T.y + 0.3, r: 28, n: 7, c: MO.bl, dur: 2 });
    } });
}
mori('w_mori', false); mori('w_mori_x', true);

// ───────── 샹치 · 팔에 감긴 열 개의 고리가 둘레를 돌다가 사방으로 날아가 치고 돌아온다 (각성은 고리가 물결처럼 이어진다) ─────────
var SC = { ring: '#5ab8ff', deep: '#163a8a', gold: '#ffd24a', hot: '#e8f8ff' };
function hoop(g, x, y, r, w, c1, c2, a, tl) { var P = [], i; for (i = 0; i <= 12; i++) P.push([x + cos(i * PI / 6) * r, y + sin(i * PI / 6) * r * (0.45 + 0.4 * tl)]); band(g, P, w, w, c2, c1, W, a); }      // 속이 빈 고리 (안쪽 길은 거꾸로 돌아 구멍이 난다)
X.kind('shang_rings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.15), i, an, r, fly = u01((f - p.go) / 0.25), back = u01((f - p.go - 0.3) / 0.3), d, px, py, n = p.lean ? 5 : 10;
  for (i = 0; i < n; i++) {
    an = (V.calmN ? 0 : f * 9) + i * PI * 2 / n; d = 14 + (p.big ? 46 : 34) * sin(PI * 0.5 * fly) * (1 - back);
    px = x + cos(an) * d; py = y - 8 + sin(an) * d * 0.55;
    hoop(g, px, py, p.big ? 7.4 : 6.2, 1.5, i % 3 ? SC.ring : SC.gold, SC.deep, a, (sin(an * 2 + f * 6) + 1) / 2);
    if (fly > 0 && back < 1) { g.globalAlpha = a * 0.35; g.fillStyle = SC.ring; frame(g, x, y - 8, an, function () { lens(g, 8, d, 2.4); g.fill(); }); }
  }
  g.globalAlpha = 1;
} });
function shangchi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.55, 0.95], w: [0.45, 0.55], k: big ? U.mi.scx : U.mi.sc, desc: S.desc.replace('휘둘러 둘레 2칸 적에게 기공', '돌리다 사방으로 던졌다 되받아 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '고리가 두 번 지나가 둘레 2칸 적에게 모두 기공 260%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shangchi', own: 1,
    cast: function (c) { cast0(c, SC.ring, 'rise', B[0], 3); c.sfx('magic'); c.fx('shang_rings', { x: c.ux, y: c.uy, big: big, go: 0.32, lean: c.lite, dur: B[1] + 0.45 }); c.light(c.ux, c.uy - 0.5, 28, SC.ring, 0.55, B[1]); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [SC.ring, SC.gold, W], last ? 5 : 3, { spd: 70, up: 16, life: 0.35, size: 2 }); c.fx('shock', { x: x, y: y + 0.2, r0: 2, r: 12, w: 2, c: i ? SC.gold : SC.ring, dur: 0.3 }); }, 6);
      if (!last) { c.boom('shieldSlam').shake(0.18); return; }
      c.boom('zap').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.05).light(c.o[0], c.o[1], big ? 40 : 30, SC.ring, 0.75, 0.3);
      if (big) c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 8, r: 44, w: 3, c: SC.ring, dur: 0.5 });
    } });
}
shangchi('w_shangchi', false); shangchi('w_shangchi_x', true);
// ───────── 포 · 도톰한 팬더 앞발이 적의 손가락을 잡고 새끼손가락을 편다. 금빛 물결 세 겹이 땅을 타고 번지고 복숭아 꽃잎이 돈다 ─────────
var PO = { gold: '#ffd24a', pale: '#fff4c8', deep: '#8a5a14', pk: '#ff9ac0', pkd: '#c84a7a', blk: '#1e1c24', pad: '#5a4a52', padh: '#8a7480' };
function paw(g, s, lift) {      // 앞에서 본 팬더의 앞발: 검은 털, 큰 발바닥 살 하나와 둥근 살 다섯
  g.fillStyle = W; blob(g, 0, 0, 11.6 * s, 10.6 * s); g.fill(); g.fillStyle = PO.blk; blob(g, 0, 0, 10.6 * s, 9.6 * s); g.fill();
  g.fillStyle = PO.pad; blob(g, 0, 2.4 * s, 5.6 * s, 4.2 * s); g.fill(); g.fillStyle = PO.padh; blob(g, -1.4 * s, 1.4 * s, 2 * s, 1.3 * s); g.fill();
  [[-7, -3.4], [-4, -6.8], [0, -8], [4, -6.8], [7.4, -3.4 - lift * 5]].forEach(function (q, i) { g.fillStyle = PO.pad; blob(g, q[0] * s, q[1] * s, 2.1 * s, 2 * s); g.fill(); g.fillStyle = PO.padh; blob(g, (q[0] - 0.5) * s, (q[1] - 0.6) * s, 0.8 * s, 0.7 * s); g.fill(); });
}
X.kind('po_grip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.1, 0.15), lift = u01((f - 0.55) / 0.3);
  g.globalAlpha = a; g.save(); g.translate(t[0] - p.s * 14, t[1] - 14); paw(g, 1, lift); g.restore();
  if (lift >= 1) { g.fillStyle = PO.gold; blob(g, t[0] - p.s * 14 + 7.4 * p.s, t[1] - 30, 2.4, 2.4); g.fill(); }
  g.globalAlpha = 1;
} });
X.kind('po_wave', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var i, k, an, r, e, P;
  for (i = 0; i < 3; i++) {      // 테만 있는 금빛 물결 세 겹
    e = u01((f - i * 0.1) / 0.7); if (e <= 0 || e >= 1) continue; r = (p.big ? 120 : 90) * out(e); P = [];
    for (k = 0; k <= 18; k++) P.push([x + cos(k * PI / 9) * r, y + 2 + sin(k * PI / 9) * r * 0.42]);
    band(g, P, 2.6 * (1 - e) + 0.8, 2.6 * (1 - e) + 0.8, PO.deep, PO.gold, PO.pale, 1 - e);
  }
  for (i = 0; i < (p.lean ? 5 : p.n); i++) { an = hs(i, p.sd) * PI * 2 + f * 4; r = (p.big ? 90 : 70) * out(f / 0.6) * (0.3 + hs(i + 7, p.sd) * 0.7); frame(g, x + cos(an) * r, y - 6 + sin(an) * r * 0.42 - f * 14, an * 2, function () { g.globalAlpha = 1 - f; g.fillStyle = PO.pkd; lens(g, -5.6, 5.6, 3); g.fill(); g.fillStyle = PO.pk; lens(g, -4.6, 4.6, 2.2); g.fill(); }); }
  g.globalAlpha = 1;
} });
function po(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 0.8 : 0.65], w: [1], k: big ? U.mi.pox : U.mi.po, desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'po', own: 1,
    cast: function (c) { cast0(c, PO.gold, 'sink', B[0], 2); c.fx('po_grip', { x: c.cx, y: c.cy, lx: c.cx, ly: c.cy, s: c.s0, dur: B[0] + 0.1 }); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('po_wave', { x: T.x, y: T.y, big: big, n: big ? 14 : 9, lean: c.lite, dur: big ? 1.1 : 0.85 });
      c.boom('holy').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 36, PO.gold, 0.8, 0.35);
      c.burst(T.x, T.y - 0.3, [PO.gold, PO.pale, PO.pk], big ? 12 : 8, { spd: 90, up: 30, life: 0.5, size: 2 });
    } });
}
po('w_po', false); po('w_po_x', true);

// ───────── 타이렁 · 눈표범이 크게 뛰어 적들 위를 건너고, 지나간 적마다 한 번씩 푸른 테의 발톱 자국, 마지막에 몸이 굳는다 ─────────
var TL = { fur: '#e8dcc8', sh: '#b8a890', spot: '#2a2420', deep: '#1a1410', cut: '#f4fbff', blue: '#4aa8ff', numb: '#9ab0d8' };
function leopard(g, s, run) {      // 옆모습 (앞이 +x): 앞다리는 앞으로, 뒷다리는 뒤로 뻗은 도약
  var k = sin(run) * 0.25;
  band(g, [[-16 * s, -1 * s], [-26 * s, -5 * s], [-34 * s, -2 * s], [-38 * s, -8 * s]], 2.6 * s, 1.6 * s, TL.deep, TL.fur, 0, 1);      // 긴 꼬리
  band(g, [[-12 * s, 2 * s], [-20 * s, 7 * s + k * 10], [-28 * s, 10 * s]], 2.8 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 뒷다리
  band(g, [[8 * s, 2 * s], [16 * s, 6 * s - k * 10], [24 * s, 6 * s]], 2.6 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 앞다리
  g.fillStyle = TL.deep; blob(g, -3 * s, 0, 17 * s, 6.6 * s); g.fill(); g.fillStyle = TL.fur; blob(g, -3 * s, 0, 15.6 * s, 5.4 * s); g.fill(); g.fillStyle = TL.sh; blob(g, -3 * s, 2.6 * s, 13 * s, 2.4 * s); g.fill();
  g.fillStyle = TL.deep; blob(g, 15 * s, -4 * s, 6.4 * s, 5.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, 15 * s, -4 * s, 5.2 * s, 4.2 * s); g.fill();
  g.fillStyle = TL.deep; g.beginPath(); g.moveTo(11 * s, -7 * s); g.lineTo(12.4 * s, -11 * s); g.lineTo(14.4 * s, -7.6 * s); g.fill(); g.fillRect(17.6 * s, -5.4 * s, 1.6 * s, 1.4 * s); g.fillRect(19.6 * s, -2.6 * s, 1.6 * s, 1.2 * s);
  [[-12, -2], [-7, 1.5], [-2, -2.4], [3, 1], [-15, 2], [7, -2]].forEach(function (q) { g.fillStyle = TL.spot; blob(g, q[0] * s, q[1] * s, 1.6 * s, 1.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, q[0] * s, q[1] * s, 0.7 * s, 0.5 * s); g.fill(); });      // 고리 얼룩
}
X.kind('tai_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var dx = (p.x1 - p.x) * 16, dy = (p.y1 - p.y) * 16, q = out(f / 0.8), a = f < 0.82 ? 1 : (1 - f) / 0.18, hop = sin(PI * q) * 26;
  g.globalAlpha = a; g.save(); g.translate(x + dx * q, y - 8 + dy * q - hop); if (dx < 0) g.scale(-1, 1); g.rotate((0.5 - q) * 0.5); leopard(g, p.big ? 1.25 : 1.05, V.calmN ? 0 : f * 18); g.restore();
  g.globalAlpha = 1;
} });
X.kind('tai_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.18), a = f < 0.45 ? 1 : (1 - f) / 0.55, Lc = (p.big ? 40 : 32) * k, j, P = [];
  for (j = 0; j <= 6; j++) P.push([-Lc / 2 + Lc * j / 6, sin(PI * j / 6) * -6]);
  frame(g, t[0], t[1] - 9, p.a, function () { band(g, P, 0.6, p.big ? 4.4 : 3.6, TL.blue, TL.cut, W, a); });
  if (p.numb && f > 0.3) { g.globalAlpha = (1 - f) * 0.9; g.fillStyle = TL.numb; for (j = 0; j < 5; j++) frame(g, t[0], t[1] - 9, j * 1.26 + 0.4, function () { g.beginPath(); g.moveTo(5, 0); g.lineTo(9, -2); g.lineTo(8, 1); g.lineTo(13, 0); g.lineTo(8, 2.6); g.lineTo(9, -0.4); g.closePath(); g.fill(); }); }
  g.globalAlpha = 1;
} });
function tailung(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.3, 0.44, 0.58, 0.85], w: [0.2, 0.2, 0.2, 0.4], k: big ? U.mi.tlx : U.mi.tl, desc: S.desc.replace('손끝으로 둘레 3칸 적에게 기공', '손끝으로 둘레 3칸 적을 네 번 할퀴어 모두 기공').replace('둘레 3칸 적에게 기공 230%', '둘레 3칸 적을 네 번 할퀴어 모두 기공 230%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tailung', own: 1,
    cast: function (c) { cast0(c, TL.blue, 'sink', B[0], 3); c.sfx('swoosh'); c.clawed = {}; var fx = c.cx + (c.cx - c.ux) * 0.6, fy = c.cy + (c.cy - c.uy) * 0.6; c.fx('tai_leap', { x: c.ux, y: c.uy, x1: fx, y1: fy, big: big, d: B[0] - 0.12, dur: B[3] - B[0] + 0.3 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y, j, u) { var id = u && u.id; if (!last && c.clawed[id]) return; c.clawed[id] = 1;
        c.fx('tai_claw', { x: x, y: y, tid: id, lx: x, ly: y, a: (hs(j, i) - 0.5) * 1.2, big: big, numb: last, dur: last ? 0.6 : 0.36 }); }, last ? 6 : 3);
      if (!last) { c.sfx('slash'); return; }
      c.boom('freeze').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.05).light(c.cx, c.cy, big ? 40 : 32, TL.numb, 0.7, 0.3);
    } });
}
tailung('w_tailung', false); tailung('w_tailung_x', true);

// ───────── 히메지마 교메이 · 굵은 고리의 쇠사슬 끝에서 검은 가시 철구와 손도끼가 번갈아 날아가고, 마지막에 둘이 부딪힌다 (각성은 쇠에 붉은 금이 달아오른다) ─────────
var GY = { iron: '#2e2e38', dk: '#0e0e14', hi: '#8a8e9c', glint: '#d8dce8', ring: '#6a6a78', hot: '#ff4a1a', glow: '#ffb03a', wood: '#6a4228' };
X.kind('gyo_throw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), go = f < 0.45 ? out(f / 0.45) : 1 - 0.3 * u01((f - 0.6) / 0.4), D = A.D * go, a = f < 0.8 ? 1 : (1 - f) / 0.2, arc = (p.axe ? -1 : 1) * 14 * sin(PI * go), i, n = max(3, Math.floor(D / 7)), r = p.big ? 12.5 : 10.5;
  frame(g, x, y - 6, A.a, function () {
    for (i = 0; i <= n; i++) { var q = i / n, cx = D * q, cy = arc * sin(PI * q); g.globalAlpha = a; g.fillStyle = GY.dk; if (i % 2) { blob(g, cx, cy, 3.6, 2.2); g.fill(); g.fillStyle = GY.ring; blob(g, cx, cy, 2.6, 1.3); g.fill(); g.fillStyle = GY.dk; blob(g, cx, cy, 1.4, 0.5); g.fill(); } else { blob(g, cx, cy, 2.2, 3.4); g.fill(); g.fillStyle = GY.ring; blob(g, cx, cy, 1.2, 2.4); g.fill(); } }      // 굵은 고리가 엇갈려 이어진 사슬
    g.translate(D, arc * 0); g.rotate(V.calmN ? 0 : f * 14);
    if (p.axe) { g.fillStyle = GY.dk; g.fillRect(-10, -2, 13, 4); g.fillStyle = GY.wood; g.fillRect(-9, -1.2, 11, 2.4); g.fillStyle = GY.dk; g.beginPath(); g.moveTo(1, -2.6); g.quadraticCurveTo(12, -13, 15, 2); g.quadraticCurveTo(8, 5, 1, 3.6); g.closePath(); g.fill(); g.fillStyle = GY.iron; g.beginPath(); g.moveTo(2.4, -1.4); g.quadraticCurveTo(11, -10, 13.2, 1.6); g.quadraticCurveTo(7, 3, 2.4, 2.4); g.closePath(); g.fill(); g.fillStyle = p.big ? GY.hot : GY.glint; g.beginPath(); g.moveTo(9, -7.6); g.quadraticCurveTo(12.6, -4, 13.2, 1.6); g.lineTo(12, 1.4); g.quadraticCurveTo(11.2, -3.6, 8.2, -6.8); g.closePath(); g.fill(); return; }
    for (i = 0; i < 8; i++) { g.save(); g.rotate(i * PI / 4); g.fillStyle = GY.dk; g.beginPath(); g.moveTo(r - 1, -3); g.lineTo(r + 6.4, 0); g.lineTo(r - 1, 3); g.closePath(); g.fill(); g.fillStyle = GY.hi; g.beginPath(); g.moveTo(r, -1.4); g.lineTo(r + 4.4, 0); g.lineTo(r, 0.4); g.closePath(); g.fill(); g.restore(); }      // 쇠빛 가시
    g.fillStyle = GY.dk; blob(g, 0, 0, r + 1.4, r + 1.4); g.fill(); g.fillStyle = GY.iron; blob(g, 0, 0, r, r); g.fill(); g.fillStyle = GY.hi; blob(g, -r * 0.38, -r * 0.4, r * 0.3, r * 0.2); g.fill(); g.fillStyle = GY.glint; blob(g, -r * 0.45, -r * 0.48, r * 0.12, r * 0.08); g.fill();
    if (p.big) { g.globalAlpha = a * (0.7 + 0.3 * sin(f * 30)); g.fillStyle = GY.hot; [[-0.5, -0.1, 0.3], [0.1, 0.4, -0.6], [0.4, -0.5, 0.9]].forEach(function (q) { g.save(); g.rotate(q[2]); g.fillRect(q[0] * r, q[1] * r, r * 0.8, 1.2); g.restore(); }); }      // 달아오른 붉은 금
  });
  g.globalAlpha = 1;
} });
function gyomei(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gyomei', own: 1,
    cast: function (c) { cast0(c, big ? GY.hot : GY.ring, 'back', B[0], 4); c.sfx('hook'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      c.fx('gyo_throw', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, axe: i % 2 === 1, big: big, dur: last ? 0.55 : 0.4 });
      if (last) c.fx('gyo_throw', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, axe: true, big: big, dur: 0.55 });
      c.at(0.12, function () {
        c.sfx(last ? 'quakeHit' : 'slam').shake(last ? (big ? 0.42 : 0.3) : 0.14).light(T.x, T.y, last ? 40 : 22, big ? GY.hot : GY.glint, last ? 0.8 : 0.45, 0.2);
        c.burst(T.x, T.y - 0.3, big ? [GY.hot, GY.glow, GY.dk] : [GY.glint, W, GY.dk], last ? 12 : 4, { spd: last ? 120 : 70, up: 20, life: 0.4, size: 2 });
        if (last) { c.stop(big ? 0.08 : 0.06); c.fx('crack', { x: T.x, y: T.y + 0.3, r: big ? 28 : 22, n: 7, c: big ? GY.hot : GY.hi, dur: 2 }); c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 32 : 24, w: 3, c: big ? GY.glow : W, dur: 0.45 }); }
      });
    } });
}
gyomei('w_gyomei', false); gyomei('w_gyomei_x', true);

// ───────── 하루노 사쿠라 · 주먹에 차크라를 모아 땅을 내리치면, 땅이 들려 바위판이 사방으로 솟고 꽃잎이 날린다 (각성은 초록 무늬가 땅을 타고 번진다) ─────────
var SK = { pk: '#ff9ac0', grn: '#6ae88a', rock: '#9a8a74', rdk: '#4a3a2c', rhi: '#d8ccb4', skin: '#f2d6b0', w: '#fff4f8' };
X.kind('saku_slab', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.22), a = f < 0.45 ? 1 : (1 - f) / 0.55, i, an, r, h, w, n = p.lean ? 5 : p.n;
  for (i = 0; i < n; i++) {
    an = i * PI * 2 / n + hs(i, p.sd) * 0.4; r = (10 + hs(i + 3, p.sd) * p.r) * e; h = (8 + hs(i + 6, p.sd) * 12) * e * (p.big ? 1.3 : 1); w = 5 + hs(i + 9, p.sd) * 4;
    var bx = x + cos(an) * r, by = y + 2 + sin(an) * r * 0.5, tilt = cos(an) * 5;
    g.globalAlpha = a; g.fillStyle = SK.rdk; g.beginPath(); g.moveTo(bx - w - 1, by + 1); g.lineTo(bx - w * 0.6 + tilt, by - h - 1); g.lineTo(bx + w * 0.7 + tilt, by - h + 2); g.lineTo(bx + w + 1, by + 1); g.closePath(); g.fill();
    g.fillStyle = SK.rock; g.beginPath(); g.moveTo(bx - w, by); g.lineTo(bx - w * 0.55 + tilt, by - h); g.lineTo(bx + w * 0.6 + tilt, by - h + 2.4); g.lineTo(bx + w, by); g.closePath(); g.fill();
    g.fillStyle = SK.rhi; g.fillRect(bx - w * 0.5 + tilt, by - h + 0.6, w * 0.9, 1.4);
  }
  if (p.big) { g.globalAlpha = a * 0.8; g.fillStyle = SK.grn; for (i = 0; i < 8; i++) frame(g, x, y + 2, i * PI / 4 + 0.2, function () { g.scale(1, 0.5); lens(g, 6, p.r * 1.7 * e, 1.4); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('saku_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var drop = out(f / 0.25), a = f < 0.4 ? 1 : (1 - f) / 0.6, i;
  frame(g, x, y - 8 - 34 * (1 - drop), PI / 2, function () { fist(g, p.big ? 2.2 : 1.8, SK.skin, '#5a2a1e', a, SK.grn); });
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var q = (f + hs(i, p.sd)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = i % 3 ? SK.pk : SK.w; frame(g, x + (hs(i + 4, p.sd) - 0.5) * 60, y - 20 - q * 20 + (hs(i + 8, p.sd) - 0.5) * 20, q * 6 + i, function () { lens(g, -5, 5, 2.6); g.fill(); }); }
  g.globalAlpha = 1;
} });
function sakura(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sakura', own: 1,
    cast: function (c) { cast0(c, SK.grn, 'hop', 0.3, big ? 6 : 5); c.sfx('charge'); c.light(c.ux, c.uy - 0.5, 26, SK.grn, 0.55, 0.3); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('saku_slab', { x: T.x, y: T.y, r: big ? 36 : 26, n: big ? 11 : 8, big: big, lean: c.lite, dur: 0.9 });
      c.fx('saku_fist', { x: T.x, y: T.y, big: big, lean: c.lite, dur: 0.9 });
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 34, SK.grn, 0.75, 0.3);
      c.fx('crack', { x: T.x, y: T.y + 0.3, r: big ? 34 : 26, n: 8, c: SK.grn, dur: 2.2 });
      c.burst(T.x, T.y, [SK.rock, SK.rdk, SK.pk], big ? 14 : 10, { spd: 70, up: 70, life: 0.65, grav: 160, size: 2 });
    } });
}
sakura('w_sakura', false); sakura('w_sakura_x', true);

// ───────── 이소룡 · 얼굴 없이 빠르기와 멈춤으로: 번개 같은 발차기 넷, 숨을 멈춘 틈, 1인치 주먹에 물결이 퍼진다 ─────────
var BL = { y: '#ffd23a', blk: '#16141a', w: '#fffbe8', water: '#8ad8ff', deep: '#2a6ab8' };
X.kind('bl_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.12), a = f < 0.3 ? 1 : (1 - f) / 0.7;
  frame(g, t[0], t[1] - 6 + p.h, p.a, function () { g.save(); g.translate(-10, 0); g.scale(1, 0.55); U.moon(g, 28 * k, 5.4, BL.blk, BL.y, BL.y, a); g.restore(); g.globalAlpha = a; g.fillStyle = BL.w; g.fillRect(4, -0.5, 10 * k, 1); });
  g.globalAlpha = 1;
} });
X.kind('bl_inch', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), push = out(f / 0.08), a = f < 0.5 ? 1 : (1 - f) / 0.5, i, e;
  frame(g, t[0] - p.s * (12 - 4 * push), t[1] - 8, p.s < 0 ? PI : 0, function () { fist(g, 1.1, '#f2d6b0', BL.blk, f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7); });      // 겨우 한 뼘 움직이는 주먹
  for (i = 0; i < 4; i++) {      // 맞은 자리 뒤로 퍼지는 물결
    e = u01((f - 0.04 - i * 0.08) / 0.6); if (e <= 0 || e >= 1) continue;
    var R = (p.big ? 70 : 54) * out(e), P = [], k;
    for (k = 0; k <= 16; k++) P.push([t[0] + p.s * R * 0.25 + cos(k * PI / 8) * R * 0.6, t[1] + 2 + sin(k * PI / 8) * R * 0.28]);
    band(g, P, 2.2 * (1 - e) + 0.6, 2.2 * (1 - e) + 0.6, BL.deep, BL.water, BL.w, a * (1 - e));
  }
  e = u01((f - 0.05) / 0.5); if (e > 0 && e < 1) for (i = 0; i < (p.lean ? 4 : 7); i++) {      // 뒤로 솟는 물보라 왕관
    var sx = t[0] + p.s * (10 + i * 2.4), h = (p.big ? 30 : 22) * sin(PI * e) * (0.6 + hs(i, p.sd) * 0.6);
    frame(g, sx, t[1] - 2, -PI / 2 + p.s * (i - 3) * 0.22, function () { band(g, [[0, 0], [h * 0.5, 0], [h, 0]], 2.4, 0.6, BL.deep, BL.water, BL.w, a * (1 - e * 0.5)); });
  }
  g.globalAlpha = 1;
} });
function brucelee(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'brucelee', own: 1,
    cast: function (c) { cast0(c, BL.y, 'sink', B[0], 2); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!last) {
        c.fx('bl_kick', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, a: c.a0 + (i % 2 ? 0.5 : -0.5), h: i % 2 ? -8 : 2, dur: 0.25 });
        c.sfx('kick').light(T.x, T.y, 18, BL.y, 0.4, 0.08); if (!c.calm) c.lunge(c.dx, c.dy);
        if (i === n - 1) c.at(0.05, function () { c.dim(B[n] - B[n - 1] + 0.3); });      // 멈춘다
        return;
      }
      c.fx('bl_inch', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, s: c.s0, big: big, dur: big ? 1 : 0.85 });
      c.boom('punch').shake(big ? 0.4 : 0.28).stop(big ? 0.09 : 0.07).light(T.x, T.y, big ? 40 : 32, BL.water, 0.75, 0.3);
      c.spray(T.x, T.y - 0.2, [BL.water, BL.w, BL.deep], big ? 12 : 8, c.ang, 0.4, { spd: 130, up: 20, life: 0.45, size: 2 });
    } });
}
brucelee('w_brucelee', false); brucelee('w_brucelee_x', true);
})();
