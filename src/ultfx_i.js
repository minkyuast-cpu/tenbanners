// 명품 필살기 (i): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   주먹이 아닌 것이 많은 열 사람. 서로 멀게:
//   상디 = 불붙은 다리가 둘레를 휘감는 돌려차기, 네즈코 = 분홍 불꽃이 피었다 터지고 걷어차기, 록 리 = 붕대가 풀리며 하늘로 차올렸다 내리꽂기,
//   진모리 = 앞으로 크게 도는 초승달 뒤돌려차기, 샹치 = 열 개의 고리가 돌다가 사방으로 날아갔다 돌아온다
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
U.mi = { sj: 1.15, sjx: 1.12, nz: 1.11, nzx: 1.09, mo: 1, mox: 1.03, sc: 1.06, scx: 1.04 };      // 박자로 나눈 기술의 보탬 (tools/skdmg.js 로 잰다)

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

// ───────── 네즈코 · 땅에 분홍 불꽃이 송이송이 피었다가 한꺼번에 터지고, 그 한가운데서 크게 걷어찬다 (각성은 불꽃이 더 크고 덩굴처럼 번진다) ─────────
var NZ = { pk: '#ff5aa8', hot: '#ffc8e8', deep: '#8a1a5a', kimono: '#ff8ab8', bamboo: '#5aa84a' };
function flame(g, x, y, h, w, c1, c2, sw) { g.fillStyle = c1; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.9, y - h * 0.5, x + sw, y - h); g.quadraticCurveTo(x + w * 0.9, y - h * 0.5, x + w, y); g.closePath(); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(x - w * 0.45, y); g.quadraticCurveTo(x - w * 0.4, y - h * 0.3, x + sw * 0.6, y - h * 0.62); g.quadraticCurveTo(x + w * 0.4, y - h * 0.3, x + w * 0.45, y); g.closePath(); g.fill(); }
X.kind('nezuko_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, n = p.lean ? 5 : p.n, a = X.env(f, 0.05, 0.25), grow = out(f / 0.45), pop = u01((f - 0.5) / 0.5), an, r, fx, fy, h;
  for (i = 0; i < n; i++) {
    an = i * PI * 2 / n + hs(i, p.sd) * 0.5; r = p.r * (0.5 + hs(i + 5, p.sd) * 0.6); fx = x + cos(an) * r * (1 + pop * 0.3); fy = y + 2 + sin(an) * r * 0.55;
    h = (8 + hs(i + 9, p.sd) * 8) * (p.big ? 1.4 : 1) * grow * (1 + pop * 1.4); g.globalAlpha = a * (1 - pop * 0.6);
    flame(g, fx, fy, h, h * 0.42, NZ.pk, NZ.hot, V.calmN ? 0 : sin(f * 18 + i) * h * 0.15);
  }
  g.globalAlpha = 1;
} });
X.kind('nezuko_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), a = f < 0.5 ? 1 : (1 - f) / 0.5, R = p.big ? 34 : 26;
  frame(g, x, y - 6, p.a, function () {
    g.save(); g.scale(1, 0.85); U.moon(g, R * e, p.big ? 9 : 7, NZ.hot, NZ.pk, NZ.deep, a); g.restore();
    g.globalAlpha = a; g.fillStyle = NZ.kimono; g.fillRect(0, -2.6, R * e * 0.8, 5.2); g.fillStyle = '#f2d6b0'; blob(g, R * e * 0.8, 0, 3.4, 2.6); g.fill();
  });
  g.globalAlpha = 1;
} });
function nezuko(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.4, 0.8], w: [0.4, 0.6], k: big ? U.mi.nzx : U.mi.nz, desc: S.desc.replace('뿌리고 걷어차 둘레 2칸 적에게 기공', '뿌려 꽃처럼 터뜨리고 걷어차 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '분홍 불꽃이 터지고 걷어차 둘레 2칸 적에게 모두 기공 260%') });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nezuko', own: 1,
    cast: function (c) { cast0(c, NZ.pk, 'sink', B[0], 3); c.sfx('fire'); c.fx('nezuko_bloom', { x: c.ux, y: c.uy, r: big ? 40 : 30, n: big ? 10 : 7, big: big, lean: c.lite, dur: B[1] + 0.2 }); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, [NZ.pk, NZ.hot, W], last ? 5 : 3, { spd: 60, up: 26, life: 0.4, size: 2 }); }, 6);
      if (!last) { c.boom('fire').shake(0.16).light(c.o[0], c.o[1], 30, NZ.pk, 0.6, 0.2); return; }
      if (!c.calm) c.pose('hop', 0.25, 5).lunge(c.dx, c.dy);
      c.fx('nezuko_kick', { x: c.o[0], y: c.o[1], a: c.a0, big: big, dur: 0.5 });
      c.boom('kick').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(c.o[0], c.o[1], big ? 40 : 32, NZ.hot, 0.75, 0.3);
      c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 36 : 28, w: 3, c: NZ.pk, dur: 0.45 });
    } });
}
nezuko('w_nezuko', false); nezuko('w_nezuko_x', true);

