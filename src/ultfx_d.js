// 명품 필살기 (d): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   주먹 열 사람. 주먹의 크기, 수, 방향, 멈춤이 저마다 다르다:
//   루피 = 늘어나는 팔의 주먹 비, 나루토 = 분신이 사방에서 달려들고 회오리 구슬, 손오공 = 늘어나는 여의봉 한 바퀴,
//   사이타마 = 오래 조용하다가 단 한 방, 올마이트 = 앞으로 터지는 큰 바람,
//   죠타로 = 푸른 투사의 쉴 새 없는 작은 주먹, 네테로 = 하늘에서 내려오는 큰 손, 아카자 = 눈꽃 나침반에서 뻗는 곧은 주먹,
//   이타도리 = 한 박자 늦게 한 번 더 닿는 주먹과 검은 섬광, 가로우 = 흐르는 물처럼 감아 돌리다 바위를 부수는 손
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
U.m.am = 1;      // 올마이트 각성: 두 번 나눠 때려도 옛 한 방과 같다 (tools/skdmg.js: 허수아비 1.01 · live 는 아래 줄)

// ───────── 루피 · 고무고무 개틀링: 늘어나는 팔이 겹겹이 오가고, 막타는 큰 주먹 하나 (각성은 불붙은 주먹) ─────────
var LF = { skin: '#f6bd92', rim: '#7a3a2a', red: '#d8402f', fire: '#ff8a2a', hot: '#ffe27a' };
X.kind('luffy_gat', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), n = p.lean ? 4 : p.n, a = X.env(f, 0.05, 0.15), i, q, e, z, L;
  frame(g, x, y - 6, A.a, function () {
    for (i = 0; i < n; i++) {
      q = (f * p.rate + hs(i, p.sd)) % 1; e = V.calmN ? 0.8 : sin(PI * q); z = (hs(i + 9, p.sd) - 0.5) * 16; L = 6 + (A.D - 4) * e;
      g.save(); g.translate(0, z * e); g.globalAlpha = a * 0.8; g.fillStyle = LF.skin; lens(g, 2, L, 1.5); g.fill();
      g.translate(L, 0); fist(g, 0.62, LF.skin, LF.rim, a * (0.5 + e * 0.5)); g.restore();
    }
  });
  g.globalAlpha = 1;
} });
X.kind('luffy_big', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), e = f < 0.35 ? out(f / 0.35) : 1 - u01((f - 0.6) / 0.4), L = 6 + A.D * e, a = X.env(f, 0.02, 0.2), s = p.big ? 1.9 : 1.45, k;
  frame(g, x, y - 6, A.a, function () {
    g.globalAlpha = a; g.fillStyle = LF.rim; lens(g, 0, L, 3.4); g.fill(); g.fillStyle = LF.skin; lens(g, 1, L - 1, 2.4); g.fill();
    g.fillStyle = LF.red; g.fillRect(0, -3.2, 6, 6.4);
    g.translate(L, 0);
    if (p.big) for (k = 0; k < 5; k++) { g.globalAlpha = a * (0.9 - k * 0.15); g.fillStyle = k % 2 ? LF.fire : LF.hot; g.save(); g.rotate((hs(k, p.sd) - 0.5) * 0.7 + PI); lens(g, 4, 22 + k * 6 + (V.calmN ? 0 : sin(f * 40 + k) * 3), 5.5 - k * 0.7); g.fill(); g.restore(); }
    fist(g, s, p.big ? '#ffb070' : LF.skin, LF.rim, a, p.big ? LF.fire : W);
  });
  g.globalAlpha = 1;
} });
function luffy(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'luffy', own: 1,
    cast: function (c) { cast0(c, LF.red, 'back', B[0] + 0.05, big ? 5 : 3); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) c.fx('luffy_gat', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, n: big ? 9 : 7, rate: big ? 7 : 6, lean: c.lite, dur: B[n] - B[0] + 0.02 });
      if (!last) { c.sfx('punch').light(T.x, T.y, 20, LF.skin, 0.4, 0.1); c.burst(T.x, T.y - 0.3, [LF.skin, W, LF.red], 3, { spd: 60, up: 12, life: 0.25, size: 2 }); if (!c.calm) c.lunge(c.dx, c.dy); return; }
      if (!c.calm) c.pose('back', 0.16, 6).lunge(c.dx, c.dy);
      c.fx('luffy_big', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, big: big, dur: big ? 0.6 : 0.45 });
      c.boom(big ? 'fireRoar' : 'punch').shake(big ? 0.4 : 0.24).stop(big ? 0.08 : 0.05).light(T.x, T.y, big ? 42 : 32, big ? LF.fire : W, 0.75, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 26 : 18, w: 3, c: big ? LF.fire : W, dur: 0.5 });
      c.spray(T.x, T.y - 0.2, big ? [LF.fire, LF.hot, K] : [W, LF.skin], big ? 14 : 8, c.ang, 0.5, { spd: 140, up: 20, life: 0.45, size: 2 });
      if (big) c.fx('stain', { x: T.x, y: T.y + 0.2, r: 14, c: '#3a2018', dur: 2 });
    } });
}
luffy('w_luffy', false); luffy('w_luffy_x', true);

