


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function sword(g, a, L, w, C) {      // 자루가 원점, 끝이 +x 인 칼. C = [번짐, 테, 날, 골, 자루]
  lay(g, a, C[0], C[1], C[2], function (m) { poly(g, [4, -w * m, L * 0.86, -w * 0.8 * m, L + 3 * m, 0, L * 0.86, w * 0.8 * m, 4, w * m]); });
  g.fillStyle = C[3]; g.fillRect(8, -0.7, L * 0.7, 1.4); g.fillStyle = C[4]; poly(g, [3, -w * 3, 7, -w * 2.6, 6, 0, 7, w * 2.6, 3, w * 3, 1, 0]); g.fillRect(-w * 2.6, -w * 0.4, w * 2.8, w * 0.8);
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }








X.sound && X.sound('liubeiKnock', function (tone, noise) { tone(210, 120, 0.09, 'triangle', 0.24); noise(0.04, 0.16, 900, 0.8, 0, 'lowpass'); }, 1.5);
both(function (big) {
  reg('liubei', big, {
    motion: big ? '세 번 두드려 여는 봄날의 문' : '복숭아꽃 아래 세 잔의 약속',
    cast: function (c) { open(c); DS.oathGarden.start(c, big); },
    pulse: function (c) { DS.oathGarden.tap(c, false); },
    beat: function (c, i, last) { DS.oathGarden.tap(c, last); },
    cancel: function (c) { DS.oathGarden.cancel(c); }
  });
});


var JO = { ink: '#0a1222', deep: '#24406b', ice: '#8fd0ff', pale: '#eaf7ff', fur: '#f6f9ff', shade: '#a9bcd6', eye: '#ff4a3c', cold: '#49b8ff' };
var WOLF = [-30, -3, -46, -9, -60, -4, -50, -17, -32, -16, -12, -18, 8, -20, 16, -28, 18, -38, 24, -31, 29, -37, 32, -28, 43, -22, 52, -18, 51, -13, 40, -12, 33, -10, 28, -3, 40, 4, 50, 5, 49, 9, 34, 9, 18, 1, 2, 1, -12, -2, -20, 3, -30, 11, -44, 17, -47, 13, -36, 6];

X.kind('jonsnow_wolf', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.12, 0.25), z = 2.6 + p.s * el * 8.5, i, ho = V.calmN ? 0 : sin(el * 22); g.save(); g.translate(x, y + 2); g.scale(1, 0.62); [[JO.ice, 0.35, 14], [JO.pale, 0.6, 5]].forEach(function (C) { g.globalAlpha = a * C[1]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 24; i++) { var t = i / 24, A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r + C[2] * sin(PI * t)), sin(A) * (p.r + C[2] * sin(PI * t))); } for (i = 24; i >= 0; i--) { t = i / 24; A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r - C[2] * sin(PI * t) * 0.8), sin(A) * (p.r - C[2] * sin(PI * t) * 0.8)); } g.closePath(); g.fill(); }); g.restore();
  var d = -sin(z) * p.s, S = d < 0 ? -1 : 1; at(g, x + cos(z) * p.r, y - 2 + sin(z) * p.r * 0.62, 0.1 * ho, [S * 0.86 * (0.55 + 0.45 * Math.abs(d)), 0.86 * (1 + 0.05 * ho)], function () { g.globalAlpha = a; g.fillStyle = JO.shade; at(g, 0, 0, 0, [1.07, 1.1], function () { poly(g, WOLF); }); poly(g, [-26, -4, -14, 0, -10, 10, -2, 15, -8, 17, -18, 11]); poly(g, [16, -4, 30, -2, 26, 9, 32, 15, 24, 15, 18, 8]); g.fillStyle = JO.fur; poly(g, WOLF); col(g, JO.shade, [-28, -8, 0, -9, 20, -6, 6, -3, -16, -4]); poly(g, [40, -13, 51, -13, 40, -11]); col(g, JO.eye, [33, -24, 39, -22, 35, -20.5]); g.fillStyle = JO.ink; g.fillRect(49, -18.5, 3.4, 2.6); }); g.globalAlpha = 1;
} });

X.kind('jonsnow_ice', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, n = p.lean ? 8 : 12, o = []; for (i = 0; i < n; i++) o.push([i / n * PI * 2 + 0.2, i]); o.sort(function (A, B) { return sin(A[0]) - sin(B[0]); });
  o.forEach(function (O) { var z = O[0], u = out((el - 0.05 * hs(O[1], 2)) * 9), h = (24 + 18 * hs(O[1], 5)) * u, w = 5 + 3 * hs(O[1], 7); at(g, x + cos(z) * p.r, y + 7 + sin(z) * p.r * 0.62, cos(z) * 0.45, 1, function () { g.globalAlpha = a; col(g, JO.cold, [-w, 2, -w * 0.5, -h * 0.6, 0, -h, w * 0.6, -h * 0.55, w, 2]); col(g, JO.pale, [-w * 0.8, 1, -w * 0.4, -h * 0.58, 0, -h * 0.95, 0, 1]); col(g, JO.ice, [w * 0.9, 2, w * 1.9, -h * 0.4, w * 1.8, 2]); }); }); g.globalAlpha = 1;
} });

X.kind('jonsnow_night', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), b = max(0, el - p.hit), a = min(1, el * 8) * (1 - u01((b - 0.2) * 2.4)), i, j, W0 = 74;
  g.globalAlpha = a * 0.55; g.save(); g.translate(x, y - 14); g.scale(1, up * 0.8); g.fillStyle = JO.deep; g.beginPath(); g.moveTo(-W0, 0); for (i = 0; i <= 12; i++) g.lineTo(-W0 + i * W0 / 6, -50 - 12 * hs(i, 3)); g.lineTo(W0, 0); g.closePath(); g.fill(); for (i = 0; i < 12; i++) { col(g, i % 3 ? JO.cold : JO.ice, [-W0 + i * W0 / 6 + 1, 0, -W0 + i * W0 / 6 + 1.5, -48 - 12 * hs(i, 3), -W0 + i * W0 / 6 + 5, -44 - 12 * hs(i, 3), -W0 + i * W0 / 6 + 7, 0]); } g.restore();
  for (i = 0; i < 14; i++) { var z = i / 14 * PI * 2 + 0.2, R = 50 + 9 * hs(i, 4), X0 = x + cos(z) * R * (1 + b * 1.6), Y0 = y - 2 + sin(z) * R * 0.6 + b * b * 90 - b * 20 * hs(i, 9), u = u01((el - hs(i, 6) * 0.25) * 6); if (b > 0) { at(g, X0, Y0, b * 9 * (hs(i, 2) - 0.5), 1, function () { g.globalAlpha = a; for (j = 0; j < 3; j++) col(g, [JO.ice, JO.pale, JO.deep][j], [j * 5 - 7, -6 - j * 3, j * 5 - 1, -1, j * 5 - 6, 6]); }); continue; }
    g.globalAlpha = a * u; col(g, JO.ink, [X0 - 8, Y0 + 13, X0 - 8, Y0 - 1, X0 - 5, Y0 - 9, X0, Y0 - 11, X0 + 5, Y0 - 9, X0 + 8, Y0 - 1, X0 + 8, Y0 + 13, X0 + 3, Y0 + 9, X0 - 3, Y0 + 13]); g.fillStyle = JO.cold; g.fillRect(X0 - 4.4, Y0 - 6, 3.4, 2.4); g.fillRect(X0 + 1, Y0 - 6, 3.4, 2.4); g.fillStyle = W; g.fillRect(X0 - 3.4, Y0 - 5.4, 1.4, 1.2); g.fillRect(X0 + 2, Y0 - 5.4, 1.4, 1.2); } g.globalAlpha = 1;
} });
both(function (big) {
  reg('jonsnow', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.3).castPose(JO.ice).sfx('swoosh').light(c.ux, c.uy, 44, JO.ice, 0.5, 0.6); if (big) c.fx('jonsnow_night', { x: c.ux, y: c.uy, hit: 0.6, dur: 1.25 }); else c.fx('jonsnow_wolf', { x: c.ux, y: c.uy, s: c.s, r: 42, dur: 0.95 }); },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [JO.pale, JO.ice, JO.cold];
      if (!last) { chips(c, cols); c.sfx(big ? 'dark' : 'wolfHowl').shake(0.12).spray(x, y - 1.5, cols, 14, c.s > 0 ? 0.3 : PI - 0.3, 0.6, { spd: 100, up: 0, life: 0.9, grav: 20, size: 2, spread: 60 }); c.at(0.26, function () { c.pose('sink', 0.22, 6).sfx('charge'); }); return; }
      c.fx('jonsnow_ice', { x: x, y: y, r: big ? 36 : 32, lean: c.lite, dur: big ? 0.9 : 0.85 }); if (big) c.fx('uf_slit', { x: x, y: y, lx: x, ly: y, jx: 0, jy: -5, a: -0.14 * c.s, len: 150, w: 5, core: W, c: JO.cold, dur: 0.55 });
      bang(c, big, 'junghyukGlass', x, y, JO.pale, cols, -PI / 2, 3); if (big) c.wash(JO.deep, 0.1, 0.9); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 44, w: 4, c: JO.ice, dust: JO.pale, dur: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: big ? 38 : 32, c: JO.deep, c2: JO.ice, dur: 2 });
    } });
});
X.sound && X.sound('wolfHowl', function (tone, noise) { tone(330, 620, 0.22, 'triangle', 0.12); tone(620, 540, 0.4, 'triangle', 0.12, 0.2); noise(0.6, 0.08, 1100, 0.7, 0, 'bandpass'); }, 1.4);


var IG = { ink: '#0d0a14', red: '#e0243c', deep: '#5a0c1e', violet: '#7c5cff', steel: '#ffd9de', gold: '#e0a24a' }, IGC = [IG.red, IG.red, IG.ink, IG.red, IG.deep];

X.kind('igris_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01((el - p.up) / 0.14), 1.6), a = min(1, el * 7) * (1 - u01((el - p.up - 0.34) * 4)), S = -PI / 2, D = Math.atan2(sin(p.a - S), cos(p.a - S)), A = S + D * q, L = p.len * out(el * 5), k = V.calmN ? 0 : Math.floor(el * 14), i; if (Math.abs(D) > 3) D = 3;
  g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.45; g.fillStyle = IG.deep; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.5, A, S, D > 0); g.closePath(); g.fill(); g.globalAlpha = a; g.fillStyle = IG.red; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.95, A, S, D > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.globalAlpha = a * 0.75; g.fillStyle = IG.deep; for (i = 0; i < 5; i++) { var z = L * (0.25 + i * 0.15), h = 9 + 8 * hs(i + k, 3), s = D > 0 ? -1 : 1; poly(g, [z - 5, s * p.w * 0.8, z + 5, s * p.w * 0.8, z - 7, s * (p.w + h)]); } sword(g, a, L, p.w, IGC); g.restore(); g.globalAlpha = 1;
} });

X.kind('igris_arch', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, i, a = 1 - u01((el - p.fin) * 4), n = 4, o = []; for (i = 0; i < n * 2; i++) o.push(i); function P(i) { var d = 18 + (i >> 1) * p.len / n, s = (i % 2 ? 1 : -1) * 21; return [cos(p.a) * d - sin(p.a) * s, sin(p.a) * d + cos(p.a) * s]; } o.sort(function (A, B) { return P(A)[1] - P(B)[1]; });
  o.forEach(function (i) { var u = out((el - p.t0[min(2, i >> 1)] - (i > 5 ? 0.05 : 0)) * 8), Q = P(i), s = i % 2 ? 1 : -1, H = 46; if (u <= 0) return; g.save(); g.beginPath(); g.rect(x + Q[0] - 60, y - 160, 120, 168 + Q[1]); g.clip(); at(g, x + Q[0], y + 8 + Q[1] + (1 - u) * H, -PI / 2 - s * 0.42 * (Math.abs(sin(p.a)) > 0.7 ? -1 : cos(p.a) < 0 ? -1 : 1) * (Math.abs(cos(p.a)) > 0.7 ? 0.75 : 1), 1, function () { sword(g, a, H, 4, IGC); }); g.restore(); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.4] : [0.55, 0.98], l0 = B.length - 1;
  if (!U.combo('w_igris' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.21, desc: '직선 5칸 양쪽에서 큰 칼이 짝지어 솟으며 세 번 베고, 임금에게 바친 칼로 그 길을 내리긋는다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [2.4, 1], k: 1.08, desc: '바쳐 든 큰 칼을 내리그어 직선 5칸을 베고, 갈라진 땅이 한 번 더 터진다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  reg('igris', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.45).castPose(IG.red).pose('sink', 0.4, 5).sfx('charge').light(c.ux, c.uy, 38, IG.red, 0.5, 0.5); if (big) { c.fx('igris_arch', { x: c.ux, y: c.uy, a: c.a0, len: 82, t0: [0.36, 0.52, 0.68], fin: B[3] + 0.18, dur: B[3] + 0.45 }); c.at(0.92, function () { c.fx('igris_blade', { x: c.o[0], y: c.o[1], a: c.a0, len: 100, w: 9, up: 0.38, dur: 1 }); c.pose('rise', 0.4, 5).sfx('charge'); }); } else c.fx('igris_blade', { x: c.ux, y: c.uy, a: c.a0, len: 84, w: 7, up: 0.44, dur: 1 }); },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.8), cols = [IG.red, IG.steel, IG.violet];
      if (big && !last) { var q = on(c, 1.4 + i * 1.4); c.sfx('slash').shake(0.18).burst(q[0], q[1], cols, 6, { spd: 60, up: 60, life: 0.5, grav: 120, size: 2 }); chips(c, cols, 2); return; }
      if (!big && last) { c.fx('emit', { x: m[0], y: m[1], rate: 16, n: 2, dur: 0.25, cols: cols, o: { spd: 36, up: 90, life: 0.6, grav: 120, size: 2 }, sp: 34 }); c.fx('igris_rift', { x: c.o[0], y: c.o[1], a: a, len: 82, dur: 0.6 }); c.boom('quakeHit').shake(0.26); }
      else { if (!c.calm) c.lunge(cos(a), sin(a)); bang(c, big, 'yoruCut', m[0], m[1], IG.steel, cols, a, 1.2); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 84, w: 2.6, c: IG.red, c2: IG.steel, grow: 0.12, dur: 2.2 }); if (big) { c.wash(IG.deep, 0.1, 0.9); c.fx('igris_rift', { x: c.o[0], y: c.o[1], a: a, len: 92, dur: 0.7 }); } }
      if (last) c.at(0.28, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, IG.violet, { dur: 0.55, rise: 6 }).sfx('shield'); });
    } });
});

X.kind('igris_rift', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, n = 9; for (i = 0; i < n; i++) { var u = out(f * 6 - i * 0.22), d = 14 + p.len * i / n, h = (14 + 16 * hs(i, p.sd)) * u * (1 - u01((f - 0.5) * 2)), s = (i % 2 ? 1 : -1) * 4; if (h <= 0) continue; at(g, x + cos(p.a) * d - sin(p.a) * s, y + 7 + sin(p.a) * d + cos(p.a) * s, (hs(i, 4) - 0.5) * 0.7, 1, function () { g.globalAlpha = 1 - u01((f - 0.6) * 2.5); col(g, IG.red, [-5, 1, 0, -h, 5, 1]); col(g, IG.ink, [-2.6, 1, 0, -h * 0.7, 2.6, 1]); }); } g.globalAlpha = 1; } });


var WD = { gold: '#ffcf3f', pale: '#fffbd6', deep: '#a8651a', skin: '#e2a57c', skin2: '#b87450', steel: '#e6edf8', gray: '#8a97b2', red: '#d6303c' };

X.kind('wonder_lasso', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), pl = u01((el - p.pull) * 7), a = 1 - u01((el - p.pull - 0.22) * 4), n = 40, i, L = p.len * q, w = (V.calmN ? 0 : el * 13), amp = 9 * (1 - pl); frame(g, x, y - 4, p.a, function () {
    function Y(t) { return sin(t * 9 - w) * amp * sin(PI * min(1, t * 1.2)) * (1 - 0.4 * q); } [[WD.gold, 5.5, 0.3], [WD.deep, 2.9, 1], [WD.gold, 1.9, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(8 + L * i / n, Y(i / n)); g.stroke(); }); g.fillStyle = WD.pale; for (i = 1; i < 16; i++) at(g, 8 + L * i / 16, Y(i / 16), 0.8, 1, function () { g.fillRect(-1.6, -0.5, 3.2, 1); });
    if (q < 1) { g.lineWidth = 2.6; g.strokeStyle = WD.gold; g.globalAlpha = a; g.beginPath(); g.ellipse(8 + L + 13, 0, 14, 10, sin(w) * 0.3, 0, 7); g.stroke(); } });
  p.at.forEach(function (Q, j) { var u = u01((el - Q[2]) * 7); if (u <= 0) return; var r = 17 - 8 * out(u) - 2 * pl; for (i = 0; i < 3; i++) { [[WD.deep, 2.6], [WD.gold, 1.7]].forEach(function (C) { g.globalAlpha = a; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(Q[0] * 16 + 8, Q[1] * 16 + 1 + i * 4.2, r, r * 0.42, 0, 0, 7); g.stroke(); }); } }); g.globalAlpha = 1;
} });

X.kind('wonder_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01(el / p.hit), 3), bk = out((el - p.hit) * 6) * 3, a = min(1, el * 9) * (1 - u01((el - p.hit - 0.32) * 4)), z = p.z; [-1, 1].forEach(function (s) { at(g, x + s * (46 * (1 - q) + bk) * z, y - 16 + 12 * (1 - q), s * -0.72, [s * z, z], function () { [[WD.skin2, 1.5], [WD.skin, 0]].forEach(function (C) { var o = C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(38, 9 + o); g.quadraticCurveTo(20, 13 + o, 0, 7 + o); g.lineTo(-22, 5 + o); g.lineTo(-22, -5 - o); g.lineTo(0, -7 - o); g.quadraticCurveTo(20, -12 - o, 38, -8 - o); g.closePath(); g.fill(); g.beginPath(); g.ellipse(-28, 0, 9 + o, 8.4 + o, 0, 0, 7); g.fill(); }); g.fillStyle = WD.skin2; for (var i = 0; i < 3; i++) g.fillRect(-35, -4 + i * 3.8, 8, 1.1);
    col(g, WD.gray, [-19, -8, 8, -11, 8, 11, -19, 8]); col(g, WD.steel, [-17, -7, 6, -9.6, 6, 2, -17, 1]); col(g, WD.gold, [-20, -8.6, -16, -9, -16, 9, -20, 8.6]); col(g, WD.gold, [5, -11.4, 9, -12, 9, 12, 5, 11.4]); }); });
  var b = el - p.hit; if (b > 0) at(g, x, y - 16, 0, 1, function () { var u = out(b * 5); g.globalAlpha = 1 - u01(b * 3); g.fillStyle = W; for (var i = 0; i < 8; i++) { g.rotate(PI / 4); lens(g, 4, (i % 2 ? 26 : 44) * u * z, 3.4 * (1 - u * 0.5)); g.fill(); } }); g.globalAlpha = 1;
} });

X.kind('wonder_wave', { L: 1, draw: function (g, p, f, time, V, x, y) { frame(g, x, y - 5, p.a, function () { for (var i = 0; i < p.n; i++) { var q = u01(f * 1.6 - i * 0.13), r = 14 + p.len * X.ease(q), h = p.h * (0.5 + 0.5 * q); if (q <= 0 || q >= 1) continue; lay(g, (1 - q * q) * (i ? 0.7 : 1), WD.gold, i % 2 ? WD.steel : WD.gold, WD.pale, function (m) { g.beginPath(); g.arc(0, 0, r + 3 * m, -h, h); g.arc(-7 * m, 0, r + 2, h * 0.97, -h * 0.97, true); g.closePath(); g.fill(); }); } }); g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.5, 0.64, 0.78, 1.42] : [0.34, 0.52, 0.94], l0 = B.length - 1;
  if (!U.combo('w_wonder' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '두 팔찌를 부딪쳐 퍼지는 물결로 직선 5칸을 세 번 치고, 더 크게 부딪쳐 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1.8], k: 1.17, desc: '빛나는 올가미를 던져 직선 5칸을 후려치고, 묶어서 조인 뒤 힘껏 당긴다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 팔찌로 막아 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  reg('wonder', big, {
    cast: function (c) {
      open(c).dim(B[l0] + 0.45).castPose(WD.gold).light(c.ux, c.uy, 38, WD.gold, 0.5, 0.5); if (big) { c.pose('rise', 0.4, 3).sfx('charge'); c.fx('wonder_arms', { x: c.ux, y: c.uy, z: 0.62, hit: 0.46, dur: 0.95 }); c.at(1.0, function () { c.pose('sink', 0.38, 5).sfx('charge').ring(c.o[0], c.o[1], 44, WD.gold, { inv: 1, dur: 0.36 }); c.fx('wonder_arms', { x: c.o[0], y: c.o[1], z: 1.05, hit: 0.4, dur: 0.95 }); }); }
      else { var T = []; c.pose('spin', 0.2, 2).sfx('swoosh'); c.who(false, function (x, y) { T.push([x, y, 0.46 + T.length * 0.04]); }, 5); c.at(0.14, function () { T.forEach(function (t) { t[2] -= 0.14; }); c.fx('wonder_lasso', { x: c.o[0], y: c.o[1], a: c.a0, len: 80, go: 0.26, pull: 0.76, at: T, dur: 1.2 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.8), cols = [WD.gold, WD.pale, big ? WD.steel : WD.deep];
      if (big && (!i || last)) { c.fx('wonder_wave', { x: c.o[0], y: c.o[1], a: a, len: last ? 100 : 78, h: last ? 0.8 : 0.6, n: last ? 5 : 4, dur: last ? 0.75 : 0.55 }); c.sfx('stibuClang'); }
      if (!last) { c.sfx(big ? 'quakeHit' : 'slash').shake(0.18); chips(c, cols, 3); return; }
      if (!big && !c.calm) c.pose('back', 0.26, 8); bang(c, big, big ? 'stibuClang' : 'soroCut', big ? c.o[0] : m[0], big ? c.o[1] : m[1], WD.pale, cols, big ? a : a + PI, big ? 0.9 : 1.2); if (big) { c.sfx('quakeHit').streak(8, a, WD.gold, 0.4, 0.25); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 86, w: 2, c: WD.gold, c2: WD.pale, grow: 0.15, dur: 2 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, WD.steel, { dur: 0.55, rise: 6 }).sfx('shield'); });
    } });
});


var GM = { ink: '#1a1714', iron: '#7e8798', steel: '#eef2f8', gold: '#e9b04a', wood: '#6f4626', fire: '#ff8a3a', stone: '#8d857a', dark: '#544c44' };
function axe(g, L) {      // 양날 도끼: 자루 끝이 원점, 머리가 +x 끝
  g.fillStyle = GM.ink; g.fillRect(-2, -2.6, L + 6, 5.2); g.fillStyle = GM.wood; g.fillRect(-1, -1.6, L + 4, 3.2); [-1, 1].forEach(function (s) { [[GM.ink, 1.5], [GM.iron, 0]].forEach(function (C) { var o = C[1], h = L * 0.68; g.fillStyle = C[0]; g.beginPath(); g.moveTo(L - 4 - o, 0); g.quadraticCurveTo(L - 3 - o, s * h * 0.56, L - h * 0.82 - o * 1.4, s * (h * 0.62)); g.quadraticCurveTo(L - h * 0.42, s * (h * 1.12 + o), L, s * (h * 1.1 + o)); g.quadraticCurveTo(L + h * 0.42, s * (h * 1.12 + o), L + h * 0.82 + o * 1.4, s * (h * 0.62)); g.quadraticCurveTo(L + 3 + o, s * h * 0.56, L + 4 + o, 0); g.closePath(); g.fill(); }); var h = L * 0.68; g.fillStyle = GM.steel; g.beginPath(); g.moveTo(L - h * 0.82, s * h * 0.62); g.quadraticCurveTo(L - h * 0.42, s * h * 1.12, L, s * h * 1.1); g.quadraticCurveTo(L + h * 0.42, s * h * 1.12, L + h * 0.82, s * h * 0.62); g.quadraticCurveTo(L, s * h * 1.05, L - h * 0.82, s * h * 0.62); g.fill(); }); g.fillStyle = GM.gold; g.fillRect(L - 5, -4, 10, 8); g.fillStyle = GM.ink; g.fillRect(L - 1.5, -1.5, 3, 3);
}

X.kind('gimli_roll', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.go), a = min(1, el * 9) * (1 - u01((el - p.go - 0.06) * 6)), d = 6 + p.len * (p.arc ? q : X.ease(q)), h = p.arc ? sin(PI * q) * p.arc : 5 + Math.abs(sin(q * PI * 3)) * 5, rot = p.s * (V.calmN ? q * 4 : el * 17), i; at(g, x + cos(p.a) * d, y - h + sin(p.a) * d, 0, 1, function () { for (i = 0; i < 2; i++) { var b = rot + i * PI; g.globalAlpha = a * 0.4; g.fillStyle = i ? GM.fire : GM.steel; g.beginPath(); g.arc(0, 0, p.r * 1.3, b, b - p.s * 1.7, p.s > 0); g.arc(0, 0, p.r * 0.7, b - p.s * 1.5, b, p.s < 0); g.closePath(); g.fill(); } g.globalAlpha = a; g.rotate(rot); g.translate(-p.r * 0.3, 0); axe(g, p.r * 1.25); }); g.globalAlpha = 1;
} });

X.kind('gimli_split', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = Math.pow(u01(el / p.hit), 2.4), b = max(0, el - p.hit), a = min(1, el * 9) * (1 - u01((b - 0.42) * 3)), i, s = cos(p.a) < -0.1 ? -1 : 1, X1 = x + cos(p.a) * p.len * 0.55, Y1 = y + sin(p.a) * p.len * 0.55;
  if (b > 0) { var o = []; for (i = 0; i < 12; i++) { var d = 10 + p.len * (i >> 1) / 5.4, w = (i % 2 ? 1 : -1) * (15 + 5 * hs(i, 3)); o.push([x + cos(p.a) * d - sin(p.a) * w, y + 8 + sin(p.a) * d + cos(p.a) * w, i]); } frame(g, x, y + 5, p.a, function () { g.globalAlpha = a; [[GM.fire, 1.35], [GM.ink, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(8, 0); for (i = 1; i < 9; i++) g.lineTo(8 + p.len * i / 9, -(5 + 4 * hs(i, 6)) * C[1] * out(b * 7)); g.lineTo(14 + p.len, 0); for (i = 8; i > 0; i--) g.lineTo(8 + p.len * i / 9, (5 + 4 * hs(i, 9)) * C[1] * out(b * 7)); g.closePath(); g.fill(); }); });
    o.sort(function (A, B) { return A[1] - B[1]; }); o.forEach(function (O) { var u = out((b - (O[2] >> 1) * 0.02) * 8), H = (15 + 16 * hs(O[2], 5)) * u; g.globalAlpha = a; g.fillStyle = GM.dark; g.fillRect(O[0] - 5, O[1] - H, 10, H); g.fillStyle = GM.stone; g.fillRect(O[0] - 4, O[1] - H, 5, H); g.fillRect(O[0] - 6.5, O[1] - H - 3, 13, 3.4); g.fillStyle = GM.gold; g.fillRect(O[0] - 2, O[1] - H * 0.7, 3, 3); }); }
  at(g, X1 - s * 30 * (1 - q), Y1 + 2 - 74 * (1 - q), 0, [s, 1], function () { g.rotate(-1.9 + 2.75 * q); g.translate(-36, 0); g.globalAlpha = a; axe(g, 40); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.66, 0.84, 1.0, 1.62] : [0.36, 0.52, 0.68, 1.06], l0 = B.length - 1;
  if (!U.combo('w_gimli' + (big ? '_x' : ''), big ? { beats: B, w: [1.6, 1, 1, 3.6], k: 1.08, desc: '높이 던져져 직선 4칸에 떨어지며 도끼로 세 번 찍고, 땅이 갈라지도록 크게 내리찍는다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '도끼를 굴려 직선 4칸을 세 번 찍고, 달려들어 한 번 더 찍는다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' })) return;
  reg('gimli', big, {
    cast: function (c) {
      open(c).dim(B[l0] + 0.45).castPose(GM.gold).light(c.ux, c.uy, 34, GM.gold, 0.5, 0.4); var o = c.o, a = c.a0;
      if (big) { c.pose('hop', 0.62, 26).sfx('leap'); c.at(0.06, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 19, len: 44, arc: 62, go: 0.6, dur: 0.76 }); }); c.at(0.8, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 19, len: 62, go: 0.24, dur: 0.4 }); }); c.at(1.22, function () { c.pose('hop', 0.42, 18).sfx('charge'); c.fx('gimli_split', { x: o[0], y: o[1], a: a, len: 74, hit: 0.4, dur: 1.2 }); }); }
      else { c.pose('back', 0.28, 5).sfx('swoosh'); c.at(0.22, function () { c.fx('gimli_roll', { x: o[0], y: o[1], a: a, s: c.s, r: 21, len: 62, go: 0.5, dur: 0.66 }); }); c.at(0.8, function () { c.pose('back', 0.24, 7); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, q = on(c, big ? [2.6, 1.6, 3.6][i] || 3 : 1.4 + i), m = on(c, 2.6), cols = [GM.steel, GM.gold, GM.stone];
      if (!last) { c.sfx('quakeHit').shake(big && !i ? 0.3 : 0.18).burst(q[0], q[1] + 0.3, [GM.stone, GM.dark, GM.gold], 8, { spd: 66, up: 74, life: 0.5, grav: 190, size: 3 }); if (!i || !big) c.fx('crack', { x: q[0], y: q[1] + 0.3, r: 15, n: 5, c: GM.fire, dur: 1.5 }); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), GM.gold, 0.4, 0.5); if (!big) { c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: 62, w: 3, c: GM.fire, c2: GM.gold, grow: 0.12, dur: 2 }); c.fx('gimli_chop', { x: m[0], y: m[1], s: c.s, dur: 0.6 }); }
      bang(c, big, 'quakeHit', m[0], m[1], GM.gold, [GM.stone, GM.steel, GM.gold, GM.fire], -PI / 2, 2.6); c.fx('shock', { x: m[0], y: m[1] + 0.2, r0: 6, r: big ? 58 : 40, w: 5, c: GM.gold, dust: GM.stone, dur: 0.5 });
    } });
});
X.kind('gimli_chop', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = Math.pow(u01(f * 5), 2), a = 1 - u01((f - 0.55) * 2.3); at(g, x - p.s * 16, y + 4, 0, [p.s, 1], function () { var A = -2.2 + 2.3 * q; g.globalAlpha = a * 0.5; g.fillStyle = GM.steel; g.beginPath(); g.arc(0, 0, 52, -2.2, A); g.arc(0, 0, 28, A, -2.2, true); g.closePath(); g.fill(); g.rotate(A); g.globalAlpha = a; axe(g, 38); }); g.globalAlpha = 1; } });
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
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function flame(g, C, x, y, w, h, bend, a) {      // 끝이 휘는 불꽃 한 잎
  [[1.22, C[0], 0.5],[1, C[1], 1],[0.66, C[2], 1],[0.36, C[3], 1]].forEach(function (m) { var u = w * m[0], v = h * m[0]; g.globalAlpha = a * m[2]; g.fillStyle = m[1]; g.beginPath(); g.moveTo(x - u * 0.6, y); g.quadraticCurveTo(x - u * 1.5, y - v * 0.42, x - u * 0.2 + bend * 0.2, y - v * 0.62); g.quadraticCurveTo(x + bend * 0.2, y - v * 0.8, x + bend, y - v); g.quadraticCurveTo(x + bend * 0.4 + u * 0.9, y - v * 0.7, x + u * 0.7 + bend * 0.2, y - v * 0.46); g.quadraticCurveTo(x + u * 1.35, y - v * 0.2, x + u * 0.6, y); g.quadraticCurveTo(x, y + u * 0.45, x - u * 0.6, y); g.fill(); });
}
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }


function davi(sid, big) {
  var B = big ? [0.42,0.56,0.7,0.84,1.34] : [0.42,0.58,0.74,1.16];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.4] : [1,1,1,1.8], k: big ? 1.19 : 1.19, desc: big ? '나는 기계 셋이 2칸 반경에 폭탄을 다섯 번 떨어뜨려 모두 더해 210%와 긴 화상. 둘레 2칸 아군에게 보호막(공격의 120%). 약점: 발명품은 가끔 고장 난다. 셋에 하나는 절반만 나간다.' : '나는 기계로 날아올라 2칸 반경에 폭탄을 네 번 떨어뜨려 모두 더해 160%와 화상. 내려와서 보호막(공격의 100%). 약점: 발명품은 가끔 고장 난다. 셋에 하나는 절반만 나간다.' });
  reg(sid, 'davinci', big, {
    motion: big ? '날틀 셋이 날개를 접어 방패로' : '톱니 날틀의 두 겹 폭탄',
    cast: function (c) { con(c); DS.wingMill.start(c, big); },
    pulse: function (c) { DS.wingMill.tap(c, false); },
    beat: function (c, i, last) { DS.wingMill.tap(c, last); },
    cancel: function (c) { DS.wingMill.cancel(c); }
  });
}


function hong8(sid, big) {
  var B = big ? [0.22,0.33,0.44,0.55,1.08] : [0.24,0.38,0.52,0.96];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.7], k: big ? 1.263 : 1.255, desc: big ? '분신 여덟이 사방에서 하나씩 뛰어들어 적 여섯을 벤다. 모두 더해 220%, 표식(+25%). 다 벤 뒤 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' : '동에 번쩍 서에 번쩍, 적 넷을 네 번 베어 모두 더해 180%, 표식. 다 벤 뒤 다른 자리로 사라진다. 약점: 보통 적에게 세고, 강적에게는 약하다.' });
  reg(sid, 'honggildong', big, {
    motion: big ? '분신 여덟이 번갈아 베기' : '',
    cast: function (c) { con(c); DS.tales.start(c, big, c.s0); },
    pulse: function (c) { DS.tales.cut(c, false); },
    beat: function (c, i, last) { DS.tales.cut(c, last); },
    cancel: function (c) { DS.tales.cancel(c); }
  });
}


var DN = [['#1c1218', '#3c2028', '#c82c20'],['#14301e', '#2c5a38', '#9ac060'],['#5a4028', '#8c6a40', '#f0dca0']], FI = ['#8c1408', '#ff5a14', '#ffb42a', '#fff4c0'];
function wyrm(g, C, u, a) {      // 옆모습으로 나는 용 (앞이 +x). u = 날개의 높이 1 … -1
  function wing(dx, m, z) { poly(g, m, [[10 + dx, -8],[3 + dx, -32 * u - 4],[12 + dx, -60 * u],[-18 + dx, -68 * u],[-62 + dx, -50 * u],[-45 + dx, -36 * u],[-48 + dx, -16 * u - 2],[-30 + dx, -22 * u - 2],[-26 + dx, -5],[-10 + dx, -6]]); if (z) { g.strokeStyle = C[2]; g.lineWidth = 1.5; g.beginPath(); [[-60,-50],[-46,-18],[-27,-8]].forEach(function (q) { g.moveTo(11 + dx, -58 * u); g.lineTo(q[0] + dx, q[1] * u); }); g.stroke(); } }
  g.globalAlpha = a; wing(16, C[0]); var B = [[-32,-6],[-20,-12],[-10,-9],[0,-14],[8,-10],[18,-16],[24,-13],[32,-18],[35,-14],[37,-22],[44,-13],[55,-8],[62,0],[59,3],[48,-1],[56,8],[51,10],[42,4],[33,-3],[24,0],[13,6],[3,8],[6,16],[1,14],[-3,17],[-8,7],[-13,17],[-18,13],[-20,4],[-36,2],[-54,7],[-70,3],[-82,7],[-92,-4],[-80,-8],[-70,-4],[-54,0]]; poly(g, C[0], B); poly(g, C[1],[[-30,-4],[-8,-8],[14,-9],[34,-12],[44,-10],[57,-2],[44,-4],[32,-6],[20,-4],[4,1],[-18,0]]); poly(g, C[2],[[33,-3],[24,0],[13,6],[3,8],[-8,7],[-20,4],[0,4],[18,-2]]); poly(g, '#ffe060', [[44,-9],[50,-7],[45,-6.4]]); wing(0, C[1], 1);
}
X.kind('dany_drag', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길 위를 지나며 아래로 불을 뿜고 솟아 사라진다
  var el = f * p.dur, q = sg(el, 0, p.go), up = sg(el, p.go, p.dur), s = p.s, dx = cos(p.a), dy = sin(p.a), d = p.len * (-0.25 + 0.95 * q + up * 0.75), a = min(1, f * 9) * min(1, (1 - f) * 5), u = V.calmN ? 0.7 : 0.25 + 0.75 * sin(el * 10 + p.sd), bx = x + dx * d + (Math.abs(dx) < 0.3 ? s * up * 60 : 0), by = y + dy * d - p.h - up * up * 70 - u * 4, mx = bx + s * 58 * p.sz, my = by + 4 * p.sz, i, j, P, k = kn(V, el, 18), gx, gy;
  if (el > p.t0 && el < p.go) { gx = x + dx * (d + 42) + (Math.abs(dx) < 0.3 ? s * 14 : 0); gy = y + dy * (d + 42) + 6; [[1.5, FI[0], 0.5],[1.12, FI[1], 1],[0.74, FI[2], 1],[0.36, FI[3], 1]].forEach(function (m, z) { P = []; for (i = 0; i <= 6; i++) { j = i / 6; P.push([mx + (gx + s * 22 - mx) * j, my + (gy - my) * j * (0.7 + 0.3 * j) + (hs(i + k, 3 + z) - 0.5) * 7 * j]); } g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (v) { return (2 + 13 * v) * m[0] * p.sz; }); }); }
  put(g, bx, by, s * p.sz, p.sz, 0.1 - up * 0.5, function () { wyrm(g, DN[p.c], u, a); });
} });
X.kind('dany_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길을 따라 차례로 솟는 불의 벽
  var el = f * p.dur, n = p.n, i, t, h, a = f > 0.68 ? (1 - f) / 0.32 : 1, k = V.calmN ? 0 : el * 13, dx = cos(p.a), dy = sin(p.a), r, rows = p.rows; for (r = 0; r < rows; r++) for (i = 0; i < n; i++) { t = sg(el, i / n * p.run, i / n * p.run + 0.12); if (!t) continue; h = p.h * out(t) * (0.8 + 0.3 * sin(k + i * 1.7 + r)) * (1 - r * 0.1); var z = r - (rows - 1) / 2, j = (i + 0.5 + r * 0.4) / n * p.len; flame(g, FI, x + dx * j - dy * z * 15, y + 8 + dy * j + dx * z * 11, h * 0.24, h, p.s * (3 + sin(k + i) * 4), a * 0.94); } g.globalAlpha = 1;
} });
function dany(sid, big) {
  reg(sid, 'daenerys', big, {
    cast: function (c) { con(c); var a = c.a0, L = (big ? 6 : 5) * 16, s = c.s0, o = c.o; c.dim(big ? 1.6 : 1.2).castPose(FI[2]).sfx('fallWhistle'); function D(d, cc, sz, h, off) { c.at(d, function () { c.fx('dany_drag', { x: o[0] - sin(a) * off, y: o[1] + cos(a) * off, a: a, s: s, len: L, sz: sz, h: h, c: cc, t0: 0.12, go: 0.62, dur: 1.3 }); }); } if (big) { D(0.2,1,0.5,74,-1.4); D(0.32,2,0.52,40,1.6); } D(0,0, big ? 0.92 : 0.8, big ? 56 : 48,0); },
    beat: function (c, i, last) {
      var a = c.a0, L = big ? 6 : 5, o = c.o, x = o[0] + cos(a) * 0.5, y = o[1] + sin(a) * 0.5, ex = o[0] + cos(a) * L * 0.6, ey = o[1] + sin(a) * L * 0.6; c.boom('fireRoar').shake(i ? 0.3 : 0.16).stop(i ? 0.06 : 0.03).light(ex, ey, 44, FI[1], 0.8, i ? 0.7 : 0.35);
      c.hits(function (hx, hy) { c.burst(hx, hy, [FI[1], FI[2], '#4a2418'], i ? 5 : 3, { spd: 90, up: 70, life: 0.5, size: 2.1 }); }, 5); if (!i) { c.fx('dany_wall', { x: x, y: y, a: a, s: c.s0, len: L * 16, n: 5, rows: 1, h: 22, run: 0.24, dur: 0.6 }); return; }
      c.fx('dany_wall', { x: x, y: y, a: a, s: c.s0, len: L * 16, n: c.lite ? 5 : 6, rows: big ? 2 : 1, h: big ? 56 : 42, run: 0.2, dur: big ? 0.88 : 0.8 }); c.fx('uf_scar', { x: x, y: y + 0.35, a: a, len: L * 16, w: big ? 4 : 3, c: FI[1], c2: FI[2], grow: 0.24, dur: 2.7 });
      c.at(0.24, function () { c.boom('boom').shake(big ? 0.45 : 0.28).stop(big ? 0.08 : 0.05).flash(FI[2], big ? 0.09 : 0.06); if (big) c.wash(FI[1], 0.1,0.8); bits(c, ex, ey, [FI[1], FI[2], '#3a1c14'], big ? 20 : 12); c.fx('crack', { x: ex, y: ey + 0.3, r: big ? 36 : 26, n: 8, c: FI[1], dur: 2.4 }); });
    } });
}








var SE = { gold: '#ffdc5a', pale: '#fffbe4', pink: '#ff7ab8', rose: '#e03c88', navy: '#2a3a8c', moon: '#fff4c4', shade: '#e8c878', sky: '#a8d4ff' };
function cres(g, r, w) { g.beginPath(); g.arc(0, 0, r, 1.1, PI * 2 - 1.1); g.quadraticCurveTo(-r * w, 0, cos(1.1) * r, sin(1.1) * r); g.closePath(); g.fill(); }      // 오른쪽이 트인 초승달
function heart(g, x, y, r) { g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.2, x - r * 0.9, y - r * 1.3, x, y - r * 0.4); g.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.7, y - r * 0.2, x, y + r); }
X.kind('sera_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 톱날처럼 도는 금빛 머리띠
  var P = p.P, N = P.length - 1, h = min(1, f / 0.9), a = min(1, f * 10) * min(1, (1 - f) * 8), b = at(P, h * N), T = [], i, k = V.calmN ? 0 : f * p.dur * 24; for (i = 0; i <= 12; i++) T.push(at(P, max(0, h - 0.42 * (1 - i / 12)) * N)); g.globalAlpha = a * 0.6; g.fillStyle = SE.pink; band(g, T, function (v) { return 6.5 * v; }); g.globalAlpha = a; g.fillStyle = SE.pale; band(g, T, function (v) { return 2 * v; }); put(g, b[0], b[1], 1,0.7, k, function () { g.globalAlpha = a * 0.3; disc(g, SE.gold, 0,0,17); g.globalAlpha = a; g.fillStyle = SE.gold; for (i = 0; i < 3; i++) { g.rotate(PI * 2 / 3); pts(g, [[4,-13],[13,-11],[20,0],[12,-4]]); g.fill(); } g.strokeStyle = SE.gold; g.lineWidth = 4; ell(g, 0,0,11,11); g.stroke(); g.strokeStyle = SE.pale; g.lineWidth = 1.6; ell(g, 0,0,11,11); g.stroke(); disc(g, SE.rose, 11,0,3); });
} });
X.kind('sera_girl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 큰 달 앞에 선, 두 갈래 긴 머리의 그림자
  var el = f * p.dur, o = out(f * 4), a = min(1, f * 6) * min(1, (1 - f) * 5), w = V.calmN ? 0 : sin(el * 4) * 5, i, C = SE.navy, r = p.r * o; y -= p.r * 0.8 + 8; g.globalAlpha = a * 0.25; disc(g, SE.moon, x, y, r * 1.22); g.globalAlpha = a * 0.95; if (p.full) { disc(g, SE.moon, x, y, r); g.globalAlpha = a * 0.5; disc(g, SE.shade, x - r * 0.4, y - r * 0.3, r * 0.2); disc(g, SE.shade, x + r * 0.45, y + r * 0.2, r * 0.14); disc(g, SE.shade, x - r * 0.15, y + r * 0.55, r * 0.17); } else { g.save(); g.translate(x, y); g.rotate(-0.5); g.fillStyle = SE.moon; cres(g, r, 1.45); g.restore(); }
  put(g, x, y + p.r * 0.95, p.sz, p.sz, 0, function () { g.globalAlpha = a; for (i = -1; i <= 1; i += 2) { g.fillStyle = C; band(g, [[i * 6,-53],[i * 15,-48],[i * 20 + w, -30],[i * 19 + w * 1.6,-10],[i * 27 + w * 2,6]], function (v) { return 3 * (1 - v * 0.75) + 0.4; }); disc(g, C, i * 6,-55,3.8); } disc(g, C, 0,-49,6.6,7); poly(g, C, [[-4,-43],[4,-43],[6,-36],[4,-27],[14,-15],[7,-16],[0,-12],[-7,-16],[-14,-15],[-4,-27],[-6,-36]]); poly(g, C, [[-5,-17],[-1,-15],[-2,0],[-6,3],[-6,-4]]); poly(g, C, [[1,-15],[6,-17],[9,-4],[10,3],[5,2]]); poly(g, C, [[-5,-40],[-14,-33],[-5,-28],[-5,-31],[-9,-33],[-4,-36]]); poly(g, C, [[4,-41],[15,-48],[23,-58],[25,-56],[17,-45],[5,-36]]); poly(g, SE.rose, [[0,-38],[-8,-42],[-7,-34],[0,-37],[7,-34],[8,-42]]); g.save(); g.translate(25,-64); g.rotate(-PI / 2); g.fillStyle = SE.gold; cres(g, 8,1.2); g.restore(); });
} });
X.kind('sera_love', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하트가 겹겹이 피고, 작은 하트가 흩어진다
  var o = out(f * 2.8), a = f > 0.5 ? (1 - f) * 2 : 1, i, b, d, r = p.r * o; y -= 6; [[SE.rose, 1.14,0.9],[SE.pink, 1,1],[SE.pale, 0.66 - f * 0.3,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); heart(g, x, y, r * m[1]); g.fill(); }); g.fillStyle = SE.pink; g.globalAlpha = a; g.beginPath(); for (i = 0; i < p.n; i++) { b = i / p.n * PI * 2; d = p.r * (0.9 + o); heart(g, x + cos(b) * d * 1.2, y + sin(b) * d * 0.75,5.5 * (1 - f * 0.4)); } g.fill(); g.fillStyle = SE.gold; for (i = 0; i < 4; i++) star4(g, SE.gold, x + (hs(i, p.sd) - 0.5) * p.r * 3, y + (hs(i, p.sd + 2) - 0.5) * p.r * 1.6,5 * (1 - f)); g.globalAlpha = 1;
} });
X.kind('sera_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 달에서 쏟아지는 분홍 리본의 나선
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, h = out(f * 4), a = f > 0.65 ? (1 - f) / 0.35 : 1, L = Math.hypot(tx - x, ty - y), i, s, P, k = V.calmN ? 0 : f * p.dur * 16; U.frame(g, x, y, Math.atan2(ty - y, tx - x), function () { g.globalAlpha = a * 0.4; poly(g, SE.pale, [[0,-4],[L * h, -p.w],[L * h, p.w],[0,4]]); for (s = 0; s < 3; s++) { P = []; for (i = 0; i <= 14; i++) { var u = i / 14 * h; P.push([L * u, sin(u * 9 - k + s * 2.1) * (4 + p.w * u)]); } g.globalAlpha = a; g.fillStyle = [SE.pink, SE.gold, SE.sky][s]; band(g, P, function (v) { return 1 + 2.6 * v; }); } }); g.globalAlpha = 1;
} });
function sera(sid, big) {
  var B = big ? [0.34,0.47,0.6,0.73,1.3] : [0.32,0.46,0.6,1], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.7], k: big ? 1.286 : 1.275, desc: big ? '빛나는 머리띠로 적 넷을 네 번 치고, 보름달을 등지고 분홍빛을 쏟는다. 모두 더해 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮추고 둘레 3칸 아군을 조금 회복한다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '머리띠를 던져 적 넷을 세 번 치고, 초승달 앞에서 마지막 한 번. 모두 더해 공격의 190%만큼 마법 피해. 공격을 9초 동안 20% 낮춘다. 변신하는 동안에는 아무도 안 때린다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'sera', big, {
    cast: function (c) { con(c); var s = c.s0, Q = marks(c).sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }), R = [[c.o[0], c.o[1] - 1]], M = mid(Q, c); Q.slice(0,5).forEach(function (q, i) { R.push([q[0] + (i % 2 ? 0.8 : -0.8), q[1] - 0.6],[q[0] + (i % 2 ? -0.7 : 0.7), q[1] + 0.3]); }); R.push([M[0] + s * 3, M[1] - 2.6],[c.o[0], c.o[1] - 2]); c.dim(big ? 1.8 : 1.3).castPose(SE.gold).sfx('charge'); c.at(0.14, function () { c.sfx('whirl').fx('sera_disc', { x: c.o[0], y: c.o[1], P: trail(R.map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 9), dur: B[n] - 0.24 }); }); c.at(B[n] - (big ? 0.66 : 0.5), function () { c.sfx('holy').fx('sera_girl', { x: c.o[0] - s * 0.4, y: c.o[1], r: big ? 42 : 28, sz: big ? 1 : 0.72, full: big, dur: big ? 1.35 : 1 }); }); c.at(B[n] - 0.14, function () { c.fx('sera_beam', { x: c.o[0] + 0.6, y: c.o[1] - (big ? 5.4 : 3.9), x1: M[0], y1: M[1], w: big ? 17 : 10, dur: big ? 0.75 : 0.5 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('slash').shake(0.1); Q.slice(0,5).forEach(function (q) { c.burst(q[0], q[1],[SE.gold, SE.pink, SE.pale], 3, { spd: 80, up: 30, life: 0.35, size: 2 }); }); return; }
      c.boom('ward').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.06).flash(SE.pale, big ? 0.1 : 0.07).light(M[0], M[1], 44, SE.pink, 0.8,0.5); if (big) c.wash(SE.pink, 0.1,0.8); c.fx('sera_love', { x: M[0], y: M[1], r: big ? 32 : 24, n: big ? 10 : 7, dur: big ? 0.72 : 0.6 }); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 34 : 24, n: 7, c: SE.pink, dur: 1.8 }); bits(c, M[0], M[1],[SE.pink, SE.gold, SE.pale], big ? 18 : 12, { spd: 110, up: 70, grav: 80, life: 0.8, size: 2.2 });
    } });
}


var KA = { blue: '#2f62c8', dark: '#173578', red: '#e02a38', deep: '#861020', hair: '#ffd860', skin: '#f8d4b0', air: '#d8ecff' };
X.kind('kara_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 구름에 구멍을 내고 주먹부터 떨어진다. 붉고 푸른 꼬리
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8, u = sg(el, 0,0.13), q = sg(el, 0.16, p.go), a = el > p.go ? 1 - sg(el, p.go, p.dur) : 1, i, b, k = kn(V, el, 18), Y = ty - 150, h; if (el < 0.16) { h = 170 * u; g.globalAlpha = 1 - u * 0.4; poly(g, KA.red, [[x - 6, y + 4],[x, y - h],[x, y + 4]]); poly(g, KA.blue, [[x, y + 4],[x, y - h],[x + 6, y + 4]]); } h = sg(el, 0.1, p.dur); if (h > 0) { g.globalAlpha = 0.85 * (1 - h); g.fillStyle = W; g.beginPath(); for (i = 0; i < 12; i++) { b = i * PI / 6; var d = 22 + 44 * out(h * 1.6), X1 = tx + cos(b) * d, Y1 = Y + sin(b) * d * 0.34; g.moveTo(X1 + 13, Y1); g.arc(X1, Y1,13 - (i % 3) * 2,0, PI * 2); } g.fill(); }
  if (q > 0) { q *= q; h = Y + (ty - Y) * q; [[KA.red, -1],[KA.blue, 1]].forEach(function (m) { g.globalAlpha = a * 0.75; poly(g, m[0],[[tx, h],[tx + m[1] * 15, h - 34],[tx + m[1] * (9 + hs(k, m[1] + 3) * 5), max(Y, h - 170)],[tx, max(Y, h - 120)]]); }); if (el < p.go + 0.05) put(g, tx, h, p.sz, p.sz, 0, function () { g.globalAlpha = 1; poly(g, KA.red, [[-7,-34],[7,-34],[15 + hs(k, 2) * 5,-64],[9,-84],[0,-74],[-9,-86],[-15 - hs(k, 5) * 5,-62]]); poly(g, KA.blue, [[-7,-20],[7,-20],[6,-42],[4,-56],[-4,-56],[-6,-42]]); poly(g, KA.red, [[-5,-54],[5,-54],[3,-72],[-3,-72]]); poly(g, KA.blue, [[2,-22],[8,-24],[4,0],[0,0]]); disc(g, KA.skin, 2,0,4); disc(g, KA.skin, -5,-16,5); poly(g, KA.hair, [[-11,-14],[-9,-22],[0,-22],[-2,-36],[-8,-44],[-10,-34],[-15,-40],[-13,-26]]); }); } g.globalAlpha = 1;
} });
X.kind('kara_land', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 무릎을 꿇고 선 자리에서 망토가 둥글게 퍼진다
  var el = f * p.dur, o = out(f * 3.4), a = f > 0.75 ? (1 - f) * 4 : 1, n = 6, i, b, k = V.calmN ? 0 : el * 5, r = p.r * o * (1 - sg(f, 0.5,1) * 0.5); [[KA.deep, 1.1,3],[KA.red, 1,0]].forEach(function (m) { g.globalAlpha = a * 0.9; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= n * 2; i++) { b = i * PI / n + k * 0.4; var d = r * m[1] * (i % 2 ? 0.86 : 1 + 0.05 * sin(k * 2 + i)); g[i ? 'quadraticCurveTo' : 'moveTo'].apply(g, i ? [x + cos(b - PI / n / 2) * d * 1.02, y + m[2] + sin(b - PI / n / 2) * d * 0.54, x + cos(b) * d, y + m[2] + sin(b) * d * 0.5] : [x + cos(b) * d, y + m[2] + sin(b) * d * 0.5]); } g.fill(); }); g.globalAlpha = a * 0.55; g.strokeStyle = KA.deep; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < n; i++) { b = (i * 2 + 1) * PI / n + k * 0.4; g.moveTo(x + cos(b) * 8, y + sin(b) * 4); g.lineTo(x + cos(b) * r * 0.72, y + sin(b) * r * 0.36); } g.stroke();
  put(g, x, y + 4, p.sz * p.s, p.sz, 0, function () { g.globalAlpha = a; poly(g, KA.blue, [[-9,-26],[5,-28],[9,-14],[6,-8],[-9,-8]]); poly(g, KA.dark, [[-9,-9],[6,-9],[13,-8],[14,1],[8,1],[7,-3],[-3,-2],[-15,1],[-17,-3],[-8,-6]]); poly(g, KA.red, [[8,-3],[14,-3],[16,3],[7,3]]); poly(g, KA.blue, [[4,-26],[12,-19],[17,-4],[13,-3],[7,-15],[2,-19]]); disc(g, KA.skin, 15,-1,4); disc(g, KA.skin, 1,-33,6); poly(g, KA.hair, [[7,-36],[3,-42],[-5,-41],[-9,-34],[-14,-20],[-7,-22],[-3,-27],[-3,-36]]); });
} });
X.kind('kara_pit', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 층층이 꺼지는 땅과 둥근 바람 물결
  var o = out(f * 4), a = f > 0.7 ? (1 - f) / 0.3 : 1, i, r; y += 5; for (i = 0; i < p.n; i++) { r = p.r * (1 - i / p.n * 0.8) * out(f * 6 - i * 0.35); g.globalAlpha = a * 0.75; disc(g, ['#6a5444', '#4c3a32', '#34262a', '#1e1620'][i % 4], x, y + i * 2.6 * o, r, r * 0.5); g.globalAlpha = a * 0.6; g.strokeStyle = '#a48a70'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + i * 2.6 * o, max(0, r), max(0, r * 0.5), 0, PI * 0.05, PI * 0.95); g.stroke(); } for (i = 0; i < 2; i++) { r = p.r * (1 + out(f * 1.8 - i * 0.2) * 0.8); g.globalAlpha = (1 - f) * 0.8; g.strokeStyle = KA.air; g.lineWidth = 4 * (1 - f); ell(g, x, y, r, r * 0.5); g.stroke(); } g.globalAlpha = 1;
} });
X.kind('kara_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 다시 솟구치며 남기는 붉고 푸른 두 가닥
  var h = out(f * 2.2), t = sg(f, 0.45,1), i, s, P, a = 1 - t; for (s = 0; s < 2; s++) { P = []; for (i = 0; i <= 14; i++) { var u = t * 0.8 + (h - t * 0.8) * i / 14; P.push([x + sin(u * 11 + s * PI) * (30 - u * 20), y + 4 - u * 150 + cos(u * 11 + s * PI) * 7]); } g.globalAlpha = a * 0.5; g.fillStyle = KA.air; band(g, P, function (v) { return 8 * v; }); g.globalAlpha = a; g.fillStyle = s ? KA.blue : KA.red; band(g, P, function (v) { return 1 + 5 * v; }); } g.globalAlpha = 1;
} });
function kara(sid, big) {
  reg(sid, 'kara', big, {
    cast: function (c) { con(c); c.dim(big ? 1.6 : 1.1).castPose(KA.red).sfx('swoosh'); },
    mark: function (c, e) { c.sfx('fallWhistle').fx('kara_fall', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, sz: big ? 1.05 : 0.9, go: e.dur, dur: e.dur + 0.24 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy, s = c.s0; c.boom('quakeHit').shake(big ? 0.4 : 0.32).stop(0.07).flash(KA.air, 0.08).light(x, y, 44, KA.air, 0.7,0.4).fx('kara_pit', { x: x, y: y, r: big ? 40 : 36, n: big ? 3 : 2, dur: big ? 0.8 : 1.3 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 34, n: 10, c: '#2a2024', dur: 2.6 }); bits(c, x, y, ['#a48a70', '#5a4840', KA.air], 14); c.at(0.06, function () { c.sfx('swoosh').fx('kara_land', { x: x, y: y, s: s, r: big ? 42 : 46, sz: big ? 1 : 0.95, dur: big ? 0.6 : 0.74 }); }); if (!big) return;
      c.at(0.58, function () { c.boom('slam').shake(0.45).stop(0.09).flash(KA.air, 0.1).wash(KA.blue, 0.1,0.8).light(x, y, 44, KA.red, 0.8,0.5).fx('kara_pit', { x: x, y: y, r: 66, n: 4, dur: 1.35 }); c.fx('kara_rise', { x: x, y: y, dur: 0.75 }); bits(c, x, y, ['#a48a70', '#5a4840', KA.air, KA.red], 24, { spd: 150, up: 110, grav: 200, life: 0.8, size: 2.8 }); });
    } });
}


var JS = ['#a8200c', '#ff6a1c', '#ffc03a', '#fff6cc'];
X.kind('john_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불사람이 나선으로 돌며 불의 고리를 남긴다
  var el = f * p.dur, q = sg(el, 0, p.go), a = f > 0.88 ? (1 - f) / 0.12 : min(1, f * 10), n = 22, i, P = [], u, k = kn(V, el, 20), an = function (v) { return p.b + p.s * v * PI * 2 * p.turn; }, R = function (v) { return p.r * (0.35 + 0.65 * v) * (1 - sg(el, p.go, p.dur)); }, bx, by, s; for (i = 0; i <= n; i++) { u = max(0, q - 0.4 * (1 - i / n)); P.push([x + cos(an(u)) * R(u), y - 6 + sin(an(u)) * R(u) * 0.52]); } bx = P[n][0]; by = P[n][1]; [[0,9.5,0.6],[1,7,1],[2,4,1],[3,1.7,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = JS[m[0]]; band(g, P, function (v) { return m[1] * v * (0.8 + 0.4 * hs(Math.round(v * n) + k, 3)); }); }); s = cos(an(q) + p.s * PI / 2) < 0 ? -1 : 1;
  put(g, bx, by - 3, s * p.sz, p.sz, -0.12, function () { [[JS[0], 6,0.55],[JS[1], 3.4,1],[JS[2], 1.4,1],[JS[3], -0.6,1]].forEach(function (m, z) { var e = m[1], j = hs(k + z, 5) * 5, t = max(0, e); g.globalAlpha = a * m[2]; disc(g, m[0], 14,-10,5.6 + e * 0.8); if (t) poly(g, m[0],[[19 + t, -12],[13,-17 - t * 1.4],[0 - j, -21 - t * 1.6],[4,-14],[-7 - j, -13 - t],[6,-7]]); poly(g, m[0],[[9,-8 - e * 0.6],[22,-6 - e * 0.7],[35 + e, -5],[35 + e, -1],[22,1 + e * 0.6],[12,3 + e * 0.6],[-3,4 + e * 0.5],[-14,9 + e],[-28 - t * 2 - j, 13 + t],[-15,4],[-34 - t * 3 - j, 0],[-14,-4 - e * 0.6],[-3,-7 - e]]); }); g.fillStyle = JS[1]; g.fillRect(15,-11.4,4,1.6); }); g.globalAlpha = 1;
} });
X.kind('john_nova', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄어드는 빛점 → 불꽃잎이 소용돌이치는 별
  var el = f * p.dur, in0 = sg(el, 0, p.go), o = out((el - p.go) / 0.26), a = f > 0.6 ? (1 - f) / 0.4 : 1, n = 11, i, b, k = V.calmN ? 0.3 : el * 2.4, r = p.r * o; y -= 6; if (el < p.go) { g.fillStyle = JS[2]; g.globalAlpha = in0; for (i = 0; i < 9; i++) U.frame(g, x, y, i * 0.7 + in0, function () { U.lens(g, p.r * (1.15 - in0), p.r * (1.6 - in0 * 0.9), 3); g.fill(); }); g.globalAlpha = 1; disc(g, JS[1], x, y, 11 * (1.3 - in0)); disc(g, W, x, y, 7 * (1.2 - in0 * 0.7)); return; }
  [[JS[0], 1.32,0.55,0],[JS[1], 1.12,1,0.1],[JS[2], 0.84,1,0.24]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < n; i++) { b = i / n * PI * 2 + k + m[3]; var d = r * m[1] * (0.86 + hs(i, p.sd) * 0.36), z = r * m[1] * 0.5, e = PI * 2 / n; if (!i) g.moveTo(x + cos(b) * z, y + sin(b) * z * 0.8); g.quadraticCurveTo(x + cos(b + e * 0.1) * d * 0.9, y + sin(b + e * 0.1) * d * 0.72, x + cos(b + e * 0.95) * d, y + sin(b + e * 0.95) * d * 0.8); g.quadraticCurveTo(x + cos(b + e * 0.85) * d * 0.62, y + sin(b + e * 0.85) * d * 0.5, x + cos(b + e) * z, y + sin(b + e) * z * 0.8); } g.closePath(); g.fill(); }); g.globalAlpha = a; disc(g, JS[3], x, y, r * 0.5 * (1 - f * 0.3), r * 0.4 * (1 - f * 0.3)); disc(g, p.blue ? '#c8e8ff' : W, x, y, r * 0.3, r * 0.24); if (p.blue) { g.globalAlpha = a * 0.9; g.strokeStyle = '#a8d8ff'; g.lineWidth = 4 * (1 - f) + 0.4; ell(g, x, y, r * (1.3 + f * 0.6), r * (1 + f * 0.4) * 0.62); g.stroke(); } g.globalAlpha = 1;
} });
function john(sid, big) {
  var B = big ? [0.34,0.5,0.66,0.82,1.42] : [0.34,0.54,0.74,1.14], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.8] : [1,1,1,2], k: big ? 1.13 : 1.13, desc: big ? '불붙은 몸으로 둘레를 돌며 네 번 태우고, 빛을 한 점에 모았다가 초신성처럼 터진다. 둘레 3칸 적에게 모두 더해 공격의 270%만큼 마법 피해와 화상 10초. 한 칸 밀어낸다. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' : '온몸에 불을 붙이고 둘레를 돌며 세 번 태운 뒤 크게 터진다. 둘레 3칸 적에게 모두 더해 공격의 200%만큼 마법 피해와 화상 8초. 약점: 물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다.' });
  reg(sid, 'johnny', big, {
    cast: function (c) { con(c); var o = c.o, g = B[n - 1] + 0.12; c.dim(big ? 1.8 : 1.3).castPose(JS[2]).sfx('fire').fx('john_ring', { x: o[0], y: o[1], r: big ? 58 : 50, b: c.s0 < 0 ? 0 : PI, s: c.s0, turn: big ? 2.6 : 2.1, sz: big ? 0.95 : 0.85, go: g, dur: g + 0.16 }); if (big) c.at(0.12, function () { c.fx('john_ring', { x: o[0], y: o[1], r: 36, b: c.s0 < 0 ? PI : 0, s: -c.s0, turn: 2.2, sz: 0.6, go: g - 0.14, dur: g + 0.02 }); }); c.at(B[n] - 0.24, function () { c.sfx('charge').fx('john_nova', { x: o[0], y: o[1], r: big ? 60 : 42, go: 0.24, blue: big, dur: big ? 1.05 : 0.85 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c); if (!last) { c.sfx('fire').shake(0.12).light(o[0], o[1], 40, JS[1], 0.6,0.25); Q.slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[JS[1], JS[2], '#4a2418'], 3, { spd: 70, up: 70, life: 0.45, size: 2.1 }); }); return; }
      c.boom('boom').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(JS[3], big ? 0.1 : 0.08).light(o[0], o[1], 44, JS[1], 0.85,0.6); if (big) c.wash(JS[1], 0.1,0.8); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 36, n: 11, c: JS[1], dur: 2.5 }); Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[JS[2], JS[1], '#3a1c14'], big ? 4 : 3); });
    } });
}


var EO = { ink: '#241a14', horse: '#8a5a34', white: '#f0e8dc', green: '#2f7a4c', steel: '#d8dee4', gold: '#f0c050', dawn: '#ffd890', dust: '#c8b088' };
var GAL = [[[21,-29],[22,-36],[25,-30],[29,-28],[38,-19],[38,-16],[34,-14],[28,-18],[24,-17],[21,-9],[21,-5],[29,-7],[38,-10],[43,-4],[40,-2],[36,-7],[29,-3],[20,1],[27,7],[36,9],[37,13],[33,13],[25,11],[14,4],[2,3],[-8,0],[-14,6],[-24,9],[-32,16],[-36,14],[-27,5],[-22,1],[-32,3],[-42,8],[-44,5],[-33,-2],[-24,-6],[-23,-12],[-17,-16],[-6,-14],[6,-15],[12,-20],[16,-28]],[[21,-30],[22,-37],[25,-31],[29,-29],[37,-19],[37,-16],[33,-14],[28,-18],[24,-17],[20,-8],[18,-3],[16,5],[8,10],[0,11],[-1,7],[7,5],[10,0],[8,3],[4,12],[-5,17],[-8,14],[0,9],[2,3],[-8,1],[-10,4],[-3,9],[2,15],[-3,17],[-10,11],[-17,5],[-14,12],[-8,17],[-12,20],[-20,13],[-24,3],[-25,-8],[-20,-14],[-8,-14],[6,-15],[12,-20],[16,-28]]];
function rider(g, z, a, C, far) {      // 창을 겨누고 달리는 기병. 투구에는 흰 말총
  var H = GAL[z % 2]; g.globalAlpha = a; g.save(); g.scale(1.07,1.09); poly(g, EO.ink, H); g.restore(); poly(g, C, H); poly(g, EO.white, [[14,-21],[20,-33],[8,-30],[2,-24],[-6,-22],[4,-17]]); poly(g, EO.white, [[-21,-14],[-40,-17 - z % 2 * 4],[-52,-9],[-36,-10],[-24,-8]]); if (!far) { poly(g, EO.green, [[-3,-17],[8,-17],[7,-5],[-1,-3],[-6,-8]]); poly(g, EO.gold, [[-2,-7],[7,-8],[7,-5.6],[-1,-4]]); } poly(g, EO.green, [[-6,-34],[2,-36],[-10,-24],[-28,-20 - z % 2 * 5],[-34,-26],[-18,-30]]); poly(g, EO.ink, [[-6,-14],[7,-14],[8,-36],[-5,-37]]); poly(g, '#5c6a72', [[-4,-16],[5,-16],[6,-34],[-3,-35]]); disc(g, EO.steel, 2,-41,5.2,5.6); poly(g, EO.white, [[1,-47],[-6,-52],[-20,-45],[-24,-37],[-12,-41],[-2,-43]]); g.fillStyle = EO.ink; band(g, [[-24,-21],[58,-27]], function () { return 1.5; }); poly(g, EO.steel, [[54,-30],[74,-28.4],[55,-24]]);
}
X.kind('eom_ride', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 나란히 달려 지나가는 기병들과 흙먼지
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), z = V.calmN ? 0 : Math.floor(el * 11), i, d, q, X1, Y1, R = p.R; for (i = 0; i < R.length; i++) { q = R[i]; d = (f * 2 - 1) * p.len + q[0]; X1 = x + p.s * d; Y1 = y + q[1]; g.globalAlpha = a * 0.36; g.fillStyle = EO.dust; g.beginPath(); for (var j = 0; j < 4; j++) { var r = 4 + j * 2.4, u = X1 - p.s * (24 + j * 13), v = Y1 + 12 - j * 2.6; g.moveTo(u + r, v); g.arc(u, v, r, 0, PI * 2); } g.fill(); put(g, X1, Y1 + (V.calmN ? 0 : (z + i) % 2 * -2), p.s * q[2], q[2], 0, function () { rider(g, z + i, a, q[3] ? EO.white : i % 2 ? '#6c4428' : EO.horse, p.lean || R.length > 4); }); }
} });
X.kind('eom_dawn', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 언덕 너머로 퍼지는 아침 빛
  var o = out(f * 3), a = 0.5 * min(1, (1 - f) * 3), i, b; g.fillStyle = EO.dawn; for (i = 0; i < 7; i++) { b = PI + (i + 0.5) * PI / 7; g.globalAlpha = a * (i % 2 ? 0.6 : 0.9); pts(g, [[x + cos(b - 0.1) * 22, y - 20 + sin(b - 0.1) * 22],[x + cos(b - 0.13) * 130 * o, y - 20 + sin(b - 0.13) * 130 * o],[x + cos(b + 0.13) * 130 * o, y - 20 + sin(b + 0.13) * 130 * o],[x + cos(b + 0.1) * 22, y - 20 + sin(b + 0.1) * 22]]); g.fill(); } g.globalAlpha = a * 1.4; g.beginPath(); g.arc(x, y - 20,28 * o, PI, 0); g.closePath(); g.fill(); g.globalAlpha = 1;
} });
X.kind('eom_horn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뿔피리와 퍼지는 소리 물결
  var a = min(1, f * 8) * min(1, (1 - f) * 4), i, r; put(g, x, y - 34, p.s, 1,-0.2, function () { g.globalAlpha = a; g.fillStyle = EO.ink; band(g, [[-22,-4],[-15,7],[-3,12],[10,7],[18,-6],[20,-14]], function (v) { return 2.2 + v * v * 7; }); g.fillStyle = EO.white; band(g, [[-21,-3],[-15,7],[-3,12],[10,7],[18,-6],[19.8,-12.6]], function (v) { return 1 + v * v * 5.8; }); g.fillStyle = EO.gold; band(g, [[-5,11.6],[-1,11.6]], function () { return 3.6; }); band(g, [[17.4,-4.6],[19,-8.6]], function () { return 6.4; }); g.strokeStyle = EO.gold; for (i = 0; i < 3; i++) { r = 12 + ((f * 1.6 + i / 3) % 1) * 34; g.globalAlpha = a * (1 - (r - 12) / 34); g.lineWidth = 2.6; g.beginPath(); g.arc(20,-14, r, -2.1,-0.4); g.stroke(); } });
} });
function eom(sid, big) {
  var B = big ? [0.38,0.54,0.7,1.36] : [0.38,0.6,1.12], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1,1.9], k: big ? 1.225 : 1.205, desc: big ? '뿔피리를 불면 기병들이 세 번 스쳐 가고, 동트는 빛을 지고 모두 함께 내달린다. 둘레 2칸 적에게 모두 더해 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' : '뿔피리를 불면 기병이 두 번 스쳐 가고, 셋이 나란히 내달린다. 둘레 2칸 적에게 모두 더해 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' });
  reg(sid, 'eomer', big, {
    cast: function (c) {
      con(c); var o = c.o, s = c.s0; c.dim(big ? 1.5 : 1.2).castPose(EO.gold).sfx('shout').fx('eom_horn', { x: o[0], y: o[1], s: s, dur: big ? 0.8 : 0.62 }); function go(t, dir, R, len, dur) { c.at(t - dur * 0.5, function () { c.sfx('swoosh').fx('eom_ride', { x: o[0], y: o[1], s: dir, R: R, len: len, lean: c.lite, dur: dur }); }); }
      go(B[0], s, [[0,-12,0.62]], 92,0.52); go(B[1], big ? -s : -s, [[0,14,0.7]], 92,0.52); if (big) go(B[2], s, [[0,0,0.7]], 92,0.52);
      if (big) { c.at(B[n] - 0.5, function () { c.sfx('shout').fx('eom_dawn', { x: o[0], y: o[1], dur: 1.1 }); }); go(B[n], s, [[-20,-34,0.62],[-46,-20,0.66],[18,-10,0.72],[-66,4,0.72],[30,10,0.86,1],[-22,26,0.8],[-78,34,0.8]], 118,0.86); } else go(B[n], s, [[-26,-18,0.68],[20,2,0.84,1],[-20,22,0.76]], 104,0.7);
    },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c), s = c.s0; Q.slice(0,6).forEach(function (q, j) { c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: (i % 2 ? PI : 0) + 0.1, len: last ? 48 : 34, w: last ? 3 : 2, core: W, c: EO.steel, dur: 0.24 }); c.burst(q[0], q[1] + 0.2, [EO.dust, '#6a4a30', EO.steel], last ? 4 : 2, { spd: 100, up: 50, grav: 150, life: 0.45, size: 2.2 }); }); if (!last) { c.sfx('quakeHit').shake(0.14); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).flash(EO.dawn, big ? 0.09 : 0.06).light(o[0], o[1], 44, EO.dawn, 0.75,0.5).streak(big ? 12 : 6, s < 0 ? PI : 0, EO.dawn, 0.4,0.22); if (big) c.wash(EO.dawn, 0.1,0.9); [-0.9,0.3,1.4].forEach(function (d) { c.fx('uf_scar', { x: o[0] - s * 4, y: o[1] + d, a: s < 0 ? PI : 0, len: 128, w: 1.8, c: '#4a3424', c2: EO.dust, grow: 0.2, dur: 2.2 }); });
    } });
}

davi('w_davinci', false); davi('w_davinci_x', true); hong8('w_honggildong', false); hong8('w_honggildong_x', true); dany('w_daenerys', false); dany('w_daenerys_x', true);
sera('w_sera', false); sera('w_sera_x', true); kara('w_kara', false); kara('w_kara_x', true); john('w_johnny', false); john('w_johnny_x', true); eom('w_eomer', false); eom('w_eomer_x', true);
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var t = c.tiles && c.tiles[0], x = t ? t[0] - c.ux : 0, y = t ? t[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function way(c) { var P = [[0, 0]], T = c.tiles || [], i, L; for (i = 0; i < T.length; i++) { L = P[P.length - 1]; var x = T[i][0] - c.o[0], y = T[i][1] - c.o[1]; if (Math.abs(x - L[0]) + Math.abs(y - L[1]) > 1.6) break; P.push([x, y]); } if (P.length < 3) P = [[0, 0], [cos(c.a0) * 2, sin(c.a0) * 2], [cos(c.a0) * 3, sin(c.a0) * 3]]; return P; }      // 달리는 길 (칸, 쓴 이가 원점)
function along(P, q) { var d = q * (P.length - 1), i = min(P.length - 2, Math.floor(d)), u = d - i, A = P[i], B = P[i + 1]; return [(A[0] + (B[0] - A[0]) * u) * 16, (A[1] + (B[1] - A[1]) * u) * 16, Math.atan2(B[1] - A[1], B[0] - A[0])]; }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }


both(function(big){
  reg('napoleon',big,{
    motion:big?'큰 포탄이 떨어지고 땅이 두 번 더 울린다':'안개를 가른 포탄 뒤에 해가 뜬다',
    cast:function(c){DS.fogBattery.start(open(c),big);},
    mark:function(c,e){DS.fogBattery.warn(c,e);},
    pulse:function(c){DS.fogBattery.land(c,false);},
    beat:function(c,i,last){DS.fogBattery.land(c,last);},
    cancel:function(c){DS.fogBattery.cancel(c);}
  });
});


both(function (big) {
  var B = big ? [0.36, 0.54, 0.72, 1.3] : [0.34, 0.86];
  U.combo('w_alexander' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.1, desc: '5칸 안의 적에게 달려들어 긴 창으로 세 번 찌르고, 말과 함께 뛰어들어 꿰뚫는다. 모두 더해 430%, 방어 −40% (14초), 게이지를 크게 깎는다. 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' }
    : { beats: B, w: [1, 2.8], k: 1.05, desc: '5칸 안의 적에게 달려들어 굵은 매듭으로 조인 뒤, 매듭째 한 칼에 벤다. 모두 더해 340%, 방어를 30% 깎는다 (12초). 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' });
});


both(function(big){
  reg('gwakjaeu',big,{
    motion:big?'세 번 베어 홍의 펼치기':'칼집에서 붉은 띠 뽑기',
    cast:function(c){DS.redTide.start(open(c),big);},
    pulse:function(c){DS.redTide.slash(c,false);},
    beat:function(c,i,last){DS.redTide.slash(c,last);},
    cancel:function(c){DS.redTide.cancel(c);}
  });
});


both(function (big) {
  reg('gangkamchan', big, {
    motion: big ? '두 물살이 만나 귀주의 별로' : '묶은 둑을 풀어 물길 열기',
    cast: function (c) { open(c); DS.floodgate.start(c, big); },
    pulse: function (c) { DS.floodgate.tap(c, false); },
    beat: function (c, i, last) { DS.floodgate.tap(c, last); },
    cancel: function (c) { DS.floodgate.cancel(c); }
  });
});


both(function (big) {
  reg('mulan', big, {
    motion: big ? '눈말이 달린 자리에 목란꽃' : '',
    cast: function (c) { open(c); DS.snowPass.cast(c, big); },
    pulse: function (c) { DS.snowPass.strike(c, false); },
    beat: function (c, i, last) { DS.snowPass.strike(c, last); },
    cancel: function (c) { c.pass.cancel = true; }
  });
});


var KL = { ink: '#141c30', steel: '#c9d6ea', gray: '#6d7c99', volt: '#8fe6ff', blue: '#3f9bff', pale: '#f2fdff', violet: '#8c7bff' };
function jag(x0, y0, x1, y1, n, j, sd) { var P = [], i, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1; for (i = 0; i <= n; i++) { var o = i && i < n ? (hs(i, sd) - 0.5) * j * (i % 2 ? 2 : -2) : 0; P.push([x0 + dx * i / n - dy / L * o, y0 + dy * i / n + dx / L * o]); } return P; }
function volt(g, a, P, w) { [[KL.blue, 2.3, 0.35], [KL.volt, 1, 1], [KL.pale, 0.42, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return w * C[1] * (1 - 0.55 * v); }); }); }

X.kind('killua_yoyo', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = X.ease(u01(el / p.hit)), b = max(0, el - p.hit), a = min(1, el * 14) * (1 - u01((b - 0.32) * 4)), k = V.calmN ? 0 : Math.floor(el * 18), hx = p.hx * 16 + 8, hy = p.hy * 16 + 2; [-1, 1].forEach(function (s) { var z = p.a + s * (2.5 * (1 - q) + 0.18 + 1.3 * out(b * 2)), R = 46 * (1 - q) + 13 + 32 * out(b * 2.4), X0 = t[0] - cos(z + PI) * R * 0.2 + sin(p.a) * -s * R, Y0 = t[1] - 3 + cos(p.a) * s * R * 0.9 - 26 * sin(PI * q) * 0.6; volt(g, a, jag(X0, Y0, hx, hy, 8, 5, k + s + 3), 1.7); at(g, X0, Y0, V.calmN ? 0 : el * 22 * s, 1, function () { g.globalAlpha = a; ball(g, KL.volt, 0, 0, 12.6); ball(g, KL.ink, 0, 0, 11); ball(g, KL.gray, 0, 0, 9); ball(g, KL.steel, -1, -1, 6.4); ball(g, KL.ink, 0, 0, 2.6); g.fillStyle = KL.pale; g.fillRect(-7.6, -1, 4, 2); g.fillRect(4, -1, 4, 2); }); }); g.globalAlpha = 1;
} });

X.kind('killua_cage', { L: 1, draw: function (g, p, f, time, V) { var t = U.follow(V, p), a = X.env(f, 0.08, 0.3) * 0.85, k = V.calmN ? 0 : Math.floor(f * p.dur * 9), i; for (i = 0; i < 5; i++) { var z = i / 5 * PI * 2 + 0.3, X0 = t[0] + cos(z) * 12, Y0 = t[1] + 7 + sin(z) * 5; volt(g, a * (sin(z) > 0 ? 1 : 0.55), jag(X0, Y0, t[0] + cos(z) * 7, Y0 - 26, 5, 4, k + i * 3), 1.2); } g.globalAlpha = 1; } });

X.kind('killua_hops', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.n, i, q = el / p.gap, fin = max(0, el - n * p.gap), a = 1 - u01((fin - 0.1) * 5), k = V.calmN ? 0 : Math.floor(el * 14); function pt(i) { var z = i * 2.4 + 0.5, R = (36 + 14 * hs(i, 4)) * (1 - 0.75 * X.ease(u01(fin * 9))); return [t[0] + cos(z) * R, t[1] - 4 + sin(z) * R * 0.72]; }
  for (i = 0; i < n && i < q; i++) { var A = pt(i), B = pt(i + 1), u = u01(q - i); volt(g, a * (0.45 + 0.55 * u01(1.4 - (q - i) * 0.12)), jag(A[0], A[1], A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 6, 6, i * 5 + k), 2.6); g.globalAlpha = a; g.fillStyle = KL.pale; at(g, A[0], A[1], i, 1, function () { lens(g, -7, 7, 2); g.fill(); g.rotate(PI / 2); lens(g, -7, 7, 2); g.fill(); }); } g.globalAlpha = 1;
} });

X.kind('killua_claw', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 7), a = f < 0.4 ? 1 : (1 - f) / 0.6, i, k = V.calmN ? 0 : Math.floor(f * p.dur * 14); for (i = 0; i < 5; i++) { var s = i - 2, X0 = x + s * 21, Y0 = y - 78 + Math.abs(s) * 9; volt(g, a, jag(X0, Y0, X0 + (x + s * 5 - X0) * u, Y0 + (y + 4 - Y0) * u, 7, 8, i * 7 + k), 5.4 - Math.abs(s) * 0.7); } for (i = 0; i < 7; i++) { var z = i / 7 * PI * 2 + 0.2; volt(g, a, jag(x, y + 3, x + cos(z) * 44 * u, y + 3 + sin(z) * 27 * u, 6, 7, i * 3 + k + 9), 2.4); } g.globalAlpha = 1; } });
both(function (big) {
  reg('hannibal', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(KL.volt).sfx('sasukeBirds').light(c.ux, c.uy, 38, KL.volt, 0.6, 0.35); },
    beat: function (c) {
      var t = tgt(c), o = c.o, cols = [KL.volt, KL.pale, KL.blue], q = { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y }; function F(k, w) { for (var i in q) if (w[i] == null) w[i] = q[i]; return c.fx(k, w); } chips(c, cols, 6); c.sfx('slash').shake(0.2).stop(0.05);
      if (!big) { F('killua_yoyo', { hx: o[0], hy: o[1], a: c.a0, hit: 0.24, dur: 0.85 }); c.at(0.24, function () { bang(c, false, 'stibuClang', t.x, t.y, KL.pale, cols, -PI / 2, 3); c.sfx('sasukeBirds'); F('killua_cage', { dur: 1.1 }); c.ring(t.x, t.y, 30, KL.volt, { dur: 0.35, w: 2 }); }); return; }
      F('killua_hops', { n: 10, gap: 0.062, dur: 1 }); for (var i = 0; i < 5; i++) c.at(i * 0.12, function () { c.sfx('soroCut').shake(0.12); }); c.at(0.86, function () { F('killua_claw', { dur: 0.75 }); bang(c, true, 'sasukeBirds', t.x, t.y, KL.pale, cols, -PI / 2, 3); c.sfx('quakeHit').wash(KL.ink, 0.1, 0.8); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 32, n: 9, c: KL.volt, dur: 2 }); }); c.at(1.15, function () { F('killua_cage', { dur: 1 }); });
    } });
});


var KE = { gold: '#ffd93b', hot: '#fff7c0', deep: '#a8700e', ink: '#17130f', steel: '#d9dde4', gray: '#7e8590', wrap: '#d8c9a8', red: '#c0202c' };

X.kind('kenpachi_skull', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 12) * (1 - u01((el - p.go - 0.14) * 4)), k = V.calmN ? 0 : Math.floor(el * 14), i, H = along(p.P, q), s = cos(H[2]) < -0.1 ? -1 : 1, z = 1.05, jw = 2 + 6 * sin(PI * min(1, q * 1.3)), X0 = x + H[0], Y0 = y - 12 + H[1]; g.fillStyle = KE.gold;
  frame(g, X0, Y0, H[2], function () { U.sweep(g, -min(70, 20 + 90 * q), -4, 2, 23, KE.gold, KE.deep, a * 0.75, k, p.sd); }); at(g, X0, Y0, 0, [s * z, z], function () { [[KE.deep, 1.1], [KE.gold, 1]].forEach(function (C) { g.globalAlpha = a * (C[1] > 1 ? 0.7 : 0.9); g.fillStyle = C[0]; g.save(); g.scale(C[1], C[1]); g.beginPath(); for (i = 0; i <= 22; i++) { var w = i / 22 * PI * 2, R = i % 2 ? 25 : 31 + 12 * hs(i % 22 + k, 3) * (sin(w) < 0.2 ? 1 : 0.4); g.lineTo(2 + cos(w) * R - (i % 2 ? 0 : 5), sin(w) * R); } g.closePath(); g.fill(); g.restore(); });
    g.globalAlpha = a; g.fillStyle = KE.ink; at(g, 1, 6 + jw, 0, 1, function () { g.beginPath(); g.moveTo(-11, 4); g.lineTo(17, 4); g.quadraticCurveTo(16, 18, 5, 18); g.quadraticCurveTo(-9, 17, -11, 4); g.fill(); g.fillStyle = KE.hot; g.beginPath(); g.moveTo(-8.6, 7); g.lineTo(15, 7); g.quadraticCurveTo(13, 15.6, 4, 15.6); g.quadraticCurveTo(-7, 15, -8.6, 7); g.fill(); }); [[KE.ink, 1.6], [KE.hot, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.ellipse(1, -8, 19 + o, 16.5 + o, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-13 - o, 0); g.lineTo(-9 - o, 11 + o); g.lineTo(16 + o, 11 + o); g.lineTo(18 + o, 0); g.closePath(); g.fill(); });
    ball(g, KE.ink, -4, -3, 6, 6.6); ball(g, KE.ink, 11.6, -3, 5, 6); poly(g, [4.6, 2, 7.4, 2, 9, 7, 3.4, 7]); ball(g, KE.red, -3, -2.4, 2); ball(g, KE.red, 12.4, -2.4, 1.8); g.fillStyle = KE.ink; for (i = 0; i < 6; i++) { g.fillRect(-7 + i * 4.2, 8, 1.2, 3.4); g.fillRect(-6 + i * 4, 13 + jw, 1.2, 3); } g.fillStyle = KE.deep; g.globalAlpha = a * 0.6; poly(g, [-15, -4, -11, -1, -8, 10, -12, 6]); }); g.globalAlpha = 1;
} });
function chop(g, L, w, C, notch) { var i, P = [4, -w * 0.3]; for (i = 0; i <= 8; i++) P.push(12 + (L - 20) * i / 8, -w * (i % 2 ? notch : 1)); P.push(L, -w * 0.5, L + 2, w * 0.5, L * 0.9, w * 0.74, 14, w * 0.55, 4, w * 0.3); g.fillStyle = C; poly(g, P); }

X.kind('kenpachi_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = p.up ? Math.pow(u01((el - p.up) / 0.13), 1.6) : 1, a = min(1, el * 9) * (1 - u01((el - p.up - 0.32) * 3.4)), S = -PI / 2 - p.s * 0.5, D = Math.atan2(sin(p.a - S), cos(p.a - S)), A = S + D * q, L = p.len, fl = D > 0 ? -1 : 1; g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.5; g.fillStyle = KE.gold; g.beginPath(); g.arc(0, 0, L, S, A, D < 0); g.arc(0, 0, L * 0.45, A, S, D > 0); g.closePath(); g.fill(); g.globalAlpha = a * 0.9; g.fillStyle = KE.hot; g.beginPath(); g.arc(0, 0, L + 1, S, A, D < 0); g.arc(0, 0, L * 0.92, A, S, D > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.scale(1, -fl); g.globalAlpha = a * 0.35; at(g, 0, 0, 0, [1.05, 1.25], function () { chop(g, L, p.w, KE.gold, 0.9); }); g.globalAlpha = a; at(g, 0, 0, 0, [1.02, 1.1], function () { chop(g, L, p.w, KE.ink, 0.86); }); chop(g, L, p.w, KE.gray, 0.86); g.save(); g.beginPath(); g.rect(0, -p.w * 1.3, L + 8, p.w * 1.1); g.clip(); chop(g, L, p.w, KE.steel, 0.86); g.restore(); g.fillStyle = KE.wrap; g.fillRect(-20, -3.2, 26, 6.4); g.fillStyle = KE.ink; for (var i = 0; i < 4; i++) g.fillRect(-17 + i * 6, -3.2, 1.6, 6.4); g.restore(); g.globalAlpha = 1;
} });
X.kind('kenpachi_gush', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, n = 10, k = V.calmN ? 0 : Math.floor(f * p.dur * 12); for (i = 0; i < n; i++) { var u = out(f * 6 - i * 0.14) * (1 - u01((f - 0.45) * 1.9)), d = 14 + p.len * i / n, h = (20 + 22 * hs(i + k, p.sd)) * u; if (h <= 0) continue; at(g, x + cos(p.a) * d, y + 6 + sin(p.a) * d, 0, 1, function () { g.globalAlpha = 0.95 * (1 - u01((f - 0.6) * 2.5)); col(g, KE.deep, [-8, 1, -5, -h * 0.5, 0, -h, 4, -h * 0.55, 8, 1]); col(g, KE.gold, [-6, 1, -3.4, -h * 0.4, 0, -h * 0.86, 3, -h * 0.45, 6, 1]); col(g, KE.hot, [-2.6, 1, 0, -h * 0.5, 2.6, 1]); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('donquixote', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(KE.gold).sfx('charge').light(c.ux, c.uy, 42, KE.gold, 0.6, 0.4); },
    beat: function (c) {
      var P = way(c), n = P.length - 1, L = Math.sqrt(P[n][0] * P[n][0] + P[n][1] * P[n][1]), a = c.a0, o = c.o, e = [o[0] + P[n][0], o[1] + P[n][1]], m = [o[0] + P[n][0] / 2, o[1] + P[n][1] / 2], cols = [KE.gold, KE.hot, KE.deep]; chips(c, cols); c.sfx('fireRoar').shake(0.2).stop(0.05); c.fx('kenpachi_skull', { x: o[0], y: o[1], P: P, go: 0.42, dur: 0.8 }); if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), KE.gold, 0.4, 0.5);
      if (!big) { c.at(0.3, function () { bang(c, false, 'yoruCut', m[0], m[1], KE.hot, cols, a, 1); c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -3, a: a, len: L * 16 + 40, w: 6.4, core: KE.ink, c: KE.gold, dur: 0.55 }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16, w: 3, c: KE.gold, c2: KE.hot, grow: 0.15, dur: 2 }); }); return; }
      c.at(0.56, function () { c.fx('kenpachi_cut', { x: o[0], y: o[1], a: a, s: c.s, len: min(124, L * 16 + 6), w: 15, up: 0.44, dur: 1.1 }); c.sfx('charge'); }); c.at(1.12, function () { bang(c, true, 'yoruCut', m[0], m[1], KE.hot, cols, -PI / 2, 2.6); c.sfx('quakeHit').wash(KE.deep, 0.1, 0.8); c.fx('kenpachi_gush', { x: o[0], y: o[1], a: a, len: L * 16, dur: 0.75 }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16, w: 3.6, c: KE.gold, c2: KE.hot, grow: 0.1, dur: 2.2 }); });
    } });
});


var MG = { green: '#3fae4a', deep: '#1c5a2c', hair: '#15161c', skin: '#e8b088', orange: '#ff9a3a', white: '#ffffff', red: '#e8202c', dark: '#6a0812', hot: '#ff8a6a', pale: '#ffe9dc' };
function kick(g, C) {      // 날아 차는 몸 (+x 로 발을 뻗는다)
  col(g, C[0], [-22, -13, -8, -14, 6, -8, 30, -5, 31, 1, 8, 1, -2, 3, 6, 9, -4, 15, -15, 6, -22, -3]); col(g, C[1], [14, -7.4, 29, -5.8, 30, 1, 14, 1]); col(g, C[2], [28, -7.6, 38, -10, 40, -7, 36, 3, 29, 2]); col(g, C[0], [-20, -12, -36, -2, -39, -6, -26, -17]); ball(g, C[2], -38, -3.6, 3); ball(g, C[2], -21, -18, 6.4); col(g, C[3], [-28.5, -15, -28, -25, -18, -26, -13.4, -20, -20, -20, -24, -12]);
}
X.kind('gai_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 14) * (1 - u01((el - p.go - 0.16) * 5)), i, T = [], H = along(p.P, q), s = cos(H[2]) < -0.1 ? -1 : 1, up = Math.abs(sin(H[2])) > 0.7; for (i = 0; i <= 18; i++) { var A = along(p.P, max(0, q - 0.85 + 0.85 * i / 18)); T.push([x + A[0], y - 6 + A[1] - 10 * sin(PI * min(1, q))]); } g.globalAlpha = a * 0.35; g.fillStyle = MG.green; band(g, T, function (v) { return 2 + 21 * v; }); g.globalAlpha = a * 0.9; band(g, T, function (v) { return 1 + 13 * v; }); g.fillStyle = MG.pale; band(g, T, function (v) { return 0.5 + 5 * v; });
  at(g, x + H[0] - (up ? 0 : s * 8), y - 6 + H[1] - 10 * sin(PI * min(1, q)), up ? H[2] : 0, [up ? 1.25 : s * 1.25, 1.25], function () { g.globalAlpha = a; at(g, 0, -0.6, 0, 1.08, function () { kick(g, [MG.white, MG.white, MG.white, MG.white]); }); kick(g, [MG.green, MG.orange, MG.skin, MG.hair]); }); g.globalAlpha = 1;
} });

X.kind('gai_dragon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.12) * 3.2)), n = 46, i, P = [], E = along(p.P, 1), k = V.calmN ? 0 : el * 9; function pt(t) { if (t < 0.55) { var A = along(p.P, t / 0.55); return [x + A[0] - sin(A[2]) * 13 * sin(t * 13 - k * 0.2) * min(1, t * 6), y - 6 + A[1] + cos(A[2]) * 13 * sin(t * 13 - k * 0.2) * min(1, t * 6)]; } var u = (t - 0.55) / 0.45, z = u * 4.4; return [x + E[0] + p.s * 24 * sin(z) * (1 - u * 0.25), y - 6 + E[1] - 92 * u + 9 * (1 - cos(z))]; }
  for (i = 0; i <= n; i++) P.push(pt(max(0, q - 0.62 + 0.62 * i / n))); [[MG.hot, 1.5, 0.3], [MG.pale, 1.14, 1], [MG.red, 1, 1], [MG.dark, 0.5, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return (0.8 + 9.2 * Math.pow(v, 0.7)) * C[1]; }); }); g.fillStyle = MG.red; g.globalAlpha = a; for (i = 6; i < n; i += 4) { var A = P[i], B = P[i - 1], r = Math.atan2(A[1] - B[1], A[0] - B[0]), h = 6 + 9 * i / n; at(g, A[0], A[1], r, [1, p.s], function () { poly(g, [-5, -h * 0.55, -9, -h * 1.5, 5, -h * 0.55]); }); }
  var H = P[n], K = P[n - 2], R = Math.atan2(H[1] - K[1], H[0] - K[0]); at(g, H[0], H[1], R, [1.25, 1.25 * (cos(R) < -0.05 || (Math.abs(cos(R)) < 0.05 && p.s < 0) ? -1 : 1)], function () { function skull(o) { g.beginPath(); g.moveTo(-14, 9 + o); g.quadraticCurveTo(-15 - o, -10 - o, -2, -11 - o); g.quadraticCurveTo(8, -13 - o, 13, -7 - o); g.lineTo(28 + o, -6 - o); g.quadraticCurveTo(33 + o, -1, 27 + o, 2); g.lineTo(9, 2); g.lineTo(6, 6); g.lineTo(22 + o, 13); g.quadraticCurveTo(14, 18 + o, 2, 14 + o); g.quadraticCurveTo(-7, 14 + o, -14, 9 + o); g.fill(); } g.fillStyle = MG.pale; skull(1.8); [[-4, -9, -17, -17, -33, -17, -10, -3], [3, -10, -7, -21, -22, -26, 8, -10], [-9, 9, -22, 15, -4, 13]].forEach(function (h) { poly(g, h); }); g.fillStyle = MG.red; skull(0); g.fillStyle = MG.dark; poly(g, [8, 2.6, 27, 2.6, 21, 11.6, 5, 6.4]); g.fillStyle = W; poly(g, [23, 2, 27, 2, 25, 7.4]); poly(g, [15, 2, 18, 2, 16.4, 6]); poly(g, [18, 11.4, 20.6, 12.2, 20.6, 7]); poly(g, [3, -8.4, 13, -5, 5, -3.4]); g.fillStyle = MG.dark; g.fillRect(7, -6.6, 2, 2.2); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('maitogai', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1).castPose(big ? MG.red : MG.green).sfx(big ? 'charge' : 'leap').light(c.ux, c.uy, 40, big ? MG.red : MG.green, 0.6, 0.4); },
    beat: function (c) {
      var P = way(c), n = P.length - 1, e = [c.o[0] + P[n][0], c.o[1] + P[n][1]], cols = big ? [MG.red, MG.hot, MG.pale] : [MG.green, MG.orange, MG.pale], T = big ? 0.86 : 0.3; chips(c, cols); c.sfx('swoosh').shake(0.2).stop(0.05); if (!c.calm) c.ghost(-cos(c.a0) * 0.5, -sin(c.a0) * 0.5, big ? MG.red : MG.green, 0.4, 0.5);
      if (big) { c.fx('gai_dragon', { x: c.o[0], y: c.o[1], P: P, s: c.s, go: 0.95, dur: 1.5 }); c.sfx('ichigoRoar').wash(MG.dark, 0.09, 1); c.at(0.42, function () { c.sfx('quakeHit').shake(0.32).light(e[0], e[1], 44, MG.hot, 0.7, 0.3).spray(e[0], e[1], cols, 14, -PI / 2, 0.7, { spd: 90, up: 80, life: 0.8, size: 2 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 6, r: 46, w: 5, c: MG.red, dust: MG.hot, dur: 0.5 }); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 32, n: 9, c: MG.red, dur: 2.2 }); }); c.at(T, function () { c.boom('fireRoar').shake(0.4).stop(0.08).flash(MG.pale, 0.08).ring(e[0], e[1] - 4.4, 50, MG.hot, { dur: 0.5, w: 3 }).spray(e[0], e[1] - 4.6, cols, 16, PI / 2, 3, { spd: 95, up: 10, life: 0.9, grav: 60, size: 2 }); }); return; }
      c.fx('gai_kick', { x: c.o[0], y: c.o[1], P: P, go: 0.3, dur: 0.72 }); c.at(T, function () { bang(c, false, 'quakeHit', e[0], e[1], MG.pale, cols, c.a0, 1.3); c.fx('gai_star', { x: e[0], y: e[1], r: 34, dur: 0.45 }); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 20, n: 6, c: MG.green, dur: 1.6 }); });
    } });
});
X.kind('gai_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i; [[MG.deep, 1.15], [MG.orange, 1], [MG.white, 0.6]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 18; i++) { var z = i / 9 * PI + 0.2, R = p.r * C[1] * u * (i % 2 ? 0.45 : 0.85 + 0.35 * hs(i, 3)); g.lineTo(x + cos(z) * R, y - 5 + sin(z) * R * 0.86); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });


var GR = { bone: '#e6e0d0', shade: '#9a9484', ink: '#16171c', iron: '#4e535e', blue: '#4aa8ff', green: '#52f07a', eye: '#ffd23a' }, GRC = [GR.blue, GR.green, GR.green, GR.blue];
function rod(g, a, L, c) { [[c, 5.6, 0.3], [c, 3, 0.95], [W, 1.4, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(5, -C[1]); g.lineTo(L - 2, -C[1]); g.quadraticCurveTo(L + C[1], 0, L - 2, C[1]); g.lineTo(5, C[1]); g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = GR.iron; g.fillRect(-4, -2, 9, 4); }

X.kind('grievous_wheel', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.08, 0.25), u = out(el * 6), i; [0, 1].forEach(function (h) { var s = h ? 1 : -1; g.save(); g.translate(x + s * p.gap, y - 4); g.scale(1, 0.86); for (i = 0; i < 2; i++) { var z = s * (V.calmN ? el * 3 : el * 15) + i * PI + h * 0.8, c = GRC[h * 2 + i], L = p.r * u; g.globalAlpha = a * 0.34; g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, L, z, z - s * 1.5, s > 0); g.closePath(); g.fill(); g.globalAlpha = a * 0.7; g.beginPath(); g.arc(0, 0, L + 1, z, z - s * 1.7, s > 0); g.arc(0, 0, L * 0.88, z - s * 1.4, z, s < 0); g.closePath(); g.fill(); g.save(); g.rotate(z); rod(g, a, L, c); g.restore(); } g.restore(); }); g.globalAlpha = 1;
} });

X.kind('grievous_body', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 4), q = Math.pow(u01((el - p.hit + 0.12) / 0.13), 1.6), a = min(1, el * 7) * (1 - u01((el - p.hit - 0.26) * 3.4)), i; at(g, x, y - 12, 0, [0.95, 0.95 * up], function () { g.globalAlpha = a * 0.94; col(g, GR.ink, [-12, -58, -34, -50, -44, -26, -52, 12, -34, 2, -26, 14, -14, -2, 14, -2, 26, 14, 34, 2, 52, 12, 44, -26, 34, -50, 12, -58]); col(g, GR.iron, [-9, -50, 9, -50, 13, -34, 5, -4, -5, -4, -13, -34]); g.fillStyle = GR.bone; for (i = 0; i < 4; i++) { poly(g, [-2, -46 + i * 9, -15 + i * 2.4, -49 + i * 9, -13 + i * 2.4, -43 + i * 9, -2, -41 + i * 9]); poly(g, [2, -46 + i * 9, 15 - i * 2.4, -49 + i * 9, 13 - i * 2.4, -43 + i * 9, 2, -41 + i * 9]); } });
  for (i = 0; i < 4; i++) { var s = i < 2 ? -1 : 1, lo = i % 2, sx = x + s * 14, sy = y - (lo ? 42 : 58) * up, hx = x + s * ((lo ? 40 : 34) - 14 * q), hy = y + (lo ? -34 : -74) * up + (lo ? 22 : 48) * q, z0 = s > 0 ? 0 : PI, spin = V.calmN ? el * 2 : el * 13, z = q > 0 ? PI / 2 + s * (lo ? 0.75 : 0.3) * -1 : z0 + s * spin * (lo ? -1 : 1), L = 34 + 6 * q; g.lineCap = 'round'; [[GR.ink, 7], [GR.bone, 4.4]].forEach(function (C) { g.globalAlpha = a; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); g.lineTo(x + s * (lo ? 40 : 38), (sy + hy) / 2 - (lo ? 6 : 14)); g.lineTo(hx, hy); g.stroke(); }); g.lineCap = 'butt'; if (!q) { g.globalAlpha = a * 0.3; g.fillStyle = GRC[i]; g.beginPath(); g.moveTo(hx, hy); g.arc(hx, hy, L, z, z - s * (lo ? -1 : 1) * 1.8, s * (lo ? -1 : 1) > 0); g.closePath(); g.fill(); } at(g, hx, hy, z, 1, function () { rod(g, a, L, GRC[i]); }); }
  at(g, x, y - 12 - 64 * up + 6 * q, 0, 1.05, function () { g.globalAlpha = a; col(g, GR.ink, [-14, -10, 0, -16, 14, -10, 12, 8, 6, 15, -6, 15, -12, 8]); col(g, GR.bone, [-10, -13, 0, -18, 10, -13, 11, -2, 7, 5, 5, 14, -5, 14, -7, 5, -11, -2]); g.fillStyle = GR.ink; poly(g, [-9, -5, -2, -2, -3, 2, -9, 0]); poly(g, [9, -5, 2, -2, 3, 2, 9, 0]); for (var j = 0; j < 4; j++) g.fillRect(-3.6 + j * 2.2, 6, 1, 7); g.fillRect(-0.6, -17, 1.2, 9); ball(g, GR.eye, -5, -1.4, 1.5); ball(g, GR.eye, 5, -1.4, 1.5); }); g.globalAlpha = 1;
} });
both(function (big) {
  reg('grievous', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(GR.blue).sfx('lukeHum').light(c.ux, c.uy, 40, GR.green, 0.55, 0.5); },
    beat: function (c) {
      var x = c.ux, y = c.uy, cols = [GR.blue, GR.green, W], i; chips(c, cols); c.sfx('slash').shake(0.18).stop(0.04); if (big) c.fx('grievous_body', { x: x, y: y, hit: 0.9, dur: 1.5 }); else c.fx('grievous_wheel', { x: x, y: y, r: 33, gap: 13, dur: 0.95 }); for (i = 1; i < 5; i++) (function (i) { c.at(i * 0.15, function () { c.sfx(i % 2 ? 'lukeHum' : 'soroCut').shake(0.1); }); })(i); if (big) c.wash(GR.ink, 0.1, 1.1);
      c.at(big ? 0.9 : 0.62, function () { bang(c, big, big ? 'quakeHit' : 'soroCut', x, y, W, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 56 : 40, w: 4, c: GR.green, dust: GR.blue, dur: 0.5 }); [0.5, 2.2, 0.9, 2.6].slice(0, big ? 3 : 2).forEach(function (z, k) { c.fx('uf_scar', { x: x - cos(z) * 1.6, y: y + 0.4 - sin(z) * 1.6 * 0.8, a: z, len: 50, w: 1.7, c: k % 2 ? GR.green : GR.blue, c2: W, grow: 0.08, dur: 1.8 }); }); });
    } });
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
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

function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain, motion: o.motion, cancel: o.cancel,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}



function zhugeliang(sid, big) {
  U.combo(sid, { beats: big ? [0.45, 0.6, 0.75, 0.9, 1.25] : [0.4, 0.55, 0.7, 0.95], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.6], k: 1.36, push: big ? [4] : [3] });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhugeliang', own: 1,
    motion: big ? '불붙은 배 다섯 척이 바람을 타고 달린다' : '깃털 부채로 여덟 번 불바람을 보낸다',
    cast: function (c) { DS.eastwind.start(c, big); },
    pulse: function (c) { DS.eastwind.blow(c, false, false); },
    beat: function (c, i, last) { DS.eastwind.blow(c, true, last); },
    cancel: function (c) { DS.eastwind.cancel(c); }
  });
}
zhugeliang('w_zhugeliang', false); zhugeliang('w_zhugeliang_x', true);







function newton(sid, big) {
  ult(sid, big, 'newton', { col: '#ffd071', pose: 'rise', snd: 'magic',
    motion: big ? '궤도를 벗어난 사과와 펼쳐지는 책' : '가지에서 떨어져 둘로 갈라지는 사과',
    cast: function (c) { DS.applefall.start(c, big); },
    beat: function (c, i, last) { DS.applefall.land(c, last); },
    cancel: function (c) { c.gravity.cut = true; DS.ultMotion.cancelPose(c, c.gravity); }
  });
}
newton('w_newton', false); newton('w_newton_x', true);


var YD = { rock: '#7a7468', rockL: '#a8a294', rockD: '#3e3a34', g: '#9af07a', w: '#e8ffe0', mud: '#6a8a5a' };
function rock(g, s) { g.fillStyle = YD.rockD; pg(g, [[-s, s * 0.5], [-s * 1.05, -s * 0.3], [-s * 0.4, -s], [s * 0.6, -s * 0.85], [s, -s * 0.1], [s * 0.7, s * 0.6]]); g.fill(); g.fillStyle = YD.rock; pg(g, [[-s * 0.8, s * 0.3], [-s * 0.85, -s * 0.3], [-s * 0.3, -s * 0.8], [s * 0.5, -s * 0.65], [s * 0.75, 0], [s * 0.4, s * 0.35]]); g.fill(); g.fillStyle = YD.rockL; pg(g, [[-s * 0.6, -s * 0.35], [-s * 0.2, -s * 0.7], [s * 0.3, -s * 0.55], [-s * 0.1, -s * 0.35]]); g.fill(); }
X.kind('yd_lift', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오르고 → 멈추고 → 바깥으로 날아간다
  var el = f * p.dur, up = out(el / 0.22), go = u01((el - 0.32) / 0.4), n = p.lean ? 5 : (p.m ? 10 : 7), i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.3, R = p.r * (0.55 + hs(i, 3) * 0.3) * (1 + go * 2.4), s = (p.m ? 8 : 6.5) + hs(i, 5) * 3, h = (18 + hs(i, 7) * 14) * up * (1 - go * 0.5) + (V.calmN ? 0 : sin(el * 6 + i) * 1.5);
    var rx = x + cos(t) * R, ry = y + sin(t) * R * 0.45; g.globalAlpha = 0.3 * (1 - go); oval(g, rx, ry + 2, s, s * 0.35, '#000000', 0.25 * (1 - go));
    frame(g, rx, ry - h, hs(i, 9) * 3 + go * 6, function () { g.globalAlpha = 1 - u01((go - 0.6) / 0.4); rock(g, s); });
    if (p.m && i % 2) dot(g, x + cos(t + 0.5) * R * 0.7, y + sin(t + 0.5) * R * 0.3 - h * 1.2, 2, YD.mud, 1 - go); }
  g.globalAlpha = 1;
} });
X.kind('yd_ward', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸 둘레를 도는 옅은 초록 결
  var a = env(f, 0.1, 0.5) * 0.6, k = V.calmN ? 0 : time * 2.5, i;
  g.strokeStyle = YD.g; g.lineWidth = 1.5;
  for (i = 0; i < 6; i++) { var t = i * TAU / 6 + k; g.globalAlpha = a * (sin(t) > 0 ? 1 : 0.45); g.beginPath(); g.ellipse(x, y - 8, 14, 12, 0, t, t + 0.7); g.stroke(); }
  g.globalAlpha = 1;
} });
function yoda(sid, big) {
  ult(sid, big, 'yoda', { col: YD.g, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var x = c.ux, y = c.uy; c.fx('yd_lift', { x: x, y: y + 0.2, r: 30, m: big ? 1 : 0, lean: c.lite, dur: 1 }); c.fx('yd_ward', { x: x, y: y, dur: 1 });
      c.sfx('wind').light(x, y - 1, 50, YD.g, 0.6, 0.6);
      c.at(0.32, function () { c.boom('slam').shake(big ? 0.36 : 0.24).stop(0.05); c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [YD.rockL, YD.rock, YD.g], 5, { spd: 60, up: 30, grav: 120, life: 0.5 }); }, 8); });
    } });
}
yoda('w_yoda', false); yoda('w_yoda_x', true);



var HM = { w: '#ffffff', gold: '#ffe08a', silver: '#dfe6f4', stone: '#8a8e96', stoneL: '#b8bcc4', stoneD: '#4a4e56' };
X.kind('hm_float', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오르는 깃털과 돌 → p.tb 에 떨어진다
  var el = f * p.dur, up = out(el / p.tb), dn = u01((el - p.tb) / 0.12), a = 1 - u01((el - p.tb - 0.1) / 0.25), sw = V.calmN ? 0 : sin(el * 5), i;
  for (i = 0; i < (p.lean ? 4 : 6); i++) { var t = i * TAU / 6 + 0.4, d = p.r * (0.3 + hs(i, 4) * 0.6), rx = x + cos(t) * d, ry = y + sin(t) * d * 0.45, h = (16 + hs(i, 6) * 10) * up * (1 - dn);
    g.globalAlpha = a * 0.7 * (1 - dn); g.strokeStyle = HM.gold; g.lineWidth = 1; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx, ry - h + 4); g.stroke();
    frame(g, rx, ry - h, sw * 0.3 + i, function () { g.globalAlpha = a; g.fillStyle = HM.stoneD; g.beginPath(); g.ellipse(0, 0, 7, 5.5, 0, 0, TAU); g.fill(); g.fillStyle = HM.stoneL; g.beginPath(); g.ellipse(-1.5, -1.5, 4.5, 3, 0, 0, TAU); g.fill(); }); }
  if (!dn) frame(g, x + sw * 6, y - 8 - 26 * up, sw * 0.5 - 0.4, function () { g.globalAlpha = 1; g.fillStyle = HM.w; g.scale(1.4, 1.4); petal(g, 26, 5); g.fill(); g.strokeStyle = HM.silver; g.lineWidth = 0.8; g.stroke(); g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -24); g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('hm_floor', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅이 회색 돌로 물들며 번진다 → 돌결이 또렷해지고 한순간 멈춘다 → 금 사이로 은빛이 샌다
  var el = f * p.dur, R = p.r * out(u01(el / 0.3)), gr = u01((el - 0.12) / 0.2), i;
  g.globalAlpha = 0.9; g.fillStyle = HM.stoneD; g.beginPath(); g.ellipse(x, y, R * 1.04, R * 0.47, 0, 0, TAU); g.fill(); g.fillStyle = HM.stone; g.beginPath(); g.ellipse(x, y, R, R * 0.45, 0, 0, TAU); g.fill();
  g.globalAlpha = 0.5; g.fillStyle = HM.stoneL; g.beginPath(); g.ellipse(x - R * 0.2, y - R * 0.08, R * 0.55, R * 0.2, 0, 0, TAU); g.fill();
  g.globalAlpha = gr; g.strokeStyle = HM.stoneD; g.lineWidth = 1.6; g.beginPath();
  for (i = 0; i < 7; i++) { var t = i * TAU / 7 + 0.3, r0 = R * 0.2, r1 = R * (0.7 + hs(i, 3) * 0.25); g.moveTo(x + cos(t) * r0, y + sin(t) * r0 * 0.45); g.quadraticCurveTo(x + cos(t + 0.3) * r1 * 0.6, y + sin(t + 0.3) * r1 * 0.27, x + cos(t + 0.15) * r1, y + sin(t + 0.15) * r1 * 0.45); } g.stroke();
  g.globalAlpha = 1;
} });
X.kind('hm_crack', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌바닥의 금 사이로 새는 은빛
  var R = p.r, cr = out(u01(f / 0.6)), i;
  if (cr) { for (var w = 0; w < 2; w++) { g.globalAlpha = cr * (w ? 1 : 0.5); g.strokeStyle = w ? HM.w : HM.silver; g.lineWidth = w ? 2 : 7; g.beginPath();
    for (i = 0; i < 7; i++) { var t2 = i * TAU / 7, j; g.moveTo(x, y); for (j = 1; j <= 3; j++) { var rr = R * cr * j / 3, tw = t2 + (j % 2 ? 0.12 : -0.1); g.lineTo(x + cos(tw) * rr, y + sin(tw) * rr * 0.45); } } g.stroke(); } }
  g.globalAlpha = 1;
} });
X.kind('hm_slab', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌바닥째 크게 들려 두꺼운 돌 조각으로 깨진다 (윗면 · 옆면 · 은빛 테)
  var up = out(u01(f / 0.3)), dn = u01((f - 0.3) / 0.7), a = 1 - dn * dn, n = p.lean ? 5 : 8, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.2, d = p.r * (0.35 + hs(i, 2) * 0.4) * (1 + dn * 0.5), s = p.r * (0.22 + hs(i, 5) * 0.1), h = up * (16 + hs(i, 4) * 12) - dn * dn * 34;
    frame(g, x + cos(t) * d, y + sin(t) * d * 0.45 - h, (hs(i, 6) - 0.5) * 0.8 * (up + dn * 2), function () { var P = [[-s, -s * 0.2], [-s * 0.3, -s * 0.45], [s * 0.8, -s * 0.35], [s, s * 0.1], [s * 0.2, s * 0.4], [-s * 0.7, s * 0.3]];
      g.globalAlpha = a; g.fillStyle = HM.stoneD; g.save(); g.translate(0, 5); pg(g, P); g.fill(); g.restore(); g.fillStyle = HM.stone; pg(g, P); g.fill(); g.strokeStyle = HM.w; g.lineWidth = 1.2; g.globalAlpha = a * 0.9; g.stroke();
      g.globalAlpha = a * 0.6; g.fillStyle = HM.stoneL; pg(g, [[-s * 0.6, -s * 0.15], [-s * 0.2, -s * 0.32], [s * 0.4, -s * 0.25], [0, -s * 0.05]]); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('hm_spiral', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지팡이 끝에서 크게 감기는 은빛 나선
  var q = out(f * 2), a = f < 0.7 ? 1 : (1 - f) / 0.3, k = V.calmN ? 0 : f * 9, j, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a * (w ? 1 : 0.4); g.strokeStyle = w ? HM.w : HM.silver; g.lineWidth = w ? 1.6 : 5; g.beginPath();
    for (j = 0; j <= 40 * q; j++) { var u = j / 40, t = u * 4 * PI + k, r = 3 + u * 28; g.lineTo(x + p.s * 8 + cos(t) * r, y - 16 + sin(t) * r * 0.75); } g.stroke(); }
  g.globalAlpha = 1;
} });
function hermione(sid, big) {
  ult(sid, big, 'hermione', { col: big ? HM.silver : HM.gold, pose: 'lunge', snd: 'magic',
    mark: function (c, e) {
      if (big) { c.fx('hm_spiral', { x: c.ux, y: c.uy, s: c.s, dur: e.dur + 0.2 }); c.at(e.dur * 0.6, function () { c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.cx, y1: c.cy, w: 3, c: HM.silver, c2: HM.w, dur: e.dur * 0.4 + 0.1 }); }); }
      else c.fx('hm_float', { x: c.cx, y: c.cy + 0.2, r: 30, tb: e.dur, lean: c.lite, dur: e.dur + 0.4 });
      c.fx('emit', { x: c.cx, y: c.cy, rate: 16, n: 1, dur: e.dur, cols: [HM.gold, HM.w], o: { spd: 14, up: 30, grav: -10, life: 0.6, size: 1.4 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'iceBreak' : 'slam').shake(big ? 0.3 : 0.26).stop(0.05).light(x, y, 54, big ? HM.silver : HM.gold, 0.7, 0.45);
      if (big) { c.fx('hm_floor', { x: x, y: y + 0.2, r: 50, dur: 0.78 }); c.at(0.48, function () { c.fx('hm_crack', { x: x, y: y + 0.2, r: 50, dur: 0.3 }); }); c.at(0.75, function () { c.fx('hm_slab', { x: x, y: y + 0.2, r: 50, lean: c.lite, dur: 0.8 }); c.sfx('quakeHit').shake(0.36).flash(HM.w, 0.07).light(x, y, 64, HM.silver, 0.8, 0.4); }); }
      else { c.fx('crack', { x: x, y: y + 0.3, r: 30, c: HM.stoneD, dur: 1 }); c.burst(x, y - 0.2, [HM.stoneL, HM.stone, HM.gold], 12, { spd: 60, up: 40, grav: 140, life: 0.5 }); }
    } });
}
hermione('w_hermione', false); hermione('w_hermione_x', true);



var JG = { pink: '#ff7ac8', pinkL: '#ffd0ec', deep: '#a8287a', fire: '#ff6a1a', gold: '#ffc23a', yel: '#fff0a0' };
X.kind('jg_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려와 → 쥐고 → 들어 올렸다가 → 내리치는 손
  var el = f * p.dur, dn = out(u01(el / 0.25)), gr = u01((el - 0.25) / 0.15), lift = out(u01((el - 0.4) / 0.35)) * (1 - u01((el - p.tb + 0.06) / 0.06)), a = 1 - u01((el - p.tb - 0.1) / 0.25), hy = y - 50 + dn * 34 - lift * 18, i;
  frame(g, x, hy, 0, function () { g.scale(1.3, 1.3); g.lineWidth = 1.2; g.strokeStyle = JG.pinkL;
    function sh(P) { g.globalAlpha = a * 0.8; g.fillStyle = JG.pink; pg(g, P); g.fill(); g.globalAlpha = a; g.stroke(); }
    sh([[-8, -40], [8, -40], [10, -22], [-10, -22]]); sh([[-13, -24], [13, -24], [14, -4], [9, 1], [-9, 1], [-14, -4]]);
    for (i = 0; i < 4; i++) { var fx = -9 + i * 6, L = [14, 18, 17, 13][i], c = gr * (fx < 0 ? 1 : -1) * 3; sh([[fx - 2.6, -1], [fx + 2.6, -1], [fx + 2.4 + c, L * (1 - gr * 0.3)], [fx - 2.4 + c * 1.6, L * (1 - gr * 0.3)]]); }
    sh([[12, -18], [20, -8 + gr * 2], [17 - gr * 6, 4], [11, -6]]); });
  if (gr) { g.globalAlpha = a * 0.6; g.strokeStyle = JG.pink; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 6 - lift * 18, 10, 13, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('jg_bird', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 덮는 두 날개의 불새: 위에서 날개를 들고 → 아래로 감싸며 내리꽂힌다 · 가운데에 두 팔을 벌린 사람의 그림자
  var el = f * p.dur, up = out(u01(el / 0.25)), dv = u01((el - p.tb + 0.3) / 0.3), e = dv * dv, a = 1 - u01((el - p.tb) / 0.15), sw = V.calmN ? 0 : sin(time * 24), k = 1.7 * up * (1 - e * 0.25), wr = -0.45 + e * 1.3 + (V.calmN ? 0 : sin(el * 8) * 0.06);
  frame(g, x, y - 34 + e * 26, 0, function () { g.scale(k, k); g.globalAlpha = a;
    for (var s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(wr); g.fillStyle = JG.fire; pg(g, [[3, -6], [18, -24], [40, -36], [62, -34], [52, -24], [64, -16], [48, -12], [56, -2], [36, -2], [40, 8], [20, 4], [6, 6]]); g.fill();
      g.fillStyle = JG.gold; pg(g, [[5, -5], [20, -20], [40, -28], [32, -18], [44, -12], [28, -6], [14, 0]]); g.fill(); g.fillStyle = JG.yel; pg(g, [[7, -4], [20, -14], [30, -18], [22, -8]]); g.fill(); g.restore(); }
    for (var i = -1; i <= 1; i++) frame(g, i * 4, 8, PI + i * 0.3, function () { tongue(g, 30, 5, JG.fire, a, sw * 3); tongue(g, 16, 3, JG.yel, a, 0); });
    g.fillStyle = '#3a0a0a'; g.beginPath(); g.arc(0, -16, 3.6, 0, TAU); g.fill(); pg(g, [[-3, -12], [3, -12], [4, 2], [2, 10], [-2, 10], [-4, 2]]); g.fill();
    pg(g, [[-3, -11], [-16, -16 + e * 8], [-17, -14 + e * 8], [-3, -8]]); g.fill(); pg(g, [[3, -11], [16, -16 + e * 8], [17, -14 + e * 8], [3, -8]]); g.fill(); });
  g.globalAlpha = 1;
} });
function jeangrey(sid, big) {
  ult(sid, big, 'jeangrey', { col: big ? JG.fire : JG.pink, pose: 'rise', snd: big ? 'fireRoar' : 'magic',
    mark: function (c, e) { if (big) { c.fx('jg_bird', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.2 }); c.wash(JG.fire, 0.08, e.dur + 0.4); } else c.fx('jg_hand', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.4 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'fireRoar' : 'slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.06).light(x, y, 64, big ? JG.gold : JG.pink, 0.85, 0.5);
      c.fx('shock', { x: x, y: y, r: big ? 52 : 38, c: big ? JG.fire : JG.pink, c2: big ? JG.yel : JG.pinkL, w: 3, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: 26, c: '#4a2a3a', dur: 1.2 });
      c.burst(x, y - 0.4, big ? [JG.yel, JG.gold, JG.fire] : [JG.pinkL, JG.pink, JG.deep], big ? 22 : 14, { spd: 80, up: 40, life: 0.6 }); if (big) c.flash(JG.gold, 0.1);
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: JG.fire, c2: JG.yel, dur: 0.3 }); c.burst(b[0], b[1] - 0.3, [JG.yel, JG.fire], 6, { spd: 40, up: 20, life: 0.4 }); } });
}
jeangrey('w_jeangrey', false); jeangrey('w_jeangrey_x', true);



var SR = { vio: '#b48ae8', pale: '#ece0ff', deep: '#3a2a5a', tower: '#14141c', towerL: '#3a3a48', fire: '#ff5a1a', yel: '#ffd06a' };
X.kind('sr_voice', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입가에서 흘러가는 굽은 목소리 물결
  var a = env(f, 0.1, 0.3), n = 5, i, D = p.len;
  frame(g, x, y - 12, p.a, function () { if (p.s < 0) g.scale(1, -1); g.lineWidth = 2.4;
    for (i = 0; i < n; i++) { var q = (f * 2 + i / n) % 1, d = q * D, r = 6 + q * 16; g.strokeStyle = i % 2 ? SR.vio : SR.pale; g.globalAlpha = a * (1 - q * 0.6); g.beginPath(); g.arc(d, 0, r, -0.7, 0.7); g.stroke(); } });
  g.globalAlpha = 1;
} });
X.kind('sr_swirl', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅의 보랏빛 소용돌이 → 조여든다
  var el = f * p.dur, a = env(f, 0.15, 0.3), tg = u01((el - p.tb) / 0.2), R = p.r * (1 - tg * 0.6), k = V.calmN ? 0 : time * (3 + tg * 8), i, j;
  g.strokeStyle = SR.vio; g.lineWidth = 3;
  for (i = 0; i < 4; i++) { g.globalAlpha = a; g.beginPath(); for (j = 0; j <= 14; j++) { var q = j / 14, t = i * TAU / 3 + q * 4.5 + k, r = R * q; g.lineTo(x + cos(t) * r, y + sin(t) * r * 0.45); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('sr_fire', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갈라진 틈으로 솟는 불기둥
  var h = sin(u01(f * 1.3) * PI), sw = V.calmN ? 0 : sin(time * 26), i;
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var t = i * TAU / 7 + 0.2, d = 8 + hs(i, 3) * 24; frame(g, x + cos(t) * d, y + sin(t) * d * 0.45, 0, function () { var H = (34 + hs(i, 5) * 22) * h; tongue(g, H, 7, '#8a1a08', 0.9, sw * 4); tongue(g, H * 0.85, 5.5, SR.fire, 1, sw * 3); tongue(g, H * 0.5, 3, SR.yel, 1, 0); }); }
  g.globalAlpha = 1;
} });
X.kind('sr_tower', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 오르상크: 화면 높이만큼 솟는 검은 탑과 꼭대기의 네 뿔 → 가라앉는다
  var el = f * p.dur, up = out(u01(el / 0.3)) * (1 - u01((el - p.tb - 0.55) / 0.35)), H = 84 * up, ty = y - 10, bx = x;
  if (H < 2) return; g.globalAlpha = 0.95; g.fillStyle = SR.tower; pg(g, [[bx - 16, ty], [bx - 11, ty - H], [bx + 11, ty - H], [bx + 16, ty]]); g.fill();
  g.fillStyle = SR.towerL; pg(g, [[bx - 12, ty], [bx - 8, ty - H], [bx - 4, ty - H], [bx - 6, ty]]); g.fill();
  [[-10, -18], [-4, -24], [4, -24], [10, -18]].forEach(function (h) { g.fillStyle = SR.tower; pg(g, [[bx + h[0] - 3.5, ty - H + 2], [bx + h[0] * 1.3, ty - H + h[1]], [bx + h[0] + 3.5, ty - H + 2]]); g.fill(); });
  for (var i = 0; i < 4; i++) g.fillRect(bx - 1, ty - H * (0.25 + i * 0.18), 2, 4), dot(g, bx, ty - H * (0.25 + i * 0.18) + 2, 1.4, SR.fire, 0.9);
  g.globalAlpha = 1;
} });
X.kind('sr_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 탑 꼭대기에서 땅으로 내리꽂히는 번개
  var a = f < 0.4 ? 1 : (1 - f) / 0.6, k = V.calmN ? 0 : Math.floor(f * 16), x0 = p.tx, y0 = p.ty, w, j;
  for (w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? '#ffffff' : SR.vio; g.lineWidth = w ? 1.6 : 5; g.beginPath(); g.moveTo(x0, y0);
    for (j = 1; j <= 7; j++) { var q = j / 7; g.lineTo(x0 + (x - x0) * q + (j < 7 ? (hs(j + k * 5, 3) - 0.5) * 16 : 0), y0 + (y - y0) * q); } g.stroke(); }
  g.globalAlpha = 1;
} });
function saruman(sid, big) {
  ult(sid, big, 'saruman', { col: SR.vio, pose: 'shake', snd: 'dark',
    mark: function (c, e) {
      c.fx('sr_voice', { x: c.ux, y: c.uy, a: Math.atan2(c.cy - c.uy, c.cx - c.ux), s: c.cx < c.ux - 0.01 ? -1 : 1, len: dist(c.ux, c.uy, c.cx, c.cy) * 16, dur: e.dur + 0.2 });
      c.fx('sr_swirl', { x: c.cx, y: c.cy + 0.2, r: 30, tb: e.dur, dur: e.dur + 0.6 }); if (big) c.fx('sr_tower', { x: c.cx, y: c.cy - 1.2, tb: e.dur, dur: e.dur + 0.95 });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'boom' : 'curse').shake(big ? 0.4 : 0.22).stop(big ? 0.07 : 0.04).light(x, y, 56, big ? SR.fire : SR.vio, 0.75, 0.5);
      if (big) { c.fx('sr_bolt', { x: x, y: y, tx: x * 16 + 8, ty: (y - 1.2) * 16 + 4 - 10 - 84, dur: 0.35 }); c.fx('crack', { x: x, y: y + 0.3, r: 40, c: '#2a1a10', dur: 1.3 }); c.at(0.08, function () { c.fx('sr_fire', { x: x, y: y + 0.3, lean: c.lite, dur: 0.9 }); }); c.flash(SR.yel, 0.08); for (var i = 0; i < (c.lite ? 3 : 6); i++) { var t = i * TAU / 6; c.burst(x + cos(t) * 1.2, y + sin(t) * 0.6, [SR.yel, SR.fire, '#3a1a0a'], 4, { spd: 30, up: 90, grav: 120, life: 0.6 }); } }
      else c.burst(x, y - 0.3, [SR.pale, SR.vio], 12, { spd: 50, up: 20, life: 0.5 }).fx('shock', { x: x, y: y, r: 36, c: SR.vio, c2: SR.pale, w: 2, dur: 0.45 });
    } });
}
saruman('w_saruman', false); saruman('w_saruman_x', true);
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }


function jangbogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jangbogo', own: 1,
    motion: big ? '세 항구를 잇는 붉은 돛' : '순풍을 탄 흰 돛',
    cast: function (c) { cast0(c, '#ffd24a', 'rise', 0.3, 3); c.sfx('water'); DS.searoad.start(c, big); },
    pulse: function (c) { DS.searoad.arrive(c, false); },
    beat: function (c, i, last) {
      DS.searoad.arrive(c, last);
      c.boom('buff').light(c.ux, c.uy, big ? 40 : 32, '#ffd24a', 0.65, 0.4);
    },
    cancel: function (c) { DS.searoad.cancel(c); }
  });
}
jangbogo('w_jangbogo', false); jangbogo('w_jangbogo_x', true);


[false,true].forEach(function(big){
  X.reg(DS.wiUlt('leonidas',big),{tier:big?5:4,guest:'leonidas',own:1,
    motion:big?'붉은 창을 방패로 감싸기':'',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shieldWall.start(c,big);
    },
    pulse:function(c){DS.shieldWall.ready(c,false);},
    beat:function(c,i,last){DS.shieldWall.ready(c,last);},
    cancel:function(c){DS.shieldWall.cancel(c);}
  });
});



function achilles(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'achilles', own: 1,
    motion: big ? '두 말이 달려와 여섯 번 찌르기' : '창 다섯 자루를 한꺼번에 찌르기',
    cast: function (c) { cast0(c, '#ffc54b', 'back', big ? .11 : .07, 3); c.sfx('swoosh'); DS.bronze.start(c, big); },
    pulse: function (c) { DS.bronze.tap(c, false); },
    beat: function (c, i, last) { DS.bronze.tap(c, last); },
    cancel: function (c) { DS.bronze.cancel(c); }
  });
}
achilles('w_achilles', false); achilles('w_achilles_x', true);






[false,true].forEach(function(big){
  X.reg(DS.wiUlt('wanggeon',big),{tier:big?5:4,guest:'wanggeon',own:1,
    motion:big?'세 깃발을 한 줄로 잇기':'뱃머리에서 널판 내리기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shoreParty.start(c,big);
    },
    beat:function(c,i,last){DS.shoreParty.land(c,last);},
    cancel:function(c){DS.shoreParty.cancel(c);}
  });
});




[false,true].forEach(function(big){
  var sid=DS.wiUlt('yangmanchun',big),S=DS.SKILLS[sid];if(!S)return;
  U.combo(sid,{beats:[big?.75:.6],w:[1],desc:S.desc});
  X.reg(sid,{tier:big?5:4,guest:'yangmanchun',own:1,
    motion:big?'봉화 아래 금빛 활 펴기':'성벽에서 각궁 당기기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.fortressBow.start(c,big);
    },
    beat:function(c,i,last){DS.fortressBow.hit(c,last);},
    cancel:function(c){DS.fortressBow.cancel(c);}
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
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }

function volt(g, P, w, core, rim, a) { [[3, rim, 0.25],[1.5, rim, 1],[0.7, core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (q) { return w * m[0] * (1 - q * 0.8); }); }); }
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리


var MZ = { ink: '#12060c', flesh: '#4a1424', red: '#c81c34', bone: '#f0dcc8', wood: '#5a3420', beam: '#2c1812', paper: '#ffdc96', glow: '#ff9c3c' };
X.kind('muz_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 몸에서 뻗은 굽은 팔들이 번갈아 후려친다. 끝에는 뼈 가시
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), n = p.n, i, j, u, P, b, r, ph, w, q, L = []; y -= 10; for (i = 0; i < n; i++) L.push(i); L.sort(function (u, v) { return sin(u / n * PI * 2) - sin(v / n * PI * 2); }); L.forEach(function (i) { ph = V.calmN ? 0.6 : el * 7.5 + i * 2.2; r = p.r * (0.55 + 0.45 * Math.abs(sin(ph * 0.5))) * out(f * 4); b = i / n * PI * 2 + 0.3 + sin(ph) * 0.35; P = []; for (j = 0; j <= 10; j++) { u = j / 10; w = b + sin(u * 4.6 - ph) * 0.62 * u; P.push([x + cos(w) * r * u, y + sin(w) * r * 0.62 * u - sin(PI * u) * 16]); } [[MZ.ink, 1.45],[MZ.flesh, 1],[MZ.red, 0.34]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; band(g, P, function (v) { return (7.4 * (1 - v * 0.62)) * m[1]; }); }); g.fillStyle = MZ.bone; g.beginPath(); for (j = 4; j < 10; j += 2) { q = Math.atan2(P[j][1] - P[j - 1][1], P[j][0] - P[j - 1][0]) + (j % 4 ? 1.3 : -1.3); g.moveTo(P[j - 1][0], P[j - 1][1]); g.lineTo(P[j][0] + cos(q) * 13, P[j][1] + sin(q) * 13); g.lineTo(P[j][0], P[j][1]); } q = Math.atan2(P[10][1] - P[9][1], P[10][0] - P[9][0]); g.moveTo(P[10][0] + cos(q) * 20, P[10][1] + sin(q) * 20); g.lineTo(P[10][0] + cos(q + 1.7) * 6, P[10][1] + sin(q + 1.7) * 6); g.lineTo(P[10][0] + cos(q - 1.7) * 6, P[10][1] + sin(q - 1.7) * 6); g.fill(); }); g.globalAlpha = 1;
} });
function hall(g, w, a, tiers) {      // 거꾸로 선 누각. 지붕 끝이 (0,0) 에 가장 가깝다
  var i, W0, Y = -8, h; g.globalAlpha = a; poly(g, MZ.beam, [[-3,-10],[0,2],[3,-10]]); for (i = 0; i < tiers; i++) { W0 = w * (0.5 + i * 0.25); h = 15 + i * 3; poly(g, MZ.beam, [[-W0 * 0.35, Y],[W0 * 0.35, Y],[W0 * 1.22, Y - 9],[W0 * 1.3, Y - 4],[W0 * 1.12, Y - 14],[-W0 * 1.12, Y - 14],[-W0 * 1.3, Y - 4],[-W0 * 1.22, Y - 9]]); poly(g, MZ.wood, [[-W0 * 0.4, Y - 2.4],[W0 * 0.4, Y - 2.4],[W0 * 1.02, Y - 11],[-W0 * 1.02, Y - 11]]); g.fillStyle = MZ.beam; g.fillRect(-W0 * 0.86, Y - 14 - h, W0 * 1.72, h + 1); g.fillStyle = MZ.paper; var n = 3 + i, j; for (j = 0; j < n; j++) g.fillRect(-W0 * 0.8 + j * W0 * 1.6 / n + 1.4, Y - 11.4 - h, W0 * 1.6 / n - 2.8, h - 4.4); g.fillStyle = MZ.wood; for (j = 0; j < n; j++) g.fillRect(-W0 * 0.8 + (j + 0.5) * W0 * 1.6 / n - 0.7, Y - 11.4 - h, 1.4, h - 4.4); g.fillRect(-W0 * 0.8, Y - 9 - h * 0.62, W0 * 1.6,1.4); Y -= 14 + h; }
}
X.kind('muz_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 천장이 삐걱이며 내려왔다가 무너진다
  var el = f * p.dur, up = out(el / 0.3), q = sg(el, p.go - 0.2, p.go), dn = sg(el, p.go + 0.14, p.dur), a = up * (1 - dn), i, D, sh = V.calmN || q > 0 ? 0 : sin(el * 60) * 0.8; q *= q; for (i = 0; i < p.D.length; i++) { D = p.D[i]; put(g, x + D[0] + sh, y + D[1] + 8 - (1 - q) * (D[3] + (1 - up) * 40), D[2], D[2] * (1 - dn * 0.35), dn * (D[0] < 0 ? -0.2 : 0.2), function () { hall(g, 34, a, D[4]); }); }
} });
function muz(sid, big) {
  reg(sid, 'phantom', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.8 : 1.3).castPose(MZ.red).sfx('curse').fx('muz_arm', { x: o[0], y: o[1], n: big ? 8 : 6, r: big ? 68 : 56, dur: 1.02 }); c.at(big ? 0.42 : 0.56, function () { c.sfx('quakeHit').fx('muz_fall', { x: o[0], y: o[1], D: big ? [[-46,-22,0.8,96,3],[48,-18,0.86,104,3],[0,-14,1.35,92,4],[-26,22,0.72,118,2],[34,26,0.76,122,2]] : [[-30,-6,0.72,92,2],[32,-2,0.76,98,2],[0,14,1,88,3]], go: big ? 0.58 : 0.44, dur: big ? 1.35 : 1.05 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c); if (!last) { c.sfx('whirl').shake(0.18).stop(0.03).light(o[0], o[1], 40, MZ.red, 0.6,0.5); [0,0.2,0.4,0.6].forEach(function (t, j) { c.at(t, function () { if (j) c.sfx('slash'); Q.slice(0,6).forEach(function (q, z) { if ((z + j) % 2) return; c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: j * 1.3 + z, len: 30, w: 2.6, core: MZ.bone, c: MZ.red, dur: 0.2 }); c.burst(q[0], q[1],[MZ.red, MZ.ink], 2, { spd: 80, up: 30, life: 0.4, size: 2 }); }); }); }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(MZ.paper, big ? 0.08 : 0.06).light(o[0], o[1], 44, MZ.glow, 0.8,0.5); if (big) c.wash(MZ.red, 0.1,0.8); c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 48 : 36, n: 11, c: MZ.red, dur: 2.5 }); bits(c, o[0], o[1],[MZ.wood, MZ.beam, MZ.paper], big ? 26 : 16, { spd: 140, up: 80, grav: 200, life: 0.7, size: 3 });
    } });
}


var ER = { ink: '#2a140e', skin: '#b87450', dark: '#7c4430', lit: '#e0a07a', hair: '#1e1614', eye: '#7cffb0', tooth: '#f4ead8', steam: '#f0ece4', hard: '#a8dcec', bolt: '#ffe89a' };
X.kind('eren_titan', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 허리까지 솟은 거인: 왼팔, 오른팔, 두 주먹의 차례로 내리친다
  var el = f * p.dur, up = X.ease(sg(el, 0,0.3)), dn = sg(f, 0.82,1), a = 1 - dn, h = 0, i, br = V.calmN ? 0 : sin(el * 8) * 1.2, H = [0,0]; p.ts.forEach(function (t, j) { var q = el < t ? X.ease(sg(el, t - 0.28, t - 0.1)) * (1 - 2 * sg(el, t - 0.09, t)) : -(1 - sg(el, t + 0.12, t + 0.3)), l = j === p.ts.length - 1; if (q) { if (l || j % 2 === 0) H[0] = q; if (l || j % 2) H[1] = q; h = min(h, q); } });
  put(g, x, y + 12, p.s * p.sz, p.sz, 0, function () { g.beginPath(); g.rect(-170,-260,340,284); g.clip(); g.save(); g.beginPath(); g.rect(-170,-260,340,262); g.clip(); g.translate(0,44 + (1 - up) * 120 + dn * 60 + br - h * 5); function arm(sd, q) { var hx = sd * (q > 0 ? 70 + q * 4 : 70 + q * 6), hy = q > 0 ? -56 - q * 74 : -56 - q * 44, ex = sd * (q > 0 ? 84 : 80), ey = q > 0 ? -78 - q * 14 : -76 - q * 12; [[ER.ink, 2],[ER.skin, 0]].forEach(function (m) { g.fillStyle = m[0]; band(g, [[sd * 40,-84],[ex, ey],[hx, hy]], function (v) { return 14 - v * 3 + m[1]; }); }); g.fillStyle = ER.dark; band(g, [[sd * 44,-74],[ex - sd * 3, ey + 7]], function () { return 3; }); disc(g, ER.ink, hx, hy, 17,16); disc(g, p.hard ? ER.hard : ER.skin, hx, hy, 15,14); g.fillStyle = p.hard ? '#5c98b0' : ER.dark; for (var z = 0; z < 4; z++) g.fillRect(hx - 11 + z * 6, hy + 1,2,9); if (p.hard) poly(g, W, [[hx - 10, hy - 6],[hx - 2, hy - 12],[hx + 2, hy - 5],[hx - 5, hy - 1]]); }
    g.globalAlpha = a; poly(g, ER.ink, [[-30,8],[-36,-40],[-54,-76],[-46,-96],[-14,-104],[14,-104],[46,-96],[54,-76],[36,-40],[30,8]]); poly(g, ER.skin, [[-27,8],[-33,-42],[-50,-76],[-43,-93],[-12,-101],[12,-101],[43,-93],[50,-76],[33,-42],[27,8]]); poly(g, ER.lit, [[-42,-88],[-6,-92],[-4,-70],[-22,-62],[-40,-70]]); poly(g, ER.lit, [[42,-88],[6,-92],[4,-70],[22,-62],[40,-70]]); g.fillStyle = ER.dark; for (i = 0; i < 3; i++) { g.fillRect(-15,-52 + i * 15,13,3); g.fillRect(2,-52 + i * 15,13,3); } g.fillRect(-1.2,-92,2.4,92); poly(g, ER.dark, [[-33,-42],[-24,-52],[-21,-20],[-28,0]]); poly(g, ER.dark, [[33,-42],[24,-52],[21,-20],[28,0]]);
    poly(g, ER.hair, [[-22,-100],[-25,-124],[-20,-142],[-6,-152],[10,-151],[22,-140],[26,-122],[22,-98],[15,-108],[-15,-108]]); poly(g, ER.skin, [[-15,-134],[-10,-142],[10,-142],[16,-134],[15,-114],[8,-103],[-7,-103],[-14,-114]]); poly(g, ER.hair, [[-17,-132],[-13,-146],[0,-148],[14,-146],[18,-130],[11,-138],[4,-132],[-2,-140],[-9,-131]]); poly(g, ER.ink, [[-13,-131],[-2,-127],[-2,-123],[-12,-125]]); poly(g, ER.ink, [[13,-131],[2,-127],[2,-123],[12,-125]]); disc(g, ER.eye, -7,-126.6,2.6,2); disc(g, ER.eye, 7,-126.6,2.6,2); var jw = h < 0 || H[0] > 0.4 ? 5 : 0; poly(g, ER.ink, [[-12,-118],[12,-118],[10,-107 + jw],[-10,-107 + jw]]); g.fillStyle = ER.tooth; for (i = 0; i < 6; i++) { g.fillRect(-10.6 + i * 3.6,-117,2.8,3.6); g.fillRect(-9.4 + i * 3.2,-110.6 + jw, 2.4,3); } poly(g, ER.dark, [[-2,-124],[2,-124],[3,-119],[-3,-119]]); g.restore(); g.translate(0,44 + (1 - up) * 120 + dn * 60 + br - h * 5); if (up > 0.6) { arm(-1, H[0]); arm(1, H[1]); } });
  g.globalAlpha = a * 0.4; g.fillStyle = ER.steam; puffs(g, [0,1,2,3,4,5,6].map(function (i) { var t = V.calmN ? 0.4 : (el * 0.9 + hs(i, 3)) % 1; return [x + (hs(i, p.sd) - 0.5) * 110 * p.sz, y + 6 - t * 90 * p.sz, (5 + hs(i, 7) * 6) * sin(PI * t)]; })); g.globalAlpha = 1;
} });
X.kind('eren_rumble', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 뒤에서 걸어오는 큰 거인들의 그림자와 김
  var a = 0.8 * min(1, f * 4) * min(1, (1 - f) * 4), i, el = f * p.dur, X1, Y1, s; for (i = 0; i < 7; i++) { X1 = x + (i - 3) * 36; s = 0.82 + (i % 2) * 0.16; Y1 = y - 26 - (i % 2) * 8 + (V.calmN ? 0 : Math.abs(sin(el * 6 + i * 1.5)) * -5); put(g, X1, Y1, s, s, V.calmN ? 0 : sin(el * 6 + i * 1.5) * 0.05, function () { g.globalAlpha = a; poly(g, '#5c2018', [[-15,40],[-17,-26],[-9,-34],[-8,-40],[-9,-52],[0,-58],[9,-52],[8,-40],[9,-34],[17,-26],[15,40]]); poly(g, '#8a3424', [[-13,40],[-14,-25],[-5,-32],[-3,40]]); g.fillStyle = '#ffd8a0'; g.fillRect(-5,-48,3.4,2.4); g.fillRect(1.6,-48,3.4,2.4); g.fillStyle = ER.tooth; g.fillRect(-5,-42,10,2.4); }); } g.globalAlpha = a * 0.6; g.fillStyle = ER.steam; puffs(g, [0,1,2,3,4,5,6,7,8].map(function (i) { return [x + (i - 4) * 29, y + 8 - f * 10 + (i % 2) * 6,13 + (i % 3) * 4]; })); g.globalAlpha = 1;
} });
function eren(sid, big) {
  var B = big ? [0.56,0.78,1.0,1.5] : [0.56,0.8,1.24], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,1.9], k: big ? 1.225 : 1.195, desc: big ? '거인이 되어 일어선다. 둘레 2칸 적을 세 번 후려치고 두 주먹으로 내리찍어 모두 더해 230%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 상태 이상을 풀고 공격 +30%, 방어 +15% (14초). 약점: 거인의 힘을 쓴 값으로 받는 회복이 30% 적다.' : '거인의 윗몸이 땅에서 일어선다. 둘레 2칸 적을 두 번 후려치고 두 주먹으로 내리찍어 모두 더해 180%, 마지막에 밀어낸다. 둘레 3칸 아군의 상태 이상을 풀고 공격 +20% (12초). 약점: 거인의 힘을 쓴 값으로 받는 회복이 30% 적다.' });
  reg(sid, 'spartacus', big, {
    cast: function (c) { con(c); var o = c.o, i; c.dim(big ? 1.9 : 1.6).castPose(ER.bolt).boom('zap').light(o[0], o[1], 44, ER.bolt, 0.8,0.35); c.fx('eren_flash', { x: o[0], y: o[1], r: big ? 60 : 46, dur: 0.4 }); if (big) c.at(0.62, function () { c.sfx('quakeHit').fx('eren_rumble', { x: o[0], y: o[1] - 1, dur: 1.5 }); }); c.at(0.14, function () { c.sfx('fireRoar').fx('eren_titan', { x: o[0], y: o[1] - 0.9, s: c.s0, sz: big ? 0.8 : 0.66, hard: big, ts: B.map(function (t) { return t - 0.14; }), dur: B[n] + 0.5 }); }); },
    beat: function (c, i, last) {
      var o = c.o, s = c.s0 * (i % 2 ? 1 : -1), Q = marks(c), x = o[0] + s * 2.9, y = o[1] + 0.2; if (!last) { c.boom('slam').shake(0.24).stop(0.04).fx('crack', { x: x, y: y + 0.3, r: 20, n: 6, c: ER.ink, dur: 1.4 }); bits(c, x, y, [ER.steam, '#8a6a50', '#4a3428'], 7); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(ER.bolt, big ? 0.09 : 0.07).light(o[0], o[1], 44, ER.bolt, 0.7,0.5); if (big) c.wash('#c85a34', 0.1,0.8); [-2.7,2.7].forEach(function (d) { bits(c, o[0] + d, y, [ER.steam, '#8a6a50', '#4a3428', big ? ER.hard : ER.lit], big ? 11 : 8, { spd: 150, up: 90, grav: 200, life: 0.7, size: 2.8 }); }); c.ring(o[0], o[1] + 0.3, big ? 76 : 58, ER.steam, { dur: 0.45, w: 4 }).fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 48 : 40, n: 12, c: ER.ink, dur: 2.6 });
    } });
}
X.kind('eren_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 거인이 되는 순간의 누런 번개 다발 (땅에서 위로 퍼진다)
  var o = out(f * 4), a = 1 - f, k = kn(V, f * p.dur, 18), i, b; g.globalAlpha = a * 0.4; disc(g, ER.bolt, x, y - 6, p.r * 0.8 * o, p.r * 0.5 * o); for (i = 0; i < 7; i++) { b = -PI / 2 + (i - 3) * 0.42; volt(g, zig(x, y, x + cos(b) * p.r * 1.5 * o, y + sin(b) * p.r * 1.3 * o, 5,7, i + p.sd, k), 2.2, W, '#ffb43c', a); } g.globalAlpha = 1;
} });


var DK = { suit: '#1f7a5c', dark: '#0f4a3a', lit: '#4cc890', red: '#e03440', glove: '#f0f0ea', bolt: '#7dffa0', core: '#f0fff0', skin: '#f4d0ac', cloud: '#e8eef4', shade: '#a8b8c8', whip: '#143c38' };
X.kind('deku_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 웅크렸다가 위로 뻗는 주먹. 두건의 긴 귀 둘
  var el = f * p.dur, q = X.ease(sg(el, p.go - 0.14, p.go)), a = min(1, f * 9) * min(1, (1 - f) * 6), k = kn(V, el, 18), i, b; put(g, x, y + 8 - q * 10, p.s * p.sz, p.sz, 0.18 * (1 - q) - 0.1 * q, function () { g.globalAlpha = a; g.fillStyle = DK.dark; band(g, [[-2,-18],[-9,-9],[-17 + q * 3,1]], function (v) { return 5 - v; }); poly(g, DK.red, [[-22,-3],[-12,-4],[-11,4],[-23,4]]); g.fillStyle = DK.suit; band(g, [[3,-18],[13 - q * 4,-12 + q * 2],[12 - q * 2,1]], function (v) { return 5 - v; }); poly(g, DK.red, [[6,-3],[16,-3],[18,4],[6,4]]); poly(g, DK.dark, [[-9,-15],[9,-15],[13,-37],[-11,-38]]); poly(g, DK.suit, [[-7,-16],[7,-16],[11,-36],[-9,-37]]); poly(g, DK.lit, [[2,-17],[6,-17],[9,-34],[4,-34]]); poly(g, DK.red, [[-8,-18],[8,-18],[8,-14.6],[-8,-14.6]]); g.fillStyle = DK.dark; band(g, [[-7,-33],[-17,-26],[-14,-17]], function () { return 3.8; }); disc(g, DK.glove, -14,-16,4.6);
    var ex = 15 + q * 3, ey = -27 - q * 16, hx = 6 + q * 19, hy = -20 - q * 54; disc(g, DK.dark, 1,-44,10,10.4); disc(g, DK.suit, 1,-44,8.6,9); poly(g, DK.suit, [[-7,-47],[-17,-56],[-20,-66],[-11,-60],[-2,-53]]); poly(g, DK.suit, [[-1,-53],[-4,-66],[1,-72],[5,-62],[6,-51]]); poly(g, DK.skin, [[1,-47],[9,-46],[9,-39],[2,-37]]); g.fillStyle = DK.dark; g.fillRect(4,-45,4,2.6); poly(g, DK.glove, [[1,-40],[10,-41],[9,-36],[2,-36]]); g.fillStyle = DK.suit; band(g, [[7,-34],[ex, ey],[hx, hy]], function () { return 4.8; }); disc(g, DK.dark, hx, hy, 9); disc(g, DK.glove, hx, hy - 0.6,7.4); poly(g, DK.red, [[-9,-37],[3,-35],[-2,-31],[-22,-28 - hs(k, 2) * 6],[-34,-33 - hs(k, 4) * 8],[-20,-36]]); });
  for (i = 0; i < 3; i++) { b = hs(i + k, 3) * PI * 2; volt(g, zig(x + cos(b) * 20, y - 20 + sin(b) * 24, x + cos(b) * 34 * p.sz, y - 22 + sin(b) * 40 * p.sz, 4,5, i, k), 0.8, DK.core, DK.bolt, a); } g.globalAlpha = 1;
} });
X.kind('deku_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 구름 바다가 주먹 바람에 양쪽으로 찢긴다. 틈 가장자리를 초록 번개가 탄다
  var el = f * p.dur, o = out(el / 0.3), a = min(1, f * 8) * min(1, (1 - f) * 3.4), gp = p.r * o, i, s, u, k = kn(V, el, 16), Y, H = 76, t = sg(f, 0.4,1); g.globalAlpha = a * 0.34 * (1 - t); poly(g, '#bff0ff', [[x - 4, y - 22],[x - gp * 0.9, y - H],[x - gp * 0.6, y - H - 40],[x + gp * 0.6, y - H - 40],[x + gp * 0.9, y - H],[x + 4, y - 22]]);
  for (s = -1; s <= 1; s += 2) { [[DK.shade, 6,0],[DK.cloud, 0,-3]].forEach(function (m) { var L = []; for (i = 0; i < 9; i++) { u = i / 8; L.push([x + s * (gp * (0.55 + u * 0.2) + 14 + u * 92 + (i % 2) * 6), y - H + 26 - (i % 3) * 13 + m[2] - o * 6, (19 - u * 7 + (i % 2) * 4) * (0.6 + 0.4 * o)]); } g.globalAlpha = a * 0.94; g.fillStyle = m[0]; puffs(g, L.map(function (q) { return [q[0], q[1] + m[1], q[2]]; })); }); }
  [0,1,2].forEach(function (z) { var P = [], tw; for (i = 0; i <= 12; i++) { u = i / 12; Y = y - 20 - u * (H + 20) * o; tw = u * 8 + z * 2.1 - (V.calmN ? 0 : el * 14); P.push([x + sin(tw) * (5 + gp * 0.62 * u), Y + cos(tw) * 4 * (1 + u)]); } g.globalAlpha = a * (1 - t); g.fillStyle = [DK.bolt, DK.core, DK.lit][z]; band(g, P, function (v) { return (0.7 + v * 2) * (z === 1 ? 0.7 : 1); }); }); for (i = 0; i < (p.lean ? 2 : 5); i++) { s = i % 2 ? 1 : -1; volt(g, zig(x + s * gp * 0.3, y - H * 0.6 - i * 6, x + s * (gp + 40), y - H + 14 - i * 6,6,7, i + p.sd, k), 1.1, DK.core, DK.bolt, a * (1 - t * 0.7)); } g.globalAlpha = 1;
} });
X.kind('deku_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손에서 뻗어 적을 옭아매는 검은 채찍
  var q = U.follow(V, p), h = out(f * 3), a = min(1, (1 - f) * 5), el = f * p.dur, i, j, u, P; for (i = 0; i < 4; i++) { P = []; for (j = 0; j <= 10; j++) { u = j / 10 * h; var w = min(1, u / 0.3), z = max(0, u - 0.3) / 0.7, t = z * 9 + i * 1.6 - (V.calmN ? 0 : el * 9); P.push([x + (q[0] - x) * w + cos(t) * 14 * min(1, z * 5), y - 14 + (q[1] - y + 14) * w + sin(t) * 5 * min(1, z * 5) + (i - 1.5) * 6 * min(1, z * 5) + sin(PI * w) * (i - 1.5) * 12]); } g.globalAlpha = a; g.fillStyle = DK.bolt; band(g, P, function (v) { return 3 - v * 1.4; }); g.fillStyle = DK.whip; band(g, P, function (v) { return 2.1 - v; }); } g.globalAlpha = 1;
} });
function deku(sid, big) {
  reg(sid, 'choibaedal', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1.2).castPose(DK.bolt).sfx('charge'); },
    beat: function (c) {
      var q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], o = c.o, a = c.a0, s = c.s0, go = big ? 0.92 : 0.52, i; c.boom('punch').shake(0.24).stop(0.05).light(x, y, 36, DK.bolt, 0.7,0.4).spray(x, y - 0.2, [DK.bolt, DK.core, DK.suit], 10, a, 0.6, { spd: 140, up: 20, life: 0.4, size: 2 }); c.fx('uf_slit', { x: x, y: y, tid: q[2], lx: x, ly: y, jx: 0, jy: -4, a: a, len: 46, w: 4, core: W, c: DK.bolt, dur: 0.24 });
      if (big) { c.at(0.14, function () { c.sfx('whirl').fx('deku_whip', { x: o[0], y: o[1], tid: q[2], lx: x, ly: y, dur: 0.66 }); }); [0.24,0.36,0.48,0.6].forEach(function (t, i) { c.at(t, function () { c.sfx('punch').shake(0.14); c.fx('uf_slit', { x: x, y: y, tid: q[2], lx: x, ly: y, jx: 0, jy: -6, a: i * 1.9 + 0.4, len: 40, w: 3.4, core: W, c: DK.bolt, dur: 0.18 }); c.burst(x, y - 0.3, [DK.bolt, DK.core], 4, { spd: 110, up: 20, life: 0.3, size: 1.8 }); }); }); }
      c.at(go - 0.42, function () { c.sfx('charge').fx('deku_man', { x: o[0] + cos(a) * 0.3, y: o[1] + sin(a) * 0.3, s: s, sz: big ? 1.15 : 0.98, go: 0.42, lean: c.lite, dur: big ? 1.35 : 1.15 }); });
      c.at(go, function () { c.boom('slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(DK.core, big ? 0.1 : 0.07).light(x, y, 44, DK.bolt, 0.8,0.5).streak(big ? 12 : 6, -PI / 2, DK.core, 0.4,0.25); if (big) c.wash(DK.lit, 0.1,0.9); c.fx('deku_sky', { x: x, y: y, r: big ? 62 : 40, lean: c.lite, dur: big ? 1.25 : 0.95 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 44 : 30, n: big ? 11 : 8, c: DK.bolt, dur: 2.4 }); bits(c, x, y, [DK.bolt, '#6a5a48', DK.core], big ? 22 : 14, { spd: 130, up: 120, grav: 150, life: 0.7, size: 2.3 }); });
    } });
}


var MA = { ink: '#14161e', coat: '#3c4872', hair: '#1f4a3c', steel: '#e4ecf4', shade: '#8a98ac', red: '#c8283c', skin: '#f0cca8', wood: '#6a3428', core: '#ffffff', gray: '#c8ccd4' };
function pole(g, a, L) { g.globalAlpha = a; g.fillStyle = MA.ink; g.fillRect(-L, -3, L, 6); g.fillStyle = MA.wood; g.fillRect(-L, -1.8, L, 3.6); g.fillStyle = MA.red; g.fillRect(-13,-3.4,6,6.8); poly(g, MA.red, [[-10,3],[-20,9],[-15,4],[-24,5],[-13,1]]); poly(g, MA.ink, [[-8,-6],[8,-7],[40,-4],[52,3],[34,6],[-8,6]]); poly(g, MA.steel, [[-6,-4],[8,-5],[39,-2.4],[48,2.6],[32,1.4],[-6,1]]); poly(g, MA.shade, [[-6,1],[32,1.4],[48,2.6],[33,4.4],[-6,4.4]]); }      // 휜 날이 달린 긴 창 (날밑이 0)
X.kind('maki_run', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 창을 앞세워 낮게 달려 지나간다
  var el = f * p.dur, q = out(el / 0.24), a = min(1, f * 14) * min(1, (1 - f) * 4), d = p.len * (q - 0.12), k = kn(V, el, 16), s = cos(p.a) < -0.01 ? -1 : 1, i; U.frame(g, x, y - 7, p.a, function () { g.globalAlpha = a * 0.5; g.fillStyle = p.c; U.lens(g, -10, d + 40,8); g.fill(); g.globalAlpha = a; g.fillStyle = MA.core; U.lens(g, 0, d + 48,2.6); g.fill(); g.translate(d, 0); g.scale(p.sz, p.sz * s); pole(g, a, 60); poly(g, MA.ink, [[-52,-13],[-30,-15],[-20,-10],[-22,2],[-34,8],[-50,5]]); poly(g, MA.coat, [[-49,-11],[-30,-13],[-23,-9],[-25,0],[-36,5],[-48,3]]); g.fillStyle = MA.ink; band(g, [[-46,1],[-58,5],[-70,1 + hs(k, 1) * 5],[-80,6]], function (v) { return 4.8 - v * 2; }); band(g, [[-42,3],[-38,12],[-50,17]], function (v) { return 4.8 - v * 1.8; }); band(g, [[-28,-9],[-16,-3],[-10,0]], function () { return 3.4; }); disc(g, MA.skin, -21,-18,6,6.4); poly(g, MA.hair, [[-16,-20],[-17,-26],[-26,-26],[-29,-18],[-26,-14],[-23,-20]]); if (!p.dark) poly(g, MA.hair, [[-26,-24],[-38,-27 - hs(k, 3) * 4],[-52,-20],[-40,-20],[-27,-18]]); g.fillStyle = MA.ink; g.fillRect(-20,-20,5,3); if (p.dark) poly(g, MA.red, [[-24,-15],[-18,-13],[-19,-11],[-25,-12]]); }); g.globalAlpha = 1;
} });
X.kind('maki_pin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 박혀 적을 붙들어 두는 창
  var q = U.follow(V, p), u = min(1, f * p.dur / 0.09), a = min(1, (1 - f) * 5), b = 1.05 + (p.i % 3) * 0.24, d = (1 - u) * 90; put(g, q[0] - cos(b) * (d + 22) * 1, q[1] + 6 - sin(b) * (d + 22), 0.62,0.62, b, function () { if (u >= 1 && !V.calmN) g.rotate(sin(f * p.dur * 70) * 0.05 * max(0,1 - f * 3)); pole(g, a, 74); });
} });
X.kind('maki_still', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리 없는 잿빛. 가는 선들이 먼저 그어지고, 뒤늦게 벌어진다
  var el = f * p.dur, op = X.ease(sg(el, p.go, p.go + 0.12)), a = el < p.go ? min(1, el * 9) : 1 - sg(el, p.go + 0.2, p.dur), i, L = p.len, w, b; g.globalAlpha = a * 0.26 * (1 - op); disc(g, MA.gray, x, y, L * 0.8, L * 0.42); for (i = 0; i < p.n; i++) { b = p.a + [0.06,-0.5,0.62,-0.16,0.34,-0.85,1.05][i]; w = sg(el, 0.05 + i * 0.05,0.13 + i * 0.05); if (!w) continue; U.frame(g, x + (hs(i, 3) - 0.5) * L * 0.36, y - 4 + (hs(i, 5) - 0.5) * 20, b, function () { var l = L * (0.6 + hs(i, 7) * 0.24); g.globalAlpha = a; g.fillStyle = MA.ink; U.lens(g, -l, -l + 2 * l * w, 1.6 + op * 9); g.fill(); g.fillStyle = MA.core; U.lens(g, -l, -l + 2 * l * w, 0.8 + op * 5.4); g.fill(); if (op) { g.fillStyle = MA.red; g.globalAlpha = a * 0.9; U.lens(g, -l * 0.8, l * 0.8, op * 1.8); g.fill(); } }); } g.globalAlpha = 1;
} });
function maki(sid, big) {
  reg(sid, 'lancelot', big, {
    cast: function (c) { con(c); c.dim(big ? 1.7 : 1.1).castPose(MA.steel).sfx('charge'); },
    beat: function (c) {
      var a = c.a0, o = c.o, L = big ? 7 : 6, Q = marks(c), m = [o[0] + cos(a) * L * 0.52, o[1] + sin(a) * L * 0.52], go = big ? 0.98 : 0.6; c.boom('arrow').shake(0.24).stop(0.05).streak(big ? 10 : 6, a, MA.steel, 0.35,0.2).light(m[0], m[1], 38, MA.steel, 0.6,0.3).fx('maki_run', { x: o[0], y: o[1], a: a, len: L * 16, sz: 1, c: big ? MA.gray : MA.red, dark: big, dur: 0.62 }); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16 + 14, w: 2.4, c: MA.ink, c2: MA.steel, grow: 0.12, dur: 2.4 }); c.hits(function (x, y) { c.spray(x, y - 0.2, [MA.steel, MA.red, MA.core], 4, a, 0.4, { spd: 140, up: 20, life: 0.35, size: 1.9 }); }, 6);
      Q.slice(0,5).forEach(function (q, i) { c.at(0.2 + i * 0.05, function () { c.sfx('arrow').shake(0.12).fx('maki_pin', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], i: i, dur: big ? 0.75 : go + 0.2 }); }); }); if (big) c.at(0.5, function () { c.sfx('swoosh').fx('maki_still', { x: m[0], y: m[1], a: a, len: 74, n: c.lite ? 5 : 7, go: go - 0.5, dur: 0.86 }); });
      c.at(go, function () { c.boom('slash').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).flash(MA.core, big ? 0.1 : 0.06).light(m[0], m[1], 44, MA.steel, 0.7,0.35); if (big) c.wash(MA.gray, 0.1,0.6); Q.slice(0,6).forEach(function (q, i) { if (!big) c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -4, a: a + (i % 2 ? 0.7 : -0.7), len: 48, w: 3.4, core: MA.core, c: MA.red, dur: 0.32 }); bits(c, q[0], q[1],[MA.red, MA.steel, MA.ink], big ? 4 : 3); }); c.fx('crack', { x: m[0], y: m[1] + 0.3, r: big ? 40 : 28, n: 8, c: MA.ink, dur: 2 }); });
    } });
}


var GT = { ink: '#0e0a18', body: '#4a3470', lit: '#8a68c0', pale: '#e8dcf8', eye: '#ffe05a', gum: '#c23a5c', teal: '#2e6a6c', moss: '#6a7038', robe: '#1c1830', sash: '#d8b048', skin: '#f0d0b0' };
function ghost(g, t, a, C, jw) {      // 저주의 영 셋: 0 = 이빨 물고기, 1 = 눈이 셋인 구더기, 2 = 뿔 난 얼굴 (앞이 +x)
  g.globalAlpha = a; if (t === 0) { poly(g, GT.ink, [[24,-4],[10,-14],[-10,-12],[-22,-4],[-36,-14],[-32,0],[-36,13],[-22,5],[-10,13],[8,14],[20,7],[6,1]]); poly(g, C, [[21,-4.4],[9,-11.6],[-9,-10],[-22,-1],[-32,-9],[-29,0],[-32,9],[-22,3],[-9,10],[7,11],[15,7],[2,1]]); g.fillStyle = GT.pale; g.beginPath(); for (var i = 0; i < 5; i++) { g.moveTo(20 - i * 4,-3 + i * 0.7); g.lineTo(18 - i * 4,3 + i * 0.6 - jw); g.lineTo(16 - i * 4,-2 + i * 0.7); g.moveTo(17 - i * 3,7 - i); g.lineTo(15 - i * 3,1.6 - i * 0.4 + jw); g.lineTo(13.6 - i * 3,6 - i); } g.fill(); disc(g, GT.eye, 8,-7,3); disc(g, GT.ink, 9,-7,1.2); }
  else if (t === 1) { g.fillStyle = GT.ink; puffs(g, [[14,0,12],[2,2,11],[-10,0,9.6],[-20,3,7.6],[-29,1,5.4]]); g.fillStyle = C; puffs(g, [[14,0,10],[2,2,9],[-10,0,7.6],[-20,3,5.8],[-29,1,3.6]]); [[17,-5],[10,-3],[19,2]].forEach(function (q) { disc(g, W, q[0], q[1], 3); disc(g, GT.gum, q[0] + 0.8, q[1], 1.4); }); poly(g, GT.gum, [[22,5],[10,5],[12,9 + jw],[18,9 + jw]]); }
  else { poly(g, GT.ink, [[-14,-10],[-20,-26],[-6,-16],[6,-17],[18,-27],[16,-10],[18,4],[8,16],[-8,16],[-17,4],[-30,12],[-26,0],[-36,-4],[-20,-6]]); poly(g, C, [[-12,-9],[-16,-20],[-6,-13],[6,-14],[15,-21],[13,-9],[15,3],[7,13],[-7,13],[-14,3]]); poly(g, GT.eye, [[-9,-5],[-2,-2],[-8,0]]); poly(g, GT.eye, [[10,-5],[3,-2],[9,0]]); poly(g, GT.ink, [[-8,4],[9,4],[5,11 + jw],[-4,11 + jw]]); g.fillStyle = GT.pale; g.fillRect(-6,4,3,3); g.fillRect(-1,4,3,3); g.fillRect(4,4,3,3); }
}
X.kind('geto_swirl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 사방의 영들이 나선을 그리며 빨려 든다
  var el = f * p.dur, i, n = p.n, C = [GT.body, GT.moss, GT.teal, GT.gum], q, b, r, a, u, j, P, X1, Y1, sp = p.s; y -= p.h; for (i = 0; i < n; i++) { q = sg(el, (i % 3) * 0.05, p.go * (0.82 + (i % 4) * 0.06)); if (q <= 0 || q >= 1) continue; q *= q * 0.6 + 0.4; a = min(1, el * 6 - (i % 3) * 0.2) * min(1, (1 - q) * 6); b = i / n * PI * 2 + sp * q * 5.4; r = p.r * (1 - q); P = []; for (j = 0; j <= 6; j++) { u = max(0, q - (1 - j / 6) * 0.16); var c = i / n * PI * 2 + sp * u * 5.4, d = p.r * (1 - u); P.push([x + cos(c) * d, y + sin(c) * d * 0.62]); } g.globalAlpha = max(0, a) * 0.55; g.fillStyle = C[i % 4]; band(g, P, function (v) { return 7 * v * p.sz; }); X1 = x + cos(b) * r; Y1 = y + sin(b) * r * 0.62; var dx = P[6][0] - P[5][0], fl = dx < 0 ? -1 : 1, z = p.sz * (0.5 + 0.5 * (1 - q)); put(g, X1, Y1, fl * z, z, Math.atan2(P[6][1] - P[5][1], Math.abs(dx) + 0.01) * 0.7, function () { ghost(g, i % 3, max(0, a), C[i % 4], V.calmN ? 1 : 2 * Math.abs(sin(el * 12 + i))); }); }
  r = p.core * out(el / p.go); [[GT.lit, 1.5,0.35],[GT.ink, 1.12,1],[GT.body, 0.9,1]].forEach(function (m) { g.globalAlpha = m[2]; disc(g, m[0], x, y, r * m[1]); }); for (i = 0; i < 3; i++) { P = []; for (j = 0; j <= 7; j++) { u = j / 7; b = i * 2.1 + sp * ((V.calmN ? 0 : el * 13) - u * 3.4); P.push([x + cos(b) * r * u, y + sin(b) * r * u]); } g.globalAlpha = 1; g.fillStyle = i ? GT.lit : GT.pale; band(g, P, function (v) { return r * 0.14 * sin(PI * v) + 0.3; }); } g.globalAlpha = 1;
} });
X.kind('geto_burst', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뭉친 것이 터져 나오는 굵은 나선. 결마다 눈이 떠 있다
  var o = out(f * 2.6), a = f > 0.45 ? (1 - f) / 0.55 : 1, r = p.r * o, i, j, u, b, P, k = p.s * (V.calmN ? 0.5 : f * p.dur * 7), n = 5; for (i = 0; i < n; i++) { P = []; for (j = 0; j <= 10; j++) { u = j / 10; b = i * PI * 2 / n + k + p.s * u * 2.6; P.push([x + cos(b) * r * u, y - 4 + sin(b) * r * u * 0.64]); } [[GT.ink, 0.25],[i % 2 ? GT.body : GT.teal, 0.19],[GT.lit, 0.07]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; band(g, P, function (v) { return r * m[1] * Math.pow(sin(PI * min(1,0.08 + v * 0.92)), 0.8) * (1 - f * 0.5) + 0.2; }); }); if (!p.lean) [5,8].forEach(function (z) { disc(g, W, P[z][0], P[z][1], 3.6 * (1 - f * 0.4)); disc(g, GT.gum, P[z][0], P[z][1], 1.7); }); } g.globalAlpha = a; disc(g, GT.pale, x, y - 4, r * 0.17 * (1 - f)); g.globalAlpha = 1;
} });
X.kind('geto_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 넓은 소매를 든 스님 옷의 그림자
  var el = f * p.dur, a = 0.95 * min(1, f * 7) * min(1, (1 - f) * 6), up = X.ease(sg(f, 0.05,0.3)), w = V.calmN ? 0 : sin(el * 4) * 2; put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, GT.robe, [[-9,-46],[9,-46],[13,-20],[18 + w, 3],[-19 + w, 3],[-13,-20]]); poly(g, GT.sash, [[-9,-46],[-3,-46],[13,-14],[13,-7],[-4,-24],[-12,-32]]); poly(g, '#8a6a28', [[-4,-40],[11,-14],[12,-11],[-6,-34]]); poly(g, GT.robe, [[6,-45],[18,-48 - up * 8],[30,-56 - up * 14],[34,-40 - up * 8],[28,-24],[10,-32]]); poly(g, GT.robe, [[-7,-45],[-18,-36],[-23,-18],[-12,-16],[-6,-30]]); disc(g, GT.skin, 32,-54 - up * 14,3.8); disc(g, GT.skin, 0,-54,6.6,7.6); poly(g, GT.ink, [[-7,-52],[-9,-62],[0,-67],[8,-62],[7,-57],[2,-61],[-2,-50],[-7,-40],[-11,-36]]); disc(g, GT.ink, -3,-67,4.6,4); g.fillStyle = GT.ink; g.fillRect(2,-55,4,1.2); });
} });
function geto(sid, big) {
  reg(sid, 'frankenstein', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.9 : 1.3).castPose(GT.lit).sfx('curse').fx('geto_man', { x: o[0], y: o[1], s: c.s0, sz: big ? 1.05 : 0.88, dur: big ? 1.6 : 1.15 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy, s = c.s0, go = big ? 1.02 : 0.62; c.shake(0.16).stop(0.04).light(x, y, 36, GT.lit, 0.6,0.4).sfx('dark').fx('geto_burst', { x: x, y: y, r: 22, s: -s, lean: 1, dur: 0.34 }); c.fx('geto_swirl', { x: x, y: y, h: big ? 26 : 12, n: c.lite ? 6 : big ? 11 : 7, r: big ? 92 : 66, sz: big ? 0.92 : 0.86, core: big ? 22 : 12, s: s, go: go, dur: go }); [0.2,0.45,0.7].forEach(function (t) { if (t < go - 0.1) c.at(t, function () { c.sfx('curse').shake(0.1); }); }); if (big) c.at(go - 0.2, function () { c.sfx('charge'); });
      c.at(go, function () { c.boom('boom').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(GT.pale, big ? 0.09 : 0.06).light(x, y, 44, GT.lit, 0.85,0.5); if (big) c.wash(GT.body, 0.1,0.9); c.fx('geto_burst', { x: x, y: y, r: big ? 64 : 42, s: s, lean: c.lite, dur: big ? 0.85 : 0.7 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 46 : 28, n: big ? 11 : 8, c: GT.body, dur: 2.5 }); bits(c, x, y, [GT.lit, GT.body, GT.gum, GT.ink], big ? 24 : 14); });
    } });
}


var HW = { red: '#d82a34', deep: '#8a1420', lit: '#ff7468', coat: '#c8a46a', fur: '#f0e4cc', ink: '#241418', hair: '#e8c070', skin: '#f2caa0' };
function quill(g, l, w, a) { g.globalAlpha = a; poly(g, HW.deep, [[l * 0.5,0],[l * 0.16, -w],[-l * 0.34, -w * 0.9],[-l * 0.3, -w * 0.3],[-l * 0.5,0],[-l * 0.3, w * 0.5],[-l * 0.38, w],[l * 0.1, w]]); poly(g, HW.red, [[l * 0.46,0],[l * 0.15, -w * 0.72],[-l * 0.3, -w * 0.62],[-l * 0.4,0]]); poly(g, HW.lit, [[l * 0.44,0],[-l * 0.5,-0.7],[-l * 0.5,0.7]]); }
X.kind('hawk_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길 위를 스치듯 난다. 여덟 겹 붉은 깃의 날개 한 쌍
  var el = f * p.dur, q = X.ease(sg(el, 0, p.go)), up = sg(el, p.go, p.dur), a = min(1, f * 10) * min(1, (1 - f) * 6), dx = cos(p.a), dy = sin(p.a), d = p.len * (q * 0.9 + up * 0.25), s = p.s, fl = V.calmN ? 0.2 : sin(el * 13), i, z; put(g, x + dx * d + (Math.abs(dx) < 0.3 ? s * up * 40 : 0), y + dy * d - 24 - up * up * 80, s * p.sz, p.sz, -0.05 - up * 0.5, function () { function wing(sd, dark) { for (i = 0; i < 8; i++) { z = i / 7; var b = -PI / 2 - 0.1 - z * 1.25 + fl * 0.24 * (1 - z * 0.4) + (sd ? 0.42 : 0), l = 62 - Math.abs(z - 0.25) * 34; g.save(); g.translate(-2 + sd * 7,-5); g.rotate(b); g.translate(l * 0.52,0); g.globalAlpha = a; poly(g, HW.ink, [[l * 0.54,0],[l * 0.2,-7],[-l * 0.5,-5],[-l * 0.5,5],[l * 0.16,7]]); poly(g, dark ? HW.deep : i % 2 ? HW.red : '#e8484a', [[l * 0.5,0],[l * 0.19,-5.4],[-l * 0.5,-3.6],[-l * 0.5,3.6],[l * 0.15,5.4]]); if (!dark) { g.fillStyle = HW.lit; g.fillRect(-l * 0.4,-0.7, l * 0.8,1.4); } g.restore(); } } wing(1,1); poly(g, HW.ink, [[-8,-7],[14,-8],[18,0],[10,6],[-10,5],[-34,8],[-40,3],[-22,-1]]); poly(g, HW.coat, [[-6,-5],[13,-6],[15,0],[9,4],[-9,3]]); poly(g, HW.fur, [[10,-9],[18,-8],[19,2],[13,4]]); g.fillStyle = '#38384a'; band(g, [[-8,1],[-22,3],[-36,5]], function () { return 3; }); g.fillStyle = HW.coat; band(g, [[8,-2],[20,4],[32,1]], function () { return 3; }); disc(g, HW.skin, 21,-8,5.6); poly(g, HW.hair, [[16,-7],[12,-15],[18,-13],[20,-18],[24,-14],[28,-12],[20,-11]]); g.fillStyle = HW.lit; g.globalAlpha = a * 0.6; g.fillRect(20,-10,7,3); wing(0,0); });
} });
X.kind('hawk_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄지어 나는 깃털 칼
  var i, u, L = p.len, w; U.frame(g, x, y - 5, p.a, function () { for (i = 0; i < p.n; i++) { u = f * 1.5 - (i % 5) * 0.09; if (u <= 0 || u >= 1) continue; w = (i - (p.n - 1) / 2) * 5.4 * (1 - u * 0.4); g.globalAlpha = 0.45; g.fillStyle = HW.lit; g.save(); g.translate(0, w); U.lens(g, max(0, L * u - 46), L * u, 1.8); g.fill(); g.translate(L * u, 0); quill(g, 24 * p.sz, 5 * p.sz, min(1, (1 - u) * 6)); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('hawk_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 길 위에 떠서 떨다가 한꺼번에 내리꽂히는 깃털들
  var el = f * p.dur, i, n = p.n, L = p.len, u, X1, Y1, b, q, up, a = min(1, f * 8) * min(1, (1 - f) * 5), dx = cos(p.a), dy = sin(p.a); for (i = 0; i < n; i++) { u = (i + 0.5) / n; up = out(el / 0.2 - u * 0.4); q = sg(el, p.go - 0.1 + (i % 3) * 0.02, p.go + (i % 3) * 0.02); q *= q; X1 = x + dx * L * u - dy * ((i % 3) - 1) * 13; Y1 = y + dy * L * u + dx * ((i % 3) - 1) * 9; b = PI / 2 + (hs(i, 3) - 0.5) * 0.7 + (V.calmN || q ? 0 : sin(el * 30 + i) * 0.06); g.save(); g.translate(X1 - cos(b) * 50 * (1 - q), Y1 + 2 - sin(b) * 58 * (1 - q) * up); g.rotate(b); if (q > 0 && q < 1) { g.globalAlpha = 0.5; g.fillStyle = HW.lit; U.lens(g, -70,0,2); g.fill(); } quill(g, 34 * p.sz, 6 * p.sz, a); g.restore(); } g.globalAlpha = 1;
} });
function hawk(sid, big) {
  reg(sid, 'earhart', big, {
    cast: function (c) { con(c); var a = c.a0, L = (big ? 9 : 8) * 16, o = c.o; c.dim(big ? 1.5 : 1.1).castPose(HW.lit).sfx('swoosh').fx('hawk_fly', { x: o[0], y: o[1], a: a, s: c.s0, len: L, sz: big ? 1.18 : 0.96, go: 0.6, dur: 1.02 }); },
    beat: function (c, i, last) {
      var a = c.a0, L = (big ? 9 : 8) * 16, o = c.o, m = [o[0] + cos(a) * L / 32, o[1] + sin(a) * L / 32]; c.sfx('arrow').shake(0.12 + i * 0.03).light(m[0], m[1], 36, HW.lit, 0.5,0.2).fx('hawk_shot', { x: o[0] + cos(a) * i * 0.8, y: o[1] + sin(a) * i * 0.8, a: a, len: L, n: c.lite ? 5 : big ? 9 : 7, sz: big ? 1.1 : 1, dur: 0.34 }); c.hits(function (x, y) { c.spray(x, y - 0.2, [HW.red, HW.lit, HW.deep], 3, a, 0.5, { spd: 120, up: 24, life: 0.4, size: 2 }); }, 6); if (!last) return;
      c.fx('hawk_storm', { x: o[0] + cos(a) * 0.6, y: o[1] + sin(a) * 0.6, a: a, len: L, n: c.lite ? 7 : big ? 14 : 9, sz: big ? 1.15 : 0.95, go: big ? 0.46 : 0.34, dur: big ? 1.05 : 0.85 }); c.at(big ? 0.46 : 0.34, function () { c.boom('slash').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.06).flash(HW.lit, big ? 0.09 : 0.06).light(m[0], m[1], 44, HW.red, 0.75,0.4); if (big) c.wash(HW.red, 0.09,0.7); c.hits(function (x, y, j) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[j], lx: x, ly: y, jx: 0, jy: -5, a: 1.2 + j * 0.3, len: 42, w: 3, core: W, c: HW.red, dur: 0.28 }); bits(c, x, y, [HW.red, HW.lit, HW.deep], 4, { spd: 80, up: 80, grav: 60, life: 0.9, size: 2.4 }); }, 6); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L, w: 2.2, c: HW.deep, c2: HW.lit, grow: 0.1, dur: 2.2 }); });
    } });
}


var SK = { ink: '#3a4048', shade: '#a8b2bc', smoke: '#e6ebf0', core: '#ffffff', iron: '#4c5460', lit: '#9aa6b4', ember: '#ff7a30', green: '#4c7a6a', skin: '#e8b890' };
X.kind('smok_snake', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뭉게뭉게 이어진 뱀. 목표를 물고 되돌아온다
  var q = U.follow(V, p), el = f * p.dur, h = el < 0.13 ? out(el / 0.13) : 1, a = min(1, (1 - f) * 5), i, u, L = [], n = 13, tx = q[0], ty = q[1] - 4, d = Math.hypot(tx - x, ty - y) || 1, nx = -(ty - y) / d, ny = (tx - x) / d, w, X1, Y1, s = tx < x ? -1 : 1, jw = el < 0.12 ? 0.5 : 0.12; for (i = 0; i <= n; i++) { u = i / n * h; w = sin(u * 8 - (V.calmN ? 0 : el * 11)) * 11 * sin(PI * min(1, u * 1.05)); L.push([x + (tx - x) * u + nx * w * min(1, d / 60) - s * sin(PI * u) * max(0,50 - d) * 0.5, y - 12 * (1 - u) + (ty - y) * u + ny * w * min(1, d / 60) - sin(PI * u) * max(8,44 - d * 0.4), (6 + u * 5 + (i % 2) * 2) * p.sz]); } [[SK.ink, 1.7,0.8],[SK.shade, 0.4,1],[SK.smoke, -1.8,1]].forEach(function (m, z) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; puffs(g, L.map(function (q) { return [q[0] - (z === 2 ? 1 : 0), q[1] - (z === 2 ? 2 : 0), q[2] + m[1]]; })); }); X1 = L[n][0]; Y1 = L[n][1]; put(g, X1, Y1, s * p.sz, p.sz, 0, function () { g.globalAlpha = a; g.save(); g.rotate(jw * 1.3); poly(g, SK.ink, [[-13,-2],[-10,10],[8,10],[24,5],[25,0]]); poly(g, SK.shade, [[-11,0],[-8,8],[8,8],[22,3.6],[22,1]]); poly(g, W, [[20,1],[18,-5],[16,1]]); g.restore(); g.save(); g.rotate(-jw); poly(g, SK.ink, [[-15,2],[-17,-8],[-8,-16],[5,-15],[14,-10],[27,-7],[31,-2],[28,2]]); poly(g, SK.smoke, [[-13,1],[-14,-7],[-7,-13.6],[5,-12.8],[13,-8],[26,-5],[28.6,-2],[27,0.6]]); poly(g, W, [[26,0],[23.4,8],[21,0]]); poly(g, W, [[17,0],[15.4,5],[13.6,0]]); poly(g, SK.ink, [[24,-4.6],[27,-4],[25,-3]]); g.restore(); poly(g, SK.ember, [[1,-11],[10,-7.4],[2,-6.6]]); g.fillStyle = SK.ink; g.fillRect(4,-9.4,1.8,2.6); }); g.globalAlpha = 1;
} });
X.kind('smok_jutte', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갈고리가 달린 긴 쇠몽둥이가 큰 호를 그리며 내려친다
  var el = f * p.dur, q = sg(el, p.go - 0.13, p.go), a = min(1, f * 10) * min(1, (1 - f) * 5), b; q *= q; b = -2.5 + q * 2.72; put(g, x - p.s * 58 * p.sz, y - 14 * p.sz, p.s * p.sz, p.sz, 0, function () { if (q > 0.05) { g.globalAlpha = a * 0.6 * (1 - sg(el, p.go, p.go + 0.2)); g.fillStyle = SK.smoke; g.beginPath(); g.arc(0,0,70, b - 1.5 * q, b); g.arc(0,0,40, b, b - 1.1 * q, true); g.closePath(); g.fill(); } g.rotate(b); g.globalAlpha = a; poly(g, SK.ink, [[-8,-5.4],[66,-5],[72,0],[66,5],[-8,5.4]]); poly(g, SK.iron, [[-6,-3.4],[65,-3.2],[69,0],[65,3.2],[-6,3.4]]); poly(g, SK.lit, [[8,-2.8],[64,-2.6],[66,-0.8],[8,-0.8]]); g.strokeStyle = SK.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(12,3); g.lineTo(12,13); g.lineTo(26,13); g.stroke(); g.strokeStyle = SK.iron; g.lineWidth = 2.6; g.stroke(); g.fillStyle = SK.green; g.fillRect(-7,-4.2,14,8.4); disc(g, SK.skin, 0,1,6); });
} });
X.kind('smok_giant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 연기가 뭉쳐 이룬 큰 어깨와 얼굴, 입에 문 시가 두 개비
  var el = f * p.dur, o = out(f * 4), a = 0.86 * min(1, f * 6) * min(1, (1 - f) * 4.6), k = V.calmN ? 0 : el * 3, i, B = [[-30,-34,17],[30,-34,17],[-16,-40,17],[16,-40,17],[0,-36,20],[-12,-18,17],[12,-18,17],[-44,-20,12],[44,-22,12],[0,-4,18],[-22,2,13],[22,2,13],[0,10,11]]; put(g, x, y, p.s * p.sz * o, p.sz * o, 0, function () { [[SK.ink, 2.4,0.7],[SK.shade, 0,1],[SK.smoke, -4,1]].forEach(function (m, z) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; puffs(g, B.map(function (q, i) { return [q[0] + sin(k + i) * 1.6 - (z === 2 ? 1.6 : 0), q[1] + cos(k + i * 2) * 1.4 - (z === 2 ? 3 : 0), q[2] + m[1]]; })); }); g.globalAlpha = a; disc(g, SK.ink, 0,-64,14,15.4); disc(g, SK.smoke, 0,-64,12,13.4); g.fillStyle = SK.ink; g.beginPath(); [[-13,-66],[-10,-80],[-4,-76],[0,-84],[5,-77],[11,-80],[13,-66],[6,-72],[-6,-72]].forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.fill(); g.fillStyle = W; g.beginPath(); [[-11,-68],[-9,-77],[-4,-74],[0,-81],[5,-75],[9,-77],[11,-68],[5,-71],[-5,-71]].forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.fill(); poly(g, SK.ink, [[-8,-65],[-1,-62],[-7,-61.4]]); poly(g, SK.ink, [[9,-65],[2,-62],[8,-61.4]]); [[2,-55,20,-50],[2,-53,17,-45]].forEach(function (q) { g.strokeStyle = SK.ink; g.lineWidth = 4.4; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); g.strokeStyle = '#8a5a3a'; g.lineWidth = 2.6; g.stroke(); disc(g, SK.ember, q[2], q[3], 2.4); }); });
} });
X.kind('smok_white', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 바닥을 타고 퍼지는 흰 연기 물결
  var o = out(f * 2.2), a = (1 - f) * 0.6, i, n = 13, b, L = [], r = p.r * o; for (i = 0; i < n; i++) { b = i / n * PI * 2 + p.sd; L.push([x + cos(b) * r, y + 6 + sin(b) * r * 0.5 - f * 8, p.r * 0.2 * (1 - f * 0.4) + (i % 3) * 2]); } g.globalAlpha = a; g.fillStyle = SK.shade; puffs(g, L.map(function (q) { return [q[0], q[1] + 2.4, q[2] + 1]; })); g.fillStyle = SK.smoke; puffs(g, L); g.globalAlpha = 1;
} });
function smok(sid, big) {
  reg(sid, 'hook', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 1.6 : 1.1).castPose(SK.smoke).sfx('wind').fx('smok_white', { x: o[0], y: o[1], r: big ? 34 : 24, dur: 0.6 }); if (big) c.at(0.1, function () { c.fx('smok_giant', { x: o[0] - s * 0.6, y: o[1] - 0.2, s: s, sz: 0.86, dur: 1.2 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy], x = q[0], y = q[1], o = c.o, s = c.s0; if (!last) { c.sfx('swoosh').shake(0.2).stop(0.05).light(x, y, 32, SK.smoke, 0.6,0.3).fx('smok_snake', { x: o[0], y: o[1], tid: q[2], lx: x, ly: y, sz: big ? 1.2 : 1, dur: 0.56 }); if (big) c.at(0.05, function () { c.fx('smok_snake', { x: o[0] - s * 0.5, y: o[1] - 2.2, tid: q[2], lx: x, ly: y, sz: 0.8, dur: 0.48 }); }); c.burst(x, y, [SK.smoke, SK.shade], 8, { spd: 90, up: 30, life: 0.45, size: 2.6 }); c.at(0.24, function () { c.sfx('whirl').fx('smok_jutte', { x: o[0] + s * 1.4, y: o[1], s: s, sz: big ? 1.4 : 1.05, go: 0.16, dur: big ? 0.8 : 0.66 }); }); return; }
      c.boom('slam').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.07).flash(W, big ? 0.09 : 0.06).light(x, y, 44, SK.smoke, 0.7,0.4); if (big) c.wash(SK.smoke, 0.1,0.8); c.fx('smok_white', { x: x, y: y, r: big ? 66 : 42, dur: big ? 0.95 : 0.7 }); if (big) c.at(0.12, function () { c.sfx('wind').fx('smok_white', { x: x, y: y, r: 42, dur: 0.8 }); }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 40 : 28, n: big ? 10 : 8, c: SK.ink, dur: 2.3 }); c.fx('uf_slit', { x: x, y: y, tid: q[2], lx: x, ly: y, jx: 0, jy: -4, a: 1.3, len: big ? 58 : 44, w: 4.4, core: W, c: SK.lit, dur: 0.26 }); bits(c, x, y, [SK.smoke, SK.iron, SK.ember], big ? 18 : 12);
    } });
}


var KP = { red: '#f02a3c', deep: '#6a0c1c', lit: '#ff9a90', ink: '#160c14', steel: '#c8d4e4', shade: '#6a788e', core: '#f8fcff', gold: '#f0c860', white: '#f6eef0' };
function chain(g, P, w, a) {      // 고리가 이어진 사슬: 넓은 고리와 옆으로 선 고리가 번갈아
  var i, p, q, b, n = P.length - 1; g.globalAlpha = a; [[KP.ink, 2.6],[KP.shade, 1.5],[KP.steel, 0.7]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = w * 0.34 * m[1]; g.beginPath(); for (i = 0; i < n; i++) { p = P[i]; q = P[i + 1]; b = Math.atan2(q[1] - p[1], q[0] - p[0]); var X1 = (p[0] + q[0]) / 2, Y1 = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]) * 0.64; g.moveTo(X1 + cos(b) * l, Y1 + sin(b) * l); if (i % 2) g.lineTo(X1 - cos(b) * l, Y1 - sin(b) * l); else g.ellipse(X1, Y1, l, w, b, 0, PI * 2); } g.stroke(); });
}
X.kind('kura_eyes', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에서 뜨이는 붉은 두 눈
  var o = X.ease(sg(f, 0.04,0.22)) * (1 - X.ease(sg(f, 0.86,1))), a = min(1, f * 8) * min(1, (1 - f) * 8), s, r = p.r; g.globalAlpha = a * 0.55; g.fillStyle = KP.ink; g.beginPath(); g.ellipse(x, y, r * 3.3, r * 1.15,0,0, PI * 2); g.fill(); for (s = -1; s <= 1; s += 2) put(g, x + s * r * 1.5, y, s, 1,0.1, function () { function lid(m) { g.beginPath(); g.moveTo(-r * 1.02 * m, r * 0.16); g.quadraticCurveTo(-r * 0.2, -r * 0.84 * o * m, r * 1.12 * m, -r * 0.14); g.quadraticCurveTo(r * 0.2, r * 0.66 * o * m, -r * 1.02 * m, r * 0.16); g.closePath(); } g.globalAlpha = a; g.fillStyle = KP.deep; lid(1.16); g.fill(); g.fillStyle = KP.white; lid(1); g.fill(); g.save(); lid(1); g.clip(); disc(g, KP.deep, 0, -r * 0.05, r * 0.54); disc(g, KP.red, 0, -r * 0.05, r * 0.47); g.fillStyle = KP.lit; for (var i = 0; i < 8; i++) { g.save(); g.translate(0, -r * 0.05); g.rotate(i * PI / 4 + (V.calmN ? 0 : f * 1.6)); pts(g, [[r * 0.2, -r * 0.04],[r * 0.42,0],[r * 0.2, r * 0.04]]); g.fill(); g.restore(); } disc(g, KP.ink, 0, -r * 0.05, r * 0.19); disc(g, W, r * 0.17, -r * 0.24, r * 0.1); g.restore(); g.strokeStyle = KP.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(-r * 1.1, r * 0.18); g.quadraticCurveTo(-r * 0.2, -r * 0.94 * o, r * 1.26, -r * 0.24); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.moveTo(-r * 0.9, -r * 0.74 * o - r * 0.1); g.lineTo(r * 1.1, -r * 1.06 * o); g.stroke(); });
} });
function tip(g, t, a, z) {      // 사슬 끝: 0 공, 1 십자, 2 갈고리, 3 물방울 추, 4 칼 (앞이 +x)
  g.globalAlpha = a; g.save(); g.scale(z, z); [[KP.ink, 1.5],[KP.steel, 0]].forEach(function (m) { var e = m[1], c = m[0]; if (t === 0) disc(g, c, 6,0,7 + e); else if (t === 1) { poly(g, c, [[-1 - e, -2.4 - e],[4,-2.4 - e],[4 - e, -9 - e],[9 + e, -9 - e],[9,-2.4 - e],[20 + e, -2.4 - e],[20 + e, 2.4 + e],[9,2.4 + e],[9 + e, 9 + e],[4 - e, 9 + e],[4,2.4 + e],[-1 - e, 2.4 + e]]); } else if (t === 2) { g.strokeStyle = c; g.lineWidth = 4 + e * 2; g.beginPath(); g.arc(7,4,7, -PI * 0.7, PI * 0.75); g.stroke(); } else if (t === 3) poly(g, c, [[-1 - e, 0],[7,-7 - e],[18 + e * 2,0],[7,7 + e]]); else poly(g, c, [[-2 - e, -3 - e],[4,-3 - e],[5,-8 - e],[9,-4 - e],[30 + e * 2,0],[9,4 + e],[5,8 + e],[4,3 + e],[-2 - e, 3 + e]]); }); g.restore();
}
X.kind('kura_bind', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 다섯 사슬이 뻗어 나와 둘레를 감고, 조여든다
  var el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, h = out(el / 0.24), cl = X.ease(sg(el, p.go - 0.18, p.go)), a = min(1, f * 10) * (1 - sg(el, p.go + 0.12, p.dur)), i, j, P, b, r = p.r * (1 - cl * 0.5), n = 13, u, m = p.n; for (i = 0; i < m; i++) { P = []; var b0 = i / m * PI * 2 + 0.5, sg0 = i % 2 ? 1 : -1; for (j = 0; j <= n; j++) { u = j / n * h; if (u < 0.36) { b = u / 0.36; P.push([x + (tx + cos(b0) * r - x) * b, y - 16 + (ty + sin(b0) * r * 0.56 - y + 16) * b - sin(PI * b) * (14 + i * 5)]); } else { b = b0 + sg0 * (u - 0.36) * 2.9 + (V.calmN ? 0 : sg0 * el * 0.5); P.push([tx + cos(b) * r, ty + sin(b) * r * 0.56 - i * 2.4]); } } chain(g, P, 2.6, a); b = Math.atan2(P[n][1] - P[n - 1][1], P[n][0] - P[n - 1][0]); U.frame(g, P[n][0], P[n][1], b, function () { tip(g, i % 5, a, 0.85); }); } g.globalAlpha = 1;
} });
X.kind('kura_judge', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 곧게 내려와 한가운데를 꿰는 칼 달린 사슬
  var el = f * p.dur, q = min(1, el / 0.1), a = min(1, (1 - f) * 4), i, j, P, H = 150 * p.sz, b; for (i = p.n - 1; i >= 0; i--) { b = PI / 2 + [0,0.5,-0.5][i]; P = []; for (j = 0; j <= 10; j++) { var d = 30 * p.sz + (1 - q) * 120 + j / 10 * H; P.push([x - cos(b) * d + (V.calmN ? 0 : sin(j * 1.3 - el * 20) * 3 * (1 - sg(el, 0.1,0.4)) * j / 10), y + 4 - sin(b) * d]); } chain(g, P, 3.4 * p.sz, a); U.frame(g, P[0][0], P[0][1], b, function () { tip(g, 4, a, 1.15 * p.sz); }); } if (q >= 1) { b = sg(el, 0.1, p.dur); g.globalAlpha = 1 - b; g.strokeStyle = KP.red; g.lineWidth = 5 * (1 - b) + 0.4; ell(g, x, y + 4, p.r * out(b * 2), p.r * 0.5 * out(b * 2)); g.stroke(); } g.globalAlpha = 1;
} });
function kura(sid, big) {
  reg(sid, 'faust', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.8 : 1.3).castPose(KP.red).sfx('curse').fx('kura_eyes', { x: o[0], y: o[1] - (big ? 3.4 : 2.9), r: big ? 17 : 12.5, dur: big ? 1.35 : 1.05 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy, o = c.o, go = big ? 0.92 : 0.66; c.sfx('guard').shake(0.18).stop(0.04).light(x, y, 40, KP.red, 0.6,0.5).fx('kura_bind', { x: o[0], y: o[1], x1: x, y1: y, r: big ? 48 : 40, n: big ? 5 : 3, go: go, dur: go + 0.42 }); c.hits(function (hx, hy, j) { c.burst(hx, hy, [KP.red, KP.steel, KP.lit], 3, { spd: 90, up: 30, life: 0.4, size: 2 }); }, 6); [0.2,0.4].forEach(function (t) { c.at(t, function () { c.sfx('guard'); }); }); c.at(go - 0.1, function () { c.sfx('fallWhistle').fx('kura_judge', { x: x, y: y, n: big ? 3 : 1, sz: big ? 1.2 : 0.9, r: big ? 66 : 44, dur: big ? 1.05 : 0.8 }); });
      c.at(go, function () { c.boom('slam').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(KP.lit, big ? 0.09 : 0.06).light(x, y, 44, KP.red, 0.85,0.5); if (big) c.wash(KP.red, 0.1,0.8); c.fx('crack', { x: x, y: y + 0.3, r: big ? 46 : 32, n: big ? 11 : 8, c: KP.red, dur: 2.5 }); bits(c, x, y, [KP.red, KP.steel, KP.lit], big ? 20 : 13); });
    } });
}

muz('w_phantom', false); muz('w_phantom_x', true); eren('w_spartacus', false); eren('w_spartacus_x', true); deku('w_choibaedal', false); deku('w_choibaedal_x', true); maki('w_lancelot', false); maki('w_lancelot_x', true);
geto('w_frankenstein', false); geto('w_frankenstein_x', true); hawk('w_earhart', false); hawk('w_earhart_x', true); smok('w_hook', false); smok('w_hook_x', true); kura('w_faust', false); kura('w_faust_x', true);
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;

function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }






both(function (big) {
  var B = big ? [0.42, 0.56, 0.7, 0.84, 1.16] : [0.42, 0.58, 0.78];
  if (!U.combo('w_jeongpyeonggu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 1, 2.4], k: 1.17, desc: '성 위로 비거를 띄워 직선 7칸에 돌을 네 번 떨어뜨리고, 마지막에 큰 바위를 떨군다. 모두 더해 230%. 둘레 3칸 아군에게 보호막(공격의 110%), 게이지 +30.' } : { beats: B, w: [1, 1, 1.3], k: 1.12, desc: '비거를 타고 직선 6칸 위를 날며 돌을 세 번 떨어뜨린다. 모두 더해 180%. 둘레 2칸 아군에게 보호막(공격의 80%)을 씌우고 게이지 +20.' })) return;
  reg('jeongpyeonggu', big, {
    motion: big ? '비거 세 대가 날고 성문에 등이 켜진다' : '푸른 비거가 돌을 두 발씩 떨군다',
    cast: function (c) { DS.kiteWing.start(open(c),big); },
    pulse: function (c) { DS.kiteWing.drop(c,false); },
    beat: function (c,i,last) { DS.kiteWing.drop(c,last); },
    cancel: function (c) { DS.kiteWing.cancel(c); }
  });
});




both(function (big) {
  var B = big ? [0.4, 0.56, 0.72, 1.3] : [0.36, 0.52, 0.8];
  if (!U.combo('w_anyongbok' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.12, desc: '두 바위섬 앞에서 직선 6칸을 물결로 세 번 쓸고, 배를 탄 큰 파도로 한 번 더 덮친다. 모두 더해 240%, 3칸 밀어내고 젖게 하며 게이지를 깎는다.' } : { beats: B, w: [1, 1, 1.5], k: 1.1, desc: '「여기는 우리 바다다!」 큰 물결에 배를 태워 직선 5칸을 세 번 쓸어 간다. 모두 더해 180%, 2칸 밀어내고 젖게 한다.' })) return;
  reg('anyongbok', big, {
    motion: big ? '두 섬 사이로 붉은 돛 펴기' : '세 물결에 흰 돛 띄우기',
    cast: function (c) { DS.islandWake.start(open(c),big); },
    pulse: function (c) { DS.islandWake.hit(c,false); },
    beat: function (c,i,last) { DS.islandWake.hit(c,last); },
    cancel: function (c) { DS.islandWake.cancel(c); }
  });
});




both(function (big) {
  reg('heojun', big, {
    motion: big ? '다섯 권씩 펴는 약책' : '책에서 자라는 산삼',
    cast: function (c) {
      open(c).dim(.45).castPose('#5ec48a').sfx('chant').light(c.ux, c.uy - 1, 42, '#ffd86a', .45, .6);
      DS.apothecary.start(c, big);
    },
    pulse: function (c) { DS.apothecary.turn(c, false); },
    beat: function (c, i, last) { DS.apothecary.turn(c, last); },
    cancel: function (c) { DS.apothecary.cancel(c); }
  });
});





function girl(g,w,rise){
  var ink='#21172e',skin='#ffcf9c',red='#bf2145',gold='#fabc57',silk='#fffcf1';
  g.fillStyle='#bc4866';g.beginPath();g.moveTo(-4,-19);
  g.quadraticCurveTo(-15,-4,-14-w,12);g.quadraticCurveTo(-w,18,14-w,12);
  g.quadraticCurveTo(14,-4,4,-19);g.fill();
  col(g,'#fec2c0',[-4,-18,-12-w,11,-3-w,14,8-w,12,5,-16]);
  col(g,silk,[-2,-18,-7-w,11,-1-w,13,3-w,11,2,-18]);
  col(g,'#e68188',[4,-16,4-w,10,8-w,8]);
  for(var s=-1;s<=1;s+=2){
    var hand=-15-12*rise+s*w*.73;
    ball(g,skin,s*18,hand,2);
    col(g,'#caa6bd',[s*4,-27,s*18,hand-2,s*16,hand+4,s*8,hand+4,s*4,-17]);
    col(g,silk,[s*4,-28,s*18,hand-2,s*16,hand+2,s*8,hand+2,s*4,-19]);
    col(g,red,[s*16,hand-3,s*18,hand-2,s*16,hand+3,s*14,hand+2]);
  }
  col(g,silk,[-6,-28,6,-28,6,-17,-6,-17]);
  col(g,'#1f6174',[-4,-28,0,-24,4,-28,6,-27,1,-22,-2,-22,-6,-27]);
  col(g,red,[-6,-18,6,-18,6,-16,-6,-16]);
  col(g,red,[0,-22,4,-24,3,-20,5-w,-11,2-w,-9]);
  ball(g,gold,1,-22,1.4);
  ball(g,ink,0,-34,6.7);ball(g,skin,.4,-33,4.9);
  col(g,ink,[-6,-34,-3,-39,3,-39,6,-33,1,-36,-2,-34]);
  box(g,ink,-2.7,-33,1.9,1);box(g,ink,1.4,-33,1.9,1);
  for(var i=0;i<6;i++)ball(g,ink,-5-i*(.76+rise)-w*i/6,-33+i*3.3,2.4-i*.13);
  var x=-9-w-5*rise;
  col(g,red,[x-2,-18,x+2,-18,x+1,-11,x-4,-8]);
  ball(g,red,-5,-37,2.6);ball(g,gold,-5,-37,1.3);
}
both(function (big) {
  reg('simcheong', big, {
    motion: big ? '네 번 피어나는 연꽃' : '',
    cast: function (c) { open(c); DS.tales.start(c, big, c.s, girl); },
    pulse: function (c) { DS.tales.tide(c, false); },
    beat: function (c, i, last) { DS.tales.tide(c, last); },
    cancel: function (c) { DS.tales.cancel(c); }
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



function edw(sid, big) {
  var B = big ? [0.44,0.6,0.76,1.4] : [0.44,0.64,1.14];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.3] : [1,1,1.8], k: big ? 1.15 : 1.12, desc: big ? '손뼉 한 번에 돌창이 세 겹으로 솟고, 큰 돌손이 내려친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' : '손뼉을 치고 땅을 짚으면 돌창이 두 겹으로 솟고, 돌손이 내려친다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 두 칸 밀어내고 게이지를 30 깎는다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
}


var EW = { ink: '#1c2420', cloak: '#3c6a4c', lit: '#6c9c74', coat: '#b08a5c', skin: '#f0cca4', hair: '#e8c468', steel: '#e8f0f4', smoke: '#8ad070', red: '#e05444', pants: '#e8e0d0', rock: '#7c7066' };
function scout(g, z, a, C) {      // 두 칼을 끌며 달리는 병사. 두건 달린 망토 (앞이 +x, 발이 0)
  g.globalAlpha = a; [[EW.ink, 1.2],[EW.pants, 0]].forEach(function (m) { bf(g, m[0], z ? [[0,-14],[8,-8],[14,0]] : [[0,-14],[5,-8],[1,0]], function (v) { return 3 - v + m[1]; }); band(g, z ? [[-2,-14],[-9,-8],[-18,-5]] : [[-2,-14],[-3,-7],[-12,-8]], function (v) { return 3 - v + m[1]; }); }); poly(g, EW.ink, [[-5,-12],[6,-13],[10,-31],[-1,-33]]); poly(g, C, [[9,-31],[2,-35],[-10,-27],[-28 - z * 4,-20 + z * 3],[-24,-13],[-10,-12],[3,-14]]); poly(g, EW.lit, [[6,-32],[-8,-25],[-24 - z * 4,-18 + z * 3],[-8,-20]]); disc(g, C, 9,-36,5.6); disc(g, EW.skin, 11,-35.4,3.4); bf(g, EW.coat, [[7,-28],[15,-25],[21,-28]], 2.4); poly(g, EW.steel, [[20,-30],[46,-36],[21,-26.6]]); poly(g, EW.steel, [[2,-22],[-24,-14],[1,-19.6]]);
}
X.kind('erw_flare', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘로 오르는 색 연기 줄기
  var h = out(f * 2.4), a = min(1, (1 - f) * 2.4), i, j, P; for (i = 0; i < p.n; i++) { P = []; for (j = 0; j <= 10; j++) { var u = j / 10 * h; P.push([x - p.s * (i * 30) + p.s * u * u * 92, y - 6 - sin(u * PI * 0.62) * (92 - i * 9) + sin(u * 14 + i) * 1.6]); } var C = i % 3 === 1 ? EW.red : EW.smoke; g.globalAlpha = a * 0.4; bf(g, C, P, function (v) { return 8 - v * 5; }); g.globalAlpha = a * 0.9; band(g, P, function (v) { return 3.6 - v * 2; }); if (h < 1) { g.globalAlpha = 1; star4(g, W, P[10][0], P[10][1], 7); } } g.globalAlpha = 1;
} });
X.kind('erw_lead', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 칼을 뻗어 가리키는 단장의 윗몸. 빈 소매가 날린다
  var el = f * p.dur, q = X.ease(sg(el, 0.12, p.go)), a = 0.96 * min(1, f * 7) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 9) * 3; put(g, x, y + 4, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, EW.ink, [[-13,-58],[-34 - w, -46],[-56 - w, -22],[-60 - w, 4],[-28,0],[-20,6],[22,6],[18,-34],[12,-58]]); poly(g, EW.cloak, [[-12,-56],[-33 - w, -44],[-53 - w, -21],[-56 - w, 1],[-28,-3],[-18,3],[2,3],[-3,-40]]); poly(g, EW.lit, [[-12,-56],[-33 - w, -44],[-52 - w, -22],[-30,-30],[-10,-42]]); poly(g, EW.coat, [[-6,-52],[10,-54],[16,-32],[18,4],[-1,4],[-3,-36]]); poly(g, EW.pants, [[4,-53],[11,-53],[13,-38],[7,-40]]); if (p.one) { poly(g, EW.coat, [[-8,-48],[-20,-36 + w],[-30,-20 + w * 2],[-23,-16 + w],[-10,-32]]); } disc(g, EW.ink, 4,-67,10,11); disc(g, EW.skin, 4.6,-66.4,8.6,9.6); poly(g, EW.hair, [[-5,-64],[-6,-74],[2,-79],[12,-77],[14,-70],[6,-72],[0,-70],[-1,-62]]); g.fillStyle = EW.ink; poly(g, '#a87c30', [[6,-69.6],[13,-68.4],[13,-66.6],[6,-67.4]]); g.fillRect(9,-66,2.6,1.8); poly(g, EW.ink, [[8,-60.6],[12.6,-61],[12,-57 - q * 0.4],[8,-58]]);
    var ex = 20 + q * 10, ey = -58 + q * 6, hx = 14 + q * 38, hy = -84 + q * 26, b = -1.5 + q * 1.36; bf(g, EW.ink, [[10,-48],[ex, ey],[hx, hy]], 6); bf(g, EW.coat, [[10,-48],[ex, ey],[hx, hy]], 4.6); g.save(); g.translate(hx, hy); g.rotate(b); poly(g, EW.ink, [[-6,-3],[10,-4],[72,-5],[80,1],[70,3],[10,4],[-6,3]]); poly(g, EW.steel, [[8,-2.6],[71,-3.6],[77,0.6],[69,1.6],[8,2.6]]); g.fillStyle = '#9ab0bc'; for (var i = 0; i < 6; i++) g.fillRect(17 + i * 9,-3,1,5); g.fillStyle = EW.ink; g.fillRect(6,-6,3.4,12); g.restore(); disc(g, EW.skin, hx, hy, 5); });
} });
X.kind('erw_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄지어 내달리는 병사들
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), z = V.calmN ? 0 : Math.floor(el * 12), s = p.s, dx = cos(p.a), dy = sin(p.a), i, d, R = p.R, w; for (i = 0; i < R.length; i++) { d = p.len * (f * 1.5 - 0.35) - R[i][0]; w = R[i][1]; if (d < -20) continue; put(g, x + dx * d - dy * w * (Math.abs(dy) > 0.7 ? 1 : 0), y + 8 + dy * d + (Math.abs(dy) > 0.7 ? 0 : w) + (V.calmN ? 0 : (z + i) % 2 * -2), s * p.sz, p.sz, 0, function () { scout(g, (z + i) % 2, a, i % 3 ? EW.cloak : '#2f5640'); }); } g.globalAlpha = 1;
} });
X.kind('erw_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은편에서 날아와 부서지는 바위들
  var i, u, X1, Y1, r, s = p.s; for (i = 0; i < p.n; i++) { u = f * 1.5 - hs(i, 3) * 0.5; if (u <= 0 || u >= 1) continue; X1 = x + cos(p.a) * p.len * (1 - u) + (hs(i, 5) - 0.5) * 20; Y1 = y + sin(p.a) * p.len * (1 - u) + (hs(i, 7) - 0.5) * 44 - sin(PI * u) * 26 - 8; r = 5 + hs(i, 9) * 7; g.globalAlpha = 0.4 * (1 - u); g.fillStyle = W; U.frame(g, X1, Y1, p.a, function () { U.lens(g, 0,50, r * 0.6); g.fill(); }); put(g, X1, Y1,1,1, u * 8, function () { g.globalAlpha = min(1, (1 - u) * 6); poly(g, EW.ink, [[-r, -r * 0.5],[-r * 0.2, -r],[r, -r * 0.4],[r * 0.8, r * 0.7],[-r * 0.4, r]]); poly(g, EW.rock, [[-r * 0.8, -r * 0.4],[-r * 0.2, -r * 0.8],[r * 0.8, -r * 0.3],[r * 0.6, r * 0.5],[-r * 0.3, r * 0.8]]); }); } g.globalAlpha = 1;
} });
function erw(sid, big) {
  var B = big ? [0.42,0.58,0.74,1.24] : [0.4,0.58,1.02], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.2] : [1,1,1.8], k: big ? 1.12 : 1.1, desc: big ? '날아오는 바위 속으로 병사들과 함께 달린다. 직선 5칸을 네 번 휩쓸어 모두 더해 320%. 마지막에 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '신호탄을 올리고 칼을 뻗어 돌격을 외친다. 병사들이 직선 5칸을 세 번 휩쓸어 모두 더해 250%. 마지막에 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'erwin', big, {
    cast: function (c) { con(c); var o = c.o, a = c.a0, s = c.s0, L = 5 * 16; c.dim(big ? 1.6 : 1.3).castPose(EW.lit).sfx('gandalHorn').fx('erw_flare', { x: o[0] - s, y: o[1], s: s, n: big ? 3 : 2, dur: big ? 1.6 : 1.35 }); c.fx('erw_lead', { x: o[0] - s * 0.5, y: o[1] - 0.4, s: s, sz: big ? 1.05 : 0.88, one: big, go: 0.36, dur: B[n] + 0.35 }); if (big) c.at(0.4, function () { c.sfx('fallWhistle').fx('erw_rock', { x: o[0], y: o[1], x1: c.cx, y1: c.cy, a: a, s: s, len: L + 50, n: c.lite ? 6 : 11, dur: 0.95 }); });
      function run(at0, R, dur) { c.at(at0, function () { c.sfx('swoosh').fx('erw_wave', { x: o[0], y: o[1], x1: c.cx, y1: c.cy, a: a, s: s, len: L, R: R, sz: big ? 0.72 : 0.7, dur: dur }); }); } run(B[0] - 0.3, big ? [[0,-9],[16,5],[34,-2],[50,9]] : [[0,-6],[18,7],[34,-1]], 0.7); run(B[n] - 0.42, big ? [[0,0],[10,-14],[14,13],[28,-5],[32,8],[46,-12],[50,3]] : [[0,0],[14,-12],[16,11],[32,-3]], 0.8); },
    beat: function (c, i, last) {
      var a = c.a0, o = c.o, s = c.s0, L = 5, ex = o[0] + cos(a) * L * 0.6, ey = o[1] + sin(a) * L * 0.6; c.hits(function (x, y, j) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[j], lx: x, ly: y, jx: 0, jy: -4, a: a + ((i + j) % 2 ? 0.5 : -0.5), len: last ? 50 : 34, w: last ? 3.4 : 2.2, core: W, c: EW.lit, dur: last ? 0.32 : 0.22 }); c.spray(x, y, [EW.steel, EW.lit, '#8a7050'], last ? 5 : 3, a, 0.5, { spd: 120, up: 34, life: 0.4, size: 2 }); }, 6); if (!last) { c.sfx('slash').shake(0.16); return; }
      c.boom('shout').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(W, big ? 0.09 : 0.06).light(ex, ey, 44, EW.smoke, 0.65,0.4).streak(big ? 12 : 6, a, W, 0.35,0.22); if (big) c.wash(EW.lit, 0.09,0.7); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16 + 10, w: big ? 3 : 2.2, c: EW.ink, c2: EW.lit, grow: 0.16, dur: 2.4 }); bits(c, ex, ey, [EW.rock, '#8a7050', EW.steel], big ? 18 : 11);
    } });
}


var RN = { ink: '#2a2018', plate: '#d8c49c', lit: '#f4e6c4', dark: '#9c7c54', flesh: '#a8503c', eye: '#ffd840', hair: '#e8cc78', steam: '#f2eee6', cry: '#c8f0f8', cryD: '#6cb0c8' };
X.kind('rein_run', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 옆모습으로 내달리는 온몸. 앞세운 어깨와 등에서 뿜는 김
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 7), ph = V.calmN ? 0.7 : el * 13, d = p.len * (f * 2 - 1), s = p.s, X1 = x + s * d, bob = V.calmN ? 0 : Math.abs(sin(ph)) * 4, i, u; g.globalAlpha = a * 0.5; g.fillStyle = RN.steam; puffs(g, [0,1,2,3,4,5,6].map(function (i) { return [X1 - s * (26 + i * 13) * p.sz, y - (62 - i * 3 + (i % 2) * 9) * p.sz, (8 + i * 2.2) * p.sz]; })); g.globalAlpha = a * 0.24; disc(g, RN.ink, X1, y + 8,46 * p.sz, 8 * p.sz);
  put(g, X1, y + 10 - bob, s * p.sz, p.sz, 0, function () { function leg(o, dk) { var c = sin(ph + o), kx = 8 + c * 20, ky = -26 - max(0, c) * 8, fx = -4 + c * 32 - (c < 0 ? 6 : 0), fy = c < 0 ? -10 : 0; bf(g, RN.ink, [[-4,-46],[kx, ky],[fx, fy]], function (v) { return 12.5 - v * 4; }); bf(g, dk ? RN.dark : RN.flesh, [[-4,-46],[kx, ky],[fx, fy]], function (v) { return 10.6 - v * 4; }); bf(g, dk ? RN.dark : RN.plate, [[1,-44],[kx + 2, ky - 1]], 7.4); band(g, [[kx + 1, ky + 4],[fx + 1, fy - 2]], 6); poly(g, RN.ink, [[fx - 8, fy - 5],[fx + 8, fy - 6],[fx + 17, fy + 3],[fx - 9, fy + 3]]); poly(g, dk ? RN.dark : RN.lit, [[fx - 6, fy - 3.6],[fx + 7, fy - 4.4],[fx + 13, fy + 1.4],[fx - 7, fy + 1.4]]); } g.globalAlpha = a; leg(PI, 1); bf(g, RN.ink, [[2,-88],[-22,-72 + sin(ph) * 8],[-30 - sin(ph) * 10,-50]], 9); bf(g, RN.dark, [[2,-88],[-22,-72 + sin(ph) * 8],[-30 - sin(ph) * 10,-50]], 7.4); leg(0,0);
    poly(g, RN.ink, [[-20,-40],[-24,-66],[-16,-96],[12,-108],[38,-98],[36,-72],[18,-40]]); poly(g, RN.flesh, [[-17,-42],[-21,-66],[-13,-93],[12,-104],[34,-95],[32,-72],[16,-42]]); poly(g, RN.plate, [[-12,-92],[12,-103],[22,-90],[6,-76],[-14,-78]]); poly(g, RN.plate, [[-16,-74],[4,-72],[2,-60],[-19,-62]]); poly(g, RN.plate, [[-18,-57],[1,-56],[4,-44],[-16,-44]]); poly(g, RN.lit, [[-12,-92],[12,-103],[14,-97],[-9,-87]]); poly(g, RN.plate, [[8,-70],[28,-76],[22,-52],[9,-46]]); poly(g, RN.lit, [[8,-70],[28,-76],[27,-71],[9,-65]]);
    disc(g, RN.ink, 25,-112,14,13.4); disc(g, RN.plate, 26,-111,12,11.6); poly(g, RN.hair, [[14,-112],[12,-123],[24,-127],[36,-122],[33,-117],[20,-118]]); poly(g, RN.dark, [[24,-104],[38,-106],[37,-99],[26,-99]]); poly(g, RN.lit, [[17,-118],[34,-120],[37,-114],[22,-113]]); poly(g, RN.ink, [[24,-113.6],[38,-113],[37,-109],[26,-110]]); g.fillStyle = RN.eye; g.fillRect(29,-112.4,7,2.2); g.fillStyle = RN.ink; for (i = 0; i < 4; i++) g.fillRect(26 + i * 3,-104,1,5);
    poly(g, RN.ink, [[18,-106],[40,-110],[58,-96],[56,-78],[38,-70],[18,-82]]); poly(g, p.hard ? RN.cry : RN.plate, [[20,-103],[40,-106],[54,-94],[53,-80],[38,-73],[21,-84]]); poly(g, p.hard ? W : RN.lit, [[20,-103],[40,-106],[54,-94],[36,-97]]); g.strokeStyle = p.hard ? RN.cryD : RN.dark; g.lineWidth = 2; g.beginPath(); g.moveTo(22,-92); g.lineTo(54,-88); g.moveTo(38,-104); g.lineTo(39,-74); g.stroke(); bf(g, RN.ink, [[44,-80],[38,-58],[14,-62]], 9); bf(g, p.hard ? RN.cryD : RN.plate, [[44,-80],[38,-58],[14,-62]], 7.2); if (p.hard) [[52,-98,0.5],[57,-88,0.1],[50,-78,-0.4],[40,-106,1]].forEach(function (q) { g.save(); g.translate(q[0], q[1]); g.rotate(-q[2]); poly(g, RN.cryD, [[-3,-5],[22,0],[-3,5]]); poly(g, RN.cry, [[-3,-4],[19,0],[-3,0]]); g.restore(); }); });
  u = sg(f, 0.3,0.7); if (u > 0 && u < 1) { g.globalAlpha = 0.8 * sin(PI * u); g.fillStyle = W; put(g, X1 + s * 62 * p.sz, y - 76 * p.sz, s * p.sz, p.sz, 0, function () { g.beginPath(); g.moveTo(-16,-50); g.quadraticCurveTo(30,0,-16,56); g.quadraticCurveTo(12,0,-16,-50); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('rein_cry', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟는 굳은 결정들
  var i, b, h, A = [], a = 1 - sg(f, 0.72,1); for (i = 0; i < p.n; i++) A.push(i / p.n * PI * 2 + 0.3); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { h = p.h * (0.6 + hs(i, 3) * 0.7) * out(f * 6 - hs(i, 5) * 0.5); if (h <= 0) return; put(g, x + cos(b) * p.r, y + 7 + sin(b) * p.r * 0.56,1,1, cos(b) * 0.7, function () { var w = h * 0.2; g.globalAlpha = a; poly(g, RN.cryD, [[-w, 0],[-w * 1.1, -h * 0.6],[0, -h],[w, -h * 0.55],[w * 0.8,0]]); poly(g, RN.cry, [[-w * 0.8,-1],[-w * 0.9, -h * 0.6],[0, -h],[0, -h * 0.4],[-w * 0.1,0]]); poly(g, W, [[-w * 0.6, -h * 0.5],[0, -h],[-w * 0.1, -h * 0.55]]); }); }); g.globalAlpha = 1;
} });
function rein(sid, big) {
  var B = big ? [0.4,0.58,0.76,1.42] : [0.4,0.6,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,2], k: big ? 1.12 : 1.1, desc: big ? '갑옷 거인이 땅을 구르며 지나가고, 온몸을 굳혀 되돌아와 들이받는다. 둘레 2칸 적에게 네 번에 모두 더해 310%, 마지막에 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' : '갑옷 거인이 땅을 두 번 구르고 어깨로 들이받는다. 둘레 2칸 적에게 모두 더해 240%, 마지막에 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' });
  reg(sid, 'reiner', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0; c.dim(big ? 1.8 : 1.4).castPose(RN.eye).boom('zap'); function run(at0, dir, hard, dur, sz) { c.at(at0, function () { c.sfx('quakeHit').fx('rein_run', { x: o[0], y: o[1] + 0.2, s: dir, len: 88, sz: sz, hard: hard, dur: dur }); }); } if (big) { run(0.1, s, 0,0.98,0.62); run(B[n] - 0.42, -s, 1,0.84,0.72); } else run(0.16, s, 0,1.5,0.62); },
    beat: function (c, i, last) {
      var o = c.o, s = c.s0, d = (i - (big ? 1 : 0.6)) * 1.9, Q = marks(c); if (!last) { c.boom('slam').shake(0.24).stop(0.03).fx('crack', { x: o[0] + s * d, y: o[1] + 0.6, r: 20, n: 6, c: RN.ink, dur: 1.5 }); bits(c, o[0] + s * d, o[1] + 0.6, ['#8a7458', RN.dark, RN.steam], 7); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(RN.lit, big ? 0.09 : 0.07).light(o[0], o[1], 44, RN.eye, 0.65,0.4).streak(big ? 12 : 6, big === (s < 0) ? 0 : PI, W, 0.35,0.22); if (big) { c.wash(RN.cryD, 0.1,0.8); c.fx('rein_cry', { x: o[0], y: o[1], r: 46, n: c.lite ? 8 : 12, h: 40, dur: 1 }); } Q.slice(0,6).forEach(function (q) { bits(c, q[0], q[1],[RN.plate, big ? RN.cry : RN.lit, '#8a7458'], big ? 4 : 3, { spd: 140, up: 80, grav: 200, life: 0.6, size: 2.7 }); }); c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 48 : 38, n: 12, c: RN.ink, dur: 2.6 });
    } });
}


var AR = { ink: '#2c0e0c', red: '#c8483c', lit: '#f08a70', dark: '#7c2420', sinew: '#f0c4a8', bone: '#f4e8d4', steam: '#f6f2ec', hot: '#ffb070', green: '#8ad870' };
X.kind('arm_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 포물선을 그리는 푸른 연기 신호탄
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16, h = min(1, f * 4), a = 1 - sg(f, 0.35,1), i, u, P = []; for (i = 0; i <= 10; i++) { u = i / 10 * h; P.push([x + (tx - x) * u, y - 10 + (ty - y + 10) * u - sin(PI * u) * 40]); } g.globalAlpha = a * 0.4; bf(g, AR.green, P, function (v) { return 6 + (1 - v) * 3; }); g.globalAlpha = a; band(g, P, 2.6); if (h >= 1) { g.globalAlpha = a * 0.6; puffs(g, [0,1,2,3,4,5].map(function (i) { return [tx + cos(i) * f * 30, ty - 10 + sin(i * 1.7) * f * 18,6 * (1 - f * 0.4)]; })); } else star4(g, W, P[10][0], P[10][1], 8); g.globalAlpha = 1;
} });
X.kind('arm_colossus', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 힘줄이 드러난 어깨와 작은 머리. 한 손을 들었다가 덮친다
  var el = f * p.dur, up = X.ease(sg(el, 0,0.42)), q = sg(el, p.go - 0.14, p.go), a = min(1, f * 5) * (1 - sg(f, 0.8,1)), br = V.calmN ? 0 : sin(el * 5) * 1, i, s, u; q *= q; put(g, x, y, p.s * p.sz, p.sz, 0, function () { g.save(); g.beginPath(); g.rect(-150,-200,300,200); g.clip(); g.translate(0, (1 - up) * 120 + br); g.globalAlpha = a; poly(g, AR.ink, [[-84,10],[-80,-46],[-58,-74],[-20,-86],[20,-86],[58,-74],[80,-46],[84,10]]); poly(g, AR.red, [[-80,10],[-76,-44],[-55,-70],[-18,-82],[18,-82],[55,-70],[76,-44],[80,10]]); g.fillStyle = AR.lit; for (s = -1; s <= 1; s += 2) for (i = 0; i < 6; i++) { g.save(); g.scale(s, 1); band(g, [[5 + i * 2,-72 + i * 3],[30 + i * 6,-58 + i * 9],[62 + i * 2,-44 + i * 11]], function (v) { return 2.6 * sin(PI * min(1,0.1 + v * 0.9)); }); g.restore(); } g.fillStyle = AR.dark; for (i = 0; i < 5; i++) { band(g, [[-34 + i * 2,-34 + i * 9],[0,-28 + i * 9],[34 - i * 2,-34 + i * 9]], 1.8); } g.fillStyle = AR.sinew; g.fillRect(-1.6,-78,3.2,90);
    poly(g, AR.ink, [[-17,-80],[-19,-104],[-13,-120],[0,-125],[13,-120],[19,-104],[17,-80],[9,-73],[-9,-73]]); poly(g, AR.red, [[-14,-82],[-16,-103],[-11,-117],[0,-122],[11,-117],[16,-103],[14,-82],[8,-76],[-8,-76]]); poly(g, AR.lit, [[-12,-112],[0,-119],[12,-112],[8,-107],[-8,-107]]); poly(g, AR.ink, [[-12,-104],[-3,-102],[-4,-97],[-11,-98]]); poly(g, AR.ink, [[12,-104],[3,-102],[4,-97],[11,-98]]); disc(g, AR.bone, -7.4,-100.6,1.8); disc(g, AR.bone, 7.4,-100.6,1.8); poly(g, AR.ink, [[-2.6,-96],[2.6,-96],[2,-91],[-2,-91]]); poly(g, AR.ink, [[-13,-90],[13,-90],[10,-77],[-10,-77]]); g.fillStyle = AR.bone; for (i = 0; i < 8; i++) { g.fillRect(-11.4 + i * 2.9,-89,2.2,4.6); g.fillRect(-9.6 + i * 2.45,-83.4,1.9,4.4); } [-1,1].forEach(function (s) { poly(g, AR.lit, [[s * 14,-92],[s * 17,-104],[s * 12,-82],[s * 9,-76]]); }); g.restore();
    g.globalAlpha = a * up; var ox = p.hx, hx = 62 + (ox - 62) * q, hy = -112 + (1 - up) * 60 + (p.hy + 112) * q, ex = 92 + (ox - 60) * 0.3 * q, ey = -66 + 10 * q; bf(g, AR.ink, [[64,-54 + (1 - up) * 80],[ex, ey],[hx, hy]], 15); bf(g, AR.red, [[64,-54 + (1 - up) * 80],[ex, ey],[hx, hy]], 13); bf(g, AR.lit, [[66,-57 + (1 - up) * 80],[ex - 2, ey - 3],[hx - 3, hy]], 3); g.translate(hx, hy); g.scale(1,1 - q * 0.42); [[AR.ink, 2.2],[AR.red, 0]].forEach(function (m) { var e = m[1]; poly(g, m[0],[[-20 - e, 12 + e],[-23 - e, -8],[-12,-17 - e],[12,-17 - e],[23 + e, -8],[20 + e, 12 + e]]); for (i = 0; i < 4; i++) { u = -15 + i * 10; bf(g, m[0],[[u, 6],[u * 1.35,26],[u * 1.5,38]], 4.8 + e); disc(g, m[0], u * 1.5,38,4.8 + e); } bf(g, m[0],[[-20,-2],[-33,8],[-36,18]], 5 + e); disc(g, m[0], -36,18,5 + e); }); g.fillStyle = AR.lit; for (i = 0; i < 4; i++) { u = -15 + i * 10; band(g, [[u * 0.7,-10],[u, 6],[u * 1.4,32]], 1.7); } });
  g.fillStyle = AR.steam; g.globalAlpha = a * 0.5; puffs(g, [0,1,2,3,4,5,6,7].map(function (i) { var t = V.calmN ? 0.4 : (el * 0.8 + hs(i, 3)) % 1; return [x + (hs(i, p.sd) - 0.5) * 170 * p.sz, y - 10 - t * 110 * p.sz, (7 + hs(i, 7) * 8) * sin(PI * t) * p.sz]; }).concat([-3,-2,-1,0,1,2,3].map(function (i) { return [x + i * 26 * p.sz, y + 1 + (i % 2) * 3, (13 + (i & 1) * 4) * p.sz * up]; }))); g.globalAlpha = 1;
} });
X.kind('arm_steam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손바닥 밑에서 터져 나가는 뜨거운 김
  var o = out(f * 2.6), a = f > 0.3 ? (1 - f) / 0.7 : 1, i, n = 12, b, L = [], M = [], r = p.r * o; for (i = 0; i < n; i++) { b = i / n * PI * 2 + p.sd; L.push([x + cos(b) * r, y + 4 + sin(b) * r * 0.5 - f * 16, p.r * (0.2 + (i % 3) * 0.04) * (1 - f * 0.3)]); M.push([x + cos(b + 0.3) * r * 0.6, y + sin(b + 0.3) * r * 0.32 - f * 26, p.r * 0.17 * (1 - f * 0.3)]); } g.globalAlpha = a * 0.5; g.fillStyle = AR.hot; puffs(g, M); g.globalAlpha = a * 0.62; g.fillStyle = AR.steam; puffs(g, L); g.globalAlpha = a * 0.8; for (i = 0; i < 9; i++) { b = i * 0.7 + 0.3; U.frame(g, x, y, Math.atan2(sin(b) * 0.55, cos(b)), function () { g.fillStyle = W; U.lens(g, r * 0.7, r * (1.25 + hs(i, 3) * 0.5), 2.4 * (1 - f)); g.fill(); }); } g.globalAlpha = 1;
} });
function armi(sid, big) {
  reg(sid, 'odysseus', big, {
    cast: function (c) { con(c); c.dim(big ? 1.8 : 1.4).castPose(AR.green).sfx('arrow').fx('arm_shot', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, dur: 0.75 }); var x = c.cx, y = c.cy; c.at(0.26, function () { c.boom('zap').light(x, y - 2,44, AR.hot, 0.7,0.5).shake(0.16); c.fx('arm_colossus', { x: x, y: y - 0.7, s: c.s0, sz: big ? 0.8 : 0.62, hx: 0, hy: 4, go: 0.64, dur: big ? 1.5 : 1.25 }); }); },
    beat: function (c, i, last) {
      var x = c.cx, y = c.cy; if (!last) { c.sfx('boom').shake(0.14).burst(x, y, [AR.green, W, '#4c7a40'], 9, { spd: 90, up: 50, life: 0.45, size: 2.2 }); return; }
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(W, big ? 0.1 : 0.07).light(x, y, 44, AR.hot, 0.85,0.6); if (big) c.wash(AR.hot, 0.1,0.9); c.fx('arm_steam', { x: x, y: y, r: big ? 74 : 48, dur: big ? 1.05 : 0.8 }); if (big) c.at(0.14, function () { c.sfx('wind').fx('arm_steam', { x: x, y: y, r: 44, dur: 0.8 }); }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 48 : 34, n: big ? 12 : 9, c: AR.dark, dur: 2.6 }); bits(c, x, y, [AR.steam, AR.lit, '#6a5040'], big ? 22 : 14, { spd: 150, up: 90, grav: 180, life: 0.7, size: 2.7 });
    } });
}


var HZ = { ink: '#1e2024', steel: '#b8c4cc', dark: '#5a6670', brass: '#d8a848', cloak: '#3c6a4c', lit: '#6c9c74', hot: '#fff4c0', fire: '#ff9c34', bolt: '#fff06a', smoke: '#4a4642', skin: '#f0cca4', hair: '#6a4028' };
function rocket(g, a, z) { g.globalAlpha = a; g.save(); g.scale(z, z); poly(g, HZ.ink, [[2,0],[-9,-6.4],[-13,-6.4],[-13,-8.4],[-38,-8.4],[-43,-3],[-43,3],[-38,8.4],[-13,8.4],[-13,6.4],[-9,6.4]]); poly(g, HZ.steel, [[0,0],[-10,-4.6],[-14,-4.6],[-14,4.6],[-10,4.6]]); poly(g, HZ.brass, [[-15,-6.6],[-37,-6.6],[-41,-2],[-41,2],[-37,6.6],[-15,6.6]]); poly(g, HZ.hot, [[-16,-5],[-36,-5],[-37,-3],[-16,-3]]); g.fillStyle = HZ.dark; g.fillRect(-21,-6.6,2.4,13.2); g.fillRect(-33,-6.6,2.4,13.2); g.restore(); }      // 끝이 뾰족한 굵은 창 (끝이 0, 뒤가 -x)
X.kind('hange_lance', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날아와 꽂히고, 뒤에 달린 줄이 팽팽해진다
  var q = U.follow(V, p), el = f * p.dur, u = min(1, el / 0.12), a = 1, b = p.b, D = (1 - u) * 90, X1, Y1, i, w = V.calmN || u < 1 ? 0 : sin(el * 60) * 0.05 * max(0,1 - (el - 0.12) * 5), t = sg(f, 0.62,1); X1 = q[0] - cos(b) * D; Y1 = q[1] - 6 - sin(b) * D; if (u < 1) { g.globalAlpha = 0.6; g.fillStyle = HZ.bolt; U.frame(g, X1, Y1, b, function () { U.lens(g, -110,-30,4); g.fill(); }); } else if (t < 0.5) { var ox = p.hx * 16 + 8, oy = p.hy * 16 - 16, tx = X1 - cos(b) * 30, ty = Y1 - sin(b) * 30; g.strokeStyle = HZ.steel; g.lineWidth = 1.2; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo((tx + ox) / 2, (ty + oy) / 2 + 14 * (1 - t * 2), ox, oy); g.stroke(); } put(g, X1, Y1,1,1, b + w, function () { rocket(g, a, p.sz); if (u >= 1) { i = t > 0 ? 1 : 0.4 * Math.abs(sin(el * 14)); g.globalAlpha = i; disc(g, HZ.bolt, -26 * p.sz, 0,4 + t * 5); } }); g.globalAlpha = 1;
} });
X.kind('hange_blast', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번갯빛 가지가 뻗는 희고 노란 폭발
  var o = out(f * 4), a = f > 0.42 ? (1 - f) / 0.58 : 1, r = p.r * o, i, b, k = kn(V, f * p.dur, 18), z = 1 - sg(f, 0.2,0.8); y -= 5; g.globalAlpha = a * 0.7; g.fillStyle = HZ.smoke; puffs(g, [0,1,2,3,4,5,6].map(function (i) { b = i * 0.9 + p.sd; return [x + cos(b) * r * 0.62, y + sin(b) * r * 0.46 - f * 8, r * 0.36]; })); g.globalAlpha = a; disc(g, HZ.fire, x, y, r * 0.74 * z, r * 0.6 * z); disc(g, HZ.bolt, x, y, r * 0.54 * z, r * 0.44 * z); disc(g, W, x, y, r * 0.32 * z, r * 0.26 * z); for (i = 0; i < (p.lean ? 3 : 5); i++) { b = i * PI * 2 / 5 + p.sd; volt(g, zig(x + cos(b) * r * 0.2, y + sin(b) * r * 0.2, x + cos(b) * r * 1.45, y + sin(b) * r * 1.1,4, r * 0.14, i, k), 1 + p.r * 0.03, W, HZ.bolt, a); } g.globalAlpha = 1;
} });
X.kind('hange_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 망토를 날리며 줄을 타는 사람. 큰 안경이 번쩍인다
  var P = p.P, N = P.length - 1, u = min(1, f * 1.06), b = at(P, u * N), q = at(P, max(0, u - 0.04) * N), s = b[0] < q[0] ? -1 : 1, a = min(1, f * 8) * min(1, (1 - f) * 6), k = kn(V, f * p.dur, 14), T = [], i; for (i = 0; i <= 10; i++) T.push(at(P, max(0, u - 0.3 * (1 - i / 10)) * N)); g.globalAlpha = a * 0.5; bf(g, HZ.lit, T, function (v) { return 5 * v; }); put(g, b[0], b[1], s * p.sz, p.sz, max(-0.7, min(0.7, Math.atan2(b[1] - q[1], Math.abs(b[0] - q[0]) + 0.1))), function () { g.globalAlpha = a; poly(g, HZ.ink, [[8,-10],[-10,-14],[-32,-10 - hs(k, 2) * 6],[-42,0],[-30,6],[-8,5]]); poly(g, HZ.cloak, [[7,-9],[-10,-12],[-30,-8 - hs(k, 2) * 6],[-38,0],[-28,4],[-8,3]]); bf(g, '#e8e0d0', [[-6,2],[-20,7],[-32,5]], 3); band(g, [[-2,3],[-8,13],[-20,15]], 3); poly(g, '#a07c50', [[-8,-8],[9,-9],[11,2],[-6,4]]); bf(g, '#a07c50', [[8,-5],[20,-1],[28,2]], 2.8); g.save(); g.translate(46,6); g.rotate(0.12); rocket(g, a, 0.62); g.restore(); disc(g, HZ.skin, 15,-13,6.4); poly(g, HZ.hair, [[10,-9],[7,-20],[17,-22],[21,-17],[13,-16]]); poly(g, HZ.hair, [[8,-18],[-4,-24],[-8,-18],[4,-15]]); disc(g, HZ.ink, 18.4,-13.4,4.8,4.2); disc(g, '#e8f8ff', 18.6,-13.4,3.4,2.9); if (p.glint) star4(g, W, 19,-14,8 * Math.abs(sin(f * p.dur * 9))); }); g.globalAlpha = 1;
} });
function hang(sid, big) {
  var B = big ? [0.3,0.42,0.54,0.66,1.16] : [0.3,0.44,0.58,1.0], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.2] : [1,1,1,1.8], k: big ? 1.4 : 1.38, desc: big ? '적 넷을 네 번 베며 뇌창을 꽂고, 한꺼번에 터뜨린다. 모두 더해 220%. 마지막에 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 터지기 전에 나는 자리를 옮긴다. 약점: 싸움이 길어질수록 세고 막 시작했을 때는 약하다.' : '적 넷 사이를 돌며 세 번 베고, 꽂아 둔 뇌창을 터뜨린다. 모두 더해 170%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 싸움이 길어질수록 세고 막 시작했을 때는 약하다.' });
  reg(sid, 'hange', big, {
    cast: function (c) { con(c); var s = c.s0, o = c.o, Q = marks(c).sort(function (a, b) { return (a[0] - b[0]) * s || a[1] - b[1]; }), M = mid(Q, c), R = [[o[0], o[1] - 0.5]]; Q.slice(0,5).forEach(function (q, i) { R.push([q[0] - s * 0.6, q[1] - (i % 2 ? 0.6 : 3)]); }); R.push([M[0] + s * 4, M[1] - 3.6],[M[0], M[1] - 5.4],[o[0] - s * 1.4, o[1] - 3.4]); c.hz = [M[0], M[1] - 5]; c.dim(big ? 1.6 : 1.3).castPose(HZ.bolt).sfx('swoosh').fx('hange_fly', { x: o[0], y: o[1], P: trail(R.map(function (q) { return [q[0] * 16 + 8, q[1] * 16]; }), 7), sz: big ? 1.05 : 0.92, glint: big, dur: B[n] + 0.1 }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('arrow').shake(0.13); Q.slice(0,5).forEach(function (q, j) { if (j % n === i || (i === n - 1 && j > i)) c.fx('hange_lance', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], b: PI / 2 - c.s0 * (0.5 + (j % 3) * 0.24), hx: c.hz[0], hy: c.hz[1], sz: big ? 0.98 : 0.86, dur: B[n] - B[i] + j * 0.05 + 0.02 }); else c.fx('uf_slit', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], jx: 0, jy: -3, a: j + i * 1.4, len: 30, w: 2, core: W, c: HZ.steel, dur: 0.18 }); c.burst(q[0], q[1],[HZ.bolt, HZ.steel], 2, { spd: 90, up: 20, life: 0.3, size: 1.8 }); }); return; }
      c.sfx('zap'); Q.slice(0,5).forEach(function (q, j) { c.at(j * 0.05, function () { c.boom('boom').shake(big ? 0.4 : 0.28); c.fx('hange_blast', { x: q[0], y: q[1], r: big ? 32 : 26, lean: c.lite || j > 2, dur: big ? 0.72 : 0.6 }); bits(c, q[0], q[1],[HZ.bolt, HZ.fire, HZ.smoke], big ? 5 : 4); }); }); c.stop(big ? 0.09 : 0.07).flash(HZ.hot, big ? 0.1 : 0.07).light(M[0], M[1], 44, HZ.bolt, 0.85,0.5); c.fx('crack', { x: M[0], y: M[1] + 0.3, r: big ? 42 : 30, n: 9, c: HZ.fire, dur: 2.4 }); if (big) { c.wash(HZ.fire, 0.1,0.8); c.at(0.34, function () { c.boom('thunderBig').shake(0.45).fx('hange_blast', { x: M[0], y: M[1], r: 54, lean: c.lite, dur: 0.85 }); }); }
    } });
}


var SB = { ink: '#4a1008', deep: '#c0280c', fire: '#ff7a1c', mid: '#ffc040', hot: '#fff4c4', coat: '#28406c', hat: '#1c2434', iron: '#8a96a4' };
function claw(g, C, e, o) {      // 엄지와 두 손가락을 갈고리처럼 구부린 큰 손 (앞이 +x). o = 벌린 정도
  poly(g, C, [[-60,-8 - e],[-22,-15 - e],[4,-17 - e],[14 + e, -6],[14 + e, 8],[2,17 + e],[-22,13 + e],[-60,8 + e]]); [[6,-11,-0.55],[9,1,0.02],[-6,12,0.72]].forEach(function (f, i) { var b = f[2] * o, l = i === 2 ? 20 : 26, x1 = f[0] + cos(b) * l, y1 = f[1] + sin(b) * l, c = b + (i === 2 ? -1.1 : i ? 0.5 : 1) * (1.15 - o * 0.4); bf(g, C, [[f[0] - 6, f[1]],[x1, y1]], 6.4 + e); disc(g, C, x1, y1,6.4 + e); poly(g, C, [[x1 - cos(c + 1.57) * (6 + e), y1 - sin(c + 1.57) * (6 + e)],[x1 + cos(c) * (26 + e * 2), y1 + sin(c) * (26 + e * 2)],[x1 + cos(c + 1.57) * (6 + e), y1 + sin(c + 1.57) * (6 + e)]]); });
}
X.kind('sabo_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불의 손이 날아가 움켜쥔다
  var q = p.tid != null ? U.follow(V, p) : [p.x1 * 16 + 8, p.y1 * 16 + 4], el = f * p.dur, u = out(el / p.go), cl = X.ease(sg(el, p.go * 0.7, p.go + 0.05)), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = kn(V, el, 18), X1 = x + (q[0] - x) * u, Y1 = y - 8 + (q[1] - 2 - y + 8) * u, b = Math.atan2(q[1] - y + 6, q[0] - x), s = cos(b) < -0.01 ? -1 : 1, i; U.frame(g, X1, Y1, b, function () { g.scale(p.sz, p.sz * s); g.translate(-22,0); g.globalAlpha = a * 0.75; g.fillStyle = SB.deep; for (i = 0; i < 5; i++) { pts(g, [[-20,-14 + i * 7],[-74 - hs(i + k, 3) * 34,-20 + i * 10 + (hs(i + k, 5) - 0.5) * 8],[-20,-7 + i * 7]]); g.fill(); } [[SB.ink, 5,0.35],[SB.deep, 2.6,1],[SB.fire, 0,1],[SB.mid, -2.6,1],[SB.hot, -4.6,1]].forEach(function (m) { g.globalAlpha = a * m[2]; claw(g, m[0], m[1], 1 - cl * 0.8); }); }); g.globalAlpha = 1;
} });
X.kind('sabo_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높은 모자와 긴 외투, 어깨에 멘 쇠막대
  var el = f * p.dur, a = 0.95 * min(1, f * 8) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 8) * 3, k = kn(V, el, 16), i, q = X.ease(sg(el, 0.1,0.3)); put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; g.save(); g.translate(-6,-34); g.rotate(-0.62); g.fillStyle = SB.hat; g.fillRect(-34,-3.4,74,6.8); g.fillStyle = SB.iron; g.fillRect(-33,-2,72,4); g.restore(); poly(g, SB.hat, [[-9,-40],[9,-40],[12,-20],[16,2],[6,3],[2,-14],[-4,3],[-22 - w, 4],[-26 - w, -8],[-14,-24]]); poly(g, SB.coat, [[-7,-38],[7,-38],[9,-20],[12,0],[7,1],[2,-18],[-6,1],[-19 - w, 1],[-22 - w, -8],[-12,-23]]); poly(g, W, [[-2,-38],[6,-38],[3,-26]]); disc(g, '#f0cca4', 2,-47,6.4,7.2); poly(g, '#e8c060', [[-6,-42],[-7,-50],[8,-51],[9,-44],[5,-48],[-2,-47]]); g.fillStyle = SB.hat; g.fillRect(-10,-54,23,3.4); poly(g, SB.hat, [[-6,-53],[-7,-69],[10,-69],[9,-53]]); poly(g, '#5078b8', [[-6,-54],[-6.4,-58],[9.4,-58],[9,-54]]); g.strokeStyle = SB.iron; g.lineWidth = 1.6; ell(g, -1,-61,3,2.6); g.stroke(); ell(g, 5,-61,3,2.6); g.stroke(); bf(g, SB.coat, [[6,-34],[18,-30 - q * 6],[28,-34 - q * 8]], 3.8); for (i = 0; i < 3; i++) { g.globalAlpha = a * (i ? 1 : 0.6); g.fillStyle = [SB.deep, SB.fire, SB.mid][i]; pts(g, [[24,-36 - q * 8],[24 + i, -52 + i * 5 - hs(i + k, 2) * 9],[30,-44 - q * 6],[36 - i, -58 + i * 6 - hs(i + k, 4) * 8],[36,-34 - q * 8],[30,-26 - q * 8]]); g.fill(); } });
} });
X.kind('sabo_drake', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불로 된 용의 머리: 뿔과 갈기, 크게 벌린 턱이 덮쳐 다문다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go)), bt = X.ease(sg(el, p.go - 0.08, p.go + 0.03)), a = min(1, f * 8) * (1 - sg(f, 0.66,1)), k = kn(V, el, 16), s = p.s, i, X1 = x - s * (88 * (1 - u)), Y1 = y - 16 - 62 * (1 - u), jw = 0.62 * (1 - bt * 0.92); put(g, X1, Y1, s * p.sz, p.sz, 0.5 * (1 - u * 0.75), function () { g.fillStyle = SB.deep; g.globalAlpha = a * 0.85; for (i = 0; i < 7; i++) { pts(g, [[-18,-30 + i * 9],[-78 - hs(i + k, 3) * 40,-52 + i * 14],[-14,-20 + i * 9]]); g.fill(); } [[SB.ink, 5,0.4],[SB.deep, 2.6,1],[SB.fire, 0,1],[SB.mid, -3.4,1]].forEach(function (m) { var e = m[1]; g.globalAlpha = a * m[2]; g.save(); g.rotate(jw * 0.8); poly(g, m[0],[[-22 - e, 2],[-14,16 + e],[10,19 + e],[38,13 + e],[50 + e, 5],[46,2 - e * 0.4],[20,6 - e * 0.4],[0,3 - e * 0.4]]); g.restore(); g.save(); g.rotate(-jw * 0.55); poly(g, m[0],[[-24 - e, 4],[-32 - e, -8],[-22,-14 - e],[-46 - e * 2,-34 - e],[-14,-28 - e],[-24 - e, -52 - e * 2],[4,-30 - e],[16,-20 - e],[34,-22 - e],[44,-15 - e],[58 + e, -10 - e],[62 + e, -2],[56,3 + e * 0.4],[20,1 + e * 0.4],[0,4 + e * 0.4]]); g.restore(); }); g.globalAlpha = a; g.fillStyle = SB.hot; g.save(); g.rotate(-jw * 0.55); for (i = 0; i < 5; i++) { pts(g, [[54 - i * 9,1],[50 - i * 9,13 - i],[47 - i * 9,1]]); g.fill(); } poly(g, W, [[8,-18],[24,-13],[12,-11]]); g.fillStyle = SB.ink; g.fillRect(15,-15.4,3,3.6); disc(g, SB.ink, 54,-7.6,2); g.restore(); g.save(); g.rotate(jw * 0.8); g.fillStyle = SB.hot; for (i = 0; i < 4; i++) { pts(g, [[45 - i * 10,4],[42 - i * 10,-7],[38 - i * 10,5]]); g.fill(); } g.restore(); }); g.globalAlpha = 1;
} });
X.kind('sabo_burn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 움킨 자리에서 터지는 발톱 자국 모양의 불
  var o = out(f * 3.6), a = f > 0.45 ? (1 - f) / 0.55 : 1, i, z, k = V.calmN ? 0 : f * p.dur * 14; y += 5; [[SB.deep, 1.25,0.6],[SB.fire, 1,1],[SB.mid, 0.68,1],[SB.hot, 0.38,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; for (i = 0; i < 5; i++) { z = (i - 2) / 2; var h = p.r * (1.5 - Math.abs(z) * 0.55) * o * m[1], w = p.r * 0.24 * m[1], X1 = x + z * p.r * 0.7, bd = z * p.r * 0.55 + sin(k + i) * 3; g.beginPath(); g.moveTo(X1 - w, y); g.quadraticCurveTo(X1 - w * 1.4 + bd * 0.2, y - h * 0.5, X1 + bd, y - h); g.quadraticCurveTo(X1 + w * 0.6 + bd * 0.4, y - h * 0.4, X1 + w, y); g.quadraticCurveTo(X1, y + w * 0.9, X1 - w, y); g.fill(); } }); g.globalAlpha = 1;
} });
function sabo(sid, big) {
  var B = big ? [0.34,0.47,0.6,1.16] : [0.34,0.47,0.6,1], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1.9] : [1,1,1,1.5], k: big ? 1.283 : 1.352, desc: big ? '용의 발톱 같은 불의 손을 세 번 날리고, 불의 용이 적 셋을 삼킨다. 모두 더해 260%와 화상 8초. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '용의 발톱 같은 불의 손으로 적 셋을 네 번 할퀴어 모두 더해 200%와 화상 6초. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 형제에게서 이어받은 불이다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'sabo', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, Q = marks(c), M = mid(Q, c); c.dim(big ? 1.6 : 1.3).castPose(SB.fire).sfx('fire').fx('sabo_man', { x: o[0], y: o[1], s: s, sz: big ? 1.05 : 0.92, dur: B[n] + 0.1 }); B.slice(0, n).forEach(function (t, i) { c.at(t - 0.18, function () { var q = marks(c)[i % max(1, Q.length)] || Q[0]; c.sfx('fire').fx('sabo_claw', { x: o[0] + s * 1.2, y: o[1] - 0.8, tid: q[2], lx: q[0], ly: q[1], x1: q[0], y1: q[1], sz: 0.72, go: 0.18, dur: 0.46 }); }); }); c.at(B[n] - 0.36, function () { M = mid(marks(c), c); c.sfx('fireRoar'); if (big) c.fx('sabo_drake', { x: M[0], y: M[1], x1: c.cx, y1: c.cy, s: s, sz: 1.35, go: 0.36, dur: 0.95 }); else c.fx('sabo_claw', { x: o[0] + s * 0.6, y: o[1] - 2.4, x1: M[0], y1: M[1], sz: 1.45, go: 0.36, dur: 0.78 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('punch').shake(0.16); Q.slice(0,4).forEach(function (q, j) { c.fx('sabo_burn', { x: q[0], y: q[1], r: j === i % Q.length ? 15 : 10, dur: 0.36 }); c.burst(q[0], q[1],[SB.fire, SB.mid, SB.ink], 3, { spd: 90, up: 50, life: 0.4, size: 2 }); }); c.light(M[0], M[1], 36, SB.fire, 0.6,0.2); return; }
      c.boom('boom').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(SB.mid, big ? 0.1 : 0.07).light(M[0], M[1], 44, SB.fire, 0.85,0.6); if (big) c.wash(SB.fire, 0.1,0.8); Q.slice(0,4).forEach(function (q) { c.fx('sabo_burn', { x: q[0], y: q[1], r: big ? 24 : 18, dur: big ? 0.8 : 0.62 }); bits(c, q[0], q[1],[SB.fire, SB.mid, SB.ink], big ? 6 : 4); }); [-0.5,0,0.5].forEach(function (d) { c.fx('uf_scar', { x: M[0] - 2.6, y: M[1] + 0.5 + d, a: 0.12 + d * 0.2, len: 84, w: 2.2, c: SB.ink, c2: SB.fire, grow: 0.1, dur: 2.3 }); });
    } });
}


var JB = { skin: '#5c8cb8', lit: '#90bcdc', dark: '#2c5478', ink: '#14283c', robe: '#c8503c', robeD: '#7c2c24', tile: '#5a6470', tileL: '#8c98a4', water: '#58b8e8', pale: '#d0f0ff', deep: '#1c5c94', sand: '#e8c88c' };
X.kind('jin_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 넓은 몸의 고래상어 어인. 허리를 낮췄다가 정권을 지른다
  var el = f * p.dur, q = X.ease(sg(el, p.go - 0.1, p.go)), a = 0.96 * min(1, f * 8) * min(1, (1 - f) * 6), s, i; put(g, x, y + 8, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, JB.ink, [[-8,-16],[-30,0],[-34,5],[-14,5],[2,-8],[18,5],[36,5],[30,-4],[14,-18]]); poly(g, JB.sand, [[-7,-15],[-27,0],[-29,3],[-16,3],[2,-10],[18,3],[31,3],[27,-4],[13,-16]]); poly(g, JB.ink, [[-20,-14],[-28,-44],[-18,-60],[18,-60],[28,-44],[20,-14]]); poly(g, JB.robe, [[-18,-16],[-25,-44],[-16,-57],[16,-57],[25,-44],[18,-16]]); poly(g, JB.skin, [[-7,-57],[8,-57],[4,-22],[-2,-22]]); poly(g, JB.lit, [[-4,-52],[5,-52],[3,-26],[-1,-26]]); g.fillStyle = JB.robeD; g.fillRect(-20,-21,40,5.4); g.fillStyle = JB.sand; g.fillRect(-20,-20,40,2); for (i = 0; i < 4; i++) disc(g, W, -15 + i * 3.4,-46 + i * 6,1.5);
    disc(g, JB.ink, 1,-68,13.4,12); disc(g, JB.skin, 1,-68,11.8,10.4); poly(g, JB.ink, [[-10,-73],[-13,-86],[-2,-80],[4,-90],[9,-80],[16,-78],[12,-70]]); poly(g, '#2c2434', [[-8,-74],[-10,-83],[-1,-78],[4,-87],[8,-78],[13,-77],[10,-72]]); poly(g, JB.lit, [[-8,-64],[12,-65],[10,-58],[-5,-58]]); poly(g, W, [[0,-61],[2,-67],[4,-61]]); poly(g, W, [[8,-61],[10,-67],[11.6,-61.6]]); g.fillStyle = JB.ink; g.fillRect(4,-71,6,1.8); g.fillRect(-4,-71,4,1.8); g.fillRect(-2,-61,14,1.4);
    bf(g, JB.ink, [[-19,-50],[-34 - q * 4,-36],[-24,-24]], 7.4); bf(g, JB.skin, [[-19,-50],[-34 - q * 4,-36],[-24,-24]], 6); var hx = -8 + q * 66, hy = -34 - q * 8, ex = 26 - (1 - q) * 48 + q * 10, ey = -38 - q * 6; bf(g, JB.ink, [[20,-48],[ex, ey],[hx, hy]], 8.4); bf(g, JB.robe, [[20,-48],[(20 + ex) / 2, (-48 + ey) / 2]], 9); bf(g, JB.skin, [[(20 + ex) / 2, (-48 + ey) / 2],[ex, ey],[hx, hy]], 6.8); disc(g, JB.ink, hx, hy, 10); disc(g, JB.lit, hx, hy, 8.4); g.fillStyle = JB.dark; for (i = 0; i < 3; i++) g.fillRect(hx + 3, hy - 5 + i * 3.6,4,1.3); });
} });
function kawara(g, w, a) { g.globalAlpha = a; poly(g, JB.ink, [[-w - 1.4,-1.6],[-w * 0.5,1.4],[0,-2.4],[w * 0.5,1.4],[w + 1.4,-1.6],[w + 1.4,4],[w * 0.5,7],[0,3.2],[-w * 0.5,7],[-w - 1.4,4]]); poly(g, JB.tile, [[-w, 0],[-w * 0.5,2.6],[0,-1],[w * 0.5,2.6],[w, 0],[w, 3],[w * 0.5,5.6],[0,2],[-w * 0.5,5.6],[-w, 3]]); poly(g, JB.tileL, [[-w, 0],[-w * 0.5,2.6],[0,-1],[w * 0.5,2.6],[w, 0],[w * 0.5,3.8],[0,0.4],[-w * 0.5,3.8]]); }
X.kind('jin_tiles', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레에 쌓이는 기와 더미. 울림이 닿으면 위에서 아래로 깨진다
  var el = f * p.dur, i, j, b, X1, Y1, br, A = [], n = p.n, m = p.m, t; for (i = 0; i < n; i++) A.push(i / n * PI * 2 + 0.4); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { X1 = x + cos(b) * p.r; Y1 = y + 8 + sin(b) * p.r * 0.56; for (j = 0; j < m; j++) { t = sg(el, j * 0.022,0.06 + j * 0.022); br = sg(el, p.go + (m - j) * 0.014, p.go + 0.34 + (m - j) * 0.014); if (!t || br >= 1) continue; if (!br) put(g, X1 + (hs(j, i) - 0.5) * 2, Y1 - j * 5 - (1 - t) * 30,1,1,0, function () { kawara(g, 11, t); }); else [-1,1].forEach(function (s) { put(g, X1 + s * (6 + br * (14 + hs(j, i + 3) * 20)), Y1 - j * 5 - sin(PI * br) * (10 + hs(j, i) * 14) + br * j * 4,1,1, s * br * (2 + hs(j, 5) * 3), function () { kawara(g, 5,1 - br); }); }); } }); g.globalAlpha = 1;
} });
X.kind('jin_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 겹으로 번지는 물의 울림. 마루가 뾰족하게 선다
  var z, i, n = 22, o, r, a, b, h, k = V.calmN ? 0 : f * p.dur * 9; y += 4; for (z = 0; z < p.n; z++) { o = out(f * 1.8 - z * 0.18); if (o <= 0) continue; r = p.r * o * (1 - z * 0.12); a = (1 - sg(f, 0.45,1)) * (1 - z * 0.2); h = p.h * (1 - o * 0.45) * (1 - z * 0.2); [[JB.deep, 1.2,0.8],[JB.water, 1,1],[JB.pale, 0.5,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= n; i++) { b = i / n * PI * 2; var w = h * m[1] * (0.55 + 0.45 * sin(b * 5 + k + z)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * (r + 2), y + sin(b) * r * 0.54 - w * (0.7 + 0.3 * sin(b)) - 2); } for (i = n; i >= 0; i--) { b = i / n * PI * 2; g.lineTo(x + cos(b) * (r - 5), y + sin(b) * (r - 5) * 0.54 + 2); } g.closePath(); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('jin_shark', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물로 된 상어가 솟아 큰 호를 그리며 문다
  var i, u, b, r, X1, Y1, d, a; for (i = 0; i < p.n; i++) { u = sg(f, i * 0.07,0.72 + i * 0.07); if (u <= 0 || u >= 1) continue; a = min(1, (1 - u) * 5) * min(1, u * 6); b = i / p.n * PI * 2 + 0.4; r = p.r * (0.25 + u * 0.8); X1 = x + cos(b) * r; Y1 = y + sin(b) * r * 0.56 - sin(PI * u) * p.h; d = Math.atan2(sin(b) * p.r * 0.45 - cos(PI * u) * PI * p.h, cos(b) * p.r * 0.8 || 0.01); U.frame(g, X1, Y1, d, function () { var z = p.sz; g.scale(z, z * (cos(d) < 0 ? -1 : 1)); g.globalAlpha = a; [[JB.deep, 1.12],[JB.water, 1]].forEach(function (m) { g.save(); g.scale(m[1], m[1]); poly(g, m[0],[[38,-2],[26,-11],[8,-14],[-2,-27],[-9,-12],[-26,-6],[-42,-18],[-37,0],[-44,12],[-26,5],[-8,10],[-14,22],[4,11],[18,9],[24,4],[18,1]]); g.restore(); }); poly(g, JB.pale, [[20,5],[4,8],[-24,3],[-4,2],[14,1]]); g.fillStyle = W; for (var j = 0; j < 4; j++) { pts(g, [[34 - j * 4,-1],[32 - j * 4,5],[30 - j * 4,-0.6]]); g.fill(); } disc(g, W, 22,-6,2.4); disc(g, JB.ink, 22.6,-6,1.2); g.strokeStyle = JB.pale; g.lineWidth = 1.4; g.beginPath(); g.moveTo(10,-7); g.lineTo(8,1); g.moveTo(6,-7); g.lineTo(4,1); g.stroke(); }); } g.globalAlpha = 1;
} });
function jinb(sid, big) {
  var B = big ? [0.44,0.62,0.8,1.36] : [0.44,0.66,1.1], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,1.9], k: big ? 1.18 : 1.16, desc: big ? '정권 한 번에 물의 울림이 세 겹으로 번지고, 물 상어들이 솟아 문다. 둘레 3칸 적에게 모두 더해 280%. 마지막에 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' : '정권 한 번에 기와가 깨지고, 물의 울림이 세 번 번진다. 둘레 3칸 적에게 모두 더해 210%. 마지막에 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  reg(sid, 'jinbe', big, {
    cast: function (c) { con(c); var o = c.o; c.dim(big ? 1.7 : 1.3).castPose(JB.water).sfx('charge').fx('jin_tiles', { x: o[0], y: o[1], r: big ? 44 : 38, n: c.lite ? 5 : big ? 8 : 7, m: big ? 7 : 5, go: B[0], dur: B[0] + 0.6 }); c.fx('jin_man', { x: o[0] - c.s0 * 0.3, y: o[1], s: c.s0, sz: big ? 0.88 : 0.76, go: B[0], dur: B[n] + 0.25 }); if (big) c.at(B[n] - 0.42, function () { c.sfx('water').fx('jin_shark', { x: o[0], y: o[1], r: 66, h: 44, n: c.lite ? 4 : 6, sz: 0.86, dur: 0.8 }); }); },
    beat: function (c, i, last) {
      var o = c.o, Q = marks(c); c.fx('jin_ring', { x: o[0], y: o[1], r: last ? (big ? 72 : 60) : 34 + i * 10, h: last ? (big ? 26 : 20) : 11, n: last ? 3 : 1, dur: last ? 0.85 : 0.5 }); Q.slice(0,6).forEach(function (q) { c.burst(q[0], q[1],[JB.water, JB.pale, JB.deep], last ? 5 : 3, { spd: 90, up: 70, grav: 170, life: 0.5, size: 2.2 }); }); if (!last) { c.boom(i ? 'water' : 'punch').shake(i ? 0.16 : 0.28).stop(i ? 0.02 : 0.05).light(o[0], o[1], 38, JB.water, 0.5,0.25); return; }
      c.boom('water').sfx('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(JB.pale, big ? 0.09 : 0.07).light(o[0], o[1], 44, JB.water, 0.75,0.5); if (big) c.wash(JB.water, 0.1,0.9); c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 48 : 38, n: 11, c: JB.deep, dur: 2.4 });
    } });
}


var KT = { mochi: '#fbf4ea', shade: '#dcc8bc', line: '#8c6c64', ink: '#2a2028', haki: '#3a2c3c', hakiL: '#7c6884', scarf: '#d8d0c8', hair: '#a83050', skin: '#e8b890', jam: '#e05878' };
function gob(g, C, L) { g.fillStyle = C; puffs(g, L); }
X.kind('kata_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘에 뜬 떡 고리에서 팔이 길게 늘어나 내려친다
  var el = f * p.dur, o = out(f * 6), a = min(1, f * 10) * (1 - sg(f, 0.8,1)), q = sg(el, p.go - 0.13, p.go), bk = sg(el, p.go + 0.14, p.dur), H = p.h, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, rx = tx + p.off, ry = ty - H, z = p.sz, u, wob = V.calmN ? 0 : sin(el * 26) * 2 * (1 - q); q = q * q * (1 - bk * 0.85); g.globalAlpha = a; g.fillStyle = KT.line; g.beginPath(); g.ellipse(rx, ry, 29 * z * o, 12 * z * o, 0,0, PI * 2); g.ellipse(rx, ry, 11 * z * o, 4 * z * o, 0,0, PI * 2, true); g.fill(); g.fillStyle = KT.mochi; g.beginPath(); g.ellipse(rx, ry - 1,27 * z * o, 10.4 * z * o, 0,0, PI * 2); g.ellipse(rx, ry, 12.6 * z * o, 5 * z * o, 0,0, PI * 2, true); g.fill();
  if (q > 0.02 || el < p.go) { u = max(0.1, q); var hx = rx + (tx - rx) * u, hy = ry + (ty - 10 * z - ry) * u, S = [[rx, ry + 2],[(rx + hx) / 2 + wob, (ry + hy) / 2],[hx, hy]]; bf(g, KT.line, S, function (v) { return (9.6 - sin(PI * v) * 3.6 * q) * z; }); bf(g, KT.mochi, S, function (v) { return (8.2 - sin(PI * v) * 3.6 * q) * z; }); bf(g, KT.shade, S.map(function (v) { return [v[0] + 3.6 * z, v[1]]; }), function (v) { return 1.6 * z; }); put(g, hx, hy, z * (1 + (q > 0.95 ? 0.16 : 0)), z * (q > 0.95 ? 0.86 : 1), 0, function () { g.globalAlpha = a; poly(g, KT.ink, [[-17,-13],[17,-13],[20,4],[16,16],[-16,16],[-20,4]]); poly(g, p.haki ? KT.haki : KT.mochi, [[-15,-11],[15,-11],[18,3],[14,14],[-14,14],[-18,3]]); g.fillStyle = p.haki ? KT.hakiL : KT.shade; for (var i = 0; i < 4; i++) { disc(g, KT.ink, -11.4 + i * 7.6,13,4.8,5.2); disc(g, p.haki ? KT.haki : KT.mochi, -11.4 + i * 7.6,12.4,3.6,4); disc(g, p.haki ? KT.hakiL : W, -12.4 + i * 7.6,11,1.2); } if (p.haki) poly(g, KT.hakiL, [[-13,-9],[-4,-9],[-10,4],[-15,3]]); }); } g.globalAlpha = 1;
} });
X.kind('kata_goo', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 바닥에 들러붙은 떡 (옅게)
  var o = out(f * 5), a = 0.8 * (1 - sg(f, 0.5,1)), i, n = 9, b, L = []; for (i = 0; i < n; i++) { b = i / n * PI * 2 + p.sd; L.push([x + cos(b) * p.r * 0.62 * o, y + 7 + sin(b) * p.r * 0.32 * o, p.r * (0.2 + hs(i, p.sd) * 0.12) * o]); } g.globalAlpha = a; g.fillStyle = KT.shade; puffs(g, L.map(function (q) { return [q[0], q[1] + 1.6, q[2]]; })); g.fillStyle = KT.mochi; puffs(g, L); disc(g, KT.mochi, x, y + 7, p.r * 0.66 * o, p.r * 0.34 * o); g.globalAlpha = 1;
} });
X.kind('kata_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입을 가린 두툼한 목도리, 팔짱을 낀 큰 사람
  var el = f * p.dur, a = 0.95 * min(1, f * 7) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 4) * 2, i; put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, KT.ink, [[-9,-30],[-13,4],[-3,4],[0,-20],[4,4],[14,4],[10,-30]]); poly(g, '#4a3c48', [[-7,-30],[-10,1],[-5,1],[0,-24],[6,1],[11,1],[8,-30]]); poly(g, KT.ink, [[-12,-28],[12,-28],[19,-58],[-19,-58]]); poly(g, KT.skin, [[-10,-30],[10,-30],[16,-56],[-16,-56]]); poly(g, KT.ink, [[-16,-57],[-7,-57],[-4,-31],[-11,-29]]); poly(g, KT.ink, [[16,-57],[7,-57],[4,-31],[11,-29]]); g.fillStyle = KT.jam; g.fillRect(-2,-52,1.6,20); g.fillRect(1,-50,1.6,16); bf(g, KT.ink, [[-17,-54],[-21,-42],[4,-40]], 5.4); band(g, [[17,-54],[21,-43],[-4,-44]], 5.4); bf(g, KT.skin, [[-17,-54],[-20,-42],[4,-40]], 4); band(g, [[17,-54],[20,-43],[-4,-44]], 4); gob(g, KT.ink, [[-13,-60,7.6],[-4,-58,8.6],[6,-58,8.6],[14,-60,7.6]]); gob(g, KT.scarf, [[-13,-60,6.2],[-4,-58,7.2],[6,-58,7.2],[14,-60,6.2]]); poly(g, KT.scarf, [[-14,-58],[-26 - w, -46],[-24 - w * 2,-28],[-18 - w, -30],[-12,-50]]); disc(g, KT.skin, 1,-70,7.6,8); poly(g, KT.hair, [[-8,-70],[-9,-80],[-2,-84],[3,-80],[9,-84],[11,-74],[6,-76],[-2,-76]]); g.fillStyle = KT.jam; g.fillRect(3,-71.6,4.4,2); g.fillRect(-4,-71.6,3.4,2); gob(g, KT.scarf, [[-6,-64,5],[2,-63,5.6],[9,-64,4.6]]); });
} });
X.kind('kata_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 일어선 떡 물결이 가시를 세우고 안으로 덮친다
  var el = f * p.dur, up = X.ease(sg(el, 0, p.go * 0.7)), cv = X.ease(sg(el, p.go * 0.6, p.go)), a = 1 - sg(f, 0.72,1), n = p.n, i, b, A = []; for (i = 0; i < n; i++) A.push(i / n * PI * 2 + 0.26); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { var r = p.r * (1 - cv * 0.42), X1 = x + cos(b) * r, Y1 = y + 9 + sin(b) * r * 0.56, h = p.h * up * (0.85 + hs(i, 3) * 0.3), tp = [X1 - cos(b) * h * (0.15 + cv * 0.7), Y1 - h * (1 - cv * 0.35) - sin(b) * h * 0.3 * cv], S = [[X1, Y1],[X1 + cos(b) * 7, Y1 - h * 0.55], tp]; g.globalAlpha = a; bf(g, KT.line, S, function (v) { return 11.6 * (1 - v * 0.7); }); bf(g, KT.mochi, S, function (v) { return 10 * (1 - v * 0.72); }); bf(g, KT.shade, S.map(function (q) { return [q[0] + 4, q[1]]; }), function (v) { return 2 * (1 - v * 0.7); }); var c = Math.atan2(tp[1] - S[1][1], tp[0] - S[1][0]); poly(g, KT.ink, [[tp[0] - cos(c + 1.57) * 5, tp[1] - sin(c + 1.57) * 5],[tp[0] + cos(c) * 20, tp[1] + sin(c) * 20],[tp[0] + cos(c + 1.57) * 5, tp[1] + sin(c + 1.57) * 5]]); poly(g, KT.hakiL, [[tp[0] - cos(c + 1.57) * 2, tp[1] - sin(c + 1.57) * 2],[tp[0] + cos(c) * 15, tp[1] + sin(c) * 15],[tp[0], tp[1]]]); }); g.globalAlpha = 1;
} });
function kata(sid, big) {
  reg(sid, 'katakuri', big, {
    cast: function (c) { con(c); c.dim(big ? 1.9 : 1.5).castPose(KT.mochi).sfx('charge').fx('kata_man', { x: c.o[0], y: c.o[1], s: c.s0, sz: big ? 1.05 : 0.88, dur: big ? 1.95 : 1.4 }); },
    mark: function (c, e) { var T = e.dur, x = c.cx, y = c.cy; [[-1.5,-0.3],[1.5,0.2],[0,0.2]].forEach(function (q, i) { c.at(i * 0.22, function () { c.fx('kata_ring', { x: x, y: y - 3, x1: x + q[0], y1: y + q[1], off: (i - 1) * 9, h: i === 2 ? 104 : 88, sz: i === 2 ? (big ? 1.5 : 1.25) : big ? 1.05 : 0.95, haki: i === 2, go: T + i * 0.25 - i * 0.22, dur: T + 0.42 }); }); }); },
    beat: function (c, i, last) {
      var q = [[-1.5,-0.3],[1.5,0.2],[0,0.2]][i], x = c.cx + q[0], y = c.cy + q[1]; c.boom(last ? 'slam' : 'punch').shake(0.2 + i * 0.06).stop(0.03 + i * 0.015).light(x, y, 38, KT.mochi, 0.5,0.25).fx('kata_goo', { x: x, y: y, r: last ? 44 : 27, dur: last ? 1.5 : 1.1 }); bits(c, x, y, [KT.mochi, KT.shade, W], last ? 10 : 6, { spd: 110, up: 60, grav: 190, life: 0.5, size: 3 }); if (!last) return;
      c.flash(W, 0.06).fx('crack', { x: x, y: y + 0.3, r: big ? 42 : 34, n: 9, c: KT.haki, dur: 2.4 }); if (big) { c.at(0.16, function () { c.sfx('wallUp').fx('kata_wave', { x: c.cx, y: c.cy, r: 60, h: 56, n: c.lite ? 6 : 9, go: 0.42, dur: 0.98 }); }); c.at(0.58, function () { c.boom('quakeHit').shake(0.45).stop(0.09).flash(W, 0.1).wash(KT.jam, 0.08,0.8).light(c.cx, c.cy, 44, KT.mochi, 0.8,0.5); bits(c, c.cx, c.cy, [KT.mochi, KT.shade, KT.haki], 20, { spd: 140, up: 90, grav: 200, life: 0.7, size: 3.2 }); }); }
    } });
}


var KG = { ink: '#0c0c14', body: '#20222e', edge: '#e8c040', coat: '#3c3c4c', skin: '#c8a888', beat: '#ff4a48', pale: '#ffe0d0', ice: '#a8b8d0', sweat: '#a0e0ff', gold: '#ffd860' };
X.kind('king_shade', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에 우뚝 선 큰 사람: 짧은 금발, 눈의 세 줄 흉터, 번쩍이는 눈빛
  var el = f * p.dur, o = out(f * 3), a = min(1, f * 6) * min(1, (1 - f) * 5), th = 0, i, k = kn(V, el, 12), s; p.ts.forEach(function (t) { if (el > t) th = max(th, 1 - (el - t) / 0.22); }); put(g, x, y + 8, p.sz * (0.9 + 0.1 * o) * (1 + th * 0.035), p.sz * o * (1 + th * 0.035), 0, function () { g.globalAlpha = a * 0.5; g.fillStyle = p.big ? '#3c1420' : KG.ink; g.beginPath(); for (i = 0; i <= 20; i++) { var u = i / 20, b = PI + u * PI, d = (i % 2 ? 68 : 86 + hs(i + k, 3) * 16) * (1 + th * 0.12); g[i ? 'lineTo' : 'moveTo'](cos(b) * d * 0.86,-36 + sin(b) * d); } g.lineTo(60,2); g.lineTo(-60,2); g.closePath(); g.fill(); g.globalAlpha = a; poly(g, KG.edge, [[-15,3],[-18,-34],[-36,-46],[-38,-70],[-26,-82],[-9,-86],[9,-86],[26,-82],[38,-70],[36,-46],[18,-34],[15,3]]); poly(g, KG.body, [[-13,3],[-15.6,-35],[-33,-47],[-35,-69],[-25,-79],[-9,-83],[9,-83],[25,-79],[35,-69],[33,-47],[15.6,-35],[13,3]]); poly(g, KG.coat, [[-9,-82],[9,-82],[6,-48],[0,-40],[-6,-48]]); g.fillStyle = KG.ink; g.fillRect(-0.8,-42,1.6,45); g.strokeStyle = KG.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(-26,-76); g.lineTo(-21,-36); g.moveTo(26,-76); g.lineTo(21,-36); g.stroke(); poly(g, KG.ink, [[-11,-82],[-12,-104],[-6,-112],[6,-112],[12,-104],[11,-82],[0,-76]]); poly(g, KG.skin, [[-9,-86],[-10,-102],[10,-102],[9,-86],[0,-79]]); poly(g, KG.ink, [[1,-102],[10,-102],[9,-86],[0,-79]]); poly(g, KG.edge, [[-11,-101],[-12,-110],[-8,-106],[-6,-115],[-2,-108],[1,-117],[4,-108],[8,-114],[9,-106],[12,-109],[11,-101],[0,-104]]); g.strokeStyle = '#7c3c30'; g.lineWidth = 1.3; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(-8 + i * 2.4,-101); g.lineTo(-6.6 + i * 2.4,-90); } g.stroke(); for (s = -1; s <= 1; s += 2) { poly(g, W, [[s * 7.6,-97.4],[s * 1.6,-94.6],[s * 6.6,-93.6]]); if (th > 0.1) { g.globalAlpha = a * th; star4(g, W, s * 5,-95.4,6 + th * 8); g.globalAlpha = a; } } });
  g.globalAlpha = 1;
} });
X.kind('king_beat', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 심장 뛰는 줄이 둥글게 번져 간다: 평평하다가 한 번 크게 솟는다
  var o = out(f * 1.7), a = 1 - sg(f, 0.4,1), r = p.r * o, i, n = 72, b, z; y += 2; [[KG.ink, 5.4,0.5],[KG.beat, 3,1],[KG.pale, 1.1,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); for (i = 0; i <= n; i++) { b = i / n * PI * 2; z = [0,0,0,-0.3,0.2,1,-0.7,0.36,0,0,0,0][i % 12] * p.h * (1 - o * 0.4); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * (r + z * 0.3), y + sin(b) * r * 0.56 - z); } g.stroke(); }); g.globalAlpha = 1;
} });
X.kind('king_fear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼어붙은 적: 잿빛으로 질려 떨고, 식은땀이 흐른다
  var q = U.follow(V, p), el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 5), i, j = V.calmN ? 0 : sin(el * 70) * 0.9, X1 = q[0] + j, Y1 = q[1]; g.globalAlpha = a * 0.42; g.fillStyle = KG.ice; g.beginPath(); g.ellipse(X1, Y1 - 5,10.4,14,0,0, PI * 2); g.fill(); g.globalAlpha = a * 0.9; g.fillStyle = KG.ink; for (i = 0; i < 4; i++) g.fillRect(X1 - 7 + i * 4.4, Y1 - 19,1.2,5 + (i % 2) * 3); for (i = 0; i < 3; i++) { var t = V.calmN ? 0.4 : (el * 1.3 + i * 0.34) % 1, s = i % 2 ? 1 : -1, dx = X1 + s * (9 + t * 5), dy = Y1 - 14 + t * 14; g.globalAlpha = a * (1 - t); g.fillStyle = W; g.beginPath(); g.arc(dx, dy, 3,0, PI * 2); g.fill(); g.fillStyle = KG.sweat; g.beginPath(); g.moveTo(dx, dy - 6); g.quadraticCurveTo(dx + 4, dy, dx, dy + 2.4); g.quadraticCurveTo(dx - 4, dy, dx, dy - 6); g.fill(); } g.globalAlpha = 1;
} });
X.kind('king_cheer', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 든든해진 아군의 등 뒤로 솟는 금빛 기세
  var q = U.follow(V, p), a = sin(PI * f), o = out(f * 3), i; for (i = 0; i < 5; i++) { var b = -PI / 2 + (i - 2) * 0.46; g.globalAlpha = a * 0.8; U.frame(g, q[0], q[1] - 2, b, function () { g.fillStyle = i % 2 ? KG.pale : KG.gold; U.lens(g, 13,13 + (17 - Math.abs(i - 2) * 3) * o, 2.6); g.fill(); }); } g.globalAlpha = 1;
} });
function king(sid, big) {
  var T = big ? [0.24,0.42,0.78,0.96,1.36] : [0.24,0.42,0.86];
  reg(sid, 'king', big, {
    cast: function (c) { con(c); c.dim(big ? 1.9 : 1.4).castPose(KG.gold).sfx('dark'); },
    beat: function (c) {
      var o = c.o, x = o[0], y = o[1], V = c.V, F = [], P = pals(c, 7), n = T.length - 1; c.near(x, y, 14, function (fx, fy, j, u) { F.push([fx, fy, u && u.id]); }, 7); c.light(x, y, 44, KG.beat, 0.4,0.6).fx('king_shade', { x: x, y: y - 0.3, sz: big ? 0.86 : 0.68, big: big, ts: T, dur: T[n] + (big ? 0.8 : 0.6) });
      T.forEach(function (t, i) { c.at(t, function () { var l = i === n, m = l ? 1 : i % 2 ? 0.8 : 0.62; c.boom(l ? 'quakeHit' : 'boom').shake(l ? (big ? 0.45 : 0.28) : 0.16).fx('king_beat', { x: x, y: y, r: (big ? 104 : 78) * m, h: (big ? 25 : 18) * m, dur: l ? 0.85 : 0.6 }); if (l) { c.stop(big ? 0.09 : 0.06).flash(KG.pale, big ? 0.08 : 0.06).light(x, y, 44, KG.gold, 0.75,0.6); if (big) c.wash('#5c1828', 0.1,0.9); P.forEach(function (q) { c.fx('king_cheer', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: 0.75 }); c.burst(q[0], q[1] - 0.4, [KG.gold, W], 4, { spd: 40, up: 60, grav: 20, life: 0.7, size: 2 }); }); c.sfx('heal'); } if (i === 1) F.forEach(function (q) { c.fx('king_fear', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: T[n] - t + (big ? 0.6 : 0.5) }); }); }); });
    } });
}

edw('w_edward', false); edw('w_edward_x', true); erw('w_erwin', false); erw('w_erwin_x', true); rein('w_reiner', false); rein('w_reiner_x', true); armi('w_odysseus', false); armi('w_odysseus_x', true); hang('w_hange', false); hang('w_hange_x', true);
sabo('w_sabo', false); sabo('w_sabo_x', true); jinb('w_jinbe', false); jinb('w_jinbe_x', true); kata('w_katakuri', false); kata('w_katakuri_x', true); king('w_king', false); king('w_king_x', true);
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



var TH = { o: '#e8823a', d: '#7a3a14', l: '#ffc88a', c: '#3a1a08', s: '#b8a088' };
var RFIST = [[-14, 10], [-16, -6], [-12, -20], [-2, -26], [12, -24], [20, -14], [20, 2], [12, 12], [-4, 14]];
function rockFist(g, a) {      // 바위판 주먹 (앞이 위쪽 −y): 판 사이 금과 마디
  three(g, a, TH.o, TH.d, function (m) { pl(g, RFIST, m, 2, -6); });
  al(g, a); g.strokeStyle = TH.c; g.lineWidth = 1.8; g.beginPath();
  g.moveTo(-14, -4); g.lineTo(-4, -8); g.lineTo(6, -4); g.lineTo(18, -8); g.moveTo(-4, -8); g.lineTo(-2, -24); g.moveTo(6, -4); g.lineTo(10, 10); g.moveTo(-12, -18); g.lineTo(-4, -8); g.moveTo(-8, 4); g.lineTo(2, 12); g.stroke();
  g.fillStyle = TH.l; g.fillRect(-8, -20, 6, 2); g.fillRect(6, -18, 7, 2); g.fillRect(-12, -2, 5, 2);
  three(g, a, TH.o, TH.d, function (m) { pl(g, [[-16, 14], [-14, 30], [12, 32], [14, 14]], m, 0, 22); });
  al(g, a); g.strokeStyle = TH.c; g.beginPath(); g.moveTo(-15, 22); g.lineTo(13, 24); g.stroke();
}
X.kind('thing_upper', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 밑에서 비스듬히 올려 치는 바위 주먹
  var h = p.hit, k = u01(f / h), e = 1 - (1 - k) * (1 - k), b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, S = p.sz, d = p.dr;
  g.save(); g.translate(x + d * (-30 + 44 * e) * S, y + 10 - 40 * e * S); g.rotate(d * (0.9 - 0.6 * e)); g.scale(S, S);
  if (k < 1) { al(g, 0.45); g.strokeStyle = TH.l; g.lineWidth = 2; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(-10 + i * 10, 34); g.lineTo(-10 + i * 10, 34 + 30 * (1 - k)); } g.stroke(); }
  rockFist(g, a); g.restore(); al(g, 1);
} });
X.kind('thing_smash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 주먹 내려찍기와 일어서는 바위판
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.5 ? 1 : (1 - b) * 2, S = p.sz, i, T = [], R = p.r;
  for (i = -1; i < 2; i += 2) { g.save(); g.translate(x + i * 14 * S, y - 6 - 50 * (1 - e) * S); g.rotate(PI + i * 0.25); g.scale(S * i, S); rockFist(g, a); g.restore(); }
  if (b > 0) {
    var q = out(b / 0.4);
    for (i = 0; i < (p.lean ? 6 : 10); i++) { var an = (i + 0.5) / 10 * PI * 2, r = R * (0.55 + 0.35 * hs(i, p.sd)) * q, hh = (12 + 10 * hs(i + 4, p.sd)) * sin(PI * u01(b * 1.6 - i * 0.02)), cx = x + cos(an) * r, cy = y + 4 + sin(an) * r * 0.42; if (hh > 0.5) T.push(cx - 7, cy, cx - 2 + cos(an) * 4, cy - hh, cx + 7, cy); }
    al(g, a); tri(g, T, TH.o); g.strokeStyle = TH.d; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 4, R * q, R * 0.42 * q, 0, 0, PI * 2); g.stroke();
  }
  al(g, 1);
} });
function thing(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.96], w: [0.25, 0.25, 0.5], k: U.km.thingx, desc: '바위 주먹으로 두 번 올려 치고 두 주먹으로 땅을 내려찍어 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' }
    : { beats: [0.34, 0.7], w: [0.45, 0.55], k: U.km.thing, desc: '바위 주먹으로 올려 치고 두 주먹으로 땅을 내려찍어 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'thing', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(TH.o).sfx('swell').light(c.ux, c.uy, 26, TH.o, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); c.fx('thing_upper', { x: c.ux, y: c.uy, dr: c.o[2], sz: 0.75, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, nx = B[i + 1];
      if (nx != null) c.at(0.04, function () { var gap = nx - B[i] - 0.04, fin = i + 2 === B.length; c.fx(fin ? 'thing_smash' : 'thing_upper', { x: o[0], y: o[1], dr: -o[2], sz: fin ? (big ? 0.95 : 0.85) : 0.75, r: big ? 48 : 40, lean: c.lite, hit: gap / (gap + (fin ? 0.7 : 0.3)), dur: gap + (fin ? 0.7 : 0.3) }); });
      c.boom(L ? 'quakeHit' : 'punch').shake(L ? (big ? 0.48 : 0.32) : 0.18).stop(L ? 0.06 : 0.03).light(o[0], o[1], 40, TH.l, 0.6, 0.25); if (!c.calm && !L) c.lunge(c.dx, c.dy);
      if (L) c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 32 : 24, n: 8, c: TH.d, dur: 1.8 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [TH.o, TH.l, TH.d], c.lite ? 3 : 5, { spd: 50, up: 60, life: 0.5, grav: 160 }); }, 8);
    } });
}
U.km = U.km || {}; U.km.thing = 1.08; U.km.thingx = 1.12;
thing('w_thing', false); thing('w_thing_x', true);



var TN = { g: '#e8b83a', d: '#5a3a0a', l: '#fff0a8', m: '#b8862a', p: '#6a3a9a', v: '#b88aff', a: '#6a625a', A: '#9a8a78' }, GEM = ['#ff3a3a', '#ff9a2a', '#ffe03a', '#3aff7a', '#3a8aff', '#c83aff'];

function limb(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.8], [c1, w]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
function lerpP(A, B, s) { return A.map(function (v, i) { return v + (B[i] - v) * s; }); }
X.kind('tanosu_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손등이 이쪽을 향한 금빛 장갑의 정면: 펴 있다가 → 주먹을 쥐고 (힘을 모은다) → p.hit 에 활짝 펴며 손가락 끝마다 빛이 튄다
  var h = p.hit, a = f < h + 0.28 ? min(1, f / 0.1) : u01(1 - (f - h - 0.28) / 0.2), cl = f < h ? out(u01((f - h * 0.15) / (h * 0.55))) : 1 - out(u01((f - h) / 0.06)), S = (p.big ? 1.25 : 1.05) * (0.85 + 0.15 * out(u01(f / 0.2))), i, F = [[-9, 17], [-3, 21], [3, 20], [9, 16]], P = [], tips = [];
  g.save(); g.translate(x + 10, y - 20 - 4 * cl); g.scale(S, S); g.rotate(sin(time * 40) * 0.02 * cl);
  al(g, a); fp(g, [-10, 8, 10, 8, 12, 22, -12, 22], TN.d); fp(g, [-8.6, 9.4, 8.6, 9.4, 10.4, 20.6, -10.4, 20.6], TN.m); fp(g, [-10, 8, 10, 8, 10.6, 11, -10.6, 11], TN.g);
  F.forEach(function (q) { var bx = q[0], ex = bx * (1 + 0.15 * (1 - cl)), ey = -12 - q[1] * (1 - cl) - 2 * cl, mx = bx * (1 + 0.08 * (1 - cl)), my = -12 - q[1] * 0.55 * (1 - cl) - 7 * cl; P.push([bx, -10, mx, my, ex + (cl > 0.5 ? 0 : 0), cl > 0.5 ? -4 : ey]); tips.push([ex, cl > 0.5 ? -4 : ey]); });
  var th = [-11, 0, -16 - 6 * (1 - cl) + 10 * cl, -6 - 6 * (1 - cl), -20 * (1 - cl) - 4 * cl, -14 * (1 - cl) - 4 * cl]; P.push(th); tips.push([th[4], th[5]]);
  g.fillStyle = TN.d; g.beginPath(); g.ellipse(0, -2, 13.4, 12, 0, 0, PI * 2); g.fill(); g.fillStyle = TN.g; g.beginPath(); g.ellipse(0, -2, 12, 10.6, 0, 0, PI * 2); g.fill();
  limb(g, P, 5, TN.d, TN.g);
  g.fillStyle = TN.l; for (i = 0; i < 4; i++) g.fillRect(F[i][0] - 0.7, -10 - (1 - cl) * F[i][1] * 0.5, 1.4, 4 + 3 * (1 - cl)); g.fillRect(-8, -8, 6, 1.4);
  for (i = 0; i < 4; i++) { g.fillStyle = GEM[i]; g.beginPath(); g.arc(F[i][0], -10, 1.6, 0, PI * 2); g.fill(); } g.fillStyle = GEM[4]; g.beginPath(); g.arc(-10, -1, 1.6, 0, PI * 2); g.fill();
  g.fillStyle = TN.d; g.beginPath(); g.arc(0, 0, 4, 0, PI * 2); g.fill(); g.fillStyle = GEM[5]; g.beginPath(); g.arc(0, 0, 3, 0, PI * 2); g.fill(); g.fillStyle = W; g.fillRect(-1.2, -1.6, 1.3, 1.3);
  if (f >= h && f < h + 0.3) { var q = u01((f - h) / 0.3); al(g, 1 - q); tips.forEach(function (t2, j) { tri(g, burstT(t2[0], t2[1], 8, 1, 4 + 9 * q, 1, j), j === 2 ? W : TN.l); }); g.strokeStyle = TN.l; g.lineWidth = 1.2; g.beginPath(); g.arc(tips[2][0], tips[2][1], 3 + 26 * q, 0, PI * 2); g.stroke(); }
  g.restore(); al(g, 1);
} });
X.kind('tanosu_ash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적의 가장자리부터 재가 바람에 날려 흩어진다 (오른쪽 위로)
  var n = p.lean ? 8 : 16, i;
  (p.pts || []).forEach(function (o, k) {
    var T = [];
    for (i = 0; i < n; i++) { var st = 0.05 + (i / n) * 0.45, s = u01((f - st) / 0.5); if (s <= 0 || s >= 1) continue; var side = i % 2 ? 1 : -1, ex = o[0] + side * (7 - 5 * (i / n)), ey = o[1] - 4 - 18 * hs(i + k * 5, 7), wx = ex + s * (26 + 30 * hs(i, k + 2)) + sin(s * 7 + i) * 4, wy = ey - s * (14 + 16 * hs(i + 3, k)), z = 1.6 + 1.6 * hs(i + 9, k); T.push(wx, wy - z, wx + z, wy + z * 0.4, wx - z * 0.8, wy + z * 0.6); }
    al(g, 0.9 * (1 - f * 0.6)); tri(g, T, k % 2 ? TN.a : TN.A);
  });
  al(g, 1);
} });
X.kind('tanosu_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 튕긴 소리가 퍼지는 한 줄 테 (각성은 보랏빛)
  var R = p.r, q = out(f), a = 1 - f;
  al(g, a); g.strokeStyle = p.big ? TN.v : TN.l; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y + 2, R * q, R * 0.45 * q, 0, 0, PI * 2); g.stroke(); al(g, 1);
} });
function tanosu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.4, 0.86], w: [0.4, 0.6], k: U.km.tanosux, desc: '보석 장갑으로 손가락을 두 번 튕겨 둘레 3칸 적에게 마법 모두 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanosu', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.9).castPose(TN.g).sfx('charge').light(c.ux, c.uy - 1.5, 30, TN.g, 0.6, B[0]); if (!c.calm) c.pose('rise', B[0], 3); c.fx('tanosu_hand', { x: c.ux, y: c.uy, big: big, hit: B[0] / (B[0] + 0.5), dur: B[0] + 0.5 }); },
    beat: function (c, i, L) {
      var P = [], fin = big && L;
      c.hits(function (tx, ty) { P.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('tanosu_hand', { x: c.ux, y: c.uy, big: big, hit: gap / (gap + 0.5), dur: gap + 0.5 }); });
      c.sfx('star').stop(0.08).fx('tanosu_ring', { x: c.ux, y: c.uy, r: big ? 66 : 56, big: fin, dur: 0.6 });
      if (L) { c.wash(fin ? '#3a2a4a' : '#5a5a5a', 0.18, 1.1); c.at(0.25, function () { c.fx('tanosu_ash', { x: c.ux, y: c.uy, pts: P, lean: c.lite, dur: 1.3 }); c.sfx('wind'); }); }
      c.shake(fin ? 0.3 : 0.16).light(c.ux, c.uy, 50, fin ? TN.v : TN.l, 0.5, 0.25);
    } });
}
U.km.tanosux = 1.11;
tanosu('w_tanosu', false); tanosu('w_tanosu_x', true);



var GR = { b: '#6a4a2a', d: '#3a2414', l: '#a8784a', g: '#4ab84a', G: '#2a7a2a', y: '#d8ff8a' };
X.kind('grut_branch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅을 따라 굽이치며 뻗는 가지와 끝의 잎
  var t = U.follow(V, p), go = out(u01(f / 0.4)), a = f < 0.75 ? 1 : (1 - f) / 0.25, n = 10, i, P = [], dx = t[0] - x, dy = t[1] - y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (i = 0; i <= n; i++) { var s = i / n * go; P.push([x + dx * s + nx * sin(s * 7 + p.ph) * 6, y + 2 + dy * s + ny * sin(s * 7 + p.ph) * 6 - sin(PI * s) * 10]); }
  three(g, a, GR.d, GR.b, function (m) { band(g, P, function (q) { return (3.6 - 2.6 * q) * m; }); });
  var T = [], e = P[n];
  for (i = 2; i < n; i += 2) { var c = P[i]; T.push(c[0], c[1], c[0] + nx * 7 - 3, c[1] + ny * 7 - 5, c[0] + 3, c[1] - 2); }
  if (go > 0.9) { var r = 8 * u01((f - 0.36) / 0.15); for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2 + 0.3; T.push(e[0], e[1] - 6, e[0] + cos(an) * r, e[1] - 6 + sin(an) * r, e[0] + cos(an + 0.7) * r * 0.6, e[1] - 6 + sin(an + 0.7) * r * 0.6); } }
  al(g, a); tri(g, T, GR.g); if (go > 0.9) { g.fillStyle = GR.y; g.fillRect(e[0] - 1.5, e[1] - 7.5, 3, 3); }
  al(g, 1);
} });
X.kind('grut_tree', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 뒤로 자라는 큰 나무: 갈라진 줄기와 잎 덩이 넷, 내리는 홀씨
  var up = out(u01(f / 0.35)), a = f < 0.7 ? 0.85 : (1 - f) / 0.3 * 0.85, i, sw = V.calmN ? 0 : sin(time * 2) * 1.5;
  g.save(); g.translate(x, y + 2); g.scale(up * 0.75, up * 0.75);
  three(g, a, GR.d, GR.b, function (m) { g.beginPath(); g.moveTo(-9 * m, 0); g.quadraticCurveTo(-6 * m, -30, -22 * m, -54); g.lineTo(-14 * m, -56); g.quadraticCurveTo(-2, -40, 0, -36); g.quadraticCurveTo(4, -44, 18 * m, -60); g.lineTo(24 * m, -55); g.quadraticCurveTo(8 * m, -34, 9 * m, 0); g.closePath(); });
  [[-26, -62, 18], [22, -66, 20], [-4, -78, 22], [8, -54, 14]].forEach(function (o, j) { g.save(); g.translate(o[0] + sw, o[1]); three(g, a, GR.G, GR.g, function (m) { blob(g, o[2] * m, 11, j * 3); }); g.restore(); });
  al(g, a); g.fillStyle = GR.y; for (i = 0; i < 4; i++) g.fillRect(-20 + i * 13, -64 + (i % 2) * 10, 3, 3);
  g.restore();
  for (i = 0; i < (p.lean ? 6 : 14); i++) { var s = (f * 1.3 + i / 14) % 1; al(g, a * (1 - s)); g.fillStyle = i % 3 ? GR.y : W; g.fillRect(x + (hs(i, p.sd) - 0.5) * 120 + sin(s * 6 + i) * 6, y - 70 + s * 80, 2.4, 2.4); }
  al(g, 1);
} });
function grut(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'grut', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.4 : 1.1).castPose(GR.g).sfx('heal'); if (!c.calm) c.pose('rise', 0.3, 3); if (big) c.fx('grut_tree', { x: c.ux - dirOf(c) * 0.6, y: c.uy, lean: c.lite, dur: 1.6 }); },
    beat: function (c) {
      var n = 0;
      var V = c.V, me = c.u ? c.u.side : 'ally', id, w0, k0 = 0;
      for (id in V.vu) { w0 = V.vu[id]; if (!w0.u || w0.u === c.u || w0.u.dead || w0.dying >= 0 || w0.u.side !== me || !V.onScreen(w0.x, w0.y) || k0 >= 10) continue; (function (tx, ty, k, w) { if (n++ < (c.lite ? 4 : 8)) c.fx('grut_branch', { x: c.ux, y: c.uy, tid: w && w.id, lx: tx, ly: ty, ph: k * 1.7, dur: big ? 1.1 : 0.95 }); c.at(0.4, function () { c.burst(tx, ty - 0.5, [GR.g, GR.y, W], c.lite ? 3 : 5, { spd: 30, up: 40, life: 0.7, grav: -30 }); }); })(w0.x, w0.y, k0++, w0.u); }
      c.boom('holy').light(c.ux, c.uy, 46, GR.y, 0.6, 0.6); if (big) c.wash(GR.G, 0.08, 0.8);
    } });
}
grut('w_grut', false); grut('w_grut_x', true);



var DM = { k: '#2a2e34', m: '#6a7280', l: '#c8d0dc', g: '#3aff7a', G: '#0a5a2a', h: '#1a3a24' };
var MASK = [[-18, -26], [18, -26], [22, -8], [20, 12], [12, 26], [-12, 26], [-20, 12], [-22, -8]];
X.kind('doom_mask', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, up = out(u01(f / 0.3)), b = u01((f - h) / (1 - h)), a = (f < h ? up : 1 - b) * 0.9, S = p.big ? 1.1 : 0.9, i, fl = V.calmN ? 0 : Math.floor(time * 16), cy = y - 40;
  g.save(); g.translate(x, y + 4); g.scale(1, 0.42); g.rotate(f * 3);
  al(g, a * 0.8); g.strokeStyle = DM.g; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 40 * up, 0, PI * 2); g.moveTo(30 * up, 0); g.arc(0, 0, 30 * up, 0, PI * 2);
  for (i = 0; i <= 6; i++) { var an = i / 6 * PI * 2; g[i ? 'lineTo' : 'moveTo'](cos(an) * 22 * up, sin(an) * 22 * up); } for (i = 0; i < 12; i++) { var b2 = i / 12 * PI * 2; g.moveTo(cos(b2) * 31 * up, sin(b2) * 31 * up); g.lineTo(cos(b2) * 39 * up, sin(b2) * 39 * up); } g.stroke(); g.restore();
  g.save(); g.translate(x, cy + (1 - up) * 20); g.scale(S, S);
  al(g, a * 0.9); g.fillStyle = DM.h; g.beginPath(); g.moveTo(-30, 30); g.quadraticCurveTo(-34, -30, 0, -36); g.quadraticCurveTo(34, -30, 30, 30); g.closePath(); g.fill();
  three(g, a, DM.m, DM.l, function (m) { pl(g, MASK, m, 0, 0); });
  al(g, a); g.fillStyle = DM.k; g.fillRect(-14, -9, 11, 4); g.fillRect(3, -9, 11, 4); g.fillRect(-2, -6, 4, 14); g.fillRect(-9, 14, 18, 2); g.fillRect(-9, 18, 18, 2);
  g.strokeStyle = DM.k; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-16, -16); g.lineTo(16, -16); g.moveTo(-18, 4); g.lineTo(-8, 10); g.moveTo(18, 4); g.lineTo(8, 10); g.stroke();
  var eg = f > h * 0.5 ? 1 : f / (h * 0.5); al(g, a * eg); g.fillStyle = DM.g; g.fillRect(-13, -8, 9, 2); g.fillRect(4, -8, 9, 2);
  g.restore();
  if (f > h && b < 0.5) {      // 가면의 두 눈에서 내리꽂히는 초록 번개
    al(g, 1 - b * 2); g.strokeStyle = DM.g; g.lineWidth = 3;
    for (var s = -1; s < 2; s += 2) { g.beginPath(); var ex = x + s * 8.5 * S, ey = cy - 7 * S; g.moveTo(ex, ey); for (i = 1; i <= 5; i++) g.lineTo(ex + (x - ex) * i / 5 + (hs(i + fl + s, p.sd) - 0.5) * 14, ey + (y - ey) * i / 5); g.stroke(); g.lineWidth = 1.4; g.strokeStyle = W; g.stroke(); g.lineWidth = 3; g.strokeStyle = DM.g; }
    tri(g, burstT(x, y, 12, 6, 40 * out(b * 3), 0.5, 0), DM.g);
  }
  al(g, 1);
} });
function doom(sid, big) {      // 엔진이 0.6초 뒤에 떨어뜨린다 (fall): 그 순간에 번개가 닿는다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'doom', own: 1,
    cast: function (c) { var D = T0 + 0.6; con(c); c.dim(D).castPose(DM.g).sfx('chant').light(c.cx, c.cy, 34, DM.g, 0.5, T0); if (!c.calm) c.pose('rise', 0.3, 3); c.fx('doom_mask', { x: c.cx, y: c.cy, big: big, hit: T0 / D, dur: D }); },
    beat: function (c) {
      c.boom('thunder').shake(big ? 0.42 : 0.28).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 46, DM.g, 0.8, 0.3); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 30 : 22, n: 7, c: DM.G, dur: 1.6 }); if (big) c.wash(DM.h, 0.1, 0.6);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [DM.g, W, DM.G], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.45 }); }, 8);
    } });
}
doom('w_doom', false); doom('w_doom_x', true);



var CY = { r: '#ff2a3a', R: '#8a0a14', p: '#ffd0d4', y: '#ffe8a0' };
X.kind('cyclops_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var Lb = p.len + 16, k = out(u01(f / 0.12)), a = f < 0.6 ? 1 : (1 - f) / 0.4, w = (p.big ? 11 : 8) * (1 - f * 0.4), i, fl = V.calmN ? 0 : time * 14;
  frame(g, x, y - 14, p.a, function () {
    three(g, a, CY.p, CY.r, function (m) { g.beginPath(); g.moveTo(0, -3 * m); g.lineTo(Lb * k, -w * m); g.lineTo(Lb * k + w * m, 0); g.lineTo(Lb * k, w * m); g.lineTo(0, 3 * m); g.closePath(); });
    al(g, a); g.fillStyle = W; g.fillRect(0, -1.2, Lb * k, 2.4);
    g.strokeStyle = CY.r; g.lineWidth = 2.4; for (i = 0; i < 4; i++) { var s = ((fl * 0.08 + i / 4) % 1) * Lb * k; al(g, a * (1 - s / (Lb + 1))); g.beginPath(); g.ellipse(s, 0, 4, w * 1.6, 0, 0, PI * 2); g.stroke(); }
    al(g, a); tri(g, burstT(Lb * k, 0, 10, 4, w * 2.4, 1, fl), CY.y);
  });
  al(g, 1);
} });
X.kind('cyclops_visor', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 눈가의 붉은 띠가 빛난다
  var a = f < 0.7 ? min(1, f / 0.15) : (1 - f) / 0.3, w = 16 + 8 * sin(PI * u01(f / 0.5));
  al(g, a * 0.4); g.fillStyle = CY.r; g.beginPath(); g.ellipse(x, y - 14, w, 6, 0, 0, PI * 2); g.fill(); al(g, a); g.fillStyle = CY.r; g.fillRect(x - 8, y - 15.5, 16, 3); g.fillStyle = W; g.fillRect(x - 5, y - 14.6, 10, 1.2); al(g, 1);
} });
function cyclops(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.25, 0.25, 0.5], k: U.km.cyclopsx, desc: '안경을 벗고 굵은 눈빛을 세 번 쏘아 직선 6칸에 모두 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.cyclops, desc: '안경을 올려 눈빛을 두 번 쏘아 직선 6칸에 모두 270%. 두 칸 밀어낸다. 눈을 깜빡일 수가 없다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'cyclops', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(CY.r).sfx('charge'); c.fx('cyclops_visor', { x: c.ux, y: c.uy, dur: last(B) + 0.4 }); if (!c.calm) c.pose('back', B[0] - 0.04, 3); },
    beat: function (c, i, L) {
      var o = c.o;
      c.fx('cyclops_beam', { x: o[0], y: o[1], a: o[2], len: len, big: big && L, dur: L ? 0.7 : 0.42 });
      c.sfx(L ? 'thunder' : 'zap').shake(L ? (big ? 0.38 : 0.26) : 0.14).light(c.cx, c.cy, 40, CY.r, 0.7, 0.25); if (L && big) { c.stop(0.06).wash(CY.R, 0.08, 0.5); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 26, n: 7, c: CY.R, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.spray(tx, ty - 0.4, [CY.r, CY.p, CY.y], c.lite ? 3 : 6, o[2], 0.7, { spd: 110, up: 15, life: 0.4, size: 2 }); }, 8);
    } });
}
U.km.cyclops = 1.05; U.km.cyclopsx = 1.06;
cyclops('w_cyclops', false); cyclops('w_cyclops_x', true);


function gambit(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.gambitx, desc: '카드 회오리를 부채로 쏟아붓고 마지막 한 장을 떨어뜨려 터뜨려 적 셋에게 모두 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.gambit, desc: '카드 회오리를 부채로 쏟아붓고 터뜨려 적 셋에게 모두 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' });
}
U.km.gambit = 1.1; U.km.gambitx = 1.14;
gambit('w_gambit', false); gambit('w_gambit_x', true);



var SN = { g: '#ffd24a', o: '#ff9a2a', w: '#fffbe8', d: '#8a5a0a', b: '#5ab0ff' };
X.kind('sentry_sun', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤의 해: 둥근 원판 · 톱니 햇살 · 천천히 돈다
  var up = out(u01(f / 0.35)), a = f < 0.75 ? 0.85 : (1 - f) / 0.25 * 0.85, R = (p.big ? 20 : 16) * up, cy = y - 30;
  al(g, a); tri(g, burstT(x, cy, 16, R * 0.9, R * 1.7, 1, time * 0.8), SN.o);
  three(g, a, SN.w, SN.g, function (m) { g.beginPath(); g.arc(x, cy, R * m, 0, PI * 2); });
  al(g, 1);
} });
X.kind('sentry_punch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 금빛 빛줄기를 끄는 주먹 → 과녁에서 해처럼 터진다
  var t = U.follow(V, p), k = out(u01(f / 0.25)), b = u01((f - 0.25) / 0.75), a = b < 0.5 ? 1 : (1 - b) * 2, S = p.sz, dx = t[0] - x, dy = t[1] - 8 - (y - 12), an = Math.atan2(dy, dx), D = Math.hypot(dx, dy);
  frame(g, x, y - 12, an, function () {
    three(g, a * 0.8, SN.w, SN.g, function (m) { g.beginPath(); g.moveTo(0, -3 * m); g.lineTo(D * k, -10 * S * m); g.lineTo(D * k, 10 * S * m); g.lineTo(0, 3 * m); g.closePath(); });
    if (b < 0.3) { g.translate(D * k, 0); g.scale(S, S); three(g, 1, SN.w, SN.g, function (m) { g.beginPath(); g.moveTo(-6, -9 * m); g.quadraticCurveTo(10 * m, -12 * m, 13 * m, 0); g.quadraticCurveTo(10 * m, 12 * m, -6, 9 * m); g.closePath(); }); al(g, 1); g.strokeStyle = SN.d; g.lineWidth = 1.2; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(4, -6 + i * 5); g.lineTo(11, -5 + i * 5); } g.stroke(); }
  });
  if (b > 0) { var q = out(b / 0.4); al(g, a * 0.25); g.fillStyle = SN.g; g.beginPath(); g.arc(t[0], t[1] - 8, 22 * S * q, 0, PI * 2); g.fill(); al(g, a); tri(g, burstT(t[0], t[1] - 8, 16, 6 * S, 30 * S * q, 1, 0), SN.w); g.strokeStyle = SN.o; g.lineWidth = 3; g.beginPath(); g.arc(t[0], t[1] - 8, 28 * S * q, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('sentry_suns', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 작은 해 여럿이 돌며 과녁으로 모인다
  var t = U.follow(V, p), k = out(u01(f / 0.55)), a = f < 0.6 ? 1 : (1 - f) / 0.4, n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + f * 6, r = 70 * (1 - k) + 4, sx = t[0] + cos(an) * r, sy = t[1] - 8 + sin(an) * r * 0.6; al(g, a); tri(g, burstT(sx, sy, 8, 3, 9, 1, time), SN.o); g.fillStyle = SN.w; g.beginPath(); g.arc(sx, sy, 4, 0, PI * 2); g.fill(); }
  al(g, 1);
} });
function sentry(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.72], w: [0.4, 0.6], k: U.km.sentryx, desc: '금빛 주먹을 날리고 작은 해 여럿을 모아 터뜨려 4칸 안의 적 하나에게 마법 모두 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 열 번에 네 번은 훨씬 세고, 나머지는 조금 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sentry', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.7).castPose(SN.g).sfx('holy').light(c.ux, c.uy - 2, 40, SN.g, 0.6, B[0]); if (!c.calm) c.pose('rise', B[0], 4); c.fx('sentry_sun', { x: c.ux, y: c.uy, big: big, dur: last(B) + 0.5 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx = q ? q[0] : c.cx, ty = q ? q[1] : c.cy, fin = big && L;
      if (!fin) { c.fx('sentry_punch', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, sz: big ? 1.2 : 1.05, dur: 0.7 }); if (!c.calm) c.lunge(c.dx, c.dy); }
      else { c.fx('sentry_suns', { x: tx, y: ty, tid: id, lx: tx, ly: ty, lean: c.lite, dur: 0.5 }); c.fx('sentry_punch', { x: tx, y: ty - 2.5, tid: id, lx: tx, ly: ty, sz: 1.4, dur: 0.9 }); c.wash(SN.d, 0.1, 0.6); }
      c.boom(L ? 'thunderBig' : 'punch').shake(L ? (big ? 0.5 : 0.34) : 0.2).stop(L ? 0.07 : 0.03).light(tx, ty, 50, SN.w, 0.8, 0.3);
      c.hits(function (x2, y2) { c.burst(x2, y2 - 0.4, [SN.g, SN.w, SN.o], c.lite ? 3 : 7, { spd: 80, up: 40, life: 0.45 }); }, 8);
    } });
}
U.km.sentryx = 1.09;
sentry('w_sentry', false); sentry('w_sentry_x', true);



var CM = { g: '#ffd24a', r: '#ff4a2a', b: '#3a6aff', w: '#fff6e0', p: '#ffb0a0', k: '#7a2a10' };

function flyer(g, a, fl) {
  g.lineCap = 'round'; [[CM.r, 7.6], [CM.w, 5]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; al(g, a); g.beginPath(); g.moveTo(-2, 0); g.lineTo(14, -1); g.lineTo(22, -2); g.moveTo(-2, 0); g.lineTo(-16, 2); g.lineTo(-28, 5); g.moveTo(-14, 2); g.lineTo(-26, -1); g.stroke(); }); g.lineCap = 'butt';
  g.fillStyle = CM.r; g.beginPath(); g.ellipse(4, -4, 5.4, 5.4, 0, 0, PI * 2); g.fill(); g.fillStyle = CM.w; g.beginPath(); g.ellipse(4, -4, 4, 4, 0, 0, PI * 2); g.fill();
  tri(g, [2, -8, -14, -12 + fl, 0, -4, 0, -6, -12, -4 - fl, 2, -2], CM.g); g.fillStyle = CM.g; g.beginPath(); g.arc(23, -2, 3.6, 0, PI * 2); g.fill();
}
X.kind('carol_comet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 솟고 (0 ~ 0.5 h) 내리꽂힌다 (h 에 닿는다) · 빛의 갈기는 남았다가 옅어진다
  var h = p.hit, d = p.dr, ax = x - d * 26, ay = y - 58, i, P = [], s = u01(f / h), S = p.big ? 1.25 : 1, n = 18, fl = V.calmN ? 0 : sin(time * 30) * 2;
  function at(u) { if (u < 0.45) { var q = out(u / 0.45); return [x + (ax - x) * q, y - 10 + (ay - y + 10) * q]; } var r = (u - 0.45) / 0.55; r = r * r; return [ax + (p.tx - ax) * r, ay + (p.ty - 6 - ay) * r]; }
  var s0 = max(0, s - (f < h ? 0.55 : 0.55 + (f - h) * 2)), aT = f < h ? 1 : max(0, 1 - (f - h) / (1 - h));
  for (i = 0; i <= n; i++) P.push(at(s0 + (s - s0) * i / n));
  if (s - s0 > 0.02) { three(g, aT * 0.85, CM.w, CM.r, function (m) { band(g, P, function (u) { return (0.5 + (p.big ? 9 : 7) * u * u) * m; }); }); al(g, aT * 0.8); g.strokeStyle = CM.b; g.lineWidth = 1.4; g.beginPath(); P.forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](v[0] + sin(j + time * 20) * 3, v[1] + 4); }); g.stroke(); }
  if (f < h) { var e = P[n], q = P[n - 1], an = Math.atan2(e[1] - q[1], e[0] - q[0]);
    al(g, 0.4); g.fillStyle = CM.g; g.beginPath(); g.ellipse(e[0], e[1], 18 * S, 14 * S, an, 0, PI * 2); g.fill();
    g.save(); g.translate(e[0], e[1]); g.rotate(an); g.scale(S, S * (cos(an) < 0 ? -1 : 1)); g.translate(-12, 0); flyer(g, 1, fl); g.restore(); }
  else { var b = (f - h) / (1 - h), k2 = out(b / 0.3), T = [], j;
    al(g, (1 - b) * 0.35); g.fillStyle = CM.r; g.beginPath(); g.ellipse(p.tx, p.ty, 46 * k2 * S, 18 * k2 * S, 0, 0, PI * 2); g.fill();
    for (j = 0; j < 8; j++) { var an2 = j / 8 * PI * 2 + 0.2, r = 40 * k2 * S, cx = p.tx + cos(an2) * r, cy = p.ty - 6 + sin(an2) * r * 0.5, z = 6; T.push(cx, cy - z, cx + z * 0.87, cy + z * 0.5, cx - z * 0.87, cy + z * 0.5); }
    al(g, 1 - b); tri(g, T, CM.g); tri(g, burstT(p.tx, p.ty - 6, 14, 6, 40 * k2 * S, 0.7, 0), CM.w); }
  al(g, 1);
} });
function carol(sid, big) {      // 엔진이 0.4초 뒤에 떨어뜨린다 (fall): 그 순간에 혜성이 닿는다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'carol', own: 1,
    cast: function (c) {
      var D = T0 + 1.1; con(c); c.dim(D).castPose(CM.g).sfx('charge').light(c.ux, c.uy, 30, CM.g, 0.6, T0); if (!c.calm) c.pose('rise', 0.25, 6);
      c.fx('carol_comet', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, dr: c.dx < -0.01 ? -1 : 1, big: big, hit: T0 / D, dur: D });
      c.at(T0 * 0.5, function () { c.sfx('fallWhistle'); });
    },
    beat: function (c) {
      c.boom(big ? 'thunderBig' : 'meteorHit').shake(big ? 0.46 : 0.3).stop(big ? 0.07 : 0.04).light(c.cx, c.cy, 50, CM.w, 0.8, 0.3); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 30 : 22, n: 7, c: CM.k, dur: 1.6 }); if (big) c.wash('#5a1a0a', 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CM.g, CM.r, CM.w], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.45 }); }, 8);
    } });
}
carol('w_carol', false); carol('w_carol_x', true);



var BS = { b: '#3a5ac8', d: '#0e1440', l: '#8aa8ff', w: '#f4f6ff', y: '#ffe04a', m: '#8a1a2a' };
var BBODY = [[-22, -6], [-15, -17], [0, -21], [15, -17], [22, -6], [17, 13], [8, 21], [-8, 21], [-17, 13]];
function beastFront(g, a, up) {      // 가슴이 원점 · 앞모습. up: 앞발을 쳐든 정도
  var py = -26 - 10 * up, px = 30 + 6 * up, s, i;
  g.lineCap = 'round'; g.lineJoin = 'round';
  [[BS.d, 12.5], [BS.b, 9.5]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; al(g, a); g.beginPath(); for (s = -1; s < 2; s += 2) { g.moveTo(s * 16, -10); g.quadraticCurveTo(s * (px + 4), -14, s * px, py); g.moveTo(s * 8, 18); g.lineTo(s * 14, 32); } g.stroke(); });
  g.lineCap = 'butt'; g.lineJoin = 'miter';
  three(g, a, BS.b, BS.d, function (m) { pl(g, BBODY, m, 0, 0); });
  var T = []; for (i = 0; i < 9; i++) { var an = -PI + i / 8 * PI, r = 14; T.push(cos(an - 0.2) * 9, -24 + sin(an - 0.2) * 9, cos(an) * (r + 6 + (i % 2) * 4), -24 + sin(an) * (r + 4 + (i % 2) * 4), cos(an + 0.2) * 9, -24 + sin(an + 0.2) * 9); }
  T.push(-8, -30, -13, -42, -3, -32, 8, -30, 13, -42, 3, -32); al(g, a); tri(g, T, BS.d);
  g.fillStyle = BS.b; g.beginPath(); g.ellipse(0, -23, 10.5, 9.5, 0, 0, PI * 2); g.fill(); g.strokeStyle = BS.d; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = BS.l; g.beginPath(); g.ellipse(0, -18, 6, 3.6, 0, 0, PI * 2); g.fill();
  fp(g, [-8, -27, -2, -25, -3, -23, -8, -24], BS.y); fp(g, [8, -27, 2, -25, 3, -23, 8, -24], BS.y); fp(g, [-9, -29, -1, -27, -9, -27.5], BS.d); fp(g, [9, -29, 1, -27, 9, -27.5], BS.d);
  g.fillStyle = BS.m; g.beginPath(); g.ellipse(0, -16, 5.4, 3.6 + 1.4 * up, 0, 0, PI * 2); g.fill(); tri(g, [-4, -18.5, -2.6, -13, -1.4, -18.5, 1.4, -18.5, 2.6, -13, 4, -18.5], BS.w);
  g.fillStyle = BS.l; g.fillRect(-12, -10, 8, 2); g.fillRect(4, -12, 7, 2); g.fillRect(-4, 4, 8, 2);
  for (s = -1; s < 2; s += 2) { g.fillStyle = BS.d; g.beginPath(); g.arc(s * px, py, 8, 0, PI * 2); g.fill(); g.fillStyle = BS.b; g.beginPath(); g.arc(s * px, py, 6.4, 0, PI * 2); g.fill(); var C = []; for (i = -1; i < 2; i++) C.push(s * px + i * 4.5 - 1.6, py - 6, s * px + i * 5.5, py - 15, s * px + i * 4.5 + 1.6, py - 6); tri(g, C, BS.w); }
}
X.kind('beast_pounce', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 → 과녁들의 가운데로 뛰어올라 덮친다 (가까워질수록 커진다) · p.hit 에 닿는다
  var h = p.hit, k = u01(f / h), e = out(k), b = u01((f - h) / (1 - h)), a = b < 0.2 ? 1 : max(0, 1 - (b - 0.2) / 0.3), S = (0.55 + 0.75 * e) * p.sz, bx = x + (p.tx - x) * e, by = y + (p.ty - y) * e - sin(PI * k) * 50 - 18;
  if (a <= 0) return;
  al(g, 0.35 * e); g.fillStyle = BS.d; g.beginPath(); g.ellipse(p.tx, p.ty + 4, 30 * e * p.sz, 9 * e * p.sz, 0, 0, PI * 2); g.fill();
  g.save(); g.translate(bx, by + b * 10); g.scale(S, S * (1 - b * 0.2)); beastFront(g, a, k < 1 ? 1 - k * 0.4 : 0.2); g.restore(); al(g, 1);
} });
X.kind('beast_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 세 줄 발톱 자국 (맞은 이를 따라간다)
  var t = U.follow(V, p), q = out(f / 0.25), a = f < 0.4 ? 1 : (1 - f) / 0.6, i, S = p.sz;
  for (i = -1; i < 2; i++) frame(g, t[0] + i * 6 * S, t[1] - 10, -0.9 * p.dr, function () { three(g, a, W, p.big ? BS.y : BS.l, function (m) { U.lens(g, -16 * q * S, 16 * q * S, 2.2 * m); }); });
  al(g, 1);
} });
X.kind('beast_garland', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 별 부스러기가 화환처럼 돈다
  var a = f < 0.6 ? 1 : (1 - f) / 0.4, R = p.r * out(f / 0.4), i, n = p.lean ? 8 : 16;
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + f * 3, sx = x + cos(an) * R, sy = y - 6 + sin(an) * R * 0.45; al(g, a); tri(g, burstT(sx, sy, 8, 1.4, i % 2 ? 6 : 4, 1, time * 2 + i), i % 3 ? BS.y : BS.w); }
  al(g, a * 0.6); g.strokeStyle = BS.l; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 6, R, R * 0.45, 0, 0, PI * 2); g.stroke(); al(g, 1);
} });
function beast(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.beastx, desc: '크게 뛰어올라 덮치며 적 셋을 할퀴어 기공 모두 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.beast, desc: '뛰어올라 덮치며 적 셋을 할퀴어 기공 모두 200%. 방어를 8초 동안 20% 낮춘다. 그 사이에 책 한 줄을 읊는다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'beast', own: 1,
    cast: function (c) {
      var D = last(B) + 0.5, q = mid(c); con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(D + 0.3).castPose(BS.l).sfx('leap').light(c.ux, c.uy, 24, BS.l, 0.5, B[0]); if (!c.calm) c.pose('hop', 0.2, 8);
      c.fx('beast_pounce', { x: c.ux, y: c.uy, tx: q[0] * 16 + 8, ty: q[1] * 16 + 4, sz: big ? 0.72 : 0.62, hit: last(B) / D, dur: D });
    },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) { if (L || n === i % 3) c.fx('beast_claw', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, dr: o[2], sz: L ? 1.3 : 0.8, big: fin, dur: L ? 0.6 : 0.4 }); c.burst(tx, ty - 0.4, [BS.l, BS.w, BS.b], c.lite ? 2 : 4, { spd: 60, up: 30, life: 0.4 }); }, 3);
      c.sfx(L ? 'slash' : 'whirl').shake(L ? 0.32 : 0.12).light(c.cx, c.cy, 36, BS.l, 0.5, 0.2); if (L) c.boom('slam').stop(0.05);
      if (fin) { c.fx('beast_garland', { x: c.cx, y: c.cy, r: 46, lean: c.lite, dur: 1 }); c.sfx('star'); }
    } });
}
U.km.beast = 1.09; U.km.beastx = 1.14;
beast('w_beast', false); beast('w_beast_x', true);



var CO = { s: '#a8b0bc', d: '#262c36', l: '#eef2f8', m: '#6a7484', b: '#5ab0ff', r: '#c8322c' };
X.kind('colossus_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 강철빛으로 물든 큰 주먹 하나가 위에서 땅을 내리찍고 (0.28), 쇳빛 물결이 겹겹이 번진다
  var h = 0.28, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.3 ? 1 : max(0, 1 - (b - 0.3) / 0.35), S = p.sz, i;
  if (b > 0) { var q = out(b / 0.6); for (i = 3; i >= 0; i--) { var r = (18 + i * 16) * q * S; al(g, (1 - b) * (0.75 - i * 0.14)); g.fillStyle = i % 2 ? CO.m : CO.l; g.beginPath(); g.ellipse(x, y + 4, r, r * 0.38, 0, 0, PI * 2); g.fill(); }
    al(g, 1 - b); g.strokeStyle = CO.d; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + 0.2; g.moveTo(x + cos(an) * 10, y + 4 + sin(an) * 4); g.lineTo(x + cos(an) * 46 * q * S, y + 4 + sin(an) * 18 * q * S); } g.stroke(); }
  if (a <= 0) return;
  al(g, 0.4 * k * a); g.fillStyle = CO.d; g.beginPath(); g.ellipse(x, y + 4, 30 * S * k, 11 * S * k, 0, 0, PI * 2); g.fill();
  g.save(); g.translate(x, y - 8 - 110 * (1 - e) + 3 * sin(PI * min(1, b * 6))); g.scale(S, S); g.lineJoin = 'round';
  al(g, a); g.fillStyle = CO.d; g.fillRect(-15, -70, 30, 44); g.fillStyle = CO.m; g.fillRect(-13, -70, 26, 42); g.fillStyle = CO.l; g.fillRect(-12, -70, 3, 42);
  g.beginPath(); g.moveTo(-22, -30); g.quadraticCurveTo(-24, -8, -18, 4); g.lineTo(18, 4); g.quadraticCurveTo(24, -8, 22, -30); g.closePath(); g.fillStyle = CO.s; g.fill(); g.strokeStyle = CO.d; g.lineWidth = 2.4; g.stroke();
  for (i = 0; i < 4; i++) { var fx = -18 + i * 9; g.beginPath(); g.moveTo(fx, -6); g.quadraticCurveTo(fx, 6, fx + 4.5, 7); g.quadraticCurveTo(fx + 9, 6, fx + 9, -6); g.closePath(); g.fillStyle = i % 2 ? CO.s : '#c8d0dc'; g.fill(); g.strokeStyle = CO.d; g.lineWidth = 1.8; g.stroke(); }
  g.beginPath(); g.moveTo(-23, -26); g.quadraticCurveTo(-10, -22, -4, -12); g.quadraticCurveTo(-12, -8, -22, -12); g.closePath(); g.fillStyle = CO.m; g.fill(); g.stroke();
  g.fillStyle = CO.l; for (i = 0; i < 4; i++) g.fillRect(-16 + i * 9, -4, 4, 1.6); g.fillRect(-20, -28, 14, 1.6);
  g.strokeStyle = CO.d; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-15, -50); g.lineTo(15, -50); g.moveTo(-15, -38); g.lineTo(15, -38); g.stroke();
  g.restore(); al(g, 1);
} });
X.kind('colossus_throw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 동무들이 혜성처럼 날아가 떨어지고, 강철빛이 땅에 번진다
  var k = u01(f / 0.4), b = u01((f - 0.4) / 0.6), n = p.n, i, j, P;
  for (i = 0; i < n; i++) { var s = u01(k * 1.15 - i * 0.05), hgt = 40 + i * 10, ox = (i - (n - 1) / 2) * 10; if (s <= 0 || b > 0.3) continue; P = []; for (j = 0; j <= 8; j++) { var q = s * j / 8; P.push([x + (p.tx + ox - x) * q, y - 46 + (p.ty - y + 46) * q - sin(PI * q) * hgt]); }
    three(g, 1 - b * 3, CO.l, CO.b, function (m) { band(g, P, function (u) { return (0.5 + 4.5 * u) * m; }); }); var e = P[8]; al(g, 1 - b * 3); g.fillStyle = CO.l; g.beginPath(); g.arc(e[0], e[1], 5, 0, PI * 2); g.fill(); }
  if (b > 0) { var q2 = out(b / 0.5), a = 1 - b, T = [];
    for (i = 3; i >= 0; i--) { var r = (16 + i * 14) * q2; al(g, a * (0.7 - i * 0.12)); g.fillStyle = i % 2 ? CO.m : CO.l; g.beginPath(); g.ellipse(p.tx, p.ty + 4, r, r * 0.38, 0, 0, PI * 2); g.fill(); }
    for (i = 0; i < 10; i++) { var an = -PI * (0.1 + 0.8 * hs(i, p.sd)), r2 = 34 * q2, sg = i % 2 ? 1 : -1; T.push(p.tx + cos(an) * r2 * sg - 3, p.ty + sin(an) * r2 * 0.7, p.tx + cos(an) * r2 * sg + 3, p.ty + sin(an) * r2 * 0.7 - 2, p.tx + cos(an) * r2 * sg, p.ty + sin(an) * r2 * 0.7 + 5); }
    al(g, a); tri(g, T, CO.s); tri(g, burstT(p.tx, p.ty, 12, 6, 30 * q2, 0.5, 0), CO.l); }
  al(g, 1);
} });
function colossus(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'colossus', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(1.5).castPose(CO.l).sfx('swell'); c.fx('colossus_fist', { x: c.cx, y: c.cy, sz: big ? 1.25 : 1.05, dur: 1.1 }); c.at(0.28, function () { c.boom('quakeHit').shake(big ? 0.4 : 0.28).stop(0.05).light(c.cx, c.cy, 44, CO.l, 0.7, 0.3); }); },
    beat: function (c) {
      var o = c.o; c.fx('colossus_throw', { x: o[0], y: o[1] - 2, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, n: big ? 4 : 3, dur: 1.1, d: 0.32 });
      c.at(0.32, function () { c.sfx('swoosh'); }); c.at(0.72, function () { c.boom('slam').shake(big ? 0.42 : 0.3).stop(0.05).light(c.cx, c.cy, 44, CO.l, 0.7, 0.3); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 26 : 20, n: 7, c: CO.d, dur: 1.6 }); if (big) c.wash(CO.d, 0.08, 0.5); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CO.s, CO.l, CO.b], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45 }); }, 8); });
    } });
}
colossus('w_colossus', false); colossus('w_colossus_x', true);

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

function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }


var IN = { fur: '#8a7a6a', fdk: '#2a2420', fhi: '#c4b6a2', snout: '#e8b0a0', tusk: '#f4f0e8', blade: '#c8d0e0', bdk: '#262c40', skin: '#f0c69a', sdk: '#7a4a2a', pants: '#4a5a7a' };
function boar(g, s) {      // 앞(+x)을 보는 멧돼지 탈: 털 · 귀 · 퀭한 눈 · 코 · 엄니
  g.fillStyle = IN.fdk; poly(g, [[-7 * s, -5 * s], [-6 * s, -13 * s], [-2 * s, -6 * s]]); poly(g, [[-2 * s, -7 * s], [1 * s, -14 * s], [3 * s, -6 * s]]);
  g.fillStyle = IN.fdk; blob(g, 0, 0, 11 * s, 9 * s); g.fill(); g.fillStyle = IN.fur; blob(g, 0, 0, 9.6 * s, 7.8 * s); g.fill(); g.fillStyle = IN.fhi; blob(g, -2 * s, -4 * s, 5 * s, 2.4 * s); g.fill();
  g.fillStyle = IN.fdk; blob(g, 4 * s, -2 * s, 1.8 * s, 1.6 * s); g.fill(); g.fillStyle = W; g.fillRect(4 * s, -2.6 * s, 0.8 * s, 0.8 * s);
  g.fillStyle = IN.fdk; blob(g, 9 * s, 1.6 * s, 4.6 * s, 4 * s); g.fill(); g.fillStyle = IN.snout; blob(g, 9 * s, 1.6 * s, 3.8 * s, 3.2 * s); g.fill(); g.fillStyle = IN.fdk; g.fillRect(9.4 * s, 0.6 * s, 1.2 * s, 1.4 * s); g.fillRect(11.2 * s, 0.6 * s, 1.2 * s, 1.4 * s);
  g.fillStyle = IN.tusk; poly(g, [[5 * s, 4 * s], [11 * s, 8.6 * s], [6.4 * s, 5.8 * s]]);
}
function saw(g, s, a) {      // 톱날 칼 한 자루 (+x 로): 손잡이 · 이 빠진 날 (세 겹)
  var P = [[0, -1.8 * s]], i; for (i = 1; i <= 8; i++) P.push([i * 3 * s, (i % 2 ? -3.6 : -1.6) * s]); P.push([27 * s, 0], [0, 1.8 * s]);
  g.save(); g.rotate(a); g.fillStyle = IN.fdk; g.fillRect(-7 * s, -1.4 * s, 7 * s, 2.8 * s); g.save(); g.scale(1.06, 1.4); g.fillStyle = IN.bdk; poly(g, P); g.restore(); g.fillStyle = IN.blade; poly(g, P); g.fillStyle = W; g.fillRect(2 * s, -0.2 * s, 22 * s, 0.6 * s); g.restore();
}
function ino(g, s, c, sp) {      // 옆모습: 맨살의 윗몸 · 털 허리띠 · 바지 · 멧돼지 탈 · 엇갈린 (sp 면 앞뒤로 벌린) 쌍검
  g.fillStyle = IN.fdk; poly(g, [[-5 * s, 2 * s], [0, 2 * s], [-4 * s, 14 * s], [-9 * s, 14 * s]]); poly(g, [[0, 2 * s], [5 * s, 2 * s], [10 * s, 13 * s - c * 3 * s], [5 * s, 14 * s]]);
  g.fillStyle = IN.pants; poly(g, [[-4.2 * s, 2.8 * s], [-0.8 * s, 2.8 * s], [-4.6 * s, 13.2 * s], [-8 * s, 13.2 * s]]); poly(g, [[0.8 * s, 2.8 * s], [4.2 * s, 2.8 * s], [9 * s, 12.4 * s - c * 3 * s], [5.6 * s, 13.2 * s]]);
  g.save(); g.rotate(c * 0.35);
  g.fillStyle = IN.sdk; blob(g, 0, -6 * s, 7 * s, 9.4 * s); g.fill(); g.fillStyle = IN.skin; blob(g, 0, -6 * s, 5.8 * s, 8.2 * s); g.fill(); g.fillStyle = '#ffe0bc'; blob(g, 2 * s, -9 * s, 2.4 * s, 3 * s); g.fill(); g.fillStyle = IN.sdk; g.fillRect(0.6 * s, -6 * s, 4 * s, 0.6 * s);
  g.fillStyle = IN.fdk; g.fillRect(-6.4 * s, -0.4 * s, 12.8 * s, 3.4 * s); g.fillStyle = IN.fur; g.fillRect(-5.8 * s, 0.2 * s, 11.6 * s, 2.2 * s);
  g.save(); g.translate(2 * s, -19 * s); boar(g, s * 0.85); g.restore();
  band(g, [[-1 * s, -11 * s], [5 * s, -7 * s], [9 * s, -8 * s]], 1.6 * s, 1.4 * s, IN.sdk, IN.skin, 0, g.globalAlpha); band(g, [[2 * s, -11 * s], [7 * s, -9 * s], [10 * s, -11 * s]], 1.6 * s, 1.4 * s, IN.sdk, IN.skin, 0, g.globalAlpha);
  g.save(); g.translate(9 * s, -9 * s); saw(g, s, sp ? -0.15 : -0.75); saw(g, s, sp ? PI + 0.5 : 0.55); g.restore();
  g.restore();
}
function jag(g, L, w, sd) {      // 들쭉날쭉한 칼자국 하나: 검은 테 · 날빛 · 흰 심
  [[IN.bdk, 1.7], [IN.blade, 1], [W, 0.35]].forEach(function (k) { var n = 12, i, m = k[1]; g.fillStyle = k[0]; g.beginPath();
    for (i = 0; i <= n; i++) g.lineTo(-L + 2 * L * i / n, -w * m * sin(PI * i / n) - (i % 2 ? w * 0.6 * m * sin(PI * i / n) : 0));
    for (i = n; i >= 0; i--) g.lineTo(-L + 2 * L * i / n, w * m * sin(PI * i / n) + (i % 2 ? 0 : w * 0.6 * m * sin(PI * i / n)));
    g.closePath(); g.fill(); });
}
X.kind('ino_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, run = out(u01((f - 0.18) / 0.2)), px = L * run, crouch = f < 0.18 ? 1 : f < 0.38 ? 0.6 : 0, fa = 1 - u01((f - 0.56) / 0.1), s = p.big ? 1.45 : 1.3, k, j;
  frame(g, x, y - 4, p.a, function () {
    for (j = 0; j < 3; j++) { var e = out(u01((f - 0.55 - j * 0.07) / 0.1)), a2 = f < 0.88 ? 1 : (1 - f) / 0.12; if (e <= 0) continue;      // 마지막: 줄 위의 X 자 셋 = 칼자국 여섯
      var cx = L * (0.22 + j * 0.33); for (k = -1; k <= 1; k += 2) { g.save(); g.globalAlpha = a2; g.translate(cx, 0); g.rotate(k * 0.8); g.scale(e, 1); jag(g, p.big ? 30 : 25, p.big ? 3.6 : 3, j); g.restore(); } }
    if (f > 0.18 && f < 0.4) for (k = 2; k >= 1; k--) { g.globalAlpha = 0.25 / k; g.save(); g.translate(px - k * 16, -10); if (Math.abs(p.a) > PI / 2) g.scale(1, -1); ino(g, s, crouch, 1); g.restore(); }      // 뛰어드는 잔상
    g.globalAlpha = fa; g.save(); g.translate(px, -10 + (V.calmN || f > 0.18 ? 0 : sin(f * 90))); if (Math.abs(p.a) > PI / 2) g.scale(1, -1); ino(g, s, crouch, f > 0.18 && f < 0.4); g.restore();
  });
  g.globalAlpha = 1;
} });
function inosuke(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanjiru', own: 1,
    cast: function (c) { cast0(c, IN.fur, 'back', 0.2, 4); c.sfx('charge'); c.fx('ino_run', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.7 }); },
    beat: function (c) {
      c.boom('slash').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, IN.blade, 0.4, 0.22);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [IN.blade, W, IN.fur], 4, { spd: 90, up: 18, life: 0.35, size: 2 }); }, 6);
      [0.94, 1.06, 1.18].forEach(function (d, j) { c.at(d, function () { c.sfx('slash'); if (j === 2) c.shake(big ? 0.4 : 0.3).stop(0.07).flash(W, 0.15); }); });
    } });
}
inosuke('w_tanjiru', false); inosuke('w_tanjiru_x', true);


var SH = { wis: '#b88aff', wdk: '#3a1a6a', whi: '#f4ecff', bfly: '#c89cff', pink: '#ff9ad8', leaf: '#5aa84a', tip: '#f4f8ff' };
function bfly(g, s, fl, rim, mid, hi) {      // 비스듬한 둥근 날개 넷의 나비: 테 · 날개빛 · 바깥쪽 밝은 무늬, 가운데 검은 몸과 더듬이
  var k = 0.3 + 0.7 * Math.abs(cos(fl)), W4 = [[5.8, -3.6, 5.8, 3.6, -0.55], [3.9, 3.8, 3.6, 2.5, 0.6]];
  g.save(); g.scale(k, 1);
  [[rim, 1.25, 0], [mid, 1, 0], [hi, 0.42, 0.45]].forEach(function (L) { g.fillStyle = L[0]; W4.forEach(function (w) { [-1, 1].forEach(function (d) { g.beginPath(); g.ellipse(d * w[0] * s * (1 + L[2] * 0.3), w[1] * s, w[2] * s * L[1], w[3] * s * L[1], d * w[4], 0, PI * 2); g.fill(); }); }); });
  g.restore(); g.fillStyle = rim; blob(g, 0, 0.6 * s, 1.1 * s, 5.4 * s); g.fill(); g.fillRect(-2.6 * s, -8.4 * s, 0.7 * s, 3.4 * s); g.fillRect(1.9 * s, -8.4 * s, 0.7 * s, 3.4 * s);
}
X.kind('shino_swarm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.12), i, n = p.lean ? 10 : p.n, gx = x + p.s * 14, gy = y - 26, G = out(u01((f - 0.5) / 0.22)), hit = u01((f - 0.76) / 0.14), sc = u01((f - 0.8) / 0.2), B = (p.big ? 3.4 : 3) * 1;
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var hx = x + (i - 3) * 20, hy = y - 74, len = 14 + hs(i + 6, p.sd) * 10, k;      // 위에서 늘어진 등꽃
    g.globalAlpha = a; g.fillStyle = SH.leaf; g.fillRect(hx - 0.6, hy - 6, 1.2, 6); for (k = 0; k < 5; k++) { g.fillStyle = k % 2 ? SH.wis : SH.whi; blob(g, hx, hy + k * len / 5, 3.4 - k * 0.45, 2.6 - k * 0.3); g.fill(); } }
  if (G > 0) { g.globalAlpha = a * G * (1 - sc) * 0.4; g.save(); g.translate(gx, gy); bfly(g, B, 0, SH.wdk, SH.wis, SH.pink); g.restore(); }      // 모여서 된 큰 나비의 그림자
  for (i = 0; i < n; i++) {
    var u = hs(i, p.sd), sz = 0.38 + hs(i + 1, p.sd) * 0.5, an = u * PI * 2 + f * (3 + u * 2), r = 22 + hs(i + 5, p.sd) * 26, e = out(u01(f / 0.2)),
      sx = x + cos(an) * r * e + p.s * 16, sy = y - 12 + sin(an) * r * 0.55 * e, w = i % 4, wa = hs(i + 7, p.sd) * PI * 2, wr = Math.sqrt(hs(i + 9, p.sd)) * 0.85,      // 큰 나비의 날개 넷 안에 자리를 나눠 앉는다
      tx = gx + ((w % 2 ? 1 : -1) * (w < 2 ? 5.4 : 3.6) + cos(wa) * wr * (w < 2 ? 5.2 : 3.4)) * B, ty = gy + ((w < 2 ? -3.6 : 3.4) + sin(wa) * wr * (w < 2 ? 4.6 : 3)) * B,
      bx = sx + (tx - sx) * G, by = sy + (ty - sy) * G;
    if (sc > 0) { bx += cos(an) * sc * 60; by += sin(an) * sc * 40 - sc * 20; }
    g.globalAlpha = a * (1 - sc); g.save(); g.translate(bx, by); bfly(g, sz, V.calmN ? 0 : f * 26 + i, SH.wdk, i % 3 ? SH.bfly : SH.pink, SH.whi); g.restore();
  }
  if (hit > 0 && hit < 1) {      // 바늘 같은 찌르기 하나
    var d = p.s, L0 = -100 + 230 * out(hit);
    g.globalAlpha = (1 - hit * 0.6) * 0.45; g.fillStyle = SH.wis; g.save(); g.translate(gx - d * 90, gy); g.scale(d, 1); lens(g, 0, L0 + 100, 5); g.fill(); g.restore();
    g.globalAlpha = 1 - hit * 0.5; g.save(); g.translate(gx - d * 90, gy); g.scale(d, 1); g.fillStyle = SH.wdk; g.fillRect(0, -1.2, L0 + 90, 2.4); g.fillStyle = SH.tip; g.fillRect(4, -0.5, L0 + 86, 1); poly(g, [[L0 + 90, -1.6], [L0 + 104, 0], [L0 + 90, 1.6]]); g.restore();
    g.globalAlpha = (1 - hit); g.fillStyle = W; blob(g, gx, gy, 6 + hit * 20, 6 + hit * 20); g.fill();
  }
  g.globalAlpha = 1;
} });
function shinobu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'huatuo', own: 1,
    cast: function (c) { cast0(c, SH.wis, 'sink', 0.3, 2); c.sfx('magic'); },
    beat: function (c) {
      c.fx('shino_swarm', { x: c.ux, y: c.uy, s: c.s0, n: big ? 30 : 24, big: big, lean: c.lite, dur: 1.8 });
      c.boom('poison').light(c.ux, c.uy, big ? 40 : 32, SH.wis, 0.6, 0.4); c.wash(SH.wdk, 0.06, 0.6);
      c.at(1.37, function () { c.sfx('crit').shake(big ? 0.3 : 0.22).stop(0.06).flash(SH.whi, 0.18); c.hits(function (x, y) { c.burst(x, y - 0.4, [SH.wis, SH.whi, SH.pink], 3, { spd: 30, up: 20, life: 0.6, size: 2 }); }, 6); });
    } });
}
shinobu('w_huatuo', false); shinobu('w_huatuo_x', true);


var KS = { sea: '#3a9ae8', deep: '#0f3466', mid: '#2a6ab8', hi: '#d8f6ff', belly: '#d4f0ff', tooth: '#ffffff', foam: '#eef9ff', gum: '#c84a6a' };
function shark(g, s, jaw) {      // 앞(+x)을 보는 상어: 꼬리 · 등과 가슴지느러미 · 굽은 몸 (테 · 등빛 · 배) · 벌린 입 안과 이빨 · 눈 · 아가미
  var J = jaw * 7 * s;
  g.fillStyle = KS.deep; poly(g, [[-22 * s, 0], [-31 * s, -10 * s], [-27 * s, 0], [-31 * s, 9 * s]]); poly(g, [[-6 * s, -6 * s], [0, -16 * s], [5 * s, -5 * s]]); poly(g, [[-2 * s, 5 * s], [4 * s, 12 * s], [6 * s, 4 * s]]);
  g.fillStyle = KS.deep; g.beginPath(); g.moveTo(-25 * s, 0); g.quadraticCurveTo(-6 * s, -10 * s, 12 * s, -6 * s); g.quadraticCurveTo(20 * s, -4 * s - J, 22 * s, -2 * s - J); g.lineTo(6 * s, 0); g.lineTo(21 * s, 3 * s + J); g.quadraticCurveTo(14 * s, 7 * s + J * 0.6, -6 * s, 8 * s); g.quadraticCurveTo(-18 * s, 5 * s, -25 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.sea; g.beginPath(); g.moveTo(-23 * s, 0); g.quadraticCurveTo(-6 * s, -8.6 * s, 12 * s, -4.8 * s); g.quadraticCurveTo(18 * s, -3 * s - J, 20 * s, -2 * s - J); g.lineTo(7 * s, 0); g.lineTo(19 * s, 2.6 * s + J); g.quadraticCurveTo(13 * s, 6 * s + J * 0.6, -6 * s, 6.6 * s); g.quadraticCurveTo(-18 * s, 4 * s, -23 * s, 0); g.closePath(); g.fill();
  g.fillStyle = KS.belly; g.beginPath(); g.moveTo(-18 * s, 2 * s); g.quadraticCurveTo(0, 8 * s, 14 * s, 3 * s + J * 0.7); g.quadraticCurveTo(0, 4 * s, -18 * s, 2 * s); g.fill(); g.fillStyle = KS.hi; blob(g, -4 * s, -5 * s, 9 * s, 1.4 * s); g.fill();
  if (jaw > 0.1) { g.fillStyle = KS.gum; poly(g, [[7 * s, 0], [19 * s, -1.6 * s - J], [18 * s, 2 * s + J]]); }
  g.fillStyle = KS.tooth; for (var i = 0; i < 5; i++) { var u = i / 4; poly(g, [[(9 + u * 9) * s, (-0.6 - u * 1.4) * s - J * u], [(10 + u * 9) * s, (1.2 - u) * s - J * u], [(11 + u * 9) * s, (-0.6 - u * 1.4) * s - J * u]]); poly(g, [[(9 + u * 9) * s, (1 + u * 1.6) * s + J * u], [(10 + u * 9) * s, (-0.6 + u) * s + J * u], [(11 + u * 9) * s, (1 + u * 1.6) * s + J * u]]); }
  g.fillStyle = K; blob(g, 10 * s, -4.4 * s, 1.2 * s, 1.2 * s); g.fill(); g.fillStyle = KS.deep; for (i = 0; i < 3; i++) g.fillRect((1 + i * 2) * s, -3 * s, 0.7 * s, 4 * s);
}
X.kind('kisa_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물기둥에서 솟구쳐 줄을 따라 내려앉는 상어 (화면 좌표로 그려 배가 늘 아래)
  var c = cos(p.a), sn = sin(p.a), Sx = x + c * 12, Sy = y + sn * 12, Ex = x + c * p.len, Ey = y + sn * p.len, pil = out(u01(f / 0.18)) * (1 - u01((f - 0.55) / 0.3)), t = u01((f - 0.12) / 0.62), H = V.cam ? Math.min(34, Math.max(6, y - V.cam.y - 46)) : 30, i;
  if (pil > 0) { var ph = 50 * pil; g.globalAlpha = 0.9; [[KS.deep, 11], [KS.mid, 9], [KS.sea, 6.4], [KS.hi, 2]].forEach(function (k) { g.fillStyle = k[0]; g.beginPath(); g.moveTo(Sx - k[1], Sy + 4); for (i = 0; i <= 6; i++) g.lineTo(Sx - k[1] + sin(i + f * 20) * 1.6, Sy + 4 - ph * i / 6); for (i = 6; i >= 0; i--) g.lineTo(Sx + k[1] + sin(i * 1.3 + f * 20) * 1.6, Sy + 4 - ph * i / 6); g.closePath(); g.fill(); });      // 물기둥
    g.fillStyle = KS.foam; for (i = 0; i < 5; i++) { blob(g, Sx + (i - 2) * 6, Sy + 4 - ph + sin(i * 2 + f * 30) * 2, 4, 3); g.fill(); } }
  if (t > 0 && t < 1) { var n = p.n, k;
    for (k = n - 1; k >= 0; k--) { var tk = u01(t - k * 0.12), px = Sx + (Ex - Sx + c * 30) * tk, py = Sy - 8 + (Ey - Sy + sn * 30) * tk - sin(PI * tk) * H, vx = (Ex - Sx + c * 30), vy = (Ey - Sy + sn * 30) - PI * cos(PI * tk) * H * 0.6;
      if (tk <= 0) continue; g.globalAlpha = 1 - u01((tk - 0.85) / 0.15); g.save(); g.translate(px, py); g.rotate(Math.atan2(vy, vx)); if (vx < 0) g.scale(1, -1); shark(g, (p.big ? 1.85 : 1.6) * (1 - k * 0.3), V.calmN ? 0.6 : (tk < 0.62 ? 1 : 0.15)); g.restore();
      g.globalAlpha = 0.5 * (1 - tk); g.fillStyle = KS.foam; for (i = 1; i < 4; i++) { blob(g, px - vx * 0.08 * i, py - vy * 0.08 * i + 6, 4 - i * 0.6, 3 - i * 0.5); g.fill(); } } }
  g.globalAlpha = 1;
} });
function kisame(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kisame', own: 1,
    cast: function (c) { cast0(c, KS.sea, 'back', S.beats[0], 3); c.sfx('water'); },
    beat: function (c, i, last) {
      c.fx('kisa_leap', { x: c.o[0], y: c.o[1], a: c.a0, len: Lt, n: big && last ? 3 : 1, big: big || last, dur: 1.1 });
      c.at(0.25, function () { c.boom('water').shake(last ? (big ? 0.4 : 0.3) : 0.2).light(c.cx, c.cy, 34, KS.sea, 0.6, 0.2);
        c.hits(function (x, y) { c.burst(x, y - 0.3, [KS.sea, KS.foam, KS.deep], last ? 6 : 4, { spd: 70, up: 40, life: 0.5, grav: 120, size: 2 }); }, 6); });
      if (last) c.at(0.75, function () { c.sfx('water'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y + 0.2, r0: 4, r: 20, w: 3, c: KS.foam, dur: 0.4 }); }, 4); });
    } });
}
kisame('w_kisame', false); kisame('w_kisame_x', true);


var NJ = { chak: '#8ad8ff', cdk: '#1a4a8a', chi: '#f0fcff', robe: '#f4f0e8', skin: '#f2d6b0', line: '#3a6ab8' };
X.kind('neji_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = f < 0.6 ? 1 : (1 - f) / 0.4, R = (p.big ? 34 : 28) * e, i, sp = V.calmN ? 0 : f * 16;
  g.globalAlpha = a * 0.3; g.fillStyle = NJ.chak; blob(g, x, y - 8, R, R * 0.8); g.fill();
  for (i = 0; i < 4; i++) { var P = [], k; for (k = 0; k <= 10; k++) { var an = sp + i * PI / 2 + k * 0.28; P.push([x + cos(an) * R * (0.4 + k * 0.06), y - 8 + sin(an) * R * 0.8 * (0.4 + k * 0.06)]); } band(g, P, 0.6, 2.8, NJ.cdk, NJ.chak, NJ.chi, a); }      // 도는 차크라
  g.globalAlpha = 1;
} });
X.kind('neji_trigram', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = X.env(f, 0.05, 0.2), R = (p.big ? 46 : 38) * e, i, k;
  band(g, ring(x, y + 2, R, R * 0.45, 16), 1.4, 1.4, NJ.cdk, NJ.chak, 0, a); band(g, ring(x, y + 2, R * 0.55, R * 0.25, 16), 1, 1, NJ.cdk, NJ.chak, 0, a);
  for (i = 0; i < 8; i++) { var an = i * PI / 4; g.globalAlpha = a; g.fillStyle = NJ.line; for (k = 0; k < 3; k++) { var rr = R * (0.62 + k * 0.1); frame(g, x + cos(an) * rr, y + 2 + sin(an) * rr * 0.45, an + PI / 2, function () { g.fillRect(-4, -0.6, (i + k) % 3 ? 8 : 3.4, 1.2); if (!((i + k) % 3)) g.fillRect(0.6, -0.6, 3.4, 1.2); }); } }      // 팔괘의 막대
  g.globalAlpha = 1;
} });
X.kind('neji_palms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, n = p.lean ? 4 : p.n;
  for (i = 0; i < n; i++) { var q = u01((f - i * 0.5 / n) / 0.2); if (q <= 0 || q >= 1) continue; var px = t[0] + (hs(i, p.sd) - 0.5) * 18, py = t[1] - 10 + (hs(i + 3, p.sd) - 0.5) * 16;
    g.globalAlpha = a * (1 - q) * 0.5; g.fillStyle = NJ.chak; blob(g, px, py, 7, 6); g.fill(); g.globalAlpha = a * (1 - q); g.fillStyle = NJ.cdk; blob(g, px, py, 4.4, 4.8); g.fill(); g.fillStyle = NJ.skin; blob(g, px, py, 3.4, 3.8); g.fill(); g.fillStyle = NJ.skin; [-2.4, -0.8, 0.8, 2.4].forEach(function (fx) { g.fillRect(px + fx - 0.5, py - 7.4, 1, 3.4); }); }      // 손바닥 자국
  g.globalAlpha = 1;
} });
function neji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'neji', own: 1,
    cast: function (c) { cast0(c, NJ.chak, 'spin', B[0] + 0.1, 3); c.sfx('whirl'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (i === 0) { c.fx('neji_dome', { x: c.o[0], y: c.o[1], big: big, dur: B[1] - B[0] + 0.1 }); c.fx('neji_trigram', { x: c.o[0], y: c.o[1], big: big, dur: B[3] - B[0] + 0.5 }); c.light(c.o[0], c.o[1], 32, NJ.chak, 0.6, 0.4); return; }
      if (i === 1) c.fx('neji_palms', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, n: big ? 16 : 9, lean: c.lite, dur: B[3] - B[1] + 0.4 });
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.sfx(last ? 'shieldSlam' : 'punch').light(T.x, T.y, last ? 36 : 22, NJ.chak, last ? 0.75 : 0.45, 0.15);
      c.burst(T.x, T.y - 0.3, [NJ.chak, NJ.chi, NJ.cdk], last ? 8 : 3, { spd: last ? 110 : 60, up: 14, life: 0.35, size: 2 });
      if (last) c.shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05);
    } });
}
neji('w_neji', false); neji('w_neji_x', true);

var TS = { slug: '#f4f8ff', sdk: '#4a6aa8', stripe: '#5aa8e8', heal: '#7aeea0', hdk: '#1a6a3a', hhi: '#e4ffe8', mark: '#a24ad8', mdk: '#3a1050', rock: '#8a7a64', rdk: '#3a3024', rhi: '#c4b49a' };
function slug(g, s) {      // 옆모습의 민달팽이 (옅게 뒤에): 낮고 긴 몸 · 등의 안장 · 긴 눈자루 둘
  g.fillStyle = TS.sdk; g.beginPath(); g.moveTo(-17 * s, 5 * s); g.quadraticCurveTo(-2 * s, 7 * s, 12 * s, 5 * s); g.quadraticCurveTo(15 * s, -2 * s, 11 * s, -8 * s); g.quadraticCurveTo(5 * s, -11 * s, 2 * s, -6 * s); g.quadraticCurveTo(-8 * s, -7 * s, -17 * s, 5 * s); g.fill();
  g.fillStyle = TS.slug; g.beginPath(); g.moveTo(-15 * s, 4.4 * s); g.quadraticCurveTo(-2 * s, 6 * s, 11 * s, 4.4 * s); g.quadraticCurveTo(13.6 * s, -2 * s, 10 * s, -7 * s); g.quadraticCurveTo(5 * s, -9.6 * s, 2 * s, -5 * s); g.quadraticCurveTo(-8 * s, -6 * s, -15 * s, 4.4 * s); g.fill();
  g.fillStyle = TS.stripe; blob(g, -2 * s, -3 * s, 6 * s, 1.8 * s); g.fill(); g.fillRect(-11 * s, 1 * s, 18 * s, 1 * s); g.fillStyle = TS.sdk; g.fillRect(8 * s, -14 * s, 1 * s, 7 * s); g.fillRect(11 * s, -13 * s, 1 * s, 6 * s);
}
X.kind('tsu_heal', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), m = out(u01(f / 0.2)), st = u01((f - 0.24) / 0.16), w = u01((f - 0.56) / 0.4), i, k, s = p.s, R = p.big ? 74 : 64;
  g.globalAlpha = a * 0.28 * m; g.save(); g.translate(x - s * 20, y - 6); if (s < 0) g.scale(-1, 1); slug(g, 2.4); g.restore();      // 옅게 뒤에 선 민달팽이
  if (f < 0.6) { var mx = x, my = y - 30 - 4 * m, ma = a * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.15);      // 이마의 마름모와 번지는 무늬 (글자 아님)
    g.globalAlpha = ma * 0.35; g.fillStyle = TS.mark; blob(g, mx, my, 14 * m, 14 * m); g.fill();
    g.globalAlpha = ma; g.strokeStyle = TS.mdk; g.lineWidth = 1.6; for (i = 0; i < 6; i++) { var an = i * PI / 3 + 0.5; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + cos(an) * 14 * m + sin(an) * 8, my + sin(an) * 14 * m - cos(an) * 8, mx + cos(an) * 26 * m, my + sin(an) * 26 * m); g.stroke(); }
    g.fillStyle = TS.mdk; poly(g, [[mx, my - 9 * m], [mx + 6 * m, my], [mx, my + 9 * m], [mx - 6 * m, my]]); g.fillStyle = TS.mark; poly(g, [[mx, my - 7 * m], [mx + 4.4 * m, my], [mx, my + 7 * m], [mx - 4.4 * m, my]]); g.fillStyle = W; poly(g, [[mx, my - 4 * m], [mx + 1.6 * m, my - 1 * m], [mx, my + 1 * m]]); }
  if (st > 0 && w < 0.6) { for (i = 0; i < (p.lean ? 5 : 9); i++) { var an2 = i * PI * 2 / (p.lean ? 5 : 9) + 0.3, d = 20 + 10 * out(st), up = sin(PI * Math.min(1, st * 1.4)) * 0.9;      // 뒤집혀 솟는 땅 조각
      g.globalAlpha = a * (1 - u01((w - 0.3) / 0.3)); g.save(); g.translate(x + cos(an2) * d, y + 4 + sin(an2) * d * 0.5 - up * 10); g.rotate(cos(an2) * up * 0.9); g.scale(1, 0.4 + up * 0.8);
      g.fillStyle = TS.rdk; poly(g, [[-9, -6], [9, -7], [10, 6], [-8, 7]]); g.fillStyle = TS.rock; poly(g, [[-7.6, -4.6], [7.6, -5.6], [8.6, 4.6], [-6.6, 5.6]]); g.fillStyle = TS.rhi; g.fillRect(-6, -4.4, 12, 1.6); g.restore(); }
    g.globalAlpha = a * (1 - st); g.strokeStyle = TS.rhi; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 10 + 40 * st, (10 + 40 * st) * 0.45, 0, 0, PI * 2); g.stroke(); }
  if (w > 0) for (k = 0; k < 3; k++) { var q = u01(w * 1.3 - k * 0.15); if (q <= 0 || q >= 1) continue; var r = 10 + R * out(q);      // 초록빛 치유의 물결
    g.globalAlpha = a * (1 - q) * 0.35; g.fillStyle = TS.heal; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.5, 0, 0, PI * 2); g.fill();
    g.globalAlpha = a * (1 - q); g.strokeStyle = TS.hdk; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.5, 0, 0, PI * 2); g.stroke(); g.strokeStyle = TS.hhi; g.lineWidth = 1.6; g.stroke(); }
  if (w > 0 && !p.lean) for (i = 0; i < 12; i++) { var q2 = (w * 1.4 + hs(i, p.sd)) % 1, lx = x + (hs(i + 3, p.sd) - 0.5) * R * 1.6, ly = y + 6 - q2 * 46; g.globalAlpha = a * sin(PI * q2); g.fillStyle = i % 2 ? TS.heal : TS.hhi; g.fillRect(lx - 3, ly - 0.8, 6, 1.6); g.fillRect(lx - 0.8, ly - 3, 1.6, 6); }
  g.globalAlpha = 1;
} });
function tsunade(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tsunade', own: 1,
    cast: function (c) { cast0(c, TS.heal, 'rise', 0.3, 3); c.sfx('magic'); },
    beat: function (c) {
      var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); var sd = en ? (ex / en < c.ux ? -1 : 1) : c.s0;      // 제 몸에 거는 기술이라 적이 많은 쪽을 본다
      c.fx('tsu_heal', { x: c.ux, y: c.uy, s: sd, big: big, lean: c.lite, dur: 1.8 });
      c.at(0.42, function () { if (!c.calm) c.pose('hop', 0.2, 5); c.boom('quakeHit').shake(big ? 0.36 : 0.28).stop(0.06); c.burst(c.ux, c.uy, [TS.rock, TS.rdk, TS.rhi], 10, { spd: 60, up: 60, life: 0.5, grav: 160, size: 2 }); });
      c.at(1.0, function () { c.boom('heal').light(c.ux, c.uy, big ? 48 : 40, TS.heal, 0.7, 0.5); c.who(true, function (x, y) { c.burst(x, y - 0.4, [TS.heal, W], 3, { spd: 14, up: 26, life: 0.5, size: 2 }); }, 8); });
      c.at(1.3, function () { c.sfx('shieldUp'); });
    } });
}
tsunade('w_tsunade', false); tsunade('w_tsunade_x', true);


var JR = { toad: '#d8783a', tdk: '#4a2010', thi: '#f4b878', belly: '#f4e0b8', eye: '#ffe24a', wart: '#a8501a', smoke: '#f4f0e8' };
function toad(g, s, mouth) {      // 앞에서 본 큰 두꺼비: 둥근 몸 · 큰 눈 둘 · 넓은 입 · 다리 · 사마귀
  g.fillStyle = JR.tdk; blob(g, -14 * s, 8 * s, 7 * s, 4 * s); g.fill(); blob(g, 14 * s, 8 * s, 7 * s, 4 * s); g.fill();
  g.fillStyle = JR.tdk; blob(g, 0, 0, 18 * s, 13 * s); g.fill(); g.fillStyle = JR.toad; blob(g, 0, 0, 16.6 * s, 11.6 * s); g.fill(); g.fillStyle = JR.belly; blob(g, 0, 5 * s, 10 * s, 5.6 * s); g.fill();
  [-1, 1].forEach(function (k) { g.fillStyle = JR.tdk; blob(g, k * 8 * s, -11 * s, 5 * s, 4.6 * s); g.fill(); g.fillStyle = JR.eye; blob(g, k * 8 * s, -11 * s, 3.8 * s, 3.4 * s); g.fill(); g.fillStyle = K; g.fillRect((k * 8 - 0.6) * s, -13.6 * s, 1.2 * s, 5 * s); });
  g.fillStyle = JR.tdk; g.fillRect(-10 * s, -2 * s - mouth, 20 * s, 1.4 * s + mouth * 2); g.fillStyle = JR.wart; [[-11, -4], [10, -3], [-6, 2], [12, 3]].forEach(function (w) { blob(g, w[0] * s, w[1] * s, 1.4 * s, 1.2 * s); g.fill(); });
}
X.kind('jira_toad', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var land = out(u01(f / 0.28)), h = 120 * (1 - land), sq = u01((f - 0.28) / 0.2), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  g.globalAlpha = a; g.save(); g.translate(x, y - 10 - h); g.scale(1 + 0.18 * sin(PI * sq), 1 - 0.16 * sin(PI * sq)); toad(g, p.big ? 1.6 : 1.3, f > 0.4 && f < 0.6 ? 2 : 0); g.restore();
  if (sq > 0) { g.globalAlpha = a * (1 - sq) * 0.8; g.fillStyle = JR.smoke; blob(g, x - 24, y + 2, 12 * sq + 4, 5); g.fill(); blob(g, x + 24, y + 2, 12 * sq + 4, 5); g.fill(); }
  g.globalAlpha = 1;
} });
function jiraiya(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jiraiya', own: 1,
    cast: function (c) { cast0(c, JR.toad, 'sink', 0.3, 3); c.sfx('spawn'); },
    mark: function (c, e) { c.fx('shadow', { x: c.cx, y: c.cy, r: big ? 26 : 20, dur: e.dur + 0.1 }); c.fx('jira_toad', { x: c.cx, y: c.cy, big: big, d: max(0, e.dur - 0.28 * 1.4), dur: 1.4 }); },
    beat: function (c) {
      c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(c.cx, c.cy, big ? 42 : 34, JR.thi, 0.7, 0.3);
      c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 30 : 24, n: 7, c: JR.thi, dur: 2 }); c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 8, r: big ? 36 : 28, w: 3, c: JR.smoke, dur: 0.5 });
      c.burst(c.cx, c.cy, ['#8a7a5a', JR.smoke, JR.toad], big ? 12 : 9, { spd: 60, up: 50, life: 0.55, grav: 150, size: 2 });
      if (big) c.at(0.2, function () { c.sfx('shout'); });
    } });
}
jiraiya('w_jiraiya', false); jiraiya('w_jiraiya_x', true);


var CL = { cover: '#4a1e5e', cdk: '#14081c', chi: '#8a5aa8', gold: '#e8c060', page: '#f4ecd8', pdk: '#8a7a5a', glow: '#c8a0ff', dark: '#2a1040',
  fire: ['#ff5a1a', '#ffd24a'], fish: ['#1a8a8a', '#7ae8e0'], iron: ['#5a6070', '#e8ecf4'], light: ['#ffd24a', '#fffbe0'] };
function book(g, s, open, turn) {      // 펼친 책: 표지 · 양쪽 책장 · 줄 (글자 없음) · 넘어가는 한 장
  var w = 34 * s * open, h = 50 * s, i;
  g.fillStyle = CL.cdk; poly(g, [[-w - 3 * s, -h / 2 - 2 * s], [0, -h / 2 + 3 * s], [w + 3 * s, -h / 2 - 2 * s], [w + 3 * s, h / 2 + 3 * s], [0, h / 2 + 7 * s], [-w - 3 * s, h / 2 + 3 * s]]);
  g.fillStyle = CL.cover; poly(g, [[-w - 2 * s, -h / 2 - 1 * s], [0, -h / 2 + 4 * s], [w + 2 * s, -h / 2 - 1 * s], [w + 2 * s, h / 2 + 2 * s], [0, h / 2 + 6 * s], [-w - 2 * s, h / 2 + 2 * s]]); g.fillStyle = CL.gold; g.fillRect(-1 * s, -h / 2 + 4 * s, 2 * s, h + 2 * s);
  if (open < 0.15) return;
  [-1, 1].forEach(function (k) { g.fillStyle = CL.pdk; poly(g, [[0, -h / 2 + 3 * s], [k * w, -h / 2], [k * w, h / 2], [0, h / 2 + 4 * s]]); g.fillStyle = CL.page; poly(g, [[0, -h / 2 + 4 * s], [k * (w - 1.4 * s), -h / 2 + 1 * s], [k * (w - 1.4 * s), h / 2 - 1 * s], [0, h / 2 + 3 * s]]);
    g.fillStyle = CL.pdk; for (i = 0; i < 7; i++) g.fillRect(k > 0 ? 5 * s : -w + 4 * s, -h / 2 + 10 * s + i * 5.4 * s, w - 10 * s, 0.9 * s); });
  var tw = cos(turn * PI) * w; g.fillStyle = CL.pdk; poly(g, [[0, -h / 2 + 3 * s], [tw, -h / 2 - 4 * s * sin(turn * PI)], [tw, h / 2 - 4 * s * sin(turn * PI)], [0, h / 2 + 4 * s]]); g.fillStyle = W; poly(g, [[0, -h / 2 + 4 * s], [tw * 0.96, -h / 2 - 3 * s * sin(turn * PI)], [tw * 0.96, h / 2 - 5 * s * sin(turn * PI)], [0, h / 2 + 3 * s]]);
}
function power(g, k, s, t) {      // 책장에서 나온 능력 하나: 0 불꽃 · 1 물고기 · 2 쇠 칼날 · 3 빛살
  var C = [CL.fire, CL.fish, CL.iron, CL.light][k];
  if (k === 0) { [[C[0], 1], [C[1], 0.55]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); g.moveTo(10 * s * L[1], 0); g.quadraticCurveTo(0, -7 * s * L[1], -14 * s * L[1], -2 * s * sin(t * 20)); g.quadraticCurveTo(-4 * s * L[1], 0, -14 * s * L[1], 3 * s); g.quadraticCurveTo(0, 7 * s * L[1], 10 * s * L[1], 0); g.fill(); }); }
  else if (k === 1) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(10 * s, 0); g.quadraticCurveTo(2 * s, -7 * s, -8 * s, 0); g.quadraticCurveTo(2 * s, 7 * s, 10 * s, 0); g.fill(); poly(g, [[-7 * s, 0], [-14 * s, -6 * s + sin(t * 30) * 2 * s], [-13 * s, 6 * s + sin(t * 30) * 2 * s]]); g.fillStyle = C[1]; blob(g, 2 * s, -1.4 * s, 5 * s, 2 * s); g.fill(); g.fillStyle = K; g.fillRect(6 * s, -2 * s, 1.4 * s, 1.4 * s); }
  else if (k === 2) { g.fillStyle = K; poly(g, [[14 * s, 0], [-10 * s, -3.6 * s], [-12 * s, 0], [-10 * s, 3.6 * s]]); g.fillStyle = C[0]; poly(g, [[12 * s, 0], [-9 * s, -2.6 * s], [-10.6 * s, 0], [-9 * s, 2.6 * s]]); g.fillStyle = C[1]; poly(g, [[11 * s, -0.2 * s], [-8 * s, -1.6 * s], [-8 * s, -0.4 * s]]); }
  else { g.fillStyle = C[0]; for (var i = 0; i < 8; i++) frame(g, 0, 0, i * PI / 4 + t * 4, function () { lens(g, 2 * s, (i % 2 ? 7 : 12) * s, 1.6 * s); g.fill(); }); g.fillStyle = C[1]; blob(g, 0, 0, 4 * s, 4 * s); g.fill(); }
}
X.kind('chro_book', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.1), op = out(u01((f - 0.04) / 0.14)) * (1 - out(u01((f - 0.66) / 0.06))), bx = x + p.s * 22, by = y - 20, i, k, S = p.big ? 1.0 : 0.9, sh = u01((f - 0.7) / 0.25);
  g.globalAlpha = a * 0.3; g.fillStyle = CL.glow; blob(g, bx, by, 46 * S * Math.max(op, 0.3), 34 * S); g.fill();
  g.globalAlpha = a * (1 - u01((f - 0.8) / 0.2)); g.save(); g.translate(bx, by); book(g, S, op, V.calmN ? 0.5 : f < 0.5 ? (f * 7) % 1 : 0.5); g.restore();
  for (k = 0; k < 4; k++) { var q = u01((f - 0.16 - k * 0.045) / 0.15); if (q <= 0 || q >= 1) continue; var px = bx + (t[0] - bx) * out(q), py = by + (t[1] - 8 - by) * q - sin(PI * q) * 20;      // 튀어나와 날아가는 능력
    g.globalAlpha = 1; g.save(); g.translate(px, py); g.rotate(Math.atan2(t[1] - 8 - by - PI * cos(PI * q) * 20, t[0] - bx)); g.globalAlpha = 0.35; g.fillStyle = [CL.fire, CL.fish, CL.iron, CL.light][k][1]; blob(g, 0, 0, 16, 9); g.fill(); g.globalAlpha = 1; power(g, k, p.big ? 1.6 : 1.4, f); g.restore(); }
  if (sh > 0 && sh < 1 && !p.lean) for (i = 0; i < 12; i++) { var an = hs(i, p.sd) * PI * 2, d = out(sh) * (40 + hs(i + 3, p.sd) * 40);      // 닫힐 때 흩날리는 책장
    g.globalAlpha = 1 - sh; g.save(); g.translate(bx + cos(an) * d, by + sin(an) * d * 0.7 + sh * sh * 20); g.rotate(sh * 8 + i); g.fillStyle = CL.pdk; g.fillRect(-5, -3.6, 10, 7.2); g.fillStyle = CL.page; g.fillRect(-4.4, -3, 8.8, 6); g.restore(); }
  var e = u01((f - 0.7) / 0.3); if (e > 0 && e < 1) { g.globalAlpha = (1 - e) * 0.85; g.fillStyle = CL.dark; blob(g, t[0], t[1] - 9, 10 + e * 36, 8 + e * 24); g.fill(); g.fillStyle = CL.glow; for (i = 0; i < 8; i++) frame(g, t[0], t[1] - 9, i * PI / 4, function () { lens(g, 6, 12 + e * 40, 2); g.fill(); }); }      // 마지막 어둠
  g.globalAlpha = 1;
} });
function chrollo(sid, big) {
  var S = DS.SKILLS[sid], B = [0.5]; if (!S) return;      // 박자는 바탕의 것 그대로. 뒤에 읽히는 파일이 박자를 정하므로 걸 때 읽는다
  X.reg(sid, { tier: big ? 5 : 4, guest: 'chrollo', own: 1,
    cast: function (c) { B = DS.SKILLS[sid].beats || [0.5]; cast0(c, CL.glow, 'sink', B[0], 2); c.sfx('magic'); var T = tgt(c); c.fx('chro_book', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: B[0] / 0.3 + 0.2 }); [0, 1, 2, 3].forEach(function (k) { c.at(B[0] * (0.55 + k * 0.15), function () { c.sfx(['fire', 'water', 'sword', 'holy'][k]); }); }); },
    beat: function (c) {
      var T = tgt(c);
      c.boom('dark').shake(0.22).stop(0.05).light(T.x, T.y, 32, CL.glow, 0.6, 0.3);
      c.burst(T.x, T.y - 0.3, [CL.fire[0], CL.fish[1], CL.iron[1], CL.light[0]], 8, { spd: 80, up: 20, life: 0.45, size: 2 });
      c.at(B[0] * 1.55, function () { c.boom('dark').sfx('slam').shake(big ? 0.38 : 0.28).stop(0.07).flash(CL.glow, 0.18); if (!c.calm) c.ghost(0, 0, CL.glow, 0.3, 0.45); });
    } });
}
chrollo('w_chrollo', false); chrollo('w_chrollo_x', true);


var JS = { pink: '#ff8ac8', pdk: '#5a1440', phi: '#ffe0f0', arm: '#f4eef8', steel: '#b8c4d8', sdk: '#2e3648', shi: '#f4f8ff', rock: '#9a8a72', rdk: '#3a3024', rhi: '#c8b89c' };
function piece(g, kind, j, R) {      // 맞춰질 조각 하나: 0 = 둥근 방패의 쐐기 (테 · 쇠 · 가운데 돋을새김) · 1 = 둘레 땅의 부채꼴
  var a0 = j * PI / 3, a1 = a0 + PI / 3;
  function sec(r, r0) { g.beginPath(); g.arc(0, 0, r, a0, a1); if (r0) g.arc(0, 0, r0, a1, a0, true); else g.lineTo(0, 0); g.closePath(); g.fill(); }
  if (kind) { g.save(); g.scale(1, 0.45); g.fillStyle = JS.rdk; sec(R + 1.6); g.fillStyle = j % 2 ? JS.rock : '#ab9a80'; sec(R - 0.4); g.fillStyle = JS.rhi; sec(R - 0.4, R - 3); g.restore(); return; }
  g.fillStyle = JS.sdk; sec(R + 1.8); g.fillStyle = JS.steel; sec(R); g.fillStyle = JS.shi; sec(R - 1, R - 3.2); g.fillStyle = JS.sdk; sec(R * 0.36 + 1); g.fillStyle = JS.steel; sec(R * 0.36);
}
X.kind('jos_dora', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), ox = x, oy = y - 12, i, k, A = Math.atan2(t[1] - 14 - oy, t[0] - ox), D = Math.sqrt((t[0] - ox) * (t[0] - ox) + (t[1] - 14 - oy) * (t[1] - 14 - oy)), FS = p.big ? 1.7 : 1.5;
  if (f < 0.5) { g.globalAlpha = a * 0.4 * out(u01(f / 0.12)); g.fillStyle = JS.pink; blob(g, ox, oy, 16, 14); g.fill(); }
  if (f > 0.1 && f < 0.52) for (i = 0; i < (p.lean ? 4 : 9); i++) { var q = ((f - 0.1) * 8 + i / 9) % 1, z = ((i * 5) % 9 - 4) * 4;      // 큰 분홍 주먹의 잔상 연타
    frame(g, ox, oy, A, function () { g.globalAlpha = a * sin(PI * q) * 0.5; g.fillStyle = JS.pink; g.save(); g.translate(0, z * q); lens(g, 4, 4 + D * q, 6); g.fill(); g.restore();
      g.globalAlpha = a * sin(PI * q); g.save(); g.translate(D * q * 0.92, z * q); fist(g, FS, JS.arm, JS.pdk, g.globalAlpha, JS.pink); g.restore(); }); }
  var r = out(u01((f - 0.62) / 0.24)), fl = u01((f - 0.44) / 0.12) * (1 - r), done = u01((f - 0.86) / 0.14), R = p.big ? 34 : 30, SR = p.big ? 17 : 15;
  if (f > 0.44) {      // 깨진 땅과 방패가 거꾸로 날아와 맞춰진다
    for (k = 1; k >= 0; k--) for (i = 0; i < 6; i++) { var mid = (i + 0.5) * PI / 3, d = (1 - r) * (k ? 26 : 30) * (0.7 + hs(i + k * 6, p.sd) * 0.6) * u01((f - 0.44) / 0.1), rot = (1 - r) * (i % 2 ? 2.4 : -2.4),
        cx = k ? t[0] : t[0], cy = k ? t[1] + 2 : t[1] - 16;
      g.globalAlpha = a * (1 - done); g.save(); g.translate(cx + cos(mid) * d, cy + sin(mid) * d * (k ? 0.45 : 0.8) - fl * 6 * (k ? 1 : 0.5)); g.rotate(rot); piece(g, k, i, k ? R : SR); g.restore(); }
    if (r < 1) { g.globalAlpha = a * (1 - r); g.strokeStyle = JS.rdk; g.lineWidth = 1.4; for (i = 0; i < 6; i++) { var an = i * PI / 3; g.beginPath(); g.moveTo(t[0], t[1] + 2); g.lineTo(t[0] + cos(an) * R, t[1] + 2 + sin(an) * R * 0.45); g.stroke(); } }
    if (r >= 1) { g.globalAlpha = a * (1 - done); g.strokeStyle = JS.pink; g.lineWidth = 2; g.beginPath(); g.arc(t[0], t[1] - 16, SR + 3, 0, PI * 2); g.stroke(); g.beginPath(); g.ellipse(t[0], t[1] + 2, R + 3, (R + 3) * 0.45, 0, 0, PI * 2); g.stroke();
      g.fillStyle = W; for (i = 0; i < 4; i++) frame(g, t[0], t[1] - 16, i * PI / 2 + f * 3, function () { lens(g, SR + 2, SR + 10 + done * 16, 1.6); g.fill(); }); }
  }
  g.globalAlpha = 1;
} });
function josuke(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'josuke', own: 1,
    cast: function (c) { cast0(c, JS.pink, 'back', 0.3, 3); c.sfx('magic'); },
    beat: function (c) {
      var low = null, lv = 2, lx = c.ux, ly = c.uy;
      c.who(true, function (x, y, j, u) { if (u && u.mhp && u.hp / u.mhp < lv) { lv = u.hp / u.mhp; low = u; lx = x; ly = y; } }, 12);
      c.fx('jos_dora', { x: c.ux, y: c.uy, tid: low && low.id, lx: lx, ly: ly, big: big, lean: c.lite, dur: 1.8 });
      for (var i = 0; i < 6; i++) c.at(0.22 + i * 0.1, function () { c.sfx('punch'); if (!c.calm) c.lunge(); });
      c.at(0.8, function () { c.sfx('iceBreak').shake(0.2); });
      c.at(1.12, function () { c.sfx('shieldUp'); });
      c.at(1.5, function () { c.sfx('star').boom('heal').flash(JS.phi, 0.15).light(lx, ly, 40, JS.pink, 0.75, 0.4); c.who(true, function (x, y) { c.burst(x, y - 0.4, [JS.pink, JS.phi, JS.shi], 3, { spd: 16, up: 26, life: 0.5, size: 2 }); }, 8); });
    } });
}
josuke('w_josuke', false); josuke('w_josuke_x', true);


var PN = { silver: '#c9d2e4', sdk: '#262e40', shi: '#f4f8ff', mid: '#7e8aa6', blade: '#f0f4ff', gold: '#ffd24a', gdk: '#7a5410' };
function sarm(g, s, ext) {      // 어깨(0, 0)에서 +x 로 뻗은 은빛 갑옷 팔: 어깨받이 · 위팔 · 팔꿈치 · 아래팔 · 장갑 낀 손 (세 겹 명암)
  var e = 24 * s + ext, k, P;
  P = [[[2, -3.4], [15, -3], [15, 3], [2, 3.4]], [[15, -3], [e / s, -3.6], [e / s, 3.6], [15, 3]]];
  P.forEach(function (Q) { g.fillStyle = PN.sdk; poly(g, Q.map(function (v) { return [v[0] * s, v[1] * s * 1.3]; })); g.fillStyle = PN.mid; poly(g, Q.map(function (v) { return [v[0] * s, v[1] * s]; })); g.fillStyle = PN.silver; poly(g, Q.map(function (v) { return [v[0] * s, (v[1] < 0 ? v[1] : v[1] * 0.1 - 1) * s]; })); g.fillStyle = PN.shi; g.fillRect(Q[0][0] * s, (Q[0][1] + 0.8) * s, (Q[1][0] - Q[0][0]) * s, 0.9 * s); });
  for (k = 0; k < 3; k++) { g.fillStyle = PN.sdk; g.fillRect(e - (4 + k * 3.4) * s, -3.6 * s, 0.7 * s, 7.2 * s); }      // 아래팔 판의 이음
  g.fillStyle = PN.sdk; blob(g, 15 * s, 0, 4.2 * s, 4.2 * s); g.fill(); g.fillStyle = PN.silver; blob(g, 15 * s, 0, 3.2 * s, 3.2 * s); g.fill(); g.fillStyle = PN.shi; blob(g, 14 * s, -1.2 * s, 1.2 * s, 1 * s); g.fill();
  g.fillStyle = PN.sdk; blob(g, e + 3 * s, 0, 4.4 * s, 4 * s); g.fill(); g.fillStyle = PN.mid; blob(g, e + 3 * s, 0, 3.4 * s, 3 * s); g.fill(); g.fillStyle = PN.silver; blob(g, e + 2.6 * s, -1 * s, 2.4 * s, 1.6 * s); g.fill();
  g.fillStyle = PN.sdk; blob(g, 0, 0, 7.4 * s, 6.4 * s); g.fill(); g.fillStyle = PN.mid; blob(g, 0, 0, 6.2 * s, 5.2 * s); g.fill(); g.fillStyle = PN.silver; blob(g, -0.6 * s, -1.4 * s, 4.6 * s, 3 * s); g.fill(); g.fillStyle = PN.shi; blob(g, -1.6 * s, -2.8 * s, 2 * s, 1 * s); g.fill();
  return e + 5 * s;
}
function rapier(g, L, w) { g.fillStyle = PN.sdk; g.fillRect(0, -1.2 * w, L, 2.4 * w); g.fillStyle = PN.blade; g.fillRect(0, -0.5 * w, L - 1, 1 * w); poly(g, [[L - 2, -1.2 * w], [L + 6, 0], [L - 2, 1.2 * w]]); g.fillStyle = PN.gdk; g.beginPath(); g.arc(0, 0, 4.4 * w, -PI / 2, PI / 2); g.fill(); g.fillStyle = PN.gold; g.beginPath(); g.arc(0, 0, 3.4 * w, -PI / 2, PI / 2); g.fill(); }
X.kind('pol_chariot', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var ox = x - p.s * 4, oy = y - 16, A = aim(V, p, ox, oy - 2).a, a = X.env(f, 0.05, 0.12), s = p.big ? 1.35 : 1.25, i, n = p.lean ? 8 : p.n, back = u01((f - 0.56) / 0.08) * (1 - u01((f - 0.66) / 0.04)), fin = u01((f - 0.66) / 0.14), D = aim(V, p, ox, oy - 2).D, ext0 = out(u01(f / 0.12)) * 10 - back * 12;
  frame(g, ox, oy, A, function () {
    if (f > 0.12 && f < 0.58) for (i = 0; i < n; i++) { var q = ((f - 0.12) * 5 + i / n) % 1, sp = (hs(i, p.sd) - 0.5) * 1.1, L = max(16, D - 30) * (0.5 + 0.5 * sin(PI * q));      // 부채살로 찌른 잔상
      g.save(); g.rotate(sp); g.globalAlpha = a * sin(PI * q) * 0.3; var he = sarm(g, s, 6 + 10 * sin(PI * q)); g.globalAlpha = a * sin(PI * q) * 0.85; g.translate(he, 0); g.globalAlpha *= 0.5; g.fillStyle = PN.shi; lens(g, L * 0.3, L + 8, 1.8); g.fill(); g.globalAlpha *= 2; rapier(g, L, 0.75); g.restore(); }
    if (p.big && f > 0.12 && f < 0.58) for (i = -1; i <= 1; i += 2) { g.save(); g.rotate(i * 0.35); g.globalAlpha = a * 0.35; var h2 = sarm(g, s, 8); g.translate(h2, 0); rapier(g, 30, 0.9); g.restore(); }
    g.globalAlpha = a; var h = sarm(g, s, fin > 0 ? 16 * out(fin) : ext0); g.translate(h, 0);
    if (fin > 0) { var Lf = 260 * out(fin), fa = 1 - u01((f - 0.84) / 0.16); g.globalAlpha = fa * 0.45; g.fillStyle = PN.shi; lens(g, 0, Lf + 20, 10); g.fill(); g.globalAlpha = fa; g.fillStyle = W; lens(g, 8, Lf + 14, 2.8); g.fill(); rapier(g, 34, 1.3); }      // 화면을 가로지르는 마지막 한 번
    else rapier(g, 28, 1.1);
  });
  g.globalAlpha = 1;
} });
function polnareff(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'polnareff', own: 1,
    cast: function (c) { cast0(c, PN.silver, 'back', 0.25, 3); c.sfx('swoosh'); },
    beat: function (c) {
      var T = tgt(c);
      c.fx('pol_chariot', { x: c.o[0], y: c.o[1], tid: T.id, lx: T.x, ly: T.y, s: c.s0, n: big ? 30 : 22, big: big, lean: c.lite, dur: 1.7 });
      for (var j = 0; j < 8; j++) c.at(0.22 + j * 0.09, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.sfx('slash'); c.burst(x, y - 0.3, [PN.shi, PN.silver, W], 2, { spd: 70, up: 12, life: 0.25, size: 2 }); });
      c.at(1.13, function () { var p = T.id != null ? c.pos(T.id) : null, x = p ? p[0] : T.x, y = p ? p[1] : T.y; c.boom('crit').shake(big ? 0.38 : 0.28).stop(0.08).flash(W, 0.2).light(x, y, 40, PN.shi, 0.85, 0.3); });
    } });
}
polnareff('w_polnareff', false); polnareff('w_polnareff_x', true);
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



var NK = { ice: '#bfe8ff', pale: '#f0fbff', shaft: '#3a4a5a', bone: '#c8ccd4', boneD: '#6a707a', rag: '#2a3038', ragL: '#4a5260', eye: '#7ae4ff', snow: ['#1a2438', '#4a5a78', '#b8c8e0'], night: '#0a1428' };
X.kind('nk_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 한 바퀴 휘두르는 얼음 창과 그 자국
  var q = out(u01(f * 1.6)), a0 = p.a0 - PI * 0.6, an = a0 + q * TAU, a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r;
  g.globalAlpha = a * 0.55; g.strokeStyle = NK.ice; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 6, R, R * 0.45, 0, max(a0, an - 2.4), an); g.stroke();
  g.globalAlpha = a * 0.9; g.strokeStyle = NK.pale; g.lineWidth = 1.5; g.stroke();
  frame(g, x, y - 8, 0, function () { var ex = cos(an) * R, ey = sin(an) * R * 0.45; g.globalAlpha = a; g.strokeStyle = NK.shaft; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-ex * 0.3, -ey * 0.3); g.lineTo(ex, ey); g.stroke();
    frame(g, ex, ey, Math.atan2(ey, ex) + PI / 2, function () { g.fillStyle = NK.ice; cv(g, [[0, -10], [3, -2], [0, 3], [-3, -2]]); g.fill(); }); });
  g.globalAlpha = 1;
} });
X.kind('nk_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 덮으며 밀려오는 눈보라 벽 · 그 안에 켜지는 푸른 눈빛
  var el = f * p.dur, q = out(u01(el / 0.5)), a = (1 - u01((el - p.dur + 0.4) / 0.4)) * 0.8, k = V.calmN ? 0 : el * 30, ox = x + p.s * (120 - q * 120), n = p.lean ? 14 : 26, i, j;
  for (j = 0; j < 3; j++) { g.globalAlpha = a * [0.42, 0.32, 0.22][j]; g.fillStyle = NK.snow[j]; g.beginPath();
    for (i = 0; i < n; i++) { var bx = ox + (hs(i, 2) - 0.5) * 230 - p.s * ((k + i * 13) % 50), by = y - 26 + (hs(i, 4) - 0.5) * 86, rx = (34 + hs(i, 6) * 30) * (1 - j * 0.25), ry = rx * 0.22; g.moveTo(bx + rx, by - j * 2); g.ellipse(bx, by - j * 2, rx, ry, 0, 0, TAU); } g.fill(); }
  g.globalAlpha = a * 0.7; g.strokeStyle = NK.pale; g.lineWidth = 1; g.beginPath();
  for (i = 0; i < n; i++) { var sx = ox + (hs(i, 15) - 0.5) * 230 - p.s * ((k * 3 + i * 17) % 80), sy = y - 60 + hs(i, 17) * 90; g.moveTo(sx, sy); g.lineTo(sx + p.s * 14, sy + 2); } g.stroke();
  var ea = u01((el - 0.4) / 0.4) * a / 0.8, m = p.lean ? 12 : 28; if (ea > 0) { g.globalAlpha = ea * 0.16; g.fillStyle = NK.eye; g.beginPath();
    for (i = 0; i < m; i++) { var exx = x + (hs(i, 9) - 0.5) * 170, eyy = y - 10 - hs(i, 11) * 56; g.moveTo(exx + 5, eyy); g.arc(exx, eyy, 5, 0, TAU); } g.fill(); g.globalAlpha = ea; g.beginPath();
    for (i = 0; i < m; i++) { exx = x + (hs(i, 9) - 0.5) * 170; eyy = y - 10 - hs(i, 11) * 56; var on = (V.calmN ? 1 : (sin(el * 3 + i) > -0.85 ? 1 : 0)); if (!on || hs(i, 13) * 0.4 > u01((el - 0.4) / 0.4)) continue; g.moveTo(exx - 0.8, eyy); g.arc(exx - 2.4, eyy, 1.6, 0, TAU); g.moveTo(exx + 4, eyy); g.arc(exx + 2.4, eyy, 1.6, 0, TAU); } g.fill(); }
  g.globalAlpha = 1;
} });
X.kind('nk_face', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 눈보라 속 어둠으로 떠오르는 얼굴: 윤곽선 없이, 이마에서 솟은 얼음 가시 다섯 · 움푹한 뺨 · 푸른 두 눈
  var up = out(f * 2.5), a = (f < 0.6 ? 1 : (1 - f) / 0.4), i;
  frame(g, x, y - 14 - up * 10, 0, function () { g.scale(1.6, 1.6);
    g.globalAlpha = a * 0.35; g.fillStyle = NK.night; cv(g, [[-18, -14], [18, -14], [19, 2], [13, 16], [0, 24], [-13, 16], [-19, 2]]); g.fill();
    g.globalAlpha = a * 0.7; cv(g, [[-12, -12], [12, -12], [12, 0], [7, 12], [0, 18], [-7, 12], [-12, 0]]); g.fill();
    g.globalAlpha = a * 0.5; g.fillStyle = '#000000'; cv(g, [[-11, 2], [-6, 4], [-5, 12], [-9, 8]]); g.fill(); cv(g, [[11, 2], [6, 4], [5, 12], [9, 8]]); g.fill();
    for (i = 0; i < 5; i++) { var bx = (i - 2) * 5, h = (16 + (2 - abs(i - 2)) * 8) * up; g.globalAlpha = a * 0.85; g.fillStyle = NK.ice; cv(g, [[bx - 2.4, -11], [bx + (i - 2) * 1.2, -11 - h], [bx + 2.4, -11]]); g.fill(); g.globalAlpha = a * 0.5; g.fillStyle = NK.pale; cv(g, [[bx - 0.6, -12], [bx + (i - 2) * 1.2, -11 - h * 0.85], [bx + 1, -12]]); g.fill(); }
    dot(g, -5, -3, 7, NK.eye, a * 0.2 * up); dot(g, 5, -3, 7, NK.eye, a * 0.2 * up); g.globalAlpha = a; g.fillStyle = NK.eye; cv(g, [[-8, -3], [-3, -4.4], [-2.4, -2], [-7, -1.4]]); g.fill(); cv(g, [[8, -3], [3, -4.4], [2.4, -2], [7, -1.4]]); g.fill(); });
  g.globalAlpha = 1;
} });
function nightking(sid, big) {
  ult(sid, big, 'nightking', { col: NK.ice, pose: 'rise', snd: 'freeze',
    combo: { beats: big ? [0.3, 0.9] : [0.3, 0.8], w: big ? [1, 1.4] : [1, 1.2], k: big ? 1.05 : 1.07 },
    cast: function (c, B, L) {
      var s = c.dx < -0.01 ? -1 : 1; c.fx('nk_spear', { x: c.ux, y: c.uy, r: 24, a0: c.ang, dur: 0.5 }); c.sfx('swoosh');
      c.at(0.15, function () { c.sfx('wind'); c.fx('nk_storm', { x: c.ux + s * 2, y: c.uy, s: s, lean: c.lite, dur: B[L] + (big ? 1.1 : 0.8) }); }); c.wash(NK.night, 0.1, B[L] + 1);
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [NK.pale, NK.ice, NK.bone], last ? 5 : 3, { spd: 50, up: 26, life: 0.45 }); }, 8);
      if (!last) { c.sfx('iceBreak').shake(0.16); return; }
      var s = c.dx < -0.01 ? -1 : 1; c.sfx('curse').shake(big ? 0.34 : 0.24).light(c.ux, c.uy, 60, NK.eye, 0.6, 0.6);
      if (big) c.at(0.15, function () { c.fx('nk_face', { x: c.ux + s * 3, y: c.uy, dur: 1.1 }); });
    } });
}
nightking('w_nightking', false); nightking('w_nightking_x', true);



var ML = { red: '#ff2a2a', core: '#fff0f0', hilt: '#1a1a1e', glow: '#ff6a5a' };
function saber(g, s) { g.fillStyle = ML.hilt; g.fillRect(-6 * s, -1.4 * s, 12 * s, 2.8 * s); for (var d = -1; d <= 1; d += 2) { g.globalAlpha = 0.45; g.fillStyle = ML.red; g.fillRect(d > 0 ? 6 * s : -24 * s, -2.6 * s, 18 * s, 5.2 * s); g.globalAlpha = 1; g.fillStyle = ML.core; g.fillRect(d > 0 ? 6 * s : -23 * s, -0.8 * s, 17 * s, 1.6 * s); } }
X.kind('ml_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌며 달려 나가는 양날 광선검과 지나간 붉은 원
  var q = out(u01(f * 1.8)), d = q * p.len, a = f < 0.8 ? 1 : (1 - f) / 0.2, rot = f * p.dur * (V.calmN ? 6 : 24), i;
  frame(g, x, y - 8, p.a, function () { g.strokeStyle = ML.red; g.lineWidth = 2;
    for (i = 0; i < 5; i++) { var t = i / 4 * q; g.globalAlpha = a * 0.5 * (1 - (q - t)); g.beginPath(); g.ellipse(t * p.len, 0, 16 * p.sz, 7 * p.sz, 0, 0, TAU); g.stroke(); }
    frame(g, d, 0, 0, function () { g.scale(1, 0.55); g.rotate(rot); g.globalAlpha = a; saber(g, p.sz); }); });
  g.globalAlpha = 1;
} });
X.kind('ml_twist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄 위에 서는 붉은 회오리
  var h = sin(u01(f * 1.2) * PI) * 34, k = V.calmN ? 0 : time * 14, i;
  g.strokeStyle = ML.red; g.lineWidth = 1.8;
  for (i = 0; i < 5; i++) { var r = 6 + i * 3, yy = y - 4 - i * h / 5; g.globalAlpha = 0.85 * (1 - i * 0.12); g.beginPath(); g.ellipse(x, yy, r, r * 0.35, 0, k + i, k + i + 4.4); g.stroke(); }
  g.globalAlpha = 1;
} });
function maul(sid, big) {
  ult(sid, big, 'maul', { col: ML.red, pose: 'back', snd: 'swoosh',
    beat: function (c) {
      var len = c.tiles.length * 16; c.fx('ml_spin', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.9 : 1.5, dur: 0.75 }); c.sfx('slash').lunge().streak(5, c.ang, ML.red, 0.4, 0.3);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [ML.core, ML.red, ML.glow], 4, { spd: 60, up: 20, life: 0.35 }); }, 8);
      if (big) c.tiles.forEach(function (t, j) { if (j % 2) c.at(0.1 + j * 0.05, function () { c.fx('ml_twist', { x: t[0], y: t[1], dur: 0.7 }); }); });
      c.shake(big ? 0.34 : 0.24).stop(0.05).light(c.cx, c.cy, 60, ML.red, 0.7, 0.4);
    } });
}
maul('w_maul', false); maul('w_maul_x', true);



var ST = { vio: '#a86ae8', pale: '#f0e4ff', deep: '#3a1a5a', shaft: '#6a5a8a', blade: '#e8ecf6', planet: '#c8a8f0', dome: ['#5a2a9a', '#9a6ae0', '#e8d8ff'] };
X.kind('st_glaive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 낫창 → 앞으로 내리꽂는다
  var el = f * p.dur, dn = out(u01((el - p.tb + 0.12) / 0.12)), a = 1 - u01((el - p.tb - 0.7) / 0.3), an = -PI / 2 + p.s * dn * 2.1;
  frame(g, x + p.s * 4, y - 10, an + PI / 2, function () { g.globalAlpha = a; g.strokeStyle = ST.shaft; g.lineWidth = 2.6; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -40); g.stroke();
    g.fillStyle = ST.vio; g.beginPath(); g.moveTo(0, -38); g.quadraticCurveTo(17 * p.s, -52, 19 * p.s, -32); g.quadraticCurveTo(11 * p.s, -42, 0, -34); g.fill();
    g.fillStyle = ST.blade; g.beginPath(); g.moveTo(0, -39); g.quadraticCurveTo(15 * p.s, -50, 17 * p.s, -33); g.quadraticCurveTo(10 * p.s, -43, 0, -36); g.fill(); g.fillStyle = ST.vio; cv(g, [[0, -42], [-2.4, -50], [0, -54], [2.4, -50]]); g.fill(); });
  g.globalAlpha = 1;
} });
X.kind('st_hush', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리와 색이 빠진 한순간: 온 화면이 어둡다
  g.globalAlpha = (f < 0.2 ? f / 0.2 : f > 0.7 ? (1 - f) / 0.3 : 1) * 0.62; g.fillStyle = '#05030a'; g.fillRect(x - 320, y - 240, 640, 480); g.globalAlpha = 1;
} });
X.kind('st_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 둥글게 부풀어 오르는 보랏빛 빛의 돔 → 터진다
  var sw = out(u01(f / 0.45)), br = u01((f - 0.45) / 0.55), R = p.r * sw * (1 + br * 0.5), a = (1 - br) * 0.45, i;
  if (!br || br < 1) { tone3(g, a, ST.dome, function (k) { g.beginPath(); g.ellipse(x, y, R * k, R * 0.85 * k, 0, PI, 0); g.ellipse(x, y, R * k, R * 0.4 * k, 0, 0, PI); });
    g.globalAlpha = a * 1.4; g.strokeStyle = ST.pale; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, R, R * 0.85, 0, PI, 0); g.stroke(); }
  if (br) for (i = 0; i < (p.lean ? 8 : 14); i++) { var t = PI + i * PI / 13, d = R * (1 + br * 0.4); frame(g, x + cos(t) * d, y + sin(t) * d * 0.85 + br * br * 16, t + br * 3, function () { g.globalAlpha = 1 - br; g.fillStyle = i % 2 ? ST.pale : ST.vio; cv(g, [[-4, 0], [0, -3], [5, 0], [0, 2]]); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('st_planet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 고리 두른 별: 머리 위에 떴다가 → 고리가 땅으로 퍼진다
  var el = f * p.dur, up = out(u01(el / 0.3)), go = u01((el - p.tb) / 0.5), a = 1 - go, cy = y - 32 * up + go * 22;
  if (go < 1) { dot(g, x, cy, 8 * up * (1 - go), ST.planet, a); dot(g, x - 2, cy - 2, 3 * up * (1 - go), ST.pale, a); }
  g.globalAlpha = a; g.strokeStyle = ST.pale; g.lineWidth = 2; g.beginPath(); g.ellipse(x, cy + go * 10, (15 + go * 60) * up, (5 + go * 20) * up, go ? 0 : -0.3, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function saturn(sid, big) {
  var P = 0.4;      // 꽂는 때. 그 뒤 0.3초는 어둡고 조용하다
  ult(sid, big, 'saturn', { col: ST.vio, pose: 'rise', snd: 'dark',
    combo: { beats: [0.92], w: [1], k: 1 },
    cast: function (c, B) {
      c.fx('st_glaive', { x: c.ux, y: c.uy, s: c.s, tb: P, dur: B[0] + 0.5 }); if (big) c.fx('st_planet', { x: c.ux, y: c.uy, tb: B[0], dur: B[0] + 0.5 });
      c.at(P, function () { c.fx('st_hush', { x: c.ux, y: c.uy, dur: 0.34 }); c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: 30, c: ST.deep, dur: 1.4 }); c.shake(0.12); });
      c.at(P + 0.3, function () { c.fx('st_dome', { x: c.ux, y: c.uy + 0.2, r: big ? 52 : 42, lean: c.lite, dur: 0.6 }); c.sfx('magic'); });
    },
    beat: function (c) {
      var x = c.ux, y = c.uy; c.boom('quakeHit').shake(big ? 0.4 : 0.3).stop(0.06).flash(ST.pale, 0.07).light(x, y, 70, ST.vio, 0.8, 0.5);
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [ST.pale, ST.vio], 4, { spd: 60, up: 24, life: 0.4 }); }, 8);
    } });
}
saturn('w_saturn', false); saturn('w_saturn_x', true);



var ZT = { hat: ['#0a0a10', '#22222c', '#4a4a5a'], band: '#c81c2a', bandL: '#ff5a5a', card: '#fbf8f0', cardE: '#b8b0a0', pip: '#d81c2a', rib: ['#3a6ae8', '#e83a8a', '#f4c83a'], dove: ['#9aa0b4', '#dfe3ee', '#ffffff'] };
X.kind('zt_hat', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 떠서 뒤집히는 실크해트
  var el = f * p.dur, up = out(u01(el / 0.2)), fl = out(u01((el - 0.15) / 0.25)), a = 1 - u01((el - p.dur + 0.3) / 0.3), cy = y - 40 + (V.calmN ? 0 : sin(el * 4) * 2);
  frame(g, x, cy, (1 - fl) * PI, function () { g.scale(1.6 * up, 1.6 * up);
    tone3(g, a, ZT.hat, function (k) { g.beginPath(); g.ellipse(0, 0, 18 * k, 5 * k, 0, 0, TAU); g.moveTo(-10 * k, 0); g.quadraticCurveTo(-11 * k, -12 * k, -10 * k, -22 * k); g.quadraticCurveTo(0, -25 * k, 10 * k, -22 * k); g.quadraticCurveTo(11 * k, -12 * k, 10 * k, 0); });
    g.fillStyle = ZT.band; g.beginPath(); g.moveTo(-10.4, -3); g.quadraticCurveTo(0, -1, 10.4, -3); g.lineTo(10.6, -8); g.quadraticCurveTo(0, -6, -10.6, -8); g.fill(); g.fillStyle = ZT.bandL; g.fillRect(-8, -7, 5, 1.2); });
  g.globalAlpha = 1;
} });
function card(g, a) { g.globalAlpha = a; g.fillStyle = ZT.cardE; cv(g, [[-4.4, -6.4], [4.4, -6.4], [4.4, 6.4], [-4.4, 6.4]]); g.fill(); g.fillStyle = ZT.card; cv(g, [[-3.8, -5.8], [3.8, -5.8], [3.8, 5.8], [-3.8, 5.8]]); g.fill(); g.fillStyle = ZT.pip; cv(g, [[0, -2.6], [2, 0], [0, 2.6], [-2, 0]]); g.fill(); }
function dove(g, fl, a) { g.globalAlpha = a; g.fillStyle = ZT.dove[0]; cv(g, [[1, -1], [-4, -12 * fl], [-13, -11 * fl], [-6, -2]]); g.fill(); g.fillStyle = ZT.dove[2]; cv(g, [[7, -3], [3, -5], [-6, -2], [-12, 1], [-6, 3], [4, 2]]); g.fill(); dot(g, 6, -3.4, 0.9, '#20202a', a); g.fillStyle = ZT.dove[1]; cv(g, [[2, -1], [-2, -13 * fl], [-10, -12 * fl], [-4, 0]]); g.fill(); }
X.kind('zt_swirl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤집힌 모자에서 쏟아지는 소용돌이: 카드 · 리본 · (각성) 비둘기
  var el = f * p.dur, n = p.lean ? 10 : 18, i;
  for (i = 0; i < n; i++) { var q = u01((el - hs(i, 2) * 0.35) / 0.7); if (q <= 0 || q >= 1) continue;
    var th = q * 7 + i * 2.4, r = 6 + q * (34 + hs(i, 4) * 14), bx = x + cos(th) * r, by = y - 38 + q * 42 + sin(th) * r * 0.4, a = q < 0.85 ? 1 : (1 - q) / 0.15, kind = i % 3, fl = V.calmN ? 0.6 : sin(el * 30 + i);
    if (kind === 0 && p.m) frame(g, bx, by - q * 30, 0, function () { g.scale(cos(th) < 0 ? -1.4 : 1.4, 1.4); dove(g, fl, a); });
    else if (kind === 1) frame(g, bx, by, th * 1.3, function () { g.scale(1.3, 1.3 * abs(cos(th * 2))); card(g, a); });
    else { g.globalAlpha = a; g.strokeStyle = ZT.rib[i % 3]; g.lineWidth = 2.6; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx - cos(th) * 10, by - 8, bx - cos(th - 0.6) * 16, by - sin(th) * 6 + 4); g.stroke(); } }
  g.globalAlpha = 1;
} });
function zatanna(sid, big) {
  ult(sid, big, 'zatanna', { col: ZT.bandL, pose: 'shake', snd: 'magic',
    mark: function (c, e) { c.fx('zt_hat', { x: c.cx, y: c.cy, dur: e.dur + 1.1 }); c.fx('emit', { x: c.cx, y: c.cy - 2.5, rate: 18, n: 1, dur: e.dur, cols: ['#fff0a0', '#ffffff'], o: { spd: 24, up: 10, life: 0.5, size: 1.4 } }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.sfx('whirl').shake(big ? 0.3 : 0.2).light(x, y, 60, '#fff0c0', 0.6, 0.6); if (big) c.flash('#ffffff', 0.06);
      c.fx('zt_swirl', { x: x, y: y, m: big ? 1 : 0, lean: c.lite, dur: 1.1 });
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.4, [ZT.card, ZT.rib[0], ZT.rib[1]], 5, { spd: 50, up: 30, life: 0.5 }); }, 8);
    } });
}
zatanna('w_zatanna', false); zatanna('w_zatanna_x', true);



var SN = { ink: '#14141c', edge: '#6a8a7a', silver: '#e0ecff', glow: '#a8c8ff' };
X.kind('sn_slash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 엇갈려 긋는 검은 칼자국
  var t = follow(V, p), q = out(f * 8), a = f < 0.5 ? 1 : (1 - f) / 0.5, L = 30 * p.sz;
  frame(g, t[0], t[1] - 8, p.an, function () { g.globalAlpha = a; g.fillStyle = SN.edge; pg(g, [[-L * q, 0], [0, -4], [L * q, 0], [0, 4]]); g.fill(); g.fillStyle = SN.ink; pg(g, [[-L * q, 0], [0, -2.2], [L * q, 0], [0, 2.2]]); g.fill(); });
  g.globalAlpha = 1;
} });
function doe(g, a, run) {      // 은빛 암사슴 옆모습 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = SN.silver; pg(g, [[-12, -12], [8, -14], [12, -18], [14, -26], [18, -27], [22, -24], [17, -20], [14, -12], [12, -8], [-10, -7], [-14, -10]]); g.fill();
  pg(g, [[14, -26], [13, -32], [16, -27]]); g.fill(); g.strokeStyle = SN.silver; g.lineWidth = 2;
  g.beginPath(); g.moveTo(8, -9); g.lineTo(10 + run * 4, 0); g.moveTo(5, -9); g.lineTo(3 - run * 3, 0); g.moveTo(-8, -9); g.lineTo(-6 + run * 3, 0); g.moveTo(-11, -9); g.lineTo(-14 - run * 4, 0); g.stroke();
}
X.kind('sn_doe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 적에게 뛰어가는 은빛 암사슴
  var q = u01(f / 0.75), a = f < 0.75 ? 0.9 : (1 - f) / 0.25 * 0.9, dx = p.ex - x, dy = p.ey - y, bx = x + dx * q, by = y + dy * q - sin(q * PI) * 14, run = V.calmN ? 0 : sin(f * 40);
  dot(g, bx, by - 14, 16, SN.glow, a * 0.25); frame(g, bx, by + 2, 0, function () { if (dx < 0) g.scale(-1, 1); g.scale(1.3, 1.3); doe(g, a, run); });
  g.globalAlpha = 1;
} });
function snape(sid, big) {
  ult(sid, big, 'snape', { col: big ? SN.silver : SN.edge, pose: 'lunge', snd: big ? 'holy' : 'dark',
    combo: { beats: big ? [0.55, 0.68, 0.85] : [0.32, 0.44, 0.6], w: [1, 1, 1.4], k: big ? 1.15 : 1.2 },
    cast: function (c, B) {
      var T = tgt(c); if (big) c.fx('sn_doe', { x: c.ux, y: c.uy, ex: T.x * 16 + 8, ey: T.y * 16 + 4, dur: B[0] + 0.15 });
      else c.fx('beam', { x0: c.ux, y0: c.uy, x1: T.x, y1: T.y, w: 1.5, c: SN.edge, c2: SN.ink, dur: 0.25 });
    },
    beat: function (c, i, last, T) {
      if (T.id != null) c.fx('sn_slash', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, an: [-0.6, 0.6, 0][i % 3], sz: last ? 1.4 : 1, dur: 0.6 });
      c.sfx(last ? 'slash' : 'swoosh').shake(last ? 0.26 : 0.1); c.burst(T.x, T.y - 0.4, [SN.ink, SN.edge, big ? SN.silver : SN.edge], last ? 8 : 4, { spd: 50, up: 20, life: 0.4 });
      if (last) c.stop(0.05).light(T.x, T.y, 44, big ? SN.glow : SN.edge, 0.6, 0.4);
    } });
}
snape('w_snape', false); snape('w_snape_x', true);


var MG = { st: '#6a6c74', stL: '#9a9ca6', stD: '#33353c', slit: '#1a1a20', glow: '#ffe8a0' };
function knight(g, sw, a) {      // 돌 기사: 투구 · 몸 · 연 모양 방패 · 든 칼 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = MG.stD; g.fillRect(-4, -4, 3, 4); g.fillRect(1, -4, 3, 4); g.fillStyle = MG.st; pg(g, [[-6, -18], [6, -18], [5, -4], [-5, -4]]); g.fill();
  g.fillStyle = MG.stL; g.beginPath(); g.arc(0, -22, 5, PI, 0); g.lineTo(5, -18); g.lineTo(-5, -18); g.fill(); g.fillStyle = MG.slit; g.fillRect(-1, -22, 5, 1.4);
  frame(g, -3, -16, -1.2 + sw * 2.4, function () { g.fillStyle = MG.stD; g.fillRect(-1, -2, 2, 4); g.fillStyle = MG.stL; pg(g, [[-1, -2], [-1, -18], [0, -20], [1, -18], [1, -2]]); g.fill(); g.fillStyle = MG.stD; g.fillRect(-3, -3, 6, 1.4); });
  g.fillStyle = MG.stD; pg(g, [[4, -16], [10, -16], [10, -9], [7, -3], [4, -9]]); g.fill(); g.fillStyle = MG.st; pg(g, [[5, -15], [9, -15], [9, -9], [7, -5], [5, -9]]); g.fill();
}
X.kind('mg_march', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄지어 걸어 들어와 → 칼을 내리친다
  var el = f * p.dur, n = p.lean ? Math.min(3, p.n) : p.n, q = u01(el / p.tb), sw = out(u01((el - p.tb) / 0.12)), a = 1 - u01((el - p.tb - 0.45) / 0.3), i;
  for (i = 0; i < n; i++) { var off = (i - (n - 1) / 2), back = (1 - q) * 46 + (i % 2) * 12 - 4, bx = x - p.dx * back - p.dy * off * 16, by = y - p.dy * back * 0.5 + p.dx * off * 9, bob = V.calmN ? 0 : abs(sin(el * 14 + i)) * 2 * (q < 1 ? 1 : 0);
    oval(g, bx, by + 1, 8, 2.6, '#000000', 0.25 * a); frame(g, bx, by - bob, 0, function () { g.scale(p.s * 1.2, 1.2); knight(g, sw, a); }); }
  g.globalAlpha = 1;
} });
function mcgonagall(sid, big) {
  ult(sid, big, 'mcgonagall', { col: MG.glow, pose: 'rise', snd: 'step',
    mark: function (c, e) { c.fx('mg_march', { x: c.cx, y: c.cy + 0.2, dx: c.dx, dy: c.dy, s: c.dx < -0.01 ? -1 : 1, n: big ? 5 : 3, tb: e.dur, dur: e.dur + 0.8 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('slam').shake(big ? 0.36 : 0.26).stop(0.06).light(x, y, 54, MG.glow, 0.6, 0.4);
      c.fx('crack', { x: x, y: y + 0.3, r: 30, c: MG.stD, dur: 1.2 }); c.burst(x, y - 0.2, [MG.stL, MG.st, MG.glow], big ? 16 : 10, { spd: 60, up: 40, grav: 140, life: 0.5 });
    } });
}
mcgonagall('w_mcgonagall', false); mcgonagall('w_mcgonagall_x', true);



var BL = { core: '#f0c8ff', mid: '#9a3ad8', deep: '#2a0838', glow: '#c86aff', hair: '#120814', hairL: '#3a1a44' };
X.kind('bl_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적마다 굵은 한 줄기가 세 번 꺾여 꽂히고, 꽂힌 자리에서 가시가 돋는다
  var t = follow(V, p), x0 = x + p.s * 14, y0 = y - 30, ex = t[0], ey = t[1] - 8, dx = ex - x0, dy = ey - y0, D = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / D, ny = dx / D, go = out(u01(f / 0.25)), a = f < 0.6 ? 1 : (1 - f) / 0.4, o = (hs(p.sd, 3) - 0.5) * 2;
  var P = [[x0, y0], [x0 + dx * 0.33 + nx * 16 * o, y0 + dy * 0.33 + ny * 16 * o], [x0 + dx * 0.66 - nx * 14 * o, y0 + dy * 0.66 - ny * 14 * o], [ex, ey]], L = go * 3, j, w;
  for (w = 0; w < 3; w++) { g.globalAlpha = a * [0.35, 1, 1][w]; g.strokeStyle = [BL.glow, BL.deep, BL.core][w]; g.lineWidth = [11, 6, 2][w] * p.sz; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0);
    for (j = 1; j <= 3; j++) { var u = Math.min(1, L - (j - 1)); if (u <= 0) break; g.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * u, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u); } g.stroke(); }
  var th = u01((f - 0.22) / 0.2); if (th > 0) for (j = 0; j < 6; j++) { var an = -PI / 2 + (j - 2.5) * 0.45, l = (8 + hs(j, p.sd) * 7) * th * p.sz; frame(g, ex, ey + 6, an, function () { g.globalAlpha = a; g.fillStyle = BL.deep; pg(g, [[-2.6, 0], [0, -l], [2.6, 0]]); g.fill(); g.fillStyle = BL.core; pg(g, [[-0.8, -1], [0, -l * 0.85], [0.8, -1]]); g.fill(); }); }
  g.lineJoin = 'miter'; g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('bl_laugh', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에서 벌어지는 큰 웃는 입 하나: 짙은 입술 · 위아래 이 · 검은 속
  var op = out(u01(f / 0.2)), a = f < 0.75 ? 1 : (1 - f) / 0.25, sh = V.calmN ? 0 : sin(f * 60) * 1.4 * op, W = 30 * p.sz, H = 13 * p.sz * op, i;
  frame(g, x + p.s * 14, y - 30 + sh, 0, function () {
    g.globalAlpha = a * 0.55; g.fillStyle = '#05020a'; g.beginPath(); g.ellipse(0, 0, W * 1.5, W * 0.8, 0, 0, TAU); g.fill();
    g.globalAlpha = a; g.fillStyle = '#5a0a2a'; g.beginPath(); g.moveTo(-W, 0); g.bezierCurveTo(-W * 0.5, -H - 6, W * 0.5, -H - 6, W, 0); g.bezierCurveTo(W * 0.5, H + 8, -W * 0.5, H + 8, -W, 0); g.fill();
    g.fillStyle = '#0a0004'; g.beginPath(); g.moveTo(-W * 0.86, 0); g.bezierCurveTo(-W * 0.45, -H, W * 0.45, -H, W * 0.86, 0); g.bezierCurveTo(W * 0.45, H + 2, -W * 0.45, H + 2, -W * 0.86, 0); g.fill();
    g.fillStyle = '#f2eae0'; for (i = 0; i < 8; i++) { var u = (i + 0.5) / 8, tx = -W * 0.8 + u * W * 1.6, top = -H * 0.9 * sin(u * PI) - 0.5, tw = W * 0.09; pg(g, [[tx - tw, top], [tx + tw, top], [tx + tw * 0.7, top + 5 * p.sz * op], [tx - tw * 0.7, top + 5 * p.sz * op]]); g.fill();
      var bot = (H + 1) * 0.9 * sin(u * PI) + 0.5; if (i > 0 && i < 7) { pg(g, [[tx - tw, bot], [tx + tw, bot], [tx + tw * 0.7, bot - 4 * p.sz * op], [tx - tw * 0.7, bot - 4 * p.sz * op]]); g.fill(); } }
    g.strokeStyle = BL.glow; g.lineWidth = 1; g.globalAlpha = a * 0.6; g.beginPath(); g.moveTo(-W, 0); g.bezierCurveTo(-W * 0.5, -H - 6, W * 0.5, -H - 6, W, 0); g.stroke(); });
  g.globalAlpha = 1;
} });
function bellatrix(sid, big) {
  ult(sid, big, 'bellatrix', { col: BL.mid, pose: 'shake', snd: 'curse',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1; c.fx('bl_laugh', { x: c.ux, y: c.uy, s: s, sz: big ? 1.3 : 1.05, dur: 1.2 }); c.wash(BL.deep, 0.1, 1.1); },
    beat: function (c, i, last) {
      var s = c.dx < -0.01 ? -1 : 1; (c.ids || []).slice(0, 3).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('bl_bolt', { x: c.ux, y: c.uy, s: s, tid: id, lx: q[0], ly: q[1], sz: big ? 1.3 : 1.05, sd: 3 + j + i * 5, dur: 0.55 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [BL.core, BL.mid, BL.deep], 5, { spd: 50, up: 20, life: 0.4 }); }, 6);
      c.sfx(last ? 'curse' : 'thunder').shake(last ? (big ? 0.34 : 0.24) : 0.18).flash(BL.glow, 0.05); if (last) c.light(c.ux, c.uy, 60, BL.glow, 0.6, 0.5);
    } });
}
bellatrix('w_bellatrix', false); bellatrix('w_bellatrix_x', true);



var GL = { w: '#ffffff', star: '#eaf4ff', blue: '#a8d0ff', silver: '#c8d0e0', water: '#6a8ac8' };
X.kind('gl_phial', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 유리병과 피어나는 여덟 갈래 별
  var up = out(f * 4), a = f < 0.65 ? 1 : (1 - f) / 0.35, R = 26 * up * p.sz, rot = V.calmN ? 0 : f * 1.2, cy = y - 30, i;
  g.globalAlpha = a * 0.8; g.fillStyle = GL.star; g.beginPath(); for (i = 0; i < 16; i++) { var t = rot + i * PI / 8, r = i % 2 ? R * 0.12 : R * (i % 4 ? 0.55 : 1); g.lineTo(x + cos(t) * r, cy + sin(t) * r); } g.fill();
  dot(g, x, cy, R * 0.35, GL.blue, a * 0.4); oval(g, x, cy + 3, 3.2, 4.2, GL.silver, a); g.fillStyle = GL.silver; g.fillRect(x - 1.2, cy - 4, 2.4, 4); dot(g, x, cy + 3, 2.4, GL.w, a);
  g.globalAlpha = 1;
} });
X.kind('gl_mirror', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 발밑의 은빛 물동이 거울과 흔들리는 별빛
  var q = out(f * 3), a = f < 0.6 ? 1 : (1 - f) / 0.4, k = V.calmN ? 0 : time * 3, i;
  oval(g, x, y, 36 * q, 14 * q, GL.water, a * 0.55); g.globalAlpha = a; g.strokeStyle = GL.silver; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, y, 36 * q, 14 * q, 0, 0, TAU); g.stroke();
  g.strokeStyle = GL.star; g.lineWidth = 0.8; for (i = 0; i < 3; i++) { var r = ((k * 0.2 + i / 3) % 1) * 30 * q; g.globalAlpha = a * (1 - r / 30); g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, TAU); g.stroke(); }
  for (i = 0; i < 5; i++) dot(g, x + cos(i * 1.3 + k) * 22 * q, y + sin(i * 1.3 + k) * 8 * q, 1.6, GL.w, a);
  g.globalAlpha = 1;
} });
function galadriel(sid, big) {
  ult(sid, big, 'galadriel', { col: GL.star, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var x = c.ux, y = c.uy; c.fx('gl_phial', { x: x, y: y, sz: big ? 1.3 : 1, dur: 1.3 }); c.sfx('heal').light(x, y - 2, big ? 80 : 64, GL.star, 0.8, 1);
      if (big) { c.fx('gl_mirror', { x: x, y: y + 0.2, dur: 1.4 }); c.flash(GL.w, 0.06); }
      c.hits(function (hx, hy) { c.burst(hx, hy - 1, [GL.w, GL.star, GL.blue], 5, { spd: 16, up: -20, grav: 30, life: 0.8, size: 1.6 }); }, 10);
    } });
}
galadriel('w_galadriel', false); galadriel('w_galadriel_x', true);



function bite(c, last) {
  var a = c.flock, hits = [];
  c.hits(function (x, y, i, u) {
    if (!u.veil) hits.push({ tid: u.id, lx: x, ly: y });
  }, 13);
  a.mark = c.V.gclk; a.fin = last;
  a.waves.push({ at: a.mark, hits: hits });
  if (hits.length) a.lit++;
}
function dracula(sid, big) {
  U.combo(sid, { beats: [0.5, 0.7, 0.9], w: [1, 1, 1.3], k: big ? 1.29 : 1.38 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'dracula', own: 1, motion: big ? '박쥐 날개로 붉은 달 감싸기' : '',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      var b = c.S.beats, end = b[b.length - 1], t = c.V.gclk;
      var a = c.flock = { big: big, waves: [], lit: 0, total: c.S.tempo.count, at: t, mark: t, fin: false, cancel: false };
      c.dim(end + 0.5).castPose('#ed1646').sfx('dark').light(c.ux, c.uy - 1, big ? 38 : 28, '#ed1646', 0.55, b[0]);
      if (!c.calm) { c.pose('rise', b[0], big ? 5 : 3); a.pose = c.v && c.v.skp; }
      c.at(0.15, function () { if (!a.cancel) c.sfx('wind'); });
      c.fx('batwing', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
      c.fx('batbite', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
    },
    pulse: function (c) { bite(c, false); },
    beat: function (c, i, last) {
      bite(c, last);
      if (!last) { c.sfx('hit').shake(0.1); return; }
      c.sfx('curse').shake(big ? 0.32 : 0.22).light(c.ux, c.uy, 54, '#ed1646', 0.7, 0.5);
    },
    cancel: function (c) {
      c.flock.cancel = true;
      if (c.v && c.v.skp === c.flock.pose) c.v.skp = null;
      if (c.V.ultDim && c.V.ultDim.id === c.u.id) c.V.ultDim = null;
    }
  });
}
dracula('w_dracula', false); dracula('w_dracula_x', true);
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


var PI_ = { web: '#f4f6ff', dim: '#8a93b8', red: '#e8303a', blue: '#2a54c8', zap: '#fff27a' };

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

X.kind('pito_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.6), i, P = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push(upx(w)); }
  g.globalAlpha = a * 0.8; g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { g.moveTo(x, y - 8); g.lineTo(q[0], q[1] - 8); }); g.stroke();
  g.globalAlpha = a * 0.35; g.fillStyle = PI_.web; g.beginPath(); P.forEach(function (q) { disc(g, q[0], q[1] - 6, 9, 9, 1); }); g.fill(); g.globalAlpha = a;      // 옅은 뭉치 (맞은 이가 비쳐 보이게)
  g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { for (var j = 0; j < 4; j++) { var an = j * PI / 4; g.moveTo(q[0] - cos(an) * 7, q[1] - 6 - sin(an) * 7); g.lineTo(q[0] + cos(an) * 7, q[1] - 6 + sin(an) * 7); } }); g.stroke();
  g.globalAlpha = 1;
} });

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


var RO = { gold: '#f0c84a', gdk: '#8a6418', gmid: '#c89a2a', skin: '#2a4a36', hair: '#14121a', cape: '#1f7a44', capedk: '#0c3a20', body: '#1a2a20', spark: '#8aff9a', steel: '#e8f0f4', ghost: '#2aa85e' };

function lokiHead(g, k) {
  g.fillStyle = RO.gdk; band(g, curve([-2, -31, -16, -46, -10, -70, 4, -84], 12), function (q) { return 4 * (1 - q) + 0.6; });      // 뒤 뿔
  g.fillStyle = RO.hair; poly(g, [-2, -8, -14, -6, -26, 6 + k, -20, -4, -30, 0 + k, -20, -16, -8, -24, 4, -27, 6, -12]);      // 뒤로 날리는 머리칼
  col(g, RO.skin, [0, -26, 9, -26, 13, -20, 15, -16, 12.6, -14, 13.6, -11, 11.6, -8.4, 12.4, -5, 9, -1, 2, 0, -3, -8]);      // 그늘진 옆얼굴 (코와 턱)
  col(g, W, [4.6, -7.6, 12.6, -9.4, 10.6, -5.4, 6, -5]); col(g, RO.hair, [4, -8, 13, -10, 12.4, -9, 4.8, -7.2]);      // 웃는 입과 이
  col(g, RO.gdk, [-11, -21, -7, -33, 4, -37, 13, -33, 16, -24, 12, -18, 10.4, -12, 8.4, -19, 2, -21, -4, -17, -10, -13]); col(g, RO.gold, [-9, -22, -5, -31, 4, -35, 11.6, -31.4, 14, -24.6, 10.6, -19.6, 9.2, -15, 7.6, -20.4, 1.4, -22.6, -4, -19, -8.6, -15]);      // 투구와 코까지 내려오는 뾰족한 테
  ball(g, RO.spark, 7.6, -17, 1.5, 1.1);
  g.fillStyle = RO.gmid; band(g, curve([3, -33, -14, -44, -26, -66, -14, -90], 14), function (q) { return 4.6 * (1 - q) + 0.7; }); g.fillStyle = RO.gold; band(g, curve([3.6, -34, -12, -45, -23, -66, -13, -88], 14), function (q) { return 2.6 * (1 - q) + 0.3; });      // 앞 뿔
}

function lk(g, o, a) { var x = o[0], y = o[1], s = o[2] * o[4], z = o[4], i; g.moveTo(x + a[0] * s, y + a[1] * z); for (i = 2; i < a.length; i += 2) g.lineTo(x + a[i] * s, y + a[i + 1] * z); g.closePath(); }
function lokiFig(g, L, C) {
  g.fillStyle = C[0]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-3, -27, 4, -27, 5, -4, -1, 0, -11 - o[3], 2, -8, -12]); }); g.fill();      // 망토
  g.fillStyle = C[1]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-3, -28, 4, -28, 5, -16, 4, -8, 5, 0, 2, 0, 0.5, -8, -1, 0, -4, 0, -3, -8, -4, -16]); lk(g, o, [3, -26, 10, -30, 12, -28, 4, -22]); lk(g, o, [-3, -31, -1, -36, 3, -36, 5, -31, 3, -28, -2, -28]); }); g.fill();      // 몸 · 든 팔 · 얼굴
  g.fillStyle = C[2]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-4, -34, -1, -38, 4, -38, 6, -34, 5, -31.4, 3.6, -34, -2, -34, -3, -31]); lk(g, o, [-2, -37, -9, -44, -13, -54, -9, -53, -2, -41]); lk(g, o, [3, -37, 3, -46, 0, -57, 5, -53, 6, -41]); lk(g, o, [11, -30, 22, -35, 12, -27]); }); g.fill();      // 투구 · 뒤로 휜 두 뿔 · 단검
}
X.kind('rokki_face', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), br = u01((f - p.hf) / 0.25), a = (1 - br) * min(1, f * 6), k = V.calmN ? 0 : sin(time * 5) * 2;
  if (a > 0) { g.globalAlpha = a * 0.3; ball(g, RO.ghost, x + p.s * 34, y - 10, 34 * e, 28 * e); g.globalAlpha = a; at(g, x + p.s * 34, y + 34, 0, [p.s * p.sz * e, p.sz * e], function () { lokiHead(g, k); }); }      // 쓴 이 뒤쪽 옆에 크게
  if (br > 0) { g.globalAlpha = 1 - br; g.fillStyle = RO.spark; g.beginPath(); for (var i = 0; i < 16; i++) { var an = i / 16 * PI * 2 + hs(i, 2), r = 12 + out(br) * 50 * hs(i, 4), px = x + cos(an) * r, py = y - 10 + sin(an) * r * 0.8; pk(g, [px, py - 3.4, px + 2, py, px, py + 3.4, px - 2, py]); } g.fill(); }      // 초록 불티로 흩어진다
  g.globalAlpha = 1;
} });

X.kind('rokki_many', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.18)), br = u01((f - p.hf) / 0.3), n = p.n, L = [], S = [], i, m = V.calmN ? 0 : sin(time * 6) * 2;
  for (i = 0; i < n; i++) { var an = -0.35 + i / (n - 1) * (PI + 0.7), px = x + cos(an) * p.r * e, py = y + 10 + sin(an) * p.r * 0.55 * e; (sin(an) < 0 ? S : L).push([px, py, cos(an) > 0 ? -1 : 1, m, 1.35]); }      // 앞쪽 반원에 늘어선다
  var all = S.concat(L); if (br < 1) { g.globalAlpha = (1 - br) * 0.7; lokiFig(g, all, [RO.capedk, RO.ghost, RO.gold]); }
  if (br > 0) { g.globalAlpha = 1 - br; g.fillStyle = RO.spark; g.beginPath(); all.forEach(function (o, j) { for (var k = 0; k < 5; k++) { var an = k / 5 * PI * 2 + j, r = 4 + out(br) * 26, qx = o[0] + cos(an) * r, qy = o[1] - 18 + sin(an) * r - br * 14; pk(g, [qx, qy - 2.6, qx + 1.6, qy, qx, qy + 2.6, qx - 1.6, qy]); } }); g.fill(); }
  g.globalAlpha = 1;
} });

X.kind('rokki_stab', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = out(u01(f / 0.15)), a = fade(f, 0.6), s = p.s, x = t[0] + s * (14 - 6 * q), y = t[1];
  g.globalAlpha = a; at(g, x, y, 0, [-s * 1.3, 1.3], function () { lokiFig(g, [[0, 0, 1, 0, 1]], [RO.cape, RO.body, RO.gold]); });
  if (q > 0.8) { g.fillStyle = RO.spark; g.beginPath(); star(g, t[0], t[1] - 18, 9 * (1 - u01((f - 0.15) / 0.3)), 4); g.fill(); }
  g.globalAlpha = 1;
} });
function rokki(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'rokki', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s]; c.dim(T + 1.2).castPose(RO.ghost).pose('rise', T, 3).sfx('magic');
    c.fx('rokki_face', { x: c.ux, y: c.uy, s: s, sz: big ? 0.95 : 0.8, hf: T / (T + 0.8), dur: T + 0.8 });
    c.fx('rokki_many', { x: c.ux, y: c.uy, n: big ? 6 : 4, r: big ? 42 : 36, hf: T / (T + 0.9), dur: T + 0.9 });
  }, function (c) {
    var t = tgt(c), x = c.o[0], y = c.o[1];
    c.boom('dark').shake(big ? 0.38 : 0.28).stop(big ? 0.08 : 0.06).light(t.x, t.y, 40, RO.ghost, 0.6, 0.4);
    c.fx('rokki_stab', { tid: t.id, lx: t.x, ly: t.y, s: t.x >= x ? 1 : -1, dur: 0.7 });
    c.at(0.12, function () { c.sfx('wolvieSnikt'); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -4, a: -0.4, len: 40, w: 3, core: RO.capedk, c: RO.spark, dur: 0.3 }); });
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 42 : 34, w: 3, c: RO.ghost, dust: RO.capedk, dur: 0.45 });
    c.burst(x, y - 0.6, [RO.spark, RO.gold, RO.ghost], big ? 16 : 10, { spd: 70, up: 50, life: 0.6, size: 2 });
  });
}
rokki('w_rokki', false); rokki('w_rokki_x', true);


var DP = { red: '#d8202a', rdk: '#7a0a10', blk: '#1a1214', blade: '#eef2f6', edge: '#8a94a4', eye: '#ffffff' };
function blade(g, x, y, an, L) { at(g, x, y, an, 1, function () { g.fillStyle = DP.edge; poly(g, [4, -2.8, L, -1.2, L + 6, 0, L, 1.2, 4, 2.8]); g.fillStyle = DP.blade; poly(g, [5, -1.6, L, -0.4, L + 4, 0, L, 0.4, 5, 0.8]); g.fillStyle = DP.blk; g.fillRect(-8, -2, 12, 4); g.fillRect(3, -4.6, 2, 9.2); }); }

X.kind('dpool_whirl', { L: 1, draw: function (g, p, f, time, V) {
  var q = out(u01(f / 0.55)), sx = p.sx * 16 + 8, sy = p.sy * 16 - 10, ex = p.ex * 16 + 8, ey = p.ey * 16 - 14, px = sx + (ex - sx) * q, py = sy + (ey - sy) * q - sin(q * PI) * 30, rot = (V.calmN ? 1 : f * 16) * p.dir, a = fade(f, 0.7), i;
  g.lineCap = 'round';
  for (i = 0; i < 4; i++) { var z = max(0, q - i * 0.12), cx = sx + (ex - sx) * z, cy = sy + (ey - sy) * z - sin(z * PI) * 30; g.globalAlpha = a * (0.7 - i * 0.15); g.strokeStyle = i % 2 ? DP.red : DP.blade; g.lineWidth = 3.4 - i * 0.6; g.beginPath(); g.ellipse(cx, cy, 24, 24, 0, rot - i - 2.4, rot - i); g.stroke(); }      // 칼의 원
  g.lineCap = 'butt'; g.globalAlpha = a * (1 - u01((f - 0.55) / 0.1));
  blade(g, px, py, rot, 22); blade(g, px, py, rot + PI, 22);
  ball(g, DP.blk, px, py, 9.4, 9.4); ball(g, DP.red, px, py, 8, 8); ball(g, DP.blk, px + 2, py - 3, 3.6, 3); ball(g, DP.eye, px + 3, py - 3.4, 1.4, 0.9);      // 말아 쥔 몸과 눈 하나
  g.globalAlpha = 1;
} });

X.kind('dpool_sit', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.72), i, T = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) T.push([w.x * 16 + 8, w.y * 16 - 8, i]); }
  function lz(x0, y0, an, L, wd) { var c = cos(an), sn = sin(an); g.moveTo(x0 - c * L, y0 - sn * L); g.quadraticCurveTo(x0 - sn * wd, y0 + c * wd, x0 + c * L, y0 + sn * L); g.quadraticCurveTo(x0 + sn * wd, y0 - c * wd, x0 - c * L, y0 - sn * L); g.closePath(); }      // 양끝이 뾰족한 칼자국 하나
  function op(q) { return out(u01((f - q[2] * 0.08) / 0.12)); }      // 하나씩 차례로 벌어진다
  g.globalAlpha = a; [[DP.rdk, -0.7, 28, 1.4], [DP.red, -0.7, 26, 0], [DP.rdk, 0.75, 28, 1.4], [DP.red, 0.75, 26, 0]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); T.forEach(function (q) { var o = op(q); if (o > 0) lz(q[0], q[1], C[1], C[2] * min(1, o * 1.5), 1.5 + o * 6 + C[3]); }); g.fill(); });      // 붉은 X
  g.fillStyle = W; g.beginPath(); T.forEach(function (q) { var o = op(q); if (o > 0 && o < 1) { lz(q[0], q[1], -0.7, 20 * o, 1 + o * 2); lz(q[0], q[1], 0.75, 20 * o, 1 + o * 2); } }); g.fill();      // 벌어지는 순간의 흰 심지
  var e = out(u01((f - p.tb) / 0.15)), S = p.sz * e; if (e <= 0) { g.globalAlpha = 1; return; }
  g.globalAlpha = a; at(g, x, y, 0, [S, S], function () {
    col(g, DP.blk, [-34, 14, -30, -2, -20, -10, -8, -13, -8, -18, 8, -18, 8, -13, 20, -10, 30, -2, 34, 14]); col(g, DP.red, [-31, 14, -27.6, -0.6, -18.6, -8, -6.6, -11, -6.6, -16, 6.6, -16, 6.6, -11, 18.6, -8, 27.6, -0.6, 31, 14]);      // 넓은 두 어깨 (가슴 위쪽만, 아래는 잘린다)
    col(g, DP.rdk, [-1.4, -12, 1.4, -12, 1.4, 14, -1.4, 14]); col(g, DP.rdk, [-22, -4, -12, -8, -14, 14, -24, 14]); col(g, DP.rdk, [22, -4, 12, -8, 14, 14, 24, 14]);      // 등줄기와 어깨뼈의 그늘
    ball(g, DP.blk, 0, -28, 12, 13); ball(g, DP.red, 0, -28.6, 10.6, 11.6); col(g, DP.blk, [-11, -30, 11, -30, 10.6, -26, -10.6, -26]);      // 뒤통수와 두건의 띠
    g.fillStyle = DP.blk; g.beginPath(); seg(g, -20, 12, 24, -46, 4.4, 1); seg(g, 20, 12, -24, -46, 4.4, 1); g.fill();      // 등 뒤에서 엇갈린 두 칼집
    g.fillStyle = DP.edge; g.beginPath(); pk(g, [20, -40, 30, -48, 32, -45, 22, -37]); pk(g, [-20, -40, -30, -48, -32, -45, -22, -37]); g.fill(); g.fillStyle = DP.blk; g.beginPath(); pk(g, [27, -50, 36, -60, 39, -57, 30, -47]); pk(g, [-27, -50, -36, -60, -39, -57, -30, -47]); g.fill(); g.fillStyle = DP.red; g.fillRect(31, -56, 3, 3); g.fillRect(-34, -56, 3, 3);      // 어깨 위로 솟은 코등이와 손잡이
  });
  g.globalAlpha = 1;
} });

X.kind('dpool_bub', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)) * 0.62, a = fade(f, 0.7), bx = x + 12, by = y - 34, i;
  g.globalAlpha = a; ball(g, DP.blk, bx, by, 15 * e, 10 * e); ball(g, W, bx, by, 13.4 * e, 8.6 * e);
  g.fillStyle = DP.blk; g.beginPath(); for (i = -1; i <= 1; i++) disc(g, bx + i * 5 * e, by, 1.6 * e, 1.6 * e, 1); g.fill();
  g.globalAlpha = 1;
} });
function dpool(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'dpool', function (c) {
    c.o = [c.ux, c.uy]; c.dim(1.6).castPose(DP.red).pose('back', 0.1, 3).sfx('sword');
    c.fx('dpool_bub', { x: c.ux, y: c.uy, dur: 1.0 });
  }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 6); var n = max(1, to.length), mx = sx / n, my = sy / n;
    c.fx('dpool_whirl', { sx: c.o[0], sy: c.o[1], ex: mx, ey: my, dir: mx >= c.o[0] ? 1 : -1, dur: 0.75 });
    c.hits(function (x, y, k, u) { c.at(0.06 + k * 0.07, function () { c.sfx('slash'); c.burst(x, y - 0.4, [DP.red, DP.blade], 3, { spd: 60, up: 20, life: 0.3, size: 2 }); }); }, 6);
    c.at(0.4, function () { c.fx('dpool_sit', { x: mx, y: my + 0.4, to: to, sz: big ? 1.35 : 1.15, tb: 0.3, dur: big ? 1.1 : 1.0 }); });
    c.at(0.74, function () { c.boom('slam').shake(big ? 0.46 : 0.34).stop(big ? 0.09 : 0.07).light(mx, my, 50, DP.red, 0.7, 0.4); c.burst(mx, my - 0.4, [DP.red, DP.rdk, DP.blade], big ? 18 : 12, { spd: 90, up: 50, life: 0.5, size: 3 }); if (big) c.wash(DP.rdk, 0.08, 0.5); });
  });
}
dpool('w_dpool', false); dpool('w_dpool_x', true);


var JK = { pur: '#7a2ab8', dpur: '#2a0a3a', gas: '#b8ff3a', gdk: '#4a8a1a', red: '#e8243a', rdk: '#7a0a1a', box: '#9a4ad8', card: '#f8f4ec', ink: '#1a1418', tooth: '#fff8e8', mouth: '#1a0a12' };

X.kind('joker_flower', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.75), R = 10 * e, cx = x + p.s * 8, cy = y - 16, k = V.calmN ? 0 : time * 2, i;
  g.globalAlpha = a; [[JK.dpur, 0.62], [JK.pur, 0.5]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + k; disc(g, cx + cos(an) * R, cy + sin(an) * R, R * C[1], R * C[1], 1); } g.fill(); });
  ball(g, JK.gas, cx, cy, R * 0.5);
  g.globalAlpha = 1;
} });

X.kind('joker_gas', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x0 = p.sx * 16 + 8 + p.s * 8, y0 = p.sy * 16 - 14, q = out(u01(f / 0.16)), e = out(u01((f - 0.1) / 0.25)), sp = u01((f - 0.35) / 0.5), a = fade(f, 0.45), R = p.sz * e * (1 + sp * 0.6), k = V.calmN ? 0 : time * 1.5, i;
  g.globalAlpha = a * 0.8; g.strokeStyle = JK.gas; g.lineCap = 'round'; g.lineWidth = 7 * (1 - e * 0.6); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + t[0]) / 2, min(y0, t[1]) - 20, x0 + (t[0] - x0) * q, y0 + (t[1] - 10 - y0) * q); g.stroke(); g.lineCap = 'butt';
  if (e > 0) [[JK.gdk, 0.4, 9, 0.8], [JK.gas, 0.6, 7, 0.55]].forEach(function (C, j) { g.globalAlpha = a * C[1] * (1 - sp * 0.5); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < C[2]; i++) { var an = i / C[2] * PI * 2 + (j ? -k : k) * 0.3; disc(g, t[0] + cos(an) * R * C[3] * (1 + sp), t[1] - 14 + sin(an) * R * C[3] * 0.6 * (1 + sp), R * 0.45, R * 0.38, 1); } g.fill(); });      // 부풀었다 흩어지는 구름
  g.globalAlpha = 1;
} });

X.kind('joker_grin', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), e = out(u01(f / 0.25)), a = min(1, f * 5) * fade(f, 0.6), x = t[0], y = t[1] - 26 - 18 * e, Wd = p.sz * (0.6 + 0.4 * e), H = Wd * 0.42, i;
  g.globalAlpha = a; at(g, x, y, 0, 1, function () {
    col(g, JK.rdk, [-Wd * 1.1, -H * 0.5, -Wd * 0.7, -H * 0.1, 0, H * 0.05, Wd * 0.7, -H * 0.1, Wd * 1.1, -H * 0.5, Wd * 0.95, H * 0.2, Wd * 0.5, H * 0.9, 0, H * 1.1, -Wd * 0.5, H * 0.9, -Wd * 0.95, H * 0.2]);      // 입술의 그늘
    col(g, JK.red, [-Wd * 1.04, -H * 0.42, -Wd * 0.68, -H * 0.02, 0, H * 0.12, Wd * 0.68, -H * 0.02, Wd * 1.04, -H * 0.42, Wd * 0.88, H * 0.18, Wd * 0.46, H * 0.82, 0, H, -Wd * 0.46, H * 0.82, -Wd * 0.88, H * 0.18]);
    col(g, JK.mouth, [-Wd * 0.78, H * 0.08, 0, H * 0.22, Wd * 0.78, H * 0.08, Wd * 0.42, H * 0.66, 0, H * 0.8, -Wd * 0.42, H * 0.66]);      // 입 안
    g.fillStyle = JK.tooth; g.beginPath(); for (i = -3; i <= 3; i++) { var tx = i * Wd * 0.2, ty = H * 0.2 - abs(i) * H * 0.02; g.rect(tx - Wd * 0.085, ty, Wd * 0.17, H * 0.22); g.rect(tx - Wd * 0.07, H * 0.6 - abs(i) * H * 0.05 - H * 0.16, Wd * 0.14, H * 0.16); } g.fill();      // 위아래 이
  });
  g.globalAlpha = 1;
} });

X.kind('joker_cards', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), n = p.lean ? 6 : 12, i, C = [];
  for (i = 0; i < n; i++) { var q = u01((f - hs(i, 2) * 0.3) / 0.7); if (q <= 0 || q >= 1) continue; C.push([t[0] + (hs(i, 4) - 0.5) * 120 + sin(q * 6 + i) * 8, t[1] - 80 + q * 90, V.calmN ? 0.3 : q * 8 + i, cos(q * 9 + i), i]); }
  function card(c, a, m) { var co = cos(c[2]), si = sin(c[2]), j; for (j = 0; j < a.length; j += 2) { var lx = a[j] * c[3] * m, ly = a[j + 1] * m; g[j ? 'lineTo' : 'moveTo'](c[0] + lx * co - ly * si, c[1] + lx * si + ly * co); } g.closePath(); }      // 돌고 뒤집히는 카드의 네 귀
  g.globalAlpha = 0.9; [[JK.ink, [-5, -7, 5, -7, 5, 7, -5, 7], -1], [JK.card, [-4.2, -6.2, 4.2, -6.2, 4.2, 6.2, -4.2, 6.2], -1], [JK.red, [0, -3, 2.2, 0, 0, 3, -2.2, 0], 1], [JK.ink, [0, -3, 2.2, 0, 0, 3, -2.2, 0], 0]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); C.forEach(function (c) { if (L[2] < 0 || c[4] % 2 === L[2]) card(c, L[1], 1); }); g.fill(); });      // 글자 없이 붉은 마름모나 검은 마름모 하나
  g.globalAlpha = 1;
} });

X.kind('joker_box', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), bx = t[0] - p.s * 34, by = t[1], sp = out(u01((f - 0.15) / 0.12)), a = fade(f, 0.7), e = out(u01(f / 0.15)), i, hx = bx + p.s * 30 * sp, hy = by - 18 - 6 * sp;
  g.globalAlpha = a;
  col(g, JK.dpur, [bx - 13 * e, by, bx + 13 * e, by, bx + 13 * e, by - 24 * e, bx - 13 * e, by - 24 * e]); col(g, JK.box, [bx - 11 * e, by - 2, bx + 11 * e, by - 2, bx + 11 * e, by - 22 * e, bx - 11 * e, by - 22 * e]);
  col(g, JK.gas, [bx - 11 * e, by - 12 * e, bx, by - 22 * e, bx + 11 * e, by - 12 * e, bx, by - 2]);
  if (sp > 0) { g.strokeStyle = '#c8c8d0'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 8; i++) { var q = i / 8, px = bx + (hx - bx) * q, py = by - 22 + (hy - by + 22) * q + (i % 2 ? -4 : 4); g[i ? 'lineTo' : 'moveTo'](px, py); } g.stroke();
    ball(g, JK.dpur, hx, hy, 11, 10); ball(g, JK.red, hx, hy, 9.4, 8.6); ball(g, W, hx - p.s * 3, hy - 3, 2.6, 1.8); }
  g.globalAlpha = 1;
} });
function joker(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'joker', function (c) {
    var t = tgt(c), s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s];
    c.dim(T + 1.4).castPose(JK.pur).pose('back', 0.15, 2).sfx('magic');
    c.fx('joker_flower', { x: c.ux, y: c.uy, s: s, dur: T + 0.6 });
    if (big) c.fx('joker_box', { tid: t.id, lx: t.x, ly: t.y, s: s, dur: T + 0.7 });
  }, function (c) {
    var t = tgt(c);
    c.boom('poison').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(t.x, t.y, 40, JK.gas, 0.6, 0.5);
    c.fx('joker_gas', { sx: c.o[0], sy: c.o[1], s: c.o[2], tid: t.id, lx: t.x, ly: t.y, sz: big ? 38 : 32, dur: 1.0 });
    c.at(0.3, function () { c.fx('joker_grin', { tid: t.id, lx: t.x, ly: t.y, sz: big ? 34 : 28, dur: 1.0 }); c.sfx('taunt'); });
    c.at(0.2, function () { c.fx('joker_cards', { tid: t.id, lx: t.x, ly: t.y, lean: c.lite, dur: 1.2 }); });
    c.burst(t.x, t.y - 0.6, [JK.gas, JK.pur, JK.red], big ? 14 : 10, { spd: 60, up: 60, life: 0.7, size: 3 });
    if (big) c.sfx('punch').shake(0.3);
  });
}
joker('w_joker', false); joker('w_joker_x', true);


var FL = { red: '#e8202a', rdk: '#7a0a10', gold: '#ffd23a', core: '#fff8d8', dark: '#5a0a0a', wind: '#fff0b0' };

function runner(g, x, y, s, k) { pk(g, [x - s * 2, y - 18, x + s * 4, y - 19, x + s * 2, y - 9, x - s * 3, y - 9]); pk(g, [x - s, y - 9, x + s * (6 + k), y - 4, x + s * (9 + k), y, x + s * (7 + k), y + 1, x + s * 3, y - 3, x - s * 3, y - 7]); pk(g, [x - s * 3, y - 9, x - s * (8 + k), y - 4, x - s * (12 + k), y - 5, x - s * (12 + k), y - 3, x - s * 7, y - 2, x - s, y - 7]); pk(g, [x + s, y - 17, x + s * 9, y - 13, x + s * 8, y - 12, x, y - 15]); pk(g, [x, y - 17, x - s * 7, y - 13, x - s * 8, y - 14, x - s, y - 18]); g.moveTo(x + s * 4 + 3.4, y - 22); g.ellipse(x + s * 4, y - 22, 3.4, 3.4, 0, 0, PI * 2); }
X.kind('flash_ring', { L: 1, draw: function (g, p, f, time, V) {
  var P = [], i, j, sd = V.calmN ? 2 : Math.floor(time * 24);
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16]); }
  if (!P.length) return; var cx = 0, cy = 0; P.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= P.length; cy /= P.length; cy -= 6;
  var rx = p.sz, ry = p.sz * 0.5, e = out(u01(f / 0.12)), hd = (V.calmN ? 0.6 : f * (p.big ? 3.2 : 2.4)) * PI * 2, span = min(hd, PI * 1.6) * e, a = fade(f, 0.72);
  g.globalAlpha = a; g.lineCap = 'round';
  [[FL.dark, 10], [FL.red, 7], [FL.gold, 3.4], [FL.core, 1.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, hd - span, hd); g.stroke(); });      // 매끈한 타원의 끈
  g.fillStyle = FL.gold; g.beginPath(); for (j = 0; j < 5; j++) { var an = hd - span * hs(j, sd), bx = cx + cos(an) * rx, by = cy + sin(an) * ry, ox = cos(an) * (10 + 10 * hs(j + 3, sd)), oy = sin(an) * (6 + 6 * hs(j + 5, sd)) - 4; seg(g, bx, by, bx + ox * 0.5 + (hs(j, sd + 1) - 0.5) * 8, by + oy * 0.5, 1.6, 1); seg(g, bx + ox * 0.5 + (hs(j, sd + 1) - 0.5) * 8, by + oy * 0.5, bx + ox, by + oy, 1.4, 1); } g.fill();      // 튀는 노란 번개 가지
  g.fillStyle = FL.red; g.beginPath(); for (j = 0; j < 6; j++) { var b = hd - j * span / 6, rxp = cx + cos(b) * rx, ryp = cy + sin(b) * ry + 8; if (j * span / 6 > span) break; g.globalAlpha = a; runner(g, rxp, ryp, -sin(b) >= 0 ? 1 : -1, V.calmN ? 0 : sin(time * 30 + j * 2) * 3); } g.fill();      // 붉은 잔상 여섯
  var tw = u01((f - 0.4) / 0.3); if (tw > 0) { var ta = a * (1 - u01((f - 0.75) / 0.2)); for (j = 0; j < 5; j++) { var lv = j / 4, r = rx * (0.25 + lv * 0.5) * tw, yy = cy + 4 - lv * 60 * tw, tk = (V.calmN ? 0 : time * 9) + j; g.globalAlpha = ta * (0.9 - lv * 0.3); g.strokeStyle = j % 2 ? FL.wind : FL.gold; g.lineWidth = 5 - lv * 2; g.beginPath(); g.ellipse(cx, yy, r, r * 0.3, 0, tk, tk + PI * 1.4); g.stroke(); } }      // 안쪽에서 솟구치는 회오리
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function flash(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.96 으로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'flash', function (c) {
    c.dim(1.6).castPose(FL.gold).pose('sink', 0.1, 3).sfx('zap'); c.light(c.ux, c.uy - 0.6, 26, FL.gold, 0.5, 0.3);
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.boom('thunder').shake(big ? 0.38 : 0.28).stop(big ? 0.06 : 0.04);
    c.fx('flash_ring', { to: to, sz: big ? 50 : 42, big: big, dur: big ? 1.3 : 1.1 });
    c.hits(function (x, y, k, u) { c.at(k * 0.06, function () { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: -0.3, len: 32, w: 2.4, core: FL.dark, c: FL.gold, dur: 0.25 }); c.sfx('hit'); }); }, 6);
    c.at(0.5, function () { c.sfx('whirl').shake(0.24); if (big) { c.wash(FL.gold, 0.06, 0.3); c.sfx('thunderBig'); } });
  });
}
flash('w_flash', false); flash('w_flash_x', true);


var CW = { blk: '#14101c', sheen: '#8a6ab8', crack: '#fff0a8', claw: '#e8d8ff', pur: '#5a3a8a' };

X.kind('cat_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, a = fade(f, 0.7);
  g.lineCap = 'round';
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var q = out(u01((f - i * 0.12) / 0.16)), tx = w.x * 16 + 8, ty = w.y * 16 - 8, sx = x + 4, sy = y - 14, s = i % 2 ? 1 : -1, mx = (sx + tx) / 2 + s * 40, my = min(sy, ty) - 40, ex = sx + (tx - sx) * q, ey = sy + (ty - sy) * q; if (q <= 0) continue;
    g.globalAlpha = a; [[CW.blk, 5], [CW.sheen, 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + (mx - sx) * q, sy + (my - sy) * q, ex, ey); g.stroke(); });
    if (q >= 1) { var z = u01((f - i * 0.12 - 0.16) / 0.15); if (z < 1) { g.globalAlpha = a * (1 - z); g.fillStyle = CW.crack; g.beginPath(); for (var j = 0; j < 6; j++) { var an = j / 6 * PI * 2; seg(g, tx, ty, tx + cos(an) * (6 + 12 * z), ty + sin(an) * (6 + 12 * z), 2, 1); } g.fill(); } } }      // 딱
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });

X.kind('cat_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.16)), a = fade(f, 0.5), Lc = p.sz, i;
  g.globalAlpha = a;
  for (i = -1; i <= 1; i++) { var ox = x + i * 12, x0 = ox - Lc * 0.45, y0 = y - 10 - Lc * 0.5, x1 = x0 + (Lc * 0.9) * q, y1 = y0 + Lc * q;
    g.fillStyle = CW.pur; frame(g, (x0 + x1) / 2, (y0 + y1) / 2, Math.atan2(y1 - y0, x1 - x0), function () { var l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) / 2; U.lens(g, -l, l, 7); g.fill(); g.fillStyle = CW.claw; U.lens(g, -l, l, 3.4); g.fill(); }); }
  if (p.ears) { var e = out(u01(f / 0.2)); g.globalAlpha = a * 0.9; g.fillStyle = CW.blk; poly(g, [p.ux - 26 * e, p.uy - 20, p.ux - 18 * e, p.uy - 56 * e, p.ux - 4 * e, p.uy - 30 * e, p.ux + 4 * e, p.uy - 30 * e, p.ux + 18 * e, p.uy - 56 * e, p.ux + 26 * e, p.uy - 20]); g.fillStyle = CW.crack; disc(g, p.ux - 8 * e, p.uy - 24, 3, 1.6); g.fill(); disc(g, p.ux + 8 * e, p.uy - 24, 3, 1.6); g.fill(); }      // 귀와 두 눈
  g.globalAlpha = 1;
} });
function catwoman(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'catwoman', function (c) { c.dim(T + 1.2).castPose(CW.sheen).pose('back', T, 3).sfx('swoosh'); }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 6); var n = max(1, to.length);
    c.fx('cat_whip', { x: c.ux, y: c.uy, to: to, dur: 1.0 });
    to.forEach(function (id, i) { c.at(i * 0.12 + 0.14, function () { c.sfx('hf_whip').shake(0.14); }); });
    c.at(0.62, function () { c.boom('slash').shake(big ? 0.38 : 0.28).stop(0.06); c.fx('cat_claw', { x: sx / n, y: sy / n, ux: c.ux * 16 + 8, uy: c.uy * 16 + 4, sz: big ? 80 : 66, ears: big, dur: 0.7 }); });
  });
}
catwoman('w_catwoman', false); catwoman('w_catwoman_x', true);


var HS = { red: '#ff3a2a', core: '#fff0e8', gun: '#2a2a30', hull: '#c8c4bc', shade: '#7a766e', glow: '#8ac8ff' };

X.kind('han_gun', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)), a = fade(f, 0.8), kick = u01((f - p.tf) / 0.06) * (1 - u01((f - p.tf - 0.08) / 0.2)), S = 1.5 * e;
  frame(g, x + cos(p.a) * 14, y - 12 + sin(p.a) * 14, p.a - kick * 0.4 * p.s, function () {
    g.scale(S, S * p.s); g.globalAlpha = a;
    g.fillStyle = HS.gun; poly(g, [-6, -4, 18, -4, 22, -2, 22, 2, 6, 2, 3, 12, -3, 12, -2, 2, -6, 2]); g.fillStyle = HS.shade; g.fillRect(0, -6, 12, 2); g.fillRect(14, -1, 8, 1);      // 몸체 · 손잡이 · 조준경
    if (kick > 0) { g.fillStyle = HS.red; disc(g, 26, 0, 6 * kick, 4 * kick); g.fill(); g.fillStyle = HS.core; disc(g, 26, 0, 2.6 * kick, 1.8 * kick); g.fill(); }
  });
  g.globalAlpha = 1;
} });

X.kind('han_bolt', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x0 = p.sx * 16 + 8, y0 = p.sy * 16 - 10, q = u01(f / 0.6), px = x0 + (t[0] - x0) * q, py = y0 + (t[1] - 8 - y0) * q, an = Math.atan2(t[1] - 8 - y0, t[0] - x0);
  if (q >= 1) return;
  frame(g, px, py, an, function () { g.fillStyle = HS.red; U.lens(g, -16, 6, 5); g.fill(); g.fillStyle = HS.core; U.lens(g, -12, 4, 2); g.fill(); });
} });

X.kind('han_ship', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = u01(f / 0.9), R = p.sz, cx = t[0] - p.s * (110 - 220 * q), cy = t[1] - 30 - 8 * sin(q * PI), a = min(1, f * 6) * fade(f, 0.85);
  frame(g, cx, cy, p.s < 0 ? PI : 0, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = '#000'; disc(g, 0, 40, R * 0.9, R * 0.22); g.fill(); g.globalAlpha = a;
    g.fillStyle = HS.shade; disc(g, 0, 0, R, R * 0.42); g.fill(); g.fillStyle = HS.hull; disc(g, 0, -1, R * 0.92, R * 0.36); g.fill();
    g.fillStyle = HS.shade; poly(g, [R * 0.6, -R * 0.2, R * 1.45, -R * 0.15, R * 1.45, -R * 0.03, R * 0.7, -R * 0.02]); poly(g, [R * 0.6, R * 0.2, R * 1.45, R * 0.15, R * 1.45, R * 0.03, R * 0.7, R * 0.02]);      // 앞의 두 갈래
    g.fillStyle = HS.hull; disc(g, R * 0.35, R * 0.4, R * 0.18, R * 0.1); g.fill(); g.fillStyle = HS.gun; disc(g, R * 0.45, R * 0.4, R * 0.07, R * 0.05); g.fill();      // 조종석
    g.fillStyle = HS.shade; disc(g, 0, -2, R * 0.22, R * 0.09); g.fill(); g.fillStyle = HS.glow; g.fillRect(-R * 1.0, -R * 0.12, 3, R * 0.24);      // 가운데 접시와 뒤의 푸른 불
  });
  g.globalAlpha = 1;
} });
function han(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'hansolo', function (c) {
    var t = tgt(c), s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy];
    c.dim(T + (big ? 1.3 : 0.9)).castPose(HS.red).sfx('hf_gun');
    c.fx('han_gun', { x: c.ux, y: c.uy, s: s, a: s < 0 ? c.ang + PI : c.ang, tf: T / (T + 0.6), dur: T + 0.6 });
    if (big) c.fx('han_ship', { tid: t.id, lx: t.x, ly: t.y, s: s, sz: 40, dur: T + 1.2 });
  }, function (c) {
    var t = tgt(c);
    [0, 0.07, 0.14].forEach(function (z, i) { c.at(z, function () { c.fx('han_bolt', { sx: c.o[0], sy: c.o[1], tid: t.id, lx: t.x, ly: t.y, dur: 0.16 }); c.sfx('hf_laser'); }); });
    c.at(0.12, function () { c.boom('hit').shake(big ? 0.4 : 0.3).stop(0.06).light(t.x, t.y, 40, HS.red, 0.7, 0.3); c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 38 : 30, w: 3, c: HS.red, dust: HS.gun, dur: 0.4 }); c.burst(t.x, t.y - 0.5, [HS.red, HS.core, HS.gun], 10, { spd: 80, up: 40, life: 0.5, size: 2 }); });
    if (big) c.at(0.4, function () { c.fx('beam', { x0: t.x - 1, y0: t.y - 3, x1: t.x, y1: t.y - 0.3, w: 2.4, c: HS.red, c2: HS.core, dur: 0.2 }); c.fx('beam', { x0: t.x + 1, y0: t.y - 3, x1: t.x + 0.3, y1: t.y - 0.3, w: 2.4, c: HS.red, c2: HS.core, dur: 0.2 }); c.boom('boom').shake(0.36); c.fx('crack', { x: t.x, y: t.y + 0.2, r: 28, n: 8, c: HS.red, dur: 2 }); });
  });
}
han('w_hansolo', false); han('w_hansolo_x', true);


var MD = { steel: '#d8dce4', mid: '#9aa0ac', dark: '#3a3e48', ink: '#0a0a10', shine: '#ffffff', cape: '#6a4a2a', capedk: '#3a2816', flame: '#ff8a2a', hot: '#ffe08a', smoke: '#d8d4cc' };

function mandoBust(g, lt, arm) {
  col(g, MD.capedk, [-8, -40, -20, -30, -30, 4, -12, 0, -4, -8]); col(g, MD.cape, [-8, -40, -18, -30, -26, 2, -12, -2, -5, -10]);      // 뒤로 드리운 망토
  col(g, MD.dark, [-10, -38, 10, -38, 12, -20, 9, 0, -9, 0, -11, -20]); col(g, MD.mid, [-6, -36, 8, -36, 9, -22, 5, -14, -5, -14, -7, -24]);      // 가슴과 갑옷
  col(g, MD.steel, [-12, -40, -2, -44, 6, -40, 4, -32, -10, -32]); col(g, MD.steel, [6, -40, 14, -38, 16, -30, 9, -30]);      // 어깨 판
  g.fillStyle = MD.dark; g.beginPath(); seg(g, 9, -34, 18 + arm * 2, -26 - arm * 2, 6, 1); seg(g, 18 + arm * 2, -26 - arm * 2, 27 + arm * 4, -30 - arm * 4, 5, 1); g.fill(); col(g, MD.steel, [24 + arm * 4, -34 - arm * 4, 31 + arm * 4, -32 - arm * 4, 30 + arm * 4, -27 - arm * 4, 23 + arm * 4, -28 - arm * 4]);      // 앞으로 든 팔과 손목 덮개
  g.save(); g.beginPath(); g.moveTo(-11, -44); g.quadraticCurveTo(-12, -66, 2, -68); g.quadraticCurveTo(16, -67, 15, -50); g.lineTo(14, -42); g.lineTo(4, -40); g.lineTo(-10, -42); g.closePath(); g.fillStyle = MD.mid; g.fill(); g.clip();
  g.fillStyle = MD.steel; g.beginPath(); g.moveTo(-4, -70); g.quadraticCurveTo(14, -68, 14, -50); g.lineTo(14, -40); g.lineTo(-2, -40); g.closePath(); g.fill();      // 빛을 받은 쪽
  g.fillStyle = MD.ink; g.beginPath(); g.moveTo(-4, -56); g.quadraticCurveTo(6, -58, 16, -56); g.lineTo(16, -52); g.quadraticCurveTo(10, -53, 9, -52); g.lineTo(8.6, -42); g.lineTo(6, -42); g.lineTo(5.4, -52); g.quadraticCurveTo(0, -52, -4, -52); g.closePath(); g.fill();      // 휜 눈가리개 (옆으로 돌아 한쪽으로 치우친다)
  g.globalAlpha *= 0.7; g.fillStyle = MD.shine; g.beginPath(); seg(g, -16 + lt * 36, -72, -26 + lt * 36, -38, 3, 1); g.fill(); g.restore();      // 흐르는 빛
}
X.kind('mando_bust', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.22)), a = fade(f, 0.75), lt = V.calmN ? 0.5 : (f * 2.2) % 1.4, arm = out(u01((f - 0.15) / 0.2));
  g.globalAlpha = a; at(g, x - p.s * 12, y + 30, 0, [p.s * p.sz * e, p.sz * e], function () { mandoBust(g, lt, arm); });      // 쓴 이 뒤쪽에 허리부터
  g.globalAlpha = 1;
} });

X.kind('mando_flame', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.15)), a = fade(f, 0.5), fl = V.calmN ? 1 : 0.85 + 0.3 * hs(Math.floor(time * 30), 7), i;
  at(g, x, y, p.a, 1, function () { [[MD.flame, 1, 9], [MD.hot, 0.7, 5], [W, 0.4, 2.4]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; U.lens(g, 0, p.len * q * C[1] * fl, C[2] * fl); g.fill(); });
    g.globalAlpha = a * 0.6; g.fillStyle = MD.flame; g.beginPath(); for (i = 0; i < 5; i++) { var d = p.len * q * (0.3 + i * 0.15), o = (hs(i, Math.floor(time * 20)) - 0.5) * 14; disc(g, d, o, 3 + i, 3 + i, 1); } g.fill(); });
  g.globalAlpha = 1;
} });

X.kind('mando_birds', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 6, cxp = x + (hs(i, 3) - 0.5) * 80, cyp = y - 34 - hs(i, 5) * 20, q = u01((f - i * 0.04) / 0.45), P = function (z) { var u = 1 - z; return [u * u * x + 2 * u * z * cxp + z * z * tx, u * u * y + 2 * u * z * cyp + z * z * ty]; };
    if (q <= 0) continue;
    if (q < 1) { g.fillStyle = MD.smoke; g.globalAlpha = 0.55; g.beginPath(); for (j = 1; j <= 7; j++) { var z = max(0, q - j * 0.04), pt = P(z); disc(g, pt[0], pt[1], 2 + j * 0.8, 2 + j * 0.8, 1); } g.fill();      // 꼬리
      var h = P(q), h2 = P(min(1, q + 0.02)); g.globalAlpha = 1; at(g, h[0], h[1], Math.atan2(h2[1] - h[1], h2[0] - h[0]), 1.7, function () { col(g, MD.dark, [-5, -1.6, 3, -1.6, 6, 0, 3, 1.6, -5, 1.6]); col(g, MD.hot, [-5, -1, -8, 0, -5, 1]); }); }
    else { var z2 = u01((f - i * 0.04 - 0.45) / 0.2); if (z2 < 1) { g.globalAlpha = 1 - z2; g.fillStyle = MD.flame; g.beginPath(); star(g, tx, ty, 6 + 10 * z2, 6); g.fill(); ball(g, MD.hot, tx, ty, 3 + 4 * z2); } } }      // 꽂혀 터진다
  g.globalAlpha = 1;
} });
function mando(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mando', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s]; c.dim(T + 1.3).castPose(MD.steel).pose('rise', T, 2).sfx('stibuClang');
    c.fx('mando_bust', { x: c.ux, y: c.uy, s: s, sz: big ? 1.2 : 1.05, dur: T + 1.1 });
  }, function (c) {
    var to = [], s = c.o[2], z = big ? 1.2 : 1.05, wx = c.ux + s * (-12 + 31 * z) / 16, wy = c.uy + (30 - 35 * z) / 16, tx = 0, ty = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); tx += x; ty += y; } }, 8); var n = max(1, to.length), fa = to.length ? Math.atan2(ty / n - wy, tx / n - wx) : (s > 0 ? 0 : PI);      // 손목 자리 (그림과 같은 셈)
    c.fx('mando_flame', { x: wx, y: wy, a: fa, len: big ? 70 : 56, dur: 0.55 }); c.sfx('fireRoar');
    c.boom('whirl').shake(big ? 0.36 : 0.26).stop(big ? 0.06 : 0.04);
    c.at(0.15, function () { c.fx('mando_birds', { x: wx, y: wy, to: to, dur: big ? 1.0 : 0.9 }); c.sfx('fallWhistle'); });
    c.at(0.6, function () { c.sfx('boom').shake(big ? 0.4 : 0.3); c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 52 : 44, w: 4, c: MD.flame, dust: MD.smoke, dur: 0.5 }); });
    c.hits(function (x, y, k) { c.at(0.62 + k * 0.03, function () { c.burst(x, y - 0.3, [MD.flame, MD.hot, MD.smoke], 4, { spd: 60, up: 50, grav: 120, life: 0.5, size: 2 }); }); }, 8);
  });
}
mando('w_mando', false); mando('w_mando_x', true);


var BB = { armor: '#5a6a48', adk: '#2a3220', light: '#8a9a6a', visor: '#0a0a10', red: '#a8301e', cape: '#5a3a24', flame: '#ffb03a', hot: '#fff0b0', shot: '#ff6a2a', smoke: '#c8c4bc', sdk: '#6a665e' };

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
X.kind('boba_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f / 0.85)), px = x + cos(p.a) * p.len * q, py = y + 6 - sin(q * PI) * 10 + sin(p.a) * p.len * q, a = min(1, f * 8) * fade(f, 0.88), S = p.sz, fl = V.calmN ? 1 : 0.8 + 0.4 * hs(Math.floor(time * 30), 3), k = V.calmN ? 0 : sin(time * 18) * 3;
  g.globalAlpha = a * 0.3; ball(g, '#000', px, y + 6 + sin(p.a) * p.len * q, 14 * S, 4 * S);
  g.globalAlpha = a; at(g, px, py, -0.3 * p.s, [S * p.s, S], function () { bobaFig(g, k, fl); });
  g.globalAlpha = 1;
} });

X.kind('boba_rocket', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.35)), ex = x + cos(p.a) * p.len * q, ey = y + sin(p.a) * p.len * q, a = fade(f, 0.55), i, b = u01((f - 0.35) / 0.5);
  [[BB.sdk, 1.25, 0.5], [BB.smoke, 1, 0.75]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 10; i++) { var z = i / 10 * q, sx = x + cos(p.a) * p.len * z, sy = y + sin(p.a) * p.len * z - i * 1.4 - b * 10; disc(g, sx, sy, (3 + i * 0.9 + b * 4) * C[1], (3 + i * 0.9 + b * 4) * C[1], 1); } g.fill(); });      // 연기 꼬리
  if (q < 1) { g.globalAlpha = 1; at(g, ex, ey, p.a, 1, function () { col(g, BB.red, [-7, -2.4, 5, -2.4, 9, 0, 5, 2.4, -7, 2.4]); col(g, BB.flame, [-7, -2, -14, 0, -7, 2]); }); }
  if (b > 0) { var R = p.sz * out(b), ba = 1 - u01((b - 0.4) / 0.6); g.globalAlpha = ba * 0.7; g.fillStyle = BB.sdk; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2; disc(g, ex + cos(an) * R * 0.7, ey - 10 + sin(an) * R * 0.45 - b * 14, R * 0.4, R * 0.36, 1); } g.fill();      // 연기
    g.globalAlpha = ba; g.fillStyle = BB.flame; g.beginPath(); star(g, ex, ey - 8, R * 0.9, 9); g.fill(); ball(g, BB.hot, ex, ey - 8, R * 0.45, R * 0.4); }      // 불꽃
  g.globalAlpha = 1;
} });
function boba(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'boba', function (c) {
    c.o = [c.ux, c.uy]; c.dim(B[2] + 1.0).castPose(BB.flame).pose('rise', B[0], 3).sfx('hf_fire');
    c.fx('boba_fly', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: c.tiles.length * 16, sz: big ? 1.4 : 1.25, dur: B[2] + 0.5 });
  }, function (c, i) {
    var last = i === B.length - 1, L = c.tiles.length, z = (B[i] + 0.1) / (B[2] + 0.5) / 0.85, fx0 = c.o[0] + cos(c.ang) * L * z, fy0 = c.o[1] - 0.9 + sin(c.ang) * L * z;
    c.hits(function (x, y, k) { if (k < 4) c.fx('beam', { x0: fx0, y0: fy0, x1: x, y1: y - 0.3, w: last ? 2.4 : 1.8, c: BB.shot, c2: BB.hot, dur: 0.14 }); c.burst(x, y - 0.3, [BB.shot, BB.hot, BB.adk], 3, { spd: 50, up: 30, life: 0.35, size: 2 }); }, 6);
    c.sfx('hf_laser').shake(last ? 0.3 : 0.16).stop(last ? 0.05 : 0.02);
    if (last && big) { var ex = c.o[0] + cos(c.ang) * L * 0.9, ey = c.o[1] + sin(c.ang) * L * 0.9; c.fx('boba_rocket', { x: fx0, y: fy0, a: Math.atan2(ey - fy0, ex - fx0), len: Math.sqrt((ex - fx0) * (ex - fx0) + (ey - fy0) * (ey - fy0)) * 16, sz: 58, dur: 1.1 }); c.at(0.38, function () { c.boom('boom').shake(0.46).stop(0.09).light(ex, ey, 56, BB.flame, 0.85, 0.45); c.fx('shock', { x: ex, y: ey, r0: 6, r: 58, w: 5, c: BB.flame, dust: BB.sdk, dur: 0.5 }); c.burst(ex, ey - 0.5, [BB.flame, BB.hot, BB.red, BB.sdk], 18, { spd: 90, up: 70, grav: 140, life: 0.7, size: 3 }); c.fx('crack', { x: ex, y: ey + 0.2, r: 32, n: 8, c: BB.red, dur: 2 }); }); }
    else if (last) c.fx('crack', { x: c.o[0] + cos(c.ang) * L * 0.6, y: c.o[1] + sin(c.ang) * L * 0.6 + 0.2, r: 26, n: 7, c: BB.shot, dur: 1.6 });
  });
}
boba('w_boba', false); boba('w_boba_x', true);


var PU = { fur: '#e8962a', fdk: '#a85a14', cream: '#fbe6c0', pink: '#f0909a', hat: '#3a2414', hdk: '#1e120a', plume: '#f4f0e0', blade: '#e8eef4', eye: '#1a1208', iris: '#9ad84a', shine: '#ffffff', star: '#fff6c8' };

function pussFace(g, big, sw, k) {
  var s, i, E = [-11, 11], ry = 9.6 * (1 - sw * 0.62), pw = sw > 0 ? 1.6 : 1.6 + big * 4.6;
  g.fillStyle = PU.fdk; g.beginPath(); pk(g, [-26, -38, -22, -62, -8, -48]); pk(g, [26, -38, 22, -62, 8, -48]); disc(g, 0, -30, 30, 24, 1); g.fill();      // 귀와 머리의 그늘
  g.fillStyle = PU.fur; g.beginPath(); disc(g, 0, -31, 28, 22.4, 1); g.fill();
  g.fillStyle = PU.pink; g.beginPath(); pk(g, [-22, -42, -20, -56, -12, -47]); pk(g, [22, -42, 20, -56, 12, -47]); pk(g, [-3, -25, 3, -25, 0, -21.6]); g.fill();      // 귀 안과 코
  g.fillStyle = PU.fdk; g.beginPath(); pk(g, [-6, -52, 0, -44, 6, -52, 3, -53, 0, -48, -3, -53]); E.forEach(function (ex) { disc(g, ex, -34, 9.4, ry + 1, 1); }); g.fill();      // 이마 무늬와 눈테
  g.fillStyle = PU.cream; g.beginPath(); disc(g, -7, -20, 10, 7.4, 1); disc(g, 7, -20, 10, 7.4, 1); g.fill();      // 주둥이
  g.strokeStyle = PU.hdk; g.lineWidth = 1; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -21.6); g.lineTo(0, -19); g.moveTo(-4, -17.4); g.quadraticCurveTo(-2, -16, 0, -19); g.quadraticCurveTo(2, -16, 4, -17.4);
  for (s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) { g.moveTo(s * 12, -21 + i * 2.4); g.lineTo(s * (34 + k), -24 + i * 4.6); } g.stroke(); g.lineCap = 'butt';      // 입과 수염
  g.fillStyle = PU.iris; g.beginPath(); E.forEach(function (ex) { disc(g, ex, -34, 8.4, ry, 1); }); g.fill();
  g.fillStyle = PU.eye; g.beginPath(); E.forEach(function (ex) { disc(g, ex, -34, min(7.9, pw), max(0.6, ry - 0.6), 1); }); g.fill();      // 세로 눈동자가 커진다 (sw 면 다시 실눈)
  if (big > 0.4 && !sw) { g.fillStyle = PU.shine; g.beginPath(); E.forEach(function (ex) { disc(g, ex - 2.6, -37.6, 2.6 * big, 2.6 * big, 1); disc(g, ex + 2.4, -31, 1.2 * big, 1.2 * big, 1); }); g.fill(); }
  col(g, PU.hdk, [-30, -4, 30, -4, 26, 4, -26, 4]); g.fillStyle = PU.hat; g.beginPath(); pk(g, [-28, -3, 28, -3, 24, 2.4, -24, 2.4]); pk(g, [-14, -3, -12, -14, 0, -17, 12, -14, 14, -3]); g.fill();      // 앞에 쥔 모자
  g.fillStyle = PU.plume; g.beginPath(); g.moveTo(8, -12); g.quadraticCurveTo(30, -30, 42, -10); g.quadraticCurveTo(28, -20, 10, -7); g.closePath(); g.fill();      // 깃털
  g.fillStyle = PU.fdk; g.beginPath(); disc(g, -13, -2, 7, 6, 1); disc(g, 13, -2, 7, 6, 1); g.fill(); g.fillStyle = PU.fur; g.beginPath(); disc(g, -13, -2.6, 6, 5, 1); disc(g, 13, -2.6, 6, 5, 1); g.fill();
  g.fillStyle = PU.cream; g.beginPath(); for (i = -1; i <= 1; i++) { disc(g, -13 + i * 3, 1.4, 1.4, 1.2, 1); disc(g, 13 + i * 3, 1.4, 1.4, 1.2, 1); } g.fill();      // 모자 챙을 쥔 두 앞발
}
X.kind('puss_face', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.18)), big = out(u01((f - 0.12) / 0.3)), sw = f > p.sf ? 1 : 0, a = fade(f, 0.82), k = V.calmN ? 0 : sin(time * 6) * 1.5;
  g.globalAlpha = a; at(g, x + p.s * 18, y + 6, (V.calmN ? 0 : sin(time * 3) * 0.04) - sw * 0.1 * p.s, [p.sz * e, p.sz * e], function () { pussFace(g, big, sw, k); });
  g.globalAlpha = 1;
} });

X.kind('puss_star', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 4 : 7, i, a = fade(f, 0.55);
  for (i = 0; i < n; i++) { var z = u01((f - i * 0.04) / 0.12) * (1 - u01((f - i * 0.04 - 0.16) / 0.14)), last = i === n - 1, dd = (i + 1) / n * p.len, cx = x + cos(p.a) * dd, cy = y - 10 + sin(p.a) * dd + (last ? 0 : (hs(i, 3) - 0.5) * 16), an = p.a + (hs(i, 5) - 0.5) * 0.4; if (z <= 0) continue;
    g.globalAlpha = a * z; g.fillStyle = PU.blade; at(g, cx - cos(an) * 10, cy - sin(an) * 10, an, 1, function () { U.lens(g, -18, 10, 1.8); g.fill(); });
    var R = (last ? 20 : 9) * z; g.fillStyle = PU.fur; g.beginPath(); star(g, cx, cy, R * 1.2, last ? 5 : 4); g.fill(); g.fillStyle = PU.star; g.beginPath(); star(g, cx, cy, R, last ? 5 : 4); g.fill(); }
  g.globalAlpha = 1;
} });
function puss(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'puss', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy]; c.dim(1.4).castPose(PU.fur).sfx('swoosh');
    c.fx('puss_face', { x: c.ux, y: c.uy, s: s, sz: big ? 1.2 : 1.0, sf: 0.55, dur: 0.85 });
  }, function (c) {
    var L = c.tiles.length * 16, x = c.o[0], y = c.o[1];
    c.at(0.42, function () { c.boom('sword').shake(big ? 0.38 : 0.28).stop(big ? 0.07 : 0.05); c.fx('puss_star', { x: x, y: y, a: c.ang, len: L, lean: c.lite, dur: 0.8 }); });      // 홱 바뀌어 찌른다 (피해는 엔진대로 먼저 들어가 있다)
    c.fx('uf_scar', { x: x + cos(c.ang) * 0.6, y: y + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 2, c: PU.fur, c2: PU.blade, grow: 0.15, dur: 1.4 });
    c.hits(function (hx, hy, k, u) { c.at(0.45 + k * 0.04, function () { c.fx('uf_slit', { x: hx, y: hy, tid: u && u.id, lx: hx, ly: hy, jx: 0, jy: -4, a: c.ang + 0.3, len: 26, w: 2, core: PU.fdk, c: PU.blade, dur: 0.25 }); c.sfx('pike_thrust'); }); }, 6);
  });
}
puss('w_puss', false); puss('w_puss_x', true);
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


both(function (big) {
  var B = big ? [0.52, 1.08] : [0.56];
  if (!U.combo('w_robinhood' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1.8], k: 1.03, desc: '최대 8칸. 화살을 꽂고, 그 화살을 가르는 화살을 또 쏜다. 적 하나에 모두 더해 450% (표식이면 1.4배), 갈라진 화살이 곁의 둘에게 70%. 둘레 3칸 아군의 게이지 +30.' } : { beats: B, w: [1], k: 1 })) return;
  reg('robinhood', big, {
    motion: big ? '첫 화살을 뒤에서 갈라 두 쪽 내기' : '',
    cast: function (c) { DS.solstice.bow(open(c), big); },
    chain: function (c, from, to) { DS.solstice.branch(c, from, to); },
    beat: function (c, i, last) { DS.solstice.bowBeat(c, i, last); },
    cancel: function (c) { DS.solstice.cancel(c); }
  });
});


var OR = { orange: '#ff9a2e', gold: '#ffd05c', pale: '#fff4d2', deep: '#b8520e', blue: '#8fd8ff' };
function fairy(g, w, c1) {      // 머리핀에서 나온 작은 요정: 뾰족한 두 날개와 몸
  g.fillStyle = c1; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-8, s * 5 * w, -13, s * 11 * w); g.quadraticCurveTo(-3, s * 9 * w, 3, 0); g.fill(); }); g.fillStyle = OR.pale; lens(g, -6, 8, 2.6); g.fill(); ball(g, OR.pale, 6, 0, 2.6);
}

X.kind('orihime_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / 0.45)), a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.4)), v = veil(el, p.dur), RX = p.big ? 76 : 62, RY = p.big ? 46 : 36, Y = y - 6, i, n = p.big ? 6 : 2, tm = V.calmN ? 0.4 : el; g.globalAlpha = v * 0.17 * q; ball(g, OR.orange, x, Y, RX * q, RY * q); g.globalAlpha = v * 0.13 * q; ball(g, OR.gold, x, Y - RY * 0.2, RX * 0.72 * q, RY * 0.6 * q); g.globalAlpha = a * 0.9; g.fillStyle = OR.orange; ring(g, x, Y, RX, RY, 2.4 * q); g.fillStyle = OR.pale; ring(g, x, Y, RX - 0.8, RY - 0.8, 0.9 * q);
  if (p.big) { var o = X.ease(u01((el - 0.25) / 0.5)); at(g, x, y - 52, tm * 0.35, o, function () { for (i = 0; i < 6; i++) at(g, 0, 0, i * PI / 3, 1, function () { lay(g, a * (0.35 + 0.6 * v), OR.orange, OR.orange, OR.pale, function (m) { g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(18, -12 * m, 36 + 3 * m, 0); g.quadraticCurveTo(18, 12 * m, 5, 0); g.fill(); }); g.fillStyle = OR.deep; lens(g, 10, 30, 0.8); g.fill(); }); g.globalAlpha = a; ball(g, OR.deep, 0, 0, 6.6); ball(g, OR.gold, 0, 0, 5); }); }
  for (i = 0; i < (p.lean ? 8 : 16); i++) { var z = i * 2.4, b = 1 - X.ease(u01((el - 0.3 - 0.02 * i) / 0.6)), R = 0.3 + 0.6 * hs(i, 3) + 0.8 * b; g.globalAlpha = v * u01(el * 5) * (0.35 + 0.65 * b); at(g, x + cos(z - b * 2.2) * RX * R, Y + sin(z - b * 2.2) * RY * R - 16 * b, b * 7 + i, 1, function () { col(g, i % 3 ? OR.gold : OR.pale, [-4, 2, 0, -4.4, 4, 2.6]); }); }
  for (i = 0; i < n; i++) { z = i / n * PI * 2 + (p.big ? 0 : PI) + tm * (p.big ? 2.2 : 3) + q * PI; at(g, x + cos(z) * RX, Y + sin(z) * RY, Math.atan2(cos(z) * RY, -sin(z) * RX), 1, function () { g.globalAlpha = a; g.fillStyle = OR.gold; g.globalAlpha = a * 0.5; lens(g, -34, 2, 3); g.fill(); g.globalAlpha = a; fairy(g, V.calmN ? 0.8 : 0.55 + 0.45 * Math.abs(sin(el * 14 + i)), i % 2 ? OR.blue : OR.gold); }); } g.globalAlpha = 1;
} });

X.kind('orihime_back', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.12, 0.35), i, z = -PI / 2 - (V.calmN ? 0.6 : f * 9); at(g, x, y - 3, 0, 0.7 + 0.3 * out(f * 4), function () { g.globalAlpha = a * 0.8; g.fillStyle = OR.orange; ring(g, 0, 0, 14, 14, 1.5); for (i = 0; i < 12; i++) at(g, 0, 0, i * PI / 6, 1, function () { box(g, OR.gold, 10, -0.6, i % 3 ? 2 : 3.4, 1.2); }); g.globalAlpha = a * 0.35; g.fillStyle = OR.gold; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 12, z, z + 1.7); g.fill(); g.globalAlpha = a; at(g, 0, 0, z, 1, function () { box(g, OR.pale, 0, -0.9, 11, 1.8); }); at(g, 0, 0, z * 0.4, 1, function () { box(g, OR.pale, 0, -1.1, 7, 2.2); }); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('hippocrates', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(OR.orange).pose('rise', 0.4, 3).sfx('chant').light(c.ux, c.uy, 44, OR.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('orihime_dome', { x: x, y: y, big: big, lean: c.lite, dur: big ? 1.85 : 1.6 }); c.sfx('ward'); [0.3, 0.45, 0.6].forEach(function (t) { c.at(t, function () { c.sfx('runeTick'); }); }); c.at(0.7, function () { c.boom('heal').light(x, y, 44, OR.gold, 0.6, 0.4); if (big) c.sfx('shield').ring(x, y, 62, OR.orange, { dur: 0.6, w: 2 }); }); gift(c, 0.65, [OR.gold, OR.orange, OR.pale], function (ax, ay) { c.fx('orihime_back', { x: ax, y: ay, dur: 0.85 }); }); }
  });
});


var WY = { steel: '#d5dce8', mid: '#97a3b8', dark: '#4d566a', ink: '#262b38', brass: '#e0a640', red: '#d8443a', warm: '#ffe3a0', spark: '#fff6cc' };
function gear(g, r, n, c1, c2) { var i; g.fillStyle = c1; g.beginPath(); for (i = 0; i < n; i++) { var z = i / n * PI * 2, h = PI / n; g.lineTo(cos(z - h * 0.75) * r * 0.82, sin(z - h * 0.75) * r * 0.82); g.lineTo(cos(z - h * 0.45) * r, sin(z - h * 0.45) * r); g.lineTo(cos(z + h * 0.45) * r, sin(z + h * 0.45) * r); g.lineTo(cos(z + h * 0.75) * r * 0.82, sin(z + h * 0.75) * r * 0.82); } g.closePath(); g.fill(); ball(g, c2, 0, 0, r * 0.62); ball(g, c1, 0, 0, r * 0.46); ball(g, WY.ink, 0, 0, r * 0.17); }
function wrench(g) { box(g, WY.ink, -5, -5, 58, 10); box(g, WY.mid, -4, -3.8, 56, 7.6); box(g, WY.steel, -4, -3.4, 56, 2.6); at(g, 58, 0, 0, 1, function () { [[WY.ink, 1.4], [WY.steel, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-8 - o, -8 - o); g.lineTo(3, -14 - o); g.lineTo(15 + o, -11); g.lineTo(12, -5 + o); g.lineTo(3, -5 + o); g.lineTo(3, 5 - o); g.lineTo(12, 5 - o); g.lineTo(15 + o, 11); g.lineTo(3, 14 + o); g.lineTo(-8 - o, 8 + o); g.closePath(); g.fill(); }); }); ball(g, WY.ink, -7, 0, 7); ball(g, WY.mid, -7, 0, 5.4); ball(g, WY.ink, -7, 0, 2.4); }

X.kind('winry_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), tm = V.calmN ? 0.3 : el, i, sz = p.big ? 1.12 : 0.95, Y = y - 36; if (p.big) [[-44, -30, 25, 12, 1], [-3, -43, 20, 10, -1.25], [40, -31, 26, 12, 0.98]].forEach(function (G) { at(g, x + G[0], Y + G[1] + 8, tm * 2 * G[4], out(el * 5), function () { g.globalAlpha = a * 0.75; gear(g, G[2], G[3], WY.brass, WY.dark); }); });
  function part(i, dx, dy, fn) { var q = u01((el - 0.04 - i * 0.1) / 0.2), h = 1 - q * q; g.save(); g.translate(dx * h, dy * h); g.globalAlpha = a * min(1, q * 3); fn(); g.restore(); } at(g, x, Y, -0.13, sz, function () {
    part(2, 0, -50, function () { col(g, WY.ink, [-19, -9, 10, -8, 10, 8, -19, 9]); col(g, WY.mid, [-18, -7.6, 9, -6.6, 9, 6.6, -18, 7.6]); col(g, WY.steel, [-18, -7.6, 9, -6.6, 9, -2, -18, -2]); box(g, WY.ink, -9, -8, 1.4, 16); }); part(1, -60, 10, function () { ball(g, WY.ink, -31, 0, 18, 17); ball(g, WY.mid, -31, 0, 16.4, 15.4); g.fillStyle = WY.steel; g.beginPath(); g.ellipse(-32, -3, 13, 10, 0, PI, 0); g.fill(); [[-41, 5], [-31, 9], [-21, 5]].forEach(function (b) { ball(g, WY.brass, b[0], b[1], 2); }); });
    part(4, 50, 26, function () { [[WY.ink, 1.4], [WY.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(19 - o, -9 - o); g.lineTo(42, -11 - o); g.lineTo(50 + o, -7); g.lineTo(50 + o, 7); g.lineTo(42, 11 + o); g.lineTo(19 - o, 9 + o); g.closePath(); g.fill(); }); col(g, WY.steel, [20, -7.6, 42, -9.4, 48, -6, 20, -2]); box(g, WY.red, 30, -10, 3, 20); }); part(3, 10, 44, function () { ball(g, WY.ink, 14, 0, 10.4); ball(g, WY.brass, 14, 0, 9); at(g, 14, 0, tm * 5, 1, function () { gear(g, 7.4, 8, WY.dark, WY.steel); }); });
    part(5, 60, -20, function () { box(g, WY.ink, 50, -8, 13, 16); box(g, WY.mid, 51, -7, 12, 14); for (i = 0; i < 4; i++) { var c = V.calmN ? 0 : 1.6 * sin(el * 9 + i * 0.7); box(g, WY.ink, 62, -8 + i * 4.2, 14 + c - (i === 3 ? 3 : 0), 3.8); box(g, WY.steel, 62, -7.3 + i * 4.2, 13 + c - (i === 3 ? 3 : 0), 2.4); } at(g, 55, 7, 0.9, 1, function () { box(g, WY.ink, 0, -2.4, 12, 4.8); box(g, WY.steel, 0, -1.6, 11, 3.2); }); }); });
  var w = el - 0.58; if (w > -0.12) at(g, x + 12 * sz, Y, -0.4 - 1.3 * out(max(0, w) * 3.4) * 0.9 + 1.4, sz * 0.92, function () { g.globalAlpha = a * u01((w + 0.12) * 7); g.translate(-58, 0); g.rotate(0); wrench(g); }); if (w > 0 && w < 0.5) { g.globalAlpha = a * (1 - w * 2); g.fillStyle = WY.spark; for (i = 0; i < 7; i++) at(g, x + 12 * sz, Y, i * 0.9 + 0.3, 1, function () { lens(g, 9, 14 + 26 * out(w * 4), 1.7); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('winry_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = u01(f * 2.4), a = 1 - u01((f - 0.65) * 2.9), Y = y - 15 - 16 * (1 - q); g.globalAlpha = a; at(g, x, Y, V.calmN ? 0 : q * 7, 1, function () { g.fillStyle = WY.ink; g.beginPath(); for (var i = 0; i < 6; i++) g.lineTo(cos(i * PI / 3) * 7.6, sin(i * PI / 3) * 7.6); g.closePath(); g.fill(); g.fillStyle = WY.brass; g.beginPath(); for (i = 0; i < 6; i++) g.lineTo(cos(i * PI / 3) * 6.2, sin(i * PI / 3) * 6.2); g.closePath(); g.fill(); ball(g, WY.ink, 0, 0, 2.6); }); if (q >= 1) { g.fillStyle = WY.spark; star(g, x, Y, 11 * (1 - u01((f - 0.42) * 3))); } g.globalAlpha = 1; } });
both(function (big) {
  reg('schweitzer', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(WY.brass).sfx('ready').light(c.ux, c.uy - 1, 42, WY.warm, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('winry_arm', { x: x, y: y, big: big, dur: big ? 1.8 : 1.6 }); [0.24, 0.34, 0.44, 0.54].forEach(function (t) { c.at(t, function () { c.sfx('guard').shake(0.06); }); }); c.at(0.6, function () { c.boom('shieldUp').shake(0.14).light(x, y - 2, 40, WY.spark, 0.6, 0.25).spray(x + 0.7, y - 2.4, [WY.spark, WY.brass], 10, -PI / 2, 2, { spd: 90, up: 30, life: 0.5, grav: 150, size: 2 }); }); c.at(0.78, function () { c.boom('heal'); }); gift(c, 0.66, [WY.brass, WY.warm, WY.steel], function (ax, ay) { c.fx('winry_bolt', { x: ax, y: ay, dur: 0.85 }); }); }
  });
});


both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 0.96, 1.5] : [0.42, 0.62, 0.82, 1.2];
  if (!U.combo('w_gumiho' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 1, 3], k: 1.15, desc: '아홉 꼬리를 펴고 구슬로 둘레 2칸 적의 기운을 네 번 빨아들인 뒤, 가득 찬 구슬을 터뜨린다. 모두 더해 220%, 준 피해의 45%만큼 채운다. 공격 −35%, 둔화 (12초), 게이지를 깎는다.' } : { beats: B, w: [1, 1, 1, 2], k: 1.15, desc: '여우 구슬로 둘레 2칸 적의 기운을 세 번 빨고, 구슬을 터뜨린다. 모두 더해 170%, 준 피해의 35%만큼 내 체력을 채운다. 홀린 적은 공격 −25%, 둔화 (10초).' })) return;
  reg('gumiho', big, {
    motion: big ? '여우가 구슬을 물고 돌아오기' : '',
    cast: function (c) { DS.solstice.fox(open(c), big); },
    beat: function (c, i, last) { DS.solstice.foxBeat(c, i, last); },
    cancel: function (c) { DS.solstice.cancel(c); }
  });
});


var FR = { steel: '#c4d0e2', mid: '#8292ae', dark: '#39435a', ink: '#1a1f2c', skin: '#f0b48a', red: '#e23a34', cola: '#5a2416', glass: '#bfe6e0', cream: '#fff2cf', gold: '#ffc63c', blue: '#39a7f0', hot: '#ff8a2a' };
function bottle(g, v) {      // 콜라병. v = 남은 만큼
  [[FR.ink, 1.2], [FR.glass, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-3 - o, -20); g.lineTo(3 + o, -20); g.lineTo(3 + o, -11); g.quadraticCurveTo(8 + o, -5, 6 + o, 2); g.quadraticCurveTo(8 + o, 8, 7 + o, 17 + o); g.lineTo(-7 - o, 17 + o); g.quadraticCurveTo(-8 - o, 8, -6 - o, 2); g.quadraticCurveTo(-8 - o, -5, -3 - o, -11); g.closePath(); g.fill(); }); g.save(); g.beginPath(); g.rect(-9, 16 - 27 * v, 18, 27 * v + 1); g.clip(); g.fillStyle = FR.cola; g.beginPath(); g.moveTo(-2, -11); g.lineTo(2, -11); g.quadraticCurveTo(7, -5, 5, 2); g.quadraticCurveTo(7, 8, 6, 16); g.lineTo(-6, 16); g.quadraticCurveTo(-7, 8, -5, 2); g.quadraticCurveTo(-7, -5, -2, -11); g.fill(); g.restore(); box(g, FR.red, -6.4, 3, 12.8, 6); box(g, FR.cream, -6.4, 5.4, 12.8, 1.2); box(g, FR.red, -3.6, -23, 7.2, 4); box(g, W, -4.4, 10, 1.4, 5);
}
function ironfist(g) {      // 쇠주먹 (+x)
  [[FR.ink, 1.8], [FR.mid, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-34 - o, -12 - o); g.lineTo(-7, -14 - o); g.lineTo(-7, 14 + o); g.lineTo(-34 - o, 12 + o); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-8 - o, -17 - o); g.lineTo(12, -18 - o); g.quadraticCurveTo(21 + o, -17 - o, 21 + o, -8); g.lineTo(21 + o, 9); g.quadraticCurveTo(20 + o, 18 + o, 11, 18 + o); g.lineTo(-8 - o, 17 + o); g.closePath(); g.fill(); }); box(g, FR.steel, -33, -10.6, 26, 6); box(g, FR.steel, -6, -15, 17, 5); box(g, FR.dark, -14, -14, 3.4, 28); [-30, -23].forEach(function (d) { ball(g, FR.gold, d, 7, 1.8); }); for (var i = 0; i < 4; i++) { box(g, FR.ink, 8, -17 + i * 8.6, 14, 8.2); box(g, FR.steel, 9, -16 + i * 8.6, 12, 6.2); box(g, W, 17, -15 + i * 8.6, 2.6, 3); } at(g, 0, 7, -0.2, 1, function () { box(g, FR.ink, -5, -4, 17, 9); box(g, FR.steel, -4, -3, 15, 6.6); });
}

X.kind('franky_cola', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = X.env(f, 0.08, 0.2), i, n = p.n; for (i = 0; i < n; i++) { var t = el - i * 0.05, q = out(t * 6), v = 1 - u01((t - 0.1) / 0.22), X0 = x + (i - (n - 1) / 2) * 21, Y0 = y - 34 - 7 * (n > 1 && i === 1 ? 1 : 0) + 16 * (1 - q); if (t <= 0) continue; at(g, X0, Y0, V.calmN ? 0.5 * p.s : p.s * (2.5 * u01((t - 0.02) * 6)), 0.95 * q, function () { g.globalAlpha = a; bottle(g, v); }); if (v < 1) for (var j = 0; j < 5; j++) { var u = (t * 2.2 + hs(j + i * 5, 3)) % 1; g.globalAlpha = a * (1 - u) * 0.9; ball(g, j % 2 ? FR.cream : FR.glass, X0 + (hs(j, 7) - 0.5) * 22, Y0 + 22 - 40 * u, 2.6 * (1 - 0.4 * u)); } } g.globalAlpha = 1; } });

X.kind('franky_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, t = U.follow(V, p), q = Math.pow(u01(el / p.go), 1.5), b = max(0, el - p.go), dx = t[0] - x, dy = t[1] - 4 - (y - 5), L = Math.sqrt(dx * dx + dy * dy) || 1, A = Math.atan2(dy, dx), bk = X.ease(u01((b - 0.26) / 0.2)), D = L * q * (1 - 0.8 * bk) + 4, a = min(1, el * 12) * (1 - u01((b - 0.34) * 6)), i, sz = p.big ? 1.6 : 0.95, k = V.calmN ? 0 : Math.floor(el * 18); frame(g, x, y - 5, A, function () { g.globalAlpha = a; var m = max(1, Math.floor((D - 20 * sz) / 8)); for (i = 0; i < m; i++) { at(g, 4 + i * 8, sin(i * 1.4 + el * 20) * 1.4 * (1 - q), 0, 1, function () { g.fillStyle = FR.ink; ring(g, 0, 0, 6, i % 2 ? 2.4 : 4.4, 3); g.fillStyle = FR.steel; ring(g, 0, 0, 5.2, i % 2 ? 1.8 : 3.6, 1.5); }); } if (!b || b < 0.1) for (i = 0; i < (p.big ? 3 : 1); i++) { var s = p.big ? (i - 1) * 14 : 0, h = (p.big ? 46 : 28) * (0.75 + 0.4 * hs(i + k, 3)); [[FR.red, 1], [FR.hot, 0.74], [FR.cream, 0.42]].forEach(function (C) { g.fillStyle = C[0]; g.globalAlpha = a * 0.92; poly(g, [D - 30 * sz, s - 8 * C[1], D - 30 * sz - h * C[1], s, D - 30 * sz, s + 8 * C[1]]); }); } g.globalAlpha = a; g.translate(D, V.calmN ? 0 : sin(b * 70) * 2 * (1 - u01(b * 4))); g.scale(sz, sz); ironfist(g); }); g.globalAlpha = 1;
} });
X.kind('franky_hit', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.4) * 1.7), i, n = 11; [[FR.blue, 1.1], [FR.gold, 0.9], [W, 0.52]].forEach(function (C, j) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { var z = i / n * PI + j * 0.1, R = p.r * C[1] * u * (i % 2 ? 0.52 : 0.82 + 0.34 * hs(i, p.sd)); g.lineTo(x + cos(z) * R, y - 5 + sin(z) * R * 0.88); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('popeye', big, {
    cast: function (c) { open(c).dim(big ? 1.4 : 1.2).castPose(FR.red).sfx('press').light(c.ux, c.uy, 34, FR.cream, 0.45, 0.4); c.fx('franky_cola', { x: c.ux, y: c.uy, s: c.s, n: big ? 3 : 1, dur: 0.62 }); },
    beat: function (c, i, last) { var q = tgt(c), a = c.a0, cols = [FR.gold, FR.steel, FR.blue]; if (!last) { c.sfx('heal').ring(c.ux, c.uy, 24, FR.red, { dur: 0.4, rise: 8 }).burst(c.ux, c.uy - 0.4, [FR.cream, FR.cola, FR.glass], 10, { spd: 40, up: 60, life: 0.5, size: 2 }); c.pose('back', 0.42, big ? 8 : 6); c.at(big ? 0.28 : 0.32, function () { var g0 = tgt(c); c.boom('fire').shake(0.2); c.fx('franky_fist', { x: c.o[0], y: c.o[1], tid: g0.id, lx: c.cx, ly: c.cy, big: big, go: big ? 0.22 : 0.18, dur: 0.75 }); }); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)); c.fx('franky_hit', { x: q.x, y: q.y, r: big ? 54 : 34, dur: big ? 0.65 : 0.5 }); chips(c, cols, 6); bang(c, big, 'punch', q.x, q.y, FR.gold, cols, a, 1.1); c.sfx(big ? 'slam' : 'crit'); if (big) { c.streak(8, a, FR.gold, 0.4, 0.25); c.fx('shock', { x: q.x, y: q.y + 0.2, r0: 6, r: 50, w: 5, c: FR.steel, dust: FR.gold, dur: 0.45 }); } c.fx('crack', { x: q.x, y: q.y + 0.3, r: big ? 28 : 18, n: 7, c: FR.gold, dur: 1.8 }); }
  });
});


var BG = { red: '#e8303a', dark: '#7a1020', white: '#fbf6ea', blue: '#3b8fe0', sky: '#8ed8ff', gold: '#ffcf3a', skin: '#f4cba0', ink: '#20182a', green: '#4fc46a', orange: '#ff8a2a', steel: '#e8eef8' }, BGC = ['#e8303a', '#ffcf3a', '#4fc46a', '#3b8fe0', '#fbf6ea'];
var BGP = [      // 날아다니는 조각: 머리, 두 손, 몸통, 두 신
  function (g) { [-1, 1].forEach(function (s) { ball(g, BG.blue, s * 14, -1, 7.4, 6); ball(g, BG.sky, s * 15, -2.4, 4.4, 3); }); ball(g, BG.ink, 0, 0, 12.6, 12); ball(g, BG.skin, 0, 0, 11.4, 10.8); col(g, BG.blue, [-7.6, -8, -4, -8, -5.4, 5]); col(g, BG.blue, [7.6, -8, 4, -8, 5.4, 5]); ball(g, BG.ink, -4.6, -2, 1.7, 2.4); ball(g, BG.ink, 4.6, -2, 1.7, 2.4); g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-7, 3); g.quadraticCurveTo(0, 7, 7, 3); g.quadraticCurveTo(0, 14, -7, 3); g.fill(); box(g, W, -4.4, 4.7, 8.8, 1.6); ball(g, BG.dark, 0, 1, 5); ball(g, BG.red, 0, 0.8, 4.2); ball(g, W, -1.4, -0.6, 1.1); g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-18, -8); g.quadraticCurveTo(-10, -22, 0, -20); g.quadraticCurveTo(10, -22, 18, -8); g.quadraticCurveTo(0, -13, -18, -8); g.fill(); g.fillStyle = BG.orange; g.beginPath(); g.moveTo(-16, -9.6); g.quadraticCurveTo(-9, -20, 0, -18.4); g.quadraticCurveTo(9, -20, 16, -9.6); g.quadraticCurveTo(0, -14, -16, -9.6); g.fill(); },
  function (g) { for (var i = 0; i < 3; i++) at(g, 5, (i - 1) * 4, (i - 1) * 0.28, 1, function () { col(g, BG.ink, [3, -2.4, 20, -1.8, 25, 0, 20, 2.4, 3, 2.4]); col(g, BG.steel, [4, -1.4, 20, -0.9, 23, 0, 20, 1.2, 4, 1.4]); }); ball(g, BG.ink, 0, 0, 7.6); ball(g, BG.white, 0, 0, 6.4); box(g, BG.red, -9, -5, 4, 10); },
  function (g) { col(g, BG.ink, [-13, -13, 13, -13, 11, 13, -11, 13]); col(g, BG.white, [-11.6, -11.8, 11.6, -11.8, 9.8, 11.8, -9.8, 11.8]); for (var i = 0; i < 3; i++) box(g, BG.red, -11, -9 + i * 7.4, 22, 3.6); col(g, BG.gold, [-15, -14, -6, -14, -11, 14, -16, 12]); col(g, BG.gold, [15, -14, 6, -14, 11, 14, 16, 12]); },
  function (g) { g.fillStyle = BG.ink; g.beginPath(); g.moveTo(-8, -6); g.lineTo(1, -6); g.quadraticCurveTo(5, 0, 15, 0); g.quadraticCurveTo(20, 8, 12, 8); g.lineTo(-8, 8); g.fill(); g.fillStyle = BG.green; g.beginPath(); g.moveTo(-6.6, -4.6); g.lineTo(0, -4.6); g.quadraticCurveTo(4, 1.4, 14, 1.4); g.quadraticCurveTo(16, 5, 12, 5); g.lineTo(-6.6, 5); g.fill(); ball(g, BG.gold, 16, 1, 2.4); }];
X.kind('buggy_parts', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 12) * (1 - u01((el - p.go - 0.2) * 5)), s = p.s, back = X.ease(u01((el - p.go) / 0.2)), i, S = [[2, 0, 0, 0.9], [3, -7, 14, 0.9], [3, -7, -14, 0.9], [1, 14, 19, 1], [1, 14, -19, 1], [0, 8, 0, 1.15]]; for (i = 0; i < (p.lean ? 8 : 18); i++) { var u = i / 18, D = p.len * X.ease(u01(el / p.go)) * u, z = i * 2.4; g.globalAlpha = a * 0.85; at(g, x + cos(p.a) * D - sin(p.a) * 18 * sin(z), y - 6 + sin(p.a) * D + cos(p.a) * 18 * sin(z) + 14 * el * u, z + el * 7, 1, function () { box(g, BGC[i % 5], -2.6, -1.4, 5.2, 2.8); }); }
  S.forEach(function (Q, i) { var t = u01((el - 0.02 * i) / p.go), q = X.ease(t), w = sin(PI * t), D = p.len * q + Q[1], sd = Q[2] * (0.5 + 1.1 * w) * (1 - back * 0.6), r = i === 5 ? 0.12 * sin(el * 16) : (V.calmN ? 0 : (i % 2 ? 1 : -1) * el * 15 * (1 - back)); at(g, x + cos(p.a) * D - sin(p.a) * sd, y - 7 + sin(p.a) * D + cos(p.a) * sd - 7 * w * (i === 5 ? 1.4 : hs(i, 3)), r, [(s || 1) * Q[3], Q[3]], function () { g.globalAlpha = a; BGP[Q[0]](g); }); }); g.globalAlpha = 1;
} });

X.kind('buggy_bomb', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.go), a = min(1, el * 12), D = p.len * q, h = Math.abs(sin(q * PI * 2.5)) * 22 * (1 - q * 0.6), r = 17, i, X0 = x + cos(p.a) * D, Y0 = y - 12 + sin(p.a) * D - h; g.globalAlpha = 0.3; ball(g, '#0a0a14', X0, y + 8 + sin(p.a) * D, 17, 5); at(g, X0, Y0, V.calmN ? 0 : p.s * q * 9, 1, function () { g.globalAlpha = a; ball(g, BG.ink, 0, 0, r + 1.6); ball(g, BG.white, 0, 0, r); g.fillStyle = BG.red; for (i = 0; i < 3; i++) { g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.fillRect(-r, -13 + i * 10.4, r * 2, 5.4); g.restore(); } box(g, BG.ink, -4, -r - 5, 8, 6); g.strokeStyle = BG.gold; g.lineWidth = 1.8; g.beginPath(); g.moveTo(0, -r - 5); g.quadraticCurveTo(8, -r - 13 + 5 * q, 11 - 8 * q, -r - 9); g.stroke(); g.fillStyle = BG.gold; star(g, 11 - 8 * q, -r - 9, 8 + 3 * hs(Math.floor(el * 20), 3)); }); g.globalAlpha = 0.35; ball(g, W, X0 - 5, Y0 - 6, 5, 4); g.globalAlpha = 1; } });
X.kind('buggy_boom', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 3), a = 1 - u01((f - 0.45) * 1.8), i, el = f * p.dur; at(g, x, y - 6, 0, [1, 0.88], function () { [[BG.dark, 1.08], [BG.red, 0.98], [BG.gold, 0.7], [BG.white, 0.4]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 9; i++) { var z = i / 9 * PI * 2 + 0.2, R = p.r * C[1] * u; g.moveTo(0, 0); g.arc(cos(z) * R * 0.62, sin(z) * R * 0.62, R * 0.36, 0, 7); } g.arc(0, 0, p.r * C[1] * u * 0.7, 0, 7); g.fill(); }); }); for (i = 0; i < (p.lean ? 12 : 26); i++) { var z = i * 2.4; var v = 60 + 90 * hs(i, 3); g.globalAlpha = 1 - u01((f - 0.6) * 2.5); at(g, x + cos(z) * v * out(f * 1.8) * 0.8, y - 8 + sin(z) * v * out(f * 1.8) * 0.6 - 16 * f + 46 * f * f, el * 9 + i, [1, V.calmN ? 1 : cos(el * 14 + i)], function () { g.fillStyle = BGC[i % 5]; if (i % 4) g.fillRect(-3, -2, 6, 4); else star(g, 0, 0, 7); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('buggy', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.1).castPose(BG.red).sfx('leap').light(c.ux, c.uy, 34, BG.red, 0.5, 0.4); },
    beat: function (c) { var a = c.a0, T = c.tiles || [], m = 2, L, e, go = big ? 0.42 : 0.5, cols = [BG.red, BG.gold, BG.blue]; T.forEach(function (q) { m = max(m, (q[0] - c.o[0]) * cos(a) + (q[1] - c.o[1]) * sin(a)); }); L = m * 16; e = on(c, m - 0.4); chips(c, cols); c.sfx('whirl').shake(0.18).stop(0.04); c.fx('buggy_parts', { x: c.o[0], y: c.o[1], a: a, s: c.s, len: L, lean: c.lite, go: go, dur: go + 0.42 }); [0.12, 0.24, 0.36].forEach(function (t) { c.at(t, function () { c.sfx('slash').shake(0.1); }); });
      if (!big) { c.at(go, function () { bang(c, false, 'slash', e[0], e[1], BG.gold, cols, a, 1.4); c.sfx('taunt').spray(e[0], e[1] - 0.6, BGC, 14, -PI / 2, 1.6, { spd: 80, up: 40, life: 0.9, grav: 70, size: 3 }); }); return; }
      c.at(0.5, function () { c.sfx('taunt'); c.fx('buggy_bomb', { x: c.o[0], y: c.o[1], a: a, s: c.s, len: L * 0.7, go: 0.56, dur: 0.56 }); }); c.at(1.06, function () { var q = on(c, m * 0.7); bang(c, true, 'boom', q[0], q[1], BG.gold, cols, -PI / 2, 3); c.fx('buggy_boom', { x: q[0], y: q[1], r: 52, lean: c.lite, dur: 0.95 }); c.wash(BG.red, 0.08, 0.7); c.fx('stain', { x: q[0], y: q[1] + 0.3, r: 34, c: '#1f0f0a', c2: BG.orange, dur: 2 }); }); }
  });
});


var BR = { bone: '#f6f0de', shade: '#c6bca2', ink: '#17141f', coat: '#33264e', coat2: '#58407f', gold: '#ffcf5a', violin: '#b5622e', violin2: '#6e3216', soul: '#7dffd8', pale: '#eafff8', pink: '#ff8fc8', blue: '#7ab8ff' };
function bones(g, bw) {      // 더벅머리와 높은 모자의 뼈 악사. bw = 활의 움직임(-1~1)
  var i; col(g, BR.ink, [-13, -32, 13, -32, 18, 12, 10, 7, 4, 14, -4, 14, -10, 7, -18, 12]); col(g, BR.coat, [-11.6, -31, 11.6, -31, 16, 9, 10, 5, 3, 12, -3, 12, -10, 5, -16, 9]); col(g, BR.coat2, [-11, -31, -4, -31, -8, 4, -15, 7]); for (i = 0; i < 3; i++) { box(g, BR.bone, -5, -27 + i * 5, 10, 2); } box(g, BR.bone, -1, -28, 2, 17); ball(g, BR.gold, 0, -31, 4, 2.6);
  ball(g, BR.ink, 0, -47, 19, 14); ball(g, BR.ink, -11, -44, 9, 10); ball(g, BR.ink, 11, -44, 9, 10); box(g, BR.ink, -9.4, -73, 18.8, 16); box(g, BR.coat2, -8.4, -72, 16.8, 13); box(g, BR.gold, -8.6, -62, 17.2, 2.6); ball(g, BR.ink, 0, -58, 14.6, 3); ball(g, BR.bone, 0, -43, 8, 8.6); col(g, BR.bone, [-5.4, -38, 5.4, -38, 4.2, -31.6, -4.2, -31.6]); ball(g, BR.ink, -3.2, -43.6, 2.5, 3); ball(g, BR.ink, 3.4, -43.6, 2.5, 3); col(g, BR.ink, [0, -40.4, -1.3, -38, 1.4, -38]); for (i = 0; i < 4; i++) box(g, BR.ink, -3.6 + i * 2.2, -36, 0.8, 3.4);
  at(g, 8, -29, 0.24, 1, function () { ball(g, BR.violin2, 5, 0, 7.4, 6); ball(g, BR.violin2, 15, 0, 6, 5); ball(g, BR.violin, 5, 0, 6.2, 4.9); ball(g, BR.violin, 15, 0, 4.9, 3.9); box(g, BR.ink, 18, -1.4, 17, 2.8); box(g, BR.gold, 2, -0.5, 30, 1); ball(g, BR.ink, 36, 0, 2.6); g.lineCap = 'round'; g.strokeStyle = BR.bone; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-1, 9); g.lineTo(15, 14); g.lineTo(29, 3); g.stroke(); at(g, 10 + bw * 6, -2, -1.15, 1, function () { box(g, BR.violin2, -22, -1, 46, 2); box(g, BR.bone, -20, 1.4, 42, 0.9); }); g.strokeStyle = BR.bone; g.beginPath(); g.moveTo(-18, 3); g.lineTo(-12, 17); g.lineTo(2 + bw * 5, 19); g.stroke(); g.lineCap = 'butt'; });
}
function note(g, i) { ball(g, g.fillStyle, -2.6, 5, 3.4, 2.6); g.fillRect(-0.4, -8, 1.7, 13); if (i % 2) { ball(g, g.fillStyle, 6.4, 3, 3.4, 2.6); g.fillRect(8.6, -10, 1.7, 13); poly(g, [-0.4, -8, 10.3, -10.4, 10.3, -6.4, -0.4, -4]); } else poly(g, [1, -8, 7, -3, 5.6, 2, 5, -2, 1, -4]); }

X.kind('brook_play', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.4)), tm = V.calmN ? 0.3 : el, i, j, Y = y - 19, u = out(el * 4), q = X.ease(u01((el - 0.1) / 0.6)), N = 30; if (p.big) [-1, 1].forEach(function (s) { var sw = 0.12 * sin(tm * 2.2 + s); g.globalAlpha = a * 0.2; g.fillStyle = s < 0 ? BR.pink : BR.blue; poly(g, [x + s * 78, Y - 92, x + s * 70, Y - 96, x - s * (30 + 60 * sw), y + 20, x + s * (22 - 60 * sw), y + 26]); g.globalAlpha = a; at(g, x + s * 75, Y - 95, s * 0.6, 1, function () { box(g, BR.ink, -7, -8, 14, 13); box(g, BR.gold, -6, 4, 12, 2.4); }); });
  function S(t, k) { var z = t * 1.9 * PI + 0.7, R = 0.35 + 0.65 * t; return [x + p.s * (cos(z) * (p.big ? 88 : 72) * R + 6), y - 8 + sin(z) * (p.big ? 46 : 36) * R - 22 * (1 - t) + (k - 2) * 3.2 + 3 * sin(t * 14 - tm * 6)]; } for (j = 0; j < 5; j++) { var P = []; for (i = 0; i <= N * q; i++) P.push(S(i / N, j)); g.globalAlpha = a2 * 0.75; g.fillStyle = p.big ? BR.soul : BR.gold; band(g, P, function (v) { return 0.8 * (0.4 + 0.6 * v); }); } for (i = 0; i < (p.big ? 9 : 7); i++) { var t = (i / 9 + tm * 0.16) % 1; if (t > q || t < 0.06) continue; var Q = S(t, i % 5); g.globalAlpha = a2 * min(1, t * 6) * min(1, (1 - t) * 8); at(g, Q[0], Q[1] - 4, 0.2 * sin(tm * 7 + i), 1.05, function () { g.save(); g.translate(1, 1.2); g.fillStyle = BR.ink; note(g, i); g.restore(); g.fillStyle = [BR.gold, BR.pink, BR.blue][i % 3]; note(g, i); }); }
  if (p.big) for (i = 0; i < 6; i++) { var z = i / 6 * PI * 2 + tm * 1.3, X0 = x + cos(z) * 46, Y0 = Y - 40 + sin(z) * 20; at(g, X0, Y0, 0.2 * sin(tm * 6 + i), 0.9, function () { [[BR.soul, 1.25, 0.35], [BR.soul, 1, 0.85], [BR.pale, 0.5, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.save(); g.scale(C[1], C[1]); g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(-9, 4, -5, -4); g.quadraticCurveTo(-3, -11, 3, -17); g.quadraticCurveTo(3, -9, 6, -5); g.quadraticCurveTo(9, 4, 0, 8); g.fill(); g.restore(); }); }); }
  at(g, x, Y + 10 * (1 - u) + (V.calmN ? 0 : 1.6 * sin(tm * 8)), V.calmN ? 0 : 0.05 * sin(tm * 4), [p.s * (p.big ? 1.12 : 0.95) * u, (p.big ? 1.12 : 0.95) * u], function () { g.globalAlpha = a; bones(g, V.calmN ? 0 : sin(el * 9)); }); g.globalAlpha = 1;
} });
X.kind('brook_note', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = X.env(f, 0.1, 0.35), u = out(f * 3); for (var i = 0; i < 3; i++) { var z = f * 6 + i * 2.1; at(g, x + cos(z) * 12, y - 4 - 15 * u + sin(z) * 4 - i * 2, 0.2 * sin(f * 12 + i), 0.72 * u, function () { g.globalAlpha = a; g.save(); g.translate(1, 1.2); g.fillStyle = BR.ink; note(g, i); g.restore(); g.fillStyle = [BR.gold, BR.pink, BR.blue][i]; note(g, i); }); } g.globalAlpha = 1; } });
X.sound && X.sound('brookFiddle', function (tone) { [[392, 0], [494, 0.11], [587, 0.22], [784, 0.33], [659, 0.5], [587, 0.62]].forEach(function (n) { tone(n[0], n[0] * 1.005, 0.17, 'sawtooth', 0.055, n[1]); tone(n[0] * 2, n[0] * 2.01, 0.13, 'triangle', 0.03, n[1]); }); }, 1.4);
both(function (big) {
  reg('brook', big, {
    cast: function (c) { open(c).dim(big ? 1.9 : 1.6).castPose(BR.gold).light(c.ux, c.uy - 1, 42, big ? BR.soul : BR.gold, 0.5, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.sfx('brookFiddle'); c.fx('brook_play', { x: x, y: y, s: c.s, big: big, dur: big ? 1.9 : 1.65 }); if (big) { c.wash(BR.coat, 0.1, 1.2); c.at(0.72, function () { c.boom('buff').light(x, y - 2, 44, BR.soul, 0.6, 0.4).ring(x, y, 62, BR.soul, { dur: 0.6, w: 2 }); }); } gift(c, 0.62, big ? [BR.soul, BR.pale, BR.gold] : [BR.gold, BR.pink, BR.pale], function (ax, ay) { c.fx('brook_note', { x: ax, y: ay, dur: 0.95 }); }); }
  });
});
})();

;document.getElementById('firstLight').parts++;