// ───────── 록 리 · 붕대가 풀려 감기고, 적을 하늘로 차올렸다가 함께 내리꽂는다 (각성은 문을 열어 붉은 김과 초록 잔상) ─────────
var RL = { grn: '#3aa84a', deep: '#14401a', band: '#f4ecd8', bdk: '#a89a7a', red: '#ff5a3a', steam: '#ffd0c0' };
X.kind('lee_lotus', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), up = f < 0.45 ? out(f / 0.45) : 1 - out((f - 0.45) / 0.2), h = (p.big ? 40 : 30) * u01(up), a = f < 0.85 ? 1 : (1 - f) / 0.15, i, P = [], q, kk = u01(f / 0.25), cg = p.big ? RL.red : RL.grn;
  if (f < 0.4) frame(g, t[0], t[1] - 2, -PI / 2, function () { g.save(); g.scale(1, 0.8); U.moon(g, 16 + kk * 12, p.big ? 7 : 5.5, W, cg, cg, a * (1 - f / 0.4)); g.restore();      // 아래에서 위로 차올리는 초승달과 다리
    g.globalAlpha = a; g.fillStyle = RL.deep; lens(g, -4, 20 * kk + 4, 4.4); g.fill(); g.fillStyle = RL.grn; lens(g, -3, 20 * kk + 2, 3.2); g.fill(); g.fillStyle = '#ff8a2a'; g.fillRect(20 * kk - 6, -3.4, 4, 6.8); g.fillStyle = RL.band; blob(g, 20 * kk + 3, 0, 3.6, 3); g.fill(); });
  for (i = 0; i <= 14; i++) { q = i / 14; P.push([t[0] + cos(q * PI * 5 + f * 12) * (9 - q * 3), t[1] - 4 - h - q * 16 + sin(q * PI * 5 + f * 12) * 3.4]); }
  band(g, P, 1.6, 3, RL.bdk, RL.band, 0, a * (f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3));      // 들어 올린 적을 감는 붕대
  if (f > 0.5 && f < 0.75) frame(g, t[0], t[1] - 4 - h - 10, PI / 2, function () { g.globalAlpha = 1 - (f - 0.5) / 0.25; g.fillStyle = cg; lens(g, 0, h + 14, 5); g.fill(); g.fillStyle = W; lens(g, 4, h + 10, 1.6); g.fill(); });      // 함께 내리꽂는 줄
  g.globalAlpha = 1;
} });
function lee(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rocklee', own: 1,
    cast: function (c) { cast0(c, big ? RL.red : RL.grn, 'sink', 0.3, 3); c.sfx('swoosh'); if (big) c.burst(c.ux, c.uy - 0.5, [RL.red, RL.steam, W], 8, { spd: 24, up: 46, life: 0.6, size: 2 }); },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { var d = k * 0.12; c.fx('lee_lotus', { x: x, y: y, tid: u && u.id, lx: x, ly: y, big: big, d: d, dur: 0.85 });
        c.at(d, function () { c.sfx('kick'); c.ghost(0, 0, big ? RL.red : RL.grn, 0.25, 0.4); });
        c.at(d + 0.6, function () { c.sfx('slam').shake(big ? 0.32 : 0.22).light(x, y, 30, big ? RL.red : RL.grn, 0.65, 0.2); c.fx('crack', { x: x, y: y + 0.3, r: big ? 18 : 14, n: 5, c: big ? RL.red : RL.grn, dur: 1.2 }); c.burst(x, y, ['#8a7a5a', RL.band, W], 5, { spd: 50, up: 40, life: 0.5, grav: 150, size: 2 }); });
        k++; }, 3);
      if (big) c.at(0.75, function () { c.boom('quakeHit').stop(0.08); });
    } });
}
lee('w_rocklee', false); lee('w_rocklee_x', true);

// ───────── 진모리 · 몸을 한 바퀴 돌려 앞으로 큰 초승달을 그리는 뒤돌려차기 (각성은 다시 솟아 하늘에서 내려찍는다) ─────────
var MO = { w: '#f4f8ff', bl: '#3a6ad8', deep: '#16245a', red: '#d8342c', skin: '#f2d6b0', cloud: '#e8eef8' };
X.kind('mori_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.28), a = f < 0.5 ? 1 : (1 - f) / 0.5, R = p.down ? 30 : (p.big ? 40 : 34), i;
  frame(g, x, y - (p.down ? 18 : 6), p.down ? PI / 2 : p.a, function () {
    if (!p.down) g.translate(R * 0.75, 0);      // 앞에 그린다
    for (i = 2; i >= 0; i--) { g.save(); g.translate(-i * 6, 0); g.scale(1, p.down ? 0.7 : 1); U.moon(g, R * e * (1 - i * 0.12), p.big ? 9 : 7, i ? MO.bl : MO.w, i ? MO.deep : MO.bl, MO.bl, a * (1 - i * 0.25)); g.restore(); }
    g.globalAlpha = a; g.fillStyle = MO.deep; g.fillRect(0, -3, R * e * 0.85, 6); g.fillStyle = MO.skin; blob(g, R * e * 0.9, 0, 4, 3); g.fill();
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
      c.fx('mori_kick', { x: down ? T.x : c.o[0], y: down ? T.y : c.o[1], a: c.a0, big: big, down: down, dur: 0.5 });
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
})();