// ───────── 나루토 · 분신이 사방에서 달려들고, 한가운데에 회오리 구슬 (각성은 바람 칼날이 도는 구슬) ─────────
var NR = { or: '#ff9a2a', bk: '#22222c', hair: '#ffe14a', sky: '#7ad8ff', deep: '#2f6ab8', smoke: '#f2f0ea' };
X.kind('naruto_clone', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, an, q, r, px, py, a = X.env(f, 0.04, 0.2);
  for (i = 0; i < p.n; i++) {
    an = p.a + PI + (i - (p.n - 1) / 2) * 0.9; q = u01(f * 2.2 - i * 0.06); r = 34 - 30 * out(q); px = x + cos(an) * r; py = y - 6 + sin(an) * r * 0.6;
    if (q < 1) { g.globalAlpha = a; g.fillStyle = NR.or; blob(g, px, py + 2, 3.2, 4.4); g.fill(); g.fillStyle = NR.bk; g.fillRect(px - 3, py + 1, 6, 1.5);
      g.fillStyle = NR.hair; blob(g, px, py - 4, 3, 2.6); g.fill(); g.fillRect(px - 3.6, py - 7, 1.4, 2.6); g.fillRect(px + 2.2, py - 7, 1.4, 2.6); g.fillRect(px - 0.7, py - 8, 1.4, 2.6); }
    else puff(g, px, py, 4 + (f - 0.45) * 10, NR.smoke, a * (1 - u01((f - 0.45) * 2)));
  }
  g.globalAlpha = 1;
} });
X.kind('naruto_ball', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var grow = out(f / 0.4), r = (p.big ? 13 : 10) * grow, bang = u01((f - 0.55) / 0.45), sp = V.calmN ? 0 : f * 30, i, a = f < 0.55 ? 1 : 1 - bang;
  frame(g, x + p.s * 8, y - 8, 0, function () {
    if (p.big) for (i = 0; i < 4; i++) { g.save(); g.rotate(sp * 0.6 + i * PI / 2); g.globalAlpha = a * 0.85; g.fillStyle = W; g.beginPath(); g.moveTo(r * 0.6, -2); g.quadraticCurveTo(r * 2.2, -r * 0.6, r * 2.8 * grow, r * 0.2); g.quadraticCurveTo(r * 1.6, 0, r * 0.6, 2); g.fill(); g.restore(); }
    g.globalAlpha = a * 0.3; g.fillStyle = NR.sky; blob(g, 0, 0, r * 1.6 + bang * 26, r * 1.6 + bang * 20); g.fill();
    g.globalAlpha = a; g.fillStyle = NR.deep; blob(g, 0, 0, r, r); g.fill(); g.fillStyle = NR.sky; blob(g, 0, 0, r * 0.82, r * 0.82); g.fill();
    for (i = 0; i < 3; i++) { g.save(); g.rotate(sp + i * 2.1); g.fillStyle = i ? W : NR.deep; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.9, -r * 0.5, r * 0.75, r * 0.35); g.quadraticCurveTo(r * 0.5, 0, 0, 0); g.fill(); g.restore(); }
    g.fillStyle = W; blob(g, 0, 0, r * 0.25, r * 0.25); g.fill();
  });
  g.globalAlpha = 1;
} });
function naruto(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'naruto', own: 1,
    cast: function (c) { cast0(c, NR.or, 'rise', B[0] + 0.1, big ? 4 : 3); c.sfx('swoosh'); },
    beat: function (c, i) {
      if (i === 0) {
        c.fx('naruto_clone', { x: c.o[0], y: c.o[1], a: c.a0, n: big ? 5 : 4, dur: 0.85 });
        c.at(0.4, function () { c.sfx('punch').shake(0.12); c.hits(function (x, y) { c.burst(x, y - 0.3, [NR.or, NR.smoke, NR.hair], 3, { spd: 50, up: 18, life: 0.3, size: 2 }); }, 6); });
        c.at(0.5, function () { c.fx('naruto_ball', { x: c.o[0], y: c.o[1], s: c.s0, big: big, dur: B[1] - B[0] - 0.4 + 0.45 }); c.light(c.o[0], c.o[1] - 0.5, 26, NR.sky, 0.55, 0.5).sfx('charge'); });
        return;
      }
      c.boom(big ? 'wind' : 'water').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 44 : 34, NR.sky, 0.8, 0.35);
      c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 40 : 30, w: 3, c: NR.sky, dur: 0.55 });
      if (big) c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 4, r: 30, w: 2, c: W, dur: 0.45, d: 0.08 });
      c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: big ? 28 : 20, n: 6, c: NR.sky, dur: 1.8 });
      c.hits(function (x, y) { c.burst(x, y - 0.2, [NR.sky, W, NR.deep], big ? 5 : 3, { spd: 90, up: 20, life: 0.4, size: 2 }); }, 6);
    } });
}
naruto('w_naruto', false); naruto('w_naruto_x', true);

