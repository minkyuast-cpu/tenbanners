


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }

function cv(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }

function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }

function fw(c) { var n = 0, sx = 0, me = c.u && c.u.side; (c.ids || []).forEach(function (id) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (q && (!u || u.side === me) && id !== (c.u && c.u.id)) { sx += q[0] - c.ux; n++; } }); return n && abs(sx) > 0.2 ? (sx < 0 ? 1 : -1) : (c.dx < -0.01 ? -1 : 1); }
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }

function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}

function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}

function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }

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



var WD = { hand: ['#8a8478', '#e8e2d6', '#fffaf0'], cut: '#7a1a2a', poison: '#6ad84a', poisonD: '#1a4a1a', crow: ['#06050a', '#1c1824', '#4a4058'], eye: '#c8a8ff' };
function hand(g, run, a) {      // 옆모습의 잘린 손: 손등 · 손가락 넷의 다리 · 엄지 · 손목의 잘린 면 (앞이 +x)
  g.globalAlpha = a; g.lineCap = 'round';
  for (var i = 0; i < 4; i++) { var bx = 4 + i * 4, ph = run + i * 1.6, kx = bx + 6 + sin(ph) * 4, ky = 12 - abs(cos(ph)) * 4; g.strokeStyle = WD.hand[0]; g.lineWidth = 4.6; g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(bx + 4, 6 - abs(sin(ph)) * 4, kx, ky); g.stroke(); g.strokeStyle = WD.hand[1]; g.lineWidth = 3; g.stroke(); }
  g.lineCap = 'butt'; tone3(g, a, WD.hand, function (k) { cv(g, [[-14, -2], [-10, -10 * k], [6, -12 * k], [20, -8 * k], [24, -1], [18, 3], [-12, 3]]); });
  g.fillStyle = WD.hand[1]; cv(g, [[-4, -6], [2, -12], [6, -10], [2, -4]]); g.fill(); g.fillStyle = WD.cut; cv(g, [[-16, -8], [-13, -10], [-12, 3], [-15, 2]]); g.fill();
  g.strokeStyle = WD.hand[0]; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(6 + i * 4, -9); g.lineTo(8 + i * 4, -4); } g.stroke();
}
X.kind('wd_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 적들 앞을 가로질러 달리는 손 하나
  var q = u01(f / 0.85), a = f < 0.85 ? 1 : (1 - f) / 0.15, bx = x + p.s * (-10 + q * p.len), by = y + 6 - abs(sin(q * PI * 5)) * 4, run = V.calmN ? 0 : f * 50;
  frame(g, bx, by, 0, function () { g.scale(p.s * 1.7, 1.7); hand(g, run, a); }); g.globalAlpha = 1;
} });
function crow(g, fl, a) {      // 옆으로 나는 까마귀 (앞이 +x): 둥근 머리 · 굵은 부리 · 몸 · 부채꼴 꼬리 · 깃 다섯의 펼친 날개 (fl: 1 위 · -1 아래)
  g.globalAlpha = a; g.fillStyle = WD.crow[0]; pg(g, [[-14, 0], [-26, -5], [-28, 0], [-26, 5]]); g.fill();
  for (var i = 0; i < 5; i++) { var t = -0.35 + i * 0.17; g.beginPath(); g.moveTo(-13, 0); g.lineTo(-13 - cos(t) * 15, sin(t) * 15); g.lineTo(-13 - cos(t + 0.15) * 15, sin(t + 0.15) * 15); g.fill(); }
  tone3(g, a, WD.crow, function (k) { cv(g, [[14, -3], [8, -6 * k], [-4, -5 * k], [-15, -1], [-4, 4 * k], [8, 3 * k]]); }); g.globalAlpha = a; g.fillStyle = WD.crow[0]; g.beginPath(); g.arc(13, -4, 5, 0, TAU); g.fill();
  pg(g, [[17, -6], [27, -3], [17, -1.4]]); g.fill(); dot(g, 14.6, -5, 1.1, WD.eye, a);
  g.fillStyle = WD.crow[1]; g.strokeStyle = WD.crow[2]; g.lineWidth = 0.8;
  for (i = 0; i < 5; i++) { var wx = 6 - i * 5, wy = -30 * fl - abs(fl) * (2 - abs(i - 1)) * 1.5 + i * 2 * fl; pg(g, [[8 - i * 3, -2], [wx + 3, wy], [wx - 3, wy + fl * 3], [3 - i * 3, -1]]); g.fill(); g.stroke(); }
  g.fillStyle = WD.crow[1]; cv(g, [[10, -3], [6, -10 * fl - 3], [-8, -12 * fl - 3], [-6, -2]]); g.fill();
}
X.kind('wd_raven', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날개를 두 번 치며 화면을 가로지르는 까마귀 하나
  var q = u01(f / 0.92), a = f < 0.9 ? 1 : (1 - f) / 0.1, fl = V.calmN ? 0.7 : cos(q * 4 * PI), bx = x - p.s * 80 + p.s * 190 * q, by = y - 4 - sin(q * PI) * 8 + fl * 3;
  frame(g, bx, by, -p.s * 0.08 * fl, function () { g.scale(p.s * 1.5, 1.5); crow(g, fl, a); }); g.globalAlpha = 1;
} });
function wednesday(sid, big) {
  ult(sid, big, 'wednesday', { col: WD.poison, pose: 'back', snd: 'dark',
    beat: function (c, i, last) {
      var s = c.dx < -0.01 ? -1 : 1;
      if (!last) { c.fx('wd_hand', { x: c.ux, y: c.uy, s: s, len: (abs(c.cx - c.ux) + 3) * 16, dur: 0.75 }); c.sfx('step'); if (big) { c.at(0.75, function () { c.fx('wd_raven', { x: c.cx, y: c.cy, s: s, dur: 1.3 }); c.sfx('wind'); }); c.wash(WD.crow[1], 0.08, 1.4); } return; }
      c.hits(function (x, y) { c.burst(x, y - 0.6, [WD.poison, WD.poisonD, '#d8ffc8'], 7, { spd: 34, up: 34, grav: 120, life: 0.7, size: 2.4 }); }, 8); c.sfx(big ? 'curse' : 'poison').shake(0.18).light(c.cx, c.cy, 56, WD.poison, 0.55, 0.5);
    } });
}
wednesday('w_wednesday', false); wednesday('w_wednesday_x', true);



var HT = { cup: ['#5a3a1a', '#c89a4a', '#ffe8a0'], wine: '#8a1a3a', god: ['#e8c060', '#fff0b8', '#ffffff'], feather: ['#c8a040', '#ffe8a0', '#ffffff'] };
X.kind('ht_cup', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려놓은 술잔
  var a = f < 0.85 ? 1 : (1 - f) / 0.15, bx = x + p.s * 10;
  tone3(g, a, HT.cup, function (s) { g.beginPath(); g.moveTo(bx - 4 * s, y - 10); g.quadraticCurveTo(bx, y - 2 - 2 * s, bx + 4 * s, y - 10); g.closePath(); }); g.fillStyle = HT.cup[1]; g.fillRect(bx - 0.6, y - 5, 1.2, 4); g.fillRect(bx - 3, y - 1, 6, 1.4);
  g.fillStyle = HT.wine; g.beginPath(); g.ellipse(bx, y - 9.6, 3.4, 0.9, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
} });
X.kind('ht_goddess', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 두 팔을 벌린 여신의 큰 빛 실루엣과 뒤로 퍼지는 햇살 (각성은 날개)
  var up = out(u01(f / 0.3)), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * 0.7, rot = V.calmN ? 0 : f * 0.4, i;
  frame(g, x + p.s * 4, y + 32, 0, function () { g.scale(up * 1.1, up * 1.05);
    g.globalAlpha = a * 0.35; g.fillStyle = HT.god[1]; g.beginPath(); for (i = 0; i < 12; i++) { var t = rot + i * TAU / 12; g.moveTo(0, -46); g.lineTo(cos(t - 0.08) * 70, -46 + sin(t - 0.08) * 70); g.lineTo(cos(t + 0.08) * 70, -46 + sin(t + 0.08) * 70); } g.fill();
    if (p.m) for (var s = -1; s <= 1; s += 2) tone3(g, a * 0.8, HT.god, function (k) { cv(g, [[s * 4, -40], [s * 22 * k, -62 * k], [s * 46 * k, -66 * k], [s * 42 * k, -50], [s * 30 * k, -42], [s * 12, -36]]); });
    tone3(g, a, HT.god, function (k) { cv(g, [[0, -58 * k], [5 * k, -54 * k], [4 * k, -46 * k], [18 * k, -44], [34 * k, -54 * k], [36 * k, -50 * k], [20 * k, -38], [8 * k, -36], [12 * k, 0], [-12 * k, 0], [-8 * k, -36], [-20 * k, -38], [-36 * k, -50 * k], [-34 * k, -54 * k], [-18 * k, -44], [-4 * k, -46 * k], [-5 * k, -54 * k]]); });
    g.globalAlpha = a; g.strokeStyle = HT.god[2]; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, -62, 8, 2.4, 0, 0, TAU); g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('ht_feather', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 흔들리며 내려앉는 깃털 (작고 옅게)
  var t = follow(V, p), q = out(f), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.8, sw = V.calmN ? 0 : sin(f * 10 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 44 + q * 20, sw * 0.08 - 0.5, function () { tone3(g, a, HT.feather, function (s) { petal(g, 12 * s, 3 * s); }); }); g.globalAlpha = 1;
} });
function heiter(sid, big) {
  ult(sid, big, 'heiter', { col: HT.god[1], pose: 'sink', snd: 'holy',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('ht_cup', { x: c.ux, y: c.uy, s: s, dur: 1.9 }); c.fx('ht_goddess', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.sfx('holy').light(c.ux, c.uy - 2, 70, HT.god[1], 0.6, 1.5); if (big) c.flash(HT.god[2], 0.06);
      c.at(0.6, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('ht_feather', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 1 }); }); });
    } });
}
heiter('w_heiter', false); heiter('w_heiter_x', true);



var RG = { tube: ['#8aa8c8', '#e0f0ff', '#ffffff'], liq: '#ff6aa8', cap: '#c8c8d8', heart: ['#a8144a', '#ff4a8a', '#ffb8d4'], candy: ['#ff8ac8', '#7ad8ff', '#ffd06a', '#9aff9a', '#c8a8ff'] };
X.kind('rg_syringe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 주사기 지팡이: 통 · 눈금 · 분홍 약 · 누르는 손잡이 · 바늘
  var up = out(u01(f / 0.25)), push = out(u01((f - 0.2) / 0.2)), a = f < 0.82 ? 1 : (1 - f) / 0.18;
  frame(g, x - p.s * 2, y - 20 - up * 16, p.s * -0.5, function () { g.scale(1.3, 1.3);
    g.globalAlpha = a; g.fillStyle = RG.cap; g.fillRect(-1, 18, 2, 14); g.strokeStyle = RG.cap; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 32); g.lineTo(0, 40); g.stroke();
    tone3(g, a, RG.tube, function (k) { cv(g, [[-7 * k, -20], [7 * k, -20], [7 * k, 18], [-7 * k, 18]]); }); g.globalAlpha = a; g.fillStyle = RG.liq; g.fillRect(-5, -10 + push * 12, 10, 26 - push * 12);
    g.strokeStyle = '#5a6a8a'; g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < 5; i++) { g.moveTo(-7, -14 + i * 7); g.lineTo(-3, -14 + i * 7); } g.stroke();
    g.fillStyle = RG.cap; g.fillRect(-1.6, -32 + push * 12, 3.2, 22); g.fillRect(-9, -34 + push * 12, 18, 3.4); g.fillRect(-11, -22, 22, 3); });
  g.globalAlpha = 1;
} });
function candy(g, c, a) { g.globalAlpha = a; g.fillStyle = c; cv(g, [[-10, -3.4], [-5, 0], [-10, 3.4]]); g.fill(); cv(g, [[10, -3.4], [5, 0], [10, 3.4]]); g.fill(); g.beginPath(); g.arc(0, 0, 4.6, 0, TAU); g.fill(); dot(g, -1.5, -1.5, 1.4, '#ffffff', a); }
X.kind('rg_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 쏟아지는 사탕 비
  var n = p.lean ? 10 : (p.m ? 22 : 16), i, el = f * p.dur;
  for (i = 0; i < n; i++) { var t0 = hs(i, 3) * 0.6 + (p.m && i % 2 ? 0.5 : 0), q = u01((el - t0) / 0.6); if (q <= 0 || q >= 1) continue;
    var bx = x + p.s * 14 + (hs(i, 5) - 0.5) * 100, by = y - 80 + q * 82 + (q > 0.85 ? -sin((q - 0.85) / 0.15 * PI) * 6 : 0);
    frame(g, bx, by, q * 8 + i, function () { candy(g, RG.candy[i % 5], q < 0.85 ? 0.9 : (1 - q) / 0.15 * 0.9); }); }
  g.globalAlpha = 1;
} });
X.kind('rg_heart', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가장 다친 아군 위에 크게 뜨는 하트
  var t = follow(V, p), pop = f < 0.15 ? out(f / 0.15) * 1.25 : 1.25 - u01((f - 0.15) / 0.15) * 0.25, a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.85;
  frame(g, t[0], t[1] - 34 - f * 8, 0, function () { g.scale(pop * 2, pop * 2); tone3(g, a, RG.heart, function (k) { g.beginPath(); g.moveTo(0, 4 * k); g.bezierCurveTo(-7 * k, -1 * k, -5 * k, -8 * k, 0, -4 * k); g.bezierCurveTo(5 * k, -8 * k, 7 * k, -1 * k, 0, 4 * k); }); }); g.globalAlpha = 1;
} });
function recoverygirl(sid, big) {
  ult(sid, big, 'recoverygirl', { col: RG.liq, pose: 'hop', snd: 'heal',
    cast: function (c) { c.dim(1.8); },
    beat: function (c) {
      var s = fw(c), ids = (c.ids || []).slice(0, 8), lo = null, lv = 2; c.fx('rg_syringe', { x: c.ux, y: c.uy, s: s, dur: 1.8 }); c.sfx('heal');
      c.at(0.35, function () { c.fx('rg_rain', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, lean: c.lite, dur: 1.45 }); c.sfx('coin'); });
      ids.forEach(function (id) { var u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null, r = u ? u.hp / u.mhp : 1; if (lo == null || r < lv) { lo = id; lv = r; } });
      if (lo != null) { var q = c.pos(lo); if (q) c.at(0.4, function () { c.fx('rg_heart', { x: q[0], y: q[1], tid: lo, lx: q[0], ly: q[1], dur: 1.2 }); }); }
    } });
}
recoverygirl('w_recoverygirl', false); recoverygirl('w_recoverygirl_x', true);



var SK2 = { wound: ['#2a0a14', '#7a1a2a', '#c84a5a'], thread: '#ffffff', needle: '#d8e0ea', glow: '#8ad8ff', moon: ['#8a8a6a', '#e8e4b8', '#fffbe0'] };
X.kind('sk_wound', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 벌어진 상처 → 바늘과 실이 한 땀씩 꿰맨다 → 빛으로 바랜다
  var el = f * p.dur, op = out(u01(el / 0.25)), sew = u01((el - 0.35) / 0.9), fade = u01((el - 1.35) / 0.5), n = p.m ? 9 : 6, L = 34, gap = 13 * op * (1 - sew * 0.85), i;
  frame(g, x + p.s * 8, y - 22, -0.3, function () { g.scale(1.3, 1.3);
    if (p.m) frame(g, 0, -34, 0.35, function () { tone3(g, (1 - fade) * 0.9, SK2.moon, function (k) { g.beginPath(); g.arc(0, 0, 9 * k, -1.2, 1.9); g.arc(3 * k, -1 * k, 8 * k, 1.7, -1.0, true); g.closePath(); }); });
    tone3(g, (1 - fade) * 0.95, SK2.wound, function (k) { g.beginPath(); g.moveTo(-L * op, 0); g.quadraticCurveTo(0, -gap * 1.4 * k, L * op, 0); g.quadraticCurveTo(0, gap * 1.4 * k, -L * op, 0); });
    var m = Math.floor(sew * n + 0.001); g.globalAlpha = 1 - fade; g.strokeStyle = SK2.thread; g.lineWidth = 2.2; g.beginPath();
    for (i = 0; i < m; i++) { var sx = -L * 0.8 + i * L * 1.6 / (n - 1); g.moveTo(sx - 3, -6); g.lineTo(sx + 3, 6); } g.stroke();
    if (sew > 0 && sew < 1) { var nx = -L * 0.8 + sew * L * 1.6, ny = sin(sew * n * PI) * 6; g.strokeStyle = SK2.thread; g.lineWidth = 0.8; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(nx + 10, ny - 16, nx + 20, ny - 8); g.stroke();
      frame(g, nx, ny, -0.8, function () { g.fillStyle = SK2.needle; pg(g, [[0, -1.4], [16, 0], [0, 1.4]]); g.fill(); }); }
    if (fade) { g.globalAlpha = (1 - fade) * 0.6 + 0.2 * (1 - fade); g.fillStyle = SK2.glow; cv(g, [[-L, 0], [0, -6], [L, 0], [0, 6]]); g.fill(); } });
  g.globalAlpha = 1;
} });
X.kind('sk_touch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 스치는 옅은 푸른 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.45; g.globalAlpha = a; g.strokeStyle = SK2.glow; g.lineWidth = 1.6; g.beginPath(); g.ellipse(t[0], t[1] - 8, 10, 14, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function shoko(sid, big) {
  ult(sid, big, 'shoko', { col: SK2.glow, pose: 'sink', snd: 'heal',
    cast: function (c) { c.dim(2); },
    beat: function (c) {
      var s = fw(c); c.fx('sk_wound', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.sfx('heal');
      for (var i = 0; i < 4; i++) c.at(0.4 + i * 0.22, function () { c.sfx('tap'); });
      c.at(1.3, function () { c.sfx('heal').light(c.ux, c.uy - 2, 60, SK2.glow, 0.5, 0.6); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id) { var q = c.pos(id); if (q) c.fx('sk_touch', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.6 }); }); });
    } });
}
shoko('w_shoko', false); shoko('w_shoko_x', true);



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



var DE = { hand: ['#2a6a2a', '#5ab84a', '#a8f08a'], warm: ['#e89a2a', '#ffd06a', '#fff6d0'], stone: ['#9a9488', '#dcd6c8', '#fbf8ee'] };
X.kind('de_temple', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 기둥 넷(여섯)과 세모 지붕, 그 사이로 비스듬히 쏟아지는 빛
  var up = out(u01(f / 0.35)), a = (f < 0.78 ? 1 : (1 - f) / 0.22) * 0.78, n = p.m ? 6 : 4, W = p.m ? 92 : 72, H = 48 * up, bx = x + p.s * 10, by = y - 6, i;
  g.globalAlpha = a * 0.3 * up; g.fillStyle = DE.warm[2]; g.beginPath(); for (i = 0; i < n - 1; i++) { var c0 = bx - W / 2 + (i + 0.5) * W / n + W / n * 0.25, c1 = c0 + W / n * 0.5; g.moveTo(c0, by - H); g.lineTo(c1, by - H); g.lineTo(c1 + 14, by + 12); g.lineTo(c0 + 14, by + 12); } g.fill();
  for (i = 0; i < n; i++) { var cx = bx - W / 2 + (i + 0.5) * W / n; tone3(g, a, DE.stone, function (k) { g.beginPath(); g.rect(cx - 4.5 * k, by - H, 9 * k, H); }); g.globalAlpha = a; g.fillStyle = DE.stone[1]; g.fillRect(cx - 6, by - H - 3, 12, 3); g.fillRect(cx - 6, by - 2, 12, 3); }
  tone3(g, a, DE.stone, function (k) { g.beginPath(); g.moveTo(bx - W / 2 - 6, by - H - 3); g.lineTo(bx, by - H - 3 - 18 * k * up); g.lineTo(bx + W / 2 + 6, by - H - 3); g.closePath(); });
  g.globalAlpha = 1;
} });
X.kind('de_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내민 두 손바닥과 그 사이의 빛 덩이
  var up = out(f * 4), a = f < 0.75 ? 1 : (1 - f) / 0.25, cx = x + p.s * 12, cy = y - 12, R = 6 * up * p.sz;
  for (var s = -1; s <= 1; s += 2) frame(g, cx, cy + s * 6, 0, function () { g.scale(p.s, s); tone3(g, a, DE.hand, function (k) { cv(g, [[-6 * k, 0], [-2 * k, -4 * k], [5 * k, -5 * k], [7 * k, -2 * k], [3 * k, 1 * k]]); }); });
  dot(g, cx + p.s * 4, cy, R * 2, DE.warm[1], a * 0.3); tone3(g, a, DE.warm, function (k) { g.beginPath(); g.arc(cx + p.s * 4, cy, R * k, 0, TAU); }); g.globalAlpha = 1;
} });
X.kind('de_glow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 옅게 내려앉는 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.5; g.globalAlpha = a; g.fillStyle = DE.warm[2]; g.beginPath(); g.moveTo(t[0] - 4, t[1] - 40); g.lineTo(t[0] + 4, t[1] - 40); g.lineTo(t[0] + 11, t[1] + 4); g.lineTo(t[0] - 7, t[1] + 4); g.fill(); g.globalAlpha = 1;
} });
function dende(sid, big) {
  ult(sid, big, 'dende', { col: DE.warm[1], pose: 'sink', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('de_temple', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.fx('de_hands', { x: c.ux, y: c.uy, s: s, sz: big ? 1.5 : 1.1, dur: 1.4 }); c.sfx('holy').light(c.ux, c.uy - 2, 70, DE.warm[1], 0.55, 1.5);
      c.at(0.45, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id) { var q = c.pos(id); if (q) c.fx('de_glow', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1 }); }); });
    } });
}
dende('w_dende', false); dende('w_dende_x', true);



var SH2 = { glass: ['#5a7a8a', '#c8e8f0', '#ffffff'], cork: '#a87a4a', med: ['#1a8a4a', '#5ae88a', '#d8ffe0'], fly: ['#4a1a6a', '#a85ae8', '#e8c8ff'] };
X.kind('sh_bottle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오른 큰 약병 · 퐁 빠지는 마개 · 병 입의 초록 김
  var up = out(u01(f / 0.3)), pop = u01((f - 0.2) / 0.15), a = f < 0.82 ? 1 : (1 - f) / 0.18, k = V.calmN ? 0 : f * 6;
  frame(g, x + p.s * 4, y - 30 - up * 6, p.s * 0.15, function () { g.scale(up * p.sz, up * p.sz);
    tone3(g, a, SH2.glass, function (s) { cv(g, [[-12 * s, 14], [12 * s, 14], [14 * s, 2], [6 * s, -6], [5 * s, -16], [-5 * s, -16], [-6 * s, -6], [-14 * s, 2]]); });
    g.globalAlpha = a; g.fillStyle = SH2.med[1]; cv(g, [[-11, 12], [11, 12], [13, 4], [-13, 4]]); g.fill(); g.fillStyle = SH2.med[2]; g.fillRect(-8, 5, 4, 5);
    frame(g, 0, -18 - pop * 24, pop * 6, function () { g.fillStyle = SH2.cork; cv(g, [[-4, -4], [4, -4], [3.4, 4], [-3.4, 4]]); g.fill(); });
    if (pop) for (var i = 0; i < 3; i++) { g.globalAlpha = a * 0.5; g.fillStyle = SH2.med[1]; g.beginPath(); g.arc(sin(k + i * 2) * 5, -20 - i * 8 - pop * 4, 5 + i * 2, 0, TAU); g.fill(); } });
  g.globalAlpha = 1;
} });
function fly(g, fl, a) { for (var s = -1; s <= 1; s += 2) { tone3(g, a, SH2.fly, function (k) { cv(g, [[0, -1], [s * 9 * k * fl, -9 * k], [s * 12 * k * fl, -2], [s * 7 * k * fl, 2], [s * 9 * k * fl, 8 * k], [0, 2]]); }); } g.globalAlpha = a; g.fillStyle = SH2.fly[0]; g.fillRect(-0.8, -4, 1.6, 8); }
X.kind('sh_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 몸에서 날아올라 약병의 김 속으로 들어가는 독 나비
  var t = follow(V, p), q = out(u01(f / 0.8)), a = f < 0.75 ? 1 : (1 - f) / 0.25, ex = p.ox, ey = p.oy, mx = (t[0] + ex) / 2 + 20, my = Math.min(t[1], ey) - 30, bx = (1 - q) * (1 - q) * t[0] + 2 * q * (1 - q) * mx + q * q * ex, by = (1 - q) * (1 - q) * (t[1] - 10) + 2 * q * (1 - q) * my + q * q * ey, fl = V.calmN ? 0.7 : 0.4 + abs(sin(f * 30 + p.c4)) * 0.6;
  frame(g, bx, by, 0, function () { g.scale(1.3 * (1 - q * 0.6), 1.3 * (1 - q * 0.6)); fly(g, fl, a * (1 - q * 0.5)); }); g.globalAlpha = 1;
} });
function seolhwa(sid, big) {
  ult(sid, big, 'seolhwa', { col: SH2.med[1], pose: 'rise', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c), ox = c.ux * 16 + 8 + s * 4, oy = c.uy * 16 + 4 - 60; c.fx('sh_bottle', { x: c.ux, y: c.uy, s: s, sz: big ? 1.6 : 1.3, dur: 1.9 }); c.sfx('flip');
      c.at(0.35, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (!q) return; for (var m = 0; m < (big ? 2 : 1); m++) (function (m) { c.at(m * 0.25 + j * 0.05, function () { c.fx('sh_fly', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, c4: j + m * 3, dur: 1.2 }); }); })(m); }); });
    } });
}
seolhwa('w_seolhwa', false); seolhwa('w_seolhwa_x', true);



var BG = { wall: ['#1a8a3a', '#5ae87a', '#e8ffe8'], hex: '#c8ffd8' };
X.kind('bg_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟아 서는 큰 십자 빛 방벽 (안이 비친다)
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.75, S = p.sz, k = V.calmN ? 0 : f * 4, i;
  frame(g, x + p.s * 22, y - 2, 0, function () { g.scale(S, S * up);
    var P = [[-6, 0], [6, 0], [6, -24], [20, -24], [20, -36], [6, -36], [6, -52], [-6, -52], [-6, -36], [-20, -36], [-20, -24], [-6, -24]];
    g.globalAlpha = a * 0.35; g.fillStyle = BG.wall[1]; pg(g, P); g.fill(); g.globalAlpha = a; g.strokeStyle = BG.wall[0]; g.lineWidth = 4; pg(g, P); g.stroke(); g.strokeStyle = BG.wall[2]; g.lineWidth = 1.6; g.stroke();
    g.globalAlpha = a * 0.6; g.strokeStyle = BG.wall[2]; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 3; i++) { var yy = -6 - ((k * 20 + i * 16) % 46); g.moveTo(-5, yy); g.lineTo(5, yy); } g.stroke();
    if (p.m) { g.globalAlpha = a * 0.5; g.strokeStyle = BG.hex; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 4; i++) { var hx = [0, -13, 13, 0][i], hy = [-30, -30, -30, -10][i]; for (var j = 0; j <= 6; j++) g.lineTo(hx + cos(j * PI / 3) * 4.5, hy + sin(j * PI / 3) * 4.5); g.moveTo(hx + 10, hy); } g.stroke(); } });
  g.globalAlpha = 1;
} });
X.kind('bg_touch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 번지는 옅은 초록 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.45; g.globalAlpha = a; g.strokeStyle = BG.wall[1]; g.lineWidth = 2; g.beginPath(); g.ellipse(t[0], t[1] + 2, 11, 4, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function byunggu(sid, big) {
  ult(sid, big, 'byunggu', { col: BG.wall[1], pose: 'rise', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('bg_wall', { x: c.ux, y: c.uy, s: s, sz: big ? 1.45 : 1.2, m: big ? 1 : 0, dur: 1.9 }); c.sfx('shieldUp').light(c.ux + s * 1.4, c.uy - 2, 70, BG.wall[1], 0.6, 1.4);
      c.at(0.4, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 9).forEach(function (id) { var q = c.pos(id); if (q) c.fx('bg_touch', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.9 }); }); });
    } });
}
byunggu('w_byunggu', false); byunggu('w_byunggu_x', true);



var TK = { glow: '#fff0a0', star: ['#c8901a', '#ffd04a', '#fff6c0'], wing: '#c8f0ff', body: '#7ad86a', tower: '#141a2a', face: '#ffe8a0' };
function star(g, r) { g.beginPath(); for (var i = 0; i < 10; i++) { var t = -PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cos(t) * rr, sin(t) * rr); } g.closePath(); }
X.kind('tk_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 가로지르는 요정과 뒤에 남는 별 모양 길
  var q = u01(f / 0.6), a = f < 0.85 ? 1 : (1 - f) / 0.15, W = 190, fl = V.calmN ? 0.6 : sin(f * 90), i, L;
  function at(u, o) { return [x - p.s * 40 + p.s * W * u, y - 14 - sin(u * PI) * 20 + o * 12]; }
  for (L = 0; L < (p.m ? 2 : 1); L++) for (i = 0; i < 14; i++) { var u = i / 13; if (u > q) break; var b = at(u, L), ag = u01((q - u) * 4); frame(g, b[0], b[1], i + f * 2, function () { tone3(g, a * (1 - ag * 0.4), TK.star, function (k) { star(g, (4 + (i % 3)) * k); }); }); }
  if (q < 1) { var h = at(q, 0); dot(g, h[0], h[1], 16, TK.glow, a * 0.35); frame(g, h[0], h[1], 0, function () { g.scale(p.s * 2, 2); g.globalAlpha = a; g.fillStyle = TK.wing; cv(g, [[0, -1], [-5, -8 - fl * 2], [-9, -3], [-1, 1]]); g.fill(); cv(g, [[0, -1], [5, -8 - fl * 2], [9, -3], [1, 1]]); g.fill();
    g.fillStyle = TK.body; cv(g, [[-1.5, -2], [1.5, -2], [1.2, 4.5], [-1.2, 4.5]]); g.fill(); dot(g, 0, -3.6, 1.7, '#ffe0c0', a); dot(g, 0, -4.8, 1.4, TK.glow, a); }); }
  g.globalAlpha = 1;
} });
X.kind('tk_tower', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 그 너머로 떠오르는 큰 시계탑의 그림자
  var up = out(u01(f / 0.4)), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * 0.6, bx = x + p.s * 44, by = y + 6, H = 66 * up;
  g.globalAlpha = a; g.fillStyle = TK.tower; pg(g, [[bx - 10, by], [bx - 10, by - H * 0.7], [bx - 12, by - H * 0.72], [bx - 12, by - H * 0.84], [bx - 6, by - H * 0.9], [bx, by - H], [bx + 6, by - H * 0.9], [bx + 12, by - H * 0.84], [bx + 12, by - H * 0.72], [bx + 10, by - H * 0.7], [bx + 10, by]]); g.fill();
  var cy = by - H * 0.78; dot(g, bx, cy, 7 * up, p.m ? TK.face : '#3a4260', a * (p.m ? 1.4 : 1)); g.strokeStyle = TK.tower; g.lineWidth = 1.2; g.beginPath(); g.moveTo(bx, cy); g.lineTo(bx, cy - 5 * up); g.moveTo(bx, cy); g.lineTo(bx + 3.6 * up, cy + 1.6); g.stroke(); g.globalAlpha = 1;
} });
function tinker(sid, big) {
  ult(sid, big, 'tinker', { col: TK.glow, pose: 'rise', snd: 'star',
    combo: { beats: [0.35, 0.6, 0.85], w: [1, 1, 1.3], k: big ? 1.22 : 1.26 },
    cast: function (c, B, L) { var s = c.dx < -0.01 ? -1 : 1; c.fx('tk_fly', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.4 }); c.at(0.7, function () { c.fx('tk_tower', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.2 }); }); c.dim(1.9); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, TK.star, last ? 7 : 4, { spd: 40, up: 30, grav: 40, life: 0.6, size: 1.8 }); }, 8); c.sfx(last ? 'starFall' : 'star').shake(last ? 0.2 : 0.08);
    } });
}
tinker('w_tinker', false); tinker('w_tinker_x', true);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리

function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function pals(c, n) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (Q.length < n && w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side === c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q; }      // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
function volt(g, P, w, core, rim, a) { [[3, rim, 0.25],[1.5, rim, 1],[0.7, core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (q) { return w * m[0] * (1 - q * 0.8); }); }); }
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리



var JJ = { ink: '#2a2430', fur: '#fffdf6', shade: '#d4d0dc', red: '#e4483c', yel: '#ffd23c', skin: '#f8cfa4', hair: '#201c28', pink: '#ff9ab0', blue: '#3c8cf0', sky: '#a8e4ff', hot: '#fffbe0', green: '#48b86c' };
X.kind('jj_dog', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 막대를 물고 달리는 흰 강아지
  var el = f * p.dur, q = X.ease(min(1, f / 0.62)), dx = cos(p.a), dy = sin(p.a), a = min(1, f * 12) * (1 - sg(f, 0.62,0.7)), ph = V.calmN ? 0.8 : el * 19, d = p.len * q, X1 = x + dx * d, Y1 = y + dy * d + 6 - Math.abs(sin(ph)) * 7, i, s = p.s; g.globalAlpha = a * 0.75; g.fillStyle = JJ.fur; puffs(g, [0,1,2,3,4,5].map(function (i) { return [X1 - dx * (30 + i * 13), y + dy * d + 7 - (i % 2) * 5 - dy * (i * 13), 7.5 - i * 0.8]; })); put(g, X1, Y1, s * p.sz, p.sz, V.calmN ? 0 : sin(ph) * 0.08, function () { g.globalAlpha = a; var c = cos(ph) * 9; lim(g, JJ.ink, JJ.shade, [[13,-10],[15 - c, -2],[18 - c * 1.5,3]], 3.6); lim(g, JJ.ink, JJ.shade, [[-13,-10],[-15 + c, -2],[-19 + c * 1.5,3]], 3.6); var B = [[-16,-17,11],[-4,-20,12.4],[9,-19,11.6],[16,-15,9],[-10,-11,9],[4,-11,9.4]]; g.fillStyle = JJ.ink; puffs(g, B.map(function (b) { return [b[0], b[1], b[2] + 1.6]; })); puffs(g, [[-28,-26,7.6]]); g.fillStyle = JJ.fur; puffs(g, B); puffs(g, [[-28,-26,6]]); lim(g, JJ.ink, JJ.fur, [[11,-10],[13 + c, -2],[17 + c * 1.5,3]], 3.8); lim(g, JJ.ink, JJ.fur, [[-11,-10],[-13 - c, -2],[-16 - c * 1.5,3]], 3.8);
    pk(g, JJ.ink, JJ.fur, [[19,-36],[17,-47],[25,-40]]); pk(g, JJ.ink, JJ.fur, [[31,-39],[36,-46],[37,-36]]); dk(g, JJ.ink, JJ.fur, 28,-29,12.6,11.4); disc(g, JJ.ink, 27,-31,1.7,2.2); disc(g, JJ.ink, 34.6,-31,1.7,2.2); disc(g, JJ.ink, 38,-27,2.7,2); pk(g, JJ.ink, JJ.pink, [[31,-23],[37,-23],[35,-17 - sin(ph) * 2]], 1.6);
    pk(g, JJ.ink, JJ.red, [[17,-21],[37,-19],[36,-15.6],[16,-17]], 1.8); g.save(); g.translate(39,-24); g.rotate(0.14 + (V.calmN ? 0 : sin(ph) * 0.12)); pk(g, JJ.ink, JJ.green, [[-17,-1.9],[17,-1.9],[21,0],[17,1.9],[-17,1.9]], 2); g.restore(); });
} });
X.kind('jj_puff', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 솜뭉치처럼 몸을 만 강아지가 튀어 오르며 터지는 하얀 뭉게
  var o = out(f * 3.6), a = f > 0.45 ? (1 - f) / 0.55 : 1, i, b, L = [], r = p.r * o, h = sin(PI * min(1, f * 1.3)) * 26; for (i = 0; i < 9; i++) { b = i / 9 * PI * 2 + 0.2; L.push([x + cos(b) * r, y + 3 + sin(b) * r * 0.56, p.r * 0.36 * (1 - f * 0.4)]); } g.globalAlpha = a * 0.8; g.fillStyle = JJ.shade; puffs(g, L.map(function (q) { return [q[0], q[1] + 3, q[2]]; })); g.fillStyle = JJ.fur; puffs(g, L); if (!p.ball) return; put(g, x, y - 10 - h, 1,1, V.calmN ? 0 : f * 9 * p.s, function () { g.globalAlpha = a; g.fillStyle = JJ.ink; puffs(g, [0,1,2,3,4,5,6].map(function (i) { return [cos(i * 0.9) * 10, sin(i * 0.9) * 10,9.4]; })); g.fillStyle = JJ.fur; puffs(g, [0,1,2,3,4,5,6].map(function (i) { return [cos(i * 0.9) * 10, sin(i * 0.9) * 10,7.8]; }).concat([[0,0,10]])); disc(g, JJ.ink, 5,-3,1.6); disc(g, JJ.ink, 11,-1,2); bf(g, JJ.shade, [[-9,6],[-2,9],[6,7]], 1.2); });
} });
X.kind('jj_hero', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빛을 등진 큰 영웅의 그림자. 두 팔을 엇갈린다
  var el = f * p.dur, a = 0.95 * min(1, f * 6) * min(1, (1 - f) * 6), q = X.ease(sg(el, 0.1, p.go)), w = V.calmN ? 0 : sin(el * 6) * 4, s; put(g, x, y + 6, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.3; g.fillStyle = JJ.sky; for (s = 0; s < 9; s++) { var b = -PI / 2 + (s - 4) * 0.34; pts(g, [[cos(b - 0.05) * 30,-52 + sin(b - 0.05) * 30],[cos(b) * 112,-52 + sin(b) * 112],[cos(b + 0.05) * 30,-52 + sin(b + 0.05) * 30]]); g.fill(); } g.globalAlpha = a; var S = [['p', [[-15,-66],[15,-66],[34 + w, -20],[30 + w, 2],[0,-4],[-32 + w, 2],[-34 + w, -24]]],['p', [[-9,-28],[9,-28],[15,3],[4,3],[0,-16],[-4,3],[-15,3]]],['p', [[-9,-26],[9,-26],[18,-64],[-18,-64]]],['p', [[-4,-88],[0,-106],[4,-88]]],['p', [[-9,-84],[-17,-96],[-5,-88]]],['p', [[9,-84],[17,-96],[5,-88]]],['d', 0,-78,11,12.4]]; for (s = -1; s <= 1; s += 2) S.push(['l', [[s * 16,-60],[s * (30 - q * 6), -48 - q * 4],[s * (34 - q * 42), -34 - q * 24]], 7]); sil(g, S, '#142044', JJ.hot, 2.2); if (q > 0.5) star4(g, W, 0,-56,12 + (V.calmN ? 0 : sin(el * 30) * 4)); }); g.globalAlpha = 1;
} });
X.kind('jj_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 엇갈린 팔에서 나가는 넓은 두 빛깔 빛. 톱니 무늬가 흐른다
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, L = (Math.hypot(tx - x, ty - y) + 34) * out(f * 6), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = V.calmN ? 0 : f * p.dur * 60, i, w = p.w * (f > 0.7 ? a : 1); U.frame(g, x, y, Math.atan2(ty - y, tx - x), function () { [[JJ.blue, 1.5,0.35],[JJ.blue, 1.12,1],[JJ.sky, 0.86,1],[JJ.hot, 0.5,1]].forEach(function (m) { g.globalAlpha = a * m[2]; poly(g, m[0],[[0, -w * 0.3 * m[1]],[L - 6, -w * m[1]],[L + w * 0.5,0],[L - 6, w * m[1]],[0, w * 0.3 * m[1]]]); }); g.globalAlpha = a; g.fillStyle = JJ.yel; for (i = 0; i < 7; i++) { var u = (i * 30 + k) % 210; if (u > L - 10) continue; var h = w * (0.3 + 0.7 * u / L) * 0.8; pts(g, [[u, -h],[u + 11,0],[u, h],[u + 5, h],[u + 16,0],[u + 5, -h]]); g.fill(); } }); g.globalAlpha = 1;
} });
function jjang(sid, big) {
  reg(sid, 'jjangi', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1).castPose(JJ.yel).sfx('leap'); },
    beat: function (c) {
      var o = c.o, a = c.a0, s = c.s0, L = 6, ex = o[0] + cos(a) * L * 0.72, ey = o[1] + sin(a) * L * 0.72, go = big ? 0.92 : 0.6, Q = marks(c), M = mid(Q, c); c.shake(0.2).stop(0.04).streak(big ? 10 : 6, a, W, 0.35,0.22).light(c.cx, c.cy, 36, JJ.yel, 0.5,0.3).fx('jj_dog', { x: o[0], y: o[1], a: a, s: s, len: L * 16, sz: 0.98, dur: 0.9 }); [0.1,0.26,0.42].forEach(function (t, i) { c.at(t, function () { c.sfx('step').shake(0.1); c.fx('jj_puff', { x: o[0] + cos(a) * (1.6 + i * 1.7), y: o[1] + sin(a) * (1.6 + i * 1.7), r: 11, s: s, dur: 0.36 }); }); }); c.hits(function (x, y) { c.burst(x, y - 0.2, [JJ.yel, W, JJ.pink], 3, { spd: 90, up: 50, life: 0.45, size: 2 }); }, 6);
      if (!big) { c.at(go, function () { c.boom('boom').shake(0.3).stop(0.06).flash(W, 0.06).light(ex, ey, 40, JJ.hot, 0.6,0.35).fx('jj_puff', { x: ex, y: ey, r: 40, s: s, ball: 1, dur: 0.78 }); bits(c, ex, ey, [JJ.fur, JJ.yel, JJ.pink], 14, { spd: 120, up: 80, grav: 120, life: 0.7, size: 2.6 }); }); return; }
      c.at(0.4, function () { c.sfx('charge').fx('jj_hero', { x: o[0] - s * 0.6, y: o[1], s: s, sz: 1.02, go: go - 0.4, dur: 1.4 }); }); c.at(go, function () { c.boom('thunder').shake(0.45).stop(0.09).flash(JJ.hot, 0.1).wash(JJ.blue, 0.1,0.8).light(M[0], M[1], 44, JJ.sky, 0.85,0.6).fx('jj_beam', { x: o[0] - s * 0.6, y: o[1] - 3.4, x1: M[0], y1: M[1], w: 17, dur: 0.72 }); c.at(0.12, function () { c.sfx('boom').fx('jj_puff', { x: M[0], y: M[1], r: 46, s: s, dur: 0.7 }); }); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: 38, n: 9, c: JJ.blue, dur: 2.3 }); bits(c, M[0], M[1],[JJ.sky, JJ.yel, W], 20); });
    } });
}


var SP = { ink: '#4a3410', yel: '#ffe03c', lit: '#fff48c', hole: '#c8a820', white: '#ffffff', brown: '#a8683c', red: '#e03c34', blue: '#4cb4f0', steel: '#ccd6de', dark: '#5c6874', bun: '#e8a048', bunL: '#ffc878', meat: '#6c3a24', leaf: '#6cc84c', tom: '#e8503c', cheese: '#ffc02c', bub: '#d0f4ff' };
X.kind('sp_bob', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 거품 속에서 뒤집개들이 바람개비처럼 돌다가, 거품을 깨고 하나가 크게 내려친다
  var el = f * p.dur, o = out(f * 5), a = min(1, f * 8) * min(1, (1 - f) * 6), i, fin = X.ease(sg(el, p.go - 0.2, p.go)), pop = sg(el, p.go - 0.24, p.go - 0.06), n = p.lean ? 4 : 6, wb = V.calmN ? 0 : sin(el * 11) * 0.05; function spat(b, al, r, z) { g.save(); g.rotate(b); g.scale(z, z); g.globalAlpha = al; pk(g, SP.ink, SP.brown, [[r - 36,-2.8],[r - 13,-2.8],[r - 13,2.8],[r - 36,2.8]], 2.2); disc(g, SP.yel, r - 31,0,1.3); g.fillStyle = SP.dark; g.fillRect(r - 13,-1.6,14,3.2); pk(g, SP.ink, SP.steel, [[r, -9],[r + 21,-11],[r + 21,11],[r, 9]], 2.4); poly(g, W, [[r + 2,-7],[r + 19,-8.6],[r + 19,-5],[r + 2,-4]]); g.fillStyle = SP.dark; for (var j = 0; j < 3; j++) g.fillRect(r + 5,-2.4 + j * 4,12,1.7); g.restore(); } put(g, x, y - 24, p.sz * o * (1 + wb), p.sz * o * (1 - wb), 0, function () { if (pop < 1) for (i = 0; i < n; i++) spat(V.calmN ? i * 1.05 : el * 19 + i * PI * 2 / n, a * (0.4 + 0.6 * i / n) * (1 - pop), 34,0.92); if (!pop) { g.globalAlpha = a * 0.2; disc(g, SP.bub, 0,0,58); g.globalAlpha = a; g.strokeStyle = SP.bub; g.lineWidth = 2.6; ell(g, 0,0,58,58); g.stroke(); g.globalAlpha = a * 0.9; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(0,0,49, PI * 1.08, PI * 1.42); g.stroke(); g.lineCap = 'butt'; disc(g, W, 30,34,4,3); } else if (pop < 1) for (i = 0; i < 12; i++) { var b = i * PI / 6; g.globalAlpha = 1 - pop; disc(g, SP.bub, cos(b) * (58 + pop * 22), sin(b) * (58 + pop * 22), 3.4 * (1 - pop) + 0.6); } if (fin) { g.translate(-8,4); spat(-2.3 + fin * 2.7, a, 44,1.5); } });
} });
X.kind('sp_flip', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅이 네모난 조각째로 들려 뒤집힌다
  var i, n = p.n, b, u, r, X1, Y1; for (i = 0; i < n; i++) { b = i / n * PI * 2 + 0.3; u = sg(f, i % 3 * 0.05,0.75 + i % 3 * 0.05); if (!u || u >= 1) continue; r = p.r * (0.7 + u * 0.4); X1 = x + cos(b) * r; Y1 = y + 6 + sin(b) * r * 0.56 - sin(PI * u) * (28 + i % 2 * 12); var c = cos(u * PI * 2), w = 11; put(g, X1, Y1,1,1, cos(b) * u * 0.8, function () { g.globalAlpha = min(1, (1 - u) * 5); var h = 7 * c; pk(g, '#3a2c20', c > 0 ? '#7cb85c' : '#8a6444', [[-w, -h],[w, -h],[w, h],[-w, h]], 2); poly(g, c > 0 ? '#5c4030' : '#6a9a4a', [[-w, h],[w, h],[w, h + 5],[-w, h + 5]]); }); } g.globalAlpha = 1;
} });
X.kind('sp_patty', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤집개가 쳐 날리는 고기 패티
  var i, u, b, r, X1, Y1; for (i = 0; i < p.n; i++) { u = min(1, f * 1.5 - i * 0.05); if (u <= 0 || u >= 1) continue; b = i / p.n * PI * 2 + p.b; r = p.r * u; X1 = x + cos(b) * r; Y1 = y - 4 + sin(b) * r * 0.58 - sin(PI * u) * 16; put(g, X1, Y1,1,0.4 + 0.6 * Math.abs(cos(u * 9 + i)), 0, function () { g.globalAlpha = 1; dk(g, '#2c160c', SP.meat, 0,0,8,6.6,2); g.fillStyle = '#4a2414'; g.fillRect(-5,-2.6,10,1.4); g.fillRect(-5,1.4,10,1.4); }); g.globalAlpha = 0.6; disc(g, W, X1 + 3, Y1 - 10 - u * 5,2.4 * (1 - u)); } g.globalAlpha = 1;
} });
X.kind('sp_burger', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빵, 고기, 치즈, 상추, 토마토, 빵이 차례로 떨어져 쌓였다가 튕긴다
  var el = f * p.dur, a = 1 - sg(f, 0.84,1), i, u, h, n = 6, sq = el > p.go ? sin(min(1, (el - p.go) / 0.3) * PI) * 0.24 : 0; put(g, x, y + 12, p.sz * (1 + sq * 0.6), p.sz * (1 - sq), 0, function () { for (i = 0; i < n; i++) { u = sg(el, i * p.go / (n + 0.6) * 0.9, i * p.go / (n + 0.6) * 0.9 + 0.13); if (!u) continue; h = (1 - u * u) * 150; g.globalAlpha = a * min(1, u * 3); g.save(); g.translate(0, -h - [0,10,18,21,27,33][i]); if (i === 0) pk(g, SP.ink, SP.bun, [[-39,-10],[39,-10],[37,-2],[28,2],[-28,2],[-37,-2]]); if (i === 1) { pk(g, '#2c160c', SP.meat, [[-41,-8],[41,-8],[42,-2],[38,2],[-38,2],[-42,-2]]); g.fillStyle = '#8a5030'; for (var j = 0; j < 5; j++) g.fillRect(-32 + j * 14,-5,8,2); } if (i === 2) pk(g, SP.ink, SP.cheese, [[-41,-4],[41,-4],[40,0],[26,0],[19,9],[12,0],[-14,0],[-22,7],[-29,0],[-40,0]], 2); if (i === 3) { g.fillStyle = SP.ink; puffs(g, [-3,-2,-1,0,1,2,3].map(function (z) { return [z * 12,-2,8]; })); g.fillStyle = SP.leaf; puffs(g, [-3,-2,-1,0,1,2,3].map(function (z) { return [z * 12,-2,6.6]; })); } if (i === 4) [-20,0,20].forEach(function (z) { pk(g, SP.ink, SP.tom, [[z - 15,-5],[z + 15,-5],[z + 15,1],[z - 15,1]], 2); }); if (i === 5) { g.beginPath(); g.moveTo(-41,2); g.bezierCurveTo(-42,-38,42,-38,41,2); g.closePath(); g.lineWidth = 2.6; g.strokeStyle = SP.ink; g.stroke(); g.fillStyle = SP.bun; g.fill(); g.beginPath(); g.moveTo(-34,-8); g.bezierCurveTo(-30,-30,8,-30,14,-24); g.quadraticCurveTo(-18,-22,-34,-8); g.fillStyle = SP.bunL; g.fill(); g.fillStyle = SP.lit; [[-18,-18],[-4,-23],[11,-21],[24,-13],[4,-13],[-24,-8],[16,-7]].forEach(function (q) { ell(g, q[0], q[1], 2.6,1.6); g.fill(); }); } g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('sp_bub', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오르는 비눗방울
  var i, u, X1, Y1, r; for (i = 0; i < p.n; i++) { u = (f * (0.8 + hs(i, 3) * 0.6)); if (u >= 1) continue; r = 3 + hs(i, 5) * 6; X1 = x + (hs(i, p.sd) - 0.5) * p.r * 2 + sin(u * 9 + i) * 5; Y1 = y + 10 + (hs(i, 9) - 0.5) * p.r - u * 74; g.globalAlpha = 0.85 * min(1, (1 - u) * 4); g.strokeStyle = SP.bub; g.lineWidth = 1.5; ell(g, X1, Y1, r, r); g.stroke(); g.globalAlpha *= 0.25; g.fillStyle = SP.bub; g.fill(); g.globalAlpha = 0.9 * min(1, (1 - u) * 4); disc(g, W, X1 - r * 0.35, Y1 - r * 0.4, r * 0.22); } g.globalAlpha = 1;
} });
function spong(sid, big) {
  var B = big ? [0.34,0.48,0.62,0.76,1.42] : [0.34,0.5,0.66,1.08], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.6] : [1,1,1,1.8], k: big ? 1.23 : 1.23, desc: big ? '뒤집개를 네 번 휘두르고, 겹겹이 떨어진 큰 햄버거로 누른다. 둘레 2칸 적에게 모두 더해 290%, 마지막에 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' : '뒤집개를 세 번 휘두르고 땅까지 뒤집는다. 둘레 2칸 적에게 모두 더해 220%, 마지막에 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  reg(sid, 'ppopa', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.7 : 1.2).castPose(SP.yel).sfx('water').fx('sp_bub', { x: o[0], y: o[1], r: 44, n: c.lite ? 7 : 14, dur: big ? 1.6 : 1.3 }); c.fx('sp_bob', { x: o[0], y: o[1], sz: big ? 0.92 : 0.9, go: big ? 1.0 : B[n], lean: c.lite, dur: big ? 1.05 : B[n] + 0.4 }); if (big) c.at(B[n] - 0.66, function () { c.sfx('fallWhistle').fx('sp_burger', { x: o[0], y: o[1] - 0.2, sz: 1.06, go: 0.66, dur: 1.2 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c); if (!last) { c.sfx(i % 2 ? 'slash' : 'whirl').shake(0.14).fx('sp_patty', { x: o[0], y: o[1], r: 62, n: big ? 6 : 5, b: i * 0.7, dur: 0.5 }); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: i * 1.2 + j, len: 28, w: 3, core: W, c: SP.steel, dur: 0.18 }); }); return; }
      c.boom('slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(SP.lit, big ? 0.09 : 0.07).light(o[0], o[1], 44, SP.yel, 0.7,0.4); if (big) c.wash(SP.yel, 0.08,0.7); c.fx('sp_flip', { x: o[0], y: o[1], r: big ? 54 : 40, n: c.lite ? 7 : big ? 12 : 10, dur: big ? 0.95 : 0.85 }); c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 48 : 36, n: 10, c: SP.ink, dur: 2.4 }); bits(c, o[0], o[1], big ? [SP.leaf, SP.tom, SP.cheese, SP.bun] : [SP.yel, '#7cb85c', '#8a6444'], big ? 22 : 13, { spd: 140, up: 90, grav: 200, life: 0.7, size: 2.8 });
    } });
}


var DR = { ink: '#1c2c4c', blue: '#2c98e8', lit: '#80ccff', white: '#ffffff', red: '#e83c40', gold: '#ffd040', pink: '#ff8cb4', pinkD: '#c84878', night: '#1c2464', star: '#fff4b0', green: '#58c468', steel: '#c4ced8', wood: '#d89c5c' };
X.kind('dr_cat', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허공에 뜬 반달 주머니. 속이 밤하늘처럼 깊고, 빛이 새어 나온다
  var el = f * p.dur, o = out(f * 5), a = 0.98 * min(1, f * 8) * min(1, (1 - f) * 6), sh = V.calmN ? 0 : sin(el * 26) * 1.6 * (1 - sg(el, p.go, p.go + 0.2)), i, b; put(g, x + sh, y - 12 + (V.calmN ? 0 : sin(el * 5) * 2), p.sz * o, p.sz * o, sh * 0.02, function () { for (i = 0; i < 9; i++) { b = -PI * (0.12 + 0.76 * i / 8) + (V.calmN ? 0 : sin(el * 3 + i) * 0.04); g.globalAlpha = a * 0.34; poly(g, DR.star, [[cos(b - 0.05) * 20,-8 + sin(b - 0.05) * 8],[cos(b) * (78 + i % 2 * 18), -8 + sin(b) * (78 + i % 2 * 18)],[cos(b + 0.05) * 20,-8 + sin(b + 0.05) * 8]]); } g.globalAlpha = a; g.beginPath(); g.moveTo(-34,-9); g.bezierCurveTo(-34,38,34,38,34,-9); g.closePath(); g.lineWidth = 3; g.strokeStyle = DR.ink; g.stroke(); g.fillStyle = DR.white; g.fill(); g.beginPath(); g.moveTo(10,24); g.bezierCurveTo(28,20,32,6,31,-6); g.quadraticCurveTo(24,14,10,24); g.fillStyle = '#d0dcf0'; g.fill(); g.strokeStyle = '#a8b8d8'; g.lineWidth = 1.6; g.setLineDash([4,3]); g.beginPath(); g.moveTo(-28,-3); g.bezierCurveTo(-27,30,27,30,28,-3); g.stroke(); g.setLineDash([]); dk(g, DR.ink, DR.night, 0,-8,34,5.4); pk(g, DR.ink, DR.white, [[-37,-8],[-33,-3.4],[0,0.6],[33,-3.4],[37,-8],[33,1],[0,6],[-33,1]], 2); for (i = 0; i < 7; i++) star4(g, i % 2 ? DR.star : W, -24 + i * 8,-9 + (i % 3 - 1) * 1.6,1.8 + (V.calmN ? 0 : Math.abs(sin(el * 7 + i)) * 1.6)); }); g.globalAlpha = 1;
} });
function gadget(g, i, k) {      // 도구 여섯: 머리에 꽂는 날개, 손전등, 큰 손목시계 보자기, 공기 대포, 떡, 작은 종
  if (i === 0) { g.fillStyle = DR.ink; g.fillRect(-1.4,-8,2.8,10); dk(g, DR.ink, DR.gold, 0,3,6,3.4,2); g.save(); g.scale(cos(k * 3), 1); pk(g, DR.ink, DR.gold, [[-16,-11],[0,-8.4],[16,-11],[16,-7],[0,-8],[-16,-7]], 1.8); g.restore(); } else if (i === 1) { pk(g, DR.ink, DR.green, [[-12,-3.4],[1,-3.4],[1,3.4],[-12,3.4]], 2); pk(g, DR.ink, DR.steel, [[1,-4],[8,-7],[8,7],[1,4]], 2); g.globalAlpha *= 0.6; poly(g, DR.star, [[9,-6],[28,-13],[28,13],[9,6]]); } else if (i === 2) { pk(g, DR.ink, DR.red, [[-12,-9],[10,-11],[13,8],[2,5],[-10,11]], 2); [[-5,-3],[5,-4],[0,4],[-6,5]].forEach(function (q) { dk(g, DR.ink, DR.white, q[0], q[1], 2.8,2.8,1); }); } else if (i === 3) { pk(g, DR.ink, DR.steel, [[-9,-6],[9,-7.6],[12,0],[9,7.6],[-9,6],[-13,0]], 2); disc(g, DR.ink, 9,0,3,6); g.fillStyle = DR.blue; g.fillRect(-5,-6,5,12); } else if (i === 4) { dk(g, DR.ink, DR.wood, 0,2,9.6,5,2); dk(g, DR.ink, '#b8743c', 0,-2,9.6,5,2); disc(g, '#e8b878', -2,-3.6,4,1.4); } else { dk(g, DR.ink, DR.gold, 0,0,7,7,2); g.fillStyle = DR.ink; g.fillRect(-7,-1.4,14,1.6); disc(g, DR.ink, 0,3,1.5); }
}
X.kind('dr_tools', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 주머니에서 분수처럼 솟아 우리 편에게 날아가는 도구
  var P = p.Q, n = p.n, i, u, q, X1, Y1, z; for (i = 0; i < n; i++) { u = sg(f, i / n * 0.5, i / n * 0.5 + 0.48); if (!u || u >= 1) continue; q = P[i % P.length]; var tx = q[0] * 16 + 8, ty = q[1] * 16 - 6, sx = (hs(i, 3) - 0.5) * 70; X1 = x + (tx - x) * u + sin(PI * u) * sx; Y1 = y - 10 + (ty - y + 10) * u - sin(PI * u) * (46 + hs(i, 5) * 34); z = (0.5 + 0.7 * sin(PI * min(1, u * 1.2))) * p.sz; put(g, X1, Y1, z, z, V.calmN ? 0 : sin(u * 7 + i) * 0.6, function () { g.globalAlpha = min(1, (1 - u) * 6); gadget(g, i % 6, f * p.dur * 12); }); g.globalAlpha = 0.7 * (1 - u); star4(g, DR.star, X1 - 9, Y1 + 9,4); } g.globalAlpha = 1;
} });
X.kind('dr_door', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 툭 떨어져 선 분홍 문. 열리면 밤하늘과 별길이 쏟아진다
  var el = f * p.dur, dr = sg(el, 0,0.13), op = X.ease(sg(el, p.go - 0.22, p.go)), a = 1 - sg(f, 0.88,1), i, sq = el > 0.13 ? sin(min(1, (el - 0.13) / 0.14) * PI) * 0.08 : 0, W0 = 23, H = 82; put(g, x, y + 9 - (1 - dr * dr) * 120, p.sz * (1 + sq), p.sz * (1 - sq), 0, function () { g.globalAlpha = a * op * 0.55; poly(g, DR.star, [[-W0, -H + 4],[W0, -H + 4],[W0 + 52,14],[-W0 - 52,14]]); g.globalAlpha = a; pk(g, DR.ink, DR.pinkD, [[-W0 - 6,0],[-W0 - 6, -H - 5],[W0 + 6, -H - 5],[W0 + 6,0]]); poly(g, DR.night, [[-W0,0],[-W0, -H],[W0, -H],[W0,0]]); if (op) { g.save(); g.beginPath(); g.rect(-W0, -H, W0 * 2, H); g.clip(); g.fillStyle = '#4454b8'; bf(g, '#5c6cd8', [[-26,-20],[-4,-44],[24,-78]], 9); bf(g, '#a8b4ff', [[-26,-20],[-4,-44],[24,-78]], 3); for (i = 0; i < 12; i++) star4(g, i % 3 ? W : DR.star, (hs(i, 3) - 0.5) * 42,-8 - hs(i, 5) * 70,1.6 + hs(i, 7) * 2.6 * (0.7 + 0.3 * sin(el * 8 + i))); dk(g, DR.ink, DR.star, 9,-62,7,7,0.1); disc(g, DR.night, 12,-64,6); g.restore(); } var w = W0 * 2 * (1 - op * 0.72); pk(g, DR.ink, DR.pink, [[-W0,0],[-W0, -H],[-W0 + w, -H + op * 9],[-W0 + w, op * 9]]); poly(g, '#ffb8d0', [[-W0 + w * 0.16, -H + 9],[-W0 + w * 0.84, -H + 9 + op * 6],[-W0 + w * 0.84, -H * 0.55 + op * 5],[-W0 + w * 0.16, -H * 0.55]]); poly(g, '#ffb8d0', [[-W0 + w * 0.16, -H * 0.46],[-W0 + w * 0.84, -H * 0.46 + op * 5],[-W0 + w * 0.84,-9 + op * 8],[-W0 + w * 0.16,-9]]); dk(g, DR.ink, DR.gold, -W0 + w * 0.88, -H * 0.5 + op * 5,2.6,2.6,1.4); }); if (op) for (i = 0; i < 12; i++) { var u = (el * 0.9 + hs(i, 3)) % 1, b = 0.2 + hs(i, 5) * 2.7; g.globalAlpha = a * op * (1 - u); star4(g, i % 2 ? DR.star : DR.lit, x + cos(b) * u * 96, y - 30 + sin(b) * u * 58,4.4); } g.globalAlpha = 1;
} });
X.kind('dr_care', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 도구가 닿은 우리 편: 방울이 울리고 둥근 빛이 감싼다
  var q = U.follow(V, p), o = out(f * 3), a = 1 - f, i, b; g.globalAlpha = a * 0.3; disc(g, DR.lit, q[0], q[1] - 4,15 * o, 17 * o); g.globalAlpha = a; g.strokeStyle = p.shield ? DR.gold : DR.lit; g.lineWidth = 2.2; ell(g, q[0], q[1] - 4,15 * o, 17 * o); g.stroke(); for (i = 0; i < 5; i++) { b = i * PI * 2 / 5 + f * 3; star4(g, i % 2 ? DR.star : W, q[0] + cos(b) * 18 * o, q[1] - 6 + sin(b) * 16 * o - f * 8,4 * a + 1); } g.globalAlpha = 1;
} });
function dora(sid, big) {
  reg(sid, 'doraeng', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.3).castPose(DR.lit).sfx('open'); },
    beat: function (c) {
      var o = c.o, s = c.s0, Q = pals(c, 7), go = big ? 1.12 : 0.62, i; if (!Q.length) Q = [[o[0], o[1], null]]; c.light(o[0], o[1], 40, DR.lit, 0.6,0.6).fx('dr_cat', { x: o[0] - (big ? s * 1.5 : 0), y: o[1] - 0.2, s: s, sz: big ? 0.86 : 1, go: go, dur: big ? 1.9 : 1.4 }); c.at(0.14, function () { c.sfx('coinLand').fx('dr_tools', { x: o[0] - (big ? s * 1.5 : 0), y: o[1] - 0.6, Q: Q, n: c.lite ? 6 : big ? 12 : 10, sz: 0.95, dur: big ? 1.25 : 1.05 }); }); for (i = 0; i < 4; i++) c.at(0.2 + i * 0.12, function () { c.sfx('runeTick'); });
      if (big) c.at(0.5, function () { c.sfx('slam').shake(0.2).fx('dr_door', { x: o[0] + s * 1.6, y: o[1] - 0.2, sz: 1, go: go - 0.5, dur: 1.65 }); }); c.at(go, function () { c.boom('heal').shake(big ? 0.2 : 0.12).flash(DR.star, big ? 0.09 : 0.06).light(o[0], o[1], 44, DR.star, 0.8,0.7); if (big) c.wash('#5c6cd8', 0.1,0.9); Q.forEach(function (q, j) { c.at(j * 0.04, function () { c.fx('dr_care', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], shield: big, dur: big ? 1 : 0.8 }); c.burst(q[0], q[1] - 0.4, [DR.star, DR.lit, W], big ? 5 : 4, { spd: 40, up: 60, grav: 10, life: 0.8, size: 2 }); }); }); });
    } });
}


var CN = { ink: '#14182c', suit: '#2c50a8', lit: '#5c88e0', red: '#e03840', skin: '#f6cfa8', hair: '#2c2430', glass: '#d8f4ff', shade: '#0a0a14', steel: '#c0ccd8', green: '#54f0a0', ball: '#ffffff', gray: '#c8ccd4', gold: '#ffd050' };
X.kind('cn_boy', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소매 밖으로 곧게 뻗은 손끝과 손목시계 (kick = 옆면이 초록으로 빛나는 신발)
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), q = X.ease(sg(el, p.go - 0.14, p.go)), s = p.s, i; if (!p.kick) { put(g, x + s * (-14 + q * 16), y - 20 + (1 - q) * 10, s * p.sz, p.sz, -0.04 + (1 - q) * 0.5, function () { g.globalAlpha = a; pk(g, CN.ink, CN.suit, [[-46,-11],[-10,-10],[-9,10],[-46,13]], 3); poly(g, CN.lit, [[-45,-9],[-12,-8],[-12,-4],[-45,-4]]); pk(g, CN.ink, W, [[-11,-10.6],[-5,-10],[-5,10],[-11,10.6]], 2); pk(g, CN.ink, CN.skin, [[-6,-8],[6,-9],[14,-10],[36 + q * 8,-8],[39 + q * 8,-5.6],[36 + q * 8,-3],[16,-2],[17,2],[15,5],[16,8],[12,11],[2,11],[-6,8]], 2.6); g.strokeStyle = CN.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(7,0); g.lineTo(16,0); g.moveTo(6,5); g.lineTo(15,5.4); g.stroke(); pk(g, CN.ink, CN.skin, [[0,-8],[6,-14],[13,-13],[8,-7]], 2); pk(g, CN.ink, CN.red, [[-5,-9.6],[1,-9.6],[1,10],[-5,10]], 1.8); dk(g, CN.ink, CN.steel, -2,-6,7.4,6.6,2.2); disc(g, CN.glass, -2,-6,5,4.4); g.save(); g.translate(-2,-12); g.rotate(-1.1 * sg(el, p.gl, p.gl + 0.14)); dk(g, CN.ink, CN.steel, 0,-3,7,2.4,1.6); g.restore(); if (q > 0.9) star4(g, W, 41 + q * 8,-5.6,7 + (V.calmN ? 0 : sin(el * 20) * 3)); }); g.globalAlpha = 1; return; }
  var bk = X.ease(sg(el, 0.1, p.go - 0.16)) * (1 - q), b = bk * 1.25 - q * 0.95; put(g, x, y - 30, s * p.sz, p.sz, b, function () { if (q > 0.05 && q < 1) { g.globalAlpha = a * 0.6; g.fillStyle = CN.green; g.beginPath(); g.arc(0,0,56, PI / 2, PI / 2 + 1.4); g.arc(0,0,40, PI / 2 + 1.4, PI / 2, true); g.closePath(); g.fill(); } g.globalAlpha = a; pk(g, CN.ink, CN.gray, [[-7,-4],[8,-4],[7,27],[-6,27]], 3); pk(g, CN.ink, W, [[-6,25],[7,25],[7,33],[-6,33]], 2); pk(g, CN.ink, CN.red, [[-9,32],[8,31],[15,38],[27,41],[30,47],[-10,47]], 3); pk(g, CN.ink, W, [[-11,46],[30,46],[29,51],[-10,51]], 2.2); g.strokeStyle = W; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(8 + i * 5,34 + i * 2.4); g.lineTo(5 + i * 5,39 + i * 1.6); } g.stroke(); dk(g, CN.ink, CN.green, -1,40,4.6,4.6,2); g.globalAlpha = a * (0.5 + bk * 0.5); g.strokeStyle = CN.green; g.lineWidth = 2; ell(g, 2,41,24 + bk * 8,14 + bk * 5); g.stroke(); for (i = 0; i < 5; i++) { var c = i * 1.26 + el * 9; volt(g, zig(2 + cos(c) * 12,41 + sin(c) * 8,2 + cos(c) * 38,41 + sin(c) * 25,3,5, i, kn(V, el, 18)), 1, W, CN.green, a * (0.3 + bk * 0.7)); } }); g.globalAlpha = 1;
} });
X.kind('cn_shadow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이의 등 뒤로 드러나는 새까만 그림자. 흰 눈과 웃음
  var q = U.follow(V, p), el = f * p.dur, o = X.ease(sg(f, 0.04,0.26)), a = 0.94 * min(1, f * 8) * min(1, (1 - f) * 4), br = sg(f, 0.72,1), j = V.calmN ? 0 : sin(el * 50) * (el > p.go ? 1.6 : 0.4); put(g, q[0] + j, q[1] + 10, p.sz * (1 + br * 0.3), p.sz * o * (1 - br * 0.3), 0, function () { g.globalAlpha = a; g.fillStyle = CN.shade; g.beginPath(); g.moveTo(-22,2); g.bezierCurveTo(-24,-26,-26,-34,-12,-39); g.bezierCurveTo(-20,-52,-14,-70,0,-70); g.bezierCurveTo(14,-70,20,-52,12,-39); g.bezierCurveTo(26,-34,24,-26,22,2); g.closePath(); g.fill(); poly(g, W, [[-10,-57],[-2.4,-53],[-3,-49.6],[-9,-51]]); poly(g, W, [[10,-57],[2.4,-53],[3,-49.6],[9,-51]]); disc(g, CN.red, -5.4,-52.4,1.1); disc(g, CN.red, 5.4,-52.4,1.1); if (el < p.go) { g.beginPath(); g.moveTo(-7,-46.4); g.quadraticCurveTo(0,-39,7,-46.4); g.quadraticCurveTo(0,-43,-7,-46.4); g.fillStyle = W; g.fill(); } else dk(g, W, CN.shade, 0,-44,2.6,3.2,1.4); }); g.globalAlpha = 1;
} });
X.kind('cn_aim', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 시계 뚜껑의 겨눔 자리가 모이고, 바늘 한 줄기
  var q = U.follow(V, p), el = f * p.dur, c = X.ease(sg(el, 0, p.go * 0.8)), a = min(1, f * 8) * (1 - sg(el, p.go + 0.1, p.dur)), r = 46 - 24 * c, i, b, t = sg(el, p.go - 0.06, p.go), Y1 = q[1] - 8, ox = x + p.s * 25, oy = y - 27; g.globalAlpha = a * 0.16; disc(g, CN.glass, q[0], Y1, r); g.globalAlpha = a; g.strokeStyle = CN.ink; g.lineWidth = 4; ell(g, q[0], Y1, r, r); g.stroke(); g.strokeStyle = CN.steel; g.lineWidth = 2; g.stroke(); g.strokeStyle = CN.red; g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 4; i++) { b = i * PI / 2; g.moveTo(q[0] + cos(b) * r * 1.16, Y1 + sin(b) * r * 1.16); g.lineTo(q[0] + cos(b) * 5, Y1 + sin(b) * 5); } g.stroke(); g.fillStyle = W; for (i = 0; i < 12; i++) { b = i * PI / 6; disc(g, W, q[0] + cos(b) * r * 0.86, Y1 + sin(b) * r * 0.86, i % 3 ? 1.1 : 2); } if (t > 0) { b = 1 - sg(el, p.go, p.go + 0.22); U.frame(g, ox, oy, Math.atan2(Y1 - oy, q[0] - ox), function () { var L = Math.hypot(q[0] - ox, Y1 - oy); g.globalAlpha = b; g.fillStyle = CN.lit; U.lens(g, 0, L * t, 3.4); g.fill(); g.fillStyle = W; U.lens(g, L * t * 0.3, L * t, 1.4); g.fill(); poly(g, CN.steel, [[L * t + 4,0],[L * t - 12,-1.8],[L * t - 12,1.8]]); }); } g.globalAlpha = 1;
} });
X.kind('cn_ball', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가며 커지는 축구공. 부딪혀 찌그러졌다가 튀어 나간다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), aft = sg(el, p.go + 0.08, p.dur), X1, Y1, r = p.r * (0.2 + 0.8 * X.ease(u)), sq = el > p.go && !aft ? 0.3 : 0, a = 1 - sg(aft, 0.6,1), i, j, b, d = Math.atan2(q[1] - y, q[0] - x), k = V.calmN ? 0.4 : el * 13 * p.s; X1 = x + (q[0] - x) * u * 0.9 + (aft ? cos(d) * -aft * 30 : 0); Y1 = y - 4 + (q[1] - 10 - y + 4) * u - (aft ? sin(PI * aft) * 60 : 0); if (!aft) { g.globalAlpha = 0.7; U.frame(g, X1, Y1, d, function () { [[CN.gold, 1.2],[CN.green, 0.86],[W, 0.45]].forEach(function (m) { poly(g, m[0],[[r * 0.4, -r * m[1]],[-r * 0.6, -r * m[1] * 1.05],[-r * (1.6 + hs(kn(V, el, 18), 3) * 0.5) - 26 * u, 0],[-r * 0.6, r * m[1] * 1.05],[r * 0.4, r * m[1]]]); }); }); } g.save(); g.translate(X1, Y1); g.rotate(d); g.scale(1 - sq, 1 + sq * 0.6); g.rotate(-d); g.globalAlpha = a; dk(g, CN.ink, CN.ball, 0,0, r, r, 2.6); g.save(); ell(g, 0,0, r, r); g.clip(); g.rotate(k); function pent(px, py, z, rt) { g.beginPath(); for (j = 0; j < 5; j++) { b = rt + j * PI * 2 / 5; g[j ? 'lineTo' : 'moveTo'](px + cos(b) * z, py + sin(b) * z); } g.closePath(); g.fillStyle = CN.ink; g.fill(); } pent(0,0, r * 0.32,0.3); g.strokeStyle = CN.ink; g.lineWidth = 1.6; for (i = 0; i < 5; i++) { b = 0.3 + i * PI * 2 / 5; g.beginPath(); g.moveTo(cos(b) * r * 0.32, sin(b) * r * 0.32); g.lineTo(cos(b) * r * 0.68, sin(b) * r * 0.68); g.lineTo(cos(b + 0.42) * r * 0.9, sin(b + 0.42) * r * 0.9); g.moveTo(cos(b) * r * 0.68, sin(b) * r * 0.68); g.lineTo(cos(b - 0.42) * r * 0.9, sin(b - 0.42) * r * 0.9); g.stroke(); pent(cos(b + 0.63) * r * 0.98, sin(b + 0.63) * r * 0.98, r * 0.28, b + 0.63); } g.restore(); g.globalAlpha = a * 0.2; disc(g, CN.lit, r * 0.2, r * 0.3, r * 0.76, r * 0.64); g.globalAlpha = a; disc(g, W, -r * 0.4, -r * 0.46, r * 0.16, r * 0.12); g.restore(); g.globalAlpha = 1;
} });
function conan(sid, big) {
  var B = big ? [0.92] : [0.72];
  U.combo(sid, { beats: B, w: [1], k: 1, desc: big ? '번쩍이는 신발로 찬 공이 날아가며 커진다. 6칸 안의 적 하나에게 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '검은 그림자를 손끝으로 가리키고, 손목시계의 바늘을 쏘아 6칸 안의 적 하나에게 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 맞은 사람이 대신 추리를 한다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'gonan', big, {
    cast: function (c) {
      con(c); var o = c.o, s = c.s0, Q = marks(c)[0] || [c.cx, c.cy, null], go = B[0], T = { x: Q[0], y: Q[1], tid: Q[2], lx: Q[0], ly: Q[1] }; function w(q) { for (var k in T) q[k] = q[k] == null ? T[k] : q[k]; return q; } c.dim(big ? 1.7 : 1.5).castPose(CN.lit).sfx('tellTick').fx('cn_shadow', w({ sz: big ? 0.95 : 0.9, go: go, dur: go + 0.62 })); c.fx('cn_boy', { x: o[0], y: o[1], s: s, sz: big ? 1.05 : 1.02, kick: big, gl: big ? 0.16 : 0.3, go: big ? go - 0.34 : 0.44, dur: go + 0.5 });
      if (big) { c.at(0.2, function () { c.sfx('charge').light(o[0], o[1], 30, CN.green, 0.7,0.4); }); c.at(go - 0.34, function () { c.boom('kick').shake(0.2).fx('cn_ball', w({ x: o[0] + s * 1.9, y: o[1] - 0.6, s: s, r: 33, go: 0.34, dur: 1 })); }); } else c.at(0.3, function () { c.sfx('ready').fx('cn_aim', w({ x: o[0], y: o[1], s: s, go: go - 0.3, dur: go - 0.3 + 0.4 })); });
    },
    beat: function (c) {
      var q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], a = c.a0; c.boom(big ? 'boom' : 'arrow').shake(big ? 0.45 : 0.22).stop(big ? 0.09 : 0.07).flash(big ? CN.gold : W, big ? 0.1 : 0.06).light(x, y, big ? 44 : 34, big ? CN.green : CN.lit, 0.8,0.4); if (big) { c.wash(CN.lit, 0.09,0.7); c.streak(12, a, CN.gold, 0.35,0.25).ring(x, y, 58, W, { dur: 0.4, w: 4 }); c.fx('crack', { x: x, y: y + 0.3, r: 40, n: 10, c: CN.green, dur: 2.4 }); bits(c, x, y, [CN.gold, CN.green, W], 22, { spd: 160, up: 70, grav: 150, life: 0.6, size: 2.6 }); } else { c.fx('uf_slit', { x: x, y: y, tid: q[2], lx: x, ly: y, jx: 0, jy: -6, a: a, len: 54, w: 2.4, core: W, c: CN.lit, dur: 0.3 }); c.spray(x, y - 0.4, [CN.lit, W, CN.shade], 9, a, 0.4, { spd: 130, up: 20, life: 0.4, size: 2 }); c.at(0.2, function () { c.sfx('curse'); c.burst(x, y - 1, [CN.shade, '#3c3c58'], 12, { spd: 60, up: 60, grav: -20, life: 0.7, size: 3 }); }); }
    } });
}


var KD = { ink: '#1c2040', white: '#ffffff', shade: '#c4d0ec', blue: '#3454c0', red: '#e03850', gold: '#f0c860', moon: '#f4f0d8', smoke: '#f0b8d8', night: '#28306c' };
function card(g, z, i, a) { g.globalAlpha = a; pk(g, KD.ink, KD.white, [[-6 * z, -8.6 * z],[6 * z, -8.6 * z],[6 * z, 8.6 * z],[-6 * z, 8.6 * z]], 1.7); g.fillStyle = i % 2 ? KD.red : KD.ink; var r = 3.4 * z; g.beginPath(); if (i % 4 < 2) { if (i % 2) { g.moveTo(0, -r * 1.4); g.lineTo(r, 0); g.lineTo(0, r * 1.4); g.lineTo(-r, 0); } else { g.moveTo(0, -r * 1.4); g.quadraticCurveTo(r * 1.9, r * 0.5, r * 0.3, r * 0.6); g.lineTo(r * 0.6, r * 1.4); g.lineTo(-r * 0.6, r * 1.4); g.lineTo(-r * 0.3, r * 0.6); g.quadraticCurveTo(-r * 1.9, r * 0.5,0, -r * 1.4); } } else if (i % 2) { g.moveTo(0, r * 1.3); g.quadraticCurveTo(-r * 2, -r * 0.4, -r * 0.6, -r); g.quadraticCurveTo(0, -r * 1.1,0, -r * 0.4); g.quadraticCurveTo(0, -r * 1.1, r * 0.6, -r); g.quadraticCurveTo(r * 2, -r * 0.4,0, r * 1.3); } else { g.arc(0, -r * 0.7, r * 0.6,0, PI * 2); g.arc(-r * 0.7, r * 0.2, r * 0.6,0, PI * 2); g.arc(r * 0.7, r * 0.2, r * 0.6,0, PI * 2); g.moveTo(-r * 0.4, r * 1.3); g.lineTo(0, -r * 0.2); g.lineTo(r * 0.4, r * 1.3); } g.closePath(); g.fill(); }
X.kind('kd_glide', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 달을 등지고 망토를 날개처럼 편 사람. 외알 안경이 빛난다
  var el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 7), w = V.calmN ? 0 : sin(el * 7), P = p.P, b = at(P, f * (P.length - 1)), s, i, m = p.moon ? a * 0.9 : 0; if (m) { g.globalAlpha = m * 0.25; disc(g, KD.moon, b[0], b[1] + 2,62); g.globalAlpha = m; disc(g, KD.moon, b[0], b[1] + 2,49); g.globalAlpha = m * 0.5; disc(g, '#d8d4b0', b[0] - 20, b[1] - 12,9); disc(g, '#d8d4b0', b[0] + 24, b[1] + 16,7); disc(g, '#d8d4b0', b[0] - 6, b[1] + 32,6); } put(g, b[0], b[1], p.sz, p.sz, p.s * 0.1 + w * 0.05, function () { g.globalAlpha = a; for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); pk(g, KD.ink, KD.white, [[3,-9],[22,-23 - w * 2],[62,-26 - w * 5],[80,-13 - w * 5],[60,-12 - w * 3],[58,2 - w * 3],[42,-4],[37,12],[23,3],[14,17],[4,6]]); poly(g, KD.shade, [[5,-4],[40,-17 - w * 3],[78,-13 - w * 5],[60,-12 - w * 3],[58,2 - w * 3],[42,-4],[37,12],[23,3],[14,17],[4,6]]); g.strokeStyle = KD.blue; g.lineWidth = 1.3; g.beginPath(); g.moveTo(5,-5); g.lineTo(58,-21 - w * 5); g.moveTo(5,-3); g.lineTo(42,-6); g.moveTo(5,0); g.lineTo(23,2); g.stroke(); g.restore(); } lim(g, KD.ink, KD.white, [[-3,8],[-6,20],[-10,31]], 3.2); lim(g, KD.ink, KD.white, [[3,8],[5,20],[2,32]], 3.2); pk(g, KD.ink, KD.white, [[-7,-9],[7,-9],[6,10],[-6,10]]); poly(g, KD.blue, [[-3.4,-9],[3.4,-9],[2,5],[-2,5]]); poly(g, KD.red, [[-1.6,-9],[1.6,-9],[1,0],[-1,0]]); lim(g, KD.ink, KD.white, [[-6,-6],[-15,-3],[-13,5]], 2.7); lim(g, KD.ink, KD.white, [[6,-6],[15,-3],[24,4]], 2.7); for (i = 0; i < 4; i++) { g.save(); g.translate(26,5); g.rotate(0.2 + i * 0.32); g.translate(0,-8); card(g, 0.6, i, a); g.restore(); } g.globalAlpha = a; dk(g, KD.ink, '#f6d4b0', 0,-17,6.8,7.4,2); poly(g, KD.night, [[0,-24],[7,-21],[6.6,-13],[2,-10]]); pk(g, KD.ink, KD.white, [[-12,-21],[12,-21],[11,-24.6],[7.6,-24.6],[8,-38],[-8,-38],[-7.6,-24.6],[-11,-24.6]], 2); poly(g, KD.blue, [[-7.6,-25],[7.6,-25],[7.8,-29],[-7.8,-29]]); dk(g, KD.gold, '#e8f8ff', -3,-17,3,3,1.4); star4(g, W, -3,-18,4 + 4 * Math.abs(sin(el * 5))); }); g.globalAlpha = 1;
} });
X.kind('kd_card', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 회전하며 날아가 꽂히는 카드
  var q = U.follow(V, p), u = min(1, f * p.dur / p.go), a = f > 0.8 ? (1 - f) * 5 : 1, X1 = x + (q[0] + p.jx - x) * u, Y1 = y + (q[1] - 4 + p.jy - y) * u - sin(PI * u) * 12, b = Math.atan2(q[1] - y, q[0] - x); if (u < 1) U.frame(g, X1, Y1, b, function () { g.globalAlpha = 0.7; g.fillStyle = KD.shade; U.lens(g, -46,0,2.6); g.fill(); }); put(g, X1, Y1, u < 1 ? Math.max(0.2, Math.abs(cos(f * 40))) : 1,1, u < 1 ? (V.calmN ? 0.5 : f * 30) : b + 1.3 + p.i * 0.4, function () { card(g, p.sz, p.i, a); });
} });
X.kind('kd_fan', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 카드들이 부채로 펼쳐졌다가 한꺼번에 내리꽂힌다
  var el = f * p.dur, o = out(el / (p.go * 0.5)), q = sg(el, p.go - 0.12, p.go), a = 1 - sg(f, 0.78,1), n = p.n, i, b, X1, Y1; q *= q; for (i = 0; i < n; i++) { b = -PI / 2 + ((i + 0.5) / n - 0.5) * 2.6 * o; var tx = x + ((i + 0.5) / n - 0.5) * p.r * 2.1, ty = y + (i % 3 - 1) * 14; X1 = x + cos(b) * p.r; Y1 = y - 20 + sin(b) * p.r * 1.05; put(g, X1 + (tx - X1) * q, Y1 + (ty - Y1) * q, 1,1, (b + PI / 2) * (1 - q) + q * (PI + (i % 2 ? 0.3 : -0.3)), function () { card(g, p.sz, i, a * min(1, f * 9)); }); } g.globalAlpha = 1;
} });
X.kind('kd_dove', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하얀 비둘기 떼가 사방으로 날아오른다
  var i, n = p.n, el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 3), b, d, X1, Y1, fl, s; for (i = 0; i < n; i++) { b = -PI * (0.06 + 0.88 * (i + 0.5) / n) + (hs(i, 3) - 0.5) * 0.3; d = out(f * 1.3) * p.r * (0.6 + hs(i, 5) * 0.8); X1 = x + cos(b) * d; Y1 = y - 6 + sin(b) * d - f * 26; fl = V.calmN ? 0.5 : sin(el * 24 + i * 2); s = cos(b) < 0 ? -1 : 1; put(g, X1, Y1, s * p.sz, p.sz, b * 0.2 * s, function () { g.globalAlpha = a; pk(g, KD.ink, KD.shade, [[2,-2],[-5,-4 - fl * 15],[-14,-6 - fl * 17],[-10,0],[-3,2]], 1.5); pk(g, KD.ink, KD.white, [[12,-5],[16,-3],[12,-2],[8,3],[-3,5],[-16,7],[-19,3],[-7,0],[3,-4],[7,-7]], 1.6); pk(g, KD.ink, KD.white, [[4,-1],[0,-6 - fl * 16],[-8,-9 - fl * 19],[-7,0],[-1,3]], 1.5); disc(g, KD.ink, 10,-5,0.9); }); } g.globalAlpha = 1;
} });
function kaito(sid, big) {
  var B = big ? [0.36,0.49,0.62,0.75,1.28] : [0.36,0.5,0.64,1.02], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.6], k: big ? 1.297 : 1.285, desc: big ? '달을 등지고 날며 카드를 네 번 쏘고, 비둘기 떼와 함께 흩어진다. 적 넷에게 모두 더해 230%. 마지막에 공격을 10초 동안 25% 낮추고 게이지도 30 깎는다. 나는 다른 자리로 옮긴다. 약점: 어두운 땅에서 세고 밝은 들판에서 약하다.' : '카드 총으로 적 넷의 손을 네 번 맞혀 모두 더해 180%. 무기를 놓친 적은 9초 동안 공격이 20% 낮아진다. 연기와 함께 나는 다른 자리로 옮긴다. 약점: 어두운 땅에서 세고 밝은 들판에서 약하다.' });
  reg(sid, 'kaitokid', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, M = mid(marks(c), c), P = trail([[o[0], o[1] - 1],[o[0] - s * 0.6, o[1] - 3.6],[M[0], M[1] - 4.2],[M[0] + s * 2, M[1] - 4.4],[M[0] + s * 5, M[1] - 8.6]].map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 6); c.kd = P; c.dim(big ? 1.8 : 1.4).castPose(KD.shade).sfx('swoosh').fx('kd_glide', { x: o[0], y: o[1], P: P, s: s, sz: big ? 0.98 : 0.86, moon: big, dur: B[n] + 0.4 }); c.at(B[n] - 0.42, function () { M = mid(marks(c), c); c.sfx('flip').fx('kd_fan', { x: M[0], y: M[1], r: big ? 60 : 42, n: big ? 11 : 7, sz: big ? 1.7 : 1.4, go: 0.42, dur: big ? 0.95 : 0.8 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c), b = at(c.kd, B[i] / (B[n] + 0.4) * (c.kd.length - 1)); if (!last) { c.sfx('arrow').shake(0.1); Q.slice(0,5).forEach(function (q, j) { c.fx('kd_card', { x: b[0] / 16, y: b[1] / 16, tid: q[2], lx: q[0], ly: q[1], jx: (i - 1) * 6, jy: (j % 2) * 5 - 3, i: i + j, sz: 0.8, go: 0.09, dur: 0.44 }); c.burst(q[0], q[1],[W, KD.shade, KD.gold], 2, { spd: 80, up: 20, life: 0.3, size: 1.8 }); }); return; }
      c.boom('slash').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.06).flash(W, big ? 0.09 : 0.06).light(M[0], M[1], 44, KD.moon, 0.7,0.4); if (big) c.wash(KD.blue, 0.1,0.9); c.at(0.1, function () { c.sfx('wind').fx('kd_smoke', { x: M[0], y: M[1], r: big ? 50 : 34, dur: 0.8 }); if (big) c.fx('kd_dove', { x: M[0], y: M[1], r: 96, n: c.lite ? 6 : 11, sz: 0.95, dur: 1.15 }); }); Q.slice(0,5).forEach(function (q) { bits(c, q[0], q[1],[W, KD.red, KD.gold], 4); });
    } });
}
X.kind('kd_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 연분홍 연막
  var o = out(f * 3), a = 0.72 * (1 - f), i, b, L = []; for (i = 0; i < 9; i++) { b = i * 0.7; L.push([x + cos(b) * p.r * o * (0.5 + (i % 3) * 0.24), y + sin(b) * p.r * 0.5 * o - f * 12, p.r * 0.32 * (1 - f * 0.3)]); } g.globalAlpha = a; g.fillStyle = KD.smoke; puffs(g, L); g.globalAlpha = a * 0.8; g.fillStyle = W; puffs(g, L.map(function (q) { return [q[0] - 2, q[1] - 3, q[2] * 0.7]; })); g.globalAlpha = 1;
} });


var PR = { ink: '#1c2c50', blue: '#2c6cd0', lit: '#78b0f8', white: '#ffffff', shade: '#c4d8f0', beak: '#ff9c28', hat: '#f08c30', hatL: '#ffc068', glass: '#c8f0ff', snow: '#f4faff', red: '#e84c40', wood: '#8a5a34' };
function peng(g, a, fl, face) {      // 비행 모자와 물안경을 쓴 펭귄 (앞이 +x 로 엎드려 난다)
  g.globalAlpha = a; pk(g, PR.ink, PR.beak, [[-24,3],[-38,0],[-40,6],[-26,9]], 2); pk(g, PR.ink, PR.beak, [[-24,-4],[-37,-8],[-40,-2],[-26,2]], 2); dk(g, PR.ink, PR.blue, -8,1,19,13.4); g.beginPath(); g.ellipse(-5,6,15,8,0.1,0, PI * 2); g.fillStyle = PR.white; g.fill(); pk(g, PR.ink, PR.blue, [[-4,-8],[-12,-14 - fl * 19],[-24,-17 - fl * 22],[-24,-9 - fl * 13],[-14,-3]], 2.2); dk(g, PR.ink, PR.hat, 13,-8,16.4,15.4); poly(g, PR.hatL, [[2,-16],[10,-21],[18,-20],[10,-15]]); g.beginPath(); g.ellipse(18,-5,11.6,11,0,0, PI * 2); g.fillStyle = PR.white; g.fill(); pk(g, PR.ink, PR.hat, [[2,-3],[8,-1],[9,8],[3,9],[0,3]], 2); dk(g, PR.ink, PR.glass, 15,-9,6,6,2.2); dk(g, PR.ink, PR.glass, 25.6,-8,5,5.8,2.2); disc(g, PR.ink, 16.6,-8.4,2.2,2.8); disc(g, PR.ink, 26,-7.6,1.9,2.6); g.strokeStyle = W; g.lineWidth = 1.4; g.beginPath(); g.moveTo(11.6,-12); g.lineTo(14,-13.4); g.moveTo(23,-11.4); g.lineTo(25,-12.6); g.stroke(); pk(g, PR.ink, PR.beak, [[20,-3],[33,0],[21,5]], 1.8); if (face) { g.fillStyle = PR.red; g.beginPath(); g.ellipse(24,5,3,2.2,0.3,0, PI * 2); g.fill(); }
}
X.kind('pr_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 날개를 파닥이며 올라, 가장 높은 데서 잠깐 떴다가 내리꽂힌다
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, u = min(1, el / p.go), h = 104, X1, Y1, b, i, q = u < 0.55 ? out(u / 0.55) : 1, d = sg(u, 0.62,1), fl = V.calmN ? 0.4 : sin(el * 46); d *= d; X1 = x + (tx - p.s * 34 - x) * q + p.s * 34 * d; Y1 = y - 6 - h * q + (ty - y + 6 + h) * d; b = u < 0.55 ? -0.9 * (1 - q) - 0.1 : -0.1 + d * 1.25; g.fillStyle = PR.snow; for (i = 0; i < 6; i++) { var t = max(0, u - i * 0.05), qq = t < 0.55 ? out(t / 0.55) : 1, dd = sg(t, 0.62,1); g.globalAlpha = 0.6 - i * 0.09; disc(g, PR.snow, x + (tx - p.s * 34 - x) * qq + p.s * 34 * dd * dd - p.s * 10, y - 6 - h * qq + (ty - y + 6 + h) * dd * dd, 9 - i); } if (el > p.go) return; if (d > 0.05) U.frame(g, X1, Y1, Math.atan2(h, p.s * 34), function () { g.globalAlpha = 0.7; g.fillStyle = PR.lit; U.lens(g, -90,10,17); g.fill(); g.fillStyle = W; U.lens(g, -70,10,9); g.fill(); }); put(g, X1, Y1, p.s * p.sz, p.sz, b, function () { peng(g, 1, d > 0.05 ? -0.5 : fl * 0.5 + 0.5, d > 0.05); });
} });
X.kind('pr_snow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 눈이 왕관처럼 튀어 오른다. 끝이 둥근 눈기둥들
  var o = out(f * 3.2), dn = sg(f, 0.4,1), a = 1 - sg(f, 0.65,1), n = p.n, i, b, A = [], r = p.r * (0.35 + 0.65 * o); for (i = 0; i < n; i++) A.push(i / n * PI * 2 + 0.2); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { var X1 = x + cos(b) * r, Y1 = y + 9 + sin(b) * r * 0.54, h = p.h * o * (0.7 + hs(i, 3) * 0.5) * (1 - dn * dn), tx = X1 + cos(b) * h * 0.55, ty = Y1 - h; g.globalAlpha = a; var w = r * PI / n * 1.25 + 5; [[PR.shade, 2.6,1.08],[PR.snow, 0,1]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); g.moveTo(X1 - w, Y1 + m[1]); g.quadraticCurveTo(X1 - w * 0.2, Y1 - h * 0.25, tx + m[1], ty); g.quadraticCurveTo(X1 + w * 0.3, Y1 - h * 0.25, X1 + w * m[2], Y1 + m[1]); g.quadraticCurveTo(X1, Y1 + 8, X1 - w, Y1 + m[1]); g.fill(); }); disc(g, PR.snow, tx + cos(b) * 5, ty - 5 + dn * 26,3.4); disc(g, PR.snow, tx + cos(b) * 13 * (1 + dn), ty - 13 + dn * 44,2.2); }); g.globalAlpha = 1;
} });
X.kind('pr_drift', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 내려앉은 자리에 남는 펭귄 모양의 눈 자국
  var o = out(f * 5), a = 0.86 * (1 - sg(f, 0.6,1)), i; g.globalAlpha = a; g.fillStyle = PR.shade; puffs(g, [0,1,2,3,4,5,6,7].map(function (i) { var b = i * PI / 4; return [x + cos(b) * p.r * 0.66 * o, y + 9 + sin(b) * p.r * 0.34 * o, p.r * 0.3 * o]; })); disc(g, PR.snow, x, y + 7, p.r * 0.86 * o, p.r * 0.46 * o); g.globalAlpha = a * 0.75; disc(g, '#9cb8dc', x, y + 8,14,8); disc(g, '#9cb8dc', x + p.s * 14, y + 6,8.6,6); pts(g, [[x - 6, y + 2],[x - 16, y - 6],[x + 4, y + 1]]); g.fill(); pts(g, [[x - 6, y + 14],[x - 14, y + 21],[x + 4, y + 15]]); g.fill(); g.globalAlpha = 1;
} });
X.kind('pr_roll', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 구르며 커지는 눈덩이 위에서 펭귄이 뒤뚱뒤뚱 달린다. 멈추면 눈사람
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go)), st = sg(el, p.go, p.go + 0.16), a = 1 - sg(f, 0.86,1), r = 9 + 27 * u, X1 = x + p.s * (-104 * (1 - u)), i, k = V.calmN ? 0 : u * 11 * p.s, sq = st && st < 1 ? sin(st * PI) * 0.12 : 0; g.globalAlpha = a * 0.7; g.fillStyle = PR.snow; if (u < 1) puffs(g, [0,1,2,3,4].map(function (i) { return [X1 - p.s * (r + i * 9), y + 9 - (i % 2) * 5,7 - i]; })); put(g, X1, y + 12 - r, 1 + sq, 1 - sq, 0, function () { g.globalAlpha = a; dk(g, PR.ink, PR.snow, 0,0, r, r, 2.8); g.save(); ell(g, 0,0, r, r); g.clip(); disc(g, PR.shade, r * 0.2, r * 0.42, r * 0.95, r * 0.8); disc(g, PR.snow, -r * 0.1, -r * 0.16, r * 0.86, r * 0.8); g.rotate(k); g.fillStyle = PR.shade; for (i = 0; i < 5; i++) disc(g, PR.shade, cos(i * 1.3) * r * 0.6, sin(i * 1.3) * r * 0.6, r * 0.1); g.restore(); if (st) { g.globalAlpha = a * st; [-6,6,18].forEach(function (v) { disc(g, PR.ink, 0, v - 4,2.8); }); bf(g, PR.wood, [[-r + 4,-4],[-r - 16,-18],[-r - 24,-16]], 1.8); bf(g, PR.wood, [[r - 4,-4],[r + 16,-20],[r + 25,-19]], 1.8); g.save(); g.translate(0, -r - 13 - (1 - st) * 60); dk(g, PR.ink, PR.snow, 0,0,19,18,2.8); pk(g, PR.ink, PR.red, [[-18,11],[18,11],[19,19],[-19,19]], 2.4); pk(g, PR.ink, PR.red, [[10,17],[18,16],[20,36],[12,36]], 2.2); disc(g, PR.ink, -6,-4,2.6,3); disc(g, PR.ink, 6,-4,2.6,3); pk(g, PR.ink, PR.beak, [[-1,0],[15,3],[-1,6]], 1.8); g.strokeStyle = PR.ink; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-9,7); g.quadraticCurveTo(0,13,8,8); g.stroke(); pk(g, PR.ink, PR.hat, [[-19,-10],[-14,-21],[0,-25],[14,-21],[19,-10],[0,-14]], 2.4); dk(g, PR.ink, PR.glass, -6,-17,5,4.4,2); dk(g, PR.ink, PR.glass, 6,-17,5,4.4,2); g.restore(); } else { g.save(); g.translate(0, -r - 17); g.scale(p.s * 0.8,0.8); g.rotate((V.calmN ? 0 : sin(el * 26) * 0.2) - 1.1); g.translate(4,0); peng(g, a, V.calmN ? 0.4 : sin(el * 40) * 0.5 + 0.5,1); g.restore(); } }); g.globalAlpha = 1;
} });
function poro(sid, big) {
  reg(sid, 'pororo', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.2).castPose(PR.lit).sfx('leap'); },
    mark: function (c, e) { c.at(e.dur * 0.55, function () { c.sfx('fallWhistle'); }); c.fx('pr_fly', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, s: c.s0, sz: big ? 1.1 : 1, go: e.dur, dur: e.dur + 0.12 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('slam').sfx('iceBreak').shake(big ? 0.34 : 0.32).stop(0.07).flash(PR.snow, 0.08).light(x, y, 44, PR.lit, 0.6,0.4).fx('pr_snow', { x: x, y: y, r: big ? 36 : 40, h: big ? 32 : 40, n: c.lite ? 8 : 13, dur: big ? 0.7 : 0.95 }); c.fx('pr_drift', { x: x, y: y, r: big ? 46 : 40, s: c.s0, dur: big ? 2 : 1.6 }); bits(c, x, y, [PR.snow, PR.shade, PR.lit], 15, { spd: 130, up: 100, grav: 170, life: 0.75, size: 3 }); if (!big) return;
      c.at(0.3, function () { c.sfx('quakeHit').fx('pr_roll', { x: x, y: y, s: c.s0, go: 0.52, dur: 1.4 }); }); c.at(0.82, function () { c.boom('quakeHit').shake(0.45).stop(0.09).flash(PR.snow, 0.1).wash(PR.lit, 0.1,0.8).light(x, y, 44, PR.snow, 0.75,0.5).fx('pr_snow', { x: x, y: y, r: 60, h: 44, n: c.lite ? 9 : 15, dur: 0.95 }); bits(c, x, y, [PR.snow, PR.shade, PR.lit], 20, { spd: 160, up: 110, grav: 180, life: 0.8, size: 3.2 }); });
    } });
}


var DL = { ink: '#143c30', green: '#58c86c', lit: '#a8f08c', dark: '#2c8c50', belly: '#f0ffd8', red: '#f05860', ice: '#b8ecff', iceL: '#f4feff', iceD: '#5cb0dc', water: '#48b0f0', pale: '#c8f0ff', star: '#fff08c', pink: '#ff90c0' };
X.kind('dl_dino', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바닥에 어리는 초록 꼬리 그림자와, 허공에 켜지는 손끝의 별빛
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), q = X.ease(sg(el, 0.08,0.3)), i, w = V.calmN ? 0 : sin(el * 7) * 7, P = [], u, X1 = x + p.s * 24 * p.sz, Y1 = y - 34 * p.sz, R; for (i = 0; i <= 10; i++) { u = i / 10; P.push([x - p.s * (4 + u * 46) * p.sz, y + 9 + sin(u * 3.4) * 5 - u * u * (22 + w) * p.sz]); } g.globalAlpha = a * 0.5; bf(g, DL.dark, P, function (v) { return 11 * (1 - v) + 0.6; }); g.globalAlpha = a * 0.42; bf(g, DL.green, P.map(function (c) { return [c[0], c[1] - 2]; }), function (v) { return 7 * (1 - v) + 0.3; }); R = 9 + q * 10 + (V.calmN ? 0 : sin(el * 18) * 2); g.globalAlpha = a * 0.26; disc(g, DL.star, X1, Y1, R * 1.5); g.globalAlpha = a; star4(g, DL.star, X1, Y1, R * q + 2); put(g, X1, Y1,1,1, PI / 4, function () { g.globalAlpha = a; star4(g, DL.pink, 0,0, R * 0.6 * q); }); star4(g, W, X1, Y1, R * 0.5 * q + 1); for (i = 0; i < 14; i++) { u = V.calmN ? i / 14 : (el * 1.15 + i / 14) % 1; var b = u * 7 + i * 0.4, d = 12 + u * 46; g.globalAlpha = a * q * (1 - u); star4(g, [DL.star, W, DL.pink, DL.lit][i % 4], X1 + p.s * u * 34 + cos(b) * d * 0.5, Y1 - u * 34 + sin(b) * d * 0.34,5.4 * (1 - u) + 1); } g.globalAlpha = 1;
} });
function berg(g, w, h, a) {      // 각진 얼음 덩이 (밑이 0)
  g.globalAlpha = a; pk(g, DL.ink, DL.ice, [[-w, -h * 0.18],[-w * 0.86, -h * 0.56],[-w * 0.52, -h * 0.62],[-w * 0.36, -h * 0.95],[-w * 0.04, -h],[w * 0.2, -h * 0.72],[w * 0.5, -h * 0.82],[w * 0.8, -h * 0.5],[w, -h * 0.2],[w * 0.62,0],[-w * 0.6,0]], 2.8); poly(g, DL.iceL, [[-w * 0.94, -h * 0.2],[-w * 0.82, -h * 0.53],[-w * 0.5, -h * 0.59],[-w * 0.34, -h * 0.91],[-w * 0.1, -h * 0.95],[-w * 0.24, -h * 0.5],[-w * 0.6, -h * 0.3]]); poly(g, DL.iceD, [[w * 0.2, -h * 0.7],[w * 0.48, -h * 0.79],[w * 0.77, -h * 0.48],[w * 0.95, -h * 0.2],[w * 0.6, -h * 0.03],[w * 0.36, -h * 0.34]]); g.strokeStyle = W; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-w * 0.1, -h * 0.86); g.lineTo(w * 0.06, -h * 0.5); g.lineTo(-w * 0.08, -h * 0.16); g.moveTo(w * 0.06, -h * 0.5); g.lineTo(w * 0.3, -h * 0.3); g.stroke(); }
X.kind('dl_pour', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에 뜬 얼음 덩이가 기울며 물을 쏟는다
  var el = f * p.dur, o = out(el / 0.26), tl = X.ease(sg(el, p.go - 0.3, p.go - 0.06)), w = sg(el, p.go - 0.16, p.go), a = 1 - sg(f, 0.82,1), H = 86, k = V.calmN ? 0 : el * 22, i, P, tail = sg(el, p.go + 0.3, p.dur); if (w) { [[DL.water, 15,0.85],[DL.pale, 9,1],[W, 3.4,1]].forEach(function (m, z) { P = []; for (i = 0; i <= 8; i++) { var u = tail * 0.9 + (w - tail * 0.9) * i / 8; P.push([x + p.s * (24 - 24 * Math.min(1, u * 1.7)) + sin(u * 9 - k + z) * 2, y - H + 6 + u * (H + 2)]); } g.globalAlpha = a * m[2]; bf(g, m[0], P, function (v) { return m[1] * (0.6 + 0.5 * v); }); }); } put(g, x - p.s * 4, y - H + 12 + (V.calmN ? 0 : sin(el * 8) * 2) - (1 - o) * 30, p.s * o, o, tl * 0.62, function () { berg(g, 36,46, a * min(1, f * 9)); g.globalAlpha = a * (1 - tl); star4(g, DL.star, -26,-44,7); star4(g, W, 28,-40,6); }); g.globalAlpha = 1;
} });
X.kind('dl_wash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바닥을 훑고 지나가는 둥근 물결. 얼음 조각이 떠 있다
  var o = out(f * 2), a = 1 - sg(f, 0.5,1), r = p.r * o, i, b, n = 14, k = V.calmN ? 0 : f * 8; y += 6; g.globalAlpha = a * 0.3; disc(g, DL.water, x, y, r, r * 0.54); [[DL.water, 1.1,0],[DL.pale, 0.72,-1],[W, 0.3,-2]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + k * 0.1; var h = p.h * m[1] * (0.7 + 0.4 * sin(i * 2.3 + k)) * (1 - o * 0.4), X1 = x + cos(b) * r, Y1 = y + sin(b) * r * 0.54 + m[2]; g.moveTo(X1 - 10, Y1); g.quadraticCurveTo(X1 - 4, Y1 - h * 1.3, X1 + cos(b) * h * 0.7, Y1 - h); g.quadraticCurveTo(X1 + 5, Y1 - h * 0.4, X1 + 10, Y1); g.quadraticCurveTo(X1, Y1 + 5, X1 - 10, Y1); } g.fill(); }); for (i = 0; i < 6; i++) { b = i * 1.05 + 0.4; put(g, x + cos(b) * r * 0.74, y + sin(b) * r * 0.4 - Math.abs(sin(k + i)) * 4,1,1, sin(k + i) * 0.3, function () { berg(g, 6 + i % 3 * 2,9, a); }); } g.globalAlpha = 1;
} });
X.kind('dl_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 빙하가 비스듬히 미끄러져 내려와 쿵 박히고 금이 간다
  var el = f * p.dur, u = sg(el, p.go - 0.42, p.go), br = sg(el, p.go + 0.42, p.dur), i, X1, Y1; u *= u; X1 = x - p.s * 90 * (1 - u); Y1 = y + 12 - 130 * (1 - u); if (el < p.go - 0.42) return; if (u < 1) U.frame(g, X1, Y1 - 36, Math.atan2(130, p.s * 90), function () { g.globalAlpha = 0.6; g.fillStyle = DL.pale; [-24,0,24].forEach(function (v) { g.save(); g.translate(0, v); U.lens(g, -120,0,5); g.fill(); g.restore(); }); }); if (!br) put(g, X1, Y1, p.sz, p.sz, -p.s * 0.16 * (1 - u), function () { berg(g, 50,68,1); if (el > p.go) { g.strokeStyle = DL.iceD; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-6,-66); g.lineTo(4,-44); g.lineTo(-10,-26); g.lineTo(3,-2); g.moveTo(4,-44); g.lineTo(28,-30); g.moveTo(-10,-26); g.lineTo(-34,-18); g.stroke(); } }); else for (i = 0; i < 9; i++) { var b = i * 0.7 + 0.2, d = out(br) * (34 + hs(i, 3) * 40); put(g, x + cos(b) * d, y + 6 + sin(b) * d * 0.5 - sin(PI * br) * (24 + hs(i, 5) * 24), 1,1, br * 5 * (i % 2 ? 1 : -1), function () { berg(g, 11 + hs(i, 7) * 7,20,1 - br); }); } g.globalAlpha = 1;
} });
function dool(sid, big) {
  reg(sid, 'dooly', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.4).castPose(DL.star).sfx('chant').fx('dl_dino', { x: c.o[0], y: c.o[1], s: c.s0, sz: big ? 0.92 : 0.95, dur: big ? 1.7 : 1.35 }); },
    mark: function (c, e) { c.fx('dl_pour', { x: c.cx, y: c.cy, s: c.s0, go: e.dur, dur: e.dur + 0.62 }); c.at(0.16, function () { c.sfx('freeze'); }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('water').shake(big ? 0.24 : 0.3).stop(big ? 0.05 : 0.07).flash(DL.pale, 0.07).light(x, y, 44, DL.water, 0.7,0.5).fx('dl_wash', { x: x, y: y, r: big ? 46 : 52, h: big ? 14 : 18, dur: big ? 0.8 : 1.05 }); bits(c, x, y, [DL.water, DL.pale, W], 15, { spd: 120, up: 100, grav: 190, life: 0.6, size: 2.6 }); if (!big) { c.fx('crack', { x: x, y: y + 0.3, r: 32, n: 8, c: DL.iceD, dur: 2.2 }); return; }
      c.at(0.2, function () { c.sfx('fallWhistle').fx('dl_ride', { x: x, y: y, s: c.s0, sz: 1, go: 0.52, dur: 1.4 }); }); c.at(0.72, function () { c.boom('meteorHit').sfx('iceBreak').shake(0.45).stop(0.09).flash(DL.iceL, 0.1).wash(DL.ice, 0.1,0.9).light(x, y, 44, DL.ice, 0.8,0.5).fx('dl_wash', { x: x, y: y, r: 74, h: 24, dur: 1.15 }); c.fx('crack', { x: x, y: y + 0.4, r: 48, n: 12, c: DL.iceD, dur: 2.6 }); bits(c, x, y, [DL.ice, DL.iceL, DL.water], 22, { spd: 160, up: 110, grav: 200, life: 0.8, size: 3.2 }); });
    } });
}


var GD = { ink: '#3a1c18', skin: '#f4c49c', hot: '#f0584c', hair: '#2c2428', shirt: '#f4f0e8', shade: '#c8c0b4', pants: '#7c6850', wood: '#a8602c', woodL: '#d89050', broom: '#e0b860', rice: '#ffffff', green: '#58a848', soup: '#e08c3c', red: '#e03c30', steam: '#f8f4f0' };
X.kind('gd_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등잔불이 비친 벽에서 그림자가 점점 커진다. 어깨가 떨리고 김이 오르다, 두 팔을 번쩍
  var el = f * p.dur, an = sg(el, 0, p.go - 0.1), q = X.ease(sg(el, p.go - 0.12, p.go)), a = min(1, f * 7) * min(1, (1 - f) * 6), z = 0.46 + an * 0.36 + q * 0.14, j = V.calmN ? 0 : sin(el * 80) * an * 1.7 * (1 - q), sw = p.sw.reduce(function (m, t) { return el > t - 0.14 && el < t + 0.18 ? sg(el, t - 0.14, t + 0.06) : m; }, -1), i, s, C = q > 0.3 ? '#6c1414' : '#3c2018', W0 = 70, H = 104, fk = V.calmN ? 1 : 0.94 + 0.06 * sin(el * 23), S; put(g, x, y - 4, p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.3 * fk; disc(g, '#ffd890', 0,-52, W0 * 1.24, H * 0.66); g.globalAlpha = a * 0.96; pk(g, GD.ink, q > 0.3 ? '#ffb878' : '#f4dca8', [[-W0,0],[-W0, -H],[W0, -H],[W0,0]], 3); g.save(); g.beginPath(); g.rect(-W0 + 1, -H + 1, W0 * 2 - 2, H - 2); g.clip(); g.strokeStyle = q > 0.3 ? '#e89858' : '#dcbc80'; g.lineWidth = 1.6; g.beginPath(); for (i = -3; i <= 3; i++) { g.moveTo(i * 20, -H); g.lineTo(i * 20,0); } g.moveTo(-W0,-30); g.lineTo(W0,-30); g.stroke(); g.fillStyle = GD.wood; g.fillRect(-W0,-7, W0 * 2,7); g.save(); g.translate(j, 4); g.scale(z * 1.16, z * 1.16); S = [['p', [[-14,0],[14,0],[17,-36],[13,-45],[-13,-45],[-17,-36]]],['d', 0,-57,14,13.4 + q * 2],['d', -14,-56,3.4,4.4],['d', 14,-56,3.4,4.4],['l', [[-2,-69],[-2 - q * 6,-76],[1 - q * 11,-81]], 1.5],['l', [[3,-69],[5 + q * 4,-76],[7 + q * 11,-81]], 1.5]]; if (sw >= 0) { var b = -2 + sw * 2.8, bx = 10 + cos(b) * 58, by = -34 + sin(b) * 58; S.push(['l', [[12,-40],[21,-34],[10 + cos(b) * 20,-34 + sin(b) * 20]], 4.6],['l', [[10,-34],[bx, by]], 2.2],['p', [[bx, by],[bx + cos(b - 0.5) * 30, by + sin(b - 0.5) * 30],[bx + cos(b) * 34, by + sin(b) * 34],[bx + cos(b + 0.5) * 30, by + sin(b + 0.5) * 30]]]); } else for (s = -1; s <= 1; s += 2) S.push(['l', q > 0.1 ? [[s * 13,-40],[s * 25,-47],[s * 26,-66 - q * 10]] : [[s * 13,-40],[s * 22,-30],[s * 8,-24]], 4.8]); sil(g, S, C, C, 0.2); if (q > 0.4) { g.globalAlpha = a; disc(g, '#ffe8a0', 0,-51,6.4,5.4 + (V.calmN ? 0 : sin(el * 40))); poly(g, '#ffe8a0', [[-9,-63],[-2,-59],[-8,-58]]); poly(g, '#ffe8a0', [[9,-63],[2,-59],[8,-58]]); } g.restore(); if (an > 0.45) for (i = -1; i <= 1; i += 2) { var u = V.calmN ? 0.5 : (el * 2.2) % 1; g.globalAlpha = a * (1 - u) * 0.7; g.fillStyle = C; puffs(g, [[i * (24 + u * 24) * z, -72 * z - u * 12,5 + u * 7],[i * (33 + u * 28) * z, -78 * z - u * 16,4 + u * 6]]); } g.restore(); g.globalAlpha = a; pk(g, GD.ink, GD.wood, [[-W0 - 5, -H - 5],[W0 + 5, -H - 5],[W0 + 5, -H + 1],[-W0 - 5, -H + 1]], 2.4); }); g.globalAlpha = 1;
} });
X.kind('gd_broom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 쓸어 버리는 빗자루
  var q = X.ease(min(1, f * 1.25)), a = min(1, (1 - f) * 4), b = p.b + p.s * q * 4.4, r = 24; g.globalAlpha = a * 0.5; g.save(); g.translate(x, y); g.scale(1,0.62); g.fillStyle = GD.broom; g.beginPath(); g.arc(0,0, r + 44, b - p.s * 1.5, b, p.s < 0); g.arc(0,0, r + 14, b, b - p.s * 1.1, p.s > 0); g.closePath(); g.fill(); g.restore(); U.frame(g, x, y - 6, Math.atan2(sin(b) * 0.62, cos(b)), function () { g.globalAlpha = a; g.scale(0.72 + 0.28 * Math.abs(cos(b)), 1); lim(g, GD.ink, GD.wood, [[4,0],[r + 16,0]], 2.2); pk(g, GD.ink, GD.red, [[r + 13,-5],[r + 19,-6],[r + 19,6],[r + 13,5]], 2); pk(g, GD.ink, GD.broom, [[r + 18,-6],[r + 48,-17],[r + 51,-8],[r + 49,0],[r + 51,8],[r + 48,17],[r + 18,6]], 2.6); g.strokeStyle = GD.wood; g.lineWidth = 1.4; g.beginPath(); for (var i = -2; i <= 2; i++) { g.moveTo(r + 22, i * 2); g.lineTo(r + 45, i * 6.4); } g.stroke(); }); g.globalAlpha = 1;
} });
function dish(g, i, a) {      // 밥, 국, 김치, 생선, 수저, 물병
  g.globalAlpha = a; if (i === 0) { dk(g, GD.ink, GD.rice, 0,-4,9,6.4,2); pk(g, GD.ink, '#7ca8c8', [[-11,-3],[11,-3],[6,7],[-6,7]], 2); } else if (i === 1) { pk(g, GD.ink, '#d8d0c0', [[-12,-4],[12,-4],[7,7],[-7,7]], 2); dk(g, GD.ink, GD.soup, 0,-4,12,3.6,1.8); g.fillStyle = GD.green; g.fillRect(-5,-5.6,4,2); g.fillRect(3,-4.4,4,2); } else if (i === 2) { dk(g, GD.ink, W, 0,3,11,4,2); pk(g, GD.ink, GD.red, [[-8,2],[-5,-5],[0,-1],[4,-6],[8,2]], 1.8); g.fillStyle = GD.green; g.fillRect(-2,-3,3,4); } else if (i === 3) { pk(g, GD.ink, '#8ca4b4', [[-15,0],[-6,-6],[6,-4],[11,-1],[18,-7],[18,6],[11,1],[4,5],[-7,5]], 2); disc(g, GD.ink, -9,-1,1.3); g.strokeStyle = GD.ink; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-2,-4); g.lineTo(-3,3); g.moveTo(3,-3.6); g.lineTo(2,3); g.stroke(); } else if (i === 4) { bf(g, GD.ink, [[-15,0],[9,0]], 2.2); bf(g, '#d8dee4', [[-15,0],[9,0]], 1.1); dk(g, GD.ink, '#d8dee4', 12,0,5.4,3.8,1.8); } else { pk(g, GD.ink, '#a8dcc0', [[-5,8],[-5,-4],[-2,-8],[-2,-13],[2,-13],[2,-8],[5,-4],[5,8]], 2); }
}
X.kind('gd_table', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥근 밥상이 통째로 뒤집혀 날고, 그릇이 사방으로 흩어진다
  var el = f * p.dur, st = sg(el, 0,0.14), u = sg(el, p.go, p.dur), a = 1 - sg(u, 0.75,1), i, n = p.n, X1 = x + p.s * 26, Y1 = y + 4; if (!u) { put(g, X1, Y1, p.sz * st, p.sz * st, V.calmN ? 0 : sin(el * 70) * 0.03 * sg(el, 0.2, p.go), function () { g.globalAlpha = 1; pk(g, GD.ink, GD.wood, [[-26,0],[-19,0],[-21,12],[-27,12]], 2); pk(g, GD.ink, GD.wood, [[26,0],[19,0],[21,12],[27,12]], 2); dk(g, GD.ink, GD.wood, 0,1,36,12.6); dk(g, GD.ink, GD.woodL, 0,-2,36,12); [[-20,-6,0],[1,-9,1],[19,-6,2],[-6,2,3],[14,3,4]].forEach(function (q) { g.save(); g.translate(q[0], q[1]); g.scale(0.74,0.74); dish(g, q[2], 1); g.restore(); }); }); g.globalAlpha = 1; return; }
  var c = cos(u * PI * 2.6); put(g, X1 + p.s * u * 62, Y1 - sin(PI * min(1, u * 1.1)) * 72, p.sz, p.sz, p.s * u * 2.4, function () { g.globalAlpha = a; [[-24,0],[24,0]].forEach(function (q) { pk(g, GD.ink, GD.wood, [[q[0] - 4,0],[q[0] + 4,0],[q[0] + 3,15 * c],[q[0] - 3,15 * c]], 2); }); dk(g, GD.ink, c > 0 ? GD.woodL : GD.wood, 0,0,36,4 + 26 * Math.abs(c)); g.strokeStyle = GD.wood; g.lineWidth = 1.6; ell(g, 0,0,25,2 + 18 * Math.abs(c)); g.stroke(); }); for (i = 0; i < n; i++) { var b = -PI * (0.02 + 0.96 * (i + 0.5) / n), d = u * (52 + hs(i, 3) * 60), h = sin(PI * min(1, u * 1.05)) * (34 + hs(i, 5) * 50); put(g, X1 + cos(b) * d, Y1 + sin(b) * d * 0.2 - h + u * 10,0.95,0.95, u * (4 + hs(i, 7) * 7) * (i % 2 ? 1 : -1), function () { dish(g, i % 6, a); }); } for (i = 0; i < 12; i++) { b = -PI * hs(i, 9); g.globalAlpha = a; disc(g, i % 3 ? GD.rice : GD.soup, X1 + cos(b) * u * (70 + hs(i, 2) * 50), Y1 - sin(PI * u) * (50 + hs(i, 4) * 50), i % 3 ? 1.9 : 3); } g.globalAlpha = 1;
} });
X.kind('gd_yell', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입에서 터져 나와 겹겹이 부푸는 톱니 모양 고함. 창문이 깨지고 지붕이 들썩인다
  var i, j, o, r, a, n = 26, k = kn(V, f * p.dur, 20); for (i = 0; i < p.n; i++) { o = out(f * 1.7 - i * 0.16); if (o <= 0) continue; r = p.r * o * (1 - i * 0.1); a = (1 - sg(f, 0.45,1)) * (1 - i * 0.14); [[GD.ink, 1.05,11],[i % 2 ? '#ffd060' : GD.red, 1,7],[W, 0.97,2.4]].forEach(function (m) { g.globalAlpha = a * (m[2] > 10 ? 0.55 : 1); g.strokeStyle = m[0]; g.lineWidth = m[2] * (1 - o * 0.45); g.lineJoin = 'miter'; g.beginPath(); for (j = 0; j <= n; j++) { var b = j / n * PI * 2, d = r * m[1] * (j % 2 ? 0.86 : 1.06 + (hs(j % n + k, i) - 0.5) * 0.12); g[j ? 'lineTo' : 'moveTo'](x + cos(b) * d, y + sin(b) * d * 0.62); } g.closePath(); g.stroke(); }); } g.globalAlpha = 1;
} });
function gild(sid, big) {
  var B = big ? [0.38,0.6,0.82,1.62] : [0.38,0.62,1.2], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.8] : [1,1,2], k: big ? 1.19 : 1.17, desc: big ? '빗자루를 세 번 휘두르고 참다가, 밥상을 뒤엎으며 고함을 지른다. 둘레 2칸 적에게 모두 더해 300%. 마지막에 두 칸 밀어내고 6초 동안 느리게 한다. 목소리가 동네 끝까지 간다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' : '빗자루를 두 번 휘두르고 참다가, 끝내 밥상을 뒤엎는다. 둘레 2칸 적에게 모두 더해 230%, 마지막에 한 칸 밀어낸다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' });
  reg(sid, 'gildong', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 2 : 1.6).castPose(GD.hot).sfx('step').fx('gd_man', { x: o[0], y: o[1] - 0.5, s: s, sz: big ? 0.98 : 0.86, go: B[n], sw: B.slice(0, n), dur: B[n] + (big ? 0.8 : 0.6) }); c.at(B[n - 1] + 0.14, function () { c.sfx('charge').fx('gd_table', { x: o[0], y: o[1] + 0.3, s: s, sz: 0.92, n: c.lite ? 6 : big ? 14 : 11, go: B[n] - B[n - 1] - 0.14, dur: B[n] - B[n - 1] - 0.14 + 0.95 }); }); [0.3,0.16].forEach(function (t) { c.at(B[n] - t, function () { c.sfx('tellTick').shake(0.08); }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c), s = c.s0; if (!last) { c.sfx('whirl').shake(0.14).fx('gd_broom', { x: o[0], y: o[1], s: i % 2 ? -1 : 1, b: i % 2 ? 0.6 : 2.6, dur: 0.36 }); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: (i % 2 ? 0.4 : -0.4) + j * 0.2, len: 34, w: 4, core: GD.broom, c: GD.wood, dur: 0.2 }); c.burst(q[0], q[1],[GD.broom, GD.shade], 3, { spd: 90, up: 40, life: 0.4, size: 2 }); }); return; }
      c.boom('slam').sfx('shout').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash('#ffd060', big ? 0.1 : 0.07).light(o[0], o[1], 44, GD.hot, 0.75,0.5); if (big) { c.wash(GD.red, 0.1,0.9); c.fx('gd_yell', { x: o[0], y: o[1] - 2.4, r: 118, n: c.lite ? 2 : 4, dur: 0.95 }); c.at(0.14, function () { c.boom('shout').shake(0.4); }); } else c.fx('gd_yell', { x: o[0], y: o[1] - 2.6, r: 52, n: 2, dur: 0.5 }); c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 48 : 36, n: 11, c: GD.ink, dur: 2.5 }); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[GD.rice, GD.soup, GD.green], big ? 4 : 3, { spd: 130, up: 80, grav: 190, life: 0.6, size: 2.6 }); });
    } });
}


var SH = { ink: '#1c3010', skin: '#90c040', lit: '#c0e868', dark: '#587c28', mud: '#6c5028', mudL: '#a07c40', mudD: '#3c2c18', vest: '#7c5430', shirt: '#e4d8b8', onion: '#f0e0f0', onionP: '#b878b0', onionG: '#c8e090', tooth: '#f8f0c8', gas: '#b8d850' };
X.kind('sh_ogre', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 늪 안개 위로 솟은 둥근 머리와 나팔 같은 두 귀의 그림자. 으르렁거릴 때 부푼다
  var el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 6), in0 = X.ease(sg(el, p.go - 0.36, p.go - 0.1)) * (1 - sg(el, p.go - 0.08, p.go)), q = X.ease(sg(el, p.go - 0.08, p.go)) * (1 - sg(el, p.go + 0.5, p.go + 0.66)), st = 0, i, s, j = V.calmN ? 0 : sin(el * 70) * q * 2, up = X.ease(sg(f, 0,0.22)), S; p.st.forEach(function (t) { if (el > t - 0.16 && el < t + 0.1) st = sin(PI * sg(el, t - 0.16, t + 0.1)); }); put(g, x + j, y + 6, p.sz * (1 + q * 0.2 - in0 * 0.06), p.sz * (1 + q * 0.2 + in0 * 0.05), 0, function () { g.save(); g.beginPath(); g.rect(-120,-190,240,192); g.clip(); g.translate(0, (1 - up) * 90 - st * 9 - in0 * 5); g.globalAlpha = a * (0.3 + q * 0.3); g.fillStyle = SH.gas; for (i = 0; i < 11; i++) { var b = -PI * (0.04 + 0.92 * i / 10), l = 96 + (i % 2) * 20 + q * 22; pts(g, [[cos(b - 0.06) * 30,-40 + sin(b - 0.06) * 30],[cos(b) * l, -40 + sin(b) * l],[cos(b + 0.06) * 30,-40 + sin(b + 0.06) * 30]]); g.fill(); } S = [['p', [[-46,20],[-44,-18],[-30,-36],[30,-36],[44,-18],[46,20]]],['d', 0,-56,29,28]]; for (s = -1; s <= 1; s += 2) S.push(['l', [[s * 20,-70],[s * 36,-84 - q * 5]], 5],['d', s * 40,-87 - q * 6,8,9.6]); g.globalAlpha = a * 0.96; sil(g, S, '#1c3014', SH.lit, 2.2); for (s = -1; s <= 1; s += 2) disc(g, '#0c1808', s * 41.6,-88 - q * 6,4.4,5.8); g.restore(); g.globalAlpha = a * 0.55; g.fillStyle = '#a8bc78'; puffs(g, [-3,-2,-1,0,1,2,3].map(function (i) { return [i * 17 + (V.calmN ? 0 : sin(el * 2 + i) * 4), -2 + (i & 1) * 4,11 + (i & 1) * 4]; })); }); g.globalAlpha = 1;
} });
X.kind('sh_mud', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 발밑에 번지는 늪과 부글거리는 방울 (옅게)
  var o = out(f * 3), a = 0.72 * (1 - sg(f, 0.7,1)), i, el = f * p.dur, b; g.globalAlpha = a; g.fillStyle = SH.mudD; puffs(g, [0,1,2,3,4,5,6,7,8,9].map(function (i) { b = i * PI / 5; return [x + cos(b) * p.r * 0.7 * o, y + 7 + sin(b) * p.r * 0.36 * o, p.r * (0.22 + hs(i, 3) * 0.1) * o]; })); disc(g, SH.mud, x, y + 6, p.r * 0.8 * o, p.r * 0.42 * o); for (i = 0; i < 9; i++) { var u = V.calmN ? 0.5 : (el * 1.1 + hs(i, 5)) % 1, X1 = x + (hs(i, 7) - 0.5) * p.r * 1.4 * o, Y1 = y + 6 + (hs(i, 9) - 0.5) * p.r * 0.66 * o, r = 2 + u * 5; g.globalAlpha = a * 1.3 * min(1, (1 - u) * 6); if (u < 0.86) { disc(g, SH.mudL, X1, Y1 - r * 0.5, r, r * 0.86); disc(g, SH.lit, X1 - r * 0.3, Y1 - r * 0.8, r * 0.24); } else { g.strokeStyle = SH.mudL; g.lineWidth = 1.4; ell(g, X1, Y1, r * 1.5, r * 0.7); g.stroke(); } } g.globalAlpha = 1;
} });
X.kind('sh_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 일어나 밀려가는 진흙 물결. 방울이 튄다
  var o = out(f * 2), a = 1 - sg(f, 0.55,1), r = p.r * o, n = p.n, i, A = [], k = V.calmN ? 0 : f * 7; for (i = 0; i < n; i++) A.push(i / n * PI * 2); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { var X1 = x + cos(b) * r, Y1 = y + 9 + sin(b) * r * 0.56, h = p.h * (0.75 + 0.4 * sin(i * 2.1 + k)) * (1 - o * 0.35), w = r * PI / n * 1.3 + 4, bd = cos(b) * h * 0.8; [[SH.mudD, 1.16],[SH.mud, 1],[SH.mudL, 0.5]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); g.moveTo(X1 - w * m[1], Y1); g.quadraticCurveTo(X1 - w * 0.7 * m[1], Y1 - h * 1.1 * m[1], X1 + bd * m[1], Y1 - h * m[1]); g.quadraticCurveTo(X1 + bd * 0.4 + w * 0.4, Y1 - h * 0.6 * m[1], X1 + w * m[1], Y1); g.quadraticCurveTo(X1, Y1 + 7, X1 - w * m[1], Y1); g.fill(); }); disc(g, SH.mud, X1 + bd * 1.5, Y1 - h * 1.4 + f * 26,2.8 * (1 - f)); }); g.globalAlpha = 1;
} });
X.kind('sh_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입에서 부채꼴로 뿜어 나오는 연둣빛 고함 결
  var i, u, a, r, s = p.s, j, P; for (i = 0; i < 6; i++) { u = f * 1.5 - i * 0.1; if (u <= 0 || u >= 1) continue; r = 14 + u * p.r; a = 1 - u; P = []; for (j = 0; j <= 14; j++) { var b = -0.95 + j / 14 * 1.9, d = r * (1 + (j % 2 ? 0.06 : -0.06)); P.push([x + s * cos(b) * d, y + sin(b) * d]); } g.globalAlpha = a; bf(g, SH.ink, P, function (v) { return 5.4 * sin(PI * v) * (1 - u * 0.4); }); bf(g, i % 2 ? SH.lit : SH.gas, P, function (v) { return 3.8 * sin(PI * v) * (1 - u * 0.4); }); } g.globalAlpha = 1;
} });
X.kind('sh_onion', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 양파가 솟고, 껍질이 한 겹씩 벌어져 날아간다
  var el = f * p.dur, up = X.ease(sg(el, 0,0.26)), a = 1 - sg(f, 0.88,1), i, s, n = 3, sc = p.sz; put(g, x, y + 10, sc, sc * (0.2 + 0.8 * up), 0, function () { function bulb(z, C, L2, b, al) { g.save(); g.rotate(b); g.scale(z, z); g.globalAlpha = al; g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-40,-2,-44,-44,-11,-57); g.quadraticCurveTo(-4,-61,-3,-76); g.lineTo(3,-76); g.quadraticCurveTo(4,-61,11,-57); g.bezierCurveTo(44,-44,40,-2,0,0); g.closePath(); g.lineWidth = 2.8; g.strokeStyle = SH.ink; g.stroke(); g.fillStyle = C; g.fill(); g.strokeStyle = L2; g.lineWidth = 2; g.beginPath(); [-1,1].forEach(function (s) { g.moveTo(0,-2); g.bezierCurveTo(s * 25,-10, s * 26,-40, s * 3,-60); g.moveTo(0,-2); g.bezierCurveTo(s * 10,-12, s * 11,-40, s * 1,-60); }); g.stroke(); g.restore(); } bulb(0.5, '#fbfff0', SH.onionG, 0, a); for (i = 0; i < n; i++) { var q = sg(el, p.go + (n - 1 - i) * 0.12, p.go + (n - 1 - i) * 0.12 + 0.42), z = 0.66 + i * 0.17; if (q >= 1) continue; if (!q) bulb(z, [SH.onion, '#e4c4e0', SH.onionP][i], i === 2 ? '#8c4c88' : SH.onionP, V.calmN ? 0 : sin(el * 60) * 0.02 * sg(el, 0.2, p.go), a); else for (s = -1; s <= 1; s += 2) { g.save(); g.translate(s * out(q) * 70, -q * 26 + q * q * 40); g.rotate(s * q * 1.5); g.scale(z, z); g.globalAlpha = a * (1 - q); g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(s * 40,-2, s * 44,-44, s * 11,-57); g.quadraticCurveTo(s * 4,-61, s * 3,-76); g.quadraticCurveTo(s * 5,-40,0,0); g.closePath(); g.lineWidth = 2.6; g.strokeStyle = SH.ink; g.stroke(); g.fillStyle = [SH.onion, '#e4c4e0', SH.onionP][i]; g.fill(); g.restore(); } } }); g.globalAlpha = 1;
} });
function shre(sid, big) {
  var B = big ? [0.4,0.62,0.84,1.56] : [0.4,0.64,1.14], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1,1.9], k: big ? 1.21 : 1.18, desc: big ? '늪을 세 번 구르고, 양파 껍질이 벗겨지듯 겹겹이 포효한다. 둘레 2칸 적에게 모두 더해 300%. 마지막에 두 칸 밀어내고 6초 동안 느리게 한다. 귀지로 초도 만든다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' : '늪을 두 번 구르고 크게 으르렁거려 둘레 2칸 적에게 모두 더해 230%. 마지막에 한 칸 밀어낸다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  reg(sid, 'shrek', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 1.9 : 1.5).castPose(SH.lit).sfx('water').fx('sh_mud', { x: o[0], y: o[1], r: big ? 54 : 44, dur: B[n] + 0.5 }); c.fx('sh_ogre', { x: o[0] - (big ? s * 1.3 : 0), y: o[1] - 1, s: s, sz: big ? 0.68 : 0.66, go: B[n], st: B.slice(0, n), dur: B[n] + 0.75 }); if (big) c.at(B[n] - 0.62, function () { c.sfx('spawn').fx('sh_onion', { x: o[0] + s * 1.9, y: o[1], sz: 0.98, go: 0.62, dur: 1.55 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c), s = c.s0; Q.slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[SH.mud, SH.mudL, SH.gas], last ? 4 : 3, { spd: 100, up: 80, grav: 190, life: 0.5, size: 2.7 }); }); if (!last) { c.boom('quakeHit').shake(0.24).stop(0.03).fx('sh_wave', { x: o[0], y: o[1], r: 30 + i * 9, h: 13, n: 9, dur: 0.5 }); return; }
      c.boom('shout').sfx('fireRoar').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(SH.lit, big ? 0.09 : 0.06).light(o[0], o[1], 44, SH.gas, 0.7,0.5); if (big) c.wash(SH.skin, 0.1,0.9); c.fx('sh_wave', { x: o[0], y: o[1], r: big ? 72 : 54, h: big ? 30 : 23, n: c.lite ? 9 : 13, dur: big ? 1.05 : 0.85 }); c.fx('sh_roar', { x: o[0] - (big ? s * 1.3 : 0) + s * 0.6, y: o[1] - 3.2, s: s, r: big ? 110 : 74, dur: big ? 0.9 : 0.65 }); c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 46 : 36, n: 10, c: SH.mudD, dur: 2.3 });
    } });
}


var WD = { ink: '#3a2418', hat: '#a86c38', hatD: '#6c4020', skin: '#f4c8a0', yel: '#ffd858', red: '#e04838', vest: '#2c2c34', cow: '#f8f8f4', jean: '#4878c0', horse: '#d8a868', horseL: '#f0cc94', mane: '#8c5a34', rope: '#f0dcb0', boot: '#8c5030', bootL: '#c08050', snake: '#58b048', snakeL: '#b8e878', star: '#ffc838' };
X.kind('wd_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바퀴 달린 나무 말, 역광의 기수, 머리 위에서 도는 올가미
  var el = f * p.dur, q = X.ease(min(1, f / 0.62)), dx = cos(p.a), dy = sin(p.a), a = min(1, f * 12) * (1 - sg(f, 0.6,0.72)), ph = V.calmN ? 0.6 : el * 17, d = p.len * q, X1 = x + dx * d, Y1 = y + dy * d + 8 - max(0, sin(ph)) * 10, c = cos(ph), i, k = V.calmN ? 0 : el * 15; g.globalAlpha = a * 0.5; g.fillStyle = '#d8c090'; puffs(g, [0,1,2,3,4].map(function (i) { return [X1 - dx * (26 + i * 13), y + dy * (d - i * 13) + 8 - (i % 2) * 5,7 - i]; })); put(g, X1, Y1, p.s * p.sz, p.sz, sin(ph) * -0.13, function () { g.globalAlpha = a; lim(g, WD.ink, '#94582c', [[12,-14],[20 + c * 6,-8],[24 + c * 13,-1]], 3.4); lim(g, WD.ink, '#94582c', [[-14,-14],[-20 - c * 6,-8],[-26 - c * 13,-1]], 3.4); pk(g, WD.ink, WD.mane, [[-20,-25],[-34,-30],[-42,-20],[-33,-21],[-30,-12],[-20,-18]], 2); pk(g, WD.ink, WD.horse, [[-22,-26],[-10,-29],[8,-28],[18,-31],[22,-20],[16,-10],[-16,-10],[-24,-16]]); lim(g, WD.ink, WD.horse, [[14,-13],[22 + c * 8,-6],[28 + c * 14,0]], 3.6); lim(g, WD.ink, WD.horse, [[-16,-13],[-20 - c * 8,-6],[-24 - c * 14,0]], 3.6); pk(g, WD.ink, WD.horse, [[10,-28],[18,-50],[26,-54],[30,-49],[44,-42],[46,-34],[40,-31],[29,-35],[24,-20]]); poly(g, WD.horseL, [[37,-41],[44,-40],[45,-34],[39,-32],[34,-35]]); pk(g, WD.ink, WD.horse, [[19,-52],[17,-62],[25,-55]], 2); pk(g, WD.ink, WD.mane, [[12,-31],[8,-42],[15,-40],[12,-51],[20,-48],[20,-57],[28,-56],[22,-48],[18,-34]], 1.8); disc(g, WD.ink, 30,-45,2,2.4); pk(g, WD.ink, WD.red, [[-14,-31],[10,-31],[12,-20],[-14,-20]], 2); g.strokeStyle = WD.hatD; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-20,-15); g.quadraticCurveTo(-4,-11,14,-15); g.moveTo(26,-36); g.quadraticCurveTo(30,-28,22,-22); g.stroke(); disc(g, WD.ink, 43.6,-38,1.1); g.strokeStyle = WD.ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(38,-34); g.quadraticCurveTo(41,-32,44,-35); g.stroke(); pk(g, WD.ink, WD.hatD, [[-10,-30],[6,-30],[8,-24],[-12,-24]], 2); bf(g, WD.hatD, [[36,-38],[22,-40],[8,-42]], 1.1);
    [[-22,3],[24,3]].forEach(function (q) { dk(g, WD.ink, WD.red, q[0], q[1], 6.4,6.4,2.2); disc(g, WD.star, q[0], q[1], 2.4); }); sil(g, [['l', [[-2,-31],[6,-24],[6,-12]], 4],['p', [[-7,-30],[5,-30],[7,-50],[-8,-50]]],['l', [[3,-47],[11,-43],[17,-44]], 3],['l', [[-6,-47],[-12,-58],[-6,-71]], 3],['d', 1,-58,6.6,7.8],['p', [[-15,-64],[-7,-66.4],[-6,-78],[0,-75],[8,-78],[8,-66.4],[18,-64.6],[14,-61],[-11,-60]]]], '#2a1a20', '#ffe0a0', 1.8);
    if (p.rope) { g.strokeStyle = WD.ink; [[4, WD.ink],[2.2, WD.rope]].forEach(function (m) { g.lineWidth = m[0]; g.strokeStyle = m[1]; g.beginPath(); g.moveTo(-6,-72); g.quadraticCurveTo(-2,-84, cos(k) * 25,-92 + sin(k) * 8); g.stroke(); ell(g, 0,-92,25,8); g.stroke(); }); } }); g.globalAlpha = 1;
} });
X.kind('wd_rope', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가 한꺼번에 묶고, 확 조이는 올가미
  var el = f * p.dur, u = out(el / 0.16), cl = X.ease(sg(el, p.go - 0.12, p.go)), a = 1 - sg(f, 0.8,1), tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, X1 = x + (tx - x) * u, Y1 = y - 40 + (ty - y + 40) * u - sin(PI * u) * 18, rx = p.r * (1 - cl * 0.5), ry = rx * 0.42, i, tw = V.calmN ? 0 : el * 9; g.globalAlpha = a; [[5.4, WD.ink],[3, WD.rope]].forEach(function (m) { g.lineWidth = m[0]; g.strokeStyle = m[1]; g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo((x + X1) / 2, (y - 34 + Y1) / 2 + 22 * (1 - cl), X1 - p.s * rx, Y1); g.stroke(); ell(g, X1, Y1, rx, ry); g.stroke(); if (cl > 0.3) { ell(g, X1, Y1 - 7, rx * 0.95, ry * 0.95); g.stroke(); } }); g.strokeStyle = WD.hatD; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 22; i++) { var b = i / 22 * PI * 2 + tw; g.moveTo(X1 + cos(b) * rx - 1.6, Y1 + sin(b) * ry - 1.6); g.lineTo(X1 + cos(b) * rx + 1.6, Y1 + sin(b) * ry + 1.6); } g.stroke(); dk(g, WD.ink, WD.rope, X1 - p.s * rx, Y1,4.4,4.4,1.8); g.globalAlpha = 1;
} });
X.kind('wd_boot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어져 선 큰 장화. 목에서 뱀이 튀어나와 문다
  var el = f * p.dur, d = sg(el, 0,0.2), sq = d >= 1 ? sin(min(1, (el - 0.2) / 0.16) * PI) * 0.12 : 0, up = X.ease(sg(el, p.go - 0.32, p.go - 0.1)), bt = X.ease(sg(el, p.go - 0.08, p.go)), a = 1 - sg(f, 0.86,1), s = p.s, i, P = [], u, k = V.calmN ? 0 : el * 10, j = V.calmN || up || d < 1 ? 0 : sin(el * 80) * 0.05; put(g, x, y + 10 - (1 - d * d) * 150, s * p.sz * (1 + sq), p.sz * (1 - sq), j, function () { if (up) { for (i = 0; i <= 14; i++) { u = i / 14; var hx = -10 + sin(u * 5 + k * 0.4) * 9 * (1 - u * 0.4) + u * u * (20 + bt * 32), hy = -44 - u * 62 * up + bt * u * u * u * 56; P.push([hx, hy]); } g.globalAlpha = a; bf(g, WD.ink, P, function (v) { return 9.4 - v * 1.6; }); bf(g, WD.snake, P, function (v) { return 7.8 - v * 1.6; }); g.fillStyle = WD.snakeL; for (i = 2; i < 13; i += 2) disc(g, WD.snakeL, P[i][0], P[i][1], 2.8,3.4); g.save(); g.translate(P[14][0], P[14][1]); g.rotate(-0.5 + bt * 1.1); g.save(); g.rotate(0.34 + bt * 0.2); pk(g, WD.ink, WD.snake, [[-10,1],[4,3],[22,2],[18,9],[0,11],[-10,8]], 2.2); g.restore(); pk(g, WD.ink, WD.snake, [[-13,4],[-14,-7],[-4,-13],[10,-11],[25,-4],[26,1],[6,3]], 2.4); pk(g, WD.ink, W, [[21,0],[19,9],[16,0]], 1.4); pk(g, WD.ink, W, [[14,1],[12,7],[9,1]], 1.4); dk(g, WD.ink, WD.star, 1,-8,4.4,4.6,1.8); disc(g, WD.ink, 2.4,-7.6,1.2,3); bf(g, WD.red, [[20,4],[32,7],[39,4]], 1.2); bf(g, WD.red, [[32,7],[39,11]], 1.1); g.restore(); } g.globalAlpha = a; pk(g, WD.ink, WD.boot, [[-28,-50],[6,-50],[7,-20],[18,-16],[35,-13],[40,-5],[39,0],[-27,0]], 3); poly(g, WD.bootL, [[-23,-44],[-15,-44],[-14,-8],[-22,-8]]); g.strokeStyle = WD.star; g.lineWidth = 2; g.beginPath(); g.moveTo(-6,-40); g.bezierCurveTo(-14,-30,4,-28,-5,-16); g.moveTo(8,-13); g.quadraticCurveTo(20,-14,28,-6); g.stroke(); pk(g, WD.ink, WD.hatD, [[-29,0],[41,0],[41,5],[6,5],[4,10],[-28,10]], 2.4); dk(g, WD.ink, WD.hatD, -11,-50,17,5,2.6); disc(g, '#241410', -11,-50,13,3); if (up) { bf(g, WD.ink, [P[0], P[1]], 9); bf(g, WD.snake, [[-11,-47], P[1]], 7.6); g.save(); g.beginPath(); g.rect(-30,-50,40,9); g.clip(); pk(g, WD.ink, WD.boot, [[-28,-50],[6,-50],[6,-30],[-28,-30]], 2.6); g.restore(); } dk(g, WD.ink, WD.star, -31,-8,5.4,5.4,2); disc(g, WD.ink, -31,-8,1.6); }); g.globalAlpha = 1;
} });
function wood(sid, big) {
  reg(sid, 'woody', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.1).castPose(WD.star).sfx('leap'); },
    beat: function (c) {
      var a = c.a0, o = c.o, s = c.s0, L = 6, Q = marks(c), M = mid(Q, c), go = big ? 1.02 : 0.68; c.shake(0.2).stop(0.04).streak(big ? 10 : 6, a, WD.rope, 0.35,0.22).light(c.cx, c.cy, 36, WD.star, 0.5,0.3).fx('wd_ride', { x: o[0], y: o[1], a: a, s: s, len: L * 16, rope: 1, sz: 0.94, dur: 0.92 }); [0,0.14,0.28,0.42].forEach(function (t) { c.at(t, function () { c.sfx('step'); }); }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16, w: 1.8, c: WD.hatD, c2: WD.rope, grow: 0.3, dur: 2 }); c.hits(function (x, y) { c.burst(x, y, ['#d8c090', WD.star, WD.rope], 3, { spd: 90, up: 50, life: 0.45, size: 2.1 }); }, 6);
      if (!big) { c.at(0.3, function () { c.sfx('whirl').fx('wd_rope', { x: o[0] + cos(a) * 1.2, y: o[1] + sin(a) * 1.2, x1: M[0], y1: M[1], s: s, r: 52, go: 0.38, dur: 0.92 }); }); c.at(go, function () { c.boom('slam').shake(0.3).stop(0.06).flash(WD.rope, 0.06).light(M[0], M[1], 40, WD.star, 0.6,0.35).fx('crack', { x: M[0], y: M[1] + 0.3, r: 28, n: 7, c: WD.hatD, dur: 2 }); bits(c, M[0], M[1],[WD.star, WD.rope, '#d8c090'], 14, { spd: 120, up: 80, grav: 160, life: 0.6, size: 2.4 }); }); return; }
      c.at(0.42, function () { c.sfx('fallWhistle').fx('wd_boot', { x: M[0] - s * 0.9, y: M[1], s: s, sz: 0.98, go: go - 0.42, dur: 1.28 }); }); c.at(0.62, function () { c.boom('slam').shake(0.3).fx('crack', { x: M[0] - s * 0.6, y: M[1] + 0.5, r: 34, n: 9, c: WD.ink, dur: 2.2 }); bits(c, M[0], M[1] + 0.4, ['#d8c090', WD.boot], 12); }); c.at(go - 0.3, function () { c.sfx('curse'); }); c.at(go, function () { c.boom('kick').shake(0.45).stop(0.09).flash(WD.snakeL, 0.09).wash(WD.snake, 0.09,0.8).light(M[0], M[1], 44, WD.snakeL, 0.75,0.5); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: PI / 2 + (j % 2 ? 0.24 : -0.24), len: 42, w: 4, core: W, c: WD.snake, dur: 0.3 }); }); bits(c, M[0], M[1],[WD.snakeL, WD.star, W], 18); });
    } });
}

jjang('w_jjangi', false); jjang('w_jjangi_x', true); spong('w_ppopa', false); spong('w_ppopa_x', true); dora('w_doraeng', false); dora('w_doraeng_x', true); conan('w_gonan', false); conan('w_gonan_x', true); kaito('w_kaitokid', false); kaito('w_kaitokid_x', true);
poro('w_pororo', false); poro('w_pororo_x', true); dool('w_dooly', false); dool('w_dooly_x', true); gild('w_gildong', false); gild('w_gildong_x', true); shre('w_shrek', false); shre('w_shrek_x', true); wood('w_woody', false); wood('w_woody_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }


both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.4] : [0.4, 0.8];
  if (!U.combo('w_seongdol' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.25, desc: '마을 사람 다섯이 한 명씩 방패를 맞대며 둘레 2칸 적을 치고, 다 함께 발을 굴러 마지막 한 방을 날린다. 모두 더해 230%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 140%만큼 보호막을 준다.' } : { beats: B, w: [1, 1.6], k: 1.1, desc: '돌문 두 짝을 쿵, 쿵 닫아 둘레 2칸 적을 두 번 친다. 모두 더해 180%. 5초 동안 나를 노리게 하고 둘레 2칸 아군에게 공격의 100%만큼 보호막을 준다.' })) return;
  reg('seongdol', big, {
    cast: function (c) { open(c); DS.gatewatch.start(c, big); },
    pulse: function (c) { DS.gatewatch.tap(c, false); },
    beat: function (c, i, last) { DS.gatewatch.tap(c, last); },
    cancel: function (c) { DS.gatewatch.cancel(c); }
  });
});


both(function (big) {
  reg('dalma', big, {
    cast: function (c) { DS.WI_FXH.con(c); DS.moonride.start(c, big); },
    pulse: function (c) { DS.moonride.step(c, false); },
    beat: function (c, i, last) { DS.moonride.step(c, last); },
    cancel: function (c) { DS.moonride.cancel(c); }
  });
});


both(function (big) {
  reg('narae', big, {
    cast: function (c) { open(c); DS.wingletter.start(c, big); },
    pulse: function (c) { DS.wingletter.step(c, false); },
    beat: function (c, i, last) { DS.wingletter.step(c, last); },
    cancel: function (c) { DS.wingletter.cancel(c); }
  });
});


both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.45] : [0.42, 0.9];
  if (!U.combo('w_haesol' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.16, desc: '큰 키를 돌려 바다를 소용돌이치게 한다. 둘레 3칸 적을 세 번 휘감고 거꾸로 꺾어 한 번 더 친다. 모두 더해 공격의 240%만큼 마법 피해. 14초 동안 젖게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } : { beats: B, w: [1, 1.7], k: 1.07, desc: '등대 불을 켜면 물이 밀려왔다 밀려간다. 둘레 3칸 적을 두 번 쳐 모두 공격의 190%만큼 마법 피해. 10초 동안 젖게 하고 한 칸 밀어낸다.' })) return;
  reg('haesol', big, {
    cast: function (c) { open(c); DS.seaStars.start(c, big, true); },
    pulse: function (c) { DS.seaStars.tap(c, false); },
    beat: function (c, i, last) { DS.seaStars.tap(c, last); },
    cancel: function (c) { DS.seaStars.cancel(c); }
  });
});


both(function (big) {
  var B = big ? [0.4, 0.56, 0.72, 1.35] : [0.38, 0.58, 0.98];
  if (!U.combo('w_baram' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.15, desc: '풀을 눕히며 직선 5칸을 세 번 찌르고, 길 끝의 큰 돛까지 가르는 창으로 한 번 더 찌른다. 모두 더해 320%. 방어를 12초 동안 30% 낮추고 9초 동안 느리게 한다. 한 칸 밀어낸다.' } : { beats: B, w: [1, 1, 2], k: 1.12, desc: '풀잎이 눕는 길을 따라 직선 5칸을 세 번 찌른다. 모두 더해 260%. 방어를 9초 동안 25% 낮추고 6초 동안 느리게 한다.' })) return;
  reg('baram', big, {
    cast: function (c) { DS.gustsail.start(open(c), big); },
    pulse: function (c) { DS.gustsail.strike(c, false); },
    beat: function (c, i, last) { DS.gustsail.strike(c, last); },
    cancel: function (c) { DS.gustsail.cancel(c); }
  });
});


both(function (big) {
  reg('nol', big, {
    cast: function (c) { DS.sunsetbow.start(open(c), big); },
    pulse: function (c) { DS.sunsetbow.land(c, false); },
    beat: function (c, i, last) { DS.sunsetbow.land(c, last); },
    cancel: function (c) { DS.sunsetbow.cancel(c); }
  });
});


X.sound && X.sound('bitnaBell', function (tone) { [[262, 0.12, 1.1], [524, 0.08, 0.9], [629, 0.05, 0.7], [786, 0.04, 0.5], [1310, 0.02, 0.3]].forEach(function (n) { tone(n[0], n[0] * 0.995, n[2], 'sine', n[1]); }); }, 1.5);
both(function (big) {
  var B = big ? [0.42, 0.64, 0.86, 1.5] : [0.42, 0.68, 1.08];
  if (!U.combo('w_bitna' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.1, desc: '온 마을이 깨도록 주먹으로 큰 종을 네 번 친다. 둘레 3칸 적에게 모두 더해 기공 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 풀고 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.08, desc: '새벽 종을 주먹으로 세 번 친다. 둘레 3칸 적에게 모두 더해 기공 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 푼다.' })) return;
  reg('bitna', big, {
    cast: function (c) { open(c); DS.dawnbell.start(c, big); },
    pulse: function (c) { DS.dawnbell.tap(c, false, true); },
    beat: function (c, i, last) { DS.dawnbell.tap(c, last, false); },
    cancel: function (c) { DS.dawnbell.cancel(c); }
  });
});


both(function (big) {
  reg('onyu', big, {
    cast: function (c) { open(c); DS.nightbloom.start(c, big); },
    pulse: function (c) { DS.nightbloom.tap(c, false); },
    beat: function (c, i, last) { DS.nightbloom.tap(c, last); },
    cancel: function (c) { DS.nightbloom.cancel(c); }
  });
});


both(function (big) {
  reg('byeol', big, {
    cast: function (c) { open(c); DS.seaStars.start(c, big, false); },
    pulse: function (c) { DS.seaStars.tap(c, false); },
    beat: function (c, i, last) { DS.seaStars.tap(c, last); },
    cancel: function (c) { DS.seaStars.cancel(c); }
  });
});


both(function (big) {
  var B = big ? [0.6, 0.78, 0.96, 1.5] : [0.42, 0.6, 0.78, 1.2];
  if (!U.combo('w_muyeong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.06, desc: '떠오른 해를 큰 그림자 손으로 가린다. 5칸 안의 적 하나를 세 번 할퀴고 움켜쥔다. 모두 더해 마법 440%. 준 피해의 절반을 회복한다. 적 게이지를 70 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 1, 2.4], k: 1.06, desc: '5칸 안의 적 하나의 그림자를 바늘 세 개로 땅에 꿰매고, 큰 바늘을 한 번 더 꽂는다. 모두 더해 마법 360%. 준 피해의 40%를 회복한다. 적 게이지를 50 깎고 공격을 8초 동안 20% 낮춘다.' })) return;
  reg('muyeong', big, {
    cast: function (c) { open(c); DS.inkshadow.start(c, big); },
    pulse: function (c, e) { DS.inkshadow.tap(c, e.i, false, true); },
    beat: function (c, i, last) { DS.inkshadow.tap(c, i, last, false); },
    cancel: function (c) { DS.inkshadow.cancel(c); }
  });
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function veil(el, dur) { return min(1, el * 8) * (1 - 0.62 * u01((el - 0.8) * 4)) * (1 - u01((el - dur + 0.3) * 3.4)); }      // 회복 그림: 0.8초 뒤에는 비켜난다
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, t0, cols, fn) { c.at(t0, function () { c.who(true, function (x, y, i) { c.at(i * 0.07, function () { c.burst(x, y - 0.3, cols, 5, { spd: 24, up: 36, life: 0.8, grav: -8, size: 2 }).ring(x, y + 0.2, 13, cols[0], { dur: 0.6, rise: 6 }); if (fn) fn(x, y, i); }); }, 6); }); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

function way(c) { var P = [[0, 0]], T = c.tiles || [], i, L; for (i = 0; i < T.length; i++) { L = P[P.length - 1]; var x = T[i][0] - c.o[0], y = T[i][1] - c.o[1]; if (Math.abs(x - L[0]) + Math.abs(y - L[1]) > 1.6) break; P.push([x, y]); } if (P.length < 3) P = [[0, 0], [cos(c.a0) * 2, sin(c.a0) * 2], [cos(c.a0) * 3, sin(c.a0) * 3]]; return P; }      // 달리는 길 (칸, 쓴 이가 원점)
function along(P, q) { var d = q * (P.length - 1), i = min(P.length - 2, Math.floor(d)), u = d - i, A = P[i], B = P[i + 1]; return [(A[0] + (B[0] - A[0]) * u) * 16, (A[1] + (B[1] - A[1]) * u) * 16, Math.atan2(B[1] - A[1], B[0] - A[0])]; }



both(function (big) {
  reg('dokkaebi', big, {
    motion: big ? '부채를 펴서 도깨비불 날리기' : '방망이로 북을 쳐 첫눈 부르기',
    cast: function (c) { open(c); DS.clubFire.start(c, big); },
    pulse: function (c) { DS.clubFire.tap(c, false); },
    beat: function (c, i, last) { DS.clubFire.tap(c, last); },
    cancel: function (c) { DS.clubFire.cancel(c); }
  });
});


both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.28] : [0.52, 0.92];
  U.combo('w_haewonmaek' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.17, desc: '6칸 안의 적 하나를 검은 칼바람에 가둬 세 번 베고, 크게 한 번 더 벤다. 모두 더해 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } : { beats: B, w: [1, 1.8], k: 1.03, desc: '명부에 이름이 오른 6칸 안의 적 하나를 붉은 패로 묶고 벤다. 모두 더해 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 데려갈 사람은 꼭 데려간다.' });
});


var DC = { pale: '#fffaf0', gold: '#ffd98a', skin: '#ffe6cc', shade: '#e6b893', pink: '#ffa9c4', rose: '#e0688e', blue: '#a8d4ff', leaf: '#5aa878', warm: '#ffb75a', night: '#23305c', sleeve: '#4a5272' };

X.kind('duk_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), q = X.ease(u01(el / 0.26)), i, tm = V.calmN ? 0.3 : el, Y = y - 20; for (i = 0; i < 3; i++) { var b = u01((el - 0.24 - i * 0.12) * 2); if (b) { g.globalAlpha = a * (1 - b) * 0.8; g.fillStyle = i % 2 ? DC.blue : DC.gold; ring(g, x, Y - 26, 18 + 66 * b, 18 + 50 * b, 2.4); } } g.globalAlpha = a * 0.22 * q; ball(g, DC.gold, x, Y - 26, 42, 40); for (i = 0; i < 12; i++) at(g, x, Y - 28, i * PI / 6 + tm * 0.25, 1, function () { g.globalAlpha = a * 0.55 * q; g.fillStyle = DC.gold; lens(g, 34, 46 + 5 * (i % 2), 1.8); g.fill(); });
  [-1, 1].forEach(function (s) { at(g, x + s * 27 * (1 - q), Y, s * 0.34 * (1 - q), [s, 1], function () { g.globalAlpha = a; [[DC.shade, 1.3], [DC.skin, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(0.2, 2); g.lineTo(0.2, -56 - o); g.quadraticCurveTo(5 + o, -57 - o, 6 + o, -48); g.quadraticCurveTo(10 + o, -47, 10 + o, -38); g.quadraticCurveTo(14 + o, -30, 13 + o, -14); g.lineTo(11 + o, 2); g.closePath(); g.fill(); }); box(g, DC.shade, 5.4, -47, 1, 22); box(g, DC.shade, 9.4, -37, 0.9, 15); g.fillStyle = DC.shade; g.beginPath(); g.moveTo(1, -10); g.quadraticCurveTo(9, -16, 8, -30); g.quadraticCurveTo(5, -31, 4, -27); g.quadraticCurveTo(4, -18, 1, -15); g.fill(); col(g, DC.sleeve, [0, 0, 13, -3, 21, 12, 0, 13]); box(g, DC.pale, 0, -1.4, 13.4, 3); }); }); g.globalAlpha = 1;
} });
function lotus(g, r, lit) { [[DC.rose, 1.1], [DC.pink, 0.95]].forEach(function (C) { for (var i = -2; i <= 2; i++) at(g, 0, r * 0.3, i * 0.52, 1, function () { g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 0.6 * C[1], -r * 0.4, -r * 0.34, -r * 1.2 * C[1], 0, -r * 1.4 * C[1]); g.bezierCurveTo(r * 0.34, -r * 1.2 * C[1], r * 0.6 * C[1], -r * 0.4, 0, 0); g.fill(); }); }); g.fillStyle = DC.leaf; g.beginPath(); g.moveTo(-r * 1.05, r * 0.14); g.quadraticCurveTo(0, r * 0.95, r * 1.05, r * 0.14); g.quadraticCurveTo(0, r * 0.5, -r * 1.05, r * 0.14); g.fill(); if (lit) { ball(g, DC.warm, 0, -r * 0.42, r * 0.36, r * 0.5); ball(g, DC.pale, 0, -r * 0.34, r * 0.18, r * 0.3); } }

X.kind('duk_river', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, tm = V.calmN ? 0.5 : el, P = [], q = out(el * 3); function pt(t) { return [x - 98 + 196 * t, y - 36 + 11 * sin(t * 7 + 0.6)]; } for (i = 0; i <= 26 * q; i++) P.push(pt(i / 26)); g.globalAlpha = a * 0.75; g.fillStyle = DC.night; band(g, P, function (v) { return 13 * Math.pow(sin(PI * v), 0.6); }); g.globalAlpha = a * 0.6; g.fillStyle = DC.blue; band(g, P, function (v) { return 1.2 + 0.6 * sin(v * 30 - tm * 8); }); for (i = 0; i < 7; i++) { var t = (i / 7 + tm * 0.13) % 1; if (t > q) continue; var A = pt(t); g.globalAlpha = a * 0.3; ball(g, DC.warm, A[0], A[1] - 4, 14); g.globalAlpha = a; at(g, A[0], A[1] - 2, 0.1 * sin(tm * 4 + i), 1, function () { lotus(g, 7.4, 1); }); } var o = out((el - 0.2) * 3.4); if (o > 0) { g.globalAlpha = a * 0.26; ball(g, DC.gold, x, y - 52, 40 * o); g.globalAlpha = a; at(g, x, y - 46 - 4 * o, 0, o, function () { lotus(g, 24, 1); }); } var b = out((el - 0.55) * 3); if (b > 0) at(g, x, y + 5, tm * 0.35, [b, b], function () { g.scale(1, 1); for (i = 0; i < 8; i++) at(g, 0, 0, i * PI / 4, 1, function () { g.globalAlpha = a2 * 0.5; g.strokeStyle = DC.gold; g.lineWidth = 1.6; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(32, -15, 54, 0); g.quadraticCurveTo(32, 15, 14, 0); g.stroke(); }); }); g.globalAlpha = 1;
} });
X.kind('duk_lamp', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.12, 0.35), u = out(f * 4); g.globalAlpha = a * 0.24; ball(g, DC.blue, x, y - 3, 17 * u, 18 * u); g.fillStyle = DC.pale; g.globalAlpha = a * 0.8; ring(g, x, y - 3, 17 * u, 18 * u, 1.3); g.globalAlpha = a; at(g, x, y - 22 - 6 * f, 0, u, function () { lotus(g, 6.2, 1); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('dukchun', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(DC.gold).sfx('chant').light(c.ux, c.uy - 1, 42, DC.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx(big ? 'duk_river' : 'duk_hands', { x: x, y: y, dur: big ? 1.9 : 1.6 }); c.at(big ? 0.55 : 0.26, function () { c.boom('holy').light(x, y - 2, 44, DC.gold, 0.6, 0.4); }); if (big) c.wash(DC.night, 0.08, 1.1); c.at(0.66, function () { c.boom('shield').sfx('heal'); }); gift(c, 0.56, [DC.gold, DC.pink, DC.pale], function (ax, ay) { c.fx('duk_lamp', { x: ax, y: ay, dur: 1 }); }); }
  });
});


var SB = { green: '#58d07a', deep: '#1e5a46', wood: '#a8683a', dark: '#4e2a18', light: '#dda066', gold: '#ffd23c', gold2: '#d98e1c', pale: '#fff7c8', wall: '#c9ced8', wall2: '#8b93a6', night: '#2a2f4c', violet: '#9a6cf0' };
function club(g) { col(g, SB.dark, [-4, 26, 4, 26, 6, 2, 15, -22, 13, -42, 5, -50, -5, -50, -13, -42, -15, -22, -6, 2]); col(g, SB.wood, [-2.8, 25, 2.8, 25, 4.6, 2, 13.4, -22, 11.6, -41, 4.4, -48.4, -4.4, -48.4, -11.6, -41, -13.4, -22, -4.6, 2]); col(g, SB.light, [-3, 2, -11, -22, -9.6, -39, -5, -44, -6, -22, -1, 2]); [[-7, -36], [5, -39], [0, -28], [-9, -22], [9, -25], [-4, -13], [5, -14]].forEach(function (q) { ball(g, SB.dark, q[0], q[1], 3.2); ball(g, SB.gold, q[0], q[1] - 0.5, 2.3); }); ball(g, SB.dark, 0, 27, 5); ball(g, SB.gold, 0, 27, 3.6); }

X.kind('sinbi_club', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 5) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, j, tm = V.calmN ? 0.4 : el, Y = y - 16, r = -0.95; if (p.big) [[-52, 5, 3], [0, 7, 4], [54, 4, 3]].forEach(function (B, k) { var h = B[1] * 11, w = B[2] * 11 + 5, X0 = x + B[0], up = out(el * 4 - k * 0.25); if (up <= 0) return; g.save(); g.beginPath(); g.rect(X0 - 40, Y - 120, 80, 121); g.clip(); g.translate(0, h * (1 - up)); g.globalAlpha = a * 0.92; box(g, SB.night, X0 - w / 2 - 1, Y - h - 5, w + 2, h + 7); box(g, SB.wall2, X0 - w / 2, Y - h - 4, w, h + 5); box(g, SB.wall, X0 - w / 2, Y - h - 4, w * 0.8, h + 5); for (j = 0; j < B[1]; j++) for (i = 0; i < B[2]; i++) box(g, el > p.at[(i + j + k) % 3] ? ((i * 3 + j) % 4 ? SB.gold : SB.green) : SB.night, X0 - w / 2 + 4 + i * 11, Y - h + 2 + j * 11, 6.4, 6.4); g.restore(); });
  p.at.forEach(function (T) { var b = el - T; r = b < -0.12 ? r : b < 0 ? -0.95 + 2.15 * Math.pow((b + 0.12) / 0.12, 2) : 1.2 - 2.15 * X.ease(u01(b / 0.12)) * (T === p.at[2] ? 0.35 : 1); if (b >= 0 && b < 0.3) { g.globalAlpha = a * (1 - b * 3.3); g.fillStyle = SB.green; for (i = 0; i < 7; i++) at(g, x + p.s * 34, Y + 2, -PI + i * PI / 6, 1, function () { lens(g, 7, 15 + 90 * b, 3); g.fill(); }); } }); at(g, x - p.s * 12, Y, p.s * r, [p.s, 1], function () { g.globalAlpha = a; g.translate(0, -20); club(g); });
  if (p.big && el > p.at[2]) for (i = 0; i < (p.lean ? 12 : 24); i++) { var b2 = el - p.at[2] - hs(i, 7) * 0.12, z = -PI / 2 + (hs(i, 3) - 0.5) * 2.2, v = 80 + 90 * hs(i, 5); if (b2 < 0) continue; at(g, x + p.s * 30 + cos(z) * v * b2 * 1.2, Y + sin(z) * v * b2 * 1.3 + 150 * b2 * b2, 0, [Math.abs(cos(tm * 11 + i)) * 0.9 + 0.1, 1], function () { g.globalAlpha = a2 * (1 - u01((b2 - 0.55) * 3)); ball(g, SB.gold2, 0, 0, 5); ball(g, SB.gold, 0, 0, 4); box(g, SB.gold2, -1.2, -1.2, 2.4, 2.4); }); } g.globalAlpha = 1;
} });
X.kind('sinbi_wisp', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.12, 0.35), z = f * 7; [0, 1, 2].forEach(function (i) { at(g, x + cos(z + i * 2.1) * 13, y - 6 - 12 * f + sin(z + i * 2.1) * 4, 0, 0.62, function () { g.globalAlpha = a; g.fillStyle = [SB.green, SB.gold, SB.violet][i]; g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(-9, 4, -5, -4); g.quadraticCurveTo(-2, -9, 2, -15); g.quadraticCurveTo(3, -8, 6, -4); g.quadraticCurveTo(9, 4, 0, 8); g.fill(); ball(g, SB.pale, 0, 2, 2.4, 3.4); }); }); g.globalAlpha = 1; } });
both(function (big) {
  var T = [0.2, 0.38, 0.58];
  reg('sinbi', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.5).castPose(SB.green).sfx('ready').light(c.ux, c.uy - 1, 42, SB.green, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('sinbi_club', { x: x, y: y, s: c.s, big: big, at: T, lean: c.lite, dur: big ? 1.9 : 1.55 }); T.forEach(function (t, i) { c.at(t, function () { c.boom(i === 2 ? 'slam' : 'punch').shake(i === 2 ? 0.3 : 0.13); }); }); c.at(0.6, function () { c.sfx('buff').light(x, y - 1, 44, big ? SB.gold : SB.green, 0.6, 0.4); if (big) c.sfx('coinLand'); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 42, w: 4, c: big ? SB.gold : SB.green, dust: SB.pale, dur: 0.5 }); }); gift(c, 0.62, big ? [SB.gold, SB.pale, SB.green] : [SB.green, SB.pale, SB.gold], function (ax, ay) { c.fx('sinbi_wisp', { x: ax, y: ay, dur: 0.95 }); }); }
  });
});


var GN = { red: '#d42a30', deep: '#7a1018', paper: '#f7efdc', ink: '#1b1822', moon: '#fff3c0', hill: '#22283a', gold: '#f2b632', green: '#2f7a4c', pink: '#ff8fb0', blue: '#3b5fb0' };
function card(g, z, face) {      // 화투장. face 0 = 뒷면, 1 = 달 뜬 산, 2 = 벚꽃, 3 = 솔, 4 = 단풍
  g.save(); g.scale(z, z); box(g, GN.ink, -9.4, -14.4, 18.8, 28.8); box(g, face ? GN.red : GN.deep, -8.6, -13.6, 17.2, 27.2); if (!face) { box(g, GN.red, -7.4, -12.4, 14.8, 24.8); g.restore(); return; } box(g, face === 1 ? GN.red : GN.paper, -7, -12, 14, 24); g.beginPath(); g.rect(-7, -12, 14, 24); g.clip(); if (face === 1) { ball(g, GN.moon, 1, -4, 6.4); ball(g, GN.ink, 0, 13, 13, 12); } else if (face === 2) { for (var i = 0; i < 7; i++) ball(g, i % 2 ? GN.pink : GN.red, -5 + (i % 3) * 5, -8 + ((i / 3) | 0) * 7, 2.8); box(g, GN.ink, -7, 8, 14, 1.4); } else if (face === 3) { for (i = 0; i < 3; i++) ball(g, i % 2 ? GN.green : GN.ink, -2 + i * 2, 8 - i * 7, 7, 3.4); ball(g, GN.red, 3, -8, 3.4); } else { for (i = 0; i < 6; i++) at(g, -4 + (i % 2) * 8, -8 + ((i / 2) | 0) * 7, i, 1, function () { g.fillStyle = i % 2 ? GN.gold : GN.red; g.fillRect(-2.6, -2.6, 5.2, 5.2); }); } g.restore();
}

X.kind('goni_card', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = X.ease(u01(el / p.go)), a = 1 - u01((el - p.go - 0.08) * 7), D = 8 + p.len * q; frame(g, x, y - 6, p.a, function () { g.globalAlpha = a * 0.35; g.fillStyle = GN.red; g.save(); g.translate(0, p.sd0); lens(g, 6, D, 4); g.fill(); g.globalAlpha = a; g.fillStyle = GN.paper; lens(g, 6, D, 1.7); g.fill(); g.restore(); for (var i = 2; i >= 0; i--) at(g, D - i * 9, p.sd0, V.calmN ? 0.5 : (el - i * 0.02) * 26, 1, function () { g.globalAlpha = a * (i ? 0.16 : 1); card(g, 1.15, p.face); }); }); g.globalAlpha = 1; } });

X.kind('goni_fan', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.25) * 4)), i, u = out(el * 5); for (i = 0; i < 9; i++) { var gone = i !== 4 && el > p.at[i % 3] - 0.08; if (gone) continue; at(g, x, y - 16, (i - 4) * 0.26 * u, 1, function () { g.globalAlpha = a; g.translate(0, -28 * u); if (i === 4 && el > p.fl) return; card(g, 1.05, 0); }); } if (el > p.fl) { var b = el - p.fl, q = X.ease(u01(b / 0.34)), w = cos(q * PI); at(g, x, y - 46 - 8 * q, V.calmN ? 0 : 0.05 * sin(el * 5), [max(0.05, Math.abs(w)), 1], function () { g.globalAlpha = a * 0.3; ball(g, GN.moon, 0, 0, 48 * q); g.globalAlpha = a; card(g, 1.05 + 1.45 * q, w < 0 ? 1 : 0); }); } g.globalAlpha = 1; } });

X.kind('goni_moon', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = X.ease(u01(el / 0.22)), a = 1 - u01((el - 0.36) * 3), L = p.len * q; frame(g, x, y - 6, p.a, function () { [[GN.ink, 29], [GN.red, 26]].forEach(function (C) { g.globalAlpha = a * 0.8; g.fillStyle = C[0]; g.beginPath(); g.moveTo(4, -3); g.lineTo(L, -C[1]); g.lineTo(L + 12, 0); g.lineTo(L, C[1]); g.lineTo(4, 3); g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = GN.paper; g.fillRect(6, -0.8, L, 1.6); at(g, L, 0, -p.a, 1, function () { ball(g, GN.moon, 0, 0, 25); g.save(); g.beginPath(); g.arc(0, 0, 25, 0, 7); g.clip(); ball(g, GN.ink, 0, 34, 34, 26); g.restore(); }); }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.36, 0.52, 0.68, 1.42] : [0.34, 0.56, 0.9], l0 = B.length - 1;
  if (!U.combo('w_goni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.15, desc: '직선 6칸에 패를 세 번 뿌리고, 마지막 한 장을 뒤집어 크게 날린다. 모두 더해 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } : { beats: B, w: [1, 1, 1.8], k: 1.12, desc: '화투를 곧게 세 번 날려 직선 6칸에 모두 더해 270%. 두 칸 밀어낸다. 손이 눈보다 빠르다.' })) return;
  reg('goni', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.45).castPose(GN.gold).sfx('flip').light(c.ux, c.uy, 34, GN.gold, 0.45, 0.4); if (big) { c.fx('goni_fan', { x: c.ux, y: c.uy, at: B, fl: 0.84, dur: B[3] + 0.12 }); c.at(0.84, function () { c.sfx('flip'); }); c.at(1.12, function () { c.sfx('ultReady').light(c.o[0], c.o[1] - 2, 40, GN.moon, 0.6, 0.3); }); } B.forEach(function (t, i) { if (big && i === l0) return; c.at(t - 0.16, function () { c.sfx('arrow'); [-1, 1].slice(big ? 0 : 1).forEach(function (s) { c.fx('goni_card', { x: c.o[0], y: c.o[1], a: c.a0, len: 96, sd0: big ? s * 9 : (i - 1) * 7, face: [2, 3, 4][(i + (s > 0 ? 1 : 0)) % 3], go: 0.22, dur: 0.4 }); }); }); }); },
    beat: function (c, i, last) { var a = c.a0, m = on(c, 3.4), cols = [GN.red, GN.paper, GN.gold]; chips(c, cols, 3); if (!c.calm) c.lunge(cos(a), sin(a)); if (!last) { c.boom('slash').shake(0.14); return; } if (big) { c.fx('goni_moon', { x: c.o[0], y: c.o[1], a: a, len: 100, dur: 0.72 }); c.wash(GN.deep, 0.09, 0.7).streak(8, a, GN.gold, 0.4, 0.25); } bang(c, big, big ? 'boom' : 'slash', m[0], m[1], GN.moon, cols, a, 1.1); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 94, w: 1.8, c: GN.red, c2: GN.paper, grow: 0.1, dur: 2 }); }
  });
});


var AG = { ink: '#0d0b14', dark: '#221d30', gray: '#5a5470', cold: '#a9d8ff', pale: '#f2f8ff', green: '#2c5a44', felt: '#3f7a5c', red: '#c8242e', lamp: '#ffdf94', paper: '#f3ead4' };

X.kind('agwi_eyes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.6)), o = X.ease(u01((el - 0.12) / 0.3)), i, tm = V.calmN ? 0.3 : el, Y = F[1] - 52, nar = 1 - 0.55 * u01((el - p.at[1] + 0.1) * 8) * (1 - u01((el - p.at[2] + 0.08) * 12)) + 0.35 * u01((el - p.at[2] + 0.04) * 14); g.globalAlpha = a * 0.86; g.fillStyle = AG.ink; g.beginPath(); g.moveTo(F[0] - 92, Y + 3); for (i = 0; i <= 10; i++) g.lineTo(F[0] - 92 + i * 18.4, Y - 24 * sin(PI * i / 10) - (i % 2 ? 6 : 0)); for (i = 10; i >= 0; i--) g.lineTo(F[0] - 92 + i * 18.4, Y + 21 * sin(PI * i / 10) + (i % 2 ? 6 : 0)); g.closePath(); g.fill(); if (o > 0) [-1, 1].forEach(function (s) { at(g, F[0] + s * 31, Y, s * 0.16, [s, 1], function () { var h = 9.5 * o * nar; g.globalAlpha = a; g.fillStyle = AG.pale; g.beginPath(); g.moveTo(-23, 4); g.quadraticCurveTo(-4, -h * 1.15, 24, -5); g.quadraticCurveTo(3, h * 1.15, -23, 4); g.fill(); g.save(); g.clip(); var dx = s * 4 * sin(tm * 2.4) - 1; ball(g, AG.gray, dx, -0.5, 7.6); ball(g, AG.ink, dx, -0.5, 4); ball(g, W, dx - 2, -3, 1.4); g.restore(); g.fillStyle = AG.gray; g.beginPath(); g.moveTo(-26, 3 - h * 0.3); g.quadraticCurveTo(-4, -h * 1.15 - 7, 27, -8); g.quadraticCurveTo(-3, -h * 1.15 - 2.6, -26, 3 - h * 0.3); g.fill(); }); });
  p.at.forEach(function (T, j) { var b = el - T; if (b < 0 || b > 0.42) return; g.globalAlpha = 1 - b * 2.4; g.fillStyle = AG.cold; for (i = 0; i < 8; i++) at(g, F[0] + (i - 3.5) * 5.4, Y + 16 + 58 * out(b * 4) * (0.7 + 0.3 * hs(i, j)), PI / 2 + (i - 3.5) * 0.05, 1, function () { lens(g, -22, 12, 2); g.fill(); }); }); g.globalAlpha = 1;
} });

X.kind('agwi_table', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 7) * (1 - u01((el - p.dur + 0.3) * 3.6)), up = out(el * 5), i, X0 = F[0], Y0 = F[1] + 11, sl = X.ease(u01((el - 0.36) / 0.5)), q = Math.pow(u01((el - p.hit + 0.15) / 0.15), 1.8), b = max(0, el - p.hit), sh = V.calmN ? 0 : sin(b * 70) * 2.2 * (1 - u01(b * 4)); g.globalAlpha = a * 0.26; col(g, AG.lamp, [X0 - 7, Y0 - 108, X0 + 7, Y0 - 108, X0 + 72, Y0 + 5, X0 - 72, Y0 + 5]); g.globalAlpha = a; box(g, AG.ink, X0 - 0.7, Y0 - 130, 1.4, 18); col(g, AG.ink, [X0 - 6, Y0 - 114, X0 + 6, Y0 - 114, X0 + 17, Y0 - 103, X0 - 17, Y0 - 103]); ball(g, AG.lamp, X0, Y0 - 102, 6, 3.4); at(g, X0, Y0 + sh, 0, [up, up], function () { g.globalAlpha = a * 0.7; g.fillStyle = AG.ink; ring(g, 0, 2, 66, 25, 4); g.globalAlpha = a * 0.5; ball(g, AG.green, 0, 0, 63, 23); g.globalAlpha = a * 0.3; ball(g, AG.felt, 0, -1.4, 57, 19); }); g.globalAlpha = a; for (i = 0; i < 5; i++) at(g, X0 - 27, Y0 + 5 - i * 2.4 + sh, 0.1, [1, 0.62], function () { card(g, 1.15, 0); }); at(g, X0 - 27 + 38 * sl, Y0 + 8 + sh, 0.1 + 0.3 * sl, [1, 0.62], function () { card(g, 1.15, 1); });
  if (el > p.hit - 0.42) { var hv = V.calmN ? 0 : 1.5 * sin(el * 9), hy = Y0 - 92 + hv + 80 * q; at(g, X0 + 11, hy + sh, 0.18, [1.06, 1.06 * (1 - 0.3 * q)], function () { g.globalAlpha = a * u01((el - p.hit + 0.42) * 6); [[AG.red, 1.8], [AG.dark, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.strokeStyle = C[0]; g.beginPath(); g.moveTo(-13 - o, -78); g.lineTo(13 + o, -78); g.lineTo(19 + o, -16); g.quadraticCurveTo(22 + o, 4, 14, 9 + o); g.lineTo(-14, 9 + o); g.quadraticCurveTo(-22 - o, 4, -19 - o, -16); g.closePath(); g.fill(); g.lineCap = 'round'; g.lineWidth = 9.6 + o * 2; [[-15, 5, -22, 27], [-5, 7, -7, 35], [5, 7, 8, 34], [15, 5, 22, 25], [-17, -9, -33, 7]].forEach(function (L) { g.beginPath(); g.moveTo(L[0], L[1]); g.lineTo(L[2], L[3]); g.stroke(); }); g.lineCap = 'butt'; }); box(g, AG.gray, -17.5, -44, 35, 4); }); }
  if (b > 0 && b < 0.4) { g.globalAlpha = 1 - b * 2.5; g.fillStyle = AG.lamp; for (i = 0; i < 9; i++) at(g, X0 + 9, Y0, i * PI * 2 / 9, 1, function () { lens(g, 30, 44 + 90 * b, 3); g.fill(); }); } g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.5, 0.74, 1.3] : [0.46, 0.7, 1.12], l0 = B.length - 1;
  if (!U.combo('w_agwi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 3], k: 1.04, desc: '밑에서 빠지는 패를 노려보다 큰 손으로 덮친다. 5칸 안의 적 하나에게 모두 더해 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 2], k: 1.04, desc: '판 너머로 지켜본다. 5칸 안의 적 하나에게 싸늘한 눈길을 세 번 보내 모두 더해 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 가슴에 찬 바람이 분다.' })) return;
  reg('agwi', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(AG.cold).pose('sink', B[0], 3).sfx('dark').light(c.ux, c.uy, 32, AG.cold, 0.4, 0.4); var q = tgt(c); c.fx(big ? 'agwi_table' : 'agwi_eyes', { x: c.cx, y: c.cy, tid: q.id, lx: c.cx, ly: c.cy, at: B, hit: B[l0], dur: B[l0] + 0.6 }); c.wash(AG.ink, 0.1, B[l0]); if (big) c.at(0.38, function () { c.sfx('flip'); }); },
    beat: function (c, i, last) { var q = tgt(c), cols = [AG.cold, AG.pale, AG.gray]; chips(c, cols, 4); if (!last) { c.boom(big ? 'heart' : 'frost').shake(0.12); return; } bang(c, big, big ? 'slam' : 'freeze', q.x, q.y, big ? AG.lamp : AG.cold, big ? [AG.lamp, AG.red, AG.paper] : cols, -PI / 2, 3); if (big) { c.fx('shock', { x: q.x, y: q.y + 0.4, r0: 20, r: 58, w: 4, c: AG.lamp, dust: AG.green, dur: 0.45 }); c.at(0.2, function () { c.ring(c.ux, c.uy, 24, AG.red, { dur: 0.5, rise: 8 }).sfx('heal'); }); } else c.ring(q.x, q.y, 34, AG.cold, { dur: 0.45, w: 2 }); }
  });
});


var HN = { track: '#d0603c', track2: '#8f3a26', white: '#fffdf4', red: '#e8323c', deep: '#8a1424', sole: '#e6dfd0', yellow: '#ffd23e', orange: '#ff8a2c', ink: '#221a24', pink: '#ff9fb4', sky: '#9fdcff' };
function sneaker(g) {      // 운동화 한 짝 (+x 를 본다)
  g.fillStyle = HN.ink; g.beginPath(); g.moveTo(-13, -14); g.lineTo(0, -15); g.quadraticCurveTo(3, -7, 14, -5); g.quadraticCurveTo(23, -3, 22, 6); g.lineTo(-14, 6); g.quadraticCurveTo(-17, -4, -13, -14); g.fill(); g.fillStyle = HN.red; g.beginPath(); g.moveTo(-11.6, -12.6); g.lineTo(-1, -13.4); g.quadraticCurveTo(2, -5.6, 13, -3.6); g.quadraticCurveTo(20, -2, 20.4, 2.4); g.lineTo(-13, 2.4); g.quadraticCurveTo(-15, -4, -11.6, -12.6); g.fill(); box(g, HN.sole, -13.4, 2, 34.4, 3); col(g, HN.white, [-8, 2, -1, -8, 3, -6, -2, 2]); g.fillStyle = HN.white; for (var i = 0; i < 3; i++) at(g, 1 + i * 3.4, -9 + i * 2.1, 0.5, 1, function () { g.fillRect(-2.4, -0.7, 5, 1.4); }); box(g, HN.white, -12, -14, 11.4, 2.4);
}

X.kind('hani_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.dur + 0.28) * 3.8)), i, n = 20, u = out(el * 6), P = [], H = along(p.P, q), E = along(p.P, 1), s = cos(H[2]) < -0.1 || (Math.abs(cos(H[2])) < 0.1 && p.s < 0) ? -1 : 1, vt = Math.abs(cos(H[2])) < 0.4, b = max(0, el - p.go), sz = p.big ? 1.25 : 1.05; for (i = 0; i <= n; i++) { var A = along(p.P, u * i / n); P.push([x + A[0], y + 9 + A[1]]); } g.globalAlpha = a * 0.5; g.fillStyle = HN.track2; band(g, P, function () { return 12.4; }); g.fillStyle = HN.track; band(g, P, function () { return 11; }); g.globalAlpha = a * 0.85; g.fillStyle = HN.white; [-9.6, -3.2, 3.2, 9.6].forEach(function (d) { band(g, P.map(function (Q, i) { var A = along(p.P, u * i / n); return [Q[0] - sin(A[2]) * d, Q[1] + cos(A[2]) * d]; }), function () { return 0.55; }); });
  var X0 = x + H[0], Y0 = y + H[1]; if (b < 0.2) for (i = 0; i < 7; i++) { var B0 = along(p.P, max(0, q - 0.42)), sd = (i - 3) * 5.2; at(g, X0 - sin(H[2]) * sd, Y0 - 8 + cos(H[2]) * sd, Math.atan2(B0[1] - H[1], B0[0] - H[0] || -0.01), 1, function () { g.globalAlpha = a * 0.75 * (1 - b * 5); g.fillStyle = p.big ? (i % 2 ? HN.orange : HN.yellow) : (i % 2 ? HN.white : HN.pink); lens(g, 6, (p.big ? 74 : 56) * (0.6 + 0.4 * hs(i, 3)), p.big ? 4.4 : 2.2); g.fill(); }); }
  [0, 1].forEach(function (k) { var w = (V.calmN ? 0.6 : el * 17) + k * PI, st = cos(w) * 17 * (1 - u01(b * 6)), hh = max(0, sin(w)) * 19 * (1 - u01(b * 6)); at(g, X0 + (vt ? (k ? 8 : -8) : s * st), Y0 + 6 - hh + (vt ? st * 0.7 : (k ? 4 : -2)), s * (0.75 * max(0, sin(w)) - 0.35 * max(0, cos(w)) * (1 - max(0, sin(w)))) * (1 - u01(b * 6)), [s * sz, sz], function () { g.globalAlpha = a; sneaker(g); }); });
  at(g, x + E[0] + cos(E[2]) * 10, y + E[1], 0, 1, function () { g.globalAlpha = a * u01(el * 6); var nx = Math.abs(sin(E[2])) > 0.7 ? 1 : 0, w1 = nx ? 24 : 5, h1 = nx ? 3 : 15; [-1, 1].forEach(function (d) { box(g, HN.ink, d * w1 - 1.6, d * h1 - 32, 3.2, 38); box(g, HN.white, d * w1 - 0.8, d * h1 - 31, 1.6, 36); ball(g, HN.yellow, d * w1, d * h1 - 33, 2.6); var R = [], o = out(b * 2.6); for (i = 0; i <= 10; i++) { var t = i / 10; R.push([d * w1 * (1 - t) + o * t * (cos(E[2]) * 32 + d * 12) , (d * h1 - 23) * (1 - t) - 23 * t + o * t * (sin(E[2]) * 26 + d * 7 - 6) + (b > 0 ? 4 * sin(t * 8 - el * 13) * t : 0)]); } g.fillStyle = HN.red; band(g, R, function () { return 3; }); g.fillStyle = HN.white; band(g, R, function () { return 1; }); }); }); g.globalAlpha = 1;
} });

X.kind('hani_lap', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 12) * (1 - u01((el - p.dur + 0.16) * 6)), q = X.ease(u01(el / (p.dur - 0.06))), RX = 62, RY = 34, i, z0 = p.a0 - p.s * PI * 2, z = z0 + p.s * PI * 2 * q, P = []; g.globalAlpha = a * 0.5; g.fillStyle = HN.track; ring(g, x, y + 8, RX + 10, RY + 7, 20); g.globalAlpha = a * 0.85; g.fillStyle = HN.white; [10, 0, -10].forEach(function (d) { ring(g, x, y + 8, RX + d, RY + d * 0.7, 1.1); }); for (i = 0; i <= 18; i++) { var w = z - p.s * min(2.4, 6.28 * q) * (1 - i / 18); P.push([x + cos(w) * RX, y + 2 + sin(w) * RY]); } [[HN.red, 9], [HN.orange, 6.4], [HN.yellow, 3.4]].forEach(function (C) { g.globalAlpha = a * 0.9; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * v * (0.75 + 0.25 * Math.abs(sin(v * 17 - el * 20))); }); }); var d = -sin(z) * p.s; at(g, x + cos(z) * RX, y + sin(z) * RY - 3 * Math.abs(sin(el * 22)), 0, [d < 0 ? -1.15 : 1.15, 1.15], function () { g.globalAlpha = a; sneaker(g); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('hani', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(HN.red).sfx('leap').light(c.ux, c.uy, 34, HN.yellow, 0.45, 0.4); },
    beat: function (c) { var P0 = way(c), n = P0.length - 1, e = [c.o[0] + P0[n][0], c.o[1] + P0[n][1]], g0 = big ? 0.5 : 0, go = 0.44, cols = [HN.red, HN.yellow, HN.white]; chips(c, cols); c.sfx('step').shake(0.16).stop(0.04); if (big) { c.fx('hani_lap', { x: c.o[0], y: c.o[1], s: c.s, a0: c.a0, dur: 0.56 }); [0.12, 0.24, 0.36].forEach(function (t) { c.at(t, function () { c.sfx('step'); }); }); } c.at(g0, function () { c.sfx('swoosh'); c.fx('hani_run', { x: c.o[0], y: c.o[1], P: P0, s: c.s, big: big, go: go, dur: go + 0.6 }); }); [0.1, 0.2, 0.3].forEach(function (t) { c.at(g0 + t, function () { c.sfx('step').shake(0.1); }); }); c.at(g0 + go, function () { bang(c, big, big ? 'slam' : 'punch', e[0], e[1], HN.yellow, cols, -PI / 2, 2.6); c.sfx('win').spray(e[0], e[1] - 1, [HN.red, HN.yellow, HN.sky, HN.white], big ? 16 : 9, -PI / 2, 1.3, { spd: 75, up: 40, life: 0.9, grav: 70, size: 3 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: big ? 54 : 38, w: 4, c: HN.yellow, dust: HN.track, dur: 0.5 }); }); }
  });
});


var KY = { black: '#1b1c24', shine: '#6f7690', gray: '#3a3d4c', white: '#fffdf2', dust: '#c9b48c', yellow: '#ffd934', yel2: '#d99a1a', cream: '#fff4c4', brown: '#6a4420', red: '#e2443c' };
function gomusin(g) {      // 검정 고무신 한 짝: 비스듬히 내려다본 모습. 코가 뾰족이 들리고(+x), 발 넣는 데가 훤히 뚫렸다
  [[KY.white, 1.6], [KY.black, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-22 - o, -1); g.quadraticCurveTo(-22 - o, -11 - o, -8, -10 - o); g.quadraticCurveTo(8, -12 - o, 18, -9 - o); g.quadraticCurveTo(25, -8 - o, 29 + o, -13 - o); g.quadraticCurveTo(31 + o, 1, 20, 8 + o); g.quadraticCurveTo(4, 13 + o, -10, 10 + o); g.quadraticCurveTo(-22 - o, 9 + o, -22 - o, -1); g.fill(); }); g.fillStyle = KY.shine; g.beginPath(); g.ellipse(-6, -2.4, 13.6, 6.6, 0.04, 0, 7); g.fill(); g.fillStyle = '#e9e2cf'; g.beginPath(); g.ellipse(-6, -1.4, 12, 5, 0.04, 0, 7); g.fill(); g.fillStyle = '#c9bfa4'; g.beginPath(); g.ellipse(-6, -3, 11.6, 3.2, 0.04, PI, 0); g.fill(); g.fillStyle = KY.shine; g.beginPath(); g.moveTo(11, -5); g.quadraticCurveTo(20, -5, 26, -9); g.quadraticCurveTo(22, -1, 12, -1); g.fill(); g.fillStyle = KY.gray; g.beginPath(); g.moveTo(-18, 5.4); g.quadraticCurveTo(2, 11, 20, 5); g.quadraticCurveTo(2, 8.4, -18, 5.4); g.fill();
}
function banana(g, peel) {      // 바나나 (peel = 벗긴 만큼)
  var i; if (peel > 0) { g.fillStyle = KY.cream; g.beginPath(); g.moveTo(-9, 4); g.quadraticCurveTo(-7, -20, 6, -30); g.quadraticCurveTo(14, -26, 9, 4); g.fill(); [-1, 0, 1].forEach(function (s) { at(g, s * 6, 3, s * (0.5 + 1.2 * peel), 1, function () { g.fillStyle = KY.yel2; g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-7, -14, 0, -25); g.quadraticCurveTo(7, -14, 5, 0); g.fill(); g.fillStyle = s ? KY.yellow : KY.cream; g.beginPath(); g.moveTo(-3.6, 0); g.quadraticCurveTo(-5, -13, 0, -22); g.quadraticCurveTo(5, -13, 3.6, 0); g.fill(); }); }); g.fillStyle = KY.yellow; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(-13, 17, 1, 28); g.lineTo(6, 26); g.quadraticCurveTo(12, 14, 10, 0); g.closePath(); g.fill(); box(g, KY.brown, 0, 26, 6, 4); return; }
  [[KY.yel2, 1.4], [KY.yellow, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-26 - o, -8); g.quadraticCurveTo(-14, 15 + o, 14, 11 + o); g.quadraticCurveTo(25 + o, 8, 28 + o, -4); g.quadraticCurveTo(13, 3 - o, 0, 0 - o); g.quadraticCurveTo(-14, -2 - o, -21, -12 - o); g.closePath(); g.fill(); }); g.fillStyle = KY.cream; g.beginPath(); g.moveTo(-16, -1); g.quadraticCurveTo(0, 9, 18, 5); g.quadraticCurveTo(0, 5, -16, -1); g.fill(); box(g, KY.brown, -27, -14, 6, 5); ball(g, KY.brown, 28, -4, 2);
}

X.kind('kiyo_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.dur + 0.26) * 4)), i, H = along(p.P, q), s = cos(H[2]) < -0.1 || (Math.abs(cos(H[2])) < 0.1 && p.s < 0) ? -1 : 1, b = max(0, el - p.go), rn = 1 - u01(b * 6); for (i = 0; i < 11; i++) { var t = i / 11; if (t >= q) break; var A = along(p.P, t), k = u01((q - t) * 1.5 + b * 1.7), n = i % 2 ? 1 : -1; g.globalAlpha = a * 0.65 * (1 - k); ball(g, KY.dust, x + A[0] - sin(A[2]) * n * 7, y + 9 + A[1] - 11 * k, 5 + 10 * k, 4 + 7 * k); } var w = V.calmN ? 0.6 : el * 19; [0, 1].forEach(function (k) { if (k && !p.big && el > p.fly) return; var z = w + k * PI; at(g, x + H[0] + s * cos(z) * 14 * rn, y + 5 + H[1] - max(0, sin(z)) * 15 * rn + (k ? 4 : -2), s * 0.6 * max(0, sin(z)) * rn, [s * 1.12, 1.12], function () { g.globalAlpha = a; gomusin(g); }); });
  if (!p.big && el > p.fly) { var u = u01((el - p.fly) / (p.dur - p.fly - 0.28)), E = along(p.P, 1), S = along(p.P, 0.35); at(g, x + S[0] + (E[0] - S[0]) * u, y + S[1] + (E[1] - S[1]) * u - 62 * sin(PI * u) * 0.95 - 6, V.calmN ? 0 : s * el * 15, 1.35, function () { g.globalAlpha = a; gomusin(g); }); }
  if (p.big) { var D = along(p.P, min(1, q * 1.12)), hp = 34 + 9 * Math.abs(sin(el * 9)); g.globalAlpha = a * 0.3; ball(g, KY.yellow, x + D[0], y + D[1] - hp, 34); at(g, x + D[0], y + D[1] - hp + (b > 0 ? hp * X.ease(u01(b * 5)) : 0), b > 0 ? 0 : (V.calmN ? 0 : s * el * 13), b > 0 ? 1.15 : 1.4, function () { g.globalAlpha = a; if (b > 0) at(g, 0, 0, PI, [1, 0.7], function () { banana(g, 1); }); else banana(g, 0); }); } g.globalAlpha = 1;
} });
X.kind('kiyo_bonk', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i; [[KY.black, 1.12], [KY.yellow, 1], [KY.white, 0.55]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 20; i++) { var z = i / 10 * PI + 0.15, R = p.r * C[1] * u * (i % 2 ? 0.56 : 0.86 + 0.24 * hs(i, 3)); g.lineTo(x + cos(z) * R, y - 6 + sin(z) * R * 0.86); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('kiyoung', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.1).castPose(KY.yellow).sfx('leap').light(c.ux, c.uy, 34, KY.yellow, 0.45, 0.4); },
    beat: function (c) { var P0 = way(c), n = P0.length - 1, e = [c.o[0] + P0[n][0], c.o[1] + P0[n][1]], go = big ? 0.62 : 0.46, hit = big ? 0.72 : 0.78, cols = big ? [KY.yellow, KY.cream, KY.brown] : [KY.dust, KY.white, KY.gray]; chips(c, cols); c.sfx('step').shake(0.16).stop(0.04); c.fx('kiyo_run', { x: c.o[0], y: c.o[1], P: P0, s: c.s, big: big, go: go, fly: 0.2, dur: big ? 1.35 : 1.06 }); [0.08, 0.18, 0.28, 0.38].forEach(function (t) { c.at(t, function () { c.sfx('step').shake(0.08); }); }); if (!big) c.at(0.2, function () { c.sfx('whirl'); }); c.at(hit, function () { bang(c, big, big ? 'slam' : 'punch', e[0], e[1], KY.yellow, cols, -PI / 2, 2.6); c.fx('kiyo_bonk', { x: e[0], y: e[1], r: big ? 46 : 30, dur: big ? 0.6 : 0.45 }); c.sfx('taunt'); if (big) c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: 52, w: 4, c: KY.yellow, dust: KY.dust, dur: 0.5 }); }); }
  });
});


var TK = { white: '#fbfcff', black: '#15171f', road: '#3a4050', red: '#ff3434', deep: '#8e1220', lamp: '#fff2b0', tofu: '#fffdf4', shade: '#d9dccf', box: '#5fa9c8', box2: '#2c5f7c', blue: '#8fd4ff', smoke: '#c4cad8', rail: '#e4e9f2' };
function crate(g) { box(g, TK.box2, -17, -9, 34, 19); box(g, TK.box, -15.6, -7.6, 31.2, 16); box(g, '#bfe6f4', -13.4, -5.8, 26.8, 6); [-1, 1].forEach(function (s) { box(g, TK.shade, s * 6.4 - 5.6, -13, 11.2, 12); box(g, TK.tofu, s * 6.4 - 5.6, -13.4, 11.2, 9.6); box(g, W, s * 6.4 - 5.6, -13.4, 11.2, 2.4); }); box(g, TK.box, -15.6, 1, 31.2, 7.4); }

X.kind('taku_drift', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.dur + 0.28) * 3.8)), i, n = 26, amp = p.big ? 5 : 12, b = max(0, el - p.go), PT = []; function pt(t) { var A = along(p.P, t), d = amp * sin(t * PI * 2) * p.s; return [x + A[0] - sin(A[2]) * d, y + 6 + A[1] + cos(A[2]) * d]; } for (i = 0; i <= n; i++) PT.push(pt(q * i / n)); var A0 = pt(max(0, q - 0.03)), A1 = pt(min(1, q + 0.001) || 0.03), H = along(p.P, q), sl = p.s * (0.95 * cos(q * PI * 2) * (p.big ? 0.45 : 1)) * (1 - u01(b * 4)), dir = H[2] - sl, C0 = PT[n];
  if (p.big) { g.globalAlpha = a * 0.8; [-1, 1].forEach(function (d) { var R = []; for (i = 0; i <= n; i++) { var A = along(p.P, u01(el * 5) * i / n); R.push([x + A[0] - sin(A[2]) * 25 * d, y + 6 + A[1] + cos(A[2]) * 25 * d - 10]); } g.fillStyle = TK.black; band(g, R, function () { return 3.4; }); g.fillStyle = TK.rail; band(g, R, function () { return 2.2; }); for (i = 1; i < n; i += 5) box(g, TK.black, R[i][0] - 1, R[i][1] + 2, 2, 9); }); g.fillStyle = TK.black; band(g, PT.map(function (Q, i) { var A = along(p.P, q * i / n); return [Q[0] - sin(A[2]) * 15 * p.s, Q[1] + cos(A[2]) * 15 * p.s]; }), function () { return 4; }); g.fillStyle = TK.blue; g.globalAlpha = a * 0.5; band(g, PT.map(function (Q, i) { var A = along(p.P, q * i / n); return [Q[0] - sin(A[2]) * 15 * p.s, Q[1] + cos(A[2]) * 15 * p.s]; }), function () { return 1.2; }); }
  [-1, 1].forEach(function (d) { var T = PT.map(function (Q, i) { var A = along(p.P, q * i / n); return [Q[0] - sin(A[2]) * 6 * d, Q[1] + cos(A[2]) * 6 * d]; }); g.globalAlpha = a * 0.7; g.fillStyle = TK.black; band(g, T, function () { return 1.7; }); T = T.map(function (Q) { return [Q[0], Q[1] - 11]; }); [[TK.red, 4.6, 0.3], [TK.red, 2.3, 0.95], [TK.lamp, 0.7, 0.9]].forEach(function (C) { g.globalAlpha = a * C[2] * (1 - u01(b * 2.2)); g.fillStyle = C[0]; band(g, T, function (v) { return C[1] * v; }); }); }); for (i = 0; i < 8; i++) { var t = q * (0.15 + 0.1 * i), k = u01((q - t) * 1.4 + b), Q = pt(t); g.globalAlpha = a * 0.5 * (1 - k); ball(g, TK.smoke, Q[0], Q[1] - 4 - 9 * k, 6 + 13 * k, 4 + 9 * k); }
  at(g, C0[0], C0[1] - 7, dir, 1, function () { g.globalAlpha = a * 0.4; g.fillStyle = TK.lamp; [-1, 1].forEach(function (d) { poly(g, [16, d * 6 - 2, 92, d * 13 - 13, 92, d * 13 + 13, 16, d * 6 + 2]); }); g.globalAlpha = a; g.fillStyle = TK.black; g.beginPath(); g.ellipse(0, 3, 23, 12, 0, 0, 7); g.fill(); box(g, TK.black, -20, -10.6, 39, 21); box(g, TK.white, -18.6, -9.4, 36.4, 18.8); box(g, TK.black, -18.6, 5.6, 36.4, 3.8); col(g, TK.road, [-9, -7.4, 6, -8, 6, 5, -9, 4.6]); [-1, 1].forEach(function (d) { box(g, TK.lamp, 15.6, d * 6 - 2.4, 3.4, 4.8); box(g, TK.red, -20.4, d * 6 - 2.4, 3, 4.8); }); }); at(g, C0[0], C0[1] - 36 - 2 * Math.abs(sin(el * 9)), 0, 1, function () { g.globalAlpha = a; crate(g); }); if (!p.big) at(g, C0[0] + 27, C0[1] - 38, 0, 1, function () { g.globalAlpha = a * 0.8; col(g, TK.black, [-8, -10, 8, -10, 6, 10, -6, 10]); col(g, TK.white, [-7, -9, 7, -9, 5, 9, -5, 9]); col(g, TK.blue, [-6.2, -3 + sl * 2, 6.2, -3 - sl * 2, 5, 9, -5, 9]); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('taku', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.1).castPose(TK.lamp).sfx('charge').light(c.ux, c.uy, 40, TK.lamp, 0.6, 0.4); },
    beat: function (c) { var P0 = way(c), n = P0.length - 1, e = [c.o[0] + P0[n][0], c.o[1] + P0[n][1]], go = big ? 0.56 : 0.54, cols = [TK.lamp, TK.red, TK.smoke]; chips(c, cols); c.sfx('whirl').shake(0.18).stop(0.04); c.fx('taku_drift', { x: c.o[0], y: c.o[1], P: P0, s: c.s, big: big, go: go, dur: go + 0.6 }); if (big) { c.wash(TK.road, 0.1, 0.9).streak(8, c.a0, TK.lamp, 0.4, 0.25); } [0.16, 0.32].forEach(function (t) { c.at(t, function () { c.sfx('swoosh').shake(0.1); }); }); c.at(go, function () { bang(c, big, big ? 'boom' : 'slash', e[0], e[1], TK.lamp, big ? [TK.tofu, TK.lamp, TK.red] : cols, c.a0, 1.6); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: big ? 54 : 40, w: 4, c: TK.lamp, dust: TK.smoke, dur: 0.5 }); }); }
  });
});


var LK = { gold: '#ffd76a', deep: '#8a6420', blue: '#6fe0ff', blue2: '#1f7fb8', pale: '#f0fdff', ink: '#13283a', green: '#58c070', sand: '#ffe39a', glass: '#c8f4ff', wood: '#7a4e28' };

X.kind('link_clock', { L: 1, draw: function (g, p, f, time, V) {
  var F = U.follow(V, p), el = f * p.dur, sz = p.big ? 33 : 36, q = out(el * 6), st = p.stop, hold = max(0, el - st), sm = X.ease(u01((hold - 0.4) / 0.3)), R = sz * (1 - 0.68 * sm), a = min(1, el * 10) * (1 - u01((el - p.dur + 0.2) * 5)) * (1 - 0.25 * sm), i, spin = V.calmN ? 0 : (el < st ? el * 17 : st * 17), X0 = F[0], Y0 = F[1] - 6 - 20 * sm; at(g, X0, Y0, 0, q, function () { g.globalAlpha = a * 0.3; ball(g, LK.blue2, 0, 0, R); g.globalAlpha = a; g.fillStyle = LK.ink; ring(g, 0, 0, R + 1.6, R + 1.6, 5.6 * (1 - 0.4 * sm)); g.fillStyle = LK.gold; ring(g, 0, 0, R, R, 3 * (1 - 0.4 * sm)); for (i = 0; i < 12; i++) at(g, 0, 0, i * PI / 6, 1, function () { box(g, i % 3 ? LK.blue : LK.pale, R * 0.72, -R * (i % 3 ? 0.02 : 0.04), R * 0.13, R * (i % 3 ? 0.04 : 0.08)); }); if (sm > 0) { var left = 1 - u01((el - st - 0.5) / (p.dur - st - 0.7)); g.globalAlpha = a * 0.6; g.fillStyle = LK.blue; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R * 0.8, -PI / 2, -PI / 2 + PI * 2 * left); g.closePath(); g.fill(); g.globalAlpha = a; } [[spin, 0.66, 0.05], [spin / 6 + 1, 0.44, 0.075]].forEach(function (Hd) { at(g, 0, 0, -PI / 2 + Hd[0], 1, function () { [[LK.ink, 1.9], [LK.pale, 1]].forEach(function (C) { g.fillStyle = C[0]; poly(g, [-R * 0.1, -R * Hd[2] * C[1], R * Hd[1], -R * Hd[2] * 0.4 * C[1], R * (Hd[1] + 0.08), 0, R * Hd[1], R * Hd[2] * 0.4 * C[1], -R * 0.1, R * Hd[2] * C[1]]); }); }); }); ball(g, LK.ink, 0, 0, R * 0.09); ball(g, LK.gold, 0, 0, R * 0.055); });
  if (hold > 0) { [-0.62, 0.62].forEach(function (r, j) { at(g, F[0], F[1] - 2, r, [1, 1], function () { var L = 30 * out(hold * 8); for (i = -4; i <= 4; i++) { if (Math.abs(i) * 7 > L) continue; g.globalAlpha = a * (0.75 - 0.25 * sm); g.fillStyle = LK.deep; ring(g, i * 7, 0, 4.6, i % 2 ? 1.9 : 3.2, 2); g.fillStyle = LK.gold; ring(g, i * 7, 0, 4, i % 2 ? 1.4 : 2.6, 1.2); } }); }); if (hold < 0.4) { g.globalAlpha = 1 - hold * 2.5; g.fillStyle = LK.pale; ring(g, F[0], F[1] - 6, sz + 60 * hold, sz + 60 * hold, 2.4); } } g.globalAlpha = 1;
} });
X.kind('link_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), q = u01(el / p.go), X1 = F[0], Y1 = F[1] - 5, D = Math.sqrt((X1 - x) * (X1 - x) + (Y1 - y + 5) * (Y1 - y + 5)) || 1, a = 1 - u01((el - p.dur + 0.2) * 5); frame(g, x, y - 5, Math.atan2(Y1 - y + 5, X1 - x), function () { var d = D * q; g.globalAlpha = a * 0.35 * (1 - u01((el - p.go) * 5)); g.fillStyle = LK.blue; lens(g, max(0, d - 110), d, p.w * 2.2); g.fill(); g.globalAlpha = a; g.fillStyle = LK.blue; lens(g, max(0, d - 84), d, p.w); g.fill(); g.fillStyle = LK.pale; lens(g, max(0, d - 64), d, p.w * 0.42); g.fill(); for (var i = 0; i < 3; i++) { g.globalAlpha = a * (0.9 - i * 0.25); g.fillStyle = LK.gold; at(g, d - 12 - i * 17, 0, 0, 1, function () { ring(g, 0, 0, 3 + i, 8 + i * 2.4, 1.3); }); } g.globalAlpha = a; col(g, LK.ink, [d - 9, -6.4, d + 9, 0, d - 9, 6.4, d - 4, 0]); col(g, LK.pale, [d - 7, -4.6, d + 6, 0, d - 7, 4.6, d - 3, 0]); col(g, LK.green, [d - 46, -5, d - 34, -4, d - 28, 0, d - 34, 4, d - 46, 5, d - 40, 0]); }); g.globalAlpha = 1; } });

X.kind('link_glass', { L: 1, draw: function (g, p, f, time, V) { var F = U.follow(V, p), el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.26) * 4)), t = min(el, p.stop), q = u01(t / p.stop), i, r = PI * X.ease(u01(el / 0.2)); at(g, F[0], F[1] - 40, r + PI, 0.98, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { box(g, LK.ink, -25, s * 39 - 4, 50, 8); box(g, LK.wood, -23.6, s * 39 - 2.8, 47.2, 5.6); box(g, LK.gold, -23.6, s * 39 - 2.8, 47.2, 1.4); }); [-21, 19].forEach(function (d) { box(g, LK.wood, d, -36, 2.6, 72); }); g.globalAlpha = a * 0.45; g.fillStyle = LK.glass; g.beginPath(); g.moveTo(-16, -35); g.lineTo(16, -35); g.bezierCurveTo(17, -14, 3, -8, 2.4, 0); g.bezierCurveTo(3, 8, 17, 14, 16, 35); g.lineTo(-16, 35); g.bezierCurveTo(-17, 14, -3, 8, -2.4, 0); g.bezierCurveTo(-3, -8, -17, -14, -16, -35); g.fill(); g.globalAlpha = a; g.fillStyle = LK.sand; var h = 24 * (1 - 0.6 * q); g.beginPath(); g.moveTo(-13 * (0.5 + h / 48), -h); g.quadraticCurveTo(0, -h + 5, 13 * (0.5 + h / 48), -h); g.quadraticCurveTo(10, -10, 1.6, -1); g.lineTo(-1.6, -1); g.quadraticCurveTo(-10, -10, -13 * (0.5 + h / 48), -h); g.fill(); g.beginPath(); g.moveTo(-14.6, 34); g.quadraticCurveTo(0, 33 - 40 * q, 14.6, 34); g.fill(); for (i = 0; i < 9; i++) { var v = (hs(i, 3) + t * 2.6) % 1; ball(g, LK.sand, (hs(i, 5) - 0.5) * 2.4, 1 + 30 * v, 1.2); } g.globalAlpha = a * 0.7; g.fillStyle = W; g.beginPath(); g.moveTo(-11, -30); g.quadraticCurveTo(-12, -16, -5, -9); g.quadraticCurveTo(-9, -17, -8, -30); g.fill(); if (el > p.stop) { var b = el - p.stop; g.fillStyle = LK.blue; g.globalAlpha = a * (0.45 + 0.4 * (1 - u01(b * 3))); ring(g, 0, 0, 30 + 5 * out(b * 4), 46 + 5 * out(b * 4), 2); g.globalAlpha = a; for (i = 0; i < 10; i++) { var z = i * 2.4; g.fillStyle = i % 2 ? LK.sand : LK.pale; star(g, cos(z) * (26 + 10 * hs(i, 7)), sin(z) * (34 + 10 * hs(i, 8)), 4.4); } } }); g.globalAlpha = 1; } });
both(function (big) {
  reg('link', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.1).castPose(LK.blue).pose('back', 0.2, 5).sfx('arrow').light(c.ux, c.uy, 38, LK.blue, 0.5, 0.4); },
    beat: function (c) { var q = tgt(c), S0 = big ? 0.5 : 0.14, D0 = big ? 4 : 3, cols = [LK.blue, LK.pale, LK.gold]; function o(w) { w.x = w.x == null ? q.x : w.x; w.y = w.y == null ? q.y : w.y; w.tid = q.id; w.lx = q.x; w.ly = q.y; w.big = big; return w; } chips(c, cols, 6); c.sfx('runeTick').shake(0.14); if (big) c.fx('link_glass', o({ stop: S0, dur: 1.35 })); c.at(S0 - 0.14, function () { c.sfx('arrow'); c.fx('link_arrow', o({ x: c.o[0], y: c.o[1], w: big ? 7 : 5, go: 0.13, dur: 0.6 })); if (!c.calm) c.lunge(cos(c.a0), sin(c.a0)); }); c.at(big ? S0 - 0.04 : 0, function () { c.fx('link_clock', o({ stop: big ? 0.16 : S0 + 0.12, dur: D0 - (big ? S0 : 0) })); }); [0, 0.1, 0.2, 0.3].forEach(function (t) { if (t < S0) c.at(t, function () { c.sfx('runeTick'); }); }); c.at(S0, function () { bang(c, big, 'freeze', q.x, q.y, LK.blue, cols, -PI / 2, 3); if (big) c.wash(LK.blue2, 0.09, 0.8); c.at(0.1, function () { c.sfx('press'); }); }); c.at(1.15, function () { c.sfx('runeTick'); }); }
  });
});
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리

function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function pals(c, n) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (Q.length < n && w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side === c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q; }      // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
function volt(g, P, w, core, rim, a) { [[3, rim, 0.25],[1.5, rim, 1],[0.7, core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (q) { return w * m[0] * (1 - q * 0.8); }); }); }
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리



var YR = { ink: '#160c22', cat: '#241438', rim: '#c89cff', pale: '#f4ecff', bolt: '#a860ff', gold: '#ffc860', red: '#c03858' };
function cat(g, z, C, R, w) {      // 뛰는 고양이의 그림자 (앞이 +x). z = 다리를 모으고 펴는 0 … 1
  sil(g, [['p', [[-24,-8],[-14,-15],[4,-14],[16,-18],[22,-10],[14,-3],[-4,-3],[-20,0]]],['d', 25,-18,8.4,7.4],['p', [[18,-21],[18,-32],[25,-25]]],['p', [[26,-25],[32,-32],[32.6,-20]]],['l', [[14,-8],[20 + z * 12,-2 + z * 2],[22 + z * 22,2 - z * 3]], 2.8],['l', [[10,-6],[14 + z * 9,2],[16 + z * 18,5]], 2.6],['l', [[-18,-6],[-22 - z * 10,1],[-20 - z * 24,4]], 3],['l', [[-14,-5],[-14 - z * 10,3],[-12 - z * 20,8]], 2.8],['l', [[-22,-9],[-34,-16 - z * 6],[-40,-28 + z * 8],[-50,-26 + z * 10]], 2.1]], C, R, w);
}
X.kind('yr_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번개 길 위를 건너뛰는 고양이. 지난 자리에 잔상이 남는다
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, u = out(min(1, f * 1.7)), a = min(1, (1 - f) * 4), s = tx < x ? -1 : 1, k = kn(V, f * p.dur, 22), i, d = Math.hypot(tx - x, ty - y); volt(g, zig(x, y - 6, x + (tx - x) * u, y - 6 + (ty - y) * u, max(3, Math.round(d / 13)), 8, p.sd, k), 2.4, YR.pale, YR.bolt, a); for (i = p.lean ? 0 : 2; i >= 0; i--) { var v = max(0, u - i * 0.2); put(g, x + (tx - x) * v, y + 6 + (ty - y) * v - sin(PI * v) * 20, s * p.sz, p.sz, (v - 0.5) * 0.5, function () { g.globalAlpha = a * (i ? 0.4 / i : 1); cat(g, sin(PI * v), i ? YR.bolt : YR.cat, YR.rim, 1.5); if (!i) { disc(g, YR.gold, 28,-19,1.6,2); } }); } g.globalAlpha = 1;
} });
X.kind('yr_drum', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 늘어선 천둥북. 하나씩 켜지다 한꺼번에 울린다
  var el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 5), n = p.n, i, k = kn(V, el, 16), al = sg(el, p.go, p.go + 0.05) * (1 - sg(el, p.go + 0.1, p.go + 0.4)), P = []; for (i = 0; i <= 24; i++) { var c = PI * 0.92 + i / 24 * PI * 1.16; P.push([x + cos(c) * p.r, y - 26 + sin(c) * p.r * 0.94]); } g.globalAlpha = a * 0.85; bf(g, YR.bolt, P, 2.6); bf(g, YR.pale, P, 1); for (i = 0; i < n; i++) { var b = PI * 0.97 + (i / (n - 1)) * PI * 1.06, on = max(al, el > p.go * i / n ? 1 - sg(el, p.go * i / n, p.go * i / n + 0.26) : 0), X1 = x + cos(b) * p.r, Y1 = y - 26 + sin(b) * p.r * 0.94, z = 1 + on * 0.24; put(g, X1, Y1, z, z, 0, function () { g.globalAlpha = a; dk(g, YR.ink, YR.red, 0,0,14,14,3); dk(g, YR.ink, on > 0.2 ? YR.pale : '#e0c8a0', 0,0,10.4,10.4,2); for (var j = 0; j < 3; j++) { g.save(); g.rotate(j * PI * 2 / 3 + 0.4 + (V.calmN ? 0 : el * 2)); g.fillStyle = on > 0.2 ? YR.bolt : YR.ink; g.beginPath(); g.arc(0,-4.4,3.4,0, PI * 2); g.fill(); pts(g, [[2.4,-7],[8,-3],[3,-2]]); g.fill(); g.restore(); } }); if (on > 0.3) for (var z2 = 0; z2 < 2; z2++) { var d = b + (z2 - 0.5) * 0.7; volt(g, zig(X1, Y1, X1 + cos(d) * 34, Y1 + sin(d) * 34,4,5, i + z2, k), 1.2, W, YR.bolt, a * on); } } g.globalAlpha = 1;
} });
X.kind('yr_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 고양이 그림자가 덮치고, 번개 발톱 세 줄이 남는다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go)), c = out(sg(el, p.go - 0.04, p.go + 0.1)), a = min(1, f * 9), t = sg(el, p.go + 0.08, p.go + 0.3), i, s = p.s, k = kn(V, el, 18); if (t < 1) put(g, x - s * (70 - u * 74), y - 24 - (1 - u) * 40 + u * 22, s * p.sz, p.sz, 0.42 * u, function () { g.globalAlpha = a * (1 - t); cat(g, 0.5 + u * 0.5, YR.cat, YR.rim, 1.1); poly(g, YR.gold, [[25,-20],[30,-19],[26,-17.4]]); }); if (c) { a = 1 - sg(f, 0.7,1); for (i = -1; i <= 1; i++) U.frame(g, x + i * 17 * s, y - 6, s > 0 ? 1.05 : PI - 1.05, function () { var L = p.r; g.globalAlpha = a; [[YR.ink, 9],[YR.bolt, 6.4],[YR.pale, 2.8]].forEach(function (m) { g.fillStyle = m[0]; U.lens(g, -L, -L + L * 2 * c, m[1] * (1 - sg(f, 0.5,1) * 0.6), 9); g.fill(); }); }); if (!p.lean) for (i = 0; i < 4; i++) volt(g, zig(x, y, x + cos(i * 1.6 + 0.5) * p.r * 0.95, y + sin(i * 1.6 + 0.5) * p.r * 0.6,5,8, i, k), 1.4, W, YR.bolt, a); } g.globalAlpha = 1;
} });
function yoru(sid, big) {
  var B = big ? [0.28,0.41,0.54,0.67,1.22] : [0.28,0.42,0.56,0.98], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.1] : [1,1,1,1.7], k: big ? 1.22 : 1.2, desc: big ? '번개를 두르고 적 넷 사이를 네 번 건너뛴 뒤, 천둥북이 한꺼번에 울린다. 모두 더해 260%. 준 피해의 30%를 회복하고, 마지막에 표식으로 10초 동안 피해를 25% 더 받게 한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' : '번개를 두르고 적 넷 사이를 번쩍이며 네 번 할퀸다. 모두 더해 200%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
  reg(sid, 'yoruichi', big, {
    cast: function (c) { con(c); var o = c.o; c.yp = [o[0], o[1]]; c.dim(big ? 1.6 : 1.3).castPose(YR.bolt).sfx('zap'); if (big) c.fx('yr_drum', { x: o[0], y: o[1], r: 58, n: 8, go: B[n], dur: B[n] + 0.55 }); c.at(B[n] - 0.24, function () { var M = mid(marks(c), c); c.sfx('leap').fx('yr_claw', { x: M[0], y: M[1], s: c.s0, sz: big ? 1.45 : 1.12, r: big ? 58 : 42, go: 0.24, lean: c.lite, dur: big ? 0.95 : 0.8 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { var q = Q[i % Q.length] || M; c.sfx('zap').shake(0.12).light(q[0], q[1], 30, YR.bolt, 0.7,0.2).fx('yr_leap', { x: c.yp[0], y: c.yp[1], x1: q[0], y1: q[1], sz: 0.86, lean: c.lite, dur: 0.34 }); c.yp = [q[0], q[1]]; Q.slice(0,5).forEach(function (w, j) { c.fx('uf_slit', { x: w[0], y: w[1], tid: w[2], lx: w[0], ly: w[1], jx: 0, jy: -4, a: 0.9 - i * 0.7 + j * 0.3, len: 28, w: 2.4, core: W, c: YR.bolt, dur: 0.18 }); }); c.burst(q[0], q[1],[YR.pale, YR.bolt], 4, { spd: 110, up: 20, life: 0.3, size: 1.8 }); return; }
      c.boom('thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(YR.pale, big ? 0.1 : 0.07).light(M[0], M[1], 44, YR.bolt, 0.85,0.5); if (big) c.wash(YR.bolt, 0.1,0.8); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 44 : 30, n: 9, c: YR.bolt, dur: 2.3 }); Q.slice(0,5).forEach(function (q) { bits(c, q[0], q[1],[YR.pale, YR.bolt, YR.ink], 4); });
    } });
}


var NB = { ink: '#2a1820', straw: '#e0b868', strawD: '#a87838', iron: '#8c98a8', ironL: '#dce4ee', wood: '#8a5030', rope: '#c83c44', cur: '#4c88ff', pale: '#d8e8ff', black: '#0c0810', red: '#ff2c44' };
function nail(g, l, w) { pk(g, NB.ink, NB.iron, [[0, -w],[l * 0.82, -w * 0.8],[l, 0],[l * 0.82, w * 0.8],[0, w]], 2); poly(g, NB.ironL, [[1, -w * 0.7],[l * 0.8, -w * 0.5],[l * 0.9,-0.2],[1,-0.2]]); pk(g, NB.ink, NB.ironL, [[-3, -w * 2.3],[1.4, -w * 2.3],[1.4, w * 2.3],[-3, w * 2.3]], 2); }      // 머리가 0, 끝이 +x
X.kind('nb_nail', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 푸른 기운을 두르고 날아가 꽂히는 못
  var q = U.follow(V, p), el = f * p.dur, u = min(1, el / 0.1), a = min(1, (1 - f) * 6), tx = q[0] + p.jx, ty = q[1] - 6 + p.jy, b = Math.atan2(ty - y + 20, tx - x), D = Math.hypot(tx - x, ty - y + 20) * (1 - u) + 17; U.frame(g, tx - cos(b) * D, ty - sin(b) * D, b, function () { if (u < 1) { g.globalAlpha = 0.7; g.fillStyle = NB.cur; U.lens(g, -60,20,5); g.fill(); } if (u >= 1 && !V.calmN) g.rotate(sin(el * 90) * 0.07 * max(0,1 - (el - 0.1) * 6)); g.globalAlpha = a; nail(g, 20,2.5); }); if (u >= 1) { g.globalAlpha = a * (0.35 + 0.25 * sin(el * 16)); disc(g, NB.cur, tx, ty, 6); } g.globalAlpha = 1;
} });
X.kind('nb_doll', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허공에 걸린 큰 짚 인형. 가슴의 못을 망치가 내려친다
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), up = X.ease(sg(el, 0.02, p.go - 0.1)), h = sg(el, p.go - 0.1, p.go), hit = sg(el, p.go, p.go + 0.26), j = V.calmN ? 0 : hit && hit < 1 ? sin(el * 110) * 2.6 * (1 - hit) : sin(el * 3) * 0.6, i, s = p.s; h *= h; put(g, x + j, y - 26, s * p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.3; disc(g, p.dark ? NB.red : NB.cur, 0,0,40 + hit * 24,42 + hit * 24); g.globalAlpha = a; function bundle(P, w, n) { bf(g, NB.ink, P, w + 1.6); bf(g, NB.straw, P, w); g.strokeStyle = NB.strawD; g.lineWidth = 1.1; g.beginPath(); for (var z = 0; z < n; z++) { var o = (z / (n - 1) - 0.5) * w * 1.5, A = P[0], B = P[P.length - 1], d = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = -(B[1] - A[1]) / d * o, ny = (B[0] - A[0]) / d * o; g.moveTo(A[0] + nx, A[1] + ny); g.lineTo(B[0] + nx * 1.5, B[1] + ny * 1.5); } g.stroke(); } bundle([[0,2],[-16,36]], 6,4); bundle([[0,2],[16,36]], 6,4); bundle([[-32,-9],[32,-9]], 6.4,4); bundle([[0,-22],[0,14]], 11,6); dk(g, NB.ink, NB.straw, 0,-31,13,13.4); g.strokeStyle = NB.strawD; g.lineWidth = 1.2; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(i * 4,-43); g.quadraticCurveTo(i * 6,-31, i * 4,-19); } g.stroke(); [[-12,-18,12,-18],[-12,10,12,10],[-26,-16,-26,-2],[26,-16,26,-2]].forEach(function (q) { g.strokeStyle = NB.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); g.strokeStyle = NB.rope; g.lineWidth = 3.4; g.stroke(); }); g.save(); g.translate(20 - h * 9,-13 + h * 4); g.rotate(PI - 0.36); nail(g, 21,3.2); g.restore(); g.save(); g.translate(62,14); g.rotate((1 - h) * (0.1 + up * 0.95) - h * 0.5); pk(g, NB.ink, NB.wood, [[-3,6],[-3,-46],[3.4,-46],[3.4,6]], 2.4); g.fillStyle = NB.rope; g.fillRect(-3,-4,6.4,9); pk(g, NB.ink, NB.iron, [[-28,-57],[-22,-60],[12,-59],[22,-53],[12,-45],[-22,-44],[-28,-47]], 2.8); poly(g, NB.ironL, [[-26,-56],[-22,-58],[11,-57],[16,-54],[-26,-53]]); g.restore(); if (h >= 1 && hit < 1) { g.globalAlpha = 1 - hit; star4(g, W, 26,-22,26 * (1 - hit) + 6); } }); if (p.dark && h >= 1) for (i = 0; i < 6; i++) { var b = i * 1.05 + 0.3; volt(g, zig(x + s * 20, y - 44, x + s * 20 + cos(b) * 70, y - 44 + sin(b) * 52,5,9, i, kn(V, el, 18)), 2.4, NB.black, NB.red, a * (1 - hit * 0.7)); } g.globalAlpha = 1;
} });
X.kind('nb_spike', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이의 안쪽에서 사방으로 솟는 쇠가시
  var q = U.follow(V, p), o = out(f * 6), a = 1 - sg(f, 0.72,1), n = p.n, i, A = []; x = q[0]; y = q[1] - 3; for (i = 0; i < n; i++) A.push(i / n * PI * 2 + 0.24); A.sort(function (u, v) { return sin(u) - sin(v); }); g.globalAlpha = a * 0.4; disc(g, p.dark ? NB.red : NB.cur, x, y, p.r * 0.7 * o, p.r * 0.6 * o); A.forEach(function (b, i) { var l = p.r * (0.7 + hs(i, 3) * 0.55) * o, w = p.r * 0.1 + 1; U.frame(g, x, y, Math.atan2(sin(b) * 0.82, cos(b)), function () { g.globalAlpha = a; pk(g, NB.ink, p.dark ? NB.black : NB.iron, [[2, -w],[l * 0.7, -w * 0.7],[l, 0],[l * 0.7, w * 0.7],[2, w]], 2); poly(g, p.dark ? NB.red : NB.ironL, [[3, -w * 0.7],[l * 0.68, -w * 0.45],[l * 0.92,0],[3, -w * 0.1]]); }); }); g.globalAlpha = a; disc(g, p.dark ? NB.red : NB.cur, x, y, p.r * 0.17); disc(g, W, x, y, p.r * 0.08); g.globalAlpha = 1;
} });
function noba(sid, big) {
  var B = big ? [0.3,0.42,0.54,1.3] : [0.3,0.44,0.58,1.12], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,4] : [1,1,1,3], k: big ? 1.13 : 1.15, desc: big ? '못 셋을 박고, 짚 인형의 못을 검은 번개가 튀도록 내리친다. 6칸 안의 적 하나에게 모두 더해 400%. 마지막에 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' : '못 셋을 박고, 짚 인형의 못을 내리쳐 울린다. 6칸 안의 적 하나에게 모두 더해 320%. 마지막에 게이지를 70 깎고 8초 동안 느리게 한다. 멀리 있어도 아프다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' });
  reg(sid, 'nobara', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.8 : 1.5).castPose(NB.cur).sfx('curse'); c.at(B[2] + 0.02, function () { c.sfx('runeTick').fx('nb_doll', { x: o[0], y: o[1] - 0.6, s: c.s0, sz: big ? 1.06 : 0.92, dark: big, go: B[n] - B[2] - 0.02, dur: B[n] - B[2] + 0.6 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1]; if (!last) { c.sfx('arrow').shake(0.12).fx('nb_nail', { x: c.o[0], y: c.o[1], tid: q[2], lx: x, ly: y, jx: (i - 1) * 8, jy: i === 1 ? -6 : 3, dur: B[n] - B[i] + 0.04 }); c.burst(x, y - 0.3, [NB.cur, NB.ironL], 4, { spd: 90, up: 20, life: 0.3, size: 1.8 }); return; }
      c.boom('slam').sfx('guard').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.07).flash(big ? NB.red : NB.pale, big ? 0.09 : 0.06).light(x, y, 44, big ? NB.red : NB.cur, 0.8,0.5); if (big) c.wash(NB.black, 0.1,0.8); c.fx('nb_spike', { x: x, y: y, tid: q[2], lx: x, ly: y, r: big ? 52 : 40, n: c.lite ? 8 : big ? 14 : 11, dark: big, dur: big ? 0.95 : 0.75 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 42 : 28, n: 9, c: big ? NB.red : NB.cur, dur: 2.3 }); bits(c, x, y, big ? [NB.red, NB.black, NB.straw] : [NB.cur, NB.ironL, NB.straw], big ? 20 : 13);
    } });
}


var AK = { ink: '#2c1a1c', fur: '#f08a3c', lit: '#ffc07c', dark: '#b04c20', white: '#fff4e4', gum: '#8c2434', tooth: '#fffaf0', skin: '#f0cca8', suit: '#20242e', eye: '#78d8ff', eyeD: '#1c5c90', steel: '#d8e4ee', gold: '#ffd860' };
X.kind('ak_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 검지와 새끼를 세운 여우 손. 뒤에 여우 귀 그림자가 어린다
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), q = X.ease(sg(el, 0.02,0.18)), sn = sg(el, p.go - 0.1, p.go); put(g, x, y - 26, p.s * p.sz, p.sz, 0.1 - sn * 0.24, function () { g.globalAlpha = a * 0.32; g.fillStyle = AK.fur; g.beginPath(); g.moveTo(-34,-4); g.lineTo(-40,-58 * q); g.lineTo(-12,-34 * q); g.lineTo(14,-34 * q); g.lineTo(42,-58 * q); g.lineTo(36,-4); g.quadraticCurveTo(0,40,-34,-4); g.fill(); g.globalAlpha = a; pk(g, AK.ink, AK.suit, [[-15,22],[13,22],[18,50],[-19,50]], 3); pk(g, AK.ink, W, [[-14,17],[12,17],[13,24],[-15,24]], 2); lim(g, AK.ink, AK.skin, [[-9,-2],[-12,-18 * q - 4],[-13,-32 * q]], 3.8); lim(g, AK.ink, AK.skin, [[8,0],[13,-14 * q],[16,-26 * q]], 3.4); pk(g, AK.ink, AK.skin, [[-14,18],[-15,-3],[-8,-8],[9,-6],[13,3],[11,18]], 2.8); lim(g, AK.ink, AK.skin, [[-3,-4],[8,-10 + sn * 5],[21,-4 + sn * 4]], 3.8); lim(g, AK.ink, AK.skin, [[3,-2],[12,-4 + sn * 4],[22,0 + sn * 2]], 3.6); lim(g, AK.ink, AK.skin, [[-9,8],[6,9 - sn * 3],[21,4 - sn * 2]], 3.8); }); g.globalAlpha = 1;
} });
X.kind('ak_fox', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 앞에서 본 큰 여우의 머리가 입을 벌리고 떨어져, 통째로 덥석 문다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go - 0.05), sh = X.ease(sg(el, p.go - 0.07, p.go)), a = min(1, f * 8) * (1 - sg(f, 0.72,1)), k = kn(V, el, 14), i, s, op = (1 - sh) * 26, j = !V.calmN && sh >= 1 && f < 0.7 ? sin(el * 60) * 1.8 : 0; u *= u; put(g, q[0] + j, q[1] + 4 - (1 - u) * 128, p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.55; g.fillStyle = AK.dark; for (i = 0; i < 9; i++) { var b = -PI * (0.08 + 0.84 * i / 8), l = 74 + hs(i + k, 3) * 26; pts(g, [[cos(b - 0.12) * 40,-36 + sin(b - 0.12) * 30],[cos(b) * l, -36 + sin(b) * l * 0.9],[cos(b + 0.12) * 40,-36 + sin(b + 0.12) * 30]]); g.fill(); } g.globalAlpha = a; pk(g, AK.ink, AK.gum, [[-30,-20],[30,-20],[25,10 + op * 0.4],[-25,10 + op * 0.4]], 2); pk(g, AK.ink, AK.fur, [[-37,-20],[-30,-4],[-24,6 + op],[0,16 + op],[24,6 + op],[30,-4],[37,-20],[29,13 + op],[0,28 + op],[-29,13 + op]], 3); poly(g, AK.white, [[-22,9 + op],[0,17 + op],[22,9 + op],[16,19 + op],[0,25 + op],[-16,19 + op]]); for (i = 0; i < 5; i++) { var X1 = -18 + i * 9; pk(g, AK.ink, AK.tooth, [[X1 - 4,9 + op + (2 - Math.abs(i - 2)) * 3],[X1,-5 + op],[X1 + 4,9 + op + (2 - Math.abs(i - 2)) * 3]], 1.4); } for (s = -1; s <= 1; s += 2) { pk(g, AK.ink, AK.fur, [[s * 13,-62],[s * 45,-104],[s * 47,-48]], 3); poly(g, AK.dark, [[s * 23,-64],[s * 42,-92],[s * 42,-56]]); } pk(g, AK.ink, AK.fur, [[-44,-46],[-34,-66],[-13,-72],[13,-72],[34,-66],[44,-46],[38,-22],[16,-8],[-16,-8],[-38,-22]], 3.2); poly(g, AK.lit, [[-13,-69],[13,-69],[7,-44],[-7,-44]]); for (s = -1; s <= 1; s += 2) { poly(g, AK.white, [[s * 42,-42],[s * 36,-22],[s * 16,-10],[s * 12,-26],[s * 26,-32]]); pk(g, AK.ink, AK.gold, [[s * 11,-44],[s * 32,-52],[s * 27,-39]], 2); g.fillStyle = AK.ink; g.beginPath(); g.ellipse(s * 22,-45.6,1.8,5,0,0, PI * 2); g.fill(); } poly(g, AK.white, [[-13,-28],[13,-28],[16,-9],[-16,-9]]); pk(g, AK.ink, AK.ink, [[-7,-26],[7,-26],[0,-18]], 1.6); for (i = 0; i < 6; i++) { X1 = -22 + i * 8.8; var l2 = i === 1 || i === 4 ? 22 : 13; pk(g, AK.ink, AK.tooth, [[X1 - 4.4,-9],[X1,-9 + l2],[X1 + 4.4,-9]], 1.5); } }); g.globalAlpha = 1;
} });
X.kind('ak_eye', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허공에 뜨는 큰 눈. 눈동자가 시계처럼 돌며, 적이 갈 자리를 점선으로 비춘다
  var q = U.follow(V, p), el = f * p.dur, o = X.ease(sg(f, 0.02,0.2)) * (1 - X.ease(sg(f, 0.86,1))), a = min(1, f * 9) * min(1, (1 - f) * 8), r = p.r, i, k = V.calmN ? 0.6 : el * 4; g.globalAlpha = a * 0.24; poly(g, AK.eye, [[x - 10, y + 4],[x + 10, y + 4],[q[0] + 24, q[1] + 10],[q[0] - 24, q[1] + 10]]); for (i = 0; i < 4; i++) { var X1 = q[0] + p.s * (i * 13 - 20), Y1 = q[1] + sin(i * 2.2) * 9; g.globalAlpha = a * (0.25 + i * 0.16); g.strokeStyle = AK.eye; g.lineWidth = 1.6; g.setLineDash([3,3]); ell(g, X1, Y1 - 6,8,12); g.stroke(); g.setLineDash([]); } put(g, x, y, 1,1,0, function () { function lid(m) { g.beginPath(); g.moveTo(-r * 1.7 * m, 0); g.quadraticCurveTo(0, -r * 1.9 * o * m, r * 1.7 * m, 0); g.quadraticCurveTo(0, r * 1.9 * o * m, -r * 1.7 * m, 0); g.closePath(); } g.globalAlpha = a; lid(1.14); g.fillStyle = AK.ink; g.fill(); lid(1); g.fillStyle = '#eef8ff'; g.fill(); g.save(); lid(1); g.clip(); disc(g, AK.eyeD, 0,0, r * 0.86); disc(g, AK.eye, 0,0, r * 0.76); g.strokeStyle = AK.eyeD; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 12; i++) { var b = i * PI / 6; g.moveTo(cos(b) * r * 0.62, sin(b) * r * 0.62); g.lineTo(cos(b) * r * 0.74, sin(b) * r * 0.74); } g.stroke(); disc(g, AK.ink, 0,0, r * 0.32); bf(g, AK.ink, [[0,0],[cos(k) * r * 0.62, sin(k) * r * 0.62]], 1.8); bf(g, AK.ink, [[0,0],[cos(k * 0.24 - 1) * r * 0.46, sin(k * 0.24 - 1) * r * 0.46]], 2.4); disc(g, W, r * 0.3, -r * 0.36, r * 0.13); g.restore(); }); g.globalAlpha = 1;
} });
X.kind('ak_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 못처럼 생긴 긴 칼이 비스듬히 지나간다
  var q = U.follow(V, p), u = out(f * 3), a = min(1, (1 - f) * 3), L = 58; U.frame(g, q[0], q[1] - 6, p.b, function () { g.globalAlpha = a; g.fillStyle = AK.eyeD; U.lens(g, -L, -L + u * L * 2,7 * (1 - f * 0.5)); g.fill(); g.fillStyle = W; U.lens(g, -L, -L + u * L * 2,3 * (1 - f * 0.5)); g.fill(); if (u < 1 || f < 0.5) { g.translate(-L + u * L * 2 - 20,0); pk(g, AK.ink, AK.steel, [[-34,-2.6],[22,-2.2],[32,0],[22,2.2],[-34,2.6]], 2); pk(g, AK.ink, AK.steel, [[-38,-7],[-33,-7],[-33,7],[-38,7]], 2); } }); g.globalAlpha = 1;
} });
function akih(sid, big) {
  var B = big ? [0.62,0.76,0.9,1.44] : [0.88], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,4] : [1], k: big ? 1.16 : 1, desc: big ? '앞일을 보는 눈으로 적이 갈 자리를 읽어 세 번 베고, 큰 여우를 부른다. 5칸 안의 적 하나에게 모두 더해 400%. 마지막에 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '손으로 여우 꼴을 만들어 부른다. 하늘에서 내려온 큰 여우가 5칸 안의 적 하나를 물어 320%. 게이지를 50 깎고 8초 동안 느리게 한다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'aki', big, {
    cast: function (c) { con(c); var o = c.o, q = marks(c)[0] || [c.cx, c.cy, null], T = B[n]; c.dim(big ? 1.9 : 1.4).castPose(big ? AK.eye : AK.fur).sfx(big ? 'ready' : 'runeTick'); if (big) c.fx('ak_eye', { x: o[0] + c.s0 * 0.8, y: o[1] - 3.6, tid: q[2], lx: q[0], ly: q[1], s: c.s0, r: 19, dur: 1.02 }); c.at(big ? 0.86 : 0.04, function () { c.fx('ak_hand', { x: o[0], y: o[1], s: c.s0, sz: big ? 0.98 : 1, go: big ? 0.3 : 0.44, dur: big ? 0.72 : 0.96 }); }); c.at(T - 0.4, function () { q = marks(c)[0] || q; c.sfx('fallWhistle').fx('ak_fox', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], sz: big ? 1.12 : 0.92, go: 0.4, dur: big ? 1.05 : 0.95 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1]; if (!last) { c.sfx('slash').shake(0.16).stop(0.03).fx('ak_cut', { x: x, y: y, tid: q[2], lx: x, ly: y, b: [0.7,2.5,0][i], dur: 0.32 }); c.burst(x, y - 0.3, [AK.steel, AK.eye], 5, { spd: 110, up: 20, life: 0.32, size: 1.9 }); return; }
      c.boom('slam').sfx('kick').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.08).flash(AK.lit, big ? 0.09 : 0.06).light(x, y, 44, AK.fur, 0.75,0.5); if (big) c.wash(AK.dark, 0.1,0.8); c.fx('crack', { x: x, y: y + 0.4, r: big ? 44 : 34, n: 10, c: AK.dark, dur: 2.4 }); bits(c, x, y, [AK.fur, AK.white, AK.gum], big ? 20 : 14, { spd: 140, up: 80, grav: 180, life: 0.6, size: 2.5 });
    } });
}


var IN = { ink: '#1c1c2c', horn: '#f0f0f4', shade: '#a8b0c4', red: '#d83a4c', wave: '#b888ff', pale: '#f0e4ff', deep: '#5c38a8', cream: '#fff0d8' };
X.kind('in_horn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손잡이를 쥔 확성기. 소리가 나갈 때마다 나팔이 떨린다
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), q = 0, in0; p.ts.forEach(function (t) { if (el > t - 0.02) q = max(q, 1 - (el - t) / 0.2); }); in0 = X.ease(sg(el, p.ts[p.ts.length - 1] - 0.34, p.ts[p.ts.length - 1] - 0.06)) * (el < p.ts[p.ts.length - 1] ? 1 : 0); put(g, x, y - 22, p.s * p.sz * (1 - in0 * 0.12), p.sz * (1 + in0 * 0.1), -0.12 + p.b + (V.calmN ? 0 : sin(el * 90) * 0.05 * max(0, q)), function () { g.globalAlpha = a; pk(g, IN.ink, IN.shade, [[-8,6],[0,6],[-4,26],[-13,25]], 2.6); pk(g, IN.ink, IN.red, [[-26,-8],[-12,-9],[-12,9],[-26,8]], 2.6); pk(g, IN.ink, IN.horn, [[-13,-8],[6,-10],[30,-26 - q * 4],[30,26 + q * 4],[6,10],[-13,8]], 3); poly(g, IN.shade, [[-13,2],[6,3],[29,10],[29,24 + q * 4],[6,9],[-13,7]]); pk(g, IN.ink, IN.red, [[29,-28 - q * 4],[35,-28 - q * 4],[35,28 + q * 4],[29,28 + q * 4]], 2.6); g.globalAlpha = a; dk(g, IN.ink, IN.deep, 35,0,5,27 + q * 4,2.2); disc(g, IN.ink, 36,0,2.6,11); }); g.globalAlpha = 1;
} });
X.kind('in_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뾰족한 이빨이 돋은 소리 물결이 부채꼴로 나아간다
  var i, j, u, r, a, P, sp = 0.62; U.frame(g, x, y - 22, p.a, function () { for (i = 0; i < p.n; i++) { u = f * 1.5 - i * 0.12; if (u <= 0 || u >= 1) continue; r = 22 + u * p.r; a = min(1, (1 - u) * 2.4); [[IN.ink, 5.4],[i % 2 ? IN.wave : IN.pale, 3.4]].forEach(function (m) { P = []; for (j = 0; j <= 16; j++) { var b = -sp + j / 16 * sp * 2, d = r * (j % 2 ? 1.07 : 0.97); P.push([cos(b) * d, sin(b) * d]); } g.globalAlpha = a; bf(g, m[0], P, function (v) { return m[1] * (0.4 + 0.6 * sin(PI * v)) * (1 - u * 0.3); }); }); } }); g.globalAlpha = 1;
} });
X.kind('in_hold', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리가 굳어 생긴 고리와 쐐기 넷이 적을 붙들고 떤다
  var q = U.follow(V, p), el = f * p.dur, o = out(f * 7), a = min(1, (1 - f) * 7), i, j = V.calmN ? 0 : sin(el * 80) * 0.8, k = V.calmN ? 0.4 : el * 2; x = q[0] + j; y = q[1] - 5; g.globalAlpha = a * 0.22; disc(g, IN.wave, x, y, 16,18); g.globalAlpha = a; [[IN.ink, 5],[IN.wave, 3],[IN.pale, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; ell(g, x, y - 7,15 * (2 - o), 5.4 * (2 - o)); g.stroke(); ell(g, x, y + 7,15 * (2 - o), 5.4 * (2 - o)); g.stroke(); }); for (i = 0; i < 4; i++) { var b = i * PI / 2 + PI / 4 + k * 0.1, d = 17 + (1 - o) * 30; U.frame(g, x + cos(b) * d, y + sin(b) * d, b + PI, function () { g.globalAlpha = a; pk(g, IN.ink, IN.pale, [[6,0],[-3,-3.6],[-1,0],[-3,3.6]], 1.6); }); } g.globalAlpha = 1;
} });
X.kind('in_pop', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리가 안에서 부풀어 올라 탱탱해지다가 터진다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), t = sg(el, p.go, p.dur), i, b, r, k = V.calmN ? 0 : sin(el * 70) * u * 1.4; x = q[0]; y = q[1] - 6; if (!t) { r = 8 + p.r * 0.62 * u * u + k; g.globalAlpha = 0.6; disc(g, IN.deep, x, y, r + 3, r + 2); g.globalAlpha = 0.5; disc(g, IN.wave, x, y, r, r * 0.96); g.globalAlpha = 0.9; g.strokeStyle = IN.pale; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 4; i++) { b = i * PI / 2 + 0.6; g.moveTo(x + cos(b) * r * 0.3, y + sin(b) * r * 0.3); g.lineTo(x + cos(b + 0.24) * r * 0.62, y + sin(b + 0.24) * r * 0.62); g.lineTo(x + cos(b) * r * 0.94, y + sin(b) * r * 0.94); } g.stroke(); disc(g, W, x - r * 0.4, y - r * 0.44, r * 0.18, r * 0.12); g.globalAlpha = 1; return; } var o = out(t * 2.6), a = 1 - t; [[IN.ink, 1.12,1],[IN.wave, 1,1],[IN.pale, 0.66,1],[W, 0.34,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 20; i++) { b = i * PI / 10 + 0.1; r = p.r * o * m[1] * (i % 2 ? 0.52 : 0.95 + hs(i, p.sd) * 0.4); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + sin(b) * r * 0.86); } g.closePath(); g.fill(); }); for (i = 0; i < 7; i++) { b = i * 0.9 + 0.2; g.globalAlpha = a; g.strokeStyle = IN.wave; g.lineWidth = 3 * a; g.beginPath(); g.arc(x + cos(b) * p.r * (0.6 + o * 0.7), y + sin(b) * p.r * (0.5 + o * 0.6), 5, b - 1, b + 1.4); g.stroke(); } g.globalAlpha = 1;
} });
function inuk(sid, big) {
  var B = big ? [0.4,0.58,1.18] : [0.4,0.6,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,3] : [1,1,2], k: big ? 1.24 : 1.3, desc: big ? '확성기로 두 번 붙들고, 한마디로 터뜨린다. 적 넷에게 모두 더해 220%. 마지막에 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' : '확성기에 대고 한마디 한다. 굳은 소리가 적 넷을 붙들고 세 번 울려 모두 더해 170%. 마지막에 6초 동안 느리게 하고 한 칸 밀어낸다. 말한 대로 된다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  reg(sid, 'inumaki', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, M = mid(marks(c), c), b = Math.atan2(M[1] - o[1] + 1.4, Math.abs(M[0] - o[0]) + 0.1); c.ib = max(-0.4, min(0.4, b)); c.dim(big ? 1.7 : 1.4).castPose(IN.wave).sfx('charge').fx('in_horn', { x: o[0] - s * 0.3, y: o[1] - 0.4, s: s, b: c.ib, ts: B, sz: big ? 0.94 : 0.84, dur: B[n] + 0.5 }); if (big) c.at(B[1] + 0.14, function () { marks(c).slice(0,5).forEach(function (q) { c.fx('in_pop', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], r: 35, go: B[n] - B[1] - 0.14, dur: B[n] - B[1] - 0.14 + 0.62 }); }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c), o = c.o, s = c.s0, a = s > 0 ? c.ib : PI - c.ib; c.sfx('shout').shake(last ? 0.2 : 0.12).fx('in_wave', { x: o[0] + s * 2.4, y: o[1], a: a, n: last ? 6 : 4, r: last ? (big ? 120 : 96) : 76, dur: last ? 0.7 : 0.5 }); Q.slice(0,5).forEach(function (q) { if (!i) c.fx('in_hold', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: big ? B[1] + 0.2 - B[0] : B[n] - B[0] + 0.3 }); c.burst(q[0], q[1] - 0.3, [IN.wave, IN.pale], last ? 5 : 3, { spd: last ? 130 : 70, up: 30, life: 0.4, size: 2 }); }); if (!last) return;
      c.boom(big ? 'boom' : 'shout').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).flash(IN.pale, big ? 0.1 : 0.06).light(M[0], M[1], 44, IN.wave, 0.8,0.5); if (big) { c.wash(IN.deep, 0.1,0.8); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: 42, n: 10, c: IN.wave, dur: 2.3 }); } else Q.slice(0,5).forEach(function (q) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: a + PI / 2, len: 40, w: 3.4, core: W, c: IN.wave, dur: 0.3 }); });
    } });
}


var YO = { ink: '#1c0c14', dress: '#1a1018', rim: '#ff6c84', gold: '#f4c44c', goldL: '#fff0b0', red: '#d0203c', deep: '#7c0c24', pink: '#ff7c90', leaf: '#2c5c3c', leafL: '#5c9c60' };
X.kind('yo_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 치맛자락을 펼치고 도는 그림자. 양손의 바늘이 금빛 고리를 그린다
  var el = f * p.dur, P = p.P, N = P.length - 1, b = at(P, min(1, f / 0.94) * N), a = min(1, f * 9) * min(1, (1 - f) * 8), t = V.calmN ? 0.6 : el * 15, c = cos(t), i, r = 28; put(g, b[0], b[1] + 8, p.sz, p.sz, 0, function () { g.globalAlpha = a; [[YO.ink, 5],[YO.gold, 3],[YO.goldL, 1.2]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.ellipse(0,-32, r + 14,11,0, t, t + 2.3); g.stroke(); g.beginPath(); g.ellipse(0,-32, r + 14,11,0, t + PI, t + PI + 2.3); g.stroke(); }); var w = 22 + 5 * Math.abs(c); sil(g, [['p', [[-5,-26],[5,-26],[w * 0.8,-8],[w + 3,-3 + c * 3],[w * 0.5,-1],[w * 0.2,2],[-w * 0.2,0],[-w * 0.6,2],[-w - 2,-3 - c * 3],[-w * 0.7,-9]]],['p', [[-6,-25],[6,-25],[7,-41],[-7,-41]]],['d', 0,-48,6,7],['d', c * 4,-54,4.6,4],['l', [[-5,-38],[-14,-36],[c * -26,-33]], 2.3],['l', [[5,-38],[14,-36],[c * 26,-33]], 2.3],['l', [[-3,0],[-4 - c * 3,8]], 2],['l', [[3,0],[5 + c * 4,6]], 2]], YO.dress, YO.rim, 1.5); poly(g, YO.red, [[-3 + c * 4,-56],[3 + c * 4,-58],[5 + c * 4,-53],[c * 4,-51]]); [-1,1].forEach(function (s) { put(g, s * c * 27,-33,1,1, sin(t) * 0.2, function () { g.globalAlpha = a; needle(g, s * (c < 0 ? -1 : 1), 30); }); }); }); g.globalAlpha = 1;
} });
function needle(g, s, l) { pk(g, YO.ink, YO.gold, [[0,-1.8],[s * l * 0.8,-1.2],[s * l, 0],[s * l * 0.8,1.2],[0,1.8]], 1.8); poly(g, YO.goldL, [[0,-1],[s * l * 0.86,-0.4],[0,0.2]]); g.strokeStyle = YO.ink; g.lineWidth = 3.4; ell(g, -s * 4,0,4,3.4); g.stroke(); g.strokeStyle = YO.gold; g.lineWidth = 1.8; g.stroke(); }
X.kind('yo_stab', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 비스듬히 꽂히는 바늘 두 자루와 흩날리는 꽃잎
  var q = U.follow(V, p), u = min(1, f * p.dur / 0.08), a = min(1, (1 - f) * 5), i; [-1,1].forEach(function (s) { var b = PI / 2 + s * 0.42, D = (1 - u) * 70; U.frame(g, q[0] - cos(b) * (D + 32), q[1] - 2 - sin(b) * (D + 32), b, function () { g.globalAlpha = 0.6 * (1 - sg(f, 0.2,0.5)); g.fillStyle = YO.goldL; U.lens(g, -70,32,3); g.fill(); g.globalAlpha = a; needle(g, 1,34); }); }); for (i = 0; i < 5; i++) { var b = i * 1.3 + p.sd, d = 8 + f * 26; g.globalAlpha = a; put(g, q[0] + cos(b) * d, q[1] - 6 + sin(b) * d * 0.6 + f * 10,1,1, b + f * 5, function () { g.globalAlpha = a; g.fillStyle = i % 2 ? YO.red : YO.pink; U.lens(g, -5,5,5); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('yo_rose', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가시 줄기가 땅을 감고, 겹겹의 붉은 장미가 소용돌이로 벌어진다
  var el = f * p.dur, a = 1 - sg(f, 0.76,1), i, j, L = p.layers, tw = V.calmN ? 0 : el * 0.5, v = out(f * 4), P; for (i = 0; i < p.vines; i++) { P = []; var b0 = i / p.vines * PI * 2 + 0.5; for (j = 0; j <= 10; j++) { var u = j / 10 * v, b = b0 + u * 1.7, d = p.r * (0.3 + u * 1.15); P.push([x + cos(b) * d, y + 7 + sin(b) * d * 0.55 - sin(PI * u) * 9]); } g.globalAlpha = a; bf(g, YO.ink, P, function (q) { return 4.6 * (1 - q * 0.7); }); bf(g, YO.leaf, P, function (q) { return 3 * (1 - q * 0.7); }); g.fillStyle = YO.goldL; g.beginPath(); for (j = 1; j < 10; j += 2) { var c = Math.atan2(P[j + 1][1] - P[j][1], P[j + 1][0] - P[j][0]) - 1.6; g.moveTo(P[j][0] - 3, P[j][1]); g.lineTo(P[j][0] + cos(c) * 10, P[j][1] + sin(c) * 10); g.lineTo(P[j][0] + 3, P[j][1]); } g.fill(); } for (i = 0; i < L; i++) { var o = out((f - i * 0.03) * 3.6); if (o <= 0) continue; var r = p.r * (1 - i / L * 0.86) * o, n = i < 2 ? 6 : i < 4 ? 5 : 3; for (j = 0; j < n; j++) { var c2 = j / n * PI * 2 + i * 0.62 + tw * (1 + i * 0.3); put(g, x + cos(c2) * r * 0.42, y - 5 + sin(c2) * r * 0.3 - i * 2.4,1,0.74, c2, function () { g.globalAlpha = a; g.beginPath(); g.moveTo(-r * 0.36,0); g.bezierCurveTo(-r * 0.2, -r * 0.62, r * 0.5, -r * 0.62, r * 0.6,0); g.bezierCurveTo(r * 0.5, r * 0.62, -r * 0.2, r * 0.62, -r * 0.36,0); g.closePath(); g.lineWidth = 2; g.strokeStyle = YO.deep; g.stroke(); g.fillStyle = [YO.deep, '#a41832', YO.red, '#e43c54', YO.pink, '#ffb0b8'][min(5, i + (p.layers < 5 ? 1 : 0))]; g.fill(); }); } } g.globalAlpha = 1;
} });
function yorf(sid, big) {
  var B = big ? [0.32,0.47,0.62,0.77,1.28] : [0.32,0.5,0.68,1.06], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.2] : [1,1,1,1.7], k: big ? 1.18 : 1.17, desc: big ? '돌며 춤추듯 적 셋을 네 번 찌르고, 가시 돋친 붉은 장미를 피운다. 모두 더해 기공 260%. 마지막에 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' : '긴 바늘 두 자루로 적 셋을 네 번 찔러 모두 더해 기공 200%. 마지막에 방어를 8초 동안 20% 낮춘다. 찌르고 나서 꼭 사과한다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
  reg(sid, 'yor', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, Q = marks(c).sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }), R = [[o[0], o[1]]], M = mid(Q, c); Q.slice(0,4).forEach(function (q, i) { R.push([q[0] + (i % 2 ? 0.8 : -0.8) * s, q[1] - 0.5]); }); if (Q.length < 3) R.push([M[0] + s * 1.4, M[1] + 0.4],[M[0] - s, M[1] - 0.8]); R.push([M[0], M[1]]); c.dim(big ? 1.7 : 1.4).castPose(YO.rim).sfx('whirl').fx('yo_spin', { x: o[0], y: o[1], P: trail(R.map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 6), sz: big ? 1.05 : 0.95, dur: B[n] + 0.02 }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('arrow').shake(0.12); Q.slice(0,4).forEach(function (q, j) { if (j === i % Q.length || Q.length < 2) c.fx('yo_stab', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: 0.46 }); else c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: i * 1.3 + j, len: 30, w: 1.8, core: W, c: YO.gold, dur: 0.18 }); c.burst(q[0], q[1] - 0.2, [YO.red, YO.goldL], 2, { spd: 80, up: 30, life: 0.35, size: 1.9 }); }); return; }
      c.boom('slash').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.06).flash(YO.pink, big ? 0.09 : 0.06).light(M[0], M[1], 44, YO.red, 0.75,0.5); if (big) c.wash(YO.red, 0.1,0.8); c.fx('yo_rose', { x: M[0], y: M[1], r: big ? 47 : 33, layers: big ? 6 : 4, vines: c.lite ? 3 : big ? 6 : 4, dur: big ? 1 : 0.85 }); Q.slice(0,4).forEach(function (q) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -6, a: PI / 2 + 0.3, len: big ? 60 : 46, w: 2.6, core: YO.goldL, c: YO.gold, dur: 0.3 }); }); bits(c, M[0], M[1],[YO.red, YO.pink, YO.goldL], big ? 20 : 12, { spd: 100, up: 80, grav: 60, life: 0.95, size: 2.5 });
    } });
}


var PN = { ink: '#16181e', fur: '#343844', lit: '#6c7488', pad: '#8c93a4', white: '#f4f2ea', skin: '#f4e4c0', skinD: '#d4b480', red: '#c83a34', redD: '#8c2028', gold: '#ffc850', hot: '#fff2c0', cores: ['#7ab8ff', '#ff8a4c', '#a8e070'] };
X.kind('pn_core', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 빛나는 핵 셋이 돌다가, 가운데 하나가 커지며 켜진다
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 7), q = X.ease(sg(el, 0.16,0.32)), i; for (i = 2; i >= 0; i--) { var b = i * PI * 2 / 3 + (V.calmN ? 0 : el * 9 * (1 - q * 0.7)) + 0.5, d = 27 * (1 - (i === 1 ? q : 0)), X1 = x + cos(b) * d, Y1 = y - 30 + sin(b) * d * 0.5, r = i === 1 ? 8 + q * 11 : 8 - q * 3; g.globalAlpha = a * 0.3; disc(g, PN.cores[i], X1, Y1, r * 1.8); g.globalAlpha = a * (i === 1 ? 1 : 1 - q * 0.5); dk(g, PN.ink, PN.cores[i], X1, Y1, r, r, 2.6); g.strokeStyle = W; g.lineWidth = 1.6; ell(g, X1, Y1, r * 0.62, r * 0.62 * Math.abs(cos(el * 6 + i))); g.stroke(); disc(g, W, X1 - r * 0.32, Y1 - r * 0.36, r * 0.24); } g.globalAlpha = 1;
} });
function paw(g, big) {      // 아래로 내리친 털북숭이 주먹. 손마디가 원점에 닿는다
  pk(g, PN.ink, PN.fur, [[-13,-8],[-19,-26],[-16,-34],[-21,-46],[-16,-56],[-20,-72],[20,-72],[16,-56],[21,-46],[16,-34],[19,-26],[13,-8]], 3); poly(g, PN.lit, [[-14,-28],[-10,-40],[-15,-48],[-10,-58],[-13,-70],[-6,-70],[-4,-50],[-8,-30]]); pk(g, PN.ink, PN.fur, [[-19,-22],[-21,-8],[-15,1],[15,1],[21,-8],[19,-22],[0,-27]], 3); for (var i = 0; i < 4; i++) dk(g, PN.ink, PN.pad, -13.5 + i * 9,-2.4,4.6,4,2.2); pk(g, PN.ink, PN.fur, [[-20,-18],[-25,-12],[-22,-5],[-15,-8]], 2.4);
}
X.kind('pn_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번갈아 떨어지는 두 주먹. 마지막엔 함께
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), n = p.ts.length - 1; [0,1].forEach(function (z) { var h = 0, i; p.ts.forEach(function (t, i) { if (i !== n && i % 2 !== z) return; var u = i === n ? 0.26 : 0.17, d = sg(el, t - 0.07, t), r = sg(el, t + 0.03, t + 0.2); if (el > t - u && el < t + 0.2) h = max(h, d * d * (i === n ? 1 : 1 - X.ease(r))); if (i === n && el >= t) h = 1; }); var s = z ? 1 : -1, w = V.calmN ? 0 : sin(el * 9 + z * 2) * 2; put(g, x + s * p.w, y - (1 - h) * p.h + 2 + w * (1 - h), p.sz * (1 + h * 0.05), p.sz * (1 - h * 0.05), s * (1 - h) * -0.22 - s * 0.06, function () { g.globalAlpha = a; paw(g); }); }); g.globalAlpha = 1;
} });
X.kind('pn_skin', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅이 북 가죽이 되어 출렁인다
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 5), i, q = 0, lt = -9; p.ts.forEach(function (t) { if (el >= t) lt = t; }); q = lt < 0 ? 0 : 1 - sg(el, lt, lt + 0.34); var o = out(f * 5), r = p.r * o * (1 + q * 0.03), sy = 0.6; g.globalAlpha = a * 0.92; [[PN.ink, 1.12],[PN.red, 1.08],[PN.redD, 0.99],[PN.skin, 0.95]].forEach(function (m) { disc(g, m[0], x, y, r * m[1], r * m[1] * sy); }); g.fillStyle = PN.gold; g.beginPath(); for (i = 0; i < 22; i++) { var b = i * PI / 11; g.moveTo(x + cos(b) * r * 1.035 + 2, y + sin(b) * r * 1.035 * sy); g.arc(x + cos(b) * r * 1.035, y + sin(b) * r * 1.035 * sy, 2,0, PI * 2); } g.fill(); g.strokeStyle = PN.skinD; g.lineWidth = 1.6 + q * 1.6; for (i = 1; i <= 4; i++) { var u = lt < 0 ? i / 5 : (i / 5 + (el - lt) * 1.5) % 1; g.globalAlpha = a * (0.3 + q * 0.7) * (1 - u * 0.4); ell(g, x, y, r * 0.93 * u, r * 0.93 * u * sy); g.stroke(); } g.globalAlpha = a * 0.8; disc(g, PN.skinD, x, y, r * 0.16, r * 0.16 * sy); g.globalAlpha = 1;
} });
X.kind('pn_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 북소리: 물결진 고리와 튀어 오르는 흙덩이
  var o = out(f * 2.4), a = 1 - f, i, j; for (i = 0; i < p.n; i++) { var r = p.r * o * (1 - i * 0.2), P = []; for (j = 0; j <= 40; j++) { var b = j * PI / 20, d = r * (1 + sin(b * 10) * 0.05); P.push([x + cos(b) * d, y + sin(b) * d * 0.62]); } g.globalAlpha = a; bf(g, PN.ink, P, 4 * a + 0.6); bf(g, i % 2 ? PN.gold : W, P, 2.6 * a); } for (i = 0; i < p.m; i++) { var c = i / p.m * PI * 2 + 0.3, v = 0.6 + hs(i, 5) * 0.5, X1 = x + cos(c) * p.r * v * o, Y1 = y + sin(c) * p.r * v * o * 0.6 - sin(PI * min(1, f * 1.2)) * (22 + hs(i, 7) * 26), z = 3 + hs(i, 9) * 4; put(g, X1, Y1,1,1, f * 7 + i, function () { g.globalAlpha = min(1, a * 2.4); pk(g, PN.ink, i % 2 ? '#7c6448' : '#a08860', [[-z, -z * 0.6],[z * 0.4, -z],[z, z * 0.3],[-z * 0.3, z]], 1.8); }); } g.globalAlpha = 1;
} });
function pand(sid, big) {
  var B = big ? [0.42,0.56,0.7,0.84,1.3] : [0.42,0.6,0.78,1.16], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.4] : [1,1,1,2], k: big ? 1.33 : 1.33, desc: big ? '땅을 큰북처럼 네 번 두드리고, 두 주먹으로 한 번 더 내리친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고, 내 공격이 12초 동안 35% 오른다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' : '고릴라의 핵으로 바꿔 북 치듯 네 번 두드린다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
  reg(sid, 'panda', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.7 : 1.5).castPose(PN.cores[1]).sfx('charge').fx('pn_core', { x: o[0], y: o[1] - 0.6, dur: 0.44 }); if (big) c.fx('pn_skin', { x: o[0], y: o[1] + 0.3, r: 46, ts: B, dur: B[n] + 0.6 }); c.at(0.2, function () { c.fx('pn_fist', { x: o[0], y: o[1] + 0.35, w: big ? 17 : 14, h: big ? 50 : 42, sz: big ? 0.8 : 0.68, ts: B.map(function (t) { return t - 0.2; }), dur: B[n] + (big ? 0.35 : 0.28) }); }); },
    beat: function (c, i, last) {
      var o = c.o, s = i % 2 ? 1 : -1, w = big ? 1.25 : 1.05; if (!last) { c.sfx('quakeHit').shake(0.18).stop(0.02).fx('pn_boom', { x: o[0] + s * w, y: o[1] + 0.4, r: big ? 36 : 32, n: 1, m: c.lite ? 0 : 4, dur: 0.42 }); marks(c).slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[PN.gold, PN.skinD], 2, { spd: 60, up: 70, grav: 180, life: 0.4, size: 2 }); }); return; }
      c.boom('slam').sfx('quakeHit').shake(big ? 0.5 : 0.32).stop(big ? 0.1 : 0.08).flash(PN.hot, big ? 0.1 : 0.06).light(o[0], o[1], 48, PN.gold, 0.75,0.5); if (big) c.wash(PN.redD, 0.1,0.7); c.fx('pn_boom', { x: o[0], y: o[1] + 0.4, r: big ? 70 : 54, n: big ? 4 : 3, m: c.lite ? 5 : big ? 16 : 11, dur: 0.75 }); c.fx('crack', { x: o[0], y: o[1] + 0.5, r: big ? 48 : 38, n: 11, c: PN.gold, dur: 2.4 });
    } });
}


var KR = { ink: '#4a3208', rim: '#ffb428', gold: '#ffe068', pale: '#fffbe0', skin: '#f4c898', gi: '#f07830', giD: '#b84c18', blue: '#2c4c98', dark: '#181024' };
function saw(g, V, r, ty, t, a) {      // 톱날 원반. ty = 눕힌 정도
  var i, b, n = 22, q = V.calmN ? 0 : t * 26; g.save(); g.scale(1, ty); [[KR.ink, 1.1,1.24],[KR.rim, 1,1.15],[KR.gold, 0.84,0.97]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + q; g[i ? 'lineTo' : 'moveTo'](cos(b) * r * m[1], sin(b) * r * m[1]); g.lineTo(cos(b + 0.24) * r * m[2], sin(b + 0.24) * r * m[2]); } g.closePath(); g.fill(); }); disc(g, KR.pale, 0,0, r * 0.66); g.strokeStyle = KR.rim; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 3; i++) { b = i * PI * 2 / 3 - q * 0.7; g.moveTo(cos(b) * r * 0.2, sin(b) * r * 0.2); g.quadraticCurveTo(cos(b + 0.5) * r * 0.5, sin(b + 0.5) * r * 0.5, cos(b + 1.1) * r * 0.8, sin(b + 1.1) * r * 0.8); } g.stroke(); disc(g, W, 0,0, r * 0.28); g.restore();
}
X.kind('kr_palm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위로 든 손바닥, 그 위에서 점점 커지는 원반. 던지는 순간 손이 앞으로 꺾인다
  var el = f * p.dur, u = X.ease(sg(el, 0.02, p.go - 0.08)), q = X.ease(sg(el, p.go - 0.07, p.go + 0.03)), a = min(1, f * 9) * min(1, (1 - f) * 6), i; put(g, x, y - 8, p.s * p.sz, p.sz, q * 0.85 - 0.06, function () { g.globalAlpha = a; pk(g, KR.ink, KR.gi, [[-11,0],[11,0],[13,-19],[-13,-19]], 2.8); poly(g, KR.giD, [[-10,-1],[-3,-1],[-5,-18],[-12,-18]]); pk(g, KR.ink, KR.blue, [[-8,-18],[8,-18],[8,-27],[-8,-27]], 2.6); pk(g, KR.ink, KR.skin, [[-7,-26],[7,-26],[10,-36],[9,-42],[-9,-42],[-10,-36]], 2.6); for (i = 0; i < 4; i++) lim(g, KR.ink, KR.skin, [[-7.4 + i * 4.8,-40],[-9.6 + i * 6.4,-49 - (i === 1 || i === 2 ? 3 : 0)]], 2.3); lim(g, KR.ink, KR.skin, [[8,-34],[15,-40]], 2.4); if (q < 1) { g.translate(0,-60 - u * 5); g.globalAlpha = a * 0.3; disc(g, KR.gold, 0,0,14 + u * 28,7 + u * 13); saw(g, V, 6 + u * p.r, 0.38, el, a * (1 - sg(q, 0.7,1))); if (!V.calmN) for (i = 0; i < 6; i++) { var b = el * 14 + i * 1.05; g.globalAlpha = a * u; g.fillStyle = KR.pale; g.save(); g.translate(cos(b) * (12 + u * p.r), sin(b) * (5 + u * p.r * 0.4)); g.rotate(b + PI / 2); U.lens(g, -9,9,1.4); g.fill(); g.restore(); } } }); g.globalAlpha = 1;
} });
X.kind('kr_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아가는 원반. 뒤로 빛 꼬리, 지난 자리에 갈라진 금
  var u = min(1, f * p.dur / p.go), a = min(1, f * 14) * (1 - sg(f, p.go / p.dur, 1)), D = p.D * (u * 0.4 + u * u * 0.6), by = sin(PI * u) * p.bow, h = p.hd; U.frame(g, x, y - 5, p.a, function () { if (!p.lean) { g.globalAlpha = a * 0.8; bf(g, KR.dark, [[4,0],[D * 0.5, by * 0.75],[D, by]], function (v) { return 1 + 2.4 * v; }); g.globalAlpha = a; bf(g, KR.rim, [[max(0, D - 62), by * 0.6],[D - 26, by * 0.9],[D, by]], function (v) { return 8 * v * v; }); bf(g, KR.pale, [[max(0, D - 48), by * 0.7],[D, by]], function (v) { return 3.6 * v * v; }); } g.save(); g.translate(D, by); g.rotate(-p.a); saw(g, V, h, 0.46, f * p.dur, a); g.restore(); }); g.globalAlpha = 1;
} });
X.kind('kr_split', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 박자 늦게, 지나간 줄을 따라 공간이 위아래로 어긋난다
  var o = X.ease(sg(f, 0,0.16)), z = sg(f, 0.45,1), a = 1 - z, i, n = 9, A = [], B = []; for (i = 0; i <= n; i++) { var w = p.w * sin(PI * min(1, i / n * 0.94 + 0.05)) * o * (1 - z); A.push([i / n * p.D, -w * (0.6 + hs(i, 3) * 0.5)]); B.unshift([i / n * p.D, w * (0.6 + hs(i, 4) * 0.5)]); } U.frame(g, x, y - 4, p.a, function () { g.globalAlpha = a; pk(g, KR.rim, KR.dark, A.concat(B), 7); pts(g, A.concat(B)); g.strokeStyle = KR.pale; g.lineWidth = 2.2; g.stroke(); g.fillStyle = W; g.globalAlpha = 1 - sg(f, 0.1,0.4); U.lens(g, -14, p.D + 16,4.4); g.fill(); for (i = 0; i < 9; i++) { var s = i % 2 ? 1 : -1, X1 = p.D * (0.1 + 0.1 * i), Y1 = s * (p.w * 0.8 + f * 26 * (0.6 + hs(i, 6))); g.globalAlpha = a; g.save(); g.translate(X1, Y1); g.rotate(f * 6 * s + i); pk(g, KR.ink, KR.gold, [[-4,-2],[3,-3.4],[4,2],[-2,3]], 1.4); g.restore(); } }); g.globalAlpha = 1;
} });
function kril(sid, big) {
  var B = big ? [0.56,0.72,0.88,1.36] : [0.62,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1.6], k: big ? 1.12 : 1.08, desc: big ? '톱날 원반을 세 장 거푸 던지고, 마지막에 줄 전체를 가른다. 직선 6칸에 모두 더해 340%. 마지막에 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '기로 만든 톱날 원반을 던진다. 지나간 자리가 한 박자 늦게 갈라져, 직선 6칸에 모두 더해 270%. 마지막에 두 칸 밀어낸다. 맞기만 하면 누구든 벤다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'krillin', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 1.8 : 1.5).castPose(KR.gold).sfx('charge').fx('kr_palm', { x: o[0], y: o[1], s: s, sz: 0.94, r: big ? 24 : 21, go: B[0] - 0.08, dur: B[0] + 0.2 }); if (big) c.at(B[2] + 0.06, function () { c.sfx('charge').fx('kr_palm', { x: o[0], y: o[1], s: s, sz: 1, r: 30, go: 0.32, dur: 0.54 }); }); },
    beat: function (c, i, last) {
      var o = c.o, a = c.a0, Q = marks(c), T = 6 * 16 + 14; function disk(bow, r, go) { c.fx('kr_disc', { x: o[0], y: o[1], a: a, D: T, bow: bow, hd: r, go: go, lean: c.lite, dur: go + 0.12 }); } if (!last) { c.sfx('whirl').shake(0.14); disk(big ? [-26,26,0][i] : 0, big ? 17 : 24,0.24); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: a + (i - 1) * 0.3, len: 34, w: 2.6, core: W, c: KR.rim, dur: 0.22 }); }); return; }
      if (big) disk(0,32,0.2); c.boom('slash').sfx('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.08).flash(KR.pale, big ? 0.1 : 0.06).light(c.cx, c.cy, 44, KR.gold, 0.8,0.5); if (big) c.wash(KR.rim, 0.09,0.7); c.fx('kr_split', { x: o[0] + cos(a) * 0.6, y: o[1] + sin(a) * 0.6, a: a, D: T - 10, w: big ? 17 : 11, dur: big ? 0.85 : 0.7 }); c.fx('uf_scar', { x: o[0], y: o[1], a: a, len: T, w: big ? 5 : 3.6, c: KR.rim, dur: 2.2 }); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[KR.gold, KR.pale, KR.rim], big ? 5 : 3); });
    } });
}


var TN = { ink: '#141c30', body: '#1c2848', rim: '#8cf0d8', pale: '#e8fff4', gold: '#ffe88c', skin: '#ecc8a0', cloth: '#2f8c5c', clothD: '#1c5c3c', pit: '#0c1020' };
X.kind('tn_split', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 팔짱 낀 그림자 하나가 겹쳐 보이다 여럿으로 갈라져 달려든다
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 4), u = X.ease(sg(el, 0.06,0.34)), q = X.ease(sg(el, 0.34,0.62)), i, n = p.n, O = []; for (i = 0; i < n; i++) { var b = i / n * PI * 2 + PI / 4; O.push([x + cos(b) * 34 * u * (1 - q * 0.2), y + 6 + sin(b) * 20 * u * (1 - q * 0.2), cos(b)]); } O.sort(function (m, k) { return m[1] - k[1]; }); O.forEach(function (o, i) { if (u > 0 && u < 1) { g.globalAlpha = a * 0.4; bf(g, TN.rim, [[x, y - 14],[o[0], o[1] - 18]], 8 * (1 - u)); } put(g, o[0], o[1], (o[2] < 0 ? 1 : -1) * p.sz, p.sz, q * 0.3, function () { g.globalAlpha = a * (0.55 + u * 0.4); sil(g, [['p', [[-7,-20],[7,-20],[10,-37],[-10,-37]]],['d', 0,-44,6,7],['l', [[-4,-20],[-7 - q * 8,-10],[-7 - q * 14,0]], 3.2],['l', [[4,-20],[8 + q * 6,-11],[7 + q * 13,-3]], 3.2],['l', q > 0.2 ? [[8,-34],[16,-34],[16 + q * 14,-33]] : [[9,-34],[13,-28],[0,-27]], 2.8],['l', [[-9,-34],[-13,-28],[1,-29]], 2.8]], TN.body, TN.rim, 1.4); }); }); g.globalAlpha = 1;
} });
X.kind('tn_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 엄지와 검지를 맞댄 두 손. 세모 창 안에 빛이 차오르다 네모난 기둥으로 떨어진다
  var el = f * p.dur, u = X.ease(sg(el, 0.02, p.go - 0.14)), q = sg(el, p.go - 0.05, p.go), t = sg(el, p.go + 0.12, p.dur), a = min(1, f * 8) * min(1, (1 - f) * 6), k = V.calmN ? 0 : sin(el * 60) * u * 1.2, i, h0 = y - p.h, r = p.r; if (q) { g.globalAlpha = (1 - t) * 0.5; poly(g, TN.rim, [[x - 11, h0],[x + 11, h0],[x + r, h0 + (p.h + r * 0.5) * q],[x - r, h0 + (p.h + r * 0.5) * q]]); g.globalAlpha = (1 - t) * 0.75; poly(g, TN.pale, [[x - 6, h0],[x + 6, h0],[x + r * 0.55, h0 + (p.h + r * 0.4) * q],[x - r * 0.55, h0 + (p.h + r * 0.4) * q]]); } put(g, x + k, h0 - q * (1 - t) * 6, p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.4; disc(g, TN.rim, 0,2,20 + u * 16); g.globalAlpha = a; poly(g, u > 0.2 ? TN.gold : TN.rim, [[0,-17 * u - 2],[15 * u + 2,12],[-15 * u - 2,12]]); poly(g, W, [[0,-11 * u],[9 * u, 9],[-9 * u, 9]]); for (i = -1; i <= 1; i += 2) { pk(g, TN.ink, TN.cloth, [[i * 34,22],[i * 50,40],[i * 66,26],[i * 46,7]], 2.8); pk(g, TN.ink, TN.skin, [[i * 18,14],[i * 33,24],[i * 47,10],[i * 36,-6],[i * 23,-8]], 2.8); lim(g, TN.ink, TN.skin, [[i * 30,4],[i * 18,0],[i * 2.6,-20]], 4); lim(g, TN.ink, TN.skin, [[i * 36,-2],[i * 25,-12],[i * 11,-26]], 3.8); lim(g, TN.ink, TN.skin, [[i * 38,0],[i * 31,-14],[i * 20,-29]], 3.6); lim(g, TN.ink, TN.skin, [[i * 28,16],[i * 15,17],[i * 2.6,15.4]], 3.9); } }); g.globalAlpha = 1;
} });
X.kind('tn_pit', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 네모반듯하게 꺼진 땅. 가장자리 판들이 튀어 올랐다 떨어진다
  var o = out(f * 7), a = 1 - sg(f, 0.76,1), r = p.r * o, d = r * 0.6, i, h = 13 * o; g.globalAlpha = a; pk(g, TN.rim, TN.pit, [[x - r, y - d],[x + r, y - d],[x + r, y + d],[x - r, y + d]], 3); poly(g, '#5c4c3c', [[x - r, y - d],[x + r, y - d],[x + r - h * 0.7, y - d + h],[x - r + h * 0.7, y - d + h]]); poly(g, '#3c3028', [[x - r, y - d],[x - r + h * 0.7, y - d + h],[x - r + h * 0.7, y + d],[x - r, y + d]]); poly(g, '#3c3028', [[x + r, y - d],[x + r - h * 0.7, y - d + h],[x + r - h * 0.7, y + d],[x + r, y + d]]); g.globalAlpha = a * (1 - sg(f, 0.1,0.6)); poly(g, TN.rim, [[x - r * 0.7, y - d * 0.3],[x + r * 0.7, y - d * 0.3],[x + r * 0.7, y + d],[x - r * 0.7, y + d]]); g.globalAlpha = 1;
} });
X.kind('tn_slab', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 튀어 오르는 네모난 땅 조각
  var a = min(1, (1 - f) * 3), i; for (i = 0; i < p.n; i++) { var b = i / p.n * PI * 2 + 0.2, v = 0.9 + hs(i, 3) * 0.7, X1 = x + cos(b) * p.r * (0.9 + f * v * 0.7), Y1 = y + sin(b) * p.r * 0.6 * (0.9 + f * v * 0.6) - sin(PI * min(1, f * 1.1)) * (24 + hs(i, 5) * 30), z = 4 + hs(i, 7) * 5; put(g, X1, Y1,1, Math.abs(cos(f * 7 + i)) * 0.7 + 0.3, f * 4 + i, function () { g.globalAlpha = a; pk(g, TN.ink, i % 3 ? '#7c6448' : '#5c9c4c', [[-z, -z],[z, -z],[z, z],[-z, z]], 2); }); } g.globalAlpha = 1;
} });
function tienf(sid, big) {
  reg(sid, 'tien', big, {
    cast: function (c) { con(c); var o = c.o, T = 1; c.dim(big ? 1.7 : 1.5).castPose(TN.rim).sfx('flip').fx('tn_split', { x: o[0], y: o[1], n: big ? 5 : 4, sz: big ? 0.98 : 0.88, dur: 0.72 }); c.at(0.4, function () { c.sfx('charge').fx('tn_hand', { x: o[0], y: o[1] + 0.2, h: big ? 74 : 64, r: big ? 42 : 34, sz: big ? 1.02 : 0.86, go: T - 0.4, dur: T - 0.4 + (big ? 0.62 : 0.5) }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), o = c.o; if (!last) { c.sfx('punch').shake(0.14); Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: j * 1.1 + 0.4, len: 26, w: 3, core: W, c: TN.rim, dur: 0.24 }); c.burst(q[0], q[1],[TN.pale, TN.rim], 3, { spd: 90, up: 30, life: 0.3, size: 1.9 }); }); return; }
      c.boom('boom').sfx('quakeHit').shake(big ? 0.5 : 0.34).stop(big ? 0.1 : 0.08).flash(TN.pale, big ? 0.1 : 0.07).light(o[0], o[1], 50, TN.rim, 0.85,0.5); if (big) c.wash(TN.rim, 0.09,0.7); c.fx('tn_pit', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 38, dur: big ? 1.7 : 1.4 }); c.fx('tn_slab', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 38, n: c.lite ? 7 : big ? 18 : 13, dur: 0.85 });
    } });
}


var LE = { ink: '#241810', bag: '#7c4424', bagL: '#b06c38', brass: '#ffcc58', in0: '#3c1c18', cloth: '#f8f4e6', clothD: '#d0c4a8', suit: '#24407c', suitL: '#3c64b0', skin: '#f0c49c', heal: '#7cf0a0', pale: '#e8fff0', glass: '#a0e8ff', red: '#e0485c' };
X.kind('le_bag', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뚝 떨어져 딸깍 열리는 왕진 가방. 안에서 빛과 병, 가위가 솟는다
  var el = f * p.dur, u = sg(el, 0,0.14), o = X.ease(sg(el, 0.18,0.34)), a = min(1, f * 10) * min(1, (1 - f) * 6), sq = u >= 1 ? 1 - 0.14 * sin(PI * sg(el, 0.14,0.26)) : 1, i; put(g, x, y - (1 - u * u) * 70 + 4, p.sz / sq, p.sz * sq, 0, function () { if (o) { g.globalAlpha = a * 0.34 * o; for (i = 0; i < 7; i++) { var b = -PI * (0.2 + 0.1 * i); poly(g, LE.heal, [[cos(b - 0.06) * 10,-30 + sin(b - 0.06) * 6],[cos(b) * 84,-30 + sin(b) * 84],[cos(b + 0.06) * 10,-30 + sin(b + 0.06) * 6]]); } } g.globalAlpha = a; if (o) { pk(g, LE.ink, LE.bagL, [[-33,-31],[-28 - o * 6,-31 - o * 16],[28 + o * 6,-31 - o * 16],[33,-31]], 3); dk(g, LE.ink, LE.in0,0,-32,31,5 + o * 4,2.6); [[-17,0],[2,1],[18,2]].forEach(function (q) { var h = X.ease(sg(el, 0.26 + q[1] * 0.07,0.42 + q[1] * 0.07)) * (20 + q[1] * 4) + (V.calmN ? 0 : sin(el * 5 + q[1]) * 2); put(g, q[0], -28 - h, 1,1, (q[1] - 1) * 0.24, function () { g.globalAlpha = a * o; if (q[1] === 0) { pk(g, LE.ink, LE.glass, [[-6,-8],[6,-8],[7,10],[-7,10]], 2.4); g.fillStyle = LE.red; g.fillRect(-5.6,0,11.2,9); pk(g, LE.ink, LE.brass, [[-4,-13],[4,-13],[4,-8],[-4,-8]], 2); } else if (q[1] === 1) { [-1,1].forEach(function (s) { bf(g, LE.ink, [[s * 5,12],[0,0],[-s * 5,-16]], 2.8); bf(g, '#dce4ee', [[s * 5,12],[0,0],[-s * 5,-16]], 1.6); g.strokeStyle = LE.ink; g.lineWidth = 4.4; ell(g, s * 6,14,4,4.4); g.stroke(); g.strokeStyle = LE.brass; g.lineWidth = 2.2; g.stroke(); }); } else { pk(g, LE.ink, LE.heal, [[-5,-5],[5,-5],[8,10],[-8,10]], 2.4); pk(g, LE.ink, LE.clothD, [[-3,-11],[3,-11],[3,-5],[-3,-5]], 2); disc(g, W, -2,3,1.8); } }); }); } pk(g, LE.ink, LE.bag, [[-34,-32],[34,-32],[37,-4],[32,2],[-32,2],[-37,-4]], 3.2); poly(g, LE.bagL, [[-32,-29],[32,-29],[32.6,-23],[-32.6,-23]]); g.strokeStyle = LE.bagL; g.lineWidth = 1.5; g.setLineDash([4,3]); g.beginPath(); g.moveTo(-32,-18); g.lineTo(-33,-3); g.lineTo(33,-3); g.lineTo(32,-18); g.stroke(); g.setLineDash([]); [-19,19].forEach(function (q) { pk(g, LE.ink, LE.brass, [[q - 5,-31],[q + 5,-31],[q + 4,-18],[q - 4,-18]], 2.2); }); g.strokeStyle = LE.ink; g.lineWidth = 6; g.beginPath(); g.arc(0,-13,10,0, PI); g.stroke(); g.strokeStyle = LE.bagL; g.lineWidth = 3; g.stroke(); }); g.globalAlpha = 1;
} });
X.kind('le_wrap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가방에서 풀려 나간 붕대가 우리 편을 돌돌 감고, 빛이 되어 풀린다
  var q = U.follow(V, p), el = f * p.dur, u = X.ease(sg(f, 0,0.3)), w = X.ease(sg(f, 0.22,0.55)), z = sg(f, 0.72,1), a = 1 - z, i, X0 = p.x0 * 16 + 8, Y0 = p.y0 * 16 - 26, P = []; x = q[0]; y = q[1] - 6; if (f < 0.6) { for (i = 0; i <= 12; i++) { var v = i / 12 * u, c = 1 - sg(f, 0.4,0.6); P.push([X0 + (x - X0) * v + sin(v * 9 + (V.calmN ? 0 : el * 10)) * 5 * (1 - v), Y0 + (y - Y0) * v - sin(PI * v) * 30]); } g.globalAlpha = 1 - sg(f, 0.4,0.6); bf(g, LE.ink, P, 4.4); bf(g, LE.cloth, P, 3.2); } if (w) { for (i = 0; i < 4; i++) { var h = sg(w, i * 0.22, i * 0.22 + 0.3); if (!h) continue; g.globalAlpha = a; [[LE.ink, 5.4],[i % 2 ? LE.clothD : LE.cloth, 3.6]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.ellipse(x, y + 9 - i * 6 - z * 10,11 + z * 14,4 + z * 4,0.14 * (i % 2 ? 1 : -1), PI - PI * h, PI); g.stroke(); }); } if (w > 0.85) { g.globalAlpha = a; star4(g, LE.heal, x, y - 18 - z * 8,8 + z * 6); star4(g, W, x, y - 18 - z * 8,4 + z * 3); } } g.globalAlpha = 1;
} });
X.kind('le_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허공의 둥근 구멍에 팔을 푹 찔러 넣는다
  var el = f * p.dur, u = X.ease(sg(el, 0.02, p.go - 0.12)), q = X.ease(sg(el, p.go - 0.06, p.go)), t = X.ease(sg(f, 0.8,1)), a = min(1, f * 9) * min(1, (1 - f) * 6), i, D = -26 * u * (1 - q) + 34 * q, s = p.s, k = V.calmN ? 0 : el * 5; put(g, x, y - 30, s * p.sz, p.sz, 0.2, function () { g.globalAlpha = a; [[LE.ink, 1.12],[LE.heal, 1],[LE.pale, 0.86],['#0c2c24', 0.76]].forEach(function (m) { disc(g, m[0], 36,0,14 * m[1] * u * (1 - t), 32 * m[1] * u * (1 - t)); }); g.strokeStyle = LE.heal; g.lineWidth = 2; for (i = 0; i < 3; i++) { g.beginPath(); g.ellipse(36,0,9 * u * (1 - t), (22 - i * 6) * u * (1 - t), 0, k + i * 2, k + i * 2 + 1.7); g.stroke(); } g.save(); g.beginPath(); g.rect(-160,-80,197,160); g.clip(); g.translate(D, 0); pk(g, LE.ink, LE.suit, [[-70,-15],[-8,-12],[-8,12],[-70,17]], 3); poly(g, LE.suitL, [[-68,-13],[-10,-10],[-10,-4],[-68,-5]]); pk(g, LE.ink, LE.cloth, [[-9,-12],[-2,-11],[-2,11],[-9,12]], 2.4); dk(g, LE.ink, LE.brass, -5.6,6,1.7,1.7,1.4); pk(g, LE.ink, LE.skin, [[-3,-9],[8,-13],[21,-12],[26,-6],[26,8],[20,13],[6,12],[-3,9]], 2.8); g.strokeStyle = LE.ink; g.lineWidth = 1.8; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(15,-6 + i * 6); g.lineTo(25.4,-5.4 + i * 5.6); } g.stroke(); lim(g, LE.ink, LE.skin, [[3,6],[11,8],[18,5]], 3.6); g.restore(); if (q && !t) { g.globalAlpha = a * (1 - sg(el, p.go, p.go + 0.3)); star4(g, W, 37,0,26); } }); g.globalAlpha = 1;
} });
X.kind('le_thumb', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 우리 편 발치의 구멍에서 쑥 나온 주먹이 엄지를 척 세운다
  var q = U.follow(V, p), el = f * p.dur, o = X.ease(sg(f, 0,0.14)) * (1 - X.ease(sg(f, 0.86,1))), h = X.ease(sg(f, 0.08,0.26)) * (1 - X.ease(sg(f, 0.74,0.88))), b = X.ease(sg(f, 0.28,0.38)), w = V.calmN ? 0 : sin(el * 16) * 0.08 * (1 - sg(f, 0.3,0.6)); x = q[0] + p.s * 13; y = q[1] + 7; [[LE.ink, 1.16],[LE.heal, 1],['#0c2c24', 0.76]].forEach(function (m) { disc(g, m[0], x, y, 14 * m[1] * o, 6 * m[1] * o); }); g.save(); g.beginPath(); g.rect(x - 40, y - 70,80,71); g.clip(); put(g, x, y + (1 - h) * 42, p.s * 0.82,0.82, w, function () { pk(g, LE.ink, LE.suit, [[-9,6],[9,6],[8,-10],[-8,-10]], 2.6); pk(g, LE.ink, LE.cloth, [[-8,-15],[8,-15],[8,-9.4],[-8,-9.4]], 2.2); pk(g, LE.ink, LE.skin, [[-9,-15],[9,-15],[12,-22],[10,-31],[-6,-32],[-11,-24]], 2.6); g.strokeStyle = LE.ink; g.lineWidth = 1.5; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(1,-27 + i * 4); g.lineTo(11,-26.6 + i * 4); } g.stroke(); pk(g, LE.ink, LE.skin, [[-11,-22],[-13 - b, -31 - b * 2],[-14 - b * 2,-34 - b * 7],[-10 - b * 2,-37 - b * 8],[-5 - b, -35 - b * 6],[-3,-31],[1,-26],[-3,-21]], 2.6); poly(g, '#fbe2c8', [[-11 - b * 2,-35 - b * 7],[-7 - b, -34 - b * 6],[-7 - b, -31 - b * 5],[-11 - b * 1.6,-31 - b * 6]]); }); g.restore(); if (b) { var z = sg(f, 0.38,0.7); g.globalAlpha = 1 - z; star4(g, LE.heal, x - p.s * 9, y - 42,7 + z * 13); star4(g, W, x - p.s * 9, y - 42,4 + z * 6); } g.globalAlpha = 1;
} });
function leor(sid, big) {
  reg(sid, 'leorio', big, {
    cast: function (c) {
      con(c); var o = c.o, s = c.s0, P = pals(c, c.lite ? 4 : 7); if (!P.length) P = [[o[0], o[1], null]]; c.dim(big ? 1.6 : 1.4,0.7).castPose(LE.heal);
      if (!big) { c.sfx('fallWhistle').fx('le_bag', { x: o[0], y: o[1] - 1.5, sz: 0.68, dur: 1.35 }); c.at(0.14, function () { c.sfx('coinLand').shake(0.12); }); c.at(0.32, function () { c.sfx('open').light(o[0], o[1], 40, LE.heal, 0.7,0.5); P.forEach(function (q, i) { c.fx('le_wrap', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], x0: o[0], y0: o[1] - 1.8, dur: 0.95 + i * 0.03 }); }); }); c.at(0.84, function () { c.sfx('heal').flash(LE.pale, 0.05); P.forEach(function (q) { c.burst(q[0], q[1],[LE.heal, W], 4, { spd: 50, up: 80, grav: -20, life: 0.7, size: 2 }); }); }); return; }
      c.sfx('charge').fx('le_fist', { x: o[0], y: o[1], s: s, sz: 1.04, go: 0.46, dur: 1.3 }); c.at(0.46, function () { c.boom('punch').shake(0.24).stop(0.05).flash(LE.pale, 0.08).light(o[0], o[1], 44, LE.heal, 0.8,0.5); P.forEach(function (q, i) { c.at(0.06 + i * 0.05, function () { c.sfx(i ? 'step' : 'heal').fx('le_thumb', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: i % 2 ? -1 : 1, dur: 1.05 }); c.burst(q[0], q[1],[LE.heal, W], 4, { spd: 50, up: 90, grav: -20, life: 0.75, size: 2.1 }); }); }); }); c.wash(LE.heal, 0.07,0.8);
    } });
}


var KO = { ink: '#14203c', skin: '#f4c8a4', sleeve: '#f4f6fc', shade: '#b8c4dc', navy: '#2c4c94', pink: '#ff94b4', sea: '#2c7cc8', deep: '#184c90', foam: '#f0fbff', lit: '#8cd8ff' };
function fist(g, C, K, sk) {      // 앞(+x)으로 뻗은 주먹과 소매
  pk(g, K, C[0],[[-64,-17],[-14,-13],[-14,13],[-64,19]], 3); poly(g, C[1],[[-62,8],[-15,4],[-15,11],[-62,16]]); pk(g, K, C[2],[[-16,-15],[-7,-14],[-7,14],[-16,15]], 2.6); pk(g, K, sk, [[-8,-11],[5,-16],[21,-15],[28,-8],[28,9],[21,16],[4,14],[-8,10]], 3); g.strokeStyle = K; g.lineWidth = 2; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(15,-7.6 + i * 7.4); g.lineTo(27.4,-7 + i * 7); } g.stroke(); lim(g, K, sk, [[1,8],[11,10],[19,6]], 4.2);
}
X.kind('ko_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떨리던 주먹. 물방울이 모여들수록 떨림이 멎고, 곧게 내지른다
  var el = f * p.dur, u = sg(el, 0.02, p.go - 0.16), q = X.ease(sg(el, p.go - 0.07, p.go)), a = min(1, f * 9) * min(1, (1 - f) * 5), tr = V.calmN ? 0 : sin(el * 74) * 2.6 * (1 - u), i, s = p.s, bk = X.ease(sg(el, p.go - 0.24, p.go - 0.08)) * (1 - q), X1 = x + s * (q * 30 - bk * 16 + 4), Y1 = y - 24 + tr + q * 9; for (i = 0; i < p.n; i++) { var t = (hs(i, 2) * 0.6 + u * 1.4), v = X.ease(sg(t, 0.4,1.3)), b = i / p.n * PI * 2 + v * 1.8, d = (66 + hs(i, 4) * 26) * (1 - v); if (v >= 1 || q) continue; put(g, X1 + s * 12 + cos(b) * d, Y1 + sin(b) * d * 0.8,1,1, b + PI, function () { g.globalAlpha = a * min(1, v * 6 + 0.2); g.fillStyle = KO.ink; U.lens(g, -5,11,4.4); g.fill(); g.fillStyle = i % 3 ? KO.lit : KO.foam; U.lens(g, -4,9,3); g.fill(); }); } put(g, X1, Y1, s * p.sz, p.sz, 0.12 + bk * -0.14, function () { g.globalAlpha = a * 0.16 * (u + q); disc(g, KO.lit, 10,0,26 + u * 6); disc(g, KO.lit, 10,0,20 + u * 6); if (q) { g.globalAlpha = a * (1 - sg(el, p.go + 0.1, p.go + 0.4)); [-1,0,1].forEach(function (z) { bf(g, z ? KO.lit : W, [[-110, z * 13],[-40, z * 13]], function (v) { return 3 * v; }); }); } g.globalAlpha = a; fist(g, [KO.sleeve, KO.shade, KO.navy], KO.ink, KO.skin); g.strokeStyle = KO.pink; g.lineWidth = 4; g.beginPath(); g.moveTo(-3,-13); g.lineTo(1,12); g.stroke(); bf(g, KO.pink, [[-2,12],[-10,20],[-20 - q * 14,19 + (V.calmN ? 0 : sin(el * 14) * 3)]], function (v) { return 2.6 * (1 - v * 0.7); }); }); g.globalAlpha = 1;
} });
X.kind('ko_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 주먹이 닿은 자리에서 둥글게 일어서는 물의 벽
  var o = out(f * 2), a = 1 - sg(f, 0.55,1), r = p.r * (0.3 + 0.7 * o), h = p.h * sin(PI * min(1, f * 1.15 + 0.12)), i, n = p.n; [[-1,0],[0,1]].forEach(function (hf) { var z0 = hf[0] < 0; [[KO.ink, 2.4],[z0 ? KO.deep : KO.sea, 0],[KO.lit, -5]].forEach(function (m, mi) { g.globalAlpha = a * (mi === 2 ? 0.8 : 1); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= n; i++) { var b = (z0 ? PI : 0) + i / n * PI, w = 0.75 + hs(i + (z0 ? 20 : 0), 3) * 0.5, X1 = x + cos(b) * r, Y1 = y + sin(b) * r * 0.58; g[i ? 'lineTo' : 'moveTo'](X1 + cos(b) * 5, Y1 - h * w - m[1]); if (i < n) { b += PI / n / 2; g.lineTo(x + cos(b) * (r + 4), y + sin(b) * r * 0.58 - h * 0.84 - m[1]); } } for (i = n; i >= 0; i--) { b = (z0 ? PI : 0) + i / n * PI; g.lineTo(x + cos(b) * r, y + sin(b) * r * 0.58 + m[1] * 0.6 - (mi === 2 ? h * 0.2 : 0)); } g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = KO.foam; var L = []; for (i = 0; i <= n * 3; i++) { var c = (z0 ? PI : 0) + i / n / 3 * PI, w2 = 0.86 + hs(i + (z0 ? 60 : 0), 3) * 0.28; L.push([x + cos(c) * (r + 5), y + sin(c) * r * 0.58 - h * w2 - 1, (3 + hs(i, 8) * 2.6) * (0.3 + a * 0.7)]); } puffs(g, L); }); g.globalAlpha = 1;
} });
X.kind('ko_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에서 일어선 파도. 물마루가 말려 큰 주먹 꼴이 되고, 앞으로 넘어진다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go - 0.24)), q = X.ease(sg(el, p.go - 0.13, p.go)), t = sg(el, p.go + 0.06, p.dur), a = min(1, f * 6) * (1 - t), s = p.s, i, w = V.calmN ? 0 : sin(el * 8) * 2; put(g, x - s * (30 - q * 40), y + 10, s * p.sz, p.sz * (1 - q * 0.24), q * 0.34, function () { var h = 92 * u; g.globalAlpha = a; [[KO.ink, 3],[KO.sea, 0]].forEach(function (m) { var e = m[1]; g.beginPath(); g.moveTo(-54 - e, 6 + e); g.bezierCurveTo(-44 - e, -h * 0.5,-36, -h - e, 2, -h * 1.04 - e); g.bezierCurveTo(26, -h * 1.06 - e, 50 + e, -h * 0.94,46 + e, -h * 0.62); g.bezierCurveTo(43, -h * 0.4 + e, 22, -h * 0.4 + e, 15, -h * 0.52); g.bezierCurveTo(16, -h * 0.3,26,-6,48 + e, 6 + e); g.closePath(); g.fillStyle = m[0]; g.fill(); }); g.strokeStyle = KO.deep; g.lineWidth = 4; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(-40 + i * 11,0); g.bezierCurveTo(-34 + i * 11, -h * 0.4,-24 + i * 9, -h * 0.76,2 + i * 6, -h * (0.88 - i * 0.09)); } g.stroke(); g.strokeStyle = KO.lit; g.lineWidth = 2.4; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(29, -h * (0.88 - i * 0.12)); g.quadraticCurveTo(40, -h * (0.88 - i * 0.12), 44, -h * (0.8 - i * 0.1)); } g.stroke(); g.fillStyle = KO.foam; puffs(g, [[-14, -h * 1.0,7],[-2, -h * 1.07,8],[11, -h * 1.09,8.6],[24, -h * 1.05,8],[36, -h * 0.97,7.4],[44, -h * 0.84,6.6],[47, -h * 0.68,6],[40, -h * 0.5,5],[-46,4,8],[-32,6 + w, 9],[-16,5,8],[0,7 - w, 9],[18,5,8],[34,6 + w, 9],[47,5,7]].map(function (q) { return [q[0], q[1] + w * 0.4, q[2] * min(1, u * 1.4)]; })); }); g.globalAlpha = 1;
} });
function kobyf(sid, big) {
  var B = big ? [0.6,0.76,1.4] : [0.72,0.98], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,3] : [2,1], k: big ? 1.17 : 1.12, desc: big ? '물러서지 않고 두 번 내지르고, 등 뒤에서 일어선 파도와 함께 한 번 더 친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고, 내 공격이 12초 동안 35% 오른다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '온 힘을 주먹 하나에 모아 내지르고, 물보라가 한 번 더 친다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 한 칸 밀어낸다. 용기가 나서 내 공격이 10초 동안 25% 오른다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'koby', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, nn = c.lite ? 6 : 12; c.dim(big ? 1.9 : 1.5).castPose(KO.lit).sfx('water').fx('ko_fist', { x: o[0], y: o[1], s: s, sz: 0.86, n: nn, go: B[0], dur: B[0] + 0.3 }); if (big) { c.at(B[1] + 0.02, function () { c.sfx('wind').fx('ko_wave', { x: o[0], y: o[1], s: s, sz: 1.08, go: B[n] - B[1] - 0.02, dur: B[n] - B[1] + 0.34 }); }); c.at(B[1] + 0.12, function () { c.fx('ko_fist', { x: o[0], y: o[1], s: s, sz: 1.1, n: nn, go: B[n] - B[1] - 0.12, dur: B[n] - B[1] + 0.24 }); }); } },
    beat: function (c, i, last) {
      var o = c.o, s = c.s0, Q = marks(c), X1 = o[0] + s * 1.2; Q.slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[KO.lit, KO.foam], last ? 4 : 3, { spd: 90, up: 80, grav: 190, life: 0.5, size: 2.2 }); }); if (big && !last) { c.sfx('punch').shake(0.2).stop(0.03).fx('ko_ring', { x: X1, y: o[1] + 0.3, r: 32 + i * 6, h: 13, n: 6, dur: 0.42 }); return; }
      if (!big && last) { c.boom('water').shake(0.18).fx('ko_ring', { x: o[0], y: o[1] + 0.4, r: 52, h: 24, n: c.lite ? 6 : 9, dur: 0.75 }); return; }
      c.boom(big ? 'boom' : 'slam').sfx('water').shake(big ? 0.5 : 0.34).stop(big ? 0.1 : 0.09).flash(KO.foam, big ? 0.1 : 0.07).light(X1, o[1], 48, KO.lit, 0.8,0.5); if (big) { c.wash(KO.sea, 0.1,0.8); c.fx('ko_ring', { x: o[0], y: o[1] + 0.4, r: 62, h: 34, n: c.lite ? 6 : 10, dur: 0.9 }); } else c.fx('ko_ring', { x: X1, y: o[1] + 0.3, r: 26, h: 14, n: 6, dur: 0.4 }); c.fx('crack', { x: X1, y: o[1] + 0.4, r: big ? 46 : 32, n: 10, c: KO.lit, dur: 2.3 });
    } });
}

yoru('w_yoruichi', false); yoru('w_yoruichi_x', true); noba('w_nobara', false); noba('w_nobara_x', true); akih('w_aki', false); akih('w_aki_x', true); inuk('w_inumaki', false); inuk('w_inumaki_x', true); yorf('w_yor', false); yorf('w_yor_x', true);
pand('w_panda', false); pand('w_panda_x', true); kril('w_krillin', false); kril('w_krillin_x', true); tienf('w_tien', false); tienf('w_tien_x', true); leor('w_leorio', false); leor('w_leorio_x', true); kobyf('w_koby', false); kobyf('w_koby_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }

function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }

function mid(c) { var q = [0, 0, 0]; c.hits(function (x, y) { q[0] += x; q[1] += y; q[2]++; }, 8); return q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy]; }

function burstT(x, y, n, r0, r1, sq, ph) { var T = [], i, an; for (i = 0; i < n; i++) { an = i / n * PI * 2 + (ph || 0); var r = r1 * (i % 2 ? 0.7 : 1); T.push(x + cos(an - 0.14) * r0, y + sin(an - 0.14) * r0 * sq, x + cos(an) * r, y + sin(an) * r * sq, x + cos(an + 0.14) * r0, y + sin(an + 0.14) * r0 * sq); } return T; }

function limb(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.8], [c1, w]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }

function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }



var AN = { k: '#1a0e0a', r: '#8a2a1a', l: '#e8784a', s: '#c8c8d0', g: '#ffd24a' };
function ant(g, a, S, ph) {      // 옆모습 개미 (앞이 +x): 머리 · 가슴 · 배, 다리 여섯, 더듬이
  var i; g.strokeStyle = AN.k; g.lineWidth = 1.6; al(g, a); g.beginPath();
  for (i = 0; i < 3; i++) { var lx = -4 + i * 5, sw = sin(ph + i * 2) * 3; g.moveTo(lx, 0); g.lineTo(lx - 3 + sw, 4); g.lineTo(lx - 4 + sw, 8); g.moveTo(lx, 0); g.lineTo(lx + 3 - sw, 4); g.lineTo(lx + 2 - sw, 8); }
  g.moveTo(10, -3); g.quadraticCurveTo(14, -10, 18, -9); g.moveTo(9, -3); g.quadraticCurveTo(11, -11, 15, -12); g.stroke();
  three(g, a, AN.r, AN.k, function (m) { g.beginPath(); g.ellipse(-10, -1, 7 * m, 5 * m, -0.2, 0, PI * 2); g.moveTo(3 + 4 * m, -1); g.ellipse(2, -1, 4 * m, 3 * m, 0, 0, PI * 2); g.moveTo(9 + 3.6 * m, -3); g.ellipse(9, -3, 3.6 * m, 3.2 * m, 0, 0, PI * 2); });
  al(g, a); g.fillStyle = AN.l; g.fillRect(-13, -4, 5, 1.2); g.fillStyle = AN.g; g.fillRect(9, -4, 1.6, 1.6);
}
X.kind('skat_run', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 → 줄 끝으로 달리는 큰 개미(탄 사람) 하나와 작은 개미 떼
  var L = p.len, h = p.hit, k = out(u01(f / h)), a = f < h + 0.2 ? 1 : max(0, 1 - (f - h - 0.2) / 0.25), i, ph = V.calmN ? 0 : time * 30;
  frame(g, x, y + 4, p.a, function () {
    for (i = 0; i < (p.lean ? 8 : 18); i++) { var s = u01(k * 1.2 - i * 0.025), px = L * s - 6 - (i % 3) * 4, py = (hs(i, p.sd) - 0.5) * 18; if (s <= 0) continue; g.save(); g.translate(px, py); g.scale(0.45, 0.45); ant(g, a * 0.9, 1, ph + i); g.restore(); }
    g.save(); g.translate(L * k, -4); g.scale(1.5, 1.5); ant(g, a, 1, ph);
    al(g, a); g.fillStyle = AN.r; g.beginPath(); g.arc(1, -8, 2.6, 0, PI * 2); g.fill(); g.fillStyle = AN.s; g.beginPath(); g.arc(1, -8, 1.6, 0, PI * 2); g.fill();
    al(g, a * 0.5); g.fillStyle = W; g.fillRect(-26, -3, 12, 1); g.fillRect(-30, 1, 14, 1); g.restore();
  });
  al(g, 1);
} });
X.kind('skat_boot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갑자기 커진 장화가 하늘에서 쿵 (그림자가 먼저 커진다)
  var h = 0.3, k = u01(f / h), b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, S = 1.1, i;
  al(g, 0.4 * k * a); g.fillStyle = AN.k; g.beginPath(); g.ellipse(x, y + 4, 36 * k, 13 * k, 0, 0, PI * 2); g.fill();
  g.save(); g.translate(x, y + 2 - 110 * (1 - k * k)); g.scale(S, S);
  three(g, a, '#3a3a44', AN.s, function (m) { pl(g, [[-22, 0], [-22, -14], [-14, -16], [-12, -60], [10, -60], [10, -20], [26, -14], [30, -4], [30, 0]], m, 4, -20); });
  al(g, a); g.fillStyle = AN.r; g.fillRect(-12, -40, 22, 6); g.fillStyle = AN.k; g.fillRect(-23, -3, 54, 4);
  g.restore();
  if (b > 0) { var q = out(b / 0.4); al(g, a); g.strokeStyle = AN.s; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 52 * q, 20 * q, 0, 0, PI * 2); g.stroke(); var T = []; for (i = 0; i < 10; i++) { var an = -PI * (0.1 + 0.8 * hs(i, 3)), r = 44 * q, sg = i % 2 ? 1 : -1; T.push(x + cos(an) * r * sg - 3, y + sin(an) * r * 0.7, x + cos(an) * r * sg + 3, y + sin(an) * r * 0.7 - 2, x + cos(an) * r * sg, y + sin(an) * r * 0.7 + 5); } tri(g, T, '#8a7a64'); }
  al(g, 1);
} });
function skat(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.62 : 0.42);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'skat', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(B[0] + 0.6).castPose(AN.l).sfx('swoosh').light(c.ux, c.uy, 22, AN.l, 0.5, B[0]); c.fx('skat_run', { x: c.ux, y: c.uy, a: c.ang, len: len, lean: c.lite, hit: (big ? B[0] - 0.25 : B[0]) / (B[0] + 0.4), dur: B[0] + 0.4 }); if (big) c.at(B[0] - 0.3, function () { c.fx('skat_boot', { x: c.o[0] + Math.cos(c.o[2]) * (len / 16 - 1), y: c.o[1] + Math.sin(c.o[2]) * (len / 16 - 1), dur: 1 }); c.sfx('fallWhistle'); }); },
    beat: function (c) {
      c.boom(big ? 'quakeHit' : 'slam').shake(big ? 0.5 : 0.24).stop(big ? 0.07 : 0.03).light(c.cx, c.cy, 40, AN.l, 0.6, 0.25); if (big) { c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 30, n: 8, c: AN.k, dur: 1.8 }); c.wash('#2a1a10', 0.08, 0.5); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [AN.r, AN.l, AN.k], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45, grav: 120 }); }, 8);
    } });
}
skat('w_skat', false); skat('w_skat_x', true);



var AQ = { g: '#ffd24a', d: '#7a5418', b: '#2a8ad8', l: '#a8e8ff', w: '#f0fbff', k: '#0a3a6a', o: '#ff9a3a' };
function trident(g, a) {      // 큰 삼지창 하나 (앞이 +x · 원점은 손잡이): 짙은 테 · 금빛 · 흰 빛줄
  g.lineJoin = 'round'; al(g, a); g.fillStyle = AQ.k; g.fillRect(-34, -3, 60, 6); g.fillStyle = AQ.d; g.fillRect(-33, -2, 58, 4); g.fillStyle = AQ.g; g.fillRect(-33, -1.6, 58, 1.4);
  g.beginPath(); g.moveTo(22, -12); g.quadraticCurveTo(30, -12, 32, -6); g.lineTo(46, -7); g.lineTo(38, -3); g.lineTo(54, 0); g.lineTo(38, 3); g.lineTo(46, 7); g.lineTo(32, 6); g.quadraticCurveTo(30, 12, 22, 12); g.quadraticCurveTo(26, 6, 24, 0); g.quadraticCurveTo(26, -6, 22, -12); g.closePath();
  g.fillStyle = AQ.g; g.fill(); g.strokeStyle = AQ.k; g.lineWidth = 1.8; g.stroke(); g.fillStyle = W; g.fillRect(34, -1, 14, 1.2); g.fillRect(26, -9, 4, 1.2); g.fillRect(26, 8, 4, 1.2); g.lineJoin = 'miter';
}
function fish(g, a, c) { fp(g, [6, 0, 0, -3, -6, 0, -10, -3, -10, 3, -6, 0, 0, 3], c); }
function foam(g, P, r) { g.beginPath(); P.forEach(function (v, i) { var rr = r * (0.7 + 0.5 * hs(i, 5)); g.moveTo(v[0] + rr, v[1]); g.arc(v[0], v[1], rr, 0, PI * 2); }); g.fill(); }
X.kind('akua_thrust', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, k = out(u01(f / 0.25)), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, n = p.lean ? 8 : 16, ph = V.calmN ? 0 : time * 6;
  frame(g, x, y - 8, p.a, function () {
    for (i = 0; i < n; i++) { var s = u01(f * 1.6 - i * 0.03), px = L * 1.05 * out(s) - 10, py = sin(s * 6 + i * 0.9 + ph) * 14 * (0.4 + (i % 3) * 0.3); if (s <= 0 || s >= 1) continue; g.save(); g.translate(px, py); g.scale(1.1, 1.1); al(g, a * (1 - s * 0.6)); fish(g, 1, i % 4 ? AQ.l : AQ.o); g.restore(); }
    g.save(); g.translate(-10 + 40 * k, 0); g.scale(p.sz, p.sz * (cos(p.a) < 0 ? -1 : 1)); trident(g, a); g.restore();
  });
  al(g, 1);
} });
X.kind('akua_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면 높이의 말리는 파도: 쓴 이에서 줄 끝으로 달려가며 물마루가 앞으로 말려 떨어진다 · 거품
  var d = p.dr, L = p.len, tr = out(u01(f / 0.6)), H = 60 * sin(PI * min(1, u01(f / 0.75) * 0.5 + 0.12)), cr = u01((f - 0.45) / 0.35), a = f < 0.8 ? 1 : (1 - f) / 0.2, bx = x + d * (L * tr - 10), i, ph = time * 8;
  g.save(); g.translate(bx, y + 8); g.scale(d, 1);
  var lipX = 30 + 16 * cr, lipY = -H * (0.86 - 0.42 * cr);
  g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-30, -H * 0.15, -8, -H * 0.8); g.quadraticCurveTo(0, -H * 1.02, 14, -H * 0.95); g.quadraticCurveTo(lipX + 12, -H * 0.9, lipX, lipY); g.quadraticCurveTo(lipX - 8, lipY + 10, lipX - 16, lipY + 4); g.quadraticCurveTo(lipX - 10, lipY - 6, lipX - 22, lipY - 2); g.quadraticCurveTo(0, -H * 0.5, 12, 0); g.closePath();
  al(g, a); g.fillStyle = AQ.b; g.fill(); g.strokeStyle = AQ.k; g.lineWidth = 2.6; g.stroke();
  g.beginPath(); g.moveTo(-40, -4); g.quadraticCurveTo(-16, -H * 0.3, -4, -H * 0.72); g.quadraticCurveTo(2, -H * 0.4, 4, -4); g.closePath(); g.fillStyle = AQ.k; al(g, a * 0.5); g.fill();
  al(g, a); g.strokeStyle = AQ.l; g.lineWidth = 2; g.beginPath(); g.moveTo(-50, -6); g.quadraticCurveTo(-22, -H * 0.2, -10, -H * 0.62); g.moveTo(-60, -2); g.quadraticCurveTo(-34, -H * 0.1, -22, -H * 0.4); g.stroke();
  var P = []; for (i = 0; i < 7; i++) { var u = i / 6; P.push([-8 + (lipX - (-8)) * u + sin(i + ph) * 1.5, -H * (0.82 + 0.16 * sin(PI * u)) + (lipY + H * 0.92) * u * u]); }
  for (i = 0; i < 6; i++) P.push([-60 + i * 14 + sin(i * 2 + ph) * 2, -1]);
  if (cr > 0) for (i = 0; i < 5; i++) P.push([lipX - 4 + i * 5 * cr, lipY + 10 + i * 6 * cr]);
  g.fillStyle = AQ.w; foam(g, P, 4.2); g.restore(); al(g, 1);
} });
function akua(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.52, 0.9], w: [0.26, 0.26, 0.48], k: U.km.akuax, desc: '삼지창을 두 번 내지르고 큰 물마루로 덮쳐 직선 5칸에 모두 320%, 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.akua, desc: '삼지창을 내지르고 물고기 떼를 불러 직선 5칸에 모두 250%, 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akua', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(AQ.l).sfx('water').light(c.ux, c.uy, 24, AQ.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      if (!fin) { c.fx('akua_thrust', { x: o[0], y: o[1], a: o[2] + (i % 2 ? 0.04 : -0.04), len: len, sz: big ? 1.7 : 1.5, lean: c.lite, dur: 0.7 }); if (!c.calm) c.lunge(c.dx, c.dy); c.sfx(L ? 'water' : 'swoosh'); }
      else { c.fx('akua_wave', { x: o[0], y: o[1], dr: Math.cos(o[2]) < 0 ? -1 : 1, len: len + 8, dur: 1.2 }); c.boom('water').stop(0.06).wash(AQ.k, 0.1, 0.7); }
      c.shake(L ? (big ? 0.4 : 0.26) : 0.14).light(c.cx, c.cy, 40, AQ.l, 0.6, 0.25);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AQ.l, AQ.w, AQ.b], c.lite ? 3 : 6, { spd: 60, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.akua = 1.06; U.km.akuax = 1.1;
akua('w_akua', false); akua('w_akua_x', true);



var BK = { s: '#b8c0cc', d: '#2a3038', l: '#f0f4fa', m: '#6a7484', r: '#c8322c', k: '#1a1a20' };
X.kind('bucky_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면 1/3 의 쇠 주먹 (앞이 +x): 손가락 마디 넷 · 엄지 · 판 이음 · 붉게 도는 이음새. 뒤로 당겼다가 과녁을 친다
  var t = U.follow(V, p), h = p.hit, k = u01(f / h), e = k * k * k, b = u01((f - h) / (1 - h)), a = b < 0.35 ? 1 : max(0, 1 - (b - 0.35) / 0.4), dx = t[0] - x, dy = t[1] - 10 - (y - 14), D = Math.hypot(dx, dy), an = Math.atan2(dy, dx), pos = -14 * sin(PI * min(1, k * 1.6)) * (1 - e) + (D - 26) * e + 3 * sin(PI * min(1, b * 5)), i, S = p.sz, gl = 0.5 + 0.5 * sin(time * 20);
  if (a <= 0) return;
  frame(g, x, y - 14, an, function () {
    g.translate(pos, 0); g.scale(S, S * (cos(an) < 0 ? -1 : 1)); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(-30, -11); g.lineTo(-6, -15); g.quadraticCurveTo(14, -18, 22, -12); g.quadraticCurveTo(28, 0, 22, 13); g.quadraticCurveTo(10, 17, -6, 15); g.lineTo(-30, 11); g.closePath();
    al(g, a); g.fillStyle = BK.s; g.fill(); g.strokeStyle = BK.d; g.lineWidth = 2.4; g.stroke();
    for (i = 0; i < 4; i++) { var fy = -12 + i * 6.4; g.beginPath(); g.moveTo(10, fy); g.quadraticCurveTo(26, fy - 1, 26, fy + 2.8); g.quadraticCurveTo(26, fy + 6, 10, fy + 5.6); g.closePath(); g.fillStyle = i % 2 ? BK.s : '#c8d0dc'; g.fill(); g.strokeStyle = BK.d; g.lineWidth = 1.6; g.stroke(); }
    g.beginPath(); g.moveTo(-4, 6); g.quadraticCurveTo(8, 4, 14, 12); g.quadraticCurveTo(6, 16, -6, 14); g.closePath(); g.fillStyle = BK.m; g.fill(); g.stroke();
    al(g, a * (0.6 + 0.4 * gl)); g.strokeStyle = BK.r; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-6, -15); g.lineTo(-6, 15); g.moveTo(-18, -13); g.lineTo(-18, 13); g.moveTo(-6, 0); g.lineTo(8, -1); g.stroke();
    al(g, a); g.fillStyle = BK.l; g.fillRect(-26, -9, 18, 1.6); g.fillRect(12, -11, 8, 1.4);
  });
  if (b > 0) { var q = out(b / 0.3), r = 30 * p.sz * q, j; g.strokeStyle = BK.k; g.lineWidth = 1.6; al(g, (1 - b) * 0.9); g.beginPath();
    for (i = 0; i < 9; i++) { var a2 = i / 9 * PI * 2 + 0.3; g.moveTo(t[0], t[1] + 2); g.lineTo(t[0] + cos(a2) * r, t[1] + 2 + sin(a2) * r * 0.45); }
    for (j = 1; j < 4; j++) { var rr = r * j / 3.4; for (i = 0; i <= 9; i++) { var a3 = i / 9 * PI * 2 + 0.3, w = rr * (0.85 + 0.25 * hs(i + j * 9, 4)); g[i ? 'lineTo' : 'moveTo'](t[0] + cos(a3) * w, t[1] + 2 + sin(a3) * w * 0.45); } } g.stroke(); al(g, (1 - b) * 0.5); g.strokeStyle = BK.r; g.lineWidth = 0.8; g.stroke(); }
  al(g, 1);
} });
function bucky(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.72], w: [0.35, 0.65], k: U.km.buckyx, desc: '쇠팔로 짧게 한 번, 크게 한 번 쳐서 2칸 안의 적 하나에게 모두 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'bucky', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(BK.s).sfx('charge').light(c.ux, c.uy, 22, BK.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; c.fx('bucky_fist', { x: c.ux, y: c.uy, tid: id, lx: q ? q[0] : c.cx, ly: q ? q[1] : c.cy, sz: big ? 1.05 : 1.25, hit: B[0] / (B[0] + 0.5), dur: B[0] + 0.5 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx = q ? q[0] : c.cx, ty = q ? q[1] : c.cy;
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('bucky_fist', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, sz: 1.45, hit: gap / (gap + 0.55), dur: gap + 0.55 }); });
      c.boom(L ? (big ? 'thunderBig' : 'slam') : 'punch').shake(L ? (big ? 0.45 : 0.3) : 0.16).stop(L ? 0.06 : 0.02).light(tx, ty, 40, BK.l, 0.7, 0.25); if (!c.calm) c.lunge(c.dx, c.dy);
      if (L && big) c.wash(BK.k, 0.08, 0.4);
      c.hits(function (x2, y2) { c.burst(x2, y2 - 0.3, [BK.s, BK.l, BK.m], c.lite ? 3 : 6, { spd: 80, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.buckyx = 1.06;
bucky('w_bucky', false); bucky('w_bucky_x', true);



var SW = { k: '#1a1e2a', s: '#8a96aa', l: '#e8eef8', r: '#c8322c', b: '#5ab0ff', w: '#f4f8ff' };

function wings(g, a, fo) {
  var s, i;
  for (s = -1; s < 2; s += 2) for (i = 6; i >= 0; i--) { var ox = -14 - i * 7, oy = s * (72 - i * 7), fx = 18 - i * 2, fy = s * (10 + i * 3), tx = ox + (fx - ox) * fo, ty = oy + (fy - oy) * fo, rx = -i * 1.5, ry = s * 4, nx = -(ty - ry), ny = tx - rx, L = Math.hypot(nx, ny) || 1, w = 3.6;
    g.beginPath(); g.moveTo(rx + nx / L * w, ry + ny / L * w); g.lineTo(tx, ty); g.lineTo(rx - nx / L * w, ry - ny / L * w); g.closePath(); al(g, a); g.fillStyle = i % 2 ? SW.s : '#a8b4c8'; g.fill(); g.strokeStyle = SW.k; g.lineWidth = 1.4; g.stroke(); }
  al(g, a); g.fillStyle = SW.k; g.beginPath(); g.ellipse(-4, 0, 11, 5.4, 0, 0, PI * 2); g.fill(); g.fillStyle = SW.r; g.beginPath(); g.ellipse(-2, 0, 7, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = SW.k; g.beginPath(); g.arc(8, 0, 3.6, 0, PI * 2); g.fill();
}
X.kind('sam_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 내리꽂히고 (p.hit) → 날개를 접으며 아군 앞으로 → 접은 날개가 방패가 되어 선다 (모두 1.6초)
  var h = p.hit, d = p.dr, sx = x - d * 40, sy = y - 100, i, S = p.big ? 1 : 0.85;
  if (f < h) { var k = u01(f / h), e = k * k, px = sx + (p.tx - sx) * e, py = sy + (p.ty - 6 - sy) * e, an = Math.atan2(p.ty - sy, p.tx - sx);
    al(g, 0.45 * k); g.strokeStyle = SW.l; g.lineWidth = 2; g.beginPath(); for (i = -2; i < 3; i++) { g.moveTo(px - cos(an) * 16 + i * 14 * sin(an), py - sin(an) * 16 - i * 14 * cos(an)); g.lineTo(px - cos(an) * (70 + 40 * k) + i * 14 * sin(an), py - sin(an) * (70 + 40 * k) - i * 14 * cos(an)); } g.stroke();
    frame(g, px, py, an, function () { g.scale(S, S); wings(g, 1, 0); }); al(g, 1); return; }
  var b = (f - h) / (1 - h), q = out(u01(b / 0.12)), m = out(u01((b - 0.06) / 0.3)), hx = p.ox + d * 20, hy = p.oy - 4, a = b < 0.85 ? 1 : (1 - b) / 0.15;
  if (b < 0.3) { al(g, 1 - b / 0.3); tri(g, burstT(p.tx, p.ty, 12, 5, 36 * q, 0.5, 0), SW.w); g.strokeStyle = SW.b; g.lineWidth = 2.4; g.beginPath(); g.ellipse(p.tx, p.ty + 2, 46 * q, 18 * q, 0, 0, PI * 2); g.stroke(); }
  if (m < 1) { var px2 = p.tx + (hx - p.tx) * m, py2 = p.ty - 6 + (hy - p.ty + 6) * m - sin(PI * m) * 20; frame(g, px2, py2, d > 0 ? PI : 0, function () { g.scale(S, S); wings(g, a, m); }); }
  else {      // 접은 날개 방패: 아군 앞에 선 깃의 부채 (적 쪽으로 볼록)
    var sh = 0.5 + 0.5 * sin(time * 6);
    for (i = 0; i < 9; i++) { var an2 = -PI / 2 + (i - 4) * 0.2, L2 = 34 - Math.abs(i - 4) * 2.4, cx = hx, cy = hy - 6, tx = cx + d * cos(an2 + PI / 2) * 8 + d * 6, ty2 = cy + sin(an2) * L2 * (i < 4 ? 1 : 1);
      var ex = cx + d * (10 + 6 * cos((i - 4) * 0.35)), ey = cy + (i - 4) * 7.6; g.beginPath(); g.moveTo(cx - d * 2, cy + (i - 4) * 4); g.lineTo(ex + d * 4, ey - 3); g.lineTo(ex + d * 4, ey + 3); g.closePath(); al(g, a); g.fillStyle = i % 2 ? SW.s : '#a8b4c8'; g.fill(); g.strokeStyle = SW.k; g.lineWidth = 1.4; g.stroke(); }
    al(g, a * (0.25 + 0.2 * sh)); g.strokeStyle = SW.b; g.lineWidth = 3; g.beginPath(); g.arc(hx - d * 14, hy - 6, 40, d > 0 ? -0.9 : PI - 0.9, d > 0 ? 0.9 : PI + 0.9); g.stroke();
  }
  al(g, 1);
} });
X.kind('sam_shield', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 둘레의 푸른 막 (옅게, 금방 걷힌다)
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = (f < 0.6 ? 1 : (1 - f) / 0.4) * 0.6;
  al(g, a * 0.35); g.fillStyle = SW.b; g.beginPath(); g.arc(t[0], t[1] - 6, 12 * q, PI, PI * 2); g.fill(); al(g, a); g.strokeStyle = SW.w; g.lineWidth = 1.6; g.stroke(); al(g, 1);
} });
function sam(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sam', own: 1,
    cast: function (c) { var D = T0 + 0.6; con(c); c.dim(1.4).castPose(SW.l).sfx('leap').light(c.cx, c.cy, 30, SW.b, 0.4, T0); if (!c.calm) c.pose('rise', 0.2, 6); c.fx('sam_dive', { x: c.ux, y: c.uy, ox: c.ux * 16 + 8, oy: c.uy * 16 + 4, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, dr: dirOf(c), big: big, hit: T0 / 1.6, dur: 1.6 }); c.at(T0 * 0.4, function () { c.sfx('fallWhistle'); }); },
    beat: function (c) {
      var n = 0; c.boom('meteorHit').shake(big ? 0.42 : 0.28).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 44, SW.w, 0.7, 0.3); if (big) c.wash('#1a2a4a', 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [SW.s, SW.w, SW.r], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.45 }); }, 8);
      var V = c.V, me = c.u ? c.u.side : 'ally', id, w; for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || w.u.side !== me || n >= 6 || Math.abs(w.u.x - c.cx) + Math.abs(w.u.y - c.cy) > (big ? 3 : 2) + 2) continue; n++; c.fx('sam_shield', { x: w.x, y: w.y, tid: w.u.id, lx: w.x, ly: w.y, dur: 0.9 }); }
    } });
}
sam('w_sam', false); sam('w_sam_x', true);



var NM = { b: '#2a8ad8', d: '#0a3a6a', l: '#a8e8ff', w: '#f0fbff', g: '#3ac8a0' };
X.kind('namor_vortex', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 발밑에서 도는 큰 소용돌이 → 솟아 기둥이 되고 → (p.c 에) 무너져 덮친다
  var A = p.a1, C = p.c, sp = V.calmN ? 0 : time * 7, R = p.r, i, j, a = f < 0.88 ? 1 : (1 - f) / 0.12, rise = out(u01((f - A) / (C - A - 0.05))), cr = u01((f - C) / (1 - C)), H = 86 * rise * (1 - cr);
  var q = out(u01(f / A));
  g.save(); g.translate(x, y + 6); g.scale(1, 0.42);
  for (j = 0; j < 3; j++) { g.beginPath(); for (i = 0; i <= 20; i++) { var t = i / 20, an = sp + j * PI * 2 / 3 + t * 4.4, r = R * q * (1 - cr * 0.3) * (0.12 + 0.88 * t); g[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r); } al(g, a); g.strokeStyle = AQ.k; g.lineWidth = 9; g.stroke(); g.strokeStyle = j % 2 ? NM.b : NM.g; g.lineWidth = 6; g.stroke(); g.strokeStyle = NM.w; g.lineWidth = 1.4; g.stroke(); }
  g.restore();
  if (H > 2) {
    var n = 8, Lp = [], Rp = [];
    for (i = 0; i <= n; i++) { var t2 = i / n, w = (R * 0.32) * (1 - t2 * 0.55) + 3 * sin(t2 * 9 + sp); Lp.push([x - w + sin(t2 * 5 + sp) * 3, y + 4 - H * t2]); Rp.unshift([x + w + sin(t2 * 5 + sp) * 3, y + 4 - H * t2]); }
    pl(g, Lp.concat(Rp)); al(g, a); g.fillStyle = NM.b; g.fill(); g.strokeStyle = AQ.k; g.lineWidth = 2.4; g.stroke();
    g.strokeStyle = NM.l; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 4; i++) { var o = ((sp * 0.15 + i / 4) % 1); g.moveTo(x - R * 0.28 * (1 - o * 0.5), y + 4 - H * o); g.quadraticCurveTo(x, y + 4 - H * o - 6, x + R * 0.28 * (1 - o * 0.5), y + 4 - H * o - 10); } g.stroke();
    g.fillStyle = NM.w; foam(g, [[x - 6, y + 4 - H], [x + 2, y - H], [x + 8, y + 4 - H], [x - 2, y + 8 - H]], 4);
  }
  if (cr > 0) { var k2 = out(cr / 0.5), P = [];
    for (i = 0; i < 10; i++) { var an2 = i / 10 * PI * 2; P.push([x + cos(an2) * R * 1.1 * k2, y + 4 + sin(an2) * R * 0.46 * k2 - 30 * (1 - cr) * sin(PI * k2)]); }
    al(g, a * (1 - cr * 0.5)); g.strokeStyle = NM.b; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y + 4, R * 1.1 * k2, R * 0.46 * k2, 0, 0, PI * 2); g.stroke(); g.fillStyle = NM.w; foam(g, P, 5); }
  al(g, 1);
} });
function namor(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.namorx, desc: '물기둥을 두 번 솟구치고 큰 물의 고리로 덮쳐 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.namor, desc: '물기둥을 두 번 솟구쳐 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'namor', own: 1,
    cast: function (c) { var D = last(B) + 0.7; con(c); c.dim(D).castPose(NM.l).sfx('water').light(c.ux, c.uy, 30, NM.l, 0.5, B[0]); if (!c.calm) c.pose('rise', B[0], 4); c.fx('namor_vortex', { x: c.ux, y: c.uy, r: big ? 52 : 44, a1: B[0] / D, c: last(B) / D, dur: D }); },
    beat: function (c, i, L) {
      var fin = big && L;
      if (L) c.wash(NM.d, big ? 0.1 : 0.06, 0.7);
      c.boom(L ? 'water' : 'wind').shake(L ? (big ? 0.4 : 0.26) : 0.14).light(c.ux, c.uy, 46, NM.l, 0.6, 0.25);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [NM.l, NM.w, NM.b], c.lite ? 3 : 6, { spd: 50, up: 70, life: 0.55, grav: 170 }); }, 8);
    } });
}
U.km.namor = 1.1; U.km.namorx = 1.14;
namor('w_namor', false); namor('w_namor_x', true);



var SH = { k: '#1a1028', v: '#9a5aff', p: '#d8c0ff', w: '#f8f0ff', s: '#3a3048', m: '#6a5a88' };
function hexPath(g, x, y, r, sq) { g.moveTo(x + r, y); for (var i = 1; i <= 6; i++) g.lineTo(x + cos(i * PI / 3) * r, y + sin(i * PI / 3) * r * sq); }
X.kind('shuri_gaunt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 앞의 장갑 (앞이 +x): 손목 띠 · 손등 판 · 앞의 빛나는 구멍
  var a = f < 0.8 ? min(1, f / 0.12) : (1 - f) / 0.2, ch = u01(f / p.hit), S = p.sz;
  frame(g, x, y - 12, p.a, function () { g.translate(10, p.off || 0); g.scale(S, S * (cos(p.a) < 0 ? -1 : 1));
    three(g, a, SH.s, SH.k, function (m) { pl(g, [[-12, -6], [4, -8], [14, -6], [18, 0], [14, 6], [4, 8], [-12, 6]], m, 2, 0); });
    al(g, a); g.strokeStyle = SH.v; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-6, -6.6); g.lineTo(-6, 6.6); g.moveTo(-2, -7); g.lineTo(10, -5); g.moveTo(-2, 7); g.lineTo(10, 5); g.stroke();
    g.fillStyle = SH.v; g.beginPath(); g.arc(16, 0, 3 + 3 * ch, 0, PI * 2); g.fill(); g.fillStyle = SH.w; g.beginPath(); g.arc(16, 0, 1.4 + 2 * ch, 0, PI * 2); g.fill(); });
  al(g, 1);
} });
X.kind('shuri_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var Lb = p.len + 10, k = out(u01(f / 0.12)), a = f < 0.55 ? 1 : (1 - f) / 0.45, w = (p.big ? 10 : 7) * (1 - f * 0.4), i, fl = V.calmN ? 0 : time * 12;
  frame(g, x, y - 12, p.a, function () {
    g.translate(26, p.off || 0);
    three(g, a, SH.w, SH.v, function (m) { g.beginPath(); g.moveTo(0, -3 * m); g.lineTo(Lb * k, -w * m); g.lineTo(Lb * k + w * m, 0); g.lineTo(Lb * k, w * m); g.lineTo(0, 3 * m); g.closePath(); });
    g.strokeStyle = SH.p; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 5; i++) { var s = ((fl * 0.06 + i / 5) % 1) * Lb * k; hexPath(g, s, 0, w * 1.7, 1); } al(g, a * 0.8); g.stroke();
    al(g, a); tri(g, burstT(Lb * k, 0, 6, 3, w * 2.2, 1, fl), SH.p);
  });
  al(g, 1);
} });
function shuri(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.shurix, desc: '손등의 대포로 세 번 쏘고 마지막엔 두 손의 빛을 겹쳐 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.shuri, desc: '손등의 대포로 두 번 쏘아 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shuri', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(SH.v).sfx('charge'); c.fx('shuri_gaunt', { x: c.ux, y: c.uy, a: c.ang, sz: 1.2, hit: B[0] / (last(B) + 0.4), dur: last(B) + 0.4 }); if (big) c.fx('shuri_gaunt', { x: c.ux, y: c.uy, a: c.ang, sz: 1.1, off: 9, hit: B[0] / (last(B) + 0.4), dur: last(B) + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.fx('shuri_beam', { x: o[0], y: o[1], a: o[2], len: len, big: fin, dur: L ? 0.7 : 0.4 }); if (fin) c.fx('shuri_beam', { x: o[0], y: o[1], a: o[2], len: len, big: true, off: 9, dur: 0.7 });
      c.sfx(L ? 'thunder' : 'zap').shake(L ? (big ? 0.38 : 0.26) : 0.14).light(c.cx, c.cy, 40, SH.v, 0.7, 0.25); if (fin) c.stop(0.06).wash(SH.k, 0.1, 0.5);
      c.hits(function (tx, ty) { c.spray(tx, ty - 0.4, [SH.v, SH.p, SH.w], c.lite ? 3 : 6, o[2], 0.7, { spd: 100, up: 15, life: 0.4, size: 2 }); }, 8);
    } });
}
U.km.shuri = 1.09; U.km.shurix = 1.13;
shuri('w_shuri', false); shuri('w_shuri_x', true);



var NC = { k: '#1a1438', s: '#4a3a7a', l: '#9a8acc', t: '#2a2050', y: '#ffe08a', w: '#f0ecff' };
X.kind('kurt_puff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = out(f / 0.25), a = f < 0.35 ? 1 : max(0, (0.8 - f) / 0.45), i, S = p.sz;
  for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2 + p.ph, r = 6 * q * S; g.save(); g.translate(t[0] + cos(an) * r, t[1] - 10 + sin(an) * r * 0.7 - f * 8); three(g, a * 0.6, NC.s, NC.k, function (m) { blob(g, (4.5 + 2 * hs(i, p.sd)) * q * S * m, p.sd + i, i); }); g.restore(); }
  if (f < 0.55) { var k2 = out(f / 0.35); frame(g, t[0], t[1] - 6, p.ph, function () { g.scale(S, S); g.lineCap = 'round'; al(g, a); g.strokeStyle = NC.t; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-14, 6); g.quadraticCurveTo(-2, -16 * k2, 16 * k2, -6); g.stroke(); g.lineCap = 'butt'; var ex = 16 * k2, ey = -6; fp(g, [ex, ey - 4, ex + 7, ey, ex, ey + 4, ex + 2, ey], NC.t); }); }
  if (f > 0.15 && f < 0.6) for (i = 0; i < 2; i++) frame(g, t[0], t[1] - 10, (i ? 0.8 : -0.7) + p.ph * 0.2, function () { three(g, a, W, NC.l, function (m) { U.lens(g, -16 * S, 16 * S * out((f - 0.15) / 0.2), 2 * m); }); });
  al(g, a); g.fillStyle = NC.y; g.fillRect(t[0] - 4, t[1] - 13, 2, 1.4); g.fillRect(t[0] + 2, t[1] - 13, 2, 1.4);
  al(g, 1);
} });
function kurt(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.kurtx, desc: '연기 구름을 남기며 적 다섯 사이를 세 번 옮겨 다녀 기공 모두 210%. 7초 동안 느리게 하고 게이지를 25 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kurt, desc: '연기를 남기며 적 다섯 사이를 두 번 옮겨 다녀 기공 모두 160%. 5초 동안 느리게 한다. 유황 냄새가 난다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kurt', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(NC.l).sfx('blink').light(c.ux, c.uy, 22, NC.l, 0.4, B[0]); c.fx('kurt_puff', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, ph: 0, sz: 1, dur: 0.5 }); },
    beat: function (c, i, L) {
      var fin = big && L;
      c.hits(function (tx, ty, n, w) { c.fx('kurt_puff', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ph: n * 1.3 + i, sz: fin ? 1.4 : 1, dur: 0.6, d: n * 0.03 }); c.burst(tx, ty - 0.4, [NC.l, NC.w, NC.s], c.lite ? 2 : 3, { spd: 50, up: 30, life: 0.4 }); }, 5);
      c.sfx(L ? 'slash' : 'blink').shake(L ? 0.3 : 0.12).light(c.cx, c.cy, 34, NC.l, 0.5, 0.2); if (fin) c.boom('dark').stop(0.05).wash(NC.k, 0.1, 0.5);
    } });
}
U.km.kurt = 1.12; U.km.kurtx = 1.18;
kurt('w_kurt', false); kurt('w_kurt_x', true);



var SU = { b: '#7ac8ff', w: '#f0faff', p: '#c8e8ff', d: '#2a6aa8' };
X.kind('sue_bubble', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r * q, cx = t[0], cy = t[1] - 4, i;
  al(g, a * 0.18); g.fillStyle = SU.b; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill();
  al(g, a * 0.85); g.strokeStyle = SU.w; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.stroke();
  g.lineWidth = 1; g.strokeStyle = SU.p; g.beginPath(); for (i = 0; i < 3; i++) { var an = time * 1.5 + i * 2.1; g.moveTo(cx + cos(an) * R * 0.9, cy + sin(an) * R * 0.3); g.quadraticCurveTo(cx, cy - R * 0.2 * (i - 1), cx - cos(an) * R * 0.9, cy - sin(an) * R * 0.3); } g.stroke();
  al(g, a); g.fillStyle = W; g.beginPath(); g.ellipse(cx - R * 0.45, cy - R * 0.5, R * 0.18, R * 0.08, -0.6, 0, PI * 2); g.fill();
  var sw = u01((f - 0.05) / 0.35); if (sw > 0 && sw < 1) { al(g, a * (1 - sw)); g.strokeStyle = W; g.lineWidth = 2.4; g.beginPath(); g.arc(cx, cy, R, -PI / 2 - 0.4 + sw * PI * 2, -PI / 2 + 0.4 + sw * PI * 2); g.stroke(); }
  al(g, 1);
} });
function sue(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sue', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.3 : 1.1).castPose(SU.b).sfx('buff'); if (!c.calm) c.pose('rise', 0.3, 3); if (big) c.fx('sue_bubble', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, r: 40, dur: 1 }); },
    beat: function (c) {
      var V = c.V, me = c.u ? c.u.side : 'ally', id, w, n = 0;
      for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || w.u.side !== me || n >= (c.lite ? 4 : 8) || !V.onScreen(w.x, w.y)) continue; n++; c.fx('sue_bubble', { x: w.x, y: w.y, tid: w.u.id, lx: w.x, ly: w.y, r: 13, dur: 1.1, d: n * 0.05 }); }
      c.boom('holy').light(c.ux, c.uy, 50, SU.p, 0.5, 0.5); if (big) c.wash(SU.d, 0.06, 0.6);
    } });
}
sue('w_sue', false); sue('w_sue_x', true);



var RD = { b: '#2a5ac8', d: '#0e1e4a', l: '#8ab0ff', k: '#1a1a24', w: '#f0f4ff', s: '#e8b890' };
X.kind('reed_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, go = out(u01(f / (h * 0.6))), wr = u01((f - h * 0.6) / (h * 0.4)), sq = f > h ? 1 - 0.25 * sin(PI * u01((f - h) / 0.2)) : 1, a = f < h + 0.3 ? 1 : max(0, 1 - (f - h - 0.3) / 0.25), i, P = [], n = 24, dx = p.tx - x, dy = p.ty - 10 - (y - 14), D = Math.hypot(dx, dy) || 1, nx = -dy / D, ny = dx / D, R = 26 * sq;
  for (i = 0; i <= 14; i++) { var s = i / 14 * go; P.push([x + dx * s + nx * sin(s * 9 + p.ph) * 10 * (1 - s * 0.5), y - 14 + dy * s + ny * sin(s * 9 + p.ph) * 10 * (1 - s * 0.5)]); }
  if (wr > 0) for (i = 1; i <= n * wr; i++) { var an = p.ph + i / n * PI * 4.4, rr = R * (1 - i / n * 0.25); P.push([p.tx + cos(an) * rr, p.ty - 8 + sin(an) * rr * 0.42 - i * 0.6]); }
  if (P.length < 2) return;
  g.lineCap = 'round'; g.lineJoin = 'round'; [[RD.d, 8.6], [RD.b, 6], [RD.l, 1.4]].forEach(function (C, j) { al(g, a); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0] - (j === 2 ? 1.5 : 0), v[1] - (j === 2 ? 1.5 : 0)); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter';
  var e = P[P.length - 1]; al(g, a); g.fillStyle = RD.k; g.beginPath(); g.arc(e[0], e[1], 4.6, 0, PI * 2); g.fill(); g.fillStyle = '#3a3a44'; g.beginPath(); g.arc(e[0], e[1], 3.4, 0, PI * 2); g.fill();
  if (f > h && f < h + 0.3) { var q = u01((f - h) / 0.3); al(g, 1 - q); g.strokeStyle = RD.w; g.lineWidth = 2; g.beginPath(); g.ellipse(p.tx, p.ty - 6, (R + 10) * (1 - q * 0.4), (R + 10) * 0.42 * (1 - q * 0.4), 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function reed(sid, big) {      // 엔진이 0.4초 뒤에 떨어뜨린다 (fall): 그 순간에 팔이 조인다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'reed', own: 1,
    cast: function (c) { var D = T0 + 0.6; con(c); c.dim(D).castPose(RD.l).sfx('whirl').light(c.cx, c.cy, 30, RD.l, 0.4, T0); [0, 1].forEach(function (j) { if (j && !big) return; c.fx('reed_arm', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, ph: j * PI, hit: T0 / D, dur: D }); }); },
    beat: function (c) {
      c.boom('slam').shake(big ? 0.36 : 0.24).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 40, RD.l, 0.6, 0.3); if (big) c.wash(RD.d, 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [RD.l, RD.w, RD.b], c.lite ? 3 : 5, { spd: 50, up: 30, life: 0.45 }); }, 8);
    } });
}
reed('w_reed', false); reed('w_reed_x', true);



var GH = { k: '#141418', s: '#3a3a44', l: '#c8ccd8', c: '#3af0ff', m: '#ff3aa8', w: '#f4f6ff', g: '#8affc8' };
X.kind('ghost_phase', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸은 그리지 않는다: 줄을 따라 가로로 얇게 잘린 띠 아홉이 푸름 · 붉음으로 좌우로 어긋나며 지직거리다가, 끝에 한순간 맞춰지며 흰 줄이 번쩍
  var L = p.len + 16, n = p.lean ? 5 : 9, H = 64 * p.sz, fl = V.calmN ? 0 : Math.floor(time * 20), snap = u01((f - 0.72) / 0.06), a = f < 0.8 ? min(1, f / 0.08) : max(0, 1 - (f - 0.8) / 0.2), i, go = out(u01(f / 0.3));
  frame(g, x, y - 6, p.a, function () {
    for (i = 0; i < n; i++) { var by = -H / 2 + i * H / n, bh = H / n * 0.82, sh = (hs(i + fl, p.sd) - 0.5) * 30 * (1 - snap), w = L * go * (0.55 + 0.45 * hs(i * 3 + fl, 9)), x0 = 4 + hs(i, p.sd + 2) * 8;
      al(g, a * 0.6 * (1 - snap)); g.fillStyle = GH.c; g.fillRect(x0 + sh - 3, by, w, bh); g.fillStyle = GH.m; g.fillRect(x0 - sh + 3, by, w, bh);
      al(g, a * (0.5 + 0.3 * snap)); g.fillStyle = i % 2 ? GH.s : '#5a5a6a'; g.fillRect(x0 + sh * 0.3, by + bh * 0.25, w, bh * 0.5); }
    if (snap > 0) { var q = u01((f - 0.72) / 0.2); al(g, (1 - q)); g.fillStyle = W; g.fillRect(0, -2 - 4 * (1 - q), L, 4 + 8 * (1 - q)); g.fillStyle = GH.c; g.fillRect(0, -H / 2 - 2, L * (1 - q * 0.3), 1.4); g.fillStyle = GH.m; g.fillRect(0, H / 2, L * (1 - q * 0.3), 1.4); }
  });
  al(g, 1);
} });
X.kind('ghost_hex', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적마다 튀어나가는 흰 육각 조각
  var t = U.follow(V, p), q = out(f), a = 1 - f, i, j;
  g.beginPath(); for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2 + p.ph, r = 6 + 22 * q, cx = t[0] + cos(an) * r, cy = t[1] - 10 + sin(an) * r * 0.7, z = 3.6 * (1 - f * 0.5); g.moveTo(cx + z, cy); for (j = 1; j <= 6; j++) g.lineTo(cx + cos(j * PI / 3) * z, cy + sin(j * PI / 3) * z); }
  al(g, a); g.fillStyle = GH.w; g.fill(); g.strokeStyle = i % 2 ? GH.c : GH.m; g.lineWidth = 1; g.stroke(); al(g, 1);
} });
X.kind('ghost_drain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이에게서 쓴 이에게로 돌아오는 흰 기운
  var t = U.follow(V, p), i;
  for (i = 0; i < 4; i++) { var s = u01(f * 1.3 - i * 0.08); if (s <= 0 || s >= 1) continue; var e = s * s, px = t[0] + (p.ox - t[0]) * e, py = t[1] - 10 + (p.oy - 10 - t[1] + 10) * e - sin(PI * s) * 14; al(g, 1 - s * 0.5); g.fillStyle = i % 2 ? GH.g : GH.w; g.beginPath(); g.arc(px, py, 2.2, 0, PI * 2); g.fill(); }
  al(g, 1);
} });
function ghost(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.ghostx, desc: '깜빡이며 직선 5칸의 적을 세 번 몸째로 지나가 마법 모두 320%. 준 피해의 40%를 회복하고 8초 동안 느리게 하며 게이지를 30 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.ghost, desc: '깜빡이며 직선 5칸의 적을 두 번 몸째로 지나가 마법 모두 250%. 준 피해의 30%를 회복하고 6초 동안 느리게 한다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'ghost', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(GH.c).sfx('phase').light(c.ux, c.uy, 22, GH.c, 0.4, B[0]); if (!c.calm) c.ghost(0, 0, GH.c, 0.3, 0.5); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.fx('ghost_phase', { x: o[0], y: o[1], a: o[2], len: len, sz: fin ? 1.3 : 1, lean: c.lite, dur: 0.6 });
      c.sfx(L ? 'dark' : 'phase').shake(L ? (big ? 0.34 : 0.22) : 0.12).light(c.cx, c.cy, 36, GH.c, 0.5, 0.2); if (fin) c.stop(0.05).wash(GH.k, 0.1, 0.5);
      c.hits(function (tx, ty, n, w) { c.fx('ghost_hex', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ph: n + i, dur: 0.5, d: 0.05 }); if (L && n < 4) c.fx('ghost_drain', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: o[0] * 16 + 8, oy: o[1] * 16 + 4, dur: 0.7, d: 0.1 + n * 0.05 }); c.burst(tx, ty - 0.4, [GH.c, GH.m, GH.l], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 8);
    } });
}
U.km.ghost = 1.06; U.km.ghostx = 1.1;
ghost('w_ghost', false); ghost('w_ghost_x', true);

})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;

function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}

function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }

function aim(V, p, x, y) { var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2; return { a: Math.atan2(dy, dx), D: max(10, Math.sqrt(dx * dx + dy * dy)), t: t }; }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }

function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }

function face(c) { var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); return en ? (ex / en < c.ux ? -1 : 1) : c.s0; }      // 제 몸에 거는 기술: 적이 많은 쪽을 본다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }


var BN = { blue: '#2f5fae', bdk: '#101c3a', bhi: '#7aa8f0', gold: '#e8b848', gdk: '#6a4a10', steel: '#d8e0ec', sdk: '#2a3040', glow: '#a8d0ff' };
function kite(g, s) {      // 위가 둥글고 아래가 뾰족한 긴 방패 (테 · 몸 · 빛, 문양 없음)
  function P(m) { g.beginPath(); g.moveTo(-9 * s - m, -12 * s - m); g.quadraticCurveTo(0, -15 * s - m * 1.4, 9 * s + m, -12 * s - m); g.quadraticCurveTo(10 * s + m, 6 * s, 0, 20 * s + m * 1.6); g.quadraticCurveTo(-10 * s - m, 6 * s, -9 * s - m, -12 * s - m); g.fill(); }
  g.fillStyle = BN.gdk; P(2.4 * s); g.fillStyle = BN.gold; P(1.4 * s); g.fillStyle = BN.blue; P(0); g.fillStyle = BN.bhi; g.beginPath(); g.moveTo(-6 * s, -11 * s); g.quadraticCurveTo(-7 * s, 4 * s, -1 * s, 15 * s); g.lineTo(-3 * s, 2 * s); g.closePath(); g.fill();
}
X.kind('bri_oath', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), s = p.s, dn = out(u01(f / 0.16)), i, k, sw = u01((f - 0.2) / 0.3), fin = u01((f - 0.6) / 0.36), B = p.big ? 1.1 : 1;
  if (fin > 0) { g.globalAlpha = a * sin(PI * fin) * 0.45; g.save(); g.translate(x, y - 20 - 10 * out(fin)); kite(g, 3.2 * B * (0.8 + 0.2 * out(fin))); g.restore(); g.globalAlpha = a * sin(PI * fin) * 0.6; g.fillStyle = BN.glow; g.beginPath(); g.ellipse(x, y + 4, 40 * B + 30 * fin, (40 * B + 30 * fin) * 0.45, 0, 0, PI * 2); g.fill(); }      // 아군을 덮는 큰 방패의 빛
  g.globalAlpha = a; g.save(); g.translate(x + s * 14, y - 4 - 30 * (1 - dn)); kite(g, 1.5 * B); g.restore();      // 땅에 박는 방패
  if (dn >= 1 && f < 0.3) { g.globalAlpha = a * (1 - u01((f - 0.16) / 0.12)); g.strokeStyle = BN.steel; g.lineWidth = 2; g.beginPath(); g.ellipse(x + s * 14, y + 26, 24 * u01((f - 0.16) / 0.12) + 6, 6, 0, 0, PI * 2); g.stroke(); }
  if (sw > 0 && sw < 1) for (k = 0; k < 2; k++) { var e = u01(sw * 2 - k), R = (p.big ? 36 : 32) - k * 4; if (e <= 0 || e >= 1) continue;      // 둘레를 가르는 큰 칼 두 바퀴
    var a0 = -PI / 2 + e * PI * 2 * s; g.globalAlpha = a * (1 - e * 0.3);
    for (i = 0; i < 8; i++) { var an = a0 - s * i * 0.18; g.globalAlpha = a * (1 - i / 8) * 0.6; g.fillStyle = i ? BN.glow : W; frame(g, x, y - 8, an, function () { lens(g, R - 14 + i, R + 6 - i * 0.5, 3.4 - i * 0.3); g.fill(); }); }
    g.globalAlpha = a; frame(g, x, y - 8, a0, function () { g.fillStyle = BN.sdk; g.fillRect(4, -2.2, R + 4, 4.4); g.fillStyle = BN.steel; g.fillRect(5, -1.3, R + 2, 2.6); poly(g, [[R + 6, -2.2], [R + 12, 0], [R + 6, 2.2]]); g.fillStyle = BN.gold; g.fillRect(2, -5, 2.4, 10); }); }
  if (f >= 0.5 && f < 0.7) { g.globalAlpha = a * (1 - u01((f - 0.6) / 0.1)); g.save(); g.translate(x - s * 6, y - 8); g.fillStyle = BN.sdk; g.fillRect(-2.2, -34, 4.4, 34); g.fillStyle = BN.steel; g.fillRect(-1.3, -32, 2.6, 30); g.fillStyle = BN.gold; g.fillRect(-6, -2, 12, 3); g.fillRect(-1.4, 1, 2.8, 8); g.restore(); }      // 세운 칼
  g.globalAlpha = 1;
} });
function brienne(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'brienne', own: 1,
    cast: function (c) { cast0(c, BN.blue, 'sink', 0.3, 3); c.sfx('shieldSlam'); },
    beat: function (c) {
      c.fx('bri_oath', { x: c.ux, y: c.uy, s: face(c), big: big, dur: 1.8 });
      c.at(0.28, function () { c.boom('shieldSlam').shake(0.22).stop(0.05); });
      c.at(0.4, function () { c.sfx('whirl'); c.hits(function (x, y) { c.burst(x, y - 0.3, [BN.steel, W, BN.glow], 4, { spd: 70, up: 20, life: 0.35, size: 2 }); }, 6); }); c.at(0.66, function () { c.sfx('slash').shake(big ? 0.3 : 0.22).stop(0.05); });
      c.at(1.1, function () { c.boom('shieldUp').flash(BN.glow, 0.14).light(c.ux, c.uy, 44, BN.glow, 0.7, 0.5); c.who(true, function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 3, r: 13, w: 2, c: BN.glow, dur: 0.5 }); }, 8); });
    } });
}
brienne('w_brienne', false); brienne('w_brienne_x', true);


var DR = { d: '#160c05', b: '#4a2c18', h: '#7a5030', m: '#0e0703', rim: '#ff8a3a', sun: '#ffb04a', sun2: '#ffe08a', gold: '#e8b040', steel: '#e4e8f0', sdk: '#2a2420', dust: '#c8a878' };
function leg(g, x0, y0, a1, a2, L, s, C) { var kx = x0 + cos(a1) * L, ky = y0 + sin(a1) * L, hx = kx + cos(a2) * L, hy = ky + sin(a2) * L; band(g, [[x0, y0], [kx, ky], [hx, hy]], 2.4 * s, 1.3 * s, C.d, C.b, 0, g.globalAlpha); g.fillStyle = C.d; blob(g, hx, hy, 1.7 * s, 1.2 * s); g.fill(); }
function horse(g, s, C, rear, run, ext) {      // 옆모습(+x)의 말: 곡선으로 나눈 몸 · 목 · 머리 · 귀 · 갈기 · 꼬리 · 마디 있는 다리 넷 (rear 앞발 들기 · run 달리기 · ext 목과 앞다리를 뻗기)
  var L = 6 * s, r1 = sin(run), r2 = sin(run + PI);
  g.save(); g.translate(-10 * s, 4 * s); g.rotate(-rear * 0.65); g.translate(10 * s, -4 * s);
  band(g, [[-12 * s, -2 * s], [-18 * s, 0], [-21 * s, 6 * s + r1 * s]], 1.6 * s, 3 * s, C.d, C.m, 0, g.globalAlpha);
  leg(g, -10 * s, 3 * s, PI / 2 + 0.5 * ext + 0.4 * r1, PI / 2 + 0.3 * ext + 0.2 * r1, L, s, C); leg(g, 7 * s, 3 * s, PI / 2 - 0.8 * ext - rear * 1.6 + 0.4 * r2, PI / 2 - 0.2 * ext + rear * 0.8, L, s, C);
  g.fillStyle = C.d; blob(g, 0, 0, 14 * s, 7.2 * s); g.fill(); g.fillStyle = C.b; blob(g, 0, 0, 12.6 * s, 6 * s); g.fill(); g.fillStyle = C.h; blob(g, -1 * s, -2.6 * s, 9 * s, 2 * s); g.fill();
  var nx = 15 + ext * 5, ny = -14 + ext * 5; band(g, [[8 * s, -2 * s], [(11 + ext * 3) * s, (-8 + ext * 3) * s], [nx * s, ny * s]], 5 * s, 3.4 * s, C.d, C.b, C.h, g.globalAlpha);
  band(g, [[6 * s, -5 * s], [(9 + ext * 3) * s, (-11 + ext * 3) * s], [(nx - 1) * s, (ny - 2) * s]], 1.2 * s, 2 * s, C.d, C.m, 0, g.globalAlpha);      // 갈기
  g.save(); g.translate(nx * s, ny * s); g.rotate(0.5 + ext * 0.3); g.fillStyle = C.d; g.beginPath(); g.moveTo(-3 * s, -3.4 * s); g.quadraticCurveTo(4 * s, -4 * s, 9 * s, -1.6 * s); g.quadraticCurveTo(11 * s, 1 * s, 9 * s, 2.6 * s); g.quadraticCurveTo(2 * s, 3.6 * s, -3 * s, 3 * s); g.fill();
  g.fillStyle = C.b; g.beginPath(); g.moveTo(-2 * s, -2.4 * s); g.quadraticCurveTo(4 * s, -3 * s, 8.2 * s, -1 * s); g.quadraticCurveTo(9.6 * s, 0.8 * s, 8 * s, 1.6 * s); g.quadraticCurveTo(2 * s, 2.4 * s, -2 * s, 2 * s); g.fill(); g.fillStyle = C.d; poly(g, [[-1 * s, -3 * s], [0, -6.4 * s], [1.6 * s, -3 * s]]); blob(g, 2.4 * s, -1 * s, 0.8 * s, 0.7 * s); g.fill(); g.restore();
  leg(g, -8 * s, 4 * s, PI / 2 + 0.6 * ext + 0.4 * r2, PI / 2 + 0.4 * ext + 0.2 * r2, L, s, C); leg(g, 9 * s, 3 * s, PI / 2 - 0.9 * ext - rear * 1.8 + 0.4 * r1, PI / 2 - 0.3 * ext + rear * 0.9, L, s, C);
  g.restore();
}
function arakh(g, R, w, a) { [[DR.sdk, 1.3], [DR.gold, 1.1], [DR.steel, 0.85], [W, 0.3]].forEach(function (k) { g.globalAlpha = a; g.fillStyle = k[0]; g.beginPath(); g.arc(0, 0, R, -PI * 0.85, PI * 0.15); g.arc(0, -w * k[1] * 0.6, R - w * k[1], PI * 0.15, -PI * 0.85, true); g.closePath(); g.fill(); }); }      // 큰 초승달 칼자국
X.kind('dro_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), s = p.s, q = out(u01((f - 0.3) / 0.2)), rear = f < 0.12 ? out(f / 0.12) : f < 0.3 ? 1 : (1 - q) * 0.6, ra = a * (1 - u01((f - 0.58) / 0.08)), S = p.big ? 1.45 : 1.3, i, hold = f > 0.1 && f < 0.3, sun = u01((f - 0.06) / 0.08) * (1 - u01((f - 0.28) / 0.06)), Cs = { d: DR.d, b: '#24150a', h: '#3a2414', m: DR.m };
  if (sun > 0) { var sx = x + s * 18, sy = y - 26; [[DR.rim, 46, 0.35], [DR.sun, 36, 0.7], [DR.sun2, 26, 0.9]].forEach(function (k) { g.globalAlpha = a * sun * k[2]; g.fillStyle = k[0]; blob(g, sx, sy, k[1], k[1]); g.fill(); }); }      // 등진 해
  if (f < 0.3) { g.globalAlpha = a * 0.5; g.fillStyle = DR.dust; for (i = 0; i < 4; i++) { blob(g, x - s * (6 + i * 8), y + 8 - i, 5 + i * 2, 3 + i); g.fill(); } }
  for (i = 2; i >= 0; i--) { if (i && !(q > 0 && q < 1)) continue; var qi = u01(q - i * 0.12), gx = x + s * 16 * (1 - qi) + (t[0] - x - s * 16) * qi, gy = y - 2 + (t[1] - y) * qi - sin(PI * qi) * 26;
    g.save(); g.translate(gx, gy); if (s < 0) g.scale(-1, 1); g.globalAlpha = ra * (i ? 0.25 : hold ? 0.9 : 0.6); g.save(); g.scale(1.06, 1.06); horse(g, S, { d: DR.rim, b: DR.rim, h: DR.rim, m: DR.rim }, rear, f * 30, q > 0 && q < 1 ? 1 : 0); g.restore();
    g.globalAlpha = ra * (i ? 0.3 : 1); horse(g, S, hold ? Cs : DR, rear, f * 30, q > 0 && q < 1 ? 1 : 0);
    g.fillStyle = DR.d; g.save(); g.rotate(-rear * 0.65); poly(g, [[-3 * S, -5 * S], [3 * S, -5 * S], [2 * S, -15 * S], [-3 * S, -15 * S]]); blob(g, 0, -18 * S, 3 * S, 3.2 * S); g.fill(); band(g, [[-2 * S, -18 * S], [-6 * S, -12 * S], [-8 * S, -4 * S]], 1.2 * S, 0.8 * S, DR.d, DR.d, 0, g.globalAlpha);      // 탄 이의 그림자와 휜 칼
    g.translate(2 * S, -14 * S); g.rotate(-1.2); g.fillRect(0, -0.8 * S, 6 * S, 1.6 * S); g.beginPath(); g.arc(12 * S, 3 * S, 7 * S, -PI * 0.8, -PI * 0.1); g.arc(12 * S, 5 * S, 6 * S, -PI * 0.15, -PI * 0.85, true); g.fill(); g.restore(); g.restore(); }
  var e = u01((f - 0.56) / 0.14), fa = 1 - u01((f - 0.84) / 0.16); if (e > 0) { var Ra = (p.big ? 74 : 66) * (0.6 + 0.4 * out(e)); g.save(); g.translate(t[0], t[1] - 8); g.rotate(s * (0.3 + e * 0.4)); if (s < 0) g.scale(-1, 1); g.translate(-Ra * cos(-0.35 * PI) + 6, -Ra * sin(-0.35 * PI) - 6); arakh(g, Ra, p.big ? 15 : 13, a * fa); g.restore(); }      // 칼자국의 가운데가 맞은 이를 지나간다
  g.globalAlpha = 1;
} });
function drogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'drogo', own: 1,
    cast: function (c) { cast0(c, DR.rim, 'back', 0.2, 4); c.sfx('charge'); var T = tgt(c); c.fx('dro_ride', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, dur: 1.8 }); c.at(0.2, function () { c.sfx('shout'); }); },
    beat: function (c) {
      var T = tgt(c);
      c.at(0.6, function () { c.boom('punch').shake(0.24).stop(0.05).light(T.x, T.y, 30, DR.rim, 0.6, 0.2); c.burst(T.x, T.y, [DR.dust, DR.b], 6, { spd: 60, up: 40, life: 0.5, grav: 140, size: 2 }); });
      c.at(1.05, function () { c.boom('slash').sfx('crit').shake(big ? 0.42 : 0.32).stop(0.08).flash(DR.gold, 0.18).light(T.x, T.y - 0.5, 48, DR.gold, 0.85, 0.3); });
    } });
}
drogo('w_drogo', false); drogo('w_drogo_x', true);


var OB = { gn: '#3aa84a', gdk: '#0b3418', ghi: '#a8f070', belly: '#e8d890', eye: '#ffd24a', shaft: '#8a5a2a', tip: '#e8ecf4', poi: '#7aff6a', fang: '#ffffff', mouth: '#c8385a', tongue: '#ff4a6a' };
function vhead(g, s, op) {      // 옆모습의 독사 머리: 위아래 턱의 곡선 · 입 안 · 송곳니 둘 · 갈라진 혀 · 눈
  function jaw(sg, w) { g.beginPath(); g.moveTo(-2 * s, -sg * 4 * s); g.quadraticCurveTo(10 * s, -sg * (7 + w) * s, 22 * s, -sg * 2 * s); g.quadraticCurveTo(23 * s, sg * 0.6 * s, 20 * s, sg * 1 * s); g.quadraticCurveTo(9 * s, sg * 1.4 * s, -2 * s, sg * 2 * s); g.closePath(); g.fill(); }
  g.fillStyle = OB.mouth; poly(g, [[0, 0], [cos(-op * 0.5) * 20 * s, sin(-op * 0.5) * 20 * s], [cos(op * 0.5) * 18 * s, sin(op * 0.5) * 18 * s]]);
  band(g, [[2 * s, 0], [14 * s, sin(f0) * 2 * s], [24 * s, -1 * s]], 0.8 * s, 0.6 * s, OB.tongue, OB.tongue, 0, g.globalAlpha); g.fillStyle = OB.tongue; poly(g, [[23 * s, -1 * s], [28 * s, -3.6 * s], [25 * s, -0.6 * s], [28 * s, 2 * s]]);
  g.save(); g.rotate(op * 0.5); g.fillStyle = OB.gdk; g.save(); g.scale(1.1, 1.3); jaw(-1, 1); g.restore(); g.fillStyle = OB.belly; jaw(-1, 1); g.fillStyle = OB.gdk; g.fillRect(0, 1.4 * s, 18 * s, 0.6 * s); g.restore();      // 아래턱
  g.save(); g.rotate(-op * 0.5); g.fillStyle = OB.gdk; g.save(); g.scale(1.08, 1.2); jaw(1, 3); g.restore(); g.fillStyle = OB.gn; jaw(1, 3); g.fillStyle = OB.ghi; blob(g, 8 * s, -6 * s, 6 * s, 1.3 * s); g.fill();      // 위턱
  g.fillStyle = OB.fang; [16, 12].forEach(function (fx) { poly(g, [[fx * s, 0.6 * s], [(fx + 1.4) * s, 7 * s], [(fx + 2.4) * s, 0.6 * s]]); });
  g.fillStyle = OB.eye; blob(g, 5 * s, -5 * s, 2.4 * s, 1.8 * s); g.fill(); g.fillStyle = K; g.fillRect(4.6 * s, -6.6 * s, 0.9 * s, 3.2 * s); g.restore();
  g.fillStyle = OB.gdk; blob(g, -3 * s, 0, 6.4 * s, 6 * s); g.fill(); g.fillStyle = OB.gn; blob(g, -3 * s, 0, 5.2 * s, 4.8 * s); g.fill();
}
var f0 = 0;
X.kind('obe_viper', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), L = p.len, i, fin = u01((f - 0.5) / 0.24), fa = 1 - u01((f - 0.86) / 0.14), Bs = p.big ? 1.15 : 1; f0 = f * 40;
  frame(g, x, y - 8, p.a, function () {
    if (f < 0.22) { var sp = f * 40; for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.25 : 1); g.save(); g.translate(8, -6); g.rotate(sp - i * 0.5); g.fillStyle = K; g.fillRect(-20, -1.3, 40, 2.6); g.fillStyle = OB.shaft; g.fillRect(-19, -0.6, 38, 1.2); g.fillStyle = OB.tip; poly(g, [[20, -2.6], [28, 0], [20, 2.6]]); g.restore(); } }      // 원반처럼 도는 창
    if (f >= 0.2 && f < 0.5) { var q = ((f - 0.2) * 9) % 1, ext = L * (0.3 + 0.7 * u01((f - 0.2) / 0.3)) * sin(PI * q);      // 쉴 새 없는 찌르기
      g.globalAlpha = a; g.fillStyle = K; g.fillRect(ext - 34, -1.3, 34, 2.6); g.fillStyle = OB.shaft; g.fillRect(ext - 33, -0.6, 33, 1.2); g.fillStyle = K; poly(g, [[ext - 1, -3.6], [ext + 10, 0], [ext - 1, 3.6]]); g.fillStyle = OB.tip; poly(g, [[ext, -2.4], [ext + 8, 0], [ext, 2.4]]);
      for (i = 0; i < 6; i++) { var d = (i / 6) * L, h = ((f * 3 + i * 0.37) % 1); g.globalAlpha = a * (1 - h); g.fillStyle = OB.poi; blob(g, d, h * 10, 1.8, 2.4); g.fill(); } }
    if (fin > 0) { var P = [], n = 18, hd = L * out(fin), lift = out(u01((f - 0.62) / 0.12)), op = lift * 1.25;      // 똬리를 풀며 솟는 굵은 독사
      if (fin < 1) { g.globalAlpha = a * (1 - fin); g.strokeStyle = OB.gdk; g.lineWidth = 12 * Bs; g.beginPath(); g.ellipse(0, 4, 14 * (1 - fin) + 4, 6 * (1 - fin) + 2, 0, 0, PI * 2); g.stroke(); g.strokeStyle = OB.gn; g.lineWidth = 9 * Bs; g.stroke(); }
      for (i = 0; i <= n; i++) { var u = i / n, ux = u * hd; P.push([ux, sin(ux * 0.1 - f * 8) * 8 * (1 - u) - Math.pow(u, 3) * lift * 30]); }
      band(g, P, 3 * Bs, 13 * Bs, OB.gdk, OB.gn, OB.ghi, a * fa); g.fillStyle = OB.gdk; for (i = 2; i < n - 1; i += 2) { g.globalAlpha = a * fa; poly(g, [[P[i][0] - 2.4, P[i][1]], [P[i][0], P[i][1] - 2 * Bs], [P[i][0] + 2.4, P[i][1]], [P[i][0], P[i][1] + 2 * Bs]]); }
      var H = P[n], Hp = P[n - 1]; g.globalAlpha = a * fa; g.save(); g.translate(H[0] + 2, H[1]); g.rotate(Math.atan2(H[1] - Hp[1], H[0] - Hp[0]) * 0.5 - lift * 0.15); vhead(g, (p.big ? 1.45 : 1.3), op); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function oberyn(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16 + 8;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'oberyn', own: 1,
    cast: function (c) { cast0(c, OB.gn, 'back', 0.2, 3); c.sfx('whirl'); c.fx('obe_viper', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('slash').shake(0.2).stop(0.04); c.hits(function (x, y) { c.burst(x, y - 0.3, [OB.poi, OB.ghi, W], 3, { spd: 60, up: 20, life: 0.4, size: 2 }); }, 6);
      for (var i = 0; i < 4; i++) c.at(0.05 + i * 0.12, function () { c.sfx('slash'); });
      c.at(1.15, function () { c.boom('poison').shake(big ? 0.34 : 0.26).stop(0.06).flash(OB.gn, 0.14); c.hits(function (x, y) { c.burst(x, y - 0.4, [OB.poi, OB.gn, OB.gdk], 4, { spd: 30, up: 24, life: 0.6, size: 2 }); }, 6); });
    } });
}
oberyn('w_oberyn', false); oberyn('w_oberyn_x', true);


var FR = { gold: '#ffc83a', gdk: '#6a3e06', ghi: '#fff4c0', fire: '#ff6a2a', ash: '#3a3a44', smoke: '#1a1028' };
X.kind('fro_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.12), i, ash = out(u01(f / 0.2)) * (1 - u01((f - 0.86) / 0.14)), dn = u01((f - 0.12) / 0.56), hit = u01((f - 0.68) / 0.3), R = p.big ? 28 : 24, cy = y - 70 * (1 - out(dn)) - 4, spin = V.calmN ? 0.4 : f * 7, tl = 0.18 + 0.32 * Math.abs(cos(spin));
  g.globalAlpha = 0.5 * ash; g.fillStyle = FR.ash; g.fillRect(x - 260, y - 200, 520, 400);      // 잿빛으로 가라앉는 화면
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var an = hs(i, p.sd) * PI * 2 + f * 2, d = 40 + hs(i + 3, p.sd) * 40 - dn * 20; g.globalAlpha = a * 0.35 * (1 - hit); g.fillStyle = FR.smoke; blob(g, x + cos(an) * d, cy + sin(an) * d * 0.5, 10, 7); g.fill(); }
  if (hit > 0) for (i = 0; i < 3; i++) { var q = u01(hit * 1.4 - i * 0.18); if (q <= 0 || q >= 1) continue; var Rr = R + q * 110; g.globalAlpha = a * (1 - q); g.strokeStyle = FR.gdk; g.lineWidth = 7 * (1 - q) + 2; g.beginPath(); g.ellipse(x, y + 2, Rr, Rr * 0.4, 0, 0, PI * 2); g.stroke(); g.strokeStyle = FR.gold; g.lineWidth = 4 * (1 - q) + 1; g.stroke(); g.strokeStyle = FR.ghi; g.lineWidth = 1.2; g.stroke(); }      // 땅에 닿아 번지는 금빛 고리
  var ra = a * (1 - u01((f - 0.88) / 0.12)); g.globalAlpha = ra * 0.3; g.fillStyle = FR.fire; g.beginPath(); g.ellipse(x, cy, R + 10, (R + 10) * tl + 5, 0, 0, PI * 2); g.fill();
  [[FR.gdk, 9], [FR.gold, 6.4]].forEach(function (k) { g.globalAlpha = ra; g.strokeStyle = k[0]; g.lineWidth = k[1]; g.beginPath(); g.ellipse(x, cy, R, R * tl, 0, 0, PI * 2); g.stroke(); });      // 천천히 도는 큰 반지
  g.globalAlpha = ra * (0.6 + 0.4 * sin(f * 20)); g.strokeStyle = FR.fire; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, cy + 1, R - 2.6, (R - 2.6) * tl, 0, 0.2, PI - 0.2); g.stroke();      // 안쪽의 불빛 띠
  g.globalAlpha = ra; g.strokeStyle = FR.ghi; g.lineWidth = 1.8; g.beginPath(); g.ellipse(x, cy - 1.6, R, R * tl, 0, PI * 1.1, PI * 1.85); g.stroke();
  g.fillStyle = FR.ghi; for (i = 0; i < 3; i++) frame(g, x + cos(spin + i * 2.1) * R, cy + sin(spin + i * 2.1) * R * tl, i, function () { lens(g, -4, 4, 1); g.fill(); });
  g.globalAlpha = 1;
} });
function frodo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frodo', own: 1,
    cast: function (c) { cast0(c, FR.gold, 'sink', 0.3, 2); c.sfx('dark'); c.fx('fro_ring', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: 2 }); },
    beat: function (c) {
      c.boom('dark').shake(0.16); c.hits(function (x, y) { c.burst(x, y - 0.3, [FR.smoke, FR.gold], 3, { spd: 40, up: 20, life: 0.5, size: 2 }); }, 6);
      c.at(1.05, function () { c.boom('quakeHit').sfx('star').shake(big ? 0.34 : 0.26).flash(FR.gold, 0.18).light(c.o[0], c.o[1], 48, FR.gold, 0.8, 0.5); });
    } });
}
frodo('w_frodo', false); frodo('w_frodo_x', true);


var GM = { steel: '#dce4f0', sdk: '#1e2430', shi: '#ffffff', gn: '#5ad48a', neb: '#2a0e4a', pink: '#ff6ad0', cyan: '#6ae0ff', gold: '#ffd24a' };
X.kind('gam_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), s = p.s, i, un = out(u01(f / 0.16)), fin = u01((f - 0.56) / 0.18), fa = 1 - u01((f - 0.84) / 0.16), B = p.big ? 1.15 : 1;
  if (f < 0.5) { g.globalAlpha = a * (1 - u01((f - 0.42) / 0.08)); frame(g, x + s * 6, y - 14, s > 0 ? -0.9 : PI + 0.9, function () { g.fillStyle = GM.sdk; g.fillRect(-8, -1.6, 9, 3.2);      // 마디마디 펼쳐지는 칼
      for (i = 0; i < 3; i++) { var e = u01(un * 3 - i); if (e <= 0) continue; g.save(); g.translate(1 + i * 11, 0); g.rotate((1 - e) * (i % 2 ? 2.6 : -2.6)); g.fillStyle = GM.sdk; poly(g, [[0, -3], [11, -2.4], [11, 2.4], [0, 3]]); g.fillStyle = GM.steel; poly(g, [[0.6, -2], [10.6, -1.6], [10.6, 1], [0.6, 1.2]]); if (i === 2) { g.fillStyle = GM.sdk; poly(g, [[11, -2.4], [17, 0], [11, 2.4]]); g.fillStyle = GM.steel; poly(g, [[11, -1.6], [15.4, 0], [11, 1]]); } g.restore(); } }); }
  if (f > 0.18 && f < 0.5) for (i = 0; i < 3; i++) { var q = u01((f - 0.18 - i * 0.08) / 0.1); if (q <= 0 || q >= 1) continue;      // 세 번 엇갈려 베기
    g.globalAlpha = a * sin(PI * q); frame(g, t[0], t[1] - 10, [0.7, -0.7, 0.1][i] + (s < 0 ? PI : 0), function () { g.fillStyle = GM.gn; lens(g, -26 + 52 * q - 18, -26 + 52 * q + 8, 4.2); g.fill(); g.fillStyle = W; lens(g, -26 + 52 * q - 14, -26 + 52 * q + 6, 1.6); g.fill(); }); }
  if (fin > 0) { var Lh = 120 * out(fin), an = s > 0 ? -0.5 : PI + 0.5, w = 13 * B;      // 별빛 하늘이 열리는 칼자국
    frame(g, t[0], t[1] - 12, an, function () { g.globalAlpha = a * fa * 0.45; g.fillStyle = GM.pink; lens(g, -Lh, Lh, w * 1.5); g.fill(); g.globalAlpha = a * fa; g.fillStyle = GM.sdk; lens(g, -Lh, Lh, w * 1.08); g.fill(); g.fillStyle = GM.neb; lens(g, -Lh, Lh, w); g.fill(); g.fillStyle = GM.pink; g.globalAlpha = a * fa * 0.6; lens(g, -Lh * 0.7, Lh * 0.5, w * 0.5); g.fill(); g.fillStyle = GM.cyan; g.globalAlpha = a * fa * 0.5; lens(g, -Lh * 0.3, Lh * 0.8, w * 0.3); g.fill();
      g.globalAlpha = a * fa; for (i = 0; i < (p.lean ? 6 : 16); i++) { var sx = (hs(i, p.sd) - 0.5) * 2 * Lh * 0.85, sy = (hs(i + 4, p.sd) - 0.5) * w * 1.2 * (1 - Math.abs(sx) / Lh), r = 0.8 + hs(i + 8, p.sd) * 1.8; g.fillStyle = i % 4 ? W : GM.gold; g.fillRect(sx - r, sy - 0.4, r * 2, 0.8); g.fillRect(sx - 0.4, sy - r, 0.8, r * 2); }
      g.fillStyle = W; lens(g, -Lh, Lh, 1.2); g.fill(); }); }
  g.globalAlpha = 1;
} });
function gamora(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gamora', own: 1,
    cast: function (c) { cast0(c, GM.gn, 'back', 0.2, 3); c.sfx('sword'); var T = tgt(c); c.fx('gam_blade', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      var T = tgt(c);
      c.boom('slash').shake(0.2).stop(0.04); [0.12, 0.26].forEach(function (d) { c.at(d, function () { c.sfx('slash'); }); });
      c.at(0.72, function () { c.boom('crit').sfx('star').shake(big ? 0.38 : 0.28).stop(0.08).flash(GM.pink, 0.16).light(T.x, T.y - 0.5, 44, GM.pink, 0.8, 0.4); });
    } });
}
gamora('w_gamora', false); gamora('w_gamora_x', true);


var HG = { body: '#2a2e3a', bhi: '#8a94a8', chrome: '#dce4f0', side: '#4a5a3a', shi: '#7a8a5a', tire: '#14141a', lamp: '#fff2a0', smoke: '#c8c4bc', sdk: '#6a6660', gold: '#ffd24a', pink: '#ff7ad0', sh: '#2a1e18' };
function bike(g, s, rise) {      // 옆모습(+x)의 오토바이와 옆 수레, 큰 사람의 그림자 (얼굴 없음)
  g.save(); g.rotate(-rise * 0.35);
  [[-11, 6], [11, 6]].forEach(function (w) { g.fillStyle = HG.tire; blob(g, w[0] * s, w[1] * s, 5.6 * s, 5.6 * s); g.fill(); g.fillStyle = HG.chrome; blob(g, w[0] * s, w[1] * s, 2.8 * s, 2.8 * s); g.fill(); g.fillStyle = HG.tire; blob(g, w[0] * s, w[1] * s, 1.2 * s, 1.2 * s); g.fill(); });
  g.fillStyle = HG.side; blob(g, -4 * s, 3 * s, 10 * s, 4.4 * s); g.fill(); g.fillStyle = HG.shi; blob(g, -5 * s, 1.6 * s, 7 * s, 1.6 * s); g.fill();      // 옆 수레
  g.fillStyle = HG.body; poly(g, [[-12 * s, 1 * s], [8 * s, -2 * s], [13 * s, 3 * s], [-8 * s, 5 * s]]); g.fillStyle = HG.bhi; poly(g, [[-6 * s, -1 * s], [6 * s, -2.6 * s], [8 * s, -0.6 * s], [-4 * s, 1 * s]]);
  g.fillStyle = HG.chrome; g.fillRect(8 * s, -8 * s, 1.4 * s, 8 * s); g.fillRect(6 * s, -9 * s, 6 * s, 1.2 * s); g.fillStyle = HG.lamp; blob(g, 13 * s, -3 * s, 2 * s, 2 * s); g.fill(); g.fillStyle = HG.chrome; g.fillRect(-15 * s, 3 * s, 6 * s, 1.6 * s);
  band(g, [[-4 * s, -12 * s], [-12 * s, -8 * s], [-17 * s, -3 * s]], 3 * s, 5 * s, HG.sh, HG.sh, 0, g.globalAlpha); g.fillStyle = HG.sh; poly(g, [[-7 * s, -2 * s], [5 * s, -2 * s], [6 * s, -14 * s], [-7 * s, -15 * s]]); blob(g, -1 * s, -13 * s, 7.6 * s, 5 * s); g.fill();
  var P = [], k; for (k = 0; k < 14; k++) { var an = k * PI / 7, r = (k % 2 ? 7.4 : 5.6) * s; P.push([1 * s + cos(an) * r, -21 * s + sin(an) * r * 0.9]); } poly(g, P); band(g, [[3 * s, -12 * s], [8 * s, -8 * s], [10 * s, -9 * s]], 2.2 * s, 1.8 * s, HG.sh, HG.sh, 0, g.globalAlpha)      // 큰 몸과 덥수룩한 머리의 그림자
  g.restore();
}
X.kind('hag_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.16) / 0.3)) * 0.8, px = x + c * p.len * q, py = y - 6 + sn * p.len * q - 8 * sin(PI * q), s = c < -0.1 ? -1 : 1, rise = u01((f - 0.46) / 0.08) * (1 - u01((f - 0.6) / 0.1)), S = p.big ? 1.6 : 1.45, fin = u01((f - 0.56) / 0.36), i;
  for (i = 0; i < (p.lean ? 4 : 10); i++) { var u = u01(q - i * 0.05); if (u <= 0 || q >= 1 && i > 6) continue; var sx = x + c * p.len * u, sy = y - 6 + sn * p.len * u, h = u01((f - 0.16 - i * 0.02) * 3);      // 연기 자취와 떨어지는 골드
    g.globalAlpha = a * 0.5 * (1 - h * 0.6); g.fillStyle = HG.smoke; blob(g, sx - c * 14 * s, sy + 2 - h * 6, 4 + h * 6, 3 + h * 4); g.fill(); if (i % 3 === 0) { g.globalAlpha = a * (1 - h); g.fillStyle = HG.gold; blob(g, sx, sy - 4 + h * 14, 2, 2); g.fill(); } }
  if (f < 0.3) { g.globalAlpha = a * 0.5 * sin(PI * u01(f / 0.3)); g.fillStyle = HG.lamp; frame(g, px + s * 18, py - 4, s > 0 ? 0 : PI, function () { g.beginPath(); g.moveTo(0, 0); g.lineTo(60, -14); g.lineTo(60, 14); g.closePath(); g.fill(); }); }      // 앞불
  if (fin > 0) for (i = 0; i < (p.lean ? 4 : 9); i++) { var an = (i / 9) * PI * 2, d = out(fin) * (18 + hs(i, p.sd) * 24), r = (8 + hs(i + 3, p.sd) * 8) * (0.6 + fin); g.globalAlpha = a * (1 - fin) * 0.9; g.fillStyle = HG.sdk; blob(g, px + cos(an) * d, py - 6 + sin(an) * d * 0.6 - fin * 10, r + 1.4, r * 0.8 + 1.4); g.fill(); g.fillStyle = HG.smoke; blob(g, px + cos(an) * d - 1, py - 7 + sin(an) * d * 0.6 - fin * 10, r, r * 0.8); g.fill(); }      // 큰 연기 구름
  if (fin > 0 && p.big) for (i = 0; i < 8; i++) { var an2 = hs(i + 9, p.sd) * PI * 2, d2 = out(fin) * 50; g.globalAlpha = a * (1 - fin); g.fillStyle = HG.pink; frame(g, px + cos(an2) * d2, py - 10 + sin(an2) * d2 * 0.6, an2, function () { lens(g, -6, 6, 1.6); g.fill(); }); }
  g.globalAlpha = a * (1 - u01((f - 0.7) / 0.14)); g.save(); g.translate(px, py); if (s < 0) g.scale(-1, 1); bike(g, S, rise); g.restore();
  g.globalAlpha = 1;
} });
function hagrid(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'hagrid', own: 1,
    cast: function (c) { cast0(c, HG.lamp, 'back', 0.2, 3); c.sfx('charge'); c.fx('hag_ride', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('quakeHit').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [HG.smoke, HG.gold, HG.chrome], 4, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6);
      c.at(0.2, function () { c.sfx('coinTick'); }); c.at(0.75, function () { c.sfx('coinLand'); });
      c.at(1.02, function () { c.boom('boom').shake(big ? 0.34 : 0.26).flash(big ? HG.pink : HG.smoke, 0.12); });
    } });
}
hagrid('w_hagrid', false); hagrid('w_hagrid_x', true);


var OK = { shaft: '#5a6070', shi: '#c8d4e8', sdk: '#14161e', tip: '#e8f0ff', vib: '#9a6aff', vhi: '#e0d0ff', red: '#c8241e', wrap: '#7a1a14', dust: '#c8a878' };
function vspear(g, L) {      // +x 로 누운 비브라늄 창: 감은 손잡이 · 쇠 자루 · 잎 모양 날 (세 겹)
  g.fillStyle = OK.sdk; g.fillRect(-L / 2, -1.6, L, 3.2); g.fillStyle = OK.shaft; g.fillRect(-L / 2 + 0.6, -0.9, L - 1.2, 1.8); g.fillStyle = OK.shi; g.fillRect(-L / 2 + 1, -0.9, L - 2, 0.6);
  g.fillStyle = OK.wrap; g.fillRect(-6, -2, 12, 4); g.fillStyle = OK.red; for (var i = 0; i < 4; i++) g.fillRect(-5 + i * 3, -2, 1.4, 4);
  g.fillStyle = OK.sdk; poly(g, [[L / 2 - 2, -4.4], [L / 2 + 16, 0], [L / 2 - 2, 4.4], [L / 2 + 1, 0]]); g.fillStyle = OK.tip; poly(g, [[L / 2 - 0.6, -3.2], [L / 2 + 13, 0], [L / 2 - 0.6, 3.2], [L / 2 + 1.6, 0]]); g.fillStyle = OK.vhi; g.fillRect(L / 2 + 1, -0.4, 9, 0.8);
}
X.kind('oko_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.16) / 0.24)), px = x + c * p.len * q, py = y - 8 + sn * p.len * q, fin = u01((f - 0.5) / 0.4), L = p.big ? 46 : 40, i, k; q *= 0.72; px = x + c * p.len * q; py = y - 8 + sn * p.len * q;
  if (q > 0) { g.globalAlpha = a * (1 - u01((f - 0.45) / 0.3)) * 0.6; frame(g, x, y - 8, p.a, function () { g.fillStyle = OK.vib; lens(g, 0, p.len * q / 0.72 + 10, 6); g.fill(); g.fillStyle = OK.vhi; lens(g, p.len * q * 0.3, p.len * q + 8, 2); g.fill(); }); }      // 보랏빛 자취
  if (fin <= 0) { g.globalAlpha = a; frame(g, px, py, f < 0.16 ? p.a + (1 - out(f / 0.16)) * PI * 2 : p.a, function () { vspear(g, L); }); }
  else { var up = out(u01(fin / 0.2)), sx = x + c * p.len * 0.72, sy = y + 4 + sn * p.len * 0.72;      // 땅에 세워 박은 창과 보랏빛 울림
    for (k = 0; k < 3; k++) { var r = u01(fin * 1.2 - k * 0.15); if (r <= 0 || r >= 1) continue; var R = 10 + r * (p.big ? 76 : 64); g.globalAlpha = a * (1 - r) * 0.3; g.fillStyle = OK.vib; g.beginPath(); g.ellipse(sx, sy, R, R * 0.45, 0, 0, PI * 2); g.fill(); g.globalAlpha = a * (1 - r); g.strokeStyle = OK.vib; g.lineWidth = 4; g.stroke(); g.strokeStyle = OK.vhi; g.lineWidth = 1.4; g.stroke(); }
    g.globalAlpha = a * (1 - u01((fin - 0.8) / 0.2)); g.save(); g.translate(sx, sy - 22 * up); g.rotate(-PI / 2); vspear(g, L); g.restore();
    g.strokeStyle = OK.sdk; g.lineWidth = 1.4; for (i = 0; i < 6; i++) { var an = i * PI / 3 + 0.3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + cos(an) * 18 * up, sy + sin(an) * 8 * up); g.stroke(); } }
  g.globalAlpha = 1;
} });
function okoye(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'okoye', own: 1,
    cast: function (c) { cast0(c, OK.vib, 'back', 0.2, 3); c.sfx('whirl'); c.fx('oko_spear', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, OK.vib, 0.4, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [OK.vib, OK.vhi, W], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6);
      c.at(0.95, function () { c.boom('shieldSlam').sfx('quakeHit').shake(big ? 0.38 : 0.28).stop(0.07).flash(OK.vib, 0.15); });
    } });
}
okoye('w_okoye', false); okoye('w_okoye_x', true);


var MR = { deep: '#0f3d6e', sea: '#2b87c8', sky: '#8fdcf0', foam: '#f4fdff', cry: '#bff4ff', cdk: '#1a5a8a' };
function lance(g, L, w) {      // 굳은 물의 창: 길쭉한 마름모 결정 (네 겹)
  [[MR.cdk, 1.2], [MR.sea, 1], [MR.sky, 0.62], [MR.foam, 0.22]].forEach(function (k) { g.fillStyle = k[0]; poly(g, [[0, -w * k[1]], [L * 0.75, -w * k[1] * 0.6], [L + 4 * k[1], 0], [L * 0.75, w * k[1] * 0.6], [0, w * k[1]], [-6 * k[1], 0]]); });
}
X.kind('mera_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.03, 0.12), H = p.hit, ox = x + (p.x0 - p.x) * 16, oy = y + (p.y0 - p.y) * 16, el = f * p.dur, i, n = p.lean ? 2 : p.big ? 5 : 4, cx = x, cy = y;
  if (el < H) { var gq = u01(el / (H * 0.7)); for (i = 0; i < (p.lean ? 4 : 8); i++) { var an = i * PI / 4 + el * 3, r = 14 * (1 - gq) + 4, bx = ox + cos(an) * r, by = oy - 10 - gq * 24 + sin(an) * r * 0.5; g.globalAlpha = a; g.fillStyle = MR.cdk; blob(g, bx, by, 3.4, 3.4); g.fill(); g.fillStyle = MR.sky; blob(g, bx - 0.6, by - 0.6, 2.4, 2.4); g.fill(); } }      // 솟아 모이는 물방울
  for (i = 0; i < n; i++) { var t0 = H - 0.3 + i * 0.04, q = u01((el - t0) / 0.26); if (q <= 0) continue; var tx = cx + (i - (n - 1) / 2) * 14, ty = cy + (i % 2 ? 4 : -4), sx = tx - 50 + i * 8, sy = ty - 90, an = Math.atan2(ty - sy, tx - sx);      // 내리꽂히는 굳은 물의 창
    if (q < 1) { g.globalAlpha = a; g.save(); g.translate(sx + (tx - sx) * q, sy + (ty - sy) * q); g.rotate(an); lance(g, p.big ? 40 : 34, p.big ? 5 : 4.4); g.restore(); }
    else { var st = u01((el - t0 - 0.26) / 0.3); if (st < 1) { g.globalAlpha = a * (1 - st); g.save(); g.translate(tx, ty - 6); g.rotate(an); g.translate(-20 * st, 0); lance(g, (p.big ? 40 : 34) * (1 - st * 0.5), 4); g.restore(); } } }
  var w = u01((el - H - 0.15) / 0.75); if (w > 0) { var up = sin(PI * Math.min(1, w * 1.6)) * (w < 0.62 ? 1 : 1 - u01((w - 0.62) / 0.38)), R = p.big ? 48 : 42, Hh = 46 * up;      // 둥근 방패 벽으로 솟았다가 부서지는 물
    g.globalAlpha = a * 0.5; g.fillStyle = MR.deep; g.beginPath(); g.ellipse(cx, cy + 4, R, R * 0.38, 0, 0, PI * 2); g.fill();
    [[MR.deep, 1.06, 0.8], [MR.sea, 1, 0.62], [MR.sky, 0.8, 0.5]].forEach(function (k) { g.globalAlpha = a * k[2]; g.fillStyle = k[0]; g.beginPath(); g.moveTo(cx - R * k[1], cy + 4); g.quadraticCurveTo(cx - R * k[1], cy + 4 - Hh * 1.3 * k[1], cx, cy + 4 - Hh * 1.3 * k[1]); g.quadraticCurveTo(cx + R * k[1], cy + 4 - Hh * 1.3 * k[1], cx + R * k[1], cy + 4); g.ellipse(cx, cy + 4, R * k[1], R * 0.38 * k[1], 0, 0, PI); g.closePath(); g.fill(); });      // 둥글게 솟은 물 방패
    g.globalAlpha = a * 0.7; g.fillStyle = MR.foam; for (i = 0; i < 4; i++) { var u3 = -0.6 + i * 0.36; g.save(); g.translate(cx + u3 * R, cy + 4 - Hh * 0.5); g.rotate(u3 * 0.5); lens(g, -Hh * 0.5 * (1 - Math.abs(u3) * 0.6), Hh * 0.4, 1.2); g.fill(); g.restore(); }
    g.globalAlpha = a; for (i = 0; i < 9; i++) { var u2 = (i / 8) * PI; blob(g, cx - cos(u2) * R * 0.9, cy + 4 - sin(u2) * Hh * 1.2, 3, 2); g.fill(); }
    if (w > 0.62 && !p.lean) for (i = 0; i < 12; i++) { var e = u01((w - 0.62) / 0.38), an2 = -PI * (0.1 + 0.8 * hs(i, p.sd)), d = e * (20 + hs(i + 3, p.sd) * 40); g.globalAlpha = a * (1 - e); g.fillStyle = i % 2 ? MR.foam : MR.sky; blob(g, cx + cos(an2) * d * 1.4, cy - 20 + sin(an2) * d + e * e * 40, 2.6, 2.6); g.fill(); } }
  g.globalAlpha = 1;
} });
function mera(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mera', own: 1,
    cast: function (c) { cast0(c, MR.sky, 'rise', 0.3, 3); c.sfx('water'); },
    mark: function (c, e) { var T = e.dur || 0.5; c.fx('mera_fall', { x: c.cx, y: c.cy, x0: c.ux, y0: c.uy, hit: T, big: big, lean: c.lite, dur: T + 1.3 }); c.at(max(0, T - 0.3), function () { c.sfx('iceShot'); }); },
    beat: function (c) {
      c.boom('water').shake(big ? 0.36 : 0.28).stop(0.06).light(c.cx, c.cy, 40, MR.sky, 0.7, 0.3); c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 6, r: big ? 40 : 32, w: 4, c: MR.foam, dur: 0.5 });
      c.burst(c.cx, c.cy - 0.3, [MR.cry, MR.sky, MR.foam], big ? 12 : 9, { spd: 80, up: 60, life: 0.55, grav: 150, size: 2 });
      c.at(0.3, function () { c.sfx('shieldUp'); }); c.at(0.75, function () { c.boom('iceBreak').shake(0.2); });
    } });
}
mera('w_mera', false); mera('w_mera_x', true);
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, abs = Math.abs, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); g.moveTo(x + rx, y); g.ellipse(x, y, max(0.1, rx), max(0.1, ry), 0, 0, PI * 2); }
function poly(g, P, keep) { if (!keep) g.beginPath(); g.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); if (!keep) g.fill(); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }

function line2(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { if (!C[0]) return; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)
function fade(f, a) { return f > a ? max(0, (1 - f) / (1 - a)) : 1; }

function pk(g, a) { g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; disc(g, x, y, r, r2 || r); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) { var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath(); for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill(); }      // 점을 잇는 띠, w = 그 자리의 반 굵기
function curve(a, n) { var P = [], i; for (i = 0; i <= n; i++) { var q = i / n, u = 1 - q; P.push([u * u * u * a[0] + 3 * u * u * q * a[2] + 3 * u * q * q * a[4] + q * q * q * a[6], u * u * u * a[1] + 3 * u * u * q * a[3] + 3 * u * q * q * a[5] + q * q * q * a[7]]); } return P; }      // 세 번 굽은 곡선의 점들
function star(g, x, y, r, n) { g.moveTo(x + r, y); for (var i = 1; i < n * 2; i++) { var an = i * PI / n, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + cos(an) * rr, y + sin(an) * rr); } g.closePath(); }
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)



var QL = { body: '#2a2a32', bdk: '#121216', label: '#ff9a3a', lab2: '#ffd23a', reel: '#f4f0e8', rdk: '#8a8478', win: '#5a4a3a', ribbon: '#5a2e12', rib2: '#b8783a', rib3: '#e8b070', note: '#ffd23a', ndk: '#8a5a0a' };
function cassette(g, rot) {
  col(g, QL.bdk, [-62, -38, 62, -38, 62, 38, 46, 38, 38, 24, -38, 24, -46, 38, -62, 38]); col(g, QL.body, [-58, -34, 58, -34, 58, 34, 44, 34, 36, 20, -36, 20, -44, 34, -58, 34]);
  col(g, QL.label, [-52, -28, 52, -28, 52, -2, -52, -2]); col(g, QL.lab2, [-52, -22, 52, -22, 52, -16, -52, -16]); col(g, QL.win, [-26, -12, 26, -12, 26, 10, -26, 10]);
  [-22, 22].forEach(function (rx) { ball(g, QL.rdk, rx, -1, 15); ball(g, QL.reel, rx, -1, 13); ball(g, QL.bdk, rx, -1, 5); g.fillStyle = QL.reel; g.beginPath(); for (var j = 0; j < 6; j++) { var an = rot + j * PI / 3; pk(g, [rx + cos(an) * 3, -1 + sin(an) * 3, rx + cos(an + 0.3) * 6, -1 + sin(an + 0.3) * 6, rx + cos(an - 0.3) * 6, -1 + sin(an - 0.3) * 6]); } g.fill(); });      // 몸 · 띠 · 창 · 도는 두 바퀴 (글자 없음)
}
X.kind('quill_tape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.82), rot = V.calmN ? 0 : time * (8 + f * 12), S = 0.6 * p.sz * e, cx = x - p.s * 26, cy = y - 46, i, P = [], pull = out(u01((f - 0.55) / 0.12)), q = out(u01((f - 0.12) / 0.4));
  g.globalAlpha = a; at(g, cx, cy, V.calmN ? 0 : sin(time * 2) * 0.04, [S, S], function () { cassette(g, rot); });      // 뒤쪽 위에 선 카세트 (60%)
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  P.sort(function (A, B) { return A[0] - B[0]; });
  if (P.length && q > 0) { var sx = cx + 20 * S * (p.s < 0 ? 1 : -1), sy = cy + 14 * S, Q = [[sx, sy]].concat(P), m = q * (Q.length - 1), lp = 11 * (1 - pull * 0.45);
    g.lineCap = 'round'; g.lineJoin = 'round'; [[QL.ribbon, 9], [QL.rib2, 5.4], [QL.rib3, 1.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); for (var j = 1; j < Q.length; j++) { var z = min(1, m - j + 1); if (z <= 0) break; var A = Q[j - 1], B = Q[j], mx = (A[0] + B[0]) / 2, my = min(A[1], B[1]) - 26, ex = A[0] + (B[0] - A[0]) * z, ey = A[1] + (B[1] - A[1]) * z; g.quadraticCurveTo(A[0] + (mx - A[0]) * z, A[1] + (my - A[1]) * z, ex, ey); } g.stroke();
      g.beginPath(); for (j = 1; j < Q.length; j++) { var z2 = min(1, m - j + 1); if (z2 < 1) break; g.moveTo(Q[j][0] + lp, Q[j][1]); g.ellipse(Q[j][0], Q[j][1], lp, lp * 0.5, 0, 0, PI * 2); } g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }      // 풀려 나와 적마다 한 바퀴씩 감는 테이프 리본, 끝에 당겨 조인다
  var nb = u01((f - 0.66) / 0.3); if (nb > 0 && nb < 1) { g.globalAlpha = 1 - nb; [[QL.ndk, 1.15], [QL.note, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); P.forEach(function (pt, j) { for (var k = 0; k < 2; k++) { var an = j * 1.7 + k * 2.4, r = 6 + out(nb) * 26, nx = pt[0] + cos(an) * r, ny = pt[1] - 6 + sin(an) * r * 0.6 - nb * 12, m = 1.3 * C[1]; disc(g, nx, ny, 3.4 * m, 2.6 * m, 1); pk(g, [nx + 2.6 * m, ny, nx + 3.8 * m, ny, nx + 3.8 * m, ny - 11 * m, nx + 8 * m, ny - 8 * m, nx + 8 * m, ny - 6 * m, nx + 2.6 * m, ny - 9 * m]); } }); g.fill(); }); }      // 감긴 자리마다 터지는 음표
  g.globalAlpha = 1;
} });
function quill(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'quill', function (c) { c.dim(1.8).castPose(QL.label).pose('rise', 0.2, 3).sfx('chant'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.fx('quill_tape', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, to: to, sz: big ? 1.2 : 1, dur: 1.5 });
    c.at(0.8, function () { c.boom('hf_note').shake(big ? 0.4 : 0.3).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [QL.note, QL.label, QL.rib2], 6, { spd: 70, up: 50, life: 0.5, size: 3 }); }, 6); });
    [0.15, 0.3, 0.45].forEach(function (z) { c.at(z, function () { c.sfx('tap'); }); });
  });
}
quill('w_quill', false); quill('w_quill_x', true);


var RK = { metal: '#6a6e78', mdk: '#2a2c32', bolt: '#c8ccd4', red: '#ff3a2a', fur: '#8a6a4a', fdk: '#3a2a1c', fire: '#ff8a2a', hot: '#fff0b0', smoke: '#c8c4bc', sdk: '#5a5650' };

X.kind('rocket_tail', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sw = sin(u01(f / 0.6) * PI) * 1.2, a = fade(f, 0.6), P = curve([0, 0, -18, -10 - sw * 10, -34, -30 + sw * 20, -30 + sw * 14, -52], 14), i;
  g.globalAlpha = a; at(g, x - p.s * 4, y - 4, 0, [p.s * 1.4, 1.4], function () { g.fillStyle = RK.fdk; band(g, P, function (q) { return 3 + 6 * sin(q * PI) + q * 2; }); g.fillStyle = RK.fur; band(g, P, function (q) { return 2 + 5 * sin(q * PI) + q * 1.4; });
    g.fillStyle = RK.fdk; g.beginPath(); for (i = 3; i < 14; i += 3) { var A = P[i]; disc(g, A[0], A[1], 4.6, 3, 1); } g.fill(); });      // 고리 무늬
  g.globalAlpha = 1;
} });

X.kind('rocket_bomb', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.95), tx = p.tx * 16 + 8, ty = p.ty * 16, px = x + (tx - x) * q, py = y - 14 + (ty - y + 14) * q - sin(q * PI) * 70, S = p.sz, bl = Math.floor(time * 8) % 2;
  if (q >= 1) return;
  g.globalAlpha = 0.3; ball(g, '#000', tx, ty + 4, 10 * q, 3 * q); g.globalAlpha = 1;
  at(g, px, py, V.calmN ? 0 : q * 9, [S, S], function () { ball(g, RK.mdk, 0, 0, 10); ball(g, RK.metal, -1, -1, 8.6); col(g, RK.mdk, [-10, -2, 10, -2, 10, 2, -10, 2]); g.fillStyle = RK.bolt; g.beginPath(); for (var i = 0; i < 6; i++) { var an = i * PI / 3; disc(g, cos(an) * 6.4, sin(an) * 6.4, 1.1, 1.1, 1); } g.fill(); ball(g, bl ? RK.red : RK.mdk, 0, -6, 2.2); if (p.big) { g.fillStyle = RK.mdk; g.fillRect(4, -16, 1.2, 9); ball(g, bl ? RK.red : RK.hot, 4.6, -16, 1.6); }
    g.strokeStyle = RK.fdk; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-3, -9); g.quadraticCurveTo(-6, -14, -2, -16); g.stroke(); ball(g, RK.hot, -2, -16, 1.6 + bl); });      // 심지의 불꽃
} });

X.kind('rocket_blast', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.35), R = p.sz * e, i;
  g.globalAlpha = a * 0.7; g.fillStyle = RK.sdk; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2; disc(g, x + cos(an) * R * 0.8, y - 10 - f * 18 + sin(an) * R * 0.4, R * 0.42, R * 0.36, 1); } g.fill();
  g.globalAlpha = a; g.fillStyle = RK.fire; g.beginPath(); star(g, x, y - 8, R * 1.1, 8); g.fill(); g.fillStyle = RK.hot; g.beginPath(); star(g, x, y - 8, R * 0.6, 8); g.fill();
  g.globalAlpha = 1;
} });
function rocket(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'rocket', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(1.9).castPose(RK.fire).pose('back', 0.2, 3).sfx('swoosh');
    c.fx('rocket_tail', { x: c.ux, y: c.uy, s: s, dur: 0.9 });
    c.fx('rocket_bomb', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, sz: big ? 1.6 : 1.3, big: big, dur: 1.0 });
    c.at(0.6, function () { c.sfx('fallWhistle'); });
  }, function (c, i) {
    var last = i === B.length - 1, an = i * 2.1 + 0.5, r = i ? 1.2 : 0, x = c.cx + cos(an) * r, y = c.cy + sin(an) * r * 0.7;
    c.fx('rocket_blast', { x: x, y: y, sz: (big ? 26 : 20) * (last ? 1.6 : 1), dur: last ? 0.8 : 0.55 });
    c.boom(last ? 'meteorHit' : 'boom').shake(last ? (big ? 0.5 : 0.4) : 0.22).stop(last ? 0.08 : 0.03).light(x, y, last ? 60 : 36, RK.fire, 0.8, 0.3);
    c.burst(x, y - 0.4, [RK.fire, RK.hot, RK.sdk, RK.bolt], last ? 16 : 6, { spd: 90, up: 60, grav: 140, life: 0.6, size: 3 });
    if (last) { c.fx('shock', { x: c.cx, y: c.cy, r0: 8, r: big ? 64 : 54, w: 5, c: RK.fire, dust: RK.sdk, dur: 0.55 }); c.fx('crack', { x: c.cx, y: c.cy + 0.2, r: big ? 36 : 30, n: 9, c: RK.fdk, dur: 2.2 }); }
  });
}
rocket('w_rocket', false); rocket('w_rocket_x', true);


var CH = { fur: '#8a5a32', fdk: '#3e2614', light: '#c8925a', roar: '#f4e8d8', steel: '#c8ccd4', sdk: '#5a5e68', wire: '#e8a83a' };

X.kind('chewie_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, a = fade(f, 0.5);
  g.lineCap = 'round';
  for (i = 0; i < 4; i++) { var q = u01((f - i * 0.12) / 0.5); if (q <= 0 || q >= 1) continue; g.globalAlpha = a * (1 - q); g.strokeStyle = i % 2 ? CH.light : CH.roar; g.lineWidth = 5 * (1 - q) + 1; g.beginPath(); g.ellipse(x + p.s * 6, y - 18, 10 + q * 60, 6 + q * 36, 0, p.s > 0 ? -1.1 : PI - 1.1, p.s > 0 ? 1.1 : PI + 1.1); g.stroke(); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });

function furArm(g, L) { var P = [], i, n = 10; for (i = 0; i <= n; i++) { var q = i / n, w = 9 - q * 3; P.push([q * L, -w - (i % 2 ? 3 : 0)]); } for (i = n; i >= 0; i--) { var q2 = i / n, w2 = 9 - q2 * 3; P.push([q2 * L, w2 + (i % 2 ? 3 : 0)]); } return P; }      // 털이 삐죽한 팔의 윤곽
X.kind('chewie_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.35)), a = fade(f, 0.6), s, L = p.sz;
  for (s = -1; s <= 1; s += 2) { var an = (s < 0 ? PI : 0) + s * (-1.6 + q * 2.4); at(g, x, y - 14, an, 1, function () {
    var A = furArm(g, L); g.globalAlpha = a; g.fillStyle = CH.fdk; g.beginPath(); pk(g, [].concat.apply([], A.map(function (v) { return [v[0], v[1] * 1.15]; }))); g.fill(); g.fillStyle = CH.fur; g.beginPath(); pk(g, [].concat.apply([], A)); g.fill();
    g.fillStyle = CH.light; g.beginPath(); for (var i = 2; i < 9; i += 2) pk(g, [i * L / 10, -2, i * L / 10 + 6, -5, i * L / 10 + 3, 0]); g.fill();      // 털결
    ball(g, CH.fdk, L + 4, 0, 9, 8); g.fillStyle = CH.roar; g.beginPath(); for (i = -1; i <= 1; i++) pk(g, [L + 10, i * 4 - 1, L + 16, i * 5, L + 10, i * 4 + 1]); g.fill(); });      // 주먹과 발톱
    if (q > 0.3 && q < 1) { g.globalAlpha = a * 0.4; g.strokeStyle = CH.light; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y - 14, L + 8, (L + 8) * 0.6, 0, an - s * 1.2, an, s < 0); g.stroke(); } }      // 휘두른 자취
  g.globalAlpha = 1;
} });

X.kind('chewie_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.8), px = x + p.s * 70 * q, py = y - 30 - sin(q * PI) * 46, a = fade(f, 0.8);
  g.globalAlpha = a; at(g, px, py, V.calmN ? 0.6 : q * 14, [1.5, 1.5], function () { col(g, CH.sdk, [-14, -3.4, 0, -3.4, 2, -1, 2, 1, 0, 3.4, -14, 3.4]); col(g, CH.steel, [-13, -2.4, -1, -2.4, -1, 2.4, -13, 2.4]); ball(g, CH.sdk, 2, 0, 3.4); col(g, CH.sdk, [3, -2, 14, -3, 15, 3, 3, 2]); col(g, CH.steel, [14, -4, 19, -6, 18, -2, 20, 1, 18, 3, 14, 3]);
    g.strokeStyle = CH.wire; g.lineWidth = 1; g.beginPath(); g.moveTo(-14, -1); g.quadraticCurveTo(-19, -5, -21, 0); g.moveTo(-14, 1); g.quadraticCurveTo(-18, 6, -22, 3); g.stroke(); });      // 위팔 · 팔꿈치 · 아래팔 · 손, 끊어진 전선
  g.globalAlpha = 1;
} });
function chewie(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'chewie', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(T + 1.2).castPose(CH.light).pose('rise', T, 3).sfx('wolfHowl');
    c.fx('chewie_roar', { x: c.ux, y: c.uy, s: s, dur: T + 0.6 });
  }, function (c) {
    var s = c.dx < -0.01 ? -1 : 1;
    c.boom('shout').shake(big ? 0.44 : 0.34).stop(big ? 0.08 : 0.06);
    c.fx('chewie_arms', { x: c.ux, y: c.uy, sz: big ? 46 : 40, dur: 0.9 });
    c.at(0.2, function () { c.sfx('punch').shake(0.3); c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 52 : 44, w: 4, c: CH.light, dust: CH.fdk, dur: 0.5 }); c.hits(function (x, y) { c.burst(x, y - 0.4, [CH.fur, CH.light, CH.fdk], 4, { spd: 70, up: 40, life: 0.5, size: 2 }); }, 8); });
    if (big) c.at(0.3, function () { c.fx('chewie_bolt', { x: c.ux, y: c.uy, s: s, dur: 1.0 }); c.sfx('stibuClang'); });
  });
}
chewie('w_chewie', false); chewie('w_chewie_x', true);


var GR = { glow: '#a8f088', gdk: '#4a9a3a', rock: '#9a948a', rdk: '#5a554e', rlt: '#c8c2b6', orb: '#e8eef4', odk: '#8a94a4', dust: '#c8b8a0' };

X.kind('grogu_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), up = X.ease ? X.ease(u01(f / 0.35)) * (1 - X.ease(u01((f - 0.7) / 0.18))) : 1, a = fade(f, 0.88), bx = x + p.s * 34, by = y + 18, lift = up * 30 * p.sz, wob = V.calmN ? 0 : sin(time * 3) * 2 * up, i, land = u01((f - 0.86) / 0.14);
  g.globalAlpha = a * 0.35 * up; [[GR.gdk, 1], [GR.glow, 0.6]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 3; i++) { var r = (24 + i * 14 + (V.calmN ? 0 : sin(time * 4 + i) * 3)) * p.sz * C[1]; disc(g, bx, by, r, r * 0.34, 1); } g.fill(); });      // 바위 아래로 번지는 초록 숨결
  g.globalAlpha = a * (0.3 - 0.15 * up); ball(g, '#000', bx, by + 2, 34 * p.sz, 8 * p.sz);
  g.globalAlpha = a; g.fillStyle = GR.rdk; g.beginPath(); for (i = 0; i < 6; i++) { var an = i / 6 * PI * 2 + (V.calmN ? 0 : time * 0.8), rx = bx + cos(an) * 44 * p.sz, ry = by - lift * (0.6 + 0.4 * hs(i, 3)) - 14 + sin(an) * 12 + wob, z = (3 + hs(i, 5) * 3) * p.sz; pk(g, [rx - z, ry, rx - z * 0.4, ry - z, rx + z, ry - z * 0.6, rx + z * 0.7, ry + z * 0.6]); } g.fill();      // 둘레의 작은 돌들
  at(g, bx, by - lift + wob, 0, [p.sz * e, p.sz * e], function () {
    col(g, GR.rdk, [-34, 0, -30, -18, -16, -32, 6, -35, 24, -27, 34, -11, 32, 3, 15, 8, -15, 8]); col(g, GR.rock, [-31, -1, -27, -17, -15, -29, 6, -32, 22, -25, 31, -11, 29, 2, 14, 6, -14, 6]);
    col(g, GR.rdk, [-29, -3, -14, 2, 14, 2, 28, -2, 26, 4, 12, 7, -12, 7, -27, 3]); col(g, GR.rlt, [-23, -18, -12, -27, 2, -29, -4, -23, -16, -15]);      // 아래쪽 그늘과 빛 받은 윗면
    g.strokeStyle = GR.rdk; g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -30); g.lineTo(-2, -22); g.lineTo(-8, -14); g.lineTo(-4, -6); g.moveTo(16, -24); g.lineTo(12, -16); g.lineTo(18, -9); g.stroke(); g.lineCap = 'butt';      // 금 두 줄
    g.fillStyle = GR.gdk; g.beginPath(); g.moveTo(-14, -30); g.quadraticCurveTo(4, -38, 20, -27); g.quadraticCurveTo(4, -33, -14, -27); g.closePath(); g.fill();      // 이끼 한 줄
  });
  var ox = x - p.s * 10, oy = y - 30 + (V.calmN ? 0 : sin(time * 2.4) * 3); ball(g, GR.odk, ox, oy, 5.4); ball(g, GR.orb, ox - 0.8, oy - 0.8, 4.4); ball(g, W, ox - 2, oy - 2, 1.4);      // 곁에 떠 있는 작은 은빛 구슬
  if (land > 0 && land < 1) { g.globalAlpha = 1 - land; g.strokeStyle = GR.dust; g.lineWidth = 5 * (1 - land) + 1; g.beginPath(); g.ellipse(bx, by + 4, (30 + land * 40) * p.sz, (8 + land * 12) * p.sz, 0, 0, PI * 2); g.stroke(); }      // 먼지 고리
  g.globalAlpha = 1;
} });
function grogu(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'grogu', function (c) { c.dim(1.8).castPose(GR.glow).sfx('holy'); c.fx('grogu_rock', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, sz: big ? 1.35 : 1.15, dur: 1.8 }); }, function (c) {
    c.at(1.55, function () { c.sfx('quakeHit').shake(big ? 0.24 : 0.16); });      // 살며시 내려앉는다
    c.at(0.4, function () { c.sfx('shield'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 16, w: 2, c: GR.glow, dust: GR.gdk, dur: 0.5 }); c.burst(x, y - 0.6, [GR.glow, GR.gdk, W], 4, { spd: 20, up: 50, grav: -20, life: 0.8, size: 2 }); }, 10); });
  });
}
grogu('w_grogu', false); grogu('w_grogu_x', true);


var GA = { shaft: '#2a5a24', fl: '#3ac84a', fdk: '#1a7a2a', tip: '#d8dce4', flash: '#eaffea', glow: '#8aff8a' };

X.kind('arrow_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 14 : p.n, i, A = [], fl = u01((f - 0.62) / 0.2), a = fade(f, 0.85), dx = -34, dy = -90, an = Math.atan2(-dy, -dx);
  for (i = 0; i < n; i++) { var z = out(u01((f - hs(i, 3) * 0.4) / 0.16)), gx = x + (hs(i, 5) - 0.5) * 2 * p.r, gy = y + (hs(i, 7) - 0.5) * p.r * 0.8; if (z > 0) A.push([gx + dx * (1 - z), gy + dy * (1 - z), z]); }
  function P(b, lx, ly) { var c = cos(an), sn = sin(an); return [b[0] + lx * c - ly * sn, b[1] + lx * sn + ly * c]; }
  function shape(b, Q) { Q.forEach(function (v, j) { var pt = P(b, v[0], v[1]); g[j ? 'lineTo' : 'moveTo'](pt[0], pt[1]); }); g.closePath(); }
  g.globalAlpha = a; [[GA.shaft, [[-30, -1.3], [0, -1.3], [0, 1.3], [-30, 1.3]]], [GA.fdk, [[-30, 0], [-38, -6], [-24, 0], [-38, 6]]], [GA.fl, [[-29, 0], [-36, -4.4], [-25, 0], [-36, 4.4]]]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); A.forEach(function (b) { shape(b, L[1]); }); g.fill(); });      // 화살대와 초록 깃
  g.fillStyle = GA.tip; g.beginPath(); A.forEach(function (b) { if (b[2] < 1) shape(b, [[0, -3], [7, 0], [0, 3]]); }); g.fill();      // 날아오는 촉 (꽂히면 땅에 묻힌다)
  if (fl > 0 && fl < 1) { g.globalAlpha = 1 - fl; g.fillStyle = GA.flash; g.beginPath(); A.forEach(function (b) { star(g, b[0], b[1], 5 + 6 * fl, 4); }); g.fill(); }      // 한꺼번에 번쩍
  g.globalAlpha = a * 0.3; g.fillStyle = GA.fdk; g.beginPath(); A.forEach(function (b) { if (b[2] >= 1) disc(g, b[0], b[1] + 1, 4, 1.6, 1); }); g.fill();
  g.globalAlpha = 1;
} });
function arrow(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'greenarrow', function (c) {
    var t = tgt(c); c.dim(T + 1.5).castPose(GA.fl).pose('back', T, 2).sfx('arc_twang');
    c.fx('arrow_rain', { x: t.x, y: t.y, r: big ? 46 : 38, n: big ? 36 : 30, dur: T + 1.2 });
    c.at(0.1, function () { c.sfx('arc_volley'); });
  }, function (c) {
    var t = tgt(c);
    c.boom('arc_thock').shake(big ? 0.36 : 0.26).stop(0.05).light(t.x, t.y, 40, GA.glow, 0.6, 0.3); c.burst(t.x, t.y - 0.4, [GA.fl, GA.glow, GA.tip], 8, { spd: 70, up: 30, life: 0.4, size: 2 });
    c.hits(function (x, y, k) { if (k) c.at(0.2, function () { c.burst(x, y - 0.4, [GA.fl, GA.glow], 5, { spd: 60, up: 30, life: 0.4, size: 2 }); c.sfx('arc_thock'); }); }, 4);
    c.at(0.5, function () { c.sfx('star').shake(big ? 0.3 : 0.2); if (big) c.fx('crack', { x: t.x, y: t.y + 0.2, r: 32, n: 9, c: GA.fdk, dur: 2 }); });
  });
}
arrow('w_greenarrow', false); arrow('w_greenarrow_x', true);


var RB = { staff: '#3a3a40', sdk: '#141418', shine: '#d8dce4', cape: '#18181c', lining: '#ffd23a', ldk: '#d8a81a', red: '#d8282a' };

X.kind('robin_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sp = u01(f / 0.5), th = out(u01((f - 0.5) / 0.08)), a = fade(f, 0.82), R = 44 * p.sz, an = V.calmN ? 0.4 : sp * PI * 6, i, fe = u01((f - 0.58) / 0.42);
  if (sp < 1) { g.globalAlpha = a * 0.6; g.lineCap = 'round'; [[RB.shine, 9], [RB.lining, 3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(x, y - 14, R, R * 0.85, 0, an - 2.4, an); g.stroke(); g.beginPath(); g.ellipse(x, y - 14, R, R * 0.85, 0, an + PI - 2.4, an + PI); g.stroke(); }); g.lineCap = 'butt'; }      // 도는 봉의 잔상 원
  else { var e0 = 16 + (p.len + 12 - 16) * th, wv = 1 + 0.6 * (1 - u01((f - 0.58) / 0.2)); g.globalAlpha = a; at(g, x, y - 14, p.a, 1, function () {
    g.globalAlpha = a * 0.35; col(g, RB.lining, [0, -10 * wv, e0, -3, e0 + 10, 0, e0, 3, 0, 10 * wv]); g.globalAlpha = a;      // 찌르기의 빛줄기
    col(g, RB.sdk, [-18, -5.4, e0, -5.4, e0 + 6, 0, e0, 5.4, -18, 5.4]); col(g, RB.staff, [-18, -3.8, e0, -3.8, e0 + 4.4, 0, e0, 3.8, -18, 3.8]); g.fillStyle = RB.shine; g.beginPath(); for (i = 1; i < 6; i++) g.rect(-18 + (e0 + 18) * i / 6 - 1.2, -5.6, 2.4, 11.2); g.fill(); col(g, RB.red, [-4, -6, 4, -6, 4, 6, -4, 6]); }); }      // 줄 전체를 꿰뚫는 굵은 봉
  if (fe > 0 && fe < 1) { var ex = x + cos(p.a) * p.len, ey = y - 14 + sin(p.a) * p.len; g.globalAlpha = 1 - fe; [[RB.ldk, 1.2], [RB.lining, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 12; i++) { var b2 = i / 12 * PI * 2 + hs(i, 3), r = 8 + out(fe) * (30 + hs(i, 5) * 24), fx = ex - cos(p.a) * hs(i, 7) * p.len * 0.6 + cos(b2) * r, fy = ey - sin(p.a) * hs(i, 7) * p.len * 0.6 + sin(b2) * r * 0.6 + fe * fe * 20, rot = b2 + fe * 4 * (i % 2 ? 1 : -1), L = 7 * C[1], w = 2.4 * C[1]; g.moveTo(fx - cos(rot) * L, fy - sin(rot) * L); g.quadraticCurveTo(fx - sin(rot) * w, fy + cos(rot) * w, fx + cos(rot) * L, fy + sin(rot) * L); g.quadraticCurveTo(fx + sin(rot) * w, fy - cos(rot) * w, fx - cos(rot) * L, fy - sin(rot) * L); g.closePath(); } g.fill(); }); }      // 흩날리는 노란 깃털 열둘
  g.globalAlpha = 1;
} });
function robin(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'robin', function (c) {
    c.dim(T + 1.3).castPose(RB.lining).pose('rise', T, 3).sfx('leap');
    c.fx('robin_staff', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, sz: big ? 1.2 : 1, dur: T + 1.0 });
    c.at(0.1, function () { c.sfx('whirl'); });
  }, function (c) {
    var L = c.tiles.length * 16;
    c.at(0.36, function () { c.boom('pike_thrust').shake(big ? 0.4 : 0.3).stop(big ? 0.07 : 0.05); c.hits(function (x, y, k) { c.at(k * 0.03, function () { c.burst(x, y - 0.5, [RB.lining, RB.red, RB.shine], 6, { spd: 70, up: 30, life: 0.4, size: 2 }); c.fx('shock', { x: x, y: y, r0: 2, r: 20, w: 3, c: RB.lining, dust: RB.sdk, dur: 0.3 }); }); }, 6); c.fx('uf_scar', { x: c.ux + cos(c.ang) * 0.6, y: c.uy + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 3, c: RB.lining, c2: W, grow: 0.1, dur: 1.2 }); });
  });
}
robin('w_robin', false); robin('w_robin_x', true);


wait('w_widow', .3); wait('w_widow_x', .3);






var OL = { sun: '#ffd27a', sdk: '#ff9a4a', flake: '#ffffff', ice: '#9ad4ff', idk: '#4a8ad8', warm: '#ffe8c8' };
function flakeArms(g, x, y, R, an, w) { for (var m = 0; m < 6; m++) { var b = an + m * PI / 3, ex = x + cos(b) * R, ey = y + sin(b) * R; seg(g, x, y, ex, ey, w, 1); var bx = x + cos(b) * R * 0.55, by = y + sin(b) * R * 0.55; seg(g, bx, by, bx + cos(b + 0.7) * R * 0.32, by + sin(b + 0.7) * R * 0.32, w * 0.8, 1); seg(g, bx, by, bx + cos(b - 0.7) * R * 0.32, by + sin(b - 0.7) * R * 0.32, w * 0.8, 1); } }      // 가지 여섯과 곁가지
X.kind('olaf_flake', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), dn = out(u01(f / 0.6)), br = u01((f - 0.6) / 0.3), a = fade(f, 0.85), R = 44 * p.sz, fx = x, fy = y - 70 + 50 * dn, an = V.calmN ? 0 : f * 3, i, P = [];
  g.globalAlpha = a * 0.5; ball(g, OL.warm, x, y - 80, 50 * e, 30 * e); g.globalAlpha = a; ball(g, OL.sdk, x, y - 86, 20 * e, 20 * e); ball(g, OL.sun, x, y - 86, 17 * e, 17 * e);      // 따뜻한 해
  if (br < 1) { g.globalAlpha = a * (1 - br); [[OL.idk, 6], [OL.ice, 4], [OL.flake, 2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); flakeArms(g, fx, fy, R * (1 + br * 0.3), an, C[1]); g.fill(); }); ball(g, OL.flake, fx, fy, 5, 5); }      // 큰 눈송이 하나
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  if (br > 0) { g.globalAlpha = a; g.fillStyle = OL.flake; g.beginPath(); P.forEach(function (q, k) { for (var j = 0; j < 3; j++) { var z = u01(br * 1.4 - j * 0.15), sx = fx + (q[0] - fx) * z + (j - 1) * 8, sy = fy + (q[1] - 14 - fy) * z + sin(z * 5 + j) * 4; flakeArms(g, sx, sy, 5, an + j, 1.2); } }); g.fill(); }      // 흩어져 아군 위로 내리는 작은 눈송이
  g.globalAlpha = 1;
} });
function olaf(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'olaf', function (c) { c.dim(1.8).castPose(OL.ice).pose('hop', 0.3, 3).sfx('frost'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.fx('olaf_flake', { x: c.ux, y: c.uy, to: to, sz: big ? 1.35 : 1.15, dur: big ? 1.8 : 1.6 });
    c.at(1.0, function () { c.sfx('heal'); c.hits(function (x, y) { c.burst(x, y - 0.6, [OL.flake, OL.ice, OL.warm], 4, { spd: 20, up: 40, grav: -10, life: 0.8, size: 2 }); }, 10); });
  });
}
olaf('w_olaf', false); olaf('w_olaf_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }

function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }

function mid(c) { var q = [0, 0, 0]; c.hits(function (x, y) { q[0] += x; q[1] += y; q[2]++; }, 8); return q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy]; }

function burstT(x, y, n, r0, r1, sq, ph) { var T = [], i, an; for (i = 0; i < n; i++) { an = i / n * PI * 2 + (ph || 0); var r = r1 * (i % 2 ? 0.7 : 1); T.push(x + cos(an - 0.14) * r0, y + sin(an - 0.14) * r0 * sq, x + cos(an) * r, y + sin(an) * r * sq, x + cos(an + 0.14) * r0, y + sin(an + 0.14) * r0 * sq); } return T; }

function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }

function solid(g, a, fill, edge, lw, path) { path(); al(g, a); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); g.lineJoin = 'miter'; }
function foam(g, P, r) { g.beginPath(); P.forEach(function (v, i) { var rr = r * (0.7 + 0.5 * hs(i, 5)); g.moveTo(v[0] + rr, v[1]); g.arc(v[0], v[1], rr, 0, PI * 2); }); g.fill(); }

function arrow(g, a, head, col) { al(g, a); g.fillStyle = '#2a1a10'; g.fillRect(-16, -1.2, 22, 2.4); g.fillStyle = '#c8a878'; g.fillRect(-15, -0.6, 20, 1.2); tri(g, [-16, 0, -21, -4, -13, 0, -16, 0, -21, 4, -13, 0], col || '#7a3ab8'); fp(g, head ? [6, -4, 14, 0, 6, 4, 8, 0] : [6, -3, 12, 0, 6, 3], '#d8dce8'); }



var HK = { k: '#1a1014', b: '#4a2a6a', p: '#9a5ad8', s: '#c8ccd8', o: '#ff8a3a', y: '#ffe08a' };
X.kind('klintu_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 앞의 큰 활 (옆모습): 시위를 당겼다 (p.hit) 놓는다
  var h = p.hit, dr = f < h ? out(u01(f / h)) : max(0, 1 - (f - h) / 0.06), a = f < 0.75 ? 1 : (1 - f) / 0.25, d = p.dr, S = p.sz;
  g.save(); g.translate(x + d * 8, y - 14); g.scale(d * S, S);
  solid(g, a, HK.b, HK.k, 2, function () { g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(12, -28, 8, -12); g.quadraticCurveTo(4, 0, 8, 12); g.quadraticCurveTo(12, 28, 0, 34); g.lineTo(-2, 32); g.quadraticCurveTo(8, 26, 5, 12); g.quadraticCurveTo(1, 0, 5, -12); g.quadraticCurveTo(8, -26, -2, -32); g.closePath(); });
  al(g, a); g.fillStyle = HK.k; g.fillRect(3, -5, 6, 10); g.strokeStyle = HK.s; g.lineWidth = 1; g.beginPath(); g.moveTo(-1, -33); g.lineTo(-18 * dr, 0); g.lineTo(-1, 33); g.stroke();
  if (f < h) { g.save(); g.translate(-18 * dr + 14, 0); arrow(g, a, 1, HK.p); g.restore(); }
  g.restore(); al(g, 1);
} });
X.kind('klintu_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 휘어 날아가 꽂히는 화살 · 꽂힌 뒤 (불꽃이면) 터진다
  var t = U.follow(V, p), k = out(u01(f / 0.3)), b = u01((f - 0.3) / 0.7), sx = x, sy = y - 14, dx = t[0] - sx, dy = t[1] - 10 - sy, ax = sx + dx * k, ay = sy + dy * k - sin(PI * k) * (10 + p.ph * 5), an = Math.atan2(dy - cos(PI * k) * PI * (10 + p.ph * 5), dx);
  if (k < 1) { al(g, 0.4); g.strokeStyle = HK.s; g.lineWidth = 1.2; g.beginPath(); g.moveTo(sx + dx * k * 0.5, sy + dy * k * 0.5 - sin(PI * k * 0.5) * (10 + p.ph * 5)); g.lineTo(ax, ay); g.stroke(); }
  frame(g, ax, ay, k < 1 ? an : Math.atan2(dy, dx), function () { g.scale(1.3, 1.3); arrow(g, 1 - b * 0.7, 1, HK.p); });
  if (p.fire && b > 0) { var q = out(b / 0.4); al(g, 1 - b); g.fillStyle = HK.o; g.beginPath(); g.arc(t[0], t[1] - 10, 14 * q, 0, PI * 2); g.fill(); tri(g, burstT(t[0], t[1] - 10, 10, 4, 20 * q, 1, 0.3), HK.y); }
  al(g, 1);
} });
function klintu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.klintux, desc: '큰 활로 화살 비를 쏘고 꽂힌 촉을 터뜨려 적 다섯에게 모두 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.klintu, desc: '큰 활로 두 번 쏘아 적 다섯에게 화살을 한 대씩 모두 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'klintu', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(HK.p).sfx('arrow'); c.fx('klintu_bow', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.3 : 1.15, hit: 0.1 / (last(B) + 0.4), dur: last(B) + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) { if (!fin) c.fx('klintu_arrow', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, ph: n + i * 2, dur: 0.6, d: n * 0.02 }); else c.fx('klintu_arrow', { x: tx - o[2] * 1.5, y: ty, tid: w && w.id, lx: tx, ly: ty, ph: 0, fire: 1, dur: 0.5, d: -0.15 }); c.burst(tx, ty - 0.4, fin ? [HK.o, HK.y, HK.k] : [HK.p, HK.s, HK.k], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 5);
      c.sfx(fin ? 'boom' : 'arrow').shake(L ? 0.24 : 0.1).light(c.cx, c.cy, 34, fin ? HK.o : HK.p, 0.5, 0.2); if (fin) c.stop(0.04);
    } });
}
U.km.klintu = 1.17; U.km.klintux = 1.26;
klintu('w_klintu', false); klintu('w_klintu_x', true);



var RG = { r: '#c8322c', d: '#5a0a0a', k: '#1a0a0a', s: '#d8d8e0', l: '#ffd0c0', u: '#b8a088' };
function rshield(g, a, sq) {      // 정면의 붉은 큰 방패 (별 없이 겹 테만 · sq: 납작한 정도)
  g.save(); g.scale(sq, 1);
  solid(g, a, RG.d, RG.k, 2.4, function () { g.beginPath(); g.arc(-5, 0, 24, 0, PI * 2); });
  solid(g, a, RG.r, RG.k, 2.6, function () { g.beginPath(); g.arc(0, 0, 24, 0, PI * 2); });
  solid(g, a, '#8a909c', RG.k, 1.8, function () { g.beginPath(); g.arc(0, 0, 17, 0, PI * 2); });
  solid(g, a, RG.r, RG.k, 1.6, function () { g.beginPath(); g.arc(0, 0, 11, 0, PI * 2); });
  solid(g, a, RG.d, RG.k, 1.4, function () { g.beginPath(); g.arc(0, 0, 5, 0, PI * 2); });
  al(g, a); g.strokeStyle = RG.l; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 21, -2.6, -1.7); g.stroke(); g.beginPath(); g.arc(0, 0, 14, -2.5, -1.9); g.stroke(); g.restore();
}
X.kind('redg_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 방패가 앞장서 줄을 밀고 나간다: 흙먼지 · 부딪는 큰 고리. plant 면 끝에서 땅에 박혀 우뚝 선다
  var L = p.len, k = out(u01(f / 0.4)), a = f < 0.75 ? 1 : (1 - f) / 0.25, ca = Math.cos(p.a), sa = Math.sin(p.a), d = ca < 0 ? -1 : 1, s0 = p.s0, s1 = p.s1, s = s0 + (s1 - s0) * k, px = x + ca * L * s, py = y + sa * L * s, i, S = p.sz, bob = V.calmN ? 0 : sin(time * 30) * 1.2;
  if (p.plant) a = f < 0.85 ? 1 : (1 - f) / 0.15;
  for (i = 0; i < 6; i++) { var s2 = s - i * 0.06; if (s2 <= s0) continue; al(g, a * (0.5 - i * 0.07)); g.fillStyle = RG.u; g.beginPath(); g.arc(x + ca * L * s2 - d * 8, y + sa * L * s2 + 6 - i, 5 + i * 2, 0, PI * 2); g.fill(); }
  var pl = p.plant ? out(u01((f - 0.45) / 0.15)) : 0;
  g.save(); g.translate(px, py - 14 * S + bob * (1 - pl) + 8 * S * pl); g.scale(S, S); rshield(g, a, 0.55 + 0.45 * pl); g.restore();
  if (pl > 0) { al(g, a); g.strokeStyle = RG.k; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 5; i++) { var an = PI * 0.1 + i * PI * 0.2; g.moveTo(px, py + 8); g.lineTo(px + cos(an) * 26 * S * pl, py + 8 + sin(an) * 9 * S * pl); } g.stroke(); }
  var q = u01((f - 0.35) / 0.45); if (q > 0 && q < 1) { al(g, a * (1 - q)); g.strokeStyle = RG.l; g.lineWidth = 4 - 2 * q; g.beginPath(); g.ellipse(px + d * 10, py - 14 * S, 14 + 30 * q * S, 22 + 26 * q * S, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function redg(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.redgx, desc: '몸통으로 세 번 밀어붙여 직선 4칸에 모두 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.redg, desc: '직선 4칸을 배로 두 번 밀고 달려 모두 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 4) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'redg', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(RG.r).sfx('shout').light(c.ux, c.uy, 24, RG.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); },
    beat: function (c, i, L) {
      var o = c.o, n = B.length, s0 = i / n * 0.75, s1 = (i + 1) / n * 0.75 + 0.1; c.fx('redg_charge', { x: o[0], y: o[1], a: o[2], len: len, s0: s0, s1: s1, plant: L, sz: big ? 1.25 : 1.1, dur: L ? 1.1 : 0.5 }); if (!c.calm) c.lunge(c.dx, c.dy);
      c.boom(L ? 'slam' : 'punch').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.05 : 0.02).light(c.cx, c.cy, 40, RG.l, 0.6, 0.25); if (L && big) c.wash(RG.d, 0.08, 0.4);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [RG.u, RG.l, RG.r], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45, grav: 140 }); }, 8);
    } });
}
U.km.redg = 1.06; U.km.redgx = 1.1;
redg('w_redg', false); redg('w_redg_x', true);



var CS = { k: '#1a1028', p: '#c84aa8', l: '#ffb0e0', w: '#f4f4f8', s: '#8a8aa0', g: '#ffd24a' };
X.kind('cassie_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, h = p.hit, k = out(u01(f / (h * 0.7))), gr = u01((f - h * 0.55) / (h * 0.3)), sw = u01((f - h * 0.8) / (h * 0.3)), a = f < 0.75 ? 1 : (1 - f) / 0.25, d = Math.cos(p.a) < 0 ? -1 : 1, ex = x + Math.cos(p.a) * L * 0.5, ey = y + Math.sin(p.a) * L * 0.5, i, S = (0.3 + 1.0 * out(gr)) * p.sz;
  al(g, a * (1 - gr)); g.strokeStyle = CS.p; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (ex - x) * k, y + (ey - y) * k); g.stroke(); g.fillStyle = CS.l; g.beginPath(); g.arc(x + (ex - x) * k, y - 6 + (ey - y) * k, 3, 0, PI * 2); g.fill();
  for (i = 0; i < 3; i++) { var q = u01((f - h * 0.55 - i * 0.05) / 0.3); if (q <= 0 || q >= 1) continue; al(g, (1 - q) * a); g.strokeStyle = i % 2 ? CS.l : CS.p; g.lineWidth = 3; g.beginPath(); g.ellipse(ex, ey - 10, 10 + 40 * q, 6 + 26 * q, 0, 0, PI * 2); g.stroke(); }
  if (gr > 0) { g.save(); g.translate(ex - d * 30 * S * (1 - sw) + d * 30 * S * sw, ey - 10); g.scale(d * S, S); g.rotate(-0.5 + 0.9 * out(sw));
    solid(g, a, CS.w, CS.k, 2.4, function () { g.beginPath(); g.moveTo(-26, -12); g.lineTo(-6, -14); g.quadraticCurveTo(10, -12, 22, -4); g.quadraticCurveTo(30, 0, 28, 6); g.lineTo(-26, 6); g.closePath(); });
    solid(g, a, CS.p, CS.k, 2, function () { g.beginPath(); g.moveTo(-26, 6); g.lineTo(28, 6); g.lineTo(27, 11); g.lineTo(-26, 11); g.closePath(); });
    al(g, a); g.strokeStyle = CS.k; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-4 + i * 5, -12); g.lineTo(2 + i * 5, -4); } g.stroke(); g.fillStyle = CS.p; g.fillRect(-24, -10, 10, 3); g.fillStyle = CS.k; g.fillRect(-26, -30, 14, 20);
    g.restore(); }
  al(g, 1);
} });
function cassie(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.5 : 0.42);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'cassie', own: 1,
    cast: function (c) { con(c); c.dim(B[0] + 0.6).castPose(CS.p).sfx('swoosh').light(c.ux, c.uy, 22, CS.l, 0.5, B[0]); c.fx('cassie_kick', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.3 : 1.1, hit: B[0] / (B[0] + 0.45), dur: B[0] + 0.45 }); c.at(B[0] * 0.6, function () { c.sfx('swell'); }); },
    beat: function (c) {
      c.boom(big ? 'quakeHit' : 'slam').shake(big ? 0.45 : 0.3).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 44, CS.l, 0.6, 0.25); if (big) c.wash(CS.k, 0.08, 0.4);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CS.p, CS.l, CS.w], c.lite ? 3 : 6, { spd: 80, up: 30, life: 0.4 }); }, 8);
    } });
}
cassie('w_cassie', false); cassie('w_cassie_x', true);



var JW2 = { k: '#14182a', b: '#2a4a8a', r: '#c8322c', s: '#d8dce8', w: '#f4f6ff' };
function shieldDisc(g, a, sq, spin) {      // 비스듬히 본 둥근 방패 (sq: 납작한 정도)
  g.save(); g.scale(1, sq); g.rotate(spin);
  solid(g, a, JW2.r, JW2.k, 2.4, function () { g.beginPath(); g.arc(0, 0, 16, 0, PI * 2); });
  solid(g, a, JW2.s, JW2.k, 1.6, function () { g.beginPath(); g.arc(0, 0, 11.5, 0, PI * 2); });
  solid(g, a, JW2.b, JW2.k, 1.4, function () { g.beginPath(); g.arc(0, 0, 7, 0, PI * 2); });
  al(g, a); g.fillStyle = JW2.w; g.fillRect(-10, -9, 6, 2); g.restore();
}
X.kind('walker_throw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 던져서 줄 끝까지 → 돌아온다 (h 에 끝에 닿는다)
  var L = p.len, h = p.hit, s = f < h ? out(f / h) : 1 - out(u01((f - h) / (1 - h - 0.1))), a = f < 0.9 ? 1 : (1 - f) / 0.1, i, px = x + Math.cos(p.a) * L * s, py = y - 10 + Math.sin(p.a) * L * s - sin(PI * s) * 6, sp = time * 30;
  for (i = 1; i < 5; i++) { var s2 = max(0, s - i * 0.05 * (f < h ? 1 : -1)); al(g, a * (0.3 - i * 0.05)); g.fillStyle = JW2.s; g.beginPath(); g.ellipse(x + Math.cos(p.a) * L * s2, y - 10 + Math.sin(p.a) * L * s2, 14, 6, 0, 0, PI * 2); g.fill(); }
  g.save(); g.translate(px, py); g.scale(p.sz, p.sz); shieldDisc(g, a, 0.45, sp); g.restore();
  al(g, 1);
} });
X.kind('walker_guard', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내 둘레에 반짝이는 보호막
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.7;
  al(g, a * 0.25); g.fillStyle = JW2.b; g.beginPath(); g.arc(t[0], t[1] - 8, 15 * q, 0, PI * 2); g.fill(); al(g, a); g.strokeStyle = JW2.w; g.lineWidth = 1.8; g.stroke(); al(g, 1);
} });
function walker(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.46 : 0.4);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'walker', own: 1,
    cast: function (c) { con(c); c.dim(B[0] + 0.7).castPose(JW2.s).sfx('whirl').light(c.ux, c.uy, 22, JW2.s, 0.5, B[0]); if (!c.calm) c.pose('back', 0.2, 4); c.fx('walker_throw', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.4 : 1.2, hit: B[0] / (B[0] + 0.6), dur: B[0] + 0.6 }); },
    beat: function (c) {
      c.boom('shieldSlam').shake(big ? 0.38 : 0.26).stop(big ? 0.05 : 0.03).light(c.cx, c.cy, 40, JW2.s, 0.6, 0.25); c.fx('walker_guard', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, dur: 0.9 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [JW2.s, JW2.r, JW2.w], c.lite ? 3 : 5, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
walker('w_walker', false); walker('w_walker_x', true);



var JQ = { k: '#1a1e2a', s: '#9aa4b8', r: '#ff3a3a', w: '#f4f8ff', b: '#5ab0ff' };
function drone(g, a) {      // 위에서 본 쇠 날개 새 (앞이 +x · 좌우가 똑같다): 가운데 몸통 · 뒤로 젖힌 날개 둘 · 붉은 눈 하나
  solid(g, a, JQ.s, JQ.k, 1.8, function () { g.beginPath(); g.moveTo(14, 0); g.lineTo(4, -4); g.lineTo(-6, -16); g.lineTo(-14, -18); g.lineTo(-8, -6); g.lineTo(-14, -3); g.lineTo(-16, 0); g.lineTo(-14, 3); g.lineTo(-8, 6); g.lineTo(-14, 18); g.lineTo(-6, 16); g.lineTo(4, 4); g.closePath(); });
  al(g, a); g.strokeStyle = JQ.k; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -4); g.lineTo(-8, -14); g.moveTo(0, 4); g.lineTo(-8, 14); g.moveTo(10, 0); g.lineTo(-12, 0); g.stroke(); g.fillStyle = JQ.w; g.fillRect(-4, -12, 5, 1.2); g.fillRect(-4, 10.8, 5, 1.2);
  g.fillStyle = JQ.r; g.beginPath(); g.arc(7, 0, 2.4, 0, PI * 2); g.fill(); g.fillStyle = W; g.fillRect(6.6, -0.8, 1.2, 1.2);
}
X.kind('joaquin_drone', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 과녁 위로 날아와 날개를 기울이며 원을 그리고, 박자마다 붉은 빛 네 줄을 한꺼번에
  var P = p.pts || [], el = f * p.dur, a = f < 0.88 ? 1 : (1 - f) / 0.12, R = 34, arr = out(u01(el / 0.14)), i, j, S = p.sz;
  var an = p.ph + el * 7, cx = p.cx + cos(an) * R, cy = p.cy - 30 + sin(an) * R * 0.45, px = x + (cx - x) * arr, py = y - 20 + (cy - y + 20) * arr, hd = an + PI / 2;
  frame(g, px, py, hd, function () { g.scale(S, S * (0.8 + 0.2 * cos(an))); drone(g, a); });
  for (j = 0; j < p.bt.length; j++) { var q = (el - p.bt[j]) / 0.16; if (q < 0 || q > 1) continue;
    g.beginPath(); P.forEach(function (e) { g.moveTo(px, py); g.lineTo(e[0], e[1] - 8); }); al(g, a * (1 - q)); g.strokeStyle = JQ.r; g.lineWidth = 4; g.stroke(); g.strokeStyle = W; g.lineWidth = 1.4; g.stroke();
    P.forEach(function (e) { tri(g, burstT(e[0], e[1] - 8, 8, 2, 11 * (1 - q * 0.4), 1, 0), JQ.w); }); }
  al(g, 1);
} });
function joaquin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.joaquinx, desc: '정찰기 둘이 엇갈려 날며 적 넷을 세 번 쏘아 모두 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.joaquin, desc: '작은 정찰기로 적 넷을 두 번 쏘아 모두 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'joaquin', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(JQ.b).sfx('leap').light(c.ux, c.uy, 22, JQ.b, 0.4, B[0]); var P = []; c.hits(function (tx, ty) { P.push([tx * 16 + 8, ty * 16 + 4]); }, 4); if (!P.length) P.push([c.cx * 16 + 8, c.cy * 16 + 4]); c.fx('joaquin_drone', { x: c.ux, y: c.uy, cx: c.cx * 16 + 8, cy: c.cy * 16 + 4, pts: P, bt: B, ph: 0, sz: big ? 2.1 : 1.8, dur: last(B) + 0.35 }); if (big) c.fx('joaquin_drone', { x: c.ux, y: c.uy, cx: c.cx * 16 + 8, cy: c.cy * 16 + 4, pts: P, bt: B, ph: PI, sz: 1.5, dur: last(B) + 0.35 }); },
    beat: function (c, i, L) {
      c.sfx(L ? 'zap' : 'arrow').shake(L ? 0.22 : 0.1).light(c.cx, c.cy, 30, JQ.r, 0.4, 0.2);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, [JQ.r, JQ.w, JQ.s], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 4);
    } });
}
U.km.joaquin = 1.12; U.km.joaquinx = 1.18;
joaquin('w_joaquin', false); joaquin('w_joaquin_x', true);



var MB = { k: '#140e0a', d: '#2a2420', s: '#4a403a', l: '#8a7a6a', w: '#6a4a2a', W: '#c89a5a', u: '#b8a088', y: '#fff0c0' };
X.kind('mbaku_peaks', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 뒤로 솟는 흰 눈 덮인 산봉우리 셋 · 포효는 겹겹의 큰 고리로만
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.75, d = p.dr, bx = x - d * 6, by = y - 4, S = p.sz, i;
  [[-30, 54, 30], [26, 48, 28], [-2, 72, 34]].forEach(function (m) { var hx = bx + m[0] * S, H = m[1] * S * up, w = m[2] * S;
    solid(g, a, '#5a6a7a', '#1a2028', 2.2, function () { g.beginPath(); g.moveTo(hx - w, by); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w, by); g.closePath(); });
    solid(g, a, '#f4f8fc', '#1a2028', 1.6, function () { g.beginPath(); g.moveTo(hx - w * 0.38, by - H * 0.62); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w * 0.42, by - H * 0.6); g.lineTo(hx + w * 0.16, by - H * 0.68); g.lineTo(hx - w * 0.04, by - H * 0.58); g.lineTo(hx - w * 0.2, by - H * 0.68); g.closePath(); }); });
  for (i = 0; i < p.rt.length; i++) for (var j = 0; j < 3; j++) { var q = (f * p.dur - p.rt[i] - j * 0.08) / 0.5; if (q <= 0 || q >= 1) continue; al(g, (1 - q) * a); g.strokeStyle = j % 2 ? MB.y : '#e8eef4'; g.lineWidth = 5 - j * 1.4; g.beginPath(); g.ellipse(x, y - 10, 16 + 60 * q, 9 + 30 * q, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('mbaku_avalanche', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 산에서 쏟아져 내린 눈사태가 맞은 이를 덮는다 (둥근 눈덩이 무리)
  var t = U.follow(V, p), k = out(u01(f / 0.45)), a = f < 0.6 ? 1 : (1 - f) / 0.4, sx = p.ox, sy = p.oy - 40, i, F = [];
  for (i = 0; i < (p.lean ? 5 : 8); i++) { var s = u01(k * 1.25 - i * 0.03), px = sx + (t[0] - sx) * s + (hs(i, p.sd) - 0.5) * 18 * s, py = sy + (t[1] - sy) * s - sin(PI * s) * 10 + (hs(i + 4, p.sd) - 0.5) * 10; F.push([px, py]); }
  al(g, a); g.fillStyle = '#8a9aaa'; foam(g, F.map(function (v) { return [v[0] + 1.5, v[1] + 2]; }), 4.4); g.fillStyle = '#f4f8fc'; foam(g, F, 4);
  if (k > 0.8) { al(g, a); g.fillStyle = '#f4f8fc'; var Q = []; for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2; Q.push([t[0] + cos(an) * 14, t[1] - 2 + sin(an) * 6]); } foam(g, Q, 3.6); }
  al(g, 1);
} });
function mbaku(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.mbakux, desc: '두 번 포효하고 나무 봉을 크게 내리쳐 둘레 2칸 적에게 모두 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.mbaku, desc: '짖듯이 호통을 치고 봉을 내리쳐 둘레 2칸 적에게 모두 220%. 두 칸 밀어내고 게이지를 30 깎는다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mbaku', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.7).castPose(MB.l).sfx('shout'); c.fx('mbaku_peaks', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.15 : 1, rt: B.map(function (v) { return v - 0.25; }), dur: last(B) + 0.6 }); B.forEach(function (v) { c.at(max(0, v - 0.25), function () { c.fx('mbaku_staff', { x: c.o[0], y: c.o[1], dr: c.o[2], sz: big ? 1.3 : 1.1, dur: 0.9 }); }); }); },
    beat: function (c, i, L) {
      var o = c.o;
      var k = 0; c.hits(function (tx, ty, n, w) { if (k++ < (c.lite ? 3 : 6)) c.fx('mbaku_avalanche', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: (o[0] - o[2] * 2) * 16 + 8, oy: o[1] * 16 + 4, lean: c.lite, dur: 0.8 }); }, 8);
      if (!L) c.boom('slam').shake(0.2).light(o[0], o[1] - 2, 30, MB.y, 0.4, 0.2);
      else { c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.06 : 0.04).light(o[0], o[1], 44, MB.y, 0.6, 0.3); c.fx('crack', { x: o[0] + o[2] * 1.1, y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: MB.k, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [MB.u, MB.W, MB.l], c.lite ? 3 : 5, { spd: 50, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.mbaku = 1.1; U.km.mbakux = 1.16;
mbaku('w_mbaku', false); mbaku('w_mbaku_x', true);



var KB = { k: '#1a1028', p: '#8a4ad8', l: '#d8c0ff', w: '#f4f0ff', o: '#ff9a3a', g: '#8a8a9a', y: '#ffe08a' };
X.kind('kate_trick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), k = out(u01(f / 0.25)), b = u01((f - 0.25) / 0.75), sx = x, sy = y - 12, dx = t[0] - sx, dy = t[1] - 10 - sy, ax = sx + dx * k, ay = sy + dy * k - sin(PI * k) * 14, i, ty = p.ty2 % 4, S = p.sz, q = out(b / 0.4), a = b < 0.5 ? 1 : (1 - b) * 2;
  frame(g, ax, ay, Math.atan2(dy, dx), function () { g.scale(1.25, 1.25); arrow(g, 1 - b * 0.8, 1, KB.p); });
  if (b <= 0) return;
  var cx = t[0], cy = t[1] - 10; al(g, a);
  if (ty === 0) { g.strokeStyle = KB.w; g.lineWidth = 1.4; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(cx + i * 6 * q * S, cy - 16 * q * S); g.lineTo(cx + i * 6 * q * S, cy + 16 * q * S); g.moveTo(cx - 16 * q * S, cy + i * 6 * q * S); g.lineTo(cx + 16 * q * S, cy + i * 6 * q * S); } g.stroke(); g.strokeStyle = KB.p; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 17 * q * S, 0, PI * 2); g.stroke(); }
  else if (ty === 1) { for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2; g.save(); g.translate(cx + cos(an) * 8 * q * S, cy + sin(an) * 5 * q * S - b * 6); solid(g, a * 0.8, KB.g, KB.k, 1.2, function () { blob(g, 7 * q * S, 3 + i, i); }); g.restore(); } }
  else if (ty === 2) { tri(g, burstT(cx, cy, 10, 3, 20 * q * S, 1, 0.2), KB.o); tri(g, burstT(cx, cy, 10, 2, 11 * q * S, 1, 0.5), KB.y); }
  else { g.fillStyle = KB.w; var P = []; for (i = 0; i < 7; i++) { var a2 = i / 7 * PI * 2; P.push([cx + cos(a2) * 12 * q * S, cy + sin(a2) * 9 * q * S]); } foam(g, P, 5 * S); g.strokeStyle = KB.l; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, 15 * q * S, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function kate(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.katex, desc: '갖가지 촉의 화살을 쏘고 마지막에 다 함께 터뜨려 적 넷에게 모두 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kate, desc: '이름표 붙은 화살 넷을 두 번 쏘아 적 넷에게 모두 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 뭐가 터질지는 쏴 봐야 안다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kate', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(KB.p).sfx('arrow').light(c.ux, c.uy, 22, KB.l, 0.4, B[0]); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) { c.fx('kate_trick', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, ty2: n + i, sz: fin ? 1.5 : 1, dur: 0.7, d: n * 0.03 }); c.burst(tx, ty - 0.4, [KB.p, KB.l, KB.w], c.lite ? 2 : 3, { spd: 50, up: 20, life: 0.35 }); }, 4);
      c.sfx(fin ? 'boom' : 'arrow').shake(L ? 0.24 : 0.1).light(c.cx, c.cy, 30, KB.l, 0.4, 0.2); if (fin) c.stop(0.04);
    } });
}
U.km.kate = 1.16; U.km.katex = 1.24;
kate('w_kate', false); kate('w_kate_x', true);



var YL = { k: '#0a1428', b: '#5ab0ff', w: '#f0faff', y: '#ffe08a', s: '#c8ccd8' };
X.kind('yelena_sting', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), h = p.hit, k = u01(f / h), b = u01((f - h) / (1 - h)), sx = x, sy = y - 12, cx = t[0], cy = t[1] - 10, i, j, fl = V.calmN ? 0 : Math.floor(time * 24), S = p.sz;
  if (k < 1) { var px = sx + (cx - sx) * k, py = sy + (cy - sy) * k; al(g, 0.6); g.strokeStyle = YL.b; g.lineWidth = 1.4; g.beginPath(); g.moveTo(px - (cx - sx) * 0.15, py - (cy - sy) * 0.15); g.lineTo(px, py); g.stroke(); frame(g, px, py, Math.atan2(cy - sy, cx - sx), function () { fp(g, [-8, -1.6, 4, -1, 8, 0, 4, 1, -8, 1.6], YL.s); g.fillStyle = YL.b; g.fillRect(-8, -1.6, 3, 3.2); }); al(g, 1); return; }
  var a = b < 0.6 ? 1 : (1 - b) / 0.4, R = 22 * S;
  al(g, a * 0.25); g.fillStyle = YL.b; g.beginPath(); g.arc(cx, cy, R * 0.8, 0, PI * 2); g.fill();
  g.beginPath(); for (i = 0; i < 6; i++) { var an = hs(i + fl, 3) * PI * 2; g.moveTo(cx, cy); for (j = 1; j <= 4; j++) g.lineTo(cx + cos(an + (hs(j + i + fl, 5) - 0.5) * 1.2) * R * j / 4, cy + sin(an + (hs(j * 2 + i, fl) - 0.5) * 1.2) * R * j / 4 * 0.8); }
  al(g, a); g.strokeStyle = YL.b; g.lineWidth = 3; g.stroke(); g.strokeStyle = YL.w; g.lineWidth = 1.2; g.stroke();
  if (b < 0.3) { tri(g, burstT(cx, cy, 8, 3, 14 * S * out(b / 0.3), 1, 0.2), YL.w); }
  al(g, 1);
} });
function yelena(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.8], w: [0.4, 0.6], k: U.km.yelenax, desc: '찌릿한 침을 두 번 쏘아 5칸 안의 적 하나에게 모두 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yelena', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(YL.b).sfx('charge').light(c.ux, c.uy, 22, YL.b, 0.4, B[0]); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; c.fx('yelena_sting', { x: c.ux, y: c.uy, tid: id, lx: q ? q[0] : c.cx, ly: q ? q[1] : c.cy, sz: 1, hit: (B[0] - 0.02) / (B[0] + 0.45), dur: B[0] + 0.45, d: -0.0 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx = q ? q[0] : c.cx, ty = q ? q[1] : c.cy;
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('yelena_sting', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, sz: 1.6, hit: gap / (gap + 0.5), dur: gap + 0.5 }); });
      c.boom(L ? 'thunder' : 'zap').shake(L ? (big ? 0.36 : 0.24) : 0.14).stop(L ? 0.05 : 0.02).light(tx, ty, 36, YL.b, 0.7, 0.25); if (L && big) c.wash(YL.k, 0.08, 0.4);
      c.hits(function (x2, y2) { c.burst(x2, y2 - 0.4, [YL.b, YL.w, YL.y], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.yelenax = 1.03;
yelena('w_yelena', false); yelena('w_yelena_x', true);



var AT = { k: '#081a2a', b: '#2a8ad8', l: '#a8e8ff', w: '#f0fbff', s: '#8a96aa', m: '#3a4a5a', d: '#1a3a5a', g: '#ffd24a' };
X.kind('attuma_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 바퀴 휘도는 양날 무기와 물살 띠, 둘레의 말리는 물결
  var k = out(u01(f / 0.45)), a = f < 0.65 ? 1 : (1 - f) / 0.35, R = p.r, an = -PI / 2 + k * PI * 2 * p.dr, i, P = [];
  for (i = 0; i <= 16; i++) { var b2 = an - p.dr * i / 16 * PI * 1.4; P.push([x + cos(b2) * R * (0.9 - i * 0.02), y - 8 + sin(b2) * R * 0.45]); }
  al(g, a); g.lineCap = 'round'; g.strokeStyle = AT.k; g.lineWidth = 9; g.beginPath(); P.forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](v[0], v[1]); }); g.stroke(); g.strokeStyle = AT.b; g.lineWidth = 6; g.stroke(); g.strokeStyle = AT.l; g.lineWidth = 1.6; g.stroke(); g.lineCap = 'butt';
  g.fillStyle = AT.w; foam(g, P.filter(function (v, j) { return j % 3 === 0; }), 3.6);
  frame(g, x, y - 8, an, function () { g.scale(0.7, 0.55);
    al(g, a); g.fillStyle = AT.k; g.fillRect(-R * 0.95, -2.4, R * 1.9, 4.8); g.fillStyle = AT.m; g.fillRect(-R * 0.95, -1.4, R * 1.9, 2.8);
    for (var s = -1; s < 2; s += 2) solid(g, a, AT.s, AT.k, 2, function () { g.beginPath(); g.moveTo(s * R * 0.7, -3); g.quadraticCurveTo(s * R * 0.85, -18, s * R * 1.1, -14); g.quadraticCurveTo(s * R * 1.02, 0, s * R * 1.1, 14); g.quadraticCurveTo(s * R * 0.85, 18, s * R * 0.7, 3); g.closePath(); }); });
  al(g, 1);
} });
X.kind('attuma_whale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물 위로 솟구쳤다 내려앉는 고래 (옆모습 · 짙은 윤곽) · 내려앉으면 말리는 물결과 거품
  var d = p.dr, k = f / 0.6, a = f < 0.85 ? 1 : (1 - f) / 0.15, S = p.sz, i;
  if (k < 1) { var px = x - d * 50 + d * 100 * k, py = y + 6 - sin(PI * k) * 60, an = -d * (PI / 2) * (1 - 2 * k) * 0.55;
    g.save(); g.translate(px, py); g.rotate(an); g.scale(d * S, S);
    solid(g, a, AT.d, AT.k, 2.4, function () { g.beginPath(); g.moveTo(30, -2); g.quadraticCurveTo(28, -14, 10, -15); g.quadraticCurveTo(-14, -14, -26, -4); g.lineTo(-38, -12); g.lineTo(-36, 0); g.lineTo(-38, 12); g.lineTo(-26, 4); g.quadraticCurveTo(-10, 12, 10, 11); g.quadraticCurveTo(28, 10, 30, -2); g.closePath(); });
    solid(g, a, AT.l, AT.k, 1.6, function () { g.beginPath(); g.moveTo(28, 3); g.quadraticCurveTo(10, 11, -14, 6); g.quadraticCurveTo(6, 6, 28, 3); g.closePath(); });
    solid(g, a, AT.d, AT.k, 1.6, function () { g.beginPath(); g.moveTo(6, 6); g.lineTo(-4, 16); g.lineTo(2, 6); g.closePath(); });
    al(g, a); g.fillStyle = AT.w; g.beginPath(); g.arc(18, -5, 2, 0, PI * 2); g.fill(); g.fillStyle = AT.k; g.beginPath(); g.arc(18.4, -5, 1, 0, PI * 2); g.fill();
    g.restore(); al(g, a * 0.7); g.fillStyle = AT.w; foam(g, [[px - d * 20, py + 14], [px - d * 30, py + 20], [px - d * 26, py + 8]], 3.4); }
  var b = u01((f - 0.55) / 0.45); if (b > 0) { var q = out(b / 0.5), P = []; for (i = 0; i < 12; i++) { var a2 = i / 12 * PI * 2; P.push([x + d * 50 + cos(a2) * 40 * q * S, y + 4 + sin(a2) * 16 * q * S - 16 * sin(PI * q) * (i % 2)]); } al(g, (1 - b) * a); g.strokeStyle = AT.b; g.lineWidth = 6; g.beginPath(); g.ellipse(x + d * 50, y + 4, 40 * q * S, 16 * q * S, 0, 0, PI * 2); g.stroke(); g.fillStyle = AT.w; foam(g, P, 4.2); }
  al(g, 1);
} });
function attuma(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.attumax, desc: '큰 무기를 두 번 휘돌리고 고래를 솟구쳐 내려앉혀 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.attuma, desc: '큰 무기를 두 번 휘돌리며 물살과 함께 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'attuma', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.7).castPose(AT.l).sfx('whirl').light(c.ux, c.uy, 30, AT.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); if (big) c.at(B[1] + 0.02, function () { c.fx('attuma_whale', { x: c.o[0], y: c.o[1], dr: c.o[2], sz: 1.25, dur: (B[2] - B[1]) / 0.55 + 0.1 }); }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      if (!fin) { c.fx('attuma_spin', { x: o[0], y: o[1], r: big ? 44 : 40, dr: i % 2 ? -o[2] : o[2], dur: 0.7 }); c.sfx('whirl'); }
      c.boom(L ? 'water' : 'wind').shake(L ? (big ? 0.45 : 0.3) : 0.16).stop(L ? 0.05 : 0.02).light(o[0], o[1], 46, AT.l, 0.6, 0.25); if (fin) c.wash(AT.d, 0.1, 0.6);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AT.l, AT.w, AT.b], c.lite ? 3 : 6, { spd: 50, up: 70, life: 0.55, grav: 170 }); }, 8);
    } });
}
U.km.attuma = 1.06; U.km.attumax = 1.1;
attuma('w_attuma', false); attuma('w_attuma_x', true);

})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;

function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}

function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }

function aim(V, p, x, y) { var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2; return { a: Math.atan2(dy, dx), D: max(10, Math.sqrt(dx * dx + dy * dy)), t: t }; }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }

function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }

function face(c) { var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); return en ? (ex / en < c.ux ? -1 : 1) : c.s0; }      // 제 몸에 거는 기술: 적이 많은 쪽을 본다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }


var OM = { gold: '#e8b848', gdk: '#5a3a08', ghi: '#fff0b0', deep: '#0f3d6e', sea: '#2b87c8', sky: '#8fdcf0', foam: '#f4fdff' };
function trident(g, s) {      // 위(-y)로 선 삼지창: 금빛 자루 · 가지 셋과 미늘
  g.fillStyle = OM.gdk; g.fillRect(-1.4 * s, -8 * s, 2.8 * s, 34 * s); g.fillStyle = OM.gold; g.fillRect(-0.7 * s, -8 * s, 1.4 * s, 34 * s);
  [-1, 0, 1].forEach(function (k) { g.fillStyle = OM.gdk; poly(g, [[k * 6 * s - 1.4 * s, -8 * s], [k * 6 * s + 1.4 * s, -8 * s], [k * 6 * s + 1.2 * s, -20 * s - (k ? 0 : 4 * s)], [k * 6 * s, -24 * s - (k ? 0 : 4 * s)], [k * 6 * s - 1.2 * s, -20 * s - (k ? 0 : 4 * s)]]); g.fillStyle = OM.ghi; g.fillRect(k * 6 * s - 0.4 * s, -20 * s, 0.8 * s, 10 * s); });
  g.fillStyle = OM.gdk; g.beginPath(); g.moveTo(-7.4 * s, -8 * s); g.quadraticCurveTo(0, -3 * s, 7.4 * s, -8 * s); g.lineTo(7.4 * s, -6 * s); g.quadraticCurveTo(0, -0.6 * s, -7.4 * s, -6 * s); g.fill();
}
function curl(g, H, w, a) {      // 끝이 말려 부서지는 파도 (네 겹, +x 로 말린다)
  [[OM.foam, 1.08], [OM.sky, 0.98], [OM.sea, 0.84], [OM.deep, 0.5]].forEach(function (C) { var h = H * C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-10, 6); g.quadraticCurveTo(10, -h * 0.3, 22, -h * 0.76); g.quadraticCurveTo(32, -h * 1.18, 50, -h * 0.9); g.quadraticCurveTo(58, -h * 0.66, 51, -h * 0.42 + 2 * sin(w)); g.quadraticCurveTo(46, -h * 0.62, 40, -h * 0.5); g.quadraticCurveTo(52, -h * 0.1, 64, 6); g.closePath(); g.fill(); });
  g.fillStyle = OM.foam; for (var i = 0; i < 5; i++) { blob(g, 30 + i * 5.4, -H * (1.02 - Math.abs(i - 2) * 0.06) + sin(w + i) * 1.2, 3.4, 2.4); g.fill(); }
}
X.kind('orm_tide', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), s = c < -0.1 ? -1 : 1, i, sw = out(u01((f - 0.14) / 0.08)), fin = u01((f - 0.56) / 0.38), w = V.calmN ? 0 : f * 16;
  if (f < 0.4) { g.globalAlpha = a * (1 - u01((f - 0.3) / 0.1)); g.save(); g.translate(x + s * 6, y - 10); g.rotate(s * sw * 1.9); trident(g, p.big ? 1.3 : 1.2); g.restore(); }
  for (i = 0; i < 5; i++) { var q = u01((f - 0.2 - i * 0.04) / 0.3); if (q <= 0 || q >= 1) continue; var u = (i + 0.6) / 5.4 * p.len, px = x + c * u, py = y + 4 + sn * u, h = 40 * sin(PI * q) * (p.big ? 1.15 : 1);      // 차례로 솟는 물기둥
    [[OM.deep, 9], [OM.sea, 7], [OM.sky, 4], [OM.foam, 1.4]].forEach(function (k) { g.globalAlpha = a; g.fillStyle = k[0]; g.beginPath(); g.moveTo(px - k[1], py); g.quadraticCurveTo(px - k[1] * 0.8, py - h * 0.6, px + sin(q * 9) * 2, py - h); g.quadraticCurveTo(px + k[1] * 0.8, py - h * 0.6, px + k[1], py); g.closePath(); g.fill(); });
    g.fillStyle = OM.foam; blob(g, px, py - h, 5, 3); g.fill(); blob(g, px, py + 1, 11, 3); g.fill(); }
  if (fin > 0) { var fr = out(fin) * (p.len + 30), fa = 1 - u01((fin - 0.8) / 0.2), H = p.big ? 50 : 42;      // 줄 전체를 덮는 큰 물결
    g.globalAlpha = a * fa * 0.6; frame(g, x, y + 2, p.a, function () { g.fillStyle = OM.sea; lens(g, 0, fr, 10); g.fill(); g.fillStyle = OM.foam; for (i = 0; i < 6; i++) { blob(g, fr * (i + 0.5) / 6, sin(i * 2 + w) * 4, 3, 2); g.fill(); } });
    g.save(); g.translate(x + c * (fr - 40) , y + 6 + sn * (fr - 40)); if (s < 0) g.scale(-1, 1); curl(g, H, w, a * fa); g.restore(); }
  g.globalAlpha = 1;
} });
function orm(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16 + 8;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'orm', own: 1,
    cast: function (c) { cast0(c, OM.sea, 'rise', 0.2, 3); c.sfx('water'); c.fx('orm_tide', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('water').shake(0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [OM.sky, OM.foam, OM.sea], 4, { spd: 50, up: 50, life: 0.5, grav: 140, size: 2 }); }, 6);
      c.at(0.2, function () { c.sfx('water'); }); c.at(1.05, function () { c.boom('water').shake(big ? 0.36 : 0.28).stop(0.06).flash(OM.sky, 0.14); });
    } });
}
orm('w_orm', false); orm('w_orm_x', true);


var EN = { pink: '#ff7ad0', pdk: '#5a1050', phi: '#ffe0f4', vio: '#a07aff', sky: '#bfe8ff', gold: '#ffe08a' };
X.kind('endo_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.18) / 0.22)), Lr = p.len * 0.85, px = x + c * Lr * q, py = y - 8 + sn * Lr * q, i, fin = u01((f - 0.5) / 0.4), B = p.big ? 1.15 : 1;
  if (f < 0.24) for (i = 0; i < 3; i++) { var an = f * 26 + i * 2.1; g.globalAlpha = a * 0.8; frame(g, x, y - 10, an, function () { g.fillStyle = i % 2 ? EN.sky : EN.pink; lens(g, 6, 20, 2.4); g.fill(); }); }      // 몸을 휘감는 신수
  if (q > 0 && fin < 0.5) { g.globalAlpha = a * (1 - fin * 2); frame(g, x, y - 8, p.a, function () { var L0 = Lr * q; g.fillStyle = EN.pdk; lens(g, 0, L0 + 8, 8); g.fill(); g.fillStyle = EN.pink; lens(g, L0 * 0.1, L0 + 6, 6); g.fill(); g.fillStyle = EN.phi; lens(g, L0 * 0.4, L0 + 4, 2.4); g.fill(); }); g.fillStyle = W; blob(g, px, py, 6, 6); g.fill(); }      // 분홍빛 꼬리
  if (fin > 0) { var e = out(u01(fin / 0.3)), fa = 1 - u01((fin - 0.75) / 0.25), R = 44 * B * (0.6 + 0.4 * e), s = c < -0.1 ? -1 : 1, rot = -0.6 + e * 1.4;      // 큰 발차기 호
    g.save(); g.translate(px - s * 26, py + 10); if (s < 0) g.scale(-1, 1); g.rotate(rot); [[EN.pdk, 1.3], [EN.vio, 1.1], [EN.pink, 0.85], [EN.phi, 0.32]].forEach(function (k) { g.globalAlpha = a * fa; g.fillStyle = k[0]; g.beginPath(); g.arc(0, 0, R, -PI * 0.9, PI * 0.1); g.arc(0, -6 * k[1], R - 12 * k[1], PI * 0.1, -PI * 0.9, true); g.closePath(); g.fill(); }); g.restore();
    for (i = 0; i < (p.lean ? 4 : 12); i++) { var an2 = hs(i, p.sd) * PI * 2, d = out(fin) * (20 + hs(i + 3, p.sd) * 40); g.globalAlpha = a * (1 - fin); g.fillStyle = i % 3 ? EN.phi : EN.gold; g.save(); g.translate(px + cos(an2) * d, py + sin(an2) * d * 0.7); g.fillRect(-3, -0.6, 6, 1.2); g.fillRect(-0.6, -3, 1.2, 6); g.restore(); } }
  g.globalAlpha = 1;
} });
function endorsi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'endorsi', own: 1,
    cast: function (c) { cast0(c, EN.pink, 'back', 0.2, 3); c.sfx('magic'); c.fx('endo_run', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, EN.pink, 0.4, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [EN.pink, EN.phi, EN.vio], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6);
      c.at(0.95, function () { c.boom('kick').sfx('star').shake(big ? 0.36 : 0.28).stop(0.07).flash(EN.pink, 0.15); });
    } });
}
endorsi('w_endorsi', false); endorsi('w_endorsi_x', true);


var BA = { dark: '#0e0a1e', ddk: '#000000', blue: '#3a7aff', bhi: '#bfe0ff', pet: '#4a8aff', pdk: '#122a6a', phi: '#dff0ff' };
function bolt(g, L, sd, w) { var P = [[0, 0]], i; for (i = 1; i <= 8; i++) P.push([L * i / 8, (hs(i, sd) - 0.5) * 14 * (i < 8 ? 1 : 0)]); g.beginPath(); g.moveTo(0, 0); P.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.lineWidth = w; g.stroke(); }
X.kind('bam_needle', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), i, k, gq = out(u01(f / 0.2)), th = u01((f - 0.2) / 0.16), fin = u01((f - 0.54) / 0.4), L = p.len, B = p.big ? 1.15 : 1;
  frame(g, x, y - 8, p.a, function () {
    if (f < 0.42) { for (i = 0; i < (p.lean ? 4 : 10); i++) { var an = hs(i, p.sd) * PI * 2 + f * 8, d = (1 - gq) * 30 + 6; g.globalAlpha = a * 0.8; g.fillStyle = i % 2 ? BA.blue : BA.dark; blob(g, 4 + cos(an) * d, sin(an) * d, 2, 2); g.fill(); }      // 모여드는 검은 신수
      g.globalAlpha = a * gq; g.fillStyle = BA.blue; blob(g, 4, 0, 12 * gq, 12 * gq); g.fill(); g.fillStyle = BA.dark; blob(g, 4, 0, 10 * gq, 10 * gq); g.fill(); g.fillStyle = BA.bhi; blob(g, 1, -3, 2.4 * gq, 1.6 * gq); g.fill(); }
    if (th > 0 && fin < 0.6) { var Ln = L * out(th), fa = 1 - u01(fin / 0.6); g.globalAlpha = a * fa * 0.5; g.fillStyle = BA.blue; lens(g, 0, Ln + 10, 7); g.fill(); g.globalAlpha = a * fa; g.fillStyle = BA.pdk; lens(g, 0, Ln + 8, 3); g.fill(); g.fillStyle = W; lens(g, 2, Ln + 6, 1.2); g.fill();      // 검은 번개를 두른 바늘
      for (k = 0; k < 3; k++) { g.strokeStyle = k ? BA.dark : BA.blue; g.globalAlpha = a * fa * (V.calmN ? 0.5 : 0.5 + 0.5 * sin(f * 60 + k)); g.save(); g.translate(0, (k - 1) * 4); bolt(g, Ln, p.sd + k * 7 + ((f * 20) | 0), k ? 1.4 : 2.4); g.restore(); } }
    if (fin > 0) { var e = out(u01(fin / 0.35)), fa2 = 1 - u01((fin - 0.75) / 0.25), sc = u01((fin - 0.6) / 0.4);      // 끝에서 크게 피는 푸른 꽃
      g.save(); g.translate(L, 0); g.rotate(-p.a); for (k = 0; k < 2; k++) for (i = 0; i < 8; i++) { var an2 = i * PI / 4 + k * PI / 8 + f, R = (k ? 22 : 34) * B * e, d2 = sc * 50;
        g.save(); g.rotate(an2); g.translate(d2, 0); g.globalAlpha = a * fa2; [[BA.pdk, 1.15], [k ? BA.blue : BA.pet, 1], [BA.phi, 0.4]].forEach(function (c2) { g.fillStyle = c2[0]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(R * 0.5, -R * 0.32 * c2[1], R * (0.6 + 0.4 * c2[1]), 0); g.quadraticCurveTo(R * 0.5, R * 0.32 * c2[1], 0, 0); g.fill(); }); g.restore(); }
      g.globalAlpha = a * fa2; g.fillStyle = BA.dark; blob(g, 0, 0, 6 * B, 6 * B); g.fill(); g.fillStyle = BA.bhi; blob(g, 0, 0, 2.6, 2.6); g.fill(); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function bam(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'bam', own: 1,
    cast: function (c) { cast0(c, BA.blue, 'sink', 0.3, 2); c.sfx('dark'); c.fx('bam_needle', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.at(0.1, function () { c.boom('zap').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [BA.blue, BA.bhi, BA.dark], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6); });
      c.at(0.75, function () { c.boom('thunder').sfx('star').shake(big ? 0.34 : 0.26).flash(BA.blue, 0.15); });
    } });
}
bam('w_bam', false); bam('w_bam_x', true);


var KH = { top: '#bfe8ff', l: '#4a9ae8', r: '#2a6ab8', dk: '#0e2a5a', glow: '#8ad8ff', w: '#f4fbff' };
function cube(g, s, sp) {      // 빛나는 네모 등대: 윗면 · 두 옆면 (세 겹 명암)과 가운데 빛
  var c = cos(sp), w = 6 * s, h = 3.4 * s;
  g.fillStyle = KH.dk; poly(g, [[0, -h - 1.2 * s], [w + 1.2 * s, 0], [w + 1.2 * s, 7.6 * s], [0, 7.6 * s + h + 1 * s], [-w - 1.2 * s, 7.6 * s], [-w - 1.2 * s, 0]]);
  g.fillStyle = KH.l; poly(g, [[-w, 0], [0, h], [0, h + 7 * s], [-w, 7 * s]]); g.fillStyle = KH.r; poly(g, [[w, 0], [0, h], [0, h + 7 * s], [w, 7 * s]]); g.fillStyle = KH.top; poly(g, [[0, -h], [w, 0], [0, h], [-w, 0]]);
  g.fillStyle = KH.w; blob(g, c * 2 * s, 0, 1.6 * s, 1 * s); g.fill();
}
X.kind('khun_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), T = p.T, n = T.length, i, j, up = out(u01(f / 0.16)), fly = out(u01((f - 0.18) / 0.22)), fin = u01((f - 0.56) / 0.34), S = p.big ? 1.35 : 1.2, P = [];
  for (i = 0; i < n; i++) { var an = i * PI / 2 + f * 2, ox = x + cos(an) * 20, oy = y - 22 - up * 8 + sin(an) * 8, tx = T[i][0] * 16 + 8, ty = T[i][1] * 16 - 22; P.push([ox + (tx - ox) * fly, oy + (ty - oy) * fly - sin(PI * fly) * 20, tx, ty]); }
  if (fin > 0) { var fa = 1 - u01((fin - 0.7) / 0.3); g.strokeStyle = KH.glow; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { g.globalAlpha = a * fa * 0.85; g.lineWidth = 3; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[i][0] + (P[j][0] - P[i][0]) * out(fin * 1.5), P[i][1] + (P[j][1] - P[i][1]) * out(fin * 1.5)); g.stroke(); g.strokeStyle = KH.w; g.lineWidth = 1; g.stroke(); g.strokeStyle = KH.glow; }      // 계산의 그물
    for (i = 0; i < n; i++) { g.globalAlpha = a * fa * 0.6; g.strokeStyle = KH.glow; g.lineWidth = 1.4; g.strokeRect(P[i][2] - 10 - fin * 12, P[i][3] + 12 - 10 - fin * 12, 20 + fin * 24, 20 + fin * 24); } }
  for (i = 0; i < n; i++) { var bq = u01((f - 0.36 - i * 0.03) / 0.14); if (bq > 0 && bq < 1) { g.globalAlpha = a * sin(PI * bq); g.fillStyle = KH.glow; poly(g, [[P[i][0] - 4, P[i][1] + 6], [P[i][0] + 4, P[i][1] + 6], [P[i][2] + 8, P[i][3] + 24], [P[i][2] - 8, P[i][3] + 24]]); g.fillStyle = KH.w; poly(g, [[P[i][0] - 1, P[i][1] + 6], [P[i][0] + 1, P[i][1] + 6], [P[i][2] + 2, P[i][3] + 24], [P[i][2] - 2, P[i][3] + 24]]); }      // 내리꽂는 빛
    g.globalAlpha = a * 0.35; g.fillStyle = KH.glow; blob(g, P[i][0], P[i][1] + 3, 10 * S, 9 * S); g.fill(); g.globalAlpha = a * (1 - u01((f - 0.86) / 0.14)); g.save(); g.translate(P[i][0], P[i][1]); cube(g, S, f * 6 + i); g.restore(); }
  g.globalAlpha = 1;
} });
function khun(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'khun', own: 1,
    cast: function (c) { cast0(c, KH.glow, 'sink', 0.3, 2); c.sfx('magic'); },
    beat: function (c) {
      var T = []; c.hits(function (x, y) { T.push([x, y]); }, 4); if (T.length < 2 && c.u) { var T1 = T[0]; T = T1 ? [T1] : []; c.near(c.u.x, c.u.y, 9, function (x, y) { if (T.length < 4 && !(T1 && x === T1[0] && y === T1[1])) T.push([x, y]); }, 8); } if (!T.length) T.push([c.cx, c.cy]);      // 박자의 ids 가 하나뿐이면 가까운 적 넷으로 (그림만)
      c.fx('khun_net', { x: c.ux, y: c.uy, T: T, big: big, dur: 1.7 });
      c.at(0.62, function () { c.boom('zap').shake(0.2); T.forEach(function (q) { c.burst(q[0], q[1] - 0.3, [KH.glow, KH.w], 3, { spd: 50, up: 20, life: 0.4, size: 2 }); }); });
      c.at(1.0, function () { c.sfx('star').shake(big ? 0.3 : 0.22).flash(KH.glow, 0.14); });
    } });
}
khun('w_khun', false); khun('w_khun_x', true);


var RK = { red: '#d84a2a', rdk: '#4a1008', rhi: '#ff9a6a', wood: '#7a5028', wdk: '#2a1a0a', steel: '#dce4f0', sdk: '#2a2e3a', rock: '#8a7e70', rok: '#3a342c', rhi2: '#bcb0a0', dust: '#c8a878' };
function bigspear(g, s) { g.fillStyle = RK.wdk; g.fillRect(-20 * s, -1.8 * s, 34 * s, 3.6 * s); g.fillStyle = RK.wood; g.fillRect(-19 * s, -1 * s, 32 * s, 2 * s); g.fillStyle = RK.sdk; poly(g, [[13 * s, -5 * s], [30 * s, 0], [13 * s, 5 * s], [16 * s, 0]]); g.fillStyle = RK.steel; poly(g, [[14 * s, -3.6 * s], [27 * s, 0], [14 * s, 3.6 * s], [16.6 * s, 0]]); g.fillStyle = W; g.fillRect(16 * s, -0.4 * s, 9 * s, 0.8 * s); }
X.kind('rak_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), Lr = p.len * 0.8, q = out(u01((f - 0.16) / 0.24)), i, fin = u01((f - 0.5) / 0.4), S = p.big ? 1.35 : 1.2, ex = x + c * Lr, ey = y + sn * Lr;
  if (f < 0.22) { var sw = sin(f * 30) * 0.6; g.globalAlpha = a; g.save(); g.translate(x - c * 8, y + 2); g.rotate(p.a + PI + sw); band(g, [[0, 0], [10, -2], [20, 2], [28, -1]], 5, 1, RK.rdk, RK.red, RK.rhi, a); g.fillStyle = RK.rdk; for (i = 0; i < 4; i++) poly(g, [[4 + i * 6, -3], [6 + i * 6, -7], [8 + i * 6, -2.4]]); g.restore(); }      // 휘두르는 붉은 꼬리
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var u = u01(q - i * 0.06); if (u <= 0 || fin > 0.5) continue; var dx2 = x + c * Lr * u, dy2 = y + 6 + sn * Lr * u, h = u01((f - 0.16 - i * 0.03) * 2.5); g.globalAlpha = a * 0.5 * (1 - h); g.fillStyle = RK.dust; blob(g, dx2, dy2 - h * 6, 5 + h * 8, 3 + h * 4); g.fill(); }      // 흙먼지
  if (fin > 0) { var br = u01((fin - 0.3) / 0.5), fa = 1 - u01((fin - 0.8) / 0.2), R = p.big ? 24 : 20, bx = ex + c * 18, by = ey - 8;      // 꿰뚫려 쪼개지는 바위
    if (br <= 0) { var P = [], T2 = []; for (i = 0; i < 11; i++) { var an = i * PI * 2 / 11, rr = R * (0.8 + hs(i, 31) * 0.35) * (an > 0 && an < PI ? 0.9 : 1.05); P.push([bx + cos(an) * rr * 1.15, by + sin(an) * rr * 0.85]); }      // 울퉁불퉁한 바위 윤곽
      g.globalAlpha = a; g.fillStyle = RK.rok; g.save(); g.translate(bx, by); g.scale(1.08, 1.08); g.translate(-bx, -by); poly(g, P); g.restore(); g.fillStyle = RK.rock; poly(g, P);
      g.fillStyle = RK.rhi2; poly(g, P.filter(function (q) { return q[1] <= by + 2; }).concat([[bx + R * 0.6, by - 2], [bx - R * 0.8, by + 1]]));      // 위쪽 밝은 면
      g.fillStyle = '#5e554a'; poly(g, P.filter(function (q) { return q[1] >= by + R * 0.3; }).concat([[bx - R * 0.6, by + R * 0.45]]));      // 아래쪽 그늘
      g.strokeStyle = RK.rok; g.lineWidth = 1.6; [[-0.3, 0.6, 3], [0.5, -0.2, 4], [0.1, 0.9, 2]].forEach(function (k2, j) { var e2 = u01(fin / 0.3); g.beginPath(); g.moveTo(bx - c * 4, by); for (var m = 1; m <= k2[2]; m++) g.lineTo(bx + (k2[0] * m * 6 + (hs(m + j * 5, 7) - 0.5) * 6) * e2, by + (k2[1] * m * 5 + (hs(m + j * 9, 7) - 0.5) * 5) * e2); g.stroke(); }); }      // 불규칙한 금 셋
    else for (i = 0; i < 7; i++) { var an2 = i * PI * 2 / 7 + 0.3, d = out(br) * (20 + hs(i, p.sd) * 24), r2 = R * (0.35 + hs(i + 5, p.sd) * 0.25); g.globalAlpha = a * fa; g.save(); g.translate(bx + cos(an2) * d, by + sin(an2) * d * 0.7 + br * br * 18); g.rotate(br * (i % 2 ? 2.4 : -2.4));      // 모난 돌 조각
      var Q = [[-r2, -r2 * 0.6], [r2 * 0.4, -r2], [r2, -r2 * 0.1], [r2 * 0.6, r2 * 0.8], [-r2 * 0.7, r2 * 0.6]]; g.fillStyle = RK.rok; g.save(); g.scale(1.15, 1.15); poly(g, Q); g.restore(); g.fillStyle = RK.rock; poly(g, Q); g.fillStyle = RK.rhi2; poly(g, [Q[0], Q[1], Q[2], [0, -r2 * 0.1]]); g.restore(); } }
  var sp = fin > 0 ? Lr + 6 + 30 * out(u01(fin / 0.3)) : Lr * q, fa2 = 1 - u01((f - 0.84) / 0.16);
  g.globalAlpha = a * fa2; frame(g, x, y - 8, f < 0.16 ? p.a - 0.8 + out(f / 0.16) * 0.8 : p.a, function () { g.translate(sp, 0); bigspear(g, S); if (q > 0 && q < 1) { g.globalAlpha *= 0.5; g.fillStyle = RK.red; for (i = 0; i < 3; i++) { g.save(); g.translate(-20 - i * 8, (i - 1) * 7); lens(g, -24, 0, 1.4); g.fill(); g.restore(); } } });
  g.globalAlpha = 1;
} });
function rak(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rak', own: 1,
    cast: function (c) { cast0(c, RK.red, 'back', 0.2, 4); c.sfx('shout'); c.fx('rak_charge', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [RK.dust, RK.red, W], 4, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6);
      c.at(1.05, function () { c.boom('quakeHit').sfx('iceBreak').shake(big ? 0.4 : 0.3).stop(0.07).flash(RK.rhi2, 0.12); });
    } });
}
rak('w_rak', false); rak('w_rak_x', true);


var BE = { sh: '#120a1e', rim: '#5a2a8a', vio: '#a06aff', vhi: '#e8d8ff', wing: '#3a2a5a', eye: '#c88aff', heal: '#7aeea0' };
function antsh(g, s, open) {      // 어둠 속의 보랏빛 두 눈과 크게 펼친 투명한 날개 넷 (몸은 그리지 않는다)
  [-1, 1].forEach(function (k) { [[1.0, 34, 9], [0.45, 26, 7]].forEach(function (w) { g.save(); g.rotate(k * (w[0] + 0.45 * open)); g.globalAlpha *= 0.32; g.fillStyle = BE.vhi; g.beginPath(); g.ellipse(0, -w[1] * s * 0.55, w[2] * s, w[1] * s * 0.62, 0, 0, PI * 2); g.fill(); g.globalAlpha /= 0.32;
    g.strokeStyle = BE.vio; g.lineWidth = 1.2 * s; g.beginPath(); g.ellipse(0, -w[1] * s * 0.55, w[2] * s, w[1] * s * 0.62, 0, 0, PI * 2); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -w[1] * s * 1.1); g.stroke(); g.restore(); }); });
  g.globalAlpha *= 0.6; g.fillStyle = BE.sh; blob(g, 0, -4 * s, 14 * s, 10 * s); g.fill(); g.globalAlpha /= 0.6;
  [-1, 1].forEach(function (k) { g.globalAlpha *= 0.5; g.fillStyle = BE.vio; blob(g, k * 5 * s, -5 * s, 5 * s, 3 * s); g.fill(); g.globalAlpha /= 0.5; g.fillStyle = BE.eye; frame(g, k * 5 * s, -5 * s, k * -0.3, function () { lens(g, -3.6 * s, 3.6 * s, 1.6 * s); g.fill(); }); g.fillStyle = W; blob(g, k * 5 * s, -5.2 * s, 1 * s, 0.6 * s); g.fill(); });
}
X.kind('beru_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), T = p.T, i, k, up = out(u01(f / 0.18)), open = f < 0.5 ? 1 : 0.3 + 0.7 * u01((f - 0.56) / 0.1), fin = u01((f - 0.56) / 0.36), S = p.big ? 1.5 : 1.35;
  g.globalAlpha = a * up * (1 - u01((f - 0.8) / 0.15)) * 0.9; g.save(); g.translate(x - p.s * 6, y - 26 - 6 * up); antsh(g, S, open); g.restore();
  for (k = 0; k < 4; k++) { var q = u01((f - 0.18 - k * 0.06) / 0.3); if (q <= 0 || q >= 1) continue; var R = 10 + q * 60, P = [];      // 날카로운 울부짖음
    for (i = 0; i <= 16; i++) { var an = i * PI / 8, rr = R + (i % 2 ? 5 : -3); P.push([x + cos(an) * rr, y - 24 + sin(an) * rr * 0.6]); } g.globalAlpha = a * (1 - q); g.strokeStyle = BE.vio; g.lineWidth = 2.6; g.beginPath(); P.forEach(function (pt, j) { g[j ? 'lineTo' : 'moveTo'](pt[0], pt[1]); }); g.stroke(); }
  if (f > 0.24 && f < 0.5) T.forEach(function (t, j) { var tx = t[0] * 16 + 8, ty = t[1] * 16 - 8; g.globalAlpha = a * 0.7 * sin(PI * u01((f - 0.24) / 0.26)); g.strokeStyle = BE.vio; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 8; i++) { var u = i / 8; g[i ? 'lineTo' : 'moveTo'](x + (tx - x) * u + (i % 2 ? 3 : -3), y - 24 + (ty - y + 24) * u); } g.stroke(); });
  if (fin > 0) T.forEach(function (t, j) { var e = u01(fin * 1.6 - j * 0.12), fa = 1 - u01((fin - 0.75) / 0.25), tx = t[0] * 16 + 8, ty = t[1] * 16 - 10; if (e <= 0) return;      // 큰 발톱 자국 셋
    for (k = -1; k <= 1; k++) { g.save(); g.translate(tx + k * 11, ty); g.rotate(-0.7); g.globalAlpha = a * fa; g.fillStyle = BE.sh; lens(g, -36, -36 + 72 * out(e), 6.8); g.fill(); g.fillStyle = BE.vio; lens(g, -34, -34 + 68 * out(e), 4.4); g.fill(); g.fillStyle = BE.vhi; lens(g, -28, -28 + 56 * out(e), 1.6); g.fill(); g.restore(); } });
  if (p.big && fin > 0) { for (i = 0; i < 8; i++) { var h = (fin * 1.4 + hs(i, p.sd)) % 1; g.globalAlpha = a * sin(PI * h) * 0.8; g.fillStyle = BE.heal; g.fillRect(x + (hs(i + 3, p.sd) - 0.5) * 70 - 2, y + 4 - h * 30, 4, 1.2); g.fillRect(x + (hs(i + 3, p.sd) - 0.5) * 70 - 0.6, y + 2.6 - h * 30, 1.2, 4); } }
  g.globalAlpha = 1;
} });
function beru(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'beru', own: 1,
    cast: function (c) { cast0(c, BE.vio, 'rise', 0.3, 3); c.sfx('dark'); },
    beat: function (c) {
      var T = []; c.hits(function (x, y) { T.push([x, y]); }, 4); if (T.length < 2 && c.u) { var T1 = T[0]; T = T1 ? [T1] : []; c.near(c.u.x, c.u.y, 9, function (x, y) { if (T.length < 4 && !(T1 && x === T1[0] && y === T1[1])) T.push([x, y]); }, 8); } if (!T.length) T.push([c.cx, c.cy]);      // 박자의 ids 가 하나뿐이면 가까운 적 넷으로 (그림만)
      c.fx('beru_roar', { x: c.ux, y: c.uy, s: c.s0, T: T, big: big, dur: 1.7 });
      c.at(0.3, function () { c.boom('shout').shake(0.24); });
      c.at(1.0, function () { c.boom('slash').shake(big ? 0.34 : 0.26).stop(0.06).flash(BE.vio, 0.14); T.forEach(function (q) { c.burst(q[0], q[1] - 0.4, [BE.vio, BE.vhi, BE.sh], 3, { spd: 60, up: 20, life: 0.4, size: 2 }); }); if (big) c.sfx('heal'); });
    } });
}
beru('w_beru', false); beru('w_beru_x', true);


var JG = { red: '#e8341a', org: '#ff8a2a', yel: '#ffd24a', core: '#fff6c8', dk: '#5a1008', smoke: '#3a2a2a' };
function flame(g, L, w, ph) { [[JG.dk, 1.2], [JG.red, 1], [JG.org, 0.72], [JG.yel, 0.45], [JG.core, 0.2]].forEach(function (k) { var m = k[1]; g.fillStyle = k[0]; g.beginPath(); g.moveTo(L, 0); g.quadraticCurveTo(L * 0.4, -w * m, -L * 0.3 * m, -w * m * 0.4 + sin(ph) * 2); g.quadraticCurveTo(-L * 0.1, 0, -L * 0.3 * m, w * m * 0.4 + sin(ph + 1) * 2); g.quadraticCurveTo(L * 0.4, w * m, L, 0); g.fill(); }); }
X.kind('jong_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), i, gq = out(u01(f / 0.2)), fl = out(u01((f - 0.2) / 0.14)), fin = u01((f - 0.44) / 0.46), sx = x + p.s * 6, sy = y - 26, A = Math.atan2(t[1] - 10 - sy, t[0] - sx), D = Math.sqrt((t[0] - sx) * (t[0] - sx) + (t[1] - 10 - sy) * (t[1] - 10 - sy)), B = p.big ? 1.2 : 1;
  if (f < 0.24) for (i = 0; i < (p.lean ? 4 : 9); i++) { var an = hs(i, p.sd) * PI * 2 + f * 10, d = (1 - gq) * 36 + 4; g.globalAlpha = a; g.save(); g.translate(sx + cos(an) * d, sy + sin(an) * d * 0.6); g.rotate(an + PI); flame(g, 8, 3, f * 30 + i); g.restore(); }      // 모여드는 불길
  if (fin < 0.3) { var px = sx + (t[0] - sx) * fl, py = sy + (t[1] - 10 - sy) * fl - sin(PI * fl) * 14, glow = u01((f - 0.34) / 0.1);
    if (fl > 0 && fl < 1) { g.globalAlpha = a * 0.7; frame(g, sx, sy, A, function () { g.fillStyle = JG.org; lens(g, 0, D * fl, 4); g.fill(); g.fillStyle = JG.yel; lens(g, D * fl * 0.4, D * fl, 1.6); g.fill(); }); }      // 불꼬리
    g.globalAlpha = a * gq * (1 - fin / 0.3); g.save(); g.translate(px, py); g.rotate(f < 0.2 ? -PI / 2 * (1 - gq) + A * gq : A); flame(g, 26 * B * (1 + glow * 0.3), 5 * B, f * 40); g.restore(); }      // 불로 빚은 긴 창
  if (fin > 0) { var fa = 1 - u01((fin - 0.7) / 0.3), H = 70 * B * out(u01(fin / 0.3));      // 큰 불기둥
    g.globalAlpha = a * fa * 0.4; g.fillStyle = JG.org; blob(g, t[0], t[1] - 10, 30 * B, 18 * B); g.fill();
    for (i = 0; i < (p.lean ? 4 : 9); i++) { var off = (i - 4) * 5 * B, hh = H * (0.6 + 0.4 * hs(i, p.sd)) * (1 - Math.abs(i - 4) * 0.08); g.globalAlpha = a * fa; g.save(); g.translate(t[0] + off, t[1] + 2); g.rotate(-PI / 2 + off * 0.012 + sin(f * 20 + i) * 0.05); flame(g, hh, 6 * B, f * 30 + i); g.restore(); }
    for (i = 0; i < 6; i++) { var e = u01(fin * 1.4 - 0.2), an2 = -PI * (0.1 + 0.8 * hs(i + 9, p.sd)); g.globalAlpha = a * (1 - e); g.fillStyle = JG.smoke; blob(g, t[0] + cos(an2) * e * 40, t[1] - 30 + sin(an2) * e * 30, 6 + e * 6, 5 + e * 5); g.fill(); } }
  g.globalAlpha = 1;
} });
function jongin(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jongin', own: 1,
    cast: function (c) { cast0(c, JG.org, 'rise', 0.3, 3); c.sfx('fire'); var T = tgt(c); c.fx('jong_spear', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      var T = tgt(c);
      c.at(0.3, function () { c.boom('fireRoar').shake(0.2); });
      c.at(0.5, function () { c.boom('boom').sfx('fireRoar').shake(big ? 0.4 : 0.3).stop(0.07).flash(JG.org, 0.18).light(T.x, T.y - 0.5, 48, JG.org, 0.85, 0.4); c.burst(T.x, T.y - 0.4, [JG.yel, JG.org, JG.red], big ? 12 : 9, { spd: 80, up: 60, life: 0.55, grav: 100, size: 3 }); });
    } });
}
jongin('w_jongin', false); jongin('w_jongin_x', true);


var RA = { red: '#c8142a', rdk: '#3a020a', rhi: '#ff6a7a', mist: '#ff2a4a', crack: '#1a0204' };
X.kind('rai_field', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 위에 선다
  var a = X.env(f, 0.04, 0.12), sp = out(u01((f - 0.18) / 0.3)), fin = u01((f - 0.6) / 0.32), R = (p.big ? 66 : 58) * sp, i, k;
  if (R > 2) { g.globalAlpha = a * 0.45; g.fillStyle = RA.rdk; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.46, 0, 0, PI * 2); g.fill(); g.globalAlpha = a * 0.35; g.fillStyle = RA.red; g.beginPath(); g.ellipse(x, y + 4, R * 0.8, R * 0.37, 0, 0, PI * 2); g.fill();
    for (k = 0; k < 3; k++) { var q = (f * 1.6 + k / 3) % 1; g.globalAlpha = a * (1 - q) * 0.8; g.strokeStyle = RA.rhi; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 4, R * q, R * q * 0.46, 0, 0, PI * 2); g.stroke(); }      // 물결치는 핏빛 들판
    g.globalAlpha = a * 0.6; g.strokeStyle = RA.rdk; g.lineWidth = 1.4; for (i = 0; i < 10; i++) { var an = i * PI / 5 + 0.2; g.beginPath(); g.moveTo(x + cos(an) * R * 0.2, y + 4 + sin(an) * R * 0.09); g.quadraticCurveTo(x + cos(an + 0.3) * R * 0.6, y + 4 + sin(an + 0.3) * R * 0.28, x + cos(an) * R * 0.95, y + 4 + sin(an) * R * 0.44); g.stroke(); } }
  if (fin > 0) { var e = out(u01(fin / 0.3)); g.globalAlpha = a * (1 - u01((fin - 0.6) / 0.4)); g.strokeStyle = RA.crack; g.lineWidth = 2.4; for (i = 0; i < 9; i++) { var an2 = i * PI * 2 / 9 + 0.3; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + cos(an2) * R * e * 0.6, y + 4 + sin(an2) * R * e * 0.28 + 2); g.lineTo(x + cos(an2 + 0.15) * R * e, y + 4 + sin(an2 + 0.15) * R * e * 0.46); g.stroke(); } }
  g.globalAlpha = 1;
} });
X.kind('rai_press', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 모이는 붉은 기운과 위에서 내리누르는 붉은 힘
  var a = X.env(f, 0.04, 0.12), i, gq = out(u01(f / 0.2)), fin = u01((f - 0.6) / 0.32), R = p.big ? 66 : 58;
  if (f < 0.3) for (i = 0; i < (p.lean ? 4 : 10); i++) { var an = hs(i, p.sd) * PI * 2 + f * 9, d = (1 - gq) * 40 + 6; g.globalAlpha = a * 0.7; frame(g, x + cos(an) * d, y - 12 + sin(an) * d * 0.6, an + PI / 2, function () { g.fillStyle = RA.mist; lens(g, -6, 6, 1.6); g.fill(); }); }
  if (fin > 0 && fin < 1) for (i = 0; i < (p.lean ? 8 : 22); i++) { var u = (hs(i, p.sd) - 0.5) * 2, q = u01(fin * 2 - hs(i + 4, p.sd) * 0.8), px = x + u * R, py = y + 4 + (hs(i + 7, p.sd) - 0.5) * R * 0.8 * (1 - Math.abs(u)); if (q <= 0 || q >= 1) continue;
    g.globalAlpha = a * (1 - q); g.fillStyle = RA.red; g.save(); g.translate(px, py - 70 * (1 - q)); g.rotate(PI / 2); lens(g, -26, 0, 2); g.fill(); g.fillStyle = RA.rhi; lens(g, -14, 0, 0.8); g.fill(); g.restore(); }
  if (fin > 0.1 && fin < 0.6) { g.globalAlpha = a * (1 - fin / 0.6) * 0.4; g.fillStyle = RA.red; g.fillRect(x - 200, y - 150, 400, 300); }
  g.globalAlpha = 1;
} });
function rai(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rai', own: 1,
    cast: function (c) { cast0(c, RA.red, 'sink', 0.3, 2); c.sfx('dark'); },
    beat: function (c) {
      c.fx('rai_field', { x: c.ux, y: c.uy, big: big, dur: 1.8 }); c.fx('rai_press', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: 1.8 });
      c.boom('dark').shake(0.2); c.hits(function (x, y) { c.burst(x, y - 0.3, [RA.red, RA.rhi], 3, { spd: 40, up: 20, life: 0.4, size: 2 }); }, 8);
      c.at(1.1, function () { c.boom('quakeHit').shake(big ? 0.42 : 0.32).stop(0.08).flash(RA.red, 0.18); });
    } });
}
rai('w_rai', false); rai('w_rai_x', true);


function frank(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frank', own: 1,
    motion: big ? '시계의 빗장을 깨뜨리는 창' : '갈고리를 펴고 떨어지는 창',
    cast: function (c) {
      cast0(c, '#9853ee', 'rise', big ? .5 : .3, 3);
      DS.starSpike.start(c, big);
    },
    beat: function (c) { DS.starSpike.land(c); },
    cancel: function (c) { c.spike.cut = true; DS.ultMotion.cancelPose(c, c.spike); }
  });
}
frank('w_frank', false); frank('w_frank_x', true);
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }

function cv(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }

function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }

function fw(c) { var n = 0, sx = 0, me = c.u && c.u.side; (c.ids || []).forEach(function (id) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (q && (!u || u.side === me) && id !== (c.u && c.u.id)) { sx += q[0] - c.ux; n++; } }); return n && abs(sx) > 0.2 ? (sx < 0 ? 1 : -1) : (c.dx < -0.01 ? -1 : 1); }
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }

function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}

function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}

function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }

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


['w_aura', 'w_aura_x'].forEach(function (sid) {
  U.combo(sid, { beats: [0.6], w: [1], k: 1 });
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function ring(g, x, y, r, r2, w) { g.beginPath(); g.ellipse(x, y, r, r2, 0, 0, 6.2832); g.moveTo(x + r - w, y); g.ellipse(x, y, max(0.1, r - w), max(0.1, r2 - w), 0, 0, -6.2832, true); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function star(g, x, y, r) { at(g, x, y, 0, 1, function () { lens(g, -r, r, r * 0.26); g.fill(); g.rotate(PI / 2); lens(g, -r, r, r * 0.26); g.fill(); }); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function veil(el, dur) { return min(1, el * 8) * (1 - 0.62 * u01((el - 0.8) * 4)) * (1 - u01((el - dur + 0.3) * 3.4)); }      // 회복 그림: 0.8초 뒤에는 비켜난다
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var q = c.tiles && c.tiles[0], x = q ? q[0] - c.ux : 0, y = q ? q[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function on(c, n, s) { return [c.o[0] + cos(c.a0) * n - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * n + cos(c.a0) * (s || 0)]; }      // 앞으로 n칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function gift(c, t0, cols, fn) { c.at(t0, function () { c.who(true, function (x, y, i) { c.at(i * 0.07, function () { c.burst(x, y - 0.3, cols, 5, { spd: 24, up: 36, life: 0.8, grav: -8, size: 2 }).ring(x, y + 0.2, 13, cols[0], { dur: 0.6, rise: 6 }); if (fn) fn(x, y, i); }); }, 6); }); }      // 아군마다 하나씩
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }


function many(c, t0, gap, fn) { var ids = c.ids || []; c.hits(function (x, y, i) { c.at(t0 + i * gap, function () { var q = c.pos(ids[i]) || [x, y]; fn(q, i, ids[i]); }); }, 5); }


var HO = { steel: '#d3dbe8', mid: '#8e9bb3', dark: '#3f4960', ink: '#1b2030', red: '#e03a36', deep: '#8a1c22', yellow: '#ffd03a', blue: '#3f74d0', hot: '#ff8f2e', pale: '#fff6cf' };
function boot(g) {      // 커다란 쇠 발 (발바닥이 원점, 코가 +x)
  [[HO.ink, 1.8], [HO.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-15 - o, -92); g.lineTo(12 + o, -92); g.lineTo(15 + o, -32); g.quadraticCurveTo(38 + o, -28 - o, 43 + o, -8); g.lineTo(43 + o, o); g.lineTo(-21 - o, o); g.lineTo(-20 - o, -30); g.closePath(); g.fill(); }); col(g, HO.steel, [-14, -92, -3, -92, -5, -33, -18, -30]); g.fillStyle = HO.steel; g.beginPath(); g.moveTo(-3, -28); g.quadraticCurveTo(30, -27, 39, -10); g.quadraticCurveTo(20, -19, -3, -19); g.fill(); box(g, HO.ink, -19, -36, 35, 5); box(g, HO.yellow, -18, -35, 33, 3); box(g, HO.red, -20, -7, 63, 7); box(g, HO.deep, -20, -2.4, 63, 2.4); [-10, 6].forEach(function (d) { ball(g, HO.ink, d, -56, 3); ball(g, HO.yellow, d, -56, 2); }); box(g, HO.blue, -13, -76, 25, 7);
}

X.kind('hooni_feet', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 0.25) * 4), i, b = el - p.at[2] + 0.2; if (b < 0) [0, 1].forEach(function (k) { var T = p.at[k], q = u01((el - T + 0.16) / 0.16), up = u01((el - p.at[2] + 0.34) * 7), s = k ? 1 : -1; if (q <= 0) return; at(g, x + s * 40, y + 8 - 130 * (1 - q * q) - 130 * up * up, 0, [s * 0.95, 0.95], function () { g.globalAlpha = a; boot(g); }); }); else { var q2 = X.ease(u01(b / 0.42)), z = p.s > 0 ? -2.7 + 4.9 * q2 : PI + 2.7 - 4.9 * q2, R = 57; g.save(); g.translate(x, y - 4); g.scale(1, 0.62); for (i = 0; i < 3; i++) { g.globalAlpha = a * [0.2, 0.35, 0.7][i] * (1 - u01((b - 0.4) * 4)); g.fillStyle = [HO.hot, HO.yellow, HO.pale][i]; g.beginPath(); var w = 2.6 - i * 0.6, z1 = z - p.s * w * min(1, q2 * 2); g.arc(0, 0, R + 16 - i * 4, z1, z, p.s < 0); g.arc(0, 0, R - 14 + i * 7, z, z1, p.s > 0); g.closePath(); g.fill(); } g.restore(); at(g, x + cos(z) * 14, y - 8 + sin(z) * 9, Math.atan2(sin(z) * 0.62, cos(z)), 1, function () { g.globalAlpha = a; g.translate(R - 12, 0); g.rotate(PI / 2); g.scale(0.72 * p.s, 0.72); g.rotate(PI); boot(g); }); } g.globalAlpha = 1; } });
function rfist(g, k) { [[HO.red, 1], [HO.hot, 0.72], [HO.pale, 0.4]].forEach(function (C) { g.fillStyle = C[0]; poly(g, [-36, -9 * C[1], -36 - 34 * C[1] * (0.7 + 0.5 * k), 0, -36, 9 * C[1]]); }); [[HO.ink, 1.6], [HO.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; poly(g, [-37 - o, -10 - o, -6, -13 - o, -6, 13 + o, -37 - o, 10 + o]); g.beginPath(); g.moveTo(-7 - o, -14 - o); g.lineTo(9, -15 - o); g.quadraticCurveTo(18 + o, -14, 18 + o, -5); g.lineTo(18 + o, 6); g.quadraticCurveTo(18 + o, 15, 9, 15 + o); g.lineTo(-7 - o, 14 + o); g.closePath(); g.fill(); }); box(g, HO.blue, -34, -8, 9, 16); box(g, HO.yellow, -12, -13, 4, 26); box(g, HO.steel, -5, -13, 15, 5); for (var i = 0; i < 4; i++) { box(g, HO.ink, 7, -14 + i * 7.2, 11, 6.8); box(g, HO.steel, 8, -13.2 + i * 7.2, 9, 5); } }

X.kind('hooni_rocket', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.hit - 0.28) * 4)), i, j, k = V.calmN ? 0.5 : hs(Math.floor(el * 18), 3); [0, 1].forEach(function (n) { var P = [], m = 15; function pt(t) { var z = n * PI + 0.3 + t * 7.4 * p.s, R = 20 + 40 * X.ease(u01(t * 3)); if (t < p.hit - 0.42) return [x + cos(z) * R, y - 4 + sin(z) * R * 0.62]; var z1 = n * PI + 0.3 + (p.hit - 0.42) * 7.4 * p.s, q = u01((t - p.hit + 0.42) / 0.42), sx = x + cos(z1) * 60, sy = y - 4 + sin(z1) * 37, sd = n ? 1 : -1, tx = x + sd * 17, ty = y - 24; return [sx + (tx - sx) * q * q + sd * 60 * sin(PI * q) * (1 - q * 0.4), sy + (ty - sy) * q * q - 74 * sin(PI * q)]; } var now = min(el, p.hit); for (i = 0; i <= m; i++) P.push(pt(max(0, now - 0.34 + 0.34 * i / m))); [[HO.mid, 8, 0.4], [HO.pale, 4, 0.7]].forEach(function (C) { g.globalAlpha = a * C[2] * (1 - u01((el - p.hit) * 5)); g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * (0.3 + 0.7 * v); }); }); var A = P[m], B = P[m - 2], r = el >= p.hit ? (n ? PI : 0) : Math.atan2(A[1] - B[1], A[0] - B[0]); at(g, A[0], A[1], r, [1.12, 1.12 * (cos(r) < 0 ? -1 : 1)], function () { g.globalAlpha = a; rfist(g, k); }); }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 1.42] : [0.4, 0.66, 1.12], l0 = B.length - 1;
  if (!U.combo('w_hooni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.17, desc: '로켓 주먹 둘이 둘레를 돌며 2칸 적을 세 번 치고, 한가운데에서 맞부딪쳐 터진다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.14, desc: '큰 쇠 사람의 발이 두 번 구르고 크게 돌려 찬다. 둘레 2칸 적에게 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.' })) return;
  reg('hooni', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(HO.yellow).sfx('ready').light(c.ux, c.uy, 36, HO.yellow, 0.45, 0.5); if (big) { c.pose('rise', 0.4, 4).sfx('fire'); c.fx('hooni_rocket', { x: c.ux, y: c.uy, s: c.s, hit: B[3], dur: B[3] + 0.55 }); } else c.fx('hooni_feet', { x: c.ux, y: c.uy, s: c.s, at: B, dur: B[2] + 0.55 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [HO.yellow, HO.steel, HO.red]; chips(c, cols, 4); if (!last) { c.boom(big ? 'punch' : 'slam').shake(big ? 0.18 : 0.28); if (!big) { var s = (i ? 1 : -1) * 2.8; c.fx('crack', { x: x + s, y: y + 0.5, r: 20, n: 7, c: HO.yellow, dur: 1.6 }); c.ring(x + s, y + 0.4, 34, HO.pale, { dur: 0.35, w: 2 }); } return; } bang(c, big, big ? 'boom' : 'slam', x, y - (big ? 1 : 0), HO.pale, cols, -PI / 2, 3); if (big) c.wash(HO.red, 0.08, 0.7); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 62 : 50, w: 5, c: HO.yellow, dust: HO.steel, dur: 0.5 }); c.at(0.28, function () { c.ring(x, y, 24, HO.blue, { dur: 0.5, rise: 8 }).sfx('shield'); }); }
  });
});


var DN = { wood: '#c8692c', dark: '#5e2a14', light: '#f0a050', gold: '#ffd850', pale: '#fff8d8', violet: '#8c5cf0', blue: '#4fb0ff', pink: '#ff86c0', night: '#231a4a' };
function violin(g) { [[DN.dark, 1.5], [DN.wood, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-26 - o, 0); g.bezierCurveTo(-26 - o, -15 - o, -9, -14 - o, -6, -7 - o); g.quadraticCurveTo(0, -5 - o, 4, -7 - o); g.bezierCurveTo(9, -12 - o, 21 + o, -9 - o, 21 + o, 0); g.bezierCurveTo(21 + o, 9 + o, 9, 12 + o, 4, 7 + o); g.quadraticCurveTo(0, 5 + o, -6, 7 + o); g.bezierCurveTo(-9, 14 + o, -26 - o, 15 + o, -26 - o, 0); g.fill(); }); g.fillStyle = DN.light; g.beginPath(); g.ellipse(-15, -5, 7, 3, -0.2, 0, 7); g.fill(); box(g, DN.dark, 8, -2.4, 34, 4.8); ball(g, DN.dark, 44, 0, 4.4); [32, 38].forEach(function (d) { box(g, DN.gold, d, -6, 2, 12); }); box(g, DN.dark, -9, -5.6, 2, 11.2); [-1.5, 0, 1.5].forEach(function (d) { box(g, DN.pale, -20, d - 0.3, 56, 0.6); }); [-1, 1].forEach(function (s) { box(g, DN.dark, -6, s * 4.6 - 0.6, 6, 1.2); }); }

X.kind('doun_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.25) * 4)), n = p.pts.length, i, P = [], tm = V.calmN ? 0.4 : el; if (p.big) { var o = out(el * 3); for (i = 0; i < 6; i++) { var u = ((i + tm * 2.2) % 6) / 6, R = 10 + 66 * u; at(g, x, y - 26, (i % 2 ? 1 : -1) * tm * 1.6 + i, [o, o * 0.82], function () { g.globalAlpha = a * (0.25 + 0.6 * u) * (1 - u01((u - 0.8) * 5)); g.fillStyle = [DN.violet, DN.blue, DN.pink][i % 3]; ring(g, 0, 0, R, R, 3 + 5 * u); g.fillStyle = DN.pale; for (var j = 0; j < 12; j++) at(g, 0, 0, j * PI / 6, 1, function () { g.fillRect(R - 9 * u - 5, -0.7, 5 * u + 2, 1.4); }); }); } g.globalAlpha = a * 0.7; ball(g, DN.night, x, y - 26, 11 * o, 9 * o); }
  function pt(t) { var s = max(0, min(n - 1, t / p.gap)), k = min(n - 2, Math.floor(s)), u = X.ease(s - k); if (n < 2) return [p.pts[0][0] * 16 + 8, p.pts[0][1] * 16 - 4]; var A = p.pts[k], B = p.pts[k + 1]; return [(A[0] + (B[0] - A[0]) * u) * 16 + 8, (A[1] + (B[1] - A[1]) * u) * 16 - 6 - 24 * sin(PI * u)]; } var T = max(0, el - p.t0); for (i = 0; i <= 18; i++) P.push(pt(max(0, T - 0.42 + 0.42 * i / 18))); [[DN.violet, 6.5, 0.35], [DN.pink, 3.8, 0.7], [DN.pale, 1.3, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * v; }); }); for (i = 2; i < 17; i += 3) { g.globalAlpha = a * i / 18; g.fillStyle = i % 2 ? DN.gold : DN.blue; at(g, P[i][0], P[i][1] + 7 * sin(i * 2 + tm * 9), i + tm * 5, 1, function () { star(g, 0, 0, 7); }); } var H = P[18], K = P[16], r = Math.atan2(H[1] - K[1], H[0] - K[0] || 0.01); at(g, H[0], H[1], V.calmN ? 0 : r * 0.6 + 0.3 * sin(tm * 14), [cos(r) < 0 ? -0.95 : 0.95, 0.95], function () { g.globalAlpha = a; violin(g); }); g.globalAlpha = 1;
} });
X.kind('doun_dizzy', { L: 1, draw: function (g, p, f, time, V, x, y) { var F = U.follow(V, p), a = X.env(f, 0.1, 0.3), i; g.globalAlpha = a; for (i = 0; i < 4; i++) { var z = f * 11 + i * PI / 2; g.fillStyle = [DN.gold, DN.pink, DN.blue, DN.violet][i]; star(g, F[0] + cos(z) * 12, F[1] - 14 + sin(z) * 4, 6); } g.globalAlpha = 1; } });
both(function (big) {
  reg('douner', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.3).castPose(DN.pink).sfx('blink').light(c.ux, c.uy, 38, DN.violet, 0.5, 0.4); },
    beat: function (c) { var T = [[c.o[0], c.o[1]]], gap = big ? 0.17 : 0.15, t0 = big ? 0.26 : 0.06, cols = [DN.gold, DN.pink, DN.blue]; c.hits(function (x, y) { T.push([x, y]); }, 5); if (big) { T.push([c.o[0], c.o[1] - 3]); c.wash(DN.night, 0.1, 1.2); } c.fx('doun_fly', { x: c.o[0], y: c.o[1], big: big, pts: T, gap: gap, t0: t0, dur: t0 + gap * (T.length - 1) + 0.5 }); c.sfx('leap').shake(0.12); chips(c, cols, 3); many(c, t0 + gap, gap, function (q, i, id) { c.boom(i % 2 ? 'starFall' : 'punch').shake(0.17).light(q[0], q[1], 32, DN.gold, 0.55, 0.2).burst(q[0], q[1] - 0.4, cols, big ? 7 : 6, { spd: 70, up: 44, life: 0.6, size: 2 }); if (!i) c.stop(0.05); c.fx('doun_dizzy', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1 }); }); if (big) c.at(t0 + gap * (T.length - 1), function () { c.boom('blink').shake(0.3).flash(DN.pale, 0.08).ring(c.o[0], c.o[1] - 1.4, 60, DN.violet, { dur: 0.5, w: 3 }).spray(c.o[0], c.o[1] - 1.6, cols, 14, -PI / 2, 3, { spd: 95, up: 10, life: 0.7, size: 2 }); }); }
  });
});


var CR = { green: '#58c24a', dark: '#1f6a34', light: '#a6ea6a', belly: '#f2f0b0', spike: '#ffb02e', spike2: '#c86a14', pale: '#fbffe0', red: '#ff5a4a', blue: '#49a4ff', yellow: '#ffd63a' };

X.kind('crong_tail', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.22) * 4.5)), z = 2.2 * p.s, i, P = [], n = 22, L = p.len, sw = 0; p.at.forEach(function (T, k) { var q = X.ease(u01((el - T + 0.2) / 0.36)); z += p.s * q * (k === p.at.length - 1 ? 6.5 : 3.6) * (V.calmN ? 0.6 : 1); if (q > 0 && q < 1) sw = 1 - Math.abs(q - 0.5) * 2; }); for (i = 0; i <= n; i++) { var t = i / n, w = z - p.s * (0.35 + 1.5 * sw) * t * t; P.push([x + cos(w) * L * t, y - 3 + sin(w) * L * 0.64 * t]); } g.globalAlpha = a * 0.34 * sw; g.fillStyle = CR.light; g.save(); g.translate(x, y - 3); g.scale(1, 0.64); g.beginPath(); g.arc(0, 0, L, z - p.s * 0.4, z - p.s * 2.6, p.s > 0); g.arc(0, 0, L * 0.5, z - p.s * 2.4, z - p.s * 0.5, p.s < 0); g.closePath(); g.fill(); g.restore(); function wd(m, o) { return function (v) { return (p.w * (1 - 0.84 * v) + 1.4) * m + (o || 0); }; } g.globalAlpha = a; for (i = 2; i < n - 1; i += 3) { var A = P[i], B = P[i - 1], r = Math.atan2(A[1] - B[1], A[0] - B[0]), h = p.w * (1 - 0.8 * i / n) + 6; [[CR.spike2, 1.25], [CR.spike, 1]].forEach(function (C) { at(g, A[0], A[1], r, [1, cos(r) < 0 ? 1 : -1], function () { g.fillStyle = C[0]; poly(g, [-5 * C[1], h * 0.5, -2, h * (0.9 + 0.6 * C[1]), 6 * C[1], h * 0.5]); }); }); } g.fillStyle = CR.dark; band(g, P, wd(1, 1.6)); g.fillStyle = CR.green; band(g, P, wd(1)); g.fillStyle = CR.light; band(g, P.map(function (Q) { return [Q[0], Q[1] - p.w * 0.2]; }), wd(0.32)); g.globalAlpha = 1; } });

X.kind('crong_foot', { L: 0, draw: function (g, p, f, time, V, x, y) { var u = out(f * 9), a = 1 - u01((f - 0.65) * 2.8); at(g, x, y + 5, p.r, [u * p.sz, u * p.sz * 0.75], function () { [['#2a2016', 1.12, 0.8], ['#c9a86a', 0.84, 0.75]].forEach(function (C) { g.globalAlpha = a * C[2]; ball(g, C[0], 0, 3, 13 * C[1], 11 * C[1]); [-0.6, 0, 0.6].forEach(function (r) { at(g, 0, 0, r, 1, function () { ball(g, C[0], 0, -14, 5.4 * C[1], 9 * C[1]); poly(g, [-3 * C[1], -21, 0, -29 * C[1], 3 * C[1], -21]); }); }); }); }); g.globalAlpha = 1; } });
X.kind('crong_blocks', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, n = p.lean ? 8 : 15, i; for (i = 0; i < n; i++) { var z = i * 2.4, v = 60 + 70 * hs(i, 3), c = [CR.red, CR.blue, CR.yellow][i % 3], s = 5 + 3.4 * hs(i, 5); at(g, x + cos(z) * v * el * 0.95, y - 6 + sin(z) * v * el * 0.5 - (90 + 60 * hs(i, 7)) * el + 210 * el * el, V.calmN ? i : el * 9 * (hs(i, 9) - 0.5), 1, function () { g.globalAlpha = 1 - u01((el - 0.6) * 4); box(g, CR.dark, -s - 1, -s - 1, s * 2 + 2, s * 2 + 2); box(g, c, -s, -s, s * 2, s * 2); g.globalAlpha *= 0.45; box(g, W, -s, -s, s * 2, s * 0.6); g.globalAlpha /= 0.45; [-0.5, 0.5].forEach(function (d) { box(g, c, d * s - 2, -s - 2.6, 4, 3); }); }); } g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.36, 0.56, 0.76, 1.34] : [0.36, 0.82], l0 = B.length - 1;
  if (!U.combo('w_crong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.2], k: 1.18, desc: '쿵, 쿵, 쿵 발을 구르고 꼬리를 한 바퀴 크게 휘두른다. 둘레 2칸 적에게 모두 더해 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } : { beats: B, w: [1, 1.5], k: 1.08, desc: '꼬리를 두 번 휘둘러 둘레 2칸 적에게 모두 더해 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.' })) return;
  reg('crong', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.45).castPose(CR.light).pose('hop', B[0], big ? 10 : 6).sfx('ready').light(c.ux, c.uy, 34, CR.light, 0.45, 0.4); c.at(big ? B[2] + 0.12 : 0.04, function () { c.sfx('whirl'); c.fx('crong_tail', { x: c.o[0], y: c.o[1], s: c.s, len: big ? 72 : 58, w: big ? 13 : 10, at: big ? [B[3] - B[2] - 0.12] : [B[0] - 0.04, B[1] - 0.04], dur: big ? 1 : B[1] + 0.4 }); }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [CR.light, CR.yellow, CR.green]; chips(c, cols, 4); if (big && !last) { var s = i % 2 ? 1 : -1; c.boom('slam').shake(0.24); c.pose('hop', 0.18, 7); c.fx('crong_foot', { x: x + (i === 2 ? 0 : s * 2.2), y: y + (i === 2 ? 1.6 : 0.2), r: s * 0.3 * (i === 2 ? 0 : 1), sz: 1.5, dur: 1.5 }); c.ring(x, y + 0.2, 42, CR.pale, { dur: 0.35, w: 2 }); return; } if (!c.calm) c.pose('spin', 0.26, 3); if (!last) { c.boom('whirl').shake(0.2).stop(0.04); return; } bang(c, big, big ? 'slam' : 'punch', x, y, CR.pale, cols, -PI / 2, 3); c.sfx('whirl'); c.fx('shock', { x: x, y: y + 0.2, r0: 14, r: big ? 62 : 46, w: 5, c: CR.light, dust: CR.yellow, dur: 0.5 }); if (big) c.fx('crong_blocks', { x: x, y: y, lean: c.lite, dur: 0.95 }); c.at(0.25, function () { c.ring(c.ux, c.uy, 22, CR.red, { dur: 0.5, rise: 8 }).sfx('buff'); }); }
  });
});


var HD = { milk: '#fffaf0', glass: '#dff2ff', blue: '#5cb0ff', deep: '#2a4f8c', skin: '#ffc48c', pink: '#ff86a8', red: '#ff4a4a', yellow: '#ffd640', orange: '#ff9a34', green: '#5ccf80', ink: '#2c2a40', pale: '#fff4c8' };
function toy(g, k) {      // 0 젖병 1 오리 2 딸랑이 3 블록 4 줄무늬 공
  if (!k) { [[HD.ink, 1.4], [HD.glass, 0]].forEach(function (C) { var o = C[1]; box(g, C[0], -7.4 - o, -8 - o, 14.8 + o * 2, 25 + o * 2); }); box(g, HD.milk, -6.4, -1, 12.8, 17); for (var i = 0; i < 3; i++) box(g, HD.blue, 1, 1 + i * 5, 5, 1.2); box(g, HD.ink, -9, -13, 18, 6.4); box(g, HD.blue, -8, -12, 16, 4.4); g.fillStyle = HD.ink; g.beginPath(); g.moveTo(-6, -12); g.quadraticCurveTo(-5, -18, -3.4, -19); g.quadraticCurveTo(-3.6, -26, 0, -26); g.quadraticCurveTo(3.6, -26, 3.4, -19); g.quadraticCurveTo(5, -18, 6, -12); g.fill(); g.fillStyle = HD.skin; g.beginPath(); g.moveTo(-4.8, -12.6); g.quadraticCurveTo(-4, -17, -2.2, -18.4); g.quadraticCurveTo(-2.6, -24.8, 0, -24.8); g.quadraticCurveTo(2.6, -24.8, 2.2, -18.4); g.quadraticCurveTo(4, -17, 4.8, -12.6); g.fill(); return; }
  if (k === 1) { ball(g, HD.ink, 0, 4, 14.4, 10.4); ball(g, HD.ink, 7, -7, 8.8); ball(g, HD.yellow, 0, 4, 13, 9); ball(g, HD.yellow, 7, -7, 7.4); col(g, HD.orange, [13, -9, 21, -6, 13, -3]); ball(g, HD.ink, 9, -9, 1.3); ball(g, HD.orange, -3, 3, 6, 3.6); return; }
  if (k === 2) { box(g, HD.ink, -2.4, 0, 4.8, 20); box(g, HD.pink, -1.4, 0, 2.8, 19); ball(g, HD.ink, 0, -6, 11.4); ball(g, HD.pink, 0, -6, 10); box(g, W, -10, -8, 20, 3.6); ball(g, HD.ink, 0, 21, 4); ball(g, HD.yellow, 0, 21, 2.8); return; }
  if (k === 3) { box(g, HD.ink, -11, -11, 22, 22); box(g, HD.green, -9.6, -9.6, 19.2, 19.2); box(g, HD.pale, -6.4, -6.4, 12.8, 12.8); g.fillStyle = HD.red; star(g, 0, 0, 8); return; }
  ball(g, HD.ink, 0, 0, 12.4); ball(g, W, 0, 0, 11); g.fillStyle = HD.red; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 11, i * PI * 2 / 3, i * PI * 2 / 3 + PI / 3); g.fill(); } ball(g, HD.blue, 0, 0, 3);
}
X.kind('hui_toss', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.go), F = U.follow(V, p), b = max(0, el - p.go), a = 1 - u01((el - p.dur + 0.18) * 5.5), X1, Y1, i; if (q < 1) { X1 = x + (F[0] - x) * q; Y1 = y - 8 + (F[1] - 8 - y + 8) * q - 58 * sin(PI * q); } else { X1 = F[0] + p.bn * 30 * b; Y1 = F[1] - 8 - 62 * b + 190 * b * b; } for (i = 1; i < 4 && q < 1; i++) { var v = max(0, q - i * 0.07); g.globalAlpha = 0.5 - i * 0.12; ball(g, HD.milk, x + (F[0] - x) * v, y - 8 + (F[1] - y) * v - 58 * sin(PI * v), 6 - i); } at(g, X1, Y1, V.calmN ? 0.4 : p.bn * el * 13, p.sz, function () { g.globalAlpha = a; toy(g, p.toy); }); if (b > 0 && b < 0.5) { at(g, F[0], F[1] - 4, 0, 0.7 + 0.3 * out(b * 6), function () { g.globalAlpha = 1 - b * 2; [-1, 1].forEach(function (s) { for (i = 0; i < 6; i++) { var z = s * PI / 2 + (i - 2.5) * 0.36; at(g, cos(z) * 13, sin(z) * 11, z, 1, function () { box(g, HD.red, -3, -2.6, 6, 5.2); box(g, W, -2, -1.7, 4, 3.4); }); } }); }); } g.globalAlpha = 1; } });

X.kind('hui_cry', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.6)), i, j, b = el - 0.3, tm = V.calmN ? 0.3 : el, q = u01(b / 0.5); if (b > 0) { for (i = 0; i < 5; i++) { var u = (b * 1.5 - i * 0.2); if (u <= 0 || u >= 1) continue; var R = 14 + 80 * u; g.globalAlpha = a * (1 - u) * 0.9; g.fillStyle = [HD.red, HD.orange, HD.yellow][i % 3]; g.beginPath(); for (j = 0; j <= 48; j++) { var z = j / 48 * PI * 2, r = R + (j % 2 ? 3 : -2) * (1 + u); g.lineTo(x + cos(z) * r, y - 6 + sin(z) * r * 0.66); } for (j = 48; j >= 0; j--) { z = j / 48 * PI * 2; r = R - 7 * (1 - u * 0.5) + (j % 2 ? 3 : -2) * (1 + u); g.lineTo(x + cos(z) * r, y - 6 + sin(z) * r * 0.66); } g.fill(); } [-1, 1].forEach(function (s) { var P = [], m = out(b * 3); for (i = 0; i <= 14; i++) { var t = i / 14 * m; P.push([x + s * (6 + 52 * t), y - 14 - 62 * sin(PI * t * 0.92) + 10 * t]); } [[HD.deep, 7.4], [HD.blue, 5.8], [HD.glass, 2.2]].forEach(function (C) { g.globalAlpha = a * 0.92; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * (0.35 + 0.65 * v) * (0.86 + 0.14 * sin(v * 20 - tm * 26)); }); }); }); } var o = b < 0 ? 1 + 0.14 * sin(el * 40) : 1; at(g, x + p.s * 50 * q, y - 14 - (b > 0 ? 96 * sin(PI * 0.62 * q) : 0), V.calmN ? 0 : p.s * 7 * q, 1.35 * o, function () { g.globalAlpha = a * (1 - u01((b - 0.5) * 3)); g.fillStyle = HD.ink; ring(g, 0, -14, 9.6, 9.6, 5); g.fillStyle = HD.yellow; ring(g, 0, -14, 8.6, 8.6, 3); ball(g, HD.ink, 0, 0, 17.4, 9.4); ball(g, HD.blue, 0, 0, 16, 8); ball(g, HD.glass, -5, -2.6, 6, 2.2); ball(g, HD.ink, 0, 11, 7, 8.4); ball(g, HD.skin, 0, 11, 5.8, 7.2); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('huidong', big, {
    cast: function (c) { open(c).dim(big ? 1.7 : 1.2).castPose(HD.pink).sfx('ready').light(c.ux, c.uy, 34, HD.pale, 0.45, 0.4); },
    beat: function (c) { var ids = c.ids || [], cols = big ? [HD.orange, HD.yellow, HD.blue] : [HD.milk, HD.pink, HD.yellow], t0 = big ? 0.42 : 0.04; chips(c, cols, 3); c.sfx('swoosh').shake(0.12); c.pose('shake', big ? 0.9 : 0.2, 2); if (big) { c.fx('hui_cry', { x: c.o[0], y: c.o[1], s: c.s, dur: 1.55 }); c.at(0.3, function () { c.boom('shout').shake(0.42).stop(0.07).flash(HD.pale, 0.08).light(c.o[0], c.o[1], 44, HD.orange, 0.7, 0.6); c.wash(HD.red, 0.08, 0.9); }); [0.55, 0.8, 1.05].forEach(function (t) { c.at(t, function () { c.boom('shout').shake(0.2); }); }); } c.hits(function (x, y, i) { c.at(t0 + i * 0.1, function () { c.sfx('swoosh'); var q = c.pos(ids[i]) || [x, y]; c.fx('hui_toss', { x: c.o[0], y: c.o[1], tid: ids[i], lx: q[0], ly: q[1], toy: i % 5, bn: i % 2 ? 1 : -1, sz: big ? 1 : 1.05, go: 0.3, dur: 0.85 }); }); }, 5); many(c, t0 + 0.3, 0.1, function (q, i) { c.boom(i % 2 ? 'hit' : 'punch').shake(0.16).burst(q[0], q[1] - 0.3, cols, 6, { spd: 60, up: 40, life: 0.5, grav: 90, size: 2 }); if (!i && !big) c.stop(0.05); }); }
  });
});


var TT = { skin: '#f0a878', dark: '#6a2c22', feather: '#f4f0f8', shade: '#b9a8d0', plum: '#4a3266', red: '#e2343e', white: '#fff8ea', gold: '#ffcf3c', gold2: '#c8841c', blue: '#4a8cf0', pale: '#fff6d0', pink: '#ff9ab8' };
function leg(g, L, bend) {      // 타조 다리: 허벅지 깃, 긴 정강이, 두 발가락 (뿌리가 원점, 발이 +x)
  var kx = L * 0.46, ky = -bend * 16; g.lineCap = 'round'; g.lineJoin = 'round'; [[TT.dark, 8.6], [TT.skin, 5.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(0, 0); g.lineTo(kx, ky); g.lineTo(L, 0); g.stroke(); g.lineWidth = C[1] * 0.9; g.beginPath(); g.moveTo(L, 0); g.lineTo(L + 13, -7); g.moveTo(L, 0); g.lineTo(L + 14, 5); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; ball(g, TT.dark, kx, ky, 6); ball(g, TT.skin, kx, ky, 4.4); for (var i = 0; i < 5; i++) at(g, 4 + i * 3, ky * (i / 14), -0.9 + i * 0.4, 1, function () { ball(g, TT.plum, 4, 0, 13, 6.4); ball(g, i % 2 ? TT.shade : TT.feather, 4, -0.6, 11.6, 5); });
}

X.kind('tto_kick', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.28) * 3.8)), i, tm = V.calmN ? 0.4 : el, n = p.at.length; if (p.big) { var up = out(el * 4), Y = y - 15; at(g, x, Y, 0, [1, up], function () { g.globalAlpha = a * 0.94; for (i = 0; i < 9; i++) { g.fillStyle = i % 2 ? TT.white : TT.red; var u0 = i / 9 * 2 - 1, u1 = (i + 1) / 9 * 2 - 1; poly(g, [u0 * 16, -70, u1 * 16, -70, u1 * 66, -30, u0 * 66, -30]); poly(g, [u0 * 58, -30, u1 * 58, -30, u1 * 60, 2, u0 * 60, 2]); g.beginPath(); g.arc((u0 + u1) * 33, -30, 7.6, 0, PI); g.fill(); } col(g, TT.plum, [-13, 2, -8, -26, 8, -26, 13, 2]); g.fillStyle = TT.red; poly(g, [-17, -69, 0, -84, 17, -69]); box(g, TT.dark, -0.8, -97, 1.6, 15); col(g, TT.gold, [0.8, -97, 15, -92, 0.8, -87]); }); [-1, 1].forEach(function (s) { var w = s * 26 * sin(tm * 3); g.globalAlpha = a * 0.24; col(g, TT.pale, [x + s * 74, Y - 88, x + s * 80, Y - 85, x + w + 34, y + 20, x + w - 34, y + 20]); }); } p.at.forEach(function (T, k) { var L = k === n - 1, b = el - T, pre = u01((b + 0.18) / 0.18); if (pre <= 0 || b > (L ? 0.36 : 0.16)) return; var ex = b < 0 ? pre * pre : 1, z = L ? (p.s > 0 ? -0.12 : PI + 0.12) : [p.s > 0 ? PI + 0.25 : -0.25, p.s > 0 ? -0.5 : PI + 0.5, PI / 2 + 0.3 * p.s][k % 3], len = (L ? 62 : 48) * (0.35 + 0.65 * ex); at(g, x, y - 9, z, [1, cos(z) < 0 ? -1 : 1], function () { g.globalAlpha = a * (1 - u01((b - (L ? 0.22 : 0.06)) * 9)); leg(g, len, 1 - ex); if (b >= 0) { g.fillStyle = TT.pale; for (i = -2; i <= 2; i++) at(g, len + 10, 0, i * 0.5, 1, function () { lens(g, 7, 17 + (L ? 95 : 70) * b, L ? 3.4 : 2.4); g.fill(); }); } }); }); for (i = 0; i < (p.lean ? 6 : 13); i++) { var v = (tm * 0.75 + hs(i, 3)) % 1, z2 = i * 2.4 + v * 2; at(g, x + cos(z2) * (12 + 52 * v), y - 8 + sin(z2) * (8 + 30 * v) - 14 * v, v * 7 + i, 1, function () { g.globalAlpha = a * sin(PI * v); g.fillStyle = TT.plum; lens(g, -8, 8, 3.6); g.fill(); g.fillStyle = i % 3 ? TT.feather : TT.pink; lens(g, -7, 7, 2.6); g.fill(); }); } g.globalAlpha = 1; } });
X.kind('tto_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 3), a = 1 - u01((f - 0.45) * 1.9), i; at(g, x, y - 8, 0.5 * (1 - u), u * p.sz, function () { [[TT.gold2, 1.1], [TT.gold, 1], [TT.pale, 0.55]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 10; i++) { var z = -PI / 2 + i * PI / 5, R = 40 * C[1] * (i % 2 ? 0.48 : 1); g.lineTo(cos(z) * R, sin(z) * R); } g.fill(); }); }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 1.36] : [0.36, 0.56, 0.96], l0 = B.length - 1;
  if (!U.combo('w_ttochi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.2], k: 1.12, desc: '천막에 불이 켜지면 긴 다리로 둘레 2칸 적을 세 번 차고, 큰 별이 뜨게 한 번 더 찬다. 모두 더해 기공 260%, 두 칸 밀어내고 6초 동안 느리게 한다. 둘레 3칸 아군은 게이지 +35.' } : { beats: B, w: [1, 1, 1.8], k: 1.1, desc: '긴 다리로 세 번 걷어차 둘레 2칸 적에게 모두 더해 기공 200%, 한 칸 밀어낸다. 잘난 척에 힘이 나서 둘레 2칸 아군은 게이지 +25.' })) return;
  reg('ttochi', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(TT.gold).sfx('ready').light(c.ux, c.uy, 36, TT.gold, 0.45, 0.5); c.fx('tto_kick', { x: c.ux, y: c.uy, s: c.s, big: big, at: B, lean: c.lite, dur: B[l0] + 0.6 }); if (big) c.sfx('coinLand'); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [TT.feather, TT.gold, TT.pink]; chips(c, cols, 4); if (!last) { c.boom('kick').shake(0.18).stop(0.03); return; } bang(c, big, 'kick', x, y, TT.pale, cols, -PI / 2, 3); if (big) { c.sfx('win'); c.fx('tto_star', { x: x + c.s * 3, y: y - 0.6, sz: 1, dur: 0.85 }); c.wash(TT.plum, 0.09, 0.8); } c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 44, w: 4, c: TT.gold, dust: TT.feather, dur: 0.5 }); c.at(0.25, function () { c.ring(x, y, big ? 52 : 36, TT.gold, { dur: 0.55, rise: 6 }).sfx('buff'); }); }
  });
});


var HY = { ink: '#120f18', dark: '#2c2734', bone: '#d8cdb8', edge: '#f4efe2', red: '#c2203a', deep: '#5a0c1e', warm: '#ffce7a', pale: '#fff4dc', gray: '#6c6474' };

function blade(g, L, o, a) { var i, n = 9, P = []; for (i = 0; i <= 12; i++) { var t = i / 12; P.push([L * t * (0.55 + 0.45 * o), -26 * sin(PI * t * 0.85) * (1.2 - 0.6 * o)]); } for (i = n; i >= 0; i--) { var t = (i + 1) / (n + 1), A = P[Math.round(t * 12)], h = (26 + 34 * sin(PI * (0.18 + 0.72 * t))) * (0.35 + 0.65 * o), r = PI / 2 - (1 - t) * 0.75 * o - 0.12; at(g, A[0], A[1], r, 1, function () { [[HY.red, 1.18, 0.55], [HY.ink, 1, 1], [HY.bone, 0.62, 1], [HY.edge, 0.22, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; var w = 6.6 * C[1]; g.beginPath(); g.moveTo(-3, -w); g.quadraticCurveTo(h * 0.55, -w * 1.1, h * (0.94 + 0.06 * C[1]), 0); g.quadraticCurveTo(h * 0.5, w * 0.35, -3, w * 0.7); g.closePath(); g.fill(); }); }); } g.globalAlpha = a; g.fillStyle = HY.ink; band(g, P, function (v) { return 7.4 - 5 * v; }); g.fillStyle = HY.dark; band(g, P, function (v) { return 5.6 - 4 * v; }); g.fillStyle = HY.red; band(g, P, function (v) { return 1.4 * (1 - v); }); }
X.kind('hyun_wing', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.25) * 4)), z = -2.3, o = 0.25, sw = 0, k; p.at.forEach(function (T, i) { var q = X.ease(u01((el - T + 0.18) / 0.32)); z += q * (i === p.at.length - 1 ? 5.4 : i % 2 ? -2.6 : 2.6); if (q > 0) o = 1; if (q > 0 && q < 1) sw = (i % 2 && i < p.at.length - 1 ? -1 : 1) * (1 - Math.abs(q * 2 - 1)); }); o = max(o, 0.25 + 0.4 * out(el * 3)); g.save(); g.translate(x, y - 7); g.scale(p.s, 0.72); if (sw) { g.globalAlpha = a * 0.4 * Math.abs(sw); g.fillStyle = HY.red; g.beginPath(); g.arc(0, 0, 74, z, z - 1.9 * sw, sw > 0); g.arc(0, 0, 30, z - 1.7 * sw, z, sw < 0); g.closePath(); g.fill(); } g.rotate(z); g.scale(1, sw < 0 ? -1 : 1); blade(g, 66, o, a); g.restore(); g.globalAlpha = 1; } });

X.kind('hyun_shell', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 7) * (1 - u01((el - p.dur + 0.28) * 3.8)), i, b = el - p.hit, q = X.ease(u01(el / 0.3)), pul = 0; p.at.forEach(function (T) { var d = el - T; if (d > -0.08 && d < 0.2) pul = max(pul, 1 - Math.abs(d) * 5); }); var o = b < 0 ? 0 : out(b * 5), fd = 1 - 0.8 * u01((b - 0.12) * 4), sh = V.calmN || b > 0 ? 0 : sin(el * 46) * 1.3 * u01((el - p.hit + 0.4) * 3), gl = 0.35 + 0.65 * u01(el / p.hit); g.globalAlpha = a * 0.28 * gl; ball(g, HY.warm, x, y - 14, 38 + 30 * o, 40 + 16 * o); for (i = 0; i < 12; i++) { var s = i % 2 ? 1 : -1, k = i >> 1, r0 = s * (0.1 + k * 0.1), r1 = -PI / 2 + s * (0.35 + k * 0.5) + PI / 2, r = r0 + (r1 - r0) * o; at(g, x + s * (21 - k * 3.4) * (1 - 0.4 * o) * q + sh, y + 9 - 5 * o, r - s * 0.3 * (1 - o), 1 + 0.07 * pul, function () { var h = (56 - k * 3) * q * (1 + 0.08 * o); [[HY.red, 1.16, 0.5], [HY.ink, 1, 1], [HY.bone, 0.6, 1], [HY.edge, 0.2, 1]].forEach(function (C) { g.globalAlpha = a * fd * C[2]; g.fillStyle = C[0]; var w = 9 * C[1]; g.beginPath(); g.moveTo(-w * 0.7, 0); g.quadraticCurveTo(-w * 1.15, -h * 0.55, s * -2 * (1 - o), -h * (0.95 + 0.05 * C[1])); g.quadraticCurveTo(w * 1.15, -h * 0.5, w * 0.7, 0); g.closePath(); g.fill(); }); }); } g.globalAlpha = a; g.fillStyle = HY.pale; at(g, x, y - 13, 0, gl * (1 + 0.25 * pul), function () { ball(g, HY.warm, 0, 0, 7 + 7 * o); ball(g, HY.pale, 0, 0, 4 + 4 * o); g.fillStyle = HY.pale; star(g, 0, 0, 15 + 9 * o); }); if (b > 0) for (i = 0; i < 11; i++) { var z = i / 11 * PI * 2 + 0.25, D = 20 + 50 * out(b * 4.5); at(g, x + cos(z) * D, y - 2 + sin(z) * D * 0.66, Math.atan2(sin(z) * 0.66, cos(z)), 1, function () { [[HY.red, 7], [HY.ink, 5], [HY.edge, 1.8]].forEach(function (C) { g.globalAlpha = a * (C[1] > 6 ? 0.5 : 1); g.fillStyle = C[0]; lens(g, -20, 20, C[1]); g.fill(); }); }); } g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.44, 0.64, 0.84, 1.44] : [0.42, 0.62, 1.04], l0 = B.length - 1;
  if (!U.combo('w_hyunsu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.21, desc: '날개로 몸을 감싸 버틴다. 안의 빛이 세 번 뛰며 둘레 2칸 적을 밀치고, 날개를 활짝 열어 한 번 더 찌른다. 모두 더해 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.9], k: 1.18, desc: '한쪽 팔이 날 선 날개로 바뀌어 둘레 2칸 적을 세 번 휩쓴다. 모두 더해 220%. 두 칸 밀어내고 게이지를 30 깎는다.' })) return;
  reg('hyunsu', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(HY.red).pose('sink', B[0], big ? 6 : 4).sfx('dark').light(c.ux, c.uy, 34, big ? HY.warm : HY.red, 0.45, 0.6); c.fx(big ? 'hyun_shell' : 'hyun_wing', { x: c.ux, y: c.uy, s: c.s, at: B, hit: B[l0], dur: B[l0] + 0.6 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = big ? [HY.warm, HY.pale, HY.red] : [HY.red, HY.bone, HY.ink]; chips(c, cols, 4); if (!last) { c.boom(big ? 'heart' : 'sword').shake(0.18).stop(0.03); if (big) c.ring(x, y, 40, HY.warm, { dur: 0.32, w: 2 }); return; } bang(c, big, 'sword', x, y, HY.pale, cols, -PI / 2, 3); c.sfx('quakeHit'); if (big) c.wash(HY.deep, 0.1, 0.8); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: big ? 62 : 50, w: 4, c: big ? HY.warm : HY.edge, dust: HY.gray, dur: 0.5 }); [0.4, 1.5, 2.6].forEach(function (z) { c.fx('uf_scar', { x: x - cos(z) * 2.4, y: y + 0.4 - sin(z) * 1.6, a: z, len: 76, w: 1.7, c: HY.red, c2: HY.bone, grow: 0.08, dur: 1.8 }); }); }
  });
});


var HK = { ink: '#14161f', a: '#3c62b8', b: '#e0913a', glass: '#cfe6f8', glass2: '#8fb4d6', frame: '#4a3a30', gold: '#d9ae62', pale: '#f8fcff', wrap: '#f4efe4' };
function shade(g, slim, k) {      // 얼굴 없는 그림자. slim 1 = 길고 곧은 몸, 0 = 둥글고 작은 몸. k = 주먹을 내민 만큼
  var h = slim ? 44 : 31, w = slim ? 9 : 14; ball(g, g.fillStyle, 0, -h - 6, slim ? 6 : 7.4, slim ? 7 : 7.4); g.beginPath(); g.moveTo(-w * 0.8, -h); g.quadraticCurveTo(0, -h - 5, w * 0.8, -h); g.quadraticCurveTo(w * (slim ? 1 : 1.35), -h * 0.6, w * (slim ? 0.7 : 1.15), -h * 0.36); g.lineTo(w * 1.15 + 5 * k, 4); g.lineTo(w * 0.35 + 5 * k, 4); g.lineTo(0, -h * 0.22); g.lineTo(-w * 0.6 - 6 * k, 4); g.lineTo(-w * 1.35 - 6 * k, 4); g.lineTo(-w * (slim ? 0.7 : 1.15), -h * 0.36); g.quadraticCurveTo(-w * (slim ? 1 : 1.35), -h * 0.6, -w * 0.8, -h); g.fill(); g.strokeStyle = g.fillStyle; g.lineCap = 'round'; g.lineWidth = slim ? 5 : 6.6; g.beginPath(); g.moveTo(w * 0.6, -h + 4); g.lineTo(w + 6 + 6 * k, -h + 9 - 4 * k); g.lineTo(w + 5 + 22 * k, -h - 2 + 6 * k); g.moveTo(-w * 0.6, -h + 4); g.lineTo(-w - 5, -h + 13); g.lineTo(-w + 3, -h + 7); g.stroke(); g.lineCap = 'butt'; ball(g, g.fillStyle, w + 7 + 23 * k, -h - 2 + 6 * k, slim ? 4.4 : 5.4);
}

X.kind('hyeong_mirror', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.24) * 4.2)), up = out(el * 6), i, Y = y - 14, b = p.big ? el - p.brk : -1, k = V.calmN ? 0.5 : 0.5 + 0.5 * sin(el * 15); if (b < 0) at(g, x, Y, 0, [1, up], function () { g.globalAlpha = a; box(g, HK.ink, -25, -74, 50, 78); box(g, HK.frame, -23.6, -72.6, 47.2, 75.2); box(g, HK.gold, -20.6, -69.6, 41.2, 69.2); box(g, HK.glass2, -18.6, -67.6, 37.2, 65.2); g.globalAlpha = a * 0.55; col(g, HK.glass, [-18, -67, 2, -67, -18, -30]); col(g, HK.glass, [18, -44, 18, -20, 2, -3, -8, -3]); g.globalAlpha = a * 0.92; g.save(); g.beginPath(); g.rect(-18.6, -67.6, 37.2, 65.2); g.clip(); g.translate(-4, -6); g.fillStyle = HK.a; shade(g, 1, k); g.restore(); }); else for (i = 0; i < 14; i++) { var z = i * 2.4, v = 34 + 70 * hs(i, 3); at(g, x + (hs(i, 5) - 0.5) * 34 + cos(z) * v * b * 1.4, Y - 66 * hs(i, 7) + sin(z) * v * b * 0.6 - 30 * b + 170 * b * b, b * 9 * (hs(i, 9) - 0.5), 1, function () { g.globalAlpha = a * (1 - u01((b - 0.4) * 3)); col(g, i % 3 ? HK.glass : HK.glass2, [-7, 3, 1, -9, 7, 1, -1, 7]); g.globalAlpha *= 0.8; col(g, W, [-4, 2, 1, -6, 2, 0]); }); } g.globalAlpha = 1; } });

X.kind('hyeong_hit', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), q = out(el * 9), a = 1 - u01((el - 0.2) * 5), i; (p.two ? [0, 1] : [p.n % 2]).forEach(function (m) { var s = (p.two ? (m ? 1 : -1) : p.sd), r = [0, -0.35, 0.3, -0.15, 0.5][p.n % 5]; at(g, F[0] - s * (33 - 11 * q), F[1] + 8, s * r * 0.5, [s * 0.68, 0.68], function () { for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.16 : 0.9); g.fillStyle = m ? HK.a : HK.b; g.save(); g.translate(-i * 10 * (1 - q * 0.5), 0); shade(g, m, q); g.restore(); if (!i) { g.globalAlpha = a; g.fillStyle = HK.wrap; ball(g, HK.wrap, (m ? 9 : 14) + 7 + 23 * q, (m ? -44 : -31) + 4, 4.4); } } }); }); if (el > 0.07) { g.globalAlpha = a; g.fillStyle = HK.pale; for (i = 0; i < 8; i++) at(g, F[0], F[1] - 16, i * PI / 4 + p.n, 1, function () { lens(g, 5, 11 + 60 * (el - 0.07), 2.2); g.fill(); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('hyungseok', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(HK.gold).sfx('ready').light(c.ux, c.uy, 34, HK.glass, 0.45, 0.4); },
    beat: function (c) { var ids = c.ids || [], cols = [HK.b, HK.a, HK.pale], t0 = big ? 0.56 : 0.16, gap = big ? 0.13 : 0.12; chips(c, cols, 3); c.sfx('blink').shake(0.1); c.fx('hyeong_mirror', { x: c.o[0], y: c.o[1], big: big, brk: 0.46, dur: big ? 1.3 : 0.95 }); if (big) c.at(0.46, function () { c.boom('iceBreak').shake(0.3).flash(HK.pale, 0.08).light(c.o[0], c.o[1] - 2, 40, HK.glass, 0.6, 0.3); }); many(c, t0, gap, function (q, i, id) { c.fx('hyeong_hit', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], n: i, sd: i % 2 ? -1 : 1, two: big, dur: 0.42 }); c.at(0.07, function () { c.boom(i % 2 ? 'kick' : 'punch').shake(big ? 0.24 : 0.18).light(q[0], q[1], 28, HK.pale, 0.5, 0.18).burst(q[0], q[1] - 0.6, cols, 6, { spd: 72, up: 34, life: 0.45, size: 2 }); if (!i) c.stop(0.05); }); }); }
  });
});


var SY = { ink: '#0c0914', dark: '#241a38', violet: '#8a48e8', pink: '#e070ff', pale: '#f6eaff', paper: '#f4ecd8', shade: '#c8b998', gold: '#e0b050', steel: '#d8dcec' };
function pen(g) { [[SY.violet, 2.2, 0.4], [SY.ink, 0, 1]].forEach(function (C) { var o = C[1], a0 = g.globalAlpha; g.globalAlpha = a0 * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(3 + o, 0); g.lineTo(-19, -7 - o); g.lineTo(-24, -7 - o); g.lineTo(-76, -5.4 - o); g.quadraticCurveTo(-84 - o, 0, -76, 5.4 + o); g.lineTo(-24, 7 + o); g.lineTo(-19, 7 + o); g.closePath(); g.fill(); g.globalAlpha = a0; }); g.fillStyle = SY.gold; poly(g, [1, 0, -18, -5.4, -21, 0, -18, 5.4]); box(g, SY.ink, -16, -0.6, 15, 1.2); ball(g, SY.ink, -15, 0, 1.6); box(g, SY.gold, -27, -6.4, 3.4, 12.8); g.fillStyle = SY.dark; poly(g, [-30, -5, -74, -3.6, -74, -0.6, -30, -1.4]); }
function bflame(g, x, y, h, w, el, sd, a) { [[SY.pink, 1.16, 0.55], [SY.violet, 1.02, 1], [SY.ink, 0.84, 1]].forEach(function (C, j) { var m = C[1], s = sin(el * 8 + sd + j * 0.6) * w * 0.3; g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(x - w * m * 0.8, y); g.bezierCurveTo(x - w * 1.5 * m, y - h * 0.4 * m, x - w * 0.2 * m + s, y - h * 0.45 * m, x + s * 1.5, y - h * m); g.bezierCurveTo(x + w * 0.3 * m + s, y - h * 0.6 * m, x + w * 1.45 * m, y - h * 0.42 * m, x + w * m * 0.8, y); g.quadraticCurveTo(x, y + w * 0.4 * m, x - w * m * 0.8, y); g.fill(); }); }

X.kind('soo_pens', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 9) * (1 - u01((el - p.dur + 0.24) * 4.2)), sp = X.ease(u01((el - 0.12) / 0.2)), i, n = p.at.length, L = p.at[n - 1]; p.at.forEach(function (T, k) { var last = k === n - 1; (last ? [0, 1] : [k % 2]).forEach(function (m) { var b = el - T + 0.12, q = u01(b / 0.14), s = m ? 1 : -1, P = []; if (b <= 0) return; for (i = 0; i <= 14 * q; i++) { var t = i / 14; P.push([F[0] - s * 40 + s * 80 * t, F[1] - 34 + 52 * t + (last ? 0 : (k - 1) * 9) - 12 * sin(PI * t)]); } [[SY.violet, 1.5, 0.4], [SY.ink, 1, 0.95]].forEach(function (C) { g.globalAlpha = a * C[2] * (1 - u01((b - 0.45) * 3)); g.fillStyle = C[0]; band(g, P, function (v) { return (last ? 6.4 : 4.4) * C[1] * sin(PI * (0.08 + 0.84 * v)) + 0.4; }); }); }); }); [0, 1].forEach(function (m) { var s = m ? 1 : -1, hx = F[0] - s * 48 * sp, hy = F[1] - 46, r = PI / 2 + s * (0.5 - 1) * sp, on = -1; p.at.forEach(function (T, k) { if ((k === n - 1 || k % 2 === m) && el > T - 0.12 && el < T + 0.1) on = u01((el - T + 0.12) / 0.14); }); if (on >= 0) { hx = F[0] - s * 40 + s * 80 * on; hy = F[1] - 34 + 52 * on - 12 * sin(PI * on); r = PI / 2 + s * -0.6; } if (el > L + 0.1) { hx = F[0] + s * 46; hy = F[1] + 12; } at(g, hx, hy, r, 0.95, function () { g.globalAlpha = a * (m ? 0.85 : 1) * (1 - u01((el - L - 0.16) * 5)); pen(g); }); }); g.globalAlpha = 1; } });

X.kind('soo_fire', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 8) * (1 - u01((el - p.dur + 0.3) * 3.6)), i, tm = V.calmN ? 0.4 : el, n = p.at.length, L = p.at[n - 1], b = el - L, N = 8, lit = 0; p.at.forEach(function (T) { if (el > T) lit++; }); function page(i) { var z = i / N * PI * 2 + tm * 1.9, R = (45 - 24 * X.ease(u01((el - L + 0.3) / 0.3))) * out(el * 4), burn = i < lit * 3 ? 1 : 0; at(g, F[0] + cos(z) * R, F[1] - 12 + sin(z) * R * 0.5, 0.2 * cos(z), [0.35 + 0.65 * Math.abs(sin(z * 0.5 + tm)), 1], function () { g.globalAlpha = a * (1 - u01(b * 4)); box(g, SY.shade, -10, -14, 20, 28); box(g, SY.paper, -9, -13, 18, 26); for (var j = 0; j < 5; j++) box(g, SY.dark, 5 - j * 3, -10, 1, 12 + 7 * hs(j, i)); if (burn) { g.globalAlpha = a * (1 - u01(b * 4)); bflame(g, 0, 13, 27, 8, tm, i, g.globalAlpha); } }); } for (i = 0; i < N; i++) if (sin(i / N * PI * 2 + tm * 1.9) < 0) page(i); if (b > -0.02) { var u = out((b + 0.02) * 5); [-1, 1].forEach(function (s) { bflame(g, F[0] + s * 23, F[1] + 9, 52 * u, 11 * u, tm, s, a * 0.95); }); bflame(g, F[0], F[1] + 12, 104 * u, 21 * u, tm, 3, a * 0.95); g.globalAlpha = a; for (i = 0; i < 9; i++) { var v = (tm * 1.2 + hs(i, 3)) % 1; at(g, F[0] + (hs(i, 5) - 0.5) * 74, F[1] + 6 - 100 * v, v * 7, 1, function () { g.globalAlpha = a * (1 - v); box(g, i % 2 ? SY.pink : SY.paper, -2, -2.6, 4, 5.2); }); } } var pq = u01((el - L + 0.22) / 0.2); if (pq > 0 && b < 0.2) at(g, F[0], F[1] + 4 - 112 * (1 - pq * pq), PI / 2, 1.35, function () { g.globalAlpha = a * (1 - u01((b - 0.06) * 8)); pen(g); }); for (i = 0; i < N; i++) if (sin(i / N * PI * 2 + tm * 1.9) >= 0) page(i); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.44, 0.62, 0.8, 1.36] : [0.46, 0.62, 0.78, 1.16], l0 = B.length - 1;
  if (!U.combo('w_sooyoung' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.07, desc: '3칸 안의 적 하나를 원고지로 에워싸 세 번 태우고, 큰 펜을 꽂아 검은 불기둥을 올린다. 모두 더해 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다. 다 쓰면 자리를 옮긴다.' } : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '펜이 둘로 나뉘어 3칸 안의 적 하나를 양쪽에서 번갈아 세 번 긋고, 함께 엇갈려 긋는다. 모두 더해 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.' })) return;
  reg('sooyoung', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(SY.violet).sfx('dark').light(c.ux, c.uy, 34, SY.violet, 0.5, 0.4); var q = tgt(c); c.fx(big ? 'soo_fire' : 'soo_pens', { x: c.cx, y: c.cy, tid: q.id, lx: c.cx, ly: c.cy, at: B, dur: B[l0] + (big ? 0.75 : 0.5) }); if (big) c.sfx('flip'); },
    beat: function (c, i, last) { var q = tgt(c), cols = [SY.violet, SY.pink, big ? SY.paper : SY.ink]; chips(c, cols, 5); if (!last) { c.boom(big ? 'fire' : 'slash').shake(0.15); return; } bang(c, big, big ? 'fireRoar' : 'slash', q.x, q.y, SY.pink, cols, -PI / 2, 3); c.fx('stain', { x: q.x, y: q.y + 0.4, r: big ? 30 : 22, c: SY.ink, c2: SY.violet, dur: 2 }); if (big) { c.wash(SY.dark, 0.1, 0.9); c.fx('crack', { x: q.x, y: q.y + 0.3, r: 28, n: 8, c: SY.pink, dur: 1.8 }); } }
  });
});


var HT = { stone: '#a9b4b8', dark: '#4c5a66', light: '#e0e8e4', ink: '#1e2834', gold: '#ffd36a', blue: '#2f9fd8', deep: '#114a74', sky: '#9be4f8', foam: '#f6feff', red: '#c8483c' };

function haetae(g, j) { var i; g.fillStyle = HT.ink; g.beginPath(); g.moveTo(-26, 3); g.quadraticCurveTo(-32, -20, -20, -30); g.lineTo(20, -30); g.quadraticCurveTo(32, -20, 26, 3); g.fill(); g.fillStyle = HT.stone; g.beginPath(); g.moveTo(-24, 1.6); g.quadraticCurveTo(-29, -18, -18, -28); g.lineTo(18, -28); g.quadraticCurveTo(29, -18, 24, 1.6); g.fill(); [-1, 1].forEach(function (s) { box(g, HT.ink, s * 14 - 8, -9, 16, 12); box(g, HT.light, s * 14 - 6.8, -8, 13.6, 9.6); box(g, HT.dark, s * 14 - 2.6, -4, 1.2, 6); box(g, HT.dark, s * 14 + 1.6, -4, 1.2, 6); }); for (i = 0; i < 6; i++) { g.fillStyle = HT.dark; g.beginPath(); g.arc(-10 + (i % 3) * 10, -20 + ((i / 3) | 0) * 7, 4.4, 0, PI); g.arc(-10 + (i % 3) * 10, -20 + ((i / 3) | 0) * 7, 3, PI, 0, true); g.fill(); } for (i = 0; i < 11; i++) { var z = PI * 0.86 + i / 10 * PI * 1.28; ball(g, HT.ink, cos(z) * 27, -52 + sin(z) * 25, 8.4); } for (i = 0; i < 11; i++) { z = PI * 0.86 + i / 10 * PI * 1.28; ball(g, HT.dark, cos(z) * 27, -52 + sin(z) * 25, 7); ball(g, HT.stone, cos(z) * 27 - 1, -53 + sin(z) * 25, 4.8); ball(g, HT.dark, cos(z) * 27, -52 + sin(z) * 25, 1.9); }
  ball(g, HT.ink, 0, -51, 27.4, 25); ball(g, HT.stone, 0, -51, 26, 23.6); ball(g, HT.light, 0, -60, 19, 11); [-1, 1].forEach(function (s) { g.fillStyle = HT.dark; g.beginPath(); g.moveTo(s * 3, -62); g.quadraticCurveTo(s * 12, -74, s * 24, -64); g.quadraticCurveTo(s * 13, -67, s * 3, -58); g.fill(); ball(g, HT.ink, s * 11, -56, 7.4); ball(g, HT.foam, s * 11, -56, 6); ball(g, HT.gold, s * 11, -56, 4); ball(g, HT.ink, s * 11, -56, 2); }); ball(g, HT.ink, 0, -47, 9.4, 6.4); ball(g, HT.light, 0, -48, 8, 5); ball(g, HT.ink, -3.4, -46.4, 1.7); ball(g, HT.ink, 3.4, -46.4, 1.7); var m = 5 + 8 * j; g.fillStyle = HT.ink; g.beginPath(); g.moveTo(-17, -42); g.quadraticCurveTo(0, -36, 17, -42); g.quadraticCurveTo(16, -40 + m * 1.7, 0, -39 + m * 1.8); g.quadraticCurveTo(-16, -40 + m * 1.7, -17, -42); g.fill(); g.fillStyle = HT.foam; [-1, 1].forEach(function (s) { poly(g, [s * 13, -40.6, s * 7.6, -39, s * 10, -33]); }); ball(g, HT.ink, 0, -23, 6.4); ball(g, HT.gold, 0, -23, 5); box(g, HT.ink, -3, -22.6, 6, 1.4); }

X.kind('dae_stone', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 7) * (1 - u01((el - p.dur + 0.3) * 3.6)), up = out(el * 4), sz = p.big ? 1.12 : 0.88, Y = y - 13, i, tm = V.calmN ? 0.3 : el, t0 = p.at[0] - 0.12, j = u01((el - t0) * 6), b = el - p.at[p.at.length - 1], c = b + 0.34, h = !p.big || c < 0 ? 0 : c < 0.34 ? 118 * out(c * 4) : 118 * (1 - u01(b * 4)); if (h > 2) [[HT.foam, 27], [HT.blue, 23], [HT.deep, 12]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(x - C[1] * 0.7, y - 40); g.quadraticCurveTo(x - C[1] * 0.6, y - 40 - h * 0.6, x - C[1] * 1.7, y - 40 - h); g.quadraticCurveTo(x, y - 40 - h - 13, x + C[1] * 1.7, y - 40 - h); g.quadraticCurveTo(x + C[1] * 0.6, y - 40 - h * 0.6, x + C[1] * 0.7, y - 40); g.fill(); }); g.save(); g.beginPath(); g.rect(x - 60, Y - 150, 120, 154); g.clip(); at(g, x, Y + 80 * (1 - up) * sz, 0, sz, function () { g.globalAlpha = a; haetae(g, j); }); g.restore(); if (el > t0) { var q = out((el - t0) * 3.4), my = Y - 34 * sz; [-1, 1].forEach(function (s) { var P = [], n = 22, m = Math.floor(n * q); for (i = 0; i <= m; i++) { var t = i / n, z = -PI / 2 + s * t * 3.3, R = p.big ? 62 : 52, k = u01(t * 4); P.push([x + (s * 4 + (cos(z) * R - s * 4) * k), (my + 14 * t * 4) * (1 - k) + (y + 5 + sin(z) * R * 0.62) * k]); } [[HT.foam, 1.24], [HT.blue, 1], [HT.deep, 0.5], [HT.sky, 0.18]].forEach(function (C) { g.globalAlpha = a * 0.92 * (1 - 0.75 * u01(b * 2.4)); g.fillStyle = C[0]; band(g, P, function (v) { return (p.big ? 10 : 8) * C[1] * (0.5 + 0.5 * sin(PI * min(1, v + 0.25))) * (0.82 + 0.18 * sin(v * 26 - tm * 20 + C[1] * 3)); }); }); g.fillStyle = HT.foam; for (i = 1; i < 9; i++) { var Q = P[min(P.length - 1, i * 3 - 1)], d = (tm * 2.2 + hs(i, 4)) % 1; if (!Q || i * 3 > m + 2) continue; g.globalAlpha = a * (1 - d) * (1 - u01(b * 2.4)); g.beginPath(); g.ellipse(Q[0] + s * (6 + 9 * d), Q[1] - 6 - 24 * d + 26 * d * d, 2.6, 3.4, 0, 0, 7); g.fill(); } }); } if (p.big && b > -0.34) { var R2 = b > 0 ? 24 + 62 * out(b * 3) : 0; if (R2) [[HT.foam, 1.12, 15], [HT.blue, 1, 12], [HT.deep, 0.88, 6]].forEach(function (C) { g.globalAlpha = a * (1 - u01((b - 0.2) * 2.6)); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 60; i++) { var z = i / 60 * PI * 2, r = R2 * C[1] + 3.4 * sin(z * 10 + tm * 9); g.lineTo(x + cos(z) * r, y + 3 + sin(z) * r * 0.64); } for (i = 60; i >= 0; i--) { z = i / 60 * PI * 2; r = max(0, R2 * C[1] - C[2]); g.lineTo(x + cos(z) * r, y + 3 + sin(z) * r * 0.64); } g.fill(); }); } g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.46, 0.66, 0.86, 1.46] : [0.46, 0.68, 1.02], l0 = B.length - 1;
  if (!U.combo('w_daewi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.15, desc: '큰 해태가 물을 세 번 뿜고, 하늘로 솟은 물기둥이 큰 물결로 무너진다. 둘레 3칸 적에게 모두 더해 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 씻고 게이지 +25.' } : { beats: B, w: [1, 1, 1.5], k: 1.13, desc: '해태를 불러 둘레 3칸에 물을 세 번 쏟는다. 적에게 모두 더해 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 물로 씻어 푼다.' })) return;
  reg('daewi', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(HT.sky).pose('sink', B[0], 4).sfx('quakeHit').light(c.ux, c.uy, 38, HT.sky, 0.45, 0.6); c.fx('dae_stone', { x: c.ux, y: c.uy, big: big, at: B, dur: B[l0] + 0.65 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [HT.foam, HT.sky, HT.blue]; chips(c, cols, 4); c.boom('water'); if (!last) { c.shake(0.17); return; } bang(c, big, 'quakeHit', x, y, HT.foam, cols, -PI / 2, 3); if (big) c.wash(HT.deep, 0.1, 0.8); c.fx('stain', { x: x, y: y + 0.3, r: 38, c: HT.deep, c2: HT.blue, dur: 1.8 }); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: big ? 66 : 52, w: 4, c: HT.foam, dust: HT.sky, dur: 0.5 }); c.at(0.25, function () { c.ring(x, y, big ? 54 : 44, HT.gold, { dur: 0.55, rise: 6 }).sfx('heal'); }); }
  });
});


var YH = { pink: '#ffb0cc', rose: '#e0407a', deep: '#8a1a44', white: '#fff4f8', leaf: '#4a9a50', leaf2: '#23562e', yellow: '#ffe07a', red: '#ff2a3a', bark: '#6a4a34', bark2: '#3a2618', candy: '#d98a2c', candy2: '#9a5414', light: '#ffc768', tin: '#c2cad6', tin2: '#6b7688' };
function mugung(g, r, o) { var i; for (i = 0; i < 5; i++) at(g, 0, 0, i * PI * 0.4 - PI / 2, [1, 0.35 + 0.65 * o], function () { [[YH.rose, 1.08], [YH.pink, 1], [YH.white, 0.8]].forEach(function (C) { g.fillStyle = C[0]; var L = r * C[1] * (0.55 + 0.45 * o); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.3, -L * 0.62, L * 1.02, -L * 0.6, L, 0); g.bezierCurveTo(L * 1.02, L * 0.6, L * 0.3, L * 0.62, 0, 0); g.fill(); }); g.fillStyle = YH.rose; lens(g, 0, r * 0.66 * (0.5 + 0.5 * o), r * 0.11); g.fill(); }); ball(g, YH.rose, 0, 0, r * 0.24); at(g, 0, 0, -0.9, 1, function () { box(g, YH.yellow, 0, -r * 0.06, r * 0.42 * o, r * 0.12); ball(g, YH.yellow, r * 0.42 * o, 0, r * 0.1); }); }

X.kind('young_tree', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.28) * 3.8)), u = out(el * 4), i, Y = y - 14, o = 0, fl = 0, tm = V.calmN ? 0 : el; p.at.forEach(function (T) { if (el > T) { o = out((el - T) * 11) * (1 - 0.85 * X.ease(u01((el - T - 0.12) / 0.14)) * (T === p.at[p.at.length - 1] ? 0 : 1)); fl = 1 - u01((el - T) * 5); } }); at(g, x, Y, 0, [1, u], function () { g.globalAlpha = a; col(g, YH.bark2, [-10, 6, -5, -10, -7, -34, -24, -46, -21, -50, -4, -40, -2, -56, 3, -56, 4, -40, 21, -50, 24, -46, 7, -32, 5, -10, 11, 6]); col(g, YH.bark, [-5, 4, -2, -12, -3, -36, 1, -44, 1, 4]); [[YH.leaf2, 2], [YH.leaf, 0]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); [[-27, -50, 13], [-12, -63, 14], [8, -66, 14], [26, -52, 13], [0, -50, 13]].forEach(function (B) { g.moveTo(B[0] + B[2] + C[1], B[1]); g.arc(B[0], B[1] + (C[1] ? 1.6 : 0), B[2] + C[1], 0, 7); }); g.fill(); }); [[-29, -46, 7], [28, -48, 7], [-15, -72, 6], [17, -73, 6]].forEach(function (B, i) { at(g, B[0], B[1], 0.2 * sin(tm * 3 + i), 1, function () { mugung(g, B[2], 0.3 + 0.7 * o); }); }); at(g, 0, -52, (1 - o) * 0.9, 1, function () { mugung(g, 23, o); }); }); if (o > 0.3) p.eye.forEach(function (E, i) { var ex = E[0] * 16 + 8, ey = E[1] * 16 + 2, r = Math.atan2(ey - Y + 52, ex - x), L = Math.sqrt((ex - x) * (ex - x) + (ey - Y + 52) * (ey - Y + 52)); at(g, x, Y - 52, r, 1, function () { g.globalAlpha = a * (0.3 + 0.7 * fl) * o; box(g, YH.red, 12, -1.6 - fl, L - 12, 3.2 + 2 * fl); box(g, YH.white, 12, -0.5, L - 12, 1); }); g.globalAlpha = a * o; g.fillStyle = YH.red; ring(g, ex, ey, 9, 7, 1.6); ball(g, YH.red, ex, ey, 2.4, 2); }); g.globalAlpha = 1; } });
function brolly(g, z) {      // 우산 모양 금 (선만)
  g.beginPath(); g.moveTo(-24 * z, 0); g.bezierCurveTo(-22 * z, -31 * z, 22 * z, -31 * z, 24 * z, 0); g.quadraticCurveTo(18 * z, -6 * z, 12 * z, 0); g.quadraticCurveTo(6 * z, -6 * z, 0, 0); g.quadraticCurveTo(-6 * z, -6 * z, -12 * z, 0); g.quadraticCurveTo(-18 * z, -6 * z, -24 * z, 0); g.moveTo(0, 0); g.lineTo(0, 18 * z); g.quadraticCurveTo(1 * z, 25 * z, 7 * z, 24 * z); g.quadraticCurveTo(11 * z, 23 * z, 10 * z, 17 * z); g.moveTo(0, -23 * z); g.lineTo(0, -28 * z);
}

X.kind('young_candy', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.28) * 3.8)), u = out(el * 5), n = p.at.length, L = p.at[n - 1], b = el - L, i, Y = y - 50, R = 41, S = 0.76; g.globalAlpha = a; if (b < 0) at(g, x, Y, 0, u * S, function () { ball(g, YH.tin2, 0, 1.6, R + 6.4); ball(g, YH.tin, 0, 0, R + 5.4); ball(g, YH.tin2, 0, 0, R + 2.4); ball(g, YH.candy2, 0, 0.8, R); ball(g, YH.candy, 0, 0, R - 1.4); g.globalAlpha = a * 0.5; ball(g, YH.light, -10, -14, 20, 13); g.globalAlpha = a; for (i = 0; i < 12; i++) ball(g, YH.candy2, cos(i * 2.4) * R * 0.86 * Math.sqrt(hs(i, 3)), sin(i * 2.4) * R * 0.86 * Math.sqrt(hs(i, 3)), 0.9 + 0.8 * hs(i, 5)); g.lineCap = 'round'; [[YH.candy2, 3.4], [YH.light, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; brolly(g, 1); g.stroke(); }); g.lineCap = 'butt'; p.at.forEach(function (T, k) { var d = el - T; if (d < 0 || k === n - 1) return; at(g, [-17, 17, 0][k], [-17, -17, 12][k], 0, 1, function () { for (i = 0; i < 5; i++) at(g, 0, 0, i * 1.26 + k, 1, function () { g.fillStyle = YH.bark2; poly(g, [0, -1.4, 13 * out(d * 7) * (0.6 + 0.6 * hs(i, k)), 0, 0, 1.4]); }); }); }); }); else { for (i = 0; i < 10; i++) { var z0 = i * PI / 5, z1 = z0 + PI / 5, zm = z0 + PI / 10, D = 74 * out(b * 2.4); at(g, x + cos(zm) * D, Y + sin(zm) * D * 0.75 + 110 * b * b, b * 6 * (hs(i, 3) - 0.5), S, function () { g.globalAlpha = a * (1 - u01((b - 0.35) * 3)); g.translate(-cos(zm) * 28, -sin(zm) * 28); [[YH.candy2, 0], [YH.candy, 1.2]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(cos(z0) * (19 + o), sin(z0) * (19 + o)); g.arc(0, 0, R - o, z0 + 0.02 * o, z1 - 0.02 * o); g.lineTo(cos(z1) * (19 + o), sin(z1) * (19 + o)); g.closePath(); g.fill(); }); }); } at(g, x, Y - 5 * out(b * 4), V.calmN ? 0 : 0.12 * sin(b * 15) * (1 - u01(b * 2)), 1.02, function () { g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round'; [[YH.candy2, 9.4], [YH.candy, 7], [YH.light, 2.2]].forEach(function (C) { g.strokeStyle = C[0]; g.fillStyle = C[0]; g.lineWidth = C[1]; brolly(g, 1); g.stroke(); if (C[1] > 3) { g.beginPath(); g.moveTo(-23, 0); g.bezierCurveTo(-21, -30, 21, -30, 23, 0); g.quadraticCurveTo(0, -8, -23, 0); g.fill(); } }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }); } var nd = 1, tx = 0, ty = 0; p.at.forEach(function (T, k) { var d = el - T; if (d > -0.16 && d < 0.07) { nd = d < 0 ? 1 - u01((d + 0.16) / 0.16) : 0; tx = [-17, 17, 0, 0][k]; ty = [-17, -17, 12, -2][k]; } else if (d >= 0.07) nd = 1; }); if (b < 0.1) at(g, x + tx * S + 15 * nd, Y + ty * S - 24 * nd, 2.5, 0.85, function () { g.globalAlpha = a * u01(el * 5); [[YH.bark2, 2.4], [YH.tin, 1.4], [W, 0.5]].forEach(function (C) { g.fillStyle = C[0]; poly(g, [1, 0, -14, -C[1], -62, -C[1], -62, C[1], -14, C[1]]); }); ball(g, YH.red, -64, 0, 5); }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.42] : [0.42, 0.76, 1.16], l0 = B.length - 1;
  if (!U.combo('w_youngi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.31, desc: '큰 달고나를 바늘로 세 번 찌르고, 쩍 갈라 조각을 튀긴다. 둘레 3칸 적에게 모두 더해 220%, 게이지를 60 깎고 9초 동안 느리게 한다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하필 우산이다.' } : { beats: B, w: [1, 1, 1.8], k: 1.27, desc: '꽃이 필 때마다 붉은 빛이 둘레 3칸 적을 겨눈다. 세 번에 모두 더해 170%, 게이지를 45 깎고 7초 동안 느리게 한다. 움직인 사람은 탈락.' })) return;
  reg('youngi', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(big ? YH.light : YH.pink).sfx('ready').light(c.ux, c.uy, 36, big ? YH.light : YH.pink, 0.45, 0.5); var T = []; c.who(false, function (x, y) { T.push([x, y]); }, 6); c.fx(big ? 'young_candy' : 'young_tree', { x: c.ux, y: c.uy, at: B, eye: T, dur: B[l0] + 0.6 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = big ? [YH.candy, YH.light, YH.candy2] : [YH.red, YH.pink, YH.white]; chips(c, cols, 4); if (!last) { c.boom(big ? 'press' : 'arrow').shake(0.13); if (big) c.sfx('hit'); return; } bang(c, big, big ? 'iceBreak' : 'arrow', x, y - (big ? 2 : 0), big ? YH.light : YH.pink, cols, -PI / 2, 3); c.sfx('hit'); if (big) c.wash(YH.candy2, 0.08, 0.7); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: big ? 64 : 50, w: 4, c: big ? YH.light : YH.rose, dust: big ? YH.candy : YH.pink, dur: 0.5 }); if (!big) c.spray(x, y - 4, [YH.pink, YH.white, YH.rose], 12, -PI / 2, 2.6, { spd: 55, up: 20, life: 1, grav: 34, size: 2 }); }
  });
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, abs = Math.abs, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); g.moveTo(x + rx, y); g.ellipse(x, y, max(0.1, rx), max(0.1, ry), 0, 0, PI * 2); }
function poly(g, P, keep) { if (!keep) g.beginPath(); g.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); if (!keep) g.fill(); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }

function line2(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { if (!C[0]) return; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)
function fade(f, a) { return f > a ? max(0, (1 - f) / (1 - a)) : 1; }

function pk(g, a) { g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; disc(g, x, y, r, r2 || r); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) { var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath(); for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill(); }      // 점을 잇는 띠, w = 그 자리의 반 굵기
function curve(a, n) { var P = [], i; for (i = 0; i <= n; i++) { var q = i / n, u = 1 - q; P.push([u * u * u * a[0] + 3 * u * u * q * a[2] + 3 * u * q * q * a[4] + q * q * q * a[6], u * u * u * a[1] + 3 * u * u * q * a[3] + 3 * u * q * q * a[5] + q * q * q * a[7]]); } return P; }      // 세 번 굽은 곡선의 점들
function star(g, x, y, r, n) { g.moveTo(x + r, y); for (var i = 1; i < n * 2; i++) { var an = i * PI / n, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + cos(an) * rr, y + sin(an) * rr); } g.closePath(); }
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }      // 들쭉날쭉한 번개 줄 (지금 path 에 더한다)
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)

function route(c) { var P = [[c.o[0] * 16 + 8, c.o[1] * 16 + 4]], T = c.tiles || [], i; for (i = 0; i < T.length; i++) P.push([T[i][0] * 16 + 8, T[i][1] * 16 + 4]); if (P.length < 2) P.push([P[0][0] + cos(c.ang) * 48, P[0][1] + sin(c.ang) * 48]); return P; }
function along(P, q) { var d = max(0, min(1, q)) * (P.length - 1), i = min(P.length - 2, Math.floor(d)), u = d - i, A = P[i], B = P[i + 1]; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, Math.atan2(B[1] - A[1], B[0] - A[0])]; }

function pts(V, to, dy) { var P = [], i; for (i = 0; i < to.length; i++) { var w = V.vu && V.vu[to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 + (dy || 0)]); } return P; }


var DK = { bub: '#ffffff', bdk: '#3a3a44', dot: '#5a5a66', hoof: '#6a5a4a', dust: '#c8b898', pop: '#ffd23a' };

X.kind('donkey_talk', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 5, i, a = fade(f, 0.8), B = [];
  for (i = 0; i < n; i++) { var z = out(u01((f - i * 0.08) / 0.15)), last = i === n - 1, Pq = along(p.P, (i + 1) / n), bx = Pq[0], by = Pq[1] - 38 - (i % 2 ? 10 : 0), r = (last ? 17 : 8 + i * 1.4) * z * p.sz, pop = last ? u01((f - 0.62) / 0.15) : 0; if (z > 0 && pop < 1) B.push([bx, by, r * (1 + pop * 0.4), last, pop]); }
  g.globalAlpha = a; g.fillStyle = DK.hoof; g.beginPath(); for (i = 0; i < 8; i++) { var z2 = u01((f - i * 0.04) / 0.1), H = along(p.P, (i + 0.5) / 8), s = i % 2 ? 4 : -4, hx = H[0] - sin(H[2]) * s, hy = H[1] + 2 + cos(H[2]) * s; if (z2 > 0) { disc(g, hx, hy, 3.4, 2.4, 1); } } g.fill();      // 발굽 자국
  [[DK.bdk, 1.12, 1], [DK.bub, 1, 0]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); B.forEach(function (b) { var r = b[2] * C[1]; disc(g, b[0], b[1], r * 1.3, r, 1); pk(g, [b[0] - r * 0.5, b[1] + r * 0.6, b[0] - r * 0.9, b[1] + r * 1.4 + C[2] * 2, b[0] - r * 0.1, b[1] + r * 0.8]); }); g.fill(); });      // 말풍선
  g.fillStyle = DK.dot; g.beginPath(); B.forEach(function (b) { for (var k = -1; k <= 1; k++) disc(g, b[0] + k * b[2] * 0.42, b[1], b[2] * 0.13, b[2] * 0.13, 1); }); g.fill();      // 점 셋
  var lb = B.length && B[B.length - 1]; if (lb && lb[3] && lb[4] > 0) { g.globalAlpha = 1 - lb[4]; g.fillStyle = DK.pop; g.beginPath(); star(g, lb[0], lb[1], lb[2] * 1.6, 10); g.fill(); }
  g.globalAlpha = 1;
} });
function donkey(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'donkey', function (c) { c.o = [c.ux, c.uy]; c.dim(1.6).castPose(DK.pop).sfx('taunt'); }, function (c) {
    var L = c.tiles.length * 16;
    c.fx('donkey_talk', { x: c.o[0], y: c.o[1], P: route(c), len: L, sz: big ? 1.3 : 1.1, lean: c.lite, dur: 1.2 });
    c.boom('cav_gallop').shake(big ? 0.34 : 0.24).stop(0.05);
    c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.burst(x, y, [DK.dust, DK.hoof], 4, { spd: 50, up: 40, life: 0.4, size: 2 }); c.sfx('step'); }); }, 6);
    c.at(0.78, function () { c.sfx('shout').shake(big ? 0.34 : 0.24); });
  });
}
donkey('w_donkey', false); donkey('w_donkey_x', true);


var BZ = { wing: '#f4f4f8', wdk: '#8a8aa8', stripe: '#7a3ab8', green: '#5ad84a', red: '#e8303a', star: '#fff6c8', trail: '#c8b8ff' };

X.kind('buzz_wings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.7), op = out(u01(f / 0.15)), tx = p.tx * 16 + 8, ty = p.ty * 16, px = x + (tx - x) * q, py = y - 50 + (ty - y + 40) * q * q - sin(q * PI) * 30, an = Math.atan2(ty - py, tx - px), a = fade(f, 0.72), i, S = p.sz * op;
  if (q > 0.05) { g.globalAlpha = a * 0.6; g.fillStyle = BZ.trail; g.beginPath(); for (i = 0; i < 8; i++) { var z = max(0, q - i * 0.05), sx = x + (tx - x) * z, sy = y - 50 + (ty - y + 40) * z * z - sin(z * PI) * 30; star(g, sx, sy, 6 - i * 0.5, 4); } g.fill(); }      // 별 자취
  if (q >= 1) { g.globalAlpha = 1; return; }
  g.globalAlpha = a; at(g, px, py, an - PI / 2, [S, S], function () {
    for (var s = -1; s <= 1; s += 2) { col(g, BZ.wdk, [0, -6, s * 46, -18, s * 50, -12, s * 44, -4, 0, 4]); col(g, BZ.wing, [0, -5, s * 44, -16, s * 47, -12, s * 42, -6, 0, 2]); col(g, BZ.stripe, [s * 8, -7, s * 34, -14, s * 34, -11, s * 8, -4]); col(g, BZ.green, [s * 42, -16, s * 48, -13, s * 44, -6, s * 40, -9]); col(g, BZ.red, [s * 46, -14, s * 49, -12, s * 47, -10, s * 45, -11]); }      // 날개 · 줄 · 초록 끝 · 빨간 불
    col(g, BZ.wdk, [-6, -8, 6, -8, 5, 8, -5, 8]); col(g, BZ.wing, [-5, -7, 5, -7, 4, 7, -4, 7]); col(g, BZ.green, [-3, -4, 3, -4, 3, -1, -3, -1]);      // 날개 뿌리의 등판
  });
  g.globalAlpha = 1;
} });
function buzz(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'buzz', function (c) { c.dim(1.6).castPose(BZ.stripe).pose('rise', 0.2, 4).sfx('fly_swoop'); c.fx('buzz_wings', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, sz: big ? 1.4 : 1.2, dur: 0.58 }); }, function (c) {
    var x = c.cx, y = c.cy;
    c.boom('meteorHit').shake(big ? 0.46 : 0.34).stop(big ? 0.08 : 0.06).light(x, y, 50, BZ.green, 0.7, 0.4);
    c.fx('shock', { x: x, y: y, r0: 6, r: big ? 56 : 46, w: 5, c: BZ.wing, dust: BZ.stripe, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.2, r: big ? 34 : 28, n: 9, c: BZ.stripe, dur: 2 });
    c.burst(x, y - 0.4, [BZ.star, BZ.green, BZ.stripe, BZ.wing], big ? 18 : 12, { spd: 90, up: 60, life: 0.6, size: 3 });
    c.at(0.2, function () { c.sfx('shield'); });
  });
}
buzz('w_buzz', false); buzz('w_buzz_x', true);


var IN = { car: '#3a6ac8', cdk: '#1a2a5a', glass: '#bfe0ff', tire: '#1a1a1e', hub: '#c8ccd4', red: '#e8402a', dust: '#c8b898', road: '#5a5650' };

X.kind('incred_car', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(u01(f / p.tq)), dn = Math.pow(u01((f - p.tq) / 0.1), 2), a = fade(f, 0.8), h = up * 50 * (1 - dn), S = p.sz, sq = dn >= 1 ? 1 - 0.25 * (1 - u01((f - p.tq - 0.1) / 0.15)) : 1, rot = PI * (0.5 + 0.5 * up) * (1 - dn) + PI * dn;
  g.globalAlpha = a * 0.3; ball(g, '#000', x, y + 6, 40 * S * (0.6 + 0.4 * dn), 9 * S);
  g.globalAlpha = a; at(g, x, y - 12 - h, rot, [S, S * sq], function () {
    col(g, IN.cdk, [-38, 6, -36, -6, -24, -10, -14, -24, 14, -24, 24, -10, 38, -6, 40, 6]); col(g, IN.car, [-36, 4, -34, -5, -22, -8, -13, -21, 13, -21, 22, -8, 36, -5, 38, 4]);      // 둥근 차체
    col(g, IN.glass, [-11, -19, -1, -19, -1, -9, -19, -9]); col(g, IN.glass, [2, -19, 11, -19, 18, -9, 2, -9]);      // 창
    col(g, IN.red, [33, -4, 38, -4, 38, 0, 33, 0]); [-22, 22].forEach(function (wx) { ball(g, IN.tire, wx, 6, 8); ball(g, IN.hub, wx, 6, 3.6); });      // 등과 바퀴
  });
  g.globalAlpha = 1;
} });
function incred(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'incredible', function (c) { c.dim(T + 1.2).castPose(IN.red).pose('rise', T, 3).sfx('quakeHit'); c.fx('incred_car', { x: c.ux, y: c.uy, sz: big ? 1.15 : 0.95, tq: T / (T + 0.8), dur: T + 0.8 }); }, function (c) {
    c.boom('meteorHit').shake(big ? 0.5 : 0.4).stop(big ? 0.1 : 0.08).light(c.ux, c.uy, 56, IN.red, 0.7, 0.4);
    c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 60 : 50, w: 6, c: IN.dust, dust: IN.road, dur: 0.55 }); c.fx('crack', { x: c.ux, y: c.uy + 0.2, r: big ? 40 : 32, n: 10, c: IN.road, dur: 2.4 });
    c.burst(c.ux, c.uy, [IN.dust, IN.road, IN.glass, IN.car], big ? 20 : 14, { spd: 100, up: 80, grav: 160, life: 0.7, size: 3 });
    c.hits(function (x, y) { c.burst(x, y, [IN.dust, IN.road], 4, { spd: 60, up: 50, grav: 150, life: 0.5, size: 2 }); }, 8);
  });
}
incred('w_incredible', false); incred('w_incredible_x', true);


var JD = { car: '#ff8a2a', cdk: '#a84a0a', leaf: '#5ac83a', ldk: '#2a7a1a', rec: '#e8243a', wave: '#ffd27a', wdk: '#c88a2a' };

X.kind('judy_pen', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), e = out(u01(f / 0.2)), a = fade(f, 0.82), bl = Math.floor(time * 6) % 2, px = x + p.s * 14, py = y - 4, an = Math.atan2(t[1] - 8 - (py - 20), t[0] - px), i;
  for (i = 0; i < 4; i++) { var q = u01((f - 0.2 - i * 0.1) / 0.35); if (q <= 0 || q >= 1) continue; var d = 20 + q * (Math.sqrt((t[0] - px) * (t[0] - px) + (t[1] - py) * (t[1] - py)) - 10), r = 10 + q * 14; g.globalAlpha = a * (1 - q * 0.6); g.lineCap = 'round'; [[JD.wdk, 7], [JD.wave, 4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.arc(px + cos(an) * d * 0.2, py - 20 + sin(an) * d * 0.2, d * 0.85, an - r / d * 2.2, an + r / d * 2.2); g.stroke(); }); g.lineCap = 'butt'; }      // 소리 물결
  g.globalAlpha = a; at(g, px, py, 0.25 * p.s, [p.sz * e, p.sz * e], function () {
    col(g, JD.cdk, [-9, -34, 9, -34, 4, 4, 0, 10, -4, 4]); col(g, JD.car, [-7.6, -33, 7.6, -33, 3, 3, 0, 8, -3, 3]); g.fillStyle = JD.cdk; g.beginPath(); for (var j = 0; j < 4; j++) pk(g, [-6 + j * 0.8, -24 + j * 7, 2 - j * 0.5, -25 + j * 7, 1 - j * 0.5, -23.6 + j * 7, -6 + j * 0.8, -22.6 + j * 7]); g.fill();      // 당근 몸과 주름
    col(g, JD.ldk, [-2, -34, -10, -50, -4, -48, 0, -40, 4, -50, 10, -46, 2, -34]); col(g, JD.leaf, [-1, -35, -8, -48, -3, -46, 0, -39, 4, -48, 8, -45, 1, -35]);      // 잎
    ball(g, bl ? JD.rec : JD.cdk, 0, -26, 3.4); ball(g, '#fff', -1, -27, 1);      // 녹음 불
  });
  g.globalAlpha = 1;
} });
function judy(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'judy', function (c) { var t = tgt(c), s = t.x < c.ux ? -1 : 1; c.dim(T + 1.2).castPose(JD.car).sfx('tap'); c.fx('judy_pen', { x: c.ux, y: c.uy, s: s, tid: t.id, lx: t.x, ly: t.y, sz: big ? 1.6 : 1.4, dur: T + 1.0 }); c.at(0.2, function () { c.sfx('airTap'); }); }, function (c) {
    var t = tgt(c);
    c.boom('airReply').shake(big ? 0.4 : 0.3).stop(big ? 0.07 : 0.05).light(t.x, t.y, 40, JD.wave, 0.7, 0.35);
    c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 44 : 34, w: 4, c: JD.wave, dust: JD.cdk, dur: 0.45 });
    c.burst(t.x, t.y - 0.4, [JD.wave, JD.car, JD.leaf], big ? 14 : 10, { spd: 80, up: 40, life: 0.5, size: 2 });
  });
}
judy('w_judy', false); judy('w_judy_x', true);


var NK = { pop: '#e8304a', pdk: '#7a0a1a', plt: '#ff8aa0', stick: '#e8c88a', sdk: '#a8884a', ice: '#bfe8ff', idk: '#5aa8d8' };

X.kind('nick_pop', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = u01(f / 0.5), sx = p.sx * 16 + 8, sy = p.sy * 16 - 10, px = sx + (t[0] - sx) * q, py = sy + (t[1] - 10 - sy) * q - sin(q * PI) * 36, br = u01((f - 0.5) / 0.35), a = fade(f, 0.82), i;
  if (q < 1) { g.globalAlpha = a; at(g, px, py, V.calmN ? 0.4 : q * 10, [p.sz, p.sz], function () {
    col(g, NK.sdk, [-2, 10, 2, 10, 2, 26, -2, 26]); col(g, NK.stick, [-1.2, 10, 1.2, 10, 1.2, 25, -1.2, 25]);      // 막대
    ball(g, NK.pdk, 0, 0, 13, 12); ball(g, NK.pop, 0, -0.6, 11.6, 10.6); ball(g, NK.plt, -4, -4, 3, 2.4);      // 발바닥
    g.fillStyle = NK.pdk; g.beginPath(); [[-10, -14], [-3.4, -18], [3.4, -18], [10, -14]].forEach(function (v) { disc(g, v[0], v[1], 5, 5.4, 1); }); g.fill(); g.fillStyle = NK.pop; g.beginPath(); [[-10, -14], [-3.4, -18], [3.4, -18], [10, -14]].forEach(function (v) { disc(g, v[0], v[1], 4, 4.4, 1); }); g.fill();      // 발가락 넷
  }); }
  if (br > 0 && br < 1) { g.globalAlpha = 1 - br; [[NK.idk, 1.25], [NK.ice, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2 + hs(i, 2), r = 6 + out(br) * (30 + hs(i, 4) * 20), cx = t[0] + cos(an) * r, cy = t[1] - 10 + sin(an) * r * 0.7 + br * br * 20, z = (4 + hs(i, 6) * 4) * C[1]; pk(g, [cx, cy - z, cx + z * 0.7, cy, cx, cy + z * 0.8, cx - z * 0.6, cy]); } g.fill(); }); g.fillStyle = NK.pop; g.beginPath(); for (i = 0; i < 6; i++) { var an2 = i * 1.05 + 0.4, r2 = 8 + out(br) * 26; disc(g, t[0] + cos(an2) * r2, t[1] - 10 + sin(an2) * r2 * 0.7, 3.4, 3, 1); } g.fill(); }      // 얼음 조각과 빨간 조각
  g.globalAlpha = 1;
} });
function nick(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'nick', function (c) { c.dim(T + 1.0).castPose(NK.pop).pose('back', T, 2).sfx('swoosh'); }, function (c) {
    var t = tgt(c);
    c.fx('nick_pop', { sx: c.ux, sy: c.uy, tid: t.id, lx: t.x, ly: t.y, sz: big ? 1.7 : 1.4, dur: 1.0 });
    c.at(0.48, function () { c.boom('iceBreak').shake(big ? 0.42 : 0.32).stop(0.06).light(t.x, t.y, 44, NK.ice, 0.7, 0.35); c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 42 : 34, w: 4, c: NK.ice, dust: NK.idk, dur: 0.45 }); });
  });
}
nick('w_nick', false); nick('w_nick_x', true);


var EL = { band: '#e8302a', bdk: '#7a0a10', blt: '#ff8a6a', snap: '#ffd23a' };

X.kind('elasti_band', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = pts(V, p.to, -8), i, a = fade(f, 0.85), sy = y - 12, q = out(u01(f / 0.3)), tn = out(u01((f - 0.3) / 0.15)), sn = u01((f - 0.62) / 0.14), z = sn > 0 ? 1 - out(sn) : q, sag = 18 * (1 - tn);
  P.sort(function (A, B) { return Math.atan2(A[1] - sy, A[0] - x) - Math.atan2(B[1] - sy, B[0] - x); });
  var E = P.map(function (pt) { return [x + (pt[0] - x) * z, sy + (pt[1] - sy) * z]; }); if (!E.length) return;
  g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round';
  [[EL.bdk, 5], [EL.band, 3.4], [EL.blt, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath();
    E.forEach(function (e) { g.moveTo(x, sy); g.quadraticCurveTo((x + e[0]) / 2, (sy + e[1]) / 2 + sag, e[0], e[1]); });      // 쓴 이에게서 적마다 (별의 살)
    for (var k = 0; k < E.length; k++) { var A = E[k], B = E[(k + 2) % E.length]; if (E.length < 3) break; g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag * 0.6, B[0], B[1]); }      // 적끼리 하나 건너 이어 별 모양
    g.stroke(); });
  g.lineCap = 'butt'; g.lineJoin = 'miter';
  g.fillStyle = EL.band; g.beginPath(); E.forEach(function (e) { disc(g, e[0], e[1], 4, 3.4, 1); }); g.fill();
  if (sn > 0 && sn < 1) { g.globalAlpha = 1 - sn; g.fillStyle = EL.snap; g.beginPath(); P.forEach(function (pt) { star(g, pt[0], pt[1], 6 + 12 * sn, 6); }); star(g, x, sy, 8 + 14 * sn, 6); g.fill(); }      // 한꺼번에 튕겨 돌아온다
  g.globalAlpha = 1;
} });
function elasti(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'elasti', function (c) { c.dim(1.8).castPose(EL.band).sfx('hf_rubber'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 5);
    c.fx('elasti_band', { x: c.ux, y: c.uy, to: to, dur: 1.2 });
    c.at(0.4, function () { c.sfx('hf_rubber').shake(0.14); });
    c.at(0.75, function () { c.boom(big ? 'slam' : 'punch').shake(big ? 0.38 : 0.28).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [EL.band, EL.snap], 4, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 5); });
  });
}
elasti('w_elasti', false); elasti('w_elasti_x', true);


var QS = { drop: '#bfe8ff', ddk: '#4a8ad8', dlt: '#ffffff', silver: '#e8ecf4', sdk: '#8a94a8', blue: '#6ab8ff' };

X.kind('qs_drops', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = pts(V, p.to, -10), cx = 0, cy = 0, i, a = fade(f, 0.85), fall = u01((f - 0.7) / 0.2), D = [];
  P.forEach(function (q) { cx += q[0]; cy += q[1]; }); var n = max(1, P.length); cx /= n; cy /= n;
  for (i = 0; i < (p.lean ? 8 : 14); i++) { var dx = cx + (hs(i, 2) - 0.5) * 140, dy = cy - 10 + (hs(i, 4) - 0.5) * 70 + fall * fall * 40, r = (2.4 + hs(i, 6) * 2.8) * p.sz; D.push([dx, dy, r]); }
  if (fall < 1) { g.globalAlpha = a * (1 - fall) * 0.9; [[QS.ddk, 1.25], [QS.drop, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); D.forEach(function (d) { var r = d[2] * C[1]; g.moveTo(d[0], d[1] - r * 1.6); g.quadraticCurveTo(d[0] + r, d[1] - r * 0.2, d[0] + r, d[1] + r * 0.2); g.arc(d[0], d[1] + r * 0.2, r, 0, PI); g.quadraticCurveTo(d[0] - r, d[1] - r * 0.2, d[0], d[1] - r * 1.6); g.closePath(); }); g.fill(); }); g.fillStyle = QS.dlt; g.beginPath(); D.forEach(function (d) { disc(g, d[0] - d[2] * 0.35, d[1], d[2] * 0.25, d[2] * 0.35, 1); }); g.fill(); }      // 멈춘 물방울 (빛 한 점)
  else { g.globalAlpha = a; g.fillStyle = QS.drop; g.beginPath(); D.forEach(function (d) { disc(g, d[0], d[1] + 6, d[2] * 1.4, d[2] * 0.4, 1); }); g.fill(); }      // 떨어져 튄 자국
  var Q = [[x, y - 10]].concat(P), q = out(u01((f - 0.1) / 0.45)) * (Q.length - 1), tr = u01((f - 0.55) / 0.3);
  if (Q.length > 1 && tr < 1) { g.globalAlpha = a * (1 - tr); g.lineCap = 'round'; g.lineJoin = 'round'; [[QS.sdk, 8], [QS.silver, 4.6], [QS.dlt, 1.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (var j = 1; j < Q.length; j++) { var z = min(1, q - j + 1); if (z <= 0) break; g.lineTo(Q[j - 1][0] + (Q[j][0] - Q[j - 1][0]) * z, Q[j - 1][1] + (Q[j][1] - Q[j - 1][1]) * z); } g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }      // 은빛 지그재그 줄
  g.globalAlpha = 1;
} });
function qsilver(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'quicksilver', function (c) { c.dim(1.9).castPose(QS.silver).sfx('blink'); if (big) c.wash(QS.ddk, 0.06, 0.7); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 4);
    c.fx('qs_drops', { x: c.ux, y: c.uy, to: to, sz: big ? 1.4 : 1.15, lean: c.lite, dur: 1.4 });
    c.hits(function (x, y, k) { c.at(0.1 + k * 0.1, function () { c.sfx('swoosh'); c.burst(x, y - 0.4, [QS.silver, QS.blue], 4, { spd: 60, up: 20, life: 0.3, size: 2 }); }); }, 4);
    c.at(1.0, function () { c.boom('water').shake(big ? 0.34 : 0.24).stop(0.05); });
  });
}
qsilver('w_quicksilver', false); qsilver('w_quicksilver_x', true);


var DH = { water: '#3a9ad8', wdk: '#1a5a9a', foam: '#e8f6ff', red: '#e8302a' };

X.kind('dash_wake', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.45)), a = fade(f, 0.75), P = p.P, H = along(P, q), i, n = 8, stop = u01((f - 0.42) / 0.45);
  g.globalAlpha = a; [[DH.water, 1.25], [DH.foam, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) { var z = (i + 0.5) / n; if (z > q) break; var F = along(P, z), age = u01((f - z * 0.45) / 0.45), h = (8 + hs(i, 3) * 5) * (1 - age) * p.sz * C[1], nx = -sin(F[2]), ny = cos(F[2]); if (h < 1) continue; for (var s = -1; s <= 1; s += 2) { var bx = F[0] + nx * s * (10 + age * 6), by = F[1] + ny * s * (5 + age * 3); pk(g, [bx - 5 * C[1], by, bx - 3 + nx * s * 4, by - h, bx + nx * s * 2, by - h * 0.55, bx + 3 + nx * s * 5, by - h * 0.9, bx + 5 * C[1], by]); } } g.fill(); });      // 길 양옆으로 갈라져 솟는 흰 물보라 두 줄
  g.globalAlpha = a * (1 - stop * 0.6); g.lineCap = 'round'; g.strokeStyle = DH.red; for (var k = -1; k <= 1; k++) { g.lineWidth = 2.4 - abs(k) * 0.6; g.beginPath(); for (i = 0; i <= 20; i++) { var z2 = i / 20 * q, R = along(P, z2), off = k * 5; g[i ? 'lineTo' : 'moveTo'](R[0] - sin(R[2]) * off, R[1] - 8 + cos(R[2]) * off * 0.6); } g.stroke(); } g.lineCap = 'butt';      // 길 위에 남는 붉은 잔상 줄 셋
  if (stop > 0 && stop < 1) { var E = along(P, 1), R2 = (16 + 40 * out(stop)) * p.sz; g.globalAlpha = a * (1 - stop); [[DH.water, 1.15], [DH.foam, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 9; i++) { var an = PI + E[2] + (i - 4) * 0.28, r = R2 * C[1] * (0.7 + 0.3 * hs(i, 7)), ex = E[0] + cos(an) * r * 0.5, ey = E[1] - 6 + sin(an) * r * 0.3 - r * 0.5 * (1 - abs(i - 4) / 5); pk(g, [E[0] - 4, E[1], ex, ey, E[0] + 4, E[1]]); } g.fill(); }); }      // 끝에서 미끄러지며 멈추는 큰 물보라
  g.globalAlpha = 1;
} });
function dash(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'dash', function (c) { c.o = [c.ux, c.uy]; c.dim(1.5).castPose(DH.water).sfx('zap'); }, function (c) {
    c.fx('dash_wake', { x: c.o[0], y: c.o[1], P: route(c), sz: big ? 1.3 : 1.1, dur: 1.1 });
    c.boom('water').shake(big ? 0.36 : 0.26).stop(0.05);
    c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.burst(x, y, [DH.foam, DH.water], 6, { spd: 60, up: 70, grav: 160, life: 0.5, size: 2 }); c.sfx('mar_splash'); }); }, 6);
  });
}
dash('w_dash', false); dash('w_dash_x', true);


var JS = { rope: '#c89a5a', rdk: '#6a4a24', hat: '#d8302a', hdk: '#7a0a10', note: '#ffd23a', dust: '#c8b898' };

X.kind('jessie_lasso', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sp = u01(f / 0.35), th = out(u01((f - 0.35) / 0.2)), ti = out(u01((f - 0.6) / 0.12)), a = fade(f, 0.82), P = pts(V, p.to, -6), cx = 0, cy = 0, i, rot = V.calmN ? 0 : f * 30;
  P.forEach(function (q) { cx += q[0]; cy += q[1]; }); var n = max(1, P.length); cx = P.length ? cx / n : x + cos(p.a) * p.len; cy = P.length ? cy / n : y + sin(p.a) * p.len;
  var R = (th < 1 ? 26 : 26 + 30 * (P.length > 1 ? 1 : 0.4)) * p.sz * (1 - ti * 0.45), lx = x + (cx - x) * th, ly = y - 30 + (cy - y + 30) * th, ry = th < 1 ? R * 0.35 : R * 0.45;
  g.globalAlpha = a; g.lineCap = 'round'; [[JS.rdk, 5], [JS.rope, 3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo((x + lx) / 2, min(y, ly) - 30, lx - R, ly); g.moveTo(lx + R, ly); g.ellipse(lx, ly, R, ry, 0, 0, PI * 2); g.stroke(); }); g.lineCap = 'butt';      // 밧줄과 올가미
  g.strokeStyle = JS.rdk; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + rot * 0.1; g.moveTo(lx + cos(an) * R - 1.4, ly + sin(an) * ry); g.lineTo(lx + cos(an) * R + 1.4, ly + sin(an) * ry - 1.4); } g.stroke();      // 새끼줄 무늬
  var hq = u01((f - 0.08) / 0.7); if (hq < 1) { var hx = x - 10 + hq * 20, hy = y - 30 - sin(hq * PI) * 50; at(g, hx, hy, V.calmN ? 0 : hq * 8, [1.6, 1.6], function () { col(g, JS.hdk, [-12, 2, 12, 2, 10, 4.6, -10, 4.6]); col(g, JS.hat, [-11, 1, 11, 1, 9, 3.6, -9, 3.6]); col(g, JS.hat, [-6, 1, -5, -7, 0, -9, 5, -7, 6, 1]); col(g, JS.hdk, [-6, -1.6, 6, -1.6, 6, 0.4, -6, 0.4]); }); }      // 튀어 오르는 빨간 모자
  g.globalAlpha = 1;
} });
function jessie(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'jessie', function (c) { c.o = [c.ux, c.uy]; c.dim(1.6).castPose(JS.hat).sfx('chant'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.fx('jessie_lasso', { x: c.o[0], y: c.o[1], a: c.ang, len: c.tiles.length * 16, to: to, sz: big ? 1.3 : 1.1, dur: 1.2 });
    c.boom('cav_gallop').shake(big ? 0.34 : 0.24).stop(0.05);
    c.at(0.72, function () { c.sfx('hf_whip').shake(big ? 0.36 : 0.26); c.hits(function (x, y) { c.burst(x, y - 0.4, [JS.rope, JS.note, JS.dust], 5, { spd: 50, up: 40, life: 0.5, size: 2 }); }, 6); });
  });
}
jessie('w_jessie', false); jessie('w_jessie_x', true);


var SF = { petal: '#ffb8c8', pdk: '#e86a8a', staff: '#a8784a', sdk: '#5a3a1a', jade: '#5ad8a0', jdk: '#1a8a5a', ink: '#2a1a14' };

X.kind('shifu_petals', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = fade(f, 0.7), i, n = p.lean ? 8 : 14;
  [[SF.pdk, 1.3], [SF.petal, 1]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) { var an = i / n * PI * 2 + f * 9 * (i % 2 ? 1 : -1), r = 10 + f * 40 + hs(i, 3) * 10, px = t[0] + cos(an) * r, py = t[1] - 10 + sin(an) * r * 0.55, z = 4 * C[1], b = an + PI / 2; g.moveTo(px - cos(b) * z, py - sin(b) * z); g.quadraticCurveTo(px - sin(b) * z * 0.7, py + cos(b) * z * 0.7, px + cos(b) * z, py + sin(b) * z); g.quadraticCurveTo(px + sin(b) * z * 0.7, py - cos(b) * z * 0.7, px - cos(b) * z, py - sin(b) * z); g.closePath(); } g.fill(); });      // 꽃잎
  g.globalAlpha = 1;
} });
X.kind('shifu_staff', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = out(u01(f / 0.15)), a = fade(f, 0.6), rg = u01((f - 0.15) / 0.5), an = -PI / 2 - p.s * (1 - q) * 1.2, ex = t[0], ey = t[1] - 4, L = 70 * p.sz;
  g.globalAlpha = a; at(g, ex, ey, an + PI, 1, function () { col(g, SF.sdk, [-L, -3.6, 0, -2.6, 0, 2.6, -L, 3.6]); col(g, SF.staff, [-L, -2.4, 0, -1.6, 0, 1.6, -L, 2.4]); col(g, SF.sdk, [-L - 6, -5, -L + 4, -5, -L + 4, 5, -L - 6, 5]); g.fillStyle = SF.ink; g.fillRect(-L * 0.4, -3, 2, 6); g.fillRect(-L * 0.6, -3, 2, 6); });      // 긴 나무 지팡이 (끝이 아래로)
  if (rg > 0 && rg < 1) { g.globalAlpha = 1 - rg; g.strokeStyle = SF.jade; g.lineWidth = 6 * (1 - rg) + 1; g.beginPath(); g.ellipse(ex, ey + 4, 10 + rg * 60 * p.sz, (10 + rg * 60 * p.sz) * 0.4, 0, 0, PI * 2); g.stroke(); g.strokeStyle = SF.jdk; g.lineWidth = 2; g.beginPath(); g.ellipse(ex, ey + 4, 6 + rg * 40 * p.sz, (6 + rg * 40 * p.sz) * 0.4, 0, 0, PI * 2); g.stroke(); }      // 옥빛 고리
  g.globalAlpha = 1;
} });
function shifu(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'shifu', function (c) { c.dim(B[4] + 0.9).castPose(SF.jade).pose('hop', 0.1, 4).sfx('leap'); var t = tgt(c); c.fx('shifu_petals', { tid: t.id, lx: t.x, ly: t.y, lean: c.lite, dur: B[4] + 0.6 }); }, function (c, i) {
    var t = tgt(c), last = i === B.length - 1;
    if (!last) { c.sfx('kick').shake(0.16).stop(0.02); c.burst(t.x, t.y - 0.6, [SF.petal, SF.pdk], 4, { spd: 70, up: 30, life: 0.35, size: 2 }); c.fx('shock', { x: t.x, y: t.y, r0: 2, r: 14 + i * 4, w: 2, c: SF.petal, dust: SF.pdk, dur: 0.25 }); return; }
    c.fx('shifu_staff', { tid: t.id, lx: t.x, ly: t.y, s: t.x >= c.ux ? 1 : -1, sz: big ? 1.3 : 1.1, dur: 0.9 });
    c.at(0.12, function () { c.boom('mon_judge').shake(big ? 0.44 : 0.34).stop(big ? 0.09 : 0.07).light(t.x, t.y, 50, SF.jade, 0.7, 0.4); c.burst(t.x, t.y - 0.4, [SF.jade, SF.petal, SF.staff], big ? 16 : 10, { spd: 90, up: 50, life: 0.5, size: 3 }); c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 30 : 24, n: 8, c: SF.jdk, dur: 2 }); });
  });
}
shifu('w_shifu', false); shifu('w_shifu_x', true);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리

function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function pals(c, n) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (Q.length < n && w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side === c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q; }      // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리



var SS = { ink: '#1c2014', tree: '#1c3820', treeL: '#3c7038', bow: '#8c5428', bowL: '#c88c48', str: '#f4ecd0', fl: '#e8503c', steel: '#dce4e8', green: '#a8e070', beast: '#241c18', rim: '#f0b060', pot: '#c89450', potL: '#f8e8a8', steam: '#ffffff' };
X.kind('ss_wood', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤로 쑥쑥 솟는 전나무 그림자들
  var a = min(1, f * 7) * min(1, (1 - f) * 4), i, n = p.n; for (i = 0; i < n; i++) { var o = X.ease(sg(f, i % 3 * 0.03,0.18 + i % 3 * 0.03)), X1 = x + (i - (n - 1) / 2) * 26 + hs(i, 3) * 8, h = (58 + hs(i, 5) * 34) * o, w = 15 + hs(i, 7) * 6, Y1 = y - 14 - (i % 2) * 7, j; g.globalAlpha = a * (i % 2 ? 0.6 : 0.85); g.fillStyle = SS.ink; g.fillRect(X1 - 2.4, Y1 - 8,4.8,10); for (j = 0; j < 3; j++) poly(g, i % 2 ? SS.tree : SS.treeL, [[X1 - w * (1 - j * 0.24), Y1 - 5 - h * j * 0.26],[X1, Y1 - h * (0.52 + j * 0.24)],[X1 + w * (1 - j * 0.24), Y1 - 5 - h * j * 0.26],[X1 + w * 0.3, Y1 - 1 - h * j * 0.26 - 5],[X1 - w * 0.3, Y1 - 1 - h * j * 0.26 - 5]]); } g.globalAlpha = 1;
} });
X.kind('ss_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손때 묻은 나무 활. 화살 셋을 한 번에 먹여, 두 번 튕긴다
  var el = f * p.dur, a = min(1, f * 14) * min(1, (1 - f) * 6), dr = 1, sh = 9; p.ts.forEach(function (t, i) { if (el >= t) { dr = i < p.ts.length - 1 ? X.ease(sg(el, t + 0.1, p.ts[i + 1] - 0.04)) : 0; sh = el - t; } }); var vb = V.calmN || dr > 0.05 ? 0 : sin(sh * 90) * 5 * max(0,1 - sh * 5), z = 20 * dr - vb; U.frame(g, x, y - 22, p.a, function () { g.scale(p.sz, p.sz); g.globalAlpha = a; var i, C = [[-12 - dr * 5,-45 + dr * 5],[-2,-37],[8,-20],[6,-7],[6,7],[8,20],[-2,37],[-12 - dr * 5,45 - dr * 5]]; bf(g, SS.str, [C[0],[-12 - dr * 5 - z, 0]], 1); bf(g, SS.str, [C[7],[-12 - dr * 5 - z, 0]], 1); bf(g, SS.ink, C, function (v) { return 5.6 - Math.abs(v - 0.5) * 6; }); bf(g, SS.bow, C, function (v) { return 4 - Math.abs(v - 0.5) * 5; }); bf(g, SS.bowL, [[-1,-35],[6,-20],[4.6,-7]], 1); pk(g, SS.ink, SS.fl, [[2,-7],[10,-7],[10,7],[2,7]], 2); if (dr > 0.3) for (i = -1; i <= 1; i++) { g.save(); g.translate(-14 - z, 0); g.rotate(i * 0.13); arrow(g, 52); g.restore(); } }); g.globalAlpha = 1;
} });
function arrow(g, l) { bf(g, SS.ink, [[0,0],[l, 0]], 1.9); bf(g, SS.bowL, [[0,0],[l, 0]], 0.9); pk(g, SS.ink, SS.steel, [[l - 2,-3.6],[l + 8,0],[l - 2,3.6]], 1.6); pk(g, SS.ink, SS.fl, [[-2,-4],[8,-1],[8,1],[-2,4],[1,0]], 1.5); }
X.kind('ss_hit', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아와 꽂혀 떠는 화살
  var q = U.follow(V, p), el = f * p.dur, u = min(1, el / 0.07), a = min(1, (1 - f) * 5), D = (1 - u) * 80; U.frame(g, q[0] + p.jx - cos(p.a) * (D + 30), q[1] - 5 + p.jy - sin(p.a) * (D + 30), p.a, function () { if (u < 1) { g.globalAlpha = 0.7; g.fillStyle = SS.green; U.lens(g, -60,20,3); g.fill(); } else if (!V.calmN) { g.translate(30,0); g.rotate(sin(el * 100) * 0.12 * max(0,1 - el * 4)); g.translate(-30,0); } g.globalAlpha = a; arrow(g, 26); }); g.globalAlpha = 1;
} });
X.kind('ss_beast', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 굶주린 멧짐승의 그림자가 숲에서 튀어나와 들이받고 지나간다
  var el = f * p.dur, u = X.ease(min(1, f * 1.15)), a = min(1, f * 7) * min(1, (1 - f) * 4), ph = V.calmN ? 0.6 : el * 24, z = sin(ph), s = p.s; put(g, x + s * (u * 190 - 105), y + 6 - Math.abs(cos(ph)) * 7, s * p.sz, p.sz, cos(ph) * 0.06, function () { g.globalAlpha = a; sil(g, [['p', [[-42,-14],[-34,-30],[-10,-38],[12,-35],[28,-26],[44,-13],[42,-7],[26,-8],[8,-5],[-30,-6]]],['p', [[8,-34],[10,-48],[20,-31]]],['p', [[-26,-32],[-22,-42],[-16,-35],[-11,-45],[-6,-36],[-1,-45],[6,-34]]],['l', [[-28,-10],[-34 - z * 11,2],[-32 - z * 16,9]], 4],['l', [[-20,-9],[-18 + z * 11,2],[-18 + z * 16,9]], 4],['l', [[10,-9],[8 + z * 12,2],[10 + z * 17,9]], 3.6],['l', [[18,-10],[20 - z * 12,1],[22 - z * 16,8]], 3.6]], SS.beast, SS.rim, 1.6); pk(g, SS.ink, SS.str, [[33,-11],[41,-14],[44,-26],[36,-17]], 1.6); poly(g, SS.fl, [[21,-26],[28,-22],[21,-21.6]]); }); g.globalAlpha = 1;
} });
X.kind('ss_potato', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 툭 떨어져 반으로 갈라지는, 김이 모락모락 나는 찐 감자
  var el = f * p.dur, u = sg(el, 0, p.go), q = X.ease(sg(el, p.go + 0.03, p.go + 0.2)), a = min(1, f * 9) * min(1, (1 - f) * 5), sq = u >= 1 ? 1 - 0.2 * sin(PI * sg(el, p.go, p.go + 0.15)) : 1, i; put(g, x, y + 4 - (1 - u * u) * 110, p.sz / sq, p.sz * sq, (1 - u) * 1.6, function () { g.globalAlpha = a; for (i = -1; i <= 1; i += 2) { g.save(); g.translate(i * q * 13,0); g.rotate(i * q * 0.42); g.beginPath(); g.moveTo(0,-31); g.bezierCurveTo(i * 28,-34, i * 34,1,0,1); g.closePath(); g.lineWidth = 3; g.strokeStyle = SS.ink; g.stroke(); g.fillStyle = SS.pot; g.fill(); [[13,-24],[20,-14],[10,-7]].forEach(function (m) { disc(g, '#8c5c2c', i * m[0], m[1], 1.5,1); }); if (q) { dk(g, SS.ink, SS.potL, -i * 1,-15,5 * q + 1,15,2); disc(g, W, -i * 1,-18,2.4 * q, 8); } g.restore(); } if (q) for (i = 0; i < 4; i++) { var v = V.calmN ? 0.4 : (el * 0.9 + i * 0.27) % 1, P = [], j; for (j = 0; j <= 6; j++) P.push([(i - 1.5) * 8 + sin(j * 1.1 + el * 5 + i) * 4,-30 - v * 26 - j * 4.4]); g.globalAlpha = a * q * 0.7 * (1 - v); bf(g, SS.steam, P, function (m) { return 3 * sin(PI * m) + 0.4; }); } }); g.globalAlpha = 1;
} });
function sashaf(sid, big) {
  reg(sid, 'sasha', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, M = mid(marks(c), c), a = Math.atan2(M[1] - o[1] + 1.2, M[0] - o[0]); c.sa = a; c.dim(big ? 1.7 : 1.2).castPose(SS.green).fx('ss_wood', { x: (o[0] + M[0]) / 2, y: o[1] - 0.6, n: c.lite ? 5 : 9, dur: big ? 1.5 : 1.15 }); c.fx('ss_bow', { x: o[0] + s * 0.4, y: o[1], a: a, ts: [0.1,0.4], sz: big ? 1 : 0.92, dur: 0.85 }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c), s = c.s0; c.sfx('arrow').shake(0.14); Q.slice(0,6).forEach(function (q, j) { c.fx('ss_hit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: s > 0 ? 0.5 + i * 0.4 : PI - 0.5 - i * 0.4, jx: i ? 3 : -3, jy: j % 2 * 2, dur: 0.75 - i * 0.12 }); c.burst(q[0], q[1],[SS.green, SS.str], 3, { spd: 90, up: 40, life: 0.35, size: 1.9 }); }); if (!last) return;
      c.boom('slash').shake(0.24).stop(0.05).flash(SS.green, 0.05).light(M[0], M[1], 40, SS.green, 0.6,0.35); bits(c, M[0], M[1],[SS.treeL, SS.green, SS.bowL], 10, { spd: 90, up: 70, grav: 60, life: 0.8, size: 2.5 }); if (!big) { c.fx('crack', { x: M[0], y: M[1] + 0.3, r: 26, n: 7, c: SS.green, dur: 2 }); return; }
      c.at(0.1, function () { c.sfx('curse').fx('ss_beast', { x: M[0], y: M[1], s: s, sz: 1.25, dur: 0.62 }); }); c.at(0.38, function () { c.boom('slam').shake(0.42).stop(0.09).flash(SS.rim, 0.08).wash(SS.rim, 0.08,0.7).light(M[0], M[1], 44, SS.rim, 0.7,0.4).fx('crack', { x: M[0], y: M[1] + 0.3, r: 44, n: 11, c: SS.rim, dur: 2.4 }); Q.slice(0,6).forEach(function (q) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: s > 0 ? -0.5 : PI + 0.5, len: 44, w: 4, core: W, c: SS.rim, dur: 0.3 }); }); bits(c, M[0], M[1],[SS.beast, SS.rim, SS.bow], 18, { spd: 150, up: 90, grav: 180, life: 0.65, size: 2.8 }); }); c.at(0.6, function () { c.fx('ss_potato', { x: M[0], y: M[1], sz: 0.92, go: 0.26, dur: 1.25 }); }); c.at(0.86, function () { c.sfx('coinLand').shake(0.12); });
    } });
}


var AS = { ink: '#0c1018', night: '#14203c', sky: '#2c4270', bld: '#0a1020', win: '#ffdc80', ring: '#48546c', ringL: '#8c9cb8', red: '#ff3c3c', sil: '#c8d4e4', silL: '#ffffff', silD: '#6c7c98', moon: '#fff4cc', brass: '#e0a848' };
X.kind('as_scope', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 조준경 속의 밤 도시. 겨눔 금이 숨결 따라 흔들리다 멎고, 쏘는 순간 튀어 오른다
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), st = 1 - X.ease(sg(el, 0.1, p.go - 0.2)), r = p.r * (1.25 - 0.25 * X.ease(sg(el, 0,0.2))), rec = sg(el, p.go, p.go + 0.05) * (1 - sg(el, p.go + 0.05, p.go + 0.3)), dx = V.calmN ? 0 : sin(el * 5) * 12 * st, dy = V.calmN ? 0 : cos(el * 6.4) * 9 * st, i; put(g, x, y - rec * 16,1,1, rec * -0.05, function () { g.globalAlpha = a; disc(g, AS.ink, 0,0, r + 8); disc(g, AS.ring, 0,0, r + 5.6); g.strokeStyle = AS.ringL; g.lineWidth = 1.8; g.beginPath(); g.arc(0,0, r + 4.4, PI * 1.05, PI * 1.6); g.stroke(); g.save(); ell(g, 0,0, r, r); g.clip(); g.fillStyle = AS.night; g.fillRect(-r, -r, r * 2, r * 2); g.fillStyle = AS.sky; g.fillRect(-r, r * 0.05, r * 2, r); g.translate(-dx, -dy); disc(g, AS.moon, r * 0.42, -r * 0.42, r * 0.24); disc(g, '#e8d8a0', r * 0.36, -r * 0.46, r * 0.05); for (i = 0; i < 9; i++) { var w = r * 0.3, X1 = -r * 1.3 + i * w, h = r * (0.35 + hs(i, 3) * 0.55); g.fillStyle = AS.bld; g.fillRect(X1, r * 0.72 - h, w * 0.92, r + h); g.fillStyle = AS.win; for (var j = 0; j < 5; j++) if (hs(i * 7 + j, 5) > 0.42) g.fillRect(X1 + 2 + (j % 2) * w * 0.4, r * 0.8 - h + j * r * 0.12,2.6,3); } g.restore(); g.save(); ell(g, 0,0, r, r); g.clip(); g.strokeStyle = AS.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(-r, 0); g.lineTo(-r * 0.2,0); g.moveTo(r * 0.2,0); g.lineTo(r, 0); g.moveTo(0, r * 0.2); g.lineTo(0, r); g.moveTo(0, -r); g.lineTo(0, -r * 0.2); g.stroke(); g.strokeStyle = AS.red; g.lineWidth = 1.5; g.stroke(); g.beginPath(); for (i = 1; i < 5; i++) { g.moveTo(-3.4, r * (0.2 + i * 0.14)); g.lineTo(3.4, r * (0.2 + i * 0.14)); } g.stroke(); ell(g, 0,0, r * (0.16 + st * 0.3), r * (0.16 + st * 0.3)); g.stroke(); disc(g, AS.red, 0,0,1.7 + (1 - st) * 1.2); g.globalAlpha = a * 0.16; poly(g, W, [[-r, -r * 0.5],[-r * 0.2, -r],[r * 0.2, -r],[-r, r * 0.2]]); g.restore(); }); g.globalAlpha = 1;
} });
X.kind('as_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 본 은빛 탄환. 나선 자국을 두르고 공기를 밀며 온다
  var q = U.follow(V, p), u = min(1, f * p.dur / p.go), z = u * u * 0.4 + u * 0.6, tx = q[0], ty = q[1] - 6, X1 = x + (tx - x) * z, Y1 = y + (ty - y) * z - (p.arc || 0) * sin(PI * z), b = Math.atan2(ty - y - (p.arc || 0) * PI * cos(PI * z), tx - x), a = min(1, f * 12) * (1 - sg(f, p.go / p.dur, 1)), i, k = V.calmN ? 0 : f * p.dur * 24, h = p.sz * (0.7 + 0.5 * z); U.frame(g, X1, Y1, b, function () { g.scale(h, h); g.globalAlpha = a * 0.55; bf(g, AS.silD, [[-120 * u, 0],[-20,0]], function (v) { return 7 * v; }); g.globalAlpha = a; g.strokeStyle = AS.silL; g.lineWidth = 1.6; for (i = 0; i < 4; i++) { var v = i / 4; g.globalAlpha = a * (1 - v); ell(g, -26 - i * 19,0,4 + i * 2,9 + i * 4.6); g.stroke(); } g.globalAlpha = a; for (i = -1; i <= 1; i += 2) bf(g, AS.silL, [[27, i * 2],[14, i * 13],[-18, i * 24]], function (v) { return 1.8 * (1 - v); }); g.beginPath(); g.moveTo(-20,-7.6); g.lineTo(2,-7.6); g.quadraticCurveTo(18,-6,25,0); g.quadraticCurveTo(18,6,2,7.6); g.lineTo(-20,7.6); g.closePath(); g.lineWidth = 3; g.strokeStyle = AS.ink; g.stroke(); g.fillStyle = AS.sil; g.fill(); poly(g, AS.silL, [[-19,-6],[2,-6],[15,-3.4],[2,-2.8],[-19,-2.8]]); poly(g, AS.silD, [[-19,3.4],[4,3.4],[16,2.6],[3,6.8],[-19,6.8]]); g.strokeStyle = AS.ink; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 3; i++) { var m = -16 + ((i * 7 + k * 3) % 21); g.moveTo(m, -7); g.lineTo(m + 5,7); } g.stroke(); poly(g, AS.brass, [[-20,-7],[-17,-7],[-17,7],[-20,7]]); }); g.globalAlpha = 1;
} });
X.kind('as_hole', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 유리가 깨지듯 퍼지는 금과, 뒤로 뿜는 은빛 꼬리
  var q = U.follow(V, p), o = out(f * 4), a = 1 - sg(f, 0.5,1), i, r = p.r; x = q[0]; y = q[1] - 6; U.frame(g, x, y, p.a, function () { g.globalAlpha = a; [[AS.silD, 1],[AS.silL, 0.55]].forEach(function (m) { pts(g, [[-4,-3],[r * 0.7 * o, -13 * m[1]],[r * 1.5 * o, -4 * m[1]],[r * 1.9 * o, 0],[r * 1.5 * o, 4 * m[1]],[r * 0.7 * o, 13 * m[1]],[-4,3]]); g.fillStyle = m[0]; g.fill(); }); }); g.strokeStyle = AS.silL; g.lineWidth = 1.8 * a + 0.3; g.beginPath(); for (i = 0; i < 11; i++) { var b = i * PI * 2 / 11 + 0.2, l = r * (0.7 + hs(i, 3) * 0.5) * o, c2 = b + (hs(i, 4) - 0.5) * 0.4; g.moveTo(x + cos(b) * 5, y + sin(b) * 5); g.lineTo(x + cos(c2) * l * 0.55, y + sin(c2) * l * 0.5); g.lineTo(x + cos(b) * l, y + sin(b) * l * 0.9); if (i % 2) { g.moveTo(x + cos(b) * l * 0.5, y + sin(b) * l * 0.46); g.lineTo(x + cos(b + 0.57) * l * 0.5, y + sin(b + 0.57) * l * 0.46); } } g.stroke(); disc(g, AS.ink, x, y, 5); g.strokeStyle = AS.red; g.lineWidth = 2; ell(g, x, y, 7 + o * r * 0.5,7 + o * r * 0.46); g.stroke(); g.globalAlpha = 1;
} });
X.kind('as_moon', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 멀리 걸린 큰 달과 높은 탑 위의 작은 불빛
  var a = min(1, f * 5) * min(1, (1 - f) * 5), r = p.r, i; g.globalAlpha = a * 0.2; disc(g, AS.moon, x, y, r * 1.3); g.globalAlpha = a * 0.94; disc(g, AS.moon, x, y, r); [[-0.4,-0.2,0.16],[0.3,0.3,0.2],[0.1,-0.5,0.1],[-0.2,0.44,0.09]].forEach(function (m) { disc(g, '#e8dca8', x + r * m[0], y + r * m[1], r * m[2]); }); g.globalAlpha = a; for (i = 0; i < 7; i++) { g.fillStyle = AS.bld; var h = 14 + hs(i, 3) * 22 + (i === 1 ? 20 : 0); g.fillRect(x - 58 + i * 17, y + r + 6 - h, 14, h); } var t = sg(f * p.dur, p.go - 0.05, p.go + 0.2); if (t && t < 1) { g.globalAlpha = 1 - t; star4(g, W, x - 34, y + r - 44,6 + 16 * (1 - t)); } g.globalAlpha = 1;
} });
function akaif(sid, big) {
  var T = big ? 1.24 : 0.9;
  U.combo(sid, { beats: [T], w: [1], k: 1, desc: big ? '달 너머 먼 곳에서 숨을 멎고 쏜다. 2~9칸의 적에게 320%. 12초 동안 표식(+30%)과 공격 −40%, 게이지를 50 깎는다. 둘레 2칸 아군의 방어 +20% (12초). 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' : '숨을 멎고 겨눈 뒤, 2~9칸 밖의 적을 저격한다. 260%, 12초 동안 표식(받는 피해 +25%), 10초 동안 공격 −30%, 게이지를 40 깎는다. 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' });
  reg(sid, 'akai', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, q = marks(c)[0] || [c.cx, c.cy, null], sh = big ? 0.86 : 0.7; c.dim(big ? 1.9 : 1.4).castPose(AS.sil).sfx('ready'); c.fx('as_scope', { x: q[0], y: q[1] - 0.4, r: big ? 36 : 34, go: sh, dur: sh + 0.1 }); if (big) c.fx('as_moon', { x: o[0] - s * 0.6, y: o[1] - 4.5, r: 27, go: sh, dur: 1.6 }); c.at(sh - 0.16, function () { c.sfx('tellTick'); }); c.at(sh, function () { q = marks(c)[0] || q; c.boom('thunder').shake(0.16).fx('as_shot', { x: o[0] - s * (big ? 2.7 : 0), y: o[1] - (big ? 6 : 1.2), tid: q[2], lx: q[0], ly: q[1], sz: big ? 1.15 : 0.95, go: T - sh, dur: T - sh + 0.06 }); }); },
    beat: function (c) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1], a = big ? Math.atan2(y - c.o[1] + 6, x - c.o[0] + c.s0 * 2.7) : c.a0; c.boom('boom').sfx('iceBreak').shake(big ? 0.45 : 0.34).stop(big ? 0.1 : 0.09).flash(W, big ? 0.1 : 0.07).light(x, y, 46, AS.sil, 0.85,0.5).fx('as_hole', { x: x, y: y, tid: q[2], lx: x, ly: y, a: a, r: big ? 48 : 36, dur: big ? 0.9 : 0.75 }); if (big) c.wash(AS.sky, 0.1,0.8); c.fx('crack', { x: x, y: y + 0.3, r: big ? 42 : 30, n: 9, c: AS.sil, dur: 2.3 }); bits(c, x, y, [AS.silL, AS.sil, AS.silD], big ? 18 : 12, { spd: 170, up: 50, grav: 150, life: 0.5, size: 2.2 });
    } });
}


var KM = { ink: '#28040c', red: '#d81c34', deep: '#7c0818', lit: '#ff6470', pale: '#ffd0d0', skin: '#f0d0b0', robe: '#2c3454', robeL: '#4c5884' };
X.kind('km_jet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 점에서 가늘게 뻗어 줄 끝까지 꿰뚫는 피. 가장자리에 방울이 맺혀 튄다
  var el = f * p.dur, o = out(f * 7), z = 1 - sg(f, 0.5,1), D = p.D * o, k = kn(V, el, 24), i, w = p.w; U.frame(g, x, y - 12, p.a, function () { function body(m) { var A = [], B = [], j, n = 18; for (j = 0; j <= n; j++) { var v = j / n, h = w * z * m * (0.55 + 0.45 * hs(j + k, 3)) * (j === n ? 0 : 1) * (0.6 + 0.4 * sin(PI * min(1, v * 3) / 2)); A.push([10 + (D - 10) * v, -h]); B.unshift([10 + (D - 10) * v, h]); } return A.concat(B); } g.globalAlpha = 1; pk(g, KM.ink, KM.deep, body(1.25), 3); pts(g, body(0.9)); g.fillStyle = KM.red; g.fill(); pts(g, body(0.36)); g.fillStyle = KM.pale; g.fill(); pk(g, KM.ink, KM.red, [[D - 6, -w * 1.9 * z],[D + 22,0],[D - 6, w * 1.9 * z],[D + 2,0]], 2.4); for (i = 0; i < p.n; i++) { var u = sg(f, 0.06 + hs(i, 2) * 0.1,0.7 + hs(i, 4) * 0.3), s = i % 2 ? 1 : -1; if (!u || u >= 1) continue; var X1 = p.D * (0.08 + 0.9 * hs(i, 6)); g.globalAlpha = 1 - u; g.save(); g.translate(X1 + u * 26, s * (w + u * (12 + hs(i, 7) * 22))); g.rotate(s * (0.5 + u)); g.fillStyle = KM.ink; U.lens(g, -7,9,4.2); g.fill(); g.fillStyle = i % 3 ? KM.red : KM.lit; U.lens(g, -6,7,2.9); g.fill(); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('km_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 넓은 소매, 맞댄 두 손과 그 사이에 뭉친 피 구슬
  var el = f * p.dur, a = min(1, f * 16) * min(1, (1 - f) * 6), kick = 1 - sg(el, 0,0.2), i; U.frame(g, x, y - 12, p.a, function () { if (cos(p.a) < 0) g.scale(1,-1); g.scale(p.sz, p.sz); g.translate(-kick * 8,0); g.globalAlpha = a; for (i = -1; i <= 1; i += 2) { pk(g, KM.ink, KM.robe, [[-14, i * 5],[-34, i * 6],[-46, i * 14],[-42, i * 30],[-22, i * 24],[-12, i * 13]], 2.8); poly(g, KM.robeL, [[-16, i * 7],[-34, i * 8],[-42, i * 14],[-20, i * 12]]); pk(g, KM.ink, KM.skin, [[-15, i * 4],[-15, i * 12],[-4, i * 14],[10, i * 9],[16, i * 5],[10, i * 3],[-3, i * 5]], 2.6); lim(g, KM.ink, KM.skin, [[-6, i * 11],[2, i * 15],[8, i * 15]], 2.4); } dk(g, KM.ink, KM.red, 8,0,6 + kick * 7,5 + kick * 6,2.6); disc(g, KM.pale, 6,-2,2 + kick * 2,1.6 + kick * 2); }); g.globalAlpha = 1;
} });
X.kind('km_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 흩어진 핏방울이 다시 모여 큰 활과 화살이 된다. 팽팽히 당겼다 놓는다
  var el = f * p.dur, u = X.ease(sg(el, 0,0.24)), dr = X.ease(sg(el, 0.16, p.go - 0.05)), rl = sg(el, p.go - 0.03, p.go), a = min(1, (1 - f) * 6), i, z = 30 * dr * (1 - rl), tr = V.calmN || rl ? 0 : sin(el * 80) * dr * 0.8; U.frame(g, x, y - 14, p.a, function () { g.scale(p.sz, p.sz); g.translate(tr, 0); for (i = 0; i < p.n; i++) { var v = X.ease(sg(el, i % 4 * 0.03,0.24 + i % 4 * 0.03)), yy = (i / (p.n - 1) - 0.5) * 96, d = (1 - v) * (50 + hs(i, 3) * 40), b = hs(i, 5) * PI * 2; if (v < 1) disc(g, i % 2 ? KM.red : KM.deep, -14 + cos(b) * d, yy + sin(b) * d, 4.4); } g.globalAlpha = a * u; var C = [[-20 - dr * 8,-50 + dr * 6],[-6,-40],[6,-22],[3,0],[6,22],[-6,40],[-20 - dr * 8,50 - dr * 6]]; bf(g, KM.lit, [C[0],[-20 - dr * 8 - z, 0]], 1); bf(g, KM.lit, [C[6],[-20 - dr * 8 - z, 0]], 1); bf(g, KM.ink, C, function (v) { return 7.4 - Math.abs(v - 0.5) * 8; }); bf(g, KM.red, C, function (v) { return 5.2 - Math.abs(v - 0.5) * 7; }); bf(g, KM.pale, [[-4,-37],[6,-22],[4,-6]], 1.2); [-34,-12,12,34].forEach(function (q, i) { var w = V.calmN ? 0.5 : (el * 1.8 + i * 0.3) % 1; g.globalAlpha = a * u * (1 - w); disc(g, KM.red, 2 - Math.abs(q) * 0.2, q + w * 22,2.6 * (1 - w) + 0.6); }); if (!rl) { g.globalAlpha = a * u; g.translate(-24 - z, 0); bf(g, KM.ink, [[0,0],[70,0]], 4.4); bf(g, KM.red, [[0,0],[70,0]], 2.8); bf(g, KM.pale, [[4,-0.6],[68,-0.6]], 0.8); pk(g, KM.ink, KM.lit, [[62,-9],[88,0],[62,9],[68,0]], 2.6); pk(g, KM.ink, KM.deep, [[-6,-8],[12,-2],[12,2],[-6,8],[0,0]], 2.2); } }); g.globalAlpha = 1;
} });
function kamof(sid, big) {
  reg(sid, 'kamo', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1.2).castPose(KM.lit); },
    beat: function (c) {
      var o = c.o, a = c.a0, L = 10 * 16 + 6; function pierce(w, r) { marks(c).slice(0,6).forEach(function (q) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: a + PI / 2, len: r, w: 3, core: KM.pale, c: KM.red, dur: 0.3 }); c.burst(q[0], q[1],[KM.red, KM.deep], 4, { spd: 100, up: 50, grav: 190, life: 0.5, size: 2.3 }); }); }
      c.boom('water').sfx('slash').shake(0.26).stop(0.06).flash(KM.lit, 0.06).light(o[0] + cos(a) * 3, o[1] + sin(a) * 3,44, KM.red, 0.7,0.4).fx('km_jet', { x: o[0], y: o[1], a: a, D: L, w: big ? 3.6 : 5.4, n: c.lite ? 6 : big ? 10 : 18, dur: big ? 0.5 : 0.8 }); c.fx('km_hand', { x: o[0], y: o[1], a: a, sz: 0.94, dur: big ? 0.46 : 0.95 }); pierce(3,30); c.fx('uf_scar', { x: o[0], y: o[1] + 0.3, a: a, len: L, w: 2, c: KM.deep, c2: KM.red, grow: 0.12, dur: 2 }); if (!big) return;
      c.at(0.36, function () { c.sfx('water').fx('km_bow', { x: o[0] + cos(a) * 0.6, y: o[1] + sin(a) * 0.6, a: a, sz: 1.02, n: c.lite ? 8 : 18, go: 0.64, dur: 0.92 }); }); c.at(0.62, function () { c.sfx('charge'); }); c.at(1, function () { c.boom('boom').sfx('arrow').shake(0.46).stop(0.09).flash(KM.pale, 0.1).wash(KM.red, 0.1,0.8).light(o[0] + cos(a) * 4, o[1] + sin(a) * 4,48, KM.lit, 0.85,0.5).fx('km_jet', { x: o[0], y: o[1], a: a, D: L, w: 9.6, n: c.lite ? 8 : 26, dur: 0.95 }); pierce(5,54); c.fx('uf_scar', { x: o[0], y: o[1] + 0.3, a: a, len: L, w: 4.6, c: KM.deep, c2: KM.lit, grow: 0.1, dur: 2.3 }); });
    } });
}


var TT = { ink: '#241c18', paper: '#f8ecc8', paperD: '#d4bc84', rod: '#a83430', rodL: '#e06850', gold: '#ffc84c', steel: '#d4dce8', steelD: '#7c88a0', wood: '#8c5830', seal: '#c43838', fire: '#ff8430', hot: '#fff0b0', smoke: '#5c5458' };
X.kind('tt_roll', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에 놓인 두 두루마리에서 종이 띠가 서로 감기며 하늘로 오른다
  var el = f * p.dur, u = X.ease(sg(f, 0.02,0.34)), a = min(1, f * 9) * min(1, (1 - f) * 5), n = 34, i, k, R = [], ph = V.calmN ? 0 : el * 4.4; for (k = 0; k < 2; k++) for (i = 0; i < n; i++) { var v = i / n * u, v2 = (i + 1) / n * u, F = function (v) { var b = v * 9 + k * PI + ph; return [x + cos(b) * (8 + v * p.r), y - 2 - v * p.h, sin(b)]; }; R.push([F(v), F(v2), k, i]); } R.sort(function (m, q) { return m[0][2] - q[0][2]; }); g.globalAlpha = a; R.forEach(function (m) { var A = m[0], B = m[1], w = 7.6, fr = A[2] > 0; poly(g, TT.ink, [[A[0], A[1] - w - 1.6],[B[0], B[1] - w - 1.6],[B[0], B[1] + w + 1.6],[A[0], A[1] + w + 1.6]]); poly(g, fr ? TT.paper : TT.paperD, [[A[0], A[1] - w],[B[0], B[1] - w],[B[0], B[1] + w],[A[0], A[1] + w]]); if (m[3] % 4 === 0 && fr) disc(g, m[2] ? TT.seal : TT.gold, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2,1.8,3); }); for (k = -1; k <= 1; k += 2) { pk(g, TT.ink, TT.paper, [[x + k * 18 - 12, y - 1],[x + k * 18 + 12, y - 1],[x + k * 18 + 12, y + 10],[x + k * 18 - 12, y + 10]], 2.6); [-1,1].forEach(function (s) { pk(g, TT.ink, TT.rod, [[x + k * 18 + s * 12 - 2.6, y - 4],[x + k * 18 + s * 12 + 2.6, y - 4],[x + k * 18 + s * 12 + 2.6, y + 13],[x + k * 18 + s * 12 - 2.6, y + 13]], 2.2); }); } g.globalAlpha = 1;
} });
function tool(g, i) {      // 무기 여섯 가지. 끝이 +x
  if (i === 0) { pk(g, TT.ink, TT.steel, [[4,-4.6],[20,0],[4,4.6],[0,0]], 2); bf(g, TT.ink, [[-8,0],[1,0]], 2); g.strokeStyle = TT.ink; g.lineWidth = 2.4; ell(g, -11,0,3.2,3.2); g.stroke(); }
  else if (i === 1) { pk(g, TT.ink, TT.steel, [[0,-3],[22,-4],[28,1],[0,3]], 2); pk(g, TT.ink, TT.gold, [[-2,-6],[1,-6],[1,6],[-2,6]], 1.8); bf(g, TT.ink, [[-13,0],[-2,0]], 2.8); bf(g, TT.rod, [[-12,0],[-3,0]], 1.5); }
  else if (i === 2) { for (var j = 0; j < 4; j++) { g.save(); g.rotate(j * PI / 2); pk(g, TT.ink, TT.steel, [[-3,-3],[4,-13],[3,-3]], 1.8); g.restore(); } disc(g, TT.steelD, 0,0,4); disc(g, TT.ink, 0,0,1.8); }
  else if (i === 3) { bf(g, TT.ink, [[-24,0],[16,0]], 2.6); bf(g, TT.wood, [[-23,0],[15,0]], 1.3); pk(g, TT.ink, TT.steel, [[14,-5],[29,0],[14,5]], 2); poly(g, TT.rod, [[10,-4],[14,-3],[14,3],[10,4]]); }
  else if (i === 4) { bf(g, TT.ink, [[-16,0],[12,0]], 2.6); bf(g, TT.wood, [[-15,0],[11,0]], 1.4); pk(g, TT.ink, TT.steel, [[6,-2],[4,-13],[16,-11],[18,0],[16,11],[4,13],[6,2]], 2); }
  else { bf(g, TT.ink, [[-14,0],[6,0]], 2.4); bf(g, TT.wood, [[-13,0],[5,0]], 1.2); dk(g, TT.ink, TT.steelD, 13,0,8,8,2.2); g.fillStyle = TT.steel; for (var z = 0; z < 6; z++) { g.save(); g.translate(13,0); g.rotate(z * PI / 3); g.beginPath(); g.moveTo(7,-2.4); g.lineTo(12.6,0); g.lineTo(7,2.4); g.fill(); g.restore(); } }
}
X.kind('tt_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두루마리 위에서 튀어나와 돌다가, 적의 머리 위로 쏟아져 꽂히는 무기들
  var el = f * p.dur, i, n = p.n; for (i = 0; i < n; i++) { var t0 = i / n * 0.14, u = sg(el, t0, t0 + p.go), t = sg(el, t0 + p.go, p.dur), q = p.Q[i % p.Q.length], ex = q[0] * 16 + 8 + (hs(i, 3) - 0.5) * 22, ey = q[1] * 16 + 6 + (hs(i, 4) - 0.5) * 14, sx = x + (hs(i, 5) - 0.5) * 70, sy = y - 4 - hs(i, 6) * 26, b = Math.atan2(ey - sy, ex - sx), v = u * u, w = hs(i, 8) * 6 | 0, X1 = sx + (ex - sx) * v, Y1 = sy + (ey - sy) * v; if (!u || t >= 1) continue; if (u > 0.4 && u < 1 && !p.lean) { g.globalAlpha = 0.6; bf(g, i % 2 ? TT.gold : W, [[X1 - cos(b) * 34, Y1 - sin(b) * 34],[X1, Y1]], function (m) { return 2.4 * m; }); } put(g, X1 - cos(b) * 14, Y1 - sin(b) * 14,0.9,0.9, w === 2 && !V.calmN ? el * 24 : u < 0.36 ? b + (0.36 - u) * 16 : b + (t && !V.calmN ? sin(el * 90) * 0.1 * (1 - t) : 0), function () { g.globalAlpha = min(1, u * 8) * min(1, (1 - t) * 3); tool(g, w); }); } g.globalAlpha = 1;
} });
X.kind('tt_tag', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 팔랑이며 떨어져 달라붙는 붉은 무늬 꼬리표. 모서리부터 타들어 가다 터진다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0,0.26), z = X.ease(u), h = sg(el, 0.26, p.go), t = sg(el, p.go, p.dur), i, X1 = q[0] + p.jx + (V.calmN ? 0 : sin(el * 13 + p.sd) * 16 * (1 - z)), Y1 = q[1] - 6 + p.jy - (1 - z) * 90; if (!t) { put(g, X1, Y1, V.calmN ? 1 : 0.5 + 0.5 * Math.abs(cos(el * 11 * (1 - z))), 1, p.jx * 0.03 + (1 - z) * sin(el * 9 + p.sd), function () { g.globalAlpha = min(1, f * 12); pk(g, TT.ink, h > 0.75 && !V.calmN && Math.floor(el * 22) % 2 ? TT.hot : TT.paper, [[-6,-12],[6,-12],[6,12],[-6,12]], 2); g.strokeStyle = TT.seal; g.lineWidth = 1.6; g.beginPath(); g.rect(-4,-10,8,20); g.moveTo(-2,-5); g.lineTo(2,-1); g.lineTo(-2,3); g.lineTo(2,7); g.stroke(); if (h) { disc(g, TT.fire, 6 - h * 6,12 - h * 12,3.6); disc(g, TT.hot, 6 - h * 6,12 - h * 12,1.8); } }); g.globalAlpha = 1; return; } var o = out(t * 3), a = 1 - t; g.globalAlpha = a * 0.7; g.fillStyle = TT.smoke; puffs(g, [0,1,2,3,4].map(function (i) { var b = i * 1.26 + p.sd; return [X1 + cos(b) * p.r * 0.7 * o, Y1 + sin(b) * p.r * 0.55 * o - t * 10, p.r * 0.4 * o]; })); [[TT.fire, 1],[TT.gold, 0.7],[TT.hot, 0.42]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 16; i++) { var b = i * PI / 8 + p.sd, r = p.r * o * m[1] * (i % 2 ? 0.55 : 1); g[i ? 'lineTo' : 'moveTo'](X1 + cos(b) * r, Y1 + sin(b) * r * 0.86); } g.closePath(); g.fill(); }); g.globalAlpha = 1;
} });
function tent(sid, big) {
  var B = big ? [0.56,0.72,0.88,1.44] : [0.56,0.74,0.92,1.12], n = 3;
  U.combo(sid, { beats: B, w: big ? [1,1,1,3] : [1,1,1,1.6], k: big ? 1.35 : 1.42, desc: big ? '두루마리에서 무기를 세 번 쏟고, 적마다 붙은 꼬리표를 한꺼번에 터뜨린다. 적 다섯에게 모두 더해 200%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 6초 동안 화상. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' : '두루마리 둘을 쌍룡처럼 펼쳐 무기를 네 번 쏟는다. 적 다섯에게 모두 더해 160%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' });
  reg(sid, 'tenten', big, {
    cast: function (c) {
      con(c); var o = c.o, h = big ? 84 : 76, i; c.dim(big ? 2 : 1.5).castPose(TT.gold).sfx('open').fx('tt_roll', { x: o[0], y: o[1] + 0.2, r: 24, h: h, dur: big ? 1.35 : 1.4 }); c.at(0.12, function () { c.sfx('whirl'); }); for (i = 0; i <= (big ? 2 : 3); i++) (function (i) { c.at(B[i] - 0.3, function () { var Q = marks(c); if (Q.length) c.fx('tt_arms', { x: o[0], y: o[1] - 4.4, Q: Q, n: (c.lite ? 3 : 7) + (i === 3 ? 3 : 0), go: 0.24, lean: c.lite, sd: i * 9 + 1, dur: 0.72 }); }); })(i);
      if (big) c.at(0.92, function () { c.sfx('wind'); marks(c).slice(0,5).forEach(function (q, j) { for (var z = 0; z < (c.lite ? 1 : 2); z++) c.fx('tt_tag', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: z ? 8 : -6, jy: z ? -7 : 3, sd: j * 1.7 + z, r: z ? 22 : 30, go: 0.52 + z * 0.08 + j * 0.02, dur: 1.02 + z * 0.08 }); }); });
    },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx(['arrow', 'slash', 'guard'][i]).shake(0.13); Q.slice(0,5).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: 1 + i * 0.5 + j, len: 26, w: 2.4, core: W, c: TT.gold, dur: 0.2 }); c.burst(q[0], q[1],[TT.steel, TT.gold], 2, { spd: 90, up: 40, life: 0.3, size: 1.8 }); }); return; }
      c.boom(big ? 'boom' : 'slam').sfx(big ? 'fireRoar' : 'guard').shake(big ? 0.48 : 0.26).stop(big ? 0.09 : 0.06).flash(TT.hot, big ? 0.1 : 0.05).light(M[0], M[1], 46, big ? TT.fire : TT.gold, 0.8,0.5); if (big) c.wash(TT.fire, 0.1,0.8); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 46 : 30, n: 10, c: big ? TT.fire : TT.gold, dur: 2.3 }); Q.slice(0,5).forEach(function (q) { bits(c, q[0], q[1], big ? [TT.fire, TT.hot, TT.paper] : [TT.steel, TT.gold], 4); });
    } });
}


var TG = { ink: '#28140c', fur: '#f08428', furD: '#c05814', belly: '#fff0d0', pad: '#ffb0a0', cuff: '#a82430', gold: '#ffd458', hot: '#fff4c8', wood: '#6c4028', woodL: '#a8704c', core: '#e8b888', leaf: '#5c9c48' };
function tpaw(g) {      // 옆으로 뻗은 앞발 (끝이 +x)
  pk(g, TG.ink, TG.fur, [[-60,-13],[-16,-11],[-16,12],[-60,16]], 3); poly(g, TG.furD, [[-59,8],[-16,5],[-16,11],[-59,14]]); g.fillStyle = TG.ink; [-52,-40,-28].forEach(function (q) { pts(g, [[q, -13],[q + 6,-12.6],[q + 5,2],[q + 2,5]]); g.fill(); pts(g, [[q + 5,15],[q + 10,14],[q + 8,7]]); g.fill(); }); pk(g, TG.ink, TG.cuff, [[-20,-13],[-12,-12],[-12,12],[-20,14]], 2.4); bf(g, TG.gold, [[-16,-12],[-16,12]], 1); pk(g, TG.ink, TG.fur, [[-13,-11],[0,-17],[16,-16],[25,-9],[26,8],[18,16],[0,16],[-13,11]], 3); poly(g, TG.belly, [[8,-14],[16,-14],[23,-8],[24,7],[17,14],[9,14],[14,0]]); g.strokeStyle = TG.ink; g.lineWidth = 2; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(14,-7.5 + i * 7.6); g.lineTo(25.4,-6.6 + i * 6.8); } g.stroke(); poly(g, TG.ink, [[-7,-15],[-2,-17],[-1,-6]]); poly(g, TG.ink, [[2,-17],[6,-17],[5,-8]]);
}
X.kind('tg_paw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 짧고 곧게 꽂히는 앞발. 닿는 자리에 별 모양 충격
  var q = U.follow(V, p), el = f * p.dur, u = X.ease(sg(el, 0,0.09)), t = X.ease(sg(f, 0.5,1)), a = min(1, (1 - f) * 5), D = (1 - u) * 60 + t * 22 + 16; U.frame(g, q[0], q[1] - 8, p.a, function () { if (u < 1) { g.globalAlpha = 0.7; bf(g, TG.gold, [[-130,0],[-D, 0]], function (v) { return 13 * v; }); } g.globalAlpha = a; g.save(); g.translate(-D, 0); g.scale(p.sz, p.sz * (cos(p.a) < 0 ? -1 : 1)); tpaw(g); g.restore(); if (u >= 1) { var z = sg(el, 0.09,0.3); g.globalAlpha = 1 - z; g.save(); g.scale(0.7,1); [[TG.gold, 1],[W, 0.55]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); for (var i = 0; i < 14; i++) { var b = i * PI / 7, r = (15 + z * 18) * m[1] * (i % 2 ? 0.5 : 1); g[i ? 'lineTo' : 'moveTo'](14 + cos(b) * r, sin(b) * r); } g.fill(); }); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('tg_slam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 내려찍는 큰 앞발과 발톱 자국 넷
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), d = u * u, a = min(1, f * 9) * min(1, (1 - f) * 5), t = sg(el, p.go, p.go + 0.24), i; put(g, q[0], q[1] + 2 - (1 - d) * 92, p.sz * (1 + (t && t < 1 ? 0.1 * (1 - t) : 0)), p.sz, 0, function () { g.globalAlpha = a; g.rotate(PI / 2); g.translate(-22,0); tpaw(g); }); if (t) { g.globalAlpha = 1 - sg(f, 0.6,1); for (i = 0; i < 4; i++) U.frame(g, q[0] + (i - 1.5) * 15 * p.sz, q[1] + 6, PI / 2 + (i - 1.5) * -0.16, function () { var l = 30 * p.sz * out(t * 1.4); g.fillStyle = TG.ink; U.lens(g, -l * 0.5, l, 5); g.fill(); g.fillStyle = TG.gold; U.lens(g, -l * 0.4, l * 0.9,2.8); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('tg_tiger', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에 어리는 호랑이의 그림자. 웅크렸다가 앞발을 치켜든다
  var el = f * p.dur, a = 0.92 * min(1, f * 5) * min(1, (1 - f) * 5), u = X.ease(sg(el, 0.1, p.go - 0.05)), q = X.ease(sg(el, p.go - 0.08, p.go + 0.04)), i; put(g, x - p.s * 14, y + 4, p.s * p.sz, p.sz, u * -0.1 + q * 0.16, function () { g.globalAlpha = a; sil(g, [['p', [[-36,0],[-38,-26],[-22,-46 - u * 10],[6,-52 - u * 14],[22,-40 - u * 14],[20,-16],[6,0]]],['d', 24,-56 - u * 15,15,13.4],['p', [[12,-64 - u * 15],[11,-79 - u * 15],[21,-68 - u * 15]]],['p', [[28,-68 - u * 15],[36,-78 - u * 15],[37,-63 - u * 15]]],['p', [[32,-56 - u * 15],[44,-51 - u * 15],[42,-45 - u * 15],[30,-44 - u * 15]]],['l', [[14,-40 - u * 12],[34,-36 - u * 40 + q * 44],[52,-44 - u * 54 + q * 90]], 6],['l', [[-34,-8],[-54,-14],[-62,-32],[-54,-46]], 3.6]], TG.ink, TG.gold, 1.8); g.fillStyle = TG.fur; for (i = 0; i < 5; i++) { pts(g, [[-28 + i * 10,-36 - i * 4 - u * i * 2.4],[-23 + i * 10,-38 - i * 4 - u * i * 2.4],[-26 + i * 9,-14 - i * 2]]); g.fill(); } poly(g, TG.gold, [[27,-60 - u * 15],[36,-58 - u * 15],[28,-55.6 - u * 15]]); }); g.globalAlpha = 1;
} });
X.kind('tg_tree', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쇠처럼 단단한 나무둥치. 결을 따라 금이 가다 두 쪽으로 쪼개진다
  var el = f * p.dur, up = X.ease(sg(el, 0,0.12)), q = X.ease(sg(el, p.go, p.go + 0.42)), a = min(1, f * 12) * min(1, (1 - f) * 4), i, s, c = sg(el, 0.14, p.go), H = 78 * up, J = [[0,0],[3,-14],[-4,-30],[4,-46],[-2,-62],[1,-78]]; for (s = -1; s <= 1; s += 2) put(g, x + s * q * 10, y + 6,1,1, s * q * 0.78, function () { g.globalAlpha = a; var P = J.map(function (v) { return [v[0], v[1] / 78 * H]; }), O = [[s * 18, -H - 3],[s * 14, -H * 0.6],[s * 16, -H * 0.2],[s * 24,2]]; pk(g, TG.ink, TG.wood, P.concat(O), 3); if (q) { pts(g, P.concat(P.map(function (v) { return [v[0] + s * 5, v[1]]; }).reverse())); g.fillStyle = TG.core; g.fill(); } g.strokeStyle = TG.woodL; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 2; i++) { g.moveTo(s * (8 + i * 4), -H * 0.95); g.lineTo(s * (7 + i * 4), -H * 0.55); g.lineTo(s * (10 + i * 5), -4); } g.stroke(); }); if (!q && c) { g.globalAlpha = a; bf(g, TG.hot, J.slice(0,2 + Math.floor(c * 4)).map(function (v) { return [x + v[0], y + 6 + v[1]]; }), 1.8); } if (q && q < 1) for (i = 0; i < p.n; i++) { var b = -PI * (0.1 + 0.8 * i / p.n), d = 18 + q * (50 + hs(i, 3) * 30); g.globalAlpha = 1 - q; g.save(); g.translate(x + cos(b) * d, y - 34 + sin(b) * d * 0.8 + q * q * 30); g.rotate(b + q * 6); pk(g, TG.ink, i % 2 ? TG.core : TG.woodL, [[-7,-1.8],[7,-0.6],[6,1.6],[-6,2]], 1.6); g.restore(); } g.globalAlpha = 1;
} });
function tigr(sid, big) {
  reg(sid, 'tigress', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, q = marks(c)[0] || [c.cx, c.cy, null]; c.dim(big ? 1.4 : 1.1).castPose(TG.gold).sfx('leap'); if (big) c.fx('tg_tiger', { x: o[0], y: o[1], s: s, sz: 1.05, go: 0.6, dur: 1.1 }); c.at(0.06, function () { c.fx('tg_paw', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: c.a0 - s * 0.3, sz: big ? 0.92 : 0.84, dur: 0.32 }); }); c.at(0.26, function () { q = marks(c)[0] || q; c.fx('tg_paw', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: c.a0 + PI + s * 0.3, sz: big ? 0.92 : 0.84, dur: 0.32 }); }); if (big) c.at(0.32, function () { q = marks(c)[0] || q; c.fx('tg_tree', { x: q[0], y: q[1], go: 0.28, n: c.lite ? 5 : 14, dur: 1.15 }); }); c.at(0.34, function () { q = marks(c)[0] || q; c.fx('tg_slam', { x: q[0], y: q[1] - (big ? 1.4 : 0), tid: big ? null : q[2], lx: q[0], ly: q[1] - (big ? 1.4 : 0), sz: big ? 1.2 : 1.1, go: 0.26, dur: big ? 0.5 : 0.75 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1]; if (!last) { c.sfx('punch').shake(0.2).stop(0.03); bits(c, x, y, [TG.gold, W], 5, { spd: 110, up: 40, grav: 90, life: 0.35, size: 2 }); return; }
      c.boom('slam').sfx(big ? 'quakeHit' : 'kick').shake(big ? 0.5 : 0.34).stop(big ? 0.1 : 0.08).flash(TG.hot, big ? 0.1 : 0.07).light(x, y, 44, TG.gold, 0.8,0.45); if (big) c.wash(TG.fur, 0.09,0.7); c.fx('crack', { x: x, y: y + 0.4, r: big ? 46 : 34, n: 11, c: TG.fur, dur: 2.4 }); bits(c, x, y, big ? [TG.woodL, TG.core, TG.leaf] : [TG.fur, TG.gold, TG.belly], big ? 20 : 13, { spd: 150, up: 90, grav: 190, life: 0.6, size: 2.6 });
    } });
}


var AN = { ink: '#4c2430', pink: '#ff9cb4', pinkL: '#ffd4e0', red: '#f0506c', shell: '#e0b070', shellD: '#b07c40', shellL: '#f8dca8', nut: '#c86844', nutL: '#f0a478', in0: '#fff4dc', green: '#8cf0a0', gold: '#ffe070', sky: '#98d8ff', white: '#fffaf4' };
function heart(g, r) { g.beginPath(); g.moveTo(0, r * 0.92); g.bezierCurveTo(-r * 1.5, -r * 0.05, -r * 0.92, -r * 1.12,0, -r * 0.4); g.bezierCurveTo(r * 0.92, -r * 1.12, r * 1.5, -r * 0.05,0, r * 0.92); g.closePath(); }
function think(g, i) {      // 생각 속의 작은 그림: 별, 꽃, 칼, 떡, 우산, 산
  if (i === 0) star4(g, AN.gold, 0,0,7); else if (i === 1) { for (var j = 0; j < 5; j++) disc(g, AN.pink, cos(j * 1.257) * 4, sin(j * 1.257) * 4,2.8); disc(g, AN.gold, 0,0,2.2); }
  else if (i === 2) { pk(g, AN.ink, W, [[-1.8,2],[0,-8],[1.8,2]], 1.2); bf(g, AN.ink, [[-4,3],[4,3]], 1.1); bf(g, AN.red, [[0,3],[0,7]], 1.2); } else if (i === 3) { dk(g, AN.ink, AN.pinkL, 0,-3,4,3.4,1.3); dk(g, AN.ink, AN.green, 0,3,4,3.4,1.3); }
  else if (i === 4) { g.beginPath(); g.arc(0,0,7, PI, 0); g.closePath(); g.fillStyle = AN.sky; g.fill(); g.strokeStyle = AN.ink; g.lineWidth = 1.2; g.stroke(); bf(g, AN.ink, [[0,0],[0,6]], 0.8); } else { poly(g, AN.green, [[-8,5],[-2,-6],[3,5]]); poly(g, '#58b878', [[-1,5],[4,-3],[8,5]]); }
}
X.kind('an_think', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위 생각 풍선. 그림이 또렷해지면 마음 쪽으로 둥실 날아간다
  var q = U.follow(V, p), el = f * p.dur, o = X.ease(sg(f, 0,0.22)), m = X.ease(sg(el, p.go, p.dur)), a = 1 - sg(m, 0.8,1), w = V.calmN ? 0 : sin(el * 6 + p.im) * 1.6, X0 = q[0] + 10, Y0 = q[1] - 32 + w, X1 = X0 + (p.x1 * 16 + 8 - X0) * m, Y1 = Y0 + (p.y1 * 16 + 8 - Y0) * m - sin(PI * m) * 18; g.globalAlpha = a; if (m < 0.1) { dk(g, AN.ink, AN.white, q[0] + 3, q[1] - 15,2 * o, 2 * o, 1.8); dk(g, AN.ink, AN.white, q[0] + 6, q[1] - 20,3 * o, 3 * o, 1.8); } put(g, X1, Y1, o * (1 - m * 0.5), o * (1 - m * 0.5), 0, function () { g.globalAlpha = a; var L = [[-9,1,7],[-4,-6,7.4],[5,-6,7.4],[10,1,7],[4,6,7],[-5,6,7]]; g.fillStyle = AN.ink; puffs(g, L.map(function (v) { return [v[0], v[1], v[2] + 1.8]; })); g.fillStyle = m ? AN.pinkL : AN.white; puffs(g, L); disc(g, m ? AN.pinkL : AN.white, 0,0,9,7); think(g, p.im); }); g.globalAlpha = 1;
} });
X.kind('an_heart', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 생각들을 받아 커지는 마음. 두근, 두근, 그리고 활짝 퍼진다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go)), t = sg(el, p.go + 0.3, p.dur), b = 0, a = min(1, f * 6) * (1 - sg(t, 0.4,1)), i; [p.go, p.go + 0.2].forEach(function (z) { if (el >= z) b = max(b, 1 - sg(el, z, z + 0.18)); }); var r = (7 + u * 21) * (1 + b * 0.24 + out(t) * 0.7); g.globalAlpha = a * 0.3; g.strokeStyle = AN.pinkL; put(g, x, y, 1,1,0, function () { for (i = 0; i < 10; i++) { var c = i * PI / 5 + (V.calmN ? 0 : el * 0.9); g.globalAlpha = a * (0.16 + b * 0.24); poly(g, AN.gold, [[cos(c - 0.08) * r, sin(c - 0.08) * r],[cos(c) * r * 2.5, sin(c) * r * 2.5],[cos(c + 0.08) * r, sin(c + 0.08) * r]]); } if (t) for (i = 0; i < 3; i++) { heart(g, r * (1 + i * 0.4 + t * 1.1)); g.globalAlpha = (1 - t) * 0.8; g.lineWidth = 3 * (1 - t) + 0.4; g.strokeStyle = i % 2 ? AN.gold : AN.pink; g.stroke(); } g.globalAlpha = a; heart(g, r); g.lineWidth = 4; g.strokeStyle = AN.ink; g.stroke(); g.fillStyle = AN.red; g.fill(); heart(g, r * 0.78); g.fillStyle = AN.pink; g.fill(); disc(g, W, -r * 0.46, -r * 0.36, r * 0.2, r * 0.14); for (i = 0; i < 2; i++) star4(g, AN.gold, r * (i ? 0.2 : 0.42), r * (i ? 0.16 : -0.24), r * (i ? 0.12 : 0.18)); }); g.globalAlpha = 1;
} });
function shellp(g, s) { g.beginPath(); g.moveTo(-34,0); g.bezierCurveTo(-36, s * 25,-14, s * 24,-3, s * 14); g.bezierCurveTo(8, s * 24,36, s * 24,35,0); g.closePath(); }
X.kind('an_nut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 통통 튀며 내려온 큰 땅콩. 딱, 하고 벌어지면 속에 알이 둘
  var el = f * p.dur, u = sg(el, 0,0.28), o = X.ease(sg(el, p.go, p.go + 0.14)), a = min(1, f * 9) * min(1, (1 - f) * 5), wb = V.calmN ? 0 : sin(el * 60) * 0.06 * sg(el, 0.3, p.go) * (1 - o), sq = u >= 1 ? 1 - 0.18 * sin(PI * sg(el, 0.28,0.42)) : 1, i, z; put(g, x, y - (1 - u * u) * 84, p.sz / sq, p.sz * sq, -0.34 + wb, function () { function half(s) { g.save(); g.translate(0, s * o * 13); g.rotate(s * o * 0.2); shellp(g, s); g.lineWidth = 4; g.strokeStyle = AN.ink; g.stroke(); g.fillStyle = AN.shell; g.fill(); g.save(); shellp(g, s); g.clip(); g.strokeStyle = AN.shellD; g.lineWidth = 1.5; g.beginPath(); for (i = -4; i <= 4; i++) { g.moveTo(i * 8.4,0); g.quadraticCurveTo(i * 9.4, s * 12, i * 8, s * 25); } for (i = 1; i < 4; i++) { g.moveTo(-36, s * i * 6); g.quadraticCurveTo(0, s * (i * 6 - 4), 36, s * i * 6); } g.stroke(); g.restore(); if (s < 0) disc(g, AN.shellL, -20,-13,7,3); if (o) disc(g, AN.in0,0,0,31,5 * o); g.restore(); } g.globalAlpha = a; half(-1); if (o) for (z = -1; z <= 1; z += 2) { dk(g, AN.ink, AN.nut, z * 16,0,11.4,9.4,2.6); disc(g, AN.nutL, z * 16 - 3,-3,5,3); } half(1); }); if (o && o < 1) { g.globalAlpha = 1 - o; star4(g, W, x, y, 30 * o + 12); } g.globalAlpha = 1;
} });
X.kind('an_give', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 포물선으로 날아온 한 알. 와작, 부스러기와 함께 작은 마음이 뜬다
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), t = sg(el, p.go, p.dur), i, tx = q[0], ty = q[1] - 10; if (!t) { var X1 = x + (tx - x) * u, Y1 = y + (ty - y) * u - sin(PI * u) * 46; if (!p.lean) { g.globalAlpha = 0.6; g.fillStyle = AN.gold; for (i = 1; i < 5; i++) { var v = max(0, u - i * 0.06); star4(g, AN.gold, x + (tx - x) * v, y + (ty - y) * v - sin(PI * v) * 46,4 - i * 0.7); } } put(g, X1, Y1,1,1, V.calmN ? 0.4 : el * 12, function () { dk(g, AN.ink, AN.nut, 0,0,7.4,5.8,2.2); disc(g, AN.nutL, -2,-2,3,1.7); }); return; } for (i = 0; i < 6; i++) { var b = i * 1.05 + 0.4, d = out(t * 2) * 15; g.globalAlpha = 1 - t; disc(g, i % 2 ? AN.nut : AN.shellL, tx + cos(b) * d, ty + sin(b) * d * 0.7 + t * t * 14,2.2 * (1 - t) + 0.4); } put(g, tx, ty - 12 - out(t) * 15,1,1, V.calmN ? 0 : sin(el * 9) * 0.16, function () { g.globalAlpha = 1 - sg(t, 0.6,1); heart(g, 8 * X.ease(sg(t, 0,0.2))); g.lineWidth = 2.6; g.strokeStyle = AN.ink; g.stroke(); g.fillStyle = AN.pink; g.fill(); disc(g, W, -2.8,-2.6,1.6); }); g.globalAlpha = 1;
} });
function anyaf(sid, big) {
  reg(sid, 'anya', big, {
    cast: function (c) {
      con(c); var o = c.o, P = pals(c, c.lite ? 4 : 7), Y1 = o[1] - 3.6; if (!P.length) P = [[o[0], o[1], null]]; c.dim(big ? 1.8 : 1.5,0.7).castPose(AN.pink);
      if (!big) { c.sfx('open'); P.forEach(function (q, i) { c.at(i * 0.05, function () { c.sfx('tellTick').fx('an_think', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], x1: o[0], y1: Y1, im: i % 6, go: 0.46, dur: 0.78 }); }); }); c.at(0.5, function () { c.sfx('charge').fx('an_heart', { x: o[0], y: Y1, go: 0.36, dur: 1.15 }); }); [0.86,1.06].forEach(function (t, i) { c.at(t, function () { c.sfx('quakeHit').shake(0.08).light(o[0], Y1,34 + i * 8, AN.pink, 0.6,0.3); }); }); c.at(1.16, function () { c.sfx('heal').flash(AN.pinkL, 0.06); P.forEach(function (q) { c.burst(q[0], q[1],[AN.pink, AN.gold], 5, { spd: 50, up: 80, grav: -20, life: 0.8, size: 2.2 }); }); }); return; }
      c.sfx('fallWhistle').fx('an_nut', { x: o[0], y: o[1] - 2.6, sz: 0.96, go: 0.6, dur: 1.45 }); c.at(0.28, function () { c.sfx('coinLand').shake(0.14); }); c.at(0.6, function () { c.boom('iceBreak').shake(0.24).stop(0.05).flash(AN.in0,0.08).wash(AN.pink, 0.07,0.8).light(o[0], o[1] - 2.6,42, AN.gold, 0.75,0.5); bits(c, o[0], o[1] - 2.6, [AN.shell, AN.shellL, AN.shellD], c.lite ? 8 : 16, { spd: 130, up: 60, grav: 190, life: 0.65, size: 2.6 }); P.forEach(function (q, i) { c.at(0.06 + i * 0.05, function () { c.fx('an_give', { x: o[0], y: o[1] - 2.6, tid: q[2], lx: q[0], ly: q[1], go: 0.4, lean: c.lite, dur: 1.2 }); }); c.at(0.46 + i * 0.05, function () { c.sfx(i % 2 ? 'step' : 'heal').burst(q[0], q[1],[AN.green, AN.gold], 4, { spd: 50, up: 80, grav: -20, life: 0.75, size: 2 }); }); }); });
    } });
}


var RY = { ink: '#07070c', cover: '#1a1a24', coverL: '#3c3c50', page: '#ece8dc', pageD: '#c4bca8', line: '#8c8478', wing: '#0e0e16', rim: '#8c7cb8', bone: '#e4dcd0', apple: '#d81c2c', appleL: '#ff6058', appleD: '#7c0c1c', flesh: '#fff4d0', fleshD: '#e4cc90', stem: '#5c3c20', leaf: '#5ca848', pale: '#e0d8ff' };
X.kind('ry_book', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떨어진 공책이 허공에서 활짝 펴진다. 책장이 넘어가고 깃펜이 휘갈긴다. 다 쓰면 탁, 덮인다
  var el = f * p.dur, o = X.ease(sg(el, 0.04,0.24)) * (1 - X.ease(sg(el, p.go, p.go + 0.13))), a = min(1, f * 9) * min(1, (1 - f) * 7), w = V.calmN ? 0 : sin(el * 4) * 2, i, s, wr = sg(el, 0.26, p.go - 0.06), sq = 1 + (el > p.go + 0.1 ? 0.12 * (1 - sg(el, p.go + 0.1, p.go + 0.26)) : 0); put(g, x, y + w - (1 - X.ease(sg(el, 0,0.16))) * 40, p.sz * sq, p.sz * sq, -0.06, function () { g.globalAlpha = a * 0.3; disc(g, RY.rim, 0,0,52,34); g.globalAlpha = a; for (s = -1; s <= 1; s += 2) { if (o < 0.02 && s < 0) continue; var m = s * max(0.14 * (s > 0 ? 7 : 1), s > 0 ? 1 : o); pk(g, RY.ink, RY.cover, [[0,-27],[m * 40,-29],[m * 41,27],[0,29]], 3); if (o > 0.1) { pk(g, RY.ink, s < 0 ? RY.pageD : RY.page, [[0,-23],[m * 18,-26],[m * 36,-25],[m * 37,22],[m * 18,21],[0,25]], 1.6); g.strokeStyle = '#b8b0a0'; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(m * 5,-16 + i * 7); g.lineTo(m * 33,-18 + i * 7); } g.stroke(); } else { g.strokeStyle = RY.coverL; g.lineWidth = 1.6; g.beginPath(); g.moveTo(5,-23); g.lineTo(36,-25); g.lineTo(37,22); g.lineTo(5,24); g.closePath(); g.stroke(); poly(g, RY.page, [[40,-26],[43,-25],[43.6,25],[41,25]]); } } if (o > 0.6) { if (!V.calmN && el < 0.5) for (i = 0; i < 2; i++) { var z = cos((el * 3.4 + i * 0.3) % 1 * PI); pk(g, RY.ink, RY.page, [[0,-23],[z * 34,-26 - 8 * (1 - Math.abs(z))],[z * 35,20 - 8 * (1 - Math.abs(z))],[0,25]], 1.3); } var n = 46, P = [], c = Math.floor(wr * n); g.strokeStyle = RY.ink; g.lineWidth = 1.7; g.lineJoin = 'round'; g.beginPath(); for (i = 0; i <= c; i++) { var r = Math.floor(i / 12), u = i % 12 / 11, X1 = 6 + u * 27, Y1 = -17 + r * 9 + (i % 2 ? -1 : 1) * (1.4 + hs(i, 3) * 2.4) - u * 1.6; g[i % 12 ? 'lineTo' : 'moveTo'](X1, Y1); P = [X1, Y1]; } g.stroke(); if (P.length && wr < 1) { g.save(); g.translate(P[0], P[1]); g.rotate(-0.94 + (V.calmN ? 0 : sin(el * 50) * 0.08)); pk(g, RY.ink, RY.bone, [[0,0],[5,-1.6],[9,-1],[9,1],[5,1.6]], 1.3); pk(g, RY.ink, RY.wing, [[8,-1],[16,-7],[34,-8],[48,0],[30,4],[16,4],[8,1]], 1.5); bf(g, RY.rim, [[9,0],[44,-1]], 0.8); g.restore(); } } }); g.globalAlpha = 1;
} });
X.kind('ry_mark', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 번지는 날개 그림자. 갈수록 짙어진다
  var o = X.ease(min(1, f * 1.1)), a = min(1, (1 - f) * 8), s, i; for (s = -1; s <= 1; s += 2) { g.globalAlpha = a * (0.2 + 0.5 * o); g.fillStyle = RY.ink; g.beginPath(); g.moveTo(x, y - 8); for (i = 0; i <= 5; i++) { var b = i / 5, r = p.r * (0.55 + 0.55 * o); g.lineTo(x + s * r * (1 - b * 0.7), y - r * 0.5 + b * r * 0.95); g.lineTo(x + s * r * (0.72 - b * 0.6), y - r * 0.24 + b * r * 0.86); } g.closePath(); g.fill(); } g.globalAlpha = 1;
} });
function wing(g, s, o, n) {      // 뼈마디가 보이는 깃털 날개 한 쪽. o: 접힘 0 … 활짝 1
  var i, E = [s * (16 + o * 18), -30 - o * 16], T = [s * (22 + o * 56), -22 - o * 12]; for (i = n - 1; i >= 0; i--) { var v = i / (n - 1), B = v < 0.45 ? [E[0] * v / 0.45, E[1] * v / 0.45] : [E[0] + (T[0] - E[0]) * (v - 0.45) / 0.55, E[1] + (T[1] - E[1]) * (v - 0.45) / 0.55], l = 34 + v * 34, b = PI / 2 - s * (0.1 + v * o * 0.95); pk(g, i % 2 ? RY.rim : RY.ink, i % 2 ? '#1c1a28' : RY.wing, [[B[0] - 5, B[1]],[B[0] + 5, B[1]],[B[0] + cos(b) * l * 0.7 + 5, B[1] + sin(b) * l * 0.7],[B[0] + cos(b) * l, B[1] + sin(b) * l],[B[0] + cos(b) * l * 0.7 - 5, B[1] + sin(b) * l * 0.7]], 1.3); } bf(g, RY.ink, [[0,0], E, T], function (v) { return 5.6 - v * 3; }); bf(g, RY.rim, [[0,-1],[E[0], E[1] - 1],[T[0], T[1] - 1]], function (v) { return 2 - v; });
}
X.kind('ry_wing', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 내려온 큰 날개가 활짝 펴졌다가, 온 땅을 덮으며 내리친다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go * 0.6)), q = X.ease(sg(el, p.go - 0.12, p.go)), t = X.ease(sg(el, p.go + 0.14, p.dur)), a = min(1, f * 7) * (1 - sg(t, 0.5,1)), fl = V.calmN ? 0 : sin(el * 9) * 0.08; put(g, x, y - 20 - (1 - q) * 30 - t * 34, p.sz, p.sz * (1 - q * 0.12 + t * 0.12), 0, function () { g.globalAlpha = a; for (var s = -1; s <= 1; s += 2) { g.save(); g.rotate(s * q * (1 - t) * 0.6); wing(g, s, max(0.05, u + fl - q * (1 - t) * 0.2), p.n); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('ry_plume', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤늦게 흩날리며 내려앉는 검은 깃털
  for (var i = 0; i < p.n; i++) { var u = min(1, f * (0.9 + hs(i, 2) * 0.4)), X1 = x + (hs(i, 3) - 0.5) * p.r * 2 + (V.calmN ? 0 : sin(u * 9 + i) * 9), Y1 = y - 62 * (1 - u) * (0.6 + hs(i, 4) * 0.6) + (hs(i, 5) - 0.5) * p.r * 0.8; put(g, X1, Y1,1,1, sin(u * 7 + i) * 0.8 + 0.5, function () { g.globalAlpha = min(1, f * 6) * min(1, (1 - f) * 4); g.fillStyle = RY.rim; U.lens(g, -9,10,4); g.fill(); g.fillStyle = RY.wing; U.lens(g, -8,9,3); g.fill(); bf(g, RY.rim, [[-12,0],[7,0]], 0.5); }); } g.globalAlpha = 1;
} });
function apple(g, B, j) {      // 붉은 사과. B = 베어 문 만큼 0 … 3 (3 = 속대만)
  function body() { g.beginPath(); g.moveTo(0,-19); g.bezierCurveTo(-9,-27,-29,-23,-28,-2); g.bezierCurveTo(-27,16,-13,27,-5,24); g.quadraticCurveTo(0,22,5,24); g.bezierCurveTo(13,27,27,16,28,-2); g.bezierCurveTo(29,-23,9,-27,0,-19); g.closePath(); }
  if (B < 3) { body(); g.lineWidth = 4; g.strokeStyle = RY.ink; g.stroke(); g.save(); body(); g.clip(); g.fillStyle = RY.apple; g.fillRect(-32,-30,64,62); disc(g, RY.appleD, 17,14,19,21); disc(g, RY.apple, 5,4,23,24); disc(g, RY.appleL, -15,-9,5,9); disc(g, W, -16,-12,2.2,4); if (B > 0) { [[27,-4,13],[25,9,9]].forEach(function (q) { dk(g, RY.ink, RY.flesh, q[0], q[1], q[2], q[2], 3); }); disc(g, RY.fleshD, 25,0,4,8); } if (B > 1) { [[-28,4,14],[-24,17,9],[-25,-11,9]].forEach(function (q) { dk(g, RY.ink, RY.flesh, q[0], q[1], q[2], q[2], 3); }); disc(g, RY.fleshD, -25,5,5,9); } g.restore(); }
  else { pk(g, RY.ink, RY.flesh, [[-15,-19],[0,-17],[15,-19],[8,-9],[5,1],[8,13],[14,22],[0,21],[-14,22],[-8,13],[-5,1],[-8,-9]], 3.4); poly(g, RY.apple, [[-15,-19],[0,-17],[15,-19],[10,-12],[0,-11],[-10,-12]]); poly(g, RY.apple, [[-14,22],[0,21],[14,22],[9,15],[0,16],[-9,15]]); disc(g, RY.stem, -1.6,2,1.5,3.2); disc(g, RY.stem, 2,3,1.4,3); }
  g.save(); g.rotate(j || 0); bf(g, RY.ink, [[0,-17],[1,-25],[5,-32]], 2.6); bf(g, RY.stem, [[0,-17],[1,-25],[5,-32]], 1.4); if (B < 2) pk(g, RY.ink, RY.leaf, [[2,-26],[11,-34],[21,-31],[14,-24]], 2); g.restore();
}
X.kind('ry_apple', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어지는 사과 하나. 쿵. 한 입, 두 입, 그리고 속대만 남는다
  var el = f * p.dur, u = sg(el, 0, p.go), a = min(1, f * 14) * min(1, (1 - f) * 5), B = 0, j = 0, hop = 0; if (u >= 1) { hop = sin(PI * sg(el, p.go, p.go + 0.22)) * 9; p.bt.forEach(function (t, i) { if (el > t) { B = i + 1; j = max(0,1 - (el - t) / 0.16); } }); } var sq = u >= 1 ? 1 - 0.2 * max(0,1 - sg(el, p.go, p.go + 0.1)) : 1; if (u < 1) { g.globalAlpha = 0.6 * a; bf(g, RY.apple, [[x, y - 26 - (1 - u * u) * 150 - 70],[x, y - 26 - (1 - u * u) * 150]], function (v) { return 15 * v * v; }); } put(g, x, y - 18 - (1 - u * u) * 150 - hop, p.sz / sq, p.sz * sq, (u < 1 ? (1 - u) * -0.7 : 0) + (V.calmN ? 0 : sin(el * 70) * 0.12 * j), function () { g.globalAlpha = a; apple(g, B, 0); }); if (j) for (var i = 0; i < 6; i++) { var s = B === 1 ? 1 : B === 2 ? -1 : i % 2 ? 1 : -1, d = (1 - j) * (16 + hs(i, 3) * 14); g.globalAlpha = j; disc(g, i % 2 ? RY.flesh : RY.appleL, x + s * (24 * p.sz + d), y - 20 + (hs(i, 4) - 0.5) * 26 + (1 - j) * (1 - j) * 16,2.8 * j + 0.6); } g.globalAlpha = 1;
} });
function ryukf(sid, big) {
  reg(sid, 'ryuk', big, {
    cast: function (c) { con(c); c.dim(big ? 2.6 : 1.7).castPose(RY.rim).sfx('curse'); },
    mark: function (c, e) { var x = c.cx, y = c.cy; c.fx('ry_mark', { x: x, y: y + 0.2, r: 44, dur: e.dur + 0.1 }); c.fx('ry_book', { x: c.o[0], y: c.o[1] - 3.2, sz: big ? 0.94 : 0.88, go: e.dur - 0.16, dur: e.dur + 0.42 }); [0.3,0.42,0.54,0.66].forEach(function (t) { c.at(t * e.dur, function () { c.sfx('runeTick'); }); }); c.at(e.dur - 0.5, function () { c.sfx('wind').fx('ry_wing', { x: x, y: y, sz: big ? 1.06 : 0.96, n: c.lite ? 7 : 11, go: 0.5, dur: 1.15 }); }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('dark').sfx('slam').shake(big ? 0.34 : 0.36).stop(big ? 0.06 : 0.08).flash(RY.pale, 0.07).light(x, y, 46, RY.rim, 0.75,0.5).fx('crack', { x: x, y: y + 0.3, r: 38, n: 10, c: RY.rim, dur: 2.4 }); c.fx('ry_plume', { x: x, y: y, r: 44, n: c.lite ? 6 : 14, dur: big ? 1.7 : 1.3 }); marks(c).slice(0,6).forEach(function (q, i) { if (q[2] == null) return; c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -5, a: PI / 2 + (i % 2 ? 0.4 : -0.4), len: 46, w: 4.4, core: RY.pale, c: RY.rim, dur: 0.34 }); }); if (!big) return;
      c.at(0.5, function () { c.sfx('fallWhistle').fx('ry_apple', { x: x, y: y + 0.3, sz: 1, go: 0.34, bt: [0.8,1.06,1.32], dur: 1.95 }); }); c.at(0.84, function () { c.boom('meteorHit').shake(0.46).stop(0.1).flash(RY.appleL, 0.1).wash(RY.apple, 0.1,0.9).light(x, y, 48, RY.apple, 0.8,0.5).fx('crack', { x: x, y: y + 0.4, r: 46, n: 12, c: RY.apple, dur: 2.6 }); bits(c, x, y, [RY.apple, RY.appleL, RY.leaf], 18, { spd: 160, up: 100, grav: 200, life: 0.7, size: 2.8 }); }); [1.3,1.56,1.82].forEach(function (t) { c.at(t, function () { c.sfx('iceBreak'); }); });
    } });
}

sashaf('w_sasha', false); sashaf('w_sasha_x', true); akaif('w_akai', false); akaif('w_akai_x', true); kamof('w_kamo', false); kamof('w_kamo_x', true);
tent('w_tenten', false); tent('w_tenten_x', true); tigr('w_tigress', false); tigr('w_tigress_x', true); anyaf('w_anya', false); anyaf('w_anya_x', true); ryukf('w_ryuk', false); ryukf('w_ryuk_x', true);
})();


var DS = globalThis.DS = globalThis.DS || {};
if (DS.ultfx && DS.ultfx.unhold) DS.ultfx.unhold();

(function () {
  var F = {w_inumaki: 0.97, w_inumaki_x: 0.97, w_tinker: 0.95, w_tinker_x: 0.95, w_frieren: 0.778, w_frieren_x: 0.751, w_harry: 0.79, w_harry_x: 0.728, w_yamamoto: 0.716, w_jogo: 0.763, w_jogo_x: 0.795, w_dio: 0.665, w_dio_x: 0.67, w_endeavor: 0.713, w_endeavor_x: 0.716, w_magneto: 0.812, w_magneto_x: 0.789, w_wanda: 0.702, w_wanda_x: 0.689, w_zhugeliang: 0.779, w_zhugeliang_x: 0.779, w_snape: 0.858, w_snape_x: 0.89, w_dracula: 0.779, w_dracula_x: 0.825};
  Object.keys(F).forEach(function (id) { var S = DS.SKILLS && DS.SKILLS[id]; if (!S || !(DS.SKFX && DS.SKFX[id] && DS.SKFX[id].own)) return; S.eff.forEach(function (e) { if (e.t === 'dmg') e.m = Math.round(e.m * F[id] * 1000) / 1000; }); });
})();

;document.getElementById('firstLight').parts++;
