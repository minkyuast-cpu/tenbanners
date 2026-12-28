// 명품 필살기 (m): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 그 사람의 이야기 한 장면: 잔 다르크 = 펼쳐지는 깃발, 유비 = 세 잔과 초가집,
//   존 스노우 = 흰 늑대와 긴 밤의 눈, 원더우먼 = 올가미와 두 팔찌, 김리 = 구르는 도끼
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// 잔 다르크의 푸른 깃발과 빛의 깃발은 vowflag.js에서 두 박자에 맞춰 펼친다.

// 아서 왕의 엑스칼리버와 원탁의 맹세는 roundtable.js에서 그린다.

// 황산벌의 고리자루칼과 홀로 남은 때의 되베기는 laststand.js에서 그린다.

// 세 잔과 초가집. 문을 두드릴 때마다 받은 회복과 방어를 따로 그린다.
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

// ───────── 존 스노우 · 흰 늑대와 긴 밤 ─────────
var JO = { ink: '#0a1222', deep: '#24406b', ice: '#8fd0ff', pale: '#eaf7ff', fur: '#f6f9ff', shade: '#a9bcd6', eye: '#ff4a3c', cold: '#49b8ff' };
var WOLF = [-30, -3, -46, -9, -60, -4, -50, -17, -32, -16, -12, -18, 8, -20, 16, -28, 18, -38, 24, -31, 29, -37, 32, -28, 43, -22, 52, -18, 51, -13, 40, -12, 33, -10, 28, -3, 40, 4, 50, 5, 49, 9, 34, 9, 18, 1, 2, 1, -12, -2, -20, 3, -30, 11, -44, 17, -47, 13, -36, 6];
// 흰 늑대가 둘레를 달려 돌고, 그 뒤로 눈보라가 띠를 이룬다
X.kind('jonsnow_wolf', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.12, 0.25), z = 2.6 + p.s * el * 8.5, i, ho = V.calmN ? 0 : sin(el * 22); g.save(); g.translate(x, y + 2); g.scale(1, 0.62); [[JO.ice, 0.35, 14], [JO.pale, 0.6, 5]].forEach(function (C) { g.globalAlpha = a * C[1]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 24; i++) { var t = i / 24, A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r + C[2] * sin(PI * t)), sin(A) * (p.r + C[2] * sin(PI * t))); } for (i = 24; i >= 0; i--) { t = i / 24; A = z - p.s * t * 4.4; g.lineTo(cos(A) * (p.r - C[2] * sin(PI * t) * 0.8), sin(A) * (p.r - C[2] * sin(PI * t) * 0.8)); } g.closePath(); g.fill(); }); g.restore();
  var d = -sin(z) * p.s, S = d < 0 ? -1 : 1; at(g, x + cos(z) * p.r, y - 2 + sin(z) * p.r * 0.62, 0.1 * ho, [S * 0.86 * (0.55 + 0.45 * Math.abs(d)), 0.86 * (1 + 0.05 * ho)], function () { g.globalAlpha = a; g.fillStyle = JO.shade; at(g, 0, 0, 0, [1.07, 1.1], function () { poly(g, WOLF); }); poly(g, [-26, -4, -14, 0, -10, 10, -2, 15, -8, 17, -18, 11]); poly(g, [16, -4, 30, -2, 26, 9, 32, 15, 24, 15, 18, 8]); g.fillStyle = JO.fur; poly(g, WOLF); col(g, JO.shade, [-28, -8, 0, -9, 20, -6, 6, -3, -16, -4]); poly(g, [40, -13, 51, -13, 40, -11]); col(g, JO.eye, [33, -24, 39, -22, 35, -20.5]); g.fillStyle = JO.ink; g.fillRect(49, -18.5, 3.4, 2.6); }); g.globalAlpha = 1;
} });
// 얼음 가시: 둘레에서 안을 향해 기울어 솟는다. 각성은 뒤에 큰 얼음벽이 선다
X.kind('jonsnow_ice', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.7 ? 1 : (1 - f) / 0.3, i, n = p.lean ? 8 : 12, o = []; for (i = 0; i < n; i++) o.push([i / n * PI * 2 + 0.2, i]); o.sort(function (A, B) { return sin(A[0]) - sin(B[0]); });
  o.forEach(function (O) { var z = O[0], u = out((el - 0.05 * hs(O[1], 2)) * 9), h = (24 + 18 * hs(O[1], 5)) * u, w = 5 + 3 * hs(O[1], 7); at(g, x + cos(z) * p.r, y + 7 + sin(z) * p.r * 0.62, cos(z) * 0.45, 1, function () { g.globalAlpha = a; col(g, JO.cold, [-w, 2, -w * 0.5, -h * 0.6, 0, -h, w * 0.6, -h * 0.55, w, 2]); col(g, JO.pale, [-w * 0.8, 1, -w * 0.4, -h * 0.58, 0, -h * 0.95, 0, 1]); col(g, JO.ice, [w * 0.9, 2, w * 1.9, -h * 0.4, w * 1.8, 2]); }); }); g.globalAlpha = 1;
} });
// 긴 밤: 얼음벽 앞 어둠 속에 푸른 눈이 늘어서고, 한 칼에 모두 부서진다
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

// ───────── 이그리트 · 임금 앞의 칼 ─────────
both(function (big) {
  var B = big ? [0.42, 0.58, 0.74, 1.4] : [0.55, 0.98];
  if (!U.combo('w_igris' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.21, desc: '직선 5칸 양쪽에서 큰 칼이 짝지어 솟으며 세 번 베고, 임금에게 바친 칼로 그 길을 내리긋는다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [2.4, 1], k: 1.08, desc: '바쳐 든 큰 칼을 내리그어 직선 5칸을 베고, 갈라진 땅이 한 번 더 터진다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
});

both(function (big) {
  var B = big ? [0.5, 0.64, 0.78, 1.42] : [0.34, 0.52, 0.94];
  U.combo('w_wonder' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '두 팔찌를 부딪쳐 퍼지는 물결로 직선 5칸을 세 번 치고, 더 크게 부딪쳐 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1.8], k: 1.17, desc: '빛나는 올가미를 던져 직선 5칸을 후려치고, 묶어서 조인 뒤 힘껏 당긴다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 팔찌로 막아 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
});

// 김리의 굴러가는 양날과 갈라진 땅은 slagaxe.js에서 실제 타격을 보고 그린다.
both(function (big) {
  var B = big ? [0.66, 0.84, 1.0, 1.62] : [0.36, 0.52, 0.68, 1.06];
  U.combo('w_gimli' + (big ? '_x' : ''), big ? { beats: B, w: [1.6, 1, 1, 3.6], k: 1.08, desc: '높이 던져져 직선 4칸에 떨어지며 도끼로 세 번 찍고, 땅이 갈라지도록 크게 내리찍는다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '도끼를 굴려 직선 4칸을 세 번 찍고, 달려들어 한 번 더 찍는다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' });
});
})();