// ───────── 손오공 · 늘어나는 여의봉: 길게 뻗어 한 바퀴 휘두르고, 털을 불어 분신 (각성은 봉이 하늘에서 커져 내려찍는다) ─────────
var WK = { gold: '#ffd24a', deep: '#a86a1c', red: '#d8342c', cloud: '#fff4d8' };
X.kind('wukong_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var grow = out(f / 0.22), sw = u01((f - 0.15) / 0.45), L = (p.big ? 58 : 44) * grow, an = p.a - 1.2 + sw * PI * 2.2, a = X.env(f, 0.03, 0.18), i, k;
  if (sw > 0 && sw < 1) for (i = 0; i < 2; i++) {      // 휘두른 자리의 금빛 부채꼴 (바깥은 옅고 안쪽은 진하다)
    k = i ? 0.45 : 1.1; g.globalAlpha = a * (i ? 0.5 : 0.22); g.fillStyle = i ? WK.gold : WK.cloud;
    g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + cos(an - k) * L, y - 6 + sin(an - k) * L * 0.7); g.quadraticCurveTo(x + cos(an - k / 2) * L * 1.12, y - 6 + sin(an - k / 2) * L * 0.78, x + cos(an) * L, y - 6 + sin(an) * L * 0.7); g.closePath(); g.fill();
  }
  frame(g, x, y - 6, an, function () {
    g.globalAlpha = a; g.fillStyle = WK.deep; g.fillRect(-6, -3.4, L + 6, 6.8); g.fillStyle = WK.gold; g.fillRect(-5, -2.4, L + 4, 4.8);
    g.fillStyle = WK.red; g.fillRect(-8, -4, 6, 8); g.fillRect(L - 4, -4, 7, 8); g.fillStyle = W; g.fillRect(-4, -1.6, L, 1);
  });
  g.globalAlpha = 1;
} });
X.kind('wukong_slam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var drop = out(f / 0.3), h = 90 * (1 - drop), a = X.env(f, 0.02, 0.25);
  g.globalAlpha = a; g.fillStyle = WK.deep; g.fillRect(x - 7, y - 120 - h, 14, 116); g.fillStyle = WK.gold; g.fillRect(x - 5.5, y - 120 - h, 11, 114);
  g.fillStyle = WK.red; g.fillRect(x - 8, y - 12 - h, 16, 9); g.fillStyle = W; g.fillRect(x - 3, y - 120 - h, 2, 110);
  g.globalAlpha = 1;
} });
function wukong(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sunwukong', own: 1,
    cast: function (c) { cast0(c, WK.gold, 'spin', 0.4, big ? 5 : 3); c.sfx('swoosh'); c.light(c.ux, c.uy - 0.5, 28, WK.gold, 0.5, 0.4); },
    beat: function (c) {
      c.fx('wukong_staff', { x: c.o[0], y: c.o[1], a: c.a0, big: big, dur: 0.9 });
      c.at(0.2, function () { c.boom('whirl').shake(big ? 0.18 : 0.14).light(c.o[0], c.o[1], 32, WK.gold, 0.7, 0.3); c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 34 : 26, w: 3, c: WK.gold, dur: 0.5 }); c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: 22, n: 6, c: WK.gold, dur: 1.8 }); c.hits(function (x, y) { c.burst(x, y - 0.3, [WK.gold, W, WK.red], 4, { spd: 80, up: 18, life: 0.35, size: 2 }); }, 6); });
      c.at(0.65, function () {      // 털을 불면 작은 분신이 구름에서 나온다
        [-1, 1, 0].slice(0, big ? 3 : 2).forEach(function (s, k) { var px = c.o[0] + s * 1.1, py = c.o[1] + (k === 2 ? -1 : 0.6); c.burst(px, py - 0.3, [WK.cloud, WK.gold, W], 5, { spd: 30, up: 24, life: 0.5, size: 2 }); c.ring(px, py, 10, WK.gold, { dur: 0.35 }); });
        c.sfx('star');
      });
      if (big) c.at(0.95, function () {
        var T = tgt(c); c.fx('wukong_slam', { x: T.x, y: T.y, dur: 0.6 });
        c.at(0.22, function () { c.boom('quakeHit').shake(0.45).stop(0.08).light(T.x, T.y, 40, WK.gold, 0.8, 0.3); c.fx('crack', { x: T.x, y: T.y + 0.3, r: 26, n: 7, c: WK.gold, dur: 2 }); c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 6, r: 34, w: 3, c: WK.cloud, dur: 0.5 }); c.burst(T.x, T.y, ['#8a7a5a', WK.gold, W], 10, { spd: 60, up: 60, life: 0.6, grav: 150, size: 2 }); });
      });
    } });
}
wukong('w_sunwukong', false); wukong('w_sunwukong_x', true);

// ───────── 사이타마 · 오래 조용하다. 땀 한 방울. 그리고 단 한 방 (각성은 뒤의 하늘까지 갈라진다) ─────────
var ST = { suit: '#ffe45c', glove: '#d8342c', cape: '#f4f0e8', sky: '#c8d4e8', cloud: '#e8ecf4' };
X.kind('saita_wait', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01((f - 0.35) / 0.3), a = X.env(f, 0.1, 0.1), e;
  if (q > 0 && q < 1) { g.globalAlpha = a * sin(PI * q); g.fillStyle = '#8ad0ff'; blob(g, x + p.s * 6, y - 18 + q * 4, 1.4, 2); g.fill(); g.fillRect(x + p.s * 6 - 0.5, y - 21 + q * 4, 1, 1.6); }
  if (f > 0.72) { e = u01((f - 0.72) / 0.28); g.globalAlpha = a * e; g.fillStyle = W; g.fillRect(x + p.s * 2 - 4 * e, y - 11, 8 * e, 1); }
  g.globalAlpha = 1;
} });
X.kind('saita_hit', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var A = aim(V, p, x, y), L = p.big ? 260 : 170, k = out(f / 0.12), w = (p.big ? 9 : 6) * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x, y - 6, A.a, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = ST.sky; lens(g, 0, L * k, w * 3.2); g.fill();
    g.globalAlpha = a; g.fillStyle = W; lens(g, 2, L * k, w); g.fill(); g.fillStyle = ST.suit; lens(g, 4, L * k * 0.8, w * 0.4); g.fill();
    if (f < 0.4) { g.translate(A.D - 4, 0); fist(g, 2.2, ST.glove, '#6a1418', a * (1 - f / 0.4), W); }
  });
  g.globalAlpha = 1;
} });
X.kind('saita_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var gap = out(u01((f - 0.05) / 0.4)) * 40, a = X.env(f, 0.05, 0.35), top = y - 58, i, cx;
  g.globalAlpha = a * 0.9; g.fillStyle = ST.cloud;
  for (i = 0; i < 6; i++) { cx = x - 130 + i * 52; blob(g, cx + (cx < x ? -gap : gap), top + (i % 2) * 6, 30, 12); g.fill(); }
  g.globalAlpha = a * 0.8; g.fillStyle = '#7ab0ff'; g.fillRect(x - gap * 0.9, top - 14, gap * 1.8, 30);
  g.globalAlpha = 1;
} });
function saita(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 1.15 : 0.95], w: [1], desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'saita', own: 1,
    cast: function (c) { cast0(c, ST.cape, 'sink', 0.2, 1); c.fx('saita_wait', { x: c.ux, y: c.uy, s: c.s0, dur: B[0] }); },
    beat: function (c) {
      var T = tgt(c);
      if (!c.calm) c.lunge(c.dx, c.dy).ghost(-c.dx * 0.5, -c.dy * 0.5, ST.cape, 0.25, 0.4);
      c.fx('saita_hit', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, big: big, dur: big ? 0.9 : 0.65 });
      c.boom('punch').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(W, big ? 0.1 : 0.08).light(T.x, T.y, big ? 44 : 36, W, 0.85, 0.3);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 40 : 28, w: 4, c: W, dur: 0.5 });
      c.fx('crack', { x: T.x, y: T.y + 0.3, r: big ? 30 : 22, n: 7, c: ST.suit, dur: 2.2 });
      c.spray(T.x, T.y - 0.2, [W, ST.sky, '#8a8a96'], big ? 14 : 9, c.ang, 0.35, { spd: 170, up: 16, life: 0.5, size: 2 });
      if (big) { c.fx('saita_sky', { x: T.x, y: T.y, dur: 1.6 }); c.at(0.2, function () { c.sfx('wind'); }); }
    } });
}
saita('w_saita', false); saita('w_saita_x', true);

// ───────── 올마이트 · 김을 뿜으며 부풀고, 앞으로 큰 바람의 주먹 (각성은 하늘에서 한 번 더 내리꽂는다) ─────────
var AM = { blue: '#2f5fb8', red: '#d8342c', gold: '#f2c84a', wind: '#e4f2ff', skin: '#f2d6b0' };
X.kind('allm_wind', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f < 0.5 ? 1 : 1 - (f - 0.5) / 0.5, L = (p.big ? 150 : 110) * e, i, z, t, sp = V.calmN ? 0 : f * 10;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.28; g.fillStyle = AM.wind; g.beginPath(); g.moveTo(4, 0); g.quadraticCurveTo(L * 0.5, -L * 0.42, L, -L * 0.3); g.quadraticCurveTo(L * 1.08, 0, L, L * 0.3); g.quadraticCurveTo(L * 0.5, L * 0.42, 4, 0); g.fill();
    for (i = 0; i < 3; i++) { z = L * (0.4 + i * 0.25); g.save(); g.translate(z, 0); U.moon(g, max(2, z * 0.3), 3, W, AM.wind, AM.wind, a * (0.9 - i * 0.2)); g.restore(); }
    g.globalAlpha = a * 0.8; g.fillStyle = W; for (i = 0; i < 6; i++) { t = (hs(i, p.sd) + sp * 0.3) % 1; g.fillRect(L * t, (hs(i + 3, p.sd) - 0.5) * L * 0.5 * t, 14 * (1 - t) + 4, 1.2); }
    if (f < 0.35) { g.translate(10, 0); fist(g, p.big ? 1.6 : 1.3, AM.skin, '#7a4a2c', 1 - f / 0.35, AM.gold); }
  });
  g.globalAlpha = 1;
} });
X.kind('allm_down', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var drop = out(f / 0.35), h = 70 * (1 - drop), a = X.env(f, 0.02, 0.3);
  frame(g, x, y - 10 - h, PI / 2, function () { g.globalAlpha = a * 0.4; g.fillStyle = AM.wind; lens(g, -60, 6, 8); g.fill(); fist(g, 2, AM.skin, '#7a4a2c', a, AM.gold); });
  g.globalAlpha = 1;
} });
function allmight(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.6, 1.25], w: [0.4, 0.6], k: U.m.am, desc: '2칸 안의 적 하나를 앞에서 한 번, 하늘에서 한 번 내리쳐 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 남은 불씨를 다 쓴다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
  else U.combo(sid, { beats: [0.6], w: [1], desc: S.desc });
  var B = DS.SKILLS[sid].beats || [0], n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'allmight', own: 1,
    cast: function (c) {
      cast0(c, AM.gold, 'back', B[0], big ? 6 : 5); c.sfx('charge'); c.light(c.ux, c.uy - 0.5, 30, AM.gold, 0.55, B[0]);
      c.at(0.1, function () { c.burst(c.ux, c.uy - 0.6, [W, AM.wind], 6, { spd: 24, up: 40, life: 0.5, size: 2 }); });      // 김을 뿜으며 부푼다
    },
    beat: function (c, i) {
      var T = tgt(c);
      if (i === 0) {
        if (!c.calm) c.lunge(c.dx, c.dy);
        c.fx('allm_wind', { x: c.o[0], y: c.o[1], a: c.a0, big: big, dur: 0.8 });
        c.boom('wind').shake(0.3).stop(0.06).light(T.x, T.y, 36, W, 0.75, 0.3); if (!big) c.flash(W, 0.06);
        c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: 30, w: 3, c: AM.wind, dur: 0.5 });
        c.spray(T.x, T.y - 0.2, [W, AM.wind], 10, c.ang, 0.6, { spd: 160, up: 12, life: 0.45, size: 2 });
        if (!big) c.at(0.3, function () { c.streak(8, PI / 2 + 0.2, AM.wind, 0.7, 0.2); });      // 바람 뒤에 날씨가 바뀐다 (비)
        if (big) c.at(0.25, function () { if (!c.calm) c.pose('rise', B[n] - B[0] - 0.3, 6); c.fx('allm_down', { x: T.x, y: T.y, d: B[n] - B[0] - 0.5, dur: 0.75 }); });
        return;
      }
      c.boom('quakeHit').shake(0.45).stop(0.09).flash(AM.gold, 0.1).light(T.x, T.y, 44, AM.gold, 0.85, 0.35);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 6, r: 40, w: 4, c: W, dur: 0.55 }); c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: 30, w: 2, c: AM.gold, dur: 0.45, d: 0.08 });
      c.fx('crack', { x: T.x, y: T.y + 0.3, r: 30, n: 8, c: AM.gold, dur: 2.2 });
      c.burst(T.x, T.y, ['#8a7a5a', W, AM.gold], 12, { spd: 70, up: 60, life: 0.6, grav: 150, size: 2 });
    } });
}
allmight('w_allmight', false); allmight('w_allmight_x', true);
// ───────── 쿠죠 죠타로 · 곁의 푸른 투사가 쉴 새 없이 작은 주먹을 퍼붓는다 (각성은 시간이 멈춘 잿빛 속에서) ─────────
var JT = { st: '#7a6ae0', deep: '#1a1450', skin: '#d8d0ff', hot: '#ffe27a', grey: '#a8b0c8' };
X.kind('jotaro_ora', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.06, 0.2), n = p.lean ? 6 : p.n, i, q, an, r, s = p.s;
  if (p.stand) { g.globalAlpha = a * 0.5; g.fillStyle = JT.deep; blob(g, t[0] - s * 12, t[1] - 18, 8, 9); g.fill(); blob(g, t[0] - s * 12, t[1] - 31, 4.4, 4.8); g.fill();      // 맨 앞 적 곁에만 투사의 어깨와 머리
    g.globalAlpha = a * 0.75; g.fillStyle = JT.st; blob(g, t[0] - s * 12, t[1] - 18, 6.4, 7.2); g.fill(); blob(g, t[0] - s * 12, t[1] - 31, 3.4, 3.8); g.fill(); g.fillStyle = JT.hot; g.fillRect(t[0] - s * 12 - 2.4, t[1] - 32, 4.8, 1.2); }
  for (i = 0; i < n; i++) {
    q = (f * p.rate + hs(i, p.sd)) % 1; an = (hs(i + 7, p.sd) - 0.5) * 1.6 + (s < 0 ? PI : 0); r = 4 + 10 * (1 - sin(PI * q));
    frame(g, t[0] - cos(an) * r, t[1] - 8 - sin(an) * r, an, function () { fist(g, 0.72, JT.skin, JT.deep, a * (0.35 + 0.65 * sin(PI * q))); });
  }
  g.globalAlpha = 1;
} });
function jotaro(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jotaro', own: 1,
    cast: function (c) { cast0(c, JT.st, 'back', 0.3, big ? 4 : 3); c.sfx('swoosh'); if (big) { c.wash(JT.grey, 0.1, 1.1); c.ring(c.ux, c.uy, 26, JT.grey, { inv: 1, dur: 0.4 }); } },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { c.fx('jotaro_ora', { x: x, y: y, tid: u && u.id, lx: x, ly: y, s: c.s0, stand: !k, n: k ? (big ? 7 : 5) : (big ? 12 : 9), rate: big ? 9 : 7, lean: c.lite, d: k * 0.06, dur: big ? 0.95 : 0.75 }); k++; }, 5);
      c.sfx('punch'); [0.15, 0.3, 0.45, 0.6].forEach(function (d, j) { c.at(d, function () { c.sfx('punch'); c.hits(function (x, y) { c.burst(x, y - 0.4, [JT.skin, W, JT.st], 2, { spd: 60, up: 10, life: 0.2, size: 2 }); }, 5); if (j === 3) c.shake(big ? 0.3 : 0.2); }); });
      c.at(big ? 0.85 : 0.7, function () { c.boom('punch').stop(big ? 0.07 : 0.05); c.hits(function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: big ? 18 : 14, w: 3, c: JT.st, dur: 0.4 }); c.light(x, y, 24, JT.st, 0.6, 0.2); }, 5); });
    } });
}
jotaro('w_jotaro', false); jotaro('w_jotaro_x', true);

// ───────── 네테로 · 두 손을 모으면 뒤에 금빛 큰 형상, 하늘에서 큰 손바닥 둘과 큰 주먹 하나 (각성은 손이 더 크고 마지막에 빛기둥) ─────────
var NT = { gold: '#ffd24a', deep: '#a8701c', pale: '#fff4c8', robe: '#f4f0e8' };
function palm(g, s, a, fistOn) {
  g.globalAlpha = a * 0.3; g.fillStyle = NT.pale; blob(g, 0, 0, 9 * s, 8 * s); g.fill();
  g.globalAlpha = a; g.fillStyle = NT.deep; blob(g, 0, 0, 6.4 * s, 6 * s); g.fill(); g.fillStyle = NT.gold; blob(g, 0, 0, 5.6 * s, 5.2 * s); g.fill();
  if (fistOn) { g.fillStyle = NT.deep; [-3, 0, 3].forEach(function (k) { g.fillRect(-4 * s, k * s - 0.4 * s, 8 * s, 0.8 * s); }); return; }
  [-3.9, -1.3, 1.3, 3.9, -6.4].forEach(function (k, i) { var L = i === 4 ? 9 : i === 1 || i === 2 ? 12.5 : 11; g.save(); g.translate(i === 4 ? 0 : 3 * s, k * s); if (i === 4) g.rotate(-0.8); g.fillStyle = NT.deep; lens(g, 0, L * s, 1.5 * s); g.fill(); g.fillStyle = NT.gold; lens(g, 0.6 * s, (L - 0.8) * s, 1 * s); g.fill(); g.restore(); });      // 앞으로 뻗은 손가락 넷과 엄지
}
X.kind('netero_idol', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.25) * 0.5, up = out(f / 0.3), i, h = (p.big ? 56 : 44) * up;
  g.globalAlpha = a; g.fillStyle = NT.gold; blob(g, x - p.s * 4, y - h * 0.55, 13, h * 0.5); g.fill(); blob(g, x - p.s * 4, y - h - 6, 7, 7); g.fill();
  for (i = 0; i < (p.big ? 6 : 4); i++) { var an = -PI / 2 + (i - (p.big ? 2.5 : 1.5)) * 0.42; g.save(); g.translate(x - p.s * 4, y - h * 0.6); g.rotate(an); lens(g, 6, 22 + (p.big ? 8 : 4), 3); g.fill(); g.restore(); }
  g.globalAlpha = 1;
} });
X.kind('netero_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), drop = out(f / 0.3), sx = p.side * 40 * (1 - drop), sy = -60 * (1 - drop), a = f < 0.6 ? 1 : (1 - f) / 0.4;
  frame(g, t[0] + sx, t[1] - 10 + sy, Math.atan2(-sy || 1, -sx) + (p.fist ? 0 : PI), function () { palm(g, p.big ? 2.3 : 1.8, a, p.fist); });
  g.globalAlpha = 1;
} });
function netero(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'ali', own: 1,
    cast: function (c) { cast0(c, NT.gold, 'sink', B[1] - 0.1, 2); c.sfx('holy'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) { c.fx('netero_idol', { x: c.o[0], y: c.o[1], s: c.s0, big: big, dur: B[3] - B[0] + 0.5 }); c.light(c.o[0], c.o[1] - 1, 34, NT.gold, 0.6, B[1]); c.burst(c.o[0], c.o[1] - 0.6, [NT.gold, NT.pale], 6, { spd: 20, up: 30, life: 0.5, size: 2 }); return; }
      c.fx('netero_hand', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, side: i === 1 ? -1 : 1, fist: last, big: big || last, dur: last ? 0.6 : 0.4 });
      if (big && !last) c.fx('netero_hand', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, side: i === 1 ? 0.4 : -0.4, big: 0, d: 0.04, dur: 0.36 });
      c.at(0.1, function () {
        if (!last) { c.sfx('slam').shake(0.16).light(T.x, T.y, 26, NT.gold, 0.55, 0.15); c.burst(T.x, T.y - 0.3, [NT.gold, NT.pale, W], 4, { spd: 70, up: 16, life: 0.3, size: 2 }); return; }
        c.boom('quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.06).light(T.x, T.y, big ? 44 : 36, NT.gold, 0.85, 0.35);
        c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 6, r: big ? 38 : 28, w: 4, c: NT.gold, dur: 0.5 }); c.fx('crack', { x: T.x, y: T.y + 0.3, r: big ? 30 : 22, n: 7, c: NT.gold, dur: 2 });
        if (big) c.fx('column', { x: T.x, y: T.y, w: 12, h: 90, c: NT.pale, dur: 0.6 });
        c.burst(T.x, T.y, ['#8a7a5a', NT.gold, W], big ? 12 : 8, { spd: 60, up: 55, life: 0.55, grav: 150, size: 2 });
      });
    } });
}
netero('w_ali', false); netero('w_ali_x', true);

// ───────── 아카자 · 발밑에 눈꽃 나침반, 그 바늘을 따라 곧은 주먹이 네 번 뻗는다 (각성은 나침반이 크고 마지막에 눈꽃이 터진다) ─────────
var AK = { ice: '#8ae8ff', deep: '#2a5a9a', pink: '#ff7ab8', line: '#3a3aa8' };
X.kind('akaza_compass', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var r = (p.big ? 46 : 36) * out(f / 0.2), a = X.env(f, 0.05, 0.2), sp = V.calmN ? 0 : f * 0.6, i;
  g.globalAlpha = a * 0.4; g.fillStyle = AK.ice; blob(g, x, y + 2, r, r * 0.5); g.fill(); g.globalAlpha = a * 0.5; g.fillStyle = AK.deep; blob(g, x, y + 2, r * 0.3, r * 0.15); g.fill();
  for (i = 0; i < 12; i++) { var an = sp + i * PI / 6, L = i % 3 ? r * 0.6 : r; g.save(); g.translate(x, y + 2); g.scale(1, 0.5); g.rotate(an); g.globalAlpha = a; g.fillStyle = i % 3 ? AK.deep : W; lens(g, 3, L, i % 3 ? 2 : 3.4); g.fill();
    if (!(i % 3)) { g.fillStyle = AK.pink; g.beginPath(); g.moveTo(L, 0); g.lineTo(L - 5, -3); g.lineTo(L - 10, 0); g.lineTo(L - 5, 3); g.closePath(); g.fill(); } g.restore(); }
  g.globalAlpha = 1;
} });
X.kind('akaza_jab', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2, D = max(8, Math.sqrt(dx * dx + dy * dy)), k = out(f / 0.25), a = f < 0.5 ? 1 : (1 - f) / 0.5;
  frame(g, x, y - 6, Math.atan2(dy, dx), function () {
    g.globalAlpha = a * 0.35; g.fillStyle = AK.ice; lens(g, 4, D * k, 4); g.fill(); g.globalAlpha = a; g.fillStyle = AK.line; lens(g, 6, D * k, 1.6); g.fill(); g.fillStyle = W; lens(g, D * k * 0.5, D * k, 0.8); g.fill();
    g.translate(D * k - 3, 0); fist(g, 0.8, AK.pink, AK.line, a, AK.ice);
  });
  g.globalAlpha = 1;
} });
function akaza(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.5, 0.64, 0.78, 1.05], w: [0.2, 0.2, 0.2, 0.4], k: (big ? U.m.akx : U.m.ak) || 1, desc: S.desc.replace('둘레 3칸 적에게 기공', '둘레 3칸 적에게 곧은 주먹을 네 번 뻗어 모두 기공') });
  var B = DS.SKILLS[sid].beats || [0], n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akaza', own: 1,
    cast: function (c) { cast0(c, AK.ice, 'sink', B[0], 3); c.sfx('freeze'); c.fx('akaza_compass', { x: c.ux, y: c.uy, big: big, dur: B[n] + 0.5 }); },
    beat: function (c, i, last) {
      if (!c.calm) c.lunge(c.dx * (i % 2 ? -0.4 : 0.4), c.dy);
      c.hits(function (x, y, j, u) { if (j < (last ? 6 : 3)) c.fx('akaza_jab', { x: c.o[0], y: c.o[1], tid: u && u.id, lx: x, ly: y, dur: last ? 0.4 : 0.26 }); }, 6);
      if (!last) { c.sfx('punch').light(c.o[0], c.o[1], 22, AK.ice, 0.45, 0.12); return; }
      c.boom('iceBreak').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(c.o[0], c.o[1], big ? 44 : 34, AK.ice, 0.8, 0.3);
      c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 8, r: big ? 48 : 38, w: 3, c: AK.ice, dur: 0.5 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [AK.ice, W, AK.pink], big ? 5 : 3, { spd: 80, up: 18, life: 0.4, size: 2 }); }, 6);
      if (big) c.burst(c.o[0], c.o[1] - 0.2, [AK.ice, W, AK.pink], 14, { spd: 120, up: 10, life: 0.5, size: 2, flat: 1 });
    } });
}
U.m.ak = 1.26; U.m.akx = 1.2;      // 아카자: 네 번 나눠 때리면 방어에 네 번 깎인다. 옛 한 방과 같게 잰 보탬 (tools/skdmg.js)
akaza('w_akaza', false); akaza('w_akaza_x', true);

// ───────── 이타도리 유지 · 주먹이 닿고 한 박자 늦게 주력이 한 번 더 닿는다. 막타는 검은 섬광, 몇 초 뒤 몸 안에서 터진다 ─────────
var YJ = { red: '#d8342c', blue: '#6ac8ff', skin: '#f2d6b0', blk: '#16101e', spark: '#ff2a4a' };
X.kind('yuji_hit', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.3), q = u01((f - 0.28) / 0.5), a = f < 0.7 ? 1 : (1 - f) / 0.3;
  frame(g, t[0] - p.s * 6, t[1] - 8, p.s < 0 ? PI : 0, function () { fist(g, p.blk ? 1.7 : 1.25, YJ.skin, p.blk ? YJ.blk : '#7a4a2c', a * (1 - q), p.blk ? YJ.spark : YJ.blue); });
  if (q > 0 && q < 1) { g.globalAlpha = (1 - q) * 0.9; g.fillStyle = YJ.blue; blob(g, t[0], t[1] - 8, 4 + q * 12, 3 + q * 9); g.fill(); g.globalAlpha = (1 - q) * 0.6; g.fillStyle = W; blob(g, t[0], t[1] - 8, 2 + q * 8, 1.6 + q * 6); g.fill(); }
  if (p.blk && f < 0.7) { var i; g.globalAlpha = 1 - f / 0.7; g.fillStyle = YJ.blk; blob(g, t[0], t[1] - 8, 10, 8); g.fill(); for (i = 0; i < 7; i++) { var an = hs(i, p.sd) * PI * 2, r = 16 + hs(i + 3, p.sd) * 16; frame(g, t[0], t[1] - 8, an, function () { g.fillStyle = YJ.blk; g.beginPath(); g.moveTo(0, 0); g.lineTo(r * 0.5, -2); g.lineTo(r * 0.45, 1); g.lineTo(r, -1.5); g.lineTo(r * 0.5, 2.5); g.lineTo(r * 0.55, -0.5); g.closePath(); g.fill(); g.fillStyle = YJ.spark; g.fillRect(r - 2, -2, 2.4, 2.4); }); } }
  g.globalAlpha = 1;
} });
X.kind('yuji_doom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), e = out(f / 0.3), a = 1 - u01((f - 0.3) / 0.7), i;
  g.globalAlpha = a * 0.5; g.fillStyle = p.big ? YJ.blk : YJ.blue; blob(g, t[0], t[1] - 8, 6 + e * 18, 5 + e * 14); g.fill();
  g.globalAlpha = a; g.fillStyle = p.big ? YJ.spark : W; for (i = 0; i < 6; i++) { var an = i * PI / 3 + 0.3; frame(g, t[0], t[1] - 8, an, function () { lens(g, 4, 6 + e * 16, 1.4); g.fill(); }); }
  g.globalAlpha = 1;
} });
function yuji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1, dm = (S.eff.filter(function (e) { return e.t === 'wDoom'; })[0] || {}).dur || 3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kenshiro', own: 1,
    cast: function (c) { cast0(c, YJ.blue, 'back', B[0], 4); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.fx('yuji_hit', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, s: c.s0, blk: last, dur: last ? 0.7 : 0.32 });
      c.sfx('punch'); c.at(0.08, function () { c.sfx(last ? 'thunder' : 'qi').light(T.x, T.y, last ? 40 : 22, last ? YJ.spark : YJ.blue, last ? 0.8 : 0.45, 0.15); });      // 늦게 닿는 두 번째 울림
      if (!last) return;
      c.shake(big ? 0.4 : 0.28).stop(big ? 0.09 : 0.06); if (big) c.flash(YJ.blk, 0.08);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 30 : 22, w: 3, c: YJ.spark, dur: 0.45 });
      c.burst(T.x, T.y - 0.3, [YJ.blk, YJ.spark, W], big ? 12 : 8, { spd: 110, up: 20, life: 0.4, size: 2 });
      c.at(dm, function () { c.fx('yuji_doom', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, big: big, dur: 0.6 }); c.boom('boom').shake(0.2); });
    } });
}
yuji('w_kenshiro', false); yuji('w_kenshiro_x', true);

// ───────── 가로우 · 흐르는 물처럼 손이 감아 돌며 받아 넘기고, 쌓인 힘으로 바위를 부수듯 (각성은 괴인의 보랏빛 별가루) ─────────
var GR = { w: '#f4f4f4', aq: '#8ae8ff', dk: '#2a2a3a', pu: '#9a5aff', star: '#ffe0ff', rock: '#8a8070' };
X.kind('garou_flow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.06, 0.2), sp = V.calmN ? 0.6 : f * p.rate, i, c1 = p.big ? GR.pu : GR.aq, c2 = p.big ? GR.star : GR.w;
  for (i = 0; i < 3; i++) {
    var an = sp * PI * 2 + i * 2.1, r = (16 + i * 4) * (f < 0.78 ? out(f / 0.2) : 1 - 0.75 * u01((f - 0.78) / 0.22));      // 끝에서 한 점으로 감겨 든다
    g.save(); g.translate(t[0], t[1] - 9); g.scale(1, 0.75); g.rotate(an);
    g.globalAlpha = a * 0.35; g.fillStyle = c1; g.beginPath(); g.moveTo(r, 0); g.quadraticCurveTo(r * 0.8, r * 0.9, -r * 0.2, r); g.quadraticCurveTo(r * 0.6, r * 0.6, r * 0.7, 0); g.closePath(); g.fill();
    g.globalAlpha = a; g.fillStyle = c2; g.beginPath(); g.moveTo(r * 1.05, 0); g.quadraticCurveTo(r * 0.9, r * 0.8, 0, r * 1.02); g.quadraticCurveTo(r * 0.6, r * 0.5, r * 0.72, 0); g.closePath(); g.fill(); g.fillStyle = c1; g.fillRect(r * 0.8, -1, 2.4, 2.4);
    g.restore();
  }
  if (p.big) for (i = 0; i < 5; i++) { g.globalAlpha = a * hs(i + Math.floor(f * 12), p.sd); g.fillStyle = GR.star; g.fillRect(t[0] + (hs(i, p.sd) - 0.5) * 34, t[1] - 9 + (hs(i + 5, p.sd) - 0.5) * 26, 1.4, 1.4); }
  g.globalAlpha = 1;
} });
function garou(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1, dm = (S.eff.filter(function (e) { return e.t === 'wDoom'; })[0] || {}).dur || 3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'garou', own: 1,
    cast: function (c) { cast0(c, big ? GR.pu : GR.aq, 'sink', B[0], 2); c.sfx('wind'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) c.fx('garou_flow', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, big: big, rate: 2.2, dur: B[n] - B[0] + 0.3 });
      c.sfx('punch').light(T.x, T.y, last ? 34 : 20, big ? GR.pu : GR.aq, last ? 0.7 : 0.4, 0.14);
      c.burst(T.x, T.y - 0.4, [big ? GR.pu : GR.aq, GR.w], last ? 6 : 2, { spd: 50, up: 10, life: 0.3, size: 2, flat: 1 });
      if (!last) return;
      if (!c.calm) c.pose('back', 0.14, 5).lunge(c.dx, c.dy);
      c.shake(big ? 0.34 : 0.22).stop(big ? 0.07 : 0.05);
      c.fx('shock', { x: T.x, y: T.y + 0.2, r0: 4, r: big ? 26 : 20, w: 3, c: big ? GR.pu : GR.w, dur: 0.45 });
      c.at(dm, function () {      // 쌓인 힘이 몸 안에서 바위를 부수듯 터진다
        var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y;
        c.boom('quakeHit').shake(0.24).light(x, y, 32, big ? GR.pu : GR.w, 0.7, 0.25);
        c.fx('crack', { x: x, y: y + 0.3, r: big ? 24 : 18, n: 6, c: big ? GR.pu : GR.aq, dur: 1.6 });
        c.burst(x, y - 0.2, [GR.rock, '#5a5448', big ? GR.star : GR.w], big ? 12 : 9, { spd: 70, up: 50, life: 0.6, grav: 160, size: 2 });
      });
    } });
}
garou('w_garou', false); garou('w_garou_x', true);
})();
